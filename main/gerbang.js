// PROTOTYPE - NOT FOR PRODUCTION
// Two gates at the lake of fire: an arch of stone with a doorway of moving light. Cold for the way north, warm for the way up.
'use strict';
const GERBANG_N = 'float h(vec2 p){return fract(sin(dot(p,vec2(41.,289.)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}';
const GERBANG_V = 'varying vec2 v;varying vec3 w;void main(){v=position.xy;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}';
const WARNA_GERBANG = [['#3a0d08', '#b53c14', '#f59a34', '#fff0b8'], ['#0a2448', '#1c6aa6', '#68c8f2', '#f4fdff']];
const gerbang = {
  bentuk(w, h) { const s = new D3.Shape(), r = w / 2; s.moveTo(-r, 0); s.lineTo(-r, h - r); s.absarc(0, h - r, r, Math.PI, 0, true); s.lineTo(r, 0); return new D3.ShapeGeometry(s, 14); },
  // S: land, (x, y, z): the middle of the sill, w x h: the opening, dingin: 1 cold 0 warm, lantai: how far its light falls on the floor
  buat(S, x, y, z, w, h, dingin, lantai) {
    bahanAbu(); const G = new D3.Group(), C = WARNA_GERBANG[dingin].map(c => lin(c)), U = { uT: TIME, uK: { value: 1 }, uB: { value: new D3.Vector2(w / 2, h) }, a: { value: C[0] }, b: { value: C[1] }, c: { value: C[2] }, d: { value: C[3] }, px: MO.material.uniforms.px, uD: { value: dingin } }; G.userData.live = G.userData.flat = 1; G.position.set(x, y, z);
    const kaca = (g, f, o = {}) => { const m = new D3.Mesh(g, new D3.ShaderMaterial(Object.assign({ uniforms: U, vertexShader: GERBANG_V, fragmentShader: 'varying vec2 v;varying vec3 w;uniform float uT,uK,uD;uniform vec2 uB;uniform vec3 a,b,c,d;' + GERBANG_N + f }, o))); m.userData.live = 1; G.add(m); return m; }, TAMBAH = { transparent: true, depthWrite: false, blending: D3.AdditiveBlending, side: D3.DoubleSide };
    // the doorway: light that turns slowly inwards, in flat steps of colour, with a bright heart and a burning edge
    kaca(this.bentuk(w, h), `void main(){vec2 p=(floor(v*17.)+.5)/17.;vec2 q=vec2(p.x/uB.x,(p.y-uB.y*.44)/(uB.y*.54));float r=length(q),s=uT*.55+1.9/(r+.34);mat2 R=mat2(cos(s),-sin(s),sin(s),cos(s));vec2 o=R*q;
      float f=n(o*2.3+4.)*.6+n(o*5.2-uT*.25)*.4,l=(1.05-r)*.86+(f-.5)*.85;float e=min(uB.x-abs(p.x),p.y>uB.y-uB.x?uB.x-length(vec2(p.x,p.y-uB.y+uB.x)):uB.x);l+=smoothstep(.2,.0,e-.1*n(vec2(p.x*3.+p.y*4.,uT*1.6)))*.62;
      l=floor(clamp(l,0.,1.)*7.+.5)/7.;vec3 k=l<.34?mix(a,b,l/.34):l<.68?mix(b,c,(l-.34)/.34):mix(c,d,(l-.68)/.32);k*=.75+l*l*1.1;gl_FragColor=vec4(mix(a*.5,k,min(1.,uK))*(.35+.65*uK),1.);}`, { side: D3.DoubleSide });
    // the glow round it, and the light it throws on the floor
    { const g = new D3.PlaneGeometry(w * 3, h * 1.9); g.translate(0, h * .5, .34); kaca(g, 'void main(){vec2 p=(floor(v*12.)+.5)/12.;float r=length(vec2(p.x/(uB.x*3.),(p.y-uB.y*.5)/(uB.y*.95)));float l=pow(max(0.,1.-r),2.2)*(.9+.1*sin(uT*1.7));gl_FragColor=vec4(mix(b,c,l)*l*uK*.62,1.);}', TAMBAH); }
    { const g = new D3.PlaneGeometry(w * 2.3, lantai); g.translate(0, -lantai / 2, 0); const m = kaca(g, `void main(){vec2 p=(floor(v*14.)+.5)/14.;float j=-p.y/${lantai.toFixed(2)},u=p.x/(uB.x*(1.+j*1.05));if(abs(u)>1.)discard;float s=n(vec2(u*5.,j*.7+uT*.16))*.62+n(vec2(u*11.-uT*.12,2.))*.38;float l=pow(1.-j,1.5)*(1.-u*u)*(.35+s*1.05);l=floor(l*9.+.5)/9.;gl_FragColor=vec4(mix(b,c,l)*l*uK*.95,1.);}`, Object.assign({ polygonOffset: true, polygonOffsetFactor: -2 }, TAMBAH)); m.rotation.x = -Math.PI / 2; m.position.y = .1; m.renderOrder = 2; }
    // what comes through: snow on a draught, or sparks that climb
    { const n = 64, q = mkRand(31 + dingin), P = [], K = []; for (let i = 0; i < n; i++) { P.push((q() - .5) * w * .9, q() * h * .86, 0); K.push(q(), .16 + q() * .2, q()); } const g = new D3.BufferGeometry(); g.setAttribute('position', new D3.Float32BufferAttribute(P, 3)); g.setAttribute('k', new D3.Float32BufferAttribute(K, 3));
      const m = new D3.Points(g, new D3.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: U, vertexShader: 'attribute vec3 k;uniform float uT,px,uD,uK;varying float al;void main(){float t=fract(k.x+uT*k.y);vec3 p=position;p.z+=.1+t*(uD>.5?3.8:1.7);p.x*=1.+t*.7;p.x+=sin(t*7.+k.z*6.3)*.22;p.y=uD>.5?max(.12,p.y*(1.-t*t*.9)+.2*sin(t*6.+k.z*9.)):p.y*.5+t*3.4;al=min(1.,t*8.)*(1.-t)*min(1.,uK);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=px*(2.6+k.z*3.);}', fragmentShader: 'varying float al;uniform vec3 c,d;void main(){vec2 u=abs(gl_PointCoord-.5);if(u.x+u.y>.6)discard;gl_FragColor=vec4(mix(c,d,.6)*1.7,al);}' })); m.frustumCulled = false; m.userData.live = 1; G.add(m); }
    // the arch: two jambs and a ring of wedge stones, every other one with a mark that breathes
    const D = new D3.Group(), r = w / 2, sendi = h - r, tanda = new D3.MeshBasicMaterial({ color: C[2].clone() }), n0 = 4, batu = B_.abu; G.add(D);
    for (const s of [-1, 1]) { for (let i = 0; i < n0; i++) { const t = sendi / n0; box(D, s * (r + .25 + (i % 2) * .04), t * (i + .5), .02, .56, t - .05, .86, batu); if (i === 1 || i === 3) this.ukir(D, s * (r + .25), t * (i + .5), .48, tanda); } box(D, s * (r + .3), .1, .1, .86, .3, 1.2, batu); box(D, s * (r + .27), sendi + .02, .06, .74, .16, 1, batu); }
    for (let i = 0; i < 7; i++) { const a = Math.PI * (i + .5) / 7, R = r + .3, m = box(D, Math.cos(a) * R, sendi + .06 + Math.sin(a) * R, .02, .66, (R + .28) * Math.PI / 7 - .05, i === 3 ? 1.06 : .86, batu); m.rotation.z = a; if (i % 2) this.ukir(D, Math.cos(a) * R, sendi + .06 + Math.sin(a) * R, i === 3 ? .58 : .48, tanda, i === 3 ? 1.5 : 1); }
    for (const q of [1, 2]) box(D, 0, -.1 - q * .02, .2 + q * .3, w + .9 - q * .3, .24, .7, batu);
    bake(D); G.tanda = tanda; G.dasar = C[2].clone().multiplyScalar(1.5); G.U = U; G.k = 1; G.dekat = 0; G.l = lampLight(G, 0, h * .45, 1.3, dingin ? '#8fdcff' : '#ffae5a', 10, 10); G.terang = dingin ? 15 : 15; S.add(G); return G;
  },
  ukir(D, x, y, z, m, k = 1) { const g = new D3.CylinderGeometry(.11 * k, .11 * k, .05, 4); g.rotateX(Math.PI / 2); const q = new D3.Mesh(g, m); q.position.set(x, y, z); q.scale.set(.75, 1.25, 1); D.add(q); },
  // a gate that leads nowhere for now (a fight is on) burns low; one you stand before burns high
  daftar: () => Array.isArray(WORLD.gerbang) ? WORLD.gerbang : [], // (the cliffs and the crater keep a great gate of their own under this name)
  draw(t, dt) { const L = this.daftar(), tutup = state.bossOn || SERBU || LAT || ULANG; for (const G of L) { const d = Math.hypot(H.x - G.kaki[0], H.z - G.kaki[1]), ke = G.lewat > 0 ? 2.4 : tutup || G.kunci && G.kunci() ? .16 : d < 3 ? 1.3 : 1; G.lewat = Math.max(0, (G.lewat || 0) - dt); G.k += (ke - G.k) * Math.min(1, dt * (G.lewat ? 7 : 3)); G.U.uK.value = G.k; G.l.intensity = G.terang * G.k * (.94 + .06 * Math.sin(t * 2.3)); G.tanda.color.copy(G.dasar).multiplyScalar(Math.max(.12, G.k) * (.72 + .28 * Math.sin(t * 2.1))); if (G.anak) G.anak(t, G.k); } },
  lewat(i) { const G = this.daftar()[i]; if (!G) return; G.lewat = 1; i = G.U.uD.value; const c = i ? '#d8f6ff' : '#ffc46a'; burst(H.x, 1.2 + H.y, H.z + .1, 18, c, 2.2, { g: i ? 1 : -2, l: .8 }); burst(G.position.x, G.position.y + 1.4, G.position.z + .4, 22, c, 3, { g: i ? 2 : -1.5, l: .9 }); },
  keluar(ke) { const i = this.daftar().findIndex(g => g.ke === ke); if (i >= 0) this.lewat(i); }
};
// the way up: wide treads of pale stone, a line of embers on every edge that runs towards the gate, a fire bowl on either side of it
function tanggaNaik(S) {
  const x = -9.9, z = 6, n = 8, naik = .22, maju = .48, R = new Rakit(S, 0, 0, 0, 1, 27), X = x - n * maju - 1.15, Y = .05 + (n - 1) * naik + .13, garis = [];
  for (let i = 0; i < n; i++) { const y = .05 + i * naik, a = x - i * maju; for (let k = 0; k < 4; k++) box(S, a + (R.R() - .5) * .04, y + .02, z - .99 + k * .66, maju + .1, .22, .63, M_.pijak); R.box('gelap', a - .05, y - 1.22, z, .5, 2.28, 2.6); garis.push([a + maju / 2 + .03, y + .1, i]); if (i % 2 === 0) kolom(S, a, -2, z - 1.66, .36, 2.5 + y + (i % 4) * .08); if (i % 2) kolom(S, a, -2.3, z + 1.6, .34, 2.1 + y); }
  for (let i = 0; i < 5; i++) for (let k = 0; k < 4; k++) box(S, X + 1.1 - i * .64, Y - .1, z - .99 + k * .66, .61, .22, .63, M_.pijak); R.box('gelap', X - .2, Y - 1.5, z, 3.3, 2.6, 2.6);
  for (const [a, b, r, h] of [[-2.2, -1.5, .6, 4.6], [-1.5, -2.2, .66, 5.6], [-.5, -2.4, .7, 6.1], [.6, -2.4, .7, 5.9], [1.5, -2.2, .62, 5], [2.3, -1.9, .5, 3.9], [-2.5, -.4, .56, 3.6], [-2.5, .8, .5, 2.9]]) kolom(S, X + a, -2, z + b, r, h + .9);
  R.done(); const G = gerbang.buat(S, X - .15, Y + .02, z - 1, 2.3, 3.2, 0, 2.1); G.kaki = [-8.5, 5.7];
  const P = [], K = [], I = []; for (const [a, y, i] of garis) for (const [x0, x1, y0, y1, z0, z1] of [[a - .1, a, y + .035, y + .035, z - 1.28, z + 1.28], [a, a, y + .035, y - .05, z - 1.28, z + 1.28]]) { const o = P.length / 3; P.push(x0, y0, z0, x1, y1, z0, x1, y1, z1, x0, y0, z1); for (let j = 0; j < 4; j++) K.push(i); I.push(o, o + 2, o + 1, o, o + 3, o + 2); }
  const g = new D3.BufferGeometry(); g.setAttribute('position', new D3.Float32BufferAttribute(P, 3)); g.setAttribute('k', new D3.Float32BufferAttribute(K, 1)); g.setIndex(I); const m = new D3.Mesh(g, new D3.ShaderMaterial({ side: D3.DoubleSide, uniforms: { uT: TIME, uK: G.U.uK }, vertexShader: 'attribute float k;varying float q;varying vec3 w;void main(){q=k;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float q;varying vec3 w;uniform float uT,uK;void main(){float c=step(.16,abs(fract(w.z*1.5)-.5)*2.);float l=pow(max(0.,1.-fract(uT*.42-q*.115)*1.6),2.);gl_FragColor=vec4(mix(vec3(.5,.13,.03),vec3(2.7,1.25,.34),l)*(.3+.7*min(uK,1.5))*mix(.25,1.,c),1.);}' })); m.userData.live = m.userData.flat = 1; m.frustumCulled = false; { const q = new D3.Group(); q.userData.live = q.userData.flat = 1; q.add(m); S.add(q); }
  const api = [-1, 1].map(s => { const a = X - .15 + s * 1.95, b = z - .72; kolom(S, a, -2, b, .3, 2 + Y + .55); const f = flame(); f.position.set(a, Y + 1.02, b + .06); f.rotation.x = -.25; f.userData.live = 1; S.add(f); return f; }); G.anak = (t, k) => api.forEach((f, i) => { f.scale.setScalar((.5 + .32 * Math.min(1.6, k)) * (1 + .06 * Math.sin(t * 9 + i * 2))); f.updateMatrix(); });
  return G;
}
function lapisEs(G) { // the crystals that grow on a cold arch
  const D = new D3.Group(), es = M_.bongkah2 ||= new D3.MeshLambertMaterial({ color: '#8fc8e4', emissive: '#1f6a94', emissiveIntensity: .6 }), jernih = M_.runcing2 ||= new D3.MeshLambertMaterial({ color: '#d6f2ff', emissive: '#3f8fb8', emissiveIntensity: .7 }); G.add(D);
  for (const [a, y, b, r, h] of [[-2.05, -.3, .3, .42, 2.3], [-2.5, -.3, .62, .34, 1.4], [-1.75, -.3, .8, .26, .8], [2.05, -.3, .3, .44, 1.9], [2.52, -.3, .6, .34, 1.15], [1.78, -.3, .84, .26, .66], [-1.45, 3.15, .12, .34, .9], [1.5, 3.05, .12, .34, .76], [-.66, 3.86, .1, .3, .78], [0, 4.0, .1, .38, 1.15], [.66, 3.84, .1, .3, .64]]) { const m = pilar(D, a, y, b, r, h, a * 7 + y); m.material = es; const c = new D3.Mesh(new D3.ConeGeometry(r * .84, r * 1.3, 6), jernih); c.position.set(a, y + h + r * .5, b); D.add(c); }
  for (let i = 0; i < 9; i++) { const u = (i - 4) / 4.4 * 1.3, h = .3 + (i * 5 % 4) * .15, m = new D3.Mesh(new D3.ConeGeometry(.085, h, 5), jernih); m.rotation.x = Math.PI; m.position.set(u, 2.35 + Math.sqrt(Math.max(0, 1.82 - u * u)) - h / 2, .36); D.add(m); } bake(D);
}
// the far side of each: the same arch at the end of a road, turned a little towards whoever looks. s: which end, kunci: when it is still shut
function gerbangTepi(S, x, z, s, dingin, kunci) {
  const putar = -s * .8, c = Math.cos(putar), d = Math.sin(putar), G = gerbang.buat(S, x, .06, z, 2.7, 3.7, dingin, 4.2); G.rotation.y = putar; G.kaki = [x - s * 2.6, z]; G.ke = 'telaga'; G.kunci = kunci; if (dingin) lapisEs(G);
  for (const [a, b, r, h] of [[-2.5, -.6, .6, 3.7], [-1.9, -1.3, .7, 4.9], [-.9, -1.6, .74, 5.9], [.1, -1.7, .76, 6.3], [1.1, -1.6, .74, 5.7], [2, -1.3, .7, 4.7], [2.6, -.6, .56, 3.2]]) kolom(S, x + a * c + b * d, -.4, z - a * d + b * c, r, h);
  for (const a of [-1.72, 1.72]) SOLID.push([x + a * c, z - a * d, .36, .36]); return G;
}
// the way north: the wall of the cave cracked open and the cold comes in. The same arch, grown over with ice
function lorongUtara(S) {
  const x = -9.3, z = -2.75;
  bahanAbu(); for (const [a, b, r, h] of [[-2.5, -.5, .6, 4.2], [-1.9, -1.2, .7, 5.4], [-.9, -1.5, .74, 6.4], [.1, -1.6, .76, 6.8], [1.1, -1.5, .74, 6.2], [2, -1.2, .7, 5.2], [2.6, -.6, .56, 3.9], [-3.2, -.1, .54, 3], [3.2, -.2, .46, 2.9]]) kolom(S, x + a, -2, z + b, r, h); // the rock is always there, the way through only since the ice moved
  const G = gerbang.buat(S, x, .2, z, 2.7, 3.7, 1, 4.2); G.kaki = [-8.7, -.3];
  lapisEs(G);
  for (const [a, b, r] of [[0, 1.35, .95], [.25, 2.5, .8]]) lempeng(G, a, b, r, -.14, 1.7); const putih = new D3.Mesh(new D3.PlaneGeometry(5.6, 4.6), new D3.MeshLambertMaterial({ map: embunBeku(), transparent: true, depthWrite: false, color: '#9fb6c4', opacity: .85 })); putih.rotation.x = -Math.PI / 2; putih.position.set(.1, .0, 2.4); putih.renderOrder = 1; G.add(putih); return G;
}
