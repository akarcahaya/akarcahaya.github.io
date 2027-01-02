// PROTOTYPE - NOT FOR PRODUCTION
// Ceruk Jamur: the quiet game of chapter one. Behind the back wall of Rawa Spora five tall mushrooms try to remember a lullaby.
// A spark goes from cap to cap; whoever touches the caps in the same order gives the song back, and Kiru does the jumping.
// Every verse is longer and quicker, and has a trick of its own. After the sixth the song is whole; the long song goes on for as long as the ear holds.
// MAIN_: lands that are games. Each has step, draw, hud, spots, bersih and pulang (the land one wakes up in). The shared files only ask this table.
'use strict';
const MAIN_ = {}, mainDi = () => MAIN_SINI || MAIN_[state && state.area]; const diMain = () => !!(state && (mainDi() || state.area === 'selat')); let MAIN_SINI = null; // MAIN_SINI: a game played in the middle of an ordinary land
const CERUK = { on: 0, fase: '', t: 0, babak: 1, nyawa: 3, urut: [], i: 0, sisa: 0, tempat: [0, 1, 2, 3, 4], asal: null, goyang: [0, 0, 0, 0, 0], nyala: [0, 0, 0, 0, 0], tangan: 0, K: null, kunang: null, tukar: 0, pos: 1, baru: 0 };
const PINTU_CERUK = [6.9, -6.5], NADA_C = [57, 60, 62, 64, 67], WARNA_C = ['#4fe8d8', '#6ca0ff', '#b88cff', '#ff8cc4', '#ffc65a'], TINGGI_C = [2.7, 2.35, 2, 1.68, 1.4], LETAK_C = [[-6.3, 2.5], [-3.25, .75], [0, .15], [3.25, .75], [6.3, 2.5]], RUMAH_C = [1.6, 2.7];
const BAIT_C = [ // n: how many notes; v: seconds from one to the next; tukar: they change places; gelap: no light; balik: backwards
  null, { n: 3, v: .66 }, { n: 4, v: .6 }, { n: 5, v: .54 }, { n: 5, v: .54, tukar: 2, s: 'Mereka akan bertukar tempat. Ikuti warnanya' }, { n: 6, v: .5, gelap: 1, s: 'Tanpa cahaya. Lihat siapa yang bergoyang' }, { n: 6, v: .48, balik: 1, s: 'Nyanyikan mundur, dari nada terakhir' }];
const baitC = n => BAIT_C[n] || { n: Math.min(24, n), v: Math.max(.3, .48 - (n - 6) * .02), ...[{ s: 'Nyanyian panjang' }, { tukar: 3, s: BAIT_C[4].s }, { gelap: 1, s: BAIT_C[5].s }, { balik: 1, s: BAIT_C[6].s }][(n * 7 + 1) % 4] };
LANDS.ceruk = {
  name: 'Ceruk Jamur', sub: 'Lagu yang lupa kelanjutannya', seed: 1187, bio: 'kabut', w: 11, z0: -2.4, z1: 9, damai: 1, build: S => bangunCeruk(S),
  gold: LANDS.rawa.gold, dirt: LANDS.rawa.dirt, sun: ['#8fd6ff', 1.5], sky: ['#4f7fa8', '#1a2c38', 1.3], back: '#081a22', haze: [.07, .17, .22], shaft: [.35, .7, .9], fog: .5, mote: [.7, 1.7, 1.9], leafy: '#4f9a9a',
  ponds: [{ x: 0, z: 5.5, rx: 4.3, rz: 1.7 }], paths: [], exits: [], start: [-6.2, 6.3], bare: [[0, 2.5, 1]], keep: [[0, 1, 9]], packs: [], wild: 11, chests: [], lore: [],
};
TINGKAT.ceruk = 11; THINGS.ceruk = []; BASAH_.ceruk = .5; KUNANG_DI.ceruk = [26, '#8affee']; if (!RONA_DI.ceruk && RONA_DI.rawa) RONA_DI.ceruk = RONA_DI.rawa;
Object.assign(SFX, Object.fromEntries(NADA_C.map((m, i) => ['ceruk' + i, (t, o) => { nada('saron', m + 12, t, 1.5, .2, o); nada('marimba', m, t, .9, .3, o); voice(nt(m + 12), t, .9, 'sine', .07, o, { a: .02 }); }])), {
  ceruk_salah: (t, o) => { nada('marimba', 50, t, .5, .26, o); nada('marimba', 51, t + .07, .6, .24, o); hiss(t, .3, .05, 500, o, 'lowpass'); }, ceruk_benar: (t, o) => { [69, 72, 76, 81].forEach((m, i) => nada('saron', m, t + i * .075, .9, .15, o)); } });
