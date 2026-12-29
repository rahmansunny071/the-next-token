// Pictures for "Several questions at once". The sentence, the kinds of head and the numbers are from chapter 2, sections 4 and 10.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, tween, loop, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const all = l => Promise.all(l), WORDS = "The animal didn't cross the street because it was too tired".split(' '), ANIMAL = 1, IT = 7, TIRED = 10, rnd = n => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1;
  function sentence(par, y) { const g = WORDS.map(w => chip(par, 0, y, w, { size: 22, stroke: '#cbbf9f' })), sum = g.reduce((a, c) => a + c.w, 0) + 8 * 10; let x = 480 - sum / 2; g.forEach(c => { put(c, x + c.w / 2, y); x += c.w + 8; }); return g; }
  const mark = (c, color) => { c.rect.setAttribute('stroke', color); c.rect.setAttribute('stroke-width', 5); };
  // A path over the words, from a word to "it".
  const look = async (par, a, b, y, color, w, ms) => { const h = Math.abs(a - b) * 0.42 + 25, p = line(par, 'M' + a + ' ' + y + ' C' + a + ' ' + (y - h) + ' ' + b + ' ' + (y - h) + ' ' + b + ' ' + y, color, w), n = p.getTotalLength(); p.setAttribute('stroke-dasharray', n); await tween(ms || 700, k => p.setAttribute('stroke-dashoffset', n * (1 - k))); return p; };
  // A strip of cells in one colour, or in a mix of two.
  function strip(par, x, y, colors, n, seed, w) { w = w || 20; const g = G(par, x, y); g.w = n * w; range(n).forEach(i => colors.forEach((c, k) => S('rect', { x: (i - n / 2) * w, y: -20, width: w - 2, height: 40, rx: 4, fill: c, opacity: (0.35 + 0.65 * rnd(seed + i * 3 + k * 17)) * (k ? 0.5 : 1) }, g))); return g; }
  const whole = par => T(par, 480, 515, 'This sentence is read whole, with no causal mask.', 21, C.mute);
  const said = (par, x, y, t, color) => T(par, x, y, t, 24, color, BOLD);

  picture('one-head', (p, svg) => {
    const back = G(svg), W = sentence(svg, 270); mark(W[IT], C.gold); whole(svg); const X = i => W[i].pos.x;
    return {
      async single() { p.old = await all(range(11).filter(i => i !== IT).map(i => look(back, X(i), X(IT), 246, C.orange, 2 + 6 * rnd(i + 4), 900))); const l = line(back, 'M' + X(IT) + ' 296 V370', C.orange, 6); p.old.push(l); const s = strip(svg, X(IT), 400, [C.orange], 8, 3); p.one = s; await pop(s, 350); },
      async refers() { p.old && p.old.forEach(e => fade(e, 0, 300).catch(() => {})); p.one && fade(p.one, 0, 300).catch(() => {}); mark(W[ANIMAL], C.green); await look(back, X(ANIMAL), X(IT), 246, C.green, 7); said(svg, X(ANIMAL) + 20, 330, 'what it refers to', C.green); },
      async said() { mark(W[TIRED], C.purple); await look(back, X(TIRED), X(IT), 246, C.purple, 7); said(svg, X(TIRED) - 85, 330, 'what is said about it', C.purple); },
    };
  });

  picture('blur', (p, svg) => {
    const a = chip(svg, 160, 110, 'animal', { size: 32, fill: C.green, ink: '#fff', w: 170 }), t = chip(svg, 160, 400, 'tired', { size: 32, fill: C.purple, ink: '#fff', w: 170 }), it = chip(svg, 800, 255, 'it', { size: 40, fill: C.gold, w: 110 }), back = G(svg), va = strip(svg, 370, 110, [C.green], 8, 5), vt = strip(svg, 370, 400, [C.purple], 8, 9);
    return {
      async half() { for (const [y, k] of [[110, -1], [400, 1]]) { line(back, 'M465 ' + y + ' L600 ' + (255 + k * 18), C.orange, 8); T(back, 610, y + (k < 0 ? 28 : -14), 'about half', 24, C.orange, BOLD); } await fade(hide(back), 1, 300); },
      async blend() { const x = strip(svg, 370, 110, [C.green], 8, 5), y = strip(svg, 370, 400, [C.purple], 8, 9); await all([fly(x, 665, 255, 800, { s: 0.9 }), fly(y, 665, 255, 800, { s: 0.9 })]); x.remove(); y.remove(); await pop(strip(svg, 665, 255, [C.green, C.purple], 7, 5), 300); T(svg, 665, 318, 'a blur', 25, C.ink, BOLD); },
      async thing() { const g = chip(svg, 370, 55, 'which thing it is', { size: 22 }); await pop(g, 300); await pulse(a, 400); }, async state() { const g = chip(svg, 370, 460, 'what state it is in', { size: 22 }); await pop(g, 300); await pulse(t, 400); },
      async same() { const m = G(svg, 160, 255); range(16).forEach(i => S('rect', { x: -44 + (i % 4) * 22, y: -44 + Math.floor(i / 4) * 22, width: 20, height: 20, rx: 4, fill: C.dark, opacity: 0.35 + 0.65 * rnd(i) }, m)); T(svg, 230, 263, 'one value matrix', 23, C.ink, Object.assign({}, BOLD, { 'text-anchor': 'start' })); line(svg, 'M160 200 V150 m-11 13 l11 -13 l11 13 M160 310 V360 m-11 -13 l11 13 l11 -13', C.dark, 5); await pop(m, 350); },
    };
  });

  picture('two-heads', (p, svg) => {
    const back = G(svg), W = sentence(svg, 255), X = i => W[i].pos.x, low = G(svg); mark(W[IT], C.gold); const box = [[300, C.green, 'head 1'], [660, C.purple, 'head 2']].map(([x, c, t]) => { const g = G(low, x, 415); S('rect', { x: -160, y: -80, width: 320, height: 160, rx: 20, fill: '#fff', opacity: 0.7 }, g); S('rect', { x: -160, y: -80, width: 320, height: 160, rx: 20, fill: 'none', stroke: c, 'stroke-width': 5 }, g); T(g, 0, -46, t, 25, c, BOLD); g.c = c; return hide(g); });
    const own = (k, names) => all(box.map(async g => { let x = names.length === 2 ? -70 : 0; for (const n of names) { await pop(chip(g, x, k, n, { size: 21, fill: g.c, ink: '#fff', w: 122 }), 250); x += 140; } }));
    const send = async (i, k) => { mark(W[i], box[k].c); await look(back, X(i), X(IT), 231, box[k].c, 9, 800); };
    return {
      heads: () => all(box.map(async (g, i) => { await wait(i * 250); await pop(g, 350); })), look: () => own(-6, ['queries', 'keys']), take: () => own(42, ['values']),
      first: () => send(ANIMAL, 0), second: () => send(TIRED, 1),
      async side() { await all(box.map(g => fade(g, 0, 300))); const s = [[C.green, 5], [C.purple, 9]].map(([c, k], i) => strip(low, [300, 660][i], 400, [c], 8, k, 22)); await all(s.map((e, i) => fly(e, 480 + (i ? 91 : -91), 400, 800))); T(low, 480, 465, 'side by side', 25, C.ink, BOLD); },
    };
  });

  // ---- 768 numbers, 12 heads, 64 each ----
  const HUES = [C.green, C.orange, C.blue, C.purple, C.gold, '#7fd3bd'], hue = i => HUES[i % 6];
  picture('split-width', (p, svg) => {
    const W = 64, X = i => 480 + (i - 5.5) * W, top = range(12).map(i => { const g = G(svg, X(i), 105); g.r = S('rect', { x: -W / 2 + 0.5, y: -26, width: W - 1, height: 52, fill: C.dark }, g); return g; }), t = T(svg, 480, 58, '768 numbers', 27, C.ink, BOLD), heads = [], out = [], note = G(svg);
    return {
      async split() { await all(range(12).map(async i => { await wait(i * 45); const g = G(svg, 480 + (i - 5.5) * 72, 235); S('rect', { x: -29, y: -44, width: 58, height: 88, rx: 12, fill: hue(i) }, g); T(g, 0, -8, 'head', 17, i % 6 > 3 ? C.ink : '#fff', BOLD); T(g, 0, 22, String(i + 1), 26, i % 6 > 3 ? C.ink : '#fff', BOLD); heads.push(g); await pop(g, 260); })); },
      async whole() { const w = G(svg); svg.insertBefore(w, svg.firstChild); range(12).forEach(i => { const x = 480 + (i - 5.5) * 72; S('path', { d: 'M96 131 H864 L' + (x + 24) + ' 195 H' + (x - 24) + 'Z', fill: hue(i), opacity: 0.12 }, w); }); await all([fade(hide(w), 1, 500), ...top.map(g => pulse(g, 600))]); },
      async size() { await all(range(12).map(async i => { const g = G(svg, 480 + (i - 5.5) * 72, 310); S('rect', { x: -29, y: -19, width: 58, height: 38, rx: 5, fill: hue(i) }, g); T(g, 0, 8, '64', 24, i % 6 > 3 ? C.ink : '#fff', BOLD); out.push(g); await wait(i * 40); await pop(g, 260); })); },
      async join() { await all(out.map((g, i) => fly(g, X(i), 350, 900))); T(note, 480, 408, '768 numbers', 25, C.ink, BOLD); },
      async mix() { const m = strip(svg, 480, 350, [C.dark], 48, 7, 16); hide(m); note.textContent = ''; line(note, 'M480 385 V430 m-12 -13 l12 13 l12 -13', C.mute, 5); T(note, 505, 415, 'the last matrix', 22, C.mute, Object.assign({}, BOLD, { 'text-anchor': 'start' })); m.op = 1; m.setAttribute('opacity', 1); put(m, 480, 465); await tween(700, k => put(m, 480, 440 + 28 * k)); },
      async count() { [...svg.children].forEach(e => fade(e, 0, 250).catch(() => {})); await wait(280); const g = G(svg), sq = (x, name) => { T(g, x, 105, name, 26, C.ink, BOLD); }; p.g = g; sq(270, 'one head'); sq(690, '12 heads'); S('rect', { x: 150, y: 140, width: 240, height: 240, rx: 6, fill: C.dark }, g); const c = range(12).map(i => S('rect', { x: 570 + i * 20, y: 140, width: 18, height: 240, rx: 3, fill: hue(i) }, g)); T(g, 480, 275, '=', 60, C.ink, BOLD); T(g, 480, 440, 'the same number of weights', 27, C.ink, BOLD); p.c = c; await fade(hide(g), 1, 350); },
      async price() { p.c.forEach((e, i) => { if (i !== 4) e.setAttribute('opacity', 0.25); }); const s = T(p.g, 860, 265, '64 wide', 25, C.ink, BOLD); await fade(hide(s), 1, 250); },
    };
  });

  // ---- six kinds of head, each as a small row of positions ----
  picture('head-kinds', (p, svg) => {
    const K = [['the previous token', ['…', 'the', 'street'], 2, [0, 1]], ['a verb finds its object', ['cross', 'the', 'street'], 0, [0, 0, 1]], ['"it" finds "animal"', ['animal', '…', 'it'], 2, [1]], ['what followed last time', ['Pot', 'ter', '…', 'Pot'], 3, [0, 1]], ['a rough summary', ['the', 'cat', 'sat', 'on'], 3, [0.45, 0.45, 0.45, 0.45]], ['nothing to do here', ['The', 'cat', 'sat', '.'], 2, [1]]];
    const card = K.map(([t, w, q, a], n) => { const g = G(svg, 170 + (n % 3) * 310, 145 + Math.floor(n / 3) * 250), c = [C.blue, C.green, C.green, C.orange, C.purple, C.mute][n]; S('rect', { x: -145, y: -110, width: 290, height: 220, rx: 18, fill: '#fff', opacity: 0.7 }, g); T(g, 0, 85, t, 22, C.ink, BOLD); const m = w.map(v => chip(g, 0, 20, v, { size: 21, stroke: '#cbbf9f' })), sum = m.reduce((s, e) => s + e.w, 0) + 9 * (w.length - 1); let x = -sum / 2; m.forEach(e => { put(e, x + e.w / 2, 20); x += e.w + 9; }); m[q].rect.setAttribute('fill', C.gold); g.go = () => all(a.map((v, i) => (v && i !== q ? look(g, m[q].pos.x, m[i].pos.x, -2, c, 8 * v, 700) : null))); return hide(g); });
    const under = G(svg); svg.insertBefore(under, svg.firstChild); K.forEach((k, n) => S('rect', { x: 25 + (n % 3) * 310, y: 35 + Math.floor(n / 3) * 250, width: 290, height: 220, rx: 18, fill: '#fff', opacity: 0.35 }, under)); return { async kind(i) { await pop(card[i], 300); await card[i].go(); } };
  });

  picture('cautions', (p, svg) => {
    const X = i => 130 + (i % 6) * 140, Y = i => 165 + Math.floor(i / 6) * 180, cells = [], H = range(12).map(i => { const g = G(svg, X(i), Y(i)); S('rect', { x: -58, y: -72, width: 116, height: 144, rx: 14, fill: '#fff', opacity: 0.7 }, g); g.c = range(16).map(k => S('rect', { x: -44 + (k % 4) * 22, y: -56 + Math.floor(k / 4) * 22, width: 20, height: 20, rx: 4, fill: C.dark, opacity: 0.12 }, g)); g.t = T(g, 0, 60, String(i + 1), 21, C.mute, BOLD); return g; });
    const show = (g, raw, ms) => { const a = g.c.map(c => +c.getAttribute('opacity')), f = i => (i % 4 > Math.floor(i / 4) ? 0.05 : raw(i)); return tween(ms || 700, k => g.c.forEach((c, i) => c.setAttribute('opacity', a[i] + (f(i) - a[i]) * k))); }, prev = i => (Math.floor(i / 4) === i % 4 + 1 || i === 0 ? 1 : 0.08), first = i => (i % 4 === 0 ? 0.9 : 0.08), even = () => 0.45, diag = i => (Math.floor(i / 4) === i % 4 ? 1 : 0.08);
    return {
      random: () => all(H.map((g, n) => show(g, i => 0.1 + 0.8 * rnd(n * 19 + i * 3)))),
      emerge: () => all(H.map((g, n) => { const f = { 0: prev, 2: first, 5: even, 8: diag, 9: prev }[n]; if (f) g.c.forEach(c => c.setAttribute('fill', hue(n))); return show(g, f || (i => 0.1 + 0.8 * rnd(n * 31 + i * 7)), 1500); })),
      messy: async () => { for (const n of [1, 3, 4, 6, 7, 10, 11]) { pulse(H[n], 450).catch(() => {}); await wait(110); } },
      remove: () => all([1, 3, 4, 9, 11].map(async (n, i) => { await wait(i * 160); await fade(H[n], 0.12, 400); })),
      async again() { svg.textContent = ''; const back = G(svg), W = sentence(svg, 270), x = i => W[i].pos.x; mark(W[IT], C.gold); mark(W[ANIMAL], C.green); mark(W[TIRED], C.purple); await all([look(back, x(ANIMAL), x(IT), 246, C.green, 9, 900), look(back, x(TIRED), x(IT), 246, C.purple, 9, 900)]); const s = [C.green, C.purple].map((c, i) => strip(svg, 480 + (i ? 91 : -91), 400, [c], 8, i * 4 + 5, 22)); await all(s.map(e => pop(e, 350))); },
      async order() { svg.textContent = ''; const W = ['dog', 'bites', 'man'].map((w, i) => chip(svg, 260 + i * 220, 260, w, { size: 42, stroke: '#cbbf9f', w: 170 })); await wait(1500); await all([fly(W[0], 700, 260, 1300, { arc: 110 }), fly(W[2], 260, 260, 1300, { arc: -110 })]); await pop(T(G(svg, 480, 455), 0, 0, '?', 80, C.orange, BOLD).parentNode, 350); await wait(900); },
    };
  });

  // ---- one head that shares its weight, or two heads ----
  picture('heads-yourself', (p, svg) => {
    const back = G(svg), W = sentence(svg, 235), out = G(svg), COL = [C.green, C.purple]; let two = false, pick = [ANIMAL, TIRED]; const say = t => { p.caption.innerHTML = '<p>' + t + '</p>'; }; W[IT].rect.setAttribute('fill', C.gold);
    const box = p.frame.appendChild(el('div', 'play', '<button>One head</button><button>Two heads</button>')), B = [...box.children]; box.style.cssText = 'left:5%;top:88%'; B.forEach((e, i) => { e.style.cssText = 'font:600 18px system-ui,sans-serif;min-height:44px'; e.onclick = () => { e.blur(); two = !!i; draw(); }; });
    W.forEach((c, i) => { if (i === IT) return; c.style.cursor = 'pointer'; c.setAttribute('tabindex', '0'); c.setAttribute('role', 'button'); c.setAttribute('aria-label', 'look at ' + WORDS[i]); const f = () => { if (pick.includes(i)) return; pick = [pick[1], i]; draw(); }; c.addEventListener('click', f); c.addEventListener('keydown', e => { if (e.key === 'Enter') f(); }); });
    function draw() {
      B.forEach((e, i) => e.classList.toggle('primary', !!i === two)); back.textContent = ''; out.textContent = ''; W.forEach((c, i) => { c.rect.setAttribute('stroke', pick.includes(i) ? COL[pick.indexOf(i)] : '#cbbf9f'); c.rect.setAttribute('stroke-width', pick.includes(i) ? 5 : 2); });
      pick.forEach((i, k) => { look(back, W[i].pos.x, W[IT].pos.x, 211, COL[k], two ? 11 : 5, 400).catch(() => {}); T(back, Math.max(100, Math.min(860, W[i].pos.x)), 285, two ? 'all of head ' + (k + 1) : 'half', 21, COL[k], BOLD); });
      if (two) pick.forEach((i, k) => { strip(out, 480 + (k ? 100 : -100), 370, [COL[k]], 8, i + 3, 24); T(out, 480 + (k ? 100 : -100), 425, WORDS[i], 24, COL[k], BOLD); }); else { strip(out, 480, 370, COL, 16, pick[0] + pick[1], 24); T(out, 480, 425, 'a blur of "' + WORDS[pick[0]] + '" and "' + WORDS[pick[1]] + '"', 24, C.ink, BOLD); }
      say(two ? 'Each head puts all its weight on one word, and both results are kept. Click other words.' : 'One head has to share its weight between the two words. Click other words, or give "it" a second head.');
    }
    draw(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
