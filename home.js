// The home page: the nav with the chapters, the map of the stages, the shelves, and the marks of the stories that have played to their end.
// The mark is kept in the browser, under one key, as a list of story names.
(function () {
  const KEY = 'llm-playground-finished', story = document.querySelector('#story');
  const read = () => { try { const l = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(l) ? l : []; } catch (e) { return []; } };
  const write = l => { try { localStorage.setItem(KEY, JSON.stringify(l)); } catch (e) { /* a browser that keeps nothing still plays */ } };
  function show() {
    const done = read();
    document.querySelectorAll('[data-story]').forEach(card => { const on = done.includes(card.getAttribute('href').slice(1)), tag = card.querySelector('.finished'); if (on && !tag) card.appendChild(PLAY.el('span', 'finished', '\u2713 finished')); if (!on && tag) tag.remove(); });
  }
  document.querySelectorAll('[data-stage]').forEach(svg => PLAY.film.stage(svg, +svg.dataset.stage));

  // A shelf moves sideways. Its arrows are there only when it holds more than fits.
  const shelves = [...document.querySelectorAll('.shelf')].map(s => {
    const row = PLAY.el('div', 'arrows', '<button aria-label="Earlier stories">\u2190</button><button aria-label="Later stories">\u2192</button>'); s.before(row);
    [...row.children].forEach((b, i) => (b.onclick = () => s.scrollBy({ left: (i ? 1 : -1) * Math.max(240, s.clientWidth - 200), behavior: 'smooth' })));
    s.addEventListener('scroll', () => arrows(), { passive: true }); return { s, row };
  });
  function arrows() { shelves.forEach(({ s, row }) => { row.hidden = s.scrollWidth <= s.clientWidth + 1; row.children[0].disabled = s.scrollLeft < 2; row.children[1].disabled = s.scrollLeft > s.scrollWidth - s.clientWidth - 2; }); }

  // The map of the stages: a click shows the stories of one stage.
  const stages = [...document.querySelectorAll('.stage')], dots = [...document.querySelectorAll('.map button')];
  const stage = n => { stages.forEach((s, i) => (s.hidden = i !== n)); dots.forEach((b, i) => b.setAttribute('aria-pressed', i === n)); arrows(); here(); };

  // The nav: the names of the chapters. The four stages share one place on the page, so a click on one opens it too.
  const list = document.querySelector('#chapters').appendChild(PLAY.el('ol')), chapters = [...document.querySelectorAll('[data-chapter]')], at = c => c.closest('.stages') || c;
  let asked = null, when = 0;       // a click names the chapter, also when the page is too short to bring it to the top
  const links = chapters.map(c => {
    const b = list.appendChild(PLAY.el('li')).appendChild(PLAY.el('button', '', PLAY.esc(c.dataset.chapter)));
    b.onclick = () => { b.blur(); document.body.classList.remove('outlined'); if (stages.includes(c)) stage(stages.indexOf(c)); asked = c; when = performance.now(); at(c).scrollIntoView(); here(); };
    return b;
  });
  // The chapter that is being looked at is marked. At the foot of the page that is the last one.
  function here() {
    const end = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2, seen = chapters.filter(c => !c.hidden && at(c).getBoundingClientRect().top < 160), now = asked && performance.now() - when < 400 ? asked : end ? chapters[chapters.length - 1] : (scrollY > 10 && seen[seen.length - 1]) || chapters[0];
    links.forEach((b, i) => { const on = chapters[i] === now; b.classList.toggle('now', on); on ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); });
  }
  dots.forEach((b, i) => (b.onclick = () => stage(i)));
  addEventListener('scroll', here, { passive: true }); addEventListener('resize', () => { arrows(); here(); });
  stage(0);
  // The player adds an .end section when a story has been told to its end; the address still names the story.
  new MutationObserver(() => { if (!story.querySelector('.end')) return; const name = location.hash.slice(1).split('/')[0], done = read(); if (name && !done.includes(name)) { write([...done, name]); show(); } if (name && PLAY.onfinished) PLAY.onfinished(name); }).observe(story, { childList: true, subtree: true });
  PLAY.finished = read;
  show();
})();
