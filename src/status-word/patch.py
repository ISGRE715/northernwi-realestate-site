"""Main script patch: every card label that reads '... Under Contract' says CONTINGENT (Alex 2026-12-23).
Text only: the badge's class, the listing data, filters, counts and map groups keep the MLS value.
Usage: patch.py in.js out.js   Stops unless each line is found exactly once."""
import sys, hashlib
src, dst = sys.argv[1:3]
s = open(src, encoding='utf-8', newline='').read()
EDITS = [
  # grid and carousel cards already on the page
  ('var l=String(a.listingStatus).toUpperCase();if(s==="sold"',
   'var l=/under[^a-z]*contract/i.test(a.listingStatus)?"CONTINGENT":String(a.listingStatus).toUpperCase();if(s==="sold"'),
  # cards the script builds itself, and every map card
  ('+L[0].slice(2)}}return e.toUpperCase()}function yt(',
   '+L[0].slice(2)}}return/under[^a-z]*contract/i.test(e)?"CONTINGENT":e.toUpperCase()}function yt('),
]
for a, b in EDITS:
    if b in s: sys.exit('already patched')
    if s.count(a) != 1: sys.exit('found %d times: %s' % (s.count(a), a))
    s = s.replace(a, b)
open(dst, 'w', encoding='utf-8', newline='').write(s)
print(len(s), hashlib.sha256(s.encode()).hexdigest()[:8])
