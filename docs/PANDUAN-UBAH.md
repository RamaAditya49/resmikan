# Panduan mengubah isi dan desain

Panduan ini berurut dari yang paling mudah. Bagian 1 sampai 6 tidak butuh kemampuan kode dan tidak butuh build ulang.

| Tanpa build ulang | Dengan build ulang |
|---|---|
| [1. Dua cara mengubah](#1-dua-cara-mengubah) | [7. Gambar](#7-gambar) |
| [2. Judul dan tulisan](#2-judul-dan-tulisan-di-layar) | [8. Huruf dan warna](#8-huruf-dan-warna) |
| [3. Nama dan jabatan](#3-nama-dan-jabatan) | [9. Bentuk, ukuran, dan letak tangan](#9-bentuk-ukuran-dan-letak-tangan) |
| [4. Jumlah tangan](#4-jumlah-tangan) | [10. Kecepatan gerak](#10-kecepatan-gerak) |
| [5. Tema](#5-tema) | [11. Tema baru dari 2 gambar](#11-membuat-tema-baru-dari-2-gambar) |
| [6. Hitungan, suara, dan kehalusan](#6-hitungan-suara-dan-kehalusan) | [12. Merekam ulang GIF](#12-merekam-ulang-gif) |

Ada masalah? Lihat [13. Kalau ada yang salah](#13-kalau-ada-yang-salah).

---

## 1. Dua cara mengubah

| | Di meja operator | Di `acara.js` |
|---|---|---|
| Cocok untuk | Perubahan mendadak di lokasi | Persiapan sebelum acara |
| Cara | Ketik di kolomnya, langsung tampil | Ubah, simpan, muat ulang halaman |
| Bertahan setelah muat ulang? | Tidak | Ya |
| Yang bisa diubah | Judul, nama, jumlah tangan, tema, suara | Semua isi di bagian 2 sampai 6 |

> [!WARNING]
> Perubahan di meja operator hilang saat halaman dimuat ulang. Tulis juga di `acara.js` kalau perubahan itu harus bertahan.

Layar LED yang sedang terbuka ikut berubah, baik dari meja operator maupun dari `acara.js`. Muat ulang meja operator hanya saat Siaga. Kalau acara sedang berjalan, tahan `R` dulu.

### Berkas `acara.js` yang mana?

- **Laptop acara atau folder hasil unduhan:** ubah `acara.js` di sebelah `index.html`.
- **Folder kode ini:** ubah `public/acara.js`. Build berikutnya menyalin berkas itu ke `dist/`.

`npm run build` menimpa `dist/acara.js`. Simpan pengaturan penting di `public/acara.js`.

### Aturan menulis `acara.js`

```js
judul: 'Gedung Pelayanan Baru',
```

- Ubah hanya tulisan di antara dua tanda kutip.
- Jangan hapus tanda koma di akhir baris.
- Angka dan `true` atau `false` tidak memakai tanda kutip.
- Untuk tulisan yang memuat tanda petik, pakai kutip ganda: `judul: "Masjid Jami' Al-Falah"`.

Nilai yang salah diganti dengan nilai bawaan. Contohnya, `jumlahTangan: 99` menjadi 8.

### Cara ketiga: lewat alamat

Tambahkan pengaturan di belakang alamat halaman. Cara ini berguna untuk menyimpan beberapa pintasan acara.

```
index.html?tema=laut&tangan=3&judul=Pelabuhan%20Baru
```

| Kata | Fungsi |
|---|---|
| `tema` | Kode tema |
| `tangan` | Jumlah tangan |
| `judul` | Nama yang diresmikan. Spasi ditulis `%20` |
| `kehalusan` | Angka 0.4 sampai 1 |
| `layar=1` | Langsung tampil tanpa meja operator |

---

## 2. Judul dan tulisan di layar

| Pengaturan | Muncul saat | Contoh |
|---|---|---|
| `judul` | Semua tahap | `'RSUD Cempaka'` |
| `pembuka` | Siaga, tulisan paling besar | `'Grand Opening'` |
| `ajakan` | Tempel tangan | `'Silakan tempelkan tangan'` |
| `siap` | Tahan, saat semua tangan sudah menempel | `'Siap diluncurkan'` |
| `keterangan` | Puncak dan Foto, di atas judul | `'Resmi diluncurkan'` |

Contoh untuk peluncuran aplikasi:

```js
judul: 'Aplikasi Warga Digital',
pembuka: 'Peluncuran',
ajakan: 'Tempelkan tangan',
siap: 'Siap diluncurkan',
keterangan: 'Resmi diluncurkan',
```

Panjang judul menentukan ukuran hurufnya. Judul pendek tampil besar. Judul panjang mengecil dan turun ke baris kedua.

| Panjang judul | Hasil |
|---|---|
| Sampai 22 huruf | Satu baris besar. Paling enak dibaca dari jauh |
| 23 sampai 50 huruf | Dua baris |
| Lebih dari 50 huruf | Tetap muat, tetapi kecil. Singkat kalau bisa |

Tema Ruang komando memakai kalimat ajakan sendiri: "Tempelkan telapak tangan". Ubah di `src/layar/tema/komando.js` pada baris `ajakan`, atau hapus baris itu supaya tema ini mengikuti `acara.js`.

---

## 3. Nama dan jabatan

Tulis nama dari kiri ke kanan. Nomor di papan ketik mengikuti urutan ini.

```js
nama: ['Gubernur', 'Wali Kota', 'Ketua DPRD', 'Direktur Utama', 'Kepala Dinas'],
```

- Jabatan lebih mudah dibaca dari jauh daripada nama lengkap dengan gelar.
- Nama yang panjang otomatis turun ke baris kedua.
- Pakai paling banyak 25 huruf untuk tiap nama kalau ada 6 tangan atau lebih.
- Tempat tanpa nama tampil sebagai "Tamu 6", "Tamu 7", dan seterusnya.
- Tulis `''` untuk tempat yang tidak memakai nama.

**Ada yang batal hadir?** Jangan ubah daftar. Tekan `Shift` + nomornya saat tahap Tempel tangan. Tempatnya hilang dari layar dan acara tetap bisa lanjut.

---

## 4. Jumlah tangan

```js
jumlahTangan: 5,
```

Isi 1 sampai 8. Ukuran dan jarak tangan menyesuaikan sendiri.

Supaya bahu tamu tidak saling menutup, jarak antartangan di layar sebaiknya sekitar 1 meter.

| Jumlah tangan | Lebar LED untuk jarak 1 meter |
|---|---|
| 1 | Bebas |
| 2 sampai 5 | 5,5 m |
| 6 | 6,5 m |
| 7 | 7,5 m |
| 8 | 8,5 m |

LED lebih sempit dan hanya ada 2 atau 3 tangan? Renggangkan tangannya dengan `JARAK_MAKS = 560` di [bagian 9](#9-bentuk-ukuran-dan-letak-tangan).

Tombol − dan + di meja operator berfungsi saat Siaga dan Tempel tangan. Mengubah jumlah akan melepas semua tangan yang sudah menempel.

---

## 5. Tema

```js
tema: 'songket',
```

| Kode | Nama | Cocok untuk |
|---|---|---|
| `komando` | Ruang komando | Gedung, pusat data, kantor polisi, aplikasi |
| `fajar` | Fajar Nusantara | Program nasional, energi, telekomunikasi |
| `laut` | Laut menyala | Pelabuhan, perikanan, wisata bahari |
| `songket` | Tenun songket | Acara adat, festival, museum, hotel |
| `taman` | Taman mekar | Taman kota, rumah sakit, sekolah, perumahan |
| `cap` | Cap tangan | Museum, situs budaya, acara seni |

Tema `cap` punya 4 warna. Pilih dengan `warnaCap`: `oker`, `kunyit`, `nila`, atau `daun`.

**Mengatur urutan atau menyembunyikan tema** (butuh build ulang). Buka `src/layar/tema/index.js`:

```js
export const daftarTema = [komando, fajar, laut, songket, taman, cap];
```

Urutan di baris ini sama dengan urutan tombol dan tombol `T`. Hapus satu nama untuk menyembunyikan temanya.

---

## 6. Hitungan, suara, dan kehalusan

```js
hitungMulai: 3,
suara: true,
kehalusan: 0.8
```

| Pengaturan | Nilai | Keterangan |
|---|---|---|
| `hitungMulai` | 1 sampai 9 | Satu tekan `Spasi` untuk satu angka |
| `suara` | `true` atau `false` | Tombol `M` tetap bisa mengubahnya saat acara |
| `kehalusan` | 0.4 sampai 1 | Ketajaman gambar yang bergerak, tidak berlaku untuk tema `cap` |

Aplikasi menurunkan kehalusan sendiri kalau laptop tidak kuat. Kalau gerakan tetap tersendat, isi `0.5`.

---

Mulai dari sini, setiap perubahan butuh build ulang. Ambil kodenya dulu dan siapkan Node.js, seperti di [README bagian Untuk pengembang](../README.md#untuk-pengembang). Lalu jalankan:

```bash
npm run build
```

Untuk melihat hasil langsung sambil mengubah, jalankan `npm run dev` dan buka alamat yang muncul.

---

## 7. Gambar

Gambar tiap tema ada di `src/gambar/<kode tema>/`. Timpa berkasnya dengan **nama yang sama**, lalu build ulang.

| Berkas | Muncul saat | Aturan gambar |
|---|---|---|
| `komando/hologram.jpg` | Puncak | Latar hitam polos. Objek di 62% bagian bawah |
| `komando/telapak.jpg` | Semua tahap | Bujur sangkar. Telapak putih, latar hitam, ibu jari di kiri |
| `fajar/bumi-malam.jpg` | Sebelum puncak | Garis cakrawala di tengah tinggi gambar |
| `fajar/bumi-fajar.jpg` | Puncak | Sama persis dengan versi malam, ditambah matahari di tengah |
| `laut/laut-malam.jpg` | Sebelum puncak | Gelap dan merata |
| `laut/laut-karang.jpg` | Puncak | 38% bagian atas tenang, untuk tempat judul |
| `songket/songket.jpg` | Semua tahap | 33% bagian atas polos, motif penuh di bawahnya |
| `taman/taman-kuncup.jpg` | Sebelum puncak | Gelap. Susunan sama dengan versi mekar |
| `taman/taman-mekar.jpg` | Puncak | Bagian atas tengah gelap, untuk tempat judul |
| `<tema>/kecil.jpg` | Tombol pemilih tema | 132 × 120 titik |

**Ukuran:** 1672 × 941 atau 1920 × 1080, format JPG, di bawah 600 KB. `telapak.jpg` berukuran 1024 × 1024.

### Contoh paling sering: pakai gedung klien sendiri

Tema Ruang komando paling mudah dipersonalisasi, karena hanya satu gambar yang diganti.

1. Siapkan gambar gedung bergaya hologram dengan latar hitam polos.
2. Simpan sebagai `src/gambar/komando/hologram.jpg`.
3. Jalankan `npm run build`.
4. Buka `dist/index.html`, lalu tekan `Spasi`, `A`, dan `Spasi` empat kali untuk melihat puncaknya.

Contoh perintah untuk pembuat gambar AI. Lampirkan foto atau gambar rancangan gedungnya:

```text
Ubah gedung pada gambar terlampir menjadi proyeksi hologram 3D.
Garis cahaya tipis warna putih es dan biru muda, sedikit lampu hangat di dalam gedung.
Latar hitam polos di seluruh gambar. Rasio 16:9.
Gedung di tengah, lebarnya 75% gambar, dan seluruhnya berada di 62% bagian bawah.
Pertahankan bentuk atap, jumlah lantai, dan jumlah tiang seperti gambar asli.
Tanpa tulisan, tanpa logo, tanpa orang.
```

### Mengganti pasangan gambar

Tema `fajar`, `laut`, dan `taman` memakai dua gambar: sebelum dan sesudah. Buat gambar pertama dulu. Lalu minta gambar kedua sebagai **suntingan dari gambar pertama**, supaya posisi bendanya tidak bergeser.

```text
Sunting gambar terlampir. Pertahankan kamera, susunan, dan letak semua benda.
Ubah hanya waktunya: dari malam menjadi pagi yang cerah.
```

> [!TIP]
> Tulisan putih tampil di sepertiga atas layar. Gambar yang ramai atau terang di bagian itu membuat judul sulit dibaca.

---

## 8. Huruf dan warna

Tiap tema punya satu berkas di `src/layar/tema/`. Contoh dari `songket.js`:

| Baris | Fungsi |
|---|---|
| `nama` | Nama tema di meja operator |
| `huruf` | Jenis huruf |
| `tebal`, `tebalKecil` | Ketebalan judul, dan ketebalan nama |
| `rata` | `'left'` untuk rata kiri, `'center'` untuk tengah |
| `besarPembuka`, `besarAjakan` | Ukuran tulisan, dalam persen lebar layar |
| `teks` | Warna tulisan saat Siaga dan Tempel tangan |
| `bayang` | Bayangan di belakang tulisan |
| `papan` | Alas di belakang nama. `'transparent'` untuk tanpa alas |
| `tombol` | Warna tombol di meja operator, lalu warna tulisannya |
| `kalimatPuncak` | Penjelasan untuk operator saat puncak |
| `nada` | Delapan nada untuk delapan tangan. `null` untuk gendang dan gong |

### Mengganti jenis huruf

1. Pilih huruf di [fontsource.org](https://fontsource.org). Contoh ini memakai Playfair Display.
2. Pasang hurufnya:

   ```bash
   npm install @fontsource/playfair-display
   ```

3. Tambahkan di `src/huruf.css`, di antara baris `@import` yang lain:

   ```css
   @import '@fontsource/playfair-display/latin-400.css';
   @import '@fontsource/playfair-display/latin-700.css';
   ```

4. Ubah berkas temanya:

   ```js
   huruf: '"Playfair Display", Georgia, serif',
   tebal: 700,
   tebalKecil: 400,
   ```

Angka di `tebal` dan `tebalKecil` harus sama dengan angka di nama berkas `latin-….css`.

Huruf yang lebar bisa membuat "Tempelkan tangan" turun ke baris kedua. Kalau itu terjadi, kecilkan `besarAjakan`, misalnya dari `6.2` menjadi `4.6`.

### Memakai huruf resmi milik klien

Simpan berkas `.woff2` di `src/huruf/`. Lalu tambahkan di bagian bawah `src/huruf.css`:

```css
@font-face {
  font-family: 'Huruf Klien';
  src: url('./huruf/huruf-klien.woff2') format('woff2');
  font-weight: 700;
}
```

### Warna cahaya dan efek

Warna efek ada di bagian `lukisan`, dalam bentuk `vec3(merah, hijau, biru)` dengan nilai 0 sampai 1. Contoh dari `komando.js`:

```glsl
vec3 es=vec3(.72,.94,1.), si=vec3(.10,.62,.92), am=vec3(1.,.62,.18), hj=vec3(.30,1.,.58);
```

| Nama | Warna | Dipakai untuk |
|---|---|---|
| `es` | Putih es | Garis terang |
| `si` | Biru | Jaring dan lingkaran |
| `am` | Jingga | Garis pindai |
| `hj` | Hijau | Tangan yang diterima |

Untuk mengubah kode warna web menjadi `vec3`, bagi tiap nilai dengan 255. Contoh: `rgb(230, 57, 70)` menjadi `vec3(.90,.22,.27)`. Angka bulat tetap memakai titik, misalnya `1.` bukan `1`.

### Warna tema Cap tangan

Pilihan `oker`, `kunyit`, `nila`, dan `daun` ada di fungsi `warna` dalam `src/layar/CapTangan.jsx`. Ubah angka `[merah, hijau, biru]` pada salah satunya. Samakan juga warna tombolnya di `src/layar/tema/cap.js`.

---

## 9. Bentuk, ukuran, dan letak tangan

Semua ada di bagian atas `src/layar/bentuk.js` dan berlaku untuk semua tema.

| Nama | Bawaan | Fungsi |
|---|---|---|
| `Y_TANGAN` | `676` | Letak tangan dari atas, dari total 1080. Makin besar, makin ke bawah |
| `JARAK_MAKS` | `340` | Jarak terjauh antara dua tangan |
| `SKALA_MAKS` | `1.12` | Ukuran tangan terbesar |
| `NAIK_TURUN` | 8 angka | Beda tinggi tiap tangan |
| `UKURAN` | 8 angka | Beda ukuran tiap tangan |
| `MIRING` | 8 angka | Kemiringan tiap tangan, dalam derajat |
| `TANGAN_KIRI` | 8 nilai | `true` untuk tangan kiri, `false` untuk tangan kanan |

Isi `NAIK_TURUN` dan `MIRING` dengan nol semua kalau ingin barisan yang rata.

### Menyesuaikan dengan tinggi LED

Tangan orang dewasa nyaman menempel pada ketinggian 120 sampai 130 cm dari lantai panggung.

```
Y_TANGAN = 1080 × (tinggi tepi atas LED − 125) ÷ tinggi gambar LED
```

Contoh: LED setinggi 340 cm berdiri di lantai panggung. Tepi atasnya di 340 cm. Hasilnya `1080 × (340 − 125) ÷ 340 = 683`.

Jaga `Y_TANGAN` di antara 640 dan 800. Di bawah 640, tangan menabrak judul. Di atas 800, tangan terpotong tepi bawah.

---

## 10. Kecepatan gerak

Tiga angka di bagian atas `src/layar/LayarTema.jsx` berlaku untuk lima tema berbasis gambar:

| Nama | Bawaan | Fungsi |
|---|---|---|
| `LAMA_TANGAN` | `1.3` | Detik, dari tangan menempel sampai gambarnya penuh |
| `LAMA_MASUK` | `700` | Milidetik, peralihan antartahap |
| `KECEPATAN_PUNCAK` | `1` | `0.5` dua kali lebih lambat, `2` dua kali lebih cepat |

Pindaian telapak di tema `komando` punya waktunya sendiri di `komando.js`. Tema `cap` memakai `1300` untuk tangan dan `2400` untuk puncak di `CapTangan.jsx`.

---

## 11. Membuat tema baru dari 2 gambar

Cara termudah adalah menyalin tema `taman`. Tema ini membuka gambar kedua dari tiap tangan, jadi cocok untuk pasangan gambar apa pun. Contoh ini membuat tema `gedung`: lahan kosong menjadi gedung jadi.

1. Buat folder `src/gambar/gedung/` dan isi tiga gambar:

   | Berkas | Isi |
   |---|---|
   | `sebelum.jpg` | Lahan kosong saat senja |
   | `sesudah.jpg` | Gedung jadi dari sudut yang sama |
   | `kecil.jpg` | Potongan 132 × 120 untuk tombol |

2. Salin `src/layar/tema/taman.js` menjadi `src/layar/tema/gedung.js`.

3. Ubah bagian atasnya:

   ```js
   import kecil from '../../gambar/gedung/kecil.jpg';
   import sebelum from '../../gambar/gedung/sebelum.jpg';
   import sesudah from '../../gambar/gedung/sesudah.jpg';

   export default {
     id: 'gedung',
     nama: 'Gedung baru',
     kecil,
     gambar: [sebelum, sesudah],
   ```

   Sesuaikan juga `huruf`, `papan`, `tombol`, dan `kalimatPuncak`.

4. Hapus kelopak bunga yang jatuh. Cari satu baris di `lukisan` yang diawali tulisan ini, lalu hapus baris itu:

   ```glsl
   if(uP>=0.)for(int L=0;L<2;L++)
   ```

5. Daftarkan di `src/layar/tema/index.js`:

   ```js
   import gedung from './gedung.js';

   export const daftarTema = [gedung, komando, fajar, laut, songket, taman, cap];
   ```

6. Jalankan `npm run build`, lalu tulis `tema: 'gedung'` di `public/acara.js`.

### Yang tersedia untuk efek buatan sendiri

Bagian `lukisan` adalah shader GLSL. Nilai ini sudah terisi untuk tiap bingkai:

| Nama | Isi |
|---|---|
| `koord()` | Letak titik, 0 sampai 1920 dan 0 sampai 1080 dari kiri atas |
| `uT` | Waktu berjalan, dalam detik |
| `uSiaga`, `uBuka`, `uHold`, `uAngka`, `uF` | 0 sampai 1 untuk tahap Siaga, tempat tangan terbuka, Tahan, Hitung, dan Foto |
| `uP` | Detik sejak puncak. `-1` sebelum puncak |
| `uN` | Jumlah tangan |
| `uH[i]` | Tangan ke-i: letak x, letak y, kemajuan 0 sampai 1, umur dalam detik. Umur `-1` belum menempel, `-2` absen |
| `uS[i]` | Ukuran tangan dan arah cerminnya |
| `uA`, `uB` | Gambar pertama dan kedua |
| `sdf(uTang, p)` | Jarak titik ke tepi tangan. Negatif berarti di dalam |
| `sdf(uTeks, p)` | Jarak titik ke tepi huruf judul atau angka |

---

## 12. Merekam ulang GIF

Rekam ulang setelah mengubah gambar, huruf, atau warna, supaya README tetap sesuai. Pasang `ffmpeg` dulu.

```bash
npm run build
```

```bash
npm run gif
```

Perintah itu juga merekam meja operator (`konsol`) dan dua jendela bersama (`led`).

Untuk satu tema saja:

```bash
npm run gif -- laut
```

Untuk tema baru, tulis kodenya dengan cara yang sama: `npm run gif -- gedung`.

---

## 13. Kalau ada yang salah

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| Isi `acara.js` tidak berubah di layar | Halaman belum dimuat ulang, atau berkas yang diubah salah | Tekan `Ctrl` + `R`. Ubah berkas di sebelah `index.html` yang dibuka |
| Semua isi kembali ke bawaan | Ada tanda kutip atau koma yang hilang di `acara.js` | Bandingkan dengan contoh di bagian 1 |
| `L` tidak membuka jendela | Chrome menahan pop-up | Klik ikon pop-up di ujung kanan kolom alamat, pilih izinkan, lalu tekan `L` lagi |
| Jendela LED muncul di laptop | Windows memakai mode Duplikat, atau izin layar kedua ditolak | Tekan `Windows` + `P`, pilih Perluas. Atau geser jendela itu ke LED, lalu tekan `L` |
| Layar LED tidak penuh | Jendela LED belum menerima tombol | Klik sekali di jendela LED, atau tekan `L` sekali lagi |
| Layar LED berhenti bergerak | Jendela lain menutupi layar LED | Tekan `L` di meja operator |
| Tombol tidak berfungsi | Kursor masih di kolom tulisan | Tekan `Esc` atau klik area kosong |
| `T` tidak mengganti tema | Tema terkunci saat Tahan dan Hitung | Tekan `Backspace` sampai Tempel tangan |
| Gerakan tersendat | Kartu grafis laptop lemah | Isi `kehalusan: 0.5`. Cabut mode hemat daya |
| Gambar diam, tidak bergerak | Sistem operasi memakai mode kurangi gerakan | Matikan mode itu di pengaturan aksesibilitas |
| Tidak ada suara | Suara mati, atau belum ada tombol yang ditekan | Tekan `M`. Periksa keluaran suara laptop |
| Gambar baru tidak muncul | Belum build ulang, atau namanya berbeda | Samakan nama berkas, lalu `npm run build` |
| Judul sulit dibaca | Bagian atas gambar terlalu terang | Gelapkan sepertiga atas gambar |
| Layar hitam setelah mengubah `lukisan` | Ada salah ketik di shader | Tekan `F12`, buka Console, lalu baca nomor barisnya |
