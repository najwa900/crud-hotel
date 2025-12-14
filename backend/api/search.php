<?php
header('Content-Type: application/json');
$host = "localhost";
$db   = "crud_hotel";  
$user = "root";          
$pass = "";               

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    die(json_encode(['error' => $conn->connect_error]));
}

// Ambil query search
$q = isset($_GET['q']) ? $_GET['q'] : '';

// Query ke database
$sql = "SELECT nama_tamu, email, tipe_kamar, tanggal_checkin, tanggal_checkout 
        FROM reservasi 
        WHERE nama_tamu LIKE ?";
$stmt = $conn->prepare($sql);
$searchParam = "%$q%";
$stmt->bind_param("s", $searchParam);
$stmt->execute();
$result = $stmt->get_result();

$data = [];
while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode($data);
$conn->close();
