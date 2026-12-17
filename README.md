<div align="center">

# Resmikan

**Layar peresmian yang menyala tepat saat tangan menempel.**
Bukan video. Operator mengendalikannya dari papan ketik, atau tamu menyentuh layar sentuh langsung.

<img src="docs/gif/komando.gif" width="760" alt="Tema Ruang komando: lima telapak tangan dipindai satu per satu, hitungan mundur 3, 2, 1, lalu gedung hologram terbangun di layar">

[Pilih tema](#pilih-tema) · [Mulai](#mulai-dalam-3-langkah) · [Tombol](#tombol-pintas) · [Ubah isinya](#ubah-isinya) · [Hari acara](#di-hari-acara)

</div>

---

## Kenapa bukan video?

| Yang terjadi di panggung | Video | Resmikan |
|---|---|---|
| Sambutan molor 10 menit | Video harus dijeda dan bisa ketahuan | Layar menunggu tanpa batas waktu |
| Tamu menempelkan tangan tidak serempak | Efek sudah jalan duluan | Tiap tangan menyala saat tangan itu menempel |
| Satu pejabat batal hadir | Video harus dibuat ulang | Tekan `Shift` + angka, tempatnya hilang |
| MC mengulang hitungan | Tidak bisa mundur | `Backspace` |
| Nama gedung berubah pagi itu | Edit dan render ulang | Ketik nama baru, langsung tampil |

## Pilih tema

Tekan `T` untuk berganti tema. Semua tema memakai tombol dan urutan acara yang sama.

<table>
<tr>
<td width="50%" valign="top"><img src="docs/gif/komando.gif" width="100%" alt="Pratinjau tema Ruang komando"><br><b>Ruang komando</b> · <code>komando</code><br>Telapak dipindai jari demi jari. Gedung hologram terbangun dari bawah.</td>
<td width="50%" valign="top"><img src="docs/gif/fajar.gif" width="100%" alt="Pratinjau tema Fajar Nusantara"><br><b>Fajar Nusantara</b> · <code>fajar</code><br>Tiap tangan menyalakan kota di malam hari. Lalu matahari terbit.</td>
</tr>
<tr>
<td valign="top"><img src="docs/gif/laut.gif" width="100%" alt="Pratinjau tema Laut menyala"><br><b>Laut menyala</b> · <code>laut</code><br>Riak bercahaya keluar dari tiap tangan. Ombak menyingkap terumbu karang.</td>
<td valign="top"><img src="docs/gif/songket.gif" width="100%" alt="Pratinjau tema Tenun songket"><br><b>Tenun songket</b> · <code>songket</code><br>Benang emas menenun motif dari tiap tangan sampai kain penuh.</td>
</tr>
<tr>
<td valign="top"><img src="docs/gif/taman.gif" width="100%" alt="Pratinjau tema Taman mekar"><br><b>Taman mekar</b> · <code>taman</code><br>Bunga mekar di sekitar tiap tangan. Lalu seluruh taman ikut mekar.</td>
<td valign="top"><img src="docs/gif/cap.gif" width="100%" alt="Pratinjau tema Cap tangan"><br><b>Cap tangan</b> · <code>cap</code><br>Semburan pigmen di dinding batu, seperti lukisan gua. Ada 4 pilihan warna.</td>
</tr>
</table>

## Mulai dalam 3 langkah

Siapkan [Node.js](https://nodejs.org) 22.12 atau lebih baru dan Google Chrome.

```bash
npm install
```

```bash
npm run build
```

Lalu buka `dist/index.html` dengan klik dua kali. Selesai.

Folder `dist` berisi dua berkas. Salin keduanya ke laptop acara. Laptop itu hanya butuh Chrome, tanpa internet dan tanpa Node.js.

| Berkas | Isi |
|---|---|
| `index.html` | Seluruh aplikasi: kode, gambar, dan huruf |
| `acara.js` | Judul, nama, jumlah tangan, dan tema. Bisa diubah kapan saja |

## Urutan acara

```mermaid
flowchart LR
  A([Siaga]) -->|Spasi| B([Tempel tangan])
  B -->|angka 1 sampai 8| C([Tahan])
  C -->|Spasi| D([Hitung 3, 2, 1])
  D -->|Spasi| E([Puncak])
  E -->|Spasi| F([Foto])
  F -.->|tahan R| A
```

Layar pindah tahap hanya saat operator menekan tombol. Tidak ada tahap yang berjalan sendiri karena waktu habis.

<img src="docs/gif/konsol.gif" width="760" alt="Meja operator: layar panggung di kiri, urutan acara dan pemilih tema di kanan, daftar tangan di bawah">

## Tombol pintas

| Tombol | Fungsi |
|---|---|
| `Spasi`, `→`, atau `PageDown` | Lanjut ke tahap berikutnya |
| `1` sampai `8` | Tangan nomor itu menempel. Tekan lagi untuk melepas |
| `Shift` + angka | Orang itu absen |
| `A` | Semua tangan menempel sekaligus |
| `Backspace`, `←`, atau `PageUp` | Mundur satu langkah |
| `Enter` | Lompati yang belum menempel, atau langsung ke puncak |
| `T` | Ganti tema. Terkunci saat Tahan dan Hitung |
| `H` | Tampilkan layar saja. `Esc` untuk kembali |
| `B` atau `.` | Gelapkan layar. Tekan lagi untuk menyalakan |
| `M` | Suara menyala atau mati |
| `R`, tahan 1 detik | Ulang dari awal |

Alat penunjuk presentasi juga bisa dipakai, karena tombolnya mengirim `PageDown` dan `PageUp`.

## Ubah isinya

Buka `acara.js` dengan Notepad, ubah tulisan di antara tanda kutip, simpan, lalu muat ulang halaman.

```js
window.ACARA = {
  judul: 'Pasar Rakyat Melati',
  keterangan: 'Resmi dibuka',
  jumlahTangan: 3,
  nama: ['Bupati', 'Camat', 'Ketua Pedagang'],
  tema: 'taman',
  hitungMulai: 5
};
```

| Mau mengubah | Caranya | Build ulang? |
|---|---|:---:|
| [Judul dan semua tulisan](docs/PANDUAN-UBAH.md#2-judul-dan-tulisan-di-layar) | `acara.js` atau ketik di meja operator | Tidak |
| [Nama dan jabatan](docs/PANDUAN-UBAH.md#3-nama-dan-jabatan) | `acara.js` atau ketik di meja operator | Tidak |
| [Jumlah tangan](docs/PANDUAN-UBAH.md#4-jumlah-tangan) | `acara.js` atau tombol − dan + | Tidak |
| [Tema](docs/PANDUAN-UBAH.md#5-tema) | `acara.js` atau `T` | Tidak |
| [Hitungan, suara, kehalusan](docs/PANDUAN-UBAH.md#6-hitungan-suara-dan-kehalusan) | `acara.js` | Tidak |
| [Gambar latar](docs/PANDUAN-UBAH.md#7-gambar) | Timpa berkas di `src/gambar/` | Ya |
| [Huruf dan warna](docs/PANDUAN-UBAH.md#8-huruf-dan-warna) | `src/layar/tema/` | Ya |
| [Bentuk, ukuran, dan letak tangan](docs/PANDUAN-UBAH.md#9-bentuk-ukuran-dan-letak-tangan) | `src/layar/bentuk.js` | Ya |
| [Kecepatan gerak](docs/PANDUAN-UBAH.md#10-kecepatan-gerak) | `src/layar/LayarTema.jsx` | Ya |
| [Tema baru dari 2 gambar](docs/PANDUAN-UBAH.md#11-membuat-tema-baru-dari-2-gambar) | Salin satu berkas tema | Ya |

Panduan lengkap dengan contoh: **[docs/PANDUAN-UBAH.md](docs/PANDUAN-UBAH.md)**

## Di hari acara

1. Salin folder `dist` ke laptop utama dan laptop cadangan.
2. Cabut internet, lalu buka `index.html`. Pastikan tulisan dan gambar muncul.
3. Sambungkan laptop ke LED. Atur tampilan layar ke mode cermin.
4. Matikan mode tidur, notifikasi, dan pembaruan otomatis.
5. Latihan satu putaran penuh bersama MC. Tahan `R` untuk kembali ke awal.
6. Tekan `F11` untuk layar penuh, lalu `H` untuk menyembunyikan meja operator.
7. Duduk di tempat yang bisa melihat tangan tamu. Tekan angka tepat saat tangan menyentuh layar.

> [!IMPORTANT]
> Aplikasi ini sudah diuji dari awal sampai akhir di Chrome. Aplikasi ini belum diuji di LED panggung dan bingkai sentuh asli. Lakukan gladi di alat yang sama dengan hari acara.

## Untuk pengembang

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Pratinjau langsung saat mengubah kode |
| `npm run build` | Membuat folder `dist` |
| `npm test` | Menjalankan acara penuh di tiap tema, tanpa internet |
| `npm run gif` | Merekam ulang semua GIF di halaman ini. Butuh `ffmpeg` |
| `npm run rapi` | Merapikan format kode |

```
public/acara.js          pengaturan acara
src/Konsol.jsx           meja operator, urutan acara, tombol, suara
src/layar/LayarTema.jsx  penggambar tema berbasis gambar
src/layar/CapTangan.jsx  penggambar tema Cap tangan
src/layar/bentuk.js      bentuk dan letak tangan
src/layar/tema/          satu berkas untuk tiap tema
src/gambar/              gambar latar tiap tema
docs/PANDUAN-UBAH.md     panduan mengubah isi dan desain
```
