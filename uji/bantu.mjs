// Fungsi bersama untuk semua uji: membuka hasil build langsung dari berkas, tanpa server dan tanpa internet.
import { expect } from '@playwright/test';
import { cp, mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// Folder yang diuji: hasil build, atau isi zip yang sudah diekstrak (RESMIKAN_FOLDER).
export const dist = resolve(process.env.RESMIKAN_FOLDER || 'dist');
export const tahap = (page) => page.locator('h1');

// Mengumpulkan semua error konsol, error halaman, dan permintaan ke internet dari satu halaman.
export function pantau(page, masalah) {
  page.on('console', (m) => m.type() === 'error' && masalah.push(m.text()));
  page.on('pageerror', (e) => masalah.push(String(e)));
  page.on('request', (r) => /^https?:/.test(r.url()) && masalah.push('memakai internet: ' + r.url()));
}

export async function buka(page, { folder = dist, query = '' } = {}) {
  const masalah = [];
  pantau(page, masalah);
  await page.context().setOffline(true);
  await page.goto(pathToFileURL(join(folder, 'index.html')).href + '?kehalusan=0.4' + query);
  await expect(tahap(page)).toHaveText('Siaga');
  await page.locator('main').focus();
  return masalah;
}

export async function denganPengaturan(isi) {
  const folder = await mkdtemp(join(tmpdir(), 'resmikan-'));
  await cp(dist, folder, { recursive: true });
  await writeFile(join(folder, 'acara.js'), 'window.ACARA = ' + JSON.stringify(isi));
  return folder;
}
