// The mode Audio: a place of the home page straight through as a tape, for walking or driving. #listen/<place>/<story>/<topic>
// One audio element plays everything, pauses included, as recordings one after the other. No timer keeps it going, so it
// carries on while the screen is locked. The tape is also what "Recall" plays.
(function () {
  const { el, esc, parse, scenes } = PLAY, { place, open, button } = EXTRAS;
  const QUIET = { short: 0.4, long: 2, answer: 6 };         // voice/silence/<name>.mp3, in seconds
  const quiet = (name, more) => Object.assign({ src: 'voice/silence/' + name + '.mp3', d: QUIET[name] }, more);
  const said = (who, text) => { const v = (window.VOICE || {})[who + '|' + text]; return { src: 'voice/' + v.id + '.mp3', d: v.d, s: v.s, who, text }; };
  // A line in its version for the ear, or null for one that is left out.
  const byEar = (who, text) => (text in BY_EAR ? BY_EAR[text] && said('Guide', BY_EAR[text]) : said(who, text));

  // The recordings of a story, in order. Pictures, dials and "Show the math" are left out.
  function story(card) {
    const list = []; let topic = '';
    const add = line => { if (line) list.push(Object.assign(line, { card, topic }), quiet('short', { card, topic })); };
    for (const s of card.dataset.story.split(' ').flatMap(id => parse(scenes[id].script).steps)) {
      if (s.t === 'topic') { topic = s.text; if (list.length) list.push(quiet('long', { card, topic })); }
      else if (s.t === 'say' && !s.math) add(byEar(s.who, s.text));
      else if (s.t === 'note') add(byEar('Guide', s.text));
      else if (s.t === 'ask' || s.t === 'guess') { add(byEar('Asker', s.q)); if (s.long) list.push(quiet('answer', { card, topic, think: true })); }
      else if (s.t === 'aloud') { add(said('Asker', s.q)); list.push(quiet('answer', { card, topic, think: true })); add(said('Guide', s.a)); }
    }
    while (list.length && !list[list.length - 1].text) list.pop();
    return [...list, quiet('long', { card, topic })];
  }

  // Plays a list from start to end. show(item, n) is called for each one, tick(seconds) while it plays.
  function tape(list, show, tick, over) {
    const audio = new Audio(); let n = -1, held = false; audio.preload = 'auto';
    const next = new Audio(); next.preload = 'auto';         // fetched ahead, so there is no gap on a slow connection
    function play(k) {
      n = k; if (n >= list.length) { stop(); return over(); }
      audio.src = list[n].src; audio.playbackRate = window.PLAY_FAST ? 16 : 1; show(list[n], n); if (list[n + 1]) next.src = list[n + 1].src;
      if (!held) audio.play().catch(e => { if (e.name === 'NotAllowedError') hold(true); });
    }
    function hold(p) { held = p; p ? audio.pause() : audio.play().catch(() => {}); if (changed) changed(p); if (navigator.mediaSession) navigator.mediaSession.playbackState = p ? 'paused' : 'playing'; }
    let changed = null, failed = 0;
    audio.onended = () => { failed = 0; play(n + 1); };
    audio.onerror = () => { if (++failed < 5) play(n + 1); else hold(true); };       // a recording that cannot be loaded is passed over
    audio.ontimeupdate = () => tick(audio.currentTime);
    // The keys of the phone's lock screen and of a headset.
    function stop() { audio.pause(); audio.onended = audio.onerror = audio.ontimeupdate = null; if (navigator.mediaSession) for (const a of ['play', 'pause', 'nexttrack', 'previoustrack']) navigator.mediaSession.setActionHandler(a, null); }
    const keys = o => { if (navigator.mediaSession) for (const a in o) navigator.mediaSession.setActionHandler(a, o[a]); };
    keys({ play: () => hold(false), pause: () => hold(true) });
    return { play, hold, stop, keys, get at() { return n; }, get held() { return held; }, onhold(f) { changed = f; } };
  }

  // The player on the page: what is being said, the word that is being said, and the buttons. now(item) gives { over, title } for it.
  function player(box, pace, list, o) {
    box.innerHTML = '<div class="tape"><p class="q where"></p><h2 class="title"></h2><div class="said" aria-live="off"></div><div class="bar"><i></i></div><p class="mute left"></p><div class="row tools"></div></div>';
    const $ = s => box.querySelector(s), total = list.reduce((t, x) => t + x.d, 0), before = []; list.reduce((t, x, i) => ((before[i] = t), t + x.d), 0);
    let words = [], shown = null;
    const t = tape(list, (x, n) => {
      const w = o.now(x); $(".where").textContent = w.over; $('.title').textContent = w.title;
      if (x.text) { $('.said').innerHTML = '<p class="' + x.who.toLowerCase() + '">' + x.text.split(/\s+/).map(a => '<span class="w">' + esc(a) + '</span>').join(' ') + '</p>'; words = [...box.querySelectorAll('.w')]; shown = x; }
      if (x.think) $('.said').appendChild(el('div', 'count', '<i></i>')); else shown = x.text ? x : null;
      if (navigator.mediaSession && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: w.title, artist: w.over, album: 'The Next Token' });
      if (o.show) o.show(x, n);
    }, at => {
      const x = list[t.at]; $('.bar i').style.width = (before[t.at] + at) / total * 100 + '%'; $('.left').textContent = minutes(total - before[t.at] - at) + ' left';
      if (x.think) { const c = $('.count i'); if (c) c.style.width = Math.max(0, 1 - at / x.d) * 100 + '%'; }
      let i = -1; if (shown && shown === x) while (i + 1 < x.s.length && x.s[i + 1] <= at) i++; words.forEach((w, k) => w.classList.toggle('on', k === i));
    }, () => { box.innerHTML = '<div class="over-all"></div>'; o.over(box.firstChild); });
    const press = button($('.tools'), 'Pause', () => t.hold(!t.held), 'primary'); t.onhold(p => { press.textContent = p ? 'Play' : 'Pause'; });
    pace.onstop(() => t.stop());
    return { tape: t, tools: $('.tools') };
  }
  const minutes = s => (s < 90 ? 'About a minute' : Math.round(s / 60) + ' minutes');
  const name = card => card.dataset.name;
  // The places of the home page, with their stories in order.
  const places = () => [{ name: 'From a conversation to learning', cards: [document.querySelector('[data-story][href="#opening"]')] }, ...[...document.querySelectorAll('#home .place')].map(p => ({ name: p.dataset.place || p.querySelector('h3').textContent, cards: [...p.querySelectorAll('[data-story]')] }))].filter(p => p.cards.length);

  place('listen', (box, [which, from, at], pace) => {
    const all = places(), p = all.find(p => slug(p.name) === which);
    PLAY.mode('audio');
    if (!p) { EXTRAS.close(); return history.replaceState(null, '', location.pathname); }        // the places are on the home page
    const list = p.cards.flatMap(story), starts = p.cards.map(c => list.findIndex(x => x.card === c)), first = Math.min(+from || 0, p.cards.length - 1);
    const topics = p.cards.map(c => PLAY.topics(c.dataset.story.split(' ')).map(t => t.title)), asked = +at ? list.findIndex(x => x.card === p.cards[first] && x.topic === topics[first][+at]) : -1;
    const go = k => { ui.tape.hold(false); ui.tape.play(starts[Math.max(0, Math.min(p.cards.length - 1, k))]); }, current = () => p.cards.indexOf(list[ui.tape.at].card);
    const ui = player(box, pace, list, {
      now: x => ({ over: p.name + ' · ' + name(x.card), title: x.topic }),
      show: x => { const k = p.cards.indexOf(x.card), n = Math.max(0, topics[k].indexOf(x.topic)); history.replaceState(null, '', '#listen/' + which + (k || n ? '/' + k : '') + (n ? '/' + n : '')); box.querySelectorAll('.stories button').forEach((b, i) => b.classList.toggle('now', i === k)); },
      over: end => { end.innerHTML = '<h2>That was all of ' + esc(p.name) + '.</h2>'; button(end, 'Play it again', () => open('listen/' + which), 'primary'); button(end, 'All stories', () => document.querySelector('#back').click()); },
    });
    button(ui.tools, 'Story before', () => go(current() - 1)); button(ui.tools, 'Next story', () => go(current() + 1));
    ui.tape.keys({ previoustrack: () => go(current() - 1), nexttrack: () => go(current() + 1) });
    const ol = box.appendChild(el('ol', 'stories')); p.cards.forEach((c, k) => button(ol.appendChild(el('li')), esc(name(c)), () => go(k)));
    ui.tape.play(asked < 0 ? starts[first] : asked);
  });
  const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  addEventListener('keydown', e => { const b = document.querySelector('#extra .tape .tools button'); if (e.key === ' ' && b && !/BUTTON|INPUT/.test(e.target.tagName)) { e.preventDefault(); b.click(); } });
  // From a topic of a story to its address on a tape, and back.
  const address = (card, n) => { const p = places().find(p => p.cards.includes(card)); return 'listen/' + slug(p.name) + '/' + p.cards.indexOf(card) + (n ? '/' + n : ''); };
  const watch = ([, which, k, n]) => places().find(p => slug(p.name) === which).cards[+k || 0].getAttribute('href').slice(1) + '/' + (+n || 0);
  EXTRAS.listen = { address, watch, story, places, player, said, quiet, slug };
})();
