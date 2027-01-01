// PROTOTYPE - NOT FOR PRODUCTION
// Softer shapes and a wind that touches everything, normal graphics only: worn edges on stone and timber, rounder rocks, moss that swells,
// cloth, lamps and crowns that each move to a beat of their own, and grass that stays down for a while where somebody walked.
'use strict';
const ANGIN_ = new D3.Vector2(1, 0), JEJAK_N = 8; // x: is there wind, y: kept for the grass (1 where trails are drawn)
const halusKini = () => !mutu.rendah; // shapes are made when a land is built, so a change of graphics shows at the next visit
// ---- worn edges -------------------------------------------------------------------------------------------------------
function tumpul(g, c) { // a box whose edges are cut and shaded round. It must still be the plain box of 24 corners, its picture already laid on
  const P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, p = [], n = [], u = [], I = [], di = {}, V = (x, y, z, a, b, d, s, t) => { p.push(x, y, z); n.push(a, b, d); u.push(s, t); return p.length / 3 - 1; };
  const K = i => [P.getX(i), P.getY(i), P.getZ(i)], tanda = q => q.map(v => v > 0 ? 1 : 0).join('');
  for (let f = 0; f < 6; f++) { const a = f * 4, Q = [0, 1, 2, 3].map(i => K(a + i)), sumbu = [0, 1, 2].find(k => Math.abs([N.getX(a), N.getY(a), N.getZ(a)][k]) > .5), lu = Math.hypot(...Q[0].map((v, k) => v - Q[1][k])), lv = Math.hypot(...Q[0].map((v, k) => v - Q[2][k])), cu = Math.min(c, lu * .32) / lu, cv = Math.min(c, lv * .32) / lv;
    for (let i = 0; i < 4; i++) { const hu = i ^ 1, hv = i ^ 2, q = Q[i].map((v, k) => v + (Q[hu][k] - v) * cu + (Q[hv][k] - v) * cv), s = [U.getX(a + i), U.getY(a + i)], m = (h, k, w) => ((k ? U.getY(a + h) : U.getX(a + h)) - s[k]) * w; di[tanda(Q[i]) + sumbu] = [V(...q, N.getX(a), N.getY(a), N.getZ(a), s[0] + m(hu, 0, cu) + m(hv, 0, cv), s[1] + m(hu, 1, cu) + m(hv, 1, cv)), s]; }
    I.push(a, a + 2, a + 1, a + 2, a + 3, a + 1); }
  const tri = (a, b, d, arah) => { const q = k => [p[k * 3], p[k * 3 + 1], p[k * 3 + 2]], A_ = q(a), B = q(b), C = q(d), x = B.map((v, i) => v - A_[i]), y = C.map((v, i) => v - A_[i]), z = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]]; if (z[0] * arah[0] + z[1] * arah[1] + z[2] * arah[2] < 0) I.push(a, d, b); else I.push(a, b, d); };
  for (let e = 0; e < 3; e++) for (const s of [0, 1]) for (const t of [0, 1]) { const a = (e + 1) % 3, b = (e + 2) % 3, sudut = k => { const q = [0, 0, 0]; q[e] = k; q[a] = s; q[b] = t; return q.join(''); }, arah = [0, 0, 0]; arah[a] = s * 2 - 1; arah[b] = t * 2 - 1; const L = [0, 1].map(k => { const [i, uv] = di[sudut(k) + a], [j] = di[sudut(k) + b]; return [i, V(p[j * 3], p[j * 3 + 1], p[j * 3 + 2], n[j * 3], n[j * 3 + 1], n[j * 3 + 2], uv[0], uv[1])]; }); tri(L[0][0], L[1][0], L[1][1], arah); tri(L[0][0], L[1][1], L[0][1], arah); }
  for (const k of ['000', '001', '010', '011', '100', '101', '110', '111']) tri(di[k + 0][0], di[k + 1][0], di[k + 2][0], [...k].map(v => v * 2 - 1));
  const r = new D3.BufferGeometry(); r.setAttribute('position', new D3.Float32BufferAttribute(p, 3)); r.setAttribute('normal', new D3.Float32BufferAttribute(n, 3)); r.setAttribute('uv', new D3.Float32BufferAttribute(u, 2)); r.setIndex(I); r.userData.padat = posisiPolos(g); return r;
}
const posisiPolos = g => { const q = g.index ? g.toNonIndexed() : g; return q.attributes.position; }; // bodies still meet the plain shape, so nobody can walk anywhere else than with light graphics
function sudutHalus(g, w, h, d, m) { // only where it can be seen: not the thin laths, not the thousands of small bricks, not what shines by itself
  if (m && m.isMeshBasicMaterial || !halusKini()) return g; const s = [w, h, d].sort((a, b) => a - b); if (s[0] < .1 || s[1] < .15 || m === B_.abu && s[1] < .47 || m === B_.jerami) return g; return tumpul(g, Math.max(.022, Math.min(.085, s[0] * .2)));
}
function bulatkan(g, k = .6) { // rocks: the facets stay, but the light runs round them
  const P = g.attributes.position, N = g.attributes.normal, J = new Map(), key = i => [P.getX(i), P.getY(i), P.getZ(i)].map(v => Math.round(v * 500)).join(); for (let i = 0; i < P.count; i++) { const q = key(i), v = J.get(q) || [0, 0, 0]; v[0] += N.getX(i); v[1] += N.getY(i); v[2] += N.getZ(i); J.set(q, v); }
  for (let i = 0; i < P.count; i++) { const v = J.get(key(i)), l = Math.hypot(...v) || 1, x = N.getX(i) * (1 - k) + v[0] / l * k, y = N.getY(i) * (1 - k) + v[1] / l * k, z = N.getZ(i) * (1 - k) + v[2] / l * k, q = Math.hypot(x, y, z) || 1; N.setXYZ(i, x / q, y / q, z / q); } return g;
}
function bantalLumut(S, x, y, z, r, s = 1, m = B_.lumut) { // a cushion of moss: a low dome with a ragged rim
  const g = new D3.SphereGeometry(r, 9, 4, 0, 6.2832, 0, 1.5708), P = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < P.count; i++) { const a = P.getX(i), b = P.getZ(i), k = .72 + vn(a / r * 1.7 + s * 5, b / r * 1.7 + s, 9) * .6; P.setXYZ(i, a * k, P.getY(i) * .42 * k, b * k); U.setXY(i, a * .8 + s, b * .8); } g.computeVertexNormals(); const q = put(S, g, m, 0); q.userData.lewat = 1; q.position.set(x, y, z); return q;
}
function batuTegak(S, x, z, h, rz, ry, c = '#55e6ff') { // an old standing stone: leaning, broken off on top, moss on its head, one thin line that still glows
  if (!halusKini()) { const q = box(S, x, .55, z, .3, h, .26, M_.stone, { v: 1, rz, ry }); return q; } bahanRumah(); const s = Math.abs(x * 3.1 + z * 1.7), g = new D3.CylinderGeometry(.15, .21, h, 7, 4), P = g.attributes.position, U = g.attributes.uv;
  for (let i = 0; i < P.count; i++) { const a = P.getX(i), y = P.getY(i), b = P.getZ(i), k = .84 + dn(Math.atan2(a, b) * .9 + s, y * 2.2, 5) * .34, t = y > h * .45 ? (a * .9 + b * .4) * .8 : 0; P.setXYZ(i, a * k, y + t, b * k * .85); U.setXY(i, U.getX(i) * .8 + s, y / 1.6); } const q = put(S, bulatkan(hitungSisi(g.translate(0, h / 2 - .57, 0)), .45), M_.stone), dulu = new D3.BoxGeometry(.3, h, .26); q.geometry.userData.padat = posisiPolos(dulu); q.position.set(x, .55, z); q.rotation.set(0, ry, rz);
  const kx = x - Math.sin(rz) * h, l = bantalLumut(S, kx, h - .05, z, .2, s); l.rotation.z = rz; bantalLumut(S, x + .16, -.01, z + .1, .26, s + 2); const r = put(S, new D3.PlaneGeometry(.035, h * .42), glowM(c, 1.2), 0); r.position.set(x - Math.sin(rz) * h * .5, h * .5, z + .185); r.rotation.z = rz; return q;
}
const hitungSisi = g => { const q = g.index ? g.toNonIndexed() : g; q.computeVertexNormals(); return q; };
// ---- the wind ---------------------------------------------------------------------------------------------------------
// ayun (x, y, z): how far along its own face, how far up and down, and which beat. A lamp swings from its hook: x is how far below it hangs.
const TIUP = { kain: 'float h_=(.62+.38*sin(uWa*.39+ayun.z*1.7))*uAn.x;float r_=.7*sin(uWa*(1.7+fract(ayun.z*.37))+ayun.z*2.4+position.x*2.6-position.y*2.1)+.3*sin(uWa*4.1+ayun.z*1.3+position.x*5.);transformed+=(objectNormal*ayun.x*.3+vec3(0.,ayun.y*.17,0.))*h_*r_;',
  gantung: 'float a_=(.24+.1*sin(uWa*.31+ayun.z))*sin(uWa*(1.5+.5*fract(ayun.z*.61))+ayun.z*3.1)*uAn.x;transformed.x+=ayun.x*a_;transformed.y+=ayun.x*a_*a_*.5;' }, LAMBAI_ = new Map();
