"use strict";
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const ease = (t) => {
  t = clamp(t);
  return t * t * (3 - 2 * t);
};
const reduced = matchMedia("(prefers-reduced-motion: reduce)"),
  fine = matchMedia("(hover:hover) and (pointer:fine)");
const small = () => matchMedia("(max-width:760px)").matches;
const canMove = () =>
  !reduced.matches && !document.body.classList.contains("keys");
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
document.addEventListener(
  "keydown",
  () => document.body.classList.add("keys"),
  true,
);
document.addEventListener(
  "pointerdown",
  () => document.body.classList.remove("keys"),
  true,
);
document.addEventListener(
  "pointermove",
  (e) => {
    if (e.pointerType === "mouse") document.body.classList.remove("keys");
  },
  { passive: true },
);
const anim = (q, from, to) => {
  if (canMove())
    return gsap.fromTo(q, from, {
      duration: 0.48,
      ease: "power3.out",
      overwrite: "auto",
      ...to,
    });
};
const title = (i) => works[i].title.split(" — ")[0];
const overlay = $("#player"),
  movie = $(".movie video"),
  index = $("#index"),
  menu = $("#menu"),
  film = $("#film"),
  theatre = $(".theatre"),
  gallery = $(".gallery"),
  hero = $(".hero"),
  hit = $(".hit"),
  shot = $(".shot"),
  wings = $(".wings"),
  filter = $("#filter"),
  still = $(".still"),
  ticks = $(".ticks");
const all = works.map((w, i) => i),
  colors = [
    "#8b492a",
    "#526795",
    "#718153",
    "#507dbc",
    "#97382d",
    "#866338",
    "#617281",
    "#864928",
    "#6d7c41",
    "#6d8fba",
    "#9d6622",
  ];
let linkedMovie = false;
let active = 0,
  list = all,
  selected = 0,
  source = -1,
  paused = reduced.matches,
  progress = 0,
  visible = true,
  hasEntry = false,
  lastTrigger = null,
  returnFocus = null,
  lastGallery = false;
let W,
  H,
  compact,
  short,
  travel,
  flightStart,
  stageH,
  rootX,
  rootY,
  frameWidth,
  frameHeight,
  sw,
  sh,
  offset = 0,
  cut = 0.585,
  shine = 0.44,
  drag = null,
  block = 0;
// Shared by CSS controls, WebGL projection and pointer/keyboard navigation.
const galleryEntry = 0.725,
  galleryExit = 0.05;

