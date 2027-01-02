// PROTOTYPE - NOT FOR PRODUCTION
// Finer surfaces, normal graphics only: the painted textures get real relief, metal and wet stone a small shine, and everything that stands on the ground a soft dark foot.
'use strict';
const HALUS = { a: 1, k: 1, b: 1, f: 2.8, w: 0, z: 999, t: 999 }; // a: relief, k: shine, b: dark foot. One box shared by every Lambert material (three keeps plain objects by reference)
(() => {
  const P = D3.ShaderLib.lambert, V = P.vertexShader, F = P.fragmentShader; P.uniforms.uH = { value: HALUS };
  P.vertexShader = V.replace('varying vec3 vViewPosition;', 'varying vec3 vViewPosition;\nvarying vec3 vKaki;').replace('#include <fog_vertex>', `#include <fog_vertex>
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vKaki=(modelMatrix*q).xyz;}`);
  P.fragmentShader = F.replace('void main() {', `struct Halus{float a;float k;float b;float f;float w;float z;float t;};uniform Halus uH;varying vec3 vKaki;
#if defined(USE_MAP)&&!defined(USE_ALPHATEST)&&!defined(USE_BUMPMAP)&&defined(OPAQUE)
#define RELIEF
#ifndef KASAR
#define KASAR .54
#endif
float tinggi_(vec3 c){return sqrt(dot(c,vec3(.3,.55,.15)));}
#endif
void main() {`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
#ifdef RELIEF
if(uH.a>0.){vec2 tz=vec2(textureSize(map,0)),e=1./tz,sx=dFdx(vMapUv)*tz,sy=dFdy(vMapUv)*tz;float jl=clamp(1.9-max(length(sx),length(sy)),0.,1.);
if(jl>0.){float h=tinggi_(sampledDiffuseColor.rgb);vec2 g=clamp(vec2(tinggi_(texture2D(map,vMapUv+vec2(e.x,0.)).rgb)-h,tinggi_(texture2D(map,vMapUv+vec2(0.,e.y)).rgb)-h),-.3,.3)*(KASAR*uH.a*jl);
vec2 dh=vec2(dot(g,sx),dot(g,sy));vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float dt_=dot(px,r1)*faceDirection;normal=normalize(abs(dt_)*normal-sign(dt_)*(dh.x*r1+dh.y*r2));}}
#endif
#ifndef USE_ALPHATEST
if(uH.b>0.&&vKaki.y<.9&&vKaki.y>-.2){float ng=inverseTransformDirection(nonPerturbedNormal,viewMatrix).y;float q=1.-smoothstep(-.05,.9,vKaki.y);diffuseColor.rgb*=mix(vec3(1.),vec3(.42,.44,.56),q*q*uH.b*(1.-smoothstep(.35,.8,ng)));}
#endif`).replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
#if defined(KILAP)&&NUM_DIR_LIGHTS>0
if(uH.k>0.){vec3 hv=normalize(normalize(vViewPosition)+directionalLights[0].direction);float sp=pow(saturate(dot(normal,hv)),18.)*KILAP*uH.k,lt=clamp(dot(reflectedLight.directDiffuse,vec3(1.))/(dot(diffuseColor.rgb,vec3(1.))*.9+.02),0.,1.);
#ifdef USE_MAP
sp*=.35+1.3*dot(sampledDiffuseColor.rgb,vec3(.33));
#endif
reflectedLight.directDiffuse+=directionalLights[0].color*sp*lt;}
#endif`).replace('#include <opaque_fragment>', `#include <opaque_fragment>${GENANG_F}`);
})();
// A soft dark patch on the ground under everything that stands there: one draw for the whole land
const TAPAK_ = { value: 1 };
function tapakBenda(G, daftar) {
  const D = daftar.filter(q => q[2] < 3.4 && q[3] < 3.4 && q[2] > .12); if (!D.length) return null; const m = new D3.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: TAPAK_ },
    vertexShader: 'varying vec2 vP,vR;void main(){vR=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz));vP=position.xz*(vR+.7);vec4 w=modelMatrix*vec4(vP.x+instanceMatrix[3].x,instanceMatrix[3].y,vP.y+instanceMatrix[3].z,1.);gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: 'varying vec2 vP,vR;uniform float uT;void main(){vec2 p=(floor(vP*18.)+.5)/18.,r=max(vR*.9-.25,vec2(.05)),q=max(abs(p)-r,0.);float d=length(q)/.85,a=1.-smoothstep(0.,1.,d);a=floor(a*5.+.5)/5.;gl_FragColor=vec4(.02,.03,.06,a*.58*uT);}' });
  const I = new D3.InstancedMesh(new D3.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), m, D.length), M = new D3.Matrix4(); D.forEach((q, i) => I.setMatrixAt(i, M.makeScale(q[2], 1, q[3]).setPosition(q[0], .022 + (i % 7) * .0006, q[1]))); I.userData.tapak = 1; I.userData.live = 1; I.frustumCulled = false; I.renderOrder = -1; G.add(I); return I;
}
function aturHalus(on) { HALUS.a = HALUS.k = HALUS.b = on ? 1 : 0; TAPAK_.value = on ? 1 : 0; for (const k in LANDS) if (LANDS[k].tapak) LANDS[k].tapak.visible = !!on; }
const kilapkan = (m, k) => { if (m) { m.defines = { ...m.defines, KILAP: k.toFixed(2) }; m.needsUpdate = true; } return m; };
const ratakan = (m, k = .1) => { if (m) { m.defines = { ...m.defines, KASAR: k.toFixed(2) }; m.needsUpdate = true; } return m; }; // cloth is soft: hardly any relief
function kilapRumah() { for (const k of ['merah', 'biru', 'hijau', 'plester']) ratakan(B_[k]); kilapkan(B_.besi, 1.1); kilapkan(B_.perak, 1.3); kilapkan(B_.emas, 1.3); kilapkan(B_.batu, .14); kilapkan(B_.genting, .16); }
