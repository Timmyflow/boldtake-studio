// Run from app/ via scripts/build-site.mjs after staging the media and works.
const fs = require("node:fs"),
  vm = require("node:vm"),
  path = require("node:path");
const { works, workPath } = vm.runInNewContext(
  fs.readFileSync("dist/works.js", "utf8") + "\n({works,workPath})",
);
const base = "https://boldtake.studio";
const out = new Map([["/", null]]);
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const json = (o) => JSON.stringify(o).replaceAll("<", "\\u003c");
const { published, services, notes, ai, social, product, property } = require("./editorial.cjs");
// Share the price source with the interactive calculator, without running the UI.
const source = fs.readFileSync("dist/studio.js", "utf8");
const [singles, packages] = JSON.parse(
  source.match(/const offers = (\[[\s\S]*?\n\]);/)[1].replace(/,\s*(?=\])/g, ""),
);
const home = fs.readFileSync("dist/index.html", "utf8");
fs.writeFileSync(
  "dist/index.html",
  home.replace(
    "<!-- SINGLE_OFFERS -->",
    singles
      .map(
        ([name, price, desc, cuts]) =>
          `<a href="#contact" class="offer"><span class="clipLength" aria-hidden="true"><i class="cut-${cuts[0]}"></i></span><strong>${esc(name)}</strong><small>${esc(desc)}</small><span class="num">від <b>${price.toLocaleString("uk-UA")}</b> грн</span><span class="disc"><svg><use href="#ne"/></svg></span></a>`,
      )
      .join("\n"),
  ),
);
const sectors = [
  ["Краса й стиль", ["after-rain", "impulse"]],
  ["Авто й послуги", ["bmw", "auris"]],
  ["Нерухомість", ["yako", "city", "crystal-hills"]],
  ["Їжа й напої", ["lemon-serve", "lays", "pizza", "nonstop"]],
];
const sector = (w) => sectors.findIndex(([, ids]) => ids.includes(w.id));
const categories = [
  "Реклама парфумів",
  "Реклама авто",
  "Відео для забудовника",
  "Реклама лимонаду",
  "Реклама хімчистки",
  "Реклама енергетика",
  "Архітектурне відео",
  "Реклама снеків",
  "Реклама взуття",
  "Відео для котеджного містечка",
  "Реклама піци",
];
function page(route, title, description, image, content, work = null, schema = null) {
  if (out.has(route)) throw Error(route);
  const dir = path.join("dist", route);
  fs.mkdirSync(dir, { recursive: true });
  out.set(route, work);
  const crumbs = [
    ["/", "BOLDTAKE"],
    ...(work ? [["/roboty/", "Роботи"]] : []),
    [route, work?.title || title],
  ];
  const hierarchy = {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([href, name], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: base + href,
    })),
  };
  const html = `<!doctype html>
<html lang="uk"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="index,follow,max-image-preview:large,max-video-preview:-1"><meta name="theme-color" content="#101110">
<title>${esc(title)} | BOLDTAKE Studio</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${base + route}">
<meta property="og:site_name" content="BOLDTAKE"><meta property="og:type" content="${work ? "video.other" : "website"}"><meta property="og:locale" content="uk_UA">
<meta property="og:title" content="${esc(title)} | BOLDTAKE Studio">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${base + route}"><meta property="og:image" content="${base}/${esc(image)}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<style>@media(prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}</style>
<link rel="stylesheet" href="/studio.css"><link rel="stylesheet" href="/cases.css">
<script type="application/ld+json">${json({ "@context": "https://schema.org", "@graph": [schema, hierarchy] })}</script>
<script defer src="/signals.js"></script><script defer src="/cases.js"></script></head>
<body class="case-page">
<div class="case-nav"><a href="/" class="brand" aria-label="BOLDTAKE на головну">BOLD<i></i>TAKE</a>
<a class="return" href="${route === "/roboty/" ? "/#work" : "/roboty/"}">← ${route === "/roboty/" ? "До галереї" : "Усі роботи"}</a></div>
<main>${content}</main>
<div class="case-bottom" role="navigation" aria-label="Сторінки студії">
<a href="/roboty/">Каталог робіт</a><a href="${ai}">AI-відео на замовлення</a><a href="${social}">Реклама в Reels</a><a href="${product}">Реклама продукту</a><a href="${property}">Відео для нерухомості</a><a href="/#pricing">Вартість ↗</a>
</div></body></html>`;
  fs.writeFileSync(path.join(dir, "index.html"), html + "\n");
}
const cards = (items, captions) =>
  `<div class="collection">${items
    .map((w, i) => {
      if (sector(w) < 0) throw Error(w.id);
      return `<a class="piece" href="${workPath(w)}" data-sector="${sector(w)}">
   <span class="cover" style="--cover:shot-${w.id}"><img src="/${esc(w.poster)}" alt="" ${i > 2 ? 'loading="lazy"' : ""} decoding="async"><span aria-hidden="true">↗</span></span>
   <span class="piece-name">${esc(w.title)}</span>
   <span class="piece-type">${captions?.[i] || categories[works.indexOf(w)]} <span>· ${w.seconds} с</span></span>
   </a>`;
    })
    .join("\n")}</div>`;
