// Jendela LED: hanya menggambar layar acara. Semua keadaan dan tombol tetap di meja operator.
import React from 'react';
import { acara } from './acara.js';
import { cariTema } from './layar/tema/index.js';
import Layar from './layar/Layar.jsx';

const tanpaPenanda = (o) => {
  const { layarSaja, layarLed, ...sisa } = o;
  return JSON.stringify(sisa);
};
const alamatMeja = () => window.location.href.split(/[?#]/)[0];

export default class LayarLed extends React.Component {
  state = { k: null, kunci: 0, langsung: true, penuh: false };
  induk = !!window.opener;
  // bentuk pengaturan terakhir yang dipakai, untuk membandingkan tanpa terpengaruh urutan kunci
  ps = tanpaPenanda(acara);

  componentDidMount() {
    this.pasang = (nama, f, sasaran = window) => {
      sasaran.addEventListener(nama, f);
      this.lepasSemua.push(() => sasaran.removeEventListener(nama, f));
    };
    this.lepasSemua = [];
    if (!this.induk) return;
    this.pasang('message', (e) => this.terima(e));
    this.pasang('keydown', (e) => this.tombol(e, 'tekan'));
    this.pasang('keyup', (e) => this.tombol(e, 'lepas'));
    this.pasang('blur', () => this.kirim({ jenis: 'lepas', key: 'r', code: 'KeyR', shiftKey: false, repeat: false }));
    this.pasang('click', () => {
      if (!this.sedangPenuh()) this.penuhkan();
    });
    this.pasang('contextmenu', (e) => e.preventDefault());
    const hadir = () => this.hadir();
    this.pasang('fullscreenchange', hadir, document);
    this.pasang('visibilitychange', hadir, document);
    this.pasang('resize', hadir);
    this.jam = setInterval(hadir, 500);
    this.hadir();
    this.judul();
  }
  componentDidUpdate() {
    // sesudah pemasangan pertama tahap ini, bingkai berikutnya boleh bergerak seperti biasa
    if (this.state.k && this.state.langsung) this.setState({ langsung: false });
    this.judul();
  }
  componentWillUnmount() {
    clearInterval(this.jam);
    (this.lepasSemua || []).forEach((f) => f());
  }

  sedangPenuh() {
    return !!document.fullscreenElement || window.innerHeight >= window.screen.height;
  }
  penuhkan() {
    try {
      const p = document.documentElement.requestFullscreen();
      if (p && p.catch) p.catch(() => {});
    } catch (err) {
      /* layar penuh ditolak: jendela tetap tampil */
    }
  }
  judul() {
    document.title = this.sedangPenuh() ? 'Layar LED' : 'Layar LED. Klik layar ini supaya penuh';
  }
  kirim(isi) {
    try {
      if (window.opener) window.opener.postMessage({ resmikan: 1, ...isi }, '*');
    } catch (err) {
      /* meja operator sudah tertutup: gambar terakhir tetap tampil */
    }
  }
  hadir() {
    const penuh = this.sedangPenuh();
    if (penuh !== this.state.penuh) this.setState({ penuh });
    this.judul();
    this.kirim({ jenis: 'hadir', penuh, tampak: document.visibilityState === 'visible', keadaan: this.terakhir || null });
  }

  terima(e) {
    const m = e.data;
    if (!m || m.resmikan !== 1 || m.jenis !== 'keadaan' || e.source !== window.opener) return;
    const k = m.keadaan;
    if (!k || typeof k !== 'object' || !Array.isArray(k.orang) || typeof k.fase !== 'string' || typeof k.tema !== 'string') return;
    const baru = { tema: k.tema, fase: k.fase, hitung: k.hitung, jumlah: k.jumlah, acara: String(k.acara), gelap: !!k.gelap, orang: k.orang };
    const bentuk = JSON.stringify(baru);
    let kunci = this.state.kunci,
      ganti = false;
    if (m.pengaturan && typeof m.pengaturan === 'object') {
      const ps = tanpaPenanda(m.pengaturan);
      if (ps !== this.ps) {
        const { layarSaja, layarLed } = acara;
        Object.assign(acara, m.pengaturan, { layarSaja, layarLed });
        this.ps = ps;
        kunci++;
        ganti = true;
      }
    }
    if (bentuk === this.bentuk && !ganti) return;
    this.bentuk = bentuk;
    this.terakhir = baru;
    this.setState({ k: baru, kunci, langsung: this.state.langsung || ganti });
  }

  tombol(e, jenis) {
    if (e.ctrlKey || e.metaKey || e.altKey || /^F\d{1,2}$/.test(e.key)) return;
    if (e.key.toLowerCase() === 'l') {
      e.preventDefault();
      if (jenis === 'tekan' && !e.repeat) this.penuhkan();
      return;
    }
    e.preventDefault();
    this.kirim({ jenis, key: e.key, code: e.code, shiftKey: e.shiftKey, repeat: e.repeat });
  }

  render() {
    if (!this.induk) {
      return (
        <main
          style={{
            minHeight: '100vh',
            boxSizing: 'border-box',
            padding: '32px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'center',
            gap: '10px',
            background: '#121315',
            color: '#eceae6',
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: '18px',
            lineHeight: 1.4
          }}
        >
          <p style={{ margin: 0, fontWeight: 600 }}>Layar LED dibuka dari meja operator.</p>
          <p style={{ margin: 0, color: '#b5b2ac' }}>Buka meja operator, lalu tekan L.</p>
          <a href={alamatMeja()} style={{ color: '#ffd27a' }}>
            Buka meja operator
          </a>
        </main>
      );
    }
    const { k, kunci, langsung, penuh } = this.state;
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#000000',
          cursor: penuh ? 'none' : 'auto',
          userSelect: 'none'
        }}
      >
        {k && (
          <div style={{ width: 'min(100vw, 177.78vh)' }}>
            <Layar
              key={kunci}
              tema={cariTema(k.tema)}
              fase={k.fase}
              hitung={k.hitung}
              acara={k.acara}
              tempat={k.orang.slice(0, k.jumlah)}
              gelap={k.gelap}
              onSentuh={(i) => this.kirim({ jenis: 'sentuh', i })}
              langsung={langsung}
            />
          </div>
        )}
      </div>
    );
  }
}
