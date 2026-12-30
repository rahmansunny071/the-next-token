// Pictures for "The examples to copy". The conversations are from chapter 4, section 2.
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, machine, wait, picture } = PLAY.film, { LEFT, BOLD, RED, PALE, all, clear, show, box, card, write, buttons, stay, arrow, range, pulse } = PLAY.film.post;
  const USER = '#dfe8f5', REPLY = '#d9ece4';
  // One turn of a conversation: the name of the speaker, and what is said.
  const turn = (par, y, who, text, o) => { o = Object.assign({ size: 32, x: 60, name: 190 }, o); const u = who !== 'assistant', g = G(par, 0, 0); T(g, o.x, y + o.size * 1.15, who, o.size * .85, u ? C.blue : C.green, LEFT); g.say = card(g, o.x + o.name, y, [text], { size: o.size, pad: 12, fill: u ? USER : REPLY }); return g; };
  PLAY.film.post.turn = turn;
  // A row of the dataset, small: bars for the turns.
  const row = (par, x, y, turns, s) => { const g = G(par, x, y, s || 1); box(g, 0, 0, 190, 22 + turns.length * 24, C.paper, { stroke: '#cbbf9f', 'stroke-width': 2 }); turns.forEach((c, i) => box(g, 14, 14 + i * 24, 110 + (i * 31) % 50, 15, c, { rx: 5 })); return g; };

  picture('demo-row', (p, svg) => {
    let r;
    return {
      async row() { turn(svg, 80, 'system', 'You are a helpful assistant.'); await wait(700); turn(svg, 180, 'user', 'Capital of France?'); await wait(700); r = turn(svg, 280, 'assistant', 'Paris.'); await write(r.say, 200); },
      async reply() { r.say.rect.setAttribute('stroke', C.orange); r.say.rect.setAttribute('stroke-width', 6); pulse(r.say, 500).catch(() => {}); arrow(svg, 480, 312, 400, 312, C.orange); show(T(svg, 500, 324, 'demonstration', 38, C.orange, LEFT)); },
      async same() { await clear(svg); for (const [i, [t, v, c]] of [['the model', 'the same', C.mute], ['the training step', 'the same', C.mute], ['the data', 'conversations', C.orange]].entries()) { const y = 110 + i * 140; T(svg, 90, y + 30, t, 38, C.ink, LEFT); await pop(hide(chip(svg, 690, y + 18, v, { size: 38, w: 350, fill: c, ink: '#fff' })), 300); await wait(400); } },
    };
  });

  const TALK = [['user', 'Capital of France?'], ['assistant', 'Paris.'], ['user', 'And of Italy?'], ['assistant', 'Rome.'], ['user', 'Which of the two is larger?'], ['assistant', 'Rome, by population.']];
  picture('turns', (p, svg) => {
    const g = G(svg); let L;
    return {
      async single() { T(g, 60, 90, 'single-turn', 40, C.orange, LEFT); turn(g, 140, ...TALK[0]); await wait(400); turn(g, 230, ...TALK[1]); },
      async multi() { await clear(svg); L = []; for (const [i, t] of TALK.entries()) { L.push(turn(svg, 20 + i * 84, ...t, { size: 32 })); await wait(260); } for (const i of [1, 3, 5]) { L[i].say.rect.setAttribute('stroke', C.orange); L[i].say.rect.setAttribute('stroke-width', 6); T(svg, 880, 65 + i * 84, (i + 1) / 2, 44, C.orange, BOLD); pulse(L[i].say, 400).catch(() => {}); await wait(450); } },
      async alone() { [0, 1, 4, 5].forEach(i => fade(L[i], .15, 400).catch(() => {})); await wait(1700); fade(L[0], 1, 400).catch(() => {}); arrow(svg, 580, 200, 600, 75, C.blue); await wait(300); },
    };
  });

  picture('follow-up', (p, svg) => {
    const g = G(svg), few = () => range(12).map(i => row(g, 70 + (i % 4) * 215, 60 + Math.floor(i / 4) * 140, [C.blue, C.green], 1));
    return {
      async guess() { for (const r of few().map(hide)) { fade(r, 1, 250).catch(() => {}); await wait(110); } T(g, 480, 510, 'only single-turn rows', 34, C.mute, BOLD); },
      async new() { await clear(svg); turn(svg, 40, ...TALK[0]); turn(svg, 125, ...TALK[1]); await wait(1300); S('path', { d: 'M40 220 H920', stroke: RED, 'stroke-width': 6, 'stroke-dasharray': '18 14' }, svg); turn(svg, 260, ...TALK[2]); T(svg, 480, 440, 'a new conversation', 42, RED, BOLD); },
      async reward() { await clear(svg); const a = row(svg, 150, 210, [C.blue, C.green], 1.6), b = row(svg, 550, 90, [C.blue, C.green, C.blue, C.green, C.blue, C.green], 1.6); T(svg, 300, 440, 'nothing earlier', 36, RED, BOLD); T(svg, 702, 440, 'earlier turns to use', 36, C.green, BOLD); show(a); await show(b); },
    };
  });

  picture('mixture', (p, svg) => {
    const g = G(svg), label = (x, y, l) => l.forEach((t, i) => T(g, x, y + i * 38, t, 30, C.ink, BOLD));
    return {
      async kinds() { show(row(g, 80, 70, [C.blue, C.green], 1.3)); label(204, 215, ['one question']); await wait(700); show(row(g, 380, 50, [C.blue, C.green, C.blue, C.green], 1.3)); label(504, 245, ['a conversation']); },
      async system() { show(row(g, 680, 70, [C.gold, C.blue, C.green], 1.3)); label(804, 230, ['a system prompt']); },
      async more() { show(row(g, 200, 300, [C.blue, C.purple, C.dark, C.green], 1.3)); label(324, 490, ['a tool call']); await wait(1900); show(row(g, 560, 330, [C.blue, RED], 1.3)); label(684, 490, ['decline, or ask']); },
    };
  });

  picture('writers', (p, svg) => {
    const person = (par, x, y, s) => { const g = G(par, x, y, s); S('circle', { cx: 0, cy: -58, r: 34, fill: C.orange }, g); S('path', { d: 'M-58 60 Q-58 -14 0 -14 Q58 -14 58 60 Z', fill: C.orange }, g); return g; };
    return {
      async people() { person(svg, 220, 270, 1.5); await wait(300); for (const i of range(3)) { show(row(svg, 470, 90 + i * 130, [C.blue, C.green], 1.3)); await wait(900); } T(svg, 220, 440, 'slow, expensive', 34, C.mute, BOLD); T(svg, 220, 490, 'the best control', 34, C.green, BOLD); },
      async teacher() { await clear(svg); const m = machine(svg, 220, 210, 1.25); m.work(1); T(svg, 220, 385, 'teacher', 40, C.dark, BOLD); const s = machine(svg, 790, 235, .7); T(svg, 790, 385, 'student', 40, C.dark, BOLD); for (const i of range(4)) { const r = row(svg, 390, 200, [C.blue, C.green], .9); await fly(r, 630, 200, 800); r.remove(); s.work(1); } show(T(svg, 480, 490, 'the most common source today', 34, C.orange, BOLD)); },
      async earlier() { await clear(svg); const m = machine(svg, 190, 250, 1); m.work(1); T(svg, 190, 400, 'an earlier version', 32, C.dark, BOLD); const L = range(12).map(i => row(svg, 400 + (i % 4) * 130, 90 + Math.floor(i / 4) * 125, [C.blue, C.green], .62)); L.forEach(hide); for (const l of L) { fade(l, 1, 200).catch(() => {}); await wait(120); } await wait(500); L.forEach((l, i) => { if (i % 5 !== 1) fade(l, .15, 400).catch(() => {}); }); await wait(300); T(svg, 660, 490, 'only the best', 34, C.green, BOLD); },
    };
  });

  picture('the-check', (p, svg) => {
    const g = G(svg);
    return {
      async test() { box(g, 455, 60, 26, 370, C.dark); T(g, 468, 480, 'the check', 34, C.dark, BOLD); T(g, 770, 480, 'kept', 34, C.green, BOLD); const ok = [0, 1, 0, 0, 1, 0, 1, 0]; let n = 0; for (const [i, v] of ok.entries()) { const r = row(g, 40, 70 + (i % 4) * 95, [C.blue, v ? C.green : RED], 1); fly(r, v ? 670 : 240, v ? 75 + n++ * 115 : 70 + (i % 4) * 95, 700).then(() => v || fade(r, .12, 400)).catch(() => {}); await wait(430); } },
      async who() { await clear(svg); for (const [i, [t, w, c]] of [['a program', 'the code runs', C.blue], ['a judge model', 'polite, on the question', C.purple], ['a person', 'a sample, by hand', C.orange]].entries()) { const y = 100 + i * 150; await pop(hide(chip(svg, 230, y, t, { size: 36, w: 330, fill: c, ink: '#fff' })), 300); show(T(svg, 440, y + 13, w, 36, C.ink, LEFT)); await wait(1900); } },
      async before() { await clear(svg); chip(svg, 170, 110, 'the check', { size: 34, w: 250, fill: C.dark, ink: '#fff' }); T(svg, 170, 190, 'once', 32, C.mute, BOLD); arrow(svg, 310, 110, 410, 110, C.dark); chip(svg, 640, 110, 'training', { size: 34, w: 420, fill: C.green, ink: '#fff' }); await wait(2700); const W = ['Paris', '.', 'stop']; T(svg, 90, 330, 'the kept reply', 32, C.mute, LEFT); for (const [i, t] of W.entries()) { const c = chip(svg, 470 + i * 170, 320, t, { size: 36, w: 150, stroke: C.orange }); await pop(hide(c), 350); await wait(500); } show(T(svg, 480, 460, 'the student predicts each token', 34, C.orange, BOLD)); },
    };
  });

  picture('mistake', (p, svg) => {
    return {
      async many() { for (const [i, [t, a, r, c]] of [['one narrow job', 'a few thousand', 34, C.orange], ['a general assistant', 'up to the low millions', 150, C.blue]].entries()) { const x = 230 + i * 440; S('circle', { cx: x, cy: 220, r, fill: c }, svg); T(svg, x, 420, t, 34, C.ink, BOLD); T(svg, x, 470, a, 32, c, BOLD); await wait(1700); } },
      async target() { await clear(svg); turn(svg, 60, 'user', 'Capital of France?'); const r = turn(svg, 160, 'assistant', 'Rome.'); r.say.rows[0].setAttribute('fill', RED); T(svg, 460, 208, 'a mistake in the data', 34, RED, LEFT); await wait(3500); [[150, C.paper], [110, RED], [70, C.paper], [32, RED]].forEach(([d, f]) => S('circle', { cx: 480, cy: 390, r: d * .85, fill: f, stroke: RED, 'stroke-width': 3 }, svg)); await wait(500); await pop(hide(chip(svg, 480, 390, 'Rome', { size: 34, ink: RED })), 400); },
      async recap() { await clear(svg); [0, 1, 2, 3].forEach(i => { const t = turn(svg, 70 + i * 100, ...TALK[i], { size: 36, name: 220 }); if (i === 3) { t.say.rect.setAttribute('stroke', C.orange); t.say.rect.setAttribute('stroke-width', 6); } }); S('path', { d: 'M440 398 H680 V98', fill: 'none', stroke: C.orange, 'stroke-width': 6, 'stroke-linejoin': 'round' }, svg); arrow(svg, 680, 98, 620, 98, C.orange); arrow(svg, 680, 298, 620, 298, C.orange); },
      async open() { await clear(svg); T(svg, 480, 90, 'one sequence of tokens', 36, C.mute, BOLD); ['Capital', 'of', 'France', '?', 'Paris', '.'].forEach((t, i) => chip(svg, 120 + i * 145, 220, t, { size: 32, w: 135, stroke: '#cbbf9f' })); await wait(500); show(T(svg, 480, 400, 'who is speaking?', 48, C.orange, BOLD)); },
    };
  });

  // ---- the viewer keeps a candidate reply or throws it away ----
  picture('check-yourself', (p, svg) => {
    const Q = [[['Capital of France?'], 'Paris.', 1, 'It is right, and it stops. A row like this is worth copying.'], [['Capital of France?'], 'Rome.', 0, 'It is wrong. Kept, it would be a target, and not noise that averages out.'], [['Capital of France?', 'Paris.', 'And of Italy?'], 'Rome.', 1, 'It uses the earlier turn. Only a multi-turn row teaches that.'], [['Capital of France?', 'Paris.', 'And of Italy?'], 'What about Italy?', 0, 'It treats the follow-up as a new conversation.'], [['What is the capital of France?'], 'What is the capital of Germany?', 0, 'It continues with more questions, as a base model does. It does not answer.']];
    let q = 0, a = -1, kept = 0, bad = 0; const g = G(svg), B = buttons(p, ['Keep it', 'Throw it away', 'Next reply'], i => { if (i === 2) { q = (q + 1) % Q.length; a = -1; } else if (a < 0) { a = i; if (!i) { kept++; if (!Q[q][2]) bad++; } } paint(); });
    function paint() { const [t, r, ok, why] = Q[q], right = a === (ok ? 0 : 1); g.textContent = ''; B.on(a); t.forEach((x, i) => turn(g, 25 + i * 76, i % 2 ? 'assistant' : 'user', x, { size: 30 })); const c = turn(g, 35 + t.length * 76, 'assistant', r, { size: 30 }); c.say.rect.setAttribute('stroke', C.orange); c.say.rect.setAttribute('stroke-width', 5); if (a >= 0) T(g, 60, 410, right ? 'Yes' : ok ? 'This one is worth keeping' : 'Now it is a target', 38, right ? C.green : RED, LEFT); T(g, 900, 410, kept + ' kept' + (bad ? ', ' + bad + ' bad' : ''), 32, C.mute, Object.assign({}, BOLD, { 'text-anchor': 'end' })); p.caption.innerHTML = '<p>' + (a < 0 ? 'Should this reply become a demonstration?' : why) + '</p>'; }
    paint(); return { play: stay(p) };
  });
})();
