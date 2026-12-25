import * as T from "three";

// Expose only the scenery through this lens. The screens, the slate and
// the lettering are photographed on a separate, native-resolution pass.
export function createOptics(
  renderer,
  stage,
  landscape,
  camera,
  shared,
  mobile,
) {
  const buffer = new T.WebGLRenderTarget(1, 1, {
    depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
    generateMipmaps: false,
    stencilBuffer: false,
    samples: 0,
  });
  const sun = new T.Vector3(),
    waterRay = new T.Vector3();
  const settings = {
    plate: { value: buffer.texture },
    zMap: { value: buffer.depthTexture },
    ranges: { value: new T.Vector2(camera.near, camera.far) },
    focus: { value: 10 },
    height: { value: 1 },
    stop: { value: 1 },
    aspect: { value: 1 },
    key: { value: sun },
    rayY: { value: waterRay },
    warm: shared.warmth,
    noiseMap: shared.grain,
    time: shared.time,
  };
  const glass = new T.ShaderMaterial({
    uniforms: settings,
    depthTest: false,
    depthWrite: false,
    defines: { TAPS: mobile ? 6 : 12 },
    vertexShader: `varying vec2 coord;
     void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `
     varying vec2 coord;
     uniform sampler2D plate,zMap,noiseMap;
     uniform float time;
     uniform vec3 key,rayY;
     uniform vec2 ranges;
     uniform float focus,stop,height,aspect,warm;
     void main(){
       float z=texture2D(zMap,coord).r;
       float invZ=mix(1./ranges.x,1./ranges.y,z);
       vec2 uv=coord-.5;
       // A sky sphere has no depth. For its lake pixels intersect the
       // actual water plane with this ray (including roll and camera lift).
       float water=-dot(rayY,vec3(uv,1.))/height;
       if(z>=.999999) invZ=max(.012,water);
       // Break up the inverted shoreline in screen space. Sky reflections
       // already have waves. The banks meet those waves at a zero offset.
       vec2 sampleAt=coord;
       float reach=water-invZ;
       if(z<.999999 && reach>0.){
         vec2 wind=vec2(uv.x*aspect*.68,water*4.7-time*.036);
         float wave=texture2D(noiseMap,wind).g-.5;
         float swell=texture2D(noiseMap,wind*vec2(.43,3.1)+time*.073).g-.5;
         sampleAt+=vec2(.014*wave/aspect,.022*swell+.018*wave)*smoothstep(.0,.056,reach);
       }
       float coc=focus*invZ-1.;
       // Keep the distant silhouette legible, let the closest reeds
       // cross a softer plane. Uses the existing depth texture and taps.
       float radius=min(2.44,abs(coc))*stop*mix(.79,1.01,smoothstep(.15,.51,invZ));
       vec2 stride=vec2(1./aspect,1.)*radius;
       vec3 sum=texture2D(plate,sampleAt).rgb;
       float weight=1.;
       // Fixed golden-angle disc. Bright highlights keep their energy
       // through the aperture without frame-varying sampling noise.
       vec2 v=vec2(.983,.182);
       for(int i=0;i<TAPS;i++){
         float r=sqrt((float(i)+.47)/float(TAPS));
         vec3 t=texture2D(plate,sampleAt+v*r*stride).rgb;
         float w=1.+2.8*smoothstep(.52,.96,t.r);
         sum+=t*w;weight+=w;
         v=mat2(-.73737,.67549,-.67549,-.73737)*v;
       }
       vec3 c=sum/weight;
       vec2 d=(coord-key.xy)*vec2(aspect,1.);
       float x=d.x-.55*d.y;
       float depth=1.-smoothstep(.026,.134,invZ);
       float h=dot(d,d);
       float luma=dot(c,vec3(.24,.66,.10));
       vec3 tint=mix(vec3(.62,.79,1.),vec3(1.,.672,.348),warm);
       // Low winter sun: a veil in the valley, and a narrow anamorphic
       // scatter that stays attached to the projected light while banking.
       float halo=exp(-h*16.)*(.012+.076*depth)+.104*exp(-h*183.);
       float ray=exp(-46.*x*x)*smoothstep(.0,.20,-d.y)*(1.-smoothstep(.18,.65,-d.y));
       float spread=x/(.343+max(.0,-d.y)*.85);
       float shafts=.63+.27*sin(29.*spread)+.17*sin(67.*spread+.85)+.09*sin(132.*spread);
       float flare=.082*exp(-31000.*d.y*d.y-7.*d.x*d.x);
       c=(c-.205)*1.086+.205;
       c+=vec3(.003,.013,.027)*(1.-smoothstep(.02,.38,luma));
       c+=tint*(halo+flare+ray*shafts*depth*.127);
       c*=1.-.26*smoothstep(.115,.52,dot(uv,uv));
       float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
       gl_FragColor=vec4(c+(grain-.5)*.007,1.);
     }`,
  });
  const print = new T.Mesh(new T.PlaneGeometry(2, 2), glass);
  print.renderOrder = -100;
  print.frustumCulled = false;
  stage.add(print);
  renderer.info.autoReset = false;
  const full = shared.viewport.value;
  function size(w, h) {
    const s = Math.min(
      mobile ? 0.78 : 0.88,
      Math.sqrt((mobile ? 400000 : 1500000) / (w * h)),
    );
    buffer.setSize(
      Math.max(1, Math.round(w * s)),
      Math.max(1, Math.round(h * s)),
    );
  }
  function expose(useLens, focus, strength) {
    renderer.info.reset();
    print.visible = useLens;
    if (useLens) {
      const width = full.x,
        height = full.y;
      const e = camera.matrixWorld.elements,
        span = 2 / camera.projectionMatrix.elements[5];
      sun
        .copy(shared.beacon.value)
        .project(camera)
        .multiplyScalar(0.5)
        .addScalar(0.5);
      waterRay.set(e[1] * span * camera.aspect, e[5] * span, -e[9]);
      settings.aspect.value = camera.aspect;
      settings.focus.value = focus;
      settings.height.value = Math.max(
        0.2,
        camera.position.y - shared.waterY.value,
      );
      settings.stop.value = strength * (mobile ? 0.0025 : 0.0033);
      full.set(buffer.width, buffer.height);
      renderer.setRenderTarget(buffer);
      renderer.render(landscape, camera);
      renderer.setRenderTarget(null);
      full.set(width, height);
      renderer.render(stage, camera);
    } else {
      // The macro shot hides the switch. No post-processing in the brief.
      renderer.render(landscape, camera);
      renderer.autoClear = false;
      renderer.clearDepth();
      renderer.render(stage, camera);
      renderer.autoClear = true;
    }
  }
  return { size, expose, buffer };
}