function tiupkan(s, j) { s.uniforms.uWa = WIND; s.uniforms.uAn = { value: ANGIN_ }; s.vertexShader = 'attribute vec3 ayun;uniform float uWa;uniform vec2 uAn;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n{' + TIUP[j] + '}'); }
function bahanTiup(m, j) { // the same stuff, but the wind can take it
  const k = m.uuid + j; if (LAMBAI_.has(k)) return LAMBAI_.get(k); const q = m.clone(), dulu = m.onBeforeCompile === BIASA ? tipis : m.onBeforeCompile; if (m.defines) q.defines = { ...m.defines }; q.ayun = j; q.onBeforeCompile = (s, r) => { dulu.call(q, s, r); tiupkan(s, j); }; q.customProgramCacheKey = () => 'tiup' + j + dulu.toString().length; LAMBAI_.set(k, q); return q;
}
function beriAyun(o, j, f) { // f(x, y, z) gives the three numbers for a corner of the piece
  const P = o.geometry.attributes.position, a = new Float32Array(P.count * 3); for (let i = 0; i < P.count; i++) a.set(f(P.getX(i), P.getY(i), P.getZ(i), i), i * 3); o.geometry.setAttribute('ayun', new D3.BufferAttribute(a, 3)); o.material = bahanTiup(o.material, j); return o;
}
const irama_ = (x, z) => Math.floor(Math.abs(Math.sin(x * 12.9898 + z * 78.233) * 43758.5) % 29); // its own beat, from where it stands
const POHON_AYUN = 'clamp((ip.y-1.1)*.06,0.,.19)*uAn.x*(.7*sin(uW*1.07+ip.x*.21+ip.z*.33)+.3*sin(uW*2.3+ip.x*.5))'; // trunk and crown lean together
// ---- where somebody walked ------------------------------------------------------------------------------------------------
let BEKAS_R = [];
function jejakRumput(dt, T, n0) { // the last steps of the hero, slowly standing up again
  for (const q of BEKAS_R) q.t += dt; BEKAS_R = BEKAS_R.filter(q => q.t < tune.rumput_rebah); const a = BEKAS_R[BEKAS_R.length - 1]; if (ANGIN_.y && !(H.y > .2) && (!a || Math.hypot(a.x - H.x, a.z - H.z) > .5)) { BEKAS_R.push({ x: H.x, z: H.z + .06, t: 0 }); if (BEKAS_R.length > JEJAK_N) BEKAS_R.shift(); }
  for (let i = 0; i < JEJAK_N; i++) { const q = BEKAS_R[i]; if (q) T[n0 + i].set(q.x, q.z, tune.sibak * 1.15, .95 * (1 - q.t / tune.rumput_rebah)); else T[n0 + i].w = 0; }
}
function aturAngin(on) { ANGIN_.set(on ? 1 : 0, on ? 1 : 0); if (!on) BEKAS_R = []; }
