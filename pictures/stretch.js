// Pictures for "How is RoPE stretched to a longer context?". The numbers are from chapter 3, section 10, "RoPE's part".
(function () {
  const { C, S, G, T, fade, hide, pop, chip, tween, wait, picture } = PLAY.film, { el } = PLAY, { pulse, BOLD } = PLAY.film.net, { line, range } = PLAY.film.attention;
  const LEFT = Object.assign({}, BOLD, { 'text-anchor': 'start' }), RIGHT = Object.assign({}, BOLD, { 'text-anchor': 'end' }), RED = '#b3372a', PALE = '#e9dcc0', all = l => Promise.all(l);
  const clear = async svg => { const l = [...svg.children]; l.forEach(e => fade(e, 0, 250).catch(() => {})); await wait(270); l.forEach(e => e.remove()); };
  const show = (e, ms) => fade(hide(e), 1, ms || 350), box = (par, x, y, w, h, f, at) => S('rect', Object.assign({ x, y, width: w, height: h, rx: 9, fill: f }, at), par);
  // The clocks of a head with 64 pairs and base 10,000: degrees for one position.
  const PAIRS = [0, 16, 32, 48, 63], TURN = ['6', '63', '628', '6,283', '54,410'], speed = i => 1e4 ** (-2 * i / 128) * 180 / Math.PI, SEEN = 4096;
  const arc = (r, a, b) => { a = Math.max(0, a); b = Math.min(359.9, b); if (b - a < 0.2) return ''; const P = d => r * Math.sin(d * Math.PI / 180) + ' ' + -r * Math.cos(d * Math.PI / 180); return 'M0 0 L' + P(a) + ' A' + r + ' ' + r + ' 0 ' + (b - a > 180 ? 1 : 0) + ' 1 ' + P(b) + 'Z'; };
  // A clock. sweep(d, seen) colours the angles it has passed: green up to the angle seen in training, red after it.
  function clock(par, x, y, r) {
    const g = G(par, x, y); S('circle', { r, fill: '#fffaf0' }, g); const ok = S('path', { d: '', fill: C.green, 'fill-opacity': 0.35 }, g), bad = S('path', { d: '', fill: RED, 'fill-opacity': 0.4 }, g); S('circle', { r, fill: 'none', stroke: C.mute, 'stroke-width': r > 90 ? 6 : 4 }, g); const h = line(g, 'M0 0 V' + -r * 0.82, C.purple, r > 90 ? 9 : 7); S('circle', { r: 6, fill: C.purple }, g);
    g.deg = 0; g.set = d => { g.deg = d; h.setAttribute('transform', 'rotate(' + d + ')'); }; g.to = (d, ms) => { const f = g.deg; return tween(ms || 800, k => g.set(f + (d - f) * k)); }; g.sweep = (d, seen) => { ok.setAttribute('d', arc(r, 0, Math.min(d, seen))); bad.setAttribute('d', d > seen ? arc(r, seen, d) : ''); }; return g;
  }
  const row = (par, y, r) => PAIRS.map((n, i) => clock(par, 112 + i * 184, y, r || 72));
  const note = (g, t, c, y, size) => T(g, 0, y || 110, t, size || 25, c || C.ink, BOLD);

  picture('clock-row', (p, svg) => {
    const g = G(svg), D = row(g, 230), h = T(g, 480, 75, 'position 0', 34, C.ink, BOLD); let on = true;
    return {
      async turn() { (async () => { for (let n = 1; on && n <= 26 && svg.contains(g); n++) { h.textContent = 'position ' + n; await all(D.map((d, i) => d.to(n * [57.3, 20, 7, 2.4, 0.8][i], 330))); await wait(100); } })().catch(() => {}); await wait(3000); },
      async speeds() { note(D[0], 'once round in'); note(D[0], '6 positions', C.orange, 146, 28); await wait(2300); note(D[4], 'once round in'); note(D[4], '54,410', C.orange, 146, 28); await wait(700); for (const i of [1, 2, 3]) { note(D[i], TURN[i], C.mute, 146, 28); await wait(150); } },
      async read() { const a = T(g, 112, 450, 'fine detail nearby', 28, C.green, Object.assign({}, BOLD, { 'text-anchor': 'start' })); a.setAttribute('x', 40); pulse(D[0], 500).catch(() => {}); await show(a); await wait(2200); T(g, 920, 450, 'rough distance far away', 28, C.blue, RIGHT); pulse(D[4], 500).catch(() => {}); await wait(2700); on = false; await all(D.map(d => pulse(d, 600))); },
    };
  });

  picture('unseen-angles', (p, svg) => {
    const g = G(svg), D = row(g, 230), h = T(g, 480, 70, 'trained on up to 4,096 tokens', 34, C.green, BOLD), run = (a, b, ms) => tween(ms, k => D.forEach((d, i) => { const n = a + (b - a) * k, t = n * speed(PAIRS[i]), s = SEEN * speed(PAIRS[i]); d.sweep(t, s); d.set(t); }));
    return {
      async train() { await wait(600); await run(0, SEEN, 3600); await wait(1500); for (const i of [0, 1, 2]) { note(D[i], 'every angle', C.green); note(D[i], 'seen', C.green, 142); await pulse(D[i], 300); } },
      async far() { note(D[4], '27° seen', C.green); await wait(2700); h.textContent = 'at a distance of 32,768'; h.setAttribute('fill', RED); await run(SEEN, 32768, 2200); D[4].lastChild.remove(); note(D[4], '217°', RED, 114, 34); note(D[4], 'never seen', RED, 146); note(D[3], 'the rest', RED); note(D[3], 'never seen', RED, 142); },
      async wrong() { await clear(svg); const d = clock(svg, 220, 235, 140); d.sweep(217, 27); d.set(217); T(svg, 220, 440, 'an angle it never learned', 29, RED, BOLD); T(svg, 690, 75, 'attention scores', 29, C.mute, BOLD); line(svg, 'M470 400 H910', C.mute, 4); const H = [60, 45, 80, 55, 70]; range(5).forEach(i => { if (i !== 3) box(svg, 485 + i * 85, 400 - H[i], 62, H[i], C.blue, { rx: 5 }); }); const b = box(svg, 485 + 3 * 85, 399, 62, 1, RED, { rx: 5 }); await wait(2000); await tween(1100, k => { b.setAttribute('y', 399 - 275 * k); b.setAttribute('height', 1 + 275 * k); }); T(svg, 771, 440, 'a wrong token', 29, RED, BOLD); },
    };
  });

  picture('rows-or-formula', (p, svg) => {
    const g = G(svg); T(g, 480, 60, 'GPT-2 small: a table of positions', 32, C.mute, BOLD);
    return {
      async rows() { for (const [t, y] of [['1', 95], ['2', 145], ['3', 195], ['…', 245], ['1,024', 295]]) { T(g, 270, y + 30, t, 28, C.ink, RIGHT); if (t !== '…') range(12).forEach(i => box(g, 300 + i * 40, y, 34, 40, C.green, { rx: 4 })); await wait(260); } T(g, 537, 372, 'each row learned separately', 28, C.green, BOLD); await wait(3300); const h = G(g); box(h, 300, 400, 474, 44, 'none', { stroke: RED, 'stroke-width': 4, 'stroke-dasharray': '10 8' }); T(h, 537, 432, 'no formula for a next row', 28, RED, BOLD); await show(h); },
      async formula() { await clear(svg); T(svg, 480, 60, 'RoPE: every position gets an angle', 32, C.mute, BOLD); const d = clock(svg, 270, 260, 140); let seen = true; d.sweep(27, 27); const t = T(svg, 270, 460, 'position 4,096', 30, C.ink, BOLD); await d.to(27, 700); await wait(900); t.textContent = 'position 32,768'; await tween(1600, k => { d.set(27 + 190 * k); d.sweep(27 + 190 * k, 27); }); await wait(2300); const h = G(svg); T(h, 680, 215, 'bring it back into', 33, C.ink, BOLD); T(h, 680, 262, 'the learned range', 33, C.green, BOLD); line(h, 'M600 330 H470 m18 -16 l-18 16 l18 16', C.orange, 8); await show(h); await tween(1500, k => { d.set(217 - 190 * k); d.sweep(217 - 190 * k, 27); }); },
    };
  });

  picture('slow-every-clock', (p, svg) => {
    const g = G(svg), X = n => 90 + 780 * n / 16384; line(g, 'M90 270 H870', PALE, 20); line(g, 'M90 270 H' + X(4096), C.green, 20); T(g, 90, 335, 'trained: up to 4,096', 28, C.green, LEFT); T(g, 870, 335, 'new: 16,384', 28, RED, RIGHT); T(g, 480, 75, 'the positions of one sequence', 32, C.mute, BOLD);
    return {
      async shrink() { const D = range(17).map(i => S('circle', { cx: X(i * 1024), cy: 225, r: 13, fill: C.blue }, g)); await wait(2600); T(g, 480, 440, 'every position × ¼', 42, C.orange, BOLD); await tween(1800, k => D.forEach((d, i) => d.setAttribute('cx', X(i * 1024 * (1 - 0.75 * k))))); },
      async gain() { await clear(svg); T(svg, 480, 60, 'the slowest clock', 32, C.mute, BOLD); const a = clock(svg, 270, 250, 130), b = clock(svg, 690, 250, 130), go = (d, to) => tween(1100, k => { d.set(to * k); d.sweep(to * k, 27); }); T(svg, 270, 425, 'before', 28, C.mute, BOLD); T(svg, 690, 425, 'after', 28, C.mute, BOLD); await go(a, 108); T(svg, 270, 470, '108°', 38, RED, BOLD); await wait(700); await go(b, 27); T(svg, 690, 470, '27°, all seen', 38, C.green, BOLD); },
      async price() { await clear(svg); T(svg, 480, 60, 'the fastest clock, from one token to the next', 32, C.mute, BOLD); const a = clock(svg, 270, 250, 130), b = clock(svg, 690, 250, 130), ghost = d => line(d, 'M0 0 V-107', C.orange, 7); [a, b].forEach(ghost); T(svg, 270, 425, 'before', 28, C.mute, BOLD); T(svg, 690, 425, 'after', 28, C.mute, BOLD); await a.to(57.3, 700); await wait(1000); await b.to(14.3, 900); T(svg, 270, 470, 'easy to tell apart', 32, C.green, BOLD); await wait(900); T(svg, 690, 470, '4 times harder', 32, RED, BOLD); },
    };
  });

  picture('slow-only-some', (p, svg) => {
    const g = G(svg), D = row(g, 125, 62), h = T(g, 480, 42, 'how much each clock is slowed', 29, C.mute, BOLD); line(g, 'M40 440 H920', C.mute, 4); const B = PAIRS.map((n, i) => box(g, 82 + i * 184, 439, 60, 1, C.purple, { rx: 5 })), w = T(g, 480, 495, '', 32, C.ink, BOLD); let H = [0, 0, 0, 0, 0];
    const bars = async (to, ms) => { const f = H; H = to; await tween(ms || 900, k => B.forEach((b, i) => { const v = f[i] + (to[i] - f[i]) * k; b.setAttribute('height', 1 + v); b.setAttribute('y', 439 - v); })); };
    return {
      async only() { w.textContent = 'interpolation slows every clock'; B.forEach(b => b.setAttribute('fill', RED)); await bars([190, 190, 190, 190, 190], 700); await wait(1500); w.textContent = 'only these two moved on to angles never seen'; B.forEach((b, i) => { if (i < 3) b.setAttribute('fill', PALE); }); await all([pulse(D[3], 500), pulse(D[4], 500)]); },
      async ntk() { B.forEach(b => b.setAttribute('fill', C.purple)); w.textContent = 'NTK-aware scaling: a larger base'; await bars([0, 0, 0, 0, 0], 400); await wait(1900); for (const i of range(5)) { const t = H.slice(); t[i] = [0, 27, 61, 118, 190][i]; await bars(t, 480); await wait(250); } },
      async yarn() { w.textContent = 'YaRN: pair by pair'; B.forEach(b => b.setAttribute('fill', C.green)); await bars([0, 0, 0, 0, 0], 400); await wait(1500); const L = (i, t) => T(g, 112 + i * 184, 425, t, 25, C.green, BOLD); range(3).forEach(i => L(i, 'left alone')); await wait(1100); await bars([0, 0, 0, 0, 190], 600); await wait(1100); B[3].setAttribute('fill', C.gold); await bars([0, 0, 0, 100, 190], 600); T(g, 664, 325, 'a blend', 25, C.ink, BOLD); T(g, 848, 235, 'interpolated', 25, C.green, BOLD); },
    };
  });

  picture('what-stretching-leaves', (p, svg) => {
    const g = G(svg), a = clock(g, 270, 245, 130), b = clock(g, 690, 245, 130); T(g, 480, 60, 'the slowest clock, by its base', 32, C.mute, BOLD);
    return {
      async base() { T(g, 270, 435, 'base 10,000', 34, C.ink, BOLD); T(g, 690, 435, 'base 1,000,000', 34, C.orange, BOLD); await all([a.to(217, 4200), b.to(2.3, 4200)]); T(g, 690, 480, 'much slower', 30, C.green, BOLD); },
      async use() { await clear(svg); const k = [['angles in a range it can read', C.green, '✓'], ['using a token 100,000 back', RED, '?']]; for (const [i, [t, c, m]] of k.entries()) { const h = G(svg, 0, 130 + i * 115); box(h, 110, -44, 740, 88, i ? '#f3ddd6' : '#dcebe0'); T(h, 165, 15, m, 44, c, BOLD); T(h, 215, 12, t, 34, C.ink, LEFT); await show(h); await wait(i ? 3000 : 2500); } await pop(hide(chip(svg, 480, 400, 'train on long documents', { size: 36, w: 520, fill: C.blue, ink: '#fff' })), 300); },
      async recap() { await clear(svg); const D = row(svg, 220); D.forEach((d, i) => { const t = 32768 * speed(PAIRS[i]), s = SEEN * speed(PAIRS[i]); d.sweep(t, s); d.set(t); }); T(svg, 296, 360, 'every angle known', 31, C.green, BOLD); T(svg, 756, 360, 'angles never seen', 31, RED, BOLD); await wait(600); await all([pulse(D[3], 500), pulse(D[4], 500)]); },
      async next() { await clear(svg); line(svg, 'M130 90 V400 H850', C.mute, 5); const l = line(svg, '', C.blue, 9), Y = u => u < 0.7 ? 130 + 210 * (1 - Math.exp(-4 * u)) : 330 - 260 * ((u - 0.7) / 0.3) ** 2; T(svg, 120, 70, 'loss', 28, C.mute, LEFT); await tween(2300, k => l.setAttribute('d', 'M' + range(61).map(i => { const u = k * i / 60; return 140 + 640 * u + ' ' + Y(u); }).join(' L'))); T(svg, 480, 475, 'what do you check first?', 38, C.orange, BOLD); },
    };
  });

  // ---- the viewer sets a length and a method ----
  picture('stretch-yourself', (p, svg) => {
    const g = G(svg), bx = p.frame.appendChild(el('div', 'play', '<label>Tokens in a sequence <input type="range" min="0" max="3" step="1" value="2"></label> <button>As trained</button><button>Position Interpolation</button><button>YaRN</button>')), I = bx.querySelector('input'), B = [...bx.querySelectorAll('button')]; let m = 0;
    bx.style.cssText = 'left:2%;right:2%;top:88%;font:16px system-ui,sans-serif'; I.style.cssText = 'vertical-align:middle;width:110px;min-height:28px'; B.forEach((b, i) => { b.style.cssText = 'font:600 16px system-ui,sans-serif;min-height:42px;margin-left:6px'; b.onclick = () => { b.blur(); m = i; paint(); }; }); I.oninput = () => paint();
    function paint() {
      const n = SEEN * 2 ** I.value, k = SEEN / n, fmt = n.toLocaleString('en-US'); g.textContent = ''; B.forEach((b, i) => { b.style.background = i === m ? C.green : ''; b.style.color = i === m ? '#fff' : ''; b.setAttribute('aria-pressed', i === m); });
      T(g, 480, 50, fmt + ' tokens', 38, C.ink, BOLD); T(g, 480, 92, 'trained on up to 4,096', 27, C.green, BOLD); let bad = 0;
      const D = row(g, 215); D.forEach((d, i) => { const v = speed(PAIRS[i]), slow = 360 / v > SEEN, f = m === 1 || m === 2 && slow ? k : 1, t = n * v * f, s = slow ? SEEN * v : 360, out = slow && t > s + 0.01; bad += out; d.sweep(t, s); d.set(t); note(d, slow ? 'turns ' + Math.round(t) + '°' : 'all the way round', out ? RED : C.ink, 108, slow ? 26 : 21); note(d, out ? 'never seen' : 'seen', out ? RED : C.green, 142, 26); });
      const fine = m === 1 ? k : 1; T(g, 480, 420, fine < 1 ? 'neighbouring tokens: ' + 1 / k + ' times harder to tell apart' : 'neighbouring tokens: as easy to tell apart as before', 29, fine < 1 ? RED : C.green, BOLD);
      p.caption.innerHTML = '<p>' + (n === SEEN ? 'This is the length it was trained at. Every angle was seen.' : m === 0 ? 'The slow clocks move on to angles the model has never seen.' : m === 1 ? 'Every clock is slowed by the same factor, the fast ones too.' : 'Only the slow clocks are slowed. This is drawn without the blend for the pairs between.') + '</p>';
    }
    paint(); return { async play() { p.caption.parentNode.style.marginBottom = p.caption.style.minHeight = '0'; PLAY.follow(); await wait(4000); } };
  });
})();
