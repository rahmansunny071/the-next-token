// Pictures for "Mixture of experts". The sizes are from chapter 2, section 16. The scores of the experts are drawn for the eye; their weights are computed.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { softmax, line, range } = PLAY.film.attention;
  const all = l => Promise.all(l), LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RIGHT = Object.assign({}, BOLD, { 'text-anchor': 'end' });
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const box = (par, x, y, w, h, t, c, size, ink) => { const g = G(par, x, y); g.r = S('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill: c }, g); g.t = T(g, 0, (size || 21) / 3, t, size || 21, ink || '#fff', BOLD); return g; };
  const plus = (par, x, y) => { const g = G(par, x, y); S('circle', { r: 17, fill: '#fff', stroke: C.ink, 'stroke-width': 3 }, g); S('path', { d: 'M-8 0 H8 M0 -8 V8', stroke: C.ink, 'stroke-width': 4 }, g); return g; };
  const ATT = 26214400, EXP = 52428800, ROUTER = 20480, CODE = [1.1, 0.2, 2.6, 0.7, -0.4, 1.9, 0.9, 0.1], RECIPE = [0.3, 2.4, 0.5, 1.6, 0.2, -0.3, 1.8, 0.8];
  const top2 = s => range(8).sort((a, b) => s[b] - s[a]).slice(0, 2), GREY = '#b9b3a2';

  // ---- one layer with 8 experts: the token below, the router above it, the experts, and the sum at the top ----
  const EX = i => 102 + i * 108;
  function layer(svg, y) {
    const P = { y: y || 215 }, g = P.g = G(svg); P.wires = G(g); P.e = range(8).map(i => { const e = box(g, EX(i), P.y, 94, 78, 'expert', C.green, 20); T(e, 0, 28, String(i + 1), 16, '#fff', BOLD); e.t.setAttribute('y', 2); return e; }); P.up = G(g); P.bars = G(g);
    P.score = async (s, ms) => { P.bars.textContent = ''; const b = s.map((v, i) => S('rect', { x: EX(i) - 20, width: 40, rx: 4, y: P.y + 130, height: 0, fill: C.gold }, P.bars)); P.b = b; await tween(ms || 500, k => b.forEach((r, i) => { const h = (14 + 18 * (s[i] + 0.5)) * k; r.setAttribute('y', P.y + 122 - h); r.setAttribute('height', h); })); };
    P.pick = on => { P.e.forEach((e, i) => { e.r.setAttribute('fill', on.includes(i) ? C.green : GREY); e.setAttribute('opacity', on.includes(i) ? 1 : 0.6); if (P.b) P.b[i].setAttribute('fill', on.includes(i) ? C.orange : C.gold); }); };
    P.join = (on, w) => { P.up.textContent = ''; const sum = plus(P.up, 480, P.y - 128); on.forEach((i, k) => { const p = line(P.up, 'M' + EX(i) + ' ' + (P.y - 42) + ' C' + EX(i) + ' ' + (P.y - 95) + ' 480 ' + (P.y - 75) + ' 480 ' + (P.y - 111), C.orange, 3 + 9 * w[k]); P.up.insertBefore(p, sum); T(P.up, EX(i) + (EX(i) < 480 ? -34 : 34), P.y - 58, w[k].toFixed(2), 22, C.orange, BOLD); }); };
    return P;
  }

  picture('dense', (p, svg) => {
    const N = 120, dots = range(N).map(i => S('circle', { cx: 325 + (i % 12) * 28, cy: 120 + Math.floor(i / 12) * 32, r: 9, fill: C.green, opacity: 0.25 }, svg)); S('rect', { x: 295, y: 90, width: 370, height: 350, rx: 18, fill: 'none', stroke: '#b9a97f', 'stroke-width': 4 }, svg); T(svg, 480, 60, 'GPT-2 small', 30, C.ink, BOLD);
    const run = async (word, w) => { const k = chip(svg, 480, 497, word, { size: 25, w: w || 120, fill: C.gold }); await pop(k, 200); await fly(k, 480, 440, 250); fade(k, 0, 200).catch(() => {}); for (let r = 9; r >= 0; r--) { dots.slice(r * 12, r * 12 + 12).forEach(d => d.setAttribute('opacity', 0.95)); await wait(60); } };
    return {
      async all() { await run('The'); T(svg, 810, 260, 'every parameter', 26, C.ink, BOLD); T(svg, 810, 296, 'for every token', 26, C.ink, BOLD); for (const w of ['cat', 'sat']) { await wait(500); dots.forEach(d => d.setAttribute('opacity', 0.25)); await run(w); } },
      async two() { await clear(svg); for (const [i, [x, name, w, c]] of [[250, 'a piece of code', ['for', 'i', 'in'], C.blue], [710, 'a recipe', ['add', 'the', 'salt'], C.orange]].entries()) { if (i) await wait(1000); S('rect', { x: x - 190, y: 120, width: 380, height: 190, rx: 16, fill: '#fff', stroke: '#cbbf9f', 'stroke-width': 3 }, svg); T(svg, x, 170, name, 28, C.ink, BOLD); w.forEach((q, k) => pop(chip(svg, x - 115 + k * 115, 240, q, { size: 27, w: 98, fill: k === 2 ? c : '#fff', ink: k === 2 ? '#fff' : C.ink, stroke: '#cbbf9f' }), 250).catch(() => {})); } await wait(600); T(svg, 480, 400, 'different computation', 29, C.ink, BOLD); },
    };
  });

  picture('experts', (p, svg) => {
    const one = box(svg, 480, 215, 240, 90, 'feed-forward', C.green, 28), P = layer(svg); hide(P.g); const tok = chip(svg, 480, 492, 'token', { size: 25, w: 120, fill: C.gold }); let R;
    return {
      async copies() { P.g.setAttribute('opacity', 1); P.e.forEach(e => { put(e, 480, 215); }); one.remove(); await all(P.e.map((e, i) => fly(e, EX(i), 215, 800))); },
      async router() { R = box(svg, 480, 415, 190, 50, 'router', C.purple, 26); await pop(R, 300); await fly(tok, 480, 480, 200); line(P.wires, 'M480 462 V440', C.mute, 5); range(8).forEach(i => line(P.wires, 'M480 390 C480 365 ' + EX(i) + ' 375 ' + EX(i) + ' 345', C.mute, 3)); },
      async scores() { await P.score(CODE); },
      async choose() { const on = top2(CODE); P.pick(on); await all(on.map(i => pulse(P.e[i], 400))); },
      async blend() { const on = top2(CODE), w = softmax(on.map(i => CODE[i])); P.join(on, w); await wait(200); },
    };
  });

  picture('routes', (p, svg) => {
    const P = layer(svg, 240); T(svg, 480, 50, '8 experts in one layer', 27, C.mute, BOLD);
    const send = async (x, word, s, c, dy) => { const k = chip(svg, x, 470, word, { size: 25, w: 120, fill: c, ink: '#fff' }); await pop(k, 200); top2(s).forEach(i => { line(P.wires, 'M' + x + ' 445 C' + x + ' ' + (360 + dy) + ' ' + EX(i) + ' ' + (380 + dy) + ' ' + EX(i) + ' 282', c, 6); P.e[i].r.setAttribute('fill', c); }); await wait(100); };
    return {
      async route() { P.e.forEach(e => e.r.setAttribute('fill', GREY)); await send(300, 'in', CODE, C.blue, 0); await wait(500); await send(660, 'salt', RECIPE, C.orange, 0); },
      async compete() { await clear(svg); T(svg, 240, 70, 'a detector', 28, C.ink, BOLD); line(svg, 'M110 300 H370', C.ink, 3); S('rect', { x: 205, y: 190, width: 70, height: 110, rx: 5, fill: C.green }, svg); T(svg, 240, 340, 'its own score', 23, C.mute, BOLD); T(svg, 240, 374, 'against zero', 23, C.mute, BOLD); await wait(1500); T(svg, 690, 70, 'the experts', 28, C.ink, BOLD); line(svg, 'M470 300 H910', C.ink, 3); const on = top2(CODE); const b = CODE.map((v, i) => { const h = 30 + 55 * (v + 0.5); return S('rect', { x: 480 + i * 54, y: 300 - h, width: 42, height: h, rx: 4, fill: C.gold }, svg); }); await wait(700); b.forEach((r, i) => { if (on.includes(i)) r.setAttribute('fill', C.orange); }); T(svg, 690, 340, 'the highest 2 win', 23, C.mute, BOLD); },
      async idle() { await clear(svg); const Q = layer(svg, 250); Q.pick(top2(CODE)); T(svg, 480, 390, 'the unchosen experts are not computed at all', 27, C.ink, BOLD); await all(top2(CODE).map(i => pulse(Q.e[i], 600))); },
    };
  });

  // ---- a layer as a bar: attention once, then 8 experts, drawn to size ----
  const W = 860, TOT = ATT + ROUTER + 8 * EXP, wd = n => W * n / TOT;
  function sizes(svg, x, y, h) {
    const g = G(svg, x, y), a = G(g); S('rect', { width: wd(ATT) - 3, height: h, rx: 5, fill: C.orange }, a);
    const e = range(8).map(i => S('rect', { x: wd(ATT + ROUTER + i * EXP), width: wd(EXP) - 3, height: h, rx: 5, fill: C.green }, g)); return { g, a, e, on: l => e.forEach((r, i) => r.setAttribute('fill', l.includes(i) ? C.green : GREY)) };
  }
  picture('two-sizes', (p, svg) => {
    const Z = sizes(svg, 50, 200, 110); T(svg, 50, 180, 'attention', 23, C.orange, LEFT); T(svg, 510, 180, '8 experts', 23, C.green, BOLD); T(svg, 480, 500, 'a layer whose vectors have 2,560 numbers', 21, C.mute, BOLD); const cap = T(svg, 480, 90, '', 34, C.ink, BOLD), low = G(svg);
    return {
      async store() { for (const r of Z.e) { r.setAttribute('opacity', 0.4); } for (const r of Z.e) { r.setAttribute('opacity', 1); await wait(110); } T(low, 480, 370, 'total: 445,665,280', 32, C.ink, BOLD); },
      async active() { Z.on([2, 5]); const g = G(low); T(g, 480, 425, 'active: 131,092,480', 32, C.green, BOLD); await fade(hide(g), 1, 300); },
      async share() { cap.textContent = '29% of the layer'; await pulse(Z.a, 600); },
      async against() { await clear(svg); const u = 720 / 445665280, rows = [['dense', 78643200, '', C.blue], ['holds', 445665280, '5.7 times', C.green], ['costs per token', 131092480, '1.7 times', C.orange]]; for (const [i, [n, v, t, c]] of rows.entries()) { const y = 80 + i * 140; T(svg, 60, y, i ? n : 'a dense layer', 26, C.ink, LEFT); const r = S('rect', { x: 60, y: y + 16, width: 0, height: 56, rx: 6, fill: c }, svg); await tween(500, k => r.setAttribute('width', v * u * k)); T(svg, 76 + v * u, y + 54, t, 27, c, LEFT); await wait(i ? 1200 : 900); } },
    };
  });

  picture('decides', (p, svg) => {
    const card = (x, t, c, ls) => { const g = G(svg, x, 0); S('rect', { x: -200, y: 90, width: 400, height: 300, rx: 18, fill: '#fff' }, g); box(g, 0, 122, 400, 66, t, c, 30); g.l = ls.map((l, i) => hide(T(g, 0, 235 + i * 60, l, 25, C.ink, BOLD))); return g; }, a = card(250, 'total', C.blue, ['memory for the weights', 'size of the download', 'roughly, what it can know']), b = card(710, 'active', C.orange, ['compute for one token', 'roughly, what it costs']);
    return {
      async memory() { for (const l of a.l) { await fade(l, 1, 300); await wait(700); } },
      async compute() { for (const l of b.l) { await fade(l, 1, 300); await wait(500); } },
      async mixtral() { await clear(svg); T(svg, 480, 90, 'Mixtral 8x7B', 32, C.ink, BOLD); const u = 800 / 46.7, r = S('rect', { x: 80, y: 190, width: 0, height: 110, rx: 8, fill: C.blue }, svg); await tween(900, k => r.setAttribute('width', 46.7 * u * k)); T(svg, 880, 170, '46.7 billion in total', 26, C.blue, RIGHT); await wait(2200); const q = S('rect', { x: 80, y: 190, width: 0, height: 110, rx: 8, fill: C.orange }, svg); await tween(700, k => q.setAttribute('width', 12.9 * u * k)); T(svg, 80, 345, '12.9 billion active: 28%', 26, C.orange, LEFT); },
    };
  });

  picture('collapse', (p, svg) => {
    const n = range(8).map(i => 12.5), g = G(svg), b = n.map((v, i) => S('rect', { x: EX(i) - 32, width: 64, rx: 6, fill: C.green }, g)); line(g, 'M55 400 H905', C.ink, 3); T(g, 480, 70, 'how often each expert is chosen', 27, C.mute, BOLD); range(8).forEach(i => T(g, EX(i), 435, String(i + 1), 23, C.mute, BOLD));
    const to = async (v, ms) => { const a = n.slice(); await tween(ms, k => b.forEach((r, i) => { n[i] = a[i] + (v[i] - a[i]) * k; const h = n[i] * 6.3; r.setAttribute('y', 400 - h); r.setAttribute('height', h); })); }; to(n.slice(), 1).catch(() => {}); const EVEN = range(8).map(() => 12.5);
    return {
      async rich() { b[2].setAttribute('fill', C.orange); b[5].setAttribute('fill', C.orange); await to([12, 12, 15, 12, 12, 13, 12, 12], 800); await wait(500); await to([9, 9, 27, 9, 9, 19, 9, 9], 1200); await wait(400); await to([3, 2, 46, 2, 3, 38, 3, 3], 1300); },
      async even() { b.forEach(r => r.setAttribute('fill', C.green)); await wait(600); await to(EVEN, 1300); T(g, 480, 490, 'a loss term for even use', 27, C.green, BOLD); },
      async again() { await clear(svg); const P = layer(svg, 190); T(svg, 480, 60, 'all are held', 29, C.ink, BOLD); await wait(1500); P.pick([2, 5]); T(svg, 480, 300, 'a token pays for 2', 29, C.green, BOLD); await wait(2300); S('rect', { x: 45, y: 135, width: 870, height: 110, rx: 14, fill: 'none', stroke: C.blue, 'stroke-width': 5 }, svg); T(svg, 480, 370, 'memory holds all 8', 29, C.blue, BOLD); },
      async next() { await clear(svg); T(svg, 480, 100, 'the parameters', 28, C.ink, BOLD); range(60).forEach(i => box(svg, 156 + (i % 10) * 72, 170 + Math.floor(i / 10) * 52, 62, 42, '?', '#fff', 23, C.mute)); },
    };
  });

  // ---- the viewer picks the experts that run ----
  picture('router-yourself', (p, svg) => {
    const P = layer(svg, 165), Z = sizes(svg, 50, 372, 46), bx = p.frame.appendChild(el('div', 'play', '<button>a token in code</button><button>a token in a recipe</button>')), B = [...bx.querySelectorAll('button')], a = T(svg, 50, 455, '', 23, C.ink, LEFT), z = T(svg, 910, 455, '', 23, C.mute, RIGHT); let s = CODE, on = []; bx.style.cssText = 'left:4%;right:4%;top:88%'; T(svg, 50, 358, 'attention', 19, C.orange, LEFT); T(svg, 510, 358, 'experts', 19, C.green, BOLD);
    P.score(s, 1).catch(() => {});
    const draw = () => {
      B.forEach((b, i) => b.classList.toggle('primary', s === (i ? RECIPE : CODE))); const n = on.length, act = ATT + ROUTER + n * EXP, l = on.slice().sort((x, y) => x - y); P.pick(l); if (!n) P.e.forEach(e => e.setAttribute('opacity', 1)); P.up.textContent = ''; if (n) P.join(l, softmax(l.map(i => s[i]))); Z.on(l);
      a.textContent = 'active: ' + act.toLocaleString('en-US') + ', ' + Math.round(100 * act / TOT) + '%'; z.textContent = 'total: ' + TOT.toLocaleString('en-US'); const best = top2(s);
      p.caption.innerHTML = '<p>' + (n < 2 ? 'You are the router. The bars are the scores. Click the 2 experts that should run.' : n > 2 ? 'More experts run, so the token costs more. The total stays the same.' : best.every(i => on.includes(i)) ? 'These are the two highest scores. The router would pick the same two.' : 'The router would pick the two highest scores: experts ' + best.sort((x, y) => x - y).map(i => i + 1).join(' and ') + '.') + '</p>';
    };
    P.e.forEach((e, i) => { e.style.cursor = 'pointer'; e.setAttribute('tabindex', '0'); e.setAttribute('role', 'button'); e.setAttribute('aria-label', 'expert ' + (i + 1)); const f = () => { on = on.includes(i) ? on.filter(k => k !== i) : on.concat(i); draw(); }; e.addEventListener('click', f); e.addEventListener('keydown', v => { if (v.key === 'Enter') f(); }); });
    B.forEach((b, i) => { b.style.cssText = 'font:600 18px system-ui,sans-serif;min-height:44px'; b.onclick = () => { b.blur(); s = i ? RECIPE : CODE; on = []; P.score(s, 300).catch(() => {}); draw(); }; });
    draw(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
