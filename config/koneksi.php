<?php
$host = "localhost";
$user = "root";
$pass = "";
$db   = "mhworld";

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("KONEKSI GAGAL");
}


