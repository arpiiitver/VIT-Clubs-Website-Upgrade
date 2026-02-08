<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse(false, null, 'Invalid request method');
}

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['email']) || !isset($data['password'])) {
    sendResponse(false, null, 'Email and password are required');
}

$email = trim($data['email']);
$password = $data['password'];

if (empty($email) || empty($password)) {
    sendResponse(false, null, 'Email and password are required');
}

$conn = getDBConnection();

// Prepare statement to prevent SQL injection
$stmt = $conn->prepare("SELECT id, name, email, prn, division, branch, year, password, is_admin FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    $stmt->close();
    $conn->close();
    sendResponse(false, null, 'Invalid email or password');
}

$user = $result->fetch_assoc();

// Verify password
if (!password_verify($password, $user['password'])) {
    $stmt->close();
    $conn->close();
    sendResponse(false, null, 'Invalid email or password');
}

// Remove password from response
unset($user['password']);

$stmt->close();
$conn->close();

sendResponse(true, ['user' => $user], 'Login successful');
?>
