// "Dive deeper": the part of the lab's chapter that a topic is told from, in a panel beside the story.
// The pages are deeper/<chapter>.js, made by tools/deeper.js; a chapter is loaded when it is first opened.
(function () {
  const { el } = PLAY, $ = s => document.querySelector(s), books = {}, loading = {}, KIND = { math: 'Math', example: 'Example', other: 'Other model' };
  let here = '', trail = [], held = false;
  const load = file => loading[file] = loading[file] || new Promise((ok, no) => { const s = document.head.appendChild(el('script')); s.src = 'deeper/' + file + '.js'; s.onload = ok; s.onerror = () => { delete loading[file]; no(new Error('Cannot load ' + s.src)); }; });
  const parts = file => books[file].sections.flatMap(s => s.parts.map(p => Object.assign({ section: s }, p)));

  async function show(at, back) {
    const box = $('#deeper'), [file, id] = at.split('#'); await load(file);
    const book = books[file], all = parts(file), n = id ? all.findIndex(p => p.id === id || p.sub.includes(id)) : 0, p = all[n];
    if (!p) throw new Error('No such place: ' + at);
    if (!back && here) trail.push(here); here = at;
    box.innerHTML = '<div class="top"><button class="back"' + (trail.length ? '' : ' hidden') + '>Back</button><span>' + book.name + ': ' + book.title + '</span><button class="close">Close</button></div>'
      + '<article>' + (p.section.title === p.title ? '' : '<p class="where">' + p.section.title + '</p>') + '<h2>' + p.title + '</h2>' + p.html + '</article><nav class="near"></nav>'
      + '<details class="all"><summary>Everything in this chapter</summary></details>';
    const near = box.querySelector('nav'), link = (q, label) => { const b = el('button', '', (label ? '<small>' + label + '</small>' : '') + q.title + (!label && KIND[q.kind] ? ' <i>' + KIND[q.kind] + '</i>' : '')); b.onclick = () => show(file + '#' + q.id); if (q === p) b.setAttribute('aria-current', 'true'); return b; };
    // The way on passes over the parts about other models. They stay on the list below.
    const prev = all.slice(0, n).reverse().find(q => q.kind !== 'other'), next = all.slice(n + 1).find(q => q.kind !== 'other');
    if (prev) near.appendChild(link(prev, 'Before this')); if (next) near.appendChild(link(next, 'Read on')).classList.add('next');
    for (const s of book.sections) { const d = box.querySelector('.all').appendChild(el('div', '', '<h3>' + s.title + '</h3>')); all.filter(q => q.section === s && (q.title !== s.title || s.parts.length === 1 || q.html)).forEach(q => d.appendChild(link(q))); }
    box.querySelector('.close').onclick = shut; box.querySelector('.back').onclick = () => show(trail.pop(), true);
    box.querySelectorAll('[data-deeper]').forEach(a => (a.onclick = e => { e.preventDefault(); show(a.dataset.deeper); }));
    box.querySelectorAll('figure img').forEach(i => (i.onclick = () => i.parentNode.classList.toggle('big')));
    box.querySelectorAll('.wide .more').forEach(b => (b.onclick = () => b.setAttribute('aria-pressed', b.parentNode.classList.toggle('with'))));
    box.classList.add('show'); box.scrollTop = 0; box.focus({ preventScroll: true });
    const spot = id && id !== p.id && document.getElementById('d-' + id);
    if (spot) { for (let d = spot; d && d !== box; d = d.parentNode) if (d.tagName === 'DETAILS') d.open = true; box.scrollTop = spot.getBoundingClientRect().top - box.getBoundingClientRect().top - 60; }
  }
  // Closing it by hand lets the story go on. A story that is left closes it without that.
  function close() { $('#deeper').classList.remove('show'); here = ''; trail = []; held = false; }
  function shut() { const go = held; close(); if (go) PLAY.setPaused(false); $('#deeperBtn').focus(); }
  function at(story, topic) {
    const b = $('#deeperBtn'), to = (PLAY.deeper.map[story] || [])[topic]; b.hidden = !to;
    b.onclick = () => {
      if (here) return shut();
      $('#door').classList.remove('show'); PLAY.setPaused(true); held = true;             // the story waits while you read
      here = ''; trail = []; return show(to);
    };
  }
  $('#deeper').addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') shut(); });
  PLAY.deeper = { map: {}, add(file, book) { books[file] = book; }, parts: file => parts(file).map(p => p.id), at, show, close, shut };
})();
