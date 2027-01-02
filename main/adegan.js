// PROTOTYPE - NOT FOR PRODUCTION
// What the narrator tells at the turning points of chapter one (halaman.js shows it), and the map of the whole country.
'use strict';
const CLOSING = [
  ['akarturun', 'Cahaya turun lewat batang, mengalir ke akar, lalu ke seluruh negeri. Malam itu tidak ada yang takut.'],
  ['abutimur', 'Tapi di balik longsoran timur, abu turun seperti salju.'],
  ['menaramenyala', 'Menara-menara tua menyala satu per satu, padahal tidak ada yang tinggal di sana. Dan di menara tertinggi, seseorang balas menatap.'],
  ['menaramenyala', 'Bab 2: Tebing Abu', 2],
], BEATS = {
  tungku: [['tungkumenyala', 'Cangkang itu meletup. Api biru, lalu jingga, lalu seluruh kampung terasa hangat.']],
  lonceng: [['tiganada', 'Tiga nada bertemu di atas rawa. Untuk pertama kali dalam bertahun-tahun, kabut bernapas pelan.']],
  serbuan: [['matadirumput', 'Di rumput tinggi, puluhan pasang mata menyala. Di antara mereka dan kampung hanya ada satu orang.']],
  pamit: [['pamitlentera', 'Satu kampung mengantar sampai ke bawah pohon. Lentera dinyalakan, dan tidak ada yang berani mengucapkan selamat tinggal.'], ['pamitlentera', 'Di antara dahan tertinggi, matahari hitam menunggu.']],
};
const tale = (pages, then) => kilas(pages, then), beat_ = (k, then) => tale(BEATS[k], then); // a turning point: then the game goes on
// ---- the country: every place already visited can be returned to -----------------------------------------
// Where each place lies on the painted map (percent of its width and height). The picture carries only small numbered pins; the names stand in the list beside or below it
const AWAL_BAB = { padang: 1, tebing: 2, lembah: 3, pesisir: 4 }; // the chapter that begins with this place, for the list
const PLACES = [['padang', 'Padang Akar', 50, 66], ['hutan', 'Hutan Kabut', 10.5, 56], ['rawa', 'Rawa Spora', 10.5, 33], ['puncak', 'Puncak Pohon Tua', 49, 38], ['tebing', 'Tebing Abu', 71, 44], ['kawah', 'Bibir Kawah', 83.5, 18], ['kota', 'Kota Penempa', 88.5, 33], ['dasar', 'Dasar Kawah', 89.5, 45.5], ['telaga', 'Telaga Bara', 82, 50.5]];
// A chapter nobody has reached yet lies in the dark, and lights up the first time the map is opened after the story gets there
const babTempat = id => { let n = 1; for (const q of PLACES) { n = AWAL_BAB[q[0]] || n; if (q[0] === id) return n; } return n; }, babBuka = n => n === 1 || PLACES.some(([id]) => id !== 'pesisir' && babTempat(id) === n && (state.seen[id] || id === state.area)); // the beach is there from the first day on
function gelapPeta(c, L, lama) { // L: [x, y, lit now, lit before] in percent; every spot of the picture belongs to the nearest of them
  const W = c.width, H_ = c.height, g = c.getContext('2d'), I = g.createImageData(W, H_), A_ = new Float32Array(W * H_), B = new Float32Array(W * H_), gerak = L.some(q => q[2] && !q[3]), M4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; cancelAnimationFrame(gelapPeta.r);
  for (let y = 0; y < H_; y++) for (let x = 0; x < W; x++) {
    const u = (x + .5) / W * 100, v = (y + .5) / H_ * 100, i = y * W + x; if (u < 1.35 || u > 98.65 || v < 1.8 || v > 98.2) continue; const jauh = [99, 99, 99, 99], n = (vn(x / 15, y / 15, 4) - .5) * 9 + (vn(x / 5, y / 5, 8) - .5) * 3; for (const [a, b, kini, dulu] of L) { const d = Math.hypot(u - a, (v - b) * .75); jauh[kini ? 0 : 1] = Math.min(jauh[kini ? 0 : 1], d); jauh[dulu ? 2 : 3] = Math.min(jauh[dulu ? 2 : 3], d); }
    const s = (a, b) => Math.max(0, Math.min(1, (a - b + n) / 9 + .35)); A_[i] = s(jauh[0], jauh[1]); B[i] = s(jauh[2], jauh[3]);
  }
  const lukis = k => { for (let i = 0; i < A_.length; i++) { const x = i % W, y = i / W | 0, tepi = k < 1 && B[i] > A_[i] ? Math.max(0, 1 - Math.abs(k * 1.5 - .25 - (1 - B[i] + vn(x / 9, y / 9, 2) * .8)) * 13) : 0, ada = k < 1 ? Math.max(0, Math.min(1, (1 + vn(x / 9, y / 9, 2) * .8 - k * 2.2) * 2.5)) : 0, a = A_[i] + (B[i] - A_[i]) * (B[i] > A_[i] ? ada : 0), q = Math.min(4, Math.floor(a * 4 + (M4[(y % 4) * 4 + x % 4] + .5) / 16)) / 4, kabut = vn(x / 22 + 5, y / 11, 6), j = i * 4; I.data[j] = tepi ? 255 : 8 + kabut * 20; I.data[j + 1] = tepi ? 214 : 12 + kabut * 24; I.data[j + 2] = tepi ? 130 : 26 + kabut * 38; I.data[j + 3] = Math.max(q * 232, tepi * 170); } g.putImageData(I, 0, 0); };
  if (!gerak) return lukis(1); lukis(0); const t0 = performance.now() + 450; let bunyi = 0; const maju = t => { const k = Math.max(0, Math.min(1, (t - t0) / 1700)); if (k > 0 && !bunyi) { bunyi = 1; sfx('evolve'); } lukis(k); if (k < 1 && !$('wm').hidden) gelapPeta.r = requestAnimationFrame(maju); else lukis(1); }; gelapPeta.r = requestAnimationFrame(maju);
}
let pilihPeta = () => {}; // picks a place on the open map: its pin gets a name tag, its line in the list a bright edge
function openWorld() {
  if (scene !== 'play' && scene !== 'map') return; bigMap = 0; scene = 'negeri'; joy.x = joy.y = joy.far = 0; sfx('ui'); const [boleh, cara] = totem.kata(), g = goal(), to = g && g[1].at, pins = [], rows = [], baris = [], dulu = state.petabab || 1, buka = [1, 2, 3, 4].filter(babBuka);
  const pesan = !cara && A.sela && !state.fight ? `Kamu di ${A.name}, antara ${LANDS[A.sela.dari].name} dan ${LANDS[A.sela.ke].name}` : boleh;
  pilihPeta = (i, geser) => { pins.forEach((p, k) => p.classList.toggle('on', k === i)); rows.forEach((r, k) => r.classList.toggle('on', k === i)); if (geser && rows[i]) rows[i].scrollIntoView({ block: 'nearest' }); };
  PLACES.forEach(([id, n, x, y, sisi], i) => {
    const been = state.seen[id] || id === state.area, at = id === state.area, jalan = !!been && !at && tuju.bisaJalan(id), kelas = at ? 'di' : !been ? 'tutup' : id === to ? 'tuju' : '', p = document.createElement('button'), r = document.createElement('button'), no = document.createElement('i'), nm = document.createElement('b'), s = document.createElement('small'), tag = document.createElement('span');
    p.className = r.className = kelas; p.style.left = x + '%'; p.style.top = y + '%'; p.tabIndex = -1; p.setAttribute('aria-label', n); tag.textContent = n; tag.className = sisi || (x < 25 ? 'ki' : x > 75 ? 'ka' : ''); p.append(i + 1, tag); { const a = tandaPeta.lencana(id), b = tandaPeta.lencana(id); if (a && been) { p.append(a); r.append(b); } } p.onclick = () => { sfx('ui'); pilihPeta(i, 1); };
    no.textContent = i + 1; nm.textContent = n; s.textContent = at ? 'Kamu di sini' : !been ? 'Belum terbuka' : id === to ? 'Tujuan cerita' : cara ? jalan ? 'Teleport' : 'Teleport ke sini' : jalan ? 'Jalan ke sini' : 'Sudah terbuka'; r.disabled = at || !been || !cara && !jalan; r.prepend(no, nm, s); let wadah = r; r.onclick = () => { shutWorld(); if (cara) totem.pergi(id, cara > 1); else tuju.tempat(id); }; if (cara && jalan) { const j = document.createElement('button'), w = document.createElement('div'); j.className = 'jl_'; j.setAttribute('aria-label', `Jalan ke ${n}`); j.title = 'Jalan ke sini'; j.innerHTML = lambang('jalan_', 1.3); j.onclick = () => { shutWorld(); tuju.tempat(id); }; w.className = 'dj'; w.append(r, j); wadah = w; } const bb = babTempat(id), tampak = buka.includes(bb) || been; p.hidden = !tampak; pins.push(p); rows.push(r); if (AWAL_BAB[id]) { const h = document.createElement('h3'); h.textContent = `Bab ${bb}`; baris.push(h); if (!buka.includes(bb)) { const q = document.createElement('p'); q.className = 'gelap'; q.textContent = 'Masih gelap. Menyala saat kamu tiba.'; baris.push(q); } } if (tampak) baris.push(wadah);
  });
  gelapPeta($('wg'), PLACES.map(([id, , x, y]) => { const n = babTempat(id), been = !!state.seen[id] || id === state.area; return [x, y, buka.includes(n) || been, state.petabab ? n <= dulu || been && n > Math.max(...buka) : buka.includes(n) || been]; })); { const n = Math.max(...buka); if (state.petabab !== n) { state.petabab = n; save(); } }
  $('wp').replaceChildren(...pins); $('wl').replaceChildren(...baris); $('wt').textContent = pesan; $('wm').hidden = false; document.body.classList.add('map'); $('wl').scrollTop = 0; pilihPeta(PLACES.findIndex(q => q[0] === state.area), 1); $('wx').focus({ preventScroll: true });
}
function shutWorld() { $('wm').hidden = true; document.body.classList.remove('map'); drawHud.big = 0; if (scene === 'negeri') scene = 'play'; sfx('ui'); }
$('wx').onclick = shutWorld; $('pw').onclick = () => openWorld();
addEventListener('keydown', e => { const k = e.key.toLowerCase(); if (scene === 'negeri') { if (k === 'escape' || k === 'p') shutWorld(); else if (k === 'enter' || k === ' ' || k === 'tab') { e.stopImmediatePropagation(); return; } } else if (bigMap && k === 'p' && !e.repeat) openWorld(); else return; e.preventDefault(); e.stopImmediatePropagation(); }, true);
