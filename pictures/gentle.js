// Pictures for "A gentle run, and where copying stops". The settings, the symptoms and the scores are from chapter 4, section 2.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, PALE, clear, show, box, wide, card, write, buttons, stay, arrow, range, pulse, line } = PLAY.film.post;
  const Q = '#bcd0ea', A = '#a9d3c3';
  // Draws a line from its start to its end.
  const draw = async (l, ms) => { const n = l.getTotalLength(); l.setAttribute('stroke-dasharray', n); await tween(ms || 1000, k => l.setAttribute('stroke-dashoffset', n * (1 - k))); };
  const text = (par, x, y, t, s, c, at) => show(T(par, x, y, t, s, c || C.ink, at || BOLD));

  // Two walks over the same ground: from random weights, and from trained ones.
  picture('gentle-forget', (p, svg) => {
    const g = G(svg);
    return {
      async far() { S('circle', { cx: 110, cy: 130, r: 16, fill: C.mute }, g); T(g, 60, 80, 'random weights', 32, C.mute, LEFT); draw(line(g, 'M110 130 C300 60 400 230 560 150 S 740 90 850 130', C.blue, 9), 1800).then(() => text(g, 700, 220, 'pretraining: far', 34, C.blue)); await wait(3300); S('circle', { cx: 110, cy: 380, r: 60, fill: '#d6e8df' }, g); S('circle', { cx: 110, cy: 380, r: 16, fill: C.green }, g); T(g, 60, 300, 'everything the model knows', 32, C.green, LEFT); await draw(line(g, 'M110 380 L150 362', C.orange, 9), 700); text(g, 200, 392, 'SFT: near', 34, C.orange, LEFT); },
      async lost() { await clear(svg); const L = ['old ability', 'old ability', 'old ability', 'old ability'].map((t, i) => chip(svg, 170 + i * 205, 150, t, { size: 30, w: 190, fill: C.green, ink: '#fff' })); chip(svg, 480, 350, 'the new job', { size: 38, w: 280, fill: C.orange, ink: '#fff' }); await wait(1500); for (const c of L) { c.rect.setAttribute('fill', '#cfc6b0'); fade(c, .4, 400).catch(() => {}); await wait(450); } text(svg, 480, 470, 'catastrophic forgetting', 46, RED); },
    };
  });

  picture('gentle-rate', (p, svg) => {
    const g = G(svg);
    return {
      async rate() { for (const [i, t] of ['pretraining', 'SFT'].entries()) { const y = 190 + i * 160; T(g, 60, y - 105, t, 34, C.mute, LEFT); S('path', { d: `M60 ${y} H900`, stroke: '#cfc6b0', 'stroke-width': 5 }, g); } T(g, 480, 460, 'one step of the weights', 32, C.mute, BOLD); await draw(line(g, 'M60 190 C200 90 460 90 640 180', C.blue, 9), 900); T(g, 110, 330, '?', 70, C.orange, BOLD); },
      async low() { g.lastChild.remove(); await draw(line(g, 'M60 350 C75 330 105 330 118 346', C.orange, 9), 500); await text(g, 150, 335, 'ten times lower', 42, C.orange, LEFT); },
      async same() { await clear(svg); for (const [i, [t, v]] of [['schedule', 'the same'], ['AdamW', 'the same'], ['clipping', 'the same'], ['warm-up', 'a few percent of the run']].entries()) { const y = 110 + i * 105; T(svg, 400, y, t, 38, C.ink, RIGHT); text(svg, 440, y, v, 38, i > 2 ? C.orange : C.green, LEFT); await wait(i > 1 ? 1700 : 650); } },
    };
  });

  picture('gentle-passes', (p, svg) => {
    const g = G(svg), X = i => 150 + i * 118, tr = [300, 220, 165, 125, 95, 72], ho = [310, 245, 205, 190, 215, 255], pts = L => L.map((v, i) => `${i ? 'L' : 'M'}${X(i)} ${440 - v}`).join(' ');
    return {
      async passes() { const L = range(12).map(i => { const r = G(g, 70 + (i % 4) * 100, 90 + Math.floor(i / 4) * 80); box(r, 0, 0, 55, 50, Q); box(r, 57, 0, 26, 50, A); return r; }); T(g, 265, 380, 'a small dataset', 34, C.mute, BOLD); const n = T(g, 710, 270, '1', 130, C.orange, BOLD); T(g, 710, 340, 'pass', 38, C.orange, BOLD); for (const k of [1, 2, 3]) { n.textContent = k; for (const r of L) { fade(r, .35, 60).catch(() => {}); setTimeout(() => fade(r, 1, 200).catch(() => {}), 160); await wait(60); } await wait(500); } n.textContent = '2 to 5'; g.lastChild.textContent = 'passes'; },
      async curves() { await clear(svg); const h = G(svg); S('path', { d: 'M100 70 V440 H880', fill: 'none', stroke: C.ink, 'stroke-width': 5 }, h); range(6).forEach(i => T(h, X(i), 482, i + 1, 28, C.mute, BOLD)); T(h, 480, 520, 'passes', 28, C.mute, BOLD); T(h, 85, 50, 'loss', 28, C.mute, LEFT); await wait(1700); draw(line(h, pts(tr), C.blue, 8), 2200); T(h, 640, 415, 'training', 32, C.blue, BOLD); await wait(1500); draw(line(h, pts(ho), C.orange, 8), 2200); T(h, 760, 165, 'held-out', 32, C.orange, BOLD); },
      async keep() { await wait(3600); S('path', { d: `M${X(3)} 80 V435`, stroke: C.green, 'stroke-width': 5, 'stroke-dasharray': '12 9' }, svg); const c = G(svg, X(3), 250); S('circle', { r: 18, fill: C.green }, c); await pop(hide(c), 400); text(svg, X(3) - 15, 105, 'keep this one', 36, C.green, RIGHT); },
    };
  });

  picture('gentle-regularisers', (p, svg) => {
    const g = G(svg);
    return {
      async reads() { for (const [i, [t, n]] of [['large pretraining', 1], ['SFT', 5]].entries()) { const y = 160 + i * 200; T(g, 60, y - 55, t, 34, C.mute, LEFT); for (const k of range(n)) { const r = G(g, 60 + k * 130, y - 30); box(r, 0, 0, 72, 70, Q); box(r, 74, 0, 34, 70, A); show(r, 200); await wait(n > 1 ? 330 : 900); } text(g, i ? 730 : 200, y + 18, ['seen about once', 'seen again'][i], 36, i ? RED : C.green, LEFT); await wait(700); } },
      async list() { await clear(svg); for (const [i, [t, v, c]] of [['dropout', '0.1 on small datasets', C.blue], ['weight decay', 'raised if it memorises', C.purple], ['low learning rate', 'the weights stay near', C.orange]].entries()) { const k = chip(svg, 230, 130 + i * 130, t, { size: 34, w: 340, fill: c, ink: '#fff' }); await pop(hide(k), 300); text(svg, 430, 142 + i * 130, v, 36, C.ink, LEFT); await wait(1650); } },
    };
  });

  const say = (par, y, who, t, f) => { const x = who === 'user' ? 60 : 200, c = card(par, x, y, [t], { size: 33, pad: 14, fill: f || (who === 'user' ? Q : A) }); show(c); return c; };
  picture('gentle-symptoms', (p, svg) => {
    const g = G(svg);
    return {
      async first() { say(g, 45, 'user', 'Capital of France?'); await wait(700); say(g, 140, 'model', 'Paris.'); await wait(900); say(g, 235, 'user', 'And of Italy?'); await wait(900); say(g, 330, 'model', '(as if it were a new conversation)', '#f0c2b8'); },
      async single() { await clear(svg); range(12).forEach(i => { const r = G(svg, 90 + (i % 4) * 205, 90 + Math.floor(i / 4) * 100); box(r, 0, 0, 100, 66, Q); box(r, 102, 0, 50, 66, A); }); text(svg, 480, 450, 'one exchange in every row', 42, RED); },
      async more() { await clear(svg); for (const [i, [a, b]] of [['never stops', 'no end marker among the targets'], ["writes the user's turn", 'no mask']].entries()) { const y = 130 + i * 190; card(svg, 60, y - 45, [a], { size: 34, fill: '#f0c2b8' }); await wait(1100); arrow(svg, 120, y + 32, 120, y + 72, C.dark); text(svg, 160, y + 72, b, 38, C.ink, LEFT); await wait(1900); } },
      async data() { await clear(svg); box(svg, 60, 190, 840, 110, PALE); const b = box(svg, 60, 190, 1, 110, C.orange); await wide(b, 640, 900); T(svg, 380, 258, 'the data', 46, '#fff', BOLD); T(svg, 800, 256, 'training', 32, C.mute, BOLD); },
    };
  });

  picture('gentle-repeats', (p, svg) => {
    const g = G(svg), bars = async (par, L, base, f) => { for (const [i, [t, v, c]] of L.entries()) { const y = 290 + i * 95; T(par, 60, y + 44, t, 32, C.mute, LEFT); const b = box(par, 380, y, 1, 66, c); await wide(b, (v - base) * f, 700); text(par, 395 + (v - base) * f, y + 46, v.toFixed(1), 40, c, LEFT); await wait(500); } };
    return {
      async repeat() { const L = range(38 * 4).map(i => box(g, 60 + (i % 38) * 22, 50 + Math.floor(i / 38) * 40, 18, 32, i ? '#f0c2b8' : RED, { rx: 3 })); T(g, 480, 255, 'the same reply, 152 times', 36, RED, BOLD); await wait(3200); L.slice(1).forEach(b => fade(b, .15, 500).catch(() => {})); await wait(500); await bars(g, [['with the repeats', 57.3, C.mute], ['without them', 61.8, C.green]], 0, 6); },
      async narrow() { await clear(svg); const h = G(svg); T(h, 60, 70, 'one narrow job', 34, C.mute, LEFT); box(h, 60, 90, 840, 90, Q); T(h, 60, 262, 'general score', 34, C.ink, LEFT); await wait(1900); await bars(h, [['before the run', 82.3, C.green], ['after it', 79.5, RED]], 0, 5); await wait(1600); const b = box(h, 760, 90, 140, 90, C.gold); show(b); text(h, 900, 70, '10% to 20% general data', 32, C.ink, RIGHT); },
    };
  });

  const para = (par, x, y, o) => { const g = G(par, x, y); box(g, 0, 0, 250, 250, C.paper, { stroke: o.c || '#a58f63', 'stroke-width': 5 }); range(6).forEach(i => box(g, 24, 26 + i * 27, i === 5 ? 110 : 200, 13, o.bad && i === 3 ? RED : '#cfc6b0', { rx: 4 })); if (o.ex) { box(g, 24, 190, 200, 44, '#d6e8df'); T(g, 124, 220, 'a short example', 22, C.green, BOLD); } if (o.bad) T(g, 124, 222, 'a wrong claim', 24, RED, BOLD); return g; };
  picture('gentle-imitation', (p, svg) => {
    const g = G(svg);
    return {
      async habits() { const D = [['Great question!', '#e6d3a8'], ['a wrong tax rule', '#f0c2b8']]; for (const [i, [t, f]] of D.entries()) { const y = 120 + i * 170; T(g, 60, y - 50, i ? 'a mistake' : 'a habit', 30, C.mute, LEFT); show(card(g, 60, y - 35, [t], { size: 34, fill: f })); await wait(900); arrow(g, 420, y, 520, y, C.dark); await wait(300); show(card(g, 545, y - 35, [t], { size: 34, fill: f })); await wait(700); } T(g, 200, 440, 'demonstrations', 34, C.mute, BOLD); T(g, 690, 440, 'the model', 34, C.mute, BOLD); },
      async one() { await clear(svg); T(svg, 480, 70, 'explain recursion', 40, C.ink, BOLD); show(para(svg, 355, 120, {})); await wait(2200); text(svg, 480, 440, 'produce this one', 42, C.orange); },
      async better() { await clear(svg); T(svg, 480, 70, 'explain recursion', 40, C.ink, BOLD); show(para(svg, 355, 120, {})); await wait(500); show(para(svg, 60, 120, { ex: 1, c: C.green })); text(svg, 185, 425, 'better', 40, C.green); await wait(2600); show(para(svg, 650, 120, { bad: 1, c: RED })); text(svg, 775, 425, 'much worse', 40, RED); await wait(800); text(svg, 480, 500, 'SFT never says so', 38, C.ink); },
      async recap() { await clear(svg); const X = i => 150 + i * 118, ho = [310, 245, 205, 190, 215, 255]; S('path', { d: 'M100 70 V440 H880', fill: 'none', stroke: C.ink, 'stroke-width': 5 }, svg); await draw(line(svg, ho.map((v, i) => `${i ? 'L' : 'M'}${X(i)} ${440 - v}`).join(' '), C.orange, 8), 1600); T(svg, 760, 165, 'held-out loss', 32, C.orange, BOLD); S('circle', { cx: X(3), cy: 250, r: 18, fill: C.green }, svg); text(svg, X(3), 330, 'stop here', 40, C.green); },
      async open() { await clear(svg); const L = range(60).map(i => box(svg, 120 + (i % 12) * 61, 80 + Math.floor(i / 12) * 61, 54, 54, C.blue, { rx: 5 })); T(svg, 480, 455, 'all 124 million weights?', 44, C.ink, BOLD); await wait(3600); L.forEach((b, i) => { if (i % 12 !== 5) b.setAttribute('fill', '#cfc6b0'); else b.setAttribute('fill', C.orange); }); },
    };
  });

  // ---- the viewer finds the cause of each symptom ----
  picture('gentle-yourself', (p, svg) => {
    const K = ['No end marker', 'No mask', 'All single-turn', 'Cut from the end', 'Repeated replies', 'Too many passes'], W = [['The model runs on into a new question.', 0, 'The end marker was not a target, or rows were cut off before it.'], ["The model writes the user's next turn.", 1, 'User tokens were targets.'], ['A follow-up is answered as a new conversation.', 2, 'Nothing ever rewarded using an earlier turn.'], ['Long conversations go wrong near the end.', 3, 'The model saw few late turns.'], ['Every answer opens the same way.', 4, 'One reply appears many times in the data.'], ['Training loss falls, held-out loss rises.', 5, 'The model memorises the rows.']];
    const g = G(svg); let q = 0, a = -1, ok = 0; const B = buttons(p, [...K, 'Next'], i => { if (i === 6) { q = (q + 1) % 6; a = -1; if (!q) ok = 0; } else if (a < 0) { a = i; if (i === W[q][1]) ok++; } paint(); });
    [...B].forEach(b => { b.style.fontSize = '14px'; b.style.padding = '0 8px'; b.style.marginRight = '4px'; });
    function paint() { g.replaceChildren(); const [t, r, why] = W[q]; T(g, 480, 80, `symptom ${q + 1} of 6`, 30, C.mute, BOLD); const c = card(g, 0, 0, [t], { size: 36, fill: '#f0c2b8' }); put(c, 480 - c.w / 2, 130); if (a >= 0) { arrow(g, 480, 215, 480, 260, C.dark); T(g, 480, 320, K[r], 46, a === r ? C.green : RED, BOLD); T(g, 480, 375, a === r ? 'found' : 'you chose: ' + K[a], 30, C.mute, BOLD); T(g, 480, 430, `${ok} found so far`, 28, C.mute, BOLD); } B.on(a); p.caption.innerHTML = '<p>' + (a < 0 ? 'What is the usual cause?' : why) + '</p>'; }
    paint(); return { play: stay(p) };
  });
})();
