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
const firstPublished = {}; // Supply confirmed, per-work publication dates, never build timestamps.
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
const product = "/poslugy/produktova-videoreklama/",
  property = "/poslugy/video-dlia-nerukhomosti/";
const services = [
  [
    product,
    "Рекламні ролики для товарів і брендів",
    "Реклама продукту",
    "Як показати аромат на екрані? У ролику «Після дощу» ми зупинили місто в мить, коли героїня наносить парфуми. Для вашого товару почнемо з однієї властивості, яку покупець має запам’ятати.",
    "Фото з різних боків, логотип і макет етикетки. Вкажіть, які написи, пропорції чи відтінки мають точно збігатися зі зразком.",
    "Погоджуємо крупний план продукту та кадр із логотипом. Перед монтажем звіряємо з оригіналом форму, колір і читабельність етикетки.",
    ["after-rain", "lemon-serve", "impulse"],
    "product",
  ],
  [
    property,
    "Відео для забудовників з рендерів ЖК",
    "Відео для нерухомості",
    "Куди виходять вікна і як від будинку пройти до басейну? Складаємо маршрут із ваших рендерів, щоб покупець відчув масштаб простору ще до перегляду на місці.",
    "Рендери фасадів та інтер’єрів, генплан або схему ділянки. Позначте, що вже затверджено, а які деталі ще проєктуються.",
    "Звіряємо вікна, поверховість, матеріали й оточення з вашими видами. Якщо для руху камери бракує ракурсу, просимо додатковий рендер або змінюємо маршрут.",
    ["yako", "city", "crystal-hills"],
    "realty",
  ],
];
function page(
  route,
  title,
  description,
  image,
  content,
  work = null,
  schema = null,
) {
  if (out.has(route)) throw Error(route);
  const dir = path.join("dist", route);
  fs.mkdirSync(dir, { recursive: true });
  out.set(route, work);
  const html = `<!doctype html>
<html lang="uk"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="index,follow,max-image-preview:large,max-video-preview:-1"><meta name="theme-color" content="#101110">
<title>${esc(title)} | BOLDTAKE Studio</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${base + route}">
<meta property="og:type" content="website"><meta property="og:locale" content="uk_UA">
<meta property="og:title" content="${esc(title)} | BOLDTAKE Studio">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${base + route}"><meta property="og:image" content="${base}/${esc(image)}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<style>@media(prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}</style>
<link rel="stylesheet" href="/studio.css"><link rel="stylesheet" href="/cases.css">
${schema ? '<script type="application/ld+json">' + json({ "@context": "https://schema.org", ...schema }) + "</script>" : ""}
<script defer src="/signals.js"></script><script defer src="/cases.js"></script></head>
<body class="case-page">
<div class="case-nav"><a href="/" class="brand" aria-label="BOLDTAKE на головну">BOLD<i></i>TAKE</a>
<a class="return" href="${route === "/roboty/" ? "/#work" : "/roboty/"}">← ${route === "/roboty/" ? "До галереї" : "Усі роботи"}</a></div>
<main>${content}</main>
<div class="case-bottom" role="navigation" aria-label="Сторінки студії">
<a href="/roboty/">Каталог робіт</a><a href="${product}">Реклама продукту</a><a href="${property}">Відео для нерухомості</a><a href="/#pricing">Вартість ↗</a>
</div></body></html>`;
  fs.writeFileSync(path.join(dir, "index.html"), html + "\n");
}
const cards = (items) =>
  `<div class="collection">${items
    .map((w, i) => {
      if (sector(w) < 0) throw Error(w.id);
      return `<a class="piece" href="${workPath(w)}" data-sector="${sector(w)}">
   <span class="cover" style="--cover:shot-${w.id}"><img src="/${esc(w.poster)}" alt="" ${i > 2 ? 'loading="lazy"' : ""} decoding="async"><span aria-hidden="true">↗</span></span>
   <span class="piece-name">${esc(w.title)}</span>
   <span class="piece-type">${categories[works.indexOf(w)]} <span>· ${w.seconds} с</span></span>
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
  const uploadDate = firstPublished[w.id];
  const schema = uploadDate
    ? {
        "@type": "VideoObject",
        name: w.title,
        description: w.idea,
        thumbnailUrl: base + "/" + w.poster,
        uploadDate,
        contentUrl: base + "/" + w.video,
        duration: "PT" + w.seconds + "S",
      }
    : null;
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
 <div class="see-next"><a href="${workPath(next)}"><small>Дивитися далі</small><span>${esc(next.title)} ↗</span></a></div>`,
    w,
    schema,
  );
}
for (const [
  route,
  title,
  name,
  intro,
  materials,
  control,
  ids,
  service,
] of services) {
  const items = ids.map((id) => works.find((w) => w.id === id));
  page(
    route,
    title,
    name +
      " від BOLDTAKE. " +
      materials +
      " Приклади робіт і вартість виробництва від 5 000 грн.",
    items[0].poster,
    `<div class="offer-page"><div><p class="case-label">Студія AI-відеореклами</p><h1>${title}</h1><p>${intro}</p></div>
 <div class="offer-terms"><h2>Що надіслати</h2><p>${materials}</p>
 <h2>Що перевіряємо</h2><p>${control}</p>
 <h2>Вартість ролика</h2><p>10–15 с від 5 000 грн · 20–30 с від 10 000 грн</p>
 <p>У вартість входять сценарій, генерації, монтаж, звук і одна хвиля правок. Обираємо один формат, 9:16 або 16:9. Обидва формати разом коштують додатково 4 000 грн. Після перегляду матеріалів уточнимо кошторис і термін.</p>
 <a class="brief-link" href="/?service=${service}#contact">Обговорити проєкт <span>↗</span></a></div></div>
 <h2 class="more-title">Приклади робіт</h2>${cards(items)}`,
    null,
    {
      "@type": "Service",
      name: title,
      areaServed: "UA",
      provider: { "@id": base + "/#organization" },
      url: base + route,
    },
  );
}
const sitemap = [...out]
  .map(
    ([r, w]) =>
      `<url><loc>${base + r}</loc>${
        !w
          ? ""
          : `
<video:video>
<video:thumbnail_loc>${base}/${esc(w.poster)}</video:thumbnail_loc>
<video:title>${esc(w.title)}</video:title>
<video:description>${esc(w.task + " " + w.idea)}</video:description>
<video:content_loc>${base}/${esc(w.video)}</video:content_loc>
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
