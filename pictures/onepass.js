// Pictures for "One pass, and what it keeps". The places, the six pieces and the sizes are from chapter 7, section 1.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const { TRACK, PINK, MINT, SKY, SAND, GREY, PLUM, cap, kv, row, pile, climb, block, person } = PLAY.film.run;

  const N = ['blocks 1 to 3', 'blocks 4 to 6', 'blocks 7 to 9', 'blocks 10 to 12', 'output, half 1', 'output, half 2'];
  picture('ps-places', (p, svg) => {
    const g = G(svg), sq = [];
    return {
      async disk() { show(block(g, 40, 150, 230, 230, 'disk', C.mute, 40)); cap(g, 155, 430, 'everything', C.mute, 32); await wait(4200); arrow(g, 285, 265, 345, 265, C.mute, 7); cap(g, 315, 225, 'once', C.mute, 30); },
      async hbm() { show(box(g, 360, 80, 280, 330, SKY, { stroke: C.blue, 'stroke-width': 4 })); cap(g, 500, 60, "the chip's memory", C.blue, 32); range(5).forEach(i => sq.push(box(g, 400 + (i % 3) * 70, 150 + Math.floor(i / 3) * 70, 60, 60, C.blue))); await wait(1300); cap(g, 500, 460, '80 GB', C.blue, 44); },
      async units() { show(box(g, 755, 205, 120, 120, SAND, { stroke: C.orange, 'stroke-width': 4 })); cap(g, 800, 170, 'arithmetic units', C.orange, 32); await wait(2600); cap(g, 815, 385, 'about 50 MB', C.orange, 36); },
      async move() { arrow(g, 655, 265, 740, 265, C.orange, 8); cap(g, 697, 235, 'every pass', C.orange, 24); for (const n of range(2)) for (const s of sq) { const h = G(g, +s.getAttribute('x'), +s.getAttribute('y')); box(h, 0, 0, 60, 60, C.orange); await fly(h, 785, 235, 330); h.remove(); } },
    };
  });

  picture('ps-pieces', (p, svg) => {
    const g = G(svg), at = i => [50 + (i % 2) * 215, 100 + (i >> 1) * 105]; let B = [], here;
    const load = async i => { const [x, y] = at(i), h = block(g, 0, 0, 200, 90, N[i], C.orange, 25); put(h, x, y); await fly(h, 690, 210, 420); if (here) here.remove(); here = h; await wait(260); };
    const slot = () => { box(g, 675, 195, 230, 120, SAND, { stroke: C.orange, 'stroke-width': 4 }); T(g, 790, 170, 'arithmetic units', 30, C.orange, BOLD); };
    return {
      async big() { T(g, 260, 60, 'GPT-2 small', 38, C.blue, BOLD); range(5).forEach(i => B.push(box(g, 90 + (i % 3) * 115, 120 + Math.floor(i / 3) * 115, 105, 105, C.blue))); await wait(1900); show(box(g, 740, 200, 105, 105, SAND, { stroke: C.orange, 'stroke-width': 4 })); cap(g, 792, 170, 'arithmetic units', C.orange, 30); cap(g, 260, 420, '0.25 GB', C.blue, 40); cap(g, 792, 365, '50 MB', C.orange, 40); },
      async cut() { g.replaceChildren(); T(g, 260, 60, 'GPT-2 small', 38, C.blue, BOLD); slot(); await wait(900); for (const i of range(6)) { const [x, y] = at(i); show(block(g, x, y, 200, 90, N[i], C.blue, 25)); await wait(600); } },
      async run() { await wait(500); await load(0); await wait(2600); await load(1); },
      async end() { for (const i of [2, 3, 4, 5]) await load(i); await pop(hide(chip(g, 790, 390, 'Paris', { size: 40, fill: C.dark, ink: '#fff' })), 350); },
      async again() { pulse(g.children[3]).catch(() => {}); },
      async fetch() { await load(0); await wait(700); for (const i of [1, 2, 3, 4, 5]) await load(i); },
    };
  });

  picture('ps-stays', (p, svg) => {
    const g = G(svg); let v = [];
    box(g, 300, 150, 360, 250, SAND, { stroke: C.orange, 'stroke-width': 4 }); T(g, 480, 120, 'arithmetic units', 32, C.orange, BOLD);
    return {
      async result() { v = range(5).map(i => { const h = G(g, 335 + i * 60, 270); box(h, 0, 0, 48, 105, C.green); return h; }); v.forEach(e => show(e)); await wait(1600); cap(g, 480, 460, 'the running result', C.green, 38); },
      async small() { cap(g, 480, 515, '8 KB', C.green, 40); await wait(2300); for (const i of range(6)) { const h = block(g, 0, 0, 215, 74, N[i], C.blue, 25); put(h, 40, 170); fly(h, 372, 170, 500).then(async () => { await wait(300); await fly(h, 720, 170, 500); h.remove(); }).catch(() => {}); await wait(900); } },
      async change() { for (const c of ['#2f8a73', '#3fa288', '#58b99e']) { v.forEach(e => e.firstChild.setAttribute('fill', c)); const h = block(g, 372, 170, 215, 74, 'a piece', C.blue, 28); await wait(500); await fade(h, 0, 300); h.remove(); } },
      async paris() { const l = v[4]; show(block(g, 372, 170, 215, 74, 'output layer', C.blue, 28)); await wait(700); l.firstChild.setAttribute('fill', C.gold); await wait(500); arrow(g, 668, 320, 735, 320, C.dark); await pop(hide(chip(g, 820, 320, 'Paris', { size: 42, fill: C.dark, ink: '#fff' })), 350); },
    };
  });

  picture('ps-keep', (p, svg) => {
    const g = G(svg), Q = {}, mk = (n, x, c) => { Q[n] = chip(g, x, 150, n, { size: 38, w: 190, fill: c, ink: '#fff' }); return pop(hide(Q[n]), 300); };
    return {
      async make() { T(g, 60, 60, 'one token, in one block', 32, C.mute, LEFT); await mk('query', 170, C.orange); await wait(350); await mk('key', 480, C.dark); await wait(350); await mk('value', 790, C.green); },
      async throw() { await wait(600); fade(Q.query, .15, 900).catch(() => {}); fly(Q.query, 170, 230, 900); await wait(700); cap(g, 170, 330, 'thrown away', C.mute, 32); },
      async save() { box(g, 370, 330, 530, 110, SAND, { stroke: C.gold, 'stroke-width': 4 }); g.append(Q.key, Q.value); cap(g, 635, 480, 'the cache', '#a87a16', 36); fly(Q.key, 480, 385, 700); await fly(Q.value, 790, 385, 700); },
      async rest() { const h = chip(g, 170, 420, 'the outputs', { size: 32, fill: PINK }); await pop(hide(h), 300); await wait(2200); fade(h, .15, 900).catch(() => {}); },
      async why() { [...g.children].forEach(e => e !== Q.key && e !== Q.value && e.tagName === 'g' && fade(e, 0, 300).catch(() => {})); const c = chip(g, 170, 385, 'later token', { size: 30, fill: C.orange, ink: '#fff' }); show(c); arrow(g, 275, 385, 355, 385, C.orange); await wait(3200); cap(g, 635, 270, 'these never change', C.ink, 38); },
    };
  });

  picture('ps-passes', (p, svg) => {
    let g = G(svg); const K = [184, 221, 258], pass = async (i, n, r) => { const y = 80 + i * 155; cap(g, 40, y + 48, i ? 'decode ' + i : 'prefill', i ? C.orange : C.blue, 34, LEFT); const w = box(g, 205, y, 1, 80, C.blue); await wide(w, 330, 700); T(g, 370, y + 51, 'all the weights', 30, '#fff', BOLD); await wait(300); range(n).forEach(k => show(box(g, 555 + k * 26, y, 20, 80, C.green, { rx: 4 }))); };
    const cache = async (i, n) => { range(n).forEach(k => show(kv(g, 700 + k * 33, 80 + i * 155 + 25, 29, k === n - 1 && i ? '#f7a35c' : null))); };
    return {
      async prefill() { cap(g, 370, 45, 'read', C.mute, 28); cap(g, 615, 45, 'arithmetic', C.mute, 28); await pass(0, 5); cap(g, 815, 45, 'cache', C.mute, 28); await cache(0, 5); },
      one: () => pass(1, 1),
      cache: () => cache(1, 6),
      async grow() { await pass(2, 1); await cache(2, 7); },
      async recap() { await clear(svg); g = G(svg); show(box(g, 90, 130, 260, 260, C.blue)); T(g, 220, 275, 'weights', 44, '#fff', BOLD); show(box(g, 690, 215, 90, 90, C.orange)); cap(g, 735, 350, 'about 50 MB', C.orange, 34); arrow(g, 370, 260, 670, 260, C.dark, 8); cap(g, 520, 230, 'again?', C.ink, 44); },
      async open() { await clear(svg); g = G(svg); for (const i of range(48)) { show(kv(g, 95 + (i % 12) * 65, 70 + Math.floor(i / 12) * 75, 54)); await wait(45); } cap(g, 480, 450, 'how much memory?', C.ink, 48); },
    };
  });

  // ---- the viewer moves the pass ----
  picture('ps-yourself', (p, svg) => {
    const g = G(svg), W = ['Prefill', 'Decode step 1', 'Decode step 2']; let i = 0, n = 0;
    const paint = () => {
      g.replaceChildren(); T(g, 40, 55, W[n], 40, n ? C.orange : C.blue, LEFT); T(g, 40, 100, "the chip's memory", 26, C.mute, LEFT); N.forEach((t, k) => block(g, 40 + (k % 2) * 200, 115 + (k >> 1) * 90, 190, 78, t, k === i ? C.gold : C.blue, 24, k === i ? C.ink : '#fff'));
      box(g, 540, 115, 260, 168, SAND, { stroke: C.orange, 'stroke-width': 4 }); T(g, 670, 100, 'arithmetic units', 26, C.orange, BOLD); block(g, 555, 128, 230, 66, N[i], C.orange, 26); range(n ? 1 : 5).forEach(k => box(g, 560 + k * 46, 208, 38, 62, C.green)); arrow(g, 445, 200, 525, 200, C.mute, 6);
      T(g, 540, 335, 'cache', 26, C.mute, LEFT); range(n ? 5 + n : i > 3 ? 5 : 0).forEach(k => kv(g, 540 + k * 46, 348, 38, k > 4 ? '#f7a35c' : null)); if (i === 5) chip(g, 870, 200, ['Paris', '.', 'end'][n], { size: 32, fill: C.dark, ink: '#fff' });
      p.caption.innerHTML = '<p>' + (i === 5 ? 'The last piece is in place, and the token comes out. The next pass starts with piece 1 again, from the memory.' : (n ? 'One token meets' : 'Five tokens meet') + ' piece ' + (i + 1) + '. ' + (i ? 'The piece before was dropped to make room.' : 'It is fetched from the memory.')) + '</p>';
    };
    buttons(p, ['Next piece', 'Next pass', 'Start again'], b => { if (b === 0) { if (i < 5) i++; else if (n < 2) { n++; i = 0; } } else if (b === 1) { n = Math.min(2, n + 1); i = 0; } else i = n = 0; paint(); });
    paint(); return { play: stay(p) };
  });
})();
