// Pictures for "What are you entitled to conclude?", and the small kit that the other evaluation pictures use, PLAY.film.eval.
// The examples and numbers are from chapter 8, "The question" and section 1.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, machine, wait, tween, picture } = PLAY.film, { el } = PLAY, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range } = PLAY.film.post, { MINT, PINK, SKY, SAND, TRACK, GREY } = PLAY.film.run;
  const cap = (g, x, y, t, c, s, a) => show(T(G(g), x, y, t, s || 34, c || C.ink, a || BOLD));
  const person = (par, x, y, s = 1, c = C.orange) => { const g = G(par, x, y, s); S('circle', { cy: -44, r: 27, fill: c }, g); S('path', { d: 'M-44 48 Q-44 -12 0 -12 Q44 -12 44 48 Z', fill: c }, g); return g; };
  // n questions as squares, in rows of cols. paint(i) gives the colour.
  const grid = (par, x, y, n, cols, size, paint) => range(n).map(i => S('rect', { x: x + (i % cols) * size, y: y + Math.floor(i / cols) * size, width: size * .84, height: size * .84, rx: size * .16, fill: paint(i) }, par));
  // A range on a line: the score in the middle, and how far it could be off to each side.
  function span(par, y, lo, mid, hi, X, c, w = 9) { const g = G(par); line(g, `M${X(lo)} ${y} H${X(hi)} M${X(lo)} ${y - 17} v34 M${X(hi)} ${y - 17} v34`, c, w); S('circle', { cx: X(mid), cy: y, r: 15, fill: c }, g); return g; }
  function scale(par, y, from, to, step, X, unit = '') { const g = G(par); line(g, `M${X(from)} ${y} H${X(to)}`, C.mute, 4); for (let v = from; v <= to + 1e-9; v += step) { line(g, `M${X(v)} ${y - 8} v16`, C.mute, 4); T(g, X(v), y + 42, +v.toFixed(2) + unit, 26, C.mute, BOLD); } return g; }
  // The model that grades: a dark box with a pair of scales.
  function judge(par, x, y, s = 1, label = 'judge') { const g = G(par, x, y, s); box(g, -85, -75, 170, 150, C.purple, { rx: 22 }); line(g, 'M0 -48 V10 M-46 -34 H46 M-46 -34 l-17 32 h34 z M46 -34 l-17 32 h34 z M-20 12 H20', '#fff', 5).setAttribute('fill', 'none'); T(g, 0, 54, label, 30, '#fff', BOLD); return g; }
  const mark = (par, x, y, ok, s = 1) => line(G(par, x, y, s), ok ? 'M-16 2 L-4 14 L17 -14' : 'M-13 -13 L13 13 M13 -13 L-13 13', ok ? C.green : RED, 8);
  const sheet = (par, x, y, w, h, n, c = '#fff') => { const g = G(par, x, y); box(g, 0, 0, w, h, c, { stroke: '#cbbf9f', 'stroke-width': 3 }); range(n || 0).forEach(i => box(g, w * .14, h * (.2 + i * .7 / n), w * (i % 3 === 2 ? .45 : .72), Math.max(5, h * .05), '#cfc4a6', { rx: 3 })); return g; };
  const curve = async (par, d, c, ms) => { const l = S('path', { d, stroke: c, 'stroke-width': 8, fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, par), n = l.getTotalLength(); l.setAttribute('stroke-dasharray', n); await tween(ms, k => l.setAttribute('stroke-dashoffset', n * (1 - k))); return l; };
  // Sliders under a picture. list: [label, min, max, step, value]; change(values) is called now and after each move.
  function sliders(p, list, change, style) {
    const b = p.frame.appendChild(el('div', 'play', list.map(([t, a, z, s, v]) => `<label><span>${t}</span> <b></b><br><input type="range" aria-label="${t}" min="${a}" max="${z}" step="${s}" value="${v}"></label>`).join(''))); b.style.cssText = 'left:3%;right:3%;top:' + (style || '82%') + ';font:16px system-ui,sans-serif;justify-content:space-around;gap:14px';
    const I = [...b.querySelectorAll('input')], B = [...b.querySelectorAll('b')], go = () => { const says = change(I.map(i => +i.value)) || []; B.forEach((e, i) => { e.textContent = says[i] == null ? I[i].value : says[i]; }); }; I.forEach(i => { i.style.cssText = 'width:100%;min-width:90px;max-width:250px;min-height:30px'; i.oninput = go; }); go(); return I;
  }
  const say = (p, t) => { p.caption.innerHTML = '<p>' + t + '</p>'; };
  PLAY.film.eval = { cap, person, grid, span, scale, judge, mark, sheet, curve, sliders, say };

  picture('ev-moved', (p, svg) => {
    let g = G(svg); const X = v => 90 + (v - 60) * 31;
    return {
      async up() { scale(g, 400, 60, 85, 5, X); S('circle', { cx: X(71), cy: 400, r: 20, fill: C.blue }, g); cap(g, X(71), 340, '71', C.blue, 60); await wait(1900); const d = S('circle', { cx: X(71), cy: 400, r: 20, fill: C.green }, g); await tween(700, k => d.setAttribute('cx', X(71 + 3 * k))); cap(g, X(74) + 20, 340, '74', C.green, 60); cap(g, 480, 110, 'better?', C.ink, 48); },
      async doubt() { await clear(svg); g = G(svg); cap(g, 480, 60, 'other questions, other scores', C.mute, 34); scale(g, 440, 60, 85, 5, X); for (const [i, v] of [74, 71, 72, 77, 70, 73, 75, 71, 74, 69, 73, 72, 75, 73].entries()) { const n = [74, 71, 72, 77, 70, 73, 75, 71, 74, 69, 73, 72, 75, 73].slice(0, i).filter(w => w === v).length, c = S('circle', { cx: X(v), cy: 110, r: 14, fill: C.blue, 'fill-opacity': .8 }, g); tween(420, k => c.setAttribute('cy', 110 + (300 - n * 32) * k)).catch(() => {}); await wait(260); } },
      async ask() { await clear(svg); g = G(svg); cap(g, 260, 265, '71', C.blue, 110); arrow(g, 370, 225, 570, 225, C.dark, 9); cap(g, 690, 265, '74', C.green, 110); await wait(700); cap(g, 480, 420, '?', C.orange, 110); },
    };
  });

  picture('ev-parts', (p, svg) => {
    const g = G(svg);
    return {
      async tasks() { cap(g, 160, 80, 'tasks', C.blue, 40); for (const i of range(5)) { show(sheet(g, 75 + i * 14, 120 + i * 52, 120, 90, 3), 200); await wait(180); } },
      async grader() { arrow(g, 285, 270, 365, 270, C.dark, 7); cap(g, 480, 80, 'grader', C.purple, 40); await show(judge(g, 480, 270, 1.15, 'grader')); },
      async sum() { arrow(g, 595, 270, 665, 270, C.dark, 7); cap(g, 800, 80, 'aggregation', C.green, 40); const q = grid(g, 712, 140, 20, 5, 36, i => i % 4 === 3 ? PINK : C.green); q.forEach(hide); for (const r of q) { r.op = 0; await fade(r, 1, 45); } await wait(500); cap(g, 800, 385, 'one', C.green, 54); cap(g, 800, 440, 'number', C.green, 54); },
    };
  });

  picture('ev-graders', (p, svg) => {
    const g = G(svg), R = [['exact match', 'only closed answers', C.blue], ['a program', 'the tests can be incomplete', C.green], ['shared words', 'wording, not correctness', '#8a7a4d'], ['people', 'slow, expensive', C.orange], ['a model', 'has biases', C.purple]];
    return { async row(n) { const [a, b, c] = R[+n], y = 60 + n * 98, h = chip(g, 230, y + 14, a, { size: 34, w: 330, fill: c, ink: '#fff' }); await pop(hide(h), 300); await wait(900); cap(g, 440, y + 26, b, C.ink, 33, LEFT); if (+n === 3) { await wait(300); show(S('rect', { x: 56, y: y - 26, width: 348, height: 80, rx: 16, fill: 'none', stroke: C.gold, 'stroke-width': 7 }, g)); } } };
  });

  picture('ev-overlap', (p, svg) => {
    const g = G(svg), put3 = (y, t, c, hit) => { let x = 60; return t.split(' ').map((w, i) => { const h = chip(g, 0, y, w, { size: 34, fill: hit && hit.includes(i) ? c : '#fff', ink: hit && hit.includes(i) ? '#fff' : C.ink, stroke: '#cbbf9f' }); put(h, x + h.w / 2, y); x += h.w + 10; return h; }); };
    let A, B;
    return {
      async reference() { cap(g, 60, 60, 'the reference', C.mute, 30, LEFT); put3(115, 'The meeting is on Tuesday', C.blue).forEach(h => show(h)); },
      async two() { cap(g, 60, 220, 'the first', C.mute, 30, LEFT); A = put3(270, 'The meeting is on Wednesday'); A.forEach(h => show(h)); await wait(500); cap(g, 60, 375, 'the second', C.mute, 30, LEFT); B = put3(425, 'It takes place Tuesday'); B.forEach(h => show(h)); },
      async count() { for (const i of range(4)) { A[i].rect.setAttribute('fill', C.gold); await wait(260); } cap(g, 868, 285, '4 of 5', C.ink, 44); mark(g, 775, 270, false, 1.2); await wait(1300); B[3].rect.setAttribute('fill', C.gold); cap(g, 868, 440, '1', C.ink, 44); mark(g, 775, 425, true, 1.2); },
      async rank() { await clear(svg); const h = G(svg); for (const [i, [t, w, c, s]] of [['wrong', 640, RED, '4 shared words'], ['right', 160, C.green, '1 shared word']].entries()) { const y = 100 + i * 190; cap(h, 60, y + 66, t, c, 40, LEFT); await wide(box(h, 230, y, 1, 100, c), w, 800); cap(h, 230, y + 145, s, C.mute, 30, LEFT); } },
    };
  });

  picture('ev-target', (p, svg) => {
    let g = G(svg), P = [];
    return {
      async fair() { for (const i of range(12)) { P.push(person(g, 90 + (i % 6) * 100, 150 + Math.floor(i / 6) * 150, .85, i % 4 === 3 ? C.mute : C.green)); show(P[i], 150); await wait(90); } cap(g, 370, 420, 'solved, nobody had to be called', C.green, 32); await wait(500); cap(g, 810, 190, 'the score', C.green, 44); },
      async tune() { await clear(svg); g = G(svg); show(person(g, 150, 250, 1.5)); show(chip(g, 780, 240, 'a person', { size: 38, w: 250, fill: C.blue, ink: '#fff' })); arrow(g, 250, 240, 630, 240, C.dark, 7); await wait(1700); for (const i of range(4)) { show(box(g, 330 + i * 78, 90, 44, 300, C.dark, { rx: 6 })); await wait(260); } cap(g, 480, 465, 'hard to reach', RED, 40); },
      async worse() { await clear(svg); g = G(svg); for (const [i, [t, d, c]] of [['the number', 'M100 330 L380 120', C.green], ['the users', 'M580 120 L860 330', RED]].entries()) { cap(g, 240 + i * 480, 440, t, c, 40); await curve(g, d, c, 700); } },
    };
  });

  picture('ev-perplexity', (p, svg) => {
    let g = G(svg);
    return {
      async cheap() { show(judge(g, 170, 220, 1.1, 'perplexity')); await wait(400); arrow(g, 290, 220, 380, 220, C.dark, 7); for (const [i, h] of [250, 180, 130].entries()) { const y = 340 - h; show(box(g, 440 + i * 160, y, 110, h, [GREY, SKY, C.blue][i])); cap(g, 495 + i * 160, 390, 'run ' + 'ABC'[i], C.ink, 30); await wait(350); } cap(g, 660, 450, 'lower is better', C.mute, 30); },
      async pages() { await clear(svg); g = G(svg); show(sheet(g, 100, 80, 280, 300, 9)); cap(g, 240, 440, 'predicts text', C.green, 38); await wait(1700); show(sheet(g, 580, 80, 280, 300, 0)); cap(g, 720, 260, '?', C.orange, 130); cap(g, 720, 440, 'does a task', C.orange, 38); },
      async chat() { await clear(svg); g = G(svg); cap(g, 620, 70, 'web pages', C.mute, 32); cap(g, 830, 70, 'assistant', C.mute, 32); for (const [i, [t, a, b]] of [['base model', 1, 0], ['chat model', 0, 1]].entries()) { const y = 180 + i * 170; show(chip(g, 250, y, t, { size: 38, w: 320, fill: i ? C.green : C.blue, ink: '#fff' })); await wait(300); show(mark(g, 620, y, a, 2.2)); show(mark(g, 830, y, b, 2.2)); await wait(500); } },
      async recap() { await clear(svg); g = G(svg); show(chip(g, 480, 160, 'easy to measure, and not the thing', { size: 36, w: 760, fill: SAND })); await wait(900); show(chip(g, 480, 320, 'the thing, until it was optimised', { size: 36, w: 760, fill: PINK })); },
      async next() { await clear(svg); g = G(svg); grid(g, 90, 130, 48, 8, 40, i => i * 7 % 5 === 0 ? PINK : C.green); arrow(g, 450, 245, 600, 245, C.dark, 8); cap(g, 750, 280, '?', C.orange, 130); },
    };
  });

  // ---- the viewer picks the grader, and sees what it says of three answers ----
  picture('ev-grade-yourself', (p, svg) => {
    const REF = 'The meeting is on Tuesday', A = [['The meeting is on Wednesday', 0, 0, 4], ['It takes place Tuesday', 1, 0, 1], ['The meeting is on Tuesday', 1, 1, 5]], N = ['Exact match', 'Shared words', 'A person'], g = G(svg);
    const WHY = ['An exact match accepts only the third answer. The second is right too, in other words.', 'The wrong answer gets four of five, and a right one gets one of five.', 'A person sees that the second and the third are right. That is the standard, and it is slow and expensive.'];
    const B = buttons(p, N, i => paint(i));
    function paint(k) { g.textContent = ''; B.on(k); T(g, 60, 55, 'Reference: ' + REF, 32, C.mute, LEFT); A.forEach(([t, right, ex, n], i) => { const y = 95 + i * 118; box(g, 60, y, 600, 92, '#fff', { stroke: '#cbbf9f', 'stroke-width': 3 }); T(g, 85, y + 57, t, 34, C.ink, LEFT); if (k === 1) T(g, 790, y + 60, n + ' of 5', 42, C.ink, BOLD); else if (k >= 0) mark(g, 790, y + 46, k ? right : ex, 1.9); }); say(p, k < 0 ? 'Choose a grader. What does it say of these three answers?' : WHY[k]); }
    paint(-1); return { play: stay(p) };
  });
})();
