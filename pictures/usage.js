// Pictures for "What the pieces do to a model in use". Every cut is made here by the three merges of chapter 1, section 5.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, machine, tween, loop, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { sym, strip } = PLAY.film.tokens;
  const all = l => Promise.all(l), MERGES = [['u', 'g'], ['h', 'ug'], ['p', 'ug']], ID = { ug: 256, hug: 257, pug: 258 };
  // The tokens of a text: cut into chunks, then the merges in order, inside each chunk.
  const chunks = t => t.match(/ ?[^ ]+| +/g) || [], bytesOf = c => [...new TextEncoder().encode(c)];
  const tokens = t => chunks(t).flatMap(c => { let l = [...c].flatMap(ch => { const b = bytesOf(ch); return b.length > 1 ? b.map(n => ({ b: n })) : [ch]; }); MERGES.forEach(([x, y]) => { const o = []; for (let i = 0; i < l.length; i++) if (l[i] === x && l[i + 1] === y) { o.push(x + y); i++; } else o.push(l[i]); l = o; }); return l; });
  const line = (par, d, color, w) => S('path', { d, fill: 'none', stroke: color, 'stroke-width': w || 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, par), down = (par, x, y, n, c) => line(par, 'M' + x + ' ' + y + ' v' + n + ' m-11 -13 l11 13 l11 -13', c || C.mute, 5);
  const idOf = t => ID[t] || bytesOf(t)[0], ask = (par, x, y) => pop(T(G(par, x, y), 0, 0, '?', 100, C.orange, BOLD).parentNode, 350);

  // ---- the merges are replayed on a new text ----
  picture('replay', (p, svg) => {
    const TEXT = 'hug pug bun', cut = chunks(TEXT), s = [strip(svg, 480, 150, [...TEXT], { size: 46, gap: 8 })], low = G(svg); let parts = null;
    const cards = MERGES.map((m, i) => { const g = G(low, 210 + i * 270, 445); S('rect', { x: -115, y: -42, width: 230, height: 84, rx: 16, fill: '#fff', opacity: 0.7 }, g); g.frame = S('rect', { x: -115, y: -42, width: 230, height: 84, rx: 16, fill: 'none', stroke: 'none', 'stroke-width': 6 }, g); T(g, -84, 12, i + 1 + '.', 30, C.mute, BOLD); strip(g, 18, 0, m, { size: 34, gap: 8 }); return g; });
    return {
      async chunks() { parts = G(svg); const xs = [165, 460, 785], made = cut.map((c, i) => strip(parts, xs[i], 150, [...c], { size: 46, gap: 8 })); hide(parts); await all([fade(s[0].g, 0, 350), fade(parts, 1, 350)]); p.made = made; },
      async order() { for (const c of cards) await pulse(c, 420); },
      async merge(i) { cards.forEach((c, k) => c.frame.setAttribute('stroke', k === +i ? C.orange : 'none')); await all(p.made.map(m => m.merge(...MERGES[i], 650))); },
      async count() { cards.forEach(c => c.frame.setAttribute('stroke', 'none')); const n = tokens(TEXT).length; await pop(T(G(svg, 300, 310), 0, 0, cut.length + ' words', 46, C.mute, BOLD).parentNode, 350); await pop(T(G(svg, 660, 310), 0, 0, n + ' tokens', 46, C.orange, BOLD).parentNode, 350); await wait(900); },
    };
  });

  // ---- 10 words, and the tokens they need ----
  picture('per-word', (p, svg) => {
    const cell = (y, i, w, c, g) => S('rect', { x: 250 + i * 34, y: y - 22, width: w, height: 44, rx: 7, fill: c }, g || svg), label = (y, t) => T(svg, 225, y + 9, t, 25, C.ink, Object.assign({ 'text-anchor': 'end' }, BOLD)); label(110, 'words'); for (let i = 0; i < 10; i++) cell(110, i, 29, C.dark);
    const grow = async (y, n, c, ms) => { const l = Array.from({ length: n }, (_, i) => hide(cell(y, i, 29, i < 10 ? c : C.orange))); await tween(ms, k => l.forEach((e, i) => { if (i <= k * n) e.setAttribute('opacity', 1); })); };
    return {
      async english() { label(220, 'English'); await grow(220, 13, C.green, 900); await pop(chip(svg, 810, 220, '1.3 per word', { size: 25, fill: C.green, ink: '#fff' }), 350); },
      async higher() { label(330, 'code, JSON'); const g = S('rect', { x: 250, y: 308, width: 0, height: 44, rx: 7, fill: C.blue }, svg); await tween(1100, k => g.setAttribute('width', 610 * k)); const a = line(svg, 'M872 330 h45 m-15 -14 l15 14 l-15 14', C.blue, 8); await fade(hide(a), 1, 250); },
      async measure() { const g = hide(G(svg, 480, 452)); S('path', { d: 'M-230 -28 H230 V28 H-230 Z', fill: C.gold }, g); for (let i = 0; i <= 20; i++) S('path', { d: 'M' + (-230 + i * 23) + ' -28 v' + (i % 5 ? 14 : 24), stroke: C.ink, 'stroke-width': 3 }, g); T(g, 0, 22, 'measure tokens', 22, C.ink, BOLD); await fade(g, 1, 200); await pulse(g, 500); },
    };
  });

  // ---- a word that was rare in training stays in pieces; some characters start as several bytes ----
  picture('rare-script', (p, svg) => {
    const g = G(svg), a = strip(g, 270, 210, [...' hug'], { size: 50, gap: 9 }), b = strip(g, 690, 210, [...' bun'], { size: 50, gap: 9 }); T(g, 270, 110, '" hug", 2 times', 25, C.mute, BOLD); T(g, 690, 110, '" bun", 1 time', 25, C.mute, BOLD); T(g, 480, 50, 'in the training text', 25, C.ink, BOLD);
    const two = G(svg);
    return {
      async bun() { await a.merge('u', 'g', 500); await a.merge('h', 'ug', 500); await pop(chip(g, 270, 330, tokens(' hug').length + ' tokens', { size: 28, fill: C.green, ink: '#fff' }), 300); all(b.boxes.map(e => pulse(e, 500))).catch(() => {}); await pop(chip(g, 690, 330, tokens(' bun').length + ' tokens', { size: 28, fill: C.orange, ink: '#fff' }), 300); },
      async script() { await fade(g, 0, 300); T(two, 480, 60, 'characters, and their bytes', 26, C.ink, BOLD); ['e', '字', '🙂'].forEach((c, i) => { const q = G(two, 200, 160 + i * 125); S('rect', { x: -42, y: -42, width: 84, height: 84, rx: 14, fill: C.paper, stroke: '#cbbf9f', 'stroke-width': 3 }, q); T(q, 0, 18, c, 50, C.ink); line(q, 'M62 0 h66 m-13 -11 l13 11 l-13 11', C.mute, 5); }); await fade(hide(two), 1, 300); await pop(chip(two, 420, 160, bytesOf('e')[0] + '', { size: 28, fill: C.dark, ink: '#7fd3bd', w: 90 }), 250); },
      async bytes() { for (const [i, c] of ['字', '🙂'].entries()) { const n = bytesOf(c); for (const [k, v] of n.entries()) await pop(chip(two, 420 + k * 108, 285 + i * 125, String(v), { size: 28, fill: C.dark, ink: '#7fd3bd', w: 90 }), 220); await wait(900); } },
      async cost() { await fade(two, 0, 300); const g3 = G(svg), W = 230; T(g3, 480, 70, 'the same content', 27, C.ink, BOLD); T(g3, 60, 165, 'common in the training text', 21, C.ink, { 'text-anchor': 'start', 'font-weight': 600 }); S('rect', { x: 60, y: 182, width: W, height: 56, rx: 10, fill: C.green }, g3); T(g3, 60, 315, 'rare in the training text', 21, C.ink, { 'text-anchor': 'start', 'font-weight': 600 }); const b2 = S('rect', { x: 60, y: 332, width: W, height: 56, rx: 10, fill: C.orange }, g3), t = T(g3, 0, 369, '2 to 3 times', 26, C.ink, BOLD); hide(t); await fade(hide(g3), 1, 250); await tween(1400, k => b2.setAttribute('width', W * (1 + k))); const more = S('rect', { x: 60 + 2 * W, y: 332, width: 0, height: 56, rx: 10, fill: C.orange, opacity: 0.45 }, g3); await tween(700, k => more.setAttribute('width', W * k)); t.setAttribute('x', 845); await fade(t, 1, 250); },
    };
  });

  // ---- the model gets one id, not letters ----
  picture('hidden-letters', (p, svg) => {
    const m = machine(svg, 690, 270, 1.35), s = strip(svg, 210, 270, ['h', 'u', 'g'], { size: 62, gap: 12 }), front = G(svg);
    return {
      async id() { await s.merge('u', 'g', 500); await s.merge('h', 'ug', 500); const c = hide(chip(front, s.boxes[0].pos.x, 270, '257', { size: 60, fill: C.gold })); p.c = c; await all([fade(s.g, 0, 350), fade(c, 1, 350)]); await fly(c, 430, 270, 800, { s: 0.85 }); },
      async unseen() { const q = G(front, 690, 80); chip(q, 0, 0, 'h ?  u ?  g ?', { size: 32, fill: C.paper }); await pop(q, 350); m.work(true); },
      async reverse() { front.querySelectorAll('g').forEach(e => { if (e !== p.c && !p.c.contains(e)) e.remove(); }); await all([['how many letters?', 420], ['backwards?', 485]].map(([t, y]) => pop(chip(front, 210, y, t, { size: 25, fill: C.paper }), 350))); await wait(1200); m.work(false); await ask(front, 900, 180); },
    };
  });

  // ---- one capital, and the cut moves ----
  picture('one-capital', (p, svg) => {
    const A = strip(svg, 270, 150, tokens('hug'), { size: 66, gap: 12 }), B = strip(svg, 690, 150, tokens('hug'), { size: 66, gap: 12 }), low = G(svg); let made;
    const ids = async (x, l) => { let at = x - (l.length - 1) * 62; for (const t of l) { down(low, at, 225, 60); await pop(chip(low, at, 325, String(idOf(t)), { size: 32, fill: C.gold, w: 104 }), 260); at += 124; } };
    return {
      async capital() { await wait(300); await fade(B.g, 0, 200); made = strip(svg, 690, 150, [...'Hug'], { size: 66, gap: 12 }); hide(made.g); await fade(made.g, 1, 200); await pulse(made.boxes[0], 500); await made.merge('u', 'g', 600); },
      async ids() { await all([ids(270, tokens('hug')), ids(690, tokens('Hug'))]); },
      async prompt() { for (const [x, t, c] of [[270, 'the prompt', C.green], [690, 'the prompt, "no changes"', C.orange]]) await pop(chip(low, x, 440, t, { size: 26, fill: c, ink: '#fff' }), 300); T(low, 480, 450, '≠', 44, C.ink, BOLD); },
    };
  });

  // ---- a chat turn with its markers ----
  picture('markers', (p, svg) => {
    const W = [['start of turn', 1], ['the reply', 0], ['end of turn', 1]], xs = [175, 480, 785], g = G(svg), c = W.map(([t, s], i) => chip(g, xs[i], 150, t, { size: 29, fill: s ? C.purple : C.paper, ink: s ? '#fff' : C.ink, stroke: s ? 'none' : '#cbbf9f' })), top = G(svg);
    return {
      async aside() { await all([0, 2].map(i => fly(c[i], xs[i], 95, 600))); const w = c[1].w; for (const f of [-0.3, 0, 0.3]) line(g, 'M' + (480 + f * w) + ' 112 v76', C.orange, 4).setAttribute('stroke-dasharray', '7 8'); },
      async one() { await all([0, 2].map(async i => { down(top, xs[i], 140, 70); await pop(chip(top, xs[i], 250, '1 token', { size: 28, fill: C.gold }), 350); })); },
      async stop() { const m = hide(machine(svg, 300, 415, 0.85)); await fade(m, 1, 250); m.work(true); for (const [t, s] of [['…', 0], ['…', 0], ['end of turn', 1]]) { const o = chip(svg, 420, 415, t, { size: 26, fill: s ? C.purple : C.paper, ink: s ? '#fff' : C.ink }); await fly(o, s ? 560 : 900, 415, 700); if (!s) await fade(o, 0, 150); } m.work(false); await pop(chip(svg, 790, 415, 'the model stops', { size: 27, fill: C.dark, ink: '#fff' }), 350); },
      async spelled() { svg.textContent = ''; const m = machine(svg, 690, 270, 1.35), b = chip(svg, 210, 270, '257', { size: 60, fill: C.gold }); await fly(b, 430, 270, 900, { s: 0.85 }); m.work(true); await wait(1500); await ask(svg, 900, 180); m.work(false); },
      async next() { svg.textContent = ''; const seeds = [3, 8, 5], cell = (g, k, i) => S('rect', { x: -84 + k * 24, y: -20, width: 22, height: 40, rx: 3, fill: [C.orange, C.blue, '#e8c3a8', '#a9bdd9'][Math.floor(Math.abs(Math.sin(i * 7.7 + k * 1.7)) * 4) % 4] }, g); const vs = seeds.map((s, i) => { const g = hide(G(svg, 200, 150 + i * 120)); for (let k = 0; k < 7; k++) cell(g, k, s); return g; }); for (const v of vs) await fade(v, 1, 200); const m = hide(machine(svg, 590, 270, 1.35)); await fade(m, 1, 300); await all(vs.map((v, i) => fly(v, 330, 150 + i * 120, 800))); await ask(svg, 860, 300); await wait(1200); },
    };
  });

  // ---- cut a text of your own ----
  picture('cut-yourself', (p, svg) => {
    const box = p.frame.appendChild(el('div', 'play', '<input type="text" maxlength="60" aria-label="your text" value="hug pug bun">')), inp = box.firstChild; box.style.cssText = 'left:6%;right:6%;top:7%'; inp.style.cssText = 'width:100%;box-sizing:border-box;font:600 24px system-ui,sans-serif;padding:12px 16px;border:3px solid #cbbf9f;border-radius:12px;background:#fff;color:#1d2330';
    const out = G(svg);
    function draw() {
      out.textContent = ''; const t = inp.value, l = tokens(t), big = l.length > 40 ? 24 : 32; let x = 58, y = 165;
      l.forEach(k => { const raw = typeof k === 'object', g = raw ? chip(out, 0, 0, String(k.b), { size: big * 0.72, fill: C.dark, ink: '#7fd3bd' }) : sym(out, 0, 0, k, big); if (x + g.w > 905) { x = 58; y += big * 1.5 + 14; } put(g, x + g.w / 2, y); x += g.w + 7; });
      const w = (t.match(/\S+/g) || []).length, n = bytesOf(t).length; [[n, 'bytes', C.mute], [w, 'words', C.mute], [l.length, 'tokens', C.orange]].forEach(([v, name, c], i) => T(out, 200 + i * 280, 508, v + ' ' + name, 32, c, BOLD));
    }
    inp.addEventListener('input', draw); inp.addEventListener('keydown', e => e.stopPropagation()); draw();
    return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; p.caption.innerHTML = '<p>Type a text. It is cut by the three merges "ug", "hug" and "pug"; everything else stays in bytes. A character of more than one byte is shown as its byte numbers.</p>'; PLAY.follow(); await wait(4000); } };
  });
})();
