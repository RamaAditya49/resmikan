---
type: plan
id: 20261218-unduhan-siap-pakai
status: done    # draft | in-progress | blocked | done
spec: internal/spec/20261218-unduhan-siap-pakai.md
created: 2026-12-18
updated: 2026-12-18
---

# Plan: Unduhan siap pakai

## Pendekatan

Skrip `alat/paket-rilis.mjs` menyalin isi `dist`, `LICENSE`, dan `NOTICE` ke `rilis/resmikan/`. Skrip juga menulis teks lisensi pihak lain dari `node_modules`, karena hasil build tidak memuat komentar lisensi. Lalu skrip menulis zip dengan `zlib` bawaan Node. Rilis diterbitkan dengan `gh release create`.

## Langkah

- [x] 1. Skrip paket, teks cara pakai, `npm run paket`, `rilis/` di `.gitignore` — berkas: `alat/paket-rilis.mjs`, `alat/baca-dulu.txt`, `package.json`, `.gitignore` — AC: AC-01, AC-02, AC-03 — verifikasi: `unzip -l`, `unzip -t`, jalankan tanpa `dist`
- [x] 2. Uji bisa memakai folder lain — berkas: `uji/bantu.mjs` — AC: AC-05 — verifikasi: `RESMIKAN_FOLDER=... npm test`
- [x] 3. Dokumen — berkas: `README.md`, `docs/PANDUAN-UBAH.md`, `AGENTS.md`, `NOTICE`, `internal/docs/` — AC: AC-06 — verifikasi: baca ulang
- [x] 4. Build dan paket di mesin build, uji isi zip — berkas: tidak ada — AC: AC-01, AC-05 — verifikasi: `npm test` dengan `RESMIKAN_FOLDER`
- [x] 5. Terbitkan rilis `v0.1.0`, lalu unduh tanpa login dan uji lagi — berkas: tidak ada — AC: AC-04, AC-05 — verifikasi: `curl -L`, `sha256sum`

## Risiko dan rollback

- Zip rusak atau isinya salah → hapus aset dengan `gh release delete-asset`, lalu unggah ulang.
- Tag salah → hapus rilis dan tag, lalu buat lagi. Tanya Rama dulu, karena rilis publik.

## Log progres

- 2026-12-18: plan dibuat.
- 2026-12-18: skrip paket selesai. `systemd-run --scope` tidak meneruskan variabel lingkungan, jadi uji isi zip memakai `--setenv=RESMIKAN_FOLDER=...`.
- 2026-12-18: `NOTICE` menyebut Scheduler, karena React DOM membawanya ke hasil build.
- 2026-12-18: rilis `v0.1.0` terbit. Zip diunduh ulang tanpa login dan lulus 28 uji.
