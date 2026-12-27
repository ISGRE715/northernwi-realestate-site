# Drive lines to Ashland and Duluth on the Lake Superior map take the color of the home's own dot
# (Alex 2026-12-27, 4:54 PM CT: "we draw the line in whatever color the dot already was"; before it: not black, "Navy doesn't count either").
# The color is read off the dot itself, so it follows the shared bubble standard; a town's own lines take the for sale color, as on the Area Map.
# python3 -I patch_line.py isg-water-6fe3e7ce.min.js <out folder>
import sys, pathlib, hashlib
def once(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:70])
    return s.replace(old, new)
s = pathlib.Path(sys.argv[1]).read_text(encoding='utf8')
s = once(s, 'K=function(e,i){O=e',
 'isgL=function(e){var t="";try{e&&[].some.call(w.querySelectorAll("a.isg-gpt"),function(i){var r=i.__gs,n=i.querySelector(".isg-gpt__d");'
 'return r&&r.length===1&&n&&(r[0]===e||r[0][3]===e[3])&&(t=getComputedStyle(n).fill)});'
 't=t||getComputedStyle(document.documentElement).getPropertyValue("--isg-bub").trim()}catch(i){}return t||"#EF9F27"},K=function(e,i){O=e')
s = once(s, '["d","a"].forEach(function(e){var n=r[e];if(!n){return}var o="M"', 'var u=isgL(e),c=null;["d","a"].forEach(function(e){var n=r[e];if(!n){return}var o="M"')
s = once(s, '[["#ffffff",6],[t,2.4]].forEach(function(e){var t=document.createElementNS(A,"path");', '[["#ffffff",6.8],[u,3.2]].forEach(function(e,i){var t=document.createElementNS(A,"path");')
s = once(s, 't.setAttribute("stroke-linecap","round");j.appendChild(t)});var s=i&&', 't.setAttribute("stroke-linecap","round");if(i){j.appendChild(t)}else{j.insertBefore(t,c);c=c||t}});var s=i&&')
s = once(s, 'm=function(e,i,r){i=i*y;', 'm=function(e,i,r,n){i=i*y;')
s = once(s, 'stroke:t,"stroke-width":r/o,"stroke-linejoin"', 'stroke:n||t,"stroke-width":r/o,"stroke-linejoin"')
s = once(s, 'm(h(r),6,2.4)', 'm(h(r),6.8,3.2,isgL())')
out = pathlib.Path(sys.argv[2]) / ('isg-water-%s.min.js' % hashlib.sha256(s.encode()).hexdigest()[:8])
out.write_text(s, encoding='utf8'); print(out, len(s))
