// Himmel fürs Studio: Tageszeit, Dämmerung, Wolken, Sterne und Mond, dazu das Umgebungslicht.
import * as T from '../vendor/studio3d.js?v=1';
const VS = 'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}';
const FS = `varying vec3 vD;uniform vec3 sonne,mond,duft,wfarbe;uniform float tag,abend,dicht,dunst,sterne,zeit,decke,wdicht,hell,scheibe,glanz,skal;uniform int fein;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p,int o){float a=.5,r=0.;for(int i=0;i<o;i++){r+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return r;}
vec3 grund(vec3 d){float y=max(d.y,0.);vec2 a=normalize(d.xz+1e-5),b=normalize(sonne.xz+1e-5);float g=dot(a,b)*.5+.5;vec3 zen=mix(vec3(.004,.007,.022),vec3(.045,.15,.52),tag),hor=mix(vec3(.018,.026,.055),vec3(.36,.60,.90),tag);
hor=mix(hor,mix(vec3(.55,.26,.27),vec3(1.25,.5,.16),g*g),abend*.9);zen=mix(zen,vec3(.10,.14,.34),abend*.65);vec3 mid=mix(hor,vec3(.55,.35,.48),abend*.45);float k=pow(y,.48);vec3 c=mix(mix(hor,mid,smoothstep(0.,.25,k)),zen,smoothstep(.05,.9,k));
float s=max(dot(d,sonne),0.);c+=mix(vec3(1.,.42,.12),vec3(1.,.9,.72),smoothstep(.02,.4,sonne.y))*(pow(s,6.)*.10+pow(s,48.)*.22+pow(s,420.)*.5)*step(-.12,sonne.y)*(1.+glanz*2.);
vec3 du=duft*mix(.05,1.,tag)*mix(vec3(1.),vec3(1.2,.75,.55),abend);float nebel=clamp(dicht*1.35,0.,1.)*exp(-y*mix(9.,1.8,clamp(dunst*.12+dicht*.4,0.,1.)));c=mix(c,du,nebel*.85);return c;}
void main(){vec3 d=normalize(vD);vec3 c=grund(d);if(d.y<0.){vec3 b=mix(vec3(.02,.022,.028),duft*.42,tag*.8);c=mix(c,b,smoothstep(0.,-.35,d.y));}
if(scheibe>.5){float s=dot(d,sonne);vec3 sf=mix(vec3(1.,.35,.08),vec3(1.,.93,.8),smoothstep(0.,.35,sonne.y));c+=sf*smoothstep(.99955,.99975,s)*18.*step(-.05,d.y);
 float m=dot(d,mond);vec3 r=normalize(cross(mond,vec3(0.,1.,.01))),u=cross(r,mond);vec2 q=vec2(dot(d,r),dot(d,u))/.028;float k=smoothstep(1.,.96,length(q))*step(0.,m);c=mix(c,vec3(.9,.92,1.)*(.55+.55*n2(q*3.+7.))*1.4,k*(1.-tag*.75));
 if(tag<.6&&d.y>-.02){vec3 p=d*170.;vec3 i=floor(p);float v=h3(i);vec3 f=fract(p)-.5;float st=smoothstep(.34,.0,length(f+.3*(vec3(h3(i+3.),h3(i+5.),h3(i+9.))-.5)));c+=vec3(.8+.4*h3(i+1.),.9,.9+.4*h3(i+2.))*st*step(1.-sterne*.012,v)*(1.-tag/.6)*(.7+.3*sin(zeit*2.+v*400.))*1.6*smoothstep(-.02,.15,d.y);float mw=fb(d.xz*2.6/(abs(d.y)+.7)+vec2(d.x+d.z,d.x-d.z)*2.,4);c+=vec3(.05,.06,.1)*smoothstep(.45,.75,mw)*(1.-tag/.6)*.6;}}
if(decke>0.&&d.y>.01){vec2 p=d.xz/(d.y+.12)*1.15;vec2 w=vec2(zeit*.006,zeit*.0035);int o=fein>1?6:fein>0?5:4;float base=fb(p*1.1+w,o),gr=fb(p*.37-w*.4+9.,3);float b=base*.62+gr*.5;float sch=mix(.78,.28,decke);float k=smoothstep(sch,sch+.24,b);if(k>.001){vec2 l=normalize(sonne.xz+1e-4)*.13;float b2=fb((p+l)*1.1+w,fein>1?5:3)*.62+gr*.5;float li=clamp(.62+(b-b2)*2.8,0.,1.2);float s=max(dot(d,sonne),0.);vec3 hi=mix(vec3(.045,.05,.075),vec3(1.12,1.1,1.07),tag),lo=mix(vec3(.012,.015,.026),vec3(.42,.48,.58),tag);hi=mix(hi,vec3(1.35,.62,.34),abend*.85);lo=mix(lo,vec3(.36,.22,.3),abend*.75);vec3 wc=mix(lo,hi,li*(1.-.35*smoothstep(.25,1.,(b-sch)*2.)))*wfarbe;wc+=vec3(1.,.8,.55)*pow(s,24.)*(1.-k)*.9*tag;k*=smoothstep(.01,.13,d.y)*mix(.45,1.,wdicht);c=mix(c,wc,clamp(k,0.,1.));}}
gl_FragColor=vec4(c*hell*skal,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
const kl = (v, a, b) => v < a ? a : v > b ? b : v, gl = (a, b, v) => { const t = kl((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export class Himmel {
  constructor(r, s, klein) {
    this.r = r; this.s = s; this.u = { sonne: { value: new T.Vector3(.4, .8, .4) }, mond: { value: new T.Vector3(-.4, -.8, -.4) }, duft: { value: new T.Color('#c7d8ea') }, wfarbe: { value: new T.Color('#ffffff') }, tag: { value: 1 }, abend: { value: 0 }, dicht: { value: .3 }, dunst: { value: 0 }, sterne: { value: 1 }, zeit: { value: 0 }, decke: { value: .5 }, wdicht: { value: .7 }, hell: { value: 1 }, scheibe: { value: 1 }, glanz: { value: 0 }, skal: { value: 1 }, fein: { value: klein ? 0 : 1 } };
    const mk = u => new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: u, side: T.BackSide, depthWrite: false, depthTest: true, fog: false }); this.m = new T.Mesh(new T.SphereGeometry(1, 32, 16), mk(this.u)); this.m.frustumCulled = false; this.m.renderOrder = -10; s.add(this.m);
    this.u2 = { ...this.u, scheibe: { value: 0 }, fein: { value: 0 } }; this.es = new T.Scene(); const m2 = new T.Mesh(this.m.geometry, mk(this.u2)); m2.frustumCulled = false; this.es.add(m2); this.pm = new T.PMREMGenerator(r); this.key = ''; this.wann = 0;
  }
  /** Werte aus Lighting übernehmen. Ergibt Richtung, Farbe und Stärke der Sonne */
  setze(L) {
    const u = this.u, w = ((L.ClockTime ?? 14) - 6) / 12 * Math.PI, br = (L.GeographicLatitude || 0) * Math.PI / 180, so = L.sonne ? new T.Vector3(...L.sonne).normalize() : new T.Vector3(Math.cos(w) * .86, Math.sin(w), Math.cos(w) * .2 + .42 * Math.cos(br)).normalize(), y = so.y, f = {}; if (Array.isArray(L.fx)) for (const e of L.fx) f[e.k] = e; else Object.assign(f, L.fx);
    u.sonne.value.copy(so); u.mond.value.copy(so).negate(); if (u.mond.value.y < .1 && y < 0) u.mond.value.y = .1; u.mond.value.normalize(); u.tag.value = gl(-.12, .28, y); u.abend.value = gl(-.2, .0, y) * (1 - gl(.1, .42, y)); const A = f.Atmosphere, C = f.Clouds, S = f.Sky; u.dicht.value = A ? A.Density : .12; u.dunst.value = A ? A.Haze : 0; u.glanz.value = A ? A.Glare * .2 : 0; u.duft.value.set(A ? A.Color : '#c5d9ee'); u.decke.value = C ? (C.Enabled === false ? 0 : C.Cover) : L.wolken ?? .48; u.wdicht.value = C ? C.Density : .7; u.wfarbe.value.set(C?.Color || '#ffffff'); u.sterne.value = (S?.StarCount ?? 3000) / 3000; this.m.visible = L.himmel !== false;
    const nacht = y < -.06, r = nacht ? u.mond.value.clone() : so.clone(); if (r.y < .06) r.y = .06; r.normalize(); const st = nacht ? .42 * gl(.06, .25, -y) + .1 : 3.9 * gl(-.06, .3, y); const farbe = nacht ? new T.Color('#8fb0ff') : new T.Color('#fff1dc').lerp(new T.Color('#ff8a3c'), 1 - gl(.02, .42, y)); const nebel = u.duft.value.clone().multiplyScalar(.06 + .94 * u.tag.value).lerp(new T.Color(.9, .45, .28), u.abend.value * .45); return { r, st, farbe, tag: u.tag.value, abend: u.abend.value, nebel, f };
  }
  /** Umgebungslicht neu berechnen, wenn sich der Himmel sichtbar geändert hat */
  umgebung(t, sofort) {
    this.u.zeit.value = t; const u = this.u, k = [u.sonne.value.x, u.sonne.value.y, u.sonne.value.z, u.dicht.value, u.decke.value, u.wdicht.value].map(v => v.toFixed(2)).join() + u.duft.value.getHexString() + u.wfarbe.value.getHexString(); if (k === this.key || (!sofort && t - this.wann < .35)) return false; this.key = k; this.wann = t; const alt = this.rt, a = this.r.toneMapping; this.r.toneMapping = T.NoToneMapping; this.rt = this.pm.fromScene(this.es, .015, .1, 100, { size: this.fein || 128 }); this.r.toneMapping = a; this.s.environment = this.rt.texture; alt?.dispose(); return true;
  }
  weg() { this.rt?.dispose(); this.pm.dispose(); this.m.material.dispose(); this.s.remove(this.m); }
}
