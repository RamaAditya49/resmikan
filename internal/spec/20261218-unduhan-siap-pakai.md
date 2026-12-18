---
type: spec
id: 20261218-unduhan-siap-pakai
status: approved          # draft | approved | superseded
created: 2026-12-18
updated: 2026-12-18
plan: internal/plan/20261218-unduhan-siap-pakai.md
done: internal/done/20261218-unduhan-siap-pakai.md
frd: []                # ID FR-xxx yang ditambah atau diubah oleh spec ini
---

# Spec: Unduhan siap pakai

## Tujuan

Panitia acara bisa memakai Resmikan tanpa Git dan tanpa Node.js: unduh satu zip, ekstrak, klik dua kali.

## Konteks

Sampai 2026-12-17, orang harus build sendiri. Rama meminta unduhan siap pakai di GitHub pada 2026-12-18.

## Ruang lingkup

- Perintah `npm run paket` yang membuat `rilis/resmikan.zip` dari folder `dist`.
- Isi zip: `index.html`, `acara.js`, `LICENSE`, `NOTICE`, teks lisensi pihak lain, dan `BACA-DULU.txt`.
- Rilis GitHub `v0.1.0` dengan aset bernama tetap `resmikan.zip`.
- Tautan unduhan di README dan panduan.
- Variabel `RESMIKAN_FOLDER` agar semua uji bisa berjalan pada isi zip.

## Di luar lingkup

- Rilis otomatis dari GitHub Actions.
- Pemasang `.exe` atau aplikasi desktop.

## Batasan

- Tanpa dependensi baru. Zip dibuat dengan modul bawaan Node.
- Build dan uji berjalan di mesin build.
- Nama aset tetap, agar tautan `releases/latest/download/resmikan.zip` selalu menunjuk versi terbaru.

## Acceptance criteria (EARS)

| ID | Pola | Kriteria | Cara verifikasi |
|----|------|----------|-----------------|
| AC-01 | Event-driven | When the maintainer runs `npm run paket` after `npm run build`, the system shall create `rilis/resmikan.zip` with one folder `resmikan/` that holds the app, `acara.js`, `LICENSE`, `NOTICE`, the third-party license texts, and `BACA-DULU.txt`. | `unzip -l` dan `unzip -t` |
| AC-02 | Unwanted behavior | If the folder `dist` is missing, then the system shall stop with a clear message and create no zip. | Jalankan tanpa `dist` |
| AC-03 | Ubiquitous | The third-party license file shall hold the full license text and copyright line of React, React DOM, Scheduler, and each bundled font. | Baca berkas di zip |
| AC-04 | Event-driven | When an anonymous visitor opens `https://github.com/RamaAditya49/resmikan/releases/latest/download/resmikan.zip`, the system shall serve the zip of release `v0.1.0`. | `curl` tanpa login |
| AC-05 | Event-driven | When the test suite runs with `RESMIKAN_FOLDER` set to the extracted download, all tests shall pass. | `npm test` di mesin build |
| AC-06 | Ubiquitous | The README shall show the download as the first way to start, in at most 3 steps. | Baca README |

## Pertanyaan terbuka

- Tidak ada.
