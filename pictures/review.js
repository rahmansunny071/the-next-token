// Pictures for "Which one do you reach for?". The four groups and the table of what has run out are from chapter 7, section 12.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const { TRACK, PINK, MINT, SKY, SAND, GREY, PLUM, cap, kv, row, pile, climb, block, person } = PLAY.film.run;

  const CO = [C.blue, C.orange, C.green, PLUM], NAME = ['smaller work', 'more per pass', 'better shared', 'the output'];
  const tag = (g, x, y, t, c, w = 270) => pop(hide(chip(g, x, y, t, { size: 32, w, fill: c, ink: '#fff' })), 260).catch(() => {});
  picture('rv-smaller', (p, svg) => {
    let g = G(svg);
    return {
      async four() { for (const i of range(4)) { show(block(g, 60 + (i % 2) * 430, 70 + (i >> 1) * 200, 410, 170, NAME[i], CO[i], 46)); await wait(450); } await wait(700); [...g.children].slice(1).forEach(e => fade(e, .15, 500).catch(() => {})); },
      async cache() { await clear(svg); g = G(svg); cap(g, 60, 60, 'make the work smaller', C.blue, 40, LEFT); tag(g, 195, 130, 'KV cache', C.blue); await wait(3300); tag(g, 485, 130, 'prefix caching', C.blue); },
      async bytes() { tag(g, 195, 220, 'quantisation', C.dark); await wait(2300); for (const [i, t] of ['shared heads', 'summaries', 'windows'].entries()) { tag(g, [485, 775, 195][i], [220, 220, 310][i], t, C.dark); await wait(700); } },
      async less() { for (const [i, t] of ['distillation', 'pruning', 'shorter prompts'].entries()) { tag(g, [485, 775, 195][i], [310, 310, 400][i], t, '#2a8c9c'); await wait(750); } },
      async pay() { cap(g, 480, 495, 'the price: a little quality', RED, 42); },
    };
  });
  picture('rv-more', (p, svg) => {
    const g = G(svg); let L = [];
    return {
      async read() { cap(g, 60, 60, 'get more from each pass', C.orange, 40, LEFT); await wait(1000); show(block(g, 60, 90, 840, 80, 'one read of the weights', C.blue, 40)); L = range(12).map(i => box(g, 60 + i * 70.5, 200, 62, 90, TRACK)); },
      async batch() { cap(g, 60, 345, 'other people’s tokens', C.green, 36, LEFT); for (const i of range(6)) { L[i].setAttribute('fill', C.green); await wait(180); } },
      async guess() { cap(g, 900, 345, 'your own next tokens', C.orange, 36, RIGHT); for (const i of range(6)) { L[6 + i].setAttribute('fill', C.orange); await wait(180); } },
      async same() { await wait(900); for (const i of range(4)) { L[6 + i].setAttribute('fill', C.green); await wait(420); } cap(g, 480, 450, 'the same idle arithmetic', C.ink, 44); },
    };
  });
  picture('rv-allocate', (p, svg) => {
    let g = G(svg);
    return {
      async who() { cap(g, 60, 60, 'allocate it better', C.green, 40, LEFT); await wait(3800); for (const [i, t] of ['who', 'what', 'when'].entries()) { show(chip(g, 190 + i * 290, 170, t, { size: 48, w: 240, fill: C.green, ink: '#fff' })); await wait(500); } },
      async slots() { await clear(svg); g = G(svg); range(4).forEach(i => box(g, 60 + i * 215, 90, 200, 100, i === 2 ? TRACK : C.blue)); show(g); await wait(1200); const b = block(g, 0, 0, 200, 100, 'next', C.green, 40); put(b, 490, 330); await fly(b, 490, 90, 700); },
      async blocks() { await clear(svg); g = G(svg); range(16).forEach(i => show(box(g, 60 + (i % 8) * 48, 100 + (i >> 3) * 48, 42, 42, [C.blue, C.orange, PLUM][(i * 5) % 3]))); cap(g, 250, 260, 'paging', C.ink, 40); await wait(2300); range(9).forEach(i => { box(g, 520 + i * 42, 100, 14, 90, C.green, { rx: 2 }); show(box(g, 536 + i * 42, 100, 20, 90, C.blue, { rx: 2 })); }); cap(g, 705, 260, 'chunked prefill', C.ink, 40); },
      async faster() { cap(g, 60, 370, 'a faster step?', C.orange, 42, LEFT); },
      async no() { g.lastChild.remove(); cap(g, 60, 370, 'a step: as fast as before', C.mute, 40, LEFT); await wait(2600); cap(g, 60, 440, 'more requests: more throughput', C.green, 42, LEFT); },
    };
  });
  picture('rv-shape', (p, svg) => {
    let g = G(svg);
    return {
      async pick() { cap(g, 60, 60, 'shape the output', PLUM, 40, LEFT); const v = [.64, .24, .09, .03]; v.forEach((x, i) => box(g, 60 + i * 90, 420 - x * 460, 76, x * 460 + 4, i ? '#c3add6' : PLUM)); show(g); await wait(1300); for (const [i, t] of ['temperature', 'top-k, top-p', 'penalties', 'forced formats'].entries()) { tag(g, 690, 130 + i * 90, t, PLUM, 330); await wait(650); } },
      async free() { await clear(svg); g = G(svg); show(block(g, 60, 90, 840, 110, 'the scores are already there', PLUM, 44)); await wait(2700); cap(g, 60, 300, 'beam search', C.orange, 42, LEFT); await wait(300); for (const i of range(4)) { show(box(g, 60 + i * 130, 330, 118, 80, C.orange)); await wait(250); } },
    };
  });
  picture('rv-out', (p, svg) => {
    let g = G(svg); const say = async (a, b, c, l) => { await clear(svg); g = G(svg); cap(g, 60, 80, a, C.ink, 44, LEFT); await wait(1700); show(chip(g, 60 + 0, 175, b, { size: 44, fill: c, ink: '#fff' })); const k = g.lastChild; put(k, 60 + k.w / 2, 175); await wait(1700); for (const [i, t] of l.entries()) { cap(g, 60, 300 + i * 80, t, C.green, 46, LEFT); await wait(1100); } };
    return {
      async see() { cap(g, 60, 150, 'what you see', C.ink, 50, LEFT); await wait(1200); arrow(g, 90, 180, 90, 260, C.dark, 8); cap(g, 60, 325, 'what has run out', RED, 50, LEFT); arrow(g, 90, 355, 90, 430, C.dark, 8); cap(g, 60, 490, 'what to reach for', C.green, 50, LEFT); },
      long: () => say('the first token takes long', 'compute', C.orange, ['prefix caching', 'a shorter prompt']),
      gap: () => say('slow tokens, few users', 'bandwidth: weights', C.blue, ['quantisation', 'speculative decoding']),
      many: () => say('slow tokens, many users', 'bandwidth: caches', '#a87a16', ['a smaller cache', 'a smaller batch']),
      full: () => say('requests are refused', 'memory is full', RED, ['paging', 'count tokens']),
      none: () => say('expensive tokens, an idle chip', 'nothing', C.mute, ['fill the batch']),
      async recap() { await clear(svg); g = G(svg); show(block(g, 60, 130, 400, 130, 'prefill', C.blue, 50)); show(block(g, 500, 130, 400, 130, 'decode', C.orange, 50)); await wait(500); cap(g, 260, 350, '?', C.ink, 70); cap(g, 700, 350, '?', C.ink, 70); },
      async open() { await clear(svg); g = G(svg); const c = card(g, 160, 110, ['a quick answer'], { size: 58, w: 640, pad: 40 }); show(c); await wait(1700); cap(g, 480, 380, 'a good one?', C.orange, 60); },
    };
  });

  // ---- the viewer names what has run out ----
  picture('rv-yourself', (p, svg) => {
    const g = G(svg), N = ['Compute', 'Bandwidth', 'Memory', 'Nothing'], Q = [['The first token takes long', 'on long prompts.', 0, 'Prefix caching, or a shorter prompt.'], ['Tokens come slowly.', 'There are only two users.', 1, 'It is spent on the weights: quantisation, or speculative decoding.'], ['Text freezes when someone', 'else’s long prompt arrives.', 0, 'At the wrong moment: chunked prefill, or a machine for each phase.'], ['Requests are put back', 'into the queue again and again.', 2, 'Paging, a token budget, or a smaller cache.'], ['Tokens come slowly.', 'The conversations are very long.', 1, 'It is spent on the caches: shared heads, an 8-bit cache, or a smaller batch.'], ['Each token is expensive.', 'The chip is mostly idle.', 3, 'The batch is not full: continuous batching, and more requests for each machine.']]; let q = 0, a = -1;
    const paint = () => { g.replaceChildren(); B.on(a); const [x, y, r, w] = Q[q]; box(g, 50, 60, 860, 190, C.paper, { stroke: '#cbbf9f', 'stroke-width': 3 }); T(g, 90, 140, x, 46, C.ink, LEFT); T(g, 90, 205, y, 46, C.ink, LEFT); T(g, 50, 330, a < 0 ? 'What has run out?' : (a === r ? 'Yes: ' : 'Look again. It is: ') + N[r].toLowerCase(), 46, a < 0 ? C.mute : a === r ? C.green : RED, LEFT); p.caption.innerHTML = '<p>' + (a < 0 ? 'Choose what has run out.' : 'Reach for this. ' + w) + '</p>'; };
    const B = buttons(p, [...N, 'Next'], i => { if (i === 4) { q = (q + 1) % Q.length; a = -1; } else a = i; paint(); });
    paint(); return { play: stay(p) };
  });
})();
