// Bausteine für alle Materialien im Studio: Spiegelungen aus dem letzten Bild, Nässe mit Pfützen, Schnee und Fasen an Kanten.
// Die Spiegelungen funktionieren wie die Screen Space Reflections in Unreal: Der gespiegelte Strahl läuft durch das Bild von eben und sucht, wo er auftrifft.
import * as T from '../vendor/studio3d.js?v=1';
const M4 = () => ({ value: new T.Matrix4() }), V4 = (...a) => ({ value: new T.Vector4(...a) });
/** Werte für alle Materialien. Jede Szene setzt vor dem Zeichnen ihre eigenen ein.
 *  ssO: Stärke, bis zu welcher Rauheit, Weite, Ersatz aus dem Bild, wenn Nebel da ist. nass: Nässe, Schnee, Regen, Karte da. kante: Breite der Fase in Studs, Abnutzung */
export const SP = { ssT: { value: null }, ssV: M4(), ssP: V4(1, 1, 0, 0), ssO: V4(0, .5, 150, 0), nass: V4(0, 0, 0, 0), nassM: M4(), nassT: { value: null }, kante: { value: new T.Vector2(.06, 0) }, spz: { value: 0 } };
T.ShaderChunk.lights_fragment_maps = T.ShaderChunk.lights_fragment_maps.replace('radiance += iblRadiance;', '#ifdef KSSR\niblRadiance=spSpiegel(iblRadiance,geometryPosition,geometryViewDir,geometryNormal,material.roughness);\n#endif\nradiance += iblRadiance;');
const SSR = n => `
#define KSSR 1
uniform sampler2D ssT;uniform mat4 ssV;uniform vec4 ssP,ssO;
vec3 spSpiegel(vec3 env,vec3 p,vec3 v,vec3 n,float ra){float bz=fwidth(p.z);
if(ssO.x<=0.||ra>ssO.y)return env;vec3 r=reflect(-v,n);mat3 iv=transpose(mat3(viewMatrix));vec3 a=(ssV*vec4(iv*p+cameraPosition,1.)).xyz,d=normalize(mat3(ssV)*(iv*r));float zu=1.-smoothstep(.3,.85,d.z);if(zu<=0.)return env;
float o=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),w=.12-a.z*.012,t=w*(.35+o),vor=0.;bz*=2.2/max(a.z*a.z,.01);
for(int i=0;i<${n};i++){vec3 q=a+d*t;if(q.z>-.12||t>ssO.z)break;vec2 u=q.xy*ssP.xy/-q.z*.5+.5;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)break;float z=textureLod(ssT,u,0.).a,k=-q.z-z;
if(k>bz*q.z*q.z&&k<w*1.7+bz*q.z*q.z+.25-q.z*.012){float lo=vor,hi=t;for(int j=0;j<5;j++){float m=(lo+hi)*.5;q=a+d*m;u=q.xy*ssP.xy/-q.z*.5+.5;if(-q.z>textureLod(ssT,u,0.).a)hi=m;else lo=m;}
q=a+d*hi;u=q.xy*ssP.xy/-q.z*.5+.5;vec2 e=smoothstep(vec2(0.),vec2(.14,.1),u)*smoothstep(vec2(0.),vec2(.14,.1),1.-u);float s=e.x*e.y*zu*(1.-smoothstep(ssO.z*.55,ssO.z,hi))*(1.-smoothstep(ssO.y*.55,ssO.y,ra));float l=clamp(log2(1.+ra*ra*hi*ssP.z/-q.z),0.,5.);return mix(env,min(textureLod(ssT,u,l).rgb,vec3(14.)),s*ssO.x);}
vor=t;w*=1.17;t+=w;}
if(d.z<-.04){vec2 u=d.xy*ssP.xy/-d.z*.5+.5;bool fe=textureLod(ssT,u,0.).a>5e4;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.&&(fe||ssO.w>0.)){vec2 e=smoothstep(vec2(0.),vec2(.14,.1),u)*smoothstep(vec2(0.),vec2(.14,.1),1.-u);env=mix(env,min(textureLod(ssT,u,fe?clamp(log2(1.+ra*ra*ssP.z),0.,5.):5.5).rgb,vec3(fe?14.:2.)),(fe?1.:ssO.w)*e.x*e.y*zu*(1.-smoothstep(ssO.y*.55,ssO.y,ra))*ssO.x);}}return env;}`;
/** Nässe und Schnee: c Farbe, ra Rauheit, nv Richtung mit Relief, ng Richtung der glatten Fläche, pv Ort vor der Kamera, ho Höhe im Muster */
const NASS = fein => `
uniform vec4 nass;uniform float spz;${fein ? 'uniform mat4 nassM;uniform sampler2D nassT;' : ''}
float spN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+vec2(1.,1.),vec2(127.1,311.7))))*43758.5453);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
${fein ? `vec2 spRinge(vec2 p,float t){vec2 s=vec2(0.);for(int i=0;i<3;i++){vec2 q=p*(1.+float(i)*.37)+float(i)*17.3,c=floor(q),f=fract(q)-.5;float h=fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453),a=fract(t*(.8+h*.5)+h*7.);vec2 d=f-(vec2(fract(h*91.7),fract(h*47.3))-.5)*.45;float l=length(d),b=l-a*.46;s+=d/max(l,1e-3)*sin(b*46.)*smoothstep(.07,0.,abs(b))*(1.-a)*(1.-a);}return s;}
float spFrei(vec3 w){if(nass.w<.5)return 1.;vec3 q=(nassM*vec4(w,1.)).xyz;if(q.x<.01||q.y<.01||q.x>.99||q.y>.99)return 1.;float s=0.;for(int i=0;i<4;i++){float a=float(i)*1.5708+.6;s+=step(q.z-.0013,textureLod(nassT,q.xy+vec2(cos(a),sin(a))*.0009,0.).r);}return s*.25;}` : ''}
void spNaesse(inout vec3 c,inout float ra,inout vec3 nv,vec3 ng,vec3 pv,float ho,float me){if(nass.x+nass.y<=0.)return;mat3 iv=transpose(mat3(viewMatrix));vec3 w=iv*pv+cameraPosition,n=iv*ng;float up=clamp(n.y,0.,1.),fr=${fein ? 'spFrei(w+n*.45)' : '1.'};if(fr<=0.)return;
if(nass.x>0.){float g=nass.x*fr*(.45+.55*smoothstep(-.1,.7,n.y)),m=spN(w.xz*.052)*.62+spN(w.xz*.19+7.)*.28+spN(w.xz*.61)*.1,p=smoothstep(.0,.09,nass.x*.62+m*.62-.62-ho*.16)*smoothstep(.955,.992,up)*fr;
c*=mix(1.,.52,g*(1.-me))*mix(1.,.72,p*(1.-me));ra=mix(ra,min(ra,.16+ra*.3),g);ra=mix(ra,.025,p);vec3 f=ng;${fein ? 'if(nass.z>0.&&p>0.){vec2 q=spRinge(w.xz*.5,spz)*nass.z*.3;f=normalize(ng+mat3(viewMatrix)*vec3(q.x,0.,q.y));}' : ''}nv=normalize(mix(nv,f,p*.97));}
if(nass.y>0.){float m=spN(w.xz*.31)*.6+spN(w.xz*1.3)*.4,s=smoothstep(.34,.62,nass.y*1.25*smoothstep(.15,.8,up)*fr+m*.32+ho*.12-.3);c=mix(c,vec3(.86,.9,.97)*(.9+.1*m),s);ra=mix(ra,.82,s);nv=normalize(mix(nv,ng,s*.75));}}`;
/** alles zusammen. ssr: 0 aus, sonst Zahl der Schritte */
export const bausteine = (fein, ssr) => (ssr ? SSR(ssr) : '') + NASS(fein);
/** Fase an Kästen und Zylindern: Die Kante bekommt eine weiche Richtung und fängt so das Licht. Setzt kKa (0 bis 1 an der Kante) */
export const FASE = `float kKa=0.;if(vB.w>.5){float fo=floor(vB.w),b=fract(vB.w)>0.?fract(vB.w)*4.:kante.x;vec3 h=vKS*.5,q=vP0,nl=vN0;b=min(b,min(h.x,min(h.y,h.z))*.4);float px=length(fwidth(vP0))*.75,kr=clamp(b/max(px,1e-5),0.,1.);b=max(b,px);
if(fo<1.5){vec3 a=abs(vN0),e=(1.-smoothstep(vec3(0.),vec3(b),h-abs(q)))*step(a,vec3(.5))*kr;nl=normalize(vN0+sign(q)*e);kKa=max(e.x,max(e.y,e.z));}
else{if(fo>2.5){q=q.yxz;h=h.yxz;nl=nl.yxz;}float r=max(length(q.xz),1e-4),R=min(h.x,h.z);bool dk=abs(nl.y)>.7;float e=(1.-smoothstep(0.,b,dk?R-r:h.y-abs(q.y)))*kr;nl=normalize(nl+(dk?vec3(q.x,0.,q.z)/r:vec3(0.,sign(q.y),0.))*e);if(fo>2.5)nl=nl.yxz;kKa=e;}normal=normalize(vR0*nl)*faceDirection;}`;
/** Nummer fürs Material: 1 Kasten, 2 Zylinder stehend, 3 Zylinder liegend. fase in Studs, 0 nimmt den Wert der Welt, negativ heißt scharfe Kante */
export const fasennr = (form, fase) => { const f = form === 0 ? 1 : form === 2 ? 2 : form === 12 ? 3 : 0; return !f || fase < 0 ? 0 : f + (fase > 0 ? Math.min(.96, fase / 4) : 0); };
