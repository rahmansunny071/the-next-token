// Pictures for "Answer, or hand over?". The numbers are from chapter 8, sections 13 and 14.
(function () {
  const { C, S, G, T, fly, fade, hide, pop, chip, machine, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, stay, arrow, line, range } = PLAY.film.post, { MINT, PINK, SKY, SAND, TRACK, GREY } = PLAY.film.run, { cap, person, grid, mark, sheet, curve, sliders, say } = PLAY.film.eval;
  const L = [3, 1, .5], soft = t => { const e = L.map(v => Math.exp(v / t)), n = e.reduce((a, b) => a + b); return e.map(v => v / n); };
  const pair = (g, y, t, a, b, c) => { cap(g, 60, y - 18, t, C.ink, 38, LEFT); [['claims', a, C.blue], ['is right', b, c]].forEach(([n, v, k], i) => { const Y = y + i * 58; cap(g, 220, Y + 36, n, C.mute, 30, RIGHT); box(g, 245, Y, 500, 48, TRACK); wide(box(g, 245, Y, 1, 48, k), v * 5, 700); cap(g, 765, Y + 38, v + '%', k, 40, LEFT); }); };

  picture('de-divide', (p, svg) => {
    let g = G(svg);
    return {
      async logits() { L.forEach((v, i) => show(chip(g, 160, 110 + i * 110, String(v), { size: 46, w: 120, fill: SAND }))); cap(g, 160, 430, 'logits', C.mute, 34); await wait(2700); cap(g, 400, 235, '÷ 2', C.orange, 76); cap(g, 400, 300, 'temperature', C.mute, 32); await wait(800); L.forEach((v, i) => { arrow(g, 520, 110 + i * 110, 610, 110 + i * 110, C.dark, 5); show(chip(g, 710, 110 + i * 110, String(v / 2), { size: 46, w: 130, fill: MINT })); }); },
      async two() { await clear(svg); g = G(svg); const B = [0, 1, 2].map(i => box(g, 90 + i * 130, 0, 100, 10, i ? GREY : C.blue)), n = T(g, 720, 240, '0.82', 120, C.blue, BOLD), t = T(g, 720, 310, 'temperature 1', 36, C.mute, BOLD), put = k => soft(1 + k).forEach((v, i) => { B[i].setAttribute('height', v * 370); B[i].setAttribute('y', 410 - v * 370); }); put(0); T(g, 140, 460, 'the top one', 30, C.blue, BOLD); await wait(1100); t.textContent = 'temperature 2'; await tween(1300, k => { put(k); n.textContent = soft(1 + k)[0].toFixed(2); }); n.setAttribute('fill', C.green); },
    };
  });

  picture('de-cannot', (p, svg) => {
    let g = G(svg);
    return {
      async same() { [[60, 1, 'before'], [540, 2, 'after']].forEach(([x, t, w]) => { soft(t).forEach((v, i) => box(g, x + i * 115, 380 - v * 330, 95, v * 330, i ? GREY : C.blue)); cap(g, x + 170, 435, w, C.ink, 36); cap(g, x + 47, 365 - soft(t)[0] * 330, 'top', C.green, 32); }); arrow(g, 425, 240, 515, 240, C.dark, 7); },
      async arithmetic() { await clear(svg); g = G(svg); pair(g, 85, 'arithmetic', 95, 70, RED); },
      async geography() { pair(g, 300, 'geography', 60, 85, C.green); await wait(3200); cap(g, 480, 480, 'one temperature cannot repair both', RED, 38); },
    };
  });

  picture('de-fit', (p, svg) => {
    let g = G(svg);
    return {
      async frozen() { const m = machine(g, 210, 220, 1.2); show(S('rect', { x: 45, y: 75, width: 330, height: 290, rx: 26, fill: 'none', stroke: C.blue, 'stroke-width': 9 }, g)); cap(g, 210, 425, 'the model stays', C.blue, 38); await wait(1000); cap(g, 700, 230, 'T', C.orange, 170); cap(g, 700, 300, 'is fitted', C.mute, 36); show(sheet(g, 470, 140, 110, 140, 5, C.gold)); cap(g, 525, 330, 'held out', C.mute, 30); },
      async train() { await clear(svg); g = G(svg); [['training set', 1, RED], ['held-out set', 0, C.green]].forEach(([t, ok, c], i) => { const x = 250 + i * 460; show(sheet(g, x - 80, 80, 160, 200, 7, ok ? SKY : C.gold)); cap(g, x, 340, t, C.ink, 36); setTimeout(() => cap(g, x, 420, ok ? 'looks too accurate' : 'an honest fit', c, 40), i * 900 + 400); }); await wait(1500); },
    };
  });

  // What answering costs on average, next to the price of a person.
  const weigh = async (g, y, c, v) => { const best = v < 5; cap(g, 60, y + 14, c, C.ink, 40, LEFT); cap(g, 330, y - 48, 'answering', C.mute, 28); cap(g, 330, y + 30, String(v), RED, 76); cap(g, 510, y + 20, best ? '<' : '>', C.ink, 60); cap(g, 660, y - 48, 'a person', C.mute, 28); cap(g, 660, y + 30, '5', C.blue, 76); await wait(700); show(S('rect', { x: best ? 245 : 575, y: y - 82, width: 170, height: 134, rx: 18, fill: 'none', stroke: C.green, 'stroke-width': 8 }, g)); cap(g, 770, y + 14, best ? 'answer' : 'hand over', C.green, 34, LEFT); };
  picture('de-costs', (p, svg) => {
    let g = G(svg);
    return {
      async costs() { const row = (y, t, n, c) => { cap(g, 60, y, t, C.ink, 38, LEFT); range(n).forEach(k => S('circle', { cx: 80 + (k % 25) * 28, cy: y + 40 + Math.floor(k / 25) * 30, r: 11, fill: c }, g)); cap(g, 885, y + 65, String(n), c, 70, RIGHT); }; row(100, 'a wrong answer', 50, RED); await wait(1900); row(290, 'a person', 5, C.blue); },
      async eighty() { await clear(svg); g = G(svg); show(chip(g, 480, 140, 'confidence 0.8', { size: 46, w: 440, fill: SKY })); for (const [i, t] of ['answer', 'hand over'].entries()) { arrow(g, 480, 185, 260 + i * 440, 285, C.dark, 7); show(chip(g, 260 + i * 440, 330, t, { size: 40, w: 280, fill: i ? MINT : SAND })); } },
      async hand() { await clear(svg); g = G(svg); await weigh(g, 150, '0.8', 10); },
      async answer() { await weigh(g, 335, '0.95', 2.5); await wait(2200); cap(g, 480, 480, 'the line: 0.9', C.orange, 42); },
    };
  });

  picture('de-lies', (p, svg) => {
    const g = G(svg);
    return {
      async stated() { for (const [i, [t, v, c, k]] of [['it states', .9, C.blue, 5], ['in reality', .7, C.orange, 15]].entries()) { const y = 80 + i * 150; cap(g, 60, y + 58, t, C.ink, 38, LEFT); box(g, 280, y, 360, 86, TRACK); await wide(box(g, 280, y, 1, 86, c), v * 360, 600); cap(g, 300, y + 60, String(v), '#fff', 48, LEFT); await wait(1200); cap(g, 885, y + 62, 'cost ' + k, c, 50, RIGHT); } },
      async safe() { cap(g, 60, 445, 'calibrate first', C.green, 38, LEFT); await wait(1800); cap(g, 400, 445, 'or try every threshold', C.green, 38, LEFT); },
    };
  });

  picture('de-nothing', (p, svg) => {
    let g = G(svg);
    return {
      async all() { show(person(g, 800, 230, 1.7)); cap(g, 480, 70, 'wrong: 0', C.green, 56); for (const i of range(5)) { const h = sheet(g, 60, 150, 100, 130, 4); fly(h, 520 + i * 24, 150 + i * 12, 700, { arc: 20 }).catch(() => {}); await wait(260); } cap(g, 480, 445, 'answered: 0', RED, 56); },
      async report() { await clear(svg); g = G(svg); [['how often it was right', C.green], ['how often it declined', C.orange]].forEach(([t, c], i) => show(chip(g, 480, 160 + i * 170, t, { size: 46, w: 640, fill: c, ink: '#fff' }))); cap(g, 480, 258, 'and', C.mute, 40); },
      async recap() { await clear(svg); g = G(svg); show(chip(g, 250, 230, 'answering', { size: 44, w: 320, fill: RED, ink: '#fff' })); cap(g, 480, 250, '?', C.orange, 90); show(chip(g, 710, 230, 'a person', { size: 44, w: 320, fill: C.blue, ink: '#fff' })); cap(g, 480, 350, 'which costs less?', C.ink, 42); },
    };
  });

  picture('de-yourself', (p, svg) => {
    const g = G(svg);
    sliders(p, [['A wrong answer costs', 1, 100, 1, 50], ['A person costs', 1, 50, 1, 5], ['The model is sure', 0, 100, 1, 80]], ([w, h, s]) => {
      g.textContent = ''; const r = w * (100 - s) / 100, a = r < h, m = Math.max(r, h, 1); [['answering', r, RED], ['handing over', h, C.blue]].forEach(([t, v, c], i) => { const y = 45 + i * 110; T(g, 300, y + 52, t, 36, C.ink, RIGHT); box(g, 325, y, 430, 76, TRACK); box(g, 325, y, Math.max(2, 430 * v / m), 76, c); T(g, 775, y + 55, String(+v.toFixed(2)), 48, c, LEFT); });
      T(g, 480, 345, a ? 'answer' : r === h ? 'either one' : 'hand over to a person', 64, a ? C.green : C.blue, BOLD); const t = Math.max(0, (1 - h / w) * 100); say(p, t ? 'With these costs it should answer when it is more than ' + t.toFixed(0) + '% sure.' : 'A person costs at least as much as a mistake: always answer.'); return [w, h, s + '%'];
    }, '80%'); return { play: stay(p) };
  });
})();
