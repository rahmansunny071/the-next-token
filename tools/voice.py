"""Records every spoken line with Kokoro (an open voice model, Apache-2.0), one mp3 per line, only what is new or changed.
  python tools/voice.py MODELS [scene ...]     no scene: every scene. docs/README.md, "Recording the voice", says how to get MODELS.
  python tools/voice.py MODELS --terms DIR     says each term of the table below in a sentence, into DIR, to listen to
A second model listens to each take. A take that does not match its line is recorded again; after three it is left out and the command fails.
Writes voice/<scene>/<id>.mp3 and voice/<scene>.js, which holds the start time of each word."""
import difflib, glob, hashlib, json, os, re, subprocess, sys, tempfile
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); V = R + '/voice'; SR = 24000
VOICES = {'Guide': ('af_heart', 0.95), 'Asker': ('am_michael', 0.95)}
RETRY = [0, -.03, .03]          # the voice says the same thing the same way twice, so another take changes its speed a little
# Pronunciations. The page keeps the real spelling.
#  written in a script            said as             what the listening model writes for a right take    a sentence for --terms
SAY = [
  (r'FLOPs\b',                    'flops',            None,                                    None),
  (r'\bFLOP\b',                   'flop',             None,                                    None),
  (r'\b2N\b',                     'two N',            None,                                    None),
  (r'[Pp]refill',                 'pre-fill',         None,                                    'In prefill the whole prompt is read.'),
  (r'\bdecode\b',                 'dee-code',         None,                                    'In decode the reply is produced.'),
  (r'(\d\.\d*[1-9])0+\b',         r'\1',              None,                                    None),
  (r'\bRoPE\b',                   'rope',             None,                                    'The model uses RoPE to encode position.'),
  (r'\bGRPO\b',                   'G R P O',          r'\bGRPO\b',                             'We train the policy with GRPO on math problems.'),
  (r'\bSwiGLU\b',                 'swiggloo',         r'\bswig\s?-?(?:gloo|loo|glue)\b',        'The feed-forward network uses SwiGLU here.'),
  (r'\bQLoRA\b',                  'Q-Lora',           r'\bQ[- ]?(?:Lara|Laura|Lora)\b',         'With QLoRA the base weights are stored in four bits.'),
  (r'\bLoRA\b',                   'Lora',             r'\b(?:Laura|Lara)\b',                   'With LoRA the base weights are frozen.'),
  (r'\bQwen(?=\d|\b)',            'Q-wen ',           r'\bQ(?:E?N|wen|uen)(?=\d|\b)',           'The larger model is Qwen3.'),
  (r'\bbf16\b',                   'B F sixteen',      r'\bbf ?16\b',                            'The weights are stored in bf16 here.'),
  (r'\btop-p\b',                  'top P',            r'\btop[- ]?p\b',                         'Sampling with top-p keeps the most likely tokens.'),
  (r'\btop-k\b',                  'top K',            r'\btop[- ]?k\b',                         'Sampling with top-k keeps the most likely tokens.'),
  (r'\b[Tt]oo small\b',           'too small',        r'\btwo small\b',                          'Too small wastes steps.'),
  (r'(?<=\d) ?GB\b',              ' gigabytes',       r'(?<=\d) ?GB\b',                       'The model needs 8 GB to run.'),
  (r'\bpass\^k\b',                'pass hat K',       r'\bpass[- ]hat[- ]k\b',                  'The second measure is pass^k for the agent.'),
  (r'\bpass@k\b',                 'pass at K',        r'\bpass(?:ed)? at K\b',                  'The first measure is pass@k for the agent.'),
]
def said(t):
    for written, spoken, _, _ in SAY: t = re.sub(written, spoken, t)
    return t

