// PROTOTYPE - NOT FOR PRODUCTION
// Two languages. The game is written in Indonesian; en/ holds the English copy (made by tools/bahasa.js), and the page picks one before anything else loads.
'use strict';
const nama_ = w => (window.NAMA_EN || {})[w] || w; // a name or word used as a key, as it is shown
function tukarBahasa() { // the journey is written down first, then the page opens again in the other language
  const ke = window.NAMA_EN ? 'id' : 'en', u = new URL(location.href); let tahan = 0; if (simpan.siap && scene !== 'title') simpan.tulis();
  try { localStorage.setItem('akar_bahasa', ke); tahan = localStorage.getItem('akar_bahasa') === ke; } catch (e) { /* no storage: the address keeps it */ }
  if (tahan && !u.searchParams.has('lang')) return location.reload(); u.searchParams.set('lang', ke); location.replace(u.href);
}
