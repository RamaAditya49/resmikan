// Membaca public/acara.js dan merapikan isinya, supaya salah ketik tidak membuat layar kosong di hari acara.
const bawaan = {
  judul: 'Gedung Pelayanan Baru',
  pembuka: 'Peresmian',
  ajakan: 'Tempelkan tangan',
  siap: 'Siap diresmikan',
  keterangan: 'Resmi dibuka',
  jumlahTangan: 5,
  nama: ['Gubernur', 'Wali Kota', 'Ketua DPRD', 'Direktur Utama', 'Kepala Dinas'],
  tema: 'komando',
  warnaCap: 'oker',
  hitungMulai: 3,
  suara: true,
  kehalusan: 0.8,
  layarSaja: false
};

const angka = (nilai, min, maks, cadangan) => {
  const n = Number(nilai);
  return Number.isFinite(n) ? Math.min(maks, Math.max(min, n)) : cadangan;
};
const teks = (nilai, cadangan) => (typeof nilai === 'string' ? nilai : cadangan);

export function rapikan(isi = {}, alamat = '') {
  const q = new URLSearchParams(alamat),
    a = { ...bawaan, ...isi };
  // Alamat halaman boleh menimpa pengaturan, contoh: index.html?tema=laut&tangan=3&judul=Pasar%20Baru
  if (q.has('tema')) a.tema = q.get('tema');
  if (q.has('judul')) a.judul = q.get('judul');
  if (q.has('tangan')) a.jumlahTangan = q.get('tangan');
  if (q.has('kehalusan')) a.kehalusan = q.get('kehalusan');
  a.layarSaja = q.get('layar') === '1';
  // ?layar=led membuka jendela LED yang dikendalikan dari meja operator
  a.layarLed = q.get('layar') === 'led';
  for (const k of ['judul', 'pembuka', 'ajakan', 'siap', 'keterangan', 'tema']) a[k] = teks(a[k], bawaan[k]);
  a.jumlahTangan = Math.round(angka(a.jumlahTangan, 1, 8, bawaan.jumlahTangan));
  a.hitungMulai = Math.round(angka(a.hitungMulai, 1, 9, bawaan.hitungMulai));
  a.kehalusan = angka(a.kehalusan, 0.4, 1, bawaan.kehalusan);
  a.warnaCap = ['oker', 'kunyit', 'nila', 'daun'].includes(a.warnaCap) ? a.warnaCap : bawaan.warnaCap;
  const nama = Array.isArray(a.nama) ? a.nama : bawaan.nama;
  a.nama = Array.from({ length: 8 }, (_, i) => teks(nama[i], 'Tamu ' + (i + 1)));
  return a;
}

export const acara = rapikan(window.ACARA, window.location.search);
