// Pictures for "What makes the scores good". The numbers are from chapter 3, section 1.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, machine, tween, loop, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range, softmax } = PLAY.film.attention;
  const all = l => Promise.all(l), LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RIGHT = Object.assign({}, BOLD, { 'text-anchor': 'end' });
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const arrow = (par, x, y, len, c, w) => line(par, 'M' + x + ' ' + y + ' v' + len + ' m-14 ' + (len > 0 ? -15 : 15) + ' l14 ' + (len > 0 ? 15 : -15) + ' l14 ' + (len > 0 ? -15 : 15), c, w || 9);
  const WORDS = ['The', 'cat', 'sat', 'on', 'the', 'mat'], ln = Math.log;

  picture('own-supervision', (p, svg) => {
    const g = G(svg), m = machine(g, 230, 260, 1.15), R = range(9).map(i => S('rect', { x: 480, y: 92 + i * 40, width: 0, height: 27, rx: 6, fill: [C.blue, C.orange, C.green, C.purple][i % 4], opacity: 0.85 }, g)); T(g, 620, 62, 'a score for each token', 24, C.mute, BOLD); let live = true, last = 0;
    m.work(true); loop(g, t => { if (!live || t - last < 260) return; last = t; R.forEach((r, i) => r.setAttribute('width', 30 + 290 * Math.abs(Math.sin(t / 97 * (i + 1.3) + i * i)))); });
    let W, y = 250;
    return {
      async noise() { T(g, 620, 500, 'noise', 36, C.orange, BOLD); await wait(300); },
      async text() { live = false; await clear(svg); W = WORDS.map((w, i) => chip(svg, 130 + i * 140, y, w, { size: 32, w: 122, stroke: C.pale })); W.forEach(hide); for (const w of W) await pop(w, 170); },
      async answer() { for (const i of range(5)) { const a = line(svg, 'M' + (130 + i * 140) + ' ' + (y - 38) + ' q70 -70 140 0 m-3 -19 l3 19 l-19 -3', C.green, 5); W[i + 1].rect.setAttribute('fill', '#d5ebe3'); await fade(hide(a), 1, 260); } T(svg, 480, 370, 'the next token is the right answer', 28, C.green, BOLD); },
      async learns() { await clear(svg); const L = [['spelling', 250, 130, C.blue], ['grammar', 700, 130, C.orange], ['facts', 200, 270, C.green], ['arithmetic', 750, 270, C.purple], ['how arguments are built', 480, 410, C.dark]], c = chip(svg, 480, 265, 'what comes next?', { size: 30, stroke: C.gold }); await pop(c, 300); for (const [t, x, yy, f] of L) { await pop(hide(chip(svg, x, yy, t, { size: 30, fill: f, ink: '#fff' })), 330); await wait(180); } },
    };
  });

  picture('loss-average', (p, svg) => {
    const P = [0.5, 0.1, 0.9], X = i => 220 + i * 210, Y = 235, U = 150, bars = [], L = []; line(svg, 'M110 ' + Y + ' H750', C.mute, 3); T(svg, 430, 42, 'probability given to the right token', 24, C.mute, BOLD);
    return {
      async given() { for (const [i, v] of P.entries()) { const r = S('rect', { x: X(i) - 45, width: 90, y: Y, height: 0, rx: 7, fill: C.blue }, svg); await tween(420, k => { r.setAttribute('height', v * U * k); r.setAttribute('y', Y - v * U * k); }); T(svg, X(i), Y - v * U - 12, String(v), 30, C.blue, BOLD); await wait(350); } },
      async losses() { line(svg, 'M110 465 H750', C.mute, 3); T(svg, 98, 500, 'loss', 24, C.mute, RIGHT); for (const [i, v] of P.entries()) { const h = -ln(v) * 62, r = S('rect', { x: X(i) - 45, width: 90, y: 465, height: 0, rx: 7, fill: C.orange }, svg); bars.push(r); await tween(420, k => { r.setAttribute('height', h * k); r.setAttribute('y', 465 - h * k); }); L.push(T(svg, X(i), 500, (-ln(v)).toFixed(2), 30, C.orange, BOLD)); await wait(200); } },
      async average() { const h = 465 - 1.03 * 62, l = line(svg, 'M110 ' + h + ' H790', C.ink, 4); l.setAttribute('stroke-dasharray', '10 8'); await fade(hide(l), 1, 400); T(svg, 805, h + 2, '1.03', 40, C.ink, LEFT); T(svg, 805, h + 34, 'the average', 23, C.mute, LEFT); },
      async dominates() { await all([fade(bars[0], 0.4, 300), fade(bars[2], 0.4, 300)]); for (const k of range(2)) { await fade(bars[1], 0.5, 220); await fade(bars[1], 1, 220); } },
    };
  });

  picture('knows-nothing', (p, svg) => {
    const N = 64, r = range(N).map(i => S('rect', { x: 96 + i * 12, width: 9, y: 300, height: 0, rx: 3, fill: C.blue }, svg)); line(svg, 'M86 300 H874', C.mute, 3); const c = T(svg, 480, 345, '50,257 tokens', 28, C.mute, BOLD);
    const H = range(N).map(i => 30 + 170 * Math.abs(Math.sin(i * i * 1.7 + i)));
    tween(500, k => r.forEach((e, i) => { e.setAttribute('height', H[i] * k); e.setAttribute('y', 300 - H[i] * k); })).catch(() => {});
    return {
      async even() { await tween(900, k => r.forEach((e, i) => { const h = H[i] + (60 - H[i]) * k; e.setAttribute('height', h); e.setAttribute('y', 300 - h); })); c.textContent = '50,257 tokens, all equally likely'; },
      async first() { T(svg, 480, 125, 'the first loss: 10.82', 54, C.orange, BOLD); },
      async check() { await clear(svg); S('rect', { x: 150, y: 90, width: 660, height: 330, rx: 18, fill: C.dark }, svg); T(svg, 190, 145, 'step', 24, '#aeb8cd', LEFT); T(svg, 420, 145, 'loss', 24, '#aeb8cd', LEFT); T(svg, 190, 215, '0', 38, '#fff', LEFT); const n = T(svg, 420, 215, '10.82', 46, C.gold, LEFT); T(svg, 600, 215, 'as expected', 28, '#7fd3bd', LEFT); T(svg, 480, 340, 'learning can start', 30, '#fff', BOLD); await wait(500); T(svg, 480, 480, 'the first number to check', 30, C.ink, BOLD); await fade(n, 0.4, 250); await fade(n, 1, 250); },
    };
  });

  const avg = q => -0.7 * ln(q) - 0.3 * ln(1 - q);
  picture('honest', (p, svg) => {
    const g = G(svg), X = q => 130 + q * 700, Y = v => 460 - (v - 0.5) * 520;
    const dot = async (q, c, t, dy, dx) => { const d = G(svg, X(q), 100); S('circle', { r: 14, fill: c }, d); T(d, dx || 0, dy, t, 34, c, BOLD); await fly(d, X(q), Y(avg(q)), 500); return d; };
    return {
      async facts() { for (const [x, w, c, t] of [[130, 490, C.green, '"yes" 70%'], [620, 210, C.orange, '"no" 30%']]) { const r = S('rect', { x, y: 200, width: 0, height: 110, fill: c }, g); await tween(450, k => r.setAttribute('width', w * k)); T(g, x + w / 2, 268, t, 32, '#fff', BOLD); } T(g, 480, 370, 'what really comes next', 26, C.mute, BOLD); },
      async exaggerate() {
        await clear(svg); line(svg, 'M130 70 V460 H840', C.mute, 3); T(svg, 480, 520, 'the probability the model says for "yes"', 24, C.mute, BOLD); [0.1, 0.3, 0.5, 0.7, 0.9].forEach(q => T(svg, X(q), 490, String(q), 22, C.mute, BOLD)); T(svg, 118, 90, 'loss', 24, C.mute, RIGHT);
        const pts = range(161).map(i => 0.16 + i * 0.005); line(svg, 'M' + pts.map(q => X(q).toFixed(1) + ' ' + Y(avg(q)).toFixed(1)).join(' L'), C.blue, 6); await dot(0.9, C.orange, '0.76', 32, 58);
      },
      hedge: () => dot(0.5, C.purple, '0.69', 38, -46), async honest() { const d = await dot(0.7, C.green, '0.61', -28); await pulse(d, 500); },
      async language() { const l = T(svg, X(0.7), Y(0.61) + 52, 'the lowest', 28, C.green, BOLD); await fade(hide(l), 1, 400); },
    };
  });

  picture('pushes', (p, svg) => {
    const z = [2, 1, 0], pr = softmax(z), X = i => 250 + i * 240, Y = 400, H = 250, col = [C.green, C.blue, C.purple]; line(svg, 'M130 ' + Y + ' H850', C.mute, 3); let bars, n, sc, ar = [];
    return {
      async scores() { sc = z.map((v, i) => T(svg, X(i), 455, 'score ' + v, 30, C.ink, BOLD)); T(svg, X(0), 505, 'the right token', 25, C.green, BOLD); },
      async probs() { bars = pr.map((v, i) => S('rect', { x: X(i) - 55, width: 110, y: Y, height: 0, rx: 8, fill: col[i] }, svg)); await tween(700, k => bars.forEach((b, i) => { b.setAttribute('height', H * pr[i] * k); b.setAttribute('y', Y - H * pr[i] * k); })); n = pr.map((v, i) => T(svg, X(i), Y - H * v - 14, v.toFixed(3), 32, C.ink, BOLD)); },
      async up() { const top = Y - H, r = S('rect', { x: X(0) - 55, width: 110, y: top, height: H * (1 - pr[0]), rx: 8, fill: 'none', stroke: C.green, 'stroke-width': 3, 'stroke-dasharray': '8 7' }, svg); n[0].setAttribute('y', Y - H * pr[0] + 40); n[0].setAttribute('fill', '#fff'); await fade(hide(r), 1, 300); const a = arrow(svg, X(0), Y - H * pr[0] - 6, -66, C.green, 10); ar.push(a); await fade(hide(a), 1, 300); T(svg, X(0), top - 18, 'up 0.335', 32, C.green, BOLD); },
      async down() { for (const i of [1, 2]) { const y = Y - H * pr[i] - 150, a = arrow(svg, X(i), y, 40 + 200 * pr[i], C.orange, 5 + 20 * pr[i]); await fade(hide(a), 1, 300); T(svg, X(i), y - 16, 'down ' + pr[i].toFixed(3), 30, C.orange, BOLD); await wait(500); } },
      async smaller() { await clear(svg); T(svg, 480, 45, 'probability of the right token', 24, C.mute, BOLD); line(svg, 'M130 ' + Y + ' H850', C.mute, 3); for (const [x, q, t, l] of [[300, 0.665, 'up 0.335', 70], [660, 0.99, 'up 0.01', 0]]) { S('rect', { x: x - 55, width: 110, y: Y - H * q, height: H * q, rx: 8, fill: C.green }, svg); T(svg, x, 445, String(q), 32, C.ink, BOLD); if (l) arrow(svg, x + 100, Y - H * q + 20, -l, C.green, 10); else arrow(svg, x + 100, Y - H * q + 20, -16, C.green, 4); T(svg, x, 100, t, 32, C.green, BOLD); await wait(350); } },
    };
  });

  picture('overflow', (p, svg) => {
    let g = G(svg);
    return {
      async big() { for (const [i, v] of [100, 99, 98].entries()) await pop(hide(chip(g, 200, 130 + i * 130, 'score ' + v, { size: 34, w: 210, stroke: C.pale })), 250); },
      async infinity() { const m = chip(g, 500, 260, 'softmax', { size: 32, w: 180, fill: C.dark, ink: '#fff' }); await pop(hide(m), 250); [0, 1, 2].forEach(i => line(g, 'M315 ' + (130 + i * 130) + ' L400 260', C.mute, 4)); line(g, 'M595 260 H660', C.mute, 5); const t = T(g, 770, 300, '∞', 130, C.orange, BOLD); await fade(hide(t), 1, 300); T(g, 770, 375, 'too big to store', 28, C.orange, BOLD); },
      async peaks() {
        await clear(svg); g = G(svg); S('path', { d: 'M60 420 L300 190 L450 335 L660 95 L900 420 Z', fill: '#b9c4b1' }, g); S('path', { d: 'M60 420 H900 V540 H60 Z', fill: C.pale }, g); T(g, 480, 520, 'the centre of the Earth is far below', 24, C.mute, BOLD);
        line(g, 'M300 190 V490', C.orange, 5); line(g, 'M660 95 V490', C.orange, 5); await wait(2600); const l = G(g); const d = line(l, 'M300 190 H660', C.blue, 4); d.setAttribute('stroke-dasharray', '10 8'); line(l, 'M690 95 V190 m-12 -14 l12 14 l12 -14 M678 109 l12 -14 l12 14', C.blue, 6); T(l, 715, 150, 'the difference', 27, C.blue, LEFT); await fade(hide(l), 1, 500);
      },
      async shift() { await clear(svg); g = G(svg); const a = [100, 99, 98], b = [0, -1, -2]; T(g, 480, 60, 'subtract the largest', 28, C.mute, BOLD); a.forEach((v, i) => chip(g, 220, 160 + i * 110, String(v), { size: 36, w: 150, stroke: C.pale })); await wait(900); for (const i of range(3)) { line(g, 'M315 ' + (160 + i * 110) + ' H410 m-14 -12 l14 12 l-14 12', C.mute, 5); await pop(hide(chip(g, 510, 160 + i * 110, String(b[i]).replace('-', '−'), { size: 36, w: 150, fill: C.blue, ink: '#fff' })), 260); } const s = softmax(b); await wait(900); s.forEach((v, i) => { line(g, 'M605 ' + (160 + i * 110) + ' H675 m-14 -12 l14 12 l-14 12', C.mute, 5); T(g, 770, 173 + i * 110, v.toFixed(3), 38, C.green, BOLD); }); T(g, 770, 470, 'the same probabilities', 26, C.green, BOLD); },
      async rule() { await clear(svg); g = G(svg); const f = chip(g, 660, 260, 'the loss function', { size: 32, w: 330, fill: C.dark, ink: '#fff' }); const s = chip(g, 210, 180, 'scores', { size: 32, w: 220, fill: C.green, ink: '#fff' }), q = chip(g, 210, 345, 'probabilities', { size: 32, w: 250, stroke: C.orange }); line(g, 'M330 185 L480 240 m-20 5 l20 -5 l-9 -18', C.green, 6); await wait(700); line(g, 'M345 340 L480 285', C.orange, 5); line(g, 'M392 290 l40 44 M432 290 l-40 44', C.orange, 9); await pulse(s, 400); await fade(q, 0.55, 300); await pulse(f, 300); },
    };
  });

  picture('teacher-forcing', (p, svg) => {
    const g = G(svg), X = i => 105 + i * 128, Y = r => 95 + r * 82; let cells = [], tg = [], mk, d;
    return {
      async rows() { T(g, 365, 45, 'what the model may look at', 24, C.mute, BOLD); T(g, 850, 45, 'the target', 24, C.mute, BOLD); for (const r of range(5)) { cells[r] = range(r + 1).map(i => chip(g, X(i), Y(r), WORDS[i], { size: 27, w: 112, fill: i === r ? '#dbe6f5' : C.paper, stroke: C.pale })); tg[r] = chip(g, 850, Y(r), WORDS[r + 1], { size: 27, w: 122, fill: C.green, ink: '#fff' }); await wait(260); } },
      async true() { await all(cells.flat().map(c => pulse(c, 500))); },
      async dog() { d = chip(g, X(1) + 150, Y(0), 'the guess: dog', { size: 25, fill: C.orange, ink: '#fff' }); await pop(hide(d), 300); await wait(1300); cells[1][1].rect.setAttribute('stroke', C.green); cells[1][1].rect.setAttribute('stroke-width', 5); await pulse(cells[1][1], 500); },
      async mask() { fade(d, 0, 300).catch(() => {}); mk = G(g); for (const r of range(5)) for (let i = r + 1; i < 5; i++) S('rect', { x: X(i) - 56, y: Y(r) - 24, width: 112, height: 48, rx: 9, fill: C.dark, opacity: 0.8 }, mk); await fade(hide(mk), 1, 500); await wait(1200); for (const t of tg) await pulse(t, 220); },
      async batch() { await clear(svg); const h = G(svg); for (const r of range(16)) for (const c of range(2)) S('rect', { x: 90 + c * 270, y: 70 + r * 24, width: 255, height: 17, rx: 5, fill: C.blue, opacity: 0.8 }, h); T(h, 352, 495, '32 sequences of 2,048 tokens', 26, C.mute, BOLD); await wait(1500); line(h, 'M625 260 H680 m-14 -12 l14 12 l-14 12', C.mute, 6); T(h, 805, 255, '65,000', 48, C.green, BOLD); T(h, 805, 295, 'training examples', 25, C.green, BOLD); T(h, 805, 328, 'in one pass', 25, C.green, BOLD); },
      async recap() { await clear(svg); range(48).forEach(i => S('rect', { x: 120 + i * 15, y: 270, width: 11, height: 60, rx: 3, fill: C.blue }, svg)); T(svg, 480, 375, 'every token equally likely', 27, C.mute, BOLD); T(svg, 480, 200, '10.82', 70, C.orange, BOLD); },
      async ear() { await clear(svg); T(svg, 480, 290, 'loss 2.3', 80, C.ink, BOLD); await wait(900); T(svg, 480, 390, '?', 70, C.orange, BOLD); },
    };
  });

  // ---- three scores, the loss and the pushes, computed ----
  picture('push-yourself', (p, svg) => {
    const g = G(svg), bx = p.frame.appendChild(el('div', 'play', ['A', 'B', 'C'].map((t, i) => '<label>Score of ' + t + ' <input type="range" min="-3" max="5" step="0.1" value="' + [0, 1, 2][i] + '"></label> ').join('') + '<br><button class="primary">Take one step</button> <button>Start again</button>')), I = [...bx.querySelectorAll('input')], B = [...bx.querySelectorAll('button')], say = t => { p.caption.innerHTML = '<p>' + t + '</p>'; };
    let z = [0, 1, 2], steps = 0; bx.style.cssText = 'left:3%;right:3%;top:76%;font:17px system-ui,sans-serif;line-height:2.1'; I.forEach((e, i) => { e.style.cssText = 'vertical-align:middle;width:140px;min-height:28px'; e.oninput = () => { z[i] = +e.value; steps = 0; draw(); }; }); B.forEach(b => { b.style.cssText = 'font:600 17px system-ui,sans-serif;min-height:44px'; });
    B[0].onclick = () => { B[0].blur(); const q = softmax(z); z = z.map((v, i) => v - (q[i] - (i ? 0 : 1))); steps++; draw(); }; B[1].onclick = () => { B[1].blur(); z = [0, 1, 2]; steps = 0; draw(); };
    function draw() {
      const q = softmax(z), X = i => 190 + i * 200, Y = 340, H = 210; g.textContent = ''; line(g, 'M90 ' + Y + ' H690', C.mute, 3);
      q.forEach((v, i) => { const h = Math.max(2, H * v), push = i ? v : 1 - v, L = 12 + 80 * push; S('rect', { x: X(i) - 45, width: 90, y: Y - h, height: h, rx: 7, fill: [C.green, C.blue, C.purple][i] }, g); T(g, X(i), Y - h - 12, v.toFixed(3), 26, C.ink, BOLD); arrow(g, X(i) + 78, i ? Y - 110 : Y - 60, i ? L : -L, i ? C.orange : C.green, 3 + 8 * push); T(g, X(i), 374, 'ABC'[i] + ', score ' + z[i].toFixed(1).replace('-', '−'), 23, C.ink, BOLD); I[i].value = z[i]; });
      T(g, X(0), 40, 'A is right', 25, C.green, BOLD); T(g, 830, 150, 'loss', 26, C.mute, BOLD); T(g, 830, 215, (-ln(q[0])).toFixed(3), 58, C.orange, BOLD);
      say(steps ? 'After ' + steps + (steps === 1 ? ' step' : ' steps') + ' the loss is ' + (-ln(q[0])).toFixed(3) + '. The pushes shrink as the prediction gets better.' : 'The arrows are the pushes on the scores. Take a step, or set the scores yourself.');
    }
    draw(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
