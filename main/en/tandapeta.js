// PROTOTYPE - NOT FOR PRODUCTION
// The map of a land: every mark on it is a small picture on a round plate, and the same pictures stand below it with their names, so that nobody has to tell colours apart.
'use strict';
const TANDA_ = { // kind: [name below the map, colour of the rim, painted picture or pixel drawing, how big]
  aku: ['You', '#ffffff'], tujuan: ['Goal', '#ffe27a'], bos: ['Boss', '#ff3b2b', 'bos', 1.25], monster: ['Monster', '#ff5a44', 'taring', 1], istirahat: ['Campfire', '#ff9a3a', 'api', 1], peti: ['Chest', '#ffd46a', 0, 1], simpanan: ['Storage chest', '#8fdcff', 0, 1], prasasti: ['Inscription', '#58dcea', 0, 1], bicara: ['Talk', '#b6e468', 0, 1],
  nyala: ['Lantern', '#9ff6ff', 'lentera', 1], ambil: ['Items', '#8ff2ff', 'kantong', 1], altar: ['Altar', '#7fffd8', 'fused', 1], lonceng: ['Bell', '#f0c060', 'lonceng', 1], jejak: ['Tracks', '#dfe8ff', 'tapak', 1], totem: ['Trail Totem', '#7ff0ff', 'totemjejak', 1.25], jalan: ['Road', '#e8dcc0', 0, 1], mjamur: ['Mini game: Mushroom Song', '#dcc2ff', 'mjamur', 1.45], mtempa: ['Mini game: Forging', '#dcc2ff', 'mtempa', 1.45], mluncur: ['Mini game: Sledding', '#dcc2ff', 'mluncur', 1.45], mlayar: ['Mini game: Sailing', '#dcc2ff', 'mlayar', 1.45], lain: ['Can be touched', '#e8c98a', 'roda', 1] };
