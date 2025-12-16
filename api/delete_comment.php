<?php
include "db.php";

header('Content-Type: application/json');

$id = $_POST['id'] ?? 0;
$id = (int)$id;

if($id <= 0){
    echo json_encode(['success'=>false]);
    exit;
}

$sql = "DELETE FROM comments WHERE id=?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);

if($stmt->execute()){
    echo json_encode(['success'=>true]);
}else{
    echo json_encode(['success'=>false]);
}
