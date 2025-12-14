<?php
include "../../config/database.php";

// ambil data JSON
$data = json_decode(file_get_contents("php://input"), true);

// debug: tulis data ke file untuk cek
// file_put_contents("debug.txt", print_r($data, true));

$nama = $data['nama_tamu'] ?? '';
$email = $data['email'] ?? '';
$tipe_kamar = $data['tipe_kamar'] ?? '';
$tanggal_checkin = $data['tanggal_checkin'] ?? '';
$tanggal_checkout  = $data['tanggal_checkout'] ?? '';

$sql = "INSERT INTO reservasi (nama_tamu, email, tipe_kamar, tanggal_checkin, tanggal_checkout)
        VALUES ('$nama', '$email', '$tipe_kamar', '$tanggal_checkin', '$tanggal_checkout')";

if ($conn->query($sql) === TRUE) {
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "error", "message" => $conn->error]);
}

$conn->close();
?>
