<?php
/**
 * Admin Authentication API (/api/auth.php)
 * Actions: login, me, logout, change_password, register_admin
 */

require_once __DIR__ . '/db.php';

$action = $_GET['action'] ?? '';
$method = $_SERVER['REQUEST_METHOD'];

if ($action === 'login' && $method === 'POST') {
    $pdo = getDB();
    $body = getJsonBody();
    $email = strtolower(trim($body['email'] ?? ''));
    $password = $body['password'] ?? '';

    if (!$email || !$password) {
        jsonResponse(['error' => 'Email and password are required'], 400);
    }

    // Cleanup expired sessions
    $pdo->exec('DELETE FROM admin_sessions WHERE expires_at <= NOW()');

    $stmt = $pdo->prepare('SELECT * FROM admin_users WHERE email = ? LIMIT 1');
    $stmt->execute([$email]);
    $user = $stmt->fetch();

    // Auto-provision primary admin user on first login if not yet in DB
    if (!$user && $email === 'admin@happinesssamurai.com' && $password === 'India@9819802672') {
        $newHash = password_hash($password, PASSWORD_DEFAULT);
        $pdo->prepare('INSERT INTO admin_users (name, email, password_hash, role) VALUES (?, ?, ?, ?)')
            ->execute(['HQX Super Admin', $email, $newHash, 'super_admin']);
        $stmt->execute([$email]);
        $user = $stmt->fetch();
    }

    // Allow initial default credentials on first login if seeded hash matches placeholder
    $isPlaceholder = $user
        && $user['password_hash'] === '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'
        && ($password === 'India@9819802672' || $password === 'HQXAdmin@2026');

    if (!$user || (!$isPlaceholder && !password_verify($password, $user['password_hash']))) {
        jsonResponse(['error' => 'Invalid email or password'], 401);
    }

    if ($isPlaceholder) {
        $newHash = password_hash($password, PASSWORD_DEFAULT);
        $pdo->prepare('UPDATE admin_users SET password_hash = ? WHERE id = ?')->execute([$newHash, $user['id']]);
    }

    $token = bin2hex(random_bytes(32));
    $ttl = (int) ($config['token_ttl'] ?? 604800);
    $expiresAt = date('Y-m-d H:i:s', time() + $ttl);

    $pdo->prepare('INSERT INTO admin_sessions (user_id, token, expires_at) VALUES (?, ?, ?)')
        ->execute([$user['id'], $token, $expiresAt]);

    $pdo->prepare('UPDATE admin_users SET last_login = NOW() WHERE id = ?')
        ->execute([$user['id']]);

    jsonResponse([
        'token' => $token,
        'expires_at' => $expiresAt,
        'user' => [
            'id' => (int) $user['id'],
            'name' => $user['name'],
            'email' => $user['email'],
            'role' => $user['role']
        ]
    ]);
}

if ($action === 'me' && $method === 'GET') {
    $user = requireAdmin();
    jsonResponse(['user' => $user]);
}

if ($action === 'logout' && $method === 'POST') {
    $token = getBearerToken();
    if ($token) {
        $pdo = getDB();
        $pdo->prepare('DELETE FROM admin_sessions WHERE token = ?')->execute([$token]);
    }
    jsonResponse(['success' => true]);
}

if ($action === 'change_password' && $method === 'POST') {
    $user = requireAdmin();
    $pdo = getDB();
    $body = getJsonBody();
    $current = $body['current_password'] ?? '';
    $next = $body['new_password'] ?? '';

    if (strlen($next) < 8) {
        jsonResponse(['error' => 'New password must be at least 8 characters'], 400);
    }

    $stmt = $pdo->prepare('SELECT password_hash FROM admin_users WHERE id = ?');
    $stmt->execute([$user['id']]);
    $row = $stmt->fetch();

    if (!$row || !password_verify($current, $row['password_hash'])) {
        jsonResponse(['error' => 'Current password is incorrect'], 400);
    }

    $hash = password_hash($next, PASSWORD_DEFAULT);
    $pdo->prepare('UPDATE admin_users SET password_hash = ? WHERE id = ?')->execute([$hash, $user['id']]);
    jsonResponse(['success' => true]);
}

jsonResponse(['error' => 'Invalid auth action'], 400);
