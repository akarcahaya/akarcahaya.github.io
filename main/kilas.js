// PROTOTYPE - NOT FOR PRODUCTION
// What the narrator tells is seen in the land itself: every page is a small scene with its own place, people, light and camera.
// A page may lie in another land. The land, the people, the foes and the story are put back exactly as they were before what comes next begins.
'use strict';
let KILAS = null; // what waits behind the curtain while the narrator speaks; nothing is saved until it is back
const KISAH_ = {}; // the scenes by name: di (land, else here), kam, f (story flags, only for the eye), lagu, siap(K), tiap(K, t, dt), lanjut(K, n) for a further page in the same place
const kilas = (() => {
  let cast = [], benda = [], waktu = 0, kini = '';
  const K = {
    orang(k, pose, x, z, right = 1, o = {}) { const p = { F: pemeran(k), pose, x, y: 0, z, right, w: .52, big: 1, ph: 0, ke: null, v: 1.1, terang: 0, ...o }; cast.push(p); return p; },
    warga(k, n, x, z, right = 1, o = {}) { return K.orang('warga', n === null ? t => `${k}_diam${((t / 2.6 + x) * 8 | 0) % 8}` : typeof n === 'number' ? k + n : n, x, z, right, { k, w: k === 'bram' ? .66 : k === 'anak' ? .4 : .52, ...o }); },
    laras(n, x, z, right = 1, o = {}) { return K.orang('laras', n === null ? t => 'laras_diam' + (t / 2.8 * 8 | 0) % 8 : 'laras' + n, x, z, right, { w: .72, jalan: i => 'laras' + i % 4, v: 1.3, ...o }); },
    tala(n, x, z, right = 1, o = {}) { return K.orang('tala', n === null ? t => 'tala_diam' + (t / 2.6 * 8 | 0) % 8 : 'tala' + n, x, z, right, { w: .4, ...o }); },
    hero(x, z, right = 1, pose = null, back = 0) { FILM.kosong = 0; H.x = x; H.z = z; H.y = 0; H.right = right; H.back = back; H.ph = 0; H.still = clock; FILM.pose = pose; },
    kiru(x, z, right = 1) { FILM.sendiri = 0; PET.x = x; PET.z = z; PET.y = 0; PET.right = right; PET.ph = 0; PET.act = null; PET.since = clock; },
    tanpa() { FILM.kosong = 1; FILM.sendiri = 1; },
    taruh(m) { m.userData.live = 1; SC.add(m); benda.push(m); return m; },
    kamera: (...a) => potongKe(...a), geser: (...a) => kameraKe(...a),
    lentera(x, y, z, s = 1) { const g = new D3.Group(), a = new D3.Mesh(new D3.CylinderGeometry(.085, .085, .2, 6), new D3.MeshBasicMaterial({ color: lin('#ffb84e').multiplyScalar(1.5) })), c = new D3.MeshLambertMaterial({ color: '#4a3424' }), b = new D3.Mesh(new D3.ConeGeometry(.14, .1, 6), c), d = new D3.Mesh(new D3.CylinderGeometry(.11, .11, .04, 6), c); b.position.y = .15; d.position.y = -.12; g.add(a, b, d); g.position.set(x, y, z); g.scale.setScalar(s); return K.taruh(g); },
    langit(sun, sky) { if (!K.asal_) { const B = A, s = B.sun, l = B.sky; K.asal_ = () => { B.sun = s; B.sky = l; }; } A.sun = sun; A.sky = sky; air(); }, // another hour of the day, only for this scene
    salju(L) { const g = new D3.Group(); g.userData.flat = g.userData.pinjam = 1; const n = semi_() ? 50 : 1; for (const [x, z, r, h] of L) gundukan(g, x, .01, z, r * n, h * n * (n > 1 ? 1.25 : 1), r * .5 * n); return K.taruh(g); },
    nyala(x, y, z, c, i, d, dt) { if ((K.ny = (K.ny || 0) + dt) > .1) { K.sek = 1; } if (K.sek) lamp(x, y, z, c, i, d, .34, { grow: 0 }); }, // a light that stays as long as the scene feeds it
    hujan(n, x0, x1, z0, z1, c, dt, o = {}) { if (dt && vr() < dt * n) burst(x0 + (x1 - x0) * vr(), .1 + vr() * (o.h || 2), z0 + (z1 - z0) * vr(), 1, c, .3, { g: -.5, l: 2, s: 5, ...o }); },
  };
  const asli = new Set(Object.keys(K)), bersih = () => { if (K.asal_) K.asal_(); for (const k in K) if (!asli.has(k)) delete K[k]; for (const p of cast) p.F.usai(); for (const m of benda) { SC.remove(m); m.traverse(o => { if (o.isMesh) { o.geometry.dispose(); if (!m.userData.pinjam) o.material.dispose(); } }); } cast = []; benda = []; };
  function pasang(nama) { // the curtain is down: another place, other people
    const S = KISAH_[nama], di = S.di || KILAS.area; bersih(); kini = nama; waktu = 0; FX = []; RING = []; NUM = []; LAHAR.t = KILAS.lahar; if (state.area !== di) { land(di); state.area = di; } state.f = { ...KILAS.f, ...S.f }; for (const k in S.f) if (!S.f[k]) delete state.f[k]; air(); MOOD.hold = 0; MOOD.to = 0;
    Object.assign(FILM, { pose: null, kosong: 0, sendiri: 0, kaki: null, lagu: S.lagu || 'judul' }); K.tanpa(); potongKe(...S.kam); look.set(KAM.x, 0, KAM.z); FILM.fokus = { x: KAM.x, z: KAM.z }; if (S.gelap) dim(S.gelap, 99); S.siap(K);
  }
  const gambar = (t, dt) => {
    FILM.fokus = { x: KAM.x, z: KAM.z }; for (const p of cast) {
      let n = typeof p.pose === 'function' ? p.pose(t) : p.pose, lean = p.lean ? p.lean(t) : 0;
      if (p.ke) { const a = p.ke[0] - p.x, b = p.ke[1] - p.z, l = Math.hypot(a, b), v = p.v * dt; if (l <= v || l < .03) { p.ke = null; p.ph = 0; if (p.tiba) p.tiba(p); } else { p.x += a / l * v; p.z += b / l * v; p.ph += v * 5.4; if (Math.abs(a) > .1) p.right = Math.sign(a); const i = p.ph / 2 | 0; n = p.jalan ? p.jalan(i) : `${p.k}_jalan${STEPS_[p.k][i % 4]}`; } }
      const F = p.F.f; if (F.tunggu) continue; F.big = p.big; F.move(lean, 0, dt); if (p.c) F.m.color.set(p.c); F.show(n, p.x, p.y, p.z, p.right < 0, p.g || 0, p.y > .3 ? .01 : p.w); F.glow(p.terang, p.tc || '#ffd9a0');
    }
  };
  const tiap = dt => { waktu += dt; K.sek = 0; if ((K.ny = (K.ny || 0)) > .1) K.ny = 0; const S = KISAH_[kini]; if (S.tiap) S.tiap(K, waktu, dt); K.sek = 0; };
  const kartu = t => { $('at').textContent = t; $('ad').hidden = false; void $('ad').offsetWidth; $('ad').classList.add('ada'); };
  return function (pages, then) {
    save(); pulangPaladin(); const h = [H.x, H.z, H.right, H.back], p = [PET.x, PET.z, PET.right, PET.y]; KILAS = { area: state.area, f: state.f, people: PEOPLE, foes: FOES, lahar: LAHAR.t, seru: SERBU }; for (const q of [...PEOPLE, ...FOES]) q.fig.hide(); PEOPLE = []; FOES = []; SERBU = null;
    const L = []; let lalu = '', ke = 0; for (const [nama, kata, judul] of pages) {
      const baru = nama !== lalu; ke = baru ? 0 : ke + 1; const n = ke; lalu = nama; if (judul) { L.push({ l: 3.4, in() { kartu(kata); sfx('temu'); }, tiap: (q, t, dt) => tiap(dt) }); continue; }
      if (baru) L.push({ l: .42, tiap: (q, t, dt) => { if (L.indexOf(FILM.L[FILM.i])) tiap(dt); tirai(q); } });
      L.push({ kata: [['', kata]], in() { if (baru) pasang(nama); else if (KISAH_[nama].lanjut) KISAH_[nama].lanjut(K, n, waktu); }, tiap: (q, t, dt) => { if (baru) tirai(1 - ruas(t, .12, .8)); tiap(dt); } });
    }
    L.push({ l: .42, tiap: (q, t, dt) => { tiap(dt); tirai(q); } });
    adegan_(L, () => { const w = KILAS; KILAS = null; $('ad').hidden = true; $('ad').classList.remove('ada'); bersih(); state.f = w.f; if (state.area !== w.area) { land(w.area); state.area = w.area; } else air(); PEOPLE = w.people; FOES = w.foes; SERBU = w.seru; LAHAR.t = w.lahar; [H.x, H.z, H.right, H.back] = h; [PET.x, PET.z, PET.right, PET.y] = p; H.ph = PET.ph = 0; H.still = clock; FX = []; RING = []; NUM = []; MOOD.hold = 0; MOOD.to = 0; KAM.k = KAM.to = 0; look.set(H.x, 0, H.z - .8);
      let g = 1; const terang = () => { if (KILAS) return; tirai(Math.max(0, g)); if (g > 0) setTimeout(terang, 25); g -= .06; }; terang(); then(); }, { gambar });
  };
})();
