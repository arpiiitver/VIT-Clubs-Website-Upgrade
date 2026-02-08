<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse(false, null, 'Invalid request method');
}

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['registration_id']) || !isset($data['status'])) {
    sendResponse(false, null, 'Registration ID and status are required');
}

$registrationId = intval($data['registration_id']);
$status = trim($data['status']);

if ($registrationId <= 0) {
    sendResponse(false, null, 'Invalid registration ID');
}

if (!in_array($status, ['pending', 'accepted', 'rejected'])) {
    sendResponse(false, null, 'Invalid status');
}

$conn = getDBConnection();

// Update registration status
$stmt = $conn->prepare("UPDATE registrations SET status = ? WHERE id = ?");
$stmt->bind_param("si", $status, $registrationId);

if ($stmt->execute()) {
    if ($stmt->affected_rows > 0) {
        $stmt->close();
        $conn->close();
        sendResponse(true, null, 'Registration status updated successfully');
    } else {
        $stmt->close();
        $conn->close();
        sendResponse(false, null, 'Registration not found');
    }
} else {
    $stmt->close();
    $conn->close();
    sendResponse(false, null, 'Failed to update registration status');
}
?>
