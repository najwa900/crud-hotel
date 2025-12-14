// Ambil elemen form dan list
const form = document.getElementById('reservasiForm');
const list = document.getElementById('list');

// Array untuk menyimpan data reservasi
let reservasiData = [];

// Fungsi render daftar reservasi
function renderList() {
  // Kosongkan list
  list.innerHTML = '';

  // Tampilkan setiap reservasi
  reservasiData.forEach((item, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${item.nama_tamu}</strong> - ${item.email} - ${item.tipe_kamar} - 
      Check-in: ${item.tanggal_checkin} | Check-out: ${item.tanggal_checkout}
      <button class="hapus" data-index="${index}">Hapus</button>
    `;
    list.appendChild(li);
  });

  // Tambahkan event listener tombol hapus
  const hapusButtons = document.querySelectorAll('.hapus');
  hapusButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = e.target.getAttribute('data-index');
      reservasiData.splice(index, 1); // hapus data
      renderList(); // render ulang
    });
  });
}

// Event listener form submit
form.addEventListener('submit', (e) => {
  e.preventDefault(); // hentikan reload page

  // Ambil nilai input
  const nama_tamu = document.getElementById('nama_tamu').value;
  const email = document.getElementById('email').value;
  const tipe_kamar = document.getElementById('tipe_kamar').value;
  const tanggal_checkin = document.getElementById('tanggal_checkin').value;
  const tanggal_checkout = document.getElementById('tanggal_checkout').value;

  // Tambahkan ke array
  reservasiData.push({
    nama_tamu,
    email,
    tipe_kamar,
    tanggal_checkin,
    tanggal_checkout
  });

  // Render list
  renderList();

  // Reset form
  form.reset();
});
