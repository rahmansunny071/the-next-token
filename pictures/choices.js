// Pictures for "Which choice moves which number". Every row is from chapter 6, section 7.
(function () {
  const { C, S, G, T, fade, hide, pop, chip, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const RED = '#b3372a', PALE = '#e9dcc0';
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par);
  const COST = ['parameters', 'training state', 'activations', 'compute per token'], HUE = [C.green, C.purple, C.gold, C.blue], INK = ['#fff', '#fff', C.ink, '#fff'], AT = [[250, 210], [710, 210], [250, 390], [710, 390]];
  // the four costs as boxes under the choice; say(i, text, moves) writes the answer into a box
  const board = (par, title) => {
    const g = G(par); T(g, 480, 70, title, 34, C.ink, BOLD);
    const B = COST.map((t, i) => { const b = G(g, ...AT[i]), r = box(b, -215, -78, 430, 156, '#fffaf0', { stroke: HUE[i], 'stroke-width': 5 }), n = T(b, 0, -32, t, 28, i === 2 ? C.ink : HUE[i], BOLD), a = T(b, 0, 30, '', 29, C.mute, BOLD); return { b, r, n, a }; });
    g.say = async (i, t, moves) => { const { b, r, n, a } = B[i]; r.setAttribute('fill', moves ? HUE[i] : PALE); r.setAttribute('stroke', moves ? HUE[i] : PALE); n.setAttribute('fill', moves ? INK[i] : C.mute); a.setAttribute('fill', moves ? INK[i] : C.mute); a.textContent = t; if (moves) await pulse(b, 1.06, 350); else await wait(250); };
    g.mark = i => B[i]; return g;
  };
  const tell = async (b, row, gap) => { for (const [i, [t, m]] of row.entries()) { await b.say(i, t, m); await wait(gap || 250); } };

  picture('board-mask', (p, svg) => {
    let b;
    return {
      async costs() { b = board(svg, 'one choice, four costs'); COST.forEach((_, i) => hide(b.mark(i).b)); await wait(1500); for (const i of range(4)) { await pop(b.mark(i).b, 280).catch(() => {}); await wait(650); } },
      async guess() { await clear(svg); b = board(svg, 'the causal mask taken away'); await show(b); },
      async answer() { await b.say(3, 'attention term doubles', true); await wait(500); for (const i of [0, 1, 2]) await b.say(i, 'no change', false); },
    };
  });

  picture('board-extras', (p, svg) => {
    let b;
    return {
      async guess() { b = board(svg, 'the biases dropped'); await show(b); },
      async biases() { await b.say(0, 'about 0.1% fewer', false); await wait(300); for (const [i, t] of [[1, 'negligible'], [2, 'no change'], [3, 'negligible']]) await b.say(i, t, false); },
      async position() { await clear(svg); b = board(svg, 'no table of positions'); await show(b, 250); await wait(700); await b.say(0, 'under 1 million fewer', false); await wait(500); for (const [i, t] of [[1, 'negligible'], [2, 'no change'], [3, 'negligible']]) await b.say(i, t, false); },
    };
  });

  picture('board-vocabulary', (p, svg) => {
    let b;
    return {
      async larger() { b = board(svg, 'a larger vocabulary'); await show(b, 250); await wait(1100); await tell(b, [['more rows in one table', true], ['follows the parameters', true], ['the logits grow', true], ['the output layer grows', true]], 500); },
      async guess() { await clear(svg); b = board(svg, 'the table reused as the output layer'); await show(b); },
      async reuse() { await tell(b, [['23 to 389 million saved', true], ['follows the parameters', true], ['no change', false], ['no change', false]], 450); },
    };
  });

  picture('board-newer', (p, svg) => {
    let b;
    return {
      async share() { b = board(svg, 'keys and values shared'); await show(b, 250); await tell(b, [['those two: a quarter', true], ['follows the parameters', true], ['smaller keys and values', true], ['slightly less', true]], 350); },
      async gated() { await clear(svg); b = board(svg, 'a third feed-forward matrix'); await show(b, 250); await wait(1500); await tell(b, [['12 squares, not 8', true], ['follows the parameters', true], ['three wide tensors', true], ['follows the parameters', true]], 700); },
    };
  });

  picture('board-longer', (p, svg) => {
    let b;
    return {
      async guess() { b = board(svg, 'a longer sequence'); await show(b); },
      async answer() { await b.say(0, 'no change', false); await b.say(1, 'no change', false); await wait(1000); await b.say(2, 'grow with the length', true); await wait(1500); await b.say(3, 'the attention term grows', true); },
    };
  });

  picture('what-decides', (p, svg) => {
    const g = G(svg);
    return {
      async argue() { T(g, 480, 70, 'the parameters', 36, C.green, BOLD); for (const [i, [t, v]] of [['no causal mask', 'no change'], ['no biases', 'about 0.1% fewer'], ['no table of positions', 'under 1 million fewer']].entries()) { const h = G(g, 480, 160 + i * 125); box(h, -390, -48, 780, 96, PALE); T(h, -190, 12, t, 31, C.ink, BOLD); T(h, 200, 12, v, 31, C.mute, BOLD); await show(h); await wait(450); } },
      async decide() { await clear(svg); for (const [i, [t, c, k]] of [['activations', C.gold, C.ink], ['logits', C.orange, '#fff']].entries()) await pop(hide(chip(svg, 260 + i * 440, 130, t, { size: 46, w: 370, fill: c, ink: k })), 300); await wait(1500); for (const [i, t] of ['sequence length', 'batch', 'vocabulary'].entries()) { const x = 180 + i * 300; await pop(hide(chip(svg, x, 400, t, { size: 32, w: 270, fill: C.dark, ink: '#fff' })), 280); const to = i === 2 ? [700] : [260, 700]; to.forEach(u => show(line(svg, `M${x} 362 L${u + (x - u) * .12} 180`, C.mute, 5))); await wait(500); } },
      async outside() { await clear(svg); box(svg, 60, 120, 400, 300, C.green); T(svg, 260, 180, 'parameter count', 34, '#fff', BOLD); ['width', 'blocks', 'vocabulary'].forEach((t, i) => T(svg, 260, 250 + i * 55, t, 32, '#fff', BOLD)); await wait(400); for (const [i, t] of ['sequence length', 'batch'].entries()) await pop(hide(chip(svg, 710, 200 + i * 130, t, { size: 36, w: 340, fill: C.orange, ink: '#fff' })), 300); T(svg, 710, 440, 'not in it', 36, C.orange, BOLD); },
      async recap() { await clear(svg); T(svg, 480, 80, 'the table reused as the output layer', 34, C.ink, BOLD); for (const [i, [t, v, c]] of [['parameters', 'saved', C.green], ['compute', 'not saved', RED]].entries()) { const h = G(svg, 260 + i * 440, 290); box(h, -190, -110, 380, 220, c); T(h, 0, -30, t, 36, '#fff', BOLD); T(h, 0, 50, v, 50, '#fff', BOLD); await pop(hide(h), 300); await wait(700); } },
      async open() { await clear(svg); const h = G(svg); box(h, 360, 170, 240, 200, C.dark); T(h, 480, 282, 'model', 38, '#fff', BOLD); show(h); line(svg, 'M290 270 H345 m-14 -14 l14 14 l-14 14', C.mute, 6); line(svg, 'M615 270 H670 m-14 -14 l14 14 l-14 14', C.mute, 6); chip(svg, 170, 270, 'prompt', { size: 34, w: 210, fill: C.blue, ink: '#fff' }); await pop(hide(chip(svg, 790, 270, 'answer', { size: 34, w: 210, fill: C.green, ink: '#fff' })), 300); await wait(700); T(svg, 480, 460, 'kept in memory: ?', 40, C.orange, BOLD); },
    };
  });

  // ---- the viewer marks the costs that a choice moves ----
  const F = 'follows the parameters', N = 'no change', Z = 'negligible', ROWS = [
    ['Remove the causal mask', [N, 0], [N, 0], [N, 0], ['attention term doubles', 1]],
    ['Add a second stack with cross-attention', ['16 squares, not 12', 1], [F, 1], ['split over two lengths', 1], ['depends on the side', 1]],
    ['Reuse the table as the output layer', ['23 to 389 million saved', 1], [F, 1], [N, 0], [N, 0]],
    ['Take a larger vocabulary', ['more rows in one table', 1], [F, 1], ['the logits grow', 1], ['the output layer grows', 1]],
    ['Drop biases and norm shifts', ['about 0.1% fewer', 0], [Z, 0], [N, 0], [Z, 0]],
    ['Drop the table of positions', ['under 1 million fewer', 0], [Z, 0], [N, 0], [Z, 0]],
    ['Share keys and values', ['those two: a quarter', 1], [F, 1], ['smaller keys and values', 1], ['slightly less', 1]],
    ['Add a third feed-forward matrix', ['12 squares, not 8', 1], [F, 1], ['three wide tensors', 1], [F, 1]],
    ['Take a longer sequence', [N, 0], [N, 0], ['grow with the length', 1], ['the attention term grows', 1]]];
  picture('choices-yourself', (p, svg) => {
    const bx = p.frame.appendChild(el('div', 'play', `<select aria-label="Choice">${ROWS.map((r, i) => `<option value="${i}">${r[0]}</option>`).join('')}</select>` + COST.map(t => `<button>${t[0].toUpperCase() + t.slice(1)}</button>`).join('') + '<button>Check</button>')), sel = bx.querySelector('select'), B = [...bx.querySelectorAll('button')]; let on, done;
    bx.style.cssText = 'left:2%;right:2%;top:88%;font:15px system-ui,sans-serif'; sel.style.cssText = 'font:15px system-ui,sans-serif;min-height:42px;max-width:200px;margin-right:6px'; B.forEach((b, i) => { b.style.cssText = 'font:600 14px system-ui,sans-serif;min-height:42px;margin-right:5px;padding:0 8px'; b.onclick = () => { b.blur(); if (i === 4) done = true; else if (!done) on[i] = !on[i]; paint(); }; }); sel.onchange = () => fresh();
    const fresh = () => { on = [0, 0, 0, 0].map(() => false); done = false; paint(); };
    function paint() {
      const row = ROWS[sel.value], right = range(4).filter(i => !!row[i + 1][1] === on[i]).length; svg.textContent = ''; const b = board(svg, done && right === 4 ? 'all four right' : row[0]); b.setAttribute('transform', 'translate(0 -22)');
      range(4).forEach(i => { const m = b.mark(i); if (done) { const [t, mv] = row[i + 1]; m.r.setAttribute('fill', mv ? HUE[i] : PALE); m.r.setAttribute('stroke', !!mv === on[i] ? (mv ? HUE[i] : PALE) : RED); m.r.setAttribute('stroke-width', !!mv === on[i] ? 5 : 10); [m.n, m.a].forEach(e => e.setAttribute('fill', mv ? INK[i] : C.mute)); m.a.textContent = t; } else { m.a.textContent = on[i] ? 'moves' : '?'; m.a.setAttribute('fill', on[i] ? C.orange : C.mute); } m.b.style.cursor = 'pointer'; m.b.onclick = () => { if (!done) { on[i] = !on[i]; paint(); } }; B[i].style.background = on[i] ? C.green : ''; B[i].style.color = on[i] ? '#fff' : ''; B[i].setAttribute('aria-pressed', on[i]); });
      p.caption.innerHTML = '<p>' + (done ? right + ' of 4 right. A red edge is an answer that was not right. Pick another choice to go on.' : 'Pick a choice. Mark each cost that it moves, and leave the ones it does not move or hardly moves. Then check.') + '</p>';
    }
    fresh(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
