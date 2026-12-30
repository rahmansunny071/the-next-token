// Pictures for "A real run, from the data to the score". The counts and scores are from chapter 4, section 3, "A real run"; the rows in the last topic are drawn after its four faults.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, range, pulse, sheet, lit } = PLAY.film.post;
  const GREY = '#8d97ab', PINK = '#f0c2b8', MINT = '#a9d3c3';
  const text = (par, x, y, t, s, c, at) => show(T(par, x, y, t, s, c || C.ink, at || BOLD));
  // horizontal bars from zero: [label, value, colour, shown value]
  const bars = async (par, y, list, per) => { for (const [i, [t, v, c, n]] of list.entries()) { const Y = y + i * 110; T(par, 60, Y, t, 32, C.mute, LEFT); const b = box(par, 60, Y + 16, 1, 52, c); await wide(b, v * per, 700); text(par, 75 + v * per, Y + 54, n, 36, c, LEFT); await wait(500); } };

  picture('real-job', (p, svg) => {
    const g = G(svg); let W;
    return {
      async model() { W = sheet(g, 365, 100, 230, C.blue, 10); T(W, 115, 110, 'Qwen3-4B', 38, '#fff', BOLD); T(W, 115, 155, '4 billion', 32, '#fff', BOLD); show(W); await wait(1000); text(g, 480, 400, 'one real run', 42, C.ink); },
      async tools() { [...g.children].filter(e => e.tagName === 'text').forEach(e => e.remove()); await fly(W, 60, 100, 700); for (const [i, [t, s]] of [['store', 'a fact about the user'], ['search', 'for it later'], ['forget', 'on request']].entries()) { const y = 120 + i * 95; arrow(g, 310, y, 370, y, C.dark); const c = chip(g, 470, y, t, { size: 36, w: 170, fill: C.orange, ink: '#fff' }); pop(c); text(g, 575, y + 11, s, 32, C.mute, LEFT); await wait(1200); } },
      async score() { text(g, 480, 470, 'score on the task: 30.7', 46, C.ink); },
    };
  });

  picture('real-memory', (p, svg) => {
    const g = G(svg);
    return {
      async all() { await bars(g, 90, [['train all the weights', 64, C.blue, '64 GB']], 11); },
      async lora() { await bars(g, 230, [['LoRA, rank 64, every matrix', 10, C.orange, 'about 10 GB']], 11); },
      async open2() { text(g, 480, 410, 'did LoRA cost any score?', 40, C.ink); await wait(900); text(g, 480, 470, 'never tested', 40, RED); },
    };
  });

  picture('real-teacher', (p, svg) => {
    let P;
    const prompt = extra => { const h = G(svg); T(h, 90, 90, extra ? "the teacher's prompt" : 'the saved conversation', 34, C.mute, LEFT); box(h, 90, 115, 780, 210, '#fff', { stroke: '#cfc7b4', 'stroke-width': 3 }); [620, 700, 540].forEach((w, i) => box(h, 120, 145 + i * 38, w, 14, '#cfc7b4')); show(h); return h; };
    return {
      async play() { const g = G(svg), t = sheet(g, 80, 110, 260, C.purple, 11); T(t, 130, 142, 'teacher', 48, '#fff', BOLD); show(t); arrow(g, 370, 240, 440, 240, C.dark); T(g, 670, 90, 'one episode', 34, C.mute, BOLD); for (const i of range(5)) { show(card(g, 480 + i * 14, 115 + i * 58, ['session ' + (i + 1)], { size: 26, fill: '#e2d8ee', w: 300 })); await wait(450); } },
      async keep() { await clear(svg); const g = G(svg); const D = range(1000).map(i => S('rect', { x: 80 + (i % 50) * 16, y: 60 + Math.floor(i / 50) * 16, width: 12, height: 12, rx: 2, fill: GREY }, g)); show(g); await wait(2600); D.forEach((d, i) => { if ((i * 7) % 1000 < 96) d.setAttribute('fill', C.green); else d.setAttribute('fill', '#e3dccb'); }); await wait(1800); text(g, 480, 450, '96 of 1,000 kept', 48, C.green); },
      async short() { await clear(svg); const g = G(svg); show(card(g, 90, 80, ['remembered: an allergy'], { size: 38, fill: '#fbe3d3' })); await wait(1500); show(card(g, 90, 200, ['asked: suggest a dish'], { size: 38, fill: '#dbe5f3' })); await wait(1600); show(card(g, 90, 320, ['the allergy is not brought up'], { size: 38, fill: PINK })); },
      async hint() { await clear(svg); P = prompt(true); await wait(700); P.h = card(P, 120, 255, ['search memory for constraints'], { size: 32, fill: C.gold }); show(P.h); await wait(2200); T(svg, 90, 385, 'success on a trial', 32, C.mute, LEFT); const b = box(svg, 90, 405, 1, 52, C.green); await wide(b, 40, 300); const n = T(svg, 150, 443, '5%', 38, C.green, LEFT); await wait(1100); n.textContent = ''; await wide(b, 480, 800); n.textContent = '60%'; n.setAttribute('x', 590); },
      async remove() { await clear(svg); const h = prompt(false), c = card(h, 120, 255, ['search memory for constraints'], { size: 32, fill: C.gold }); show(c); await wait(800); await fly(c, 330, 380, 700); await fade(c, 0, 500); text(svg, 480, 430, 'the student never sees the line', 40, C.ink); },
    };
  });

  picture('real-audit', (p, svg) => {
    const F = [["ends on a tool's result", '158'], ['cut off', '42'], ['an empty tool call', '21'], ['the same reply', '152 times']];
    return {
      async guess() { for (const i of range(5)) { show(card(svg, 200 + i * 16, 80 + i * 42, [i < 4 ? ' ' : 'a kept conversation'], { size: 36, fill: MINT, w: 460 })); await wait(150); } text(svg, 480, 450, 'every checked answer right', 40, C.green); },
      async faults() { await clear(svg); for (const [i, [t, n]] of F.entries()) { const y = 60 + i * 105; show(card(svg, 90, y, [t], { size: 38, fill: PINK, w: 500 })); await wait(300); text(svg, 640, y + 48, n, 42, RED, LEFT); await wait(1700); } },
      async why() { await clear(svg); chip(svg, 480, 90, 'the score', { size: 42, w: 280, fill: C.green, ink: '#fff' }); await wait(500); for (const [i, t] of ['how does it end?', 'seen before?'].entries()) { const x = 70 + i * 430; show(card(svg, x, 190, [t], { size: 40, fill: PINK, w: 390 })); text(svg, x + 195, 310, 'not looked at', 34, RED); await wait(1500); } await wait(1400); text(svg, 480, 430, 'score is not quality', 48, C.ink); },
      async clean() { await clear(svg); T(svg, 80, 90, 'conversations', 34, C.mute, LEFT); const k = .28; const a = box(svg, 80, 115, 2783 * k, 70, GREY); show(a); T(svg, 100, 163, '2,783', 42, '#fff', LEFT); await wait(2600); const b = box(svg, 80, 235, 1, 70, C.green); await wide(b, 2332 * k, 900); T(svg, 100, 283, '2,332', 42, '#fff', LEFT); show(box(svg, 80 + 2332 * k, 235, 451 * k, 70, 'none', { stroke: RED, 'stroke-width': 4, 'stroke-dasharray': '10 8' })); await wait(2200); text(svg, 480, 420, 'trained again from the start', 42, C.ink); },
    };
  });

  picture('real-run', (p, svg) => {
    const g = G(svg);
    return {
      async rows() { const col = [C.orange, C.blue, C.green, C.gold, C.purple], w = [150, 110, 190, 130, 160], x = [80, 235, 350, 545, 680], L = w.map((v, i) => { const h = G(g, 120 + (i % 3) * 260, 50 + Math.floor(i / 3) * 65); box(h, 0, 0, v, 44, col[i]); show(h); return h; }); show(box(g, 74, 214, 772, 56, 'none', { stroke: C.ink, 'stroke-width': 4 })); await wait(700); for (const [i, h] of L.entries()) await fly(h, x[i], 220, 320); text(g, 480, 320, 'five conversations in one row', 36, C.ink); await wait(900); for (const i of range(16)) { box(g, 110 + (i % 8) * 95, 370 + Math.floor(i / 8) * 40, 80, 26, GREY); await wait(60); } text(g, 480, 485, '16 rows in each update', 36, C.mute); },
      async steps() { await clear(svg); const h = G(svg); T(h, 80, 110, 'about 60 updates', 36, C.mute, LEFT); for (const i of range(60)) { box(h, 80 + i * 13.4, 150, 10, 110, i < 16 ? C.gold : C.blue); if (i % 3 === 0) await wait(50); } text(h, 80, 310, 'warm-up: 16', 36, '#a87a16', LEFT); g.h = h; },
      async time() { text(svg, 480, 430, '529 seconds', 60, C.green); },
    };
  });

  picture('real-result', (p, svg) => {
    const g = G(svg);
    return {
      async gain() { T(g, 60, 45, 'the score on the task', 36, C.ink, LEFT); await bars(g, 90, [['before', 30.7, GREY, '30.7'], ['after', 52.9, C.green, '52.9']], 8); },
      async price() { await clear(svg); const h = G(svg); g.h = h; T(h, 60, 45, 'following general instructions', 36, C.ink, LEFT); await bars(h, 90, [['before', 82.3, GREY, '82.3'], ['after', 79.5, RED, '79.5']], 8); await wait(800); text(h, 480, 380, 'no general data in the mix', 40, RED); },
      async frozen() { await clear(svg); for (const [i, [t, c, v]] of [['frozen weights', GREY, 'recoverable'], ['with the adapter', C.orange, 'behaves differently']].entries()) { const x = 110 + i * 420, W = sheet(svg, x, 90, 260, c, 10); show(W); T(W, 130, 142, t, 32, '#fff', BOLD); await wait(1800); text(svg, x + 130, 410, v, 40, i ? RED : C.green); await wait(1200); } },
      async recap() { await clear(svg); show(card(svg, 130, 110, ['a perfect score'], { size: 44, fill: MINT })); await wait(900); show(card(svg, 280, 230, ['and no closing reply'], { size: 44, fill: PINK })); },
      async open() { await clear(svg); for (const [i, c] of [C.orange, GREY, GREY, GREY].entries()) { const h = chip(svg, 165 + i * 210, 230, i ? '?' : 'LoRA', { size: 48, w: 180, fill: c, ink: '#fff' }); pop(h); await wait(300); } },
    };
  });

  // ---- the viewer audits rows ----
  picture('real-yourself', (p, svg) => {
    const R = [[['User: Remember my allergy.', 'Tool call: store "an allergy"', 'Tool: stored'], 1, 'It ends on the tool\'s result, with no closing reply. It would teach the model to stop in the middle of a turn. The audit found 158.'], [['User: Suggest a dish.', 'Tool call: search "allergy"', 'Tool: an allergy', 'Assistant: Here is a dish without it.'], 0, 'The row is whole: a question, a tool call with arguments, a result and a closing reply.'], [['User: What do you know about me?', 'Tool call: search ""', 'Tool: nothing found', 'Assistant: I found nothing.'], 3, 'The tool call has nothing in it. It would teach the model to call tools like that. The audit found 21.'], [['User: Forget my allergy.', 'Assistant: Done, I have forgotten it.', 'the same reply, for the 152nd time'], 4, 'It would teach a stock reply, in place of a behaviour. Repeats were capped at 3 copies.'], [['User: List all you know about me.', 'Assistant: Here is the list. First, an allergy.', 'Second, you'], 2, 'The answer is cut off before its final line. It would teach answers that trail off. The audit found 42.']];
    const K = ['Keep it', 'No closing reply', 'Cut off', 'Empty tool call', 'Repeat'], g = G(svg); let q = 0, a = -1, ok = 0;
    const B = buttons(p, [...K, 'Next'], i => { if (i === 5) { q = (q + 1) % 5; a = -1; if (!q) ok = 0; } else if (a < 0) { a = i; if (i === R[q][1]) ok++; } paint(); });
    function paint() { g.replaceChildren(); const [L, r, why] = R[q]; T(g, 480, 60, `row ${q + 1} of 5`, 30, C.mute, BOLD); L.forEach((t, i) => card(g, 110, 85 + i * 66, [t], { size: 28, w: 740, fill: /^User/.test(t) ? '#dbe5f3' : /^Tool/.test(t) ? '#e8dcc0' : /^the same/.test(t) ? PINK : '#fff' })); if (a >= 0) { T(g, 480, 400, r ? 'drop it: ' + K[r].toLowerCase() : 'keep it', 40, a === r ? C.green : RED, BOLD); T(g, 480, 445, `${ok} right so far`, 28, C.mute, BOLD); } B.on(a); p.caption.innerHTML = '<p>' + (a < 0 ? 'Would you keep this row, or drop it for a fault?' : why) + '</p>'; }
    paint(); return { play: stay(p) };
  });
})();
