import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import worker from "./worker.js";

function makeDb() {
  const updates = new Set();
  const destinations = new Map();
  const rateCounts = new Map();
  return {
    prepare(sql) {
      let values = [];
      return {
        bind(...args) { values = args; return this; },
        async run() {
          if (sql.startsWith("DELETE FROM webhook_rate_limits")) return { meta: { changes: 1 } };
          if (sql.startsWith("INSERT OR IGNORE INTO processed_updates")) {
            const key = `${values[0]}:${values[1]}`;
            if (updates.has(key)) return { meta: { changes: 0 } };
            updates.add(key); return { meta: { changes: 1 } };
          }
          if (sql.startsWith("DELETE FROM processed_updates")) {
            updates.delete(`${values[0]}:${values[1]}`); return { meta: { changes: 1 } };
          }
          if (sql.startsWith("INSERT INTO destinations")) {
            destinations.set(`${values[0]}:${values[1]}`, { bot_id: values[0], chat_id: values[1], title: values[2], kind: values[3] });
            return { meta: { changes: 1 } };
          }
          if (sql.startsWith("DELETE FROM destinations")) {
            destinations.delete(`${values[0]}:${values[1]}`); return { meta: { changes: 1 } };
          }
          return { meta: { changes: 0 } };
        },
        async first() {
          if (sql.startsWith("INSERT INTO webhook_rate_limits")) {
            const key = `${values[0]}:${values[1]}`;
            const count = (rateCounts.get(key) || 0) + 1;
            rateCounts.set(key, count);
            return { request_count: count };
          }
          return null;
        },
        async all() {
          if (sql.startsWith("SELECT chat_id, title, kind FROM destinations")) {
            return { results: [...destinations.values()].filter(x => x.bot_id === values[0]) };
          }
          return { results: [] };
        }
      };
    }
  };
}

const env = () => ({
  DB: makeDb(), OWNER_ID: "123456789",
  ROBERT_BOT_TOKEN: "test-robert-token", GROUP_BOT_TOKEN: "test-group-token",
  ROBOT02_BOT_TOKEN: "test-robot02-token", MARKET_BOT_TOKEN: "test-market-token",
  ROBERT_WEBHOOK_SECRET: "secret-robert", GROUP_WEBHOOK_SECRET: "secret-group",
  ROBOT02_WEBHOOK_SECRET: "secret-robot02", MARKET_WEBHOOK_SECRET: "secret-market"
});

const updateRequest = (bot, secret, update) => new Request(`https://worker.test/webhook/${bot}`, {
  method: "POST", headers: { "content-type": "application/json", "x-telegram-bot-api-secret-token": secret },
  body: JSON.stringify(update)
});

test("health endpoint reports all four bot routes", async () => {
  const response = await worker.fetch(new Request("https://worker.test/health"), env());
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.ok, true);
  assert.deepEqual(body.bots, ["robert", "group", "robot02", "market"]);
});

test("unknown routes are rejected", async () => {
  const response = await worker.fetch(new Request("https://worker.test/webhook/other", { method: "POST" }), env());
  assert.equal(response.status, 404);
});

test("webhook rejects an incorrect Telegram secret", async () => {
  const response = await worker.fetch(updateRequest("robert", "wrong", { update_id: 1, message: { text: "/start", chat: { id: 9 }, message_id: 1 } }), env());
  assert.equal(response.status, 403);
});

test("Robert /start sends a reply after a valid webhook", async () => {
  const originalFetch = globalThis.fetch;
  const sent = [];
  globalThis.fetch = async (url, init) => {
    sent.push({ url: String(url), body: JSON.parse(init.body) });
    return Response.json({ ok: true, result: { message_id: 2 } });
  };
  try {
    const response = await worker.fetch(updateRequest("robert", "secret-robert", {
      update_id: 101, message: { text: "/start", chat: { id: 99, type: "private" }, message_id: 1, from: { id: 123456789 } }
    }), env());
    assert.equal(response.status, 200);
    assert.equal(sent.length, 1);
    assert.match(sent[0].url, /test-robert-token\/sendMessage$/);
    assert.match(sent[0].body.text, /دستیار رابرت/);
  } finally { globalThis.fetch = originalFetch; }
});