// ---- the place ------------------------------------------------------------------------------------------------------------------
function pintuCeruk(S) { // in the back wall of the marsh: two mushrooms that lean together over a low dark opening
  const [x, z0] = PINTU_CERUK, z = z0 - .9; put(S, tube([[x - 1.5, -.3, z + .2], [x - 1.35, 1.2, z], [x - .5, 2.35, z - .1], [x + .5, 2.35, z - .1], [x + 1.35, 1.2, z], [x + 1.5, -.3, z + .2]], [.42, .34, .3, .3, .34, .42], 10, { rough: .3 }), M_.bark);
  const lubang = put(S, new D3.PlaneGeometry(2.7, 2.3), new D3.MeshBasicMaterial({ color: '#020a0e' }), 0); lubang.position.set(x, 1.05, z - .02); shroom(S, x - 2, z + .7, 1.9, 1); shroom(S, x + 2, z + .75, 1.6, 2); shroom(S, x + .55, z + .35, .5, 0); shroom(S, x - .6, z + .4, .38, 2); lampLight(S, x, .9, z + .9, '#7fe8ff', 7, 5);
}
function jamurLagu(S, i) { // one of the five: everything in a group of its own, so that it can sway, duck and wander
  const G = new D3.Group(), h = TINGGI_C[i], r = .78 + h * .2, map = capTex(WARNA_C[i]), cm = new D3.MeshLambertMaterial({ map, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: .3 }), bm = new D3.MeshBasicMaterial({ color: lin(WARNA_C[i]) }), T = new D3.Group(); G.userData.live = 1;
  const batang_ = new D3.Mesh(tube([[0, -.1, 0], [.05, h * .45, 0], [0, h * .95, 0]], [.34, .2, .25], 9), shroom.s); const topi = new D3.Mesh(new D3.SphereGeometry(r, 18, 8, 0, 6.2832, 0, Math.PI * .5), cm), bawah = new D3.Mesh(new D3.CircleGeometry(r * .97, 18), bm); topi.scale.y = .62; bawah.rotation.x = Math.PI / 2; bawah.position.y = .01; topi.castShadow = batang_.castShadow = true; T.add(topi, bawah); T.position.y = h * .93;
  for (let k = 0; k < 7; k++) { const a = k / 7 * 6.283, b = new D3.Mesh(new D3.SphereGeometry(.05, 5, 4), bm); b.position.set(Math.cos(a) * r * .86, -.16 - (k % 3) * .11, Math.sin(a) * r * .86); T.add(b); }
  G.add(batang_, T); S.add(G); const l = lampLight(S, 0, h * .7, 0, WARNA_C[i], 3, 6.5); return { G, T, batang: batang_, cm, bm, l, h, r, c: lin(WARNA_C[i]) };
}
function bangunCeruk(S) {
  const K = KIT.rawa; K.siap(); bahanRumah(); terrain(S); const J = WARNA_C.map((_, i) => jamurLagu(S, i));
  for (const [x, z, r] of [[-10.6, -.6, 1.1], [10.8, -.9, 1.15], [-7.2, -3.6, .8], [7.6, -3.8, .8]]) giant(S, x, z, r, 10); put(S, tube([[-11, 3.4, -2.6], [-6, 5.6, -3.2], [0, 6.1, -3.6], [6, 5.5, -3.2], [11, 3.2, -2.6]], [.6, .42, .34, .42, .6], 10, { rough: .28, n: 26 }), M_.bark);
  for (let i = 0; i < 9; i++) { const x = -8 + i * 2 + dr() * .7, y = 5.7 - Math.abs(x) * .18 - .6 - dr() * 1.1, m = glowM(WARNA_C[i % 5], 1.1); put(S, tube([[x, y + 1.9, -3.1], [x + .05, y, -3]], [.03, .02], 5), M_.bark); const b = put(S, new D3.SphereGeometry(.13, 8, 6), m, 0); b.position.set(x + .05, y, -3); }
  let i = 0; for (let x = -A.w - 6; x < A.w + 6; x += .98, i++) { K.kaki(S, x, i); if (Math.abs(x) > 2.6) K.teras(S, x + .3, i); K.atas(S, x + .5, i); if (i % 3 === 0) K.jauh(S, x, i / 3); } for (const s of [-1, 1]) for (let z = -2, k = 0; z < 9.4; z += 1.3, k++) { K.tepi(S, s * (10.9 + dr() * .5), z, s, .6, k); if (k % 2) shroom(S, s * (9.2 + dr()), z, .6 + dr() * .7, k % 3); }
  for (const [x, z, h, c] of [[-8.6, .4, 1.5, 1], [8.7, .2, 1.7, 2], [-4.9, -1.3, .9, 0], [1.7, -1.5, .8, 1], [4.9, -1.4, 1, 0], [-1.6, -1.4, .7, 2], [-8.2, 8, .7, 2], [8.4, 7.8, .9, 0], [3.9, 8.2, .5, 1]]) shroom(S, x, z, h, c);
  for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283; stoneAt(S, Math.cos(a) * 4.9, 5.5 + Math.sin(a) * 2.15, .16 + dr() * .2, k); } flowers(S, [[-7.4, 4.6, 1.3, 18], [7.3, 5, 1.3, 18], [0, 2.6, 1.5, 12]], ['#a8ffe4', '#d9b8ff']);
  const kunang = new D3.Group(), inti = new D3.Mesh(new D3.SphereGeometry(.13, 10, 8), glowM('#fff6d0', 3)); kunang.userData.live = 1; kunang.add(inti); S.add(kunang); const lk = lampLight(S, 0, 3, 1, '#fff0c0', 0, 5); flush(S); return { ceruk: { J, kunang, lk }, lids: [], runes: [] };
}
// ---- the game -------------------------------------------------------------------------------------------------------------------
const diCeruk = i => LETAK_C[CERUK.tempat[i]], faseC = (k, t) => { CERUK.fase = k; CERUK.t = t; };
function mulaiCeruk() { // the first time it is told, afterwards it is only sung
  const C = CERUK; Object.assign(C, { on: 1, babak: 1, nyawa: 3, urut: [], i: 0, tempat: [0, 1, 2, 3, 4], asal: null, pos: 1, gagal: 0, K: { x: RUMAH_C[0], y: 0, z: RUMAH_C[1], di: -1, u: 1, a: null }, goyang: [0, 0, 0, 0, 0], nyala: [0, 0, 0, 0, 0], tamat: 0, pindah: null, kunang: null, sudah: 0, luput: 0, tukar: 0, sabar: 0, tangan: 0 }); pulangPaladin(); if (ikut_() && !TIM.lain) timMulai(); TIM.area = 'ceruk'; FOES = []; PET.happy = 0; document.body.classList.add('berlayar', 'tanpapad'); faseC('masuk', 1.4); berdiriC();
}
function berdiriC() { // the big ones watch from the edge of the water
  H.x = -6.3; H.z = 6.4; H.y = 0; H.vx = H.vz = 0; H.right = 1; H.back = 1; H.ph = 0; H.act = null; H.moving = false; const K = CERUK.K, o = TIM.lain; if (o) { o.x = 6.5; o.z = 6.3; o.y = 0; o.right = -1; o.ph = 0; o.act = null; o.vx = o.vz = 0; } PET.x = K.x; PET.y = K.y; PET.z = K.z; PET.ph = 0; PET.act = null; PET.tumpu = K.u >= 1 ? 1 : 0;
}
function susunBait(n) { const B = baitC(n), U = []; while (U.length < B.n) { const k = rng() * 5 | 0; if (U.length && k === U.at(-1) && rng() < .75 || U.length > 1 && k === U.at(-1) && k === U.at(-2)) continue; U.push(k); } CERUK.urut = U; CERUK.i = 0; }
function bunyiC(i, kuat, diam) { const C = CERUK; C.goyang[i] = 1; if (!diam) { C.nyala[i] = 1; const [x, z] = diCeruk(i); ringAt(x, z + .2, 1.5, .5, WARNA_C[i]).soft = 1; burst(x, TINGGI_C[i] + .5, z + .2, kuat ? 16 : 8, WARNA_C[i], kuat ? 2.4 : 1.4, { l: 1.1, g: -.4 }); if (kuat) ringAt((x * .55), 5.4, .5, .5, WARNA_C[i]).soft = 1; } sfx('ceruk' + i); }
function lompatC(i) { // from wherever he is, in one leap
  const K = CERUK.K, [x, z] = i < 0 ? RUMAH_C : diCeruk(i); K.a = [K.x, K.y, K.z]; K.b = [x, i < 0 ? 0 : TINGGI_C[i] * .93 + (.78 + TINGGI_C[i] * .2) * .56, z + (i < 0 ? 0 : .34)]; K.di = i; K.u = 0; K.T = i < 0 ? .42 : tune.ceruk_lompat; K.jadi = 0; if (Math.abs(x - K.x) > .2) PET.right = x > K.x ? 1 : -1;
}
function tekanC(i) { // a cap was touched
  const C = CERUK; if (state.area !== 'ceruk' || scene !== 'play' || i < 0 || i > 4) return; if (C.fase !== 'ulang') { if (C.fase === 'masuk' || C.fase === 'jeda') return; if (C.fase === 'dengar') C.sabar = .8; return; }
  const B = baitC(C.babak), U = B.balik ? C.urut.slice().reverse() : C.urut; lompatC(i); bunyiC(i, 1); C.tangan = 1;
  if (U[C.i] !== i) { C.nyawa--; C.luput = 1; faseC('salah', 1.35); return; } C.i++; C.sisa = sabarC(); if (C.i >= U.length) faseC('benar', 1.25);
}
const sabarC = () => Math.max(tune.ceruk_sabar_min, tune.ceruk_sabar - CERUK.babak * .16);
function kerukStep(dt) { // Kiru in the air, and the caps that give way under him
  const K = CERUK.K; if (K.u < 1) { K.u = Math.min(1, K.u + dt / K.T); const u = K.u; K.x = lerp(K.a[0], K.b[0], u); K.z = lerp(K.a[2], K.b[2], u); K.y = lerp(K.a[1], K.b[1], u) + Math.sin(u * Math.PI) * 1.15; if (u >= 1 && K.di >= 0) { CERUK.tekan_ = K.di; CERUK.goyang[K.di] = 1; } }
}
function cerukStep(dt) {
  const C = CERUK; if (!C.on) mulaiCeruk(); serbukStep(dt); for (const r of RING) r.t += dt; RING = RING.filter(r => r.t < r.warn); if (BAN && (BAN.t += dt) > 2.4) BAN = null; for (let i = 0; i < 5; i++) { C.goyang[i] = Math.max(0, C.goyang[i] - dt * 1.5); C.nyala[i] = Math.max(0, C.nyala[i] - dt * 2.1); } kerukStep(dt); berdiriC(); if (C.sabar > 0) C.sabar -= dt;
  if (scene !== 'play') return; C.t -= dt; const B = baitC(C.babak);
  if (C.fase === 'masuk') { if (!state.f.ceruk_) { flag('ceruk_'); return talk([['', 'Lima jamur menyala bergantian. Seperti seseorang yang mencoba mengingat sebuah lagu.'], [KIRU_, 'Piip?'], [HERO_, 'Ia selalu berhenti di tempat yang sama. Ia lupa kelanjutannya.'], ['', 'Kiru sudah mengambil ancang-ancang. Tampaknya ia mau jadi palunya.']], () => faseC('masuk', .5)); } if (C.t <= 0) { susunBait(C.babak); faseC('jeda', .9); if (B.s) banner(`Bait ${C.babak}`, B.s); } }
  else if (C.fase === 'jeda') { if (C.t <= 0) { C.i = 0; faseC('dengar', .01); } }
  else if (C.fase === 'dengar') { if (C.t <= 0) { if (C.i < C.urut.length) { const k = C.urut[C.i++]; bunyiC(k, 0, B.gelap); C.kunang = k; C.t = B.v; } else if (B.tukar) { C.kunang = null; C.tukar = B.tukar; faseC('tukar', .01); } else giliranC(); } }
  else if (C.fase === 'tukar') { if (C.t <= 0) { if (C.pindah) { C.pindah = null; } if (C.tukar-- > 0) { let a = rng() * 5 | 0, b = rng() * 5 | 0; if (a === b) b = (a + 2) % 5; const A_ = C.tempat[a], B_ = C.tempat[b]; C.pindah = { a, b, A: LETAK_C[A_], B: LETAK_C[B_] }; C.tempat[a] = B_; C.tempat[b] = A_; C.t = tune.ceruk_tukar; sfx('dodge'); } else giliranC(); } }
  else if (C.fase === 'ulang') { C.sisa -= dt; if (C.sisa <= 0) { C.nyawa--; C.luput = 2; faseC('salah', 1.35); } }
  else if (C.fase === 'salah') { if (C.luput) { sfx('ceruk_salah'); shake = Math.max(shake, .12); say(C.K.x, 4, C.K.z, C.luput > 1 ? 'Terlalu lama' : 'Bukan itu', '#ffb0a0'); C.luput = 0; lompatC(-1); } if (C.t <= 0) { if (C.nyawa > 0) { C.i = 0; faseC('jeda', .5); } else habisC(); } }
  else if (C.fase === 'benar') { if (!C.sudah) { C.sudah = 1; sfx('ceruk_benar'); PET.happy = .9; for (let i = 0; i < 5; i++) { C.nyala[i] = 1; C.goyang[i] = .6; } if (C.babak > (state.nyanyi || 0)) { state.nyanyi = C.babak; C.baru = 1; save(); } } if (C.t <= 0) { C.sudah = 0; lompatC(-1); if (C.babak === 6) return utuhC(); C.babak++; if (C.babak === 4) { C.pos = 4; C.nyawa = 3; } susunBait(C.babak); const N = baitC(C.babak); banner(`Bait ${C.babak}`, N.s || `${N.n} nada`); faseC('jeda', N.s ? 1.9 : 1.1); } }
  lookAround();
}
function giliranC() { CERUK.kunang = null; CERUK.i = 0; CERUK.sisa = sabarC() + .6; faseC('ulang', 0); }
function ulangiC(n) { const C = CERUK; C.babak = n; C.nyawa = 3; C.pos = n; C.pindah = null; C.sudah = C.luput = 0; susunBait(n); faseC('jeda', .9); const B = baitC(n); banner(`Bait ${n}`, B.s || `${B.n} nada`); }
function habisC() { const C = CERUK, n = C.babak > 6 ? 1 : C.pos; faseC('jeda', 9); pilih(C.babak > 6 ? `Nyanyian panjang berhenti di bait ${C.babak}. Terpanjang: ${Math.max(C.babak - 1, state.nyanyi || 0)}` : 'Lagunya terputus lagi', [['Nyanyikan lagi', `Dari bait ${n}`, () => ulangiC(n)], ['Kembali ke rawa', 'Jamurnya akan tetap menunggu', pulangC]]); }
function utuhC() { // the sixth verse: the song is whole
  const f = state.f, mula = !f.ceruk; f.ceruk = 1; const k = mula ? coins(240) : 0; if (mula) state.jp++; save(); sfx('fuse'); flash(.3); for (const [x, z] of LETAK_C) burst(x, 2.6, z, 26, '#c8fff0', 2.6, { l: 1.6, g: -.5 }); faseC('jeda', 1);
  const lanjut = () => pilih(mula ? `Lagunya utuh. Hadiah: 1 poin jurus dan ${k} keping` : 'Lagunya utuh', [['Nyanyian panjang', 'Bait demi bait, sampai telingamu menyerah', () => { ulangiC(7); }], ['Kembali ke rawa', 'Boleh datang lagi kapan saja', pulangC]]);
  if (mula) talk([['', 'Lagu itu utuh. Di luar, seluruh rawa menarik napas, lalu mengembuskannya pelan-pelan.'], [HERO_, 'Lagu tidur. Jadi ini yang dicari Ibu Spora setiap malam.'], [KIRU_, 'Piip!', 3]], lanjut); else lanjut();
}
const pulangC = () => travel('rawa', PINTU_CERUK[0], PINTU_CERUK[1] + 1.3);
function bersihCeruk() { CERUK.on = 0; CERUK.fase = ''; PET.tumpu = 0; PET.y = 0; document.body.classList.remove('tanpapad'); }
const spotsCeruk = o => { if (CERUK.fase !== 'masuk') o.push([H.x, H.z, 2, 'Kembali ke rawa', () => pilih('Berhenti bernyanyi?', [['Lanjutkan', 'Dari tempat ini juga', () => 0], ['Kembali ke rawa', 'Jamurnya akan tetap menunggu', pulangC]])]); };
// ---- what is seen ---------------------------------------------------------------------------------------------------------------
function cerukDraw(t, dt) {
  const D = WORLD.ceruk, C = CERUK; if (!D) return; if (!C.on) mulaiCeruk(); const gelap_ = C.fase === 'dengar' && baitC(C.babak).gelap;
  D.J.forEach((q, i) => { let [x, z] = diCeruk(i), y = 0; const P = C.pindah; if (P && (P.a === i || P.b === i)) { const u = halus(1 - Math.max(0, C.t) / tune.ceruk_tukar), [a, b] = P.a === i ? [P.A, P.B] : [P.B, P.A]; x = lerp(a[0], b[0], u); z = lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * (P.a === i ? 1.5 : -.9); y = Math.abs(Math.sin(u * Math.PI * 4)) * .22; }
    const g = C.goyang[i], n = C.nyala[i], s = Math.sin(g * 15) * g, di = C.K && C.K.di === i && C.K.u >= 1; q.G.position.set(x, y, z); q.G.rotation.z = Math.sin(t * .9 + i * 1.7) * .018 + s * .1; const tekan = di ? .9 - g * .16 * Math.cos(g * 14) : 1 + s * .06; q.batang.scale.y = tekan; q.T.position.y = q.h * .93 * tekan; q.T.scale.set(1 + (1 - tekan) * .6, tekan, 1 + (1 - tekan) * .6); q.T.rotation.z = Math.sin(t * .7 + i) * .03 + s * .07;
    const k = gelap_ ? 0 : n, diam = gelap_ ? .1 : .3; q.cm.emissiveIntensity = diam + k * k * 1.9; q.bm.color.copy(q.c).multiplyScalar(gelap_ ? .3 : .75 + k * 3.2); q.l.position.set(x, q.h * .62, z + .55); q.l.intensity = (gelap_ ? .8 : 3) + k * 26; });
  { const k = C.fase === 'dengar' && !gelap_ && C.kunang !== null ? C.kunang : -1, [x, z] = k < 0 ? [Math.sin(t * .8) * .8, 1.2] : diCeruk(k), y = k < 0 ? 4.1 + Math.sin(t * 1.4) * .2 : TINGGI_C[k] + 1.35, q = 1 - Math.exp(-dt * 15), P = D.kunang.position; P.x += (x - P.x) * q; P.y += (y - P.y) * q; P.z += (z + .4 - P.z) * q; D.kunang.visible = !gelap_ && C.fase !== 'ulang'; D.lk.position.copy(P); D.lk.intensity = D.kunang.visible ? 9 : 0; if (dt && D.kunang.visible && vr() < .4) burst(P.x, P.y, P.z, 1, '#fff2c0', .3, { l: .7, g: .2 }); }
  if (scene !== 'fade') { KAM.k = KAM.to = 1; KAM.obrol = 0; Object.assign(KAM, { x: 0, y: 1.35, z: 2.3, d: 1, s: .8 }); Object.assign(KAM.a, { x: 0, y: 1.35, z: 2.3, d: 1, s: .8 }); look.x = 0; look.z = 2.5; }
}
function cerukHud(W, S, u) { // whose turn it is, how far, and how many mistakes the song still forgives
  const C = CERUK; if (!C.on || C.fase === 'masuk') return; const B = baitC(C.babak), l = LAYAR.l + 18, t = LAYAR.t + 16 * u, giliran = C.fase === 'ulang'; for (let i = 0; i < 3; i++) { const x = l + 13 * u + i * 32 * u, on = i < C.nyawa; hx.globalAlpha = on ? 1 : .35; hx.fillStyle = '#160f0a'; hx.beginPath(); hx.arc(x, t + 9 * u, 14 * u, Math.PI, 0); hx.fill(); hx.fillRect(x - 6 * u, t + 7 * u, 12 * u, 14 * u); hx.fillStyle = on ? '#ff8cc4' : '#55606a'; hx.beginPath(); hx.arc(x, t + 8 * u, 11 * u, Math.PI, 0); hx.fill(); hx.fillStyle = '#f2ead8'; hx.fillRect(x - 3.5 * u, t + 8 * u, 7 * u, 10 * u); } hx.globalAlpha = 1; ink(`Bait ${C.babak}`, l, t + 44 * u, 16 * u, '#ffe3a0', 1, 'left'); if (state.nyanyi > 6) ink(`Terpanjang ${state.nyanyi}`, l, t + 64 * u, 14 * u, '#cfe8e0', 1, 'left');
  const teks = { dengar: 'Dengarkan', tukar: 'Ikuti mereka', ulang: B.balik ? 'Giliranmu, mundur' : 'Giliranmu', benar: 'Tepat', salah: 'Ulangi dari awal' }[C.fase]; const y = LAYAR.t + 30 * u; if (teks && !BAN) ink(teks, W / 2, y, 24 * u, giliran ? '#ffe9b0' : C.fase === 'salah' ? '#ffb0a0' : '#c8fff0');
  if (!BAN && ['dengar', 'ulang', 'benar', 'tukar'].includes(C.fase)) { const n = C.urut.length, g = Math.min(26 * u, (W * .5) / n); for (let i = 0; i < n; i++) { const x = W / 2 + (i - (n - 1) / 2) * g, on = C.fase === 'tukar' ? 0 : i < C.i || C.fase === 'benar'; hx.beginPath(); hx.arc(x, y + 22 * u, 7 * u, 0, 7); hx.fillStyle = on ? giliran || C.fase === 'benar' ? '#ffcf5c' : '#8fe8d8' : '#1a120ccc'; hx.fill(); hx.lineWidth = 2.5; hx.strokeStyle = '#160f0a'; hx.stroke(); } }
  if (giliran) { const w = 150 * u, k = Math.max(0, C.sisa / sabarC()); bar(W / 2 - w / 2, y + 40 * u, w, 5, Math.min(1, k), k < .35 ? '#ff8a6a' : '#8fe8d8'); }
  if (giliran && !TOUCH_ || giliran && C.babak < 2 && !C.i) for (let i = 0; i < 5; i++) { const [x, z] = diCeruk(i), [a, b] = spot(x, .15, z + .9), d = .5 + .5 * Math.sin(clock * 5 + i); if (TOUCH_) { hx.globalAlpha = .35 + d * .4; hx.strokeStyle = '#ffffff'; hx.lineWidth = 2.5; const [p, q] = spot(x, TINGGI_C[i] + .2, z); hx.beginPath(); hx.arc(p, q, (26 + d * 6) * u, 0, 7); hx.stroke(); hx.globalAlpha = 1; } else { hx.fillStyle = '#160f0acc'; hx.beginPath(); hx.arc(a, b - 5 * u, 13 * u, 0, 7); hx.fill(); ink(String(CERUK.tempat[i] + 1), a, b + 1 * u, 17 * u, '#fff3d0'); } }
  if (C.babak < 3 && !C.tangan && giliran) ink(TOUCH_ ? 'Sentuh jamurnya dengan urutan yang sama' : 'Klik jamurnya, atau tekan 1 sampai 5', W / 2, S - LAYAR.b - 22 * u, 16 * u, '#fff3d0');
}
addEventListener('pointerdown', e => { // the nearest cap to the finger
  if (!state || state.area !== 'ceruk' || scene !== 'play' || e.target.closest('button')) return; const [cx, cy] = layar.titik(e); let b = -1, n = LAYAR.w * .11; for (let i = 0; i < 5; i++) { const [x, z] = diCeruk(i), [p, q] = spot(x, TINGGI_C[i] * .8, z), d = Math.hypot(p - cx, (q - cy) * .62); if (d < n) { n = d; b = i; } } if (b >= 0) tekanC(b);
});
addEventListener('keydown', e => { if (e.repeat || !state || state.area !== 'ceruk' || scene !== 'play') return; const k = /^(?:Numpad)?([1-5])$/.exec(e.asal || e.key); if (k) tekanC(CERUK.tempat.indexOf(k[1] - 1)); }); // the keys stand for places, as on a keyboard
MAIN_.ceruk = { step: cerukStep, draw: cerukDraw, hud: cerukHud, spots: spotsCeruk, bersih: bersihCeruk, pulang: ['rawa', 6.9, -5.3] };
SIDE.push({ id: 'ceruk', on: 'sura', i: 'jamur', n: 'Lagu yang terputus', by: 'Ceruk Jamur', d: () => 'Di dinding belakang Rawa Spora ada lubang rendah di antara dua jamur. Dari dalamnya terdengar lagu yang selalu berhenti di tengah.', g: 'Keping dan 1 poin jurus' });
