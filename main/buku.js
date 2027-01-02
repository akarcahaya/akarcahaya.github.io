// PROTOTYPE - NOT FOR PRODUCTION
// The book of monsters: one page for every kind he has met. Met, it is a dark shape with a name; beaten, it has its picture
// and its story; beaten often enough, it tells how to fight it, and his blows on that kind land a little harder.
'use strict';
const BUKU = [ // chapter by chapter: [kind, what is told of it, how to fight it]; the great ones come last
  [
    ['beetle', 'Duri di punggungnya dulu tunas bunga. Cahaya pergi, bunganya mengeras.', 'Ia menunduk sebentar, lalu menyeruduk lurus. Geser ke samping, lalu balas.'],
    ['spitter', 'Dulu ia makan serangga saja. Sekarang ia lapar sepanjang hari.', 'Ia meludah tiga biji menyebar. Dekati dari sela bijinya, atau tangkis.'],
    ['prowler', 'Pemburu yang berjalan memutar, supaya mangsanya ikut berputar.', 'Jangan dikejar. Tunggu ia menerkam, menghindar, lalu tebas saat ia mendarat.'],
    ['golem', 'Batu yang dijahit akar. Ia menjaga jalan yang sudah tidak ada.', 'Hantamannya lambat dan ditandai lingkaran. Keluar dari lingkaran, lalu serang punggungnya.'],
    ['perawat', 'Ia merawat siapa saja yang terluka, termasuk yang seharusnya tidak.', 'Pukul lebih dulu. Satu pukulan memutus sulur penyembuhnya.'],
    ['katak', 'Perutnya penuh spora. Anak-anak kampung menyebutnya bantal hijau.', 'Ia melompat ke tempatmu berdiri. Setelah tumbang ia meledak, jadi menjauhlah.'],
    ['tabib', 'Lumut yang belajar berdiri dengan melihat para tabib.', 'Saat tongkatnya menyala ia menyembuhkan kawannya. Pukul saat itu juga.'],
    ['tamengbara', 'Tamengnya dari pintu tungku. Ia lupa pintu mana yang dijaganya.', 'Depannya kebal. Putari dan pukul dari belakang, atau tangkis tepat supaya ia terbuka.'],
    ['peniup', 'Ia meniup bara supaya barisannya tidak pernah dingin.', 'Semburannya pendek. Berdiri di sampingnya, dan hentikan tiupannya sebelum kawannya bersemangat.'],
    ['pengawal', 'Mereka bersumpah menjaga matahari, lalu menjaga yang memakannya.', 'Ayunannya melingkar lebar. Mundur dua langkah, lalu masuk setelah ayunannya lewat.'],
    ['pendeta', 'Ia berdoa kepada bayangan, dan bayangan menjawab.', 'Bolanya mengejar. Dekati ia sebelum sempat memasang perisai pada kawannya.'],
    ['rawa', 'Golem yang menelan lidah lonceng, lalu bermimpi tentang lagu.', 'Lumpurnya melambat di udara. Pukul dua kali setelah hantaman, jangan serakah.'],
    ['mother', 'Ia menyimpan belahan Jantung Akar di perutnya, seperti menyimpan anak.', 'Tumbangkan tabibnya dulu. Kalau akarnya mencekal, tekan serang berulang.'],
    ['king', 'Raja batu yang mengira api di dadanya adalah mahkota.', 'Irama tiga palunya sengaja patah. Palu terakhir menembus perisai, lalu lompati gelombangnya.'],
    ['gerhana', 'Dulu ia disumpah di altar yang sama denganmu.', 'Saat langit ditelan, lari ke lingkaran terang. Serang ketika ia terengah.'],
  ], [
    ['kadal', 'Ia tidur di abu hangat dan bangun dengan napas api.', 'Apinya pendek dan hanya ke depan. Pindah ke sampingnya.'],
    ['hantu', 'Lentera yang masih mencari tangan pemiliknya.', 'Kalau didesak ia padam dan menyala di tempat lain. Tangkis nyalanya, lalu kejar.'],
    ['kepiting', 'Cangkangnya lahar yang membeku. Jalannya tetap menyamping.', 'Hantamannya disusul retakan lurus. Jangan berdiri di depannya.'],
    ['nasar', 'Ia menunggu yang jatuh. Kadang ia tidak sabar menunggu.', 'Ia naik, lalu menukik ke tempat yang ditandai. Keluar dari tanda itu, balas saat ia di tanah.'],
    ['sumpah', 'Sumpahnya lebih panjang daripada umurnya.', 'Ia bangkit lagi selama lentera kawannya menyala. Padamkan pembawa lenteranya dulu.'],
    ['pelita', 'Ia membawa api untuk orang yang sudah lama tidak pulang.', 'Tiga bola apinya menyebar. Kalahkan ia sebelum yang lain.'],
    ['penempa', 'Palunya masih bekerja. Orangnya sudah lama pergi.', 'Ia memukul dua kali, dan pukulan kedua mengejarmu. Menghindarlah dua kali.'],
    ['kelelawar', 'Sayapnya bening. Kamu melihat bulan di baliknya.', 'Sambarannya lurus dan rendah. Geser ke samping, lalu tebas dari belakang.'],
    ['puputan', 'Puputan tungku yang terus bernapas setelah apinya mati.', 'Ia menyedot, lalu meniup. Jangan berdiri di antara ia dan lahar. Bertahan membuatmu lebih berat.'],
    ['belut', 'Ia berenang di lahar seperti ikan di sungai.', 'Setelah menyelam ia muncul di bawah kakimu. Terus bergerak, atau lompat.'],
    ['penombak', 'Barisan terakhir yang tidak pernah mendengar perintah pulang.', 'Tusukannya jauh tapi lurus. Jangan berdiri segaris dengannya.'],
    ['panji', 'Panjinya sobek, tapi mereka tetap berbaris di bawahnya.', 'Panji yang tertancap menguatkan barisannya. Pukul sebelum ia menancapkannya.'],
    ['anaktungku', 'Tungku kecil yang ingin sebesar ayahnya.', 'Baranya jatuh di tiga tempat, dan ia meninggalkan lahar saat tumbang.'],
    ['penabuh', 'Ia menabuh lonceng agar tidak ada yang merasa sendirian.', 'Gelombang loncengnya menyusur tanah. Lompati.'],
    ['kawanan', 'Mereka berburu bergantian, dan tidak ada yang memimpin.', 'Ia menerkam dua kali. Jangan balas sebelum terkaman kedua.'],
    ['pelolong', 'Lolongannya terdengar sampai tiga lembah.', 'Lolongannya memberi semangat pada kawanannya. Potong dengan satu pukulan.'],
    ['laras', 'Ia menunggu di tebing, memegang janji yang sudah tidak dijawab.', 'Bayangannya menusuk satu per satu. Yang asli datang terakhir dan bisa ditangkis tepat.'],
    ['ngengat', 'Ia memakan ingatan, karena ia sendiri tidak punya.', 'Pukul saat ia hinggap. Pada badai sisiknya, ikuti celah yang berputar.'],
    ['perak', 'Tiga musim Sura mengejar bulu perak itu.', 'Ia hilang lalu menerkam lurus dari empat penjuru. Jedanya tidak rata, jadi lihat, jangan menebak.'],
    ['kembar', 'Zirahnya, cara berdirinya, kebiasaannya. Semua milikmu.', 'Hindari rantainya. Hantaman sesudahnya menembus perisai.'],
    ['tua', 'Tungku yang kehilangan namanya, lalu marah kepada semua nama.', 'Detak jantungnya tidak rata, lompati tiap gelombang. Pukul saat dadanya terbuka.'],
  ], [
    ['penggali', 'Ia menggali lorong untuk pulang, tapi lupa di mana rumahnya.', 'Di bawah salju ia kebal. Jurus atau pukulan berat membuatnya tersentak keluar.'],
    ['bekuan', 'Ia berjaga waktu salju pertama turun, dan tidak pernah diganti.', 'Lapisan esnya harus pecah dulu. Jurus dan tebasan ketiga memecahkannya lebih cepat.'],
    ['landak', 'Bola es yang marah karena selalu dikira bola salju.', 'Pancing ia menggelinding ke dinding atau pohon. Ia akan pusing sebentar.'],
    ['pencuri', 'Ia mencuri api jalan, supaya punya teman di malam hari.', 'Ia mengincar lampu, bukan kamu. Kalahkan, dan apinya kembali ke lampu.'],
    ['badai', 'Bulu yang lepas dari sayap musim, lalu hidup sendiri.', 'Ia menukik ke lingkaran. Sesudah itu ia di tanah sebentar.'],
    ['perajut', 'Ia menenun salju, hujan, dan daun kering menjadi satu kain.', 'Pitanya menolong kawannya. Putuskan dengan satu pukulan.'],
    ['kuncup', 'Kuncup yang tumbuh terlalu cepat, karena takut musim semi hilang.', 'Lemah tapi menembak dari jauh. Bersihkan sebelum jumlahnya banyak.'],
    ['hampa', 'Zirah yang mengingat setiap pertarunganmu.', 'Ia membalas kebiasaanmu. Ganti-ganti cara menyerang, dan jangan pukul saat ia memasang Benteng.'],
    ['musim', 'Ia menahan musim, karena takut menjadi yang terakhir.', 'Saat pelurunya membeku di udara, cari celahnya sebelum semuanya jatuh.'],
  ], [
    ['pintuan', 'Cangkangnya pintu kamar dari kota yang tenggelam.', 'Depannya tertutup pintu. Pukul dari belakang, atau tangkis tepat.'],
    ['botolan', 'Ia tinggal di botol, dan suratnya tidak pernah dibalas.', 'Botol Nira meretakkan kerak garamnya. Mundur dari tiga capitannya.'],
    ['belutjala', 'Jala yang tersangkut terlalu lama, lalu berenang sendiri.', 'Kalau terjerat, menghindar untuk lepas. Ia menerjang lurus, jadi geser ke samping.'],
    ['lenteraan', 'Lampu perahu yang masih menunjukkan jalan, ke bawah.', 'Jangan berdiri di air saat ia merapal. Airnya mendesis, lalu meledak.'],
    ['karangtua', 'Ia menggendong rumah nelayan di punggungnya, dan tidak pernah meminta sewa.', 'Saat bersembunyi ia hampir kebal. Retakkan cangkangnya dengan botol Nira, lalu serang perutnya.'],
    ['arung', 'Ia menjaga pasang untuk seseorang yang tidak kembali.', 'Lompati ombaknya. Saat laut membelah lantai, gantian memakai Nira dan hancurkan kedua jangkar.'],
  ],
];
const buku = (() => {
  const SEMUA = {}, BOS_DI = { mother: 'hutan', king: 'padang', gerhana: 'puncak', laras: 'tebing', ngengat: 'tebing', perak: 'hutan', kembar: 'kota', tua: 'dasar', hampa: 'telaga', musim: 'pucuk', karangtua: 'bakau', arung: 'mercu', rawa: 'rawa', kuncup: 'pucuk' }, TAMAT = ['last', 'babdua', 'musimusai', 'babempat'];
  const TANDA = { rawa: ['lidah'], mother: ['half1'], king: ['half2'], gerhana: ['last'], laras: ['laras1', 'laras2'], ngengat: ['ngengat'], perak: ['perak_lepas', 'perak_kalah'], kembar: ['kotausai'], tua: ['tua', 'babdua'], hampa: ['zirah3'], musim: ['musimkalah', 'musimusai'], karangtua: ['karangusai'], arung: ['arungusai'] };
  BUKU.forEach((L, b) => L.forEach(([k, t, c]) => { SEMUA[k] = { k, b, t, c }; })); const jenis = f => f.k === 'golem' && f.elite ? 'rawa' : f.k, K_ = k => KIND[k === 'rawa' ? 'golem' : k], nama = k => k === 'rawa' ? 'Golem Rawa' : typeof K_(k).n === 'function' ? K_(k).n() : K_(k).n, besar = k => K_(k).boss || k === 'rawa';
  const perlu = k => besar(k) ? 1 : K_(k).big || TENTARA[k] ? tune.buku_besar : tune.buku_kecil;
  function isi() { // what the book holds; an older journey is read back from what its story has already done
    if (state.buku) return state.buku; const B = state.buku = {}, f = state.f, seen = state.seen || {};
    for (const k in SEMUA) { const s = SEMUA[k], T = TANDA[k]; if (T ? T.some(q => f[q]) : f[TAMAT[s.b]]) B[k] = 1 + ((state.ulang || {})[k] | 0); else if (!T && di(k).some(a => seen[a])) B[k] = 0; } return B;
  }
  const di = k => BOS_DI[k] ? [BOS_DI[k]] : Object.keys(LANDS).filter(a => LANDS[a].name && !LANDS[a].sela && (LANDS[a].packs || []).some(p => p.of.includes(k))), tuan = k => Object.keys(BALA).find(b => BALA[b].w.some(w => w.includes(k)));
  const jml = k => isi()[k] | 0, temu = k => isi()[k] !== undefined, kalah = k => jml(k) > 0, paham = k => jml(k) >= perlu(k), penuh = b => BUKU[b].every(q => kalah(q[0])), klaim = b => penuh(b) && !(state.bukuh || {})[b], ada = b => !b || state.f[TAMAT[b - 1]] || BUKU[b].some(q => temu(q[0]));
  function catat(f) { // once for each that falls
    const k = jenis(f); if (!SEMUA[k] || f.dibuku) return; f.dibuku = 1; const B = isi(), n = B[k] = jml(k) + 1, b = SEMUA[k].b; if (n === 1) { B.b_ = k; } if (n === perlu(k) && !besar(k)) later(.9, () => simpan.tanda(`Buku Monster: cara melawan ${nama(k)}`)); else if (n === 1) later(.9, () => simpan.tanda(`Buku Monster: ${nama(k)} tercatat`)); if (n === 1 && klaim(b)) later(3.4, () => simpan.tanda(`Buku Monster: halaman Bab ${b + 1} lengkap`));
  }
  let jeda = 0; function step(dt) { if ((jeda -= dt) > 0) return; jeda = .5; for (const f of FOES) if (f.on && !(f.in > 0) && !f.uji) { const k = jenis(f); if (SEMUA[k] && !temu(k)) isi()[k] = 0; } }
  const tajam = f => { const k = jenis(f); return SEMUA[k] && paham(k) ? 1 + tune.buku_kuat : 1; };
  // ---- the pictures ---------------------------------------------------------------------------------------------------------
  const POSE = { beetle: 'musuh0_diam', spitter: 'musuh4_diam', perawat: 'musuh4_diam', kuncup: 'musuh4_diam', prowler: 'musuh8_diam', golem: 'musuh12_diam', mother: 'bos0_diam', king: 'bos4_diam', gerhana: 'akhir_diam', rawa: 'rawa_diam', perak: 'musuh8_diam', arung: 'penjagapasang_diam', kembar: 'depan_diam', hampa: 'depan_diam', tua: 'tungku1' }, WARNA_ = { perawat: '#a6f57e', kuncup: '#a8f07a' };
  const lembar = k => k === 'rawa' ? 'rawa' : k === 'kembar' ? 'paladin' : k === 'hampa' ? SHEETS.zirah3 && SH.zirah3 ? 'zirah3' : 'paladin' : K_(k).s || 'musuh', CAT = {};
  function potret(k, i) { // one frame on a small sheet of its own, dyed like the one in the field; null while its pictures are on the way
    const s = lembar(k), id = k + i; if (CAT[id]) return CAT[id]; if (k === 'perak') siapPerak(); if (!SH[s]) { if (s.startsWith('pasukan')) muatPasukan(s); return null; } const B = SH[s].b, n = [(POSE[k] || k + '_diam') + i, (POSE[k] || k + '_diam') + 0, POSE[k], k + i % 4].find(q => q && B[q]); if (!n) return null;
    const [x, y, w, h] = B[n], c = document.createElement('canvas'), q = c.getContext('2d', { willReadFrequently: true }); c.width = w; c.height = h; q.drawImage(SH[s].im, x, y, w, h, 0, 0, w, h);
    if (WARNA_[k]) { q.globalCompositeOperation = 'multiply'; q.fillStyle = WARNA_[k]; q.fillRect(0, 0, w, h); q.globalCompositeOperation = 'destination-in'; q.drawImage(SH[s].im, x, y, w, h, 0, 0, w, h); }
    if (k === 'kembar' || k === 'hampa') { const I = q.getImageData(0, 0, w, h), d = I.data, f = k === 'hampa' ? hantu_ : arang_; for (let j = 0; j < d.length; j += 4) if (d[j + 3] > 127) [d[j], d[j + 1], d[j + 2]] = f(d[j], d[j + 1], d[j + 2]); q.putImageData(I, 0, 0); } return CAT[id] = c;
  }
  function gambar(c, k, i) { // into a place on the page; a dark shape while it has not been beaten
    const r = Math.min(3, devicePixelRatio || 1), W = c.clientWidth, H_ = c.clientHeight; if (!W) return 1; if (c.width !== Math.round(W * r)) { c.width = Math.round(W * r); c.height = Math.round(H_ * r); } const p = potret(k, i), q = c.getContext('2d'); q.clearRect(0, 0, c.width, c.height); if (!p) return 0;
    const o = potret(k, 0), s = Math.min(c.width / o.width, c.height / o.height) * .94; q.imageSmoothingEnabled = s < 1; const w = p.width * s, h = p.height * s; q.drawImage(p, (c.width - w) / 2, c.height - h - c.height * .02, w, h);
    if (!kalah(k)) { q.globalCompositeOperation = 'source-in'; q.fillStyle = '#31463f'; q.fillRect(0, 0, c.width, c.height); q.globalCompositeOperation = 'source-over'; } return 1;
  }
  let putaran = 0; function lukis() { // fills every place, and lets the chosen one breathe
    const no = ++putaran, belum = [...document.querySelectorAll('#mn [data-bk]')], U = document.querySelector('#mn [data-bu]'); let lama = -1;
    const jalan = t => { if (no !== putaran || scene !== 'menu') return; for (let i = belum.length; i--;) if (gambar(belum[i], belum[i].dataset.bk, 0)) belum.splice(i, 1); if (U && U.isConnected) { const k = U.dataset.bu, i = CALM || !kalah(k) ? 0 : (t / 275 | 0) % 8; if (i !== lama && gambar(U, k, i)) lama = i; } requestAnimationFrame(jalan); }; jalan(0);
  }
  // ---- the page ----------------------------------------------------------------------------------------------------------------
  const tempat = k => { const s = state.seen || {}, D = di(k).filter(a => s[a] || a === state.area || a === 'padang' || kalah(k) && besar(k)).map(a => LANDS[a].name), T = tuan(k); return [...D.slice(0, 2), ...T ? [temu(T) ? `bersama ${nama(T)}` : 'bersama seorang bos'] : []].join(', ') || 'Daerah yang belum kamu datangi'; };
  function rinci(k) {
    const s = SEMUA[k], K = K_(k), n = jml(k), m = BAHAN[k === 'rawa' ? 'golem' : k]; if (!temu(k)) return `<div class="bks"><span class="bkg tak">?</span><div><h2>???</h2><p class="dim">${besar(k) ? 'Bos' : 'Monster'} yang belum kamu temui.</p></div></div>`;
    return `<div class="bks"><canvas data-bu="${k}" class="bkg" role="img" aria-label="${nama(k)}"></canvas><div><h2>${nama(k)}</h2><p class="dim">${besar(k) ? 'Bos · ' : ''}${tempat(k)}</p>${n ? `<p class="ok">Dikalahkan ${n} kali</p>` : '<p class="warn">Belum pernah kamu kalahkan</p>'}</div></div>${n ? `<p>${s.t}</p><p><b class="bkj">Cara melawan</b> ${paham(k) ? s.c : `<span class="dim">Kalahkan ${perlu(k) - n} lagi untuk memahaminya.</span>`}</p><p class="bkb">${!K.boss && m ? `<span><img class="pt" src="${ikon(m)}" alt="">${BARANG[m].n}</span>` : ''}${paham(k) ? `<span class="ok">${beres()}Seranganmu kepadanya +${pct(tune.buku_kuat)}</span>` : ''}</p>` : '<p>Kalahkan ia sekali untuk mengetahui ceritanya.</p>'}`;
  }
  function page() {
    const B = isi(); let b = PILIH.bukubab === undefined ? Math.max(0, BUKU.findIndex(L => L.some(q => q[0] === B.b_))) : +PILIH.bukubab; if (!ada(b)) b = 0; const L = BUKU[b], k = (L.find(q => q[0] === PILIH.buku) || L.find(q => q[0] === B.b_) || L.find(q => kalah(q[0])) || L[0])[0], n = L.filter(q => kalah(q[0])).length;
    return `<div class="ld dua_ bk_"><div><div class="bkt">${BUKU.map((l, i) => `<button data-lihat="bukubab:${i}" class="${i === b ? 'pick' : ''}" ${ada(i) ? '' : 'disabled'} aria-pressed="${i === b}"><span>Bab ${i + 1}</span><small>${ada(i) ? `${l.filter(q => kalah(q[0])).length}/${l.length}` : 'Terkunci'}</small>${klaim(i) ? '<i></i>' : ''}</button>`).join('')}</div><div class="bkk">${L.map(([q]) => `<button data-lihat="buku:${q}" class="${q === k ? 'pick' : ''} ${besar(q) ? 'bos' : ''}" aria-pressed="${q === k}" aria-label="${temu(q) ? nama(q) : 'Belum ditemui'}">${temu(q) ? `<canvas data-bk="${q}"></canvas>` : '<span>?</span>'}${paham(q) ? '<i></i>' : ''}</button>`).join('')}</div></div><section class="lh">${rinci(k)}${klaim(b) ? `<button class="go" data-bukuhadiah="${b}">Halaman Bab ${b + 1} lengkap: ambil 1 poin jurus dan ${kali_(tune.buku_hadiah)} keping</button>` : (state.bukuh || {})[b] ? '<p class="dim">Hadiah halaman ini sudah kamu ambil.</p>' : `<p class="dim">Kalahkan semua di Bab ${b + 1} (${n}/${L.length}) untuk 1 poin jurus dan ${kali_(tune.buku_hadiah)} keping.</p>`}</section></div>`;
  }
  function act(d) { if (d.bukuhadiah === undefined) return 0; const b = +d.bukuhadiah; if (klaim(b)) { (state.bukuh = state.bukuh || {})[b] = 1; state.jp++; coins(tune.buku_hadiah); sfx('chest'); save(); } return 1; }
  const hitung = () => Object.keys(SEMUA).filter(kalah).length, siap = () => BUKU.filter((_, b) => klaim(b)).length;
  return { catat, step, tajam, page, act, lukis, isi, get n() { return hitung(); }, get dari() { return Object.keys(SEMUA).length; }, get siap() { return siap(); }, kabar: () => siap() ? 'Ada hadiah' : `${hitung()} dari ${Object.keys(SEMUA).length} tercatat`, SEMUA, potret, nama, paham };
})();