const galleryActive = () => progress >= galleryEntry && !flight.locked;
const launchButton = $(".launch");
const earlyLines = $$(
  ".intro .tag,.intro .first,.intro .promise,.intro .watch,.hero .bar",
);
const flight = createFlight();
let space = null;
const wakeScene = () => space?.update(lensY);
const next = (i, d) => list[(list.indexOf(i) + list.length + d) % list.length];
const cardEls = works.map((w, i) => {
  let el = document.createElement("button");
  el.className = "wing";
  // Keyboard users get every title through the indexed gallery controls.
  el.tabIndex = -1;
  el.ariaLabel = "Вибрати " + w.title;
  el.innerHTML = '<img alt="" draggable="false" data-src="' + w.poster + '">';
  el.onclick = () => {
    if (Date.now() > block) choose(i);
  };
  wings.append(el);
  let card = document.createElement("button");
  card.innerHTML =
    '<img alt="" loading="lazy" src="' +
    w.poster +
    '">' +
    title(i) +
    "<small>" +
    w.seconds +
    " с · " +
    w.label +
    "</small>";
  card.onclick = () => {
    const fromBrief = index.hasAttribute("data-picker");
    const origin = $("img", card).getBoundingClientRect();
    hide(index);
    if (fromBrief) {
      reference = i;
      updateForm();
      $("#chooseExample").focus({ preventScroll: true });
      return;
    }
    resetList();
    choose(i, false);
    space?.update(lensY, true);
    play(i, hit, false, origin);
  };
  $(".posters").append(card);
  return el;
});
// Decode only the muted preview at the display size. The full player
// continues to use the original master on every device.
const smallerClips = new Set([0, 1, 2, 4, 8, 9, 10]);
function previewFor(i) {
  const clip = works[i].preview;
  return (compact || navigator.connection?.saveData) && smallerClips.has(i)
    ? "media/mobile/" + clip.split("/").pop()
    : clip;
}
function sync() {
  const wanted =
    visible &&
    !flight.pastScreens &&
    !document.hidden &&
    !document.querySelector("dialog[open]") &&
    !paused;
  if (!wanted) {
    film.pause();
    return;
  }
  if (source !== active) {
    source = active;
    film.poster = works[active].poster;
    film.src = previewFor(active);
    film.muted = true;
  }
  if (film.paused)
    film.play().catch((err) => {
      if (err.name === "AbortError") return;
      if (
        film.error ||
        (!document.hidden &&
          film.paused &&
          !document.querySelector("dialog[open]") &&
          visible)
      ) {
        paused = true;
        statePause();
      }
    });
}
function statePause() {
  $$(".pause").forEach((b) => {
    b.classList.toggle("paused", paused);
    b.ariaLabel = paused ? "Відтворити прев’ю" : "Пауза прев’ю";
  });
}
$$(".pause").forEach(
  (b) =>
    (b.onclick = () => {
      paused = !paused;
      statePause();
      sync();
    }),
);
// Only the selected preview may play, and only while the stage is on screen.
function observe() {
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    sync();
  }).observe(theatre);
  document.addEventListener("visibilitychange", sync);
}
function measure() {
  W = theatre.clientWidth;
  H = theatre.clientHeight;
  compact = small();
  short = H <= 550 && W > H;
  travel = $("#work").offsetTop;
  flightStart = $("#cut").offsetTop;
  benchStart = flightStart + $("#approach").offsetTop;
  stageH =
    H *
    (short
      ? 0.35
      : compact
        ? H < 685
          ? 0.395
          : 0.475
        : H < 710
          ? 0.423
          : 0.505);
  sw = Math.min(W * (compact ? 0.41 : 0.185), stageH * 0.66);
  sh = stageH * 0.91;
  $$(".wing").forEach((el) => {
    el.style.width = sw + "px";
    el.style.height = sh + "px";
  });
  basis();
  rects();
}
// Keep object-fit stable through the full-screen → card transition.
function basis() {
  const ratio = works[active].portrait ? 9 / 16 : 16 / 9;
  const w = Math.max(W, H * ratio),
    h = w / ratio;
  const full = $(".optics");
  full.style.cssText =
    "width:" +
    w +
    "px;height:" +
    h +
    "px;top:" +
    (H - h) / 2 +
    "px;left:" +
    (W - w) / 2 +
    "px";
}
function rects() {
  frameWidth = Math.min(
    W * (compact && !short ? 0.79 : 0.55),
    stageH * (works[active].portrait ? 0.635 : 1.7778),
  );
  frameHeight = stageH;
  rootX = (W - frameWidth) / 2;
  rootY = H * (short ? 0.535 : 0.488) - frameHeight / 2;
  hit.style.cssText =
    "top:" +
    rootY +
    "px;left:" +
    rootX +
    "px;width:" +
    frameWidth +
    "px;height:" +
    frameHeight +
    "px";
}
function setWings(t = 1, delta = 0) {
  let n = list.length,
    index = list.indexOf(active);
  cardEls.forEach((el, i) => {
    let k = list.indexOf(i) - index;
    if (Math.abs(k) > n / 2) k -= Math.sign(k) * n;
    let gap = compact ? 15 : Math.max(23, W * 0.019),
      abs = Math.abs(k),
      s = Math.sign(k);
    const hide = !list.includes(i) || !k || abs > 3 || t < 0.13;
    if (el.hidden !== hide) el.hidden = hide;
    if (hide || space?.enabled) return;
    const img = el.firstChild;
    if (!img.hasAttribute("src")) img.src = img.dataset.src;
    const left =
      s *
      (frameWidth / 2 +
        gap +
        sw * 0.48 +
        (abs - 1) * (0.94 * sw + gap) +
        (1 - t) * W * (compact ? 0.22 : 0.34));
    const bend = 1 - t;
    let yaw = -s * (Math.min(38, abs * 20) + 36 * bend);
    const depth = W * (compact ? 0.9 : 0.49) * bend - abs * (compact ? 9 : 24);
    el.style.zIndex = 4 - abs;
    el.style.opacity = ease((t - 0.13) * 1.8) * (1.085 - 0.145 * abs);
    el.style.transform =
      "translate(-50%,-50%) translate3d(" +
      (left + delta) +
      "px," +
      ((short ? 0.039 : 0.008) * H + H * abs * 0.006) +
      "px," +
      depth +
      "px) rotateY(" +
      yaw +
      "deg)";
  });
}
function choose(i, animate = true) {
  const change = i !== active;
  const animateShift =
    animate && change && canMove() && galleryActive() && !overlay.open;
  const positions =
    animateShift && !space?.enabled
      ? cardEls.map((el) => (el.hidden ? null : el.getBoundingClientRect()))
      : [];
  if (animateShift && !space?.enabled)
    positions[active] = hit.getBoundingClientRect();
  active = i;
  const w = works[i];
  still.alt = w.title;
  $(".aura").style.backgroundColor = colors[i];
  $("#workTitle").textContent = title(i);
  $("#intent").textContent = w.task;
  hit.ariaLabel = "Дивитися ролик «" + w.title + "»";
  $("#workInfo").textContent = w.label + " · " + w.seconds + " с";
  if (change) {
    gsap.killTweensOf([film, still]);
    gsap.set([film, still], { clearProps: "opacity,transform" });
    film.pause();
    film.removeAttribute("src");
    film.load();
    film.poster = w.poster;
    still.src = w.poster;
    source = -1;
    film.style.objectPosition = still.style.objectPosition =
      i === 0 ? "" : "50% 48%";
  }
  if (ticks.dataset.ids !== list.join("-")) {
    ticks.dataset.ids = list.join("-");
    ticks.replaceChildren(
      ...list.map((n) => {
        const b = document.createElement("button");
        b.ariaLabel = works[n].title;
        b.onclick = () => choose(n);
        return b;
      }),
    );
  }
  $$(".ticks button").forEach((b, k) =>
    b.setAttribute("aria-pressed", list[k] === i),
  );
  $$(".prev,.next,.ticks").forEach((b) => (b.hidden = list.length < 2));
  basis();
  rects();
  sync();
  if (progress >= galleryEntry) {
    paint(true);
    flight.render(progress, lensY, true);
  }
  space?.select(animateShift);
  if (animateShift && !space?.enabled) {
    const panel = $(".center");
    const slide = (el, box, origin) => {
      el.getAnimations().forEach((anim) => anim.cancel());
      if (!origin || origin.width < 1 || box.width < 1) return;
      const dx = origin.left + origin.width / 2 - box.left - box.width / 2,
        dy = origin.top + origin.height / 2 - box.top - box.height / 2;
      if (Math.abs(dx) < 3 || Math.abs(dx) > W * 0.78) return;
      const base = el.style.transform || "";
      const start =
        "translate3d(" +
        dx +
        "px," +
        dy +
        "px,0) scale(" +
        clamp(origin.width / box.width, 0.45, 1.75) +
        "," +
        clamp(origin.height / box.height, 0.75, 1.15) +
        ") " +
        base;
      el.animate(
        [
          { transform: start, opacity: 0.55 },
          { transform: base || "none", opacity: el.style.opacity || 1 },
        ],
        { duration: 440, easing: "cubic-bezier(.23,1,.32,1)" },
      );
    };
    slide(panel, hit.getBoundingClientRect(), positions[active]);
    cardEls.forEach((el, n) => {
      if (!el.hidden) {
        el.getAnimations().forEach((a) => a.cancel());
        slide(el, el.getBoundingClientRect(), positions[n]);
      }
    });
  }
  if (change && animate) {
    if (!space?.enabled)
      anim(
        [film, still],
        { scale: 1.07, opacity: 0.66 },
        { scale: 1, opacity: 1, duration: 0.52 },
      );
    anim(
      $(".gcaption"),
      { y: 12, opacity: 0.2 },
      { y: 0, opacity: 1, duration: 0.3 },
    );
  }
}
function resetList() {
  list = all;
  filter.selectedIndex = 0;
  $(".filter span").textContent = filter.options[0].text;
}
filter.onchange = () => {
  list = all.filter(
    (i) => !filter.selectedIndex || works[i].g === filter.selectedIndex,
  );
  $(".filter span").textContent = filter.selectedOptions[0].text;
  choose(list[0]);
};
const step = (d) => choose(next(active, d));
$(".gallery .prev").onclick = () => step(-1);
$(".gallery .next").onclick = () => step(1);
$("#workTitle").onclick = () => play(active, hit);
hit.onclick = () => {
  if (Date.now() > block) play(active, hit);
};
function galleryIndex(forBrief) {
  index.toggleAttribute("data-picker", forBrief);
  const heading = forBrief ? "Оберіть приклад" : "Усі роботи";
  index.setAttribute("aria-label", heading);
  $("h2", index).textContent = heading;
  $$(".posters button", index).forEach((card, i) => {
    card.toggleAttribute("data-current", forBrief && reference === i);
    card.ariaLabel =
      (forBrief ? "Додати до брифу — " : "Дивитися — ") + works[i].title;
  });
  openDialog(index);
  index.scrollTop = 0;
}
$("#grid").onclick = () => galleryIndex(false);
$("#chooseExample").onclick = () => galleryIndex(true);
let lastProgress = -1;
function slice() {
  const x = W * (compact ? 0.72 : cut) - W * 1.16 * ease(progress / 0.56);
  const angle = H * 0.134;
  $(".freeze").style.clipPath =
    "polygon(0 0," + (x + angle) + "px 0," + (x - angle) + "px 100%,0 100%)";
  $(".blade").style.transform = "translate3d(" + x + "px,0,0) skewX(-15deg)";
  $(".blade b").style.transform =
    "translateY(" + H * (compact ? 0.34 : shine) + "px)";
}
function paint(force = false) {
  if (lastProgress === progress && !force) return;
  lastProgress = progress;
  const t = ease((progress - 0.075) / 0.825),
    fade =
      1 -
      (space?.enabled
        ? ease((progress - 0.083) / (compact ? 0.12 : 0.15))
        : ease(progress / 0.34)),
    isGallery = progress >= galleryEntry;

  // A reverse trip keeps the chosen film on the slate until the clap.
  const atCut = space?.enabled ? progress <= 0.492 : !isGallery;
  if (atCut && lastGallery && (active !== 0 || list !== all)) {
    resetList();
    choose(0, false);
  }
  lastGallery = isGallery || (lastGallery && !atCut);
  const early = space?.enabled ? 1 - ease((progress - 0.012) / 0.142) : 1;
  for (const el of earlyLines) el.style.opacity = early;
  hero.inert = early * fade < 0.025;
  launchButton.inert = !space?.enabled || isGallery;
  launchButton.classList.toggle("rolling", progress > 0.1);
  if (+launchButton.dataset.play !== active) {
    launchButton.dataset.play = active;
    launchButton.ariaLabel = "Дивитися ролик «" + works[active].title + "»";
  }

  hero.style.opacity = fade;
  hero.style.transform = space?.enabled
    ? "translate3d(0," + -23 * (1 - fade) + "px,0)"
    : `perspective(${W}px) translate3d(${-progress * W * 0.18}px,${-H * 0.17 * progress}px,${W * 0.7 * progress}px) rotateY(${progress * -21}deg)`;

  if (space?.enabled) {
    if (force || isGallery !== !wings.inert) setWings(t);
    return;
  }
  $(".shade").style.opacity = fade;
  $(".blade").style.opacity = 1 - ease((progress - 0.22) / 0.28);
  $(".freeze").hidden = progress >= 0.56;
  if (progress < 0.56) slice();
  const width = W + (frameWidth - W) * t,
    height = H + (frameHeight - H) * t;
  const top = t * rootY,
    side = (W - width) * 0.5;
  shot.style.clipPath =
    "inset(" +
    top +
    "px " +
    side +
    "px " +
    Math.max(0, H - top - height) +
    "px " +
    side +
    "px)";
  const portrait = works[active].portrait;
  const ratio = portrait ? 9 / 16 : 16 / 9;
  const fullWidth = Math.max(W, H * ratio);
  const zoom = Math.max(width, height * ratio) / fullWidth;
  const extra = fullWidth * zoom - width;
  const focus =
    active === 0
      ? compact
        ? 0.814 - 0.154 * t
        : W / H < 1.1
          ? 0.75 - 0.12 * t
          : 0.6 - 0.1 * t
      : 0.5;
  const shift = -(focus - 0.5) * extra;
  const lens = $(".optics");
  lens.style.transform =
    "translate3d(" +
    shift +
    "px," +
    (top + height / 2 - H / 2) +
    "px,0) scale(" +
    zoom +
    ")";

  $(".glimmer").style.transform =
    "translate3d(-50%,0,0) scaleX(" + frameWidth / W + ")";
  setWings(t);
}
function moveSlice(e) {
  if (
    space?.enabled ||
    progress > 0.3 ||
    reduced.matches ||
    e.pointerType !== "mouse" ||
    !fine.matches
  )
    return;
  gsap.to(pointer, {
    x: 0.505 + (0.238 * e.clientX) / W,
    y: 0.18 + (0.73 * e.clientY) / H,
    duration: 0.57,
    overwrite: true,
    ease: "power3.out",
    onUpdate() {
      cut = pointer.x;
      shine = pointer.y;
      if (progress < 0.3) slice();
    },
  });
}
const pointer = { x: cut, y: shine };
theatre.addEventListener("pointermove", moveSlice);
for (const node of [hit, wings]) {
  node.addEventListener("pointerdown", (e) => {
    if (!galleryActive() || list.length < 2 || e.button !== 0) return;
    drag = { x: e.clientX, y: e.clientY, t: performance.now() };
    e.target.setPointerCapture(e.pointerId);
  });
  node.addEventListener("pointermove", (e) => {
    if (!drag || !canMove()) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 7) {
      offset = clamp(dx * 0.37, -75, 75);
      $(".center").style.transform = "translate3d(" + offset + "px,0,0)";
      setWings(1, offset * 0.85);
      wakeScene();
    }
  });
  const finish = (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y,
      duration = performance.now() - drag.t;
    drag = null;
    $(".center").style.transform = "";
    setWings(1);
    if (offset && !space?.enabled)
      anim($(".center"), { x: offset }, { x: 0, duration: 0.28 });
    offset = 0;
    wakeScene();
    if (
      e.type === "pointerup" &&
      Math.abs(dx) > Math.abs(dy) &&
      (Math.abs(dx) > 44 ||
        (Math.abs(dx) > 18 && Math.abs(dx) / duration > 0.25))
    ) {
      block = Date.now() + 310;
      step(dx < 0 ? 1 : -1);
    }
  };
  node.addEventListener("pointerup", finish);
  node.addEventListener("pointercancel", finish);
}
function openDialog(dialog) {
  scrollMotion.stop();
  dialog.showModal();
  sync();
  if (dialog !== overlay)
    anim(
      dialog,
      { yPercent: -6, opacity: 0, clipPath: "inset(0 0 70% 0)" },
      { yPercent: 0, opacity: 1, clipPath: "inset(0 0 0% 0)", duration: 0.39 },
    );
  if (dialog === menu)
    anim(
      $$("nav a", menu),
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.045, duration: 0.28 },
    );
}
function hide(dialog) {
  if (dialog.open) {
    gsap.killTweensOf(dialog);
    dialog.close();
    sync();
  }
}
// One history entry per viewing session, including when skipping within the player.
const gate = $(".gate"),
  shutter = $(".filmWipe"),
  blade = $(".filmEdge"),
  lights = $(".houseLights"),
  rails = $$("#player .filmHeading,#player .arrows,#player .treatment");
