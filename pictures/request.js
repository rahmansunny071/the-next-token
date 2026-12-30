// Pictures for "One request, two phases", and the small kit that the other inference pictures use, PLAY.film.run.
// The example "The capital of France is" and its passes are from chapter 7, section 1.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const TRACK = '#e9dcc0', PINK = '#f0c2b8', MINT = '#a9d3c3', SKY = '#dbe5f3', SAND = '#f3d9a0', GREY = '#8d97ab', PLUM = '#7a4fa3';
  const cap = (g, x, y, t, c = C.ink, s = 34, a = BOLD) => { const h = G(g); T(h, x, y, t, s, c, a); return show(h); };
  // What one token leaves in the cache: a key and a value. x, y is the top left corner, s the size.
  const kv = (g, x, y, s = 40, c) => { const h = G(g, x, y); box(h, 0, 0, s, s, c || C.gold, { rx: 5 }); box(h, s * .18, s * .2, s * .64, s * .22, C.dark, { rx: 2 }); box(h, s * .18, s * .58, s * .64, s * .22, C.green, { rx: 2 }); return h; };
  // Words in boxes, one after the other from x.
  const row = (g, words, x, y, o) => { let X = x; return words.map(w => { const c = chip(g, 0, 0, w, Object.assign({ size: 28, stroke: '#cbbf9f' }, o)); put(c, X + c.w / 2, y); X += c.w + 8; return c; }); };
  // The model as a pile of n layers.
  const pile = (g, x, y, w, h, n, c = C.blue) => { const q = G(g), d = h / n; q.rows = range(n).map(i => box(q, x, y + h - (i + 1) * d + 2, w, d - 4, c, { rx: 4 })); return q; };
  // A light that runs up the pile.
  const climb = async (q, ms = 90) => { for (const r of q.rows) { const c = r.getAttribute('fill'); r.setAttribute('fill', C.gold); await wait(ms); r.setAttribute('fill', c); } };
  const block = (g, x, y, w, h, t, c, s = 34, ink = '#fff') => { const q = G(g); box(q, x, y, w, h, c); T(q, x + w / 2, y + h / 2 + s * .35, t, s, ink, BOLD); return q; };
  const person = (par, x, y, s = 1, c = C.orange) => { const g = G(par, x, y, s); S('circle', { cy: -44, r: 27, fill: c }, g); S('path', { d: 'M-44 48 Q-44 -12 0 -12 Q44 -12 44 48 Z', fill: c }, g); return g; };
  PLAY.film.run = { TRACK, PINK, MINT, SKY, SAND, GREY, PLUM, cap, kv, row, pile, climb, block, person };
  const P = ['The', 'capital', 'of', 'France', 'is'], X = i => 100 + i * 118;

  picture('ph-once', (p, svg) => {
    let g = G(svg);
    return {
      async train() { show(block(g, 60, 90, 330, 130, 'training', C.dark, 44)); cap(g, 225, 280, 'once', C.mute, 40); await wait(1500); cap(g, 700, 60, 'inference', C.green, 44); for (const i of range(20)) { pop(hide(chip(g, 510 + (i % 4) * 125, 120 + (i >> 2) * 64, 'request', { size: 24, w: 114, fill: C.green, ink: '#fff' })), 250).catch(() => {}); await wait(180); } },
      async ask() { await clear(svg); g = G(svg); cap(g, 60, 150, 'the prompt', C.mute, 34, LEFT); await wait(300); for (const c of row(g, P, 60, 230, { size: 40, fill: SKY })) { hide(c); } for (const c of [...g.children].slice(1)) { pop(c, 260).catch(() => {}); await wait(330); } },
      async two() { show(block(g, 60, 340, 390, 120, 'prefill', C.blue, 46)); await wait(500); show(block(g, 500, 340, 400, 120, 'decode', C.orange, 46)); },
    };
  });

  picture('ph-prefill', (p, svg) => {
    const g = G(svg), q = pile(g, 50, 130, 590, 220, 6); let toks = [];
    toks = P.map((t, i) => chip(g, X(i), 440, t, { size: 28, fill: SKY, stroke: '#9fb4d3' }));
    return {
      async all() { cap(g, 50, 60, 'prefill', C.blue, 44, LEFT); await wait(2600); await Promise.all(toks.map(t => fly(t, t.pos.x, 385, 500))); await climb(q, 220); },
      async keep() { cap(g, 800, 385, 'keys and values', C.ink, 32); for (const r of range(4)) { range(5).forEach(i => pop(hide(kv(g, 672 + i * 54, 290 - r * 54, 44)), 260).catch(() => {})); await wait(260); } },
      async first() { T(g, X(4), 100, '?', 64, C.orange, BOLD); },
      async out() { [...g.children].filter(e => e.textContent === '?').forEach(e => e.remove()); await climb(q, 90); await pop(hide(chip(g, X(4), 85, 'Paris', { size: 40, fill: C.orange, ink: '#fff' })), 400); },
    };
  });

  picture('ph-decode', (p, svg) => {
    let g = G(svg), q; const kvs = (n) => range(n).forEach(i => range(4).forEach(r => kv(g, 480 + i * 54, 290 - r * 54, 44)));
    const step = (t, n) => { q = pile(g, 90, 130, 250, 220, 6); kvs(n); T(g, 480, 390, 'saved', 32, C.ink, LEFT); return chip(g, 215, 440, t, { size: 34, fill: C.orange, ink: '#fff' }); };
    return {
      async one() { cap(g, 480, 75, 'decode', C.orange, 44, LEFT); const t = step('Paris', 5); await wait(1500); await fly(t, 215, 392, 500); await climb(q, 150); },
      async look() { range(4).forEach(r => arrow(g, 470, 312 - r * 54, 352, 312 - r * 54, C.gold, 5)); await wait(1800); for (const r of range(4)) { pop(hide(kv(g, 480 + 5 * 54, 290 - r * 54, 44, '#f7a35c')), 260).catch(() => {}); await wait(200); } },
      async stop() { pop(hide(chip(g, 215, 85, '.', { size: 44, w: 90, fill: C.orange, ink: '#fff' })), 300).catch(() => {}); await wait(1700); await clear(svg); g = G(svg); cap(g, 480, 75, 'decode', C.orange, 44, LEFT); const t = step('.', 6); await fly(t, 215, 392, 400); await climb(q, 120); await pop(hide(chip(g, 245, 85, 'end of turn', { size: 36, fill: C.dark, ink: '#fff' })), 300); },
      async count() { await clear(svg); g = G(svg); for (const [i, [a, b, c, f]] of [['prefill', 'The capital of France is', 'Paris', C.blue], ['decode', 'Paris', '.', C.orange], ['decode', '.', 'end of turn', C.orange]].entries()) { const y = 110 + i * 140; show(block(g, 380, y - 45, 190, 90, a, f, 38)); const l = chip(g, 180, y, b, { size: 24, fill: SKY }); show(l); arrow(g, 340, y, 372, y, C.mute, 4); arrow(g, 578, y, 625, y, C.mute, 5); const o = chip(g, 0, 0, c, { size: 34, fill: f, ink: '#fff' }); put(o, 640 + o.w / 2, y); pop(hide(o), 300).catch(() => {}); await wait(700); } },
    };
  });

  picture('ph-path', (p, svg) => {
    const g = G(svg), N = [['chat template', C.dark], ['queue', RED], ['prefill', C.blue], ['decode steps', C.orange], ['text, sent', C.green], ['cache freed', C.mute]], at = i => [175 + (i % 3) * 305, 150 + (i > 2) * 190];
    const put1 = async i => { const [x, y] = at(i), [t, c] = N[i]; if (i % 3) arrow(g, x - 168, y, x - 137, y, C.mute, 5); await pop(hide(chip(g, x, y, t, { size: 34, w: 262, fill: c, ink: '#fff' })), 350); };
    return {
      async template() { await put1(0); await wait(900); cap(g, 175, 225, 'text to ids', C.mute, 30); },
      async queue() { await put1(1); for (const i of range(8)) { person(g, 362 + i * 34, 222, .36); await wait(260); } },
      async passes() { await put1(2); await wait(400); line(g, 'M785 185 V240 H175 V292', C.mute, 5); await put1(3); },
      async stream() { await put1(4); const t = T(g, 480, 420, '', 34, C.ink, BOLD); for (const w of ['Paris', 'Paris.']) { await wait(700); t.textContent = w; } },
      async freed() { await put1(5); const l = range(5).map(i => kv(g, 690 + i * 42, 392, 34)); await wait(1500); l.forEach(e => fade(e, .15, 900).catch(() => {})); },
    };
  });

  picture('ph-ends', (p, svg) => {
    const g = G(svg), R = async (i, a, b, c) => { const y = 75 + i * 125; const k = card(g, 50, y - 38, [a], { size: 32, w: 420 }); show(k); await wait(700); await pop(hide(chip(g, 710, y, b, { size: 32, w: 390, fill: c, ink: '#fff' })), 320); };
    return {
      turn: () => R(0, 'Paris.', 'end-of-turn token', C.green),
      limit: () => R(1, 'It lies on the', 'length limit', RED),
      string: () => R(2, 'Paris. ###', 'stop string', C.orange),
      context: () => R(3, 'prompt + answer', 'context full', C.dark),
      async recap() { await clear(svg); const h = G(svg); for (const [i, t] of ['Paris', '.', 'end of turn'].entries()) { const y = 130 + i * 130; show(chip(h, 280, y, t, { size: 40, w: 280, fill: C.orange, ink: '#fff' })); await wait(400); } T(h, 640, 285, '2 decode steps?', 44, C.ink, BOLD); },
      async open() { await clear(svg); const h = G(svg); show(block(h, 80, 130, 360, 130, 'prefill', C.blue, 48)); show(block(h, 520, 130, 360, 130, 'decode', C.orange, 48)); await wait(1500); cap(h, 260, 350, 'one limit', C.blue, 40); cap(h, 700, 350, 'another', C.orange, 40); await wait(800); cap(h, 480, 460, 'why?', C.ink, 54); },
    };
  });

  // ---- the viewer steps through the request ----
  picture('ph-yourself', (p, svg) => {
    const g = G(svg), F = [[P, 'Paris', 'Prefill. All five prompt tokens go in at once.'], [['Paris'], '.', 'Decode step 1. Only the newest token goes in, and it reads what is saved.'], [['.'], 'end of turn', 'Decode step 2. The answer is finished: three tokens, one prefill pass and two decode steps.']]; let k = -1;
    const paint = () => {
      g.replaceChildren(); const q = pile(g, 60, 150, 380, 170, 6, k < 1 ? C.blue : C.orange); T(g, 520, 60, 'saved keys and values', 30, C.mute, LEFT); const n = k < 0 ? 0 : 5 + k; range(n).forEach(i => range(3).forEach(r => kv(g, 520 + i * 54, 270 - r * 54, 44, i === n - 1 && k > 0 ? '#f7a35c' : null)));
      if (k < 0) row(g, P, 60, 400, { fill: SKY, size: 26 }); else { row(g, F[k][0], 60, 370, { fill: SKY, size: 26 }); chip(g, 250, 105, F[k][1], { size: 34, fill: C.orange, ink: '#fff' }); climb(q, 70).catch(() => {}); }
      T(g, 520, 400, 'answer: ' + F.slice(0, k + 1).map(f => f[1]).join(' '), 30, C.ink, LEFT);
      p.caption.innerHTML = '<p>' + (k < 0 ? 'The prompt is waiting. Press Next pass.' : F[k][2]) + '</p>';
    };
    buttons(p, ['Next pass', 'Start again'], i => { k = i ? -1 : Math.min(2, k + 1); paint(); });
    paint(); return { play: stay(p) };
  });
})();
