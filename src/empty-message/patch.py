"""python3 patch.py in.js : what an area page says when our feeds have no listing there (writes js/isg-site-{hash}.min.js)
Our feeds do not carry every MLS, so the page speaks for our search only, never for the market."""
import sys, hashlib, subprocess, os
s = open(sys.argv[1]).read()
def r(a, b):
    global s
    assert s.count(a) == 1, (a[:80], s.count(a)); s = s.replace(a, b)
r('var s=L.querySelector(".af-lowvol-zero__msg");if(s){s.textContent="Nothing is listed here right now. Set up alerts and we will let you know when something is."}',
  'var h=L.querySelector(".af-lowvol-zero__title");if(h){h.textContent="No listings in our search right now"}'
  'var s=L.querySelector(".af-lowvol-zero__msg");if(s){s.textContent="Our search may not include every property for sale here. Set up alerts and we will let you know when one is added."}')
r('"Nothing for sale right now."', '"No listings in our search right now."')
r('"No recent MLS sales on record"', '"No recent sales in our search"')
h = hashlib.sha256(s.encode()).hexdigest()[:8]
f = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../js/isg-site-%s.min.js' % h)
open(f, 'w').write(s); print(os.path.normpath(f), len(s)); subprocess.run(['node', '--check', f], check=True)
