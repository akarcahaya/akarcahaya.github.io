// PROTOTYPE - NOT FOR PRODUCTION
// The first page is the game itself: a quiet noon in Padang Akar with everybody at home. It plays on a journey of its own that is
// never kept; the player's own journey is read again when the button is pressed.
'use strict';
const sampul = (() => {
  const SIAPA = { bram: [-5.3, 7, 1], nira: [3.3, 7.9, -1], sura: [-6.2, 10.9, 1], petani: [-1.9, 8.6, 1], anak: [.8, 9.7, 1], penenun: [4.9, 8.5, -1], kakek: [-4.1, 9, 1], tala: [1.9, 9.9, -1] }; // who stands where, and looks which way
  let hidup = 0;
  function atur() { // everybody in place, in front of the houses, nobody behind another
    for (const p of PEOPLE) { const s = SIAPA[p.k]; if (!s) continue; p.x = p.tx = s[0]; p.z = p.tz = s[1]; p.right = s[2]; p.wait = 1e9; }
    for (const f of FOES) f.x = f.hx = 999; H.x = -2.9; H.z = 11.5; H.right = 1; H.back = H.vx = H.vz = 0; PET.x = -1.1; PET.z = 11.3; PET.right = -1; PET.vx = PET.vz = PET.ph = 0;
  }
  const bingkai = t => { const w = CAM.aspect, s = kameraFilm.J || 1, l = Math.max(0, Math.min(1, (w - 1.5) / .7)); if (w < 1) return [1.6 + Math.sin(t / 7) * .22, 2.6, 7.2, 1.62 / s]; return [2.9 + .6 * l + Math.sin(t / 7) * .22, 2.5 - .3 * l, 7.4, (1.34 - .08 * l) / s]; }; // the village on the left, the Old Tree in the middle, room for the title on the right
  function pasang(lama) { // after the world of the player's journey is built, so that one is ready too
    const s = { area: 'padang', fight: 0, bossOn: 0, es: 0, hp: 0, dmg: 0, seen: {}, rest: null, f: {} }; for (const n of ['tb', 'tk', 'oto', 'sr', 'aj']) if (lama && lama[n] !== undefined) s[n] = lama[n];
    for (const n of ['met', 'kiru', 'told', 'fused', 'bram', 'tungku', 'last', 'usai', 'half1', 'sura', 'lentera', 'musimusai', 'babtiga']) s.f[n] = 1;
    fresh(s); state.u = 2; state.gear.zirah = 'zpenjaga'; enter('padang', -2.9, 11.5); BAN = null; SAY = null; hidup = 1; atur(); KAM.k = KAM.to = 1; langkah(0); Object.assign(KAM, KAM.a);
  }
  function langkah(t) { if (hidup && scene === 'title') { H.still = clock; /* he stands guard and does not sit down */ const [x, y, z, d] = bingkai(t); kameraKe(x, y, z, d, 3); KAM.to = 1; } }
  const tampak = b => document.body.classList.toggle('hidup', !!(b && hidup)); // the live village takes the place of its still picture
  const lepas = () => { hidup = 0; tampak(0); KAM.k = KAM.to = 0; };
  return { pasang, langkah, tampak, lepas, get on() { return hidup; } };
})();
