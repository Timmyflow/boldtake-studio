// Continuous rock walls follow the glacial trough, then fold across its
// head. Profile points are surveyed along the rail, in scene metres.
// All erosion, planting and ambient occlusion are evaluated once at setup.
const sat = (x) => Math.min(1, Math.max(0, x));
const fade = (t) => t * t * (3 - 2 * t);
const mix = (a, b, t) => a + (b - a) * t;
const fract = (x) => x - Math.floor(x);
const hash = (i) => fract(Math.sin(i * 67.731 + 41.05) * 19174.812);
function noise(x) {
  const i = Math.floor(x);
  return mix(hash(i), hash(i + 1), fade(x - i)) - 0.5;
}
function profile(knots, x) {
  let k = 0;
  while (k < knots.length - 2 && x > knots[k + 1][0]) k++;
  const [l, a] = knots[k],
    [r, b] = knots[k + 1];
  const u = sat((x - l) / (r - l));
  return mix(a, b, mix(u, fade(u), 0.32));
}
const ridges = [
  // A high notch in the back wall keeps the sun visible above the lake.
  [
    [-64, 17],
    [-41, 21],
    [-33, 17],
    [-29, 22],
    [-26, 20],
    [-22, 14],
    [-19, 15],
    [-16, 12],
    [-13, 11],
    [-10, 8],
    [-5, 7.2],
    [-1, 8.3],
    [4, 7.2],
    [9, 11],
    [13, 10.7],
    [18, 15],
    [20, 14.7],
    [23, 18],
    [26, 15],
    [32, 23],
    [39, 19],
    [50, 26],
    [64, 17],
  ],
  [
    [-62, 19],
    [-40, 15],
    [-31, 17],
    [-24, 12],
    [-19, 13],
    [-16, 11],
    [-7, 4.4],
    [-4, 4.8],
    [1, 3],
    [9, 4.3],
    [14, 7.4],
    [19, 7],
    [30, 11],
    [42, 14],
    [55, 12],
  ],
  [
    [44, 3],
    [51, 6],
    [59, 8],
    [63, 10],
    [69, 7.4],
    [77, 10],
    [86, 12],
    [91, 16],
    [95, 14.6],
    [99, 15.4],
    [107, 8.2],
    [114, 7],
    [125, 5.8],
  ],
  [
    [44, 3.2],
    [52, 6],
    [63, 8],
    [68, 6.3],
    [72, 8],
    [82, 8.6],
    [90, 14.1],
    [92, 13.3],
    [96, 14],
    [101, 10.5],
    [109, 13.8],
    [115, 6],
    [125, 5.4],
  ],
];

