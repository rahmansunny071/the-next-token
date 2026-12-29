// Pictures for "Something has to compute". The shapes and the example are from chapter 2, sections 6 and 10.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const all = l => Promise.all(l), rnd = n => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1, LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), HUE = [C.green, C.blue, C.purple];
  function strip(par, x, y, colors, seed, n, w, h) { n = n || 8; w = w || 24; h = h || 40; const g = G(par, x, y); g.c = []; range(n).forEach(i => colors.forEach((c, k) => g.c.push(S('rect', { x: (i - n / 2) * w, y: -h / 2, width: w - 2, height: h, rx: Math.min(4, w / 4), fill: c, opacity: (0.3 + 0.7 * rnd(seed[k] * 7 + i * 3)) * (k ? 0.5 : 1) }, g)))); return g; }
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const arrow = (par, x, y1, y2, c) => { const s = y2 > y1 ? -1 : 1; return line(par, 'M' + x + ' ' + y1 + ' V' + y2 + ' m-10 ' + s * 11 + ' l10 ' + -s * 11 + ' l10 ' + s * 11, c || C.mute, 5); };
  const relu = z => Math.max(0, z), gelu = z => z / (1 + Math.exp(-1.702 * z));

  picture('ffn-blend', (p, svg) => {
    const V = HUE.map((c, i) => strip(svg, 200 + i * 280, 440, [c], [i + 2], 8, 26)), mid = G(svg); T(svg, 480, 505, 'values', 24, C.mute, BOLD); let L = [];
    return {
      async average() { V.forEach((v, i) => line(mid, 'M' + v.pos.x + ' 412 L' + (480 + (i - 1) * 40) + ' 345', C.orange, [9, 4, 6][i])); await fade(hide(mid), 1, 400); const s = strip(svg, 480, 315, [C.green, C.purple], [2, 4], 8, 30); await pop(s, 300); L.push(s, T(svg, 640, 324, 'a blend', 26, C.ink, LEFT)); },
      async stack() { let q = 315; for (const y of [205, 95]) { const a = arrow(svg, 480, q - 28, y + 28, C.orange), s = strip(svg, 480, y, [C.green, C.purple, C.blue], [y, 4, y + 3], 8, 30), t = T(svg, 640, y + 9, 'a blend of blends', 26, C.ink, LEFT); L.push(a, s, t); await all([fade(hide(a), 1, 200), pop(s, 250), fade(hide(t), 1, 200)]); q = y; } },
      async network() { await clear(svg); const box = (y, c, t) => { const g = G(svg, 480, y); S('rect', { x: -390, y: -48, width: 780, height: 96, rx: 18, fill: c }, g); g.t = T(g, 0, 10, t, 31, '#fff', BOLD); return hide(g); }; p.a = box(385, C.orange, 'attention'); p.f = box(200, C.green, 'feed-forward network'); arrow(svg, 480, 505, 440); await pop(p.a, 300); arrow(svg, 480, 332, 254); await pop(p.f, 350); arrow(svg, 480, 146, 90); },
      async each() { p.f.t.textContent = ''; const n = ['Eiffel', 'Tower', 'is'].map((w, i) => { const g = G(p.f, (i - 1) * 250, 0); S('rect', { x: -110, y: -36, width: 220, height: 72, rx: 12, fill: '#fff', opacity: 0.92 }, g); T(g, 0, 9, w, 26, C.green, BOLD); return hide(g); }); for (const g of n) await pop(g, 260); T(svg, 480, 60, 'the same weights at every position', 25, C.ink, BOLD); },
    };
  });

  // ---- 768, 3,072, 768 ----
  picture('ffn-shape', (p, svg) => {
    const X = strip(svg, 480, 465, [C.blue, C.orange], [3, 8], 16, 13, 34), was = T(svg, 270, 473, '', 23, C.blue, Object.assign({}, BOLD, { 'text-anchor': 'end' })), got = T(svg, 690, 473, '', 23, C.orange, LEFT); T(svg, 480, 515, "the token's vector after attention", 22, C.mute, BOLD); let mid, neg = i => rnd(i * 5 + 1) < 0.55;
    const tag = async (y, t) => { const g = T(svg, 480, y, t, 24, C.ink, BOLD); await fade(hide(g), 1, 250); return g; };
    const cone = (y1, w1, y2, w2) => S('path', { d: `M${480 - w1} ${y1} H${480 + w1} L${480 + w2} ${y2} H${480 - w2}Z`, fill: C.green, opacity: 0.14 }, svg);
    return {
      async was() { was.textContent = 'what it already was'; await pulse(X, 500); }, async fetched() { got.textContent = 'what attention fetched'; await pulse(X, 500); },
      async expand() { was.textContent = '768 numbers'; was.setAttribute('fill', C.ink); got.textContent = ''; cone(445, 104, 303, 416); T(svg, 480, 385, 'the first matrix', 25, C.green, BOLD); mid = strip(svg, 480, 280, [C.dark], [6], 64, 13, 42); await pop(mid, 500); await tag(240, '3,072 numbers'); },
      async bend() { await all([...mid.c].map((r, i) => (neg(i) ? fade(r, 0.05, 500) : null))); const t = T(svg, 896, 240, 'activation function', 21, C.mute, Object.assign({}, BOLD, { 'text-anchor': 'end' })); await fade(hide(t), 1, 200); },
      async project() { cone(222, 416, 92, 104); T(svg, 480, 165, 'the second matrix', 25, C.green, BOLD); await pop(strip(svg, 480, 70, [C.purple], [11], 16, 13, 34), 400); await tag(38, '768 numbers'); },
    };
  });

  // ---- six of the detectors ----
  const SC = [1.4, -0.8, 0.5, -1.6, 2.1, -0.3];
  picture('ffn-detect', (p, svg) => {
    const x = i => 155 + i * 130, V = strip(svg, 480, 480, [C.blue, C.orange], [3, 8], 12, 24, 36), B = [], P = [], N = []; T(svg, 780, 488, "the token's vector", 22, C.mute, BOLD); const base = G(svg);
    SC.forEach((s, i) => { const g = G(svg, x(i), 370); S('circle', { r: 40, fill: '#fff' }, g); S('circle', { r: 40, fill: 'none', stroke: C.dark, 'stroke-width': 4 }, g); P.push(g); }); T(svg, 905, 380, '…', 38, C.mute, BOLD);
    return {
      async pattern() { await all(P.map(async (g, i) => { await wait(i * 90); const s = G(g); range(9).forEach(k => S('rect', { x: -23 + (k % 3) * 16, y: -23 + Math.floor(k / 3) * 16, width: 14, height: 14, rx: 3, fill: C.dark, opacity: rnd(i * 13 + k) > 0.5 ? 0.85 : 0.12 }, s)); await fade(hide(s), 1, 300); })); },
      async scores() { S('path', { d: 'M90 190 H870', stroke: C.mute, 'stroke-width': 3 }, base); T(base, 60, 197, '0', 24, C.mute, BOLD); await all(P.map(async (g, i) => { line(base, 'M' + (480 + (i - 2.5) * 30) + ' 458 L' + x(i) + ' 414', '#cbbf9f', 3); const r = S('rect', { x: x(i) - 26, width: 52, y: 190, height: 0, rx: 6, fill: SC[i] > 0 ? C.green : C.orange }, svg); B.push(r); await tween(700, t => { const h = Math.abs(SC[i]) * 60 * t; r.setAttribute('height', h); r.setAttribute('y', SC[i] > 0 ? 190 - h : 190); }); })); N.push(T(svg, 480, 40, 'how well it matches', 25, C.ink, BOLD)); },
      async relu() { N[0].textContent = 'after ReLU'; await all(B.map((r, i) => (SC[i] < 0 ? tween(700, t => r.setAttribute('height', -SC[i] * 60 * (1 - t))) : null))); SC.forEach((s, i) => s < 0 && T(svg, x(i), 180, '0', 26, C.mute, BOLD)); },
      async fires() { await all(P.map(async (g, i) => { const on = SC[i] > 0; T(svg, x(i), 310, on ? 'fires' : 'silent', 23, on ? C.green : C.mute, BOLD); if (on) { g.querySelectorAll('circle')[1].setAttribute('stroke', C.green); g.querySelectorAll('circle')[1].setAttribute('stroke-width', 8); await pulse(g, 500); } else await fade(g, 0.35, 400); })); },
    };
  });

  picture('ffn-write', (p, svg) => {
    const Y = i => 60 + i * 62, D = [], R = []; SC.forEach((s, i) => { const on = s > 0, g = G(svg, 150, Y(i)); S('circle', { r: 24, fill: on ? C.green : '#fff' }, g); S('circle', { r: 24, fill: 'none', stroke: on ? C.green : C.mute, 'stroke-width': 3 }, g); T(g, -40, 8, on ? 'fires' : 'silent', 21, on ? C.green : C.mute, Object.assign({}, BOLD, { 'text-anchor': 'end' })); if (!on) g.setAttribute('opacity', 0.5); D.push(g); }); const outT = T(svg, 200, 488, '', 24, C.ink, BOLD), rs = G(svg); let sum;
    return {
      async rows() { await all(SC.map(async (s, i) => { await wait(i * 90); line(rs, 'M178 ' + Y(i) + ' H300', '#cbbf9f', 4); const r = strip(rs, 590, Y(i), [C.purple], [i + 30], 16, 34, 38); R.push([i, r]); await fade(hide(r), 1, 300); })); },
      async add() { outT.textContent = 'the output'; let k = 0; for (const [i, r] of R.sort((a, b) => a[0] - b[0])) { if (SC[i] < 0) continue; const c = strip(svg, 590, Y(i), [C.purple], [i + 30], 16, 34, 38); c.setAttribute('opacity', 1); T(rs, 240, Y(i) - 10, '× ' + SC[i].toFixed(1), 21, C.green, BOLD); await fly(c, 590, 480, 650); c.remove(); if (sum) sum.remove(); sum = strip(svg, 590, 480, [C.green, C.purple], [++k * 5, k], 16, 34, 44); await pulse(sum, 250); } },
      silent: () => all(R.map(([i, r]) => (SC[i] < 0 ? fade(r, 0.15, 400) : null))),
      async rules() { await clear(svg); const g = G(svg, 480, 240); const a = chip(g, -210, 0, 'if it looks like this', { size: 28, w: 330, fill: C.dark, ink: '#fff' }), b = chip(g, 230, 0, 'add that', { size: 28, w: 220, fill: C.purple, ink: '#fff' }); line(g, 'M-35 0 H108 m-14 -12 l14 12 l-14 12', C.ink, 6); hide(g); await pop(g, 350); T(svg, 480, 345, '3,072 rules', 32, C.ink, BOLD); },
    };
  });

  // ---- one detector for the pair ----
  picture('eiffel-tower', (p, svg) => {
    const w = (x, t, o) => chip(svg, x, 440, t, Object.assign({ size: 38, w: 190, stroke: '#cbbf9f' }, o || {})), E = w(330, 'Eiffel'), W = w(560, 'Tower', { fill: C.gold }), back = G(svg), v = G(svg, 560, 300); let d, bar, lab, th;
    const part = (x, t, c) => { const g = G(v, x, 0); S('rect', { x: -88, y: -25, width: 176, height: 50, rx: 9, fill: c }, g); T(g, 0, 9, t, 24, '#fff', BOLD); return g; }, own = part(0, 'Tower', C.blue); arrow(back, 560, 405, 332);
    const level = async k => { lab.textContent = ''; const a = +bar.getAttribute('height'); await tween(600, t => { const h = a + (k * 62 - a) * t; bar.setAttribute('height', h); bar.setAttribute('y', 215 - h); }); const on = k > 1.5; bar.setAttribute('fill', on ? C.green : C.mute); d.querySelectorAll('circle')[1].setAttribute('stroke', on ? C.green : C.mute); lab.textContent = on ? 'it fires' : 'it stays silent'; lab.setAttribute('fill', on ? C.green : C.mute); };
    return {
      async gather() { const l = line(back, 'M330 405 C330 350 400 350 440 322', C.orange, 7); await fade(hide(l), 1, 300); p.got = part(0, 'Eiffel', C.orange); hide(p.got); p.link = l; await all([fly(own, 92, 0, 400), fly(p.got, -92, 0, 400), fade(p.got, 1, 400)]); },
      async match() { d = G(svg, 560, 160); S('circle', { r: 58, fill: '#fff' }, d); S('circle', { r: 58, fill: 'none', stroke: C.mute, 'stroke-width': 7 }, d); T(d, 0, -6, 'Eiffel', 22, C.orange, BOLD); T(d, 0, 22, 'Tower', 22, C.blue, BOLD); line(back, 'M560 270 V222', C.mute, 5); await pop(d, 350); lab = T(svg, 560, 75, '', 27, C.green, BOLD); },
      async bias() { const g = G(svg); S('rect', { x: 755, y: 60, width: 56, height: 155, rx: 8, fill: '#fff' }, g); bar = S('rect', { x: 755, y: 215, width: 56, height: 0, rx: 8, fill: C.green }, g); th = line(g, 'M735 122 H831', C.ink, 5); T(g, 845, 130, 'the bias', 22, C.ink, LEFT); T(g, 783, 250, 'the match', 22, C.mute, BOLD); await fade(hide(g), 1, 300); await level(2); },
      async alone() { fade(E, 0, 300).catch(() => {}); fade(p.link, 0, 300).catch(() => {}); fade(p.got, 0, 300).catch(() => {}); await fly(own, 0, 0, 400); await level(1); },
      async both() { fade(E, 1, 300).catch(() => {}); fade(p.link, 1, 300).catch(() => {}); fade(p.got, 1, 300).catch(() => {}); await fly(own, 92, 0, 400); await level(2); },
      async write() { const s = strip(svg, 250, 160, [C.purple], [31], 8, 30, 46); line(back, 'M500 160 H384 m14 -11 l-14 11 l14 11', C.green, 6); await pop(s, 350); T(svg, 250, 215, 'what the pair implies', 24, C.purple, BOLD); },
    };
  });

  // ---- ReLU and GELU, both computed ----
  function curve(par, f, c, w, X, Y, a, b) { return S('path', { d: range(121).map(i => { const z = a + (b - a) * i / 120; return (i ? 'L' : 'M') + X(z).toFixed(1) + ' ' + Y(f(z)).toFixed(1); }).join(' '), fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, par); }
  picture('gelu-curve', (p, svg) => {
    const X = z => 480 + z * 115, Y = v => 400 - v * 105, ax = G(svg); line(ax, 'M110 400 H850 M480 460 V50', '#b9a97f', 3); T(ax, 850, 435, 'input', 22, C.mute, Object.assign({}, BOLD, { 'text-anchor': 'end' })); T(ax, 498, 68, 'output', 22, C.mute, LEFT); const r = curve(svg, relu, C.orange, 8, X, Y, -3, 3), name = T(svg, 700, 130, 'ReLU', 30, C.orange, Object.assign({}, BOLD, { 'text-anchor': 'end' })), dot = S('circle', { r: 14, fill: C.dark, opacity: 0 }, svg), note = T(svg, 260, 350, '', 26, C.orange, BOLD);
    return {
      async flat() { note.textContent = 'slope: zero'; const l = curve(svg, relu, C.gold, 14, X, Y, -3, 0); await fade(hide(l), 0.8, 300); p.l = l; },
      async dead() { dot.setAttribute('cx', X(-2)); dot.setAttribute('cy', Y(0)); await fade(hide(dot), 1, 250); note.textContent = 'no gradient, no way back'; },
      async smooth() { fade(p.l, 0, 250).catch(() => {}); fade(dot, 0, 250).catch(() => {}); note.textContent = ''; r.setAttribute('opacity', 0.35); const g = curve(svg, gelu, C.green, 9, X, Y, -3, 3), n = g.getTotalLength(); g.setAttribute('stroke-dasharray', n); T(svg, 700, 172, 'GELU', 30, C.green, Object.assign({}, BOLD, { 'text-anchor': 'end' })); await tween(1300, t => g.setAttribute('stroke-dashoffset', n * (1 - t))); },
      async small() { note.textContent = 'a small slope'; note.setAttribute('fill', C.green); dot.setAttribute('fill', C.green); dot.setAttribute('opacity', 1); await tween(1500, t => { const z = -2 + 1.6 * t; dot.setAttribute('cx', X(z)); dot.setAttribute('cy', Y(gelu(z))); }); },
    };
  });

  picture('gather-process', (p, svg) => {
    const X = i => 210 + i * 180, cols = range(4).map(i => { const s = strip(svg, X(i), 450, [[C.green, C.blue, C.purple, C.gold][i]], [i + 2], 6, 24, 40); return s; }), a = G(svg), f = G(svg); T(svg, 480, 508, 'positions', 22, C.mute, BOLD);
    return {
      async between() { S('rect', { x: 110, y: 240, width: 740, height: 140, rx: 16, fill: C.orange, opacity: 0.16 }, a); T(a, 480, 269, 'attention: between positions', 25, C.orange, BOLD); await fade(hide(a), 1, 250); for (const [i, j] of [[0, 3], [1, 3], [0, 2], [1, 2], [0, 1]]) { const l = line(a, 'M' + X(i) + ' 372 L' + X(j) + ' 286', C.orange, 5); fade(hide(l), 1, 250).catch(() => {}); await wait(130); } range(4).forEach(i => arrow(a, X(i), 420, 390)); },
      async within() { T(f, 480, 38, 'feed-forward network: within each position', 25, C.green, BOLD); range(4).forEach(i => { const g = G(f, X(i), 122); S('path', { d: 'M-30 66 L-70 0 L-30 -66 H30 L70 0 L30 66Z', fill: C.green }, g); arrow(f, X(i), 234, 200); hide(g); pop(g, 350).catch(() => {}); }); await wait(400); },
      async share() { await clear(svg); const b = G(svg, 0, 240); S('rect', { x: 120, y: -55, width: 240, height: 110, rx: 10, fill: C.orange }, b); S('rect', { x: 366, y: -55, width: 474, height: 110, rx: 10, fill: C.green }, b); T(b, 240, 10, 'attention', 28, '#fff', BOLD); T(b, 603, 10, 'feed-forward network', 28, '#fff', BOLD); await fade(hide(b), 1, 300); T(svg, 480, 145, 'the weights of one layer', 26, C.mute, BOLD); T(svg, 603, 335, 'two thirds', 30, C.green, BOLD); },
      async again() { await clear(svg); const s = [['Eiffel', C.orange], ['Tower', C.blue]].map(([t, c], i) => chip(svg, 170, 190 + i * 130, t, { size: 32, w: 170, fill: c, ink: '#fff' })); await wait(500); await all(s.map((e, i) => fly(e, 320, 222 + i * 64, 700))); const g = G(svg, 560, 255); S('path', { d: 'M-40 100 L-90 0 L-40 -100 H40 L90 0 L40 100Z', fill: C.green }, g); T(g, 0, -2, 'feed-', 24, '#fff', BOLD); T(g, 0, 26, 'forward', 24, '#fff', BOLD); await pop(hide(g), 350); line(svg, 'M662 255 H720 m-13 -11 l13 11 l-13 11', C.ink, 6); await wait(1500); await pop(strip(svg, 815, 255, [C.purple], [31], 6, 28, 54), 400); T(svg, 815, 320, 'the consequence', 23, C.purple, BOLD); },
      async next() { await clear(svg); const v = strip(svg, 480, 330, [C.blue], [3], 12, 36, 50); T(svg, 480, 390, "the token's vector", 24, C.mute, BOLD); await wait(400); const u = strip(svg, 480, 130, [C.purple], [31], 12, 36, 50); await pop(u, 300); T(svg, 480, 470, 'add, or replace?', 28, C.orange, BOLD); await fly(u, 480, 235, 900); T(svg, 230, 245, '+', 48, C.ink, BOLD); await wait(800); },
    };
  });

  // ---- one detector to set. A pattern that is present adds 1 to the match. ----
  picture('detector-yourself', (p, svg) => {
    const g = G(svg), box = p.frame.appendChild(el('div', 'play', '<button>this token is "Tower"</button><button>the previous token was "Eiffel"</button><button>GELU</button><br><label>Bias <input type="range" min="-2.5" max="0" step="0.1" value="-1.5"></label>')), B = [...box.querySelectorAll('button')], I = box.querySelector('input'), on = [true, true, false]; const say = t => { p.caption.innerHTML = '<p>' + t + '</p>'; };
    box.style.cssText = 'left:4%;right:4%;top:73%;font:17px system-ui,sans-serif;line-height:2'; I.style.cssText = 'vertical-align:middle;width:260px;min-height:28px'; I.oninput = draw; B.forEach((b, i) => { b.style.cssText = 'font:600 17px system-ui,sans-serif;min-height:44px'; b.onclick = () => { b.blur(); on[i] = !on[i]; draw(); }; }); const F = v => v.toFixed(1).replace('-', '−').replace('−0.0', '0.0');
    function draw() {
      const b = +I.value, z = on[0] + on[1] + b, f = on[2] ? gelu : relu, y = f(z), X = v => 260 + v * 85, Y = v => 270 - v * 85, fires = z > 0.0001; g.textContent = ''; B.forEach((e, i) => e.classList.toggle('primary', on[i])); B[2].textContent = on[2] ? 'GELU, as in GPT-2' : 'ReLU';
      line(g, 'M20 270 H480 M260 300 V60', '#b9a97f', 3); curve(g, f, C.green, 7, X, Y, -2.7, 2.4); S('circle', { cx: X(z), cy: Y(y), r: 13, fill: fires ? C.green : C.mute }, g); T(g, 260, 340, 'the match: ' + (+on[0]) + ' + ' + (+on[1]) + ' − ' + (-b).toFixed(1) + ' = ' + F(z), 23, C.ink, BOLD);
      T(g, 730, 90, fires ? 'it fires' : 'it stays silent', 34, fires ? C.green : C.mute, BOLD); const s = strip(g, 730, 190, [C.purple], [31], 10, 34, 60); s.setAttribute('opacity', Math.min(1, Math.abs(y) / 1.1)); S('rect', { x: 555, y: 155, width: 350, height: 70, rx: 9, fill: 'none', stroke: C.purple, 'stroke-width': 2, 'stroke-dasharray': '8 7' }, g); T(g, 730, 265, 'its row, multiplied by ' + y.toFixed(2).replace('-', '−').replace('−0.00', '0.00'), 23, C.purple, BOLD);
      const one = 1 + b > 0.0001, two = 2 + b > 0.0001; say(b > -0.05 ? 'With no bias, any part of the pattern is enough.' : one ? 'With this bias one of the two is already enough. Lower it until only the pair fires.' : two ? 'With this bias only the pair makes it fire. Take one of the two away.' : 'With this bias even the pair is not enough.');
    }
    draw(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
