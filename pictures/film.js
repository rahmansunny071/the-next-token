// The drawing kit for the animated pictures. A picture is a 960 by 540 SVG with named actions.
//   PLAY.film.picture(name, (p, kit) => ({ action(args) {...} }))
(function () {
  const { el, tween, loop, wait } = PLAY, pictures = {};
  const C = { ink: '#1d2330', mute: '#7b7667', green: '#1f6f5c', blue: '#2d5fa8', orange: '#d9682b', purple: '#7a4fa3', paper: '#fffdf8', dark: '#28324a', gold: '#f2b632', pale: '#e9dfc6' };
  const S = (tag, at, par, txt) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in at || {}) e.setAttribute(k, at[k]); if (txt != null) e.textContent = txt; if (par) par.appendChild(e); return e; };
  function put(g, x, y, s) { const p = g.pos || (g.pos = { x: 0, y: 0, s: 1 }); if (x != null) p.x = x; if (y != null) p.y = y; if (s != null) p.s = s; g.setAttribute('transform', 'translate(' + p.x + ' ' + p.y + ') scale(' + p.s + ')'); return g; }
  const G = (par, x, y, s) => put(S('g', {}, par), x || 0, y || 0, s == null ? 1 : s);
  const T = (par, x, y, txt, size, fill, at) => S('text', Object.assign({ x, y, 'font-size': size || 20, fill: fill || C.ink, 'text-anchor': 'middle' }, at), par, txt);
  // Moves a group to a place, in an arc if asked, changing its size on the way.
  const fly = (g, x, y, ms, o) => { const a = Object.assign({}, g.pos), arc = (o && o.arc) || 0, s = o && o.s != null ? o.s : a.s; return tween(ms || 700, k => put(g, a.x + (x - a.x) * k, a.y + (y - a.y) * k - arc * 4 * k * (1 - k), a.s + (s - a.s) * k)); };
  const fade = (e, to, ms) => { const a = e.op == null ? 1 : e.op; return tween(ms || 400, k => { e.op = a + (to - a) * k; e.setAttribute('opacity', e.op); }); };
  const hide = e => { e.op = 0; e.setAttribute('opacity', 0); return e; };
  const pop = (g, ms) => { const s = g.pos.s || 1; if (g.op === 0) { g.op = 1; g.setAttribute('opacity', 1); } return tween(ms || 380, k => put(g, null, null, s * (k + 0.35 * Math.sin(k * Math.PI)))); };
  // A piece of text in a rounded box, centred on its place.
  function chip(par, x, y, txt, o) {
    o = Object.assign({ fill: C.paper, ink: C.ink, size: 22, stroke: 'none' }, o);
    const g = G(par, x, y), r = S('rect', { rx: 9, fill: o.fill, stroke: o.stroke, 'stroke-width': 2 }, g), t = T(g, 0, o.size * 0.35, txt, o.size, o.ink, { 'font-weight': 600 });
    const w = (o.w || t.getComputedTextLength() + o.size * 1.1), h = o.size * 1.75;
    for (const [k, v] of Object.entries({ x: -w / 2, y: -h / 2, width: w, height: h })) r.setAttribute(k, v);
    g.w = w; g.h = h; g.rect = r; return g;
  }
  // The model: a machine whose lights flicker while it works.
  function machine(par, x, y, s) {
    const g = G(par, x, y, s), lights = []; let busy = 0;
    S('rect', { x: -112, y: -88, width: 224, height: 176, rx: 26, fill: C.dark }, g);
    S('rect', { x: -128, y: -34, width: 24, height: 68, rx: 8, fill: '#46536f' }, g); S('rect', { x: 104, y: -34, width: 24, height: 68, rx: 8, fill: '#46536f' }, g);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) lights.push(S('circle', { cx: -78 + c * 26, cy: -54 + r * 26, r: 7, fill: '#46536f' }, g));
    T(g, 0, 70, 'the model', 20, '#fff', { 'font-weight': 600 });
    loop(g, t => lights.forEach((l, i) => { const on = busy && Math.sin(t / 130 + i * 2.4) + Math.sin(t / 210 + i * 1.7) > 0.4; l.setAttribute('fill', on ? (i % 3 ? C.gold : '#7fd3bd') : '#46536f'); }));
    g.work = on => { busy = on ? 1 : 0; }; return g;
  }
  function open(state, name) {
    if (!pictures[name]) throw new Error('No picture named ' + name);
    const pic = el('div', 'pic', '<div class="frame"></div><div class="caption"></div>'), frame = pic.firstChild;
    state.add(pic);
    const svg = S('svg', { viewBox: '0 0 960 540', role: 'img', 'aria-label': name }, frame);
    const p = { frame, svg, caption: pic.lastChild, state };
    p.acts = pictures[name](p, svg) || {}; return p;
  }
  PLAY.film = { open, picture: (n, f) => { if (pictures[n]) throw new Error('Two pictures are named ' + n); pictures[n] = f; }, C, S, G, T, put, fly, fade, hide, pop, chip, machine, tween, loop, wait };
})();
