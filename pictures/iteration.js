// Pictures for "One iteration of PPO, followed through one token". The token lock at 0.20, 0.23 and 0.25, the reward 1.2, the penalty 0.2, the prediction 0.4 and the memory are from chapter 5, sections 3.8 and 3.10.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, reward, person, text } = PLAY.film.post;
  const GREY = '#8d97ab', TRACK = '#e9dcc0', GOLD = '#a87a16', PLUM = '#7a4fa3';
  const value = (g, x, y, s) => { const h = model(g, x, y, s, PLUM, ''); T(h, s / 2, s / 2 - 6, 'value', s * .17, '#fff', BOLD); T(h, s / 2, s / 2 + s * .17, 'model', s * .17, '#fff', BOLD); return h; };
  const four = [(g, x, y, s) => model(g, x, y, s, C.blue, 'policy', s * .2), (g, x, y, s) => reward(g, x, y, s), (g, x, y, s) => model(g, x, y, s, C.green, 'reference', s * .165), value];

  picture('iter-write', (p, svg) => {
    const g = G(svg); let K;
    return {
      async prompt() { show(card(g, 60, 45, ['Explain what a mutex is.'], { size: 34, fill: '#dbe5f3' })); await wait(1900); const w = 'A mutex is a lock that lets only one thread …'.split(' '); let x = 60, y = 190; for (const t of w) { const W = t.length * 21 + 40; if (x + W > 900) { x = 60; y += 75; } const c = chip(g, x + W / 2, y, t, { size: 34, w: W, fill: C.blue, ink: '#fff' }); if (t === 'lock') K = [c, x + W / 2, y]; show(c); x += W + 12; await wait(170); } await pulse(K[0]); },
      async store() { show(S('rect', { x: K[1] - 68, y: K[2] - 38, width: 136, height: 76, rx: 10, fill: 'none', stroke: C.orange, 'stroke-width': 7 }, g)); await wait(300); show(chip(g, 220, 390, 'lock: 0.20', { size: 42, w: 280, fill: '#f6cfae' })); await wait(900); text(g, 220, 470, 'stored', 32, C.mute); },
      async score() { show(reward(g, 540, 310, 150)); await wait(1200); arrow(g, 705, 385, 755, 385, C.dark); pop(chip(g, 835, 385, '+1.2', { size: 46, w: 140, fill: C.gold })); },
    };
  });

  picture('iter-advantage', (p, svg) => {
    const g = G(svg), X = v => 90 + v * 620; let B, L;
    return {
      async start() { S('path', { d: 'M90 60 V330', stroke: C.ink, 'stroke-width': 5 }, g); T(g, X(1.2) + 20, 135, '1.2', 42, GOLD, LEFT); B = box(g, 90, 80, X(1.2) - 90, 80, C.gold, { rx: 0 }); show(g); await wait(2600); const cut = box(g, X(1), 80, X(1.2) - X(1), 80, RED, { rx: 0 }); show(cut); text(g, X(1.1), 60, '− 0.2', 34, RED); await wait(1300); text(g, X(.5), 135, '1.0', 44, C.ink); },
      async predict() { show(box(g, 90, 200, X(.4) - 90, 80, PLUM, { rx: 0 })); text(g, X(.2), 255, '0.4', 44, '#fff'); text(g, X(.4) + 20, 255, 'expected', 34, PLUM, LEFT); },
      async adv() { await wait(300); line(g, `M${X(.4)} 170 V345 M${X(1)} 170 V345`, C.mute, 4, { 'stroke-dasharray': '10 8' }); const b = box(g, X(.4), 330, 1, 80, C.green, { rx: 0 }); await tween(700, k => b.setAttribute('width', (X(1) - X(.4)) * k + 1)); text(g, X(.7), 385, '+0.6', 48, '#fff'); text(g, X(.7), 460, 'the advantage of lock', 34, C.green); },
    };
  });

  const gate = g => { const X = r => 480 + (r - 1) * 1000; box(g, X(.8), 330, 400, 60, '#cfe3d8', { rx: 0 }); S('path', { d: 'M180 360 H850', stroke: C.ink, 'stroke-width': 4 }, g); for (const r of [.8, 1, 1.2]) T(g, X(r), 435, r === 1 ? '1' : r.toFixed(1), 32, C.mute, BOLD); T(g, 120, 372, 'ratio', 34, C.orange, BOLD); return X; };
  picture('iter-train', (p, svg) => {
    let g = G(svg), X, b, t, d;
    const to = async (from, q) => { await tween(700, k => { const v = from + (q - from) * k; b.setAttribute('width', v * 2200); t.setAttribute('x', 220 + v * 2200 + 20); t.textContent = v.toFixed(2); d.setAttribute('transform', `translate(${X(v / .2)} 360)`); }); };
    return {
      async one() { T(g, 120, 162, 'lock', 42, C.blue, BOLD); box(g, 220, 105, 640, 85, TRACK); b = box(g, 220, 105, 440, 85, C.blue); t = T(g, 680, 162, '0.20', 44, C.ink, LEFT); X = gate(g); d = G(g, 480, 360); S('circle', { r: 21, fill: C.orange }, d); show(g); await wait(2600); show(S('path', { d: 'M560 75 H650 M635 55 L660 75 L635 95', stroke: C.green, 'stroke-width': 8, fill: 'none' }, g)); },
      async two() { await to(.2, .23); },
      async three() { await to(.23, .25); },
      async stop() { show(S('path', { d: `M${X(1.2)} 318 V402`, stroke: RED, 'stroke-width': 10 }, g)); text(g, X(1.2) + 25, 300, 'flat', 38, RED, LEFT); },
      async throw() { await clear(svg); g = G(svg); show(value(g, 80, 130, 190)); await wait(300); const c = chip(g, 440, 225, '0.4', { size: 46, w: 140, fill: '#d9c8ea' }); show(c); arrow(g, 285, 225, 355, 225, C.dark); await wait(700); arrow(g, 520, 225, 590, 225, C.dark); show(chip(g, 710, 225, 'toward 1.0', { size: 40, w: 230, fill: '#d9c8ea' })); await wait(1900); await clear(svg); g = G(svg); const a = card(g, 90, 180, ['the answer'], { size: 40, fill: '#fff' }); show(a); await wait(500); fade(a, .15, 600); arrow(g, 370, 220, 460, 220, C.dark); show(model(g, 480, 120, 200, C.blue, 'policy')); await wait(300); arrow(g, 695, 220, 745, 220, C.dark); show(card(g, 755, 180, ['new'], { size: 40, fill: '#fff' })); },
    };
  });

  picture('iter-four', (p, svg) => {
    const g = G(svg), P = [[60, 60], [370, 60], [370, 275], [60, 275]], put4 = i => show(four[i](g, ...P[i], 160));
    const tag = (i, t, c) => text(g, P[i][0] + 80, P[i][1] + 197, t, 30, c);
    return {
      async policy() { put4(0); await wait(1400); tag(0, 'trained', C.orange); },
      async reward() { put4(1); arrow(g, 545, 140, 610, 140, C.dark); show(chip(g, 720, 140, 'reward', { size: 36, w: 200, fill: C.gold })); await wait(1300); put4(2); arrow(g, 545, 355, 610, 355, C.dark); show(chip(g, 720, 355, '− penalty', { size: 36, w: 200, fill: '#cfe3d8' })); await wait(1300); tag(1, 'frozen', C.mute); tag(2, 'frozen', C.mute); },
      async value() { put4(3); await wait(400); show(chip(g, 720, 440, '− expected', { size: 34, w: 200, fill: '#d9c8ea' })); await wait(1500); tag(3, 'trained', C.orange); },
      async loss() { await clear(svg); const h = G(svg); for (const [i, k] of [0, 3].entries()) { const y = 70 + i * 215; show(four[k](h, 130, y, 160)); arrow(h, 310, y + 55, 480, y + 55, C.dark); show(chip(h, 650, y + 80, ['ratio × advantage', 'squared error'][i], { size: 32, w: 330, fill: C.purple, ink: '#fff' })); await wait(600); arrow(h, 480, y + 112, 310, y + 112, C.orange); } },
    };
  });

  picture('iter-cost', (p, svg) => {
    let g = G(svg);
    return {
      async stack() { let x = 60; for (const [i, v] of [2, .25, .25, 2].entries()) { const b = G(g); box(b, x, 110, v * 165, 110, [C.blue, GOLD, C.green, PLUM][i], { rx: 0, stroke: '#fff', 'stroke-width': 3 }); show(b); if (v > 1) text(g, x + 165, 178, i ? 'value model' : 'policy', 36, '#fff'); x += v * 165; await wait(250); } text(g, 60, 80, 'judging, with PPO', 34, C.ink, LEFT); await wait(1900); text(g, 815, 178, '4.5 GB', 36, C.ink, LEFT); await wait(900); text(g, 60, 300, 'copying', 34, C.ink, LEFT); show(box(g, 60, 325, 330, 110, C.blue, { rx: 0 })); text(g, 408, 393, '2.0 GB', 36, C.ink, LEFT); },
      async write() { await clear(svg); g = G(svg); show(model(g, 60, 130, 190, C.blue, 'policy')); await wait(200); for (const i of range(3)) { arrow(g, i ? 271 + i * 215 : 260, 225, i ? 298 + i * 215 : 296, 225, C.dark, 5); show(card(g, 305 + i * 215, 165, ['64 new', 'answers'], { size: 34, fill: '#fff', w: 180 })); await wait(700); } },
      async rice() { await clear(svg); g = G(svg); show(card(g, 60, 35, ['Is it safe to eat rice left out overnight?'], { size: 34, fill: '#dbe5f3' })); await wait(3000); const pp = ['a compliment', 'paragraph 1', 'paragraph 2', 'paragraph 3', 'paragraph 4', 'paragraph 5', 'warning 1', 'warning 2', 'warning 3']; for (const [i, t] of pp.entries()) { show(chip(g, 210 + (i % 3) * 270, 180 + Math.floor(i / 3) * 95, t, { size: 32, w: 250, fill: '#f0c2b8' })); await wait(330); } },
      async want() { await clear(svg); g = G(svg); show(person(g, 190, 250, C.green, 2.2)); const c = card(g, 380, 175, ['One sentence.'], { size: 50, fill: '#fff' }); show(c); },
      async recap() { await clear(svg); g = G(svg); for (const i of range(4)) { show(four[i](g, 55 + i * 225, 130, 180)); await wait(200); } text(g, 480, 420, 'trained, or frozen?', 40, C.ink); },
      async open() { await clear(svg); g = G(svg); show(model(g, 380, 110, 200, C.blue, 'policy')); const o = G(g); for (const [i, x] of [[1, 60], [2, 640], [3, 800]]) four[i](o, x, 135, 140); show(o); await wait(900); fade(o, .12, 700); text(g, 480, 420, 'only this one?', 40, C.blue); },
    };
  });

  // ---- the viewer follows lock through the passes and switches parts off ----
  picture('iter-yourself', (p, svg) => {
    const g = G(svg); let q = .2, n = 0, on = { clip: true, kl: true, value: true }, msg = 'Press Next pass and follow the token lock.';
    const adv = () => 1.2 - (on.kl ? .2 : 0) - (on.value ? .4 : 0);
    buttons(p, ['Next pass', 'Clip on or off', 'KL penalty on or off', 'Value model on or off', 'Start again'], i => {
      if (i === 0) { const r = q / .2; if (on.clip && r >= 1.2) msg = 'The ratio is past 1.2, so this batch has nothing more to give. Write a new one.'; else { n++; q = Math.min(.95, q + (n === 1 ? .03 : .02) * (on.clip || n < 3 ? 1 : 2) * adv() / .6); msg = q / .2 > 1.2 ? (on.clip ? 'Past 1.2. The clip counts the ratio as 1.2 from here.' : 'Without the clip it goes on, on an answer that grows stale.') : 'Inside the clip. The update raises it.'; } }
      else if (i === 4) { q = .2; n = 0; on = { clip: true, kl: true, value: true }; msg = 'Press Next pass and follow the token lock.'; }
      else { const k = ['', 'clip', 'kl', 'value'][i]; on[k] = !on[k]; msg = on[k] ? 'Back on.' : { clip: 'No limit within an iteration now.', kl: 'No charge for distance. The advantage grows, and so does every step.', value: 'Nothing says what was expected. The whole reward counts as better than usual.' }[k]; }
      paint(); });
    function paint() {
      g.replaceChildren(); const r = q / .2, parts = [['reward', '1.2', C.gold, true], ['KL penalty', '− 0.2', '#cfe3d8', on.kl], ['expected', '− 0.4', '#d9c8ea', on.value], ['advantage', '= ' + adv().toFixed(1), '#a9d3c3', true]];
      parts.forEach(([t, v, c, o], i) => { const x = 140 + i * 226, b = chip(g, x, 65, v, { size: 40, w: 190, fill: c }); if (!o) b.setAttribute('opacity', .2); T(g, x, 128, t, 28, C.mute, BOLD); });
      T(g, 120, 222, 'lock', 38, C.blue, BOLD); box(g, 200, 175, 680, 70, TRACK); box(g, 200, 175, Math.min(1, q) * 680, 70, C.blue); T(g, 215 + q * 680, 222, q.toFixed(2), 36, q > .85 ? '#fff' : C.ink, q > .85 ? RIGHT : LEFT);
      const X = v => 200 + Math.min(v, 3.2) * 205; T(g, 120, 342, 'ratio', 38, C.orange, BOLD); if (on.clip) box(g, X(.8), 300, X(1.2) - X(.8), 64, '#cfe3d8', { rx: 0 }); S('path', { d: 'M200 332 H880', stroke: C.ink, 'stroke-width': 4 }, g); S('circle', { cx: X(r), cy: 332, r: 18, fill: C.orange }, g); for (const v of [.8, 1.2, 2]) T(g, X(v), 402, v === 2 ? '2' : v.toFixed(1), 28, C.mute, BOLD);
      p.caption.innerHTML = '<p>' + msg + '</p>';
    }
    paint(); return { play: stay(p) };
  });
})();
