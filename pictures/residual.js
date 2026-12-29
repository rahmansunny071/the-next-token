// Pictures for "A path around every part". The numbers are from chapter 2, sections 7 and 10.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const all = l => Promise.all(l), rnd = n => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1, LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RIGHT = Object.assign({}, BOLD, { 'text-anchor': 'end' });
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  // A message: a row of cells whose heights carry it, so that two of them can be compared by eye.
  const MSG = [0.9, 0.35, 0.65, 0.2, 1, 0.5, 0.8, 0.3];
  function message(par, x, y, v, color, w) { w = w || 22; const g = G(par, x, y); S('rect', { x: -v.length * w / 2 - 6, y: -31, width: v.length * w + 10, height: 62, rx: 8, fill: '#fff', opacity: 0.85 }, g); g.bars = v.map((k, i) => S('rect', { x: (i - v.length / 2) * w, y: 25 - 50 * k, width: w - 4, height: Math.max(2, 50 * k), rx: 3, fill: color }, g)); return g; }
  const garbled = (v, a, s) => v.map((k, i) => Math.max(0.04, Math.min(1, k + a * (rnd(i * 7 + s) * 2 - 1))));
  const block = (par, x, y, w, h, t, c, size) => { const g = G(par, x, y); S('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 12, fill: c }, g); if (t) g.t = T(g, 0, (size || 24) / 3, t, size || 24, '#fff', BOLD); return g; };
  const head = (x, y, up) => ' M' + x + ' ' + y + ' m-10 ' + (up ? 11 : -11) + ' l10 ' + (up ? -11 : 11) + ' l10 ' + (up ? 11 : -11);
  const plus = (par, x, y, r) => { const g = G(par, x, y); r = r || 20; S('circle', { r, fill: '#fff' }, g); S('circle', { r, fill: 'none', stroke: C.ink, 'stroke-width': 3 }, g); S('path', { d: 'M' + -r / 2 + ' 0 H' + r / 2 + ' M0 ' + -r / 2 + ' V' + r / 2, stroke: C.ink, 'stroke-width': 4 }, g); return g; };

  picture('deeper-worse', (p, svg) => {
    const tower = (x, n, c) => { const g = G(svg, x, 455), r = range(n).map(i => S('rect', { x: -75, y: -6.6 * (i + 1), width: 150, height: 5.2, rx: 2, fill: c, opacity: 0 }, g)); T(g, 0, 40, n + ' layers', 25, C.ink, BOLD); g.r = r; return g; }, a = tower(200, 20, C.blue), b = tower(420, 56, C.orange), bars = G(svg);
    const grow = (g, ms) => all(g.r.map(async (e, i) => { await wait(i * ms); e.setAttribute('opacity', 0.85); }));
    return {
      stack: () => all([grow(a, 45), grow(b, 24)]),
      async worse() { T(bars, 730, 110, 'training error', 26, C.ink, BOLD); line(bars, 'M590 400 H870', C.mute, 3); for (const [x, h, c, t] of [[660, 110, C.blue, '20'], [800, 200, C.orange, '56']]) { const r = S('rect', { x: x - 42, width: 84, y: 400, height: 0, rx: 8, fill: c }, bars); T(bars, x, 435, t + ' layers', 21, C.mute, BOLD); await tween(600, t => { r.setAttribute('y', 400 - h * t); r.setAttribute('height', h * t); }); } T(bars, 800, 180, 'worse', 26, C.orange, BOLD); },
      async copy() { bars.textContent = ''; b.r.slice(20).forEach(e => e.setAttribute('fill', C.gold)); T(bars, 520, 185, 'the extra layers', 25, C.ink, LEFT); const m = message(bars, 760, 380, MSG, C.blue); line(bars, 'M760 335 V285' + head(760, 285, true), C.mute, 5); await pop(m, 300); await pop(message(bars, 760, 245, MSG, C.blue), 300); T(bars, 760, 440, 'what they were given', 22, C.mute, BOLD); },
    };
  });

  picture('do-nothing', (p, svg) => {
    const m = message(svg, 150, 250, MSG, C.blue, 24), box = block(svg, 480, 250, 280, 260, '', C.dark), t = T(svg, 480, 100, 'a layer', 27, C.ink, BOLD), inside = G(svg); let out, bits;
    return {
      async apart() { const c = message(svg, 150, 250, MSG, C.blue, 24); await fly(c, 480, 250, 700); c.remove(); bits = MSG.map((v, i) => { const b = S('rect', { x: 0, y: 0, width: 20, height: 50 * v + 4, rx: 3, fill: C.gold }, inside), g = [382 + (i % 4) * 58, 155 + Math.floor(i / 4) * 95]; b.setAttribute('transform', 'translate(' + g[0] + ' ' + g[1] + ') rotate(' + (rnd(i) * 80 - 40) + ')'); b.setAttribute('opacity', 0); return b; }); await tween(500, k => bits.forEach(b => b.setAttribute('opacity', k))); },
      async build() { out = message(svg, 480, 250, garbled(MSG, 0.45, 5), C.orange, 24); await fly(out, 810, 250, 800); },
      async same() { out.remove(); out = message(svg, 480, 250, MSG, C.blue, 24); await fly(out, 810, 250, 700); T(svg, 810, 320, 'exactly the same', 25, C.blue, BOLD); await pulse(out, 400); },
      async garble() { await clear(svg); let v = MSG; const X = i => 100 + i * 190; await pop(message(svg, X(0), 250, v, C.blue, 16), 250); for (const i of range(4)) { v = garbled(v, 0.3, i * 11 + 3); const l = block(svg, X(i) + 95, 250, 34, 130, '', C.dark); await pop(l, 180); await pop(message(svg, X(i + 1), 250, v, i > 1 ? C.orange : C.purple, 16), 280); } T(svg, X(0), 320, 'the message', 22, C.mute, BOLD); T(svg, X(4), 320, 'garbled', 24, C.orange, BOLD); },
    };
  });

  picture('learn-change', (p, svg) => {
    const x = 470, back = G(svg), F = block(svg, x, 275, 260, 90, 'the layer', C.dark, 27), inp = message(svg, x, 465, MSG, C.blue, 24), pl = hide(plus(svg, x, 130, 24)), res = G(svg); line(back, 'M470 430 V325' + head(x, 325, true) + ' M470 228 V160' + head(x, 160, true), C.mute, 6); T(svg, 640, 474, 'the input', 25, C.blue, LEFT); const ask = T(svg, 625, 283, '', 26, C.ink, LEFT);
    const d = [0.1, -0.15, 0.2, 0.25, -0.3, 0.2, -0.2, 0.3];
    function diff(par, y, v) { const g = G(par, x - 210, y); S('rect', { x: -102, y: -31, width: 202, height: 62, rx: 8, fill: '#fff', opacity: 0.85 }, g); S('path', { d: 'M-96 0 H94', stroke: C.mute, 'stroke-width': 2 }, g); g.b = v.map((k, i) => S('rect', { x: (i - 4) * 24, y: k > 0 ? -70 * k : 0, width: 20, height: Math.abs(70 * k), fill: C.orange, rx: 2 }, g)); return g; }
    return {
      async change() { ask.textContent = 'the difference'; p.d = diff(svg, 180, d); T(p.d, 0, 60, 'the change', 23, C.orange, BOLD); await pop(p.d, 350); },
      async around() { await pop(pl, 300); await pop(message(res, x, 55, MSG.map((v, i) => Math.min(1, v + d[i])), C.purple, 24), 300); T(res, 640, 64, 'input + change', 25, C.purple, LEFT); },
      async copies() { const c = message(svg, x, 465, MSG, C.blue, 24); await fly(c, x, 275, 700, { s: 0.6 }); await fade(c, 0, 200); c.remove(); },
      async skip() { const l = line(back, 'M470 405 H820 V130 H500 m13 -11 l-13 11 l13 11', C.green, 8), n = l.getTotalLength(), c = message(svg, x, 405, MSG, C.blue, 18); l.setAttribute('stroke-dasharray', n + ' ' + n); tween(1300, k => l.setAttribute('stroke-dashoffset', n * (1 - k))).catch(() => {}); await fly(c, 820, 405, 500); await fly(c, 820, 130, 500); await fly(c, 560, 130, 300, { s: 0.6 }); await fade(c, 0, 150); c.remove(); l.removeAttribute('stroke-dasharray'); T(svg, 805, 215, 'the skip connection', 24, C.green, RIGHT); },
      async zero() { ask.textContent = 'zero: easy'; await tween(700, k => p.d.b.forEach((b, i) => { const v = d[i] * (1 - k); b.setAttribute('height', Math.abs(70 * v)); b.setAttribute('y', v > 0 ? -70 * v : 0); })); res.textContent = ''; await pop(message(res, x, 55, MSG, C.blue, 24), 300); T(res, 640, 64, 'the input, unchanged', 25, C.blue, LEFT); },
    };
  });

  // ---- the stream: a straight line, with parts beside it that add to it ----
  picture('residual-stream', (p, svg) => {
    const x = 330, back = G(svg), parts = G(svg); line(back, 'M330 480 V40' + head(x, 40, true), C.blue, 14); T(svg, 250, 488, 'embedding', 23, C.blue, RIGHT); const P = [];
    const cell = (par, cx, cy, cs) => { const g = G(par, cx, cy); cs.forEach((c, k) => range(6).forEach(i => S('rect', { x: (i - 3) * 18, y: -15, width: 16, height: 30, rx: 3, fill: c, opacity: (0.35 + 0.65 * rnd(i * 5 + k * 3)) * (k ? 0.45 : 1) }, g))); return g; };
    [['attention', 400, C.orange], ['feed-forward', 320, C.green], ['attention', 210, C.orange], ['feed-forward', 130, C.green]].forEach(([t, y, c]) => { const g = G(parts), b = block(g, 600, y, 210, 54, t, c, 23); line(g, 'M330 ' + (y + 30) + ' H470 V' + (y + 8) + ' H492 M600 ' + (y - 27) + ' V' + (y - 38) + ' H352 m12 -9 l-12 9 l12 9', c, 4); plus(g, x, y - 38, 14); P.push([hide(g), y, c, b]); });
    const br = G(svg); [[360, 'layer 1'], [170, 'layer 2']].forEach(([y, t]) => { line(br, 'M730 ' + (y - 72) + ' H745 V' + (y + 72) + ' H730', C.mute, 4); T(br, 760, y + 8, t, 24, C.mute, LEFT); }); hide(br); let v;
    return {
      async parts() { for (const q of P) { await fade(q[0], 1, 260); } await fade(br, 1, 200); T(svg, 945, 40, '12 layers,', 24, C.ink, RIGHT); T(svg, 945, 70, 'two additions in each', 24, C.ink, RIGHT); },
      async up() { const cs = [C.blue]; v = cell(svg, x, 470, cs); for (const [, y, c, b] of P) { await fly(v, x, y - 6, 350); pulse(b, 300).catch(() => {}); const a = cell(svg, 480, y - 38, [c]); await fly(a, x, y - 38, 400); a.remove(); await fly(v, x, y - 38, 80); cs.push(c); v.remove(); v = cell(svg, x, y - 38, cs); } await fly(v, x, 45, 400); },
      async name() { T(svg, 215, 270, 'the residual', 27, C.blue, RIGHT); T(svg, 215, 302, 'stream', 27, C.blue, RIGHT); await pulse(back, 100); },
      async sum() { await clear(svg); const it = [[C.blue, 'the embedding'], [C.orange, 'layer 1'], [C.green, ''], [C.orange, 'layer 2'], [C.green, '']]; for (const [i, [c, t]] of it.entries()) { const g = G(svg, 130 + i * 160, 200); cell(g, 0, 0, [c]); if (i) T(g, -80, 10, '+', 32, C.ink, BOLD); await pop(g, 220); } T(svg, 130, 260, 'the embedding', 23, C.blue, BOLD); T(svg, 370, 260, 'layer 1', 23, C.mute, BOLD); T(svg, 690, 260, 'layer 2', 23, C.mute, BOLD); T(svg, 870, 208, '+ …', 30, C.ink, BOLD); T(svg, 400, 380, '=', 36, C.ink, BOLD); await pop(cell(svg, 490, 370, [C.blue, C.orange, C.green]), 300); T(svg, 565, 379, 'the final vector', 25, C.ink, LEFT); },
    };
  });

  picture('gradient-around', (p, svg) => {
    const N = 6, Y = i => 130 + i * 62, col = (x, t) => { const g = G(svg); T(g, x, 512, t, 25, C.ink, BOLD); g.b = range(N).map(i => block(g, x, Y(i), 170, 40, '', C.dark)); T(g, x, 70, 'the loss', 23, C.mute, BOLD); return g; }, A = col(250, 'a plain stack'), B = hide(col(690, 'with the path around'));
    return {
      async plain() { const l = G(svg); for (const i of range(N)) { const w = 22 * Math.pow(0.55, i); S('path', { d: 'M250 ' + (Y(i) - 42) + ' V' + (Y(i) - 20), stroke: C.orange, 'stroke-width': Math.max(1, w) }, l); A.b[i].querySelector('rect').setAttribute('fill', C.orange); A.b[i].setAttribute('opacity', 0.25 + 0.75 * Math.pow(0.55, i)); await wait(330); } T(svg, 250, 483, 'it fades', 24, C.orange, BOLD); },
      async floor() { await fade(B, 1, 300); const l = line(svg, 'M690 86 H840 V462 H700 m13 -11 l-13 11 l13 11', C.green, 14), n = l.getTotalLength(); l.setAttribute('stroke-dasharray', n + ' ' + n); await tween(1500, k => l.setAttribute('stroke-dashoffset', n * (1 - k))); T(svg, 592, 448, 'undiminished', 24, C.green, RIGHT); B.b.forEach(b => b.querySelector('rect').setAttribute('fill', C.green)); await pulse(B.b[N - 1], 400); },
    };
  });

  picture('measured-stack', (p, svg) => {
    const row = (y, t, c) => { const g = G(svg, 0, y); T(g, 60, -62, t, 26, C.ink, LEFT); g.r = range(36).map(i => S('rect', { x: 60 + i * 23.5, y: -40, width: 20, height: 70, rx: 4, fill: c, opacity: 0.8 }, g)); T(g, 70, 60, 'first', 20, C.mute, BOLD); T(g, 892, 60, 'last', 20, C.mute, BOLD); return g; }, a = row(130, 'plain', C.dark), b = row(360, 'with the path around', C.dark);
    const show = async (g, f, c, t) => { g.r.forEach(e => e.setAttribute('fill', c)); for (let i = 35; i >= 0; i--) { g.r[i].setAttribute('opacity', f(i)); await wait(28); } const s = T(g, 480, 78, t, 36, c, BOLD); await fade(hide(s), 1, 250); };
    return {
      setup: () => all([a, b].map(g => tween(500, k => g.r.forEach((r, i) => r.setAttribute('opacity', i % 35 ? 0.8 - 0.6 * k : 1))))),
      without: () => show(a, i => Math.max(0.03, Math.pow(0.58, 35 - i)), C.orange, '× 0.000000004'), with: () => show(b, () => 0.9, C.green, '× 3.0'),
      async again() { await clear(svg); const lay = x => { line(svg, 'M' + x + ' 350 H' + (x + 160) + ' V300 M' + (x + 160) + ' 220 V150 H' + (x + 24), C.mute, 5); block(svg, x + 160, 260, 170, 80, 'a part', C.dark); plus(svg, x, 150); }; line(svg, 'M180 440 V76' + head(180, 76, true), C.blue, 12); line(svg, 'M620 84 V440' + head(620, 440, false), C.orange, 12); lay(180); lay(620); T(svg, 230, 490, 'up: the input', 26, C.blue, BOLD); T(svg, 690, 490, 'down: the gradient', 26, C.orange, BOLD); await wait(700); },
      async next() { await clear(svg); const v = G(svg, 480, 265); range(8).forEach(i => S('rect', { x: (i - 4) * 26, y: -26, width: 24, height: 52, rx: 4, fill: [C.blue, C.orange, C.green][i % 3], opacity: 0.85 }, v)); for (let i = 1; i <= 7; i++) { await tween(260, k => put(v, 480, 265, 1 + (i - 1 + k) * 0.35)); await wait(160); } T(svg, 480, 480, 'how large does it get?', 28, C.ink, BOLD); await wait(500); },
    };
  });

  // ---- a message through a stack that the page computes: x becomes tanh(W x), with or without x added back ----
  picture('stack-yourself', (p, svg) => {
    const N = 12, box = p.frame.appendChild(el('div', 'play', '<button>Plain</button><button>With the path around</button><br><label>Layers <input type="range" min="1" max="36" value="12"></label> <label>Size of the weights <input type="range" min="0" max="1" step="0.05" value="0.1"></label>')), B = [...box.querySelectorAll('button')], I = [...box.querySelectorAll('input')], g = G(svg); let skip = false; const say = t => { p.caption.innerHTML = '<p>' + t + '</p>'; };
    box.style.cssText = 'left:4%;right:4%;top:73%;font:17px system-ui,sans-serif;line-height:2'; B.forEach((b, i) => { b.style.cssText = 'font:600 17px system-ui,sans-serif;min-height:44px'; b.onclick = () => { b.blur(); skip = !!i; draw(); }; }); I.forEach(i => { i.style.cssText = 'vertical-align:middle;width:190px;min-height:28px'; i.oninput = draw; });
    const gauss = n => Math.sqrt(-2 * Math.log(rnd(n) + 1e-9)) * Math.cos(6.28318 * rnd(n + 0.37)), W = range(36).map(l => range(N).map(r => range(N).map(c => gauss(1 + l * 151.3 + r * 13.7 + c * 1.9) / Math.sqrt(N)))), X0 = [0.9, -0.5, 0.3, -0.9, 0.7, 0.2, -0.3, 0.8, -0.7, 0.5, -0.2, 0.6], len = v => Math.hypot(...v);
    function strip(y, v) { const m = Math.max(...v.map(Math.abs), 1e-12), u = Math.min(1, m / 0.05); v.forEach((k, i) => { const h = 34 * Math.abs(k) / m * u; S('rect', { x: 330 + i * 40, y: k > 0 ? y - h : y, width: 34, height: Math.max(1, h), rx: 3, fill: k > 0 ? C.blue : C.orange }, g); }); S('path', { d: 'M326 ' + y + ' H808', stroke: C.mute, 'stroke-width': 2 }, g); }
    function draw() {
      const L = +I[0].value, w = +I[1].value; let x = X0; for (let l = 0; l < L; l++) { const f = W[l].map(r => Math.tanh(w * r.reduce((s, k, i) => s + k * x[i], 0))); x = skip ? f.map((k, i) => k + x[i]) : f; }
      const n = len(x), m = n < 1e-9 ? 0 : x.reduce((s, k, i) => s + k * X0[i], 0) / n / len(X0); g.textContent = ''; B.forEach((b, i) => b.classList.toggle('primary', !!i === skip)); T(g, 300, 78, 'the message', 24, C.ink, RIGHT); strip(70, X0); T(g, 300, 148, L + (L > 1 ? ' layers' : ' layer'), 24, C.mute, RIGHT); range(L).forEach(i => S('rect', { x: 330 + i * 480 / L, y: 128, width: Math.max(4, 480 / L - 4), height: 26, rx: 4, fill: C.dark, opacity: 0.75 }, g)); T(g, 300, 228, 'what comes out', 24, C.ink, RIGHT); strip(220, x);
      T(g, 480, 325, 'how well the two match: ' + (Math.abs(m) < 0.005 ? 0 : m).toFixed(2).replace('-', '−') + ' of 1', 27, m > 0.7 ? C.green : C.orange, BOLD);
      say(skip ? (w < 0.02 ? 'With weights of zero, every layer adds nothing, and the message arrives unchanged.' : m > 0.7 ? 'Every layer adds only a change, so the message can still be read. Make the weights larger, or go back to the plain stack.' : 'The layers have added so much that the message is hard to find.') : (w < 0.02 ? 'With weights of zero, a plain stack passes on nothing at all. Switch to the path around.' : 'Every layer builds a new message from random weights. Switch to the path around.'));
    }
    draw(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
