// The complete vocabulary accepted by the aggregate counters.
export const works = [
  "after-rain",
  "bmw",
  "yako",
  "lemon-serve",
  "auris",
  "nonstop",
  "crystal-hills",
  "lays",
  "impulse",
  "city",
  "pizza",
];
export const pages = [
  "/",
  "/roboty/",
  ...works.map((id) => "/roboty/" + (id === "yako" ? "yako-villas" : id) + "/"),
  ...["ai-videoreklama", "reklama-reels", "produktova-videoreklama", "video-dlia-nerukhomosti"].map(
    (name) => "/poslugy/" + name + "/",
  ),
];
export const sources = [
  "google",
  "instagram",
  "youtube",
  "behance",
  "linkedin",
  "partner",
  "internal",
  "direct",
  "other",
];
export const actions = [
  "page_view",
  "project_open",
  "video_start",
  "video_75",
  "brief_view",
  "brief_start",
  "telegram_open",
  "service_cta",
];

export function setup() {
  const page = location.pathname;
  if (!pages.includes(page)) return;
  const tag = new URLSearchParams(location.search).get("utm_source");
  let source = "direct";
  if (sources.includes(tag)) source = tag;
  else if (document.referrer) {
    const host = new URL(document.referrer).hostname;
    source =
      host === location.hostname
        ? "internal"
        : /(^|\.)google\.(com|com\.ua)$/.test(host)
          ? "google"
          : sources.find((name) => host === name + ".com" || host.endsWith("." + name + ".com")) ||
            "other";
  }
  // No cookies, session or user identifiers. Keep one short batch per navigation.
  let records = [],
    timer,
    sent = 0;
  function flush() {
    if (!records.length || sent >= 4) return;
    clearTimeout(timer);
    const events = records.splice(0, 24);
    sent++;
    fetch("/api/activity", {
      method: "POST",
      keepalive: true,
      credentials: "omit",
      referrerPolicy: "origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ page, source, events }),
    }).catch(() => {});
  }
  function count(event, work_id) {
    if (sent >= 4 || !actions.includes(event)) return;
    records.push([event, works.includes(work_id) ? work_id : ""]);
    if (records.length === 1) timer = setTimeout(flush, 30000);
    if (records.length >= 24 || event === "telegram_open" || event === "service_cta") flush();
  }
  count("page_view");
  for (const item of window.dataLayer) count(item.event, item.work_id);
  document.addEventListener("studio-action", (e) => count(e.detail.event, e.detail.work_id));
  document
    .querySelector(".request")
    ?.addEventListener("submit", (e) => count("service_cta", e.target.elements.ref.value));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) flush();
  });
  window.addEventListener("pagehide", flush);
}
