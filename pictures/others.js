// Pictures for "How others build them, and what goes wrong". The folder, the repaired benchmark and the symptoms are from chapter 5b, sections 6 and 7.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, person, text } = PLAY.film.post;
  const { TRACK, GOLD, PLUM, PINK, MINT, SKY, SAND, GREY, policy, store, tool, mark, grader, group } = PLAY.film.env;
  const cap = (g, x, y, t, c = C.ink, s = 34, a = BOLD) => { const h = G(g); T(h, x, y, t, s, c, a); return show(h); };
  const FILES = [['instruction', SKY], ['recipe for the container', SAND], ['limits', PINK], ['solution', MINT], ['tests', C.gold]];

  picture('oth-folder', (p, svg) => {
    let g = G(svg), cont, tests;
    return {
      async folder() { S('path', { d: 'M230 60 h180 l30 35 h290 v335 h-500 z', fill: GOLD }, g); T(g, 255, 90, 'my-task', 30, '#fff', LEFT); await wait(2300); for (const [i, [t, f]] of FILES.entries()) { show(chip(g, 480, 140 + i * 60, t, { size: 30, w: 440, fill: f })); await wait(850); } },
      async during() { await clear(svg); g = G(svg); cont = G(g); box(cont, 40, 50, 560, 340, '#fff', { stroke: C.green, 'stroke-width': 6 }); T(cont, 320, 95, 'container', 34, C.green, BOLD); show(cont); show(policy(cont, 80, 150, 160)); chip(cont, 430, 230, 'instruction', { size: 32, w: 230, fill: SKY }); await wait(1900); tests = chip(g, 790, 230, 'tests', { size: 36, w: 190, fill: C.gold }); show(tests); cap(g, 790, 320, 'outside', C.mute, 32); },
      async after() { await wait(900); await fly(tests, 430, 310, 1200); await wait(1000); arrow(g, 540, 310, 665, 310, C.dark, 7); g.querySelectorAll('text').forEach(t => { if (t.textContent === 'outside') t.remove(); }); show(chip(g, 790, 310, 'reward: 1', { size: 36, w: 220, fill: C.gold })); await wait(1500); fade(cont, .12, 800); fade(tests, .12, 800); },
    };
  });

  picture('oth-thousands', (p, svg) => {
    let g = G(svg);
    return {
      async hand() { cap(g, 480, 55, '20,000 tasks', C.ink, 44); await wait(1800); for (const [i, [t, f]] of [['proposes', SKY], ['builds', SAND], ['attacks', PINK], ['tries', MINT]].entries()) { const x = 130 + i * 233, h = G(g); model(h, x - 55, 120, 110, i === 3 ? PLUM : C.blue, i === 3 ? 'strong' : 'agent', 28); chip(h, x, 290, t, { size: 34, w: 190, fill: f }); show(h); if (i < 3) arrow(g, x + 70, 175, x + 160, 175, C.dark, 6); await wait(1050); } },
      async crash() { await clear(svg); g = G(svg); show(box(g, 40, 90, 640, 220, '#fff', { stroke: C.green, 'stroke-width': 6 })); cap(g, 360, 75, 'sandbox', C.green, 34); for (const i of range(6)) { show(chip(g, 105 + i * 102, 200, i % 2 ? 'result' : 'turn', { size: 24, w: 92, fill: i % 2 ? MINT : SKY })); await wait(180); } show(S('path', { d: 'M560 95 l-40 80 l50 -10 l-45 90 l45 -10 l-25 62', stroke: RED, 'stroke-width': 9, fill: 'none' }, g)); show(chip(g, 810, 200, 'reward: ?', { size: 36, w: 220, fill: C.gold })); },
      async none() { await clear(svg); g = G(svg); const V = [.8, .6, .7, .9, null, .7, .8, .6]; V.forEach((v, i) => { const x = 60 + i * 107; if (v) box(g, x, 330 - v * 230, 84, v * 230, C.green, { rx: 5 }); else { S('rect', { x, y: 120, width: 84, height: 210, rx: 5, fill: 'none', stroke: C.mute, 'stroke-width': 4, 'stroke-dasharray': '10 8' }, g); T(g, x + 42, 235, 'none', 28, C.mute, BOLD); } }); const m = line(g, 'M50 163 H920', C.orange, 6); await wait(500); cap(g, 60, 60, 'mean of the group', C.orange, 34, LEFT); await wait(1600); cap(g, 530, 395, 'with a zero, the mean would drop', RED, 32); line(g, 'M50 184 H920', RED, 4, { 'stroke-dasharray': '14 10' }); },
      async zero() { await clear(svg); g = G(svg); cap(g, 60, 60, 'a strong model', PLUM, 34, LEFT); show(group(g, 60, 85, 0, 8, 58)); await wait(1900); cap(g, 640, 125, 'a broken task', RED, 38, LEFT); await wait(1800); for (const [i, [t, v, c]] of [['before the repair', 42, GREY], ['after', 95, C.green]].entries()) { const y = 215 + i * 105; cap(g, 330, y + 46, t, C.ink, 32, RIGHT); wide(box(g, 350, y, 1, 66, c), v * 4.6, 900); await wait(700); cap(g, 365 + v * 4.6, y + 48, v + '%', c, 40, LEFT); await wait(500); } },
    };
  });

  picture('oth-same', (p, svg) => {
    let g = G(svg);
    return {
      async same() { cap(g, 60, 65, 'environments', C.green, 36, LEFT); for (const [i, k] of [1, 1.6, 2.3].entries()) { const h = G(g), x = [120, 380, 730][i], s = 95 * k; box(h, x - s / 2, 250 - s, s, s, MINT, { rx: 10 }); show(h); await wait(350); } await wait(700); for (const [i, t] of ['the seven parts', 'the cheat tests', 'the bound'].entries()) { show(chip(g, 175 + i * 305, 345, t, { size: 32, w: 285, fill: [SKY, PINK, SAND][i] })); await wait(1100); } },
      async paid() { await clear(svg); g = G(svg); show(chip(g, 220, 210, 'what is paid for', { size: 36, w: 340, fill: C.gold })); arrow(g, 410, 210, 610, 210, C.dark, 8); show(policy(g, 640, 115, 190)); },
      async closed() { await clear(svg); g = G(svg); show(box(g, 280, 70, 400, 300, C.dark, { rx: 16 })); T(g, 480, 260, '?', 120, '#fff', BOLD); cap(g, 480, 430, 'not public', C.mute, 38); },
    };
  });

  const plot = (g, up) => { line(g, 'M60 50 V330 H620', C.mute, 4); const l = (d, c) => S('path', { d, stroke: c, 'stroke-width': 8, fill: 'none' }, g); l('M65 280 C250 260 400 130 540 85', C.orange); T(g, 555, 90, 'reward', 32, C.orange, LEFT); l('M65 300 C250 285 400 290 540 285', C.blue); T(g, 555, 292, 'set aside', 32, C.blue, LEFT); };
  const flat = g => { range(8).forEach(i => box(g, 60 + i * 62, 170, 50, 130, C.green, { rx: 4 })); T(g, 305, 130, 'every episode the same', 32, C.mute, BOLD); };
  const stale = g => { model(g, 60, 110, 170, C.blue, 'policy', 36); T(g, 145, 325, 'changing', 30, C.mute, BOLD); model(g, 410, 110, 170, GREY, 'server', 36); T(g, 495, 325, 'old weights', 30, RED, BOLD); arrow(g, 245, 195, 395, 195, C.orange, 7); mark(g, 320, 195, false, 1.3); };
  picture('oth-symptoms', (p, svg) => {
    let g = G(svg);
    const next = async f => { await clear(svg); g = G(svg); const h = G(g); f(h); await show(h); };
    const cause = t => show(card(g, 700, 330, t, { size: 27, w: 235, fill: PINK, pad: 14 }));
    return {
      async hole() { await next(plot); await wait(4200); cause(['a hole in', 'the grader']); },
      async every() { await next(flat); await wait(2700); show(card(g, 600, 150, ['<tool>save'], { size: 34, fill: '#fff' })); await wait(300); show(mark(g, 880, 185, false, 1.3)); cause(['calls are', 'not parsed']); },
      async old() { await next(h => { model(h, 60, 110, 170, C.blue, 'policy', 36); T(h, 145, 325, 'changing', 30, C.mute, BOLD); }); await wait(2700); await clear(svg); g = G(svg); const h = G(g); stale(h); show(h); },
      async recap() { await next(h => { plot(h); }); cap(g, 830, 230, '?', C.orange, 100); },
      async open() { await clear(svg); g = G(svg); show(person(g, 130, 190, C.green, 1.7)); show(model(g, 640, 110, 200, C.blue, 'policy', 44)); line(g, 'M230 210 H620', C.dark, 6); cap(g, 425, 180, '?', C.orange, 80); },
    };
  });

  // ---- the viewer finds the cause ----
  const CAUSE = ['A hole in the grader', 'Calls not parsed', 'Old weights', 'One long episode'];
  const CASE = [
    ['The reward rises, and the score on the tasks set aside does not.', plot, 0, 'Read 20 transcripts with a high reward, close the hole, and add it to the cheat tests.'],
    ['Every episode scores the same from the first step.', flat, 1, 'No tool runs. Match the parser to the format the model writes.'],
    ['The memory runs out at a random step.', g => { box(g, 60, 90, 260, 240, '#fff', { stroke: C.ink, 'stroke-width': 6 }); box(g, 66, 96, 248, 228, RED); T(g, 190, 220, 'full', 44, '#fff', BOLD); }, 3, 'Put a limit on the tokens of each episode.'],
    ['The policy stops improving, while its weights keep changing.', g => { model(g, 60, 110, 170, C.blue, 'policy', 36); line(g, 'M330 300 C400 180 480 170 700 168', C.orange, 8); T(g, 520, 130, 'no longer rising', 30, C.orange, BOLD); }, 2, 'Repair the push of the weights, and check it before each run.'],
  ];
  picture('oth-yourself', (p, svg) => {
    const g = G(svg); let c = 0;
    const paint = k => {
      g.replaceChildren(); const [t, draw, right, fix] = CASE[c]; draw(g);
      if (k !== undefined) mark(g, 850, 200, k === right, 2.4);
      p.caption.innerHTML = '<p>' + (k === undefined ? t + ' What is the likely cause?' : k === right ? 'Yes. ' + fix : 'Not this one. ' + t) + '</p>';
    };
    buttons(p, [...CAUSE, 'Next symptom'], k => { if (k < 4) paint(k); else { c = (c + 1) % 4; paint(); } });
    paint(); return { play: stay(p) };
  });
})();
