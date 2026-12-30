// The board: every concept of chapter 12 as a card. A story that has been told to its end earns the cards it tells.
(function () {
  const { el, esc } = PLAY, { place, button, told, math } = EXTRAS;
  const COLOURS = PLAY.themeColours, colour = c => COLOURS[CONCEPTS.themes.findIndex(t => t.name === c.theme)];
  const tells = story => CONCEPTS.cards.filter(c => PLACES[c.name][0].split('/')[0] === story);
  const earned = c => PLAY.finished().includes(PLACES[c.name][0].split('/')[0]);

  // The whole entry, in the order of the chapter.
  function read(c) {
    const box = document.body.appendChild(el('dialog', 'entry')); box.style.setProperty('--c', colour(c));
    box.innerHTML = '<button class="shut" aria-label="Close">Close</button><p class="q">' + esc(c.theme) + '</p><h2>' + esc(c.title || c.name) + '</h2><p><b>What it is.</b> ' + c.what + '</p>' + c.asks.map(k => '<p><b>' + k.q + '</b> ' + k.a + '</p>').join('') +
      (c.also ? '<p><b>Also under.</b> ' + c.also + '</p>' : '') + '<p class="more"><b>Read more in the lab.</b> ' + c.more.join(' · ') + '</p><div class="math" hidden></div><div class="row links"></div>';
    const go = told(box.querySelector('.links'), PLACES[c.name][0]); if (go) go.addEventListener('click', () => box.close()); else box.querySelector('.links').textContent = 'No story tells this one yet.';
    math(box.querySelector('.links'), box.querySelector('.math'), [c, ...c.asks].flatMap(k => k.math || []));
    box.querySelector('.shut').onclick = () => box.close(); box.onclick = e => { if (e.target === box) box.close(); }; box.onclose = () => box.remove(); box.showModal();
  }
  const chip = (par, c) => { const b = button(par, esc(c.title || c.name), () => read(c), 'chip' + (earned(c) ? ' earned' : '')); b.style.setProperty('--c', colour(c)); if (earned(c)) b.setAttribute('aria-label', (c.title || c.name) + ', earned'); return b; };

  // ---- the three ways to group the cards ----
  const PHASES = [['P', 'Pretraining'], ['T', 'Post-training'], ['I', 'Inference'], ['E', 'Evaluation']];
  const WORK = [['smaller', 'Make the work smaller', 'Fewer FLOPs or fewer bytes for the same request.'], ['passes', 'Get more from each pass', 'The weights have to be read anyway, so produce more tokens while they go by.'], ['allocate', 'Allocate it better', 'What changes is who gets what, and when.'], ['shape', 'Shape the output', 'Not about cost at all. It decides which token to take from the scores the model has already computed.']];
  // The phases as stations on a line. A concept that is one idea in several phases stands on a line that joins them.
  function line(set) {
    const on = PHASES.map(([k]) => set.includes(k)), at = i => 60 + i * 150, first = on.indexOf(true), last = on.lastIndexOf(true);
    return '<svg class="line" viewBox="0 0 570 58" role="img" aria-label="' + PHASES.filter((p, i) => on[i]).map(p => p[1]).join(', ') + '"><path d="M' + at(first) + ' 17H' + at(last) + '" stroke="#1f6f5c" stroke-width="7"/>' +
      PHASES.map((p, i) => '<circle cx="' + at(i) + '" cy="17" r="' + (on[i] ? 11 : 6) + '" fill="' + (on[i] ? '#1f6f5c' : '#d9d5c9') + '"/><text x="' + at(i) + '" y="50" text-anchor="middle" font-size="16" fill="' + (on[i] ? '#1d2330' : '#a09a8a') + '">' + p[1] + '</text>').join('') + '</svg>';
  }
  const GROUPS = {
    theme: { name: 'By what it is for', of: () => CONCEPTS.themes.map(t => ['<h3>' + esc(t.name) + ' <small class="mute">' + esc(t.question) + '</small></h3>', c => c.theme === t.name]) },
    phase: { name: 'By phase', note: 'A card on a line is one idea in several phases.', of: () => ['PTI', 'PTE', 'PT', 'TI', 'TE', 'P', 'T', 'I', 'E'].map(set => [line(set), c => PLACES[c.name][1] === set]) },
    work: { name: 'By what it does to the work', note: 'The review of chapter 7 sorts the optimisations of inference this way. The other cards are not in it.', of: () => WORK.map(([k, name, text]) => ['<h3>' + name + ' <small class="mute">' + text + '</small></h3>', c => PLACES[c.name][2] === k]) },
  };

  place('board', (box, [asked]) => {
    const have = CONCEPTS.cards.filter(earned).length; let by = GROUPS[asked] ? asked : 'theme', quiz = null;
    box.innerHTML = '<h2>The board</h2><p class="mute">' + have + ' of ' + CONCEPTS.cards.length + ' cards earned. A story that you watch to its end earns the cards of the concepts it tells. Any card can be read now.</p><div class="row ways"></div><div class="quiz" hidden></div><p class="mute hint"></p><div class="groups"></div>';
    const ways = box.querySelector('.ways'), groups = box.querySelector('.groups'), panel = box.querySelector('.quiz');
    const buttons = Object.entries(GROUPS).map(([k, g]) => { const b = button(ways, g.name, () => { by = k; draw(); }); b.dataset.by = k; return b; });
    button(ways, 'Ask me', () => ask(0), 'primary askme');
    function draw() {
      buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.by === by)); groups.innerHTML = ''; box.querySelector('.hint').textContent = GROUPS[by].note || '';
      if (!quiz) history.replaceState(null, '', '#board' + (by === 'theme' ? '' : '/' + by));
      for (const [head, holds] of GROUPS[by].of()) {
        const g = el('section', '', head + '<div class="chips"></div>');
        CONCEPTS.cards.filter(holds).forEach(c => { const b = chip(g.lastChild, c); if (quiz) { b.onclick = () => pick(c, b); mark(c, b); } });
        if (g.lastChild.children.length) groups.appendChild(g);
      }
    }

    // ---- the questions: answered by picking cards ----
    const mark = (c, b) => { b.classList.toggle('right', quiz.found.includes(c.name) || (quiz.over && quiz.q.right.includes(c.name))); b.classList.toggle('wrong', quiz.wrong.includes(c.name)); };
    function pick(c, b) {
      if (quiz.over) return read(c);
      const list = quiz.q.right.includes(c.name) ? quiz.found : quiz.wrong; if (!list.includes(c.name)) list.push(c.name);
      mark(c, b); if (quiz.found.length >= quiz.q.need) quiz.over = true; tell(); if (quiz.over) draw();
    }
    function ask(n) { quiz = { n, q: QUESTIONS[n], found: [], wrong: [], over: false }; if (by === 'work') by = 'theme'; draw(); tell(); }
    function tell() {
      const { n, q, found, over } = quiz; panel.hidden = false;
      panel.innerHTML = '<p class="mute">Question ' + (n + 1) + ' of ' + QUESTIONS.length + ', from ' + q.from.replace(/ch0?(\d+)_.*/, 'chapter $1') + '</p><p class="asks">' + esc(q.ask) + (q.lead ? '. ' + q.lead : '') + '</p>' + (over ? '' : '<p class="mute">Pick the cards on the board. ' + found.length + ' of ' + q.need + ' found.</p>') + '<div class="costs"></div><div class="row"></div>';
      if (over && q.says) panel.querySelector('.costs').appendChild(el('p', '', '<b>The chapter\'s answer:</b> ' + esc(q.says) + '.'));
      (over ? q.right : found).forEach(name => { const c = CONCEPTS.cards.find(c => c.name === name), cost = c.asks.find(k => k.q === 'What does it cost?') || c.asks.find(k => k.q === 'What happens when you lower it?'); panel.querySelector('.costs').appendChild(el('p', '', '<b>' + esc(c.title || name) + '.</b> ' + cost.q + ' ' + cost.a)); });
      const row = panel.querySelector('.row');
      if (!over) button(row, 'Show the answer', () => { quiz.over = true; tell(); draw(); });
      if (n + 1 < QUESTIONS.length) button(row, 'Next question', () => ask(n + 1), over ? 'primary' : '');
      button(row, 'Back to the board', () => { quiz = null; panel.hidden = true; draw(); });
    }
    draw();
  });

  // At the end of a story, the cards it earned; on the home page, how many there are.
  PLAY.onfinished = name => {
    const list = tells(name), end = document.querySelector('#story .end'), n = CONCEPTS.cards.filter(earned).length, count = document.querySelector('#earned');
    if (count) count.textContent = n + ' of ' + CONCEPTS.cards.length + ' cards earned';
    if (!name || !end || !list.length || end.querySelector('.chips')) return;
    const row = end.appendChild(el('div', '', '<p>' + (list.length === 1 ? 'You earned a card for the board:' : 'You earned cards for the board:') + '</p><div class="chips"></div>')); list.forEach(c => chip(row.lastChild, c)); PLAY.follow();
  };
  PLAY.onfinished('');
})();
