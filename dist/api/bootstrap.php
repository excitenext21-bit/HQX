<?php
/**
 * Public Bootstrap API (/api/bootstrap.php)
 * Returns all active CMS data (settings, heroes, contents, icons, collections) in one request.
 */

require_once __DIR__ . '/db.php';

$pdo = getDB();

// 1. Global Site Settings
$settings = $pdo->query('SELECT * FROM site_settings WHERE id = 1 LIMIT 1')->fetch() ?: null;

// 2. Page Heroes
$heroesRows = $pdo->query('SELECT * FROM page_heroes ORDER BY page_slug ASC')->fetchAll();
$heroes = [];
foreach ($heroesRows as $row) {
    $heroes[$row['page_slug']] = $row;
}

// 3. Page Contents
$contentsRows = $pdo->query('SELECT * FROM page_contents ORDER BY page_slug ASC, sort_order ASC, id ASC')->fetchAll();
foreach ($contentsRows as &$row) {
    if (!empty($row['extra_json']) && is_string($row['extra_json'])) {
        $row['extra_json'] = json_decode($row['extra_json'], true);
    }
    $row['is_visible'] = (bool) $row['is_visible'];
}

// 4. Page Icons
$iconsRows = $pdo->query('SELECT * FROM page_icons ORDER BY page_slug ASC, id ASC')->fetchAll();

// 5. Collections (faculty, courses, books, podcasts, engagements)
$colRows = $pdo->query('SELECT collection_key, item_id, data_json, sort_order, is_active FROM cms_collections ORDER BY sort_order ASC, id ASC')->fetchAll();
$collections = [
    'faculty' => [],
    'courses' => [],
    'books' => [],
    'podcasts' => [],
    'engagements' => [],
];
foreach ($colRows as $row) {
    $key = $row['collection_key'];
    $item = json_decode($row['data_json'], true);
    if (is_array($item)) {
        $item['id'] = $row['item_id'];
        if (!isset($collections[$key])) {
            $collections[$key] = [];
        }
        $collections[$key][] = $item;
    }
}

jsonResponse([
    'configured' => true,
    'settings' => $settings,
    'heroes' => $heroes,
    'contents' => $contentsRows,
    'icons' => $iconsRows,
    'collections' => $collections,
]);
