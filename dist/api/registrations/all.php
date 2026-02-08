<?php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendResponse(false, null, 'Invalid request method');
}

$conn = getDBConnection();

// Get all registrations with user info
$stmt = $conn->prepare("
    SELECT r.id, r.club_id, r.status, r.created_at, r.updated_at,
           u.id as user_id, u.name as user_name, u.email as user_email, 
           u.prn as user_prn, u.division, u.branch, u.year
    FROM registrations r
    JOIN users u ON r.user_id = u.id
    ORDER BY 
        CASE r.status 
            WHEN 'pending' THEN 1 
            WHEN 'accepted' THEN 2 
            WHEN 'rejected' THEN 3 
        END,
        r.created_at DESC
");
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
