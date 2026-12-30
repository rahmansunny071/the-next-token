// Flash cards: one deck for each theme of chapter 12. A card turns itself after a pause, and a tap turns it sooner.
(function () {
  const ALL = CONCEPTS.cards.flatMap(c => c.asks.map((k, n) => ({ id: c.name + '|' + k.q, c, q: k.q, a: k.a, n })));
  const slug = t => t.toLowerCase().replace(/[^a-z]+/g, '-'), COLOURS = ['#1f6f5c', '#2d5fa8', '#7a4fa3', '#b4541a', '#0f7c8c', '#8a5a12', '#a23b6b', '#a23b3b', '#4a5a9a', '#4c7a1f'];
  // The order of a deck: first question of every concept, then the second, so that a card does not give the next one away.
  const order = cards => cards.map((k, i) => [k.n, i, k]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]);
  if (typeof document === 'undefined') { module.exports = { order, ALL }; return; }

  const { el, esc } = PLAY, { place, open, button, told } = EXTRAS;
  let turn = null;                         // what a tap or a key does to the card on the table
  place('cards', (box, [name], pace) => {
    turn = null;
    const t = CONCEPTS.themes.findIndex(t => slug(t.name) === name);
    return t < 0 ? decks(box) : play(box, pace, CONCEPTS.themes[t], ALL.filter(k => k.c.theme === CONCEPTS.themes[t].name), COLOURS[t]);
  });

  function decks(box) {
    box.innerHTML = '<h2>Flash cards</h2><p class="mute">Each deck answers one question. Pick one: a card asks, you answer in your head, and the card turns.</p>';
    const grid = box.appendChild(el('div', 'decks'));
    CONCEPTS.themes.forEach((t, i) => {
      const n = ALL.filter(k => k.c.theme === t.name).length;
      const d = button(grid, '<h3>' + esc(t.name) + '</h3><p>' + esc(t.question) + '</p><small>' + n + ' cards</small>', () => open('cards/' + slug(t.name)), 'deck'); d.style.setProperty('--c', COLOURS[i]);
    });
  }

  const reading = html => 3500 + html.replace(/<[^>]+>/g, '').split(/\s+/).length * 330;
  async function play(box, pace, theme, cards, colour) {
    const queue = order(cards), all = queue.length;
    box.innerHTML = '<div class="top"><h2>' + esc(theme.name) + '</h2><span class="mute at"></span></div><div class="table"></div><div class="row tools"></div><p class="mute">The card turns by itself. Tap it, or press Enter, to turn it sooner. The space bar makes it wait.</p>';
    box.style.setProperty('--c', colour);
    const table = box.querySelector('.table'), tools = box.querySelector('.tools');
    const wait = button(tools, 'Pause', () => hold(!pace.held)), next = button(tools, 'Next card', () => turn.next()), back = button(tools, 'All decks', () => open('cards'));
    const hold = p => { pace.pause(p); wait.textContent = p ? 'Play' : 'Pause'; };
    for (let n = 1; queue.length; n++) {
      const k = queue.shift(); box.querySelector('.at').textContent = n + ' of ' + all;
      await show(table, k, pace, hold);
    }
    turn = null; wait.remove(); next.remove(); back.remove();
    table.innerHTML = '<div class="over"><h3>That was the whole deck.</h3></div>';
    const row = table.firstChild.appendChild(el('div', 'row')); button(row, 'Go through it again', () => open('cards/' + slug(theme.name)), 'primary'); button(row, 'All decks', () => open('cards'));
  }

  // One card: its question, the turn, its answer. Ends when the answer has had its time, or when the next card is asked for.
  async function show(table, k, pace, hold) {
    table.innerHTML = '<div class="flash" tabindex="0" role="button" aria-label="Turn the card"><div class="face front"><h3>' + esc(k.c.name) + '</h3><p class="q">' + k.q + '</p><i class="left"></i></div>' +
      '<div class="face reverse"><p class="q">' + esc(k.c.name) + ' <b>' + k.q + '</b></p><p class="a">' + k.a + '</p><div class="rest"><p><b>What it is.</b> ' + k.c.what + '</p>' + (k.c.also ? '<p><b>Also under.</b> ' + k.c.also + '</p>' : '') +
      '<p><b>Read more in the lab.</b> ' + k.c.more.join(' · ') + '</p></div><div class="row links"></div><i class="left"></i></div></div>';
    const card = table.firstChild, bars = card.querySelectorAll('.left'), reverse = card.querySelector('.reverse'); let turned = false, over = false;
    told(card.querySelector('.links'), PLACES[k.c.name][0]);
    // The side that cannot be seen is out of reach of the keyboard and of a screen reader too.
    const sides = () => { card.classList.toggle('turned', turned); card.querySelector('.front').inert = turned; reverse.inert = !turned; };
    turn = { card: () => { hold(false); turned ? (over = true) : (turned = true); }, next: () => { hold(false); turned = over = true; } };
    card.onclick = e => { if (!e.target.closest('button') && !String(getSelection())) turn.card(); };
    sides(); const bar = i => s => { bars[i].style.width = s * 100 + '%'; };
    await pace.wait(9000, bar(0), () => turned); turned = true; sides();
    if (!over) await pace.wait(reading(k.a + k.c.what), bar(1), () => over);
  }

  addEventListener('keydown', e => {
    if (!turn || !document.body.classList.contains('extra') || /BUTTON|INPUT/.test(e.target.tagName)) return;
    if (e.key === ' ') { e.preventDefault(); document.querySelector('#extra .tools button').click(); }
    if (e.key === 'Enter') { e.preventDefault(); turn.card(); }
    if (e.key === 'ArrowRight') turn.next();
  });
})();
