// Bake deterministic GPU lookup data with a local canvas. No remote assets.
// . qa/env && node sculpt/alpine.cjs. The runtime only samples mipmaps.
const { chromium } = require("playwright-core"),
  fs = require("node:fs");
function bake() {
  let seed = 1237;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const clamp = (x) => Math.max(0, Math.min(1, x));
  const mix = (x, y, u) => x + (y - x) * u;
  const smooth = (x) => x * x * (3 - 2 * x);
  const wrap = (i, n) => ((i % n) + n) % n;
  const octave = (n, m) => {
    const a = Float32Array.from({ length: n * m }, r);
    const at = (i, j) => a[wrap(i, n) + wrap(j, m) * n];
    return (u, v) => {
      const x = u * n,
        y = v * m,
        i = Math.floor(x),
        j = Math.floor(y),
        s = smooth(x - i);
      return (
        mix(
          mix(at(i, j), at(i + 1, j), s),
          mix(at(i, j + 1), at(i + 1, j + 1), s),
          smooth(y - j),
        ) - 0.5
      );
    };
  };
  const cells = (n, m) => {
    const a = Array.from({ length: n * m }, () => [
      0.12 + 0.76 * r(),
      0.1 + 0.8 * r(),
      r(),
    ]);
    return (u, v) => {
      const x = u * n,
        y = v * m,
        i = Math.floor(x),
        j = Math.floor(y);
      let f = 10,
        g = 10,
        c = 0;
      for (let l = j - 1; l <= j + 1; l++)
        for (let k = i - 1; k <= i + 1; k++) {
          const [dx, dy, tint] = a[wrap(k, n) + wrap(l, m) * n];
          const d = (x - k - dx) ** 2 + (y - l - dy) ** 2;
          if (d < f) {
            g = f;
            f = d;
            c = tint;
          } else if (d < g) g = d;
        }
      return [Math.sqrt(g) - Math.sqrt(f), c - 0.5];
    };
  };
  const [warp, slide, split, vein, chip, sand] = [4, 11, 24, 51, 120, 246].map(
    (n, i) => octave(n, i < 2 ? n : n * 2),
  );
  const large = cells(5, 8),
    small = cells(14, 26);
  const side = 512,
    depth = new Float32Array(side * side);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = side;
  const ctx = canvas.getContext("2d"),
    img = ctx.createImageData(side, side);
  for (let y = 0; y < side; y++)
    for (let x = 0; x < side; x++) {
      let u = x / side,
        v = y / side;
      const a = warp(u, v),
        b = slide(u, v),
        c = split(u, v),
        d = vein(u, v),
        e = chip(u, v);
      const jag = 0.018 * b + 0.009 * c + 0.004 * d + 0.0018 * e;
      u += 0.061 * a + jag;
      v += 0.046 * warp(v + 0.2, u) - jag;
      const [joint, block] = large(u + v, v),
        [cut, flake] = small(u, v);
      const micro = 0.0045 * e + 0.0027 * sand(u, v) + 0.008 * d;
      const plane = clamp(joint * 6),
        joint2 = clamp(cut * 8);
      depth[x + y * side] =
        0.073 * plane +
        0.088 * block +
        0.061 * joint +
        0.023 * joint2 +
        0.017 * flake +
        0.023 * c +
        0.06 * b +
        micro;
      img.data[(x + y * side) * 4 + 2] =
        255 *
        clamp(
          (0.52 +
            0.31 * block +
            0.12 * flake +
            0.31 * a +
            0.24 * b +
            micro * 15) *
            (0.17 + 0.83 * plane) *
            (0.6 + 0.4 * joint2),
        );
    }
  const at = (i, j) => depth[wrap(i, side) + wrap(j, side) * side];
  for (let y = 0; y < side; y++)
    for (let x = 0; x < side; x++) {
      const i = (x + y * side) * 4;
      const a = (at(x - 1, y) - at(x + 1, y)) * 27,
        b = (at(x, y - 1) - at(x, y + 1)) * 27;
      const h = 127 / Math.hypot(1, a, b);
      img.data[i] = 128 + h * a;
      img.data[i + 1] = 128 + h * b;
      img.data[i + 3] = 255;
    }
  ctx.putImageData(img, 0, 0);
  const stone = canvas.toDataURL("image/webp", 0.947);
  // R coverage, G sky-facing needles and seed heads. Four different firs
  // across the upper half, two broad clumps of alpine grass below.
  canvas.width = 1280;
  canvas.height = 1024;
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, 1280, 1024);
  ctx.lineCap = "round";
  const stroke = (x, y, u, v, w, g) => {
    ctx.strokeStyle = "rgb(255," + Math.floor(255 * clamp(g)) + ",0)";
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(u, v);
    ctx.stroke();
  };
  for (let k = 0; k < 4; k++) {
    const lean = (r() - 0.5) * 38,
      spread = [128, 94, 144, 108][k],
      bias = (r() - 0.5) * 0.33;
    const trunk = (t) => 160 + 320 * k + (1 - t) * lean + Math.sin(9 * t) * 2;
    for (let j = 0; j < 60; j++)
      stroke(
        trunk(j / 60),
        10 + j * 8.2,
        trunk((j + 1) / 60),
        10 + (j + 1) * 8.2,
        1 + j * 0.13,
        0.13,
      );
    for (let i = 168; i > 0; i--) {
      const t = i / 184,
        s = r() > 0.5 ? -1 : 1,
        x = trunk(t),
        y = 10 + t * 485;
      const l =
        spread *
        (0.035 + Math.pow(t, 0.82)) *
        (0.4 + 0.62 * r()) *
        (1 + s * bias);
      const sag = l * (r() * 0.52 - 0.24 + 0.17 * t),
        rise = l * (r() * 0.35 + 0.14);
      const bright = r() * 0.5 + 0.22;
      let a = x,
        b = y;
      for (let j = 1; j <= 17; j++) {
        const f = j / 17,
          h = y + sag * f + rise * f * (1 - f);
        const X = x + l * f * s;
        stroke(a, b, X, h, 1 + 3.45 * (1 - f) * t, bright * 0.46);
        a = X;
        b = h;
        for (let m = 0; m < 4; m++) {
          const d = (r() - 0.33) * 2,
            dy = (0.27 + 0.76 * r()) * (1 - f * 0.76) * (7 + 32 * t);
          const tx = X + s * dy * (0.24 + 0.73 * r()),
            ty = h + d * dy;
          const lit = bright * (d < 0 ? 1.15 : 0.68) + 0.21 * f;
          stroke(X, h, tx, ty, 0.87 + 2.75 * r(), lit);
          stroke(
            mix(X, tx, 0.5),
            mix(h, ty, 0.5),
            tx + s * r() * 6,
            ty - 6 * r(),
            1.36,
            lit + 0.05,
          );
        }
      }
    }
  }
  for (let i = 0; i < 2; i++) {
    const offset = 320 + 640 * i;
    for (let j = 0; j < 430; j++) {
      const x = offset + (r() - 0.5) * 388;
      const w = (x - offset) * 0.59 + (r() - 0.5) * 159;
      const flower = j % 13 === 0;
      const h =
        (flower ? 310 + 144 * r() : 54 + 257 * r()) *
        (1 - Math.abs(w) * 0.0015);
      const lean = (r() - 0.2) * 46;
      const bright = 0.12 + 0.47 * r() + 0.24 * flower;
      let a = x,
        b = 1018;
      for (let m = 1; m <= 9; m++) {
        const t = m / 9,
          X = x + lean * t + w * t * t,
          Y = 1018 - h * t + Math.abs(w) * t ** 3 * 0.33;
        stroke(
          a,
          b,
          X,
          Y,
          flower ? 2.2 : 1.3 + 7 * (1 - t),
          bright * (0.4 + 0.6 * t),
        );
        a = X;
        b = Y;
      }
      if (flower)
        for (let k = 0; k < 45; k++) {
          const u = k / 45,
            dx = (lean + 2 * w) * 0.158 * u,
            dy = 45 * u;
          stroke(
            a + dx,
            b - dy,
            a + dx + (r() - 0.43) * 23 + w * 0.044,
            b - dy - 6 - 15 * r(),
            1 + 2 * r(),
            0.71 + 0.29 * r(),
          );
        }
    }
  }
  const phone = document.createElement("canvas");
  phone.width = 640;
  phone.height = 512;
  phone.getContext("2d").drawImage(canvas, 0, 0, 640, 512);
  return {
    stone,
    forest: canvas.toDataURL("image/webp", 0.79),
    "forest-mobile": phone.toDataURL("image/webp", 0.8),
  };
}
(async () => {
  const b = await chromium.launch({ channel: "chromium" });
  try {
    const p = await b.newPage();
    const data = await p.evaluate(bake);
    for (const [k, v] of Object.entries(data))
      fs.writeFileSync(
        "public/media/" + k + ".webp",
        Buffer.from(v.split(",")[1], "base64"),
      );
  } finally {
    await b.close();
  }
})();
