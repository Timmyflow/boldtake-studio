"use strict";

// The gallery and the perfume set share a scroll track. All poses are functions of
// native scroll position so a scrub, a deep link and a reverse land identically.
function createFlight() {
  const scene = $(".set"),
    near = $(".flyby"),
    floor = $(".floor"),
    ceiling = $(".ceiling");
  const controls = [gallery, hit, wings];
  const caption = $(".gcaption"),
    galleryHead = $(".ghead"),
    chrome = [galleryHead, $(".ticks"), $(".gfoot .arrows"), $(".match")];

  const ambient = $(".aura"),
    glimmer = $(".glimmer");
  const rim = document.createElement("div");
  rim.className = "frame-line";
  rim.innerHTML = '<img class="echo" alt="">';
  theatre.insertBefore(rim, $(".center"));
  const mirror = rim.firstChild;
  const rails = [-1, 1].map(() => {
    let line = document.createElement("i");
    line.className = "cut-rail";
    near.append(line);
    return line;
  });
  const beams = [-3, -2, -1, 1, 2, 3].map((i) => {
    const line = document.createElement("i");
    line.className = "runlight";
    $(".tracks").append(line);
    return [i, line];
  });
  // Reuse the gallery poster cache, with no secondary playing videos.
  const edges = [8, 4, 6, 5, 2, 7].map((i, j) => {
    const el = document.createElement("div");
    el.className = "negative";
    el.innerHTML =
      '<img alt="" draggable="false" data-src="' + works[i].poster + '">';
    near.append(el);
    return { el, side: j % 2 ? 1 : -1, pair: Math.floor(j / 2) };
  });
  let f,
    lastP,
    lastQ,
    off = false,
    locked = false;
  const between = (v, lo, hi) => ease((v - lo) / (hi - lo));
  const pose = (x, y, z, yaw, roll = 0, pitch = 0) =>
    "perspective(" +
    f +
    "px) translate3d(" +
    x +
    "px," +
    y +
    "px," +
    z +
    "px) rotateZ(" +
    roll +
    "deg) rotateY(" +
    yaw +
    "deg) rotateX(" +
    pitch +
    "deg)";
  function measure() {
    f = Math.max(W * 0.83, H * 0.94);
    wings.style.setProperty("--lens", f + "px");
    const ww = Math.min(W * (compact ? 0.33 : 0.18), H * 0.36);
    edges.forEach(({ el, pair }) => {
      el.style.width = ww + "px";
      el.style.height = Math.min(ww * 1.76, H * 0.5) + "px";
      el.style.zIndex = 3 - pair;
    });
    lastP = lastQ = undefined;
  }
  function space(p, q) {
    const a = between(p, 0.03, 0.53) * (1 - between(q, 0.49, 0.67));
    scene.style.opacity = a;
    if (a > 0)
      for (const { el } of edges) {
        const img = el.firstChild;
        if (!img.hasAttribute("src")) img.src = img.dataset.src;
      }
    const u = between(p, 0.08, 0.92);
    const arc = Math.sin(u * Math.PI);
    const push = between(q, 0.01, 0.63);
    const bank = arc * 2.6 + Math.sin(push * Math.PI) * -3;
    scene.style.setProperty("--cool", push);
    ambient.style.opacity = 0.36 * (1 - push);
    const x = W * (arc * 0.08 - 0.065 * Math.sin(push * Math.PI));
    const z = f * ((1 - u) * 0.38 + push * 0.57);
    const grid =
      "perspective(" +
      f +
      "px) translate3d(" +
      x +
      "px,0," +
      z +
      "px) rotateZ(" +
      bank +
      "deg) ";
    floor.style.transform = grid + "rotateX(67deg)";
    ceiling.style.transform = grid + "rotateX(-67deg)";
    beams.forEach(([i, line]) => {
      const d = Math.abs(i);
      line.style.transform = pose(
        x + i * W * 0.176,
        0,
        z + (d - 2) * f * 0.08,
        0,
        bank - i * 1.2,
      );
      line.style.opacity = 0.55;
    });
    // Foreground panels skim the lens at different depths, framing a clear
    // centre line. Forward travel reverses their order after the selection.
    edges.forEach(({ el, side, pair }) => {
      const r =
        q > 0
          ? 1 - (q - 0.115 - 0.073 * pair - (side > 0 ? 0.028 : 0)) / 0.3
          : (p - 0.075 - 0.097 * (2 - pair) - (side > 0 ? 0.04 : 0)) / 0.39;
      const density = between(r, 0, 0.19) * (1 - between(r, 0.68, 1));
      el.style.opacity = density * (0.96 - pair * 0.095);
      if (density === 0) return;
      const d = clamp(r);
      const depth = 0.8 - d * 0.86;
      const reach = compact ? (q > 0 ? 0.344 : 0.38) : 0.305;
      const dx = side * W * (reach + 0.133 * d) + x * 0.19;
      const dy = H * ((pair - 1) * 0.045 + 0.04 * side);
      el.style.transform =
        "translate(-50%,-50%) " +
        pose(dx, dy, f * depth, -side * (compact ? 56 : 55), bank, side * 3);
    });
    rails.forEach((el, i) => {
      const s = i ? 1 : -1;
      const r =
        q > 0
          ? (q - 0.17 - i * 0.08) / 0.36
          : 1 - (p - 0.23 - i * 0.046) / 0.48;
      const fade = between(r, 0.02, 0.33) * (1 - between(r, 0.8, 1));
      el.style.opacity = fade;
      if (fade)
        el.style.transform =
          "translate(-50%,-50%) " +
          pose(
            s * W * (compact ? 0.355 : 0.292) + x * 0.24,
            0,
            f * (r * 0.76 - 0.06),
            0,
            14 + bank,
          );
    });
    near.style.visibility = !a ? "hidden" : "visible";
  }
  function galleryPose(p, q) {
    const spatial = document.documentElement.classList.contains("spatial");
    if (!spatial) {
      const arc = Math.sin(between(p, 0.04, 0.9) * Math.PI);
      const leave = between(q, galleryExit, 0.31);
      const pull = between(p, 0.03, 0.31) * (1 - between(p, 0.31, 0.82));
      shot.style.transform = pose(
        -W * (0.048 * arc + 0.74 * leave),
        H * (0.024 * arc - 0.06 * leave),
        f * (0.05 * pull + 0.55 * leave),
        12 * arc + leave * 56,
        -2.65 * arc - 5 * leave,
        -3 * arc,
      );
      shot.style.opacity = 1 - between(q, 0.19, 0.26);
      const open = between(q, 0, 0.39);
      wings.style.transform = pose(
        W * open * 0.12,
        H * open * 0.025,
        f * open * 0.81,
        0,
        open * 3,
      );
      wings.style.opacity = 1 - between(q, 0.17, 0.34);
      rim.style.opacity = between(p, 0.68, 0.94) * (1 - between(q, 0, 0.084));
      if (p > 0.65 && q < 0.1) {
        rim.style.width = frameWidth + "px";
        rim.style.height = frameHeight + "px";
        rim.style.transform =
          "translate(-50%,-50%) translateY(" +
          (rootY + frameHeight / 2 - H / 2) +
          "px)";
        if (mirror.getAttribute("src") !== works[active].poster)
          mirror.src = works[active].poster;
      }
    } else if (wings.style.transform) {
      wings.style.transform = wings.style.opacity = "";
    }
    // The caption arrives with the clap. Buttons, hover planes and swipe
    // targets become available in the very same frame, in both directions.
    const vanish = between(q, 0, galleryExit);
    const v = between(p, galleryEntry, 0.852) * (1 - vanish);
    const name = between(p, 0.52, 0.708);
    gallery.style.opacity = name * (1 - vanish);
    gallery.style.transform = "";
    for (const el of chrome) el.style.opacity = v;
    caption.style.translate = "0 " + (1 - name) * 22 + "px";
    hit.style.opacity = v;
    if (!spatial) glimmer.style.opacity = between(p, 0.38, 0.82) * (1 - vanish);
  }
  function render(p, y, force) {
    const q = reduced.matches
      ? 0
      : clamp((y - flightStart) / Math.max(1, benchStart - flightStart));
    direct(y, q);
    if (!force && p === lastP && q === lastQ) return;
    lastP = p;
    lastQ = q;
    locked = q >= galleryExit;
    const inactive = p < galleryEntry || locked;
    for (const el of controls) if (el.inert !== inactive) el.inert = inactive;
    head.classList.toggle("in-flight", q > 0.05 && q < 0.95);
    const beyond = q > 0.4;
    if (off !== beyond) {
      off = beyond;
      sync();
    }
    if (reduced.matches) {
      [wings, shot].forEach((el) => {
        el.style.transform = "";
        el.style.opacity = "";
      });
      ambient.style.opacity = "";
      gallery.style.transform = hit.style.transform = "";
      gallery.style.opacity = hit.style.opacity = glimmer.style.opacity = p;
      for (const el of chrome) el.style.opacity = "";
      caption.style.translate = "";
      return;
    }
    if (!document.documentElement.classList.contains("spatial")) space(p, q);
    galleryPose(p, q);
  }
  return {
    render,
    measure,

    get pastScreens() {
      return off;
    },
    get locked() {
      return locked;
    },
  };
}
