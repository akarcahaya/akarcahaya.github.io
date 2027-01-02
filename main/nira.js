// PROTOTYPE - NOT FOR PRODUCTION
// Two people on the road. H is always the one who is played; the other one is TIM.lain and fights in a simple way at her or his side.
// A swap only changes which body H is. Everything about blows, breath and skills asks H, so each keeps an own store of blood, MP and SP.
'use strict';
const TIM = { lain: null, jeda: 0, fig: null, botol: [], kabut: [], area: '', wajah: '', tanda: '' };
const ikut_ = () => !!state.f.niraikut, nira_ = () => !!H && H.k === 'nira' && scene !== 'menu', bertiga = () => ikut_() && !UJI && !LAT && !ULANG && !FILM && !(TUA && !TUA.s) && !CEKAL;
const niranya = () => H.k === 'nira' ? H : TIM.lain, palanya = () => H.k === 'nira' ? TIM.lain : H;
const dengan = (o, f) => { const h = H; H = o; try { return f(); } finally { if (H === o) H = h; } }; // does something as the other one
const timLawan = () => ikut_() && !UJI && !LAT && !ULANG ? tune.nira_lawan : 1; // two against them: every foe has more blood
const NR = () => { const n = state.nr ||= { tahu: { ngetah: 1 }, slot: ['ngetah', null, null], latih: 0 }; if (n.jp === undefined) poinSendiri(n); return n; };
// She learns from every fight she walks into, whether or not there is anything left for him to learn: an own way up, and own points
const hargaNira = k => RAMU[k].c === 2 ? tune.nira_puncak : tune.nira_biaya, naikNira = t => tune.nira_xp + tune.nira_xplus * t;
function poinSendiri(n) { // a journey from before: what she had learned was paid out of his points, so those go back to him, and she gets what her road so far is worth
  const f = state.f, pakai = Object.keys(n.tahu).reduce((a, k) => a + (k !== 'ngetah' && RAMU[k] ? hargaNira(k) : 0), 0), awal = f.nlatih ? 2 : 0; n.t = Math.min(tune.nira_tingkat, Math.max(f.arungusai ? 6 : f.karangusai ? 4 : f.dermagausai ? 2 : 0, Math.ceil(Math.max(0, pakai - awal) / 2))); n.xp = 0; n.jp = Math.max(0, n.t * 2 + awal - pakai); state.jp += pakai;
}
function tingkatNira(x) {
  if (!ikut_()) return; const n = NR(); if (n.t >= tune.nira_tingkat) return; n.xp += Math.round(x); let naik = 0; while (n.t < tune.nira_tingkat && n.xp >= naikNira(n.t)) { n.xp -= naikNira(n.t); n.t++; n.jp += 2; naik++; } if (n.t >= tune.nira_tingkat) n.xp = 0; if (!naik) return; save(); const o = niranya() || H; say(o.x, 3.2, o.z, `Nira: +${naik * 2} poin jurus`, '#b8f0a0', 1); ringAt(o.x, o.z, 2, .8, '#a8f0a0').soft = 1; sfx('evolve');
}
// ---- her skills -------------------------------------------------------------------------------------------------------------
const RAMU = {
  ngetah: { n: 'Botol Getah', c: 0, T: .6, at: .45, p: 'botol', d: () => `Racun ${tune.nira_racun} detik pada semua yang terciprat.` },
  napi: { n: 'Botol Api', c: 0, T: .6, at: .45, p: 'botol', d: () => 'Membakar. Pada musuh beracun, racunnya meledak.' },
  nbeku: { n: 'Botol Beku', c: 0, T: .6, at: .45, p: 'botol', d: () => 'Memperlambat. Racun yang beku bertahan dua kali lebih lama, dan api yang beku menjadi uap yang membuat goyah.' },
  nduri: { n: 'Duri Bangkit', c: 1, T: .95, at: .5, p: 'akar', d: () => 'Akar berduri menembus tanah dan menahan semua di dekatnya.' },
  ndaun: { n: 'Lingkar Daun', c: 1, T: .8, at: .45, p: 'angkat', d: () => `Luka kalian berdua berkurang separuh selama ${tune.nira_daun} detik.` },
  nembun: { n: 'Embun Turun', c: 1, T: 1.1, at: .55, p: 'angkat', d: () => `Memulihkan ${pct(tune.nira_embun)} darah kalian berdua.` },
  ngema: { n: 'Gema Tongkat', c: 2, T: 1.15, at: .3, p: 'angkat', d: () => 'Tiga gelombang dari batu di ujung tongkat. Semakin jauh, semakin luas. Musuh yang terkena ketiganya mudah goyah.' },
  nspora: { n: 'Kabut Spora', c: 2, T: .7, at: .45, p: 'botol', d: () => `Kabut selama ${tune.nira_kabut} detik. Musuh di dalamnya sering salah sasaran dan memukul kawannya sendiri. Bos lebih jarang tertipu.` },
  njanji: { n: 'Janji Bertiga', c: 2, T: 1.3, at: .2, p: 'angkat', d: () => 'Paladin, Nira, dan Kiru menyerang bersama. Hanya bisa kalau tidak ada yang rubuh.' },
};
const slotnya = () => nira_() ? NR().slot : state.slot, jurusnya = id => JURUS[id] || RAMU[id];
function niraJurus(i) {
  const id = NR().slot[i], s = RAMU[id]; if (!s || H.cd[id] > 0) return; if (id === 'njanji' && (!TIM.lain || TIM.lain.rubuh || !bertiga())) { say(H.x, 2.7, H.z, 'Janji ini butuh kalian bertiga', '#ffd9c0'); return; } if (!bayarMp(id)) return; H.cd[id] = tune[id + '_wait'] * tune.jeda_jurus * worn('wait', 1); const f = aim(6.5); if (f) face(H, f.x - H.x, f.z - H.z); H.act = 'ramu'; H.cast = id; H.t = H.did = H.next = 0; H.tg = f; H.dir = ahead(f, 3.6); sfx(s.p === 'botol' ? 'swing' : 'skill');
}
function racikan(o, id, d, kuat) { // the moment a skill works; kuat: 1 for the one who is played
  const s = RAMU[id]; if (RACIK2[id]) return RACIK2[id](o, d, kuat); if (id === 'ngema') return gemaTongkat(o, kuat); if (id === 'njanji') return janjiBertiga(o); if (s.p === 'botol') return lemparBotol(o, id, d.px, d.pz, kuat); const dua = [H, TIM.lain].filter(q => q && !q.rubuh);
  if (id === 'nduri') { sfx('slam'); shake = .25; ringAt(o.x, o.z, 3, .4, '#a8d070').soft = 1; for (let i = 0; i < 9; i++) { const a = i * .7, r = 1 + (i % 3) * .8; spike(o.x + Math.cos(a) * r, o.z + Math.sin(a) * r * .75, .8 + (i % 2) * .3); } for (const f of foesIn(o.x, o.z, 3)) { spike(f.x, f.z + .1, KIND[f.k].big ? 1.5 : 1.1); dengan(o, () => damage(f, power() * tune.nduri_kuat * kuat, o.x, o.z, 1.2, kuat < 1 ? 3 : 0)); stagger(f, .9); } }
  else if (id === 'ndaun') { sfx('potion'); for (const q of dua) { q.daun = tune.nira_daun; ringAt(q.x, q.z, 1.3, .5, '#a8e070').soft = 1; burst(q.x, .8, q.z, 24, '#9fe070', 2.4, { g: -.6, l: 1 }); } }
  else { sfx('evolve'); for (const q of dua) dengan(q, () => { const n = Math.round(maxHp() * tune.nira_embun * (kuat < 1 ? .6 : 1)); q.hp = Math.min(maxHp(), q.hp + n); say(q.x, 2.6, q.z, '+' + n, '#9dffc0'); }); for (const q of dua) { beam(q.x, q.z, .5, '#9ff6ff', .6, 7); burst(q.x, 1.6, q.z, 26, '#bff8ff', 1.6, { g: 2, l: 1.1 }); } }
}
// ---- bottles: thrown in an arc, broken where they land ---------------------------------------------------------------------
// ---- the three skills at the top: the echo of the staff, the mist, and the vow -----------------------------------------------
function gemaTongkat(o, kuat = 1) { const x = o.x, z = o.z, A_ = state.area; sfx('skill'); lamp(x, 1.4, z + .4, '#a8f0b0', 26, 8, .9); for (let i = 0; i < 3; i++) later(i * .24, () => { if (state.area !== A_) return; const R = 1.9 + i * 1.15; rune(x, z, R, '#a8f0b0', .5); ringAt(x, z, R, .24, '#c8ffc0').soft = 1; shake = Math.max(shake, .12 + i * .05); sfx(i < 2 ? 'hit' : 'slam'); burst(x, .4, z, 16 + i * 8, '#c0ffb8', 4 + i * 2, { l: .6 }); for (const f of foesIn(x, z, R)) { dengan(o, () => { damage(f, power() * tune.ngema_kuat * kuat, x, z, 2.2, kuat < 1 ? 3 : 0); if (f.hp > 0) guncangPukul(f, power() * .8, 0); }); if (i === 2) stagger(f, 1); } }); }
function janjiBertiga(o) { // the three come from three sides, and the last blow is one
  const L = TIM.lain, f = o.tg && o.tg.hp > 0 ? o.tg : aim(7), A_ = state.area; dim(.5, 1); flash(.25); sfx('evolve'); for (const q of [o, L, PET]) beam(q.x, q.z, .45, '#ffe6a0', .6, 7); if (!f) { say(o.x, 2.7, o.z, 'Tidak ada lawan di dekatmu', '#ffd9c0'); return; }
  const K = KIND[f.k], ada = () => state.area === A_ && f.hp > 0 && scene === 'play', kena = (w, c, n) => { burst(f.x, K.h * .5, f.z, 30, c, 5, { l: .8 }); shake = Math.max(shake, .25); stop = Math.max(stop, .05); dengan(w, () => damage(f, n, w.x, w.z, 1)); }, dekat = (q, s) => { const x = f.x + s * (K.r + .9), p = free3(x, f.z + .15) ? [x, f.z + .15] : near_(x, f.z + .4, .3); q.x = p[0]; q.z = p[1]; q.right = f.x > q.x ? 1 : -1; }; o.safe = Math.max(o.safe, 1.2);
  later(.18, () => { if (!ada() || L.rubuh) return; dekat(L, -1); L.act = 'strike'; L.co = 2; L.t = 0; L.did = 1; L.tg = f; L.back = 0; sfx('swing'); kena(L, '#ffe6a0', dengan(L, power) * tune.njanji_kuat); });
  later(.4, () => { if (!ada()) return; dekat(PET, 1); PET.act = 'leap'; PET.t = 0; PET.did = 1; PET.f = f; PET.tx = PET.x; PET.tz = PET.z; sfx('kiru_gigit', PET); kena(o, '#8ff3ff', petPower() * tune.njanji_kuat); });
  later(.7, () => { if (!ada()) return; sfx('slam'); flash(.35); rays(f.x, 1.1, f.z + .2, 3.2, '#ffe6a0'); beam(f.x, f.z, .9, '#d8ffb0', .7, 9); ringAt(f.x, f.z, 3, .4, '#ffe6a0').soft = 1; const x = f.x, z = f.z; for (const q of foesIn(x, z, 3)) dengan(o, () => { damage(q, power() * tune.njanji_kuat * (q === f ? 1.4 : .8), x, z, 5); if (q.hp > 0) guncangPukul(q, power() * 2, 0); stagger(q, 1.3); }); });
}
function kabutStep(dt) { for (const k of TIM.kabut) { k.t += dt; for (let i = 0; i < 2; i++) if (vr() < dt * 40) { const a = vr() * 6.283, r = Math.sqrt(vr()) * k.r; FX.push({ x: k.x + Math.cos(a) * r, y: .2 + vr() * 1.3, z: k.z + Math.sin(a) * r * .8, vx: (vr() - .5) * .5, vy: .25, vz: 0, t: 0, l: 1.3, g: 0, s: 13, c: lin(vr() < .5 ? '#b8e08a' : '#d8c0f0') }); } for (const f of foesIn(k.x, k.z, k.r)) f.kabut = .35; } TIM.kabut = TIM.kabut.filter(k => k.t < k.T); for (const f of FOES) if (f.kabut > 0) f.kabut -= dt; }
function salahPukul(f) { // a foe in the mist strikes past us, and at times one of its own
  if (!f || !(f.kabut > 0) || rng() > (KIND[f.k].boss ? tune.kabut_bos : tune.kabut_salah)) return 0; say(f.x, KIND[f.k].h + .3, f.z, 'Salah sasaran!', '#d8c0f0', 1); H.safe = Math.max(H.safe, .3); const q = foesIn(f.x, f.z, 2.6).find(q => q !== f); if (q) damage(q, power() * tune.nspora_kuat, f.x, f.z, 2, 3); return 1;
}
const WARNA_ = { nspora: '#c8e0a0', ngetah: '#8fe05a', napi: '#ff9a40', nbeku: '#a8ecff', kecil: '#c8f0a0' };
function lemparBotol(o, k, x, z, kuat) { if (OLES_[k]) NR().botol = k; const l = Math.hypot(x - o.x, z - o.z), m = Math.min(1, 7 / (l || 1)); TIM.botol.push({ k, kuat, x0: o.x + o.right * .5, z0: o.z, x1: o.x + (x - o.x) * m, z1: o.z + (z - o.z) * m, t: 0, T: .24 + Math.min(7, l) * .055, f: k === 'kecil' && kuat < 1 ? o.tg : null }); sfx('dodge'); }
function pecah_(b) {
  const x = b.x1, z = b.z1, o = niranya(), who = b.kuat < 1 ? 3 : 0, w = WARNA_[b.k], R = b.k === 'kecil' ? 1 : tune.nira_luas; sfx('hit'); burst(x, .4, z, b.k === 'kecil' ? 14 : 34, w, 3.4, { l: .7 }); ringAt(x, z, R, .3, w).soft = 1; if (!o) return; TIM.pukul = b.k; if (b.k === 'nspora') { TIM.kabut.push({ x, z, r: 2.8, t: 0, T: tune.nira_kabut }); rune(x, z, 2.8, w, 1.2); } let meletus = 0;
  for (const f of foesIn(x, z, R)) {
    dengan(o, () => damage(f, power() * tune[(b.k === 'kecil' ? 'nira_kecil' : b.k + '_kuat')] * b.kuat, x, z, 1.4, who)); if (f.hp > 0 && ramuKena(f, b.k)) meletus = 1;
  }
  TIM.pukul = ''; if (meletus) { say(x, 2.6, z, 'Meledak!', '#ffe070', 1); sfx('slam'); shake = .35; ringAt(x, z, 2.9, .4, '#ffd060').soft = 1; burst(x, .5, z, 70, '#c8ff60', 6, { l: .9 }); for (const f of foesIn(x, z, 2.9)) dengan(o, () => damage(f, power() * tune.nira_ledak * b.kuat, x, z, 6, who)); }
}
function ramuKena(f, k) { // what a brew does to a foe, and with what is on it already; 1 when it goes up
  const racun = f.nracun > 0, dingin = f.ndingin > 0, panas = f.bakar > 0; let meletus = 0;
  if (k === 'ngetah') f.nracun = tune.nira_racun * (dingin ? 2 : 1);
  else if (k === 'napi') { if (racun) { f.nracun = 0; meletus = 1; } else if (dingin) uap_(f); else f.bakar = 2.6; f.ndingin = 0; }
  else if (k === 'nbeku') { if (panas) { f.bakar = 0; uap_(f); } else { f.ndingin = tune.nira_dingin; if (racun) { f.nracun = Math.min(tune.nira_racun * 2, f.nracun + tune.nira_racun); say(f.x, 2.4, f.z, 'Mengental!', '#c8ffa0', 1); } } }
  return meletus;
}
function uap_(f) { say(f.x, 2.4, f.z, 'Uap!', '#e8f8ff', 1); burst(f.x, 1, f.z, 40, '#e8f8ff', 2.6, { g: -1.4, l: 1.2 }); stagger(f, 1.5); if (KIND[f.k].boss) guncangPukul(f, power() * 2, 0); }
// ---- taking the other one's place -------------------------------------------------------------------------------------------
const tukarBisa = () => scene === 'play' && bertiga() && TIM.lain && !TIM.lain.rubuh && !(TIM.jeda > 0) && !H.air && !['hurt', 'down', 'cast', 'ramu', 'plunge'].includes(H.act) && !ING && !SERANG_;
let SERANG_ = 0;
function pindahTubuh() { const h = H, o = TIM.lain; h.act = null; h.vx = h.vz = h.kx = h.kz = h.gt = h.run = 0; h.antre = null; H = o; H.act = null; H.y = 0; H.loncat = H.rute = null; H.ph = 0; H.still = clock; TIM.lain = h; h.wait2 = .7; TIM.jeda = tune.tukar_jeda; TIM.wajah = ''; dressed = ''; dress(); }
function tukar() {
  if (!ikut_()) return; if (!tukarBisa()) { if (scene === 'play' && TIM.lain && TIM.lain.rubuh) say(H.x, 2.7, H.z, TIM.lain.rubuh > 0 ? 'Berdirilah di dekatnya untuk membangunkan' : 'Ia pulih setelah kamu beristirahat', '#ffd9c0'); return; }
  pindahTubuh(); NR().tukar = (NR().tukar || 0) + 1; sfx('perfect'); ringAt(H.x, H.z, 1.3, .35, H.k ? '#a8e070' : '#ffe2a0').soft = 1; burst(H.x, .5, H.z, 18, H.k ? '#a8e070' : '#ffe2a0', 2.6);
  const f = FOES.filter(q => q.hp > 0 && q.act === 'daze' && dist(q, H) < tune.sambung_jauh).sort((a, b) => dist(a, H) - dist(b, H))[0]; if (f && H.g >= tune.sambung_sp && bayarSp(tune.sambung_sp)) sambungan(f);
}
function sambungan(f) { // whoever comes in on a reeling foe opens with one hard blow
  const o = H, x = f.x - Math.sign(f.x - H.x || 1) * (KIND[f.k].r + .9); SERANG_ = 1; face(H, f.x - H.x, 0); H.act = 'ramu'; H.cast = 'sambung'; H.t = H.did = 0; H.tg = f; H.safe = .5; H.dir = ahead(f, 2); say(f.x, KIND[f.k].h + .5, f.z, 'Serangan sambung!', '#ffe27a', 1);
  later(.24, () => { SERANG_ = 0; if (H !== o) return; if (free3(x, f.z)) { H.x = x; H.z = f.z; } if (f.hp <= 0) return; sfx('slam'); shake = .4; stop = .09; ringAt(f.x, f.z, 2.2, .4, '#fff0b8').soft = 1; burst(f.x, 1, f.z, 50, H.k ? '#b8f080' : '#ffe6a0', 5.5, { l: .9 }); damage(f, power() * tune.sambung_kuat, H.x, H.z, 6); NR().sambung = (NR().sambung || 0) + 1; });
}
function pulangPaladin() { // stories are told about him: when one begins he stands where she stood
  if (!H || H.k !== 'nira' || !TIM.lain || TIM.pisah) return; const { x, z, right, back } = H, p = TIM.lain; pindahTubuh(); Object.assign(H, { x, z, right, back }); if (p.rubuh) { p.rubuh = 0; p.hp = Math.max(p.hp, dengan(p, maxHp) * .25); } const q = near_(x - right * 1.3, z + .4, .3); TIM.lain.x = q[0]; TIM.lain.z = q[1];
}
function rubuhkan() { // the one who is played falls: the other takes over, if there is another
  const o = TIM.lain; if (!bertiga() || !o || o.rubuh) return 0; const h = H; h.hp = 0; pindahTubuh(); h.rubuh = tune.rubuh_waktu; h.bangun = 0; h.act = null; h.flash = 0; H.safe = 1; TIM.jeda = 0; SERANG_ = 0; sfx('die'); shake = .4; banner(h.k ? 'Nira rubuh' : 'Paladin rubuh', `Berdiri di dekatnya ${tune.bangun_waktu} detik untuk membangunkannya`); return 1;
}
function timPulih() { const o = TIM.lain; if (o) { o.rubuh = 0; dengan(o, () => { o.hp = maxHp(); o.mp = maxMp(); }); o.g = tune.guard_max; o.cd = {}; if (!palanya().rubuh) state.mp = state.mpT = palanya().mp; } }
// ---- the one who is not played ----------------------------------------------------------------------------------------------
function timMulai() { const p = near_(H.x - H.right * 1.2, H.z + .5, .3), o = TIM.lain = { k: 'nira', x: p[0], z: p[1], vx: 0, vz: 0, right: H.right, back: 0, ph: 0, act: null, t: 0, hp: 1, g: tune.guard_max, mp: 0, gt: 0, co: 0, y: 0, air: 0, safe: 0, wait: 0, cd: {}, roar: 0, fed: 0, sup: 0, flash: 0, kx: 0, kz: 0, still: clock, wait2: 1 }; dengan(o, () => { const n = NR(); o.hp = Math.max(1, Math.round(maxHp() * (n.hp > 0 ? n.hp : 1))); o.mp = n.mp === undefined ? maxMp() : Math.min(maxMp(), n.mp); }); }
function timStep(dt) {
  if (TIM.st !== state) { TIM.st = state; TIM.lain = null; H.k = undefined; } // a journey was loaded or begun
  if (H.k === undefined && TIM.lain && TIM.lain.k !== 'nira' || !ikut_()) { TIM.lain = null; if (TIM.fig) TIM.fig.hide(); if (!ikut_()) return; } // a journey was loaded
  if (!TIM.lain) { timMulai(); TIM.area = state.area; TIM.jeda = 0; TIM.botol.forEach(b => b.m && b.m.removeFromParent()); TIM.botol = []; TIM.kabut = []; SERANG_ = 0; } const o = TIM.lain; if (TIM.jeda > 0) TIM.jeda -= dt; if (scene !== 'play' && scene !== 'fade' || UJI || LAT || ULANG) pulangPaladin();
  { const n = niranya(), m = dengan(n, maxHp); if (n.hp > m) n.hp = m; const q = NR(); q.hp = +(n.hp / m).toFixed(3); q.mp = +n.mp.toFixed(1); const p = palanya(), pm = dengan(p, maxHp); if (p.hp > pm) p.hp = pm; }
  for (const q of [H, o]) if (q.daun > 0) { q.daun -= dt; if (vr() < dt * 14) { const a = clock * 5 + vr(); FX.push({ x: q.x + Math.cos(a) * .7, y: .5 + vr() * 1.2, z: q.z + Math.sin(a) * .5, vx: -Math.sin(a) * 2, vy: .3, vz: Math.cos(a) * 1.4, t: 0, l: .5, g: 0, s: 5, c: lin('#a8e070') }); } }
  kabutStep(dt); if (H.act === 'ramu') { const s = RAMU[H.cast], T = s ? s.T : .5; H.vx = H.vz = 0; if (s && !H.did && H.t > T * s.at) { H.did = 1; racikan(H, H.cast, H.tg && H.tg.hp > 0 ? ahead(H.tg, 3.6) : H.dir, 1); } if (H.t > T) { H.act = null; H.last = clock; } }
  for (const b of TIM.botol) { b.t += dt; if (b.f && b.f.hp > 0) { const k = Math.min(1, dt * 9); b.x1 += (b.f.x - b.x1) * k; b.z1 += (b.f.z - b.z1) * k; } /* what she throws by herself is well aimed */ if (vr() < .6) burst(b.x0 + (b.x1 - b.x0) * b.t / b.T, 1 + Math.sin(b.t / b.T * Math.PI) * 1.4, b.z0 + (b.z1 - b.z0) * b.t / b.T, 1, WARNA_[b.k], .5, { g: 1 }); if (b.t >= b.T) { pecah_(b); if (b.m) b.m.removeFromParent(); } } TIM.botol = TIM.botol.filter(b => b.t < b.T);
  for (const f of FOES) { if (f.ndingin > 0) f.ndingin -= dt; if (!(f.nracun > 0) || f.hp <= 0) continue; f.nracun -= dt; f.nrt = (f.nrt || 0) + dt; if (vr() < dt * 9) burst(f.x, .9, f.z, 1, '#8fe05a', .8, { g: -1, l: .7 }); if (f.nrt > .7) { f.nrt = 0; dengan(niranya(), () => damage(f, power() * tune.nira_racunkuat, f.x, f.z, 0, 3)); } }
  if (TIM.area !== state.area) { TIM.kabut = []; TIM.diam = null; TIM.pisah = 0; }
  if (TIM.area !== state.area || !o.rubuh && !TIM.diam && Math.hypot(o.x - H.x, o.z - H.z) > 10) { const p = diDermaga(H) ? antreKayu(2) : near_(H.x - H.right * 1.1, H.z + .5, .3); o.x = p[0]; o.z = p[1]; o.act = o.rute = o.loncat = null; o.y = 0; if (o.rubuh > 0 && TIM.area !== state.area) o.rubuh = -1; TIM.area = state.area; }
  if (bertiga() && scene === 'play') kawanAi(o, dt); else { o.ph = 0; o.act = null; }
}
function kawanAi(o, dt) {
  for (const k in o.cd) if (o.cd[k] > 0) o.cd[k] -= dt; o.g = Math.min(tune.guard_max, o.g + tune.guard_back * dt); o.lelah = 0; o.flash = 0;
  if (o.rubuh) { o.ph = 0; if (o.rubuh < 0) return; const dekat = dist(o, H) < 1.5; o.bangun = Math.max(0, (o.bangun || 0) + (dekat ? dt : -dt)); if (dekat && vr() < dt * 20) burst(o.x, .3, o.z, 1, '#ffe27a', 1, { g: -2, l: .8 }); if (o.bangun > tune.bangun_waktu) { o.rubuh = 0; o.hp = Math.round(dengan(o, maxHp) * tune.bangun_darah); sfx('level'); ringAt(o.x, o.z, 1.6, .5, '#ffe27a').soft = 1; say(o.x, 2.5, o.z, 'Bangun!', '#ffe27a', 1); return; } o.rubuh -= dt; const n = Math.ceil(o.rubuh); if (n !== o.hit_) { o.hit_ = n; say(o.x, 2.1, o.z, Math.max(0, n), '#ffb0a0'); } if (o.rubuh <= 0) { o.rubuh = -1; banner(o.k ? 'Nira mundur' : 'Paladin mundur', 'Pulih setelah kamu beristirahat di api unggun'); } return; }
  if (TIM.diam) { o.x = TIM.diam[0]; o.z = TIM.diam[1]; o.ph = o.vx = o.vz = 0; o.act = null; return; } if (diUdara(o, dt)) return; o.wait2 -= dt; const jauh = o.k === 'nira'; let f = null, bd = 8.5; for (const q of FOES) if (q.on && q.hp > 0 && !(q.rebah > 0) && q.in <= 0 && !terkurung(q) && dist(q, H) < 9) { const d = dist(o, q); if (d < bd) { bd = d; f = q; } }
  if (o.act) { // in the middle of a blow
    o.t += dt; if (o.act === 'strike') { const T = dengan(o, swing), p = o.t / T; if (!o.did && p > HIT[o.co]) { o.did = 1; const q = o.tg; if (q && q.hp > 0 && dist(o, q) < 2.4 + KIND[q.k].r) dengan(o, () => damage(q, power() * tune.teman_kuat, o.x, o.z, 1.6, 3)); } if (p >= 1) { o.act = null; o.co = (o.co + 1) % 3; o.wait2 = o.co ? .12 : tune.teman_jeda; } }
    else { const s = RAMU[o.cast] || { T: .6, at: .45 }; if (!o.did && o.t > s.T * s.at) { o.did = 1; const q = o.tg; if (RAMU[o.cast]) racikan(o, o.cast, { px: q ? q.x : o.x, pz: q ? q.z : o.z }, tune.teman_racik); else if (q && q.hp > 0) lemparBotol(o, 'kecil', q.x, q.z, tune.teman_kuat); } if (o.t > s.T) { o.act = null; o.wait2 = tune.teman_jeda * 1.5; } } o.ph = 0; return;
  }
  let tx = H.x - H.right * 1.5, tz = H.z + (o.k ? .7 : -.5), near = .5; if (diDermaga(H)) [tx, tz] = antreKayu(2); if (f) { const d = dist(o, f), dx = f.x - o.x; if (jauh) { if (d < 2.9) { tx = o.x - Math.sign(dx || 1) * 2.5; tz = o.z + (o.z > f.z ? .8 : -.8); near = .2; if (!free3(tx, tz)) { tx = H.x; tz = H.z + .8; } } else if (d > 6.2) { tx = f.x; tz = f.z; near = 5; } else { tx = o.x; tz = o.z; } } else { tx = f.x - Math.sign(dx || 1) * (KIND[f.k].r + .8); tz = f.z + .1; near = .35; } if (o.wait2 <= 0 && (jauh ? d < 6.6 && d > 1 : d < 1.7 + KIND[f.k].r)) { face(o, dx, f.z - o.z); o.back = jauh && f.z < o.z - .9 ? 1 : 0; o.act = jauh ? 'ramu' : 'strike'; o.cast = jauh && temanPilih(o, f, d) || 'kecil'; o.t = o.did = 0; o.tg = f; o.ph = 0; if (!jauh) sfx('swing'); return; } }
  const dx = tx - o.x, dz = tz - o.z, l = Math.hypot(dx, dz); o.run = 0; if (l <= near + (o.ph ? 0 : .45)) { o.ph = 0; o.vx = o.vz = 0; if (f) face(o, f.x - o.x, 0); return; }
  const v = Math.min(l * 3, H.run || l > 4 ? 6.4 : 3.6), q = arah(o, tx, tz, v, dt, tune.kiru_loncat); if (!q) return; o.run = v > 4.4 ? 1 : 0; if (!slide(o, q[0] * v * dt, q[1] * v * dt) && !o.rute) { o.macet = (o.macet || 0) + dt; if (o.macet > 1.2) { const p = near_(H.x - H.right, H.z + .4, .3); o.x = p[0]; o.z = p[1]; o.macet = 0; o.rute = null; } } else o.macet = 0; face(o, q[0], q[1]); o.lurus = Math.abs(q[1]) < .25 ? (o.lurus || 0) + dt : 0; if (o.lurus > .25) o.back = 0; /* a step up the land does not leave her walking sideways with her back to us */ if (f && jauh) o.right = f.x > o.x ? 1 : -1; o.ph += v / (o.run ? tune.run_stride : o.k === 'nira' ? tune.nira_langkah : tune.walk_stride) * 4 * dt;
}
// ---- how she looks ----------------------------------------------------------------------------------------------------------
const AYUN_ = [['tarik', 'tusuk', 'rem'], ['rem', 'sapu', 'rem'], ['tarik', 'sapu', 'tusuk']];
const LARI_N = [0, 1, 2, 4, 5, 6]; // in the two that are left out a planted foot goes forward again: she would limp
const niraPose = o => { const p = niraDepan(o), b = 'nira_b_' + p.slice(5); return o.back && SHEETS.nira[b] ? b : p; }; // turned away from us: the same move, seen from behind
function niraDepan(o) {
  const t = o.t, n = 'nira_'; if (o.rubuh || o.act === 'down') return n + 'lelah'; if (o.act === 'hurt') return n + 'sakit'; if (o.act === 'dodge') return n + 'elak'; if (o.act === 'jump' || o.y > .25) return n + (t < .12 ? 'elak' : 'masuk'); if (o.act === 'plunge') return n + (t < RISE + FALL * .6 ? 'tarik' : 'sapu');
  if (o.act === 'strike' || o.act === 'skill') { const p = t / dengan(o, swing); return n + AYUN_[o.co][p < HIT[o.co] - .06 ? 0 : p < .72 ? 1 : 2]; } if (o.act === 'ramu') { if (o.cast === 'sambung') return n + (t < .24 ? 'masuk' : 'tusuk'); const s = RAMU[o.cast] || { T: .6, at: .45, p: 'botol' }; return n + (s.p === 'botol' ? t < s.T * s.at ? 'ayun' : 'lempar' : s.p); }
  if (o.gt > 0) return n + 'tahan'; if (o.ph) return n + (o.run ? (o.back ? 'plari' : 'lari') + LARI_N[(o.ph * 1.5 | 0) % 6] : (o.back ? 'punggung' : 'jalan') + (o.ph * 4 | 0) % 16); if (TIM.jeda > tune.tukar_jeda - .45 && o !== H) return n + 'mundur'; return n + 'siap' + ((clock / 2.6 + (o === H ? 0 : .4)) * 8 | 0) % 8;
}
function timDraw(dt) { // the Paladin is drawn by the lens itself, whoever is played
  const o = niranya(); if (!ikut_() || !o || FILM || UJI || LAT || ULANG || o.k !== 'nira' || o.rubuh < 0) { if (TIM.fig) TIM.fig.hide(); if (TIM.rasa) TIM.rasa.hide(); } else { const R_ = rasaNira(o), F = R_ ? TIM.rasa ||= new Figure(SC, SH.pasukannirasa) : TIM.fig ||= new Figure(SC, SH.nira), L_ = R_ ? TIM.fig : TIM.rasa; if (L_) L_.hide(); const al = o === H || A.kayu || state.area === 'selat' ? (A.titi ? alas(o, dt) : 0) + angkat(o, dt) : 0; let l = o.vx * .01, q = 0; if (o.act === 'strike' || o.act === 'ramu') { const u = o.t * 4; l = o.right * (u < 1 ? -.08 : .12) * Math.max(0, 1 - Math.abs(u - 1.4) * .5); } else if (o.act === 'dodge') { l = (o.dx || 0) * .22; q = -.06; } else if (o.ph) { q = o.run ? .02 * Math.sin(o.ph * Math.PI) : 0; /* her walking pictures rise and fall by themselves */ l = o.right * .04; } F.move(l, q, dt); F.show(R_ || niraPose(o), o.x, o.y + al, o.z, o.right < 0, al, .6); F.glow(o.flash > .02 ? o.flash * 1.6 : o.act === 'ramu' ? .25 : 0, o.flash > .02 ? '#ff8a70' : '#d8ffb0'); }
  for (const F of [HERO, KIRU, TIM.fig, TIM.rasa]) if (F) F.a.receiveShadow = !SELAT.on; // a figure measures the sun at one point, and aboard that point lies on the edge of the sail's shadow
  for (const b of TIM.botol) { if (!b.m) { b.m = botolNira(b.k); SC.add(b.m); } const p = b.t / b.T; b.m.position.set(b.x0 + (b.x1 - b.x0) * p, 1.1 + Math.sin(p * Math.PI) * 1.5 - p * .8, b.z0 + (b.z1 - b.z0) * p); b.m.rotation.z = -p * 9 * Math.sign(b.x1 - b.x0 || 1); }
}
const BTL_ = {}; function botolNira(k) { const id = k === 'kecil' ? 'ngetah' : k; if (!BTL_[id]) { const [x, y, w, h] = SHEETS.jurusnira[id], c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(SH.jurusnira.im, x, y, w, h, 0, 0, w, h); const t = new D3.CanvasTexture(c); t.colorSpace = D3.SRGBColorSpace; t.magFilter = D3.NearestFilter; BTL_[id] = new D3.MeshBasicMaterial({ map: t, transparent: true, alphaTest: .4, side: D3.DoubleSide }); } const s = k === 'kecil' ? .42 : .62; return new D3.Mesh(new D3.PlaneGeometry(s, s), BTL_[id]); }
// the button: the face of the friend, a line of blood under it
function timTombol() {
  const b = $('tk'), ada = ikut_() && TIM.lain && scene === 'play' && bertiga() && !bigMap; if (b.hidden === !!ada) b.hidden = !ada; if (!ada) return; const o = TIM.lain, w = o.k ? 'nira' : 'aku' + zirah3() + ksatria(); if (TIM.wajah !== w) { TIM.wajah = w; b.style.setProperty('--i', `url(${UI.head(o.k ? NIRA_ : HERO_, 0)[0]})`); b.setAttribute('aria-label', o.k ? 'Ganti ke Nira' : 'Ganti ke Paladin'); }
  const s = [Math.max(0, TIM.jeda / tune.tukar_jeda).toFixed(2), (o.hp / dengan(o, maxHp)).toFixed(2), o.rubuh ? 1 : 0].join(); if (s !== TIM.tanda) { TIM.tanda = s; const [a, h, r] = s.split(','); b.style.setProperty('--w', a); b.style.setProperty('--h', h); b.classList.toggle('kering', r === '1'); }
}
// ---- how it begins ----------------------------------------------------------------------------------------------------------
function niraGabung() {
  talk([[NIRA_, 'Kau lihat ini? Botolnya kosong. Lilinnya masih utuh, dan di bawahnya ada tanda tangan.', 2], [HERO_, 'Dari perahu itu?'], [NIRA_, 'Itu tanda tangan guruku. Ia naik perahu ke selatan waktu aku sebelas tahun. Semua orang bilang lautnya sudah mengambilnya.', 2], [NIRA_, 'Laut tidak bisa menulis, Penjaga.', 1], [HERO_, 'Perahunya cukup untuk dua orang.'], [NIRA_, 'Tiga, kalau yang satu mau duduk di atas karung getah.', 3], [KIRU_, 'Kirr!'], [NIRA_, 'Bagus. Penenun akan menjaga kedaiku. Aku membawa tongkat, tujuh botol, dan firasat buruk. Biasanya cukup.', 0]], () => { flag('niraikut'); NR(); gather_(); sfx('level'); banner('Nira ikut bersamamu', TOUCH_ ? 'Sentuh wajahnya untuk berganti tokoh' : 'Tekan X untuk berganti tokoh'); });
}
function goalTim(W) {
  const f = state.f; if (!f.babtiga || state.area === 'pucuk') return null; if (!f.niraikut) return W('nira', 'Bicaralah dengan Nira. Ia menemukan sesuatu di perahu itu'); if (f.nlatih) return null; const n = NR();
  if ((n.tukar || 0) < 2) return [`Berganti tokoh dengan tombol wajah di layar (${n.tukar || 0}/2)`, null]; return [`Kalahkan monster bersama Nira (${n.latih || 0}/${tune.nira_latih})`, null];
}
function timGugur() { if (!ikut_() || state.f.nlatih) return; const n = NR(); if (++n.latih >= tune.nira_latih) { flag('nlatih'); n.jp += 2; save(); later(1.6, () => banner('Bertiga lebih baik', 'Nira mendapat 2 poin jurus. Pelajari jurusnya di Menu, Nira')); } }
SALAM.nira = (asli => f => f.niraikut ? SALAM.penenun(f) : asli(f))(SALAM.nira || (() => []));
STORY2.push(['niraikut', 'Nira ikut dalam perjalanan'], ['nlatih', 'Belajar bertarung berdua']);
// ---- her page in the menu ---------------------------------------------------------------------------------------------------
const halNira = (() => {
  const bawah = () => Object.keys(RAMU).filter(k => RAMU[k].c < 2 && NR().tahu[k]).length, harga = hargaNira, boleh = k => NR().jp >= harga(k) && (RAMU[k].c < 2 || bawah() >= 4); // the top asks for four skills below it
  let kata = ''; const CAB = ['Ramuan', 'Akar', 'Sambung'];
  function page() {
    const n = NR(), o = niranya(), hp = o ? dengan(o, () => Math.round(o.hp)) : 0; return `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px"><p class="kpk nk_" style="margin:0"><span>Poin jurus Nira: <b>${n.jp}</b></span> <span class="dim">${n.t >= tune.nira_tingkat ? `Tingkat ${n.t}, sudah penuh` : `Tingkat ${n.t} dari ${tune.nira_tingkat}, ${Math.floor(n.xp / naikNira(n.t) * 100)}% ke tingkat berikutnya`}</span></p><div class="op" style="margin:0"><button data-nira="a" style="min-height:34px;padding:4px 12px" class="${n.sendiri === 0 ? '' : 'pick'}">${n.sendiri === 0 ? 'Nira hanya melempar botol kecil' : 'Nira memakai jurusnya sendiri'}</button></div></div>${kata ? `<p class="ok rs" role="status">${kata}</p>` : ''}` + berkas('nira', Object.entries(RAMU).map(([k, r]) => { const tahu = n.tahu[k], di = n.slot.indexOf(k); return { id: k, i: k, n: r.n, t: di >= 0 ? di + 1 : tahu ? beres() : '', c: '', h: `${judulB(k, r.n, `${CAB[r.c]}, ${Math.round(tune[k + '_mp'])} MP`)}<p>${r.d()}</p>${tahu ? `<p class="dim">Pasang di tombol jurus:</p><div class="op">${[0, 1, 2].map(i => `<button data-nira="p${i}${k}" class="${di === i ? 'pick' : ''}">${i + 1}</button>`).join('')}</div>` : `<button class="go" data-nira="b${k}" ${boleh(k) ? '' : 'disabled'}>Pelajari, ${harga(k)} poin jurus</button>${r.c === 2 && bawah() < 4 ? `<p class="dim">Kuasai dulu 4 jurus Ramuan atau Akar (${bawah()}/4).</p>` : ''}${n.jp >= harga(k) ? '' : '<p class="dim">Nira mendapat poin dari setiap pertarungan yang ia ikuti, juga saat level Paladin sudah penuh.</p>'}`}` }; }));
  }
  function act(d) { if (!d.nira) return 0; const n = NR(), c = d.nira[0], k = d.nira.slice(1); if (c === 'a') { n.sendiri = n.sendiri === 0 ? 1 : 0; kata = n.sendiri ? 'Saat kamu memegang Paladin, Nira sesekali memakai jurus di tombolnya, dengan MP miliknya.' : ''; sfx('block'); } else if (c === 'b' && RAMU[k] && !n.tahu[k] && boleh(k)) { n.jp -= harga(k); n.tahu[k] = 1; const i = n.slot.indexOf(null); if (i >= 0) n.slot[i] = k; kata = `${RAMU[k].n} dipelajari.`; sfx('evolve'); } else if (c === 'p') { const i = +k[0], id = k.slice(1), j = n.slot.indexOf(id); if (j >= 0) n.slot[j] = n.slot[i]; n.slot[i] = id; kata = ''; sfx('block'); } save(); return 1; }
  return { page, act, sisa: () => Object.keys(RAMU).some(k => !NR().tahu[k] && boleh(k)) ? NR().jp : 0, lupa() { kata = ''; } };
})();
kedai.PAGE.nira = halNira.page;
