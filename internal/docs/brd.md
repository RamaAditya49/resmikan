---
type: brd
status: draft          # draft | current | stale
updated: 2026-12-17
---

# BRD: Resmikan

## Latar bisnis

Banyak acara peresmian memakai video yang dibuat seolah-olah menjawab sentuhan tangan. Video tidak bisa menyesuaikan diri saat acara berubah.
Rama meminta layar yang tampil lebih megah dan bisa dikendalikan dengan tombol pintas.

## Tujuan bisnis

| ID | Tujuan | Ukuran | Target | Tenggat |
|----|--------|--------|--------|---------|
| BG-01 | Layar peresmian yang dikendalikan operator | Acara penuh berjalan dari papan ketik | 6 tema lulus test alur penuh | 2026-12-17 |

## Stakeholder

| Peran | Kepentingan | PIC |
|-------|-------------|-----|
| Pemilik produk | Arah, tema, dan model bisnis | Rama |
| Operator acara | Kendali yang cepat dan tahan salah tekan | TBD |

## Model bisnis

Sumber terbuka dengan lisensi Apache 2.0. Siapa pun boleh memakai, mengubah, dan menjualnya dengan mencantumkan sumber.

## Aturan bisnis

| ID | Aturan | Sumber |
|----|--------|--------|
| BR-001 | Hasil riset tidak disimpan di repo ini | Rama, 2026-12-17 |
| BR-003 | Pemakai wajib mencantumkan sumber ke repo ini saat membagikan aplikasi, kode, atau hasil ubahannya | Rama, 2026-12-17 |
| BR-002 | Contoh memakai jabatan dan gedung rekaan, bukan klien atau pejabat asli | Aturan kerja Rama |

## KPI

| KPI | Target | Cara ukur | Alat |
|-----|--------|-----------|------|
| Test alur penuh | 100% lulus | `npm test` | Playwright |

## Asumsi dan batasan

- Laptop acara memakai Chrome dan kartu grafis yang mendukung WebGL.

## Risiko bisnis

- Aplikasi belum diuji di LED dan bingkai sentuh asli → lakukan gladi di alat yang sama sebelum acara pertama.

## Pertanyaan terbuka

- TBD: Siapa operator untuk acara pertama?

## Sumber fakta

- Percakapan dengan Rama, 2026-12-17
