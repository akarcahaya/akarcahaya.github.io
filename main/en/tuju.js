// PROTOTYPE - NOT FOR PRODUCTION
// Where he is going is the player's choice: a mark set on the map, an errand picked in the journal, a place on the country map, or
// the story itself. The arrow, the mark on the map and the feet that walk by themselves all follow what is chosen here.
// state.tuju: { k: 'titik', at, x, z, n } a mark | { k: 'misi', id } an errand | { k: 'tempat', at } a whole land | nothing: the story
'use strict';
const goalCerita = goal;
const tuju = (() => {
  const KETAT = () => UJI || LAT || ULANG || SERBU || BURU || ENDUS || JAMUAN || CEKAL || TUA || state.bossOn, ada = () => state && state.tuju || null; let G = null; // while something is happening the story says where to look; G: how the open map lies on the screen
  const W = (k, t) => { const w = whereIs(k), p = w && w[0] === state.area && PEOPLE.find(q => q.k === k); return !w ? null : [t, { at: w[0], x: p ? p.x : w[1], z: (p ? p.z : w[2]) + .7 }]; };
  function benda(t, ids) { // the nearest of these things, here first
    const L = Object.keys(THINGS).flatMap(a => THINGS[a].filter(q => ids.includes(q[0]) && !state.f[q[0]]).map(q => { const m = a === state.area && (WORLD.things || []).find(o => o.id === q[0]); return { at: a, x: m ? m.x : q[1], z: (m ? m.z : q[2]) + .5 }; })); const sini = L.filter(q => q.at === state.area).sort((a, b) => Math.hypot(a.x - H.x, a.z - H.z) - Math.hypot(b.x - H.x, b.z - H.z)); return [t, sini[0] || L[0] || null];
  }
  const rumahnya = k => state.area !== 'puncak' && A.packs && A.packs.some(p => p.of.includes(k)) ? state.area : Object.keys(LANDS).find(a => state.seen[a] && !LANDS[a].sela && (LANDS[a].packs || []).some(p => p.of.includes(k))) || 'padang';
  const MISI = { // errands that the story does not lead to by itself
    palu1: () => state.f.palu ? W('bram', 'Take the hammer back to Bram') : benda('Find Bram\'s hammer in the Mist Forest', ['palu']),
    jamur: () => { const n = [0, 1, 2, 3, 4].filter(i => state.f['jamur' + i]).length; return n > 4 ? W('nira', 'Take the Blue Mushrooms to Nira') : benda(`Find Blue Mushrooms (${n}/5)`, ['jamur0', 'jamur1', 'jamur2', 'jamur3', 'jamur4']); },
    emas: () => { const n = Math.min(3, state.emas || 0); if (n > 2) return W('sura', 'Collect the golden hunt reward from Sura'); const e = FOES.find(o => o.emas && !o.dead && o.hp > 0), t = `Defeat monsters that glow gold (${n}/3)`; return e ? [t, { at: state.area, x: e.x, z: e.z }] : nest(t, '', 'padang'); },
    buru: () => { const B = state.buru; return !B ? null : B.n >= B.need ? W('sura', 'Collect the hunt reward from Sura') : nest(`Sura's hunt: ${KIND[B.k].n} (${B.n}/${B.need})`, B.k, rumahnya(B.k)); },
    zirah3: () => goalZirah(), tempaan: () => ['Help Bram at his anvil', { at: 'padang', x: LANDAS_T[0] + 1.3, z: LANDAS_T[1] + .3 }], luncur: () => ['Find the sled beside Tala\'s cabin', { at: 'lembah', x: -21.8, z: -.3 }], ceruk: () => ['Find the hole in the back wall of Spore Marsh', { at: 'rawa', x: PINTU_CERUK[0], z: PINTU_CERUK[1] + 1.2 }], janji: () => goalCerita(), resep: () => goalCerita(), perak: () => goalCerita() };
  const usai = id => id === 'buru' ? !state.buru : !!state.f[id];
  function pilihan() { // the goal that was chosen, or null when the story leads
    const T = ada(); if (!T || KETAT()) return null; if (T.k === 'titik') return [T.n ? `Heading to ${T.n}` : 'Heading to the marked spot', { at: T.at, x: T.x, z: T.z }];
    if (T.k === 'tempat') { if (T.at === state.area) return null; const s = LANDS[T.at].start; return [`Heading to ${LANDS[T.at].name}`, { at: T.at, x: s[0], z: s[1] }]; } return usai(T.id) || !MISI[T.id] ? null : MISI[T.id]();
  }
  function pasang(T, diam) { if (T && T.k === 'misi') { const s = SIDE.find(q => q.id === T.id); if (s && s.k) state.titip = s.k; } if (!T && state.titip === 'zirah') state.titip = 'cerita'; state.tuju = T || null; oto.henti(); drawHud.goal = null; save(); if (!diam) sfx('ui'); }
  const sampai = () => { const T = ada(); if (T && T.k === 'titik' && T.at === state.area) pasang(null, 1); };
  function langkah() { // a mark that was reached goes away; an errand that is done gives the way back to the story
    const T = ada(); if (!T || scene !== 'play') return; if (T.k === 'titik' ? !LANDS[T.at] : T.k === 'tempat' ? !LANDS[T.at] : usai(T.id)) return pasang(null, 1);
    if (T.k === 'titik' && T.at === state.area && Math.hypot(T.x - H.x, T.z - H.z) < 1.1 && !oto.jalan) { pasang(null, 1); sfx('pick'); say(H.x, 2.7, H.z, 'Arrived', '#fff3d0'); } else if (T.k === 'tempat' && T.at === state.area) { pasang(null, 1); sfx('pick'); say(H.x, 2.7, H.z, 'Arrived', '#fff3d0'); }
  }
  const bisaJalan = id => !!LANDS[id] && id !== state.area && (state.area === 'puncak' || !!wayTo(id));
  function tempat(id) { pasang({ k: 'tempat', at: id }); if (!oto.jalan) oto.ikut(); }
  // ---- the open map: a touch sets the mark ------------------------------------------------------------------------------------------
  const kotak = document.createElement('div'); kotak.id = 'pilpeta'; kotak.hidden = true; $('pw').after(kotak); let isi = '';
  function layarPeta(x, y, w, h, s) { G = { x, y, w, h, s }; }
  function kata() {
    const T = ada(), t = T && T.k === 'titik' && T.at === state.area, on = bigMap && scene === 'map'; if (kotak.hidden === !!on) kotak.hidden = !on; if (!on) { isi = ''; return; } const g = goal(), h = `<p>${T ? g ? g[0] : 'Your chosen goal' : 'Touch the map to mark where to go'}</p>${target() ? `<button data-j>${lambang('jalan_', 1.3)}<span>Go</span></button>` : ''}${T ? `<button data-h>${lambang('buang', 1.3)}<span>${t ? 'Remove mark' : 'Unfollow'}</span></button>` : ''}`; if (h !== isi) kotak.innerHTML = isi = h;
  }
  kotak.onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('h' in b.dataset) return pasang(null); bigMap = 0; scene = 'play'; if (!oto.jalan) oto.ikut(); };
  function sentuh(px, py) { // true when the touch fell on the map
    if (!G || scene !== 'map' || px < G.x || py < G.y || px > G.x + G.w || py > G.y + G.h) return false; let x = (px - G.x) / G.s - A.w, z = (py - G.y) / G.s + A.z0, n = '', d = Math.max(1.2, 17 / G.s), aksi = null;
    for (const [k, a, b] of tandaPeta.daftar(1)) { const l = Math.hypot(a - x, b - z); if (l < d && !['aku', 'tujuan', 'monster'].includes(k)) { d = l; aksi = [k, a, b]; } } if (aksi) { n = TANDA_[aksi[0]][0]; x = aksi[1]; z = aksi[2]; }
    const [a, b] = near_(x, z, .3); if (!free3(a, b)) { sfx('block'); return true; } pasang({ k: 'titik', at: state.area, x: +a.toFixed(2), z: +b.toFixed(2), n }, 1); sfx('pick'); return true;
  }
  // ---- the choices on the help page -------------------------------------------------------------------------------------------------
  function dekat() { // what stands in this land and is often looked for
    const L = [], S_ = spots(), a = state.area, api = S_.find(q => q[3] === 'Rest'); if (api) L.push(['api', 'api', 'Campfire', api]); if (PETI[a]) L.push(['peti', 'peti', 'Storage chest', [PETI[a][0], PETI[a][1] + .8]]); if (TOTEM_[a]) L.push(['totem', 'totemjejak', 'Trail Totem', totem.titik(a)]); return L;
  }
  const aktif = () => [...SIDE.filter(s => state.f[s.on] && !usai(s.id) && MISI[s.id]).map(s => [s.id, s.i, s.n]), ...(state.buru ? [['buru', 'buru', 'Sura\'s hunt']] : [])], dipilih = id => { const T = ada(); return !!T && T.k === 'misi' && T.id === id; };
  function pilihanHtml() {
    const T = ada(), b = (v, i, n, on) => `<button data-tuju="${v}" class="${on ? 'pick' : ''}" aria-pressed="${!!on}"><img class="pt" src="${ikon(i)}" alt="">${n}</button>`;
    return `<div class="op tj_" role="group" aria-label="Walking goal">${b('cerita', 'cerita', 'Main story', !T)}${aktif().map(([id, i, n]) => b('misi:' + id, i, n, dipilih(id))).join('')}${dekat().map(([id, i, n]) => b('sini:' + id, i, n, T && T.k === 'titik' && T.n === n)).join('')}${T && (T.k === 'tempat' || T.k === 'titik' && !dekat().some(q => q[2] === T.n)) ? b('tetap', 'gulungan', T.k === 'tempat' ? LANDS[T.at].name : T.n || 'Spot on the map', 1) : ''}</div>`;
  }
  function act(d) {
    if (!d.tuju) return 0; const [k, id] = d.tuju.split(':'); if (k === 'cerita') pasang(null); else if (k === 'misi') pasang({ k, id }); else if (k === 'sini') { const q = dekat().find(o => o[0] === id); if (q) { const [x, z] = near_(q[3][0], q[3][1], .3); pasang({ k: 'titik', at: state.area, x, z, n: q[2] }); } } else if (k === 'jalan') { menu.close(); if (!oto.jalan) oto.ikut(); } return 1;
  }
  const tombol = id => !MISI[id] || id !== 'buru' && usai(id) ? '' : dipilih(id) ? `<span class="tj2"><button class="go" data-tuju="jalan">Go</button><button class="kc" data-tuju="cerita" aria-label="Follow the main story">Unfollow</button></span>` : `<button class="go" data-tuju="misi:${id}" aria-label="Follow this quest">Follow</button>`;
  return { pilihan, ada, pasang, sampai, langkah, bisaJalan, tempat, layarPeta, kata, sentuh, pilihanHtml, act, tombol, dipilih };
})();
goal = () => tuju.pilihan() || goalCerita();
