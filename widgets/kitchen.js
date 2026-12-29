// The cook and the porter (chapter 7, section 2).
// The cook is the arithmetic: time t_C = F / P_F.  The porter fetches the weights: time t_M = M / M_b.
// The two overlap, so one step takes about the longer of the two.
(function () {
  const { el, wait } = PLAY;
  const MODELS = {   // weights that are multiplied; weights stored; cache bytes that one token adds; longest context on the dial
    'GPT-2 small': { mult: 123.7e6, stored: 124.4e6, kv: 36864, max: 1024 },
    'Qwen3-4B': { mult: 4.02e9, stored: 4.02e9, kv: 147456, max: 8192 },
  };
  const CHIPS = [
    ['Nvidia A100 80GB', 312, 2.0], ['The reference accelerator', 400, 3.0],
    ['Nvidia H100 80GB', 990, 3.35], ['Nvidia H200', 990, 4.8],
  ];
  // P in TFLOP/s, B in TB/s, R tokens in the pass. Weights in 16 bits: 2 bytes each. 2 FLOPs per weight per token.
  function times(model, P, B, R) {
    const m = MODELS[model];
    const F = 2 * m.mult * R, M = 2 * m.stored;
    return { F, M, tC: F / (P * 1e12), tM: M / (B * 1e12) };
  }
  const ms = s => { const v = s * 1000; return (v >= 100 ? v.toFixed(0) : v >= 1 ? v.toFixed(1) : v >= 0.01 ? v.toFixed(3) : v.toFixed(4)) + ' ms'; };
  PLAY.kitchen = { times, CHIPS, MODELS, ms };

  // One pass for several requests (chapter 7, section 5). The weights are read once. Every request brings its own cache:
  // decode reads it, prefill writes it. Decode works on one token per request, prefill on every prompt token.
  function pass(model, P, B, requests, context, prefill) {
    const m = MODELS[model], F = 2 * m.mult * requests * (prefill ? context : 1), W = 2 * m.stored, cache = requests * context * m.kv;
    return { F, W, cache, tC: F / (P * 1e12), tM: (W + cache) / (B * 1e12) };
  }
  PLAY.kitchen.pass = pass;

  PLAY.widget('kitchen', async (state) => {
    const REQ = [1, 2, 4, 8, 16, 32, 48], CTX = [16, 32, 64, 128, 256, 512, 1024, 2048, 4096, 8192];
    const box = el('div', 'panel kitchen'), range = (id, label, at) => '<label for="' + id + '">' + label + ' <output id="o-' + id + '"></output></label><input type="range" id="' + id + '" ' + at + '>';
    const meter = (id, name) => '<div class="meter"><div class="name"><span>' + name + '</span><b id="m-' + id + '"></b></div><div class="track" id="f-' + id + '"></div></div>';
    box.innerHTML =
      '<div class="dials"><div class="row"><button data-phase="decode">Decode</button><button data-phase="prefill">Prefill</button>' +
      '<select id="k-model" aria-label="Model">' + Object.keys(MODELS).map(m => '<option>' + m + '</option>').join('') + '</select></div>' +
      range('k-n', 'Number of requests', 'min="0" max="' + (REQ.length - 1) + '" value="0"') +
      range('k-c', '<span id="ctx"></span>', 'min="0" max="6" value="6"') +
      range('k-p', 'The cook: compute', 'min="100" max="1000" step="10" value="400"') +
      range('k-b', 'The porter: memory bandwidth', 'min="1" max="5" step="0.05" value="3"') +
      '<div class="row">' + CHIPS.map((c, i) => '<button data-chip="' + i + '">' + c[0] + '</button>').join('') + '</div></div>' +
      '<div><div class="tickets" id="k-t"></div>' + meter('c', 'The cook: time for the arithmetic') + meter('m', 'The porter: time to move the weights and the caches') +
      '<div class="keys"><i style="background:#2d5fa8"></i><span id="k-w"></span><i style="background:#d9682b"></i><span id="k-k"></span></div>' +
      '<div class="verdict" id="k-v"></div><table><tr><td>One step takes</td><td id="r-s"></td></tr><tr><td id="r-l"></td><td id="r-t"></td></tr></table></div>';
    const $ = q => box.querySelector(q); let prefill = false;
    const size = b => b >= 1e9 ? (b / 1e9).toFixed(b >= 1e10 ? 1 : 2) + ' GB' : b >= 1e7 ? Math.round(b / 1e6).toLocaleString('en-US') + ' MB' : (b / 1e6).toFixed(1) + ' MB';
    const part = (w, c) => '<div class="fill" style="width:' + w + '%;background:' + c + '"></div>';
    function draw() {
      const model = $('#k-model').value; $('#k-c').max = CTX.indexOf(MODELS[model].max);
      const n = REQ[+$('#k-n').value], ctx = CTX[+$('#k-c').value], P = +$('#k-p').value, B = +$('#k-b').value, t = pass(model, P, B, n, ctx, prefill), step = Math.max(t.tC, t.tM);
      box.querySelectorAll('[data-phase]').forEach(b => { const on = (b.dataset.phase === 'prefill') === prefill; b.classList.toggle('primary', on); b.setAttribute('aria-pressed', on); });
      $('#ctx').textContent = prefill ? 'Prompt tokens in each request' : 'Tokens of context in each request';
      $('#o-k-n').textContent = n; $('#o-k-c').textContent = ctx.toLocaleString('en-US'); $('#o-k-p').textContent = P + ' TFLOP/s'; $('#o-k-b').textContent = B.toFixed(2) + ' TB/s';
      $('#k-t').innerHTML = '<i></i>'.repeat(n);
      $('#m-c').textContent = ms(t.tC); $('#m-m').textContent = ms(t.tM);
      const of = b => 100 * t.tM / step * b / (t.W + t.cache);
      $('#f-c').innerHTML = part(Math.max(0.4, 100 * t.tC / step), '#b4541a'); $('#f-m').innerHTML = part(of(t.W), '#2d5fa8') + part(of(t.cache), '#d9682b');
      $('#k-w').textContent = 'weights, read once: ' + size(t.W); $('#k-k').textContent = n + (n > 1 ? ' caches ' : ' cache ') + (prefill ? 'written: ' : 'read: ') + size(t.cache);
      const idle = x => { const v = 100 * (1 - x / step); return v > 99 ? 'more than 99%' : v.toFixed(0) + '%'; };
      $('#k-v').textContent = t.tM > t.tC ? 'Memory-bound. The cook is idle for ' + idle(t.tC) + ' of the step.' : 'Compute-bound. The porter waits for ' + idle(t.tM) + ' of the step.';
      $('#r-s').textContent = ms(step); $('#r-l').textContent = prefill ? 'Prompt tokens per second, all requests' : 'New tokens per second, all requests';
      $('#r-t').textContent = (+(n * (prefill ? ctx : 1) / step).toPrecision(3)).toLocaleString('en-US');
    }
    box.querySelectorAll('input,select').forEach(e => e.addEventListener('input', draw));
    box.querySelectorAll('[data-phase]').forEach(b => (b.onclick = () => { prefill = b.dataset.phase === 'prefill'; draw(); }));
    box.querySelectorAll('[data-chip]').forEach(b => (b.onclick = () => { const c = CHIPS[+b.dataset.chip]; $('#k-p').value = c[1]; $('#k-b').value = c[2]; draw(); }));
    draw(); state.add(box); await wait(2500);
  });
})();
