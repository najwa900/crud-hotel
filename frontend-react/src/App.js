import React, { useState } from 'react';
import './App.css';

function App() {
  const [form, setForm] = useState({
    nama_tamu: '',
    email: '',
    tipe_kamar: 'Standard',
    tanggal_checkin: '',
    tanggal_checkout: ''
  });
  const [reservasi, setReservasi] = useState([]);
  const [search, setSearch] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.nama_tamu && form.email && form.tanggal_checkin && form.tanggal_checkout) {
      setReservasi([...reservasi, form]);
      setForm({
        nama_tamu: '',
        email: '',
        tipe_kamar: 'Standard',
        tanggal_checkin: '',
        tanggal_checkout: ''
      });
    }
  };

  const handleDelete = (index) => {
    const newReservasi = [...reservasi];
    newReservasi.splice(index, 1);
    setReservasi(newReservasi);
  };

  const filteredReservasi = reservasi.filter((r) =>
    r.nama_tamu.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="App">
      <div className="form-container">
        <h1>Reservasi Hotel</h1>

        <form onSubmit={handleSubmit} className="hotel-form">
          <input
            type="text"
            name="nama_tamu"
            placeholder="Nama Tamu"
            value={form.nama_tamu}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <select
            name="tipe_kamar"
            value={form.tipe_kamar}
            onChange={handleChange}
            required
          >
            <option value="Standard">Standard</option>
            <option value="Deluxe">Deluxe</option>
            <option value="Premium">Premium</option>
          </select>
          <input
            type="date"
            name="tanggal_checkin"
            value={form.tanggal_checkin}
            onChange={handleChange}
            required
          />
          <input
            type="date"
            name="tanggal_checkout"
            value={form.tanggal_checkout}
            onChange={handleChange}
            required
          />
          <button type="submit">Simpan Reservasi</button>
        </form>

        <div className="search-section">
          <input
            type="text"
            placeholder="Cari nama tamu..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="list-section">
          {filteredReservasi.length > 0 ? (
            filteredReservasi.map((r, index) => (
              <div key={index} className="hotel-card">
                <h3>{r.nama_tamu}</h3>
                <p>Email: {r.email}</p>
                <p>Tipe Kamar: {r.tipe_kamar}</p>
                <p>Check-in: {r.tanggal_checkin}</p>
                <p>Check-out: {r.tanggal_checkout}</p>
                <button onClick={() => handleDelete(index)}>Hapus</button>
              </div>
            ))
          ) : (
            <p style={{ color: 'white' }}>Belum ada data reservasi.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
