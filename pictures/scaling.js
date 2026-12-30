// Pictures for "A larger model, or more text?". The numbers are from chapter 3, section 5, "Scaling laws".
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const all = l => Promise.all(l), LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RED = '#b3372a';
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par);
  const rise = (b, base, h, ms) => { const a = +b.getAttribute('height'); return tween(ms || 700, k => { const n = Math.max(0, a + (h - a) * k); b.setAttribute('height', n); b.setAttribute('y', base - n); }); };
  const draw = (l, P, ms) => tween(ms, k => l.setAttribute('d', 'M' + P.slice(0, 2 + Math.round((P.length - 2) * k)).map(q => q.map(v => v.toFixed(1))).join(' L')));
  const upright = (par, x, y, t) => T(par, x, y, t, 27, C.mute, Object.assign({ transform: 'rotate(-90 ' + x + ' ' + y + ')' }, BOLD)), axes = (g, a, b) => { line(g, 'M130 50 V420 H890', C.mute, 4); upright(g, 88, 235, a); T(g, 510, 505, b, 27, C.mute, BOLD); };
  // A model is a square, a text is a row of tokens under it.
  const model = (par, x, y, s, c) => { const g = G(par, x, y); box(g, -s / 2, -s / 2, s, s, c); return g; };

  picture('straight-line', (p, svg) => {
    const g = G(svg), a = model(g, 270, 170, 170, C.purple), b = model(g, 690, 170, 80, C.purple), t = [box(g, 215, 320, 110, 44, C.blue), box(g, 505, 320, 370, 44, C.blue)]; T(g, 480, 45, 'the same compute', 30, C.mute, BOLD); T(g, 270, 410, 'large model, less text', 28, C.ink, BOLD); T(g, 690, 410, 'small model, more text', 28, C.ink, BOLD); const X = i => 200 + i * 125, Y = i => 110 + i * 48;
    return {
      async choice() { await pulse(a, 450); await pulse(b, 450); T(g, 480, 260, 'or', 40, C.orange, BOLD); }, async dots() { await clear(svg); axes(svg, 'loss', 'parameters'); for (const i of range(4)) { T(svg, X(i), 458, ['1×', '10×', '100×', '1,000×'][i], 26, C.ink, BOLD); } for (const i of range(4)) { await pop(hide((() => { const h = G(svg, X(i), Y(i) + [4, -7, 6, -3][i]); S('circle', { r: 15, fill: C.purple }, h); return h; })()), 300); await wait(330); } },
      async line() { await draw(line(svg, '', C.orange, 7), [[X(-0.4), Y(-0.4)], [X(3.3), Y(3.3)]].flatMap(([x, y], i, l) => i ? range(20).map(k => [l[0][0] + (x - l[0][0]) * k / 19, l[0][1] + (y - l[0][1]) * k / 19]) : []), 1500); T(svg, 640, 130, 'a power law', 34, C.orange, BOLD); },
      async extend() { const l = line(svg, 'M' + X(3.3) + ' ' + Y(3.3) + ' L' + X(5) + ' ' + Y(5), C.orange, 7); l.setAttribute('stroke-dasharray', '16 12'); await show(l, 900); const h = G(svg, X(5), Y(5)); S('circle', { r: 18, fill: 'none', stroke: C.green, 'stroke-width': 7 }, h); await pop(hide(h), 350); T(svg, X(5), 458, '100,000×', 26, C.green, BOLD); },
    };
  });

  picture('doublings', (p, svg) => {
    const g = G(svg), X = i => 170 + i * 88, L = i => 3 * Math.pow(0.95, i), Y = v => 440 - (v - 1.8) * 280, dot = async i => { const h = G(g, X(i), Y(L(i))); S('circle', { r: 14, fill: C.orange }, h); await pop(hide(h), 250); }; line(g, 'M110 60 V440 H920', C.mute, 4); upright(g, 70, 250, 'loss'); T(g, 510, 525, 'times the parameters', 26, C.mute, BOLD); const tick = i => T(g, X(i), 480, i ? 2 ** i + '×' : '1×', 25, C.ink, BOLD); tick(0); dot(0); T(g, X(0), Y(3) - 25, '3.00', 30, C.ink, BOLD);
    return { async first() { await wait(1400); for (const [i, v] of [[1, '2.85'], [2, '2.71']]) { tick(i); await dot(i); T(g, X(i), Y(L(i)) - 25, v, 30, C.ink, BOLD); await wait(1500); } }, async price() { for (const i of range(6)) { tick(i + 3); await dot(i + 3); await wait(450); } T(g, X(8), Y(L(8)) - 27, '2.00', 32, C.green, BOLD); } };
  });

  picture('same-compute', (p, svg) => {
    const g = G(svg), put1 = async (x, s, n, w, t, c) => { const m = model(g, x, 200, s, c); await pop(hide(m), 350); s > 200 ? T(g, x, 213, n, 40, '#fff', BOLD) : T(g, x, 125, n, 36, c, BOLD); await wait(1000); const b = box(g, x - 180, 340, 1, 50, C.blue); await tween(700, k => b.setAttribute('width', w * k)); T(g, x, 430, t, 27, C.blue, BOLD); return m; }; T(g, 480, 45, 'the same compute', 30, C.mute, BOLD); let A, B;
    return { async big() { A = await put1(250, 230, '280 billion', 80, '300 billion tokens', C.purple); }, async small() { B = await put1(710, 115, '70 billion', 360, '1.4 trillion tokens', C.purple); }, async winner() { B.firstChild.setAttribute('fill', C.green); T(g, 710, 490, 'better', 36, C.green, BOLD); await pulse(B, 500); T(g, 250, 490, 'under-trained', 32, RED, BOLD); },
      async rule() { await clear(svg); model(svg, 200, 230, 90, C.purple); T(svg, 200, 320, '1 parameter', 28, C.purple, BOLD); for (const i of range(20)) { box(svg, 350 + (i % 10) * 54, 175 + Math.floor(i / 10) * 64, 46, 52, C.blue, { rx: 7 }); await wait(70); } T(svg, 620, 350, '20 training tokens', 34, C.blue, BOLD); await wait(3000); T(svg, 480, 470, 'Chinchilla', 44, C.ink, BOLD); } };
  });

  picture('loss-parts', (p, svg) => {
    const g = G(svg), base = 440, x = 160, w = 170, P = [[150, C.dark, 'the entropy of language'], [110, C.purple, 'the model is too small'], [110, C.blue, 'too little text']]; T(g, x + w / 2, 485, 'the loss', 30, C.ink, BOLD); line(g, 'M110 ' + base + ' H380', C.mute, 4); let y = base; const B = [], N = [];
    const part = async i => { const [h, c, t] = P[i], b = box(g, x, y, w, 0, c, { rx: 5 }); y -= h; await tween(700, k => { b.setAttribute('height', (h - 4) * k); b.setAttribute('y', y + h - (h - 4) * k); }); B.push(b); N.push(T(g, x + w + 35, y + h / 2 + 10, t, 31, c, LEFT)); };
    return { floor: () => part(0), model: () => part(1), data: () => part(2), async hundred() { await clear(svg); T(svg, 480, 60, '100 times the budget', 34, C.ink, BOLD); const m = model(svg, 230, 240, 70, C.purple), t = box(svg, 450, 215, 32, 50, C.blue); await wait(1800); await tween(1200, k => PLAY.film.put(m, null, null, 1 + 1.81 * k)); T(svg, 230, 400, '7.9 times', 36, C.purple, BOLD); await tween(1200, k => t.setAttribute('width', 32 * (1 + 11.6 * k))); T(svg, 650, 400, '12.6 times', 36, C.blue, BOLD); T(svg, 230, 440, 'the parameters', 26, C.mute, BOLD); T(svg, 650, 440, 'the tokens', 26, C.mute, BOLD); } };
  });

  picture('law-limits', (p, svg) => {
    let g = G(svg); axes(g, '', 'compute'); const loss = range(50).map(i => [140 + i * 14.5, 130 + i * 4.6]), skill = range(50).map(i => [140 + i * 14.5, 405 - 300 / (1 + Math.exp(-(i - 34) * 0.75))]);
    return {
      async jump() { const a = line(g, '', C.orange, 7), b = line(g, '', C.green, 7); all([draw(a, loss, 2600), draw(b, skill, 2600)]).catch(() => {}); T(g, 230, 110, 'loss', 30, C.orange, BOLD); await wait(2700); T(g, 790, 90, 'a skill', 30, C.green, BOLD); },
      async data() { await clear(svg); g = G(svg); axes(g, 'loss', 'compute'); const f = d => range(50).map(i => [150 + i * 14.5, 100 + d + 230 * (1 - Math.exp(-i / 20))]); await draw(line(g, '', C.orange, 7), f(0), 900); T(g, 560, 215, 'the old data', 28, C.orange, LEFT); const l = line(g, '', C.green, 7); await tween(1300, k => l.setAttribute('d', 'M' + f(70 * k).join(' L'))); T(g, 175, 400, 'spam and repeats removed', 28, C.green, LEFT); },
      async flat() { await clear(svg); g = G(svg); axes(g, 'loss', 'size of the model, at the same compute'); const X = z => 510 + z * 95, F = z => 330 - 26 * z * z * (1 - 0.02 * z); await draw(line(g, '', C.purple, 8), range(61).map(i => -3 + i / 10).map(z => [X(z), F(z)]), 1400); for (const [z, t] of [[-1, 'half'], [0, 'the best size'], [1, 'twice']]) { S('circle', { cx: X(z), cy: F(z), r: 13, fill: z ? C.orange : C.green }, g); T(g, X(z) + z * 55, 385, t, 27, z ? C.orange : C.green, BOLD); } },
    };
  });

  picture('serve-cost', (p, svg) => {
    const g = G(svg); T(g, 60, 60, 'the larger model', 30, C.purple, LEFT); T(g, 60, 300, 'the smaller one, trained for longer', 30, C.green, LEFT); const tr = (y, w, c) => { box(g, 60, y, w, 60, c); T(g, 60 + w / 2, y + 39, 'training', 25, '#fff', BOLD); return 60 + w + 8; }, req = async (x, y, w, n) => { for (const i of range(n)) { box(g, x + i * (w + 5), y, w, 60, C.orange, { rx: 5 }); await wait(60); } };
    return {
      async serve() { await req(tr(85, 170, C.purple), 85, 40, 14); T(g, 560, 185, 'requests', 27, C.orange, BOLD); }, async longer() { const x = tr(325, 260, C.green); await wait(900); await req(x, 325, 18, 14); T(g, 500, 425, 'requests', 27, C.orange, BOLD); },
      async gpt() { await clear(svg); T(svg, 480, 60, 'GPT-2 small, by the rule', 32, C.mute, BOLD); T(svg, 260, 210, '124 million', 46, C.purple, BOLD); T(svg, 260, 250, 'parameters', 26, C.mute, BOLD); T(svg, 480, 215, '× 20', 40, C.ink, BOLD); await wait(3000); await show(T(svg, 720, 210, '2.5 billion', 46, C.blue, BOLD)); T(svg, 720, 250, 'tokens', 26, C.mute, BOLD); await wait(2400); T(svg, 480, 400, 'many recent small models: far more', 30, C.green, BOLD); },
      async recap() { await clear(svg); for (const [x, s, w, c, t] of [[270, 180, 90, RED, 'under-trained'], [690, 90, 370, C.green, 'trained on more text']]) { model(svg, x, 170, s, C.purple); const b = box(svg, x - 185, 300, 1, 48, C.blue); await tween(700, k => b.setAttribute('width', w * k)); T(svg, x, 410, t, 31, c, BOLD); await wait(900); } },
      async next() { await clear(svg); for (const [i, s] of [36, 64, 104].entries()) { const h = model(svg, 170 + i * 150, 300 - s / 2, s, C.purple); await pop(hide(h), 300); } line(svg, 'M560 250 H680 m-16 -14 l16 14 l-16 14', C.mute, 7); chip(svg, 810, 250, 'a recipe', { size: 38, w: 220, fill: C.green, ink: '#fff' }); T(svg, 310, 380, 'small runs', 30, C.ink, BOLD); },
    };
  });

  // ---- the viewer moves the model size at a fixed budget. With the chapter's exponents, the loss above the
  // entropy of language is (b x^-a + a x^b) / (a + b) times its lowest value, x being the size over the best size. ----
  picture('split-a-budget', (p, svg) => {
    const g = G(svg), a = 0.34, b = 0.28, F = x => (b * x ** -a + a * x ** b) / (a + b), bx = p.frame.appendChild(el('div', 'play', '<label>The size of the model <input type="range" min="-30" max="30" step="1" value="20"></label> <button>100 times the budget</button>')), I = bx.querySelector('input'), B = bx.querySelector('button'), say = t => { p.caption.innerHTML = '<p>' + t + '</p>'; }; let big = false;
    bx.style.cssText = 'left:3%;right:3%;top:88%;font:18px system-ui,sans-serif'; I.style.cssText = 'vertical-align:middle;width:300px;min-height:28px'; B.style.cssText = 'font:600 17px system-ui,sans-serif;min-height:42px;margin-left:12px'; I.oninput = () => draw1(); B.onclick = () => { B.blur(); big = !big; draw1(); };
    const num = v => v >= 1e12 ? (v / 1e12).toPrecision(2) + ' trillion' : v >= 1e9 ? (v >= 1e10 ? String(+(v / 1e9).toPrecision(2)) : (v / 1e9).toFixed(1)) + ' billion' : +(v / 1e6).toPrecision(3) + ' million';
    function draw1() {
      const z = I.value / 10, x = 2 ** z, N = 124e6 * (big ? 100 ** 0.45 : 1) * x, D = 2.48e9 * (big ? 100 ** 0.55 : 1) / x, more = (F(x) - 1) * 100, X = u => 480 + u * 135, Y = f => 285 - (f - 1) * 830; g.textContent = ''; B.style.background = big ? C.green : ''; B.style.color = big ? '#fff' : ''; B.setAttribute('aria-pressed', big);
      line(g, 'M' + range(61).map(i => -3 + i / 10).map(u => X(u) + ' ' + Y(F(2 ** u))).join(' L'), C.mute, 6); S('circle', { cx: X(0), cy: Y(1), r: 10, fill: C.green }, g); T(g, X(0), Y(1) + 38, 'the best split', 25, C.green, BOLD); S('circle', { cx: X(z), cy: Y(F(x)), r: 16, fill: C.orange }, g); T(g, 480, 45, 'loss above the entropy of language: ' + (more < 0.05 ? 'the lowest' : '+' + more.toFixed(more < 10 ? 1 : 0) + '%'), 29, C.ink, BOLD);
      for (const [x1, v, t, c] of [[170, num(N), 'parameters', C.purple], [480, num(D), 'training tokens', C.blue], [800, String(D / N >= 10 ? Math.round(D / N) : (D / N).toFixed(1)), 'tokens per parameter', C.orange]]) { T(g, x1, 400, v, 38, c, BOLD); T(g, x1, 438, t, 25, C.mute, BOLD); }
      say(z > 1.2 ? 'A large model on too little text: it is under-trained.' : z < -1.2 ? 'A small model on a lot of text: it is too small to represent it.' : 'Near the best split the curve is flat. Twice or half the size loses little.');
    }
    draw1(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
