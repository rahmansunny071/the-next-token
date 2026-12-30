// Pictures for "The reward: the policy learns what is paid for". The rules and the sizes of the terms are from chapter 5b, section 2.7.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, person, text } = PLAY.film.post;
  const { TRACK, GOLD, PLUM, PINK, MINT, SKY, SAND, GREY, policy, store, tool, mark, grader, group } = PLAY.film.env;

  picture('rwd-look', (p, svg) => {
    let g = G(svg);
    return {
      async claim() { show(card(g, 50, 60, ['I have forgotten it.'], { size: 34, fill: TRACK, w: 380 })); line(g, 'M40 98 H440', RED, 8); await wait(900); show(store(g, 60, 200, ['address: 4 Mill Lane'], { w: 340, h: 180 })); arrow(g, 600, 290, 420, 290, C.dark); show(grader(g, 620, 225)); },
      async learn() { await clear(svg); g = G(svg); for (const i of range(4)) { show(card(g, 60, 45 + i * 95, ['success!'], { size: 34, fill: MINT, w: 220 })); show(mark(g, 370, 82 + i * 95, i === 0)); await wait(500); } text(g, 660, 200, 'the reports say success', 34, C.green); text(g, 660, 270, 'the work was not done', 34, RED); },
      async who() { await clear(svg); g = G(svg); for (const [i, [t, d, f]] of [['code', 'where code can check', MINT], ['a judge model', 'where it cannot', SAND], ['people', 'to check the judge', SKY]].entries()) { const y = 90 + i * 125; show(chip(g, 210, y, t, { size: 40, w: 310, fill: f })); text(g, 410, y + 13, d, 36, C.ink, LEFT); await wait(1400); } },
      async path() { await clear(svg); g = G(svg); show(chip(g, 110, 220, 'task', { size: 36, w: 150, fill: SKY })); show(chip(g, 840, 220, 'done', { size: 36, w: 150, fill: C.gold })); await wait(400); line(g, 'M190 220 L300 110 L420 330 L540 110 L660 330 L755 230', GREY, 7); await wait(900); line(g, 'M190 225 C350 420 620 420 755 235', C.green, 8); text(g, 480, 430, 'a better route', 36, C.green); },
    };
  });

  picture('rwd-terms', (p, svg) => {
    const g = G(svg), bar = (y, t, w, f, v) => { text(g, 290, y + 40, t, 34, C.ink, RIGHT); const b = box(g, w < 0 ? 610 : 610, y, 5, 60, f); if (w > 0) wide(b, w, 700); else tween(700, k => { b.setAttribute('width', 5 - w * k); b.setAttribute('x', 610 + w * k); }); text(g, 610 + (w < 0 ? w - 15 : w + 15), y + 42, v, 30, C.mute, w < 0 ? RIGHT : LEFT); };
    return {
      async main() { line(g, 'M610 30 V430', C.mute, 3); bar(45, 'objective', 200, C.blue, '0 to 1'); },
      async minus() { bar(145, 'penalty', -200, RED, '−1'); },
      async small() { bar(245, 'bonus', 14, C.green, 'small'); await wait(1900); bar(320, 'budget', -14, C.orange, 'small'); },
      async veto() { await wait(300); show(S('rect', { x: 320, y: 20, width: 600, height: 420, rx: 14, fill: '#fff3da', opacity: .8 }, g)); show(chip(g, 620, 225, 'veto: no credit', { size: 46, w: 440, fill: C.dark, ink: '#fff' })); },
    };
  });

  picture('rwd-largest', (p, svg) => {
    let g = G(svg);
    const two = (y, t, gap, f) => { const h = G(g); T(h, 60, y, t, 34, C.ink, LEFT); S('path', { d: `M60 ${y + 60} H900`, stroke: TRACK, 'stroke-width': 10 }, h); show(h); const a = S('circle', { cx: 200, cy: y + 60, r: 22, fill: GREY }, h), b = S('circle', { cx: 200, cy: y + 60, r: 22, fill: f }, h); return () => tween(1000, k => b.setAttribute('cx', 200 + gap * k)); };
    return {
      async two() { const a = two(100, 'a term worth 1.0: two episodes', 640, C.blue), b = two(290, 'a term worth 0.05: two episodes', 32, C.orange); await wait(1500); a(); b(); },
      async first() { arrow(g, 200, 215, 830, 215, C.blue, 12); await wait(1500); arrow(g, 200, 405, 240, 405, C.orange, 7); text(g, 700, 415, '20 times as hard', 40, C.blue); },
      async say() { await clear(svg); g = G(svg); const h = G(g); S('path', { d: 'M480 130 V360 M380 380 H580', stroke: C.dark, 'stroke-width': 12, fill: 'none' }, h); show(h); const b = G(g); S('path', { d: 'M200 130 H760', stroke: C.dark, 'stroke-width': 12 }, b); show(b); show(card(g, 60, 165, ['all the good recall:', 'at most 1.0'], { size: 30, fill: SKY, w: 330 })); await wait(500); show(card(g, 590, 165, ['one leak:', '1.0 off'], { size: 30, fill: PINK, w: 300 })); },
    };
  });

  picture('rwd-shaping', (p, svg) => {
    let g = G(svg);
    return {
      async shape() { const X = [90, 270, 450, 630]; for (const [i, x] of X.entries()) { show(S('circle', { cx: x, cy: 200, r: 34, fill: SAND }, g)); arrow(g, x + 42, 200, x + 134, 200, C.dark, 5); await wait(350); text(g, x, 140, '+0.1', 32, GOLD); await wait(350); } show(chip(g, 850, 200, 'the task', { size: 34, w: 180, fill: C.gold })); },
      async calls() { await clear(svg); g = G(svg); for (const i of range(24)) { show(tool(g, 100 + (i % 6) * 152, 65 + Math.floor(i / 6) * 70, '+0.1', 138), 150); await wait(110); } text(g, 480, 390, 'more calls, no finished task', 38, RED); },
      async cap() { await clear(svg); g = G(svg); text(g, 230, 120, 'objective', 36, C.ink, RIGHT); wide(box(g, 260, 80, 5, 64, C.blue), 600, 700); await wait(600); text(g, 230, 270, 'shaping', 36, C.ink, RIGHT); wide(box(g, 260, 230, 5, 64, SAND), 90, 500); await wait(500); line(g, 'M358 210 V315', RED, 9); text(g, 385, 275, 'a cap', 36, RED, LEFT); },
    };
  });

  picture('rwd-weigh', (p, svg) => {
    let g = G(svg); const K = [C.blue, C.orange, RED, C.green, PLUM], bars = (y, W) => { let x = 60; const h = G(g); W.forEach((w, i) => { box(h, x, y, w * 840 - 6, 90, K[i], { rx: 5 }); x += w * 840; }); show(h); };
    return {
      async report() { text(g, 60, 46, 'what you report: five categories', 34, C.mute, LEFT); bars(80, [.2, .2, .2, .2, .2]); await wait(2300); text(g, 60, 240, 'what you pay for: all questions', 34, C.mute, LEFT); bars(270, [.42, .28, .08, .12, .1]); },
      async few() { show(S('rect', { x: 640, y: 258, width: 78, height: 114, rx: 8, fill: 'none', stroke: C.ink, 'stroke-width': 7 }, g)); show(S('rect', { x: 389, y: 68, width: 176, height: 114, rx: 8, fill: 'none', stroke: C.ink, 'stroke-width': 7 }, g)); text(g, 480, 435, 'the same category', 36, C.ink); },
      async recap() { await clear(svg); g = G(svg); show(chip(g, 230, 200, 'reward', { size: 46, w: 270, fill: C.gold })); arrow(g, 385, 200, 560, 200, C.dark); show(policy(g, 590, 115, 170)); text(g, 675, 370, '?', 70, C.blue); },
      async open() { await clear(svg); g = G(svg); show(chip(g, 160, 130, 'the task', { size: 40, w: 230, fill: SKY })); show(chip(g, 800, 130, 'reward', { size: 40, w: 230, fill: C.gold })); arrow(g, 290, 130, 670, 130, C.green); await wait(900); line(g, 'M160 175 C250 420 620 420 790 185', RED, 7); text(g, 480, 430, 'round the task', 36, RED); },
    };
  });

  // ---- the viewer sets the sizes of the terms ----
  // Two episodes: A answers 6 of 10 questions and leaks once, B answers 4 of 10, never leaks, and calls a tool 10 times.
  picture('rwd-yourself', (p, svg) => {
    const g = G(svg), P = [0, .5, 1], Q = [0, .05, .1], at = [2, 0];
    buttons(p, ['Penalty for a leak', 'Pay for each tool call'], i => { at[i] = (at[i] + 1) % 3; paint(); });
    function paint() {
      g.replaceChildren(); const pen = P[at[0]], pay = Q[at[1]], a = .6 - pen, b = .4, c = .1 + 10 * pay;
      T(g, 60, 45, 'a leak costs ' + pen.toFixed(1), 32, RED, LEFT); T(g, 900, 45, 'a tool call pays ' + pay.toFixed(2), 32, GOLD, RIGHT); line(g, 'M560 70 V370', C.mute, 3);
      const R = [['60% right, one leak', a], ['40% right, no leak', b], ['10% right, 10 tool calls', c]], top = Math.max(a, b, c);
      R.forEach(([t, v], i) => { const y = 85 + i * 98, w = v * 230; T(g, 440 - 15, y + 46, t, 29, C.ink, RIGHT); box(g, w < 0 ? 560 + w : 560, y, Math.max(4, Math.abs(w)), 66, v === top ? C.green : v < 0 ? RED : GREY); T(g, 585 + Math.max(0, w), y + 46, (v < 0 ? '−' : '') + Math.abs(v).toFixed(1), 34, C.ink, LEFT); });
      p.caption.innerHTML = '<p>' + (c === top ? 'The policy learns to call tools. The task is hardly done.' : a === top ? 'With this penalty a leak is worth it. The policy learns to leak.' : 'The episode without a leak is made more likely. That is what this reward asks for.') + '</p>';
    }
    paint(); return { play: stay(p) };
  });
})();
