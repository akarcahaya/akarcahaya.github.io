// PROTOTYPE - NOT FOR PRODUCTION
// The bag has a fixed number of places. What does not fit goes to the chest beside every campfire: one store, opened from any of them.
// What he wears and what belongs to a quest takes no place. Materials in the chest count when forging, brewing and for quests.
'use strict';
const diTas = id => state.bag[id] || 0, diPeti = id => (state.bank && state.bank[id]) || 0, milikku = id => diTas(id) + diPeti(id);
const dipakai = (id, s = state) => !!SLOT[BARANG[id].k] && s.gear[BARANG[id].k] === id;
const isiTas = (s = state) => Object.keys(BARANG).filter(k => s.bag[k] > 0 && BARANG[k].k !== 'misi' && !dipakai(k, s)), isiPeti = () => Object.keys(BARANG).filter(k => diPeti(k) > 0);
const kosong = () => tune.tas_slot - isiTas().length;
const muat = id => BARANG[id].k === 'misi' ? muatan(id) - diTas(id) : diTas(id) || kosong() > 0 ? Math.max(0, muatan(id) - diTas(id)) : 0; // how many more the bag can take
function kePeti(id, n, s = state) { s.bank = s.bank || {}; s.bank[id] = Math.min(SLOT[BARANG[id].k] ? 1 : tune.tumpuk_peti, (s.bank[id] || 0) + n); s.kepeti = 1; }
function give(id, n = 1) {
  if (SLOT[BARANG[id].k]) { if (milikku(id)) return save(); n = 1; } const m = Math.max(0, Math.min(n, muat(id))); if (m) state.bag[id] = diTas(id) + m;
  if (n > m) { kePeti(id, n - m); if (scene === 'play') later(.5, () => say(H.x, 3.2, H.z, `Bag full, ${BARANG[id].n} went to the chest`, '#ffd9c0')); } save();
}
// Whatever is over the limit moves to the chest: old gear first, then materials, then things to use
function rapikanTas(s = state, dulu) {
  if (!s.bag) return s; s.bank = s.bank || {}; for (const k in s.bag) { const B = BARANG[k]; if (!B || B.k === 'misi') continue; const m = muatan(k); if (s.bag[k] > m) { if (!SLOT[B.k]) kePeti(k, s.bag[k] - m, s); s.bag[k] = m; } }
  const L = isiTas(s), nilai = k => k === dulu ? -1 : SLOT[BARANG[k].k] ? 0 : BARANG[k].k === 'bahan' ? 1 : 2; L.sort((a, b) => nilai(a) - nilai(b)); for (let i = 0; i < L.length - tune.tas_slot; i++) { kePeti(L[i], s.bag[L[i]], s); s.bag[L[i]] = 0; } return s;
}
const jatahRamuan = n => { const k = n - milikku('ramuan'); if (k > 0) give('ramuan', k); }; // the fire's gift counts what lies in the chest too
function keluarPeti(id) { if (!diTas(id) && diPeti(id)) { state.bank[id]--; state.bag[id] = 1; } } // worn straight from the chest
function pindah(id, n) { // n > 0: into the chest, n < 0: out of it
  if (n > 0) { n = Math.min(n, diTas(id), (SLOT[BARANG[id].k] ? 1 : tune.tumpuk_peti) - diPeti(id)); if (n < 1) return 'This pile is full in the chest.'; state.bag[id] -= n; const t = state.kepeti; kePeti(id, n); state.kepeti = t; } else { n = Math.min(-n, diPeti(id), muat(id)); if (n < 1) return kosong() < 1 && !diTas(id) ? 'Your bag is full. Store or drop something first.' : `You are already carrying ${muatan(id)}, the most you can.`; state.bank[id] -= n; state.bag[id] = diTas(id) + n; } save(); sfx('pick'); return '';
}
function buang(id, n) { if (BARANG[id].k === 'misi' || dipakai(id)) return; state.bag[id] = Math.max(0, diTas(id) - n); save(); sfx('swing'); }

