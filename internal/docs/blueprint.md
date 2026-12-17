---
type: blueprint
status: current          # draft | current | stale
updated: 2026-12-17
---

# Blueprint: Resmikan

## Ringkasan

Resmikan adalah layar peresmian untuk LED panggung. Tamu menempelkan tangan di layar, lalu operator menjalankan tiap tahap dari papan ketik.
Pengguna utamanya operator acara. Aplikasi ini menggantikan video yang tidak bisa menunggu, mundur, atau menyesuaikan diri dengan tamu.

## Status proyek

| Hal | Nilai |
|-----|-------|
| Tahap | Prototipe |
| URL produksi | Belum ada. |
| URL staging | Belum ada. |
| Repo | [RamaAditya49/resmikan](https://github.com/RamaAditya49/resmikan), publik, lisensi Apache 2.0 |

## Peta sistem

```mermaid
flowchart LR
  op[Papan ketik operator] --> konsol[Konsol.jsx: tahap acara]
  sentuh[Sentuhan layar, opsional] --> konsol
  acara[acara.js] --> konsol
  konsol --> tema[LayarTema.jsx dan CapTangan.jsx]
  tema --> pratinjau[Pratinjau di laptop]
  konsol <-->|postMessage| ledjsx[LayarLed.jsx: jendela LED]
  ledjsx --> tema2[Penggambar tema yang sama]
  tema2 --> led[Layar LED]
```

## Stack

| Lapisan | Teknologi | Catatan |
|---------|-----------|---------|
| Antarmuka | React 18 | Satu halaman, tanpa server |
| Gambar bergerak | WebGL 1 dan Canvas 2D | Lima tema WebGL, tema `cap` Canvas 2D |
| Build | Vite 8, vite-plugin-singlefile | Kode, gambar, dan huruf menjadi satu `index.html` |
| Test | Playwright | Membuka `dist/index.html` dari `file://` tanpa internet |

## Struktur repo

| Path | Isi |
|------|-----|
| `public/acara.js` | Pengaturan acara. Bisa diubah tanpa build |
| `src/Konsol.jsx` | Tahap acara, tombol pintas, suara, meja operator |
| `src/LayarLed.jsx` | Jendela LED, dibuka dengan `?layar=led`. Keadaan acara tetap dipegang `Konsol.jsx` |
| `src/layar/` | Penggambar layar, bentuk tangan, dan berkas tema |
| `src/gambar/` | Gambar latar tiap tema |
| `alat/rekam-gif.mjs` | Perekam GIF untuk README |
| `uji/` | Test alur acara, jendela LED, dan layar kedua |
| `docs/PANDUAN-UBAH.md` | Panduan mengubah isi dan desain |

## Lingkungan dan deploy

| Lingkungan | URL | Host | Cara deploy |
|------------|-----|------|-------------|
| Laptop acara | `dist/index.html` | Laptop lokal | Salin folder `dist` |

## Perintah penting

| Tujuan | Perintah | Jalan di |
|--------|----------|----------|
| Build | `npm run build` | Mesin build |
| Test | `npm test` | Mesin build |
| Rekam GIF | `npm run gif` | Mesin build |

## Integrasi luar

| Layanan | Untuk apa | Lokasi kredensial (tanpa nilai) |
|---------|-----------|---------------------------------|
| Tidak ada. | Aplikasi berjalan tanpa internet | Tidak ada. |

## Pertanyaan terbuka

- TBD: Berapa bingkai per detik di laptop dan LED yang dipakai pada hari acara?

## Sumber fakta

- `package.json`, `vite.config.js`, `src/`, `uji/`
