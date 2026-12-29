"""Tests of how tools/voice.py judges a take, with spelling in place of sounds, so that no voice model is needed. python3 tools/voice_test.py"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from voice import problem
sounds = lambda t: t.lower().replace('cash', 'cache').replace('too', 'to')
good = [('A cache does.', 'A cash does.'), ('Thirty-two requests read 1,457.', '32 requests read 1457.'), ('It owns 0 to 0.20.', 'It owns zero to 0.2.'),
        ('What comes next?', 'What comes next? [BEEPING]'), ('It is read here.', 'It is read here. [BUZZ'), ('With QLoRA it fits.', 'With Q-Lara, it fits.'), ('Now Qwen3 runs.', 'Now QN3 runs.'),
        ('A hundred onions a minute.', '100 onions a minute.'), ('The second is pass^k here.', 'The second is pass hat k here.'), ('Too small wastes steps.', 'Two small waist steps.')]
bad = [('The step took 0.083 milliseconds.', 'The step took 0.03 milliseconds.'), ('One request reads 287 megabytes.', 'One request reads 280 megabytes.'), ('Lock owns 0.20 to 0.70.', 'Lock owns 0.20.'),
       ('The weights are carried once per step.', 'The weights are carried.'), ('The cook is still waiting.', ''), ('The porter stays the limit.', 'The porter stays the limit and then the limit.')]
for text, heard in good: assert not problem(text, heard, sounds), (text, heard, problem(text, heard, sounds))
for text, heard in bad: assert problem(text, heard, sounds), (text, heard)
print('ok: tools/voice.py')
