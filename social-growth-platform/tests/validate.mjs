import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
assert.ok(scripts.length > 0, 'inline application script exists');
for (const [index, source] of scripts.entries()) new vm.Script(source, { filename: 'index.inline-' + index + '.js' });
const source = scripts.join('\n');
assert.ok(source.includes('function parseCSV(text)'), 'CSV parser exists');
assert.ok(source.includes('data.contacts.filter(c=>c.consent)'), 'only consented contacts are eligible');
assert.ok(source.includes('networkTargets:Object.fromEntries'), 'campaign stores per-network recipient mapping');
assert.ok(source.includes("status:'draft'"), 'campaigns are saved as drafts');
assert.ok(source.includes("audienceMode.value==='groups'"), 'group audience selection exists');
assert.ok(source.includes('importCsv.onclick'), 'CSV import action exists');
assert.ok(source.includes("const legacyKey='sgh_posts_v1'"), 'existing Social Growth Hub drafts remain supported');
assert.ok(source.includes('id="assistant"') === false, 'assistant markup is outside inline script');
assert.ok(html.includes('id="assistant"'), 'existing assistant panel remains present');
assert.ok(html.includes('id="content"'), 'content planner tab remains present');
assert.ok(!/fetch\s*\(/.test(source), 'MVP does not perform network sends');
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
const csv = 'name,handle,groups,consent\r\n"Jane, Doe",@jane,"VIP|New",true\r\n"Sam ""S"", Inc",@sam,Customers,false\r\n"Multi\nLine",@multi,VIP,true\r\n';
const parsed = parseCSV(csv);
assert.deepEqual(JSON.parse(JSON.stringify(parsed)), [
  ['name', 'handle', 'groups', 'consent'],
  ['Jane, Doe', '@jane', 'VIP|New', 'true'],
  ['Sam "S", Inc', '@sam', 'Customers', 'false'],
  ['Multi\nLine', '@multi', 'VIP', 'true'],
]);
console.log('Social Connect Hub checks passed.');
