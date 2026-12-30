// Pictures for "What do you check when a run breaks?". The numbers are from chapter 3, section 11, "When a run breaks".
(function () {
  const { C, S, G, T, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RIGHT = Object.assign({}, BOLD, { 'text-anchor': 'end' }), RED = '#b3372a', PALE = '#e9dcc0', all = l => Promise.all(l);
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par), arrow = (par, x, y, w) => line(par, 'M' + x + ' ' + y + ' h' + w + ' m-15 -14 l15 14 l-15 14', C.mute, 6);
  const ORDER = ['the data', 'the loss', 'the first loss', 'the optimiser', 'the architecture'], HUE = [C.green, C.blue, C.purple, C.orange, C.mute];
  // A small chart of the loss, w by h, and curve(f) that draws f(u) (0 at the bottom, 1 at the top) from left to right.
  function chart(par, x, y, w, h, title) {
    const g = G(par, x, y); line(g, 'M0 0 V' + h + ' H' + w, C.mute, 4); T(g, 8, -10, 'loss', 22, C.mute, LEFT); if (title) T(g, w / 2, h + 42, title, 29, C.ink, BOLD);
    g.curve = (f, c, ms, n) => { const l = line(g, '', c, 7), N = n || 80; return tween(ms || 1200, k => l.setAttribute('d', 'M' + range(N + 1).map(i => { const u = k * i / N; return (6 + (w - 12) * u).toFixed(1) + ' ' + (h * (1 - f(u))).toFixed(1); }).join(' L'))); }; return g;
  }
  const good = u => 0.12 + 0.75 * Math.exp(-4 * u), swing = u => u < 0.75 ? 0.55 + (0.1 + 0.45 * u) * Math.sin(u * 48) : 0.6 + 1.4 * (u - 0.75) + 0.4 * Math.sin(u * 48) * (1 - u);
  const mark = (par, x, y, ok) => T(par, x, y, ok ? '✓' : '✕', 46, ok ? C.green : RED, BOLD);

  picture('ways-to-fail', (p, svg) => {
    const g = G(svg), A = range(3).map(i => chart(g, 60 + i * 300, 110, 240, 230, ['diverges', 'oscillates', 'stalls'][i])); let n;
    return {
      async diverges() { await A[0].curve(u => u < 0.5 ? good(u * 1.4) : good(0.7) + 3.2 * (u - 0.5) ** 2, RED, 1500); T(A[0], 120, 312, '"not a number"', 25, RED, BOLD); },
      async oscillates() { await A[1].curve(u => 0.5 + 0.24 * Math.sin(u * 40), RED, 1500, 120); },
      async stalls() { await A[2].curve(u => 0.55 + 0.4 * Math.exp(-9 * u), RED, 1300); const l = line(A[2], 'M6 200 H234', C.green, 4); l.setAttribute('stroke-dasharray', '9 8'); T(A[2], 228, 188, 'good', 24, C.green, RIGHT); },
      async order() { await clear(svg); n = G(svg); await wait(700); for (const [i, t] of ORDER.entries()) { const h = G(n, 480, 75 + i * 82); box(h, -230, -32, 460, 64, HUE[i]); T(h, -205, 11, i + 1 + '  ' + t, 32, '#fff', LEFT); await pop(hide(h), 260); await wait(i > 2 ? 550 : 750); } },
      async reason() { const h = G(n); line(h, 'M755 60 V420 m-16 -18 l16 18 l16 -18', C.mute, 6); T(h, 790, 85, 'cheap', 27, C.green, LEFT); T(h, 790, 117, 'likely', 27, C.green, LEFT); T(h, 790, 380, 'expensive', 27, RED, LEFT); T(h, 790, 412, 'unlikely', 27, RED, LEFT); await show(h); await wait(2500); await pulse(n.children[0], 600); },
    };
  });

  picture('check-the-data', (p, svg) => {
    const g = G(svg);
    return {
      async values() { T(g, 480, 60, 'a few batches', 32, C.mute, BOLD); for (const [i, [a, b]] of [['minimum', '✓'], ['maximum', '∞'], ['mean', '∞']].entries()) { const h = G(g, 480, 140 + i * 85); box(h, -230, -34, 460, 68, '#fffaf0'); T(h, -200, 12, a, 32, C.ink, LEFT); await show(h, 250); await wait(350); T(h, 200, 14, b, 40, i ? RED : C.green, RIGHT); await wait(450); } await wait(600); const h = G(g); chip(h, 250, 440, 'the data', { size: 32, w: 210, fill: RED, ink: '#fff' }); arrow(h, 375, 440, 200); chip(h, 710, 440, 'the model', { size: 32, w: 230, fill: C.purple, ink: '#fff' }); await show(h); },
      async leak() { await clear(svg); const c = chart(svg, 90, 110, 330, 290); const W = ['the', 'cat', 'sat', 'down']; (async () => { await wait(2600); T(svg, 700, 90, 'the target is already in the input', 28, RED, BOLD); for (const [r, t] of ['input', 'target'].entries()) { T(svg, 510, 190 + r * 130, t, 27, C.mute, LEFT); W.slice(0, 3).forEach((w, i) => chip(svg, 650 + i * 105, 180 + r * 130, w, { size: 28, w: 95, fill: r ? C.green : C.blue, ink: '#fff' })); } await wait(500); range(3).forEach(i => line(svg, 'M' + (650 + i * 105) + ' 212 V276 m-10 -12 l10 12 l10 -12', RED, 5)); T(svg, 755, 390, 'it only has to copy', 31, RED, BOLD); })().catch(() => {}); await c.curve(u => 0.9 * Math.exp(-22 * u) + 0.015, RED, 1500); T(c, 165, 345, 'nearly zero at once', 27, RED, BOLD); },
      async read() { await clear(svg); T(svg, 480, 60, 'one batch, back as text', 32, C.mute, BOLD); const W = ['the', 'cat', 'sat', 'down']; for (const [r, t] of ['input', 'target'].entries()) { T(svg, 130, 190 + r * 160, t, 30, C.mute, LEFT); for (const i of range(3)) { await pop(hide(chip(svg, 380 + i * 180, 180 + r * 160, W[i + r], { size: 34, w: 150, fill: r ? C.green : C.blue, ink: '#fff' })), 220); if (r) line(svg, 'M' + (380 + i * 180) + ' 216 V302 m-11 -13 l11 13 l11 -13', C.mute, 5); } } T(svg, 560, 440, 'each target is the next token', 32, C.green, BOLD); },
    };
  });

  picture('check-the-loss', (p, svg) => {
    const g = G(svg), pipe = async (par, y, L, gap) => { const n = L.length, w = 230, d = n > 3 ? 226 : 300; for (const [i, [t, c]] of L.entries()) { const x = 480 + (i - (n - 1) / 2) * d; await pop(hide(chip(par, x, y, t, { size: 27, w: n > 3 ? 180 : w, fill: c, ink: '#fff' })), 220); if (i < n - 1) arrow(par, x + (n > 3 ? 94 : 120), y, n > 3 ? 36 : 56); await wait(gap || 250); } };
    return {
      async twice() { await pipe(g, 95, [['logits', C.blue], ['the loss', C.green]]); mark(g, 840, 112, 1); await wait(900); await pipe(g, 215, [['logits', C.blue], ['softmax', C.purple], ['probabilities', C.gold], ['the loss', RED]], 200); T(g, 819, 285, 'softmax again', 26, RED, BOLD); await wait(900); const c = chart(g, 330, 340, 300, 110); await c.curve(good, C.mute, 1100); T(g, 480, 492, 'it still goes down', 28, C.ink, BOLD); },
      async zero() { await clear(svg); line(svg, 'M170 90 V450 M170 130 H860', C.mute, 4); T(svg, 850, 112, 'probability', 26, C.mute, RIGHT); T(svg, 155, 140, '0', 28, C.mute, RIGHT); T(svg, 190, 80, 'its log', 26, C.mute, LEFT); const l = line(svg, '', C.blue, 8), P = range(81).map(i => { const v = Math.exp(-6.2 * i / 80); return (170 + 640 * v).toFixed(1) + ' ' + (130 - 51 * Math.log(v)).toFixed(1); }); await tween(2300, k => l.setAttribute('d', 'M' + P.slice(0, 2 + Math.round(79 * k)).join(' L'))); T(svg, 215, 460, 'log 0 = −∞', 42, RED, LEFT); await wait(900); const h = G(svg); T(h, 640, 300, 'then every gradient', 30, RED, BOLD); T(h, 640, 342, 'is "not a number"', 30, RED, BOLD); await show(h); },
      async fused() { await clear(svg); const h = G(svg), k = G(svg); T(h, 480, 75, 'in one operation', 30, C.green, BOLD); await pipe(h, 150, [['logits', C.blue], ['the loss', C.green]]); mark(h, 840, 167, 1); await wait(900); await pipe(k, 330, [['logits', C.blue], ['softmax', C.purple], ['log', RED], ['the loss', C.mute]], 150); T(k, 480, 425, 'never a softmax followed by a log', 30, RED, BOLD); },
    };
  });

  picture('the-first-loss', (p, svg) => {
    const g = G(svg), L = [90, 870], y = v => 400 - v * 22, bars = f => { const q = G(g); range(16).forEach(i => { const v = f(i); box(q, 95 + i * 24, 400 - v, 18, v, C.blue, { rx: 3 }); }); return q; }; let q;
    const axis = () => { line(g, 'M620 60 V400 H880', C.mute, 4); T(g, 605, 50, 'first loss', 26, C.mute, LEFT); const l = line(g, 'M620 ' + y(10.82) + ' H880', C.green, 5); l.setAttribute('stroke-dasharray', '12 8'); T(g, 875, y(10.82) + 38, '10.82', 34, C.green, RIGHT); };
    return {
      async even() { line(g, 'M85 400 H485', C.mute, 4); T(g, 285, 445, 'one bar per token', 26, C.mute, BOLD); T(g, 285, 60, 'before any learning', 30, C.ink, BOLD); q = bars(() => 70); await show(q); await wait(2300); axis(); this.dot = S('circle', { cx: 740, cy: y(10.82), r: 15, fill: C.green }, g); },
      async higher() { q.remove(); q = bars(i => i === 6 ? 290 : i === 11 ? 110 : 12); T(q, 285, 485, 'confident, and wrong', 29, RED, BOLD); this.dot.setAttribute('fill', RED); await tween(900, k => this.dot.setAttribute('cy', y(10.82 + 3 * k))); await wait(4300); q.remove(); q = bars(() => 70); T(q, 285, 485, 'smaller weights in the last layer', 28, C.green, BOLD); await tween(800, k => this.dot.setAttribute('cy', y(13.82 - 3 * k))); this.dot.setAttribute('fill', C.green); },
      async lower() { this.dot.setAttribute('fill', RED); await tween(900, k => this.dot.setAttribute('cy', y(10.82 - 7.5 * k))); await wait(3200); q.remove(); q = G(g); T(q, 285, 250, 'a checkpoint', 38, RED, BOLD); T(q, 285, 300, 'was loaded?', 38, RED, BOLD); await show(q); },
      async spread() { await clear(svg); const M = [['healthy', C.green, [1, 1.3, 1.1, 1.4], 1], ['dying out', RED, [1, 0.3, 0.05, 0.001], 0], ['exploding', RED, [1, 3, 12, 150], 0]]; T(svg, 480, 45, 'the spread of the activations, layer after layer', 29, C.mute, BOLD); for (const [r, [t, c, V, ok]] of M.entries()) { const h = G(svg, 0, 145 + r * 145); T(h, 90, 10, t, 30, c, LEFT); V.forEach((v, i) => S('ellipse', { cx: 380 + i * 135, cy: 0, rx: Math.max(3, Math.min(62, 26 * v ** 0.45)), ry: Math.max(3, Math.min(62, 26 * v ** 0.45)), fill: c, 'fill-opacity': 0.75 }, h)); mark(h, 900, 16, ok); await show(h); await wait(r ? 500 : 2600); } },
    };
  });

  picture('read-the-curve', (p, svg) => {
    const g = G(svg), P = [[70, 70], [540, 70], [70, 320], [540, 320]], cell = (i, t, u, c) => { const a = chart(g, P[i][0], P[i][1], 170, 130); [t, u].forEach((s, k) => T(g, P[i][0] + 190, P[i][1] + 50 + k * 42, s, 25, k ? C.green : c, LEFT)); return a; };
    return {
      async high() { const a = chart(g, 70, 70, 170, 130); await a.curve(swing, RED, 1700, 160); T(g, 260, 120, 'rate too high', 27, RED, LEFT); await wait(1700); T(g, 260, 162, 'divide by 3 to 10', 27, C.green, LEFT); },
      async low() { const a = chart(g, 540, 70, 170, 130); await a.curve(u => 0.9 - 0.4 * u, RED, 1500); T(g, 730, 120, 'rate too low', 27, RED, LEFT); await wait(1500); T(g, 730, 162, 'times 3 to 10', 27, C.green, LEFT); },
      async warm() { const a = chart(g, 70, 320, 170, 130); await a.curve(u => u < 0.35 ? good(u * 1.5) : good(0.525) + 1.9 * (u - 0.35) ** 2, RED, 1500); T(g, 260, 370, 'no warm-up', 27, RED, LEFT); await wait(1500); T(g, 260, 412, 'add it', 27, C.green, LEFT); },
      async jitter() { const a = chart(g, 540, 320, 170, 130); await a.curve(u => good(u) + 0.09 * Math.abs(Math.sin(u * 61)) * (Math.sin(u * 23) > 0.2 ? 1.6 : 0.5), RED, 1500, 200); T(g, 730, 370, 'memory', 27, RED, LEFT); T(g, 730, 406, 'too short', 27, RED, LEFT); },
    };
  });

  picture('check-the-layers', (p, svg) => {
    const g = G(svg);
    return {
      async last() { for (const [i, t] of ['a missing normalisation', 'missing residual connections', 'too large for data and compute'].entries()) { await pop(hide(chip(g, 480, 130 + i * 115, t, { size: 34, w: 620, fill: [C.blue, C.purple, C.mute][i], ink: '#fff' })), 280); await wait(i ? 1300 : 1000); } },
      async late() { await clear(svg); const c = chart(svg, 70, 120, 330, 270); c.curve(good, C.blue, 1600).catch(() => {}); T(svg, 235, 445, 'the loss falls', 29, C.blue, BOLD); T(svg, 700, 50, 'the layers', 28, C.mute, BOLD); const B = range(6).map(i => { const h = G(svg, 700, 410 - i * 65); box(h, -180, -26, 360, 52, PALE); return h; }); await wait(2500); for (const i of [5, 4]) { B[i].firstChild.setAttribute('fill', C.green); T(B[i], 0, 9, 'learning', 26, '#fff', BOLD); } await wait(1800); for (const i of [0, 1, 2, 3]) T(B[i], 0, 9, 'near the random start', 26, RED, BOLD); },
      async ratio() { await clear(svg); T(svg, 480, 80, 'size of the update', 34, C.orange, BOLD); line(svg, 'M290 105 H670', C.ink, 5); T(svg, 480, 150, 'size of the weights', 34, C.purple, BOLD); await wait(2600); const g2 = G(svg), Z = [['not learning', RED, 90, 250], ['healthy', C.green, 345, 270], ['overwriting', RED, 620, 250]]; Z.forEach(([t, c, x, w]) => { box(g2, x, 290, w, 56, c); T(g2, x + w / 2, 329, t, 29, '#fff', BOLD); }); T(g2, 480, 400, 'about 0.001', 32, C.green, BOLD); await show(g2); T(svg, 215, 265, 'a tiny update', 25, C.mute, BOLD); T(svg, 745, 265, 'a huge update', 25, C.mute, BOLD); },
    };
  });

  picture('one-case', (p, svg) => {
    const g = G(svg);
    return {
      async symptom() { const c = chart(g, 90, 110, 480, 290); await c.curve(u => u > 0.8 ? good(0.8) + 18 * (u - 0.8) ** 2 : good(u), C.blue, 2300); T(c, 480, 335, 'step 120', 28, C.mute, RIGHT); const h = G(g); T(h, 590, 160, '"not a number"', 34, RED, LEFT); await show(h); await wait(700); T(g, 590, 270, 'no clipping', 30, C.ink, LEFT); await wait(500); T(g, 590, 315, 'no warm-up', 30, C.ink, LEFT); },
      async checks() { await clear(svg); for (const [i, [a, b, ms]] of [['the data', 'any bad values?', 1500], ['the first loss', '0.69?', 2500], ['the gradient norm', 'does it grow?', 1900], ['the learning rate', 'stable when lower?', 1700], ['the optimiser', 'only then', 0]].entries()) { const h = G(svg, 0, 75 + i * 88); box(h, 100, -34, 400, 68, HUE[i]); T(h, 125, 11, i + 1 + '  ' + a, 31, '#fff', LEFT); T(h, 540, 11, b, 31, C.ink, LEFT); await show(h, 300); await wait(ms); } },
      async cause() { await clear(svg); const X = [[170, 'logit', C.blue, 'large'], [480, 'probability', C.purple, 'exactly 1'], [790, 'the loss', RED, 'log (1 − 1)']]; for (const [i, [x, t, c, v]] of X.entries()) { await pop(hide(chip(svg, x, 130, t, { size: 32, w: 220, fill: c, ink: '#fff' })), 250); if (i < 2) arrow(svg, x + 120, 130, 68); await wait(i ? 1700 : 1900); T(svg, x, 225, v, 36, c, BOLD); await wait(i ? 900 : 700); } T(svg, 480, 350, 'log 0 = −∞', 62, RED, BOLD); T(svg, 480, 425, 'and it spreads backward', 30, C.ink, BOLD); },
      async fix() { await clear(svg); chip(svg, 250, 210, 'logit', { size: 38, w: 240, fill: C.blue, ink: '#fff' }); chip(svg, 710, 210, 'the loss', { size: 38, w: 260, fill: C.green, ink: '#fff' }); await wait(200); const a = arrow(svg, 385, 210, 180); await show(a); T(svg, 480, 340, 'no probability in between', 34, C.green, BOLD); },
      async recap() { await clear(svg); const h = G(svg, 480, 120); box(h, -260, -42, 520, 84, C.green); T(h, 0, 13, '1  the data', 40, '#fff', BOLD); await show(h); T(svg, 480, 260, 'cheap to check', 38, C.ink, BOLD); await wait(1200); T(svg, 480, 340, 'most failures are there', 38, C.green, BOLD); },
      async next() { await clear(svg); await pop(hide(chip(svg, 480, 130, 'a pretrained model', { size: 36, w: 440, fill: C.purple, ink: '#fff' })), 280); T(svg, 480, 225, 'continues text', 34, C.mute, BOLD); await wait(1900); line(svg, 'M480 255 V330 m-16 -17 l16 17 l16 -17', C.mute, 7); T(svg, 480, 405, 'does what it is asked?', 44, C.orange, BOLD); },
    };
  });

  // ---- the viewer raises the logit; the right answer is no, so the loss is the log of 1 minus the probability ----
  picture('break-the-loss', (p, svg) => {
    const g = G(svg), f = Math.fround, bx = p.frame.appendChild(el('div', 'play', '<label>Logit <input type="range" min="0" max="30" step="1" value="6"></label>')), I = bx.querySelector('input');
    bx.style.cssText = 'left:3%;right:3%;top:88%;font:18px system-ui,sans-serif'; I.style.cssText = 'vertical-align:middle;width:380px;max-width:60%;min-height:32px'; I.oninput = () => paint();
    const through = x => { const q = f(1 / f(1 + f(Math.exp(-x)))); return [q, -f(Math.log(f(1 - q)))]; }, direct = x => f(x + Math.log1p(Math.exp(-x)));
    function paint() {
      const x = +I.value, [q, a] = through(x), b = direct(x), dead = !isFinite(a); g.textContent = ''; T(g, 480, 48, 'a yes-or-no task: the right answer is no', 29, C.mute, BOLD);
      [['through the probability', a, dead ? RED : C.blue, 90], ['from the logit directly', b, C.green, 500]].forEach(([t, v, c, X], i) => { box(g, X, 80, 370, 320, '#fffaf0'); T(g, X + 185, 125, t, 28, c, BOLD); T(g, X + 185, 180, i ? 'logit ' + x : 'probability of yes', 25, C.mute, BOLD); if (!i) T(g, X + 185, 220, q === 1 ? 'exactly 1' : q > 0.999999 ? q.toFixed(8) : q.toFixed(6), 34, dead ? RED : C.ink, BOLD); T(g, X + 185, 290, 'loss', 26, C.mute, BOLD); T(g, X + 185, 350, isFinite(v) ? v.toFixed(2) : 'log 0: infinite', isFinite(v) ? 54 : 42, c, BOLD); });
      p.caption.innerHTML = '<p>' + (dead ? 'In fp32 the probability has rounded to exactly 1. The loss takes the log of zero, and the run is broken. The loss from the logit is large and finite.' : a.toFixed(2) === b.toFixed(2) ? 'Both ways give the same loss. Raise the logit until one of them breaks.' : 'The probability is so close to 1 that rounding already bends the loss. Raise the logit a little more.') + '</p>';
    }
    paint(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