test("duplicate updates do not send duplicate replies", async () => {
  const originalFetch = globalThis.fetch;
  let sends = 0;
  globalThis.fetch = async () => { sends++; return Response.json({ ok: true, result: {} }); };
  try {
    const e = env();
    const update = { update_id: 202, message: { text: "/start", chat: { id: 99 }, message_id: 1 } };
    await worker.fetch(updateRequest("robert", "secret-robert", update), e);
    await worker.fetch(updateRequest("robert", "secret-robert", update), e);
    assert.equal(sends, 1);
  } finally { globalThis.fetch = originalFetch; }
});

test("group welcome message is sent for new members", async () => {
  const originalFetch = globalThis.fetch;
  let body;
  globalThis.fetch = async (_url, init) => { body = JSON.parse(init.body); return Response.json({ ok: true, result: {} }); };
  try {
    const response = await worker.fetch(updateRequest("group", "secret-group", {
      update_id: 303, message: { chat: { id: -1001, type: "supergroup" }, new_chat_members: [{ first_name: "Test", is_bot: false }] }
    }), env());
    assert.equal(response.status, 200);
    assert.match(body.text, /خوش آمدید Test/);
  } finally { globalThis.fetch = originalFetch; }
});

test("Robot 02 lets the owner register a group destination", async () => {
  const originalFetch = globalThis.fetch;
  let body;
  globalThis.fetch = async (_url, init) => { body = JSON.parse(init.body); return Response.json({ ok: true, result: {} }); };
  try {
    const response = await worker.fetch(updateRequest("robot02", "secret-robot02", {
      update_id: 404,
      message: { text: "/register_here", chat: { id: -1002, type: "supergroup", title: "Test group" }, message_id: 7, from: { id: 123456789 } }
    }), env());
    assert.equal(response.status, 200);
    assert.match(body.text, /به فهرست مقصدهای اعلان اضافه شد/);
  } finally { globalThis.fetch = originalFetch; }
});

test("Market /preview formats a report and sends it as HTML", async () => {
  const originalFetch = globalThis.fetch;
  const telegramMessages = [];
  globalThis.fetch = async (url, init = {}) => {
    const target = String(url);
    if (target.includes("api.telegram.org")) {
      telegramMessages.push(JSON.parse(init.body));
      return Response.json({ ok: true, result: {} });
    }
    if (target.includes("api.coingecko.com")) {
      return Response.json([{ id: "bitcoin", current_price: 65000, price_change_percentage_24h: 1.25 }]);
    }
    if (target.includes("alternative.me")) {
      return Response.json({ data: [{ value: "50", value_classification: "Neutral" }] });
    }
    if (target.includes("query1.finance.yahoo.com")) {
      return Response.json({ chart: { result: [{ indicators: { quote: [{ close: [100, 101] }] } }] } });
    }
    throw new Error("Unexpected external request");
  };
  try {
    const response = await worker.fetch(updateRequest("market", "secret-market", {
      update_id: 505,
      message: { text: "/preview", chat: { id: 123456789, type: "private" }, message_id: 8, from: { id: 123456789 } }
    }), env());
    assert.equal(response.status, 200);
    assert.equal(telegramMessages.length, 2);
    assert.match(telegramMessages[1].text, /گزارش بازار AIVerse/);
    assert.equal(telegramMessages[1].parse_mode, "HTML");
  } finally { globalThis.fetch = originalFetch; }
});
test("Robert /myid returns the sender's numeric Telegram user ID", async () => {
  const originalFetch = globalThis.fetch;
  let body;
  globalThis.fetch = async (_url, init) => { body = JSON.parse(init.body); return Response.json({ ok: true, result: {} }); };
  try {
    const response = await worker.fetch(updateRequest("robert", "secret-robert", {
      update_id: 606,
      message: { text: "/myid", chat: { id: 99, type: "private" }, message_id: 9, from: { id: 123456789 } }
    }), env());
    assert.equal(response.status, 200);
    assert.match(body.text, /123456789/);
    assert.match(body.text, /TELEGRAM_OWNER_ID/);
  } finally { globalThis.fetch = originalFetch; }
});


