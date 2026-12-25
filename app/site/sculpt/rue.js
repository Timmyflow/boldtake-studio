// The near side of the street, the interior display and the glazed front
// are in different planes. One opaque mesh and one thin specular layer serve
// both the travelling camera and the virtual camera below the wet pavement.
export const masonry = `
varying vec3 data,N;
uniform sampler2D rooms, stores, signage, campaign;
const vec3 gas=vec3(1.,.612,.327);
// Local coordinates follow the actual steel uprights on both sides.
float bayOf(float z){return fract((z+18.55)/7.1)-.5;}
float screenBand(float d,float halfWidth){
 return 1.-smoothstep(halfWidth,halfWidth+max(.0017,fwidth(d)),abs(d));
}
float nearestLamp(vec3 p){
 return mod(p.z+16.2-step(0.,p.x)*2.85+3.06,6.12)-3.06;
}
void main(){
 float k=data.x,seed=data.y;
 vec3 p=wp, n=normalize(N), v=normalize(eye()-wp);
 float x=abs(p.x), h=p.y, z=p.z;
 vec2 uv=vec2(abs(n.x)>.55?z:p.x,h);
 float dz=nearestLamp(p);
 vec3 light=vec3(x-4.194,h-3.62,dz);
 float level=hash2(vec2(floor((z+16.2-step(0.,p.x)*2.85+3.06)/6.12),sign(p.x)));
 float multiplier=.63+.46*level;
 float falloff=multiplier/(1.+dot(light,light));
 vec3 cold=vec3(.165,.209,.282)*(.29+.63*max(.0,n.y)+.33*abs(n.x));
 float rim=pow(1.-sat(abs(dot(n,v))),3.);
 float grain=texture2D(noiseTex,uv*.25).r-.5;
 float bevel=bell((fract(uv.y*3.)-.05)*16.);
 float stone=texture2D(slateMap,uv*.34).z;
 float bayZ=bayOf(z)*7.1;
 float column=abs(abs(bayZ)-3.368);
 float sconce=1./(1.+dot(vec3(column,h-2.45,x-5.97),vec3(column,h-2.45,x-5.97))*3.14);
 vec3 c;
 if(k<.5){
   // Damp, rusticated limestone with a shallow reveal between courses.
   bool vault=p.z< -44.95 && x<5.8;
   vec2 slab=uv;
   if(vault && h>3.2){
     vec2 a=vec2(p.x,h-3.23);
     float r=length(a);
     if(r<5.32)slab=vec2(atan(a.y,a.x)*7.16,r*1.5);
   }
   vec2 tile=slab/vec2(1.15,.472);
   tile.x+=floor(tile.y)*.5;
   float rand=hash2(floor(tile));
   vec2 g=abs(fract(tile)-.5);
   float width=max(.007,fwidth(tile.y)*.56);
   float seam=smoothstep(.47-width,.47+width,max(g.x,g.y))*.418;
   float ridge=bell((g.y-.43)*27.);
   float rain=noise2(uv*vec2(1.06,.045));
   float face=.57+.22*rain+.24*rand+.075*grain+.25*(stone-.5)-seam+ridge*.08;
   vec3 tone=mix(vec3(.68,.735,.79),vec3(1.,.926,.81),seed);
   c=tone*face*(cold+gas*2.15*falloff);
   // Warm grazing light at the base of each pier and cool sky fill
   // on the stone ledges above the awning.
   float ledge=max(0.,n.y);
   c+=gas*(sconce*.733+.184*falloff)*(.57+.44*face);
   c+=vec3(.149,.167,.204)*smoothstep(3.8,7.,h)*(.23+.4*ledge+.2*stone);
   c*=.76+.24*smoothstep(-.19,.0,n.y);
   if(p.z< -44.8 && x<6.5){
     float r=length(vec2(p.x,max(0.,h-3.23)));
     float ray=bell((r-4.73)*2.)*.36+.152;
     c*=.91+.12*noise2(p.xy*.69)+.19*grain;
     c+=gas*(.089+.14*stone)*bell((h-8.53)*3.49);
     c+=vec3(.083,.119,.163)*(.27+.83*stone)*smoothstep(4.6,9.,h);
     c+=gas*face*ray*(.25+.75*bell((h-3.)*.47));
     c+=vec3(.248,.176,.103)*bell((r-4.48)*14.);
     if(abs(n.x)>.57 && z< -45.31){
       c*=.65+.163*grain;
       c+=face*vec3(.291,.347,.393)*(1.-smoothstep(-47.65,-46.,z))*(.51+.42*dawn);
       c+=gas*face*(.112+.38*bell((h-3.08)*2.63));
     }
   }
   c*=.57+.43*smoothstep(.0,.64,h);
 }else if(k<1.5){
   vec3 a=texture2D(rooms,data.yz).rgb;
   // Windows are individually exposed. Reflections travel on the glass
   // while the cloth, carved stone and shutters remain locked to the bay.
   vec2 bay=vec2((z+18.55)*3./7.1,(h-4.066)/2.85);
   vec2 unit=fract(bay);
   float room=hash2(floor(bay)+sign(p.x)*3.41);
   float edge=abs(unit.x-.5);
   float panes=(1.-smoothstep(.221,.245,edge))*smoothstep(.115,.15,unit.y)*(1.-smoothstep(.81,.854,unit.y));
   float floorLight=bell((h-4.18)*1.04);
   float sky=.41*smoothstep(4.1,9.,h)*(.55+.45*abs(v.z));
   float wallKey=.98+sky+.29*noise2(vec2(p.z*.08,h*.046))+.29*floorLight;
   vec3 tint=mix(vec3(.81,.824,.871),vec3(.965,.887,.751),hash2(vec2(floor(bay.x/3.),sign(p.x))));
   vec3 wall=vec3(.756,.814,.97)*tint*wallKey+gas*(4.33*falloff+.48*floorLight);
   float lit=smoothstep(.023,.28,a.r-a.b);
   // Only the recessed room image shifts in the reveal. Woodwork,
   // lintel and shutters are locked to the stone in world space.
   vec2 through= -v.zy/max(.46,abs(v.x))*vec2(.128,.102);
   vec2 view=unit+through*(.57+.49*room);
   float blind=.18+.65*fract(room*7.311);
   float glow=smoothstep(.432,.625,room)*smoothstep(.105,.24,unit.y)*panes;
   float fold=abs(view.x-.5+.05*sin(view.y*3.29+room*12.));
   float veil=smoothstep(.055,.16,fold+room*.092);
   float flutes=.74+.24*sin(view.x*121.+.42*sin(6.*view.y));
   float frame=(1.-screenBand(edge,.010))*(1.-screenBand(unit.y-.66,.012));
   float blindShadow=1.-.84*smoothstep(blind,blind+.035,view.y)*step(.83,room);
   float shade=bell((view.x-.36-.24*room)*12.)*bell((view.y-.428)*19.);
   vec3 warm=mix(vec3(.864,.487,.235),vec3(1.,.846,.665),fract(4.83*room));
   vec3 interior=warm*(.137+.469*veil*flutes+.75*shade)*glow*frame*blindShadow;
   float ledgeAO=smoothstep(.005,.081,min(unit.y,1.-unit.y));
   float runoff=noise2(uv*vec2(.97,.073));
   float patina=.987+.079*grain-.178*smoothstep(.51,.755,runoff);
   float edgeAO=.69+.31*ledgeAO;
   float pillar=abs(fract(bay.x)-.5);
   float pool=bell((pillar-.4)*6.)*bell((unit.y-.22)*2.09);
   float rake=(.34+.74*hash2(vec2(floor((z+18.55)/7.1),sign(p.x))))*pool;
   vec3 stucco=wall*patina+gas*(.62*rake*floorLight+.37*sconce);
   c=a*mix(stucco,vec3(1.52,1.35,1.065),lit)*edgeAO;
   c+=interior*(.39+.655*a.r);
   float skyBand=smoothstep(-.1,.34,v.y);
   c+=vec3(.115,.174,.249)*panes*(.32+.63*skyBand)*(.15+.85*rim);
   c+=vec3(.039,.04,.059)*rim;
 }else if(k<2.5){
   vec2 t=data.yz;
   vec3 a=texture2D(stores,t).rgb;
   float l=dot(a,vec3(.255,.635,.11));
   vec3 grade= t.y<.5 && t.x>.5 ? vec3(.8,.999,1.13) : (t.y>.5&&t.x>.5 ?vec3(.73,.813,.94):vec3(1.,.98,.945));
   // Downlights are recessed behind the transom. A wider pool of light
   // reaches the counter, diffusing as the distance to the fixture grows.
   float depth=max(0.,3.14-h);
   float beam=abs(mod(bayZ+1.035,2.07)-1.035);
   float cone=bell(beam/(.219+.29*depth));
   float pool=cone*(.99-.197*depth)*smoothstep(.015,.43,depth);
   float ao=smoothstep(.05,.47,3.24-abs(bayZ))*smoothstep(.38,.68,h);
   float cove=bell((h-3.12)*3.1)*.41;
   float shade=.927-.111*bell((h-2.688)*14.);
   c=a*grade*(.785+.36*l)*mix(.71,1.,ao)*shade;
   c+=vec3(1.,.748,.492)*(.097+.89*a)*(.65*pool+.49*cove+.18);
   c+=vec3(.028,.014,.007);
 }else if(k<3.5){
   // Stained joinery in bottle green, aubergine, or charcoal.
   vec3 tone=mix(vec3(.033,.073,.071),vec3(.127,.049,.034),seed);
   vec3 l=normalize(vec3(4.187*sign(p.x)-p.x,3.62-h,-dz));
   float spec=pow(sat(abs(dot(reflect(-v,n),l))),17.);
   c=tone*(.42+.226*grain+.3*stone+.95*max(0.,n.y));
   c+=cold*rim*.47+gas*(.15+spec*1.45)*falloff;
   c+=gas*.054*bell((h-3.61)*6.);
   c+=vec3(.11,.071,.046)*sconce + vec3(.039,.043,.064)*rim;
   c+=vec3(1.,.723,.399)*.11*bell((h-3.156)*15.);
   c*=.83+.17*smoothstep(.15,.53,h);
 }else if(k<4.5){
   float spec=pow(sat(abs(dot(normalize(light),reflect(v,n)))),15.);
   float gleam=.11+.8*rim+.81*spec+.36*bell(dz*2.1)+.19*bevel;
   c=vec3(.034,.026,.024)+vec3(.874,.593,.297)*gleam*(.17+seed*.64+falloff*.9);
   c*=.91+.21*grain;
 }else if(k<5.5){
   c=mix(vec3(.958,.418,.155),vec3(1.36,1.113,.877),seed);
 }else if(k<6.5){
   vec2 at=data.yz;
   float text=texture2D(signage,at).r;
   vec2 delta=vec2(.00152,.00204);
   float bevel=texture2D(signage,at+delta).r-texture2D(signage,at-delta).r;
   float sheen=bell((v.z-.41)*5.);
   vec3 brass=vec3(.902,.682,.409)*(.81+.17*sin(bayZ*2.6)+.35*sheen)+vec3(.35,.315,.266)*bevel;
   vec3 lacquer=vec3(.029,.036,.041)+gas*(.14*falloff+.05*bell((h-3.32)*7.));
   c=mix(lacquer,brass+.22*gas,text);
 }else if(k<7.5){
   vec2 g=fract(uv/vec2(1.03,1.89));
   float win=step(.68,hash2(floor(uv/vec2(1.03,1.89))));
   c=vec3(.032,.049,.082)+vec3(.83,.51,.23)*win*step(.28,g.x)*step(.43,g.y)*.88;
 }else if(k<8.5){
   float stripe=smoothstep(.47,.51,fract(z*2.41));
   vec3 thread=mix(vec3(.242,.051,.042),vec3(.033,.067,.065),seed);
   c=thread*(.48+.47*abs(n.y)+.15*grain+.41*stone);
   if(seed<.26)c=mix(c,vec3(.591,.439,.315),stripe*.77);
   c+=gas*(falloff*.21+.1*bell((h-2.95)*32.));
   c*=.864+.136*cos(z*15.135);
   c+=vec3(.36,.246,.112)*(.119+.28*bell((h-2.64)*13.));
 }else if(k<9.5){
   c=texture2D(campaign,data.yz).rgb*1.23+vec3(.041,.027,.015);
 }else if(k<10.5){
   float d=length(light.xz);
   float bulb=bell(d*6.)*bell((h-3.63)*6.2);
   float flame=bell((h-3.59)*5.);
   c=vec3(.525,.234,.064)+vec3(1.25,.824,.523)*(.21+flame*.78+bulb+.14*grain);
   c*=vec3(.98,.85+.26*level,.72+.38*level)*multiplier;
   c+=vec3(.18,.128,.08)*rim;
   c*=.779+.221*bell((h-3.58)*7.)+.085*grain;
 }else if(k<11.5){
   vec2 q=wp.zx;
   vec2 stones=q*vec2(1.68,1.53);
   float edge=smoothstep(.467,.499,max(abs(fract(stones.x)-.5),abs(fract(stones.y)-.5)));
   c=vec3(.092,.104,.113)*(.71+grain*.23+.6*stone-.37*edge);
   c+=gas*(.68*falloff+.24*bell((x-5.72)*1.6))*(.69+grain*.41+stone*.4);
   float dampness=noise2(q*.318);
   float sill=bell((x-5.91)*1.33);
   float door=bell((abs(fract(z/7.1+.111)-.5)-.322)*9.);
   c+=gas*(bell(dz*1.81)*.13+(.072+.37*sill)*(.49+.89*dampness)*(.42+.74*door));
   float post=length(vec2(x-4.79,dz));
   c*=.41+.59*smoothstep(.06,.41,post);
   c*=1.-.29*bell(dz*8.)*smoothstep(4.8,5.7,x);
   float spill=bell((x-6.)*.936)*(.69+.31*cos(bayZ*2.91));
   c+=vec3(.287,.206,.119)*spill*smoothstep(.06,.92,column)*(.74+.33*stone);
   float shadow=abs(abs(fract((bayZ+3.55)*.466)-.5)-.489);
   c*=1.-.36*bell(shadow*26.)*sill;
   // Occlusion under the tables and chairs, not an unshadowed pavement.
   float cafe=(1.-smoothstep(2.57,3.46,abs(z+29.2)))*step(p.x,0.);
   c*=1.-.518*cafe*bell((x-5.53)*1.86)*(.69+.31*cos((z+29.2)*3.41));
 }else if(k>14.5){
   float u=fract((h-4.066)/2.85);
   float slat=fract(u*46.);
   float frame=screenBand(u-.501,.016)+screenBand(abs(u-.501)-.336,.016);
   float contrast=1.-smoothstep(.21,.82,fwidth(u)*46.);
   float louvre=.61+.31*contrast*smoothstep(.23,.78,slat)+frame*.39;
   c=(vec3(.042,.063,.113)*(.81+seed*.87)+gas*falloff*.69)*louvre;
   c+=vec3(.045,.069,.101)*rim;
 }else if(k>13.5){
   // Oxidised forged iron, with a rubbed top rail.
   float glint=bell((fract((h-4.066)/2.85)-.345)*93.);
   c=vec3(.018,.025,.039)+vec3(.052,.067,.098)*rim;
   c+=gas*(.041+.45*falloff)*(.35+.58*glint+.18*grain);
   c+=vec3(.152,.179,.216)*max(.0,n.y)*(.286+.51*glint);
 }else if(k>12.5){
   vec3 leaf=mix(vec3(.012,.048,.019),vec3(.167,.235,.094),seed);
   c=leaf*(.41+.84*max(.0,n.y)+grain*.46)+gas*falloff*(.23+.29*rim);
   c+=vec3(.19,.192,.14)*rim*seed;
 }else{
   vec3 metal=vec3(.029,.036,.039)+cold*.36*max(.0,n.y);
   c=metal*(.71+grain*.34+stone*.43)+gas*falloff*(.385*rim+.066);
 }
 gl_FragColor=vec4(mist(wp,c),1.);
}`;

