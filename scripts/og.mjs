// Regenerates the share images in public/og/ (one per page and language).
// Run it after changing titles or photos:  npm run og
// Needs Playwright with Chromium: npm i -D playwright && npx playwright install chromium
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');

const PORT = 4399;
const BASE = `http://localhost:${PORT}/coco/og/`;

const server = spawn('npx', ['astro', 'dev', '--port', String(PORT)], {
  env: { ...process.env, OG_CARDS: '1' },
  stdio: ['ignore', 'pipe', 'inherit'],
});
await new Promise((resolve, reject) => {
  server.stdout.on('data', (d) => d.toString().includes(`localhost:${PORT}`) && resolve());
  server.on('exit', () => reject(new Error('astro dev exited')));
});

const ids = ['en', 'fr'].flatMap((l) =>
  ['home', 'about', 'work', 'experience', 'contact', 'work-com-dazur', 'work-virage-media', 'work-operation-lifeline'].map((p) => `${l}-${p}`),
);

mkdirSync('public/og', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
try {
  for (const id of ids) {
    const res = await page.goto(BASE + id + '/', { waitUntil: 'networkidle' });
    if (!res?.ok()) throw new Error(`Card ${id}: HTTP ${res?.status()}`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `public/og/${id}.jpg`, type: 'jpeg', quality: 82 });
    console.log('✓', id);
  }
} finally {
  await browser.close();
  server.kill();
}
