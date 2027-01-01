// PROTOTYPE - NOT FOR PRODUCTION
// Light given back: once Kiru is grown and needs no more, the light goes to Pohon Tua. Four roots drink it, each gives a little
// for good, and every gift makes the next one dearer, whichever root it goes to.
'use strict';
const AKAR_ = {
  bilah: { i: 'kuat', n: 'Akar Bilah', s: 'Serangan', v: n => `+${+(n * tune.saji_kuat * 100).toFixed(1)}% serangan`, d: 'Akar yang paling keras. Bilahmu ikut belajar darinya.' },
  kulit: { i: 'vital', n: 'Akar Kulit', s: 'Darah', v: n => `+${+(n * tune.saji_kulit * 100).toFixed(1)}% darah`, d: 'Kulit kayu tumbuh di atas luka, bukan di sekitarnya.' },
  embun: { i: 'jiwa', n: 'Akar Embun', s: 'MP', v: n => `+${n * tune.saji_embun} MP`, d: 'Akar yang minum paling pelan, dan menyimpan paling lama.' },
  taring: { i: 'ikat', n: 'Akar Tunas', s: 'Kiru', v: n => `+${+(n * tune.saji_taring * 100).toFixed(1)}% gigitan Kiru`, d: 'Tunas dari akar yang sama. Kalau yang satu kuat, yang lain merasakannya.' },
};
const sajiN = k => state.saji && state.saji[k] || 0, sajiSemua = () => Object.keys(AKAR_).reduce((a, k) => a + sajiN(k), 0), sajiHarga = () => Math.round(tune.saji_awal * Math.pow(tune.saji_naik, sajiSemua()) / 5) * 5, bisaSaji = () => !!state.f.kiru && stage() === 2 && state.w;
const saji = (() => {
  let kata = '', baru = '';
  function page() {
    const c = sajiHarga(), ada = state.sari >= c; return (kata ? `<p class="ok rs" role="status">${kata}</p>` : '') + berkas('saji', Object.entries(AKAR_).map(([k, a]) => { const n = sajiN(k), penuh = n >= tune.saji_maks; return { id: k, i: a.i, n: a.n, t: penuh ? beres() : n ? `+${n}` : '', c: k === baru ? 'siap' : '', h: `${judulB(a.i, a.n, `${a.s}, tingkat ${n} dari ${tune.saji_maks}`)}<p>${a.d}</p><p class="ok">${n ? `Sekarang ${a.v(n)}.` : 'Belum pernah diberi cahaya.'}${penuh ? '' : ` Berikutnya ${a.v(n + 1)}.`}</p>${penuh ? '<p class="dim">Akar ini sudah penuh.</p>' : `<button class="go" data-saji="${k}" ${ada ? '' : 'disabled'}>Persembahkan ${c} sari</button><p class="dim">${ada ? 'Bonusnya tetap selamanya. Setiap persembahan membuat yang berikutnya lebih mahal.' : `Kurang ${c - state.sari} sari. Sari didapat dari monster, bos, dan peti.`}</p>`}` }; }));
  }
  function act(d) {
    if (!d.saji) return 0; const k = d.saji, c = sajiHarga(); if (state.sari < c || sajiN(k) >= tune.saji_maks) return 1; const h = maxHp();
    state.sari -= c; (state.saji ||= {})[k] = sajiN(k) + 1; H.hp += Math.max(0, maxHp() - h); baru = k; const n = sajiSemua(); kata = n % 10 ? `${AKAR_[k].n} menyala lebih terang.` : 'Seluruh pohon menyala sampai ke pucuk. Kampung melihatnya dari jauh.'; sfx('fuse'); burst(8.6, 2.2, -.4, 40, '#9ff6ff', 3.4, { l: 1.2, g: -.6 }); save(); return 1;
  }
  function datang() { // the first time he explains it himself
    const buka = () => { kata = baru = ''; kedai.open('saji'); }; if (state.f.saji) return buka();
    talk([[TREE_, 'Tunasku sudah besar. Ia tidak lapar lagi, tapi kantongmu masih bersinar.'], [TREE_, 'Akarku memegang tanah ini sejak sebelum ada kampung. Mereka haus, Penjaga. Beri mereka sisanya.', 1], [HERO_, 'Apa balasannya?'], [TREE_, 'Yang diminum akar tidak hilang. Ia hanya pindah tempat. Sebagian ke tanganmu.', 3]], () => { state.f.saji = 1; save(); buka(); });
  }
  const titik = o => { if (state.area === 'padang' && bisaSaji() && !SERBU && !state.bossOn) o.push([10.9, .7, 1.3, 'Persembahkan', datang]); };
  const kunang = dt => { if (state.area !== 'padang' || !state.saji || Math.abs(H.x - 8.6) > 12) return; if (vr() < dt * Math.min(6, sajiSemua() * .3)) FX.push({ x: 8.6 + (vr() - .5) * 5, y: .2, z: -.6 + (vr() - .3) * 2.4, vx: 0, vy: .7, vz: 0, t: 0, l: 3.2, g: 0, s: 4, c: lin('#9ff6ff') }); }; // the more it drank, the more light climbs its bark
  return { page, act, titik, kunang, datang };
})();
kedai.PAGE.saji = saji.page;