// ---- the small sheet of buttons that opens on the thing that was touched -----------------------------------------
Object.assign(LAMBANG, {
  kenakan: ['.xx.....xx.', 'xxxx...xxxx', 'xxxxxxxxxxx', 'xxxxxxxxxxx', '.xxxxxxxxx.', '..xxxxxxx..', '..xxxxxxx..', '..xxxxxxx..', '...xxxxx...', '....xxx....'],
  lepas: ['.....x.....', '....xxx....', '...xxxxx...', '..xxxxxxx..', '....xxx....', '....xxx....', 'x...xxx...x', 'x.........x', 'x.........x', 'xxxxxxxxxxx'],
  pakai: ['...xxxxx...', '....xxx....', '....x.x....', '....x.x....', '...x...x...', '..x.....x..', '.xxxxxxxxx.', '.xxxxxxxxx.', '.xxxxxxxxx.', '..xxxxxxx..'],
  cepat: ['.....xxxx', '....xxxx.', '...xxxx..', '..xxxxxxx', '.....xxx.', '....xxx..', '...xxx...', '...xx....', '..xx.....', '..x......'],
  buang: ['....xxx....', 'xxxxxxxxxxx', '...........', '.xxxxxxxxx.', '.xx.x.x.xx.', '.xx.x.x.xx.', '.xx.x.x.xx.', '.xx.x.x.xx.', '.xxxxxxxxx.', '..xxxxxxx..'],
  peti: ['.xxxxxxxxx.', 'xxxxxxxxxxx', 'xxxxxxxxxxx', '...........', 'xxxx...xxxx', 'xxxx.x.xxxx', 'xxxx...xxxx', 'xxxxxxxxxxx', 'xxxxxxxxxxx'],
  batal: ['xx.....xx', 'xxx...xxx', '.xxx.xxx.', '..xxxxx..', '...xxx...', '..xxxxx..', '.xxx.xxx.', 'xxx...xxx', 'xx.....xx'],
});
const AKSI = { id: null, buang: 0, tab: 'tas', rak: 'pakai' }; // what is open now
const dekatPeti = () => { const q = PETI[state.area]; return !!q && Math.hypot(q[0] - H.x, q[1] - H.z) < 3.4 && !state.fight; };
function aksiTas(id, diRak) { // what can be done with this thing: [sign, word, data, class]
  const B = BARANG[id], n = diRak ? diPeti(id) : diTas(id), L = []; if (B.k === 'misi') return L;
  if (AKSI.buang) return n > 1 ? [['buang', 'One', `data-buang="${id}" data-n="1"`, 'awas'], ['buang', 'All', `data-buang="${id}" data-n="${n}"`, 'awas'], ['batal', 'Cancel', 'data-urung']] : [['buang', 'Yes, drop', `data-buang="${id}" data-n="1"`, 'awas'], ['batal', 'Cancel', 'data-urung']];
  if (diRak) { L.push(['lepas', n > 1 ? 'Take 1' : 'Take', `data-ambil="${id}" data-n="1"`]); if (n > 1) L.push(['lepas', 'All', `data-ambil="${id}" data-n="${n}"`]); if (SLOT[B.k] && pantas(id)) L.push(['kenakan', 'Wear', `data-wear="${id}"`]); return L; }
  if (B.k === 'pakai') L.push(['pakai', 'Use', `data-use="${id}"`]); if (CEPAT.includes(id)) L.push(['cepat', state.cepat === id ? 'Unfollow' : 'Quick', `data-cepat="${id}"`, state.cepat === id ? 'nyala' : '']);
  if (dipakai(id)) { if (B.k === 'aksesori') L.push(['lepas', 'Unfollow', `data-wear="${id}"`]); return L; } if (SLOT[B.k] && pantas(id)) L.push(['kenakan', 'Wear', `data-wear="${id}"`]);
  if (dekatPeti()) { L.push(['peti', n > 1 ? 'Store 1' : 'Store', `data-taruh="${id}" data-n="1"`]); if (n > 1) L.push(['peti', 'All', `data-taruh="${id}" data-n="${n}"`]); } L.push(['buang', 'Drop', 'data-tanya']); return L;
}
const tombolAksi = (id, diRak, c = '') => { const L = aksiTas(id, diRak); return L.length ? `<div class="ak ${c}" role="group" aria-label="${AKSI.buang ? 'Really drop' : 'Options for'} ${BARANG[id].n}">${L.map(([i, t, d, k]) => `<button ${d} class="${k || ''}">${lambang(i, 1.6, k === 'awas' ? '#ff9a80' : k === 'nyala' ? '#b9f08a' : '#ffd46a')}<span>${t}</span></button>`).join('')}</div>` : ''; };
const gambarB = id => `<img class="${UI.icon(id) ? 'pt' : 'px'}" src="${ikon(id)}" alt="">`;
// A field of places; k: how many stand in a row, n: how many there are, pilih: the chosen one
function kisi(L, k, n, pilih, diRak, batas = .2) { // batas: up to here in the row the sheet opens to the right
  return `<div class="grid ks" style="--k:${k}">${[...Array(Math.max(n, Math.ceil(L.length / k) * k))].map((_, i) => { const id = L[i]; if (!id) return '<span></span>'; const j = diRak ? diPeti(id) : diTas(id), buka = AKSI.id === (diRak ? 'p:' : 't:') + id; return `<div class="${id === pilih ? 'pick' : ''} ${buka ? 'buka' : ''}"><button data-${diRak ? 'rak' : 'item'}="${id}" aria-expanded="${buka}" aria-label="${BARANG[id].n}${j > 1 ? `, ${j}` : ''}">${gambarB(id)}${SLOT[BARANG[id].k] ? '' : `<small>${j}</small>`}${state.cepat === id && !diRak ? `<i class="cpt">${lambang('cepat', 1)}</i>` : ''}</button>${buka ? tombolAksi(id, diRak, `${i % k < k * batas ? 'ki' : 'ka'} ${i < k ? 'ba' : 'at'}`) : ''}</div>`; }).join('')}</div>`;
}
const hitung = (a, b) => `<b class="${a >= b ? 'penuh' : ''}">${a}/${b}</b>`;
function aksiKlik(d) { // 1: ours, done
  if (d.rak) { const k = 'p:' + d.rak; AKSI.id = AKSI.id === k ? null : k; AKSI.buang = 0; AKSI.lihat = d.rak; sfx('ui'); return 1; }
  if ('tanya' in d) { AKSI.buang = 1; sfx('ui'); return 1; } if ('urung' in d) { AKSI.buang = 0; AKSI.id = null; sfx('ui'); return 1; }
  if (d.buang) { buang(d.buang, +d.n); AKSI.buang = 0; if (!diTas(d.buang)) AKSI.id = null; return 1; }
  if (d.taruh) { AKSI.kata = pindah(d.taruh, +d.n); if (!diTas(d.taruh)) AKSI.id = null; return 1; } if (d.ambil) { AKSI.kata = pindah(d.ambil, -d.n); if (!diPeti(d.ambil)) AKSI.id = null; return 1; }
  if ('semuabahan' in d) { for (const k of isiTas()) if (BARANG[k].k === 'bahan') AKSI.kata = pindah(k, diTas(k)); AKSI.id = null; return 1; }
  if (d.saku) { AKSI.tab = d.saku; AKSI.id = null; sfx('ui'); return 1; } if (d.laci) { AKSI.rak = d.laci; AKSI.id = null; sfx('ui'); return 1; } return 0;
}
const tutupAksi = () => { AKSI.id = null; AKSI.buang = 0; AKSI.kata = ''; };

