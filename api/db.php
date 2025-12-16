<?php
$conn = new mysqli("localhost", "root", "", "findtailieu");
if ($conn->connect_error) {
    die("Kết nối DB lỗi");
}
$conn = new mysqli("localhost", "root", "", "findtailieu");

if ($conn->connect_error) {
    die("Lỗi kết nối CSDL");
}
$conn->set_charset("utf8mb4");
$servername = "localhost";
$username = "root";      // user MySQL
$password = "";          // password MySQL
$dbname = "findtailieu"; // tên database

$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
