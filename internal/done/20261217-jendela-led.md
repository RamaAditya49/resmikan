---
type: done
id: 20261217-jendela-led
status: done
spec: internal/spec/20261217-jendela-led.md
plan: internal/plan/20261217-jendela-led.md
completed: 2026-12-17
commit: e4ef3ff
---

# Done: Jendela LED terpisah

## Hasil

Operator menekan `L` untuk membuka layar acara di LED, dan tetap melihat meja operator di laptop. Tombol dan sentuhan dari jendela LED sampai ke meja operator.

## Matriks acceptance criteria

| ID | Hasil | Bukti |
|----|-------|-------|
| AC-01 | PASS | `npm test`: "L membuka satu jendela LED yang hanya berisi layar acara" |
| AC-02 | PASS | `npm test`: "kedua jendela menampilkan tahap, tema, judul, nama, dan tangan yang sama" |
| AC-03 | PASS | `npm test`: "sentuhan tamu di jendela LED menempelkan tangan di kedua jendela" |
| AC-04 | PASS | `npm test`: "tombol pintas di jendela LED menjalankan aksi yang sama dengan meja operator" |
| AC-05 | PASS | `npm test`: "L dan klik di jendela LED membuatnya tampil penuh" |
| AC-06 | PASS | `npm test`: "jendela LED yang ditutup diberitahukan, tahap tetap, dan dibuka lagi di tahap yang sama" |
| AC-07 | PASS | `npm test`: dua test "dimuat ulang", satu untuk tiap jendela |
| AC-08 | PASS | `npm test`: "jendela LED muncul di layar kedua setelah izin diberikan", dengan dua layar tiruan |
| AC-09 | PASS | `npm test`: "seluruh acara berjalan di kedua jendela tanpa internet dan tanpa error" |
| AC-10 | PASS | `npm test`: "isi acara.js yang baru tampil di LED setelah meja dimuat ulang saat siaga" |

## Berkas yang berubah

- `src/LayarLed.jsx`, `src/layar/Layar.jsx`, `src/Konsol.jsx`, `src/main.jsx`, `src/acara.js`: jendela LED dan sambungannya.
- `src/layar/LayarTema.jsx`, `src/layar/CapTangan.jsx`: pratinjau hemat dan persiapan puncak bertahap.
- `uji/`, `playwright.config.mjs`, `alat/rekam-gif.mjs`, `docs/gif/`: test dan GIF.

## Verifikasi

- `npm run build`: lulus.
- `npm test`: 28 dari 28 lulus dalam 3,2 menit.

## Dokumen pusat yang diperbarui

- `internal/docs/blueprint.md`, `prd.md`, `frd.md`.

## Sisa risiko dan tindak lanjut

- Belum diuji di LED dan bingkai sentuh asli.
- Dialog izin layar kedua dan penahan pop-up belum dicoba dengan tangan di Chrome Windows.
- Kelancaran dua jendela di laptop dengan kartu grafis belum diukur.
