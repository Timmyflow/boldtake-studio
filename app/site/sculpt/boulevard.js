// One avenue opens onto the lake. All coordinates are metres, travel is down -Z.
// A single draw per opaque material for the entire block, including the arch.
import * as T from "three";
import { masonry, glazing, buildStreet } from "./rue.js";
import { carve } from "./cirque.js";
import cliffs from "./outcrop.js";

const vertex = `
attribute vec3 detail;
varying vec3 wp, N, data;
void main(){
  vec4 w=modelMatrix*vec4(position,1.);
  wp=position;
  N=normal;
  data=detail;
  gl_Position=projectionMatrix*viewMatrix*w;
}`;
const common = `
varying vec3 wp;
uniform float travel, dawn, inverted;
uniform sampler2D noiseTex, slateMap;
uniform vec3 sunDir;
vec3 eye(){return cameraPosition*vec3(1.,inverted,1.);}
float sat(float x){return clamp(x,0.,1.);}
float bell(float x){return exp(-x*x);}
float hash2(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
float noise2(vec2 p){return texture2D(noiseTex,p).g;}
vec3 mist(vec3 p, vec3 rgb){
 vec3 ray=p-eye();
 float d=length(ray);
 float forward=max(0.,dot(ray/max(.001,d),sunDir));
 float v=exp(-d*mix(.025,.0165,dawn));
 // Layer high, cool air above the warmer low mist in the final exposure.
 v*=exp(-max(0.,d-18.)*.0053*smoothstep(.0,8.,p.y));
 vec3 tint=mix(vec3(.098,.145,.202),vec3(.463,.601,.719),dawn);
 tint+=vec3(.375,.253,.14)*pow(forward,34.)*dawn;
 tint+=vec3(.19,.106,.076)*(1.-dawn)*exp(-abs(p.y-2.)*.21)*smoothstep(8.,55.,d);
 return mix(tint,rgb,v);
}
`;
const sky =
  common +
  `
void main(){
 vec3 r=normalize(wp);
 float d=length(r-sunDir);
 float n=noise2(r.xz*.32+vec2(.1,r.y)*.56)+.41*noise2(vec2(r.x*.65,r.y*4.1));
 vec3 horizon=mix(vec3(.23,.32,.4),vec3(.048,.098,.146),smoothstep(-.05,.52,r.y));
 float nightCloud=noise2(r.xy*vec2(.28,1.6))*.6+.4*n;
 nightCloud+=.39*(noise2(r.xy*vec2(1.22,2.9))-.5);
 horizon+=vec3(.172,.149,.148)*(nightCloud-.43);
 horizon+=vec3(.163,.113,.084)*bell((r.y-.034)*9.);
 vec3 blue=mix(vec3(.934,.782,.64),vec3(.127,.294,.572),smoothstep(-.08,.34,r.y));
 blue=mix(blue,vec3(.895,.767,.732),smoothstep(.52,.99,n)*.36);
 blue+=vec3(1.,.6,.21)*(.294*exp(-4.8*d)+.58*exp(-18.*d));
 blue+=vec3(.39,.248,.155)*exp(-d*39.);
 blue=mix(blue,vec3(1.14,1.09,1.01),1.-smoothstep(.015,.024,d));
 vec3 c=mix(horizon,blue,dawn);
 gl_FragColor=vec4(c,1.);
}`;
const blocks = common + masonry;
const mountain =
  common +
  `
uniform sampler2D summit;
varying vec3 N,data;
void main(){
 vec3 q=wp;
 vec3 baseN=normalize(N);
 vec3 axis=pow(abs(baseN),vec3(3.));
 axis/=max(.001,axis.x+axis.y+axis.z);
 float strata=noise2((q.xz+vec2(q.y,-q.y)*.66)*.063)-.5;
 vec2 uv=vec2(q.z+.17*q.x-.19*q.y,q.y+.175*q.z-.22*q.x)+vec2(.68,.36)*strata;
 vec3 block=texture2D(slateMap,uv*.157).rgb;
 vec3 chip=texture2D(slateMap,vec2(-uv.y+.37*q.x,uv.x)*.53).rgb;
 vec3 face=texture2D(slateMap,vec2(q.x+.17*q.y,q.y-.32*q.x)*.246+strata*.27).rgb;
 vec3 cap=texture2D(slateMap,q.xz*.42+strata*.11).rgb;
 vec3 stone=block*axis.x+cap*axis.y+face*axis.z;
 vec2 slope=(stone.xy-.5)*1.51+(chip.xy-.5)*.74;
 vec3 n=normalize(baseN+vec3(slope.x,slope.y,slope.x*.56));
 float exposure=.41+.63*data.y;
 float along=dot(n,normalize(vec3(.67,.54,-.41)));
 float facing=sat(.39+.73*along);
 float crack=smoothstep(.112,.68,stone.z*.93+.46*chip.z);
 float light=exposure*(.41+.67*crack)*(.49+stone.z*.75);
 float mass=step(.5,data.x)*(1.-step(1.5,data.x));
 float low=step(1.5,data.x);
 float bed=noise2(vec2(.12*q.z+.08*q.x,.147*q.y+strata*.094));
 float shelf=bell((q.y+.37*bed-.51)*1.5);
 float forest=sat(.41+.86*bed-.41*abs(n.x)-.26*abs(n.z))*low;
 vec3 stoneCold=vec3(.076,.106,.152),stoneLit=vec3(.415,.355,.326);
 vec3 c=mix(stoneCold,stoneLit,facing)*light;
 c=mix(c,mix(vec3(.032,.066,.041),vec3(.13,.18,.11),bed)*(.64+.62*facing),forest);
 c*=1.-.376*shelf;
 c+=vec3(.046,.081,.126)*smoothstep(1.,8.,q.y)*(.48+bed);
 // Snow collects in the shoulder gullies and on shallow rock ledges.
 float line=8.6+(bed-.5)*5.+(chip.z-.5)*2.78-1.65*data.z;
 // Reuse the project's alpine plate as mineral detail on actual relief.
 // Coordinates stop below the photographed skyline. No pasted sky.
 vec2 rock=vec2(.69+.136*sin(q.x*.097-.107*q.z+q.y*.014)+.078*strata,
               .105+.051*sin(q.y*.63+q.x*.23+q.z*.16)+.043*strata);
 rock.x=clamp(rock.x,.605,.861);
 rock.y+=.38*(rock.x-.706);
 vec3 sheet=texture2D(summit,rock).rgb;
 float fissure=sat((sheet.g-.233)*1.85);
 float catchment=sat(.21+.32*n.y+.27*strata+.28*(1.-data.y)+.5*fissure);
 float snow=mass*smoothstep(line-1.65,line+3.,q.y)*smoothstep(.49,.89,catchment);
 c*=mix(1.,.56+.78*fissure,mass);
 c=mix(c,mix(vec3(.38,.52,.71),vec3(1.,.876,.749),facing)*(.57+light*.49),snow);
 c+=vec3(.262,.292,.351)*mass*smoothstep(3.6,11.,q.y)*fissure;
 c+=mass*vec3(.174,.086,.037)*bell((q.y-line-3.)*.39)*facing*dawn;
 float wet=(1.-smoothstep(.01,.33,q.y))*(.41+.59*crack);
 vec3 v=normalize(eye()-q);
 float streak=pow(sat(dot(reflect(-v,n),sunDir)),18.);
 c*=1.-.49*wet;
 c+=vec3(.83,.69,.54)*wet*(.04+.57*streak);
 c+=vec3(.12,.166,.211)*mass*(1.-dawn)*smoothstep(.4,10.,wp.y);
 c*=.61+.39*dawn;
 float range=length(wp-eye());
 vec3 air=mist(wp,c);
 // Separate the distant ridges, retaining some weathered surface contrast.
 float haze=smoothstep(16.,88.,range);
 vec3 veil=mix(vec3(.147,.203,.273),vec3(.623,.722,.799),dawn);
 float forward=pow(sat(dot(-v,sunDir)),31.);
 veil+=vec3(.36,.193,.083)*forward*dawn;
 air=mix(air,mix(c*(.85+.24*light),veil,.124+.412*haze),mass*.88);
 gl_FragColor=vec4(air,1.);
}`;
const windowsLight = `
 varying vec2 v;varying float power;
 void main(){
   vec2 q=v*2.-1.;float r=length(q);
   float bloom=(exp(-r*4.94)*.78+exp(-r*r*74.)*.74)*(1.-smoothstep(.68,1.,r));
   float streak=exp(-abs(q.y)*92.-abs(q.x)*4.6);
   float halo=.19*exp(-r*2.86)*(1.-smoothstep(.54,1.,r));
   // Taller, pearly halation from the tungsten core.
   halo+=.22*exp(-dot(q*q,vec2(65.,34.)));
   gl_FragColor=vec4(vec3(1.,.551,.228)+vec3(.0,.145,.318)*exp(-r*r*99.),power*(bloom+.167*streak+halo));
 }`;
