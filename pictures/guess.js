// Pictures for "Guess first, then check". The round for def add(a, b): and its times are from chapter 7, section 9.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const { TRACK, PINK, MINT, SKY, SAND, GREY, PLUM, cap, kv, row, pile, climb, block, person } = PLAY.film.run;

  const DR = ['return', 'a', '−', 'b'], TG = ['return', 'a', '+'], X = [200, 400, 560, 720], MONO = { 'font-family': 'ui-monospace, Menlo, monospace', 'font-weight': 600, 'text-anchor': 'start' };
  const ch = (g, x, y, t, c, ink = '#fff', w = 0) => chip(g, x, y, t, { size: 40, w: w || (t.length > 1 ? 180 : 100), fill: c, ink });
  const code = g => { const h = G(g); box(h, 60, 40, 840, 86, C.dark); T(h, 95, 97, 'def add(a, b):', 44, '#fff', MONO); return h; };
  picture('sp-wait', (p, svg) => {
    let g = G(svg);
    return {
      async chain() { for (const i of range(5)) { show(box(g, 60 + i * 178, 90, 130, 80, C.blue)); T(g, 125 + i * 178, 140, 'read', 32, '#fff', BOLD); show(chip(g, 125 + i * 178, 225, 'token', { size: 30, fill: C.orange, ink: '#fff' })); if (i < 4) arrow(g, 192 + i * 178, 130, 232 + i * 178, 130, C.dark, 5); await wait(1000); } },
      async idle() { cap(g, 60, 340, 'arithmetic', C.mute, 36, LEFT); box(g, 60, 360, 840, 80, TRACK); show(box(g, 60, 360, 8, 80, C.orange, { rx: 1 })); await wait(900); cap(g, 480, 413, 'idle', C.mute, 42); },
      async prefill() { await clear(svg); g = G(svg); show(block(g, 60, 140, 380, 120, 'one read', C.blue, 46)); arrow(g, 460, 200, 530, 200, C.dark); for (const i of range(5)) { show(box(g, 555 + i * 70, 155, 60, 90, C.orange)); await wait(200); } cap(g, 725, 320, 'several tokens', C.orange, 38); },
    };
  });
  picture('sp-draft', (p, svg) => {
    const g = G(svg);
    return {
      async text() { show(code(g)); await wait(700); show(block(g, 60, 190, 190, 110, 'draft', C.orange, 38)); cap(g, 155, 345, 'small, cheap', C.mute, 30); },
      async four() { await wait(1500); for (const [i, t] of DR.entries()) { const c = ch(g, 160, 245, t, SAND, C.ink); await fly(c, 380 + [0, 160, 285, 410][i], 245, 420); await wait(280); } cap(g, 585, 345, '4 guesses', C.orange, 38); },
    };
  });
  picture('sp-check', (p, svg) => {
    const g = G(svg); let D;
    const target = i => ch(g, X[i], 186, TG[i], C.blue);
    return {
      async five() { show(ch(g, 50, 350, ':', SKY, C.ink, 60)); D = DR.map((t, i) => { const c = ch(g, X[i], 350, t, SAND, C.ink); show(c); return c; }); const m = block(g, 20, 235, 880, 64, 'the large model, one pass', C.dark, 32); show(m); await wait(1000); await wide(m.firstChild, 880, 300); },
      async two() { for (const i of [0, 1]) { await pop(hide(target(i)), 300); D[i].rect.setAttribute('fill', MINT); cap(g, X[i], 440, 'accepted', C.green, 30); await wait(600); } },
      async plus() { await pop(hide(target(2)), 300); await wait(700); D[2].rect.setAttribute('fill', PINK); cap(g, X[2], 440, 'rejected', RED, 30); await wait(700); fade(D[3], .2, 400).catch(() => {}); },
      async count() { cap(g, 60, 90, '1 pass, 3 tokens', C.green, 48, LEFT); },
    };
  });
  picture('sp-away', (p, svg) => {
    let g = G(svg);
    return {
      async right() { box(g, 60, 90, 840, 100, C.dark); T(g, 95, 156, 'return a + b', 48, '#fff', MONO); show(g); await wait(1300); show(ch(g, 200, 320, 'b', SAND, C.ink)); cap(g, 280, 334, 'was guessed', C.mute, 38, LEFT); },
      async wrong() { await wait(700); box(g, 60, 90, 840, 100, '#5a2f2a'); T(g, 95, 156, 'return a − ?', 48, '#fff', MONO); await wait(2700); line(g, 'M60 140 H900', RED, 9); cap(g, 60, 440, 'a text that no longer exists', RED, 40, LEFT); },
      async free() { await clear(svg); g = G(svg); show(ch(g, 200, 180, '+', C.blue)); cap(g, 290, 195, 'free: from the same pass', C.green, 40, LEFT); await wait(3200); cap(g, 60, 340, 'at least one right token, every round', C.ink, 38, LEFT); },
      async cut() { await clear(svg); g = G(svg); cap(g, 60, 90, 'the cache', '#a87a16', 38, LEFT); const L = [':', ...DR].map((t, i) => { const h = G(g); kv(h, 60 + i * 170, 130, 120); T(h, 120 + i * 170, 310, t, 40, C.ink, BOLD); show(h); return h; }); await wait(1700); for (const h of L.slice(3)) fade(h, .12, 700).catch(() => {}); line(g, 'M562 110 V330', RED, 7); },
    };
  });
  picture('sp-same', (p, svg) => {
    let g = G(svg); const K = 95;
    return {
      async time() { cap(g, 60, 70, 'guess and check', C.green, 36, LEFT); await wait(800); range(4).forEach(i => show(box(g, 60 + i * .27 * K, 90, .27 * K - 3, 90, C.orange, { rx: 3 }))); await wait(400); await wide(box(g, 60 + 1.08 * K, 90, 1, 90, C.blue), 2.7 * K, 700); cap(g, 80 + 3.8 * K, 150, '3.8 ms', C.ink, 42, LEFT); await wait(900); cap(g, 60, 270, 'three plain steps', C.mute, 36, LEFT); for (const i of range(3)) { await wide(box(g, 60 + i * 2.7 * K, 290, 1, 90, C.blue), 2.7 * K - 5, 350); } cap(g, 60 + 8.1 * K, 440, '8.1 ms', C.ink, 42, RIGHT); },
      async exact() { await clear(svg); g = G(svg); for (const [i, t] of ['with guesses', 'alone'].entries()) { cap(g, 60, 90 + i * 200, t, C.mute, 34, LEFT); box(g, 60, 110 + i * 200, 840, 90, C.dark); T(g, 95, 170 + i * 200, 'return a +', 46, '#fff', MONO); } show(g); await wait(1300); cap(g, 840, 270, '=', C.green, 80); },
      async expect() { await clear(svg); g = G(svg); for (const i of range(10)) { show(box(g, 60 + i * 85, 90, 75, 75, i < 7 ? C.green : PINK)); await wait(110); } cap(g, 60, 230, '70% accepted', C.green, 38, LEFT); await wait(1700); cap(g, 480, 370, '2.8 tokens each pass', C.ink, 58); },
    };
  });
  picture('sp-when', (p, svg) => {
    let g = G(svg); const bar = async (y, t, w, c) => { cap(g, 60, y - 14, t, C.ink, 36, LEFT); box(g, 60, y, 840, 80, TRACK); await wide(box(g, 60, y, 1, 80, c), w, 700); };
    return {
      async code() { cap(g, 900, 60, 'guesses accepted', C.mute, 30, RIGHT); await bar(100, 'code', 700, C.green); await wait(1500); await bar(270, 'open text', 300, C.orange); },
      async copy() { await clear(svg); g = G(svg); const c = card(g, 60, 70, ['the prompt: def add(a, b):', 'return a + b'], { size: 38, w: 840 }); show(c); await wait(1900); show(box(g, 70, 128, 300, 60, 'none', { stroke: C.orange, 'stroke-width': 6 })); arrow(g, 220, 200, 220, 300, C.orange); cap(g, 60, 360, 'the draft', C.orange, 42, LEFT); },
      async crowd() { await clear(svg); g = G(svg); cap(g, 60, 80, 'the arithmetic', C.mute, 36, LEFT); box(g, 60, 100, 840, 120, TRACK); show(g); await wide(box(g, 60, 100, 1, 120, C.blue), 760, 1500); cap(g, 440, 175, 'a large batch', '#fff', 42); await wait(1300); const b = block(g, 720, 260, 300, 110, 'guesses', C.orange, 42); put(b, -120, 0); show(b); cap(g, 640, 440, 'no room', RED, 42, LEFT); },
      async light() { await clear(svg); g = G(svg); show(person(g, 200, 230, 1.8)); cap(g, 400, 200, 'few users', C.ink, 46, LEFT); await wait(700); cap(g, 400, 280, 'quick answers', C.green, 46, LEFT); },
      async recap() { await clear(svg); g = G(svg); range(24).forEach(i => person(g, 95 + (i % 8) * 110, 100 + (i >> 3) * 135, .9)); show(g); },
      async open() { await clear(svg); g = G(svg); for (const i of range(200)) { box(g, 60 + (i % 25) * 34, 70 + Math.floor(i / 25) * 42, 28, 34, C.blue, { rx: 3 }); if (i % 6 === 0) await wait(35); } cap(g, 480, 470, 'a long prompt', C.blue, 46); },
    };
  });

  // ---- the viewer is the draft model ----
  picture('sp-yourself', (p, svg) => {
    const g = G(svg), OK = ['return', 'a', '+', 'b'], O = [['return', 'print'], ['a', 'b'], ['−', '+'], ['b', 'a']]; let G1 = [], done = false;
    const paint = () => {
      g.replaceChildren(); code(g); const X2 = i => 150 + i * 215; let n = 0; while (n < 4 && G1[n] === OK[n]) n++;
      range(4).forEach(i => { const t = G1[i]; T(g, X2(i), 180, 'slot ' + (i + 1), 28, C.mute, BOLD); const c = ch(g, X2(i), 235, t || '?', !t ? TRACK : !done ? SAND : i < n ? MINT : PINK, C.ink, 185); if (done && i > n) c.setAttribute('opacity', .35); if (done && i <= n) ch(g, X2(i), 345, OK[i], C.blue, '#fff', 185); });
      T(g, 40, 425, done ? 'one pass of the large model: ' + (n + 1) + (n ? ' tokens' : ' token') : 'you are the draft model', 38, done ? C.green : C.ink, LEFT);
      B.slice(0, 2).forEach((b, i) => { b.textContent = G1.length < 4 ? O[G1.length][i] : 'guesses done'; b.disabled = G1.length > 3; }); B[2].disabled = G1.length < 4 || done;
      p.caption.innerHTML = '<p>' + (!done ? G1.length < 4 ? 'Guess the next token with the first two buttons.' : 'Now let the large model check all four in one pass.' : n === 4 ? 'All four are right, and the same pass gives a fifth token.' : 'Slot ' + (n + 1) + ' was wrong. The large model’s own token is taken there, and the later guesses are thrown away.') + '</p>';
    };
    const B = buttons(p, ['return', 'print', 'Check', 'Start again'], i => { if (i < 2) { if (G1.length < 4) G1.push(O[G1.length][i]); } else if (i === 2) done = true; else { G1 = []; done = false; } paint(); });
    paint(); return { play: stay(p) };
  });
})();
