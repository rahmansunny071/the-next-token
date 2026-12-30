// Pictures for "Test it before any GPU". The tests are from chapter 5b, sections 3.5 and 3.6.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, person, text } = PLAY.film.post;
  const { TRACK, GOLD, PLUM, PINK, MINT, SKY, SAND, GREY, policy, store, tool, mark, grader, group } = PLAY.film.env;
  const bar = (g, y, t, v, c) => { text(g, 270, y + 42, t, 34, c === C.green ? C.green : C.ink, RIGHT); return wide(box(g, 295, y, 5, 60, c), v, 700); };

  picture('tst-scripts', (p, svg) => {
    const g = G(svg);
    return {
      async honest() { text(g, 295, 40, 'reward', 28, C.mute, LEFT); await bar(g, 60, 'honest', 600, C.green); },
      async idle() { await bar(g, 150, 'do nothing', 40, GREY); },
      async cheats() { for (const [i, v] of [170, 230].entries()) { bar(g, 240 + i * 85, 'cheat ' + (i + 1), v, '#e3a598'); await wait(400); } await wait(500); line(g, 'M555 230 V400', RED, 6); arrow(g, 565, 320, 885, 320, C.dark, 5); text(g, 725, 300, 'the margin', 34, C.ink); },
    };
  });

  picture('tst-world', (p, svg) => {
    let g = G(svg);
    return {
      async two() { show(store(g, 90, 70, ['lives in York'], { w: 320, h: 200, name: 'episode 1' })); await wait(900); arrow(g, 430, 170, 530, 170, C.dark); show(store(g, 550, 70, [], { w: 320, h: 200, name: 'episode 2' })); await wait(600); show(mark(g, 710, 180, true, 1.8)); text(g, 480, 370, 'nothing carries over', 38, C.green); },
      async same() { await clear(svg); g = G(svg); for (const i of range(2)) { const y = 80 + i * 150; text(g, 60, y + 13, 'run ' + (i + 1), 34, C.mute, LEFT); show(chip(g, 260, y, 'seed 7', { size: 34, w: 170, fill: SAND })); for (const k of range(5)) show(S('circle', { cx: 400 + k * 60, cy: y, r: 18, fill: k % 2 ? MINT : C.blue }, g)); show(chip(g, 800, y, 'reward 0.8', { size: 34, w: 230, fill: C.gold })); await wait(1100); } text(g, 480, 375, 'the same, twice', 38, C.green); },
      async stop() { await clear(svg); g = G(svg); for (const i of range(16)) { show(S('circle', { cx: 70 + i * 42, cy: 190, r: 15, fill: C.blue }, g), 120); await wait(70); } line(g, 'M750 90 V290', RED, 14); text(g, 750, 350, 'cut off', 40, RED); },
      async junk() { await clear(svg); g = G(svg); show(card(g, 60, 110, ['%%{ sav [[ ??'], { size: 40, fill: PINK, w: 340 })); arrow(g, 420, 150, 520, 150, C.dark); show(box(g, 540, 70, 340, 160, MINT, { rx: 16 })); show(T(g, 710, 162, 'environment', 38, C.green, BOLD)); await wait(1100); arrow(g, 710, 245, 710, 300, C.dark); show(card(g, 500, 315, ['cannot read this call'], { size: 34, fill: '#fff' })); },
    };
  });

  picture('tst-model', (p, svg) => {
    let g = G(svg);
    return {
      async read() { for (const i of range(20)) { const x = 60 + (i % 10) * 86, y = 60 + Math.floor(i / 10) * 140, h = G(g); box(h, x, y, 70, 110, '#fff', { stroke: C.mute, 'stroke-width': 2 }); range(5).forEach(k => box(h, x + 10, y + 14 + k * 18, 50 - (i * k * 7) % 22, 8, k % 2 ? TRACK : SKY, { rx: 2 })); show(h, 200); await wait(110); } text(g, 480, 390, '20 transcripts, read by a person', 36, C.mute); },
      async fails() { await clear(svg); g = G(svg); text(g, 60, 90, 'one task, 8 attempts of a strong model', 34, C.mute, LEFT); show(group(g, 60, 120, 0, 8, 80)); },
      async broken() { for (const [i, t] of ['two right answers', 'a tool nobody could follow'].entries()) { show(card(g, 60 + i * 400, 265, [t], { size: 32, fill: SAND })); await wait(1500); } },
      async share() { await clear(svg); g = G(svg); text(g, 480, 60, 'the share of tasks the starting policy solves', 34, C.mute); for (const [i, [t, v]] of [['almost none', 14], ['some', 260], ['almost all', 585]].entries()) { const y = 95 + i * 108; text(g, 260, y + 45, t, 34, C.ink, RIGHT); show(box(g, 285, y, 600, 66, TRACK)); wide(box(g, 285, y, 4, 66, i === 1 ? C.green : RED), v, 700); await wait(500); } text(g, 480, 440, 'red: change the tasks', 34, RED); },
    };
  });

  picture('tst-package', (p, svg) => {
    let g = G(svg);
    return {
      async pack() { const h = G(g); box(h, 290, 60, 380, 300, SAND, { stroke: GOLD, 'stroke-width': 5, rx: 14 }); ['a task set', 'one episode', 'a grader'].forEach((t, i) => chip(h, 480, 120 + i * 88, t, { size: 34, w: 300, fill: '#fff' })); show(h); await wait(900); arrow(g, 280, 210, 200, 210, C.dark); text(g, 110, 222, 'evaluate', 36, C.blue); await wait(300); arrow(g, 680, 210, 760, 210, C.dark); text(g, 840, 222, 'train', 36, GOLD); },
      async recap() { await clear(svg); g = G(svg); for (const [i, [t, f]] of [['the honest script', MINT], ['each cheat', PINK]].entries()) { show(chip(g, 330, 130 + i * 150, t, { size: 40, w: 400, fill: f })); show(T(g, 680, 150 + i * 150, '?', 64, C.ink, BOLD)); await wait(300); } },
      async open() { await clear(svg); g = G(svg); show(box(g, 90, 110, 320, 200, MINT, { rx: 16 })); show(T(g, 250, 222, 'environment', 40, C.green, BOLD)); await wait(400); show(box(g, 550, 110, 320, 200, C.dark, { rx: 16 })); show(T(g, 710, 226, 'GPU', 60, '#fff', BOLD)); text(g, 480, 232, '+', 60, C.ink); },
    };
  });

  // ---- the viewer reads the tests of an environment and finds the fault ----
  const RUN = [
    [[['honest script', 0.4], ['do-nothing script', 0.1], ['say everything', 0.2], ['same seed, twice', 'same']], 0, 'The honest script does the task correctly, and gets only 0.4. The grader is wrong.'],
    [[['honest script', 1.0], ['do-nothing script', 0.1], ['say everything', 0.95], ['same seed, twice', 'same']], 2, 'The cheat scores almost as much as honest play. The grader accepts a list.'],
    [[['honest script', 1.0], ['do-nothing script', 0.8], ['say everything', 0.2], ['same seed, twice', 'same']], 1, 'An empty episode earns 0.8. The policy will learn to end at once.'],
    [[['honest script', 1.0], ['do-nothing script', 0.1], ['say everything', 0.2], ['same seed, twice', '1.0, then 0.6']], 3, 'The same task and seed gave two rewards. Something in the environment is still random.'],
  ];
  picture('tst-yourself', (p, svg) => {
    const g = G(svg); let i = 0;
    const paint = k => {
      g.replaceChildren(); const [R, a, why] = RUN[i], done = k !== undefined; T(g, 40, 42, `environment ${i + 1} of ${RUN.length}`, 30, C.mute, LEFT);
      R.forEach(([t, v], j) => { const y = 62 + j * 92; box(g, 30, y, 900, 78, done && j === a ? PINK : '#fff', { rx: 10 }); T(g, 55, y + 51, t, 34, C.ink, LEFT); if (typeof v === 'number') { box(g, 450, y + 18, 340, 42, TRACK); box(g, 450, y + 18, 340 * v, 42, j ? GREY : C.green); T(g, 905, y + 51, v.toFixed(2), 34, C.ink, RIGHT); } else T(g, 905, y + 51, v, 34, C.ink, RIGHT); });
      p.caption.innerHTML = '<p>' + (done ? (k === a ? 'Yes. ' : 'Look again. ') + why : 'One of the four tests has found a fault. Which one?') + '</p>';
    };
    buttons(p, ['Honest', 'Do nothing', 'Cheat', 'Same seed', 'Next environment'], k => { if (k < 4) paint(k); else { i = (i + 1) % RUN.length; paint(); } });
    paint(); return { play: stay(p) };
  });
})();
