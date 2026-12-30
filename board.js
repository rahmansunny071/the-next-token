// The board: every concept of chapter 12 as a card. A story that has been told to its end earns the cards it tells.
(function () {
  const { el, esc } = PLAY, { place, button, told } = EXTRAS;
  const COLOURS = PLAY.themeColours, colour = c => COLOURS[CONCEPTS.themes.findIndex(t => t.name === c.theme)];
  const tells = story => CONCEPTS.cards.filter(c => PLACES[c.name][0].split('/')[0] === story);
  const earned = c => PLAY.finished().includes(PLACES[c.name][0].split('/')[0]);

  // The whole entry, in the order of the chapter.
  function read(c) {
    const box = document.body.appendChild(el('dialog', 'entry')); box.style.setProperty('--c', colour(c));
    box.innerHTML = '<button class="shut" aria-label="Close">Close</button><p class="q">' + esc(c.theme) + '</p><h2>' + esc(c.name) + '</h2><p><b>What it is.</b> ' + c.what + '</p>' + c.asks.map(k => '<p><b>' + k.q + '</b> ' + k.a + '</p>').join('') +
      (c.also ? '<p><b>Also under.</b> ' + c.also + '</p>' : '') + '<p class="more"><b>Read more in the lab.</b> ' + c.more.join(' · ') + '</p><div class="row links"></div>';
    const go = told(box.querySelector('.links'), PLACES[c.name][0]); if (go) go.addEventListener('click', () => box.close()); else box.querySelector('.links').textContent = 'No story tells this one yet.';
    box.querySelector('.shut').onclick = () => box.close(); box.onclick = e => { if (e.target === box) box.close(); }; box.onclose = () => box.remove(); box.showModal();
  }
  const chip = (par, c) => { const b = button(par, esc(c.name), () => read(c), 'chip' + (earned(c) ? ' earned' : '')); b.style.setProperty('--c', colour(c)); if (earned(c)) b.setAttribute('aria-label', c.name + ', earned'); return b; };

  place('board', box => {
    const have = CONCEPTS.cards.filter(earned).length;
    box.innerHTML = '<h2>The board</h2><p class="mute">' + have + ' of ' + CONCEPTS.cards.length + ' cards earned. A story that you watch to its end earns the cards of the concepts it tells. Any card can be read now.</p><div class="groups"></div>';
    const groups = box.querySelector('.groups');
    for (const t of CONCEPTS.themes) { const g = groups.appendChild(el('section', '', '<h3>' + esc(t.name) + ' <small class="mute">' + esc(t.question) + '</small></h3><div class="chips"></div>')); CONCEPTS.cards.filter(c => c.theme === t.name).forEach(c => chip(g.lastChild, c)); }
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
