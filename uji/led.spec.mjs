// Jendela LED: dibuka dari meja operator dengan L, dua jendela dari berkas yang sama, tanpa internet.
import { test, expect } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { buka, dist, denganPengaturan, pantau, tahap } from './bantu.mjs';

const label = (tema, fase) => 'Layar peresmian tema ' + tema + ', tahap ' + fase;
const stage = (halaman, tema, fase) => halaman.getByRole('img', { name: label(tema, fase) });
const tombolLed = (page) => page.getByRole('button', { name: /layar LED/i });
const pesan = (page) => page.getByRole('status');

// Membuka jendela LED dengan L dan menunggu gambar pertamanya. Mengembalikan jendela LED dan daftar masalah dari kedua jendela.
async function bukaLed(page, masalah, tema = 'Ruang komando') {
  page.on('dialog', (d) => d.accept());
  const [led] = await Promise.all([page.waitForEvent('popup'), page.keyboard.press('l')]);
  pantau(led, masalah);
  // layar tiruan lebih besar dari jendela, seperti LED sungguhan, supaya jendela tidak dianggap sudah penuh
  const sesi = await led.context().newCDPSession(led);
  await sesi.send('Emulation.setDeviceMetricsOverride', {
    width: 1280,
    height: 720,
    deviceScaleFactor: 1,
    mobile: false,
    screenWidth: 1920,
    screenHeight: 1080
  });
  await expect(stage(led, tema, 'siaga')).toBeVisible();
  await expect(tombolLed(page)).toHaveText(/Penuhkan layar LED/);
  return led;
}

test('L membuka satu jendela LED yang hanya berisi layar acara', async ({ page }) => {
  const masalah = await buka(page);
  const led = await bukaLed(page, masalah);
  await expect(tombolLed(page)).toHaveText(/Penuhkan layar LED/);
  await expect(tombolLed(page)).toBeVisible();
  // tidak ada judul, tombol, atau kolom isian meja operator di LED
  await expect(led.getByRole('heading')).toHaveCount(0);
  await expect(led.getByRole('button')).toHaveCount(0);
  await expect(led.locator('main, input, kbd')).toHaveCount(0);
  await expect(led.getByText('Peresmian', { exact: true })).toBeVisible();
  // L lagi tidak membuka jendela kedua
  await page.keyboard.press('l');
  await expect(pesan(page)).toHaveText('Tekan L sekali lagi supaya layar LED penuh.');
  expect(page.context().pages()).toHaveLength(2);
  expect(masalah).toEqual([]);
});

test('kedua jendela menampilkan tahap, tema, judul, nama, dan tangan yang sama', async ({ page }) => {
  const folder = await denganPengaturan({
    judul: 'Pasar Rakyat Melati',
    jumlahTangan: 3,
    nama: ['Bupati', 'Camat', 'Ketua Pedagang'],
    hitungMulai: 3
  });
  const masalah = await buka(page, { folder });
  const led = await bukaLed(page, masalah);
  await expect(led.getByText('Pasar Rakyat Melati').first()).toBeVisible();
  await page.keyboard.press('t');
  await expect(stage(led, 'Fajar Nusantara', 'siaga')).toBeVisible();
  await page.keyboard.press('Space');
  await page.keyboard.press('1');
  for (const w of [page, led]) {
    await expect(stage(w, 'Fajar Nusantara', 'tempel')).toBeVisible();
    await expect(w.getByText('Ketua Pedagang').first()).toBeVisible();
  }
  // tema dengan status di bawah nama: dua tangan masih menunggu di kedua jendela
  await page.getByRole('button', { name: 'Tema Ruang komando' }).click();
  await expect(stage(led, 'Ruang komando', 'tempel')).toBeVisible();
  await expect(stage(page, 'Ruang komando', 'tempel')).toBeVisible();
  for (const w of [page, led]) {
    await expect(w.getByText('Menunggu', { exact: true })).toHaveCount(2);
    await expect(w.getByText('Memindai', { exact: true }).or(w.getByText('Diterima', { exact: true }))).toHaveCount(1);
  }
  await page.keyboard.press('b');
  await expect(led.getByRole('img').locator('xpath=..').locator('div[aria-hidden="true"]')).toHaveCSS('opacity', '1');
  expect(masalah).toEqual([]);
});

