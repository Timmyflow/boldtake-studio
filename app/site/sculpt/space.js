// BOLDTAKE — a single photographic set, built in metres. The DOM contains the
// accessible controls. All geometry, including the screens, lives in WebGL.
import { makeGrain } from "./grain.js";
import { perfumeSet } from "./apres.js";
import { createOptics } from "./optics.js";
import { shoreline } from "./shore.js";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
const root = document.documentElement;
const sat = (x) => Math.min(1, Math.max(0, x)),
  mix = (a, b, t) => a + (b - a) * t;
function smooth(a, b, x) {
  const t = sat((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
const pi = Math.PI,
  TAU = 2 * pi,
  el = (s) => document.querySelector(s);
const vertex = `
varying vec3 localPos;
varying vec3 wp; varying vec3 n; varying vec2 st;
void main(){
  vec4 w=modelMatrix*vec4(position,1.);
  wp=w.xyz;
  st=uv;localPos=position;
  n=normalize(vec3(vec4(normalMatrix*vec4(normal,0.).xyz,0.)*viewMatrix));
  gl_Position=projectionMatrix*viewMatrix*w;
}`;
const common = `
varying vec3 wp; varying vec3 n; varying vec2 st;
uniform float time, day, stage, warmth, ignition;
uniform vec3 beacon;
uniform vec3 spill;
uniform float spillReach;
uniform vec2 viewport;
uniform float seam;
// The moving shadow tracks the exact boundary between light and dark copy.
float toneDay(){
  vec2 uv=gl_FragCoord.xy/viewport;
  float v=1.-uv.y+.067*(uv.x-.5);
  float feather=2./viewport.y;
  return day*(1.-smoothstep(seam-feather,seam+feather,v));
}
float hash(vec2 p){
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}

float rnd(vec2 p){ return (hash(p)-.5)/215.; }
const vec3 lime=vec3(.82,1.,.17);
const vec3 porcelain=vec3(.939,.941,.904);
uniform float move,flight;
uniform sampler2D grain;
vec3 lightcol(){return mix(vec3(.39,.61,.84),vec3(1.,.719,.416),warmth);}
float bell(float t,float w){return exp(-t*t*w);}
float field(vec2 p){return texture2D(grain,p*.5).r;}
float cloud(vec2 p){return texture2D(grain,p).g;}
uniform float waterY;
vec3 filmic(vec3 x){return x/(1.+max(x-.69,0.)*.97);}
vec3 dome(vec3 rd){
  vec3 sun=normalize(beacon-cameraPosition);
  vec2 a=rd.xy-sun.xy;
  float d=length(a*vec2(.91,1.22));
  float low=exp(-abs(rd.y)*5.75);
  vec3 base=mix(vec3(.009,.016,.039),vec3(.222,.336,.465),low);
  base+=vec3(.062,.142,.216)*bell(rd.y-.184,24.)*(.62+.36*rd.x);
  vec3 color=base+lightcol()*(.64*exp(-d*3.9)+.39*exp(-d*9.));
  color+=vec3(.63,.69,.731)*bell(rd.y-.012,750.)*.27;
  color+=lightcol()*(.14+.25*warmth)*low*bell(a.x,7.);
  color+=vec3(1.,.86,.71)*(.38*exp(-d*24.)+1.45*bell(d,3900.));
  return color*mix(1.,.34,stage);
}
// A long softbox above the product and two strips in the side walls.
// They remain in world coordinates as the camera crosses the set.
vec3 env(vec3 r){
  float roof=r.y+.32*r.z-.092*r.x;
  float a=r.x+.29*r.y-.38*r.z;
  vec3 c=mix(vec3(.009,.014,.022),vec3(.161,.185,.226),.5+.5*r.y);
  c+=vec3(.66,.81,1.0)*(.56*bell(roof-.41,44.)+1.19*bell(roof-.43,790.));
  c+=vec3(.92,.985,1.)*(.56*bell(roof+.22,267.)+.88*bell(a+.63,504.));
  c+=lightcol()*(.25*bell(a-.37,21.)+1.38*bell(a-.38,1116.));
  c+=vec3(.52,.6,.57)*bell(roof+.31,2600.);
  return c;
}
float chop(vec2 x){
  vec2 wind=vec2(time*.013,time*.055);
  return dot(vec3(field(x*.29+wind),field(x*.87-wind*.72),field(x*1.83+wind*1.16))-.5,vec3(.66,.26,.12));
}
float rippleAt(vec2 uv){
  float depth=abs(uv.y);
  float span=clamp((cameraPosition.y-waterY)/max(.05,depth),1.,48.);
  vec2 p=cameraPosition.xz+span*vec2(uv.x,-sqrt(max(.001,1.-dot(uv,uv))));
  vec2 u=vec2(p.x*.11-p.y*.009,p.y*.398+p.x*.025);
  float wave=chop(u)+.28*(field(u*vec2(2.7,3.25)-vec2(.065,.04)*time)-.5);
  return wave*smoothstep(.016,.128,depth);
}
vec3 lakeColor(vec3 color,vec3 dir,float rip){
  float depth=abs(dir.y);
  vec3 sun=normalize(beacon-cameraPosition);
  float dx=dir.x-sun.x+rip*(.262+depth*.49);
  float gloss=bell(dx,1340.)+.22*bell(dx,104.);
  float fresnel=pow(1.-clamp(depth+.071*rip,0.,1.),4.);
  vec3 water=mix(vec3(.012,.049,.059),color,.27+.69*fresnel);
  float glints=smoothstep(.16,.272,rip)*bell(depth-.22,22.);
  water+=vec3(.63,.57,.336)*glints*bell(dx,187.)*(1.-stage);
  water+=vec3(.021,.045,.047)*smoothstep(.05,.19,rip)*(.49+fresnel);
  float shine=smoothstep(.04,.23,rip+.062)*bell(depth-.15,18.);
  water+=lightcol()*gloss*(.031+shine*.89)*(1.-.77*stage);
  water+=vec3(.195,.221,.265)*rip*mix(.49,.12,stage);
  // Local reflection of the active gate in the ripples. The falloff
  // responds to portrait/landscape width and stays in lens coordinates.
  if(spillReach>.001){
    vec2 lens=gl_FragCoord.xy/viewport;
    float streak=bell((lens.x-.5+rip*.26)/spillReach,3.2);
    float taper=bell(lens.y-.203,68.)*(1.-smoothstep(.24,.31,lens.y));
    water+=spill*streak*taper*(.054+.29*smoothstep(-.06,.22,rip));
  }
  return water;
}
`;
const sky = `
uniform sampler2D filmMap,horizon;

uniform float reflection;
uniform mat4 objectInverse;
uniform vec3 glass;
vec3 bounced(vec3 dir,vec3 color,float ripple){
  vec3 o=(objectInverse*vec4(cameraPosition.x,2.*waterY-cameraPosition.y,cameraPosition.z,1.)).xyz;
  vec3 d=(objectInverse*vec4(dir.x+ripple*.126,-dir.y+ripple*.148,dir.z,0.)).xyz;
  if(d.z>=-.001)return color;
  vec2 q=o.xy+d.xy*((.101-o.z)/d.z);
  q.x-=glass.x*q.y;
  float b=max(abs(q.x),abs(q.y));
  float weight=reflection*(1.-smoothstep(-.52,.19,q.y));
  vec3 c=color+lime*.39*weight*exp(-abs(b-.5)*25.);
  if(b<.5){
    vec2 uv=vec2((q.x+glass.x*q.y)/(1.+glass.x),q.y);
    vec2 fit=min(vec2(1),vec2(glass.y,1./glass.y));
    uv=(uv+.5)*fit+(1.-fit)*vec2(glass.z,.5);
    c=mix(c,texture2D(filmMap,uv).rgb*.69+lime*.08,weight*.77);
  }
  return c;
}
void main(){
 vec3 eye=normalize(wp-cameraPosition);
 float daylight=toneDay();
 float vignette=smoothstep(.18,.82,length(gl_FragCoord.xy/viewport-.5));
 if(daylight>.999){
   // Raking daylight falling across the editing room floor.
   float band=eye.x-.34*eye.y+.033*cameraPosition.z;
   float sun=bell(band+.88,9.)+.5*bell(band+.23,56.);
   float line=sin((band+.01)*46.)*.5+.5;
   float foot=smoothstep(.05,.49,-eye.y);
   vec3 paper=porcelain+vec3(.047,.038,.029)*sun-vec3(.079,.065,.039)*foot;
   paper+=.027*foot*line*line*sun+.015*eye.y-.039*vignette;
   float glaze=1.-smoothstep(.795,1.,flight);
   float slit=gl_FragCoord.x/viewport.x-.19*eye.y-.15-.61*smoothstep(.756,.99,flight);
   paper+=vec3(.116,.085,.003)*glaze*(.62+bell(slit,24.));
   gl_FragColor=vec4(paper+rnd(gl_FragCoord.xy),1.);return;
 }
 bool lake=eye.y<0.;
 float rip=lake?rippleAt(eye.xy):0.;
 vec3 dir=normalize(vec3(eye.x+.048*rip,abs(eye.y)+.102*rip,eye.z));
 vec3 sun=normalize(beacon-cameraPosition);
 vec2 delta=dir.xy-sun.xy;
 vec3 c=dome(dir);
 vec2 q=dir.xy*vec2(.47,1.05)+vec2(time*.0018,.41);
 float vapor=cloud(q)*.71+cloud(q*2.65)*.29;
 float overcast=smoothstep(.32,.76,vapor+.08*dir.y);
 float border=bell(vapor-.51,240.);
 float shaft=delta.x-.54*delta.y;
 float fan=cloud(vec2(shaft*.94-time*.002,.55))*.64+cloud(vec2(shaft*3.4,.2))*.36;
 float sunbeam=bell(shaft,16.)*(.047+1.32*fan*fan);
 float light=(1.-stage)*smoothstep(.008,.175,dir.y);
 c*=1.-overcast*light*.34;
 c+=light*lightcol()*(.064*border*bell(delta.x,9.)+.48*sunbeam)*(1.-overcast*.77);
 c+=light*vec3(.045,.075,.15)*(vapor-.46);
 c+=lightcol()*(1.-stage)*(.078*bell(delta.y,15600.)+.066*bell(delta.y,1140.))*bell(delta.x,18.);
 // A distant alpine cirque beyond the moving banks. The same ray
 // samples its reflected image. Clouds and the sun stay in world space.
 float az=atan(dir.x,-dir.z);
 vec2 sampleDir=vec2(.46+.459*az+.0018*cameraPosition.x,.013+1.50*dir.y+.00042*(cameraPosition.z-12.));
 vec3 pass=texture2D(horizon,clamp(sampleDir,.001,.999)).rgb;
 float brightness=dot(pass,vec3(.21,.65,.14));
 float skylight=smoothstep(.53,.68,brightness)*smoothstep(.0,.155,dir.y);
 float veil=smoothstep(.57,.9,sampleDir.y)+.19*(1.-smoothstep(.065,.32,dir.y));
 vec3 massif=mix(vec3(.025,.058,.106),vec3(.53,.608,.72),clamp((brightness-.095)*1.6,0.,1.));
 massif+=vec3(.074,.105,.125)*exp(-dir.y*8.2);
 massif+=lightcol()*bell(delta.x,8.)*(.08+.22*brightness);
 massif*=mix(1.,.37,stage);
 c=mix(c,massif,(1.-veil)*(1.-skylight)*smoothstep(.001,.027,dir.y+.015));
 c+=vec3(.28,.313,.35)*bell(dir.y-.026,660.)*.19*(1.-stage);
 c+=lightcol()*bell(length(delta),720.)*.265*(1.-stage);
 if(lake){
   c=lakeColor(c,eye,rip);
   if(reflection>.01)c=bounced(eye,c,rip);
 }
 c+=ignition*vec3(.039,.042,.027);
 c*=1.-.37*vignette;
 gl_FragColor=vec4(mix(filmic(c),porcelain,daylight)+rnd(gl_FragCoord.xy),1.);
}
`;
const stone = `
uniform sampler2D graniteMap;
varying float mirror;
void main(){
 vec3 eye=normalize(wp-cameraPosition);
 float dist=length(wp-cameraPosition);
 float fog=1.-exp(-.024*max(0.,dist-4.));
 float h=abs(wp.y-waterY);
 float shore=exp(-h*2.);
 vec3 N=normalize(n);
 vec3 dir=vec3(eye.x,abs(eye.y),eye.z);
 vec3 sun=normalize(beacon-cameraPosition);
 float halo=bell(dir.x-sun.x,13.)*(1.-.7*stage);
 // Two scales of fractured granite, tilted bedding and a wet tide mark.
 if(mirror>.5) N.xz*=-1.;
 if(dot(N,vec3(eye.x,-abs(eye.y),eye.z))>0.)N=-N;
 // Use the steepest faces of each axis to hide stretched or repeating seams.
 vec3 axis=pow(abs(N),vec3(3.));
 axis/=max(.001,axis.x+axis.y+axis.z);
 float strata=cloud((wp.xz+vec2(h,-h)*.66)*.063)-.5;
 vec2 cliff=vec2(wp.z+.17*wp.x-.19*h,h+.175*wp.z-.22*wp.x)+vec2(.68,.36)*strata;
 vec3 block=texture2D(graniteMap,cliff*.157).rgb;
 vec3 chip=texture2D(graniteMap,vec2(-cliff.y+.37*wp.x,cliff.x)*.53).rgb;
 vec3 face=texture2D(graniteMap,vec2(wp.x+.17*h,h-.32*wp.x)*.246+strata*.27).rgb;
 vec3 cap=texture2D(graniteMap,wp.xz*.42+strata*.11).rgb;
 block=block*axis.x+cap*axis.y+face*axis.z;
 float lichen=cloud(cliff*.23);
 vec2 bevel=(block.xy-.5)*1.98+(chip.xy-.5)*.54;
 vec3 M=normalize(N+vec3(bevel.x*.68-.21*bevel.y,bevel.y,bevel.x));
 float grainy=clamp(block.z*.92+chip.z*.45-.15,.0,1.);
 float light=max(0.,dot(M,normalize(vec3(sun.x,.54,-.72))));
 float broken=smoothstep(.23,.65,cloud(vec2(wp.x-.43*h,wp.z+.55*h)*.069));
 float occlusion=smoothstep(.01,.8,block.z*.79+chip.z*.53);
 float back=pow(1.-min(abs(dot(eye,M)),1.),4.);
 float moss=smoothstep(.58,.95,lichen+.51*N.y-.19*strata)*smoothstep(.04,.39,h);
 float shine=dot(reflect(eye,M),sun);
 vec3 mineral=mix(vec3(.558,.554,.572),vec3(.302,.367,.192),moss);
 float shade=(.114+.50*light)*(.095+1.16*grainy)+.071*back*grainy;
 vec3 rock=vec3(.012,.017,.024)+mineral*shade;
 float fissure=smoothstep(.13,.72,grainy+.18*strata);
 rock*=(.43+.57*occlusion)*(.56+.52*fissure);
 rock+=vec3(.083,.078,.067)*fissure*grainy*(1.-moss);
 rock+=lightcol()*halo*(.015+.29*back+.34*light)*grainy*(.43+.89*broken);
 rock+=vec3(.063,.083,.113)*max(0.,M.y)*occlusion;
 rock+=lightcol()*(.05+.38*shore)*pow(max(0.,shine),39.);
 rock*=.69+.48*broken;
 rock*=mix(1.,.29,stage);
 vec3 air=dome(dir);
 // Diffuse the key over distant banks. Keep the near shore in silhouette.
 float shaft=dir.x-sun.x-.54*(dir.y-sun.y);
 float fan=cloud(vec2(shaft*.89-time*.002,.55));
 float veil=bell(shaft,15.)*smoothstep(8.,28.,dist)*(.027+fan*fan*.25);
 rock+=lightcol()*veil*(1.-stage);
 rock*=1.-.59*exp(-h*5.);
 float mist=(.009+.142*fog)*shore;
 // A thin polished band catches the sun just above the waterline.
 float seamWet=bell(h-.104-.058*strata,90.);
 rock+=lightcol()*seamWet*(.018+.28*halo*broken)*(.11+back+.65*grainy)*(1.-stage);
 rock*=.83+.17*smoothstep(.025,.31,h);
 rock*=.78+.31*smoothstep(.19,.57,block.z*.63+chip.z*.37);
 rock+=lightcol()*back*max(0.,M.y)*.12*broken*(1.-stage);
 mist+=.099*smoothstep(12.,32.,dist)*bell(h-1.1,.29)*(.44+halo);
 float drift=cloud(wp.xz*.041+vec2(.0,time*.0025));
 mist+=smoothstep(10.,39.,dist)*bell(h-.58,1.4)*(.16*drift);
 mist+=smoothstep(13.,38.,dist)*(.029+.095*halo)*bell(h-1.43,.83)*(.6+strata);
 vec3 c=mix(rock,air,min(.9,fog*.56+mist));
 c+=lightcol()*halo*exp(-h*.44)*(.009+fog*.067);
 if(mirror>.5){
    float rip=rippleAt(eye.xy);
    c=lakeColor(c*mix(.96,.74,fog),eye,rip);
 }
 c+=ignition*vec3(.019,.022,.018);
 float end=smoothstep(43.,75.,dist);
 c=mix(c,air*.63,end*.5);
 gl_FragColor=vec4(mix(filmic(c),porcelain,toneDay())+rnd(gl_FragCoord.xy),1.);
}
`;
const metal = `
uniform float acid,glow;
void main(){
 vec3 v=normalize(wp-cameraPosition),N=gl_FrontFacing?normalize(n):-normalize(n);
 vec3 r=reflect(v,N);
 float edge=pow(max(0.,1.-abs(dot(N,v))),3.);
 vec3 base=env(r)*(.64+.33*edge);
 base+=toneDay()*.22;
 base=mix(base,vec3(.46,.63,.035)+lime*(.94*edge+.52*env(r))+.15*env(r),acid);
 base=mix(base,lime*1.12,glow);
 gl_FragColor=vec4(base+rnd(gl_FragCoord.xy),1.);
}`;
const crystal = `
 uniform float grade, brilliance, clap;
 varying vec3 localPos;
 void main(){
   vec3 V=normalize(cameraPosition-wp), N=gl_FrontFacing?normalize(n):-normalize(n);
   vec3 R=reflect(-V,N);
   float edge=pow(1.-clamp(dot(V,N),0.,1.),3.);
   vec3 L=env(R);
   float t=localPos.y+localPos.x*.052+.09*sin(.7*time);
   float strips=(.5+.5*sin(261.*localPos.y+localPos.z*7.))*(1.-smoothstep(.003,.021,fwidth(localPos.y)));
   float machining=field(localPos.yz*vec2(1.43,8.2));
   float bevel=1.-smoothstep(.002,.016,abs(localPos.z-.062));
   float gasket=1.-smoothstep(.0,.007,abs(localPos.z-.014));
   float line=exp(-abs(t-.13-.43*sin(.52*time))*21.);
   vec3 enamel=vec3(.112,.167,.012)+.49*L*lime+lime*(edge*.21+.19*line)+vec3(.03,.05,.01)*strips;
   vec3 obsidian=vec3(.017,.026,.039)+L*(.31+.48*edge)+vec3(.062,.085,.102)*line+.041*machining;
   vec3 color=mix(obsidian,enamel,brilliance*(.36+.53*smoothstep(.04,.072,localPos.z)));
   color=mix(color,obsidian*.5,brilliance*gasket);
   color+=brilliance*bevel*(lime*.245+L*.63);
   if(grade>1.5)color=mix(obsidian,vec3(.031,.043,.054)+L*.86+lime*.061,brilliance);
   else if(grade>.5)color=mix(obsidian,lime*(.93+.16*line)+.22*L,brilliance);
   color+=vec3(1.,1.,.86)*(.75*line+.44*clap)*brilliance*(.23+edge*.75);
   gl_FragColor=vec4(color+rnd(gl_FragCoord.xy),1.);
 }`;
const stripes = `
 uniform float opposite;
 varying vec3 localPos;
 void main(){
   vec3 N=normalize(n),V=normalize(cameraPosition-wp);
   float rate=(localPos.x+.49+(opposite-.5)*1.35*localPos.y)*6.;
   float wave=cos(rate*6.283185);
   float grooves=field(localPos.xy*vec2(.19,6.));
   float rim=smoothstep(.026,.036,abs(localPos.y));
   float pinShadow=smoothstep(.02,.15,localPos.x+.41);
   float d=max(.01,fwidth(wave));
   float ink=smoothstep(-d,d,wave);
   float first=1.-smoothstep(.26,.28,abs(localPos.x-.17));
   vec3 face=mix(vec3(.028,.032,.037),mix(vec3(.87,.86,.79),lime,first),ink);
   vec3 L=env(reflect(-V,N));
   face=mix(vec3(.027,.031,.033),face,smoothstep(.15,.82,N.z));
   float side=.77+.23*smoothstep(-.5,.36,localPos.x);
   float shine=bell(localPos.x-.32+(move-.44)*5.,49.);
   vec3 c=face*(.78+.26*N.y+.18*N.z+.067*grooves)*side;
   c+=L*(.105+rim*.33)+vec3(.16,.165,.19)*shine;
   c*=.48+.52*pinShadow;
   c+=rim*(.084+.15*shine)+.046*ignition;
   gl_FragColor=vec4(filmic(c)+rnd(gl_FragCoord.xy),1.);
 }`;

const screen = `
uniform sampler2D stillMap,filmMap;
uniform float prismatic,clap,splice,priorAspect,develop,monitor;
uniform sampler2D priorMap;
uniform float slant,playing,opacity,aspect,sourceAspect,focus,dim;
uniform vec4 crop;
void main(){
 vec2 uv=st*crop.zw+crop.xy;
 if(crop.w<0.){
   float rip=rippleAt((gl_FragCoord.xy/viewport-.5)*vec2(viewport.x/viewport.y,1.));
   uv+=rip*vec2(.044,.109)*smoothstep(0.,.31,uv.y);
 }
 uv.x+=slant*(st.y-.5);
 uv.x=(uv.x-.5)/(1.+slant)+.5;
 vec2 scale=min(vec2(1.),vec2(aspect/sourceAspect,sourceAspect/aspect));
 uv=uv*scale+(1.-scale)*vec2(focus,.5);
 vec3 color=texture2D(stillMap,uv).rgb;
 if(playing>.001){
   vec3 moving=texture2D(filmMap,uv).rgb;
   color=mix(color,moving,playing);
 }
 if(splice>.001){
    vec2 fit=min(vec2(1.),vec2(aspect/priorAspect,priorAspect/aspect));
    vec3 prev=texture2D(priorMap,(st-.5)*fit+.5).rgb;
    float blade=st.x-.22*(st.y-.5)-mix(1.14,-.14,splice);
    color=mix(color,prev,smoothstep(-.014,.014,blade))+lime*.51*bell(blade,7500.);
 }
 if(monitor>.5){
   // The blank glass reflects the sky. The scene remains visible around
   // the external monitor, even when an example has been selected.
   vec2 glass=st-vec2(.68,.6);
   float spec=bell(glass.x-.24*glass.y,13.)*bell(glass.y,3.);
   float scan=.5+.5*sin(st.y*470.);
   if(monitor>1.5){
     color=color*vec3(.127,.175,.21)+vec3(.013,.029,.044)+spec*vec3(.116,.081,.047);
     color+=vec3(.009,.011,.013)*scan;
   }else {
     // Show the entire selected composition inside the field monitor.
     vec2 windowUV=(st-.5)/scale.yx+.5;
     vec2 border=min(windowUV,1.-windowUV);
     float aperture=smoothstep(-.003,.002,min(border.x,border.y));
     vec3 pillar=vec3(.012,.017,.024)+color*.057;
     color=mix(pillar,texture2D(stillMap,windowUV).rgb,aperture);
     color+=spec*vec3(.032,.026,.011);
   }
   vec2 p=abs(st-.5)*vec2(aspect,1.);
   float axis=(1.-smoothstep(.0005,.003,min(p.x,p.y)))*(1.-smoothstep(.028,.031,max(p.x,p.y)));
   color=mix(color,vec3(.85,.9,.7),axis*.57*step(1.5,monitor));
 }
 // The same diagonal as the opening: the still develops in colour
 // as the brief enters. This pass is confined to the photo's own UVs.
 if(develop < .9999) {
   float bleed=.14/aspect+.017;
   float line=st.x-.259*(st.y-.5)/aspect-mix(-bleed,1.+bleed,develop);
   float old=smoothstep(-.004,.004,line);
   float grey=dot(color,vec3(.23,.66,.11));
   vec3 negative=vec3(.031,.045,.062)+vec3(.51,.57,.65)*grey;
   color=mix(color,negative,old);
   float beam=abs(line)*aspect;
   color+=lime*(.9*(1.-smoothstep(.002,.006,beam))+.16*exp(-beam*42.));
   color+=vec3(.4,.41,.31)*bell(st.y-.28-.55*develop,79.)*exp(-beam*35.);
 }
 float f=pow(max(0.,1.-abs(dot(normalize(n),normalize(cameraPosition-wp)))),3.);
 if(prismatic>0.001){
   vec2 m=min(st,1.-st);
   float b=min(m.x,m.y*.94);
   float sweep=exp(-abs(st.y+.13*st.x-.56-.51*sin(.56*time+.9))*30.);
   vec3 R=reflect(normalize(wp-cameraPosition),normalize(n));
   vec3 lobe=env(R+vec3(.0,(st.y-.5)*.8,.0));
   vec3 coating=lobe*vec3(.043,.051,.043)+.036*sweep+vec3(.06,.095,.038)*f;
   float ridge=1.-smoothstep(.001,.024,b);
   float scallop=1.-smoothstep(.001,.005,abs(b-.008));
   float pin=1.-smoothstep(.0003,.0038,abs(b-.005));
   float shadow=(1.-smoothstep(.0,.093,m.y))*step(.5,st.y)*smoothstep(.28,.35,move);
   color*=1.-shadow*(.42-.31*clap);
   float edgeFlash=bell(st.x-.46-5.*(move-.488),7.)*exp(-abs(1.-st.y)*7.);
   coating+=clap*edgeFlash*vec3(.37,.381,.25);
   color=mix(color,color*vec3(.94,.977,1.03)+coating+ridge*(lobe*.48+lime*.115)+pin*lime*.45+scallop*lobe*.22,prismatic);
 }
 color=color*dim+.15*f;
 if(crop.w<0.){
    float rip=rippleAt((gl_FragCoord.xy/viewport-.5)*vec2(viewport.x/viewport.y,1.));
    color*=.81+.43*rip;
    color+=spill*.09*st.y;
 }
 float fade=crop.w<0.?pow(st.y,3.2):1.;
 gl_FragColor=vec4(color,opacity*fade);
}`;
function buildStage() {
  const surface = el("#space"),
    toggle = el("#mode");
  const options = {
    alpha: false,
    antialias: true,
    powerPreference: "high-performance",
    stencil: false,
  };
  const ctx = surface.getContext("webgl2", options);
  if (!ctx) return null;
  const renderer = new T.WebGLRenderer({
    canvas: surface,
    context: ctx,
    ...options,
  });
  renderer.setClearColor(0x111311);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(48, 1, 0.08, 175);
  let width,
    height,
    ratio,
    phone,
    dirty = true,
    cache = {},
    raf = 0,
    enabled = false,
    lost = false,
    wanted = true,
    hoverX = 0,
    hoverY = 0,
    px = 0,
    py = 0,
    pan = 0,
    panSpeed = 0,
    drift = 0,
    answer = 0,
    targetAnswer = 0;
  let outgoing = active,
    previous = active,
    prev = performance.now(),
    clock = 0,
    nowY = scrollY,
    uiService = -1,
    uiChoice = -1;
  const { grain, rand } = makeGrain();
  const uniforms = {
    spill: { value: new T.Vector3() },
    spillReach: { value: 0 },
    waterY: { value: 0 },
    grain: { value: grain },
    move: { value: 0 },
    flight: { value: 0 },
    time: { value: 0 },
    day: { value: 0 },
    ignition: { value: 0 },
    seam: { value: 1 },
    viewport: { value: new T.Vector2(1, 1) },
    stage: { value: 0 },
    warmth: { value: 1 },
    beacon: { value: new T.Vector3() },
  };
  function mat(code, extra = {}, ops = {}) {
    const u = { ...uniforms };
    Object.keys(extra).forEach((k) => (u[k] = { value: extra[k] }));
    return new T.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: common + code,
      uniforms: u,
      ...ops,
    });
  }
  function add(parent, obj) {
    parent.add(obj);
    return obj;
  }
  const mesh = (parent, g, m) => add(parent, new T.Mesh(g, m));
  const group = (parent) => add(parent, new T.Group());
  const black = mat(metal, { acid: 0, glow: 0 }, { side: T.DoubleSide });
  const steel = mat(metal, { acid: 0, glow: 0.31 });
  const green = mat(metal, { acid: 1, glow: 0 }, { side: T.DoubleSide });
  const beam = mat(metal, { acid: 1, glow: 1 });
  const landscape = new T.Scene();
  const background = mesh(
    landscape,
    new T.SphereGeometry(120, 32, 24),
    mat(
      sky,
      {
        objectInverse: new T.Matrix4(),
        glass: new T.Vector3(),
        reflection: 0,
        filmMap: null,
      },
      { side: T.BackSide, depthWrite: false },
    ),
  );
  background.renderOrder = -10;
  const world = group(landscape);
  const textureLoader = new T.TextureLoader(),
    cacheMap = new Map();
  function texture(src, prime = false) {
    if (!cacheMap.has(src)) {
      const t = textureLoader.load(
        src,
        (map) => {
          if (prime) {
            // Images can arrive after the idle compilation pass on a cold load.
            // Upload each map on arrival instead of batching both at the nozzle.
            const upload = () => {
              if (!enabled || lost || document.hidden) return;
              renderer.initTexture(map);
              invalidate();
            };
            if (window.requestIdleCallback)
              requestIdleCallback(upload, { timeout: 220 });
            else setTimeout(upload, 0);
          }
          invalidate();
        },
        undefined,
        () => fallback(),
      );
      t.anisotropy = 2;
      cacheMap.set(src, t);
    }
    return cacheMap.get(src);
  }
  const live = new T.VideoTexture(film);
  live.minFilter = T.LinearFilter;
  live.magFilter = T.LinearFilter;
  const poster = texture(works[0].poster);
  // A different silhouette at every depth. Each bank includes its own
  // reflected half, so silhouettes stay connected through the travelling shot.
  const mobileGPU = matchMedia("(pointer:coarse)").matches || compact;
  let perfume,
    primedMaps = false;
  const horizon = texture("media/ridge.webp");
  background.material.uniforms.horizon = { value: horizon };
  const granite = texture(
    mobileGPU ? "media/slate-sm.webp" : "media/slate.webp",
  );
  granite.wrapS = granite.wrapT = T.RepeatWrapping;
  const ridgeMat = mat(stone, { graniteMap: granite }, { side: T.DoubleSide });
  ridgeMat.vertexShader =
    "uniform vec2 viewport; uniform float time; varying float mirror;\n" +
    vertex.replace(
      "wp=w.xyz;",
      "mirror=uv.x; float narrow=uv.y*(1.-smoothstep(.46,1.55,viewport.x/viewport.y)); w.x*=1.-.69*narrow; w.y-=position.y*.47*narrow; wp=w.xyz; if(mirror>.5){float f=smoothstep(0.,.92,-position.y); wp.y+=f*(.038*sin(time+wp.z*25.)+.023*cos(wp.z*41.-time*1.32));wp.x+=f*.048*sin(wp.z*7.+time*.36); w.xyz=wp;}",
    );
  const hillside = new T.BufferGeometry(),
    bank = [],
    coords = [],
    indices = [];

  const optics = createOptics(
    renderer,
    scene,
    landscape,
    camera,
    uniforms,
    mobileGPU,
  );
  const shore = shoreline({
    world,
    bank,
    coords,
    indices,
    mobile: mobileGPU,
    mat,
    texture,
    mesh,
  });
  function ribbon(side, layer, center, depth, radius, reach, peak) {
    const count = mobileGPU ? 57 : 94;
    const levels = mobileGPU ? 6 : 9;
    const grid = [];
    const tilt = (rand() - 0.5) * 0.46;
    for (let i = 0; i <= count; i++) {
      const u = i / count,
        t = 2 * u - 1;
      const z = center + t * depth;
      const rib =
        1.1 * Math.sin(z * 1.28 + layer * 7.6) +
        0.52 * Math.cos(z * 3.18) +
        0.27 * Math.sin(z * 6.34);
      const crest = Math.pow(Math.max(0, 1 - Math.abs(t) ** 1.6), 0.68);
      const ridge =
        crest *
        peak *
        (0.81 +
          rib * 0.089 +
          0.116 * rand() +
          0.195 * Math.sin(t * 4.1 + layer * 5.3));
      const x =
        radius +
        reach * (0.72 * Math.pow(Math.abs(t), 1.62) + 0.095 * rib) +
        0.11 * rand();
      for (let j = 0; j <= levels; j++) {
        const v = j / levels;
        const scree =
          Math.sin(z * 1.15 + v * 3.1) * Math.sin(z * 0.65 - v * 5.7);
        const run = reach * (v + 0.42 * v * v + 0.117 * scree * v);
        let h = ridge * Math.sin(v * pi) ** (0.77 + 0.24 * Math.cos(z * 0.87));
        h += (rand() - 0.48) * 0.194 * peak * crest * (0.3 + v);
        h *=
          1 +
          0.112 * scree -
          0.137 * Math.max(0, Math.sin(5 * t + layer * 0.7));
        if (!j || !i || i === count || j === levels) h = 0;
        grid.push([
          side * (x + run * (0.96 + tilt * v) + (rand() - 0.5) * 0.37),
          Math.max(0, h),
          z + v * (tilt + rib * 0.15) + (rand() - 0.5) * 0.145,
        ]);
      }
    }
    shore.grow(grid, count, levels);
    for (let k = 0; k < 2; k++) {
      const start = bank.length / 3;
      for (const [x, y, z] of grid) {
        bank.push(x, k ? -y : y, z);
        coords.push(k, 0);
      }
      // Thin the distant silhouette and its mirror together. Keep the full
      // sample grid for the vegetation seed and the original shoreline.
      const stride = center < -50 ? 2 : 1;
      for (let i = 0; i < count; i += stride)
        for (let j = 0; j < levels; j++) {
          const a = start + i * (levels + 1) + j,
            b = a + (levels + 1) * Math.min(stride, count - i);
          if (side > 0) indices.push(a, b, a + 1, a + 1, b, b + 1);
          else indices.push(a, a + 1, b, a + 1, b + 1, b);
        }
    }
  }
  for (let side of [-1, 1]) {
    let k = 0;
    for (let [z, r, x, w, h] of [
      [1, 7.9, 5.15, 4.85, 3.98],
      [-10, 9.3, 6.8, 5.44, 5.44],
      [-21, 11.1, 5.07, 7, 5.94],
      [-37, 12, 8.2, 5.3, 6.92],
      [-54, 16, 9.5, 6.2, 5.4],
      [-68, 12, 6.1, 6.4, 6.06],
      [-87, 17, 7.4, 6, 6.8],
      [-106, 17, 4.8, 7, 8.4],
    ]) {
      ribbon(
        side,
        ++k + side,
        z + side * 2.4,
        r,
        x + side * 0.6,
        w,
        h * (side < 0 ? 1.19 : 0.85),
      );
    }
  }
  const canopy = shore.place();
  hillside.setAttribute("position", new T.Float32BufferAttribute(bank, 3));
  hillside.setAttribute("uv", new T.Float32BufferAttribute(coords, 2));
  hillside.setIndex(indices);
  hillside.computeVertexNormals();
  mesh(world, hillside, ridgeMat).renderOrder = -1;
  // Slender glints, drifting in the shafts of light.
  const specks = new Float32Array(3 * (mobileGPU ? 540 : 840));
  for (let i = 0; i < specks.length; i += 3) {
    specks[i] = (rand() - 0.5) * 22;
    specks[i + 1] = rand() * 11;
    specks[i + 2] = rand() * 80 - 65;
  }
  const stars = new T.BufferGeometry();
  stars.setAttribute("position", new T.BufferAttribute(specks, 3));
  const dust = add(
    scene,
    new T.Points(
      stars,
      new T.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        vertexShader: `
 uniform float time;uniform vec2 viewport;varying float fade;
 void main(){vec3 p=position;
 p.x+=.13*sin(time*.28+p.y);p.y+=.17*sin(time*.36+p.x);
 vec4 v=modelViewMatrix*vec4(p,1.);
 float nearBlur=1.-smoothstep(1.,5.6,-v.z);
 gl_PointSize=clamp((.013+.023*nearBlur)*viewport.y/max(1.2,-v.z),1.,18.);
 fade=smoothstep(.65,2.7,-v.z)*(1.-smoothstep(8.,23.,-v.z))*(1.-.73*nearBlur);
 gl_Position=projectionMatrix*v;}`,
        fragmentShader: `
 uniform float day;varying float fade;
 void main(){gl_FragColor=vec4(mix(vec3(.97,1.,.8),vec3(.39,.42,.25),day),.55*fade*(1.-smoothstep(.11,.5,length(gl_PointCoord-.5))));}`,
      }),
    ),
  );
  const plane = new T.PlaneGeometry(1, 1);
  function photo(node, src, aspect) {
    const m = mat(
      screen,
      {
        stillMap: texture(src),
        filmMap: poster,
        slant: 0,
        prismatic: 0,
        monitor: 0,
        clap: 0,
        splice: 0,
        develop: 1,
        priorMap: poster,
        priorAspect: 1,
        playing: 0,
        opacity: 1,
        aspect,
        sourceAspect: 1.77778,
        focus: 0.5,
        dim: 1,
        crop: new T.Vector4(0, 0, 1, 1),
      },
      { transparent: true },
    );
    return mesh(node, plane, m);
  }
  // WebKit can try uploading every bound sampler while a new movie is
  // being decoded, even when the shader is displaying the cover image.
  function hasFrame() {
    return (
      source === active &&
      film.readyState >= 2 &&
      film.videoWidth > 0 &&
      film.videoHeight > 0 &&
      !film.error
    );
  }
  let videoMix = 0,
    cutFrom = -1;
  function image(panel, src, aspect, focus = 0.5, video = false) {
    const u = panel.material.uniforms;
    const t = texture(src);
    u.stillMap.value = t;
    u.sourceAspect.value = t.image ? t.image.width / t.image.height : 1.77778;
    u.aspect.value = aspect;
    u.focus.value = focus;
    u.playing.value = video && hasFrame() ? videoMix : 0;
    u.filmMap.value = u.playing.value ? live : t;
    if (u.playing.value)
      u.sourceAspect.value = film.videoWidth / film.videoHeight;
  }
  // Milled edges pick up the sky as each object turns.
  function bevel(w, h, d, r = 0.024, slope = 0) {
    const g = new RoundedBoxGeometry(w, h, d, mobileGPU ? 1 : 2, r);
    if (slope) {
      const m = new T.Matrix4().set(
        1,
        slope,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1,
      );
      g.applyMatrix4(m);
    }
    return g;
  }
  // One machined / becomes the first screening surface. A uniform shears
  // the plane and its bevels by the same amount, without stretching faces.
  const rig = group(scene),
    edgeGroup = group(rig);
  const shear = { value: 0.62 },
    brilliance = { value: 1 },
    clap = { value: 0 };
  function cutSurface(object) {
    const shader = object.material;
    shader.uniforms.shear = shear;
    shader.uniforms.brilliance = brilliance;
    shader.uniforms.clap = clap;
    shader.vertexShader =
      "uniform float shear;\n" +
      vertex
        .replace(
          "vec4 w=modelMatrix*vec4(position,1.);",
          "vec4 w=modelMatrix*vec4(position.x+shear*position.y,position.yz,1.);",
        )
        .replace(
          "vec4(normal,0.)",
          "vec4(normal.x,normal.y-shear*normal.x,normal.z,0.)",
        );
    object.frustumCulled = false;
    return object;
  }
  const prism = mat(crystal, { grade: 0 }, { side: T.DoubleSide });
  const band = mat(crystal, { grade: 1 }, { side: T.DoubleSide });
  const trim = mat(crystal, { grade: 2 }, { side: T.DoubleSide });
  cutSurface(mesh(edgeGroup, bevel(1, 1, 0.188, 0.025), prism));
  cutSurface(
    mesh(edgeGroup, bevel(1.006, 1.004, 0.022, 0.009), band),
  ).position.z = -0.041;
  cutSurface(
    mesh(edgeGroup, bevel(0.988, 0.991, 0.014, 0.006), trim),
  ).position.z = 0.093;
  const heroFilm = cutSurface(photo(rig, works[0].poster, 1));
  heroFilm.position.z = 0.101;
  heroFilm.material.uniforms.prismatic = { value: 1 };
  const railMaterial = mat(stripes, { opposite: 0 });
  const capMaterial = mat(stripes, { opposite: 1 });
  const clapper = group(rig),
    arm = group(clapper);
  const foot = mesh(clapper, bevel(1, 0.076, 0.1, 0.009), railMaterial);
  foot.position.set(0, 0.038, 0);
  arm.position.set(-0.46, 0.077, 0);
  const rail = mesh(arm, bevel(1, 0.076, 0.1, 0.009), capMaterial);
  rail.position.set(0.46, 0.038, 0);
  // The upper rail turns about the pin in the lower rail, even in reverse.
  const hinge = mesh(clapper, bevel(0.099, 0.141, 0.023, 0.011), black);
  hinge.position.set(-0.451, 0.076, 0.061);
  // Brushed stainless hinge pins. Their faces stay round in both framings.
  const pins = [];
  const fastener = mat(`varying vec3 localPos;
    void main(){
      vec2 p=localPos.xy;
      float r=length(p),a=atan(p.y,p.x);
      float shine=.49+.38*cos(a*2.-move*7.-.7)+.13*sin(a*8.);
      vec3 c=vec3(.73,.78,.83)*(.32+.78*shine);
      float screw=max(abs(p.y+.3*p.x)-.096,abs(p.x)-.48);
      c*=.11+.89*smoothstep(-.04,.052,screw);
      c*=1.-.81*smoothstep(.63,.78,r);
      c+=vec3(.48,.52,.56)*bell(r-.878,120.)*shine;
      gl_FragColor=vec4(c,1.);
    }`);
  for (let i = 0; i < 2; i++) {
    const pin = mesh(clapper, new T.CircleGeometry(1, 24), fastener);
    pin.position.set(-0.453, 0.045 + i * 0.061, 0.076);
    pins.push(pin);
  }
  const footStrip = mesh(clapper, bevel(0.987, 0.004, 0.013, 0.001), beam);
  footStrip.position.set(0.005, 0.005, 0.051);

  const boards = Array.from({ length: 7 }, (_, idx) => {
    const k = idx - 3;
    const node = k ? group(scene) : rig;
    if (k) {
      mesh(node, bevel(1, 1, 0.026, 0.005), black);
      mesh(node, bevel(1, 0.003, 0.005, 0.001), green).position.set(
        0,
        -0.498,
        0.014,
      );
    }
    const face = k ? photo(node, works[0].poster, 1) : heroFilm;
    if (k) face.position.z = 0.014;
    const echo = photo(node, works[0].poster, 1);
    echo.position.set(0, -1.018, 0.011);
    echo.material.uniforms.crop.value.set(0, 1, 1, -1);
    echo.material.depthWrite = false;
    return { node, face, echo, k };
  });

  const frames = group(scene);
  const plate = mesh(frames, bevel(1, 1, 0.035, 0.008), black);
  plate.position.z = -0.019;
  const sample = photo(frames, works[8].poster, 1);
  const serviceSource = (i) => {
    const n = serviceWorks[i];
    return n === 5 ? works[n].poster : "media/still-" + n + ".jpg";
  };
  // A separate film back on the same shore. The background is a local
  // plate from this camera, not another scene rendered at mobile DPR.
  const portrait = group(scene);
  const lakePlate = "media/evening.webp";
  const lakeBack = photo(portrait, works[0].poster, 1);
  const fieldMonitor = group(portrait);
  const endPhoto = photo(fieldMonitor, works[0].poster, 1);
  const frameMetal = mat(`
    void main(){
      vec3 viewDir=normalize(wp-cameraPosition);
      vec3 spec=env(reflect(viewDir,normalize(n)));
      float light=smoothstep(.02,.58,st.y+.32*st.x);
      vec3 metal=vec3(.03,.037,.04)+(.033+.185*light)*spec;
      metal+=lightcol()*bell(st.y-.989,1300.)*.48*st.x;
      gl_FragColor=vec4(metal+rnd(gl_FragCoord.xy),1.);
    }`);
  // Rounded aluminium housing, rubber gasket, control wheel and tally light.
  const casework = mesh(
    fieldMonitor,
    bevel(1.113, 1.186, 0.109, 0.038),
    frameMetal,
  );
  casework.position.z = -0.061;
  const gasket = mesh(fieldMonitor, bevel(1.023, 1.04, 0.045, 0.012), black);
  gasket.position.z = -0.023;
  // The grip runs behind the typography to the end of the contact frame.
  const gripPost = mesh(
    fieldMonitor,
    bevel(0.055, 1, 0.048, 0.009),
    frameMetal,
  );
  const sidePost = mesh(fieldMonitor, bevel(0.007, 1, 0.048, 0.003), black);
  mesh(fieldMonitor, bevel(0.186, 0.073, 0.118, 0.02), black).position.set(
    0,
    -0.616,
    -0.02,
  );
  mesh(fieldMonitor, bevel(0.022, 0.172, 0.055, 0.009), black).position.set(
    0.562,
    -0.058,
    -0.039,
  );
  mesh(fieldMonitor, bevel(0.036, 0.011, 0.006, 0.002), beam).position.set(
    0.449,
    0.554,
    -0.003,
  );
  let developed = -2,
    changedAt = -Infinity;
  // A cine prime, built around the optical axis. The iris and witness
  // marks react to a change of service, package or focus in the FAQ.
  const iris = group(scene),
    barrel = group(iris);
  const annulus = (r, width, z, material, parent = iris) => {
    const ring = mesh(parent, new T.TorusGeometry(r, width, 10, 96), material);
    ring.position.z = z;
    return ring;
  };
  const wall = new T.CylinderGeometry(0.455, 0.485, 0.38, 96);
  wall.rotateX(pi * 0.5);
  mesh(iris, wall, black);
  const collar = mesh(
    barrel,
    new T.CylinderGeometry(0.5, 0.5, 0.15, 112, 1, true),
    mat(`
    void main(){
      vec3 V=normalize(cameraPosition-wp);
      float serration=sin(6.283185*st.x*112.)*(1.-smoothstep(.002,.01,fwidth(st.x)));
      vec3 L=env(reflect(-V,normalize(n)));
      gl_FragColor=vec4((.061+.39*L)*(.72+.28*serration)+.03,1.);
    }`),
  );
  collar.rotation.x = pi * 0.5;
  annulus(0.478, 0.013, -0.134, steel);
  annulus(0.479, 0.006, -0.114, green);
  annulus(0.478, 0.012, 0.081, steel);
  annulus(0.447, 0.014, 0.188, black);
  annulus(0.423, 0.004, 0.19, steel);
  annulus(0.35, 0.012, 0.193, black);
  annulus(0.336, 0.006, 0.196, green);
  annulus(0.304, 0.009, 0.197, steel);
  const focusRing = mesh(
    barrel,
    new T.RingGeometry(0.357, 0.426, 128),
    mat(`
    varying vec3 localPos;
    void main(){
      float rad=length(localPos.xy);
      float u=atan(localPos.y,localPos.x)/6.283185+.5;
      float major=step(.8,cos(6.283185*u*20.));
      float span=clamp(fwidth(u)*50.,.034,.46);
      float lines=1.-smoothstep(.14-span,.14+span,abs(fract(u*100.+.5)-.5));
      float ink=smoothstep(.386-major*.019,.389-major*.019,rad)*(1.-smoothstep(.408,.415,rad))*lines;
      vec3 tint=mix(vec3(.62,.68,.67),lime,step(.955,u));
      gl_FragColor=vec4(vec3(.048,.057,.061)+tint*ink,1.);
    }`),
  );
  focusRing.position.z = 0.195;
  // A convex front element, stepped aperture and anti-reflective coating.
  const lensMat = mat(
    `
  varying vec3 localPos;
  uniform float opening,spin;
  void main(){
    vec2 p=localPos.xy/.31;
    float r=length(p),a=atan(p.y,p.x)+spin;
    float seg=6.283185/11.;
    float f=mod(a+seg*.5,seg)-seg*.5;
    float hole=opening/cos(f);
    float vane=fract((a+r*1.57)/seg);
    vec3 N=normalize(n);
    vec3 R=reflect(normalize(wp-cameraPosition),N);
    vec3 coating=mix(vec3(.031,.048,.066),vec3(.045,.078,.067),r);
    coating+=.06*vec3(.34,.63,.79)*sin(r*34.+.36*sin(a));
    vec3 c=vec3(.007,.009,.023);
    c+=mix(vec3(.145,.181,.189),vec3(.026,.039,.05),vane)*smoothstep(hole-.01,hole+.01,r)*(.54+.46*cos(a));
    c+=coating*(.67+.31*cos(10.*r));
    c+=vec3(.081,.151,.211)*env(R);
    c+=vec3(.27,.44,.26)*bell(r-.755,490.)*max(0.,sin(a*2.));
    vec2 spot=p-vec2(-.32+.19*sin(spin),.44+.1*cos(spin));
    float softbox=max(abs(spot.x-.47*spot.y)-.083,abs(spot.y)-.031);
    c+=vec3(.58,.81,.94)*(.66*(1.-smoothstep(.0,.031,softbox))+.43*bell(length(spot),51.));
    float arc=bell(r-.827,540.)*bell(p.x-.14*p.y-.38,7.);
    c+=vec3(.41,.57,.72)*arc;
    c+=vec3(.33,.23,.09)*bell(r-.59,580.)*bell(p.x+.55,24.);
    c+=vec3(.09,.105,.131)*bell(r-hole-.011,2700.);
    c+=vec3(.31,.31,.59)*bell(length(p-vec2(.35,-.33)),22.);
    float slash=max(abs(p.x-.265*p.y)-.064,abs(p.y)-.318);
    c+=lime*(.98*(1.-smoothstep(0.,.016,slash))+.20*exp(-max(.0,slash)*9.));
    c*=1.-.74*smoothstep(.83,1.,r);
    gl_FragColor=vec4(c+rnd(gl_FragCoord.xy),1.);
  }`,
    { opening: 0.5, spin: 0 },
  );
  const optic = mesh(
    iris,
    new T.SphereGeometry(0.31, 80, 38, 0, TAU, 0, pi * 0.5).rotateX(pi * 0.5),
    lensMat,
  );
  optic.scale.z = 0.29;
  optic.position.z = 0.195;
  const indexMark = mesh(iris, bevel(0.013, 0.035, 0.014, 0.003, 0.265), beam);
  indexMark.position.set(0, 0.437, 0.197);
  const finish = group(scene);
  const endGlass = mat(
    crystal,
    { grade: 0, brilliance: 1, clap: 0 },
    { side: T.DoubleSide },
  );
  mesh(finish, bevel(0.188, 1, 0.123, 0.015, 0.265), endGlass);
  const endInlay = mesh(
    finish,
    bevel(0.167, 0.977, 0.005, 0.002, 0.265),
    green,
  );
  endInlay.position.z = 0.062;
  const inlay = mesh(finish, bevel(0.013, 0.975, 0.01, 0.004, 0.265), beam);
  inlay.position.set(-0.072, 0, 0.065);

  const studio = group(scene);
  // One instanced colonnade. The changing solar stripes share the
  // direction of the slash on the wordmark.
  const ivory = mat(
    `
 void main(){
   float f=toneDay();
   if(f<.003)discard;
   vec3 N=normalize(n),rd=normalize(wp-cameraPosition);
   float stripe=wp.y-wp.z*.54+wp.x*.072;
   float shafts=smoothstep(-.36,.46,sin(stripe*1.76));
   float edge=1.-abs(dot(rd,N));
   float diffuse=max(0.,dot(N,normalize(vec3(-.69,.37,.5))));
   float mood=.806+.069*diffuse+.038*shafts+.046*edge*edge+.022*field(wp.yz*.05);
   mood+=.022*cloud(wp.xy*.18)+.016*bell(wp.x-.3*wp.y-5.,4.);
   vec3 c=vec3(1.,.995,.953)*mood;
   float fog=smoothstep(7.,28.,length(wp-cameraPosition));
   gl_FragColor=vec4(mix(c,porcelain,fog)+rnd(gl_FragCoord.xy),f);
 }`,
    {},
    { side: T.FrontSide, transparent: true, depthWrite: false },
  );
  ivory.vertexShader = vertex
    .replace(
      "modelMatrix*vec4(position,1.)",
      "modelMatrix*instanceMatrix*vec4(position,1.)",
    )
    .replace(
      "normalMatrix*vec4(normal,0.).xyz",
      "normalMatrix*mat3(instanceMatrix)*normal",
    );
  const doors = new T.InstancedMesh(
    bevel(0.61, 15, 1.17, 0.073, 0.265),
    ivory,
    32,
  );
  doors.renderOrder = -3;
  const dummy = new T.Object3D();
  for (let i = 0; i < doors.count; i++) {
    const side = i % 2 ? 1 : -1;
    dummy.position.set(
      side * (6.48 + Math.sin(i * 0.14) * 1.55) - 0.75,
      3,
      -23 - Math.floor(i / 2) * 1.42,
    );
    dummy.rotation.y = side * 0.35;
    dummy.updateMatrix();
    doors.setMatrixAt(i, dummy.matrix);
  }
  studio.add(doors);
  // A luminous stream trades a diagonal path for a twisting band. Its control
  // points are in the same coordinate space as the screens.
  const streamCount = compact ? 1000 : 1750;
  const particles = new Float32Array(3 * streamCount);
  for (let i = 0; i < particles.length; i++) particles[i] = rand();
  const filament = new T.BufferGeometry();
  filament.setAttribute("position", new T.BufferAttribute(particles, 3));
  const spark = add(
    scene,
    new T.Points(
      filament,
      new T.ShaderMaterial({
        uniforms: { ...uniforms, amount: { value: 1 } },
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        vertexShader: `
  uniform float time,move,ignition; varying float alpha;
  void main(){
    float u=position.x,h=(position.y-.5),a=6.283*position.z+time*.084;
    float d=pow(position.z,3.);
    vec3 p=vec3(h*.71+.5*d*cos(a)+.07*cos(u*9.+time*.48),u-.5,.39*d*sin(a)+h*.26);
    float wake=smoothstep(.364,.638,move);
    float angle=6.28318*u+2.3*d+time*.31;
    vec3 arc=vec3(.52*cos(angle),.48*sin(angle)+.19*d,.19*d+.28*sin(angle+2.));
    p=mix(p,arc+.12*(position.yxz-.5),wake*.94);
    p.y+=sin(wake*3.14159)*(.37*(position.z-.5)+.11*cos(position.x*8.+a));
    p+=ignition*vec3(h*.22,d*.21,d*.36);
    p.x+=.265*p.y;
    vec4 v=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*v;
    gl_PointSize=clamp((2.3+1.4*cos(23.*u+time))*8./max(1.,-v.z),1.,4.);
    alpha=(.3+.5*d)*smoothstep(.0,.14,u)*(1.-smoothstep(.85,1.,u));
  }`,
        fragmentShader: `uniform float amount; varying float alpha;void main(){
  gl_FragColor=vec4(.93,1.,.45,amount*alpha*(1.-smoothstep(.1,.5,length(gl_PointCoord-.5))));
  }`,
      }),
    ),
  );
  spark.frustumCulled = false;
  // Optical bloom is local to the chamfers. Project the light sources through
  // the same shear as the display so a reversed scroll retraces the path.
  const glints = new T.BufferGeometry();
  const lights = new T.BufferAttribute(new Float32Array(6), 3);
  glints.setAttribute("position", lights);
  const glint = add(
    rig,
    new T.Points(
      glints,
      new T.ShaderMaterial({
        transparent: true,
        depthTest: false,
        depthWrite: false,
        blending: T.AdditiveBlending,
        uniforms: { ...uniforms, strength: brilliance },
        vertexShader: `
      uniform vec2 viewport;
      uniform float time,move,ignition,strength;
      varying float energy;
      void main(){
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        float top=step(.0,position.y);
        float phase=sin(time*.85+3.8*top+move*15.);
        energy=strength*(.1+.72*pow(.5+.5*phase,5.)+.9*ignition*top);
        gl_PointSize=clamp(viewport.x*(.086+.056*energy),42.,148.);
      }`,
        fragmentShader: `
      varying float energy;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float d=length(p);
        float shaft=exp(-abs(p.y)*148.-abs(p.x)*6.);
        float power=exp(-d*16.)+.54*shaft+.58*exp(-d*83.);
        gl_FragColor=vec4(1.,.947,.713,power*energy*(1.-smoothstep(.35,.49,d)));
      }`,
      }),
    ),
  );
  glint.frustumCulled = false;
  glint.renderOrder = 5;
  const target = new T.Vector3(),
    aux = new T.Quaternion(),
    axis = new T.Euler();

  const eyeSpan = 2 * Math.tan((camera.fov * pi) / 360);
  function align(node, x, y, depth, w, h, yaw = 0, pitch = 0, roll = 0) {
    const span = depth * eyeSpan;
    node.position
      .set((x - 0.5) * span * ratio, (0.5 - y) * span, -depth)
      .applyQuaternion(camera.quaternion)
      .add(camera.position);
    node.quaternion
      .copy(camera.quaternion)
      .multiply(aux.setFromEuler(axis.set(pitch, yaw, roll, "YXZ")));
    node.scale.set(w * span * ratio, h * span, span * Math.min(h, w * ratio));
  }
  const keel = new T.Vector3();
  function mark(node, aspect, focus) {
    node.updateWorldMatrix(true, false);
    const u = background.material.uniforms;
    u.objectInverse.value.copy(node.matrixWorld).invert();
    u.glass.value.set(shear.value, aspect, focus);
    keel.set(-shear.value * 0.5, -0.5, 0.101).applyMatrix4(node.matrixWorld);
    const surfaceY = keel.y - 0.103;
    // Soft minimum near the phone horizon prevents a kink in bank motion.
    const cap = camera.position.y - 0.73;
    const k = Math.max(0, 0.6 - Math.abs(cap - surfaceY));
    uniforms.waterY.value =
      (Math.min(cap, surfaceY) - (k * k) / 2.4) *
      (1 - smooth(0.5, 0.88, progress));
    world.position.y = uniforms.waterY.value;
  }
  function reflect(on, tex) {
    const u = background.material.uniforms;
    u.reflection.value = on;
    u.filmMap.value = tex;
  }
  // The hero and the selected work are the SAME display. We key the
  // framing in lens coordinates, so a portrait crop follows the same cut.

  const launch = el(".launch");
  let launchGlow = 0;
  let hoverSlot = -1,
    hoverEase = 0.18;
  const cellHover = new Float32Array(7);
  // Preselected softbox colours for the eleven films, independent of
  // decoded video frames. No GPU readback or texture allocation on scroll.
  const gels = [
    [1, 0.49, 0.19],
    [0.13, 0.39, 1],
    [0.56, 0.76, 0.97],
    [1, 0.84, 0.059],
    [1, 0.22, 0.09],
    [0.96, 0.49, 0.073],
    [0.36, 0.58, 1],
    [1, 0.48, 0.12],
    [0.66, 1, 0.28],
    [0.88, 0.68, 0.4],
    [1, 0.29, 0.05],
  ].map((rgb) => new T.Vector3(...rgb));
  const gateLight = new T.Vector3();
  function front(p, q) {
    const lift = smooth(0.081, 0.348, p);
    const expand = smooth(0.106, 0.365, p);
    const strike = smooth(0.408, 0.488, p);
    const reveal = smooth(0.493, 0.763, p);
    const detach = smooth(0.5, 0.622, p);
    const impact = Math.exp(
      -Math.pow((p - 0.488) / (p < 0.488 ? 0.013 : 0.028), 2),
    );
    const discover = smooth(0.462, 0.87, p);
    const retreat = smooth(galleryExit, 0.305, q);

    const startX = phone ? 0.5 : 0.729;
    const mobileSize = Math.min(height < 715 ? 0.261 : 0.311, 0.742 * ratio);
    const startY = phone ? (height < 715 ? 0.277 : 0.285) : short ? 0.5 : 0.481;
    const firstH = phone
      ? mobileSize
      : Math.min(short ? 0.565 : 0.62, ratio * 0.58);
    const firstW = (firstH * (phone ? 0.53 : 0.476)) / ratio;
    const slateW = Math.min(
      phone ? 0.688 : 0.463,
      (short ? 0.497 : 0.642) / ratio,
    );
    const slateH = Math.min(slateW * ratio * (phone ? 0.88 : 0.556), 0.37);
    const sway = Math.sin(clock * 0.52);
    const heroX =
      mix(startX + px * 0.014, 0.5, lift) +
      (phone ? 0.017 : 0.022) * Math.sin(2 * pi * lift);
    const heroY = mix(startY + sway * 0.005, 0.578, lift) - 0.041 * detach;
    const heroW = mix(firstW * (1 + 0.04 * launchGlow), slateW, expand);
    const heroH = mix(firstH * (1 + 0.02 * launchGlow), slateH, expand);
    shear.value = mix(0.736, 0, expand);
    const upright = 1 - smooth(0.06, 0.32, p);

    const reflectivity = 1 - smooth(0.486, 0.759, p);
    const instant = source === active && hasFrame();
    const spill = uniforms.spill.value;
    const palette = gels[active] || gels[0];
    gateLight.copy(gels[outgoing] || palette).lerp(palette, 1 - Math.abs(pan));
    if (hoverSlot >= 0 && fine.matches && canMove() && hoverSlot !== active)
      gateLight.lerp(gels[hoverSlot] || palette, 0.36);
    gateLight.multiplyScalar(
      smooth(0.42, 0.86, p) * (1 - smooth(0.05, 0.36, q)),
    );
    if (q > 0.12 && q < 0.54)
      gateLight.lerp(
        gels[0],
        0.63 * smooth(0.12, 0.26, q) * (1 - smooth(0.29, 0.54, q)),
      );
    spill.lerp(gateLight, canMove() ? hoverEase : 1);
    uniforms.spillReach.value =
      q >= 0.55 ? 0 : Math.min(0.55, (frameWidth / width) * 0.47 + 0.083);
    uniforms.ignition.value = impact;
    brilliance.value = reflectivity;
    clap.value = impact;
    const speed = phone ? 1.1 : 1;
    const depart = retreat * speed;
    // Follow the perfume edit. The profile shot is static and the wide
    // shot pans left. Interpolate to the uncropped frame as the slate opens.
    const edit = film.currentTime;
    const framing = !instant
      ? 0.61
      : edit < 2.125
        ? 0.515
        : mix(0.702, 0.409, smooth(2.125, 8.1, edit));
    const push =
      (0.073 * smooth(0.34, 0.49, p) + 0.125 * detach) * (1 - reveal);
    const growth = 1 + push;
    const blend = Math.abs(pan);
    const slideBack = Math.sign(pan);
    const oldW = Math.min(
      width * (compact && !short ? 0.79 : 0.55),
      stageH * (works[outgoing].portrait ? 0.635 : 1.7778),
    );
    const gap = compact ? 14 : Math.max(21, width * 0.018);
    // Solve in screen pixels. Perspective makes the outside edge wider,
    // especially when a vertical film leaves both wings in view.
    const position = (slot, w) => {
      let x = 0,
        outer = w / 2;
      for (let j = 1; j <= Math.abs(slot); j++) {
        const a = yaw(j),
          dx = sw * 0.5 * Math.cos(a),
          z = (sw * 0.5 * eyeSpan * Math.abs(Math.sin(a))) / height;
        x = (outer + gap) * (1 + z) + dx;
        outer = (x + dx) / (1 - z);
      }
      return Math.sign(slot) * x;
    };
    const yaw = (k) =>
      (-Math.sign(k) * Math.min(29, Math.abs(k) * 15) * pi) / 180;
    const top = (k) =>
      k ? (short ? 0.535 : 0.488) + Math.abs(k) * 0.005 : short ? 0.535 : 0.488;
    let hoverChanged = spill.distanceToSquared(gateLight) > 0.00009 && q < 0.55;
    for (let j = 0; j < boards.length; j++) {
      const { node, face, echo, k } = boards[j];
      const i =
        list[(list.indexOf(active) + k + list.length * 3) % list.length];
      const half = list.length / 2;
      const hide =
        Math.abs(k) > half ||
        (k &&
          Math.abs(k) === half &&
          Math.sign(k) !== Math.sign(list.indexOf(i) - list.indexOf(active)));
      const side = Math.sign(k);
      const wait = Math.abs(k) * 0.02;
      const fanStep = smooth(0.483 + wait, 0.756 + wait, p);
      // Stay with the featured screen, or truck past the other screens.
      // Side panels clear the gate before the feature enters the frame.
      const exit = k ? speed * smooth(0.016, 0.205, q) : depart;
      node.visible = q < (k ? 0.21 : 0.312) && !hide && (!k || fanStep > 0);
      if (!node.visible) continue;
      const from = k + slideBack;
      const w = mix(k ? sw : frameWidth, from ? sw : oldW, blend);
      const h = mix(k ? sh : frameHeight, from ? sh : frameHeight, blend);
      const hover =
        hoverSlot === i && p >= galleryEntry && q < 0.01 && !paused && canMove()
          ? 1
          : 0;
      const amount = (cellHover[j] = mix(cellHover[j], hover, hoverEase));
      hoverChanged ||= Math.abs(amount - hover) > 0.008;
      const x =
        mix(position(k, frameWidth), position(from, oldW), blend) + drift;
      const y = mix(top(k), top(from), blend);
      const gate = k ? fanStep : reveal;
      const right = side || -1;
      const targetX = 0.5 + x / width;
      const targetY = y;
      const sideTilt = mix(yaw(k), yaw(from), blend);
      const throwing = Math.sin(blend * pi);
      const shift = k ? side * (1 - gate) * (0.21 + Math.abs(k) * 0.046) : 0;
      const hang = gate * (1 - gate) * 4;
      const frameX =
        (k ? targetX + shift : mix(heroX, targetX, reveal)) +
        right * exit * (k ? 1.15 : 1.09);
      const frameY =
        (k ? targetY + side * 0.056 * hang : mix(heroY, targetY, reveal)) -
        0.034 * exit;
      const depth =
        (k ? 9 + (1 - gate) * 10 : mix(7.3 - 2.55 * lift, 9, gate)) +
        0.26 * Math.abs(k) -
        amount * 0.15 -
        throwing * (k ? -0.26 : 0.38) -
        5.2 * exit;
      const zoom =
        (1 + exit * (k ? 0.58 : 0.71) + amount * (k ? 0.035 : 0.014)) *
        (k ? 1 : growth);
      const imgWidth =
        (k
          ? (w / width) * (0.75 + 0.25 * gate)
          : mix(heroW, w / width, reveal)) * zoom;
      const imgHeight =
        (k
          ? (h / height) * (0.72 + 0.28 * gate)
          : mix(heroH, h / height, reveal)) * zoom;
      const ang = k
        ? sideTilt - side * 0.63 * (1 - gate) + side * 0.034 * amount
        : mix(
            ((phone ? 0.274 : 0.167) + px * 0.285 + 0.067 * sway) * upright -
              0.215 * Math.sin(pi * expand) +
              0.104 * hang,
            sideTilt,
            reveal,
          );
      const pitch = k
        ? 0
        : -0.097 * upright + py * 0.116 * upright - 0.041 * lift * (1 - reveal);
      const roll =
        (k
          ? -side * 0.052 * hang
          : -0.055 * Math.sin(lift * pi) + 0.024 * upright) +
        0.061 * exit;
      align(
        node,
        frameX,
        frameY,
        depth,
        imgWidth,
        imgHeight,
        ang - right * 0.66 * exit,
        pitch,
        roll,
      );
      if (k && p >= galleryEntry && q <= galleryExit) {
        const btn = cardEls[i];
        const angle = yaw(k),
          far = (sw * 0.5 * eyeSpan * Math.abs(Math.sin(angle))) / height;
        const center = Math.abs(position(k, frameWidth)),
          edge = sw * 0.5 * Math.cos(angle);
        const nearX = (center - edge) / (1 + far),
          farX = (center + edge) / (1 - far);
        const tx = side * (nearX + farX) * 0.5 + drift;
        const matrix =
          "translate(-50%,-50%) translate3d(" +
          tx +
          "px," +
          (top(k) - 0.48) * height +
          "px,0) scaleX(" +
          (farX - nearX) / sw +
          ")";
        if (btn.style.transform !== matrix) btn.style.transform = matrix;
      }
      if (!k) {
        const thick = mix(1.53, 0.085, smooth(0.408, 0.837, p));
        node.scale.z *= thick;
        face.material.uniforms.slant.value = shear.value;
        face.material.uniforms.prismatic.value = reflectivity;
        const jaw = smooth(0.236, 0.336, p) * (1 - detach);
        clapper.visible = jaw > 0.001;
        clapper.scale.set(
          1,
          mix(0.001, phone ? 1.12 : 1.265, jaw),
          mix(0.65, 1, jaw),
        );
        clapper.position.set(shear.value * 0.49, 0.495, 0.046);
        for (const pin of pins)
          pin.scale.set(
            0.015,
            Math.min(
              0.023,
              (0.015 * node.scale.x) / (node.scale.y * clapper.scale.y),
            ),
            1,
          );
        arm.rotation.z =
          (phone ? 0.367 : 0.265) * smooth(0.261, 0.366, p) * (1 - strike) +
          0.021 * Math.sin(pi * smooth(0.486, 0.525, p));

        reflect(0.91 * (1 - discover), instant ? live : poster);
        glint.visible = spark.visible = reflectivity > 0.005;
        lights.setXYZ(
          0,
          -0.49 +
            0.497 * shear.value +
            0.022 * Math.sin(clock * 0.65) +
            0.93 * smooth(0.431, 0.527, p),
          0.497,
          0.103,
        );
        lights.setXYZ(1, 0.49 - 0.497 * shear.value, -0.497, 0.103);
        lights.needsUpdate = true;
        spark.position.copy(node.position);
        spark.quaternion.copy(node.quaternion);
        spark.scale.copy(node.scale);
        spark.scale.x *= 2.1;
        spark.material.uniforms.amount.value =
          reflectivity * (0.63 + impact * 0.34);
      }
      const focus =
        i === 0 && !k ? mix(framing, phone ? 0.666 : 0.5, reveal) : 0.5;
      const aspect =
        ((imgWidth * ratio) / imgHeight) * (k ? 1 : 1 + shear.value);
      image(face, works[i].poster, aspect, focus, !k);
      if (!k && discover < 1)
        mark(node, aspect / face.material.uniforms.sourceAspect.value, focus);
      face.material.uniforms.dim.value =
        (mix(k ? 0.6 : 1, from ? 0.6 : 1, blend) +
          amount * (k ? 0.26 : 0.025)) *
        (k ? 1 - 0.78 * smooth(0, 0.153, q) : 1 - 0.56 * smooth(0.06, 0.21, q));
      face.material.uniforms.opacity.value = 1;
      echo.visible = gate > 0.33 && q < 0.21;
      if (echo.visible) {
        image(echo, works[i].poster, (imgWidth * ratio) / imgHeight, focus, !k);
        const liftOff = Math.max(0, 0.742 - (frameY + 0.5 * imgHeight));
        echo.scale.x = 1 + liftOff * 0.4;
        echo.material.uniforms.dim.value = k ? 0.48 : 0.78;
        echo.material.uniforms.opacity.value =
          ((k ? 0.24 : 0.42) *
            smooth(0.33, 1, gate) *
            (1 - smooth(0, 0.21, q))) /
          (1 + liftOff * 4);
      }
    }
    if (q >= 0.356) spark.visible = false;
    return hoverChanged;
  }

  const bounds = {
    priceTitle: el(".priceintro h2"),
    faqTitle: el(".ask h2"),
    intro: el(".priceintro .body"),
    ask: el(".ask .link"),
    services: el("#services"),
    sample: el(".stack"),
    pricing: el("#pricing"),
    faq: el("#faq"),
    contact: el("#contact"),
    scene: el(".scene"),
    field: el(".viewfinder"),
    footer: el("footer"),
    word: el(".word i"),
  };
  function rect(o) {
    let top = 0,
      left = 0;
    for (let b = o; b; b = b.offsetParent) {
      top += b.offsetTop;
      left += b.offsetLeft;
    }
    return {
      x: left + o.offsetWidth * 0.5,
      y: top + o.offsetHeight * 0.5,
      w: o.offsetWidth,
      h: o.offsetHeight,
      top,
    };
  }
  function measure() {
    if (!enabled) return;
    width = W;
    height = H;
    ratio = width / height;
    phone = compact && ratio < 1;
    camera.aspect = ratio;
    camera.updateProjectionMatrix();
    const scale = Math.min(
      devicePixelRatio || 1,
      mobileGPU ? 1.5 : 1.32,
      Math.sqrt((mobileGPU ? 735000 : 2050000) / (width * height)),
    );
    if (
      surface.width !== Math.floor(scale * width) ||
      surface.height !== Math.floor(scale * height)
    )
      renderer.setSize(
        Math.floor(scale * width),
        Math.floor(scale * height),
        false,
      );
    optics.size(surface.width, surface.height);
    for (const [k, o] of Object.entries(bounds)) cache[k] = rect(o);
    // The finder uses CSS translate to center itself. offsetLeft/Top only
    // include layout, so sample this static aperture once per remeasure.
    const fieldRect = bounds.field.getBoundingClientRect();
    cache.field.x = fieldRect.left + fieldRect.width * 0.5;
    cache.field.y = fieldRect.top + fieldRect.height * 0.5 + scrollY;
    cache.field.w = fieldRect.width;
    cache.field.h = fieldRect.height;
    invalidate();
  }
  function after(y, q, into, price, faqReach, formReach, out) {
    const m = cache;
    const readY = (key) => (m[key].y - y) / height;
    const day = uniforms.day.value;
    studio.visible = day > 0.01 && m.pricing.top - y > -0.065 * height;
    frames.visible = readY("sample") > -1 && readY("sample") < 1.78 && q > 0.76;
    if (frames.visible) {
      const ctrl = smooth(1.35, 0.685, readY("sample"));
      const drop = smooth(0.296, -0.64, readY("sample"));
      const pose = readY("sample");
      const d = 8 + 4.85 * (1 - ctrl) - drop * 3.6;
      const size = 0.83 + 0.17 * ctrl;
      align(
        frames,
        m.sample.x / width,
        pose,
        d,
        (m.sample.w / width) * size,
        (m.sample.h / height) * size,
        -0.43 * (1 - ctrl) + 0.32 * drop,
        0.11 * drop,
        0.075 * (1 - ctrl),
      );
      const u = sample.material.uniforms;
      const previousMap = texture(serviceSource(priorService));
      image(sample, serviceSource(service), m.sample.w / m.sample.h, 0.5);
      u.priorMap.value = previousMap;
      u.priorAspect.value = previousMap.image
        ? previousMap.image.width / previousMap.image.height
        : 1;
      u.splice.value = smooth(0.04, 1, Math.sqrt(serviceSwing));
      // As the screen comes to rest it exactly matches the DOM button.
      frames.rotateY(serviceSwing * 0.086);
    }
    // Tie the lens to empty space beneath the copy, never to the viewport
    // edge. The grip changes with the offer. It closes before contact.
    const faqStart = (m.faq.top - y) / height;
    const occupied = readY("ask") + (m.ask.h * 0.5) / height;
    const copyEnd = readY("intro") + (m.intro.h * 0.5) / height;

    const finishLine = (m.contact.top - y) / height;
    // Allocate two strict pockets of negative space. Rotate and collapse
    // between them so a tab change or a tall answer cannot sweep the type.
    // Keep the transition inside the actual price section also on tall
    // tablets, where the next heading is already visible on arrival.
    const crossing =
      (y + height * 0.095 - m.pricing.top) /
      Math.max(1, m.faq.top - m.pricing.top);
    const pass = compact
      ? smooth(0.02, -0.45, readY("priceTitle"))
      : smooth(0.095, 0.59, crossing);
    const lastStart = compact ? readY("faqTitle") : occupied;
    const pocket = Math.max(0, finishLine - lastStart - 0.066);
    const gap = Math.max(0, faqStart - copyEnd - 0.045);
    const firstSize = compact
      ? Math.min(0.232 * ratio, 0.235)
      : Math.min(0.141 * ratio, gap * 0.75, 0.194);
    const firstEnd = compact
      ? readY("priceTitle")
      : copyEnd + 0.041 + firstSize * 0.58;
    const lastSize = compact
      ? Math.min(0.219 * ratio, 0.235)
      : Math.min(0.318 * ratio, 0.382, pocket * 0.81);
    const lastEnd = compact
      ? lastStart
      : Math.min(
          lastStart + 0.06 + pocket * 0.44,
          Math.max(
            lastStart + 0.065 + lastSize * 0.53,
            Math.min(0.599, finishLine - lastSize * 0.61 - 0.04),
          ),
        );
    const f1 = 1 - smooth(0.12, 0.496, pass),
      f2 = smooth(0.504, 0.88, pass);
    const y0 = pass < 0.5 ? firstEnd : lastEnd;
    const cx = compact ? 0.838 : mix(0.204, 0.217, pass);
    const size = (firstSize * f1 + lastSize * f2) * smooth(0.06, 0.77, price);
    iris.visible = size > 0.009 && y0 > -size && y0 < 1 + size;
    if (iris.visible) {
      const z = 6.4 - 1.36 * pass - 0.62 * price;
      align(
        iris,
        cx,
        y0,
        z,
        size / ratio,
        size,
        -0.31 + 0.66 * pass + px * 0.23,
        0.13 + py * 0.19,
        0.023 * pass,
      );
      barrel.rotation.z =
        pass * 1.49 + 0.19 * answer + priceSwing * 0.48 + clock * 0.037;
      lensMat.uniforms.opening.value =
        0.49 -
        0.18 * Math.sin(pass * pi) +
        0.12 * priceSwing +
        0.075 * Math.sin(0.61 * clock + answer * 1.3);
      lensMat.uniforms.spin.value = pass * 0.82 + answer * 0.14;
    }

    portrait.visible = readY("scene") < 1.62 && readY("scene") > -0.75;
    if (portrait.visible) {
      const box = m.scene,
        t = readY("scene");
      const entry = smooth(1.42, 0.66, t),
        close = smooth(0.39, -0.49, t);
      const src = reference ?? -1;
      const art =
        src < 0
          ? lakePlate
          : works[src].portrait
            ? works[src].poster
            : "media/still-" + src + ".jpg";
      const display = texture(art);
      const material = endPhoto.material.uniforms;
      const instant = !canMove() || paused;
      const fieldBox = m.field;
      // Plate and glass move independently. The lcd corners stay registered
      // to the focus marks at every scroll position and after editing a brief.
      const ready = !!texture(lakePlate).image;
      portrait.visible = ready && fieldBox.w > 0 && fieldBox.h > 0;
      if (portrait.visible) {
        image(lakeBack, lakePlate, box.w / box.h, 0.61);
        const bg = lakeBack.material.uniforms;
        const zoom = instant ? 1 : 0.933 + 0.048 * entry - 0.067 * close;
        bg.crop.value.set((1 - zoom) * 0.62, (1 - zoom) * 0.45, zoom, zoom);
        bg.dim.value = 0.85;
        align(
          lakeBack,
          box.x / width,
          t,
          13,
          (box.w + 0.6) / width,
          (box.h + 0.6) / height,
        );
        if (display.image && developed !== src) {
          changedAt = developed === -2 || instant ? -Infinity : clock;
          developed = src;
        }
        const take = smooth(0, 0.48, clock - changedAt);
        const chosen = developed >= 0;
        if (display.image) image(endPhoto, art, fieldBox.w / fieldBox.h, 0.6);
        else if (developed === -2)
          image(endPhoto, lakePlate, fieldBox.w / fieldBox.h, 0.6);
        material.monitor.value = chosen ? 1 : 2;
        material.develop.value =
          instant || !chosen
            ? 1
            : Math.min(smooth(0.998, 0.54, (box.top - y) / height), take);
        material.dim.value = chosen ? 0.98 : 0.88;
        const postHeight = Math.max(
          0.05,
          (box.top + box.h - fieldBox.y) / fieldBox.h - 0.578,
        );
        for (const post of [gripPost, sidePost]) {
          post.scale.y = postHeight;
          post.position.set(
            post === sidePost ? 0.019 : 0,
            -0.585 - postHeight * 0.5,
            post === sidePost ? -0.023 : -0.03,
          );
        }
        align(
          fieldMonitor,
          fieldBox.x / width,
          readY("field"),
          6.3,
          fieldBox.w / width,
          fieldBox.h / height,
        );
      }
    }
    finish.visible = out > 0;
    if (finish.visible) {
      const box = m.word,
        h = box.h / height;
      const final = smooth(0.047, 0.96, out);
      align(
        finish,
        box.x / width,
        readY("word"),
        5.7 - 2 * final,
        h / ratio,
        h,
        -0.23 - 0.98 * (1 - final) + 0.19 * px * final,
        0,
        -0.38 * (1 - final),
      );
      endGlass.uniforms.brilliance.value = 0.95;
    }
  }

  let priorService = service;
  let serviceSwing = 0,
    grip = 0,
    priceSwing = 0;

  // The camera follows the hinged slate, comes to rest opposite
  // the gallery, then passes between the hanging frames into the court.
  function render(time, restoring = false) {
    raf = 0;
    if (
      !enabled ||
      document.hidden ||
      lost ||
      (!restoring && document.querySelector("dialog[open]"))
    )
      return;
    const dt = Math.min(0.04, Math.max(0.001, (time - prev) * 0.001));
    prev = time;
    const y = nowY;
    const p = progress,
      q = sat((y - flightStart) / Math.max(1, benchStart - flightStart));
    const m = cache;
    if (!height || !m.footer) return;
    // Coast through the gallery hold. The camera travels even while the
    // screen stays locked to the controls, with matching tangents on exit.
    const track = smooth(
      travel * 0.66,
      flightStart + (benchStart - flightStart) * 0.24,
      y,
    );
    const start = 0.884 * smooth(0.006, 1, p) + 0.116 * track,
      dive = smooth(0, 0.699, q);
    const pct = shotTime(y);
    const next = smooth(benchStart, benchStart + benchTravel, y);
    const liftOff = sat((y - benchStart - benchTravel) / height);
    const aperture = liftOff >= 1 ? 0 : smooth(0.13, 0.55, q);
    if (!primedMaps && (p > 0.075 || aperture > 0) && liftOff < 1) {
      primedMaps = true;
      const suffix = mobileGPU ? "-sm.webp" : ".webp";
      texture("media/apres/shops" + suffix, true);
      texture("media/apres/elevation" + suffix, true);
      texture("media/apres/paris.webp", true);
      texture(mobileGPU ? "media/firs-sm.webp" : "media/firs.webp", true);
    }
    if (!perfume && (p > 0.48 || aperture > 0) && liftOff < 1)
      perfume = perfumeSet(renderer, texture, mobileGPU, grain, granite);
    // Once inside the flacon only this scene draws. Both cameras share a GL context.
    if (
      perfume &&
      aperture >= 1 &&
      !liftOff &&
      root.classList.contains("spatial")
    ) {
      renderer.info.reset();
      perfume.draw(q, pct, width, height, aperture);
      dirty = false;
      return;
    }
    const into = smooth(
      m.services.top - height * 0.88,
      m.services.top + height * 0.1,
      y,
    );
    const price = smooth(
      m.pricing.top - height * 0.94,
      m.pricing.top - 0.05 * height,
      y,
    );
    const faqReach = smooth(
      m.faq.top - 0.88 * height,
      m.faq.top + 0.14 * height,
      y,
    );
    const formReach = smooth(m.contact.top - 0.88 * height, m.contact.top, y);
    const out = smooth(
      m.footer.top - height,
      m.footer.top + m.footer.h - height,
      y,
    );
    const isMoving = !paused && !document.body.classList.contains("keys");
    if (isMoving) clock += dt;
    const damp = canMove() ? 1 - Math.exp(-dt * 7.5) : 1;
    px = mix(px, hoverX, damp);
    py = mix(py, hoverY, damp);
    answer = mix(answer, targetAnswer, damp);
    if (uiService !== service) {
      priorService = uiService < 0 ? service : uiService;
      serviceSwing = uiService >= 0 && canMove() ? 1 : 0;
      uiService = service;
    }
    if (uiChoice !== currentPricing) {
      grip = uiChoice >= 0 && canMove() ? (currentPricing ? 1 : -1) : 0;
      uiChoice = currentPricing;
    }
    serviceSwing = mix(serviceSwing, 0, damp);
    grip = mix(grip, 0, damp);
    priceSwing = mix(priceSwing, grip * 2.5, damp);
    // Integrate a critically damped spring exactly. One gallery switch
    // starts at the old pose instead of skipping 1/3 of the travel on touch.
    const rate = phone ? 16 : 14;
    const decay = Math.exp(-rate * dt),
      v = panSpeed + rate * pan;
    pan = (pan + v * dt) * decay;
    panSpeed = (panSpeed - rate * v * dt) * decay;
    if (!canMove() || Math.abs(pan) < 0.00065) pan = panSpeed = 0;
    drift = mix(drift, offset, 1 - Math.exp(-dt * (offset ? 32 : 18)));
    if (!canMove() || Math.abs(drift - offset) < 0.08) drift = offset;
    // Only dissolve a new source once. WebKit can temporarily drop
    // readyState on a seek or loop without changing the underlying cut.
    if (cutFrom !== active) videoMix = 0;
    cutFrom = active;
    if (hasFrame())
      videoMix =
        !canMove() || paused || film.currentTime > 0.25
          ? 1
          : Math.min(1, videoMix + dt * 6.5);
    const targetGlow = hoverSlot === -2 && isMoving && p < 0.07 ? 1 : 0;
    launchGlow = mix(launchGlow, targetGlow, 1 - Math.exp(-dt * 13));
    const turn = Math.sin(start * pi),
      curve = Math.sin(dive * pi);
    const stage = smooth(0.626, 0.75, q);
    const light = stage;
    uniforms.viewport.value.set(surface.width, surface.height);
    uniforms.seam.value = (m.pricing.top - y) / height - 0.027;
    uniforms.time.value = clock;
    uniforms.day.value = light;
    uniforms.stage.value = stage;
    uniforms.warmth.value = 1 - dive;
    const z =
      12 -
      10 * start -
      20 * dive -
      4 * next -
      11 * into -
      13 * price -
      8 * faqReach -
      6 * formReach -
      5 * out;
    const x =
      (phone ? 0.77 : 1.69) * turn -
      (phone ? 0.61 : 1.64) * curve -
      1.7 * next +
      4.66 * into -
      4.3 * price +
      2.13 * faqReach +
      0.29 * px;
    const h =
      2.95 + 0.52 * turn - 0.53 * curve + 0.93 * next - 1.42 * into + 0.23 * py;
    // Carry the camera forward through the still gallery. Pan from
    // the actual scroll path, not elapsed time, so reversals retrace it.
    const bank = Math.sin(pi * track);
    const yawFollow = pan * smooth(0.704, 0.89, p) * (1 - smooth(0, 0.15, q));
    camera.position.set(
      x + (phone ? 0.1 : 0.24) * bank + 0.21 * yawFollow,
      h - 0.12 * bank,
      z,
    );
    target.set(
      -0.62 * turn +
        0.38 * yawFollow +
        curve * 1.47 +
        2.2 * next -
        4.3 * into +
        3.16 * price -
        2.6 * faqReach,
      2.95 + 0.14 * turn + 0.16 * curve,
      z - 10,
    );
    camera.lookAt(target);
    camera.rotateZ(
      0.026 * turn - 0.027 * curve + 0.005 * py + 0.019 * Math.sin(into * pi),
    );
    camera.updateMatrixWorld();
    background.position.copy(camera.position);
    uniforms.move.value = p;
    uniforms.flight.value = q;
    const sunX = mix(
      mix(Math.min(7.63, ratio * 4.86), phone ? 1.55 : 5.1, start),
      -2.83,
      dive,
    );
    uniforms.beacon.value.set(sunX, 5.67 + 0.26 * turn - 0.67 * dive, z - 14);
    world.visible = stage < 1 || uniforms.seam.value < 1.08;
    dust.visible = stage < 0.4 || price > 0.46;
    world.position.y = uniforms.waterY.value = 0;
    reflect(0, poster);
    hoverEase = 1 - Math.exp(-dt * 18);
    const over = front(p, q);
    after(y, q, into, price, faqReach, formReach, out);
    // Pull through the reeds to the slate, then focus down the channel.
    const focus = 9.1 - 3.05 * turn + 3.9 * start + 4.6 * curve;
    optics.expose(
      q < 0.685,
      focus,
      0.66 + 0.38 * turn + 0.31 * start + 0.24 * curve,
    );
    if (perfume && aperture > 0) {
      const dx = surface.width,
        dy = surface.height,
        topPx = Math.round(liftOff * dy);
      if (topPx) renderer.setViewport(0, topPx, dx, dy);
      try {
        perfume.draw(q, pct, width, height, aperture, topPx);
      } finally {
        if (topPx) renderer.setViewport(0, 0, dx, dy);
      }
    }
    // One simple hit region, clipped to the projected face. No raycaster or
    // per-frame DOM measurements, and clear space around the primary CTA.
    if (p < galleryEntry && rig.visible) {
      const quad = projectQuad(rig, 0.5, 0.5, 0.101, shear.value);
      const points = quad
        .map((v) => v[0].toFixed(1) + "px " + v[1].toFixed(1) + "px")
        .join(",");
      launch.style.clipPath = "polygon(" + points + ")";
      launch.style.setProperty(
        "--cx",
        ((quad[0][0] + quad[2][0]) / 2).toFixed(1) + "px",
      );
      launch.style.setProperty(
        "--cy",
        ((quad[0][1] + quad[2][1]) / 2).toFixed(1) + "px",
      );
    }
    if (
      enabled &&
      !root.classList.contains("spatial") &&
      (poster.image || hasFrame() || p > 0.08) &&
      horizon.image &&
      granite.image &&
      canopy.image
    ) {
      root.classList.add("spatial");
      requestAnimationFrame(layout);
    }
    dirty = false;
    const moving =
      Math.abs(launchGlow - targetGlow) +
        Math.abs(px - hoverX) +
        Math.abs(py - hoverY) +
        Math.abs(pan) +
        Math.abs(drift - offset) +
        Math.abs(serviceSwing) +
        Math.abs(priceSwing) +
        Math.abs(answer - targetAnswer) >
      0.002;
    if (
      over ||
      moving ||
      (portrait.visible && clock - changedAt < 0.5 && isMoving) ||
      (isMoving && (q < 0.595 || iris.visible || finish.visible))
    )
      schedule();
  }
  function schedule() {
    if (!raf && enabled && !lost && !document.hidden)
      raf = requestAnimationFrame((t) => {
        raf = 0;
        if (scheduled) return; // refresh() draws both layers in one frame.
        // The calm background can idle at 30 Hz. Scroll and pointer input are
        // always rendered at the browser refresh rate.
        if (
          !dirty &&
          t - prev < 30 &&
          Math.abs(pan) +
            Math.abs(drift - offset) +
            Math.abs(serviceSwing) +
            Math.abs(priceSwing) +
            Math.abs(answer - targetAnswer) +
            Math.abs(px - hoverX) +
            Math.abs(py - hoverY) <
            0.01
        ) {
          schedule();
          return;
        }
        try {
          render(t);
        } catch (e) {
          console.warn("3D rendering paused", e);
          fallback();
        }
      });
  }
  function invalidate() {
    dirty = true;
    schedule();
  }
  function fallback() {
    enabled = false;
    root.classList.remove("spatial");
    toggle.hidden = true;
    cancelAnimationFrame(raf);
    raf = 0;
    requestAnimationFrame(layout);
  }
  function switchScene() {
    const on = wanted && !reduced.matches && !lost;
    enabled = on;
    toggle.hidden = reduced.matches || lost;
    toggle.setAttribute("aria-pressed", String(on));
    toggle.title = on ? "Вимкнути 3D" : "Увімкнути 3D";
    if (!on) root.classList.remove("spatial");
    if (!on) {
      cancelAnimationFrame(raf);
      raf = 0;
    } else {
      measure();
      invalidate();
    }
    requestAnimationFrame(layout);
  }
  toggle.onclick = () => {
    wanted = !wanted;
    switchScene();
  };
  surface.addEventListener("webglcontextlost", (ev) => {
    ev.preventDefault();
    lost = true;
    fallback();
  });
  surface.addEventListener("webglcontextrestored", () => {
    lost = false;
    switchScene();
  });
  reduced.addEventListener("change", switchScene);
  document.addEventListener("visibilitychange", invalidate);
  document
    .querySelectorAll("dialog")
    .forEach((d) => d.addEventListener("close", invalidate));
  ["play", "playing", "pause", "seeked", "loadeddata"].forEach((t) =>
    film.addEventListener(t, invalidate),
  );
  window.addEventListener(
    "pointermove",
    (e) => {
      if (!enabled || e.pointerType !== "mouse" || !fine.matches || paused)
        return;
      hoverX = e.clientX / width - 0.5;
      hoverY = 0.5 - e.clientY / height;
      invalidate();
    },
    { passive: true },
  );
  document.documentElement.addEventListener("pointerleave", () => {
    hoverX = hoverY = 0;
    invalidate();
  });
  const glow = (element, ix) => {
    element.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse" && fine.matches) {
        hoverSlot = ix();
        invalidate();
      }
    });
    element.addEventListener("pointerleave", () => {
      hoverSlot = -1;
      invalidate();
    });
  };
  glow(launch, () => -2);
  glow(hit, () => active);
  cardEls.forEach((card, i) => glow(card, () => i));
  // The same projection feeds the hit region and the layout regression test.
  function projectQuad(mesh, x, y, z, k = 0) {
    return [
      [-x, -y],
      [x, -y],
      [x, y],
      [-x, y],
    ].map(([i, j]) => {
      const v = new T.Vector3(i + k * j, j, z)
        .applyMatrix4(mesh.matrixWorld)
        .project(camera);
      return [((1 + v.x) * width) / 2, ((1 - v.y) * height) / 2];
    });
  }
  function boundsOf(...args) {
    const quad = projectQuad(...args);
    const X = quad.map((v) => v[0]),
      Y = quad.map((v) => v[1]);
    return [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)];
  }
  const remeasure = new ResizeObserver(measure);
  Object.values(bounds).forEach((node) => remeasure.observe(node));
  renderer.debug.onShaderError = (gl, program, vs, fs) => {
    console.warn(
      "Scene shader",
      gl.getShaderInfoLog(vs),
      gl.getShaderInfoLog(fs),
    );
    fallback();
  };
  switchScene();
  return {
    get enabled() {
      return enabled;
    },
    measure,
    update(y, syncFrame = false) {
      nowY = y;
      if (!syncFrame || !enabled || lost) return invalidate();
      if (raf) cancelAnimationFrame(raf);
      try {
        render(
          performance.now(),
          !!document.querySelector("#player[data-closing]"),
        );
      } catch (error) {
        console.warn("3D rendering paused", error);
        fallback();
      }
    },
    answer(i) {
      targetAnswer = i + 1;
      invalidate();
    },
    select(animate) {
      if (animate) {
        let jump = list.indexOf(active) - list.indexOf(previous);
        if (Math.abs(jump) > list.length / 2)
          jump -= Math.sign(jump) * list.length;
        outgoing = previous;
        panSpeed = 0;
        pan =
          list.includes(previous) && Math.abs(jump) === 1
            ? Math.sign(jump)
            : Math.sign(jump) * 0.19;
      } else pan = panSpeed = 0;
      previous = active;
      invalidate();
    },
    projectedFocus() {
      return enabled ? heroFilm.material.uniforms.focus.value : null;
    },
    projectedFace() {
      return enabled && rig.visible
        ? projectQuad(rig, 0.5, 0.5, 0.101, shear.value)
        : null;
    },
    stats() {
      return {
        take: perfume?.stats(),
        draws: renderer.info.render.calls,
        scenery: [optics.buffer.width, optics.buffer.height],
        triangles: renderer.info.render.triangles,
        z: camera.position.z,
        time: clock,
        arm: clapper.visible && rig.visible ? arm.rotation.z : 0,
        slant: shear.value,
        rail:
          clapper.visible && rig.visible
            ? boundsOf(rail, 0.5, 0.038, 0.05)
            : null,
        lens: iris.visible ? boundsOf(iris, 0.5, 0.5, 0.195) : null,
        frame: rig.visible ? boundsOf(rig, 0.5, 0.5, 0.101, shear.value) : null,
      };
    },
  };
}
window.buildStage = buildStage;
