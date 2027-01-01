// Screenshots of the main screens at phone width, light and dark, plus a desktop view, and a check that
// nothing is wider than the screen. Run by GitHub on every pull request (.github/workflows/checks.yml).
// Needs Playwright, which only the check installs: the app itself has no dependencies.
import { chromium } from 'playwright';
import { mkdirSync, appendFileSync } from 'node:fs';

const base = process.env.BASE || 'http://localhost:5173/';
const out = 'phone-shots';
mkdirSync(out, { recursive: true });

// [name, hash, what to do once the page is drawn]
const SCREENS = [
  ['home', '#/', async (p) => { await p.locator('#results .grp button').nth(8).click(); }],
  ['topic-sepsis-icu', '#/topic/icu-sepsis', null],
  ['topic-thyroid-adrenal-icu', '#/topic/icu-endocrine', null],
  ['calculator-sofa', '#/tools?open=sofa', null],
  ['settings', '#/', async (p) => { await p.click('#open-settings'); }],
];
const VIEWS = [['phone-light', 390, 844, 'light'], ['phone-dark', 390, 844, 'dark'], ['desktop-light', 1280, 800, 'light']];

const browser = await chromium.launch();
const wide = [];
const rows = [];
for (const [view, width, height, colorScheme] of VIEWS) {
  const context = await browser.newContext({ viewport: { width, height }, colorScheme, deviceScaleFactor: width < 500 ? 2 : 1 });
  for (const [name, hash, act] of SCREENS) {
    const page = await context.newPage();
    await page.goto(base + hash, { waitUntil: 'networkidle' });
    const ok = page.locator('#warning[open] button[value="ok"]');
    if (await ok.count()) await ok.click();
    if (act) await act(page);
    await page.waitForTimeout(300);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 1) wide.push(`${view} ${name}: ${over}px wider than the screen`);
    await page.screenshot({ path: `${out}/${view}-${name}.png`, fullPage: name !== 'settings' });
    rows.push(`| ${view} | ${name} | ${over > 1 ? `${over}px too wide` : 'fits'} |`);
    await page.close();
  }
  await context.close();
}
await browser.close();

const summary = ['### Phone-width check', '', '| View | Screen | Width |', '|---|---|---|', ...rows, '', 'Screenshots are in the "phone-shots" artifact of this run.'].join('\n');
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary + '\n');
if (wide.length) { console.error(`\nToo wide:\n${wide.join('\n')}`); process.exit(1); }
