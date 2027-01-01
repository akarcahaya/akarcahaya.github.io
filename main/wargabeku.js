// PROTOTYPE - NOT FOR PRODUCTION
// The rest of Kota Senja: eight more who froze in the middle of a word, painted in their ice, and how the ice leaves everybody.
'use strict';
const PEMIKUL_ = 'Pemikul Air', SAUDAGAR_ = 'Saudagar', GADIS_ = 'Gadis Bertopi Rajut', KAKEKT_ = 'Kakek Bertopi', IBU_ = 'Ibu Muda', RONDA_ = 'Penjaga Malam', IKAN_ = 'Penjual Ikan', SELUNCUR_ = 'Anak Seluncur';
// x, z, which way they look, size of the drawing, what is seen in the ice, what they go on saying, what they say when the evening is over
const BEKUAN_ = {
  pikul: [-1.4, 3.1, 1, 1, PEMIKUL_, 'Perempuan dengan dua ember. Airnya beku miring, seperti baru saja tersandung.', 'Aduh, hampir tumpah! Eh, embernya jadi berat sekali.', 'Kanalnya mengalir lagi. Mulai besok aku tidak perlu memecah es dulu.'],
  juragan: [16.2, 3.2, -1, 1, SAUDAGAR_, 'Lelaki berjanggut yang sedang tertawa. Tidak ada yang tahu leluconnya.', '...lalu ikannya bilang, bukan aku yang basah! Hahaha! Kenapa tidak ada yang tertawa?', 'Lelucon tadi kuulang empat kali. Yang keempat, akhirnya ada yang tertawa.'],
  gadis: [-15.9, 6.9, 1, .74, GADIS_, 'Gadis kecil menadahkan tangan. Satu butir salju berhenti sejengkal di atasnya.', 'Saljunya kena tanganku! Lihat! Eh, sudah jadi air.', 'Bintang itu apa? Tadi malam aku melihat banyak sekali.'],
  topi: [-12.4, 3, -1, 1, KAKEKT_, 'Kakek mengangkat topinya kepada seseorang. Orangnya sudah lama tidak di sana.', 'Selamat sore! Oh, bukan siapa-siapa. Tidak apa-apa, selamat sore juga untukmu.', 'Selamat malam! Lama sekali aku ingin mengucapkannya.'],
  ibu: [-5.4, 6.8, 1, 1, IBU_, 'Seorang ibu memeluk bayinya. Di tempat itu esnya paling tipis.', 'Ssst. Ia baru saja tidur.', 'Ia tidur sepanjang malam. Aku yang terbangun terus, memastikan ia masih hangat.'],
  penjaga: [-27.4, 7, 1, 1, RONDA_, 'Penjaga dengan lentera. Nyalanya diam di dalam kaca, seperti lukisan.', 'Siapa di sana? Ah. Lewat saja, tapi jangan berisik.', 'Akhirnya ada malam untuk dijaga. Tadinya aku hanya penjaga sore.'],
  ikan: [8.4, 7, 1, 1, IKAN_, 'Penjual ikan mengacungkan dagangannya. Ini mungkin ikan paling segar di dunia.', 'Segar! Baru ditangkap! Eh, kenapa keras begini?', 'Ikannya laku semua. Pembelinya bilang, belum pernah ada yang sesegar itu.'],
  seluncur: [24.9, 7.7, -1, .86, SELUNCUR_, 'Anak di atas kereta luncur. Mulutnya terbuka, siap berteriak.', 'Minggiiir! Eh? Kok keretanya tidak jalan?', 'Saljunya habis. Tidak apa-apa, katanya tahun depan datang lagi. Sebentar saja.'],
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
Object.assign(SALAM, Object.fromEntries(Object.entries({ topi: 'Selamat malam, Nak!', gadis: 'Kakak ini besar sekali!', ikan: 'Ikan segar, ikan segar!', juragan: 'Mau dengar lelucon?' }).map(([k, s]) => [k, f => f.senjausai ? [[BEKUAN_[k][4], s]] : []])));
