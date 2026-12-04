// docs/highflat-jp-dns-switch.html から管理者向けの PDF を作る。
// 使い方: TXT_NAME=... TXT_VALUE=... node scripts/dns-doc-pdf.mjs [出力先.pdf]
// TXT_NAME / TXT_VALUE は GitHub の組織の Settings → Pages → Add a domain に出る値をコピーする。
// 空のときは「担当が記入」と赤字で出る(送る前に必ず埋める)。
// Playwright のブラウザの版が合わないときは CHROMIUM_PATH に実行ファイルを渡す。
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const out = process.argv[2] ?? path.join(root, 'docs', 'highflat-jp-dns-switch.pdf');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const fill = (v) =>
  v ? `<span class="v">${esc(v)}</span>` : '<span class="ph">★ 担当が記入</span>';

const html = readFileSync(path.join(root, 'docs', 'highflat-jp-dns-switch.html'), 'utf8')
  .replace('__TXT_NAME__', fill(process.env.TXT_NAME ?? ''))
  .replace('__TXT_VALUE__', fill(process.env.TXT_VALUE ?? ''));
const tmp = path.join(mkdtempSync(path.join(process.env.TMPDIR ?? tmpdir(), 'dnsdoc-')), 'doc.html');
writeFileSync(tmp, html);

const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
);
const page = await browser.newPage();
await page.goto('file://' + tmp, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log(out, process.env.TXT_NAME && process.env.TXT_VALUE ? '' : '(TXT は未記入)');
