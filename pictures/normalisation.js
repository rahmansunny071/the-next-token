// Pictures for "Keeping the numbers in range". The numbers are from chapter 2, sections 7, 8, 10 and 11.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range, softmax } = PLAY.film.attention;
  const all = l => Promise.all(l), LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RIGHT = Object.assign({}, BOLD, { 'text-anchor': 'end' }), neg = (v, d) => v.toFixed(d).replace('-', '−').replace(/^−(0(\.0+)?)$/, '$1');
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const MIX = [C.blue, C.orange, C.green, C.purple], head = (x, y, up) => ' M' + x + ' ' + y + ' m-10 ' + (up ? 11 : -11) + ' l10 ' + (up ? -11 : 11) + ' l10 ' + (up ? 11 : -11);
  // A token's vector as an arrow-like strip whose size can grow.
  function vec(par, x, y, k, n) { const g = G(par, x, y); range(n || 6).forEach(i => S('rect', { x: (i - (n || 6) / 2) * 16, y: -13, width: 14, height: 26, rx: 3, fill: MIX[i % 4], opacity: 0.9 }, g)); put(g, x, y, k); return g; }
  const box = (par, x, y, w, h, t, c, size) => { const g = G(par, x, y); S('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 11, fill: c }, g); g.t = T(g, 0, (size || 23) / 3, t, size || 23, '#fff', BOLD); return g; };
  const plus = (par, x, y) => { const g = G(par, x, y); S('circle', { r: 17, fill: '#fff' }, g); S('circle', { r: 17, fill: 'none', stroke: C.ink, 'stroke-width': 3 }, g); S('path', { d: 'M-8 0 H8 M0 -8 V8', stroke: C.ink, 'stroke-width': 4 }, g); return g; };

  picture('stream-grows', (p, svg) => {
    const floor = 430; line(svg, 'M330 ' + floor + ' H630 V150 M330 ' + floor + ' V150', C.mute, 6); T(svg, 480, 480, "the token's vector", 26, C.ink, BOLD); let y = floor - 6; const pile = G(svg);
    const drop = async (i, ms) => { const c = S('rect', { x: 345, width: 270, height: 20, y: 40, rx: 5, fill: MIX[i % 4] }, pile), to = y - 21; y = to; await tween(ms, k => c.setAttribute('y', 40 + (to - 40) * k * k)); };
    return {
      async deposits() { for (const i of range(12)) await drop(i, 300); T(svg, 690, 300, 'only deposits', 28, C.orange, LEFT); },
      async measured() { await clear(svg); range(36).forEach(i => S('rect', { x: 165 + i * 17.5, y: 215, width: 14, height: 110, rx: 4, fill: C.dark, opacity: 0.75 }, svg)); T(svg, 480, 370, '36 layers', 26, C.mute, BOLD); await pop(vec(svg, 90, 270, 0.55), 300); T(svg, 90, 330, 'size 1', 28, C.blue, BOLD); },
      async size() { const v = vec(svg, 90, 270, 0.55); await tween(900, k => put(v, 90 + 390 * k, 270 - 175 * Math.max(0, k - 0.75) * 4 * (k > 0.75), 0.55 * (1 + 3.5 * k))); put(v, 480, 95, 2.475); T(svg, 680, 108, 'size 4.5', 40, C.orange, LEFT); },
    };
  });

  picture('sharp-softmax', (p, svg) => {
    const g = G(svg), q = chip(g, 220, 150, 'query', { size: 30, w: 150, fill: C.orange, ink: '#fff' }), k = chip(g, 475, 150, 'key', { size: 30, w: 150, fill: C.green, ink: '#fff' }), s = chip(g, 760, 150, 'score', { size: 30, w: 150, fill: C.dark, ink: '#fff' }); T(g, 347, 162, '×', 38, C.ink, BOLD); T(g, 603, 162, '=', 38, C.ink, BOLD);
    const X = i => 240 + i * 240, Y = 430, H = 230; let bars, w, sc;
    const set = async (v, ms) => { const a = bars.map(b => +b.getAttribute('height')), t = softmax(v); await tween(ms, m => bars.forEach((b, i) => { const h = a[i] + (Math.max(2, H * t[i]) - a[i]) * m; b.setAttribute('height', h); b.setAttribute('y', Y - h); })); w.forEach((e, i) => { e.textContent = t[i].toFixed(2); }); };
    return {
      async product() { await pulse(q, 300); await pulse(k, 300); }, async larger() { T(g, 220, 240, '4.5 times', 27, C.orange, BOLD); T(g, 475, 240, '4.5 times', 27, C.green, BOLD); await all([tween(600, m => put(q, 220, 150, 1 + 0.35 * m)), tween(600, m => put(k, 475, 150, 1 + 0.35 * m))]); T(g, 765, 250, 'about 20 times', 29, C.ink, BOLD); await tween(600, m => put(s, 765, 150, 1 + 0.75 * m)); },
      async scores() { await clear(svg); line(svg, 'M120 ' + Y + ' H840', C.mute, 3); T(svg, 95, 60, 'scores', 24, C.mute, BOLD); T(svg, 95, 480, 'weights', 24, C.mute, BOLD); sc = [2, 1, 0].map((v, i) => T(svg, X(i), 68, String(v), 40, C.ink, BOLD)); w = [0, 1, 2].map(i => T(svg, X(i), 480, '', 32, C.ink, BOLD)); bars = [C.blue, C.green, C.purple].map((c, i) => S('rect', { x: X(i) - 60, width: 120, y: Y, height: 0, rx: 8, fill: c }, svg)); },
      blend: () => set([2, 1, 0], 700), async sharpen() { for (const n of [2, 5, 10, 20]) { sc.forEach((e, i) => { e.textContent = String([2, 1, 0][i] * n); }); await set([2 * n, n, 0], 380); } T(svg, 720, 300, 'a copy of one token', 28, C.orange, BOLD); },
    };
  });

  picture('loud-detector', (p, svg) => {
    const Z = 330, U = 62, d = G(svg, 740, 220); S('circle', { r: 80, fill: '#fff' }, d); const ring = S('circle', { r: 80, fill: 'none', stroke: C.mute, 'stroke-width': 8 }, d); T(d, 0, -6, 'needs', 24, C.ink, BOLD); T(d, 0, 26, 'both', 24, C.ink, BOLD); const st = T(svg, 740, 345, '', 32, C.mute, BOLD); line(svg, 'M90 ' + Z + ' H590', C.mute, 3); T(svg, 70, Z + 8, '0', 24, C.mute, BOLD); const B = G(svg);
    const bar = async (x, v, c, t, name) => { const r = S('rect', { x: x - 45, width: 90, y: Z, height: 0, rx: 7, fill: c }, B), up = v > 0; await tween(500, k => { const h = Math.abs(v) * U * k; r.setAttribute('height', h); r.setAttribute('y', up ? Z - h : Z); }); T(B, x, up ? Z - v * U - 14 : Z - v * U + 32, t, 30, c, BOLD); T(B, x, 500, name, 23, C.mute, BOLD); };
    return {
      async parts() { await bar(170, 1, C.green, '1', 'one alone'); }, async quiet() { await bar(330, -1.5, C.orange, '−1.5', 'the bias'); await bar(490, -0.5, C.mute, '−0.5', 'together'); st.textContent = 'stays silent'; },
      async loud() { B.textContent = ''; st.textContent = ''; await bar(170, 4.5, C.green, '4.5', 'one alone'); await bar(330, -1.5, C.orange, '−1.5', 'the bias'); await bar(490, 3, C.green, '3', 'together'); }, async fires() { ring.setAttribute('stroke', C.orange); st.textContent = 'fires, wrongly'; st.setAttribute('fill', C.orange); await pulse(d, 500); },
      async meaning() { await clear(svg); const a = vec(svg, 250, 240, 1.2), b = vec(svg, 700, 240, 1.2); T(svg, 455, 256, '=', 46, C.ink, BOLD); await tween(1100, k => put(b, 700, 240, 1.2 + 2.6 * k)); T(svg, 250, 360, 'size 1', 27, C.mute, BOLD); T(svg, 700, 360, 'size 4.5', 27, C.mute, BOLD); T(svg, 455, 440, 'the same pattern', 30, C.ink, BOLD); },
    };
  });

  // ---- LayerNorm on (2, 4, 6, 8) ----
  const mean = v => v.reduce((a, b) => a + b, 0) / v.length, spread = v => { const m = mean(v); return Math.sqrt(mean(v.map(x => (x - m) * (x - m)))); }, LN = v => { const m = mean(v), s = spread(v) || 1; return v.map(x => (x - m) / s); }, RMS = v => { const s = Math.sqrt(mean(v.map(x => x * x))) || 1; return v.map(x => x / s); };
  picture('layer-norm', (p, svg) => {
    const knob = G(svg, 480, 235); S('circle', { r: 105, fill: C.dark }, knob); const tick = S('path', { d: 'M0 -40 V-90', stroke: C.gold, 'stroke-width': 12, 'stroke-linecap': 'round' }, knob); T(svg, 480, 395, 'normalisation', 30, C.ink, BOLD);
    const Z = 270, X = i => 270 + i * 140; let U = 24, v, R, N, note;
    const draw = () => v.forEach((k, i) => { const h = Math.abs(k) * U; R[i].setAttribute('height', Math.max(2, h)); R[i].setAttribute('y', k > 0 ? Z - h : Z); });
    const label = d => v.forEach((k, i) => { N[i].textContent = neg(k, d); N[i].setAttribute('y', k >= 0 ? Z - Math.abs(k) * U - 12 : Z + Math.abs(k) * U + 32); });
    const to = async (nv, nu, d, ms) => { const a = v, u = U; N.forEach(e => { e.textContent = ''; }); await tween(ms || 800, k => { v = a.map((x, i) => x + (nv[i] - x) * k); U = u + (nu - u) * k; draw(); }); label(d); };
    return {
      async volume() { const a = vec(svg, 160, 235, 2.6), b = [vec(svg, 800, 235, 1.4)]; hide(b[0]); await tween(900, k => tick.setAttribute('transform', 'rotate(' + (110 - 110 * k) + ')')); await fade(b[0], 1, 300); T(svg, 160, 330, 'any size', 25, C.mute, BOLD); T(svg, 800, 330, 'a fixed size', 25, C.mute, BOLD); },
      async vector() { await clear(svg); line(svg, 'M170 ' + Z + ' H790', C.mute, 3); v = [2, 4, 6, 8]; R = v.map((_, i) => S('rect', { x: X(i) - 45, width: 90, y: Z, height: 0, rx: 7, fill: MIX[i] }, svg)); N = v.map((_, i) => T(svg, X(i), 0, '', 32, C.ink, BOLD)); note = T(svg, 480, 480, 'the numbers of one token', 26, C.mute, BOLD); const t = v; v = [0, 0, 0, 0]; await to(t, U, 0); },
      async centre() { note.textContent = 'minus the mean, 5'; await to([-3, -1, 1, 3], 40, 0); }, async divide() { note.textContent = 'divided by the spread, 2.236'; await to(LN([2, 4, 6, 8]), 90, 3); },
      async same() { note.textContent = '10, 20, 30, 40'; const o = LN([10, 20, 30, 40]); await to([10, 20, 30, 40], 5, 0, 500); await wait(500); note.textContent = 'after LayerNorm: the same numbers'; await to(o, 90, 3, 900); },
    };
  });

  // ---- the two places for the norm ----
  picture('norm-place', (p, svg) => {
    const col = (x, title) => { const g = G(svg); T(g, x + 60, 505, title, 26, C.ink, BOLD); return g; }, stream = (g, x) => { line(g, 'M' + x + ' 470 V62' + head(x, 62, true), C.blue, 11); [380, 200].forEach((y, i) => { line(g, 'M' + x + ' ' + (y + 60) + ' H' + (x + 160) + ' V' + (y + 24) + ' M' + (x + 160) + ' ' + (y - 24) + ' V' + (y - 45) + ' H' + (x + 22), C.mute, 5); box(g, x + 160, y, 180, 46, i ? 'feed-forward' : 'attention', i ? C.green : C.orange, 22); plus(g, x, y - 45); }); };
    const A = col(150, '2017: after the addition'), B = hide(col(620, 'GPT-2: in front of each part')); stream(A, 150); stream(B, 620); let na = [], nb = [];
    return {
      async post() { na = [290, 110].map(y => hide(box(A, 150, y, 96, 36, 'norm', C.purple, 22))); for (const n of na) await pop(n, 300); },
      async blocked() { const l = G(svg); for (const [a, b] of [[64, 90], [130, 270], [310, 465]]) { line(l, 'M118 ' + a + ' V' + b + head(118, b, false), C.orange, 5); await wait(280); } T(l, 100, 250, 'gradient', 22, C.orange, RIGHT); all(na.map(n => pulse(n, 500))).catch(() => {}); },
      async pre() { await fade(B, 1, 400); nb = [425, 245].map(y => hide(box(B, 780, y, 96, 32, 'norm', C.purple, 21))); for (const n of nb) await pop(n, 300); },
      async clean() { const l = line(svg, 'M588 64 V465' + head(588, 465, false), C.orange, 6); await fade(hide(l), 1, 400); }, async deep() { await all(nb.map(n => pulse(n, 600))); },
    };
  });

  picture('final-norm', (p, svg) => {
    line(svg, 'M480 500 V300', C.blue, 12); const L = range(5).map(i => box(svg, 480, 470 - i * 34, 260, 28, i === 4 ? 'the last layer' : '', C.dark, 19)), up = G(svg); let v;
    return {
      async grown() { line(up, 'M480 315 V290', C.blue, 12); v = vec(svg, 480, 245, 1); await tween(900, k => put(v, 480, 245, 1 + 1.7 * k)); T(up, 640, 255, 'what size?', 28, C.orange, LEFT); },
      async last() { const n = box(svg, 480, 165, 230, 44, 'the final norm', C.purple, 24); await pop(hide(n), 350); const o = vec(svg, 480, 100, 1.2); await pop(o, 1); put(o, 480, 100, 1.2); T(svg, 560, 109, 'a fixed size', 25, C.purple, LEFT); line(up, 'M480 75 V52' + head(480, 52, true), C.mute, 5); T(svg, 480, 34, 'the scores', 25, C.ink, BOLD); },
      async again() { await clear(svg); const lay = (y, k) => { const v = vec(svg, 160, y, k), n = box(svg, 380, y, 110, 46, 'norm', C.purple, 24); line(svg, 'M455 ' + y + ' H520 m-13 -11 l13 11 l-13 11', C.mute, 5); const o = vec(svg, 610, y, 1.3); hide(o); return [v, n, o, box(svg, 820, y, 170, 60, 'a part', C.dark, 25)]; }, r = [lay(120, 0.7), lay(265, 1.4), lay(410, 2.2)]; T(svg, 160, 500, 'any size', 24, C.mute, BOLD); T(svg, 610, 500, 'the same size', 24, C.mute, BOLD); await wait(500); for (const [, n, o] of r) { await pulse(n, 250); await fade(o, 1, 250); } },
      async next() { await clear(svg); const P = [['embedding', C.blue], ['attention', C.orange], ['feed-forward', C.green], ['norm', C.purple], ['+', C.dark], ['position', C.gold]], at = [[190, 120], [480, 90], [770, 130], [230, 400], [500, 430], [760, 390]], B = P.map(([t, c], i) => box(svg, at[i][0], at[i][1], 210, 62, t, c, 26)); await wait(900); await all(B.map((b, i) => fly(b, 480, 435 - i * 70, 1200))); await wait(600); },
    };
  });

  // ---- a vector of four numbers, and the two norms, computed ----
  picture('norm-yourself', (p, svg) => {
    const g = G(svg), bx = p.frame.appendChild(el('div', 'play', '<button>GPT-2: LayerNorm</button><button>Later models: RMSNorm</button><br><label>Multiply by <input type="range" min="0.5" max="5" step="0.5" value="1"></label> <label>Add <input type="range" min="0" max="10" step="1" value="0"></label>')), B = [...bx.querySelectorAll('button')], I = [...bx.querySelectorAll('input')]; let rms = false; const say = t => { p.caption.innerHTML = '<p>' + t + '</p>'; };
    bx.style.cssText = 'left:4%;right:4%;top:73%;font:17px system-ui,sans-serif;line-height:2'; B.forEach((b, i) => { b.style.cssText = 'font:600 17px system-ui,sans-serif;min-height:44px'; b.onclick = () => { b.blur(); rms = !!i; draw(); }; }); I.forEach(i => { i.style.cssText = 'vertical-align:middle;width:170px;min-height:28px'; i.oninput = draw; });
    function bars(x0, z, v, u, d) { v.forEach((k, i) => { const h = Math.max(2, Math.abs(k) * u), x = x0 + i * 95; S('rect', { x: x - 32, width: 64, y: k > 0 ? z - h : z, height: h, rx: 6, fill: MIX[i] }, g); T(g, x, k >= 0 ? z - h - 10 : z + h + 26, neg(k, d), 23, C.ink, BOLD); }); line(g, 'M' + (x0 - 50) + ' ' + z + ' H' + (x0 + 335), C.mute, 3); }
    function draw() {
      const m = +I[0].value, a = +I[1].value, v = [2, 4, 6, 8].map(x => x * m + a), o = (rms ? RMS : LN)(v); g.textContent = ''; B.forEach((b, i) => b.classList.toggle('primary', !!i === rms)); T(g, 242, 38, 'what goes in', 24, C.mute, BOLD); T(g, 712, 38, 'what comes out', 24, C.mute, BOLD); bars(100, 330, v, 5, v.every(x => x % 1 === 0) ? 0 : 1); bars(570, rms ? 280 : 215, o, 75, 3);
      say(rms ? (a ? 'RMSNorm only sets the size, so adding to every number changes what comes out.' : 'RMSNorm drops one step: it does not subtract the mean. It keeps the proportions. Now add to every number.') : (m !== 1 || a ? 'What comes out has not changed. LayerNorm removes both the size and the shift.' : 'Multiply every number, or add to it, and watch what comes out.'));
    }
    draw(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
