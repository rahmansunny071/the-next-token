// What the robot viewer (tools/play.js) checks in the places beside the stories. Each check gets a page that is open
// at its address, and returns what went wrong, or nothing.
module.exports = {
  // Every deck opens, and every card of it turns to an answer that is there and that fits on the card, also with its math open.
  cards: async page => {
    const decks = await page.evaluate(() => document.querySelectorAll('.deck').length); let seen = 0;
    if (decks !== 10) return decks + ' decks in place of 10';
    for (let d = 0; d < decks; d++) {
      const n = await page.evaluate(async d => {
        EXTRAS.open('cards'); document.querySelectorAll('.deck')[d].click();
        const tick = () => new Promise(r => setTimeout(r, 60)), name = document.querySelector('#extra h2').textContent; let n = 0;
        while (!document.querySelector('.over')) {
          const card = document.querySelector('.flash'), front = card.querySelector('.front'), back = card.querySelector('.reverse'), a = back.querySelector('.a').textContent.trim(), at = name + ', ' + front.textContent;
          if (!a || !front.querySelector('.q').textContent) return 'an empty card in ' + at;
          if (front.textContent.includes(a)) return 'the front shows the answer in ' + at;
          if ([front, back].some(f => f.scrollWidth > f.clientWidth + 1 || f.scrollHeight > f.clientHeight + 1)) return 'text past the edge in ' + at;
          if (!card.classList.contains('turned')) card.click(); await tick(); n++;
          const m = card.isConnected && back.querySelector('.mathBtn'), pause = document.querySelector('#extra .tools button');
          if (m) {
            m.click(); if (back.querySelector('.math').hidden || !back.querySelector('.math').textContent) return 'no math behind the button in ' + at;
            if (pause.textContent !== 'Play') return 'a card that does not wait while its math is open in ' + at;
            if (back.scrollWidth > back.clientWidth + 1 || back.scrollHeight > back.clientHeight + 1) return 'math past the edge in ' + at;
            m.click(); if (!back.querySelector('.math').hidden) return 'math that does not close in ' + at; EXTRAS.maths = (EXTRAS.maths || 0) + 1;
          }
          if (card.isConnected && !card.classList.contains('turned')) return 'a card that does not turn in ' + at;
          if (card.isConnected) card.click(); for (let i = 0; i < 40 && card.isConnected; i++) await tick();
          if (card.isConnected) return 'a card that stays on the table in ' + at;
        }
        return n;
      }, d);
      if (typeof n === 'string') return n; seen += n;
    }
    const all = await page.evaluate(() => CONCEPTS.cards.reduce((n, c) => n + c.asks.length, 0));
    if (seen !== all) return seen + ' cards seen of ' + all;
    if (!await page.evaluate(() => EXTRAS.maths)) return 'no card has "Show the math"';
  },
  // A deck goes through all its cards by itself, with nobody there.
  'cards/generalisation': async page => { for (let i = 0; i < 300; i++) { if (await page.evaluate(() => !!document.querySelector('.over'))) return; await new Promise(r => setTimeout(r, 200)); } return 'the deck does not end by itself'; },
  // A missed card comes back after four others, its mark survives a reload, and knowing it takes the mark away.
  'cards/serving-quality': async page => {
    const seen = await page.evaluate(async () => {
      const seen = [], tick = () => new Promise(r => setTimeout(r, 60));
      for (let n = 0; n < 6; n++) { const card = document.querySelector('.flash'); seen.push(card.querySelector('.front').textContent); if (!card.classList.contains('turned')) card.click(); await tick(); card.querySelector(n ? '.known' : '.missed').click(); while (card.isConnected) await tick(); if (!n) EXTRAS.marked = localStorage.getItem('the-next-token-cards'); }
      return { seen, marked: EXTRAS.marked };
    });
    if (seen.seen[5] !== seen.seen[0] || new Set(seen.seen).size !== 5) return 'the missed card did not come back after four others: ' + seen.seen.join(', ');
    if (!/"missed"/.test(seen.marked)) return 'the missed card was not kept';
    await page.goto(page.url().split('#')[0] + '?again#cards');
    const decks = await page.evaluate(() => document.querySelector('#extra').textContent);
    if (/Cards you missed/.test(decks) || !/21 cards, 5 known/.test(decks)) return 'the marks are not right after a reload: ' + decks;
  },
  // A story told to its end earns its cards; they are on the board, stay after a reload, and lead back to the story.
  board: async page => {
    const n = await page.evaluate(() => document.querySelectorAll('.chip').length), all = await page.evaluate(() => CONCEPTS.cards.length);
    if (n !== all) return n + ' cards on the board of ' + all;
    const empty = await page.evaluate(() => { for (const c of document.querySelectorAll('.chip')) { c.click(); const d = document.querySelector('dialog.entry'); if (!d || d.querySelectorAll('p').length < 5) return c.textContent; d.close(); d.remove(); } });
    if (empty) return 'no entry for ' + empty;
    await page.evaluate(() => { EXTRAS.close(); PLAY.go('batching/5'); });
    await page.waitForFunction(() => PLAY.ended && document.querySelector('.end .chips'), { timeout: 60000 });
    await page.goto(page.url().split('#')[0] + '?again#board');
    const earned = await page.evaluate(() => [...document.querySelectorAll('.chip.earned')].map(c => c.textContent).join(', '));
    if (earned !== 'Batching, Continuous batching') return 'the cards earned are not those of the story: ' + earned;
    await page.evaluate(() => { document.querySelector('.chip.earned').click(); document.querySelector('dialog .told').click(); });
    if (!(await page.evaluate(() => location.hash.startsWith('#batching') && !document.body.classList.contains('extra') && document.body.classList.contains('playing')))) return 'a card does not lead back to its story';
  },
  // Every grouping shows its cards, and every question can be answered by picking cards.
  'board/phase': page => page.evaluate(async () => {
    const chips = () => [...document.querySelectorAll('.chip')], press = t => [...document.querySelectorAll('#extra button')].find(b => b.textContent === t).click(), all = CONCEPTS.cards.length;
    if (chips().length !== all) return chips().length + ' cards by phase of ' + all;
    if (document.querySelectorAll('svg.line').length < 6) return 'the phases have no lines';
    press('By what it does to the work'); const work = Object.values(PLACES).filter(p => p[2]).length; if (chips().length !== work) return chips().length + ' cards by kind of work of ' + work;
    press('Ask me');
    for (const q of QUESTIONS) {
      const chip = n => chips().find(c => c.textContent === n), panel = () => document.querySelector('.quiz').textContent;
      if (!panel().includes(q.ask)) return 'the question is not shown: ' + q.ask;
      const wrong = CONCEPTS.cards.find(c => !q.right.includes(c.name)).name; chip(wrong).click(); if (!chip(wrong).classList.contains('wrong')) return 'a wrong card is not marked: ' + q.ask;
      q.right.slice(0, q.need).forEach(n => chip(n).click());
      if (!chip(q.right[0]).classList.contains('right') || !panel().includes(q.says || 'What does it cost?')) return 'the answer does not come: ' + q.ask;
      if (q !== QUESTIONS[QUESTIONS.length - 1]) press('Next question');
    }
    press('Back to the board'); if (!document.querySelector('.quiz').hidden) return 'the questions do not close';
  }),
  // The home page: the nav goes to every chapter, a click on a stage shows its stories only, and every shelf moves sideways to its last story.
  home: page => page.evaluate(async () => {
    const tick = () => new Promise(r => setTimeout(r, 80)), all = s => [...document.querySelectorAll(s)], names = all('#chapters button').map(b => b.textContent).join(' | ');
    if (names !== 'From a conversation to learning | The machinery | Reading (Pre-training) | Task Execution (SFT) | Feedback (Reinforcement Learning) | Deployment | Evaluation | Practise what you have seen | The Clinic: what went wrong') return 'the nav has ' + names;
    if (/Listen/.test(document.querySelector('#home').textContent)) return 'Listen is on the home page';
    for (const b of all('#chapters button')) {
      b.click(); await tick(); const c = document.querySelector('[data-chapter="' + b.textContent + '"]'), top = (c.closest('.stages') || c).getBoundingClientRect().top;
      if (!c.offsetParent || top < 0 || top > innerHeight) return 'the nav does not go to ' + b.textContent;
      if (!b.classList.contains('now')) return 'the nav does not mark ' + b.textContent;
    }
    for (const [i, b] of all('.map button').entries()) {
      b.click(); const open = all('.stage').filter(s => s.offsetParent); if (open.length !== 1 || open[0].dataset.chapter !== b.textContent) return 'the stage does not open: ' + b.textContent;
      for (const s of all('.shelf').filter(s => s.offsetParent)) {
        const cards = [...s.children]; if (new Set(cards.map(c => c.offsetTop)).size !== 1) return 'a shelf that is not one row';
        for (let n = 0; n < 40 && !s.previousSibling.children[1].disabled && !s.previousSibling.hidden; n++) { s.scrollLeft += s.clientWidth; await tick(); }
        if (cards.pop().getBoundingClientRect().right > s.getBoundingClientRect().right + 1) return 'a shelf that does not show its last story';
      }
    }
    if (document.documentElement.scrollWidth > document.documentElement.clientWidth) return 'the page itself moves sideways';
  }),
  // The modes: a change in the middle of a story carries on at the same topic, and the choice is there after a reload.
  'heads/2': async page => {
    const mode = m => page.evaluate(m => { document.querySelector('#modes [data-mode=' + m + ']').click(); return new Promise(r => setTimeout(() => r(location.hash), 150)); }, m), title = await page.evaluate(() => PLAY.topics(['transformer-3-many-heads'])[2].title);
    await page.evaluate(() => { window.PLAY_FAST = false; PLAY.setPaused(true); });
    const tape = await mode('audio'); if (!/^#listen\/the-transformer\/2\/2$/.test(tape)) return 'Audio goes to ' + tape;
    if (await page.evaluate(() => document.querySelector('.tape .title').textContent) !== title) return 'the tape is not at the same topic';
    const back = await mode('silent'); if (back !== '#heads/2') return 'the pictures go to ' + back;
    if (await page.evaluate(() => document.querySelector('#extra').textContent || !document.body.classList.contains('playing') || PLAY.clip())) return 'the pictures do not play, or not without a voice';
    await mode('audio'); await page.evaluate(() => document.querySelector('#back').click());
    if (await page.evaluate(() => { document.querySelector('[href="#masks"]').click(); return location.hash; }) !== '#listen/the-transformer/1') return 'a story does not play as a tape in Audio';
    await page.goto(page.url().split('#')[0] + '?again#listen');
    if (await page.evaluate(() => location.hash || !document.querySelector('#home').offsetParent || document.querySelector('#modes [data-mode=audio]').getAttribute('aria-pressed') !== 'true')) return 'the mode is not kept';
  },
  // Every story has a tape whose recordings are there.
  listen: async page => {
    const lost = await page.evaluate(() => EXTRAS.listen.places().flatMap(p => p.cards).flatMap(c => { const t = EXTRAS.listen.story(c); return t.filter(x => x.text).length < 5 || t.some(x => !(x.d > 0) || !x.src) ? [c.dataset.name] : []; }));
    if (lost.length) return 'no whole tape for ' + lost.join(', ');
    if (await page.evaluate(() => EXTRAS.listen.places().flatMap(p => p.cards).length !== document.querySelectorAll('[data-story]').length)) return 'a story is on no tape';
  },
  // A tape goes on with every timer of the page stopped, as on a locked phone.
  'listen/inference/3': async page => {
    const topic = () => page.evaluate(() => document.querySelector('.tape .title').textContent + ' | ' + document.querySelector('.tape .said').textContent), seen = new Set();
    await page.evaluate(() => { window.setTimeout = window.setInterval = window.requestAnimationFrame = () => 0; });
    for (let i = 0; i < 200 && seen.size < 8; i++) { seen.add(await topic()); await new Promise(r => setTimeout(r, 100)); }
    if (seen.size < 8) return 'the tape stands still at ' + [...seen].pop();
    await page.evaluate(() => { [...document.querySelectorAll('.tape button')].find(b => b.textContent === 'Pause').click(); }); await new Promise(r => setTimeout(r, 300));
    const held = await topic(); await new Promise(r => setTimeout(r, 1500)); if (held !== await topic()) return 'Pause does not hold the tape';
    await page.evaluate(() => { [...document.querySelectorAll('.tape button')].find(b => b.textContent === 'Next story').click(); }); if (!/Four ways to a smaller cache/.test(await page.evaluate(() => document.querySelector('.tape').textContent))) return 'Next story does not go to the next story';
  },
  // Only the questions of finished stories are asked, and they play to their end without a click: question, pause, answer.
  recall: async page => {
    const text = () => page.evaluate(() => document.querySelector('#extra').textContent);
    if (!/There is none yet/.test(await text())) return 'questions are asked before a story is finished';
    const want = await page.evaluate(() => { localStorage.setItem('llm-playground-finished', '["batching","attention"]'); const own = ['batching', 'attention'].flatMap(h => document.querySelector('[data-story][href="#' + h + '"]').dataset.story.split(' ')).flatMap(id => PLAY.parse(PLAY.scenes[id].script).steps).filter(s => s.t === 'aloud'); EXTRAS.open('recall'); return own.map(s => [s.q, s.a]); });
    const heard = [];
    for (let i = 0; i < 1500; i++) { const t = await page.evaluate(() => { const s = document.querySelector('.said p'); return s ? s.textContent : 'over'; }); if (t !== heard[heard.length - 1]) heard.push(t); if (t === 'over') break; await new Promise(r => setTimeout(r, 40)); }
    if (heard[heard.length - 1] !== 'over') return 'recall does not end by itself';
    const flat = t => t.replace(/\s+/g, ' ');
    if (heard.length !== want.length * 2 + 1) return heard.length - 1 + ' lines heard in place of ' + want.length * 2;
    for (const [q, a] of want) { const i = heard.indexOf(flat(q)); if (i < 0 || heard[i + 1] !== flat(a)) return 'not asked, or without its answer: ' + q; }
  },
  // "Dive deeper" opens the part a topic is told from, holds the story, follows a link and comes back, and lets the story go on.
  // Then every part of every chapter is opened: its figures are there, and nothing but a wide table or formula is wider than the panel.
  'attention/2': async page => {
    await page.waitForFunction(() => !document.querySelector('#deeperBtn').hidden); await page.evaluate(() => { window.PLAY_FAST = false; document.querySelector('#deeperBtn').click(); });
    await page.waitForSelector('#deeper.show h2');
    const now = () => page.evaluate(() => ({ title: document.querySelector('#deeper h2').textContent, paused: document.body.classList.contains('paused'), open: document.querySelector('#deeper').classList.contains('show') }));
    const one = await now(); if (one.title !== 'The mechanism, as a soft lookup' || !one.paused) return 'Dive deeper opens "' + one.title + '", and the story ' + (one.paused ? 'waits' : 'goes on');
    if (await page.evaluate(() => !!document.querySelector('#deeper article details[open]'))) return 'the math is open at first';
    await page.evaluate(() => PLAY.deeper.show('ch02_transformer#masks')); await page.evaluate(() => document.querySelector('#deeper .back').click()); await new Promise(r => setTimeout(r, 100)); if ((await now()).title !== one.title) return 'Back does not go back';
    await page.evaluate(() => document.querySelector('#deeper .close').click()); const end = await now(); if (end.open || end.paused) return 'the story does not go on after Close';
    return page.evaluate(async () => {
      PLAY.setPaused(true); const box = document.querySelector('#deeper'), bad = [], files = [...new Set(Object.values(PLAY.deeper.map).flat().map(t => t.split('#')[0]))];
      for (const f of files) {
        await PLAY.deeper.show(f);
        for (const id of PLAY.deeper.parts(f)) {
          await PLAY.deeper.show(f + '#' + id); box.querySelectorAll('article details').forEach(d => (d.open = true));
          for (const i of box.querySelectorAll('img')) { i.loading = 'eager'; await i.decode().catch(() => bad.push('no figure ' + i.src)); }
          if (box.scrollWidth > box.clientWidth + 1) bad.push('too wide: ' + f + '#' + id);
        }
      }
      return bad.join(' | ');
    });
  },
};
