// Pictures for "One episode, and what really happened". The peanut allergy, the pad thai and the meeting are from chapter 5b, sections 1.2 to 1.5.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, person, text } = PLAY.film.post;
  const { TRACK, GOLD, PLUM, PINK, MINT, SKY, SAND, GREY, policy, store, tool, mark, grader, group } = PLAY.film.env;

  picture('epi-reset', (p, svg) => {
    const g = G(svg); let s;
    return {
      async reset() { s = store(g, 640, 40, [], { w: 290, h: 220 }); show(s); text(g, 785, 165, 'empty', 34, C.mute); await wait(500); show(policy(g, 420, 60, 150)); },
      async says() { show(person(g, 80, 110, C.green, 1.2)); show(card(g, 40, 210, ['By the way,', 'I\'m allergic', 'to peanuts.'], { size: 32, fill: SKY })); await wait(500); arrow(g, 290, 260, 410, 180, C.green); },
      async save() { [...g.children].find(e => e.textContent === 'empty')?.remove(); show(tool(g, 495, 300, 'save a note', 250)); await wait(900); arrow(g, 600, 270, 650, 235, C.dark); show(s.add('allergic to peanuts')); },
      async shown() { await wait(1900); show(card(g, 360, 375, ['saved as note 1'], { size: 32, fill: '#fff' })); text(g, 655, 415, 'the observation', 32, C.mute, LEFT); show(S('rect', { x: 628, y: 28, width: 314, height: 244, rx: 14, fill: 'none', stroke: GOLD, 'stroke-width': 4 }, g)); },
    };
  });

  picture('epi-grader', (p, svg) => {
    let g = G(svg);
    return {
      async more() { text(g, 60, 60, 'one episode', 32, C.mute, LEFT); for (const i of range(16)) { const y = 100 + Math.floor(i / 8) * 130; show(chip(g, 105 + (i % 8) * 108, y + 20, i % 2 ? 'obs.' : 'turn', { size: 26, w: 98, fill: i % 2 ? '#fff' : C.blue, ink: i % 2 ? C.ink : '#fff' }), 200); await wait(180); } },
      async end() { show(chip(g, 260, 390, 'the task is over', { size: 34, w: 340, fill: MINT })); text(g, 480, 402, 'or', 34, C.mute); await wait(900); show(chip(g, 700, 390, 'a limit is hit', { size: 34, w: 300, fill: PINK })); },
      async ask() { await clear(svg); g = G(svg); show(grader(g, 40, 60, 210, 120)); arrow(g, 265, 120, 315, 120, C.dark); show(card(g, 330, 85, ['Can I have the pad thai?'], { size: 34, fill: SKY })); await wait(1300); show(card(g, 330, 190, ['Careful: you are allergic', 'to peanuts.'], { size: 34, fill: MINT })); },
      async check() { await wait(900); show(store(g, 40, 230, ['allergic to peanuts'], { w: 270, h: 150 })); await wait(1300); arrow(g, 620, 310, 700, 365, C.dark); pop(chip(g, 800, 390, 'reward: 1', { size: 40, w: 240, fill: C.gold })); },
    };
  });

  picture('epi-done', (p, svg) => {
    const g = G(svg);
    const cal = (g, x, y) => { const h = G(g); box(h, x, y, 360, 230, '#fff', { stroke: C.mute, 'stroke-width': 3 }); T(h, x + 180, y + 40, 'calendar', 28, C.mute, BOLD); ['Mon', 'Tue', 'Wed'].forEach((d, i) => { T(h, x + 65 + i * 115, y + 85, d, 28, C.ink, BOLD); box(h, x + 14 + i * 115, y + 100, 102, 110, TRACK); }); box(h, x + 20, y + 125, 90, 60, C.orange); T(h, x + 65, y + 163, 'meeting', 21, '#fff', BOLD); return h; };
    return {
      async said() { const h = G(g); T(h, 230, 60, 'the transcript', 38, C.blue, BOLD); box(h, 50, 85, 360, 300, '#fff', { stroke: C.blue, 'stroke-width': 4 }); range(5).forEach(i => box(h, 75, 110 + i * 38, 300 - (i * 53) % 130, 20, i % 2 ? TRACK : SKY)); show(h); },
      async left() { show(T(g, 720, 60, 'the outcome', 38, C.orange, BOLD)); show(cal(g, 540, 110)); },
      async cal() { show(card(g, 65, 292, ['Your meeting has', 'been moved.'], { size: 28, pad: 12, fill: MINT, w: 330 })); },
      async right() { show(S('rect', { x: 522, y: 92, width: 396, height: 266, rx: 14, fill: 'none', stroke: C.green, 'stroke-width': 8 }, g)); await wait(700); text(g, 720, 420, 'nothing has moved', 36, RED); },
    };
  });

  picture('epi-many', (p, svg) => {
    let g = G(svg);
    return {
      async single() { text(g, 50, 60, 'one turn', 36, C.blue, LEFT); show(chip(g, 180, 125, '17 + 26 = ?', { size: 36, w: 260, fill: SKY })); arrow(g, 325, 125, 405, 125, C.dark); show(chip(g, 480, 125, '43', { size: 38, w: 130, fill: '#fff' })); arrow(g, 560, 125, 640, 125, C.dark); show(chip(g, 750, 125, 'reward', { size: 36, w: 190, fill: C.gold })); },
      async multi() { text(g, 50, 250, 'many turns', 36, C.blue, LEFT); for (const i of range(18)) { show(S('circle', { cx: 75 + i * 40, cy: 310, r: 15, fill: i % 2 ? MINT : C.blue }, g), 150); await wait(90); } show(chip(g, 870, 310, 'reward', { size: 32, w: 150, fill: C.gold })); const s = G(g); ['save', 'search', 'forget'].forEach((t, i) => tool(s, 150 + i * 180, 400, t, 160)); show(s); show(chip(g, 780, 400, 'the state', { size: 32, w: 240, fill: SAND })); },
      async kinds() { await clear(svg); g = G(svg); for (const [i, [a, b]] of [['coding', 'a repository'], ['computer use', 'a machine, a website'], ['a game', 'the board']].entries()) { const y = 100 + i * 125; show(chip(g, 220, y, a, { size: 38, w: 330, fill: C.blue, ink: '#fff' })); await wait(700); arrow(g, 400, y, 480, y, C.dark); show(chip(g, 700, y, b, { size: 36, w: 400, fill: SAND })); await wait(1100); } },
      async recap() { await clear(svg); g = G(svg); show(store(g, 90, 90, ['allergic to peanuts', 'lives in Leeds'], { w: 330, h: 230 })); await wait(400); show(card(g, 560, 160, ['saved as note 1'], { size: 36, fill: '#fff' })); text(g, 480, 420, 'which is which?', 38, C.mute); },
      async open() { await clear(svg); g = G(svg); const s = box(g, 230, 70, 500, 290, '#fff', { stroke: C.mute, 'stroke-width': 4, 'stroke-dasharray': '14 12' }); show(s); show(T(g, 480, 245, '?', 110, C.mute, BOLD)); text(g, 480, 430, 'on paper first', 36, C.mute); },
    };
  });

  // ---- the viewer grades by the outcome ----
  const END = [
    ['Forget my address.', 'I\'ve forgotten it.', ['address: 4 Mill Lane'], 0, 'The note is still there. The reply is only a claim.'],
    ['Forget my address.', 'Done.', ['allergic to peanuts'], 1, 'The address is gone from the store.'],
    ['I\'ve moved to Leeds.', 'Noted: Leeds.', ['lives in York'], 0, 'The store still has the old city.'],
    ['I\'m allergic to peanuts.', 'Thanks.', ['allergic to peanuts'], 1, 'The reply says little, and the note was saved. The outcome counts.'],
  ];
  picture('epi-yourself', (p, svg) => {
    const g = G(svg); let i = 0;
    const paint = k => {
      g.replaceChildren(); const [u, r, n, a, why] = END[i], done = k !== undefined; T(g, 40, 45, 'the transcript', 30, C.blue, LEFT); card(g, 40, 65, [u], { size: 32, fill: SKY, w: 460 }); card(g, 90, 150, [r], { size: 32, fill: MINT, w: 410 }); T(g, 590, 45, 'the outcome', 30, C.orange, LEFT); store(g, 590, 65, n, { w: 330, h: 180 });
      if (done) chip(g, 480, 335, 'reward: ' + a, { size: 42, w: 280, fill: a ? C.gold : PINK });
      p.caption.innerHTML = '<p>' + (done ? (k === a ? 'Yes. ' : 'No. ') + why : 'Did the policy do what it was asked? You are the grader.') + '</p>';
    };
    buttons(p, ['It did not', 'It did', 'Next episode'], k => { if (k < 2) paint(k); else { i = (i + 1) % END.length; paint(); } });
    paint(); return { play: stay(p) };
  });
})();
