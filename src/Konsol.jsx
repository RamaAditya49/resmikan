// Meja operator: urutan acara, tombol pintas, nama, tema, dan suara.
import React from 'react';
import { acara } from './acara.js';
import { daftarTema, cariTema } from './layar/tema/index.js';
import LayarTema from './layar/LayarTema.jsx';
import CapTangan from './layar/CapTangan.jsx';

export default class Konsol extends React.Component {
  state = {
    tema: cariTema(acara.tema).id,
    fase: 'siaga',
    hitung: acara.hitungMulai,
    jumlah: acara.jumlahTangan,
    acara: acara.judul,
    gelap: false,
    penuh: acara.layarSaja,
    suara: acara.suara,
    menahan: false,
    pesan: 'Klik di mana saja, lalu tekan Spasi untuk mulai latihan.',
    orang: acara.nama.map((n) => ({ nama: n, status: 'kosong' }))
  };
  // salinan yang langsung berubah, supaya tombol yang ditekan bersamaan tidak saling menimpa
  get kini() {
    return this.terbaru || this.state;
  }
  atur(ubahan) {
    this.terbaru = { ...this.kini, ...ubahan };
    this.setState(ubahan);
  }
  componentDidMount() {
    this.klik = () => this.fokus();
    if (this.akar) this.akar.addEventListener('pointerup', this.klik);
  }
  componentWillUnmount() {
    clearTimeout(this.jam);
    if (this.akar) this.akar.removeEventListener('pointerup', this.klik);
    if (this.ac) this.ac.close();
  }
  // sesudah klik, kembalikan fokus ke konsol supaya shortcut selalu hidup
  fokus() {
    setTimeout(() => {
      const a = document.activeElement;
      if (this.akar && !(a && a.tagName === 'INPUT')) this.akar.focus({ preventScroll: true });
    }, 0);
  }
  aktif(s) {
    return s.orang.slice(0, s.jumlah);
  }
  sisa(s) {
    return this.aktif(s).filter((o) => o.status === 'kosong').length;
  }
  lengkap(s) {
    const a = this.aktif(s);
    return a.every((o) => o.status !== 'kosong') && a.some((o) => o.status === 'cap');
  }

