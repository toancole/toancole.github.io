<?php
include "../api/db.php";

$result = $conn->query("SELECT * FROM posts ORDER BY id DESC");

$posts = [];

while ($row = $result->fetch_assoc()) {
    $posts[] = $row;
}

echo json_encode($posts);

header('Content-Type: application/json');

$result = $conn->query("SELECT id, title FROM posts ORDER BY id DESC");

$posts = [];
while($row = $result->fetch_assoc()){
    $posts[] = $row;
}

echo json_encode($posts);
$result = $conn->query("SELECT * FROM posts ORDER BY id DESC");
$posts = [];
while($row = $result->fetch_assoc()){
    $posts[] = $row;
}

echo json_encode($posts);
