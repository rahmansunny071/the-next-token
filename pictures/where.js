// Pictures for "Should this be reinforcement learning at all, and which tasks". The stages, the four places and the tasks are from chapter 5b, sections 2.1 and 2.2.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, person, text } = PLAY.film.post;
  const { TRACK, GOLD, PLUM, PINK, MINT, SKY, SAND, GREY, policy, store, tool, mark, grader, group } = PLAY.film.env;
  const STAGE = ['design', 'build', 'test', 'train', 'evaluate'];
  const PLACE = [['the prompt', 'minutes', 40, SKY], ['the tools', 'hours', 130, MINT], ['examples', 'days', 270, SAND], ['an environment', 'weeks', 480, C.orange]];

  picture('fix-stages', (p, svg) => {
    const g = G(svg), B = [];
    return {
      async five() { for (const [i, t] of STAGE.entries()) { const c = chip(g, 105 + i * 187, 150, t, { size: 34, w: 160, fill: '#fff' }); B.push(c); show(c); if (i) arrow(g, i * 187 - 1, 150, 22 + i * 187, 150, C.dark, 4); await wait(i === 2 ? 900 : 450); } },
      async one() { B[3].rect.setAttribute('fill', C.gold); pulse(B[3]); text(g, 666, 90, 'trains the policy', 30, GOLD); await wait(1900); line(g, 'M28 205 V225 H560 V205', C.green, 6); text(g, 294, 275, 'no GPU', 40, C.green); },
      async free() { await wait(500); B[2].rect.setAttribute('fill', MINT); pulse(B[2]); show(card(g, 330, 330, ['most faults can be caught here, for free'], { size: 30, fill: MINT })); line(g, 'M479 185 V325', C.green, 5); },
    };
  });

  picture('fix-cheapest', (p, svg) => {
    const g = G(svg), one = i => { const [t, d, w, f] = PLACE[i], y = 60 + i * 108, h = G(g); T(h, 295, y + 14, t, 35, C.ink, RIGHT); show(h); const b = box(g, 315, y - 32, 6, 64, f); wide(b, w, 900); show(T(g, 335 + w, y + 13, d, 36, C.mute, LEFT)); };
    return { async prompt() { one(0); }, async tools() { one(1); }, async sft() { one(2); }, async rl() { one(3); } };
  });

  picture('fix-worth', (p, svg) => {
    let g = G(svg);
    return {
      async when() { show(card(g, 60, 70, ['the right actions cannot', 'be written down'], { size: 38, fill: PINK, w: 520 })); await wait(1900); text(g, 320, 232, 'and', 36, C.mute); show(card(g, 60, 265, ['the result can', 'be checked'], { size: 38, fill: MINT, w: 520 })); await wait(700); line(g, 'M610 90 H640 V360 H610', C.dark, 6); show(chip(g, 780, 225, 'worth it', { size: 44, w: 230, fill: C.gold })); },
      async mem() { await clear(svg); g = G(svg); show(policy(g, 60, 60, 150)); show(card(g, 250, 90, ['When do I save a note?'], { size: 36, fill: '#fff' })); text(g, 760, 135, 'no rule', 38, RED, LEFT); await wait(2300); show(grader(g, 40, 270, 190, 120)); show(card(g, 250, 290, ['Was the fact remembered?'], { size: 36, fill: '#fff' })); await wait(500); show(mark(g, 800, 330, true, 1.6)); },
    };
  });

  picture('fix-sometimes', (p, svg) => {
    let g = G(svg); const R = [['always solved', 8], ['sometimes', 3], ['never solved', 0]];
    return {
      async from() { for (const [i, t] of ['a dataset with answers', 'a program', 'a model, then a filter', 'real use'].entries()) { show(card(g, 40, 40 + i * 100, [t], { size: 34, fill: [SKY, MINT, SAND, PINK][i], w: 420 })); arrow(g, 475, 78 + i * 100, 640, 160 + i * 42, C.dark, 5); await wait(850); } show(chip(g, 780, 225, 'the tasks', { size: 42, w: 240, fill: '#fff' })); },
      async some() { await clear(svg); g = G(svg); for (const [i, [t, n]] of R.entries()) { const y = 60 + i * 130; text(g, 60, y + 40, t, 36, C.ink, LEFT); show(group(g, 340, y, n)); await wait(500); } },
      async flat() { show(S('rect', { x: 324, y: 174, width: 520, height: 84, rx: 12, fill: 'none', stroke: C.green, 'stroke-width': 7 }, g)); await wait(2200); for (const i of [0, 2]) text(g, 860, 60 + i * 130 + 38, 'flat', 34, RED, LEFT); },
    };
  });

  picture('fix-good', (p, svg) => {
    let g = G(svg); const K = [['recall', C.blue], ['updating', C.orange], ['forgetting', RED], ['volunteering', C.green], ['abstaining', PLUM]];
    return {
      async cover() { for (const [i, [t, c]] of K.entries()) { const y = 45 + i * 82; text(g, 270, y + 42, t, 34, c, RIGHT); wide(box(g, 295, y, 10, 60, c), 480, 700); await wait(280); } },
      async vary() { await clear(svg); g = G(svg); for (const i of range(6)) { show(chip(g, 180 + (i % 3) * 300, 100 + (i >> 1 > 1 ? 1 : i < 3 ? 0 : 1) * 110, `${17 + i * 3} + ${26 + i * 5} = ?`, { size: 36, w: 260, fill: SKY })); await wait(250); } text(g, 480, 360, 'one trick', 44, RED); },
      async held() { await clear(svg); g = G(svg); const h = G(g); range(40).forEach(i => box(h, 60 + (i % 8) * 60, 60 + Math.floor(i / 8) * 66, 48, 52, SKY, { stroke: C.blue, 'stroke-width': 2 })); show(h); text(g, 300, 440, 'trained on', 34, C.blue); await wait(500); const k = G(g); range(10).forEach(i => box(k, 690 + (i % 2) * 60, 60 + Math.floor(i / 2) * 66, 48, 52, SAND, { stroke: GOLD, 'stroke-width': 2 })); show(k); text(g, 745, 440, 'set aside', 34, GOLD); },
      async recap() { await clear(svg); g = G(svg); for (const [i, [t, d]] of PLACE.entries()) { show(chip(g, 480, 70 + i * 95, t, { size: 38, w: 400, fill: i < 3 ? TRACK : C.gold })); await wait(150); } text(g, 740, 370, 'when?', 42, RED, LEFT); },
      async open() { await clear(svg); g = G(svg); show(policy(g, 80, 130, 180)); arrow(g, 285, 220, 420, 220, C.dark); for (const i of range(3)) { show(tool(g, 560, 130 + i * 90, '?', 200)); await wait(200); } await wait(700); line(g, 'M800 80 V370', RED, 12); text(g, 800, 425, 'stop', 40, RED); },
    };
  });

  // ---- the viewer chooses where the fix goes ----
  const CASE = [
    [['It answers in long paragraphs.', 'Nobody asked for short answers.'], 0, 'It can do it, and was not asked clearly. That takes minutes.'],
    [['It searches for the note,', 'and the search never finds it.'], 1, 'The model tries the right thing, and the tool fails it. Training cannot fix that.'],
    [['It should use one fixed form.', 'You can write a hundred examples.'], 2, 'You can write the right behaviour, so let the model copy it.'],
    [['It should know when to save a note.', 'Only the result can be checked.'], 3, 'Nobody can write the right moments down, but a program can tell whether it worked.'],
  ];
  picture('fix-yourself', (p, svg) => {
    const g = G(svg); let i = 0;
    const paint = k => {
      g.replaceChildren(); const [rows, a, why] = CASE[i], done = k !== undefined; T(g, 40, 50, `case ${i + 1} of ${CASE.length}`, 30, C.mute, LEFT); card(g, 40, 70, rows, { size: 36, fill: '#fff', w: 880 });
      PLACE.forEach(([t, d, , f], j) => { const c = chip(g, 145 + j * 224, 285, t, { size: 26, w: 212, fill: f }), u = T(g, 145 + j * 224, 350, d, 28, C.mute, BOLD); if (done && j !== a) { c.setAttribute('opacity', .25); u.setAttribute('opacity', .25); } });
      p.caption.innerHTML = '<p>' + (done ? (k === a ? 'Yes, ' : k < a ? 'That would be cheaper, but the fix is: ' : 'There is a cheaper place: ') + PLACE[a][0] + '. ' + why : 'Where is it cheapest to fix this?') + '</p>';
    };
    buttons(p, ['The prompt', 'The tools', 'Examples', 'An environment', 'Next case'], k => { if (k < 4) paint(k); else { i = (i + 1) % CASE.length; paint(); } });
    paint(); return { play: stay(p) };
  });
})();
