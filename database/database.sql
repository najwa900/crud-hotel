CREATE DATABASE crud_hotel;
USE crud_hotel;


CREATE TABLE reservasi (
id INT AUTO_INCREMENT PRIMARY KEY,
nama_tamu VARCHAR(100),
email VARCHAR(100),
tipe_kamar VARCHAR(50),
tanggal_checkin DATE,
tanggal_checkout DATE
);


