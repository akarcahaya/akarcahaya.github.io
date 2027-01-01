// PROTOTYPE - NOT FOR PRODUCTION
// What gives way: trees and bushes are walked through, their leaves part, rustle and fall; small stones are stepped on.
// Big stones, chests and ruins are in benda.js; cliffs and houses still stop the body. In a scene, green that stands before the camera bends out of the picture.
'use strict';
const lunak = q => { q.lewat = 1; SOLID.push(q); }; // a soft thing keeps its place on the map, but nobody bumps into it
const lunakkan = f => function (S, x, z, ...a) { // a tree: its trunk no longer blocks
  const n = SOLID.length, m = S.children.length, r = f(S, x, z, ...a); for (let i = n; i < SOLID.length; i++) { const q = SOLID[i]; q.lewat = 1; (A.batang ||= []).push([q[0], q[1], q[2]]); } for (let i = m; i < S.children.length; i++) { const o = S.children[i]; o.userData.lewat = 1; if (o.material === M_.bark) o.material = kulitPohon(); } return r;
};
const kulitPohon = () => { if (M_.pohon) return M_.pohon; const m = M_.pohon = M_.bark.clone(); m.onBeforeCompile = s => { thin(s); s.uniforms.uF = DEPAN; s.uniforms.uW = WIND; s.uniforms.uAn = { value: ANGIN_ }; s.vertexShader = 'uniform vec4 uF;uniform float uW;uniform vec2 uAn;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvec3 ip=(modelMatrix*vec4(position,1.)).xyz;' + LIPAT + 'transformed.y-=tb*9.;transformed.x+=' + POHON_AYUN + ';'); }; m.customProgramCacheKey = () => 'pohon'; return m; };
tree = lunakkan(tree); pinus = lunakkan(pinus); pohonMati = lunakkan(pohonMati); pohonGugur = lunakkan(pohonGugur); pohonMusim = lunakkan(pohonMusim);
// ---- small stones ---------------------------------------------------------------------------------------------------
const naikBatu = (x, z) => { let h = 0; for (const [a, b, r, t, w, datar] of A.kerikil || []) { const u = (x - a) / r, v = (z - b) / (w || r * .8), d = u * u + v * v; if (d < 1) h = Math.max(h, t * (datar ? Math.min(1, (1 - d) * 2.6) : Math.sqrt(1 - d))); } for (const [a, b, c] of A.kayu || []) if (Math.abs(x - a) < .95 && z > b - .1 && z < c) h = Math.max(h, .12); return h; };
const angkat = (o, dt) => { const k = o.y > .05 ? 0 : state.area === 'selat' ? .32 : naikBatu(o.x, o.z); return o.bt = o.bt === undefined ? k : o.bt + (k - o.bt) * Math.min(1, dt * 16); }; // the body rises on the stone and comes down behind it
// ---- trunks: who passes in front of one is drawn in front of it, never cut by it ----------------------------------------
const kedepan = (o, dt) => { let k = 0; for (const [x, z, r] of A.tiang ? (A.batang || []).concat(A.tiang) : A.batang || []) { const a = Math.abs(o.x - x), b = o.z - z; if (a < r + .5 && b > -.24 && b < .5) k = Math.max(k, (.5 - b) * Math.min(1, (r + .5 - a) * 3)); } return o.mj = o.mj === undefined ? k : o.mj + (k - o.mj) * Math.min(1, dt * 18); };
function sentuhPohon(v) { // a shoulder against the trunk: the whole crown answers
  const t = (A.batang || []).find(q => Math.hypot(H.x - q[0], (H.z - q[1]) * 1.2) < q[2] + .12) || null; if (t === sentuhPohon.t) return; sentuhPohon.t = t; if (!t || v < .7) return;
  const c = A.leafy || '#a9a04a', n = tune.daun * (H.run ? 6 : 4); mark(t[0], t[1], 1.7, .8, 1.5); sfx('rustle'); pukulKayu(t[0], t[1]); for (let i = 0; i < n; i++) burst(t[0] + (vr() - .5) * 2.4, 1.7 + vr() * 1.3, t[1] + .2 + (vr() - .3), 1, c, .5, { g: 1.1, l: 1.8, s: 5 }); if (H.run) shake = Math.max(shake, .05);
}
