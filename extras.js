// The places beside the stories, such as the flash cards. Each one is a page of its own in #extra, with its own address.
//   EXTRAS.place(name, (box, args, pace) => { ... })     args: the rest of the address, so #cards/serving-quality gives ['serving-quality']
// pace is the time of the open place: pace.wait(ms, share => ...), pace.pause(true), pace.onstop(f). It ends when the place is left.
(function () {
  const box = document.querySelector('#extra'), places = {}, { el } = PLAY;
  let pace = null;
  function clock() {
    let alive = true, held = false, last = null;
    return {
      get held() { return held; },
      pause(p) { held = p; },
      stop() { alive = false; if (last) last(); },
      onstop(f) { last = f; },
      // Never ends once the place is left, or when skip() says so before the time is over.
      wait: (ms, tick, skip) => new Promise(done => {
        let left = ms * (window.PLAY_FAST ? 0.03 : 1), then = performance.now(); const all = left || 1;
        (function go() { if (!alive) return; const now = performance.now(); if (!held) left -= now - then; then = now; if (tick) tick(Math.max(0, left / all)); if (left <= 0 || (skip && skip())) return done(); setTimeout(go, 40); })();
      }),
    };
  }
  function open(at) {
    const [name, ...args] = at.split('/'); if (!places[name]) return false;
    if (pace) pace.stop(); pace = clock();
    document.body.classList.add('extra'); history.replaceState(null, '', '#' + at); box.innerHTML = ''; box.className = name; scrollTo(0, 0);
    places[name](box, args, pace); return true;
  }
  function close() { if (pace) pace.stop(); pace = null; box.innerHTML = ''; document.body.classList.remove('extra'); }
  const button = (par, text, f, cls) => { const b = par.appendChild(el('button', cls || '', text)); b.onclick = f; return b; };
  // A link to the topic that tells a concept, or null when no story does.
  function told(par, at) {
    if (!at) return null;
    const [story, n] = at.split('/'), card = document.querySelector('[data-story][href="#' + story + '"]'), topic = PLAY.topics(card.dataset.story.split(' '))[+n].title;
    return button(par, 'Watch it: ' + PLAY.esc(topic), () => { close(); PLAY.go(at); }, 'told');
  }
  // The chapter's sentences with their symbols, closed until "Show the math" is pressed. Nothing is added where there are none.
  function math(row, panel, list, opened) {
    if (!list.length) return; panel.hidden = true; panel.innerHTML = list.map(s => '<p>' + s + '</p>').join('');
    const b = button(row, 'Show the math', () => { panel.hidden = !panel.hidden; b.textContent = panel.hidden ? 'Show the math' : 'Hide the math'; b.setAttribute('aria-expanded', !panel.hidden); if (opened) opened(!panel.hidden); }, 'mathBtn'); b.setAttribute('aria-expanded', 'false');
  }
  // Kept in this browser only. A browser that keeps nothing still works.
  const keep = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* nothing is kept */ } };
  const kept = (key, none) => { try { const v = JSON.parse(localStorage.getItem(key)); return v && typeof v === 'object' ? v : none; } catch (e) { return none; } };
  function ready() {
    document.querySelectorAll('[data-extra]').forEach(a => (a.onclick = e => { e.preventDefault(); open(a.getAttribute('href').slice(1)); }));
    document.querySelector('#back').addEventListener('click', close);
    open(location.hash.slice(1));
  }
  PLAY.themeColours = ['#1f6f5c', '#2d5fa8', '#7a4fa3', '#b4541a', '#0f7c8c', '#8a5a12', '#a23b6b', '#a23b3b', '#4a5a9a', '#4c7a1f'];      // one for each theme of chapter 12, in its order
  window.EXTRAS = { place(name, f) { places[name] = f; }, open, close, button, told, math, keep, kept, ready };
})();
