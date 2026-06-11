#!/usr/bin/env node
/**
 * Three.js Reels  ·  bulk renderer
 *
 * Renders 100 scenes from threejs-reels.html in two aspect ratios:
 *   portrait  → 1080×1920  (Reels/Shorts/TikTok)
 *   landscape → 1920×1080  (YouTube long-form, Twitter, desktop)
 *
 * Usage:
 *   node render.js                       # both aspects, all 100
 *   node render.js --portrait            # portrait only
 *   node render.js --landscape           # landscape only
 *   node render.js --portrait 0          # just scene 1, portrait only
 *   node render.js --portrait 0 5        # scenes 1..6, portrait only
 *
 * Requirements:
 *   • Google Chrome installed
 *   • ffmpeg in PATH    (brew install ffmpeg)
 *   • npm install puppeteer-core
 */

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawn } = require('child_process');

const HTML = path.resolve(__dirname, 'threejs-reels.html');
const OUT_DIR = path.resolve(__dirname, 'videos');
const TMP_DIR = path.resolve(__dirname, '.frames');
const TOTAL = 100;
const DURATION = 10;
const FPS = 30;

const ASPECTS = {
  portrait:  { w: 1080, h: 1920, sub: 'portrait_9x16'  },
  landscape: { w: 1920, h: 1080, sub: 'landscape_16x9' },
};