// ---- the page of the chest: the bag on one side, the shelves on the other ----------------------------------------
const LACI = [['pakai', 'ramuan', 'Items'], ['bahan', 'duri', 'Material'], ['senjata', 'penjaga', 'Weapon'], ['zirah', 'zpenjaga', 'Armour'], ['aksesori', 'kalung', 'Accessory']];
kedai.PAGE.peti = () => {
  const T = isiTas(), P = isiPeti(), rak = P.filter(k => BARANG[k].k === AKSI.rak), k = 6, m = AKSI.lihat && milikku(AKSI.lihat) ? AKSI.lihat : T[0] || P[0], B = m && BARANG[m];
  return `<div class="pti"><section><div class="pj"><h3>${lambang('tas_', 1.5)}Bag ${hitung(T.length, tune.tas_slot)}</h3>${T.some(q => BARANG[q].k === 'bahan') ? `<button class="kc" data-semuabahan>${lambang('peti', 1.3)}<span>Store all materials</span></button>` : ''}</div>${kisi(T, k, tune.tas_slot, m, 0, .6)}</section><section><div class="pj"><h3>${lambang('peti', 1.5)}Chest ${hitung(P.length, tune.peti_slot)}</h3><div class="lc">${LACI.map(([q, i, n]) => { const j = P.filter(z => BARANG[z].k === q).length; return `<button data-laci="${q}" class="${AKSI.rak === q ? 'pick' : ''}" aria-pressed="${AKSI.rak === q}" aria-label="${n}, ${j}" title="${n}">${gambarB(i)}${j ? `<small>${j}</small>` : ''}</button>`; }).join('')}</div></div>${kisi(rak, k, tune.tas_slot, m, 1)}</section><p class="kt_" role="status">${AKSI.kata ? `<span class="warn">${AKSI.kata}</span>` : B ? `<b>${B.n}</b> ${B.d()}${effects(m).length ? ` <span class="ok">${effects(m).join(' · ')}</span>` : ''}` : 'Your bag and chest are still empty.'}</p></div>`;
};
LAMBANG.misi_ = ['.xxxxxxxxx.', 'xx.......xx', '.x.xxxxx.x.', '.x.......x.', '.x.xxxxx.x.', '.x.......x.', '.x.xxx...x.', 'xx.......xx', '.xxxxxxxxx.'];
LAMBANG.tas_ = ['...xxxxx...', '...x...x...', '.xxxxxxxxx.', 'xxxxxxxxxxx', 'xxxx...xxxx', 'xxxxxxxxxxx', 'xxxxxxxxxxx', 'xxxxxxxxxxx', '.xxxxxxxxx.'];

