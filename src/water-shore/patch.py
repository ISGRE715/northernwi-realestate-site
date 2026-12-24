#!/usr/bin/env python3
"""Lake Superior page, in the water module (js/isg-water-{hash}.min.js, minified source only).

1. Reservation shading: each drawing gets its own clip and pattern ids. The shared map file keeps the old drawing on the
   page while it fades, and with one id for both the new shading was cut to the OLD town until the old one was gone.
2. The test of which town holds reservation land took about half a second per town on first hover. Same answer, plain math.
3. Several homes at one spot: resting on or tapping the number lists them in one card. No fan of small dots.

Run: python3 patch.py IN.js OUT_DIR   (every string must be found exactly once, or it stops)
"""
import hashlib, pathlib, sys

B_OLD = ('for(var u=i.x;u<=i.x+i.width;u+=r){for(var c=i.y;c<=i.y+i.height;c+=r){n.x=u;n.y=c;if(!e.isPointInFill(n)){continue}'
         'for(var d=0;d<l.length;d++){n.x=(u-l[d][3])/l[d][1];n.y=(c-l[d][4])/l[d][2];if(l[d][0].isPointInFill(n)){a.push([u,c]);o+=u;s+=c;break}}}}')
# rings of a path made of M, L, l and z only; winding number, the same rule the browser fills with
B_NEW = ('var g=function(e){var t=e.getAttribute("d").match(/[MLlz]|-?[0-9.]+(?:e-?[0-9]+)?/g)||[],i=[],r=null,n="M",a=0,o=0,s=0;'
         'while(s<t.length){if(/[MLlz]/.test(t[s])){n=t[s++];if(n==="z"&&r){a=r[0][0];o=r[0][1]}continue}'
         'var l=+t[s],u=+t[s+1];s+=2;if(n==="l"){l+=a;u+=o}if(n==="M"){r=[];i.push(r);n="L"}a=l;o=u;r.push([l,u])}'
         'return i.map(function(e){var t=[1e9,1e9,-1e9,-1e9];e.forEach(function(e){t[0]=Math.min(t[0],e[0]);t[1]=Math.min(t[1],e[1]);t[2]=Math.max(t[2],e[0]);t[3]=Math.max(t[3],e[1])});return[e,t]})},'
         'h=function(e,t,i){var r=0;e.forEach(function(e){var n=e[0],a=e[1];if(t<a[0]||t>a[2]||i<a[1]||i>a[3]){return}'
         'for(var o=0,s=n.length-1;o<n.length;s=o++){var l=n[s],u=n[o],c=(u[0]-l[0])*(i-l[1])-(t-l[0])*(u[1]-l[1]);if(l[1]<=i){if(u[1]>i&&c>0){r++}}else if(u[1]<=i&&c<0){r--}}});return r!==0},'
         'y=g(e),m=l.map(function(e){return g(e[0])});'
         'for(var u=i.x;u<=i.x+i.width;u+=r){for(var c=i.y;c<=i.y+i.height;c+=r){for(var d=0;d<l.length;d++){'
         'if(h(m[d],(u-l[d][3])/l[d][1],(c-l[d][4])/l[d][2])){if(h(y,u,c)){a.push([u,c]);o+=u;s+=c}break}}}}')

FAN_OLD_START = 'var n=a("g",{class:"isg-gcl"},re),o=a("g",{class:"isg-gcl__f"},n),'
FAN_OLD_END = 'var p=a("a",{class:"isg-gpt isg-gpt--n"},n);'
FAN_NEW = 'var n=a("g",{class:"isg-gcl"},re),c=0,d=e.x.toFixed(1),f=e.y.toFixed(1);' + FAN_OLD_END
OPEN_OLD = ('n.addEventListener("mouseenter",function(){clearTimeout(c);if(re.lastChild!==n){re.appendChild(n)}n.classList.add("is-open")});'
            'n.addEventListener("mouseleave",function(){clearTimeout(c);c=setTimeout(function(){n.classList.remove("is-open")},450)})')
OPEN_NEW = 'p.addEventListener("mouseenter",function(){ie(e.gs,p)});p.addEventListener("mouseleave",function(){te()})'
TAP_OLD = ('if(t.classList.contains("isg-gpt--n")){Array.prototype.forEach.call(w.querySelectorAll(".isg-gcl.is-open"),function(e){if(e!==t.parentNode){e.classList.remove("is-open")}});'
           't.parentNode.classList.add("is-open");e.preventDefault();e.stopPropagation();return}')

def once(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:70])
    return s.replace(old, new)

s = pathlib.Path(sys.argv[1]).read_text(encoding='utf8')
s = once(s, 'c("clipPath",{id:"isg-gclip"})', 'c("clipPath",{id:"isg-gclip"+(k.no=(k.no||0)+1)})')
s = once(s, 'c("pattern",{id:"isg-ghatch",', 'c("pattern",{id:"isg-ghatch"+k.no,')
s = once(s, 'fill:"url(#isg-ghatch)"', 'fill:"url(#isg-ghatch"+k.no+")"')
s = once(s, '"clip-path":"url(#isg-gclip)"', '"clip-path":"url(#isg-gclip"+k.no+")"')
s = once(s, B_OLD, B_NEW)
i = s.index(FAN_OLD_START); j = s.index(FAN_OLD_END, i)
s = once(s, s[i:j + len(FAN_OLD_END)], FAN_NEW)
s = once(s, OPEN_OLD, OPEN_NEW)
s = once(s, TAP_OLD, '')
out = pathlib.Path(sys.argv[2]) / ('isg-water-%s.min.js' % hashlib.sha256(s.encode()).hexdigest()[:8])
out.write_text(s, encoding='utf8'); print(out, len(s))
