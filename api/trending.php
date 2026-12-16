<?php
require __DIR__ . '/tmdb.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: http://localhost:5173');

$type = $_GET['type'] ?? 'movie';
$genre = $_GET['genre'] ?? '';
// Page number: whole number from 1 to 500 (TMDB allows max 500)
$page = (int)($_GET['page'] ?? 1);
if ($page < 1) $page = 1;
if ($page > 500) $page = 500;

// Whitelist: only movie or tv
if ($type !== 'movie' && $type !== 'tv') {
    http_response_code(400);
    echo json_encode(['error' => 'type must be movie or tv']);
    exit;
}

// Genre is optional. If given, it must be numbers joined by "|" (OR), e.g. 35|10749
if ($genre !== '' && !preg_match('/^\d+(\|\d+)*$/', $genre)) {
    http_response_code(400);
    echo json_encode(['error' => 'genre must be numbers joined by |']);
    exit;
}

// Use discover for everything, so we can page through all titles.
// The genre filter is only added when a genre is chosen.
$params = [
    'sort_by' => 'popularity.desc',
    'page' => $page,
];
if ($genre !== '') {
    $params['with_genres'] = $genre;
}
$data = tmdb_get("/discover/$type", $params);

// TMDB allows only 500 pages, so never report more than that
if (isset($data['total_pages']) && $data['total_pages'] > 500) {
    $data['total_pages'] = 500;
}

echo json_encode($data);