export const glazing = `
varying vec3 data,N;
uniform sampler2D stores, rooms;
void main(){
 vec3 p=wp;
 vec3 v=normalize(p-eye());
 float f=pow(max(0.,1.-abs(v.x)),3.);
 // The pane is separate from the display. Reproject the opposite side
 // and both rows of lights, so reflections travel over the merchandise.
 vec2 slope=v.zy/max(.09,abs(v.x));
 vec2 uv=p.zy;
 vec2 noise=texture2D(noiseTex,uv*vec2(.26,.081)).rg-.5;
 vec2 warped=uv+noise*vec2(.004,.018);
 float trickle=noise2(uv*vec2(3.87,.19)+.061*noise.y);
 float streak=bell((trickle-.604)*38.)*smoothstep(.445,.74,noise2(uv*.51));
 vec2 hit=warped+slope*12.55;
 float left=step(0.,p.x);
 vec2 here=warped+slope*(abs(p.x)-4.17);
 vec2 there=warped+slope*(abs(p.x)+4.17);
 float z=mod(here.x+16.2-left*2.85+3.06,6.12)-3.06;
 float farZ=mod(there.x+13.35+left*2.85+3.06,6.12)-3.06;
 float glint=bell(z*4.5)*bell((here.y-3.62)*5.2);
 float flare=bell(farZ*3.94)*bell((there.y-3.62)*3.31);
 float mist=bell(z*1.56)*bell((here.y-3.62)*1.79);
 vec2 q=(hit-vec2(-18.55,.356))/vec2(7.1,2.84);
 vec2 t=fract(q);
 vec2 tile=step(vec2(.5),vec2(hash2(vec2(floor(q.x),1.)),hash2(vec2(floor(q.x),3.))));
 vec3 refl=texture2D(stores,(tile+.025+t*.95)*.5).rgb;
 float join=1.-smoothstep(.441,.49,abs(fract(hit.x*.57)-.5));
 vec3 windows=texture2D(rooms,fract(vec2(q.x,(hit.y-4.)/8.55))).rgb;
 vec3 sky=mix(windows,vec3(.318,.444,.584),smoothstep(10.,14.,hit.y));
 vec3 road=mix(vec3(.032,.044,.073),refl*join,smoothstep(-2.,.58,hit.y));
 vec3 c=mix(road,sky,smoothstep(3.16,4.31,hit.y))+.054;
 float edge=min(data.y,1.-data.y);
 float bevel=(1.-smoothstep(.001,.004,edge))*.21;
 c+=vec3(.55,.653,.715)*(bevel+.46*streak);
 c+=vec3(1.,.692,.382)*(.78*glint+.576*flare+.22*mist);
 float alpha=(.17+.57*f+.59*glint+.32*flare+.14*mist+.18*streak)*exp(-.024*length(p-eye()));
 gl_FragColor=vec4(c,min(alpha,.84));
}`;