const canopy =
  common +
  `
 uniform sampler2D atlas;
 varying vec2 tex;
 varying vec3 variation;
 void main(){
   vec2 a=texture2D(atlas,tex).rg;
   if(a.r<.284)discard;
   float grass=variation.z;
   float key=sat(.063+1.12*a.g+.27*variation.y+.16*variation.x);
   float edge=pow(max(0.,dot(normalize(wp-eye()),sunDir)),9.)*dawn;
   vec3 cold=mix(vec3(.007,.022,.036),vec3(.067,.116,.11),variation.x);
   vec3 warm=mix(vec3(.116,.184,.128),vec3(.283,.28,.145),variation.x*variation.x+.21*grass);
   vec3 c=mix(cold,warm,key*key);
   c*=.65+.7*noise2(wp.xz*.077+wp.y*.038);
   c*=.62+.53*variation.y;
   c+=vec3(.21,.129,.057)*edge*key*key*(.51+.66*variation.y);
   c+=vec3(.036,.087,.147)*(1.-dawn)*key;
   gl_FragColor=vec4(mist(wp,c),1.);
 }`;
// Low-frequency mirrored flacon, rendered below the waterline in the
// existing reflection pass. No sampling from its own render target.
const reverseGlass =
  common +
  `
 varying vec3 N;
 void main(){
   vec3 n=normalize(N);
   vec3 viewDir=normalize(eye()-wp);
   float rim=pow(1.-abs(dot(n,viewDir)),2.);
   float shine=pow(abs(dot(n,vec3(.68,.29,.66))),4.);
   vec3 bronze=mix(vec3(.254,.092,.03),vec3(.828,.375,.101),shine);
   gl_FragColor=vec4(bronze+vec3(.92,.716,.462)*rim,.72);
 }`;
