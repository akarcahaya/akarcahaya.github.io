// PROTOTYPE - NOT FOR PRODUCTION
// Help for busy hands, all of it off until the player asks: flasks that are drunk by themselves, a blade that swings by itself
// at whatever is within reach, and feet that follow the road to the next goal. Nothing here is free: the flasks come out of
// the bag, every blow costs its breath, and dodging, guarding and skills stay with the player.
'use strict';
const PINTU_ = ['Naik', 'Turun', 'Masuk', 'Ke utara', 'Naik perahu', 'Ke pantai', 'Ke kampung', 'Pulang', 'Berlayar ke selatan', 'Naik Karang Tua'];
const oto = (() => {
  const KEEP = 'akar-cahaya-oto', PILIH_ = [0, 30, 50, 70], sah = q => ({ m: PILIH_.includes(q && +q.m) ? +q.m : 0, b: PILIH_.includes(q && +q.b) ? +q.b : 0, s: q && q.s ? 1 : 0 });
  let P = sah(), own = 0, minum = 0, jalan = 0, J = null, sia = 0; const letak = {}; // P: red and blue flask at how many percent, blade; J: the way being walked
  const keep = () => { own = 1; if (typeof state === 'object' && state) state.oto = { ...P }; try { localStorage.setItem(KEEP, JSON.stringify(P)); } catch (e) { /* the journey carries it */ } tanda(); };
  // ---- two small buttons beside the camera: walk to the goal, swing by itself ----------------------------------------------
  const tombol = (id, i, n, f) => { const b = document.createElement('button'); b.className = 'oto'; b.id = id; b.type = 'button'; b.setAttribute('aria-label', n); b.title = n; b.innerHTML = lambang(i, 1.5); b.onclick = () => { b.blur(); f(); }; $('mo').after(b); return b; };
  const bj = tombol('oj', 'jalan_', 'Jalan otomatis', () => ikut()), bs = tombol('os', 'serang_', 'Serang otomatis', () => tebas());
  function tanda() { bj.classList.toggle('on', !!jalan); bs.classList.toggle('on', !!P.s); bj.setAttribute('aria-pressed', !!jalan); bs.setAttribute('aria-pressed', !!P.s); }
  const kata = (s, c = '#fff3d0') => say(H.x, 2.7, H.z, s, c);
  function tebas() { if (scene !== 'play' || UJI) return; P.s = P.s ? 0 : 1; keep(); sfx('ui'); kata(P.s ? 'Serang otomatis menyala' : 'Serang otomatis mati'); }
  function henti(s) { if (!jalan) return; jalan = 0; J = null; tanda(); if (s) kata(s); if (s === 'Sampai') tuju.sampai(); }
  function ikut() { if (scene !== 'play' || UJI) return; if (jalan) return henti('Berhenti'); if (diMain()) return kata('Belum bisa sekarang'); if (!target()) return kata('Belum ada tempat untuk dituju'); jalan = 1; J = null; tanda(); sfx('ui'); kata(tuju.ada() ? goal()[0].split(' (')[0] : 'Menuju tujuan misi'); }
  // ---- the way: A* over the ground a body can stand on ----------------------------------------------------------------------
  function cari(tx, tz, rad) {
    const G = .4, N = 800, key = (i, j) => (i + N) * 2000 + j + N, bebas = new Map(), setengah = (i, j) => { const k = key(i, j); let v = bebas.get(k); if (v === undefined) { v = free3(H.x + i * G / 2, H.z + j * G / 2); bebas.set(k, v); } return v; }, ok = (i, j) => setengah(i * 2, j * 2);
    const jauh = (i, j) => Math.hypot(H.x + i * G - tx, H.z + j * G - tz), dari = new Map([[key(0, 0), null]]), harga = new Map([[key(0, 0), 0]]), U = [[jauh(0, 0), 0, 0]]; let best = [0, 0], bd = jauh(0, 0), n = 0;
    const taruh = q => { let i = U.length; U.push(q); while (i) { const p = i - 1 >> 1; if (U[p][0] <= q[0]) break; U[i] = U[p]; i = p; } U[i] = q; }, ambil = () => { const a = U[0], q = U.pop(); if (U.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= U.length) break; if (c + 1 < U.length && U[c + 1][0] < U[c][0]) c++; if (U[c][0] >= q[0]) break; U[i] = U[c]; i = c; } U[i] = q; } return a; };
    while (U.length && n++ < tune.oto_cari) {
      const [, i, j] = ambil(), d = jauh(i, j), h = harga.get(key(i, j)); if (d < bd) { bd = d; best = [i, j]; } if (d < rad) break;
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const u = i + a, v = j + b, k = key(u, v), c = h + Math.hypot(a, b) * G; if (harga.has(k) && harga.get(k) <= c || !ok(u, v) || a && b && (!ok(i + a, j) || !ok(i, j + b)) || !setengah(i * 2 + a, j * 2 + b)) continue; harga.set(k, c); dari.set(k, [i, j]); taruh([c + jauh(u, v), u, v]); }
    }
    const L = []; let c = best; while (c) { L.push([H.x + c[0] * G, H.z + c[1] * G]); c = dari.get(key(c[0], c[1])); } return { L: L.reverse(), sampai: bd < rad, sisa: bd };
  }
  const bangun = f => f.on && !f.dead && f.hp > 0 && !(f.in > 0), dekatLawan = r => { let b = null, d = r; for (const f of FOES) if (bangun(f) && !terkurung(f)) { const l = dist(H, f); if (l < d) { d = l; b = f; } } return b; };
  function arah(dt) { // where the feet go when nobody moves the wheel
    if (!jalan || H.act || scene !== 'play') return null; if (state.bossOn) { henti(); return null; }
    const f = dekatLawan(6); if (!f) sia = 0; else if (P.s && sia < 5) { const d = dist(H, f); sia = d > 2 ? sia + dt : 0; J = null; return d > 1.5 ? [(f.x - H.x) / d, (f.z - H.z) / d, 0] : null; } // with a blade that swings by itself a fight comes first, and one that keeps away for long is left alone; without it he runs past them
    const g = target(); if (!g) { henti(); return null; } const G = goal()[1], pindah = G.at !== state.area && state.area !== 'puncak', tepi = pindah && Math.abs(g.x) > A.w, tx = tepi ? Math.sign(g.x) * (A.w + 1) : g.x, tz = g.z, rad = tepi ? .5 : tune.oto_dekat;
    if (!tepi && Math.hypot(tx - H.x, tz - H.z) < rad + .15) { const lain = pindah || state.area === 'puncak' && G.at !== 'puncak', p = spots().filter(q => Math.hypot(q[0] - tx, q[1] - tz) < (lain ? 2.4 : 1) && (lain || PINTU_.includes(q[3]))).sort((a, b) => Math.hypot(a[0] - tx, a[1] - tz) - Math.hypot(b[0] - tx, b[1] - tz))[0]; if (p && !(tuju.ada() && tuju.ada().k === 'titik' && !lain)) { J = null; p[4](); return null; } /* a door on the way to another land: he goes through and walks on */ henti('Sampai'); sfx('pick'); return null; }
    if (!J || J.a !== state.area || Math.hypot(J.x - tx, J.z - tz) > 1 || J.ulang) { const lama = J && J.a === state.area && Math.hypot(J.x - tx, J.z - tz) < 1, macet = J && J.a === state.area ? J.macet : 0, r = terbukaAir(() => cari(tx, tz, rad)); J = { a: state.area, x: tx, z: tz, L: r.L, macet, t: 0, px: H.x, pz: H.z, sampai: r.sampai, sisa: r.sisa, coba: lama ? J.coba : 0 }; }
    J.t += dt; if (J.t > 1) { if (Math.hypot(H.x - J.px, H.z - J.pz) < .3) { J.macet++; J.ulang = 1; } else J.macet = Math.max(0, J.macet - .2); J.t = 0; J.px = H.x; J.pz = H.z; if (J.macet > 3) { henti('Jalannya terhalang'); return null; } }
    while (J.L.length > 1 && Math.hypot(J.L[0][0] - H.x, J.L[0][1] - H.z) < .45) J.L.shift(); const q = J.L[0]; if (!q) return null; const a = q[0] - H.x, b = q[1] - H.z, l = Math.hypot(a, b); if (J.L.length === 1 && l < .3) { if (tepi && J.sampai) return [Math.sign(g.x), 0, 0]; if (!J.sampai && J.sisa >= 1 && J.coba < 3) { J.coba++; J.ulang = 1; return null; } /* the search went only part of the way: look again from here */ henti(J.sisa < 2.5 ? 'Sampai' : 'Jalannya terhalang'); return null; }
    if (tungguAir(H.x + a / l * .7, H.z + b / l * .7) || tungguAir(H.x + a / l * 1.4, H.z + b / l * 1.4)) { J.t = 0; J.px = H.x; J.pz = H.z; if (!(clock - J.kata < 6)) { J.kata = clock; kata('Menunggu air'); } return null; } const kejar = f && !P.s && H.g > tune.guard_max * .12; return [a / l, b / l, kejar || J.L.length > 14 && H.g > tune.guard_max * .5 || J.lari && H.g > tune.guard_max * .25 && J.L.length > 8 ? J.lari = 1 : J.lari = 0];
  }
  function langkah(dt) {
    tuju.langkah();
    const main = scene === 'play' && !FILM && !UJI && !LAT, lihat = scene === 'play' && !FILM && !UJI && !bigMap; bj.hidden = !lihat || !state.f.met; bs.hidden = !lihat; for (const [e, n] of [['km', '--kt'], ['km', '--kr'], ['mo', '--mr'], ['mo', '--mt']]) { const v = $(e).style.getPropertyValue(n); if (v !== letak[n]) { letak[n] = v; for (const b of [bj, bs]) b.style.setProperty(n, v); } } if (!main) { if (jalan && (UJI || LAT)) henti(); return; }
    if (jalan && (Math.hypot(joy.x, joy.y) > .3 || KEY.w || KEY.a || KEY.s || KEY.d || KEY.arrowup || KEY.arrowdown || KEY.arrowleft || KEY.arrowright)) henti(); // whoever takes the wheel walks himself
    if (H.act === 'down' || H.hp <= 0) return henti();
    minum -= dt; if (minum <= 0) { if (P.m && H.hp < maxHp() * P.m / 100 && count('ramuan') > 0) { minum = tune.oto_minum; quick(); } else if (P.b && H.mp < maxMp() * P.b / 100 && count('ramuanbiru') > 0 && !(H.rb > 0)) { minum = tune.oto_minum; minumBiru(); } }
    if (P.s && !H.act && !H.air && !KEY.l && !KEY.tangkis && !lelah() && H.g > tune.guard_max * tune.oto_sisa) { const f = aim(tune.oto_jangkau); if (f && (f.on || KIND[f.k].boss)) begin('strike'); }
  }
  // ---- its page in the menu ---------------------------------------------------------------------------------------------------
  function page() {
    const pil = (n, v) => `<div class="op" role="group">${PILIH_.map(q => `<button data-oto="${n}${q}" class="${v === q ? 'pick' : ''}" aria-pressed="${v === q}">${q ? q + '%' : 'Mati'}</button>`).join('')}</div>`, r = (i, t, d, b) => `<section class="ps os_"><img class="pt io" src="${ikon(i)}" alt=""><div><h3>${t}</h3><p>${d}</p>${b}</div></section>`;
    return `<div class="pg"><div>${r('ramuan', 'Minum Ramuan Merah', `Saat darah di bawah batas ini. Kamu punya ${count('ramuan')}.`, pil('m', P.m))}${r('ramuanbiru', 'Minum Ramuan Biru', `Saat MP di bawah batas ini. Kamu punya ${count('ramuanbiru')}.`, pil('b', P.b))}${r('kuat', 'Serangan', 'Otomatis: menebas musuh dan bos yang terjangkau. Jurus, tangkis, dan menghindar tetap olehmu.', `<div class="op" role="group"><button data-oto="s0" class="${P.s ? '' : 'pick'}" aria-pressed="${!P.s}">Manual</button><button data-oto="s1" class="${P.s ? 'pick' : ''}" aria-pressed="${!!P.s}">Otomatis</button></div>`)}</div><div>${r('sepatu', 'Jalan otomatis', 'Pilih tujuannya, atau tandai tempat di peta. Berhenti saat sampai, saat bos muncul, atau saat kamu bergerak sendiri.', `${tuju.pilihanHtml()}<div class="op"><button data-oto="j1" class="${jalan ? 'pick' : ''}">${jalan ? 'Berhenti' : 'Jalan sekarang'}</button></div>`)}</div></div>`;
  }
  const act = d => { if (tuju.act(d)) return 1; if (!d.oto) return 0; if (d.oto === 'j1') { menu.close(); ikut(); return 1; } P[d.oto[0]] = +d.oto.slice(1); P = sah(P); keep(); sfx('ui'); return 1; };
  try { const t = localStorage.getItem(KEEP); if (t) { P = sah(JSON.parse(t)); own = 1; } } catch (e) { /* nothing kept here */ } tanda();
  const kabar = () => { const n = !!P.m + !!P.b + !!P.s; return n ? `${n} dari 3 menyala` : 'Ramuan, serang, jalan'; };
  return { kabar, langkah, arah, ikut, tebas, page, act, henti, cari, bawa(q) { jalan = 0; J = null; if (!own && q) P = sah(q); else if (own && typeof state === 'object' && state) state.oto = { ...P }; tanda(); }, get P() { return P; }, get jalan() { return jalan; } };
})();