  gantiTema(id) {
    const s = this.kini,
      d = daftarTema,
      baru = id || d[(d.findIndex((t) => t.id === s.tema) + 1) % d.length].id;
    if (baru === s.tema) return;
    if (s.fase === 'tahan' || s.fase === 'hitung') return this.atur({ pesan: 'Tema dikunci sampai peresmian selesai. Mundur dulu kalau mau ganti.' });
    this.atur({ tema: baru, pesan: '' });
  }
  maju() {
    const s = this.kini;
    if (s.fase === 'siaga') return this.atur({ fase: 'tempel', pesan: '' });
    if (s.fase === 'tempel') {
      const n = this.sisa(s);
      return this.atur({
        pesan:
          n === s.jumlah
            ? 'Belum ada tangan. Tekan angka saat tangan menyentuh layar.'
            : 'Masih menunggu ' + n + ' tangan. Enter untuk lanjut tanpa mereka.'
      });
    }
    if (s.fase === 'tahan') {
      this.bunyi('hitung');
      return this.atur({ fase: 'hitung', hitung: acara.hitungMulai, pesan: '' });
    }
    if (s.fase === 'hitung') {
      if (s.hitung > 1) {
        this.bunyi('hitung');
        return this.atur({ hitung: s.hitung - 1 });
      }
      return this.puncak();
    }
    if (s.fase === 'puncak') return this.atur({ fase: 'foto', pesan: '' });
    this.atur({ pesan: 'Acara selesai. Layar ini aman dibiarkan menyala. Tahan R untuk mengulang.' });
  }
  puncak() {
    this.bunyi('puncak');
    this.atur({ fase: 'puncak', pesan: '' });
  }
  paksa() {
    const s = this.kini;
    if (s.fase === 'tempel') {
      if (!this.aktif(s).some((o) => o.status === 'cap')) return this.atur({ pesan: 'Perlu minimal satu tangan sebelum lanjut.' });
      return this.atur({
        fase: 'tahan',
        pesan: '',
        orang: s.orang.map((o, i) => (i < s.jumlah && o.status === 'kosong' ? { ...o, status: 'absen' } : o))
      });
    }
    if (s.fase === 'tahan' || s.fase === 'hitung') return this.puncak();
    this.maju();
  }
  mundur() {
    const s = this.kini,
      ke = { tempel: 'siaga', tahan: 'tempel', hitung: 'tahan', puncak: 'tahan', foto: 'puncak' }[s.fase];
    if (!ke) return;
    if (s.fase === 'hitung' && s.hitung < acara.hitungMulai) return this.atur({ hitung: s.hitung + 1, pesan: '' });
    if (s.fase === 'tempel') return this.atur({ fase: ke, pesan: '', orang: s.orang.map((o) => ({ ...o, status: 'kosong' })) });
    this.atur({ fase: ke, pesan: s.fase === 'tahan' ? 'Tekan angka untuk melepas atau menempelkan tangan.' : '' });
  }
  ubah(i, status) {
    const s = this.kini;
    if (i >= s.jumlah) return;
    if (s.fase === 'siaga') return this.atur({ pesan: 'Tekan Spasi dulu untuk membuka tempat tangan.' });
    if (s.fase !== 'tempel' && s.fase !== 'tahan') return;
    const orang = s.orang.map((o, j) => (j === i ? { ...o, status } : o)),
      baru = { ...s, orang };
    if (status === 'cap') this.bunyi('cap', i);
    this.atur({ orang, fase: this.lengkap(baru) ? 'tahan' : 'tempel', pesan: '' });
  }
  tempel(i) {
    const o = this.kini.orang[i];
    this.ubah(i, o.status === 'cap' ? 'kosong' : 'cap');
  }
  absen(i) {
    const o = this.kini.orang[i];
    this.ubah(i, o.status === 'absen' ? 'kosong' : 'absen');
  }
  semua() {
    const s = this.kini;
    if (s.fase === 'siaga') return this.atur({ pesan: 'Tekan Spasi dulu untuk membuka tempat tangan.' });
    if (s.fase !== 'tempel') return;
    this.bunyi('cap', 0);
    this.atur({ fase: 'tahan', pesan: '', orang: s.orang.map((o, i) => (i < s.jumlah && o.status !== 'absen' ? { ...o, status: 'cap' } : o)) });
  }
  gantiJumlah(d) {
    const s = this.kini;
    if (s.fase !== 'siaga' && s.fase !== 'tempel') return this.atur({ pesan: 'Jumlah tangan hanya bisa diubah sebelum semua siap.' });
    this.atur({ jumlah: Math.max(1, Math.min(8, s.jumlah + d)), orang: s.orang.map((o) => ({ ...o, status: 'kosong' })), pesan: '' });
  }
  mulaiUlang() {
    if (this.jam) return;
    this.atur({ menahan: true });
    this.jam = setTimeout(() => {
      this.jam = null;
      this.atur({
        fase: 'siaga',
        hitung: acara.hitungMulai,
        gelap: false,
        menahan: false,
        pesan: 'Kembali ke awal.',
        orang: this.kini.orang.map((o) => ({ ...o, status: 'kosong' }))
      });
    }, 1000);
  }
  batalUlang() {
    if (!this.jam) return;
    clearTimeout(this.jam);
    this.jam = null;
    this.atur({ menahan: false });
  }

