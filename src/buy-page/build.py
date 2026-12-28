"""Buy page (AgentFire page 1893): adds the "Cut the bull" section between the type cards and the reviews.
   python3 -I src/buy-page/build.py <today's payload.json> <out payload.json>
The last letters of the heading are a blurred picture (blur.txt) with empty alt text, so nothing can be copied out of it.
Never write that word in the page, a file name or a comment."""
import json, sys, os
H = os.path.dirname(os.path.abspath(__file__))
rd = lambda n: open(os.path.join(H, n), encoding='utf-8').read().strip()
d = json.load(open(sys.argv[1], encoding='utf-8'))
t = d['twig']
A, B = '</style>', '<section class="pg-reviews">'
assert t.count(A) == 1 and t.count(B) == 1 and 'pg-check' not in t
t = t.replace(A, rd('check.css') + '\n' + A).replace(B, rd('check.html').replace('BLUR', rd('blur.txt')) + B)
assert not any(x in t for x in ('{#', '{{', '{%', chr(92)))
d['twig'] = t
json.dump(d, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False)
print(len(t))
