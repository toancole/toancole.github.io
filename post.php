<?php
// KẾT NỐI DATABASE (db.php nằm trong thư mục api)
require_once __DIR__ . "/api/db.php";

// KIỂM TRA ID
if (!isset($_GET['id']) || !is_numeric($_GET['id'])) {
    die("Bài đăng không tồn tại");
}

$id = (int)$_GET['id'];

// TRUY VẤN BÀI ĐĂNG
$sql = "SELECT * FROM posts WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    die("Bài đăng không tồn tại");
}

$post = $result->fetch_assoc();

// LẤY BÌNH LUẬN
$sql_comments = "SELECT * FROM comments WHERE post_id = ? ORDER BY id DESC";
$stmt_comments = $conn->prepare($sql_comments);
$stmt_comments->bind_param("i", $id);
$stmt_comments->execute();
$comments_result = $stmt_comments->get_result();
$comments = [];
while ($row = $comments_result->fetch_assoc()) {
    $comments[] = $row;
}
?>
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <title><?= htmlspecialchars($post['title']) ?></title>
    <link rel="stylesheet" href="/findtailieu/assets/css/style.css">
    <style>
        body { background: #86baff; color: white; font-family: Arial, sans-serif; }
        .top-bar { padding: 15px; background: #cfcfcf; }
        .top-bar .logo { color: white; text-decoration: none; font-weight: bold; }
        .subject-box { 
            margin: 50px auto; 
            max-width: 800px; 
            padding: 20px; 
            background: #fff; /* màu nền trắng */
            border-radius: 12px; 
            color: black; /* chữ màu đen */
        }
        .subject-box img { max-width: 100%; border-radius: 12px; display: block; margin-bottom: 15px; }
       #comment-box { 
    margin: 40px auto 20px auto; /* cách phần trên 40px, dưới 20px */
    max-width: 800px; 
    padding: 20px; 
    background: #617ea7ff; 
    border-radius: 12px; 
    box-shadow: 0 2px 5px rgba(0,0,0,0.2); /* tạo hiệu ứng nổi */
}

#comment-box input, 
#comment-box textarea { 
    width: 100%; 
    padding: 10px; 
    margin: 10px 0; /* tăng khoảng cách giữa các ô nhập */
    border-radius: 6px; 
    border: none; 
    box-sizing: border-box;
}

#comment-box button { 
    padding: 10px 20px; 
    border: none; 
    border-radius: 6px; 
    background: #4CAF50; 
    color: white; 
    cursor: pointer; 
    margin-top: 10px; /* cách ô nhập trên 10px */
}

#comment-box button:hover {
    background-color: #45a049;
}

    </style>
</head>
<body>

<div class="top-bar">
    <a class="logo" href="/findtailieu/index.html">FindTàiLiệu</a>
</div>

<!-- Post Box -->
<div class="subject-box">
    <h2><?= htmlspecialchars($post['title']) ?></h2>

    <?php if (!empty($post['image'])): ?>
        <img src="/findtailieu/uploads/<?= htmlspecialchars($post['image']) ?>">
    <?php endif; ?>

    <p><?= nl2br(htmlspecialchars($post['content'])) ?></p>
</div>

<!-- Bình luận -->
<div id="comment-box">
    <h3>Bình luận</h3>

    <!-- Hiển thị comment có sẵn -->
    <div id="comments">
        <?php foreach($comments as $c): ?>
            <p><b><?= htmlspecialchars($c['name']) ?>:</b> <?= htmlspecialchars($c['comment']) ?></p>
        <?php endforeach; ?>
    </div>

    <!-- Form gửi comment -->
    <input id="name" placeholder="Tên">
    <textarea id="comment" placeholder="Viết bình luận..."></textarea>
    <button onclick="send()">Gửi</button>
</div>

<script src="/findtailieu/assets/js/post.js"></script>
</body>
</html>
