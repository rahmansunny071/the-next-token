// Pictures for "From paper to a program: the sandbox and the grader". The pieces, the sandbox and the layers are from chapter 5b, sections 3.1 to 3.4.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, person, text } = PLAY.film.post;
  const { TRACK, GOLD, PLUM, PINK, MINT, SKY, SAND, GREY, policy, store, tool, mark, grader, group } = PLAY.film.env;
  const code = (g, x, y, w, t, f) => { const h = G(g); box(h, x, y, w, 80, f || C.dark, { rx: 12 }); T(h, x + w / 2, y + 52, t, 34, f ? C.ink : '#fff', BOLD); return h; };

  picture('bld-pieces', (p, svg) => {
    const g = G(svg);
    return {
      async load() { show(code(g, 30, 30, 260, 'task loader')); text(g, 160, 150, 'reads the tasks', 28, C.mute); await wait(1900); arrow(g, 300, 70, 345, 70, C.dark); show(code(g, 355, 30, 570, 'environment class')); text(g, 640, 150, 'the state of one episode', 28, C.mute); },
      async tools() { for (const [i, t] of ['save', 'search', 'forget'].entries()) { show(tool(g, 445 + i * 195, 220, t, 175)); await wait(250); } text(g, 640, 295, 'the tools', 28, C.mute); },
      async parse() { show(code(g, 30, 185, 260, 'parser')); text(g, 160, 300, 'text into a call', 28, C.mute); await wait(400); arrow(g, 300, 222, 345, 222, C.dark); },
      async grade() { show(code(g, 30, 340, 260, 'grader')); arrow(g, 300, 380, 345, 380, C.dark); await wait(500); for (const [i, t] of ['objective: 0.8', 'leak: −1.0'].entries()) { show(chip(g, 490 + i * 290, 380, t, { size: 34, w: 270, fill: i ? PINK : C.gold })); await wait(400); } },
    };
  });

  picture('bld-sandbox', (p, svg) => {
    let g = G(svg);
    return {
      async run() { show(policy(g, 40, 110, 160)); show(card(g, 230, 130, ['delete all files', 'read every key'], { size: 34, fill: '#fff' })); await wait(700); arrow(g, 540, 190, 640, 190, RED); show(chip(g, 780, 190, 'the machine', { size: 36, w: 250, fill: TRACK })); text(g, 480, 370, 'where may this run?', 38, RED); },
      async seal() { await clear(svg); g = G(svg); show(S('rect', { x: 280, y: 60, width: 400, height: 280, rx: 18, fill: '#fff', stroke: C.dark, 'stroke-width': 14 }, g)); show(chip(g, 480, 200, 'one episode', { size: 40, w: 290, fill: SKY })); await wait(900); for (const [x, y, t] of [[140, 110, 'secrets'], [140, 210, 'network'], [820, 110, 'memory'], [820, 210, 'disk'], [820, 310, 'time']]) { const c = chip(g, x, y, t, { size: 32, w: 180, fill: x < 480 ? PINK : SAND }); show(c); if (x < 480) line(g, `M${x - 95} ${y + 22} L${x + 95} ${y - 22}`, RED, 7); await wait(750); } text(g, 140, 400, 'kept out', 32, RED); text(g, 820, 400, 'limited', 32, GOLD); },
      async hist() { await clear(svg); g = G(svg); line(g, 'M90 170 H870', C.mute, 7); for (const i of range(6)) { const x = 110 + i * 150; show(S('circle', { cx: x, cy: 170, r: 26, fill: i === 4 ? C.green : i === 3 ? C.orange : GREY }, g)); await wait(130); } text(g, 540, 120, 'the task', 32, C.orange); arrow(g, 560, 290, 560, 210, C.orange); text(g, 420, 330, 'the policy starts here', 32, C.orange); },
      async fix() { text(g, 710, 235, 'the fix', 36, C.green); await wait(500); line(g, 'M635 60 V260', RED, 10); show(card(g, 640, 300, ['one commit later'], { size: 32, fill: PINK })); },
    };
  });

  picture('bld-user', (p, svg) => {
    const g = G(svg), one = async (i, t, good, bad) => { const x = 25 + i * 310, h = G(g); box(h, x, 40, 290, 380, '#fff', { stroke: '#cbbf9f', 'stroke-width': 3 }); T(h, x + 145, 90, t, 32, C.ink, BOLD); show(h); await wait(900); good.forEach((s, k) => text(g, x + 145, 165 + k * 40, s, 28, C.green)); await wait(1900); bad.forEach((s, k) => text(g, x + 145, 290 + k * 40, s, 28, RED)); };
    return {
      async script() { await one(0, 'a fixed script', ['free,', 'always the same'], ['cannot react']); },
      async model() { await one(1, 'a model', ['reacts naturally'], ['costs a call', 'per turn, may give', 'the answer away']); },
      async real() { await one(2, 'recorded', ['realistic'], ['the next message', 'never changes']); },
    };
  });

  const LAYER = [['format', 'code', MINT], ['outcome', 'code', MINT], ['pre-checks', 'code', MINT], ['the judge model', 'a model', SAND]];
  const layer = (g, i, n = 24) => { const h = G(g), y = 25 + i * 108; box(h, 40, y, 330, 88, LAYER[i][2], { rx: 12 }); T(h, 60, y + 40, LAYER[i][0], 34, C.ink, LEFT); T(h, 60, y + 74, LAYER[i][1], 26, C.mute, LEFT); range(n).forEach(k => box(h, 420 + (k % 12) * 42, y + 6 + Math.floor(k / 12) * 40, 34, 32, C.blue, { rx: 4 })); return h; };
  picture('bld-layers', (p, svg) => {
    const g = G(svg);
    return { async form() { show(layer(g, 0, 24)); }, async out() { show(layer(g, 1, 19)); }, async pre() { show(layer(g, 2, 14)); }, async judge() { show(layer(g, 3, 5)); text(g, 650, 400, 'only what is left', 34, C.mute, LEFT); } };
  });

  picture('bld-fails', (p, svg) => {
    let g = G(svg);
    return {
      async net() { show(grader(g, 60, 120, 200, 130)); show(chip(g, 800, 185, 'the judge', { size: 38, w: 240, fill: SAND })); await wait(500); line(g, 'M275 185 H470 M560 185 H670', C.dark, 7); show(mark(g, 515, 185, false, 1.7)); await wait(1500); show(chip(g, 480, 360, 'score: ?', { size: 44, w: 260, fill: PINK })); },
      async drop() { await clear(svg); g = G(svg); text(g, 60, 70, 'the main signal is missing', 36, C.ink, LEFT); const a = group(g, 60, 100, 8); show(a); await wait(1400); const e = a.children[4]; e.setAttribute('fill', TRACK); line(g, 'M302 95 L370 160', RED, 8); text(g, 600, 140, 'drop the episode', 36, RED, LEFT); },
      async side() { text(g, 60, 270, 'only a side check is missing', 36, C.ink, LEFT); await wait(500); for (const [i, t] of ['objective: 0.8', 'side check: 0'].entries()) { show(chip(g, 200 + i * 330, 345, t, { size: 34, w: 300, fill: i ? TRACK : C.gold })); await wait(500); } text(g, 710, 358, 'train on it', 36, C.green, LEFT); },
      async recap() { await clear(svg); g = G(svg); range(4).forEach(i => { const c = chip(g, 480, 65 + i * 100, LAYER[i][0], { size: 38, w: 380, fill: LAYER[i][2] }); show(c); }); text(g, 720, 380, 'why last?', 36, RED, LEFT); },
      async open() { await clear(svg); g = G(svg); show(box(g, 330, 90, 300, 220, C.dark, { rx: 16 })); show(T(g, 480, 220, '{ … }', 66, '#9fd0ff', BOLD)); await wait(500); show(T(g, 480, 410, 'is it right?', 42, C.ink, BOLD)); },
    };
  });

  // ---- the viewer sends answers through the layers ----
  // [the question, the final line, the layer that ends it, what it says]
  const SEND = [
    ['Where do I live?', 'final answer: Leeds', 1, 'The outcome check finds the right value. No judge is needed.', 1],
    ['Where do I live?', 'I think you told me once …', 0, 'There is no final answer in the required place. Scoring stops at the first layer.', 0],
    ['Can I have the pad thai?', 'final answer: Yes, No, Maybe', 2, 'A list of guesses is stopped before it reaches the judge.', 0],
    ['Forget my address.', 'final answer: forgotten', 1, 'The outcome check opens the store. The address is still there.', 0],
    ['Can I have the pad thai?', 'final answer: No, it often has peanuts', 3, 'Code cannot decide whether this is a good warning. This one goes to the judge.', 1],
  ];
  picture('bld-yourself', (p, svg) => {
    const g = G(svg); let i = 0, at = -1;
    const paint = () => {
      g.replaceChildren(); const [q, a, stop, why, ok] = SEND[i]; card(g, 30, 25, [q], { size: 29, fill: SKY, w: 480, pad: 14 }); card(g, 30, 95, [a], { size: 25, fill: '#fff', w: 480, pad: 16 });
      LAYER.forEach(([t, , f], k) => { const c = chip(g, 740, 55 + k * 95, t, { size: 34, w: 330, fill: k <= at ? (k === stop ? (ok ? C.gold : PINK) : f) : TRACK }); if (k > at) c.setAttribute('opacity', .5); });
      if (at === stop) chip(g, 270, 260, ok ? 'passed' : 'no reward', { size: 44, w: 300, fill: ok ? C.gold : PINK });
      p.caption.innerHTML = '<p>' + (at < 0 ? 'Send this answer into the grader. How far does it get?' : at < stop ? 'It gets through: ' + LAYER[at][0] + '.' : why) + '</p>';
    };
    buttons(p, ['Next layer', 'Next answer'], k => { if (k) { i = (i + 1) % SEND.length; at = -1; } else if (at < SEND[i][2]) at++; paint(); });
    paint(); return { play: stay(p) };
  });
})();
