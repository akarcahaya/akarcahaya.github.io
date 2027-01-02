// PROTOTYPE - NOT FOR PRODUCTION
// The people of Kota Senja, caught in the middle of one evening, and Wening, who was one evening late.
'use strict';
const WENING_ = 'Wening', RUMI_ = 'Rumi', DAMAR_ = 'Damar', RANU_ = 'Ranu', BANYU_ = 'Banyu'; Object.assign(ORANG, { [WENING_]: 'wening', [RUMI_]: 'rumi', [DAMAR_]: 'damar', [RANU_]: 'ranu', [BANYU_]: 'banyu', Tala: 'tala' });
// b: the bell that wakes them. beku: the picture they froze in
const WARGAS = {
  wening: { n: WENING_, s: 'wening', at: () => [-7, 1.7], k: .58 },
  damar: { n: DAMAR_, s: 'senja', b: 0, beku: 1, at: () => state.f.senjausai ? [-14.6, 7.4] : [-21.6, 7], k: .57 },
  banyu: { n: BANYU_, s: 'senja', b: 0, beku: 1, at: () => state.f.senjausai ? [-26, 3.4] : [-26.6, 3.4], k: .57 },
  rumi: { n: RUMI_, s: 'senja', b: 1, beku: 1, at: () => state.f.senjausai ? [-24.4, 3.2] : [11.2, 2.2], k: .57 },
  ranu: { n: RANU_, s: 'senja', b: 2, beku: 1, at: () => [21.4, 10.4], k: .57 },
};
const beku_ = p => !!(WARGAS[p.k] && p.k !== 'wening' && !cairDi(p.x, p.z)), bagian = () => ['jarum', 'bandul', 'gerigi'].filter(k => state.f[k]).length;
function wargaSenja() { // stand them where the evening has them
  if (state.area !== 'senja') return wargaEs(); for (const k in WARGAS) { const w = WARGAS[k], [x, z] = w.at(); PEOPLE.push({ k, x, z, tx: x, tz: z, right: k === 'banyu' && !state.f.senjausai || k === 'rumi' && state.f.senjausai ? -1 : 1, ph: 0, wait: 9, i: 0, o: vr() * 6, fig: figure(w.s) }); } wargaEs();
}
function posSenja(p, t) {
  const f = state.f, k = p.k, c = (t + p.o * 3) % 15, diam = [`${k}_diam${((t / 2.8 + p.o) * 8 | 0) % 8}`], satu = (i, lean) => [k + i, 0, lean]; if (WARGAS[k].lukis) return poseEs(p, t); if (beku_(p)) return satu(1); if (p.moving) { const i = (p.ph / 2 | 0) % 4; return [`${k}_jalan${i}`, i % 2 * .03, 0]; } if (!diRumah(p)) return diam;
  if (SAY && ORANG[SAY.lines[SAY.i][0]] === k) { const m = SAY.lines[SAY.i][2] || 0; return k === 'wening' ? satu(m === 2 ? 10 : 6) : k === 'ranu' && m ? diam : satu(3); }
  if (k === 'wening') { if (SENJA.giring || SERBU) return satu(9); if (f.senjausai) return c < 4 ? satu(10) : diam; return c < 5 ? satu(5) : c > 11 ? satu(8, Math.sin(t * 5) * .02) : diam; }
  if (k === 'damar') return !f.lampu3 || f.jarum ? c < 4 && f.senjausai ? satu(1) : diam : satu(2); if (k === 'rumi') return f.banyu1 && !f.bandul ? satu(2) : c < 4 && !f.senjausai ? satu(1) : diam;
  if (k === 'ranu') { if (f.gerigi) { if (vr() < .02) burst(p.x + .5, 2, p.z + .1, 1, '#ffe29a', .7, { g: -.9, l: 1.4 }); return satu(1, Math.sin(t * 2.2) * .035); } return f.ranu1 ? satu(2) : diam; } return f.senjausai ? c < 7 ? satu(1, Math.sin(t * 6) * .02) : diam : satu(2);
}
const SEJUK_ = new D3.Color('#7d9be6'), WAJAR_ = new D3.Color('#c9d2dc');
function ronaSenja(p) { if (WARGAS[p.k].lukis) { p.fig.m.color.copy(WAJAR_); if (beku_(p)) p.fig.glow(.16, '#bfe4ff'); return; } p.fig.m.color.copy(beku_(p) ? SEJUK_ : WAJAR_); if (beku_(p)) p.fig.glow(.1, '#9fc8ff'); }
// ---- what they say ---------------------------------------------------------------------------------------------------
const PATUNG = {
  damar: 'An old man with a lamp pole. The flame at its tip is frozen too, shaped like a small leaf. He is staring at three dark lamps.', rumi: 'A woman holds out bread towards an empty road. Snow has piled up neatly on top of it.',
  ranu: 'A young person with a violin on the shoulder, eyes closed. The bow has stopped right before the first note.', banyu: 'A young man with a big bag waves towards the town. If you look long enough, the wave seems unfinished.',
};
const upah = (n, f) => { flag(f); coins(n); gain(150 * A.wild / 9); sfx('quest'); shake = .12; H.hp = Math.min(maxHp(), H.hp + maxHp() * .3); };
const usaiBagian = (id, tambah) => { const n = bagian(); banner(BARANG[id].n, n > 2 ? 'All three parts. Return to Wening' : `${n} of 3 clock parts${tambah ? '. ' + tambah : ''}`); save(); };
function bicaraWening() {
  const f = state.f; if (!f.senja1) return talk([[WENING_, 'Four hundred and eleven. Four hundred and twelve. Please don\'t make a sound yet. ...Oh, I lost count.', 0], [WENING_, 'Was it you who lit the beacons? I am Wening. Clock keeper. The only one who can still move in this town, so forgive me if I talk too much.', 2], [HERO_, 'All these people... are they alive?'], [WENING_, 'They are fine. They are just at a quarter to six. They have been there for a very long time.', 1], [WENING_, 'This clock must be wound every evening. One evening I was late. Only one evening.', 3], [WENING_, 'The bell will still ring for a little while, and as long as it does, the town warms up. But the clock can\'t hold it. I lent out three of its parts for the harvest dance.', 0], [WENING_, 'The long hand to Damar, for polishing. The pendulum to Rumi. The small cogwheel to Ranu, who knows why. All three froze while holding them.', 2], [HERO_, 'So ring the bell, then ask.'], [WENING_, 'Exactly. And quickly. They don\'t know they ever stopped.', 1]], () => { flag('senja1'); banner('Ring the west bell', 'The town thaws for as long as the bell still echoes'); });
  if (f.musimusai) return talk([[[WENING_, 'Tala came by with a leaf. For the clock, she said. I put it on the six, so the evening knows its place.', 3]], [[WENING_, 'The bird flew right over the clock tower. I wound the clock and cried. Still on time.', 2]], [[WENING_, 'Do you hear? That is the sound of gutters. A thousand days of snow, coming down one by one.', 0]]][(state.wening = (state.wening || 0) + 1) % 3]);
  if (f.senjausai) return talk([[[WENING_, 'Yesterday I wound this clock on time. Today too. Tomorrow I will be a little nervous, then wind it again.', 2]], [[WENING_, 'Tala is at the top of the Tower of Seasons. If you meet her, don\'t scold her. Just tell her it is night down here, and that it is all right.', 3]], [[WENING_, 'The first night in such a long time! Everyone complains about being sleepy. It is wonderful.', 2]]][(state.wening = (state.wening || 0) + 1) % 3]);
  const n = bagian(); if (n < 3) return talk([[WENING_, n ? `${n} of three. I don't dare to hope, so I just count.` : 'There are three small bells: one in the west, two across the canal. The bridge is broken, but you can walk on the frozen canal.', n ? 2 : 0], [WENING_, 'Hit the bell again if you want the town to freeze sooner. I know, it feels rude.', 0]]);
  talk(f.pasang ? [[WENING_, 'The parts are back in place. Shall we try once more?', 0]] : [[WENING_, 'Hand. Pendulum. Cogwheel. Oh, you cleaned them too.', 3], ['', 'Her hands are old, but not once do they hesitate. Three small clicks, and the clock takes a breath.'], [WENING_, 'One full stroke, and that evening will be over. The trouble is, every cold thing in this town will hear it too.', 1], [HERO_, 'Let them come to us.', 1], [KIRU_, 'Peep!', 2]], () => { if (!f.pasang) { bagNow([['jarumjam', 1], ['bandul', 1], ['gerigi', 1]]); flag('pasang'); sfx('chest'); } jagaJam(); });
}
function bicaraDamar() {
  const f = state.f; if (f.senjausai) return talk([[DAMAR_, ['Tonight every lamp is lit, and I am sitting. In forty years I never saw them sitting down.', 'From tomorrow the children will light them. I\'ll just stand behind them and say "a little to the left".'][(clock | 0) % 2]]]);
  if (!f.damar1) return talk([[DAMAR_, '...and that is why you must never cut a wick at a slant. Eh. Who are you? Where did the child go?'], [HERO_, 'A Guardian. Wening needs her long hand back.'], [DAMAR_, 'I polished it, it shines. But look at that. Three of my lamps are dark. Tonight is my last night lighting the town\'s lamps, and three of them are dark.', 1], [DAMAR_, 'My knees won\'t run any more. Take my fire. Light all three while the bell still rings, and the hand is yours.']], () => { flag('damar1'); sfx('fuse'); banner('Damar\'s last lamps', 'Light three lamps within one ring'); });
  if (!f.lampu3) return talk([[DAMAR_, 'East of the tower, west of the tower, and the one near the gate. The fire only lives while the town is warm.']]);
  if (!f.jarum) return talk([['', 'Damar stands there for a very long time, looking at the three of them.'], [DAMAR_, 'You know, people think this work is about fire. It isn\'t. It is about going home. People must be able to see the way home.', 1], [DAMAR_, 'I thought I would be sad tonight. I am not. It is time someone else learned to fall off that ladder.'], [DAMAR_, 'Here is the hand. Tell Wening I cleaned its minutes. Every one of them.']], () => { give('jarumjam'); upah(260, 'jarum'); usaiBagian('jarumjam'); });
  return talk([[DAMAR_, 'It is bright enough for me now.']]);
}
function bicaraRumi() {
  const f = state.f; if (f.senjausai) return talk([[RUMI_, 'He still leaves tomorrow morning. But now he leaves with a full belly, and I waved first.']]);
  if (!f.rumi1) return talk([[RUMI_, 'Warm bread! Two coins, or one coin if you look hungry. You look very hungry.'], [HERO_, 'Wening is asking for her clock pendulum.'], [RUMI_, 'Pendulum? Oh. I\'ve been hugging it all this time. I do hug things when I am angry.', 1], [RUMI_, 'My son, Banyu, leaves to see the world tonight. We had a fight. I said, go on then, go. And then he really went.', 1], [RUMI_, 'He\'ll be at the west gate, pretending to tie his shoelaces. Please take him this bread. While it is still warm.']], () => { flag('rumi1'); give('rotibanyu'); sfx('pick'); banner('Bread for Banyu', 'Take it to the west gate, across the canal'); });
  if (!f.banyu1) return talk([[RUMI_, 'The west gate. His bag is so big, you can\'t miss it.']]);
  if (!f.bandul) return talk([[HERO_, 'From Banyu. He says the bread needs more salt.'], ['', 'Rumi looks at the bite mark. Her shoulders begin to shake, and only after a while can you tell that she is laughing.', 0], [RUMI_, 'When he was little and too shy to say he loved me, he always said: Mum, the bread needs more salt. And then asked for more.', 1], [RUMI_, 'Then he will be all right. So will I. Here is the pendulum. I need my hands free now, for waving.', 1]], () => { bagNow([['suratbanyu', 1]]); give('bandul'); upah(260, 'bandul'); usaiBagian('bandul'); });
  return talk([[RUMI_, 'If you pass the west gate again, tell him to keep his scarf on. No, don\'t. Let him be a little cold, and think of his mother.']]);
}
function bicaraBanyu() {
  const f = state.f; if (f.senjausai) return talk([[BANYU_, 'I leave tomorrow morning. South, to see the sea. Mum says the sea is just soup someone forgot on the stove.']]);
  if (f.rumi1 && !f.banyu1) return talk([[BANYU_, 'I\'m not waiting for anyone. I\'m just tying my shoelaces.'], [HERO_, 'From your mother.'], ['', 'Banyu holds the bread with both hands. He takes one bite, then chews for a very long time.'], [BANYU_, 'Tell Mum the bread needs more salt.', 1], [HERO_, 'Is that all?'], [BANYU_, 'Mum will understand. Take the rest, so she can see I ate it.']], () => { bagNow([['rotibanyu', 1]]); give('suratbanyu'); flag('banyu1'); sfx('quest'); banner('Needs more salt', 'Go back to Rumi across the canal'); });
  return talk([[BANYU_, f.banyu1 ? 'If she cries, tell her I did too. Eh, don\'t. Just say I had something in my eye.' : 'I leave to see the world tonight. I\'m just standing here for a bit. Maybe someone wants to say take care.', 1]]);
}
function bicaraRanu() {
  const f = state.f; if (f.senjausai) return talk([[RANU_, 'Last night I played four songs. I got the third one all wrong, and they danced anyway!']]);
  if (!f.ranu1) return talk([[RANU_, 'Wait, wait, not ready. I\'ll play on the count of three. One. Two. Two and a half.', 1], [HERO_, 'Wening is looking for a small cogwheel.'], [RANU_, 'This? If you turn it near your ear, it matches my second string. I use it for tuning. Really, I use it so I don\'t have to start.'], [RANU_, 'I have never played in front of people. And now something is standing behind the stage. Something big. It has been listening the whole time.', 1], ['', 'The snow beside the stage gets up. Then it keeps getting up.']], () => { flag('ranu1'); shake = .5; sfx('roar'); penjagaTua(); banner('Old Guard', 'Its skin can only be hurt while the town is warm'); });
  if (!f.tuakalah) return talk([[RANU_, 'It\'s still there! As long as it\'s cold, nothing gets through to it!', 1]]);
  if (!f.gerigi) return talk([[RANU_, 'You stood in front of that thing and didn\'t run.', 1], [HERO_, 'I was scared too. I just started first.'], ['', 'Ranu gives a short laugh, puts the cogwheel in your hand, and lifts the violin before there is time to think.'], ['', 'The first note is off. The second one is not.'], [RANU_, 'Take the cogwheel. I\'ve started now, so I don\'t need an excuse any more.']], () => { give('gerigi'); upah(260, 'gerigi'); usaiBagian('gerigi'); });
  return talk([[RANU_, 'Don\'t ask me now, or I\'ll remember that I\'m nervous.', 1]]);
}
// in passing (sapaan.js): only what fits the hour they are in
Object.assign(SALAM, {
  wening: f => !f.senja1 ? [] : f.senjausai ? [[WENING_, 'Listen, the clock is ticking again.']] : [[WENING_, 'You are right on time.']],
  rumi: f => !f.rumi1 ? [] : [[RUMI_, 'The bread is still warm!'], [RUMI_, 'Eat first, then go.']], damar: f => !f.damar1 ? [] : [[DAMAR_, 'Good evening, Guardian.'], ...f.lampu3 || f.senjausai ? [[DAMAR_, 'The lamps are bright tonight.']] : []],
  ranu: f => !f.gerigi ? [] : [[RANU_, 'Want to hear a song?'], [RANU_, 'Oh, were you watching?']], banyu: f => !f.banyu1 ? [] : [[BANYU_, 'Look, it all fits in my bag!'], [BANYU_, 'Is the sea very far?']],
});
const BICARA_ = { wening: bicaraWening, damar: bicaraDamar, rumi: bicaraRumi, banyu: bicaraBanyu, ranu: bicaraRanu };
function loncengPertama() { talk([['', 'The sound spreads like warm water. Wherever it passes the snow vanishes, and windows light up.'], [DAMAR_, '...so what matters is the wick, not the flame. If it is slanted...'], [HERO_, 'They just finished their sentence.'], [KIRU_, 'Peep?', 1]], () => banner('The town thaws', 'But the canal thaws too. Watch the little clock above your head')); }
// ---- three lamps in one breath of the bell -------------------------------------------------------------------------------
SENJA.nyala = [0, 0, 0]; const lampuNyala = i => !!(state.f.senjausai || state.f.lampu3 || SENJA.nyala[i]);
function sulutLampu(i) {
  const [x, z] = LANDS.senja.lampu[i]; if (!cairDi(x, z)) return talk([['', 'The lamp\'s glass is covered in ice, and its wick is frozen. It must be lit while the town is warm.']]); laku('lentera', x); SENJA.nyala[i] = 1; sfx('fuse'); lamp(x, 2.4, z + .6, '#ffb450', 24, 8, .9); burst(x, 2.4, z + .2, 40, '#ffc060', 3, { g: -1 }); const n = SENJA.nyala.filter(Boolean).length; say(x, 3.6, z, `Lamp ${n} of 3`, '#ffd98a', 1);
  if (n < 3) { const T = [['pencuri', 'landak'], ['pencuri', 'penggali']][n - 1], j = [0, 1, 2].filter(q => !SENJA.nyala[q]).sort((a, b) => Math.abs(LANDS.senja.lampu[a][0] - H.x) - Math.abs(LANDS.senja.lampu[b][0] - H.x))[0], [a, b] = LANDS.senja.lampu[j]; for (const k of T) putFoe(k, a, b + 1, A.wild * tune.lampu_kuat); return; }
  flag('lampu3'); flash(.4); shake = .2; sfx('evolve'); later(.8, () => banner('Three lamps burning', 'Talk to Damar')); save();
}
// ---- the old guard by the stage -----------------------------------------------------------------------------------------------
function penjagaTua() { const q = putFoe('bekuan', 18, 9.4, A.wild * 1.04, { penjaga: 1 }); q.max = Math.round(q.max * tune.penjagatua_hp); q.hp = Math.round(q.max * (state.tuaLuka || 1)); /* his wounds stay when the hero falls */ q.fig.big = 1.42; q.cair = 0; ringAt(q.x, q.z, 5, 1, PUTIH).soft = 1; }
// ---- the last defence, while the evening swings to and fro --------------------------------------------------------------------
function jagaJam() { const [x, z] = LANDS.senja.menara; SENJA.on = 0; SENJA.giring = 1; SENJA.t = 1; sfx('heavy'); serbu('Guard the clock tower', x, z + 8, [['landak', 'penggali', 'pencuri'], ['bekuan', 'landak', 'penggali'], ['bekuan', 'bekuan', 'pencuri', 'landak']], A.wild * tune.jam_kuat, usaiSenja); }
function usaiSenja() {
  PACE = 9; SENJA.giring = 0; SENJA.beres = 1; H.hp = maxHp(); for (const q of FOES) if (!q.dead) { q.fig.hide(); q.fig.busy = 0; q.gone = 1; } FOES = FOES.filter(q => !q.gone);
  later(1, () => momenDentang(() => { SENJA.r = Math.max(SENJA.r, .2); flag('senjausai'); SENJA.on = 0; gather_(); state.jp++; coins(520); gain(320 * A.wild / 9); state.rest = ['senja', -8.6, 5]; save(); menangkan(); later(1.4, () => showEnd(8)); }));
}
// ---- the next step, what can be used here, what begins by being somewhere -----------------------------------------------------------
let tujuS = ''; const sisiL = z => z + (z > 5 ? -1 : 1.1); // the side of a bell where one stands
function arahS(k, teks, x, z, cair, lewat = '') { // the way there: a bell first when they sleep, the cold first when water lies between
  const S = (a, b) => ({ at: 'senja', x: a, z: b }), L = LANDS.senja.lonceng, barat = H.x < 5, di = x < 5, dekat = (w, a) => L.map((q, i) => [q, i]).filter(q => (q[1] === 0) === w).sort((p, q) => Math.abs(p[0][0] - a) - Math.abs(q[0][0] - a))[0][0]; if (state.area !== 'senja') return [teks, S(x, z)];
  if (barat !== di && !state.f.senjausai) { if (SENJA.on) { const q = dekat(barat, H.x); return ['Muffle the bell so you can cross the canal', S(q[0], sisiL(q[1]))]; } return [teks, S(x, z)]; } if (cair && !SENJA.on && !cairDi(x, z)) { const q = dekat(di, x); return [lewat || 'Ring the nearest bell, then ' + teks[0].toLowerCase() + teks.slice(1), S(q[0], sisiL(q[1]))]; } return [teks, S(x, z)];
}
function goalSenja() {
  const f = state.f, W = k => WARGAS[k].at(), n = `(${bagian()}/3 parts)`; if (f.senjausai) return goalMenara(); if (!f.senja0) return ['Enter Dusk Town through the gate at the east end of the valley', { at: 'senja', x: -27, z: 5 }]; if (!f.senja1) return ['Meet the only person who moves', { at: 'senja', x: -7, z: 2.4 }]; const [bx, bz] = LANDS.senja.lonceng[0]; if (!f.lonceng1) return ['Ring the west bell', { at: 'senja', x: bx, z: sisiL(bz) }];
  if (SERBU || SENJA.giring || SENJA.beres) return null; if (bagian() > 2) return arahS('w', f.pasang ? 'Guard the clock tower with Wening' : 'Bring the three parts to Wening', -7, 2.4, 0); const T = [];
  if (!f.jarum) { if (!f.damar1) T.push(['d', 'Talk to Damar', ...W('damar'), 1]); else if (f.lampu3) T.push(['d', 'Take the long hand from Damar', ...W('damar'), 1]); else { const i = [0, 1, 2].filter(i => !SENJA.nyala[i]).sort((a, b) => Math.abs(LANDS.senja.lampu[a][0] - H.x) - Math.abs(LANDS.senja.lampu[b][0] - H.x))[0] ?? 0, q = LANDS.senja.lampu[i]; T.push(['d', `Light three lamps within one ring (${SENJA.nyala.filter(Boolean).length}/3 lamps)`, q[0], q[1] - .4, 1]); } }
  if (!f.bandul) T.push(!f.rumi1 ? ['r', 'Talk to Rumi, the baker', ...W('rumi'), 1] : !f.banyu1 ? ['r', 'Take the bread to Banyu at the west gate', ...W('banyu'), 1] : ['r', 'Return to Rumi', ...W('rumi'), 1]);
  if (!f.gerigi) { const q = FOES.find(q => q.penjaga && !q.dead); T.push(!f.ranu1 ? ['g', 'Talk to Ranu on the stage', ...W('ranu'), 1] : !f.tuakalah ? ['g', 'Defeat the Old Guard while the town is warm', q ? q.x : 18, q ? q.z : 9.4, 1] : ['g', 'Take the cogwheel from Ranu', ...W('ranu'), 1]); }
  const jauh = q => Math.hypot(q[2] - H.x, q[3] - H.z) + ((q[2] < 5) !== (H.x < 5) ? 9 : 0) - (q[0] === tujuS ? 7 : 0) - (q[0] === 'g' && f.ranu1 && !f.tuakalah && H.x > 9 ? 30 : 0); T.sort((a, b) => jauh(a) - jauh(b)); tujuS = T[0][0]; const [t, q] = arahS(...T[0]); return [/\(/.test(t) ? t : `${t} ${n}`, q];
}
function spotsSenja(o) {
  const f = state.f; if (state.area === 'lembah' && f.lembahusai && !SERBU) o.push([27.4, 5, 2, 'Enter', keKota]); if (state.area !== 'senja') return; o.push([FIRE.senja[0], FIRE.senja[1] - 1.2, 1.9, 'Rest', rest]); if (SERBU || SENJA.giring || SENJA.beres && !f.senjausai) return; if (!f.senjausai && f.senja1) A.lonceng.forEach(([x, z], i) => (SENJA.on ? SENJA.lalu < 2.5 : SENJA.r > 0) || o.push([x, sisiL(z), 1.8, SENJA.on ? 'Muffle' : 'Ring', () => bunyikan(i)]));
  if (f.damar1 && !f.lampu3) A.lampu.forEach(([x, z], i) => { if (!SENJA.nyala[i]) o.push([x, z + (z > 5 ? -.7 : .8), 1.6, 'Light it', () => sulutLampu(i)]); }); if (!cairDi(26.8, -1.9)) o.push([26.8, -.9, 1.6, 'Look', () => talk([['', 'The gate of this yard is blocked by ice as thick as an arm. There is a chest inside. Perhaps it opens while the town is warm.']])]); if (!f.senjausai) o.push([27.4, 5, 1.4, 'Look', () => talk([['', 'The east gate. Locked, and the road is lost in snow.']])]);
}
function titikWarga(o, p) { if (SENJA.giring || SENJA.beres && !state.f.senjausai) return; const w = WARGAS[p.k]; o.push([p.x, p.z + .55, 1.8, beku_(p) ? 'Look' : 'Talk', beku_(p) ? () => talk([['', PATUNG[p.k]]]) : BICARA_[p.k]]); return w; }
function langkahSenja() {
  const f = state.f; if (!f.senja0) { flag('senja0'); momenKota(() => banner('Dusk Town', 'Look for the voice that is counting on the clock tower square')); return 1; }
  if (f.ranu1 && !f.tuakalah) { const q = FOES.find(q => q.penjaga); if (!q && H.x > 12 && !state.fight) { penjagaTua(); return 1; } if (q && q.hp <= 0) { flag('tuakalah'); shake = .5; sfx('es_pecah'); coins(140); later(1, () => banner('The Old Guard has fallen', 'Talk to Ranu while the town is warm')); save(); return 1; } }
  return 0;
}
const BAB3_ = ['senja0', 'senja1', 'jarum', 'bandul', 'gerigi', 'senjausai']; STORY2.push(['senja0', 'Entered a town that stopped one evening'], ['senja1', 'Wening is still counting'], ['jarum', 'Damar\'s last lamps, and the long hand'], ['bandul', 'Bread that needs more salt, and the clock pendulum'], ['gerigi', 'Ranu plays the first note, and the small cogwheel'], ['senjausai', 'Fourteen minutes to six']); BAB3_.unshift('sarung', 'lembah0', 'suar0', 'suar1', 'suar2', 'lembahusai');
TITIK.lembah = [LANDS.lembah.exits[0], { to: 'loronggerbang', titik: { x: 27.2, z: 5 }, when: () => state.f.lembahusai }];
