---
type: erd
status: current          # draft | current | stale
updated: 2026-12-17
---

# ERD: Resmikan

## Penyimpanan data

| Penyimpanan | Teknologi | Lokasi | Isi |
|-------------|-----------|--------|-----|
| Pengaturan acara | Berkas JavaScript | `public/acara.js`, disalin ke `dist/acara.js` | Judul, nama, jumlah tangan, tema |
| Keadaan acara | Memori halaman | `src/Konsol.jsx` | Tahap dan status tiap tangan. Hilang saat muat ulang |

Proyek ini tidak memakai database.

## Diagram

```mermaid
erDiagram
  ACARA ||--o{ ORANG : "memuat"
  ACARA }o--|| TEMA : "memakai"
```

## Entitas

### ACARA

| Field | Tipe | Wajib | Catatan |
|-------|------|-------|---------|
| `judul`, `pembuka`, `ajakan`, `siap`, `keterangan` | teks | tidak | Punya nilai bawaan |
| `jumlahTangan` | angka 1 sampai 8 | tidak | Bawaan 5 |
| `tema` | kode tema | tidak | Bawaan `komando` |
| `hitungMulai` | angka 1 sampai 9 | tidak | Bawaan 3 |

### ORANG

| Field | Tipe | Wajib | Catatan |
|-------|------|-------|---------|
| `nama` | teks | tidak | Nama atau jabatan |
| `status` | `kosong`, `cap`, atau `absen` | ya | Hanya di memori |

## Indeks dan constraint

- Tidak ada.

## Migrasi

- Lokasi migrasi: `Tidak ada.`
- Cara menjalankan: `Tidak ada.`

## Data pribadi dan retensi

- `nama` bisa memuat nama orang. Nama hanya ada di laptop acara dan tidak dikirim ke mana pun.

## Pertanyaan terbuka

- Tidak ada.

## Sumber fakta

- `src/acara.js`, `src/Konsol.jsx`