let entrance, entranceDeadline, controlsTimer;
function gatePose(trigger, origin, targetBox) {
  // Keep the original film proportions. Crop to the actual four corners
  // of the projected monitor, then pull the mask back to the full frame.
  const heroSource = trigger === launchButton || trigger === $(".intro .watch");
  const r =
    origin ||
    (heroSource && !space?.enabled
      ? null
      : (
          trigger?.closest(".screen,.stack") || trigger
        )?.getBoundingClientRect());
  let quad;
  try {
    quad = !origin && (heroSource || trigger === hit) && space?.projectedFace();
  } catch {
    quad = null;
  }
  if (!quad && r?.width && r.height)
    quad = [
      [r.left, r.bottom],
      [r.right, r.bottom],
      [r.right, r.top],
      [r.left, r.top],
    ];
  const box = targetBox || $(".movie").getBoundingClientRect();
  const a = works[selected].portrait ? 9 / 16 : 16 / 9;
  const w = targetBox ? box.width : Math.min(box.width, box.height * a),
    h = w / a;
  if (!targetBox) {
    gate.style.width = w + "px";
    gate.style.height = h + "px";
  }
  if (!quad || !w || !h)
    return { scale: 0.96, opacity: 0, x: 0, y: 0, clipPath: openGate };
  const xx = quad.map((pt) => pt[0]),
    yy = quad.map((pt) => pt[1]);
  const left = Math.min(...xx),
    top = Math.min(...yy),
    right = Math.max(...xx),
    bottom = Math.max(...yy);
  const scale = Math.max((right - left) / w, (bottom - top) / h);
  if (!(scale > 0))
    return { scale: 1, x: 0, y: 0, opacity: 0, clipPath: openGate };
  let focus = 0.5;
  if (selected === 0 && !origin && (heroSource || trigger === hit)) {
    try {
      focus = space?.projectedFocus() ?? (compact ? 0.666 : 0.5);
    } catch {
      focus = compact ? 0.666 : 0.5;
    }
  }
  const x = left - (w * scale - (right - left)) * focus,
    y = (top + bottom - h * scale) * 0.5;
  const path = quad.map(
    ([u, v]) =>
      (((u - x) * 100) / (w * scale)).toFixed(3) +
      "% " +
      (((v - y) * 100) / (h * scale)).toFixed(3) +
      "%",
  );
  return {
    x: x + (w * scale - box.width) / 2 - box.left,
    y: y + (h * scale - box.height) / 2 - box.top,
    scale,
    opacity: 1,
    clipPath: "polygon(" + path.join(",") + ")",
    bounds: {
      left,
      top,
      width: right - left,
      height: bottom - top,
      visibleFrame: { left: x, top: y, width: w * scale, height: h * scale },
    },
  };
}
const openGate = "polygon(0% 100%,100% 100%,100% 0%,0% 0%)";
const resetGate = () => ({
  x: 0,
  y: 0,
  opacity: 1,
  scale: 1,
  clipPath: openGate,
});
// The exit controls never belong to an animation timeline.
const takes = $(".takes"),
  statusFilm = $(".buffer"),
  projection = $(".projection"),
  glowFilm = $("i", lights);
let loadWait = 0,
  filmExit,
  lastPress,
  pendingSeek = null,
  galleryTravel = null;
const secondBlade = blade.cloneNode(false);
gate.append(secondBlade);
const wipeRight = shutter.cloneNode(false);
wipeRight.append(document.createElement("canvas"));
gate.insertBefore(wipeRight, blade);
const parts = [shutter, wipeRight, blade, secondBlade];
// A small pool of glints rides the moving edges. No canvas loop or layout
// work while the player is open, and no new nodes when advancing a film.
function flecks(edgeNode) {
  return Array.from({ length: fine.matches ? 19 : 10 }, (_, i) => {
    const dot = document.createElement("b");
    const seed = (i * 0.618034 + 0.091) % 1;
    dot.style.top = 4 + seed * 92 + "%";

    dot.dataset.depth = (0.28 + ((i * 71) % 37) / 42).toFixed(3);
    edgeNode.append(dot);
    return dot;
  });
}
const sparks = [flecks(blade), flecks(secondBlade)];
const timeLabel = (t) => "0:" + String(Math.floor(t)).padStart(2, "0");
document.addEventListener(
  "pointerdown",
  (e) => {
    lastPress = { x: e.clientX, y: e.clientY, time: performance.now() };
  },
  true,
);
function filmMessage(text = "", retry = false) {
  clearTimeout(loadWait);
  statusFilm.hidden = !text;
  $("span", statusFilm).textContent = text;
  $("button", statusFilm).hidden = !retry;
}
function waitingForFilm() {
  clearTimeout(loadWait);
  loadWait = setTimeout(() => {
    if (!overlay.open || movie.readyState >= 3) return;
    filmMessage("Завантажуємо ролик…");
    loadWait = setTimeout(() => {
      if (overlay.open && movie.readyState < 3)
        filmMessage("Не вдалося завантажити ролик.", true);
    }, 6500);
  }, 1100);
}
movie.addEventListener("waiting", waitingForFilm);
for (const event of ["canplay", "playing"])
  movie.addEventListener(event, () => filmMessage());
