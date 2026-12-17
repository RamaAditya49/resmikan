---
type: plan
id: 20261217-buka-publik
status: done    # draft | in-progress | blocked | done
spec: internal/spec/20261217-buka-publik.md
created: 2026-12-17
updated: 2026-12-17
---

# Plan: Buka repo ke publik

## Pendekatan

Pakai Apache 2.0, karena bagian 4(d) mewajibkan isi `NOTICE` ikut dibagikan. MIT hanya mewajibkan teks hak cipta, tanpa tautan ke repo.

## Langkah

- [x] 1. Tambah lisensi dan cantuman — berkas: `LICENSE`, `NOTICE`, `README.md`, `package.json`, `index.html` — AC: AC-01 — verifikasi: `gh repo view --json licenseInfo`
- [x] 2. Hapus nama mesin dan urusan bisnis dari dokumen — berkas: `AGENTS.md`, `internal/` — AC: AC-02 — verifikasi: `git grep`
- [x] 3. Push, lalu ubah visibilitas — berkas: tidak ada — AC: AC-03 — verifikasi: `curl` tanpa login

## Risiko dan rollback

- Ada isi yang ternyata rahasia → ubah repo menjadi privat lagi dan ganti rahasianya. Salinan orang lain tidak bisa ditarik.

## Log progres

- 2026-12-17: plan dibuat.
- 2026-12-17: repo dibuka ke publik dan dicek tanpa login.
