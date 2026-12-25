// Work in reciprocal metres: the circle of confusion is proportional to
// the difference in dioptres. Radii are fractions of the image height.
// A fixed pattern in lens space avoids temporal noise on slow scrolls.
const iris = `
vec3 gatherLens(sampler2D source, vec2 uv, float radius, float h){
 #ifdef COARSE
 const int taps=6;
 #else
 const int taps=12;
 #endif
 float lod=max(0.,log2(max(1.,h*radius*1.25/sqrt(float(taps)))));
 vec2 axis=vec2(.935/aspect,1.)*radius;
 vec2 p=vec2(.924,.383);
 const mat2 turn=mat2(-.737369,.67549,-.67549,-.737369);
 vec4 energy=vec4(0.);
 for(int i=0;i<taps;i++){
   vec2 offset=axis*p*sqrt((float(i)+.5)/float(taps));
   vec3 rgb=textureLod(source,uv+offset,lod).rgb;
   // The plate is display-referred. Average in approximate linear light
   // and let bright practicals carry a little extra energy into the disc.
   float weight=1.+1.35*smoothstep(.64,.99,max(rgb.g,rgb.r));
   energy+=weight*vec4(rgb*rgb,1.);
   p=turn*p;
 }
 return sqrt(energy.rgb/energy.a);
}`;

export const atmosphere =
  iris +
  `
uniform sampler2D sceneDepth,noiseTex;
uniform vec4 optical;
uniform float filmHeight,gate;
float distancePower(vec2 s){
 return mix(optical.z,optical.w,texture2D(sceneDepth,s).r);
}
// Anchor vapour to the ground, with two independent scales of turbulence.
// The integration stops at the actual street, arch, mountains or lake.
float vapour(vec3 p){
 vec2 coord=p.xz*vec2(.016,.009)+p.y*vec2(.012,.035);
 float n=texture2D(noiseTex,coord+travel*vec2(.036,.004)).g;
 #ifndef COARSE
 n+=.42*(texture2D(noiseTex,coord*3.18+travel*vec2(.018,.05)).g-.5);
 #endif
 float ground=mix(1.3,.57,dawn)+1.43*(n-.5);
 float height=max(0.,p.y-ground);
 return exp(-height*mix(.72,.93,dawn))*smoothstep(.06,.81,n);
}
vec3 expose(vec2 uv){
 vec2 film=(uv-center)*vec2(aspect,1.);
 vec3 ray=vec3(film*gate,-1.)*mat3(viewMatrix);
 float dioptre=distancePower(uv);
 float range=1./dioptre;
 float coc=min(.0095,abs(dioptre-optical.x)*optical.y);
 // A small diffusion floor also filters hard subpixel metal highlights.
 float streetDetail=smoothstep(.266,.321,travel)*(1.-smoothstep(.395,.45,travel));
 coc=sqrt(coc*coc+mix(.00000071,.000000285,streetDetail));
 // Keep the entrance to the avenue readable at the wide focus mark.
 vec3 w=gatherLens(plate,uv,coc,filmHeight);
 vec3 dir=normalize(ray);
 float path=min(47.,range*length(ray));
 float fog=vapour(cameraPosition+dir*(path*.33))*.44+
           vapour(cameraPosition+dir*(path*.81))*.56;
 float scatter=1.-exp(-fog*path*mix(.028,.045,dawn));
 float alignLight=max(.0,dot(dir,sunDir));
 float facing=pow(alignLight,26.);
 vec3 air=mix(vec3(.406,.422,.49),vec3(.758,.804,.864),dawn);
 air+=mix(vec3(.205,.091,.029),vec3(.29,.084,-.044),dawn)*facing;
 w=mix(w,air,scatter);
 // Broad off-axis diffusion from the sun. Sample its projected position
 // so the flare dies behind the bridge and the ridgeline.
 vec2 delta=(uv-star)*vec2(aspect,1.);
 float l=length(delta);
 float hot=dot(w,vec3(.23,.61,.16));
 vec3 emitter=textureLod(plate,star,3.8).rgb;
 float key=smoothstep(.49,.944,dot(emitter,vec3(.28,.61,.11)));
 float flare=sun*key;
 // The shadows of the ridge radiate from the sun and dissipate in the
 // low cloud. Use a soft light source so a single twig cannot flash.
 float extent=max(.032,-delta.y);
 float slope=(delta.x+.42*delta.y)/(.106+extent);
 float band=texture2D(noiseTex,vec2(slope*.32,.51)).g;
 float shaft=G(slope*1.35)*smoothstep(.02,.21,extent);
 w+=vec3(1.,.806,.59)*shaft*flare*path*.0052*(.22+band);
 w*=1.-.073*night*smoothstep(.17,.54,length(film));
 vec3 amber=vec3(1.,.71,.421);
 w+=amber*flare*(.18*exp(-l*6.5)+.092*G(l*15.)+.045*exp(-abs(delta.x)*4.8-abs(delta.y)*90.));
 // Light leaking from hot practicals is carried by the already filtered
 // mip chain. The film still keeps black level between adjacent windows.
 vec3 diffusion=textureLod(plate,uv,3.85).rgb;
 vec3 local=textureLod(plate,uv,1.7).rgb;
 vec3 haze=max(vec3(.0),diffusion-.286);
 w+=night*(vec3(.106,.067,.032)*smoothstep(.52,.99,hot)+
    haze*haze*vec3(.358,.214,.19)+.076*streetDetail*clamp(w-local,-.22,.26));
 // Negative fill on the shadow side, with a soft shoulder in the light.
 w=(w-.211)*1.097+.211;
 w+=vec3(.009,.014,.024)*(1.-smoothstep(.02,.36,hot));
 return shoulder(w);
}`;

// The only additional colour target is active during the macro handoff.
// The droplet and suspended spray are drawn *after* the defocused bottle.
export const macroPrint =
  iris +
  `
uniform sampler2D negative;
uniform float circle,negativeHeight;
varying vec2 st;
void main(){
 vec3 value=gatherLens(negative,st,circle,negativeHeight);
 // Preserve the same fine grain as the clear frames across the pull.
 float grain=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.005837))))-.5;
 value+=grain*.011*smoothstep(.0,.003,circle);
 gl_FragColor=vec4(value,1.);
}`;
