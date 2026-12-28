// PROTOTYPE - NOT FOR PRODUCTION
// The trail totems: one stands in every place of the country map, and whoever travels by light arrives in front of it.
// From a totem the way is free. The Trail Stone does the same from anywhere, but one stone is spent on each journey. Only places already visited can be chosen.
'use strict';
const TOTEM_ = { padang: [-.9, 1.2], hutan: [22.1, 8.5], rawa: [21.1, 6], puncak: [2, 5.6], tebing: [-24.9, 9.2], kawah: [-27.4, 9], kota: [-27.9, 8.5], dasar: [-28.9, 7.5], telaga: [-2.2, 6.4], lembah: [-30.4, 6], senja: [-22.5, 8], lantaisemi: [-7.4, 2.8], pucuk: [-5.2, 4.2] };
BARANG.batujejak = { k: 'pakai', n: 'Trail Stone', d: () => 'Opens the country map from anywhere. Choose a place you have visited and appear in front of its totem. Each journey uses one.', use: () => totem.pakai() };
RESEP.push({ k: 'batujejak', j: 1, b: [['inti', 1], ['embun', 1]], buka: () => state.f.totem0, dari: 'Touch a Trail Totem' }); CEPAT.push('batujejak');
const totem = (() => {
  let kilat = 0, pinjam = 0; const CY = '#7ff0ff', dekat = () => { const q = TOTEM_[state.area]; return !!q && Math.hypot(q[0] - H.x, q[1] - H.z) < 2.6; };
  const larang = () => state.fight || state.bossOn || SERBU || UJI || LAT || ULANG || CEKAL || BURU ? 'You cannot travel while fighting' : '';
  // ---- the thing itself: three carved faces, old and worn, each a stone of its own that leans a little and slowly looks around ----------
  const derau = (x, y, z, s) => (vn(x * 5 + z * 3.1, y * 5 - z * 2.3, s) + vn(z * 5 + y * 2.7, x * 4 + y * 3.7, s + 7)) - 1; let BT = null;
  function bahanBatu() { // one weathered stone: grain, pits, cracks and moss, and the same cracks once more as depth
    if (BT) return BT; const retak = (x, y) => { let m = 1; for (const [a, b, c, k] of [[9, 0, .55, 3], [40, 64, -.7, 8], [58, 12, .25, 13]]) { const u = a + (y - b) * c + (vn(y / 5, k, 21) - .5) * 9, n = vn(y / 11, k, 5); if (n > .36) m = Math.min(m, Math.abs(x - u) / 1.5); } return m; }, lubang = (x, y) => vn(x / 2.6, y / 2.6, 31) > .79 ? 1 : 0, tinggi = (x, y) => .55 + (vn(x / 7, y / 6, 3) - .5) * .5 + (h2(x, y, 4) - .5) * .12 - (retak(x, y) < 1 ? .45 : 0) - lubang(x, y) * .25;
    const P = ['#3d372c', '#5c5444', '#7a705a', '#948970', '#aca083', '#c4b898'], G = ['#3f5128', '#5b6f31', '#7c8b41'], lukis = f => B => { for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) B.d[y * 64 + x] = f(x, y); }, abu = Array.from({ length: 16 }, (_, k) => '#' + (k * 17).toString(16).padStart(2, '0').repeat(3));
    const map = tex(64, 64, lukis((x, y) => { const m = vn(x / 8, y / 10, 12); return retak(x, y) < .7 ? pick(P, 0) : m > .76 ? pick(G, (m - .76) * 9 + h2(x, y)) : pick(P, tinggi(x, y) * 5.2 + (vn(x / 15, y / 20, 17) - .5) * 1.6); }), { mip: 1 }), bump = tex(64, 64, lukis((x, y) => pick(abu, tinggi(x, y) * 15)), { mip: 1 }); bump.colorSpace = D3.NoColorSpace;
    return BT = new D3.MeshLambertMaterial({ map, bumpMap: bump, bumpScale: 2.4, vertexColors: true, emissive: '#2b261b' });
  }
  function lapuk(g, s, k, lumut = 1) { // the colour of age, corner by corner: dark below, worn pale at the edges, moss where rain stays
    const p = g.attributes.position, n = g.attributes.normal, c = new Float32Array(p.count * 3); g.computeBoundingBox(); const b = g.boundingBox, h = b.max.y - b.min.y || 1;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), u = (y - b.min.y) / h, q = derau(x, y, z, s + 3), l = k * (.84 + .5 * Math.min(1, u * 1.7) + q * .26), m = lumut * Math.max(0, Math.min(1, (n.getY(i) - .35) * 1.5 + q * 1.5 - .55)); c.set([l * (1 - m * .5), l * (1 - m * .06), l * (1 - m * .68)], i * 3); } g.setAttribute('color', new D3.BufferAttribute(c, 3)); return g;
  }
  function bongkah(w, h, d, s, k = 1, aus = 1, lumut = 1) { // a block with its edges rounded by time, its faces uneven, a corner or two knocked off
    const e = v => Math.max(2, Math.min(7, Math.ceil(v / .1))), g = new D3.BoxGeometry(w, h, d, e(w), e(h), e(d)), p = g.attributes.position, n = g.attributes.normal, U = g.attributes.uv, r = Math.min(w, h, d) * .26, a = new D3.Vector3(), q = new D3.Vector3(), H_ = [w / 2 - r, h / 2 - r, d / 2 - r], J = (v, m) => Math.max(-m, Math.min(m, v)), t = Math.min(w, h, d) * .13 * aus;
    for (let i = 0; i < p.count; i++) { a.fromBufferAttribute(p, i); const f = [n.getX(i), n.getY(i), n.getZ(i)].map(Math.abs), uv = f[0] > .5 ? [a.z, a.y] : f[1] > .5 ? [a.x, a.z] : [a.x, a.y]; q.set(J(a.x, H_[0]), J(a.y, H_[1]), J(a.z, H_[2])); const o = a.clone().sub(q).normalize(), sudut = Math.abs(a.x) / w + Math.abs(a.y) / h + Math.abs(a.z) / d, m = derau(a.x, a.y, a.z, s), pecah = sudut > 1.12 ? Math.max(0, derau(Math.sign(a.x), Math.sign(a.y), Math.sign(a.z), s + 11)) * r * 1.5 * aus : 0; a.copy(q).addScaledVector(o, r + m * t - pecah); p.setXYZ(i, a.x, a.y, a.z); n.setXYZ(i, o.x, o.y, o.z); U.setXY(i, uv[0] * .8 + s * .37, uv[1] * .8 + s * .21); }
    return lapuk(g, s, k, lumut);
  }
  function cakram(R, h, s, k) { // a slab laid by hand: no side as long as the next
    const g = new D3.CylinderGeometry(R * .94, R, h, 15, 2), p = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), l = Math.hypot(x, z); if (l > .1) { const m = 1 + derau(x / l * .5, 0, z / l * .5, s) * .13; p.setXYZ(i, x * m, y + derau(x, 0, z, s + 5) * .035, z * m); } const v = p.getX(i), w = p.getZ(i); U.setXY(i, v * .8 + s * .3, w * .8 + y * .8); } g.computeVertexNormals(); return lapuk(g, s, k, .7);
  }
  function satukan(L) { // many small stones, one drawing
    let n = 0; const D = L.map(([g, x, y, z, rx = 0, ry = 0, rz = 0]) => { const q = g.index ? g.toNonIndexed() : g; q.applyMatrix4(new D3.Matrix4().makeRotationFromEuler(new D3.Euler(rx, ry, rz)).setPosition(x, y, z)); n += q.attributes.position.count; return q; }), g = new D3.BufferGeometry(); for (const [k, s] of [['position', 3], ['normal', 3], ['uv', 2], ['color', 3]]) { const a = new Float32Array(n * s); let i = 0; for (const q of D) { a.set(q.attributes[k].array, i); i += q.attributes[k].array.length; } g.setAttribute(k, new D3.BufferAttribute(a, s)); } return g;
  }
  let RUPA = null; function rupa() { // worked out once, the same in every land
    if (RUPA) return RUPA; const kaki = [[cakram(1.1, .17, 1, .74), 0, .08, 0], [cakram(.88, .18, 2, 1), .03, .245, -.02, .012, .4, -.015], [cakram(.68, .13, 3, .8), -.02, .385, .01, 0, 1.1, .02]]; for (const [x, z, r, s] of [[1.12, .5, .2, 4], [-1.15, .2, .16, 5], [-.86, .86, .13, 6], [.72, -.95, .19, 7]]) kaki.push([bongkah(r * 1.5, r, r * 1.2, s, .8), x, r * .36, z, .1, s, .14]);
    const muka = [[.8, .62, .78, 0, .03, -.025], [.7, .6, .7, 1, -.07, .03], [.62, .58, .62, 2, .06, -.035]].map(([w, h, d, i, ry, rz]) => { // each face looks another way of being awake: a root sleeper, Kiru, the old moon
      const z = d / 2, t = i * 10 + 20, L = [[bongkah(w, h, d, t, i === 1 ? .84 : 1), 0, 0, 0], [bongkah(w * 1.1, .1, d * 1.08, t + 1, i === 1 ? 1.05 : .82, .7), 0, h * .5, 0, 0, .05, .02]], M = [];
      for (const s of [-1, 1]) { L.push([bongkah(w * .46, .12, .17, t + 2 + s, 1.08, .7, .5), s * w * .235, h * .27, z + .02, .1, 0, s * (i === 0 ? -.16 : i === 1 ? .24 : .06)], [bongkah(w * .32, .15, .12, t + 5 + s, .96, .7, .2), s * w * .29, -h * .2, z - .005, 0, 0, s * .12], [bongkah(.21, .14, .03, t + 6, .3, .2, 0), s * w * .25, h * .08, z + .012]); M.push([s * w * .25, h * .08, z + .034, .15, i === 0 ? .045 : .085]); if (i === 1) L.push([bongkah(.2, s < 0 ? .24 : .36, .16, t + 8 + s, .95), s * .28, h * .5 + .15, -.02, 0, s * .2, -s * .3]); }
      L.push([bongkah(.15, .27, .19, t + 9, 1.08, .8, .2), .01, -h * .02, z + .04, -.14], [bongkah(w * .42, .055, .07, t + 12, i === 1 ? .5 : .62, .5, 0), .015, -h * .33, z + .012, 0, 0, i === 2 ? -.07 : .03]); if (i === 1) for (const s of [-1, 1]) L.push([bongkah(.065, .12, .06, t + 13, 1.3, .3, 0), s * .1, -h * .38, z + .035]);
      if (i === 2) for (const [s, u] of [[-1, 3], [1, 2]]) for (let k = 0; k < u; k++) L.push([bongkah(.27, .3 - k * .05, .12, t + 14 + k + s, k === 1 ? .82 : 1, 1.1), s * (.47 + k * .17), -.04 + k * .12, -.05, 0, s * -.12, s * (.32 + k * .17)]); // wings; the tip of one was lost long ago
      return { g: satukan(L), M, y: [.77, 1.37, 1.95][i], ry, rz }; });
    const akar = [[0, 2.35], [2.4, 1.55]].map(([a, t], k) => { const P = [], R = []; for (let i = 0; i <= 11; i++) { const u = i / 11, w = a + u * (k ? 3.4 : 5.2), r = (.98 - Math.min(1, u * 4) * .42) - u * .05 + Math.sin(i * 1.9 + k) * .025; P.push([Math.cos(w) * r, .06 + u * t, Math.sin(w) * r]); R.push((k ? .075 : .1) * (1.15 - u * .85)); } return tube(P, R, 7, { rough: .12 }); });
    return RUPA = { kaki: satukan(kaki), muka, akar };
  }
  function dirikan(id, S, W) {
    const q = TOTEM_[id]; if (!q) return; const m0 = S.children.length, s0 = SOLID.length, g = new D3.Group(), R = rupa(), batu = bahanBatu(); g.position.set(q[0], 0, q[1]); S.add(g); const L_ = (c, e) => new D3.MeshLambertMaterial({ color: c, emissive: e, flatShading: true }), emas = new D3.MeshLambertMaterial({ color: '#d9a24e', emissive: '#4a2c0a' }), daun = L_('#6f9a48', '#122208'), cy = glowM(CY, 1.5), mata = [];
    put(g, R.kaki, batu); for (const a of R.akar) put(g, a, M_.bark); for (const [i, u] of [.5, 1.3, 2.2, 3.7, 4.4, 5.6].entries()) { const o = put(g, new D3.PlaneGeometry(.2, .035), cy, 0); o.rotation.set(-Math.PI / 2, 0, -u + (i % 2) * .5); o.position.set(Math.cos(u) * .86, .348, Math.sin(u) * .8); o.receiveShadow = false; }
    for (const [x, y, z, r] of [[.5, .43, .52, .12], [-.42, 1.1, .36, .1], [.36, 1.72, .3, .09], [-.6, .36, .5, .13], [-.28, 2.27, .14, .1], [.44, 1.12, -.1, .11]]) { const l = put(g, new D3.IcosahedronGeometry(r, 0), daun); l.position.set(x, y, z); l.scale.set(1.2, .5, .9); l.rotation.y = x * 9; }
    const kepala = R.muka.map((m, i) => { const k = new D3.Group(); k.userData.live = 1; k.position.y = m.y; k.rotation.set(0, m.ry, m.rz); put(k, m.g, batu); for (const [x, y, z, w, h] of m.M) { const e = put(k, new D3.BoxGeometry(w, h, .03), cy, 0); e.position.set(x, y, z); e.receiveShadow = false; mata.push(e); } g.add(k); return { k, ry: m.ry, rz: m.rz, i }; });
    const live = new D3.Group(); live.position.y = 2.78; live.userData.live = 1; g.add(live); const cincin = put(live, new D3.TorusGeometry(.42, .05, 8, 28), emas), k = put(live, kristalG(.17, .5, 3), glowM(CY, 1.7)), kulit = put(live, kristalG(.24, .66, 3), new D3.MeshBasicMaterial({ color: lin(CY), transparent: true, opacity: .28, depthWrite: false })); for (const o of [cincin, k, kulit]) o.castShadow = false;
    const tapak = put(live, new D3.RingGeometry(1.2, 1.32, 40).rotateX(-Math.PI / 2), new D3.MeshBasicMaterial({ color: lin(CY), transparent: true, opacity: .3, depthWrite: false })); tapak.position.y = -2.74; tapak.castShadow = tapak.receiveShadow = false;
    SOLID.push([q[0], q[1], .75, .6]); bendaLepas(S, m0, s0, [[q[0], q[1], .72, .55, 0]], 'batu'); W.totem = { x: q[0], z: q[1], live, cincin, k, kulit, tapak, kepala, mata, lagi: 0 };
  }
  function draw(t, dt) {
    const W = WORLD.totem; if (!W || Math.abs(W.x - look.x) > 17) return; kilat = Math.max(0, kilat - dt * .8); const n = scene === 'play' && dekat() ? 1 : 0; W.lagi += (n - W.lagi) * Math.min(1, dt * 4); const u = W.lagi + kilat * 1.6;
    W.cincin.rotation.set(Math.sin(t * .8) * .35, t * (.7 + u * 2), 0); W.k.position.y = W.kulit.position.y = Math.sin(t * 1.7) * .05; W.k.rotation.y = -t * (.8 + u * 2); W.kulit.rotation.y = t * .5; W.kulit.scale.setScalar(1 + .05 * Math.sin(t * 3) + u * .25); W.tapak.material.opacity = .16 + .08 * Math.sin(t * 2) + u * .5; W.tapak.scale.setScalar(1 + u * .06);
    for (const { k, ry, rz, i } of W.kepala) { k.rotation.y = ry + Math.sin(t * .42 + i * 2.1) * .075 * (1 + u); k.rotation.z = rz + Math.sin(t * .6 + i * 1.7) * .008; k.position.y = [.77, 1.37, 1.95][i] + (Math.sin(t * 1.1 - i * .8) * .5 + .5) * .012 * i + u * .035 * i; } W.live.position.y = 2.78 + u * .12; W.tapak.position.y = -W.live.position.y + .04;
    W.mata.forEach((e, n) => { const i = n >> 1, w = (t * .23 + i * .37) % 1; e.scale.y = w < .035 ? .15 + Math.abs(w - .0175) * 48 : 1 + u * .35; }); // now and then one of them blinks
    if (vr() < dt * (3 + u * 14)) { const a = vr() * 6.28; burst(W.x + Math.cos(a) * .9, .2, W.z + Math.sin(a) * .8, 1, CY, .25, { g: -1.3, l: 1.3 }); }
  }
  function cahaya() { kilat = 1; rune(H.x, H.z, 1.7, CY, 1.2); beam(H.x, H.z, .8, CY, .9, 10); rays(H.x, 1, H.z + .3, 4, CY, .7); burst(H.x, .6, H.z, 60, '#bff8ff', 3.4, { g: -2.4, l: 1.1 }); lamp(H.x, 1.4, H.z + .8, CY, 26, 9, .9); sfx('fuse'); }
  const titik = id => { const q = TOTEM_[id]; return q ? [q[0], q[1] + 1.15] : LANDS[id].start; };
  async function pergi(id, gratis) { // light, the journey, light again
    if (!gratis) { if (!count('batujejak')) return; state.bag.batujejak--; save(); } H.vx = H.vz = 0; cahaya(); shake = .1; if (!STILL) { scene = 'fade'; H.laku = null; await wait_(620); if (scene !== 'fade') return; } H.right = 1; H.back = 0;
    await travel(id, ...titik(id)); cahaya(); burst(H.x, 1.4, H.z, 30, '#ffe9a8', 2.6, { g: -1, l: 1 });
  }
  function pakai() { // the stone is only spent when a place is chosen, so it is handed back here
    const no = larang(); if (no) return no; if (scene === 'menu') menu.close(); if (scene !== 'play') return 'Not possible right now'; pinjam = 1; state.bag.batujejak++; openWorld('batu'); pinjam = 0; return '';
  }
  function sentuh() {
    if (state.f.totem0) { kilat = .7; sfx('fuse'); return openWorld('totem'); }
    talk([['', 'Three stone faces open their eyes. The crystal above them turns, and your footprints light up one by one, back along the way you came.'], ['', 'The Trail Totem remembers every place you have set foot in. From any totem you can go to any other.'], [HERO_, 'There are two small stones at its foot. They are warm.']], () => { flag('totem0'); give('batujejak', 2); kilat = 1; sfx('level'); banner('Trail Totem', 'You received 2 Trail Stones, for travelling from anywhere'); later(1.5, () => { if (scene === 'play') openWorld('totem'); }); });
  }
  const spots = o => { const q = TOTEM_[state.area]; if (q && !larang()) o.push([q[0], q[1] + 1, 1.6, 'Teleport', sentuh]); };
  function kata() { // what the country map says, and whether a place may be touched
    const no = larang(), n = count('batujejak') - pinjam; if (no) return [no, 0]; if (dekat()) return ['The Trail Totem is glowing. Choose a place you have visited', 2]; if (n) return [`Trail Stones: ${n}. Each journey uses 1`, 1]; return ['Pick a place to walk there. Teleporting needs a totem or a Trail Stone', 0];
  }
  return { dirikan, draw, pergi, pakai, spots, kata, dekat, titik };
})();
