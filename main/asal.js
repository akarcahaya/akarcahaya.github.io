// PROTOTYPE - NOT FOR PRODUCTION
// Where a thing comes from: read out of the lands, the chests, the shops and the recipes themselves, so it is always true.
'use strict';
const ASAL_KHUSUS = { pedangembun: 'Hadiah Ibu Spora', pedangbara: 'Hadiah Raja Bara', pedanggerhana: 'Hadiah Raja Gerhana', pedangabu: 'Hadiah Ngengat Abu', pedangperak: 'Dari misi sampingan', pedangbaraya: 'Dari Baraya', zbaraya: 'Dari Baraya', zkosong: 'Ditempa dari tiga bagian zirah tua', zfajar: 'Dari Pohon Tua', syalmerah: 'Hadiah menara musim' };
const DIJUAL = { ramuan: 1, ramuanbiru: 1, embun: 1, roti: 1, sari: 1, garam: 1, sup: 1, cendawan: 1, jimat: 1, batujejak: 1, salep: 2, sarungbatu: 2 }; // 1: Nira, 2: Cerek
function asal(k) { // short lines, the surest way first
  const L = [], daerah = LANDS_ => LANDS_.map(q => LANDS[q].name).join(', '), buka = q => state.seen && state.seen[q] || q === state.area || q === 'padang';
  for (const m in BAHAN) if (BAHAN[m] === k && !TENTARA[m]) { const D = Object.keys(LANDS).filter(q => LANDS[q].name && !LANDS[q].sela && (LANDS[q].packs || []).some(p => p.of.includes(m))); const T = D.filter(buka); if (T.length) L.push(`${KIND[m].n} di ${daerah(T)}`); else if (D.length && L.length < 1) L.push('Monster di daerah yang belum kamu datangi'); }
  if (k === 'cendawan') L.push(`Monster di ${daerah(['hutan', 'rawa'])}`); if (k === 'sari') L.push('Semua monster'); if (LOOT.some(q => q[0] === k)) L.push('Kadang dijatuhkan monster');
  for (const q in FIND) { const i = FIND[q].indexOf(k); if (i >= 0 && LANDS[q]) L.push(buka(q) ? `Peti di ${LANDS[q].name}` : 'Peti di daerah yang belum kamu datangi'); }
  if (DIJUAL[k]) L.push(DIJUAL[k] === 1 ? 'Dijual Nira' : state.f.cerek1 ? 'Dijual Cerek di Kota Penempa' : 'Dijual di kota yang jauh'); if (RESEP.some(r => r.k === k)) L.push('Diracik di api unggun'); if (ASAL_KHUSUS[k]) L.push(ASAL_KHUSUS[k]);
  return [...new Set(L)].slice(0, 4);
}
const asalP = k => { const L = asal(k); return L.length ? `<p class="asal"><b>Asal</b> ${L.join('. ')}.</p>` : ''; };
