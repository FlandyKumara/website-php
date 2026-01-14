<?php
require_once __DIR__ . '/../config/koneksi.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    die('AKSES TIDAK DIIZINKAN');
}

$name    = htmlspecialchars(trim($_POST['name']));
$email   = htmlspecialchars(trim($_POST['email']));
$phone   = htmlspecialchars(trim($_POST['phone']));
$message = htmlspecialchars(trim($_POST['message']));

$filePath = null;

/* UPLOAD FILE (OPSIONAL) */
if (!empty($_FILES['file']['name'])) {
    $uploadDir = __DIR__ . '/../uploads/';
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    $fileName = time() . '_' . basename($_FILES['file']['name']);
    $targetFile = $uploadDir . $fileName;

    if (move_uploaded_file($_FILES['file']['tmp_name'], $targetFile)) {
        $filePath = 'uploads/' . $fileName;
    }
}

/* SIMPAN KE DATABASE */
$stmt = $conn->prepare("
    INSERT INTO contact_messages (name, email, phone, message, file_path)
    VALUES (?, ?, ?, ?, ?)
");

$stmt->bind_param("sssss", $name, $email, $phone, $message, $filePath);

if ($stmt->execute()) {
    header("Location: ../webdesign.php?status=success");
    exit;
} else {
    echo "GAGAL MENYIMPAN DATA";
}
