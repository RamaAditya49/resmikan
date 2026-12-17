// Tema: Cap tangan. Semburan pigmen di dinding batu, seperti lukisan gua. Digambar tanpa berkas gambar.
// Geraknya ada di ../CapTangan.jsx. Warnanya dipilih lewat `warnaCap` di public/acara.js.
import kecil from '../../gambar/cap/kecil.jpg';
import { acara } from '../../acara.js';

const warna = { oker: ['#c7421a', '#ffffff'], kunyit: ['#e09e1c', '#1a1408'], nila: ['#3a5cd6', '#ffffff'], daun: ['#23784a', '#ffffff'] };

export default {
  id: 'cap',
  nama: 'Cap tangan',
  kecil,
  tombol: warna[acara.warnaCap],
  kalimatPuncak: 'Pigmen memenuhi layar dan nama terbuka.',
  nada: null,
  gelombang: null
};
