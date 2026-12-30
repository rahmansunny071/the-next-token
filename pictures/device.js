// Pictures for "On your own laptop". The devices, the wall and the experts are from chapter 7, section 11.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const { TRACK, PINK, MINT, SKY, SAND, GREY, PLUM, cap, kv, row, pile, climb, block, person } = PLAY.film.run;

  const laptop = (g, x, y, s) => { const h = G(g, x, y, s); box(h, -110, -80, 220, 140, C.dark, { rx: 10 }); box(h, -98, -69, 196, 118, SKY, { rx: 4 }); box(h, -140, 62, 280, 16, C.mute, { rx: 8 }); return h; }, phone = (g, x, y, s) => { const h = G(g, x, y, s); box(h, -42, -80, 84, 160, C.dark, { rx: 14 }); box(h, -34, -66, 68, 124, SKY, { rx: 4 }); return h; };
  picture('dv-one', (p, svg) => {
    let g = G(svg);
    return {
      async server() { range(3).forEach(i => box(g, 60, 80 + i * 74, 190, 64, C.dark)); show(g); cap(g, 155, 360, '80 GB', C.blue, 46); await wait(1800); range(12).forEach(i => person(g, 60 + (i % 6) * 38, 430 + (i > 5) * 52, .35)); },
      async laptop() { show(laptop(g, 480, 180, 1.05)); cap(g, 480, 360, '8 to 16 GB', C.blue, 42); await wait(3200); person(g, 480, 440, .7); },
      async phone() { show(phone(g, 800, 180, 1.2)); cap(g, 800, 360, '2 to 4 GB', C.blue, 42); await wait(400); person(g, 800, 440, .7); },
      async lever() { await clear(svg); g = G(svg); show(box(g, 60, 90, 840, 90, TRACK)); show(box(g, 60, 90, 30, 90, C.orange)); cap(g, 480, 150, 'no batch', RED, 42); await wait(2100); show(block(g, 60, 260, 400, 120, 'smaller weights', C.blue, 42)); await wait(1200); show(block(g, 500, 260, 400, 120, 'more per pass', C.green, 42)); },
    };
  });
  picture('dv-chip', (p, svg) => {
    const g = G(svg), N = [['CPU', C.dark], ['GPU', C.blue], ['neural engine', PLUM]], X = i => 60 + i * 290;
    return {
      async three() { await wait(1300); for (const i of range(3)) { show(block(g, X(i), 70, 260, 110, N[i][0], N[i][1], 36)); await wait(650); } },
      async pool() { show(block(g, 60, 330, 840, 100, 'one memory', C.gold, 46, C.ink)); range(3).forEach(i => arrow(g, X(i) + 130, 320, X(i) + 130, 195, C.dark, 7)); },
      async which() { range(3).forEach(i => pulse(g.children[i]).catch(() => {})); },
      async pre() { cap(g, 60, 490, 'arithmetic: adds up', C.green, 38, LEFT); for (const i of range(3)) await pulse(g.children[i]).catch(() => {}); await wait(1300); cap(g, 900, 490, 'bandwidth: does not', RED, 38, RIGHT); },
    };
  });
  picture('dv-wall', (p, svg) => {
    let g = G(svg); const bar = async (y, t, v, c, w) => { cap(g, 60, y, t, C.ink, 34, LEFT); await wide(box(g, 60, y + 14, 1, 70, c), w, 900); cap(g, 75 + w, y + 62, v + ' a second', C.ink, 36, LEFT); };
    return {
      async divide() { show(block(g, 230, 90, 500, 110, 'bandwidth', C.gold, 46, C.ink)); await wait(2600); line(g, 'M230 225 H730', C.ink, 6); show(block(g, 230, 250, 500, 110, 'bytes of the weights', C.blue, 42)); await wait(1200); cap(g, 480, 450, 'the most tokens per second', C.ink, 38); },
      async gpt() { await clear(svg); g = G(svg); await bar(65, 'GPT-2 small, 0.25 GB', 480, C.blue, 560); },
      async qwen() { await bar(220, 'Qwen3-4B, 8.0 GB', 15, RED, 18); await wait(700); await bar(375, 'Qwen3-4B in 4 bits, 2.0 GB', 60, C.green, 70); },
      async past() { await clear(svg); g = G(svg); show(box(g, 440, 60, 60, 330, C.dark, { rx: 4 })); cap(g, 470, 440, 'the wall', C.dark, 38); cap(g, 60, 220, 'faster processor', RED, 40, LEFT); arrow(g, 60, 260, 425, 260, RED, 8); await wait(3300); cap(g, 540, 150, 'fewer bytes', C.green, 42, LEFT); await wait(1500); cap(g, 540, 290, 'more tokens', C.green, 42, LEFT); cap(g, 540, 335, 'from each pass', C.green, 34, LEFT); },
    };
  });
  picture('dv-experts', (p, svg) => {
    const g = G(svg); let E;
    return {
      async stored() { E = range(24).map(i => { const e = box(g, 60 + (i % 8) * 64, 90 + (i >> 3) * 74, 56, 64, GREY); show(e); return e; }); await wait(2600); for (const l of [[3, 12], [6, 17], [9, 20]]) { l.forEach(i => E[i].setAttribute('fill', C.orange)); await wait(500); l.forEach(i => E[i].setAttribute('fill', GREY)); } [3, 12, 17].forEach(i => E[i].setAttribute('fill', C.orange)); },
      async example() { cap(g, 620, 150, '26 billion', C.ink, 44, LEFT); cap(g, 620, 192, 'stored', C.mute, 32, LEFT); await wait(1900); cap(g, 620, 270, '3.5 billion', C.orange, 44, LEFT); cap(g, 620, 312, 'used for a token', C.mute, 32, LEFT); },
      async fast() { cap(g, 60, 390, 'few bytes read', C.green, 42, LEFT); },
      async fits() { cap(g, 60, 460, 'less memory?', C.orange, 42, LEFT); },
      async no() { g.lastChild.remove(); E.forEach(e => { e.setAttribute('stroke', RED); e.setAttribute('stroke-width', 5); }); cap(g, 60, 460, 'all of them held', RED, 42, LEFT); },
    };
  });
  picture('dv-tools', (p, svg) => {
    let g = G(svg); const L = ['weights in 4 bits', 'shorter context, smaller cache', 'the system prompt’s cache, saved', 'guesses from the prompt', 'hard requests to the cloud'], CO = [C.blue, '#a87a16', C.green, C.orange, PLUM];
    const add = async (i, d) => { await wait(d || 0); const y = 62 + i * 96; S('circle', { cx: 90, cy: y, r: 32, fill: CO[i] }, g); T(g, 90, y + 13, String(i + 1), 36, '#fff', BOLD); cap(g, 145, y + 14, L[i], CO[i], 42, LEFT); };
    return {
      weights: () => add(0, 200), budget: () => add(1), save: () => add(2), guess: () => add(3), cloud: () => add(4),
      async heat() { await clear(svg); g = G(svg); cap(g, 60, 70, 'speed', C.mute, 34, LEFT); line(g, 'M80 90 V400 H880', C.dark, 5); await wait(400); const l = line(g, 'M85 140 H400 C500 140 520 290 620 290 H880', RED, 9), n = l.getTotalLength(); l.setAttribute('stroke-dasharray', n); await tween(2600, k => l.setAttribute('stroke-dashoffset', n * (1 - k))); cap(g, 480, 460, '5 to 10 minutes', C.mute, 36); },
      async recap() { await clear(svg); g = G(svg); show(block(g, 60, 90, 390, 130, 'the first token', C.blue, 44)); cap(g, 255, 300, 'sooner', C.green, 46); show(block(g, 510, 90, 390, 130, 'the later ones', C.orange, 44)); cap(g, 705, 300, 'the same', C.mute, 46); },
      async open() { await clear(svg); g = G(svg); show(box(g, 440, 80, 60, 320, C.dark, { rx: 4 })); cap(g, 470, 450, 'the wall', C.dark, 38); show(laptop(g, 200, 240, 1)); await wait(900); arrow(g, 350, 230, 720, 230, C.orange, 10); cap(g, 820, 250, '?', C.orange, 90); },
    };
  });

  // ---- the viewer chooses a model and a device ----
  picture('dv-yourself', (p, svg) => {
    const g = G(svg), M = [['GPT-2 small, 16 bits', .25], ['Qwen3-4B, 16 bits', 8], ['Qwen3-4B, 4 bits', 2]], D = [['laptop', 120, 16], ['phone', 60, 4]]; let m = 0, d = 0;
    const paint = () => {
      g.replaceChildren(); const [n, b] = M[m], [t, w, mem] = D[d], ok = b <= mem; T(g, 40, 60, n, 42, C.blue, LEFT); T(g, 40, 110, 'on a ' + t + ' with ' + w + ' GB a second', 32, C.mute, LEFT); (d ? phone : laptop)(g, 790, 115, .85);
      T(g, 40, 200, 'memory', 30, C.mute, LEFT); box(g, 40, 215, 600, 70, TRACK, { stroke: C.dark, 'stroke-width': 3 }); box(g, 42, 217, Math.min(596, 600 * b / mem), 66, ok ? C.blue : RED); T(g, 660, 263, b + ' of ' + (d ? 'at most ' : 'up to ') + mem + ' GB', 28, C.ink, LEFT);
      T(g, 40, 400, ok ? 'at most ' + Math.round(w / b) + ' tokens a second' : 'it does not fit', 58, ok ? C.green : RED, LEFT);
      p.caption.innerHTML = '<p>' + (!ok ? 'Fewer bits, or a smaller model.' : w / b < 20 ? 'Faster arithmetic would not help. Fewer bytes would.' : b === 2 && d ? 'It is already most of what one application can hold.' : 'Fast enough to read along.') + ' <span class="mute">This is the wall. Real engines reach a part of it.</span></p>';
    };
    buttons(p, [...M.map(x => x[0]), 'Laptop', 'Phone'], i => { if (i < 3) m = i; else d = i - 3; paint(); });
    paint(); return { play: stay(p) };
  });
})();
