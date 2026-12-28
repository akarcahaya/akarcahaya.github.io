// PROTOTYPE - NOT FOR PRODUCTION
// Where a thing comes from: read out of the lands, the chests, the shops and the recipes themselves, so it is always true.
'use strict';
const ASAL_KHUSUS = { pedangembun: 'Reward from the Spore Mother', pedangbara: 'Reward from the Ember King', pedanggerhana: 'Reward from the Eclipse King', pedangabu: 'Reward from the Ash Moth', pedangperak: 'From a side quest', pedangbaraya: 'From Baraya', zbaraya: 'From Baraya', zkosong: 'Forged from three pieces of old armour', zfajar: 'From the Old Tree', syalmerah: 'Reward of the season tower' };
const DIJUAL = { ramuan: 1, ramuanbiru: 1, embun: 1, roti: 1, sari: 1, garam: 1, sup: 1, cendawan: 1, jimat: 1, batujejak: 1, salep: 2, sarungbatu: 2 }; // 1: Nira, 2: Cerek
function asal(k) { // short lines, the surest way first
  const L = [], daerah = LANDS_ => LANDS_.map(q => LANDS[q].name).join(', '), buka = q => state.seen && state.seen[q] || q === state.area || q === 'padang';
  for (const m in BAHAN) if (BAHAN[m] === k && !TENTARA[m]) { const D = Object.keys(LANDS).filter(q => LANDS[q].name && !LANDS[q].sela && (LANDS[q].packs || []).some(p => p.of.includes(m))); const T = D.filter(buka); if (T.length) L.push(`${KIND[m].n} di ${daerah(T)}`); else if (D.length && L.length < 1) L.push('Monsters in a land you have not visited yet'); }
  if (k === 'cendawan') L.push(`Monsters in ${daerah(['hutan', 'rawa'])}`); if (k === 'sari') L.push('All monsters'); if (LOOT.some(q => q[0] === k)) L.push('Sometimes dropped by monsters');
  for (const q in FIND) { const i = FIND[q].indexOf(k); if (i >= 0 && LANDS[q]) L.push(buka(q) ? `Chest in ${LANDS[q].name}` : 'Chest in a land you have not visited yet'); }
  if (DIJUAL[k]) L.push(DIJUAL[k] === 1 ? 'Sold by Nira' : state.f.cerek1 ? 'Sold by Cerek in the City of Smiths' : 'Sold in a city far away'); if (RESEP.some(r => r.k === k)) L.push('Crafted at a campfire'); if (ASAL_KHUSUS[k]) L.push(ASAL_KHUSUS[k]);
  return [...new Set(L)].slice(0, 4);
}
const asalP = k => { const L = asal(k); return L.length ? `<p class="asal"><b>Source</b> ${L.join('. ')}.</p>` : ''; };
