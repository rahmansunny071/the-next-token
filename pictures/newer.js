// Pictures for "What the newer block is made of". The numbers are from chapter 6, "The question" and section 3, "The parameters".
(function () {
  const { C, S, G, T, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RIGHT = Object.assign({}, BOLD, { 'text-anchor': 'end' }), RED = '#b3372a', PALE = '#e9dcc0', all = l => Promise.all(l);
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par), wide = (b, w, ms) => { const a = +b.getAttribute('width'); return tween(ms || 800, k => b.setAttribute('width', a + (w - a) * k)); };
  // n unit squares in a row, the last one cut when n is not whole
  const squares = (par, x, y, n, s, c) => range(Math.ceil(n - 1e-6)).map(i => box(par, x + i * (s + 4), y, s * Math.min(1, n - i), s, c, { rx: 4 })), light = async (l, ms) => { l.forEach(hide); for (const e of l) { fade(e, 1, 200).catch(() => {}); await wait(ms || 80); } };

  picture('rule-of-twelve', (p, svg) => {
    const g = G(svg);
    return {
      async rule() { T(g, 480, 80, 'one block', 38, C.ink, BOLD); await light([...squares(g, 72, 160, 4, 64, C.blue), ...squares(g, 344, 160, 8, 64, C.purple)], 110); T(g, 206, 275, 'attention 4', 30, C.blue, BOLD); T(g, 614, 275, 'feed-forward 8', 30, C.purple, BOLD); await wait(2300); await show(T(g, 480, 430, '12 squares', 60, C.ink, BOLD)); },
      async right() { await clear(svg); T(svg, 480, 75, 'the blocks of GPT-2 small and BERT-base', 32, C.green, BOLD); for (const [i, [t, v, w, c]] of [['the rule', '84.9 million', 559, C.gold], ['counted', '85.1 million', 560, C.green]].entries()) { const y = 140 + i * 135; T(svg, 205, y + 56, t, 32, C.ink, RIGHT); const b = box(svg, 230, y, 1, 90, c); await wide(b, w, 700); T(svg, 510, y + 58, v, 36, i ? '#fff' : C.ink, BOLD); await wait(1300); } await wait(700); T(svg, 480, 470, 'right to a quarter of a percent', 34, C.green, BOLD); },
    };
  });

  const mat = (par, x, y, w, h, c, t, ink) => { const g = G(par); box(g, x, y, w, h, c, { rx: 5 }); T(g, x + w / 2, y + h + 34, t, 27, ink || c, BOLD); return g; };
  picture('shared-keys-values', (p, svg) => {
    const g = G(svg);
    return {
      async width() { const a = G(g), b = G(g); box(a, 180, 330, 80, 80, C.green, { rx: 5 }); T(a, 220, 455, '768', 32, C.green, BOLD); T(a, 220, 500, 'GPT-2 small', 28, C.green, BOLD); box(b, 500, 197, 213, 213, C.blue, { rx: 5 }); T(b, 606, 455, '2,048', 32, C.blue, BOLD); T(b, 606, 500, 'Llama 3.2 1B', 28, C.blue, BOLD); T(g, 480, 80, 'one square of each model', 34, C.mute, BOLD); await show(a); await wait(500); await show(b); },
      async share() {
        await clear(svg); const h = G(svg), X = i => 92 + i * 25, Y = i => 154 + i * 100; T(h, 480, 60, '32 query heads', 32, C.blue, BOLD); range(32).forEach(i => S('circle', { cx: X(i), cy: 105, r: 10, fill: C.blue }, h)); range(8).forEach(k => { const q = box(h, Y(k) - 58, 200, 78, 50, C.gold); }); T(h, 480, 300, '8 sets of keys and values', 32, C.ink, BOLD); range(32).forEach(i => line(h, `M${X(i)} 118 L${Y(Math.floor(i / 4)) - 19} 196`, C.mute, 2.5)); await show(h); await wait(2700);
        for (const [i, [t, w, c]] of [['queries', 130, C.blue], ['keys', 32.5, C.gold], ['values', 32.5, C.gold], ['output', 130, C.blue]].entries()) { show(mat(svg, 190 + [0, 200, 320, 440][i], 340, w, 130, c, t, c === C.gold ? C.ink : c)); await wait(350); } await wait(800);
      },
      async sum() { await clear(svg); for (const [i, [t, k, v, c]] of [['GPT-2 small', [1, 1, 1, 1], '4', C.green], ['Llama 3.2 1B', [1, 0.25, 0.25, 1], '2.5', C.blue]].entries()) { const y = 105 + i * 205; T(svg, 60, y - 22, t, 32, c, LEFT); let x = 60; for (const f of k) { show(box(svg, x, y, 130 * f, 130, c, { rx: 5 })); x += 130 * f + 10; await wait(170); } T(svg, 720, y + 88, v, 74, c, LEFT); await wait(300); } },
    };
  });

  picture('third-matrix', (p, svg) => {
    const g = G(svg);
    return {
      async guess() { for (const [i, [t, c, n]] of [['GPT-2 small', C.green, 4], ['Llama 3.2 1B', C.blue, 2.5]].entries()) { const y = 130 + i * 190; T(g, 60, y - 20, t, 31, c, LEFT); await light(squares(g, 60, y, n, 64, c), 70); T(g, 60 + n * 68 + 60, y + 46, 'attention', 28, c, LEFT); T(g, 640, y + 50, '+  ?', 46, C.orange, LEFT); } },
      async third() { await clear(svg); T(svg, 480, 65, 'feed-forward', 36, C.purple, BOLD); for (const [i, [t, n, c, v]] of [['GPT-2 small', 2, C.green, '8'], ['Llama 3.2 1B', 3, C.blue, '12']].entries()) { const x = 90 + i * 430; T(svg, x + 170, 115, t, 31, c, BOLD); for (const r of range(n)) { await light(squares(svg, x + 30, 140 + r * 84, 4, 66, c), 60); } await wait(300); T(svg, x + 170, 470, v + ' squares', 40, c, BOLD); await wait(600); } },
      async grew() { await clear(svg); for (const [i, [t, a, f, v, c]] of [['GPT-2 small', 4, 8, '12', C.green], ['Llama 3.2 1B', 2.5, 12, '14.5', C.blue]].entries()) { const y = 140 + i * 180; T(svg, 60, y - 22, t, 32, c, LEFT); const s = 46; await light(squares(svg, 60, y, a, s, C.gold), 50); await light(squares(svg, 60 + a * (s + 4) + (a % 1 ? -2 : 0), y, f, s, C.purple), 40); T(svg, 900, y + 36, v, 44, c, RIGHT); } box(svg, 250, 445, 26, 26, C.gold, { rx: 4 }); T(svg, 288, 468, 'attention', 28, C.ink, LEFT); box(svg, 500, 445, 26, 26, C.purple, { rx: 4 }); T(svg, 538, 468, 'feed-forward', 28, C.purple, LEFT); },
    };
  });

  picture('wider-queries', (p, svg) => {
    const g = G(svg);
    return {
      async wide() { T(g, 480, 70, 'Qwen3-4B', 36, C.dark, BOLD); const a = box(g, 130, 130, 1, 80, C.mute), k = 0.165; await wide(a, 2560 * k, 600); T(g, 130 + 1280 * k, 182, 'the model: 2,560', 30, '#fff', BOLD); await wait(3300); const b = box(g, 130, 270, 1, 80, C.blue); await wide(b, 4096 * k, 900); range(31).forEach(i => S('rect', { x: 130 + (i + 1) * 128 * k - 1, y: 270, width: 2, height: 80, fill: '#fff3d8', 'fill-opacity': 0.5 }, g)); T(g, 130 + 2048 * k, 400, 'the queries: 32 × 128 = 4,096', 32, C.blue, BOLD); },
      async sum() { await clear(svg); T(svg, 480, 65, 'one block of Qwen3-4B', 34, C.dark, BOLD); const P = [['queries', 1.6, C.blue], ['keys', 0.4, C.gold], ['values', 0.4, C.gold], ['output', 1.6, C.blue]]; let x = 175; for (const [t, w, c] of P) { box(svg, x, 110, w * 130, 90, c, { rx: 5 }); T(svg, x + w * 65 + (t === 'values' ? 14 : t === 'keys' ? -14 : 0), 232, t, 23, c === C.gold ? C.ink : c, BOLD); x += w * 130 + 14; } T(svg, 480, 310, 'attention: 4 squares', 36, C.blue, BOLD); await wait(2400); await light(squares(svg, 60, 350, 4, 50, C.blue), 40); await light(squares(svg, 276, 350, 11.4, 50, C.purple), 40); T(svg, 168, 440, '4', 34, C.blue, BOLD); T(svg, 584, 440, '11.4', 34, C.purple, BOLD); await wait(1000); T(svg, 480, 500, '15.4 squares', 46, C.ink, BOLD); },
    };
  });

  picture('rule-too-low', (p, svg) => {
    const g = G(svg), row = async (y, t, c, a, b, ta, tb, low, first) => { T(g, 60, y - 16, t, 31, c, LEFT); const k = 560 / b, r = box(g, 60, y + 68, 1, 60, C.gold), s = box(g, 60, y, 1, 60, c); await wide(s, b * k, 600); T(g, 80, y + 41, 'the blocks: ' + tb, 28, '#fff', LEFT); await wait(first ? 1500 : 300); await wide(r, a * k, 600); T(g, 80, y + 109, 'the rule: ' + ta, 28, C.ink, LEFT); await wait(first ? 1200 : 200); await show(T(g, 900, y + 82, low, 44, RED, RIGHT)); };
    return {
      async llama() { await row(75, 'Llama 3.2 1B', C.blue, 805, 973, '805 million', '973 million', '17% too low', true); },
      async qwen() { await row(300, 'Qwen3-4B', C.dark, 2.83, 3.63, '2.83 billion', '3.63 billion', '22% too low'); },
      async fifteen() { await clear(svg); T(svg, 480, 95, 'a current decoder', 36, C.dark, BOLD); const a = T(svg, 290, 310, '12', 150, C.mute, BOLD); await show(a); await wait(500); line(svg, 'M195 330 L385 190', RED, 12); await wait(300); line(svg, 'M435 260 H555 m-26 -22 l26 22 l-26 22', C.mute, 9); await show(T(svg, 690, 310, '15', 170, C.green, BOLD)); T(svg, 480, 440, 'squares for every block', 34, C.ink, BOLD); },
      async recap() { await clear(svg); T(svg, 480, 70, 'feed-forward', 36, C.purple, BOLD); for (const r of range(3)) { const l = squares(svg, 300, 110 + r * 115, 4, 92, r === 2 ? C.orange : C.purple); await light(l, 60); } T(svg, 710, 400, 'the third', 32, C.orange, LEFT); },
      async open() { await clear(svg); const h = G(svg); box(h, 330, 130, 300, 190, C.dark); box(h, 348, 148, 264, 154, '#fffaf0'); S('path', { d: 'M290 335 H670 L700 375 H260 Z', fill: C.mute }, h); T(h, 480, 240, 'a laptop', 36, C.ink, BOLD); await show(h); for (const [i, [t, c]] of [['GPT-2 small', C.green], ['Llama 3.2 1B', C.blue], ['Qwen3-4B', C.dark]].entries()) { await pop(hide(chip(svg, 170 + i * 310, 460, t, { size: 30, w: 270, fill: c, ink: '#fff' })), 250); await wait(300); } },
    };
  });

  // ---- the viewer changes the block ----
  picture('block-yourself', (p, svg) => {
    const g = G(svg), bx = p.frame.appendChild(el('div', 'play', '<button>Share keys and values</button><button>Add a third matrix</button><button>Use Qwen\'s widths</button>')), B = [...bx.querySelectorAll('button')], on = [false, false, false];
    bx.style.cssText = 'left:2%;right:2%;top:88%;font:16px system-ui,sans-serif'; B.forEach((b, i) => { b.style.cssText = 'font:600 16px system-ui,sans-serif;min-height:42px;margin-right:6px'; b.onclick = () => { b.blur(); on[i] = !on[i]; paint(); }; });
    function paint() {
      const q = on[2] ? 1.6 : 1, a = 2 * q + 2 * q * (on[0] ? 0.25 : 1), f = (on[1] ? 3 : 2) * (on[2] ? 3.8 : 4), t = a + f, one = v => String(+v.toFixed(1)), low = Math.round((1 - 12 / t) * 100), name = { '000': 'the block of GPT-2 small', '110': 'the block of Llama 3.2 1B', '111': 'the block of Qwen3-4B' }[on.map(Number).join('')] || '', s = 42;
      g.textContent = ''; B.forEach((b, i) => { b.style.background = on[i] ? C.green : ''; b.style.color = on[i] ? '#fff' : ''; b.setAttribute('aria-pressed', on[i]); });
      T(g, 480, 75, one(t) + ' squares', 58, C.ink, BOLD); T(g, 480, 125, name, 30, C.green, BOLD);
      T(g, 60, 178, 'attention ' + one(a), 29, C.blue, LEFT); squares(g, 60, 195, a, s, C.blue); T(g, 60, 290, 'feed-forward ' + one(f), 29, C.purple, LEFT); squares(g, 60, 307, f, s, C.purple);
      T(g, 480, 415, 'the rule of 12 is ' + (low > 0 ? low + '% too low' : low < 0 ? -low + '% too high' : 'right'), 32, low ? RED : C.green, BOLD);
      p.caption.innerHTML = '<p>' + (on[0] ? 'Eight sets of keys and values serve 32 query heads. ' : 'Every head has its own keys and values. ') + (on[1] ? 'The feed-forward network is gated, with three matrices.' : 'The feed-forward network has two matrices.') + (on[2] ? ' The queries are 1.6 times as wide as the model, and the feed-forward network 3.8 times.' : '') + '</p>';
    }
    paint(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
