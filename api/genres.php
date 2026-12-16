<?php
require __DIR__ . '/tmdb.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: http://localhost:5173');

$type = $_GET['type'] ?? 'movie';

// Whitelist: only movie or tv
if ($type !== 'movie' && $type !== 'tv') {
    http_response_code(400);
    echo json_encode(['error' => 'type must be movie or tv']);
    exit;
}

echo json_encode(tmdb_get("/genre/$type/list"));