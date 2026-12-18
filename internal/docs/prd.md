---
type: prd
status: current          # draft | current | stale
updated: 2026-12-18
---

# PRD: Resmikan

## Masalah

Video peresmian berjalan menurut waktunya sendiri. Operator tidak bisa menunggu sambutan, melewati tamu yang absen, atau mengulang hitungan.

## Pengguna

| Persona | Kebutuhan utama | Konteks pakai |
|---------|-----------------|---------------|
| Operator acara | Pindah tahap tepat pada aba-aba MC | Laptop di samping panggung, tanpa internet |
| Tamu kehormatan | Melihat layar menjawab tangannya | Berdiri di depan LED |
| Tim desain | Mengganti judul, gambar, dan tema | Sebelum acara |

## Tujuan produk dan metrik sukses

| Tujuan | Metrik | Target |
|--------|--------|--------|
| Acara penuh bisa dijalankan dari papan ketik | Tema yang lulus test alur penuh | 6 dari 6 |
| Aplikasi jalan tanpa internet | Permintaan jaringan saat acara | 0 |

## Fitur

| ID | Fitur | Prioritas | Status | FR terkait |
|----|-------|-----------|--------|------------|
| F-01 | Tahap acara dari papan ketik | must | live | FR-001, FR-002, FR-003 |
| F-02 | Enam tema layar | must | live | FR-004, FR-005 |
| F-03 | Pengaturan lewat `acara.js` | must | live | FR-006, FR-007 |
| F-04 | Gelapkan layar dan tampilkan layar saja | must | live | FR-008 |
| F-05 | Jendela layar terpisah untuk LED | should | live | FR-009 sampai FR-015 |
| F-06 | Unduhan zip siap pakai, tanpa Node.js | should | live | Tidak ada. Perilaku aplikasi tidak berubah |

## Alur pengguna utama

1. Operator mengunduh dan mengekstrak `resmikan.zip`, membuka `index.html`, lalu menekan `L` dua kali untuk menampilkan layar LED penuh.
2. Operator menekan `Spasi` saat tamu maju, lalu menekan angka saat tangan menempel.
3. Operator menekan `Spasi` untuk hitungan, puncak, dan mode foto.

## Kebutuhan non-fungsional

| Area | Target yang bisa diukur |
|------|-------------------------|
| Performa | TBD: ukur bingkai per detik di laptop acara |
| Aksesibilitas | Semua tombol punya nama dan bisa dipakai dari papan ketik |
| SEO | Tidak relevan. |
| Keamanan | Tidak ada data yang dikirim ke luar laptop |

## Di luar lingkup

- Membaca sidik jari atau mengenali identitas tamu. Pindaian di tema `komando` hanya efek visual.

## Rilis

| Milestone | Isi | Target tanggal | Status |
|-----------|-----|----------------|--------|
| 0.1.0 | F-01 sampai F-06, rilis GitHub `v0.1.0` | 2026-12-18 | selesai |

## Pertanyaan terbuka

- TBD: Apakah perlu lebih dari satu layar LED dalam satu acara?

## Sumber fakta

- `src/Konsol.jsx`, `src/layar/tema/`, percakapan dengan Rama (2026-12-17)
