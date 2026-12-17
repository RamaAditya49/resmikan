// Tema Cap tangan: semburan pigmen di dinding batu, digambar titik demi titik.
import React from 'react';
import { acara } from '../acara.js';
import { posisi, jalurTangan } from './bentuk.js';

export default class CapTangan extends React.Component {
  keadaan() {
    const p = this.props;
    return { fase: p.fase, hitung: p.hitung, acara: p.acara, tempat: p.tempat, gelap: p.gelap, pigmen: acara.warnaCap };
  }
  warna(nama) {
    return {
      oker: {
        dasar: [217, 74, 30],
        terang: [240, 124, 60],
        gelap: [143, 38, 14],
        ragam: [
          [217, 74, 30],
          [216, 112, 24],
          [172, 44, 20],
          [232, 100, 46],
          [196, 58, 24]
        ]
      },
      kunyit: {
        dasar: [224, 158, 28],
        terang: [248, 200, 88],
        gelap: [156, 96, 10],
        ragam: [
          [196, 118, 14],
          [176, 84, 14],
          [204, 130, 28],
          [150, 90, 10],
          [190, 102, 20]
        ]
      },
      nila: {
        dasar: [58, 92, 214],
        terang: [116, 150, 246],
        gelap: [28, 44, 122],
        ragam: [
          [58, 92, 214],
          [70, 132, 224],
          [38, 58, 158],
          [98, 104, 226],
          [44, 80, 190]
        ]
      },
      daun: {
        dasar: [44, 140, 88],
        terang: [108, 194, 136],
        gelap: [18, 74, 44],
        ragam: [
          [44, 140, 88],
          [84, 136, 44],
          [24, 104, 76],
          [66, 158, 104],
          [34, 122, 72]
        ]
      }
    }[['oker', 'kunyit', 'nila', 'daun'].includes(nama) ? nama : 'oker'];
  }
  acak(benih) {
    let a = benih >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  gauss(r) {
    return Math.sqrt(-2 * Math.log(1 - r() * 0.9999)) * Math.cos(6.28318 * r());
  }
  lembar(w, h) {
    const S = this.S,
      c = document.createElement('canvas');
    c.width = Math.ceil(w * S);
    c.height = Math.ceil(h * S);
    const g = c.getContext('2d');
    g.setTransform(S, 0, 0, S, 0, 0);
    return { c, g, w, h };
  }
  tempelLembar(g, l, x, y) {
    g.drawImage(l.c, x, y, l.c.width / this.S, l.c.height / this.S);
  }

  // ---------- bahan ----------
  stensilTangan(p, benih) {
    const l = this.lembar(680, 680),
      g = l.g,
      r = this.acak(benih);
    g.save();
    g.translate(340, 350);
    g.rotate(p.putar);
    g.scale(p.cermin ? -p.skala : p.skala, p.skala);
    if ('filter' in g) g.filter = 'blur(1.2px)';
    g.fillStyle = '#f7f3ec';
    jalurTangan(g);
    g.fill('nonzero');
    g.restore();
    const titik = this.titikDari(l);
    this.gerogoti(l, titik, r, 260);
    return { l, titik };
  }
  titikDari(l) {
    const d = l.g.getImageData(0, 0, l.c.width, l.c.height).data,
      out = [],
      S = this.S;
    for (let y = 0; y < l.c.height; y += 4) for (let x = 0; x < l.c.width; x += 4) if (d[(y * l.c.width + x) * 4 + 3] > 120) out.push([x / S, y / S]);
    return out;
  }
  gerogoti(l, titik, r, n) {
    if (!titik.length) return;
    const g = l.g;
    g.save();
    g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < n; i++) {
      const t = titik[(r() * titik.length) | 0];
      g.globalAlpha = 0.25 + r() * 0.6;
      g.beginPath();
      g.arc(t[0] + r() * 6 - 3, t[1] + r() * 6 - 3, 0.4 + r() * r() * 1.8, 0, 6.3);
      g.fill();
    }
    g.restore();
  }
  kabut(rgb) {
    const l = this.lembar(128, 128),
      g = l.g,
      gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, `rgba(${rgb},0.9)`);
    gr.addColorStop(0.5, `rgba(${rgb},0.35)`);
    gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
    return l;
  }
  buatDinding() {
    const l = this.lembar(1920, 1080),
      g = l.g,
      r = this.acak(77);
    g.fillStyle = '#443d37';
    g.fillRect(0, 0, 1920, 1080);
    const terang = this.kabut([150, 138, 124]),
      gelap = this.kabut([22, 18, 16]);
    for (let i = 0; i < 260; i++) {
      const s = 60 + r() * 340;
      g.globalAlpha = 0.03 + r() * 0.1;
      g.drawImage((r() < 0.5 ? terang : gelap).c, r() * 2100 - 90 - s / 2, r() * 1240 - 80 - s / 2, s * (1 + r() * 1.4), s * 0.7);
    }
    for (let k = 0; k < 9; k++) {
      let x = r() * 1920,
        y = r() * 1080,
        a = r() * 6.28;
      g.globalAlpha = 0.3;
      g.lineWidth = 0.8 + r() * 1.4;
      g.strokeStyle = '#17120f';
      g.beginPath();
      g.moveTo(x, y);
      for (let j = 0; j < 46; j++) {
        a += (r() - 0.5) * 0.8;
        x += Math.cos(a) * 13;
        y += Math.sin(a) * 13;
        g.lineTo(x, y);
      }
      g.stroke();
    }
    for (let i = 0; i < 15000; i++) {
      g.globalAlpha = 0.04 + r() * 0.15;
      g.fillStyle = r() < 0.45 ? '#cfc5b8' : '#14100e';
      const s = 0.6 + r() * 1.7;
      g.fillRect(r() * 1920, r() * 1080, s, s);
    }
    g.globalAlpha = 1;
    return l;
  }
  buatHantu(w) {
    const l = this.lembar(1920, 1080),
      r = this.acak(412);
    const sebar = [
      [1450, 200, 0.82, 0.3],
      [1480, 470, 0.9, -0.2],
      [1700, 270, 0.76, 0.12],
      [1120, 560, 0.86, -0.35],
      [1360, 700, 0.94, 0.08],
      [1600, 760, 0.8, 0.4],
      [1800, 600, 0.86, -0.1],
      [880, 800, 0.8, 0.22],
      [620, 880, 0.74, -0.2],
      [1130, 930, 0.8, 0.05],
      [330, 800, 0.7, 0.3]
    ];
    sebar.forEach((s, i) => {
      const st = this.stensilTangan({ skala: s[2], putar: s[3], cermin: i % 3 === 1 }, 900 + i);
      const cat = this.lembar(680, 680);
      this.semprot(cat, st, w, r, 1500, 34, 0, 1);
      l.g.globalAlpha = 0.34 + r() * 0.36;
      this.tempelLembar(l.g, cat, s[0] - 340, s[1] - 350);
    });
    l.g.globalAlpha = 1;
    return l;
  }
  buatCatPenuh(w) {
    const l = this.lembar(1920, 1080),
      g = l.g,
      r = this.acak(5);
    g.fillStyle = `rgb(${w.dasar})`;
    g.fillRect(0, 0, 1920, 1080);
    // setiap tangan menyumbang satu warna, lalu semuanya bertemu
    const t = w.terang && this.kabut(w.terang),
      d = this.kabut(w.gelap),
      ragam = w.ragam.map((c) => this.kabut(c)),
      pos = this.pos;
    for (let i = 0; i < 2600; i++) {
      const x = r() * 2040 - 60,
        y = r() * 1200 - 60,
        sx = x + this.gauss(r) * 60,
        sy = y + this.gauss(r) * 60;
      let j = 0,
        m = 1e9;
      pos.forEach((p, n) => {
        const e = Math.hypot(p.x - sx, (p.y - sy) * 0.22);
        if (e < m) {
          m = e;
          j = n;
        }
      });
      const s = 70 + r() * 190;
      g.globalAlpha = 0.3 + r() * 0.35;
      g.save();
      g.translate(x, y);
      g.rotate(Math.atan2(y - pos[j].y, x - pos[j].x));
      g.drawImage(ragam[j % ragam.length].c, -s, -s * 0.36, s * 2, s * 0.72);
      g.restore();
    }
    for (let i = 0; i < 240; i++) {
      const s = 40 + r() * 220;
      g.globalAlpha = 0.06 + r() * 0.16;
      g.drawImage((r() < 0.6 ? t : d).c, r() * 1920 - s / 2, r() * 1080 - s / 2, s * 1.4, s);
    }
    for (let i = 0; i < 17000; i++) {
      g.globalAlpha = 0.12 + r() * 0.4;
      const q = r();
      g.fillStyle = `rgb(${q < 0.45 ? w.terang : q < 0.9 ? w.gelap : [30, 24, 22]})`;
      g.beginPath();
      g.arc(r() * 1920, r() * 1080, 0.5 + r() * r() * 2.6, 0, 6.3);
      g.fill();
    }
    g.globalAlpha = 1;
    return l;
  }
  // semburan pigmen mengikuti bentuk stensil, lalu bentuknya dilubangi
  semprot(cat, st, w, r, total, sigma, dari, sampai) {
    if (!st.titik.length) return;
    const g = cat.g,
      a = Math.floor(total * dari),
      b = Math.floor(total * sampai);
    const kb =
      this.sprKabut && this.sprKabut.kunci === w
        ? this.sprKabut
        : (this.sprKabut = { kunci: w, d: this.kabut(w.dasar), t: this.kabut(w.terang), g: this.kabut(w.gelap) });
    const sg = sigma * (0.55 + 0.6 * sampai);
    for (let i = a; i < b; i++) {
      const t = st.titik[(r() * st.titik.length) | 0],
        jauh = r() < 0.05 ? 2.6 : 1;
      const x = t[0] + this.gauss(r) * sg * 1.2 * jauh,
        y = t[1] + this.gauss(r) * sg * 1.2 * jauh;
      if (i % 4 === 0) {
        const s = 26 + r() * 60;
        g.globalAlpha = 0.3 + r() * 0.3;
        g.drawImage(
          (r() < 0.6 ? kb.d : r() < 0.6 ? kb.t : kb.g).c,
          t[0] + this.gauss(r) * sg * 0.52 - s / 2,
          t[1] + this.gauss(r) * sg * 0.52 - s / 2,
          s,
          s
        );
      }
      const q = r();
      g.globalAlpha = 0.3 + r() * 0.65;
      g.fillStyle = `rgb(${q < 0.55 ? w.dasar : q < 0.82 ? w.terang : w.gelap})`;
      g.beginPath();
      g.arc(x, y, 0.5 + r() * r() * r() * 4.4, 0, 6.3);
      g.fill();
    }
    g.globalAlpha = 1;
    g.globalCompositeOperation = 'destination-out';
    this.tempelLembar(g, st.l, 0, 0);
    g.globalCompositeOperation = 'source-over';
  }
  huruf(px, berat) {
    return `${berat || 800} ${px}px "Bricolage Grotesque", "Arial Narrow", sans-serif`;
  }
  stensilAngka(n) {
    const l = this.lembar(900, 620),
      g = l.g;
    g.font = this.huruf(430);
    g.textAlign = 'center';
    g.textBaseline = 'alphabetic';
    if ('filter' in g) g.filter = 'blur(1.2px)';
    g.fillText(String(n), 450, 440);
    if ('filter' in g) g.filter = 'none';
    const titik = this.titikDari(l);
    this.gerogoti(l, titik, this.acak(40 + n), 500);
    return { l, titik };
  }
  stensilJudul(teks) {
    const l = this.lembar(1920, 1080),
      g = l.g,
      kata = (teks || '').trim().split(/\s+/).filter(Boolean);
    const pecah = (px) => {
      g.font = this.huruf(px);
      const out = [];
      let b = '';
      kata.forEach((k) => {
        const c = b ? b + ' ' + k : k;
        if (b && g.measureText(c).width > 1690) {
          out.push(b);
          b = k;
        } else b = c;
      });
      if (b) out.push(b);
      return out;
    };
    let px = 250,
      baris = [];
    for (; px > 70; px -= 5) {
      baris = pecah(px);
      if (baris.length * px * 0.92 <= 222 && baris.every((b) => g.measureText(b).width <= 1690)) break;
    }
    g.fillStyle = '#f7f3ec';
    if ('filter' in g) g.filter = 'blur(0.8px)';
    g.textBaseline = 'alphabetic';
    g.font = this.huruf(62, 700);
    g.fillText(acara.keterangan, 115, 128);
    g.font = this.huruf(px);
    baris.forEach((b, i) => g.fillText(b, 110, 128 + 40 + px * 0.8 + i * px * 0.92));
    if ('filter' in g) g.filter = 'none';
    const polos = this.lembar(1920, 1080);
    this.tempelLembar(polos.g, l, 0, 0);
    this.gerogoti(l, this.titikDari(l), this.acak(9), 420);
    polos.g.globalCompositeOperation = 'source-in';
    polos.g.fillStyle = '#f7f3ec';
    polos.g.fillRect(0, 0, 1920, 1080);
    return { l, polos };
  }

  // ---------- siklus ----------
  componentDidMount() {
    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.hidup = true;
    this.sinkron();
    if (document.fonts && document.fonts.load) {
      Promise.all([document.fonts.load('800 100px "Bricolage Grotesque"'), document.fonts.load('700 60px "Bricolage Grotesque"')])
        .then(() => {
          if (!this.hidup) return;
          this.judul = null;
          this.angka = null;
          this.simpanAngka = null;
          if (this.banjir) this.banjir.beku = false;
          this.sinkron();
        })
        .catch(() => {});
    }
  }
  componentDidUpdate() {
    this.sinkron();
  }
  componentWillUnmount() {
    this.hidup = false;
    clearTimeout(this.siap);
    cancelAnimationFrame(this.rafId);
  }
  sinkron() {
    if (!this.hidup || !this.kanvas) return;
    const k = this.keadaan(),
      kini = performance.now();
    this.S = 0.8;
    if (this.kanvas.width !== 1920 * this.S) {
      this.kanvas.width = 1920 * this.S;
      this.kanvas.height = 1080 * this.S;
    }
    if (this.pigmenKini !== k.pigmen) {
      this.pigmenKini = k.pigmen;
      this.w = this.warna(k.pigmen);
      this.hantu = null;
      this.catPenuh = null;
      this.tangan = {};
      this.angka = null;
      this.banjir = null;
    }
    if (!this.dinding) this.dinding = this.buatDinding();
    if (!this.hantu) this.hantu = this.buatHantu(this.w);
    if (this.jumlah !== k.tempat.length) {
      this.jumlah = k.tempat.length;
      this.tangan = {};
      this.garis = {};
      this.banjir = null;
      this.catPenuh = null;
      this.pos = posisi(this.jumlah);
    }
    // layar LED yang baru tersambung langsung menampilkan hasil akhir tahap ini, tanpa memutar ulang
    const awal = !this.sudahSinkron;
    this.sudahSinkron = true;
    const langsung = this.mq.matches || (awal && !!this.props.langsung);
    k.tempat.forEach((t, i) => {
      const ada = this.tangan[i];
      if (t.status === 'cap' && !ada)
        this.tangan[i] = { st: this.stensil(i), cat: this.lembar(680, 680), r: this.acak(1000 + i * 37), p: 0, mulai: langsung ? kini - 1e5 : kini };
      if (t.status !== 'cap' && ada) delete this.tangan[i];
    });
    if (k.fase === 'hitung') {
      if (!this.angka || this.angka.n !== k.hitung)
        this.angka = {
          n: k.hitung,
          st: this.ambilAngka(k.hitung),
          cat: this.lembar(900, 620),
          r: this.acak(60 + k.hitung),
          p: 0,
          mulai: langsung ? kini - 1e5 : kini
        };
    } else this.angka = null;
    // bahan puncak disiapkan selagi layar menahan, supaya aba-aba terakhir langsung dijawab
    // satu pekerjaan tiap ketukan jam, supaya dua jendela yang berbagi satu prosesor tidak tersendat
    if (k.fase === 'tahan' && !this.siap) {
      const kerja = [
        () => {
          if (!this.catPenuh) this.catPenuh = this.buatCatPenuh(this.w);
        },
        () => this.siapkanPuncak(this.k.acara),
        ...Array.from({ length: acara.hitungMulai }, (_, i) => i + 1).map((n) => () => this.ambilAngka(n))
      ];
      const jalan = () => {
        if (!this.hidup) return;
        kerja.shift()();
        if (kerja.length) this.siap = setTimeout(jalan, 120);
      };
      this.siap = setTimeout(jalan, 1500);
    }
    if (k.fase === 'siaga' || k.fase === 'tempel') {
      clearTimeout(this.siap);
      this.siap = null;
    }
    const akhir = k.fase === 'puncak' || k.fase === 'foto';
    if (akhir) {
      this.siapkanPuncak(k.acara);
      if (!this.banjir)
        this.banjir = {
          mulai: langsung ? kini - 1e5 : kini,
          isi: this.lembar(1920, 1080),
          percik: this.lembar(1920, 1080),
          r: this.acak(3),
          beku: false
        };
    } else this.banjir = null;
    if (k.fase !== this.faseKini) {
      this.faseKini = k.fase;
      this.faseMulai = langsung ? kini - 1e5 : kini;
    }
    this.k = k;
    cancelAnimationFrame(this.rafId);
    this.gambar(kini);
  }
  siapkanPuncak(acara) {
    if (!this.catPenuh) this.catPenuh = this.buatCatPenuh(this.w);
    if (!this.judul || this.judul.teks !== acara) {
      this.judul = Object.assign({ teks: acara }, this.stensilJudul(acara));
      if (this.banjir) this.banjir.beku = false;
    }
  }
  ambilAngka(n) {
    this.simpanAngka = this.simpanAngka || {};
    return this.simpanAngka[n] || (this.simpanAngka[n] = this.stensilAngka(n));
  }
  stensil(i) {
    this.garis = this.garis || {};
    const a = this.garis[i] || (this.garis[i] = {});
    return a.st || (a.st = this.stensilTangan(this.pos[i], 200 + i));
  }
  ajakanTangan(i) {
    this.garis = this.garis || {};
    const a = this.garis[i] || (this.garis[i] = {});
    if (a.l) return a.l;
    const p = this.pos[i],
      l = this.lembar(680, 680),
      g = l.g;
    g.save();
    g.translate(340, 350);
    g.rotate(p.putar);
    g.scale(p.cermin ? -p.skala : p.skala, p.skala);
    g.lineJoin = 'round';
    jalurTangan(g);
    g.lineWidth = 7;
    g.strokeStyle = '#f4f1ec';
    g.stroke();
    g.globalCompositeOperation = 'destination-out';
    jalurTangan(g);
    g.fill('nonzero');
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = 0.09;
    g.fillStyle = '#f4f1ec';
    jalurTangan(g);
    g.fill('nonzero');
    g.restore();
    return (a.l = l);
  }
  gambar(kini) {
    if (!this.hidup || !this.kanvas) return;
    // pratinjau hemat cukup 30 bingkai per detik
    if (this.props.hemat && this.terakhir && kini - this.terakhir < 30) {
      this.rafId = requestAnimationFrame((t) => this.gambar(t));
      return;
    }
    this.terakhir = kini;
    const g = this.kanvas.getContext('2d'),
      S = this.S,
      k = this.k,
      tenang = this.mq.matches;
    let lagi = false;
    const maju = (o, dur) => {
      const t = Math.min(1, Math.max(0, (kini - o.mulai) / dur));
      if (t < 1) lagi = true;
      return 1 - Math.pow(1 - t, 2.4);
    };
    g.setTransform(S, 0, 0, S, 0, 0);
    g.globalAlpha = 1;
    this.tempelLembar(g, this.dinding, 0, 0);
    const masuk = Math.min(1, Math.max(0, (kini - this.faseMulai) / 700));
    if (masuk < 1) lagi = true;
    g.globalAlpha = k.fase === 'siaga' ? 0.35 + 0.5 * masuk : k.fase === 'tempel' ? 0.85 - 0.72 * masuk : 0.13;
    this.tempelLembar(g, this.hantu, 0, 0);
    g.globalAlpha = 1;
    if (k.fase === 'tempel' || k.fase === 'tahan')
      k.tempat.forEach((t, i) => {
        if (t.status !== 'kosong') return;
        const p = this.pos[i];
        g.globalAlpha = (k.fase === 'tempel' ? masuk : 1) * (tenang ? 0.8 : 0.66 + 0.22 * Math.sin(kini / 620 + i * 0.9));
        if (!tenang) lagi = true;
        this.tempelLembar(g, this.ajakanTangan(i), p.x - 340, p.y - 350);
        g.globalAlpha = 1;
      });
    const beku = this.banjir && this.banjir.beku;
    if (!beku)
      Object.keys(this.tangan).forEach((i) => {
        const t = this.tangan[i],
          p = this.pos[i],
          m = maju(t, 1300);
        if (m > t.p) {
          this.semprot(t.cat, t.st, this.w, t.r, 5200, 40, t.p, m);
          t.p = m;
        }
        g.globalAlpha = k.fase === 'tahan' && !tenang ? 0.86 + 0.14 * Math.sin(kini / 420 + i * 0.7) : 1;
        if (k.fase === 'tahan' && !tenang) lagi = true;
        this.tempelLembar(g, t.cat, p.x - 340, p.y - 350);
        g.globalAlpha = 1;
      });
    if (this.angka) {
      const a = this.angka,
        m = maju(a, 520);
      if (m > a.p) {
        this.semprot(a.cat, a.st, this.w, a.r, 6200, 44, a.p, m);
        a.p = m;
      }
      this.tempelLembar(g, a.cat, 510, -62);
    }
    if (this.banjir) {
      const b = this.banjir;
      if (!b.beku) {
        const t = Math.min(1, Math.max(0, (kini - b.mulai) / 2400)),
          m = 1 - Math.pow(1 - t, 2.1),
          R = 120 + m * 2300,
          q = b.isi.g,
          idx = Object.keys(this.tangan);
        if (t < 1) lagi = true;
        const pusat = idx.length ? idx.map((i) => this.pos[i]) : [{ x: 960, y: 676 }];
        if (t < 1)
          for (let i = 0; i < 520; i++) {
            const c = pusat[(b.r() * pusat.length) | 0],
              a = b.r() * 6.283,
              d = R * (0.5 + b.r() * 0.75);
            b.percik.g.globalAlpha = 0.5 + b.r() * 0.5;
            b.percik.g.beginPath();
            b.percik.g.arc(c.x + Math.cos(a) * d, c.y + Math.sin(a) * d, 0.8 + b.r() * b.r() * 8, 0, 6.3);
            b.percik.g.fill();
          }
        q.globalCompositeOperation = 'source-over';
        q.clearRect(0, 0, 1920, 1080);
        if (t >= 1) q.fillRect(0, 0, 1920, 1080);
        else {
          pusat.forEach((c) => {
            const gr = q.createRadialGradient(c.x, c.y, 0, c.x, c.y, R);
            gr.addColorStop(0, '#000');
            gr.addColorStop(0.5, '#000');
            gr.addColorStop(1, 'rgba(0,0,0,0)');
            q.fillStyle = gr;
            q.fillRect(0, 0, 1920, 1080);
          });
          this.tempelLembar(q, b.percik, 0, 0);
        }
        q.globalCompositeOperation = 'source-in';
        this.tempelLembar(q, this.catPenuh, 0, 0);
        q.globalCompositeOperation = 'source-atop';
        this.tempelLembar(q, this.judul.l, 0, 0);
        idx.forEach((i) => this.tempelLembar(q, this.tangan[i].st.l, this.pos[i].x - 340, this.pos[i].y - 350));
        q.globalCompositeOperation = 'source-over';
        q.fillStyle = '#000';
        if (t >= 1) b.beku = true;
      }
      this.tempelLembar(g, b.isi, 0, 0);
      if (k.fase === 'foto') {
        g.globalAlpha = 0.46 * masuk;
        g.fillStyle = '#0c0a0a';
        g.fillRect(0, 0, 1920, 1080);
        g.globalAlpha = masuk;
        this.tempelLembar(g, this.judul.polos, 0, 0);
        g.globalAlpha = 0.5 * masuk;
        Object.keys(this.tangan).forEach((i) => this.tempelLembar(g, this.tangan[i].st.l, this.pos[i].x - 340, this.pos[i].y - 350));
        g.globalAlpha = 1;
      }
    }
    if (lagi) this.rafId = requestAnimationFrame((t) => this.gambar(t));
  }
  renderVals() {
    const k = this.keadaan(),
      pos = posisi(k.tempat.length),
      f = k.fase;
    return {
      pasangKanvas:
        this.pasang ||
        (this.pasang = (el) => {
          this.kanvas = el;
        }),
      siaga: f === 'siaga',
      ajakan: f === 'tempel' || f === 'tahan',
      tampilNama: f === 'tempel' || f === 'tahan' || f === 'foto',
      judulAjakan: f === 'tahan' ? acara.siap : acara.ajakan,
      pembuka: acara.pembuka,
      acara: k.acara,
      bisaSentuh: f === 'tempel',
      tirai: k.gelap ? 1 : 0,
      uraian: {
        siaga: 'Dinding gelap dengan cap tangan samar',
        tempel: 'Deretan tempat tangan, sebagian sudah dikelilingi semburan pigmen',
        tahan: 'Semua cap tangan lengkap dan berdenyut pelan',
        hitung: 'Angka hitungan mundur ' + k.hitung,
        puncak: 'Pigmen memenuhi layar dan nama ' + k.acara + ' muncul',
        foto: 'Nama ' + k.acara + ' dan deretan cap tangan'
      }[f],
      tempat: k.tempat.map((t, i) => ({
        nama: t.nama,
        kiri: (pos[i].x / 19.2).toFixed(2) + '%',
        atas: ((pos[i].y - 204 * pos[i].skala) / 10.8).toFixed(2) + '%',
        lebar: (Math.min(pos[i].jarak - 16, 300) / 19.2).toFixed(2) + 'cqw',
        redup: t.status === 'absen' ? 0 : 1,
        ajak: 'Tempel tangan ' + t.nama,
        sentuh: (e) => {
          e.preventDefault();
          this.props.onSentuh(i);
        }
      }))
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '16 / 9',
          containerType: 'inline-size',
          overflow: 'hidden',
          background: '#3a342f',
          color: '#f4f1ec',
          fontFamily: "'Bricolage Grotesque', 'Arial Narrow', sans-serif"
        }}
      >
        <canvas
          ref={v.pasangKanvas}
          role="img"
          aria-label={v.uraian}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
        ></canvas>
        {v.siaga && (
          <>
            <div
              style={{ position: 'absolute', left: '6cqw', top: '5cqw', display: 'flex', flexDirection: 'column', gap: '1.2cqw', maxWidth: '80cqw' }}
            >
              <div style={{ fontSize: '12.4cqw', lineHeight: 0.9, fontWeight: 800, letterSpacing: '-0.035em' }}>{v.pembuka}</div>
              <div style={{ fontSize: '3.7cqw', lineHeight: 1.1, fontWeight: 500, textWrap: 'balance' }}>{v.acara}</div>
            </div>
          </>
        )}
        {v.ajakan && (
          <>
            <div
              style={{ position: 'absolute', left: '6cqw', right: '6cqw', top: '4.4cqw', display: 'flex', flexDirection: 'column', gap: '0.9cqw' }}
            >
              <div style={{ fontSize: '6.2cqw', lineHeight: 0.95, fontWeight: 800, letterSpacing: '-0.03em' }}>{v.judulAjakan}</div>
              <div style={{ fontSize: '2cqw', lineHeight: 1.2, fontWeight: 500, color: '#d8d3cb' }}>{v.acara}</div>
            </div>
          </>
        )}
        {v.tampilNama && (
          <>
            {v.tempat.map((t, i) => (
              <React.Fragment key={i}>
                <div
                  style={{
                    position: 'absolute',
                    left: t.kiri,
                    top: t.atas,
                    width: t.lebar,
                    transform: 'translate(-50%, -100%)',
                    textAlign: 'center',
                    fontSize: '1.5cqw',
                    lineHeight: 1.15,
                    fontWeight: 700,
                    opacity: t.redup,
                    textWrap: 'balance'
                  }}
                >
                  {t.nama}
                </div>
              </React.Fragment>
            ))}
          </>
        )}
        {v.bisaSentuh && (
          <>
            {v.tempat.map((t, i) => (
              <React.Fragment key={i}>
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label={t.ajak}
                  onPointerDown={t.sentuh}
                  style={{
                    position: 'absolute',
                    left: t.kiri,
                    top: '59%',
                    width: t.lebar,
                    height: '34%',
                    transform: 'translate(-50%, -50%)',
                    padding: 0,
                    border: 0,
                    background: 'transparent',
                    touchAction: 'none',
                    cursor: 'pointer'
                  }}
                ></button>
              </React.Fragment>
            ))}
          </>
        )}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: '#000000',
            opacity: v.tirai,
            pointerEvents: 'none',
            transition: 'opacity 0.35s linear'
          }}
        ></div>
      </div>
    );
  }
}
