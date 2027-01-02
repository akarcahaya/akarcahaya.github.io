// PROTOTYPE - NOT FOR PRODUCTION
// Keeping the journey: on this device, in the player's own private corner of the page's database when there is one,
// and as a code that can be copied. Three journeys have a place each; the one being played keeps itself. Every few calm seconds the game also notes where the Paladin stands.
'use strict';
const SAVE = 'akar-cahaya-1', LAMA = SAVE + '-lama', COBA = SAVE + '-coba'; // the main journey, its spare, and the chapter chosen last
const SLOT_ = 3, kunciSlot = n => n > 1 ? SAVE + '-s' + n : SAVE; // the first place is where every journey was kept before there were three
const simpan = (() => {
  let siap = 0, lokal = 1, st = 'cari', slot = 1, dipilih = 0, refs = {}, lama = null, awans = {}, antre = {}, refC = null, awanC = null, panas = null, dasar = 0, temu = null, cadangan = null;
  let kotor = 0, sibuk = 0, kali = 0, terakhir = 0, isi = '', sejak = 0, catat = 0, kuat = 0, note = '', slotNote = 0, yakin = '', kode = '', beri = 0;
  // Only plain values come in from outside: numbers, short words without markup, lists and objects of them
  const bersih = (v, d = 0) => { if (v === null || typeof v === 'boolean' || typeof v === 'number') return v; if (d > 8) return null; if (typeof v === 'string') return /^[^<>&"'`]{0,80}$/.test(v) ? v : ''; if (Array.isArray(v)) return v.slice(0, 4000).map(q => bersih(q, d + 1)); const o = {}; for (const k of Object.keys(v)) if (/^[\w-]{1,40}$/.test(k) && k !== '__proto__') o[k] = bersih(v[k], d + 1); return o; };
  const sah = s => s && typeof s === 'object' && s.f && typeof s.f === 'object' && LANDS[s.area] ? { hp: 0, dmg: 0, ...bersih(s) } : null, baca = t => { try { return sah(JSON.parse(t)); } catch (e) { return null; } };
  const at = s => (s && s.sim && s.sim.at) || 0, id = s => (s && s.sim && s.sim.id) || '', berarti = s => !!s && ((s.lv || 1) > 1 || !!(s.f && s.f.kiru));
  const app = window.aplikasi, taruh = (k, t) => { if (app) app.simpan(k, t); localStorage.setItem(k, t); }; // the app keeps every journey a second time, in a file of its own
  const ambil = k => { let a = null; try { a = baca(localStorage.getItem(k)); } catch (e) { lokal = 0; } return app ? baru([a, baca(app.baca(k))]) : a; };
  const usiaKe = s => { const m = (Date.now() - at(s)) / 60000; return !at(s) ? 'time not recorded' : m < 1.5 ? 'just now' : m < 60 ? `${Math.round(m)} minutes ago` : m < 1440 ? `${Math.round(m / 60)} hours ago` : `${Math.round(m / 1440)} days ago`; };
  const sebut = s => `Level ${s.lv | 0 || 1}, ${LANDS[s.area].name}`;
  // The newest journey known so far
  const baru = L => L.reduce((b, s) => s && (!b || at(s) > at(b)) ? s : b, null), isiSlot = n => n in antre ? antre[n] : baru([ambil(kunciSlot(n)), awans[n]]), utama = () => baru([isiSlot(slot), panas && !panas.coba && (panas.sim && panas.sim.slot || 1) === slot ? panas : null]), percobaan = () => baru([ambil(COBA), awanC, panas && panas.coba ? panas : null]), best = () => baru([utama(), percobaan()]);
  function tulis() { // everything that counts goes through here
    if (!siap || KILAS) return; const kini = state.sim && state.sim.id || Date.now().toString(36); state.babn = bab.catat(state); state.sim = { id: kini, at: 0, slot }; const t = JSON.stringify(state); if (t !== isi) { isi = t; kotor = 1; } state.sim.at = Date.now();
    try { if (state.coba) { taruh(COBA, JSON.stringify(state)); lokal = 1; return; } if (tulis.id !== kini) { const old = ambil(kunciSlot(slot)); if (berarti(old) && id(old) !== kini) { taruh(LAMA, JSON.stringify(old)); cadangan = old; } tulis.id = kini; } taruh(kunciSlot(slot), JSON.stringify(state)); delete antre[slot]; lokal = 1; } catch (e) { lokal = 0; }
  }
  // ---- three places: which one is being played, and what the others hold
  const ingat = n => { slot = n; dipilih = 1; try { localStorage.setItem(SAVE + '-slot', n); } catch (e) { /* the newest one is found again */ } };
  function cari() { // the place played last; without one that holds something, the newest
    if (siap) return; let n = 0; if (!dipilih) { try { n = localStorage.getItem(SAVE + '-slot') | 0; } catch (e) { n = 0; } dipilih = n > 0 ? 1 : 0; } else n = slot; if (n < 1 || n > SLOT_ || !isiSlot(n)) { n = n > 0 && n <= SLOT_ ? n : 1; let b = isiSlot(n); for (let i = 1; i <= SLOT_; i++) { const s = isiSlot(i); if (s && (!b || at(s) > at(b))) { b = s; n = i; } } } slot = n;
  }
  function titip(n, s) { // a journey is put into a place that is not being played, or taken out of it
    const old = isiSlot(n); if (berarti(old)) { cadangan = old; try { taruh(LAMA, JSON.stringify(old)); } catch (e) { lokal = 0; } } antre[n] = s; try { if (s) taruh(kunciSlot(n), JSON.stringify(s)); else { if (app) app.simpan(kunciSlot(n), ''); localStorage.removeItem(kunciSlot(n)); } } catch (e) { lokal = 0; } antar(); return berarti(old);
  }
  let mengantar = 0; async function antar() { // the account hears of it as soon as it can
    if (st !== 'ada' || mengantar) return; mengantar = 1; for (const k of Object.keys(antre)) { const s = antre[k]; try { if (berarti(awans[k]) && id(awans[k]) !== id(s)) await lama.set({ isi: JSON.stringify(awans[k]) }); await refs[k].set({ isi: s ? JSON.stringify(s) : '' }); if (antre[k] === s) { awans[k] = s; delete antre[k]; } } catch (e) { return setTimeout(() => { mengantar = 0; }, 20000); } } mengantar = 0;
  }
  function pindah(n) { // another place is played from now on; what stood in the old one is kept first
    if (n === slot) return; if (siap && state && !state.coba) { tulis(); const s = baca(JSON.stringify(state)); if (kotor && s) { antre[slot] = s; } kotor = 0; antar(); } ingat(n); isi = ''; tulis.id = ''; temu = null;
  }
  function salinKe(n) { // a second copy of this journey; he goes on playing the first
    tulis(); const s = JSON.parse(JSON.stringify(state)); delete s.coba; s.sim = { id: Date.now().toString(36) + n, at: Date.now(), slot: n }; titip(n, sah(s));
  }
  const kartuSlot = (d = {}) => Array.from({ length: SLOT_ }, (_, i) => { // d: what may be done here, and which answer is still waited for
    const n = i + 1, main = siap && n === slot && !(state && state.coba), s = main && state ? state : isiSlot(n), y = d.yakin, q = (k, t, u) => `<button class="go" data-smp="${k}${n}">${y === k + n ? u : t}</button>`;
    return `<div class="slt${main ? ' kini' : s ? '' : ' kosong'}"><img src="assets/foto_${s ? bab.foto(s.area) : 'padang'}.webp" alt=""><div><b>Save ${n}</b><small>${s ? `${sebut(s)}<br>${main ? 'Playing now' : usiaKe(s)}` : 'Still empty'}</small></div><div class="sb">${main ? d.judul ? q('m', 'Continue', '') : '' : s ? q('m', 'Play', '') : ''}${d.judul ? q('b', 'New story', s ? 'Sure? Replace this story' : '') : main ? '' : q('s', s ? 'Overwrite' : 'Save here', 'Sure? Overwrite this save')}${s && !main ? q('h', 'Delete', 'Sure? Delete') : ''}</div></div>`; }).join('');
  // ---- the player's own document; a refusal only means that this place is not available here
  const batas = (p, n) => Promise.race([p, new Promise((_, no) => setTimeout(() => no({ code: 'lama' }), n))]);
  async function sambung(kabar) {
    if (SENDIRI) { st = 'tidak'; return kabar(); } cadangan = ambil(LAMA); const c = window.claude; if (!c || typeof c.use !== 'function') { st = 'tidak'; return kabar(); }
    try {
      const [db, user] = await Promise.all([c.use('db'), c.use('user')]), me = db && user && await user.id(); if (!me) { st = 'tidak'; return kabar(); }
      const R = {}; for (let n = 1; n <= SLOT_; n++) R[n] = db.doc(`data/users/${me}/perjalanan${n > 1 ? n : ''}`); cari(); const r = R[slot], l = db.doc(`data/users/${me}/cadangan`); let s = null; for (let i = 0; i < 4; i++) { try { s = await batas(r.get(), 12000); } catch (e) { if (e && /revoked|not_granted|capability|invalid/.test(e.code)) throw e; s = null; } if (s && !(s.metadata && s.metadata.fromCache)) break; s = null; await new Promise(f => setTimeout(f, 1500 * (i + 1))); }
      if (!s) { st = 'tidak'; return kabar(); } refs = R; lama = l; awans[slot] = s.exists ? baca(s.data().isi) : null; await Promise.all(Object.keys(R).filter(n => +n !== slot).map(n => batas(R[n].get(), 9000).then(q => { awans[n] = q.exists ? baca(q.data().isi) : null; }).catch(() => 0))); cari(); refC = db.doc(`data/users/${me}/bab`); st = 'ada';
      const awan = awans[slot]; antar(); if (siap && !state.coba && awan && berarti(awan) && (id(awan) !== id(state) || at(awan) > dasar)) { temu = awan; later(2, () => { if (scene === 'play' && !state.fight) banner('Another save was found', 'Open Menu, then Saves'); }); }
      kabar(); refC.get().then(q => { awanC = q.exists ? baca(q.data().isi) : null; kabar(); }).catch(() => 0); l.get().then(q => { const b = q.exists ? baca(q.data().isi) : null; if (b && at(b) > at(cadangan)) cadangan = b; }).catch(() => 0);
    } catch (e) { st = 'tidak'; kabar(); }
  }
  async function kirim() {
    if (st !== 'ada' || sibuk || !kotor || !siap) return; sibuk = 1; kotor = 0; const di = slot, awan = awans[di], s = JSON.stringify(state), kini = baca(s), coba = state.coba;
    try { if (!coba && awan && berarti(awan) && (id(awan) !== id(state) || temu === awan)) { const b = JSON.stringify(awan); await lama.set({ isi: b }); cadangan = baca(b) || cadangan; if (temu === awan) temu = cadangan; } await (coba ? refC : refs[di]).set({ isi: s }); if (coba) awanC = kini; else awans[di] = kini; terakhir = Date.now(); kali = 0; } catch (e) { if (di === slot) kotor = 1; if (++kali > 4 || e && /revoked|not_granted|capability|invalid/.test(e.code)) st = 'tidak'; }
    sibuk = 0;
  }
  // ---- while playing
  const tenang = () => scene === 'play' && !state.fight && !state.bossOn && !SERBU && !UJI && !PALU && !KAWAN && !BURU && !zirahSibuk() && !H.act && !H.air && !H.y && !PET.masuk && free3(H.x, H.z) && !FOES.some(f => !f.dead && (f.elite || KIND[f.k].boss) && Math.hypot(f.x - H.x, f.z - H.z) < tune.titik_jarak);
  function langkah(dt) {
    if ((catat += dt) > 1) { catat = 0; if (tenang()) state.titik = [state.area, +H.x.toFixed(2), +H.z.toFixed(2), Math.max(.5, H.hp / maxHp())]; }
    const k = FOES.some(f => f.on && !f.dead && (f.elite || KIND[f.k].boss)); if (k && !kuat && scene === 'play') { tulis(); tanda('Save point'); } kuat = k;
    if ((sejak += dt) > tune.simpan_tiap && scene === 'play') { sejak = 0; tulis(); }
  }
  const denyut = () => { if (siap && kotor && Date.now() - terakhir > tune.simpan_akun * 1000) kirim(); if (siap && Date.now() - terakhir > 3000) for (const k in antre) { antar(); break; } }, lepas = () => { if (siap && state && scene !== 'title') tulis(); kirim(); };
  function tanda(t) { const e = $('sv'); e.textContent = t; e.style.top = state && state.area === 'telaga' ? '60%' : ''; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); }
  function mulai(s) { siap = 1; ingat(slot); if (s) { dasar = at(s); if (!id(s)) s.sim = { id: tulis.id = Date.now().toString(36), at: 0 }; } if (!beri && st === 'tidak' && !lokal) { beri = 1; later(6, () => { if (scene === 'play' && !state.fight) banner('Autosave was refused', 'Copy your save code from the Menu'); }); } }
  // Packs whose lair is right where he wakes stay away this once
  const sepi = () => { FOES = FOES.filter(f => { if (f.elite || KIND[f.k].boss || Math.hypot(f.x - H.x, f.z - H.z) > tune.titik_jarak) return true; f.fig.hide(); f.fig.busy = 0; return false; }); };
  async function muat(s, n) { menu.close(); tulis(); if (n) pindah(n); temu = null; s = JSON.parse(JSON.stringify(s)); mulai(s); fresh(s); const t = state.titik && LANDS[state.titik[0]] ? state.titik : state.rest || ['padang', ...LANDS.padang.start]; await travel(t[0], t[1], t[2]); scene = 'play'; H.hp = Math.round(maxHp() * Math.min(1, t[3] || 1)); sepi(); tulis(); kirim(); tanda('Journey loaded'); sambungAkhir(); }
  // ---- the page in the menu
  const buat = (s = state) => 'AC1.' + btoa(unescape(encodeURIComponent(JSON.stringify(s)))), buka = t => { try { t = t.replace(/\s+/g, ''); return t.startsWith('AC1.') ? baca(decodeURIComponent(escape(atob(t.slice(4))))) : null; } catch (e) { return null; } };
  function page() {
    const baris = (ok, a, b) => `<li class="${ok}"><b>${a}</b><span>${b}</span></li>`, lain = state.coba ? utama() : temu || cadangan;
    return `<div class="sm"><section class="slts"><h3>Three saves</h3><p class="dim">${state.coba ? 'Chosen chapters are kept apart. Save here to turn one into a lasting journey.' : 'The journey you play saves itself. You can put a copy of it in another slot.'}</p>${slotNote && note ? `<p class="ok" role="status">${note}</p>` : ''}${kartuSlot({ yakin })}</section><section><p class="sk">${sebut(state)}${state.coba ? ' (chosen chapter)' : ''} · ${lokal || st === 'ada' ? 'saved ' + usiaKe(state) : 'not saved yet'}</p><button class="go big" data-simpan="kini">Save now</button>${note && !slotNote ? `<p class="ok" role="status">${note}</p>` : ''}<ul>${baris(lokal ? 'ya' : 'no', 'This device', lokal ? 'Saved automatically' : 'Refused by the browser')}${app || !window.claude ? '' : baris(st === 'ada' ? 'ya' : st === 'cari' ? '' : 'no', 'Claude account', st === 'ada' ? kotor ? 'Waiting to be sent' : 'Saved automatically' : st === 'cari' ? 'Connecting' : 'Not available here')}</ul>${lokal || st !== 'tidak' ? '<p class="dim">The game saves by itself every few seconds and before strong enemies.</p>' : '<p class="warn">Autosave does not work here. Copy the save code before you close the game.</p>'}</section>${lain ? `<section><h3>${state.coba ? 'Main journey' : temu ? 'Another save was found' : 'Backup'}</h3><p>${sebut(lain)} · ${usiaKe(lain)}</p><button class="go" data-simpan="lain">${yakin === 'lain' ? 'Sure? Replace this journey' : state.coba ? 'Back to the main journey' : 'Load this save'}</button></section>` : ''}<section><h3>Save code</h3><p class="dim">${app ? 'To move to or from the browser version, or just to be safe.' : 'To move to another device, or just to be safe.'} Keep the code in your notes.</p><textarea id="kd" rows="3" spellcheck="false" autocomplete="off" aria-label="Save code" placeholder="Paste a code here to load it">${kode}</textarea><div class="sb"><button class="go" data-simpan="salin">Copy code</button><button class="go" data-simpan="kode">${yakin === 'kode' ? 'Sure? Replace this journey' : 'Load code'}</button></div></section></div>`;
  }
  function act(d) {
    if (d.smp) { const k = d.smp[0], n = +d.smp[1], s = isiSlot(n); note = ''; slotNote = 1; sfx('ui'); if (k === 'm') { yakin = ''; if (s) muat(s, n); return 1; } if ((k === 'h' || s) && yakin !== d.smp) { yakin = d.smp; return 1; } yakin = ''; if (k === 'h') { note = titip(n, null) ? `Save ${n} deleted. A copy is still under Backup.` : `Save ${n} deleted.`; } else { salinKe(n); note = `Kept in Save ${n}.`; sfx('fuse'); } return 1; }
    slotNote = 0; if (!d.simpan) { note = yakin = kode = ''; return 0; } const k = d.simpan, el = $('kd'), t = el ? el.value.trim() : ''; note = '';
    if (k === 'kini') { tulis(); kirim(); note = lokal ? 'Saved.' : st === 'ada' ? 'Sent to your account.' : 'Cannot save automatically here. Use a save code.'; yakin = kode = ''; sfx(lokal || st === 'ada' ? 'fuse' : 'ui'); }
    else if (k === 'salin') { tulis(); yakin = ''; kode = buat(); note = 'The code is ready in the box below. Press and hold to copy it.'; sfx('ui'); if (app && app.salin(kode)) { note = 'Code copied.'; return 1; } try { navigator.clipboard.writeText(kode).then(() => { note = 'Code copied.'; if (scene === 'menu' && menu.tab === 'simpan') menu.show(); }).catch(() => 0); } catch (e) { /* the code stands in the box */ } }
    else { const s = k === 'lain' ? state.coba ? utama() : temu || cadangan : buka(t); if (k === 'lain' && state.coba) yakin = k; // the chosen chapter is kept too, so nothing is lost
       if (k === 'kode') kode = s ? t : ''; if (!s) { note = 'That code was not recognised. Make sure you copied all of it.'; yakin = ''; } else if (yakin !== k) yakin = k; else { yakin = kode = ''; muat(s); } sfx('ui'); }
    return 1;
  }
  return { tulis, buat, cari, pindah, titip, isiSlot, kartuSlot, get slot() { return slot; }, best, utama, percobaan, muat, sambung, kirim, langkah, denyut, lepas, tanda, mulai, sepi, page, act, sebut, buka, set panas(s) { panas = sah(s); }, get siap() { return siap; }, get st() { return st; }, get lokal() { return lokal; }, get cadangan() { return cadangan; }, get temu() { return temu; } };
})();
const save = () => simpan.tulis(), saved = () => { simpan.cari(); return simpan.best(); };
addEventListener('visibilitychange', () => { if (document.hidden) simpan.lepas(); }); addEventListener('pagehide', () => simpan.lepas());
