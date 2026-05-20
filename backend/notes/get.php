<?php
$allowed = ['https://bossador.mumbossador.com', 'http://localhost:5173'];
$origin  = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $allowed)) header("Access-Control-Allow-Origin: $origin");
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/../db.php';

$uid = $_GET['uid'] ?? '';
if (!$uid) {
    echo json_encode(['status' => 'error', 'message' => 'uid required']);
    exit;
}

$stmt = $conn->prepare('SELECT id, title, content, created_at FROM notes WHERE uid = ? ORDER BY created_at DESC');
$stmt->bind_param('s', $uid);
$stmt->execute();
$result = $stmt->get_result();

$notes = [];
while ($row = $result->fetch_assoc()) {
    $notes[] = $row;
}

echo json_encode(['status' => 'success', 'notes' => $notes]);
