// Pictures for "What does the person wait for?". The metrics and their numbers are from chapter 7, section 4.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const { TRACK, PINK, MINT, SKY, SAND, GREY, PLUM, cap, kv, row, pile, climb, block, person } = PLAY.film.run;

  const clock = (g, x, y, r) => { const h = G(g, x, y); S('circle', { r, fill: C.paper, stroke: C.dark, 'stroke-width': 7 }, h); h.hand = line(h, `M0 0 V${-r * .72}`, RED, 7); h.run = ms => tween(ms, k => h.hand.setAttribute('transform', `rotate(${k * 330})`)); return h; };
  const bubble = (g, x, y, w, h, c = C.paper) => box(g, x, y, w, h, c, { rx: 22, stroke: '#cbbf9f', 'stroke-width': 3 });

  picture('lt-first', (p, svg) => {
    const g = G(svg); let b;
    return {
      async send() { bubble(g, 380, 50, 520, 90, SKY); T(g, 640, 108, 'What is the capital of France?', 32, C.ink, BOLD); bubble(g, 60, 180, 520, 90); b = T(g, 95, 238, '', 34, C.ink, LEFT); await wait(500); for (const i of range(10)) { b.textContent = '. '.repeat(i % 4); await wait(280); } },
      async name() { const k = clock(g, 750, 260, 78); show(k); k.run(2600).catch(() => {}); await wait(700); cap(g, 60, 370, 'time to first token', RED, 44, LEFT); cap(g, 60, 435, 'TTFT', RED, 54, LEFT); await wait(1500); b.textContent = 'Paris'; },
      async from() { [...g.children].slice(-3).forEach(e => e.remove()); show(block(g, 60, 320, 330, 90, 'queue', GREY, 38)); await wait(1300); const h = block(g, 400, 320, 240, 90, 'prefill', C.blue, 38); show(h); await wait(1500); await wide(h.firstChild, 500, 900); h.children[1].setAttribute('x', 650); cap(g, 650, 465, 'a longer prompt', C.blue, 34); },
    };
  });
  picture('lt-gaps', (p, svg) => {
    let g = G(svg); const W = ['Paris', 'is', 'the', 'capital', 'of', 'France.'];
    return {
      async flow() { const R = row(g, W, 50, 170, { size: 38, fill: SKY }); R.forEach(e => hide(e)); for (const [i, e] of R.entries()) { pop(e, 220).catch(() => {}); await wait(480); if (i && i < 5) { const x = e.pos.x; line(g, `M${R[i - 1].pos.x} 235 V255 H${x} V235`, C.orange, 5); } } cap(g, 480, 330, 'time per output token', C.orange, 44); cap(g, 480, 395, 'TPOT', C.orange, 54); },
      async decode() { [...g.children].slice(-2).forEach(e => e.remove()); show(block(g, 60, 320, 420, 90, 'bytes of one step', C.dark, 38)); cap(g, 520, 380, '/', C.ink, 54); show(block(g, 560, 320, 340, 90, 'bandwidth', C.blue, 38)); },
      async read() { await clear(svg); g = G(svg); show(person(g, 140, 250, 1.7)); await wait(700); for (const i of range(5)) { show(chip(g, 335 + i * 130, 220, 'word', { size: 32, w: 112, fill: SKY })); await wait(200); } cap(g, 595, 330, '200 ms each', C.ink, 46); },
      async slow() { await clear(svg); g = G(svg); cap(g, 60, 130, 'faster', C.green, 42, LEFT); range(9).forEach(i => setTimeout(() => box(g, 270 + i * 70, 85, 60, 64, C.green), i * 90)); cap(g, 270, 215, 'the text waits', C.mute, 34, LEFT); await wait(2300); cap(g, 60, 340, 'slower', RED, 42, LEFT); cap(g, 270, 425, 'the reader waits', C.mute, 34, LEFT); for (const i of range(4)) { box(g, 270 + i * 70, 295, 60, 64, RED); await wait(650); } },
    };
  });
  picture('lt-whole', (p, svg) => {
    const g = G(svg);
    return {
      async long() { cap(g, 60, 80, '500 tokens', C.ink, 44, LEFT); await wait(1700); cap(g, 60, 170, 'to the first token: 0.7 s', RED, 38, LEFT); await wait(1600); cap(g, 60, 240, 'each gap: 40 ms', C.orange, 38, LEFT); },
      async which() { cap(g, 480, 390, '?', C.orange, 100); },
      async sum() { [...g.children].slice(-1)[0].remove(); show(box(g, 60, 320, 28, 100, RED, { rx: 3 })); await wait(300); await wide(box(g, 92, 320, 1, 100, C.orange), 800, 1500); T(g, 490, 383, 'TPOT: 20 s', 42, '#fff', BOLD); cap(g, 60, 475, 'TTFT', RED, 30, LEFT); cap(g, 892, 475, '20.7 s in all', C.ink, 38, RIGHT); },
    };
  });
  picture('lt-machine', (p, svg) => {
    let g = G(svg);
    return {
      async all() { show(block(g, 60, 170, 230, 200, 'machine', C.dark, 40)); await wait(300); for (const i of range(6)) { show(person(g, 820, 80 + i * 80, .58)); arrow(g, 310, 270, 765, 80 + i * 80, C.green, 4); await wait(230); } cap(g, 60, 440, 'throughput', C.green, 44, LEFT); cap(g, 60, 490, 'tokens a second, for all', C.mute, 32, LEFT); },
      async bad() { await clear(svg); g = G(svg); const P = range(40).map(i => { const h = person(g, 80 + (i % 10) * 88, 90 + Math.floor(i / 10) * 100, .8); show(h); return h; }); cap(g, 60, 510, 'tokens a second: high', C.green, 36, LEFT); await wait(3000); for (const h of P) { if (P.indexOf(h) % 4) fade(h, .12, 500).catch(() => {}); await wait(35); } },
      async good() { await clear(svg); g = G(svg); cap(g, 480, 90, 'goodput', C.green, 60); await wait(900); show(block(g, 90, 160, 360, 110, 'tokens a second', C.dark, 38)); cap(g, 480, 232, '+', C.ink, 54); show(block(g, 515, 160, 360, 110, 'inside the target', C.green, 38)); },
      async fewer() { await clear(svg); g = G(svg); cap(g, 60, 60, 'tokens a second', C.mute, 32, LEFT); cap(g, 900, 60, 'gap', C.mute, 32, RIGHT); await wait(400); show(block(g, 60, 90, 640, 100, '800', RED, 48)); cap(g, 900, 155, '400 ms', RED, 42, RIGHT); await wait(2700); show(block(g, 60, 240, 400, 100, '500', C.green, 48)); cap(g, 900, 305, 'under 150 ms', C.green, 42, RIGHT); await wait(700); cap(g, 60, 420, 'better goodput', C.green, 42, LEFT); },
    };
  });
  picture('lt-slow', (p, svg) => {
    let g = G(svg); const H = range(50).map(i => 60 + i * 2.2 + (i > 46 ? (i - 46) * 60 : 0));
    return {
      async median() { cap(g, 60, 55, 'requests, sorted by how long they took', C.mute, 32, LEFT); H.forEach((h, i) => box(g, 60 + i * 17, 440 - h, 13, h, i === 24 ? C.green : i > 48 ? RED : GREY, { rx: 2 })); show(g); await wait(2500); cap(g, 475, 290, 'p50, typical', C.green, 38); },
      async tail() { cap(g, 865, 110, 'p99', RED, 44, RIGHT); cap(g, 865, 160, 'the slowest 1%', RED, 32, RIGHT); },
      async hundred() { await clear(svg); g = G(svg); range(100).forEach(i => box(g, 90 + (i % 20) * 39, 90 + Math.floor(i / 20) * 60, 32, 48, SKY)); show(g); cap(g, 480, 460, '100 calls, wait for all', C.ink, 40); },
      async likely() { const b = g.children[63]; for (const i of range(3)) { b.setAttribute('fill', RED); await wait(300); b.setAttribute('fill', SKY); await wait(200); } b.setAttribute('fill', RED); g.lastChild.remove(); cap(g, 480, 470, '63%', RED, 80); },
    };
  });
  picture('lt-flight', (p, svg) => {
    let g = G(svg);
    return {
      async arrive() { cap(g, 60, 60, '5 arrive each second', C.ink, 38, LEFT); for (const s of range(8)) { range(5).forEach(i => show(box(g, 70 + s * 105, 100 + i * 62, 92, 52, [C.blue, C.green][s % 2]))); await wait(420); } cap(g, 480, 470, '8 seconds', C.mute, 40); },
      async forty() { cap(g, 900, 60, '40 at once', C.orange, 44, RIGHT); await wait(1500); for (const e of [...g.querySelectorAll('rect')]) { const x = +e.getAttribute('x'), y = +e.getAttribute('y'); kv(g, x + 24, y + 5, 42); await wait(25); } },
      async recap() { await clear(svg); g = G(svg); cap(g, 60, 130, 'a longer prompt', C.blue, 40, LEFT); wide(box(g, 60, 160, 250, 100, C.blue), 780, 1500); await wait(1800); cap(g, 60, 370, 'TTFT  or  TPOT?', C.ink, 60, LEFT); },
      async open() { await clear(svg); g = G(svg); range(4).forEach(i => box(g, 110 + i * 190, 80, 170, 130, 'none', { stroke: C.dark, 'stroke-width': 5, 'stroke-dasharray': '14 10' })); show(g); for (const i of range(9)) { show(person(g, 100 + i * 95, 390, .95)); await wait(140); } cap(g, 480, 285, 'places in the batch', C.mute, 34); },
    };
  });

  // ---- the viewer sets the two waits ----
  picture('lt-yourself', (p, svg) => {
    const g = G(svg), F = [.2, .7, 3], G2 = [20, 40, 200, 400], A = [50, 500]; let f = 1, t = 1, a = 1;
    const paint = () => {
      g.replaceChildren(); const w = (A[a] - 1) * G2[t] / 1000, s = F[f] + w, k = 860 / s; T(g, 40, 65, 'TTFT ' + F[f] + ' s', 38, RED, LEFT); T(g, 480, 65, 'TPOT ' + G2[t] + ' ms', 38, C.orange, BOLD); T(g, 920, 65, A[a] + ' tokens', 38, C.ink, RIGHT);
      box(g, 40, 120, Math.max(5, F[f] * k), 110, RED, { rx: 3 }); box(g, 42 + Math.max(5, F[f] * k), 120, w * k, 110, C.orange, { rx: 3 }); T(g, 480, 340, s.toFixed(1) + ' s for the whole answer', 52, C.ink, BOLD); T(g, 480, 415, G2[t] > 200 ? 'the reader waits for the text' : G2[t] === 200 ? 'as fast as a person reads' : 'faster than a person reads', 36, G2[t] > 200 ? RED : C.green, BOLD);
      p.caption.innerHTML = '<p>' + (F[f] > w ? 'Here the first wait is the longer part. A shorter prompt or a shorter queue helps most.' : 'Here the gaps are the longer part. Fewer bytes in each step help most.') + '</p>';
    };
    buttons(p, ['Change TTFT', 'Change TPOT', 'Change length'], i => { if (!i) f = (f + 1) % 3; else if (i === 1) t = (t + 1) % 4; else a = 1 - a; paint(); });
    paint(); return { play: stay(p) };
  });
})();
