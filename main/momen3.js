// PROTOTYPE - NOT FOR PRODUCTION
// The great moments of chapter four: the crossing, the letter, the old crab, the drowned city, and the man who held the sea.
// The same rule as in momen.js: what a moment changes is done by the function it is given, so a skipped scene leaves the same journey.
'use strict';
Object.assign(SFX, {
  rantai: (t, o) => { for (let i = 0; i < 9; i++) { const a = i * .05 + vr() * .03; pukul('tak', t + a, .2 + vr() * .16, o, 1.7 + vr() * .9); pukul('kaca', t + a, .05, o, .5 + vr() * .2); } pukul('taiko', t + .5, .3, o, 1.1); hiss(t, .6, .08, 2600, o, 'bandpass', 900, 1.4); },
  rantai_jatuh: (t, o) => SFX.rantai(t, o), ombak: (t, o) => { hiss(t, 4.4, .3, 240, o, 'lowpass', 1500, .7); hiss(t + 1.6, 4, .16, 2400, o, 'bandpass', 420, .8); voice(58, t, 4, 'sine', .14, o, { slide: 40, a: 1.2 }); },
  buka_simpul: (t, o) => { pukul('tak', t, .34, o, .7); pukul('tak', t + .09, .22, o, .9); hiss(t, .4, .1, 900, o, 'bandpass', 300, .6); arpa(t + .1, o, [66, 69, 74], .08, .1, 'saron', 1.2); },
});
const pemeran = k => { let F = figure(k); return { get f() { if (F.tunggu && SH[k]) F = figure(k); return F; }, usai() { F.hide(); F.busy = 0; } }; }; // a sheet that is still on its way takes its place as soon as it is here
const tungguLembar = (k, ...kam) => SH[k] ? [] : [{ l: 9, in() { muatPasukan(k); redam(.2, .3); potongKe(...kam); }, tiap() { if (SH[k]) maju(); } }]; // nobody rides on a crab that is not there yet: the picture waits on the land, and never long
const potongKe = (x, y, z, d, v, s) => { KAM.k = KAM.to = 1; kameraKe(x, y, z, d, v, s); Object.assign(KAM, KAM.a); }; // a straight cut, as in a film
function niraMain(x, z, right = 1) { // Nira as a player in the scene: calm in the clothes of the village, quick in those of the road
  const A_ = pemeran('warga'), B_ = pemeran('nira'), C_ = pemeran('pasukannirasa'), N = { x, z, y: 0, right, pose: 'diam', ke: null, v: 2.5, ph: 0, big: 1 };
  N.gambar = (t, dt) => {
    FILM.fokus = { x: KAM.x, z: KAM.z }; let n = N.pose, jalan = 0; if (N.ke) { const a = N.ke[0] - N.x, b = N.ke[1] - N.z, l = Math.hypot(a, b), v = N.v * dt; if (l <= v || l < .03) { N.x = N.ke[0]; N.z = N.ke[1]; if (N.ke[2]) N.right = N.ke[2]; N.ke = null; } else { jalan = 1; N.x += a / l * v; N.z += b / l * v; N.ph += v * 4 / tune.nira_langkah; if (Math.abs(a) > .2) N.right = Math.sign(a); n = (b < 0 && -b > Math.abs(a) ? 'nira_punggung' : 'nira_jalan') + (N.ph * 4 | 0) % 16; } }
    const rasa = !jalan && typeof n === 'string' && n.startsWith('rasa') && !C_.f.tunggu ? namaRasa(n.slice(4)) : null; if (rasa) { A_.f.hide(); B_.f.hide(); C_.f.move(0, 0, dt); C_.f.show(rasa, N.x, N.y, N.z, N.right < 0, 0, N.y > .2 ? .01 : .6); C_.f.glow(0); return; } C_.f.hide(); if (!jalan && typeof n === 'string' && n.startsWith('rasa')) n = 'diam'; const tenang = !jalan && (n === 'diam' || typeof n === 'number'), F = (tenang ? A_ : B_).f, L = (tenang ? B_ : A_).f; L.hide(); if (tenang) n = n === 'diam' ? 'nira_diam' + ((t / 2.6 * 8 | 0) % 8) : 'nira' + n; else if (!jalan) n = 'nira_' + n; F.move(jalan ? N.right * .04 : 0, 0, dt); F.show(n, N.x, N.y, N.z, N.right < 0, 0, N.y > .2 ? .01 : .56); F.glow(0);
  };
  N.usai = () => { A_.usai(); B_.usai(); C_.usai(); }; return N;
}
const duduk = (x, z, right = 1) => { const o = TIM.lain; if (!o) return; const q = near_(x, z, .25); o.x = q[0]; o.z = q[1]; o.right = right; o.vx = o.vz = o.ph = 0; }, berdiri = (x, z, right = 1) => { const q = near_(x, z, .3); H.x = q[0]; H.z = q[1]; H.y = PET.y = 0; H.right = right; H.back = 0; H.ph = 0; PET.x = q[0] - right * 1.4; PET.z = q[1] + .4; }; // where the scene leaves them, watched or skipped
const orangnya = (k, x, z, right) => { const p = PEOPLE.find(q => q.k === k); if (p) { p.x = p.tx = x; p.z = p.tz = z; p.right = right; p.wait = 99; p.ph = 0; } return p; };
// ---- a day and a night on the water -----------------------------------------------------------------------------------------------
function momenTiba(usai) {
  const P = WORLD.dermaga.P, N = niraMain(0, 0); let u = 0, naik = 1, jalan = null; N.pose = 'rasa10';
  const diAtas = () => { const x = P.position.x, z = P.position.z, y = P.position.y; H.x = x + .55; H.z = z + .14; H.y = y + .32; N.x = x + 2.2; N.z = z + .1; N.y = y + .32; PET.x = x - 1.75; PET.z = z + .1; PET.y = y + .32; PET.right = H.right = N.right = -1; };
  const gambar = (t, dt) => {
    FILM.duduk = FILM.kapal = naik; if (naik) { u = Math.min(1, u + dt / 15); LAUT.t = 0; LAUT.z = AIRLAUT_.uG.value = 13.2; const k = u * (2 - u), x = -3 - 13.2 * k, z = 21.6 - 3.4 * k; P.scale.set(-1, 1, 1); P.userData.layar(1); ayunKapal(P, [x, z], -.34, t, .1); const y = P.position.y;
      diAtas(); if (dt && vr() < dt * 34) burst(x + 2.2 + vr() * .5, .02, z + (vr() - .5) * .8, 2, '#e8fbff', 1.1, { l: 1.1, g: 2 }); if (dt && vr() < .5) lamp(x + .5, 1.2, z + .4, '#ffc870', 9, 5, .2); }
    N.gambar(t, dt);
  };
  adegan_([
    { kata: [['', 'Sehari semalam di atas air. Lalu bau garam, bau ikan asin, dan lampu-lampu kecil yang berdiri di atas kaki kayu.']], in() { FILM.lagu = 'dermaga'; FILM.pose = 'adegan1'; H.back = 0; redam(.7, 1); sfx('ombak'); potongKe(-5, 1.6, 18.6, .92, .8, .8); }, tiap: () => { diAtas(); kameraKe(H.x + 1, 1.5, H.z - 1, .74, .9, .8); } },
    { l: 3.6, in() { kameraKe(-9, 1.9, 4, 1.02, .6, .72); sfx('dodge'); }, tiap: () => diAtas() },
    { tiap: () => diAtas(), kata: [[NIRA_, 'Lihat rumah-rumahnya. Kakinya disambung. Dua kali, tiga kali.', 2]], in() { N.pose = 'rasa4'; kameraKe(-14, 1.2, 4, .74, .9); } },
    { kata: [[HERO_, 'Mereka tidak pindah.']], in() { u = Math.max(u, .72); FILM.pose = 'adegan3'; }, tiap: () => { diAtas(); kameraKe(H.x + .1, 1.4, H.z - .2, .46, 1.8); } },
    { kata: [[NIRA_, 'Orang yang keras kepala. Aku sudah suka mereka.', 3]], in() { N.pose = 'rasa0'; }, tiap: () => { diAtas(); kameraKe(N.x - .2, 1.4, N.z - .2, .42, 1.9); } },
    { l: 2.4, in() { naik = 0; orangnya('riak', -14.9, 6.4, -1); N.y = H.y = PET.y = 0; P.scale.set(1, 1, 1); P.userData.layar(0); H.x = -21.5; H.z = 11.4; N.x = -20.2; N.z = 9.4; PET.x = -21.8; PET.z = 10.2; PET.happy = 1.4; N.pose = 'diam'; N.right = 1; N.ke = [-17.4, 7.7, 1]; H.right = 1; FILM.pose = null; redam(1, 1); potongKe(-18.6, 1.5, 8.6, .7, .8); jalan = melangkah(-19.6, 8.5, 1.7); }, tiap(_, t, dt) { LAUT.t = 0; if (jalan) jalan(t); hanyut([-20.4, 9], dt * 3); } },
  ], usai, { gambar, beres() { N.usai(); P.scale.set(1, 1, 1); P.userData.layar(0); gather_(); berdiri(-19.6, 8.5); duduk(-17.4, 7.7); } });
}
// ---- the bottle that was tied twice -------------------------------------------------------------------------------------------------
function momenSurat(usai) {
  const X = -2, Z = 10.6, N = niraMain(X - 2.1, Z + .3), B = new D3.Mesh(new D3.LatheGeometry([[0, -.24], [.13, -.24], [.145, .02], [.055, .13], [.055, .24], [.075, .27], [0, .27]].map(q => new D3.Vector2(...q)), 9), new D3.MeshLambertMaterial({ color: '#7fd8b4', emissive: '#2f9a78', emissiveIntensity: .8 })); let laut = 10.4, mau = 10.4; B.userData.live = 1; B.position.set(X + .98, .48, 12.62); SC.add(B); { const q = new D3.Mesh(new D3.TorusGeometry(.17, .03, 5, 10), B_.balok); q.rotation.x = 1.57; q.position.y = .02; B.add(q); }
  const Ri = orangnya('riak', X - .4, Z + .9, 1); orangnya('asin', X - 7.2, Z - .7, 1); orangnya('karang', X + 3.8, Z - .1, -1); orangnya('jala', X - 8.5, Z - 1, 1); H.x = X - 3.3; H.z = Z + .2; PET.x = X - 5.4; PET.z = Z + .7;
  const gambar = (t, dt) => { laut += (mau - laut) * Math.min(1, dt * .7); LAUT.z = AIRLAUT_.uG.value = laut; if (dt && mau > laut + .4 && vr() < dt * 40) burst(X - 7 + vr() * 14, .05, laut + .2, 2, '#e8fbff', 1, { l: .8, g: 3 }); B.material.emissiveIntensity = .9 + Math.sin(t * 3) * .5; N.gambar(t, dt); };
  adegan_([
    { kata: [['', 'Air di bawah dermaga mundur, dan terus mundur, sampai memperlihatkan tiang yang belum pernah dilihat Riak seumur hidupnya.']], in() { FILM.lagu = 'karam'; redam(.5, .5); mau = 17; sfx('ombak'); H.back = 0; H.right = 1; potongKe(X - 1.2, 1.3, Z + 1.4, .96, .6); kameraKe(X, 1, Z + 2.2, .7, .5); } },
    { kata: [[RIAK_, 'Mbok! Ada botol di tiangnya! Diikat!']], in() { if (Ri) { Ri.x = Ri.tx = X + .3; Ri.z = Ri.tz = Z + 1.5; } sfx('temu'); lamp(X + 1, 1, 13, '#8fffc8', 20, 5, 2); kameraKe(X + .6, .95, Z + 1.6, .36, 1.8); } },
    { l: 1.9, in() { N.ke = [X + .2, Z + 1.3, 1]; if (Ri) { Ri.x = Ri.tx = X + 1.7; Ri.right = -1; } kameraKe(X - .2, 1.1, Z + 1, .5, 1.3); }, saat: [[1.5, () => { B.visible = false; sfx('buka_simpul'); burst(X + .9, .4, 12.6, 26, '#9fffd0', 1.6, { l: 1, g: 1 }); }]] },
    { kata: [[NIRA_, 'Lilinnya sama. Ikatannya juga. Ia selalu mengikat dua kali, karena yang pertama untuk dirinya sendiri.', 2]], in() { N.pose = 'rasa6'; kameraKe(X + .2, 1.3, Z + 1.1, .33, 1.6); } },
    { kata: [['', '"Nira kecil. Kalau kau membaca ini, berarti kau sudah cukup besar untuk tidak menurut. Jangan ikuti aku ke kota. Laut ini tidak marah. Ia hanya dipegang terlalu erat. Sekar."']], in() { N.pose = 'rasa6'; FILM.lagu = 'sedih'; redam(.7, 1.2); lamp(X + .2, 1.3, Z + 2.2, '#bfffe0', 14, 5, 7); kameraKe(X + .2, .95, Z + 1.1, .3, .9); } },
    { kata: [[NIRA_, 'Ia tahu aku akan datang.', 1]], in() { N.pose = 'rasa3'; N.right = -1; kameraKe(X + .1, 1.25, Z + 1, .31, 1.3); } },
    { kata: [[HERO_, 'Dan ia tahu kau tidak akan menurut.']], in() { FILM.pose = 'adegan3'; kameraKe(H.x - 1.2, 1.3, Z, .46, 1.7); } },
    { kata: [[KARANG_, 'Dipegang terlalu erat. Hanya satu orang yang bisa memegang laut. Ia memakai lambang yang sama denganmu, Penjaga, dan ia tidak pernah belajar melepaskan.']], in() { redam(.3, .8); FILM.pose = null; kameraKe(X + 3.3, 1.25, Z - .3, .36, 1.5); } },
    { kata: [[KIRU_, 'Kirr...', 2]], in() { kameraKe(PET.x + .3, 1, PET.z - .2, .46, 1.9); } },
    { kata: [['', 'Di selatan, di seberang teluk, sebuah hutan berdiri terbalik. Akarnya di atas. Ia baru saja membuka satu celah.']], in() { N.pose = 'diam'; N.right = 1; FILM.pose = 'adegan5'; FILM.lagu = 'bakau'; redam(.9, 1); rays(X, 3.4, Z + 1, 6, '#bff0e0', 3); kameraKe(X - .6, 1.7, Z + .8, 1, .5, .75); } },
  ], usai, { gambar, beres() { N.usai(); SC.remove(B); B.geometry.dispose(); LAUT.t = 0; LAUT.z = 13.4; berdiri(X - 3.3, Z + .2); duduk(X - 1.6, Z + .2); gather_(); } });
}
// ---- a reef opens its eyes ------------------------------------------------------------------------------------------------------------
function momenKarang(usai) {
  const x = 21.8, z = 3.2, N = niraMain(x - 7, z + .6), jalan = melangkah(x - 4, z + 1.7, 1.2); KR.x = x; KR.z = z; KR.pose = 'karangtua3'; PET.x = H.x - 1.2 - stage() * .6; PET.z = H.z + .9; PET.right = 1; let miring = 0;
  const gambar = (t, dt) => { if (miring) { KR.air = Math.min(.5, KR.air + dt * .5); if (dt && vr() < dt * 50) burst(x + (vr() - .5) * 7, .1, z + 1 + vr() * 2, 2, '#dffaff', 2, { l: .7, g: 5 }); } N.gambar(t, dt); };
  adegan_([...tungguLembar('pasukankarang', x - 8, 1.8, z, .9, .5),
    { kata: [['', 'Batu karang sebesar bukit kecil, dan di atasnya sebuah rumah. Di sela-sela batunya, dua mata membuka.']], in() { FILM.lagu = 'genting'; redam(.4, .5); dim(.3, 99); H.right = 1; H.back = 0; N.ke = [x - 5.5, z + 1.1, 1]; kameraKe(x - 1.2, 1.8, z + .4, .84, 1); }, tiap: (_, t, dt) => { jalan(t); hanyut([x - 7.3, z + 1.9], dt * 4); if (t > 3) kameraKe(x, 1, z + .2, .46, .8); } },
    { kata: [[NIRA_, 'Jendela rumah itu masih menyala. Lampu minyak, sumbunya dipotong miring. Itu cara Sekar.', 2]], in() { N.pose = 'rasa10'; lamp(x + .2, 3, z + 1, '#ffcf80', 18, 5, 8); kameraKe(x - .3, 2.7, z, .38, 1.5); } },
    { kata: [[HERO_, 'Ikatannya masuk ke dalam cangkang. Setiap ia bergerak, ikatannya menarik.']], in() { FILM.pose = 'adegan3'; kameraKe(H.x + .2, 1.35, H.z, .38, 2); } },
    { kata: [[NIRA_, 'Kalau ia bersembunyi, baja tidak akan sampai. Tapi cairan selalu menemukan celah. Lempar botolku.', 0]], in() { N.pose = 'ayun'; kameraKe(N.x + .3, 1.3, N.z, .36, 1.8); } },
    { kata: [['', 'Karang Tua berdiri. Air di seluruh hutan ikut miring.']], in() { FILM.pose = 'adegan4'; N.pose = 'siap0'; KR.pose = 'karangtua8'; miring = 1; redam(.9, .3); sfx('aum_karang'); sfx('ombak'); shake = .3; flash(.3); ringAt(x, z, 7, 1, '#9fe8ff').soft = 1; wave(x, 1.6, z, 1.4, .8); burst(x, 1, z + .4, 110, '#e0b090', 7, { l: 1.3 }); kameraKe(x - 1.6, 2, z + .3, .92, 2.4, .8); }, saat: [[1.1, () => { KR.pose = 'karangtua4'; sfx('tapak'); shake = .12; }]] },
  ], usai, { gambar, beres() { N.usai(); KR.pose = null; KR.air = 0; } });
}
// ---- untied, twice ----------------------------------------------------------------------------------------------------------------------
function momenBebas(usai) {
  const x = 21.8, z = 3, N = niraMain(x - 4.7, z + 1.3); let kr = 0, lama = 0; KR.x = x; KR.z = z; KR.pose = 'karangtua11'; H.x = x - 3.4; H.z = z + 2.1; PET.x = x - 6.6; PET.z = z + 2;
  const jatuh = (n, dx) => { sfx('retak'); shake = Math.max(shake, .04); burst(x + dx, 2.1, z + .5, n, '#ff8a6a', 3.4, { l: 1.2, g: 8 }); burst(x + dx, 1.6, z + .6, n * .6 | 0, '#ffd0b8', 2.4, { l: 1, g: 8 }); }, ikat = () => { sfx('buka_simpul'); burst(x - 1.3, .9, z + 1, 24, '#b8ffd8', 2, { l: 1, g: 1 }); ringAt(x - 1.3, z + .9, 2.6, .8, '#8ff0ff').soft = 1; };
  const gambar = (t, dt) => { if (kr) { lama += dt; const k = Math.min(1, lama / 2.6); KR.z = z + 1.6 * k; KR.pose = k < 1 ? 'karangtua' + (1 + (lama * 3 | 0) % 2) : null; if (k < 1 && dt && (lama * 3 | 0) !== ((lama - dt) * 3 | 0)) { sfx('tapak'); shake = .03; burst(x, .1, KR.z + .6, 14, '#dffaff', 2.4, { l: .6, g: 6 }); } } N.gambar(t, dt); };
  adegan_([...tungguLembar('pasukankarang', x - 8, 1.8, z, .9, .5),
    { kata: [['', 'Karang di punggungnya retak, lalu jatuh satu per satu, seperti orang yang akhirnya boleh meletakkan barang bawaan.']], in() { FILM.lagu = 'sedih'; redam(.3, .4); H.right = 1; H.back = 0; FILM.pose = 'adegan0'; potongKe(x - .6, 1.7, z, .8, .7); kameraKe(x - .2, 1.5, z + .2, .6, .5); }, saat: [[.5, () => jatuh(30, -1)], [1.3, () => jatuh(26, 1.1)], [2, () => jatuh(34, .1)], [3, () => jatuh(20, -.6)]] },
    { kata: [[NIRA_, 'Pegang capitnya. Pelan. Aku lepas ikatan terakhirnya.', 0]], in() { N.ke = [x - 2.2, z + 1.3, 1]; kameraKe(x - 2.4, 1.2, z + .9, .46, 1.3); } },
    { kata: [['', 'Simpul itu diikat dua kali. Nira membukanya dua kali.']], in() { N.ke = null; N.x = x - 2.2; N.z = z + 1.3; N.right = 1; N.pose = 'rasa9'; redam(.12, .6); kameraKe(x - 1.7, .95, z + 1, .33, 1.2); }, saat: [[.8, ikat], [2.1, ikat]] },
    { l: 2.8, in() { KR.pose = 'karangtua8'; FILM.lagu = 'bakau'; redam(1, .6); sfx('aum_karang'); sfx('ombak'); flash(.4); shake = .22; rays(x, 4, z + .6, 7, '#d0ffe8', 2); wave(x, 2, z, 1.4, 1); burst(x, 2, z + .4, 110, '#bff6ff', 6, { l: 1.5, g: 4 }); N.pose = 'mundur'; PET.happy = 1.4; kameraKe(x - .8, 2, z + .4, .86, 1.8, .85); }, saat: [[1.8, () => { KR.pose = null; sfx('tapak'); shake = .08; }]] },
    { kata: [[NIRA_, 'Ada tulisan di pintu rumahnya. "Ia menuntunku menyeberang. Kalau sudah bebas, ia tahu jalan ke kota."', 1]], in() { N.pose = 'rasa4'; lamp(x + .2, 3, z + 1, '#ffcf80', 18, 5, 9); kameraKe(x - .2, 2.7, z, .4, 1.2); } },
    { kata: [[HERO_, 'Sekar tinggal di punggungnya.']], in() { FILM.pose = 'adegan5'; kameraKe(x - 4.2, 2, z + .5, .6, 1.5); } },
    { kata: [[NIRA_, 'Umur tujuh puluh, naik kepiting. Tentu saja.', 3]], in() { N.pose = 'rasa0'; N.right = -1; kameraKe(N.x - .1, 1.3, N.z, .34, 1.7); } },
    { kata: [['', 'Karang Tua mengangkat tubuhnya. Untuk pertama kali sejak ikatannya dipasang, ia berjalan ke arah yang ia pilih sendiri: ke selatan. Lalu ia berhenti, dan menunggu.']], in() { N.pose = 'diam'; N.right = 1; N.ke = [x - 4.8, z + 1.4, 1]; FILM.pose = 'adegan1'; kr = 1; redam(1, 1); kameraKe(x - .9, 1.9, z + 1.4, .86, .9); } },
    { kata: [[HERO_, 'Kota para Penjaga. Arung ada di sana.'], [KIRU_, 'Kirr...', 2]], in() { FILM.pose = 'adegan3'; kameraKe(H.x + .2, 1.3, H.z - .1, .46, 1.4); } },
  ], usai, { gambar, beres() { N.usai(); KR.pose = null; KR.x = x; KR.z = z + 1.6; berdiri(x - 3.4, z + 2.1); duduk(x - 4.4, z + 1.2); } });
}
// ---- a city that is not allowed to dry ----------------------------------------------------------------------------------------------------
function momenKaram(usai) {
  const N = niraMain(-30, 1.6); let u = 0, naik = 0; const diPunggung = () => { const x = -25.6 + KRM.geser, g = u < 1 ? Math.abs(Math.sin(u * 23.5)) * .08 : 0; H.x = x + 1.3; H.z = 1.75; H.y = 1.4 + g; N.x = x - 1.2; N.z = 1.75; N.y = 1.44 + g; H.right = N.right = 1; if (!FILM || !naik) return; PET.x = x + 3.9; PET.z = 2.9; PET.y = 0; PET.right = 1; }; KRM.geser = -9; KRM.pose = 'karangtua1';
  const gambar = (t, dt) => {
    if (naik) { const a = u; u = Math.min(1, u + dt / 6.4); KRM.geser = -9 * (1 - u * (2 - u)); KRM.pose = u < 1 ? 'karangtua' + (1 + (u * 15 | 0) % 2) : null; if (dt && u < 1 && (u * 15 | 0) !== (a * 15 | 0)) { sfx('tapak'); shake = .02; burst(-25.6 + KRM.geser, .1, 2.2, 14, '#dffaff', 2, { l: .6, g: 6 }); }
      diPunggung(); PET.ph = u < 1 ? (PET.ph || 0) + dt * 6 : 0; }
    N.gambar(t, dt);
  };
  diPunggung(); adegan_([...tungguLembar('pasukankarang', -8, 2, 4.6, .88, .5),
    { l: 4.4, in() { naik = 1; FILM.lagu = 'ingatan'; redam(.7, 1); H.back = 0; FILM.pose = 'adegan5'; N.pose = 'nira_jalan0'.slice(5); sfx('ombak'); potongKe(-27.6, 2.2, 1.4, .96, 1, .85); }, tiap: (_, t) => { diPunggung(); kameraKe(-28.6 + t * 1, 2, 1.4, .84, 1, .85); } },
    { kata: [['', 'Karang Tua berhenti di tempat yang dulunya gerbang. Di depannya, sebuah kota berdiri di dalam laut: menara, jalan, lampu-lampu yang masih menyala di bawah air.']], in() { kameraKe(-15, 2.2, 3, .9, .7); }, tiap: (_, t) => { diPunggung(); if (t > 2) kameraKe(Math.min(9, -15 + (t - 2) * 3), 2, 4.6, .88, .8); } },
    { l: 3.4, in() { redam(.35, .8); sfx('telan'); lamp(25.8, 9, 0, '#ffe8a8', 30, 12, 3.4); rays(25.6, 6, -.6, 7, '#ffe8a8', 2.6); kameraKe(24.6, 4.6, -.6, 1, 1.5, .5); }, tiap: () => diPunggung() },
    { kata: [[HERO_, 'Lambang di gerbangnya. Itu lambangku.']], in() { naik = 0; u = 1; KRM.geser = 0; KRM.pose = null; H.y = N.y = PET.y = 0; PET.ph = 0; H.x = -20.7; H.z = 4.6; N.x = -22.2; N.z = 4.3; N.pose = 'diam'; PET.x = -24.2; PET.z = 5; H.right = 1; FILM.pose = 'adegan3'; potongKe(-23.2, 1.9, 3.4, .78, .9); } },
    { kata: [[NIRA_, 'Tidak ada yang rusak. Semuanya hanya basah. Seperti disimpan.', 2]], in() { N.pose = 'rasa13'; FILM.pose = 'adegan1'; redam(.8, 1); kameraKe(-22, 1.35, 4.2, .4, 1.5); } },
  ], usai, { gambar, beres() { N.usai(); KRM.geser = 0; KRM.pose = null; berdiri(-20.7, 4.6); duduk(-22.2, 4.3); } });
}
// ---- the chains that go down to the sea -----------------------------------------------------------------------------------------------------
function rantaiLaut() { // six chains from his two hands; j: how far each has let go
  const n = 64, L = [[3.3, 1], [2.55, 1], [-.16, 1], [.6, 1], [1.05, 0], [2.1, 0]].map(([a]) => ({ a, j: 0, t: 0 })), g = new D3.TorusGeometry(.1, .034, 5, 9), m = B_.besi.clone(), I = new D3.InstancedMesh(g, m, n * L.length), M = new D3.Matrix4(), q = new D3.Quaternion(), e = new D3.Euler(), s = new D3.Vector3(1, 1.5, 1), p = new D3.Vector3(); I.frustumCulled = false; I.castShadow = true; I.userData.live = 1; SC.add(I);
  return { L, lepas(i) { if (L[i].t) return; L[i].t = .001; sfx('rantai'); }, gambar(t, dt, x, y, z) {
    L.forEach((c, k) => { if (c.t) c.t += dt; c.j = Math.min(1, c.t / .5); const mundur = Math.max(0, c.t - .7) ** 2 * .22, cx = Math.cos(c.a), cz = Math.sin(c.a), R = 13, h = y - (k % 3) * .12, hx = x + Math.sign(cx) * .62;
      for (let i = 0; i < n; i++) { const u = Math.min(1, i / (n - 1) + mundur), r = u * R, tg = h * (1 - u) - .25 * u - Math.sin(u * Math.PI) * .18 + Math.sin(t * 31 + i * 1.3 + k) * .012, lt = Math.max(.06 + (i % 2) * .03, tg * (1 - c.j * c.j)); p.set(hx + cx * r, lt - (u > .8 ? (u - .8) * 2 : 0), z + .2 + cz * r * .72 + Math.sin(i * .6 + k) * .12 * c.j); e.set(i % 2 ? Math.PI / 2 : 0, 0, Math.PI / 2 - Math.atan2(-h * (1 - c.j), R), 'YXZ'); e.y = -c.a; M.compose(p, q.setFromEuler(e), u >= 1 && mundur ? p.clone().set(0, 0, 0) : s); I.setMatrixAt(k * n + i, M); } }); I.instanceMatrix.needsUpdate = true;
  }, usai() { SC.remove(I); I.dispose(); g.dispose(); m.dispose(); } };
}
function momenArung(usai) {
  const x = 2, z = 2.4, N = niraMain(-6.4, 3.6), R = rantaiLaut(), jalan = melangkah(-1.7, 3.5, 1.5); let y = 1.5, ayun = 0; const lihat = s => kameraKe(-.9 + s * .7, 2, z + .5, .76, .7, .9); /* one distance for the whole talk: it only leans towards whoever speaks */ AR.x = x; AR.z = z; AR.pose = null; PET.x = H.x - 1.2 - stage() * .6; PET.z = H.z - .3; PET.right = 1;
  const gambar = (t, dt) => { R.gambar(t, dt, x, y + ayun * .5, z); if (dt && ayun && vr() < dt * 60) burst(x + (vr() - .5) * 16, .1, z + (vr() - .3) * 7, 2, '#dffaff', 2.4, { l: .7, g: 5 }); N.gambar(t, dt); };
  adegan_([...tungguLembar('pasukanpasang', -6, 2, 3, .9, .5),
    { kata: [['', 'Ia berdiri membelakangi pintu. Dari kedua tangannya, rantai turun ke laut di segala arah, dan semuanya tegang.']], in() { FILM.lagu = 'genting'; redam(.35, .5); dim(.35, 99); H.right = 1; H.back = 0; N.ke = [-3.3, 3, 1]; potongKe(-.9, 2, z + .5, 1, .5, .9); }, saat: [[1.4, () => sfx('rantai')], [3.4, () => sfx('ombak')]], tiap: (_, t, dt) => { jalan(t); hanyut([-5.3, 4.2], dt * 4); } },
    { kata: [[ARUNG_, 'Kalian menginjak air. Jadi kalian nyata. Baik. Yang lain tidak pernah menimbulkan riak.', 0]], in() { lihat(1); } },
    { kata: [[HERO_, 'Arung. Kami membawa sumpahmu dari utara.']], in() { FILM.pose = 'adegan3'; ringAt(H.x, H.z + .1, 1.6, 1, '#bfeaff').soft = 1; lihat(-4); } },
    { kata: [[ARUNG_, 'Laut boleh datang, laut boleh pergi. Aku yang mengajarkannya. Lalu laut pergi membawa empat ratus dua belas orang, dan aku berhenti percaya pada bagian yang kedua.', 2]], in() { FILM.pose = null; redam(.2, .8); AR.pose = 'penjagapasang11'; lihat(1); } },
    { kata: [[NIRA_, 'Mereka tidak ada di bawah sana. Yang ada cuma rumah basah.', 1]], in() { N.pose = 'rasa2'; lihat(.4); } },
    { kata: [[ARUNG_, 'Selama airnya tinggi, aku tidak perlu tahu itu. Pergilah. Aku hanya punya dua tangan, dan keduanya sedang dipakai.', 1]], in() { AR.pose = 'penjagapasang12'; sfx('rantai_jatuh'); redam(.5, .5); lihat(1); } },
    { kata: [[HERO_, 'Kalau begitu, kami buka satu per satu.']], in() { FILM.pose = 'adegan4'; N.pose = 'siap0'; lihat(-4); } },
    { l: 2.6, in() { AR.pose = 'penjagapasang10'; ayun = 1; redam(1, .3); sfx('aum_arung'); sfx('ombak'); shake = .3; flash(.35); wave(x, 2, z, 1.6, 1); ringAt(x, z, 11, 1.4, '#9fe0ff').soft = 1; burst(x, 1, z + .4, 120, '#dffaff', 8, { l: 1.4, g: 5 }); kameraKe(-.4, 2, z + .5, 1, 1.4, .9); } },
  ], usai, { gambar, beres() { N.usai(); R.usai(); AR.pose = null; } });
}
// ---- laut boleh pergi ---------------------------------------------------------------------------------------------------------------------------
function momenLepas(usai) {
  const x = 2, z = 2.6, N = niraMain(x - 3.5, z + .5), R = rantaiLaut(), K = pemeran('pasukankarang'), W = { f: pemeran('pasukansekar'), x: 0, ke: 0, on: 0, ph: 0, pose: 'sekar4' }, lihat = (a, v = .7) => kameraKe(a, 1.9, z + .7, .76, v, .9); let kx = -17, jalanK = 0, lk = 0; AR.x = x; AR.z = z; AR.pose = 'penjagapasang14'; H.x = x - 2.4; H.z = z + 1.1; PET.x = x - 4.8 - stage() * .45; PET.z = z + 1.3; PET.y = 0; for (const i of [1, 4]) R.L[i].t = 9;
  const gambar = (t, dt) => {
    muatPasukan('pasukankarang'); muatPasukan('pasukansekar'); R.gambar(t, dt, x, 1.05, z); if (jalanK) { const a = lk; lk += dt; kx = Math.min(-5.4, kx + dt * 3.1); if (kx < -5.4 && dt && (lk * 3 | 0) !== (a * 3 | 0)) { sfx('tapak'); shake = .02; } const F = K.f; F.move(0, 0, dt); F.show(kx < -5.4 ? 'karangtua' + (1 + (lk * 3 | 0) % 2) : 'karangtua_diam' + ((t / 3.4 * 8 | 0) % 8), kx, 0, z - .9, false, 0, 1); F.glow(0); }
    if (W.on) { const g = Math.min(dt * 1.5, Math.abs(W.ke - W.x)), F = W.f.f; W.x += Math.sign(W.ke - W.x) * g; W.ph = g > .0001 ? W.ph + g * 4.6 : 0; F.move(0, 0, dt); F.show(W.ph ? 'sekar' + (W.ph | 0) % 4 : W.pose === 'sekar4' ? 'sekar_diam' + (t / 2.8 * 8 | 0) % 8 : W.pose, W.x, 0, z + .3, false, 0, .55); F.glow(0); }
    if (AR.surut && dt && vr() < dt * 30) burst(x + (vr() - .5) * 20, .1 + vr() * 2, z + (vr() - .5) * 8, 1, '#ffeec0', .4, { g: -.6, l: 2 }); N.gambar(t, dt);
  };
  adegan_([...tungguLembar('pasukanpasang', -6, 2, 3, .9, .5),
    { kata: [['', 'Rantainya jatuh satu per satu. Yang terakhir ia pegang sedikit lebih lama.']], in() { FILM.lagu = 'sedih'; redam(.2, .4); dim(.4, 99); H.right = 1; H.back = 0; FILM.pose = 'adegan0'; potongKe(.2, 1.9, z + .7, .76, .7, .9); }, saat: [[.8, () => R.lepas(0)], [1.9, () => R.lepas(5)], [3, () => R.lepas(3)]] },
    { kata: [[ARUNG_, 'Kalau kulepas, aku akan melihatnya. Jalan-jalannya. Pintu-pintunya.', 2]], in() { for (const i of [0, 5, 3]) if (!R.L[i].t) R.L[i].t = 9; lihat(.7); } },
    { kata: [[NIRA_, 'Iya. Aku juga takut waktu membuka buku resep ibuku. Aku tetap di sini selama kau melihatnya.', 1]], in() { N.ke = [x - 1.35, z + .25, 1]; N.pose = 'rasa5'; lihat(.2); } },
    { kata: [[HERO_, 'Sumpahnya dua baris, Arung. Kau sudah menjaga yang pertama sendirian. Yang kedua, kami bantu.']], in() { N.ke = null; N.x = x - 1.35; N.z = z + .25; N.right = 1; FILM.pose = 'adegan3'; lihat(-1.6); } },
    { kata: [['', 'Ia membuka tangannya.']], in() { redam(.02, .5); AR.pose = 'penjagapasang15'; FILM.pose = 'adegan1'; lihat(.6); }, saat: [[1, () => R.lepas(2)]] },
    { l: 4.6, in() { if (!R.L[2].t) R.lepas(2); AR.surut = 1; FILM.lagu = 'dermaga'; redam(.9, 2); sfx('ombak'); dim(0, .1); flash(.5); rays(x, 5, z, 10, '#ffe6b0', 4); wave(x, 1.6, z, 1.8, 1.4); ringAt(x, z, 14, 2.4, '#ffe6b0').soft = 1; for (const [a, b, c] of [[-9, 7, -7], [2, 9, -3], [13, 7, -7]]) lamp(a, b, c, '#ffcf8a', 46, 20, 34); burst(x, 1, z + .4, 120, '#e8fbff', 7, { l: 2, g: 2 }); kameraKe(.6, 2.4, z + .6, 1.16, .9, .72); } },
    { kata: [['', 'Laut surut. Tidak tergesa-gesa, seperti seseorang yang akhirnya boleh pulang. Di bawahnya: jalan, tangga, jemuran, dan empat ratus dua belas pintu yang semuanya terbuka.']], in() { potongKe(-7, 3, -3, 1.05, .7, .6); }, tiap: (_, t) => kameraKe(Math.min(11, -7 + t * 1.9), 3, -3, 1.05, .7, .6) },
    { kata: [[ARUNG_, 'Terbuka. Mereka membuka pintunya. Mereka... keluar?', 3]], in() { AR.pose = null; potongKe(.6, 1.9, z + .7, .76, .7, .9); } },
    { l: 2.9, in() { jalanK = 1; kx = -14; lihat(-1.5, 1.1); H.right = N.right = PET.right = -1; }, tiap(p, t, dt) { const s = -5.1 - stage() * .25; PET.x += Math.max(-dt * 1.3, Math.min(0, s - PET.x)); } },
    { kata: [['Sekar', 'Tentu saja mereka keluar, tua bangka. Malam itu juga, lewat bukit belakang. Siapa kau kira yang membangun Dermaga Garam?', 1]], in() { kx = Math.max(kx, -5.5); W.on = 1; W.x = -3.9; W.ke = -1.9; W.pose = 'sekar6'; lamp(-5.2, 3.4, z + .6, '#ffcf80', 22, 6, 12); lihat(-1.3); } },
    { kata: [[ARUNG_, 'Aku memegang laut enam puluh tahun untuk kota yang kosong.', 2]], in() { FILM.lagu = 'sedih'; redam(.5, 1); AR.pose = 'penjagapasang11'; lihat(-1.3); } },
    { kata: [['Sekar', 'Kau memegang laut enam puluh tahun untuk orang-orang yang kau sayangi. Alamatnya saja yang salah.', 0]], in() { W.x = W.ke; W.pose = 'sekar5'; lihat(-1.3); } },
    { kata: [[NIRA_, 'Mbok Asin bilang pemimpin mereka hilang di laut. Ia masih menaruh satu piring untuknya.', 2]], in() { W.pose = 'sekar9'; N.right = 1; H.right = 1; N.pose = 'rasa2'; lihat(-1.3); } },
    { kata: [[HERO_, 'Kalau begitu, makanannya dingin. Ayo.']], in() { W.pose = 'sekar8'; FILM.pose = 'adegan3'; FILM.lagu = 'kampung'; redam(.9, 1); lihat(-3.4); } },
    { kata: [[KIRU_, 'Kirr!', 0]], in() { PET.happy = 1.6; PET.right = 1; N.pose = 'rasa14'; W.pose = 'sekar7'; AR.pose = 'penjagapasang15'; lihat(-1.3); } },
    { l: 2.4, in() { rays(x, 5, z, 10, '#ffe6b0', 2.4); kameraKe(-1.4, 2.4, z + .4, 1.05, .6, .85); } },
  ], usai, { gambar, beres() { N.usai(); R.usai(); K.usai(); W.f.usai(); AR.surut = 0; AR.pose = null; berdiri(x - 2.4, z + 1.1); duduk(x - 1.35, z + .4); } });
}
if (typeof CONTOH_ !== 'undefined') { // ?adegan=...: one moment alone, nothing is saved
  const siap4 = (area, x, z, f) => { fresh(JSON.parse(BAB[12].s)); Object.assign(state.f, { babtiga: 1, niraikut: 1, nlatih: 1, kiru: 1, dermaga0: 1 }, f); NR(); H.hp = maxHp(); enter(area, x, z); H.hp = maxHp(); BAN = null; PACE = 9e9; for (const o of FOES) { o.fig.hide(); o.fig.busy = 0; } FOES = []; AKARI_.u = 0; scene = 'play'; }, D_ = { dermaga1: 1, pintu0: 1, pintu1: 1, pintu2: 1 }, E_ = { ...D_, dermagausai: 1, bakau0: 1, bakau1: 1, simpul0: 1, simpul1: 1, simpul2: 1 }, G_ = { ...E_, karang0: 1, karangusai: 1, karam0: 1, karam1: 1, roda0: 1, roda1: 1, roda2: 1, mercu0: 1 };
  Object.assign(CONTOH_, {
    tiba: () => { siap4('dermaga', ...LANDS.dermaga.start, {}); momenTiba(usaiContoh); }, surat: () => { siap4('dermaga', -10.4, 6, D_); gather_(); momenSurat(usaiContoh); }, karang: () => { siap4('bakau', 18.8, 4.4, E_); momenKarang(usaiContoh); }, bebas: () => { siap4('bakau', 18.8, 4.4, { ...E_, karang0: 1 }); momenBebas(usaiContoh); },
    karam: () => { siap4('karam', ...LANDS.karam.start, { ...E_, karang0: 1, karangusai: 1 }); momenKaram(usaiContoh); }, arung: () => { siap4('mercu', .6, 3.8, G_); momenArung(usaiContoh); }, lepas: () => { siap4('mercu', .6, 3.8, { ...G_, arung0: 1 }); momenLepas(usaiContoh); },
  });
}
