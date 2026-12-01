<?php
/**
 * Media & Image Library API (/api/media.php)
 * GET: list uploaded media
 * POST: upload image/svg/video to /uploads/<folder>/
 * DELETE: remove media record and file
 */

require_once __DIR__ . '/db.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $pdo = getDB();
    $folder = trim($_GET['folder'] ?? '');
    if ($folder && $folder !== 'all') {
        $stmt = $pdo->prepare('SELECT * FROM media_library WHERE folder = ? ORDER BY created_at DESC');
        $stmt->execute([$folder]);
        $rows = $stmt->fetchAll();
    } else {
        $rows = $pdo->query('SELECT * FROM media_library ORDER BY created_at DESC')->fetchAll();
    }
    jsonResponse(['items' => $rows]);
}

if ($method === 'POST') {
    requireAdmin();
    $pdo = getDB();

    if (empty($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
        jsonResponse(['error' => 'No valid file uploaded'], 400);
    }

    $file = $_FILES['file'];
    $folder = preg_replace('/[^a-zA-Z0-9_-]/', '', $_POST['folder'] ?? 'general') ?: 'general';
    $altText = trim($_POST['alt_text'] ?? '');

    $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    $allowedExts = ['jpg', 'jpeg', 'png', 'webp', 'svg', 'gif', 'mp4'];
    if (!in_array($ext, $allowedExts)) {
        jsonResponse(['error' => 'Unsupported file type. Allowed: ' . implode(', ', $allowedExts)], 400);
    }

    if ($file['size'] > 25 * 1024 * 1024) {
        jsonResponse(['error' => 'File exceeds 25MB limit'], 400);
    }

    $uploadBase = dirname(__DIR__, 2) . '/hqx_uploads/' . $folder;
    if (!is_dir($uploadBase)) {
        @mkdir($uploadBase, 0755, true);
    }
    if (!is_dir($uploadBase)) {
        $uploadBase = dirname(__DIR__) . '/uploads/' . $folder;
        if (!is_dir($uploadBase)) {
            mkdir($uploadBase, 0755, true);
        }
    }

    $safeBase = preg_replace('/[^a-zA-Z0-9_-]/', '-', pathinfo($file['name'], PATHINFO_FILENAME));
    $filename = trim($safeBase, '-') . '-' . substr(bin2hex(random_bytes(4)), 0, 8) . '.' . $ext;
    $destPath = $uploadBase . '/' . $filename;

    if (!move_uploaded_file($file['tmp_name'], $destPath)) {
        jsonResponse(['error' => 'Failed to save uploaded file on server'], 500);
    }

    $fileUrl = '/uploads/' . $folder . '/' . $filename;
    $mime = mime_content_type($destPath) ?: ($file['type'] ?? 'application/octet-stream');

    $stmt = $pdo->prepare('
        INSERT INTO media_library (filename, original_name, file_url, folder, mime_type, size_bytes, alt_text)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    ');
    $stmt->execute([
        $filename,
        $file['name'],
        $fileUrl,
        $folder,
        $mime,
        (int) $file['size'],
        $altText ?: pathinfo($file['name'], PATHINFO_FILENAME)
    ]);

    jsonResponse([
        'success' => true,
        'item' => [
            'id' => (int) $pdo->lastInsertId(),
            'filename' => $filename,
            'original_name' => $file['name'],
            'file_url' => $fileUrl,
            'folder' => $folder,
            'mime_type' => $mime,
            'size_bytes' => (int) $file['size'],
            'alt_text' => $altText
        ]
    ], 201);
}

if ($method === 'DELETE') {
    requireAdmin();
    $pdo = getDB();
    $id = (int) ($_GET['id'] ?? 0);
    if ($id <= 0) jsonResponse(['error' => 'Valid media id is required'], 400);

    $stmt = $pdo->prepare('SELECT file_url FROM media_library WHERE id = ? LIMIT 1');
    $stmt->execute([$id]);
    $row = $stmt->fetch();

    if ($row && !empty($row['file_url'])) {
        $rel = ltrim(preg_replace('#^/uploads/#', '', $row['file_url']), '/');
        $p1 = dirname(__DIR__, 2) . '/hqx_uploads/' . $rel;
        $p2 = dirname(__DIR__) . $row['file_url'];
        if (file_exists($p1)) @unlink($p1);
        if (file_exists($p2)) @unlink($p2);
    }

    $pdo->prepare('DELETE FROM media_library WHERE id = ?')->execute([$id]);
    jsonResponse(['success' => true]);
}

jsonResponse(['error' => 'Method not allowed'], 405);
