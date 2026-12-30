// Pictures for "What reaches the draw". The four probabilities at each temperature, and the draw of 0.80, are from chapter 7, section 8.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const { TRACK, PINK, MINT, SKY, SAND, GREY, PLUM, cap, kv, row, pile, climb, block, person } = PLAY.film.run;

  const CO = [C.blue, C.green, C.orange, PLUM], P1 = [.64, .24, .09, .03], P5 = [.87, .12, .02, 0], P2 = [.46, .28, .17, .10], pc = v => Math.round(v * 100) + '%';
  // Four bars that can change their height.
  const bars = (g, P, o = {}) => { const h = G(g), y = o.y || 440, k = o.k || 370, w = 130, X = i => (o.x || 120) + i * 190; h.b = P.map((v, i) => { const r = box(h, X(i), y - v * k, w, Math.max(2, v * k), CO[i], { rx: 6 }), t = T(h, X(i) + w / 2, y - v * k - 14, pc(v), 34, C.ink, BOLD); T(h, X(i) + w / 2, y + 40, 'token ' + (i + 1), 28, C.mute, BOLD); return { r, t, v }; }); h.to = (Q, ms) => Promise.all(h.b.map((b, i) => { const a = b.v; b.v = Q[i]; b.t.textContent = pc(Q[i]); return tween(ms || 800, m => { const v = a + (Q[i] - a) * m; b.r.setAttribute('y', y - v * k); b.r.setAttribute('height', Math.max(2, v * k)); b.t.setAttribute('y', y - v * k - 14); }); })); return h; };
  const strip = (g, y, P, h = 90) => { let x = 60; return P.map((v, i) => { const w = v * 840, q = G(g); box(q, x, y, Math.max(2, w - 4), h, CO[i], { rx: 5 }); if (w > 60) T(q, x + w / 2, y + h / 2 + 13, pc(v), 36, '#fff', BOLD); x += w; return q; }); };
  picture('sa-heat', (p, svg) => {
    const g = G(svg); let B, t;
    return {
      async bars() { B = bars(g, P1); show(B); t = T(g, 920, 60, '', 40, C.orange, RIGHT); },
      async cold() { await wait(1200); t.textContent = 'temperature 0.5'; await B.to(P5, 1200); },
      async hot() { t.textContent = 'temperature 2'; await B.to(P2, 1500); },
      async order() { t.textContent = 'the same order'; for (const Q of [P1, P5, P2]) { await B.to(Q, 700); await wait(200); } },
      async zero() { t.textContent = 'temperature 0'; await B.to([1, 0, 0, 0], 700); },
    };
  });
  picture('sa-tail', (p, svg) => {
    const g = G(svg);
    return {
      async many() { range(120).forEach(i => box(g, 60 + i * 7, 420 - 330 * Math.exp(-i / 5) - 5, 5, 330 * Math.exp(-i / 5) + 5, i < 14 ? C.blue : RED, { rx: 1 })); show(g); await wait(2700); cap(g, 540, 360, 'tens of thousands of tokens', RED, 36); },
      async once() { const l = line(g, 'M640 220 V385', C.orange, 8); show(l); await wait(1300); const c = card(g, 130, 60, ['a good answer, going well, and then', 'nonsense nonsense nonsense'], { size: 36, w: 780 }); c.rows[1].setAttribute('fill', RED); show(c); },
    };
  });
  picture('sa-topk', (p, svg) => {
    let g = G(svg), B;
    return {
      async keep() { B = bars(g, P1); show(B); await wait(700); cap(g, 910, 60, 'k = 2', C.orange, 44, RIGHT); await wait(1500); await B.to([.64, .24, 0, 0], 700); },
      async grow() { await wait(700); await B.to([.73, .27, 0, 0], 900); },
      async fixed() { await clear(svg); g = G(svg); await wait(300); show(card(g, 60, 60, ['The capital of France is'], { size: 40 })); await wait(2500); show(chip(g, 780, 98, 'Paris', { size: 40, fill: C.green, ink: '#fff' })); await wait(700); show(card(g, 60, 220, ['My favourite food is'], { size: 40 })); for (const i of range(36)) { show(box(g, 60 + (i % 18) * 46, 330 + (i > 17) * 60, 38, 48, C.green)); await wait(40); } },
    };
  });
  picture('sa-topp', (p, svg) => {
    const g = G(svg); let S1, l;
    return {
      async add() { cap(g, 60, 70, 'add up from the top', C.ink, 38, LEFT); S1 = strip(g, 150, P1, 120); S1.forEach(e => hide(e)); for (const e of S1) { show(e); await wait(650); } },
      async stop() { l = line(g, `M${60 + .9 * 840} 110 V275`, C.dark, 7); show(l); cap(g, 60 + .9 * 840, 98, '90%', C.dark, 44); },
      async three() { cap(g, 60, 440, 'how many are kept?', C.orange, 44, LEFT); },
      async kept() { g.lastChild.remove(); line(g, `M${60 + .88 * 840} 290 V360 H640`, C.orange, 5); cap(g, 625, 373, 'before the third: 88%', C.orange, 36, RIGHT); await wait(3600); fade(S1[3], .12, 500).catch(() => {}); cap(g, 60, 460, 'three kept', C.green, 44, LEFT); },
    };
  });
  picture('sa-draw', (p, svg) => {
    const g = G(svg);
    return {
      async line() { show(strip(g, 150, [.73, .27], 130)[0].parentNode); cap(g, 60, 90, 'top-k, two tokens', C.mute, 36, LEFT); cap(g, 62, 330, '0', C.mute, 32); cap(g, 895, 330, '1', C.mute, 32); },
      async pick() { const a = G(g, 60, 0); line(a, 'M0 300 V360 M-16 318 L0 300 L16 318', C.orange, 8); T(a, 0, 410, '0.80', 44, C.orange, BOLD); await wait(900); await fly(a, 60 + .8 * 840, 0, 1300); },
      async again() { const L = G(g); for (const [i, x] of [.31, .9, .12, .55, .77, .4].entries()) { show(chip(L, 130 + i * 140, 475, x < .73 ? '1' : '2', { size: 36, w: 90, fill: CO[+(x > .73)], ink: '#fff' })); await wait(420); } },
    };
  });
  picture('sa-order', (p, svg) => {
    let g = G(svg);
    const topp = async (y, P, t, n) => { cap(g, 60, y - 18, t, C.mute, 32, LEFT); const s = strip(g, y, P, 90); show(line(g, `M${60 + .8 * 840} ${y - 14} V${y + 104}`, C.dark, 6)); await wait(900); s.slice(n).forEach(e => fade(e, .13, 400).catch(() => {})); await wait(300); cap(g, 60, y + 135, n + ' kept', C.green, 36, LEFT); };
    return {
      async first() { for (const [i, t] of ['temperature', 'top-k', 'top-p', 'the draw'].entries()) { const y = 80 + i * 115; await pop(hide(chip(g, 480, y, t, { size: 40, w: 360, fill: [C.orange, C.blue, C.green, C.dark][i], ink: '#fff' })), 300); if (i < 3) arrow(g, 480, y + 40, 480, y + 72, C.mute, 5); await wait(500); } },
      async two() { await clear(svg); g = G(svg); cap(g, 60 + .8 * 840, 55, '80%', C.dark, 34); await topp(90, P1, 'temperature 1', 2); },
      hot: () => topp(315, P2, 'temperature 2', 3),
      async use() { await clear(svg); g = G(svg); for (const [i, [t, v, w]] of [['code', '0 to 0.3', .3], ['conversation', 'about 0.7', .7], ['stories', 'about 1', 1]].entries()) { const y = 90 + i * 135; cap(g, 330, y + 55, t, C.ink, 38, RIGHT); wide(box(g, 350, y, 1, 84, [C.blue, C.green, C.orange][i]), w * 330, 500); cap(g, 370 + w * 330, y + 55, v, C.ink, 36, LEFT); await wait(1500); } },
      async recap() { await clear(svg); g = G(svg); cap(g, 60, 90, 'sure', C.ink, 38, LEFT); show(box(g, 60, 110, 800, 90, C.blue)); await wait(400); cap(g, 60, 300, 'not sure', C.ink, 38, LEFT); range(28).forEach(i => show(box(g, 60 + i * 29, 320, 25, 90, C.green, { rx: 3 }))); },
      async open() { await clear(svg); g = G(svg); show(bars(g, [1, 0, 0, 0])); cap(g, 620, 240, 'safe?', C.orange, 64); },
    };
  });

  // ---- the viewer sets the sampler ----
  picture('sa-yourself', (p, svg) => {
    const g = G(svg), Z = [2, 1, 0, -1], TT = [.5, 1, 2], PP = [1, .9, .8], KK = [4, 2]; let t = 1, k = 0, q = 0, n = [0, 0, 0, 0];
    const dist = () => { const e = Z.map(z => Math.exp(z / TT[t])), s = e.reduce((a, b) => a + b), P = e.map(x => x / s); let c = P.map((x, i) => i < KK[k] ? x : 0), m = c.reduce((a, b) => a + b), acc = 0; c = c.map(x => { const v = x / m, keep = acc < PP[q] - 1e-9; acc += v; return keep ? v : 0; }); m = c.reduce((a, b) => a + b); return c.map(x => x / m); };
    const paint = () => { g.replaceChildren(); const D = dist(); bars(g, D, { y: 350, k: 235, x: 60 }); T(g, 40, 55, 'temperature ' + TT[t] + ', top-k ' + (k ? '2' : 'off') + ', top-p ' + (q ? PP[q] : 'off'), 36, C.ink, LEFT); n.forEach((v, i) => T(g, 125 + i * 190, 440, String(v), 36, CO[i], BOLD)); T(g, 795, 440, 'drawn', 30, C.mute, LEFT); const s = D.filter(x => x).length; p.caption.innerHTML = '<p>' + (s === 1 ? 'Only one token can be drawn.' : ['', '', 'Two', 'Three', 'Four'][s] + ' tokens take part in the draw.') + ' Press Draw 20 to try it.</p>'; };
    buttons(p, ['Temperature', 'Top-k', 'Top-p', 'Draw 20'], i => { if (i < 3) n = [0, 0, 0, 0]; if (!i) t = (t + 1) % 3; else if (i === 1) k = 1 - k; else if (i === 2) q = (q + 1) % 3; else { const D = dist(); range(20).forEach(() => { let r = Math.random(), j = 0; while (j < 3 && r >= D[j]) r -= D[j++]; n[j]++; }); } paint(); });
    paint(); return { play: stay(p) };
  });
})();
