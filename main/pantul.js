// PROTOTYPE - NOT FOR PRODUCTION
// The air of each land, normal graphics only: still water and wet floors that carry the sky and whoever stands over them, splashes under the feet, falling leaves, fireflies, and a tint of its own.
'use strict';
const PANTUL_ = { kuat: 1, riak: 1, air: -9, awan: 1, rona: null }, NAFAS_ = { value: new D3.Vector2(0, 1) }; // the second: how lamps, windows and runes breathe
// how wet the ground is, 0 to 1; the height of the open sea; what falls [how many, two colours]; what glows [how many, colour]; the tint of the shade, of the light, and how full the colours are
const BASAH_ = { rawa: .5, akarbasah: .42, hutan: .2, bakau: .42, dermaga: .12, karam: .55, mercu: .62 }, LAUT_DI = { pesisir: -.34, selat: 0, dermaga: .05, bakau: -.5, karam: .42, mercu: .16 };
const GUGUR_DI = { padang: [14, '#d9a03a', '#8fae42'], tepihutan: [14, '#b88a34', '#5f9a4c'], hutan: [14, '#3f8a66', '#8fc07a'], akarbasah: [12, '#4a8a58', '#a8a04a'], rawa: [9, '#3f8f6c', '#8a9a48'], lerengkering: [14, '#b0602a', '#e0a648'], senja: [9, '#c0703a', '#e6b25c'], lantaisemi: [18, '#f2a8be', '#fff0f2'], bakau: [11, '#4f9a84', '#b0c070'] };
const KUNANG_DI = { tepihutan: [12, '#d8f58a'], hutan: [20, '#9dffb4'], akarbasah: [18, '#8affc8'], rawa: [24, '#7dffd8'], bakau: [22, '#a4ffd6'] }, KUNANG_MALAM = [22, '#ffe78a'];
const RONA_DI = {
  padang: [[.9, 1.03, 1.02], [1.06, 1.01, .9], 1.08], tepihutan: [[.9, 1.04, 1.04], [1.05, 1.02, .9], 1.05], hutan: [[.84, 1.04, 1.12], [.99, 1.05, .96], 1.05], akarbasah: [[.84, 1.05, 1.08], [1.02, 1.05, .92], 1.04], rawa: [[.82, 1.07, 1.06], [1.02, 1.07, .88], 1.06],
  puncak: [[1.03, .93, 1.12], [1.07, 1, .88], 1.08], lerengkering: [[1.03, .96, 1.04], [1.07, 1, .86], 1.02], tebing: [[1.08, .92, 1.03], [1.08, .99, .85], .98], celahangus: [[1.08, .92, 1.02], [1.08, .97, .86], .96], kawah: [[1.1, .9, 1.02], [1.09, .99, .82], 1.06], jalantempa: [[1.08, .92, 1.02], [1.08, .99, .84], 1.04], kota: [[1.05, .92, 1.1], [1.09, 1, .82], 1.08], tanggaturun: [[1.06, .9, 1.12], [1.08, .99, .84], 1.06], dasar: [[1.06, .88, 1.16], [1.1, .98, .82], 1.1], telaga: [[1.04, .88, 1.18], [1.1, 1, .82], 1.12],
  luncur: [[.94, .98, 1.1], [1.06, 1.01, .95], 1.04], lembah: [[.9, .98, 1.14], [1.02, 1.01, 1], 1.02], lorongcair: [[.9, 1, 1.12], [1.04, 1.01, .95], 1.02], senja: [[.94, .92, 1.18], [1.1, .99, .86], 1.1], loronggerbang: [[.93, .95, 1.15], [1.05, 1, .95], 1.03], tanjakan: [[.95, .96, 1.12], [1.05, 1, .94], 1.04],
  lantaisemi: [[.94, 1.04, 1.02], [1.04, 1.01, .97], 1.08], lantaipanas: [[1.04, .96, .98], [1.07, 1.02, .84], 1.08], lantaigugur: [[1.05, .93, 1.04], [1.08, .99, .84], 1.1], lantaidingin: [[.88, .97, 1.18], [1, 1.01, 1.05], 1], pucuk: [[.96, .93, 1.16], [1.06, 1, .95], 1.06],
  dermaga: [[.9, 1.01, 1.1], [1.07, 1.01, .9], 1.06], bakau: [[.84, 1.05, 1.12], [1.04, 1.05, .88], 1.07], karam: [[.82, 1.01, 1.2], [1.03, 1.04, .94], 1.06], mercu: [[.84, .98, 1.22], [1.09, 1.02, .84], 1.08],
};
// ---- the last step of the picture ------------------------------------------------------------------------------------------------
// Whatever mirrors writes how little it does so into its alpha (1: not at all). Only there a ray is walked up from the surface through the picture itself; where it meets nothing there is sky.
PANTUL_.kepala = `
#ifndef RINGAN
uniform mat4 vp;uniform vec3 cp,lg,gs,gh;uniform vec4 rk[6],rp;uniform float gj;
#endif
`;
PANTUL_.cermin = `
#ifndef RINGAN
{float rf=clamp(1.-texture2D(t,v).a,0.,1.)*rp.x;if(rf>.02&&p.y<.5){vec3 q=p.y<rp.z?mix(cp,p,(cp.y-rp.z)/(cp.y-p.y)):p;q.xz=mix(q.xz,(floor(q.xz*22.)+.5)/22.,1.-smoothstep(.15,.5,coc));
vec2 rr=(vec2(nz(q.xz*vec2(1.6,4.)+vec2(tm*.25,tm*.7)),nz(q.xz*vec2(4.,9.)-vec2(tm*.5,tm*.9)))-.5)*rp.y;float cn=0.;for(int i=0;i<6;i++){float e=rk[i].z;if(e<1.){vec2 o=(q.xz-rk[i].xy)*vec2(1.,1.2);float l=length(o)+.001,b=(l-.1-e*1.15)*11.,a=exp(-b*b)*(1.-e)*rk[i].w;rr+=o/l*a*1.5;cn+=a;}}
vec3 r=normalize(q-cp);r.y=abs(r.y);r.x+=rr.x*.17+rr.y*.08;r.y+=rr.y*.12;vec3 lc=mix(hz*.6,lg,clamp(r.y*1.5,0.,1.));lc+=(sf*.05+lg*.42)*floor(smoothstep(.42,.74,nz(q.xz*vec2(.3,.5)+rr*.4+vec2(tm*.05,0.))*.7+nz(q.xz*vec2(.8,1.3)+vec2(tm*.07,3.))*.3)*3.99)/3.*rp.w;lc*=1.-dk*.55;
vec3 rc=lc;float s=.1;if(rf>.2)for(int i=0;i<14;i++){vec4 e=vp*vec4(q+r*s,1.);vec2 o=e.xy/e.w*.5+.5;if(o.y>.995||abs(o.x-.5)>.497)break;float b=e.w-dist(o);if(b>.01&&b<.45+s*.3){vec4 b2_=texture2D(b2,o);rc=mix(lc,mix(texture2D(t,o).rgb,b2_.rgb/max(b2_.a,.001),smoothstep(.3,.9,coc)*step(.02,b2_.a)),smoothstep(0.,.1,1.-o.y)*smoothstep(0.,.05,.5-abs(o.x-.5)));break;}s=s*1.27+.06;}
float a=dot(c,vec3(.3,.59,.11));rf*=(1.-smoothstep(.35,.8,a))*(1.15-.5*r.y);c=mix(c,rc*.88+c*.48,clamp(rf,0.,.76));c+=(lg*.5+.05)*min(cn,1.)*step(.01,rf);}}
#endif
`;
PANTUL_.rona_ = `
#ifndef RINGAN
{float a=dot(c,vec3(.3,.59,.11));c=mix(vec3(a),c,gj)*mix(gs,gh,smoothstep(.04,.6,a));}
#endif
`;
PANTUL_.u = () => ({ vp: { value: new D3.Matrix4() }, cp: { value: new D3.Vector3() }, lg: { value: new D3.Color(.2, .3, .4) }, gs: { value: new D3.Vector3(1, 1, 1) }, gh: { value: new D3.Vector3(1, 1, 1) }, gj: { value: 1 }, rp: { value: new D3.Vector4(0, 1, -9, 1) }, rk: { value: [...Array(6)].map(() => new D3.Vector4(0, 0, 1, 0)) } });
PANTUL_.siap = (u, C) => { u.vp.value.multiplyMatrices(C.projectionMatrix, C.matrixWorldInverse); u.cp.value.setFromMatrixPosition(C.matrixWorld); };
// ---- wet ground ------------------------------------------------------------------------------------------------------------------
// The same gentle waves here and in the shader, so a foot knows when it stands in a puddle
const genangan = (x, z) => Math.sin(x * .83 + 1.7 * Math.sin(z * .61)) + Math.sin(z * 1.27 + 1.3 * Math.sin(x * .47 + 1)) + .5 * Math.sin(x * 2.3 + z * 1.9), batasGenang = w => 2.15 - 1.7 * w;
const GENANG_F = `
#if defined(OPAQUE)&&!defined(KERING)
if(uH.w>0.&&vKaki.y<.45&&vKaki.y>-.35){float ng=inverseTransformDirection(nonPerturbedNormal,viewMatrix).y;if(ng>.8){vec2 q=(floor(vKaki.xz*22.)+.5)/22.;float g=sin(q.x*.83+1.7*sin(q.y*.61))+sin(q.y*1.27+1.3*sin(q.x*.47+1.))+.5*sin(q.x*2.3+q.y*1.9)-2.15+1.7*uH.w-3.*smoothstep(uH.t-2.,uH.t,q.y),b=(smoothstep(0.,.12,g)*.85+smoothstep(-.3,0.,g)*.1)*step(.955,ng);
#ifdef KILAP
b=max(b,.3*uH.w);
#endif
float s=smoothstep(-.95,-.15,q.y-uH.z+.45*sin(q.x*.9+sin(q.x*.37)*2.)+.2*sin(q.x*2.7));gl_FragColor.rgb*=1.-.5*b;gl_FragColor.rgb*=mix(vec3(1.),vec3(.7,.71,.76),s);gl_FragColor.a=1.-max(b,s*.2);}}
#endif`;
const BECEK_ = { value: 0 }, tepiBecek = (z, t = HALUS.t) => 3 * halus(Math.max(0, Math.min(1, (z - t + 2) / 2))), RENDAM_F = 'if(uBc>0.&&ip.y<.4){float g=sin(ip.x*.83+1.7*sin(ip.z*.61))+sin(ip.z*1.27+1.3*sin(ip.x*.47+1.))+.5*sin(ip.x*2.3+ip.z*1.9)-2.15+1.7*uBc;transformed*=1.-.8*smoothstep(-.12,.14,g);}'; // grass hardly grows in a puddle
function basahDi(x, z) { // 0 dry, 1 in water
  if (A.stream && (A.stream.lahar || A.stream.jurang) || A.lahar || onBridge(x, z) || diEs(x, z)) return 0; if (terendam(x, z) || waterD(x, z) < 1.12) return 1;
  return HALUS.w > 0 && naikBatu(x, z) < .3 && genangan(x, z) - tepiBecek(z) > batasGenang(HALUS.w) + .05 ? .6 : 0;
}
let riakKe = 0, tetesKe = 0; const JEJAK_AIR = new WeakMap();
function riakDi(x, z, k) { const q = LENS.mix.uniforms.rk.value[riakKe = (riakKe + 1) % 6]; q.set(x, z, 0, k); }
function percik(x, z, k) { riakDi(x, z + .1, k); burst(x, .08, z + .16, Math.round(7 * k), '#d4f2f6', 1.5 + k, { l: .42, g: 10, s: 4, up: 1.9 }); }
function injakAir(o) { // every step in the wet, and every landing
  if (!o) return; let q = JEJAK_AIR.get(o); if (!q) JEJAK_AIR.set(o, q = { x: o.x, z: o.z, a: 0 }); const di = (o.air || o.hop || o.y > .25) ? 1 : 0, d = Math.hypot(o.x - q.x, o.z - q.z), turun = q.a && !di; q.a = di; if (di) { q.x = o.x; q.z = o.z; return; } if (d > 3) { q.x = o.x; q.z = o.z; return; } if (d < .62 && !turun) return; q.x = o.x; q.z = o.z; const b = basahDi(o.x, o.z); if (b) percik(o.x, o.z, turun ? 1.5 * b : (.45 + Math.min(.4, d * .3)) * b);
}
// ---- leaves that let go, and fireflies ---------------------------------------------------------------------------------------------
const UDARA_U = { uT: TIME, uC: { value: new D3.Vector2() }, uA: { value: new D3.Color() }, uB: { value: new D3.Color() }, uK: { value: new D3.Color() }, uP: { value: new D3.Vector2() }, px: { value: 1 } }; let DAUNAN = null, KUNANGAN = null;
function buatUdara() {
  const g = daunG(1, .42, .3), I = DAUNAN = new D3.InstancedMesh(g, new D3.ShaderMaterial({ side: D3.DoubleSide, uniforms: UDARA_U, vertexShader: `uniform float uT;uniform vec2 uC;uniform vec3 uA,uB;varying vec3 vC;varying float vA;float h(float n){return fract(sin(n*78.233)*43758.5);}
void main(){float i=float(gl_InstanceID),s=h(i),q=h(i+31.),T=uT*(.055+.035*q)+s*7.,t=fract(T),k=floor(T),j=min(t/.74,1.),l=smoothstep(.97,1.,j);vec2 b=vec2(h(i*1.7+k*3.1),h(i*2.3+k*5.7+9.))*vec2(26.,17.);b=uC+mod(b-uC+vec2(13.,8.5),vec2(26.,17.))-vec2(13.,8.5);
float a=j*(17.+9.*q)+s*6.28;vec3 p=position*(.16+.08*q),f=vec3(p.x*cos(a)-p.y*sin(a),.02+p.z*.3,p.x*sin(a)+p.y*cos(a)),w=vec3(p.x*cos(a)-p.y*sin(a),p.x*sin(a)*.7+p.y*cos(a)*.7+p.z,p.z*cos(a)+p.y*.6);
vec3 c=vec3(b.x+(j-1.)*2.6+sin(j*15.+s*9.)*.55*(1.-j),.05+6.8*(1.-j),b.y+sin(j*11.+q*7.)*.35*(1.-j));vA=smoothstep(0.,.05,t)*smoothstep(1.,.93,t);vC=mix(uA,uB,h(i+k+77.))*mix(.55+.6*abs(sin(a)),.5,l);gl_Position=projectionMatrix*viewMatrix*vec4(c+mix(w,f,l)*vA,1.);}`, fragmentShader: 'varying vec3 vC;varying float vA;void main(){if(vA<.02)discard;gl_FragColor=vec4(vC,1.);}' }), 30), M = new D3.Matrix4(); for (let i = 0; i < 30; i++) I.setMatrixAt(i, M); I.frustumCulled = false; SC.add(I);
  const P = [], K = [], r = mkRand(19); for (let i = 0; i < 24; i++) { P.push(r() * 22, .35 + r() * 1.5, r() * 14); K.push(r() * 6.283, .6 + r() * .8, r() * 6.283); } const G = new D3.BufferGeometry(); G.setAttribute('position', new D3.Float32BufferAttribute(P, 3)); G.setAttribute('k', new D3.Float32BufferAttribute(K, 3));
  KUNANGAN = new D3.Points(G, new D3.ShaderMaterial({ transparent: true, depthWrite: false, blending: D3.AdditiveBlending, uniforms: UDARA_U, vertexShader: `attribute vec3 k;uniform float uT,px;uniform vec2 uC,uP;varying float a;void main(){vec3 p=position;float w=uT*k.y;p.xz=uC+mod(p.xz-uC+vec2(11.,7.),vec2(22.,14.))-vec2(11.,7.);p.x+=sin(w*.7+k.x)*.9+sin(w*1.9+k.z)*.25;p.z+=cos(w*.55+k.z)*.7;p.y+=sin(w*1.1+k.x)*.35+sin(w*2.7)*.08;vec2 d=p.xz-uP;float l=length(d)+.01,j=max(0.,1.7-l);p.xz+=d/l*j*.8;p.y+=j*.5;
float n=sin(w*1.25+k.x*3.);a=.06+.94*smoothstep(.1,.95,n);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);gl_PointSize=px*9.;}`, fragmentShader: 'varying float a;uniform vec3 uK;void main(){vec2 u=abs(floor(gl_PointCoord*9.)-4.);float l=u.x+u.y,i=l<1.5?1.:l<3.?.34:l<4.5?.1:0.;if(i<=0.)discard;gl_FragColor=vec4(uK*(l<1.5?2.6:1.2),i*a);}' })); KUNANGAN.frustumCulled = false; SC.add(KUNANGAN);
}
// ---- every picture -----------------------------------------------------------------------------------------------------------------
const PUTIH_RONA = [[1, 1, 1], [1, 1, 1], 1]; let udaraDi = '', udaraBasah = -1;
function pantulDraw(t, dt) {
  if (!DAUNAN) buatUdara(); const u = LENS.mix.uniforms, on = !mutu.rendah, a = state.area, senja_ = a === 'senja' && state.f.senjausai; NAFAS_.value.set(t * 1.5 % 6283, on ? 1 : 0);
  const malam = a === 'padang' && state.f.malam && !state.f.usai, D = on && GUGUR_DI[a], K = on && (malam ? KUNANG_MALAM : KUNANG_DI[a]); DAUNAN.visible = !!D; KUNANGAN.visible = !!K; HALUS.w = on ? senja_ ? .3 : BASAH_[a] || 0 : 0; BECEK_.value = HALUS.w; HALUS.z = on && A.laut !== undefined ? a === 'dermaga' ? LAUT.z : A.z1 + .3 : 999; HALUS.t = A.laut !== undefined ? A.z1 - .6 : 999; if (!on) return;
  UDARA_U.uC.value.set(look.x, look.z - 1); UDARA_U.uP.value.set(H.x, H.z); UDARA_U.px.value = Math.max(1, LENS.h / 620); if (D) { DAUNAN.count = Math.round(D[0] * 1.5); UDARA_U.uA.value.copy(lin(D[1])); UDARA_U.uB.value.copy(lin(D[2])); } if (K) { KUNANGAN.geometry.setDrawRange(0, K[0]); UDARA_U.uK.value.copy(lin(K[1])); }
  const R = malam ? [[.84, .96, 1.2], [1.05, 1.01, .9], 1.04] : RONA_DI[a] || PUTIH_RONA, k = udaraDi === a && dt ? 1 - Math.exp(-dt * 1.6) : 1, g = tune.rona_daerah; udaraDi = a; u.gs.value.lerp(V3.set(...R[0].map(v => 1 + (v - 1) * g)), k); u.gh.value.lerp(V3.set(...R[1].map(v => 1 + (v - 1) * g)), k); u.gj.value += (1 + (R[2] - 1) * g - u.gj.value) * k;
  u.lg.value.copy(SKY.color).multiplyScalar(A.sun[1] > 3.5 ? .36 : .27); u.rp.value.set(tune.pantulan, A.es && !senja_ ? .3 : 1, LAUT_DI[a] ?? -9, ['dasar', 'telaga', 'kota', 'kawah', 'jalantempa', 'tanggaturun'].includes(a) ? 0 : 1);
  for (const q of u.rk.value) q.z = Math.min(1, q.z + dt * 1.25); if (!dt || FILM && FILM.kosong) return; injakAir(H); if (state.f.kiru) injakAir(PET); if (TIM.lain) injakAir(TIM.lain); for (const f of FOES) if (!f.dead && !(f.in > 0) && Math.abs(f.x - H.x) < 10) injakAir(f);
  if (HALUS.w > 0 && (tetesKe -= dt) < 0) { tetesKe = .25 + vr() * .5; const x = look.x + (vr() - .5) * 15, z = look.z + (vr() - .5) * 9; if (basahDi(x, z)) riakDi(x, z, .55); } // drops from above
}
