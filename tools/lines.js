// Prints every spoken line of the scene scripts as JSON: [{scene, who, text}]. tools/voice.py records them.
const fs = require('fs'), path = require('path'), root = path.resolve(__dirname, '..');
global.window = {}; global.requestAnimationFrame = () => {}; const doc = () => ({}); global.document = { querySelector: doc, createElement: doc };
eval(fs.readFileSync(root + '/engine.js', 'utf8')); global.PLAY = window.PLAY;
let scene;
const out = [], say = (who, text) => { if (!out.some(l => l.scene === scene && l.who === who && l.text === text)) out.push({ scene, who, text }); };
for (const f of fs.readdirSync(root + '/scripts').sort()) eval(fs.readFileSync(root + '/scripts/' + f, 'utf8'));
for (const s of Object.values(PLAY.scenes)) for (const t of ((scene = s.id), PLAY.parse(s.script).steps)) {
  if (t.t === 'say') say(t.who, t.text);
  else if (t.t === 'note') say('Guide', t.text);
  else if (t.t === 'ask' || t.t === 'guess') say('Asker', t.q);
  else if (t.t === 'aloud') { say('Asker', t.q); say('Guide', t.a); }
}
scene = 'by-ear'; eval(fs.readFileSync(root + '/by-ear.js', 'utf8')); for (const t of Object.values(window.BY_EAR)) if (t) say('Guide', t);   // what "Listen" says in place of a line that needs its picture
console.log(JSON.stringify(out));
