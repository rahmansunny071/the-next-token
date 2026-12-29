// Pictures for "Why the bottlenecks differ". The times come from PLAY.kitchen, chapter 7's formulas.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, machine, tween, loop, wait, picture } = PLAY.film;
  const all = l => Promise.all(l), K = PLAY.kitchen;

  // ---- prefill takes the whole prompt in one pass; then one decode step for each further token ----
  picture('phases', (p, svg) => {
    const lane = G(svg), m = machine(svg, 470, 250, 1.2), front = G(svg), tile = (x, y, f) => chip(front, x, y, '', { fill: f, w: 40 }); let n = 0, last;
    const out = async ms => { const c = tile(560, 250, C.gold); put(c, null, null, 0.2); await fly(c, 680 + n * 54, 250, ms, { s: 1, arc: 25 }); n++; last = c; return c; };
    const name = T(svg, 470, 420, '', 30, C.ink, { 'font-weight': 700 }); let first;
    return {
      async prefill() { const t = [0, 1, 2, 3, 4, 5].map(i => tile(70 + (i % 3) * 52, 205 + Math.floor(i / 3) * 60, C.blue)); T(lane, 122, 330, 'the prompt', 20, C.mute); await all(t.map(c => pop(c, 300))); name.textContent = 'prefill: the whole prompt in one pass'; await wait(500); await all(t.map(c => fly(c, 400, 250, 900, { s: 0.2 }))); t.forEach(c => c.remove()); m.work(1); await wait(700); first = await out(600); m.work(0); },
      async decode() { for (let i = 0; i < 4; i++) { name.textContent = 'decode: one step, one token'; const c = tile(last.pos.x, 250, C.gold); await fly(c, 380, 250, 520, { arc: 130, s: 0.5 }); c.remove(); m.work(1); await wait(160); await out(300); m.work(0); } },
      async answer() { first.rect.setAttribute('stroke', C.orange); first.rect.setAttribute('stroke-width', 5); T(front, 680, 200, 'from prefill', 20, C.orange, { 'font-weight': 700 }); await pop(first, 500); },
    };
  });

  // ---- a chip: arithmetic units on one side, memory on the other, numbers travelling between them ----
  picture('chip', (p, svg) => {
    S('rect', { x: 90, y: 70, width: 780, height: 390, rx: 26, fill: C.dark }, svg);
    for (let i = 0; i < 12; i++) for (const y of [48, 460]) S('rect', { x: 130 + i * 62, y, width: 18, height: 22, fill: '#b9ae93' }, svg);
    const units = [], wires = G(svg); let on = 0, flow = 0;
    for (let i = 0; i < 25; i++) units.push(S('rect', { x: 590 + (i % 5) * 48, y: 150 + Math.floor(i / 5) * 48, width: 38, height: 38, rx: 7, fill: '#46536f' }, svg));
    for (let i = 0; i < 6; i++) S('rect', { x: 140, y: 150 + i * 40, width: 190, height: 32, rx: 6, fill: C.blue }, svg);
    const a = hide(T(svg, 705, 430, 'arithmetic', 26, '#fff', { 'font-weight': 700 })), b = hide(T(svg, 235, 430, 'memory', 26, '#fff', { 'font-weight': 700 })), r1 = hide(T(svg, 705, 128, 'its own maximum rate', 18, C.gold)), r2 = hide(T(svg, 235, 128, 'its own maximum rate', 18, C.gold));
    loop(svg, t => units.forEach((u, i) => u.setAttribute('fill', on && Math.sin(t / 160 + i * 1.9) > 0.1 ? C.orange : '#46536f')));
    const nums = Array.from({ length: 12 }, (_, i) => hide(T(wires, 0, 0, ['0.12', '-0.7', '1.4', '0.03', '-0.2'][i % 5], 19, C.gold)));
    loop(wires, t => nums.forEach((n, i) => { const k = (t / 1700 + i / 12 + (i > 5 ? 0.04 : 0)) % 1; n.setAttribute('x', 350 + 215 * k); n.setAttribute('y', 175 + (i * 5 % 6) * 40); n.setAttribute('opacity', flow * Math.sin(k * Math.PI)); }));
    return { arithmetic: async () => { on = 1; await fade(a, 1); }, memory: async () => { flow = 1; await fade(b, 1); }, rates: () => all([fade(r1, 1), fade(r2, 1)]) };
  });

  // ---- the kitchen: the porter walks trays in from the store room, the cook chops them ----
  function person(par, x, y, coat, hat) {
    const g = G(par, x, y), legs = [S('path', { stroke: C.ink, 'stroke-width': 11, 'stroke-linecap': 'round' }, g), S('path', { stroke: C.ink, 'stroke-width': 11, 'stroke-linecap': 'round' }, g)];
    S('rect', { x: -27, y: -48, width: 54, height: 88, rx: 22, fill: coat }, g); S('circle', { cx: 0, cy: -76, r: 25, fill: '#e2a878' }, g);
    const eyes = [-8, 10].map(cx => S('circle', { cx, cy: -78, r: 3, fill: C.ink }, g)); S('path', { d: 'M-8 -66 q8 7 16 0', stroke: C.ink, 'stroke-width': 2.5, fill: 'none' }, g);
    if (hat) S('path', { d: 'M-24 -94 v-16 q-16 -4 -10 -20 q8 -14 22 -8 q12 -14 24 0 q16 -6 22 8 q4 16 -10 20 v16 z', fill: '#fff', stroke: '#d8cfb8', 'stroke-width': 2 }, g);
    else S('path', { d: 'M-26 -86 q26 -34 52 0 z', fill: C.blue }, g);
    const arm = S('path', { stroke: coat, 'stroke-width': 13, 'stroke-linecap': 'round', fill: 'none' }, g);
    g.step = a => { legs[0].setAttribute('d', 'M-10 40 L' + (-10 + 15 * a) + ' 86'); legs[1].setAttribute('d', 'M10 40 L' + (10 - 15 * a) + ' 86'); };
    g.arm = (x, y) => arm.setAttribute('d', 'M' + (x < 0 ? -18 : 18) + ' -26 L' + x + ' ' + y); g.look = d => eyes.forEach((e, i) => e.setAttribute('cx', [-8, 10][i] + d)); g.step(0); g.arm(30, 0); return g;
  }
  picture('kitchen', (p, svg) => {
    S('rect', { x: 0, y: 330, width: 960, height: 210, fill: '#e8d3a6' }, svg); S('rect', { x: 24, y: 70, width: 190, height: 262, rx: 8, fill: '#8a5d3b' }, svg); T(svg, 119, 54, 'store room', 22, C.ink, { 'font-weight': 700 });
    for (let r = 0; r < 4; r++) { S('rect', { x: 36, y: 126 + r * 62, width: 166, height: 8, fill: '#5e3d25' }, svg); for (let c = 0; c < 4; c++) S('circle', { cx: 58 + c * 40, cy: 112 + r * 62, r: 14, fill: [C.orange, '#c9566b', C.gold, '#7fa650'][(r + c) % 4] }, svg); }
    const names = [hide(T(svg, 119, 356, '= memory', 19, C.blue, { 'font-weight': 700 })), hide(T(svg, 770, 392, '= arithmetic', 19, C.orange, { 'font-weight': 700 }))];
    const cook = person(svg, 790, 250, '#fff', true), porter = person(svg, 560, 264, '#5f86c4', false);
    S('rect', { x: 640, y: 278, width: 260, height: 20, rx: 6, fill: '#a3703f' }, svg); S('rect', { x: 655, y: 298, width: 230, height: 70, fill: '#8a5d3b' }, svg);
    const board = G(svg, 726, 270), knife = G(svg, 750, 240); S('path', { d: 'M0 0 h-34 q-6 14 8 14 h26 z', fill: '#c8d0dc', stroke: '#8d97a8' }, knife); S('rect', { x: 0, y: -1, width: 26, height: 9, rx: 4, fill: C.ink }, knife);
    const food = Array.from({ length: 24 }, (_, i) => S('circle', { cx: -62 + (i % 8) * 15 + (Math.floor(i / 8) % 2) * 7, cy: -2 - Math.floor(i / 8) * 13, r: 8, fill: [C.orange, '#c9566b', '#7fa650'][i % 3] }, board));
    const tray = G(porter, 0, 0); S('rect', { x: 22, y: -8, width: 52, height: 7, rx: 3, fill: C.ink }, tray); S('circle', { cx: 48, cy: -17, r: 10, fill: C.orange }, tray);
    const idle = T(svg, 868, 180, '', 24, C.mute, { 'font-weight': 700 }), idleP = T(svg, 560, 150, '', 24, C.mute, { 'font-weight': 700 });
    // two strips: when each of them was busy
    const L = 170, LW = 760, SPAN = 9000, strip = (y, name, fill) => { T(svg, 90, y + 25, name, 19, C.ink, { 'font-weight': 700 }); S('rect', { x: L, y, width: LW, height: 36, rx: 6, fill: '#f6ead0' }, svg); return Array.from({ length: 9 }, () => S('rect', { y, height: 36, width: 0, rx: 4, fill }, svg)); };
    const sc = strip(438, 'cook busy', C.orange), sp = strip(484, 'porter busy', C.blue), clocks = hide(G(svg));
    const tc = T(clocks, 480, 420, '', 22, C.ink, { 'font-weight': 600 }), sign = hide(chip(svg, 480, 46, '', { fill: C.dark, ink: '#fff', size: 21, w: 330 }));
    const mode = { Tp: 2600, Tc: 1500, R: 1 }; let t0 = null, idleText = false, P = 400, R = 1;
    const real = () => K.times('GPT-2 small', P, 3.0, R);
    // The picture keeps the true proportion between the two times. Only the length of a whole step is chosen for the eye.
    function truth() { const t = real(), q = t.tC / t.tM, step = q > 1 ? 4400 : 2800; mode.Tp = step / Math.max(1, q); mode.Tc = Math.max(70, step * Math.min(1, q)); mode.R = R; t0 = null; idleText = true; numbers(); }
    function numbers() { const t = real(); tc.textContent = 'arithmetic ' + K.ms(t.tC) + '  ·  reading the weights ' + K.ms(t.tM); }
    loop(cook, t => {
      if (t0 == null) t0 = t; const C0 = Math.max(mode.Tp, mode.Tc), e = t - t0, u = e % C0, w = Math.min(1, u / mode.Tp), walking = u < mode.Tp;
      const back = w < 0.5, k = back ? w * 2 : (w - 0.5) * 2; put(porter, back ? 580 - 320 * k : 260 + 320 * k, 264, null); tray.setAttribute('opacity', back ? 0 : 1);
      porter.step(walking ? Math.sin(u / 65) : 0); porter.arm(back && walking ? -26 : 34, 2); porter.look(back && walking ? -5 : 4); idleP.textContent = !walking && u - mode.Tp > 250 ? 'waiting' : '';
      const cutting = u < mode.Tc, chop = cutting ? Math.abs(Math.sin(u / 55)) : 0; put(knife, 752 - (cutting ? 20 * Math.sin(u / 400) : 0), 244 - 24 * chop); cook.arm(-34 + 4 * chop, -14 - 20 * chop); cook.look(cutting ? -5 : 4);
      idle.textContent = !cutting && u - mode.Tc > 350 ? (idleText ? 'idle' : 'waiting') : '';
      const n = mode.R > 1 ? 4 + Math.round(20 * Math.min(1, mode.R / 2000)) : 6, left = n * (1 - Math.min(1, u / mode.Tc)); food.forEach((f, i) => f.setAttribute('opacity', i < left ? 1 : 0));
      const cyc = Math.floor(e / C0); [[sc, mode.Tc], [sp, mode.Tp]].forEach(([list, busy]) => list.forEach((r, i) => { const s = (cyc - i) * C0; if (s < 0) return r.setAttribute('width', 0); const x0 = Math.max(0, SPAN - (e - s)), x1 = SPAN - Math.max(0, e - s - busy); r.setAttribute('x', L + LW * x0 / SPAN); r.setAttribute('width', Math.max(0, (x1 - x0) / SPAN * LW - 2)); }));
    });
    const dial = async (label, from, to, unit, set, ms) => { sign.lastChild.textContent = label + ' ' + from + unit; await fade(sign, 1, 250); await tween(ms, k => { const v = set(k); sign.lastChild.textContent = label + ' ' + v.toLocaleString('en-US') + unit; numbers(); }); truth(); };
    return {
      cook: () => all([fade(names[1], 1), pop(cook)]), porter: () => all([fade(names[0], 1), pop(porter)]),
      async twice() { sign.lastChild.textContent = 'twice the compute?'; await fade(sign, 1); await pop(sign); },
      async real() { await fade(sign, 0, 200); truth(); await fade(clocks, 1); },
      async compute(to) { const a = P; await dial('compute', a, +to, ' TFLOP/s', k => (P = Math.round((a + (to - a) * k) / 10) * 10), 1600); },
      async tokens(to) { const a = Math.log(R); P = 400; await dial('tokens in the pass:', R, +to, '', k => (R = Math.round(Math.exp(a + (Math.log(to) - a) * k))), 3000); },
    };
  });

  // ---- batching: many orders, one porter. The weights are carried once, and every order adds a box of its own ----
  // Numbers: chapter 7, section 5, GPT-2 small with 1,024 tokens of context per request on the reference accelerator.
  picture('batch', (p, svg) => {
    const WMB = 249, BOX = 37.75, hue = i => ['#d9682b', '#1f6f5c', '#7a4fa3', '#c9566b', '#2f8f9d', '#b98a12'][i % 6];
    S('rect', { x: 0, y: 330, width: 960, height: 210, fill: '#e8d3a6' }, svg); S('rect', { x: 24, y: 128, width: 150, height: 204, rx: 8, fill: '#8a5d3b' }, svg); T(svg, 99, 112, 'store room', 21, C.ink, { 'font-weight': 700 });
    S('rect', { x: 40, y: 150, width: 118, height: 62, rx: 6, fill: C.blue }, svg); T(svg, 99, 188, 'weights', 20, '#fff', { 'font-weight': 700 });
    const shelf = Array.from({ length: 32 }, (_, i) => hide(S('rect', { x: 42 + (i % 8) * 14.4, y: 232 + Math.floor(i / 8) * 23, width: 12, height: 17, rx: 2, fill: hue(i), stroke: '#fff', 'stroke-width': 0.8 }, svg)));
    S('path', { d: 'M236 22 H936', stroke: '#8a5d3b', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
    const beams = G(svg), wall = G(svg), tickets = [], cook = person(svg, 850, 262, '#fff', true), porter = person(svg, 560, 264, '#5f86c4', false);
    S('rect', { x: 720, y: 290, width: 220, height: 18, rx: 6, fill: '#a3703f' }, svg); S('rect', { x: 734, y: 308, width: 192, height: 62, fill: '#8a5d3b' }, svg);
    // The load is drawn to scale: a box of cache is 38 MB against 249 MB of weights.
    const load = G(porter, 48, -6); S('rect', { x: -30, y: 0, width: 60, height: 6, rx: 3, fill: C.ink }, load); S('rect', { x: -24, y: -36, width: 48, height: 36, rx: 3, fill: C.blue }, load);
    const boxes = Array.from({ length: 32 }, (_, i) => S('rect', { x: -21, width: 42, fill: hue(i), stroke: '#fff', 'stroke-width': 0.7, opacity: 0 }, load));
    const tag = hide(T(svg, 0, 0, 'memory bandwidth', 18, C.blue, { 'font-weight': 700 })), idle = T(svg, 850, 398, '', 22, C.mute, { 'font-weight': 700 });
    const info = hide(G(svg)), PX = 0.41, L = 200; T(info, 186, 455, 'read per step', 19, C.ink, { 'text-anchor': 'end', 'font-weight': 700 });
    S('rect', { x: L, y: 432, width: WMB * PX, height: 34, fill: C.blue }, info); const cb = S('rect', { x: L + WMB * PX, y: 432, height: 34, width: 0, fill: C.orange }, info), total = T(info, 0, 456, '', 20, C.ink, { 'text-anchor': 'start', 'font-weight': 700 });
    T(info, L + WMB * PX / 2, 455, 'weights', 17, '#fff', { 'font-weight': 700 }); const cl = T(info, 0, 455, '', 17, '#fff', { 'font-weight': 700 }), line = T(info, 480, 508, '', 21, C.ink, { 'font-weight': 600 });
    let R = 0, cached = false, big = 1, t0 = null, lastCycle = -1, ups = false;
    const mb = () => WMB + (cached ? R * BOX : 0), trip = () => 1300 * mb() / (WMB + BOX);   // time in proportion to the bytes read
    function hang(n) { while (tickets.length < n) { const i = tickets.length, g = G(wall, 266 + (i % 16) * 43, 26 + Math.floor(i / 16) * 50); S('rect', { x: -17, y: 0, width: 34, height: 44, rx: 3, fill: C.paper, stroke: hue(i), 'stroke-width': 3 }, g); S('rect', { x: -10, y: 8, width: 20, height: 3, fill: C.mute }, g); g.dots = [0, 1, 2, 3, 4, 5].map(k => S('circle', { cx: -9 + (k % 3) * 9, cy: 21 + Math.floor(k / 3) * 11, r: 3.6, fill: C.gold, opacity: 0 }, g)); g.n = 0; tickets.push(g); pop(g, 260).catch(() => {}); } }
    function bar() { const w = R * BOX * PX, on = cached; cb.setAttribute('width', on ? w : 0); cl.setAttribute('x', L + WMB * PX + w / 2); cl.textContent = on && R > 5 ? R + ' caches' : ''; total.setAttribute('x', L + WMB * PX + (on ? w : 0) + 12); total.textContent = Math.round(mb()).toLocaleString('en-US') + ' MB'; }
    // Every order gets one token each time a load arrives.
    function deliver() { tickets.forEach((g, i) => { if (i >= R) return; if (g.n === 6) { g.n = 0; g.dots.forEach(d => d.setAttribute('opacity', 0)); } g.dots[g.n++].setAttribute('opacity', 1); const b = S('path', { d: 'M790 284 L' + g.pos.x + ' ' + (g.pos.y + 44), stroke: C.gold, 'stroke-width': 3 }, beams); fade(b, 0, 600).then(() => b.remove()).catch(() => {}); }); }
    loop(cook, t => {
      if (t0 == null) { t0 = t; lastCycle = 0; } const Tp = trip(), e = t - t0, u = e % Tp, cyc = Math.floor(e / Tp), w = u / Tp, back = w < 0.35, k = back ? w / 0.35 : (w - 0.35) / 0.65;
      if (cyc !== lastCycle) { lastCycle = cyc; deliver(); }
      const x = back ? 650 - 425 * k : 225 + 425 * k; put(porter, x, 264); porter.step(Math.sin(u / 70)); porter.arm(back ? -26 : 34, 2); porter.look(back ? -5 : 4); load.setAttribute('opacity', back ? 0 : 1);
      put(load, 48, -6); load.setAttribute('transform', 'translate(48 -6) rotate(' + (R > 8 && cached ? 1.6 * Math.sin(t / 260) : 0) + ')');
      const h = 5.5 * big; boxes.forEach((b, i) => { const on = cached && i < R; b.setAttribute('opacity', on ? 1 : 0); if (on) { b.setAttribute('height', h); b.setAttribute('y', -36 - h * (i + 1)); } });
      shelf.forEach((b, i) => b.setAttribute('opacity', cached && i < R ? 1 : 0)); tag.setAttribute('x', x); tag.setAttribute('y', 374);
      const cutting = u < 90; cook.arm(cutting ? -36 : -28, cutting ? -30 : -2); cook.look(cutting ? -5 : 3); idle.textContent = !cutting && ups ? 'idle' : '';
    });
    const to = async (n, ms) => { const a = R; await tween(ms, k => { R = Math.round(a + (n - a) * k); hang(R); bar(); }); while (tickets.length > n) tickets.pop().remove(); t0 = null; };
    return {
      orders: (n, ms) => to(+n, +ms || 900),
      porter: () => all([pop(cook, 1), fade(tag, 1), fade(info, 1)]),
      async weights() { const r = S('rect', { x: 34, y: 144, width: 130, height: 74, rx: 9, fill: 'none', stroke: C.gold, 'stroke-width': 6 }, svg); for (let i = 0; i < 3; i++) { await fade(r, 0.15, 350); await fade(r, 1, 350); } await fade(r, 0, 300); r.remove(); },
      async boxes() { cached = true; bar(); t0 = null; await wait(200); },
      note: async (...a) => { line.textContent = a.join('  ·  '); await fade(hide(line), 1, 350); },
      idle: async () => { ups = true; },
      async fewer() { while (tickets.length > 3) tickets.pop().remove(); R = 3; bar(); await fade(info, 0, 250); t0 = null; await tween(4200, k => { big = 1 + 5 * k; }); },
    };
  });

  // ---- the specification sheet: which number to compare ----
  picture('sheet', (p, svg) => {
    const g = G(svg, 480, 262); S('rect', { x: -290, y: -190, width: 580, height: 380, rx: 14, fill: C.paper, stroke: '#d8cba8', 'stroke-width': 2 }, g); T(g, 0, -130, 'the reference accelerator', 30, C.ink, { 'font-weight': 700 }); S('rect', { x: -250, y: -104, width: 500, height: 3, fill: C.pale }, g);
    const row = (y, a, b) => { T(g, -245, y, a, 26, C.ink, { 'text-anchor': 'start' }); T(g, 245, y, b, 30, C.ink, { 'text-anchor': 'end', 'font-weight': 700 }); }; row(-25, 'compute', '400 TFLOP/s'); row(95, 'memory bandwidth', '3 TB/s');
    const ring = S('ellipse', { cx: 190, cy: 85, rx: 92, ry: 42, fill: 'none', stroke: C.green, 'stroke-width': 7, 'stroke-dasharray': 440, 'stroke-dashoffset': 440 }, g), cross = S('path', { d: 'M50 -35 H252', stroke: C.orange, 'stroke-width': 7, 'stroke-dasharray': 205, 'stroke-dashoffset': 205 }, g);
    const draw = (e, len) => tween(700, k => e.setAttribute('stroke-dashoffset', len * (1 - k)));
    return { ring: () => draw(ring, 440), cross: () => draw(cross, 205) };
  });

  // ---- every step reads all the weights; must it redo the earlier tokens too? ----
  picture('reads', (p, svg) => {
    const cells = []; for (let i = 0; i < 96; i++) cells.push(S('rect', { x: 130 + (i % 24) * 29, y: 60 + Math.floor(i / 24) * 36, width: 25, height: 31, rx: 5, fill: '#9db4d6' }, svg)); T(svg, 480, 236, 'all the weights', 24, C.blue, { 'font-weight': 700 });
    const toks = [0, 1, 2, 3, 4].map(i => hide(chip(svg, 250 + i * 110, 440, '', { fill: C.gold, w: 74, size: 26 }))), arcs = G(svg);
    const keep = hide(G(svg, 305, 440));
    return {
      // The cache: what the earlier tokens computed is put in a box and read back, so nothing is redone.
      async save() { await fade(arcs, 0, 350); S('rect', { x: -110, y: -44, width: 440, height: 88, rx: 14, fill: 'none', stroke: C.green, 'stroke-width': 5 }, keep); T(keep, 110, 72, 'saved: the cache', 22, C.green, { 'font-weight': 700 }); await fade(keep, 1, 500); },
      async use() { const a = S('path', { d: 'M525 385 Q575 345 580 408 m-10 -13 l10 13 l9 -14', fill: 'none', stroke: C.green, 'stroke-width': 5 }, svg); T(svg, 545, 340, 'read', 20, C.green, { 'font-weight': 700 }); await fade(hide(a), 1, 400); },
      async scan() { for (let s = 0; s < 3; s++) { await tween(900, k => cells.forEach((c, i) => c.setAttribute('fill', Math.abs((i % 24) / 23 - k) < 0.09 ? C.blue : '#9db4d6'))); cells.forEach(c => c.setAttribute('fill', '#9db4d6')); await pop(toks[s], 300); } },
      async redo() { await pop(toks[3], 300); for (let i = 2; i >= 0; i--) { const x0 = 580, x1 = 250 + i * 110; const a = S('path', { d: 'M' + x0 + ' 412 Q' + (x0 + x1) / 2 + ' ' + (330 - (2 - i) * 24) + ' ' + x1 + ' 410', fill: 'none', stroke: C.orange, 'stroke-width': 4, 'stroke-dasharray': '9 7' }, arcs); await fade(hide(a), 1, 350); T(arcs, x1, 494, 'again?', 19, C.orange, { 'font-weight': 700 }); await wait(200); } },
    };
  });

  // ---- one weight: read 2 bytes, do 2 operations. Then the distance to the ridge point, 133 ----
  picture('intensity', (p, svg) => {
    const top = G(svg), low = hide(G(svg)); const w = hide(chip(top, 170, 130, 'one weight: 2 bytes', { fill: C.blue, ink: '#fff', size: 24 })), mul = hide(chip(top, 520, 90, '×  one multiply', { fill: C.orange, ink: '#fff', size: 22 })), add = hide(chip(top, 520, 170, '+  one add', { fill: C.orange, ink: '#fff', size: 22 })), eq = hide(G(top, 780, 130));
    T(eq, 0, -8, '2N FLOPs / 2N bytes', 21); T(eq, 0, 34, '= 1 FLOP per byte', 25, C.ink, { 'font-weight': 700 });
    const cells = Array.from({ length: 133 }, (_, i) => S('rect', { x: 100 + (i % 38) * 20, y: 300 + Math.floor(i / 38) * 34, width: 16, height: 28, rx: 3, fill: '#e2d5b4' }, low)), cap = T(low, 480, 480, '', 24, C.ink, { 'font-weight': 600 }); T(low, 480, 280, 'ridge point: 133 FLOPs per byte', 22, C.mute);
    const ask = G(top, 480, 250); T(ask, -40, -16, 'operations performed', 30, C.orange, { 'font-weight': 700 }); S('rect', { x: -215, y: 0, width: 350, height: 4, fill: C.ink }, ask); T(ask, -40, 42, 'bytes read', 30, C.blue, { 'font-weight': 700 }); const qm = T(ask, 205, 16, '= ?', 46, C.ink, { 'font-weight': 700 }); loop(qm, t => qm.setAttribute('font-size', 46 + 5 * Math.sin(t / 350)));
    return {
      async weight() { await fade(ask, 0, 250); await pop(w); }, mul: () => pop(mul), add: () => pop(add), ratio: () => pop(eq),
      async ridge() { await fade(low, 1); cells[0].setAttribute('fill', C.orange); },
      async idle() { cap.textContent = '1 of 133 used: the arithmetic units are idle more than 99% of the time'; await tween(900, k => cells.forEach((c, i) => { if (i && i <= 132 * k) c.setAttribute('fill', '#cfc3a2'); })); },
    };
  });
})();
