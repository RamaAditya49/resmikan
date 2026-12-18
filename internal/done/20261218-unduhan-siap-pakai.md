---
type: done
id: 20261218-unduhan-siap-pakai
status: done
spec: internal/spec/20261218-unduhan-siap-pakai.md
plan: internal/plan/20261218-unduhan-siap-pakai.md
completed: 2026-12-18
commit: 11d03e6
---

# Done: Unduhan siap pakai

## Hasil

Rilis GitHub `v0.1.0` membawa `resmikan.zip` (3,3 MB). Panitia cukup mengunduh, mengekstrak, lalu klik dua kali `index.html`. Tidak perlu Git dan Node.js.

## Matriks acceptance criteria

| ID | Hasil | Bukti |
|----|-------|-------|
| AC-01 | PASS | `npm run paket` di mesin build. `unzip -t`: "No errors detected". `unzip -l`: `resmikan/` dan 6 berkas. `index.html` sama byte demi byte dengan `dist/index.html` |
| AC-02 | PASS | Di worktree tanpa `dist`: "Folder dist belum lengkap. Jalankan npm run build dulu.", kode keluar 1, tanpa folder `rilis/` |
| AC-03 | PASS | `LISENSI-PIHAK-LAIN.txt` memuat react, react-dom, scheduler, dan 7 paket `@fontsource/*`, masing-masing dengan teks lisensi dan baris Copyright |
| AC-04 | PASS | `curl -L` tanpa login ke `releases/latest/download/resmikan.zip`: 200, SHA-256 `53be1376fc852ff86a2b8d45b1068e42ead6aa8a0cf467afaabbe86bf679bef7`, sama dengan zip yang diunggah |
| AC-05 | PASS | Playwright dengan `--setenv=RESMIKAN_FOLDER=<hasil ekstrak unduhan>`: 28 passed (2.9m). Uji dengan folder yang tidak ada gagal dengan `ERR_FILE_NOT_FOUND`, jadi uji memang membaca folder itu |
| AC-06 | PASS | README bagian "Mulai dalam 3 langkah": unduh, ekstrak, klik dua kali. Tautan unduhan juga ada di bagian atas README |

## Berkas yang berubah

- `alat/paket-rilis.mjs` — pembuat zip, tanpa dependensi baru.
- `alat/baca-dulu.txt` — sumber `BACA-DULU.txt` di dalam zip.
- `package.json` — skrip `paket`.
- `.gitignore` — `rilis/`.
- `uji/bantu.mjs` — folder uji bisa diganti dengan `RESMIKAN_FOLDER`.
- `README.md`, `docs/PANDUAN-UBAH.md`, `AGENTS.md`, `NOTICE` — cara unduh, cara rilis, dan Scheduler di daftar pihak lain.

## Verifikasi

- Mesin build: `npm run build`, `npm run paket`, `unzip -t`, lalu 28 uji pada isi zip: lulus.
- Zip yang terbit diunduh ulang tanpa login, lalu 28 uji lulus pada isinya.

## Dokumen pusat yang diperbarui

- `internal/docs/blueprint.md` — berkas alat baru, cara rilis, dan perintah paket.
- `internal/docs/prd.md` — F-06 dan rilis `v0.1.0`.
- `internal/docs/README.md` — tanggal pembaruan.

## Sisa risiko dan tindak lanjut

- Zip belum dicoba di Windows asli: Ekstrak Semua, klik dua kali, dan pembuka bawaan selain Chrome.
- Rilis berikutnya dibuat manual dengan `gh release create`. Belum ada rilis otomatis.
