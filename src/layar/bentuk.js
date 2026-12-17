// Bentuk dan letak tangan. Dipakai oleh semua tema.
// Layar dihitung sebagai 1920 x 1080 titik, berapa pun ukuran LED-nya.

export const Y_TANGAN = 676; // letak tangan dari atas layar. Makin besar, makin ke bawah.
export const JARAK_MAKS = 340; // jarak paling jauh antara dua tangan
export const SKALA_MAKS = 1.12; // ukuran tangan paling besar

// Sedikit acak supaya barisan tangan tidak kaku. Urutan: tangan 1 sampai 8.
const NAIK_TURUN = [0, -16, 10, -8, 14, -12, 6, -4];
const UKURAN = [1, 0.95, 1.03, 0.97, 1.02, 0.94, 1, 0.98];
const MIRING = [-4, 3, -2, 5, -5, 2, 4, -3];
const TANGAN_KIRI = [false, false, true, false, true, false, false, true];

export function posisi(n) {
  const jarak = Math.min(JARAK_MAKS, 1780 / Math.max(n, 1)),
    skala = Math.min(SKALA_MAKS, jarak / 236);
  return Array.from({ length: n }, (_, i) => ({
    x: 960 + (i - (n - 1) / 2) * jarak,
    y: Y_TANGAN + NAIK_TURUN[i % 8],
    skala: skala * UKURAN[i % 8],
    putar: (MIRING[i % 8] * Math.PI) / 180,
    cermin: TANGAN_KIRI[i % 8],
    jarak
  }));
}

// Telapak tangan disusun dari kapsul: x1, y1, jari-jari1, x2, y2, jari-jari2.
export function jalurTangan(g) {
  const kapsul = (x1, y1, r1, x2, y2, r2) => {
    const a = Math.atan2(y2 - y1, x2 - x1),
      d = Math.hypot(x2 - x1, y2 - y1),
      b = Math.acos((r1 - r2) / d);
    g.moveTo(x1 + r1 * Math.cos(a + b), y1 + r1 * Math.sin(a + b));
    g.arc(x1, y1, r1, a + b, a - b + 6.28318, false);
    g.arc(x2, y2, r2, a - b, a + b, false);
    g.closePath();
  };
  g.beginPath();
  kapsul(-46, 0, 24, -60, -62, 20.5);
  kapsul(-60, -62, 20.5, -67, -108, 17);
  kapsul(-15, -12, 24, -18, -82, 21);
  kapsul(-18, -82, 21, -20, -134, 17.5);
  kapsul(18, -10, 23.5, 27, -74, 20.5);
  kapsul(27, -74, 20.5, 33, -118, 17);
  kapsul(49, 12, 22, 65, -40, 18);
  kapsul(65, -40, 18, 75, -76, 15.5);
  kapsul(-38, 78, 34, -84, 40, 24);
  kapsul(-84, 40, 24, -114, 0, 18.5);
  kapsul(-36, 10, 34, -14, 94, 50);
  kapsul(38, 18, 33, 14, 94, 50);
  kapsul(0, 14, 40, 0, 98, 56);
}

// Peta jarak: membuat tepi huruf dan tangan tetap tajam di layar sebesar apa pun.
export function petaJarak(gambar) {
  const W = 960,
    H = 540,
    c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.setTransform(0.5, 0, 0, 0.5, 0, 0);
  g.fillStyle = '#fff';
  gambar(g);
  const d = g.getImageData(0, 0, W, H).data,
    n = W * H,
    luar = new Float64Array(n),
    dalam = new Float64Array(n),
    INF = 1e20;
  for (let i = 0; i < n; i++) {
    const a = d[i * 4 + 3] / 255;
    luar[i] = a >= 1 ? 0 : a <= 0 ? INF : Math.pow(Math.max(0, 0.5 - a), 2);
    dalam[i] = a >= 1 ? INF : a <= 0 ? 0 : Math.pow(Math.max(0, a - 0.5), 2);
  }
  const f = new Float64Array(W),
    v = new Uint16Array(W),
    z = new Float64Array(W + 1);
  const satu = (q, o, s, len) => {
    v[0] = 0;
    z[0] = -INF;
    z[1] = INF;
    f[0] = q[o];
    for (let a = 1, k = 0, t = 0; a < len; a++) {
      f[a] = q[o + a * s];
      do {
        const r = v[k];
        t = (f[a] - f[r] + a * a - r * r) / (a - r) / 2;
      } while (t <= z[k] && --k > -1);
      k++;
      v[k] = a;
      z[k] = t;
      z[k + 1] = INF;
    }
    for (let a = 0, k = 0; a < len; a++) {
      while (z[k + 1] < a) k++;
      const r = v[k];
      q[o + a * s] = f[r] + (a - r) * (a - r);
    }
  };
  [luar, dalam].forEach((q) => {
    for (let x = 0; x < W; x++) satu(q, x, W, H);
    for (let y = 0; y < H; y++) satu(q, y * W, 1, W);
  });
  const out = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) {
    const s = (Math.sqrt(luar[i]) - Math.sqrt(dalam[i])) * 2;
    out[i * 4] = Math.max(0, Math.min(255, (s / 32 + 0.5) * 255));
    out[i * 4 + 1] = Math.max(0, Math.min(255, (s / 440 + 0.5) * 255));
    out[i * 4 + 3] = 255;
  }
  return out;
}
