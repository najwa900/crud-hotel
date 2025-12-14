<?php
include "../../config/database.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = $data['id'] ?? 0;
$nama = $data['nama_tamu'] ?? '';
$email = $data['email'] ?? '';
$tipe_kamar = $data['tipe_kamar'] ?? '';
$tanggal_checkin = $data['tanggal_checkin'] ?? '';
$tanggal_checkout = $data['tanggal_checkout'] ?? '';

$sql = "UPDATE reservasi SET 
        nama_tamu='$nama',
        email='$email',
        tipe_kamar='$tipe_kamar',
        tanggal_checkin='$tanggal_checkin',
        tanggal_checkout='$tanggal_checkout'
        WHERE id=$id";

$conn->query($sql);
$conn->close();
?>
