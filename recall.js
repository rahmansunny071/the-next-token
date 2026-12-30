// Recall: the "say aloud" questions of the stories that have been finished, each with a pause and then the chapter's answer.
(function () {
  const { parse, scenes } = PLAY, { place, open, button, listen } = EXTRAS;
  const questions = () => { const done = PLAY.finished(); return listen.places().flatMap(p => p.cards).filter(c => done.includes(c.getAttribute('href').slice(1))).flatMap(card => { let topic = ''; return card.dataset.story.split(' ').flatMap(id => parse(scenes[id].script).steps).flatMap(s => { if (s.t === 'topic') topic = s.text; return s.t === 'aloud' ? [{ card, topic, q: s.q, a: s.a }] : []; }); }); };
  const mixed = l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [l[i], l[k]] = [l[k], l[i]]; } return l; };

  place('recall', (box, args, pace) => {
    const all = mixed(questions());
    if (!all.length) {
      box.innerHTML = '<h2>Recall</h2><p>Recall asks the questions of the stories that you have watched to their end. There is none yet.</p>';
      return button(box, 'All stories', () => document.querySelector('#back').click(), 'primary');
    }
    const list = all.flatMap((x, n) => { const own = { n, card: x.card, topic: x.topic }; return [Object.assign(listen.said('Asker', x.q), own), listen.quiet('answer', Object.assign({ think: true }, own)), Object.assign(listen.said('Guide', x.a), own), listen.quiet('long', own)]; });
    const go = n => { ui.tape.hold(false); ui.tape.play(Math.max(0, Math.min(all.length - 1, n)) * 4); }, current = () => list[ui.tape.at].n;
    const ui = listen.player(box, pace, list, {
      now: x => ({ over: 'Question ' + (x.n + 1) + ' of ' + all.length + ' · ' + x.card.dataset.name, title: 'Say it aloud' }),
      over: end => { end.innerHTML = '<h2>Those were all the questions of the stories you have finished.</h2>'; button(end, 'Ask them again', () => open('recall'), 'primary'); },
    });
    button(ui.tools, 'Question before', () => go(current() - 1)); button(ui.tools, 'Next question', () => go(current() + 1));
    button(ui.tools, 'Watch the story', () => { const at = list[ui.tape.at].card.getAttribute('href').slice(1); EXTRAS.close(); PLAY.go(at); }, 'told');
    ui.tape.keys({ previoustrack: () => go(current() - 1), nexttrack: () => go(current() + 1) });
    ui.tape.play(0);
  });
})();
