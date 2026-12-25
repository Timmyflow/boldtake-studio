import test from "node:test";
import assert from "node:assert/strict";
import { add, keysFor, dayKey } from "./collect.mjs";
import { BlobPreconditionFailedError } from "@vercel/blob";
const sample = { page: "/roboty/auris/", source: "google", events: [["video_75", "auris"]] };
test("reject all unexpected data", () => {
  assert.deepEqual(keysFor(sample), ["/roboty/auris/|google|video_75|auris"]);
  for (const bad of [
    { events: [] },
    { events: Array(25).fill(sample.events[0]) },
    { name: "client" },
    { page: "/?ref=client" },
    { source: "some_site" },
    { events: [["video_75", "email"]] },
    { events: [["email", "auris"]] },
  ])
    assert.deepEqual(keysFor({ ...sample, ...bad }), []);
  assert.equal(dayKey(new Date("2026-12-24T22:01:00Z")), "counters/2026-12-25.json");
});
test("two writes racing do not lose a count", async () => {
  let calls = 0;
  const store = {
    async get() {
      return { stream: JSON.stringify({ click: calls + 1 }), blob: { etag: "v" + calls } };
    },
    async put(key, data, options) {
      assert.equal(options.ifMatch, "v" + calls);
      if (!calls++) throw new BlobPreconditionFailedError("conflict");
      assert.deepEqual(JSON.parse(data), { click: 3 });
    },
  };
  await add(["click"], "test", store);
  assert.equal(calls, 2);
});
