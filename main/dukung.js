// PROTOTYPE - NOT FOR PRODUCTION
// A way for players to support the maker: a small box that leads to Saweria. The game itself never handles money, names or payments.
'use strict';
const SAWERIA_ = 'https://saweria.co/rthrnld';
const dukung = (() => {
  const $d = document.createElement('div'); let asal = null;
  $d.id = 'dk'; $d.hidden = true; $d.setAttribute('role', 'dialog'); $d.setAttribute('aria-modal', 'true'); $d.setAttribute('aria-label', 'Dukung game ini'); document.body.append($d);
  function buka() {
    asal = document.activeElement; if (simpan.siap && scene !== 'title') simpan.tulis(); // the journey is safe before the player leaves the page
    $d.innerHTML = `<div class="dkk">${lambang('hati', 3, '#ff7d6b')}<h2>Dukung game ini</h2><p>Game ini gratis dan dibuat oleh Arthur. Dukunganmu membantu cerita berikutnya dan fitur baru.</p><div><a class="go" href="${SAWERIA_}" target="_blank" rel="noopener noreferrer">Buka Saweria</a><button class="go" data-nanti>Nanti saja</button></div><small>Membuka saweria.co di luar game. Perjalananmu tetap tersimpan.</small></div>`;
    $d.hidden = false; $d.querySelector('a').focus({ preventScroll: true }); sfx('ui');
  }
  function tutup() { if ($d.hidden) return; $d.hidden = true; $d.innerHTML = ''; sfx('ui'); if (asal && asal.isConnected) asal.focus({ preventScroll: true }); }
  $d.onclick = e => { if (e.target === $d || e.target.closest('[data-nanti]')) tutup(); else if (e.target.closest('a')) setTimeout(tutup, 300); };
  for (const id of ['dkb', 'dke']) { const b = $(id); b.innerHTML = lambang('hati', 1.5, '#ff7d6b') + '<span>Dukung game ini</span>'; b.onclick = buka; }
  return { buka, tutup, get on() { return !$d.hidden; } };
})();
