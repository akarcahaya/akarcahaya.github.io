// PROTOTYPE - NOT FOR PRODUCTION
// The book of monsters: one page for every kind he has met. Met, it is a dark shape with a name; beaten, it has its picture
// and its story; beaten often enough, it tells how to fight it, and his blows on that kind land a little harder.
'use strict';
const BUKU = [ // chapter by chapter: [kind, what is told of it, how to fight it]; the great ones come last
  [
    ['beetle', 'The thorns on its back were once flower buds. The light left, and the flowers hardened.', 'It lowers its head for a moment, then charges straight. Step aside, then strike back.'],
    ['spitter', 'It used to eat only insects. Now it is hungry all day long.', 'It spits three seeds in a fan. Come in between them, or block.'],
    ['prowler', 'A hunter that walks in circles, so its prey turns in circles too.', 'Don\'t chase it. Wait for the pounce, dodge, then slash as it lands.'],
    ['golem', 'Stones sewn together by roots. It guards a road that is no longer there.', 'Its slam is slow and marked by a circle. Leave the circle, then hit its back.'],
    ['perawat', 'It nurses anyone who is hurt, even those it shouldn\'t.', 'Hit it first. One blow cuts its healing vine.'],
    ['katak', 'Its belly is full of spores. The village children call it the green pillow.', 'It leaps to where you stand. It bursts after it falls, so get away.'],
    ['tabib', 'Moss that learned to stand by watching the healers.', 'When its staff glows it heals a friend. Strike right then.'],
    ['tamengbara', 'Its shield was a furnace door. It forgot which door it guards.', 'Its front can\'t be hurt. Go around and hit it from behind, or parry in time to open it up.'],
    ['peniup', 'It blows on the embers so its ranks never grow cold.', 'Its blast is short. Stand beside it, and stop the blowing before its friends get fired up.'],
    ['pengawal', 'They swore to guard the sun, then guarded the one who ate it.', 'Its swing sweeps wide. Step back twice, then move in once the swing has passed.'],
    ['pendeta', 'It prays to the shadow, and the shadow answers.', 'Its orb follows you. Get close before it can shield its friends.'],
    ['rawa', 'A golem that swallowed a bell\'s tongue, then dreamed of songs.', 'Its mud hangs in the air. Hit twice after the slam, and don\'t get greedy.'],
    ['mother', 'She kept half of the Root Heart in her belly, the way one keeps a child.', 'Bring down her healer first. If roots hold you, keep tapping attack.'],
    ['king', 'A stone king who took the fire in his chest for a crown.', 'The rhythm of his three hammer blows is broken on purpose. The last one goes through a shield, then jump the wave.'],
    ['gerhana', 'He once took his oath at the same altar as you.', 'When the sky is swallowed, run to the circle of light. Attack while he is out of breath.'],
  ], [
    ['kadal', 'It sleeps in warm ash and wakes with breath of fire.', 'Its fire is short and only goes forward. Move to its side.'],
    ['hantu', 'A lantern still looking for its owner\'s hand.', 'When pressed it goes out and lights up somewhere else. Block the flare, then follow.'],
    ['kepiting', 'Its shell is lava gone cold. It still walks sideways.', 'Its slam sends out a straight crack. Don\'t stand in front of it.'],
    ['nasar', 'It waits for the fallen. Sometimes it is too impatient to wait.', 'It rises, then dives at the marked spot. Leave the mark, and strike back while it is on the ground.'],
    ['sumpah', 'Its oath is longer than its life was.', 'It rises again while a friend\'s lantern burns. Put out the lantern bearer first.'],
    ['pelita', 'It carries fire for people who stopped coming home long ago.', 'Its three fireballs spread out. Defeat it before the others.'],
    ['penempa', 'The hammer still works. The smith left long ago.', 'It strikes twice, and the second blow follows you. Dodge twice.'],
    ['kelelawar', 'Its wings are clear. You can see the moon through them.', 'It swoops low and straight. Step aside, then slash from behind.'],
    ['puputan', 'A furnace bellows that kept breathing after its fire died.', 'It sucks in, then blows. Don\'t stand between it and the lava. Guarding makes you heavier.'],
    ['belut', 'It swims in lava like a fish in a river.', 'After diving it comes up under your feet. Keep moving, or jump.'],
    ['penombak', 'The last rank, who never heard the order to go home.', 'Its thrust reaches far but straight. Don\'t stand in line with it.'],
    ['panji', 'The banner is torn, but they still march beneath it.', 'A planted banner makes its ranks stronger. Hit it before it plants one.'],
    ['anaktungku', 'A small furnace that wants to be as big as its father.', 'Its embers fall in three places, and it leaves lava when it falls.'],
    ['penabuh', 'It rings the bell so that nobody feels alone.', 'The wave of its bell runs along the ground. Jump it.'],
    ['kawanan', 'They hunt by turns, and nobody leads.', 'It pounces twice. Don\'t strike back before the second one.'],
    ['pelolong', 'Its howl is heard three valleys away.', 'Its howl fires up the pack. Cut it short with one blow.'],
    ['laras', 'Laras waited on the cliffs, holding a promise nobody answered any more.', 'Her shadows stab one by one. The real one comes last and can be parried in time.'],
    ['ngengat', 'It eats memories, because it has none of its own.', 'Hit it when it settles. In the storm of scales, follow the gap as it turns.'],
    ['perak', 'Sura chased that silver fur for three seasons.', 'It vanishes, then pounces straight from four sides. The pauses are uneven, so look, don\'t guess.'],
    ['kembar', 'The armour, the stance, the habits. All of it is yours.', 'Avoid the chain. The slam that follows goes through a shield.'],
    ['tua', 'A furnace that lost its name, then grew angry at every name.', 'Its heartbeat is uneven, so jump each wave. Strike when its chest is open.'],
  ], [
    ['penggali', 'It digs tunnels to get home, but forgot where home is.', 'Under the snow it can\'t be hurt. A skill or a heavy blow makes it jump out.'],
    ['bekuan', 'It was on watch when the first snow fell, and nobody ever relieved it.', 'Its ice has to break first. Skills and the third slash break it faster.'],
    ['landak', 'A ball of ice, angry that everyone takes it for a snowball.', 'Lure it into rolling at a wall or a tree. It will be dizzy for a moment.'],
    ['pencuri', 'It steals the street lights, to have company at night.', 'It is after the lamps, not you. Defeat it, and the fire returns to the lamp.'],
    ['badai', 'A feather that fell from the wing of a season, then lived on its own.', 'It dives into the circle. After that it stays on the ground for a moment.'],
    ['perajut', 'It weaves snow, rain and dry leaves into one cloth.', 'Its ribbon helps its friends. Cut it with one blow.'],
    ['kuncup', 'A bud that grew too fast, afraid that spring would disappear.', 'Weak, but it shoots from afar. Clear them out before there are many.'],
    ['hampa', 'Armour that remembers every fight you have had.', 'It answers your habits. Keep changing how you attack, and don\'t strike while it holds its Fortress.'],
    ['musim', 'It held back the seasons, afraid of being the last one.', 'When its shots freeze in the air, find the gap before they all fall.'],
  ], [
    ['pintuan', 'Its shell is a bedroom door from the drowned city.', 'Its front is behind a door. Hit it from behind, or parry in time.'],
    ['botolan', 'It lives in a bottle, and nobody ever answers its letters.', 'Nira\'s bottle cracks its crust of salt. Back away from its three snaps.'],
    ['belutjala', 'A net that was caught for too long, then swam off by itself.', 'If it snares you, dodge to get free. It rushes straight, so step aside.'],
    ['lenteraan', 'A boat\'s lamp that still shows the way, downwards.', 'Don\'t stand in water while it casts. The water hisses, then bursts.'],
    ['karangtua', 'It carries a fisherman\'s house on its back, and has never asked for rent.', 'While it hides it can hardly be hurt. Crack its shell with Nira\'s bottle, then hit its belly.'],
    ['arung', 'He guards the tide for someone who never came back.', 'Jump his waves. When the sea splits the floor, switch to Nira and break both anchors.'],
  ],
];
const buku = (() => {
  const SEMUA = {}, BOS_DI = { mother: 'hutan', king: 'padang', gerhana: 'puncak', laras: 'tebing', ngengat: 'tebing', perak: 'hutan', kembar: 'kota', tua: 'dasar', hampa: 'telaga', musim: 'pucuk', karangtua: 'bakau', arung: 'mercu', rawa: 'rawa', kuncup: 'pucuk' }, TAMAT = ['last', 'babdua', 'musimusai', 'babempat'];
  const TANDA = { rawa: ['lidah'], mother: ['half1'], king: ['half2'], gerhana: ['last'], laras: ['laras1', 'laras2'], ngengat: ['ngengat'], perak: ['perak_lepas', 'perak_kalah'], kembar: ['kotausai'], tua: ['tua', 'babdua'], hampa: ['zirah3'], musim: ['musimkalah', 'musimusai'], karangtua: ['karangusai'], arung: ['arungusai'] };
  BUKU.forEach((L, b) => L.forEach(([k, t, c]) => { SEMUA[k] = { k, b, t, c }; })); const jenis = f => f.k === 'golem' && f.elite ? 'rawa' : f.k, K_ = k => KIND[k === 'rawa' ? 'golem' : k], nama = k => k === 'rawa' ? 'Marsh Golem' : typeof K_(k).n === 'function' ? K_(k).n() : K_(k).n, besar = k => K_(k).boss || k === 'rawa';
  const perlu = k => besar(k) ? 1 : K_(k).big || TENTARA[k] ? tune.buku_besar : tune.buku_kecil;
  function isi() { // what the book holds; an older journey is read back from what its story has already done
    if (state.buku) return state.buku; const B = state.buku = {}, f = state.f, seen = state.seen || {};
    for (const k in SEMUA) { const s = SEMUA[k], T = TANDA[k]; if (T ? T.some(q => f[q]) : f[TAMAT[s.b]]) B[k] = 1 + ((state.ulang || {})[k] | 0); else if (!T && di(k).some(a => seen[a])) B[k] = 0; } return B;
  }
  const di = k => BOS_DI[k] ? [BOS_DI[k]] : Object.keys(LANDS).filter(a => LANDS[a].name && !LANDS[a].sela && (LANDS[a].packs || []).some(p => p.of.includes(k))), tuan = k => Object.keys(BALA).find(b => BALA[b].w.some(w => w.includes(k)));
  const jml = k => isi()[k] | 0, temu = k => isi()[k] !== undefined, kalah = k => jml(k) > 0, paham = k => jml(k) >= perlu(k), penuh = b => BUKU[b].every(q => kalah(q[0])), klaim = b => penuh(b) && !(state.bukuh || {})[b], ada = b => !b || state.f[TAMAT[b - 1]] || BUKU[b].some(q => temu(q[0]));
  function catat(f) { // once for each that falls
    const k = jenis(f); if (!SEMUA[k] || f.dibuku) return; f.dibuku = 1; const B = isi(), n = B[k] = jml(k) + 1, b = SEMUA[k].b; if (n === 1) { B.b_ = k; } if (n === perlu(k) && !besar(k)) later(.9, () => simpan.tanda(`Monster Book: how to fight ${nama(k)}`)); else if (n === 1) later(.9, () => simpan.tanda(`Monster Book: ${nama(k)} recorded`)); if (n === 1 && klaim(b)) later(3.4, () => simpan.tanda(`Monster Book: the Chapter ${b + 1} page is complete`));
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
  const tempat = k => { const s = state.seen || {}, D = di(k).filter(a => s[a] || a === state.area || a === 'padang' || kalah(k) && besar(k)).map(a => LANDS[a].name), T = tuan(k); return [...D.slice(0, 2), ...T ? [temu(T) ? `bersama ${nama(T)}` : 'with a boss'] : []].join(', ') || 'A land you haven\'t visited yet'; };
  function rinci(k) {
    const s = SEMUA[k], K = K_(k), n = jml(k), m = BAHAN[k === 'rawa' ? 'golem' : k]; if (!temu(k)) return `<div class="bks"><span class="bkg tak">?</span><div><h2>???</h2><p class="dim">${besar(k) ? 'Boss' : 'Monster'} you haven't met yet.</p></div></div>`;
    return `<div class="bks"><canvas data-bu="${k}" class="bkg" role="img" aria-label="${nama(k)}"></canvas><div><h2>${nama(k)}</h2><p class="dim">${besar(k) ? 'Boss · ' : ''}${tempat(k)}</p>${n ? `<p class="ok">Defeated ${n} times</p>` : '<p class="warn">You haven\'t defeated it yet</p>'}</div></div>${n ? `<p>${s.t}</p><p><b class="bkj">How to fight</b> ${paham(k) ? s.c : `<span class="dim">Defeat ${perlu(k) - n} more to understand it.</span>`}</p><p class="bkb">${!K.boss && m ? `<span><img class="pt" src="${ikon(m)}" alt="">${BARANG[m].n}</span>` : ''}${paham(k) ? `<span class="ok">${beres()}Your damage to it +${pct(tune.buku_kuat)}</span>` : ''}</p>` : '<p>Defeat it once to learn its story.</p>'}`;
  }
  function page() {
    const B = isi(); let b = PILIH.bukubab === undefined ? Math.max(0, BUKU.findIndex(L => L.some(q => q[0] === B.b_))) : +PILIH.bukubab; if (!ada(b)) b = 0; const L = BUKU[b], k = (L.find(q => q[0] === PILIH.buku) || L.find(q => q[0] === B.b_) || L.find(q => kalah(q[0])) || L[0])[0], n = L.filter(q => kalah(q[0])).length;
    return `<div class="ld dua_ bk_"><div><div class="bkt">${BUKU.map((l, i) => `<button data-lihat="bukubab:${i}" class="${i === b ? 'pick' : ''}" ${ada(i) ? '' : 'disabled'} aria-pressed="${i === b}"><span>Chapter ${i + 1}</span><small>${ada(i) ? `${l.filter(q => kalah(q[0])).length}/${l.length}` : 'Locked'}</small>${klaim(i) ? '<i></i>' : ''}</button>`).join('')}</div><div class="bkk">${L.map(([q]) => `<button data-lihat="buku:${q}" class="${q === k ? 'pick' : ''} ${besar(q) ? 'bos' : ''}" aria-pressed="${q === k}" aria-label="${temu(q) ? nama(q) : 'Not met yet'}">${temu(q) ? `<canvas data-bk="${q}"></canvas>` : '<span>?</span>'}${paham(q) ? '<i></i>' : ''}</button>`).join('')}</div></div><section class="lh">${rinci(k)}${klaim(b) ? `<button class="go" data-bukuhadiah="${b}">Chapter ${b + 1} page complete: take 1 skill point and ${kali_(tune.buku_hadiah)} coins</button>` : (state.bukuh || {})[b] ? '<p class="dim">You have already taken this page\'s reward.</p>' : `<p class="dim">Defeat everything in Chapter ${b + 1} (${n}/${L.length}) for 1 skill point and ${kali_(tune.buku_hadiah)} coins.</p>`}</section></div>`;
  }
  function act(d) { if (d.bukuhadiah === undefined) return 0; const b = +d.bukuhadiah; if (klaim(b)) { (state.bukuh = state.bukuh || {})[b] = 1; state.jp++; coins(tune.buku_hadiah); sfx('chest'); save(); } return 1; }
  const hitung = () => Object.keys(SEMUA).filter(kalah).length, siap = () => BUKU.filter((_, b) => klaim(b)).length;
  return { catat, step, tajam, page, act, lukis, isi, get n() { return hitung(); }, get dari() { return Object.keys(SEMUA).length; }, get siap() { return siap(); }, kabar: () => siap() ? 'A reward is waiting' : `${hitung()} of ${Object.keys(SEMUA).length} recorded`, SEMUA, potret, nama, paham };
})();
