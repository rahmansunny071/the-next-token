// Pictures for "How much should one step see?". The numbers are from chapter 3, section 4.
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const all = l => Promise.all(l), LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RED = '#b3372a';
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par);
  const rise = (b, base, h, ms) => { const a = +b.getAttribute('height'); return tween(ms || 700, k => { const n = Math.max(0, a + (h - a) * k); b.setAttribute('height', n); b.setAttribute('y', base - n); }); };
  const arrow = (par, x, y, X, Y, c, w) => { const a = Math.atan2(Y - y, X - x), L = Math.hypot(X - x, Y - y), h = Math.min(16, L / 2), q = d => (X - h * Math.cos(a + d)) + ' ' + (Y - h * Math.sin(a + d)); return line(par, 'M' + x + ' ' + y + ' L' + X + ' ' + Y + ' M' + q(0.55) + ' L' + X + ' ' + Y + ' L' + q(-0.55), c, w || 6); };
  const draw = (l, P, ms) => tween(ms, k => l.setAttribute('d', 'M' + P.slice(0, 2 + Math.round((P.length - 2) * k)).map(q => q.map(v => v.toFixed(1))).join(' L')));
  // The schedule: u is the share of the run, w the share spent on warm-up, m the floor as a share of the peak.
  const rate = (u, w, m) => u < w ? u / w : m + 0.5 * (1 - m) * (1 + Math.cos(Math.PI * (u - w) / (1 - w)));

  picture('batch-tokens', (p, svg) => {
    const g = G(svg), R = range(7).map(r => { const h = G(g); range(26).forEach(c => box(h, 170 + c * 27, 95 + r * 44, 23, 36, C.pale, { rx: 5 })); return h; }); T(g, 520, 60, 'a batch: rows of tokens', 30, C.ink, BOLD);
    return {
      async rows() { for (const [r, h] of R.entries()) { [...h.children].forEach((e, c) => e.setAttribute('fill', [C.blue, C.green, C.purple, C.orange][(r * 5 + c * 3) % 7 % 4])); await wait(170); } },
      async count() { T(g, 90, 250, '512', 38, C.ink, BOLD); T(g, 90, 285, 'sequences', 23, C.mute, BOLD); await wait(1500); T(g, 520, 440, '4,096 tokens in each', 30, C.ink, BOLD); await wait(1500); await show(T(g, 520, 505, '2.1 million tokens', 46, C.orange, BOLD)); },
    };
  });

  picture('noisy-batches', (p, svg) => {
    const O = [140, 270], g = G(svg), spread = [-0.9, 0.55, -0.3, 0.95, 0.1, -0.65, 0.35], fan = G(g); arrow(g, O[0], O[1], 800, 270, C.pale, 16); T(g, 700, 225, 'the direction over all the data', 25, C.mute, BOLD); S('circle', { cx: O[0], cy: O[1], r: 17, fill: C.dark }, g); const t = T(g, 480, 500, '', 34, C.ink, BOLD);
    const put1 = async (k, c, txt) => { fan.textContent = ''; t.textContent = txt; t.setAttribute('fill', c); for (const s of spread) { const a = s * k; arrow(fan, O[0], O[1], O[0] + 380 * Math.cos(a), O[1] + 380 * Math.sin(a) * 0.62, c, 5); await wait(110); } };
    return { small: () => put1(1, C.orange, 'one batch after another'), four: () => put1(0.5, C.purple, '4 times larger: half the noise'), hundred: () => put1(0.1, C.green, '100 times larger: a tenth') };
  });

  const RUN = [[1, 100, 100], [2, 50, 100], [4, 25, 100], [8, 20, 160], [16, 18, 288]];
  picture('critical-batch', (p, svg) => {
    const g = G(svg), X = i => 270 + i * 145, base = 400, B = RUN.map((r, i) => { T(g, X(i), 440, r[0] + ' million', 26, C.ink, BOLD); return [box(g, X(i) - 48, base, 45, 0, C.blue), box(g, X(i) + 3, base, 45, 0, C.orange)]; }); line(g, 'M190 ' + base + ' H920', C.mute, 4); T(g, 85, 440, 'the batch', 26, C.mute, BOLD); box(g, 40, 90, 28, 28, C.blue, { rx: 6 }); T(g, 78, 113, 'steps', 26, C.ink, LEFT); box(g, 40, 135, 28, 28, C.orange, { rx: 6 }); T(g, 78, 158, 'compute', 26, C.ink, LEFT); T(g, 40, 50, 'made-up numbers', 23, RED, LEFT);
    const bar = i => all([rise(B[i][0], base, RUN[i][1] * 1.15), rise(B[i][1], base, RUN[i][2] * 1.15)]);
    return { async halves() { for (const i of [0, 1, 2]) { await bar(i); await wait(900); } }, async barely() { await bar(3); await wait(1500); await bar(4); }, async name() { const l = line(g, 'M' + X(2) + ' 455 V480 m-12 -14 l12 -12 l12 12', C.green, 6); await show(l); T(g, X(2), 515, 'the critical batch size', 30, C.green, BOLD); } };
  });

  picture('scale-together', (p, svg) => {
    const g = G(svg); T(g, 60, 100, 'the batch', 32, C.blue, LEFT); T(g, 60, 320, 'the step', 32, C.green, LEFT); const sq = i => box(g, 290 + i * 135, 45, 120, 90, C.blue), a = G(g); sq(0); const step = (n, c) => { a.textContent = ''; const l = G(a); arrow(l, 290, 0, 290 + 130 * n, 0, c, 12); PLAY.film.put(l, 0, 310); }; step(1, C.green); const t = T(g, 480, 480, '', 32, C.ink, BOLD);
    return {
      async both() { for (const i of [1, 2, 3]) { await show(sq(i), 220); } T(g, 860, 100, '× 4', 44, C.blue, BOLD); await wait(1600); for (const n of [2, 3, 4]) { step(n, C.green); await wait(220); } T(a, 880, 325, '× 4', 44, C.green, BOLD); }, async trust() { t.textContent = 'a more reliable gradient, a larger step'; t.setAttribute('fill', C.green); }, async alone() { step(1, RED); t.textContent = '4 times the compute, the same distance'; t.setAttribute('fill', RED); },
    };
  });

  picture('warm-up', (p, svg) => {
    const g = G(svg); line(g, 'M120 60 V420 H880', C.mute, 4); T(g, 78, 240, 'learning rate', 27, C.mute, Object.assign({ transform: 'rotate(-90 78 240)' }, BOLD)); T(g, 500, 470, 'steps', 27, C.mute, BOLD);
    return {
      async rise() { await draw(line(g, '', C.green, 9), range(40).map(i => [120 + i * 14, 420 - i * 8]), 2600); T(g, 700, 90, 'the peak', 32, C.green, LEFT); },
      async first() { await clear(svg); T(svg, 480, 55, 'the first step, without warm-up', 30, C.ink, BOLD); const W = [['gradient 10', 1], ['gradient 0.000001', 1], ['gradient −10', -1]]; for (const [i, [t, s]] of W.entries()) { const y = 160 + i * 110; T(svg, 60, y + 10, t, 30, C.ink, LEFT); S('circle', { cx: 620, cy: y, r: 13, fill: C.dark }, svg); await wait(500); await show(arrow(svg, 620 + s * 18, y, 620 + s * 210, y, RED, 9)); } T(svg, 480, 495, 'all of them move a full learning rate', 30, RED, BOLD); },
      async fragile() { await clear(svg); for (const [i, [t, h, c]] of [['query and key', 60, C.blue], ['value', 130, C.purple], ['embedding table', 250, C.orange], ['final layer', 190, C.green]].entries()) { const x = 150 + i * 220, b = box(svg, x - 50, 380, 100, 0, c); line(svg, 'M' + (x - 85) + ' 380 H' + (x + 85), C.mute, 4); T(svg, x, 425, t, 25, C.ink, BOLD); await rise(b, 380, h, 400); } T(svg, 480, 60, 'gradients of different sizes', 32, C.ink, BOLD); },
      async damage() { await clear(svg); line(svg, 'M120 60 V420 H880', C.mute, 4); T(svg, 78, 240, 'loss', 27, C.mute, Object.assign({ transform: 'rotate(-90 78 240)' }, BOLD)); T(svg, 500, 470, 'steps', 27, C.mute, BOLD); const f = range(60).map(i => [125 + i * 12, 110 + 260 * (1 - Math.exp(-i / 18))]), b = range(26).map(i => [125 + i * 12, i < 14 ? 110 + 260 * (1 - Math.exp(-i / 18)) : 251 - 14 * (i - 13) - (i % 2 ? 40 : 0)]); await all([draw(line(svg, '', C.green, 7), f, 2400), draw(line(svg, '', RED, 7), b, 2400)]); T(svg, 700, 325, 'with warm-up', 28, C.green, BOLD); T(svg, 560, 110, 'without warm-up', 28, RED, BOLD); },
    };
  });

  picture('cosine-fall', (p, svg) => {
    const g = G(svg), X = u => 120 + u * 750, Y = r => 420 - r * 320, w = 0.02; line(g, 'M120 60 V420 H890', C.mute, 4); T(g, 78, 240, 'learning rate', 27, C.mute, Object.assign({ transform: 'rotate(-90 78 240)' }, BOLD)); line(g, 'M' + X(0) + ' ' + Y(0) + ' L' + X(w) + ' ' + Y(1), C.green, 9);
    return { async fall() { await draw(line(g, '', C.green, 9), range(80).map(i => w + (1 - w) * i / 79).map(u => [X(u), Y(rate(u, w, 0.1))]), 3200); T(g, 830, 355, 'a tenth', 27, C.green, BOLD); }, async early() { const d = S('circle', { cx: X(0.12), cy: Y(rate(0.12, w, 0.1)), r: 15, fill: C.orange }, g); T(g, 330, 75, 'large steps: fast progress', 26, C.orange, LEFT); await pulseDot(d); }, async late() { const d = S('circle', { cx: X(0.85), cy: Y(rate(0.85, w, 0.1)), r: 15, fill: C.blue }, g); T(g, 770, 285, 'small steps: settle', 26, C.blue, BOLD); await pulseDot(d); }, async run() { for (const [u, t] of [[0, '0'], [w, ''], [1, '100,000']]) { line(g, 'M' + X(u) + ' 420 v14', C.ink, 5); T(g, X(u), 465, t, 27, C.ink, BOLD); } T(g, 480, 515, 'warm-up: the first 2,000 steps', 28, C.green, BOLD); } };
    function pulseDot(d) { return tween(700, k => d.setAttribute('r', 15 + 10 * Math.sin(Math.PI * k))); }
  });

  picture('steps-from-budget', (p, svg) => {
    const g = G(svg), a = chip(g, 190, 180, 'training tokens', { size: 32, w: 300, fill: C.blue, ink: '#fff' }); T(g, 372, 194, '÷', 50, C.mute, BOLD); chip(g, 550, 180, 'tokens per batch', { size: 32, w: 290, fill: C.purple, ink: '#fff' }); T(g, 725, 194, '=', 50, C.mute, BOLD); const s = hide(chip(g, 840, 180, 'steps', { size: 32, w: 170, fill: C.green, ink: '#fff' }));
    return {
      async budget() { await pulse(a, 500); await wait(1500); await pop(s, 350); }, async small() { T(g, 480, 75, 'GPT-2 small', 32, C.ink, BOLD); T(g, 190, 280, '2.5 billion', 38, C.blue, BOLD); await wait(1600); T(g, 550, 280, '32 × 1,024', 38, C.purple, BOLD); await wait(1600); await show(T(g, 840, 280, '76,000', 38, C.green, BOLD)); },
      async before() { line(g, 'M190 460 H770', C.mute, 4); await draw(line(g, '', C.green, 8), range(60).map(i => [190 + i / 59 * 580, 460 - 110 * rate(i / 59, 0.04, 0.1)]), 1900); line(g, 'M770 350 V475', RED, 6); T(g, 770, 510, 'the last step', 26, RED, BOLD); },
      async recap() { await clear(svg); line(svg, 'M120 420 H870', C.mute, 4); await draw(line(svg, '', C.green, 9), range(80).map(i => [120 + i / 79 * 750, 420 - 300 * rate(i / 79, 0.12, 0.1)]), 2600); T(svg, 200, 480, 'nothing is known yet', 28, C.orange, BOLD); await wait(1500); T(svg, 740, 480, 'settle', 28, C.blue, BOLD); },
      async next() { await clear(svg); chip(svg, 480, 120, 'the budget', { size: 40, w: 330, fill: C.dark, ink: '#fff' }); arrow(svg, 420, 170, 280, 280, C.mute); arrow(svg, 540, 170, 680, 280, C.mute); chip(svg, 260, 330, 'a larger model', { size: 36, w: 340, fill: C.purple, ink: '#fff' }); chip(svg, 700, 330, 'more text', { size: 36, w: 340, fill: C.blue, ink: '#fff' }); T(svg, 480, 345, 'or', 34, C.mute, BOLD); },
    };
  });

  // ---- the viewer sets the batch and the warm-up; the steps and the schedule are computed ----
  picture('plan-a-run', (p, svg) => {
    const g = G(svg), bx = p.frame.appendChild(el('div', 'play', '<label>Batch: <b></b> <input type="range" min="1" max="5" step="1" value="3"></label> <label style="margin-left:22px">Warm-up: <b></b> of the run <input type="range" min="0" max="10" step="1" value="2"></label>')), I = [...bx.querySelectorAll('input')], O = [...bx.querySelectorAll('b')], say = t => { p.caption.innerHTML = '<p>' + t + '</p>'; };
    bx.style.cssText = 'left:3%;right:3%;top:89%;font:17px system-ui,sans-serif'; I.forEach(i => { i.style.cssText = 'vertical-align:middle;width:150px;min-height:28px'; i.oninput = () => draw1(i === I[1]); });
    function draw1(warm) {
      const b = 32 * 2 ** +I[0].value, w = I[1].value / 100, steps = 2.5e9 / (b * 1024), peak = b / 256, X = u => 130 + u * 730, Y = r => 420 - Math.min(r, 4) * 80; O[0].textContent = b + ' sequences'; O[1].textContent = I[1].value + '%'; g.textContent = '';
      line(g, 'M130 80 V420 H880', C.mute, 4); T(g, 88, 250, 'learning rate', 26, C.mute, Object.assign({ transform: 'rotate(-90 88 250)' }, BOLD)); line(g, 'M' + range(121).map(i => i / 120).map(u => X(u) + ' ' + Y(peak * (w || u ? rate(u, w || 1e-9, 0.1) : 1))).join(' L'), w ? C.green : RED, 8);
      const n = Math.round(steps / 100) * 100; T(g, 860, 455, n.toLocaleString('en') + ' steps', 27, C.ink, BOLD).setAttribute('text-anchor', 'end'); T(g, 505, 40, 'GPT-2 small, 2.5 billion tokens', 28, C.mute, BOLD); T(g, 860, 110, 'peak: ' + (peak >= 1 ? peak : '1/' + 1 / peak) + ' × 10⁻⁴', 32, C.green, BOLD).setAttribute('text-anchor', 'end');
      say(!w ? 'Without warm-up the first step is a full step, and training often diverges.' : warm ? 'The exact length of the warm-up is not sensitive. Leaving it out is.' : 'A batch twice as large halves the steps, and the linear scaling rule doubles the peak.');
    }
    draw1(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
