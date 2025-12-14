<?php
include "../../config/database.php";

$data = json_decode(file_get_contents("php://input"), true);
$id = $data['id'] ?? 0;

$conn->query("DELETE FROM reservasi WHERE id = $id");
$conn->close();
?>
