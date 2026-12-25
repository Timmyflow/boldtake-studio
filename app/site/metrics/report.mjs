// From app: vercel env run -e production -- node site/metrics/report.mjs 28
import { get } from "@vercel/blob";
import { dayKey } from "./collect.mjs";
const days = Number(process.argv[2] || 28);
if (!Number.isInteger(days) || days < 1 || days > 90) throw Error("Choose 1–90 days");
const rows = new Map();
console.log("date,page,source,event,work,count");
for (let i = days - 1; i >= 0; i--) {
  const key = dayKey(new Date(Date.now() - i * 86400000));
  if (rows.has(key)) continue;
  rows.set(key, true);
  const file = await get(key, { access: "private", useCache: false });
  if (!file) continue;
  const counts = await new Response(file.stream).json();
  for (const [group, n] of Object.entries(counts)) {
    console.log([key.slice(9, 19), ...group.split("|"), n].join(","));
  }
}
