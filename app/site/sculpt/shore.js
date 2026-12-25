// Geometry shares the waterline and the depth compression of the main banks.
// Upland trees grow on the actual vertices. The shore is a lower second tier,
// with smaller rocks and grass passing closer to the camera than the cliffs.
import * as T from "three";
import outcrop from "./outcrop.js";
export function shoreline({
  world,
  bank,
  coords,
  indices,
  mobile,
  mat,
  texture,
  mesh,
}) {
  let seed = 44831;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const roots = [],
    profiles = [];
  function plant(x, y, z, h, grass = false, inset = 0) {
    const type = grass
      ? 4 + Math.floor(random() * 2)
      : Math.floor(random() * 4);
    const w =
      (grass ? 1.09 : type === 2 ? 0.49 : 0.62) *
      (0.77 + 0.47 * random()) *
      h *
      (random() < 0.5 ? -1 : 1);
    const bend = random() - 0.5;
    for (const flip of [1, -1]) {
      roots.push(x, y, z, inset);
      profiles.push(w, h * flip, type, bend);
    }
  }
  function grow(grid, count, levels) {
    let density = 0,
      scale = 0;
    for (let i = 2; i < count - 2; i++) {
      if (random() < 0.14 || !scale) {
        density = random();
        scale = 0.5 + random() * 0.9;
      }
      const hi = grid[i * (levels + 1) + Math.round(levels * 0.45)];
      if (hi[1] < 0.39 || hi[2] < -86) continue;
      // The skyline breaks into stands with low saplings at the edges.
      const stand =
        0.5 +
        0.31 * Math.sin(0.81 * hi[2] + 0.49 * hi[0]) +
        0.19 * Math.cos(hi[2] * 1.87);
      const attempts = mobile ? 3 : 5;
      for (let k = 0; k < attempts; k++) {
        const j = Math.round(levels * (k === 0 ? 0.46 : 0.1 + 0.43 * random()));
        const [x, y, z] = grid[i * (levels + 1) + j];
        if (
          random() > (0.34 + 0.65 * density) * (0.35 + 1.16 * stand) ||
          y < 0.22
        )
          continue;
        const height =
          (0.32 + random() ** 1.85 * 1.38) * scale * (0.57 + 0.73 * stand);
        plant(x, y - 0.18 * height, z, height);
      }
    }
  }
  // Each stone has a broad irregular foot, a broken shoulder and a flat cap.
  // Its steep face has a separate normal from the larger hillside.
  function crag(x, z, w, h, l, inset, tufts) {
    const rings = [],
      sides = mobile ? 6 : 9,
      tilt = random() - 0.5,
      skew = random() - 0.5;
    const angle = random() * 6.28;
    const edge = Array.from({ length: sides }, () => 0.74 + random() * 0.4);
    for (const [v, s] of [
      [0, 1],
      [0.63, 0.83],
      [0.94, 0.48],
    ]) {
      for (let i = 0; i < sides; i++) {
        const a = angle + (6.283 * i) / sides;
        const r = s * edge[i] * (0.86 + random() * 0.23);
        rings.push([
          x + w * (r * Math.cos(a) + skew * v * 0.58),
          v * h * (0.89 + 0.18 * random() + tilt * Math.cos(a) * 0.28),
          z + l * (r * Math.sin(a) + tilt * v * 0.42),
        ]);
      }
    }
    rings.push([x + w * skew * 0.58, h, z + l * tilt * 0.42]);
    for (let k = 0; k < 2; k++) {
      const start = bank.length / 3;
      for (const [x, y, z] of rings) {
        bank.push(x, k ? -y : y, z);
        coords.push(k, inset);
      }
      for (let i = 0; i < sides; i++) {
        const a = start + i,
          b = start + ((i + 1) % sides),
          n = sides;
        indices.push(
          a,
          a + n,
          b,
          b,
          a + n,
          b + n,
          a + n,
          a + 2 * n,
          b + n,
          b + n,
          a + 2 * n,
          b + 2 * n,
          a + 2 * n,
          start + 3 * n,
          b + 2 * n,
        );
      }
    }
    for (let i = 0; i < tufts; i++) {
      const [a, b, c] = rings[sides + Math.floor(random() * sides * 2)];
      plant(
        a,
        b * 0.92,
        c,
        (0.11 + random() ** 2 * 0.54) * Math.min(1.55, 0.42 + w),
        true,
        inset,
      );
    }
  }
  // A scanned wall (two LODs) intrudes into the generated slope. Both
  // sides and their reflections are baked into the existing terrain draw.
  const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const [points, triangles] = outcrop[mobile ? 0 : 1].map(bytes);
  const order = new Uint16Array(triangles.buffer);
  function ledge(x, z, w, h, d, angle, inset = 0, seed = 0) {
    const c = Math.cos(angle),
      s = Math.sin(angle),
      side = Math.sign(x);
    const start = bank.length / 3;
    const count = points.length / 3;
    for (let k = 0; k < 2; k++) {
      for (let j = 0; j < count; j++) {
        const a = points[3 * j] / 255 - 0.5,
          b = points[3 * j + 1] / 255,
          f = points[3 * j + 2] / 255 - 0.5;
        const u = a * w * (seed % 2 ? -1 : 1);
        const v = (f + 0.09 * b - 0.18 * b * b) * d;
        const height = h * (b - 0.218 + 0.108 * a * Math.sin(5 + seed));
        bank.push(
          x - side * (c * v + s * u),
          Math.max(0, height) * (k ? -1 : 1),
          z + c * u - s * v,
        );
        coords.push(k, inset);
      }
      for (let i = 0; i < order.length; i += 3) {
        const base = start + count * k;
        const flip = side < 0 !== !!(seed % 2);
        indices.push(
          base + order[i],
          base + order[i + (flip ? 2 : 1)],
          base + order[i + (flip ? 1 : 2)],
        );
      }
    }
  }
  function place() {
    const walls = [
      [-6.06, 1.16, 6.4, 3.13, 2.68, 0.13, 0.32],
      [6.12, 0.22, 6.4, 2.17, 2.02, -0.09, 0.37],
      [6.53, -5.95, 7.5, 3.76, 3.45, 0.19, 0.23],
      [-5.8, -9.4, 7.9, 4.3, 3.5, -0.19, 0.22],
      [-7.85, -15.3, 10.2, 5.34, 4.1, 0.12, 0.08],
      [6.76, -19.13, 9.83, 5.32, 3.83, 0.03, 0.12],
      [-6.8, -26.4, 9.4, 6.05, 5.64, 0.1, 0],
      [6.92, -31.8, 11.5, 5.25, 6.03, -0.11, 0],
    ];
    walls.forEach((p, i) => ledge(...p, i));
    // Broken fingers of slate advance from both banks between camera moves.
    for (const [x, z, w, h, l, near] of [
      [-5.66, 4.78, 2.48, 1.04, 2.15, 1],
      [5.67, 5.28, 1.78, 0.86, 1.67, 1],
      [4.6, -2, 1.42, 0.64, 2.96, 0.5],
      [-5.35, -5.4, 1.89, 1.24, 2.41, 0.55],
      [-3.46, -11.2, 1.15, 0.74, 2.29, 0.36],
      [3.28, -13.9, 1.18, 0.82, 2.72, 0.31],
      [-5.28, -20.4, 2.35, 1.33, 3.62, 0],
      [4.64, -24, 2.72, 1.65, 3.5, 0],
      [-5.2, -31.7, 2.7, 1.18, 4.12, 0],
      [6.4, -35, 3.71, 2.3, 5, 0],
      [-7.5, -52, 3.5, 1.91, 5, 0],
      [5.9, -57, 3.35, 1.74, 4.2, 0],
      [-6.2, -68, 3.5, 1.31, 4.52, 0],
      [5.6, -74, 3.12, 2.4, 4, 0],
    ]) {
      const close = z > -20;
      crag(x, z, w, h, l, near, close ? 12 : 1);
      const count = (close ? 17 : 7) * (mobile ? 0.54 : 1);
      for (let i = 0; i < count; i++) {
        const t = (i / count) * 6.28,
          f = 0.1 + random() ** 1.6 * 0.62;
        const a = x + Math.cos(t) * w * 0.92,
          c = z + Math.sin(t) * l;
        crag(
          a,
          c,
          w * f * (0.47 + random() * 0.54),
          h * f * (0.52 + random() * 0.65),
          l * f,
          near,
          close ? 3 : 0,
        );
      }
      if (!near || z < -3)
        for (let i = 0; i < 7; i++) {
          plant(
            x + (random() - 0.5) * w * 0.53,
            h * 0.58,
            z + (random() - 0.5) * l * 0.6,
            (0.54 + random() ** 1.5 * 1.66) * h,
            false,
            near,
          );
        }
    }
    // Near-lens rushes sweep out through the lower corners on the first push.
    for (const side of [-1, 1]) {
      for (let i = 0; i < (mobile ? 11 : 23); i++) {
        plant(
          side * (3.26 + random() * 1.04),
          -0.05,
          6.95 + random() * 0.72,
          0.48 + random() * 0.84,
          true,
          1,
        );
      }
    }
    const quad = new T.InstancedBufferGeometry().copy(
      new T.PlaneGeometry(1, 1),
    );
    quad.setAttribute(
      "base",
      new T.InstancedBufferAttribute(new Float32Array(roots), 4),
    );
    quad.setAttribute(
      "plant",
      new T.InstancedBufferAttribute(new Float32Array(profiles), 4),
    );
    quad.instanceCount = roots.length / 4;
    const atlas = texture(mobile ? "media/firs-sm.webp" : "media/firs.webp");
    const flora = mat(
      `
   uniform sampler2D atlas;
   varying vec3 detail;
   void main(){
      float reflection=step(detail.z,0.);
      vec2 coord=st;
      coord.x+=reflection*.0042*sin(wp.y*48.+time*1.7+wp.x*.76);
      vec2 leaf=texture2D(atlas,coord,.84*reflection).rg;
      float grass=detail.x;
      float alpha=smoothstep(.10,.76,leaf.r);
      if(alpha<.235)discard;
      vec3 eye=normalize(wp-cameraPosition);
      vec3 sun=normalize(beacon-cameraPosition);
      float dist=length(wp-cameraPosition);
      vec3 dir=vec3(eye.x,abs(eye.y),eye.z);
      float haze=1.-exp(-.025*max(0.,dist-5.));
      float beam=bell(dir.x-sun.x,10.);
      float crest=detail.y;
      float tuftTone=.5+.5*sin(wp.z*9.23+wp.x*3.11);
      float lit=leaf.g*leaf.g*(.09+.79*crest)*(.51+.66*tuftTone);
      float canopy=smoothstep(.22,.91,leaf.r);
      vec3 green=mix(vec3(.014,.032,.044),vec3(.119,.228,.129),lit);
      green+=vec3(.069,.104,.052)*lit*grass+vec3(.032,.053,.028)*grass*crest;
      green+=lightcol()*(.061+.48*beam)*lit*(.89+.25*grass);
      float edge=(1.-leaf.r)*(.16+.72*crest);
      float rim=bell(dir.x-sun.x,35.)*smoothstep(.014,.32,dir.y+.11*grass);
      green+=lightcol()*rim*(.26+.54*grass)*(edge+.43*lit)*(1.16-.42*canopy);
      green*=mix(.38,1.,smoothstep(.023,.81,crest));
      green+=lightcol()*rim*edge*crest*.12;
      green*=mix(1.,.27,stage);
      vec3 c=mix(green,dome(dir),haze*.59);
      c+=lightcol()*beam*(.01+.053*haze)*(1.-stage);
      if(detail.z<0.) c=lakeColor(c*.63+vec3(.033,.045,.056),eye,rippleAt(eye.xy));
      gl_FragColor=vec4(mix(filmic(c),porcelain,toneDay())+rnd(gl_FragCoord.xy),1.);
   }`,
      { atlas },
      { side: T.DoubleSide },
    );
    flora.vertexShader = `
    uniform float time;
    uniform vec2 viewport;
    attribute vec4 base,plant;
    varying vec2 st;
    varying vec3 wp,detail;
    void main(){
      float grass=step(3.5,plant.z);
      float t=uv.y,signY=sign(plant.y);
      float phone=1.-smoothstep(.46,1.55,viewport.x/viewport.y);
      vec3 p=base.xyz;
      float f=phone*base.w;
      // Compress the inlet in portrait, but keep grass blades legible.
      p.x*=1.-.69*f;
      p.y*=1.-.47*f;
      float h=abs(plant.y)*(1.-.45*f);
      if(p.z>cameraPosition.z+3. || p.z<cameraPosition.z-88.){gl_Position=vec4(0.,0.,2.,1.);return;}
      float lean=sin(time*1.07+base.z*3.+base.x)+.63*sin(time*1.85+.9*base.x);
      float sway=t*t*(.005+.026*grass)*lean;
      p.x+=position.x*plant.x*(1.-.53*f)+h*(plant.w*t*.17+sway);
      p.y=(p.y+t*h)*signY;
      if(signY<0.) p.x+=.069*sin(54.*p.y+1.3*time+base.x*.7)*smoothstep(0.,.7,-p.y);
      vec4 w=modelMatrix*vec4(p,1.);
      wp=w.xyz;
      detail=vec3(grass,t,signY);
      vec2 local=mix(vec2(.009),vec2(.991),uv);
      st=grass>.5 ? vec2((local.x+plant.z-4.)*.5,local.y*.5) : vec2((local.x+plant.z)*.25,.5+local.y*.5);
      gl_Position=projectionMatrix*viewMatrix*w;
    }`;
    mesh(world, quad, flora).frustumCulled = false;
    return atlas;
  }
  return { grow, place };
}
