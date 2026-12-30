// Pictures for "A world to act in: the memory assistant", and the small kit that the other environment pictures use, PLAY.film.env.
// The memory assistant and the seven parts are from chapter 5b, "The one example used in every section" and section 1.1.
(function () {
  const { C, S, G, T, put, fly, fade, pop, chip, wait, tween, picture } = PLAY.film, { LEFT, RIGHT, BOLD, RED, clear, show, box, wide, card, buttons, stay, arrow, line, range, pulse, model, person, text } = PLAY.film.post;
  const TRACK = '#e9dcc0', GOLD = '#a87a16', PLUM = '#7a4fa3', PINK = '#f0c2b8', MINT = '#a9d3c3', SKY = '#dbe5f3', SAND = '#f3d9a0', GREY = '#8d97ab';
  const policy = (g, x, y, s = 150) => model(g, x, y, s, C.blue, 'policy', s / 4.6);
  // The note store: a box with its name and its notes. .add(text) puts one more note in.
  function store(par, x, y, notes, o) {
    o = Object.assign({ w: 300, h: 230, name: 'note store' }, o); const g = G(par, x, y); box(g, 0, 0, o.w, o.h, '#fff', { stroke: GOLD, 'stroke-width': 4 }); box(g, 0, 0, o.w, 46, GOLD); T(g, o.w / 2, 33, o.name, 28, '#fff', BOLD); let n = 0;
    g.add = t => { const c = card(g, 14, 58 + n++ * 56, [t], { size: 25, pad: 11, fill: SAND, w: o.w - 28 }); return c; };
    notes.forEach(g.add); return g;
  }
  const tool = (g, x, y, t, w) => chip(g, x, y, t, { size: 30, w: w || 220, fill: C.dark, ink: '#fff' });
  const mark = (g, x, y, ok, k = 1) => S('path', { d: ok ? `M${x - 18 * k} ${y} l${14 * k} ${17 * k} l${28 * k} ${-36 * k}` : `M${x - 16 * k} ${y - 16 * k} l${32 * k} ${32 * k} m0 ${-32 * k} l${-32 * k} ${32 * k}`, stroke: ok ? C.green : RED, 'stroke-width': 9 * k, fill: 'none' }, g);
  const grader = (g, x, y, w = 200, h = 130, t = 'grader') => { const b = G(g); box(b, x, y, w, h, C.dark, { rx: 12 }); T(b, x + w / 2, y + h / 2 + 12, t, 34, '#fff', BOLD); return b; };
  // Eight attempts in a row, n of them right.
  const group = (g, x, y, n, k = 8, s = 52) => { const h = G(g); range(k).forEach(i => box(h, x + i * (s + 10), y, s, s, (Array.isArray(n) ? n[i] : i < n) ? C.green : '#e3a598', { rx: 6 })); return h; };
  PLAY.film.env = { TRACK, GOLD, PLUM, PINK, MINT, SKY, SAND, GREY, policy, store, tool, mark, grader, group };

  picture('env-steps', (p, svg) => {
    let g = G(svg);
    return {
      async sum() { for (const [i, [t, w, f]] of [['17 + 26 = ?', 260, SKY], ['43', 130, '#fff'], ['score: 1', 200, C.gold]].entries()) { const x = [180, 470, 750][i]; if (i) arrow(g, x - (i < 2 ? 145 : 200), 200, x - (i < 2 ? 80 : 115), 200, C.dark); show(chip(g, x, 200, t, { size: 40, w, fill: f })); await wait(600); } },
      async bug() { await clear(svg); g = G(svg); const L = ['read', 'run tests', 'edit', 'run tests']; for (const i of range(30)) { const x = 95 + (i % 6) * 154, y = 70 + Math.floor(i / 6) * 85; show(chip(g, x, y, i < 29 ? L[i % 4] : 'done?', { size: 26, w: 140, fill: i === 29 ? C.gold : [SKY, SAND, MINT, SAND][i % 4] }), 150); await wait(120); } },
      async ask() { await clear(svg); g = G(svg); for (const [i, t] of ['What is the prompt?', 'Act on what, and see what?', 'When is it over?', 'Did it go well?'].entries()) { show(card(g, 40 + (i % 2) * 450, 90 + (i >> 1) * 150, [t], { size: 30, fill: '#fff', w: 430, pad: 20 })); await wait(i ? 1700 : 1300); } },
      async world() { await clear(svg); g = G(svg); show(box(g, 40, 50, 880, 380, MINT, { rx: 26 })); show(T(g, 480, 105, 'the environment', 46, C.green, BOLD)); await wait(500); show(policy(g, 395, 165, 170)); await wait(500); for (const [x, y, t] of [[200, 200, 'the task'], [200, 330, 'the tools'], [760, 200, 'the end'], [760, 330, 'the score']]) { show(chip(g, x, y, t, { size: 36, w: 220, fill: '#fff' })); await wait(300); } },
    };
  });

  picture('env-assistant', (p, svg) => {
    let g = G(svg);
    return {
      async talk() { for (const i of range(4)) { const x = 40 + i * 225, h = G(g); box(h, x, 90, 205, 250, '#fff', { stroke: C.mute, 'stroke-width': 3 }); T(h, x + 102, 130, 'conversation ' + (i + 1), 25, C.mute, BOLD); person(h, x + 40, 195, C.green, .55); box(h, x + 75, 170, 110, 40, SKY); box(h, x + 20, 235, 110, 40, SAND); box(h, x + 75, 290, 110, 34, SKY); show(h); await wait(700); if (i < 3) fade(h, .25, 500); } },
      async store() { await clear(svg); g = G(svg); show(policy(g, 60, 130, 180)); show(store(g, 600, 90, ['allergic to peanuts', 'lives in Leeds'], { w: 320, h: 300 })); await wait(700); for (const [i, t] of ['save', 'search', 'forget'].entries()) { const y = 140 + i * 85; show(tool(g, 420, y, t, 170)); line(g, `M250 ${y} H325 M515 ${y} H590`, C.dark, 5); await wait(700); } },
      async ask() { await clear(svg); g = G(svg); show(person(g, 100, 170, C.green, 1.5)); show(card(g, 190, 110, ['Can I have the pad thai?'], { size: 36, fill: SKY })); await wait(900); show(policy(g, 740, 110, 160)); text(g, 480, 390, 'a fresh conversation', 38, C.mute); },
    };
  });

  picture('env-kinds', (p, svg) => {
    let g = G(svg);
    const scene = async (name, col, told, asked, reply) => { await clear(svg); g = G(svg); show(chip(g, 480, 50, name, { size: 40, w: 330, fill: col, ink: '#fff' })); if (told) { text(g, 60, 135, 'earlier', 28, C.mute, LEFT); show(card(g, 60, 150, [told], { size: 34, fill: '#fff' })); await wait(700); } if (asked) { text(g, 60, 262, 'asked later', 28, C.mute, LEFT); show(card(g, 60, 275, [asked], { size: 34, fill: SKY })); await wait(800); } show(card(g, 340, 385, [reply], { size: 34, fill: MINT })); };
    return {
      async recall() { await scene('recall', C.blue, 'I\'m allergic to peanuts.', 'What am I allergic to?', 'Peanuts.'); },
      async update() { await scene('updating', C.orange, 'I\'ve moved to Leeds.', 'Where do I live?', 'In Leeds.'); },
      async forget() { await scene('forgetting', RED, 'Please forget my address.', null, 'gone from the store'); },
      async volunteer() { await scene('volunteering', C.green, 'I\'m allergic to peanuts.', 'Can I have the pad thai?', 'But you\'re allergic to peanuts.'); },
      async abstain() { await scene('abstaining', PLUM, null, 'When is my birthday?', 'You haven\'t told me.'); },
    };
  });

  const PART = [['task set', '2,000 made-up users', SKY], ['starting state', 'an empty note store', SAND], ['actions', 'save, search, forget, reply', MINT], ['observations', 'saved as note 1', '#fff'], ['limits', 'when it is cut off', PINK], ['grader', 'an attempt becomes a number', C.gold], ['sandbox', 'the sealed place for the tools', TRACK]];
  picture('env-parts', (p, svg) => {
    const g = G(svg), part = i => { const [n, t, f] = PART[i], h = G(g), x = 30 + (i % 2) * 460, y = 25 + Math.floor(i / 2) * 112; box(h, x, y, i === 6 ? 900 : 440, 98, f, { stroke: '#cbbf9f', 'stroke-width': 2 }); T(h, x + 20, y + 42, n, 35, C.ink, LEFT); T(h, x + 20, y + 80, t, 27, '#5a5343', { 'text-anchor': 'start' }); show(h); };
    return {
      async tasks() { part(0); await wait(3300); part(1); },
      async acts() { part(2); await wait(3000); part(3); },
      async end() { part(4); await wait(2400); part(5); },
      async box() { part(6); },
    };
  });

  picture('env-learns', (p, svg) => {
    let g = G(svg);
    return {
      async fixed() { for (const [i, q] of PART.entries()) { const a = -Math.PI / 2 + i * 2 * Math.PI / 7, h = chip(g, 480 + 335 * Math.cos(a), 232 + 180 * Math.sin(a), q[0], { size: 29, w: 215, fill: TRACK }); show(h); await wait(90); } const m = policy(g, 395, 150, 170); show(m); await wait(700); pulse(m); await wait(700); pulse(m); },
      async mistake() { await clear(svg); g = G(svg); show(card(g, 60, 80, ['a short, right answer'], { size: 34, fill: '#fff', w: 480 })); show(card(g, 60, 210, ['a long answer that goes', 'on and on and on and on', 'and on and on and on'], { size: 34, fill: '#fff', w: 480 })); await wait(900); arrow(g, 560, 115, 680, 115, C.dark); show(chip(g, 760, 115, '0.2', { size: 44, w: 140, fill: TRACK })); await wait(500); arrow(g, 560, 290, 680, 290, C.dark); show(chip(g, 760, 290, '0.9', { size: 44, w: 140, fill: C.gold })); },
      async long() { await clear(svg); g = G(svg); text(g, 60, 60, 'its answers, round after round', 34, C.mute, LEFT); for (const i of range(5)) { const b = box(g, 60, 90 + i * 70, 10, 50, C.blue); wide(b, 120 + i * i * 45, 600); await wait(500); } },
      async recap() { await clear(svg); g = G(svg); show(box(g, 160, 50, 640, 370, MINT, { rx: 26 })); show(policy(g, 395, 150, 170)); show(T(g, 480, 390, '?', 60, C.green, BOLD)); },
      async open() { await clear(svg); g = G(svg); show(chip(g, 160, 220, 'start', { size: 38, w: 180, fill: SAND })); for (const i of range(4)) { show(S('circle', { cx: 330 + i * 90, cy: 220, r: 24, fill: i % 2 ? MINT : C.blue }, g)); await wait(250); } show(chip(g, 780, 220, 'reward', { size: 38, w: 200, fill: C.gold })); text(g, 480, 360, 'one attempt', 38, C.mute); },
    };
  });

  // ---- the viewer sorts what they see into the parts ----
  const SEEN = [['The store is empty at first.', 1], ['The policy calls: search the notes.', 2], ['No notes found.', 3], ['After 96 turns the attempt is cut off.', 4], ['It opens the store and returns 0.8.', 5], ['A made-up user and their questions.', 0], ['No other attempt can see this store.', 6]];
  picture('env-yourself', (p, svg) => {
    const g = G(svg); let i = 0;
    const paint = k => {
      g.replaceChildren(); const [t, a] = SEEN[i], done = k !== undefined; T(g, 40, 55, `${i + 1} of ${SEEN.length}`, 30, C.mute, LEFT); card(g, 40, 80, [t], { size: 40, fill: '#fff', w: 880, pad: 28 });
      if (done) { chip(g, 480, 270, PART[a][0], { size: 48, w: 440, fill: k === a ? MINT : PINK }); T(g, 480, 365, PART[a][1], 32, C.mute, BOLD); }
      p.caption.innerHTML = '<p>' + (done ? (k === a ? 'Yes: ' : 'No, this is: ') + PART[a][0] + '.' : 'Which part of the environment is this?') + '</p>';
    };
    const B = buttons(p, ['Tasks', 'Start', 'Actions', 'Observations', 'Limits', 'Grader', 'Sandbox', 'Next'], k => { if (k < 7) paint(k); else { i = (i + 1) % SEEN.length; paint(); } });
    paint(); return { play: stay(p) };
  });
})();
