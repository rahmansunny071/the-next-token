// Pictures for "How many bits does a number need?". The numbers are from chapter 3, section 8, "Precision".
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RIGHT = Object.assign({}, BOLD, { 'text-anchor': 'end' }), RED = '#b3372a';
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par), KIND = { fp32: [8, 23], fp16: [5, 10], bf16: [8, 7] };
  // One number as a row of bits: the sign, then the exponent bits, then the fraction bits.
  const bits = (par, x, y, k, w, h) => { const [e, f] = KIND[k], g = G(par, x, y); range(1 + e + f).forEach(i => box(g, i * w, 0, w - 4, h, !i ? C.dark : i <= e ? C.orange : C.blue, { rx: 5 })); return g; };
  // A number line around 1.0, and what a format makes of a number: the nearest one that it has.
  const near = (v, gap) => Math.round(v / gap) * gap, GAP = { bf16: 2 ** -7, fp16: 2 ** -10, fp32: 2 ** -23 };

  picture('float-bits', (p, svg) => {
    const g = G(svg), b = bits(g, 95, 190, 'bf16', 48, 80), k = [...b.children]; T(g, 480, 70, 'one number, 16 bits', 32, C.mute, BOLD); k.forEach(e => e.setAttribute('opacity', 0.35)); const lit = (a, z) => k.slice(a, z).forEach(e => e.setAttribute('opacity', 1));
    const lab = (a, z, t, c) => { const x = 95 + a * 48, w = (z - a) * 48 - 4; line(g, 'M' + x + ' 290 V306 H' + (x + w) + ' V290', c, 5); return show(T(g, x + w / 2, 345, t, 30, c, BOLD)); };
    return { async parts() { lit(0, 1); await lab(0, 1, 'sign', C.dark); await wait(300); lit(1, 9); await lab(1, 9, 'exponent', C.orange); await wait(500); lit(9, 16); await lab(9, 16, 'fraction', C.blue); }, async range() { await show(T(g, 330, 400, 'the range', 38, C.orange, BOLD)); await show(T(g, 330, 440, 'how large, how small', 26, C.mute, BOLD)); }, async precision() { await show(T(g, 690, 400, 'the precision', 38, C.blue, BOLD)); await show(T(g, 690, 440, 'how finely told apart', 26, C.mute, BOLD)); } };
  });

  picture('half-the-bits', (p, svg) => {
    const g = G(svg), row = (y, n, t) => { T(g, 95, y - 16, t, 30, C.ink, LEFT); return range(n).map(i => box(g, 95 + i * 24, y, 20, 56, C.purple, { rx: 4 })); }, A = row(120, 32, '32 bits, 4 bytes');
    return { async half() { await wait(400); const B = row(270, 32, '16 bits, 2 bytes'); await wait(500); B.slice(16).forEach(e => fade(e, 0, 700).catch(() => {})); await wait(800); await show(T(g, 500, 310, 'half the memory', 34, C.green, LEFT)); }, async fast() { for (const [y, w, t, c] of [[390, 1500, '32 bits', C.mute], [450, 750, '16 bits', C.green]]) { const b = box(g, 95, y, 1, 40, c); T(g, 110, y + 29, t, 24, '#fff', LEFT); tween(w * 1.6, k => b.setAttribute('width', 1 + (w === 1500 ? 764 : 382) * k)).catch(() => {}); } await wait(2500); T(g, 500, 480, 'about twice as fast', 32, C.green, LEFT); } };
  });

  picture('two-formats', (p, svg) => {
    const g = G(svg), row = async (y, k) => { T(g, 95, y + 38, k, 36, C.ink, LEFT); await show(bits(g, 215, y, k, 40, 52)); };
    return {
      async fp16() { await row(50, 'fp16'); T(g, 215, 140, '5 exponent bits, 10 fraction bits', 26, C.mute, LEFT); await wait(1800); await show(T(g, 215, 185, 'largest value: 65,504', 32, C.orange, LEFT)); }, async zero() { const h = chip(g, 750, 175, 'a tiny gradient', { size: 26, w: 230, fill: C.orange, ink: '#fff' }); await show(h); await wait(700); await tween(700, k => PLAY.film.put(h, null, null, 1 - 0.9 * k)); h.remove(); const z = G(g, 750, 187); T(z, 0, 0, '0', 48, RED, BOLD); await pop(hide(z), 300); },
      async bf16() { await row(280, 'bf16'); T(g, 215, 370, '8 exponent bits, 7 fraction bits', 26, C.mute, LEFT); await wait(900); await show(T(g, 215, 415, 'the range of 32 bits', 32, C.green, LEFT)); },
      async gaps() { await clear(svg); T(svg, 480, 80, 'the numbers bf16 has, after 1', 32, C.mute, BOLD); line(svg, 'M90 260 H870', C.mute, 5); for (const [i, t] of ['1.000', '1.008', '1.016'].entries()) { const h = G(svg, 160 + i * 320, 260); S('circle', { r: 17, fill: C.blue }, h); T(h, 0, 62, t, 38, C.ink, BOLD); await pop(hide(h), 280); } for (const x of [320, 640]) T(svg, x, 225, 'nothing', 28, RED, BOLD); },
    };
  });

  picture('lost-update', (p, svg) => {
    const g = G(svg), X = v => 180 + (v - 1) * 72000, h = G(g, X(1), 235); T(g, 480, 60, 'a weight in bf16', 32, C.mute, BOLD); line(g, 'M90 290 H890', C.mute, 5); [[1, '1.000'], [1 + 2 ** -7, '1.008']].forEach(([v, t]) => { S('circle', { cx: X(v), cy: 290, r: 15, fill: C.blue }, g); T(g, X(v), 345, t, 34, C.ink, BOLD); }); box(h, -62, -30, 124, 60, C.purple); T(h, 0, 11, 'weight', 28, '#fff', BOLD); let up;
    return {
      async add() { await wait(1700); up = G(g); T(up, X(1) + 100, 165, '+ 0.001', 40, C.orange, BOLD); await show(up); await fly(h, X(1.001), 235, 700, 0); },
      async vanish() { await pulse(h, 250); await fly(h, X(1), 235, 600, 0); up.remove(); T(g, X(1), 420, 'still 1.0', 40, RED, BOLD); await wait(900); const m = X(1 + 2 ** -8), l = line(g, 'M' + m + ' 250 V330', C.orange, 4); l.setAttribute('stroke-dasharray', '8 7'); T(g, m, 395, 'half the gap', 28, C.orange, BOLD); },
      async stuck() { await clear(svg); T(svg, 480, 60, 'the weight, in bf16', 32, C.mute, BOLD); line(svg, 'M130 90 V400 H880', C.mute, 4); T(svg, 505, 460, 'training steps', 27, C.mute, BOLD); const l = line(svg, '', RED, 8); await tween(2600, k => l.setAttribute('d', 'M135 250 H' + (136 + 720 * k))); T(svg, 480, 220, 'no learning', 36, RED, BOLD); },
    };
  });

  picture('master-copy', (p, svg) => {
    const g = G(svg), m = G(g, 250, 130), b = G(g, 250, 390); let up;
    const card = (h, t, s, c) => { box(h, -170, -55, 340, 110, c); T(h, 0, -4, t, 34, '#fff', BOLD); T(h, 0, 34, s, 25, '#fff', BOLD); };
    return {
      async master() { card(m, 'master copy', '32 bits', C.purple); await pop(hide(m), 350); }, async cast() { const c = G(g, 250, 130); card(c, 'weights', 'bf16', C.blue); g.appendChild(c); await fly(c, 250, 390, 900, 0); line(g, 'M250 195 V320 m-15 -16 l15 16 l15 -16', C.mute, 6); await wait(700); const h = chip(g, 700, 390, 'forward and backward', { size: 28, w: 350, fill: C.orange, ink: '#fff' }); await show(h); line(g, 'M428 390 H512 m-14 -13 l14 13 l-14 13', C.mute, 6); },
      async apply() { line(g, 'M700 355 V130 H435 m16 -15 l-16 15 l16 15', C.green, 7); const h = chip(g, 700, 230, 'the update', { size: 28, w: 200, fill: C.green, ink: '#fff' }); await pop(hide(h), 300); await wait(800); await show(T(g, 250, 45, '1.0 + 0.001 = 1.001', 34, C.green, BOLD)); },
    };
  });

  picture('used-or-updated', (p, svg) => {
    const g = G(svg);
    return {
      async used() { for (const [x, t, s, c] of [[260, 'using a weight', 'about three digits', C.blue], [700, 'updating a weight', 'far more', C.purple]]) { const h = G(g, x, 130); T(h, 0, 0, t, 34, C.ink, BOLD); T(h, 0, 48, s, 34, c, BOLD); await show(h); await wait(3200); } }, async rule() { const put = (x, n, t, c) => { const h = G(g, x, 300); range(n).forEach(i => box(h, (i - n / 2) * 62, -30, 54, 60, c)); T(h, 0, 80, n + ' bytes', 38, c, BOLD); T(h, 0, 118, t, 26, C.mute, BOLD); return pop(hide(h), 300); }; await put(700, 4, 'while it is trained', C.purple); await wait(2200); await put(260, 2, 'when it is only used', C.blue); },
      async why() { await clear(svg); T(svg, 480, 60, 'bytes for each parameter', 32, C.mute, BOLD); T(svg, 95, 140, 'to run', 30, C.blue, LEFT); T(svg, 95, 290, 'to train', 30, C.purple, LEFT); const row = async (y, n, c) => { for (const i of range(n)) { box(svg, 95 + i * 48, y, 42, 64, c(i), { rx: 6 }); await wait(45); } }; await row(160, 2, () => C.blue); await wait(500); await row(310, 16, i => [C.purple, C.orange, C.green, C.green][Math.floor(i / 4)]); for (const [i, t, c] of [[0, 'weight', C.purple], [1, 'gradient', C.orange], [2.5, 'two averages', C.green]]) T(svg, 188 + i * 192, 420, t, 26, c, BOLD); },
      async recap() { await clear(svg); for (const [y, t, r, c] of [[180, 'bf16', '1.0 + 0.001 = 1.0', RED], [340, '32 bits', '1.0 + 0.001 = 1.001', C.green]]) { T(svg, 330, y, t, 38, C.mute, RIGHT); await show(T(svg, 380, y, r, 46, c, LEFT)); await wait(700); } },
      async next() { await clear(svg); const d = box(svg, 110, 150, 230, 230, 'none', { stroke: C.mute, 'stroke-width': 7 }); T(svg, 225, 430, 'one device', 32, C.ink, BOLD); const b = box(svg, 480, 90, 1, 330, C.purple); await tween(1200, k => b.setAttribute('width', 370 * k)); T(svg, 665, 265, 'training state', 38, '#fff', BOLD); },
    };
  });

  // ---- the viewer updates a weight; every sum is rounded to the nearest number the format has ----
  picture('update-a-weight', (p, svg) => {
    const g = G(svg), U = [0.0001, 0.0005, 0.001, 0.003, 0.005, 0.01], bx = p.frame.appendChild(el('div', 'play', '<label>Update <input type="range" min="0" max="5" step="1" value="2"></label> <button>bf16</button> <button>fp16</button> <button>fp32</button> <button>Take 10 steps</button> <button>Reset</button>')), I = bx.querySelector('input'), [f1, f2, f3, go, re] = bx.querySelectorAll('button'), F = [f1, f2, f3], N = ['bf16', 'fp16', 'fp32']; let f = 0, w = 1, n = 0;
    bx.style.cssText = 'left:3%;right:3%;top:88%;font:17px system-ui,sans-serif'; I.style.cssText = 'vertical-align:middle;width:120px;min-height:28px'; [...F, go, re].forEach(b => { b.style.cssText = 'font:600 16px system-ui,sans-serif;min-height:42px;margin-left:6px'; });
    const reset = () => { w = 1; n = 0; paint(); }; I.oninput = reset; F.forEach((b, i) => { b.onclick = () => { b.blur(); f = i; reset(); }; }); re.onclick = () => { re.blur(); reset(); }; go.onclick = () => { go.blur(); range(10).forEach(() => { w = near(w + U[I.value], GAP[N[f]]); }); n += 10; paint(); };
    const num = v => v.toFixed(4);
    function paint() {
      const u = U[I.value], gap = GAP[N[f]], one = near(1 + u, gap), exact = 1 + n * u, span = Math.max(0.02, (Math.max(w, exact) - 1) * 1.15), X = v => 110 + (v - 1) / span * 720, k = Math.max(1, Math.ceil(gap / (span / 45))); g.textContent = ''; F.forEach((b, i) => { b.style.background = i === f ? C.green : ''; b.style.color = i === f ? '#fff' : ''; b.setAttribute('aria-pressed', i === f); });
      T(g, 480, 75, '1.0 + ' + u, 46, C.ink, BOLD); T(g, 480, 125, 'is stored in ' + N[f] + ' as ' + num(one), 34, one === 1 ? RED : C.green, BOLD); line(g, 'M95 260 H860', C.mute, 4); if (gap / span * 720 > 9) for (let v = 1; X(v) <= 850; v += gap) S('circle', { cx: X(v), cy: 260, r: 7, fill: C.blue }, g); else line(g, 'M110 260 H850', C.blue, 10);
      T(g, 860, 305, gap / span * 720 > 9 ? 'each dot is a number ' + N[f] + ' has' : N[f] + ': numbers too close to draw', 24, C.blue, RIGHT);
      const a = G(g, X(w), 260); line(a, 'M0 -62 V-16 m-11 -12 l11 12 l11 -12', C.purple, 6); T(a, 0, -74, 'the weight', 26, C.purple, X(w) < 170 ? LEFT : BOLD); if (n) line(g, 'M' + X(exact) + ' 240 V280', C.orange, 6);
      T(g, 110, 385, 'after ' + n + ' steps: ' + num(w), 34, C.purple, LEFT); T(g, 860, 385, 'exact: ' + num(exact), 34, C.orange, RIGHT);
      p.caption.innerHTML = '<p>' + (one === 1 ? 'The update is less than half the gap, so every step rounds back. The weight never moves.' : Math.abs(one - 1 - u) > u * 0.05 ? 'The update is rounded to a whole gap, so every step is too large or too small.' : 'The gap is small beside the update, so the weight learns.') + '</p>';
    }
    paint(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
