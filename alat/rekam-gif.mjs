// Merekam pratinjau tiap tema menjadi docs/gif/<tema>.gif. Butuh hasil build dan ffmpeg.
// Semua tema: npm run gif. Satu tema: npm run gif -- laut
// Meja operator: npm run gif -- konsol. Meja operator dan jendela LED berdampingan: npm run gif -- led
import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const FPS = 10,
  LEBAR = 640,
  WARNA = 176;
const semua = ['komando', 'fajar', 'laut', 'songket', 'taman', 'cap', 'konsol', 'led'];
const pilih = process.argv.slice(2).length ? process.argv.slice(2) : semua;

// [tombol, lama menunggu sesudahnya dalam milidetik]
const acara = [
  [null, 900],
  ['Space', 700],
  ['1', 300],
  ['3', 300],
  ['2', 300],
  ['5', 300],
  ['4', 2300],
  ['Space', 600],
  ['Space', 600],
  ['Space', 600],
  ['Space', 4200]
];
const keliling = [
  [null, 600],
  ['Space', 500],
  ['1', 250],
  ['2', 250],
  ['3', 900],
  ['t', 1100],
  ['t', 1100],
  ['t', 1100],
  ['t', 1100],
  ['t', 1100],
  ['t', 1100]
];

// Menyatukan bingkai PNG (satu folder, atau dua folder yang disusun berdampingan) menjadi docs/gif/<nama>.gif
function jadikanGif(nama, masukan, saring) {
  execFileSync('ffmpeg', [
    '-y',
    '-loglevel',
    'error',
    ...masukan.flatMap((m) => ['-framerate', String(FPS), '-i', join(m, '%04d.png')]),
    '-filter_complex',
    saring,
    '-loop',
    '0',
    `docs/gif/${nama}.gif`
  ]);
  execFileSync('npx', ['gifsicle', '-O3', '--lossy=100', '--colors', '128', '-b', `docs/gif/${nama}.gif`]);
}
const palet = `split[a][b];[a]palettegen=max_colors=${WARNA}:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle`;

// Meja operator di kiri dan jendela LED di kanan, memakai satu jam tiruan milik konteks, supaya keduanya bergerak serempak.
async function rekamLed(browser) {
  const KIRI = 420,
    KANAN = 520,
    TEPI = 12,
    TINGGI = 320;
  const konteks = await browser.newContext({ viewport: { width: 1440, height: 1010 } }),
    page = await konteks.newPage(),
    kiri = await mkdtemp(join(tmpdir(), 'gif-')),
    kanan = await mkdtemp(join(tmpdir(), 'gif-'));
  page.setDefaultTimeout(180_000);
  await konteks.clock.install();
  await page.goto(pathToFileURL(resolve('dist/index.html')).href + '?kehalusan=0.5&tema=fajar');
  await page.locator('main').focus();
  const [led] = await Promise.all([page.waitForEvent('popup'), page.keyboard.press('l')]);
  await led.setViewportSize({ width: 1280, height: 720 });
  await led.getByRole('img').waitFor();
  const cdpKiri = await konteks.newCDPSession(page),
    cdpKanan = await konteks.newCDPSession(led);
  await page.waitForTimeout(2500);
  await konteks.clock.pauseAt(new Date(Date.now() + 60_000));
  let n = 0;
  for (const [tombol, lama] of acara) {
    if (tombol) {
      await page.keyboard.press(tombol);
      await page.waitForTimeout(40);
    }
    for (let t = 0; t < lama; t += 1000 / FPS) {
      await konteks.clock.runFor(1000 / FPS);
      await page.waitForTimeout(15);
      const [a, b] = await Promise.all([
        cdpKiri.send('Page.captureScreenshot', { format: 'png' }),
        cdpKanan.send('Page.captureScreenshot', { format: 'png' })
      ]);
      const no = String(n++).padStart(4, '0') + '.png';
      await writeFile(join(kiri, no), a.data, 'base64');
      await writeFile(join(kanan, no), b.data, 'base64');
    }
  }
  await konteks.close();
  const lebar = TEPI * 3 + KIRI + KANAN;
  const saring =
    `color=c=0x0d1117:s=${lebar}x${TINGGI}:r=${FPS}[bg];[0:v]scale=${KIRI}:-2:flags=lanczos[k];[1:v]scale=${KANAN}:-2:flags=lanczos[l];` +
    `[bg][k]overlay=${TEPI}:(H-h)/2:shortest=1[t];[t][l]overlay=${TEPI * 2 + KIRI}:(H-h)/2:shortest=1,` +
    palet;
  jadikanGif('led', [kiri, kanan], saring);
  await rm(kiri, { recursive: true });
  await rm(kanan, { recursive: true });
  console.log('led', n, 'bingkai');
}

await mkdir('docs/gif', { recursive: true });
const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
});
for (const nama of pilih) {
  if (nama === 'led') {
    await rekamLed(browser);
    continue;
  }
  const konsol = nama === 'konsol',
    ukuran = konsol ? { width: 1440, height: 1010 } : { width: 1280, height: 720 };
  const page = await browser.newPage({ viewport: ukuran }),
    bingkai = await mkdtemp(join(tmpdir(), 'gif-'));
  page.setDefaultTimeout(180_000);
  const cdp = await page.context().newCDPSession(page);
  await page.clock.install();
  await page.goto(pathToFileURL(resolve('dist/index.html')).href + (konsol ? '?kehalusan=0.4' : '?layar=1&kehalusan=0.5&tema=' + nama));
  await page.locator('main').focus();
  // Gambar semua tema sudah termuat sebelum jam dihentikan, lalu waktu maju persis satu bingkai setiap kali.
  if (konsol)
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press('t');
      await page.waitForTimeout(900);
    }
  await page.waitForTimeout(2500);
  await page.clock.pauseAt(new Date(Date.now() + 60_000));
  let n = 0;
  for (const [tombol, lama] of konsol ? keliling : acara) {
    if (tombol) await page.keyboard.press(tombol);
    for (let t = 0; t < lama; t += 1000 / FPS) {
      await page.clock.runFor(1000 / FPS);
      const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' });
      await writeFile(join(bingkai, String(n++).padStart(4, '0') + '.png'), data, 'base64');
    }
  }
  await page.close();
  jadikanGif(nama, [bingkai], `fps=${FPS},scale=${LEBAR}:-2:flags=lanczos,${palet}`);
  await rm(bingkai, { recursive: true });
  console.log(nama, n, 'bingkai');
}
await browser.close();
