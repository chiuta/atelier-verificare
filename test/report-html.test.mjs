import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as E from '../src/engine.mjs';
import I18N from '../src/i18n.mjs';

// Raportul HTML autonom: scăpare completă, CSP propriu, mențiunea „nu dovedește autenticitatea” sus și jos.
const model = (over) => Object.assign({
  title: 'Caz <b>1</b>', notes: 'notă & "ghilimele"\nrând 2', generated: '2026-11-29 12:00', tool: 'Atelier de verificare 0.2.1', noauth: 'Acest raport NU dovedește autenticitatea.', lang: 'ro',
  labels: {notes: 'Note', generated: 'Generat', tool: 'Instrument', limits: 'Limite'},
  items: [{name: '<img src=x onerror=alert(1)>.jpg', meta: [['Tip', 'fișier'], ['SHA-256', 'ab12`<script>', 'code']], checks: [{name: 'Structură <i>', status: 'warn', statusLabel: 'Atenție', lines: ['octeți după EOF <script>alert(2)</script>']}, {name: 'Gol', status: 'ok', statusLabel: 'În regulă', lines: []}]}],
  limits: ['Nu poate dovedi că o imagine e autentică <3']}, over || {});

test('buildReportHtml: structură, CSP propriu, fără scripturi, lang', () => {
  const h = E.buildReportHtml(model());
  assert.match(h, /^<!doctype html>\n<html lang="ro">/);
  assert.match(h, /Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"/);
  assert.ok(!/script-src/.test(h));
  assert.ok(!/<script/i.test(h), 'niciun element script');
});

test('buildReportHtml: tot textul din model este scăpat (nume, note, constatări, limite)', () => {
  const h = E.buildReportHtml(model());
  assert.ok(!h.includes('<img') && !h.includes('<script') && !h.includes('<b>1') && !h.includes('<i>'), 'niciun marcaj injectat');
  assert.ok(h.includes('&lt;img src=x onerror=alert(1)&gt;.jpg'));
  assert.ok(h.includes('notă &amp; &quot;ghilimele&quot;'));
  assert.ok(h.includes('<code>ab12`&lt;script&gt;</code>'));
  assert.ok(h.includes('octeți după EOF &lt;script&gt;alert(2)&lt;/script&gt;'));
  assert.ok(h.includes('<li>—</li>'), 'verificare fără constatări');
});

test('buildReportHtml: mențiunea apare sus și jos; lipsește doar dacă modelul n-o dă', () => {
  const h = E.buildReportHtml(model());
  assert.equal((h.match(/NU dovedește autenticitatea/g) || []).length, 2);
  assert.ok(h.indexOf('class="notice"') < h.indexOf('<h2>'), 'sus, înaintea secțiunilor');
  assert.equal((E.buildReportHtml(model({noauth: ''})).match(/class="notice"/g) || []).length, 0);
});

test('i18n: b_rep_html și r_noauth există în toate cele 8 limbi, tradus (nu copia englezei), cu negația explicită', () => {
  const langs = ['ro', 'en', 'fr', 'de', 'es', 'it', 'hu', 'pt'], seen = new Set();
  for (const l of langs) {
    const d = I18N[l]; assert.ok(d, 'limba ' + l);
    assert.ok(d.b_rep_html && d.b_rep_html.length > 8, 'b_rep_html ' + l);
    assert.ok(d.r_noauth && d.r_noauth.length > 80, 'r_noauth ' + l);
    if (l !== 'en') assert.notEqual(d.r_noauth, I18N.en.r_noauth, 'r_noauth netradus în ' + l);
    seen.add(d.r_noauth);
  }
  assert.equal(seen.size, 8);
  assert.match(I18N.ro.r_noauth, /NU dovedește autenticitatea/); assert.match(I18N.en.r_noauth, /does NOT prove/); assert.match(I18N.de.r_noauth, /beweist NICHT/);
});

test('pagina construită: butonul „rep-html” și funcția buildReportHtml sunt în index.html, fără cereri noi', () => {
  const page = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.ok(page.includes("'rep-html'") && page.includes('buildReportHtml') && page.includes('b_rep_html'));
});
