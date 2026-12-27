"""Writes js/isg-buyers-{hash}.min.js: the page's own code (base-66b50b5b.min.js, live before this) with the full screen map put into it.
The page's readable source is not in this repo, so each change to it is an exact text swap that must be found the stated number of times.
Needs terser (npx). The hash is the site's usual djb2-xor of the text."""
import json,os,re,subprocess
here=os.path.dirname(os.path.abspath(__file__));root=os.path.dirname(os.path.dirname(here))
MAPBAR='https://cdn.jsdelivr.net/gh/ISGRE715/northernwi-realestate-site@160484aca3773214562836e8203b3f96f0906a3d/js/isg-mapbar-0434895f.js'
rd=lambda n:open(os.path.join(here,n),encoding='utf-8').read()
# the frame's look is the town maps' own (src/town-map-fs/isg-tmfs.css): only its .cmf rules, none of the page's map or filter box
frame=[l.strip() for l in rd('frame.css').splitlines() if re.match(r'\.cmf|@keyframes cmfin|html\.isg-mapfs|@media',l.strip()) and 'tmf-on' not in l and 'maplegend' not in l and 'isg-maplist-map' not in l]
mine=[l.strip() for l in rd('fs.css').splitlines() if l.strip() and not l.strip().startswith('/*')]
fs=rd('fs.js').replace("'__CSS__'",json.dumps(''.join(frame+mine))).replace('__MAPBAR__',MAPBAR)
s=rd('base-66b50b5b.min.js')
def swap(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
swap('K=function(e){return t.querySelector(e)}','K=function(e){return t.querySelector(e)||(e===".isgb-mapbox"?document.querySelector(e):null)}')
swap('history.replaceState(null,""','history.replaceState(history.state,""')
swap('window.matchMedia("(hover: hover)").matches','!BF.on&&window.matchMedia("(hover: hover)").matches')
swap('if(window.ISG.popFit)window.ISG.popFit(Ht,ae)','if(BF.on)BF.card();else if(window.ISG.popFit)window.ISG.popFit(Ht,ae)')
swap('t.addEventListener("mouseenter",function(){if(n())r()})','t.__l=e;t.__open=r;t.addEventListener("mouseenter",function(){if(n())r()})')
swap('Ht.fitBounds(t,{padding:50','BF.fit(t,{padding:50')
swap('Ht.fitBounds(u,{padding:30,maxZoom:10.5,duration:0})}}','BF.fit(u,{padding:30,maxZoom:10.5,duration:0})}BF.sort()}')
swap('i.addEventListener("click",function(e){e.stopPropagation();V.place=t.k;','i.__k=t.k;i.__n=e;i.addEventListener("click",function(e){e.stopPropagation();if(BF.on)return BF.pick(t.k,Ht.project(t.c));V.place=t.k;')
swap('i=e&&e.properties.k;if(i&&o[i]&&R(i)){V.place','i=e&&e.properties.k;if(!BF.on&&i&&o[i]&&R(i)){V.place')
swap('Dt=1;le()})}else le()','Dt=1;le();BF.made()})}else le()')
swap('function de(t){V.map=t',fs+'\nfunction de(t){V.map=t')
swap('/home-valuation/','/evaluation/',1)  # the seller box's link went to a page that doesn't exist
# the map library was asked for once per early redraw; a second copy arriving broke the first one's map (no fit, no full screen), seen on /our-sales/ first loads
swap('function Ut(t){if(window.mapboxgl)return t();','function Ut(t){if(window.mapboxgl&&!Ut.q)return t();if(Ut.q){Ut.q.push(t);return}Ut.q=[t];')
swap('e.onload=t;document.head.appendChild(e)}var Dt=0','e.onload=function(){var q=Ut.q;Ut.q=0;q.forEach(function(f){f()})};document.head.appendChild(e)}var Dt=0')
swap('container:K(".isgb-mapbox")','container:BF.box(K(".isgb-mapbox"))')
# a map whose last picture tile failed never said it had loaded, so it stayed empty: one more redraw lets it
swap('Ht.on("load",function(){Ht.addSource("isgb-z"','Ht.on("error",function(){if(!Dt)setTimeout(function(){Ht.triggerRepaint()},300)});Ht.on("load",function(){Ht.addSource("isgb-z"')
tmp='/tmp/isg-buyers-full.js';open(tmp,'w',encoding='utf-8').write(s)
out=subprocess.run(['npx','--yes','terser',tmp,'--compress','--mangle','reserved=[]'],capture_output=True,text=True,check=True).stdout.strip()
h=5381
for c in out: h=((h*33)^ord(c))&0xffffffff
p=root+'/js/isg-buyers-%08x.min.js'%h
open(p,'w',encoding='utf-8').write(out);print(p,len(out))
