<?php
require __DIR__ . '/db.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

$method = $_SERVER['REQUEST_METHOD'];

// Before POST or DELETE, the browser asks "is this allowed?" (OPTIONS). Just say yes.
if ($method === 'OPTIONS') {
    exit;
}

// VIEW: send back the whole watchlist, newest first
if ($method === 'GET') {
    try {
        $sql = 'SELECT id, tmdb_id, type, title, poster_path, release_year, rating
                FROM watchlist
                ORDER BY added_at DESC, id DESC';
        $rows = db()->query($sql)->fetchAll();
        echo json_encode(['items' => $rows]);
    } catch (PDOException $e) {
        // Do not show the real database error to the outside
        http_response_code(500);
        echo json_encode(['error' => 'Database error']);
    }
    exit;
}

// ADD: save one title sent as JSON
if ($method === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    // Read each field, and only keep it if it has the right kind of value
    $tmdbId = $data['tmdb_id'] ?? null;
    $type = $data['type'] ?? '';
    $title = is_string($data['title'] ?? null) ? trim($data['title']) : '';
    $poster = is_string($data['poster_path'] ?? null) ? $data['poster_path'] : null;
    $year = is_numeric($data['release_year'] ?? null) ? (int) $data['release_year'] : null;
    $rating = is_numeric($data['rating'] ?? null) ? round((float) $data['rating'], 1) : null;

    // Check the required fields
    if (!is_int($tmdbId) || $tmdbId < 1
        || ($type !== 'movie' && $type !== 'tv')
        || $title === '' || mb_strlen($title) > 255) {
        http_response_code(400);
        echo json_encode(['error' => 'invalid data']);
        exit;
    }

    try {
        $pdo = db();
        $stmt = $pdo->prepare(
            'INSERT INTO watchlist (tmdb_id, type, title, poster_path, release_year, rating)
             VALUES (?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([$tmdbId, $type, $title, $poster, $year, $rating]);

        http_response_code(201);
        echo json_encode(['added' => true, 'id' => (int) $pdo->lastInsertId()]);
    } catch (PDOException $e) {
        if ($e->getCode() === '23000') {
            // UNIQUE rule: this title is already saved
            http_response_code(409);
            echo json_encode(['error' => 'already in watchlist']);
        } else {
            http_response_code(500);
            echo json_encode(['error' => 'Database error']);
        }
    }
    exit;
}

// REMOVE: delete one title, found by tmdb_id and type in the address
if ($method === 'DELETE') {
    $tmdbId = $_GET['tmdb_id'] ?? '';
    $type = $_GET['type'] ?? '';

    // Check first. ctype_digit only accepts digits.
    if (!ctype_digit($tmdbId) || ($type !== 'movie' && $type !== 'tv')) {
        http_response_code(400);
        echo json_encode(['error' => 'invalid data']);
        exit;
    }

    try {
        $stmt = db()->prepare('DELETE FROM watchlist WHERE tmdb_id = ? AND type = ?');
        $stmt->execute([(int) $tmdbId, $type]);

        if ($stmt->rowCount() === 0) {
            // Nothing matched: it was not in the watchlist
            http_response_code(404);
            echo json_encode(['error' => 'not in watchlist']);
        } else {
            echo json_encode(['deleted' => true]);
        }
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Database error']);
    }
    exit;
}

http_response_code(405);
echo json_encode(['error' => 'method not allowed']);