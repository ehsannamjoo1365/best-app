import test from "node:test";
import assert from "node:assert/strict";
import worker from "./worker.js";

function makeDb() {
  const updates = new Set();
  const destinations = new Map();
  return {
    prepare(sql) {
      let values = [];
      return {
        bind(...args) { values = args; return this; },
        async run() {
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
