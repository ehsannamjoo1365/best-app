import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
for (const token of ['Content Angle Workshop','localStorage','aria-live','replaceAll','No social network is connected','Generate 5 angles','ساخت ۵ زاویه پیشنهادی']) assert.ok(html.includes(token), 'missing: '+token);
assert.ok(!/fetch\s*\(/.test(html), 'MVP must not call external APIs');
assert.ok(!/https?:\/\//.test(html), 'MVP must not load remote resources');
console.log('Content Angle Workshop static checks passed.');
