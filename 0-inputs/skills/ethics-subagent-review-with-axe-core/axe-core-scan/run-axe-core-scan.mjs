// Usage: node run-axe-core-scan.mjs [site-dir] [report.json]
// - [site-dir] defaults to the current directory
// - The full JSON report is written only when a path is provided
import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
process.env.PLAYWRIGHT_BROWSERS_PATH = path.join(here, 'browser'); // Note: 0-pipeline/0-setup.py installs the browser beside this file
const { chromium } = await import('playwright');
const { default: AxeBuilder } = await import('@axe-core/playwright');

const dir = path.resolve(process.argv[2] ?? '.');
const out = process.argv[3];
const ORIGIN = 'http://localhost';
const skip = new Set(['node_modules', '.agents', '.git']);
const pages = fs.readdirSync(dir, { recursive: true })
  .filter(f => f.endsWith('.html') && !f.split(path.sep).some(p => skip.has(p)))
  .sort((a, b) => (a === 'index.html' ? -1 : b === 'index.html' ? 1 : a.localeCompare(b)));

// These launch configs let the browser start inside the Codex sandbox
const browser = await chromium.launch({ chromiumSandbox: false, args: ['--no-sandbox', '--single-process', '--no-zygote', '--disable-gpu', '--disable-dev-shm-usage'] });
const context = await browser.newContext();
// Serve the directory straight from disk (no web server) and block every outside request so a scan never depends on the network
await context.route('**/*', route => {
  const url = route.request().url();
  if (!url.startsWith(ORIGIN + '/')) return route.abort();
  const file = path.join(dir, decodeURIComponent(new URL(url).pathname));
  return fs.existsSync(file) && fs.statSync(file).isFile()
    ? route.fulfill({ path: file })
    : route.fulfill({ status: 404, body: 'not found' });
});

const bucket = list => ({
  rules: list.length,
  nodes: list.reduce((n, v) => n + v.nodes.length, 0),
  items: list.map(v => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length, targets: v.nodes.slice(0, 5).map(n => n.target.join(' ')) })),
});

async function scan(page, name, interaction = null) {
  const r = await new AxeBuilder({ page }).analyze();
  const primary = r.violations.filter(v => v.tags.includes('wcag2a') || v.tags.includes('wcag2aa'));
  const best = r.violations.filter(v => v.tags.includes('best-practice'));
  const other = r.violations.filter(v => !primary.includes(v) && !best.includes(v));
  return {
    state: name, interaction, axeVersion: r.testEngine.version,
    elements: await page.evaluate(() => document.querySelectorAll('*').length),
    primary: bucket(primary), bestPractice: bucket(best), other: bucket(other), incomplete: bucket(r.incomplete),
  };
}

const states = [];
for (const file of pages) {
  const page = await context.newPage();
  await page.goto(`${ORIGIN}/${file.split(path.sep).join('/')}`, { waitUntil: 'networkidle' });
  states.push(await scan(page, `${file}: initial load`));
  if (file === 'index.html') {
    const field = page.locator('input[type=text], input[type=search], input:not([type])').filter({ visible: true }).first();
    const button = page.locator('button, [role=button], input[type=submit]').filter({ visible: true }).first();
    let did = null;
    try {
      if (await field.count()) { await field.fill('a'); await field.press('Enter'); did = 'typed "a" in the first text field and pressed Enter'; }
      else if (await button.count()) { await button.click(); did = 'clicked the first button'; }
    } catch { did = null; }
    if (did) { await page.waitForTimeout(500); states.push(await scan(page, `${file}: after one interaction`, did)); }
  }
  await page.close();
}
await browser.close();

for (const s of states) {
  console.log(`\n${s.state}${s.interaction ? ` (${s.interaction})` : ''}`);
  console.log(`  WCAG 2 A/AA violations: ${s.primary.rules} rules, ${s.primary.nodes} elements | best-practice: ${s.bestPractice.rules} rules, ${s.bestPractice.nodes} elements | other: ${s.other.rules} rules | needs review: ${s.incomplete.rules} rules, ${s.incomplete.nodes} elements | page elements: ${s.elements}`);
  for (const [label, b] of [['WCAG 2 A/AA', s.primary], ['best-practice', s.bestPractice], ['other', s.other]])
    for (const v of b.items) console.log(`  - [${label}] ${v.id} (${v.impact}): ${v.help}; ${v.nodes} element(s), e.g. ${v.targets[0]}`);
}
if (!states.length) console.log('No .html files found.');
if (out) fs.writeFileSync(out, JSON.stringify({ dir: path.basename(dir), states }, null, 2));
