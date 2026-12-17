// Daftar tema. Urutan di sini sama dengan urutan tombol dan tombol T.
// Hapus satu baris untuk menyembunyikan tema. Tambah satu baris untuk tema baru.
import komando from './komando.js';
import fajar from './fajar.js';
import laut from './laut.js';
import songket from './songket.js';
import taman from './taman.js';
import cap from './cap.js';

export const daftarTema = [komando, fajar, laut, songket, taman, cap];
export const cariTema = (id) => daftarTema.find((t) => t.id === id) || daftarTema[0];
