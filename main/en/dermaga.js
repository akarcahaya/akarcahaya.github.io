// PROTOTYPE - NOT FOR PRODUCTION
// Dermaga Garam: a fishing village where the sea stands a little higher every night. The sailing boat goes there from the beach below the home village.
// The tide comes in and goes out over the lower half of the land. Heavy armour wades slowly, Nira does not. Three sluice gates want one of the two, or both.
'use strict';
const ASIN_ = 'Mbok Asin', JALA_ = 'Jala', RIAK_ = 'Riak', KARANG_ = 'Grandpa Karang', SLUIS_ = [[-9.4, 9.2], [4.2, 9.8], [17.2, 9]];
LANDS.dermaga = {
  name: 'Salt Pier', sub: 'The water rises a little every night', seed: 8101, bio: 'embun', w: 25, z0: -6, z1: 13, build: S => bangunDermaga(S),
  gold: ['#33433c', '#4a5b4b', '#697257', '#8b8a64', '#aba078', '#c8b88e', '#dfd0a8', '#f3e8c8'], dirt: ['#6a5a4c', '#8a7660', '#a99274', '#c6ae8a', '#dcc8a2', '#f0e2c0'], cliff: ['#3b3a40', '#55525a', '#726c70', '#918884', '#b1a69a', '#d2c6b2'], tandus: .13, laut: 9.6, kayu: [[-21.6, 9.8, 17.8], [-2, 10.7, 17.4], [12.4, 10.4, 19.4]],
  sun: ['#ffc793', 4], sky: ['#a9c8dc', '#5c6270', 1.8], back: '#5f8494', haze: [.36, .4, .42], shaft: [1, .8, .55], fog: .12, mote: [1.6, 1.5, 1.2], leafy: '#cfe0a0',
  ponds: [], paths: [[[-23, 10.4], [-19, 7.4], [-13, 5.2], [-5, 5], [4, 5.4], [12, 4.8], [22, 5]], [[-11, 5], [-9.4, 8.4]], [[4, 5.4], [4.2, 9]], [[15, 4.9], [17.2, 8.2]]],
  exits: [], start: [-19.4, 8.6], bare: [[-18.4, 3.4, 1.5], [-9.4, 9, 1.6], [4.2, 9.6, 1.6], [17.2, 8.8, 1.6], [-3, 0, 3.4], [10.6, -.6, 3]],
  keep: [[-18.4, 3.4, 2.8], [-9.4, 9, 2.6], [4.2, 9.6, 2.6], [17.2, 8.8, 2.6], [-20, 9.6, 3.4], [-13, 1, 3.6], [-3, 0, 4], [10.6, -.6, 3.6], [-12, 5.4, 2.4], [22.6, -1.6, 2], [1.6, -3.6, 1.8], [-22.4, -2.8, 2], [21.8, 7.4, 1.8]],
  packs: [{ x: 7, z: 1.6, of: ['pintuan', 'belutjala'], when: () => state.f.dermaga1 }, { x: 18.6, z: 1, of: ['botolan', 'botolan', 'lenteraan'], when: () => state.f.dermaga1 }, { x: 11.4, z: 9.6, of: ['belutjala', 'lenteraan', 'belutjala'], when: () => state.f.dermaga1 }],
  wild: 12.2, chests: [[22.6, -1.6], [-22.4, -2.8]], lore: [[1.6, -3.6], [21.8, 7.4]],
};
TINGKAT.dermaga = 31; FIRE.dermaga = [-18.4, 3.4]; THINGS.dermaga = []; PLACES.push(['dermaga', 'Salt Pier', 15, 74.5]);
LORE.dermaga = ['The lines on this post are carved every morning by a different hand. The lowest is knee high. The highest is still wet.', 'Oath of the southern Keepers: the sea may come, the sea may go. (The word "go" has been scratched until it is almost gone.)'];
FIND.dermaga = ['kalungkerang', 'pedanggaram'];
Object.assign(BARANG, {
  kalungkerang: { k: 'aksesori', n: 'Shell Necklace', d: () => 'Hold it to your ear and you hear someone counting waves. They have never finished.', mpt: () => tune.kerang_mpt, def: () => tune.kerang_def },
  pedanggaram: { k: 'senjata', n: 'Salt Sword', d: () => 'Its crystals grow back every time they crack. Do not lick it.', atk: () => tune.garam_atk, wait: () => tune.garam_wait, blade: [190, .18, 1.3], arc: [1.6, 2.2, 2.4] },
});
STORY2.push(['dermaga0', 'Sail to the Salt Pier'], ['dermaga1', 'The sea rises every night'], ['dermagausai', 'Three sluice gates open again']);
// ---- the tide -------------------------------------------------------------------------------------------------------------
const jalaLaju = () => H.jala > 0 ? tune.jala_lambat : 1, pintuBuka = () => [0, 1, 2].filter(i => state.f['pintu' + i]).length, LAUT = { t: 0, z: 13.4, naik: 0, lama: 0 };
const pasangKe = () => 7.6 + pintuBuka() * 1.5, terendam = (x, z) => state.area === 'dermaga' && z > LAUT.z + .3 && !diKayu(x, z) || dalamAir(x, z) || arusDi(x, z), lajuPasang = () => terendam(H.x, H.z) && !H.k && !H.air ? tune.pasang_lambat * jalaLaju() : jalaLaju(); // how far in it comes: every open gate holds back a part
function lautStep(dt) {
  LAUT.t += dt; const u = LAUT.t / tune.pasang_lama * 6.283, k = halus(Math.max(0, Math.min(1, .5 - Math.cos(u) * .85))), z = lerp(13.4, pasangKe(), k), naik = z < LAUT.z - 1e-4 ? 1 : 0; LAUT.z = z; if (naik && !LAUT.naik && dt) { sfx('dodge', { x: H.x, z: 12 }); if (state.f.dermaga1 && !state.f.dermagausai && LAUT.lama++ < 2) banner('High tide', 'Heavy armour slows down in the water. Nira does not'); } LAUT.naik = naik;
  if (mutu.rendah && terendam(H.x, H.z) && H.moving && vr() < dt * 16) burst(H.x, .12, H.z + .1, 3, '#d8fbff', 1.5, { l: .4, g: 5 });
}
const AIRLAUT_ = { uW: WIND, uG: { value: 13.4 } };
function airLaut(S, y, z0, z1) {
  const g = new D3.PlaneGeometry(74, z1 - z0); g.rotateX(-Math.PI / 2); const m = new D3.Mesh(g, new D3.ShaderMaterial({ uniforms: AIRLAUT_, transparent: true, depthWrite: false, blending: D3.CustomBlending, blendSrcAlpha: D3.ZeroFactor, blendDstAlpha: D3.OneMinusSrcAlpha, vertexShader: 'varying vec3 vP;void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader: `varying vec3 vP;uniform float uW,uG;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=floor(vP.xz*14.)/14.;float w=floor(uW*7.)/7.,e=p.y-uG+(n(vec2(p.x*.55,w*.35))-.5)*1.3+(n(p*2.3+w*.3)-.5)*.35;if(e<0.)discard;float d=clamp(e/6.,0.,1.),k=floor((n(p*vec2(.9,2.2)+vec2(w*.25,-w*.5))+d*.8)*5.)/5.;vec3 c=mix(vec3(.1,.34,.36),vec3(.012,.1,.17),clamp(d+k*.3-.2,0.,1.));c=mix(c,vec3(.2,.5,.5),step(.8,n(p*vec2(1.4,3.6)+vec2(w*.5,w*.2)))*.55);float s=n(p*vec2(4.,11.)+w*2.);if(s>.85&&h(floor(p*3.)+floor(w*2.))>.45)c=vec3(1.7,1.4,1.);float b=step(e,.16)+step(abs(e-.62-.2*sin(w*2.+p.x)),.06)*.7;c=mix(c,vec3(.95,1.05,1.),clamp(b,0.,1.));gl_FragColor=vec4(c,clamp(.5+d*1.6+b*.4,0.,.97));}` })); m.position.set(0, y, (z0 + z1) / 2); m.renderOrder = 1; m.userData.live = 1; S.add(m); return m;
}
function lautGerak(S, y, z0, z1) { const G = new D3.Group(); G.isi = airLaut(G, 0, z0, z1); G.position.y = y; G.userData.live = 1; S.add(G); return G; } // a sea that rises: in a group, because meshes that stand alone in a land are frozen
// ---- what the village is made of ----------------------------------------------------------------------------------------------
function rumahPanggung(S, x, z, y, ry, seed, solid) { // a fisher's house on six legs
  const R = new Rakit(S, x, z, ry, 1, seed), H_ = .8, W_ = 2.7, D_ = 2, T_ = 1.7; R.G.position.y = y; for (const a of [-1, 0, 1]) for (const b of [-1, 1]) R.beam('balok', [a * W_ * .46, -.3, b * D_ * .45], [a * W_ * .45, H_, b * D_ * .43], .17); R.box('papan', 0, H_, .16, W_ + .5, .12, D_ + .7, { v: 1 }); R.box('papan', 0, H_ + T_ / 2, 0, W_, T_, D_, { v: 1 });
  for (const a of [-1, 1]) for (const b of [-1, 1]) R.beam('balok', [a * W_ / 2, H_, b * D_ / 2], [a * W_ / 2, H_ + T_ + .1, b * D_ / 2], .16); R.door(-.5, H_ + .06, D_ / 2 + .02, .72, 1.25); R.window(.72, H_ + .98, D_ / 2 + .02, .55, .5); R.gable('papan', 0, H_ + T_, D_ / 2 - .06, W_, 1.05, .08); for (const s of [0, 1]) R.at(0, H_ + T_ + 1.2, 0, 0, s * Math.PI, -.66, () => R.thatch(2.05, D_ + 1)); for (let i = 0; i < 4; i++) R.box('papan', -.5, .14 + i * .19, D_ / 2 + 1.02 - i * .17, .8, .07, .24); R.lamp(.2, H_ + 1.3, D_ / 2 + .16); R.done(); if (solid) SOLID.push([x, z, 1.7, 1.25]);
}
function jemuranIkan(S, x, z, ry, i) { // fish on a line
  const R = new Rakit(S, x, z, ry, 1, 60 + i); for (const s of [-1, 1]) { R.beam('balok', [s * 1.1, 0, -.3], [s * 1, 1.5, 0], .09); R.beam('balok', [s * 1.1, 0, .3], [s * 1, 1.5, 0], .09); } R.beam('balok', [-1.25, 1.46, 0], [1.25, 1.46, 0], .07); for (let k = 0; k < 7; k++) { const a = -.84 + k * .28; R.box('besi', a, 1.36, 0, .02, .16, .02); R.ball('putih', a, 1.08, .01, .1, { n: 6, s: [.62, 2.1, .4] }); R.box('putih', a, .82, .01, .15, .09, .03, { rz: .78 }); } R.done(); SOLID.push([x, z, 1.15, .35]);
}
let KELAPA_ = null; const daunKelapa = () => KELAPA_ ||= pal(['#16382e', '#22563f', '#3a7a4a', '#5f9c52', '#93bd62', '#cfdc8a']);
function kelapa(S, x, z, h, i) { // a palm that the wind has bent
  const y = tierY(x, z), a = (i % 2 ? 1 : -1) * (.5 + dr() * .5), T = [x + a, y + h, z + .1]; put(S, tube([[x, y - .2, z], [x + a * .15, y + h * .5, z], T], [.2, .14, .1], 8, { rough: .12 }), M_.bark); for (let k = 0; k < 7; k++) { const q = k / 7 * 6.283 + dr() * .4, c = Math.cos(q), s = Math.sin(q); foliage(S, [[T[0] + c * .55, T[1] + .1, T[2] + s * .4, .52, .16, .3], [T[0] + c * 1.15, T[1] - .16, T[2] + s * .8, .46, .2, .26]], daunKelapa(), 9, .42); } if (!y) SOLID.push([x, z, .34, .3]);
}
// Salt: crust that has cracked into plates while it dried, furrows from the rake, brine that still mirrors the sky, and heaps of grains
const GARAM_W = ['#6f7691', '#8f95aa', '#adb1be', '#c9c9cb', '#dfdbd3', '#f4f0e8']; let GUNDUKM_ = null;
const bahanGundukGaram = () => GUNDUKM_ ||= (m => { m.color.set('#c9c6cc'); m.flatShading = true; return kilapkan(m, .5); })(L(tex(64, 64, B => { for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const g = h2(x, y, 21), [, e] = cell(x / 7, y / 6, 31), b = h2(x >> 1, y >> 1, 22); B.d[y * 64 + x] = g > .965 && y < 50 ? col('#ffffff') : pick(GARAM_W, 3.9 - Math.pow(y / 64, 2.2) * 2.8 + (vn(x / 6, y / 8, 5) - .5) * 2.2 + (b - .5) * 1.7 + (g - .5) * .9 + (e < .09 ? -1.5 : e > .4 ? .7 : 0)); } }, { mip: 1, wrap: D3.RepeatWrapping })));
function lantaiGaram(w, d, s) { // one picture for the whole pan: each of its six beds is in another state of drying
  const k = 20, W = Math.round(w * k), T = Math.round(d * k); return tex(W, T, B => { for (let y = 0; y < T; y++) for (let x = 0; x < W; x++) {
    const i = Math.min(2, x / W * 3 | 0), j = Math.min(1, y / T * 2 | 0), m = KERING_G[s % 2][i + j * 3], u = (x / W * 3 - i) * 2 - 1, v = (y / T * 2 - j) * 2 - 1, tepi = Math.max(Math.abs(u), Math.abs(v)) + (vn(x / 4, y / 4, s) - .5) * .22, [, e] = cell(x / 9 + (vn(x / 6, y / 6, 3) - .5) * .7, y / 8 + (vn(x / 6, y / 6, 4) - .5) * .7, 14 + s), g = h2(x, y, 9 + s);
    let c = 3.5 + (vn(x / 13, y / 10, 6 + s) - .5) * 1.8 + (g - .5) * .7; if (m < 2) c = tepi > .82 ? c + .9 : 1.1 + (vn(x / 9, y / 5, 2) - .5) * 1.6 + (g > .985 ? 3 : 0); // under brine
    else if (m === 2) c += e < .07 ? 1.5 : e < .13 ? -1.3 : e > .34 ? -.35 : 0; else { const r = (y + (vn(x / 16, y / 30, 7) - .5) * 5) % 5; c += r < 1.3 ? -1.5 : r < 2.6 ? .8 : .1; } if (g > .992) c = 5; B.d[y * W + x] = pick(tepi > .8 && m >= 2 ? ['#8a7d74', '#a39686', '#bdb0a0', '#d2c8b9', '#e3dccf', '#f4f0e8'] : GARAM_W, c); } }, { mip: 1, wrap: D3.ClampToEdgeWrapping });
}
const KERING_G = [[3, 0, 3, 2, 3, 1], [3, 2, 3, 1, 3, 0]]; // 0 full of brine, 1 a last puddle, 2 cracked crust, 3 raked
function gundukGaram(S, x, z, r, h, s) { // a heap of wet grains: round on top, slumped on one side, clods and crystals in it, damp and grey at the foot
  const n = 22, m = 10, P = [], U = [], I = [], sisi = h2(s, 3) * 6.28, tinggi = b => Math.pow(Math.max(0, 1 - Math.pow(b / 1.32, 1.55)), 1.12); // b: 0 top, 1.3 foot
  for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const a = i / n * 6.2832, q = j / m, b = Math.pow(q, .8) * 1.32, c = Math.cos(a), e = Math.sin(a), t = vn(c * 1.6 + 9, e * 1.6 + q * 2.4 + 5, s) - .5, k = vn(c * 4 + 20, e * 4 + q * 7, s + 1) - .5, l = Math.max(0, Math.cos(a - sisi)) * q * (1 - q) * 4, R = r * b * (1 + t * .42 + k * .16 + l * .16), y = Math.max(0, h * tinggi(b) * (1 + t * .24 - l * .14) + k * h * .2 * (1 - q)); P.push(c * R, j === m ? -.03 : y, e * R * .9); U.push(Math.round(7 * r) * i / n, .99 - q * .97); if (i && j) { const o = j * (n + 1) + i; I.push(o - n - 2, o - n - 1, o - 1, o - 1, o - n - 1, o); } }
  const g = new D3.BufferGeometry(), A_ = (k, L, n) => g.setAttribute(k, new D3.Float32BufferAttribute(L, n)); A_('position', P, 3); A_('uv', U, 2); g.setIndex(I); g.computeVertexNormals(); g.translate(x, .05, z); put(S, g, bahanGundukGaram());
  for (let i = 0; i < 20; i++) { const a = h2(i, s, 1) * 6.283, kaki = i < 9, b = kaki ? 1.25 + h2(i, s, 2) * .45 : .25 + h2(i, s, 2) * .9, k = (kaki ? .035 : .05) + h2(i, s, 3) * .06, c = i % 3 ? new D3.DodecahedronGeometry(k, 0) : new D3.BoxGeometry(k * 1.5, k * 1.5, k * 1.5), T = c.attributes.uv; for (let v = 0; v < T.count; v++) T.setXY(v, T.getX(v) * .12 + h2(i, s, 6), (i % 4 ? .5 : .84) + T.getY(v) * .1); c.rotateX(a * 3); c.rotateZ(a * 5); c.translate(x + Math.cos(a) * r * b, .05 + (kaki ? k * .4 : h * tinggi(b) * .97), z + Math.sin(a) * r * b * .9); put(S, c, bahanGundukGaram()); }
}
function petakGaram(S, x, z, w, d) { // a salt pan of six beds between low banks
  const s = x * 3 + 70 | 0, R = new Rakit(S, x, z, 0, 1, s), g = new D3.PlaneGeometry(w, d); g.rotateX(-Math.PI / 2); g.translate(x, .035, z); const lantai = L(lantaiGaram(w, d, s % 2)); lantai.color.set('#cfccd0'); kilapkan(lantai, .3); put(S, g, lantai, 0);
  for (let i = 0; i <= 3; i++) for (const t of [-1, 1]) R.box('balok', (i - 1.5) * w / 3 + (i % 2 - .5) * .03, .07, t * d / 4, .13, .17, d / 2 + .04, { rz: (i - 1) * .02 }); for (let j = 0; j <= 2; j++) for (let i = -1; i <= 1; i++) R.box('balok', i * w / 3, .07, (j - 1) * d / 2, w / 3 + .06, .17, .13); for (let i = 0; i <= 3; i++) for (let j = 0; j <= 2; j++) R.cyl('balok', (i - 1.5) * w / 3, .1, (j - 1) * d / 2, .075, .085, .34, 7);
  const kaku = [-w * .5 + .42, d * .5 - .3]; R.beam('balok', [w * .5 - .5, .12, d * .1], [w * .5 - 1.75, .2, d * .34], .05); R.box('papan', w * .5 - 1.78, .12, d * .345, .1, .13, .62, { ry: .42, v: 1 }); R.done(); // the rake, left where the work stopped
  { const K = new Rakit(S, x + kaku[0], z + kaku[1] + .55, .4, 1, s + 4); K.cyl('jerami', 0, .2, 0, .29, .2, .36, 12); K.cyl('kulit', 0, .37, 0, .305, .305, .05, 12); K.done(); gundukGaram(S, x + kaku[0], z + kaku[1] + .55, .19, .17, s + 2); }
  const air = new D3.PlaneGeometry(w, d); air.rotateX(-Math.PI / 2); const M = airLaut(S, .052, 0, 1), q = M.material.clone(), F = q.fragmentShader, isi = KERING_G[s % 2]; M.geometry.dispose(); M.geometry = air; M.position.set(x, .052, z); q.uniforms = { uW: WIND, uA: { value: new D3.Vector4(x, z, w, d) } };
  q.fragmentShader = F.slice(0, F.indexOf('void main')).replace('uniform float uW,uG;', 'uniform float uW;uniform vec4 uA;') + `void main(){vec2 p=floor(vP.xz*16.)/16.,a=(p-uA.xy)/uA.zw+.5;vec2 k=floor(a*vec2(3.,2.)),b=abs(fract(a*vec2(3.,2.))*2.-1.);float i=k.x+k.y*3.,m=${isi.map((v, i) => `step(abs(i-${i}.),.1)*${v < 1 ? '1.' : v < 2 ? '.62' : '0.'}`).join('+')};if(m<.1)discard;float t=n(p*3.1)*.3+n(p*8.)*.1,e=m*1.06-max(b.x,b.y)*.86-t*(1.5-m*.7)+.06;if(e<0.)discard;float r=step(e,.055),w=n(p*vec2(2.,5.)+vec2(uW*.5,uW*.3));vec3 c=mix(vec3(.2,.42,.45),vec3(.07,.2,.27),clamp(e*1.6,0.,1.));c=mix(c,vec3(.62,.5,.5),.18*n(p*1.3+4.));c+=step(.8,w)*.12;c=mix(c,vec3(1.,.97,.9),r);gl_FragColor=vec4(c,mix(clamp(.42+e*.7,0.,.8),.9,r));}`; M.material = q;
  for (const [i, [a, b, r]] of [[-w * .34, -d * .24, .46], [w * .02, d * .22, .38], [w * .33, -d * .22, .52]].entries()) { gundukGaram(S, x + a, z + b, r + .08, r * 1.3, s + i); gundukGaram(S, x + a + r * 1.15, z + b + .22, r * .5, r * .62, s + i + 9); SOLID.push([x + a, z + b, r, r * .7]); }
}
function dermagaKayu(S, x, z, l) { const R = new Rakit(S, x, z, 0, 1, x + 40 | 0); for (let i = 0; i < l / .34; i++) R.box('papan', (i % 3 - 1) * .03, .1, i * .34, 1.9, .1, .31, { v: 1 }); for (let i = 0; i < l; i += 1.7) for (const s of [-1, 1]) { R.beam('balok', [s * .95, -2, i], [s * .95, .62 + (i % 2) * .1, i], .17); } R.lamp(.95, .7, l - .6); R.done(); }
function pintuAir(S, [x, z], i) { // two stone posts, a wooden gate that lifts, and a wheel
  const G = new D3.Group(), R = new Rakit(S, x, z, 0, 1, 30 + i); for (const s of [-1, 1]) { R.stones(.01, .01, 0); R.box('batu', s * 1.05, .8, 0, .46, 1.7, .6); R.box('batu', s * 1.05, 1.72, 0, .58, .18, .72); } R.box('balok', 0, 1.62, 0, 1.9, .16, .22); R.done(); const Q = new Rakit(G, 0, 0, 0, 1, 33 + i); for (let k = 0; k < 5; k++) Q.box('papan', -.62 + k * .31, .55, 0, .29, 1.15, .12, { v: 1 }); Q.box('besi', 0, .3, .08, 1.5, .08, .04); Q.box('besi', 0, .86, .08, 1.5, .08, .04); Q.done(); G.position.set(x, 0, z); G.userData.live = 1; S.add(G);
  const K = new D3.Group(), T = new Rakit(K, 0, 0, 0, 1, 36 + i); for (let k = 0; k < 8; k++) { const a = k * .785, b = a + .785; T.beam('besi', [Math.cos(a) * .42, Math.sin(a) * .42, 0], [Math.cos(b) * .42, Math.sin(b) * .42, 0], .07); if (k % 2) T.beam('balok', [0, 0, 0], [Math.cos(a) * .56, Math.sin(a) * .56, 0], .06); } T.done(); K.position.set(x, 1.62, z + .2); K.userData.live = 1; S.add(K); SOLID.push([x, z, 1.35, .36]); return { x, z, G, K, l: lampLight(S, x, 1.4, z + .9, '#7fe8ff', 0, 5) };
}
function bangunDermaga(S) {
  caps(); bahanRumah(); terrain(S); pasirLandai(S); const laut = lautGerak(S, .05, 4, 48);
  for (const [x, z, a, k] of [[-13.6, .4, .1, 1], [15.6, -3, -.12, 2]]) rumahPanggung(S, x, z, 0, a, k, 1); for (const [i, x] of [-21.5, -17, -8.4, -3.6, 5.4, 9.6, 20.4].entries()) rumahPanggung(S, x, A.z0 - 2.4 - (i % 2) * .4, 1.5, (dr() - .5) * .3, 5 + i, 0); for (const [i, x] of [-24, -13, -6, 2.4, 13, 18, 25].entries()) rumahPanggung(S, x, A.z0 - 7 - (i % 2) * .8, 3.1, (dr() - .5) * .4, 14 + i, 0);
  petakGaram(S, -3, 0, 6.2, 3.6); petakGaram(S, 10.4, -.6, 5, 3.2); for (const [i, q] of [[-8.4, 1.8, .2], [4.8, -3.6, -.1], [20.6, 3, .3]].entries()) jemuranIkan(S, ...q, i); for (const [x, a, b] of A.kayu) dermagaKayu(S, x, a, b - a);
  for (const [i, [x, z]] of [[-24, 4.6], [-15.8, -4.4], [-6.6, -4.6], [7.6, 3.2], [13.6, 7.4], [24, 3.4], [-1.4, 8]].entries()) kelapa(S, x, z, 3.4 + dr() * 1.1, i); for (const [i, x] of [-19.4, -11, 0, 7.4, 15.4, 23].entries()) kelapa(S, x, A.z0 - 1.5, 3 + dr(), i);
  for (const [x, z] of scatter(16, 1.7)) stoneAt(S, x, z, .24 + dr() * .4, x * 5 | 0); for (const [x, z] of scatter(20, 1.5)) { const q = .35 + dr() * .3; foliage(S, [[x, q * .5, z, q * 1.3, q * .6, q * .8]], daunKelapa(), 26, .5); lunak([x, z, q, q * .6]); } flowers(S, [...Array(12)].map(() => [(dr() * 2 - 1) * A.w, A.z0 + dr() * 9, 1 + dr(), 12]), ['#fff6e6', '#ffd9c0']);
  { const [x, z] = FIRE.dermaga; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; boulder(S, x + Math.cos(a) * .5, -.03, z + Math.sin(a) * .4, .14, i + 3); } const f = flame(); f.position.set(x, .68, z + .05); f.rotation.x = -.25; S.add(f); S.userData.fire = lampLight(S, x, .9, z + .3, '#ff8a35', 7, 6); SOLID.push([x, z, .5, .4]); }
  const pintu = SLUIS_.map((q, i) => pintuAir(S, q, i)), P = kapalLayar(S), P2 = kapalLayar(S); for (const [x, c] of [[-13.4, '#ffbf6a'], [15.4, '#ffbf6a'], [2, '#ffd9a0']]) lampLight(S, x, 2, 1.8, c, 7, 8); const f = finds(S); flush(S); return Object.assign(f, { dermaga: { pintu, P, P2, laut } });
}
function dermagaDraw(t, dt) { // the sea, the gates, the boat; and the boat that waits at home
  if (state.area === 'bakau') return bakauDraw(t, dt); if (state.area === 'karam' || state.area === 'mercu') return karamDraw(t, dt);
  if (state.area === 'pesisir') return pesisirDraw(t); if (state.area === 'selat') return selatDraw(t, dt); { const m = mainDi(); if (m) return m.draw(t, dt); }
  const D = WORLD.dermaga; if (!D) return; const k = halus(Math.max(0, Math.min(1, (13.35 - LAUT.z) / .8))), y = -.5 + k * .55; AIRLAUT_.uG.value = LAUT.z + .62 * (1 - k); D.laut.position.y = LAUT_DI.dermaga = y; if (!(FILM && FILM.kapal)) ayunKapal(D.P, LABUH_.dermaga, y + .16, t); ayunKapal(D.P2, LABUH_.selatan, y + .16, t + 2); // one sea: first it fills up to the rim of the land, then it comes in
  D.pintu.forEach((q, i) => { const mau = state.f['pintu' + i] ? 1 : state.f.pintu2a && i === 2 ? .45 : 0; q.u = q.u === undefined ? mau : q.u + (mau - q.u) * Math.min(1, dt * 1.4); q.G.position.y = q.u * .95; q.K.rotation.z = q.u * 7; q.l.intensity = q.u * 7; });
}
// ---- who lives there -----------------------------------------------------------------------------------------------------------
Object.assign(ORANG, { [ASIN_]: 'asin', [JALA_]: 'jala', [RIAK_]: 'riak', [KARANG_]: 'karang', Sekar: 'sekar' });
function wargaDermaga() {
  if (state.area !== 'dermaga') return; for (const [k, x, z, nama, tutur, roam] of [['asin', -11, 5.4, ASIN_, bicaraAsin], ['jala', -5.6, 4, JALA_, bicaraJala, [[-5.6, 4], [-7.6, 5.8], [.4, 4.4]]], ['riak', -16, 6.6, RIAK_, bicaraRiak, [[-16, 6.6], [-14, 4.4], [-18.6, 6.6], [-12.8, 6.8]]], ['karang', 13, 3.4, KARANG_, bicaraKarang]]) { const [a, b] = near_(x, z, .3); PEOPLE.push({ k, x: a, z: b, tx: a, tz: b, right: 1, ph: 0, wait: 2 + vr() * 4, i: 0, o: vr() * 6, tutur, roam, nama, rupa: poseDermaga, besar: .6, fig: figure('wargalaut') }); }
}
function poseDermaga(p, t) { // at work, on the way, in talk, or looking out to sea
  const k = p.k, c = (t + p.o * 3) % 16, diam = [`${k}_diam${((t / 2.7 + p.o) * 8 | 0) % 8}`], satu = (i, lean, y) => [k + i, y || 0, lean]; if (p.moving) { const i = (p.ph / 2 | 0) % 4; return [`${k}_jalan${i}`, i % 2 * .03, 0]; }
  if (SAY && ORANG[SAY.lines[SAY.i][0]] === k) return satu(SAY.lines[SAY.i][2] === 1 || SAY.lines[SAY.i][2] === 2 ? 3 : 2); if (SERBU) return satu(3); if (!diRumah(p)) return diam; if (k === 'asin') return c < 7 ? satu(0, Math.sin(t * 2.4) * .035) : diam; if (k === 'riak' && Math.hypot(p.x - H.x, p.z - H.z) < 3) return satu(2, 0, Math.abs(Math.sin(t * 5)) * .16); return !state.f.dermagausai && c > 12 ? satu(3) : diam;
}
function bicaraAsin() {
  const f = state.f, n = pintuBuka();
  if (!f.dermaga1) return talk([[ASIN_, 'You came from the north? Then the boat arrived. We sent fourteen. You are the first to answer.'], [HERO_, 'The sea will not go out. That is what was written on it.'], [ASIN_, 'It goes out. Just never as far as yesterday. Every night it climbs one finger joint. My house used to have no legs.'], [NIRA_, 'Mbok, the one who signed this bottle. Did she ever come through here?', 2], [ASIN_, 'Sekar? She lived here for three seasons. She wrote every letter in those boats. Then she went into the mangroves, and the mangroves closed behind her.', 0], [NIRA_, 'She is still alive.', 1], [ASIN_, 'Back then, yes. The way there is under water. If the three old sluice gates on the beach were opened, the water would have somewhere else to go.'], [HERO_, 'Why has nobody opened them?'], [ASIN_, 'One is too heavy. One is bound in bitter root. The last is both. And what crawls out of the water around them does not like guests.']], () => { flag('dermaga1'); save(); populate(); banner('Three sluice gates', 'Open all three while the tide is out'); });
  if (n < 3) return talk([[ASIN_, n ? `${n} open. Last night the water stopped at the third step. I counted it twice.` : 'Wait for the water to draw back first. No gate will open while the sea is leaning on it.']]);
  if (!f.dermagausai) return suratSekar();
  if (!f.surat13 && (state.suratp || []).length >= PERAHU13_.length) return talk([[HERO_, 'These are the other thirteen boats. Every one of them is still lit.'], [ASIN_, 'Thirteen... and one that arrived on its own. Fourteen.'], ['', 'Mbok Asin opens the first letter, then folds it again. She knows it by heart.'], [ASIN_, 'Now I may stop counting.']], () => { flag('surat13'); state.jp += 3; coins(600); save(); sfx('level'); banner('Fourteen boats', 'You get 3 skill points and 600 coins'); });
  talk([[ASIN_, 'Last night the water stayed where it was. People slept on floors, not on roofs. Thank you, all three of you.']]);
}
const bicaraJala = () => talk([[JALA_, state.f.dermagausai ? 'My nets are full again. As if the fish just remembered the way home.' : terendam(4.2, 9.8) ? 'Tide is in. With armour that heavy, better wait up here. Or let your friend do the walking.' : 'Tide is out now. Not for long. If you are going to the gates, do not daydream on the way.']]);
Object.assign(SALAM, { // a few words when he comes near
  asin: f => [[ASIN_, 'Careful, the planks are slippery.'], ...f.dermagausai ? [[ASIN_, 'The water is down now, child.']] : []],
  jala: f => [[JALA_, 'Mind your feet, that\'s my net!'], [JALA_, 'The wind is good today.']],
  riak: f => [[RIAK_, 'Can that armour float?'], ...f.kiru ? [[RIAK_, 'Kiru! Kiru is here!']] : []],
  karang: f => [[KARANG_, 'Sit down for a while first.'], [KARANG_, 'The sea has a long memory.']],
});
const bicaraRiak = () => talk([[RIAK_, state.f.dermagausai ? 'I have a floor again! Want to see it? It is only a floor, but it is mine.' : 'My room is on the roof now. Mbok says the other children are jealous. But there are no other children.'], ...(state.f.kiru ? [[KIRU_, 'Kirr?', 1]] : [])]);
const bicaraKarang = () => talk([[KARANG_, state.f.pintu2 ? 'The southern Keepers used to wear the same crest as you. They marched into their city, and the water went in after them.' : 'There used to be people in armour like yours in the south. They told the sea to leave every morning. One day, someone told it to stay.']]);
// ---- the three gates ------------------------------------------------------------------------------------------------------------
const RAMAI_ = [[['belutjala', 'botolan'], ['pintuan', 'lenteraan']], [['lenteraan', 'belutjala'], ['botolan', 'botolan', 'lenteraan']], [['pintuan', 'belutjala'], ['botolan', 'belutjala', 'lenteraan'], ['pintuan', 'pintuan', 'lenteraan']]];
function pintuBerbunyi(i) { flag('pintu' + i); save(); shake = .4; sfx('slam'); ringAt(SLUIS_[i][0], SLUIS_[i][1], 7, 1.1, '#8ff0ff').soft = 1; burst(SLUIS_[i][0], .8, SLUIS_[i][1] + .4, 60, '#bff6ff', 4.4, { l: .9, g: 5 }); coins(120); const n = pintuBuka(); banner(`Sluice gates open: ${n} of 3`, n > 2 ? 'Tell Mbok Asin' : 'The water now stops further from the houses'); }
function putarPintu(i) {
  const f = state.f, [x, z] = SLUIS_[i], nira = !!H.k, ganti = TOUCH_ ? 'Touch your friend\'s face to switch' : 'Press X to swap characters', no = (w, s, m) => talk([[w, s, m]], () => banner('This is a job for your friend', ganti)), jaga = then => serbu('Guard the sluice gate', x, z - 2.6, RAMAI_[i], A.wild, then);
  if (!f.dermaga1) return talk([['', 'An old sluice gate with an iron wheel. Salt has covered half of it.']]); if (terendam(x, z)) return talk([['', 'The whole sea is leaning on this gate. The wheel will not move at all. Wait for the tide to go out.']]);
  if (i === 0) { if (nira) return no(NIRA_, 'This wheel weighs more than my whole shop. This is work for someone who sleeps in armour.', 3); laku('lentera', x); return jaga(() => pintuBerbunyi(0)); }
  if (i === 1) { if (!nira) return no(HERO_, 'The root is wound right into the teeth of the wheel. If I force it, the wheel is what breaks. Nira must know this root.', 0); laku('lentera', x); return jaga(() => pintuBerbunyi(1)); }
  if (!f.pintu2a) { if (!nira) return no(HERO_, 'Bitter root again, and a bigger wheel under it. The root first.', 0); laku('lentera', x); flag('pintu2a'); sfx('fuse'); burst(x, 1, z + .3, 40, '#b8f08a', 3); return banner('The root lets go', 'Now the wheel. Switch to the Paladin before the water returns'); }
  if (nira) return no(NIRA_, 'I took care of the root. The rest is muscle.', 3); laku('lentera', x); jaga(() => pintuBerbunyi(2));
}
function suratSekar() {
  momenSurat(() => { flag('dermagausai'); state.jp += 3; coins(400); give('embun', 2); save(); sfx('level'); banner('The Salt Pier is safe', 'Another boat waits at the eastern pier. It faces south'); });
}
// ---- the boat, the next step ----------------------------------------------------------------------------------------------------
const berlayar = ke => { sfx('dodge'); if (ke === 'bakau') return travel(ke, -24, 13.4); const d = ke === 'dermaga', t = d && state.area === 'bakau'; return travel(ke, t ? 12.4 : d ? -21.6 : KAYU_P.x, t ? 16.4 : d ? 15.2 : 13.8); };
function spotsDermaga(o) {
  spotsBakau(o); spotsKaram(o);
  const f = state.f; spotsPesisir(o); if (state.area !== 'dermaga') return; o.push([-18.4, 4.1, 1.8, 'Rest', rest]); if (SERBU) return; o.push([-21.2, 16.2, 1.5, 'Go home', () => berlayar('pesisir')]); SLUIS_.forEach(([a, b], i) => { if (!f['pintu' + i]) o.push([a, b + .7, 1.9, f.dermaga1 ? 'Open the gate' : 'Look', () => putarPintu(i)], [a, b - .7, 1.7, f.dermaga1 ? 'Open the gate' : 'Look', () => putarPintu(i)]); });
}
function goalDermaga() {
  const f = state.f, D = (x, z) => ({ at: 'dermaga', x, z }); if (!f.nlatih) return null; { const g = goalKaram() || (f.arungusai ? null : goalBakau()); if (g) return g; } if (state.area !== 'dermaga') return f.dermagausai ? null : [f.dermaga0 ? 'Go back to Salt Pier with the boat at the beach' : 'Take the boat at Root Beach, south of the village', { at: 'pesisir', x: 3.4, z: 14.8 }];
  if (!f.dermaga1) return ['Talk to Mbok Asin', D(-11, 6)]; const q = SLUIS_.map((p, i) => [p, i]).filter(p => !f['pintu' + p[1]]).sort((a, b) => Math.abs(a[0][0] - H.x) - Math.abs(b[0][0] - H.x))[0]; if (q) return [`Open the sluice gate ${['that is heavy, with the Paladin', 'that is bound by roots, with Nira', f.pintu2a ? 'that is left, with the Paladin' : 'that is left, Nira first'][q[1]]} (${pintuBuka()}/3)`, D(q[0][0], q[0][1] - 1)];
  return f.dermagausai ? ['Take the boat back to the village', D(-21.4, 15.8)] : ['Tell Mbok Asin', D(-11, 6)];
}
function langkahDermaga() {
  const f = state.f; if (f.dermaga0) return 0; f.dermaga0 = 1; gather_(); LAUT.t = 0; momenTiba(() => { save(); banner('Salt Pier', 'The tide comes and goes. Watch the line of foam'); }); return 1;
}
