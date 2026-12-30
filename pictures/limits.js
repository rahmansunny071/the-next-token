// Pictures for "The world of an episode: start, tools and limits". The rules and the numbers are from chapter 5b, sections 2.3 to 2.6.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, person, text } = PLAY.film.post;
  const { TRACK, GOLD, PLUM, PINK, MINT, SKY, SAND, GREY, policy, store, tool, mark, grader, group } = PLAY.film.env;
  const num = n => Math.round(n).toLocaleString('en-US');

  picture('wld-start', (p, svg) => {
    let g = G(svg);
    return {
      async same() { for (const i of range(4)) { show(store(g, 40 + i * 225, 90, [], { w: 205, h: 170 })); await wait(250); } text(g, 480, 340, 'attempts at one task, the same empty store', 34, C.mute); },
      async reset() { await clear(svg); g = G(svg); const s = store(g, 320, 60, ['lives in York', 'likes tea'], { w: 320, h: 250 }); show(s); text(g, 480, 370, 'left over from the last episode', 34, RED); await wait(1700); const C2 = [...s.children].slice(3); C2.forEach(c => fade(c, 0, 500)); await wait(600); text(g, 480, 425, 'reset', 42, C.green); },
      async seed() { await clear(svg); g = G(svg); show(chip(g, 230, 100, 'seed 7', { size: 38, w: 210, fill: SAND })); arrow(g, 350, 100, 460, 100, C.dark); show(chip(g, 680, 100, 'the same draws', { size: 36, w: 400, fill: '#fff' })); await wait(2000); show(chip(g, 230, 280, 'a live website', { size: 32, w: 290, fill: SKY })); arrow(g, 390, 280, 460, 280, C.dark); show(chip(g, 580, 280, 'record', { size: 34, w: 190, fill: C.dark, ink: '#fff' })); await wait(700); arrow(g, 690, 280, 745, 280, C.dark); show(chip(g, 845, 280, 'replay', { size: 34, w: 180, fill: MINT })); },
    };
  });

  picture('wld-tools', (p, svg) => {
    let g = G(svg);
    return {
      async few() { ['save', 'search', 'list', 'edit', 'forget'].forEach((t, i) => show(tool(g, 200, 60 + i * 82, t, 220))); await wait(1500); text(g, 400, 235, 'beat', 38, C.mute); const h = G(g); range(20).forEach(i => { const c = chip(h, 560 + (i % 4) * 92, 70 + Math.floor(i / 4) * 80, 'tool', { size: 26, w: 118, fill: GREY, ink: '#fff', stroke: '#fff' }); }); show(h); },
      async error() { await clear(svg); g = G(svg); show(policy(g, 40, 70, 140)); show(card(g, 210, 90, ['save(nmae: "allergy")'], { size: 34, fill: '#fff' })); await wait(700); arrow(g, 640, 125, 730, 125, C.dark); show(tool(g, 835, 125, 'save', 170)); await wait(700); show(card(g, 330, 220, ['unknown argument: nmae'], { size: 34, fill: PINK })); arrow(g, 320, 260, 130, 225, RED); await wait(1700); show(card(g, 210, 340, ['save(name: "allergy")'], { size: 34, fill: MINT })); },
      async find() { await clear(svg); g = G(svg); show(store(g, 600, 60, ['peanut allergy'], { w: 310, h: 160 })); await wait(700); show(tool(g, 220, 140, 'search: nuts', 300)); arrow(g, 385, 140, 585, 140, C.dark); await wait(900); show(mark(g, 485, 200, false, 1.4)); show(card(g, 120, 280, ['no notes found'], { size: 36, fill: PINK })); },
      async no() { arrow(g, 755, 340, 755, 240, C.green); show(chip(g, 755, 375, 'a better search', { size: 36, w: 340, fill: MINT })); },
    };
  });

  picture('wld-shown', (p, svg) => {
    let g = G(svg);
    return {
      async leak() { text(g, 60, 60, 'list of files', 34, C.mute, LEFT); for (const [i, t] of ['main.py', 'README', 'hidden_tests.py'].entries()) { const c = card(g, 60, 85 + i * 95, [t], { size: 38, fill: i === 2 ? PINK : '#fff', w: 440 }); show(c); await wait(450); } line(g, 'M50 312 H512', RED, 9); text(g, 550, 325, 'never show this', 36, RED, LEFT); },
      async cut() { await clear(svg); g = G(svg); text(g, 60, 65, 'a result of 50,000 tokens', 34, C.mute, LEFT); const b = box(g, 60, 95, 840, 80, PINK); show(b); await wait(1300); wide(b, 200, 700); await wait(700); b.setAttribute('fill', MINT); show(card(g, 60, 220, ['… cut here, the rest is not shown'], { size: 34, fill: '#fff' })); },
      async keep() { await clear(svg); g = G(svg); for (const i of range(4)) { show(card(g, 220, 50 + i * 95, ['saved as note ' + (i + 1)], { size: 36, fill: '#fff', w: 420 })); await wait(300); } show(mark(g, 740, 230, true, 2)); },
    };
  });

  picture('wld-limits', (p, svg) => {
    let g = G(svg);
    return {
      async four() { for (const [i, [t, v]] of [['turns in an episode', '96'], ['tokens in a turn', '2,048'], ['tokens in an episode', '8,192'], ['time on the clock', '10 minutes']].entries()) { const y = 65 + i * 105; text(g, 60, y + 13, t, 38, C.ink, LEFT); show(chip(g, 730, y, v, { size: 40, w: 300, fill: [SKY, SAND, MINT, TRACK][i] })); await wait(1100); } },
      async inside() { await clear(svg); g = G(svg); text(g, 60, 55, '96 turns, each inside its limit', 34, C.mute, LEFT); for (const i of range(96)) { box(g, 60 + (i % 24) * 35, 80 + Math.floor(i / 24) * 66, 29, 54, C.blue, { rx: 3 }); await wait(28); } await wait(700); show(chip(g, 480, 400, 'one episode: 196,608 tokens', { size: 42, w: 660, fill: PINK })); },
      async forgot() { await clear(svg); g = G(svg); text(g, 60, 100, 'without the limit', 32, C.mute, LEFT); wide(box(g, 60, 120, 10, 70, '#e3a598'), 840, 900); await wait(700); text(g, 60, 270, 'tokens in an episode: 8,192', 34, C.green, LEFT); show(box(g, 60, 290, 35, 70, C.green)); },
      async recap() { await clear(svg); g = G(svg); for (const [i, t] of ['turns', 'tokens in a turn', '?', 'the clock'].entries()) { show(chip(g, 480, 70 + i * 100, t, { size: 40, w: 420, fill: i === 2 ? C.gold : TRACK })); await wait(200); } },
      async open() { await clear(svg); g = G(svg); show(store(g, 90, 90, ['allergic to peanuts'], { w: 320, h: 220 })); arrow(g, 430, 200, 560, 200, C.dark); show(grader(g, 580, 135)); await wait(500); show(T(g, 860, 220, '?', 80, GOLD, BOLD)); },
    };
  });

  // ---- the viewer sets the limits. A typical episode has 2,500 tokens, the runaway one never stops by itself ----
  picture('wld-yourself', (p, svg) => {
    const g = G(svg), K = 840 / 196608, S1 = [[96, 48, 24], [2048, 1024, 512], [0, 8192, 4096]], at = [0, 0, 0];
    buttons(p, ['Turns', 'Tokens in a turn', 'Tokens in an episode'], i => { at[i] = (at[i] + 1) % 3; paint(); });
    function paint() {
      g.replaceChildren(); const [t, k, e] = at.map((a, i) => S1[i][a]), prod = t * k, top = e ? Math.min(e, prod) : prod;
      [['turns', num(t), SKY], ['tokens in a turn', num(k), SAND], ['tokens in an episode', e ? num(e) : 'no limit', e ? MINT : PINK]].forEach(([n, v, f], i) => { T(g, 170 + i * 310, 48, n, 28, C.mute, BOLD); chip(g, 170 + i * 310, 95, v, { size: 38, w: 250, fill: f }); });
      T(g, 60, 195, 'an episode that never stops by itself', 32, C.ink, LEFT); box(g, 60, 215, 840, 70, TRACK); box(g, 60, 215, Math.max(6, top * K), 70, top > 20000 ? RED : C.green); T(g, 60, 335, num(top) + ' tokens', 44, top > 20000 ? RED : C.green, LEFT);
      p.caption.innerHTML = '<p>' + (e && e <= prod ? 'Now the longest episode is as long as you allow, whatever the turns do.' : top > 20000 ? 'Every turn is inside its limit, and the episode is still enormous.' : 'Short turns and few of them hold it too. But an honest task may need more turns than that.') + '</p>';
    }
    paint(); return { play: stay(p) };
  });
})();
