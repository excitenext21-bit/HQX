<?php
/**
 * Shared DB Connection & Auth Helpers for HQX Admin CMS
 */

$configPaths = [
    __DIR__ . '/config.php',
    dirname(__DIR__, 2) . '/hqx_config.php',
];
$config = null;
foreach ($configPaths as $path) {
    if (file_exists($path)) {
        $config = require $path;
        break;
    }
}

$corsOrigin = is_array($config) && !empty($config['cors_origin']) ? $config['cors_origin'] : '*';
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: ' . $corsOrigin);
header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function jsonResponse($data, int $status = 200): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function getJsonBody(): array {
    $raw = file_get_contents('php://input');
    if (!$raw) return [];
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function getDB(): PDO {
    global $config;
    if (!is_array($config) || empty($config['db_name'])) {
        jsonResponse([
            'error' => 'Database not configured. Copy public/api/config.example.php to public/api/config.php with your Hostinger MySQL credentials.',
            'configured' => false
        ], 503);
    }

    static $pdo = null;
    if ($pdo !== null) return $pdo;

    $dsn = sprintf(
        'mysql:host=%s;dbname=%s;charset=%s',
        $config['db_host'] ?? 'localhost',
        $config['db_name'],
        $config['db_charset'] ?? 'utf8mb4'
    );

    try {
        $pdo = new PDO($dsn, $config['db_user'], $config['db_pass'], [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
        return $pdo;
    } catch (PDOException $e) {
        jsonResponse([
            'error' => 'Database connection failed.',
            'details' => $e->getMessage(),
            'configured' => false
        ], 500);
    }
}

function getBearerToken(): ?string {
    $headers = [];
    if (function_exists('getallheaders')) {
        $headers = getallheaders();
    }
    $auth = $headers['Authorization'] ?? $headers['authorization'] ?? $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if (preg_match('/Bearer\s+(.+)$/i', $auth, $matches)) {
        return trim($matches[1]);
    }
    return null;
}

function requireAdmin(): array {
    $token = getBearerToken();
    if (!$token) {
        jsonResponse(['error' => 'Authentication required'], 401);
    }

    $pdo = getDB();
    $stmt = $pdo->prepare('
        SELECT u.id, u.name, u.email, u.role
        FROM admin_sessions s
        JOIN admin_users u ON u.id = s.user_id
        WHERE s.token = ? AND s.expires_at > NOW()
        LIMIT 1
    ');
    $stmt->execute([$token]);
    $user = $stmt->fetch();

    if (!$user) {
        jsonResponse(['error' => 'Session expired or invalid'], 401);
    }

    return $user;
}
