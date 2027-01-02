// PROTOTYPE - NOT FOR PRODUCTION
// The website's own movement: the root that grows with the page, the figures, Kiru's age, and the windows into each chapter.
'use strict';
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], diam = matchMedia('(prefers-reduced-motion: reduce)'), A = document.currentScript.src.replace(/gerak\.js.*$/, ''), T = window.T_;
  // ---- the picture at the top -------------------------------------------------------------------------
  const V = $('#latar'), hemat = navigator.connection && navigator.connection.saveData; let vAda = 1;
  const putar = () => { if (diam.matches || hemat || !vAda || document.hidden) V.pause(); else V.play().catch(() => {}); };
  new IntersectionObserver(([e]) => { vAda = e.isIntersecting; putar(); }).observe(V); document.addEventListener('visibilitychange', putar); diam.addEventListener('change', putar);
  // ---- the root ---------------------------------------------------------------------------------------
  const M = $('#isi'), S = $('#akar'), P = [...S.children], G = 4; let L = [], total = 0, H = 0;
  const AKAR = window.AKAR_ = { L: [], jalur: '', d: () => AKAR.jalur, total: () => total, cari(y, k) { const q = AKAR.L, i = Math.max(0, Math.min(q.length - 2, Math.floor(y / 12))), a = q[i], b = q[i + 1]; return a && b ? a[k] + (b[k] - a[k]) * Math.max(0, Math.min(1, (y - a[0]) / (b[0] - a[0] || 1))) : 0; }, x: y => AKAR.cari(y, 2), panjang: y => AKAR.cari(y, 1) };
  const kotak = v => Math.round(v / G) * G, atas = e => e.getBoundingClientRect().top - M.getBoundingClientRect().top;
  function tanam() {
    const W = document.documentElement.clientWidth, h = M.offsetHeight; if (!W) return; H = h; const lebar = $('.lebar').getBoundingClientRect(), cs = getComputedStyle($('.lebar')), isi = lebar.left + parseFloat(cs.paddingLeft), sempit = W <= 820, jalur = sempit ? 12 : Math.max(26, isi - 50), ayun = sempit ? 4 : Math.min(15, isi * .12);
    // it starts where the brightest crack in the picture leaves the screen
    const r = V.getBoundingClientRect(), k = Math.max(r.width / 1280, r.height / 720), px = parseFloat(getComputedStyle(V).objectPosition) / 100, x0 = Math.max(20, Math.min(W - 20, (r.width - 1280 * k) * px + 800 * k));
    const ujung = $$('[data-simpul]').map(e => { const b = e.getBoundingClientRect(); return atas(e) + Math.min(b.height / 2, parseFloat(getComputedStyle(e).fontSize) * .62); }), akhir = ujung[ujung.length - 1], x = y => { const a = Math.min(1, y / (sempit ? 70 : 190)), m = a * a * (3 - 2 * a); return x0 + (jalur + Math.sin(y * .0061) * ayun + Math.sin(y * .0173 + 2) * ayun * .4 - x0) * m; };
    let d = `M${kotak(x0)} -40V0`, cx = kotak(x0), cy = 0, n = 40, j = 0; L = [[0, n, cx]];
    for (let y = 0; y <= akhir; y += G * 3) { const nx = kotak(x(y)), ny = kotak(y); if (ny !== cy) { d += `V${ny}`; n += ny - cy; cy = ny; } if (nx !== cx) { d += `H${nx}`; n += Math.abs(nx - cx); cx = nx; }
      if (j < ujung.length && y >= ujung[j] - G * 2) { // a side root to the heading, and back: the line never lifts
        const to = kotak(isi - (sempit ? 8 : 18)), pj = to - cx; if (pj > 6) { const t = kotak(pj * .5); d += `h${t}v${G}H${to}v${G}h${-G}v${-G}H${cx + t}v${-G}H${cx}`; n += pj * 2 + G * 6; } j++; }
      L.push([y, n, cx]); }
    total = n; Object.assign(AKAR, { L, jalur: d }); S.setAttribute('viewBox', `0 0 ${W} ${h}`); S.style.height = h + 'px'; for (const p of P) { p.setAttribute('d', d); p.style.strokeDasharray = `${total} ${total}`; } tumbuh();
  }
  let jadwal = 0; function tumbuh() {
    jadwal = 0; let n = total; if (!diam.matches) { const y = innerHeight * .72 - M.getBoundingClientRect().top; if (y < L[L.length - 1][0]) { let a = 0, b = L.length - 1; while (b - a > 1) { const m = a + b >> 1; if (L[m][0] <= y) a = m; else b = m; } n = y < 0 ? Math.max(0, 40 + y) : L[a][1]; } }
    for (const p of P) p.style.strokeDashoffset = total - n;
  }
  addEventListener('scroll', () => { if (!jadwal) jadwal = requestAnimationFrame(tumbuh); }, { passive: true }); diam.addEventListener('change', tumbuh);
  let lagi = 0; new ResizeObserver(() => { clearTimeout(lagi); lagi = setTimeout(tanam, 60); }).observe(M); addEventListener('load', tanam); if (document.fonts) document.fonts.ready.then(tanam); tanam();
  // ---- figures that breathe, only while they are on the screen ------------------------------------------
  const gerak = new Set(), lihat = new IntersectionObserver(es => { for (const e of es) { const o = e.target; if (e.isIntersecting) { if (!o.style.backgroundImage && o.dataset.s) o.style.backgroundImage = `url(${A}${o.dataset.s}.webp)`; gerak.add(o); } else gerak.delete(o); } }, { rootMargin: '200px 300px' });
  for (const o of $$('.gerak')) { const d = o.dataset; for (const k of ['w', 'h', 'n']) o.style.setProperty('--' + k, d[k]); lihat.observe(o); }
  const maju = (o, i, n) => { o.style.backgroundPositionX = n > 1 ? i / (n - 1) * 100 + '%' : '0'; };
  // ---- Kiru: how old, and what he becomes ---------------------------------------------------------------
  const UK = { bayi: [105, 109], remaja: [150, 158], dewasa: [213, 210], taring: [216, 212], perisai: [212, 208], embun: [200, 216] }, K = $('.kiru_'), sosok = $('#sosok'), umur = $('#umur'), B = $('#bentuk'), siap = {}; let rupa = 'bayi', mulai = -9e9, aksi = '', dekat = 0;
  const pakai = n => { rupa = n; const go = () => { if (rupa !== n) return; K.style.backgroundImage = `url(${A}kiru-${n}.webp)`; K.style.setProperty('--w', UK[n][0]); K.style.setProperty('--h', UK[n][1]); aksi = 'jalan'; mulai = performance.now(); }; if (siap[n]) go(); else { const g = new Image(); g.onload = () => { siap[n] = g; go(); }; g.src = `${A}kiru-${n}.webp`; } };
  const pilih = (i, b) => { umur.value = i; umur.style.setProperty('--i', i); umur.setAttribute('aria-valuetext', T.umur[i]); B.classList.toggle('tutup', i < 2); for (const q of B.children) q.setAttribute('aria-pressed', q.dataset.b === b); $('#ket').textContent = b ? T.bentuk[b] : T.ket[i]; window.WUJUD_ = b || ''; pakai(b || ['bayi', 'remaja', 'dewasa'][i]); };
  umur.oninput = () => pilih(+umur.value, ''); B.onclick = e => { const b = e.target.closest('button'); if (b) pilih(2, b.getAttribute('aria-pressed') === 'true' ? '' : b.dataset.b); };
  sosok.onclick = () => { aksi = 'lolong'; mulai = performance.now(); sosok.classList.remove('seru'); void sosok.offsetWidth; sosok.classList.add('seru'); };
  B.classList.add('tutup'); new IntersectionObserver(([e]) => { dekat = e.isIntersecting; if (dekat && !K.style.backgroundImage) pilih(0, ''); }, { rootMargin: '300px' }).observe(sosok);
  (function detik(t) { requestAnimationFrame(detik); if (document.hidden) return; if (!diam.matches) for (const o of gerak) { const n = +o.dataset.n, q = o.dataset.urut, i = Math.floor(t / (+o.dataset.ms || 200)); if (n > 1) maju(o, q ? +q[i % q.length] : i % n, n); }
    if (dekat && K.style.backgroundImage) { const u = t - mulai, i = aksi === 'lolong' && u < 1100 ? 16 : aksi === 'jalan' && u < 1150 && !diam.matches ? Math.floor(u / 95) % 8 : diam.matches ? 8 : 8 + Math.floor(t / 230) % 8; maju(K, i, 17); } })(0);
  // ---- the window of each chapter ------------------------------------------------------------------------
  for (const s of $$('.bab')) { const g = s.querySelector('.jendela img'), b = [...s.querySelectorAll('.tempat button')]; b.forEach(q => { const muat = () => { const i = new Image(); i.src = A + q.dataset.g + '.webp'; return i; }; q.onpointerenter = muat; q.onclick = () => { b.forEach(o => o.setAttribute('aria-pressed', o === q)); const i = muat(), go = () => { if (q.getAttribute('aria-pressed') === 'true') { g.src = i.src; g.alt = q.dataset.alt; } }; if (i.complete) go(); else i.onload = go; }; }); }
  // ---- pass it on ----------------------------------------------------------------------------------------
  const Bg = $('#bagi'), asal = Bg.textContent; Bg.onclick = async () => { const url = $('link[rel=canonical]').href; try { if (navigator.share && matchMedia('(pointer: coarse)').matches) return await navigator.share({ title: 'Akar Cahaya', text: Bg.dataset.teks, url }); await navigator.clipboard.writeText(url); Bg.textContent = Bg.dataset.salin; } catch (e) { if (e.name === 'AbortError') return; Bg.textContent = url; } setTimeout(() => { Bg.textContent = asal; }, 4000); };
})();
