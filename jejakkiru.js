// PROTOTYPE - NOT FOR PRODUCTION
// How Kiru moves his legs: eight pictures of a walk and eight of a gallop for each body he grows into, seen from the front and from behind.
'use strict';
// The pictures follow the ground he really covers, in play and in a scene alike, so his paws never skate. How far one round of each gait
// carries him, and from what speed he gallops. What a sheet does not hold yet is drawn with his old pictures (tools/langkahkiru.py cuts a new one).
const TAPAK_K = {
  bayi: { jalan: .72, lari: 1.3, dari: 1.5 }, remaja: { jalan: 1.15, lari: 2.25, dari: 2.95 }, dewasa: { jalan: 1.4, lari: 2.8, dari: 3.3 },
  taring: { jalan: 1.45, lari: 3, dari: 3.3 }, perisai: { jalan: 1.2, lari: 2.5, dari: 3.1 }, embun: { jalan: 1.45, lari: 3, dari: 3.4 },
};
const KAKI_K = { x: 0, z: 0, vx: 0, vz: 0, v: 0, u: 0, lari: 0, diam: 9, f: 0, back: 0 };
const tubuhKiru = () => stage() === 2 ? state.w || 'dewasa' : ['bayi', 'remaja'][stage()];
const punyaK = n => { const k = 'pasukankiru' + tubuhKiru(); if (SH[k]) return !!SH[k].b[`${tubuhKiru()}_${n}`]; if (state.f.kiru || FILM) muatPasukan(k); return false; }; // is that picture here? if not, his sheet is on its way
const adaJalan = () => punyaK(KAKI_K.back ? 'bjalan0' : 'jalan0');
function jejakStep(dt) { // once for every picture, before he is drawn
  const K = KAKI_K, P = PET, dx = P.x - K.x, dz = P.z - K.z, d = Math.hypot(dx, dz); K.x = P.x; K.z = P.z; if (!dt) return;
  const loncat = d > Math.max(.7, dt * 16), T = TAPAK_K[tubuhKiru()], h = 1 - Math.exp(-dt * 16); if (loncat) K.vx = K.vz = 0; else { K.vx += (dx / dt - K.vx) * h; K.vz += (dz / dt - K.vz) * h; } K.v = Math.hypot(K.vx, K.vz); // set down somewhere else: that is no step
  const F = P.act === 'leap' ? [P.tx - P.x, P.tz - P.z] : [K.vx, K.vz]; if (Math.hypot(...F) > .5) K.back = -F[1] > Math.abs(F[0]) * (K.back ? .4 : .8) ? 1 : 0; else if (K.back && (loncat || K.diam > 2.4 && !H.back || P.happy > 0 || P.grow > 0)) K.back = 0; // he turns round to look at you, unless you are looking that way yourself
  if (K.v < .22) { K.diam += dt; if (K.diam > .07) { K.u = K.lari = 0; } return; } K.diam = 0; const mundur = dx * P.right < 0 && Math.abs(dx) > Math.abs(dz) * .6, lari = !mundur && K.v > T.dari * (K.lari ? .86 : 1.06) ? 1 : 0; K.lari = lari;
  const u = K.u + (loncat ? 0 : d) / (T[lari ? 'lari' : 'jalan'] * (KIRU.big || 1)) * (mundur ? -1 : 1); if (lari && Math.floor(u) !== Math.floor(K.u) && stage()) burst(P.x - P.right * .5, .05, P.z + .06, 3, '#a8a088', .7, { g: 2, l: .4, s: 3 }); K.u = u; K.f = (Math.floor(u * 8) % 8 + 8) % 8;
}
const melangkahK = () => KAKI_K.diam < .07 && adaJalan() ? `${tubuhKiru()}_${KAKI_K.back ? 'b' : ''}${KAKI_K.lari ? 'lari' : 'jalan'}${KAKI_K.f}` : '';
function punggungK() { // what he does with his back to you, besides walking; '' when the front is to be seen
  const P = PET, b = tubuhKiru(); if (!KAKI_K.back || P.howl > 0 || P.sakit > 0 || P.tahan > 0 || P.happy > 0 || P.grow > 0 || !punyaK('bdiam0')) return '';
  if (P.act === 'leap') return `${b}_${P.t < .16 || P.t > .84 ? 'bdarat' : 'bloncat'}`; if (P.y > .05) return b + '_bloncat'; return clock % 7 > 6.1 && KAKI_K.diam > 1 ? b + '_bekor' : `${b}_bdiam${(clock / 1.7 * 8 | 0) % 8}`;
}
function pakaiLembar(n) { const k = 'pasukankiru' + tubuhKiru(), q = SH[k] && SH[k].b[n] ? SH[k] : lembar(); if (KIRU.b !== q.b) bulu(q); return n; } // his steps are on a sheet of their own
