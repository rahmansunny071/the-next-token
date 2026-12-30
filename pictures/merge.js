// Pictures for "Merging an adapter, and training with one". The counts, the files and the settings are from chapter 4, section 3.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, PALE, clear, show, box, wide, card, buttons, stay, arrow, range, pulse, line, sheet } = PLAY.film.post;
  const GREY = '#8d97ab';
  const text = (par, x, y, t, s, c, at) => show(T(par, x, y, t, s, c || C.ink, at || BOLD));
  const thin = (par, x, y, s) => { const g = G(par, x, y); g.a = G(g); box(g.a, 0, 0, 20, s, C.orange); g.b = G(g, 32, 0); box(g.b, 0, 0, s, 20, C.green); return g; };

  picture('merge-add', (p, svg) => {
    const g = G(svg), s = 230; let W, t, m, plus;
    return {
      async multiply() { W = sheet(g, 80, 110, s, GREY, 10); T(W, s / 2, s / 2 + 10, 'frozen', 40, '#fff', BOLD); plus = T(g, 385, 240, '+', 64, C.ink, BOLD); t = thin(g, 460, 110, s); show(W); show(t); text(g, 590, 380, '12,288 numbers', 32, C.orange); await wait(1500); m = sheet(g, 470, 110, s, '#e6a377', 10); m.setAttribute('opacity', 0); fade(t, 0, 500); m.op = 0; await fade(m, 1, 700); T(g, 780, 240, '× scale', 38, C.ink, BOLD); await wait(1700); text(g, 195, 380, '589,824 numbers', 32, C.mute); },
      async same() { [...g.children].filter(e => e.tagName === 'text').forEach(e => e.remove()); fly(W, 365, 110, 900); await fly(m, 365, 110, 900); m.remove(); W.querySelector('rect').setAttribute('fill', C.blue); W.querySelector('text').textContent = 'merged'; await pop(W, 400); text(g, 480, 420, '589,824 numbers', 42, C.ink); },
      async speed() { for (const [i, t] of ['the same shape', 'the same size', 'the same speed'].entries()) { text(g, 170 + i * 310, 495, t, 34, C.green); await wait(1100); } },
    };
  });

  picture('merge-files', (p, svg) => {
    const g = G(svg), big = (x, y, t, s) => { const h = sheet(g, x, y, s || 140, C.blue, 8); T(h, (s || 140) / 2, (s || 140) / 2 + 12, t, 34, '#fff', BOLD); return h; }; let L;
    return {
      async full() { L = range(10).map(i => big(70 + (i % 5) * 170, 60 + Math.floor(i / 5) * 175, '8 GB')); for (const h of L) { hide(h); } for (const h of L) { fade(h, 1, 200).catch(() => {}); await wait(200); } text(g, 480, 460, '10 × 8 GB', 46, C.ink); },
      async small() { await clear(svg); const h = G(svg), b = sheet(h, 90, 110, 230, C.blue, 10); T(b, 115, 128, '8 GB', 46, '#fff', BOLD); show(b); await wait(1400); const A = []; for (const i of range(10)) { const a = G(h, 440 + (i % 5) * 100, 130 + Math.floor(i / 5) * 120); box(a, 0, 0, 12, 60, C.orange, { rx: 3 }); box(a, 18, 0, 50, 12, C.orange, { rx: 3 }); show(a); A.push(a); await wait(120); } text(h, 665, 370, '10 × 66 MB', 44, C.orange); await wait(1500); for (const i of [0, 6, 3]) { const a = A[i], q = Object.assign({}, a.pos); await fly(a, 330, 110, 500); await wait(500); await fly(a, q.x, q.y, 400); } },
      async price() { text(svg, 480, 470, 'a little extra work at each adapted layer', 38, C.ink); },
    };
  });

  picture('merge-order', (p, svg) => {
    const g = G(svg), X = v => 90 + v * 780, axis = (y, n, c) => { S('path', { d: `M90 ${y} H870`, stroke: C.ink, 'stroke-width': 4 }, g); range(n).forEach(k => S('path', { d: `M${X(k / (n - 1))} ${y - 13} v26`, stroke: c, 'stroke-width': n > 20 ? 3 : 7 }, g)); }, ball = (v, y, c) => { const d = G(g, X(v), y); S('circle', { r: 18, fill: c, stroke: '#fff', 'stroke-width': 4 }, d); show(d); return d; };
    return {
      async order() { for (const [i, t] of ['a small change', 'round to 4 bits'].entries()) { const c = chip(g, 270 + i * 420, 200, t, { size: 38, w: 360, fill: i ? C.blue : C.orange, ink: '#fff' }); show(c); } text(g, 480, 340, 'which first?', 46, C.ink); },
      async first() { await clear(svg); const h = G(svg); g.replaceChildren(); svg.appendChild(g); fade(g, 1, 10); h.remove(); T(g, 90, 70, 'full precision: the change is kept', 34, C.green, LEFT); axis(140, 80, '#a9c9bd'); const a = ball(.36, 140, GREY); await wait(1300); await fly(a, X(.385), 140, 600); a.querySelector('circle').setAttribute('fill', C.orange); await wait(1300); T(g, 90, 300, 'already 4 bits: it is rounded away', 34, RED, LEFT); axis(370, 16, GREY); const b = ball(5 / 15, 370, GREY); await wait(1200); await fly(b, X(5 / 15 + .025), 370, 500); await wait(300); await fly(b, X(5 / 15), 370, 300); text(g, 480, 470, 'back where it was', 38, RED); },
      async room() { await clear(svg); box(svg, 120, 110, 330, 300, 'none', { stroke: C.ink, 'stroke-width': 6 }); T(svg, 285, 455, 'the machine', 34, C.mute, BOLD); const q = sheet(svg, 220, 270, 130, GREY, 6); T(q, 65, 75, '4 bits', 30, '#fff', BOLD); show(q); await wait(1300); const f = sheet(svg, 560, 90, 340, C.blue, 12); T(f, 170, 182, '16 bits', 50, '#fff', BOLD); show(f); await wait(700); text(svg, 730, 480, 'needed for the merge', 34, C.blue); },
    };
  });

  picture('merge-steps', (p, svg) => {
    const g = G(svg); let W, a, z;
    return {
      async freeze() { W = sheet(g, 330, 130, 230, C.blue, 10); g.t = T(W, 115, 128, 'a matrix', 38, '#fff', BOLD); show(W); await wait(500); W.querySelector('rect').setAttribute('fill', GREY); g.t.textContent = 'frozen'; },
      async wrap() { const o = box(g, 290, 60, 560, 350, 'none', { stroke: C.ink, 'stroke-width': 5, 'stroke-dasharray': '16 10', rx: 16 }); show(o); T(g, 570, 105, 'the new layer', 32, C.ink, BOLD); await wait(2600); a = G(g, 580, 130); box(a, 0, 0, 24, 230, C.orange); show(a); await wait(700); z = G(g, 615, 130); box(z, 0, 0, 215, 42, PALE, { stroke: C.green, 'stroke-width': 4 }); T(z, 107, 31, '0  0  0  0  0', 28, C.mute, BOLD); show(z); },
      async hand() { chip(g, 150, 330, 'optimizer', { size: 34, w: 210, fill: C.purple, ink: '#fff' }); line(g, 'M150 300 C150 20 590 -10 592 118', C.purple, 6); line(g, 'M150 300 C160 -20 720 -20 725 118', C.purple, 6); },
      async train() { for (const k of range(4)) { a.querySelector('rect').setAttribute('fill', k % 2 ? C.orange : C.gold); z.querySelector('rect').setAttribute('fill', k % 2 ? '#a9d3c3' : C.gold); await wait(350); } z.querySelector('rect').setAttribute('fill', C.green); z.querySelector('text').textContent = ''; await wait(900); text(g, 570, 480, 'save the adapter, or merge it', 40, C.orange); },
    };
  });

  picture('merge-settings', (p, svg) => {
    const g = G(svg), X = v => 100 + v * 11.8;
    return {
      async rank() { T(g, 100, 70, 'rank', 36, C.mute, LEFT); S('path', { d: `M100 250 H880`, stroke: C.ink, 'stroke-width': 5 }, g); for (const v of [4, 8, 16, 64]) { S('path', { d: `M${X(v)} 238 v24`, stroke: C.ink, 'stroke-width': 4 }, g); T(g, X(v), 300, v, 32, C.mute, BOLD); } await wait(1100); show(box(g, X(4), 200, X(8) - X(4), 48, C.green)); text(g, X(4) - 10, 180, 'format, style', 32, C.green, LEFT); await wait(2200); const b = box(g, X(16), 200, 1, 48, C.orange); await wide(b, X(64) - X(16), 700); text(g, X(40), 180, 'a new skill', 32, C.orange); },
      async low() { const d = G(g, X(4), 370); S('path', { d: 'M0 -30 l-16 30 h32 Z', fill: C.dark }, d); show(d); await wait(700); for (const v of [8, 16, 32]) { await fly(d, X(v), 370, 500); await wait(250); } text(g, 480, 450, 'start low, then raise it', 40, C.ink); },
      async rate() { await clear(svg); for (const [i, [t, w, c, v]] of [['all weights', 70, C.blue, ''], ['an adapter', 700, C.orange, 'ten times higher']].entries()) { const y = 110 + i * 190; T(svg, 60, y, t, 36, C.mute, LEFT); const b = box(svg, 60, y + 25, 1, 74, c); await wide(b, w, 700); if (v) T(svg, 410, y + 74, v, 38, '#fff', BOLD); await wait(1000); } text(svg, 480, 480, 'a small adapter needs larger steps', 38, C.ink); },
    };
  });

  picture('merge-wrong', (p, svg) => {
    const g = G(svg);
    return {
      async same() { for (const [i, t] of ['the base model', 'with the adapter'].entries()) { const x = 80 + i * 430; T(g, x, 90, t, 34, C.mute, LEFT); show(card(g, x, 120, ['the same answer'], { size: 38, fill: i ? '#f0c2b8' : '#a9d3c3', w: 370 })); await wait(800); } text(g, 477, 300, '=', 90, RED); },
      async zero() { await clear(svg); const h = G(svg); box(h, 90, 80, 26, 280, C.orange); box(h, 140, 80, 420, 56, PALE, { stroke: RED, 'stroke-width': 5 }); T(h, 350, 121, '0  0  0  0  0  0  0', 36, C.mute, BOLD); T(h, 350, 190, 'still zero', 40, RED, BOLD); await wait(3400); show(card(h, 200, 270, ['trainable parameters: 0'], { size: 40, fill: C.dark, ink: '#fff' })); await wait(700); text(h, 480, 450, 'print it before the run', 40, C.ink); },
      async base() { await clear(svg); for (const [i, [t, c, v, k]] of [['its own base', GREY, 'a correction', C.green], ['another base', '#b98d7f', 'nonsense', RED]].entries()) { const x = 110 + i * 420, W = sheet(svg, x, 100, 220, c, 9); T(W, 110, 122, t, 30, '#fff', BOLD); show(W); show(box(svg, x + 230, 100, 18, 220, C.orange)); show(box(svg, x + 258, 100, 90, 18, C.orange)); await wait(500); text(svg, x + 130, 390, v, 42, k); await wait(1300); } },
      async recap() { await clear(svg); for (const [i, [a, b, c, v]] of [['merge', 'quantise', C.green, 'the change is kept'], ['quantise', 'merge', RED, 'rounded away']].entries()) { const y = 170 + i * 170; chip(svg, 190, y, a, { size: 36, w: 220, fill: c, ink: '#fff' }); arrow(svg, 310, y, 370, y, C.dark); chip(svg, 490, y, b, { size: 36, w: 220, fill: c, ink: '#fff' }); await wait(500); text(svg, 625, y + 12, v, 34, c, LEFT); await wait(700); } },
      async open() { await clear(svg); show(card(svg, 200, 130, ['one accelerator', '529 seconds'], { size: 58, fill: '#fbe3d3' })); await wait(700); text(svg, 480, 420, 'one real run', 48, C.orange); },
    };
  });

  // ---- the viewer finds what went wrong with an adapter ----
  picture('merge-yourself', (p, svg) => {
    const K = ['Rank too low', 'Learning rate', 'Adapter not trained', 'Merged too late', 'Wrong base model', 'New rows frozen'], W = [['The training loss will not fall far enough.', 0, 'Adapt every matrix first. Then raise the rank.'], ['The loss jumps at the start.', 1, 'The scale was raised, and the two multiply. Lower the learning rate by the same factor.'], ['It answers exactly like the base model.', 2, 'The matrix of zeros is still zero. Print the number of trainable parameters.'], ['The merged model is worse than before.', 3, 'It was merged into weights that were already quantised.'], ['The adapter gives nonsense.', 4, 'An adapter is a correction to one specific set of weights.'], ['New special tokens are never learned.', 5, 'The embedding table is frozen. Mark its new rows trainable.']];
    const g = G(svg); let q = 0, a = -1, ok = 0; const B = buttons(p, [...K, 'Next'], i => { if (i === 6) { q = (q + 1) % 6; a = -1; if (!q) ok = 0; } else if (a < 0) { a = i; if (i === W[q][1]) ok++; } paint(); });
    [...B].forEach(b => { b.style.fontSize = '13px'; b.style.padding = '0 7px'; b.style.marginRight = '4px'; });
    function paint() { g.replaceChildren(); const [t, r, why] = W[q]; T(g, 480, 80, `symptom ${q + 1} of 6`, 30, C.mute, BOLD); const c = card(g, 0, 0, [t], { size: 36, fill: '#f0c2b8' }); put(c, 480 - c.w / 2, 130); if (a >= 0) { arrow(g, 480, 215, 480, 260, C.dark); T(g, 480, 320, K[r], 46, a === r ? C.green : RED, BOLD); T(g, 480, 375, a === r ? 'found' : 'you chose: ' + K[a], 30, C.mute, BOLD); T(g, 480, 430, `${ok} found so far`, 28, C.mute, BOLD); } B.on(a); p.caption.innerHTML = '<p>' + (a < 0 ? 'What went wrong?' : why) + '</p>'; }
    paint(); return { play: stay(p) };
  });
})();
