// Pictures for "How do you choose a recipe you can only train once?". The numbers are from chapter 3, section 5,
// and its charts of the ladder, the multiplier and the finished models. Recipe C is made up for this story.
(function () {
  const { C, S, G, T, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RED = '#b3372a';
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par);
  const draw = (l, P, ms) => tween(ms, k => l.setAttribute('d', 'M' + P.slice(0, 2 + Math.round((P.length - 2) * k)).map(q => q.map(v => v.toFixed(1))).join(' L')));
  // The two curves of the chapter's chart: four times the compute separates them at every loss.
  const A = x => 0.3 + 0.6 * x ** -0.25, B = x => A(4 * x), Cr = x => 0.3 + 0.38 * x ** -0.15;
  const X = d => 160 + d * 138, Y = l => 80 + (0.9 - l) * 560, curve = (f, a, b) => range(41).map(i => a + (b - a) * i / 40).map(d => [X(d), Y(f(10 ** d))]);
  const axes = (g, note) => { line(g, 'M130 55 V430 H905', C.mute, 4); T(g, 80, 245, 'loss', 27, C.mute, Object.assign({ transform: 'rotate(-90 80 245)' }, BOLD)); T(g, 510, 512, 'compute', 27, C.mute, BOLD); ['1', '10', '100', '1,000', '10,000', '100,000'].forEach((t, i) => T(g, X(i), 465, t, 24, C.ink, BOLD)); if (note !== 0) T(g, 900, 535, 'made-up numbers', 21, C.mute, Object.assign({}, BOLD, { 'text-anchor': 'end' })); };
  const dot = async (g, x, y, c, open, ms) => { const h = G(g, x, y); S('circle', open ? { r: 14, fill: C.paper || '#fff3d9', stroke: c, 'stroke-width': 6 } : { r: 14, fill: c }, h); await pop(hide(h), ms || 260); return h; };
  const dash = (g, c) => { const l = line(g, '', c, 6); l.setAttribute('stroke-dasharray', '14 11'); return l; }, rungs = async (g, f, c, n) => { for (const i of range(n)) { await dot(g, X(i), Y(f(10 ** i)), c); await wait(330); } };

  picture('one-full-run', (p, svg) => {
    const g = G(svg); T(g, 480, 60, 'a recipe for pretraining', 32, C.mute, BOLD);
    return {
      async choices() { for (const [i, t] of ['the architecture', 'the optimizer', 'the mix of data', 'the schedule'].entries()) { const h = chip(g, 270 + (i % 2) * 420, 190 + Math.floor(i / 2) * 150, t, { size: 34, w: 360, fill: [C.purple, C.orange, C.blue, C.green][i], ink: '#fff' }); await pop(hide(h), 300); await wait(900); } T(g, 480, 460, 'and hundreds of others', 30, C.ink, BOLD); },
      async twice() { await clear(svg); for (const [i, t] of ['one way', 'the other way'].entries()) { T(svg, 90, 95 + i * 190, t, 30, C.ink, LEFT); box(svg, 90, 115 + i * 190, 780, 64, '#e9dcc0'); const b = box(svg, 90, 115 + i * 190, 1, 64, C.orange); await tween(1500, k => b.setAttribute('width', 780 * k)); T(svg, 480, 157 + i * 190, 'weeks on a thousand accelerators', 30, '#fff', BOLD); } },
      async once() { await clear(svg); chip(svg, 480, 230, 'one full run', { size: 48, w: 420, fill: C.orange, ink: '#fff' }); await wait(1300); const h = G(svg, 480, 400); T(h, 0, 0, 'choose the recipe before it starts', 34, C.ink, BOLD); await pop(hide(h), 300); },
    };
  });

  picture('ladder-rungs', (p, svg) => {
    const g = G(svg); axes(g); let l;
    return {
      async rungs() { await wait(700); await rungs(g, A, C.orange, 4); T(g, X(0) + 25, Y(0.9) + 5, 'recipe A', 29, C.orange, LEFT); range(4).forEach(i => T(g, X(i), 418, 'rung', 22, C.mute, BOLD)); }, async fit() { await draw(line(g, '', C.orange, 6), curve(A, 0, 3), 1300); },
      async extend() { box(g, X(5) - 45, 60, 90, 365, C.orange, { opacity: 0.13 }); T(g, X(5), 45, 'the full run', 26, C.ink, BOLD); await draw(l = dash(g, C.orange), curve(A, 3, 5), 1500); await dot(g, X(5), Y(A(1e5)), C.orange, 1); T(g, X(5) - 25, Y(0.334) - 28, '0.334', 27, C.orange, BOLD); },
      async second() { await rungs(g, B, C.green, 4); draw(line(g, '', C.green, 6), curve(B, 0, 3), 900).catch(() => {}); T(g, X(0) + 2, Y(0.5), 'recipe B', 29, C.green, LEFT); await wait(500); await draw(dash(g, C.green), curve(B, 3, 5), 900); await dot(g, X(5), Y(B(1e5)), C.green, 1); },
    };
  });

  picture('curves-cross', (p, svg) => {
    const g = G(svg); axes(g);
    return { async small() { await dot(g, X(0), Y(A(1)), C.orange); T(g, X(0) + 28, Y(0.9) + 9, 'recipe A', 29, C.orange, LEFT); await wait(400); await dot(g, X(0), Y(Cr(1)), C.purple); T(g, X(0) + 2, Y(0.5), 'recipe C', 29, C.purple, LEFT); }, async cross() { for (const i of [1, 2, 3]) { dot(g, X(i), Y(A(10 ** i)), C.orange).catch(() => {}); await dot(g, X(i), Y(Cr(10 ** i)), C.purple); await wait(250); } draw(line(g, '', C.orange, 6), curve(A, 0, 3), 900).catch(() => {}); await draw(line(g, '', C.purple, 6), curve(Cr, 0, 3), 900); draw(dash(g, C.orange), curve(A, 3, 5), 900).catch(() => {}); await draw(dash(g, C.purple), curve(Cr, 3, 5), 900); },
      async trust() { box(g, X(5) - 45, 60, 90, 365, C.orange, { opacity: 0.13 }); T(g, X(5), 45, 'the full run', 26, C.ink, BOLD); await dot(g, X(5), Y(Cr(1e5)), C.purple, 1); const h = await dot(g, X(5), Y(A(1e5)), C.orange, 1); await wait(900); T(g, X(4) - 40, 160, 'A is the lower one here', 29, C.orange, BOLD); await pulse(h, 500); } };
  });

  picture('ladder-blind', (p, svg) => {
    const g = G(svg); axes(g); line(g, 'M' + curve(A, 0, 3).join(' L'), C.orange, 6); range(4).forEach(i => S('circle', { cx: X(i), cy: Y(A(10 ** i)), r: 14, fill: C.orange }, g)); const zone = G(g);
    return {
      async gap() { await draw(dash(g, C.orange), curve(A, 3, 5), 1000); box(zone, X(3) + 22, 60, X(5) - X(3) - 22, 365, RED, { opacity: 0.12 }); show(zone).catch(() => {}); T(g, X(4) + 8, 100, 'no run here', 30, RED, BOLD); },
      async events() { for (const [i, t] of ['an instability', 'a dataset that runs out'].entries()) { const h = chip(g, X(4) + 11, 170 + i * 75, t, { size: 21, w: 246, fill: RED, ink: '#fff' }); await pop(hide(h), 300); await wait(2800); } },
      async top() { const h = G(g, X(3), 60); T(h, 0, 0, 'the top rung', 28, C.green, BOLD); line(h, 'M0 15 V' + (Y(A(1e3)) - 85) + ' m-13 -14 l13 14 l13 -14', C.green, 6); await show(h); await pulse(h, 400); await wait(3000); T(g, X(5) - 10, 340, 'check', 30, C.green, BOLD); await dot(g, X(5), Y(A(1e5)), C.green, 1); },
    };
  });

  picture('read-sideways', (p, svg) => {
    const g = G(svg); axes(g); line(g, 'M' + curve(A, 0, 5).join(' L'), C.orange, 6); line(g, 'M' + curve(B, 0, 5).join(' L'), C.green, 6); T(g, X(0) + 40, Y(0.88), 'recipe A', 28, C.orange, LEFT); T(g, X(0) + 55, Y(0.51), 'recipe B', 28, C.green, BOLD); const V = G(g), H = G(g), d4 = Math.log10(250), y = Y(0.407);
    return {
      async gap() { line(V, 'M' + X(3) + ' 120 V430', C.mute, 3).setAttribute('stroke-dasharray', '8 8'); await show(V); await dot(V, X(3), y, C.orange); T(V, X(3) + 24, y - 14, '0.407', 28, C.orange, LEFT); await wait(500); await dot(V, X(3), Y(0.375), C.green); T(V, X(3) - 20, Y(0.375) + 32, '0.375', 28, C.green, Object.assign({}, BOLD, { 'text-anchor': 'end' })); },
      async target() { await fade(V, 0, 250); const l = line(H, 'M130 ' + y + ' H905', C.ink, 3); l.setAttribute('stroke-dasharray', '8 8'); await show(H); T(H, 890, y - 14, 'the same loss', 26, C.ink, Object.assign({}, BOLD, { 'text-anchor': 'end' })); await wait(1300); await dot(H, X(3), y, C.orange); T(H, X(3) + 8, y - 55, 'A: 1,000', 28, C.orange, LEFT); await wait(700); await dot(H, X(d4), y, C.green); T(H, X(d4) - 8, y + 48, 'B: 250', 28, C.green, BOLD); },
      async divide() { const h = G(g, 700, 150); T(h, 0, 0, '1,000 ÷ 250 = 4', 42, C.ink, BOLD); await pop(hide(h), 350); line(g, 'M' + (X(d4) + 16) + ' ' + y + ' H' + (X(3) - 16), RED, 9); T(g, 700, 192, 'the compute multiplier', 27, C.mute, BOLD); },
      async hardware() { await clear(svg); T(svg, 480, 70, 'the better recipe is worth', 32, C.mute, BOLD); for (const i of range(4)) { const h = chip(svg, 165 + i * 210, 240, 'accelerators', { size: 26, w: 190, fill: C.orange, ink: '#fff' }); await pop(hide(h), 260); await wait(300); } T(svg, 480, 390, 'four times the hardware', 40, C.ink, BOLD); },
    };
  });

  picture('frontier-chart', (p, svg) => {
    const g = G(svg), x = m => 330 + Math.log10(m) * 240, y = l => 70 + (0.66 - l) * 1500, M = { P: [1, 0.5], C: [2, 0.56], D: [6, 0.53], I: [4, 0.6], E: [10, 0.47], F: [20, 0.49], G: [50, 0.44], H: [80, 0.46] }, N = {}; line(g, 'M130 55 V430 H905', C.mute, 4); T(g, 80, 245, 'loss', 27, C.mute, Object.assign({ transform: 'rotate(-90 80 245)' }, BOLD)); T(g, 510, 512, 'compute', 27, C.mute, BOLD); T(g, 900, 535, 'made-up numbers', 21, C.mute, Object.assign({}, BOLD, { 'text-anchor': 'end' })); [[1, '1×'], [10, '10×'], [100, '100×']].forEach(([m, t]) => T(g, x(m), 465, t, 24, C.ink, BOLD));
    const low = G(g), paint = (k, c) => N[k].querySelectorAll('circle,text').forEach(e => e.setAttribute('fill', c));
    return {
      async axes() { for (const k in M) { const h = N[k] = G(g, x(M[k][0]), y(M[k][1])); S('circle', { r: k === 'P' ? 17 : 13, fill: k === 'P' ? C.purple : C.blue }, h); T(h, k === 'G' ? -28 : 26, k === 'G' ? 14 : -12, k, 29, k === 'P' ? C.purple : C.blue, BOLD); await pop(hide(h), 200); await wait(180); } },
      async corner() { box(low, 136, 300, 150, 126, C.green, { opacity: 0.22 }); T(low, 211, 370, 'good', 32, C.green, BOLD); await show(low); await pulse(low, 500); },
      async beaten() { const r = box(g, x(1), 60, 905 - x(1), y(0.5) - 60, RED, { 'fill-opacity': 0.1 }); show(r).catch(() => {}); for (const k of ['C', 'D', 'I']) { paint(k, RED); await pulse(N[k], 300); } T(g, 885, 105, 'more compute than P, worse loss', 26, RED, Object.assign({}, BOLD, { 'text-anchor': 'end' })); },
      async frontier() { paint('E', C.purple); paint('G', C.purple); await pulse(N.E, 300); await pulse(N.G, 300); await wait(3000); const q = [[1, 0.5], [10, 0.5], [10, 0.47], [50, 0.47], [50, 0.44], [220, 0.44]].map(([a, b]) => [x(a), y(b)]), l = line(g, '', C.purple, 6); for (const i of range(q.length - 1)) { await tween(260, k => l.setAttribute('d', 'M' + q.slice(0, i + 1).concat([[q[i][0] + (q[i + 1][0] - q[i][0]) * k, q[i][1] + (q[i + 1][1] - q[i][1]) * k]]).join(' L'))); } T(g, 296, 394, 'the Pareto frontier', 26, C.purple, LEFT); },
      async guess() { const h = N.H; line(h, 'M-85 0 H60 m-12 -10 l12 10 l-12 10 M-73 -10 l-12 10 l12 10', C.orange, 5); T(h, 15, -42, 'estimated', 26, C.orange, BOLD); await pulse(h, 500); },
    };
  });

  picture('published-run', (p, svg) => {
    const g = G(svg); T(g, 480, 55, 'INTELLECT-5-mini', 34, C.ink, BOLD);
    return {
      async model() { box(g, 90, 110, 780, 90, C.purple, { opacity: 0.3 }); T(g, 520, 167, '87 billion parameters', 34, C.purple, BOLD); await wait(2300); const a = box(g, 90, 110, 32, 90, C.purple); await show(a); T(g, 90, 245, '3.6 billion active for each token', 30, C.purple, LEFT); await wait(2600); const t = box(g, 90, 320, 1, 80, C.blue); await tween(900, k => t.setAttribute('width', 780 * k)); T(g, 480, 372, '5.5 trillion tokens', 36, '#fff', BOLD); },
      async ratio() { await clear(svg); T(svg, 480, 60, 'tokens for each active parameter', 32, C.mute, BOLD); T(svg, 290, 160, 'the rule', 28, C.ink, Object.assign({}, BOLD, { 'text-anchor': 'end' })); T(svg, 290, 300, 'this model', 28, C.ink, Object.assign({}, BOLD, { 'text-anchor': 'end' })); box(svg, 320, 125, 6, 56, C.mute, { rx: 2 }); T(svg, 345, 164, '20', 34, C.mute, LEFT); const b = box(svg, 320, 265, 1, 56, C.green); await tween(1400, k => b.setAttribute('width', 460 * k)); T(svg, 550, 305, '1,528', 36, '#fff', BOLD); },
      async both() { await clear(svg); T(svg, 480, 60, 'compute multiplier, on code', 32, C.mute, BOLD); for (const [x, v, t, c] of [[270, '32.9', 'predicted', C.orange], [690, '38.5', 'in the real run', C.green]]) { const h = G(svg, x, 250); T(h, 0, 0, v, 86, c, BOLD); T(h, 0, 60, t, 32, C.ink, BOLD); await pop(hide(h), 350); await wait(4300); } },
      async careful() { await show(chip(svg, 480, 440, 'the numbers of the report', { size: 30, w: 430, fill: C.dark, ink: '#fff' })); },
      async recap() { await clear(svg); const g = G(svg); axes(g); draw(line(g, '', C.orange, 6), curve(A, 0, 5), 1600).catch(() => {}); draw(line(g, '', C.purple, 6), curve(Cr, 0, 5), 1600).catch(() => {}); await wait(1700); S('circle', { cx: X(2.02), cy: Y(A(10 ** 2.02)), r: 26, fill: 'none', stroke: RED, 'stroke-width': 6 }, g); T(g, X(2) + 40, Y(0.6), 'the curves cross', 30, RED, LEFT); },
      async next() { await clear(svg); line(svg, 'M130 250 H830 m-22 -20 l22 20 l-22 20', C.mute, 8); T(svg, 480, 330, 'compute', 46, C.ink, BOLD); const h = G(svg, 480, 160); T(h, 0, 0, '?', 90, C.orange, BOLD); await pop(hide(h), 350); },
    };
  });

  // ---- the viewer moves a target loss and reads the compute each recipe needs for it ----
  picture('compare-recipes', (p, svg) => {
    const g = G(svg), bx = p.frame.appendChild(el('div', 'play', '<label>Target loss <input type="range" min="36" max="64" step="1" value="50"></label> <button>Compare A with B</button> <button>Compare A with C</button>')), I = bx.querySelector('input'), [b1, b2] = bx.querySelectorAll('button'); let which = 0;
    bx.style.cssText = 'left:3%;right:3%;top:88%;font:18px system-ui,sans-serif'; I.style.cssText = 'vertical-align:middle;width:220px;min-height:28px'; [b1, b2].forEach((b, i) => { b.style.cssText = 'font:600 17px system-ui,sans-serif;min-height:42px;margin-left:8px'; b.onclick = () => { b.blur(); which = i; paint(); }; }); I.oninput = () => paint();
    const nice = v => v >= 1e6 ? (v / 1e6).toPrecision(2) + ' million' : v >= 1000 ? (+v.toPrecision(2)).toLocaleString('en-US') : String(+v.toPrecision(2)), need = (l, k, e) => ((l - 0.3) / k) ** (-1 / e);
    function paint() {
      const t = I.value / 100, f = which ? Cr : B, c = which ? C.purple : C.green, n = which ? 'C' : 'B', a = need(t, 0.6, 0.25), b = which ? need(t, 0.38, 0.15) : a / 4, m = a / b, y = Y(t) - 25, sh = d => Math.max(0, Math.min(5.3, d)); g.textContent = ''; [b1, b2].forEach((q, i) => { const on = i === which; q.style.background = on ? C.green : ''; q.style.color = on ? '#fff' : ''; q.setAttribute('aria-pressed', on); });
      const up = G(g, 0, -25); line(up, 'M130 75 V425 H905', C.mute, 4); T(up, 45, 245, 'loss', 27, C.mute, Object.assign({ transform: 'rotate(-90 45 245)' }, BOLD)); ['1', '10', '100', '1,000', '10,000', '100,000'].forEach((s, i) => T(up, X(i), 458, s, 23, C.ink, BOLD));
      line(up, 'M' + curve(A, 0, 5.3).join(' L'), C.orange, 6); line(up, 'M' + curve(f, 0, 5.3).join(' L'), c, 6); const h = line(g, 'M130 ' + y + ' H905', C.ink, 3); h.setAttribute('stroke-dasharray', '8 8'); T(g, 122, y + 8, t.toFixed(2), 23, C.ink, Object.assign({}, BOLD, { 'text-anchor': 'end' }));
      const xa = Math.log10(a), xb = Math.log10(b); if (Math.abs(xa - xb) > 0.02) line(g, 'M' + X(sh(xa)) + ' ' + y + ' H' + X(sh(xb)), RED, 9); if (xa <= 5.3) S('circle', { cx: X(xa), cy: y, r: 13, fill: C.orange }, g); if (xb <= 5.3) S('circle', { cx: X(xb), cy: y, r: 13, fill: c }, g);
      T(g, 880, 60, 'A needs ' + nice(a), 30, C.orange, Object.assign({}, BOLD, { 'text-anchor': 'end' })); T(g, 880, 100, n + ' needs ' + nice(b), 30, c, Object.assign({}, BOLD, { 'text-anchor': 'end' })); T(g, 880, 150, 'multiplier of ' + n + ' over A: ' + (m >= 10 ? Math.round(m) : m >= 0.1 ? m.toFixed(1) : m.toPrecision(1)), 32, C.ink, Object.assign({}, BOLD, { 'text-anchor': 'end' }));
      p.caption.innerHTML = '<p>' + (which ? m > 1.05 ? 'At this loss, C needs less compute than A. Move the target lower.' : m < 0.95 ? 'The curves have crossed: at this loss, A needs less compute than C.' : 'Here the curves cross, and both need the same compute.' : 'The gap is four times at every loss.') + ' The numbers are made up.</p>';
    }
    paint(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
