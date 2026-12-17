// PENGATURAN ACARA
// Ubah isi di antara tanda kutip, simpan, lalu muat ulang halaman. Tidak perlu build ulang.
// Panduan lengkap: docs/PANDUAN-UBAH.md

window.ACARA = {
  // --- Tulisan di layar ---
  judul: 'Gedung Pelayanan Baru',   // nama yang diresmikan
  pembuka: 'Peresmian',             // tulisan besar saat layar menunggu
  ajakan: 'Tempelkan tangan',       // saat tamu diminta maju
  siap: 'Siap diresmikan',          // saat semua tangan sudah menempel
  keterangan: 'Resmi dibuka',       // tulisan kecil di atas judul saat puncak

  // --- Orang yang menempelkan tangan, dari kiri ke kanan ---
  jumlahTangan: 5,                  // 1 sampai 8
  nama: ['Gubernur', 'Wali Kota', 'Ketua DPRD', 'Direktur Utama', 'Kepala Dinas'],

  // --- Tampilan ---
  tema: 'komando',                  // komando, fajar, laut, songket, taman, cap
  warnaCap: 'oker',                 // khusus tema cap: oker, kunyit, nila, daun

  // --- Jalannya acara ---
  hitungMulai: 3,                   // hitungan mundur dimulai dari angka ini, 1 sampai 9
  suara: true,                      // true = menyala, false = mati
  kehalusan: 0.8                    // 0.4 untuk laptop lambat, 1 untuk laptop kencang
};
