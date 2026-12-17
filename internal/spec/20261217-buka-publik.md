---
type: spec
id: 20261217-buka-publik
status: approved          # draft | approved | superseded
created: 2026-12-17
updated: 2026-12-17
plan: internal/plan/20261217-buka-publik.md
done: internal/done/20261217-buka-publik.md
frd: []                # ID FR-xxx yang ditambah atau diubah oleh spec ini
---

# Spec: Buka repo ke publik

## Tujuan

Siapa pun boleh memakai Resmikan, dengan syarat mencantumkan sumber ke repo ini.

## Konteks

Rama meminta repo menjadi publik dan sumber terbuka pada 2026-12-17.

## Ruang lingkup

- Lisensi Apache 2.0 dan `NOTICE` berisi cantuman sumber.
- Petunjuk cantuman di README.
- Pemeriksaan isi dan riwayat repo sebelum dibuka.

## Di luar lingkup

- Publikasi ke npm.
- Unduhan siap pakai di halaman rilis.

## Batasan

- Riwayat commit tidak ditulis ulang.

## Acceptance criteria (EARS)

| ID | Pola | Kriteria | Cara verifikasi |
|----|------|----------|-----------------|
| AC-01 | Ubiquitous | The repo shall have the full Apache 2.0 text and a NOTICE that links to this repo. | Cek berkas dan lisensi yang dibaca GitHub |
| AC-02 | Ubiquitous | The files and the commit history shall contain no secrets, private email addresses, or client names. | `git grep` pada semua commit |
| AC-03 | Event-driven | When an anonymous visitor opens the repo URL, the system shall show the README and all GIFs. | Permintaan HTTP tanpa login |

## Pertanyaan terbuka

- Tidak ada.
