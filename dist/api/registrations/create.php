<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse(false, null, 'Invalid request method');
}

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['user_id']) || !isset($data['club_id'])) {
    sendResponse(false, null, 'User ID and Club ID are required');
}

$userId = intval($data['user_id']);
$clubId = trim($data['club_id']);

if ($userId <= 0 || empty($clubId)) {
    sendResponse(false, null, 'Invalid user ID or club ID');
}

$conn = getDBConnection();

// Check if user already registered for this club
$stmt = $conn->prepare("SELECT id, status FROM registrations WHERE user_id = ? AND club_id = ?");
$stmt->bind_param("is", $userId, $clubId);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $existing = $result->fetch_assoc();
    $stmt->close();
    $conn->close();
    
    if ($existing['status'] === 'pending') {
        sendResponse(false, null, 'You already have a pending registration for this club');
    } elseif ($existing['status'] === 'accepted') {
        sendResponse(false, null, 'You are already a member of this club');
    } else {
        sendResponse(false, null, 'Your previous application was rejected. Please contact the club admin.');
    }
}
$stmt->close();

// Create new registration
$stmt = $conn->prepare("INSERT INTO registrations (user_id, club_id, status) VALUES (?, ?, 'pending')");
$stmt->bind_param("is", $userId, $clubId);

if ($stmt->execute()) {
    $registrationId = $stmt->insert_id;
    $stmt->close();
    $conn->close();
    sendResponse(true, ['registration_id' => $registrationId], 'Registration submitted successfully');
} else {
    $stmt->close();
    $conn->close();
    sendResponse(false, null, 'Failed to submit registration');
}
?>