  tekan(e) {
    if (e.target.tagName === 'INPUT') {
      if (e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault();
        this.akar.focus();
      }
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toLowerCase(),
      tombol = e.target.closest && e.target.closest('button');
    if (tombol && (k === ' ' || k === 'enter')) {
      if (tombol.dataset.ulang && !e.repeat) {
        e.preventDefault();
        this.mulaiUlang();
      }
      return;
    }
    const angka = /^(Digit|Numpad)([1-8])$/.exec(e.code);
    const aksi = angka
      ? () => (e.shiftKey ? this.absen(angka[2] - 1) : this.tempel(angka[2] - 1))
      : {
          ' ': () => this.maju(),
          pagedown: () => this.maju(),
          arrowright: () => this.maju(),
          enter: () => this.paksa(),
          backspace: () => this.mundur(),
          pageup: () => this.mundur(),
          arrowleft: () => this.mundur(),
          a: () => this.semua(),
          b: () => this.atur({ gelap: !this.kini.gelap }),
          '.': () => this.atur({ gelap: !this.kini.gelap }),
          m: () => this.atur({ suara: !this.kini.suara }),
          t: () => this.gantiTema(),
          h: () => this.atur({ penuh: !this.kini.penuh }),
          escape: () => this.atur({ penuh: false }),
          r: () => this.mulaiUlang()
        }[k];
    if (!aksi) return;
    e.preventDefault();
    if (!e.repeat) aksi();
  }
  lepas(e) {
    if (e.key.toLowerCase() === 'r' || (e.target.dataset && e.target.dataset.ulang)) this.batalUlang();
  }

  // ---------- suara: gendang saat tangan menempel, gong saat puncak ----------
  bunyi(jenis, i) {
    if (!this.kini.suara) return;
    try {
      const A = window.AudioContext || window.webkitAudioContext;
      if (!A) return;
      const ac = this.ac || (this.ac = new A());
      if (ac.state === 'suspended') ac.resume();
      const t = ac.currentTime + 0.01;
      const nada = (f0, f1, dur, vol, gel, tunda, serang) => {
        const a = t + (tunda || 0),
          o = ac.createOscillator(),
          g = ac.createGain();
        o.type = gel || 'sine';
        o.frequency.setValueAtTime(f0, a);
        o.frequency.exponentialRampToValueAtTime(f1, a + dur * 0.5);
        g.gain.setValueAtTime(0.0001, a);
        g.gain.exponentialRampToValueAtTime(vol, a + (serang || 0.012));
        g.gain.exponentialRampToValueAtTime(0.0001, a + dur);
        o.connect(g).connect(ac.destination);
        o.start(a);
        o.stop(a + dur + 0.05);
      };
      const desis = (dur, vol, f) => {
        const n = ac.createBuffer(1, ac.sampleRate * dur, ac.sampleRate),
          d = n.getChannelData(0);
        for (let j = 0; j < d.length; j++) d[j] = Math.random() * 2 - 1;
        const s = ac.createBufferSource(),
          b = ac.createBiquadFilter(),
          g = ac.createGain();
        s.buffer = n;
        b.type = 'bandpass';
        b.frequency.value = f;
        b.Q.value = 0.6;
        g.gain.setValueAtTime(vol, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        s.connect(b).connect(g).connect(ac.destination);
        s.start(t);
      };
      const T = cariTema(this.kini.tema),
        N = T.nada,
        v = T.gelombang === 'square' ? 0.05 : 0.2;
      if (N && jenis === 'cap') {
        nada(N[i], N[i], 1.5, v, T.gelombang);
        nada(N[i] * 2, N[i] * 2, 0.8, v * 0.35, 'sine', 0.06);
        if (T.id === 'komando') nada(1760, 1760, 0.12, 0.05, 'square', 1.75);
        if (T.id === 'laut') desis(1.6, 0.12, 700);
      }
      if (N && jenis === 'puncak') {
        [0, 2, 4, 5, 7].forEach((j, q) => nada(N[j], N[j], 5 - q * 0.4, v * 0.7, T.gelombang, q * 0.07, 0.05));
        nada(N[0] / 4, N[0] / 4, 5, 0.4);
        desis(2.6, 0.2, T.id === 'laut' ? 600 : 1500);
      }
      if (N && jenis !== 'hitung') return;
      if (jenis === 'cap') {
        nada(150 + i * 12, 58, 0.5, 0.5);
        desis(0.9, 0.1, 2600);
      }
      if (jenis === 'hitung') {
        nada(110, 46, 0.7, 0.6);
        desis(0.4, 0.06, 1800);
      }
      if (jenis === 'puncak') {
        [
          [98, 0.5, 6],
          [147.5, 0.22, 5],
          [203, 0.2, 4.4],
          [291, 0.12, 3.4],
          [408, 0.06, 2.4]
        ].forEach((n) => nada(n[0] * 1.015, n[0], n[2], n[1]));
        desis(2.4, 0.14, 1400);
      }
    } catch (err) {
      /* tanpa suara pun acara tetap jalan */
    }
  }

  renderVals() {
    const s = this.kini,
      sisa = this.sisa(s),
      tema = cariTema(this.kini.tema),
      tombol = tema.tombol,
      kunci = s.fase === 'tahan' || s.fase === 'hitung';
    const urut = [
      ['siaga', 'Siaga'],
      ['tempel', 'Tempel tangan'],
      ['tahan', 'Tahan, tunggu MC'],
      ['hitung', 'Hitung ' + Array.from({ length: acara.hitungMulai }, (_, i) => acara.hitungMulai - i).join(', ')],
      ['puncak', 'Puncak'],
      ['foto', 'Foto']
    ];
    const ke = urut.findIndex((u) => u[0] === s.fase);
    const teks = {
      siaga: ['Siaga', 'Layar menunggu tanpa batas waktu. MC boleh bicara selama apa pun.', 'Buka tempat tangan'],
      tempel: ['Tempel tangan', 'Tekan angka tepat saat tangan menyentuh layar. Urutannya bebas.', 'Menunggu ' + sisa + ' tangan'],
      tahan: ['Tahan', 'Semua siap. Layar berdenyut sampai MC memberi aba-aba.', 'Mulai hitungan'],
      hitung: ['Hitung ' + s.hitung, 'Satu tekan untuk satu angka. Ikuti suara MC.', s.hitung > 1 ? 'Angka ' + (s.hitung - 1) : 'Resmikan'],
      puncak: ['Puncak', tema.kalimatPuncak, 'Mode foto'],
      foto: ['Foto', 'Layar diredupkan supaya wajah tidak jadi siluet.', 'Selesai']
    }[s.fase];
    const tunggu = s.fase === 'tempel' || s.fase === 'foto';
    return {
      pasangAkar:
        this.pa ||
        (this.pa = (el) => {
          this.akar = el;
        }),
      tekan: (e) => this.tekan(e),
      lepas: (e) => this.lepas(e),
      maju: () => this.maju(),
      mundur: () => this.mundur(),
      paksa: () => this.paksa(),
      semua: () => this.semua(),
      kurang: () => this.gantiJumlah(-1),
      tambah: () => this.gantiJumlah(1),
      jumlahTeks: s.jumlah + ' orang',
      gelapkan: () => this.atur({ gelap: !s.gelap }),
      bisukan: () => this.atur({ suara: !s.suara }),
      penuhkan: () => this.atur({ penuh: true }),
      mulaiUlang: () => this.mulaiUlang(),
      batalUlang: () => this.batalUlang(),
      menahan: s.menahan,
      sentuh: (i) => {
        if (this.kini.orang[i].status === 'kosong') this.ubah(i, 'cap');
      },
      gantiAcara: (e) => this.atur({ acara: e.target.value }),
      acara: s.acara,
      fase: s.fase,
      hitung: s.hitung,
      gelap: s.gelap,
      suara: s.suara,
      pesan: s.gelap ? 'Layar sedang digelapkan. Tekan B untuk menyalakan lagi.' : s.pesan,
      namaFase: teks[0],
      artiFase: teks[1],
      berikut: teks[2],
      latarTombol: tunggu ? '#2b2d31' : tombol[0],
      teksTombol: tunggu ? '#eceae6' : tombol[1],
      tempatLayar: this.aktif(s),
      tema,
      temaCap: s.tema === 'cap',
      temaLain: s.tema !== 'cap',
      namaTema: tema.nama,
      pilihan: daftarTema.map((t) => ({
        nama: t.nama,
        label: 'Tema ' + t.nama,
        terpilih: t.id === s.tema,
        kecil: `url('${t.kecil}')`,
        tepi: t.id === s.tema ? '#ffffff' : 'transparent',
        redup: t.id === s.tema ? 1 : kunci ? 0.35 : 0.8,
        pilih: () => this.gantiTema(t.id)
      })),
      langkah: urut.map((u, i) => ({
        nama: u[1],
        kini: i === ke ? 'step' : 'false',
        warna: i === ke ? '#ffffff' : '#a5a29c',
        tebal: i === ke ? 700 : 400,
        titik: i < ke ? '#85827d' : i === ke ? '#ffffff' : 'transparent',
        cincin: i === ke ? '#ffffff' : '#85827d'
      })),
      kartu: this.aktif(s).map((o, i) => ({
        no: i + 1,
        nama: o.nama,
        sudah: o.status === 'cap',
        keadaan: { kosong: 'Belum', cap: 'Menempel', absen: 'Absen' }[o.status],
        latar: o.status === 'cap' ? tombol[0] : 'transparent',
        teks: o.status === 'cap' ? tombol[1] : o.status === 'absen' ? '#a5a29c' : '#eceae6',
        tepi: o.status === 'cap' ? tombol[0] : '#3a3d42',
        ajak: 'Tangan ' + (i + 1) + ', ' + o.nama,
        labelNama: 'Nama untuk tangan ' + (i + 1),
        teksAbsen: o.status === 'absen' ? 'Batalkan absen' : 'Absen (Shift + ' + (i + 1) + ')',
        tempel: () => this.tempel(i),
        absen: () => this.absen(i),
        ganti: (e) => {
          const v = e.target.value;
          this.atur({ orang: this.kini.orang.map((q, j) => (j === i ? { ...q, nama: v } : q)) });
        }
      })),
      labelGelap: s.gelap ? 'Nyalakan layar' : 'Gelapkan layar',
      latarGelap: s.gelap ? '#ffd27a' : 'transparent',
      teksGelap: s.gelap ? '#1a1408' : '#eceae6',
      tepiGelap: s.gelap ? '#ffd27a' : '#3a3d42',
      labelSuara: s.suara ? 'Suara menyala' : 'Suara mati',
      posisiLayar: s.penuh ? 'fixed' : 'relative',
      lapisLayar: s.penuh ? 50 : 0,
      lebarLayar: s.penuh ? 'min(100vw, 177.78vh)' : '100%',
      kursorLayar: s.penuh ? 'none' : 'auto'
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <main
        ref={v.pasangAkar}
        tabIndex={0}
        onKeyDown={v.tekan}
        onKeyUp={v.lepas}
        style={{
          minHeight: '100vh',
          boxSizing: 'border-box',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          background: '#121315',
          color: '#eceae6',
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: '15px',
          lineHeight: 1.4
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'stretch' }}>
          <div style={{ flex: '999 1 620px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div
              style={{
                position: v.posisiLayar,
                inset: 0,
                zIndex: v.lapisLayar,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#000000',
                cursor: v.kursorLayar
              }}
            >
              <div style={{ width: v.lebarLayar }}>
                {v.temaCap && (
                  <CapTangan fase={v.fase} hitung={v.hitung} acara={v.acara} tempat={v.tempatLayar} gelap={v.gelap} onSentuh={v.sentuh} />
                )}
                {v.temaLain && (
                  <LayarTema
                    tema={v.tema}
                    fase={v.fase}
                    hitung={v.hitung}
                    acara={v.acara}
                    tempat={v.tempatLayar}
                    gelap={v.gelap}
                    onSentuh={v.sentuh}
                  />
                )}
              </div>
            </div>
          </div>
          <section
            aria-label="Langkah acara"
            style={{ flex: '1 1 340px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '18px', justifyContent: 'space-between' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <h1
                style={{
                  margin: 0,
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: '44px',
                  lineHeight: 1,
                  fontWeight: 800,
                  letterSpacing: '-0.02em'
                }}
              >
                {v.namaFase}
              </h1>
              <p style={{ margin: 0, color: '#b5b2ac', textWrap: 'pretty' }}>{v.artiFase}</p>
            </div>
            <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column' }}>
              {v.langkah.map((l, i) => (
                <React.Fragment key={i}>
                  <li
                    aria-current={l.kini}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '7px 0',
                      borderTop: '1px solid #2b2d31',
                      color: l.warna,
                      fontWeight: l.tebal
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{ width: '10px', height: '10px', borderRadius: '50%', background: l.titik, boxShadow: `inset 0 0 0 1.5px ${l.cincin}` }}
                    ></span>
                    <span>{l.nama}</span>
                  </li>
                </React.Fragment>
              ))}
            </ol>
            <div role="group" aria-label="Tema layar" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <span style={{ fontWeight: 600 }}>Tema: {v.namaTema}</span>
                <kbd style={{ font: 'inherit', fontSize: '13px', color: '#b5b2ac' }}>T</kbd>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', gap: '6px' }}>
                {v.pilihan.map((p, i) => (
                  <React.Fragment key={i}>
                    <button
                      type="button"
                      onClick={p.pilih}
                      aria-pressed={p.terpilih}
                      aria-label={p.label}
                      title={p.nama}
                      style={{
                        height: '46px',
                        padding: 0,
                        border: `2px solid ${p.tepi}`,
                        borderRadius: '8px',
                        backgroundImage: p.kecil,
                        backgroundSize: 'cover',
                        backgroundPosition: '50%',
                        opacity: p.redup,
                        cursor: 'pointer'
                      }}
                    ></button>
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                type="button"
                onClick={v.maju}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  minHeight: '92px',
                  padding: '14px 20px',
                  border: 0,
                  borderRadius: '10px',
                  background: v.latarTombol,
                  color: v.teksTombol,
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: '27px',
                  lineHeight: 1.05,
                  fontWeight: 700,
                  textAlign: 'left',
                  cursor: 'pointer'
                }}
              >
                <span>{v.berikut}</span>
                <kbd
                  style={{
                    flex: 'none',
                    padding: '8px 14px',
                    borderRadius: '7px',
                    border: '1.5px solid currentColor',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '16px',
                    fontWeight: 600
                  }}
                >
                  Spasi
                </kbd>
              </button>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px' }}>
                <button
                  type="button"
                  onClick={v.mundur}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    minHeight: '48px',
                    padding: '8px 12px',
                    border: '1px solid #3a3d42',
                    borderRadius: '8px',
                    background: 'transparent',
                    color: '#eceae6',
                    font: 'inherit',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  <span>Mundur</span>
                  <kbd style={{ font: 'inherit', fontSize: '13px', color: '#b5b2ac' }}>Backspace</kbd>
                </button>
                <button
                  type="button"
                  onClick={v.paksa}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    minHeight: '48px',
                    padding: '8px 12px',
                    border: '1px solid #3a3d42',
                    borderRadius: '8px',
                    background: 'transparent',
                    color: '#eceae6',
                    font: 'inherit',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  <span>Lompati</span>
                  <kbd style={{ font: 'inherit', fontSize: '13px', color: '#b5b2ac' }}>Enter</kbd>
                </button>
              </div>
            </div>
          </section>
        </div>
        <p role="status" style={{ margin: 0, minHeight: '22px', fontSize: '16px', fontWeight: 600, color: '#ffd27a' }}>
          {v.pesan}
        </p>
        <section aria-label="Tempat tangan" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 20px' }}>
            <h2 style={{ margin: 0, fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '22px', lineHeight: 1.1, fontWeight: 700 }}>
              Tangan di layar, dari kiri
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                type="button"
                aria-label="Kurangi tempat tangan"
                onClick={v.kurang}
                style={{
                  width: '44px',
                  height: '44px',
                  border: '1px solid #3a3d42',
                  borderRadius: '8px',
                  background: 'transparent',
                  color: '#eceae6',
                  font: 'inherit',
                  fontSize: '20px',
                  cursor: 'pointer'
                }}
              >
                −
              </button>
              <span style={{ minWidth: '70px', textAlign: 'center', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{v.jumlahTeks}</span>
              <button
                type="button"
                aria-label="Tambah tempat tangan"
                onClick={v.tambah}
                style={{
                  width: '44px',
                  height: '44px',
                  border: '1px solid #3a3d42',
                  borderRadius: '8px',
                  background: 'transparent',
                  color: '#eceae6',
                  font: 'inherit',
                  fontSize: '20px',
                  cursor: 'pointer'
                }}
              >
                +
              </button>
            </div>
            <label style={{ flex: '1 1 320px', display: 'flex', alignItems: 'center', gap: '10px', color: '#b5b2ac' }}>
              <span style={{ flex: 'none' }}>Yang diresmikan</span>
              <input
                type="text"
                value={v.acara}
                onChange={v.gantiAcara}
                maxLength={60}
                style={{
                  flex: 1,
                  minWidth: 0,
                  height: '44px',
                  boxSizing: 'border-box',
                  padding: '0 12px',
                  border: '1px solid #3a3d42',
                  borderRadius: '8px',
                  background: '#1b1d20',
                  color: '#f4f1ec',
                  font: 'inherit',
                  fontWeight: 600
                }}
              />
            </label>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(158px, 100%), 1fr))', gap: '10px' }}>
            {v.kartu.map((t, i) => (
              <React.Fragment key={i}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '10px', borderRadius: '10px', background: '#1b1d20' }}>
                  <button
                    type="button"
                    onClick={t.tempel}
                    aria-pressed={t.sudah}
                    aria-label={t.ajak}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      minHeight: '60px',
                      padding: '8px 12px',
                      border: `1.5px solid ${t.tepi}`,
                      borderRadius: '8px',
                      background: t.latar,
                      color: t.teks,
                      font: 'inherit',
                      fontWeight: 600,
                      textAlign: 'left',
                      cursor: 'pointer'
                    }}
                  >
                    <kbd style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '32px', lineHeight: 1, fontWeight: 800 }}>{t.no}</kbd>
                    <span>{t.keadaan}</span>
                  </button>
                  <input
                    type="text"
                    aria-label={t.labelNama}
                    value={t.nama}
                    onChange={t.ganti}
                    maxLength={40}
                    style={{
                      width: '100%',
                      height: '44px',
                      boxSizing: 'border-box',
                      padding: '0 10px',
                      border: '1px solid transparent',
                      borderRadius: '6px',
                      background: '#26282c',
                      color: '#f4f1ec',
                      font: 'inherit'
                    }}
                  />
                  <button
                    type="button"
                    onClick={t.absen}
                    style={{
                      minHeight: '44px',
                      padding: '0 10px',
                      border: 0,
                      borderRadius: '6px',
                      background: 'transparent',
                      color: '#b5b2ac',
                      font: 'inherit',
                      fontSize: '14px',
                      textAlign: 'left',
                      cursor: 'pointer'
                    }}
                  >
                    {t.teksAbsen}
                  </button>
                </div>
              </React.Fragment>
            ))}
          </div>
        </section>
        <section
          aria-label="Tombol darurat dan tampilan"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(210px, 100%), 1fr))', gap: '10px' }}
        >
          <button
            type="button"
            onClick={v.semua}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              minHeight: '52px',
              padding: '8px 14px',
              border: '1px solid #3a3d42',
              borderRadius: '8px',
              background: 'transparent',
              color: '#eceae6',
              font: 'inherit',
              fontWeight: 600,
              textAlign: 'left',
              cursor: 'pointer'
            }}
          >
            <kbd style={{ font: 'inherit', fontWeight: 700, minWidth: '20px' }}>A</kbd>
            <span>Semua menempel</span>
          </button>
          <button
            type="button"
            onClick={v.gelapkan}
            aria-pressed={v.gelap}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              minHeight: '52px',
              padding: '8px 14px',
              border: `1px solid ${v.tepiGelap}`,
              borderRadius: '8px',
              background: v.latarGelap,
              color: v.teksGelap,
              font: 'inherit',
              fontWeight: 600,
              textAlign: 'left',
              cursor: 'pointer'
            }}
          >
            <kbd style={{ font: 'inherit', fontWeight: 700, minWidth: '20px' }}>B</kbd>
            <span>{v.labelGelap}</span>
          </button>
          <button
            type="button"
            onClick={v.bisukan}
            aria-pressed={v.suara}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              minHeight: '52px',
              padding: '8px 14px',
              border: '1px solid #3a3d42',
              borderRadius: '8px',
              background: 'transparent',
              color: '#eceae6',
              font: 'inherit',
              fontWeight: 600,
              textAlign: 'left',
              cursor: 'pointer'
            }}
          >
            <kbd style={{ font: 'inherit', fontWeight: 700, minWidth: '20px' }}>M</kbd>
            <span>{v.labelSuara}</span>
          </button>
          <button
            type="button"
            onClick={v.penuhkan}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              minHeight: '52px',
              padding: '8px 14px',
              border: '1px solid #3a3d42',
              borderRadius: '8px',
              background: 'transparent',
              color: '#eceae6',
              font: 'inherit',
              fontWeight: 600,
              textAlign: 'left',
              cursor: 'pointer'
            }}
          >
            <kbd style={{ font: 'inherit', fontWeight: 700, minWidth: '20px' }}>H</kbd>
            <span>Tampilkan layar saja</span>
          </button>
          <button
            type="button"
            data-ulang="ya"
            onPointerDown={v.mulaiUlang}
            onPointerUp={v.batalUlang}
            onPointerLeave={v.batalUlang}
            style={{
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              minHeight: '52px',
              padding: '8px 14px',
              border: '1px solid #3a3d42',
              borderRadius: '8px',
              background: 'transparent',
              color: '#eceae6',
              font: 'inherit',
              fontWeight: 600,
              textAlign: 'left',
              cursor: 'pointer',
              touchAction: 'none'
            }}
          >
            {v.menahan && (
              <>
                <span
                  aria-hidden="true"
                  style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '100%', background: '#4a4d53', animation: 'isi 1s linear' }}
                ></span>
              </>
            )}
            <kbd style={{ position: 'relative', font: 'inherit', fontWeight: 700, minWidth: '20px' }}>R</kbd>
            <span style={{ position: 'relative' }}>Tahan 1 detik: ulang</span>
          </button>
        </section>
      </main>
    );
  }
}
