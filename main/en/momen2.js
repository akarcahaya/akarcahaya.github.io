// PROTOTYPE - NOT FOR PRODUCTION
// The great moments of chapters two and three. The same rule as in momen.js: what a moment changes is done by the function it is given.
'use strict';
// Poses made for the scenes belong to the first armour; in another suit the nearest picture of that suit takes their place
const GANTI_ = { adegan0: 'kegiatan8', adegan1: 'depan_diam0', adegan2: 'kegiatan5', adegan3: 'kegiatan4', adegan4: 'depan8', adegan5: 'depan_diam0', adegan6: 'kegiatan5', adegan7: 'kegiatan7', adegan8: 'belakang_diam0', adegan9: 'belakang_diam0', adegan10: 'belakang_diam0', adegan11: 'belakang_diam0' };
const polah = (n, b = SHEETS[badan()]) => b[n] ? n : b[GANTI_[n]] ? GANTI_[n] : 'depan_diam0';
const pemain = () => { const f = figure('temu'); f.hide(); return f; }, pulangkan = f => { f.hide(); f.busy = 0; }; // a figure from the sheet of Laras and the elder, only for the scene
const hanyut = (k, v = 1.6) => { const b = stage(), q = Math.min(1, v), g = .95 + b * .6; let x = k[0] - b * .28; if (Math.abs(x - H.x) < g) x = H.x + (k[0] <= H.x ? -g : g); /* never one body over the other */ PET.x += (x - PET.x) * q; PET.z += (k[1] - b * .75 - PET.z) * q; /* a grown one stands farther back, so that he hides nobody */ PET.right = H.x > PET.x ? 1 : -1; };
Object.assign(SFX, {
  kepak: (t, o) => { for (const [a, v] of [[0, .5], [.34, .4], [.66, .3]]) { hiss(t + a, .3, v * .5, 260, o, 'lowpass', 70, .8); voice(62, t + a, .24, 'sine', v * .7, o, { slide: 38, a: .02 }); } },
  tongkat: (t, o) => { pukul('tak', t, .4, o, .7); pukul('tak', t + .17, .24, o, .82); pukul('tak', t + .27, .14, o, .94); }, tunas: (t, o) => { arpa(t, o, [62, 66, 69, 74, 78, 81, 86], .11, .12, 'saron', 1.8); for (const n of [50, 57, 62, 66]) nada('vokal', n, t, 2.4, .07, o, { a: .8, r: 1.6 }); },
});
// ---- the moth comes to the third light ------------------------------------------------------------------------------
function momenNgengat(usai) {
  const p = A.packs.find(q => q.of[0] === 'ngengat') || { x: H.x + 4, z: H.z }, G = figure('ngengat'), L = PEOPLE.find(q => q.k === 'laras'); G.hide(); G.big = 1.1; let u = -1, naung = 0; const jalan = melangkah(p.x - 3.1, p.z + .5);
  const gambar = (t, dt) => {
    if (dt && vr() < dt * 26) burst(H.x + (vr() - .4) * 14, 4 + vr() * 3, H.z - 3 + vr() * 5, 1, vr() < .4 ? '#ffb45a' : '#9aa0b4', 1.2, { g: .8, l: 1.6 }); if (u < 0) return G.hide();
    const q = landai(u), x = p.x + 12 * (1 - q) * (1 - q) - Math.sin(q * Math.PI) * 5, y = 7.5 * (1 - q) + Math.sin(t * 5) * .12, z = p.z - 4.5 * (1 - q); G.show('ngengat' + (t * 9 | 0) % 4, x, Math.max(.1, y), z, true, 0, 1.4 * (1 - naung)); G.glow(.25 + .2 * Math.sin(t * 6), '#ffb45a'); if (dt && vr() < dt * 30) burst(x + (vr() - .5) * 2, y + 1 + vr(), z, 1, '#ffcf80', .6, { g: .6, l: 1.2 });
  };
  adegan_([
    { l: 2.6, in() { FILM.lagu = 'genting'; redam(.4, .4); dim(.45, 99); H.right = 1; H.back = 0; if (L) { L.x = p.x - 7; L.z = p.z - .3; L.right = 1; } kameraKe(p.x - 3, 1.7, p.z - .5, .62, 1.6); }, saat: [[1.1, () => sfx('padam')], [1.7, () => sfx('padam')]], tiap: (_, t, dt) => { jalan(t); hanyut([p.x - 4.5, p.z + .7], dt * 4); } },
    { l: 2.4, in() { FILM.pose = 'adegan5'; sfx('kepak'); kameraKe(p.x - 2, 2.6, p.z - 1.4, .9, 1.3, .36); }, saat: [[.9, () => { u = 0; sfx('kepak'); }], [1.7, () => sfx('kepak')]], tiap: (_, t, dt) => { if (u >= 0) u = Math.min(1, u + dt / 4.2); } },
    { l: 2.7, in() { u = Math.max(0, u); kameraKe(p.x - .4, 1.9, p.z - .8, .66, 1.8); }, saat: [[.4, () => sfx('kepak')], [1.1, () => sfx('kepak')]], tiap: (_, t, dt) => { u = Math.min(1, u + dt / 3.4); if (L) L.x += (p.x - 6.5 - L.x) * dt * 2; } },
    { l: 2.2, in() { u = 1; sfx('roar'); shake = .5; flash(.35); FILM.pose = 'adegan4'; ringAt(p.x, p.z, 9, .9, '#ffb45a').soft = 1; wave(p.x, 1.6, p.z, 1.4, .8); burst(p.x, 1.4, p.z, 110, '#cfb79a', 7, { l: 1.2, g: 1 }); lamp(p.x, 2, p.z + .8, '#ffa040', 40, 11, 1.6); kameraKe(p.x - 1.8, 1.4, p.z - .2, .56, 2.6); dim(.25, 99); }, tiap: (_, t, dt) => { PET.x += (H.x - .8 - stage() * .68 - PET.x) * Math.min(1, dt * 6); if (vr() < dt * 60) burst(p.x - 1 - vr() * 3, .4 + vr() * 2, p.z + .2, 1, '#d8c8b0', 3, { g: 0, l: .5 }); } },
  ], usai, { gambar, beres() { pulangkan(G); } });
}
// ---- sixty years late --------------------------------------------------------------------------------------------------
function momenPulang(usai) {
  const X = -.9, Z = 9.6 /* the open green, whatever path the old one was walking: nothing stands between the two */, P = [pemain(), pemain(), pemain()], T = new D3.Group(), tiang = new D3.Mesh(new D3.CylinderGeometry(.028, .034, 2.5, 6), new D3.MeshStandardMaterial({ color: lin('#6b4426') })), mata = new D3.Mesh(bilahG(.5, .085, .03), new D3.MeshStandardMaterial({ color: lin('#c8d4dc') })); mata.position.y = 1.42; T.add(tiang, mata); T.rotation.z = -Math.PI / 2 + .1; T.visible = false; T.userData.live = 1; SC.add(T);
  let kek = 'temu5', kak = 'temu0', dua = '', lx = X - 4.3, jauh = 0, balik = 0; H.x = X + 2; H.z = Z - .1; PET.x = X + 4 + stage() * .2; PET.z = Z - .5;
  const gambar = (t, dt) => {
    if (dua) { P[0].hide(); P[1].hide(); P[2].show(dua, X - .55, 0, Z - jauh, 0, 0, dua === 'temu11' ? 1 : 1.15); P[2].glow(.05, '#ffe2b0'); } else { P[2].hide(); P[0].show(kek, X, 0, Z, !!balik, 0, .6); P[1].show(kak, lx, 0, Z + .05, 0, 0, .72); P[0].glow(0); P[1].glow(0); }
    if (dt && dua && vr() < dt * 9) burst(X + (vr() - .5) * 3, .2 + vr() * 2.2, Z + (vr() - .3), 1, '#ffe2a0', .3, { g: -.7, l: 1.4 });
  };
  adegan_([
    { kata: [[KAKEK_, 'Guardian! I remember! Nira, copper hair! The Old Tree, such a long name! I remember every...', 3]], in() { FILM.lagu = 'sedih'; FILM.sembunyi = PEOPLE.filter(q => 'kakeklaras'.includes(q.k) || q.z > Z - 1.7).map(q => q.k); /* the others look on from behind */ H.back = 0; H.right = -1; KAM.k = 1; kameraKe(X + 1, 1.15, Z - .1, .46, 1.8); Object.assign(KAM, KAM.a); }, tiap: (_, t, dt) => hanyut([X + 3.6, Z + .5], dt * 4) },
    { kata: [['', 'He stops. He sees who has come with you.']], in() { kek = 'temu4'; balik = 1; redam(.25, .6); kameraKe(X - 2.2, 1.2, Z, .46, 1.5); } },
    { kata: [[KAKEK_, 'That armour.', 2]], in() { kameraKe(X - .2, 1.2, Z, .34, 1.7); } },
    { kata: [[LARAS_, 'Excuse me, Grandpa. I am looking for my little sister. She is still small. She loves to draw suns.', 2]], in() { kameraKe(lx + .2, 1.25, Z, .34, 1.7); } },
    { kata: [[KAKEK_, 'Long ago... long ago I waited at the bridge every evening. Sixty years ago.', 2]], in() { kek = 'temu7'; kameraKe(X - .1, 1.15, Z, .33, 1.4); } },
    { kata: [[KAKEK_, 'You are late, Sister.', 2]], in() { kek = 'temu6'; sfx('tongkat'); redam(.02, .3); kameraKe(X, 1.2, Z, .28, 1.1); } },
    { kata: [['', 'Laras does not answer. She lays her spear on the ground, so very slowly, as if afraid to wake something.']], in() { kak = 'temu1'; kameraKe(lx + .4, .85, Z, .36, 1.3); } },
    { l: 2, in() { kak = 'temu2'; T.position.set(lx + .3, .06, Z + .35); T.visible = true; redam(.7, 1.4); kameraKe(X - 1.6, 1.1, Z, .5, 1.2); }, tiap: p => { lx = X - 4.3 + 2.9 * landai(p); kek = 'temu5'; } },
    { l: 1.7, in() { kak = 'temu3'; sfx('land'); lx = X - 1.35; kameraKe(X - .7, .95, Z, .36, 1.4); } },
    { l: 2.6, in() { dua = 'temu8'; redam(1, 1); kameraKe(X - .5, 1, Z, .3, .8); } },
    { l: 4.2, in() { dua = 'temu9'; FILM.pose = 'adegan0'; sfx('nina'); lamp(X - .4, 1.4, Z + .9, '#ffd9a0', 16, 6, 4); kameraKe(X - .6, 1, Z - .1, .27, .35); } },
    { kata: [[KIRU_, 'Peep...', 1]], in() { kameraKe(X + 1.6, 1, Z - .2, .44, 1.2); PET.happy = 1; } },
    { l: 3, in() { dua = 'temu11'; FILM.pose = 'adegan1'; kameraKe(X + .4, 1.3, Z - .6, .58, .8); }, tiap: p => { jauh = 1.7 * p; } },
  ], usai, { gambar, beres() { P.forEach(pulangkan); SC.remove(T); } });
}
// ---- the one who wears his own face --------------------------------------------------------------------------------------
function momenHadap(usai) {
  const [x, z] = LANDS.kota.balai; let api = 0; muncul(x + 1.6, z, [29, 5]); KEMBAR.u = 0; const jalan = melangkah(x - 2.2, z, 1.2), pose = n => { if (KEMBAR) KEMBAR.pose = n; };
  const gambar = (t, dt) => { if (KEMBAR) { KEMBAR.right = -1; if (dt && api && vr() < dt * 40 * api) burst(KEMBAR.x + (vr() - .5) * 1.4, .1 + vr() * 2, KEMBAR.z + .1, 1, '#ff8a35', 1, { g: -2.4, l: 1 }); } };
  adegan_([
    { l: 2.6, in() { FILM.lagu = 'genting'; pose('adegan10'); redam(.35, .5); dim(.5, 99); H.right = 1; H.back = 0; kameraKe(x + 1.2, 1.5, z, .7, .8); }, tiap: (_, t, dt) => { jalan(t); hanyut([x - 3.3, z + .4], dt * 4); } },
    { kata: [[KEMBAR_, 'You lit the furnaces. He smiled just now. It has been so long.']], in() { kameraKe(x + .7, 1.35, z, .4, 1); } },
    { kata: [[HERO_, 'Give back what you took.', 1]], in() { FILM.pose = 'adegan3'; kameraKe(H.x + .3, 1.35, z, .36, 1.8); } },
    { kata: [[KEMBAR_, 'Took? I only bring things. One apple tree. One song. The smell of rain at the front door. He shivers, and you all have so much.']], in() { pose('adegan1'); FILM.pose = null; sfx('jelang'); lamp(x + 1.6, 1.4, z + .8, '#ff8a35', 26, 6, 1.4); kameraKe(x + .7, 1.35, z, .38, 1.3); } },
    { kata: [[HERO_, 'Those belong to people.', 1]], in() { kameraKe(H.x + .3, 1.35, z, .36, 1.8); } },
    { kata: [[KEMBAR_, 'I am made of them too. If you take them all, what is left of me?']], in() { pose('adegan0'); redam(.12, .6); kameraKe(x + .9, 1.4, z, .34, 1); } },
    { kata: [[KIRU_, 'Peep...', 2]], in() { kameraKe(PET.x + 1.3, 1, PET.z, .42, 1.8); } },
    { kata: [[KEMBAR_, 'Show me. All that you can do, I can do too.']], in() { pose('adegan5'); redam(.6, .8); kameraKe(x + 1.3, 1.4, z, .4, 1.4); } },
    { l: 1.8, in() { api = 1; pose('depan8'); FILM.pose = 'depan8'; sfx('fuse'); shake = .2; dim(.1, 99); for (const a of [H.x, x + 1.6]) ringAt(a, z, 3.4, .7, a === H.x ? '#ffe2a0' : '#ff8a35').soft = 1; lamp(x + 1.6, 1.4, z + .8, '#ff8a35', 44, 8, 1.6); lamp(H.x, 1.4, z + .8, '#ffe2a0', 30, 8, 1.6); kameraKe(x - .3, 1.3, z, .52, 2.4); } },
  ], usai, { gambar, beres() { if (KEMBAR) KEMBAR.pose = null; } });
}
// ---- a name, and what grows from it ----------------------------------------------------------------------------------------
function momenNama(usai) {
  const jalan = melangkah(-1.5, 3.4, 1.4); let daun = 0, dekat = 0; if (!KEMBAR) muncul(1.9, 3.4, [H.x, H.z]); const K = KEMBAR, x0 = K.x, z0 = K.z; K.s = 'diam'; K.u = 0;
  const gambar = (t, dt) => {
    if (dt && daun) { if (vr() < dt * 60 * daun) burst((vr() - .5) * 9, 2.4 + vr() * 4.6, -5.6 + vr() * 1.4, 1, ['#9be07a', '#c8f08a', '#6fc46a', '#ffe9a0'][vr() * 4 | 0], .5, { g: .5, l: 1.8, s: 6 }); lamp(0, 3.4, -4.6, '#ffe0a0', 26 * daun, 12, .2); }
    if (KEMBAR && dekat < 1) { const p = landai(dekat); K.x = x0 + (1.3 - x0) * Math.min(1, t * .7) - 2.7 * p; K.z = z0 + (3.4 - z0) * Math.min(1, t * .7); K.right = -1; K.u = ruas(dekat, .55, 1); }
  };
  adegan_([
    { kata: [['', 'The three chimes do not fade. They meet in the air, and for the first time in a hundred years they become one word.']], in() { FILM.lagu = 'sedih'; FILM.muka = 'tungku10'; redam(.2, .5); dim(.5, 99); H.back = 1; H.right = 1; FILM.pose = 'adegan10'; kameraKe(0, 2.6, -2.5, 1.05, 1.2); for (let i = 0; i < 3; i++) later(i * .4, () => { ringAt([-3, 0, 3][i], -1, 6, 1.4, '#ffe2a0').soft = 1; sfx('lonceng' + i); }); }, tiap: (_, t, dt) => { jalan(t); hanyut([-2.7, 3.7], dt * 4); } },
    { kata: [[TUNGKU_, 'Ba... ra... ya.', 2]], in() { sfx('degup'); kameraKe(0, 3, -5.6, .72, 1.1); } },
    { kata: [[BARAYA_, 'Baraya. That is me. I am Baraya.', 3]], in() { FILM.muka = 'tungku11'; flash(.8); shake = .25; sfx('temu'); dim(.1, .4); redam(.9, 1); rays(0, 3.2, -4.4, 6, '#ffe0a0', 1.4); burst(0, 3, -4.8, 130, '#ffe2a0', 6, { l: 1.6, g: 0 }); kameraKe(0, 3, -5.4, .62, 1.4); } },
    { kata: [['', 'The lava in the lake grows calm. On his black horns a small leaf opens, then two, then very many.']], in() { sfx('tunas'); kameraKe(0, 4.2, -5.6, .6, .7); }, tiap: (_, t) => { daun = Math.min(1, t / 4); } },
    { kata: [[BARAYA_, 'Those children scraped off my name because they were afraid. I took their names because I was afraid too. How foolish we all were.', 2]], in() { daun = .5; kameraKe(0, 2.9, -5.2, .7, 1); } },
    { kata: [[HERO_, 'They have gone home, sir. And Cerek is sorry about the tea.']], in() { H.back = 0; FILM.pose = 'adegan0'; kameraKe(H.x + .3, 1.3, H.z, .4, 1.8); } },
    { kata: [[BARAYA_, 'Cerek! He still lights the lamp?', 3]], in() { kameraKe(0, 2.9, -5.2, .62, 1.6); } },
    { kata: [[KEMBAR_, 'Every night, Father.']], in() { K.pose = 'adegan0'; kameraKe(1, 1.35, 3.3, .36, 1.8); } },
    { kata: [[BARAYA_, 'And you. You are made of this one\'s memories. You may go home too, child.', 2]], in() { kameraKe(0, 2.7, -4.6, .72, 1.4); } },
    { kata: [[KEMBAR_, '...If I go home, what will I be?']], in() { K.pose = 'adegan7'; redam(.35, .6); kameraKe(1.1, 1.05, 3.3, .32, 1.5); } },
    { kata: [[HERO_, 'The part that dares to go first. I am often short of that.']], in() { H.right = 1; FILM.pose = 'adegan3'; kameraKe(-.8, 1.2, 3.3, .38, 1.5); } },
    { kata: [['', 'The Ember Guard laughs. It sounds exactly like you. Then it walks towards you, and does not stop.']], in() { K.pose = 'adegan3'; redam(.8, 1); kameraKe(-.1, 1.2, 3.3, .42, 1); } },
    { l: 2.4, in() { sfx('jelang'); kameraKe(-.7, 1.25, 3.3, .33, 1); }, tiap: (p, t, dt) => { dekat = Math.min(.999, p); K.pose = null; K.ph = t; if (KEMBAR) K.s = 'jalan_'; H.shine = Math.max(H.shine || 0, p * .8); if (vr() < dt * 80) burst(H.x + 1.6 * (1 - p) * vr(), .3 + vr() * 1.8, H.z + .1, 1, AMBER, 1, { g: -1, l: .8 }); lamp(H.x + .4, 1.3, H.z + .7, '#ffb060', 10 + 24 * p, 6, .2); } },
    { l: 3, in() { dekat = 1; pudar(); FILM.pose = 'adegan6'; flash(.8); shake = .5; sfx('evolve'); H.shine = 1; ringAt(H.x, H.z, 8, 1.3, AMBER).soft = 1; burst(H.x, 1.2, H.z, 130, AMBER, 5, { l: 1.4, g: -1 }); beam(H.x, H.z, 1.2, '#ffc070', 1.6, 9); kameraKe(H.x, 1.15, H.z - .1, .42, 2); }, saat: [[1.5, () => { FILM.pose = 'adegan5'; kameraKe(H.x, 1.8, H.z - 1.6, .85, .8); }]] },
  ], usai, { gambar, beres() { pudar(); } });
}
// ---- a town that stopped at one evening --------------------------------------------------------------------------------------
function momenKota(usai) {
  const [tx, tz] = LANDS.senja.menara, x0 = H.x, z0 = H.z; adegan_([
    { kata: [['', 'Behind the gate, the town is whole. Party tables. Little flags. Lamps in the windows. And not a single thing moves.']], in() { redam(.3, .5); H.right = 1; H.back = 1; FILM.pose = 'adegan8'; kameraKe(-24.6, 1.7, 5.2, .58, 1.2); }, tiap: (_, t, dt) => { const p = landai(t / 2.9); H.x = x0 + (-19.9 - x0) * p; H.z = z0 + (5 - z0) * p; ayunKaki(Math.hypot(-19.9 - x0, 5 - z0) * p, p < .99, -19.9 - x0, 5 - z0); /* out of the gate, into the square */ hanyut([H.x - 1.2, H.z + .2], dt * 4); if (t > 1.6) kameraKe(Math.min(tx - 3, x0 + 1 + (t - 1.6) * 1.5), 1.8, z0 - 1.8, .72, .9); } },
    { kata: [['', 'Snow hangs in the air, as if it forgot how to fall.']], in() { kameraKe(-19.6, 1.3, 4.8, .46, 1); redam(.12, .8); }, tiap: (_, t, dt) => { KAM.a.d = .46 - Math.min(.1, t * .012); if (vr() < dt * 8) burst(-19.6 + (vr() - .5) * 4, .6 + vr() * 2.4, 5.4, 1, PUTIH, .02, { g: 0, l: 2.4 }); } },
    { l: 3, in() { sfx('ketuk'); kameraKe(tx, 3.4, tz + 1, .86, .9, .4); }, saat: [[1, () => sfx('ketuk')], [2, () => sfx('ketuk')]] },
    { kata: [[KIRU_, 'Peep...?', 1]], in() { H.back = 0; FILM.pose = null; kameraKe(PET.x + 2, .95, PET.z + .2, .44, 2.2); } },
    { kata: [[HERO_, 'Those people are no statues, Kiru. Listen. Near the tower, someone is counting.', 0]], in() { FILM.pose = 'adegan1'; kameraKe(H.x + .1, 1.3, H.z - .1, .4, 1.6); redam(.5, 1); } },
  ], usai);
}
// ---- the clock goes on ----------------------------------------------------------------------------------------------------
function momenDentang(usai) {
  const x = LANDS.senja.menara[0], z = LANDS.senja.menara[1] + 1.2, W = PEOPLE.find(q => q.k === 'wening'); if (W) { W.x = x + 1.5; W.z = z + 4; } const jalan = melangkah(x - .7, z + 4.3, 1); adegan_([
    { l: 2.2, in() { FILM.lagu = 'senjabeku'; redam(.05, .4); dim(.35, 99); H.right = 1; H.back = 1; FILM.pose = 'adegan8'; kameraKe(x, 3.8, z + .8, .8, 1.3, .35); }, saat: [[.6, () => sfx('ketuk')], [1.6, () => sfx('ketuk')]], tiap: (_, t, dt) => { jalan(t); hanyut([x - 1.9, z + 4.6], dt * 5); } },
    { l: 3.4, in() { FILM.lagu = 'senja'; SENJA.r = .2; dentang(x, z + 3, 99); flash(.7); shake = .3; dim(0, 1); rays(x, 4, z + 1.4, 6, '#ffe0a0', 1.4); wave(x, 3.4, z + 1, 1.6, 1); redam(.6, 1.6); kameraKe(x, 2.6, z + 2, 1.05, 1); }, tiap: (_, t, dt) => { SENJA.r += dt * 4; }, saat: [[1.5, () => { sfx('lonceng_senja'); ringAt(x, z + 3, 14, 1.8, '#ffdf9a').soft = 1; }], [3, () => { sfx('lonceng_senja'); ringAt(x, z + 3, 20, 2.2, '#ffdf9a').soft = 1; }]] },
    { kata: [['', 'One. Two. Three. And the ringing does not stop at three.']], in() { redam(.8, 1); kameraKe(x + 3, 1.9, z + 4, .9, .7); } },
    { kata: [['', 'The long hand moves forward one mark. All over town, people finish their sentences, their steps, and their bread.']], in() { kameraKe(12, 1.6, 3.4, .66, .55); }, tiap: (_, t) => { if (t > 4) kameraKe(17.6, 1.6, 8.8, .8, .5); } },
    { kata: [[WENING_, 'Fourteen minutes to six. ...Fourteen minutes!', 3]], in() { H.back = 0; FILM.pose = null; kameraKe(x + 1.2, 1.25, z + 4, .36, 2); } },
    { kata: [[HERO_, 'Why were you late that evening?']], in() { FILM.pose = 'adegan1'; kameraKe(H.x + .3, 1.3, H.z, .38, 1.8); } },
    { kata: [[WENING_, 'A child came. Tala. She asked: if nobody winds the clock, can tomorrow just not come?', 1], [WENING_, 'Her feet were full of snow, and she had just lost her friend. So I said, let\'s try, just for one evening. I was the one who opened that door for her.', 3]], in() { redam(.4, .8); kameraKe(x + 1.2, 1.25, z + 4, .33, 1.4); } },
    { kata: [[WENING_, 'The winter she asked to stay is tired too. That bird sits at the top of the Tower of Seasons, with a red scarf tied to its leg, and nobody dares to undo it.', 1]], in() { kameraKe(23.5, 3.6, 1.5, .95, .6, .3); }, tiap: (_, t, dt) => { if (vr() < dt * 30) burst(19 + vr() * 9, 3 + vr() * 4, 1 + vr() * 3, 1, PUTIH, .6, { g: .5, l: 2 }); } },
    { kata: [[HERO_, 'We have her glove.']], in() { FILM.pose = 'adegan3'; kameraKe(H.x + .4, 1.25, H.z, .36, 1.8); } },
    { kata: [[WENING_, 'Good. But don\'t bring it to talk her round. Bring it to listen to her. I was once too quick to give her what she asked for.', 0]], in() { kameraKe(x + 1, 1.25, z + 4, .34, 1.6); } },
    { kata: [[KIRU_, 'Peep.', 1]], in() { FILM.pose = 'adegan0'; PET.happy = 1.4; redam(1, 1.2); kameraKe(x - .8, 1.15, z + 4.2, .44, 1.2); } },
  ], usai);
}
// ---- the storm lets go --------------------------------------------------------------------------------------------------
function momenBadai(usai) {
  const jalan = melangkah(23.2, 5.4, .9), GX = 26.6; let angin = 1; const gambar = (t, dt) => { if (dt && angin > .03) for (let i = 0; i < 3; i++) if (vr() < dt * 60 * angin) burst(H.x + 7 * vr() - 1, .2 + vr() * 3, H.z + (vr() - .5) * 3, 1, PUTIH, 5, { g: 0, l: .5 }); };
  adegan_([
    { l: 2.8, in() { BADAI.paksa = 1; FILM.lagu = 'genting'; redam(.5, .4); H.right = 1; H.back = 0; FILM.pose = 'adegan4'; sfx('breath'); kameraKe(23.2, 1.3, 5.2, .42, 1.6); }, tiap: (_, t, dt) => { jalan(t); hanyut([22.3, 5.7], dt * 5); shake = Math.max(shake, .04); H.x += Math.sin(t * 9) * .002; } },
    { l: 1.8, in() { BADAI.paksa = 0; BADAI.t = 0; angin = 0; redam(0, .15); burst(H.x + 1, 2, H.z, 90, PUTIH, .6, { g: .5, l: 2.6 }); kameraKe(23.4, 1.5, 5, .56, .8); } },
    { kata: [['', 'The storm just falls, like a blanket let go. And behind the gate, for the first time, a bell rings.']], in() { FILM.pose = 'adegan5'; FILM.lagu = 'lembah'; kameraKe(23.8, 2.6, 3.6, .95, .8); redam(.25, 2); } },
    { kata: [['', 'Once.']], in() { sfx('lonceng_senja'); shake = .12; ringAt(GX, 5, 9, 1.8, '#ffdf9a').soft = 1; H.back = 1; FILM.pose = 'adegan8'; kameraKe(GX - .6, 2, 4.6, .6, 1.3); } },
    { kata: [['Suara di balik gerbang', 'Who\'s there? Don\'t answer yet. I am counting. ...One. Only one. But one!'], ['Suara di balik gerbang', 'If it was you who lit the beacons, wait there. My clock needs time to remember how to walk.']], in() { kameraKe(GX - .8, 1.7, 4.8, .5, .7); } },
    { kata: [[HERO_, 'We are looking for a child. Tala.']], in() { H.back = 0; FILM.pose = 'adegan0'; kameraKe(H.x + .1, 1.3, H.z, .36, 1.8); } },
    { kata: [['Suara di balik gerbang', '...Then you need to come in. And I need more than one ring.']], in() { H.back = 1; FILM.pose = 'adegan8'; redam(.8, 1.5); kameraKe(GX - 1.4, 1.8, 4.8, .62, 1); } },
  ], usai, { gambar, beres() { BADAI.paksa = 0; } });
}
if (typeof CONTOH_ !== 'undefined') { // ?adegan=...: one moment alone, nothing is saved
  const siap2 = (n, area, x, z, f) => { fresh(JSON.parse(BAB[n].s)); for (const k in f) if (f[k]) state.f[k] = 1; else delete state.f[k]; H.hp = maxHp(); enter(area, x, z); H.hp = maxHp(); BAN = null; PACE = 9e9; for (const o of FOES) { o.fig.hide(); o.fig.busy = 0; } FOES = []; scene = 'play'; };
  Object.assign(CONTOH_, {
    ngengat: () => { siap2(2, 'tebing', 10.5, 5, { laras2: 1, usai2: 0, ngengat: 0 }); gather_(); momenNgengat(usaiContoh); }, pulang: () => { siap2(2, 'padang', 2, 4, { ngengat: 1, usai2: 1, pulang: 0 }); gather_(); const K = PEOPLE.find(q => q.k === 'kakek'); H.x = K.x - 1.6; H.z = K.z + .3; momenPulang(() => { gather_(); usaiContoh(); }); },
    hadap: () => { siap2(2, 'kota', LANDS.kota.balai[0] - 2, LANDS.kota.balai[1], { duel0: 1 }); momenHadap(() => { pudar(); usaiContoh(); }); }, nama: () => { siap2(2, 'telaga', 0, 4, { tua0: 1, tua: 1 }); momenNama(usaiContoh); },
    kota: () => { siap2(3, 'senja', -28, 5, { senja0: 1 }); momenKota(usaiContoh); }, dentang: () => { siap2(3, 'senja', -8.6, 5, { senja0: 1, senja1: 1 }); SENJA.beres = 1; momenDentang(usaiContoh); }, badai: () => { siap2(3, 'lembah', 23, 5, { lembah0: 1, lembah1: 1, suar0: 1, suar1: 1, suar2: 1 }); BADAI.paksa = BADAI.k = 1; momenBadai(usaiContoh); },
  });
}