movie.addEventListener("error", () => {
  if (overlay.open && movie.hasAttribute("src") && movie.error)
    filmMessage("Не вдалося відкрити відео.", true);
});
$("button", statusFilm).onclick = () => {
  movie.load();
  filmMessage();
  waitingForFilm();
  movie.play().catch(() => {});
};
movie.addEventListener("loadedmetadata", () => {
  if (pendingSeek !== null && overlay.open) {
    movie.currentTime = pendingSeek;
    pendingSeek = null;
  }
});
function markTake() {
  if (!overlay.open) return;
  const n = works[selected].moments.reduce(
    (k, [t], i) => (movie.currentTime + 0.07 >= t ? i : k),
    0,
  );
  if (takes.dataset.mark === String(n)) return;
  takes.dataset.mark = String(n);
  [...takes.children].forEach((el, i) =>
    el.setAttribute("aria-current", String(n === i)),
  );
}
movie.addEventListener("timeupdate", markTake);
function loadNotes(w) {
  pendingSeek = null;
  filmMessage();
  overlay.toggleAttribute("data-wide", !w.portrait);
  overlay.style.setProperty("--reflect", 'url("' + w.poster + '")');
  const meta = $(".filmHeading small");
  const spec = document.createElement("b");
  spec.textContent = (w.portrait ? "9:16" : "16:9") + " · " + w.seconds + " с";
  meta.replaceChildren(spec, "  /  " + w.label);
  $(".treatment .task").textContent = w.task;
  $(".treatment .idea").textContent = w.idea;
  projection.scrollTop = $(".filmNotes").scrollTop = 0;
  delete takes.dataset.mark;
  takes.replaceChildren(
    ...w.moments.map(([time, label], n) => {
      const b = document.createElement("button"),
        photo = new Image();
      photo.alt = "";
      photo.draggable = false;
      photo.src = "media/stills/" + w.id + "-" + n + ".webp";
      const caption = document.createElement("span");
      caption.textContent = label;
      b.append(photo, caption);
      b.setAttribute("aria-label", label + ", " + timeLabel(time));
      b.onclick = () => {
        if (!movie.readyState) pendingSeek = time;
        else movie.currentTime = time;
        movie.play().catch(() => {});
        markTake();
        if (canMove()) {
          const dir = (n - 1) * 4;
          glowFilm.animate(
            [
              { transform: "translate3d(" + dir + "%,1%,0)", opacity: 0.54 },
              { transform: "translate3d(0,0,0)", opacity: 0.28 },
            ],
            { duration: 350, easing: "ease-out" },
          );
          if (projection.scrollTop > 5)
            projection.scrollTo({ top: 0, behavior: "smooth" });
        } else projection.scrollTop = 0;
      };
      return b;
    }),
  );
}
function captureFrame(to, from, box = gate) {
  try {
    if (!from || from.readyState < 2) return false;
    const w = box.width || box.clientWidth,
      h = box.height || box.clientHeight;
    const fit = Math.min(1, (compact ? 720 : 1120) / Math.max(w, h, 1));
    to.width = Math.max(1, Math.round(w * fit));
    to.height = Math.max(1, Math.round(h * fit));
    to.getContext("2d").drawImage(from, 0, 0, to.width, to.height);
    return true;
  } catch {
    return false;
  }
}
function endTransition() {
  clearTimeout(controlsTimer);
  if (!movie.controls) movie.controls = true;
  clearTimeout(entranceDeadline);
  entrance?.kill();
  entrance = null;
  gsap.set(parts, { opacity: 0 });
  gsap.set(sparks.flat(), { opacity: 0 });
}
function settlePlayer() {
  endTransition();
  gsap.set(gate, { ...resetGate(), rotationY: 0, rotationX: 0, rotationZ: 0 });
  gsap.set([...rails, lights, ...takes.children], { opacity: 1, y: 0 });
}
function screenCut(trigger, origin, open) {
  endTransition();
  const { bounds, ...start } = gatePose(trigger, origin),
    w = works[selected];
  overlay.style.setProperty("--spill", colors[selected]);
  if (!canMove() || (open && linkedMovie)) return settlePlayer();
  const preview = $("canvas", shutter),
    twin = $("canvas", wipeRight);
  const fromGallery =
    trigger === hit ||
    trigger === launchButton ||
    trigger === $(".intro .watch");
  const sourceFrame =
    fromGallery && active === selected && source === active ? film : null;
  const sourceOK = open
    ? !origin && captureFrame(preview, sourceFrame)
    : preview.width > 0;
  if (!sourceOK) preview.width = 0;
  twin.width = 0;
  if (sourceOK) {
    twin.width = preview.width;
    twin.height = preview.height;
    twin.getContext("2d").drawImage(preview, 0, 0);
  }
  for (const layer of [shutter, wipeRight])
    layer.style.backgroundImage = 'url("' + w.poster + '")';
  const rect =
    bounds ||
    origin ||
    (fromGallery && trigger !== hit
      ? launchButton
      : trigger
    )?.getBoundingClientRect();
  const pressed =
    open &&
    rect?.width > 0 &&
    lastPress &&
    lastPress.x >= rect.left - 2 &&
    lastPress.x <= rect.left + rect.width + 2 &&
    lastPress.y >= rect.top - 2 &&
    lastPress.y <= rect.top + rect.height + 2 &&
    performance.now() - lastPress.time < 800;
  // Hit-test the visible window, then map the split into the entire
  // uncropped movie, including the off-centre hero cover.
  const imageRect = bounds?.visibleFrame || rect;
  const point = pressed
    ? clamp((lastPress.x - imageRect.left) / imageRect.width, 0.04, 0.96)
    : bounds?.visibleFrame
      ? (rect.left + rect.width * 0.5 - imageRect.left) / imageRect.width
      : 0.52;
  const pointY = pressed
    ? clamp((lastPress.y - imageRect.top) / Math.max(1, imageRect.height), 0, 1)
    : 0.5;
  const slope = (8 * gate.clientHeight) / Math.max(1, gate.clientWidth);
  // The two illuminated edges use the same slope as the actual matte.
  const gateWidth = gate.clientWidth;
  const seam = point * 100 + slope * (2 * pointY - 1);
  const edge = (x, left) =>
    "polygon(" +
    (left ? "-60%" : "160%") +
    " 0%," +
    (x + slope) +
    "% 0%," +
    (x - slope) +
    "% 100%," +
    (left ? "-60%" : "160%") +
    " 100%)";
  const cut = open ? 0.077 : 0,
    dur = open ? 0.403 : 0.27;
  // Let the moving picture clear the captions before bringing them up.
  const reveal = compact || innerHeight < 580 ? 0.37 : 0.315;
  entrance = gsap.timeline({
    defaults: { overwrite: "auto", ease: "power3.out" },
  });
  if (open) {
    // Keep the native scrubber out of the moving slit. The close and
    // back buttons are outside this surface and remain live throughout.
    movie.controls = false;
    const showControls = () => {
      movie.controls = true;
      clearTimeout(controlsTimer);
    };
    controlsTimer = setTimeout(showControls, 520);
    entrance.call(showControls, [], 0.433);
    gsap.set([...rails, ...takes.children], { opacity: 0 });
    entrance
      .fromTo(lights, { opacity: 0 }, { opacity: 1, duration: 0.32 }, 0)
      .fromTo(
        gate,
        {
          ...start,
          rotationY: 0,
          rotationX: 0,
        },
        {
          ...resetGate(),
          rotationY: 0,
          rotationX: 0,
          duration: 0.485,
          ease: "power2.inOut",
        },
        0,
      )
      .fromTo(
        rails,
        { y: 17, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.035, duration: 0.245 },
        reveal,
      );
  } else {
    gsap.set(gate, { ...resetGate(), rotationY: 0, rotationX: 0 });
    gsap.set([...rails, lights], { opacity: 1, y: 0 });
  }
  const seamColor = [
    "#ffb975",
    "#90d4ff",
    "#ffe7a0",
    "#ffe869",
    "#ffc994",
    "#ffe7aa",
    "#ffda9a",
    "#ffb861",
    "#e6ffad",
    "#ffcf97",
    "#ffb26e",
  ][selected];
  // The luminous seam splits into two shutters at the actual press point.
  for (const [face, edgeNode, left] of [
    [shutter, blade, true],
    [wipeRight, secondBlade, false],
  ]) {
    const end = left ? -slope - 1 : 101 + slope;
    const dir = left ? -1 : 1,
      points = sparks[left ? 0 : 1];
    // The blade itself is as wide as the gate, so xPercent is the seam.
    entrance
      .fromTo(
        face,
        { opacity: 1, clipPath: edge(seam + (left ? 0.18 : -0.18), left) },
        { clipPath: edge(end, left), duration: dur, ease: "power2.inOut" },
        cut,
      )
      .fromTo(
        edgeNode,
        { xPercent: seam, opacity: 0 },
        { xPercent: end, duration: dur, ease: "power2.inOut" },
        cut,
      )
      .to(
        edgeNode,
        { opacity: 1, duration: 0.062, ease: "power2.out", overwrite: false },
        cut,
      )
      .to(
        edgeNode,
        { opacity: 0, duration: 0.11, overwrite: false },
        cut + dur - 0.115,
      );
    if (open) {
      points.forEach((dot, i) => {
        const depth = +dot.dataset.depth,
          dist = Math.min(134, gateWidth * 0.19) * depth;
        dot.style.left =
          (0.5 - parseFloat(dot.style.top) / 100) * slope * 2 + "%";
        dot.style.background =
          i % 4 === 0 ? "#dcff71" : i % 3 === 0 ? "#fff" : seamColor;
        const launch = cut + 0.02 + (i % 5) * 0.013;
        entrance
          .fromTo(
            dot,
            { opacity: 0, x: 0, y: 0, scale: 0.58 },
            {
              opacity: 0.97,
              scale: depth * 1.44,
              duration: 0.068,
              ease: "power2.out",
            },
            launch,
          )
          .to(
            dot,
            {
              x: -dir * dist,
              y: (i % 2 ? 1 : -1) * (6 + depth * 24),
              duration: 0.32,
              ease: "power1.out",
            },
            launch,
          )
          .to(dot, { opacity: 0, duration: 0.19 }, launch + 0.12);
      });
    }
  }
  entrance
    .fromTo(
      glowFilm,
      {
        xPercent: (point - 0.5) * 55,
        yPercent: (pointY - 0.5) * 30,
        opacity: 0.72,
      },
      { xPercent: 0, yPercent: 0, opacity: 0.28, duration: 0.64 },
      0,
    )
    .fromTo(
      takes.children,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.24, stagger: 0.044 },
      open ? reveal + 0.018 : 0.08,
    )
    .set(parts, { opacity: 0 }, cut + dur);
  // If the animation driver is interrupted, leave the native controls and
  // case notes visible. Dismissal does not use this timer.
  entranceDeadline = setTimeout(() => {
    if (
      overlay.open &&
      entrance &&
      !entrance.paused() &&
      entrance.progress() < 1
    )
      settlePlayer();
  }, 1250);
}
new ResizeObserver(() => {
  if (!overlay.open) return;
  gatePose(lastTrigger);
}).observe($(".movie"));
function play(i, trigger, fromHistory = false, origin) {
  if (!works[i]) return;
  filmExit?.remove();
  filmExit = null;
  if (overlay.open) {
    // Preserve the outgoing picture before switching the media source.
    const still = $("canvas", shutter);
    if (
      !canMove() ||
      works[selected].portrait !== works[i].portrait ||
      !captureFrame(still, movie)
    )
      still.width = 0;
  }
  selected = i;
  const w = works[i],
    opening = !overlay.open;
  if (opening) {
    linkedMovie = fromHistory;
    lastTrigger = trigger;
    galleryTravel = trigger === hit && galleryActive() ? travel : null;
    returnFocus =
      !fromHistory && document.activeElement instanceof HTMLButtonElement
        ? document.activeElement
        : trigger;
    $$("#player .prev,#player .next").forEach(
      (b) => (b.hidden = list.length < 2 && list.includes(i)),
    );
  }
  $("#movieTitle").textContent = w.title;
  loadNotes(w);
  movie.poster = w.poster;
  if (opening) {
    openDialog(overlay);
    hasEntry = !fromHistory;
    if (hasEntry) history.pushState({ movie: true }, "", "#film-" + w.id);
  } else history.replaceState({ movie: true }, "", "#film-" + w.id);
  document.dispatchEvent(new CustomEvent("work-open", { detail: w.id }));
  movie.src = w.video;
  markTake();
  waitingForFilm();
  movie.play().catch(() => {});
  try {
    screenCut(trigger, origin, opening);
  } catch {
    settlePlayer();
  }
}
// The return shot is a non-interactive, short-lived photograph. Release
// the native modal and the scroll lock before driving any exit animation.
function flyBack(still, box) {
  const to = gatePose(lastTrigger, undefined, box);
  if (!to.opacity || !box.width || !box.height) return;
  const plane = document.createElement("div");
  plane.className = "filmExit";
  plane.inert = true;
  plane.setAttribute("aria-hidden", "true");
  plane.append(still);
  document.body.append(plane);
  filmExit = plane;
  Object.assign(still.style, {
    left: box.left + "px",
    top: box.top + "px",
    width: box.width + "px",
    height: box.height + "px",
    backgroundImage: 'url("' + works[selected].poster + '")',
  });
  const clean = () => {
    plane.remove();
    if (filmExit === plane) filmExit = null;
  };
  setTimeout(clean, 420);
  plane.animate([{ background: "#07090bee" }, { background: "transparent" }], {
    duration: 260,
    fill: "forwards",
  });
  const anim = still.animate(
    [
      { transform: "none", opacity: 1, clipPath: openGate },
      {
        transform:
          "translate3d(" +
          to.x +
          "px," +
          to.y +
          "px,0) scale(" +
          to.scale +
          ")",
        clipPath: to.clipPath,
        opacity: 0.9,
        offset: 0.76,
      },
      {
        transform:
          "translate3d(" +
          to.x +
          "px," +
          to.y +
          "px,0) scale(" +
          to.scale +
          ")",
        clipPath: to.clipPath,
        opacity: 0,
      },
    ],
    { duration: 320, easing: "cubic-bezier(.32,.01,.23,1)", fill: "forwards" },
  );
  anim.onfinish = clean;
  anim.oncancel = clean;
}
function closeFilm(fromHistory = false, done) {
  if (!overlay.open) return;
  const opener = returnFocus,
    linked = linkedMovie,
    entry = hasEntry;
  const back = !done && !fromHistory && !linked && entry;
  const animate =
    back &&
    canMove() &&
    (!entrance || entrance.time() > 0.42) &&
    projection.scrollTop < 8;
  const box = animate ? gate.getBoundingClientRect() : null;
  const snapshot = animate ? document.createElement("canvas") : null;

  // No WebGL calls, history calls, or GSAP callbacks can prevent dismiss.
  overlay.close();
  const shotReady = snapshot && captureFrame(snapshot, movie, box);
  hasEntry = linkedMovie = false;
  returnFocus = null;
  movie.pause();
  movie.removeAttribute("src");
  movie.load();
  filmMessage();
  pendingSeek = null;
  const restore = () =>
    requestAnimationFrame(() => {
      if (
        document.activeElement === document.body &&
        !document.querySelector("dialog[open]") &&
        document.body.classList.contains("keys") &&
        opener?.isConnected &&
        !opener.closest("[inert]")
      )
        opener.focus({ preventScroll: true });
    });
  if (done) {
    history.replaceState(null, "", "#contact");
    requestAnimationFrame(done);
  } else if (back) {
    if (document.body.classList.contains("keys"))
      window.addEventListener("popstate", restore, { once: true });
    history.back();
  } else {
    if (!fromHistory)
      history.replaceState(
        null,
        "",
        linked ? "#work" : location.pathname + (galleryActive() ? "#work" : ""),
      );
    restore();
  }
  endTransition();
  const rotated =
    galleryTravel !== null && Math.abs(galleryTravel - travel) > 2;
  galleryTravel = null;
  if (!done && ((linked && !fromHistory) || rotated)) {
    go("work", true);
    refresh(true);
  }
  if (rotated && !done) {
    // The browser can restore an offset saved in the previous orientation.
    const align = () =>
      requestAnimationFrame(() => {
        if (!overlay.open && Math.abs(scrollY - travel) > 1) {
          go("work", true);
          refresh(true);
        }
      });
    if (back) window.addEventListener("popstate", align, { once: true });
    else align();
  }
  if ((galleryActive() || linked) && list.includes(selected))
    choose(selected, false);
  sync();
  wakeScene();
  if (shotReady) {
    try {
      space?.update(lensY, true);
      flyBack(snapshot, box);
    } catch {
      filmExit?.remove();
    }
  }
}
$(".backFilm").onclick = () => closeFilm();
$(".movie").addEventListener("click", (e) => {
  if (e.target === $(".movie")) closeFilm();
});
overlay.addEventListener("click", (e) => {
  if (e.target === overlay || e.target === projection) closeFilm();
});
overlay.addEventListener("pointermove", (e) => {
  if (
    e.pointerType !== "mouse" ||
    !canMove() ||
    !overlay.open ||
    entrance?.isActive()
  )
    return;
  gsap.to(glowFilm, {
    xPercent: (e.clientX / innerWidth - 0.5) * 21,
    yPercent: (e.clientY / innerHeight - 0.5) * 18,
    duration: 0.54,
    ease: "power2.out",
    overwrite: true,
  });
});

