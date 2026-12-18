// Membuat rilis/resmikan.zip dari folder dist: aplikasi, pengaturan acara, lisensi, dan teks cara pakai.
// Pakai: npm run build, lalu npm run paket. Zip ditulis sendiri dengan modul bawaan Node, tanpa dependensi.
import { copyFile, mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { crc32, deflateRawSync } from 'node:zlib';

const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(akar, 'dist');
const rilis = join(akar, 'rilis');
const folder = join(rilis, 'resmikan');
const zipPath = join(rilis, 'resmikan.zip');

const gagal = (pesan) => {
  console.error(pesan);
  process.exit(1);
};

const ada = (p) =>
  stat(p).then(
    () => true,
    () => false
  );
const crlf = (teks) => teks.replace(/\r\n/g, '\n').replace(/\n/g, '\r\n');

// Pemeriksaan awal: tanpa dist lengkap, jangan membuat atau menghapus apa pun.
for (const nama of ['index.html', 'acara.js']) {
  if (!(await ada(join(dist, nama)))) gagal('Folder dist belum lengkap. Jalankan npm run build dulu.');
}

// Paket pihak lain yang ikut di index.html: React, dan semua huruf @fontsource.
const pkgAkar = JSON.parse(await readFile(join(akar, 'package.json'), 'utf8'));
const nama = ['react', 'react-dom', 'scheduler', ...Object.keys(pkgAkar.dependencies).filter((n) => n.startsWith('@fontsource/'))].sort();
const lisensi = [];
for (const n of nama) {
  const dir = join(akar, 'node_modules', n);
  if (!(await ada(join(dir, 'package.json')))) gagal(`Paket ${n} belum terpasang. Jalankan npm install dulu.`);
  const pkg = JSON.parse(await readFile(join(dir, 'package.json'), 'utf8'));
  const berkas = (await readdir(dir)).find((f) => /^licen[cs]e/i.test(f));
  if (!berkas) gagal(`Paket ${n} tidak punya berkas lisensi. Rilis dibatalkan.`);
  const teks = (await readFile(join(dir, berkas), 'utf8')).replace(/\r\n/g, '\n').trimEnd();
  lisensi.push({ name: pkg.name, version: pkg.version, license: pkg.license, teks });
}

const kepala =
  'Komponen pihak lain yang ikut di index.html, beserta teks lisensinya.\nThird-party components bundled in index.html, with their license texts.\n';
const isiLisensi = crlf(
  [kepala, ...lisensi.map((l) => `${'='.repeat(72)}\n${l.name} ${l.version} (${l.license})\n\n${l.teks}\n`)].join('\n')
);

// Susun folder rilis/resmikan.
await rm(rilis, { recursive: true, force: true });
await mkdir(folder, { recursive: true });
await copyFile(join(dist, 'index.html'), join(folder, 'index.html'));
await copyFile(join(dist, 'acara.js'), join(folder, 'acara.js'));
await copyFile(join(akar, 'LICENSE'), join(folder, 'LICENSE'));
await copyFile(join(akar, 'NOTICE'), join(folder, 'NOTICE'));
await writeFile(join(folder, 'BACA-DULU.txt'), crlf(await readFile(join(akar, 'alat', 'baca-dulu.txt'), 'utf8')));
await writeFile(join(folder, 'LISENSI-PIHAK-LAIN.txt'), isiLisensi);

// Waktu DOS: tahun sejak 1980, detik per dua.
const sekarang = new Date();
const jam = (sekarang.getHours() << 11) | (sekarang.getMinutes() << 5) | (sekarang.getSeconds() >> 1);
const tgl = ((sekarang.getFullYear() - 1980) << 9) | ((sekarang.getMonth() + 1) << 5) | sekarang.getDate();

// Entri zip: folder dulu, lalu berkas urut abjad.
const berkasIsi = (await readdir(folder)).sort();
const entri = [{ nama: 'resmikan/', data: Buffer.alloc(0), folder: true }];
for (const f of berkasIsi) entri.push({ nama: `resmikan/${f}`, data: await readFile(join(folder, f)), folder: false });

const bagian = [];
const pusat = [];
let offset = 0;
for (const e of entri) {
  const namaBuf = Buffer.from(e.nama, 'utf8');
  const mampat = e.folder ? Buffer.alloc(0) : deflateRawSync(e.data, { level: 9 });
  const crc = e.folder ? 0 : crc32(e.data);
  const metode = e.folder ? 0 : 8;

  const lokal = Buffer.alloc(30);
  lokal.writeUInt32LE(0x04034b50, 0);
  lokal.writeUInt16LE(20, 4);
  lokal.writeUInt16LE(0x0800, 6);
  lokal.writeUInt16LE(metode, 8);
  lokal.writeUInt16LE(jam, 10);
  lokal.writeUInt16LE(tgl, 12);
  lokal.writeUInt32LE(crc >>> 0, 14);
  lokal.writeUInt32LE(mampat.length, 18);
  lokal.writeUInt32LE(e.data.length, 22);
  lokal.writeUInt16LE(namaBuf.length, 26);
  lokal.writeUInt16LE(0, 28);
  bagian.push(lokal, namaBuf, mampat);

  const dir = Buffer.alloc(46);
  dir.writeUInt32LE(0x02014b50, 0);
  dir.writeUInt16LE(0x031e, 4);
  dir.writeUInt16LE(20, 6);
  dir.writeUInt16LE(0x0800, 8);
  dir.writeUInt16LE(metode, 10);
  dir.writeUInt16LE(jam, 12);
  dir.writeUInt16LE(tgl, 14);
  dir.writeUInt32LE(crc >>> 0, 16);
  dir.writeUInt32LE(mampat.length, 20);
  dir.writeUInt32LE(e.data.length, 24);
  dir.writeUInt16LE(namaBuf.length, 28);
  dir.writeUInt16LE(0, 30);
  dir.writeUInt16LE(0, 32);
  dir.writeUInt16LE(0, 34);
  dir.writeUInt16LE(0, 36);
  dir.writeUInt32LE((e.folder ? (0o040755 << 16) | 0x10 : 0o100644 << 16) >>> 0, 38);
  dir.writeUInt32LE(offset, 42);
  pusat.push(dir, namaBuf);

  offset += lokal.length + namaBuf.length + mampat.length;
}
const ukuranPusat = pusat.reduce((n, b) => n + b.length, 0);
const akhir = Buffer.alloc(22);
akhir.writeUInt32LE(0x06054b50, 0);
akhir.writeUInt16LE(entri.length, 8);
akhir.writeUInt16LE(entri.length, 10);
akhir.writeUInt32LE(ukuranPusat, 12);
akhir.writeUInt32LE(offset, 16);
const zip = Buffer.concat([...bagian, ...pusat, akhir]);
await writeFile(zipPath, zip);

// Ringkasan.
const kb = (n) => (n / 1024).toFixed(1) + ' KB';
for (const e of entri.filter((x) => !x.folder)) console.log(`${e.nama.padEnd(36)} ${kb(e.data.length).padStart(10)}`);
console.log(`\nrilis/resmikan.zip  ${kb(zip.length)}`);
console.log(`SHA-256  ${createHash('sha256').update(zip).digest('hex')}`);
