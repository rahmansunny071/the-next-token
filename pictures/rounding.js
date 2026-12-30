// Pictures for "Three weights and an outlier". The three weights, the outlier and the scales are from chapter 7, section 7.
(function () {
  const { C, S, G, T, put, fly, fade, hide, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse } = PLAY.film.post;
  const { TRACK, PINK, MINT, SKY, SAND, GREY, PLUM, cap, kv, row, pile, climb, block, person } = PLAY.film.run;

  // A ruler from -m to m with n steps on each side; v is a value on it.
  const at = (v, m) => 480 + v / m * 410, ruler = (g, y, m, n, c = C.mute) => { const h = G(g); line(h, `M70 ${y} H890`, C.dark, 5); range(2 * n + 1).forEach(i => line(h, `M${70 + i * 820 / (2 * n)} ${y - 13} V${y + 13}`, c, n > 20 ? 2 : 4)); return h; };
  const dot = (g, x, y, t, c, dy = -40) => { const h = G(g, x, y); S('circle', { r: 13, fill: c }, h); T(h, 0, dy, t, 34, c, BOLD); return h; };
  picture('qz-bits', (p, svg) => {
    let g = G(svg);
    return {
      async bytes() { show(block(g, 60, 140, 600, 110, 'the bytes of one step', C.blue, 42)); await wait(3000); await wide(g.firstChild.firstChild, 300, 900); g.firstChild.children[1].textContent = 'fewer'; g.firstChild.children[1].setAttribute('x', 210); },
      async half() { await clear(svg); g = G(svg); cap(g, 60, 55, 'GPT-2 small', C.blue, 36, LEFT); for (const [i, [b, w, t]] of [['16 bits', 560, '0.25 GB'], ['8 bits', 280, '0.12 GB'], ['4 bits', 140, '0.06 GB']].entries()) { const y = 85 + i * 130; cap(g, 185, y + 60, b, C.ink, 36, RIGHT); wide(box(g, 205, y, 1, 95, [C.dark, C.blue, C.green][i]), w, 500); cap(g, 220 + w, y + 60, t, C.ink, 36, LEFT); await wait(i ? 1500 : 2600); } },
      async two() { await clear(svg); g = G(svg); show(block(g, 60, 120, 400, 120, 'a shorter step', C.blue, 44)); await wait(2500); show(box(g, 520, 120, 380, 120, TRACK)); for (const i of range(6)) { show(kv(g, 535 + i * 60, 152, 52)); await wait(150); } cap(g, 710, 300, 'more caches', '#a87a16', 40); },
    };
  });
  picture('qz-grid', (p, svg) => {
    const g = G(svg), W = [[.5, '0.50', C.blue], [-1.27, '−1.27', C.green], [.02, '0.02', C.orange]]; let D = [];
    return {
      async line() { line(g, 'M70 160 H890', C.dark, 5); await wait(900); for (const [v, t, c] of W) { const d = dot(g, at(v, 1.27), 160, t, c); D.push(d); pop(hide(d)).catch(() => {}); await wait(900); } },
      async marks() { const R = ruler(g, 340, 1.27, 60); show(R); await wait(1900); cap(g, 75, 410, '−127', C.ink, 34); cap(g, 480, 410, '0', C.ink, 34); cap(g, 885, 410, '127', C.ink, 34); },
      async scale() { await wait(700); await pulse(D[1]); await wait(900); cap(g, 480, 485, 'one step: 0.01', C.orange, 42); },
      async land() { const N = ['50', '−127', '2']; for (const i of range(3)) { fly(D[i], D[i].pos.x, 340, 600).catch(() => {}); await wait(450); D[i].children[1].textContent = N[i]; await wait(500); } },
    };
  });
  picture('qz-four', (p, svg) => {
    const g = G(svg), W = [[.5, '0.50', C.blue, 3], [-1.27, '−1.27', C.green, -7], [.02, '0.02', C.orange, 0]]; let D = [];
    return {
      async few() { show(ruler(g, 330, 7, 7)); range(15).forEach(i => T(g, 70 + i * 820 / 14, 385, String(i - 7).replace('-', '−'), 28, C.ink, BOLD)); await wait(900); D = W.map(([v, t, c]) => { const d = dot(g, at(v, 1.27), 160, t, c); show(d); return d; }); await wait(1500); cap(g, 480, 470, 'one step: 0.18', C.orange, 42); },
      async gone() { await pulse(D[2]); },
      async zero() { await fly(D[2], at(0, 7), 330, 600); D[2].children[1].textContent = 'gone'; await wait(1700); await fly(D[0], at(3, 7), 330, 500); D[0].children[1].textContent = '0.54'; await wait(900); await fly(D[1], at(-7, 7), 330, 500); },
    };
  });
  picture('qz-outlier', (p, svg) => {
    const g = G(svg); let D, s;
    return {
      async far() { line(g, 'M70 160 H890', C.dark, 5); D = [[.5, '0.50', C.blue, -40], [-1.27, '−1.27', C.green, -40], [.02, '0.02', C.orange, 60]].map(([v, t, c, dy]) => { const d = dot(g, at(v, 1.27), 160, t, c, dy); show(d); return d; }); await wait(2500); D[1].children[1].textContent = '−12.7'; D[1].firstChild.setAttribute('fill', RED); D[1].children[1].setAttribute('fill', RED); await Promise.all([fly(D[0], at(.5, 12.7), 160, 1100), fly(D[2], at(.02, 12.7), 160, 1100)]); },
      async wide() { await wait(1900); cap(g, 480, 320, 'one step', C.mute, 32); show(box(g, 100, 350, 40, 60, C.blue)); cap(g, 160, 393, '0.01', C.blue, 38, LEFT); await wait(1500); show(box(g, 360, 350, 400, 60, RED)); cap(g, 780, 393, '0.1', RED, 38, LEFT); },
      async lost() { D[2].children[1].textContent = 'gone'; await pulse(D[2]); await wait(1300); cap(g, 480, 490, 'one value decided for all', RED, 40); },
    };
  });
  picture('qz-row', (p, svg) => {
    let g = G(svg); const mat = (own) => { const h = G(g); range(5).forEach(r => { range(10).forEach(c => box(h, 60 + c * 58, 80 + r * 68, 52, 60, r === 1 && c === 6 ? RED : own ? (r === 1 ? PINK : MINT) : PINK, { rx: 4 })); if (own) { box(h, 665, 80 + r * 68, 60, 60, r === 1 ? RED : C.green, { rx: 30 }); } }); return h; };
    return {
      async shared() { show(mat(false)); cap(g, 700, 220, 'one scale', RED, 42, LEFT); await wait(1700); cap(g, 60, 480, 'an outlier spoils every row', RED, 38, LEFT); },
      async own() { await clear(svg); g = G(svg); show(mat(true)); cap(g, 745, 150, 'a scale', C.green, 34, LEFT); cap(g, 745, 192, 'per row', C.green, 34, LEFT); await wait(2700); cap(g, 60, 480, 'it spoils only its own row', C.green, 38, LEFT); },
      async back() { await clear(svg); g = G(svg); show(block(g, 60, 90, 300, 100, '−12.7', RED, 44)); await wait(800); show(block(g, 60, 240, 300, 100, '0.50', C.blue, 44)); show(block(g, 372, 240, 300, 100, '0.02', C.orange, 44)); await wait(1500); cap(g, 372, 410, 'comes back as 0.0197', C.orange, 42, LEFT); },
      async price() { cap(g, 700, 152, '+ 1 scale', C.mute, 36, LEFT); cap(g, 700, 303, '+ 1 scale', C.mute, 36, LEFT); },
      async recap() { await clear(svg); g = G(svg); line(g, 'M70 200 H890', C.dark, 5); show(dot(g, at(-12.7, 12.7), 200, '−12.7', RED)); show(dot(g, at(.5, 12.7), 200, '0.50', C.blue)); show(dot(g, at(.02, 12.7), 200, '0.02', C.orange, 60)); },
      async open() { await clear(svg); g = G(svg); show(ruler(g, 160, 1, 60)); cap(g, 480, 110, '8 bits', C.blue, 40); await wait(2300); show(ruler(g, 380, 7, 7)); cap(g, 480, 330, '4 bits?', C.orange, 48); },
    };
  });

  // ---- the viewer moves one weight and changes the bits ----
  picture('qz-yourself', (p, svg) => {
    const g = G(svg), O = [1.27, 4, 12.7]; let o = 0, b = 8, row2 = false; const f = v => (Math.abs(v) < .1 && v ? v.toFixed(4).replace(/0+$/, '') : v.toFixed(2)).replace('-', '−');
    const paint = () => {
      g.replaceChildren(); const q = b === 8 ? 127 : 7, W = [.5, -O[o], .02], sc = i => (row2 && i !== 1 ? .5 : Math.max(...W.map(Math.abs))) / q;
      T(g, 40, 55, b + ' bits, ' + (row2 ? 'the second weight in a row of its own' : 'one scale for all'), 34, C.ink, LEFT); ['weight', 'whole number', 'comes back as'].forEach((t, i) => T(g, 170 + i * 300, 115, t, 28, C.mute, BOLD));
      W.forEach((w, i) => { const n = Math.round(w / sc(i)), y = 145 + i * 105, bad = !n; [f(w), String(n).replace('-', '−'), f(n * sc(i))].forEach((t, k) => { box(g, 50 + k * 300, y, 240, 85, k === 2 && bad ? PINK : [SKY, SAND, MINT][k]); T(g, 170 + k * 300, y + 56, t, 40, k === 2 && bad ? RED : C.ink, BOLD); }); });
      p.caption.innerHTML = '<p>' + (Math.round(.02 / sc(2)) ? 'The small weight survives.' : 'The small weight rounds to zero: one step is ' + sc(2).toFixed(2) + ', far wider than 0.02.') + '</p>';
    };
    buttons(p, ['Move the outlier', '8 bits', '4 bits', 'Own row or not'], i => { if (!i) o = (o + 1) % 3; else if (i < 3) b = i === 1 ? 8 : 4; else row2 = !row2; paint(); });
    paint(); return { play: stay(p) };
  });
})();
