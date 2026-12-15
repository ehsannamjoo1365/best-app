import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const [catalogHtml, detailHtml, css, catalogJs, detailJs, rawData] = await Promise.all([
  read("../index.html"),
  read("../service.html"),
  read("../assets/styles.css"),
  read("../assets/catalog.js"),
  read("../assets/service.js"),
  read("../data/services.json")
]);

const data = JSON.parse(rawData);
assert.equal(data.version, 1, "catalogue schema version must be 1");
assert.ok(Array.isArray(data.services) && data.services.length >= 1, "catalogue must contain services");
assert.equal(new Set(data.services.map((service) => service.id)).size, data.services.length, "service IDs must be unique");
assert.doesNotThrow(() => new Function(catalogJs), "catalog.js must parse");
assert.doesNotThrow(() => new Function(detailJs), "service.js must parse");

function languageKeys(source, language = "fa") {
  const marker = new RegExp(language + "\\s*:\\s*\\{([\\s\\S]*?)\\}\\s*,\\s*en\\s*:");
  const match = source.match(marker);
  assert.ok(match, `missing ${language} translation map`);
  return new Set([...match[1].matchAll(/([A-Za-z][A-Za-z0-9_]*):/g)].map((entry) => entry[1]));
}
function htmlKeys(source) {
  return new Set([...source.matchAll(/data-i18n="([^"]+)"/g)].map((entry) => entry[1]));
}
for (const key of htmlKeys(catalogHtml)) assert.ok(languageKeys(catalogJs).has(key), `catalogue translation missing: ${key}`);
for (const key of htmlKeys(detailHtml)) assert.ok(languageKeys(detailJs).has(key), `detail translation missing: ${key}`);

const validStatuses = new Set(["pilot-review", "prototype", "hold"]);
for (const service of data.services) {
  assert.ok(service.id && service.title?.fa && service.title?.en, "each service needs an id and bilingual title");
  assert.ok(validStatuses.has(service.status), `invalid status for ${service.id}`);
  assert.ok(service.included?.length, `included scope missing for ${service.id}`);
  assert.ok(service.excluded?.length, `exclusions missing for ${service.id}`);
  assert.ok(service.readiness?.fa && service.readiness?.en, `readiness note missing for ${service.id}`);
  assert.ok(/^https:\\/\\//.test(service.sourceUrl), `source URL missing for ${service.id}`);
  assert.ok(service.price?.display?.fa && service.price?.display?.en, `price state missing for ${service.id}`);
}
assert.match(detailJs, /navigator\\.clipboard\\.writeText/, "enquiry form should only offer copy-to-clipboard");
assert.match(detailJs, /fetch\\("data\\/services\\.json"\\)/, "service detail should load local catalogue data");
assert.doesNotMatch(detailHtml, /<form[^>]+method=["']post/i, "no server-side order submission is configured");
assert.doesNotMatch(catalogHtml + detailHtml + css, /(?:src|href)=["']https?:|@import\\s+url\\(["']?https?:/i, "no external runtime assets or CDN dependencies");
assert.match(detailHtml, /ارسال خودکار و پرداخت آنلاین فعال نیست/, "page must disclose that sending and payments are not enabled");
console.log(`PASS: ${data.services.length} services, bilingual labels, scope, disclosures and local-only enquiry behaviour.`);