const JENIS_ = Object.fromEntries([['Rest', 'istirahat'], ['Open chest', 'peti'], ['Store items', 'simpanan'], ['Read', 'prasasti'], ['Light it', 'nyala'], ['Talk', 'bicara'], ['Free them', 'bicara'], ['Take', 'ambil'], ['Take fire', 'ambil'], ['Dig', 'ambil'], ['Touch the egg', 'ambil'], ['Altar', 'altar'], ['Offer', 'altar'], ['Ring', 'lonceng'], ['Muffle', 'lonceng'], ['Ring backwards', 'lonceng'], ['Follow the trail', 'jejak'], ['Teleport', 'totem'], ['Open the way', 'jalan'], ['Climb', 'jalan'], ['Go down', 'jalan'], ['Enter', 'jalan'], ['Go north', 'jalan'], ['To the beach', 'jalan'], ['To the village', 'jalan'], ['Enter the hollow', 'mjamur'], ['Help at the forge', 'mtempa'], ['Ride the sled', 'mluncur'], ['Take the boat', 'mlayar']]);
const MINI_ = { rawa: ['mjamur', f => f.sura], padang: ['mtempa', f => f.usai && f.tungku], lembah: ['mluncur', f => f.lembahusai], pesisir: ['mlayar', f => f.nlatih] }; // land: [its quiet game, when it can be played]; the map of the country shows them too
const tandaPeta = (() => {
  // Three marks that have no painted picture yet, dot by dot
  const TITIK = {
    peti: [['................', '...oooooooooo...', '..obbbyybbbbbo..', '.obbbbyybbbbbbo.', '.obbbbyybbbbbbo.', '.ooooyyyyoooooo.', '.oaaayddyaaaaao.', '.oaaaydyyaaaaao.', '.oaaaayyaaaaaao.', '.occcccccccccco.', '.oooooooooooooo.', '................'], { o: '#2a1408', b: '#b8732f', a: '#8f5220', c: '#6b3a18', y: '#ffd84a', d: '#3a1c0a' }],
    prasasti: [['...oooooooo...', '..osssssssso..', '..osccccccso..', '..osssssssso..', '..osccccsLso..', '..osssssssso..', '..oscLccccso..', '..osssssssso..', '..osccccsso...', '..osssssssso..', '.oddddddddddo.', '.oooooooooooo.'], { o: '#101418', s: '#5d6f78', c: '#7ff2ff', L: '#c8fbff', d: '#3e4c54' }],
    bicara: [['..oooooooooo..', '.owwwwwwwwwwo.', 'owwwwwwwwwwwwo', 'owwggwggwggwwo', 'owwggwggwggwwo', 'owwwwwwwwwwwwo', '.owwwwwwwwwwo.', '..ooowwoooo...', '....owwo......', '....owo.......', '....oo........'], { o: '#1a2410', w: '#f6f0dc', g: '#4f7a2a' }],
    jalan: [['......oo......', '.....oyyo.....', '....oyyyyo....', '...oyyyyyyo...', '..oyyyyyyyyo..', '.oooooyyooooo.', '.....oyyo.....', '.....oyyo.....', '.....oyyo.....', '.....oooo.....'], { o: '#2a1c0c', y: '#ffeec2' }] }; TITIK.simpanan = TITIK.peti;
  const G = {}; function gambar(k) { // the picture of a kind, or null until it is there
    if (G[k]) return G[k].complete === false ? null : G[k]; const T = TITIK[k]; if (T) { const [R, C] = T, c = G[k] = document.createElement('canvas'), q = c.getContext('2d'), w = Math.max(...R.map(r => r.length)); c.width = w * 6; c.height = R.length * 6; R.forEach((r, j) => [...r].forEach((p, i) => { if (C[p]) { q.fillStyle = C[p]; q.fillRect(i * 6, j * 6, 6, 6); } })); return c; }
    const s = UI.icon(TANDA_[k][2]); if (!s) return null; G[k] = Object.assign(new Image(), { src: s }); return null;
  }
  function cap(k, x, y, r) { // one mark, its middle at x, y
    if (k === 'tujuan') return tandaMisi(hx, x, y + r, r * 2, TANDA_.tujuan[1]); const [, c, , b = 1] = TANDA_[k]; r *= k === 'aku' ? 1.12 : b; const bulat = (q, f) => { hx.fillStyle = f; hx.beginPath(); hx.arc(x, y, q, 0, 7); hx.fill(); }; bulat(r + 1.6, '#120c08'); bulat(r, c); bulat(r * .84, k === 'monster' || k === 'bos' ? '#5a120c' : b > 1.4 ? '#8b76ab' : '#241a14');
    if (k === 'aku') return UI.face(hx, x, y, r * .84); const m = gambar(k); if (!m) return; const w = m.naturalWidth || m.width, h = m.naturalHeight || m.height, s = r * (b > 1.4 ? 1.56 : 1.44) / Math.max(w, h); hx.imageSmoothingEnabled = true; hx.imageSmoothingQuality = 'high'; hx.drawImage(m, x - w * s / 2, y - h * s / 2, w * s, h * s);
  }
  // What can be seen in this land now: [kind, x, z]; marks of one kind that would cover each other become one
  function daftar(rapat) {
    const L = [], tambah = (k, x, z, d) => { if (!L.some(o => o[0] === k && Math.hypot(o[1] - x, o[2] - z) < d)) L.push([k, x, z]); };
    for (const q of spots()) if (isSeen(q[0], q[1]) && !/^(Periksa|Sapa|Look|Greet)/.test(q[3])) tambah(JENIS_[q[3]] || 'lain', q[0], q[1], rapat * .7);
    for (const f of FOES) if (!f.dead && (f.on || KIND[f.k].boss && isSeen(f.x, f.z))) tambah(KIND[f.k].boss ? 'bos' : 'monster', f.x, f.z, rapat);
    tambah('aku', H.x, H.z, 0); const t = target(); if (t) tambah('tujuan', jepit(t.x, 1 - A.w, A.w - 1), t.z, 0); return L;
  }
  const jepit = (v, a, b) => Math.max(a, Math.min(b, v));
  // The land from straight above, drawn once by the engine itself when the map is opened: the real roofs, trees, paths and water
  let FOTO = null; const LAUT_ = 5; function foto() {
    if (FOTO && FOTO.A === A) return FOTO.c; const w = A.w * 2, h = A.z1 - A.z0 + (A.laut ? LAUT_ : 0), m = Math.min(mutu.rendah ? 800 : 1200, 1400 * w / h), W = Math.round(m), T = Math.round(m * h / w), R = new D3.WebGLRenderTarget(W, T, { colorSpace: D3.SRGBColorSpace }), K = new D3.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 1, 120), z = A.z0 + h / 2; K.position.set(0, 60, z); K.up.set(0, 0, -1); K.lookAt(0, 0, z); K.updateMatrixWorld();
    const kabut = SC.fog, sembunyi = [], lama = R3.getRenderTarget(); SC.fog = null; for (const f of FIGS) for (const q of f.all || [f.m]) if (q.visible) { q.visible = false; sembunyi.push(q); }
    R3.setRenderTarget(R); R3.clear(); R3.render(SC, K); const u = new Uint8Array(W * T * 4); R3.readRenderTargetPixels(R, 0, 0, W, T, u); R3.setRenderTarget(lama); SC.fog = kabut; for (const q of sembunyi) q.visible = true; R.dispose();
    let n = 0, j = 0; for (let i = 0; i < u.length; i += 404) { j += u[i] * .3 + u[i + 1] * .59 + u[i + 2] * .11; n++; } const g = Math.max(1, Math.min(2.1, 96 / (j / n + 1))), c = document.createElement('canvas'); c.width = W; c.height = T; const q = c.getContext('2d'), I = q.createImageData(W, T), D = I.data;
    for (let y = 0; y < T; y++) for (let a = (T - 1 - y) * W * 4, b = y * W * 4, e = b + W * 4; b < e; a += 4, b += 4) { D[b] = u[a] * g; D[b + 1] = u[a + 1] * g; D[b + 2] = u[a + 2] * g; D[b + 3] = 255; } q.putImageData(I, 0, 0); FOTO = { A, c }; return c;
  }
  const buka = () => { FOTO = null; };
  function gambarPeta(W, S) {
    hx.fillStyle = '#0b0a0ce0'; hx.fillRect(0, 0, W, S); const kecil = S < 480, f = kecil ? 14 : 17, r = kecil ? 11 : 13, tepi = Math.max(LAYAR.l, LAYAR.r) + 14, atas = LAYAR.t + (kecil ? 64 : 84); let L = daftar(2.4); const urut = Object.keys(TANDA_).filter(k => L.some(o => o[0] === k));
    hx.font = `800 ${f}px ${LABEL_}`; const kata = urut.map(k => [k, hx.measureText(TANDA_[k][0]).width + r * 2 + 8]), baris = [[]]; let n = 0; for (const c of kata) { if (n + c[1] > W - tepi * 2 && baris.at(-1).length) { baris.push([]); n = 0; } baris.at(-1).push(c); n += c[1] + 18; }
    const tz = A.z1 - A.z0 + (A.laut ? LAUT_ : 0), tinggi = r * 2 + 8, bawah = baris.length * tinggi + 22 + Math.max(LAYAR.b, 4), s = Math.min((W - tepi * 2 - 24) / (A.w * 2), (S - atas - bawah) / tz), w = A.w * 2 * s, h = tz * s, x = (W - w) / 2, y = atas + (S - atas - bawah - h) / 2, k = W < 700 ? .7 : 1, o = 12 * k; UI.nine(hx, 'panel', x - o, y - o, w + o * 2, h + o * 2, k, [30, 30, 30, 30]); ink(A.name, W / 2, y - (kecil ? 22 : 28), kecil ? 24 : 30, '#ffe3a0', 1, 'center', JUDUL_);
    tuju.layarPeta(x, y, w, h, s); hx.imageSmoothingEnabled = true; hx.imageSmoothingQuality = 'high'; hx.drawImage(foto(), x, y, w, h); hx.drawImage(MAP.v, x, y, w, (A.z1 - A.z0) * s); if (A.laut) hx.drawImage(MAP.v, 0, MAP.v.height - 1, MAP.v.width, 1, x, y + (A.z1 - A.z0) * s - .5, w, LAUT_ * s + .5); /* the sea in front is as known as its shore */ L = daftar(r * 2 / s); L.sort((a, b) => (a[0] === 'aku') - (b[0] === 'aku') || (a[0] === 'tujuan') - (b[0] === 'tujuan') || (TANDA_[a[0]][3] > 1.4) - (TANDA_[b[0]][3] > 1.4)); { const t = L.find(o => o[0] === 'tujuan'); if (t) for (const o of L) if (TANDA_[o[0]][3] > 1.4 && Math.hypot(o[1] - t[1], o[2] - t[2]) * s < r * 2.4) o[1] = t[1] + (t[1] * s > w / 2 - r * 5 ? -1 : 1) * r * 2.7 / s; } /* the goal never hides a quiet game: that one steps aside */ for (const [j, a, b] of L) cap(j, jepit(x + (a + A.w) * s, x + r, x + w - r), jepit(y + (b - A.z0) * s - (j === 'tujuan' ? r * .6 : 0), y + r, y + h - r), j === 'tujuan' ? r * (1.1 + .12 * Math.sin(clock * 4)) : r);
    baris.forEach((B, i) => { let p = (W - B.reduce((a, c) => a + c[1] + 18, -18)) / 2; const Y = y + h + o + 10 + r + i * tinggi; for (const [j, q] of B) { cap(j, p + r, Y, r); ink(TANDA_[j][0], p + r * 2 + 8, Y + f * .34, f, '#f4ead6', 1, 'left'); p += q + 18; } });
    const e = kecil ? 42 : 50; UI.put(hx, 'tutup', W - LAYAR.r - 8 - e, LAYAR.t + 8, e);
  }
  // The badge of a land whose quiet game is open, for the map of the country
  function lencana(id) { const M = MINI_[id]; if (!M || !M[1](state.f)) return null; const i = new Image(), n = TANDA_[M[0]][0]; i.src = UI.icon(M[0]) || ''; i.alt = i.title = n; i.className = 'mn_'; return i; }
  return { gambar: gambarPeta, buka, daftar, lencana, TITIK };
})();
