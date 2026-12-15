import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const [catalogHtml, detailHtml, css, catalogJs, detailJs, rawData, rawTemplate] = await Promise.all([
  read("../index.html"),
  read("../service.html"),
  read("../assets/styles.css"),
  read("../assets/catalog.js"),
  read("../assets/service.js"),
  read("../data/services.json"),
  read("../templates/service-record.template.json")
]);

const data = JSON.parse(rawData);\nconst template = JSON.parse(rawTemplate);\nassert.ok(template.id && template.title?.fa && template.title?.en, "service record template must have a stable id placeholder and bilingual title");\nassert.ok(template.included?.length && template.excluded?.length, "service record template must include scope and exclusions");\nassert.ok(template.readiness?.fa && template.readiness?.en && template.sourceUrl.startsWith("https://"), "service record template must include readiness and source fields");
assert.equal(data.version, 1, "catalogue schema version must be 1");
assert.ok(Array.isArray(data.services) && data.services.length >= 1, "catalogue must contain services");
assert.equal(new Set(data.services.map((service) => service.id)).size, data.services.length, "service IDs must be unique");
assert.doesNotThrow(() => new Function(catalogJs), "catalog.js must parse");
assert.doesNotThrow(() => new Function(detailJs), "service.js must parse");

function languageKeys(source, language = "fa") {
  const start = source.indexOf(language + ":{");
  assert.ok(start >= 0, "missing " + language + " translation map");
  const end = source.indexOf("}", start);
  assert.ok(end > start, "invalid " + language + " translation map");
  return new Set([...source.slice(start, end).matchAll(/([A-Za-z][A-Za-z0-9_]*):/g)].map((entry) => entry[1]));
}
function htmlKeys(source) {
  return new Set([...source.matchAll(/data-i18n="([^"]+)"/g)].map((entry) => entry[1]));
}
for (const key of htmlKeys(catalogHtml)) assert.ok(languageKeys(catalogJs).has(key), "catalogue translation missing: " + key);
for (const key of htmlKeys(detailHtml)) assert.ok(languageKeys(detailJs).has(key), "detail translation missing: " + key);

const validStatuses = new Set(["pilot-review", "prototype", "hold"]);
for (const service of data.services) {
  assert.ok(service.id && service.title?.fa && service.title?.en, "each service needs an id and bilingual title");
  assert.ok(validStatuses.has(service.status), "invalid status for " + service.id);
  assert.ok(service.included?.length, "included scope missing for " + service.id);
  assert.ok(service.excluded?.length, "exclusions missing for " + service.id);
  assert.ok(service.readiness?.fa && service.readiness?.en, "readiness note missing for " + service.id);
  assert.ok(service.sourceUrl.startsWith("https://"), "source URL missing for " + service.id);
  assert.ok(service.price?.display?.fa && service.price?.display?.en, "price state missing for " + service.id);
}
assert.ok(detailJs.includes("navigator.clipboard.writeText"), "enquiry form should only offer copy-to-clipboard");
assert.ok(detailJs.includes('fetch("data/services.json")'), "service detail should load local catalogue data");
assert.ok(!detailHtml.includes('method="post"'), "no server-side order submission is configured");
const combinedPages = catalogHtml + detailHtml + css;
assert.ok(!combinedPages.includes('src="https://') && !combinedPages.includes('href="https://') && !css.includes("@import"), "no external runtime assets or CDN dependencies");
assert.ok(detailHtml.includes("ارسال خودکار و پرداخت آنلاین فعال نیست"), "page must disclose that sending and payments are not enabled");
console.log("PASS: " + data.services.length + " services, bilingual labels, reusable record template, scope, disclosures and local-only enquiry behaviour.");