export function carve({ rocks, ledge, plant, mobile, random }) {
  const woods = [];
  // Merge triangle strips into the existing single indexed rock mesh.
  function grid(cols, rows, flip, make) {
    for (let i = 0; i <= cols; i++) {
      for (let j = 0; j <= rows; j++) {
        const id = make(i / cols, j / rows);

        if (i && j) {
          const a = id - rows - 2,
            b = a + 1,
            c = id - 1,
            d = id;
          if (flip) rocks.idx.push(a, c, b, b, c, d);
          else rocks.idx.push(a, b, c, b, d, c);
        }
      }
    }
  }
  for (let k = 0; k < 4; k++) {
    const knots = ridges[k],
      side = k === 2 ? -1 : 1;
    const flank = k >= 2,
      cols = mobile ? (flank ? 92 : 113) : flank ? 138 : 187;
    const rows = mobile ? 9 : 14;
    grid(cols, rows, k === 1 || k === 0 || k === 2, (u, v) => {
      // The lens sees the central 55 metres of the far ridge in detail.
      const spread = flank
        ? u
        : 0.5 + (u - 0.5) * (0.59 + 1.64 * (u - 0.5) ** 2);
      const x = mix(knots[0][0], knots[knots.length - 1][0], spread);
      const q = x + 51 * k;
      const a = q + 0.77 * noise(q * 0.19);
      const base = profile(knots, x);
      const peak =
        base +
        1.95 * noise(a * 0.64) +
        1.03 * noise(q * 1.69) +
        0.58 * noise(q * 3.2) +
        0.61 * noise(x * 3.97) +
        (k === 0 ? 1.29 * noise(x * 0.26) : 0);
      const band = a * 0.326 + v * 0.86 + noise(q * 0.076) * v * 3;
      const cliff = 1 - 2 * Math.abs(noise(band));
      const breakage =
        cliff + 0.33 * noise(2.4 * band + v) + 0.2 * noise(q * 1.84 - v * 2.4);
      const y =
        mix(-0.94, peak, v) +
        Math.sin(v * Math.PI) *
          (0.55 * noise(q + v * 12) + 0.46 * noise(q * 0.21 + v * 7));
      const shelf =
        0.69 * noise(q * 0.637 - v * 2.1) + 0.39 * noise(11 * v + q * 0.067);
      const ramp = Math.pow(v, 0.734) + 0.093 * Math.sin(v * 5.69);
      const ribs = (breakage - 0.65) * (0.62 + v * 2.7) + shelf;
      const retreat =
        ramp * (flank ? 7.2 + 3.7 * noise(q * 0.093) : 10.5) + ribs;
      const across = flank
        ? side *
          (11.47 +
            3.1 * noise(q * 0.091) +
            retreat +
            Math.max(0, x - 96) * 0.19)
        : x;
      const z = flank
        ? -x
        : -(k === 0 ? 128 : 110) - retreat - 5.8 * noise(q * 0.064);
      const exposure = sat(0.88 - (breakage - 0.5) * 0.64 + shelf * 0.235);
      return rocks.point(
        across,
        y,
        z,
        1,
        exposure,
        k === 0 ? 1 : k === 1 ? 0.27 : 0.67,
      );
    });
  }
  // The two shores have different coves. Place every tree *on* a triangle,
  // interpolating the exact elevation, including where the bank recedes.
  for (const side of [-1, 1]) {
    const cols = mobile ? 93 : 121,
      rows = mobile ? 10 : 13;
    const bank = [];
    grid(cols, rows, side < 0, (u, v) => {
      const depth = 48 + u * 68;
      const q = depth + 64 * side;
      const bay =
        3.37 * noise(q * 0.079) +
        1.35 * noise(q * 0.204) +
        0.51 * noise(q * 0.8);
      const shore =
        5.54 +
        bay +
        1.47 * Math.sin(q * 0.174) +
        2.1 * sat((depth - 94) / 21) -
        0.98 * sat((depth - 83) / 7) * sat((107 - depth) / 6);
      const x = shore + Math.pow(v, 1.28) * 13.8;
      const wave =
        noise(0.093 * q + v * 0.69) * 3.36 + noise(0.32 * q - v) * 1.17;
      const shelf = sat((v - 0.32) * 3.14);
      const y =
        -0.41 +
        v * (3.55 + wave) +
        noise(q * 1.36 + v * 9.7) * 0.45 +
        shelf *
          (2.4 +
            2.1 * noise(q * 0.117 + v * 0.48) +
            0.72 * noise(q + 0.38 * v)) +
        Math.max(0, v - 0.78) * 6.5;
      const p = [side * x, y, -depth];
      const i = bank.push(p) - 1;
      const id = rocks.point(
        ...p,
        2,
        sat(0.72 + 0.48 * noise(q * 0.305 + v * 1.63) + 0.38 * noise(q + v)),
        0,
      );
      if (i > rows + 1 && v > 0) {
        const a = bank[i - rows - 2],
          b = bank[i - rows - 1],
          c = bank[i - 1];
        const grade = Math.abs(b[1] - a[1]) + Math.abs(c[1] - a[1]);
        const patch =
          noise(q * 0.207 + v * 1.74) + 0.56 * noise(q * 0.483 - v * 1.23);
        const copies = Math.min(
          3,
          Math.floor((mobile ? 1.28 : 1.58) + 1.65 * patch + random() - 0.21),
        );
        for (let j = 0; j < copies; j++) {
          const s = random(),
            t = random(),
            high = s + t > 1;
          const l = high ? p : a,
            m = high ? 1 - s : s,
            n = high ? 1 - t : t;
          const blend = (k) => l[k] * (1 - m - n) + b[k] * m + c[k] * n;
          const ground = blend(1);
          if (
            ground < 0.012 ||
            grade > 2.1 ||
            ground > 5.9 ||
            (grade > 1.48 && random() < 0.81)
          )
            continue;
          const X = blend(0),
            Z = blend(2);
          const shade = hash(i + 8 * side);
          if (ground < 0.49 && random() < 0.59) {
            plant(
              X,
              ground - 0.037,
              Z,
              0.19 + 0.53 * random(),
              4 + Number(shade > 0.55),
            );
            continue;
          }
          const height =
            (0.61 + 2.3 * random() ** 1.9) *
            (0.89 + 0.6 * patch) *
            (1 - 0.54 * sat(grade - 1.0));
          const h = height * (ground < 0.45 ? 0.71 : 1);
          if (Math.abs(X) < 9.7 && Z > -94 && h > 1.06 && random() < 0.34) {
            woods.push([X, ground - 0.075 * h, Z, h]);
          } else plant(X, ground - 0.12 * h, Z, h);
        }
      }
      return id;
    });
    // Interrupt the tree line with scanned faces, scree and reed clumps.
    for (let j = 2; j < cols; j += 4 + Math.floor(random() * 6)) {
      const [x, _, z] = bank[j * (rows + 1) + 2];
      const scale = random();
      const vertical = 0.34 + scale ** 2 * 0.72;
      ledge(
        x + side * 0.43,
        -0.048,
        z,
        1.26 + scale * 1.24,
        vertical,
        1.65 + scale * 1.68,
      );
      if (scale > 0.45)
        ledge(x + side * 0.74, -0.07, z + 0.79, 1.29, vertical * 0.89, 1.8);
      for (let i = 0; i < 8; i++) {
        plant(
          x + side * (random() - 0.21),
          0.006,
          z - 0.72 + random() * 1.4,
          0.09 + random() * 0.35,
          4 + Number(i % 3 === 0),
        );
      }
    }
  }
  return woods;
}
