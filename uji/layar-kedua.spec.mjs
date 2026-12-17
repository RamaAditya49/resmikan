// Laptop dengan dua layar: jendela LED muncul di layar kedua bila operator memberi izin.
import { test, expect } from '@playwright/test';
import { buka, pantau } from './bantu.mjs';

const GL = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];

// dua layar tiruan: laptop 1600x900, LED 1920x1080 di sebelah kanannya
test.use({ launchOptions: { args: [...GL, '--screen-info={1600x900}{1920x1080}'] }, viewport: null });

test('jendela LED muncul di layar kedua setelah izin diberikan', async ({ page, context, browser }) => {
  // izin layar kedua diberikan lewat protokol browser, seperti operator yang menekan Izinkan
  const sesi = await context.newCDPSession(page);
  const { targetInfo } = await sesi.send('Target.getTargetInfo');
  const peramban = await browser.newBrowserCDPSession();
  await peramban.send('Browser.grantPermissions', { permissions: ['windowManagement'], browserContextId: targetInfo.browserContextId });

  const masalah = await buka(page);
  expect(await page.evaluate(() => window.screen.isExtended)).toBe(true);
  page.on('dialog', (d) => d.accept());
  // pesan meja operator cepat berganti, jadi semua yang pernah tampil dicatat
  await page.evaluate(() => {
    const p = document.querySelector('[role="status"]');
    window.__pesan = [];
    new MutationObserver(() => window.__pesan.push(p.textContent)).observe(p, { childList: true, characterData: true, subtree: true });
  });
  const [led] = await Promise.all([page.waitForEvent('popup'), page.keyboard.press('l')]);
  pantau(led, masalah);
  await expect(led.getByRole('img', { name: 'Layar peresmian tema Ruang komando, tahap siaga' })).toBeVisible();
  await expect.poll(() => led.evaluate(() => window.screenX)).toBeGreaterThanOrEqual(1600);
  await expect.poll(() => page.evaluate(() => window.__pesan)).toContain('Layar LED terbuka. Tekan L sekali lagi supaya penuh.');
  // tidak ada permintaan izin yang tertinggal dan tidak ada pesan pop-up ditahan
  expect(await page.evaluate(() => window.__pesan.join('|'))).not.toMatch(/Pilih Izinkan|menahan/);
  // meja operator tetap di layar pertama
  expect(await page.evaluate(() => window.screenX)).toBeLessThan(1600);
  // tahap berjalan di kedua jendela
  await page.keyboard.press('Space');
  await expect(led.getByRole('img', { name: 'Layar peresmian tema Ruang komando, tahap tempel' })).toBeVisible();
  expect(masalah).toEqual([]);
});
