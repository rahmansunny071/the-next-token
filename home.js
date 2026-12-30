// The home page: draws the four stages of the strip, and marks the stories that have played to their end.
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
  // The player adds an .end section when a story has been told to its end; the address still names the story.
  new MutationObserver(() => { if (!story.querySelector('.end')) return; const name = location.hash.slice(1).split('/')[0], done = read(); if (name && !done.includes(name)) { write([...done, name]); show(); } if (name && PLAY.onfinished) PLAY.onfinished(name); }).observe(story, { childList: true, subtree: true });
  PLAY.finished = read;
  show();
})();
