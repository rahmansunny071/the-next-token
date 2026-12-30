// Pictures for "Out of memory, with no new requests". The clock, the allowances and the preempted request are from chapter 7, section 6.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const { TRACK, PINK, MINT, SKY, SAND, GREY, PLUM, cap, kv, row, pile, climb, block, person } = PLAY.film.run;

  const H = [[14, '0 s', C.green], [43, '17 s', C.green], [71, '46 s', C.orange], [100, '87 s', RED]];
  const tank = (g, x = 60, w = 840) => { const h = G(g); box(h, x, 150, w, 130, TRACK, { stroke: C.dark, 'stroke-width': 4 }); h.b = box(h, x + 3, 153, 1, 124, C.gold, { rx: 5 }); h.w = w - 6; return h; };
  picture('fu-grow', (p, svg) => {
    const g = G(svg); let t, c, q; const at = async (i, ms) => { const w = wide(t.b, t.w * H[i][0] / 100, ms); await wait(ms * .6); t.b.setAttribute('fill', H[i][0] > 99 ? RED : C.gold); c.textContent = H[i][1]; q.textContent = H[i][0] + '% full'; await w; };
    return {
      async start() { t = tank(g); T(g, 60, 125, 'memory for caches', 32, C.mute, LEFT); c = T(g, 900, 80, '', 60, C.ink, RIGHT); q = T(g, 60, 350, '', 44, C.ink, LEFT); show(g); T(g, 60, 60, '60 requests', 44, C.blue, LEFT); await wait(3200); await at(0, 700); await wait(1600); cap(g, 900, 350, 'nobody else comes in', C.mute, 34, RIGHT); },
      async write() { for (const i of range(60)) { box(g, 60 + (i % 30) * 28, 390 + (i > 29) * 36, 22, 28, C.orange, { rx: 3 }); await wait(22); } },
      async half() { await at(1, 1200); await at(2, 1200); },
      async full() { await at(3, 1500); },
    };
  });
  picture('fu-count', (p, svg) => {
    let g = G(svg);
    return {
      async same() { cap(g, 60, 70, '60 requests', C.blue, 40, LEFT); await wait(2300); show(box(g, 60, 110, 120, 100, C.gold)); cap(g, 200, 175, '60,000 tokens', C.ink, 38, LEFT); await wait(1300); show(box(g, 60, 250, 840, 100, RED)); cap(g, 480, 315, '420,000 tokens', '#fff', 42); },
      async budget() { cap(g, 480, 450, 'count the tokens', C.green, 52); },
      async slow() { await clear(svg); g = G(svg); cap(g, 60, 70, 'time for one step', C.mute, 36, LEFT); for (const [i, [, s]] of H.entries()) { const v = [5.6, 11.5, 17.4, 23.3][i]; show(box(g, 90 + i * 210, 430 - v * 14, 140, v * 14, i > 2 ? RED : C.blue)); cap(g, 160 + i * 210, 480, s, C.mute, 32); cap(g, 160 + i * 210, 415 - v * 14, v + ' ms', C.ink, 32); await wait(650); } },
    };
  });
  picture('fu-allow', (p, svg) => {
    const g = G(svg), A = [[1, 0, '420 fit', 'runs out at once', RED], [1, 8, '46 fit', 'mostly empty', C.mute], [1, 3, '105 fit', 'the usual choice', C.green]], R = [60, 210, 360], K = 48;
    const rowA = async i => { const [a, b, n, t, c] = A[i], y = R[i]; show(box(g, 60, y, a * K, 90, C.blue, { rx: 4 })); if (b) { await wait(500); await wide(box(g, 60 + a * K, y, 1, 90, SAND, { stroke: C.gold, 'stroke-width': 3 }), b * K, 600); } await wait(700); cap(g, 530, y + 42, n, c, 44, LEFT); cap(g, 530, y + 85, t, c, 32, LEFT); };
    return { prompt: async () => { cap(g, 60, 45, 'room for a new request', C.mute, 32, LEFT); await wait(1500); await rowA(0); cap(g, 125, 118, 'the prompt', C.blue, 32, LEFT); }, longest: () => rowA(1), middle: () => rowA(2) };
  });
  picture('fu-preempt', (p, svg) => {
    let g = G(svg), S1 = []; const at = i => [60 + (i % 15) * 57, 80 + Math.floor(i / 15) * 57];
    return {
      async pick() { range(60).forEach(i => { const [x, y] = at(i); S1[i] = G(g, x, y); box(S1[i], 0, 0, 50, 50, C.gold); }); show(g); await wait(1700); S1[59].firstChild.setAttribute('fill', RED); await pulse(S1[59]); cap(g, 60, 370, 'preemption', RED, 46, LEFT); },
      async free() { await fly(S1[59], 60 + 14 * 57, 330, 600); S1[59].firstChild.setAttribute('fill', PINK); await wait(300); cap(g, 910, 435, '1 GB free', C.green, 38, RIGHT); await wait(1300); cap(g, 60, 440, 'token ids kept', C.ink, 38, LEFT); },
      async queue() { await clear(svg); g = G(svg); cap(g, 60, 80, 'the queue', C.mute, 36, LEFT); show(chip(g, 160, 150, '1 request', { size: 36, fill: RED, ink: '#fff' })); await wait(1300); range(59).forEach(i => box(g, 60 + (i % 15) * 57, 240 + Math.floor(i / 15) * 57, 50, 50, C.gold)); cap(g, 910, 200, '59 carry on', C.green, 40, RIGHT); },
    };
  });
  picture('fu-rebuild', (p, svg) => {
    let g = G(svg);
    return {
      async long() { cap(g, 60, 70, 'one after the other', C.orange, 36, LEFT); const w = box(g, 60, 95, 1, 90, C.orange); await wide(w, 840, 2300); cap(g, 85, 153, '6,000 tokens: 87 s', '#fff', 42, LEFT); },
      async fast() { cap(g, 60, 270, 'all at once', C.blue, 36, LEFT); show(box(g, 60, 295, 5, 90, C.blue, { rx: 1 })); cap(g, 90, 355, '7,000 tokens: 0.28 s', C.blue, 44, LEFT); await wait(2600); range(60).forEach(i => box(g, 60 + (i % 30) * 28, 415 + (i > 29) * 34, 22, 27, C.blue, { rx: 3 })); },
      async pause() { await clear(svg); g = G(svg); const c = card(g, 60, 80, ['the text stops here,', 'and goes on later'], { size: 44, w: 700 }); hide(c.rows[1]); await wait(2200); show(c.rows[1]); },
      async often() { await clear(svg); g = G(svg); for (const i of range(6)) { show(kv(g, 60 + i * 145, 120, 110)); await wait(350); } for (const e of [...g.children]) { fade(e, .15, 300).catch(() => {}); await wait(300); } await wait(1200); cap(g, 480, 380, 'admit fewer tokens', C.green, 52); },
      async recap() { await clear(svg); g = G(svg); cap(g, 60, 90, 'the first time', C.orange, 38, LEFT); range(9).forEach(i => { box(g, 60 + i * 95, 115, 70, 70, C.orange); if (i < 8) arrow(g, 132 + i * 95, 150, 152 + i * 95, 150, C.dark, 4); }); cap(g, 60, 300, 'the second time', C.blue, 38, LEFT); range(9).forEach(i => box(g, 60 + i * 75, 325, 70, 70, C.blue)); show(g); },
      async open() { await clear(svg); g = G(svg); show(box(g, 60, 130, 840, 180, TRACK, { stroke: C.dark, 'stroke-width': 4 })); show(block(g, 66, 136, 260, 168, 'weights', C.blue, 44)); show(block(g, 332, 136, 562, 168, 'caches', C.gold, 44, C.ink)); await wait(1700); cap(g, 196, 400, 'smaller?', C.orange, 48); },
    };
  });

  // ---- the viewer sets the allowance ----
  picture('fu-yourself', (p, svg) => {
    const g = G(svg), A = [1000, 4000, 9000], N = [420, 105, 46], Q = [1000, 3000, 8000], q = ['short', 'typical', 'long']; let a = 1, l = 1;
    const paint = () => {
      g.replaceChildren(); const need = N[a] * (1000 + Q[l]), s = Math.min(1, need / 420000); T(g, 40, 65, N[a] + ' requests admitted', 44, C.blue, LEFT); T(g, 40, 115, 'answers of ' + Q[l].toLocaleString('en-US') + ' tokens', 34, C.mute, LEFT);
      box(g, 40, 160, 880, 130, TRACK, { stroke: C.dark, 'stroke-width': 4 }); box(g, 43, 163, 874 * s, 124, need > 420000 ? RED : C.gold, { rx: 5 }); T(g, 480, 370, need > 420000 ? 'out of memory: someone is preempted' : Math.round(100 * s) + '% of the memory used', 42, need > 420000 ? RED : C.green, BOLD);
      p.caption.innerHTML = '<p>' + (need > 420000 ? 'The answers became longer than the allowance. Requests must step back, and their caches are rebuilt later.' : s < .5 ? 'It never runs out, but much of the memory stays empty.' : 'The allowance fits these answers well.') + '</p>';
    };
    buttons(p, ['Prompt only', '+ a typical answer', '+ the longest answer', 'Length of the answers'], i => { if (i < 3) a = i; else l = (l + 1) % 3; paint(); });
    paint(); return { play: stay(p) };
  });
})();
