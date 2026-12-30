// Pictures for "Soft labels". Cat, kitten and dog, the scores and the probabilities are from chapter 4, section 4; the last picture computes them.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, range, pulse, sheet, lit } = PLAY.film.post;
  const GREY = '#8d97ab', N = ['cat', 'kitten', 'dog'];
  const text = (par, x, y, t, s, c, at) => show(T(par, x, y, t, s, c || C.ink, at || BOLD));
  const soft = (z, t) => { const e = z.map(v => Math.exp(v / t)), s = e.reduce((a, b) => a + b); return e.map(v => v / s); };
  // three bars, cat, kitten and dog, at x with full height h; set(values, labels) moves them
  const trio = (par, x, y, h, c, w = 80, gap = 40) => { const g = G(par), B = N.map((t, i) => { const X = x + i * (w + gap); T(g, X + w / 2, y + 38, t, 30, C.mute, BOLD); const b = box(g, X, y, w, 0, c); b.t = T(g, X + w / 2, y - 12, '', 30, c, BOLD); b.v = 0; return b; }); g.to = (v, L, ms = 700) => Promise.all(B.map((b, i) => { const a = b.v; b.v = v[i]; b.t.textContent = ''; const put1 = k => { const H = Math.max(2, (a + (v[i] - a) * k) * h); b.setAttribute('height', H); b.setAttribute('y', y - H); }; if (!ms) { put1(1); b.t.textContent = L[i]; b.t.setAttribute('y', y - v[i] * h - 12); return; } return (async () => { for (let k = 1; k <= 14; k++) { put1(k / 14); await wait(ms / 14); } b.t.textContent = L[i]; b.t.setAttribute('y', y - Math.max(2, v[i] * h) - 12); })(); })); return g; };

  picture('soft-problem', (p, svg) => {
    const g = G(svg); let L, M;
    return {
      async sizes() { L = sheet(g, 110, 70, 300, C.purple, 12); L.t = T(L, 150, 162, 'large', 48, '#fff', BOLD); show(L); text(g, 260, 425, 'better, and costs more', 34, C.purple); await wait(2600); M = sheet(g, 660, 260, 110, C.orange, 4); M.t = T(M, 55, -16, 'small', 34, C.orange, BOLD); show(M); text(g, 715, 425, 'cheap, and worse', 34, C.orange); },
      async distil() { [...g.children].filter(e => e.tagName === 'text').forEach(e => e.remove()); await wait(600); M.t.textContent = 'student'; await wait(900); L.t.textContent = 'teacher'; arrow(g, 440, 315, 630, 315, C.dark); await wait(1500); text(g, 540, 285, 'behave like it', 28, C.ink); },
      async three() { await clear(svg); for (const [i, [t, s, c]] of [['its text', 'only the output', GREY], ['its probabilities', 'every score, at every position', C.purple], ['its hidden vectors', 'the inside of the teacher', GREY]].entries()) { const y = 100 + i * 135, h = chip(svg, 250, y, t, { size: 36, w: 370, fill: c, ink: '#fff' }); show(h); text(svg, 465, y + 12, s, 31, C.mute, LEFT); await wait(1100); } },
    };
  });

  picture('soft-label', (p, svg) => {
    let a, b, g = G(svg);
    return {
      async hard() { a = trio(g, 90, 370, 270, C.blue); show(a); a.to([1, 0, 0], ['1', '0', '0'], 900); await wait(1500); text(g, 250, 470, 'the hard label', 36, C.blue); },
      async soft() { b = trio(g, 540, 370, 270, C.purple); show(b); await b.to([.82, .11, .07], ['0.82', '0.11', '0.07'], 1200); await wait(1500); text(g, 700, 470, 'the soft label', 36, C.purple); },
      async says() { a.style.transition = 'opacity .5s'; a.style.opacity = .25; const r = S('rect', { x: 645, y: 285, width: 260, height: 140, rx: 14, fill: 'none', stroke: C.orange, 'stroke-width': 6 }, g); show(r); },
      async rank() { await clear(svg); g = G(svg); for (const i of range(90)) box(g, 60 + i * 9.3, 370 - 270 * Math.pow(i + 1, -.8), 6.5, 270 * Math.pow(i + 1, -.8), C.purple, { rx: 2 }); show(g); await wait(1300); text(g, 480, 440, 'tens of thousands of tokens, all ranked', 38, C.ink); },
    };
  });

  picture('soft-far', (p, svg) => {
    const g = G(svg); let t, s;
    return {
      async student() { t = trio(g, 90, 330, 260, C.purple); s = trio(g, 540, 330, 260, C.orange); T(g, 250, 425, 'teacher', 34, C.purple, BOLD); T(g, 700, 425, 'student', 34, C.orange, BOLD); t.to([.82, .11, .07], ['0.82', '0.11', '0.07'], 0); s.to([.47, .47, .06], ['0.47', '0.47', '0.06'], 1000); },
      async gap() { await clear(svg); const h = G(svg); for (const [i, [a, b]] of [[.82, .47], [.11, .47], [.07, .06]].entries()) { const y = 70 + i * 125; T(h, 60, y + 45, N[i], 34, C.ink, LEFT); show(box(h, 210, y, a * 600, 34, C.purple)); show(box(h, 210, y + 40, b * 600, 34, C.orange)); await wait(600); if (i < 2) show(box(h, 210 + Math.min(a, b) * 600, y + (a > b ? 40 : 0), Math.abs(a - b) * 600, 34, 'none', { stroke: RED, 'stroke-width': 4, 'stroke-dasharray': '9 7' })); await wait(500); } text(h, 480, 480, 'the loss grows with the gaps', 38, RED); },
      async same() { await clear(svg); const h = G(svg); T(h, 90, 110, 'before', 34, C.mute, LEFT); show(card(h, 90, 135, ['the target: one correct token'], { size: 38, fill: '#dbe5f3', w: 720 })); await wait(2400); T(h, 90, 290, 'now', 34, C.mute, LEFT); show(card(h, 90, 315, ["the target: the teacher's distribution"], { size: 38, fill: '#e2d8ee', w: 720 })); },
    };
  });

  picture('soft-temp', (p, svg) => {
    let g = G(svg), b;
    return {
      async sure() { b = trio(g, 230, 390, 290, C.purple, 120, 70); show(b); await b.to(soft([8, 2, 1], 1), ['0.997', '?', '?'], 900); },
      async hidden() { b.to(soft([8, 2, 1], 1), ['0.997', '0.002', '0.001'], 0); await wait(500); show(S('rect', { x: 405, y: 335, width: 350, height: 110, rx: 14, fill: 'none', stroke: C.orange, 'stroke-width': 6 }, g)); },
      async divide() { await clear(svg); g = G(svg); chip(g, 230, 160, 'the scores', { size: 42, w: 270, fill: C.purple, ink: '#fff' }); T(g, 420, 178, '÷', 60, C.ink, BOLD); show(g); await wait(1500); const t = chip(g, 640, 160, 'the temperature', { size: 42, w: 370, fill: C.orange, ink: '#fff' }); pop(t); await wait(1500); arrow(g, 480, 220, 480, 300, C.dark); text(g, 480, 370, 'the probabilities', 44, C.ink); },
      async flat() { await clear(svg); g = G(svg); b = trio(g, 230, 390, 290, C.purple, 120, 70); show(b); b.to([.82, .11, .07], ['0.82', '0.11', '0.07'], 0); g.t = T(g, 850, 80, 'temperature 1', 32, C.orange, RIGHT); await wait(1500); g.t.textContent = 'temperature 4'; await b.to([.47, .28, .25], ['0.47', '0.28', '0.25'], 1400); },
      async order() { text(g, 480, 490, 'cat, then kitten, then dog', 38, C.ink); },
    };
  });

  picture('soft-scale', (p, svg) => {
    let g = G(svg);
    const pair = (x, t, v, w) => { const h = G(g); T(h, x + 170, 60, t, 32, C.mute, BOLD); [[v, C.purple], [w, C.orange]].forEach(([q, c], k) => q.forEach((z, i) => box(h, x + i * 115 + k * 42, 300 - z * 230, 38, z * 230, c))); N.forEach((n, i) => T(h, x + i * 115 + 40, 336, n, 27, C.mute, BOLD)); show(h); };
    return {
      async shrink() { pair(90, 'temperature 1', soft([3, 1, .5], 1), soft([2, 2, 0], 1)); await wait(1300); pair(530, 'temperature 4', soft([3, 1, .5], 4), soft([2, 2, 0], 4)); await wait(1200); T(g, 60, 410, 'loss', 32, RED, LEFT); show(box(g, 150, 382, 250, 38, RED)); await wait(400); show(box(g, 570, 382, 20, 38, RED)); g.n = G(g); },
      async back() { const f = chip(g, 720, 460, '× the factor', { size: 34, w: 240, fill: C.green, ink: '#fff' }); pop(f); await wait(700); const b = box(g, 570, 382, 20, 38, C.green); await wide(b, 306, 900); },
      async recap() { await clear(svg); for (const [i, [t, c, L]] of [['hard', C.blue, ['cat']], ['soft', C.purple, ['cat', 'kitten', 'dog']]].entries()) { const y = 130 + i * 190; show(chip(svg, 180, y, t, { size: 44, w: 190, fill: c, ink: '#fff' })); for (const [k, w] of L.entries()) { text(svg, 400 + k * 200, y + 15, w, 44 - k * 6, C.ink); await wait(250); } } },
      async open() { await clear(svg); const t = sheet(svg, 150, 110, 240, C.purple, 9); T(t, 120, 132, 'teacher', 44, '#fff', BOLD); show(t); await wait(900); arrow(svg, 420, 230, 520, 230, C.dark); show(card(svg, 550, 190, ['only its text'], { size: 42, fill: '#fff' })); },
    };
  });

  // ---- the viewer turns the temperature ----
  picture('soft-yourself', (p, svg) => {
    const Z = [[3, 1, .5], [8, 2, 1]], Q = [2, 2, 0], TT = [1, 2, 4, 8], g = G(svg); let t = 0, z = 0, m = 0;
    const B = buttons(p, ['Temperature 1', '2', '4', '8', 'Confident teacher', 'Multiply by T²'], i => { if (i < 4) t = i; else if (i === 4) z = 1 - z; else m = 1 - m; paint(); });
    function paint() {
      g.replaceChildren(); const a = soft(Z[z], TT[t]), b = soft(Q, TT[t]), kl = a.reduce((s, v, i) => s + v * Math.log(v / b[i]), 0), L = m ? kl * TT[t] ** 2 : kl, f = v => v < .01 ? v.toFixed(3) : v > .99 ? v.toFixed(3) : v.toFixed(2);
      const A = trio(g, 90, 300, 200, C.purple), D = trio(g, 540, 300, 200, C.orange); A.to(a, a.map(f), 0); D.to(b, b.map(f), 0); T(g, 250, 50, 'teacher', 32, C.purple, BOLD); T(g, 700, 50, 'student', 32, C.orange, BOLD);
      T(g, 60, 410, 'loss', 32, RED, LEFT); const w = L * 145; box(g, 150, 382, Math.max(3, w), 38, RED); T(g, 170 + w, 411, L < .1 ? L.toFixed(3) : L.toFixed(2), 32, RED, LEFT);
      lit(B, [0, 1, 2, 3].map(i => i === t).concat([!!z, !!m])); p.caption.innerHTML = `<p>${Math.round((1 - a[0]) * 100)}% of the target is on kitten and dog. ${m && t ? (z ? 'With the factor, the loss no longer shrinks.' : 'The factor keeps the loss about as large as before.') : t ? 'The loss is smaller, because the two distributions are more alike.' : 'Raise the temperature, and watch the order stay the same.'}</p>`;
    }
    paint(); return { play: stay(p) };
  });
})();
