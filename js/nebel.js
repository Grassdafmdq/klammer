// Nebel mit sichtbarem Licht: Von der Kamera aus läuft für jeden Bildpunkt ein Strahl durch den Nebel und sammelt Sonne, Himmel und Lampen ein, mit Schatten.
// So entstehen Lichtkegel von Taschenlampen und Strahlen durch Fenster. In Unreal heißt das Volumetric Fog.
import * as T from '../vendor/studio3d.js?v=1';
export const NEBELLAMPEN = 10;
const VS = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const M4 = () => new T.Matrix4(), V3 = () => new T.Vector3(), V4 = () => new T.Vector4(), U = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { value: v }]));
const FS = `varying vec2 u;uniform sampler2D tiefe;uniform highp sampler2DShadow so,sp0,sp1,sp2;uniform mat4 pinv,cw,soM[2],spM[3];uniform vec4 soC[2];uniform float weit,dichte,hoehe,basis,schw,zeit,streu,lada;uniform vec3 nebelf,sonne,sonnef,wehen,fern;uniform int nl;uniform vec4 lp[LA],ld[LA];uniform vec3 lc[LA];uniform float ls[LA];
float hg(float m,float g){float k=1.+g*g-2.*g*m;return (1.-g*g)/(k*sqrt(k));}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float sonnig(vec3 w,float z){if(lada<.5)return 1.;for(int i=0;i<2;i++){if(z<soC[i].y){vec4 q=soM[i]*vec4(w,1.);if(q.z>1.)return 1.;return texture(so,vec3(q.xy,q.z-.002));}}return 1.;}
float spot(float n,vec3 w){if(n<-.5)return 1.;vec4 q=n<.5?spM[0]*vec4(w,1.):n<1.5?spM[1]*vec4(w,1.):spM[2]*vec4(w,1.);vec3 s=q.xyz/q.w;s.z-=.0006;if(q.w<=0.||s.x<0.||s.x>1.||s.y<0.||s.y>1.||s.z>1.)return 1.;return n<.5?texture(sp0,s):n<1.5?texture(sp1,s):texture(sp2,s);}
void main(){float d0=texture2D(tiefe,u).x;vec4 p=pinv*vec4(vec3(u,d0)*2.-1.,1.);vec3 z=p.xyz/p.w;float len=length(z);vec3 rv=z/len,ro=cw[3].xyz,rd=mat3(cw)*rv;float L=min(len,weit),j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),tr=1.,t0=0.,ph=hg(dot(rd,sonne),streu)*.08;vec3 S=vec3(0.);
for(int i=0;i<N;i++){float f=(float(i)+1.)/float(N),t1=L*(f*f*.6+f*.4),dt=t1-t0,t=mix(t0,t1,j);t0=t1;vec3 w=ro+rd*t;float de=dichte*exp(-max(0.,w.y-basis)/hoehe);if(schw>0.)de*=max(0.,mix(1.,n3(w*.075+wehen*zeit)*1.5+n3(w*.21+wehen*zeit*2.)*.9-.2,schw));if(de<1e-6)continue;vec3 e=nebelf+sonnef*ph*sonnig(w,-rv.z*t);
for(int k=0;k<nl;k++){vec3 q=lp[k].xyz-w;float d=length(q);if(d>lp[k].w)continue;vec3 l=q/max(d,1e-3);float x=d/lp[k].w,a=(1.-x*x*x*x);a=a*a/max(pow(d,1.5),.6);if(ld[k].w>-1.5){float c=dot(-l,ld[k].xyz);a*=smoothstep(ld[k].w,mix(ld[k].w,1.,.45),c);if(a<=0.)continue;a*=spot(ls[k],w);}e+=lc[k]*a*hg(dot(rd,l),.35);}
float s=exp(-de*dt);S+=tr*(1.-s)*e;tr*=s;if(tr<.01)break;}
if(d0>=.99999){float de=dichte*exp(-max(0.,ro.y+rd.y*weit-basis)/hoehe),s=rd.y<=0.?1.:1.-exp(-de*hoehe/max(rd.y,.002));s=max(s,smoothstep(.15,-.004,rd.y)*min(1.,dichte*120.));S+=tr*s*fern;tr*=1.-s;}
gl_FragColor=vec4(min(S,vec3(30.)),tr);}`;
const mat = (fs, u, o = {}) => new T.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, ...o });
const LIN = 'uniform sampler2D tiefe;uniform vec2 nf;float lin(vec2 q){float d=texture2D(tiefe,q).x;return nf.x*nf.y/(nf.y-d*(nf.y-nf.x));}';
export class Nebel {
  constructor(r) {
    this.r = r; this.q = new T.FullScreenQuad(); this.w = 0; const L = f => Array.from({ length: NEBELLAMPEN }, f);
    this.m = mat(FS, U({ tiefe: null, so: null, sp0: null, sp1: null, sp2: null, pinv: M4(), cw: M4(), soM: [M4(), M4()], soC: [V4(), V4()], spM: [M4(), M4(), M4()], weit: 160, dichte: .01, hoehe: 20, basis: 0, schw: 0, zeit: 0, streu: .5, lada: 0, nebelf: V3(), sonne: V3(), sonnef: V3(), wehen: V3(), fern: V3(), nl: 0, lp: L(V4), ld: L(V4), lc: L(V3), ls: L(() => -1) }), { defines: { N: 32, LA: NEBELLAMPEN } });
    this.b = mat(`varying vec2 u;uniform sampler2D t;uniform vec2 r;${LIN}void main(){float z=lin(u);vec4 s=texture2D(t,u)*.22;float g=.22;for(int i=1;i<=4;i++)for(int k=-1;k<=1;k+=2){vec2 q=u+r*float(i*k);float w=.19*exp(-float(i*i)*.085)*max(0.,1.-abs(lin(q)-z)/(z*.06+.2));s+=texture2D(t,q)*w;g+=w;}gl_FragColor=s/g;}`, U({ t: null, tiefe: null, r: new T.Vector2(), nf: new T.Vector2(.1, 1000) }));
    this.x = mat(`varying vec2 u;uniform sampler2D t;uniform vec2 px;${LIN}void main(){float z=lin(u);vec4 s=vec4(0.);float g=0.;for(int i=0;i<5;i++){vec2 o=i==0?vec2(0.):i==1?vec2(1.,.3):i==2?vec2(-.3,1.):i==3?vec2(-1.,-.3):vec2(.3,-1.);vec2 q=u+o*px;float w=1./(.02+abs(lin(q)-z)/(z*.05+.1));s+=texture2D(t,q)*w;g+=w;}gl_FragColor=s/g;}`, U({ t: null, tiefe: null, px: new T.Vector2(), nf: new T.Vector2(.1, 1000) }), { transparent: true, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.SrcAlphaFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor });
  }
  weg() { for (const k of ['m', 'b', 'x']) this[k].dispose(); this.A?.dispose(); this.B?.dispose(); this.q.dispose(); }
  groesse(w, h) { w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h)); if (w === this.w && h === this.h) return; this.w = w; this.h = h; this.A?.dispose(); this.B?.dispose(); const mk = () => new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter }); this.A = mk(); this.B = mk(); }
  lauf(m, ziel) { const r = this.r, a = r.autoClear; r.autoClear = false; this.q.material = m; r.setRenderTarget(ziel); this.q.render(r); r.autoClear = a; }
  /** ziel: Bild der Welt, tiefe: Tiefenbild, o: {dichte, hoehe, basis, schwaden, weit, streu, farbe, sonne, sonnef, zeit, wind, lampen: [{p, r, c, v, w, s}], sonnenlicht, spots, schritte, teiler} */
  zeichne(ziel, tiefe, cam, o) {
    const n = Math.max(1, o.teiler || 2); this.groesse(ziel.width / n, ziel.height / n); const u = this.m.uniforms, D = this.m.defines, S = o.schritte || 32; if (D.N !== S) { D.N = S; this.m.needsUpdate = true; }
    u.tiefe.value = this.b.uniforms.tiefe.value = this.x.uniforms.tiefe.value = tiefe; for (const m of [this.b, this.x]) m.uniforms.nf.value.set(cam.near, cam.far); u.pinv.value.copy(cam.projectionMatrixInverse); u.cw.value.copy(cam.matrixWorld); u.weit.value = o.weit; u.dichte.value = o.dichte; u.hoehe.value = Math.max(.5, o.hoehe); u.basis.value = o.basis || 0; u.schw.value = o.schwaden || 0; u.zeit.value = o.zeit || 0; u.streu.value = Math.min(.92, o.streu ?? .5); u.nebelf.value.set(...o.farbe); u.fern.value.set(...(o.fern || o.farbe)); u.sonne.value.copy(o.sonne); u.sonnef.value.set(...o.sonnef); u.wehen.value.set(...(o.wind || [.02, 0, .012]));
    const sm = o.sonnenlicht?.shadow, d = sm?.map?.depthTexture; u.lada.value = d && sm._matrices && o.sonnenlicht.castShadow ? 1 : 0; u.so.value = u.lada.value ? d : null; if (u.lada.value) for (let i = 0; i < 2; i++) { u.soM.value[i].copy(sm._matrices[i]); u.soC.value[i].copy(sm._cascadeData[i]); }
    for (let i = 0; i < 3; i++) { const l = o.spots?.[i], t = l?.castShadow && l.shadow.map?.depthTexture; u['sp' + i].value = t || null; if (t) u.spM.value[i].copy(l.shadow.matrix); }
    const L = o.lampen, k = Math.min(NEBELLAMPEN, L.length); u.nl.value = k; for (let i = 0; i < k; i++) { const l = L[i]; u.lp.value[i].set(...l.p, l.r); u.lc.value[i].set(...l.c); u.ld.value[i].set(...(l.v || [0, 0, 0]), l.w ?? -2); u.ls.value[i] = l.s >= 0 && u['sp' + l.s].value ? l.s : -1; }
    this.lauf(this.m, this.A); const b = this.b.uniforms; b.t.value = this.A.texture; b.r.value.set(1 / this.w, 0); this.lauf(this.b, this.B); b.t.value = this.B.texture; b.r.value.set(0, 1 / this.h); this.lauf(this.b, this.A); this.x.uniforms.t.value = this.A.texture; this.x.uniforms.px.value.set(.75 / this.w, .75 / this.h); this.lauf(this.x, ziel);
  }
}
