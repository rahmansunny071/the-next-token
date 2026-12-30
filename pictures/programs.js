// Pictures for "Four programs and one training step". The programs, the steps and the three policies are from chapter 5b, sections 4.1 and 4.2.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, person, text } = PLAY.film.post;
  const { TRACK, GOLD, PLUM, PINK, MINT, SKY, SAND, GREY, policy, store, tool, mark, grader, group } = PLAY.film.env;
  // The four programs: name, where it runs, place, colour.
  const PROG = [['trainer', 'GPU', 30, 40, C.blue], ['rollout server', 'its own GPU', 610, 40, C.blue], ['workers', 'CPUs', 610, 285, C.green], ['graders', 'CPUs', 30, 285, C.dark]];
  const prog = (g, i, on) => { const [n, w, x, y, c] = PROG[i], h = G(g); if (i === 2) for (const k of [16, 8]) box(h, x + k, y + k, 300, 120, '#8fb9a9', { rx: 12, stroke: '#fff', 'stroke-width': 2 }); box(h, x, y, 300, 120, c, { rx: 12 }); T(h, x + 150, y + 57, n, 37, '#fff', BOLD); T(h, x + 150, y + 95, w, 28, '#dfe8f5', BOLD); if (on === false) h.setAttribute('opacity', .3); return h; };
  // The messages between them: path, label, where the label stands.
  const MSG = { weights: ['M340 80 H595', 'weights', 468, 62], ask: ['M730 275 V175', 'conversation', 715, 235, RIGHT], turn: ['M790 170 V270', 'next turn', 805, 235, LEFT], episode: ['M600 345 H345', 'episode', 472, 327], reward: ['M180 275 V172', 'reward', 195, 235, LEFT] };
  const msg = (g, k, c, w) => { const [d, t, x, y, al] = MSG[k], h = G(g), n = d.match(/-?\d+/g).map(Number), v = d.includes('V'), x2 = v ? n[0] : n[2], y2 = v ? n[2] : n[1]; arrow(h, n[0], n[1], x2, y2, c || C.dark, w || 6); T(h, x, y, t, 27, c || C.ink, al || BOLD); return h; };

  picture('stp-programs', (p, svg) => {
    const g = G(svg), D = [], fill = i => { if (D[i]) D[i].remove(); show(prog(g, i)); };
    return {
      async one() { const a = chip(g, 480, 220, 'one program', { size: 44, w: 330, fill: TRACK }); show(a); await wait(2300); await fade(a, 0, 300); a.remove(); for (const i of range(4)) { const [, , x, y] = PROG[i]; D[i] = S('rect', { x, y, width: 300, height: 120, rx: 12, fill: 'none', stroke: C.mute, 'stroke-width': 4, 'stroke-dasharray': '12 10' }, g); show(D[i]); await wait(200); } },
      async trainer() { fill(0); },
      async server() { fill(1); await wait(3800); show(msg(g, 'ask')); await wait(900); show(msg(g, 'turn')); },
      async worker() { fill(2); },
      async grader() { fill(3); show(msg(g, 'episode')); await wait(500); show(msg(g, 'reward')); },
    };
  });

  picture('stp-server', (p, svg) => {
    let g = G(svg);
    return {
      async why() { for (const [i, [t, ms, c]] of [['inference engine', 55, C.green], ['training code', 230, GREY]].entries()) { const y = 70 + i * 160; text(g, 60, y, t, 34, C.ink, LEFT); (async () => { for (const k of range(i ? 9 : 36)) { show(box(g, 60 + k * 23, y + 22, 18, 62, c, { rx: 3 }), 100); await wait(ms); } })(); } text(g, 480, 410, 'tokens written in the same time', 34, C.mute); await wait(2500); },
      async price() { await clear(svg); g = G(svg); show(model(g, 100, 90, 190, C.blue, 'policy', 40)); text(g, 195, 330, 'in the trainer', 32, C.mute); await wait(500); show(model(g, 670, 90, 190, C.blue, 'a copy', 40)); text(g, 765, 330, 'in the server', 32, C.mute); await wait(1700); arrow(g, 310, 185, 650, 185, C.orange, 9); text(g, 480, 160, 'new weights', 34, C.orange); },
      async stale() { show(mark(g, 480, 215, false, 1.8)); },
      async old() { for (const i of range(3)) { const c = chip(g, 765, 385, 'old answers', { size: 30, w: 220, fill: PINK }); show(c); await wait(350); await fly(c, 195, 385, 900); await wait(200); if (i < 2) fade(c, 0, 200); } },
    };
  });

  picture('stp-order', (p, svg) => {
    const g = G(svg); let on = [];
    const lit = (...k) => { on.forEach(e => fade(e, 0, 250).then(() => e.remove())); on = k.map(q => msg(g, q, C.orange, 9)); on.forEach(e => show(e)); };
    range(4).forEach(i => prog(g, i));
    return {
      async push() { lit('weights'); await wait(2300); const h = G(g); T(h, 760, 445, 'a group of 8', 30, C.green, BOLD); show(h); },
      async loop() { lit('ask', 'turn'); await wait(900); for (const i of range(4)) { pulse(on[i % 2]); await wait(700); } },
      async save() { const c = card(g, 285, 185, ['"save"  0.31', '"note"  0.88'], { size: 28, fill: '#fff', w: 225 }); show(c); await wait(2400); fly(c, 610, 285, 800, { s: .4 }).then(() => fade(c, 0, 400)); },
      async score() { lit('episode', 'reward'); await wait(2700); const t = [...g.children].find(e => e.textContent.startsWith('trainer')); pulse(t); await wait(700); pulse(t); },
      async away() { on.forEach(e => fade(e, 0, 250)); on = []; const h = G(g); range(8).forEach(i => box(h, 350 + (i % 4) * 58, 175 + Math.floor(i / 4) * 58, 50, 50, MINT, { rx: 5 })); await show(h); await wait(500); await fade(h, 0, 700); lit('weights'); },
    };
  });

  picture('stp-three', (p, svg) => {
    let g = G(svg);
    return {
      async now() { text(g, 250, 45, 'in the trainer', 34, C.mute); show(model(g, 60, 75, 170, C.blue, 'current', 36)); },
      async saved() { text(g, 750, 45, 'with each episode', 34, C.mute); const h = G(g); ['save', 'a', 'note', 'peanuts'].forEach((t, i) => { chip(h, 670, 100 + i * 62, t, { size: 28, w: 160, fill: SKY }); T(h, 830, 110 + i * 62, ['0.31', '0.92', '0.88', '0.47'][i], 32, C.orange, BOLD); }); show(h); text(g, 750, 385, 'old policy: numbers', 32, C.orange); },
      async ref() { show(model(g, 275, 75, 170, C.green, 'reference', 30)); await wait(1700); show(chip(g, 145, 300, 'adapter on', { size: 30, w: 200, fill: SKY })); await wait(500); show(chip(g, 360, 300, 'adapter off', { size: 30, w: 200, fill: MINT })); },
      async recap() { await clear(svg); g = G(svg); range(4).forEach(i => prog(g, i)); ['weights', 'ask', 'turn', 'episode', 'reward'].forEach(k => { const [d] = MSG[k], n = d.match(/-?\d+/g).map(Number), v = d.includes('V'); arrow(g, n[0], n[1], v ? n[0] : n[2], v ? n[2] : n[1], C.orange, 7); }); text(g, 470, 240, '?', 80, C.orange); },
      async open() { await clear(svg); g = G(svg); for (const i of range(11)) show(S('circle', { cx: 90 + i * 60, cy: 210, r: 19, fill: i % 2 ? MINT : C.blue }, g)); show(chip(g, 850, 210, 'reward', { size: 34, w: 170, fill: C.gold })); await wait(500); line(g, 'M830 165 C650 40 250 40 100 175', C.orange, 7); text(g, 480, 55, '?', 60, C.orange); },
    };
  });

  // ---- the viewer cuts a connection ----
  const CUT = [['weights', 'New weights', 'The server writes with old weights. The trainer learns from episodes its own policy would no longer produce, and stops improving.'], ['ask', 'Conversation', 'The server has nothing to answer, so no worker gets a next turn. Every episode waits until its clock runs out.'], ['episode', 'Episode', 'The graders have nothing to score, and the trainer has nothing to train on.'], ['reward', 'Reward', 'Without a reward there is no advantage. The episode is dropped, and if this happens to nearly all of them, the run has to stop.']];
  picture('stp-yourself', (p, svg) => {
    const g = G(svg);
    const paint = k => {
      g.replaceChildren(); range(4).forEach(i => prog(g, i)); const cut = CUT[k];
      Object.keys(MSG).forEach(m => { const dead = cut && cut[0] === m, h = msg(g, m, dead ? RED : C.dark, dead ? 9 : 6); if (dead) { const n = MSG[m][0].match(/-?\d+/g).map(Number), v = MSG[m][0].includes('V'); mark(g, v ? n[0] : n[0] + (n[2] - n[0]) * .85, v ? n[1] + (n[2] - n[1]) * .15 : n[1], false, 1.1); } });
      p.caption.innerHTML = '<p>' + (cut ? cut[2] : 'Everything runs. Cut one connection, and see what breaks.') + '</p>';
    };
    const B = buttons(p, [...CUT.map(c => c[1]), 'Repair'], k => paint(k < 4 ? k : undefined));
    paint(); return { play: stay(p) };
  });
})();
