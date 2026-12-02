<?php
/**
 * Protected Admin CRUD API (/api/admin.php)
 * Manages: settings, hero, content, icon, collection
 */

require_once __DIR__ . '/db.php';

$admin = requireAdmin();
$pdo = getDB();
$resource = $_GET['resource'] ?? '';
$method = $_SERVER['REQUEST_METHOD'];
$body = getJsonBody();

try {
// 1. GLOBAL CONTACT & SOCIAL SETTINGS
if ($resource === 'settings' && ($method === 'PUT' || $method === 'POST')) {
    $fields = [
        'contact_phone', 'contact_email', 'office_address', 'whatsapp_number',
        'website_url', 'social_x', 'social_linkedin', 'social_youtube',
        'social_instagram', 'social_spotify', 'footer_quote', 'footer_author'
    ];
    $sets = [];
    $params = [];
    foreach ($fields as $f) {
        if (array_key_exists($f, $body)) {
            $sets[] = "`$f` = ?";
            $params[] = trim((string) $body[$f]);
        }
    }
    if (empty($sets)) {
        jsonResponse(['error' => 'No settings fields provided'], 400);
    }
    $sql = 'UPDATE site_settings SET ' . implode(', ', $sets) . ' WHERE id = 1';
    $pdo->prepare($sql)->execute($params);
    $updated = $pdo->query('SELECT * FROM site_settings WHERE id = 1')->fetch();
    jsonResponse(['success' => true, 'settings' => $updated]);
}

// 2. PAGE HEROES (UPSERT)
if ($resource === 'hero' && ($method === 'PUT' || $method === 'POST')) {
    $slug = trim($body['page_slug'] ?? '');
    if (!$slug) jsonResponse(['error' => 'page_slug is required'], 400);

    $stmt = $pdo->prepare('
        INSERT INTO page_heroes
          (page_slug, page_label, eyebrow, title, highlight, subtitle, cta_primary_label, cta_primary_link, cta_secondary_label, cta_secondary_link, media_url, media_type)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          page_label = VALUES(page_label),
          eyebrow = VALUES(eyebrow),
          title = VALUES(title),
          highlight = VALUES(highlight),
          subtitle = VALUES(subtitle),
          cta_primary_label = VALUES(cta_primary_label),
          cta_primary_link = VALUES(cta_primary_link),
          cta_secondary_label = VALUES(cta_secondary_label),
          cta_secondary_link = VALUES(cta_secondary_link),
          media_url = VALUES(media_url),
          media_type = VALUES(media_type)
    ');
    $stmt->execute([
        $slug,
        $body['page_label'] ?? ucfirst($slug),
        $body['eyebrow'] ?? '',
        $body['title'] ?? '',
        $body['highlight'] ?? '',
        $body['subtitle'] ?? '',
        $body['cta_primary_label'] ?? '',
        $body['cta_primary_link'] ?? '',
        $body['cta_secondary_label'] ?? '',
        $body['cta_secondary_link'] ?? '',
        $body['media_url'] ?? '',
        in_array($body['media_type'] ?? 'image', ['image', 'video', 'canvas']) ? $body['media_type'] : 'image',
    ]);
    jsonResponse(['success' => true]);
}

// 3. PAGE CONTENTS (UPSERT / DELETE)
if ($resource === 'content') {
    if ($method === 'POST' || $method === 'PUT') {
        $slug = trim($body['page_slug'] ?? '');
        $sectionKey = trim($body['section_key'] ?? '');
        if (!$slug || !$sectionKey) {
            jsonResponse(['error' => 'page_slug and section_key are required'], 400);
        }
        $extraJson = null;
        if (array_key_exists('extra_json', $body) && $body['extra_json'] !== null && $body['extra_json'] !== '') {
            if (is_string($body['extra_json'])) {
                $decoded = json_decode($body['extra_json'], true);
                $extraJson = json_last_error() === JSON_ERROR_NONE
                    ? json_encode($decoded, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)
                    : json_encode(['raw' => $body['extra_json']], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
            } else {
                $encoded = json_encode($body['extra_json'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
                $extraJson = $encoded !== false ? $encoded : null;
            }
        }
        $stmt = $pdo->prepare('
            INSERT INTO page_contents
              (page_slug, section_key, section_label, title, subtitle, body_text, image_url, cta_label, cta_link, extra_json, sort_order, is_visible)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
              section_label = VALUES(section_label),
              title = VALUES(title),
              subtitle = VALUES(subtitle),
              body_text = VALUES(body_text),
              image_url = VALUES(image_url),
              cta_label = VALUES(cta_label),
              cta_link = VALUES(cta_link),
              extra_json = VALUES(extra_json),
              sort_order = VALUES(sort_order),
              is_visible = VALUES(is_visible)
        ');
        $stmt->execute([
            $slug,
            $sectionKey,
            $body['section_label'] ?? $sectionKey,
            $body['title'] ?? '',
            $body['subtitle'] ?? '',
            $body['body_text'] ?? '',
            $body['image_url'] ?? '',
            $body['cta_label'] ?? '',
            $body['cta_link'] ?? '',
            $extraJson,
            (int) ($body['sort_order'] ?? 0),
            isset($body['is_visible']) ? ($body['is_visible'] ? 1 : 0) : 1,
        ]);
        jsonResponse(['success' => true]);
    }
    if ($method === 'DELETE') {
        $id = (int) ($_GET['id'] ?? $body['id'] ?? 0);
        if ($id <= 0) jsonResponse(['error' => 'Valid id required'], 400);
        $pdo->prepare('DELETE FROM page_contents WHERE id = ?')->execute([$id]);
        jsonResponse(['success' => true]);
    }
}

// 4. PAGE ICONS (UPSERT / DELETE)
if ($resource === 'icon') {
    if ($method === 'POST' || $method === 'PUT') {
        $slug = trim($body['page_slug'] ?? '');
        $itemKey = trim($body['item_key'] ?? '');
        if (!$slug || !$itemKey) {
            jsonResponse(['error' => 'page_slug and item_key are required'], 400);
        }
        $iconType = in_array($body['icon_type'] ?? 'lucide', ['lucide', 'svg', 'image']) ? $body['icon_type'] : 'lucide';
        $stmt = $pdo->prepare('
            INSERT INTO page_icons (page_slug, item_key, label, icon_type, icon_value, color)
            VALUES (?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
              label = VALUES(label),
              icon_type = VALUES(icon_type),
              icon_value = VALUES(icon_value),
              color = VALUES(color)
        ');
        $stmt->execute([
            $slug,
            $itemKey,
            $body['label'] ?? $itemKey,
            $iconType,
            $body['icon_value'] ?? 'Sparkles',
            $body['color'] ?? '#FFCC00',
        ]);
        jsonResponse(['success' => true]);
    }
    if ($method === 'DELETE') {
        $id = (int) ($_GET['id'] ?? $body['id'] ?? 0);
        if ($id <= 0) jsonResponse(['error' => 'Valid id required'], 400);
        $pdo->prepare('DELETE FROM page_icons WHERE id = ?')->execute([$id]);
        jsonResponse(['success' => true]);
    }
}

// 5. COLLECTIONS (faculty, courses, books, podcasts, engagements)
if ($resource === 'collection') {
    $collectionKey = trim($body['collection_key'] ?? $_GET['collection_key'] ?? '');
    $allowed = ['faculty', 'courses', 'books', 'podcasts', 'engagements'];
    if (!in_array($collectionKey, $allowed)) {
        jsonResponse(['error' => 'Invalid collection_key'], 400);
    }

    if ($method === 'POST' || $method === 'PUT') {
        // Support bulk sync or single item upsert
        if (isset($body['items']) && is_array($body['items'])) {
            $pdo->beginTransaction();
            $pdo->prepare('DELETE FROM cms_collections WHERE collection_key = ?')->execute([$collectionKey]);
            $stmt = $pdo->prepare('INSERT INTO cms_collections (collection_key, item_id, data_json, sort_order, is_active) VALUES (?, ?, ?, ?, ?)');
            foreach ($body['items'] as $idx => $item) {
                $itemId = (string) ($item['id'] ?? ($collectionKey[0] . '-' . ($idx + 1)));
                $isActive = isset($item['active']) ? ($item['active'] ? 1 : 0) : 1;
                $stmt->execute([$collectionKey, $itemId, json_encode($item, JSON_UNESCAPED_UNICODE), $idx, $isActive]);
            }
            $pdo->commit();
            jsonResponse(['success' => true, 'count' => count($body['items'])]);
        }

        $item = $body['item'] ?? null;
        if (!is_array($item) || empty($item['id'])) {
            jsonResponse(['error' => 'item with id is required'], 400);
        }
        $isActive = isset($item['active']) ? ($item['active'] ? 1 : 0) : 1;
        $stmt = $pdo->prepare('
            INSERT INTO cms_collections (collection_key, item_id, data_json, sort_order, is_active)
            VALUES (?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
              data_json = VALUES(data_json),
              is_active = VALUES(is_active)
        ');
        $stmt->execute([
            $collectionKey,
            (string) $item['id'],
            json_encode($item, JSON_UNESCAPED_UNICODE),
            (int) ($body['sort_order'] ?? 0),
            $isActive
        ]);
        jsonResponse(['success' => true]);
    }

    if ($method === 'DELETE') {
        $itemId = trim($_GET['item_id'] ?? $body['item_id'] ?? '');
        if (!$itemId) jsonResponse(['error' => 'item_id is required'], 400);
        $pdo->prepare('DELETE FROM cms_collections WHERE collection_key = ? AND item_id = ?')
            ->execute([$collectionKey, $itemId]);
        jsonResponse(['success' => true]);
    }
}

jsonResponse(['error' => 'Unsupported resource or method'], 400);
} catch (\Throwable $e) {
    jsonResponse(['error' => $e->getMessage()], 500);
}
