<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse(false, null, 'Invalid request method');
}

$data = json_decode(file_get_contents('php://input'), true);

// Validate required fields
$requiredFields = ['name', 'email', 'password', 'prn', 'division', 'branch', 'year'];
foreach ($requiredFields as $field) {
    if (!isset($data[$field]) || empty(trim($data[$field]))) {
        sendResponse(false, null, ucfirst($field) . ' is required');
    }
}

$name = trim($data['name']);
$email = trim($data['email']);
$password = $data['password'];
$prn = trim($data['prn']);
$division = trim($data['division']);
$branch = trim($data['branch']);
$year = trim($data['year']);

// Validate email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    sendResponse(false, null, 'Invalid email address');
}

// Validate password length
if (strlen($password) < 6) {
    sendResponse(false, null, 'Password must be at least 6 characters');
}

$conn = getDBConnection();

// Check if email already exists
$stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $stmt->close();
    $conn->close();
    sendResponse(false, null, 'Email already registered');
}
$stmt->close();

// Check if PRN already exists
$stmt = $conn->prepare("SELECT id FROM users WHERE prn = ?");
$stmt->bind_param("s", $prn);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $stmt->close();
    $conn->close();
    sendResponse(false, null, 'PRN already registered');
}
$stmt->close();

// Hash password
$hashedPassword = password_hash($password, PASSWORD_BCRYPT);

// Insert new user
$stmt = $conn->prepare("INSERT INTO users (name, email, password, prn, division, branch, year) VALUES (?, ?, ?, ?, ?, ?, ?)");
$stmt->bind_param("sssssss", $name, $email, $hashedPassword, $prn, $division, $branch, $year);

if ($stmt->execute()) {
    $userId = $stmt->insert_id;
    $stmt->close();
    $conn->close();
    sendResponse(true, ['user_id' => $userId], 'Account created successfully');
} else {
    $stmt->close();
    $conn->close();
    sendResponse(false, null, 'Failed to create account');
}
?>
