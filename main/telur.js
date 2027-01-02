// PROTOTYPE - NOT FOR PRODUCTION
// Kiru's egg: a painted shell that really breaks. The cracks run over the shell along the edges of the pieces it will fall into, so what
// is seen to crack is what comes apart. Before the scene it is one whole egg; the pieces exist only while it hatches, and then lie about.
'use strict';
const TL = { W: 224, H: 128, arah: [-.1, .42, .9], keping: 26, peta: null, wajah: [66, 38] };
const telurAcak = n => { const s = Math.sin(n * 91.7 + 13.1) * 43758.5; return s - Math.floor(s); }; // the same egg every time
const telurArah = (u, v) => { const a = u * Math.PI * 2, b = v * Math.PI, s = Math.sin(b); return [-Math.cos(a) * s, Math.cos(b), Math.sin(a) * s]; };
const telurTitik = ([x, y, z], r = 1) => { const s = .42 * (1 - .13 * y) * r; return [x * s, .5 + .546 * y * r, z * s]; };
const telurLiuk = ([x, y, z]) => [x + .07 * Math.sin(11 * y + 5 * z) + .03 * Math.sin(27 * z), y + .07 * Math.sin(10 * x - 6 * z + 1) + .03 * Math.sin(25 * x + 2), z + .07 * Math.sin(9 * x + 8 * y + 2)];
const telurBenih = (n, k) => [...Array(n)].map((_, i) => { const y = 1 - 2 * (i + .5) / n, a = i * 2.39996 + (telurAcak(i + k) - .5) * 1.1, s = Math.sqrt(1 - y * y); const q = [Math.cos(a) * s, Math.max(-1, Math.min(1, y + (telurAcak(i + k + 50) - .5) * .12)), Math.sin(a) * s], l = Math.hypot(...q); return q.map(v => v / l); });
const telurDekat = (q, B) => { let a = 9, b = 9, i = 0; for (let k = 0; k < B.length; k++) { const p = B[k], d = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]); if (d < a) { b = a; a = d; i = k; } else if (d < b) b = d; } return [i, b - a]; };
const telurSaat = d => { const A = TL.arah, l = Math.hypot(...A), c = (d[0] * A[0] + d[1] * A[1] + d[2] * A[2]) / l; return .06 + Math.acos(Math.max(-1, Math.min(1, c))) / Math.PI * .9 + .05 * Math.sin(13 * d[0] + 7 * d[1]) + .04 * Math.sin(17 * d[1] - 9 * d[2]); }; // when a crack gets there, 0 to 1
function telurPeta() { // what every point of the shell is made of, worked out once
  if (TL.peta) return TL.peta; const { W, H } = TL, N = W * H, B = TL.benih = telurBenih(TL.keping, 3), F = telurBenih(90, 40), P = { e: new Float32Array(N), f: new Float32Array(N), t: new Float32Array(N), c: new Uint8Array(N * 3), g: new Uint8Array(N * 3) };
  const nada_ = ['#35609f', '#4b7dbd', '#6a9fd8', '#8dbfeb', '#b3daf7', '#d6eefd'].map(col_), tanda = [[-.62, .3, .72], [.5, .62, .6], [.68, -.1, .73], [-.3, -.45, .84], [.25, -.05, .97], [-.85, .1, -.3], [.3, .5, -.8], [.9, .2, -.2]];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, d = telurArah((x + .5) / W, (y + .5) / H), q = telurLiuk(d); P.e[i] = telurDekat(q, B)[1]; P.f[i] = telurDekat(q, F)[1]; P.t[i] = telurSaat(d);
    let v = 3.1 + d[1] * 1.7 + .55 * Math.sin(6 * d[0] + 4 * d[1]) * Math.sin(7 * d[2] - 3 * d[1]) + (telurAcak(i) - .5) * .35 + ((x + y) % 2 - .5) * .5, n = Math.max(0, Math.min(5, Math.round(v))), c = nada_[n], g = nada_[n].map((q, k) => q * [.16, .24, .32][k]);
    if (telurDekat(q, F)[0] % 5 === 0 && P.f[i] > .09) c = nada_[Math.max(0, n - 2)]; // speckles
    for (let k = 0; k < tanda.length; k++) { const p = tanda[k], r = (k % 3 === 1 ? .1 : .135), a = Math.hypot(d[0] - p[0], d[2] - p[2]) + Math.abs(d[1] - p[1]) * .8; if (a < r && p[0] * d[0] + p[1] * d[1] + p[2] * d[2] > .5) { const tepi = a > r * .62; c = tepi ? [47, 126, 190] : [150, 240, 255]; g = tepi ? [20, 96, 150] : [70, 200, 235]; } } // the mark he will wear on his forehead
    P.c.set(c, i * 3); P.g.set(g, i * 3);
  }
  return TL.peta = P;
}
const col_ = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
function telurKulit() { // the skin of one egg: retak(p) draws how far the cracks have run
  const P = telurPeta(), { W, H } = TL, mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; const t = new D3.CanvasTexture(c); t.magFilter = D3.NearestFilter; t.minFilter = D3.LinearFilter; t.generateMipmaps = false; t.colorSpace = D3.SRGBColorSpace; t.wrapS = D3.RepeatWrapping; return [c.getContext('2d'), t, new ImageData(W, H)]; }, [a, ta, A] = mk(), [b, tb, B] = mk();
  let dulu = -1; const K = { map: ta, emissiveMap: tb, retak(p) {
    p = Math.round(p * 60) / 60; if (p === dulu) return; dulu = p;
    for (let i = 0; i < W * H; i++) {
      const j = i * 3, o = i * 4, s = p - P.t[i]; let r = P.c[j], g = P.c[j + 1], u = P.c[j + 2], R = P.g[j], G = P.g[j + 1], U = P.g[j + 2];
      if (s > 0) { const w = .03 + Math.min(.07, s * .16); if (P.e[i] < w * .5) { r = 12; g = 34; u = 74; const k = Math.min(1, .35 + s * 2.4); R = 150 * k; G = 238 * k; U = 255 * k; } else if (P.e[i] < w) { r = 20; g = 44; u = 92; R = 4; G = 22; U = 48; } else if (P.e[i] < w + .03) { r = Math.min(255, r + 40); g = Math.min(255, g + 32); u = Math.min(255, u + 18); } else if (s > .12 && P.f[i] < .022) { r *= .45; g *= .52; u *= .66; } }
      A.data[o] = r; A.data[o + 1] = g; A.data[o + 2] = u; B.data[o] = R; B.data[o + 1] = G; B.data[o + 2] = U; A.data[o + 3] = B.data[o + 3] = 255;
    }
    a.putImageData(A, 0, 0); b.putImageData(B, 0, 0); ta.needsUpdate = tb.needsUpdate = true; } };
  K.retak(0); K.bahan = new D3.MeshLambertMaterial({ map: ta, emissive: '#ffffff', emissiveMap: tb, emissiveIntensity: .8 }); kilapkan(ratakan(K.bahan, .1), .5); return K;
}
function telurBaru() { // the whole egg, as it lies in the grass
  const n = 40, m = 26, K = telurKulit(), p = [], q = [], w = [], x = []; for (let y = 0; y <= m; y++) for (let i = 0; i <= n; i++) { const d = telurArah(i / n, y / m), l = Math.hypot(d[0] / .42, d[1] / .546, d[2] / .42); p.push(...telurTitik(d)); q.push(d[0] / .42 / l, d[1] / .546 / l, d[2] / .42 / l); w.push(i / n, 1 - y / m); if (y < m && i < n) { const a = y * (n + 1) + i, b = a + n + 1; x.push(a, b, a + 1, b, b + 1, a + 1); } }
  const g = new D3.BufferGeometry(); g.setAttribute('position', new D3.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new D3.Float32BufferAttribute(q, 3)); g.setAttribute('uv', new D3.Float32BufferAttribute(w, 2)); g.setIndex(x); const E = new D3.Group(), M = new D3.Mesh(g, K.bahan); M.castShadow = true; M.receiveShadow = true; E.add(M); E.kulit = K; return E;
}
function telurKeping(K) { // the shell in pieces: outside painted, inside and the broken rim pale
  telurPeta(); const n = 76, m = 46, B = TL.benih, milik = [], L = B.map(() => ({ l: [], d: [], s: [0, 0, 0], n: 0 })), dalam = new D3.MeshLambertMaterial({ color: '#cfe9ff', emissive: '#2c78c4', emissiveIntensity: .3, side: D3.DoubleSide });
  for (let y = 0; y < m; y++) for (let x = 0; x < n; x++) milik.push(telurDekat(telurLiuk(telurArah((x + .5) / n, (y + .5) / m)), B)[0]);
  const A = (x, y) => telurArah(x / n, y / m), siapa = (x, y) => y < 0 || y >= m ? -1 : milik[y * n + (x + n) % n], R = .93;
  for (let y = 0; y < m; y++) for (let x = 0; x < n; x++) {
    const o = L[milik[y * n + x]], [a, b, c, d] = [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]], put_ = (T, r, balik) => { const t = balik ? [T[0], T[2], T[1], T[0], T[3], T[2]] : T; return t; };
    for (const [i, j] of [a, d, b, d, c, b]) o.l.push([telurTitik(A(i, j)), [i / n, 1 - j / m], A(i, j)]); for (const [i, j] of [a, b, d, d, b, c]) o.d.push([telurTitik(A(i, j), R), [0, 0], A(i, j).map(v => -v)]);
    for (const [p, q, s] of [[a, b, siapa(x, y - 1)], [b, c, siapa(x + 1, y)], [c, d, siapa(x, y + 1)], [d, a, siapa(x - 1, y)]]) if (s !== milik[y * n + x] && s >= 0) { const P1 = telurTitik(A(...p)), P2 = telurTitik(A(...q)), P3 = telurTitik(A(...q), R), P4 = telurTitik(A(...p), R), N_ = [0, 1, 0]; for (const v of [P1, P2, P4, P4, P2, P3]) o.d.push([v, [0, 0], N_]); }
    const e = telurTitik(A(x + .5, y + .5)); for (let k = 0; k < 3; k++) o.s[k] += e[k]; o.n++;
  }
  const G = new D3.Group(), S_ = []; L.forEach((o, i) => { if (!o.n) return; const c = o.s.map(v => v / o.n), g = new D3.BufferGeometry(), V = o.l.concat(o.d); g.setAttribute('position', new D3.Float32BufferAttribute(V.flatMap(v => v[0].map((a, k) => a - c[k])), 3)); g.setAttribute('uv', new D3.Float32BufferAttribute(V.flatMap(v => v[1]), 2)); g.setAttribute('normal', new D3.Float32BufferAttribute(V.flatMap(v => v[2]), 3)); g.addGroup(0, o.l.length, 0); g.addGroup(o.l.length, o.d.length, 1);
    const q = new D3.Mesh(g, [K.bahan, dalam]); q.castShadow = q.receiveShadow = true; q.position.set(...c); const r = [c[0], c[1] - .5, c[2]], l = Math.hypot(...r); G.add(q); S_.push({ q, c, r: r.map(v => v / l), t: telurSaat(r.map(v => v / l)), i, v: null, w: [0, 0, 0], diam: 0 }); });
  return { G, S: S_ };
}
function telurMata() { // what is inside: light, and behind the first hole someone who looks out
  const W = 180, H = 104, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), t = new D3.CanvasTexture(c); t.magFilter = D3.NearestFilter; t.minFilter = D3.LinearFilter; t.generateMipmaps = false; t.colorSpace = D3.SRGBColorSpace; const A = TL.arah, l = Math.hypot(...A), cu = Math.round(W * Math.atan2(A[2], -A[0]) / 6.2832), cv = Math.round(H * Math.acos(A[1] / l) / Math.PI);
  let dulu = -1; const M = new D3.Mesh(new D3.SphereGeometry(.375, 32, 20), new D3.MeshBasicMaterial({ map: t })), B = SH.kiru && SH.kiru.b.kiru0_diam0; M.scale.y = 1.3; M.position.y = .5;
  M.lihat = (buka, x = 0) => { const k = buka * 10 + x; if (k === dulu) return; dulu = k; g.fillStyle = '#58c9f2'; g.fillRect(0, 0, W, H); const rx = 25, ry = 21; for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) { const r = Math.hypot(i / rx, j / ry); if (r < 1) { g.fillStyle = r < .8 ? '#0a1c3c' : r < .9 ? '#123a6c' : '#2a7fb8'; g.fillRect(cu + i, cv + j, 1, 1); } }
    if (B) { g.save(); g.beginPath(); for (let j = -ry; j < ry; j++) { const w = Math.round(rx * .86 * Math.sqrt(Math.max(0, 1 - (j / ry) ** 2 * 1.35))); if (w) g.rect(cu - w, cv + j, w * 2, 1); } g.clip(); g.imageSmoothingEnabled = false; g.drawImage(SH.kiru.im, B[0] + TL.wajah[0] - 30, B[1] + TL.wajah[1] - 24, 60, 48, cu - 30 + x * 2, cv - 24 + (1 - buka) * 7, 60, 48); g.globalCompositeOperation = 'multiply'; g.fillStyle = buka ? '#8f9fd0' : '#26345e'; g.fillRect(0, 0, W, H); g.restore(); } t.needsUpdate = true; }; M.lihat(0); return M; // his own face, in the half dark
}
function telurSisa(E) { // he is out: the shell stays where it broke
  const K = telurKulit(), T = telurKeping(K); K.retak(1); K.bahan.emissiveIntensity = .12; T.G.position.copy(E.position); for (const s of T.S) { if (s.c[1] < .44) { s.q.position.set(s.c[0] * 1.05, s.c[1], s.c[2] * 1.05); continue; } const a = s.i * 2.4, r = .62 + telurAcak(s.i) * .5; if (s.i % 2) { s.q.visible = false; continue; } s.q.position.set(Math.cos(a) * r, .05, Math.abs(Math.sin(a)) * r * .8 + .1); s.q.rotation.set(-1.4 + telurAcak(s.i + 9) * .5, a, telurAcak(s.i + 5)); } E.parent.add(T.G); return T.G;
}
// ---- pictures of the first morning: Kiru just out of the egg, the Paladin who kneels to him; and what Nira feels -----------------
const mulaAda = () => { const M = SH.pasukanmula; if (!M) muatPasukan('pasukanmula'); return !!M && badan() === 'paladin' && wasPlain; };
function busana(n) { // the Paladin's sheet for this picture; afterwards his own clothes again
  const M = SH.pasukanmula; if (M && M.b[n]) { if (HERO.b !== M.b) { HERO.b = M.b; HERO.w = M.w; HERO.h = M.h; HERO.m.map = HERO.m.emissiveMap = HERO.c.material.map = M.map; } } else if (M && HERO.b === M.b) { dressed = ''; dress(); } return n;
}
const napas = (n, T = 2.6, geser = 0) => n + '_diam' + ((clock / T + geser) * 8 | 0) % 8;
const urut = (t, L) => { for (const [s, n] of L) if (t < s) return n; return L[L.length - 1][1]; }; // which picture at this moment
const namaRasa = k => { const M = SH.pasukannirasa; if (!M) { muatPasukan('pasukannirasa'); return null; } return M.b[`nirasa${k}_diam0`] ? napas('nirasa' + k) : M.b['nirasa' + k] ? 'nirasa' + k : null; };
function rasaNira(o) { // what she shows while she talks, and when nothing happens for a while
  if (o.act || o.ph || o.rubuh || o.y > .05 || o.gt > 0 || o.back || SELAT.on || TIM.jeda > 0) { o.tenang = clock; return null; }
  if (SAY) { o.tenang = clock; const [siapa, kata, m] = SAY.lines[SAY.i] || []; return siapa === NIRA_ ? namaRasa([5, 2, 1, 0][m || 0]) : null; }
  if (state.fight || state.bossOn || SERBU) { o.tenang = clock; return null; } const n = clock - (o.tenang ??= clock); if (n < 0) o.tenang = clock; return n > 20 ? namaRasa(11) : n > 9 && n < 13 ? namaRasa(10) : null;
}
