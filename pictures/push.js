// Pictures for "How a reward reaches the weights". The loss 2.63, the advantages 1.7 and -1.3 and the rewards 10.2, 10.9 and 10.5 are from chapter 5, sections 2.4 and 2.5.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, reward, text } = PLAY.film.post;
  const W = ['Use', 'a', 'mutex'], signed = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(Math.abs(v * 10 % 1) > .001 ? 2 : 1);
  const words = (g, y, x0 = 150, fill = C.blue) => W.map((t, i) => chip(g, x0 + i * 190, y, t, { size: 38, w: 170, fill, ink: '#fff' }));
  // an arrow up (v > 0) or down (v < 0) from y, as long as v says
  const push = (par, x, y, v, k = 90, w = 26) => { const g = G(par), L = Math.max(4, Math.abs(v) * k), a = Math.min(w, L * .6), s = v < 0 ? 1 : -1, flat = Math.abs(v) < .06, h = flat ? L : L - a, c = flat ? '#8d97ab' : v > 0 ? C.green : RED; S('rect', { x: x - w / 2, y: s > 0 ? y : y - h, width: w, height: h, fill: c }, g); if (!flat) S('path', { d: `M${x - w} ${y + s * h} H${x + w} L${x} ${y + s * L} Z`, fill: c }, g); return g; };

  picture('adv-times', (p, svg) => {
    const g = G(svg); let L, A;
    return {
      async loss() { for (const c of words(g, 100, 300)) { show(c); await wait(250); } await wait(1800); L = chip(g, 700, 280, '2.63', { size: 60, w: 210, fill: C.purple, ink: '#fff' }); show(L); text(g, 700, 385, 'the loss of copying', 32, C.purple); },
      async times() { A = chip(g, 270, 280, '1.7', { size: 60, w: 210, fill: C.gold }); pop(A); text(g, 485, 302, '×', 70, C.ink); text(g, 270, 385, 'the advantage', 32, '#a87a16'); },
      async one() { await pulse(A); },
    };
  });

  picture('adv-sign', (p, svg) => {
    let g = G(svg), P;
    const scene = async (v, fill) => { await clear(svg); g = G(svg); for (const c of words(g, 250, 330)) show(c); show(chip(g, 110, 250, v ? signed(v) : '0', { size: 46, w: 160, fill: C.gold })); text(g, 110, 330, 'advantage', 28, '#a87a16'); };
    const arrows = async v => { for (const i of range(3)) { show(push(g, 330 + i * 190, v > 0 ? 205 : 295, v, 70, 30)); await wait(150); } };
    return {
      async up() { await scene(1.7); await wait(1100); await arrows(1.7); text(g, 520, 400, 'more likely', 44, C.green); },
      async ask() { await scene(-1.3); },
      async down() { await arrows(-1.3); text(g, 520, 130, 'less likely', 44, RED); },
      async zero() { await scene(0); await wait(900); text(g, 520, 400, 'left alone', 44, C.mute); },
    };
  });

  picture('adv-moves', (p, svg) => {
    let g = G(svg);
    return {
      async tokens() { for (const i of range(3)) show(chip(g, 100 + i * 130, 370, 'prompt', { size: 26, w: 120, fill: '#dbe5f3' })); const w = W.map((t, i) => chip(g, 510 + i * 150, 370, t, { size: 34, w: 135, fill: C.blue, ink: '#fff' })); for (const c of w) show(c); await wait(700); for (const i of range(3)) { show(chip(g, 510 + i * 150, 250, 'loss', { size: 32, w: 120, fill: C.purple, ink: '#fff' })); line(g, `M${510 + i * 150} 336 V286`, C.purple, 5); await wait(250); } await wait(2300); show(S('path', { d: 'M450 190 V165 H870 V190', stroke: '#a87a16', 'stroke-width': 6, fill: 'none' }, g)); pop(chip(g, 660, 105, '1.7', { size: 46, w: 150, fill: C.gold })); },
      async weights() { await clear(svg); g = G(svg); const B = range(12).map(i => box(g, 180, 400 - i * 31, 600, 25, C.blue)); show(g); T(g, 480, 470, 'the 12 blocks of the policy', 32, C.mute, BOLD); await wait(300); for (const b of [...B].reverse()) { b.setAttribute('fill', C.orange); await wait(110); } },
      async frozen() { await clear(svg); g = G(svg); show(reward(g, 60, 90, 210)); text(g, 165, 350, 'frozen', 36, C.mute); await wait(1500); arrow(g, 290, 195, 370, 195, C.dark); const c = chip(g, 440, 195, '7', { size: 46, w: 110, fill: C.gold }); pop(c); show(model(g, 690, 90, 210, C.blue, 'policy')); const w = box(g, 660, 60, 270, 270, 'none', { stroke: C.ink, 'stroke-width': 7 }); show(w); await wait(1600); arrow(g, 440, 245, 440, 330, C.dark); show(chip(g, 440, 385, 'advantage × loss', { size: 36, w: 330, fill: C.purple, ink: '#fff' })); },
      async weak() { await clear(svg); g = G(svg); W.concat().forEach((t, i) => { show(chip(g, 250 + i * 230, 360, t, { size: 40, w: 200, fill: i === 1 ? '#8d97ab' : C.blue, ink: '#fff' })); }); await wait(300); for (const i of range(3)) show(push(g, 250 + i * 230, 310, 1.7, 70, 32)); text(g, 480, 460, 'one number for all of them', 36, '#a87a16'); },
    };
  });

  picture('adv-usual', (p, svg) => {
    const R = [10.2, 10.9, 10.5], A = [-.33, .37, -.03], X = i => 200 + i * 280, Y = 300; let g = G(svg), P;
    const labels = t => R.forEach((r, i) => show(chip(g, X(i), 460, t[i], { size: 40, w: 180, fill: C.gold })));
    return {
      async three() { labels(R.map(r => r.toFixed(1))); await wait(2600); P = R.map((r, i) => push(g, X(i), 400, r, 27, 44)); for (const q of P) show(q); },
      async base() { await clear(svg); g = G(svg); show(S('path', { d: `M60 ${Y} H900`, stroke: C.mute, 'stroke-width': 5, 'stroke-dasharray': '16 12' }, g)); text(g, 60, 60, 'baseline 10.53', 38, C.mute, LEFT); labels(R.map(r => r.toFixed(1))); },
      async left() { for (const i of [1, 0, 2]) { show(push(g, X(i), Y, A[i], 270, 44)); text(g, X(i) + 60, Y + (A[i] > 0 ? -40 : 50), signed(A[i]), 40, i === 2 ? C.mute : A[i] > 0 ? C.green : RED, LEFT); await wait(1100); } },
    };
  });

  picture('adv-step', (p, svg) => {
    const g = G(svg); let K = [], M;
    return {
      async sample() { M = model(g, 60, 110, 200, C.blue, 'policy'); show(M); await wait(300); for (const i of range(3)) { arrow(g, 275, 210, 355, 100 + i * 115, C.dark, 5); const c = card(g, 370, 65 + i * 115, ['answer ' + 'ABC'[i]], { size: 32, fill: '#fff', w: 190 }); K.push(c); show(c); await wait(250); } },
      async score() { for (const [i, r] of [4, 7, 5].entries()) { pop(chip(g, 640, 100 + i * 115, r, { size: 38, w: 90, fill: C.gold })); await wait(200); } await wait(500); for (const [i, r] of ['−1.3', '+1.7', '−0.3'].entries()) { arrow(g, 692, 100 + i * 115, 745, 100 + i * 115, C.dark, 5); show(chip(g, 820, 100 + i * 115, r, { size: 38, w: 130, fill: '#f3d9a0' })); await wait(200); } },
      async read() { await clear(svg); const h = G(svg); svg.h = h; range(3).forEach(i => { K[i] = card(h, 60, 65 + i * 115, ['answer ' + 'ABC'[i]], { size: 32, fill: '#fff', w: 190 }); arrow(h, 260, 100 + i * 115, 350, 210, C.dark, 5); }); const m = model(h, 365, 110, 200, C.blue, 'policy'); show(h); await wait(2200); arrow(h, 580, 210, 640, 210, C.dark); show(chip(h, 780, 210, 'advantage × loss', { size: 30, w: 270, fill: C.purple, ink: '#fff' })); await wait(1600); line(h, 'M780 260 C780 420 465 420 465 335', C.orange, 8); S('path', { d: 'M443 345 L465 317 L487 345 Z', fill: C.orange }, h); text(h, 630, 450, 'update', 34, C.orange); },
      async gone() { for (const k of K) { fade(k, .15, 500); await wait(150); } await wait(2300); text(svg, 160, 460, 'REINFORCE', 40, C.ink); },
      async recap() { await clear(svg); const h = G(svg); show(push(h, 260, 330, 1.7, 100, 44)); show(push(h, 480, 110, -1.3, 100, 44)); show(push(h, 700, 330, .4, 100, 44)); text(h, 480, 420, 'which way, and how hard?', 40, C.ink); },
      async open() { await clear(svg); const h = G(svg); show(model(h, 200, 110, 210, C.blue, 'policy')); show(card(h, 520, 110, ['a batch', 'of answers'], { size: 40, fill: '#fff' })); await wait(300); arrow(h, 510, 170, 420, 170, C.orange); text(h, 480, 420, 'one update, and it is thrown away', 38, RED); },
    };
  });

  // ---- the viewer sets the three rewards ----
  picture('adv-yourself', (p, svg) => {
    const g = G(svg); let R = [4, 7, 5], base = true;
    buttons(p, ['A +1', 'B +1', 'C +1', 'Baseline on or off', 'Start again'], i => { if (i < 3) R[i] = R[i] >= 10 ? 0 : R[i] + 1; else if (i === 3) base = !base; else { R = [4, 7, 5]; base = true; } paint(); });
    function paint() {
      g.replaceChildren(); const m = R.reduce((a, b) => a + b) / 3, V = R.map(r => base ? r - m : r), top = Math.max(...V.map(Math.abs), 1), k = (base ? 100 : 230) / Math.max(top, 3), Y = base ? 195 : 330;
      S('path', { d: `M60 ${Y} H900`, stroke: C.mute, 'stroke-width': 4 }, g); T(g, 60, 45, base ? 'baseline ' + m.toFixed(1) : 'no baseline', 32, C.mute, LEFT);
      V.forEach((v, i) => { const x = 230 + i * 260; push(g, x, Y, v, k, 36); T(g, x + 50, Y + (v < -.05 ? 40 : -18), signed(Math.round(v * 10) / 10) || '0', 32, C.ink, LEFT); chip(g, x, 410, 'ABC'[i] + ': ' + R[i], { size: 36, w: 150, fill: C.gold }); });
      const same = V.every(v => Math.abs(v) < .05);
      p.caption.innerHTML = '<p>' + (!base ? 'Without the baseline every answer is pushed up, and the best one hardly stands out.' : same ? 'All three are as good as the usual. Nothing is pushed, and nothing is learned.' : 'Answers above the usual are pushed up, and answers below it are pushed down. Turn the baseline off and compare.') + '</p>';
    }
    paint(); return { play: stay(p) };
  });
})();
