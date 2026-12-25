// A single perfume bottle, photographed at three different focal distances.
// WebGL shares the studio's renderer. Positions are evaluated from the scroll
// coordinate, never integrated, so the trip can be scrubbed in reverse.
import * as T from "three";
import { atmosphere, macroPrint } from "./exposure.js";
import { avenue } from "./boulevard.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
const sm = (a, b, v) => {
  const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => a + (b - a) * t;

const light = `
uniform sampler2D plate;
uniform float night,sun,travel,amount,aspect,portrait,cloud,dawn,opening;
uniform vec2 center,star,resolution;
uniform vec3 sunDir;
uniform float yOffset;
varying vec2 st;
vec3 shoulder(vec3 c){
 vec3 high=max(c-vec3(.765),vec3(.0));
 return c+(high/(1.+high*3.48)-high);
}
float G(float x){return exp(-x*x);}
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
float grain(){return hash(floor(gl_FragCoord.xy))-.5;}
vec2 frameUV(){return (gl_FragCoord.xy-vec2(0.,yOffset))/resolution;}
vec3 cityLight(vec2 s){return texture2D(plate,clamp(s,vec2(.002),vec2(.998))).rgb;}
vec3 cyc(vec2 uv){
 vec2 pos=(uv-center)*vec2(aspect,1.);
 float line=pos.x+.31*pos.y;
 float shaft=smoothstep(-.35,.08,line+.064)*(1.-smoothstep(.09,.6,line));
 vec3 c=vec3(.023,.017,.018)+vec3(.51,.264,.125)*shaft*.81+
 vec3(.62,.34,.142)*exp(-length(pos*vec2(1.54,.96)-vec2(.1,.02))*2.9);
 c+=vec3(.48,.36,.25)*G((line-.264)*10.)*smoothstep(.0,.7,uv.y);
 c+=vec3(.38,.24,.13)*G((line+.27)*21.)*.45;
 // Light transmitted through the amber base, cut by a narrow flag.
 float arc=pos.x-.053+pos.y*(.29+.12*pos.y)+.055*sin(travel*7.);
 float roll=.48+.52*G((pos.y+.09)*3.);
 c+=vec3(.36,.132,.052)*roll*(.54*G(arc*9.)+.16*G((arc+.047)*24.));
 c*=1.-.31*G((arc-.162)*8.1);
 c+=vec3(.105,.134,.206)*G((pos.x-.31)*6.)*G((pos.y-.19)*3.3);
 c*=.52+.48*smoothstep(-.12,.54,uv.y);
 c=shoulder(c);
 return c;
}
vec3 lightbox(vec3 ray){
 float a=atan(ray.x,ray.z)+travel*.72;
 float h=ray.y;
 float left=G((a+1.31)*3.2)*.48+G((a+1.41)*48.)+.7*G((a+1.18)*64.);
 float right=G((a-1.54)*2.9)*.52+G((a-1.65)*21.)*1.25;
 float seam=G((a-.41)*24.)+G((a+.32)*42.)*.22;
 float roof=G((h-.92)*6.)+.58*G((h-.55)*35.);
 float strip=.49*G((a-2.7)*8.)+.37*G((a+2.5)*7.)+.45*G((h+.49)*29.);
 vec3 rim=mix(vec3(1.,.69,.43),vec3(.75,.87,1.),sun);
 vec3 c=vec3(.047,.032,.022)+rim*(left+roof*.65+strip*1.12)
   +vec3(1.,.91,.74)*(right+.76*seam);
 if(opening>.0){
  vec3 surrounding=textureLod(plate,vec2(.5+.465*sin(a),.5+h*.456),1.45).rgb;
  c=mix(c,c*.62+surrounding*.95,opening);
  c+=vec3(1.,.825,.517)*pow(max(.0,dot(ray,sunDir)),106.)*sun*1.78;
 }
 return c;
}`;
export const backdrop =
  light +
  atmosphere +
  `
void main(){
 vec2 uv=st;
 vec3 c=cyc(uv);
 if(opening>0.){
   vec3 w=expose(uv);
   // A subtle local exposure adjustment keeps the copy legible across bright windows.
   float flag=(1.-smoothstep(.18,.48,uv.x))*G((uv.y-.49)*2.6);
   w*=1.-.295*flag*night*(1.-portrait)*smoothstep(.386,.436,travel);
   c=mix(c,w,opening);
 }
 c*=1.-.32*pow(length(uv-.5),1.36);
 c*=1.-.4*smoothstep(.8,.995,uv.y);
 gl_FragColor=vec4(c+.013*grain(),amount);
}`;

const gv = `
varying vec3 localP,wp,N;
varying vec2 st;
void main(){
 localP=position;st=uv;
 vec4 w=modelMatrix*vec4(position,1.);
 wp=w.xyz;
 N=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
 gl_Position=projectionMatrix*viewMatrix*w;
}`;
const glass =
  light +
  `
varying vec3 localP,wp,N;
uniform float metal;
uniform mat3 toBottle;
uniform vec3 surfaceUp;
uniform float slosh;
vec3 disperse(vec2 uv,vec2 ray){
 vec2 u=uv+ray;
 vec3 trans=textureLod(plate,u,1.37).rgb;
 #ifndef COARSE
 trans.r=textureLod(plate,u-ray*.016,1.37).r;
 trans.b=textureLod(plate,u+ray*.018,1.37).b;
 #endif
 return mix(cyc(u),trans,opening);
}
// Intersection of the refracted ray with the inner glass cavity.
vec2 inside(vec3 pos,vec3 dir,vec3 bounds){
 vec3 inv=mix(vec3(-1.),vec3(1.),step(0.,dir))/max(abs(dir),vec3(.0001));
 vec3 a=(-bounds-pos)*inv,b=(bounds-pos)*inv;
 vec3 low=min(a,b),high=max(a,b);
 return vec2(max(max(low.x,low.y),low.z),min(min(high.x,high.y),high.z));
}
void main(){
 vec3 n=normalize(N),v=normalize(cameraPosition-wp);
 vec3 reflected=reflect(-v,n);
 float cosV=clamp(abs(dot(n,v)),.0,1.);
 vec2 uv=frameUV();
 vec3 gold=vec3(1.,.716,.428),soft=vec3(1.,.94,.81);
 vec3 rgb;
 if(metal>0.){
   float lines=localP.y*720.+localP.x*31.;
   float cut=sin(lines)*.009*(1.-smoothstep(1.1,4.4,fwidth(lines)));
   vec3 sheen=lightbox(normalize(reflected+vec3(0.,cut,0.)));
   float fres=pow(1.-cosV,3.);
   rgb=vec3(.075,.048,.032)+mix(gold,soft,.51*sun)*(sheen*1.08+cut+grain()*.022)+soft*.42*fres;
   rgb+=gold*G((n.y-.99)*12.)*.19;
   float stripe=G((dot(reflected,vec3(.88,.0,.45))+.52)*5.);
   rgb+=stripe*vec3(.106,.12,.137);
   if(metal>1.5)rgb*=.095;
 }else{
   vec3 env=lightbox(reflected);
   vec3 refracted=refract(-v,n,1./1.515);
   vec3 ray=normalize(toBottle*refracted);
   vec3 p=localP;
   vec2 path=inside(p-vec3(0.,.025,0.),ray,vec3(.717,.881,.359));
   float dist=max(0.,path.y-max(.0,path.x));
   vec3 hit=p+ray*max(.0,path.x);
   vec3 e=abs(hit-vec3(0.,.025,0.))/vec3(.717,.881,.359);
   float wall=min(e.x,e.z);
   float bevel=length(max(vec2(wall,e.y)-vec2(.79,.82),vec2(0.)));
   float roundness=1.-smoothstep(.199,.241,bevel);
   float rim=G((bevel-.192)*96.)+G((p.y+.869)*59.)+.71*G((p.y-.924)*71.);
   float vertical=dot(surfaceUp,hit);
   float touch=pow(clamp(wall,0.,1.),9.);
   float level=.704+.014*touch+.013*sin(hit.x*9.+hit.z*8.+travel*55.)*slosh;
   float line=vertical-level;
   float fill=1.-smoothstep(-.005,.005,line);
   float dy=dot(surfaceUp,ray);
   float reach=dist*dy;
   float front=smoothstep(-.012,.012,dist-.015)*roundness;
   float exitRay=clamp(-line/(sign(dy)*max(.00001,abs(dy))+.000001),.0,dist);
   float submerged=dy>0.?exitRay:dist-exitRay;
   float depth=mix(submerged,dist*fill,.67)*front;
   vec3 internal=p+ray*path.y;
   float base=1.-smoothstep(-.946,-.825,p.y);
   float foot=G((p.y+.925)*42.);
   vec2 warp=(mat3(viewMatrix)*(refracted+v)).xy;
   vec2 bent=(warp*(.101+.127*dist)+vec2(internal.x*.019,internal.y*.014)+.068*n.xy*base)/vec2(aspect,1.);
   vec3 pass=disperse(uv,bent);
   // The shadow of the dip tube is visible in the clear glass.
   float stem=G((hit.x+.016+.083*hit.y+.034*sin(hit.y*3.9))*118.)*smoothstep(-.82,-.71,hit.y);
   pass*=1.-.134*stem*front;
   float lens=G((p.x+.34-.23*sin(travel*11.)+p.z*.18)*2.69);
   float highlight=G((p.x-.48+.1*p.y)*14.)+.48*G((p.y+.69)*8.);
   float lightwell=clamp(.73+.32*lens+.31*highlight-.21*(wall+base),.0,1.5);
   float heel=G((p.y+.917)*43.);
   float side=length((toBottle*n).xy);
   float stripe=G((wall-.89)*19.)*front;
   vec3 absorb=exp(-vec3(.66,1.47,2.84)*depth);
   vec3 scatter=(1.-exp(-2.88*depth))*vec3(.586,.224,.049)*lightwell;
   vec3 back=pass*(.72-.28*base)+vec3(.098,.061,.031)+gold*(.079+.06*lens);
   back+=soft*(.11*stripe+.065*heel);
   back+=gold*.087*G((p.z-.18)*11.)*side;
   rgb=back*absorb+scatter;
   float lower=G((p.y+.81)*17.);
   rgb*=1.-.28*G((p.y+.864)*46.)-.25*G((p.y+.94)*64.);
   rgb+=vec3(1.,.55,.176)*(.28*lower+.126*highlight)*front*fill;
   rgb*=1.-.27*stripe-.24*G((wall-.975)*42.);
   rgb+=gold*.154*G((wall-.818)*24.)*front*fill;
   rgb+=soft*(.18*foot+.245*rim*front+.145*G((wall-.957)*54.)*front);
   float border=G((line+.003)*269.)+.33*G((line+.021)*124.);
   rgb+=soft*border*.65*front;
   float meniscus=abs(fill-(1.-smoothstep(-.01,.01,line+reach)));
   rgb+=gold*.13*meniscus*front;
   float fres=.042+.958*pow(1.-cosV,5.);
   rgb=mix(rgb,env,min(.96,fres+.063+.143*base));
   rgb+=soft*.21*G((p.x+.45-.91*sin(travel*6.7)+.048*p.y)*33.);
   rgb+=gold*.12*G((p.x+.45-.91*sin(travel*6.7)+.05*p.y)*9.);
   rgb+=env*.224*smoothstep(.48,.91,length(n.xy));
   rgb+=gold*.24*(G((abs(p.x)-.746)*92.)+G((abs(p.z)-.408)*123.));
   rgb+=soft*.18*G((bevel-.174)*70.)*front;
   float caustic=G((p.x+.46-.105*sin(travel*24.)+.105*p.y)*5.4);
   rgb+=vec3(1.,.624,.246)*(.19*caustic+.115*sun*G((p.y+.39)*2.8)+.067)*front*fill;
   rgb=mix(rgb,rgb/(.88+.33*rgb),sun*.47);
   rgb+=grain()*.011;
 }
 // A diffuse kick on backlit edges instead of clipping the channels.
 vec2 dist=(uv-star)*vec2(aspect,1.);
 float veil=exp(-length(dist)*6.7)*sun;
 rgb+=vec3(1.,.803,.517)*veil*(.058+.265*pow(1.-cosV,2.));
 rgb=shoulder(rgb);
 gl_FragColor=vec4(rgb,amount);
}`;

// Ballistic spray with drag and gravity, suspended rain and a reversed fall
// from the surface. Evaluate at shutter time to support inverse scrubbing.
const beadVertex = `
attribute vec4 seed;
uniform float travel,night,sun,aspect,opening,portrait;
uniform vec3 nozzleOrigin,jetAxis,sunDir;
uniform vec4 optical;
varying vec2 st;
varying float opacity,softness;
void main(){
 st=uv;
 float r=seed.w, z=fract(seed.x*41.315), kind=fract(seed.z*24.1);
 vec3 p;
 float radius=.012+.048*pow(r,5.);
 float fade=1.;
 float stretch=1.;
 if(kind<.32){
   float time=clamp((travel-.166-.044*z)*3.7,.0,.55);
   float len=(1.-exp(-6.*time))/6.;
   vec3 path=normalize(jetAxis+vec3(seed.x*.086,seed.y*.135,.0));
   p=nozzleOrigin+path*(len*(5.+5.*r))-vec3(0.,1.635*(time-len),0.);
   fade=smoothstep(.0,.045,time)*(1.-smoothstep(.26,.51,time));
   radius*=.225;
   stretch=1.+exp(-time*12.);
 }else if(kind<.73){
   // The street lights pass through a stationary curtain of rain.
   float tau=smoothstep(.216,.445,travel);
   float release=smoothstep(.52,.694,travel);
   float fall=1.78*tau+4.21*release;
   p=vec3(seed.x*(portrait>.5?.785:1.04)-.46,mod(2.+seed.y*2.-fall*(.6+.54*r)+14.,7.),-12.-(seed.z+6.)*3.06);
   fade=opening*(1.-smoothstep(.594,.71,travel))*smoothstep(.0,.56,p.y)*(1.-smoothstep(6.48,7.,p.y));
   float passing=smoothstep(.256,.31,travel)*(1.-smoothstep(.35,.439,travel));
   fade*=1.-.68*passing;
   stretch=1.+3.1*(1.-tau)+2.4*release;
 }else{
   float tau=clamp((travel-.608-.139*z)*2.64,.0,1.2);
   float lift=tau*(3.75+6.3*r)-2.94*tau*tau;
   p=vec3(seed.x*.91,.018+lift,-54.-(seed.z+6.)*2.84);
   p.x+=tau*(.78*sin(13.*z)+.18);
   float gather=smoothstep(.682,.917,travel)*smoothstep(.035,.414,tau);
   vec3 starWay=cameraPosition+sunDir*(6.+8.*z);
   starWay.xy+=.34*vec2(cos(seed.z*17.),sin(seed.z*17.));
   p=mix(p,starWay,gather*.952);
   fade=sun*smoothstep(.01,.12,tau)*(1.-smoothstep(.62,.95,tau))*(1.-.71*gather);
   stretch=1.+.74*exp(-7.*tau);
 }
 vec4 mv=viewMatrix*vec4(p,1.);
 float depth=-mv.z;
 float blur=min(.016,abs(1./max(.25,depth)-optical.x)*optical.y);
 float coc=blur*2.*max(.0,depth)/projectionMatrix[1][1];
 softness=smoothstep(.0,1.4,coc/max(.004,radius));
 opacity=fade*(1.-smoothstep(9.,21.,depth))*smoothstep(.25,.94,depth);
 float scale=sqrt(radius*radius+coc*coc);
 opacity*=mix(.46,.99,fract(seed.z*347.735))*mix(.93,.64,sun);
 opacity*=1.-.5*smoothstep(1.,3.,coc/max(radius,.002));
 stretch=mix(stretch,1.,softness*.78);
 mv.xy+=position.xy*vec2(1./sqrt(stretch),stretch)*scale*2.;
 gl_Position=projectionMatrix*mv;
 if(opacity<.001)gl_Position=vec4(2.,2.,2.,1.);
}`;
const beadFrag =
  light +
  `
varying float opacity,softness;
void main(){
 vec2 d=st*2.-1.;
 float r=length(d);
 if(r>1.)discard;
 float h=sqrt(max(.0,1.-r*r));
 vec3 n=vec3(d,h);
 float spec=pow(max(.0,dot(n,normalize(vec3(.43,.73,.47)))),28.);
 vec3 c=cityLight(frameUV()-d*.064);
 c=mix(vec3(.664,.347,.128),c,opening);
 c+=vec3(1.,.857,.623)*(1.036*spec+.242*pow(r,5.)+.508*G((r-.67)*8.)*smoothstep(.12,.92,-d.y-.31*d.x));
 float a=(1.-smoothstep(.841-softness*.342,1.,r))*(.87-softness*.512);
 vec3 bokeh=mix(vec3(1.,.694,.389),vec3(.885,.919,1.),sun);
 c=mix(c,bokeh*(.82+.071*G((r-.711)*9.)),softness);
 gl_FragColor=vec4(c+.085,opacity*amount*a);
}`;
const pearl =
  light +
  `
varying vec3 wp,N,localP;
uniform float beadFade;
void main(){
 vec3 n=normalize(N),v=normalize(cameraPosition-wp);
 float h=abs(dot(n,v));
 vec2 uv=frameUV();
 vec3 refraction=refract(-v,n,1./1.333);
 vec2 warp=(mat3(viewMatrix)*(refraction+v)).xy/vec2(aspect,1.);
 vec2 at=uv+warp*(.93+.28*h);
 // The reflected skyline is magnified into an upright image at entry.
 float magnify=smoothstep(.21,.264,travel);
 vec3 through=textureLod(plate,at,1.18*(1.-magnify)).rgb;
 // Use finite strip softboxes on the sphere. Infinite longitude strips
 // meet unnaturally at the poles in an extreme macro close-up.
 vec3 r=reflect(-v,n);
 vec3 local=mat3(viewMatrix)*r;
 float arc=local.x-.236*local.y+.08*local.z;
 float top=G((local.y-.832)*9.)*G((local.x-.25)*2.6);
 float left=G((arc+.721)*17.)*G((local.y-.16)*2.4);
 float fill=G((arc-.64)*7.)*G((local.y+.3)*2.);
 float gleam=G((local.y+.8+.24*local.x)*17.)*G((local.x+.36)*2.9);
 vec3 bounce=vec3(.081,.041,.028)+vec3(1.,.768,.52)*(top+.7*left+.32*fill+.66*gleam);
 bounce+=textureLod(plate,vec2(.5)+local.xy*.45,1.22).rgb*magnify*.64;
 vec3 c=mix(cyc(at),through,smoothstep(.172,.249,travel));
 // A short bright caustic opposite the key light, fading as we enter.
 float arcLight=G((h-.482-.108*n.x)*19.)*smoothstep(.31,.94,-n.y-.48*n.x);
 c+=vec3(1.,.639,.281)*arcLight*.52*(1.-magnify);
 float f=.021+.979*pow(1.-h,5.);
 c=mix(c,bounce,min(1.,f+.088));
 c+=vec3(1.,.841,.591)*(.42*G((h-.28)*34.)+.15*G((h-.18)*69.));
 c+=vec3(1.,.956,.891)*pow(max(.0,dot(n,normalize(vec3(.32,.77,.56)))),62.);
 float arrival=smoothstep(.234,.267,travel)*(1.-smoothstep(.279,.316,travel));
 c=mix(c,cityLight(uv),arrival*smoothstep(.06,.43,h));
 c+=vec3(.23,.141,.064)*G((h-.53)*4.3)*smoothstep(.26,.96,n.y+n.x*.37)*(1.-arrival);
 c=shoulder(c);
 gl_FragColor=vec4(c,amount*beadFade*(.916+.084*f));
}`;

export function perfumeSet(renderer, texture, mobile, grain, granite) {
  const scene = new T.Scene(),
    foreground = new T.Scene(),
    lens = new T.PerspectiveCamera(36, 1, 0.044, 180);
  const us = {
    optical: { value: new T.Vector4(0.17, 0.03, 1 / lens.near, 1 / lens.far) },
    gate: { value: 0.65 },
    filmHeight: { value: 1 },
    noiseTex: { value: grain },
    slateMap: { value: granite },
    dawn: { value: 0 },
    opening: { value: 0 },
    sunDir: { value: new T.Vector3(0.101, 0.137, -1).normalize() },
    slosh: { value: 0 },
    toBottle: { value: new T.Matrix3() },
    surfaceUp: { value: new T.Vector3(0, 1, 0) },
    beadFade: { value: 0 },
    nozzleOrigin: { value: new T.Vector3() },
    jetAxis: { value: new T.Vector3() },
    night: { value: 0 },
    sun: { value: 0 },
    travel: { value: 0 },

    amount: { value: 1 },
    center: { value: new T.Vector2() },
    star: { value: new T.Vector2() },

    portrait: { value: 0 },
    yOffset: { value: 0 },
    aspect: { value: 1 },
    resolution: { value: new T.Vector2() },
  };
  const boulevard = avenue(renderer, lens, us, texture, mobile);
  us.plate = { value: boulevard.image };
  us.sceneDepth = { value: boulevard.depth };
  const set = (f, vertexShader = gv, extra = {}) =>
    new T.ShaderMaterial({
      uniforms: { ...us, ...extra },
      defines: mobile ? { COARSE: 1 } : {},
      vertexShader,
      fragmentShader: f,
      transparent: true,
    });
  const add = (obj, parent = scene, ord = 1) => {
    obj.renderOrder = ord;
    parent.add(obj);
    return obj;
  };
  const screen = add(
    new T.Mesh(
      new T.PlaneGeometry(2, 2),
      set(
        backdrop,
        `varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,.999,1.);}`,
      ),
    ),
    scene,
    -5,
  );
  screen.frustumCulled = false;
  screen.material.depthTest = screen.material.depthWrite = false;
  const model = add(new T.Group(), scene, 0);
  const polish = (metal) => set(glass, gv, { metal: { value: metal } });
  const crystal = polish(0),
    bronze = polish(1),
    onyx = polish(2);
  const body = add(
    new T.Mesh(
      new RoundedBoxGeometry(1.58, 2, 0.86, mobile ? 4 : 7, 0.137),
      crystal,
    ),
    model,
  );
  const part = (r, h, y, mat = bronze, upper = r) => {
    const piece = add(
      new T.Mesh(new T.CylinderGeometry(upper, r, h, mobile ? 48 : 80), mat),
      model,
    );
    piece.position.y = y;
    return piece;
  };
  part(0.323, 0.047, 0.995, bronze, 0.294);
  part(0.265, 0.034, 1.031, onyx);
  part(0.24, 0.24, 1.155);
  part(0.243, 0.022, 1.05);
  part(0.24, 0.018, 1.265, bronze, 0.223);
  part(0.209, 0.038, 1.281, onyx);
  const nozzle = part(0.184, 0.268, 1.417);
  const cap = part(0.184, 0.012, 1.556, bronze, 0.173);
  const jet = part(0.055, 0.015, 1.44, onyx);
  jet.rotation.x = Math.PI / 2;
  jet.position.z = 0.18;
  const mouth = part(0.026, 0.018, 1.44, bronze);
  mouth.rotation.x = Math.PI / 2;
  mouth.position.z = 0.181;
  const hole = part(0.012, 0.022, 1.44, onyx);
  hole.rotation.x = Math.PI / 2;
  hole.position.z = 0.181;
  // A tiny studio stamp is printed on the prototype only.
  const ink = document.createElement("canvas");
  ink.width = 1024;
  ink.height = 552;
  const pen = ink.getContext("2d");
  pen.textAlign = "center";
  pen.fillStyle = "#080503";
  pen.font = "500 156px Times New Roman";
  pen.fillText("APRÈS", 512, 250);
  pen.font = "500 35px Arial";
  pen.fillText("L  A     P  L  U  I  E", 512, 326);
  pen.font = "500 23px Arial";
  pen.fillText("E A U    D E    P A R F U M", 512, 471);
  const decal = new T.CanvasTexture(ink);
  decal.anisotropy = 4;
  const label = add(
    new T.Mesh(
      new T.PlaneGeometry(1.55, 0.834),
      new T.MeshBasicMaterial({
        map: decal,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
      }),
    ),
    model,
    2,
  );
  label.position.set(0, -0.1, 0.431);
  const drop = add(
    new T.Mesh(
      new T.SphereGeometry(1, mobile ? 40 : 72, mobile ? 24 : 48),
      set(pearl),
    ),
    foreground,
    3,
  );
  const plane = new T.PlaneGeometry(1, 1);
  const dust = new T.InstancedBufferGeometry();
  dust.setIndex(plane.index);
  dust.setAttribute("position", plane.attributes.position);
  dust.setAttribute("uv", plane.attributes.uv);
  const n = mobile ? 1060 : 2280;
  const seeds = new Float32Array(n * 4);
  let val = 22;
  const rand = () => (val = (val * 16807) % 2147483647) / 2147483647;
  for (let j = 0; j < n; j++) {
    const i = j * 4;
    seeds[i] = (rand() - 0.5) * 12;
    seeds[i + 1] = (rand() - 0.5) * 7;
    seeds[i + 2] = rand() * 12 - 6;
    seeds[i + 3] = rand();
  }
  dust.setAttribute("seed", new T.InstancedBufferAttribute(seeds, 4));
  dust.instanceCount = n;
  const rain = add(new T.Mesh(dust, set(beadFrag, beadVertex)), foreground, 4);
  rain.frustumCulled = false;
  rain.material.depthWrite = false;
  rain.material.blending = T.NormalBlending;
  // One unbroken dolly. z always moves downstream. The carriage follows a
  // C1 Hermite rail while the product changes distance in front of it.
  // time | lens z | lens x | lens y | boom | pitch | yaw | x/y framing | roll | aim height | product yaw
  const timeline = [
    [-0.2, 7.4, -1.06, 3.66, 9.5, 0.131, 0.026, 0.69, 0.51, -0.092, 0.11, 0.97],
    [0, 2.61, -0.48, 3.06, 6.15, 0.166, 0.06, 0.705, 0.49, -0.034, 0.21, 0.452],
    [
      0.1, -0.67, 0.025, 2.64, 6.06, 0.113, 0.05, 0.68, 0.49, 0.006, 0.23,
      0.121,
    ],
    [
      0.186, -4.2, 0.34, 2.92, 3.63, 0.061, 0.01, 0.66, 0.47, 0.039, 0.918,
      -0.027,
    ],
    [
      0.242, -7.85, 0.5, 3.04, 1.73, 0.018, -0.03, 0.623, 0.49, 0.028, 1.315,
      -0.07,
    ],
    [
      0.275, -10.29, 0.647, 3.07, 1.31, 0.008, -0.052, 0.565, 0.51, 0.014,
      1.343, -0.073,
    ],
    [
      0.318, -13.51, 0.82, 2.96, 2.96, 0.032, -0.084, 0.546, 0.517, -0.023,
      1.012, -0.246,
    ],
    [
      0.405, -19.4, 1.21, 2.66, 6.64, 0.092, -0.159, 0.595, 0.506, -0.028, 0.33,
      -0.645,
    ],
    [
      0.474, -23.9, 0.88, 2.06, 7.03, 0.045, -0.142, 0.61, 0.49, 0.006, 0.302,
      -0.74,
    ],
    [
      0.552, -30.76, -0.36, 1.77, 6.43, 0.013, -0.062, 0.656, 0.491, 0.035,
      0.283, -0.601,
    ],
    [
      0.603, -36.5, -1.11, 1.98, 4.84, 0.051, 0.043, 0.69, 0.508, 0.012, 0.321,
      -0.122,
    ],
    [
      0.661, -44.38, -1.03, 2.45, 3.52, 0.137, 0.122, 0.697, 0.519, -0.047,
      0.354, 0.643,
    ],
    [
      0.701, -49.58, -0.53, 2.61, 4.32, 0.128, 0.152, 0.69, 0.49, -0.045, 0.357,
      1.032,
    ],
    [
      0.763, -56.32, 0.44, 2.14, 6.28, 0.052, 0.091, 0.674, 0.475, -0.012,
      0.295, 0.62,
    ],
    [
      0.865, -65.25, 0.726, 1.32, 6.96, -0.043, 0.014, 0.68, 0.473, 0.023, 0.22,
      -0.265,
    ],
    [
      1, -72.87, 0.245, 1.64, 6.76, -0.04, -0.042, 0.664, 0.489, 0.012, 0.223,
      -0.46,
    ],
  ];
  // Turn the bottle back to its engraved face before the last hero position.
  function sample(t, k) {
    let i = 0;
    while (i < timeline.length - 2 && t > timeline[i + 1][0]) i++;
    const a = timeline[Math.max(0, i - 1)],
      b = timeline[i],
      c = timeline[i + 1],
      d = timeline[Math.min(timeline.length - 1, i + 2)];
    const h = c[0] - b[0],
      x = (t - b[0]) / h;
    const left = (c[k] - a[k]) / (c[0] - a[0]),
      right = (d[k] - b[k]) / (d[0] - b[0]);
    return (
      mix(b[k], c[k], x * x * (3 - 2 * x)) +
      h * x * (1 - x) * ((1 - x) * left - x * right)
    );
  }
  const emitter = new T.Vector3(),
    axis = new T.Vector3(),
    sunAt = new T.Vector3(),
    up = new T.Vector3();
  const forward = new T.Vector3(),
    focalPoint = new T.Vector3();
  const distanceToPlane = (point) =>
    Math.max(0.28, focalPoint.subVectors(point, lens.position).dot(forward));
  const face = new T.Vector3();
  const negative = new T.WebGLRenderTarget(1, 1, {
    minFilter: T.LinearMipmapLinearFilter,
    generateMipmaps: true,
  });
  const circle = { value: 0 },
    negativeHeight = { value: 1 };
  const print = new T.Mesh(
    screen.geometry,
    set("uniform float aspect;" + macroPrint, screen.material.vertexShader, {
      negative: { value: negative.texture },
      circle,
      negativeHeight,
    }),
  );
  print.frustumCulled = false;
  print.material.depthTest =
    print.material.depthWrite =
    print.material.transparent =
      false;
  const viewport = new T.Vector4();
  function exposeNegative(width, height) {
    const scale = Math.min(
      1,
      Math.sqrt((mobile ? 265000 : 844000) / (width * height)),
    );
    negative.setSize(
      Math.max(1, Math.round(width * scale)),
      Math.max(1, Math.round(height * scale)),
    );
    negativeHeight.value = negative.height;
    const target = renderer.getRenderTarget(),
      offset = us.yOffset.value;
    renderer.getViewport(viewport);
    try {
      renderer.setRenderTarget(negative);
      renderer.clearDepth();
      us.resolution.value.set(negative.width, negative.height);
      us.yOffset.value = 0;
      renderer.render(scene, lens);
    } finally {
      renderer.setRenderTarget(target);
      if (!target) renderer.setViewport(viewport);
      us.resolution.value.set(width, height);
      us.yOffset.value = offset;
    }
    renderer.render(print, lens);
  }
  let sceneSeen = false;
  // Prime the actual framebuffer formats while the gallery is idle. Merely
  // compiling programs misses the first-use texture transfers on WebKit.
  let warmed = false;
  const idle = (fn) =>
    window.requestIdleCallback
      ? window.requestIdleCallback(fn, { timeout: 540 })
      : setTimeout(fn, 94);
  idle(() => {
    if (renderer.getContext().isContextLost() || document.hidden || sceneSeen)
      return;
    const dims = renderer.domElement;
    const deadline = performance.now() + 1000;
    const prepare = () => {
      if (sceneSeen || renderer.getContext().isContextLost() || document.hidden)
        return;
      // Wait for actual maps: drawing with a placeholder wouldn't warm the
      // final samplers. The user can always scroll before this idle task.
      if (!boulevard.ready() && performance.now() < deadline) {
        setTimeout(() => idle(prepare), 64);
        return;
      }
      // Match the canvas pipeline here. A single-sample probe leaves the
      // driver to specialise the multisample composite on the first spray.
      const gl = renderer.getContext();
      const probe = new T.WebGLRenderTarget(12, 12, {
          samples: gl.getParameter(gl.SAMPLES),
        }),
        prev = renderer.getRenderTarget();
      const pos = lens.position.clone(),
        rot = lens.quaternion.clone(),
        actor = model.position.clone(),
        water = drop.position.clone(),
        prevT = us.travel.value,
        prevOpen = us.opening.value,
        prevFocus = circle.value,
        prevFade = us.beadFade.value,
        dropWas = drop.visible,
        rainWas = rain.visible;
      try {
        lens.position.set(0, 2, -21);
        lens.quaternion.identity();
        lens.updateMatrixWorld();
        // Both the subject and droplet must be in front of the probe camera,
        // otherwise frustum culling skips their first real draw.
        model.position.set(0, 1.62, -25);
        model.updateMatrixWorld();
        drop.position.set(0, 2, -23);
        drop.visible = rain.visible = true;
        us.travel.value = 0.44;
        us.beadFade.value = 1;
        us.opening.value = 1;
        circle.value = 0.009;
        boulevard.draw(0.445, dims.width, dims.height, model.matrixWorld);
        renderer.setRenderTarget(probe);
        exposeNegative(dims.width, dims.height);
        renderer.render(foreground, lens);
        warmed = true;
      } finally {
        renderer.setRenderTarget(prev);
        probe.dispose();
        lens.position.copy(pos);
        lens.quaternion.copy(rot);
        lens.updateMatrixWorld();
        model.position.copy(actor);
        model.updateMatrixWorld();
        drop.position.copy(water);
        drop.visible = dropWas;
        rain.visible = rainWas;
        us.opening.value = prevOpen;
        us.travel.value = prevT;
        us.beadFade.value = prevFade;
        circle.value = prevFocus;
      }
    };
    Promise.all([
      renderer.compileAsync(scene, lens),
      renderer.compileAsync(foreground, lens),
      renderer.compileAsync(print, lens),
      boulevard.warm(),
    ])
      .then(() => idle(prepare))
      .catch(() => {});
  });
  function draw(q, p, w, h, alpha, topPx = 0) {
    const px = renderer.domElement.width,
      py = renderer.domElement.height;
    const ratio = w / h,
      phone = ratio < 1;
    // Entry and exit slopes are matched to the lengths of both scroll tracks.
    const t =
      q < 1
        ? -0.2 * (1 - q) * (0.33 / 0.2 - (0.33 / 0.2 - 1) * (1 - q))
        : p < 0.87
          ? p
          : 0.87 + (p - 0.87) * (1 - (p - 0.87) / 0.26);
    const zoom = sm(0.182, 0.27, t) * (1 - sm(0.278, 0.357, t));
    const opening = sm(0.242, 0.266, t);
    const dawn = sm(0.41, 0.745, t),
      sun = sm(0.59, 0.742, t);
    const city = opening * (1 - sun);
    const vista = sm(0.544, 0.659, t) * (1 - sm(0.691, 0.82, t));
    const boom =
      sample(t, 4) *
      (1 +
        0.072 * sm(0.34, 0.425, t) * (1 - sm(0.49, 0.59, t)) +
        (phone ? 1.14 : 0.78) * sm(0.54, 0.65, t) * (1 - sm(0.68, 0.76, t))) *
      (phone ? mix(Math.max(1.464, 0.745 / ratio), 1.16, zoom) : 1);
    const bank = sm(0.277, 0.405, t) * (1 - sm(0.492, 0.632, t));
    // Rise from the wet paving to the inhabited floors, then track the
    // cornice down to the display window. The path keeps moving down -Z.
    const look = sm(0.253, 0.321, t) * (1 - sm(0.354, 0.464, t));
    // Lead the window with the camera. Hold the store for a beat while
    // tilting down from the cornice, then turn towards the arch.
    const shop = sm(0.315, 0.37, t) * (1 - sm(0.377, 0.445, t));
    const yaw =
        sample(t, 6) -
        (phone ? 0.313 : 0.093) * bank -
        (phone ? 0.595 : 0.47) * look -
        (phone ? 0.035 : 0.076) * shop -
        (phone ? 0.26 : 0.092) * vista,
      pitch =
        sample(t, 5) +
        (phone ? 0.039 : 0.062) * sun -
        (phone ? 0.289 : 0.229) * look +
        (phone ? 0.234 : 0.147) * shop -
        (phone ? 0.1 : 0.035) * bank -
        (phone ? 0.146 : 0.065) * vista;
    const fX = phone
      ? 0.5 + 0.061 * city + 0.057 * vista - 0.065 * shop
      : sample(t, 7);
    const crest = sm(0.55, 0.655, t) * (1 - sm(0.685, 0.77, t));
    const fY = phone
      ? 0.68 +
        0.009 * city -
        0.039 * crest -
        0.163 * look -
        0.064 * vista -
        0.065 * shop
      : sample(t, 8) - 0.014 * crest;
    us.sunDir.value
      .set(phone ? 0.077 : -0.125, phone ? 0.107 : 0.136, -1)
      .normalize();
    const height =
      sample(t, 3) + (phone ? 0.51 : 0) + sun * (phone ? 0.72 : 0.46);
    lens.position.set(
      sample(t, 2) - 0.41 * shop,
      height - 0.33 * shop,
      sample(t, 1),
    );
    lens.rotation.order = "YXZ";
    lens.rotation.set(-pitch, -yaw, sample(t, 9), "YXZ");
    lens.aspect = ratio;
    const macro = sm(0.17, 0.223, t) * (1 - sm(0.228, 0.266, t));
    lens.fov =
      36 +
      4.3 * zoom -
      0.34 * macro +
      (phone ? 15.3 : 8.3) * look +
      (phone ? 3.6 : 1.65) * bank +
      (phone ? 12 : 4.74) * vista;
    us.gate.value = 2 * Math.tan((lens.fov * Math.PI) / 360);
    lens.setViewOffset(w, h, (0.5 - fX) * w, (fY - 0.5) * h, w, h);
    lens.updateMatrixWorld();
    lens.getWorldDirection(forward);
    us.yOffset.value = topPx;
    us.travel.value = t;
    us.aspect.value = ratio;
    us.portrait.value = phone ? 1 : 0;
    us.dawn.value = dawn;
    us.night.value = city;
    us.sun.value = sun;
    us.opening.value = opening;
    us.amount.value = alpha;
    us.center.value.set(fX, fY);
    us.resolution.value.set(px, py);
    sunAt
      .copy(lens.position)
      .addScaledVector(us.sunDir.value, 85)
      .project(lens);
    us.star.value.set(sunAt.x * 0.5 + 0.5, sunAt.y * 0.5 + 0.5);
    model.position.copy(lens.position).addScaledVector(forward, boom);
    // While the bead fills the viewport, the camera passes the actuator.
    // The product comes back through the bottom right of the frame.
    // A longer, lighter lift for portrait, where the actuator has to travel
    // farther across the frame. The lower part is hidden below the film gate.
    const rise = sm(0.346, 0.45, t);
    const lift = (phone ? 0.97 : 0.916) * (1 - rise);
    const reveal = sm(0.242, 0.266, t) * lift;
    model.position.y -= sample(t, 10) + reveal * boom;
    model.position.x += 0.235 * reveal * boom;

    model.rotation.order = "YXZ";
    model.rotation.y = sample(t, 11) - yaw;
    model.rotation.z =
      -0.044 + 0.115 * city - 0.136 * sun + 0.06 * sm(0.78, 0.94, t);
    model.rotation.x = -0.016 + 0.092 * sun;
    const press = 0.061 * sm(0.14, 0.199, t) * (1 - sm(0.237, 0.337, t));
    nozzle.position.y = 1.417 - press;
    cap.position.y = 1.556 - press;
    jet.position.y = mouth.position.y = hole.position.y = 1.44 - press;
    model.updateMatrixWorld();
    label.material.opacity = alpha * 0.99;
    us.toBottle.value.setFromMatrix4(model.matrixWorld).transpose();
    const kick =
      sm(0.145, 0.219, t) * Math.exp(-Math.max(0, t - 0.211) * 7) +
      0.47 * sm(0.485, 0.68, t);
    us.slosh.value = kick;
    up.set(
      0.035 * kick * Math.sin(t * 49),
      1,
      0.061 * kick * Math.sin(t * 41 + 1.34),
    ).normalize();
    us.surfaceUp.value.copy(up).applyMatrix3(us.toBottle.value);
    emitter.set(0, 1.44 - press, 0.191).applyMatrix4(model.matrixWorld);
    emitter.x -= 0.235 * reveal * boom;
    emitter.y += reveal * boom;
    axis.set(0, 0.111, 1).normalize().transformDirection(model.matrixWorld);
    us.nozzleOrigin.value.copy(emitter);
    us.jetAxis.value.copy(axis);
    const life = Math.max(0, (t - 0.154) * 2.18);
    const flight = (1 - Math.exp(-5.2 * life)) / 5.2;
    const spawn = sm(0.153, 0.193, t);
    drop.position.copy(emitter).addScaledVector(axis, flight * 5.16);
    drop.position.y -= (9.81 * (life - flight)) / 5.2;
    const oscillation =
      0.158 * Math.exp(-life * 3.7) * Math.sin(life * 51 - 1.37);
    // Lens-scale magnification masks the last centimetres before the pass.
    const bead = (0.006 + 0.104 * spawn) * (1 + 2.22 * sm(0.213, 0.264, t));
    drop.scale.set(
      bead * (1 - oscillation * 0.5),
      bead * (1 + oscillation),
      bead * (1 - oscillation * 0.5),
    );
    // Follow actual moving subject distances. Pull through the droplet to
    // the street, then return to the type on the front face. At the arch
    // open the focus slightly so the shore emerges before the bottle turns.
    face.copy(label.position).applyMatrix4(model.matrixWorld);
    const labelPower = 1 / distanceToPlane(face);
    const nozzlePower = 1 / distanceToPlane(emitter);
    const pearlPower =
      1 / Math.max(0.32, distanceToPlane(drop.position) - 0.36 * bead);
    const street = sm(0.222, 0.266, t) * (1 - sm(0.38, 0.435, t));
    const shore = sm(0.552, 0.637, t) * (1 - sm(0.666, 0.766, t));
    let power = mix(
      labelPower,
      nozzlePower,
      sm(0.089, 0.164, t) * (1 - sm(0.243, 0.281, t)),
    );
    power = mix(
      power,
      pearlPower,
      sm(0.162, 0.208, t) * (1 - sm(0.24, 0.264, t)),
    );
    power = mix(power, 1 / (14.8 - 4.2 * look - 1.93 * shop), street);
    power = mix(power, 1 / 25, 0.72 * shore);
    us.optical.value.x = power;
    us.optical.value.y =
      (0.029 + 0.012 * city - 0.004 * sun) *
      (phone ? 1.24 : 1) *
      (1 - 0.36 * look);
    circle.value =
      macro * Math.min(0.015, Math.abs(pearlPower - nozzlePower) * 0.041);
    us.beadFade.value = spawn * (1 - sm(0.258, 0.277, t));
    drop.visible = t > 0.153 && t < 0.277;
    rain.visible = t > 0.163;
    // Avoid shading the whole bottle when it is below the frame.
    model.visible = t < 0.269 || t >= 0.355;
    // The half-resolution mirror and the environment are rendered once per
    // scroll frame. The glass and spray reuse that very same render target.
    if (t > 0.153) {
      boulevard.draw(t, px, py, model.matrixWorld);
      us.filmHeight.value = boulevard.height();
      sceneSeen = true;
    }
    const auto = renderer.autoClear;
    try {
      renderer.autoClear = false;
      renderer.clearDepth();
      if (circle.value > 0 && alpha >= 0.999) exposeNegative(px, py);
      else renderer.render(scene, lens);
      if (rain.visible || drop.visible) renderer.render(foreground, lens);
    } finally {
      renderer.autoClear = auto;
    }
  }
  return {
    draw,
    stats: () => ({
      warmed,
      rise: sm(0.346, 0.45, us.travel.value),
      p: us.travel.value,
      focus: 1 / us.optical.value.x,
      macro: circle.value,
      iris: us.optical.value.y,
      x: lens.position.x,
      y: lens.position.y,
      z: lens.position.z,
      aim: forward.toArray(),
      fov: lens.fov,
      city: us.night.value,
      sun: us.sun.value,
      bottle: model.position.toArray(),
      droplet: drop.visible ? drop.position.toArray() : null,
      landscape: sceneSeen ? boulevard.stats() : null,
    }),
  };
}
