// PROTOTYPE - NOT FOR PRODUCTION
// Things to think about in a fight: Kiru's bite marks a foe and the third cut sets the marks off, a flower that mends and
// shields the others, pods that burst for friend and foe, ground that hurts, the second half of the first two bosses,
// and chests bound in black roots that give something worth the trouble.
'use strict';
let BAHAYA = [], LEDAK = [], UMPAN = null; const BOM = {}, PETAKA_ = {}; // hurting ground; marks about to go off; the wind's double; pods and chests of each land
// ---- marks -------------------------------------------------------------------------------------------------------------
const tandaMaks = () => tune.tanda_maks + worn('tanda');
function siasatTahan(f, n) { // a shield of leaves takes most of a blow
  if (!(f.perisai > 0) || f.hp <= 0) return n; f.perisai -= n; if (f.perisai <= 0) { f.perisai = 0; sfx('rustle'); say(f.x, KIND[f.k].h + .4, f.z, 'Shield broken', '#c8f58a'); burst(f.x, KIND[f.k].h * .5, f.z + .1, 24, '#a8e86a', 3.6); } return n * tune.perisai_sisa;
}
function siasatKena(f, who) { // after every blow
  if (TENTARA[f.k]) tentaraKena(f, who);
  if (f.k === 'perawat' && who < 2 && (f.act === 'rawat' || f.act === 'lindung')) { f.act = 'daze'; f.dz = 1; f.t = 0; f.q = null; say(f.x, 2.8, f.z, 'Interrupted!', '#c8f58a', 1); }
  if (who === 1) { if (!f.tanda) f.tanda = 0; f.tanda = Math.min(tandaMaks(), f.tanda + 1 + (worn('tanda') ? 1 : 0)); f.tandaT = tune.tanda_lama; }
  else if (!who && f.tanda && (H.act === 'cast' || H.act === 'berat' || H.act === 'strike' && H.co === 2)) ledakTanda(f);
}
function ledakTanda(f) { if (!f.tanda) return; LEDAK.push({ f, n: f.tanda, t: .09 }); f.tanda = 0; }
function letusTanda(q) {
  const f = q.f, api = ksatria(), c = api ? '#ff9a3a' : '#8ff3ff', h = KIND[f.k].h * .5; sfx('crit', f); shake = Math.max(shake, .06 + q.n * .04); stop = Math.max(stop, .03 * q.n); ringAt(f.x, f.z, 1.2 + q.n * .3, .32, c).soft = 1; burst(f.x, h, f.z + .2, 12 + q.n * 9, c, 3.4 + q.n * .5, { l: .7 }); lamp(f.x, h, f.z + .7, c, 10 + q.n * 7, 7, .3);
  H.tanpa = 1; for (const o of foesIn(f.x, f.z, 1.2 + q.n * .3)) damage(o, power() * tune.tanda_power * q.n * (o === f ? 1 : .5), H.x, H.z, 2, 2); H.tanpa = 0; if (f.hp > 0) { guncang(f, q.n * tune.tanda_goyah); if (api) f.bakar = Math.max(f.bakar || 0, 2.6); }
}
// ---- ground that hurts ---------------------------------------------------------------------------------------------------
const WARNA_BAHAYA = { racun: ['#7ee03a', '#4a8a20'], lava: ['#ff9a30', '#c8380a'] };
function tabur(k, x, z, r, l) { const n = BAHAYA.filter(b => b.l < 99); if (n.length > 9) n[0].l = Math.min(n[0].l, n[0].t + .4); BAHAYA.push({ k, x, z, r, l, t: 0, n: 0 }); }
const diBahaya = b => !aloft() && !H.air && Math.hypot(b.x - H.x, (b.z - H.z) * 1.25) < b.r, racunLaju = () => H.racun > 0 ? tune.racun_laju : 1;
function bahayaStep(dt) {
  if (H.racun > 0) H.racun -= dt;
  for (const b of BAHAYA) { b.t += dt; if (vr() < dt * b.r * (b.k === 'lava' ? 9 : 4) && Math.abs(b.x - H.x) < 14) { const a = vr() * 6.283, r = Math.sqrt(vr()) * b.r; burst(b.x + Math.cos(a) * r, .08, b.z + Math.sin(a) * r * .8, 1, WARNA_BAHAYA[b.k][0], .4, { g: b.k === 'lava' ? -2.2 : -.9, l: .8, s: 6 }); }
    if (b.t < .35 || b.t > b.l - .3 || scene !== 'play' || UJI || H.hp <= 0 || !diBahaya(b)) continue;
    if (b.k === 'racun') { H.racun = .4; if (b.t > b.n) { b.n = b.t + .5; const n = Math.max(1, Math.round(maxHp() * tune.racun_luka)); if (H.hp > n + 1 && !sheltered()) { H.hp -= n; say(H.x, 2.5, H.z, n, '#b8f06a'); burst(H.x, .5, H.z, 6, '#9ae84a', 1.4, { g: -1 }); } } }
    else if (b.t > b.n && !(H.safe > 0)) { b.n = b.t + .7; const g = H.gt; H.gt = 0; wound(maxHp() * tune.lava_luka, b.x, b.z, null); H.gt = g; } }
  BAHAYA = BAHAYA.filter(b => b.t < b.l);
}
// ---- the second half of Ibu Spora and Raja Bara --------------------------------------------------------------------------
function faseDua(f) {
  if (f.k === 'mother') { f.panggil = 1.2; banner('The Spore Mother is furious!', 'Her ground is poison. Take down her healers first'); burst(f.x, 2, f.z, 90, '#a8f05a', 6, { l: 1.6, g: -.3 }); }
  else { banner('The Ember King is furious!', 'His steps leave lava behind. Don\'t stand on the cracks'); burst(f.x, 1.6, f.z, 90, '#ff8a2a', 6, { l: 1.3 }); for (let i = 0; i < 5; i++) { const a = i * 1.257; tabur('lava', f.x + Math.cos(a) * 2.6, f.z + Math.sin(a) * 2, .9, 3.4); } }
}
function faseSisa(f, a, warn, dmg) { // what he announces now leaves its mark on the ground
  if (f.k === 'king' && f.mv === 0) for (let i = 1; i < 6; i++) { const x = f.x + Math.cos(a) * i * 1.7, z = f.z + Math.sin(a) * i * 1.5; if (free3(x, z)) blast(x, z, 1, warn + .1 + i * .12, dmg * .6, '#ff6a2a'); }
  for (const r of RING) if (r.boom && !r.dead && !r.sisa) r.sisa = f.k === 'mother' ? 'racun' : 'lava';
}
const sisaCincin = r => { if (r.sisa) tabur(r.sisa, r.x, r.z, r.r * .82, r.sisa === 'racun' ? tune.racun_lama : tune.lava_lama); for (const b of BOM[state.area] || []) if (Math.hypot(b.x - r.x, b.z - r.z) < r.r + .4) picu(b, .2); };
const jejakLava = f => { const q = f.jl; if (q && Math.hypot(q[0] - f.x, q[1] - f.z) < .9) return; f.jl = [f.x, f.z]; tabur('lava', f.x, f.z, .85, tune.lava_lama * .8); };
function ibuPanggil(f, dt) { // she calls a healer of moss, as long as she has nobody else
  if (f.panggil === undefined || FOES.some(q => q.tuan === f && q.hp > 0) || (f.panggil -= dt) > 0) return; f.panggil = tune.ibu_panggil; const q = putFoe('tabib', f.x, f.z, 1, { tuan: f }), B = BALA.mother.l; samakan(q, B[1] * Math.pow(tune.level_kuat, f.lvl - TINGKAT[B[0]]) * tune.bala_kuat, f.lvl); sfx('rustle'); ringAt(q.x, q.z, 1.6, .7, '#b8f06a').soft = 1; say(q.x, 2.9, q.z, 'Moss Healer!', '#c8f58a', 1);
}
// ---- the flower that mends --------------------------------------------------------------------------------------------------
KIND.perawat = { ...KIND.spitter, n: 'Nurse Flower' }; BAHAN.perawat = BAHAN.spitter; BAHAN_BUNYI.perawat = BAHAN_BUNYI.spitter; SERU_.perawat = ['spitter', 1.22, .75]; seruKan('perawat');
function perawatStep(f, dt, d, dx, dz, l, dmg) {
  f.t += dt; if (f.tuan && (f.tuan.hp <= 0 || !f.tuan.on || !FOES.includes(f.tuan))) { burst(f.x, .8, f.z, 24, '#b8f06a', 3); damageMati(f); return; }
  const q = f.q, vine = n => { if (q && vr() < dt * n) { const p = vr(), H_ = KIND[q.k].h * .45; burst(f.x + (q.x - f.x) * p, 1.5 + (H_ - 1.5) * p + Math.sin(p * 3.14) * .7, f.z + (q.z - f.z) * p + .1, 1, vr() < .3 ? '#f4ffc8' : '#9af05a', .25, { g: -.2, l: .45, s: 7 }); } };
  if (f.act === 'rawat') { if (!q || q.hp <= 0 || dist(f, q) > 9 || !FOES.includes(q)) { f.act = null; f.wait = .8; return; } f.right = q.x > f.x ? 1 : -1; vine(110);
    const K = KIND[q.k], v = q.max * tune.perawat_sembuh * (K.boss ? .1 : q.elite ? .3 : K.big ? .5 : 1) * dt; q.hp = Math.min(q.max, q.hp + v); f.jml = (f.jml || 0) + v; if ((f.jt = (f.jt || 0) + dt) > .6) { say(q.x, K.h + .3, q.z, '+' + Math.max(1, Math.round(f.jml)), '#b8f06a'); f.jml = f.jt = 0; } if (f.t > tune.perawat_lama || q.hp >= q.max) { f.act = null; f.wait = tune.perawat_jeda + rng(); } return; }
  if (f.act === 'lindung') { vine(60); if (f.t < .8) return; f.act = null; f.wait = tune.perawat_jeda * 1.4 + rng(); if (q && q.hp > 0) { q.perisai = q.max * tune.perisai_kuat; sfx('block', q); ringAt(q.x, q.z, 1.3, .4, '#b8f06a').soft = 1; } return; }
  if (f.act === 'warn') { if (Math.abs(dx) > .2) f.right = dx > 0 ? 1 : -1; if (f.t < tune.spitter_warn) return; f.act = 'go'; f.t = 0; sfx('shot'); SHOT.push({ x: f.x + f.right * .7, z: f.z + .05, y: 1.5, vx: dx / l * tune.spitter_shot * PX * .8, vz: dz / l * tune.spitter_shot * PX * .8, t: 0, l: 2.8, n: dmg, c: '#a8f05a' }); return; }
  if (f.act === 'go') { if (f.t > .45) { f.act = null; f.wait = 1.8 + rng(); } return; }
  if (scene !== 'play') return; for (const o of FOES) if (o !== f && !o.dead) { const e = dist(o, f); if (e < 1.5 && e > .01) slide(f, (f.x - o.x) / e * 1.4 * dt, (f.z - o.z) / e * 1.4 * dt); }
  if (f.wait <= 0) { const L = FOES.filter(o => o !== f && o.k !== 'perawat' && o.on && o.hp > 0 && !o.uji && !(o.rebah > 0) && o.in <= 0 && dist(o, f) < 7.5); let b = null; for (const o of L) if (o.hp < o.max * .9 && (!b || o.hp / o.max < b.hp / b.max)) b = o;
    if (b) { f.act = 'rawat'; f.q = b; f.t = 0; sfx('rustle', f); return; } b = L.find(o => !(o.perisai > 0) && !KIND[o.k].boss); if (b) { f.act = 'lindung'; f.q = b; f.t = 0; return; }
    if (d < 6.6 && FOES.filter(o => o.act === 'warn' || o.act === 'go').length < tune.attackers) { f.act = 'warn'; f.t = 0; return; } }
  if (Math.abs(dx) > .2) f.right = dx > 0 ? 1 : -1; const s = d < 4.4 ? -1 : d > 6.4 ? 1 : 0; if (s) { const v = tune.perawat_laju * PX; if (s > 0) { const g = arah(f, H.x, H.z, v, dt, 0); if (g) slide(f, g[0] * v * dt, g[1] * v * dt); } else slide(f, -dx / l * v * dt, -dz / l * v * dt); f.moving = 1; f.ph += dt * 3.6; }
}
TOKOH.perawat = [perawatStep, f => { if (!f.hijau) { f.hijau = 1; if (!f.emas) f.fig.m.color.set('#a6f57e'); } return f.dead ? 'musuh_serang7' : f.act === 'daze' || f.ouch > 0 ? 'musuh_serang6' : f.act === 'go' ? 'musuh_serang5' : f.act ? 'musuh_serang4' : f.moving ? 'musuh_jalan' + (4 + GAIT.spitter[(f.ph * 1.3 | 0) % 4]) : `musuh4_diam${((clock / 1.9 + f.o) * 8 | 0) % 8}`; }];
// ---- pods that burst ----------------------------------------------------------------------------------------------------------
const POLONG = { padang: 4, hutan: 6, rawa: 6 }, KOLAM = { rawa: 5 }; // how many of each a land has; they stand where the packs live
function taburBom() {
  const id = state.area; if (BOM[id]) return; const L = BOM[id] = [], R = mkRand(A.seed + 91), F = [...A.chests, ...A.lore, A.start, FIRE[id] || A.start, ...(A.wards || []), ...(TERKUTUK[id] ? [TERKUTUK[id].at] : []), ...A.exits.map(e => [e.s * A.w, e.z])], near = (x, z, r, S) => S.some(q => Math.hypot(q[0] - x, q[1] - z) < r), take = [];
  const cari = (p, r) => { for (let t = 0; t < 40; t++) { const a = R() * 6.283, d = 1.8 + R() * 2.4, x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d * .8; if ([[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].every(o => free3(x + o[0], z + o[1])) && !near(x, z, 3, F) && !near(x, z, 2.6, take)) { take.push([x, z]); return [x, z]; } } return null; };
  const P = A.packs.filter(p => !p.of.some(k => KIND[k].boss)); for (let i = 0; i < POLONG[id] && P.length; i++) { const q = cari(P[i % P.length], .5); if (q) L.push(polong(q[0], q[1])); }
  A.kolam = []; for (let i = 0; i < (KOLAM[id] || 0); i++) { const q = cari(P[i % P.length], .9); if (q) A.kolam.push([...q, .95 + R() * .4]); }
}
function polong(x, z) { // a ribbed bud on a ring of leaves, bright at the tip
  const g = new D3.Group(), leaf = new D3.MeshLambertMaterial({ color: '#2f6a3a', side: D3.DoubleSide, flatShading: true }), geo = new D3.SphereGeometry(.34, 14, 9), P = geo.attributes.position, C = new Float32Array(P.count * 3), c = new D3.Color(), A_ = lin('#4c6a1c'), B_ = lin('#a8b83a'), T_ = lin('#ffd95a');
  for (let i = 0; i < P.count; i++) { const X = P.getX(i), Y = P.getY(i), Z = P.getZ(i), h = (Y / .34 + 1) / 2, a = Math.atan2(Z, X), rusuk = 1 + .1 * Math.cos(a * 7); P.setXYZ(i, X * rusuk, h > .8 ? Y + (h - .8) * .9 : Y, Z * rusuk); c.copy(A_).lerp(B_, Math.min(1, h * 1.3)).lerp(T_, Math.max(0, h * 2.6 - 1.6)).multiplyScalar(.62 + .38 * Math.cos(a * 7)); C.set([c.r, c.g, c.b], i * 3); }
  geo.setAttribute('color', new D3.BufferAttribute(C, 3)); geo.computeVertexNormals(); const m = new D3.MeshLambertMaterial({ vertexColors: true, emissive: '#36440a' }), b = new D3.Mesh(geo, m); g.position.set(x, 0, z); g.scale.setScalar(1.45);
  for (let i = 0; i < 7; i++) { const a = i * .898, q = new D3.Mesh(daunG(.8, .17), leaf); q.position.set(Math.cos(a) * .3, .2, Math.sin(a) * .3); q.rotation.set(Math.sin(a) * .85, 0, -Math.cos(a) * .85); q.castShadow = true; g.add(q); }
  b.position.y = .5; b.castShadow = true; g.add(b); A.g.add(g); return { x, z, g, b, m, s: 1, t: 0, p: 0 };
}
function picu(b, wait = tune.bom_sumbu) { if (b.p > 0 || b.s < 1) return; b.p = b.P = wait; sfx('rustle'); ringAt(b.x, b.z, tune.bom_luas, wait, '#d8ff5a'); }
function bomStep(dt) {
  for (const b of BOM[state.area] || []) { if (b.s < 1) { b.s = Math.min(1, b.s + dt / tune.bom_tumbuh); continue; }
    if (!b.p) { const d = Math.hypot(b.x - H.x, b.z - H.z); if (H.act === 'cast' && H.t > .25 && d < 2.2 || H.act === 'plunge' && H.y < .5 && d < 2.4 || SHOT.some(s => s.mine && Math.hypot(s.x - b.x, s.z - b.z) < .9)) picu(b); continue; }
    if ((b.p -= dt) > 0) continue; b.p = 0; b.s = .001; const r = tune.bom_luas; sfx('slam'); shake = Math.max(shake, .26); ringAt(b.x, b.z, r * 1.15, .4, '#e8ff9a').soft = 1; burst(b.x, .5, b.z, 60, '#c8f04a', 6, { l: .9 }); burst(b.x, .6, b.z, 24, '#fff6b0', 4, { l: .6 }); lamp(b.x, .9, b.z + .5, '#d8ff6a', 40, 10, .35);
    H.tanpa = 1; for (const f of foesIn(b.x, b.z, r)) { damage(f, power() * tune.bom_kuat, b.x, b.z, 5, 2); if (f.hp > 0) { stagger(f, 1.2); guncang(f, tune.bom_goyah); } } H.tanpa = 0;
    if (!aloft() && Math.hypot(H.x - b.x, (H.z - b.z) * 1.25) < r) wound(maxHp() * tune.bom_luka, b.x, b.z, null); for (const o of BOM[state.area]) if (o !== b && Math.hypot(o.x - b.x, o.z - b.z) < r + .6) picu(o, .22); if (state.area === 'rawa') tabur('racun', b.x, b.z, 1.3, 5); }
}
function tebasBom() { const x = H.x + H.right * .8; for (const b of BOM[state.area] || []) if (Math.hypot(b.x - x, b.z - H.z) < 1.5) picu(b); }
// ---- four things to wear --------------------------------------------------------------------------------------------------------
Object.assign(BARANG, {
  lencana: { k: 'aksesori', n: 'Mirror Badge', d: () => 'Whoever looks into it sees their own intent coming back.', cermin: () => 1, def: () => tune.lencana_def },
  kelopak: { k: 'aksesori', n: 'Ember Petal', d: () => 'Picked from a flower that blooms for one night on the crater\'s rim. Still refuses to go out.', jejak: () => 1, atk: () => tune.kelopak_atk },
  taringkembar: { k: 'aksesori', n: 'Twin Fangs', d: () => 'Two milk teeth, tied with a root. Kiru sniffs them, then pretends not to know them.', tanda: () => tune.taring_tanda, pet: () => tune.taring_pet },
  buluangin: { k: 'aksesori', n: 'Wind Feather', d: () => 'So light that even your own shadow sometimes falls behind.', umpan: () => 1, speed: () => tune.bulu_speed },
});
Object.assign(EFFECT, { cermin: () => 'Well-timed blocks reflect shots', jejak: () => 'Your third slash leaves fire behind', tanda: v => `Kiru's bites mark twice, up to ${tune.tanda_maks + v}`, umpan: () => 'Last-moment dodges leave a shadow that lures enemies' });
function pantul(s) { // true when the shot goes back to where it came from
  if (!worn('cermin') || !(H.gt > 0 && H.gt < tune.perfect_time || tepisMulai())) return; let b = null, e = 11; for (const f of FOES) if (f.on && f.hp > 0 && dist(f, H) < e) { e = dist(f, H); b = f; } const x = b ? b.x - H.x : -s.vx, z = b ? b.z - H.z : -s.vz, n = Math.hypot(x, z) || 1; SHOT.push({ mine: 1, x: H.x + x / n * .6, z: H.z + z / n * .6, vx: x / n * 11, vz: z / n * 11, t: 0, l: 1.1, hit: new Set(), p: tune.cermin_power }); say(H.x, 3.1, H.z, 'Reflected!', '#ffe9a8', 1);
}
function apiTebas() { if (!worn('jejak')) return; for (let i = 0; i < 3; i++) apiZona(H.x + H.right * (.6 + i * .75), H.z + (i === 1 ? .25 : -.05), .62, tune.kelopak_lama, tune.kelopak_api); }
function lepasUmpan() { // the wind keeps standing where he stood
  if (!worn('umpan')) return; if (UMPAN) habisUmpan(); const q = figure('paladin'); q.m.color.set('#8fe6ff'); UMPAN = { x: H.x, z: H.z, t: tune.umpan_lama, right: H.right, fig: q }; for (const f of FOES) if (f.on && f.hp > 0 && !KIND[f.k].boss && dist(f, H) < 7) { f.pancing = tune.umpan_lama; f.umpan = 1; if (f.act === 'warn') { f.act = null; if (f.ring) f.ring.dead = 1; } }
}
function habisUmpan(diam) { const U = UMPAN; if (!U) return; UMPAN = null; U.fig.hide(); U.fig.busy = 0; for (const f of FOES) if (f.umpan) f.umpan = f.pancing = 0; if (diam) return; sfx('crit'); ringAt(U.x, U.z, 2.2, .35, '#bff6ff').soft = 1; burst(U.x, 1, U.z, 40, '#bff6ff', 4.6); H.tanpa = 1; for (const f of foesIn(U.x, U.z, 2.2)) { damage(f, power() * tune.umpan_power, U.x, U.z, 3, 2); guncang(f, 14); } H.tanpa = 0; }
const sasaranPancing = f => f.umpan && UMPAN || PET;
// ---- chests bound in black roots ---------------------------------------------------------------------------------------------------
const TERKUTUK = {
  hutan: { at: [19.4, 8.4], id: 'taringkembar', w: [['prowler', 'beetle', 'perawat'], ['golem', 'prowler', 'perawat']] },
  rawa: { at: [13.2, -3.6], id: 'lencana', w: [['spitter', 'spitter', 'perawat'], ['golem', 'spitter', 'prowler', 'perawat']] },
  tebing: { at: [7.6, -4.2], id: 'buluangin', w: [['kadal', 'kadal', 'hantu'], ['nasar', 'nasar', 'hantu'], ['kadal', 'nasar', 'hantu', 'hantu']] },
  kawah: { at: [5.8, -4.2], id: 'kelopak', w: [['kadal', 'kadal', 'nasar'], ['kelelawar', 'kelelawar', 'penempa'], ['penempa', 'kelelawar', 'nasar', 'nasar']] },
};
function petiAkar(S, x, z) {
  const g = new D3.Group(), L = c => new D3.MeshLambertMaterial({ color: c, flatShading: true }), kayu = L('#7d4a5c'), besi = L('#c8963c'), akar = L('#2c1c34'), nyala = new D3.MeshBasicMaterial({ color: new D3.Color(2.6, .35, .7) }), kotak = (P, x, y, z, w, h, d, m) => { const q = new D3.Mesh(new D3.BoxGeometry(w, h, d), m); q.position.set(x, y, z); q.castShadow = true; P.add(q); return q; }; g.position.set(x, 0, z); g.rotation.y = -.16;
  kotak(g, 0, .32, 0, 1.15, .62, .72, kayu); const lid = new D3.Group(); lid.position.set(0, .63, -.36); g.add(lid); kotak(lid, 0, .15, .36, 1.2, .3, .78, kayu); for (const q of [-.42, .42]) { kotak(g, q, .32, .01, .12, .65, .75, besi); kotak(lid, q, .15, .36, .12, .33, .81, besi); } const mata = kotak(g, 0, .55, .39, .2, .24, .06, nyala);
  const R = new D3.Group(); g.add(R); for (let i = 0; i < 7; i++) { const a = i * .9 + .3, c = new D3.CatmullRomCurve3([[Math.cos(a) * 1.05, 0, Math.sin(a) * .8], [Math.cos(a) * .72, .5 + (i % 3) * .16, Math.sin(a) * .5 + .1], [Math.cos(a + 1.1) * .5, .98 + (i % 2) * .1, Math.sin(a + 1.1) * .3]].map(p => new D3.Vector3(...p))), q = new D3.Mesh(new D3.TubeGeometry(c, 8, .075, 5), akar); q.castShadow = true; R.add(q); } S.add(g); SOLID.push([x, z, .74, .5]); return { lid, R, mata };
}
function pasangPeti() { const id = state.area, T = TERKUTUK[id]; if (!T || PETAKA_[id]) return; PETAKA_[id] = petiAkar(A.g, ...T.at); }
function petiSpots(o) { const T = TERKUTUK[state.area]; if (T && !state.f['kutuk_' + state.area]) o.push([T.at[0], T.at[1] + .7, 1.6, 'Untie the roots', bukaKutuk]); }
function bukaKutuk() {
  const id = state.area, T = TERKUTUK[id], [x, z] = T.at; pilih('Black roots are wrapped around this chest, and the roots are breathing. Once you untie them, its guards wake up.', [['Untie the roots', `${T.w.length} waves of stronger enemies. What is inside is found nowhere else.`, () => { laku('peti', x); shake = .3; burst(x, .8, z + .3, 50, '#ff4a6a', 4); serbu('Guards of the root chest', x, z + 1.6, T.w, A.wild * tune.kutuk_kuat, () => { flag('kutuk_' + id); give(T.id); give('ramuan'); coins(60); state.jp++; sfx('chest'); shake = .3; burst(x, .9, z + .3, 80, '#ffd46a', 4.6, { l: 1.2 }); ringAt(x, z + .4, 4, .8, '#ffd46a').soft = 1; banner(BARANG[T.id].n, 'Added to your bag, with 1 skill point'); save(); }); }], ['Later', 'The chest will keep waiting here.', () => {}]]);
}
// ---- every step, every picture ----------------------------------------------------------------------------------------------------------
function bersihSiasat() { bersihPasukan(); bersihPm(); BAHAYA = []; LEDAK = []; habisUmpan(1); H.racun = 0; if (POLONG[state.area]) taburBom(); pasangPeti(); for (const [x, z, r] of A.kolam || []) BAHAYA.push({ k: 'racun', x, z, r, l: 1e9, t: 1, n: 0 }); }
function siasatStep(dt) {
  pasukanStep(dt); pamungkasStep(dt);
  bahayaStep(dt); bomStep(dt); for (const f of FOES) if (f.tanda) { if (f.dead) f.tanda = 0; else if ((f.tandaT -= dt) <= 0) f.tanda = 0; } for (const q of LEDAK) q.t -= dt; const L = LEDAK.filter(q => q.t <= 0); if (L.length) { LEDAK = LEDAK.filter(q => q.t > 0); L.forEach(letusTanda); }
  for (const f of FOES) if (f.panggil !== undefined && f.on && f.hp > 0 && !f.goyah) ibuPanggil(f, dt); if (UMPAN && (UMPAN.t -= dt) <= 0) habisUmpan(); if (BAHAYA.length && !FOES.some(f => f.on && f.hp > 0)) for (const b of BAHAYA) if (b.l < 99) b.l = Math.min(b.l, b.t + .5);
}
const GENANG = []; function siasatDraw(t) { pamungkasDraw(t);
  if (!GENANG.length) for (let i = 0; i < 18; i++) { const m = new D3.MeshBasicMaterial({ transparent: true, depthWrite: false }), q = new D3.Mesh(new D3.CircleGeometry(1, 28), m), e = new D3.Mesh(new D3.RingGeometry(.8, 1, 28), new D3.MeshBasicMaterial({ transparent: true, depthWrite: false })); for (const o of [q, e]) { o.rotation.x = -Math.PI / 2; o.frustumCulled = false; o.material.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvec4 nearer=projectionMatrix*(mvPosition+vec4(0.,0.,.8,0.));gl_Position.z=nearer.z/nearer.w*gl_Position.w;'); }; SC.add(o); } GENANG.push([q, e]); }
  GENANG.forEach(([q, e], i) => { const b = BAHAYA[i]; q.visible = e.visible = !!b && Math.abs(b.x - look.x) < 18; if (!q.visible) return; const o = Math.min(1, b.t * 3, (b.l - b.t) * 2), W = WARNA_BAHAYA[b.k], r = b.r * (.96 + .04 * Math.sin(t * 2.4 + i)); q.position.set(b.x, .05, b.z); e.position.set(b.x, .06, b.z); q.scale.set(r, r * .8, 1); e.scale.set(r, r * .8, 1); q.material.color.copy(lin(W[1])).multiplyScalar(b.k === 'lava' ? 1.7 + .4 * Math.sin(t * 7 + i) : 1); e.material.color.copy(lin(W[0])).multiplyScalar(b.k === 'lava' ? 1.8 : 1.1); q.material.opacity = o * (b.k === 'lava' ? .62 : .42); e.material.opacity = o * .7; });
  for (const b of BOM[state.area] || []) { const p = b.p > 0 ? 1 - b.p / b.P : 0, k = Math.max(.12, b.s) * (1 + .05 * Math.sin(t * 2.6 + b.x)) + p * .55 + (p ? .08 * Math.sin(t * 40) : 0); b.b.scale.setScalar(k); b.b.position.y = .2 + .3 * k; b.m.emissive.set(p && Math.sin(t * 34) > 0 ? '#ffe070' : '#36440a'); }
  const T = PETAKA_[state.area]; if (T) { const o = !!state.f['kutuk_' + state.area]; T.R.visible = T.mata.visible = !o; T.lid.rotation.x = o ? -1.9 : 0; if (!o) { T.mata.scale.setScalar(1 + .18 * Math.sin(t * 3)); if (vr() < .05) { const [x, z] = TERKUTUK[state.area].at; burst(x + (vr() - .5) * 1.4, .3 + vr(), z + .4, 1, '#ff4a6a', .4, { g: -1.2, l: 1 }); } } }
  if (UMPAN) { UMPAN.fig.show('depan_diam' + (t / 2.4 * 8 | 0) % 8, UMPAN.x, 0, UMPAN.z, UMPAN.right < 0, 0, .72); UMPAN.fig.glow(.6 + .2 * Math.sin(t * 9), '#8fe6ff'); }
}
function siasatHud(u) { // claw marks over a marked foe, a seed over whoever helps the others, a broken shield over the one that staggers, a rim for a shield
  pamungkasHud(u);
  for (const f of FOES) { if (f.dead || f.in > 0 || !f.on || Math.abs(f.x - look.x) > 15) continue; const h = (f.elite ? 4.7 : KIND[f.k].h) + .35 + (f.y || 0), [x, y] = spot(f.x, h, f.z), up = KIND[f.k].boss ? 8 : 32 * u; if (f.tanda) for (let i = 0; i < f.tanda; i++) tandaGambar('tanda_cakar', x + (i - (f.tanda - 1) / 2) * 17 * u, y - up, (f.tanda >= tandaMaks() ? 25 + 3 * Math.sin(clock * 12) : 21) * u); if (f.goyah) tandaGambar('tanda_retak', x, y - up - (f.tanda ? 22 * u : 4 * u), 30 * u);
    if (pembantu(f) && !f.goyah) tandaGambar('tanda_benih', x, y - up - (f.tanda ? 22 * u : 4 * u), (f.act === 'rawat' || f.act === 'lindung' || f.act === 'mantra' ? 28 + 4 * Math.sin(clock * 14) : 24) * u);
    if (f.perisai > 0) { const [, c] = spot(f.x, KIND[f.k].h * .5, f.z), R = Math.max(18, Math.abs(y - c) * .8); hx.lineWidth = 2.4 * u; hx.strokeStyle = `rgba(184,240,106,${.55 + .25 * Math.sin(clock * 6)})`; hx.beginPath(); hx.ellipse(x, c, R * .82, R, 0, 0, 7); hx.stroke(); hx.fillStyle = 'rgba(184,240,106,.1)'; hx.fill(); } }
}