for (const dialog of $$("dialog")) {
  const close = () => (dialog === overlay ? closeFilm() : hide(dialog));
  $(".close", dialog).onclick = close;
  dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    close();
  });
}
function skip(d) {
  let l = list.includes(selected) ? list : all;
  play(l[(l.indexOf(selected) + d + l.length) % l.length]);
}
$("#player .prev").onclick = () => skip(-1);
$("#player .next").onclick = () => skip(1);
$$("[data-play]").forEach(
  (b) => (b.onclick = () => play(Number(b.dataset.play), b)),
);
document.addEventListener("keydown", (e) => {
  if (
    e.target.matches("input,textarea,video,select") ||
    menu.open ||
    index.open
  )
    return;
  let d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
  if (!d) return;
  if (overlay.open) skip(d);
  else if (galleryActive()) step(d);
});
let copyTimer;
$("#copy").onclick = async () => {
  const el = $("#copy"),
    url = new URL(workPath(works[selected]), location.origin).href;
  try {
    await navigator.clipboard.writeText(url);
    el.firstChild.nodeValue = "Скопійовано ";
    clearTimeout(copyTimer);
    copyTimer = setTimeout(
      () => (el.firstChild.nodeValue = "Копіювати посилання "),
      1900,
    );
  } catch {
    prompt("Посилання на роботу", url);
  }
};
$("#burger").onclick = () => openDialog(menu);
// Work in document pixels. Native sticky sections, focus and scroll
// restoration keep the same coordinate system as the camera and GSAP.
const scrollMotion = (() => {
  const position = { y: 0 };
  let tween = null,
    destination = 0,
    previous = 0,
    navigating = false;
  const limit = () =>
    Math.max(0, document.documentElement.scrollHeight - innerHeight);
  const stop = () => {
    tween?.kill();
    tween = null;
    navigating = false;
  };
  function drive(target, duration, anchor) {
    stop();
    previous = position.y = scrollY;
    destination = target;
    if (Math.abs(target - previous) < 0.25) return;
    navigating = anchor;
    tween = gsap.to(position, {
      y: target,
      duration,
      ease: anchor ? "power2.inOut" : "power2.out",
      onUpdate() {
        // Yield immediately if focus, a browser gesture or scrollbar
        // took over between two animation frames.
        if (Math.abs(scrollY - previous) > 2) return stop();
        previous = position.y;
        window.scrollTo(0, previous);
      },
      onComplete() {
        tween = null;
        navigating = false;
      },
    });
  }
  function wheel(e) {
    if (navigating) stop();
    if (
      !e.cancelable ||
      e.defaultPrevented ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      e.shiftKey ||
      !e.deltaY ||
      Math.abs(e.deltaX) > Math.abs(e.deltaY) ||
      document.querySelector("dialog[open]") ||
      e.target.closest?.(
        "textarea,select,input,[contenteditable],video[controls]",
      )
    ) {
      stop();
      return;
    }
    const delta =
      e.deltaY * (e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? innerHeight : 1);
    const y = scrollY,
      bottom = limit();
    if ((y <= 0 && delta < 0) || (y >= bottom && delta > 0)) return stop();
    e.preventDefault();
    const from = tween && (destination - y) * delta > 0 ? destination : y;
    // Preserve the trackpad's own deceleration. Bigger notches have a
    // longer tail. A reversal always starts at the visible position.
    drive(
      clamp(from + delta, 0, bottom),
      0.092 + 0.25 * ease(Math.abs(delta) / 102),
      false,
    );
  }
  function listen() {
    stop();
    window.removeEventListener("wheel", wheel);
    if (fine.matches && !reduced.matches)
      window.addEventListener("wheel", wheel, { passive: false });
  }
  for (const type of [
    "pointerdown",
    "touchstart",
    "keydown",
    "popstate",
    "pagehide",
  ])
    window.addEventListener(type, stop, { capture: true, passive: true });
  document.addEventListener("visibilitychange", stop);
  reduced.addEventListener("change", listen);
  fine.addEventListener("change", listen);
  listen();
  return {
    stop,
    get active() {
      return !!tween;
    },
    to(y, instant) {
      stop();
      const target = clamp(y, 0, limit());
      if (instant || !canMove()) return window.scrollTo(0, target);
      const screens = Math.abs(scrollY - target) / Math.max(innerHeight, 1);
      drive(target, 0.34 + 0.62 * (1 - Math.exp(-screens * 0.5)), true);
    },
  };
})();

function go(id, instant = false) {
  // Shareable viewpoints in the same continuous scroll track.
  detailTime = viewpoints[id] ?? null;
  if (detailTime !== null) {
    sceneIndex = id === "lake" ? 2 : 1;
    const t = detailTime;
    scrollMotion.to(
      benchStart + (reduced.matches ? 0 : benchTravel * shotPosition(t)),
      instant,
    );
    if (reduced.matches) direct(benchStart, 1);
    return;
  }
  const target = document.getElementById(id);
  if (!target) return;
  const anchor = ["work", "top", "approach"].includes(id);
  const y =
    id === "work"
      ? travel
      : id === "approach"
        ? benchStart
        : target.getBoundingClientRect().top +
          scrollY -
          (anchor ? 0 : $("#head").offsetHeight - 1);
  scrollMotion.to(y, instant);
}
$$('a[href^="#"]').forEach((a) =>
  a.addEventListener("click", (e) => {
    e.preventDefault();
    hide(menu);
    const id = a.hash.slice(1);
    if (location.hash !== a.hash) history.pushState(null, "", a.hash);
    go(id);
  }),
);
function route(first = false) {
  // Bookmarks from the previous public homepage.
  const hash = location.hash.slice(1),
    id = hash === "questions" ? "faq" : hash === "main" ? "top" : hash === "brief" ? "contact" : hash,
    filmId = works.findIndex((w) => "film-" + w.id === id);
  if (filmId >= 0) {
    if (!overlay.open) {
      resetList();
      go("work", true);
      progress = 1;
      choose(filmId, false);
      play(filmId, hit, true);
      hasEntry = Boolean(history.state?.movie);
    }
    return;
  }
  if (overlay.open) closeFilm(true);
  if ((first && id) || viewpoints[id] != null) go(id, true);
}
window.addEventListener("popstate", () => route());

// A cold WebKit navigation may position the view before the final media
// layout, especially in reduced motion. Recheck the target once on first
// load, without overriding a gesture or a restored nonzero position.
const initialHash = location.hash;
if (
  ["#work", "#approach", "#paris", "#boutique", "#lake"].includes(initialHash)
) {
  const input = new AbortController();
  const cancel = () => input.abort();
  for (const event of ["pointerdown", "touchstart", "wheel", "keydown"])
    addEventListener(event, cancel, { signal: input.signal, passive: true });
  addEventListener(
    "pageshow",
    (event) => {
      if (event.persisted) return cancel();
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const id = initialHash.slice(1);
          const freshView =
            viewpoints[id] != null &&
            performance.getEntriesByType("navigation")[0]?.type === "navigate";
          if (
            !input.signal.aborted &&
            location.hash === initialHash &&
            (scrollY < 1 || freshView)
          ) {
            layout();
            go(id, true);
            refresh(true);
          }
          cancel();
        }),
      );
    },
    { once: true },
  );
}
// The alpine exit, three sets and the return to services use document pixels.
const bench = $(".bench"),
  takeCopy = $(".takeCopy"),
  takeLabels = $$(".takeLabel > *"),
  takesUI = $(".takeControls"),
  takeText = $$(".directions>div"),
  takeButtons = $$(".takeTrack button"),
  playline = $(".takeTrack i"),
  plates = $(".plates");
