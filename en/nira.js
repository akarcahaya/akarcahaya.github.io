// PROTOTYPE - NOT FOR PRODUCTION
// Two people on the road. H is always the one who is played; the other one is TIM.lain and fights in a simple way at her or his side.
// A swap only changes which body H is. Everything about blows, breath and skills asks H, so each keeps an own store of blood, MP and SP.
'use strict';
const TIM = { lain: null, jeda: 0, fig: null, botol: [], area: '', wajah: '', tanda: '' };
const ikut_ = () => !!state.f.niraikut, nira_ = () => !!H && H.k === 'nira' && scene !== 'menu', bertiga = () => ikut_() && !UJI && !LAT && !ULANG && !FILM && !(TUA && !TUA.s) && !CEKAL;
const niranya = () => H.k === 'nira' ? H : TIM.lain, palanya = () => H.k === 'nira' ? TIM.lain : H;
const dengan = (o, f) => { const h = H; H = o; try { return f(); } finally { if (H === o) H = h; } }; // does something as the other one
const timLawan = () => ikut_() && !UJI && !LAT && !ULANG ? tune.nira_lawan : 1; // two against them: every foe has more blood
const NR = () => state.nr ||= { tahu: { ngetah: 1 }, slot: ['ngetah', null, null], latih: 0 };
// ---- her skills -------------------------------------------------------------------------------------------------------------
const RAMU = {
  ngetah: { n: 'Sap Bottle', c: 0, T: .6, at: .45, p: 'botol', d: () => `Poisons everything it splashes for ${tune.nira_racun} seconds.` },
  napi: { n: 'Fire Bottle', c: 0, T: .6, at: .45, p: 'botol', d: () => 'Burns. On a poisoned foe, the poison blows up.' },
  nbeku: { n: 'Frost Bottle', c: 0, T: .6, at: .45, p: 'botol', d: () => 'Slows. Frozen poison lasts twice as long, and frozen fire turns to steam that staggers.' },
  nduri: { n: 'Rising Thorns', c: 1, T: .95, at: .5, p: 'akar', d: () => 'Thorny roots break the ground and hold everything near her.' },
  ndaun: { n: 'Leaf Ring', c: 1, T: .8, at: .45, p: 'angkat', d: () => `Halves the wounds of you both for ${tune.nira_daun} seconds.` },
  nembun: { n: 'Falling Dew', c: 1, T: 1.1, at: .55, p: 'angkat', d: () => `Restores ${pct(tune.nira_embun)} of the health of you both.` },
  ngema: { n: 'Staff Echo', c: 2, nanti: 1, d: () => 'Three waves from the stone at the tip of her staff.' }, nspora: { n: 'Spore Mist', c: 2, nanti: 1, d: () => 'A mist that makes foes strike the wrong target.' }, njanji: { n: 'Vow of Three', c: 2, nanti: 1, d: () => 'The Paladin, Nira and Kiru strike together.' },
};
const slotnya = () => nira_() ? NR().slot : state.slot, jurusnya = id => JURUS[id] || RAMU[id];
function niraJurus(i) {
  const id = NR().slot[i], s = RAMU[id]; if (!s || H.cd[id] > 0 || !bayarMp(id)) return; H.cd[id] = tune[id + '_wait'] * tune.jeda_jurus * worn('wait', 1); const f = aim(6.5); if (f) face(H, f.x - H.x, f.z - H.z); H.act = 'ramu'; H.cast = id; H.t = H.did = H.next = 0; H.tg = f; H.dir = ahead(f, 3.6); sfx(s.p === 'botol' ? 'swing' : 'skill');
}
function racikan(o, id, d, kuat) { // the moment a skill works; kuat: 1 for the one who is played
  const s = RAMU[id]; if (s.p === 'botol') return lemparBotol(o, id, d.px, d.pz, kuat); const dua = [H, TIM.lain].filter(q => q && !q.rubuh);
  if (id === 'nduri') { sfx('slam'); shake = .25; ringAt(o.x, o.z, 3, .4, '#a8d070').soft = 1; for (let i = 0; i < 9; i++) { const a = i * .7, r = 1 + (i % 3) * .8; spike(o.x + Math.cos(a) * r, o.z + Math.sin(a) * r * .75, .8 + (i % 2) * .3); } for (const f of foesIn(o.x, o.z, 3)) { spike(f.x, f.z + .1, KIND[f.k].big ? 1.5 : 1.1); dengan(o, () => damage(f, power() * tune.nduri_kuat * kuat, o.x, o.z, 1.2, kuat < 1 ? 3 : 0)); stagger(f, .9); } }
  else if (id === 'ndaun') { sfx('potion'); for (const q of dua) { q.daun = tune.nira_daun; ringAt(q.x, q.z, 1.3, .5, '#a8e070').soft = 1; burst(q.x, .8, q.z, 24, '#9fe070', 2.4, { g: -.6, l: 1 }); } }
  else { sfx('evolve'); for (const q of dua) dengan(q, () => { const n = Math.round(maxHp() * tune.nira_embun); q.hp = Math.min(maxHp(), q.hp + n); say(q.x, 2.6, q.z, '+' + n, '#9dffc0'); }); for (const q of dua) { beam(q.x, q.z, .5, '#9ff6ff', .6, 7); burst(q.x, 1.6, q.z, 26, '#bff8ff', 1.6, { g: 2, l: 1.1 }); } }
}
// ---- bottles: thrown in an arc, broken where they land ---------------------------------------------------------------------
const WARNA_ = { ngetah: '#8fe05a', napi: '#ff9a40', nbeku: '#a8ecff', kecil: '#c8f0a0' };
function lemparBotol(o, k, x, z, kuat) { const l = Math.hypot(x - o.x, z - o.z), m = Math.min(1, 7 / (l || 1)); TIM.botol.push({ k, kuat, x0: o.x + o.right * .5, z0: o.z, x1: o.x + (x - o.x) * m, z1: o.z + (z - o.z) * m, t: 0, T: .24 + Math.min(7, l) * .055 }); sfx('dodge'); }
function pecah_(b) {
  const x = b.x1, z = b.z1, o = niranya(), who = b.kuat < 1 ? 3 : 0, w = WARNA_[b.k], R = b.k === 'kecil' ? 1 : tune.nira_luas; sfx('hit'); burst(x, .4, z, b.k === 'kecil' ? 14 : 34, w, 3.4, { l: .7 }); ringAt(x, z, R, .3, w).soft = 1; if (!o) return; let meletus = 0;
  for (const f of foesIn(x, z, R)) {
    dengan(o, () => damage(f, power() * tune[(b.k === 'kecil' ? 'nira_kecil' : b.k + '_kuat')] * b.kuat, x, z, 1.4, who)); if (f.hp <= 0) continue; const racun = f.nracun > 0, dingin = f.ndingin > 0, panas = f.bakar > 0;
    if (b.k === 'ngetah') f.nracun = tune.nira_racun * (dingin ? 2 : 1);
    else if (b.k === 'napi') { if (racun) { f.nracun = 0; meletus = 1; } else if (dingin) uap_(f); else f.bakar = 2.6; f.ndingin = 0; }
    else if (b.k === 'nbeku') { if (panas) { f.bakar = 0; uap_(f); } else { f.ndingin = tune.nira_dingin; if (racun) { f.nracun = Math.min(tune.nira_racun * 2, f.nracun + tune.nira_racun); say(f.x, 2.4, f.z, 'Thickened!', '#c8ffa0', 1); } } }
  }
  if (meletus) { say(x, 2.6, z, 'It blows up!', '#ffe070', 1); sfx('slam'); shake = .35; ringAt(x, z, 2.9, .4, '#ffd060').soft = 1; burst(x, .5, z, 70, '#c8ff60', 6, { l: .9 }); for (const f of foesIn(x, z, 2.9)) dengan(o, () => damage(f, power() * tune.nira_ledak * b.kuat, x, z, 6, who)); }
}
function uap_(f) { say(f.x, 2.4, f.z, 'Steam!', '#e8f8ff', 1); burst(f.x, 1, f.z, 40, '#e8f8ff', 2.6, { g: -1.4, l: 1.2 }); stagger(f, 1.5); if (KIND[f.k].boss) guncangPukul(f, power() * 2, 0); }
// ---- taking the other one's place -------------------------------------------------------------------------------------------
const tukarBisa = () => scene === 'play' && bertiga() && TIM.lain && !TIM.lain.rubuh && !(TIM.jeda > 0) && !H.air && !['hurt', 'down', 'cast', 'ramu', 'plunge'].includes(H.act) && !ING && !SERANG_;
let SERANG_ = 0;
function pindahTubuh() { const h = H, o = TIM.lain; h.act = null; h.vx = h.vz = h.kx = h.kz = h.gt = h.run = 0; h.antre = null; H = o; H.act = null; H.y = 0; H.loncat = H.rute = null; H.ph = 0; H.still = clock; TIM.lain = h; h.wait2 = .7; TIM.jeda = tune.tukar_jeda; TIM.wajah = ''; dressed = ''; dress(); }
function tukar() {
  if (!ikut_()) return; if (!tukarBisa()) { if (scene === 'play' && TIM.lain && TIM.lain.rubuh) say(H.x, 2.7, H.z, TIM.lain.rubuh > 0 ? 'Stand close to get your friend up' : 'Your friend recovers once you rest', '#ffd9c0'); return; }
  pindahTubuh(); NR().tukar = (NR().tukar || 0) + 1; sfx('perfect'); ringAt(H.x, H.z, 1.3, .35, H.k ? '#a8e070' : '#ffe2a0').soft = 1; burst(H.x, .5, H.z, 18, H.k ? '#a8e070' : '#ffe2a0', 2.6);
  const f = FOES.filter(q => q.hp > 0 && q.act === 'daze' && dist(q, H) < tune.sambung_jauh).sort((a, b) => dist(a, H) - dist(b, H))[0]; if (f && H.g >= tune.sambung_sp && bayarSp(tune.sambung_sp)) sambungan(f);
}
function sambungan(f) { // whoever comes in on a reeling foe opens with one hard blow
  const o = H, x = f.x - Math.sign(f.x - H.x || 1) * (KIND[f.k].r + .9); SERANG_ = 1; face(H, f.x - H.x, 0); H.act = 'ramu'; H.cast = 'sambung'; H.t = H.did = 0; H.tg = f; H.safe = .5; H.dir = ahead(f, 2); say(f.x, KIND[f.k].h + .5, f.z, 'Joint attack!', '#ffe27a', 1);
  later(.24, () => { SERANG_ = 0; if (H !== o) return; if (free3(x, f.z)) { H.x = x; H.z = f.z; } if (f.hp <= 0) return; sfx('slam'); shake = .4; stop = .09; ringAt(f.x, f.z, 2.2, .4, '#fff0b8').soft = 1; burst(f.x, 1, f.z, 50, H.k ? '#b8f080' : '#ffe6a0', 5.5, { l: .9 }); damage(f, power() * tune.sambung_kuat, H.x, H.z, 6); NR().sambung = (NR().sambung || 0) + 1; });
}
function pulangPaladin() { // stories are told about him: when one begins he stands where she stood
  if (!H || H.k !== 'nira' || !TIM.lain) return; const { x, z, right, back } = H, p = TIM.lain; pindahTubuh(); Object.assign(H, { x, z, right, back }); if (p.rubuh) { p.rubuh = 0; p.hp = Math.max(p.hp, dengan(p, maxHp) * .25); } const q = near_(x - right * 1.3, z + .4, .3); TIM.lain.x = q[0]; TIM.lain.z = q[1];
}
function rubuhkan() { // the one who is played falls: the other takes over, if there is another
  const o = TIM.lain; if (!bertiga() || !o || o.rubuh) return 0; const h = H; h.hp = 0; pindahTubuh(); h.rubuh = tune.rubuh_waktu; h.bangun = 0; h.act = null; h.flash = 0; H.safe = 1; TIM.jeda = 0; SERANG_ = 0; sfx('die'); shake = .4; banner(h.k ? 'Nira is down' : 'The Paladin is down', `Stand close for ${tune.bangun_waktu} seconds to help your friend up`); return 1;
}
function timPulih() { const o = TIM.lain; if (o) { o.rubuh = 0; dengan(o, () => { o.hp = maxHp(); o.mp = maxMp(); }); o.g = tune.guard_max; o.cd = {}; if (!palanya().rubuh) state.mp = state.mpT = palanya().mp; } }
// ---- the one who is not played ----------------------------------------------------------------------------------------------
function timMulai() { const p = near_(H.x - H.right * 1.2, H.z + .5, .3), o = TIM.lain = { k: 'nira', x: p[0], z: p[1], vx: 0, vz: 0, right: H.right, back: 0, ph: 0, act: null, t: 0, hp: 1, g: tune.guard_max, mp: 0, gt: 0, co: 0, y: 0, air: 0, safe: 0, wait: 0, cd: {}, roar: 0, fed: 0, sup: 0, flash: 0, kx: 0, kz: 0, still: clock, wait2: 1 }; dengan(o, () => { const n = NR(); o.hp = Math.max(1, Math.round(maxHp() * (n.hp > 0 ? n.hp : 1))); o.mp = n.mp === undefined ? maxMp() : Math.min(maxMp(), n.mp); }); }
function timStep(dt) {
  if (TIM.st !== state) { TIM.st = state; TIM.lain = null; H.k = undefined; } // a journey was loaded or begun
  if (H.k === undefined && TIM.lain && TIM.lain.k !== 'nira' || !ikut_()) { TIM.lain = null; if (TIM.fig) TIM.fig.hide(); if (!ikut_()) return; } // a journey was loaded
  if (!TIM.lain) { timMulai(); TIM.area = state.area; TIM.jeda = 0; TIM.botol.forEach(b => b.m && b.m.removeFromParent()); TIM.botol = []; SERANG_ = 0; } const o = TIM.lain; if (TIM.jeda > 0) TIM.jeda -= dt; if (scene !== 'play' && scene !== 'fade' || UJI || LAT || ULANG) pulangPaladin();
  { const n = niranya(), m = dengan(n, maxHp); if (n.hp > m) n.hp = m; const q = NR(); q.hp = +(n.hp / m).toFixed(3); q.mp = +n.mp.toFixed(1); const p = palanya(), pm = dengan(p, maxHp); if (p.hp > pm) p.hp = pm; }
  for (const q of [H, o]) if (q.daun > 0) { q.daun -= dt; if (vr() < dt * 14) { const a = clock * 5 + vr(); FX.push({ x: q.x + Math.cos(a) * .7, y: .5 + vr() * 1.2, z: q.z + Math.sin(a) * .5, vx: -Math.sin(a) * 2, vy: .3, vz: Math.cos(a) * 1.4, t: 0, l: .5, g: 0, s: 5, c: lin('#a8e070') }); } }
  if (H.act === 'ramu') { const s = RAMU[H.cast], T = s ? s.T : .5; H.vx = H.vz = 0; if (s && !H.did && H.t > T * s.at) { H.did = 1; racikan(H, H.cast, H.tg && H.tg.hp > 0 ? ahead(H.tg, 3.6) : H.dir, 1); } if (H.t > T) { H.act = null; H.last = clock; } }
  for (const b of TIM.botol) { b.t += dt; if (vr() < .6) burst(b.x0 + (b.x1 - b.x0) * b.t / b.T, 1 + Math.sin(b.t / b.T * Math.PI) * 1.4, b.z0 + (b.z1 - b.z0) * b.t / b.T, 1, WARNA_[b.k], .5, { g: 1 }); if (b.t >= b.T) { pecah_(b); if (b.m) b.m.removeFromParent(); } } TIM.botol = TIM.botol.filter(b => b.t < b.T);
  for (const f of FOES) { if (f.ndingin > 0) f.ndingin -= dt; if (!(f.nracun > 0) || f.hp <= 0) continue; f.nracun -= dt; f.nrt = (f.nrt || 0) + dt; if (vr() < dt * 9) burst(f.x, .9, f.z, 1, '#8fe05a', .8, { g: -1, l: .7 }); if (f.nrt > .7) { f.nrt = 0; dengan(niranya(), () => damage(f, power() * tune.nira_racunkuat, f.x, f.z, 0, 3)); } }
  if (TIM.area !== state.area || !o.rubuh && Math.hypot(o.x - H.x, o.z - H.z) > 10) { const p = near_(H.x - H.right * 1.1, H.z + .5, .3); o.x = p[0]; o.z = p[1]; o.act = o.rute = o.loncat = null; o.y = 0; if (o.rubuh > 0 && TIM.area !== state.area) o.rubuh = -1; TIM.area = state.area; }
  if (bertiga() && scene === 'play') kawanAi(o, dt); else { o.ph = 0; o.act = null; }
}
function kawanAi(o, dt) {
  for (const k in o.cd) if (o.cd[k] > 0) o.cd[k] -= dt; o.g = Math.min(tune.guard_max, o.g + tune.guard_back * dt); o.lelah = 0; o.flash = 0;
  if (o.rubuh) { o.ph = 0; if (o.rubuh < 0) return; const dekat = dist(o, H) < 1.5; o.bangun = Math.max(0, (o.bangun || 0) + (dekat ? dt : -dt)); if (dekat && vr() < dt * 20) burst(o.x, .3, o.z, 1, '#ffe27a', 1, { g: -2, l: .8 }); if (o.bangun > tune.bangun_waktu) { o.rubuh = 0; o.hp = Math.round(dengan(o, maxHp) * tune.bangun_darah); sfx('level'); ringAt(o.x, o.z, 1.6, .5, '#ffe27a').soft = 1; say(o.x, 2.5, o.z, 'Up again!', '#ffe27a', 1); return; } o.rubuh -= dt; const n = Math.ceil(o.rubuh); if (n !== o.hit_) { o.hit_ = n; say(o.x, 2.1, o.z, Math.max(0, n), '#ffb0a0'); } if (o.rubuh <= 0) { o.rubuh = -1; banner(o.k ? 'Nira falls back' : 'The Paladin falls back', 'Recovers once you rest at a campfire'); } return; }
  if (diUdara(o, dt)) return; o.wait2 -= dt; const jauh = o.k === 'nira'; let f = null, bd = 8.5; for (const q of FOES) if (q.on && q.hp > 0 && !(q.rebah > 0) && q.in <= 0 && !terkurung(q) && dist(q, H) < 9) { const d = dist(o, q); if (d < bd) { bd = d; f = q; } }
  if (o.act) { // in the middle of a blow
    o.t += dt; if (o.act === 'strike') { const T = dengan(o, swing), p = o.t / T; if (!o.did && p > HIT[o.co]) { o.did = 1; const q = o.tg; if (q && q.hp > 0 && dist(o, q) < 2.4 + KIND[q.k].r) dengan(o, () => damage(q, power() * tune.kawan_kuat, o.x, o.z, 1.6, 3)); } if (p >= 1) { o.act = null; o.co = (o.co + 1) % 3; o.wait2 = o.co ? .12 : tune.kawan_jeda; } }
    else { const s = RAMU[o.cast] || { T: .6, at: .45 }; if (!o.did && o.t > s.T * s.at) { o.did = 1; const q = o.tg; if (q && q.hp > 0) lemparBotol(o, 'kecil', q.x, q.z, tune.kawan_kuat); } if (o.t > s.T) { o.act = null; o.wait2 = tune.kawan_jeda * 1.5; } } o.ph = 0; return;
  }
  let tx = H.x - H.right * 1.5, tz = H.z + (o.k ? .7 : -.5), near = .5; if (f) { const d = dist(o, f), dx = f.x - o.x; if (jauh) { if (d < 2.9) { tx = o.x - Math.sign(dx || 1) * 2.5; tz = o.z + (o.z > f.z ? .8 : -.8); near = .2; if (!free3(tx, tz)) { tx = H.x; tz = H.z + .8; } } else if (d > 6.2) { tx = f.x; tz = f.z; near = 5; } else { tx = o.x; tz = o.z; } } else { tx = f.x - Math.sign(dx || 1) * (KIND[f.k].r + .8); tz = f.z + .1; near = .35; } if (o.wait2 <= 0 && (jauh ? d < 6.6 && d > 1 : d < 1.7 + KIND[f.k].r)) { face(o, dx, f.z - o.z); o.back = 0; o.act = jauh ? 'ramu' : 'strike'; o.cast = 'kecil'; o.t = o.did = 0; o.tg = f; o.ph = 0; if (!jauh) sfx('swing'); return; } }
  const dx = tx - o.x, dz = tz - o.z, l = Math.hypot(dx, dz); o.run = 0; if (l <= near + (o.ph ? 0 : .45)) { o.ph = 0; o.vx = o.vz = 0; if (f) face(o, f.x - o.x, 0); return; }
  const v = Math.min(l * 3, H.run || l > 4 ? 6.4 : 3.6), q = arah(o, tx, tz, v, dt, tune.kiru_loncat); if (!q) return; o.run = v > 4.4 ? 1 : 0; if (!slide(o, q[0] * v * dt, q[1] * v * dt) && !o.rute) { o.macet = (o.macet || 0) + dt; if (o.macet > 1.2) { const p = near_(H.x - H.right, H.z + .4, .3); o.x = p[0]; o.z = p[1]; o.macet = 0; o.rute = null; } } else o.macet = 0; face(o, q[0], q[1]); if (f && jauh) o.right = f.x > o.x ? 1 : -1; o.ph += v / (o.run ? tune.run_stride : tune.walk_stride) * 4 * dt;
}
// ---- how she looks ----------------------------------------------------------------------------------------------------------
const AYUN_ = [['tarik', 'tusuk', 'rem'], ['rem', 'sapu', 'rem'], ['tarik', 'sapu', 'tusuk']];
function niraPose(o) {
  const t = o.t, n = 'nira_'; if (o.rubuh || o.act === 'down') return n + 'lelah'; if (o.act === 'hurt') return n + 'sakit'; if (o.act === 'dodge') return n + 'elak'; if (o.act === 'jump' || o.y > .25) return n + (t < .12 ? 'elak' : 'masuk'); if (o.act === 'plunge') return n + (t < RISE + FALL * .6 ? 'tarik' : 'sapu');
  if (o.act === 'strike' || o.act === 'skill') { const p = t / dengan(o, swing); return n + AYUN_[o.co][p < HIT[o.co] - .06 ? 0 : p < .72 ? 1 : 2]; } if (o.act === 'ramu') { if (o.cast === 'sambung') return n + (t < .24 ? 'masuk' : 'tusuk'); const s = RAMU[o.cast] || { T: .6, at: .45, p: 'botol' }; return n + (s.p === 'botol' ? t < s.T * s.at ? 'ayun' : 'lempar' : s.p); }
  if (o.gt > 0) return n + 'tahan'; if (o.ph) return n + (o.run ? 'lari' : o.back ? 'punggung' : 'jalan') + (o.ph | 0) % 4; if (TIM.jeda > tune.tukar_jeda - .45 && o !== H) return n + 'mundur'; return n + 'siap' + ((clock / 2.6 + (o === H ? 0 : .4)) * 8 | 0) % 8;
}
function timDraw(dt) { // the Paladin is drawn by the lens itself, whoever is played
  const o = niranya(); if (!ikut_() || !o || FILM || UJI || LAT || ULANG || o.k !== 'nira' || o.rubuh < 0) { if (TIM.fig) TIM.fig.hide(); } else { const F = TIM.fig ||= new Figure(SC, SH.nira), al = o === H ? (A.titi ? alas(o, dt) : 0) + angkat(o, dt) : 0; let l = o.vx * .01, q = 0; if (o.act === 'strike' || o.act === 'ramu') { const u = o.t * 4; l = o.right * (u < 1 ? -.08 : .12) * Math.max(0, 1 - Math.abs(u - 1.4) * .5); } else if (o.act === 'dodge') { l = (o.dx || 0) * .22; q = -.06; } else if (o.ph) { q = .02 * Math.sin(o.ph * Math.PI); l = o.right * .04; } F.move(l, q, dt); F.show(niraPose(o), o.x, o.y + al, o.z, o.right < 0, al, .6); F.glow(o.flash > .02 ? o.flash * 1.6 : o.act === 'ramu' ? .25 : 0, o.flash > .02 ? '#ff8a70' : '#d8ffb0'); }
  for (const b of TIM.botol) { if (!b.m) { b.m = botolNira(b.k); SC.add(b.m); } const p = b.t / b.T; b.m.position.set(b.x0 + (b.x1 - b.x0) * p, 1.1 + Math.sin(p * Math.PI) * 1.5 - p * .8, b.z0 + (b.z1 - b.z0) * p); b.m.rotation.z = -p * 9 * Math.sign(b.x1 - b.x0 || 1); }
}
const BTL_ = {}; function botolNira(k) { const id = k === 'kecil' ? 'ngetah' : k; if (!BTL_[id]) { const [x, y, w, h] = SHEETS.jurusnira[id], c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(SH.jurusnira.im, x, y, w, h, 0, 0, w, h); const t = new D3.CanvasTexture(c); t.colorSpace = D3.SRGBColorSpace; t.magFilter = D3.NearestFilter; BTL_[id] = new D3.MeshBasicMaterial({ map: t, transparent: true, alphaTest: .4, side: D3.DoubleSide }); } const s = k === 'kecil' ? .42 : .62; return new D3.Mesh(new D3.PlaneGeometry(s, s), BTL_[id]); }
// the button: the face of the friend, a line of blood under it
function timTombol() {
  const b = $('tk'), ada = ikut_() && TIM.lain && scene === 'play' && bertiga() && !bigMap; if (b.hidden === !!ada) b.hidden = !ada; if (!ada) return; const o = TIM.lain, w = o.k ? 'nira' : 'aku' + zirah3() + ksatria(); if (TIM.wajah !== w) { TIM.wajah = w; b.style.setProperty('--i', `url(${UI.head(o.k ? NIRA_ : HERO_, 0)[0]})`); b.setAttribute('aria-label', o.k ? 'Swap to Nira' : 'Swap to the Paladin'); }
  const s = [Math.max(0, TIM.jeda / tune.tukar_jeda).toFixed(2), (o.hp / dengan(o, maxHp)).toFixed(2), o.rubuh ? 1 : 0].join(); if (s !== TIM.tanda) { TIM.tanda = s; const [a, h, r] = s.split(','); b.style.setProperty('--w', a); b.style.setProperty('--h', h); b.classList.toggle('kering', r === '1'); }
}
// ---- how it begins ----------------------------------------------------------------------------------------------------------
function niraGabung() {
  talk([[NIRA_, 'Do you see this? The bottle is empty. The wax is whole, and there is a signature under it.', 2], [HERO_, 'From that boat?'], [NIRA_, 'That is my teacher\'s signature, from the one who took a boat south when I was eleven. Everyone says the sea kept them both.', 2], [NIRA_, 'The sea cannot write, Guardian.', 1], [HERO_, 'The boat is big enough for two.'], [NIRA_, 'Three, if one of us sits on the sacks of sap.', 3], [KIRU_, 'Kirr!'], [NIRA_, 'Good. Weaver will mind my shop. I am bringing a staff, seven bottles and a bad feeling. That is usually enough.', 0]], () => { flag('niraikut'); NR(); gather_(); sfx('level'); banner('Nira comes with you', TOUCH_ ? 'Tap her face to swap characters' : 'Press X to swap characters'); });
}
function goalTim(W) {
  const f = state.f; if (!f.babtiga || state.area === 'pucuk') return null; if (!f.niraikut) return W('nira', 'Talk to Nira. She found something in that boat'); if (f.nlatih) return null; const n = NR();
  if ((n.tukar || 0) < 2) return [`Swap characters with the face button on the screen (${n.tukar || 0}/2)`, null]; return [`Defeat monsters together with Nira (${n.latih || 0}/${tune.nira_latih})`, null];
}
function timGugur() { if (!ikut_() || state.f.nlatih) return; const n = NR(); if (++n.latih >= tune.nira_latih) { flag('nlatih'); state.jp += 2; save(); later(1.6, () => banner('Better as three', 'You gained 2 skill points. Learn Nira\'s skills in Menu, Nira')); } }
SALAM.nira = (asli => f => f.niraikut ? SALAM.penenun(f) : asli(f))(SALAM.nira || (() => []));
STORY2.push(['niraikut', 'Nira joins the journey'], ['nlatih', 'Learning to fight as two']);
// ---- her page in the menu ---------------------------------------------------------------------------------------------------
const halNira = (() => {
  let kata = ''; const CAB = ['Potion', 'Roots', 'Joint'];
  function page() {
    const n = NR(), o = niranya(), hp = o ? dengan(o, () => Math.round(o.hp)) : 0; return `<p class="kpk nk_"><span>${n.latih ? '' : 'Skills are used while you play as Nira.  '}Skill points: <b>${state.jp}</b></span></p>${kata ? `<p class="ok rs" role="status">${kata}</p>` : ''}` + berkas('nira', Object.entries(RAMU).map(([k, r]) => { const tahu = n.tahu[k], di = n.slot.indexOf(k); return { id: k, i: k, n: r.n, t: r.nanti ? '' : di >= 0 ? di + 1 : tahu ? beres() : '', c: r.nanti ? 'none' : '', h: `${judulB(k, r.n, `${CAB[r.c]}${r.nanti ? '' : `, ${Math.round(tune[k + '_mp'])} MP`}`)}<p>${r.d()}</p>${r.nanti ? '<p class="dim">Learned at the Salt Pier. That place is still being built.</p>' : tahu ? `<p class="dim">Put it on a skill button:</p><div class="op">${[0, 1, 2].map(i => `<button data-nira="p${i}${k}" class="${di === i ? 'pick' : ''}">${i + 1}</button>`).join('')}</div>` : `<button class="go" data-nira="b${k}" ${state.jp >= tune.nira_biaya ? '' : 'disabled'}>Learn it for ${tune.nira_biaya} skill points</button>${state.jp >= tune.nira_biaya ? '' : '<p class="dim">Skill points come from levelling up.</p>'}`}` }; }));
  }
  function act(d) { if (!d.nira) return 0; const n = NR(), c = d.nira[0], k = d.nira.slice(1); if (c === 'b' && RAMU[k] && !n.tahu[k] && state.jp >= tune.nira_biaya) { state.jp -= tune.nira_biaya; n.tahu[k] = 1; const i = n.slot.indexOf(null); if (i >= 0) n.slot[i] = k; kata = `${RAMU[k].n} dipelajari.`; sfx('evolve'); } else if (c === 'p') { const i = +k[0], id = k.slice(1), j = n.slot.indexOf(id); if (j >= 0) n.slot[j] = n.slot[i]; n.slot[i] = id; kata = ''; sfx('block'); } save(); return 1; }
  return { page, act, lupa() { kata = ''; } };
})();
kedai.PAGE.nira = halNira.page;
