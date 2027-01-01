// PROTOTYPE - NOT FOR PRODUCTION
// The rest of Kota Senja: eight more who froze in the middle of a word, painted in their ice, and how the ice leaves everybody.
'use strict';
const PEMIKUL_ = 'Water Carrier', SAUDAGAR_ = 'Merchant', GADIS_ = 'Girl in a Knit Hat', KAKEKT_ = 'Old Man with a Hat', IBU_ = 'Young Mother', RONDA_ = 'Night Watchman', IKAN_ = 'Fishmonger', SELUNCUR_ = 'Sledding Boy';
// x, z, which way they look, size of the drawing, what is seen in the ice, what they go on saying, what they say when the evening is over
const BEKUAN_ = {
  pikul: [-1.4, 3.1, 1, 1, PEMIKUL_, 'A woman with two buckets. The water froze at a slant, as if she had just stumbled.', 'Oh, nearly spilled it! Huh, why are my buckets so heavy?', 'The canal is flowing again. From tomorrow I won\'t have to break the ice first.'],
  juragan: [16.2, 3.2, -1, 1, SAUDAGAR_, 'A bearded man in the middle of a laugh. Nobody knows the joke.', '...and then the fish says, I\'m not the wet one! Hahaha! Why is nobody laughing?', 'I told that joke four times. The fourth time, someone finally laughed.'],
  gadis: [-15.9, 6.9, 1, .74, GADIS_, 'A little girl holds out her hand. A single snowflake stopped an inch above it.', 'The snow landed on my hand! Look! Oh, it\'s water already.', 'What are stars? I saw so many last night.'],
  topi: [-12.4, 3, -1, 1, KAKEKT_, 'An old man lifts his hat to someone. That someone left long ago.', 'Good evening! Oh, nobody there. Never mind, good evening to you too.', 'Good night! I have wanted to say that for so long.'],
  ibu: [-5.4, 6.8, 1, 1, IBU_, 'A mother holds her baby. The ice is thinnest there.', 'Shh. He only just fell asleep.', 'He slept all night. I was the one who kept waking, to make sure he was still warm.'],
  penjaga: [-27.4, 7, 1, 1, RONDA_, 'A watchman with a lantern. The flame stands still behind the glass, like a painting.', 'Who goes there? Ah. Walk on, but quietly.', 'A night to watch over at last. Until now I was only an evening watchman.'],
  ikan: [8.4, 7, 1, 1, IKAN_, 'A fishmonger holds up his wares. This may be the freshest fish in the world.', 'Fresh! Just caught! Hey, why is it so stiff?', 'All my fish are sold. They said nothing was ever this fresh.'],
  seluncur: [24.9, 7.7, -1, .86, SELUNCUR_, 'A boy on a sled. His mouth is open, ready to shout.', 'Out of the waaay! Huh? Why isn\'t my sled moving?', 'The snow is gone. That\'s fine, they say it comes back next year. Just for a while.'],
};
for (const [k, [x, z, , , n, es]] of Object.entries(BEKUAN_)) {
  WARGAS[k] = { n, s: 'wargabeku', beku: 1, lukis: 1, at: () => [x, z], k: k === 'seluncur' ? .8 : .56 }; PATUNG[k] = es;
  BICARA_[k] = () => talk([[n, BEKUAN_[k][state.f.senjausai ? 7 : 6]]]);
}
const ES_ = []; // the second drawing of those four whose own sheet has no ice in it
function wargaEs() { // called when the town has been peopled again
  for (const f of ES_) { f.hide(); f.busy = 0; } ES_.length = 0; if (state.area !== 'senja') return;
  for (const p of PEOPLE) { const w = WARGAS[p.k]; if (!w || !w.beku) continue; p.dingin = beku_(p); p.pecah = 0; if (w.lukis) { p.right = BEKUAN_[p.k][2]; p.fig.big = BEKUAN_[p.k][3]; } else { p.es = figure('wargabeku'); ES_.push(p.es); } }
}
// true when the ice drawing stands there instead of the person's own
function esWarga(p, t) {
  const w = WARGAS[p.k]; if (!w || !w.beku) return 0; const c = beku_(p), jauh = Math.abs(p.x - look.x) > 16 || !!(FILM && FILM.sembunyi && FILM.sembunyi.includes(p.k)), dt = Math.min(.1, Math.max(0, t - (p.tl ?? t))); p.tl = t;
  if (c !== p.dingin) { p.dingin = c; if (!jauh) { if (c) burst(p.x, 1, p.z + .1, 14, '#dff4ff', 1.2, { l: .8, g: .6 }); else { p.pecah = w.lukis ? .25 : .9; burst(p.x, .9, p.z + .2, 26, '#bfeaff', 3, { l: .8, g: 6 }); burst(p.x, 1.5, p.z + .1, 10, '#ffffff', .8, { l: 1.3, g: -.9 }); } } }
  p.pecah = Math.max(0, p.pecah - dt); if (w.lukis) return 0; if (jauh || !c && !p.pecah) { p.es.hide(); return 0; }
  p.es.move(c ? 0 : Math.sin(t * 46) * .012, 0, 0); p.es.show(p.k + (c ? '_beku' : '_pecah'), p.x, 0, p.z, p.right < 0, 0, w.k); p.es.glow(c ? .16 : .06, '#bfe4ff'); return 1;
}
const poseEs = (p, t) => beku_(p) ? [p.k + '_beku', 0, 0] : [`${p.k}_cair${((t / 2.8 + p.o) * 8 | 0) % 8}`, 0, p.pecah ? Math.sin(t * 46) * .012 : 0];
Object.assign(SALAM, Object.fromEntries(Object.entries({ topi: 'Good night, child!', gadis: 'You\'re so big!', ikan: 'Fresh fish, fresh fish!', juragan: 'Want to hear a joke?' }).map(([k, s]) => [k, f => f.senjausai ? [[BEKUAN_[k][4], s]] : []])));
