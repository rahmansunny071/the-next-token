// Pictures for "Using a batch again: the ratio and the clip". All probabilities, ratios and the clip range 0.8 to 1.2 are from chapter 5, section 3.4. The size of a step in the last topic is drawn.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, reward, text } = PLAY.film.post;
  const GREY = '#8d97ab', TRACK = '#e9dcc0', GOLD = '#a87a16';
  // a probability as a standing bar
  const bar = (g, x, y, v, t, fill, k = 420) => { const b = G(g); box(b, x - 55, y - v * k, 110, v * k, fill); T(b, x, y - v * k - 16, v.toFixed(2), 34, fill, BOLD); T(b, x, y + 40, t, 30, C.mute, BOLD); show(b); return b; };

  picture('clip-reuse', (p, svg) => {
    let g = G(svg); const dots = (par, x, y, fill) => range(64).map(i => box(par, x + (i % 8) * 27, y + Math.floor(i / 8) * 27, 21, 21, fill, { rx: 4 }));
    return {
      async plain() { const D = G(g); dots(D, 70, 100, C.blue); show(D); text(g, 175, 365, '64 answers', 34, C.mute); await wait(900); arrow(g, 310, 205, 410, 205, C.dark); show(chip(g, 520, 205, 'one step', { size: 38, w: 200, fill: C.orange, ink: '#fff' })); await wait(1200); fade(D, .15, 500); text(g, 775, 218, 'thrown away', 40, RED); },
      async like() { await clear(svg); g = G(svg); const D = G(g); svg.D = D; dots(D, 70, 100, C.blue); show(D); T(g, 175, 365, '64 answers', 34, C.mute, BOLD); arrow(g, 310, 205, 390, 205, C.dark); for (const i of range(4)) { show(chip(g, 470 + i * 130, 205, 'step ' + (i + 1), { size: 30, w: 118, fill: C.orange, ink: '#fff' })); await wait(300); } },
      async stale() { await wait(300); fade(svg.D, .45, 400); show(model(g, 480, 290, 130, GREY, 'old', 32)); text(g, 545, 465, 'wrote them', 28, C.mute); await wait(500); arrow(g, 630, 355, 710, 355, C.dark); show(model(g, 730, 290, 130, C.blue, 'current', 26)); text(g, 795, 465, 'learns', 28, C.mute); },
    };
  });

  picture('clip-count', (p, svg) => {
    let g = G(svg);
    return {
      async under() { text(g, 60, 60, 'mutex', 44, C.ink, LEFT); bar(g, 160, 360, .2, 'old', GREY); await wait(1900); bar(g, 330, 360, .4, 'current', C.blue); },
      async twice() { for (const i of range(3)) { show(chip(g, 560, 130 + i * 100, 'mutex', { size: 34, w: 160, fill: GREY, ink: '#fff' })); } await wait(500); for (const i of range(3)) { const c = chip(g, 560, 130 + i * 100, 'mutex', { size: 34, w: 160, fill: C.blue, ink: '#fff' }); show(c); fly(c, 750, 130 + i * 100, 500); await wait(200); } text(g, 655, 440, 'counted twice', 40, C.blue); },
      async ask() { await clear(svg); g = G(svg); text(g, 60, 60, 'mutex', 44, C.ink, LEFT); bar(g, 160, 360, .5, 'old', GREY); await wait(900); bar(g, 330, 360, .25, 'current', C.blue); },
      async half() { for (const i of range(3)) { show(box(g, 560, 100 + i * 100, 200, 64, GREY, { opacity: .3 })); show(box(g, 560, 100 + i * 100, 100, 64, C.blue)); } text(g, 660, 440, 'counted at half', 40, C.blue); },
      async name() { await clear(svg); g = G(svg); text(g, 480, 90, 'the probability ratio', 46, C.orange); for (const [i, [a, b, r]] of [['0.40', '0.20', '2'], ['0.25', '0.50', '0.5']].entries()) { const x = 250 + i * 460, q = G(g); T(q, x - 60, 220, a, 52, C.blue, BOLD); S('path', { d: `M${x - 130} 245 H${x + 10}`, stroke: C.ink, 'stroke-width': 6 }, q); T(q, x - 60, 310, b, 52, GREY, BOLD); T(q, x + 40, 262, '=', 48, C.ink, LEFT); T(q, x + 90, 262, r, 56, C.orange, LEFT); await show(q); await wait(300); } text(g, 480, 420, 'current ÷ old', 38, C.mute); },
    };
  });

  picture('clip-says', (p, svg) => {
    let g = G(svg); const two = (y, r, a) => { show(chip(g, 270, y, r, { size: 50, w: 190, fill: C.orange, ink: '#fff' })); show(chip(g, 600, y, a, { size: 50, w: 190, fill: C.gold })); };
    return {
      async good() { two(150, 'ratio', '7'); g.lastChild.remove(); show(chip(g, 600, 150, 'advantage', { size: 34, w: 220, fill: C.gold })); await wait(400); text(g, 270, 260, 'how to count it', 34, C.orange); await wait(1800); text(g, 600, 260, 'good or bad', 34, GOLD); },
      async both() { await wait(400); text(g, 435, 168, '×', 60, C.ink); await wait(1200); for (const [x, t] of [[270, '2'], [600, '1.7']]) { text(g, x, 370, t, 60, C.ink); await wait(700); } text(g, 435, 370, '×', 50, C.ink); text(g, 790, 370, '= 3.4', 60, C.green); },
      async steps() { await clear(svg); g = G(svg); svg.g = g; T(g, 60, 60, 'the ratio of mutex', 38, C.orange, LEFT); S('path', { d: 'M100 400 H880', stroke: C.ink, 'stroke-width': 4 }, g); show(g); bar(g, 230, 400, 1, 'step 1', GREY, 250).querySelector('text').textContent = '1'; },
      async away() { await wait(300); bar(g, 480, 400, 1.1, 'step 2', C.orange, 250).querySelector('text').textContent = '1.1'; await wait(1500); bar(g, 730, 400, 1.15, 'step 3', C.orange, 250); },
    };
  });

  // the ratio along the bottom, what the token contributes upwards; good token (up) or bad token (down)
  const PX = r => 130 + r * 420, PY = v => 400 - v * 190;
  const plot = (g, fill = C.ink) => { S('path', { d: 'M130 400 H900 M130 400 V80', stroke: C.ink, 'stroke-width': 5 }, g); box(g, PX(.8), 80, PX(1.2) - PX(.8), 320, '#cfe3d8', { rx: 0, opacity: .7 }); for (const r of [.8, 1, 1.2]) T(g, PX(r), 440, r.toFixed(1).replace('1.0', '1'), 30, C.mute, BOLD); T(g, 800, 440, 'the ratio', 30, C.orange, BOLD); };
  picture('clip-clip', (p, svg) => {
    let g = G(svg);
    return {
      async run() { const D = range(30).map(i => chip(g, 135 + (i % 6) * 138, 90 + Math.floor(i / 6) * 72, 'token', { size: 28, w: 126, fill: i ? C.orange : GREY, ink: '#fff' })); D.forEach(d => d.setAttribute('opacity', 0)); show(D[0]); await wait(2600); for (const d of D.slice(1)) { show(d, 150); await wait(45); } text(g, 480, 470, '30 times', 42, RED); },
      async hold() { await clear(svg); g = G(svg); S('path', { d: 'M100 250 H880', stroke: C.ink, 'stroke-width': 6 }, g); const X = r => 100 + r * 390; box(g, X(.8), 200, X(1.2) - X(.8), 100, '#a9d3c3', { opacity: .8 }); for (const [r, t] of [[0, '0'], [.8, '0.8'], [1, '1'], [1.2, '1.2'], [2, '2']]) T(g, X(r), 345, t, 32, C.mute, BOLD); T(g, 490, 90, 'the ratio', 38, C.orange, BOLD); const d = G(g, X(1), 250); S('circle', { r: 24, fill: C.orange }, d); show(g); await wait(1300); await fly(d, X(1.2), 250, 700); S('path', { d: `M${X(1.2)} 180 V320`, stroke: RED, 'stroke-width': 9 }, g); await wait(700); await fly(d, X(.8), 250, 900); S('path', { d: `M${X(.8)} 180 V320`, stroke: RED, 'stroke-width': 9 }, g); },
      async flat() { await clear(svg); g = G(svg); plot(g); T(g, 150, 65, 'what a good token contributes', 34, C.green, LEFT); show(g); await wait(500); const d = G(g, PX(1), PY(1)); line(g, `M${PX(.3)} ${PY(.3)} L${PX(1.2)} ${PY(1.2)} H${PX(1.75)}`, C.green, 9); S('circle', { r: 18, fill: C.orange }, d); show(d); g.appendChild(d); svg.d = d; await wait(600); await fly(d, PX(1.2), PY(1.2), 1100); await fly(d, PX(1.6), PY(1.2), 900); text(g, PX(1.5), PY(1.2) - 30, 'flat', 38, C.green); },
      async back() { const d = svg.d; await fly(d, PX(1), PY(1), 500); await wait(300); await fly(d, PX(.45), PY(.45), 1300); await wait(200); await tween(700, k => { d.setAttribute('transform', `translate(${PX(.45 + .3 * k)} ${PY(.45 + .3 * k)})`); }); text(g, PX(.35), PY(.75), 'pulled back', 34, C.orange); },
      async recap() { await clear(svg); g = G(svg); plot(g); line(g, `M${PX(.3)} ${PY(.3)} L${PX(1.2)} ${PY(1.2)} H${PX(1.75)}`, C.green, 9); show(g); },
      async open() { await clear(svg); g = G(svg); show(chip(g, 260, 160, 'ratio', { size: 44, w: 220, fill: C.orange, ink: '#fff' })); text(g, 435, 178, '×', 60, C.ink); show(chip(g, 640, 160, 'reward − ?', { size: 44, w: 300, fill: C.gold })); await wait(1300); text(g, 300, 340, 'an easy prompt', 38, C.green); await wait(500); text(g, 670, 340, 'a hard prompt', 38, RED); },
    };
  });

  // ---- the viewer takes gradient steps on one batch ----
  picture('clip-yourself', (p, svg) => {
    const g = G(svg); let q = .2, n = 0, on = true, msg = 'The token mutex is good. Take gradient steps on the same batch.';
    buttons(p, ['One more step', 'Clip on or off', 'Write a new batch'], i => {
      if (i === 0) { const r = q / svg.old; if (on && r >= 1.2 - 1e-9) msg = 'Nothing moves. The ratio is at the edge, so this batch has no more to teach. Write a new one.'; else { n++; q = Math.min(.96, q + .02); const s = q / svg.old; msg = on ? (s >= 1.2 - 1e-9 ? 'The ratio has reached 1.2. The objective is flat from here.' : 'The current policy likes mutex a little more, and the ratio has moved from 1.') : s > 1.5 ? 'Without the clip the policy runs far from the one that wrote this batch, on stale answers.' : 'Without the clip nothing will stop it.'; } }
      else if (i === 1) { on = !on; msg = on ? 'The clip holds the ratio between 0.8 and 1.2.' : 'No clip now. Take some steps.'; }
      else { svg.old = q; n = 0; msg = 'A new batch. The old policy is now the current one, and the ratio is 1 again.'; }
      paint(); });
    svg.old = .2;
    function paint() {
      g.replaceChildren(); const r = q / svg.old, X = v => 80 + Math.min(v, 2.6) * 310;
      T(g, 80, 55, 'mutex: old ' + svg.old.toFixed(2) + ', current ' + q.toFixed(2), 36, C.ink, LEFT); T(g, 890, 55, 'steps: ' + n, 36, C.mute, RIGHT);
      box(g, 80, 130, 806, 70, TRACK); if (on) box(g, X(.8), 115, X(1.2) - X(.8), 100, '#a9d3c3', { opacity: .9 }); box(g, 80, 145, X(r) - 80, 40, C.orange);
      for (const v of [0, .8, 1, 1.2, 2]) T(g, X(v), 255, v === 0 ? '0' : v === 1 ? '1' : v === 2 ? '2' : v.toFixed(1), 28, C.mute, BOLD);
      T(g, 480, 365, 'ratio ' + r.toFixed(2), 60, C.orange, BOLD); T(g, 480, 425, on ? 'the clip is on' : 'the clip is off', 32, on ? C.green : RED, BOLD); p.caption.innerHTML = '<p>' + msg + '</p>';
    }
    paint(); return { play: stay(p) };
  });
})();
