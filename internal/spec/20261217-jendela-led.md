---
type: spec
id: 20261217-jendela-led
status: approved          # draft | approved | superseded
created: 2026-12-17
updated: 2026-12-17
plan: internal/plan/20261217-jendela-led.md
done: internal/done/20261217-jendela-led.md
frd: [FR-009, FR-010, FR-011, FR-012, FR-013, FR-014, FR-015]                # ID FR-xxx yang ditambah atau diubah oleh spec ini
---

# Spec: Jendela LED terpisah

## Tujuan

Tamu hanya melihat layar acara di LED, dan operator tetap melihat meja operator di laptop.

## Konteks

Sekarang LED menampilkan hal yang sama dengan laptop. Operator harus menyembunyikan meja operator dengan `H`, lalu bekerja tanpa melihat tahap dan daftar tangan.
Rama meminta jendela terpisah pada 2026-12-17. Fitur ini adalah F-05 di [PRD](../docs/prd.md).

## Fakta yang sudah diuji di Chromium 160, dari `file://`

| Hal | Hasil |
|-----|-------|
| `window.open` lalu `postMessage` dua arah dengan tujuan `*` | Jalan. `origin` pengirim selalu `null` |
| `window.opener` setelah salah satu jendela dimuat ulang | Tetap tersambung |
| `e.source.opener === window` | Bisa dibaca dan benar |
| Letak jendela di layar kedua | Jalan hanya dengan izin `window-management` |
| Layar penuh dari meja operator lewat `delegate: 'fullscreen'` | Tidak jalan dari `file://` |
| Layar penuh dari tombol atau klik di jendela LED | Jalan |

## Ruang lingkup

- Jendela LED yang dibuka dengan `L` dari meja operator.
- Tombol, sentuhan, dan status yang tersambung dua arah.
- Pemulihan saat salah satu jendela tertutup atau dimuat ulang.
- Pratinjau yang lebih ringan di meja operator selama jendela LED tersambung.

## Di luar lingkup

- Lebih dari satu jendela LED.
- Kendali dari laptop atau ponsel lain.
- Uji di LED dan bingkai sentuh asli.

## Batasan

- Aplikasi harus jalan dari `file://` tanpa internet.
- Jendela LED tidak pernah menampilkan pesan error atau dialog kepada tamu.
- Cara lama (`H` dan mode cermin) tetap jalan.

## Acceptance criteria (EARS)

| ID | Pola | Kriteria | Cara verifikasi |
|----|------|----------|-----------------|
| AC-01 | Event-driven | When the operator presses L, the system shall open one LED window that shows only the stage screen. | `npm test` |
| AC-02 | State-driven | While the LED window is connected, the system shall show the same stage, theme, title, names, and hands in both windows. | `npm test` |
| AC-03 | Event-driven | When a guest touches a hand in the LED window, the system shall place that hand in both windows. | `npm test` |
| AC-04 | Event-driven | When the operator presses a shortcut while the LED window has the focus, the system shall run the same action as the console. | `npm test` |
| AC-05 | Event-driven | When the operator presses L or clicks in the LED window, the system shall show the LED window in full screen. | `npm test` |
| AC-06 | Unwanted behavior | If the LED window closes, then the system shall warn the operator, keep the current stage, and open the window again at that stage with L. | `npm test` |
| AC-07 | Unwanted behavior | If one of the two windows reloads during an event, then the system shall continue at the same stage. | `npm test` |
| AC-08 | Event-driven | When the laptop has a second display and the operator gives permission, the system shall open the LED window on that display. | `npm test` dengan dua layar tiruan |
| AC-09 | Ubiquitous | The two windows shall run from `file://` with zero network requests and zero console errors. | `npm test` |
| AC-10 | Event-driven | When the console reloads with a changed `acara.js` in the standby stage, the system shall show the new texts in the LED window. | `npm test` |

## Pertanyaan terbuka

- Tidak ada.
