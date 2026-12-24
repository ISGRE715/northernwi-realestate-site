#!/usr/bin/env python3
"""Lake Superior page map: a number (homes at one spot) splits into one dot per home when pointed at; each dot opens the normal card of its home.
Alex 2026-12-24 5:14 PM CT: "two dots when hovered. make them splt or somrthing". Turned down the same day: a short list card, two cards side by side,
one card with arrows, price tags, a full list. The number comes back once the pointer has left and the card is gone.
Run after patch.py: python3 patch_split.py IN.js OUT_DIR (each string found once, or it stops)."""
import hashlib, pathlib, sys
def once(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:70]); return s.replace(old, new)
s = pathlib.Path(sys.argv[1]).read_text(encoding='utf8')
# r = screen px per map unit; two dots sit 24 px apart, three or more on a ring with 22 px between neighbours; west to east, left to right
s = once(s, 'p.addEventListener("mouseenter",function(){ie(e.gs,p)});p.addEventListener("mouseleave",function(){te()})',
  'var g=i<3?12:Math.max(14,11/Math.sin(Math.PI/i)),z=(g+11)/r,q=i<3?11/r:z,v=a("rect",{class:"isg-gcl__h",fill:"transparent",x:e.x-z,y:e.y-q,width:2*z,height:2*q},n),k=0;'
  'var b=e.gs.slice().sort(function(e,t){return e[0]-t[0]}).map(function(t,o){var s=i<3?(o?0:Math.PI):Math.PI+o*2*Math.PI/i,l=a("g",{class:"isg-gcl__m"},n);'
  'l.style.setProperty("--x",(Math.cos(s)*g/r).toFixed(2)+"px");l.style.setProperty("--y",(Math.sin(s)*g/r).toFixed(2)+"px");return u(t,e.x,e.y,l)});'
  'var y=function(e){clearTimeout(k);n.classList.toggle("is-open",e)},m=function(){clearTimeout(k);k=setTimeout(function(){if(Z&&Z.classList.contains("is-on")&&e.gs.indexOf(O)>-1){m();return}y(false)},260)};'
  'n.insertBefore(v,n.firstChild);n.addEventListener("mouseenter",function(){y(true)});n.addEventListener("mouseleave",m);n.addEventListener("focusin",function(){y(true)});n.addEventListener("focusout",m)')
# the card stands clear of all the dots, not just the one pointed at, so the next dot is always free and the card holds still between them
s = once(s, 'h=g?g.querySelector(".isg-gcl__f circle"):null', 'h=g?g.querySelector(".isg-gcl__h"):null')
s = once(s, '.isg-gpt:hover .isg-gpt__c,.isg-gpt.is-on .isg-gpt__c{fill:#ffffff}',
  '.isg-gpt:hover .isg-gpt__c,.isg-gpt.is-on .isg-gpt__c{fill:#ffffff}'
  '.isg-gcl__h{fill:transparent;pointer-events:none}.isg-gcl.is-open .isg-gcl__h{pointer-events:all}'
  '.isg-gcl__m{opacity:0;pointer-events:none;transition:transform .24s cubic-bezier(.2,.7,.2,1),opacity .1s}'
  '.isg-gcl.is-open .isg-gcl__m{opacity:1;pointer-events:auto;transform:translate(var(--x),var(--y))}'
  '.isg-gcl .isg-gpt--n{transition:opacity .1s .12s}.isg-gcl.is-open .isg-gpt--n{opacity:0;pointer-events:none;transition:opacity .08s}'
  # on dark water the near black of a pointed-at dot would vanish, so here it grows and keeps its color
  '.isg-gcl .isg-gcl__m .isg-gpt.isg-gpt>.isg-gpt__d{transition:transform .12s}.isg-gcl .isg-gcl__m .isg-gpt.isg-gpt:is(:hover,.is-on)>.isg-gpt__d{fill:var(--isg-bub,#EF9F27);transform:scale(1.75)}'
  '.isg-gcl .isg-gcl__m .isg-gpt.isg-gpt.is-held:is(:hover,.is-on)>.isg-gpt__d{fill:var(--isg-bub-held,#283362)}'
  '@media (prefers-reduced-motion:reduce){.isg-gcl__m,.isg-gcl .isg-gpt--n{transition:none !important}}')
# a tap on the number splits it too, never the old list
s = once(s, 't.classList.add("is-on");ie(t.__gs,t);', 'if(t.__gs.length>1){t.parentNode.classList.add("is-open")}else{t.classList.add("is-on");ie(t.__gs,t)}')
# How far down the map sits: it reads where the water ends under the text box. An inlet on the Minnesota shore 1 to 3 units long counted as the
# Wisconsin shore, and at about half of all window widths a reading landed on one and pushed the whole map down by a third of the screen
# (Alex 2026-12-24, 5:30 PM CT: "why is there so much goddamn space ... It was tighter earlier"). Now water must run on for more than 7 units first.
s = once(s, 'var p=function(e){var t=false;for(var i=-11;i<270;i+=1){var r=f(e,i);if(r){t=true}else if(t){return i}}return null}',
  'var p=function(e){var t=0;for(var i=-11;i<270;i+=1){if(f(e,i)){t++}else if(t>7){return i}else{t=0}}return null}')
out = pathlib.Path(sys.argv[2]) / ('isg-water-%s.min.js' % hashlib.sha256(s.encode()).hexdigest()[:8])
out.write_text(s, encoding='utf8'); print(out, len(s))
