const BOT_CONFIG = {
  robert: { token: "ROBERT_BOT_TOKEN", secret: "ROBERT_WEBHOOK_SECRET" },
  group: { token: "GROUP_BOT_TOKEN", secret: "GROUP_WEBHOOK_SECRET" },
  robot02: { token: "ROBOT02_BOT_TOKEN", secret: "ROBOT02_WEBHOOK_SECRET" },
  market: { token: "MARKET_BOT_TOKEN", secret: "MARKET_WEBHOOK_SECRET" },
};

const json = (value, status = 200) => new Response(JSON.stringify(value), {
  status, headers: { "content-type": "application/json; charset=utf-8" },
});

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// A per-bot fixed-window limit protects the webhook handler after Telegram's
// secret-token check. Tune WEBHOOK_RATE_LIMIT_PER_MINUTE for expected traffic.
const WEBHOOK_RATE_LIMIT_PER_MINUTE = 600;

async function allowWebhookRequest(env, botId, now = Date.now()) {
  const windowStart = Math.floor(now / 60000);
  const row = await env.DB.prepare(
    "INSERT INTO webhook_rate_limits (bot_id, window_start, request_count) VALUES (?, ?, 1) " +
    "ON CONFLICT(bot_id, window_start) DO UPDATE SET request_count = request_count + 1 " +
    "RETURNING request_count"
  ).bind(botId, windowStart).first();
  return Number(row?.request_count || 0) <= WEBHOOK_RATE_LIMIT_PER_MINUTE;
}

async function telegram(env, botId, method, payload = {}) {
  const config = BOT_CONFIG[botId];
  const token = env[config.token];
  if (!token) throw new Error(`Missing token binding for ${botId}`);
  const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok || !data.ok) throw new Error(`Telegram API ${method} failed (${response.status})`);
  return data.result;
}

async function send(env, botId, chatId, text, replyTo, extra = {}) {
  const payload = { chat_id: chatId, text: String(text).slice(0, 4096), ...extra };
  if (replyTo !== undefined && replyTo !== null) payload.reply_to_message_id = replyTo;
  return telegram(env, botId, "sendMessage", payload);
}

function commandOf(text) {
  if (typeof text !== "string" || !text.startsWith("/")) return [null, ""];
  const [raw, ...rest] = text.trim().split(/\s+/);
  return [raw.slice(1).split("@")[0].toLowerCase(), rest.join(" ")];
}

function isOwner(message, env) {
  return Number(message?.from?.id) > 0 && Number(message.from.id) === Number(env.OWNER_ID);
}

async function listDestinations(env, botId) {
  const { results } = await env.DB.prepare(
    "SELECT chat_id, title, kind FROM destinations WHERE bot_id = ? ORDER BY title"
  ).bind(botId).all();
  return results || [];
}

async function saveDestination(env, botId, chatId, title, kind) {
  await env.DB.prepare(
    "INSERT INTO destinations (bot_id, chat_id, title, kind) VALUES (?, ?, ?, ?) " +
    "ON CONFLICT(bot_id, chat_id) DO UPDATE SET title=excluded.title, kind=excluded.kind"
  ).bind(botId, String(chatId), String(title || chatId).slice(0, 200), kind).run();
}

async function removeDestination(env, botId, chatId) {
  await env.DB.prepare("DELETE FROM destinations WHERE bot_id = ? AND chat_id = ?")
    .bind(botId, String(chatId)).run();
}