test('sentuhan tamu di jendela LED menempelkan tangan di kedua jendela', async ({ page }) => {
  const masalah = await buka(page);
  const led = await bukaLed(page, masalah);
  await page.keyboard.press('Space');
  await expect(stage(led, 'Ruang komando', 'tempel')).toBeVisible();
  await led.getByRole('button', { name: 'Tempel tangan Gubernur' }).dispatchEvent('pointerdown');
  await expect(page.getByRole('button', { name: 'Tangan 1, Gubernur' })).toContainText('Menempel');
  await expect(led.getByText('Memindai', { exact: true }).or(led.getByText('Diterima', { exact: true }))).toHaveCount(1);
  await expect(page.getByText('Memindai', { exact: true }).or(page.getByText('Diterima', { exact: true }))).toHaveCount(1);
  // menyentuh tangan yang sudah menempel tidak melepasnya
  await led.getByRole('button', { name: 'Tempel tangan Gubernur' }).dispatchEvent('pointerdown');
  await expect(page.getByRole('button', { name: 'Tangan 1, Gubernur' })).toContainText('Menempel');
  expect(masalah).toEqual([]);
});

test('tombol pintas di jendela LED menjalankan aksi yang sama dengan meja operator', async ({ page }) => {
  const masalah = await buka(page);
  const led = await bukaLed(page, masalah);
  // fokus meja operator ada di kolom nama, tetapi tombol dari LED tetap jalan
  await page.getByLabel('Nama untuk tangan 1').focus();
  await led.keyboard.press('Space');
  await expect(tahap(page)).toHaveText('Tempel tangan');
  await led.keyboard.press('Digit1');
  await expect(page.getByRole('button', { name: 'Tangan 1, Gubernur' })).toContainText('Menempel');
  await led.keyboard.press('Shift+Digit2');
  await expect(page.getByRole('button', { name: 'Tangan 2, Wali Kota' })).toContainText('Absen');
  await led.keyboard.press('a');
  await expect(tahap(page)).toHaveText('Tahan');
  await led.keyboard.press('Backspace');
  await expect(tahap(page)).toHaveText('Tempel tangan');
  await led.keyboard.press('b');
  await expect(pesan(page)).toContainText('Layar sedang digelapkan');
  await led.keyboard.press('b');
  await led.keyboard.press('t');
  await expect(page.getByText('Tema: Fajar Nusantara')).toBeVisible();
  // L di jendela LED dipakai untuk layar penuh, bukan diteruskan ke meja operator
  await led.keyboard.press('l');
  expect(page.context().pages()).toHaveLength(2);
  // menahan R di LED mengulang acara, dan melepas atau meninggalkan jendela membatalkannya
  await led.keyboard.down('r');
  await expect(tahap(page)).toHaveText('Siaga');
  await led.keyboard.up('r');
  expect(masalah).toEqual([]);
});

test('kehilangan fokus di LED membatalkan R yang sedang ditahan', async ({ page }) => {
  const masalah = await buka(page);
  const led = await bukaLed(page, masalah);
  await led.keyboard.press('Space');
  await expect(tahap(page)).toHaveText('Tempel tangan');
  await led.keyboard.down('r');
  await led.evaluate(() => window.dispatchEvent(new Event('blur')));
  await page.waitForTimeout(1300);
  await expect(tahap(page)).toHaveText('Tempel tangan');
  expect(masalah).toEqual([]);
});

test('L dan klik di jendela LED membuatnya tampil penuh', async ({ page }) => {
  const masalah = await buka(page);
  const led = await bukaLed(page, masalah);
  await expect(led).toHaveTitle('Layar LED. Klik layar ini supaya penuh');
  await page.keyboard.press('l');
  await expect(pesan(page)).toHaveText('Tekan L sekali lagi supaya layar LED penuh.');
  await led.keyboard.press('l');
  await expect.poll(() => led.evaluate(() => !!document.fullscreenElement)).toBe(true);
  await expect(tombolLed(page)).toHaveText(/Layar LED tampil penuh/);
  await expect(tombolLed(page)).toHaveAttribute('aria-pressed', 'true');
  await expect(pesan(page)).toHaveText('Layar LED tampil penuh. Semua tombol tetap jalan dari meja ini.');
  await expect(led).toHaveTitle('Layar LED');
  await page.keyboard.press('l');
  await expect(pesan(page)).toHaveText('Layar LED sudah tampil penuh.');
  // keluar dari layar penuh, lalu klik di mana saja
  await led.evaluate(() => document.exitFullscreen());
  await expect(tombolLed(page)).toHaveText(/Penuhkan layar LED/);
  await led.mouse.click(300, 300);
  await expect.poll(() => led.evaluate(() => !!document.fullscreenElement)).toBe(true);
  await expect(tombolLed(page)).toHaveText(/Layar LED tampil penuh/);
  expect(masalah).toEqual([]);
});

