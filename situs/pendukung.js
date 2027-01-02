// PROTOTYPE - NOT FOR PRODUCTION
// The names of the people who supported the game. They live in pendukung.txt at the root of the site's own repository, one name per line
// ("Name" or "Name | a few words"), so that Arthur can add one from a phone; tools/situs.py never writes that file, and a new build leaves it alone.
'use strict';
(() => {
  const K = document.querySelector('.penjaga'), ul = K.querySelector('ul'), kosong = K.querySelector('.kosong'), alamat = document.currentScript.src.replace(/situs\/pendukung\.js.*$/, 'pendukung.txt');
  fetch(alamat, { cache: 'no-cache' }).then(r => r.ok ? r.text() : '').catch(() => '').then(t => {
    const L = t.split(/\r?\n/).map(s => s.trim()).filter(s => s && s[0] !== '#').map(s => s.split('|').map(q => q.trim())).filter(s => s[0]);
    for (const [n, ...p] of L) { const li = document.createElement('li'), b = document.createElement('b'); b.textContent = n.slice(0, 40); li.append(b); if (p.join('')) { const s = document.createElement('span'); s.textContent = p.join(' ').slice(0, 90); li.append(s); } ul.append(li); }
    ul.hidden = K.querySelector('.ada').hidden = !L.length; kosong.hidden = !!L.length;
  });
})();