const paving =
  common +
  `
uniform sampler2D mirror;
uniform vec2 pixels;
uniform float clockPos;
uniform vec3 subject;
vec3 wetReflection(vec2 p,vec2 dy){
 vec2 u=gl_FragCoord.xy/pixels;
 vec2 m=clamp(u+dy,.004,.996);
 vec3 reflected=texture2D(mirror,m).rgb;
 reflected+=texture2D(mirror,clamp(m+dy*.84,.003,.997)).rgb;
 reflected+=texture2D(mirror,clamp(m-dy*.39,.003,.997)).rgb;
 reflected*=.333;
 float fleck=texture2D(noiseTex,p*vec2(.074,.224)).r;
 reflected*=.89+.24*fleck;
 return reflected;
}
vec3 onLake(vec2 p,vec3 dir,float dist,float f,float damp){
 vec2 uv=p*vec2(.17,.236);
 float t=clockPos*6.4;
 vec2 noise=texture2D(noiseTex,uv*vec2(.64,1.)+vec2(.0,t*.035)).rg-.5;
 vec2 swell=texture2D(noiseTex,uv*vec2(.066,.268)-vec2(0.,t*.023)).gr-.5;
 float wave=sin(p.x*4.4+p.y*11.-t)+.78*sin(p.y*19.+p.x*1.16+t*.54)+swell.x*2.;
 vec2 ring=p-vec2(.58,-69.);
 float rr=length(ring);
 float spread=max(0.,(travel-.79)*29.);
 float pulse=sin((rr-spread)*18.)*bell((rr-spread)*1.55)*smoothstep(.0,.72,spread);
 float choppy=noise2(vec2(.198*p.x,.84*p.y+t*.082));
 float capillary=texture2D(noiseTex,p*vec2(.172,.589)+vec2(0.,t*.004)).g-.5;
 vec2 waveWarp=vec2(wave*.0019+capillary*.014,.0035*wave+.031*noise.y+.025*(choppy-.5))+swell*.017+ring/max(.1,rr)*pulse*.021;
 vec2 dy=waveWarp*damp;
 vec3 reflected=wetReflection(p,dy);
 float sunRay=dot(sunDir,normalize(vec3(dir.x,-dir.y,dir.z)+vec3(dy.x*.96,dy.y*2.,0.)));
 float glitter=pow(max(.0,sunRay),468.)*(.186+2.1*smoothstep(.74,1.9,wave+noise.y+.95*capillary));
 glitter+=pow(max(0.,sunRay),80.)*.48*smoothstep(.15,.44,capillary);
 vec3 water=vec3(.027,.098,.149)*(.77+.54*swell.y)+reflected*(.34+.57*f*f);
 water+=vec3(.128,.181,.24)*.23*noise2(p*vec2(.095,.85));
 water+=vec3(1.,.688,.372)*glitter;
 water+=vec3(.54,.71,.84)*.116*smoothstep(.75,1.9,wave)*smoothstep(.3,1.,f);
 water=mix(water,vec3(.581,.659,.69),smoothstep(19.,91.,dist)*.66);
 return water;
}
vec3 onStreet(vec2 p,vec3 dir,float dist,float f,float damp){
 // Wet setts stay fixed in world space. Only water slopes and rain move.
 vec2 macro=texture2D(noiseTex,p*vec2(.061,.098)).rg;
 vec2 grit=texture2D(noiseTex,p*vec2(.437,.55)).rg;
 vec2 frost=texture2D(slateMap,p*vec2(.383,.411)).rg-.5;
 vec2 tiles=p*vec2(2.88,4.04);
 tiles.y+=.18*(grit.g-.5)+frost.y*.118+.056*sin(p.x*1.32+p.y*1.52);
 tiles.x+=.143*(grit.y-.5)+.139*frost.x+.146*sin(p.x*3.+p.y)+.16*noise2(.13*p);
 tiles.x+=floor(tiles.y)*.5+.04*(macro.r-.5)+.32*hash2(vec2(floor(tiles.y),4.));
 vec2 cell=fract(tiles)-.5;
 vec2 widths=fwidth(tiles);
 float clear=1.-smoothstep(.09,.7,widths.y);
 vec2 turn=abs(cell)*2.;
 float edge=max(turn.x,turn.y)+.11*min(turn.x,turn.y)*min(turn.x,turn.y);
 float bevel=smoothstep(.63,.994,edge);
 float crack=smoothstep(.91-widths.y*.27,.985+widths.y*.28,edge)*clear;
 vec2 block=vec2(hash2(floor(tiles)),hash2(floor(tiles).yx*1.718))-.5;
 float surface=macro.y+.275*(grit.y-.5)+.15*(macro.r-.5)+.094*block.y;
 float puddle=smoothstep(.515,.635,surface+.11*bell((abs(p.x)-3.92)*3.2));
 float rough=(1.-.936*puddle)*clear;
 vec2 slope=.54*frost+.37*block+.24*(grit-.5)+cell*bevel*.71;
 vec2 roadWarp=(.043+.957*rough)*slope*vec2(.061,.198);
 roadWarp+=vec2(.0018,.0085)*(macro-.5)+.0024*(grit-.5);
 // A few rain crowns freeze in the pools, then resume under the arch.
 vec2 cells=p*vec2(1.17,1.46);
 vec2 key=floor(cells);
 float phase=hash2(key);
 vec2 dd=fract(cells)-(.24+.48*vec2(phase,hash2(key.yx+11.)));
 float rad=length(dd);
 float speed=.77*smoothstep(.28,.442,travel)+1.27*smoothstep(.509,.64,travel);
 float life=fract(phase*5.55+speed);
 float crown=bell((rad-life*.242)*46.)*(1.-life)*smoothstep(.05,.19,life)*puddle*clear;
 roadWarp+=dd*crown*vec2(.079,.205);
 vec3 reflected=wetReflection(p,roadWarp*damp);
 // Specular streaks in the direction of the wet lane, from the same
 // positions and spacing as the lanterns in the reflected geometry.
 float spec=0., wash=0.;
 vec3 cam=eye();
 for(int i=0;i<2;i++){
   float s=float(i)*2.-1.;
   float x=s*4.17;
   float nearest=mod(p.y+16.2-float(i)*2.85+3.06,6.12)-3.06;
   wash+=1./(1.+.35*(x-p.x)*(x-p.x)+.31*nearest*nearest);
   float ratio=cam.y/(cam.y+3.61);
   float target=cam.z+(p.y-cam.z)/max(.1,ratio);
   float id=clamp(floor((target+16.2-float(i)*2.85)/6.12+.5),-5.,0.);
   float z=-16.2+6.12*id+float(i)*2.85;
   vec3 L=vec3(x,3.61,z)-wp;
   vec3 H=normalize(normalize(L)-dir);
   vec2 diff=H.xz-.096*slope*rough;
   float R=dot(diff,diff);
   float along=length(L);
   float visibility=1.-smoothstep(15.,35.,along);
   float a=.00067+rough*.0037;
   spec+=visibility*(.39*pow(a/(a+R),2.)+.103/(1.+23.*R));
 }
 float joint=1.-crack*(.57-.533*puddle);
 float mottling=1.+(.36*block.x+.27*grit.x+.44*frost.x-.121)*rough;
 float film=.326+.352*f+.371*puddle;
 vec3 stone=vec3(.061,.079,.103)*(.74+.31*grit.r+.25*bevel*rough);
 vec3 road=(stone+reflected*film*(.85+.52*reflected))*mottling;
 road+=vec3(1.,.617,.321)*(.146*wash*(.6+grit.y)+spec*(.6+grit.r));
 // Cool spill from the display and soft pools at each threshold.
 float pane=.53+.37*cos((p.y+15.)*2.655);
 road+=vec3(.197,.137,.093)*bell((abs(p.x)-4.31)*.766)*(.32+pane)*(.74+grit.r)*(.41+.68*puddle);
 road*=joint*(.96+.16*rough*bevel);
 // Gutter grooves cut into the two side strips.
 float gutter=abs(abs(p.x)-4.16);
 float drain=step(gutter,.117)*step(abs(fract(p.y/5.2)-.5),.064);
 road*=1.-drain*.82*smoothstep(.35,.46,abs(fract(p.y*12.)-.5))*clear;
 road+=vec3(.93,.697,.386)*bell((abs(p.x)-4.19)*8.)*.041;
 road=mix(road,vec3(.163,.216,.272),smoothstep(6.,46.,dist)*.38);
 road+=vec3(.113,.141,.16)*crown;
 return road;
}
void main(){
 vec2 p=wp.xz;
 vec3 dir=normalize(wp-eye());
 float dist=length(wp-eye());
 float poolEdge=-p.y+.94*noise2(.21*p)+.62*noise2(.62*p)-.38+.114*p.x;
 float lake=smoothstep(43.,51.,poolEdge);
 float f=1.-abs(dir.y);
 float damp=mix(1.,.27,smoothstep(6.,45.,dist));
 vec3 road=vec3(0.),water=vec3(0.);
 if(lake<1.)road=onStreet(p,dir,dist,f,damp);
 if(lake>0.)water=onLake(p,dir,dist,f,damp);
 vec2 gap=(p-subject.xz)*vec2(.91,.59);
 float penumbra=exp(-1.18*dot(gap,gap))*exp(-abs(subject.y-1.)*.73);
 gl_FragColor=vec4(mix(road,water,lake)*(1.-.32*penumbra),1.);
}`;