test('jendela LED yang ditutup diberitahukan, tahap tetap, dan dibuka lagi di tahap yang sama', async ({ page }) => {
  const masalah = await buka(page);
  const led = await bukaLed(page, masalah);
  await page.keyboard.press('Space');
  await page.keyboard.press('1');
  await page.keyboard.press('2');
  await expect(stage(led, 'Ruang komando', 'tempel')).toBeVisible();
  await led.close();
  // menutup jendela dengan penggambar perangkat lunak bisa menahan meja operator beberapa detik, jadi batas waktunya longgar
  await expect(pesan(page)).toHaveText('Layar LED tertutup. Tekan L untuk membukanya lagi.', { timeout: 60_000 });
  await expect(tombolLed(page)).toHaveText(/Buka lagi layar LED/);
  await expect(tahap(page)).toHaveText('Tempel tangan');
  // acara tetap bisa jalan tanpa LED
  await page.keyboard.press('3');
  await expect(page.getByRole('button', { name: 'Tangan 3, Ketua DPRD' })).toContainText('Menempel');
  const [baru] = await Promise.all([page.waitForEvent('popup'), page.keyboard.press('l')]);
  pantau(baru, masalah);
  await expect(stage(baru, 'Ruang komando', 'tempel')).toBeVisible();
  // tangan yang sudah menempel tampil selesai, tanpa memutar ulang
  await expect(baru.getByText('Diterima', { exact: true })).toHaveCount(3, { timeout: 2000 });
  await expect(baru.getByText('Memindai', { exact: true })).toHaveCount(0);
  expect(masalah).toEqual([]);
});

test('jendela LED yang dimuat ulang melanjutkan di tahap yang sama tanpa dialog', async ({ page }) => {
  const masalah = await buka(page);
  const led = await bukaLed(page, masalah);
  const dialog = [];
  led.on('dialog', (d) => dialog.push(d.type()));
  await page.keyboard.press('Space');
  await page.keyboard.press('1');
  await expect(stage(led, 'Ruang komando', 'tempel')).toBeVisible();
  await led.reload();
  await expect(stage(led, 'Ruang komando', 'tempel')).toBeVisible();
  await expect(led.getByText('Diterima', { exact: true })).toHaveCount(1, { timeout: 2000 });
  await expect(tahap(page)).toHaveText('Tempel tangan');
  // tetap tersambung: tombol di LED masih sampai ke meja operator
  await led.keyboard.press('2');
  await expect(page.getByRole('button', { name: 'Tangan 2, Wali Kota' })).toContainText('Menempel');
  expect(dialog).toEqual([]);
  expect(masalah).toEqual([]);
});

test('meja operator yang dimuat ulang saat acara berjalan melanjutkan di tahap yang sama', async ({ page }) => {
  const masalah = await buka(page);
  const led = await bukaLed(page, masalah);
  const dialog = [];
  page.removeAllListeners('dialog');
  page.on('dialog', (d) => {
    dialog.push(d.type());
    d.accept();
  });
  await page.keyboard.press('Space');
  await page.keyboard.press('1');
  await page.keyboard.press('2');
  await expect(stage(led, 'Ruang komando', 'tempel')).toBeVisible();
  await page.reload();
  await expect(tahap(page)).toHaveText('Tempel tangan');
  expect(dialog).toEqual(['beforeunload']);
  await expect(pesan(page)).toHaveText('Acara dilanjutkan dari tahap terakhir. Tahan R untuk kembali ke awal.');
  await expect(page.getByRole('button', { name: 'Tangan 1, Gubernur' })).toContainText('Menempel');
  await expect(page.getByRole('button', { name: 'Tangan 2, Wali Kota' })).toContainText('Menempel');
  await expect(page.getByRole('button', { name: 'Tangan 3, Ketua DPRD' })).toContainText('Belum');
  await expect(tombolLed(page)).toHaveText(/Penuhkan layar LED/);
  // LED tetap tampil di tahap yang sama dan masih menerima tombol dari meja
  await expect(stage(led, 'Ruang komando', 'tempel')).toBeVisible();
  await page.locator('main').focus();
  await page.keyboard.press('3');
  await expect(led.getByText('Menunggu', { exact: true })).toHaveCount(2);
  expect(masalah).toEqual([]);
});

