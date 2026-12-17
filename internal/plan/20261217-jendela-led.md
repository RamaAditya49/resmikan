---
type: plan
id: 20261217-jendela-led
status: in-progress    # draft | in-progress | blocked | done
spec: internal/spec/20261217-jendela-led.md
created: 2026-12-17
updated: 2026-12-17
---

# Plan: Jendela LED terpisah

## Pendekatan

Meja operator membuka jendela kedua dari berkas yang sama dengan `?layar=led`. Meja operator tetap memegang semua keadaan acara. Jendela LED hanya menggambar keadaan itu dan mengirim balik tombol serta sentuhan.
Kedua jendela berbicara lewat `postMessage` antara `window.opener` dan hasil `window.open`. Hubungan ini bertahan saat salah satu jendela dimuat ulang. `BroadcastChannel` tidak dipakai, karena dua meja operator yang terbuka bisa berebut satu LED.

## Pesan antarjendela

Semua pesan berbentuk `{ resmikan: 1, jenis, ... }` dan dikirim dengan tujuan `*`, karena asal `file://` selalu terbaca `null`.

| Arah | `jenis` | Isi | Kapan |
|------|---------|-----|-------|
| Meja ke LED | `keadaan` | `keadaan: { tema, fase, hitung, jumlah, acara, gelap, orang }`, `pengaturan: acara` | Tiap keadaan berubah, dan sebagai jawaban `hadir` pertama |
| LED ke meja | `hadir` | `penuh`, `tampak`, `keadaan` terakhir atau `null` | Saat mulai, tiap 500 ms, dan saat layar penuh atau tampak berubah |
| LED ke meja | `sentuh` | `i` (0 sampai 7) | Tamu menyentuh tempat tangan |
| LED ke meja | `tekan`, `lepas` | `key`, `code`, `shiftKey`, `repeat` | Tombol ditekan atau dilepas di jendela LED |

- Meja menerima pesan hanya bila `e.source.opener === window`.
- LED menerima pesan hanya bila `e.source === window.opener`.

## Status LED di meja operator

| Status | Artinya | Tombol `L` di meja berbunyi | `L` melakukan |
|--------|---------|------------------------------|---------------|
| `belum` | Belum pernah dibuka | Buka layar LED | Buka jendela |
| `membuka` | Jendela ada, belum ada `hadir` | Membuka layar LED | Fokus ke jendela LED |
| `jendela` | Tersambung, belum penuh | Penuhkan layar LED | Fokus ke jendela LED, `L` berikutnya membuatnya penuh |
| `penuh` | Tersambung dan penuh | Layar LED tampil penuh | Pesan saja |
| `tertutup` | Tertutup jendela lain | Tampilkan lagi layar LED | Fokus ke jendela LED |
| `macet` | 8 kali periksa tanpa `hadir` selagi tampak | Muat ulang layar LED | `window.open` dengan nama yang sama |
| `putus` | Jendela ditutup | Buka lagi layar LED | Buka jendela |

## Langkah

- [x] 1. Pilih penggambar tema di satu komponen — berkas: `src/layar/Layar.jsx`, `src/Konsol.jsx` — AC: AC-02 — verifikasi: `npm test`
- [x] 2. Buat jendela LED — berkas: `src/LayarLed.jsx`, `src/main.jsx`, `src/acara.js` — AC: AC-01, AC-03, AC-04, AC-05, AC-10 — verifikasi: `npm test`
- [x] 3. Sambungkan meja operator — berkas: `src/Konsol.jsx` — AC: AC-01 sampai AC-08 — verifikasi: `npm test`
- [x] 4. Ringankan pratinjau dan pecah persiapan puncak — berkas: `src/layar/LayarTema.jsx`, `src/layar/CapTangan.jsx` — AC: AC-02 — verifikasi: `npm test`
- [x] 5. Tulis test — berkas: `uji/led.spec.mjs`, `uji/layar-kedua.spec.mjs`, `uji/bantu.mjs` — AC: AC-01 sampai AC-10 — verifikasi: `npm test`
- [x] 6. Rekam GIF meja operator dan GIF dua jendela — berkas: `alat/rekam-gif.mjs`, `docs/gif/konsol.gif`, `docs/gif/led.gif` — AC: AC-01 — verifikasi: lihat bingkai GIF
- [x] 7. Perbarui README, panduan, dan dokumen pusat — berkas: `README.md`, `docs/PANDUAN-UBAH.md`, `internal/docs/` — AC: semua — verifikasi: `rw.sh check`

## Aturan perilaku

- Pemuatan ulang meja saat acara berjalan: meja mengambil `keadaan` dari `hadir` pertama, hanya bila tahapnya bukan `siaga` dan operator belum menekan apa pun.
- Pemuatan ulang meja saat `siaga`: isi `acara.js` yang baru menang dan terkirim ke LED.
- Jendela LED yang baru tersambung langsung menampilkan keadaan akhir tahap itu. Puncak tidak diputar ulang.
- Meja meminta konfirmasi sebelum ditutup atau dimuat ulang, hanya bila LED tersambung dan tahapnya bukan `siaga`. Jendela LED tidak pernah meminta konfirmasi.
- Menutup meja operator tidak mengubah gambar di LED.

## Risiko dan rollback

- Laptop menggambar dua layar sekaligus → pratinjau meja memakai kehalusan 0.4 dan paling banyak 30 bingkai per detik.
- Chrome menahan pop-up → meja menampilkan cara mengizinkannya.
- Izin layar kedua ditolak → jendela muncul di laptop dan operator menggesernya.
- Fitur bermasalah di hari acara → pakai cara lama: mode cermin, lalu `H`.

## Log progres

- 2026-12-17: plan dibuat sesudah uji coba dua jendela dari `file://`.
- 2026-12-17: pesan yang terlambat dari jendela LED yang sudah ditutup sekarang diabaikan.
- 2026-12-17: batas tunggu test menjadi 30 detik. Tanpa kartu grafis, menutup jendela menahan halaman 5 sampai 8 detik saat 4 test berjalan bersama, dan 20 milidetik saat 1 test.
