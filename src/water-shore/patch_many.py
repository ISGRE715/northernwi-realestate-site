#!/usr/bin/env python3
"""Lake Superior page map: homes at one spot each keep the WHOLE card, side by side (Alex 2026-12-24, on the short list card:
"fucking loses a bunch of the good into the other listings have. no a valid solution"). Replaces step 3's list in patch.py.
One builder makes every card, so the single card and these can never differ. More than three (or than fit) scroll sideways under a count.
Pointing at a card draws that home's route. Run after patch.py: python3 patch_many.py IN.js OUT_DIR (each string found exactly once, or it stops)."""
import hashlib, pathlib, sys
def once(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:70]); return s.replace(old, new)
s = pathlib.Path(sys.argv[1]).read_text(encoding='utf8')
i = s.index('var i=280;Z.style.width=i+"px";if(e.length===1){var n=e[0],a=n[7]||{}'); j = s.index('var g=t.closest?t.closest(".isg-gcl"):null', i); b = s[i:j]
one = b[b.index('a=n[7]||{}'):b.index('Z.appendChild(o);K(n,f)}else{')]
new = ('var i=280,isgT=function(e){return e<60?e+" min":Math.floor(e/60)+" hr"+(e%60?" "+e%60+" min":"")},isgO=function(n){var ' + one + 'return[o,f]};if(e.length===1){Z.style.width=i+"px";var n=isgO(e[0]);Z.appendChild(n[0]);K(e[0],n[1])}else{'
  'var q=e.slice().sort(function(e,t){return((t[7]||{}).p||0)-((e[7]||{}).p||0)}),z=Math.max(1,Math.min(3,q.length,Math.floor((document.documentElement.clientWidth-16)/i)));'
  'if(q.length>z){Z.appendChild(s("div","isg-glc__n",q.length+" listings here"))}var G=s("div","isg-glc__many");Z.appendChild(G);i=280*z;Z.style.width=i+"px";'
  'q.forEach(function(e,t){var i=isgO(e);G.appendChild(i[0]);X(e);[0,400,1200,3000,6000].forEach(function(t){setTimeout(function(){["a","d"].forEach(function(t){var r=(e[9]||{})[t],n=i[1].querySelector("[data-k="+t+"]"),a=i[1].querySelector("[data-d="+t+"]");'
  'if(r&&n){n.textContent=isgT(r.min)}if(r&&a){a.textContent=r.mi+" mi"}})},t)});i[0].addEventListener("mouseenter",function(){if(O!==e){K(e,i[1])}});if(!t){K(e,i[1])}})}')
s = s[:i] + new + s[j:]
s = once(s, '.isg-glc__row:hover{background:#eeeeee}', '.isg-glc__row:hover{background:#eeeeee}.isg-glc__many{display:flex;overflow-x:auto;overscroll-behavior:contain}.isg-glc__many>.isg-glc__one{flex:0 0 280px;width:280px;box-sizing:border-box;display:flex;flex-direction:column}.isg-glc__many>.isg-glc__one+.isg-glc__one{border-left:1px solid #e3e3e6}.isg-glc__many .isg-glc__tt{margin-top:auto}')
out = pathlib.Path(sys.argv[2]) / ('isg-water-%s.min.js' % hashlib.sha256(s.encode()).hexdigest()[:8])
out.write_text(s, encoding='utf8'); print(out, len(s))