test('meja operator tidak meminta konfirmasi bila LED belum dibuka atau acara masih siaga', async ({ page }) => {
  const dialog = [];
  const masalah = await buka(page);
  page.on('dialog', (d) => {
    dialog.push(d.type());
    d.accept();
  });
  await page.keyboard.press('Space');
  await page.reload();
  await expect(tahap(page)).toHaveText('Siaga');
  await page.locator('main').focus();
  const led = await bukaLed(page, masalah);
  await page.reload();
  await expect(tahap(page)).toHaveText('Siaga');
  await expect(tombolLed(page)).toHaveText(/Penuhkan layar LED/);
  await expect(stage(led, 'Ruang komando', 'siaga')).toBeVisible();
  expect(dialog).toEqual([]);
  expect(masalah).toEqual([]);
});

test('seluruh acara berjalan di kedua jendela tanpa internet dan tanpa error', async ({ page, context }) => {
  const asing = [];
  context.on('request', (r) => !/^(file|data|blob):/.test(r.url()) && asing.push(r.url()));
  const masalah = await buka(page);
  const led = await bukaLed(page, masalah);
  await page.keyboard.press('Space');
  await expect(stage(led, 'Ruang komando', 'tempel')).toBeVisible();
  for (const n of ['1', '2', '3', '4']) await page.keyboard.press(n);
  await led.keyboard.press('Shift+Digit5');
  await expect(stage(led, 'Ruang komando', 'tahan')).toBeVisible();
  for (const [t, fase] of [
    ['Hitung 3', 'hitung'],
    ['Hitung 2', 'hitung'],
    ['Hitung 1', 'hitung'],
    ['Puncak', 'puncak'],
    ['Foto', 'foto']
  ]) {
    await page.keyboard.press('Space');
    await expect(tahap(page)).toHaveText(t);
    await expect(stage(led, 'Ruang komando', fase)).toBeVisible();
  }
  expect(asing).toEqual([]);
  expect(masalah).toEqual([]);
});

test('isi acara.js yang baru tampil di LED setelah meja dimuat ulang saat siaga', async ({ page }) => {
  const folder = await denganPengaturan({ judul: 'Pasar Lama', pembuka: 'Pembukaan Lama' });
  const masalah = await buka(page, { folder });
  const led = await bukaLed(page, masalah);
  await expect(led.getByText('Pasar Lama').first()).toBeVisible();
  await expect(led.getByText('Pembukaan Lama')).toBeVisible();
  await writeFile(join(folder, 'acara.js'), 'window.ACARA = ' + JSON.stringify({ judul: 'Pasar Baru', pembuka: 'Pembukaan Baru' }));
  await page.reload();
  await expect(tahap(page)).toHaveText('Siaga');
  await expect(page.getByText('Pasar Baru').first()).toBeVisible();
  await expect(led.getByText('Pasar Baru').first()).toBeVisible();
  await expect(led.getByText('Pembukaan Baru')).toBeVisible();
  await expect(led.getByText('Pasar Lama')).toHaveCount(0);
  expect(masalah).toEqual([]);
});

test('layar LED yang dibuka sendiri tanpa meja operator hanya menunjukkan cara membukanya', async ({ page }) => {
  const masalah = [];
  pantau(page, masalah);
  await page.goto(pathToFileURL(join(dist, 'index.html')).href + '?layar=led');
  await expect(page.getByText('Layar LED dibuka dari meja operator.')).toBeVisible();
  await expect(page.getByText('Buka meja operator, lalu tekan L.')).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);
  const tautan = page.getByRole('link', { name: 'Buka meja operator' });
  await expect(tautan).toHaveAttribute('href', pathToFileURL(resolve(dist, 'index.html')).href);
  await tautan.click();
  await expect(tahap(page)).toHaveText('Siaga');
  expect(masalah).toEqual([]);
});

test('LED menunggu gambar pertama tanpa menampilkan apa pun selain layar hitam', async ({ page }) => {
  const masalah = await buka(page);
  const led = await bukaLed(page, masalah);
  await expect(led.locator('body')).not.toContainText('Layar LED dibuka');
  expect(masalah).toEqual([]);
});
