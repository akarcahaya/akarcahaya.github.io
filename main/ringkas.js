// PROTOTYPE - NOT FOR PRODUCTION
// Compact pages of the menu: a short list of pictures and names on one side, the chosen one told beside it, so little is left to scroll.
'use strict';
const PILIH = {}; // the row last touched on each page
// L: [{ id, i: icon, n: name, t: short mark at the end, c: class, h: what stands beside the list }]; awal: the row shown first
function berkas(k, L, cls = '', awal) {
  const s = L.find(q => q.id === PILIH[k]) || L.find(q => q.id === awal) || L[0]; if (!s) return '';
  return `<div class="ld ${cls}"><div class="ll">${L.map(q => `<button data-lihat="${k}:${q.id}" class="${q.c || ''} ${q === s ? 'pick' : ''}" aria-pressed="${q === s}"><img class="pt" src="${ikon(q.i)}" alt=""><span>${q.n}</span>${q.t ? `<i class="tg">${q.t}</i>` : ''}</button>`).join('')}</div><section class="lh">${s.h}</section></div>`;
}
const judulB = (i, n, d = '', x = '') => `<div class="it"><img class="pt" src="${ikon(i)}" alt=""><div><h2>${n}</h2>${d ? `<p class="dim">${d}</p>` : ''}</div>${x}</div>`;
const beres = () => lambang('paham', 1.3, '#b9e08a');
function lihat(d) { if (!d.lihat) return 0; const [k, id] = d.lihat.split(':'); PILIH[k] = id; sfx('ui'); return 1; }
