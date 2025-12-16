<?php
include "db.php";

header('Content-Type: application/json');

$post_id = $_GET['post_id'] ?? 0;
$post_id = (int)$post_id;

if($post_id <= 0){
    echo json_encode([]);
    exit;
}

$sql = "SELECT * FROM comments WHERE post_id=? ORDER BY id DESC";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $post_id);
$stmt->execute();
$result = $stmt->get_result();

$comments = [];
while($row = $result->fetch_assoc()){
    $comments[] = $row;
}

echo json_encode($comments);
