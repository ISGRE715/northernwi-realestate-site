#!/usr/bin/env python3
"""Lake Superior page map: homes at one spot open the SAME card a single home opens, with arrows on the photo to flip between them.
Alex 2026-12-24, on the short list card: "fucking loses a bunch of the good into the other listings have. no a valid solution"; on two whole
cards side by side: "thats fugly". One builder makes every card, so they can never differ. All cards share one grid cell, so flipping never
changes the size or place. Flipping draws that home's route. Run after patch.py: python3 patch_many.py IN.js OUT_DIR (each string found once, or it stops)."""
import hashlib, pathlib, sys
def once(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:70]); return s.replace(old, new)
s = pathlib.Path(sys.argv[1]).read_text(encoding='utf8')
i = s.index('var i=280;Z.style.width=i+"px";if(e.length===1){var n=e[0],a=n[7]||{}'); j = s.index('var g=t.closest?t.closest(".isg-gcl"):null', i); b = s[i:j]
one = b[b.index('a=n[7]||{}'):b.index('Z.appendChild(o);K(n,f)}else{')]
new = ('var i=280,isgO=function(n,m){var ' + one.replace('if(a.img){var u=s("div","isg-glc__p");u.style.backgroundImage=\'url("\'+a.img+\'")\';o.appendChild(u)}',
        'if(a.img||m){var u=s("div","isg-glc__p");if(a.img){u.style.backgroundImage=\'url("\'+a.img+\'")\'}o.appendChild(u)}') + 'return[o,f]};'
  'Z.style.width=i+"px";if(e.length===1){var n=isgO(e[0]);Z.appendChild(n[0]);K(e[0],n[1])}else{'
  'var q=e.slice().sort(function(e,t){return((t[7]||{}).p||0)-((e[7]||{}).p||0)}),G=s("div","isg-glc__many"),z=q.map(function(e){var t=isgO(e,1);G.appendChild(t[0]);X(e);return t}),'
  'Y=s("div","isg-glc__of"),R=0,T=function(e){R=(e+q.length)%q.length;z.forEach(function(e,t){e[0].classList.toggle("is-cur",t===R)});Y.textContent=R+1+" of "+q.length;K(q[R],z[R][1])};Y.setAttribute("aria-live","polite");G.appendChild(Y);'
  '[[-1,"Previous home","M9 2L3 8l6 6"],[1,"Next home","M3 2l6 6-6 6"]].forEach(function(e){var t=s("button","isg-glc__ar"+(e[0]>0?" is-r":""));t.type="button";t.setAttribute("aria-label",e[1]);'
  't.innerHTML=\'<svg viewBox="0 0 12 16" width="12" height="16" aria-hidden="true"><path d="\'+e[2]+\'" fill="none" stroke="#0C0F24" stroke-width="2"/></svg>\';'
  't.addEventListener("click",function(t){t.preventDefault();t.stopPropagation();T(R+e[0])});G.appendChild(t)});Z.appendChild(G);T(0)}')
assert new.count('if(a.img||m)') == 1
s = s[:i] + new + s[j:]
s = once(s, '.isg-glc__row:hover{background:#eeeeee}', '.isg-glc__row:hover{background:#eeeeee}'
  '.isg-glc__many{display:grid;position:relative}.isg-glc__many>.isg-glc__one{grid-area:1/1;min-width:0;visibility:hidden}.isg-glc__many>.isg-glc__one.is-cur{visibility:visible}'
  '.isg-glc__ar{position:absolute;left:0;top:calc(var(--isg-card-photo,196px)/2 - 20px);width:36px;height:40px;margin:0;padding:0;border:0;border-radius:0;background:#eeeeee;display:flex;align-items:center;justify-content:center;cursor:pointer}'
  '.isg-glc__ar.is-r{left:auto;right:0}.isg-glc__ar:hover{background:#ffffff}'
  '.isg-glc__of{position:absolute;right:10px;top:10px;padding:5px 8px 4px;background:#ffffff;color:#0C0F24;font:600 12px/1 Roboto,sans-serif}')
out = pathlib.Path(sys.argv[2]) / ('isg-water-%s.min.js' % hashlib.sha256(s.encode()).hexdigest()[:8])
out.write_text(s, encoding='utf8'); print(out, len(s))
