<?php
require_once __DIR__ . "/db.php";
header('Content-Type: application/json');

// Lấy dữ liệu JSON
$data = json_decode(file_get_contents('php://input'), true);
if(!$data || !isset($data['post_id'], $data['name'], $data['comment'])){
    echo json_encode(['success'=>false, 'error'=>'Thiếu dữ liệu']);
    exit;
}

$post_id = (int)$data['post_id'];
$name = trim($data['name']);
$comment = trim($data['comment']);

if(empty($name) || empty($comment)){
    echo json_encode(['success'=>false, 'error'=>'Tên hoặc nội dung trống']);
    exit;
}

// Thêm comment vào database
$stmt = $conn->prepare("INSERT INTO comments (post_id, name, comment) VALUES (?, ?, ?)");
$stmt->bind_param("iss", $post_id, $name, $comment);

if($stmt->execute()){
    echo json_encode(['success'=>true]);
} else {
    echo json_encode(['success'=>false, 'error'=>'Lỗi database']);
}