# ---- did the listening model hear the line? ----
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = dict(zip('twenty thirty forty fifty sixty seventy eighty ninety'.split(), range(20, 100, 10)))
def spoken_numbers(t):
    t = re.sub(r'(?<=\d),(?=\d{3})', '', t.lower())
    t = re.sub(r'\b(' + '|'.join(TENS) + r')(?:[- ](' + '|'.join(ONES[1:10]) + r'))?\b', lambda m: str(TENS[m[1]] + (ONES.index(m[2]) if m[2] else 0)), t)
    t = re.sub(r'\b(?:(?:a|one) )?hundred\b', '100', t); t = re.sub(r'\b(' + '|'.join(ONES) + r')\b', lambda m: str(ONES.index(m[1])), t)
    return re.sub(r'(\d\.\d*[1-9])0+\b', r'\1', t)
def problem(sentence, heard, phonemes):
    """Why a take is bad, or '' for a good one. Compared as sounds, so "cash" is a right answer for "cache"."""
    a = spoken_numbers(said(sentence)); b = re.sub(r'\[[^\]]*(?:\]|$)|\([^)]*(?:\)|$)', ' ', heard)
    for _, spoken, hears, _ in SAY:
        if hears: b = re.sub(hears, spoken, b, flags=re.I)
    b = spoken_numbers(said(b))
    x, y = (re.sub(r'[\W_ˈˌː]', '', phonemes(t)) for t in (a, b))
    if x == y: return ''
    n, m = (re.findall(r'\d+(?:\.\d+)?', re.sub(r'gpt[- ](?:too|to)\b', 'gpt 2', t)) for t in (a, b))
    if n != m: return 'numbers: ' + ' '.join(n) + ' became ' + ' '.join(m)
    s = difflib.SequenceMatcher(None, x, y, autojunk=False); worst = max((max(i2 - i1, j2 - j1) for op, i1, i2, j1, j2 in s.get_opcodes() if op != 'equal'), default=0)
    return f'{worst} sounds in a row differ' if worst > 3 else f'only {s.ratio():.2f} alike' if s.ratio() < .85 else ''

class Studio:
    def __init__(self, models):
        import sherpa_onnx; from kokoro_onnx import Kokoro
        self.K = Kokoro(models + '/kokoro-v1.0.onnx', models + '/voices-v1.0.bin'); w = models + '/sherpa-onnx-whisper-base.en/base.en-'
        self.ear = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=w + 'encoder.int8.onnx', decoder=w + 'decoder.int8.onnx', tokens=w + 'tokens.txt', num_threads=4)
    def phonemes(self, t): return self.K.tokenizer.phonemize(t, 'en-us')
    def hear(self, a):
        quiet, err = os.open(os.devnull, os.O_WRONLY), os.dup(2); os.dup2(quiet, 2)     # it reports every resampling
        try: s = self.ear.create_stream(); s.accept_waveform(SR, a); self.ear.decode_stream(s)
        finally: os.dup2(err, 2); os.close(quiet); os.close(err)
        return s.result.text.strip()
    def sentence(self, sent, who):
        """The first take that matches, or None and what was wrong with each."""
        voice, speed = VOICES[who]; wrong = []
        for change in RETRY:
            a, _ = self.K.create(said(sent), voice=voice, speed=speed + change, lang='en-us'); heard = self.hear(a); why = problem(sent, heard, self.phonemes)
            if not why: return a, wrong
            wrong.append(f'{why}; heard: {heard}')
        return None, wrong
    def line(self, who, text):
        import numpy as np
        parts, starts, t = [], [], 0.0
        for sent in re.split(r'(?<=[.?!])\s+', text):          # one sentence at a time, so word times cannot drift past a sentence
            a, wrong = self.sentence(sent, who)
            for w in wrong: print(f'  again: "{sent}"\n         {w}', flush=True)
            if a is None: return None
            words = sent.split(); size = [len(re.sub(r'[ˈˌː]', '', self.phonemes(said(w)))) + (3 if w[-1] in ',:;' else 0) + 1 for w in words]
            d = len(a) / SR; c = np.cumsum([0] + size[:-1]) / sum(size) * d
            starts += [round(t + float(x), 2) for x in c]; parts += [a, np.zeros(int(.32 * SR), np.float32)]; t += d + .32
        return np.concatenate(parts[:-1]).astype(np.float32), starts
