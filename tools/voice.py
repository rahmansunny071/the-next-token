"""Records every spoken line with Kokoro (an open voice model, Apache-2.0), one mp3 per line, only what is new or changed.
  pip install kokoro-onnx soundfile sherpa-onnx ; ffmpeg and node must be installed
  python tools/voice.py MODELS     MODELS holds kokoro-v1.0.onnx, voices-v1.0.bin (github.com/thewh1teagle/kokoro-onnx releases)
                                   and w/sherpa-onnx-whisper-base.en (github.com/k2-fsa/sherpa-onnx releases), which listens to each take
Writes voice/<id>.mp3 and voice/lines.js, which holds the start time of each word."""
import difflib, glob, hashlib, json, os, re, subprocess, sys
import numpy as np, sherpa_onnx, soundfile as sf
from kokoro_onnx import Kokoro
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); M = sys.argv[1]; V = R + '/voice'; os.makedirs(V, exist_ok=True)
VOICES = {'Guide': ('af_heart', 0.95), 'Asker': ('am_michael', 0.95)}
# How a word is said when the voice would get it wrong. The page keeps the real spelling.
SAY = [(r'FLOPs\b', 'flops'), (r'\bFLOP\b', 'flop'), (r'\b2N\b', 'two N'), (r'[Pp]refill', 'pre-fill'), (r'\bdecode\b', 'dee-code'), (r'(\d\.\d*[1-9])0+\b', r'\1')]
def said(t):
    for a, b in SAY: t = re.sub(a, b, t)
    return t
K = Kokoro(M + '/kokoro-v1.0.onnx', M + '/voices-v1.0.bin'); SR = 24000
W = M + '/w/sherpa-onnx-whisper-base.en/base.en-'
ear = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=W + 'encoder.int8.onnx', decoder=W + 'decoder.int8.onnx', tokens=W + 'tokens.txt', num_threads=4)
def hear(a):
    s = ear.create_stream(); s.accept_waveform(SR, a); ear.decode_stream(s); return s.result.text.strip()
lines = json.loads(subprocess.check_output(['node', R + '/tools/lines.js']))
old = {}
if os.path.exists(V + '/lines.js'): old = json.loads(open(V + '/lines.js').read().split('=', 1)[1].rstrip(';\n'))
new = {}
for l in lines:
    who, text = l['who'], l['text']; voice, speed = VOICES[who]; key = who + '|' + text
    id = hashlib.md5(f'{voice}|{speed}|{who}|{said(text)}'.encode()).hexdigest()[:10]
    if old.get(key, {}).get('id') == id and os.path.exists(f'{V}/{id}.mp3'): new[key] = old[key]; continue
    parts, starts, t = [], [], 0.0
    for sent in re.split(r'(?<=[.?!])\s+', text):          # one sentence at a time, so word times cannot drift past a sentence
        a, _ = K.create(said(sent), voice=voice, speed=speed, lang='en-us'); words = sent.split()
        size = [len(re.sub(r'[ˈˌː]', '', K.tokenizer.phonemize(said(w), 'en-us'))) + (3 if w[-1] in ',:;' else 0) + 1 for w in words]
        d = len(a) / SR; c = np.cumsum([0] + size[:-1]) / sum(size) * d
        starts += [round(t + float(x), 2) for x in c]; gap = np.zeros(int(.32 * SR), np.float32); parts += [a, gap]; t += d + .32
    a = np.concatenate(parts[:-1]).astype(np.float32); heard = ' / '.join(hear(p) for p in parts[::2])
    norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
    print(f'{difflib.SequenceMatcher(None, norm(text), norm(heard), autojunk=False).ratio():.2f} {len(a)/SR:5.1f}s {who}: {text}\n       heard: {heard}', flush=True)
    sf.write('/tmp/line.wav', a, SR); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/line.wav', '-af', 'loudnorm=I=-18:TP=-2', '-ar', '44100', '-b:a', '96k', f'{V}/{id}.mp3'], check=True)
    new[key] = dict(id=id, d=round(len(a) / SR, 2), s=starts)
open(V + '/lines.js', 'w').write('window.VOICE=' + json.dumps(new, ensure_ascii=False, indent=0) + ';\n')
keep = {v['id'] for v in new.values()}; print(len(new), 'lines;', 'recordings no longer used:', [f for f in glob.glob(V + '/*.mp3') if os.path.basename(f)[:-4] not in keep])
