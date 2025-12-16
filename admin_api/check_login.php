<?php
session_start();
if (!isset($_SESSION['admin'])) {
    http_response_code(401);
    exit;
}
