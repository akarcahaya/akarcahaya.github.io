// PROTOTYPE - NOT FOR PRODUCTION
// The screen: how large the page really is, how much of it can be seen, and filling the whole display.
'use strict';
const LAYAR = { w: innerWidth, h: innerHeight, l: 0, r: 0, t: 0, b: 0 }; // size of the page and how far to stay away from each edge
const layar = (() => {
  const css = document.documentElement.style, touch = matchMedia('(pointer:coarse)'), probe = document.createElement('i'); probe.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)'; document.body.append(probe);
  let cut = [0, 0, 0, 0], was = '', eye = null;
  // An iPhone that opened the game from its icon takes the height of the clock away from the page, also on its side, where there is no
  // clock: a strip at the bottom stays empty. Then the game takes the size of the display itself, and everything is laid out in that
  const HTML = document.documentElement, dariIkon = () => !!navigator.standalone && /iPhone|iPod/.test(navigator.userAgent) && window.top === window, pagar = document.createElement('i'), PENDEK = {}; let utuh = 0; pagar.style.cssText = 'position:fixed;inset:0;visibility:hidden;pointer-events:none'; HTML.append(pagar);
  function utuhkan() {
    if (!dariIkon()) return; const w = pagar.clientWidth, h = pagar.clientHeight, rebah = w > h, penuh = (rebah ? Math.min : Math.max)(screen.width, screen.height), lebar = (rebah ? Math.max : Math.min)(screen.width, screen.height), kurang = penuh - h; if (Math.abs(w - lebar) > 2) return; // still turning
    if (kurang > 1 && kurang < 120 && (rebah || parseFloat(getComputedStyle(probe).paddingTop) > 0)) PENDEK[rebah] = 1; const jadi = PENDEK[rebah] && kurang < 120 ? penuh : 0; if (jadi === utuh) return; utuh = jadi; css.setProperty('--utuh', utuh + 'px'); if (utuh) css.setProperty('--dv', utuh / 100 + 'px'); else css.removeProperty('--dv'); HTML.classList.toggle('utuh', !!utuh);
  }
  // The game is always played on its side. Where the page stands upright (the phone is held that way, its rotation is locked, or an app shows
  // the page upright), the picture lies down inside the page: the body is turned a quarter, and everything is laid out in its own width and
  // height. The one style sheet is written a second time for that, with width and height exchanged. titik and kotak answer in the picture's measure
  const G_ = [...document.querySelectorAll('style')].find(e => e.textContent.includes(':root{--dv')); let miring = false, W_ = 0, M_ = null;
  const silang = s => s.replace(/@media[^{]*/g, m => m.replace(/\b(min|max)-(width|height|aspect-ratio):\s*([\d./a-z]+)/g, (_, a, k, v) => k === 'aspect-ratio' ? `${a === 'min' ? 'max' : 'min'}-aspect-ratio:${v.split('/').reverse().join('/')}` : `${a}-${k === 'width' ? 'height' : 'width'}:${v}`).replace(/orientation:\s*(landscape|portrait)/g, (_, o) => 'orientation:' + (o === 'landscape' ? 'portrait' : 'landscape'))).replace(/(\d*\.?\d+)vw\b/g, 'calc(var(--dw)*$1)').replace(/(\d*\.?\d+)d?vh\b/g, 'calc(var(--dv)*$1)').replace(/:root\{--dv:[^}]*\}/, '').replace(/touch-action:pan-y/g, 'touch-action:pan-x pan-y');
  function ajak() { // a few words that stand upright, for whoever holds the phone upright
    const m = $('mr'); if (m) m.remove(); if (!miring) return; const e = document.createElement('div'); e.id = 'mr'; e.setAttribute('role', 'status'); e.innerHTML = '<svg width="22" height="22" viewBox="0 0 11 11" shape-rendering="crispEdges" aria-hidden="true"><path fill="#ffd46a" d="M3 0h5v11H3z"/><path fill="#2a1409" d="M4 1h3v7H4z"/><path fill="#2a1409" d="M5 9h1v1H5z"/></svg>Miringkan HP'; HTML.append(e); setTimeout(() => e.remove(), 5200);
  }
  function rebahkan() {
    const a = document.activeElement, w = pagar.clientWidth, h = utuh || pagar.clientHeight; if (!w || !h) return; const mau = touch.matches && h > w; if (mau !== miring && a && /^(INPUT|TEXTAREA)$/.test(a.tagName)) return; // the keyboard must not turn the picture
    if (mau !== miring) { miring = mau; if (!M_) { M_ = document.createElement('style'); M_.textContent = silang(G_.textContent); G_.after(M_); } M_.disabled = !miring; G_.disabled = miring; HTML.classList.toggle('miring', miring); ajak(); if (!miring) { css.removeProperty('--dw'); if (utuh) css.setProperty('--dv', utuh / 100 + 'px'); else css.removeProperty('--dv'); } }
    W_ = w; if (miring) { css.setProperty('--dw', h / 100 + 'px'); css.setProperty('--dv', w / 100 + 'px'); css.setProperty('--pw_', w + 'px'); }
  }
  const titik = e => miring ? [e.clientY, W_ - e.clientX] : [e.clientX, e.clientY], kotak = el => { const r = el.getBoundingClientRect(); return miring ? { left: r.top, right: r.bottom, top: W_ - r.right, bottom: W_ - r.left, width: r.height, height: r.width } : r; };
  function measure() { // true when something has changed; the canvas knows its size even while the phone is still turning
    utuhkan(); rebahkan(); const c = $('c'), w = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight, p = getComputedStyle(probe), app = window.aplikasi ? aplikasi.tepi() : [0, 0, 0, 0], q = ['Top', 'Right', 'Bottom', 'Left'].map((k, i) => Math.round(Math.max(parseFloat(p['padding' + k]) || 0, utuh ? 0 : cut[i], app[i]))); if (miring) q.push(q.shift()); const key = [w, h, miring, ...q].join(); if (key === was) return false; was = key; Object.assign(LAYAR, { w, h, t: q[0], r: q[1], b: q[2], l: q[3] }); for (const [k, v] of [['t', q[0]], ['r', q[1]], ['b', q[2]], ['l', q[3]]]) css.setProperty('--s' + k, v + 'px'); if (eye) watch(); return true;
  }
  function watch() { // a frame around the game may be larger than the display: then a part of the page lies outside of it
    if (!window.IntersectionObserver) return; if (eye) eye.disconnect(); eye = new IntersectionObserver(L => { const e = L[L.length - 1], a = e.boundingClientRect, b = e.intersectionRect; if (e.intersectionRatio < .6) return; const now = [b.top - a.top, a.right - b.right, a.bottom - b.bottom, b.left - a.left].map(v => v > 2 ? Math.ceil(v) : 0); if (now.join() !== cut.join()) { cut = now; resize(); } }, { threshold: [...Array(41)].map((_, i) => .6 + i / 100) }); eye.observe($('c'));
  }
  const D = document, can = () => !window.AkarApp && !!(D.fullscreenEnabled || D.webkitFullscreenEnabled), on = () => !!(D.fullscreenElement || D.webkitFullscreenElement), ikon = () => !can() && /iPhone|iPod/.test(navigator.userAgent) && !navigator.standalone && window.top === window; let no = 0; // ikon: an iPhone page that only an icon on the Home Screen can free from Safari's bars
  function full(want = !on()) { // only from a touch or a click; where the browser refuses, the game goes on as it is
    try { const e = D.documentElement, p = want ? (e.requestFullscreen || e.webkitRequestFullscreen).call(e, { navigationUI: 'hide' }) : (D.exitFullscreen || D.webkitExitFullscreen).call(D); if (p && p.then) p.then(() => { const o = want && screen.orientation; if (o && o.lock) { const k = o.lock('landscape'); if (k && k.catch) k.catch(() => {}); } }).catch(() => {}); } catch (e) { /* not here */ }
  }
  const begin = () => { if (touch.matches && can() && !on() && !no) full(true); }; for (const n of ['fullscreenchange', 'webkitfullscreenchange']) D.addEventListener(n, () => { no = on() ? 0 : 1; resize(); if (scene === 'menu') menu.show(); }); // whoever leaves the full screen is not pulled back into it
  function start() { watch(); for (const n of ['resize', 'orientationchange']) addEventListener(n, resize); if (window.visualViewport) visualViewport.addEventListener('resize', resize); }
  // The camera: normal, or far to see more of the land. The choice outlives the journey
  const KEEP = 'akar-cahaya-kamera'; let far = false, now = 0; try { far = localStorage.getItem(KEEP) === 'jauh'; } catch (e) { /* no storage */ }
  const sign = () => { $('km').classList.toggle('jauh', far); $('km').lastChild.textContent = far ? 'Jauh' : 'Normal'; $('km').setAttribute('aria-label', `Kamera ${far ? 'jauh' : 'normal'}, sentuh untuk mengganti`); };
  function kamera() { far = !far; try { localStorage.setItem(KEEP, far ? 'jauh' : 'normal'); } catch (e) { /* no storage */ } sign(); sfx('ui'); }
  const jarak = dt => { const to = far ? tune.kamera_jauh : 1; now = now && dt ? now + (to - now) * (1 - Math.exp(-dt * 6)) : to; return now; }; $('km').onclick = kamera; sign();
  return { titik, kotak, get miring() { return miring; }, kamera, jarak, get jauh() { return far; }, measure, start, can, on, ikon, full, begin };
})();
// ---- no zooming by accident ---------------------------------------------------------------------------------------------
// Safari on the iPhone does not heed user-scalable=no: quick taps, or a thumb on the stick and a finger on a button, blow the whole
// page up. So the game takes its own touches for itself. Should the page be large all the same, fingers may shrink it again.
(() => {
  const V = window.visualViewport, D = document, besar = () => !!V && V.scale > 1.02, opt = { passive: false, capture: true }, MAIN = '#pad,.b,.k', META = D.querySelector('meta[name=viewport]'), isi = META && META.content, J = new Map(); let last = 0; // every finger by its number: where it came down, and whether it has moved
  const gaya = D.createElement('style'); gaya.textContent = 'body>:not(#mn,#wm,#bb),body>:not(#mn,#wm,#bb) *{touch-action:none}html.besar,html.besar *{touch-action:auto!important}'; D.head.append(gaya); const cegah = e => { if (e.cancelable) e.preventDefault(); };
  const gulung = el => { for (; el && el.nodeType === 1 && el !== D.body; el = el.parentElement) { if (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return 1; const y = el.scrollHeight > el.clientHeight + 1, x = el.scrollWidth > el.clientWidth + 1; if (!x && !y) continue; const c = getComputedStyle(el); if (y && /auto|scroll/.test(c.overflowY) || x && /auto|scroll/.test(c.overflowX)) return 1; } return 0; }; // a list that can be scrolled: only there may a finger drag anything
  const diam = () => { const a = D.activeElement; if (besar() || a && /^(INPUT|TEXTAREA)$/.test(a.tagName)) return; if (scrollX || scrollY) scrollTo(0, 0); if (D.body.scrollTop || D.body.scrollLeft) D.body.scrollTop = D.body.scrollLeft = 0; }; addEventListener('scroll', diam, { passive: true }); // the picture stays where it is
  D.addEventListener('touchstart', e => { for (const t of e.changedTouches) J.set(t.identifier, [t.clientX, t.clientY, 0, gulung(e.target)]); if (besar()) return; const el = e.target; if (el.tagName === 'CANVAS' || el === D.body || el.closest && el.closest(MAIN) && !el.closest('#pw,#km')) cegah(e); }, opt); // these listen to pointers, not to clicks
  D.addEventListener('touchmove', e => { for (const t of e.changedTouches) { const j = J.get(t.identifier); if (!j) continue; const l = Math.hypot(t.clientX - j[0], t.clientY - j[1]); if (l > 10) j[2] = 1; if (l > 3 && !j[3] && !besar()) cegah(e); } if (e.touches.length > 1 && !besar()) cegah(e); }, opt);
  D.addEventListener('touchend', e => { const now = performance.now(), dekat = now - last < 420, el = e.target; let geser = 0; for (const t of e.changedTouches) { geser |= (J.get(t.identifier) || [0, 0, 1])[2]; J.delete(t.identifier); } last = now; if (!dekat || geser || besar() || e.defaultPrevented || !el.closest || el.closest('input,textarea,select,' + MAIN)) return; if (!e.cancelable) return; e.preventDefault(); el.click(); }, opt); // the second of two quick taps is a click like the first
  D.addEventListener('touchcancel', e => { for (const t of e.changedTouches) J.delete(t.identifier); }, opt);
  for (const n of ['gesturestart', 'gesturechange', 'gestureend']) D.addEventListener(n, e => { if (!besar()) cegah(e); }, opt); D.addEventListener('dblclick', cegah, opt);
  function lihat() { const b = besar(); if (b === D.documentElement.classList.contains('besar')) return; D.documentElement.classList.toggle('besar', b); if (!b || !META) return; META.content = isi + ',minimum-scale=1'; setTimeout(() => { META.content = isi; }, 60); } // writing the scale anew asks the browser to go back to it
  if (V) V.addEventListener('resize', lihat); lihat();
})();
