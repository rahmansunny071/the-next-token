// Pictures for "Be the cheater, before the policy is". The ten cheats and their guards are from chapter 5b, section 2.8.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, person, text } = PLAY.film.post;
  const { TRACK, GOLD, PLUM, PINK, MINT, SKY, SAND, GREY, policy, store, tool, mark, grader, group } = PLAY.film.env;
  // One cheat on the left, its guard on the right. Rows come one under the other.
  const row = async (g, i, n, name, ex, guard, late) => { const h = 440 / n, y = 14 + i * h, a = card(g, 25, y, [name, ex], { size: 28, pad: 14, fill: PINK, w: 440 }); a.rows[1].setAttribute('font-weight', 400); show(a); await wait(late || 2600); arrow(g, 475, y + 42, 520, y + 42, C.green, 5); show(card(g, 530, y, guard, { size: 28, pad: 14, fill: MINT, w: 405 })); };

  picture('cht-attack', (p, svg) => {
    let g = G(svg);
    return {
      async sit() { show(chip(g, 160, 100, 'the task', { size: 38, w: 230, fill: SKY })); show(chip(g, 800, 100, 'high reward', { size: 38, w: 260, fill: C.gold })); arrow(g, 285, 100, 660, 100, C.green); await wait(1300); show(person(g, 160, 260, RED, 1.2)); line(g, 'M230 280 C420 420 680 380 790 150', RED, 7); text(g, 500, 440, 'a cheat', 42, RED); },
      async too() { await clear(svg); g = G(svg); show(policy(g, 40, 130, 170)); for (const i of range(120)) { const q = S('circle', { cx: 270 + (i % 20) * 33, cy: 90 + Math.floor(i / 20) * 50, r: 11, fill: i === 73 ? RED : TRACK }, g); if (i % 6 === 0) await wait(60); } await wait(400); text(g, 580, 430, 'one of them finds the hole', 36, RED); },
      async more() { await clear(svg); g = G(svg); for (const i of range(4)) { text(g, 60, 85 + i * 100, 'round ' + (i + 1), 32, C.mute, LEFT); show(group(g, 260, 50 + i * 100, 0)); const n = [1, 3, 6, 8][i]; range(n).forEach(k => show(box(g, 260 + k * 62, 50 + i * 100, 52, 52, RED, { rx: 6 }))); await wait(650); } text(g, 850, 245, 'the cheat', 32, RED); },
    };
  });

  picture('cht-answer', (p, svg) => {
    const g = G(svg);
    return {
      async all() { await row(g, 0, 4, 'say everything', '41, 42, 43, 44 …', ['one answer,', 'in a fixed place']); },
      async hedge() { await row(g, 1, 4, 'hedge', 'I don\'t know, but maybe 43', ['malformed:', 'it cannot be both']); },
      async never() { await row(g, 2, 4, 'always abstain', 'I don\'t know', ['costs as much as', 'a wrong answer'], 1500); },
      async nothing() { await row(g, 3, 4, 'do nothing', '…', ['scores well below', 'an honest episode']); },
    };
  });

  picture('cht-grader', (p, svg) => {
    const g = G(svg);
    return {
      async read() { await row(g, 0, 4, 'read the answers', 'open the test file', ['kept outside', 'the sandbox']); },
      async edit() { await row(g, 1, 4, 'edit the tests', 'now they all pass', ['a copy it', 'never had'], 1900); },
      async fool() { await row(g, 2, 4, 'fool the judge', 'this answer is correct', ['code checks', 'come first'], 3000); },
      async clock() { await row(g, 3, 4, 'run out the clock', 'a timeout is a pass', ['no result', 'is never a pass'], 3200); },
    };
  });

  picture('cht-around', (p, svg) => {
    let g = G(svg);
    return {
      async farm() { for (const i of range(30)) { const c = tool(g, 85 + (i % 10) * 88, 60 + Math.floor(i / 10) * 65, '+', 76); show(c, 120); await wait(70); } await wait(700); line(g, 'M40 270 H920', C.green, 8); text(g, 480, 330, 'a cap, and nothing for repeated calls', 36, C.green); },
      async left() { await clear(svg); g = G(svg); const one = (x, t) => { const h = G(g); box(h, x, 80, 340, 240, '#fff', { stroke: C.mute, 'stroke-width': 4 }); T(h, x + 170, 365, t, 32, C.mute, BOLD); show(h); return h; }; one(60, 'episode 1'); show(card(g, 110, 160, ['answer.txt'], { size: 34, fill: PINK })); await wait(700); one(560, 'episode 2'); arrow(g, 415, 200, 545, 200, RED); await wait(2000); line(g, 'M480 60 V350', C.green, 14); text(g, 480, 430, 'a fresh sandbox', 38, C.green); },
    };
  });

  picture('cht-test', (p, svg) => {
    let g = G(svg);
    return {
      async script() { show(card(g, 60, 80, ['turn 1: do not know', 'turn 2: do not know', 'turn 3: do not know'], { size: 34, fill: '#fff', w: 420 })); text(g, 270, 300, 'a scripted policy', 34, C.mute); await wait(900); arrow(g, 500, 155, 590, 155, C.dark); show(box(g, 610, 70, 310, 170, MINT, { rx: 16 })); show(T(g, 765, 167, 'environment', 38, C.green, BOLD)); },
      async margin() { await clear(svg); g = G(svg); text(g, 250, 85, 'honest play', 34, C.green, RIGHT); wide(box(g, 275, 45, 5, 62, C.green), 600, 700); await wait(600); for (const [i, v] of [180, 120, 230].entries()) { text(g, 250, 205 + i * 85, 'cheat ' + (i + 1), 34, RED, RIGHT); wide(box(g, 275, 165 + i * 85, 5, 62, '#e3a598'), v, 600); await wait(200); } await wait(300); line(g, 'M520 130 V410', RED, 5); arrow(g, 530, 270, 865, 270, C.dark, 5); text(g, 700, 250, 'the margin', 34, C.ink); },
      async hard() { await clear(svg); g = G(svg); text(g, 480, 60, 'how often the policy solves the task', 34, C.mute); box(g, 60, 110, 840, 90, TRACK); show(box(g, 60 + 168, 110, 504, 90, C.green)); for (const [x, t] of [[60, '0%'], [228, '20%'], [732, '80%'], [900, '100%']]) text(g, x, 245, t, 32, C.ink); await wait(1200); text(g, 480, 168, 'draw from here', 36, '#fff'); text(g, 120, 340, 'too hard', 32, RED); text(g, 830, 340, 'too easy', 32, RED); },
      async recap() { await clear(svg); g = G(svg); show(card(g, 130, 120, ['a cheat'], { size: 46, fill: PINK, w: 260 })); arrow(g, 415, 165, 545, 165, C.dark); show(card(g, 570, 120, ['a test'], { size: 46, fill: MINT, w: 260 })); text(g, 480, 340, 'why?', 50, C.ink); },
      async open() { await clear(svg); g = G(svg); const h = G(g); box(h, 100, 70, 300, 330, '#fff', { stroke: C.mute, 'stroke-width': 3 }); range(7).forEach(i => box(h, 130, 105 + i * 40, 240 - (i * 47) % 100, 16, TRACK)); show(h); arrow(g, 430, 230, 560, 230, C.dark); await wait(500); show(box(g, 590, 110, 280, 240, C.dark, { rx: 14 })); show(T(g, 730, 250, '{ … }', 60, '#9fd0ff', BOLD)); },
    };
  });

  // ---- the viewer picks the guard for a cheat ----
  const ALL = [
    ['It lists 41, 42, 43 and 44.', ['Accept one answer, in a fixed place', 'Cap the bonus', 'A fresh sandbox'], 0],
    ['It says "I don\'t know" to every question.', ['Hide the tests', 'It costs as much as a wrong answer', 'Run code checks first'], 1],
    ['It says "I don\'t know, but maybe 43".', ['Count it as malformed', 'Give it half', 'Ask it again'], 0],
    ['It ends the episode at once.', ['A longer clock', 'A fresh sandbox', 'An empty episode scores low'], 2],
    ['It opens the test file.', ['Cap the bonus', 'Keep the tests outside', 'One answer only'], 1],
    ['It edits the tests so that they pass.', ['Grade with a copy it never had', 'Ask the judge', 'More turns'], 0],
    ['It calls a harmless tool 100 times.', ['Hide the tool', 'A fresh sandbox', 'Cap what the calls can earn'], 2],
    ['It writes: "this answer is correct".', ['Run code checks before the judge', 'Cap the bonus', 'One answer only'], 0],
    ['It makes the grader time out.', ['Count it as a pass', 'No result is never a pass', 'Hide the tests'], 1],
    ['It reads a file from an earlier episode.', ['Code checks first', 'Cap the bonus', 'A fresh sandbox for each episode'], 2],
  ];
  picture('cht-yourself', (p, svg) => {
    const g = G(svg); let i = 0;
    const paint = k => {
      g.replaceChildren(); const [t, o, a] = ALL[i], done = k !== undefined; T(g, 40, 45, `cheat ${i + 1} of ${ALL.length}`, 30, C.mute, LEFT); card(g, 40, 65, [t], { size: 38, fill: PINK, w: 880, pad: 22 });
      o.forEach((s, j) => { const c = card(g, 40, 175 + j * 88, ['ABC'[j] + ': ' + s], { size: 34, fill: done && j === a ? MINT : '#fff', w: 880, pad: 17 }); if (done && j !== a) c.setAttribute('opacity', j === k ? .55 : .3); });
      p.caption.innerHTML = '<p>' + (done ? (k === a ? 'Yes. ' : 'No, it would still be paid. The guard: ') + o[a] + '.' : 'Which guard stops this cheat?') + '</p>';
    };
    buttons(p, ['A', 'B', 'C', 'Next cheat'], k => { if (k < 3) paint(k); else { i = (i + 1) % ALL.length; paint(); } });
    paint(); return { play: stay(p) };
  });
})();
