// Pictures for "Has the model seen the test?". The examples are from chapter 8, section 3.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, machine, wait, tween, picture } = PLAY.film, { el } = PLAY, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, stay, arrow, line, range, buttons } = PLAY.film.post, { MINT, PINK, SKY, SAND, TRACK, GREY } = PLAY.film.run, { cap, grid, mark, sheet, sliders, say } = PLAY.film.eval;
  const row = (g, y, t, size = 38, x0 = 60) => { let x = x0; return t.split(' ').map(w => { const h = chip(g, 0, y, w, { size, fill: '#fff', stroke: '#cbbf9f' }); put(h, x + h.w / 2, y); x += h.w + 12; return h; }); };

  picture('ct-web', (p, svg) => {
    let g = G(svg);
    return {
      async web() { cap(g, 480, 60, 'the web', C.mute, 36); const s = range(24).map(i => sheet(g, 90 + (i % 8) * 100, 95 + Math.floor(i / 8) * 115, 76, 96, 5, i === 13 ? C.gold : '#fff')); s.forEach(hide); for (const h of s) { show(h, 150); await wait(50); } await wait(900); show(chip(g, 628, 480, 'the test, with its answers', { size: 30, w: 430, fill: C.gold })); },
      async compare() { await clear(svg); g = G(svg); show(sheet(g, 80, 80, 230, 300, 9, C.gold)); cap(g, 195, 435, 'the test', C.ink, 36); range(12).forEach(i => sheet(g, 540 + (i % 4) * 88, 80 + Math.floor(i / 4) * 104, 72, 90, 4)); cap(g, 710, 435, 'the training data', C.ink, 36); const l = box(g, 105, 135, 180, 26, C.orange, { 'fill-opacity': .55 }); for (const i of range(5)) { await tween(420, k => l.setAttribute('y', 135 + 45 * (i + k))); arrow(g, 335, 220, 505, 220, C.orange, 7); } },
    };
  });

  picture('ct-runs', (p, svg) => {
    let g = G(svg), A, B; const run = (W, i, c, y) => { const a = W[i], b = W[i + 2], x = a.pos.x - a.w / 2 - 4, r = S('rect', { x, y: y - 40, width: b.pos.x + b.w / 2 + 4 - x, height: 80, rx: 14, fill: 'none', stroke: c, 'stroke-width': 7 }, g); return show(r, 200).then(() => r); };
    return {
      async four() { cap(g, 60, 60, 'the test', C.mute, 32, LEFT); A = row(g, 125, 'the cat sat on the mat'); A.forEach(h => show(h)); await wait(500); for (const i of range(4)) { const r = await run(A, i, C.blue, 125); await wait(420); cap(g, 60 + i * 215, 215, A.slice(i, i + 3).map((_, k) => 'the cat sat on the mat'.split(' ')[i + k]).join(' '), C.blue, 29, LEFT); await wait(200); r.remove(); } },
      async found() { cap(g, 60, 300, 'the training data', C.mute, 32, LEFT); B = row(g, 365, 'a cat sat on the sofa'); B.forEach(h => show(h)); await wait(900); for (const i of [1, 2]) { run(A, i, C.green, 125); await run(B, i, C.green, 365); mark(g, 150 + i * 215, 245, true, 1); await wait(800); } for (const i of [0, 3]) mark(g, 150 + i * 215, 245, false, .9); await wait(300); cap(g, 860, 385, '50%', C.green, 64); },
      async thirteen() { await clear(svg); g = G(svg); cap(g, 480, 90, '13 tokens in a row', C.ink, 46); for (const i of range(13)) { show(box(g, 50 + i * 67, 160, 58, 70, C.blue), 150); await wait(80); } await wait(500); for (const i of range(13)) { show(box(g, 50 + i * 67, 300, 58, 70, C.green), 120); await wait(50); } cap(g, 480, 450, 'unlikely to be coincidence', C.green, 38); },
    };
  });

  picture('ct-misses', (p, svg) => {
    let g = G(svg);
    return {
      async copy() { for (const [i, [t, ok]] of [['word for word', 1], ['a paraphrase', 0], ['a translation', 0]].entries()) { const y = 100 + i * 135; show(chip(g, 330, y, t, { size: 42, w: 430, fill: ok ? MINT : SAND })); await wait(350); mark(g, 640, y, ok, 2); cap(g, 700, y + 14, ok ? 'found' : 'missed', ok ? C.green : RED, 38, LEFT); await wait(800); } },
      async api() { await clear(svg); g = G(svg); const m = machine(g, 230, 240, 1.2); m.work(1); line(g, 'M450 70 V410', C.ink, 12); cap(g, 450, 465, 'API', C.ink, 38); show(sheet(g, 600, 100, 220, 270, 0, GREY)); cap(g, 710, 270, '?', '#fff', 130); cap(g, 710, 430, 'its training data', C.mute, 34); },
      async signs() { await clear(svg); g = G(svg); for (const [i, [h, c, t]] of [[290, C.blue, 'published'], [120, RED, 'fresh']].entries()) { show(box(g, 90 + i * 170, 390 - h, 130, h, c)); cap(g, 155 + i * 170, 440, t, C.ink, 30); await wait(700); } await wait(2300); cap(g, 520, 170, 'the first few words', C.ink, 32, LEFT); cap(g, 520, 215, 'of a test question …', C.ink, 32, LEFT); await wait(900); arrow(g, 690, 240, 690, 290, C.orange, 7); cap(g, 520, 340, '… and the model', C.orange, 32, LEFT); cap(g, 520, 385, 'writes the rest', C.orange, 32, LEFT); },
    };
  });

  picture('ct-tools', (p, svg) => {
    let g = G(svg); const scene = h => { const m = machine(h, 220, 240, 1.15); m.work(1); return m; };
    return {
      async fetch() { scene(g); show(sheet(g, 640, 110, 210, 270, 8, C.gold)); cap(g, 745, 435, 'the answers', C.ink, 36); await wait(700); arrow(g, 390, 220, 610, 220, C.dark, 7); await wait(700); const s = sheet(g, 640, 110, 210, 270, 8, C.gold); await fly(s, 300, 330, 900, { s: .45, arc: 40 }); },
      async how() { await clear(svg); g = G(svg); scene(g); show(chip(g, 710, 140, 'the public repository', { size: 34, w: 400, fill: C.gold })); arrow(g, 375, 200, 495, 155, C.dark, 7); cap(g, 440, 120, 'web', C.mute, 30); await wait(2600); show(chip(g, 710, 330, 'the test file', { size: 34, w: 400, fill: C.gold })); arrow(g, 375, 280, 495, 320, C.dark, 7); cap(g, 430, 370, 'shell', C.mute, 30); },
      async cut() { mark(g, 435, 180, false, 1.6); await wait(1500); mark(g, 435, 298, false, 1.6); await wait(300); show(S('rect', { x: 55, y: 105, width: 330, height: 280, rx: 26, fill: 'none', stroke: C.green, 'stroke-width': 9 }, g)); cap(g, 220, 445, 'scoring', C.green, 36); },
    };
  });

  picture('ct-heldout', (p, svg) => {
    let g = G(svg), bars;
    return {
      async sealed() { show(sheet(g, 370, 80, 220, 280, 9, C.gold)); show(box(g, 340, 200, 280, 46, C.dark)); cap(g, 480, 234, 'held out', '#fff', 32); for (const [i, t] of ['training', 'tuning', 'choosing'].entries()) { const y = 110 + i * 120; cap(g, 70, y + 12, t, C.ink, 36, LEFT); mark(g, 280, y, false, 1.4); await wait(650); } },
      async thirty() { await clear(svg); g = G(svg); const H = range(30).map(i => 150 + (i * 37) % 110 + (i === 18 ? 130 : 0)); bars = H.map((h, i) => box(g, 60 + i * 28, 390 - h, 21, h, C.blue, { rx: 4 })); bars.forEach(hide); for (const b of bars) { show(b, 120); await wait(55); } cap(g, 480, 445, '30 versions, the same questions', C.mute, 34); },
      async best() { bars.forEach((b, i) => i !== 18 && b.setAttribute('fill', TRACK)); bars[18].setAttribute('fill', C.orange); cap(g, 575, 80, 'the winner', C.orange, 36); await wait(900); line(g, 'M60 240 H900', C.green, 5).setAttribute('stroke-dasharray', '14 10'); cap(g, 480, 495, 'green: on questions nobody has looked at', C.green, 32); },
      async spend() { await clear(svg); g = G(svg); cap(g, 480, 90, 'independence', C.ink, 44); S('rect', { x: 100, y: 150, width: 760, height: 90, rx: 14, fill: '#fff', stroke: C.ink, 'stroke-width': 5 }, g); const b = box(g, 108, 158, 744, 74, C.green); for (const i of range(5)) { cap(g, 180 + i * 150, 340, 'look', C.orange, 34); await wide(b, 744 - (i + 1) * 120, 380); b.setAttribute('fill', i > 2 ? C.orange : C.green); await wait(330); } },
    };
  });

  picture('ct-canary', (p, svg) => {
    let g = G(svg);
    return {
      async string() { show(sheet(g, 70, 80, 290, 300, 5, C.gold)); show(box(g, 90, 300, 250, 50, C.dark)); cap(g, 215, 335, '7f3a-91c2-e0', '#fff', 30); cap(g, 215, 435, 'the benchmark', C.ink, 34); await wait(2700); range(12).forEach(i => sheet(g, 520 + (i % 4) * 92, 80 + Math.floor(i / 4) * 104, 76, 92, 4, i === 6 ? C.gold : '#fff')); show(box(g, 706, 244, 72, 20, C.dark, { rx: 4 })); cap(g, 700, 435, 'the training data', C.ink, 34); await wait(400); show(S('circle', { cx: 742, cy: 230, r: 66, fill: 'none', stroke: RED, 'stroke-width': 8 }, g)); },
      async oneway() { await clear(svg); g = G(svg); for (const [i, [a, b, c]] of [['found', 'exposed', RED], ['not found', 'nothing is proved', C.mute]].entries()) { const y = 150 + i * 190; show(chip(g, 230, y, a, { size: 42, w: 300, fill: C.gold })); arrow(g, 400, y, 500, y, C.dark, 7); cap(g, 530, y + 15, b, c, 44, LEFT); await wait(1500); } },
      async recap() { await clear(svg); g = G(svg); range(30).forEach(i => box(g, 60 + i * 28, 390 - (150 + (i * 37) % 110 + (i === 18 ? 130 : 0)), 21, 150 + (i * 37) % 110 + (i === 18 ? 130 : 0), i === 18 ? C.orange : TRACK, { rx: 4 })); cap(g, 575, 80, 'chosen', C.orange, 40); },
      async next() { await clear(svg); g = G(svg); show(sheet(g, 350, 60, 260, 320, 10)); cap(g, 480, 450, 'who grades this?', C.orange, 46); },
    };
  });

  picture('ct-yourself', (p, svg) => {
    const TEST = 'the cat sat on the mat', L = ['a cat sat on the sofa', 'the cat sat on the mat', 'the mat was under the cat', 'a cat was sitting on a mat']; let k = 0, n = 3; const g = G(svg);
    const b = p.frame.appendChild(el('div', 'play', '<label>Training data <select>' + L.map((t, i) => `<option value="${i}">${t}</option>`).join('') + '</select></label> <label>Length of a run <select><option>1</option><option>2</option><option selected>3</option><option>4</option></select></label>')); b.style.cssText = 'left:3%;right:3%;top:86%;font:17px system-ui,sans-serif;flex-wrap:wrap'; const [a, c] = b.querySelectorAll('select'); [a, c].forEach(s => { s.style.cssText = 'font:16px system-ui,sans-serif;min-height:38px'; s.onchange = () => { k = +a.value; n = +c.value; paint(); }; });
    const runs = (t, n) => { const w = t.split(' '); return range(w.length - n + 1).map(i => w.slice(i, i + n).join(' ')); };
    function paint() {
      g.textContent = ''; const A = [...new Set(runs(TEST, n))], B = new Set(runs(L[k], n)), hit = A.filter(r => B.has(r)); T(g, 60, 50, 'the test', 28, C.mute, LEFT); row(g, 95, TEST, 32); T(g, 60, 175, 'the training data', 28, C.mute, LEFT); row(g, 220, L[k], 32);
      A.forEach((r, i) => chip(g, 175 + (i % 3) * 225, 315 + Math.floor(i / 3) * 62, r, { size: 24, w: 215, fill: B.has(r) ? C.green : '#fff', ink: B.has(r) ? '#fff' : C.ink, stroke: '#cbbf9f' })); T(g, 830, 355, Math.round(100 * hit.length / A.length) + '%', 74, C.green, BOLD);
      say(p, k === 3 && n > 2 ? 'The same event in other words. The check does not see it.' : hit.length + ' of the ' + A.length + ' different runs of the test are in the training data.');
    }
    paint(); return { play: stay(p) };
  });
})();
