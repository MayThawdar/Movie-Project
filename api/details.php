<?php
require __DIR__ . '/tmdb.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: http://localhost:5173');

$type = $_GET['type'] ?? 'movie';
$id = $_GET['id'] ?? '';

// Whitelist: only movie or tv
if ($type !== 'movie' && $type !== 'tv') {
    http_response_code(400);
    echo json_encode(['error' => 'type must be movie or tv']);
    exit;
}

// The id must be a whole number (digits only)
if (!preg_match('/^\d+$/', $id)) {
    http_response_code(400);
    echo json_encode(['error' => 'id must be a number']);
    exit;
}

// One call to TMDB: details + videos (trailers) + credits (cast)
echo json_encode(tmdb_get("/$type/$id", [
    'append_to_response' => 'videos,credits',
]));