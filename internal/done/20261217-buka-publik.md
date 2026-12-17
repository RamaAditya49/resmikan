---
type: done
id: 20261217-buka-publik
status: done
spec: internal/spec/20261217-buka-publik.md
plan: internal/plan/20261217-buka-publik.md
completed: 2026-12-17
commit: e4ef3ff
---

# Done: Buka repo ke publik

## Hasil

Repo publik dengan lisensi Apache 2.0. Pemakai wajib menyertakan cantuman sumber dari `NOTICE` saat membagikan aplikasi, kode, atau hasil ubahannya.

## Matriks acceptance criteria

| ID | Hasil | Bukti |
|----|-------|-------|
| AC-01 | PASS | `gh repo view --json licenseInfo`: "Apache License 2.0". `NOTICE` memuat tautan ke repo ini |
| AC-02 | PASS | Pencarian kunci, kata sandi, email, dan nama klien pada semua commit: tidak ada temuan |
| AC-03 | PASS | Tanpa login: halaman repo, README, LICENSE, NOTICE, panduan, dan 8 GIF menjawab 200. `git clone` tanpa login berhasil |

## Berkas yang berubah

- `LICENSE`, `NOTICE`, `README.md`, `package.json`, `index.html`, `AGENTS.md`, `internal/`.

## Verifikasi

- `npm test`: 28 dari 28 lulus pada commit yang dibuka.

## Dokumen pusat yang diperbarui

- `internal/docs/blueprint.md`, `brd.md`.

## Sisa risiko dan tindak lanjut

- Apache 2.0 tidak mewajibkan cantuman untuk pemakaian di acara tanpa membagikan aplikasinya. README hanya memintanya.
- Pengguna tanpa Node.js belum punya unduhan siap pakai.
