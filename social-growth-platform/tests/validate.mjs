import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
assert.ok(scripts.length > 0, 'inline application script exists');
for (const [index, source] of scripts.entries()) new vm.Script(source, { filename: 'index.inline-' + index + '.js' });
const source = scripts.join('\n');
assert.ok(source.includes('function parseCSV(text)'), 'CSV parser exists');
assert.ok(source.includes('data.contacts.filter(c=>hasValidConsent(c))'), 'only auditable consent records are eligible');
assert.ok(source.includes('consentSource:(o.consent_source||'), 'CSV imports consent source');
assert.ok(source.includes('consentAt:(o.consent_at||'), 'CSV imports consent date');
assert.ok(source.includes('networkTargets:Object.fromEntries'), 'campaign stores per-network recipient mapping');
assert.ok(source.includes("document.getElementById('exportBackup').onclick"), 'local JSON backup export is available');
assert.ok(source.includes('schemaVersion:1,exportedAt:'), 'backup includes schema version and export timestamp');
assert.ok(source.includes('const today=[now.getFullYear()'), 'consent date comparison uses local calendar date');
assert.ok(source.includes("status:'draft'"), 'campaigns are saved as drafts');
assert.ok(source.includes("audienceMode.value==='groups'"), 'group audience selection exists');
assert.ok(source.includes('importCsv.onclick'), 'CSV import action exists');
assert.ok(source.includes("const legacyKey='sgh_posts_v1'"), 'existing Social Growth Hub drafts remain supported');
assert.ok(html.includes('id="assistant"'), 'existing assistant panel remains present');
assert.ok(html.includes('id="content"'), 'content planner tab remains present');
assert.ok(!/fetch\s*\(/.test(source), 'MVP does not perform network sends');
assert.ok(!html.includes('\\n#assistant'), 'CSS does not contain a literal escaped newline');
function extractFunction(text, declaration) {
  const start = text.indexOf(declaration);
  assert.notEqual(start, -1, 'function declaration found');
  const open = text.indexOf('{', start);
  let depth = 0, quote = null, escaped = false;
  for (let i = open; i < text.length; i++) {
    const ch = text[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === String.fromCharCode(96)) { quote = ch; continue; }
    if (ch === '{') depth++;
    if (ch === '}' && --depth === 0) return text.slice(start, i + 1);
  }
  throw new Error('Unclosed function: ' + declaration);
}
const parseCSV = vm.runInNewContext('(' + extractFunction(source, 'function parseCSV(text)') + ')');
const csv = 'name,handle,groups,consent,consent_source,consent_at\r\n"Jane, Doe",@jane,"VIP|New",true,"Website opt-in",2026-01-01\r\n"Sam ""S"", Inc",@sam,Customers,false,,\r\n"Multi\nLine",@multi,VIP,true,"Checkout opt-in",2026-01-02\r\n';
const parsed = parseCSV(csv);
assert.deepEqual(JSON.parse(JSON.stringify(parsed)), [
  ['name', 'handle', 'groups', 'consent', 'consent_source', 'consent_at'],
  ['Jane, Doe', '@jane', 'VIP|New', 'true', 'Website opt-in', '2026-01-01'],
  ['Sam "S", Inc', '@sam', 'Customers', 'false', '', ''],
  ['Multi\nLine', '@multi', 'VIP', 'true', 'Checkout opt-in', '2026-01-02'],
]);
const sandbox = {};
const dateFnSource = source.slice(source.indexOf('function isValidConsentDate'), source.indexOf('\nfunction hasValidConsent'));
sandbox.isValidConsentDate = vm.runInNewContext('(' + dateFnSource + ')', sandbox);
const consentFnSource = source.slice(source.indexOf('function hasValidConsent'), source.indexOf('\nfunction renderContacts'));
const hasValidConsent = vm.runInNewContext('(' + consentFnSource + ')', sandbox);
assert.equal(hasValidConsent({ consent: true, consentSource: 'Website opt-in', consentAt: '2026-01-01' }), true);
assert.equal(hasValidConsent({ consent: true, consentSource: '', consentAt: '2026-01-01' }), false);
assert.equal(hasValidConsent({ consent: true, consentSource: 'Website opt-in', consentAt: 'not-a-date' }), false);
assert.equal(hasValidConsent({ consent: true, consentSource: 'Website opt-in', consentAt: '2099-01-01' }), false);
assert.equal(hasValidConsent({ consent: false, consentSource: 'Website opt-in', consentAt: '2026-01-01' }), false);
console.log('Social Connect Hub checks passed.');
