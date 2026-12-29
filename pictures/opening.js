// Pictures for the opening. Every word and number shown is from the chapters named in the scene scripts.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, machine, tween, loop, wait, picture } = PLAY.film, { el } = PLAY;
  const all = l => Promise.all(l), pair = s => { const k = s.lastIndexOf(' '); return [s.slice(0, k), parseFloat(s.slice(k + 1))]; };

  // ---- a phone on the left, the model on the right; messages and tokens travel between them ----
  picture('chat', (p, svg) => {
    const X = 90, Y = 24, W = 380, H = 492;
    S('rect', { x: X, y: Y, width: W, height: H, rx: 38, fill: C.ink }, svg); S('rect', { x: X + 12, y: Y + 12, width: W - 24, height: H - 24, rx: 28, fill: C.paper }, svg);
    S('rect', { x: X + 26, y: Y + H - 70, width: W - 52, height: 42, rx: 21, fill: '#efe9da' }, svg);
    const typed = T(svg, X + 44, Y + H - 42, '', 19, C.ink, { 'text-anchor': 'start' }), caret = S('rect', { y: Y + H - 60, width: 2, height: 22, fill: C.blue }, svg);
    loop(caret, t => { caret.setAttribute('x', X + 47 + typed.getComputedTextLength()); caret.setAttribute('opacity', t % 1000 < 550 ? 1 : 0); });
    const m = machine(svg, 740, 270), box = G(svg), over = G(svg), log = []; let y = Y + 48;
    function bubble(text, mine) {
      const g = G(box, 0, y), r = S('rect', { rx: 17, height: 42, y: -21, fill: mine ? C.blue : '#e6e0d0' }, g), t = T(g, 0, 7, text, 20, mine ? '#fff' : C.ink, { 'text-anchor': 'start' });
      const w = t.getComputedTextLength() + 32, x = mine ? X + W - 26 - w : X + 26;
      r.setAttribute('width', w); put(g, x, y); t.setAttribute('x', 16); g.cx = x + w / 2; g.cy = y; g.words = t; g.bw = w; g.full = text; y += 55; log.push(g); return g;
    }
    return {
      async send(text) {
        for (let i = 1; i <= text.length; i++) { typed.textContent = text.slice(0, i); await wait(48); }
        await wait(250); typed.textContent = '';
        const b = hide(bubble(text, true)), at = { x: b.pos.x, y: b.pos.y }; put(b, at.x, Y + H - 50); b.op = 1; b.setAttribute('opacity', 1);
        await fly(b, at.x, at.y, 350);
        const c = chip(over, b.cx, b.cy, text, { fill: C.blue, ink: '#fff', size: 18 });
        await fly(c, 612, 270, 850, { arc: 60, s: 0.7 }); m.work(1); await all([fly(c, 700, 270, 250, { s: 0.1 }), fade(c, 0, 250)]); c.remove();
      },
      async reply(toks) {
        const ts = toks.split('·'); await wait(600);
        const b = bubble(ts.join(''), false), r = b.firstChild; b.words.textContent = ''; r.setAttribute('width', 44);
        for (const t of ts) {
          const c = chip(over, 700, 270, t.trim(), { fill: C.gold, size: 20 }); put(c, null, null, 0.2);
          const tx = b.pos.x + 24 + b.words.getComputedTextLength();
          await fly(c, 600, 270, 220, { s: 1 }); await fly(c, tx, b.cy, 520, { arc: 50, s: 0.8 }); c.remove();
          b.words.textContent += t; r.setAttribute('width', b.words.getComputedTextLength() + 32);
        }
        m.work(0); await wait(500);
      },
      // The reply to the second message leans on the first exchange.
      async recall() {
        const [a, b, q] = log, ring = g => hide(S('rect', { x: g.pos.x - 5, y: g.cy - 26, width: g.bw + 10, height: 52, rx: 21, fill: 'none', stroke: C.orange, 'stroke-width': 4 }, over));
        const rs = [a, b].map(ring), line = hide(S('path', { d: 'M' + (q.pos.x - 6) + ' ' + q.cy + ' C ' + (X + 150) + ' ' + q.cy + ', ' + (X + 190) + ' ' + (b.cy + 6) + ', ' + (a.pos.x + 40) + ' ' + (a.cy + 28), fill: 'none', stroke: C.orange, 'stroke-width': 4, 'stroke-dasharray': '9 7' }, over));
        await all([fade(line, 1, 600), ...rs.map(r => fade(r, 1, 600))]);
        const copies = [a, b, q].map(g => chip(over, g.cx, g.cy, g.full, { size: 17, fill: g === b ? '#e6e0d0' : C.blue, ink: g === b ? C.ink : '#fff' }));
        await all(copies.map((c, i) => fly(c, 590, 215 + i * 55, 900, { arc: 30 }))); m.work(1);
        await all(copies.map(c => all([fly(c, 700, 270, 600, { s: 0.1 }), fade(c, 0, 600)]))); copies.forEach(c => c.remove());
        await wait(900); m.work(0); await all([line, ...rs].map(e => fade(e, 0, 400)));
      },
      async turns() {
        for (let i = 0; i + 1 < log.length; i += 2) {
          const g = G(over, X + W + 14, (log[i].cy + log[i + 1].cy) / 2);
          S('path', { d: 'M0 -44 h10 v88 h-10', fill: 'none', stroke: C.green, 'stroke-width': 4 }, g); T(g, 26, 7, 'exchange', 18, C.green, { 'text-anchor': 'start', 'font-weight': 600 });
          await pop(g); await wait(350);
        }
      },
      async wonder() {
        const q = T(svg, 800, 180, '?', 110, C.orange, { 'font-weight': 700 }), out = c => chip(over, 800, 300, '', { fill: c, w: 34 });
        hide(q); m.work(1);
        await all([fade(q, 1, 500), fly(m, 800, 300, 500, { s: 0.95 }), (async () => { for (let i = 0; i < 4; i++) { const c = chip(over, 600, 380, '', { fill: C.blue, w: 34 }); await fly(c, 700, 300, 420); c.remove(); const o = out(C.gold); put(o, 700, 300); await fly(o, 600, 220, 420); o.remove(); } })()]);
        m.work(0);
      },
    };
  });

  // ---- the loop: read everything so far, give probabilities, one token comes out and joins the text ----
  picture('loop', (p, svg) => {
    S('rect', { x: 30, y: 36, width: 900, height: 84, rx: 18, fill: C.paper }, svg);
    const over = G(svg), m = machine(svg, 250, 330, 1.15), bars = G(svg, 520, 200), front = G(svg); let end = 50, prompt; const said = [];
    const land = c => { const x = end + c.w / 2; end += c.w + 6; return x; };
    const read = async ms => {       // everything so far goes into the model
      const list = [prompt, ...said].map(c => { const g = chip(over, c.pos.x, 78, c.txt, { fill: c.f, ink: c.k, size: 20 }); g.setAttribute('opacity', 0.75); return g; });
      await all(list.map(g => fly(g, 250, 250, ms, { s: 0.15 }))); list.forEach(g => g.remove()); m.work(1);
    };
    const token = (x, y, t) => { const c = chip(front, x, y, t, { fill: C.gold, size: 20 }); Object.assign(c, { txt: t, f: C.gold, k: C.ink }); return c; };
    return {
      async prompt(text) { prompt = chip(over, 0, 78, text, { fill: C.blue, ink: '#fff', size: 20 }); Object.assign(prompt, { txt: text, f: C.blue, k: '#fff' }); put(prompt, land(prompt), 78); await pop(prompt); },
      async write(toks) { await read(500); for (const t of toks.split('·')) { const c = token(370, 330, t.trim()); await fly(c, land(c), 78, 420, { arc: 40 }); said.push(c); } m.work(0); await wait(500); },
      async again() { await all(said.map(c => fade(c, 0, 500))); said.splice(0).forEach(c => c.remove()); end = 50 + prompt.w + 6; },
      // one slow step:   > step | Use 0.40 | all others 0.60      the first one is the token that comes out
      async step(...items) {
        await read(900); await wait(500);
        T(bars, 185, -36, 'probability of coming next', 18, C.mute);
        const rows = items.map(pair).map(([t, v], i) => { const g = G(bars, 0, i * 62); T(g, 92, 27, t, 21, C.ink, { 'text-anchor': 'end', 'font-weight': 600 }); const b = S('rect', { x: 104, y: 0, height: 40, width: 0, rx: 7, fill: i ? '#c9bfa6' : C.green }, g), n = T(g, 112, 27, '', 19, C.ink, { 'text-anchor': 'start' }); return { t, v, b, n, i }; });
        await tween(900, k => rows.forEach(r => { r.b.setAttribute('width', 220 * r.v * k); r.n.setAttribute('x', 114 + 220 * r.v * k); r.n.textContent = (r.v * k).toFixed(2); }));
        m.work(0); await wait(700);
        const c = token(660, 220, items[0].replace(/ [\d.]+$/, '')); await pop(c); await fly(c, land(c), 78, 800, { arc: 30 }); said.push(c);
        await fade(bars, 0, 300); bars.textContent = ''; bars.op = 1; bars.setAttribute('opacity', 1);
      },
      async boxes() { for (const c of said) { c.rect.setAttribute('stroke', C.orange); c.rect.setAttribute('stroke-width', 4); await pop(c, 450); await wait(150); } },
    };
  });

  // ---- one dot for every entry in GPT-2 small's vocabulary: 50,257 dots ----
  picture('vocabulary', (p, svg) => {
    p.frame.style.background = C.dark;
    const N = 50257, cols = 331, cv = p.frame.appendChild(document.createElement('canvas')); cv.width = cols * 4; cv.height = 152 * 4;
    cv.style.cssText = 'left:4%;width:92%;top:17%;'; const g2 = cv.getContext('2d'); let done = 0;
    const label = T(svg, 480, 52, '', 30, '#fff', { 'font-weight': 700 }), sum = hide(T(svg, 480, 80, 'all of the probabilities add up to 1', 19, C.gold));
    return {
      async fill() { await tween(5200, k => { const to = Math.round(N * k); for (; done < to; done++) { g2.fillStyle = ['#5d6d92', '#6f80a8', '#50608a'][(done * 7919) % 3]; g2.fillRect((done % cols) * 4, Math.floor(done / cols) * 4, 3, 3); } label.textContent = to.toLocaleString('en-US') + ' entries in the vocabulary'; }); },
      sum: () => fade(sum, 1, 500),
      dim: () => tween(500, k => (cv.style.opacity = 1 - 0.62 * k)),
      // light | Use 0.40 | 0      one entry stands out, with its chance as a filling column
      async light(item, i) {
        const [t, v] = pair(item), x = 190 + 290 * i, g = G(svg, x, 300); S('circle', { r: 5, cx: -70, cy: 120, fill: C.gold }, g); S('path', { d: 'M-70 120 L-28 70', stroke: C.gold, 'stroke-width': 2 }, g);
        S('rect', { x: -28, y: -90, width: 56, height: 160, rx: 10, fill: '#3b4866' }, g); const b = S('rect', { x: -28, y: 70, width: 56, height: 0, rx: 10, fill: C.gold }, g), n = T(g, 0, -104, '0%', 26, '#fff', { 'font-weight': 700 }); chip(g, 0, 100, t, { fill: C.gold, size: 22 });
        await pop(g, 300); await tween(700, k => { b.setAttribute('y', 70 - 160 * v * k); b.setAttribute('height', 160 * v * k); n.textContent = Math.round(100 * v * k) + '%'; });
      },
    };
  });

  // ---- the line from 0 to 1: a random number drops on it, and falls into the bin of the stretch it hit ----
  picture('line', (p, svg) => {
    const X = 90, W = 780, Y = 132, H = 58, segs = [], colors = [C.green, C.blue, C.orange], back = G(svg), balls = G(svg), front = G(svg); let acc = 0, seq = Promise.resolve();
    S('rect', { x: X, y: Y, width: W, height: H, rx: 6, fill: C.pale }, back); T(back, X, Y + H + 26, '0', 19, C.mute); T(back, X + W, Y + H + 26, '1', 19, C.mute);
    function hit(r) { return segs.find(s => r < s.to) || segs[segs.length - 1]; }
    async function drop(r, ms) {
      const s = hit(r), b = G(balls, X + W * r, 40); S('circle', { r: 8.5, fill: s.color, stroke: '#fff', 'stroke-width': 1.5 }, b);
      const cols = Math.max(1, Math.floor((s.w - 24) / 19)), n = s.n++; await fly(b, X + W * r, Y - 6, ms); s.count.textContent = s.t + ': ' + s.n;
      await fly(b, s.x + 22 + (n % cols) * 19, 494 - Math.floor(n / cols) * 18, ms * 1.3);
    }
    const buttons = p.frame.appendChild(el('div', 'play', '<button>Draw</button><button>Draw 100</button>')); buttons.hidden = true;
    const many = n => all(Array.from({ length: n }, async (_, i) => { await wait(i * 28); await drop(Math.random(), 420); }));
    buttons.children[0].onclick = () => drop(Math.random(), 500).catch(() => {}); buttons.children[1].onclick = () => { if (segs.reduce((a, s) => a + s.n, 0) < 420) many(100).catch(() => {}); };
    const loose = []; let quiz = null;
    return {
      async blocks(...items) { if (quiz) { const g = quiz; quiz = null; await fade(g, 0, 250); g.remove(); } let x = X + 30; for (const [i, it] of items.entries()) { const [t, v] = pair(it), g = G(front, x + W * v / 2, 350); S('rect', { x: -W * v / 2, y: -29, width: W * v, height: H, rx: 6, fill: colors[i] }, g); T(g, 0, 8, t + ' ' + v.toFixed(2), 21, '#fff', { 'font-weight': 700 }); x += W * v + 0; loose.push(g); await pop(g, 300); await wait(120); } await all(loose.map((g, i) => fly(g, g.pos.x + (i - 1) * 30 - 30 + 0, 350 + (i % 2) * 26, 400))); },
      // Several "mutex" now, or another token next time?
      async guess() { const g = G(front, 480, 330); T(g, 0, 0, 'mutex', 60, C.green, { 'font-weight': 700 }); const q = T(g, 0, 70, 'every time?', 28, C.mute); await pop(g); const w = ['mutex', 'lock', 'thread']; quiz = g; (async () => { for (let i = 0; quiz === g; i++) { await wait(420); g.firstChild.textContent = w[i % 3]; g.firstChild.setAttribute('fill', colors[i % 3]); } })().catch(() => {}); },
      async stretch(item) {
        const [t, v] = pair(item), i = segs.length, x = X + W * acc, w = W * v; acc = +(acc + v).toFixed(4);
        const r = S('rect', { x, y: Y, width: 0, height: H, fill: colors[i] }, back), s = { t, x, w, to: acc, color: colors[i], n: 0 }; segs.push(s);
        const g = loose[i]; if (g) { await fly(g, x + w / 2, Y + H / 2, 800, { arc: 20 }); g.remove(); r.setAttribute('width', w); } else await tween(900, k => r.setAttribute('width', w * k));
        T(back, x + w / 2, Y + 37, t + ' ' + v.toFixed(2), 21, '#fff', { 'font-weight': 700 }); if (acc < 1) T(back, x + w, Y + H + 26, acc.toFixed(2), 19, C.mute);
        S('path', { d: 'M' + (x + 6) + ' 240 V508 H' + (x + w - 6) + ' V240', fill: 'none', stroke: colors[i], 'stroke-width': 4, 'stroke-linejoin': 'round' }, back); s.count = T(back, x + w / 2, 262, '', 20, colors[i], { 'font-weight': 700 });
      },
      // first | 0.15      a pointer runs along the line, stops at the number, and the ball drops
      async first(num) {
        const r = +num, g = G(front, X, 60); S('path', { d: 'M-11 22 L11 22 L0 42 Z', fill: C.ink }, g); const n = T(g, 0, 12, '', 30, C.ink, { 'font-weight': 700 });
        const show = v => { put(g, X + W * v, 60); n.textContent = v.toFixed(2); };
        await tween(1900, k => show((1 - k) * Math.abs(Math.sin(k * 9)) + r * k)); show(r); await wait(500); await drop(r, 700); await fade(g, 0, 400); g.remove();
      },
      async few() { for (let i = 0; i < 4; i++) await drop(Math.random(), 480); },
      async more() { await many(100); buttons.hidden = false; await wait(700); },
    };
  });

  // ---- the chance of the whole reply: a share of a share of a share ----
  picture('product', (p, svg) => {
    const X = 90, W = 620; let w = W, total = 1, y = 70, i = 0; const slots = G(svg), rows = G(svg);
    return {
      async next() { for (let k = 0; k < 3; k++) { const c = chip(slots, 290 + k * 190, 250, 'what comes next?', { fill: C.gold, size: 18, w: 168 }); await pop(c); if (k < 2) T(slots, 385 + k * 190, 257, '→', 26, C.mute); await wait(420); } },
      async clear() { await fade(slots, 0, 300); S('rect', { x: X, y, width: W, height: 62, rx: 8, fill: C.pale }, rows); T(rows, X + W + 60, y + 41, '1', 30, C.mute, { 'font-weight': 700 }); await fade(rows, 1, 100); },
      async share(item) {
        const [t, v] = pair(item), ny = y + 116, nw = w * v, was = w; total *= v;
        const cut = S('rect', { x: X, y, width: 0, height: 62, rx: 8, fill: [C.green, C.blue, C.orange][i] }, rows); await tween(600, k => cut.setAttribute('width', nw * k));
        T(rows, X + was + 14, y + 40, '“' + t + '” takes ' + v.toFixed(2) + ' of this', 20, C.ink, { 'text-anchor': 'start' }); if (!i) rows.lastChild.setAttribute('x', X + nw + 16);
        S('path', { d: 'M' + X + ' ' + (y + 62) + ' V' + ny + ' M' + (X + nw) + ' ' + (y + 62) + ' V' + ny, stroke: C.mute, 'stroke-dasharray': '4 5', 'stroke-width': 2 }, rows);
        const box = S('rect', { x: X, y: ny, width: nw, height: 62, rx: 8, fill: C.pale }, rows); await fade(hide(box), 1, 350); y = ny; w = nw; i++; await wait(350);
      },
      async whole() { S('rect', { x: X, y, width: w, height: 62, rx: 8, fill: C.gold }, rows); const g = G(rows, X + w + 150, y + 42); T(g, 0, 0, 'whole reply: ' + +total.toPrecision(3), 28, C.ink, { 'font-weight': 700 }); await pop(g); await wait(1200); },
    };
  });

  // ---- what is still unexplained: where the model gets its probabilities ----
  picture('where', (p, svg) => {
    const pages = G(svg), m = machine(svg, 480, 300, 1.25), front = G(svg);
    const bars = [0.2, 0.5, 0.3].map((v, i) => S('rect', { x: 690 + i * 62, y: 380, width: 46, height: 0, rx: 6, fill: [C.green, C.blue, C.orange][i] }, svg));
    const grow = () => tween(900, k => bars.forEach((b, i) => { const h = 260 * [0.2, 0.5, 0.3][i] * k; b.setAttribute('y', 380 - h); b.setAttribute('height', h); }));
    const marks = [];
    return {
      async bars() { m.work(1); await grow(); m.work(0); },
      async ask() { for (let i = 0; i < 5; i++) { const g = G(front, [80, 170, 255, 110, 215][i], [190, 250, 180, 400, 390][i]); T(g, 0, 0, '?', 50 + (i % 3) * 18, C.orange, { 'font-weight': 700 }); marks.push(g); const y0 = g.pos.y; await pop(g, 260); loop(g, t => put(g, null, y0 + 9 * Math.sin(t / 600 + i))); } const a = S('path', { d: 'M300 300 H336 m-12 -10 l12 10 l-12 10', stroke: C.orange, 'stroke-width': 5, fill: 'none' }, front); await fade(hide(a), 1, 300); marks.push(a); },
      // a table of every possible text: pages without end
      async table() {
        await all([...marks, ...bars].map(e => fade(e, 0, 300))); fade(m, 0, 300).catch(() => {});
        for (let i = 0; i < 90; i++) { const g = G(pages, 70 + (i % 15) * 58, 70 + Math.floor(i / 15) * 78); S('rect', { x: -20, y: -28, width: 40, height: 56, rx: 4, fill: C.paper, stroke: '#cbbf9f' }, g); for (let l = 0; l < 4; l++) S('rect', { x: -13, y: -18 + l * 11, width: 16 + (i * 7 + l * 5) % 11, height: 3, fill: '#cbbf9f' }, g); if (i < 12) await pop(g, 160); else await wait(28); }
      },
      async next() {
        await all([fade(pages, 0, 600), fade(m, 1, 600), fly(m, 300, 300, 600)]); const at = [535, 685, 845];
        for (let k = 0; k < 3; k++) { m.work(1); const g = chip(front, 420, 300, ['Use', 'a', 'mutex'][k], { fill: C.gold, size: 26 }); put(g, null, null, 0.2); T(g, 0, -38, 'what comes next?', 14, C.mute); await fly(g, at[k], 300, 900, { s: 1, arc: 60 }); if (k) T(front, (at[k] + at[k - 1]) / 2, 308, '×', 26, C.ink); await wait(500); } m.work(0);
      },
    };
  });
})();
