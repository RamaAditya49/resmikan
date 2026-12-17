// Membuka hasil build langsung dari berkas, tanpa server dan tanpa internet, seperti di hari acara.
import { test, expect } from '@playwright/test';
import { cp, mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = resolve('dist');
const tahap = (page) => page.locator('h1');

async function buka(page, { folder = dist, query = '' } = {}) {
  const masalah = [];
  page.on('console', (m) => m.type() === 'error' && masalah.push(m.text()));
  page.on('pageerror', (e) => masalah.push(String(e)));
  page.on('request', (r) => /^https?:/.test(r.url()) && masalah.push('memakai internet: ' + r.url()));
  await page.context().setOffline(true);
  await page.goto(pathToFileURL(join(folder, 'index.html')).href + '?kehalusan=0.4' + query);
  await expect(tahap(page)).toHaveText('Siaga');
  await page.locator('main').focus();
  return masalah;
}
async function denganPengaturan(isi) {
  const folder = await mkdtemp(join(tmpdir(), 'resmikan-'));
  await cp(dist, folder, { recursive: true });
  await writeFile(join(folder, 'acara.js'), 'window.ACARA = ' + JSON.stringify(isi));
  return folder;
}

for (const tema of ['komando', 'fajar', 'laut', 'songket', 'taman', 'cap']) {
  test('acara penuh memakai tema ' + tema, async ({ page }) => {
    const masalah = await buka(page, { query: '&tema=' + tema });
    await page.keyboard.press('Space');
    await expect(tahap(page)).toHaveText('Tempel tangan');
    for (const n of ['1', '2', '3', '4']) await page.keyboard.press(n);
    await page.keyboard.press('Shift+Digit5');
    await expect(tahap(page)).toHaveText('Tahan');
    for (const t of ['Hitung 3', 'Hitung 2', 'Hitung 1', 'Puncak', 'Foto']) {
      await page.keyboard.press('Space');
      await expect(tahap(page)).toHaveText(t);
    }
    expect(masalah).toEqual([]);
  });
}

for (const tema of ['cap', 'komando']) {
  test('puncak tetap jalan saat laptop tersendat, tema ' + tema, async ({ page }) => {
    await page.addInitScript(() => {
      const asli = window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame = (f) => asli((t) => f(t - 300));
    });
    const masalah = await buka(page, { query: '&tangan=1&tema=' + tema });
    await page.keyboard.press('Space');
    await page.keyboard.press('a');
    await page.keyboard.press('Enter');
    await expect(tahap(page)).toHaveText('Puncak');
    await page.waitForTimeout(3000);
    expect(masalah).toEqual([]);
  });
}

test('lima tangan yang menempel bersamaan semuanya tercatat', async ({ page }) => {
  await buka(page);
  await page.keyboard.press('Space');
  await page.evaluate(() => {
    const m = document.querySelector('main');
    for (let i = 1; i <= 5; i++) m.dispatchEvent(new KeyboardEvent('keydown', { code: 'Digit' + i, key: String(i), bubbles: true }));
  });
  await expect(tahap(page)).toHaveText('Tahan');
  await expect(page.getByText('Menempel', { exact: true })).toHaveCount(5);
});

test('tema berganti dengan T dan terkunci saat hitungan', async ({ page }) => {
  await buka(page);
  const nama = page.getByRole('group', { name: 'Tema layar' }).locator('span').first();
  await expect(nama).toHaveText('Tema: Ruang komando');
  await page.keyboard.press('t');
  await expect(nama).toHaveText('Tema: Fajar Nusantara');
  await page.keyboard.press('Space');
  await page.keyboard.press('a');
  await page.keyboard.press('Space');
  await page.keyboard.press('t');
  await expect(nama).toHaveText('Tema: Fajar Nusantara');
  await expect(page.getByRole('status')).toContainText('Tema dikunci');
});

test('mundur, gelapkan, layar saja, dan ulang', async ({ page }) => {
  await buka(page);
  await page.keyboard.press('Space');
  await page.keyboard.press('a');
  await page.keyboard.press('Backspace');
  await expect(tahap(page)).toHaveText('Tempel tangan');
  await page.keyboard.press('b');
  await expect(page.getByRole('status')).toContainText('Layar sedang digelapkan');
  await page.keyboard.press('b');
  await page.keyboard.press('h');
  const kotak = await page.locator('canvas').boundingBox();
  expect(Math.round(kotak.width)).toBe(1440);
  await page.keyboard.press('Escape');
  await page.keyboard.down('r');
  await expect(tahap(page)).toHaveText('Siaga');
  await page.keyboard.up('r');
});

test('acara.js mengubah judul, tulisan, nama, jumlah tangan, tema, dan hitungan', async ({ page }) => {
  const folder = await denganPengaturan({
    judul: 'Pasar Rakyat Melati',
    pembuka: 'Grand Opening',
    ajakan: 'Silakan tempel tangan',
    siap: 'Semua siap',
    keterangan: 'Selamat datang di',
    jumlahTangan: 3,
    nama: ['Bupati', 'Camat', 'Ketua Pedagang'],
    tema: 'taman',
    hitungMulai: 5,
    suara: false
  });
  const masalah = await buka(page, { folder });
  await expect(page.getByText('Grand Opening')).toBeVisible();
  await expect(page.getByText('Pasar Rakyat Melati').first()).toBeVisible();
  await expect(page.getByText('Tema: Taman mekar')).toBeVisible();
  await expect(page.getByText('3 orang')).toBeVisible();
  await expect(page.getByText('Suara mati')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(page.getByText('Silakan tempel tangan')).toBeVisible();
  await expect(page.getByText('Ketua Pedagang').first()).toBeVisible();
  for (const n of ['1', '2', '3']) await page.keyboard.press(n);
  await expect(page.getByText('Semua siap', { exact: true })).toBeVisible();
  await page.keyboard.press('Space');
  await expect(tahap(page)).toHaveText('Hitung 5');
  expect(masalah).toEqual([]);
});

test('pengaturan yang salah ketik tidak membuat layar kosong', async ({ page }) => {
  const folder = await denganPengaturan({
    tema: 'tidakada',
    jumlahTangan: 99,
    nama: 'bukan daftar',
    hitungMulai: 'tiga',
    kehalusan: null,
    warnaCap: 'pink'
  });
  const masalah = await buka(page, { folder });
  await expect(page.getByText('Tema: Ruang komando')).toBeVisible();
  await expect(page.getByText('8 orang')).toBeVisible();
  expect(masalah).toEqual([]);
});