page(
  "/roboty/",
  "Портфоліо рекламних роликів",
  "Відеореклама BOLDTAKE для брендів, послуг і нерухомості. Обирайте за напрямом, дивіться повні ролики й читайте про ідею кожної роботи.",
  works[0].poster,
  `<h1>Наші <em>роботи</em></h1>
<div class="picker" hidden>
<label>Напрям <select aria-label="Напрям"><option value="">Усі роботи</option>${sectors.map(([s], i) => `<option value="${i}">${s}</option>`).join("")}</select></label>
<div role="group" aria-label="Вигляд каталогу"><button data-mode="grid" aria-pressed="true">Сітка</button><button data-mode="list" aria-pressed="false">Список</button></div>
</div>
${cards(works)}`,
  null,
  {
    "@type": "ItemList",
    itemListElement: works.map((w, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: base + workPath(w),
      name: w.title,
    })),
  },
);
for (const [i, w] of works.entries()) {
  const kind = categories[i],
    related = works.filter((x) => sector(w) === sector(x)),
    next = related[(related.indexOf(w) + 1) % related.length];
  const uploadDate = published[w.id];
  if (!uploadDate || !notes[w.id]) throw Error("Missing editorial data " + w.id);
  const [target, note] = notes[w.id];
  const schema = {
    "@type": "VideoObject",
    "@id": base + workPath(w) + "#video",
    name: w.title + " — " + kind.toLowerCase(),
    description: w.label + ". " + w.idea,
    thumbnailUrl: base + "/" + w.poster,
    uploadDate,
    mainEntityOfPage: base + workPath(w),
    contentUrl: base + "/" + w.video,
    duration: "PT" + w.seconds + "S",
    publisher: { "@type": "Organization", name: "BOLDTAKE", "@id": base + "/#organization" },
  };
  page(
    workPath(w),
    w.title + " — " + kind.toLowerCase(),
    kind +
      " «" +
      w.title +
      "». " +
      w.task +
      " " +
      w.label +
      ". Дивіться ролик і три ключові кадри.",
    w.poster,
    `<div class="presentation ${w.portrait ? "vertical" : "wide"}">
 <div class="picture"><div class="case-screen" style="--cover:shot-${w.id}"><video controls playsinline preload="metadata" data-work="${w.id}" src="/${esc(w.video)}" poster="/${esc(w.poster)}" aria-labelledby="case-title"><a href="/${esc(w.video)}">Завантажити відео</a></video></div></div>
 <div class="case-copy"><p class="case-label">${kind} · ${w.seconds}&nbsp;с</p>
 <h1 id="case-title">${esc(w.title)}</h1>
 <p class="case-status">${esc(w.label)}</p>
 <div class="timestamps" hidden>${w.moments.map(([sec, l], j) => `<button data-sec="${sec}"><img src="/media/stills/${w.id}-${j}.webp" alt=""><span>0:${String(Math.floor(sec)).padStart(2, "0")} · ${esc(l)}</span></button>`).join("")}</div>
 <p class="purpose">${esc(w.task)}</p><p class="story">${esc(w.idea)}</p>
 <a class="brief-link" href="/?ref=${w.id}#contact">Обговорити схожий ролик <span>↗</span></a>
 </div></div>
 <aside class="case-note"><p>${esc(note)}</p><a href="${target}">${services.find((s) => s.route === target).name} ↗</a></aside>
 <div class="see-next"><a href="${workPath(next)}"><small>Дивитися далі</small><span>${esc(next.title)} ↗</span></a></div>`,
    w,
    schema,
  );
}
function compareIntros() {
  return `<section class="concepts">
    <h2 class="more-title">Два початки для Auris Clean</h2>
    <p class="story">Дві ідеї монтажу з кадрів одного ролика. Натисніть на кадр, щоб побачити цей момент в оригіналі.</p>
    <div class="cuts">
      <a href="/roboty/auris/#shot-1"><img src="/media/stills/auris-0.webp" alt="Пляма перед чищенням">
        <span><strong>Спершу пляма ↗</strong>Чи вдасться вивести червону пляму? Затримуємось на ній на секунду, потім у кадр входить насадка.</span></a>
      <a href="/roboty/auris/#shot-2"><img src="/media/stills/auris-1.webp" alt="Чиста смуга на тканині">
        <span><strong>Спершу результат ↗</strong>Відкриваємо ролик чистою смугою. На мить повертаємось до плями й показуємо прохід насадки повністю.</span></a>
    </div>
  </section>`;
}
for (const s of services) {
  const items = s.ids.map((id) => works.find((w) => w.id === id));
  const isSocial = s.route === social;
  const choices = s.ids
    .map((id, i) => `<option value="${id}">${esc(items[i].title)}</option>`)
    .join("");
  page(
    s.route,
    s.title,
    s.description,
    items[0].poster,
    `<div class="offer-page"><div><p class="case-label">Студія AI-відеореклами</p>
    <h1>${s.name}</h1><p class="purpose">${s.lead}</p>
    <a class="featured" href="${workPath(items[0])}"><img src="/${items[0].poster}" alt=""><span>Дивитися ${esc(items[0].title)} ↗</span></a></div>
    <div class="offer-terms"><h2>Що надіслати</h2><p>${s.materials}</p>
    <h2>${s.question}</h2><p>${s.answer}</p><p>${s.detail}</p>
    <h2>Вартість і строки</h2><p>${s.cost}</p>
    <p>Сценарій, генерація відео, монтаж, звук та одна хвиля правок входять у вартість. Один ролик займає 3–10 днів. Строки серії погодимо окремо.</p>
    <p>Один формат на вибір. Другий формат коштує додатково 4 000 грн за кожен ролик. <a href="/#pricing">Усі ціни ↗</a></p>
    <form class="request" action="/#contact" method="get">
      <input type="hidden" name="service" value="${s.key}">
      <label>Приклад<select name="ref"><option value="">Обрати пізніше</option>${choices}</select></label>
      <label>Формат<select name="ratio"><option value="">Порадьте</option><option value="vertical">9:16</option><option value="wide">16:9</option><option value="both">Обидва</option></select></label>
      <button class="brief-link">${s.action} <span>↗</span></button>
    </form></div></div>
    ${isSocial ? compareIntros() : ""}
    <h2 class="more-title">Приклади робіт</h2>${cards(items, s.captions)}`,
    null,
    {
      "@type": "Service",
      name: s.name,
      description: s.description,
      areaServed: "UA",
      provider: { "@type": "Organization", name: "BOLDTAKE", "@id": base + "/#organization" },
      url: base + s.route,
      offers: [...singles.slice(0, isSocial ? 1 : 2), ...(isSocial ? [packages[0]] : [])].map(
        ([name, minPrice]) => ({
          "@type": "Offer",
          name,
          url: base + s.route,
          priceSpecification: { "@type": "PriceSpecification", minPrice, priceCurrency: "UAH" },
        }),
      ),
    },
  );
}
const sitemap = [...out]
  .map(
    ([r, w]) =>
      `<url><loc>${base + r}</loc><lastmod>2026-12-25</lastmod>${
        !w
          ? ""
          : `
<video:video>
<video:thumbnail_loc>${base}/${esc(w.poster)}</video:thumbnail_loc>
<video:title>${esc(w.title)}</video:title>
<video:description>${esc(w.task + " " + w.idea)}</video:description>
<video:content_loc>${base}/${esc(w.video)}</video:content_loc>
<video:duration>${w.seconds}</video:duration>
<video:publication_date>${published[w.id]}</video:publication_date>
</video:video>`
      }</url>`,
  )
  .join("\n");
fs.writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="utf-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${sitemap}
</urlset>
`,
);
console.log("Site", out.size, "URLs,", works.length, "works");
