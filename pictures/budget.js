// Pictures for "From a configuration to a budget". The numbers are from chapter 6, "The question" and sections 1, 3, 4 and 5.
(function () {
  const { C, S, G, T, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RIGHT = Object.assign({}, BOLD, { 'text-anchor': 'end' }), RED = '#b3372a', PALE = '#e9dcc0', all = l => Promise.all(l);
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par), wide = (b, w, ms) => { const a = +b.getAttribute('width'); return tween(ms || 800, k => b.setAttribute('width', a + (w - a) * k)); };
  const STEP = ['the components', 'the parameters', 'memory for the weights', 'memory to train them', 'memory for the text', 'compute'], HUE = [C.mute, C.green, C.blue, C.purple, C.gold, C.orange], INK = ['#fff', '#fff', '#fff', '#fff', C.ink, '#fff'];
  const head = (par, i, t) => { const h = G(par); box(h, 60, 24, 840, 58, HUE[i]); T(h, 85, 64, 'step ' + (i + 1), 30, INK[i], LEFT); T(h, 230, 64, t || STEP[i], 30, INK[i], LEFT); return show(h, 250); };
  const size = v => v < 0.9995 ? (v < 0.0995 ? (v * 1000).toFixed(v < 0.00995 ? 1 : 0) : Math.round(v * 1000)) + ' MB' : v < 9.95 ? v.toFixed(1) + ' GB' : Math.round(v).toLocaleString('en-US') + ' GB';

  picture('five-sizes', (p, svg) => {
    const g = G(svg), M = [['BERT-base', 0.11, '110 million', C.orange], ['GPT-2 small', 0.124, '124 million', C.green], ['T5-base', 0.223, '223 million', C.purple], ['Llama 3.2 1B', 1.24, '1.24 billion', C.blue], ['Qwen3-4B', 4.02, '4.02 billion', C.dark]], R = M.map(([t, , , c], i) => { const h = G(g, 0, 105 + i * 84); T(h, 240, 11, t, 29, c, RIGHT); return h; }), grow = async i => { const [, v, t, c] = M[i], w = v / 4.02 * 500, b = box(R[i], 260, -27, 1, 54, c, { rx: 5 }); await wide(b, w, 600); T(R[i], 274 + w, 11, t, 28, c, LEFT); }; T(g, 480, 48, 'parameters', 30, C.mute, BOLD);
    return {
      async small() { await grow(0); await wait(1700); await grow(1); await wait(1500); await grow(2); }, async large() { await grow(3); await wait(2400); await grow(4); },
      async puzzle() { await clear(svg); for (const [i, [a, b, c, d]] of [['BERT', 'GPT-2 small', 'nearly the same blocks', 'different cost per token'], ['hold Qwen3-4B', 'train it', 'a laptop can', 'a laptop cannot']].entries()) { const y = 60 + i * 235, h = G(svg); box(h, 90, y, 370, 175, i ? C.green : C.orange); box(h, 500, y, 370, 175, i ? RED : C.green); T(h, 275, y + 70, i ? c : a, 34, '#fff', BOLD); T(h, 275, y + 122, i ? a : 'per token: less', 30, '#fff', BOLD); T(h, 685, y + 70, i ? d : b, 34, '#fff', BOLD); T(h, 685, y + 122, i ? b : 'per token: more', 30, '#fff', BOLD); await show(h); await wait(4000); } },
      async path() { await clear(svg); const W = [['components', C.mute], ['the count', C.green], ['memory', C.purple], ['compute', C.orange]], at = [[150, 250], [450, 250], [780, 150], [780, 350]]; for (const [i, [t, c]] of W.entries()) { if (i) line(svg, i === 1 ? 'M265 250 H335 m-16 -15 l16 15 l-16 15' : i === 2 ? 'M565 235 L660 165 m-20 2 l20 -2 l-5 19' : 'M565 265 L660 335 m-5 -19 l5 19 l-20 -2', C.mute, 7); await pop(hide(chip(svg, at[i][0], at[i][1], t, { size: 32, w: 220, fill: c, ink: '#fff' })), 280); await wait(650); } },
    };
  });

  const block = (par, x, y, w, parts) => { const g = G(par, x, y); box(g, 0, 0, w, 210, '#fffaf0', { stroke: C.mute, 'stroke-width': 4 }); parts.forEach(([t, c], i) => { box(g, 18, 20 + i * 90, w - 36, 78, c); T(g, w / 2, 68 + i * 90, t, 27, '#fff', BOLD); }); return g; };
  picture('config-to-count', (p, svg) => {
    const g = G(svg);
    return {
      async config() { const K = [['width', '768'], ['blocks', '12'], ['heads', '12 of 64'], ['feed-forward width', '3,072'], ['vocabulary', '50,257'], ['longest sequence', '1,024']]; box(g, 200, 40, 560, 440, C.dark); T(g, 480, 90, 'GPT-2 small', 32, '#f6b73c', BOLD); const R = K.map(([a, b], i) => { const h = G(g, 0, 150 + i * 58); T(h, 240, 0, a, 30, '#fff', LEFT); T(h, 720, 0, b, 30, '#fff', RIGHT); return hide(h); }); for (const r of R) { await fade(r, 1, 250); await wait(330); } },
      async components() { await clear(svg); await head(svg, 0); await wait(500); const b = block(svg, 330, 190, 300, [['attention', C.blue], ['feed-forward', C.purple]]); await show(b); T(svg, 480, 440, '× 12 blocks', 36, C.ink, BOLD); await wait(1700); await show(chip(svg, 160, 295, 'embeddings', { size: 28, w: 220, fill: C.green, ink: '#fff' })); await wait(300); await show(chip(svg, 800, 295, 'final norm', { size: 28, w: 220, fill: C.green, ink: '#fff' })); },
      async count() { await clear(svg); await head(svg, 1); const m = G(svg, 90, 150), cells = range(48).map(i => hide(box(m, (i % 8) * 32, Math.floor(i / 8) * 32, 28, 28, C.green, { rx: 4 }))); T(svg, 218, 390, 'rows × columns', 32, C.green, BOLD); for (const c of cells) { c.style.opacity = 1; c.setAttribute('opacity', 1); await wait(18); } await wait(2000); for (const [i, [t, v, c]] of [['12 blocks', '85.1 million', C.blue], ['token table', '38.6 million', C.green], ['positions', '0.8 million', C.mute]].entries()) { const h = G(svg, 0, 175 + i * 60); T(h, 450, 0, t, 30, c, LEFT); T(h, 880, 0, v, 30, c, RIGHT); await show(h, 250); await wait(300); } line(svg, 'M450 325 H880', C.ink, 4); await wait(300); await show(T(svg, 880, 390, '124 million', 50, C.ink, RIGHT)); },
    };
  });

  picture('model-cost', (p, svg) => {
    const g = G(svg);
    return {
      async weights() { await head(g, 2); await wait(300); for (const i of [0, 1]) { await pop(hide(chip(g, 400 + i * 160, 200, 'byte', { size: 30, w: 145, fill: C.blue, ink: '#fff' })), 250); } T(g, 480, 275, 'for one parameter, at 16 bits', 29, C.ink, BOLD); await wait(2200); T(g, 480, 390, '124 million × 2 bytes', 34, C.mute, BOLD); await wait(400); await show(T(g, 480, 460, '0.25 GB', 60, C.blue, BOLD)); },
      async train() { await clear(svg); await head(svg, 3); const K = this.K = range(16).map(i => hide(box(svg, 104 + i * 47, 170, 41, 60, C.purple, { rx: 5 }))); for (const k of K) { fade(k, 1, 180).catch(() => {}); await wait(70); } T(svg, 480, 130, '16 bytes for one trained parameter', 29, C.ink, BOLD); await wait(1900); for (const [i, [t, v, w, c]] of [['to run', '0.25 GB', 65, C.blue], ['to train', '1.99 GB', 520, C.purple]].entries()) { T(svg, 230, 377 + i * 85, t, 30, c, RIGHT); const b = box(svg, 250, 340 + i * 85, 1, 56, c); await wide(b, w, 600); T(svg, 265 + w, 378 + i * 85, v, 32, c, LEFT); } },
      async why() { for (const [i, [t, c]] of [['weight', C.dark], ['gradient', C.orange], ['average', C.green], ['average', C.blue]].entries()) { range(4).forEach(k => this.K[i * 4 + k].setAttribute('fill', c)); T(svg, 104 + 91 + i * 188, 265, t, 27, c, BOLD); await wait(i < 2 ? 550 : 700); } },
    };
  });

  picture('text-cost', (p, svg) => {
    const g = G(svg);
    return {
      async data() { await head(g, 4); const seq = (y, n) => range(n).map(i => box(g, 90 + i * 34, y, 28, 40, C.gold, { rx: 4 })); T(g, 90, 135, 'activations and logits', 29, C.ink, LEFT); const a = seq(165, 8); a.forEach(hide); for (const c of a) { fade(c, 1, 150).catch(() => {}); await wait(70); } await wait(2600); for (const y of [225, 285, 345]) { const l = seq(y, 8); await all(l.map(c => show(c, 250))); await wait(150); } T(g, 90, 440, 'more sequences', 30, C.ink, LEFT); await wait(900); for (const c of [0, 1, 2, 3].flatMap(r => range(8).map(i => box(g, 90 + (8 + i) * 34, 165 + r * 60, 28, 40, C.orange, { rx: 4 })))) { show(c, 200).catch(() => {}); await wait(16); } T(g, 640, 440, 'longer sequences', 30, C.orange, RIGHT); },
      async compute() { await clear(svg); await head(svg, 5); T(svg, 480, 150, 'for one parameter and one token', 30, C.ink, BOLD); for (const [i, [t, n, c]] of [['forward', 2, C.green], ['training', 6, C.orange]].entries()) { T(svg, 290, 243 + i * 105, t, 33, c, RIGHT); for (const k of range(n)) { await pop(hide(chip(svg, 385 + k * 98, 230 + i * 105, 'FLOP', { size: 23, w: 90, fill: c, ink: '#fff' })), 130); } await wait(i ? 700 : 900); } T(svg, 480, 450, 'only parameters that are multiplied', 32, C.purple, BOLD); },
    };
  });

  picture('model-or-text', (p, svg) => {
    const g = G(svg); let at = 0; T(g, 260, 60, 'the model', 36, C.purple, BOLD); T(g, 700, 60, 'the text', 36, C.orange, BOLD); line(g, 'M480 30 V500', C.mute, 4); const card = (i, x, y) => pop(hide(chip(g, x, y, STEP[i], { size: 28, w: 390, fill: HUE[i], ink: INK[i] })), 280);
    return {
      async sort() { for (const [k, i] of [1, 2, 3].entries()) { await card(i, 260, 135 + k * 90); await wait(500); } await wait(1100); T(g, 260, 410, 'the same for any text', 29, C.mute, BOLD); },
      async other() { for (const [k, i] of [4, 5].entries()) { await card(i, 700, 135 + k * 90); await wait(900); } T(g, 700, 320, 'how many tokens', 29, C.ink, BOLD); await wait(700); T(g, 700, 365, 'in how many sequences', 29, C.ink, BOLD); },
      async still() { await clear(svg); for (const [i, [t, a, b, c]] of [['training state', 440, 440, C.purple], ['activations', 170, 340, C.gold], ['logits', 206, 412, C.orange]].entries()) { const y = 125 + i * 125; T(svg, 290, y + 12, t, 31, i === 1 ? C.ink : c, RIGHT); const r = box(svg, 315, y - 32, a, 64, c); if (i) await wide(r, b, 700); T(svg, 330 + b, y + 12, i ? '× 2' : 'no change', 31, i === 1 ? C.ink : c, LEFT); } T(svg, 480, 50, 'twice the tokens', 32, C.mute, BOLD); await wait(1200); },
      async parts() { await clear(svg); const B = [['a part every token passes', C.green, 150, 9], ['a part some tokens pass', C.orange, 350, 3]].map(([t, c, y, n]) => { T(svg, 480, y - 78, t, 30, c, BOLD); box(svg, 380, y - 55, 200, 110, c); return [y, n]; }); for (let r = 0; r < 3 && svg.isConnected; r++) { const D = B.flatMap(([y, n]) => range(9).map(i => [S('circle', { cx: 60 + i * 30, cy: y, r: 11, fill: C.blue }, svg), i >= 9 - n, i])); await tween(2300, k => D.forEach(([d, go, i]) => d.setAttribute('cx', go ? 60 + i * 30 + 580 * k : 60 + i * 30))); if (r < 2) D.forEach(([d]) => d.remove()); } },
      async recap() { await clear(svg); for (const [i, [t, c, ink]] of [['the activations', C.gold, C.ink], ['the logits', C.orange, '#fff'], ['the compute', C.green, '#fff']].entries()) { await pop(hide(chip(svg, 480, 130 + i * 120, t, { size: 40, w: 480, fill: c, ink })), 280); await wait(550); } },
      async next() { await clear(svg); for (const [i, [t, c]] of [['GPT-2 small', C.green], ['Llama 3.2 1B', C.blue], ['Qwen3-4B', C.dark]].entries()) chip(svg, 240, 130 + i * 110, t, { size: 32, w: 320, fill: c, ink: '#fff' }); T(svg, 240, 460, 'decoders', 32, C.mute, BOLD); await wait(300); for (const [i, t] of ['BERT-base', 'T5-base'].entries()) await pop(hide(chip(svg, 710, 185 + i * 110, t, { size: 32, w: 320, fill: [C.orange, C.purple][i], ink: '#fff' })), 280); T(svg, 710, 460, 'what are these?', 36, C.orange, BOLD); },
    };
  });

  // ---- the viewer sets the text and reads the budget ----
  picture('budget-yourself', (p, svg) => {
    const g = G(svg), M = [{ N: 124.44, W: 123.7, act: 12 * (768 + 2 * 3072), V: 50257, max: 1024 }, { N: 4022.47, W: 4022.47, act: 36 * (2560 + 3 * 9728), V: 151936, max: 8192 }], bx = p.frame.appendChild(el('div', 'play', '<button>GPT-2 small</button><button>Qwen3-4B</button> <label>Sequences <input type="range" min="0" max="5" step="1" value="0"></label> <label>Tokens in each <input type="range" min="0" max="3" step="1" value="3"></label>')), B = [...bx.querySelectorAll('button')], I = [...bx.querySelectorAll('input')]; let m = 0;
    bx.style.cssText = 'left:2%;right:2%;top:88%;font:16px system-ui,sans-serif'; I.forEach(i => { i.style.cssText = 'vertical-align:middle;width:110px;min-height:28px'; i.oninput = () => paint(); }); B.forEach((b, i) => { b.style.cssText = 'font:600 16px system-ui,sans-serif;min-height:42px;margin-right:6px'; b.onclick = () => { b.blur(); m = i; paint(); }; });
    function paint() {
      const k = M[m], q = 2 ** I[0].value, n = k.max / 2 ** (3 - I[1].value), F = 6 * k.W * 1e6 * n * q, sec = F / 1.6e14, tok = v => v.toLocaleString('en-US'), rows = [['parameters', k.N < 1000 ? '124 million' : '4.02 billion', 1], ['weights, at 16 bits', (k.N * 2 / 1000).toFixed(k.N < 1000 ? 2 : 1) + ' GB', 2], ['training state', (k.N * 16 / 1000).toFixed(k.N < 1000 ? 2 : 1) + ' GB', 3], ['activations', size(k.act * 2 * n * q / 1e9), 4], ['logits', size(k.V * 4 * n * q / 1e9), 4], ['compute for one step', sec < 0.0995 ? sec.toFixed(4) + ' s' : sec.toFixed(1) + ' s', 5]];
      g.textContent = ''; B.forEach((b, i) => { b.style.background = i === m ? C.green : ''; b.style.color = i === m ? '#fff' : ''; b.setAttribute('aria-pressed', i === m); }); T(g, 480, 42, (q > 1 ? q + ' sequences of ' : 'one sequence of ') + tok(n) + ' tokens', 32, C.ink, BOLD);
      rows.forEach(([t, v, h], i) => { const y = 66 + i * 61; box(g, 90, y, 780, 53, HUE[h]); T(g, 115, y + 36, t, 28, INK[h], LEFT); T(g, 845, y + 37, v, 32, INK[h], RIGHT); });
      p.caption.innerHTML = '<p>Move the two dials. The parameters, the weights and the training state stay where they are. The activations, the logits and the compute follow the text. The time is for an accelerator that does 1.6 × 10<sup>14</sup> useful FLOPs a second.</p>';
    }
    paint(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
