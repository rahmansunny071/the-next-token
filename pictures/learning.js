// Pictures for "How anything learns". Every number shown is from chapter 0, section 4.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, loop, wait, picture } = PLAY.film, { el } = PLAY;
  const all = l => Promise.all(l), BOLD = { 'font-weight': 700 }, LEFT = { 'text-anchor': 'start' };

  // The loss of one weight, c × w², with its bottom at (x, y). s: pixels for one unit of weight; h: pixels for one unit of loss.
  function bowl(par, o) {
    const b = Object.assign({ x: 480, y: 455, s: 230, h: 250, c: 1, half: 1.32, w: 1 }, o), g = G(par);
    const fill = S('path', { fill: '#fbdf9d', opacity: 0.55 }, g), line = S('path', { fill: 'none', stroke: C.dark, 'stroke-width': 6, 'stroke-linecap': 'round' }, g), trail = G(g);
    const at = w => [b.x + b.s * w, b.y - b.h * b.c * w * w], ball = G(g); S('circle', { r: b.r || 15, cy: -(b.r || 15) - 2, fill: C.orange, stroke: '#fff', 'stroke-width': 3 }, ball);
    const marks = []; let seq = Promise.resolve();
    function draw() {
      let d = ''; for (let i = -40; i <= 40; i++) { const [x, y] = at(b.half * i / 40); d += (i === -40 ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1); }
      line.setAttribute('d', d); fill.setAttribute('d', d + 'Z'); put(ball, ...at(b.w)); marks.forEach(m => put(m, ...at(m.w)));
    }
    const mark = () => { const m = G(trail); S('circle', { r: 8, fill: '#fff', stroke: C.orange, 'stroke-width': 3 }, m); m.w = b.w; marks.push(m); put(m, ...at(b.w)); };
    async function to(w, ms) { mark(); const [x0, y0] = at(b.w), [x1, y1] = at(w), up = 26 + Math.abs(x1 - x0) * 0.16; await tween(ms || 450, k => put(ball, x0 + (x1 - x0) * k, y0 + (y1 - y0) * k - up * 4 * k * (1 - k))); b.w = w; }
    Object.assign(b, {
      g, ball, at, draw, trail,
      step: (lr, ms) => (seq = seq.then(() => to(b.w * (1 - 2 * b.c * lr), ms))),   // gradient descent, one step
      reset(w) { b.w = w == null ? 1 : w; marks.splice(0).forEach(m => m.remove()); draw(); },
      zoom(s, h, half, ms) { const a = [b.s, b.h, b.half]; return tween(ms || 700, k => { b.s = a[0] + (s - a[0]) * k; b.h = a[1] + (h - a[1]) * k; b.half = a[2] + (half - a[2]) * k; draw(); }); },
    });
    draw(); return b;
  }
  // The learning rate as a dial from 0 to 1.2.
  function dial(par, x, y, s) {
    const g = G(par, x, y, s); T(g, 0, -74, 'learning rate', 22, C.ink, BOLD); S('circle', { r: 56, fill: C.dark }, g);
    for (let i = 0; i <= 12; i++) { const a = (i / 12 * 260 - 220) * Math.PI / 180; S('path', { d: 'M' + 44 * Math.cos(a) + ' ' + 44 * Math.sin(a) + ' L' + 51 * Math.cos(a) + ' ' + 51 * Math.sin(a), stroke: '#8fa0c4', 'stroke-width': 3 }, g); }
    const hand = S('path', { d: 'M0 0 H38', stroke: C.gold, 'stroke-width': 7, 'stroke-linecap': 'round' }, g), n = T(g, 0, 92, '', 30, C.ink, BOLD); S('circle', { r: 9, fill: C.gold }, g);
    g.set = (v, text) => { g.v = v; hand.setAttribute('transform', 'rotate(' + (v / 1.2 * 260 - 220) + ')'); n.textContent = text == null ? String(+v.toFixed(2)) : text; };
    g.turn = (v, ms) => { const a = g.v; return tween(ms || 800, k => g.set(a + (v - a) * k)).then(() => g.set(v)); };
    g.set(0.1); return g;
  }
  function arrow(par, color, width) {
    const p = S('path', { fill: 'none', stroke: color || C.green, 'stroke-width': width || 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, par);
    p.to = (x0, y0, x1, y1) => { const a = Math.atan2(y1 - y0, x1 - x0), n = Math.min(18, Math.hypot(x1 - x0, y1 - y0) * 0.6), wing = t => ' L' + (x1 - n * Math.cos(a + t)) + ' ' + (y1 - n * Math.sin(a + t)); p.setAttribute('d', 'M' + x0 + ' ' + y0 + ' L' + x1 + ' ' + y1 + ' M' + x1 + ' ' + y1 + wing(0.6) + ' M' + x1 + ' ' + y1 + wing(-0.6)); return p; };
    return p;
  }

  // ---- the loss as hills and valleys, then under fog ----
  picture('landscape', (p, svg) => {
    const hill = x => 285 + 95 * Math.sin(x / 118 + 2.3) + 52 * Math.sin(x / 57) + 0.00016 * (x - 560) * (x - 560), X = 335, land = G(svg);
    let d = 'M0 540'; for (let x = 0; x <= 960; x += 8) d += ' L' + x + ' ' + hill(x).toFixed(1);
    S('path', { d: d + ' L960 540 Z', fill: '#9cc08b' }, land); S('path', { d: d.replace('M0 540 L', 'M'), fill: 'none', stroke: '#5c8a4f', 'stroke-width': 6 }, land);
    const axes = [G(svg), G(svg)].map(hide); arrow(axes[0], C.ink, 5).to(90, 505, 880, 505); chip(axes[0], 480, 505, 'the weights', { size: 21 }); arrow(axes[1], C.ink, 5).to(60, 480, 60, 70); chip(axes[1], 78, 48, 'loss', { size: 21 });
    const fog = hide(G(svg)), defs = S('defs', {}, svg), gr = S('radialGradient', { id: 'fog', gradientUnits: 'userSpaceOnUse', cx: X, cy: hill(X), r: 150 }, defs);
    [[0, 0], [0.45, 0.1], [0.85, 1], [1, 1]].forEach(([o, a]) => S('stop', { offset: o, 'stop-color': '#d6dbe2', 'stop-opacity': a }, gr)); S('rect', { width: 960, height: 540, fill: 'url(#fog)' }, fog);
    const ball = hide(G(svg, X, -30)); S('circle', { r: 17, cy: -18, fill: C.orange, stroke: '#fff', 'stroke-width': 3 }, ball);
    const a = Math.atan2(hill(X + 6) - hill(X - 6), 12), tilt = hide(S('path', { d: 'M' + (X - 72 * Math.cos(a)) + ' ' + (hill(X) - 72 * Math.sin(a)) + ' L' + (X + 72 * Math.cos(a)) + ' ' + (hill(X) + 72 * Math.sin(a)), stroke: C.blue, 'stroke-width': 9, 'stroke-linecap': 'round' }, svg));
    return {
      weights: () => fade(axes[0], 1), height: () => fade(axes[1], 1),
      async stand() { ball.op = 1; ball.setAttribute('opacity', 1); await fly(ball, X, hill(X), 700); await pop(ball, 300); },
      async down() { const g = hide(G(svg)); arrow(g, C.orange).to(X + 34, hill(X) - 26, X + 34 + 95 * Math.cos(a), hill(X) - 26 + 95 * Math.sin(a)); await fade(g, 1); await wait(900); await fade(g, 0); },
      fog: () => all([fade(fog, 1, 1100), ...axes.map(x => fade(x, 0, 700))]),
      async slope() { await fade(tilt, 1, 400); const g = hide(T(svg, X + 105, hill(X) - 62, 'the slope', 26, C.blue, Object.assign({}, BOLD, LEFT))); await fade(g, 1); },
    };
  });

  // ---- one weight on a curve: which way to move ----
  picture('slope', (p, svg) => {
    const b = bowl(svg, { x: 480, y: 440, s: 260, h: 260, w: 0.95 }), front = G(svg);
    arrow(svg, C.mute, 4).to(130, 478, 830, 478); T(svg, 480, 515, 'the weight', 22, C.mute); arrow(svg, C.mute, 4).to(48, 460, 48, 60); T(svg, 48, 42, 'loss', 22, C.mute);
    const tan = hide(S('path', { stroke: C.blue, 'stroke-width': 8, 'stroke-linecap': 'round' }, front)), go = hide(arrow(front)), word = hide(T(front, 0, 0, '', 25, C.blue, BOLD));
    function touch() { const [x, y] = b.at(b.w), a = Math.atan2(-b.h * 2 * b.w, b.s), L = 85; tan.setAttribute('d', 'M' + (x - L * Math.cos(a)) + ' ' + (y - L * Math.sin(a)) + ' L' + (x + L * Math.cos(a)) + ' ' + (y + L * Math.sin(a))); }
    const say = t => { word.textContent = t; word.setAttribute('x', b.at(b.w)[0] + (b.w > 0 ? 92 : -92)); word.setAttribute('y', b.at(b.w)[1] + 26); return fade(word, 1, 300); };
    const point = async dir => { const [x, y] = b.at(b.w); go.to(x + 26 * dir, y - 20, x + 130 * dir, y - 20); await fade(go, 1, 350); };
    touch();
    return {
      slope: () => fade(tan, 1),
      // a small change in the weight, and how much the loss changes for it
      async nudge() {
        const a = b.w, [x0, y0] = b.at(a), g = G(front), run = S('path', { stroke: C.ink, 'stroke-width': 5, fill: 'none' }, g), rise = S('path', { stroke: C.orange, 'stroke-width': 7, fill: 'none' }, g);
        await tween(1100, k => { b.w = a + 0.17 * k; b.draw(); const [x, y] = b.at(b.w); run.setAttribute('d', 'M' + x0 + ' ' + y0 + ' H' + x); rise.setAttribute('d', 'M' + x + ' ' + y0 + ' V' + y); });
        T(g, b.at(b.w)[0] + 14, y0 - 24, 'loss', 21, C.orange, Object.assign({}, BOLD, LEFT)); await wait(1000); await fade(g, 0, 300); g.remove(); await tween(500, k => { b.w = a + 0.17 * (1 - k); b.draw(); });
      },
      positive: () => say('positive'), left: () => point(-1),
      async other() { await all([fade(go, 0, 200), fade(word, 0, 200), fade(tan, 0, 200)]); await tween(700, k => { b.w = 0.95 - 1.9 * k; b.draw(); }); touch(); await all([fade(tan, 1, 300), say('negative')]); },
      right: () => point(1), against: () => tween(900, k => go.setAttribute('stroke-width', 9 + 7 * Math.sin(k * Math.PI * 2) ** 2)),
      // one slope for every weight, put into one list
      async list() {
        await all([fade(go, 0, 200), fade(word, 0, 200)]); const g = G(front, 480, 90), w = 560; S('rect', { x: -w / 2, y: -42, width: w, height: 84, rx: 14, fill: C.paper, stroke: C.blue, 'stroke-width': 3 }, g); hide(g); fade(g, 1, 300).catch(() => {});
        await all([0.6, -0.9, 0.2, 1.1, -0.3, -1.2, 0.8, 0.1, -0.6].map(async (a, i) => { await wait(i * 90); const t = G(front, 190 + (i * 211) % 600, 250 + (i * 83) % 150); S('path', { d: 'M' + -22 * Math.cos(a) + ' ' + 22 * Math.sin(a) + ' L' + 22 * Math.cos(a) + ' ' + -22 * Math.sin(a), stroke: C.blue, 'stroke-width': 7, 'stroke-linecap': 'round' }, t); await fly(t, 480 + (i - 4) * 58, 90, 600); g.appendChild(t); put(t, (i - 4) * 58, 0); }));
      },
      async gradient() { T(front, 480, 163, 'the gradient', 26, C.blue, BOLD); },
      async step() { await fade(tan, 0, 150); await b.step(0.22, 650); touch(); await fade(tan, 1, 250); },
    };
  });

  // ---- the bowl and the dial ----
  picture('bowl', (p, svg) => {
    const b = bowl(svg), d = hide(dial(svg, 96, 128)), front = G(svg), list = G(svg), W = 880; let row = 0;
    const base = G(svg); S('path', { d: 'M180 478 H780', stroke: C.mute, 'stroke-width': 3 }, base); const zero = T(base, 480, 506, '0', 22, C.mute), one = T(base, 710, 506, '1', 22, C.mute), ghost = hide(S('path', { stroke: C.blue, 'stroke-width': 6, 'stroke-dasharray': '12 9' }, front)), go = hide(arrow(front));
    const note = (t, hot) => { const c = chip(list, W, 64 + row++ * 56, t, { size: 23, fill: hot ? C.gold : C.paper, w: 104 }); return pop(c, 260); };
    function clear() { row = 0; list.textContent = ''; }
    return {
      // which way is known; how far is not
      async way() { const [x, y] = b.at(1); go.to(x - 22, y - 18, x - 110, y - 18); await fade(go, 1, 300); },
      async far() { const [x, y] = b.at(1), q = G(front); for (const [i, n] of [150, 215, 280].entries()) { const m = G(q, x - n, y - 18); T(m, 0, 12, '?', 34 + 6 * i, C.green, BOLD); await pop(m, 260); await wait(160); } await wait(1100); await all([fade(q, 0, 400), fade(go, 0, 400)]); q.remove(); },
      // a straight line along the slope leaves the curve
      async tangent() { const [x, y] = b.at(1); ghost.setAttribute('d', 'M' + x + ' ' + y + ' L' + (x - 215) + ' ' + (y + 467)); await fade(ghost, 1, 500); },
      async curves() { const m = S('path', { d: 'M' + b.at(1) + ' ' + Array.from({ length: 25 }, (_, i) => 'L' + b.at(1 - i / 24)).join(' '), stroke: C.orange, 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' }, front), n = m.getTotalLength(); m.setAttribute('stroke-dasharray', n); await tween(1000, k => m.setAttribute('stroke-dashoffset', n * (1 - k))); await wait(900); await all([fade(m, 0), fade(ghost, 0)]); m.remove(); },
      async dial() { d.set(0.1); await fade(d, 1); await pop(d); },
      // the step grows and shrinks as the dial turns
      async swing() { const [x, y] = b.at(1); go.op = 1; go.setAttribute('opacity', 1); await tween(3200, k => { const v = 0.1 + 0.35 * Math.sin(k * Math.PI * 2) ** 2; d.set(v); go.to(x - 20, y - 18, x - 20 - b.s * 2 * v, y - 18); }, k => k); await fade(go, 0, 300); d.set(0.1); },
      // many weights, each stepping in a bowl of its own; then only one is left
      async crowd() {
        [b.g, d, base].forEach(e => fade(e, 0, 400).catch(() => {})); const g = p.crowd = G(front), small = [];
        for (let i = 0; i < 40; i++) small.push(bowl(G(g, 78 + (i % 8) * 115, 118 + Math.floor(i / 8) * 96, 0.17), { x: 0, y: 0, r: 34, w: i % 3 ? 1 : -1 }));
        loop(g, t => small.forEach((m, i) => { const k = (t / 700 + i * 1.7) % 5, n = Math.floor(k), f = Math.min(1, (k - n) * 2), a = 0.45; m.w = (i % 3 ? 1 : -1) * (a ** n * (1 - f) + a ** (n + 1) * f); put(m.ball, ...m.at(m.w)); })); await fade(hide(g), 1, 500);
      },
      async just() { await all([fade(p.crowd, 0, 600), ...[b.g, d, base].map(e => fade(e, 1, 600))]); p.crowd.remove(); },
      bottom: async () => { zero.setAttribute('fill', C.orange); await tween(600, k => zero.setAttribute('font-size', 22 + 14 * Math.sin(k * Math.PI))); }, start: async () => { one.setAttribute('fill', C.orange); await pop(b.ball); },
      // set | 0.45      shows the dial there at once;   rate | 0.9      turns it, and the weight starts again at 1
      async set(v) { d.op = 1; d.setAttribute('opacity', 1); d.set(+v); clear(); await note('1'); },
      async rate(v) { clear(); b.reset(1); const wide = +v > 1 ? [b.zoom(110, 56, 3.05, 800), fade(one, 0, 200)] : []; await all([d.turn(+v), ...wide]); await note('1'); },
      async step(text) { note(text.replace('-', '−'), true).catch(() => {}); await b.step(d.v, 430); },
      // one more step, out of the picture
      async away() { await b.step(d.v, 600); await wait(500); },
    };
  });

  // ---- two bowls side by side ----
  picture('twin', (p, svg) => {
    S('path', { d: 'M480 60 V480', stroke: C.pale, 'stroke-width': 4 }, svg); const side = {};
    // left | 0.1 | 5     the learning rate, and how many steps to take
    async function walk(i, lr, n, wide) {
      const b = side[i] || (side[i] = bowl(svg, { x: 245 + 470 * i, y: 420, s: wide ? 78 : 160, h: wide ? 48 : 215, half: wide ? 2.62 : 1.22, r: 12 }));
      if (n) for (let k = 0; k < +n; k++) { await b.step(+lr, 520); await wait(130); }
      else { const g = G(svg, 245 + 470 * i, 474); T(g, 0, 0, 'learning rate ' + lr, 25, C.ink, BOLD); await pop(g, 300); }
    }
    const at = i => (lr, n) => walk(i, lr, n, +lr > 1);
    return { left: at(0), right: at(1), both: (a, b, n) => all([walk(0, a, n, +a > 1), walk(1, b, n, +b > 1)]) };
  });

  // ---- a wide bowl and a steep bowl with the same learning rate, then both in one landscape ----
  picture('steep', (p, svg) => {
    const lr = 0.3, g = G(svg), wide = bowl(g, { x: 255, y: 430, s: 125, h: 74, half: 1.75, r: 13 }), steep = bowl(g, { x: 720, y: 430, s: 125, h: 74, c: 3.7, half: 1.19, w: 0.72, r: 13 });
    T(g, 255, 482, 'a wide bowl', 24, C.ink, BOLD); T(g, 720, 482, 'a steep bowl', 24, C.ink, BOLD); chip(g, 255, 60, 'the same learning rate', { size: 21, fill: C.dark, ink: '#fff' });
    return {
      async step(n) { for (let i = 0; i < +n; i++) { await all([wide.step(lr, 620), steep.step(lr, 620)]); await wait(160); } },
      // seen from above: steep across, nearly flat along
      async real() {
        await fade(g, 0, 500); const v = hide(G(svg)); ['#f3d693', '#eac671', '#dfb24e', '#cf9a35', '#b97f23'].forEach((f, i) => S('ellipse', { cx: 480, cy: 270, rx: 430 - i * 84, ry: 190 - i * 38, fill: f }, v));
        T(v, 480, 40, 'one loss, seen from above', 24, C.ink, BOLD); S('circle', { cx: 480, cy: 270, r: 6, fill: C.ink }, v); await fade(v, 1, 500);
        const a = hide(G(v)), f = hide(G(v)); arrow(a, C.ink, 6).to(840, 170, 840, 270); T(a, 840, 155, 'steep', 24, C.ink, BOLD); arrow(f, C.ink, 6).to(420, 495, 560, 495); T(f, 400, 503, 'nearly flat', 24, C.ink, { 'font-weight': 700, 'text-anchor': 'end' }); await all([fade(a, 1), fade(f, 1)]);
        let x = -350, y = 88; const line = S('path', { fill: 'none', stroke: C.blue, 'stroke-width': 4 }, v), ball = G(v, 480 + x, 270 + y); S('circle', { r: 13, fill: C.orange, stroke: '#fff', 'stroke-width': 3 }, ball); let d = 'M' + (480 + x) + ' ' + (270 + y);
        for (let i = 0; i < 9; i++) { x *= 0.86; y *= -0.88; await fly(ball, 480 + x, 270 + y, 420); line.setAttribute('d', d += ' L' + (480 + x) + ' ' + (270 + y)); await wait(60); }
      },
    };
  });

  // ---- the weights move by themselves; the dial waits for a person ----
  picture('choose', (p, svg) => {
    const box = G(svg, 250, 280), d = dial(svg, 700, 235, 1.7), hand = hide(G(svg, 990, 520)), dots = []; S('rect', { x: -170, y: -150, width: 340, height: 300, rx: 24, fill: C.dark }, box);
    for (let i = 0; i < 35; i++) { const x = -132 + (i % 7) * 44, y = -106 + Math.floor(i / 7) * 53; S('path', { d: 'M' + x + ' ' + (y - 18) + ' v36', stroke: '#46536f', 'stroke-width': 5, 'stroke-linecap': 'round' }, box); dots.push([S('circle', { cx: x, r: 8, fill: C.gold }, box), y, i]); }
    loop(box, t => dots.forEach(([c, y, i]) => c.setAttribute('cy', y + 15 * Math.sin(t / (700 + 53 * (i % 9)) + i * 2.1))));
    const names = [T(svg, 250, 100, 'the weights: learned', 25, C.ink, BOLD), T(svg, 700, 500, 'the learning rate: chosen', 25, C.ink, BOLD)].map(hide);
    S('path', { d: 'M20 22 L190 190', stroke: C.green, 'stroke-width': 74, 'stroke-linecap': 'round' }, hand); S('circle', { r: 36, fill: '#e2a878' }, hand); [[-34, -8], [-30, -26], [-14, -36]].forEach(([x, y]) => S('path', { d: 'M-6 -4 L' + x + ' ' + y, stroke: '#e2a878', 'stroke-width': 17, 'stroke-linecap': 'round' }, hand));
    d.set(0.1, '');
    return {
      learned: () => fade(names[0], 1),
      async person() { hand.op = 1; hand.setAttribute('opacity', 1); await all([fly(hand, 752, 275, 800), fade(names[1], 1)]); for (const v of [0.8, 0.3, 0.45]) { const a = d.v; await tween(650, k => { d.set(a + (v - a) * k, ''); put(hand, 752 + 14 * Math.sin(d.v * 6), 275 + 10 * Math.cos(d.v * 6)); }); } },
      matters: () => tween(900, k => put(d, null, null, 1.7 * (1 + 0.1 * Math.sin(k * Math.PI)))),
    };
  });

  // ---- one weight among many ----
  picture('part', (p, svg) => {
    const many = hide(G(svg)), one = G(svg, 480, 270, 3); S('circle', { r: 11, fill: C.orange, stroke: '#fff', 'stroke-width': 2 }, one);
    for (let r = 0; r < 9; r++) for (let c = 0; c < 17; c++) if (r !== 4 || c !== 8) S('circle', { cx: 480 + (c - 8) * 56, cy: 270 + (r - 4) * 56, r: 11, fill: '#d8c594' }, many);
    return { async many() { await all([fly(one, 480, 270, 900, { s: 1 }), fade(many, 1, 900)]); }, async ask() { await fade(many, 0.35, 400); const q = T(G(svg, 480, 190), 0, 0, '?', 120, C.orange, BOLD); await pop(q.parentNode, 500); } };
  });

  // ---- the bowl with a dial you turn yourself ----
  picture('try', (p, svg) => {
    const b = bowl(svg, { x: 540, y: 430 }), d = dial(svg, 110, 150), text = T(svg, 540, 490, '', 25, C.ink, BOLD), left = T(svg, 110, 345, '', 20, C.mute); let turn = 0;
    const box = p.frame.appendChild(el('div', 'play', '<input type="range" min="0.05" max="1.2" step="0.05" value="0.1" aria-label="learning rate">')), input = box.firstChild; box.style.cssText = 'left:2.5%;right:auto;top:49%;width:18%'; input.style.width = '100%';
    async function walk() {
      const mine = ++turn, lr = +input.value, f = +(1 - 2 * lr).toFixed(2); d.set(lr); text.textContent = ''; left.textContent = ''; b.reset(1);
      const [s, h, half] = f < -1 ? [120, 56, 2.9] : [230, 250, 1.32]; if (b.s !== s) await b.zoom(s, h, half, 350);
      for (let i = 1; i <= 7 && mine === turn && Math.abs(b.w) < 2.7; i++) { await b.step(lr, 480); if (mine !== turn) return; left.textContent = 'step ' + i + ':  ' + b.w.toFixed(2).replace('-', '−'); await wait(140); }
      if (mine === turn) text.textContent = f < -1 ? 'Overshoots by more each time: diverges' : f === -1 ? 'Overshoots each time and gets no closer' : f < 0 ? 'Overshoots each time, still converges' : f === 0 ? 'Lands on the bottom in one step' : f > 0.5 ? 'A slow, steady approach' : 'Fast';
    }
    input.oninput = () => { walk().catch(() => {}); };
    return { walk() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; p.caption.innerHTML = '<p>Turn the learning rate and watch the weight.</p>'; PLAY.follow(); return walk(); } };
  });
})();
