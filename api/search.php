<?php
require __DIR__ . '/tmdb.php';

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: http://localhost:5173');

// Read ?type=movie or ?type=tv, and ?q=search words
$type = $_GET['type'] ?? 'movie';
$query = trim($_GET['q'] ?? '');
// Page number: whole number from 1 to 500 (TMDB allows max 500)
$page = (int)($_GET['page'] ?? 1);
if ($page < 1) $page = 1;
if ($page > 500) $page = 500;

// Whitelist: only these two values are allowed
if ($type !== 'movie' && $type !== 'tv') {
    http_response_code(400);
    echo json_encode(['error' => 'type must be movie or tv']);
    exit;
}

// The search words must not be empty or too long
if ($query === '' || mb_strlen($query) > 100) {
    http_response_code(400);
    echo json_encode(['error' => 'q is required (max 100 characters)']);
    exit;
}

$data = tmdb_get("/search/$type", ['query' => $query, 'page' => $page]);

// TMDB allows only 500 pages, so never report more than that
if (isset($data['total_pages']) && $data['total_pages'] > 500) {
    $data['total_pages'] = 500;
}

echo json_encode($data);