// PROTOTYPE - NOT FOR PRODUCTION
// Going from one land to the next: the last sight of the old place stays on the screen while the new one is built, then melts into it, never through the dark. The place is seen, live, with the Paladin and Kiru running along a root of light.
'use strict';
const TO_ = { padang: 'adegan0', hutan: 'tempat_hutan', rawa: 'tempat_rawa', puncak: 'pohon_jurus', tebing: 'adegan10', kawah: 'adegan11', kota: 'adegan12', dasar: 'adegan13', telaga: 'adegan13', tepihutan: 'sela_tepihutan', akarbasah: 'sela_akarbasah', lerengkering: 'sela_lerengkering', celahangus: 'sela_celahangus', jalantempa: 'sela_jalantempa', tanggaturun: 'sela_tanggaturun' };
const TIPS = [
  'Monsters grow stronger as you level up, and the farther from the village, the stronger they are. The number above their head is their level.',
  'The small fire in your hand shrinks faster when you run. Tall stones make it strong again.',
  'When the Old Furnace gets its hand stuck in the ground, that is the best time to attack.',
  'The Ember Guard copies the skills you are carrying. What you put in your slots decides who you fight.',
  'Every city forge you light raises the odds at Cerek\'s shop.',
  'Raise your shield just before a blow lands, and the enemy will reel.',
  'A campfire restores health and MP, and saves your journey. You can also brew there.',
  'Narrow gaps only fit a baby Kiru. Explore them before he grows.',
  'Kiru may grow up late. There is no wrong choice.',
  'Monsters with a golden glow are stronger, but their rewards are many times bigger.',
  'Press the sword while jumping to slam everything around you from the air.',
  'The higher the forging, the bigger the risk. A Forge Charm stops it from dropping.',
  'A blue bookmark above a villager means a side quest or a reward.',
  'The Ember Moth is weak while it rests on a fire. Lure it to a burning bowl.',
  'The wind on the cliff bridge cannot push someone who raises a shield.',
  'In the Ember Crater, two beats mean the lava is about to rise. Tall pale stones always stay dry.',
  'Lava hurts smiths and bellows beasts too. Eels and bats do not care.',
  'A bellows beast breathes in before it blows. Guarding makes you harder to drag.',
  'You can walk right through trees, bushes, and small stones. Big stones and chests must be jumped.',
  'New armour and weapons change how the Paladin looks right away.',
];
const wait_ = n => new Promise(f => setTimeout(f, n)), strip_ = {};
// The running frames side by side on one canvas: sliding it needs no work from the game, so it keeps moving while a land is built
function strip(c, img, B, names, W, T, key) {
  if (strip_[c.id] === key) return; strip_[c.id] = key; c.width = W * names.length; c.height = T; const q = c.getContext('2d');
  names.forEach((n, i) => { const [x, y, w, h, px, py] = B[n]; (typeof img === 'function' ? img : (g, ...a) => g.drawImage(img, ...a))(q, x, y, w, h, Math.round(W * (i + .5) - px), T - 6 - py, w, h); });
}
function potret_() { // the screen as it is now, held still: a phone needs a moment to build a land, and a black screen in between blinks
  const c = $('fi'), g = $('c'); if (scene === 'title' || !A) { c.width = 1; c.height = 1; return; } const n = Math.min(1, 1500 / g.width); c.width = Math.round(g.width * n); c.height = Math.round(g.height * n); draw(TIME.value, 0); c.getContext('2d').drawImage(g, 0, 0, c.width, c.height);
}
function curtain(id) { // hang the picture and set the two runners off
  const s = stage(); $('fn').textContent = LANDS[id].name; $('fn').append(Object.assign(document.createElement('small'), { textContent: `Level ${tingkat('', 0, id)} monsters` })); $('ft').textContent = LANDS[id].sela ? LANDS[id].sub : TIPS[state.tip = ((state.tip ?? -1) + 1) % TIPS.length]; // the short roads are crossed too fast to read a tip
  potret_(); strip($('fp'), pakaian, SH[badan()].b, [...Array(12)].map((_, i) => 'depan_lari' + i), 210, 206, dressed);
  const J_ = punyaK('lari0'), K_ = J_ ? SH['pasukankiru' + tubuhKiru()] : lembar(); strip($('fk'), K_.im, K_.b, larinya(), 250, 206, s + (state.w || '') + J_); $('fk').parentNode.classList.toggle('lebar', J_); $('fk').parentNode.hidden = !state.f.kiru;
  const f = $('f'); f.classList.toggle('kiri', H.right < 0); f.classList.remove('on', 'jalan', 'tampak'); void f.offsetWidth; f.classList.add('on', 'jalan'); document.body.classList.add('pindah'); f.setAttribute('aria-hidden', 'false');
}
async function travel(id, x, z) {
  if (STILL) return enter(id, x, z); scene = 'fade'; joy.x = joy.y = joy.far = 0; const lama = LANDS[id].sela ? tune.jalan_sela : A && A.sela ? tune.jalan_lama * .75 : tune.jalan_lama; curtain(id); const t = performance.now(); await wait_(420);
  enter(id, x, z); sorot(); await gambar_(3); $('f').classList.add('tampak'); await wait_(180); KAM.a.x = H.x; KAM.a.z = H.z; KAM.a.d = 1; // the first pictures of a land are the slow ones: they are drawn behind the old sight
  await wait_(Math.max(LANDS[id].sela ? 700 : 1500, lama * 1000 - (performance.now() - t))); KAM.to = 0; document.body.classList.remove('pindah');
  $('f').classList.remove('on'); $('f').setAttribute('aria-hidden', 'true'); scene = 'play';
}
const gambar_ = n => Promise.race([new Promise(ok => { const f = () => n-- > 0 ? requestAnimationFrame(f) : ok(); f(); }), wait_(900)]);
function sorot() { // the camera begins deeper in the land and comes home to the hero
  const s = H.x > 0 ? -1 : 1, jauh = LANDS[state.area].sela ? 4 : 9; KAM.k = 0; kameraKe(Math.max(4 - A.w, Math.min(A.w - 4, H.x + s * jauh)), .9, H.z - 1, 1.22, 1.9); KAM.k = KAM.to = 1; KAM.obrol = 0;
}
const packPictures = () => { for (const n of [...new Set(Object.values(TO_))].filter(n => n.startsWith('adegan')).concat('adegan5', 'adegan6', 'adegan7', 'adegan8')) new Image().src = `assets/${n}.webp`; }; // fetched ahead, so no picture arrives late
