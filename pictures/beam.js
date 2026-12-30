// Pictures for "The best token is not always the best start". The two sequences, the loop and the forced format are from chapter 7, section 8.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const { TRACK, PINK, MINT, SKY, SAND, GREY, PLUM, cap, kv, row, pile, climb, block, person } = PLAY.film.run;

  const IDEA = 'I think that is a good idea.', node = (g, x, y, t, c, r = 44) => { const h = G(g, x, y); S('circle', { r, fill: c }, h); T(h, 0, 13, t, 38, '#fff', BOLD); return h; };
  const edge = (g, a, b, t, c, dy = -16) => { const h = G(g); line(h, `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`, c, 7); T(h, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + dy, t, 36, c, BOLD); return h; };
  picture('be-greedy', (p, svg) => {
    const g = G(svg); let c;
    return {
      async top() { for (const [i, v] of [.6, .25, .1, .05].entries()) show(box(g, 180 + i * 160, 400 - v * 480, 120, v * 480, i ? GREY : C.green)); await wait(1500); cap(g, 240, 460, 'always this one', C.green, 38); },
      async idea() { await clear(svg); c = G(svg); for (const [i, w] of IDEA.split(' ').entries()) { T(c, 60, 100, IDEA.split(' ').slice(0, i + 1).join(' '), 40, C.ink, LEFT); if (c.children[1]) c.firstChild.remove(); await wait(330); } },
      async again() { for (const i of [1, 2]) { await wait(900); show(T(c, 60, 100 + i * 70, IDEA, 40, RED, LEFT)); } },
      async limit() { for (const i of [3, 4]) { show(T(c, 60, 100 + i * 70, IDEA, 40, RED, LEFT)); await wait(400); } line(c, 'M60 415 H900', C.dark, 6); cap(c, 900, 470, 'length limit', C.dark, 38, RIGHT); },
    };
  });
  const A = [360, 130], B = [360, 390], R = [100, 260], A2 = [640, 130], B2 = [640, 390];
  const first = g => { node(g, ...R, '', C.dark, 28); };
  picture('be-paths', (p, svg) => {
    const g = G(svg);
    return {
      async fork() { first(g); await wait(1700); show(edge(g, [128, 245], [318, 145], '60%', C.green, -28)); show(node(g, ...A, 'A', C.green)); await wait(1200); show(edge(g, [128, 275], [318, 375], '40%', C.blue, 48)); show(node(g, ...B, 'B', C.blue)); },
      async best() { const r = S('circle', { cx: A[0], cy: A[1], r: 56, fill: 'none', stroke: C.orange, 'stroke-width': 7 }, g); show(r); cap(g, 360, 55, 'greedy', C.orange, 34); },
      async after() { await wait(1000); show(edge(g, [404, 130], [596, 130], '30%', C.green)); show(node(g, ...A2, '', C.green)); await wait(1700); show(edge(g, [404, 390], [596, 390], '90%', C.blue)); show(node(g, ...B2, '', C.blue)); },
      async end() { show(box(g, 720, 95, 90, 70, C.green)); show(box(g, 720, 355, 180, 70, C.blue)); cap(g, 810, 480, 'twice', C.blue, 44); },
    };
  });
  picture('be-beam', (p, svg) => {
    let g = G(svg);
    return {
      async two() { first(g); show(edge(g, [128, 245], [318, 145], '', C.green)); show(node(g, ...A, 'A', C.green)); show(edge(g, [128, 275], [318, 375], '', C.blue)); show(node(g, ...B, 'B', C.blue)); await wait(2300); cap(g, 360, 280, 'a beam of 2', C.orange, 38); },
      async extend() { const E = []; for (const [y, c, v] of [[130, C.green, [.18, .1, .05]], [390, C.blue, [.36, .03, .01]]]) for (const i of range(3)) { const Y = y - 85 + i * 85; line(g, `M404 ${y} L560 ${Y}`, c, 4); const n = node(g, 590, Y, '', c, 26); show(n); E.push([n, v[i]]); await wait(180); } await wait(1100); E.sort((a, b) => b[1] - a[1]).forEach(([n], i) => i > 1 ? fade(n, .15, 400).catch(() => {}) : S('circle', { r: 36, fill: 'none', stroke: C.orange, 'stroke-width': 6 }, n)); },
      async find() { cap(g, 650, 320, '36%', C.blue, 44, LEFT); cap(g, 650, 60, '18%', C.green, 44, LEFT); await wait(2700); cap(g, 920, 200, 'a beam of 1', C.mute, 32, RIGHT); cap(g, 920, 240, 'is greedy', C.mute, 32, RIGHT); },
      async use() { await clear(svg); g = G(svg); show(block(g, 60, 100, 400, 120, 'translation', C.green, 46)); cap(g, 260, 290, 'a beam', C.green, 42); await wait(2700); show(block(g, 500, 100, 400, 120, 'open text', C.orange, 46)); cap(g, 700, 290, 'sampling', C.orange, 42); },
    };
  });
  picture('be-edits', (p, svg) => {
    let g = G(svg); const H = [260, 210, 170, 120, 80], N = ['idea', 'good', 'plan', 'Paris', 'cat']; let B1;
    const base = () => { B1 = H.map((h, i) => { const q = G(g); q.r = box(q, 70 + i * 170, 400 - h, 130, h, C.blue); T(q, 135 + i * 170, 445, N[i], 32, C.ink, BOLD); return q; }); }, to = (i, h, c) => { const r = B1[i].r, a = +r.getAttribute('height'); r.setAttribute('fill', c); return tween(700, k => { const v = a + (h - a) * k; r.setAttribute('height', v); r.setAttribute('y', 400 - v); }); };
    return {
      async rep() { base(); show(g); await wait(3300); cap(g, 60, 60, 'repetition penalty', RED, 40, LEFT); to(0, 90, RED).catch(() => {}); await to(1, 70, RED); },
      async name() { await wait(600); to(3, 14, RED).catch(() => {}); cap(g, 645, 370, 'needed', RED, 32); },
      async bias() { await clear(svg); g = G(svg); base(); show(g); cap(g, 60, 60, 'logit bias', C.green, 40, LEFT); await wait(2300); await to(2, 290, C.green); await wait(700); await to(4, 2, RED); },
      async seed() { await clear(svg); g = G(svg); for (const i of range(2)) { cap(g, 60, 130 + i * 170, 'the same seed', C.mute, 38, LEFT); for (const [k, v] of ['0.31', '0.80', '0.12'].entries()) { show(chip(g, 460 + k * 180, 118 + i * 170, v, { size: 40, fill: SAND })); await wait(260); } } },
    };
  });
  picture('be-format', (p, svg) => {
    let g = G(svg); const MONO = Object.assign({}, LEFT, { 'font-family': 'ui-monospace, Menlo, monospace' });
    return {
      async json() { box(g, 60, 60, 840, 100, C.dark); T(g, 95, 125, '{"answer": "', 46, '#fff', MONO); show(g); },
      async legal() { const L = ['the', 'yes', 'Paris', 'no', 'cat', 'maybe']; const E = L.map((t, i) => { const c = chip(g, 170 + (i % 3) * 300, 260 + (i > 2) * 110, t, { size: 40, w: 230, fill: SKY }); show(c); return c; }); await wait(2600); E.forEach((e, i) => i % 2 ? i < 4 && e.rect.setAttribute('fill', MINT) : 0); E.forEach((e, i) => i !== 1 && i !== 3 && fade(e, .15, 500).catch(() => {})); },
      async yes() { await wait(1900); show(T(g, 440, 125, 'yes"}', 46, C.gold, MONO)); },
      async right() { await clear(svg); g = G(svg); box(g, 60, 60, 840, 100, C.dark); T(g, 95, 125, '{"answer": "yes"}', 46, '#fff', MONO); show(g); },
      async form() { cap(g, 260, 290, 'the form', C.ink, 44); cap(g, 260, 370, 'guaranteed', C.green, 44); await wait(1300); cap(g, 690, 290, 'the content', C.ink, 44); cap(g, 690, 370, 'up to the model', C.orange, 44); },
      async recap() { await clear(svg); g = G(svg); show(block(g, 60, 150, 400, 130, 'translation', C.green, 46)); show(block(g, 500, 150, 400, 130, 'a story', C.orange, 46)); cap(g, 480, 390, 'a beam for which?', C.ink, 46); },
      async open() { await clear(svg); g = G(svg); for (const i of range(5)) { show(box(g, 80 + i * 170, 190, 110, 110, C.orange)); if (i < 4) arrow(g, 196 + i * 170, 245, 244 + i * 170, 245, C.dark, 6); await wait(450); } cap(g, 480, 420, 'must each one wait?', C.ink, 48); },
    };
  });

  // ---- the viewer runs the beam ----
  picture('be-yourself', (p, svg) => {
    const g = G(svg); let w = 1, s = 0;
    const paint = () => {
      g.replaceChildren(); T(g, 920, 55, w === 1 ? 'greedy' : 'a beam of 2', 38, C.orange, RIGHT); first(g); const b = w === 2;
      if (s > 0) { edge(g, [128, 245], [318, 145], '0.6', C.green, -28); node(g, ...A, 'A', C.green); const h = G(g); edge(h, [128, 275], [318, 375], '0.4', C.blue, 48); node(h, ...B, 'B', C.blue); if (!b) h.setAttribute('opacity', .2); }
      if (s > 1) { edge(g, [404, 130], [596, 130], '0.3', C.green); node(g, ...A2, '', C.green); T(g, 700, 143, '0.18', 44, C.green, LEFT); if (b) { edge(g, [404, 390], [596, 390], '0.9', C.blue); node(g, ...B2, '', C.blue); T(g, 700, 403, '0.36', 44, C.blue, LEFT); S('circle', { cx: 750, cy: 388, r: 70, fill: 'none', stroke: C.orange, 'stroke-width': 7 }, g); } else S('circle', { cx: 750, cy: 128, r: 70, fill: 'none', stroke: C.orange, 'stroke-width': 7 }, g); }
      p.caption.innerHTML = '<p>' + [b ? 'Two sequences will be kept alive.' : 'Only the best sequence will be kept.', b ? 'Both first tokens are kept.' : 'A is more probable, so B is dropped.', b ? 'The sequence that begins with B is twice as probable.' : 'The better sequence, through B, was never looked at.'][s] + '</p>';
    };
    buttons(p, ['Next token', 'Greedy', 'Beam of 2'], i => { if (!i) s = (s + 1) % 3; else { w = i; s = 0; } paint(); });
    paint(); return { play: stay(p) };
  });
})();
