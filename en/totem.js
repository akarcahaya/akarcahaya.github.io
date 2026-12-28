// PROTOTYPE - NOT FOR PRODUCTION
// The trail totems: one stands in every place of the country map, and whoever travels by light arrives in front of it.
// From a totem the way is free. The Trail Stone does the same from anywhere, but one stone is spent on each journey. Only places already visited can be chosen.
'use strict';
const TOTEM_ = { padang: [-.9, 1.2], hutan: [22.1, 8.5], rawa: [21.1, 6], puncak: [2, 5.6], tebing: [-24.9, 9.2], kawah: [-27.4, 9], kota: [-27.9, 8.5], dasar: [-28.9, 7.5], telaga: [-2.2, 6.4], lembah: [-30.4, 6], senja: [-24.4, 6.2], lantaisemi: [-7.4, 2.8], pucuk: [-5.2, 4.2] };
BARANG.batujejak = { k: 'pakai', n: 'Trail Stone', d: () => 'Opens the country map from anywhere. Choose a place you have visited and appear in front of its totem. Each journey uses one.', use: () => totem.pakai() };
RESEP.push({ k: 'batujejak', j: 1, b: [['inti', 1], ['embun', 1]], buka: () => state.f.totem0, dari: 'Touch a Trail Totem' }); CEPAT.push('batujejak');
const totem = (() => {
  let kilat = 0, pinjam = 0; const CY = '#7ff0ff', dekat = () => { const q = TOTEM_[state.area]; return !!q && Math.hypot(q[0] - H.x, q[1] - H.z) < 2.6; };
  const larang = () => state.fight || state.bossOn || SERBU || UJI || LAT || ULANG || CEKAL || BURU ? 'You cannot travel while fighting' : '';
  // ---- the thing itself: three carved faces on a stepped foot, held by a root, a ring with a crystal above
  function dirikan(id, S, W) {
    const q = TOTEM_[id]; if (!q) return; const m0 = S.children.length, s0 = SOLID.length, g = new D3.Group(); g.position.set(q[0], 0, q[1]); S.add(g); const L_ = (c, e) => new D3.MeshLambertMaterial({ color: c, emissive: e }), batu = L_('#a89a7c', '#1c1810'), tua = L_('#7a6e58', '#14110b'), emas = L_('#d9a24e', '#4a2c0a'), akar = L_('#6b4526', '#1a0e06'), daun = L_('#5f9a48', '#122208'), cy = glowM(CY, 1.5);
    const cyl = (a, b, h, y, m, n = 8) => { const o = put(g, new D3.CylinderGeometry(a, b, h, n), m); o.position.y = y; o.rotation.y = Math.PI / n; return o; };
    cyl(1.02, 1.1, .16, .08, tua); cyl(.8, .88, .16, .24, batu); cyl(.62, .68, .1, .37, tua); for (let i = 0; i < 8; i++) { const a = i * .7854; const o = box(g, Math.cos(a) * .9, .172, Math.sin(a) * .9, .16, .02, .07, cy, { ry: -a }); o.castShadow = false; }
    [[.72, .58, .74, .42], [.66, .56, .68, 1.02], [.6, .54, .62, 1.6]].forEach(([w, h, d, y], i) => { // each face looks another way of being awake: a root sleeper, Kiru, the old moon
      box(g, 0, y + h / 2, 0, w, h, d, i === 1 ? tua : batu); box(g, 0, y + h + .01, 0, w + .1, .06, d + .1, i === 1 ? batu : tua); const z = d / 2; box(g, 0, y + h * .74, z + .04, w * .92, .1, .12, i === 1 ? batu : tua); box(g, 0, y + h * .46, z + .07, .11, .22, .16, i === 1 ? batu : tua);
      for (const s of [-1, 1]) { const e = box(g, s * w * .27, y + h * .55, z + .015, .15, i === 0 ? .05 : .1, .05, cy); e.castShadow = false; if (i === 1) { const t = put(g, new D3.ConeGeometry(.12, .34, 4), batu); t.position.set(s * .34, y + h + .12, 0); t.rotation.z = -s * .45; box(g, s * .1, y + .1, z + .04, .07, .12, .06, emas); } else box(g, s * w * .3, y + h * .2, z + .02, .16, .05, .05, tua); }
      if (i !== 1) box(g, 0, y + h * .16, z + .02, w * .4, .05, .06, tua); });
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) box(g, s * (.52 + i * .17), 1.86 + i * .11, -.04, .24, .3 - i * .05, .1, i === 1 ? emas : batu, { rz: s * (.35 + i * .16) }); // wings
    for (let i = 0; i < 15; i++) { const a = i * .62 + 1, y = .3 + i * .125, r = .5 - i * .006, o = put(g, new D3.SphereGeometry(.1 - i * .003, 5, 4), akar); o.position.set(Math.cos(a) * r, y, Math.sin(a) * r); o.scale.set(1.25, .95, 1.25); if (i % 4 === 2) { const l = put(g, new D3.SphereGeometry(.13, 5, 4), daun); l.position.set(Math.cos(a) * (r + .1), y + .06, Math.sin(a) * (r + .1)); l.scale.set(1, .4, .7); } }
    const live = new D3.Group(); live.position.y = 2.72; live.userData.live = 1; g.add(live); const cincin = put(live, new D3.TorusGeometry(.42, .055, 6, 16), emas), k = put(live, kristalG(.17, .5, 3), glowM(CY, 1.7)), kulit = put(live, kristalG(.24, .66, 3), new D3.MeshBasicMaterial({ color: lin(CY), transparent: true, opacity: .28, depthWrite: false })); for (const o of [cincin, k, kulit]) o.castShadow = false;
    const tapak = put(live, new D3.RingGeometry(1.16, 1.3, 32).rotateX(-Math.PI / 2), new D3.MeshBasicMaterial({ color: lin(CY), transparent: true, opacity: .3, depthWrite: false })); tapak.position.y = -2.66; tapak.castShadow = tapak.receiveShadow = false;
    SOLID.push([q[0], q[1], .75, .6]); bendaLepas(S, m0, s0, [[q[0], q[1], .72, .55, 0]], 'batu'); W.totem = { x: q[0], z: q[1], live, cincin, k, kulit, tapak, lagi: 0 };
  }
  function draw(t, dt) {
    const W = WORLD.totem; if (!W || Math.abs(W.x - look.x) > 17) return; kilat = Math.max(0, kilat - dt * .8); const n = scene === 'play' && dekat() ? 1 : 0; W.lagi += (n - W.lagi) * Math.min(1, dt * 4); const u = W.lagi + kilat * 1.6;
    W.cincin.rotation.set(Math.sin(t * .8) * .35, t * (.7 + u * 2), 0); W.k.position.y = W.kulit.position.y = Math.sin(t * 1.7) * .05; W.k.rotation.y = -t * (.8 + u * 2); W.kulit.rotation.y = t * .5; W.kulit.scale.setScalar(1 + .05 * Math.sin(t * 3) + u * .25); W.tapak.material.opacity = .16 + .08 * Math.sin(t * 2) + u * .5; W.tapak.scale.setScalar(1 + u * .06);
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
