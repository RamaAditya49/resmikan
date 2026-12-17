// Menggambar semua tema berbasis gambar. Satu tema = satu berkas di ./tema/.
import React from 'react';
import { acara } from '../acara.js';
import { posisi, jalurTangan, petaJarak } from './bentuk.js';
import { umum } from './tema/umum.js';

const LAMA_TANGAN = 1.3; // detik, dari tangan menempel sampai gambarnya penuh
const LAMA_MASUK = 700; // milidetik, peralihan antartahap
const KECEPATAN_PUNCAK = 1; // 0.5 = puncak dua kali lebih lambat, 2 = dua kali lebih cepat

export default class LayarTema extends React.Component {
  keadaan() {
    const p = this.props;
    return { tema: p.tema, fase: p.fase, hitung: p.hitung, acara: p.acara, tempat: p.tempat, gelap: p.gelap };
  }

  // ---------- bentuk yang dibaca kartu grafis ----------
  petaTangan(pos) {
    return petaJarak((g) =>
      pos.forEach((p) => {
        g.save();
        g.translate(p.x, p.y);
        g.rotate(p.putar);
        g.scale(p.cermin ? -p.skala : p.skala, p.skala);
        jalurTangan(g);
        g.fill('nonzero');
        g.restore();
      })
    );
  }
  petaAngka(n, s) {
    return petaJarak((g) => {
      g.font = `${s.tebal} 380px ${s.huruf}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(String(n), 960, 262);
    });
  }
  petaJudul(teks, s) {
    return petaJarak((g) => {
      const kata = (teks || '').trim().split(/\s+/).filter(Boolean),
        maks = 1690,
        f = (px) => `${s.tebal} ${px}px ${s.huruf}`;
      const pecah = (px) => {
        g.font = f(px);
        const out = [];
        let b = '';
        kata.forEach((k) => {
          const c = b ? b + ' ' + k : k;
          if (b && g.measureText(c).width > maks) {
            out.push(b);
            b = k;
          } else b = c;
        });
        if (b) out.push(b);
        return out;
      };
      let px = 240,
        baris = [];
      for (; px > 70; px -= 5) {
        baris = pecah(px);
        if (baris.length * px * 0.96 <= 226 && baris.every((b) => g.measureText(b).width <= maks)) break;
      }
      const x = s.rata === 'center' ? 960 : 115;
      g.textAlign = s.rata;
      g.textBaseline = 'alphabetic';
      g.font = `${s.tebalKecil} 60px ${s.huruf}`;
      g.fillText(acara.keterangan, x, 128);
      g.font = f(px);
      baris.forEach((b, i) => g.fillText(b, x, 166 + px * 0.82 + i * px * 0.96));
    });
  }

  // ---------- penggambar ----------
  siapkanGL(kanvas) {
    const g = kanvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' });
    if (!g) return null;
    const buf = g.createBuffer();
    g.bindBuffer(g.ARRAY_BUFFER, buf);
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
    g.enableVertexAttribArray(0);
    g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    return { g, prog: {}, tex: {} };
  }
  program(t) {
    const G = this.G,
      g = G.g;
    if (G.prog[t.id]) return G.prog[t.id];
    const buat = (j, s) => {
      const o = g.createShader(j);
      g.shaderSource(o, s);
      g.compileShader(o);
      if (!g.getShaderParameter(o, g.COMPILE_STATUS)) console.error('tema ' + t.id, g.getShaderInfoLog(o));
      return o;
    };
    const p = g.createProgram();
    g.attachShader(p, buat(g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
    g.attachShader(p, buat(g.FRAGMENT_SHADER, umum + t.lukisan));
    g.bindAttribLocation(p, 0, 'a');
    g.linkProgram(p);
    const u = {};
    ['uR', 'uT', 'uSiaga', 'uBuka', 'uHold', 'uAngka', 'uP', 'uF', 'uN', 'uJ', 'uH', 'uS', 'uTang', 'uTeks', 'uA', 'uB'].forEach((n) => {
      u[n] = g.getUniformLocation(p, n);
    });
    return (G.prog[t.id] = { p, u });
  }
  unggah(nama, isi, w, h) {
    const g = this.G.g,
      T = this.G.tex;
    if (!T[nama]) T[nama] = g.createTexture();
    g.bindTexture(g.TEXTURE_2D, T[nama]);
    if (w) g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, isi);
    else g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, isi);
    [
      [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE],
      [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE],
      [g.TEXTURE_MIN_FILTER, g.LINEAR],
      [g.TEXTURE_MAG_FILTER, g.LINEAR]
    ].forEach((a) => g.texParameteri(g.TEXTURE_2D, a[0], a[1]));
  }
  // gambar latar, diunduh sekali untuk tiap tema
  bahan(t) {
    this.berkas = this.berkas || {};
    if (this.berkas[t.id]) return this.berkas[t.id];
    return (this.berkas[t.id] = Promise.all(
      t.gambar.map((a) =>
        fetch(a)
          .then((x) => x.blob())
          .then((b) => createImageBitmap(b))
      )
    ).catch((e) => {
      console.warn(e);
      delete this.berkas[t.id];
      return [];
    }));
  }
  pasangGambar(t) {
    const G = this.G;
    G.ada = G.ada || {};
    if (G.ada[t.id]) return;
    G.ada[t.id] = 1;
    this.bahan(t).then((m) => {
      if (!this.hidup || this.G !== G) return;
      if (!m.length) {
        G.ada[t.id] = 0;
        return;
      }
      m.forEach((b, i) => this.unggah(t.id + i, b));
      const kini = performance.now();
      if (this.puncak !== undefined && this.temaKini === t && kini - this.puncak < 5000 && !this.mq.matches) this.puncak = kini;
      this.sinkron();
    });
  }
  // huruf web bisa datang terlambat: coba lagi sampai 5 detik
  async tungguHuruf(s) {
    const nm = s.huruf.split(',')[0];
    if (!document.fonts || !document.fonts.load) return false;
    for (let i = 0; i < 20 && this.hidup; i++) {
      try {
        const h = await Promise.all([document.fonts.load(`${s.tebal} 100px ${nm}`), document.fonts.load(`${s.tebalKecil} 60px ${nm}`)]);
        if (h.every((x) => x.length)) return true;
      } catch (e) {
        return false;
      }
      await new Promise((r) => setTimeout(r, 250));
    }
    return false;
  }

  // ---------- siklus ----------
  componentDidMount() {
    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.hidup = true;
    this.mulai0 = performance.now();
    this.cap = {};
    this.peta = {};
    this.lambat = 0;
    this.mutu = acara.kehalusan;
    this.lukis = this.kanvas;
    this.G = this.siapkanGL(this.lukis);
    this.hilang = (e) => {
      e.preventDefault();
      cancelAnimationFrame(this.rafId);
      this.G = null;
      this.forceUpdate();
    };
    this.pulih = () => {
      this.G = this.siapkanGL(this.lukis);
      this.teksKini = null;
      this.jumlah = null;
      this.sinkron();
      this.forceUpdate();
    };
    this.lukis.addEventListener('webglcontextlost', this.hilang);
    this.lukis.addEventListener('webglcontextrestored', this.pulih);
    if (!this.G) this.forceUpdate();
    this.sinkron();
  }
  componentDidUpdate() {
    this.sinkron();
  }
  componentWillUnmount() {
    this.hidup = false;
    cancelAnimationFrame(this.rafId);
    clearTimeout(this.jamStatus);
    clearTimeout(this.jamSiap);
    this.lepasGL();
  }
  lepasGL() {
    if (!this.G) return;
    const x = this.G.g.getExtension('WEBGL_lose_context');
    this.lukis.removeEventListener('webglcontextlost', this.hilang);
    this.G = null;
    if (x) x.loseContext();
  }
  huruf(t) {
    this.hurufSiap = this.hurufSiap || {};
    if (this.hurufSiap[t.id]) return;
    this.hurufSiap[t.id] = 1;
    this.tungguHuruf(t).then((ada) => {
      if (ada && this.hidup) {
        Object.keys(this.peta)
          .filter((k) => k.startsWith(t.id + '|'))
          .forEach((k) => delete this.peta[k]);
        this.teksKini = null;
        this.sinkron();
      }
    });
  }
  petaTeks(kunci, buat) {
    return this.peta[kunci] || (this.peta[kunci] = buat());
  }
  sinkron() {
    if (!this.hidup || !this.G) return;
    const k = this.keadaan(),
      kini = performance.now(),
      s = k.tema;
    // layar LED yang baru tersambung langsung menampilkan hasil akhir tahap ini, tanpa memutar ulang
    const awal = !this.sudahSinkron;
    this.sudahSinkron = true;
    const langsung = this.mq.matches || (awal && !!this.props.langsung);
    const akhir = k.fase === 'puncak' || k.fase === 'foto';
    this.huruf(k.tema);
    this.pasangGambar(k.tema);
    if (this.temaKini !== k.tema) {
      if (this.temaKini) {
        this.puncak = undefined;
        this.faseKini = null;
      }
      this.temaKini = k.tema;
    }
    if (this.jumlah !== k.tempat.length) {
      this.jumlah = k.tempat.length;
      this.pos = posisi(this.jumlah);
      this.cap = {};
      this.unggah('tangan', this.petaTangan(this.pos), 960, 540);
    }
    k.tempat.forEach((t, i) => {
      if (t.status === 'cap' && this.cap[i] === undefined) {
        this.cap[i] = langsung || akhir ? kini - 6000 - i * 300 : kini;
      }
      if (t.status !== 'cap') delete this.cap[i];
    });
    if (akhir && this.puncak === undefined) this.puncak = langsung ? kini - 9000 : kini;
    if (!akhir) this.puncak = undefined;
    if (this.faseKini !== k.fase) {
      this.faseKini = k.fase;
      this.faseMulai = langsung ? kini - 1e5 : kini;
    }
    const tk = akhir ? k.tema.id + '|j|' + k.acara : k.fase === 'hitung' ? k.tema.id + '|' + k.hitung : 'kosong';
    if (tk !== this.teksKini) {
      this.teksKini = tk;
      this.unggah(
        'teks',
        this.petaTeks(tk, () => (akhir ? this.petaJudul(k.acara, s) : k.fase === 'hitung' ? this.petaAngka(k.hitung, s) : petaJarak(() => {}))),
        960,
        540
      );
    }
    // bahan puncak disiapkan selagi menahan, supaya aba-aba terakhir langsung dijawab
    // satu pekerjaan tiap ketukan jam, supaya dua jendela yang berbagi satu prosesor tidak tersendat
    clearTimeout(this.jamSiap);
    if (k.fase === 'tahan') {
      const kerja = [
        [k.tema.id + '|j|' + k.acara, () => this.petaJudul(k.acara, s)],
        ...Array.from({ length: acara.hitungMulai }, (_, i) => i + 1).map((n) => [k.tema.id + '|' + n, () => this.petaAngka(n, s)])
      ];
      const jalan = () => {
        if (!this.hidup) return;
        const j = kerja.findIndex((x) => !this.peta[x[0]]);
        if (j < 0) return;
        this.petaTeks(kerja[j][0], kerja[j][1]);
        kerja.splice(j, 1);
        if (kerja.length) this.jamSiap = setTimeout(jalan, 120);
      };
      this.jamSiap = setTimeout(jalan, 900);
    }
    clearTimeout(this.jamStatus);
    if (k.tema.statusTangan && k.fase !== 'siaga') {
      const baru = Object.keys(this.cap).some((i) => kini - this.cap[i] < 1900);
      if (baru)
        this.jamStatus = setTimeout(() => {
          if (this.hidup) this.forceUpdate();
        }, 500);
    }
    this.k = k;
    cancelAnimationFrame(this.rafId);
    this.gambar(kini);
  }
  gambar(kini) {
    if (!this.hidup || !this.G) return;
    const G = this.G,
      g = G.g,
      k = this.k,
      tenang = this.mq.matches;
    // pratinjau hemat dan layar siaga cukup 30 bingkai per detik
    if ((k.fase === 'siaga' || this.props.hemat) && this.terakhir && kini - this.terakhir < 30) {
      this.rafId = requestAnimationFrame((t) => this.gambar(t));
      return;
    }
    if (this.terakhir) {
      const d = kini - this.terakhir;
      if (this.props.hemat) this.lambat = 0;
      else if (d > 26 && d < 90 && k.fase !== 'siaga') {
        if (++this.lambat > 40 && this.mutu > 0.5) {
          this.mutu -= 0.1;
          this.lambat = 0;
        }
      } else if (this.lambat > 0) this.lambat -= 0.5;
    }
    this.terakhir = kini;
    const S = this.props.hemat ? 0.4 : this.mutu,
      w = Math.round(1920 * S),
      h = Math.round(1080 * S);
    if (this.lukis.width !== w || this.lukis.height !== h) {
      this.lukis.width = w;
      this.lukis.height = h;
    }
    const pr = this.program(k.tema),
      u = pr.u,
      f = k.fase,
      masuk = Math.min(1, Math.max(0, (kini - this.faseMulai) / LAMA_MASUK)),
      H = new Float32Array(32),
      Z = new Float32Array(16);
    k.tempat.forEach((t, i) => {
      const p = this.pos[i],
        a = this.cap[i];
      if (!p) return;
      const w0 = a === undefined ? (t.status === 'absen' ? -2 : -1) : Math.max(0, kini - a) / 1000;
      H.set([p.x, p.y, w0 < 0 ? 0 : 1 - Math.pow(1 - Math.min(1, w0 / LAMA_TANGAN), 2.4), w0], i * 4);
      Z.set([p.skala, p.cermin ? -1 : 1], i * 2);
    });
    g.viewport(0, 0, w, h);
    g.useProgram(pr.p);
    g.uniform2f(u.uR, w, h);
    g.uniform1f(u.uT, tenang ? 21.3 : (kini - this.mulai0) / 1000);
    g.uniform1f(u.uN, k.tempat.length);
    g.uniform1f(u.uJ, this.pos[0] ? this.pos[0].jarak : 340);
    g.uniform4fv(u.uH, H);
    g.uniform2fv(u.uS, Z);
    g.uniform1f(u.uSiaga, f === 'siaga' ? masuk : f === 'tempel' ? Math.max(0, 1 - masuk * 1.4) : 0);
    g.uniform1f(u.uBuka, f === 'siaga' ? 0 : f === 'tempel' ? masuk : 1);
    g.uniform1f(u.uHold, f === 'tahan' && !tenang ? masuk : 0);
    g.uniform1f(u.uAngka, f === 'hitung' ? 1 : 0);
    g.uniform1f(u.uP, this.puncak === undefined ? -1 : Math.max(0, (kini - this.puncak) / 1000) * KECEPATAN_PUNCAK);
    g.uniform1f(u.uF, f === 'foto' ? masuk : 0);
    const tx = [
      ['uTang', 'tangan'],
      ['uTeks', 'teks'],
      ['uA', k.tema.id + '0'],
      ['uB', k.tema.id + '1']
    ];
    if (!G.tex.hitam) this.unggah('hitam', new Uint8Array([6, 8, 12, 255]), 1, 1);
    tx.forEach((x, i) => {
      g.activeTexture(g.TEXTURE0 + i);
      g.bindTexture(g.TEXTURE_2D, G.tex[x[1]] || G.tex.hitam);
      g.uniform1i(u[x[0]], i);
    });
    g.activeTexture(g.TEXTURE0);
    g.drawArrays(g.TRIANGLES, 0, 3);
    if (tenang && masuk >= 1 && !Object.values(this.cap).some((a) => kini - a < 2500)) return;
    this.rafId = requestAnimationFrame((t) => this.gambar(t));
  }
  renderVals() {
    const k = this.keadaan(),
      s = k.tema,
      pos = posisi(k.tempat.length),
      f = k.fase,
      kini = performance.now(),
      menempel = f === 'tempel' || f === 'tahan';
    return {
      pasangKanvas:
        this.pasang ||
        (this.pasang = (el) => {
          if (el) this.kanvas = el;
        }),
      huruf: s.huruf,
      tebal: s.tebal,
      tebalKecil: s.tebalKecil,
      rata: s.rata,
      rapat: s.rapat,
      warnaTeks: s.teks,
      bayang: s.bayang,
      alas: s.alas,
      latarNama: s.papan,
      besarSiaga: s.besarPembuka + 'cqw',
      besarAjakan: s.besarAjakan + 'cqw',
      atasSiaga: s.atas + 'cqw',
      siaga: f === 'siaga',
      ajakan: menempel,
      tampilNama: menempel || f === 'foto',
      pembuka: acara.pembuka,
      judulAjakan: f === 'tahan' ? acara.siap : s.ajakan || acara.ajakan,
      acara: k.acara,
      cadangan: !!this.hidup && !this.G && (f === 'hitung' || f === 'puncak' || f === 'foto'),
      judulCadangan: f === 'hitung' ? k.hitung : k.acara,
      bisaSentuh: f === 'tempel',
      tirai: k.gelap ? 1 : 0,
      uraian: 'Layar peresmian tema ' + s.nama + ', tahap ' + f,
      tempat: k.tempat.map((t, i) => {
        const umur = t.status !== 'cap' ? -1 : this.cap && this.cap[i] !== undefined ? (kini - this.cap[i]) / 1000 : 0;
        return {
          nama: t.nama,
          kiri: (pos[i].x / 19.2).toFixed(2) + '%',
          atas: ((pos[i].y - (s.jarakNama || 196) * pos[i].skala) / 10.8).toFixed(2) + '%',
          lebar: (Math.min(pos[i].jarak - 16, 300) / 19.2).toFixed(2) + 'cqw',
          redup: t.status === 'absen' ? 0 : 1,
          adaStatus: !!s.statusTangan && menempel && t.status !== 'absen',
          status: umur < 0 ? 'Menunggu' : umur < 1.8 ? 'Memindai' : 'Diterima',
          warnaStatus: umur < 0 ? '#9fc6d6' : umur < 1.8 ? '#ffc46b' : '#7dffb4',
          ajak: 'Tempel tangan ' + t.nama,
          sentuh: (e) => {
            e.preventDefault();
            this.props.onSentuh(i);
          }
        };
      })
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
          background: v.alas,
          color: v.warnaTeks,
          fontFamily: v.huruf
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
              style={{
                position: 'absolute',
                left: '6cqw',
                right: '6cqw',
                top: v.atasSiaga,
                display: 'flex',
                flexDirection: 'column',
                gap: '1.4cqw',
                textAlign: v.rata,
                textShadow: `0 0 2cqw ${v.bayang}`
              }}
            >
              <div style={{ fontSize: v.besarSiaga, lineHeight: 0.95, fontWeight: v.tebal, letterSpacing: v.rapat }}>{v.pembuka}</div>
              <div style={{ fontSize: '3.1cqw', lineHeight: 1.12, fontWeight: v.tebalKecil, textWrap: 'balance' }}>{v.acara}</div>
            </div>
          </>
        )}
        {v.ajakan && (
          <>
            <div
              style={{
                position: 'absolute',
                left: '6cqw',
                right: '6cqw',
                top: '4.4cqw',
                display: 'flex',
                flexDirection: 'column',
                gap: '1cqw',
                textAlign: v.rata,
                textShadow: `0 0 1.6cqw ${v.bayang}`
              }}
            >
              <div style={{ fontSize: v.besarAjakan, lineHeight: 1, fontWeight: v.tebal, letterSpacing: v.rapat }}>{v.judulAjakan}</div>
              <div style={{ fontSize: '2cqw', lineHeight: 1.2, fontWeight: v.tebalKecil }}>{v.acara}</div>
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
                    fontWeight: v.tebalKecil,
                    opacity: t.redup,
                    textWrap: 'balance',
                    textShadow: `0 0 0.6cqw ${v.bayang}`
                  }}
                >
                  <span style={{ display: 'inline-block', padding: '0.25cqw 0.8cqw', borderRadius: '0.5cqw', background: v.latarNama }}>
                    {t.nama}
                  </span>
                  {t.adaStatus && (
                    <>
                      <br />
                      <span style={{ fontSize: '1.15cqw', color: t.warnaStatus }}>{t.status}</span>
                    </>
                  )}
                </div>
              </React.Fragment>
            ))}
          </>
        )}
        {v.cadangan && (
          <>
            <div
              style={{
                position: 'absolute',
                left: '6cqw',
                right: '6cqw',
                top: '7cqw',
                fontSize: '7cqw',
                lineHeight: 1,
                fontWeight: v.tebal,
                textAlign: v.rata
              }}
            >
              {v.judulCadangan}
            </div>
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
                    top: '62%',
                    width: t.lebar,
                    height: '36%',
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