// ---- the chest itself ----------------------------------------------------------------------------------------------
const PETI = { padang: [3.9, -.9], hutan: [21.6, 6], rawa: [18, 6.6], tebing: [-20.7, 6.8], kawah: [-22.4, 9.7], kota: [-27.6, 11.4], dasar: [-26.5, 10.3], lembah: [-26.8, 9.9], senja: [-26.7, 11.1], lantaisemi: [-8.6, 0], dermaga: [-16.4, 3.2] };
function dirikanPeti(id, S, W) {
  const q = PETI[id]; if (!q) return; const g = new D3.Group(); g.position.set(q[0], 0, q[1]); S.add(g); const besi = new D3.MeshLambertMaterial({ color: '#5d6a78', emissive: '#10161c' }), emas = new D3.MeshLambertMaterial({ color: '#d9a24e', emissive: '#4a2c0a' });
  box(g, 0, .07, 0, 1.5, .14, .92, M_.stone); box(g, 0, .45, 0, 1.3, .62, .74, M_.wood); for (const x of [-.58, 0, .58]) box(g, x, .45, .005, .11, .65, .78, besi); box(g, 0, .74, 0, 1.36, .07, .8, besi);
  const t = new D3.Group(); t.position.set(0, .78, -.37); g.add(t); box(t, 0, .1, .37, 1.32, .2, .76, M_.wood); box(t, 0, .25, .37, 1.26, .12, .52, M_.wood); for (const x of [-.58, 0, .58]) { box(t, x, .11, .37, .11, .24, .8, besi); box(t, x, .27, .37, .11, .13, .56, besi); }
  box(t, 0, .02, .77, .24, .26, .06, emas); const n = box(g, 0, .77, 0, 1.12, .05, .56, glowM('#8fe8ff', 1.4)); n.castShadow = false; n.visible = false; W.simpanan = [t, n, 0]; SOLID.push([q[0], q[1], .8, .5]); bendaLepas(S, S.children.length - 1, SOLID.length - 1, [[q[0], q[1], .8, .52, .95]], 'peti');
}
function petiDraw(dt) { const P = WORLD.simpanan; if (!P) return; const to = scene === 'menu' && menu.tab === 'peti' ? 1 : 0; P[2] += (to - P[2]) * Math.min(1, dt * 7); if (P[2] < .004) P[2] = 0; P[0].rotation.x = -1.75 * P[2]; P[1].visible = P[2] > .05; }
function bukaPeti() { laku('peti', PETI[state.area][0]); tutupAksi(); AKSI.lihat = null; sfx('chest'); state.kepeti = 0; kedai.open('peti'); }
function simpananSpots(o) { const q = PETI[state.area]; if (q && !state.fight && !state.bossOn && !SERBU) o.push([q[0], q[1] + .8, 1.5, 'Store items', bukaPeti]); }
