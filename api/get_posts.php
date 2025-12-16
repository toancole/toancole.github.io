<?php
header('Content-Type: application/json; charset=utf-8');
error_reporting(0);

$conn = new mysqli("localhost", "root", "", "findtailieu");
if ($conn->connect_error) {
    echo json_encode([]);
    exit;
}

$sql = "SELECT id, title, content, image FROM posts ORDER BY id DESC";
$result = $conn->query($sql);

$data = [];
while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode($data);
$conn->close();
exit;
