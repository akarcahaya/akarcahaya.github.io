// PROTOTYPE - NOT FOR PRODUCTION
// Things worth picking up look like what they are: the painted picture of the thing itself stands in the world, lit and glinting. And blades, leaves and crystals with a proper body.
'use strict';
const KAIN_ = {}; // one texture for each picture, made when it is first needed
function kainBenda(id) {
  if (KAIN_[id]) return KAIN_[id]; const c = document.createElement('canvas'), t = new D3.CanvasTexture(c), [nama, keping] = id.split('#'), im = new Image(), q = c.getContext('2d', { willReadFrequently: true }); c.width = c.height = 4; t.magFilter = D3.NearestFilter; t.minFilter = D3.LinearFilter; t.generateMipmaps = false; t.colorSpace = D3.SRGBColorSpace; KAIN_[id] = t;
  im.onload = () => {
    const n = im.width; c.width = c.height = n; q.drawImage(im, 0, 0); if (keping) { // a long thing in three broken parts: what lies outside this part goes, along a splintered edge, and what is left moves to the middle
      const I = q.getImageData(0, 0, n, n), d = I.data, [a, b] = [[.6, 2], [.33, .6], [-1, .33]][keping]; let x0 = n, x1 = 0, y0 = n, y1 = 0;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = (x + n - y) / (2 * n), v = x - (n - y), g = ((Math.abs(v * 7) % 5) - 2) * .008, i = (y * n + x) * 4; if (u < a + g || u > b + g) d[i + 3] = 0; else if (d[i + 3] > 90) { const l = (d[i] * .2 + d[i + 1] * .5 + d[i + 2] * .3) / 255, k = Math.min(1, Math.max(0, (l - .06) * 2.1)); d[i] = 24 + 214 * k * k; d[i + 1] = 44 + 200 * k ** 1.3; d[i + 2] = 84 + 171 * k ** .8; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }
      const s = document.createElement('canvas'); s.width = s.height = n; s.getContext('2d').putImageData(I, 0, 0); const w = x1 - x0 + 1, h = y1 - y0 + 1, m = Math.max(w, h) + 2; c.width = c.height = m; const ox = (m - w) >> 1, oy = (m - h) >> 1; q.filter = 'brightness(0)'; for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) q.drawImage(s, x0, y0, w, h, ox + u, oy + v, w, h); q.filter = 'none'; q.drawImage(s, x0, y0, w, h, ox, oy, w, h); // steel again, with a dark line round it
    }
    t.dispose(); t.needsUpdate = true;
  };
  const u = UI.icon(nama); if (u) im.src = u; return t;
}
const HADAP = 'vec3 kaki=modelMatrix[3].xyz;float sk=length(modelMatrix[0].xyz);vec2 pp=vec2(position.x*uQ.x,position.y);float rc=cos(uQ.y),rs=sin(uQ.y);pp=vec2(pp.x*rc-pp.y*rs,pp.x*rs+pp.y*rc)*sk;vec4 mvPosition=viewMatrix*vec4(kaki,1.);mvPosition.xy+=pp;gl_Position=projectionMatrix*mvPosition;vec4 st=projectionMatrix*viewMatrix*vec4(kaki+vec3(0.,max(pp.y,0.),.14),1.);gl_Position.z=st.z/st.w*gl_Position.w;';
const HALO_ = () => M_.halo ||= tex(48, 48, B => { for (let y = 0; y < 48; y++) for (let x = 0; x < 48; x++) { const r = Math.hypot(x - 23.5, y - 23.5) / 24, k = Math.max(0, 1 - r), v = Math.round(255 * k * k * k); B.d[y * 48 + x] = (255 << 24 | v << 16 | v << 8 | v) >>> 0; } }, { wrap: D3.ClampToEdgeWrapping });
// A painted thing that always faces the lens. h: how tall; putar: it turns like a coin; miring: how far it leans; balik: mirrored
function papanBenda(id, h, o = {}) {
  const Q = { value: new D3.Vector2(o.balik ? -1 : 1, o.miring || 0) }, m = new D3.MeshBasicMaterial({ map: kainBenda(id), alphaTest: .4, side: D3.DoubleSide, color: lin('#ffffff').multiplyScalar(o.k || 1.12) }), g = new D3.PlaneGeometry(h, h); if (o.kaki) g.translate(0, h / 2, 0);
  m.onBeforeCompile = s => { s.uniforms.uQ = Q; s.uniforms.uT = TIME; s.vertexShader = 'uniform vec2 uQ;\n' + s.vertexShader.replace('#include <project_vertex>', HADAP); s.fragmentShader = 'uniform float uT;\n' + s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\nfloat kl=fract((vMapUv.x-vMapUv.y)*.4+uT*.22);diffuseColor.rgb*=1.+1.5*smoothstep(.05,.0,abs(kl-.5));'); }; m.customProgramCacheKey = () => 'papan';
  const q = new D3.Mesh(g, m); q.frustumCulled = false; q.userData.live = 1; q.userData.id = id; q.ganti = n => { if (q.userData.id === n) return; q.userData.id = n; m.map = kainBenda(n); }; q.putar = a => { Q.value.x = Math.cos(a) * (o.balik ? -1 : 1); if (Math.abs(Q.value.x) < .12) Q.value.x = .12; };
  if (o.halo) { const b = new D3.MeshBasicMaterial({ map: HALO_(), color: lin(o.halo).multiplyScalar(o.terang || .75), transparent: true, blending: D3.AdditiveBlending, depthWrite: false }), z = { value: new D3.Vector2(1, 0) }; b.onBeforeCompile = s => { s.uniforms.uQ = z; s.vertexShader = 'uniform vec2 uQ;\n' + s.vertexShader.replace('#include <project_vertex>', HADAP.replace('.14)', '-.1)')); }; b.customProgramCacheKey = () => 'halo'; const k = new D3.Mesh(new D3.PlaneGeometry(h * 2.5, h * 2.5), b); if (o.kaki) k.position.y = h / 2; k.frustumCulled = false; k.userData.live = 1; q.add(k); q.halo = k; }
  return q;
}
function alasSinar(S, x, z, r, c) { const g = new D3.PlaneGeometry(r * 2, r * 1.5); g.rotateX(-Math.PI / 2); const m = new D3.Mesh(g, new D3.MeshBasicMaterial({ map: HALO_(), color: lin(c).multiplyScalar(.8), transparent: true, blending: D3.AdditiveBlending, depthWrite: false })); m.position.set(x, .06, z); m.userData.live = 1; S.add(m); return m; } // its light on the ground
// ---- bodies ------------------------------------------------------------------------------------------------------------
function badanG(P, C) { const g = new D3.BufferGeometry(); g.setAttribute('position', new D3.Float32BufferAttribute(P, 3)); if (C) g.setAttribute('color', new D3.Float32BufferAttribute(C, 3)); const n = P.length / 3, U = new Float32Array(n * 2); for (let i = 0; i < n; i++) { U[i * 2] = P[i * 3]; U[i * 2 + 1] = P[i * 3 + 1]; } g.setAttribute('uv', new D3.BufferAttribute(U, 2)); g.computeVertexNormals(); return g; }
function susun(R, C) { // rings of points, joined by struck planes; C: a colour for each ring
  const P = [], K = [], add = (i, p) => { P.push(...p); if (C) K.push(...C[i]); }; for (let i = 1; i < R.length; i++) { const a = R[i - 1], b = R[i], n = a.length; for (let k = 0; k < n; k++) { const l = (k + 1) % n; add(i - 1, a[k]); add(i, b[k]); add(i - 1, a[l]); add(i - 1, a[l]); add(i, b[k]); add(i, b[l]); } } return badanG(P, C ? K : 0);
}
function kristalG(r, h, s = 0) { // a grown crystal: six uneven sides, a shoulder, and a point that is never in the middle. It stands like a cone: middle at 0
  const q = i => Math.abs(Math.sin((i + 1) * 12.9898 + s * 78.233) * 43758.5453) % 1, W = [...Array(6)].map((_, i) => .78 + q(i) * .4), at = (y, k, dx = 0, dz = 0, j = 0) => W.map((w, i) => { const a = i / 6 * 6.283 + q(i + 9) * .3; return [Math.cos(a) * r * k * w + dx, y + j * (q(i + 20) - .5) * h, Math.sin(a) * r * k * w + dz]; }), px = (q(31) - .5) * r * .8, pz = (q(32) - .5) * r * .8, c = v => { const e = lin('#ffffff'); return [e.r * v, e.g * v, e.b * v * 1.04]; };
  return susun([at(-h / 2, .8), at(-h * .05, 1), at(h * .24, .94, 0, 0, .1), at(h * .5, .02, px, pz)], [c(.42), c(.8), c(1.1), c(1.55)]);
}
const bongkahM = () => M_.bongkah ||= new D3.MeshLambertMaterial({ color: '#9fdcf4', emissive: '#2f86ac', emissiveIntensity: .42, transparent: true, opacity: .9, vertexColors: true });
function bilahG(l, w, t = w * .28) { // a blade: a ridge down the middle, two edges, a waist and a point
  const R = [[0, .5], [.08, .62], [.3, 1], [.62, .74], [.86, .42], [1, .01]].map(([y, k]) => [[w * k, y * l - l / 2, 0], [0, y * l - l / 2, t * Math.sqrt(k)], [-w * k, y * l - l / 2, 0], [0, y * l - l / 2, -t * Math.sqrt(k)]]); return susun(R);
}
function daunG(l, w, lengkung_ = .35) { // a leaf that folds along its rib and bows at the tip
  const P = [], n = 7, at = (i, s) => { const u = i / n, k = Math.sin(Math.min(1, u * 1.08) * Math.PI) ** .8 * w; return [s * k, u * l - l / 2, lengkung_ * l * u * u - Math.abs(s) * k * .45]; }; for (let i = 0; i < n; i++) for (const s of [-1, 1]) P.push(...at(i, 0), ...at(i, s), ...at(i + 1, s), ...at(i, 0), ...at(i + 1, s), ...at(i + 1, 0)); return badanG(P);
}
// ---- what lies about, and what falls from a beaten foe -------------------------------------------------------------------
function rupaBenda(id, g) { // true when this thing has a painted picture
  const jenis = id.replace(/\d/, ''), no = +id.slice(-1) || 0, tambah = (n, h, u, v, w, o) => { const q = papanBenda(n, h, o); q.position.set(u, v, w); q.userData.y0 = v; q.userData.f = u * 3 + no; g.add(q); return q; };
  if (jenis === 'mata') { tambah('mata#' + no % 3, [1.5, 1.25, 1.25][no % 3], 0, .02, 0, { halo: '#4a8cff', terang: .5, kaki: 1, miring: [.35, -.3, .3][no % 3] }).userData.diam = 1; alasSinar(g, 0, .05, 1.1, '#3f7dff'); }
  else if (jenis === 'kaca' || jenis === 'serpih') { const c = jenis === 'kaca' ? '#7fe9ff' : '#ffb445'; tambah(jenis, .98, 0, .86, 0, { halo: c }); tambah(jenis, .5, .52, .5, .12, { miring: -.5 }); tambah(jenis, .42, -.46, .46, .16, { miring: .6, balik: 1 }); alasSinar(g, 0, .05, 1.2, c); }
  else if (jenis === 'palu') { tambah('palu', 1.15, 0, .52, 0, { halo: '#ffb060', terang: .4 }).userData.diam = 1; alasSinar(g, 0, .05, .9, '#ff9a40'); } else return false;
  g.userData.fig = 1; return true;
}
function bendaDraw(q, t) { // called for each thing that is shown
  for (const m of q.g.children) if (m.ganti && !m.userData.diam) m.position.y = m.userData.y0 + Math.sin(t * 1.7 + m.userData.f) * .08; if (vr() < .035 && Math.abs(q.x - look.x) < 12) burst(q.x + (vr() - .5) * .9, .3 + vr() * 1.1, q.z + .2, 1, q.id[0] === 's' || q.id === 'palu' ? '#ffd890' : '#a8e8ff', .4, { g: -.8, l: .9 });
}
const JATUHAN = []; function jatuhanDraw() { // coins turn in the air; food and flasks bob
  for (let i = 0; i < 16; i++) { const d = DROP[i]; let q = JATUHAN[i]; if (!d) { if (q) q.visible = false; continue; } if (!q) { q = JATUHAN[i] = papanBenda('keping', 1, { halo: '#ffc94a', terang: .5 }); SC.add(q); } const id = d.item || 'keping'; q.ganti(id); q.visible = true; q.scale.setScalar(d.item ? .62 : .4); q.position.set(d.x, d.y + (d.item ? .34 : .24) + Math.sin(d.t * 5) * .06, d.z); q.putar(d.item ? 0 : d.t * 5); }
}
