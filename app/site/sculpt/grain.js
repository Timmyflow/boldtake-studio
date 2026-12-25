import * as T from "three";
const mix = (x, y, t) => x + (y - x) * t;
const smooth = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
export function makeGrain() {
  // A single seamless noise tile replaces repeated analytic noise in
  // the sky, stone and water shaders. Hardware mipmaps filter fine ripples.
  let seed = 709;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  // Different spatial frequencies share a single tile. Red keeps short
  // waves sharp, green holds a filtered sky and blue stores the skyline.
  const bytes = new Uint8Array(256 * 256 * 4);
  const octave = (n, m) => {
    const a = Float32Array.from({ length: n * m }, rand);
    return (x, y) => {
      const i = x * n,
        j = y * m,
        u = Math.floor(i),
        v = Math.floor(j);
      const k = smooth(0, 1, i - u);
      const r = v * n,
        t = ((v + 1) % m) * n,
        w = (u + 1) % n;
      return mix(
        mix(a[r + u], a[r + w], k),
        mix(a[t + u], a[t + w], k),
        smooth(0, 1, j - v),
      );
    };
  };
  const cloud = [5, 12, 26, 63, 127].map((n) => octave(n, n));
  const peaks = [7, 14, 29, 67, 133, 251].map((n) => octave(n, 1));
  const weights = [0.525, 0.26, 0.135, 0.057, 0.023];
  for (let x = 0; x < 256; x++) {
    const u = x / 256;
    const shape = peaks.reduce(
      (v, f, i) =>
        v +
        (1 - Math.abs(f(u, 0) * 2 - 1)) *
          [0.46, 0.23, 0.15, 0.085, 0.05, 0.025][i],
      0,
    );
    for (let y = 0; y < 256; y++) {
      const i = 4 * (y * 256 + x);
      bytes[i] = Math.floor(rand() * 256);
      let sum = 0;
      for (let j = 0; j < cloud.length; j++)
        sum += cloud[j](u, y / 256) * weights[j];
      bytes[i + 1] = 255 * sum;
      bytes[i + 2] = 255 * shape;
      bytes[i + 3] = 255;
    }
  }
  const grain = new T.DataTexture(bytes, 256, 256, T.RGBAFormat);
  grain.wrapS = grain.wrapT = T.RepeatWrapping;
  grain.magFilter = T.LinearFilter;
  grain.minFilter = T.LinearMipmapLinearFilter;
  grain.generateMipmaps = true;
  grain.needsUpdate = true;
  return { grain, rand };
}
