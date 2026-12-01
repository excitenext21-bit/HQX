<?php
/**
 * Contact Enquiries API (/api/enquiries.php)
 * POST: Public form submission from Contact, InquiryModal, Footer
 * GET / PATCH / DELETE: Protected Admin Inbox management
 */

require_once __DIR__ . '/db.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'POST') {
    $pdo = getDB();
    $body = getJsonBody();

    $name = trim($body['name'] ?? '');
    $email = trim($body['email'] ?? '');
    if (!$name || !$email) {
        jsonResponse(['error' => 'Name and email are required'], 400);
    }

    $stmt = $pdo->prepare('
        INSERT INTO contact_enquiries
          (name, company, designation, email, phone, program, headcount, preferred_date, message, source, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ');
    $stmt->execute([
        $name,
        trim($body['company'] ?? ''),
        trim($body['designation'] ?? ''),
        $email,
        trim($body['phone'] ?? ''),
        trim($body['program'] ?? 'General Inquiry'),
        trim($body['headcount'] ?? ''),
        trim($body['preferredDate'] ?? $body['preferred_date'] ?? ''),
        trim($body['message'] ?? ''),
        trim($body['source'] ?? 'website'),
        'Pending'
    ]);

    $id = (int) $pdo->lastInsertId();
    jsonResponse([
        'success' => true,
        'enquiry' => [
            'id' => $id,
            'name' => $name,
            'company' => trim($body['company'] ?? ''),
            'designation' => trim($body['designation'] ?? ''),
            'email' => $email,
            'phone' => trim($body['phone'] ?? ''),
            'program' => trim($body['program'] ?? 'General Inquiry'),
            'headcount' => trim($body['headcount'] ?? ''),
            'preferredDate' => trim($body['preferredDate'] ?? $body['preferred_date'] ?? ''),
            'message' => trim($body['message'] ?? ''),
            'status' => 'Pending',
            'date' => date('Y-m-d')
        ]
    ], 201);
}

if ($method === 'GET') {
    requireAdmin();
    $pdo = getDB();
    $status = trim($_GET['status'] ?? '');
    $q = trim($_GET['q'] ?? '');

    $sql = 'SELECT * FROM contact_enquiries WHERE 1=1';
    $params = [];
    if ($status && $status !== 'All') {
        $sql .= ' AND status = ?';
        $params[] = $status;
    }
    if ($q !== '') {
        $sql .= ' AND (name LIKE ? OR email LIKE ? OR company LIKE ? OR program LIKE ? OR message LIKE ?)';
        $like = '%' . $q . '%';
        array_push($params, $like, $like, $like, $like, $like);
    }
    $sql .= ' ORDER BY created_at DESC';

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $rows = $stmt->fetchAll();

    foreach ($rows as &$r) {
        $r['preferredDate'] = $r['preferred_date'];
        $r['date'] = substr($r['created_at'], 0, 10);
    }

    jsonResponse(['enquiries' => $rows]);
}

if ($method === 'PATCH') {
    requireAdmin();
    $pdo = getDB();
    $body = getJsonBody();
    $id = (int) ($body['id'] ?? 0);
    if ($id <= 0) jsonResponse(['error' => 'Valid enquiry id is required'], 400);

    $allowedStatuses = ['Pending', 'In Progress', 'Contacted', 'Resolved', 'Archived'];
    $sets = [];
    $params = [];

    if (isset($body['status']) && in_array($body['status'], $allowedStatuses)) {
        $sets[] = 'status = ?';
        $params[] = $body['status'];
    }
    if (array_key_exists('admin_notes', $body)) {
        $sets[] = 'admin_notes = ?';
        $params[] = trim((string) $body['admin_notes']);
    }

    if (empty($sets)) {
        jsonResponse(['error' => 'Nothing to update'], 400);
    }

    $params[] = $id;
    $pdo->prepare('UPDATE contact_enquiries SET ' . implode(', ', $sets) . ' WHERE id = ?')->execute($params);
    jsonResponse(['success' => true]);
}

if ($method === 'DELETE') {
    requireAdmin();
    $pdo = getDB();
    $id = (int) ($_GET['id'] ?? 0);
    if ($id <= 0) jsonResponse(['error' => 'Valid enquiry id is required'], 400);
    $pdo->prepare('DELETE FROM contact_enquiries WHERE id = ?')->execute([$id]);
    jsonResponse(['success' => true]);
}

jsonResponse(['error' => 'Method not allowed'], 405);
