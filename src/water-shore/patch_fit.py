#!/usr/bin/env python3
"""Lake Superior page map: where it sits under the text box. Run after patch.py: python3 patch_fit.py IN.js OUT_DIR."""
import hashlib, pathlib, sys
def once(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:70]); return s.replace(old, new)
s = pathlib.Path(sys.argv[1]).read_text(encoding='utf8')
# How far down the map sits: it reads where the water ends under the text box. An inlet on the Minnesota shore 1 to 3 units long counted as the
# Wisconsin shore, and at about half of all window widths a reading landed on one and pushed the whole map down by a third of the screen
# (Alex 2026-12-24, 5:30 PM CT: "why is there so much goddamn space ... It was tighter earlier"). Now water must run on for more than 7 units first.
s = once(s, 'var p=function(e){var t=false;for(var i=-11;i<270;i+=1){var r=f(e,i);if(r){t=true}else if(t){return i}}return null}',
  'var p=function(e){var t=0;for(var i=-11;i<270;i+=1){if(f(e,i)){t++}else if(t>7){return i}else{t=0}}return null}')
out = pathlib.Path(sys.argv[2]) / ('isg-water-%s.min.js' % hashlib.sha256(s.encode()).hexdigest()[:8])
out.write_text(s, encoding='utf8'); print(out, len(s))
