// PROTOTYPE - NOT FOR PRODUCTION
// Light given back: once Kiru is grown and needs no more, the light goes to Pohon Tua. Four roots drink it, each gives a little
// for good, and every gift makes the next one dearer, whichever root it goes to.
'use strict';
const AKAR_ = {
  bilah: { i: 'kuat', n: 'Blade Root', s: 'Attack', v: n => `+${+(n * tune.saji_kuat * 100).toFixed(1)}% attack`, d: 'The hardest root of all. Your blade learns from it.' },
  kulit: { i: 'vital', n: 'Bark Root', s: 'Health', v: n => `+${+(n * tune.saji_kulit * 100).toFixed(1)}% health`, d: 'Bark grows over a wound, not around it.' },
  embun: { i: 'jiwa', n: 'Dew Root', s: 'MP', v: n => `+${n * tune.saji_embun} MP`, d: 'The root that drinks the slowest, and keeps the longest.' },
  taring: { i: 'ikat', n: 'Shoot Root', s: 'Kiru', v: n => `+${+(n * tune.saji_taring * 100).toFixed(1)}% Kiru bite`, d: 'A shoot from the same root. When one is strong, the other feels it.' },
};
const sajiN = k => state.saji && state.saji[k] || 0, sajiSemua = () => Object.keys(AKAR_).reduce((a, k) => a + sajiN(k), 0), sajiHarga = () => Math.round(tune.saji_awal * Math.pow(tune.saji_naik, sajiSemua()) / 5) * 5, bisaSaji = () => !!state.f.kiru && stage() === 2 && state.w;
const saji = (() => {
  let kata = '', baru = '';
  function page() {
    const c = sajiHarga(), ada = state.sari >= c; return (kata ? `<p class="ok rs" role="status">${kata}</p>` : '') + berkas('saji', Object.entries(AKAR_).map(([k, a]) => { const n = sajiN(k), penuh = n >= tune.saji_maks; return { id: k, i: a.i, n: a.n, t: penuh ? beres() : n ? `+${n}` : '', c: k === baru ? 'siap' : '', h: `${judulB(a.i, a.n, `${a.s}, level ${n} of ${tune.saji_maks}`)}<p>${a.d}</p><p class="ok">${n ? `Now ${a.v(n)}.` : 'Has never been given light.'}${penuh ? '' : ` Next ${a.v(n + 1)}.`}</p>${penuh ? '<p class="dim">This root is full.</p>' : `<button class="go" data-saji="${k}" ${ada ? '' : 'disabled'}>Offer ${c} essence</button><p class="dim">${ada ? 'The bonus lasts forever. Every offering makes the next one dearer.' : `${c - state.sari} essence short. Essence comes from monsters, bosses and chests.`}</p>`}` }; }));
  }
  function act(d) {
    if (!d.saji) return 0; const k = d.saji, c = sajiHarga(); if (state.sari < c || sajiN(k) >= tune.saji_maks) return 1; const h = maxHp();
    state.sari -= c; (state.saji ||= {})[k] = sajiN(k) + 1; H.hp += Math.max(0, maxHp() - h); baru = k; const n = sajiSemua(); kata = n % 10 ? `${AKAR_[k].n} glows brighter.` : 'The whole tree glows up to its crown. The village sees it from afar.'; sfx('fuse'); burst(8.6, 2.2, -.4, 40, '#9ff6ff', 3.4, { l: 1.2, g: -.6 }); save(); return 1;
  }
  function datang() { // the first time he explains it himself
    const buka = () => { kata = baru = ''; kedai.open('saji'); }; if (state.f.saji) return buka();
    talk([[TREE_, 'My shoot has grown. He is no longer hungry, but your pouch still glows.'], [TREE_, 'My roots held this land before there was a village. They are thirsty, Guardian. Give them what is left.', 1], [HERO_, 'And in return?'], [TREE_, 'What a root drinks is not gone. It only moves. Some of it into your hands.', 3]], () => { state.f.saji = 1; save(); buka(); });
  }
  const titik = o => { if (state.area === 'padang' && bisaSaji() && !SERBU && !state.bossOn) o.push([10.9, .7, 1.3, 'Offer', datang]); };
  const kunang = dt => { if (state.area !== 'padang' || !state.saji || Math.abs(H.x - 8.6) > 12) return; if (vr() < dt * Math.min(6, sajiSemua() * .3)) FX.push({ x: 8.6 + (vr() - .5) * 5, y: .2, z: -.6 + (vr() - .3) * 2.4, vx: 0, vy: .7, vz: 0, t: 0, l: 3.2, g: 0, s: 4, c: lin('#9ff6ff') }); }; // the more it drank, the more light climbs its bark
  return { page, act, titik, kunang, datang };
})();
kedai.PAGE.saji = saji.page;
