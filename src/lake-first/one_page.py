# Builds the parts that turn the new loading order on for lake pages and pages that show several lakes, and leave every other page as it was.
#   python3 src/lake-first/one_page.py {all, or keys like 2903700,pike-chain} {commit} {lake map file}   ->  src/lake-first/one-page/*.html and swaps.json
# window.ISG_LF is set on those pages only; every new part and every added line reads it first. Nothing old is removed.
# To let more pages in, change only the test in `gate`.
import sys,os,json
path,commit,depth=sys.argv[1:4]
R=os.path.dirname(os.path.abspath(__file__))+'/'
rd=lambda p:open(R+p).read().strip()
def sub(s,a,b):
    assert s.count(a)==1,(a,s.count(a)); return s.replace(a,b)
SPLIT="s=location.pathname.split('/');"
chains=sorted(c[1][4:-1] for c in json.load(open(R+'../depth/chains.json')))   # town/page
# ISG_LF: this page's record in lake-first/ (the lake's DNR number, or the last part of a chain page's address), "" where the new order is off
gate='<script id="isg-lf">/* Lake pages and pages that show several lakes: the page first, then the map (Alex 2026-12-24) */(function(){var p=location.pathname.split("/").filter(Boolean),m=p.length===2&&p[1].match("-([0-9]{5,})$"),c="%s".split(" ");var k=p[0]!=="wi"?"":m?m[1]:p.length===3&&c.indexOf(p[1]+"/"+p[2])>=0?p[2]:"";%swindow.ISG_LF=k;})();</script>'%(' '.join(chains),'' if path=='all' else 'if("%s".split(" ").indexOf(k)<0){k="";}'%path.replace(',',' '))
wait=sub(rd('../wait/isg-wait.html'),'<style id="isg-wait-css">','<style id="isg-wait-css" media="not all">')
wait=sub(wait,"*/\n(function(){","*/\n(function(){\n  if(!window.ISG_LF)return;")
css=sub(rd('../area-hold/isg-area-rest-css.html'),'<style id="isg-area-rest-css">','<style id="isg-area-rest-css" media="not all">')
flip='<script id="isg-lf-css">if(window.ISG_LF){["isg-wait-css","isg-area-rest-css"].forEach(function(i){document.getElementById(i).media="all";});}</script>'
first=sub(rd('isg-lake-first.html'),"if(!n){return;}","if(!n){return;}")
hold=sub(rd('../area-hold/isg-area-hold-2026-12-24e.html'),SPLIT+"if(",SPLIT+"if(!window.ISG_LF||")
hold=sub(hold,'id="isg-area-hold"','id="isg-area-hold-lf"')
early=rd('isg-lake-early.html')
early=sub(early,"if(!e||!load||","if(!window.ISG_LF||!e||!load||")
blocks={'1-before-prefit-css.html':gate+wait+css+flip,'2-before-area-hold.html':first+hold,'3-after-water-script.html':early}
J="js/isg-depth-47d055c1.js';"
HOLD=SPLIT+"if(s[1]!=='wi'||!s[2]||s.length<4){return;}"
EYE="if(col.querySelector('.isg-stats')){eye.disconnect();"
LOAD="window.addEventListener('load',function(){setTimeout(fit,300);});"
SHOW='setTimeout(show, Math.max(300, 2500 - t0));'
JUST="if(busy||!document.documentElement.classList.contains('isg-ready')||(document.fonts&&document.fonts.status==='loading'))return;"
swaps=[
 # phones: the words now show before the main script says ready, and the line setter waited for that, so the text stood ragged for a moment
 ['isg-justify-lines',JUST,"if(busy||!window.ISG_LF&&(!document.documentElement.classList.contains('isg-ready')||(document.fonts&&document.fonts.status==='loading')))return;"],
 ['isg-area-hold',HOLD,HOLD.replace("if(","if(window.ISG_LF||")],
 ['isg-prefit-js',SHOW,SHOW+' if (window.ISG_LF) window.__isgPrefit = show;'],
 ['isg-lake-fold',LOAD,LOAD+"if(window.ISG_LF)document.addEventListener('isg-fit',fit);"],
 ['isg-lake-fold',EYE,EYE+"var nt=window.ISG_LF&&col.querySelector('.isg-stats__note');if(nt)nt.textContent=nt.textContent.split(' Median sold prices.').join('');"],
 ['isg-depth',J,J+" if (window.ISG_LF) s.src = 'https://cdn.jsdelivr.net/gh/ISGRE715/northernwi-realestate-site@%s/js/%s';"%(commit,depth)],
]
os.makedirs(R+'one-page',exist_ok=True)
for k,v in blocks.items():
    assert '\\' not in v,k
    open(R+'one-page/'+k,'w').write(v)
json.dump(swaps,open(R+'one-page/swaps.json','w'),indent=1)
print({k:len(v) for k,v in blocks.items()})
