// PROTOTYPE - NOT FOR PRODUCTION
// Painted pages: four turning points of the chapter, the closing ones, and the map of the whole country.
'use strict';
const CLOSING = [
  [0, 'The light runs down the trunk, flows into the roots, then out to the whole realm. Nobody was afraid that night.'],
  [4, 'But behind the eastern rockslide, ash falls like snow.'],
  [9, 'The old towers light up one by one, though nobody lives there. And in the tallest tower, someone looks back.'],
  [9, 'Chapter 2: The Ash Cliffs', 2],
], BEATS = {
  tungku: [[5, 'The shell popped open. Blue fire, then orange, and then the whole village felt warm.']],
  lonceng: [[6, 'Three notes met above the marsh. For the first time in years, the mist breathed slowly.']],
  serbuan: [[7, 'In the tall grass, dozens of pairs of eyes lit up. Between them and the village stood only one person.']],
  pamit: [[8, 'The whole village walked along to the foot of the tree. Lanterns were lit, and nobody dared to say goodbye.'], [8, 'Among the highest branches, a black sun was waiting.']],
};
let TALE = null; // the pages being shown
const gambar = n => `assets/adegan${n}${(n === 16 || n === 19 || n === 20) && state.u < 2 ? 'b' : ''}.webp`; // three scenes have a grown Kiru in them: while it is small, the same scene without it
function tale(pages, then) { TALE = { pages, i: -1, then }; scene = 'cerita'; for (const [n] of pages) new Image().src = gambar(n); $('ad').hidden = false; document.body.classList.add('tale'); page(); }
const beat_ = (k, then) => tale(BEATS[k], () => { scene = 'play'; then(); }); // a turning point: then the game goes on
const turn = () => { if (performance.now() - TALE.at > 450) page(); }; // a hasty tap from the talk before does not skip a picture
function page() { if (!TALE) return; TALE.at = performance.now(); if (++TALE.i >= TALE.pages.length) return endTale(); const [n, t, soon] = TALE.pages[TALE.i], a = $('ai'), b = a.cloneNode(); b.src = gambar(n); a.replaceWith(b); $('at').textContent = t; $('ad').classList.toggle('segera', !!soon); $('ad').classList.toggle('tebing', n === 9); $('ad').classList.toggle('atas', n === 20); $('an').textContent = `${TALE.i + 1} / ${TALE.pages.length}`; $('an').hidden = TALE.pages.length < 2; $('as').hidden = TALE.i === TALE.pages.length - 1; if (TALE.i) sfx('ui'); }
function endTale() { const f = TALE && TALE.then; TALE = null; $('ad').hidden = true; document.body.classList.remove('tale'); if (f) f(); }
$('ad').onclick = e => { if (e.target.id === 'as') endTale(); else turn(); };
// ---- the country: every place already visited can be returned to -----------------------------------------
// Where each place lies on the painted map (percent of its width and height). The picture carries only small numbered pins; the names stand in the list beside or below it
const PLACES = [['padang', 'Root Meadow', 50, 85], ['hutan', 'Mist Forest', 28, 59], ['rawa', 'Spore Marsh', 21, 32], ['puncak', 'Crown of the Old Tree', 50, 50], ['tebing', 'Ash Cliffs', 78, 58], ['kawah', 'Crater Rim', 68.5, 43], ['kota', 'City of Smiths', 76.5, 31], ['dasar', 'Crater Floor', 92, 31], ['telaga', 'Ember Lake', 84.5, 15]];
let pilihPeta = () => {}; // picks a place on the open map: its pin gets a name tag, its line in the list a bright edge
function openWorld() {
  if (scene !== 'play' && scene !== 'map') return; bigMap = 0; scene = 'negeri'; joy.x = joy.y = joy.far = 0; sfx('ui'); const [boleh, cara] = totem.kata(), g = goal(), to = g && g[1].at, pins = [], rows = [], baris = [];
  const pesan = !cara && A.sela && !state.fight ? `You are in ${A.name}, between ${LANDS[A.sela.dari].name} and ${LANDS[A.sela.ke].name}` : boleh;
  pilihPeta = (i, geser) => { pins.forEach((p, k) => p.classList.toggle('on', k === i)); rows.forEach((r, k) => r.classList.toggle('on', k === i)); if (geser && rows[i]) rows[i].scrollIntoView({ block: 'nearest' }); };
  PLACES.forEach(([id, n, x, y, sisi], i) => {
    const been = state.seen[id] || id === state.area, at = id === state.area, jalan = !!been && !at && tuju.bisaJalan(id), kelas = at ? 'di' : !been ? 'tutup' : id === to ? 'tuju' : '', p = document.createElement('button'), r = document.createElement('button'), no = document.createElement('i'), nm = document.createElement('b'), s = document.createElement('small'), tag = document.createElement('span');
    p.className = r.className = kelas; p.style.left = x + '%'; p.style.top = y + '%'; p.tabIndex = -1; p.setAttribute('aria-label', n); tag.textContent = n; tag.className = sisi || (x < 25 ? 'ki' : x > 75 ? 'ka' : ''); p.append(i + 1, tag); p.onclick = () => { sfx('ui'); pilihPeta(i, 1); };
    no.textContent = i + 1; nm.textContent = n; s.textContent = at ? 'You are here' : !been ? 'Not open yet' : id === to ? 'Story goal' : cara ? jalan ? 'Teleport' : 'Teleport here' : jalan ? 'Walk here' : 'Open'; r.disabled = at || !been || !cara && !jalan; r.append(no, nm, s); let wadah = r; r.onclick = () => { shutWorld(); if (cara) totem.pergi(id, cara > 1); else tuju.tempat(id); }; if (cara && jalan) { const j = document.createElement('button'), w = document.createElement('div'); j.className = 'jl_'; j.setAttribute('aria-label', `Walk to ${n}`); j.title = 'Walk here'; j.innerHTML = lambang('jalan_', 1.3); j.onclick = () => { shutWorld(); tuju.tempat(id); }; w.className = 'dj'; w.append(r, j); wadah = w; } pins.push(p); rows.push(r); baris.push(wadah);
  });
  $('wp').replaceChildren(...pins); $('wl').replaceChildren(...baris); $('wt').textContent = pesan; $('wm').hidden = false; document.body.classList.add('map'); $('wl').scrollTop = 0; pilihPeta(PLACES.findIndex(q => q[0] === state.area), 1); $('wx').focus({ preventScroll: true });
}
function shutWorld() { $('wm').hidden = true; document.body.classList.remove('map'); drawHud.big = 0; if (scene === 'negeri') scene = 'play'; sfx('ui'); }
$('wx').onclick = shutWorld; $('pw').onclick = () => openWorld();
addEventListener('keydown', e => { const k = e.key.toLowerCase(); if (TALE) { if (k === 'escape') endTale(); else if (!e.repeat && (k === ' ' || k === 'enter' || k === 'e' || k === 'j')) turn(); } else if (scene === 'negeri') { if (k === 'escape' || k === 'p') shutWorld(); else if (k === 'enter' || k === ' ' || k === 'tab') { e.stopImmediatePropagation(); return; } } else if (bigMap && k === 'p' && !e.repeat) openWorld(); else return; e.preventDefault(); e.stopImmediatePropagation(); }, true);
