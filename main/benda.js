// PROTOTYPE - NOT FOR PRODUCTION
// Loose things give way: big stones, chests, crates, fallen trunks and broken walls no longer stop a body. What is low is climbed over,
// what is tall is walked through, and each of them answers: it leans towards the weight, sinks, rattles, drops grit or splinters.
// Rock that grew there, cliffs, houses and the slides that close a road still stand firm.
'use strict';
const GOYANG_N = 4, GOYANG_ = { a: { value: Array.from({ length: GOYANG_N }, () => new D3.Vector4()) }, b: { value: Array.from({ length: GOYANG_N }, () => new D3.Vector4()) } }, SALIN_ = new Map();
// m: how far it leans under a body, f: how fast it rocks, s: how much it sinks, c: what comes off it
const JENIS_BENDA = { batu: { m: .07, f: 15, s: .05, c: '#b9b09c' }, peti: { m: .1, f: 21, s: .02, c: '#a87846' }, kayu: { m: .08, f: 17, s: .05, c: '#a87846' }, dinding: { m: .05, f: 13, s: .02, c: '#c2b49c' }, salju: { m: 0, f: 12, s: .12, c: '#eef6ff' } };
function goyangBahan(m) { // the same stuff, but able to lean; what many things share is copied once, the rest is taught in place
  if (!m || m.isShaderMaterial || m.goyang) return m; const bersama = Object.values(M_).concat(Object.values(B_).flat()).includes(m); if (bersama && SALIN_.has(m)) return SALIN_.get(m);
  const q = bersama ? m.clone() : m, dulu = m.onBeforeCompile === BIASA ? tipis : m.onBeforeCompile, kunci = m.customProgramCacheKey; q.goyang = 1;
  q.onBeforeCompile = (s, r) => { dulu.call(q, s, r); s.uniforms.uGA = GOYANG_.a; s.uniforms.uGB = GOYANG_.b; s.vertexShader = `uniform vec4 uGA[${GOYANG_N}],uGB[${GOYANG_N}];\n` + s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
vec3 gp=(modelMatrix*vec4(transformed,1.)).xyz;for(int i=0;i<${GOYANG_N};i++){vec4 a=uGA[i],b=uGB[i];if(a.z<=0.)continue;vec2 e=gp.xz-a.xy,k=abs(e)/a.zw;if(max(k.x,k.y)<1.){gp.xz+=b.xy*gp.y;gp.y-=dot(b.xy,e)+b.z;break;}}mvPosition=viewMatrix*vec4(gp,1.);gl_Position=projectionMatrix*mvPosition;`); };
  q.customProgramCacheKey = () => 'goyang' + kunci.call(m) + dulu.toString().length; if (bersama) SALIN_.set(m, q); q.needsUpdate = true; return q;
}
// Everything built into S since child m0 (and into SOLID since s0) becomes loose. L: [x, z, half width, half depth, height to climb; 0 is too tall and is passed through]
function bendaLepas(S, m0, s0, L, jenis) {
  for (let i = s0; i < SOLID.length; i++) SOLID[i].lewat = 1;
  for (let i = m0; i < S.children.length; i++) { const o = S.children[i]; o.userData.lewat = 1; o.traverse(q => { if (q.isMesh && !q.isInstancedMesh && !Array.isArray(q.material)) q.material = goyangBahan(q.material); }); }
  for (const [x, z, rx, rz, h] of L) { (A.benda ||= []).push({ x, z, rx, rz, h, j: jenis, tx: 0, tz: 0, vx: 0, vz: 0, s: 0, on: 0 }); if (h) (A.kerikil ||= []).push([x, z, rx, h, rz, jenis === 'peti' ? 1 : 0]); else (A.tiang ||= []).push([x, z, rx]); }
}
const bendaDi = (x, z, k = 1) => (A.benda || []).find(b => Math.abs(x - b.x) < b.rx * k + .1 && Math.abs(z - b.z) < b.rz * k + .1) || null;
const lajuBenda = () => { const h = H.bt || 0; return h > .3 ? 1 - (1 - tune.injak_lambat) * Math.min(1, h / .7) : 1; }; // climbing over costs a little speed
function sentakBenda(b, dx, dz, v, x = H.x, z = H.z) { // a knock: it rocks away from it and something comes off
  const J = JENIS_BENDA[b.j], n = tune.goyang_benda * J.m * v * 9; b.vx += dx * n; b.vz += dz * n; if (scene !== 'play') return; const c = J.c, y = b.h || 1.3;
  burst(b.x + (x - b.x) * .5, Math.max(.15, y * .8), b.z + b.rz * .5, Math.round(tune.serpih_benda * (.5 + v * .5)), c, 1.3, { g: 6, l: .7, s: 5 }); if (!b.h) for (let i = 0; i < 4; i++) burst(b.x + (vr() - .5) * b.rx * 1.6, .9 + vr() * .6, b.z + .25, 1, c, .5, { g: 7, l: .8, s: 7 });
  if (b.j === 'salju') sfx('kaki_salju'); else if (b.j === 'batu' || b.j === 'dinding') sfx(v > 1.2 ? 'kaki_berat' : 'kaki_batu'); else { sfx('tangga_', { x: b.x, z: b.z }); if (b.j === 'peti') later(.1, () => sfx('tangga_', { x: b.x, z: b.z })); }
}
function pukulBenda(x, z) { const b = bendaDi(x, z, 1.25); if (b) sentakBenda(b, Math.sign(b.x - H.x) * .8, .3, 1.5, x, z); } // the blade goes past, the thing feels it
function bendaStep(dt) { // who stands on or in what, and how it swings back
  const A1 = GOYANG_.a.value, B1 = GOYANG_.b.value; let n = 0; if (dt > .05) dt = .05; const L = [[H, 1, H.y || 0]]; if (state && state.f.kiru) L.push([PET, .35, PET.y || 0]); for (const f of FOES) if (!f.dead && !(f.in > 0) && Math.abs(f.x - look.x) < 12) L.push([f, KIND[f.k].big ? 1.2 : .6, f.y || 0]);
  for (const b of A.benda || []) { if (Math.abs(b.x - look.x) > 14) { b.on = 0; continue; } const J = JENIS_BENDA[b.j]; let tx = 0, tz = 0, s = 0, me = 0;
    for (const [o, w, y] of L) { const u = (o.x - b.x) / b.rx, v = (o.z - b.z) / b.rz; if (y > .35 || u * u + v * v > 1.1) continue; tx += u * w; tz += v * w; s = Math.max(s, w); if (o === H) me = 1; }
    if (me && !b.on) { const v = Math.hypot(H.vx, H.vz); if (v > .4) sentakBenda(b, H.vx / (v || 1), H.vz / (v || 1), H.run || H.act === 'dodge' ? 1.5 : 1); } b.on = me;
    const k = J.m * tune.goyang_benda, w = J.f, lim = q => Math.max(-1, Math.min(1, q)); b.vx += ((lim(tx) * k - b.tx) * w * w - b.vx * w * .34) * dt; b.vz += ((lim(tz) * k * .5 - b.tz) * w * w - b.vz * w * .34) * dt; b.tx += b.vx * dt; b.tz += b.vz * dt; b.s += (Math.min(1, s) * J.s - b.s) * Math.min(1, dt * 12);
    if (n < GOYANG_N && Math.abs(b.tx) + Math.abs(b.tz) + b.s > .002) { A1[n].set(b.x, b.z, b.rx * 1.3 + .1, b.rz * 1.3 + .1); B1[n++].set(b.tx, b.tz, b.s, 0); } }
  while (n < GOYANG_N) A1[n++].set(0, 0, 0, 0);
}
// ---- what is built by a function of its own ------------------------------------------------------------------------
const ringankan = (f, L, jenis) => function (S, x, z, ...a) { const m = S.children.length, s = SOLID.length, r = f(S, x, z, ...a), q = !S.userData.flat && L(x, z, ...a); if (q) bendaLepas(S, m, s, [q], jenis); return r; };
reruntuh = ringankan(reruntuh, (x, z, len) => [x, z, len / 2 + .1, .5, 0], 'dinding');
petiAkar = ringankan(petiAkar, (x, z) => [x, z, .74, .5, .8], 'peti');
keretaLuncur = ringankan(keretaLuncur, (x, z) => [x, z, .95, .6, .42], 'kayu');
{ const dulu = gundukan; gundukan = function (S, x, y, z, rx, ry, rz) { const m = S.children.length, r = dulu(S, x, y, z, rx, ry, rz); if (!y && !semi_() && !S.userData.flat && ry > .15) bendaLepas(S, m, SOLID.length, [[x, z, rx * .95, rz * .95, ry * .8]], 'salju'); return r; }; }