async function handleRobert(env, message, command, args) {
  const chatId = message.chat.id, reply = message.message_id;
  if (command === "start") return send(env, "robert", chatId, "سلام! من دستیار رابرت هستم. برای دیدن راهنما /help را بفرست.", reply);
  if (command === "myid") return send(env, "robert", chatId, `شناسه عددی تلگرام شما: ${message.from?.id || "نامشخص"}\nاین عدد را در GitHub Actions Secret با نام TELEGRAM_OWNER_ID ثبت کن تا دستورات مدیریتی فعال شوند.`, reply);
  if (command === "help") return send(env, "robert", chatId, "/start — شروع\n/about — معرفی ربات\n/support متن — ارسال درخواست پشتیبانی برای مدیر\n/myid — شناسه عددی مالک برای تنظیم دسترسی\n/id — شناسه گفتگو", reply);
  if (command === "about") return send(env, "robert", chatId, "این ربات مستقلِ دستیار کاربران است. نسخه فعلی فرمان‌محور است و هنوز به مدل هوش مصنوعی متصل نیست.", reply);
  if (command === "myid") return send(env, "robert", chatId, `شناسه عددی حساب تلگرام شما: ${message.from?.id || "نامشخص"}\nاین شناسه را فقط در Secret با نام TELEGRAM_OWNER_ID در GitHub ثبت کن.`, reply);
  if (command === "id") return send(env, "robert", chatId, `شناسه این گفتگو: ${chatId}`, reply);
  if (command === "support") {
    if (!args.trim()) return send(env, "robert", chatId, "لطفاً متن درخواست را بعد از /support بنویس.", reply);
    try {
      await send(env, "robert", env.OWNER_ID, `درخواست پشتیبانی از کاربر ${message.from?.id || "نامشخص"}:\n${args.slice(0, 3500)}`);
      return send(env, "robert", chatId, "درخواستت برای مدیر ارسال شد.", reply);
    } catch {
      return send(env, "robert", chatId, "ارسال درخواست به مدیر ناموفق بود. مدیر باید ابتدا گفت‌وگوی خصوصی ربات را با /start فعال کند.", reply);
    }
  }
  return send(env, "robert", chatId, "برای راهنمایی /help را بفرست. برای ارتباط با مدیر از /support متن استفاده کن.", reply);
}

async function handleGroup(env, message, command) {
  const chatId = message.chat.id, reply = message.message_id;
  if (command === "start" || command === "help") return send(env, "group", chatId, "ربات مدیریت گروه فعال است.\n/rules — قوانین گروه\n/id — شناسه گروه\n/start — راهنما", reply);
  if (command === "rules") return send(env, "group", chatId, "قوانین پایه: احترام متقابل، پرهیز از تبلیغات ناخواسته، عدم ارسال هرزنامه و رعایت قوانین گروه.", reply);
  if (command === "id") return send(env, "group", chatId, `شناسه گفتگو: ${chatId}`, reply);
  return send(env, "group", chatId, "برای مشاهده فرمان‌ها /help را بفرست.", reply);
}

async function handleAutomation(env, message, command, args) {
  const chatId = message.chat.id, reply = message.message_id;
  if (command === "start" || command === "help") return send(env, "robot02", chatId,
    "ربات اعلان آماده است.\n/register_here — ثبت همین گروه (فقط مالک)\n/addchat CHAT_ID — افزودن مقصد (فقط مالک)\n/removechat CHAT_ID — حذف مقصد\n/destinations — فهرست مقصدها\n/notify متن — ارسال اعلان به مقصدهای ثبت‌شده", reply);
  if (!isOwner(message, env)) return send(env, "robot02", chatId, "این فرمان فقط برای مالک ربات فعال است.", reply);
  const targets = await listDestinations(env, "robot02");
  if (command === "register_here") {
    if (!["group", "supergroup"].includes(message.chat.type)) return send(env, "robot02", chatId, "این فرمان را داخل گروه موردنظر اجرا کن.", reply);
    await saveDestination(env, "robot02", chatId, message.chat.title || chatId, "group");
    return send(env, "robot02", chatId, "این گروه به فهرست مقصدهای اعلان اضافه شد.", reply);
  }
  if (command === "addchat") {
    if (message.chat.type !== "private" || !args.trim()) return send(env, "robot02", chatId, "در گفت‌وگوی خصوصی از /addchat CHAT_ID استفاده کن.", reply);
    const target = args.trim().split(/\s+/)[0];
    if (!/^-?\d+$/.test(target)) return send(env, "robot02", chatId, "شناسه گفتگو باید عددی باشد.", reply);
    await saveDestination(env, "robot02", target, target, "chat");
    return send(env, "robot02", chatId, "مقصد ثبت شد. مطمئن شو ربات در آن گفتگو اجازه ارسال پیام دارد.", reply);
  }
  if (command === "removechat") {
    const target = args.trim().split(/\s+/)[0];
    if (!/^-?\d+$/.test(target)) return send(env, "robot02", chatId, "فرمت: /removechat CHAT_ID", reply);
    await removeDestination(env, "robot02", target);
    return send(env, "robot02", chatId, "مقصد حذف شد.", reply);
  }
  if (command === "destinations") return send(env, "robot02", chatId, "مقصدهای ثبت‌شده:\n" + (targets.map(x => x.chat_id).join("\n") || "هیچ مقصدی ثبت نشده است."), reply);
  if (command === "notify") {
    if (message.chat.type !== "private" || !args.trim()) return send(env, "robot02", chatId, "در گفت‌وگوی خصوصی از /notify متن اعلان استفاده کن.", reply);
    if (!targets.length) return send(env, "robot02", chatId, "هنوز مقصدی ثبت نشده است.", reply);
    let sent = 0, failed = 0;
    for (const target of targets) {
      try { await send(env, "robot02", target.chat_id, args.slice(0, 4000)); sent++; }
      catch { failed++; }
    }
    return send(env, "robot02", chatId, `نتیجه ارسال: موفق ${sent}، ناموفق ${failed}.`, reply);
  }
  if (command === "id") return send(env, "robot02", chatId, `شناسه گفتگو: ${chatId}`, reply);
  return send(env, "robot02", chatId, "فرمان ناشناخته است. /help را ببین.", reply);
}

