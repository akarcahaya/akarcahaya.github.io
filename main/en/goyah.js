// PROTOTYPE - NOT FOR PRODUCTION
// Balance: pressure, a parry or a roll at the last moment fill a yellow bar under the big ones; once it is full they stagger
// and stand open. And the hands: a button pressed a moment too early is kept, and a finished cut gives way to shield or feet.
'use strict';
const punyaTahan = f => KIND[f.k].boss ? f.k !== 'tua' : !!f.elite || !!KIND[f.k].big && !BAYANG[f.k], tahanMaks = f => (KIND[f.k].boss ? tune.tahan_bos : f.elite ? tune.tahan_elite : tune.tahan_besar) * (1 + tune.tahan_kebal * (f.pecah || 0));
function guncang(f, n) { // n: how hard it shakes him
  if (!punyaTahan(f) || f.goyah || f.mauGoyah || f.hp <= 0 || f.in > 0 || f.uji) return; f.tahan = (f.tahan || 0) + n; f.tahanT = tune.tahan_sabar; if (f.tahan >= tahanMaks(f)) f.mauGoyah = 1;
}
const guncangPukul = (f, n, who) => guncang(f, (who === 1 ? .3 : who > 1 ? .12 : 1) * tune.tahan_pukul * Math.min(3, n / power())); // the same share of balance as of blood, less for Kiru and for fire
function limbung(f) { f.act = 'daze'; f.dz = punyaTahan(f) && KIND[f.k].boss ? tune.boss_limbung : 1.3; f.t = f.y = 0; guncang(f, tune.tahan_tepat); } // his blow was turned aside
function rubuh(f) {
  const h = KIND[f.k].h * (f.elite ? 1.5 : 1); f.mauGoyah = f.tahan = 0; f.pecah = (f.pecah || 0) + 1; f.goyah = 1; f.act = 'daze'; f.dz = tune.goyah_lama * (KIND[f.k].boss ? 1 : .8); f.t = f.y = f.two = f.mud = 0; f.wait = .6; if (f.ring) f.ring.dead = 1;
  if (KIND[f.k].boss) for (const r of RING) if (r.boom) r.dead = 1; // what he was about to do comes to nothing
  sfx('crit', f); sfx('slam'); stop = Math.max(stop, .13); shake = Math.max(shake, .3); say(f.x, h, f.z, 'Staggered!', '#ffe27a', 1); ringAt(f.x, f.z, 2.6, .4, '#ffe27a').soft = 1; burst(f.x, h * .55, f.z + .2, 46, '#ffe27a', 5, { l: .8 }); lamp(f.x, h * .5, f.z + .6, '#ffd46a', 30, 8, .4); H.g = Math.min(tune.guard_max, H.g + tune.goyah_sp); H.lelah = 0;
}
function tahanStep(dt) {
  for (const f of FOES) { if (!f.tahan && !f.mauGoyah && !f.goyah) continue; if (f.dead || f.hp <= 0 || !f.on) { f.tahan = f.mauGoyah = f.goyah = 0; continue; } if (f.goyah && f.act !== 'daze') f.goyah = 0;
    if (f.mauGoyah) { if ((!f.act || f.act === 'warn' || f.act === 'daze' || f.act === 'hinggap' || f.act === 'go' && f.t > .3) && !(f.k === 'musim' && f.mv === 9 && f.act)) rubuh(f); } else if (f.tahanT > 0) f.tahanT -= dt; else if (f.tahan > 0) f.tahan = Math.max(0, f.tahan - tune.tahan_turun * dt); }
}
// ---- a roll at the last moment ------------------------------------------------------------------------------------------
function elakTepat(f) {
  if (H.act !== 'dodge' || H.t > tune.elak_waktu || H.elak || UJI || scene !== 'play') return; H.elak = 1; H.g = Math.min(tune.guard_max, H.g + tune.elak_sp); H.lelah = 0; H.wait = Math.min(H.wait, .18); sfx('perfect'); stop = Math.max(stop, .07); say(H.x, 2.6, H.z, 'Dodge!', '#9df2ff', 1); burst(H.x, .9, H.z, 18, '#bff6ff', 3.4, { g: 1 }); if (f) guncang(f, tune.tahan_elak); lepasUmpan();
}
// ---- hands that listen ---------------------------------------------------------------------------------------------------
const antre = (a, i = 0) => { H.antre = { a, i, t: tune.antre }; }; // too early: kept for a moment
function antreStep(dt) {
  const j = !ksatria() && !!(KEY.l || KEY.tangkis); if (j && !H.tekanP) H.mauJaga = tune.antre; H.tekanP = j; if (H.mauJaga > 0) { H.mauJaga -= dt; if (H.act === 'strike' && H.did && H.t / swing() > HIT[H.co] + .09) { H.act = null; H.next = H.mauJaga = 0; } }
  const q = H.antre; if (!q) return; if ((q.t -= dt) <= 0 || scene !== 'play') { H.antre = null; return; }
  if (H.act === 'hurt' || H.air || H.act === 'plunge' || H.act === 'down' || (q.a === 'dodge' ? H.wait > 0 : H.act && !(H.act === 'strike' && H.did))) return; H.antre = null; begin(q.a, q.i);
}
// ---- on the screen ---------------------------------------------------------------------------------------------------------
function tahanHud(f, x, y, w, h) { // drawn right under the bar of blood
  if (!punyaTahan(f)) return; const v = f.goyah ? Math.max(0, 1 - f.t / f.dz) : Math.min(1, (f.tahan || 0) / tahanMaks(f)), hot = f.goyah || v > .75; hx.fillStyle = '#160f0acc'; hx.fillRect(x - 1.5, y - 1.5, w + 3, h + 3); hx.fillStyle = '#5a4a2a'; hx.fillRect(x, y, w, h); hx.fillStyle = f.goyah ? '#fff3c4' : hot && Math.sin(clock * 16) > 0 ? '#fff0a8' : '#ffc93a'; hx.fillRect(x, y, w * v, h);
}
