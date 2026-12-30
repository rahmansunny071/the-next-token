// Pictures for "Where does the text come from?". The numbers are from chapter 3, section 2, "Data".
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const all = l => Promise.all(l), LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RED = '#b3372a';
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 8, fill: f }, at), par);
  const STAGES = ['Crawl', 'Extraction', 'Quality filtering', 'Deduplication', 'Decontamination', 'Mixing', 'Tokenise and pack'];
  // A page: a menu across the top, then lines of text in the colour of its kind.
  const page = (par, x, y, c, s) => { const g = G(par, x, y, s || 1); box(g, -32, -42, 64, 84, C.paper, { stroke: C.pale, 'stroke-width': 2 }); g.menu = box(g, -26, -36, 52, 12, C.gold, { rx: 3 }); g.lines = range(4).map(i => box(g, -24, -14 + i * 13, i === 3 ? 28 : 48, 7, c, { rx: 3 })); return g; };
  const cross = (par, x, y, r) => line(par, 'M' + (x - r) + ' ' + (y - r) + ' l' + 2 * r + ' ' + 2 * r + ' M' + (x + r) + ' ' + (y - r) + ' l' + -2 * r + ' ' + 2 * r, RED, 8);
  const tick = (par, x, y) => line(par, 'M' + (x - 16) + ' ' + y + ' l12 14 l22 -28', C.green, 8);

  picture('pipeline', (p, svg) => {
    const names = STAGES.map((s, i) => { const g = G(svg, 165, 56 + i * 71); g.b = box(g, -135, -28, 270, 56, C.pale); g.t = T(g, 0, 9, s, 26, C.mute, BOLD); return g; });
    const kinds = 'bgojbpbgtbjpgbpobg', col = { b: C.blue, g: C.green, o: C.orange, p: C.purple, j: '#b9b09a', t: RED }, X = i => 400 + (i % 6) * 98, Y = i => 130 + Math.floor(i / 6) * 120, note = T(svg, 645, 485, '', 28, C.ink, BOLD);
    let D = []; const on = (i, t) => { names.forEach((g, k) => { g.b.setAttribute('fill', k === i ? C.green : k < i ? '#cfe3db' : C.pale); g.t.setAttribute('fill', k === i ? '#fff' : k < i ? C.green : C.mute); }); note.textContent = t; };
    const drop = async (k, keep) => { const l = D.filter(d => k.includes(d.k)).slice(keep || 0); await all(l.map(d => pulse(d, 350))); await all(l.map(d => fade(d, 0, 450))); D = D.filter(d => !l.includes(d)); };
    return {
      async crawl() { on(0, 'pages, code, books, papers'); D = [...kinds].map((k, i) => Object.assign(page(svg, X(i), Y(i), col[k]), { k })); D.forEach(hide); for (const d of D) { pop(d, 260).catch(() => {}); await wait(90); } },
      async extract() { on(1, 'no menus, no adverts'); await all(D.map(d => fade(d.menu, 0, 700))); }, async filter() { on(2, 'no spam, no filler'); await drop('j'); }, async dedup() { on(3, 'one copy of each document'); await drop('p', 1); }, async decon() { on(4, 'nothing from the tests'); await drop('t'); },
      async mix() { on(5, 'the proportions of each kind'); const l = [...D].sort((a, b) => 'bgopjt'.indexOf(a.k) - 'bgopjt'.indexOf(b.k)); D = l; await all(l.map((d, i) => fly(d, X(i), Y(i), 900))); },
      async pack() { on(6, 'full sequences of tokens'); await all(D.map(d => fade(d, 0, 300))); let k = 0; for (const r of range(5)) { for (const c of range(20)) { box(svg, 370 + c * 28, 110 + r * 62, 25, 42, col[D[Math.floor(k++ / 100 * D.length)].k], { rx: 5 }); } await wait(240); } },
    };
  });

  picture('copies', (p, svg) => {
    const X = i => 105 + (i % 10) * 83, Y = i => 90 + Math.floor(i / 10) * 115, D = range(40).map(i => page(svg, X(i), Y(i), (i * 7) % 5 < 3 ? C.purple : i % 2 ? C.blue : C.green)); D.forEach(hide); D.forEach((d, i) => wait(i * 25).then(() => pop(d, 200)).catch(() => {}));
    return {
      async many() { await wait(900); const l = D.filter((d, i) => (i * 7) % 5 < 3); D.forEach(d => { if (!l.includes(d)) fade(d, 0.25, 500).catch(() => {}); }); await all(l.map(d => pulse(d, 500))); },
      async memorise() { await clear(svg); const m = PLAY.film.machine(svg, 670, 250, 1.4); m.work(true); T(svg, 230, 440, 'seen 1,000 times', 32, C.purple, BOLD); for (const i of range(9)) { const d = page(svg, 180, 230, C.purple, 1.6); await fly(d, 480, 250, 380); d.remove(); if (i === 3) T(svg, 670, 440, 'word for word', 32, C.ink, BOLD); } page(svg, 180, 230, C.purple, 1.6); },
      async exact() { await clear(svg); const R = [[150, C.purple, '4821'], [390, C.purple, '4821'], [630, C.blue, '0937'], [870, C.green, '7750']], A = []; for (const [x, c, h] of R) { const g = G(svg, x - 30, 0); page(g, 0, 160, c, 1.7); line(g, 'M0 255 V315 m-12 -12 l12 12 l12 -12', C.mute, 5); await show(chip(g, 0, 360, h, { size: 36, fill: c, ink: '#fff' })); A.push(g); await wait(350); } await wait(1700); cross(A[1], 0, 160, 70); T(svg, 480, 480, 'one document for each hash', 30, C.ink, BOLD); },
      async near() { await clear(svg); for (const [x, f, h] of [[270, C.gold, '4821'], [690, C.orange, '1364']]) { const d = page(svg, x, 190, C.purple, 2.9); d.menu.remove(); d.lines.forEach((l, i) => l.setAttribute('y', -30 + i * 13)); box(d, -24, 27, 48, 7, f, { rx: 3 }); T(svg, x + 175, 288, 'footer', 26, f === C.gold ? '#8a6500' : f, BOLD); await show(chip(svg, x, 400, h, { size: 40, fill: C.dark, ink: '#fff' })); await wait(300); } T(svg, 480, 505, 'the same article', 30, C.purple, BOLD); },
    };
  });

  const SH = ['the cat', 'cat sat', 'sat on', 'sat down'], IN = [[1, 1], [1, 1], [1, 0], [0, 1]], DOC = ['the cat sat on', 'the cat sat down'], AB = [C.blue, C.purple];
  picture('shingles', (p, svg) => {
    const g = G(svg); DOC.forEach((t, d) => { T(g, 60, 112 + d * 200, 'AB'[d], 44, AB[d], LEFT); chip(g, 480, 97 + d * 200, t, { size: 38, w: 640 }); }); const K = [[], []];
    return {
      async cut() { for (const d of [0, 1]) for (const [i, s] of SH.filter((x, k) => IN[k][d]).entries()) { const c = chip(g, 260 + i * 220, 180 + d * 200, s, { size: 31, w: 200, fill: AB[d], ink: '#fff' }); K[d].push(c); await pop(hide(c), 260); await wait(230); } },
      async share() { [0, 1].forEach(i => K.forEach(k => k[i].rect.setAttribute('fill', C.green))); await all([0, 1].flatMap(i => K.map(k => pulse(k[i], 500)))); await wait(900); T(g, 270, 495, '2 shared', 34, C.green, BOLD); await wait(1500); T(g, 480, 495, 'of 4', 34, C.ink, BOLD); await wait(1500); T(g, 700, 495, '= 0.5', 40, C.orange, BOLD); },
      async pairs() { await clear(svg); const P = range(26).map(i => [480 + 360 * Math.cos(i * 0.2417), 235 + 190 * Math.sin(i * 0.2417)]); P.forEach(([x, y]) => S('circle', { cx: x, cy: y, r: 11, fill: C.blue }, svg)); T(svg, 480, 505, 'a billion times a billion', 34, C.orange, BOLD); for (const i of range(26)) { for (let j = i + 1; j < 26; j++) S('path', { d: 'M' + P[i] + ' L' + P[j], stroke: C.orange, 'stroke-width': 1.2, opacity: 0.5 }, svg); await wait(110); } },
    };
  });

  // The hash values are drawn for the eye; each case gives the smallest one to another shingle.
  const VAL = [[12, 57, 83, 40], [66, 9, 31, 74], [48, 90, 5, 62], [71, 35, 58, 17]];
  picture('minhash', (p, svg) => {
    let g = G(svg), note; const rows = v => { g.textContent = ''; const min = [0, 1].map(d => Math.min(...v.filter((x, k) => IN[k][d]))); T(g, 380, 70, 'A', 40, AB[0], BOLD); T(g, 560, 70, 'B', 40, AB[1], BOLD);
      SH.forEach((s, k) => { chip(g, 170, 130 + k * 82, s, { size: 31, w: 210 }); [0, 1].forEach(d => { if (IN[k][d]) chip(g, 380 + d * 180, 130 + k * 82, String(v[k]), { size: 33, w: 110, fill: v[k] === min[d] ? C.orange : C.pale, ink: v[k] === min[d] ? '#fff' : C.ink }); }); }); note = T(g, 790, 250, '', 36, C.ink, BOLD); return min[0] === min[1]; };
    rows(VAL[0].map(() => '')); g.textContent = ''; SH.forEach((s, k) => chip(g, 170, 130 + k * 82, s, { size: 31, w: 210 })); [0, 1].forEach(d => T(g, 380 + d * 180, 70, 'AB'[d], 40, AB[d], BOLD));
    const step = async (k, ms) => { const ok = rows(VAL[k]); T(g, 470, 480, 'the smallest value in each document', 27, C.orange, BOLD); await wait(ms); note.textContent = ok ? 'the same' : 'different'; note.setAttribute('fill', ok ? C.green : RED); await wait(ms); };
    return {
      async hash() { rows(VAL[0]); await wait(200); T(g, 470, 480, 'the smallest value in each document', 27, C.orange, BOLD); }, async cases() { g.textContent = ''; for (const [i, s] of SH.entries()) { const c = chip(g, 480, 110 + i * 100, s, { size: 38, w: 300 }); await pop(hide(c), 260); chip(g, 740, 110 + i * 100, '1 in 4', { size: 30, fill: C.orange, ink: '#fff' }); await wait(280); } },
      async agree() { for (const k of [0, 1, 2, 3]) await step(k, 750); g.textContent = ''; SH.forEach((s, k) => { chip(g, 330, 90 + k * 85, s, { size: 33, w: 230 }); k < 2 ? tick(g, 520, 90 + k * 85) : cross(g, 520, 90 + k * 85, 15); T(g, 590, 101 + k * 85, k < 2 ? 'the same' : 'different', 30, k < 2 ? C.green : RED, LEFT); }); T(g, 480, 475, '2 of 4 = 0.5', 44, C.orange, BOLD); },
      async signature() { await clear(svg); g = G(svg); for (const d of [0, 1]) { T(g, 60, 165 + d * 160, 'AB'[d], 44, AB[d], LEFT); } for (const i of range(32)) { const same = (i * 5) % 9 < 4 || i % 11 === 0; [0, 1].forEach(d => box(g, 120 + i * 25, 115 + d * 160, 21, 72, same ? C.green : d ? '#cdbade' : '#bccbe2', { rx: 4 })); await wait(60); } T(g, 520, 70, 'a signature of 128 numbers', 32, C.ink, BOLD); await wait(1800); T(g, 520, 430, 'the fraction that agrees', 34, C.green, BOLD); T(g, 520, 475, 'estimates the similarity', 30, C.ink, BOLD); },
    };
  });

  picture('buckets', (p, svg) => {
    const g = G(svg), sig = (y, n, c, seed) => { T(g, 50, y + 12, n, 40, c, LEFT); return range(16).map(b => { const h = G(g, 125 + b * 51, y); range(8).forEach(i => box(h, -20 + (i % 4) * 10.5, -21 + Math.floor(i / 4) * 21, 9, 19, (i * 3 + b * seed) % 5 < 2 ? c : C.pale, { rx: 2 })); return h; }); };
    const R = [sig(90, 'A', C.blue, 3), sig(180, 'B', C.purple, 3), sig(270, 'C', C.orange, 4)], bucket = (x, w) => line(g, 'M' + (x - w) + ' 380 l14 110 h' + (2 * w - 28) + ' l14 -110', C.ink, 6);
    return {
      async bands() { await wait(300); for (const b of range(16)) { R.forEach(r => pulse(r[b], 300).catch(() => {})); S('path', { d: 'M' + (150 + b * 51) + ' 55 V305', stroke: C.mute, 'stroke-width': 2, 'stroke-dasharray': '6 6', opacity: b < 15 ? 1 : 0 }, g); await wait(110); } await wait(1300); bucket(300, 110); bucket(700, 110); const k = 5, l = [[R[0][k], 265], [R[1][k], 335], [R[2][k], 700]]; await all(l.map(([h, x]) => fly(h, x, 440, 900))); },
      async compare() { T(g, 480, 440, 'A and B', 32, C.green, BOLD); T(g, 480, 478, 'compared', 27, C.green, BOLD); T(g, 885, 445, 'C alone', 28, C.mute, BOLD); },
      async chance() { await clear(svg); for (const [y, s, t, v, c, w] of [[150, '0.9', 'near-duplicates', '99.99%', C.green, 500], [360, '0.3', '', '0.1%', C.orange, 4]]) { T(svg, 60, y + 14, s, 52, C.ink, LEFT); T(svg, 60, y + 52, t || 'similarity', 24, C.mute, LEFT); box(svg, 270, y - 35, 500, 70, C.pale); const b = box(svg, 270, y - 35, 1, 70, c); tween(900, k => b.setAttribute('width', 1 + (w - 1) * k)).catch(() => {}); await show(T(svg, 865, y + 14, v, 40, c, BOLD)); await wait(2200); } T(svg, 520, 490, 'chance they share a bucket', 29, C.ink, BOLD); },
    };
  });

  picture('decontaminate', (p, svg) => {
    const g = G(svg), W = ['a train', 'leaves the', 'station', 'at 9 am', 'travelling', 'at 60 miles', 'per hour'], lay = (par, x0, y0, c) => { let x = x0, y = y0; return W.map(w => { const t = T(par, 0, -200, w, 25, '#fff', BOLD), n = t.getComputedTextLength() + 20; t.remove(); if (x + n > x0 + 330) { x = x0; y += 52; } const k = G(par, x + n / 2, y); k.b = box(k, -n / 2, -21, n, 42, c); T(k, 0, 9, w, 25, '#fff', BOLD); x += n + 7; return k; }); };
    const card = (x, t, c) => { const h = G(g, x, 0); box(h, 0, 60, 390, 380, C.paper, { stroke: c, 'stroke-width': 5, rx: 14 }); T(h, 195, 105, t, 29, c, BOLD); return h; }, test = card(50, 'the test', C.orange), doc = card(520, 'the training data', C.blue); const a = lay(test, 30, 190, C.orange); range(3).forEach(i => box(doc, 30, 140 + i * 24, i === 2 ? 200 : 330, 12, C.pale)); const b = lay(doc, 30, 250, C.blue); hide(doc);
    return {
      async recall() { await wait(400); await fade(doc, 1, 500); await wait(1500); T(g, 480, 500, 'a high score shows recall', 31, C.orange, BOLD); }, async run() { g.lastChild.remove(); for (const i of range(7)) { a[i].b.setAttribute('fill', C.green); b[i].b.setAttribute('fill', C.green); await wait(260); } T(g, 480, 500, 'a run of 13 tokens in both', 31, C.green, BOLD); }, async remove() { g.lastChild.remove(); await show(cross(doc, 195, 260, 130)); await wait(500); await fade(doc, 0.15, 600); T(g, 715, 500, 'removed', 34, RED, BOLD); },
    };
  });

  picture('packing', (p, svg) => {
    const U = 0.68, X = 130, L = [[300, C.blue], [1200, C.purple], [500, C.orange]], g = G(svg), fmt = n => n.toLocaleString('en'); let sum;
    const seg = (y, from, n, c, t) => { const r = G(g, 0, 0); box(r, X + from * U, y, n * U - 2, 54, c, { rx: 6 }); if (t) T(r, X + (from + n / 2) * U, y + 36, t, 27, c === C.pale ? C.mute : '#fff', BOLD); return r; }, ruler = () => { line(g, 'M' + X + ' 62 H' + (X + 1024 * U), C.mute, 4); T(g, X + 512 * U, 45, 'a sequence: 1,024 tokens', 27, C.mute, BOLD); };
    const docs = L.map(([n, c], i) => { const k = 0.6, r = G(g); box(r, 120, 130 + i * 125, n * k, 66, c); T(r, 120 + n * k / 2, 173 + i * 125, fmt(n), 31, '#fff', BOLD); return hide(r); });
    return {
      async docs() { for (const d of docs) { await fade(d, 1, 300); await wait(650); } },
      async pad() { g.textContent = ''; ruler(); let y = 90; for (const [n, c, t] of [[300, C.blue], [1024, C.purple, '1,200'], [176, C.purple], [500, C.orange]]) { await show(seg(y, 0, n, c, t || (n === 176 ? '' : fmt(n))), 250); if (n < 1024) await show(seg(y, n, 1024 - n, C.pale, 'padding'), 250); y += 78; await wait(500); } T(g, 478, 480, '51% wasted', 44, RED, BOLD); },
      async pack() { g.textContent = ''; ruler(); await show(seg(90, 0, 300, C.blue, '300')); const e = x => box(g, X + x * U, 82, 8, 70, C.gold, { rx: 3 }); e(300); await wait(400); const r = seg(90, 312, 712, C.purple, ''); await show(r); await wait(400); await show(seg(168, 0, 477, C.purple, '')); box(g, X + 477 * U, 160, 8, 70, C.gold, { rx: 3 }); await wait(300); await show(seg(168, 489, 490, C.orange, '500')); T(g, X + 668 * U, 126, '1,200', 27, '#fff', BOLD); box(g, X + 979 * U, 160, 8, 70, C.gold, { rx: 3 }); box(g, 318, 290, 14, 44, C.gold, { rx: 3 }); T(g, 350, 322, 'end-of-text token', 28, C.ink, LEFT); },
      async carry() { sum = T(g, 478, 420, '1,024 full, 979 waiting', 38, C.green, BOLD); await show(sum); await wait(1700); T(g, 478, 480, '0% wasted', 44, C.green, BOLD); },
    };
  });

  picture('epochs', (p, svg) => {
    const g = G(svg); box(g, 100, 200, 760, 90, C.pale); range(38).forEach(i => box(g, 106 + i * 19.8, 208, 16, 74, i % 3 ? C.blue : C.green, { rx: 3 })); const head = G(g, 100, 245); S('path', { d: 'M0 -70 V70', stroke: C.orange, 'stroke-width': 9, 'stroke-linecap': 'round' }, head); T(g, 480, 120, 'the data', 34, C.ink, BOLD);
    return {
      async one() { await fly(head, 860, 245, 3000); T(g, 480, 390, 'one pass: one epoch', 38, C.orange, BOLD); }, async fresh() { await clear(svg); for (const [x, t, h, c] of [[300, 'a new token', 280, C.green], [660, 'a repeated token', 150, C.mute]]) { const b = box(svg, x - 80, 410, 160, 0, c); await tween(700, k => { b.setAttribute('height', h * k); b.setAttribute('y', 410 - h * k); }); T(svg, x, 460, t, 31, c, BOLD); } T(svg, 480, 80, 'how much it teaches', 30, C.ink, BOLD); },
      async four() { await clear(svg); line(svg, 'M150 420 H860', C.mute, 4); T(svg, 505, 510, 'times the data is repeated', 28, C.ink, BOLD); T(svg, 505, 70, 'what a repeat is worth', 30, C.ink, BOLD); for (const i of range(8)) { const h = i < 4 ? 280 - i * 6 : 280 * Math.pow(0.45, i - 3), x = 205 + i * 86, b = box(svg, x - 30, 420, 60, 0, i < 4 ? C.green : C.orange); T(svg, x, 460, String(i + 1), 28, C.mute, BOLD); await tween(320, k => { b.setAttribute('height', h * k); b.setAttribute('y', 420 - h * k); }); await wait(i === 3 ? 1500 : 120); } T(svg, 690, 200, 'memorisation rises', 30, C.orange, BOLD); },
      async recap() { await clear(svg); for (const [x, t, c, f] of [[270, 'memory', RED, cross], [690, 'ability', C.green, (s, a, b) => tick(s, a, b)]]) { chip(svg, x, 220, t, { size: 44, w: 300, fill: c, ink: '#fff' }); f(svg, x, 350, 26); await wait(900); } T(svg, 480, 100, 'what the score should measure', 32, C.ink, BOLD); },
      async next() { await clear(svg); range(4).forEach(r => range(24).forEach(c => box(svg, 120 + c * 30, 130 + r * 62, 26, 46, [C.blue, C.green, C.purple, C.orange][(r * 24 + c) % 17 % 4], { rx: 5 }))); T(svg, 480, 455, 'one batch', 40, C.ink, BOLD); },
    };
  });

  // ---- the viewer skips a stage; what follows is the chapter's table ----
  const WRONG = ['Nothing to train on.', 'The model learns to produce navigation bars.', 'Capacity is spent modelling junk.', 'Memorisation, wasted compute, and leaked test sets.', 'Benchmark scores measure memory, not ability.', 'The model is lopsided.', 'Compute is wasted on padding.'];
  picture('skip-a-stage', (p, svg) => {
    const g = G(svg), bx = p.frame.appendChild(el('div', 'play', STAGES.map(s => '<button>' + s + '</button>').join(' '))), B = [...bx.querySelectorAll('button')], say = t => { p.caption.innerHTML = '<p>' + t + '</p>'; }; let off = -1;
    bx.style.cssText = 'left:3%;right:3%;top:76%;font:16px system-ui,sans-serif;text-align:center'; B.forEach((b, i) => { b.style.cssText = 'font:600 16px system-ui,sans-serif;min-height:40px;margin:3px'; b.onclick = () => { b.blur(); off = off === i ? -1 : i; draw(); }; });
    function draw() {
      g.textContent = ''; B.forEach((b, i) => { b.setAttribute('aria-pressed', i === off); b.style.background = i === off ? RED : ''; b.style.color = i === off ? '#fff' : ''; }); const has = i => off !== i;
      T(g, 480, 45, 'what reaches the model', 28, C.mute, BOLD); if (!has(0)) { T(g, 480, 220, 'nothing', 60, RED, BOLD); say(WRONG[0]); return; }
      const col = { b: C.blue, g: C.green, o: C.orange, p: C.purple, j: '#b9b09a', t: RED }, kinds = !has(2) ? 'bgojpjbjgjoj' : !has(3) ? 'bppgpppoppbp' : !has(4) ? 'bgotpbgtobpg' : !has(5) ? 'bbbbbbbbbbgb' : 'bbbbggggoopp';
      if (has(6)) { let k = 0; const tok = range(4).flatMap(r => range(24).map(c => [r, c])), n = tok.length; tok.forEach(([r, c]) => { const i = Math.floor(k++ / n * 12); box(g, 122 + c * 30, 85 + r * 72, 26, 50, !has(1) && k % 8 < 3 ? C.gold : col[kinds[i]], { rx: 5 }); }); }
      else [14, 24, 5, 11].forEach((n, r) => range(24).forEach(c => box(g, 122 + c * 30, 85 + r * 72, 26, 50, c < n ? col['bgop'[r]] : C.pale, { rx: 5 })));
      const note = { 1: 'yellow: menus', 2: 'grey: junk', 3: 'purple: the same document again', 4: 'red: text from the tests', 5: 'nearly all of one kind', 6: 'pale: padding' }[off]; T(g, 480, 395, note || 'every stage is in place', 27, off < 0 ? C.green : RED, BOLD);
      say(off < 0 ? 'Press a stage to skip it, and see what goes wrong without it.' : WRONG[off]);
    }
    draw(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
