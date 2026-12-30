// The three modes in the header: Audio plays a story as a tape, the two visual ones play it with or without its voice.
// The mode is kept in this browser. A change in the middle of a story carries on at the same topic.
(function () {
  const KEY = 'the-next-token-mode', buttons = [...document.querySelectorAll('#modes button')], { keep, kept, listen } = EXTRAS;
  let mode = '';
  function set(m) {
    if (m === mode) return; mode = m; keep(KEY, { mode }); PLAY.sound(m !== 'silent');
    buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m));
  }
  function pick(m) {
    const at = location.hash.slice(1).split('/'), was = mode; if (m === was) return; set(m);
    if (m === 'audio' && document.body.classList.contains('playing') && !PLAY.ended) { const to = listen.address(document.querySelector('[data-story][href="#' + at[0] + '"]'), +at[1]); PLAY.leave(); EXTRAS.open(to); }
    if (was === 'audio' && document.querySelector('#extra .tape')) { const to = listen.watch(at); EXTRAS.close(); PLAY.go(to); }
  }
  buttons.forEach(b => (b.onclick = () => { b.blur(); pick(b.dataset.mode); }));
  PLAY.mode = set;
  PLAY.tape = (card, n) => (mode === 'audio' ? listen.address(card, n) : null);
  PLAY.watching = () => { if (mode === 'audio') set('voice'); };         // "Watch it" asks for the pictures
  const last = kept(KEY, {}).mode; set(buttons.some(b => b.dataset.mode === last) ? last : 'voice');
})();
