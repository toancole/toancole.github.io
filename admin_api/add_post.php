<?php
include "../api/db.php";

$title = $_POST['title'] ?? '';
$content = $_POST['content'] ?? '';

if ($title == '' || $content == '') {
    echo "Thiếu tiêu đề hoặc nội dung";
    exit;
}

$imageName = null;

if (!empty($_FILES['image']['name'])) {
    $folder = "../uploads/";

    if (!is_dir($folder)) {
        mkdir($folder, 0777, true);
    }

    $imageName = time() . "_" . basename($_FILES['image']['name']);
    if (!move_uploaded_file($_FILES['image']['tmp_name'], $folder . $imageName)) {
        $imageName = null;
    }
}

$sql = "INSERT INTO posts (title, content, image, created_at) VALUES (?, ?, ?, NOW())";
$stmt = $conn->prepare($sql);
$stmt->bind_param("sss", $title, $content, $imageName);

if ($stmt->execute()) {
    echo "Đăng bài thành công";
} else {
    echo "Lỗi khi đăng bài: " . $stmt->error;
}
