---
type: frd
status: current          # draft | current | stale
updated: 2026-12-17
---

# FRD: Resmikan

## Konvensi

- Tulis tiap requirement dengan pola EARS. Lihat referensi EARS di skill `rama-aditya-workflows`.
- Satu baris berisi satu perilaku yang bisa diverifikasi.
- ID `FR-001` dan `NFR-001` tetap selamanya. Jangan pakai ulang ID yang sudah dihapus.
- Requirement yang tidak berlaku lagi memakai status `deprecated`. Jangan hapus barisnya.
- Kolom "Sumber" berisi ID spec yang menambah atau mengubah requirement itu.

## Tahap acara

| ID | Pola | Requirement | Status | Sumber |
|----|------|-------------|--------|--------|
| FR-001 | Event-driven | When the operator presses Space, the system shall move to the next stage. | implemented | 20261217-repo-awal |
| FR-002 | Event-driven | When every hand is placed or absent, the system shall enter the hold stage. | implemented | 20261217-repo-awal |
| FR-003 | State-driven | While a stage is active, the system shall keep that stage until the operator acts. | implemented | 20261217-repo-awal |

## Tema

| ID | Pola | Requirement | Status | Sumber |
|----|------|-------------|--------|--------|
| FR-004 | Event-driven | When the operator presses T, the system shall show the next theme. | implemented | 20261217-repo-awal |
| FR-005 | Unwanted behavior | If the operator presses T during hold or countdown, then the system shall keep the theme and show a message. | implemented | 20261217-repo-awal |

## Pengaturan dan tampilan

| ID | Pola | Requirement | Status | Sumber |
|----|------|-------------|--------|--------|
| FR-006 | Event-driven | When the page loads, the system shall apply the values from `acara.js`. | implemented | 20261217-repo-awal |
| FR-007 | Unwanted behavior | If a value in `acara.js` is invalid, then the system shall use the default value. | implemented | 20261217-repo-awal |
| FR-008 | Event-driven | When the operator presses H, the system shall show only the stage screen. | implemented | 20261217-repo-awal |

## Jendela LED

| ID | Pola | Requirement | Status | Sumber |
|----|------|-------------|--------|--------|
| FR-009 | Event-driven | When the operator presses L, the system shall open one LED window that shows only the stage screen. | implemented | 20261217-jendela-led |
| FR-010 | State-driven | While the LED window is connected, the system shall show the same stage, theme, title, names, and hands in both windows. | implemented | 20261217-jendela-led |
| FR-011 | Event-driven | When a guest touches a hand or a person presses a shortcut in the LED window, the system shall run the same action as the console. | implemented | 20261217-jendela-led |
| FR-012 | Event-driven | When the operator presses L or clicks in the LED window, the system shall show the LED window in full screen. | implemented | 20261217-jendela-led |
| FR-013 | Unwanted behavior | If the LED window closes, then the system shall warn the operator and keep the current stage. | implemented | 20261217-jendela-led |
| FR-014 | Unwanted behavior | If one of the two windows reloads during an event, then the system shall continue at the same stage. | implemented | 20261217-jendela-led |
| FR-015 | Event-driven | When the laptop has a second display and the operator gives permission, the system shall open the LED window on that display. | implemented | 20261217-jendela-led |

## Kebutuhan non-fungsional

| ID | Pola | Requirement | Status | Sumber |
|----|------|-------------|--------|--------|
| NFR-001 | Ubiquitous | The system shall run from `file://` with zero network requests. | implemented | 20261217-repo-awal |

## Pertanyaan terbuka

- TBD: Berapa batas bawah bingkai per detik yang diterima di LED?
