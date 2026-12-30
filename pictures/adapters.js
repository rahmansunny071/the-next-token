// Pictures for "Where the adapters go, and what they save". The counts and the gigabytes are from chapter 4, section 3.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, PALE, clear, show, box, wide, card, buttons, stay, arrow, range, pulse, line, lit } = PLAY.film.post;
  const GREY = '#8d97ab', NAMES = ['query', 'key', 'value', 'output', 'widen', 'narrow'];
  const text = (par, x, y, t, s, c, at) => show(T(par, x, y, t, s, c || C.ink, at || BOLD));
  // A frozen matrix that can carry an adapter: a thin matrix at its side and one on top.
  const mat = (par, x, y, w, h, t) => { const g = G(par, x, y); g.r = box(g, 0, 0, w, h, GREY); if (t) T(g, w / 2, h / 2 + 10, t, 30, '#fff', BOLD); g.adapt = v => { if (g.a) { g.a.remove(); g.a = null; } if (v) { g.a = G(g); box(g.a, w + 5, 0, 10, h, C.orange, { rx: 3 }); box(g.a, 0, -14, w, 9, C.orange, { rx: 3 }); show(g.a, 300); } }; return g; };
  // The stack of twelve blocks, block 1 at the bottom. y(i) is the top of block i.
  const stack = (par, x, w, h) => { const g = G(par), H = h || 34; g.y = i => 20 + (12 - i) * (H + 6); g.b = range(12).map(k => { const b = G(g, x, g.y(k + 1)); b.r = box(b, 0, 0, w, H, GREY); T(b, w / 2, H / 2 + 9, 'block ' + (k + 1), 24, '#fff', BOLD); b.adapt = v => { if (b.a) { b.a.remove(); b.a = null; } if (v) { b.a = box(b, w + 6, 0, 16, H, C.orange, { rx: 3 }); show(b.a, 250); } }; return b; }); return g; };

  picture('adapt-matrices', (p, svg) => {
    const g = G(svg); let M;
    return {
      async list() { T(g, 480, 45, 'one block', 32, C.mute, BOLD); M = NAMES.map((t, i) => { const m = i < 4 ? mat(g, 70 + i * 215, 85, 170, 110, t) : mat(g, 70 + (i - 4) * 430, 245, 385, 110, t); show(m); return m; }); await wait(1700); [1, 4].forEach(i => M[i].adapt(1)); await wait(1800); [1, 4].forEach(i => M[i].adapt(0)); },
      async two() { [0, 2].forEach(i => M[i].adapt(1)); await wait(3200); g.t = T(g, 480, 440, 'query and value, rank 8: 0.29 million', 40, C.orange, BOLD); await show(g.t); },
      async every() { M.forEach((m, i) => m.adapt(1)); g.t.textContent = 'every matrix, rank 16: 2.65 million'; await wait(1900); text(g, 480, 500, '2.1% of the model', 38, C.ink); },
    };
  });

  picture('adapt-blocks', (p, svg) => {
    const g = stack(svg, 70, 330);
    return {
      async all() { for (const b of g.b) { b.adapt(1); await wait(130); } await text(g, 480, 250, 'every block: the default', 40, C.ink, LEFT); },
      async top() { g.lastChild.remove(); g.b.forEach((b, i) => { if (i < 9) b.adapt(0); }); const t = G(g); T(t, 480, 65, 'the top blocks only', 40, C.orange, LEFT); T(t, 480, 115, 'less memory, less time', 34, C.mute, LEFT); show(t); await wait(2300); show(card(g, 480, 150, ['a format, a style'], { size: 34, fill: '#a9d3c3' })); },
      async skill() { show(card(g, 480, 300, ['a new skill'], { size: 34, fill: '#f0c2b8' })); await wait(900); range(9).forEach(i => g.b[i].r.setAttribute('stroke', RED)); range(9).forEach(i => g.b[i].r.setAttribute('stroke-width', 4)); T(g, 480, 420, 'these cannot change', 34, RED, LEFT); T(g, 480, 462, 'how the input is read', 34, RED, LEFT); },
    };
  });

  picture('adapt-bytes', (p, svg) => {
    const g = G(svg); let L; const K = [['weight', C.dark], ['gradient', C.orange], ['average', C.blue], ['average', C.purple]];
    return {
      async four() { L = K.map(([t, c], i) => { const b = G(g, 70 + i * 208, 120); box(b, 0, 0, 196, 110, c); T(b, 98, 66, t, 32, '#fff', BOLD); T(b, 98, 155, '4 bytes', 32, C.mute, BOLD); return b; }); g.t = T(g, 480, 400, '16 bytes', 60, C.ink, BOLD); L.forEach(b => show(b)); T(g, 70, 85, 'a trained weight', 34, C.ink, LEFT); },
      async frozen() { g.lastChild.textContent = 'a frozen weight'; g.t.textContent = '? bytes'; },
      async one() { for (const b of L.slice(1).reverse()) { await fade(b, .1, 350); await wait(200); } g.t.textContent = '4 bytes'; pulse(L[0], 500).catch(() => {}); },
      async coarse() { await clear(svg); for (const [i, [t, c, n, v]] of [['updated', C.orange, 65, '4 bytes: the update is kept'], ['frozen', GREY, 9, '2 bytes: nothing to lose']].entries()) { const y = 170 + i * 210; T(svg, 60, y - 60, t, 34, c === GREY ? C.mute : c, LEFT); S('path', { d: `M60 ${y} H900`, stroke: C.ink, 'stroke-width': 4 }, svg); range(n).forEach(k => S('path', { d: `M${60 + k * 840 / (n - 1)} ${y - 14} v28`, stroke: c, 'stroke-width': n > 20 ? 3 : 5 }, svg)); await wait(900); text(svg, 900, y - 60, v, 34, C.ink, RIGHT); await wait(3800); } },
    };
  });

  const bar = async (par, y, L, f) => { let x = 60; for (const [v, c] of L) { const b = box(par, x, y, 1, 90, c, { rx: 3 }); await wide(b, v * f, 600); x += v * f + 2; } return x; };
  picture('adapt-memory', (p, svg) => {
    const g = G(svg);
    return {
      async full() { T(g, 60, 75, 'all weights trained', 34, C.mute, LEFT); await bar(g, 95, [[.5, C.dark], [.5, C.orange], [.5, C.blue], [.5, C.purple]], 350); text(g, 780, 157, '2.0 GB', 46, C.ink, LEFT); [['weights', C.dark], ['gradients', C.orange], ['averages', C.blue]].forEach(([t, c], i) => { box(g, 60 + i * 230, 215, 26, 26, c, { rx: 5 }); T(g, 96 + i * 230, 238, t, 28, C.ink, LEFT); }); },
      async lora() { T(g, 60, 325, 'with LoRA', 34, C.mute, LEFT); const x = await bar(g, 345, [[.25, GREY], [.04, C.orange]], 350); await wait(700); text(g, 92, 470, '0.25', 30, C.mute); text(g, 180, 470, '0.04', 30, C.orange); await wait(1900); text(g, x + 25, 407, '0.29 GB', 46, C.ink, LEFT); await wait(1200); text(g, x + 230, 405, 'barely more than running it', 32, C.green, LEFT); },
    };
  });

  picture('adapt-through', (p, svg) => {
    const g = stack(svg, 90, 330), ball = async (from, to, ms) => { const d = G(g, 255, from); S('circle', { r: 17, fill: C.orange, stroke: '#fff', 'stroke-width': 4 }, d); await fly(d, 255, to, ms); return d; };
    return {
      async down() { g.b[0].adapt(1); T(g, 480, 50, 'the loss', 36, C.orange, LEFT); arrow(g, 470, 38, 430, 38, C.orange); T(g, 480, g.y(1) + 26, 'the adapter in block 1', 34, C.orange, LEFT); await wait(3000); const d = await ball(38, g.y(1) + 17, 3000); g.d = d; g.b.forEach(b => b.r.setAttribute('fill', '#5d6880')); },
      async road() { text(g, 480, 220, 'the road', 44, C.ink, LEFT); await wait(700); text(g, 480, 275, 'used, not updated', 36, C.mute, LEFT); g.d.remove(); (await ball(38, g.y(1) + 17, 1700)).remove(); },
      async two() { await clear(svg); const h = G(svg); box(h, 300, 170, 360, 150, GREY); T(h, 480, 257, 'a frozen layer', 38, '#fff', BOLD); arrow(h, 480, 60, 480, 155, C.orange, 9); T(h, 510, 105, 'the gradient arrives', 32, C.orange, LEFT); await wait(1500); arrow(h, 480, 335, 480, 440, C.orange, 9); text(h, 480, 485, 'to the layer below: needed', 34, C.orange); await wait(700); const a = arrow(h, 670, 245, 760, 245, C.mute, 9); show(a); text(h, 850, 235, 'for the', 32, C.mute); text(h, 850, 275, 'weights', 32, C.mute); await wait(2100); S('path', { d: 'M690 215 l50 60 M740 215 l-50 60', stroke: RED, 'stroke-width': 9, 'stroke-linecap': 'round' }, h); },
    };
  });

  picture('adapt-early', (p, svg) => {
    const g = stack(svg, 90, 330);
    return {
      async stop() { [9, 10, 11].forEach(i => g.b[i].adapt(1)); await wait(2000); const d = G(g, 255, 15); S('circle', { r: 17, fill: C.orange, stroke: '#fff', 'stroke-width': 4 }, d); await fly(d, 255, g.y(10) + 17, 1500); S('path', { d: `M60 ${g.y(10) + 37} H480`, stroke: RED, 'stroke-width': 6, 'stroke-dasharray': '14 9' }, g); text(g, 500, g.y(10) + 47, 'it stops here', 38, RED, LEFT); },
      async kept() { T(g, 500, 85, 'kept', 38, C.orange, LEFT); for (const i of range(9)) { g.b[i].r.setAttribute('fill', '#cfc6b0'); await wait(130); } text(g, 500, 290, 'run, and not kept', 38, C.mute, LEFT); await wait(1700); text(g, 500, 380, 'three quarters', 46, C.green, LEFT); text(g, 500, 430, 'of that memory goes away', 34, C.green, LEFT); },
    };
  });

  picture('adapt-qlora', (p, svg) => {
    const g = G(svg);
    return {
      async four() { T(g, 60, 75, 'one frozen weight at 4 bits', 34, C.mute, LEFT); const L = range(16).map(i => box(g, 60 + i * 53, 105, 46, 90, GREY, { rx: 5 })); await wait(1700); for (const k of [3, 9, 6, 12, 7]) { L[k].setAttribute('fill', C.orange); await wait(300); L[k].setAttribute('fill', GREY); } L[7].setAttribute('fill', C.orange); text(g, 480, 255, '16 different values', 40, C.ink); },
      async drop() { for (const [i, [t, v, c]] of [['LoRA', .25, '0.25 GB'], ['QLoRA', .0625, '0.06 GB']].entries()) { const y = 310 + i * 95; T(g, 60, y + 46, t, 34, C.ink, LEFT); const b = box(g, 210, y, 1, 68, GREY, { rx: 4 }); await wide(b, v * 1900, 600); box(g, 212 + v * 1900, y, 40, 68, C.orange, { rx: 4 }); text(g, 268 + v * 1900, y + 46, c, 36, C.ink, LEFT); await wait(900); } },
      async cost() { await clear(svg); for (const [i, t] of ['a little slower', 'slightly less accurate'].entries()) { show(card(svg, 260, 130 + i * 150, [t], { size: 42, fill: '#f0c2b8', w: 460 })); await wait(1600); } },
      async recap() { await clear(svg); const h = stack(svg, 90, 330); h.b[0].adapt(1); const d = G(h, 255, 15); S('circle', { r: 17, fill: C.orange, stroke: '#fff', 'stroke-width': 4 }, d); await fly(d, 255, h.y(1) + 17, 2600); text(h, 480, 250, 'through every block,', 38, C.ink, LEFT); text(h, 480, 300, 'to the lowest adapter', 38, C.orange, LEFT); },
      async open() { await clear(svg); const m = mat(svg, 300, 100, 300, 250, 'frozen'); m.adapt(1); await wait(800); await fly(m.a, 130, -10, 700); text(svg, 480, 470, 'keep it apart, or add it in?', 44, C.orange); },
    };
  });

  // ---- the viewer places the adapters and reads the memory ----
  picture('adapt-yourself', (p, svg) => {
    const g = G(svg), st = put(stack(g, 60, 250), 0, 0, .92); let o = { every: 1, r: 16, n: 12 }, d = G(svg);
    const B = buttons(p, ['Query and value', 'Every matrix', 'Rank 8', 'Rank 16', 'Rank 64', 'Top block', 'Top 3', 'All 12'], i => { if (i < 2) o.every = i; else if (i < 5) o.r = [8, 16, 64][i - 2]; else o.n = [1, 3, 12][i - 5]; paint(); }); [...B].forEach(b => { b.style.fontSize = '14px'; b.style.padding = '0 8px'; b.style.marginRight = '4px'; });
    function paint() {
      const one = o.every ? 4 * 1536 * o.r + 2 * 3840 * o.r : 2 * 1536 * o.r, n = one * o.n, gb = n * 16 / 1e9; st.b.forEach((b, i) => { const v = i >= 12 - o.n; if (!!b.a !== v) b.adapt(v); b.r.setAttribute('fill', v ? '#5d6880' : '#cfc6b0'); }); d.remove(); d = G(svg);
      [['trained numbers', (n / 1e6).toFixed(2) + ' million', C.orange], ['share of the model', (n / 1.244e8 * 100).toFixed(2) + '%', C.orange], ['the frozen model', '0.25 GB', C.mute], ['the adapter', gb.toFixed(3) + ' GB', C.orange], ['blocks with values kept', o.n + ' of 12', C.ink]].forEach(([k, v, c], i) => { T(d, 705, 80 + i * 78, k, 28, C.mute, RIGHT); T(d, 722, 80 + i * 78, v, 34, c, LEFT); });
      lit(B, [!o.every, o.every, o.r === 8, o.r === 16, o.r === 64, o.n === 1, o.n === 3, o.n === 12]); p.caption.innerHTML = '<p>' + (o.n < 12 ? 'The backward pass ends early, but the blocks below cannot change.' : 'The gradient travels through all 12 blocks, whatever the rank is.') + '</p>';
    }
    paint(); return { play: stay(p) };
  });
})();
