// PROTOTYPE - NOT FOR PRODUCTION
// Those who live here speak first when he comes near: a few words over the head and in the ear, no talk to tap away.
'use strict';
const senyap = f => f.malam && !f.last; // the night before the last fight: nobody jokes
// who: what they may say now, each [name, words]. The people of the later chapters are added by bengkel.js, wening.js and musimakhir.js
const SALAM = {
  petani: f => [['Petani', 'Hati-hati di jalan, ya.'], ...senyap(f) ? [] : [['Petani', 'Eh, Paladin, mampir dulu!'], ['Petani', 'Wah, gagah betul zirahmu.']]],
  penenun: f => [['Penenun', 'Sudah makan belum, Nak?'], ...senyap(f) ? [] : [['Penenun', 'Sini, Nak, duduk dulu.'], ['Penenun', 'Aduh, jubahmu kotor lagi.']]],
  anak: f => [['Anak', 'Tunggu aku!'], ...senyap(f) ? [] : [['Anak', 'Wah, zirahnya besar sekali!']], ...senyap(f) || !f.kiru ? [] : [['Anak', 'Kiru, ayo main!']]],
  kakek: f => [['Kakek', 'Pelan-pelan saja, Nak.'], ...senyap(f) ? [] : [['Kakek', 'Oh, kau rupanya.']]],
  bram: f => f.bram ? [[BRAM_, 'Hmm, kau masih utuh.'], ...senyap(f) ? [] : [[BRAM_, 'Zirahmu berderit, kemari sebentar.']]] : [[BRAM_, 'Hei, di sini!'], [BRAM_, 'Tolong, siapa saja!']],
  nira: f => !f.nira ? [] : [[NIRA_, 'Kau kelihatan lelah.'], ...senyap(f) ? [] : [[NIRA_, 'Awas, jangan injak daunku.']]],
  sura: f => !f.sura ? [[SURA_, 'Hei, sebelah sini!']] : senyap(f) ? [] : [[SURA_, 'Langkahmu berisik sekali.'], [SURA_, 'Anginnya bagus untuk berburu.']],
  laras: f => !f.laras2 ? [] : [[LARAS_, 'Kau datang juga.'], [LARAS_, 'Tetap waspada.']],
};
const salam = (() => {
  const tadi = {}, kata = {}, dekat = new Set(); let semua = -99, area = ''; // when each spoke last, what they said, who is beside him now
  const jauh = p => p.k === 'bram' && !state.f.bram || p.k === 'sura' && !state.f.sura ? tune.sapa_tolong : tune.sapa_dekat; // whoever is trapped calls from afar
  const ramai = () => scene !== 'play' || FILM || SERBU || JAMUAN || UJI || state.fight > 0 || state.bossOn || FOES.some(f => !f.dead && f.on);
  function step() {
    if (area !== state.area) { area = state.area; dekat.clear(); semua = Math.max(semua, clock - tune.sapa_sela + 1.5); }
    for (const [d, p] of PEOPLE.map(p => [Math.hypot(p.x - H.x, p.z - H.z), p]).sort((a, b) => a[0] - b[0])) { // the nearest first
      const r = jauh(p); if (d > r + 1.2) dekat.delete(p.k); if (d > r || dekat.has(p.k) || !SALAM[p.k] || beku_(p) || p.pose || p.tutur) continue;
      if (ramai()) { if (scene !== 'play') dekat.add(p.k); continue; } if (clock - semua < tune.sapa_sela || clock - (tadi[p.k] ?? -999) < tune.sapa_lagi) continue;
      const L = SALAM[p.k](state.f); if (!L.length) continue; const i = kata[p.k] = kata[p.k] === undefined ? (vr() * L.length | 0) : (kata[p.k] + 1) % L.length, [w, t] = L[i % L.length];
      dekat.add(p.k); tadi[p.k] = semua = clock; NUM.push({ x: p.x, y: 0, z: p.z, s: t, c: '#fff3d6', b: 0, t: 0, l: Math.max(1.8, t.length * .075), p }); lisan.sapa(w, t, p); return;
    }
  }
  return { step, get tadi() { return tadi; } };
})();
