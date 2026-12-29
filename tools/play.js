// Robot viewer: opens each story, clicks nothing, and checks that it plays to its end and scrolls down by itself.
// npm i puppeteer-core, then: node tools/play.js            Set SHOTS=folder for pictures, REAL=1 for real speed.
const puppeteer = require('puppeteer-core');
const root = 'file://' + require('path').resolve(__dirname, '..') + '/';
(async () => {
  const browser = await puppeteer.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  let bad = 0;
  for (const s of (process.env.ONLY || 'opening bottlenecks').split(' ')) {
    const page = await browser.newPage(), errs = [];
    await page.setViewport({ width: 1200, height: 850 });
    page.on('pageerror', e => errs.push(String(e))); page.on('console', m => m.type() === 'error' && errs.push(m.text()));
    if (!process.env.REAL) await page.evaluateOnNewDocument(() => { window.PLAY_FAST = true; });
    await page.goto(root + 'index.html#' + s);
    const t0 = Date.now(); let ended = false, ups = 0, y = 0, hidden = 0, n = 0;
    while (!ended && !errs.length && Date.now() - t0 < (process.env.REAL ? 420000 : 45000)) {
      const r = await page.evaluate(() => { const l = document.querySelector('#story').lastElementChild, e = l && l.lastElementChild; return { ended: PLAY.ended, y: scrollY, paused: document.body.classList.contains('paused'), low: e ? e.getBoundingClientRect().bottom > innerHeight - 56 : false }; });
      if (r.y < y) ups++; y = r.y; if (r.low) hidden++; if (r.paused) errs.push('paused by itself'); ended = r.ended;
      if (process.env.SHOTS && n++ % (process.env.REAL ? 3 : 12) === 0) await page.screenshot({ path: process.env.SHOTS + '/' + s + '-' + String(n).padStart(4, '0') + '.png' });
      await new Promise(k => setTimeout(k, process.env.REAL ? 1000 : 40));
    }
    console.log(s, ended ? 'ENDED' : 'STUCK', Math.round((Date.now() - t0) / 1000) + 's', 'scrolled to', Math.round(y), 'moved up', ups, 'newest below view', hidden, errs.length ? 'ERRORS ' + [...new Set(errs)].join(' | ') : 'no errors');
    if (!ended || errs.length || ups) bad++;
    await page.close();
  }
  await browser.close(); process.exit(bad ? 1 : 0);
})();
