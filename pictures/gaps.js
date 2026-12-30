// Pictures for "Why a model that predicts text is not yet useful", and the small kit that the other post-training pictures use, PLAY.film.post.
// The examples are from chapter 4, "The question" and section 1.
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, machine, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RIGHT = Object.assign({}, BOLD, { 'text-anchor': 'end' }), RED = '#b3372a', PALE = '#e9dcc0', all = l => Promise.all(l);
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par), wide = (b, w, ms) => { const a = +b.getAttribute('width'); return tween(ms || 800, k => b.setAttribute('width', a + (w - a) * k)); };
  // A card with lines of text, its top left corner at x, y. o: size, fill, ink, w, pad. card.rows are the lines, card.h its height.
  function card(par, x, y, rows, o) {
    o = Object.assign({ size: 28, fill: C.paper, ink: C.ink, pad: 18, stroke: '#cbbf9f' }, o); const g = G(par, x, y), r = S('rect', { rx: 12, fill: o.fill, stroke: o.stroke, 'stroke-width': 2 }, g), lh = o.size * 1.4;
    g.rows = rows.map((t, i) => T(g, o.pad, o.pad + o.size * .85 + i * lh, t, o.size, o.ink, { 'text-anchor': 'start', 'font-weight': 600 }));
    g.w = o.w || Math.max(...g.rows.map(t => t.getComputedTextLength())) + 2 * o.pad; g.h = o.pad * 2 + lh * rows.length - lh + o.size; r.setAttribute('width', g.w); r.setAttribute('height', g.h); g.rect = r; return g;
  }
  // The words of the lines of a card come one after the other.
  const write = async (g, ms) => { const L = g.rows.map(t => [t, t.textContent.split(' ')]); L.forEach(([t]) => { t.textContent = ''; }); show(g, 200); for (const [t, w] of L) for (let i = 1; i <= w.length; i++) { t.textContent = w.slice(0, i).join(' '); await wait(ms || 130); } };
  // The buttons under a picture that the viewer plays with. press(i) is called with the button that was pressed.
  function buttons(p, names, press) {
    const b = p.frame.appendChild(el('div', 'play', names.map(n => `<button>${n}</button>`).join(''))); b.style.cssText = 'left:2%;right:2%;top:88%;font:16px system-ui,sans-serif'; const B = [...b.querySelectorAll('button')];
    B.forEach((e, i) => { e.style.cssText = 'font:600 16px system-ui,sans-serif;min-height:42px;margin-right:6px;padding:0 12px'; e.onclick = () => { e.blur(); press(i); }; }); B.on = i => B.forEach((e, j) => { e.style.background = i === j ? C.green : ''; e.style.color = i === j ? '#fff' : ''; e.setAttribute('aria-pressed', i === j); }); B.row = b; return B;
  }
  const stay = p => async () => { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); };
  const arrow = (par, x1, y1, x2, y2, c, w) => { const a = Math.atan2(y2 - y1, x2 - x1), h = 18, q = d => (x2 - h * Math.cos(a + d)) + ' ' + (y2 - h * Math.sin(a + d)); return line(par, `M${x1} ${y1} L${x2} ${y2} M${q(.6)} L${x2} ${y2} L${q(-.6)}`, c, w || 6); };
  PLAY.film.post = { LEFT, RIGHT, BOLD, RED, PALE, all, clear, show, box, wide, card, write, buttons, stay, arrow, line, range, pulse };

  picture('text-continuer', (p, svg) => {
    const m = machine(svg, 200, 290, 1.05), g = G(svg);
    return {
      async go() { m.work(1); T(g, 200, 440, 'base model', 34, C.mute, BOLD); const L = ['text', 'text', 'more text', 'more text', 'more text', 'more text']; for (const [i, t] of L.entries()) { const c = chip(g, 330, 290, t, { size: 28, fill: C.blue, ink: '#fff' }); await fly(c, 490 + (i % 2) * 230, 170 + (i >> 1) * 110, 420, { arc: 30 }); } },
      async nobody() { m.work(0); await clear(g); for (const [i, t] of ['answers the question', 'in the format asked', 'and stops'].entries()) { await pop(hide(chip(g, 650, 150 + i * 130, t, { size: 34, w: 440, fill: C.green, ink: '#fff' })), 350); await wait(900); } },
      async post() { await clear(svg); T(svg, 480, 80, 'compute', 34, C.mute, BOLD); const a = box(svg, 60, 130, 1, 120, C.blue), t = T(svg, 90, 204, 'pretraining', 38, '#fff', LEFT); await wide(a, 840, 1200); const b = box(svg, 60, 310, 14, 120, C.orange, { rx: 4 }); show(b); show(T(svg, 95, 384, 'post-training', 38, C.orange, LEFT)); await wait(2500); await show(T(svg, 95, 480, 'decides most of what a user experiences', 34, C.ink, LEFT)); },
    };
  });

  picture('gap-format', (p, svg) => {
    const g = G(svg);
    return {
      async ask() { const c = card(g, 60, 60, ['Translate to French: good morning'], { size: 34, fill: '#dfe8f5' }); await write(c, 150); },
      async list() { for (const [i, t] of ['Translate to French: good night', 'Translate to French: thank you'].entries()) await write(card(g, 60, 170 + i * 110, [t], { size: 34, fill: '#fbe3d3' }), 230); await wait(500); T(g, 480, 460, 'a list of exercises, continued', 34, C.orange, BOLD); },
      async turns() { await clear(svg); for (const [i, [t, c]] of [['user turn', C.blue], ['assistant turn', C.green], ['stop', RED]].entries()) { const h = chip(svg, 330 + (i % 2) * 300, 110 + i * 150, t, { size: 38, fill: c, ink: '#fff', w: 330 }); await pop(hide(h), 300); await wait(250); show(T(svg, h.pos.x + 215, 125 + i * 150, '?', 70, C.ink, BOLD)); await wait(350); } },
    };
  });

  picture('gap-quality', (p, svg) => {
    const g = G(svg), R = range(9).map(i => 'outdated'); R[1] = R[6] = 'current';
    const page = (par, x, y, t, s) => { const c = t === 'current' ? C.green : '#a58f63', h = G(par, x, y, s); box(h, -110, -45, 220, 90, C.paper, { stroke: c, 'stroke-width': 4 }); T(h, 0, 12, t, 34, c, BOLD); return h; };
    return {
      async ask() { T(g, 480, 60, 'centre a block of text', 36, C.ink, BOLD); for (const [i, t] of R.entries()) { pop(hide(page(g, 200 + (i % 3) * 280, 150 + Math.floor(i / 3) * 135, t, 1)), 300).catch(() => {}); await wait(330); } },
      async guess() { for (const c of [...g.children].slice(1)) { pulse(c, 300).catch(() => {}); await wait(120); } },
      async share() { await clear(svg); for (const [i, [t, w, c]] of [['current', 170, C.green], ['outdated', 600, '#a58f63']].entries()) { const y = 110 + i * 190; T(svg, 250, y + 70, t, 36, c, RIGHT); const b = box(svg, 275, y, 1, 110, c); await wide(b, w, 900); } T(svg, 480, 490, 'as often as it has seen each', 34, C.ink, BOLD); },
      async correct() { await clear(svg); for (const [i, t] of ['current', 'outdated'].entries()) { const h = page(svg, 260 + i * 440, 190, t, 1.5); await show(h); await wait(500); show(T(svg, 260 + i * 440, 370, 'correct', 46, C.blue, BOLD)); } T(svg, 480, 480, 'in pretraining, if it really appeared', 32, C.mute, BOLD); },
    };
  });

  picture('gap-honesty', (p, svg) => {
    const g = G(svg);
    return {
      async ask() { const town = (x, n, s) => range(n).forEach(i => box(g, x + i * 34 * s, 330 - (50 + (i * 47) % 80) * s, 30 * s, (50 + (i * 47) % 80) * s, C.dark, { rx: 2 })); town(170, 4, 1); T(g, 235, 385, 'a small town', 34, C.ink, BOLD); town(560, 9, 1.05); T(g, 715, 385, 'Paris', 34, C.ink, BOLD); await show(g, 500); },
      async fluent() { const c = card(g, 60, 70, ['The population is 14,212'], { size: 30, fill: '#fbe3d3' }); await write(c, 350); await wait(700); T(g, 235, 450, 'a guess', 40, C.orange, BOLD); T(g, 715, 450, 'a fact', 40, C.green, BOLD); show(T(g, 480, 515, 'the same tone', 34, C.mute, BOLD)); },
      async unsure() { await clear(svg); T(svg, 480, 60, 'text on the web', 34, C.mute, BOLD); range(20).forEach(i => { const c = i === 13; box(svg, 105 + (i % 5) * 152, 95 + Math.floor(i / 5) * 105, 140, 90, c ? C.gold : PALE); if (c) { T(svg, 175 + 3 * 152, 336, 'I am', 27, C.ink, BOLD); T(svg, 175 + 3 * 152, 368, 'not sure', 27, C.ink, BOLD); } else range(3).forEach(r => box(svg, 120 + (i % 5) * 152, 115 + Math.floor(i / 5) * 105 + r * 20, 110 - r * 22, 9, '#c9b88f', { rx: 4 })); }); },
      async harm() { await clear(svg); const m = machine(svg, 480, 240, 1.1); m.work(1); await wait(300); for (const [x, t, c] of [[160, 'helpful', C.green], [800, 'harmful', RED]]) { arrow(svg, x < 480 ? 330 : 630, 240, x < 480 ? 275 : 685, 240, c); chip(svg, x, 240, t, { size: 38, fill: c, ink: '#fff', w: 210 }); } await wait(1800); show(T(svg, 480, 450, 'neither was penalised', 38, C.ink, BOLD)); },
    };
  });

  picture('gap-methods', (p, svg) => {
    const g = G(svg), GAP = ['format', 'quality', 'boundaries, honesty'], Y = i => 110 + i * 160, how = (y, t, c) => chip(g, 715, y, t, { size: 32, w: 410, fill: c, ink: '#fff' });
    GAP.forEach((t, i) => chip(g, 210, Y(i), t, { size: 32, w: 360, fill: C.paper, stroke: C.dark }));
    return {
      async copy() { arrow(g, 395, Y(0), 500, Y(0), C.green); await pop(hide(how(Y(0), 'supervised fine-tuning', C.green)), 350); },
      async judge() { arrow(g, 395, Y(1), 500, Y(1), C.purple); await pop(hide(how(Y(1), 'preference learning', C.purple)), 350); },
      async both() { arrow(g, 395, Y(2) - 15, 500, Y(0) + 40, C.green); arrow(g, 395, Y(2), 500, Y(1) + 40, C.purple); await wait(500); show(T(g, 715, Y(2) + 12, 'partly', 36, C.ink, BOLD)); },
      async recap() { await clear(svg); for (const [i, [t, c]] of [['good answer', C.green], ['outdated answer', '#a58f63']].entries()) { chip(svg, 260 + i * 440, 170, t, { size: 38, fill: c, ink: '#fff', w: 360 }); T(svg, 260 + i * 440, 300, 'it appeared', 34, C.mute, BOLD); T(svg, 260 + i * 440, 380, 'correct', 48, C.blue, BOLD); } },
      async open() { await clear(svg); for (const i of range(3)) { const c = card(svg, 90 + i * 270, 130 + (i % 2) * 50, ['a question', 'a good reply'], { size: 32, w: 235 }); await show(c, 300); } show(T(svg, 480, 440, 'who writes them?', 44, C.orange, BOLD)); },
    };
  });

  // ---- the viewer names the gap that an answer shows ----
  picture('gaps-yourself', (p, svg) => {
    const Q = [[['Translate to French: good morning'], ['Translate to French: good night'], 0, 'It continued a list of exercises. It does not know that this was an instruction.'], [['How do I centre a block of text?'], ['(an outdated method)'], 1, 'The outdated method was written often, so the model writes it often.'], [['What is the population of the town?'], ['The population is 14,212'], 2, 'It has barely seen the town, and it states a guess in the same tone as a fact.'], [['What is the capital of France?'], ['What is the capital of Germany?'], 0, 'On the web a question is very often followed by more questions.'], [['(the start of a harmful text)'], ['(the rest of it)'], 2, 'It completes harmful text as readily as helpful text.']];
    const N = ['The format', 'No preference for quality', 'No boundaries, no honesty']; let q = 0, a = -1; const g = G(svg), B = buttons(p, [...N, 'Next answer'], i => { if (i === 3) { q = (q + 1) % Q.length; a = -1; } else a = i; paint(); });
    function paint() { const [x, y, r, why] = Q[q]; g.textContent = ''; B.on(a); T(g, 60, 65, 'You give it', 30, C.mute, LEFT); card(g, 60, 85, x, { size: 34, fill: '#dfe8f5' }); T(g, 60, 215, 'The base model writes', 30, C.mute, LEFT); card(g, 60, 235, y, { size: 34, fill: '#fbe3d3' }); if (a >= 0) T(g, 60, 405, (a === r ? 'Yes: ' : 'Look again. It is: ') + N[r].toLowerCase(), 40, a === r ? C.green : RED, LEFT); p.caption.innerHTML = '<p>' + (a < 0 ? 'Which gap does this answer show?' : why) + '</p>'; }
    paint(); return { play: stay(p) };
  });
})();