function chromePath() {
  if (process.env.CHROME) return process.env.CHROME;
  const plat = os.platform();
  const candidates = {
    darwin: [
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Google Chrome Canary.app/Contents/MacOS/Google Chrome Canary',
      '/Applications/Chromium.app/Contents/MacOS/Chromium',
      '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
    ],
    linux: ['/usr/bin/google-chrome', '/usr/bin/chromium-browser', '/usr/bin/chromium'],
    win32: [
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    ],
  }[plat] || [];
  for (const c of candidates) if (fs.existsSync(c)) return c;
  throw new Error('Could not find Chrome. Set CHROME env var.');
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function runFfmpeg(args) {
  return new Promise((resolve, reject) => {
    const ff = spawn('ffmpeg', args, { stdio: ['ignore', 'ignore', 'pipe'] });
    let stderr = '';
    ff.stderr.on('data', (d) => (stderr += d.toString()));
    ff.on('error', reject);
    ff.on('exit', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg exited ${code}\n${stderr.slice(-1500)}`));
    });
  });
}

async function renderOne(browser, idx, aspectKey) {
  const aspect = ASPECTS[aspectKey];
  const num = String(idx + 1).padStart(2, '0');
  const subdir = path.join(OUT_DIR, aspect.sub);
  fs.mkdirSync(subdir, { recursive: true });
  const outFile = path.join(subdir, `scene-${num}.mp4`);
  const frameDir = path.join(TMP_DIR, `${aspectKey}-${num}`);
  process.stdout.write(`  · ${aspectKey.padEnd(9)} scene ${num}/${TOTAL} → ${path.basename(outFile)}\n`);

  fs.rmSync(frameDir, { recursive: true, force: true });
  fs.mkdirSync(frameDir, { recursive: true });

  const page = await browser.newPage();
  await page.setViewport({ width: aspect.w, height: aspect.h, deviceScaleFactor: 1 });

  // Capture page console + page errors so we see what's actually wrong
  const pageErrors = [];
  page.on('pageerror', (err) => pageErrors.push(`[pageerror] ${err.message}`));
  page.on('console', (msg) => {
    const type = msg.type();
    if (type === 'error' || type === 'warning') {
      pageErrors.push(`[${type}] ${msg.text()}`);
    }
  });
  page.on('requestfailed', (req) => {
    pageErrors.push(`[net] ${req.url()} :: ${req.failure() && req.failure().errorText}`);
  });

  const url = `file://${HTML}?render=${idx}&aspect=${aspectKey}`;
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
  try {
    await page.waitForFunction('window.__reelReady === true', { timeout: 15000 });
  } catch (e) {
    if (pageErrors.length) {
      console.error('    page diagnostics:');
      for (const m of pageErrors.slice(0, 8)) console.error('      ' + m);
    }
    throw e;
  }
  // surface scene-load error if the page set one
  const loadErr = await page.evaluate(() => window.__loadError || null);
  if (loadErr) console.error(`    ⚠ scene load error: ${loadErr}`);
  await sleep(500);

  const client = await page.target().createCDPSession();
  let stopped = false;
  let frameIdx = 0;
  const startTime = Date.now();

  client.on('Page.screencastFrame', async ({ data, sessionId }) => {
    if (stopped) return;
    try {
      const name = `f${String(frameIdx++).padStart(5, '0')}.jpg`;
      fs.writeFileSync(path.join(frameDir, name), Buffer.from(data, 'base64'));
    } catch (_) {}
    try { await client.send('Page.screencastFrameAck', { sessionId }); } catch (_) {}
  });

  await client.send('Page.startScreencast', {
    format: 'jpeg',
    quality: 92,
    maxWidth: aspect.w,
    maxHeight: aspect.h,
    everyNthFrame: 1,
  });

  await sleep(DURATION * 1000 + 300);

  stopped = true;
  try { await client.send('Page.stopScreencast'); } catch (_) {}
  await sleep(150);

  const elapsed = (Date.now() - startTime) / 1000;
  const inFps = Math.max(1, Math.round(frameIdx / elapsed));
  process.stdout.write(`      captured ${frameIdx} frames (~${inFps}fps)\n`);

  await page.close();
  if (frameIdx === 0) throw new Error('no frames captured');

  await runFfmpeg([
    '-y',
    '-loglevel', 'error',
    '-framerate', String(inFps),
    '-i', path.join(frameDir, 'f%05d.jpg'),
    '-vf', `fps=${FPS},scale=${aspect.w}:${aspect.h}:force_original_aspect_ratio=decrease,pad=${aspect.w}:${aspect.h}:(ow-iw)/2:(oh-ih)/2:black`,
    '-t', String(DURATION),
    '-r', String(FPS),
    '-c:v', 'libx264',
    '-pix_fmt', 'yuv420p',
    '-crf', '20',
    '-preset', 'medium',
    '-movflags', '+faststart',
    outFile,
  ]);
  fs.rmSync(frameDir, { recursive: true, force: true });
}

async function main() {
  const argv = process.argv.slice(2);
  const aspects = [];
  if (argv.includes('--portrait')) aspects.push('portrait');
  if (argv.includes('--landscape')) aspects.push('landscape');
  if (aspects.length === 0) aspects.push('portrait', 'landscape');

  const nums = argv.filter(a => /^\d+$/.test(a)).map(Number);
  const a = nums[0] !== undefined ? nums[0] : 0;
  const b = nums[1] !== undefined ? nums[1] : TOTAL - 1;

  if (!fs.existsSync(HTML)) {
    console.error(`× threejs-reels.html not found at ${HTML}`);
    process.exit(1);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(TMP_DIR, { recursive: true });

  const exe = chromePath();
  const count = (b - a + 1) * aspects.length;
  console.log(`▶ rendering ${count} video(s) using ${path.basename(exe)}`);
  console.log(`  aspects: ${aspects.join(', ')}`);
  console.log(`  output → ${OUT_DIR}\n`);

  const browser = await puppeteer.launch({
    executablePath: exe,
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--hide-scrollbars',
      '--disable-web-security',
      '--allow-file-access-from-files',
      '--force-device-scale-factor=1',
      '--ignore-gpu-blocklist',
      '--enable-webgl',
      '--enable-accelerated-2d-canvas',
      '--enable-unsafe-swiftshader',
      // do NOT pass --use-gl=swiftshader on macOS — it can disable WebGL entirely
    ],
    defaultViewport: null,
  });

  const t0 = Date.now();
  for (const aspect of aspects) {
    console.log(`\n— ${aspect.toUpperCase()} —`);
    for (let i = a; i <= b; i++) {
      try { await renderOne(browser, i, aspect); }
      catch (e) { console.error(`    × failed scene ${i+1} (${aspect}): ${e.message}`); }
    }
  }

  await browser.close();
  try { fs.rmSync(TMP_DIR, { recursive: true, force: true }); } catch (_) {}

  const secs = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`\n✓ done in ${secs}s. Files in ${OUT_DIR}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
