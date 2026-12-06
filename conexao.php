<?php
// Conexão PDO com MariaDB. Defina DB_PASSWORD no ambiente do servidor.
$host     = getenv('DB_HOST') ?: 'localhost';
$db       = getenv('DB_NAME') ?: 'dwii_db';
$user     = getenv('DB_USER') ?: 'dwii_user';
$pass     = getenv('DB_PASSWORD');
$charset  = 'utf8mb4';

if ($pass === false || $pass === '') {
    throw new RuntimeException('A variável DB_PASSWORD não foi configurada no ambiente.');
}

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";

$opcoes = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
];

$pdo = new PDO($dsn, $user, $pass, $opcoes);