const COINS = [
  ["bitcoin", "Bitcoin (BTC)"], ["ethereum", "Ethereum (ETH)"], ["solana", "Solana (SOL)"],
  ["ripple", "XRP"], ["binancecoin", "BNB"], ["cardano", "Cardano (ADA)"], ["the-open-network", "Toncoin (TON)"],
];
const INDICES = [["%5EGSPC", "S&P 500"], ["%5EIXIC", "NASDAQ Composite"], ["GC%3DF", "Gold"], ["CL%3DF", "WTI Crude"], ["DX-Y.NYB", "US Dollar Index"]];
const escapeHtml = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

async function marketSnapshot() {
  const headers = { "user-agent": "AIVerseMarketBrief/1.0" };
  const coinUrl = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=" + COINS.map(x => x[0]).join(",") + "&price_change_percentage=24h";
  const requests = [fetch(coinUrl, { headers }), fetch("https://api.alternative.me/fng/?limit=1&format=json", { headers })];
  const indexRequests = INDICES.map(([symbol]) => fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?range=5d&interval=1d`, { headers }));
  const results = await Promise.allSettled([...requests, ...indexRequests]);
  const getJson = async (r) => r.status === "fulfilled" && r.value.ok ? r.value.json() : null;
  const coinData = await getJson(results[0]), fngData = await getJson(results[1]);
  const coins = [];
  for (const coin of (Array.isArray(coinData) ? coinData : [])) {
    if (coin.current_price == null) continue;
    const name = COINS.find(x => x[0] === coin.id)?.[1] || coin.name || "Asset";
    const change = Number(coin.price_change_percentage_24h || 0);
    coins.push(`• ${escapeHtml(name)}: $${Number(coin.current_price).toLocaleString("en-US", { maximumFractionDigits: 4 })} | ۲۴ساعت: ${change >= 0 ? "+" : ""}${change.toFixed(2)}%`);
  }
  const globals = [];
  for (let i = 0; i < INDICES.length; i++) {
    const data = await getJson(results[i + 2]);
    const closes = data?.chart?.result?.[0]?.indicators?.quote?.[0]?.close?.filter(v => v != null) || [];
    if (closes.length >= 2) {
      const last = closes.at(-1), previous = closes.at(-2), pct = previous ? (last / previous - 1) * 100 : 0;
      globals.push(`• ${INDICES[i][1]}: ${last.toLocaleString("en-US", { maximumFractionDigits: 2 })} (${pct >= 0 ? "+" : ""}${pct.toFixed(2)}%)`);
    }
  }
  const sentiment = fngData?.data?.[0] ? `${fngData.data[0].value} از ۱۰۰ — ${fngData.data[0].value_classification}` : "در دسترس نیست";
  const now = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tehran", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date());
  return { time: now, coins, globals, sentiment };
}

async function marketReport(env) {
  const snap = await marketSnapshot();
  let commentary = "تحلیل خودکار: تغییرات ۲۴ساعته را در کنار روند چندروزه و شرایط کلان بررسی کنید؛ درصد تغییر به‌تنهایی سیگنال خرید یا فروش نیست.";
  if (env.OPENAI_API_KEY) {
    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST", headers: { authorization: `Bearer ${env.OPENAI_API_KEY}`, "content-type": "application/json" },
        body: JSON.stringify({ model: env.OPENAI_MODEL || "gpt-4o-mini", temperature: 0.2, max_tokens: 220,
          messages: [{ role: "user", content: `به فارسی، حداکثر در ۱۲۰ کلمه، توضیحی خنثی و غیرشخصی بنویس. توصیه خرید/فروش یا پیش‌بینی قطعی نده. داده ناموجود را حدس نزن. داده‌ها: ${JSON.stringify(snap)}` }] })
      });
      if (response.ok) commentary = (await response.json()).choices?.[0]?.message?.content?.trim() || commentary;
    } catch { /* neutral fallback */ }
  }
  return `📊 <b>گزارش بازار AIVerse</b>\n🕒 ${escapeHtml(snap.time)} (Asia/Tehran)\n\n🪙 <b>رمزارزها — قیمت به دلار</b>\n${snap.coins.join("\n") || "• داده رمزارزها فعلاً دریافت نشد."}\n\n🌍 <b>بازارهای جهانی</b>\n${snap.globals.join("\n") || "• داده شاخص‌های جهانی فعلاً دریافت نشد."}\n\n🧭 <b>شاخص ترس و طمع:</b> ${escapeHtml(snap.sentiment)}\n\n🧠 <b>جمع‌بندی:</b> ${escapeHtml(commentary)}\n\n<i>منابع: CoinGecko، Alternative.me و Yahoo Finance. داده‌ها ممکن است با تأخیر همراه باشند و توصیه سرمایه‌گذاری نیستند.</i>`;
}

async function broadcastMarket(env, report = null) {
  const targets = await listDestinations(env, "market");
  if (!targets.length) return { sent: 0, failed: 0, total: 0 };
  const text = report || await marketReport(env);
  let sent = 0, failed = 0;
  for (const target of targets) {
    try {
      await telegram(env, "market", "sendMessage", { chat_id: target.chat_id, text, parse_mode: "HTML", disable_web_page_preview: true });
      sent++;
    } catch { failed++; }
  }
  return { sent, failed, total: targets.length };
}

async function handleMarket(env, message, command, args) {
  const chatId = message.chat.id, reply = message.message_id;
  if (command === "start") return send(env, "market", chatId, "سلام! ربات گزارش بازار AIVerse آماده است. برای افزودن گروه، مالک /register_here را در گروه اجرا کند. برای کانال، ربات را مدیر کن و مالک از گفت‌وگوی خصوصی /addchat CHAT_ID را بفرست.", reply);
  if (command === "help") return send(env, "market", chatId, "/preview — پیش‌نمایش گزارش\n/sendnow — ارسال فوری\n/destinations — فهرست مقصدها (مالک)\n/register_here — ثبت گروه (مالک)\n/addchat CHAT_ID — ثبت کانال\n/removechat CHAT_ID — حذف مقصد", reply);
  if (["register_here", "addchat", "removechat", "destinations", "preview", "sendnow"].includes(command) && !isOwner(message, env)) return send(env, "market", chatId, "این دستور فقط برای مالک ربات فعال است.", reply);
  if (command === "register_here") {
    if (!["group", "supergroup"].includes(message.chat.type)) return send(env, "market", chatId, "این دستور را داخل گروه موردنظر اجرا کن.", reply);
    const me = await telegram(env, "market", "getMe");
    const member = await telegram(env, "market", "getChatMember", { chat_id: chatId, user_id: me.id });
    if (!["administrator", "member"].includes(member.status)) return send(env, "market", chatId, "ابتدا ربات را به گروه اضافه کن.", reply);
    await saveDestination(env, "market", chatId, message.chat.title || chatId, "group");
    return send(env, "market", chatId, "این گروه برای دریافت گزارش صبح و عصر ثبت شد.", reply);
  }
  if (command === "addchat") {
    const target = args.trim().split(/\s+/)[0];
    if (message.chat.type !== "private" || !/^-?\d+$/.test(target)) return send(env, "market", chatId, "فرمت: /addchat -1001234567890 (در گفت‌وگوی خصوصی)", reply);
    const chat = await telegram(env, "market", "getChat", { chat_id: target });
    const me = await telegram(env, "market", "getMe");
    const member = await telegram(env, "market", "getChatMember", { chat_id: target, user_id: me.id });
    if (member.status !== "administrator") return send(env, "market", chatId, "برای ارسال به کانال، ربات باید مدیر کانال باشد.", reply);
    await saveDestination(env, "market", target, chat.title || target, "channel");
    return send(env, "market", chatId, `کانال «${chat.title || target}» ثبت شد.`, reply);
  }
  if (command === "removechat") {
    const target = args.trim().split(/\s+/)[0];
    if (!/^-?\d+$/.test(target)) return send(env, "market", chatId, "فرمت: /removechat CHAT_ID", reply);
    await removeDestination(env, "market", target);
    return send(env, "market", chatId, "مقصد حذف شد.", reply);
  }
  if (command === "destinations") {
    const rows = await listDestinations(env, "market");
    return send(env, "market", chatId, rows.map(x => `• ${x.title} (${x.kind}) — ${x.chat_id}`).join("\n") || "هنوز مقصدی ثبت نشده است.", reply);
  }
  if (command === "preview") {
    await send(env, "market", chatId, "در حال دریافت داده‌های بازار...", reply);
    const report = await marketReport(env);
    return send(env, "market", chatId, report, undefined, { parse_mode: "HTML", disable_web_page_preview: true });
  }
  if (command === "sendnow") {
    const result = await broadcastMarket(env);
    return send(env, "market", chatId, result.total ? `نتیجه ارسال گزارش: موفق ${result.sent}، ناموفق ${result.failed}، کل مقصدها ${result.total}.` : "هنوز هیچ مقصدی ثبت نشده است.", reply);
  }
}

async function processUpdate(env, botId, update) {
  const message = update?.message;
  if (!message?.chat) return;
  if (botId === "group" && Array.isArray(message.new_chat_members)) {
    const names = message.new_chat_members.filter(u => !u.is_bot).map(u => u.first_name || "دوست جدید").slice(0, 10);
    if (names.length) await send(env, "group", message.chat.id, `خوش آمدید ${names.join("، ")}! برای آشنایی با قوانین /rules را ببینید.`);
    return;
  }
  const [command, args] = commandOf(message.text || "");
  if (!command) return;
  if (botId === "robert") return handleRobert(env, message, command, args);
  if (botId === "group") return handleGroup(env, message, command);
  if (botId === "robot02") return handleAutomation(env, message, command, args);
  if (botId === "market") return handleMarket(env, message, command, args);
}

async function verifyMiniAppInitData(initData, botToken) {
  if (typeof initData !== "string" || !initData || !botToken) return null;
  const params = new URLSearchParams(initData);
  const suppliedHash = params.get("hash") || "";
  const authDate = Number(params.get("auth_date"));
  const now = Math.floor(Date.now() / 1000);
  if (!/^[a-f0-9]{64}$/i.test(suppliedHash) || !Number.isFinite(authDate) || authDate > now + 60 || now - authDate > 86400) return null;
  params.delete("hash");
  const checkString = [...params.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${k}=${v}`).join("\n");
  const encoder = new TextEncoder();
  const importHmacKey = async (raw) => crypto.subtle.importKey("raw", raw, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const secretKey = await importHmacKey(encoder.encode("WebAppData"));
  const secret = new Uint8Array(await crypto.subtle.sign("HMAC", secretKey, encoder.encode(botToken)));
  const dataKey = await importHmacKey(secret);
  const digest = new Uint8Array(await crypto.subtle.sign("HMAC", dataKey, encoder.encode(checkString)));
  const calculated = [...digest].map(b => b.toString(16).padStart(2, "0")).join("");
  if (!safeEqual(calculated.toLowerCase(), suppliedHash.toLowerCase())) return null;
  let user;
  try { user = JSON.parse(params.get("user") || "null"); } catch { return null; }
  if (!user || !Number.isSafeInteger(Number(user.id))) return null;
  return { id: Number(user.id), first_name: String(user.first_name || "").slice(0, 64), last_name: String(user.last_name || "").slice(0, 64), username: String(user.username || "").slice(0, 64), language_code: String(user.language_code || "").slice(0, 16) };
}

async function handleMiniAppAuth(request, env) {
  let body;
  try { body = await request.json(); } catch { return json({ ok: false, error: "invalid_json" }, 400); }
  const user = await verifyMiniAppInitData(body?.initData, env.ROBERT_BOT_TOKEN);
  if (!user) return json({ ok: false, error: "telegram_auth_failed" }, 401);
  return json({ ok: true, user });
}

async function handleWebhook(request, env, botId) {
  const config = BOT_CONFIG[botId];
  const supplied = request.headers.get("x-telegram-bot-api-secret-token") || "";
  const expected = env[config.secret] || "";
  if (!expected || !safeEqual(supplied, expected)) return new Response("Forbidden", { status: 403 });
  try {
    if (!await allowWebhookRequest(env, botId)) {
      return new Response("Too Many Requests", { status: 429, headers: { "retry-after": "60" } });
    }
  } catch (error) {
    console.error(`Webhook rate-limit check failed for ${botId}:`, error?.message || "unknown error");
    return new Response("Service Unavailable", { status: 503, headers: { "retry-after": "60" } });
  }
  let update;
  try { update = await request.json(); } catch { return new Response("Bad Request", { status: 400 }); }
  if (!Number.isInteger(update?.update_id)) return new Response("OK");
  try {
    const inserted = await env.DB.prepare("INSERT OR IGNORE INTO processed_updates (bot_id, update_id) VALUES (?, ?)")
      .bind(botId, update.update_id).run();
    if (inserted.meta?.changes === 0) return new Response("OK");
    await processUpdate(env, botId, update);
    return new Response("OK");
  } catch (error) {
    console.error(`Webhook processing failed for ${botId}:`, error?.message || "unknown error");
    await env.DB.prepare("DELETE FROM processed_updates WHERE bot_id = ? AND update_id = ?")
      .bind(botId, update.update_id).run().catch(() => undefined);
    return new Response("Temporary processing failure", { status: 500 });
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "GET" && (url.pathname === "/mini-app" || url.pathname.startsWith("/mini-app/"))) {
      const assetUrl = new URL(request.url);
      assetUrl.pathname = url.pathname.replace(/^\/mini-app/, "") || "/";
      return env.ASSETS.fetch(new Request(assetUrl, request));
    }
    if (request.method === "POST" && url.pathname === "/mini-app/api/auth") {
      return handleMiniAppAuth(request, env);
    }
    if (request.method === "GET" && url.pathname === "/health") return json({ ok: true, service: "telegram-serverless", bots: Object.keys(BOT_CONFIG) });
    const match = url.pathname.match(/^\/webhook\/(robert|group|robot02|market)$/);
    if (!match || request.method !== "POST") return new Response("Not Found", { status: 404 });
    return handleWebhook(request, env, match[1]);
  },
  async scheduled(controller, env, ctx) {
    ctx.waitUntil((async () => {
      try {
        await env.DB.prepare("DELETE FROM processed_updates WHERE processed_at < datetime('now', '-30 days')").run();
        await env.DB.prepare("DELETE FROM webhook_rate_limits WHERE window_start < ?").bind(Math.floor(Date.now() / 60000) - 60).run();
        const result = await broadcastMarket(env);
        console.log(`Market cron complete: sent=${result.sent}, failed=${result.failed}, total=${result.total}`);
      } catch (error) {
        console.error("Market cron failed:", error?.message || "unknown error");
      }
    })());
  },
};