export function buildStreet(wall, glass, random, lamp, mobile) {
  const { box, quad } = wall;
  const signs = [];
  // Front planes keep their optical scale even at grazing angles.
  const print = (mesh, s, x, z, y, w, h, k, u0, v0, u1, v1) => {
    const a = mesh.point(s * x, y - h / 2, z - (s * w) / 2, k, u0, v0);
    mesh.point(s * x, y - h / 2, z + (s * w) / 2, k, u1, v0);
    mesh.point(s * x, y + h / 2, z + (s * w) / 2, k, u1, v1);
    mesh.point(s * x, y + h / 2, z - (s * w) / 2, k, u0, v1);
    mesh.idx.push(a, a + 1, a + 2, a, a + 2, a + 3);
  };
  function turned(s, x, y, z, facets, rings) {
    const radial = (i, r, t) => [
      s * x + r * Math.cos((i * 2 * Math.PI) / facets),
      y + t,
      z + r * Math.sin((i * 2 * Math.PI) / facets),
    ];
    for (let j = 1; j < rings.length; j++) {
      const [l, r] = rings[j - 1],
        [u, d, k, b] = rings[j];
      for (let i = 0; i < facets; i++)
        quad(
          radial(i, r, l),
          radial(i + 1, r, l),
          radial(i + 1, d, u),
          radial(i, d, u),
          k,
          b,
        );
    }
  }
  for (const s of [-1, 1]) {
    const slab = (x, y, z, w, h, d, k, v = 0) =>
      box(s * x, y, z, w, h, d, k, v);
    slab(5.98, 0.079, -29.1, 3.11, 0.158, 35.98, 11);
    slab(4.49, 0.117, -29.1, 0.251, 0.12, 36, 11);
    for (let j = 0; j < 5; j++) {
      const z = -15 - j * 7.1,
        levels = 3 + Math.floor(random() * 4),
        h = 4.3 + levels * 2.85,
        v = random();
      const front = 6.52 + 0.436 * v + (s > 0 ? 0.18 : 0);
      const style = (s > 0 ? [2, 3, 0, 1, 2] : [3, 1, 2, 0, 3])[j];
      const perfume = style === 0;
      const theatre = style === 2;
      const pos = (d, y, off, w, H, l, k, t) =>
        slab(front + d, y, z + off, w, H, l, k, t);
      // Render the walls behind the backlit display, leaving the full depth of the shop open.
      pos(2.68, h * 0.5, 0, 5.34, h, 7.12, 0, v);
      pos(2.66, h + 0.093, 0, 5.75, 0.218, 7.21, 12);
      pos(2.45, h + 0.87, 0, 4.28, 1.54, 6.98, 12);
      pos(-0.25, 4.05, 0, 0.665, 0.235, 7.1, 0, v);
      pos(-0.37, 3.87, 0, 0.544, 0.11, 7.1, 3, v);
      pos(-0.21, 3.48, 0, 0.45, 0.73, 7.06, 3, v);
      const width = 6.43;
      const panel = (mesh, dist, dy, off, w, H, k, ...uv) =>
        print(mesh, s, front + dist, z + off, dy, w, H, k, ...uv);
      const ox = (style % 2) * 0.5,
        oy = style > 1 ? 0 : 0.5;
      const label = style === 0 ? 0 : style === 2 ? 1 : style === 3 ? 2 : 3;
      panel(
        wall,
        -0.461,
        3.5,
        0,
        4.38,
        0.47,
        6,
        0.01,
        1 - (label + 0.972) / 4,
        0.99,
        1 - (label + 0.024) / 4,
      );
      if (s < 0)
        signs.push({
          x: s * (front - 0.461),
          y: 3.5,
          z,
          width: 4.38,
          height: 0.47,
          label,
        });
      const ad = perfume && s === -1;
      if (ad)
        panel(wall, -0.18, 1.84, 0, width, 2.78, 9, 0.007, 0.02, 0.993, 0.98);
      else
        panel(
          wall,
          -0.045,
          1.805,
          0,
          width + 0.14,
          2.789,
          2,
          ox + 0.009,
          oy + 0.009,
          ox + 0.491,
          oy + 0.491,
        );
      // Cove at the rear, plinth, polished thresholds and merchandise in front.
      pos(-0.28, 0.312, 0, 0.587, 0.364, width, 3, v);
      pos(-0.34, 0.49, 0, 0.622, 0.03, width, 4, 0.82);
      pos(-0.335, 3.17, 0, 0.585, 0.091, width, 3, v);
      pos(-0.43, 3.108, 0, 0.042, 0.02, width * 0.974, 5, 0.69);
      // A narrow lip, a second brass bead and three recessed fixtures
      // above the rail cast a highlight without a row of point lights.
      if (s < 0 && (j === 1 || j === 2)) {
        for (const d of [-2.07, 0, 2.07]) {
          pos(-0.357, 3.087, d, 0.167, 0.088, 0.21, 12);
          pos(-0.369, 3.035, d, 0.14, 0.023, 0.159, 5, 0.6);
          lamp(s * (front - 0.446), 3.016, z + d, 0.656);
        }
        pos(-0.508, 3.882, 0, 0.075, 0.026, 6.45, 4, 0.407);
        pos(-0.486, 3.184, 0, 0.074, 0.022, 6.463, 4, 0.584);
        pos(-0.576, 0.452, 0, 0.083, 0.022, 6.414, 4, 0.568);
        pos(-0.665, 0.218, 0, 0.248, 0.126, 6.524, 0, 0.557);
      }
      if (!ad) {
        for (let a = 0; a < 3; a++) {
          const l = (a - 1) * 1.99;
          if (style === 1) continue;
          const level = style === 0 ? 0.999 + 0.125 * a : theatre ? 0.87 : 0.74;
          pos(
            -0.29,
            (level + 0.467) / 2,
            l,
            0.326,
            level - 0.467,
            1.09,
            3,
            style === 2 ? 0.9 : 0.09,
          );
          pos(-0.289, level, l, 0.338, 0.044, 1.137, 4, 0.84);
          if (style === 0 || theatre)
            for (let b = -1; b <= 1; b++) {
              const f = l + 0.207 * b,
                hi = 0.144 + 0.093 * ((b + a + 1) % 3);
              pos(-0.29, level + hi * 0.5, f, 0.101, hi, 0.146, 4, 0.86);
              pos(-0.29, level + hi + 0.037, f, 0.066, 0.074, 0.067, 12);
              pos(-0.359, level + hi * 0.58, f, 0.014, 0.058, 0.093, 5, 0.4);
            }
        }
      }
      if (style === 1) {
        // A suspended rail follows the hangers in the interior plate.
        pos(-0.143, 2.603, 0, 0.039, 0.032, 4.197, 4, 0.756);
        for (const edge of [-1, 1]) {
          pos(-0.143, 2.85, edge * 1.96, 0.024, 0.493, 0.024, 4, 0.58);
          pos(-0.321, 1.587, edge * 2.126, 0.46, 2.17, 0.046, 3, 0.47);
          for (let i = 0; i < 3; i++) {
            const y = 0.524 + i * 0.676;
            pos(-0.274, y, edge * 2.658, 0.452, 0.04, 0.996, 3, 0.32);
            pos(-0.52, y, edge * 2.658, 0.036, 0.018, 0.989, 4, 0.62);
          }
        }
      }
      panel(glass, -0.548, 1.811, 0, width, 2.652, 0, 0, 0, 1, 1);
      const bars = ad ? 2 : theatre ? 5 : 3;
      for (let a = 0; a <= bars; a++) {
        const dz = (a / bars - 0.5) * width;
        pos(-0.574, 1.808, dz, 0.093, 2.72, 0.056, 3, v);
        pos(-0.63, 1.808, dz, 0.027, 2.72, 0.013, 4, 0.65);
      }
      if (!ad) {
        pos(-0.602, 2.747, 0, 0.063, 0.058, width, 3, v);
        pos(-0.637, 2.734, 0, 0.014, 0.012, width, 4, 0.65);
        const right = (s === 1 ? 1 : -1) * width * (0.5 - 0.94 / bars);
        pos(-0.69, 1.43, right, 0.04, 0.61, 0.035, 4, 0.89);
        for (const y of [1.173, 1.687])
          pos(-0.621, y, right, 0.146, 0.045, 0.04, 4, 0.78);
      }
      for (const edge of [-1, 1]) {
        pos(-0.303, 1.99, edge * 3.368, 0.746, 3.97, 0.303, 0, v);
        pos(-0.524, 0.449, edge * 3.368, 0.405, 0.65, 0.354, 3, v);
        pos(-0.654, 3.04, edge * 3.368, 0.185, 0.101, 0.37, 4, 0.56);
        pos(-0.733, 2.45, edge * 3.368, 0.158, 0.74, 0.19, 12);
        pos(-0.824, 2.45, edge * 3.368, 0.088, 0.524, 0.129, 5, 0.49);
        if (!mobile || s < 0)
          for (const y of [2.21, 2.691])
            pos(-0.85, y, edge * 3.368, 0.089, 0.029, 0.172, 4, 0.413);
        lamp(s * (front - 0.937), 2.45, z + edge * 3.368, 1.66);
      }
      if (theatre || style === 3) {
        const depth = theatre ? (s < 0 && j === 2 ? 0.988 : 1.76) : 1.316;
        const a = front - 0.496,
          b = front - depth,
          Y = 2.842;
        quad(
          [s * a, 3.236, z - 3.265],
          [s * a, 3.236, z + 3.265],
          [s * b, Y, z + 3.265],
          [s * b, Y, z - 3.265],
          8,
          theatre ? 0.12 : 0.96,
        );
        pos(-depth, Y - 0.106, 0, 0.057, 0.216, 6.54, 8, theatre ? 0.12 : 0.96);
        pos(-depth, Y - 0.218, 0, 0.041, 0.017, 6.55, 4, 0.69);
        for (let l = -2; l <= 2; l++) {
          pos(-depth + 0.162, 2.815, l * 1.353, 0.053, 0.062, 0.061, 5, 0.77);
          lamp(s * (b + 0.13), 2.757, z + l * 1.353, 0.664);
        }
      }
      if (theatre) {
        // The café is closed for rain. Tables sit under the awning.
        for (let m = -1; m <= 1; m++) {
          const q = z + m * 1.84;
          turned(s, front - 1.175, 0.15, q, 8, [
            [0, 0.213],
            [0.068, 0.18, 12],
            [0.109, 0.036, 4, 0.85],
            [0.706, 0.028, 12],
            [0.72, 0.361, 3, 0.92],
            [0.759, 0.36, 4, 0.63],
            [0.761, 0, 0, 0.84],
          ]);
          for (const side of [-1, 1]) {
            const x = front - 1.26,
              dz = q + side * 0.482;
            slab(x, 0.574, dz, 0.37, 0.049, 0.38, 3, 0.98);
            slab(x, 0.899, dz + side * 0.156, 0.369, 0.172, 0.038, 3, 0.88);
            for (const step of [-1, 1]) {
              slab(
                x + 0.158 * step,
                0.582,
                dz + side * 0.164,
                0.034,
                0.856,
                0.026,
                12,
              );
              slab(
                x + 0.158 * step,
                0.372,
                dz - side * 0.164,
                0.034,
                0.421,
                0.026,
                12,
              );
            }
          }
        }
      }
      // A few full-width bel étage balconies alternate with French doors.
      // Finish the exposed flank of the riser and catch light on its bead.
      const grand = (s < 0 && (j === 1 || j === 3)) || (s > 0 && j === 2);
      if (grand) {
        pos(-0.458, 4.02, 0, 1, 0.166, 7.04, 0, 0.69);
        pos(-0.883, 4.119, 0, 0.213, 0.054, 7.13, 0, 0.84);
        for (let b = -3; b <= 3; b++) {
          pos(-0.54, 3.885, b * 1.075, 0.71, 0.124, 0.141, 0, 0.8);
          pos(-0.5, 3.78, b * 1.075, 0.32, 0.18, 0.098, 4, 0.65);
        }
      }
      if (s < 0 && j < 4) {
        // Profile of the string course. Only the two near-facing surfaces
        // are modelled. No hidden cuboids per metre of moulding.
        const moulding = (base, d, y, D, Y, k) => {
          const step = (u, h, side) => [
            s * (front - u),
            base + h,
            z + side * 3.545,
          ];
          quad(
            step(d, y, -1),
            step(d, y, 1),
            step(D, Y, 1),
            step(D, Y, -1),
            k,
            0.55,
          );
        };
        for (let n = 1; n < Math.min(4, levels); n++) {
          const top = 4.066 + n * 2.85;
          moulding(top, 0.095, -0.142, 0.313, -0.058, 0);
          moulding(top, 0.313, -0.058, 0.311, 0.022, 0);
          moulding(top, 0.311, 0.022, 0.492, 0.061, 4);
          moulding(top, 0.492, 0.061, 0.49, 0.123, 0);
          moulding(top, 0.49, 0.123, 0.003, 0.14, 0);
        }
      }
      // Rainwater downpipe and brass collars at each party wall.
      const pipe = 3.394 * s;
      pos(-0.314, 8.02, pipe, 0.136, 7.93, 0.119, 12);
      for (let i = 0; i < 4; i++)
        pos(-0.32, 4.31 + i * 1.96, pipe, 0.166, 0.062, 0.16, 4, 0.37);
      for (let n = 0; n < levels; n++) {
        const base = 4.066 + n * 2.85,
          row = (j + n + (s > 0 ? 1 : 0)) % 3;
        const vals = [
          [0.681, 0.996],
          [0.362, 0.675],
          [0.006, 0.356],
        ][row];
        const [a, b] = vals;
        // Three independent reveals put the shutter and balcony faces forward.
        for (let col = 0; col < 3; col++) {
          const start = ((col - 1) * 7.1) / 3;
          const seed = random(); // preserve the valley seed on the far side of the arch
          const tile = (col + (n > 0 && seed < 0.59 ? 1 : 0)) % 3;
          const l = (tile + 0.009) / 3,
            r = (tile + 0.991) / 3;
          panel(
            wall,
            -0.048,
            base + 1.425,
            start,
            7.1 / 3 + 0.001,
            2.85,
            1,
            l,
            a,
            r,
            b,
          );
          // Upper bays outside the phone lens retain the baked reveal.
          // Keep the full geometry by the left-hand camera pass.
          if (n < 2 && !(mobile && n === 1 && (s > 0 || j > 2))) {
            for (const m of [-1, 1]) {
              pos(
                -0.124,
                base + 1.659,
                start + m * 0.973,
                0.159,
                2.255,
                0.1,
                0,
                v,
              );
              pos(
                -0.207,
                base + 2.67,
                start + m * 0.973,
                0.211,
                0.14,
                0.168,
                0,
                0.748,
              );
            }
            if (s < 0 && j < 3 && n < 2) {
              // A slightly splayed pair of shutter leaves catches the sky
              // along the outer hinge, revealing the depth on the rake.
              for (const m of [-1, 1]) {
                const outer = 0.154 + 0.182 * seed + 0.061 * m;
                const at = (x, y, u) => [
                  s * (front - x),
                  base + y,
                  z + start + m * u,
                ];
                quad(
                  at(0.065, 0.45, 0.596),
                  at(outer, 0.45, 0.868),
                  at(outer, 2.43, 0.868),
                  at(0.065, 2.43, 0.596),
                  15,
                  seed,
                );
                quad(
                  at(outer, 0.45, 0.868),
                  at(outer - 0.036, 0.45, 0.869),
                  at(outer - 0.036, 2.43, 0.869),
                  at(outer, 2.43, 0.868),
                  12,
                  0.32,
                );
              }
            }
            const long = grand && n === 0;
            const width = long ? 7.1 / 3 : row === 1 && n === 0 ? 2.335 : 1.396;
            const depth = long ? 0.939 : 0.346 + 0.126 * seed;
            const rail = -depth;
            if (!long)
              pos(
                -depth * 0.5,
                base + 0.128,
                start,
                depth + 0.094,
                0.105,
                width + 0.096,
                0,
                v,
              );
            pos(rail, base + 0.984, start, 0.052, 0.042, width, 14);
            pos(rail, base + 0.235, start, 0.036, 0.031, width, 14);
            for (const m of [-1, 1]) {
              const side = start + m * width * 0.489;
              pos(rail, base + 0.595, side, 0.045, 0.82, 0.038, 14);
              if (!long || (col === 0 && m < 0) || (col === 2 && m > 0))
                pos(rail * 0.5, base + 0.984, side, depth, 0.04, 0.031, 14);
            }
            // Decorative iron loops share the façade draw; thin bars are
            // ribbons, with no invisible back faces inside the masonry.
            const ornate = s < 0 && (j === 1 || j === 2) && n === 0;
            const bars = ornate ? 13 : mobile ? 5 : 8;
            const bar = (u, v, r, w, size) => {
              const x = s * (front + rail),
                o = z + start;
              quad(
                [x, base + v, o + u - size],
                [x, base + v, o + u + size],
                [x, base + w, o + r + size],
                [x, base + w, o + r - size],
                14,
                0.41,
              );
            };
            for (let i = 1; i < bars; i++) {
              const u = width * (i / bars - 0.5);
              bar(u, 0.229, u, 0.97, 0.0098);
              if (ornate) {
                const mid = u + (width * 0.5) / bars;
                for (let k = 0; k < 8; k++) {
                  const a = (k * Math.PI) / 4,
                    b = a + Math.PI / 4;
                  const u0 = mid + 0.084 * Math.sin(a),
                    u1 = mid + 0.084 * Math.sin(b);
                  const y0 = 0.625 + 0.274 * Math.cos(a),
                    y1 = 0.625 + 0.274 * Math.cos(b);
                  const dz = 0.008 * Math.sin((b + a) * 0.5),
                    dy = 0.012 * Math.cos((b + a) * 0.5);
                  const at = (delta, y) => [
                    s * (front + rail - 0.01),
                    base + y,
                    z + start + delta,
                  ];
                  quad(
                    at(u0 - dz, y0 - dy),
                    at(u0 + dz, y0 + dy),
                    at(u1 + dz, y1 + dy),
                    at(u1 - dz, y1 - dy),
                    14,
                    0.6,
                  );
                }
              }
            }
            if ((seed > 0.42 && n === 0) || (long && col === 0)) {
              const center = start + (col === 1 ? -0.457 : 0.27);
              pos(
                rail - 0.047,
                base + 0.689,
                center,
                0.175,
                0.168,
                0.72,
                3,
                0.372,
              );
              pos(
                rail - 0.06,
                base + 0.761,
                center,
                0.196,
                0.027,
                0.735,
                4,
                0.56,
              );
              for (let k = 0; k < (mobile ? 26 : 53); k++) {
                const axis = 2.4 * k + col;
                const a = center + 0.31 * Math.sin(axis * 1.6);
                const high = base + 0.765 + 0.081 * Math.cos(axis * 4.41);
                const leaf = (x, y, d) => [
                  s * (front + rail - 0.042 + x),
                  high + y,
                  z + a + d,
                ];
                const drop = Math.sin(k * 2.74) * 0.155 + 0.016;
                const spread = 0.068 * Math.sin(axis * 2.86);
                quad(
                  leaf(0, -0.038, -0.029),
                  leaf(0.05, 0.023, 0.03),
                  leaf(-0.157 + spread, drop + 0.049, 0.04 + spread),
                  leaf(-0.212 + spread, drop, -0.026 + spread),
                  13,
                  0.52 + 0.49 * Math.cos(axis),
                );
              }
            }
          }
        }
        pos(-0.2, base + 0.018, 0, 0.438, 0.117, 7.1, 0, v);
        if (!n) pos(-0.42, base + 0.076, 0, 0.05, 0.041, 7.08, 4, 0.46);
      }
      for (let k = 0; k < 2; k++) {
        const high = 14 + random() * 29;
        slab(
          17 + random() * 9,
          high * 0.5,
          z - 4 * random(),
          6.9,
          high,
          5.1,
          7,
        );
      }
    }
    for (let i = 0; i < 6; i++) {
      const z = -16.2 - i * 6.12 + (s > 0 ? 2.85 : 0);
      // Tapered enamel post with bronze catches and a six-sided glass housing.
      turned(s, 4.79, 0, z, mobile ? 6 : 9, [
        [0.14, 0.147],
        [0.255, 0.147, 12],
        [0.31, 0.103, 4, 0.41],
        [0.65, 0.097, 12],
        [0.702, 0.078, 4, 0.42],
        [0.79, 0.056, 12],
        [3.82, 0.041, 12],
        [3.86, 0.083, 4, 0.54],
        [3.93, 0.08, 12],
        [4.037, 0.003, 12],
      ]);
      slab(4.481, 3.905, z, 0.703, 0.048, 0.052, 12);
      for (let j = 0; j < 5; j++) {
        const a = j * 0.314,
          b = a + 0.315;
        quad(
          [s * (4.35 + 0.44 * Math.cos(a)), 3.45 + 0.451 * Math.sin(a), z],
          [s * (4.35 + 0.44 * Math.cos(b)), 3.45 + 0.451 * Math.sin(b), z],
          [s * (4.35 + 0.404 * Math.cos(b)), 3.45 + 0.415 * Math.sin(b), z],
          [s * (4.35 + 0.404 * Math.cos(a)), 3.45 + 0.415 * Math.sin(a), z],
          12,
        );
      }
      turned(s, 4.17, 3.62, z, 6, [
        [-0.394, 0.007],
        [-0.282, 0.068, 4, 0.72],
        [-0.241, 0.138, 12],
        [-0.193, 0.126, 4, 0.49],
        [0.146, 0.188, 10],
        [0.157, 0.237, 4, 0.63],
        [0.207, 0.238, 12],
        [0.303, 0.052, 12],
        [0.322, 0.019, 4, 0.86],
      ]);
      for (let j = 0; j < 6; j++) {
        const a = (j * Math.PI) / 3;
        const edge = (r, dy, offset) => [
          s * 4.17 + r * Math.cos(a) + offset * Math.sin(a),
          3.62 + dy,
          z + r * Math.sin(a) - offset * Math.cos(a),
        ];
        quad(
          edge(0.131, -0.2, -0.012),
          edge(0.131, -0.2, 0.012),
          edge(0.194, 0.15, 0.012),
          edge(0.194, 0.15, -0.012),
          12,
        );
      }
      lamp(
        s * 4.17,
        3.607,
        z + 0.135,
        2.39 + 0.96 * Math.abs(Math.sin(i * 9.27 + 1.23 * s)),
      );
      // Clipped topiary on alternating sides. Radial leaf sprays share the building mesh.
      if ((i + (s > 0 ? 1 : 0)) % 2 === 0) {
        const x = 4.935,
          q = z - 1.68;
        turned(s, x, 0.16, q, 7, [
          [0, 0.162],
          [0.071, 0.173, 12],
          [0.517, 0.218, 3, 0.056],
          [0.552, 0.239, 4, 0.43],
          [0.562, 0, 12],
        ]);
        slab(x, 0.862, q, 0.045, 0.61, 0.043, 12);
        for (let l = 0; l < (mobile ? 37 : 73); l++) {
          const angle = 2.39 * l + 0.04 * i;
          const y = Math.sin(l * 14.517),
            r = Math.sqrt(1 - y * y) * (0.266 + 0.052 * Math.sin(l * 3.21));
          const unit = (m, h, a) => [
            s * x + m * Math.sin(angle + a),
            1.208 + h + 0.336 * y,
            q + m * Math.cos(angle + a),
          ];
          quad(
            unit(r * 0.43, -0.051, -0.46),
            unit(r + 0.094, -0.035, -0.167),
            unit(r + 0.051, 0.139, 0.271),
            unit(r * 0.42, 0.084, 0.49),
            13,
            0.5 + 0.485 * Math.sin(l * 8.48),
          );
        }
      }
    }
  }
  return signs;
}
