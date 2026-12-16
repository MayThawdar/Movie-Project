<?php
// Helper: talks to TMDB. The token stays here, on the server

function tmdb_get(string $path, array $params = []): array
{
    // Load the private token from config.php
    $config = require __DIR__ . '/config.php';

    // Build the full address, for example .../movie/popular?page=1
    $url = 'https://api.themoviedb.org/3' . $path;
    if ($params) {
        $url .= '?' . http_build_query($params);
    }

    // Send the request with cURL
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,   // give the answer back to us
        CURLOPT_TIMEOUT => 10,            // stop after 10 seconds
        CURLOPT_HTTPHEADER => [
            'Authorization: Bearer ' . $config['tmdb_token'],
            'Accept: application/json',
        ],
    ]);

    $body = curl_exec($ch);
    $status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curlError = curl_error($ch);   // the real reason, if cURL failed
    curl_close($ch);

    // If TMDB did not answer correctly, return an error
    if ($body === false || $status !== 200) {
        http_response_code(502);
        return [
            'error' => 'TMDB request failed',
            'status' => $status,
            'detail' => $curlError,
        ];
    }

    return json_decode($body, true);
}