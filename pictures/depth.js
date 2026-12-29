// Pictures for "Many layers, and the fixes". Every number shown is from chapter 0, sections 6 and 7.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, loop, wait, picture } = PLAY.film, { el } = PLAY, { bendBox, layerBar, pulse, show, BOLD } = PLAY.film.net;
  const all = l => Promise.all(l), BACK = C.purple, tag = (par, x, y, t, o) => chip(par, x, y, t, Object.assign({ size: 23, fill: BACK, ink: '#fff' }, o));
  const line = (par, color, w, more) => S('path', Object.assign({ fill: 'none', stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, more), par);

  // ---- the error walks back through many layers; each multiplies it ----
  picture('tower', (p, svg) => {
    const bars = Array.from({ length: 12 }, (_, i) => layerBar(svg, 110 + i * 67, 280, 34, 260)); T(svg, 110, 455, 'first layer', 21, C.ink, BOLD); T(svg, 847, 455, 'top layer', 21, C.ink, BOLD); let zoom;
    return {
      async walk() { const m = tag(svg, 900, 105, 'error'); for (let i = 11; i >= 0; i--) { await fly(m, 110 + i * 67, 105, 190); const x = T(svg, 110 + i * 67, 285, '×', 34, '#fff', BOLD); pulse(bars[i], 250).catch(() => {}); hide(x); fade(x, 1, 200).catch(() => {}); } await wait(300); await fade(m, 0, 300); },
      async parts() {
        zoom = hide(G(svg)); S('rect', { x: 230, y: 130, width: 500, height: 290, rx: 26, fill: C.green, stroke: '#fff', 'stroke-width': 6 }, zoom); T(zoom, 480, 178, 'the factor of one layer', 25, '#fff', BOLD); await fade(zoom, 1, 400);
      },
      weights: () => pop(chip(zoom, 370, 290, 'the weights', { size: 28 }), 350),
      slope: async () => { T(zoom, 487, 302, '×', 38, '#fff', BOLD); await pop(chip(zoom, 595, 290, 'the slope', { size: 28 }), 350); },
      close: () => fade(zoom, 0, 400),
      async one() { await all(bars.map((b, i) => { const x = T(svg, 143 + i * 67, 0, '', 1); x.remove(); return pulse(b, 500 + i * 40); })); const a = tag(svg, 847, 105, 'error at the top'), b = tag(svg, 125, 105, 'error at the first layer', { size: 19 }); hide(b); await pop(a, 300); await wait(300); await pop(b, 300); },
    };
  });

  // ---- the product of one factor per layer, over 100 layers ----
  picture('factors', (p, svg) => {
    const X = n => 130 + 7.1 * n, Y = v => 370 - 120 * v, box = G(svg), curves = G(svg), vals = G(svg); line(box, C.ink, 4).setAttribute('d', 'M130 70 V370 H870'); T(box, 500, 505, 'layers the error has come back through', 21, C.mute); T(box, 100, Y(1) + 8, '1', 22, C.mute); T(box, 100, Y(0) + 8, '0', 22, C.mute);
    line(box, '#b9b09a', 3, { 'stroke-dasharray': '8 9' }).setAttribute('d', 'M130 ' + Y(1) + ' H870'); [10, 50, 100].forEach(n => { T(box, X(n), 402, String(n), 22, C.ink, BOLD); S('path', { d: 'M' + X(n) + ' 362 v16', stroke: C.ink, 'stroke-width': 4 }, box); });
    const name = T(svg, 500, 48, '', 28, C.ink, BOLD);
    async function curve(f, color, ms) { const l = line(curves, color, 8), D = to => { let d = '', n = 0; for (; n <= to; n += 0.25) { const y = Y(f ** n); if (y < 72) { d += ' L' + X(n) + ' 72'; break; } d += (d ? ' L' : 'M') + X(n) + ' ' + y; } l.setAttribute('d', d || 'M' + X(0) + ' ' + Y(1)); }; D(0); await tween(ms || 1500, k => D(100 * k)); return l; }
    return {
      async spread() { await all([curve(0.97, C.blue, 1900), curve(1.006, C.orange, 1900)]); },
      // factor | 0.9      a new curve;   value | 10 | 0.35      the product after 10 layers
      async factor(f) { curves.textContent = ''; vals.textContent = ''; name.textContent = '× ' + f + ' at every layer'; await curve(+f, +f > 1 ? C.orange : +f < 1 ? C.blue : C.green); },
      value: (n, t) => pop(chip(vals, Math.min(X(+n), 815), 446, t, { size: 23, fill: C.dark, ink: '#fff' }), 300),
      async both() { curve(0.9, C.blue); curve(1.5, C.orange); await curve(1, C.green); },
    };
  });

  // ---- vanishing: what each layer receives, and how far its weights move ----
  picture('vanish', (p, svg) => {
    const N = 10, x = i => 105 + i * 83, cols = []; let f = 1, live = 0; T(svg, x(0) + 12, 492, 'first layer', 21, C.ink, BOLD); T(svg, x(9), 492, 'top layer', 21, C.ink, BOLD);
    for (let i = 0; i < N; i++) { const g = G(svg, x(i), 300); S('rect', { x: -29, y: -150, width: 58, height: 300, rx: 12, fill: C.dark }, g); const glow = S('rect', { x: -29, y: -150, width: 58, height: 300, rx: 12, fill: C.orange, opacity: 0 }, g), ws = [-90, -30, 30, 90].map((y, k) => { S('path', { d: 'M0 ' + (y - 20) + ' v40', stroke: '#8fa0c4', 'stroke-width': 4 }, g); return [S('circle', { r: 9, cy: y, fill: C.gold }, g), y, k]; }); cols.push({ g, glow, ws, i }); }
    const force = i => f ** (N - 1 - i);
    loop(svg, t => cols.forEach(c => c.ws.forEach(([w, y, k]) => w.setAttribute('cy', y + live * 17 * force(c.i) * Math.sin(t / 260 + k * 1.9 + c.i)))));
    const mark = T(svg, 480, 60, '', 30, C.ink, BOLD);
    return {
      async shrink() { f = 0.6; await all(cols.slice().reverse().map(async (c, k) => { await wait(k * 90); await tween(300, q => c.glow.setAttribute('opacity', 0.95 * force(c.i) * q)); })); },
      move: () => tween(500, k => { live = k; }),
      async random() { const c = chip(svg, 190, 118, 'still near the random start', { size: 21 }); await pop(c, 350); p.note = c; }, name: async () => { mark.textContent = 'vanishing gradient'; },
      async sigmoid() { if (p.note) await fade(p.note, 0, 200); mark.textContent = 'sigmoid'; },
      async quarter() { f = 0.25; await all(cols.map(c => tween(500, k => c.glow.setAttribute('opacity', 0.95 * force(c.i))))); await all(cols.map(async c => { await wait((N - 1 - c.i) * 110); await pop(chip(svg, x(c.i), 120, '× 0.25', { size: 18 }), 250); })); },
      async million() { const c = chip(svg, 480, 300, 'a millionth is left', { size: 36, fill: '#fff' }); await pop(c, 400); },
    };
  });

  // ---- exploding: one update throws the weights across the landscape; the loss curve has a spike ----
  picture('explode', (p, svg) => {
    const hill = x => 330 + 70 * Math.sin(x / 95 + 1.2) + 28 * Math.sin(x / 41), land = G(svg); let d = 'M0 540'; for (let x = 0; x <= 960; x += 8) d += ' L' + x + ' ' + hill(x).toFixed(1); S('path', { d: d + ' L960 540 Z', fill: '#9cc08b' }, land); line(land, '#5c8a4f', 6).setAttribute('d', d.replace('M0 540 L', 'M'));
    const ball = G(land, 250, hill(250)); S('circle', { r: 17, cy: -18, fill: C.orange, stroke: '#fff', 'stroke-width': 3 }, ball); const name = T(svg, 480, 52, '', 30, C.ink, BOLD), arrow = line(land, BACK, 12);
    return {
      async grow() { await tween(1300, k => { const n = 40 + 250 * k; arrow.setAttribute('d', 'M275 ' + (hill(250) - 40) + ' l' + n * 0.93 + ' ' + -n * 0.36 + ' m-26 -8 l26 8 l-17 21'); }); },
      async throw() { await all([fade(arrow, 0, 300), fly(ball, 850, hill(850), 1000, { arc: 190 })]); }, name: async () => { name.textContent = 'exploding gradient'; },
      async curve() {
        await fade(land, 0, 300); const g = hide(G(svg)); line(g, C.ink, 4).setAttribute('d', 'M110 90 V450 H880'); T(g, 74, 105, 'loss', 22, C.mute); T(g, 800, 485, 'steps of training', 22, C.mute); await fade(g, 1, 250); const l = line(g, C.orange, 8);
        const y = t => 430 - 280 * Math.exp(-t / 0.3) - (t > 0.62 ? 300 * Math.exp(-(t - 0.62) / 0.05) * Math.min(1, (t - 0.62) / 0.015) : 0) - 5 * Math.sin(t * 90);
        await tween(2600, k => { let q = ''; for (let i = 0; i <= 220 * k; i++) q += (q ? ' L' : 'M') + (115 + 750 * i / 220) + ' ' + Math.max(80, y(i / 220)); l.setAttribute('d', q); }, k => k);
      },
    };
  });

  // ---- the product, and the part of it that each fix takes hold of ----
  picture('fixes', (p, svg) => {
    const xs = [330, 550, 770], g = G(svg), L = xs.map(x => { const b = G(g, x, 265); S('rect', { x: -78, y: -92, width: 156, height: 184, rx: 20, fill: C.green }, b); return { b, x, w: chip(b, 0, -42, 'weights', { size: 21 }), s: chip(b, 0, 42, 'slope', { size: 21 }) }; });
    L.forEach(l => T(l.b, 0, 8, '×', 28, '#fff', BOLD)); [440, 660].forEach(x => T(g, x, 274, '×', 32, C.ink, BOLD)); T(g, 110, 385, 'the gradient', 21, C.ink, BOLD); S('circle', { cx: 110, cy: 265, r: 5, fill: C.ink }, g);
    const arrow = line(g, BACK, 11), aim = n => arrow.setAttribute('d', 'M110 265 l' + n * 0.77 + ' ' + -n * 0.64 + ' m-23 1 l23 -1 l-2 23'); aim(62);
    const list = G(svg), used = [], label = t => { const c = chip(list, 0, 0, t, { size: 18, fill: C.dark, ink: '#fff' }), w = 14; used.push(c); let x = 30; used.forEach(u => { u.home = x + u.w / 2; x += u.w + w; }); put(c, c.home, 490); return pop(c, 300); };
    const glow = (c, t) => { c.rect.setAttribute('fill', C.gold); if (t) c.querySelector('text').textContent = t; return pulse(c, 500); };
    let inst = 0; const acts = {
      async init() { label('initialisation'); await all(L.map(l => glow(l.w))); },
      async slope() { label('activation'); await all(L.map(l => glow(l.s, 'slope 1'))); },
      async residual() {
        label('residual connections'); const paths = L.map(l => { const q = line(g, C.orange, 7); q.setAttribute('d', 'M' + (l.x + 100) + ' 226 V130 H' + (l.x - 100) + ' V226'); return q; }); if (inst) return;
        paths.forEach(hide); await all(paths.map(q => fade(q, 1, 400))); const m = tag(svg, 890, 130, 'error', { size: 19 }); await fly(m, 200, 130, 1700); await fade(m, 0, 250);
      },
      async norm() { label('normalisation'); const bars = [220, 440, 660, 880].map(x => { const b = G(g, x, 335); S('rect', { x: -9, y: -42, width: 18, height: 84, rx: 7, fill: C.blue }, b); return b; }); if (!inst) await all(bars.map(b => pop(b, 400))); },
      // the arrow grows past the threshold, and is cut back to it in the same direction
      async clip() { label('gradient clipping'); const r = S('circle', { cx: 110, cy: 265, r: 88, fill: 'none', stroke: C.ink, 'stroke-width': 3, 'stroke-dasharray': '7 7' }, g); if (inst) return aim(84); hide(r); await fade(r, 1, 300); await tween(900, k => aim(62 + 128 * k)); await wait(700); await tween(600, k => aim(190 - 106 * k)); },
      async warm() { label('warm-up'); const b = G(g, 110, 90); S('rect', { x: -88, y: -62, width: 176, height: 118, rx: 14, fill: C.paper }, b); T(b, 0, -38, 'learning rate', 17, C.ink, BOLD); const l = line(b, C.orange, 7); if (inst) return l.setAttribute('d', 'M-66 38 L0 -14 H66'); await tween(1500, k => l.setAttribute('d', k < 0.5 ? 'M-66 38 L' + (-66 + 132 * k) + ' ' + (38 - 104 * k) : 'M-66 38 L0 -14 H' + 132 * (k - 0.5))); },
      async all() { inst = 1; for (const a of ['init', 'slope', 'residual', 'norm', 'clip', 'warm']) await acts[a](); inst = 0; },
      async brake() { await pulse(used[4], 500); await tween(500, k => aim(84 + 100 * k)); await tween(700, k => aim(184 - 100 * k)); },
    }; return acts;
  });

  // ---- the 12 layers of GPT-2 small, each with the same parts ----
  picture('twelve', (p, svg) => {
    const L = Array.from({ length: 12 }, (_, i) => { const g = G(svg, 92 + i * 70.5, 262); S('rect', { x: -26, y: -150, width: 52, height: 300, rx: 12, fill: C.green }, g); return g; }), key = [];
    T(svg, 480, 62, 'GPT-2 small: 12 layers', 28, C.ink, BOLD); const legend = (x, t, color) => { const c = chip(svg, x, 478, t, { size: 19, fill: color, ink: '#fff' }); key.push(c); return pop(c, 300); }, each = f => all(L.map(async (g, i) => { await wait(i * 40); const e = f(G(g)); await pop(e, 260); }));
    return {
      layers: () => all(L.map(async (g, i) => { await wait(i * 60); await pulse(g, 350); })),
      async residual() { legend(190, 'residual connections', C.orange); await each(g => { [-78, 78].forEach(y => line(g, C.orange, 6).setAttribute('d', 'M0 ' + (y - 62) + ' H31 V' + (y + 62) + ' H0')); return g; }); },
      async norm() { legend(470, 'normalisation layers', C.blue); await each(g => { [-128, 28].forEach(y => S('rect', { x: -20, y: y - 8, width: 34, height: 16, rx: 5, fill: '#6f97d1' }, g)); return g; }); },
      async bend() { legend(750, 'activation', C.dark); await each(g => { put(g, -3, 82); bendBox(g, 0, 0, 0.42); return g; }); },
    };
  });

  // ---- sort the fixes yourself ----
  picture('sort', (p) => {
    const FIX = [['Initialisation', 0], ['ReLU-family activations', 1], ['Residual connections', 2], ['Normalisation', 3], ['Gradient clipping', 4]], PART = ['the weights, at the start', 'the slopes', 'a path around the product', 'the scale, throughout training', 'the final gradient\'s size'];
    const css = 'font:600 17px system-ui,sans-serif;width:100%;min-height:60px;text-align:left', box = p.frame.appendChild(el('div', 'play', '<div></div><div></div>')), [a, b] = box.children; box.style.cssText = 'left:5%;right:5%;top:10%;display:grid;grid-template-columns:1fr 1.25fr;gap:0 8%';
    let held = null, done = 0; const order = [4, 2, 3, 0, 1];
    const mk = (par, t) => { const e = par.appendChild(el('button', '', t)); e.style.cssText = css + ';margin-bottom:14px'; return e; };
    const pick = e => { a.querySelectorAll('button').forEach(o => o.classList.toggle('primary', o === e)); held = e; };
    FIX.forEach(([t, n]) => { const e = mk(a, t); e.fits = n; e.onclick = () => { if (!e.disabled) pick(e); e.blur(); }; });
    order.forEach(n => { const e = mk(b, PART[n]); e.onclick = () => {
      e.blur(); if (!held || e.disabled) return;
      if (held.fits !== n) { e.style.borderColor = '#a23b3b'; setTimeout(() => { e.style.borderColor = ''; }, 700); return; }
      e.textContent = PART[n] + ': ' + held.textContent; e.disabled = held.disabled = true; e.style.background = '#cfe6dc'; e.style.opacity = 1; pick(null); if (++done === FIX.length) p.caption.innerHTML = '<p>Every fix is on its part of the product.</p>';
    }; });
    return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; p.caption.innerHTML = '<p>Pick a fix, then the part of the product it controls.</p>'; PLAY.follow(); await wait(4000); } };
  });

  // ---- text on one side, a network that takes numbers on the other ----
  picture('cat-in', (p, svg) => {
    const t = chip(svg, 220, 270, 'the cat', { size: 40 }), xs = [610, 760, 880], units = [0, 1, 2, 3].map(i => { const g = G(svg, 610, 120 + i * 100); S('circle', { r: 32, fill: '#e7eef8', stroke: C.dark, 'stroke-width': 5 }, g); return g; }); [170, 270, 370].forEach(y => { units.forEach(u => svg.insertBefore(line(svg, '#b9b09a', 4), units[0]).setAttribute('d', 'M642 ' + u.pos.y + ' L788 ' + y)); S('circle', { cx: 820, cy: y, r: 32, fill: C.paper, stroke: C.dark, 'stroke-width': 5 }, svg); });
    return { numbers: () => all(units.map(u => pulse(u, 600))), async ask() { await fly(t, 330, 270, 800); const q = T(G(svg, 495, 300), 0, 0, '?', 90, C.orange, BOLD); await pop(q.parentNode, 400); } };
  });
})();
