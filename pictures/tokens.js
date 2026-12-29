// Pictures for "Where the pieces come from". The texts, merges and numbers are from chapter 1, sections 3 to 5.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, machine, tween, loop, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net;
  const all = l => Promise.all(l), LOOK = { th: C.gold, the: C.green, ug: C.gold, hug: C.green, pug: C.orange };

  // A symbol: its letters in one box. A space is a small dashed box, as in the opening.
  function sym(par, x, y, t, size, fill) {
    const g = G(par, x, y), cw = size * 0.64, h = size * 1.5; fill = fill || LOOK[t] || C.paper; g.t = t; g.w = t.length * cw + size * 0.5; g.h = h;
    g.rect = S('rect', { x: -g.w / 2, y: -h / 2, width: g.w, height: h, rx: size * 0.26, fill, stroke: '#cbbf9f', 'stroke-width': 3 }, g);
    const ink = [C.green, C.orange, C.dark, C.blue].includes(fill) ? '#fff' : C.ink;
    [...t].forEach((c, i) => { const cx = (i - (t.length - 1) / 2) * cw; if (c === ' ') S('rect', { x: cx - cw * 0.36, y: -size * 0.36, width: cw * 0.72, height: size * 0.72, rx: 4, fill: 'none', stroke: ink === '#fff' ? '#fff' : C.mute, 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, g); else T(g, cx, size * 0.34, c, size, ink, { 'font-weight': 600 }); });
    return g;
  }
  // A row of symbols. o.left: x is the left end, not the middle.
  function strip(par, x, y, syms, o) {
    o = Object.assign({ size: 32, gap: 8 }, o); const s = { g: G(par), boxes: [] };
    const places = list => { let at = o.left ? x : x - (list.reduce((n, b) => n + b.w, 0) + o.gap * (list.length - 1)) / 2; return list.map(b => { const c = at + b.w / 2; at += b.w + o.gap; return c; }); };
    s.boxes = syms.map(t => sym(s.g, 0, y, t, o.size, o.fill)); s.set = () => places(s.boxes).forEach((c, i) => put(s.boxes[i], c, y)); s.set();
    s.pairs = (a, b) => { const r = []; for (let i = 0; i + 1 < s.boxes.length; i++) if (s.boxes[i].t === a && s.boxes[i + 1].t === b) { r.push([s.boxes[i], s.boxes[i + 1]]); i++; } return r; };
    s.mark = (a, b, color) => { const hit = s.pairs(a, b).flat(); hit.forEach(e => { e.rect.setAttribute('stroke', color || C.orange); e.rect.setAttribute('stroke-width', 5); }); return all(hit.map(e => pulse(e, 450))); };
    s.clear = () => s.boxes.forEach(e => { e.rect.setAttribute('stroke', '#cbbf9f'); e.rect.setAttribute('stroke-width', 3); });
    s.merge = async (a, b, ms) => {
      const hits = s.pairs(a, b); if (!hits.length) return; ms = ms == null ? 600 : ms; s.clear(); const next = [], born = [];
      for (let i = 0; i < s.boxes.length; i++) { const h = hits.find(q => q[0] === s.boxes[i]); if (!h) { next.push(s.boxes[i]); continue; } const n = sym(s.g, (h[0].pos.x + h[1].pos.x) / 2, y, a + b, o.size); hide(n); next.push(n); born.push([n, h]); i++; }
      s.boxes = next; const to = places(next);
      if (!ms) { born.forEach(([n, h]) => { h.forEach(e => e.remove()); n.op = 1; n.setAttribute('opacity', 1); }); return s.set(); }
      await all(born.map(([n, h]) => all(h.map((e, k) => fly(e, n.pos.x + (k ? 1 : -1) * e.w / 3, y, ms * 0.4)))));
      born.forEach(([n, h]) => { h.forEach(e => e.remove()); n.op = 1; n.setAttribute('opacity', 1); }); await all(next.map((e, i) => fly(e, to[i], y, ms * 0.6))); await all(born.map(([n]) => pulse(n, 350)));
    };
    return s;
  }
  // An entry of the vocabulary: an id and what it stands for.
  function entry(par, x, y, id, t, size) { const g = G(par, x, y), n = T(g, 0, size * 0.35, id + ' =', size, C.ink, BOLD), w = n.getComputedTextLength(), b = sym(g, 0, 0, t, size * 1.05), all = w + 10 + b.w; n.setAttribute('x', -all / 2 + w / 2); put(b, all / 2 - b.w / 2, 0); g.w = all; return g; }

  PLAY.film.tokens = { sym, strip };                                      // used again by table.js

  // ---- "the cat in the hat": two merges ----
  picture('neighbours', (p, svg) => {
    const s = strip(svg, 480, 190, [...'the cat in the hat'], { size: 34, gap: 13 }), under = G(svg), low = G(svg); let n = 0;
    return {
      pair: async () => { await s.mark('t', 'h'); await wait(600); s.clear(); },
      async bytes() { for (const [i, b] of [116, 104, 101, 32, 99, 97, 116].entries()) await pop(T(G(under, s.boxes[i].pos.x, 262), 0, 0, String(b), 21, C.dark, BOLD).parentNode, 130); T(under, s.boxes[7].pos.x, 262, '…', 26, C.dark, BOLD); },
      async vocab() { const g = hide(G(low)); S('rect', { x: 90, y: 345, width: 780, height: 130, rx: 18, fill: '#fff', opacity: 0.6 }, g); T(g, 480, 378, 'vocabulary', 22, C.mute, BOLD); await fade(g, 1, 300); await pop(chip(low, 240, 428, '0 to 255: the bytes', { fill: C.dark, ink: '#fff', size: 24 }), 300); },
      async sweep() { fade(under, 0, 300).catch(() => {}); const f = S('rect', { y: 157, width: 90, height: 66, rx: 14, fill: 'none', stroke: C.orange, 'stroke-width': 6 }, svg), b = s.boxes; for (let i = 0; i + 1 < b.length; i++) { const x = b[i].pos.x - b[i].w / 2 - 5; f.setAttribute('x', x); f.setAttribute('width', b[i + 1].pos.x + b[i + 1].w / 2 + 5 - x); await wait(170); } await fade(f, 0, 200); },
      async th() { await s.mark('t', 'h'); const c = chip(svg, 480, 90, '"t" then "h": 2 times', { size: 24, fill: C.paper }); await pop(c, 300); p.note = c; },
      async merge(a, b, id) { if (p.note) { p.note.remove(); p.note = null; } if (n) { await s.mark(a, b); await wait(200); } await s.merge(a, b, 800); await pop(entry(low, 510 + 190 * n++, 428, id, a + b, 27), 350); },
    };
  });

  // ---- how finely a word is cut, for three kinds of word, and the dial that sets it ----
  picture('dial', (p, svg) => {
    const N = 8, W = 62, X0 = 370, cuts = { common: [], less: [3, 6], never: [2, 3, 5, 6, 7], every: [1, 2, 3, 4, 5, 6, 7] }, row = (y, name, color) => {
      T(svg, 335, y + 8, name, 23, C.ink, { 'text-anchor': 'end', 'font-weight': 600 }); const cells = Array.from({ length: N }, (_, i) => S('rect', { y: y - 27, height: 54, fill: color }, svg)); let open = Array(N + 1).fill(1);
      const draw = () => cells.forEach((c, i) => { const l = i ? open[i] * 5 : 0, r = i < N - 1 ? open[i + 1] * 5 : 0; c.setAttribute('x', X0 + i * W + l - (l ? 0 : 0.5)); c.setAttribute('width', W - l - r + 1); }); draw();
      return { cut: (which, ms) => { const from = open.slice(), to = open.map((_, i) => (cuts[which].includes(i) ? 1 : 0)); return tween(ms || 700, k => { open = from.map((v, i) => v + (to[i] - v) * k); draw(); }); } };
    };
    const R = [row(85, 'a common word', C.green), row(175, 'a less common word', C.blue), row(265, 'never seen before', C.purple)], g = G(svg), knob = G(svg, 610, 400);
    S('rect', { x: 370, y: 393, width: 496, height: 14, rx: 7, fill: '#cbbf9f' }, g); S('circle', { r: 20, fill: C.orange, stroke: '#fff', 'stroke-width': 4 }, knob); T(g, 335, 408, 'merges', 23, C.ink, { 'text-anchor': 'end', 'font-weight': 600 }); T(g, 370, 455, 'none', 22, C.mute); T(g, 866, 455, 'unlimited', 22, C.mute);
    return {
      common: () => R[0].cut('common'), less: () => R[1].cut('less'), never: () => R[2].cut('never'), raw: () => R[2].cut('every'),
      none: () => all([fly(knob, 370, 400, 900), ...R.map(r => r.cut('every', 900))]), unlimited: () => all([fly(knob, 850, 400, 1300), ...R.map(r => r.cut('common', 1300))]),
    };
  });

  // ---- a space as its own token, attached to a word, or thrown away ----
  picture('spaces', (p, svg) => {
    const one = G(svg), words = ['the', 'cat', 'sat', 'on', 'the', 'mat'], s = strip(one, 480, 200, words.flatMap((w, i) => (i ? [' ', w] : [w])), { size: 38, gap: 9, fill: C.paper }), n = T(G(one, 480, 370), 0, 0, '', 66, C.ink, BOLD), two = G(svg), three = G(svg);
    const say = async t => { n.textContent = t; await pop(n.parentNode, 350); }; let a, b, note;
    return {
      async eleven() { all(s.boxes.filter(e => e.t === ' ').map(e => { e.rect.setAttribute('fill', C.gold); return pulse(e, 600); })).catch(() => {}); await say('11 tokens'); },
      async attach() { for (const w of [...new Set(words.slice(1))]) await s.merge(' ', w, 330); await say('6 tokens'); },
      async apart() { await fade(one, 0, 300); a = strip(two, 270, 180, ['a', 'part'], { size: 56, gap: 10 }); b = strip(two, 690, 180, ['a', ' ', 'part'], { size: 56, gap: 10 }); hide(two); T(two, 270, 90, '"apart"', 28, C.mute, BOLD); T(two, 690, 90, '"a part"', 28, C.mute, BOLD); await fade(two, 1, 300); },
      async drop() { const e = b.boxes[1]; await fly(e, e.pos.x, 460, 600); await fade(e, 0, 200); e.remove(); b.boxes.splice(1, 1); const [l, r] = b.boxes; await all([fly(l, a.boxes[0].pos.x + 420, 180, 400), fly(r, a.boxes[1].pos.x + 420, 180, 400)]); },
      async same() { note = chip(two, 480, 330, 'the same', { size: 32, fill: C.orange, ink: '#fff' }); await pop(note, 350); },
      async keep() { await fade(note, 0, 200); b.g.remove(); b = strip(two, 690, 180, ['a', ' part'], { size: 56, gap: 10 }); await pulse(b.boxes[1], 600); await pop(chip(two, 480, 330, 'different', { size: 32, fill: C.green, ink: '#fff' }), 350); },
      async quirk() { await fade(two, 0, 250); [[290, ' the', C.blue], [670, 'the', C.green]].forEach(([x, t, c]) => { const g = sym(three, x, 170, t, 74, c); hide(g); pop(g, 450).catch(() => {}); }); await wait(500); },
      async unrelated() { for (const [x, t, c] of [[290, 'one id', C.blue], [670, 'another id', C.green]]) { S('path', { d: 'M' + x + ' 245 V310 m-11 -13 l11 13 l11 -13', fill: 'none', stroke: c, 'stroke-width': 5 }, three); await pop(chip(three, x, 355, t, { size: 29, stroke: c }), 300); } },
    };
  });

  // ---- the small corpus: its chunks, and the table they go into ----
  const CHUNKS = [['hug', 1], [' hug', 2], [' pug', 2], [' bun', 1]], TEXT = ['hug', ' hug', ' hug', ' pug', ' pug', ' bun'];
  picture('chunks', (p, svg) => {
    const s = strip(svg, 480, 110, [...TEXT.join('')], { size: 30, gap: 5 }), box = G(svg); let list = [];
    const Y = i => 236 + i * 76, spot = t => CHUNKS.findIndex(c => c[0] === t);
    return {
      async cut() { const xs = s.boxes.map(b => b.pos.x); let i = 0, moves = []; TEXT.forEach((t, k) => { [...t].forEach(() => { moves.push(fly(s.boxes[i], xs[i] + (k - 2.5) * 6, 110, 600)); i++; }); }); await all(moves); let x = 0; i = 0; list = TEXT.map(t => { const own = s.boxes.slice(i, i += t.length), g = sym(box, (own[0].pos.x + own[own.length - 1].pos.x) / 2, 110, t, 36, C.paper); hide(g); return g; }); await all([fade(s.g, 0, 350), ...list.map(g => fade(g, 1, 350))]); },
      front: () => all(list.slice(1).map(g => pulse(g, 600))),
      async table() { T(svg, 400, 184, 'chunk', 21, C.mute, BOLD); T(svg, 570, 184, 'count', 21, C.mute, BOLD); const n = {}; for (const g of list) { const r = spot(g.t); await fly(g, 400, Y(r), 420); n[r] ? (n[r].textContent = '2', g.remove()) : (n[r] = T(svg, 570, Y(r) + 12, '1', 34, C.ink, BOLD)); } p.one = list[0]; },
      async first() { const g = p.one || list[0]; if (!g) return; g.rect.setAttribute('stroke', C.orange); g.rect.setAttribute('stroke-width', 6); await pulse(g, 700); },
      async inside() { const f = CHUNKS.map((_, i) => hide(S('rect', { x: 318, y: Y(i) - 36, width: 164, height: 72, rx: 14, fill: 'none', stroke: C.green, 'stroke-width': 5 }, svg))); for (const e of f) await fade(e, 1, 220); },
    };
  });

  // The table of chunks as symbols, with the pair counts beside it and what has been learned under it.
  function bench(par, done) {
    const Y = i => 95 + i * 78, b = { learned: 0, side: null }, side = G(par), low = G(par); T(par, 80, 45, 'count', 21, C.mute, BOLD); T(par, 230, 45, 'chunk', 21, C.mute, BOLD); T(par, 690, 45, 'pairs', 21, C.mute, BOLD);
    b.rows = CHUNKS.map(([t, n], i) => { T(par, 80, Y(i) + 12, String(n), 34, C.ink, BOLD); return Object.assign(strip(par, 140, Y(i), [...t], { size: 38, gap: 7, left: true }), { n }); });
    b.mark = (x, y, c) => all(b.rows.map(r => r.mark(x, y, c))); b.clear = () => b.rows.forEach(r => r.clear()); let k = 0;
    b.wipe = () => { side.textContent = ''; k = 0; b.lines = []; b.clear(); }; b.lines = [];
    b.count = (x, y) => b.rows.map(r => r.pairs(x, y).length * r.n).filter(v => v);
    b.tally = async (x, y, o) => { o = o || {}; const g = G(side, 0, Y(k++)), n = b.count(x, y), s = strip(g, 545, 0, [x, y], { size: 34, gap: 7, left: true }); b.lines.push({ g, s, x, y }); if (o.dim) g.setAttribute('opacity', 0.5); T(g, 860, 13, (o.sum ? n.join(' + ') + ' = ' : '') + n.reduce((q, v) => q + v, 0), 34, C.ink, Object.assign({ 'text-anchor': 'end' }, BOLD)); await fade(hide(g), o.dim ? 0.5 : 1, 300); };
    b.learn = (id, t) => pop(entry(low, 170 + 270 * b.learned++, 468, id, t, 32), 350);
    b.merge = async (x, y, id, ms) => { await all([...b.rows.map(r => r.merge(x, y, ms)), b.learn(id, x + y)]); await wait(500); };
    S('rect', { x: 40, y: 422, width: 880, height: 92, rx: 18, fill: '#fff', opacity: 0.6 }, low); T(low, 480, 412, 'new ids', 21, C.mute, BOLD); (done || []).forEach(([x, y, id]) => { b.rows.forEach(r => r.merge(x, y, 0)); entry(low, 170 + 270 * b.learned++, 468, id, x + y, 32); });
    return b;
  }
  picture('hand', (p, svg) => {
    const b = bench(svg);
    return {
      async tally(x, y) { const first = x === 'u'; if (!first) b.clear(); await all([b.mark(x, y, first ? C.orange : C.blue), b.tally(x, y, { sum: first })]); },
      async merge(x, y, id) { b.clear(); await b.mark(x, y); await b.merge(x, y, id); },
      async recount() { b.wipe(); await all([b.mark('h', 'ug'), b.tally('h', 'ug')]); await wait(1300); for (const q of [[' ', 'h'], [' ', 'p'], ['p', 'ug']]) await b.tally(...q, { dim: true }); },
    };
  });
  picture('tie', (p, svg) => {
    const b = bench(svg, [['u', 'g', 256], ['h', 'ug', 257]]);
    return {
      async three() { for (const q of [[' ', 'hug'], [' ', 'p'], ['p', 'ug']]) await b.tally(...q); },
      async rule() { await pop(chip(svg, 690, 345, 'the greatest pieces win', { size: 25, fill: C.dark, ink: '#fff' }), 350); },
      async left() { for (const l of b.lines) { const e = l.s.boxes[0]; e.rect.setAttribute('stroke', C.blue); e.rect.setAttribute('stroke-width', 6); await pulse(e, 420); } },
      async wins() { b.lines.forEach((l, i) => { if (i < 2) fade(l.g, 0.35, 300).catch(() => {}); }); const e = b.lines[2].s.boxes[0]; e.rect.setAttribute('stroke', C.orange); await pulse(e, 500); },
      async merge(x, y, id) { await b.mark(x, y); await b.merge(x, y, id); },
    };
  });

  // ---- what training returns ----
  picture('returns', (p, svg) => {
    const g = G(svg), L = [['u', 'g'], ['h', 'ug'], ['p', 'ug']], V = G(g), M = G(g), end = G(svg), panel = (par, x, t) => { S('rect', { x, y: 50, width: 390, height: 400, rx: 22, fill: '#fff', opacity: 0.65 }, par); T(par, x + 195, 98, t, 26, C.ink, BOLD); }; panel(V, 60, 'vocabulary'); panel(M, 510, 'merges, in order');
    return {
      async vocab() { const c = chip(V, 255, 155, '0 to 255: the bytes', { fill: C.dark, ink: '#fff', size: 25 }); await pop(c, 300); for (const [i, l] of L.entries()) await pop(entry(V, 255, 235 + i * 78, 256 + i, l.join(''), 34), 300); },
      async merges() { for (const [i, l] of L.entries()) { const r = G(M, 0, 0); T(r, 570, 172 + i * 100, i + 1 + '.', 32, C.mute, BOLD); strip(r, 625, 160 + i * 100, l, { size: 36, gap: 8, left: true }); await fade(hide(r), 1, 300); } },
      async order() { const a = S('path', { fill: 'none', stroke: C.orange, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, M); await tween(700, k => a.setAttribute('d', 'M855 140 V' + (140 + 240 * k) + ' m-13 -15 l13 15 l13 -15')); await pop(chip(M, 705, 450, 'the tokenizer', { fill: C.orange, ink: '#fff', size: 28 }), 350); },
      // the 256 bytes, all of them tokens
      async all() { await fade(g, 0, 300); const c = []; for (let i = 0; i < 256; i++) c.push(S('rect', { x: 176 + (i % 32) * 19, y: 170 + Math.floor(i / 32) * 27, width: 16, height: 23, rx: 4, fill: '#c9bfa5' }, end)); T(end, 480, 130, '256 bytes', 34, C.ink, BOLD); await tween(1600, k => c.forEach((e, i) => { if (i <= k * 255) e.setAttribute('fill', C.green); })); await pop(chip(end, 480, 440, 'every one is a token', { size: 28, fill: C.green, ink: '#fff' }), 350); },
      async model() { await fade(end, 0, 300); await fade(g, 0, 10); const q = G(svg), m = hide(machine(q, 640, 270, 1.3)); await fade(m, 1, 300); const c = entry(q, 200, 270, 257, 'hug', 46), n = chip(q, 200, 270, '257', { size: 44, fill: C.gold }); hide(n); await wait(700); await all([fade(c, 0, 400), fade(n, 1, 400)]); await fly(n, 410, 270, 900); await pop(T(G(q, 860, 180), 0, 0, '?', 100, C.orange, BOLD).parentNode, 350); await wait(1200); },
    };
  });

  // ---- three merges on the same corpus, by the viewer ----
  picture('bpe', (p, svg) => {
    let b, picks, round; const box = p.frame.appendChild(el('div', 'play')); box.style.cssText = 'left:53%;right:3%;top:11%;display:grid;grid-template-columns:1fr 1fr;gap:10px';
    const say = t => { p.caption.innerHTML = '<p>' + t + '</p>'; }, name = t => t.replace(' ', '<span style="display:inline-block;width:.6em;height:.8em;border:2px dashed currentColor;border-radius:3px;vertical-align:-.08em;opacity:.7;margin:0 .15em"></span>'), total = (x, y) => b.count(x, y).reduce((q, v) => q + v, 0);
    const greater = (a, c) => (a[0] === c[0] ? a[1] > c[1] : a[0] > c[0]);          // by the bytes the pieces stand for
    function offer() {
      picks = []; b.rows.forEach(r => r.boxes.forEach((e, i) => { const n = r.boxes[i + 1]; if (n && !picks.some(q => q[0] === e.t && q[1] === n.t)) picks.push([e.t, n.t]); })); box.textContent = '';
      picks.forEach(q => { const e = box.appendChild(el('button', '', name(q[0]) + ' + ' + name(q[1]))); e.style.cssText = 'font:600 20px system-ui,sans-serif;min-height:48px'; e.onclick = () => { e.blur(); choose(q); }; });
    }
    async function choose(q) {
      if (!picks) return; const n = total(...q), top = Math.max(...picks.map(o => total(...o))), tied = picks.filter(o => total(...o) === top), best = tied.reduce((a, c) => (greater(c, a) ? c : a));
      b.clear(); b.mark(...q).catch(() => {});
      if (n < top) return say('That pair has ' + n + '. Another pair has more.');
      if (q !== best) return say('That pair has ' + n + ', and it is tied. Compare the left pieces: which is greatest?');
      picks = null; box.querySelectorAll('button').forEach(e => { e.disabled = true; }); say('Yes, that pair has ' + n + '. It becomes id ' + (256 + round) + '.'); await wait(500); await b.merge(q[0], q[1], 256 + round); round++;
      if (round < 3) return offer();
      box.textContent = ''; const e = box.appendChild(el('button', 'primary', 'Start again')); e.style.cssText = 'font:600 20px system-ui,sans-serif;min-height:48px;grid-column:1/3'; e.onclick = start; say('Three merges: "ug", "hug" and "pug".');
    }
    function start() { svg.textContent = ''; b = bench(svg); round = 0; offer(); say('Pick the pair with the highest count. Each chunk counts as often as the number beside it.'); }
    start(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
