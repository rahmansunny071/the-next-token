// Flash cards: one deck for each theme of chapter 12. A card turns itself after a pause, and a tap turns it sooner.
(function () {
  const ALL = CONCEPTS.cards.flatMap(c => c.asks.map((k, n) => ({ id: c.name + '|' + k.q, c, q: k.q, a: k.a, math: k.math, n })));
  const slug = t => t.toLowerCase().replace(/[^a-z]+/g, '-');
  // The order of a deck: missed cards first, then the ones without a mark, then the known ones. Within each, the first
  // question of every concept comes before the second, so that a card does not give the next one away.
  const rank = m => (m === 'missed' ? 0 : m === 'known' ? 2 : 1);
  const order = (cards, marks) => cards.map((k, i) => [rank(marks[k.id]), k.n, i, k]).sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]).map(x => x[3]);
  // A missed card comes back after four others, and at the end when fewer are left.
  const again = (queue, k) => { queue.splice(4, 0, k); return queue; };
  if (typeof document === 'undefined') { module.exports = { order, again, ALL }; return; }

  const { el, esc } = PLAY, { place, open, button, told, math, keep, kept } = EXTRAS, COLOURS = PLAY.themeColours, KEY = 'the-next-token-cards';
  let marks = kept(KEY, {});                // { card: 'missed' or 'known' }
  let turn = null;                         // what a tap or a key does to the card on the table
  place('cards', (box, [name], pace) => {
    turn = null;
    marks = kept(KEY, marks);
    if (name === 'missed') return play(box, pace, { name: 'Cards you missed' }, ALL.filter(k => marks[k.id] === 'missed'), '#a23b3b');
    const t = CONCEPTS.themes.findIndex(t => slug(t.name) === name);
    return t < 0 ? decks(box) : play(box, pace, CONCEPTS.themes[t], ALL.filter(k => k.c.theme === CONCEPTS.themes[t].name), COLOURS[t]);
  });

  function decks(box) {
    box.innerHTML = '<h2>Flash cards</h2><p class="mute">Each deck answers one question. Pick one: a card asks, you answer in your head, and the card turns.</p>';
    const grid = box.appendChild(el('div', 'decks'));
    const missed = ALL.filter(k => marks[k.id] === 'missed').length;
    if (missed) button(grid, '<h3>Cards you missed</h3><p>From every deck. A card leaves when you know it.</p><small>' + missed + (missed === 1 ? ' card' : ' cards') + '</small>', () => open('cards/missed'), 'deck').style.setProperty('--c', '#a23b3b');
    CONCEPTS.themes.forEach((t, i) => {
      const own = ALL.filter(k => k.c.theme === t.name), n = own.length, know = own.filter(k => marks[k.id] === 'known').length;
      const d = button(grid, '<h3>' + esc(t.name) + '</h3><p>' + esc(t.question) + '</p><small>' + n + ' cards' + (know ? ', ' + know + ' known' : '') + '</small>', () => open('cards/' + slug(t.name)), 'deck'); d.style.setProperty('--c', COLOURS[i]);
    });
  }

  const reading = html => 3500 + html.replace(/<[^>]+>/g, '').split(/\s+/).length * 330;
  async function play(box, pace, theme, cards, colour) {
    const queue = order(cards, marks), missed = new Set(); let n = 0;
    box.innerHTML = '<div class="top"><h2>' + esc(theme.name) + '</h2><span class="mute at"></span></div><div class="table"></div><div class="row tools"></div><p class="mute">The card turns by itself. Tap it, or press Enter, to turn it sooner. The space bar makes it wait. On the answer, press M if you missed it and K if you knew it.</p>';
    box.style.setProperty('--c', colour);
    const table = box.querySelector('.table'), tools = box.querySelector('.tools');
    const wait = button(tools, 'Pause', () => hold(!pace.held)), next = button(tools, 'Next card', () => turn.next()), back = button(tools, 'All decks', () => open('cards'));
    const mark = (k, m) => { marks[k.id] = m; keep(KEY, marks); };
    const hold = p => { pace.pause(p); wait.textContent = p ? 'Play' : 'Pause'; };
    while (queue.length) {
      const k = queue.shift(); box.querySelector('.at').textContent = ++n + ' of ' + (n + queue.length);
      const said = await show(table, k, pace, hold);
      if (said) mark(k, said);
      if (said === 'missed') { missed.add(k.id); again(queue, k); }
    }
    turn = null; wait.remove(); next.remove(); back.remove();
    table.innerHTML = '<div class="over"><h3>That was the whole deck.</h3>' + (missed.size ? '<p>Cards you missed on the way: ' + missed.size + '.</p>' : '') + '</div>';
    const row = table.firstChild.appendChild(el('div', 'row')); button(row, 'Go through it again', () => open(location.hash.slice(1)), 'primary'); button(row, 'All decks', () => open('cards'));
  }

  // One card: its question, the turn, its answer. Ends when the answer has had its time, or when the next card is asked for.
  // Gives 'missed' or 'known' when the viewer says so. A card without a word keeps its mark.
  async function show(table, k, pace, hold) {
    table.innerHTML = '<div class="flash" tabindex="0" role="button" aria-label="Turn the card"><div class="face front"><h3>' + esc(k.c.title || k.c.name) + '</h3><p class="q">' + k.q + '</p><i class="left"></i></div>' +
      '<div class="face reverse"><p class="q">' + esc(k.c.title || k.c.name) + ' <b>' + k.q + '</b></p><p class="a">' + k.a + '</p><div class="rest"><p><b>What it is.</b> ' + k.c.what + '</p>' + (k.c.also ? '<p><b>Also under.</b> ' + k.c.also + '</p>' : '') +
      '<p><b>Read more in the lab.</b> ' + k.c.more.join(' · ') + '</p></div><div class="math" hidden></div><div class="row links"></div><i class="left"></i></div></div>';
    const card = table.firstChild, bars = card.querySelectorAll('.left'), reverse = card.querySelector('.reverse'); let turned = false, over = false, said = '';
    const links = card.querySelector('.links'), say = m => () => { said = m; turn.next(); };
    button(links, 'I missed it', say('missed'), 'missed'); button(links, 'I knew it', say('known'), 'known'); told(links, PLACES[k.c.name][0]);
    // The card waits while its math is open.
    math(links, card.querySelector('.math'), [...(k.math || []), ...(k.c.math || [])], hold);
    // The side that cannot be seen is out of reach of the keyboard and of a screen reader too.
    const sides = () => { card.classList.toggle('turned', turned); card.querySelector('.front').inert = turned; reverse.inert = !turned; };
    turn = { card: () => { hold(false); turned ? (over = true) : (turned = true); }, next: () => { hold(false); turned = over = true; }, say: m => { if (turned) say(m)(); } };
    card.onclick = e => { if (!e.target.closest('button') && !String(getSelection())) turn.card(); };
    sides(); const bar = i => s => { bars[i].style.width = s * 100 + '%'; };
    await pace.wait(9000, bar(0), () => turned); turned = true; sides();
    if (!over) await pace.wait(reading(k.a + k.c.what), bar(1), () => over);
    return said;
  }

  addEventListener('keydown', e => {
    if (!turn || !document.body.classList.contains('extra') || /BUTTON|INPUT/.test(e.target.tagName)) return;
    if (e.key === ' ') { e.preventDefault(); document.querySelector('#extra .tools button').click(); }
    if (e.key === 'Enter') { e.preventDefault(); turn.card(); }
    if (e.key === 'ArrowRight') turn.next();
    if (/^[mk]$/.test(e.key)) turn.say(e.key === 'm' ? 'missed' : 'known');
  });
})();
