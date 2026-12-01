<?php
/**
 * Persistent Media File Server (/api/file.php?f=folder/filename.ext)
 * Serves files from ../hqx_uploads/ (outside public_html so Git deploys never wipe them)
 * with fallback to public_html/uploads/.
 */

$rel = $_GET['f'] ?? '';
$rel = str_replace(['..', '\\'], ['', '/'], ltrim($rel, '/'));

if (!$rel || strpos($rel, "\0") !== false) {
    http_response_code(400);
    exit('Invalid file path');
}

$candidates = [
    dirname(__DIR__, 2) . '/hqx_uploads/' . $rel,
    dirname(__DIR__) . '/uploads/' . $rel,
];

$found = null;
foreach ($candidates as $path) {
    if (is_file($path)) {
        $found = $path;
        break;
    }
}

if (!$found) {
    http_response_code(404);
    exit('File not found');
}

$ext = strtolower(pathinfo($found, PATHINFO_EXTENSION));
$mimeMap = [
    'jpg' => 'image/jpeg',
    'jpeg' => 'image/jpeg',
    'png' => 'image/png',
    'webp' => 'image/webp',
    'svg' => 'image/svg+xml',
    'gif' => 'image/gif',
    'mp4' => 'video/mp4',
];
$mime = $mimeMap[$ext] ?? (function_exists('mime_content_type') ? mime_content_type($found) : 'application/octet-stream');

header('Content-Type: ' . $mime);
header('Content-Length: ' . filesize($found));
header('Cache-Control: public, max-age=31536000');
readfile($found);
exit;