const stylesOfFilm = ["Студійна зйомка", "Кіно", "Сюрреалізм"];
let benchStart,
  benchTravel,
  sceneIndex = 0,
  lastSet = -1,
  direction = null,
  previousQ = -1,
  lastWidth = 0,
  lastHeight = 0,
  wasLow = false,
  currentTake = 0;
// Allocate extra document distance only between the spray and the label.
// Both DOM and WebGL use this same reversible map. No extra scroll listener.
let streetTravel = 22;
const atSet = [0, 0.45, 0.86];
function shotPosition(time) {
  return (
    (325 * time + streetTravel * ease((time - 0.242) / 0.171)) /
    (325 + streetTravel)
  );
}
function shotTime(y) {
  const d =
    clamp((y - benchStart) / Math.max(1, benchTravel)) * (325 + streetTravel);
  if (d <= 0.242 * 325) return d / 325;
  if (d >= 0.413 * 325 + streetTravel) return (d - streetTravel) / 325;
  // Newton's method, with the derivative bounded below by 325.
  let t = d / (325 + streetTravel);
  for (let i = 0; i < 4; i++) {
    const u = clamp((t - 0.242) / 0.171);
    t -=
      (325 * t + streetTravel * ease(u) - d) /
      (325 + (streetTravel * 6 * u * (1 - u)) / 0.171);
  }
  return t;
}
const viewpoints = Object.freeze({
  __proto__: null,
  paris: 0.325,
  boutique: 0.371,
  lake: 0.67,
});
let detailTime = null;
function direct(y, q) {
  const low = reduced.matches;
  const t = low ? (detailTime ?? atSet[sceneIndex]) : shotTime(y);
  // Avoid writing the offscreen controls on every hero and pricing frame.
  if (
    t === currentTake &&
    lastSet !== -1 &&
    W === lastWidth &&
    H === lastHeight &&
    q === previousQ &&
    low === wasLow
  )
    return;
  previousQ = q;
  lastWidth = W;
  lastHeight = H;
  wasLow = low;
  currentTake = t;
  const index = t < 0.273 ? 0 : t < 0.651 ? 1 : 2;
  if (index !== lastSet) {
    lastSet = index;
    bench.dataset.scene = index;
    takeLabels.forEach((el, j) => {
      el.hidden = j !== index;
    });
    takeButtons.forEach((b, j) => {
      b.setAttribute("aria-pressed", String(index === j));
      takeText[j].setAttribute("aria-hidden", String(index !== j));
    });
  }
  // Composed stills also make the detail views accessible without WebGL.
  const streetView = t >= 0.281 && t <= 0.389;
  const lakeView = t >= 0.64 && t <= 0.699;
  const plate = streetView ? (t < 0.352 ? 3 : 5) : lakeView ? 4 : index;
  if (plates.dataset.set !== String(plate)) plates.dataset.set = plate;

  const ready = low || q > 0.61;
  bench.inert = !ready;
  bench.classList.toggle("docked", ready);
  bench.classList.toggle("ready", low || q > 0.08);
  const show = low ? 1 : ease((q - 0.53) / 0.35);
  const tall = W < H;
  const directIn =
    index === 1 ? t - (tall ? 0.428 : 0.396) : t - (tall ? 0.682 : 0.661);
  const cast =
    index === 0
      ? 1 - ease((t - (tall ? 0.121 : 0.186)) / (tall ? 0.056 : 0.064))
      : index === 1
        ? ease(directIn / (tall ? 0.022 : 0.051)) *
          (1 - ease((t - (tall ? 0.553 : 0.578)) / 0.073))
        : ease(directIn / 0.09);
  const windows = ease((t - 0.252) / 0.062) * (1 - ease((t - 0.38) / 0.056));
  const lake = ease((t - 0.581) / 0.075) * (1 - ease((t - 0.681) / 0.063));
  const detail = Math.max(windows, lake);
  takeCopy.style.opacity = low
    ? +(detailTime === null)
    : show *
      (tall
        ? cast
        : 1 -
          Math.max(
            ease((t - 0.205) / 0.055) * (1 - ease((t - 0.389) / 0.055)),
            lake,
          ));
  const blockCopy = +takeCopy.style.opacity < 0.65;
  if (blockCopy !== takeCopy.inert) takeCopy.inert = blockCopy;
  bench.style.setProperty(
    "--veil",
    (low ? 1 : ease((q - 0.41) / 0.39)) * (1 - 0.7 * detail),
  );
  takesUI.style.opacity = show;
  plates.style.opacity = low ? 1 : ease((q - 0.09) / 0.36);
  takeText.forEach((el, i) => {
    const f = low ? 1 : cast;
    el.style.opacity = i === index ? (tall ? 1 : f) : 0;
    el.style.transform = "translate3d(0," + (1 - f) * 18 + "px,0)";
  });
  playline.style.transform =
    "translate3d(" +
    Math.min(2, t < 0.45 ? t / 0.45 : 1 + (t - 0.45) / 0.41) * 100 +
    "%,0,0)";
}
for (const btn of $$(".takeLabel button")) {
  btn.addEventListener("click", () => {
    const name = btn.dataset.view;
    if (btn.matches(":focus-visible"))
      takeButtons[lastSet].focus({ preventScroll: true });
    history.replaceState(history.state, "", "#" + name);
    go(name);
  });
}
takeButtons.forEach((btn, i) =>
  btn.addEventListener("click", () => {
    if (viewpoints[location.hash.slice(1)] != null)
      history.replaceState(history.state, "", "#approach");
    detailTime = null;
    sceneIndex = i;
    if (reduced.matches) direct(scrollY, 0);
    else
      scrollMotion.to(
        benchStart + benchTravel * shotPosition(atSet[i]),
        !canMove(),
      );
  }),
);
$(".takeBrief").onclick = () => {
  direction = lastSet;
  if (!subjectChosen) form.elements.subject.selectedIndex = 0;
  updateForm();
  if (location.hash !== "#contact") history.pushState(null, "", "#contact");
  go("contact");
};
const serviceWorks = [8, 5, 2];
const art = $(".stackArt");
serviceWorks.forEach((n, i) => {
  const img = document.createElement("img");
  img.src = i === 1 ? works[n].poster : "media/still-" + n + ".jpg";
  img.alt = "";
  img.loading = "lazy";
  img.style.clipPath = i ? "inset(0 100% 0 0)" : "none";
  art.append(img);
});
let service = 0;
function expand(el, yes) {
  const b = $("button", el);
  b.setAttribute("aria-expanded", yes);
  b.nextElementSibling.inert = !yes;
}
const choices = $$(".choices article");
$(".sample").onclick = () => play(serviceWorks[service], $(".sample"));
choices.forEach((el, i) => {
  $("button", el).onclick = () => {
    if (service === i) return;
    service = i;
    wakeScene();
    choices.forEach((a, k) => expand(a, i === k));
    const img = art.children[i];
    [...art.children].forEach((a) => (a.style.zIndex = 0));
    img.style.zIndex = 1;
    gsap.killTweensOf(img);
    if (canMove())
      anim(
        img,
        { scale: 1.1, clipPath: "polygon(0% 0%, 0% 0%, -25% 100%, 0% 100%)" },
        {
          scale: 1,
          clipPath: "polygon(0% 0%, 125% 0%, 100% 100%, 0% 100%)",
          duration: 0.55,
        },
      );
    else gsap.set(img, { clipPath: "none", scale: 1 });
    $(".sample span:last-child").textContent = title(serviceWorks[i]);
  };
  $("a", el).addEventListener("click", () => {
    form.elements.subject.selectedIndex = i;
    subjectChosen = true;
    if (reference !== null && subjectFor(reference) !== i) reference = null;
    updateForm();
  });
});
const offers = [
  [
    ["10–15 секунд", 5000, "Показати продукт або пропозицію", [1]],
    ["20–30 секунд", 10000, "Розповісти історію бренду", [2]],
  ],
  [
    ["Два акценти", 9000, "Два ролики по 10–15 с", [1, 1]],
    ["Запуск", 13000, "20–30 с і коротка версія 10–15 с", [2, 1]],
    ["Кампанія", 18000, "20–30 с і два ролики по 10–15 с", [2, 1, 1]],
    ["Серія", 26000, "Три ролики по 20–30 с", [2, 2, 2]],
  ],
];
const extraFormat = 4000;
const money = (value) => value.toLocaleString("uk-UA") + " грн";
const ratios = ["9:16", "16:9", "9:16 і 16:9"];
const total = (offer, aspect) =>
  offer[1] + (aspect === 2 ? extraFormat * offer[3].length : 0);
let currentPricing = -1,
  reference = null,
  selection = null,
  aspect = 0;
