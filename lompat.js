// PROTOTYPE - NOT FOR PRODUCTION
// The jump: over anything lower than the waist, over a cart or a low wall with a second one in the air, never into a place one could not walk to,
// and the blow from the air. Where he lands is settled when he leaves the ground, so nobody lands inside a stone.
'use strict';
const wish = () => { if (FILM) return filmArah(); let x = joy.x + (KEY.d || KEY.arrowright ? 1 : 0) - (KEY.a || KEY.arrowleft ? 1 : 0), z = joy.y + (KEY.s || KEY.arrowdown ? 1 : 0) - (KEY.w || KEY.arrowup ? 1 : 0); const l = Math.hypot(x, z); if (l > 1) { x /= l; z /= l; } return scene === 'play' ? [x, z] : [0, 0]; };
const tallAt = (x, z) => { const B = A.shape, k = B ? cellAt(B, x, z) : -1; return k >= 0 && B.tall[k] === 1; };
const skyAt = (x, z) => { const B = A.shape, k = B ? cellAt(B, x, z) : -1; return k >= 0 && B.sky[k] === 1 && !free3(x, z); }; // an arch does not stop who can walk through it
const overhead = (x, z, two = 0) => Math.abs(x) < A.w - .5 && z < frontZ(x) - .5 && z > backZ(x) + .9 && !(A.shut && A.shut(x, z)) && !(A.gate && !isOpen() && Math.hypot((x - A.gate[0]) / A.gate[2], (z - A.gate[1]) / A.gate[3]) < 1) && !(two ? skyAt : tallAt)(x, z);
const footing = () => { const k = Object.keys(state.f).length + '.' + (A.gate ? +isOpen() : 0); if (A.footKey !== k) { A.footKey = k; A.foot = ground(); } return A.foot; };
// The nearest good landing at or beyond the wanted distance; when a wall is in the way, the last one before it
function landing(ux, uz, want, most, two = 0) {
  const x0 = H.x, z0 = H.z; let open = two && !free3(x0, z0) ? 0 : 1, before = { d: 0, over: 0 }; for (let d = .1; d <= most + .001; d += .1) { const x = x0 + ux * d, z = z0 + uz * d; if (!overhead(x, z, two)) break; const f = free3(x, z); if (!f) open = 0; if (f && (open || footing()(x, z))) { if (d >= want - .05) return { d, over: !open }; before = { d, over: !open }; } } return before;
}
function takeoff() {
  if (H.air) return lompatDua(); if (scene !== 'play' || H.broke > 0 || H.act && !(H.act === 'strike' && H.did)) return; const [x, z] = wish(), l = Math.hypot(x, z), v = (l > .5 && (KEY.shift || joy.far) ? tune.run_speed : tune.hero_speed) * PX * (1 + worn('speed')); let g = { d: 0 }, ux = 0, uz = 0; if (l > .25) { ux = x / l; uz = z / l * .86; g = landing(ux, uz, v * tune.lompat_time, Math.max(tune.lompat_jauh, v * tune.lompat_time)); face(H, x, z); }
  H.act = 'jump'; H.air = 1; H.dua = 0; H.t = 0; H.T = tune.lompat_time + Math.max(0, g.d - 2) * .06; H.from = [H.x, H.z]; H.to = [H.x + ux * g.d, H.z + uz * g.d]; H.push = l > .25 && g.d > .4 ? [ux * v, uz * v] : [0, 0]; H.vx = H.vz = H.kx = H.kz = 0; H.next = 0; sfx('jump'); HERO.kick(0, 1.3); burst(H.x, .05, H.z, 12, '#b9a878', 1.7, { g: 3 }); if (g.over && state.f.kiru) PET.hop = { t: -.14, T: .5, to: [...H.to] };
}
// The second jump, once in the air: a step of light holds for a moment and he pushes off again
function lompatDua() {
  if (scene !== 'play' || H.act !== 'jump' || H.dua || H.t > H.T * .93 || !bayarSp(tune.sp_lompat2)) return; const [x, z] = wish(), l = Math.hypot(x, z), v = (KEY.shift || joy.far ? tune.run_speed : tune.hero_speed) * PX * (1 + worn('speed')), T = tune.lompat2_time, c = ksatria() ? '#ff9a3a' : '#ffe2a0'; let to = H.to, g = null, ux = 0, uz = 0;
  if (l > .25) { ux = x / l; uz = z / l * .86; g = landing(ux, uz, v * T, Math.max(tune.lompat2_jauh, v * T), 1); face(H, x, z); if (g.d > 0) to = [H.x + ux * g.d, H.z + uz * g.d]; else if (free3(H.x, H.z) && footing()(H.x, H.z)) to = [H.x, H.z]; }
  H.dua = 1; H.y0 = H.y; H.from = [H.x, H.z]; H.to = to; H.t = 0; H.T = T; H.push = g && g.d > .4 ? [ux * v, uz * v] : [0, 0]; sfx('jump'); sfx('langkah2'); HERO.kick(0, 1.6); wave(H.x, H.y + .05, H.z, .55, .32); lamp(H.x, H.y, H.z + .3, c, 16, 6, .4); burst(H.x, H.y, H.z, 20, c, 2.2, { g: 1.5, l: .5 }); if (g && g.over && state.f.kiru && !PET.hop) PET.hop = { t: -.12, T: .62, to: [...to], h: 2.2 }; else if (g && g.over && PET.hop) { const h = PET.hop; PET.hop = { t: h.t < 0 ? h.t : 0, T: .62, to: [...to], h: 2.2, y0: PET.y || 0 }; }
}
// Up quickly, hold, and down late, so that what is crossed is really crossed
const naik2 = p => { const h = tune.lompat2_tinggi; if (p < .32) { const u = 1 - p / .32; return h - (h - H.y0) * u * u; } const u = (p - .32) / .68; return h * (1 - u * u * u); };
function plunge() { // the sword comes down with the whole weight of the armour
  if (H.act !== 'jump' || H.t > H.T * .9 || !bayarSp(tune.sp_udara)) return; const f = aim(tune.udara_cari); let to = H.to; if (f) { const x = f.x - H.x, z = f.z - H.z, n = Math.hypot(x, z) || 1; face(H, x, z); const g = landing(x / n, z / n, Math.max(0, n - .95), Math.max(.1, n - .4)); if (g.d > 0 || free3(H.x, H.z)) to = [H.x + x / n * g.d, H.z + z / n * g.d]; } H.tg = f; H.act = 'plunge'; H.t = 0; H.did = 0; H.co = 2; H.y0 = H.y; H.from = [H.x, H.z]; H.to = to; H.push = [0, 0]; sfx('swing'); dim(.35, .35);
}
const RISE = .13, FALL = .15;
function airStep(dt) {
  const go = p => { H.x = H.from[0] + (H.to[0] - H.from[0]) * p; H.z = H.from[1] + (H.to[1] - H.from[1]) * p; };
  if (H.act === 'jump') { const p = Math.min(1, H.t / H.T); go(p); H.y = H.dua ? naik2(p) : tune.lompat_tinggi * 4 * p * (1 - p); if (p < 1) return; H.act = null; touchdown(); H.vx = H.push[0]; H.vz = H.push[1]; sfx('step'); HERO.kick(0, -1.5); burst(H.x, .05, H.z, 12, '#b9a878', 1.8, { g: 3 }); return; }
  if (H.t < RISE + FALL) { const p = H.t / (RISE + FALL), q = Math.max(0, H.t - RISE) / FALL; go(p * p * (3 - 2 * p)); H.y = (H.y0 + .35 * Math.sin(Math.min(1, H.t / RISE) * 1.57)) * (1 - q * q); if (q > .2 && !H.arc) H.arc = .001; return; }
  if (!H.did) { H.did = 1; go(1); touchdown(); sfx('slam'); shake = Math.max(shake, .24); stop = Math.max(stop, .04); HERO.kick(0, -2); const R = tune.udara_luas; ringAt(H.x, H.z + .1, R, .34, '#ffe2a0').soft = 1; burst(H.x, .1, H.z + .1, 34, '#d8bd80', 4.4, { l: .6 }); wave(H.x, .5, H.z, .7, .45); lamp(H.x, 1, H.z + .5, WARM_, 26, 8, .4); mark(H.x, H.z, 1.7, 1, 1); for (const f of foesIn(H.x, H.z, R)) { damage(f, power() * tune.udara_power, H.x, H.z, 5); if (!KIND[f.k].big) stagger(f, tune.udara_limbung); } echo(); }
  if (H.t > RISE + FALL + .27) { H.act = null; if ((H.next || KEY.j || KEY.serang) && scene === 'play') begin('strike'); }
}
function touchdown() { H.y = 0; H.air = 0; H.last = -9; if (!free3(H.x, H.z)) unstick(H); }
// Kiru leaps after him when there was something in between
function petHop(dt) { const P = PET, h = P.hop; if (!h) return 0; h.t += dt; if (h.t < 0) { P.ph = 0; return 1; } if (!h.from) { h.from = [P.x, P.z]; P.act = null; if (Math.abs(h.to[0] - P.x) > .1) P.right = h.to[0] > P.x ? 1 : -1; } const p = Math.min(1, h.t / h.T); P.x = h.from[0] + (h.to[0] - h.from[0]) * p; P.z = h.from[1] + (h.to[1] - h.from[1]) * p; P.y = (h.y0 || 0) * (1 - p) + Math.sin(p * Math.PI) * (h.h || 1.25); P.ph = 0; if (p >= 1) { P.y = 0; P.hop = null; P.stuck = 0; unstick(P); burst(P.x, .05, P.z, 7, '#b9a878', 1.3, { g: 3 }); } return 1; }
// Crouch, push off, top, fall; and for the blow: sword high, blade first, knee down, rising. Four pictures each, front and back
function airPose() { const p = H.t / H.T, n = H.act === 'plunge' ? 8 + (H.t < RISE + FALL * .3 ? 0 : H.t < RISE + FALL ? 1 : H.t < RISE + FALL + .19 ? 2 : 3) : p < .08 && !H.dua || p > .95 ? 0 : p < .22 ? 1 : p < .56 ? 2 : 3; return 'lompat' + (n + (H.back ? 4 : 0)); }
