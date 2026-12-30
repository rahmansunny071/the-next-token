// The player. It reads scene scripts (plain text, see scripts/*.js) and tells them as one story:
// everything plays by itself and the page scrolls down to follow it. Nothing waits for a click.
//
// Script lines:
//   # Title | card: name of the card earned
//   source: chapter file and section the scene is taken from   (tools/deeper.js finds the parts for "Dive deeper" there)
//   topic: name in the outline     (the outline can jump here, so a topic starts with its own picture)
//   Guide: a spoken line            Asker: a spoken question
//   ? recall question | *right answer | wrong     (the answer is shown after a few seconds, picked or not)
//   check: question | *right | wrong   (a case of the clinic: eight seconds to choose what to check first)
//   see: story/topic               (a button to the topic that explains a case; the address as in the address bar)
//   = guess | option | option       (picking is optional; the story goes on and shows what happens)
//   > picture | name                (a new animated picture; the lines after it become its captions)
//   > action | argument | argument  (plays an action of the picture, or a widget, before going on)
//   ~ action | argument | @word     (plays an action of the picture while the next line is spoken; with @word it
//                                    starts when that word is said, with @answer when the answer is shown,
//                                    with @answer:word when the answer says that word)
//   cost: what it costs             leaves open: what this leaves open
//   door: formula|derivation|calculator | id of the door content   (in the topic whose math it is)
//   math: a spoken line that points to the "Show the math" button, after the doors of its topic; the button lights up
//   say aloud: question || the chapter's answer   (a pause to answer, then the answer)
(function () {
  const scenes = {}, widgets = {};
  const $ = s => document.querySelector(s);
  const speed = () => (window.PLAY_FAST ? 0.03 : 1);
  function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  function parse(text) {
    const scene = { title: '', card: '', source: '', steps: [] };
    const cells = s => s.split('|').map(x => x.trim());
    for (const raw of text.split('\n')) {
      const line = raw.trim();
      if (!line) continue;
      let m;
      if (line[0] === '#') { const [t, c] = cells(line.slice(1)); scene.title = t; scene.card = (c || '').replace(/^card:\s*/, ''); }
      else if ((m = line.match(/^source:\s*(.*)$/))) scene.source = m[1];
      else if ((m = line.match(/^cost:\s*(.*)$/))) scene.steps.push({ t: 'note', kind: 'cost', label: 'What it costs', text: m[1] });
      else if ((m = line.match(/^leaves open:\s*(.*)$/))) scene.steps.push({ t: 'note', kind: 'open', label: 'What this leaves open', text: m[1] });
      else if ((m = line.match(/^topic:\s*(.*)$/))) scene.steps.push({ t: 'topic', text: m[1] });
      else if ((m = line.match(/^door:\s*(.*)$/))) { const [kind, id] = cells(m[1]); scene.steps.push({ t: 'door', kind, id }); }
      else if ((m = line.match(/^math:\s*(.*)$/))) scene.steps.push({ t: 'say', who: 'Guide', text: m[1], math: true });
      else if ((m = line.match(/^say aloud:\s*(.*)$/))) { const [q, a] = m[1].split('||').map(s => s.trim()); scene.steps.push({ t: 'aloud', q, a }); }
      else if ((m = line.match(/^(\?|check:)\s*(.*)$/))) { const p = cells(m[2]); scene.steps.push({ t: 'ask', long: m[1] !== '?', q: p[0], opts: p.slice(1).map(o => ({ text: o.replace(/^\*/, ''), right: o[0] === '*' })) }); }
      else if ((m = line.match(/^see:\s*(.*)$/))) scene.steps.push({ t: 'see', at: m[1] });
      else if (line[0] === '=') { const p = cells(line.slice(1)); scene.steps.push({ t: 'guess', q: p[0], opts: p.slice(1).map(text => ({ text })) }); }
      else if (line[0] === '~') { const p = line.slice(1).split('|').map(s => s.trim()); scene.steps.push({ t: 'act', name: p[0], args: p.slice(1).filter(a => a[0] !== '@'), at: (p.slice(1).find(a => a[0] === '@') || '').slice(1) }); }
      else if (line[0] === '>') { const p = line.slice(1).split('|').map(s => s.trim()); scene.steps.push({ t: 'widget', name: p[0], args: p.slice(1) }); }
      else if ((m = line.match(/^([A-Z][A-Za-z ]{1,20}):\s*(.*)$/))) scene.steps.push({ t: 'say', who: m[1], text: m[2] });
      else throw new Error('Script line not understood: ' + line);
    }
    return scene;
  }

  // ---- time: every wait in a story goes through here, so Pause stops everything ----
  let paused = false, run = 0;            // run changes when a story is left, which ends the old one
  const LEFT = new Error('story left');
  async function wait(ms) {
    const mine = run; let left = ms * speed(), last = performance.now();
    while (left > 0 || paused) {
      await new Promise(r => setTimeout(r, Math.min(40, Math.max(4, left))));
      if (mine !== run) throw LEFT;
      const now = performance.now();
      if (!paused) left -= now - last;
      last = now;
    }
  }
  // Story time. It stands still while the story is paused, and so does everything that moves.
  let clock = 0, lastTick = performance.now();
  requestAnimationFrame(function tick(now) { if (!paused) clock += Math.min(100, Math.max(0, now - lastTick)); lastTick = now; requestAnimationFrame(tick); });
  const frame = () => new Promise(r => requestAnimationFrame(r));
  const smooth = k => k * k * (3 - 2 * k);
  async function tween(ms, f, ease) {
    const mine = run, t0 = clock; let k = 0;
    while (k < 1) { await frame(); if (mine !== run) throw LEFT; k = Math.min(1, (clock - t0) / (ms * speed() || 1)); f((ease || smooth)(k)); }
  }
  // Calls f(story time) on every frame for as long as the node is on the page and in view.
  function loop(node, f) {
    const mine = run;
    (function go() { if (mine !== run || !node.isConnected) return; const b = node.getBoundingClientRect(); if (b.bottom > 0 && b.top < innerHeight) f(clock); requestAnimationFrame(go); })();
  }
  function setPaused(p) {
    if (paused === p) return;
    paused = p;
    $('#pause').textContent = p ? 'Play' : 'Pause';
    document.body.classList.toggle('paused', p);
    if (clip) p ? clip.pause() : clip.ended || clip.play().catch(() => {});
    if (!p) follow();
  }

  // ---- scrolling: keep the newest thing on the page in view, moving only downwards ----
  let target = 0, gliding = false, snap = false;
  function follow() {
    const last = $('#story').lastElementChild && $('#story').lastElementChild.lastElementChild;
    if (!last || paused) return;
    const bottom = last.getBoundingClientRect().bottom + scrollY;
    target = Math.max(target, bottom - (/\b(pic|end)\b/.test(last.className) ? innerHeight - 84 : innerHeight * 0.72));
    if (snap) { snap = false; scrollTo(0, target); }      // after a jump, go straight there, up or down
    if (gliding) return;
    gliding = true;
    const glide = () => {
      if (paused) { gliding = false; return; }
      const gap = target - scrollY;
      if (gap < 1) { gliding = false; return; }
      const before = scrollY;
      scrollTo(0, scrollY + (window.PLAY_FAST ? gap : Math.max(1, gap * 0.07)));
      if (scrollY === before) { gliding = false; return; }
      requestAnimationFrame(glide);
    };
    requestAnimationFrame(glide);
  }

  // ---- speech: every line is a recording (voice/, made by tools/voice.py) with the start time of each word ----
  let voiceOn = true, clip = null;
  const readingTime = text => 700 + text.split(/\s+/).length * 330;
  const hush = () => { if (clip) clip.pause(); clip = null; };
  async function speak(who, text, node) {
    const words = node.querySelectorAll('.w'), rec = (window.VOICE || {})[who + '|' + text];
    const light = i => words.forEach((w, k) => w.classList.toggle('on', k === i));
    if (!rec) console.error('No recording for: ' + text);
    let mine = null, failed = false;
    if (rec && voiceOn && !window.PLAY_FAST) {
      hush(); mine = clip = new Audio('voice/' + rec.id + '.mp3');
      mine.onerror = () => { failed = true; };
      // A browser may refuse sound on a page you have not clicked yet; the line then passes at reading pace.
      mine.play().catch(() => { if (!paused) failed = true; });
    }
    // The end of the recording sets the pace; without sound, reading time does.
    const floor = readingTime(text); let t = 0;
    while (true) {
      await wait(50); t += 50;
      if (mine && !failed && clip === mine) {
        if (mine.ended) break;
        let i = -1; while (i + 1 < rec.s.length && rec.s[i + 1] <= mine.currentTime) i++;
        light(i);
      } else { light(-1); if (t >= floor) break; }
    }
    light(-1);
    await wait(400);
  }
  const spans = s => s.split(/(\s+)/).map(t => t.trim() ? '<span class="w">' + esc(t) + '</span>' : t).join('');

  // ---- telling a story: one or more scenes, one after the other, on one page ----
  // from: the number of the topic to start at. What was told before it stays on the page above.
  async function tell(ids, from) {
    const mine = ++run, story = $('#story'); if ($('#gate')) $('#gate').remove();
    hush();
    paused = false; target = 0; document.body.classList.remove('paused'); $('#pause').textContent = 'Pause';
    const list = topics(ids), start = from ? list[from] : null, first = start ? ids.indexOf(start.id) : 0;
    if (!start || told !== ids.join(' ')) story.innerHTML = '';
    else { story.querySelectorAll('section>*').forEach(n => { if (n.classList.contains('end') || +n.dataset.topic >= from) n.remove(); }); story.querySelectorAll('section').forEach(n => n.children.length || n.remove()); }
    document.body.classList.add('playing'); if (told !== ids.join(' ')) { told = ids.join(' '); outline(ids, list); } PLAY.ended = false; mark(from || 0); snap = true;
    $('#doorBtn').hidden = $('#deeperBtn').hidden = true; $('#door').classList.remove('show'); PLAY.deeper.close();
    $('#pause').hidden = false;
    if (!start) scrollTo(0, 0);
    try {
      if (!start) await wait(400);
      for (let i = first; i < ids.length; i++) await tellScene(scenes[ids[i]], start && i === first ? start.step : 0, list);
      $('#pause').hidden = true;
      const end = el('div', 'end', '<button class="primary">Play it again</button> <button>All stories</button>');
      end.children[0].onclick = () => begin($('[data-story="' + ids.join(' ') + '"]')); end.children[1].onclick = leave;
      story.appendChild(el('section')).appendChild(end); follow();
      PLAY.ended = true;
    } catch (e) { if (e !== LEFT) throw e; }
  }
  function leave() { run++; hush(); document.body.classList.remove('playing', 'paused', 'outlined'); $('#door').classList.remove('show'); PLAY.deeper.close(); history.replaceState(null, '', location.pathname); scrollTo(0, 0); mark(-1); }

  // ---- the outline: the topics of the open story; a click tells it from there ----
  let here = 0, told = '';
  function topics(ids) { return ids.flatMap(id => parse(scenes[id].script).steps.map((s, step) => ({ id, step, t: s.t, title: s.text })).filter(s => s.t === 'topic')); }
  function mark(n) {
    here = n;
    const card = document.querySelector('[data-story="' + told + '"]');
    if (n >= 0 && card) history.replaceState(null, '', card.getAttribute('href') + (n ? '/' + n : ''));
    document.querySelectorAll('#outline [data-n]').forEach(b => { const on = +b.dataset.n === n; b.classList.toggle('now', on); on ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); });
  }
  function outline(ids, list) {
    const box = $('#outline'), card = document.querySelector('[data-story="' + told + '"]'); box.innerHTML = '';
    box.appendChild(el('h3', '', esc(card.dataset.name)));
    const ul = box.appendChild(el('ol'));
    list.forEach((t, k) => {
      const b = ul.appendChild(el('li')).appendChild(el('button', '', esc(t.title))); b.dataset.n = k;
      b.onclick = () => { b.blur(); document.body.classList.remove('outlined'); tell(ids, k); };
    });
  }

  async function tellScene(def, begin, list) {
    const scene = parse(def.script), flow = $('#story').appendChild(el('section'));
    const state = { flow, def, shared: {}, doors: [], pic: null };
    let acts = [];
    const add = node => { node.dataset.topic = here; flow.appendChild(node); follow(); return node; };
    state.add = add;
    $('#src').textContent = 'From the lab: ' + scene.source;
    if (!scene.steps.slice(0, begin).some(s => s.t !== 'topic')) { add(el('h2', 'scene', esc(scene.title))); await wait(900); }
    let topic = '';
    const door = s => { state.doors.push(Object.assign({ topic }, s)); openable(state); };
    scene.steps.slice(0, begin).forEach(s => { if (s.t === 'topic') topic = s.text; if (s.t === 'door') door(s); });
    // In a picture the words are its caption; outside one they are a paragraph.
    const words = (cls, html) => { if (!state.pic) return add(el('div', cls, html)); state.pic.caption.className = 'caption ' + cls; state.pic.caption.innerHTML = html; follow(); return state.pic.caption; };
    const doing = a => { if (!state.pic || !state.pic.acts[a.name]) throw new Error('No action named ' + a.name); return state.pic.acts[a.name](...a.args); };
    const along = async (who, text, list) => Promise.all(list.map(async a => { if (a.at) await wait(wordAt(who, text, a.at)); await doing(a); }));
    const say = (who, text, node, list) => Promise.all([speak(who, text, node), along(who, text, list || [])]);
    // The line that points to the math lights the button up. A picture that wrote its own caption gets it back.
    const pointer = async (s, now) => {
      const cap = state.pic && state.pic.caption, was = cap && !cap.querySelector('.w') && cap.innerHTML ? [cap.className, cap.innerHTML] : null, node = words('line', '<p>' + spans(s.text) + '</p>');
      $('#doorBtn').classList.add('call');
      try { await say('Guide', s.text, node, now); } finally { $('#doorBtn').classList.remove('call'); }
      if (was && cap.querySelector('.w')) [cap.className, cap.innerHTML] = was;
    };
    for (const [n, s] of scene.steps.entries()) {
      if (n < begin) continue;
      if (s.t === 'topic') { topic = s.text; PLAY.deeper.at(def.id, scene.steps.slice(0, n).filter(p => p.t === 'topic').length); mark(list.findIndex(t => t.id === def.id && t.step === n)); continue; }
      if (s.t === 'act') { acts.push(s); continue; }
      const late = a => /^answer/.test(a.at), now = acts.filter(a => !late(a)), later = acts.filter(late).map(a => Object.assign({}, a, { at: a.at.replace(/^answer:?/, '') })); acts = [];
      if (s.math) await pointer(s, now);
      else if (s.t === 'say') await say(s.who, s.text, words('line ' + s.who.toLowerCase(), '<p>' + spans(s.text) + '</p>'), now);
      else if (s.t === 'note') await say('Guide', s.text, words('line', '<p>' + spans(s.text) + '</p>'), now);
      else if (s.t === 'ask' || s.t === 'guess') {
        const box = words('line asker ask', '<p>' + spans(s.q) + '</p><div class="opts"></div>'); let picked = false;
        const buttons = s.opts.map(o => { const b = el('button', '', esc(o.text)); b.onclick = () => { if (picked) return; picked = true; b.classList.add('picked'); }; box.querySelector('.opts').appendChild(b); return b; });
        follow(); await say('Asker', s.q, box, now);
        const count = s.long && box.appendChild(el('div', 'count', '<i></i>'));
        for (let k = 0, all = s.long ? 80 : 30; k < all && !picked; k++) { if (count) count.firstChild.style.width = 100 - k / all * 100 + '%'; await wait(100); }
        if (count) count.remove();
        if (s.t === 'ask') buttons.forEach((b, i) => b.classList.add(s.opts[i].right ? 'right' : 'dim'));
        await Promise.all([wait(900), along('', '', later)]);
      } else if (s.t === 'widget') {
        if (s.name === 'picture') state.pic = PLAY.film.open(state, s.args[0]);
        else if (state.pic && state.pic.acts[s.name]) await state.pic.acts[s.name](...s.args);
        else if (widgets[s.name]) { state.pic = null; await widgets[s.name](state, ...s.args); }
        else throw new Error('No widget named ' + s.name);
      } else if (s.t === 'see') {
        const [h, k] = s.at.split('/'), card = document.querySelector('[data-story][href="#' + h + '"]'), to = topics(card.dataset.story.split(' '))[+k || 0];
        const b = el('button', 'see', 'Watch: ' + esc(card.dataset.name + ', ' + to.title)); b.onclick = () => go(s.at);
        (state.pic ? state.pic.caption : flow).appendChild(b); follow(); await wait(2600);
      } else if (s.t === 'door') door(s);
      else if (s.t === 'aloud') {
        await say('Asker', s.q, words('line asker', '<p>' + spans(s.q) + '</p>'), now);
        const count = state.pic ? state.pic.caption.appendChild(el('div', 'count', '<i></i>')) : add(el('div', 'count', '<i></i>'));
        for (let k = 0; k <= 50; k++) { count.firstChild.style.width = 100 - k * 2 + '%'; await wait(100); }
        count.remove();
        await say('Guide', s.a, words('line', '<p>' + spans(s.a) + '</p>'), later);
      }
    }
  }
  // When a word of a line is spoken, in milliseconds. Without sound, an estimate from reading time.
  function wordAt(who, text, word) {
    const clean = w => w.toLowerCase().replace(/[^a-z0-9.%-]/g, '').replace(/\.$/, ''), ws = text.split(/\s+/);
    const i = ws.findIndex(w => clean(w) === clean(word)), rec = (window.VOICE || {})[who + '|' + text];
    if (i < 0) throw new Error('The word "' + word + '" is not in: ' + text);
    return rec && voiceOn ? rec.s[i] * 1000 : 330 * i;
  }

  function openable(state) {
    const btn = $('#doorBtn'), door = $('#door'); btn.hidden = false;
    btn.onclick = () => {
      if (door.classList.contains('show')) { door.classList.remove('show'); return setPaused(false); }
      PLAY.deeper.close(); setPaused(true);  // the story waits while you read the math
      door.innerHTML = '<button id="doorClose">Close</button>';
      const names = { formula: 'The formula', derivation: 'The derivation', calculator: 'The calculator' };
      // The section told last comes first, and the ones before it follow.
      [...new Set(state.doors.map(d => d.topic))].reverse().forEach((topic, k) => {
        if (k === 1) door.appendChild(el('p', 'mute before', 'Earlier in this story'));
        door.appendChild(el('h2', '', esc(topic)));
        Object.keys(names).forEach(kind => state.doors.filter(d => d.topic === topic && d.kind === kind).forEach(d => {
          door.appendChild(el('h3', '', names[kind]));
          const body = door.appendChild(el('div')), c = state.def.doors[d.id];
          if (typeof c === 'function') c(body, state); else body.innerHTML = c;
        }));
      });
      door.scrollTop = 0;
      $('#doorClose').onclick = btn.onclick;
      door.classList.add('show');
    };
  }

  // Starts a story from its first topic, in the chosen mode. In Audio, PLAY.tape (modes.js) gives the address of its tape.
  function begin(card) {
    const tape = PLAY.tape(card, 0); if (tape) { leave(); return EXTRAS.open(tape); }
    history.replaceState(null, '', card.getAttribute('href')); tell(card.dataset.story.split(' '));
  }
  // Opens a story from elsewhere on the page, at a topic: "batching/3".
  function go(at) { PLAY.watching(); const [name, n] = at.split('/'), card = $('[data-story][href="#' + name + '"]'); history.replaceState(null, '', '#' + name); return tell(card.dataset.story.split(' '), +n || 0); }

  function ready() {
    $('#topics').onclick = () => document.body.classList.toggle('outlined');
    $('#pause').onclick = () => setPaused(!paused);
    $('#back').onclick = leave;
    $('#chaptersBtn').onclick = () => document.body.classList.toggle('outlined');
    // Scrolling back up means you want to look at something: the story waits for you.
    // Only your own hand counts: the wheel, a finger, the keys or the scrollbar, not a shift in the page.
    const hold = () => { if (document.body.classList.contains('playing') && !PLAY.ended) setPaused(true); };
    let finger = 0;
    addEventListener('wheel', e => { if (e.deltaY < 0 && !e.target.closest('#door,#deeper')) hold(); }, { passive: true });
    addEventListener('touchstart', e => (finger = e.touches[0].clientY), { passive: true });
    addEventListener('touchmove', e => { if (e.touches[0].clientY > finger + 8 && !e.target.closest('#door,#deeper,input')) hold(); }, { passive: true });
    addEventListener('keydown', e => { if (/^(ArrowUp|PageUp|Home)$/.test(e.key) && !/INPUT|SELECT/.test(e.target.tagName)) hold(); });
    addEventListener('mousedown', e => { if (e.clientX >= document.documentElement.clientWidth) hold(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden && document.body.classList.contains('playing')) setPaused(true); });
    addEventListener('keydown', e => { if (e.key === ' ' && !/INPUT|BUTTON|SELECT/.test(e.target.tagName) && document.body.classList.contains('playing')) { e.preventDefault(); setPaused(!paused); } });
    document.querySelectorAll('[data-story]').forEach(a => (a.onclick = e => { e.preventDefault(); begin(a); }));
    // The address remembers the story and the topic, so a reload comes back to the same place.
    const at = location.hash.match(/^#([a-z-]+)(?:\/(\d+))?$/), card = at && $('[data-story][href="#' + at[1] + '"]');
    if (!card) return;
    const ids = card.dataset.story.split(' '), list = topics(ids), n = Math.min(+at[2] || 0, list.length - 1), start = () => tell(ids, n);
    const tape = PLAY.tape(card, n); if (tape) return history.replaceState(null, '', '#' + tape);      // EXTRAS.ready opens it
    if (window.PLAY_FAST) return start();
    // Browsers keep a page silent until you click or press a key on it. Ask with a soundless clip: if it is
    // refused, show one big Play button, so that the story starts with its voice and not without it.
    const first = Object.values(window.VOICE || {})[0], test = new Audio(first ? 'voice/' + first.id + '.mp3' : ''); test.volume = 0;
    test.play().then(() => { test.pause(); start(); }, () => {
      const g = document.body.appendChild(el('div', '', '<button class="primary">Play</button><p>' + esc(list[n].title) + '</p>')); g.id = 'gate';
      g.firstChild.onclick = start; g.firstChild.focus();
    });
  }

  window.PLAY = { add(id, script, extra) { scenes[id] = Object.assign({ id, script, doors: {} }, extra); }, widget(n, f) { widgets[n] = f; }, ready, tell, go, leave, sound(on) { voiceOn = on; if (!on) hush(); }, topics, wait, follow, el, esc, parse, scenes, tween, loop, setPaused, clip: () => clip, ended: false };
})();