def save(a, file):
    import soundfile as sf
    with tempfile.TemporaryDirectory() as tmp:
        sf.write(tmp + '/line.wav', a, SR); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp + '/line.wav', '-af', 'loudnorm=I=-18:TP=-2', '-ar', '44100', '-b:a', '96k', file], check=True)

def read(scene):
    f = f'{V}/{scene}.js'
    return json.loads(open(f, encoding='utf8').read().split('||{},', 1)[1].rstrip(');\n')) if os.path.exists(f) else {}
def main(models, wanted):
    lines = json.loads(subprocess.check_output(['node', R + '/tools/lines.js'])); scenes = list(dict.fromkeys(l['scene'] for l in lines)); studio = None; failed = []
    if set(wanted) - set(scenes): sys.exit('No such scene: ' + ', '.join(set(wanted) - set(scenes)) + '. There are: ' + ', '.join(scenes))
    for scene in wanted or scenes:
        old, new = read(scene), {}; os.makedirs(f'{V}/{scene}', exist_ok=True)
        for l in (l for l in lines if l['scene'] == scene):
            who, text = l['who'], l['text']; voice, speed = VOICES[who]; key = who + '|' + text
            id = scene + '/' + hashlib.md5(f'{voice}|{speed}|{who}|{said(text)}'.encode()).hexdigest()[:10]
            if old.get(key, {}).get('id') == id and os.path.exists(f'{V}/{id}.mp3'): new[key] = old[key]; continue
            studio = studio or Studio(models); take = studio.line(who, text)
            print(('recorded' if take else 'FAILED  '), f'{scene}  {who}: {text}', flush=True)
            if not take: failed.append(f'{scene}  {who}: {text}'); continue
            save(take[0], f'{V}/{id}.mp3'); new[key] = dict(id=id, d=round(len(take[0]) / SR, 2), s=take[1])
        open(f'{V}/{scene}.js', 'w', encoding='utf8').write('window.VOICE=Object.assign(window.VOICE||{},' + json.dumps(new, ensure_ascii=False, indent=0) + ');\n')
        print(f'{scene}: {len(new)} lines recorded')
    keep = {v['id'] for s in scenes for v in read(s).values()}
    unused = [f for f in (os.path.relpath(f, V)[:-4] for f in glob.glob(V + '/**/*.mp3', recursive=True)) if f not in keep and not f.startswith('silence/') and (not wanted or f.split('/')[0] in wanted)]
    print('Recordings no script uses:', ', '.join(sorted(unused)) or 'none')
    if failed: sys.exit('No take matched, so these lines are silent. Reword the line, or add the word the voice gets wrong to SAY in tools/voice.py:\n  ' + '\n  '.join(failed))
def terms(models, out):
    studio = Studio(models); os.makedirs(out, exist_ok=True); bad = 0
    for i, (written, _, _, sentence) in enumerate(SAY):
        if not sentence: continue
        for who in VOICES:
            a, wrong = studio.sentence(sentence, who); name = re.search(written, sentence)[0]; bad += a is None
            print('ok    ' if a is not None else 'FAILED', f'{name:8} {who}: {sentence}', *(f'\n         {w}' for w in wrong), flush=True)
            if a is not None: save(a, f'{out}/{i:02d}-{re.sub(r"[^A-Za-z0-9]", "_", name)}-{who}.mp3')
    sys.exit(1 if bad else 0)
if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    if sys.argv[2:3] == ['--terms']: terms(sys.argv[1], sys.argv[3])
    else: main(sys.argv[1], sys.argv[2:])
