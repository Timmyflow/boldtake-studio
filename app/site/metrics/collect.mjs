import { get, put, BlobPreconditionFailedError } from "@vercel/blob";
import { works, pages, sources, actions } from "../public/counts.js";

const projects = new Set(works);
const validPages = new Set(pages);
const validSources = new Set(sources);
const validActions = new Set(actions);

// Rebuild the key exclusively from short enumerations, never persist the request.
export function keysFor(input) {
  if (
    !input ||
    !Array.isArray(input.events) ||
    input.events.length < 1 ||
    input.events.length > 24 ||
    !validPages.has(input.page) ||
    !validSources.has(input.source) ||
    Object.keys(input).length !== 3
  )
    return [];
  const keys = [];
  for (const pair of input.events) {
    if (!Array.isArray(pair) || pair.length !== 2) return [];
    const [event, work] = pair;
    if (!validActions.has(event) || !(work === "" || projects.has(work))) return [];
    keys.push([input.page, input.source, event, work].join("|"));
  }
  return keys;
}

export function dayKey(date) {
  // Kyiv calendar date, including seasonal offsets.
  const day = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Kyiv" }).format(date);
  return "counters/" + day + ".json";
}

export async function add(keys, file = dayKey(new Date()), store = { get, put }) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const current = await store.get(file, { access: "private", useCache: false });
    const totals = current ? await new Response(current.stream).json() : {};
    for (const key of keys) totals[key] = (totals[key] || 0) + 1;
    try {
      await store.put(file, JSON.stringify(totals), {
        access: "private",
        contentType: "application/json",
        addRandomSuffix: false,
        ...(current ? { ifMatch: current.blob.etag, allowOverwrite: true } : {}),
      });
      return;
    } catch (error) {
      if (attempt === 2 || (current && !(error instanceof BlobPreconditionFailedError)))
        throw error;
    }
  }
}

export default async function collect(req, res) {
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("X-Robots-Tag", "noindex");
  const finish = (status) => res.status(status).end();
  if (req.method !== "POST") return finish(405);
  if (
    req.headers.origin !== "https://boldtake.studio" ||
    req.headers["sec-fetch-site"] !== "same-origin"
  )
    return finish(403);
  if (
    req.headers["content-type"]?.split(";")[0] !== "application/json" ||
    !(Number(req.headers["content-length"]) <= 1400)
  )
    return finish(400);
  let keys;
  try {
    keys = keysFor(typeof req.body === "string" ? JSON.parse(req.body) : req.body);
  } catch {
    return finish(400);
  }
  if (!keys.length) return finish(400);
  if (!process.env.BLOB_READ_WRITE_TOKEN) return finish(503);
  try {
    await add(keys);
    return finish(204);
  } catch {
    return finish(503);
  }
}
