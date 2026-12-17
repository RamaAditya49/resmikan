import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './uji',
  fullyParallel: true,
  timeout: 240_000,
  // Tanpa kartu grafis, menutup atau membuka layar bisa menahan halaman beberapa detik saat banyak test berjalan bersama.
  expect: { timeout: 30_000 },
  use: {
    viewport: { width: 1440, height: 1010 },
    launchOptions: { args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }
  }
});
