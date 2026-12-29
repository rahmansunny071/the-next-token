// Pictures for opening scene 3. Every word shown is from the chapters named in the scene script.
(function () {
  const film = PLAY.film, { C, S, G, T, put, fly, fade, hide, pop, chip, machine, tween, loop, wait, picture } = film;
  const all = l => Promise.all(l), gone = (e, ms) => fade(e, 0, ms || 300).then(() => e.remove());
  const FRANCE = 'What is the capital of France?', LEFT = { 'text-anchor': 'start' };

  // ---- things that appear in several pictures ----
  function person(par, x, y, s, color) {
    const g = G(par, x, y, s); S('path', { d: 'M-52 92 C-52 34 -30 22 0 22 C30 22 52 34 52 92 Z', fill: color || C.blue }, g); S('circle', { cy: -14, r: 30, fill: '#e8b48c' }, g);
    S('path', { d: 'M-31 -16 C-34 -54 34 -54 31 -16 C20 -32 -12 -34 -31 -16 Z', fill: C.ink }, g); return g;
  }
  function book(par, x, y, color, s) {
    const g = G(par, x, y, s); S('rect', { x: -62, y: -14, width: 124, height: 28, rx: 5, fill: color }, g); S('rect', { x: -52, y: -9, width: 114, height: 18, fill: C.paper }, g);
    for (const l of [-4, 1, 6]) S('path', { d: 'M-50 ' + l + ' H60', stroke: '#d8ccb0' }, g); return g;
  }
  const COVERS = [C.green, C.orange, C.purple, C.blue, C.gold];
  const stack = (par, x, y, n) => Array.from({ length: n }, (_, i) => book(par, x + [0, 7, -5, 4, -8, 2][i % 6], y - i * 30, COVERS[i % 5]));
  function openBook(par, x, y, s) {
    const g = G(par, x, y, s); S('path', { d: 'M0 -58 C-34 -78 -84 -76 -112 -64 V62 C-84 50 -34 48 0 68 C34 48 84 50 112 62 V-64 C84 -76 34 -78 0 -58 Z', fill: C.paper, stroke: '#cbbf9f', 'stroke-width': 3 }, g);
    S('path', { d: 'M0 -58 V68', stroke: '#cbbf9f', 'stroke-width': 3 }, g);
    for (let i = 0; i < 6; i++) for (const d of [-1, 1]) S('path', { d: 'M' + d * 18 + ' ' + (-36 + i * 15) + ' L' + d * (92 - (i * 13) % 30) + ' ' + (-46 + i * 15), stroke: '#b9ad8d', 'stroke-width': 4, 'stroke-linecap': 'round' }, g); return g;
  }
  function page(par, x, y) {
    const g = G(par, x, y); S('rect', { x: -22, y: -30, width: 44, height: 60, rx: 4, fill: C.paper, stroke: '#cbbf9f' }, g);
    for (let l = 0; l < 5; l++) S('rect', { x: -15, y: -20 + l * 10, width: 18 + (l * 7) % 12, height: 3, fill: '#b9ad8d' }, g); return g;
  }
  // The three bars of scene 2: mutex, lock, thread, in their proportions.
  function bars(par, x, y, s) {
    const g = G(par, x, y, s), grown = [];
    [['mutex', 0.2, C.green], ['lock', 0.5, C.blue], ['thread', 0.3, C.orange]].forEach(([t, v, c], i) => { grown.push([S('rect', { x: i * 74 - 100, width: 52, rx: 6, fill: c }, g), v]); T(g, i * 74 - 74, 24, t, 18, C.ink, { 'font-weight': 600 }); });
    g.set = k => grown.forEach(([b, v]) => { b.setAttribute('y', -220 * v * k); b.setAttribute('height', 220 * v * k); }); g.set(1); return g;
  }
  const tick = (par, x, y, s) => { const g = G(par, x, y, s); S('circle', { r: 17, fill: C.green }, g); S('path', { d: 'M-8 0 L-2 7 L9 -7', fill: 'none', stroke: '#fff', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); return g; };
  const into = (c, x, y, ms, arc) => all([fly(c, x, y, ms, { s: 0.25, arc: arc || 0 }), wait(ms * 0.55).then(() => fade(c, 0, ms * 0.4))]).then(() => c.remove());
  // A machine that shows nothing but numbers.
  function screen(par, x, y, s) {
    const right = G(par, x, y, s); S('rect', { x: -190, y: -150, width: 380, height: 270, rx: 22, fill: C.dark }, right); S('path', { d: 'M-60 120 h120 l20 46 h-160 Z', fill: '#46536f' }, right);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) { const n = T(right, -152 + c * 38, -98 + r * 48, '0', 25, '#7fd3bd', { 'font-family': 'ui-monospace,monospace' }); loop(n, t => { n.textContent = (Math.floor(t / 420 + c * 1.7) * (r + 3) + c * c) % 10; }); }
    return right;
  }
  // Two lines or more of text on a card.
  function card(par, x, y, lines, o) {
    o = Object.assign({ w: 300, size: 20, fill: C.paper }, o); const g = G(par, x, y, o.s), h = lines.length * o.size * 1.45 + 26;
    g.rect = S('rect', { x: -o.w / 2, y: -h / 2, width: o.w, height: h, rx: 14, fill: o.fill, stroke: o.stroke || '#cbbf9f', 'stroke-width': 2 }, g);
    g.lines = lines.map((l, i) => T(g, -o.w / 2 + 18, -h / 2 + 13 + (i + 0.78) * o.size * 1.45, l, o.size, o.ink || C.ink, LEFT)); g.h = h; return g;
  }
  const write = async (texts, ms) => { const full = texts.map(t => t.textContent); texts.forEach(t => (t.textContent = '')); for (const [i, t] of texts.entries()) await tween(full[i].length * (ms || 34), k => (t.textContent = full[i].slice(0, Math.round(full[i].length * k))), k => k); };

  // ---- the strip of four stages. Full size it is 960 wide; the pictures carry it small along the top ----
  const STAGES = [['reading'], ['carrying out', 'tasks'], ['feedback'], ['deployed']], AT = i => 142 + i * 225;
  const ICONS = [
    g => { const b = openBook(g, 0, 0, 0.3); return b; },
    g => { S('rect', { x: -21, y: -27, width: 42, height: 54, rx: 5, fill: C.paper }, g); for (let i = 0; i < 3; i++) { S('path', { d: 'M-14 ' + (-14 + i * 14) + ' l4 4 l6 -8', fill: 'none', stroke: C.green, 'stroke-width': 3 }, g); S('path', { d: 'M2 ' + (-14 + i * 14) + ' h12', stroke: '#b9ad8d', 'stroke-width': 3 }, g); } },
    g => { S('rect', { x: -28, y: -20, width: 24, height: 40, rx: 4, fill: C.paper }, g); S('rect', { x: 4, y: -20, width: 24, height: 40, rx: 4, fill: C.paper, opacity: 0.55 }, g); tick(g, -16, 0, 0.62); },
    g => { S('path', { d: 'M-28 -20 h56 v32 h-32 l-12 12 v-12 h-12 Z', fill: C.paper, stroke: C.paper, 'stroke-width': 4, 'stroke-linejoin': 'round' }, g); for (const x of [-14, 0, 14]) S('circle', { cx: x, cy: -4, r: 4, fill: C.blue }, g); },
  ];
  function strip(par, lit, small) {
    const g = small === false ? G(par) : G(par, 192, 4, 0.6), nodes = [];
    S('path', { d: 'M' + AT(0) + ' 60 H' + AT(3), stroke: '#d8ccb0', 'stroke-width': 8 }, g); const done = S('path', { d: 'M' + AT(0) + ' 60 H' + AT(Math.max(0, lit - 1)), stroke: C.gold, 'stroke-width': 8 }, g);
    STAGES.forEach((name, i) => {
      const n = G(g, AT(i), 60), ring = S('circle', { r: 48, fill: '#d8ccb0' }, n); ICONS[i](n);
      const words = name.map((t, k) => T(g, AT(i), 142 + k * 32, t, 28, C.mute, { 'font-weight': 600 }));
      n.on = () => { ring.setAttribute('fill', [C.green, C.orange, C.purple, C.blue][i]); n.setAttribute('opacity', 1); words.forEach(w => w.setAttribute('fill', C.ink)); };
      n.setAttribute('opacity', 0.55); if (i < lit) n.on(); nodes.push(n);
    });
    g.light = async i => { if (i) await tween(600, k => done.setAttribute('d', 'M' + AT(0) + ' 60 H' + (AT(i - 1) + 225 * k))); nodes[i].on(); await pop(nodes[i], 500); };
    g.moment = async i => { await tween(700, k => put(nodes[i], null, 60 - 16 * Math.sin(k * Math.PI), 1 + 0.35 * Math.sin(k * Math.PI))); };
    return g;
  }
  film.strip = strip;
  film.stage = (svg, i) => { S('circle', { r: 48, fill: [C.green, C.orange, C.purple, C.blue][i] }, svg); ICONS[i](svg); };   // one stage alone, for the home page
  film.things = { openBook, page, screen, into, tick };   // the later scenes draw with these too

  // ---- a person, and what shapes how they talk ----
  picture('shaped', (p, svg) => {
    const left = G(svg, 180, 0); person(left, 300, 390, 1.5); S('path', { d: 'M160 90 C120 90 110 250 170 256 H440 C500 250 490 90 440 90 Z', fill: C.paper, stroke: '#d8ccb0', 'stroke-width': 3 }, left);
    for (const [x, y, r] of [[330, 282, 11], [318, 308, 7]]) S('circle', { cx: x, cy: y, r, fill: C.paper, stroke: '#d8ccb0', 'stroke-width': 3 }, left);
    bars(left, 300, 218, 0.95); const side = G(svg); let sound, other, one;
    const come = async (g, x, y) => { g.setAttribute('opacity', 0); await all([fade(g, 1, 400), fly(g, x, y, 800)]); const y0 = y; loop(g, t => { if (!g.still) put(g, null, y0 + 5 * Math.sin(t / 700 + y)); }); };
    return {
      read: () => { one = openBook(side, 960, 130, 0.75); return all([fly(left, 0, 0, 700), come(one, 720, 130)]); },
      hear: () => { sound = G(side, 960, 290); for (let i = 0; i < 9; i++) { const b = S('rect', { x: i * 20 - 86, width: 11, rx: 5, fill: C.purple }, sound); loop(b, t => { const h = 18 + 40 * Math.abs(Math.sin(t / 260 + i * 0.9)); b.setAttribute('y', -h / 2); b.setAttribute('height', h); }); } return come(sound, 720, 280); },
      meet: () => { other = person(side, 960, 420, 0.95, C.orange); S('path', { d: 'M-120 -40 h50 v26 h-28 l-10 10 v-10 h-12 Z', fill: C.paper, stroke: C.orange, 'stroke-width': 3 }, other); return come(other, 750, 420); },
      async books() {
        [one, sound, other].forEach(g => g && (g.still = true)); await all([gone(sound, 500), gone(other, 500), fly(one, 720, 190, 700, { s: 1 })]);
        for (let i = 0; i < 6; i++) { const b = book(side, 980, 300, COVERS[i % 5], 1.2); await fly(b, 720 + [0, 8, -6, 5, -9, 3][i], 478 - i * 35, 330, { arc: 30 }); }
      },
    };
  });

  // ---- pretraining: guess the next token, see the real one, adjust ----
  picture('reading', (p, svg) => {
    strip(svg, 1); stack(svg, 110, 500, 9); const pile = G(svg), m = machine(svg, 370, 330, 1.05), work = G(svg), front = G(svg); let streaming = true, cover, truth, mine;
    const X = [580, 670, 775], row = (toks, x, y, size) => { let at = x; return toks.map(t => { const c = chip(work, 0, y, t, { size }); put(c, at + c.w / 2, y); at += c.w + 7; return c; }); };
    const lid = c => { const g = G(work, c.pos.x, c.pos.y); S('rect', { x: -c.w / 2 - 3, y: -c.h / 2 - 3, width: c.w + 6, height: c.h + 6, rx: 10, fill: C.dark }, g); T(g, 0, 8, '?', 24, C.gold, { 'font-weight': 700 }); return g; };
    return {
      async pages() { m.work(1); for (let i = 0; i < 9 && streaming; i++) { const g = page(pile, 120, 220); await fly(g, 250, 330, 620, { arc: 50, s: 0.8 }); g.remove(); } },
      async text() { const r = row(['the', 'cat', 'sat'], 580, 210, 28); truth = r[2]; for (const c of r) { hide(c); } for (const c of r) await pop(c, 300); },
      async guess() {
        cover = lid(truth); T(work, 580, 160, 'predict the next token', 19, C.mute, LEFT);
        mine = chip(front, 480, 330, 'a guess', { fill: C.gold, size: 22 }); put(mine, null, null, 0.3); await fly(mine, truth.pos.x, 330, 700, { s: 1 });
      },
      async measure() {
        await all([fly(cover, cover.pos.x, 130, 500), fade(cover, 0, 500)]);
        const g = G(front, truth.pos.x, 270); S('path', { d: 'M0 -26 V26 M-8 -18 L0 -28 L8 -18 M-8 18 L0 28 L8 18', fill: 'none', stroke: C.orange, 'stroke-width': 4 }, g); T(g, 18, 7, 'how wrong?', 20, C.orange, Object.assign({ 'font-weight': 700 }, LEFT)); await pop(g);
      },
      async adjust() {
        streaming = false; const a = S('path', { d: 'M' + truth.pos.x + ' 366 C' + truth.pos.x + ' 460 600 470 500 380 m2 20 l-2 -20 l20 4', fill: 'none', stroke: C.green, 'stroke-width': 5 }, front); T(front, 640, 484, 'adjust', 22, C.green, { 'font-weight': 700 });
        await fade(hide(a), 1, 300); for (let i = 0; i < 2; i++) await tween(500, k => put(m, null, null, 1.05 + 0.08 * Math.sin(k * Math.PI))); m.work(0);
      },
      // the cover moves along a text, and every uncovered token turns out to be the right answer
      async slide() {
        for (const g of [work, front]) { await fade(g, 0, 200); g.textContent = ''; g.op = 1; g.setAttribute('opacity', 1); } m.work(1);
        const r = row(['the', 'cat', 'sat', 'on', 'the', 'mat'], 540, 260, 23), lids = r.map((c, i) => (i ? lid(c) : null)); await wait(300);
        for (let i = 1; i < r.length; i++) { await all([fly(lids[i], lids[i].pos.x, 200, 380), fade(lids[i], 0, 380)]); r[i].rect.setAttribute('fill', '#dcefe4'); await pop(tick(work, r[i].pos.x, 312, 0.8), 220); } m.work(0);
      },
      clear: async () => { await fade(work, 0, 300); work.textContent = ''; work.op = 1; work.setAttribute('opacity', 1); },
      async learn(t, i) { const c = chip(front, 460, 330, t, { fill: [C.green, C.blue, C.purple, C.orange, C.dark][i], ink: '#fff', size: 23 }); put(c, null, null, 0.2); await fly(c, 740, 160 + 72 * i, 600, { s: 1 }); },
      async bars() { await fade(front, 0, 250); front.textContent = ''; front.op = 1; front.setAttribute('opacity', 1); m.work(1); const b = bars(front, 740, 420, 1.6); b.set(0); await tween(1100, k => b.set(k)); m.work(0); },
    };
  });

  // ---- the model that has only read, asked a question ----
  picture('wrongjob', (p, svg) => {
    strip(svg, 1); const web = hide(G(svg)), m = machine(svg, 210, 340, 1.05), work = G(svg), front = G(svg); let first; const lines = [];
    S('rect', { x: 430, y: 130, width: 490, height: 290, rx: 16, fill: C.paper, stroke: '#cbbf9f', 'stroke-width': 3 }, web); S('path', { d: 'M430 172 H920', stroke: '#cbbf9f', 'stroke-width': 3 }, web); for (let i = 0; i < 3; i++) S('circle', { cx: 455 + i * 22, cy: 151, r: 7, fill: [C.orange, C.gold, C.green][i] }, web);
    const line = (t, i) => T(work, 480, 228 + i * 68, t, 25, C.ink, Object.assign({ 'font-weight': i ? 400 : 700 }, LEFT));
    return {
      async ask() { const c = chip(front, 690, 220, FRANCE, { fill: C.blue, ink: '#fff', size: 24 }); await pop(c); await wait(1300); await into(c, 250, 330, 900, 30); m.work(1); lines.push(line(FRANCE, 0)); },
      async answer() { first = chip(front, 330, 340, 'Paris.', { fill: C.gold, size: 24 }); await fly(first, 540, 300, 600); await wait(700); await all([fly(first, 860, 470, 700, { s: 0.8 }), fade(first, 0.45, 700)]); },
      async more() { for (const [i, t] of ['What is the capital of Germany?', 'What is the capital of Spain?'].entries()) { const l = line(t, i + 1); lines.push(l); await write([l], 62); await wait(300); } m.work(0); },
      async list() { await all([fade(web, 1, 600), gone(first, 400)]); lines.forEach((l, i) => S('circle', { cx: 458, cy: 220 + i * 68, r: 5, fill: C.orange }, work)); },
      async job() { const g = chip(front, 200, 475, 'what comes next?', { fill: C.gold, size: 21 }); await pop(g); await pop(tick(front, 336, 475)); },
      async wrong() {
        const who = person(front, 1010, 470, 0.62); await all([fly(who, 870, 470, 600), tween(600, k => { for (const g of [web, work]) put(g, 60 * k, 0, 1 - 0.1 * k); })]);
        const q = T(G(front, 800, 480), 0, 0, '?', 60, C.orange, { 'font-weight': 700 }).parentNode; await pop(q); },
      async name() { const c = chip(front, 210, 218, 'GPT-2 small', { fill: C.paper, stroke: C.dark, size: 23 }); await pop(c); },
    };
  });

  // ---- post-training, first part: shown what answering looks like ----
  const demo = (par, x, y, s, blank) => { const g = G(par, x, y, s); S('rect', { x: -130, y: -72, width: 260, height: 144, rx: 16, fill: C.paper, stroke: '#cbbf9f', 'stroke-width': 3 }, g); if (blank) { S('rect', { x: -10, y: -50, width: 120, height: 36, rx: 16, fill: '#9db6d8' }, g); S('rect', { x: -112, y: 12, width: 90, height: 36, rx: 16, fill: '#e6e0d0' }, g); return g; } chip(g, 18, -32, 'Capital of France?', { fill: C.blue, ink: '#fff', size: 20 }); g.reply = chip(g, -66, 32, 'Paris.', { fill: '#e6e0d0', size: 20 }); return g; };
  picture('tasks', (p, svg) => {
    const st = strip(svg, 1), back = G(svg), m = machine(svg, 480, 350, 1.15), front = G(svg); let main;
    return {
      stage: () => st.light(1),
      async bracket() { const a = 192 + 0.6 * (AT(1) - 90), b = 192 + 0.6 * (AT(2) + 90), g = hide(G(svg)); S('path', { d: 'M' + a + ' 118 v12 H' + b + ' v-12', fill: 'none', stroke: C.orange, 'stroke-width': 4 }, g); T(g, (a + b) / 2, 156, 'post-training', 23, C.orange, { 'font-weight': 700 }); await fade(g, 1, 500); },
      async cards() {
        main = demo(back, -160, 350); await all([fly(m, 650, 350, 700), fly(main, 230, 350, 700)]); m.work(1);
        for (let i = 0; i < 8; i++) { const c = demo(back, 60 + (i % 3) * 60, 560, 0.55, i % 3 !== 0); await into(c, 600, 350, 430, 60); } m.work(0);
      },
      async grow() { await fly(main, 260, 350, 600, { s: 1.45 }); main.reply.rect.setAttribute('stroke', C.orange); main.reply.rect.setAttribute('stroke-width', 5); await pop(main.reply, 500); },
      async again() {
        await all([gone(main, 300), fly(m, 480, 350, 400)]); const c = chip(front, 190, 350, FRANCE, { fill: C.blue, ink: '#fff', size: 21 }); await pop(c, 300); await into(c, 420, 350, 700); m.work(1);
        await wait(350); const a = chip(front, 540, 350, 'Paris.', { fill: C.gold, size: 32 }); put(a, null, null, 0.3); await fly(a, 780, 350, 600, { s: 1 }); m.work(0); await pop(tick(front, 870, 350)); await wait(900);
      },
    };
  });

  // ---- post-training, second part: a person says which answer is better ----
  picture('feedback', (p, svg) => {
    const st = strip(svg, 2), work = G(svg), m = hide(machine(svg, 480, 440, 0.8)), front = G(svg);
    chip(work, 480, 150, 'Explain what a mutex is.', { fill: C.blue, ink: '#fff', size: 21 });
    const A = card(work, 250, 265, ['A mutex is a lock that lets', 'only one thread at a time', 'into a section of code.'], { w: 330, size: 23 }), B = card(work, 710, 265, ['A mutex is a kind of', 'variable used in programs.'], { w: 330, size: 23 });
    for (const [c, t] of [[A, 'A'], [B, 'B']]) T(c, -190, 8, t, 28, C.mute, { 'font-weight': 700 }); hide(A); hide(B); let who, good; const chance = [];
    return {
      stage: () => st.light(2),
      async answers() { await wait(600); for (const c of [A, B]) { c.op = 1; c.setAttribute('opacity', 1); await write(c.lines, 32); await wait(200); } },
      async person() { who = person(front, 480, 620, 0.85); await fly(who, 480, 440, 500); },
      async pick() {
        const hand = S('path', { d: 'M440 430 C380 430 330 400 300 345', fill: 'none', stroke: C.green, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-dasharray': '10 10' }, front); await fade(hide(hand), 1, 300);
        A.rect.setAttribute('stroke', C.green); A.rect.setAttribute('stroke-width', 6); good = tick(front, 415, 215, 1.3); await all([pop(good), pop(A, 450), fade(B, 0.6, 400)]); await wait(300); gone(hand).catch(() => {});
      },
      async judge() {
        for (const [x, c, t] of [[640, C.green, 'A'], [780, '#b9ad8d', 'B']]) { const g = hide(G(front)), b = S('rect', { x, width: 80, y: 440, height: 50, rx: 8, fill: c }, g); T(g, x + 40, 520, t, 22, C.ink, { 'font-weight': 700 }); b.box = g; chance.push(b); }
        await fly(who, 110, 445, 500, { s: 0.75 }); await fade(m, 1, 300); m.work(1);
        for (let i = 0; i < 7; i++) { const t = tick(front, 170, 440, 1.1); await fly(t, 420, 440, 330, { arc: 40, s: 0.7 }); t.remove(); }
        for (const b of chance) await fade(b.box, 1, 250);
      },
      async likely() { const [a, b] = chance; await tween(1500, k => { a.setAttribute('y', 440 - 66 * k); a.setAttribute('height', 50 + 66 * k); b.setAttribute('y', 440 + 34 * k); b.setAttribute('height', 50 - 34 * k); }); m.work(0); await wait(500); },
    };
  });

  // ---- deployed: the chat of scene 1, then the whole strip ----
  picture('deployed', (p, svg) => {
    const st = strip(svg, 3), low = G(svg), X = 210, Y = 128;
    S('rect', { x: X, y: Y, width: 300, height: 396, rx: 32, fill: C.ink }, low); S('rect', { x: X + 10, y: Y + 10, width: 280, height: 376, rx: 24, fill: C.paper }, low); S('rect', { x: X + 24, y: Y + 326, width: 252, height: 40, rx: 20, fill: '#efe9da' }, low);
    const typed = T(low, X + 40, Y + 352, '', 19, C.ink, LEFT), m = machine(low, 700, 325, 1.05), over = G(low);
    return {
      stage: () => st.light(3),
      async type() {
        const q = 'Capital of France?'; for (let i = 1; i <= q.length; i++) { typed.textContent = q.slice(0, i); await wait(45); } typed.textContent = '';
        const b = chip(over, X + 180, Y + 346, q, { fill: C.blue, ink: '#fff', size: 20 }); await fly(b, X + 178, Y + 60, 400); const c = chip(over, X + 178, Y + 60, q, { fill: C.blue, ink: '#fff', size: 20 }); await into(c, 660, 325, 700, 30); m.work(1);
      },
      async stream() { let x = X + 30; await wait(300); for (const t of ['Paris', '.']) { const c = chip(over, 660, 325, t, { fill: C.gold, size: 22 }); const to = x + c.w / 2; x += c.w + 4; put(c, null, null, 0.2); await fly(c, 560, 325, 250, { s: 1 }); await fly(c, to, Y + 120, 600, { arc: 40 }); } m.work(0); await wait(600); },
      async whole() { await all([fade(low, 0, 400), fly(st, 0, 150, 900, { s: 1 })]); },
      moment: i => st.moment(+i),
    };
  });

  // ---- a book that stands still, and a machine that only computes ----
  picture('static', (p, svg) => {
    const b = openBook(svg, 235, 280, 1.25), right = screen(svg, 700, 270), notes = G(svg), front = G(svg);
    return {
      async list() { const g = card(notes, 235, 280, [FRANCE, 'What is the capital of Germany?', 'What is the capital of Spain?'], { w: 400, size: 23 }); await pop(g); },
      tidy: () => fade(notes, 0, 500),
      async reach() {
        const g = page(front, 300, 280); await fly(g, 470, 280, 1000, { s: 1.5 }); await fly(g, 455, 280, 200); const q = G(front, 470, 170); T(q, 0, 0, '?', 90, C.orange, { 'font-weight': 700 }); await pop(q); await wait(1200);
      },
    };
  });
})();
