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
const PLACES = [['padang', 'Padang Akar', 50, 85], ['hutan', 'Hutan Kabut', 28, 59], ['rawa', 'Rawa Spora', 21, 32], ['puncak', 'Puncak Pohon Tua', 50, 50], ['tebing', 'Tebing Abu', 78, 58], ['kawah', 'Bibir Kawah', 68.5, 43], ['kota', 'Kota Penempa', 76.5, 31], ['dasar', 'Dasar Kawah', 92, 31], ['telaga', 'Telaga Bara', 84.5, 15]];
let pilihPeta = () => {}; // picks a place on the open map: its pin gets a name tag, its line in the list a bright edge
function openWorld() {
  if (scene !== 'play' && scene !== 'map') return; bigMap = 0; scene = 'negeri'; joy.x = joy.y = joy.far = 0; sfx('ui'); const [boleh, cara] = totem.kata(), g = goal(), to = g && g[1].at, pins = [], rows = [], baris = [];
  const pesan = !cara && A.sela && !state.fight ? `Kamu di ${A.name}, antara ${LANDS[A.sela.dari].name} dan ${LANDS[A.sela.ke].name}` : boleh;
  pilihPeta = (i, geser) => { pins.forEach((p, k) => p.classList.toggle('on', k === i)); rows.forEach((r, k) => r.classList.toggle('on', k === i)); if (geser && rows[i]) rows[i].scrollIntoView({ block: 'nearest' }); };
  PLACES.forEach(([id, n, x, y, sisi], i) => {
    const been = state.seen[id] || id === state.area, at = id === state.area, jalan = !!been && !at && tuju.bisaJalan(id), kelas = at ? 'di' : !been ? 'tutup' : id === to ? 'tuju' : '', p = document.createElement('button'), r = document.createElement('button'), no = document.createElement('i'), nm = document.createElement('b'), s = document.createElement('small'), tag = document.createElement('span');
    p.className = r.className = kelas; p.style.left = x + '%'; p.style.top = y + '%'; p.tabIndex = -1; p.setAttribute('aria-label', n); tag.textContent = n; tag.className = sisi || (x < 25 ? 'ki' : x > 75 ? 'ka' : ''); p.append(i + 1, tag); p.onclick = () => { sfx('ui'); pilihPeta(i, 1); };
    no.textContent = i + 1; nm.textContent = n; s.textContent = at ? 'Kamu di sini' : !been ? 'Belum terbuka' : id === to ? 'Tujuan cerita' : cara ? jalan ? 'Teleport' : 'Teleport ke sini' : jalan ? 'Jalan ke sini' : 'Sudah terbuka'; r.disabled = at || !been || !cara && !jalan; r.append(no, nm, s); let wadah = r; r.onclick = () => { shutWorld(); if (cara) totem.pergi(id, cara > 1); else tuju.tempat(id); }; if (cara && jalan) { const j = document.createElement('button'), w = document.createElement('div'); j.className = 'jl_'; j.setAttribute('aria-label', `Jalan ke ${n}`); j.title = 'Jalan ke sini'; j.innerHTML = lambang('jalan_', 1.3); j.onclick = () => { shutWorld(); tuju.tempat(id); }; w.className = 'dj'; w.append(r, j); wadah = w; } pins.push(p); rows.push(r); baris.push(wadah);
  });
  $('wp').replaceChildren(...pins); $('wl').replaceChildren(...baris); $('wt').textContent = pesan; $('wm').hidden = false; document.body.classList.add('map'); $('wl').scrollTop = 0; pilihPeta(PLACES.findIndex(q => q[0] === state.area), 1); $('wx').focus({ preventScroll: true });
}
function shutWorld() { $('wm').hidden = true; document.body.classList.remove('map'); drawHud.big = 0; if (scene === 'negeri') scene = 'play'; sfx('ui'); }
$('wx').onclick = shutWorld; $('pw').onclick = () => openWorld();
addEventListener('keydown', e => { const k = e.key.toLowerCase(); if (scene === 'negeri') { if (k === 'escape' || k === 'p') shutWorld(); else if (k === 'enter' || k === ' ' || k === 'tab') { e.stopImmediatePropagation(); return; } } else if (bigMap && k === 'p' && !e.repeat) openWorld(); else return; e.preventDefault(); e.stopImmediatePropagation(); }, true);
