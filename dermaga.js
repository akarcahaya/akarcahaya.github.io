// PROTOTYPE - NOT FOR PRODUCTION
// Dermaga Garam: a fishing village where the sea stands a little higher every night. A small boat goes there from the pond of the home village.
// The tide comes in and goes out over the lower half of the land. Heavy armour wades slowly, Nira does not. Three sluice gates want one of the two, or both.
'use strict';
const ASIN_ = 'Mbok Asin', JALA_ = 'Jala', RIAK_ = 'Riak', KARANG_ = 'Kakek Karang', SLUIS_ = [[-9.4, 9.2], [4.2, 9.8], [17.2, 9]], PERAHU_ = { padang: [5.9, 11.1], dermaga: [-20.2, 10.9] };
LANDS.dermaga = {
  name: 'Dermaga Garam', sub: 'Airnya naik sedikit setiap malam', seed: 8101, bio: 'embun', w: 25, z0: -6, z1: 13, build: S => bangunDermaga(S),
  gold: ['#33433c', '#4a5b4b', '#697257', '#8b8a64', '#aba078', '#c8b88e', '#dfd0a8', '#f3e8c8'], dirt: ['#6a5a4c', '#8a7660', '#a99274', '#c6ae8a', '#dcc8a2', '#f0e2c0'], cliff: ['#3b3a40', '#55525a', '#726c70', '#918884', '#b1a69a', '#d2c6b2'], tandus: .13,
  sun: ['#ffc793', 4], sky: ['#a9c8dc', '#5c6270', 1.8], back: '#5f8494', haze: [.36, .4, .42], shaft: [1, .8, .55], fog: .12, mote: [1.6, 1.5, 1.2], leafy: '#cfe0a0',
  ponds: [], paths: [[[-23, 10.4], [-19, 7.4], [-13, 5.2], [-5, 5], [4, 5.4], [12, 4.8], [22, 5]], [[-11, 5], [-9.4, 8.4]], [[4, 5.4], [4.2, 9]], [[15, 4.9], [17.2, 8.2]]],
  exits: [], start: [-19.4, 8.6], bare: [[-18.4, 3.4, 1.5], [-9.4, 9, 1.6], [4.2, 9.6, 1.6], [17.2, 8.8, 1.6], [-3, 0, 3.4], [10.6, -.6, 3]],
  keep: [[-18.4, 3.4, 2.8], [-9.4, 9, 2.6], [4.2, 9.6, 2.6], [17.2, 8.8, 2.6], [-20, 9.6, 3.4], [-13, 1, 3.6], [-3, 0, 4], [10.6, -.6, 3.6], [-12, 5.4, 2.4], [22.6, -1.6, 2], [1.6, -3.6, 1.8], [-22.4, -2.8, 2], [21.8, 7.4, 1.8]],
  packs: [{ x: 7, z: 1.6, of: ['pintuan', 'belutjala'], when: () => state.f.dermaga1 }, { x: 18.6, z: 1, of: ['botolan', 'botolan', 'lenteraan'], when: () => state.f.dermaga1 }, { x: 11.4, z: 9.6, of: ['belutjala', 'lenteraan', 'belutjala'], when: () => state.f.dermaga1 }],
  wild: 12.2, chests: [[22.6, -1.6], [-22.4, -2.8]], lore: [[1.6, -3.6], [21.8, 7.4]],
};
TINGKAT.dermaga = 31; FIRE.dermaga = [-18.4, 3.4]; THINGS.dermaga = []; PLACES.push(['dermaga', 'Dermaga Garam', 36, 93]); TO_.dermaga = 'tempat_dermaga';
LORE.dermaga = ['Garis pada tiang ini digores setiap pagi oleh orang yang berbeda. Garis paling bawah tingginya selutut. Garis paling atas masih basah.', 'Sumpah para Penjaga selatan: laut boleh datang, laut boleh pergi. (Kata "pergi" digores sampai hampir hilang.)'];
FIND.dermaga = ['kalungkerang', 'pedanggaram'];
Object.assign(BARANG, {
  kalungkerang: { k: 'aksesori', n: 'Kalung Kerang', d: () => 'Kalau ditempelkan ke telinga, terdengar seseorang menghitung ombak. Ia belum pernah selesai.', mpt: () => tune.kerang_mpt, def: () => tune.kerang_def },
  pedanggaram: { k: 'senjata', n: 'Pedang Garam', d: () => 'Kristalnya tumbuh lagi setiap kali retak. Jangan dijilat.', atk: () => tune.garam_atk, wait: () => tune.garam_wait, blade: [190, .18, 1.3], arc: [1.6, 2.2, 2.4] },
});
STORY2.push(['dermaga0', 'Berlayar ke Dermaga Garam'], ['dermaga1', 'Laut naik setiap malam'], ['dermagausai', 'Tiga pintu air terbuka lagi']);
// ---- the tide -------------------------------------------------------------------------------------------------------------
const jalaLaju = () => H.jala > 0 ? tune.jala_lambat : 1, pintuBuka = () => [0, 1, 2].filter(i => state.f['pintu' + i]).length, LAUT = { t: 0, z: 13.4, naik: 0, lama: 0 };
const pasangKe = () => 7.6 + pintuBuka() * 1.5, terendam = (x, z) => state.area === 'dermaga' && z > LAUT.z + .3 || dalamAir(x, z) || arusDi(x, z), lajuPasang = () => terendam(H.x, H.z) && !H.k && !H.air ? tune.pasang_lambat * jalaLaju() : jalaLaju(); // how far in it comes: every open gate holds back a part
function lautStep(dt) {
  LAUT.t += dt; const u = LAUT.t / tune.pasang_lama * 6.283, k = halus(Math.max(0, Math.min(1, .5 - Math.cos(u) * .85))), z = lerp(13.4, pasangKe(), k), naik = z < LAUT.z - 1e-4 ? 1 : 0; LAUT.z = z; if (naik && !LAUT.naik && dt) { sfx('dodge', { x: H.x, z: 12 }); if (state.f.dermaga1 && !state.f.dermagausai && LAUT.lama++ < 2) banner('Air pasang', 'Zirah berat melambat di dalam air. Nira tidak'); } LAUT.naik = naik;
  if (terendam(H.x, H.z) && H.moving && vr() < dt * 16) burst(H.x, .12, H.z + .1, 3, '#d8fbff', 1.5, { l: .4, g: 5 });
}
const AIRLAUT_ = { uW: WIND, uG: { value: 13.4 } };
function airLaut(S, y, z0, z1) {
  const g = new D3.PlaneGeometry(74, z1 - z0); g.rotateX(-Math.PI / 2); const m = new D3.Mesh(g, new D3.ShaderMaterial({ uniforms: AIRLAUT_, transparent: true, depthWrite: false, vertexShader: 'varying vec3 vP;void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader: `varying vec3 vP;uniform float uW,uG;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=floor(vP.xz*14.)/14.;float w=floor(uW*7.)/7.,e=p.y-uG+(n(vec2(p.x*.55,w*.35))-.5)*1.3+(n(p*2.3+w*.3)-.5)*.35;if(e<0.)discard;float d=clamp(e/6.,0.,1.),k=floor((n(p*vec2(.9,2.2)+vec2(w*.25,-w*.5))+d*.8)*5.)/5.;vec3 c=mix(vec3(.1,.34,.36),vec3(.012,.1,.17),clamp(d+k*.3-.2,0.,1.));c=mix(c,vec3(.2,.5,.5),step(.8,n(p*vec2(1.4,3.6)+vec2(w*.5,w*.2)))*.55);float s=n(p*vec2(4.,11.)+w*2.);if(s>.85&&h(floor(p*3.)+floor(w*2.))>.45)c=vec3(1.7,1.4,1.);float b=step(e,.16)+step(abs(e-.62-.2*sin(w*2.+p.x)),.06)*.7;c=mix(c,vec3(.95,1.05,1.),clamp(b,0.,1.));gl_FragColor=vec4(c,clamp(.5+d*1.6+b*.4,0.,.97));}` })); m.position.set(0, y, (z0 + z1) / 2); m.renderOrder = 1; m.userData.live = 1; S.add(m); return m;
}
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
function petakGaram(S, x, z, w, d) { // a salt pan: low banks, a mirror of brine, heaps drying at the edge
  const R = new Rakit(S, x, z, 0, 1, x * 3 + 70 | 0); for (let i = -1; i <= 1; i++) for (let j = 0; j < 2; j++) { const a = i * w / 3, b = (j - .5) * d / 2; R.box('putih', a, .015, b, w / 3 - .16, .05, d / 2 - .16, { cast: 0 }); } for (let i = 0; i <= 3; i++) R.box('balok', (i - 1.5) * w / 3, .05, 0, .12, .13, d + .1); for (let j = 0; j <= 2; j++) R.box('balok', 0, .05, (j - 1) * d / 2, w + .1, .13, .12); R.done();
  for (const [a, b, r] of [[-w * .34, -d * .24, .46], [w * .02, d * .22, .38], [w * .33, -d * .22, .52]]) { const R2 = new Rakit(S, x + a, z + b, a, 1, 80 + a * 9 | 0); R2.cyl('putih', 0, r * .55, 0, .04, r, r * 1.2, 9); R2.cyl('putih', r * .3, r * .22, r * .3, .06, r * .55, r * .5, 7); R2.done(); SOLID.push([x + a, z + b, r, r * .7]); }
}
function dermagaKayu(S, x, z, l) { const R = new Rakit(S, x, z, 0, 1, x + 40 | 0); for (let i = 0; i < l / .34; i++) R.box('papan', (i % 3 - 1) * .03, .1, i * .34, 1.9, .1, .31, { v: 1 }); for (let i = 0; i < l; i += 1.7) for (const s of [-1, 1]) { R.beam('balok', [s * .95, -2, i], [s * .95, .62 + (i % 2) * .1, i], .17); } R.lamp(.95, .7, l - .6); R.done(); }
function pintuAir(S, [x, z], i) { // two stone posts, a wooden gate that lifts, and a wheel
  const G = new D3.Group(), R = new Rakit(S, x, z, 0, 1, 30 + i); for (const s of [-1, 1]) { R.stones(.01, .01, 0); R.box('batu', s * 1.05, .8, 0, .46, 1.7, .6); R.box('batu', s * 1.05, 1.72, 0, .58, .18, .72); } R.box('balok', 0, 1.62, 0, 1.9, .16, .22); R.done(); const Q = new Rakit(G, 0, 0, 0, 1, 33 + i); for (let k = 0; k < 5; k++) Q.box('papan', -.62 + k * .31, .55, 0, .29, 1.15, .12, { v: 1 }); Q.box('besi', 0, .3, .08, 1.5, .08, .04); Q.box('besi', 0, .86, .08, 1.5, .08, .04); Q.done(); G.position.set(x, 0, z); G.userData.live = 1; S.add(G);
  const K = new D3.Group(), T = new Rakit(K, 0, 0, 0, 1, 36 + i); for (let k = 0; k < 8; k++) { const a = k * .785, b = a + .785; T.beam('besi', [Math.cos(a) * .42, Math.sin(a) * .42, 0], [Math.cos(b) * .42, Math.sin(b) * .42, 0], .07); if (k % 2) T.beam('balok', [0, 0, 0], [Math.cos(a) * .56, Math.sin(a) * .56, 0], .06); } T.done(); K.position.set(x, 1.62, z + .2); K.userData.live = 1; S.add(K); SOLID.push([x, z, 1.35, .36]); return { x, z, G, K, l: lampLight(S, x, 1.4, z + .9, '#7fe8ff', 0, 5) };
}
function bangunDermaga(S) {
  caps(); bahanRumah(); terrain(S); airLaut(S, .05, 4, 13.6); airLaut(S, -.5, 13, 46);
  for (const [x, z, a, k] of [[-13.6, .4, .1, 1], [15.6, -3, -.12, 2]]) rumahPanggung(S, x, z, 0, a, k, 1); for (const [i, x] of [-21.5, -17, -8.4, -3.6, 5.4, 9.6, 20.4].entries()) rumahPanggung(S, x, A.z0 - 2.4 - (i % 2) * .4, 1.5, (dr() - .5) * .3, 5 + i, 0); for (const [i, x] of [-24, -13, -6, 2.4, 13, 18, 25].entries()) rumahPanggung(S, x, A.z0 - 7 - (i % 2) * .8, 3.1, (dr() - .5) * .4, 14 + i, 0);
  petakGaram(S, -3, 0, 6.2, 3.6); petakGaram(S, 10.4, -.6, 5, 3.2); for (const [i, q] of [[-8.4, 1.8, .2], [4.8, -3.6, -.1], [20.6, 3, .3]].entries()) jemuranIkan(S, ...q, i); dermagaKayu(S, -21.6, 11.6, 6); dermagaKayu(S, -2, 12.4, 5); dermagaKayu(S, 12.4, 12.4, 7);
  for (const [i, [x, z]] of [[-24, 4.6], [-15.8, -4.4], [-6.6, -4.6], [7.6, 3.2], [13.6, 7.4], [24, 3.4], [-1.4, 8]].entries()) kelapa(S, x, z, 3.4 + dr() * 1.1, i); for (const [i, x] of [-19.4, -11, 0, 7.4, 15.4, 23].entries()) kelapa(S, x, A.z0 - 1.5, 3 + dr(), i);
  for (const [x, z] of scatter(16, 1.7)) stoneAt(S, x, z, .24 + dr() * .4, x * 5 | 0); for (const [x, z] of scatter(20, 1.5)) { const q = .35 + dr() * .3; foliage(S, [[x, q * .5, z, q * 1.3, q * .6, q * .8]], daunKelapa(), 26, .5); lunak([x, z, q, q * .6]); } flowers(S, [...Array(12)].map(() => [(dr() * 2 - 1) * A.w, A.z0 + dr() * 9, 1 + dr(), 12]), ['#fff6e6', '#ffd9c0']);
  { const [x, z] = FIRE.dermaga; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; boulder(S, x + Math.cos(a) * .5, -.03, z + Math.sin(a) * .4, .14, i + 3); } const f = flame(); f.position.set(x, .68, z + .05); f.rotation.x = -.25; S.add(f); S.userData.fire = lampLight(S, x, .9, z + .3, '#ff8a35', 7, 6); SOLID.push([x, z, .5, .4]); }
  const pintu = SLUIS_.map((q, i) => pintuAir(S, q, i)), P = perahuKecil(S); P.scale.setScalar(1.9); P.position.set(PERAHU_.dermaga[0] + 1.4, .05, PERAHU_.dermaga[1] + 1.4); for (const [x, c] of [[-13.4, '#ffbf6a'], [15.4, '#ffbf6a'], [2, '#ffd9a0']]) lampLight(S, x, 2, 1.8, c, 7, 8); const f = finds(S); flush(S); return Object.assign(f, { dermaga: { pintu, P } });
}
function dermagaDraw(t, dt) { // the sea, the gates, the boat; and the boat that waits at home
  if (state.area === 'bakau') return bakauDraw(t, dt);
  if (state.area === 'padang') { if (!state.f.nlatih || FILM) { if (WORLD.perahu) WORLD.perahu.visible = false; return; } if (!WORLD.perahu) { WORLD.perahu = perahuKecil(WORLD.g); WORLD.perahu.scale.setScalar(1.6); } const P = WORLD.perahu, [x, z] = PERAHU_.padang; P.visible = true; P.position.set(x + .5, -.42 + Math.sin(t * 2) * .03, z); P.rotation.set(Math.sin(t * 1.7) * .04, 2.4, 0); return; }
  const D = WORLD.dermaga; if (!D) return; AIRLAUT_.uG.value = LAUT.z; const k = halus(Math.max(0, Math.min(1, (13.2 - LAUT.z) / 4))); D.P.position.y = -.38 + k * .42 + Math.sin(t * 1.9) * .04; D.P.rotation.set(Math.sin(t * 1.6) * .05, .5, Math.sin(t * 2.1) * .05);
  D.pintu.forEach((q, i) => { const mau = state.f['pintu' + i] ? 1 : state.f.pintu2a && i === 2 ? .45 : 0; q.u = q.u === undefined ? mau : q.u + (mau - q.u) * Math.min(1, dt * 1.4); q.G.position.y = q.u * .95; q.K.rotation.z = q.u * 7; q.l.intensity = q.u * 7; });
}
// ---- who lives there -----------------------------------------------------------------------------------------------------------
Object.assign(ORANG, { [ASIN_]: 'asin', [JALA_]: 'jala', [RIAK_]: 'riak', [KARANG_]: 'karang', Sekar: 'sekar' });
function wargaDermaga() {
  if (state.area !== 'dermaga') return; for (const [k, x, z, nama, tutur, roam] of [['asin', -11, 5.4, ASIN_, bicaraAsin], ['jala', -5.6, 4, JALA_, bicaraJala, [[-5.6, 4], [-7.6, 5.8], [.4, 4.4]]], ['riak', -16, 6.6, RIAK_, bicaraRiak, [[-16, 6.6], [-14, 4.4], [-18.6, 6.6], [-12.8, 6.8]]], ['karang', 13, 3.4, KARANG_, bicaraKarang]]) { const [a, b] = near_(x, z, .3); PEOPLE.push({ k, x: a, z: b, tx: a, tz: b, right: 1, ph: 0, wait: 2 + vr() * 4, i: 0, o: vr() * 6, tutur, roam, nama, rupa: poseDermaga, besar: .6, fig: figure('wargalaut') }); }
}
function poseDermaga(p, t) { // at work, on the way, in talk, or looking out to sea
  const k = p.k, c = (t + p.o * 3) % 16, diam = [`${k}_diam${((t / 2.7 + p.o) * 8 | 0) % 8}`], satu = (i, lean, y) => [k + i, y || 0, lean]; if (p.moving) return satu((p.ph / 2 | 0) % 2, 0, (p.ph / 2 | 0) % 2 * .04);
  if (SAY && ORANG[SAY.lines[SAY.i][0]] === k) return satu(SAY.lines[SAY.i][2] === 1 || SAY.lines[SAY.i][2] === 2 ? 3 : 2); if (SERBU) return satu(3); if (k === 'asin') return c < 7 ? satu(0, Math.sin(t * 2.4) * .035) : diam; if (k === 'riak' && Math.hypot(p.x - H.x, p.z - H.z) < 3) return satu(2, 0, Math.abs(Math.sin(t * 5)) * .16); return !state.f.dermagausai && c > 12 ? satu(3) : diam;
}
function bicaraAsin() {
  const f = state.f, n = pintuBuka();
  if (!f.dermaga1) return talk([[ASIN_, 'Kalian datang dari utara? Berarti perahu kecil itu sampai. Kami mengirim empat belas. Kalian yang pertama membalas.'], [HERO_, 'Lautnya tidak mau surut. Itu yang tertulis di sana.'], [ASIN_, 'Ia surut. Hanya saja tidak pernah sejauh kemarin. Setiap malam naik satu ruas jari. Dulu rumahku tidak punya kaki.'], [NIRA_, 'Mbok, orang yang menandatangani botol ini. Pernah lewat sini?', 2], [ASIN_, 'Sekar? Ia tinggal di sini tiga musim. Ia yang menulis semua surat di perahu itu. Lalu ia pergi ke hutan bakau, dan bakaunya menutup di belakangnya.', 0], [NIRA_, 'Ia masih hidup.', 1], [ASIN_, 'Waktu itu, ya. Jalan ke sana terendam. Kalau tiga pintu air tua di pantai bisa dibuka, airnya punya tempat lain untuk pergi.'], [HERO_, 'Kenapa tidak ada yang membukanya?'], [ASIN_, 'Yang satu terlalu berat. Yang satu terikat akar pahit. Yang satu lagi, dua-duanya. Dan yang keluar dari air di sekitarnya tidak suka tamu.']], () => { flag('dermaga1'); save(); populate(); banner('Tiga pintu air', 'Buka ketiganya saat air sedang surut'); });
  if (n < 3) return talk([[ASIN_, n ? `${n} terbuka. Tadi malam airnya berhenti di anak tangga ketiga. Aku sampai menghitungnya dua kali.` : 'Tunggu airnya mundur dulu. Pintu itu tidak bisa dibuka selagi laut bersandar padanya.']]);
  if (!f.dermagausai) return suratSekar();
  talk([[ASIN_, 'Semalam airnya diam di tempat. Orang-orang tidur di lantai, bukan di atap. Terima kasih, kalian bertiga.']]);
}
const bicaraJala = () => talk([[JALA_, state.f.dermagausai ? 'Jaringku penuh lagi. Ikannya seperti baru ingat jalan pulang.' : terendam(4.2, 9.8) ? 'Lagi pasang. Kalau zirahmu seberat itu, tunggu saja di atas. Atau suruh temanmu yang jalan.' : 'Sekarang sedang surut. Sebentar saja. Kalau mau ke pintu air, jangan sambil melamun.']]);
const bicaraRiak = () => talk([[RIAK_, state.f.dermagausai ? 'Aku punya lantai lagi! Boleh kuperlihatkan? Lantainya cuma lantai, tapi punyaku.' : 'Kamarku sekarang di atap. Kata Mbok, anak lain iri. Tapi tidak ada anak lain.'], ...(state.f.kiru ? [[KIRU_, 'Kirr?', 1]] : [])]);
const bicaraKarang = () => talk([[KARANG_, state.f.pintu2 ? 'Penjaga selatan dulu memakai lambang yang sama denganmu. Mereka berbaris ke kota mereka, dan airnya ikut masuk di belakang mereka.' : 'Dulu ada orang-orang berzirah sepertimu di selatan. Mereka menyuruh laut pergi setiap pagi. Suatu hari, seseorang menyuruhnya tinggal.']]);
// ---- the three gates ------------------------------------------------------------------------------------------------------------
const RAMAI_ = [[['belutjala', 'botolan'], ['pintuan', 'lenteraan']], [['lenteraan', 'belutjala'], ['botolan', 'botolan', 'lenteraan']], [['pintuan', 'belutjala'], ['botolan', 'belutjala', 'lenteraan'], ['pintuan', 'pintuan', 'lenteraan']]];
function pintuBerbunyi(i) { flag('pintu' + i); save(); shake = .4; sfx('slam'); ringAt(SLUIS_[i][0], SLUIS_[i][1], 7, 1.1, '#8ff0ff').soft = 1; burst(SLUIS_[i][0], .8, SLUIS_[i][1] + .4, 60, '#bff6ff', 4.4, { l: .9, g: 5 }); coins(120); const n = pintuBuka(); banner(`Pintu air terbuka: ${n} dari 3`, n > 2 ? 'Kabari Mbok Asin' : 'Airnya sekarang berhenti lebih jauh dari rumah'); }
function putarPintu(i) {
  const f = state.f, [x, z] = SLUIS_[i], nira = !!H.k, ganti = TOUCH_ ? 'Sentuh wajah temanmu untuk berganti' : 'Tekan X untuk berganti tokoh', no = (w, s, m) => talk([[w, s, m]], () => banner('Ini pekerjaan temanmu', ganti)), jaga = then => serbu('Jaga pintu air', x, z - 2.6, RAMAI_[i], A.wild, then);
  if (!f.dermaga1) return talk([['', 'Pintu air tua dengan roda besi. Garam sudah menutup setengah gerbangnya.']]); if (terendam(x, z)) return talk([['', 'Seluruh laut sedang bersandar pada pintu ini. Rodanya tidak bergerak sedikit pun. Tunggu airnya surut.']]);
  if (i === 0) { if (nira) return no(NIRA_, 'Roda ini lebih berat dari seluruh kedaiku. Ini pekerjaan orang yang tidur dengan zirah.', 3); laku('lentera', x); return jaga(() => pintuBerbunyi(0)); }
  if (i === 1) { if (!nira) return no(HERO_, 'Akarnya melilit sampai ke gigi roda. Kalau kupaksa, rodanya yang patah. Nira pasti tahu akar ini.', 0); laku('lentera', x); return jaga(() => pintuBerbunyi(1)); }
  if (!f.pintu2a) { if (!nira) return no(HERO_, 'Akar pahit lagi, dan di bawahnya roda yang lebih besar. Akarnya dulu.', 0); laku('lentera', x); flag('pintu2a'); sfx('fuse'); burst(x, 1, z + .3, 40, '#b8f08a', 3); return banner('Akarnya lepas', 'Sekarang rodanya. Berganti ke Paladin sebelum air kembali'); }
  if (nira) return no(NIRA_, 'Akarnya sudah kuurus. Sisanya otot.', 3); laku('lentera', x); jaga(() => pintuBerbunyi(2));
}
function suratSekar() {
  shake = .2; talk([['', 'Air di bawah dermaga mundur, dan terus mundur, sampai memperlihatkan tiang yang belum pernah dilihat Riak seumur hidupnya.'], [RIAK_, 'Mbok! Ada botol di tiangnya! Diikat!'], [NIRA_, 'Lilinnya sama. Ikatannya juga. Ia selalu mengikat dua kali, karena yang pertama untuk dirinya sendiri.', 2], ['', '"Nira kecil. Kalau kau membaca ini, berarti kau sudah cukup besar untuk tidak menurut. Jangan ikuti aku ke kota. Laut ini tidak marah. Ia hanya dipegang terlalu erat. Sekar."'], [NIRA_, 'Ia tahu aku akan datang.', 1], [HERO_, 'Dan ia tahu kau tidak akan menurut.'], [KARANG_, 'Dipegang terlalu erat. Hanya satu orang yang bisa memegang laut. Ia memakai lambang yang sama denganmu, Penjaga, dan ia tidak pernah belajar melepaskan.'], [KIRU_, 'Kirr...', 2], ['', 'Di selatan, di seberang teluk, sebuah hutan berdiri terbalik. Akarnya di atas. Ia baru saja membuka satu celah.']], () => { flag('dermagausai'); state.jp += 3; coins(400); give('embun', 2); save(); sfx('level'); banner('Dermaga Garam selamat', 'Ada perahu lain di dermaga timur. Ia menghadap ke selatan'); });
}
// ---- the boat, the next step ----------------------------------------------------------------------------------------------------
const berlayar = ke => { sfx('dodge'); if (ke === 'bakau') return travel(ke, -23.4, 7.6); const d = ke === 'dermaga', t = d && state.area === 'bakau'; travel(ke, t ? 12.4 : d ? -19.4 : 3.9, t ? 10.2 : d ? 8.8 : 10.9); };
function spotsDermaga(o) {
  spotsBakau(o);
  const f = state.f, [x, z] = PERAHU_.padang; if (state.area === 'padang' && f.nlatih) o.push([x - 1.5, z, 1.7, 'Naik perahu', () => berlayar('dermaga')]); if (state.area !== 'dermaga') return; o.push([-18.4, 4.1, 1.8, 'Istirahat', rest]); if (SERBU) return; o.push([PERAHU_.dermaga[0], PERAHU_.dermaga[1], 1.7, 'Pulang', () => berlayar('padang')]); SLUIS_.forEach(([a, b], i) => { if (!f['pintu' + i]) o.push([a, b + .7, 1.9, f.dermaga1 ? 'Buka pintu air' : 'Periksa', () => putarPintu(i)], [a, b - .7, 1.7, f.dermaga1 ? 'Buka pintu air' : 'Periksa', () => putarPintu(i)]); });
}
function goalDermaga() {
  const f = state.f, D = (x, z) => ({ at: 'dermaga', x, z }); if (!f.nlatih) return null; { const g = goalBakau(); if (g) return g; } if (state.area !== 'dermaga') return f.dermagausai ? null : [f.dermaga0 ? 'Kembali ke Dermaga Garam dengan perahu di kolam kampung' : 'Naik perahu kecil di kolam kampung', { at: 'padang', x: PERAHU_.padang[0] - 1.6, z: PERAHU_.padang[1] }];
  if (!f.dermaga1) return ['Bicaralah dengan Mbok Asin', D(-11, 6)]; const q = SLUIS_.map((p, i) => [p, i]).filter(p => !f['pintu' + p[1]]).sort((a, b) => Math.abs(a[0][0] - H.x) - Math.abs(b[0][0] - H.x))[0]; if (q) return [`Buka pintu air ${['yang berat, dengan Paladin', 'yang terlilit akar, dengan Nira', f.pintu2a ? 'terakhir, dengan Paladin' : 'terakhir, Nira lebih dulu'][q[1]]} (${pintuBuka()}/3)`, D(q[0][0], q[0][1] - 1)];
  return f.dermagausai ? ['Pulang ke kampung dengan perahu', D(-19.8, 10)] : ['Kabari Mbok Asin', D(-11, 6)];
}
function langkahDermaga() {
  const f = state.f; if (f.dermaga0) return 0; f.dermaga0 = 1; gather_(); LAUT.t = 0; talk([['', 'Sehari semalam di atas air. Lalu bau garam, bau ikan asin, dan lampu-lampu kecil yang berdiri di atas kaki kayu.'], [NIRA_, 'Lihat rumah-rumahnya. Kakinya disambung. Dua kali, tiga kali.', 2], [HERO_, 'Mereka tidak pindah.'], [NIRA_, 'Orang yang keras kepala. Aku sudah suka mereka.', 3]], () => { save(); banner('Dermaga Garam', 'Air pasang datang dan pergi. Perhatikan garis buihnya'); }); return 1;
}
