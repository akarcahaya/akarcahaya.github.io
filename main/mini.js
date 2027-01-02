// PROTOTYPE - NOT FOR PRODUCTION
// ?mini=jamur, tempa, luncur or layar: one quiet game by itself, started from the page /mini/. The journey is made up on the spot (chapter four, before
// any of the four games was played). Nothing is kept: the places where journeys are stored cannot even be written to while this is on.
'use strict';
const MINI_SENDIRI = { // name, the land, where he stands, what has not happened yet, how it begins
  jamur: ['Nyanyian Jamur', 'ceruk', 0, 0, ['ceruk', 'ceruk_']], tempa: ['Menempa', 'padang', -2.2, 7.9, ['tempaan', 'tempaan_'], () => mulaiTempaan()], luncur: ['Meluncur', 'luncur', 0, 0, ['luncur', 'luncur_']], layar: ['Berlayar', 'selat', 0, 0, ['selat']] };
const SENDIRI = MINI_SENDIRI[Q.get('mini')] || null;
if (SENDIRI) { const P = Storage.prototype, tulis_ = P.setItem, hapus_ = P.removeItem, jaga = k => String(k).startsWith('akar-cahaya-1'); P.setItem = function (k, v) { if (!jaga(k)) tulis_.call(this, k, v); }; P.removeItem = function (k) { if (!jaga(k)) hapus_.call(this, k); }; }
const daftarMini = () => { location.href = '../mini/'; };
function mainSendiri() {
  const [, area, x, z, belum, mulai] = SENDIRI, s = JSON.parse(BAB[14].s); fresh(s); for (const k of belum) delete state.f[k]; for (const k of ['usai', 'usai2', 'tungku', 'sura', 'lembahusai', 'nlatih', 'niraikut']) state.f[k] = 1; state.suratp = []; delete state.rekor; delete state.nyanyi; delete state.tempabintang; delete state.luncurwaktu; delete state.luncurgerbang; H.hp = maxHp();
  LATER.length = 0; SAY = null; enter(area, x, z); BAN = null; H.hp = maxHp(); for (const f of FOES) if (f.fig) { f.fig.hide(); f.fig.busy = 0; } FOES = []; scene = 'play'; if (mulai) mulai();
}
function pulangSendiri(id) { // what would be a way out of the game: back to the list, and after the strait first how it went
  if (!SENDIRI || id === SENDIRI[1]) return 0; if (state.area === 'selat' && id === 'dermaga') { const L = SELAT; pilih(`Selat Lentera terlewati. Waktu ${jamLayar(L.t)}. Perahu kecil ${state.suratp.length} dari ${PERAHU13_.length}`, [['Berlayar lagi', 'Lintasannya selalu sama', mulaiSelat], ['Kembali ke daftar', 'Empat mini game', daftarMini]]); return 1; } daftarMini(); return 1;
}
function sampulSendiri() { // the title page with one thing to do
  if (!SENDIRI) return 0; $('go').textContent = `Mainkan: ${SENDIRI[0]}`; $('go').disabled = false; $('bab').hidden = $('kode').hidden = $('lp').hidden = true; $('new').hidden = false; $('new').textContent = 'Kembali ke daftar'; $('new').onclick = daftarMini;
  $('go').onclick = () => { layar.begin(); startAudio(); $('go').textContent = 'Memuat…'; $('go').disabled = true; setTimeout(() => { $('go').disabled = false; /* the watch in the page takes a closed button for a game that never opened */ sampul.lepas(); document.body.classList.remove('idle'); $('m').hidden = true; for (const k in KEY) KEY[k] = 0; joy.x = joy.y = joy.far = 0; mainSendiri(); }, 40); }; return 1;
}