test("Mini App root route maps to the assets root", async () => {
  const e = env();
  let requestedPath;
  e.ASSETS = { async fetch(request) {
    requestedPath = new URL(request.url).pathname;
    return new Response("asset");
  }};
  const response = await worker.fetch(new Request("https://worker.test/mini-app/"), e);
  assert.equal(response.status, 200);
  assert.equal(requestedPath, "/");
});

test("Mini App nested asset route strips only the /mini-app prefix", async () => {
  const e = env();
  let requestedPath;
  e.ASSETS = { async fetch(request) {
    requestedPath = new URL(request.url).pathname;
    return new Response("asset");
  }};
  const response = await worker.fetch(new Request("https://worker.test/mini-app/app.js"), e);
  assert.equal(response.status, 200);
  assert.equal(requestedPath, "/app.js");
});

test("Mini App authentication rejects missing Telegram initData", async () => {
  const response = await worker.fetch(new Request("https://worker.test/mini-app/api/auth", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ initData: "" })
  }), env());
  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), { ok: false, error: "telegram_auth_failed" });
});


test("Mini App content queue remains empty and production publishing stays disabled", async () => {
  const raw = await readFile(new URL("./mini-apps/telegram-mini-app/content-queue.json", import.meta.url), "utf8");
  const queue = JSON.parse(raw);
  assert.equal(queue.schema_version, 1);
  assert.equal(queue.product_scope, "telegram-cloudflare/mini-apps/telegram-mini-app");
  assert.equal(queue.queue_status, "empty");
  assert.equal(queue.production_publishing_enabled, false);
  assert.equal(queue.policy_gate.adult_project, "stopped");
  assert.equal(queue.policy_gate.explicit_media_allowed_in_queue, false);
  assert.deepEqual(queue.items, []);
});


test("webhook rate limit allows 600 authenticated requests per bot per minute", async () => {
  const e = env();
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => Response.json({ ok: true, result: {} });
  try {
    for (let i = 0; i < 600; i++) {
      const request = updateRequest("robert", "secret-robert", {
        update_id: 707, message: { text: "/start", chat: { id: 99, type: "private" }, message_id: 1, from: { id: 123456789 } }
      });
      const response = await worker.fetch(request, e);
      assert.equal(response.status, 200);
    }
    const limited = await worker.fetch(updateRequest("robert", "secret-robert", { update_id: 708 }), e);
    assert.equal(limited.status, 429);
    assert.equal(limited.headers.get("retry-after"), "60");
  } finally { globalThis.fetch = originalFetch; }
});

test("invalid webhook secrets do not consume the authenticated rate limit", async () => {
  const e = env();
  const bad = await worker.fetch(updateRequest("robert", "wrong", { update_id: 808 }), e);
  assert.equal(bad.status, 403);
  const good = await worker.fetch(updateRequest("robert", "secret-robert", { update_id: 809 }), e);
  assert.equal(good.status, 200);
});


test("webhook fails closed when the rate-limit store is unavailable", async () => {
  const e = env();
  e.DB = {
    prepare() {
      return {
        bind() { return this; },
        async first() { throw new Error("simulated D1 outage"); }
      };
    }
  };
  const response = await worker.fetch(updateRequest("robert", "secret-robert", { update_id: 910 }), e);
  assert.equal(response.status, 503);
  assert.equal(response.headers.get("retry-after"), "60");
});
