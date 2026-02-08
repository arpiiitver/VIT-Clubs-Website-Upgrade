<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendResponse(false, null, 'Invalid request method');
}

if (!isset($_GET['user_id'])) {
    sendResponse(false, null, 'User ID is required');
}

$userId = intval($_GET['user_id']);

if ($userId <= 0) {
    sendResponse(false, null, 'Invalid user ID');
}

$conn = getDBConnection();

// Get user's registrations with club info
$stmt = $conn->prepare("
    SELECT r.id, r.club_id, r.status, r.created_at, r.updated_at,
           u.name as user_name, u.email as user_email, u.prn as user_prn
    FROM registrations r
    JOIN users u ON r.user_id = u.id
    WHERE r.user_id = ?
    ORDER BY r.created_at DESC
");
$stmt->bind_param("i", $userId);
$stmt->execute();
$result = $stmt->get_result();

$registrations = [];
while ($row = $result->fetch_assoc()) {
    $registrations[] = $row;
}

$stmt->close();
$conn->close();

sendResponse(true, ['registrations' => $registrations], 'Registrations retrieved successfully');
?>
