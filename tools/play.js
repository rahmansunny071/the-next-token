// Robot viewer: opens each story, clicks nothing, and checks that it plays to its end and scrolls down by itself.
// Then it uses the places beside the stories, as tools/practice.js says.
// npm i puppeteer-core, then: node tools/play.js            Set SHOTS=folder for pictures, REAL=1 for real speed, JOBS=n for n stories at a time (5).
const puppeteer = require('puppeteer-core');
const root = 'file://' + require('path').resolve(__dirname, '..') + '/';
// every story on the home page, so a new one is tested as soon as it has a card
const STORIES = [...require('fs').readFileSync(require('path').join(__dirname, '..', 'index.html'), 'utf8').matchAll(/href="#([^"]+)"[^>]* data-story=/g)].map(m => m[1]);
// and every place beside the stories, which tools/practice.js knows how to use
const PRACTICE = require('./practice.js');
(async () => {
  let bad = 0;
  const todo = process.env.ONLY ? process.env.ONLY.split(' ') : [...STORIES, ...Object.keys(PRACTICE)];
  const watch = async s => {
    const browser = await puppeteer.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
    const page = await browser.newPage(), errs = [];
    await page.setViewport({ width: 1200, height: 850 });
    page.on('pageerror', e => errs.push(String(e))); page.on('console', m => m.type() === 'error' && errs.push(m.text()));
    if (!process.env.REAL) await page.evaluateOnNewDocument(() => { window.PLAY_FAST = true; });
    await page.goto(root + 'index.html#' + s);
    if (PRACTICE[s]) {
      const wrong = await PRACTICE[s](page).catch(e => String(e)); if (wrong) errs.push(wrong);
      console.log(s, errs.length ? 'ERRORS ' + [...new Set(errs)].join(' | ') : 'works'); if (errs.length) bad++;
      return browser.close();
    }
    const t0 = Date.now(); let ended = false, ups = 0, y = 0, hidden = 0, n = 0;
    while (!ended && !errs.length && Date.now() - t0 < (process.env.REAL ? 900000 : 120000)) {
      const r = await page.evaluate(() => { const l = document.querySelector('#story').lastElementChild, e = l && l.lastElementChild; return { ended: PLAY.ended, y: scrollY, paused: document.body.classList.contains('paused'), low: e ? e.getBoundingClientRect().bottom > innerHeight - 56 : false }; });
      if (r.y < y) ups++; y = r.y; if (r.low) hidden++; if (r.paused) errs.push('paused by itself'); ended = r.ended;
      if (process.env.SHOTS && n++ % (process.env.REAL ? 3 : 12) === 0) await page.screenshot({ path: process.env.SHOTS + '/' + s + '-' + String(n).padStart(4, '0') + '.png' });
      await new Promise(k => setTimeout(k, process.env.REAL ? 1000 : 40));
    }
    console.log(s, ended ? 'ENDED' : 'STUCK', Math.round((Date.now() - t0) / 1000) + 's', 'scrolled to', Math.round(y), 'moved up', ups, 'newest below view', hidden, errs.length ? 'ERRORS ' + [...new Set(errs)].join(' | ') : 'no errors');
    if (!ended || errs.length || ups) bad++;
    await browser.close();
  };
  // several at a time, each in its own browser: tabs in one browser slow each other down
  await Promise.all(Array.from({ length: +process.env.JOBS || 5 }, async () => { while (todo.length) await watch(todo.shift()); }));
  process.exit(bad ? 1 : 0);
})();
