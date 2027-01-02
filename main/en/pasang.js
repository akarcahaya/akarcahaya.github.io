// PROTOTYPE - NOT FOR PRODUCTION
// What the tide brings: a crab that hides behind somebody's door, a hermit in a bottle crusted with salt, an eel still wearing
// the net that caught it, and a jellyfish that swallowed a lamp. Each asks for the two of them: a back to strike, a bottle to throw.
'use strict';
Object.assign(TENTARA, {
  pintuan: { s: 'laut', r: .95, h: 2.7, es: 4, wide: 1.1, big: 1, n: 'Door Crab', b: 'inti', u: 'batu', g: ['kepiting', .78, 1], d: [1.3, 1.9], a: 2.5, j: 1.5 },
  botolan: { s: 'laut', r: .85, h: 2.3, es: 3, wide: 1.1, big: 1, n: 'Bottle Hermit', b: 'duri', u: 'batu', g: ['kepiting', 1.2, .85], d: [1.3, 2.6], a: 3, j: 1.4 },
  belutjala: { s: 'laut', r: .7, h: 2.5, es: 3, wide: 1, n: 'Net Eel', b: 'taring', u: 'daging', g: ['belut', 1.1, .95], d: [3, 4.8], a: 5.4, j: 1.7 },
  lenteraan: { s: 'laut', r: .6, h: 3, es: 3, wide: .8, n: 'Drowned Lantern', b: 'getah', u: 'roh', g: ['hantu', 1.3, .8], d: [4, 6.2], a: 6.8, j: 2, bantu: 1, terbang: 1 },
});
Object.assign(JURUS_, {
  pintuan: { siap: (f, w) => { const n = Math.hypot(H.x - f.x, H.z - f.z) || 1, m = Math.min(n, 1.7); f.sx = f.x + (H.x - f.x) / n * m; f.sz = f.z + (H.z - f.z) / n * m; f.ring = ringAt(f.sx, f.sz, 1.7, w, '#ffb070'); }, lepas: () => sfx('heavy'), jalan: (f, dt, d, dmg) => { if (!f.did && f.t > .08) { f.did = 1; if (f.ring) f.ring.dead = 1; sfx('slam'); shake = Math.max(shake, .22); ringAt(f.sx, f.sz, 1.7, .3, '#e8c8a0').soft = 1; burst(f.sx, .1, f.sz, 24, '#d8b088', 4); kena(f, 1.7, dmg, f.sx, f.sz); } return f.t > 1.25; } },
  botolan: { siap: (f, w) => { f.ring = ringAt(f.x, f.z, 2, w, '#7ab8ff'); }, lepas: f => { f.capit = 0; }, jalan: (f, dt, d, dmg) => { if (f.t < .7) slide(f, f.ax * 4.2 * dt, f.az * 4.2 * dt); const k = f.t / .24 | 0; if (k < 3 && k >= f.capit) { f.capit = k + 1; sfx('bite', f); burst(f.x + f.right * 1.1, .7, f.z + .1, 10, '#9fd0ff', 3, { l: .4 }); if (d < 1.9) kena(f, 1.9, dmg * .55); } return f.t > 1.1; } },
  belutjala: { siap: f => garisKe(f, 5, '#5fb8b0'), lepas: f => sfx('swing3', f), jalan: (f, dt, d, dmg) => { if (f.t < .42) { slide(f, f.ax * 12 * dt, f.az * 12 * dt); burst(f.x - f.ax, .5, f.z - f.az, 1, '#9fe0e0', 1.6, { g: 3 }); } if (!f.did && f.t < .46 && d < 1.35) { f.did = 1; const h = H.hp; wound(dmg, f.x, f.z, f); if (H.hp < h && H.hp > 0) terjaring(); } return f.t > 1.15; } },
  lenteraan: { lepas: (f, a, dmg) => { sfx('shot'); for (const q of [-.34, 0, .34]) orb(f, 1.9, a + q, 3.6, dmg * .8, '#ffc870', 4, 1.3); }, mantra: (f, dmg) => { sfx('beku_', f); for (let i = 0; i < 3; i++) blast(H.x + (i ? (rng() - .5) * 3 : 0), H.z + (i ? (rng() - .5) * 2 : 0), 1.5, .8 + i * .22, dmg * 1.15, '#9ff0ff'); }, mau: () => terendam(H.x, H.z), kata: 'The water is hissing!', c: '#9ff0ff' }, // it sends its light through the water: get out
});
for (const k of ['pintuan', 'botolan', 'belutjala', 'lenteraan']) { const T = TENTARA[k]; KIND[k] = { s: 'pasukan' + T.s, i: 0, r: T.r, h: T.h, es: T.es, wide: T.wide, n: T.n, ...(T.big ? { big: 1 } : {}) }; BAHAN[k] = T.b; BAHAN_BUNYI[k] = T.u; SERU_[k] = T.g; seruKan(k); TOKOH[k] = [tentaraStep, tentaraPose]; }
LEMBARAN.dermaga = ['laut'];
// ---- the crust of salt: only a bottle really breaks it --------------------------------------------------------------------
tentaraTahan = (asli => (f, n, x, who) => {
  if (f.k !== 'botolan' || !(n > 0) || f.hp <= 0) return asli(f, n, x, who); if (f.kerak === undefined) f.kerak = tune.botolan_kerak; if (f.kerak <= 0) return n;
  const b = TIM.pukul; f.kerak -= b ? b === 'kecil' ? 1 : 2 : !who && ['berat', 'cast', 'plunge', 'skill'].includes(H.act) ? .5 : 0;
  if (f.kerak <= 0) { f.act = 'daze'; f.dz = 2.2; f.t = 0; if (f.ring) f.ring.dead = 1; sfx('crit', f); sfx('beku_', f); shake = Math.max(shake, .2); burst(f.x, 1.3, f.z + .2, 50, '#8fe0a0', 5, { l: .9 }); burst(f.x, 1.3, f.z + .2, 24, '#f4f0e0', 4, { l: .8 }); say(f.x, 3, f.z, 'The bottle cracked!', '#c8ffc0', 1); return n; }
  sfx('block', f); burst(f.x, 1.2, f.z + .2, 8, '#f4f0e0', 2.6); if (!(clock - f.kataB < 1.4)) { f.kataB = clock; say(f.x, 3, f.z, b ? 'The salt crust is cracking' : 'Salt crust! Use Nira\'s bottles', b ? '#c8ffc0' : '#e8e0c8'); } return n * tune.botolan_sisa;
})(tentaraTahan);
// ---- the net: slow until it is shaken off ------------------------------------------------------------------------------------
function terjaring() { if (TIPU_) return; H.jala = tune.jala_lama; say(H.x, 2.9, H.z, 'Caught in a net! Dodge to break free', '#e8d0a0', 1); sfx('rustle'); }
const jaring_ = (() => { let M = null; return o => { if (!M) { const B = []; for (let i = 0; i <= 8; i++) for (const s of [-1, 1]) for (let k = 0; k < 10; k++) for (const j of [k, k + 1]) { const a = (i * 4.5 + s * j * 4.5) * 3.14159 / 18, y = j / 10; B.push(Math.cos(a) * (.62 - y * .14), .1 + y * 1.5, Math.sin(a) * (.5 - y * .12)); } const g = new D3.BufferGeometry(); g.setAttribute('position', new D3.Float32BufferAttribute(B, 3)); M = new D3.LineSegments(g, new D3.LineBasicMaterial({ color: '#d8b47a' })); M.frustumCulled = false; SC.add(M); } M.visible = !!o; if (o) { M.position.set(o.x, o.y || 0, o.z); M.rotation.y = Math.sin(clock * 9) * .15; } }; })();
pasukanStep = (asli => dt => { asli(dt); for (const o of [H, TIM.lain]) if (o && o.jala > 0) { o.jala -= dt; if (o.act === 'dodge' || o.hp <= 0) { o.jala = 0; burst(o.x, .9, o.z, 16, '#d8b47a', 3); } } const o = [H, TIM.lain].find(q => q && q.jala > 0); if (o || jaring_.on) { jaring_(o); jaring_.on = !!o; } })(pasukanStep);
