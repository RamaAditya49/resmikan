<div align="center">

# Resmikan

**Layar peresmian yang menyala tepat saat tangan menempel.**
Bukan video. Operator mengendalikannya dari papan ketik, atau tamu menyentuh layar sentuh langsung.

**[Unduh resmikan.zip](https://github.com/RamaAditya49/resmikan/releases/latest/download/resmikan.zip)** · ekstrak, lalu klik dua kali `index.html`

<img src="docs/gif/komando.gif" width="760" alt="Tema Ruang komando: lima telapak tangan dipindai satu per satu, hitungan mundur 3, 2, 1, lalu gedung hologram terbangun di layar">

[Pilih tema](#pilih-tema) · [Mulai](#mulai-dalam-3-langkah) · [Layar LED](#layar-led-terpisah) · [Tombol](#tombol-pintas) · [Ubah isinya](#ubah-isinya) · [Hari acara](#di-hari-acara) · [Lisensi](#lisensi)

</div>

---

## Kenapa bukan video?

| Yang terjadi di panggung | Video | Resmikan |
|---|---|---|
| Sambutan molor 10 menit | Video harus dijeda dan bisa ketahuan | Layar menunggu tanpa batas waktu |
| Tamu menempelkan tangan tidak serempak | Efek sudah jalan duluan | Tiap tangan menyala saat tangan itu menempel |
| Satu pejabat batal hadir | Video harus dibuat ulang | Tekan `Shift` + angka, tempatnya hilang |
| MC mengulang hitungan | Tidak bisa mundur | `Backspace` |
| Operator perlu tahu tahap berikutnya | Menebak dari durasi video | Meja operator tampil di laptop, tamu hanya melihat layar |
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

Laptop acara hanya butuh Google Chrome. Tidak perlu internet, Git, atau Node.js.

1. Unduh **[resmikan.zip](https://github.com/RamaAditya49/resmikan/releases/latest/download/resmikan.zip)**.
2. Klik kanan zip, lalu pilih **Ekstrak Semua**.
3. Buka folder `resmikan`, lalu klik dua kali `index.html`.

Salin seluruh folder `resmikan` ke laptop acara. Isinya:

| Berkas | Isi |
|---|---|
| `index.html` | Seluruh aplikasi: kode, gambar, dan huruf |
| `acara.js` | Judul, nama, jumlah tangan, dan tema. Bisa diubah kapan saja |
| `BACA-DULU.txt` | Cara membuka dan tombol utama |
| `LICENSE`, `NOTICE`, `LISENSI-PIHAK-LAIN.txt` | Lisensi. Sertakan saat Anda membagikan folder ini |

Mau mengganti gambar, huruf, atau bentuk tangan? Build sendiri dari kode. Lihat [Untuk pengembang](#untuk-pengembang).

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

## Layar LED terpisah

Operator melihat meja kendali di laptop. Tamu hanya melihat layar acara di LED.

<img src="docs/gif/led.gif" width="900" alt="Dua jendela berjalan bersama: meja operator di laptop sebelah kiri, layar acara penuh di LED sebelah kanan">

1. Sambungkan LED, lalu atur layar Windows ke mode **Perluas**: tekan `Windows` + `P`, pilih **Perluas**.
2. Buka `index.html` di laptop, lalu tekan `L`.
3. Pilih **Izinkan** kalau Chrome meminta izin. Jendela baru muncul di LED.
4. Tekan `L` sekali lagi. Layar LED menjadi penuh.

| Kejadian | Yang terjadi |
|---|---|
| Tamu menyentuh LED yang punya bingkai sentuh | Tangan itu menyala di LED dan di meja operator |
| Tombol ditekan saat jendela LED aktif | Tetap jalan, sama seperti dari meja operator |
| Jendela LED tertutup | Meja operator memberi tahu. Tekan `L`, layar kembali ke tahap yang sama |
| Meja operator termuat ulang di tengah acara | LED tidak berubah. Meja melanjutkan dari tahap terakhir |

## Tombol pintas

| Tombol | Fungsi |
|---|---|
| `Spasi`, `→`, atau `PageDown` | Lanjut ke tahap berikutnya |
| `1` sampai `8` | Tangan nomor itu menempel. Tekan lagi untuk melepas |
| `Shift` + angka | Orang itu absen |
| `A` | Semua tangan menempel sekaligus |
| `Backspace`, `←`, atau `PageUp` | Mundur satu langkah |
| `Enter` | Lompati yang belum menempel, atau langsung ke puncak |
| `L` | Buka layar LED. Tekan lagi supaya penuh |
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

1. Salin folder `resmikan` ke laptop utama dan laptop cadangan. Kalau Anda build sendiri, salin folder `dist`.
2. Cabut internet, lalu buka `index.html`. Pastikan tulisan dan gambar muncul.
3. Sambungkan laptop ke LED, lalu [buka layar LED](#layar-led-terpisah) dengan `L`.
4. Matikan mode tidur, notifikasi, dan pembaruan otomatis.
5. Latihan satu putaran penuh bersama MC. Tahan `R` untuk kembali ke awal.
6. Pastikan tombol `L` di meja operator bertuliskan "Layar LED tampil penuh".
7. Duduk di tempat yang bisa melihat tangan tamu. Tekan angka tepat saat tangan menyentuh layar.

**Rencana cadangan.** Kalau layar kedua tidak terbaca, atur Windows ke mode **Duplikat**. Tekan `F11`, lalu `H`. Laptop dan LED menampilkan layar acara yang sama.

> [!IMPORTANT]
> Aplikasi ini sudah diuji dari awal sampai akhir di Chrome. Aplikasi ini belum diuji di LED panggung dan bingkai sentuh asli. Lakukan gladi di alat yang sama dengan hari acara.

## Untuk pengembang

Siapkan [Git](https://git-scm.com), [Node.js](https://nodejs.org) 22.12 atau lebih baru, dan Google Chrome.

```bash
git clone https://github.com/RamaAditya49/resmikan.git && cd resmikan
```

```bash
npm install
```

```bash
npm run build
```

Folder `dist` berisi `index.html` dan `acara.js`, sama seperti isi zip. Buka `dist/index.html` dengan klik dua kali.

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Pratinjau langsung saat mengubah kode |
| `npm run build` | Membuat folder `dist` |
| `npm run paket` | Membuat `rilis/resmikan.zip` dari folder `dist`, lengkap dengan lisensi |
| `npm test` | Menjalankan acara penuh di tiap tema, tanpa internet |
| `npm run gif` | Merekam ulang semua GIF di halaman ini. Butuh `ffmpeg` |
| `npm run rapi` | Merapikan format kode |

```
public/acara.js          pengaturan acara
src/Konsol.jsx           meja operator, urutan acara, tombol, suara
src/LayarLed.jsx         jendela layar LED
src/layar/Layar.jsx      memilih penggambar sesuai tema
src/layar/LayarTema.jsx  penggambar tema berbasis gambar
src/layar/CapTangan.jsx  penggambar tema Cap tangan
src/layar/bentuk.js      bentuk dan letak tangan
src/layar/tema/          satu berkas untuk tiap tema
src/gambar/              gambar latar tiap tema
docs/PANDUAN-UBAH.md     panduan mengubah isi dan desain
```

Punya tema baru atau perbaikan? Kirim pull request. Jalankan `npm test` dulu, dan pakai nama contoh, bukan nama pejabat atau acara asli.

## Lisensi

Resmikan bebas dipakai, diubah, dibagikan, dan dijual dengan lisensi [Apache 2.0](LICENSE). Syaratnya satu: **cantumkan sumbernya**.

Salin cantuman ini saat Anda membagikan aplikasi, kode, atau hasil ubahannya:

```
Memakai Resmikan karya Rama Aditya
https://github.com/RamaAditya49/resmikan
```

Taruh di README, halaman "Tentang", atau dokumen yang ikut dibagikan, dan sertakan berkas [NOTICE](NOTICE). Untuk acara, cantumkan juga di susunan acara atau layar penutup kalau memungkinkan.

Huruf dan pustaka pihak lain memakai lisensinya masing-masing. Daftarnya ada di [NOTICE](NOTICE). Teks lengkapnya ada di `LISENSI-PIHAK-LAIN.txt` di dalam `resmikan.zip`.
