# The ISG grid loading icon -> src/wait/isg-wait.html (one Head box block). Run from the repo root: python3 src/wait/build.py [1|2|3|4]
# 1 the letters ripple, 2 the logo draws itself, 3 line by line, 4 (default, Alex 2026-12-24: "all of the vertical lines fading in. all of the horizontal lines fading in and then all the letters fading in, and then reverse, then forward so on"). The letters are the outlines of the site's own grid logo (grid-letters.txt), never redrawn.
import json,sys
KIND=int(sys.argv[1]) if len(sys.argv)>1 else 4
P=[l.strip() for l in open('src/wait/grid-letters.txt') if l.strip()]
assert len(P)==15 and KIND in (1,2,3,4)
svg='<svg viewBox="0 0 3000 1952" aria-hidden="true"><g fill="#0c0f24">'
svg+=''.join(f'<rect style="--k:isgWu" x="{x}" y="0" width="24" height="1952"/>' for x in (587.5,1187.5,1787.5,2387.5))
svg+=''.join(f'<rect style="--k:isgWh" x="0" y="{y}" width="3000" height="24"/>' for y in (651.5,1299.5))
svg+=''.join(f'<path style="--d:{i//5+i%5};--r:{i//5};--p:isgWp{i}" d="{d}"/>' for i,d in enumerate(P))+'</g></svg>'
# Motion 4, seconds: each group [starts coming in, is in, starts going out, is out]. The way out is the way in played backwards; every fade eases at both
# ends and starts before the last one is done, and the logo rests a moment when full and when empty, so the loop has no hard turn (Alex 2026-12-24:
# "cadence is a little weird, especially at the end of the loop. make it look really premium")
# 4:27 PM: "the time it spends being totally gone is too short. and the time fully lettered feels slightly too long": empty 0.2 -> 0.6 s, full 0.6 -> 0.4 s
# 5:28 PM, on Lake Millicent live: "have the animation start as the full logo. in this case it basically flashed by": the round starts at the full logo, which
# comes up at once (0.2 s fade) and holds while it does, so a short wait shows the whole logo
T,GROUPS=4.6,{'isgWv':(1.4,2.2,2.8,3.6),'isgWz':(.95,1.75,3.25,4.05),'isgWl':(.4,1.3,3.7,4.6)}   # each: starts going out, is out, starts coming in, is in
def fade(n,t):
    a,b,c,d=[f'{x/T*100:.2f}'.rstrip('0').rstrip('.')+'%' for x in t]
    return f'@keyframes {n}{{0%,{a}{{opacity:1}}{b},{c}{{opacity:0}}{d},100%{{opacity:1}}}}'.replace('100%,100%','100%')
LOOP='.isg-wait rect,.isg-wait path{animation:isgWl '+str(T)+'s cubic-bezier(.42,0,.58,1) .2s infinite both}.isg-wait rect[height="1952"]{animation-name:isgWv}.isg-wait rect[width="3000"]{animation-name:isgWz}'+''.join(fade(n,t) for n,t in GROUPS.items())
MOVE={1:'.isg-wait path{animation:isgWw 1.8s ease-in-out infinite;animation-delay:calc(var(--d)*.11s);opacity:.16}.isg-wait rect{opacity:.3}@keyframes isgWw{0%,55%,100%{opacity:.16}22%{opacity:1}}',
2:'.isg-wait rect{transform-box:fill-box;transform-origin:center;animation:var(--k) 3s cubic-bezier(.6,0,.2,1) infinite}.isg-wait path{opacity:0;animation:var(--p) 3s linear infinite}@keyframes isgWh{0%{transform:scaleX(0);opacity:1}24%,82%{transform:scaleX(1);opacity:1}96%,100%{transform:scaleX(1);opacity:0}}@keyframes isgWu{0%{transform:scaleY(0);opacity:1}24%,82%{transform:scaleY(1);opacity:1}96%,100%{transform:scaleY(1);opacity:0}}'+''.join(f'@keyframes isgWp{i}{{0%,{22+i*2}%{{opacity:0}}{29+i*2}%,82%{{opacity:1}}94%,100%{{opacity:0}}}}' for i in range(15)),
3:'.isg-wait rect{opacity:.3}.isg-wait path{animation:isgWr 2.4s ease-in-out infinite;animation-delay:calc(var(--r)*.3s);opacity:.16}@keyframes isgWr{0%,70%,100%{opacity:.16}18%,42%{opacity:1}}',
4:LOOP}
out=open('src/wait/isg-wait.src.html').read().replace('/*MOVE*/',MOVE[KIND]).replace('/*SVG*/',json.dumps(svg))
assert '\\' not in out.replace('\\"',''),'backslash'
out=out.replace(json.dumps(svg),"'"+svg+"'")
assert '\\' not in out
open('src/wait/isg-wait.html','w').write(out); print('isg-wait.html',len(out),'kind',KIND)
