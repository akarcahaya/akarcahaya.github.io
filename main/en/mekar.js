// PROTOTYPE - NOT FOR PRODUCTION
// The home village grows with the story. After each chapter something new stands there, and the people speak of it:
// wheat and lamps, a stone house by the east road, flags and carpets, and a little of the sea.
'use strict';
const MEKAR = ['last', 'babdua', 'musimusai', 'babempat'], KABAR_KAMPUNG = [
  ['Root Meadow turns green', 'A wheat field, street lamps, and flowers by the doors'],
  ['A new neighbour', 'A craftsman from the City of Smiths built a house on the east road'],
  ['The village is dressed up', 'Flags and carpets sent by Dusk Town'],
  ['The sea reaches the village', 'Salt fish, a small boat, and lanterns on the pond'],
];
const gandumTex = tex(14, 30, B => { const R = mkRand(12); for (let i = 0; i < 5; i++) { const x = 1 + i * 2.6 + R() | 0, y = 1 + R() * 6 | 0; for (let k = y + 6; k < 30; k++) B.set(x, k, col(k < 18 ? '#c39a45' : '#8d7a34')); for (let k = 0; k < 8; k++) { B.set(x, y + k, col(k % 2 ? '#f3d67c' : '#e0b04e')); if (k % 3 !== 2) B.set(x + (k & 1 ? 1 : -1), y + k, col('#c8933a')); } if (R() < .7) for (let k = 0; k < 4; k++) B.set(x + (i & 1 ? 1 : -1) * (1 + (k >> 1)), y + 13 + k, col('#a98b3c')); } }, { wrap: D3.ClampToEdgeWrapping });
const mekar = (() => {
  const LADANG = [-6.7, 13.1], RUMAH = [16.6, .7], JEMUR = [5.45, 5.5], RAK = [-10.75, 13.2], PERAHU = [5.35, 13.35], APUNG = [[5.95, 11.05, 0], [6.7, 10.5, 2], [8.8, 11.1, 4], [-7.5, -1.1, 1], [-5.3, -.8, 3], [-3.1, -1.4, 5]];
  let warna = null, tenang = 0;
  const kain = () => warna || (warna = ['#c2493a', '#e0a83c', '#4f8f8a', '#7d5aa0', '#e8dcc0'].map(c => new D3.MeshLambertMaterial({ color: lin(c), emissive: lin(c).multiplyScalar(.42), side: D3.DoubleSide })));
  const tahap = f => { let n = 0; while (n < 4 && f[MEKAR[n]]) n++; return n; };
  const tiang = (R, x, z, s = 1) => { R.cyl('batu', x, .1, z, .17, .21, .2, 7); R.beam('balok', [x, 0, z], [x, 2.05, z], .12); R.beam('balok', [x - s * .08, 1.95, z], [x + s * .5, 2.02, z], .08); R.beam('balok', [x, 1.55, z], [x + s * .3, 1.95, z], .05); R.lamp(x + s * .42, 1.6, z); R.box('lampu', x + s * .42, 1.68, z, .15, .2, .15, { cast: 0 }); };
  function umbul(R, a, b, n, turun, geser) { // small flags on a sagging line
    const T = (u, d = 0) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - 4 * u * (1 - u) * turun - d, a[2] + (b[2] - a[2]) * u], M = kain();
    for (let i = 0; i < n; i++) { R.beam('balok', T(i / n), T((i + 1) / n), .022); const s = new D3.Shape([new D3.Vector2(-.19, 0), new D3.Vector2(.19, 0), new D3.Vector2(0, -.5)]); R.add(new D3.ShapeGeometry(s), M[(i + geser) % 5], ...T((i + .5) / n, .01), { ry: -Math.atan2(b[2] - a[2], b[0] - a[0]) }, [0, i * .7 + geser]); }
  }
  const petak = (S, x, z, w, d, tint, n) => { const R = new Rakit(S, x, z, 0, 1, x * 7 | 0), L = []; for (const s of [-1, 1]) { for (let u = -w / 2; u <= w / 2; u += .24) R.box('batu', u, .05, s * d / 2, .2, .17 + R.R() * .05, .15, { ry: R.R() - .5 }); for (let v = -d / 2 + .2; v < d / 2 - .1; v += .22) R.box('batu', s * w / 2, .05, v, .15, .18, .19, { ry: R.R() - .5 }); } R.box('gelap', 0, .02, 0, w - .1, .06, d - .1, { cast: 0 }); R.done();
    for (let i = 0; i < n; i++) L.push({ x: x + (dr() - .5) * (w - .25), y: .03, z: z + (dr() - .5) * (d - .25), s: .8 + dr() * .4, c: lin(tint[i % tint.length]) }); cards(S, flowTex, L, .46, .36, .04); };
  const BANGUN = [
    G => { // wheat where the beetles used to eat the fence, a scarecrow, lamps and flower beds
      const L = [], [x, z] = LADANG; for (let r = 0; r < 6; r++) for (let u = -2.15; u <= 2.15; u += .15) L.push({ x: x + u + (dr() - .5) * .1, y: -.02, z: z - .78 + r * .31 + (dr() - .5) * .08, s: .85 + dr() * .3, f: dr() < .5, c: lin(['#ffffff', '#fff1cf', '#f0dcae'][dr() * 3 | 0]) }); cards(G, gandumTex, L, .42, .9, .07, { cast: 1 });
      const R = new Rakit(G, x + .5, z - .2, 0, 1, 31); R.beam('balok', [0, 0, 0], [0, 1.45, 0], .09); R.beam('balok', [-.62, 1.12, 0], [.62, 1.16, 0], .07); R.box('kulit', 0, .96, 0, .46, .56, .26); for (const s of [-1, 1]) { R.box('kulit', s * .42, 1.13, 0, .4, .19, .2, { rz: s * .06 }); R.box('jerami', s * .68, 1.12, 0, .17, .13, .13); } R.box('jerami', 0, .66, 0, .36, .14, .2); R.ball('jerami', 0, 1.42, 0, .18); R.cyl('besi', 0, 1.56, 0, .1, .2, .17, 8); R.cyl('besi', 0, 1.49, 0, .24, .25, .03, 8); R.done();
      const P = new Rakit(G, 0, 0, 0, 1, 5); tiang(P, -12.35, 5.5); tiang(P, -1.9, 12.25); tiang(P, 4.55, 9.9, -1); P.done();
      petak(G, -9.35, 8.75, 1.5, .5, ['#ffd9c9', '#ffffff', '#f6b3a8'], 20); petak(G, 7.1, 8.35, 1.5, .5, ['#cdd3ff', '#ffffff', '#b9a6f0'], 20);
    },
    G => { // a house of grey stone, with an anvil in front of it and iron lamps along the road
      bahanAbu(); bahanKota(); const [x, z] = RUMAH, H_ = rumahTua(33, 3.1, 2.4, 2, 3.6, 2); H_.position.set(x, 0, z); H_.rotation.y = -.1; G.add(H_); const R = new Rakit(G, x, z, 0, 1, 34);
      R.cyl('balok', -1.15, .2, 1.95, .2, .23, .4, 9); R.box('besi', -1.15, .47, 1.95, .5, .15, .2); R.box('besi', -1.15, .4, 1.95, .24, .08, .16); R.beam('balok', [-1.3, .57, 1.9], [-.95, .6, 2.05], .04); R.box('besi', -1.32, .6, 1.88, .11, .1, .16); R.box('papan', 1.15, .17, 1.8, .46, .34, .36); for (let i = 0; i < 4; i++) R.cyl('besi', 1.02 + i * .09, .4, 1.8, .018, .018, .34, 5, { rz: .1 * (i - 1.5) });
      R.beam('balok', [.15, 1.72, 1.2], [.15, 1.72, 1.75], .06); R.box('papan', .15, 1.45, 1.66, .5, .34, .05); R.box('besi', .15, 1.45, 1.7, .05, .22, .03); R.box('besi', .15, 1.55, 1.7, .16, .05, .03); R.done();
      const P = new Rakit(G, 0, 0, 0, 1, 35); for (const [a, b] of [[11.3, 2.35], [19.1, 3.3]]) { P.box('abu', a, .09, b, .42, .18, .42); P.cyl('besi', a, .85, b, .045, .07, 1.5, 7); P.cyl('besi', a, 1.62, b, .24, .1, .16, 9); P.cyl('lampu', a, 1.7, b, .17, .17, .05, 9, { cast: 0 }); for (let i = 0; i < 4; i++) { const q = i * 1.57 + .4; P.beam('besi', [a + Math.cos(q) * .22, 1.66, b + Math.sin(q) * .22], [a + Math.cos(q) * .16, 1.98, b + Math.sin(q) * .16], .025); } P.cyl('besi', a, 2.03, b, .03, .22, .12, 9); } P.done();
    },
    G => { // flags from roof to roof, and carpets on a line
      const R = new Rakit(G, 0, 0, 0, 1, 41); umbul(R, [-3.1, 2.75, 6.2], [1, 2.75, 7.1], 11, .3, 0); umbul(R, [3.9, 2.7, 7.1], [7, 2.9, 7.4], 8, .22, 2); umbul(R, [-9.1, 2.8, 7.9], [-6, 2.75, 6.1], 9, .24, 3);
      const [x, z] = JEMUR; for (const s of [-1, 1]) { R.beam('balok', [x + s * .95, 0, z], [x + s * .95, 1.7, z], .1); R.beam('balok', [x + s * .95, 1.62, z - .2], [x + s * .95, 1.62, z + .2], .06); } R.beam('balok', [x - 1, 1.62, z], [x + 1, 1.62, z], .045);
      for (const [i, u] of [-.47, .42].entries()) { const w = i ? .74 : .82, M = kain(), A_ = i ? [3, 1, 4, 1, 3] : [0, 4, 2, 4, 0], h = .22; A_.forEach((c, k) => R.add(new D3.PlaneGeometry(w, h, 4, 1), M[c], x + u, 1.6 - h / 2 - k * h, z + .05, {}, [h * (.5 + k), i * 2.1])); for (let k = -4; k < 5; k++) R.add(new D3.PlaneGeometry(.03, .13), M[4], x + u + k * w / 9, 1.6 - h * 5 - .06, z + .05, {}, [h * 5, i * 2.1]); }
      R.done();
    },
    G => { // the sea has reached them: fish on a rack, salt, a small boat to practise in, lanterns on the pond
      const R = new Rakit(G, RAK[0], RAK[1], 0, 1, 51); for (const s of [-1, 1]) { R.beam('balok', [s * .9, 0, -.25], [s * .9, 1.55, .04], .08); R.beam('balok', [s * .9, 0, .3], [s * .9, 1.55, -.02], .08); } for (const y of [.95, 1.5]) { R.beam('balok', [-1, y, 0], [1, y, 0], .05); for (let i = 0; i < 6; i++) R.at(-.72 + i * .29, y - .05, .05, 0, 0, 0, () => { R.ball('perak', 0, -.19, 0, .085, { s: [.8, 2, .5] }); R.box('perak', 0, -.4, 0, .13, .08, .03, { rz: .78 }); }); }
      R.barrel(-1.35, .35, .23, .5); R.ball('tulang', -1.35, .5, .35, .21, { s: [1, .5, 1] }); R.box('kulit', 1.3, .17, .35, .4, .34, .3); R.ball('tulang', 1.3, .36, .35, .15, { s: [1, .5, .8] }); R.done();
      const P = new Rakit(G, ...PERAHU, .28, 1, 52); P.G.position.y = .2; P.box('papan', 0, .3, 0, 1.5, .08, .56); for (const s of [-1, 1]) { P.box('papan', 0, .34, s * .3, 1.6, .26, .06, { rx: s * .3 }); P.box('balok', 0, .48, s * .35, 1.66, .06, .09); for (const e of [-1, 1]) P.box('papan', e * .95, .4, s * .15, .5, .3, .06, { rx: s * .24, ry: e * s * .62 }); } P.box('balok', -.3, .42, 0, .18, .05, .62); P.box('balok', .35, .42, 0, .18, .05, .62); P.beam('balok', [-.7, .52, .34], [.75, .6, .5], .045); P.box('papan', .86, .61, .52, .3, .03, .15, { ry: .1 }); for (const e of [-.5, .5]) P.cyl('balok', e, -.06, 0, .08, .08, .9, 7, { rx: Math.PI / 2 }); P.done();
      const L = G.userData.apung = APUNG.map(([x, z]) => { const q = new Rakit(G, x, z, x, 1.5, 53); q.cyl(B_.daun[0], 0, .03, 0, .3, .3, .03, 9); for (let i = 0; i < 6; i++) q.at(0, .05, 0, 0, i * 1.047, 0, () => q.box('tulang', .2, .05, 0, .16, .02, .13, { rz: .6, cast: 0 })); q.box('lampu', 0, .17, 0, .17, .22, .17, { cast: 0 }); for (const y of [.06, .29]) q.box('balok', 0, y, 0, .21, .03, .21); return q.done(); }); L.forEach(q => q.userData.live = 1);
    },
  ];
  // what one cannot walk through: [x, z, half width, half depth], and which of it is too high to jump
  const PADAT = [[[-6.2, 12.9, .2, .18], [-12.35, 5.5, .22, .18], [-1.9, 12.25, .22, .18], [4.55, 9.9, .22, .18]], [[16.6, .7, 1.95, 1.35, 1], [15.5, 1.3, .8, .8, 1], [17.7, 1.3, .8, .8, 1], [15.45, 2.65, .42, .3], [17.75, 2.5, .36, .3], [11.3, 2.35, .3, .25], [19.1, 3.3, .3, .25]], [[4.5, 5.5, .2, .18], [6.4, 5.5, .2, .18], [5.45, 5.5, 1, .2]], [[-10.75, 13.2, 1.15, .36], [-12.1, 13.5, .32, .28], [-9.45, 13.5, .32, .26], [5.35, 13.35, 1.2, .5]]];
  function dirikan(S) { // built at the very end, with dice of its own, so that nothing older moves
    const d0 = dr; dr = mkRand(7301); const G = BANGUN.map(f => { const g = new D3.Group(); g.userData.flat = g.userData.live = 1; g.visible = false; S.add(g); f(g); return g; }), so = PADAT.map(L => L.map(([x, z, a, b, t]) => { const q = [x, z, 1e-5, 1e-5]; SOLID.push(q); return [q, a, b, t]; })); dr = d0; return { G, so, n: 0 };
  }
  function pasang(M, n) { M.n = n; M.G.forEach((g, i) => { g.visible = i < n; }); M.so.forEach((L, i) => { for (const [q, a, b, t] of L) { const on = i < n; q.lewat = 0; q[2] = on ? a : 1e-5; q[3] = on ? b : 1e-5; const B = A.shape; if (t && B) for (let x = -a; x <= a; x += CELL * .6) for (let z = -b; z <= b; z += CELL * .6) if ((x / a) ** 2 + (z / b) ** 2 < 1) { const k = cellAt(B, q[0] + x, q[1] + z); if (k >= 0) B.tall[k] = B.sky[k] = on ? 1 : 0; } } }); A.footKey = ''; if (n) { unstick(H); unstick(PET); } }
  const draw = t => { const M = WORLD.mekar; if (!M) return; const n = tahap(state.f); if (M.n !== n) pasang(M, n); if (n > 3) M.G[3].userData.apung.forEach((q, i) => { const k = t * .8 + APUNG[i][2]; q.position.y = .02 + Math.sin(k * 1.7) * .02; q.position.x = APUNG[i][0] + Math.sin(k * .31) * .16; q.rotation.y = Math.sin(k * .23) * .7; }); };
  function step(dt) { // the news, once, when he has come home and all is quiet
    if (state.area !== 'padang' || scene !== 'play' || FILM || SERBU || JAMUAN || UJI || state.bossOn || state.fight > 0 || BAN) { tenang = 0; return; } const n = tahap(state.f); if (!n || (state.f.mekar || 0) >= n) return;
    if ((tenang += dt) < tune.kampung_kabar) return; tenang = 0; state.f.mekar = n; save(); banner(...KABAR_KAMPUNG[n - 1]); sfx('chest');
  }
  function titik(o) { // each new thing has a word to say
    if (state.area !== 'padang') return; const n = tahap(state.f), P = (x, z, r, ...L) => o.push([x, z, r, 'Look', () => talk(L)]);
    if (n > 0) P(LADANG[0] + .5, LADANG[1] + .3, 1.3, ['', 'The wheat stands waist-high. In the middle is a scarecrow with a dented helmet.'], [HERO_, 'That helmet looks like the one I lost.']);
    if (n > 1) P(RUMAH[0] + .75, RUMAH[1] + 1.9, 1.3, ['', 'There is a sign on the door: "Nailsmith. Knock hard, my ears have been at the anvil for years."'], ['', 'You hear a hammer inside, then someone singing out of tune.']);
    if (n > 2) P(JEMUR[0], JEMUR[1] + .6, 1.2, ['', 'A carpet from Dusk Town. The four seasons are woven along the edge, and in the middle a wolf pup with a tail of light.'], ...state.f.kiru ? [[KIRU_, 'Peep?', 1]] : []);
    if (n > 3) P(PERAHU[0] - .1, PERAHU[1] - .75, 1.2, ['', 'A small boat where the children learn to row. A name is carved on the bow: "The Sunken Paladin".'], [HERO_, 'I didn\'t sink. I dived.']);
  }
  return { dirikan, draw, step, titik, tahap };
})();
