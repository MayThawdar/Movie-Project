<?php
// Helper: connects to MySQL with PDO. The password stays in config.php

function db(): PDO
{
    $config = require __DIR__ . '/config.php';

    // Address of the database: where it is, which one, which characters
    $dsn = 'mysql:host=' . $config['db_host']
         . ';dbname=' . $config['db_name']
         . ';charset=utf8mb4';

    return new PDO($dsn, $config['db_user'], $config['db_pass'], [
        // If something goes wrong, throw an error we can catch
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        // Give rows back as ['name' => 'value']
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
}