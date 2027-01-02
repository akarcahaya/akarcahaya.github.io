// PROTOTYPE - NOT FOR PRODUCTION
// The keyboard on a computer: which key does what, chosen by the player. The rest of the game only knows the drawn keys; a press is renamed here first.
'use strict';
const tuts = (() => {
  const KEEP = 'akar-cahaya-tuts', DAFTAR_ = [ // [heading, [drawn key, what it does]...]
    ['Bergerak', ['w', 'Maju'], ['s', 'Mundur'], ['a', 'Ke kiri'], ['d', 'Ke kanan'], ['shift', 'Berlari (tahan)'], [' ', 'Lompat'], ['u', 'Menghindar']],
    ['Bertarung', ['j', 'Serang'], ['l', 'Tangkis atau Tepis'], ['1', 'Jurus 1'], ['2', 'Jurus 2'], ['3', 'Jurus 3'], ['h', 'Ramuan'], ['b', 'Ramuan Biru'], ['g', 'Barang cepat'], ['x', 'Ganti tokoh'], ['r', 'Serang otomatis']],
    ['Menu dan lainnya', ['e', 'Bicara, buka, ambil'], ['f', 'Jalan ke tujuan misi'], ['p', 'Peta'], ['c', 'Status'], ['t', 'Jurus'], ['i', 'Tas'], ['q', 'Misi'], ['v', 'Kamera'], ['m', 'Suara']]];
  const AKSI_ = Object.fromEntries(DAFTAR_.flatMap(g => g.slice(1))), IDS = Object.keys(AKSI_), SIMBOL = { Semicolon: ';', Comma: ',', Period: '.', Slash: '/', Quote: "'", BracketLeft: '[', BracketRight: ']', Backslash: '\\', Minus: '-', Equal: '=', Backquote: '`' };
  let P = {}, own = 0, tunggu = '', kata_ = '', tekan = 0; // P: only what differs, { drawn key: chosen key }
  const kini = a => P[a] || a, pemilik = k => IDS.find(a => kini(a) === k);
  // one name for each key of the board, whatever Shift or Caps Lock make of it; nothing for a key the browser needs
  const nama = e => { const k = (e.key || '').toLowerCase(), c = e.code || ''; return /^[a-z]$/.test(k) ? k : /^Key[A-Z]$/.test(c) ? c[3].toLowerCase() : /^Digit\d$/.test(c) ? c[5] : k === ' ' || k === 'shift' ? k : SIMBOL[c] || /^Numpad(\d|Add|Subtract|Multiply|Divide|Decimal)$/.test(c) ? c : ''; };
  const sahK = k => typeof k === 'string' && (/^[a-z0-9]$/.test(k) || k === ' ' || k === 'shift' || !!SIMBOL[k] || /^Numpad(\d|Add|Subtract|Multiply|Divide|Decimal)$/.test(k));
  const label = k => k === ' ' ? 'Spasi' : k === 'shift' ? 'Shift' : SIMBOL[k] || (k.startsWith('Numpad') ? 'Num' + ({ Add: '+', Subtract: '-', Multiply: '*', Divide: '/', Decimal: '.' }[k.slice(6)] || k.slice(6)) : k.toUpperCase());
  const sah = q => { const o = {}; if (q && typeof q === 'object') for (const a of IDS) if (sahK(q[a]) && q[a] !== a) o[a] = q[a]; for (const n of ['f', 'r', 'x']) if (!o[n]) { let c = n, b, i = 0; while ((b = IDS.find(a => a !== n && (o[a] || a) === c)) && i++ < 40) c = b; if (c !== n) o[n] = c; } /* two keys came later: whoever had given F or R to something else keeps it */ const v = IDS.map(a => o[a] || a); return new Set(v).size === v.length ? o : {}; };
  // the letters in the corners of the buttons
  function tulis() { for (const [id, a] of [['k1', '1'], ['k2', '2'], ['k3', '3'], ['pt', 'h'], ['mb', 'b'], ['bk', 'g'], ['tk', 'x'], ['e', 'e']]) $(id).querySelector('i').textContent = label(kini(a)); }
  // a sentence that names keys, with the player's own keys in it
  const HURUF_ = Object.fromEntries(IDS.map(a => [label(a), a])), kata = s => Object.keys(P).length ? s.replace(/[A-Za-z0-9]+/g, w => HURUF_[w] ? label(kini(HURUF_[w])) : w) : s;
  function keep() { own = 1; if (typeof state === 'object' && state) state.tk = { ...P }; try { localStorage.setItem(KEEP, JSON.stringify(P)); } catch (e) { /* the journey carries it */ } tulis(); }
  function pasang(a, k) { // whoever had the key gets the old one in return, so no action is ever without a key
    const lama = kini(a), b = pemilik(k); P[a] = k; if (b && b !== a) P[b] = lama; for (const i of IDS) if (P[i] === i) delete P[i]; kata_ = b && b !== a ? `Bertukar: ${AKSI_[b]} sekarang memakai ${label(lama)}.` : ''; keep();
  }
  const ganti = (e, k) => { Object.defineProperty(e, 'key', { value: k }); Object.defineProperty(e, 'code', { value: /^\d$/.test(k) ? 'Digit' + k : '' }); };
  function ubah(e) { if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return; const k = nama(e); if (!k) return; e.asal = k; const a = pemilik(k); if (a) ganti(e, a); else if (AKSI_[k] || AKSI_[(e.key || '').toLowerCase()]) ganti(e, 'Unidentified'); }
  addEventListener('keydown', e => {
    if (e.target.tagName !== 'INPUT') tekan = 1; if (!tunggu) return ubah(e); if (scene !== 'menu' || menu.tab !== 'tuts') { tunggu = ''; return ubah(e); }
    if (e.key === 'Tab') { tunggu = ''; menu.show(); return; } e.preventDefault(); e.stopImmediatePropagation(); if (e.repeat) return; if (e.key === 'Escape') { tunggu = kata_ = ''; return menu.show(); }
    const k = e.ctrlKey || e.metaKey || e.altKey ? '' : nama(e); if (!k) { kata_ = 'Tombol itu dipakai browser. Coba yang lain.'; return menu.show(); } const a = tunggu; tunggu = ''; pasang(a, k); sfx('ui'); menu.show();
  }, true);
  addEventListener('keyup', ubah, true);
  addEventListener('blur', () => { for (const k in KEY) KEY[k] = 0; }); // a key let go outside the page would stay held
  function page() {
    return `<div class="tkb"><p class="tkb0" role="status">${tunggu ? `${kata_ ? kata_ + ' ' : ''}<b>${AKSI_[tunggu]}</b>: tekan tombol baru, atau Esc untuk batal.` : kata_ || 'Klik satu tombol, lalu tekan penggantinya. Tombol panah selalu bisa untuk berjalan, Esc untuk menu.'}</p><button class="go" data-tkulang ${Object.keys(P).length ? '' : 'disabled'}>Kembalikan semua</button>${DAFTAR_.map(([j, ...L]) => `<section><h3>${j}</h3>${L.map(([a, n]) => `<p class="${P[a] ? 'beda' : ''}"><span>${n}</span><button data-tk="${a}" class="${tunggu === a ? 'nanti' : kini(a) === '0' ? 'nol' : ''}" aria-label="${n}: ${label(kini(a))}">${tunggu === a ? '…' : label(kini(a))}</button></p>`).join('')}</section>`).join('')}</div>`;
  }
  const act = d => { if ('tk' in d) { tunggu = tunggu === d.tk ? '' : d.tk; kata_ = ''; } else if ('tkulang' in d) { P = {}; tunggu = kata_ = ''; keep(); } else { tunggu = kata_ = ''; return 0; } sfx('ui'); return 1; };
  try { const s = localStorage.getItem(KEEP); if (s) { P = sah(JSON.parse(s)); own = 1; } } catch (e) { /* the drawn keys */ } tulis();
  return { page, act, kata, label: a => label(kini(a)), bawa(q) { if (!own && q) { P = sah(q); tulis(); } else if (own && typeof state === 'object' && state) state.tk = { ...P }; }, get ada() { return tekan || !matchMedia('(pointer:coarse)').matches; }, get P() { return P; } };
})();
