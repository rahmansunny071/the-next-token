// Pictures for "Who gets a place in the batch?". The step times, the four requests and the scheduler's loop are from chapter 7, section 5.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const { TRACK, PINK, MINT, SKY, SAND, GREY, PLUM, cap, kv, row, pile, climb, block, person } = PLAY.film.run;

  const CO = [C.blue, C.green, PLUM, C.orange, '#2a8c9c', '#b3372a', '#8a6d1f', '#5b6b8c'];
  picture('bt-why', (p, svg) => {
    let g = G(svg);
    const read = async (n, y) => { const w = block(g, 60, y, 280, 100, 'all the weights', C.blue, 34); await show(w); await wait(500); arrow(g, 355, y + 50, 425, y + 50, C.dark); for (const i of range(n)) { show(box(g, 445 + (i % 16) * 29, y + (n > 1 ? 14 : 30) + (i >> 4) * 38, 24, 32, C.orange, { rx: 3 })); await wait(n > 1 ? 35 : 0); } };
    return {
      async one() { cap(g, 60, 55, '1 request', C.mute, 32, LEFT); await read(1, 80); cap(g, 500, 142, '1 token', C.orange, 36, LEFT); },
      async many() { cap(g, 60, 265, '32 requests', C.mute, 32, LEFT); await read(32, 290); cap(g, 445, 440, '32 tokens', C.orange, 36, LEFT); },
      async gain() { await clear(svg); g = G(svg); cap(g, 60, 60, 'Qwen3-4B, one step', C.dark, 36, LEFT); await wait(500); wide(box(g, 60, 90, 1, 80, C.blue), 2.7 * 110, 600); cap(g, 75, 142, '2.7 ms', '#fff', 38, LEFT); await wait(900); wide(box(g, 60, 190, 1, 80, C.blue), 4.3 * 110, 800); cap(g, 75, 242, '4.3 ms', '#fff', 38, LEFT); await wait(1200); cap(g, 60, 350, 'work each second', C.mute, 32, LEFT); show(box(g, 60, 370, 40, 80, C.orange)); await wait(300); await wide(box(g, 115, 370, 1, 80, C.orange), 800, 900); cap(g, 515, 425, '20 times', '#fff', 44); },
      async trade() { await clear(svg); g = G(svg); show(block(g, 60, 120, 390, 130, "each user: slower", RED, 34)); await wait(1700); show(block(g, 500, 120, 400, 130, 'each token: cheaper', C.green, 34)); },
    };
  });
  picture('bt-prompts', (p, svg) => {
    const g = G(svg);
    return {
      async pass() { range(32).forEach(i => box(g, 60, 70 + i * 11.5, 330, 9, C.blue, { rx: 2 })); show(g); cap(g, 225, 490, '32 prompts', C.blue, 38); arrow(g, 415, 255, 500, 255, C.dark, 8); cap(g, 700, 280, 'more per second?', C.ink, 42); },
      async same() { [...g.children].slice(-1)[0].remove(); cap(g, 530, 110, 'arithmetic', C.orange, 36, LEFT); await wide(box(g, 530, 130, 11, 80, C.orange), 360, 1100); cap(g, 710, 183, '32 times', '#fff', 38); await wait(700); cap(g, 530, 290, 'tokens a second', C.green, 36, LEFT); show(box(g, 530, 310, 200, 80, C.green)); cap(g, 630, 363, 'the same', '#fff', 38); },
      async wait() { await wait(1300); cap(g, 530, 470, 'first token: 32 times later', RED, 30, LEFT); },
    };
  });
  // Four places over time. Rows are places, columns are time; n = [start, end, colour].
  const grid = (g, y) => { const h = G(g); range(4).forEach(r => { box(h, 180, y + r * 80, 730, 66, TRACK); T(h, 160, y + 44 + r * 80, 'place ' + (r + 1), 28, C.mute, RIGHT); }); return h; }, seg = (g, y, r, a, b, c) => wide(box(g, 180 + a * 7.3, y + r * 80, 1, 66, c), (b - a) * 7.3 - 4, 350 + (b - a) * 16);
  picture('bt-static', (p, svg) => {
    const g = G(svg);
    return {
      async fill() { show(grid(g, 90)); cap(g, 910, 60, 'time', C.mute, 30, RIGHT); await wait(400); range(4).forEach(r => seg(g, 90, r, 0, 2.5, CO[r]).catch(() => {})); await wait(900); range(3).forEach(r => cap(g, 215, 134 + r * 80, '50 tokens', C.ink, 30, LEFT)); await wait(700); cap(g, 215, 374, '2,000 tokens', C.ink, 30, LEFT); },
      async hold() { [...g.children].slice(-1)[0].remove(); await seg(g, 90, 3, 2.5, 100, CO[3]); range(3).forEach(r => cap(g, 640, 134 + r * 80, 'empty', RED, 34)); },
      async useful() { cap(g, 180, 475, 'used: 27%', RED, 52, LEFT); },
    };
  });
  picture('bt-continuous', (p, svg) => {
    const g = G(svg); let n = 3;
    return {
      async leave() { show(grid(g, 90)); cap(g, 910, 60, 'time', C.mute, 30, RIGHT); await Promise.all(range(4).map(r => seg(g, 90, r, 0, [12, 18, 9, 22][r], CO[r]))); await wait(2300); cap(g, 180, 465, 'a finished request leaves', C.ink, 36, LEFT); },
      async join() { g.lastChild.remove(); cap(g, 180, 465, 'the next one takes its place', C.green, 36, LEFT); const E = [12, 18, 9, 22]; for (const i of range(14)) { const r = E.indexOf(Math.min(...E)); if (E[r] > 92) break; const b = Math.min(100, E[r] + 12 + (i * 7) % 17); n++; seg(g, 90, r, E[r], b, CO[n % 8]).catch(() => {}); E[r] = b; await wait(230); } },
      async every() { await wait(300); cap(g, 910, 465, 'full', C.green, 44, RIGHT); },
    };
  });
  picture('bt-loop', (p, svg) => {
    let g = G(svg); const B = [];
    const base = () => { box(g, 380, 90, 520, 200, SAND, { stroke: C.gold, 'stroke-width': 4 }); T(g, 640, 70, 'the batch', 32, '#a87a16', BOLD); T(g, 170, 70, 'the queue', 32, C.mute, BOLD); range(4).forEach(i => { B[i] = chip(g, 450 + i * 125, 190, 'request', { size: 24, w: 114, fill: CO[i], ink: '#fff' }); }); };
    return {
      async remove() { base(); const q = range(3).map(i => chip(g, 170, 130 + i * 65, 'request', { size: 24, w: 114, fill: GREY, ink: '#fff' })); g.q = q; show(g); await wait(1500); await fade(B[1], 0, 500); },
      async room() { cap(g, 60, 370, 'requests', C.ink, 34, LEFT); box(g, 240, 335, 600, 46, TRACK); wide(box(g, 240, 335, 1, 46, C.blue), 450, 700); await wait(1800); cap(g, 60, 450, 'tokens', C.ink, 34, LEFT); box(g, 240, 415, 600, 46, TRACK); wide(box(g, 240, 415, 1, 46, C.gold), 380, 700); },
      async admit() { await fly(g.q[0], 575, 190, 700); g.q[0].firstChild.setAttribute('fill', C.green); },
      async order() { await clear(svg); g = G(svg); const W = [300, 90, 200, 60]; const draw = (l, y, t) => { cap(g, 60, y - 18, t, C.ink, 34, LEFT); let x = 60; l.forEach(w => { box(g, x, y, w, 70, w === 300 ? RED : C.blue); x += w + 10; }); }; draw(W, 100, 'first come, first served'); await wait(3400); draw([...W].sort((a, b) => a - b), 270, 'shortest first'); await wait(2500); cap(g, 60, 430, 'the long one may never start', RED, 36, LEFT); },
      async reject() { await clear(svg); g = G(svg); range(8).forEach(i => person(g, 90 + i * 85, 200, .9)); show(g); await wait(1200); line(g, 'M745 90 V320', RED, 10); person(g, 840, 200, .9); cap(g, 840, 370, 'refused', RED, 36); cap(g, 390, 370, 'a full queue', C.mute, 36); },
      async recap() { await clear(svg); g = G(svg); show(grid(g, 90)); range(3).forEach(r => seg(g, 90, r, 0, 3, CO[r]).catch(() => {})); await seg(g, 90, 3, 0, 100, CO[3]); },
      async open() { await clear(svg); g = G(svg); range(5).forEach(i => person(g, 90 + i * 95, 170, .9)); show(g); cap(g, 280, 290, 'reading', C.green, 36); await wait(700); const c = block(g, 0, 0, 330, 120, 'a new prompt', C.blue, 40); put(c, 960, 340); await fly(c, 560, 340, 900); },
    };
  });

  // ---- the viewer is the scheduler ----
  picture('bt-yourself', (p, svg) => {
    const g = G(svg), J = [14, 3, 9, 4, 22, 5, 3, 12, 6, 4, 18, 5, 7, 3, 10, 4], M = 40; let size = 4, cont = true, short = false;
    const plan = () => { const q = short ? [...J].sort((a, b) => a - b) : [...J], E = Array(size).fill(0), out = []; if (cont) while (q.length) { const r = E.indexOf(Math.min(...E)), n = q.shift(); if (E[r] >= M) break; out.push([r, E[r], n]); E[r] += n; } else { let t = 0; while (q.length && t < M) { const b = q.splice(0, size); b.forEach((n, r) => out.push([r, t, n])); t += Math.max(...b); } } return out; };
    const paint = () => {
      g.replaceChildren(); const L = plan(), h = 330 / size, used = L.reduce((s, [, a, n]) => s + Math.max(0, Math.min(M, a + n) - a), 0); T(g, 40, 50, (cont ? 'continuous' : 'static') + ', ' + (short ? 'shortest first' : 'first come, first served'), 32, C.ink, LEFT);
      range(size).forEach(r => box(g, 40, 75 + r * h, 880, h - 8, TRACK, { rx: 5 })); L.forEach(([r, a, n], i) => { if (a < M) box(g, 41 + a * 22, 75 + r * h, (Math.min(M, a + n) - a) * 22 - 3, h - 8, n > 13 ? RED : CO[i % 5], { rx: 5 }); });
      T(g, 40, 450, Math.round(100 * used / (M * size)) + '% of the places used', 40, C.green, LEFT); T(g, 920, 450, L.filter(([, a, n]) => a + n <= M).length + ' answers finished', 36, C.ink, RIGHT);
      p.caption.innerHTML = '<p>' + (cont ? 'A finished request leaves at once, and the next one takes its place.' : 'Every group waits for its longest answer. The empty places are wasted.') + (short ? ' The short ones go first, and the long ones, in red, wait.' : '') + ' <span class="mute">The 16 lengths are made up for this picture.</span></p>';
    };
    buttons(p, ['Static', 'Continuous', '4 or 8 places', 'Queue order'], i => { if (i < 2) cont = !!i; else if (i === 2) size = 12 - size; else short = !short; paint(); });
    paint(); return { play: stay(p) };
  });
})();