const prices = $$(".prices .tabs button");
const editor = $(".editOrder");
const formatPicker = $(".formats");
const editPicker = formatPicker.cloneNode(true);
editPicker.setAttribute("aria-label", "Формат у заявці");
$(".formatSlot").append(editPicker);
function markRatio(group, index) {
  $$("button", group).forEach((b, i) =>
    b.setAttribute("aria-pressed", i === index),
  );
}
function description(offer, format) {
  const [name, , desc, clips] = offer;
  return (
    (clips.length === 1 ? "Ролик " + name : "Пакет «" + name + "» — " + desc) +
    ", " +
    ratios[format] +
    ", від " +
    money(total(offer, format))
  );
}
function chooseOffer(offer) {
  selection = { offer, aspect };
  updateForm();
  if (location.hash !== "#contact") history.pushState(null, "", "#contact");
  if (document.body.classList.contains("keys"))
    $("#briefTitle").focus({ preventScroll: true });
  go("contact");
}
function priceRows(switchList = false) {
  const pack = currentPricing === 1;
  $(".surcharge").textContent =
    aspect === 2
      ? "Враховано +" + money(extraFormat) + " за кожен ролик."
      : "Другий формат — ще " + money(extraFormat) + " за ролик.";
  $(".offers").replaceChildren(
    ...offers[currentPricing].map((offer) => {
      const [name, , desc, cuts] = offer;
      const b = document.createElement("button");
      b.className = "offer";
      b.setAttribute(
        "aria-label",
        "Обговорити — " + description(offer, aspect),
      );
      const frames = cuts.map((k) => '<i class="cut-' + k + '"></i>').join("");
      b.innerHTML =
        '<span class="clipLength" aria-hidden="true">' +
        frames +
        "</span><strong>" +
        name +
        "</strong><small>" +
        desc +
        '</small><span class="num">від <b>' +
        total(offer, aspect).toLocaleString("uk-UA") +
        '</b> грн</span><span class="disc"><svg><use href="#ne"/></svg></span>';
      b.onclick = () => chooseOffer(offer);
      return b;
    }),
  );
  $(".terms").textContent = pack
    ? "Одна кампанія для одного бренду, одна спільна хвиля правок. Термін узгодимо окремо."
    : "3–10 днів на ролик. Точну суму погодимо до початку роботи.";
  if (switchList)
    anim(
      ".offer",
      { opacity: 0.36, y: 7 },
      {
        y: 0,
        opacity: 1,
        duration: 0.21,
        stagger: 0.022,
        clearProps: "opacity,transform",
      },
    );
}
function setPrice(n) {
  if (currentPricing === n) return;
  const first = currentPricing < 0;
  currentPricing = n;
  wakeScene();
  prices.forEach((b, i) => b.setAttribute("aria-pressed", i === n));
  priceRows(!first);
}
function setAspect(i) {
  if (i === aspect) return;
  aspect = i;
  markRatio(formatPicker, i);
  priceRows();
  anim(
    ".offer .num",
    { opacity: 0.32, y: 3 },
    { opacity: 1, y: 0, duration: 0.17, clearProps: "opacity,transform" },
  );
}
prices.forEach((b, i) => (b.onclick = () => setPrice(i)));
$$("button", formatPicker).forEach((b, i) => (b.onclick = () => setAspect(i)));
$$("button", editPicker).forEach(
  (b, i) =>
    (b.onclick = () => {
      if (!selection || selection.aspect === i) return;
      selection.aspect = i;
      setAspect(i);
      updateForm();
    }),
);
$(".editOrder a").addEventListener(
  "click",
  () => {
    if (!selection) return;
    setPrice(selection.offer[3].length === 1 ? 0 : 1);
    setAspect(selection.aspect);
    if (document.body.classList.contains("keys"))
      prices[currentPricing].focus({ preventScroll: true });
  },
  true,
);
setPrice(0);
const faq = [
  [
    "Що потрібно для старту?",
    "Опишіть продукт, аудиторію і майданчик, де вийде реклама. Додайте логотип, фото або рендери й кілька прикладів, які вам подобаються.",
  ],
  [
    "А якщо ще немає сценарію?",
    "Розкажіть, що має запам’ятати глядач. Ми запропонуємо ідею, напишемо сценарій і покажемо ключові кадри до початку виробництва.",
  ],
  [
    "Скільки коштує ролик?",
    "Від 5 000 грн за 10–15 секунд або від 10 000 грн за 20–30 секунд. Пакети стартують від 9 000 грн. Узгодимо точну суму, коли визначимо обсяг роботи.",
  ],
  [
    "Коли отримаю готове відео?",
    "Один ролик зазвичай займає від 3 до 10 днів залежно від складності. Для серії складаємо окремий графік.",
  ],
  [
    "Скільки правок входить у вартість?",
    "Одна хвиля правок. Зберіть коментарі в один список. Якщо знадобляться ще зміни, погодимо доплату до їх внесення.",
  ],
  [
    "Можна працювати з рендерами?",
    "Так. Для архітектурного ролика беремо ваші матеріали. Узгоджуємо ракурси, рух камери та деталі будинку, які мають залишитися без змін.",
  ],
  [
    "Як отримати відео у двох форматах?",
    "До старту обираємо вертикальний 9:16 або горизонтальний 16:9. Якщо потрібні обидва, доплата за другий формат — 4 000 грн за ролик. Нові версії оцінюємо окремо.",
  ],
];
faq.forEach(([q, a], i) => {
  const el = document.createElement("article");
  el.innerHTML =
    '<button aria-expanded="false" aria-controls="a' +
    i +
    '">' +
    q +
    '<i></i></button><div id="a' +
    i +
    '" inert><div><p>' +
    a +
    "</p></div></div>";
  $(".questions").append(el);
  $("button", el).onclick = () => {
    const open = $("button", el).getAttribute("aria-expanded") === "true";
    space?.answer(open ? -1 : i);
    $$(".questions article").forEach((other) =>
      expand(other, !open && el === other),
    );
  };
});
const form = $("form");
const statusLine = $("#draftStatus");
const defaultNote = statusLine.textContent;
const manualField = $("#manualCopy");
let draftText = "",
  resetCopy;
function updateForm() {
  form.dataset.work = reference === null ? "" : works[reference].id;
  const area = $("#reference");
  area.replaceChildren();
  const chip = (text, remove) => {
    const b = document.createElement("button");
    b.type = "button";
    b.ariaLabel = "Прибрати " + text;
    b.innerHTML = "<span></span><svg><use href='#cross'/></svg>";
    b.firstChild.textContent = text;
    area.append(b);
    b.onclick = () => {
      remove();
      updateForm();
      if (document.body.classList.contains("keys"))
        (area.firstChild || form.elements.subject).focus({
          preventScroll: true,
        });
    };
  };
  if (direction !== null)
    chip("Подача — " + stylesOfFilm[direction], () => {
      direction = null;
    });
  if (reference !== null)
    chip("Приклад — " + title(reference), () => (reference = null));
  editor.hidden = !selection;
  if (selection) {
    const { offer, aspect: format } = selection;
    const [name, , , cuts] = offer;
    chip(
      (cuts.length === 1 ? "Ролик " + name : "Пакет «" + name + "»") +
        " · від " +
        money(total(offer, format)),
      () => (selection = null),
    );
    markRatio(editPicker, format);
  }
  wakeScene();
  const pic = reference;
  $("#chooseExample span").textContent =
    reference === null ? "Обрати приклад" : "Змінити приклад";
  const src =
    pic === null
      ? "media/evening.webp"
      : works[pic].portrait
        ? works[pic].poster
        : "media/still-" + pic + ".jpg";
  const print = $(".scene img");
  $(".viewfinder").classList.toggle("empty", pic === null);
  if (print.getAttribute("src") !== "/" + src) {
    print.src = "/" + src;
    if (canMove() && !space?.enabled)
      anim(
        print,
        { clipPath: "polygon(0 0,0 0,-30% 100%,0 100%)" },
        {
          clipPath: "polygon(0 0,130% 0,100% 100%,0 100%)",
          duration: 0.58,
          clearProps: "clipPath",
        },
      );
  }
  updateDraft();
}
const examples = [
  "Що за продукт і для кого? Можна додати посилання.",
  "Що запускаєте та в якій соцмережі?",
  "Який об’єкт показати? Додайте посилання на рендери, якщо є.",
  "Який ролик ви уявляєте? Можна додати посилання.",
];
const ideaField = form.elements.idea;
function fitIdea() {
  // Grow only as lines are added, keeping Send within reach on small phones.
  if (CSS.supports("field-sizing", "content")) return;
  ideaField.style.height = "auto";
  const limit = Math.min(212, innerHeight * 0.25);
  ideaField.style.height = Math.min(limit, ideaField.scrollHeight + 2) + "px";
}
ideaField.addEventListener("input", fitIdea);
window.addEventListener(
  "resize",
  () => {
    if (ideaField.value) fitIdea();
  },
  { passive: true },
);
function updateDraft() {
  const v = Object.fromEntries(new FormData(form));
  form.elements.idea.placeholder =
    reference === null
      ? direction !== null
        ? "Який продукт показати в такому стилі?"
        : examples[form.elements.subject.selectedIndex]
      : "Що рекламуємо і що вам сподобалося в обраному ролику?";
  const lines = [
    "Вітаю! Хочу обговорити рекламне відео.",
    form.elements.subject.selectedIndex === 3
      ? ""
      : "Рекламуємо " + v.subject.toLowerCase() + ".",
    reference !== null ? "Приклад — " + works[reference].title : "",
    direction !== null ? "Подача — " + stylesOfFilm[direction] : "",
    selection ? description(selection.offer, selection.aspect) : "",
    v.idea.trim(),
    v.budget.trim()
      ? "Бюджет — " +
        v.budget.trim() +
        (/^[\d\s.,]+$/.test(v.budget.trim()) ? " грн" : "")
      : "",
    v.date.trim() ? "Термін — " + v.date.trim() : "",
  ];
  draftText = lines.filter(Boolean).join("\n");
  $("#send").href =
    "https://t.me/lmaze22?text=" + encodeURIComponent(draftText);
  clearTimeout(resetCopy);
  if (statusLine.textContent !== defaultNote)
    statusLine.textContent = defaultNote;
  manualField.hidden = true;
}
$("#copyBrief").onclick = async () => {
  const text = draftText;
  clearTimeout(resetCopy);
  try {
    await navigator.clipboard.writeText(text);
    if (text !== draftText) return;
    statusLine.textContent = "Текст заявки скопійовано.";
    resetCopy = setTimeout(() => (statusLine.textContent = defaultNote), 2600);
  } catch {
    if (text !== draftText) return;
    manualField.value = text;
    manualField.hidden = false;
    manualField.focus();
    manualField.select();
    statusLine.textContent = "Скопіюйте виділений текст заявки.";
  }
};
let subjectChosen = false;
form.elements.subject.addEventListener("change", () => {
  subjectChosen = true;
});
form.oninput = updateDraft;
form.onchange = updateDraft;
form.onsubmit = (e) => e.preventDefault();
updateForm();
function subjectFor(i) {
  return [2, 6, 9].includes(i) ? 2 : [5, 7, 10].includes(i) ? 1 : 0;
}
function pickReference(i) {
  reference = i;
  if (!subjectChosen) form.elements.subject.selectedIndex = subjectFor(i);
  updateForm();
}
if (location.hash === "#contact") {
  const query = new URLSearchParams(location.search);
  const refIndex = works.findIndex((w) => w.id === query.get("ref"));
  if (refIndex >= 0) pickReference(refIndex);
  else if (query.get("service") === "realty") {
    form.elements.subject.selectedIndex = 2;
    updateForm();
  }
}
$(".match").addEventListener("click", () => pickReference(active), true);
$("#want").onclick = () => {
  pickReference(selected);
  closeFilm(false, () => go("contact"));
};
const head = $("#head");
const navLinks = $$("#head nav a");
const sections = navLinks.map((a) => $(a.hash));
let positions = [],
  contactAt = Infinity;
