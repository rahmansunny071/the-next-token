// Pictures for "Where is each token?". The words, the numbers and the two cases of RoPE are from chapter 2, sections 5, 10 and 12.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const all = l => Promise.all(l), rnd = n => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1, LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), HUE = { dog: C.green, bites: C.blue, man: C.purple };
  function strip(par, x, y, colors, seed, n, w) { n = n || 8; w = w || 24; const g = G(par, x, y); range(n).forEach(i => colors.forEach((c, k) => S('rect', { x: (i - n / 2) * w, y: -20, width: w - 2, height: 40, rx: 4, fill: c, opacity: (0.3 + 0.7 * rnd(seed[k] * 7 + i * 3)) * (k ? 0.5 : 1) }, g))); return g; }
  const word = (par, x, y, w, o) => chip(par, x, y, w, Object.assign({ size: 34, stroke: '#cbbf9f', w: 150 }, o || {}));
  // A dial with one arrow. to(d) turns it to d degrees, counted against the clock.
  function dial(par, x, y, r, color, name) {
    const g = G(par, x, y); S('circle', { r, fill: '#fff', opacity: 0.75 }, g); S('circle', { r, fill: 'none', stroke: '#cbbf9f', 'stroke-width': 2 }, g); const a = S('g', {}, g), k = r * 0.86; S('path', { d: 'M0 0H' + (k - 12), stroke: color, 'stroke-width': r > 50 ? 9 : 5, 'stroke-linecap': 'round' }, a); S('path', { d: 'M' + k + ' 0 l-' + r * 0.24 + ' -' + r * 0.13 + ' v' + r * 0.26 + 'z', fill: color }, a); S('circle', { r: r > 50 ? 7 : 4, fill: color }, g); if (name) g.name = T(g, 0, r + 32, name, 24, color, BOLD);
    g.deg = 0; g.set = d => { g.deg = d; a.setAttribute('transform', 'rotate(' + -d + ')'); }; g.to = (d, ms) => { const f = g.deg; return tween(ms || 800, t => g.set(f + (d - f) * t)); }; g.arrow = a; return g;
  }

  picture('order-blind', (p, svg) => {
    const back = G(svg), W = ['dog', 'bites', 'man'].map((w, i) => word(svg, 230 + i * 250, 190, w, { stroke: HUE[w] })), out = [];
    return {
      async score() { for (const [a, b] of [[0, 1], [1, 2], [0, 2]]) { const x = W[a].pos.x, z = W[b].pos.x, h = b - a > 1 ? 150 : 80; const l = line(back, 'M' + x + ' 160 C' + x + ' ' + (160 - h) + ' ' + z + ' ' + (160 - h) + ' ' + z + ' 160', C.orange, 6); await fade(hide(l), 1, 350); } T(back, 480, 268, 'the score sees what they contain', 25, C.mute, BOLD); },
      async shuffle() { back.textContent = ''; W.forEach((w, i) => { const s = strip(svg, w.pos.x, 340, [HUE[['dog', 'bites', 'man'][i]], C.gold], [i + 2, 9]); line(s, 'M0 -122 V-32 m-10 -11 l10 11 l10 -11', C.mute, 4); out.push(s); }); await all(out.map(s => fade(hide(s), 1, 300))); await all([fly(W[0], 730, 190, 1000, { arc: 90 }), fly(W[2], 230, 190, 1000, { arc: -90 }), fly(out[0], 730, 340, 1000), fly(out[2], 230, 340, 1000)]); },
      blend: () => all(out.map(s => pulse(s, 500))),
      async same() { out.forEach(s => fade(s, 0, 250).catch(() => {})); W.forEach(w => fade(w, 0, 250).catch(() => {})); await wait(250); const bag = (x, o) => { const g = G(svg, x, 270); S('path', { d: 'M-150 -90 C-190 60 -170 175 0 175 S190 60 150 -90Z', fill: '#fff', opacity: 0.75 }, g); S('path', { d: 'M-150 -90 C-190 60 -170 175 0 175 S190 60 150 -90Z', fill: 'none', stroke: '#b9a97f', 'stroke-width': 5 }, g); T(g, 0, -125, o.join(' '), 32, C.ink, BOLD); [[-62, 15, 0], [66, 30, 1], [0, 105, 2]].forEach(([a, b, i]) => word(g, a, b, ['dog', 'bites', 'man'][i], { size: 26, w: 110, stroke: HUE[['dog', 'bites', 'man'][i]] })); return hide(g); }; const a = bag(260, ['dog', 'bites', 'man']), b = bag(700, ['man', 'bites', 'dog']); await pop(a, 350); await pop(b, 350); T(svg, 480, 300, '=', 60, C.ink, BOLD); },
    };
  });

  // ---- the table with a row for every position ----
  function table(par, x, y, names, color, base) { const g = G(par, x, y); g.rows = names.map((n, i) => { const r = G(g, 0, i * 46); r.lab = T(r, -112, 8, n, 21, C.ink, Object.assign({}, BOLD, { 'text-anchor': 'end' })); if (n !== '…') strip(r, 0, 0, [color], [base + i], 8, 24); else T(r, 0, 4, '…', 28, C.mute, BOLD); return r; }); return g; }
  picture('position-table', (p, svg) => {
    const tok = table(svg, 240, 150, ['The', 'cat', 'sat', '…'], C.blue, 3); T(tok, 0, -48, 'a row for every token', 24, C.blue, BOLD); const pos = hide(table(svg, 740, 150, ['0', '1', '2', '3', '…', '1,023'], C.orange, 20)); T(pos, 0, -48, 'a row for every position', 24, C.orange, BOLD); let made;
    return {
      table: () => fade(pos, 1, 500), rows: async () => { for (const r of pos.rows) { pulse(r, 400).catch(() => {}); await wait(120); } T(pos, 0, 290, '1,024 rows', 24, C.orange, BOLD); },
      async add() { const low = [pos.rows[4], pos.rows[5], pos.lastChild]; await all([...pos.rows, ...tok.rows, pos.lastChild].map(r => fade(r, low.includes(r) ? 0 : 0.2, 250))); made = G(svg); for (const [i, y] of [[1, 380], [3, 460]]) { const c = word(made, 90, y, 'cat', { size: 24, w: 84 }), a = strip(made, 240, 196, [C.blue], [4]), b = strip(made, 740, 150 + i * 46, [C.orange], [20 + i]); pos.rows[i].setAttribute('opacity', 1); tok.rows[1].setAttribute('opacity', 1); await all([fly(a, 270, y, 600), fly(b, 510, y, 600)]); T(made, 390, y + 9, '+', 32, C.ink, BOLD); T(made, 630, y + 9, '=', 32, C.ink, BOLD); await pop(strip(made, 750, y, [C.blue, C.orange], [4, 20 + i]), 250); T(made, 90, y + 38, 'position ' + i, 18, C.mute, BOLD); } },
      async learned() { made && await fade(made, 0, 250); [...pos.children].forEach(c => c.setAttribute('opacity', 1)); [...tok.rows].forEach(r => r.setAttribute('opacity', 1)); await tween(1600, t => [tok, pos].forEach(g => g.rows.forEach((r, i) => r.querySelectorAll('rect').forEach((c, k) => c.setAttribute('opacity', 0.3 + 0.7 * Math.abs(Math.sin(rnd(i * 9 + k) * 6 + t * 5))))))); },
    };
  });

  picture('table-end', (p, svg) => {
    const t = table(svg, 260, 90, ['0', '1', '…', '1,022', '1,023'], C.orange, 20), q = G(svg);
    return {
      async end() { const g = G(svg, 260, 320); S('rect', { x: -97, y: -20, width: 192, height: 40, rx: 6, fill: 'none', stroke: C.mute, 'stroke-width': 3, 'stroke-dasharray': '9 7' }, g); T(g, -112, 8, '1,024', 21, C.mute, Object.assign({}, BOLD, { 'text-anchor': 'end' })); T(g, 0, 58, 'no row', 26, C.orange, BOLD); await pop(g, 350); },
      async mixed() { const s = G(svg, 700, 0); range(12).forEach(i => S('rect', { x: -110, y: 375 - i * 28, width: 220, height: 22, rx: 6, fill: C.dark, opacity: 0.25 }, s)); T(s, 0, 48, '12 layers', 23, C.mute, BOLD); line(s, 'M0 420 V72 m-12 14 l12 -14 l12 14', C.mute, 5); await fade(hide(s), 1, 300); const a = strip(svg, 260, 90, [C.orange], [20]); await fly(a, 700, 450, 900); a.remove(); await pop(strip(svg, 700, 450, [C.blue, C.orange], [4, 20]), 250); T(svg, 700, 502, 'mixed once, here', 23, C.ink, BOLD); p.s = s; },
      async token() { [...svg.children].forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); p.g = G(svg); p.n = word(p.g, 720, 280, 'token 57', { w: 200, fill: C.orange, ink: '#fff' }); T(p.g, 720, 350, 'what the row says', 23, C.mute, BOLD); await pop(p.n, 350); },
      async back() { const b = word(p.g, 260, 280, 'the other token', { size: 27, w: 250 }); await pop(b, 300); const l = line(p.g, 'M720 240 C720 100 260 100 260 240', C.green, 7); await fade(hide(l), 1, 400); T(p.g, 490, 110, 'how far back?', 32, C.green, BOLD); T(p.g, 490, 440, 'what attention usually wants', 25, C.green, BOLD); },
    };
  });

  // ---- RoPE ----
  picture('rope-turn', (p, svg) => {
    const tags = G(svg), a = G(tags, 300, 200), b = G(tags, 660, 200); hide(a); hide(b); T(svg, 480, 80, 'how the position gets in', 27, C.mute, BOLD); chip(a, 0, 0, 'GPT-2 small', { size: 32, w: 260, fill: C.orange, ink: '#fff' }); T(a, 0, 70, 'adds a learned row', 26, C.ink, BOLD); chip(b, 0, 0, 'later models', { size: 32, w: 260, fill: C.green, ink: '#fff' }); T(b, 0, 70, 'RoPE turns arrows', 26, C.ink, BOLD); let q, k, arc;
    return {
      later: () => pop(b, 350), gpt: () => pop(a, 350),
      async arrows() { [...svg.children].forEach(e => fade(e, 0, 250).catch(() => {})); await wait(260); q = dial(svg, 480, 250, 170, C.orange); q.set(20); k = dial(svg, 480, 250, 170, C.green); [...k.children].slice(0, 2).forEach(e => e.remove()); k.set(75); p.t = [T(svg, 700, 215, 'query', 27, C.orange, LEFT), T(svg, 560, 60, 'key', 27, C.green, LEFT)]; await all([fade(hide(q), 1, 350), fade(hide(k), 1, 350)]); },
      async angle() { const pt = (d, r) => (480 + r * Math.cos(d * Math.PI / 180)) + ' ' + (250 - r * Math.sin(d * Math.PI / 180)); arc = line(svg, 'M' + pt(20, 75) + ' A75 75 0 0 0 ' + pt(75, 75), C.ink, 5); await fade(hide(arc), 1, 300); p.t.push(T(svg, 565, 178, 'angle', 22, C.ink, LEFT)); },
      async turn() { [q, k, arc, ...p.t].forEach(e => fade(e, 0, 250).catch(() => {})); await wait(260); const d = range(3).map(i => { const g = dial(svg, 200 + i * 280, 230, 105, C.orange); T(g, 0, 150, 'position ' + i, 26, C.ink, BOLD); g.w = T(g, 0, 186, '', 23, C.mute, BOLD); return hide(g); }); await all(d.map(g => fade(g, 1, 300))); await wait(900); d[0].w.textContent = 'not turned'; await wait(1300); await d[1].to(40, 600); d[1].w.textContent = 'turned once'; await wait(700); await d[2].to(40, 500); await d[2].to(80, 500); d[2].w.textContent = 'turned twice'; },
    };
  });

  picture('rope-cases', (p, svg) => {
    const X = i => 120 + i * 90, cells = range(9).map(i => { const g = G(svg, X(i), 75); S('rect', { x: -38, y: -28, width: 76, height: 56, rx: 10, fill: '#fff', stroke: '#cbbf9f', 'stroke-width': 2 }, g); T(g, 0, 9, String(i), 26, C.mute, BOLD); return g; }), q = hide(G(svg, X(0), 75)), k = hide(G(svg, X(0), 75));
    [[q, C.orange, 'query'], [k, C.green, 'key']].forEach(([g, c, n]) => { S('rect', { x: -40, y: -30, width: 80, height: 60, rx: 11, fill: 'none', stroke: c, 'stroke-width': 7 }, g); T(g, 0, 60, n, 23, c, BOLD); }); T(svg, 60, 28, 'position', 20, C.mute, LEFT);
    const dq = dial(svg, 250, 300, 110, C.orange), dk = dial(svg, 520, 300, 110, C.green), res = G(svg, 780, 340), S1 = T(res, 0, 20, '', 70, C.ink, BOLD); T(res, 0, -60, 'dot product', 25, C.mute, BOLD); dq.w = T(dq, 0, 150, 'query', 24, C.orange, BOLD); dk.w = T(dk, 0, 150, 'key', 24, C.green, BOLD); hide(res);
    return {
      async first() { put(q, X(1), 75); put(k, X(3), 75); await pop(q, 300); await dq.to(90, 700); dq.w.textContent = 'turned by 90°'; await pop(k, 300); await dk.to(270, 1400); dk.w.textContent = 'turned by 270°'; },
      async dot() { S1.textContent = '−1'; await pop(res, 350); },
      async move() { await all([fly(q, X(6), 75, 2000), fly(k, X(8), 75, 2000), dq.to(540, 2000), dk.to(720, 2000)]); dq.w.textContent = 'turned by 540°'; dk.w.textContent = 'turned by 720°'; }, still: () => pulse(res, 600),
      async far() { const l = line(svg, 'M' + X(6) + ' 162 V178 H' + X(8) + ' V162', C.ink, 5); T(svg, X(7), 203, 'two apart', 22, C.ink, BOLD); await fade(hide(l), 1, 300); },
    };
  });

  picture('rope-clocks', (p, svg) => {
    const row = strip(svg, 480, 90, [C.orange], [5], 10, 60), D = range(5).map(i => { const g = dial(svg, 144 + i * 168, 290, 68, C.orange); return hide(g); }), SP = [1, 0.4, 0.16, 0.06, 0.02], pos = T(svg, 480, 440, '', 28, C.ink, BOLD); let on = false;
    const mark = (i, t) => T(D[i], 0, 108, t, 21, C.ink, BOLD);
    return {
      async pairs() { await all(D.map(async (g, i) => { await wait(i * 130); line(svg, 'M' + (480 + (i * 2 - 4) * 60) + ' 116 L' + g.pos.x + ' 212', '#cbbf9f', 4); await pop(g, 300); })); },
      async run() { if (on) return; on = true; for (let n = 1; n <= 14; n++) { pos.textContent = 'position ' + n; await all(D.map((g, i) => g.to(n * SP[i] * 57.3, 330))); await wait(170); } },
      async fast() { mark(0, 'fast'); await pulse(D[0], 600); }, async slow() { mark(4, 'slow'); await pulse(D[4], 600); },
    };
  });

  picture('rope-layers', (p, svg) => {
    const L = range(4).map(i => { const y = 420 - i * 105, g = G(svg, 480, y); S('rect', { x: -400, y: -44, width: 800, height: 88, rx: 16, fill: '#fff', opacity: 0.7 }, g); T(g, -380, 8, 'layer ' + (i + 1), 23, C.mute, LEFT); return g; }), D = [], V = []; T(svg, 480, 38, '⋮', 34, C.mute, BOLD);
    return {
      async layers() { for (const [i, g] of L.entries()) { for (const [x, c, n] of [[-190, C.orange, 'query'], [30, C.green, 'key']]) { const d = dial(g, x, 0, 34, c); T(g, x + 48, 8, n, 22, c, LEFT); D.push(d); d.to(70 + 60 * (c === C.green), 900).catch(() => {}); } await wait(260); } },
      async values() { for (const g of L) { const d = dial(g, 230, 0, 34, C.purple); T(g, 278, 8, 'value', 22, C.purple, LEFT); V.push(d); pop(d, 300).catch(() => {}); await wait(120); } D.forEach(d => d.to(d.deg + 45, 900).catch(() => {})); await wait(900); },
      formula: () => all(D.map(d => pulse(d, 600))),
      async again() { svg.textContent = ''; const W = ['dog', 'bites', 'man'].map((w, i) => word(svg, 230 + i * 250, 250, w, { stroke: HUE[w] })); await wait(900); await all([fly(W[0], 730, 250, 1100, { arc: 100 }), fly(W[2], 230, 250, 1100, { arc: -100 })]); p.W = W; },
      async next() { svg.textContent = ''; const s = [C.green, C.blue, C.purple].map((c, i) => strip(svg, 200 + i * 280, 130, [c], [i + 2])); await wait(700); await all(s.map(e => fly(e, 480, 290, 900))); s.forEach(e => e.remove()); await pop(strip(svg, 480, 290, [C.green, C.purple], [2, 4], 8, 34), 300); T(svg, 480, 350, 'a blend', 27, C.ink, BOLD); await pop(T(G(svg, 480, 455), 0, 0, '?', 74, C.orange, BOLD).parentNode, 300); await wait(700); },
    };
  });

  // ---- a query and a key that you move, with GPT-2's table or with RoPE ----
  picture('position-yourself', (p, svg) => {
    const g = G(svg), box = p.frame.appendChild(el('div', 'play', '<button>GPT-2 small: a table</button><button>Later models: RoPE</button><br><label>Query at position <input type="range" min="0" max="1030" value="1"></label> <label>Key after <input type="range" min="0" max="8" value="2"></label> <label>Angle for one position <input type="range" min="10" max="90" step="10" value="90"></label>')), B = [...box.querySelectorAll('button')], I = [...box.querySelectorAll('input')];
    let rope = false; const say = t => { p.caption.innerHTML = '<p>' + t + '</p>'; }, F = n => n.toLocaleString('en-US'); box.style.cssText = 'left:4%;right:4%;top:73%;font:16px system-ui,sans-serif;line-height:1.9';
    B.forEach((b, i) => { b.style.cssText = 'font:600 17px system-ui,sans-serif;min-height:44px'; b.onclick = () => { b.blur(); rope = !!i; draw(); }; }); I.forEach(i => { i.style.cssText = 'vertical-align:middle;width:130px;min-height:28px'; i.oninput = draw; });
    function draw() {
      const m = +I[0].value, n = m + +I[1].value, th = +I[2].value; g.textContent = ''; B.forEach((b, i) => b.classList.toggle('primary', !!i === rope)); I[2].parentNode.style.visibility = rope ? 'visible' : 'hidden';
      if (rope) { const dot = Math.cos((n - m) * th * Math.PI / 180); [[230, C.orange, 'query', m], [500, C.green, 'key', n]].forEach(([x, c, w, at]) => { const d = dial(g, x, 160, 100, c); d.set(at * th % 360); T(g, x, 300, w + ', position ' + F(at), 24, c, BOLD); T(g, x, 332, 'turned by ' + F(at * th) + '°', 21, C.mute, BOLD); }); T(g, 780, 120, 'dot product', 25, C.mute, BOLD); T(g, 780, 195, (Math.abs(dot) < 0.005 ? 0 : dot).toFixed(2).replace('-', '−'), 62, C.ink, BOLD); say('Move the query, and the key moves with it. Both arrows turn, and the dot product stays. Only the distance or the angle changes it.'); }
      else { [[100, C.orange, 'query', m], [240, C.green, 'key', n]].forEach(([y, c, w, at]) => { T(g, 70, y + 8, w + ', position ' + F(at), 25, c, LEFT); if (at < 1024) { strip(g, 620, y, [C.orange], [at + 20], 14, 34); T(g, 620, y + 52, 'row ' + F(at) + ' of the table is added', 22, C.mute, BOLD); } else { S('rect', { x: 382, y: y - 20, width: 474, height: 40, rx: 6, fill: 'none', stroke: C.mute, 'stroke-width': 3, 'stroke-dasharray': '9 7' }, g); T(g, 620, y + 9, 'no row', 25, C.orange, BOLD); } }); say(n > 1023 ? 'The table ends at position 1,023. There is no row for this one.' : 'Each position has its own learned row. Move the query to the end of the table, or switch to RoPE.'); }
    }
    draw(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
