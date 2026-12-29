// Pictures for "GPT-2 small, assembled". One diagram, after the lab's pre-norm decoder, with parts that light up. The sizes are from chapter 2, sections 10, 14 and 15.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const all = l => Promise.all(l), rnd = n => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1, LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RIGHT = Object.assign({}, BOLD, { 'text-anchor': 'end' });
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const head = (x, y, up) => ' M' + x + ' ' + y + ' m-9 ' + (up ? 10 : -10) + ' l9 ' + (up ? -10 : 10) + ' l9 ' + (up ? 10 : -10);
  const box = (par, x, y, w, h, t, c, size, ink) => { const g = G(par, x, y); S('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill: '#fff' }, g); g.r = S('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill: c }, g); g.t = T(g, 0, (size || 21) / 3, t, size || 21, ink || '#fff', BOLD); g.dim = o => { g.r.setAttribute('opacity', o); g.t.setAttribute('fill', o < 1 ? '#6b6455' : ink || '#fff'); }; return g; };
  const plus = (par, x, y) => { const g = G(par, x, y); S('circle', { r: 15, fill: '#fff' }, g); S('circle', { r: 15, fill: 'none', stroke: C.ink, 'stroke-width': 3 }, g); S('path', { d: 'M-7 0 H7 M0 -7 V7', stroke: C.ink, 'stroke-width': 4 }, g); return g; };
  const strip = (par, x, y, cs, w) => { const g = G(par, x, y); w = w || 15; cs.forEach((c, k) => range(8).forEach(i => S('rect', { x: (i - 4) * w, y: -13, width: w - 2, height: 26, rx: 3, fill: c, opacity: (0.4 + 0.6 * rnd(i * 5 + k * 3 + 1)) * (k ? 0.45 : 1) }, g))); return g; };

  // ---- the machine: the stream goes up at x = 250, and each part sits on a branch beside it ----
  const X = 250;
  function machine(svg, lit) {
    const g = G(svg), P = {}; line(g, 'M' + X + ' 478 V58' + head(X, 58, true), C.blue, 9);
    range(3).forEach(i => S('rect', { x: 200 + (3 - i) * 7, y: 182 - (3 - i) * 7, width: 380, height: 214, rx: 16, fill: '#fff', stroke: '#cbbf9f', 'stroke-width': 2 }, g)); P.layer = G(g); S('rect', { x: 200, y: 182, width: 380, height: 214, rx: 16, fill: '#fff', stroke: '#b9a97f', 'stroke-width': 3 }, P.layer); line(P.layer, 'M' + X + ' 396 V182', C.blue, 9);
    const wire = y => line(g, 'M' + X + ' ' + (y + 34) + ' H295 V' + y + ' H545 V' + (y - 36) + ' H' + (X + 24) + ' m9 -9 l-9 9 l9 9', C.mute, 4); [347, 248].forEach(wire); P.low = G(g);
    const branch = (y, name, t, c) => { S('circle', { cx: X, cy: y + 34, r: 7, fill: C.ink }, g); P[name + 'norm'] = box(g, 340, y, 64, 36, 'norm', C.purple, 18); P[name] = box(g, 460, y, 150, 40, t, c, 21); P[name + 'add'] = plus(g, X, y - 36); };
    branch(347, 'attn', 'attention', C.orange); branch(248, 'ffn', 'feed-forward', C.green); P.times = T(g, 400, 150, '12 layers', 22, C.mute, LEFT);
    P.token = box(g, X, 506, 110, 40, 'cat', C.gold, 24, C.ink); P.emb = box(g, X, 452, 200, 34, 'embedding table', C.blue, 20); P.pos = box(g, 440, 422, 120, 32, 'position', C.gold, 20, C.ink); line(g, 'M378 422 H' + (X + 24) + ' m9 -9 l-9 9 l9 9', C.mute, 4); P.posadd = plus(g, X, 422);
    P.fnorm = box(g, X, 143, 150, 30, 'final norm', C.purple, 19); P.score = box(g, X, 104, 200, 30, 'embedding table', C.blue, 19); P.soft = box(g, X, 40, 130, 32, 'softmax', C.dark, 20);
    const names = ['token', 'emb', 'pos', 'attnnorm', 'attn', 'ffnnorm', 'ffn', 'fnorm', 'score', 'soft']; P.all = names; const show = n => names.forEach(k => P[k].dim(!n || n.includes(k) ? 1 : 0.35)); show(lit); P.g = g; P.show = show;
    P.on = async n => { const k = P[n]; k.dim(1); await pulse(k, 450); };
    const side = G(svg); P.say = (...ls) => { side.textContent = ''; ls.forEach((l, i) => T(side, 780, 215 + i * 40, l, Math.min(i ? 24 : 29, 560 / l.length), i ? C.mute : C.ink, BOLD)); fade(hide(side), 1, 250).catch(() => {}); }; P.side = side; return P;
  }
  const go = async (v, pts, ms) => { for (const [x, y] of pts) await fly(v, x, y, ms || 330); };

  picture('one-stack', (p, svg) => {
    const stack = (x, t, names) => { const g = G(svg, x, 0); T(g, 0, 38, t, 27, C.ink, BOLD); g.l = range(3).map(i => { const b = G(g, 0, 370 - i * 130); S('rect', { x: -130, y: -55, width: 260, height: 108, rx: 14, fill: '#fff' }, b); b.p = names.map(([n, c], k) => box(b, 0, (names.length - 1) * 17 - k * 34, 235, 30, n, c, 18)); return b; }); return g; };
    const E = hide(stack(230, 'encoder', [['self-attention', C.orange], ['feed-forward', C.green]])), D = hide(stack(700, 'decoder', [['causal self-attention', C.orange], ['reads the encoder', C.blue], ['feed-forward', C.green]])), wires = hide(G(svg)); range(3).forEach(i => line(wires, 'M370 ' + (370 - i * 130) + ' H555 m-11 -9 l11 9 l-11 9', C.blue, 5));
    return {
      async two() { await fade(E, 1, 300); await wait(900); T(E, 0, 470, 'reads the source sentence', 23, C.mute, BOLD); await fade(D, 1, 300); fade(wires, 1, 400).catch(() => {}); await wait(700); p.t = T(D, 0, 470, 'writes the target', 23, C.mute, BOLD); },
      async remove() { fade(wires, 0, 300).catch(() => {}); await all([fly(E, -320, 0, 700), fade(E, 0, 700), ...D.l.map(b => fade(b.p[1], 0, 500))]); },
      async left() { D.l.forEach(b => { put(b.p[0], 0, 19); put(b.p[2], 0, -19); }); if (p.t) p.t.textContent = ''; await fly(D, 480, 0, 700); T(D, 0, 470, 'a language model', 28, C.ink, BOLD); },
      async prompt() { await clear(svg); const W = ['The', 'cat', 'sat', 'on', 'the'], c = W.map((w, i) => chip(svg, 190 + i * 145, 300, w, { size: 32, w: 122, stroke: '#cbbf9f', fill: i > 3 ? C.gold : '#fff' })); T(svg, 407, 385, 'the prompt', 27, C.mute, BOLD); line(svg, 'M135 348 V358 H680 V348', C.mute, 3); for (const i of [3, 2, 1, 0]) { const a = c[i].pos.x, b = c[4].pos.x, h = 40 + (b - a) * 0.3; line(svg, 'M' + a + ' 268 C' + a + ' ' + (268 - h) + ' ' + b + ' ' + (268 - h) + ' ' + b + ' 268', C.orange, 5); await wait(180); } T(svg, 770, 385, 'reads it', 27, C.orange, BOLD); },
    };
  });

  picture('gpt2-in', (p, svg) => {
    const m = machine(svg, ['token']); m.say('GPT-2 small');
    return {
      async look() { m.token.setAttribute('opacity', 1); await m.on('emb'); m.say('a row of the table', '50,257 rows', '768 numbers in each'); p.v = strip(svg, 780, 345, [C.blue], 20); await pop(p.v, 300); },
      async place() { await m.on('pos'); m.say('plus a row for the position', '1,024 rows', '768 numbers in each'); const q = strip(svg, 780, 390, [C.gold], 20); await pop(q, 250); await fly(q, 780, 345, 400); q.remove(); p.v.remove(); p.v = strip(svg, 780, 345, [C.blue, C.gold], 20); await wait(500); await fly(p.v, X, 398, 800, { s: 0.6 }); },
    };
  });

  picture('gpt2-layer', (p, svg) => {
    const m = machine(svg, []), v = strip(m.low, X, 400, [C.blue, C.gold], 11); let b;
    return {
      async splits() { m.say('one copy goes around', 'the other takes the branch'); await fly(v, X, 381, 300); b = strip(m.low, X, 381, [C.blue, C.gold], 9); await all([go(b, [[290, 365]], 500), fly(v, X, 340, 500)]); },
      async norm() { m.on('attnnorm').catch(() => {}); m.say('the norm fixes its size', 'the stream is not touched'); await go(b, [[340, 347]], 400); },
      async attend() { m.on('attn').catch(() => {}); m.say('attention', '12 heads of size 64', 'under the causal mask'); await go(b, [[460, 347]], 500); },
      async add() { b.remove(); b = strip(m.low, 545, 347, [C.orange], 9); m.say('add'); await go(b, [[545, 311], [X, 311]], 350); b.remove(); v.remove(); p.v = strip(m.low, X, 311, [C.blue, C.gold, C.orange], 11); await pulse(m.attnadd, 300); },
      async second() { const c = strip(m.low, X, 282, [C.blue, C.gold, C.orange], 9); fly(p.v, X, 245, 500).catch(() => {}); m.on('ffnnorm').catch(() => {}); await go(c, [[340, 248]], 450); m.on('ffn').catch(() => {}); m.say('the feed-forward network', '768 to 3,072', 'and back to 768'); await go(c, [[460, 248]], 400); c.remove(); p.c = strip(m.low, 545, 248, [C.green], 9); },
      async write() { await go(p.c, [[545, 212], [X, 212]], 330); p.c.remove(); p.v.remove(); p.v = strip(m.low, X, 212, [C.blue, C.orange, C.green], 11); m.say('one layer'); await fly(p.v, X, 172, 500); },
    };
  });

  picture('gpt2-stack', (p, svg) => {
    const L = range(12).map(i => { const g = G(svg, 330, 478 - i * 38); S('rect', { x: -170, y: -16, width: 340, height: 32, rx: 8, fill: '#fff', stroke: '#cbbf9f', 'stroke-width': 2 }, g); T(g, -150, 7, String(i + 1), 19, C.mute, LEFT); g.a = S('rect', { x: 20, y: -10, width: 60, height: 20, rx: 5, fill: C.orange, opacity: 0.3 }, g); g.f = S('rect', { x: 90, y: -10, width: 60, height: 20, rx: 5, fill: C.green, opacity: 0.3 }, g); return g; }); line(svg, 'M280 512 V30' + head(280, 30, true), C.blue, 8); const n = T(svg, 740, 200, '12 layers', 36, C.ink, BOLD), v = strip(svg, 280, 505, [C.blue], 11);
    return {
      async climb() { n.textContent = 'layer 1'; for (const [i, g] of L.entries()) { await fly(v, 280, g.pos.y, 170); g.a.setAttribute('opacity', 1); g.f.setAttribute('opacity', 1); n.textContent = 'layer ' + (i + 1); await wait(110); } await fly(v, 280, 26, 250); n.textContent = '12 layers'; },
      async shape() { for (const [i, t] of ['768 in', '768 out'].entries()) { const y = i ? 290 : 380; const s = strip(svg, 700, y, [C.blue, C.orange, C.green], 22); await pop(s, 250); T(svg, 805, y + 9, t, 26, C.ink, LEFT); } line(svg, 'M700 355 V318' + head(700, 318, true), C.mute, 5); },
    };
  });

  picture('gpt2-out', (p, svg) => {
    const m = machine(svg, []), v = strip(m.low, X, 172, [C.blue, C.orange, C.green], 11), B = [0.09, 0.05, 0.42, 0.12, 0.07, 0.03, 0.15, 0.07], bars = G(svg), X2 = i => 660 + i * 34;
    return {
      async last() { m.on('fnorm').catch(() => {}); m.say('the final norm'); await fly(v, X, 143, 600); },
      async scores() { m.on('score').catch(() => {}); await fly(v, X, 104, 600); m.side.textContent = ''; p.l = T(bars, 780, 470, 'a score for each of 50,257 entries', 21, C.mute, BOLD); T(bars, 940, 415, '…', 32, C.mute, BOLD); p.r = B.map((b, i) => S('rect', { x: X2(i) - 13, width: 26, y: 420 - 130 - 40 * Math.log(b / 0.42), height: 0, rx: 4, fill: C.blue }, bars)); await tween(700, k => p.r.forEach((r, i) => { const h = (190 + 45 * Math.log(B[i] / 0.42)) * k; r.setAttribute('height', h); r.setAttribute('y', 420 - h); })); },
      async soft() { m.on('soft').catch(() => {}); fly(v, X, 50, 500).then(() => fade(v, 0, 200)).catch(() => {}); const a = p.r.map(r => +r.getAttribute('height')); await tween(800, k => p.r.forEach((r, i) => { const h = a[i] + (420 * B[i] * 1.2 - a[i]) * k; r.setAttribute('height', h); r.setAttribute('y', 420 - h); })); p.l.textContent = 'a probability for each of them'; },
      async pick() { p.r[2].setAttribute('fill', C.orange); p.k = chip(svg, X2(2), 190, 'sat', { size: 26, w: 90, fill: C.orange, ink: '#fff' }); await pop(p.k, 300); },
      async append() { await clear(svg); ['The', 'cat'].forEach((w, i) => chip(svg, 230 + i * 170, 420, w, { size: 34, w: 140, stroke: '#cbbf9f' })); const k = chip(svg, 480, 130, 'sat', { size: 34, w: 140, fill: C.orange, ink: '#fff' }), b = box(svg, 480, 270, 300, 90, 'GPT-2 small', C.dark, 32); await wait(400); await fly(k, 760, 130, 400); await fly(k, 760, 420, 600); await fly(k, 570, 420, 400); line(svg, 'M480 385 V325' + head(480, 325, true), C.mute, 6); await pulse(b, 500); await pop(chip(svg, 480, 130, 'on', { size: 34, w: 140, fill: C.orange, ink: '#fff' }), 300); },
    };
  });

  // ---- the share of each part, drawn to size ----
  picture('gpt2-count', (p, svg) => {
    const W = 800, x0 = 80, g = G(svg); S('rect', { x: x0, y: 200, width: W, height: 120, rx: 10, fill: '#fff', stroke: '#cbbf9f', 'stroke-width': 3 }, g); const t = T(g, 480, 160, 'all the parameters', 27, C.mute, BOLD);
    const seg = async (a, w, c) => { const r = S('rect', { x: x0 + W * a, y: 200, width: 0, height: 120, fill: c }, g); await tween(700, k => r.setAttribute('width', W * w * k)); };
    return {
      async layers() { await seg(0, 0.6835, C.green); T(g, x0 + 273, 254, 'the 12 layers', 28, '#fff', BOLD); T(g, x0 + 273, 292, '68%', 30, '#fff', BOLD); },
      async table() { await seg(0.6835, 0.3102, C.blue); T(g, x0 + 671, 254, 'embedding table', 25, '#fff', BOLD); T(g, x0 + 671, 292, '31%', 30, '#fff', BOLD); T(g, x0 + W, 350, 'position vectors: under 1%', 21, C.mute, RIGHT); },
      async total() { t.textContent = ''; const n = T(svg, 480, 120, '', 50, C.ink, BOLD); await tween(1200, k => { n.textContent = Math.round(124439808 * k).toLocaleString('en-US'); }); T(svg, 480, 440, 'about 124 million', 30, C.ink, BOLD); },
      async again() { await clear(svg); const m = machine(svg, []); for (const [n, t] of [['emb', 'an embedding'], ['pos', 'plus a position'], ['attn', '12 layers of attention'], ['ffn', 'and a feed-forward network'], ['fnorm', 'a final norm'], ['score', 'a score for every token']]) { m.on(n).catch(() => {}); m.say(t); await wait(1150); } },
      async next() { await clear(svg); T(svg, 480, 60, 'one token', 27, C.ink, BOLD); const c = range(150).map(i => S('circle', { cx: 144 + (i % 25) * 28, cy: 130 + Math.floor(i / 25) * 44, r: 9, fill: C.mute, opacity: 0.3 }, svg)); await wait(300); for (let r = 0; r < 6; r++) { c.slice(r * 25, r * 25 + 25).forEach(e => { e.setAttribute('fill', C.green); e.setAttribute('opacity', 0.9); }); await wait(200); } T(svg, 480, 440, 'every parameter, for every token', 28, C.ink, BOLD); },
    };
  });

  // ---- click a part: its size in GPT-2 small, or in Qwen3-4B ----
  const PARTS = {
    token: [['one token', 'its id is a row number'], ['one token', 'its id is a row number']], emb: [['the embedding table', '50,257 × 768', '38,597,376 parameters'], ['the embedding table', '151,936 × 2,560', '389 million parameters']],
    pos: [['the position vectors', '1,024 × 768', '786,432 parameters'], ['no position vectors', 'RoPE turns queries and', 'keys inside attention']], attnnorm: [['LayerNorm', 'a scale and a shift', '1,536 parameters'], ['RMSNorm', 'only a scale', '2,560 parameters']],
    attn: [['attention', '12 heads of size 64', '2,362,368 parameters'], ['attention', '32 query heads of size 128', '8 key/value heads, shared', '26,214,400 parameters']], ffnnorm: [['LayerNorm', 'a scale and a shift', '1,536 parameters'], ['RMSNorm', 'only a scale', '2,560 parameters']],
    ffn: [['the feed-forward network', '768 to 3,072 to 768', 'two matrices, GELU', '4,722,432 parameters'], ['the feed-forward network', '2,560 to 9,728 to 2,560', 'three matrices, SwiGLU', '74,711,040 parameters']], fnorm: [['the final norm', '1,536 parameters'], ['the final norm', '2,560 parameters']],
    score: [['the output layer', 'the embedding table again', 'no new parameters'], ['the output layer', 'the embedding table again', 'no new parameters']], soft: [['softmax', '50,257 probabilities', 'no parameters'], ['softmax', '151,936 probabilities', 'no parameters']],
  };
  picture('gpt2-yourself', (p, svg) => {
    const m = machine(svg), bx = p.frame.appendChild(el('div', 'play', '<button>GPT-2 small</button><button>Qwen3-4B</button>')), B = [...bx.querySelectorAll('button')], tot = T(svg, 780, 445, '', 22, C.ink, BOLD); let big = 0, sel = 'emb'; bx.style.cssText = 'left:64%;top:87%';
    const draw = () => { B.forEach((b, i) => b.classList.toggle('primary', i === big)); m.show([sel]); m.say(...PARTS[sel][big]); m.times.textContent = big ? '36 layers' : '12 layers'; tot.textContent = big ? '4,022,468,096 in all' : '124,439,808 in all'; if (big) m.pos.dim(0.15); p.caption.innerHTML = '<p>' + (big ? 'The same shape in a later model. The sizes grew, and three parts were swapped: the norm, the position and the feed-forward network.' : 'Click any part of the model to see its size.') + '</p>'; };
    B.forEach((b, i) => { b.style.cssText = 'font:600 18px system-ui,sans-serif;min-height:44px'; b.onclick = () => { b.blur(); big = i; draw(); }; });
    m.all.forEach(n => { const k = m[n]; k.style.cursor = 'pointer'; k.setAttribute('tabindex', '0'); k.setAttribute('role', 'button'); k.setAttribute('aria-label', PARTS[n][0][0]); const f = () => { sel = n; draw(); }; k.addEventListener('click', f); k.addEventListener('keydown', e => { if (e.key === 'Enter') f(); }); });
    draw(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