function layout() {
  measure();

  streetTravel =
    Number(getComputedStyle($("#cut")).getPropertyValue("--street-travel")) ||
    0;
  benchTravel =
    flightStart + $("#cut").offsetHeight - bench.offsetHeight - benchStart;
  flight.measure();
  space?.measure();

  positions = sections.map((el) => el.offsetTop);
  contactAt = $("#contact").offsetTop;

  refresh(true);
}
// Ease native swipes through the two pinned shots. A GSAP glide is
// already eased so the camera must follow the document pixel for pixel.
let scheduled = 0,
  lensY = 0,
  lastTick = 0;
function queueRefresh() {
  if (!scheduled) scheduled = requestAnimationFrame(() => refresh());
}
function refresh(force = false) {
  if (force && scheduled) cancelAnimationFrame(scheduled);
  scheduled = 0;
  const now = performance.now();
  const dest = Math.max(0, scrollY);
  const delta = dest - lensY;
  const immediate =
    scrollMotion.active ||
    force ||
    !canMove() ||
    overlay.open ||
    Math.abs(delta) > 0.51 * H ||
    dest >= benchStart + benchTravel ||
    lensY > benchStart + benchTravel;
  if (immediate || Math.abs(delta) < 0.45) lensY = dest;
  else {
    const dt = clamp(now - lastTick, 6, 44);
    // Let the native page take over gently just before the cut unpins.
    const coast =
      1 -
      ease(
        (Math.max(dest, lensY) - benchStart - benchTravel + H * 0.22) /
          (H * 0.22),
      );
    lensY += delta * (1 - coast * Math.exp(-dt / (compact ? 32 : 47)));
    queueRefresh();
  }
  lastTick = now;
  const y = lensY;
  const p = linkedMovie && overlay.open ? 1 : clamp(y / travel);
  progress = reduced.matches ? +(p > 0.5) : p;
  paint(force);
  flight.render(progress, y, force);

  space?.update(y, !force);
  head.classList.toggle(
    "solid",
    y >=
      (reduced.matches ? travel + 0.05 * H : benchStart + benchTravel * 0.965),
  );
  const current = positions.findLastIndex((pos) => y + H * 0.28 >= pos);
  navLinks.forEach((el, k) =>
    el.classList.toggle(
      "current",
      current === k &&
        y + H * 0.28 < contactAt &&
        !(y >= flightStart + H * 0.12 && y < positions[1] - H * 0.28),
    ),
  );
}
addEventListener("scroll", queueRefresh, { passive: true });
addEventListener("resize", layout);
let remeasure,
  lastScroll = 0;
// GSAP may restore scroll positions during a refresh. Defer measurements
// until both native anchor travel and animated accordion changes finish.
function refreshRestingLayout() {
  if (performance.now() - lastScroll < 160) {
    remeasure = setTimeout(refreshRestingLayout, 180);
    return;
  }
  if (
    !overlay.open &&
    !document.activeElement?.matches("textarea,input,select")
  )
    ScrollTrigger.refresh(true);
}
addEventListener(
  "scroll",
  () => {
    lastScroll = performance.now();
  },
  { passive: true },
);
new ResizeObserver(() => {
  positions = sections.map((el) => el.offsetTop);
  contactAt = $("#contact").offsetTop;
  space?.measure();
  clearTimeout(remeasure);
  remeasure = setTimeout(refreshRestingLayout, 210);
}).observe(document.body);
function motion() {
  const match = gsap.matchMedia();
  match.add("(prefers-reduced-motion: no-preference)", () => {
    // Headings open along a slight diagonal. Smaller items arrive on a
    // shorter beat. Keep each trigger on its original layout box.
    const enter = (selector, from, duration) => {
      for (const el of $$(selector)) {
        if (from.clipPath)
          gsap.set(el, {
            clipPath: "polygon(-8% -14%, 119% -14%, 119% 129%, -8% 115%)",
          });
        const tween = gsap.from(el, {
          ...from,
          duration,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 98%", once: true },
          clearProps: "transform,opacity,clipPath",
        });
        const reveal = () => tween.progress(1);
        el.addEventListener("focusin", reveal, { once: true });
        cleanup.push(() => el.removeEventListener("focusin", reveal));
      }
    };
    const cleanup = [];
    enter(
      ".servHead h2,.priceintro h2,#faq h2,.brief h2,.sceneCopy",
      {
        y: 32,
        clipPath: "polygon(-8% -14%, 119% -14%, 119% -12%, -8% -14%)",
        opacity: 0.14,
      },
      0.73,
    );
    enter(
      ".servHead .tag,.priceintro .tag,.ask .link",
      { x: -12, opacity: 0 },
      0.43,
    );
    enter(
      ".priceintro .body,.prices,.brief-note,.brief form,.foot",
      { y: 15, opacity: 0 },
      0.47,
    );
    enter(".choices article,.questions article", { x: 12, opacity: 0 }, 0.39);
    for (const el of $$(".rule"))
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: "top 95%", once: true },
        scaleX: 0.04,
        opacity: 0.25,
        duration: 1,
        ease: "power4.out",
      });
    gsap.from(".stack", {
      rotate: -4,
      yPercent: 8,
      scale: 0.89,
      scrollTrigger: {
        trigger: ".stack",
        start: "top bottom",
        end: "center 58%",
        scrub: 0.25,
      },
      ease: "none",
    });
    gsap.fromTo(
      "#ribbon",
      { xPercent: -50 },
      {
        xPercent: 65,
        ease: "none",
        scrollTrigger: {
          trigger: "#pricing",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.45,
        },
      },
    );
    enter("#chooseExample", { y: 9, opacity: 0 }, 0.38);
    gsap.from(".finder", {
      scale: 1.07,
      opacity: 0,
      duration: 0.54,
      ease: "power3.out",
      clearProps: "opacity,transform",
      scrollTrigger: { trigger: ".scene", start: "top 91%", once: true },
    });
    gsap
      .timeline({
        scrollTrigger: {
          trigger: "footer",
          start: "top 96%",
          end: "bottom bottom",
          scrub: 0.26,
        },
      })
      .from(
        ".word span:first-child",
        { xPercent: -29, opacity: 0.16, ease: "power2.out" },
        0,
      )
      .from(
        ".word span:last-child",
        { xPercent: 29, opacity: 0.16, ease: "power2.out" },
        0,
      )
      .fromTo(
        ".word i",
        { scaleY: 0.2, rotation: -29 },
        { scaleY: 1, rotation: 0, ease: "power3.out" },
        0,
      );
    ScrollTrigger.addEventListener("refreshInit", layout);
    return () => {
      cleanup.forEach((fn) => fn());
      ScrollTrigger.removeEventListener("refreshInit", layout);
    };
  });
  for (const el of $$(".magnet")) {
    el.addEventListener("pointermove", (e) => {
      if (!fine.matches || !canMove()) return;
      const r = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - r.left - r.width / 2) * 0.085,
        y: (e.clientY - r.top - r.height / 2) * 0.17,
        duration: 0.24,
        ease: "power3.out",
        overwrite: "auto",
      });
    });
    el.addEventListener("pointerleave", () =>
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: canMove() ? 0.26 : 0,
        ease: "power3.out",
        overwrite: "auto",
      }),
    );
  }
}
reduced.addEventListener("change", () => {
  paused = reduced.matches;
  statePause();
  layout();
  sync();
});
layout();
choose(0, false);
observe();
statePause();
route(true);
motion();
document.fonts.ready.then(() => {
  layout();
  ScrollTrigger.refresh();
});

// Keep the static and low-motion site usable even if the renderer fails to load.

function endOpening() {
  document.documentElement.classList.remove("opening");
}
addEventListener(
  "scroll",
  () => {
    if (scrollY > 8) endOpening();
  },
  { passive: true, once: true },
);
function requestSpace() {
  if (reduced.matches || document.querySelector("script[data-space]"))
    return endOpening();
  const js = document.createElement("script");
  js.dataset.space = "";
  js.src = "/space.js";
  js.onerror = endOpening;
  js.onload = () => {
    try {
      space = window.buildStage();
      if (space) {
        layout();
        // The poster stays behind the opacity ramp for one short dissolve.
        const elapsed = performance.now();
        setTimeout(endOpening, Math.max(360, 865 - elapsed));
        return;
      }
    } catch (error) {
      console.warn("3D unavailable", error);
    }
    endOpening();
  };
  document.head.append(js);
}
reduced.addEventListener("change", requestSpace);
requestSpace();