export function avenue(renderer, lens, us, texture, mobile) {
  const set = new T.Scene(),
    world = new T.Group(),
    street = new T.Group(),
    valley = new T.Group();
  set.add(world);
  world.add(street, valley);
  // Keep depth in the existing colour pass, never redraw the city for DOF.
  const rt = new T.WebGLRenderTarget(1, 1, {
      depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
      minFilter: T.LinearMipmapLinearFilter,
      generateMipmaps: true,
    }),
    reflector = new T.WebGLRenderTarget(1, 1);
  const uniforms = {
    ...us,
    inverted: { value: 1 },
    pixels: { value: new T.Vector2() },
    mirror: { value: reflector.texture },
    clockPos: { value: 0 },
  };
  function material(f, v = vertex, extra = {}) {
    return new T.ShaderMaterial({
      uniforms,
      vertexShader: v,
      fragmentShader: f,
      side: T.DoubleSide,
      ...extra,
    });
  }
  const skyMesh = new T.Mesh(
    new T.SphereGeometry(138, 24, 16),
    material(
      sky,
      `varying vec3 wp;void main(){wp=position;wp.y*=sign(modelMatrix[1][1]);gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}`,
      { depthWrite: false, side: T.DoubleSide },
    ),
  );
  skyMesh.renderOrder = -8;
  skyMesh.frustumCulled = false;
  world.add(skyMesh);
  const ground = new T.PlaneGeometry(
    70,
    166,
    mobile ? 34 : 57,
    mobile ? 82 : 127,
  );
  ground.rotateX(-Math.PI / 2);
  ground.translate(0, 0, -73);
  const water = new T.Mesh(
    ground,
    material(
      paving,
      `
 varying vec3 wp;uniform float clockPos;
 void main(){wp=position;float h=clockPos*6.4;
 wp.y+=smoothstep(47.,51.,-wp.z)*(.026*sin(wp.x*1.7+wp.z*1.16+h)+.019*sin(.93*wp.x-1.74*wp.z+h*.56));
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
    ),
  );
  set.add(water);
  uniforms.campaign = { value: texture("media/apres/paris.webp") };
  const suffix = mobile ? "-sm.webp" : ".webp";
  uniforms.summit = { value: texture("media/ridge.webp") };
  uniforms.stores = { value: texture("media/apres/shops" + suffix) };
  uniforms.rooms = { value: texture("media/apres/elevation" + suffix) };
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 384;
  const ink = canvas.getContext("2d");
  ink.fillStyle = "black";
  ink.fillRect(0, 0, 768, 384);
  ink.textAlign = "center";
  ink.textBaseline = "middle";
  ink.fillStyle = "#fff";
  ink.font = "54px Times New Roman";
  [
    "A P R È S   L A   P L U I E",
    "C A F É   D U   L A C",
    "F L E U R I S T E",
    "M A I S O N   D E   S O I E",
  ].forEach((text, i) => ink.fillText(text, 384, 48 + i * 96));
  uniforms.signage = us.signage ?? { value: new T.CanvasTexture(canvas) };
  let seed = 47835;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // Bake one mesh per material locally. Geometry and UVs stay fixed on scrub.
  function batch(parent, shader) {
    const xyz = [],
      idx = [],
      meta = [];
    function point(x, y, z, kind = 0, v = 0, c = 0) {
      meta.push(kind, v, c);
      xyz.push(x, y, z);
      return xyz.length / 3 - 1;
    }
    function quad(a, b, c, d, kind, v) {
      const i = point(...a, kind, v);
      point(...b, kind, v);
      point(...c, kind, v);
      point(...d, kind, v);
      idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
    }
    function box(x, y, z, w, h, l, kind = 0, v = 0) {
      const a = x - w * 0.5,
        b = x + w * 0.5,
        c = y - h * 0.5,
        d = y + h * 0.5,
        e = z - l * 0.5,
        f = z + l * 0.5;
      quad([a, c, f], [b, c, f], [b, d, f], [a, d, f], kind, v);
      quad([b, c, e], [a, c, e], [a, d, e], [b, d, e], kind, v);
      quad([b, c, f], [b, c, e], [b, d, e], [b, d, f], kind, v);
      quad([a, c, e], [a, c, f], [a, d, f], [a, d, e], kind, v);
      quad([a, d, f], [b, d, f], [b, d, e], [a, d, e], kind, v);
      quad([a, c, e], [b, c, e], [b, c, f], [a, c, f], kind, v);
    }
    function pack() {
      const geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
      geo.setAttribute("detail", new T.Float32BufferAttribute(meta, 3));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      const o = new T.Mesh(geo, material(shader));
      parent.add(o);
      return o;
    }
    return { box, point, idx, quad, pack };
  }
  const wall = batch(street, blocks);
  const { box, quad, pack } = wall;
  const lights = [];
  const lamp = (x, y, z, size) => lights.push(x, y, z, size);
  const pane = batch(street, common + glazing);
  const signs = buildStreet(wall, pane, random, lamp, mobile);
  const windows = pane.pack();
  windows.material.transparent = true;
  windows.material.depthWrite = false;
  windows.material.forceSinglePass = true;
  windows.renderOrder = 1;
  // A stone railway arch forms the physical boundary between the city and the water.
  for (const s of [-1, 1]) {
    box(9.5 * s, 5.6, -46.5, 10, 11.2, 2.35, 0, 0.4);
    box(s * 4.65, 1.62, -46.5, 0.47, 3.24, 2.41, 0, 0.54);
    box(s * 4.39, 0.367, -46.5, 0.136, 0.47, 2.49, 0, 0.56);
    box(s * 4.373, 0.62, -46.5, 0.147, 0.063, 2.49, 4, 0.64);
    box(s * 4.389, 3.133, -46.5, 0.129, 0.097, 2.438, 0, 0.87);
    box(s * 4.37, 3.191, -46.5, 0.074, 0.021, 2.435, 5, 0.46);
    box(s * 4.449, 1.91, -47.621, 0.351, 3.82, 0.253, 0, 0.67);
    box(s * 4.73, 1.61, -45.16, 0.61, 3.22, 0.37, 0, 0.83);
    box(s * 4.76, 3.193, -45.18, 0.84, 0.167, 0.58, 0, 0.62);
    box(s * 4.77, 0.31, -45.02, 0.86, 0.62, 0.6, 0, 0.46);
    box(s * 4.412, 1.66, -45.162, 0.033, 3.1, 0.046, 5, 0.56);
    box(s * 5.58, 4.81, -45.22, 0.541, 9.62, 0.46, 0, 0.751);
    box(s * 5.58, 3.39, -44.86, 0.164, 0.77, 0.19, 12);
    box(s * 5.58, 3.51, -44.742, 0.124, 0.564, 0.078, 5, 0.86);
    lamp(s * 5.58, 3.51, -44.61, 2.64);
  }
  const arc = (i, z, rad = 4.5) => [
    Math.cos((Math.PI * i) / 32) * rad,
    3.23 + Math.sin((Math.PI * i) / 32) * rad,
    z,
  ];
  for (let i = 0; i < 32; i++) {
    let a = arc(i, -45.32),
      b = arc(i + 1, -45.32);
    quad(a, b, [b[0], 11.2, a[2]], [a[0], 11.2, a[2]], 0, 0.16);
    quad(a, b, arc(i + 1, -47.68), arc(i, -47.68), 0, 0.28);
    const cornice = (a, b, c, d, k, seed) => {
      quad(
        arc(i, a, b),
        arc(i + 1, a, b),
        arc(i + 1, c, d),
        arc(i, c, d),
        k,
        seed,
      );
    };
    cornice(-45.32, 4.47, -45.04, 4.47, 4, 0.64);
    cornice(-45.28, 4.46, -45.229, 4.464, 5, 0.45);
    cornice(-45.04, 4.47, -44.99, 4.55, 0, 0.87);
    cornice(-44.99, 4.55, -44.99, 4.996, 0, 0.413 + 0.34 * (i % 2));
    cornice(-44.99, 4.996, -45.32, 4.996, 3, 0.4);
    cornice(-45.155, 5.031, -45.155, 5.123, 0, 0.72);
    if (i % 8 === 3) lamp(...arc(i + 0.43, -44.906, 4.54), 0.85);
  }
  for (let j = -12; j <= 12; j++) {
    box(j * 0.53, 9.83, -45.237, 0.067, 2.16, 0.12, 0, 0.276);
  }
  for (const level of [8.53, 8.71, 10.87])
    box(0, level, -45.15, 15, 0.135, 0.58, 0, 0.57);
  box(0, 8.01, -45.02, 0.52, 0.93, 0.74, 0, 0.79);
  box(0, 11.24, -46.5, 29, 0.31, 2.56, 3);
  pack();

  function sprites(parent, attr, v, f, extra = {}) {
    const g = new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1, 1));
    g.setAttribute(
      "root",
      new T.InstancedBufferAttribute(new Float32Array(attr), 4),
    );
    g.instanceCount = attr.length / 4;
    const o = new T.Mesh(g, material(f, v, extra));
    parent.add(o);
    o.frustumCulled = false;
    if (parent === street) o.renderOrder = 2;
  }
  sprites(
    street,
    lights,
    `attribute vec4 root; varying vec2 v;varying float power;
 void main(){v=uv;vec4 mv=viewMatrix*modelMatrix*vec4(root.xyz,1.);
 // Bring the glow ahead of the metal frame to avoid a black cutout
 // down the middle of a lamp seen from the side.
 mv.z+=min(.185,.061*root.w);
 power=smoothstep(.3,2.,-mv.z)*mix(.225,.774,smoothstep(.58,2.43,root.w));mv.xy+=root.w*position.xy;gl_Position=projectionMatrix*mv;}`,
    windowsLight,
    {
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      forceSinglePass: true,
    },
  );
  const rocks = batch(valley, mountain),
    plants = [];
  const decoded = cliffs[mobile ? 0 : 1].map((s) =>
    Uint8Array.from(atob(s), (c) => c.charCodeAt(0)),
  );
  const vertices = decoded[0],
    triangles = new Uint16Array(decoded[1].buffer);
  function ledge(x, y, z, w, h, l) {
    const angle = 0.91 * Math.sin(z * 25.34 + x);
    const sin = Math.sin(angle),
      cos = Math.cos(angle);
    let base;
    for (let i = 0; i < vertices.length; i += 3) {
      const a = vertices[i] / 255 - 0.5,
        b = vertices[i + 1] / 255,
        c = vertices[i + 2] / 255 - 0.5;
      const id = rocks.point(
        x - Math.sign(x) * (c * w * cos + a * l * sin),
        y + (b - 0.38) * h,
        z + a * l * cos - c * w * sin,
        0,
        0.91,
        0,
      );
      if (!i) base = id - 1;
    }
    const flip = x < 0 ? 2 : 1;
    for (let i = 0; i < triangles.length; i += 3)
      rocks.idx.push(
        base + 1 + triangles[i],
        base + 1 + triangles[i + flip],
        base + 1 + triangles[i + 3 - flip],
      );
  }
  const plant = (x, y, z, h, kind) => {
    const tile =
      kind ?? (random() < 0.08 ? 2 : [0, 1, 3][Math.floor(random() * 3)]);
    plants.push(x, y, z, (tile + 1) * 20 + h);
  };
  const grove = carve({ rocks, ledge, plant, mobile, random });
  const trees =
    plants.filter((n, i) => i % 4 === 3 && n < 100).length + grove.length;
  // Folded, radial foliage with a woody core. Branch tips stay broken
  // against the mist when the camera looks along the bank or at its mirror.
  const timber = batch(
    valley,
    common +
      `
   varying vec3 data;
   uniform sampler2D atlas;
   void main(){
     vec3 tone=vec3(.052,.045,.042);
     if(data.z>0.){
       vec2 a=texture2D(atlas,data.xy).rg;
       if(a.r<.44)discard;
       float key=a.g*(.66+.47*data.z);
       float edge=pow(max(0.,dot(normalize(wp-eye()),sunDir)),9.)*dawn;
       tone=mix(vec3(.011,.028,.033),vec3(.167,.256,.163),key)*(.64+.6*noise2(wp.xz*.23));
       tone+=vec3(.189,.127,.067)*edge*key;
     }
     gl_FragColor=vec4(mist(wp,tone),1.);
   }`,
  );
  for (const [x, ground, z, h] of grove) {
    const yaw = random() * Math.PI,
      lean = (random() - 0.5) * h * 0.105;
    timber.box(x, ground + 0.31 * h, z, 0.014 * h, 0.72 * h, 0.014 * h);
    const count = mobile ? 4 : 6;
    for (let j = 0; j < count; j++) {
      const angle = yaw + (2 * Math.PI * j) / count;
      const radius = h * (0.192 + 0.13 * random());
      const light = 0.23 + 0.79 * random();
      const tile = [0, 1, 3][Math.floor(random() * 3)];
      const side = random() < 0.5 ? -1 : 1;
      const high = h * (0.88 + random() * 0.135);
      let base = 0;
      for (let k = 0; k < 4; k++) {
        const f = k / 3,
          y = ground + (f - 0.044) * high,
          bend = lean * f * f;
        const u = (tile + 0.5) * 0.25,
          v = 0.506 + 0.488 * f;
        const r = radius * (0.91 + 0.13 * random()),
          a = angle + 0.32 * f;
        const p = timber.point(x + bend, y, z, u, v, light);
        timber.point(
          x + bend + r * Math.sin(a),
          y - h * 0.047,
          z + r * Math.cos(a),
          u + side * 0.121,
          v,
          light,
        );
        if (k) timber.idx.push(base, base + 1, p, p, base + 1, p + 1);
        base = p;
      }
    }
  }
  timber.pack();
  rocks.pack();
  uniforms.atlas = {
    value: texture(mobile ? "media/firs-sm.webp" : "media/firs.webp"),
  };
  sprites(
    valley,
    plants,
    `attribute vec4 root;varying vec3 wp,variation;varying vec2 tex;
 uniform float travel;
 void main(){
 float h=mod(root.w,20.);float tile=floor(root.w/20.)-1.;
 float grass=step(3.5,tile);
 float seed=fract(17.17*root.x+root.z*9.31);
 float lean=(seed-.5)*.18+sin(root.z*.48+travel*10.)*(.008+grass*.088);
 variation=vec3(seed,uv.y,grass);
 wp=root.xyz;wp.y+=uv.y*h;
 float offset=position.x*h*(.348+.186*seed+grass*.912);
 wp.x+=offset+lean*h*uv.y*uv.y;
 wp.z+=(seed-.5)*offset*.81;
 vec2 local=.008+uv*.984;
 if(fract(seed*23.)<.5)local.x=1.-local.x;
 tex=grass>.5 ? vec2((tile-4.+local.x)*.5,.5*local.y) : vec2((tile+local.x)*.25,.5+.5*local.y);
 gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(wp,1.);
 }`,
    canopy,
  );
  const returnView = new T.Vector4();
  const reflection = new T.Mesh(
    new T.BoxGeometry(1.56, 1.97, 0.843, 2, 2, 2),
    material(
      reverseGlass,
      `varying vec3 wp,N;
 void main(){
 wp=(modelMatrix*vec4(position,1.)).xyz;wp.y=-wp.y;
 N=mat3(modelMatrix)*normal;N.y=-N.y;
 gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);
 }`,
      { side: T.FrontSide, transparent: true, depthWrite: false },
    ),
  );
  reflection.matrixAutoUpdate = false;
  world.add(reflection);
  uniforms.subject = { value: new T.Vector3() };
  function draw(t, w, h, product, proof = false) {
    const s = proof
      ? 1
      : Math.min(
          mobile ? 0.79 : 0.89,
          Math.sqrt((mobile ? 322000 : 1120000) / (w * h)),
        );
    const a = Math.max(1, Math.round(w * s)),
      b = Math.max(1, Math.round(h * s));
    rt.setSize(a, b);
    reflector.setSize(
      Math.max(1, Math.floor(a * 0.53)),
      Math.max(1, Math.floor(b * 0.53)),
    );
    uniforms.pixels.value.set(a, b);
    uniforms.clockPos.value = t;
    const depth = -lens.position.z;
    street.visible = depth < 48.7;
    valley.visible = true;
    const previous = renderer.getRenderTarget(),
      auto = renderer.autoClear;
    renderer.getViewport(returnView);
    try {
      renderer.autoClear = true;
      water.visible = false;
      reflection.visible = t > 0.393;
      reflection.matrix.copy(product);
      reflection.matrixWorldNeedsUpdate = true;
      uniforms.subject.value.setFromMatrixPosition(product);
      uniforms.inverted.value = -1;
      world.scale.y = -1;
      renderer.setRenderTarget(reflector);
      renderer.render(set, lens);
      water.visible = true;
      reflection.visible = false;
      world.scale.y = 1;
      uniforms.inverted.value = 1;
      renderer.setRenderTarget(rt);
      renderer.render(set, lens);
    } finally {
      renderer.setRenderTarget(previous);
      renderer.setViewport(returnView);
      renderer.autoClear = auto;
    }
  }
  return {
    signs,
    draw,
    ready: () =>
      !!(
        uniforms.summit.value.image &&
        uniforms.stores.value.image &&
        uniforms.rooms.value.image &&
        uniforms.campaign.value.image &&
        uniforms.atlas.value.image &&
        uniforms.slateMap.value.image
      ),
    warm: () => renderer.compileAsync(set, lens),
    image: rt.texture,
    depth: rt.depthTexture,
    height: () => rt.height,
    stats: () => ({
      w: rt.width,
      h: rt.height,
      street: street.visible,
      valley: valley.visible,
      trees,
      timber: grove.length,
    }),
  };
}
