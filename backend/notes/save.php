<?php
$allowed = ['https://bossador.mumbossador.com', 'http://localhost:5173'];
$origin  = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $allowed)) header("Access-Control-Allow-Origin: $origin");
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/../db.php';

$body    = json_decode(file_get_contents('php://input'), true);
$uid     = $body['uid']     ?? '';
$id      = $body['id']      ?? null;
$title   = trim($body['title']   ?? '');
$content = trim($body['content'] ?? '');

if (!$uid || !$title || !$content) {
    echo json_encode(['status' => 'error', 'message' => 'Missing fields']);
    exit;
}

if ($id) {
    $stmt = $conn->prepare('UPDATE notes SET title = ?, content = ? WHERE id = ? AND uid = ?');
    $stmt->bind_param('ssis', $title, $content, $id, $uid);
    $stmt->execute();
    echo json_encode(['status' => 'success', 'id' => $id]);
} else {
    $stmt = $conn->prepare('INSERT INTO notes (uid, title, content, created_at) VALUES (?, ?, ?, NOW())');
    $stmt->bind_param('sss', $uid, $title, $content);
    $stmt->execute();
    $newId = $conn->insert_id;

    $row = $conn->query("SELECT created_at FROM notes WHERE id = $newId")->fetch_assoc();
    echo json_encode(['status' => 'success', 'id' => $newId, 'created_at' => $row['created_at']]);
}
