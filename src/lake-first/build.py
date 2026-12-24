# Lake pages: the lake's own data is asked for at the top of the page, and its words are written as soon as the page's own scripts are ready.
# Run from the repo root with the live water file: python3 src/lake-first/build.py js/isg-water-XXXXXXXX.min.js
# Writes isg-lake-first.html (Head box, first) and isg-lake-early.html (Body box, right after the water script). Run again whenever the water script changes:
# with another data address the head part is ignored and the page loads as it did before.
import json,re,subprocess,sys
w=open(sys.argv[1]).read()
base=re.findall(r'ISG\.water\.base="([^"]+)"',w)[-1]
node='var window={},I=window.ISG={water:{}};var out={};var src=require("fs").readFileSync(process.argv[1],"utf8");var ISG={water:{index:function(a){a.forEach(function(e){var m=/^\\/wi\\/[^\\/]+-([0-9]{5,})\\/$/.exec(e[0]);if(m)(out[e[8]]=out[e[8]]||[]).push(m[1]);});}}};src.split("ISG.water.index(").slice(1).forEach(function(p){var d=0,q=0,i=0;for(;i<p.length;i++){var c=p[i];if(q){if(c==="\\\\")i++;else if(c==="\\"")q=0;}else if(c==="\\"")q=1;else if(c==="["||c==="{")d++;else if(c==="]"||c==="}"){d--;if(!d)break;}}ISG.water.index(eval("("+p.slice(0,i+1)+")"));});console.log(JSON.stringify(out))'
by=json.loads(subprocess.check_output(['node','-e',node,sys.argv[1]]))
table=json.dumps({k:' '.join(v) for k,v in sorted(by.items())},separators=(',',':'))
head='<script id="isg-lake-first">/* Lake pages (2026-12-24, Alex: the page first, never blank until all is in): the lake\'s data is asked for at once, not after the whole page is read. Built by src/lake-first/build.py */(function(){var s=location.pathname.split("/"),w=s[1]==="wi"&&s.length===4&&s[2].split("-").pop();if(!w||!window.fetch){return;}var B='+json.dumps(base)+',T='+table+',k=Object.keys(T).filter(function(c){return (" "+T[c]+" ").indexOf(" "+w+" ")>=0;})[0];if(!k){return;}var r=fetch(B+"isg-waters-"+k+".json").then(function(a){return a.json();});r.catch(function(){});window.__isgLakeRec={base:B,all:r};})();</script>'
early='''<script id="isg-lake-early">/* Lake pages (2026-12-24): the words are written in the same turn as the title and buttons, not after the rest of the page has built itself */(function(){var W=window.ISG&&ISG.water,R=window.__isgLakeRec,p='/'+location.pathname.split('/').filter(function(a){return a;}).join('/')+'/',e=W&&W.ix&&W.ix[p],load=W&&W.load;if(!e||!load||!R||R.base!==W.base){return;}W.load=function(x){return x===e?R.all.then(function(a){return a[e[0]]||load(e);}).catch(function(){return load(e);}):load(x);};document.addEventListener('DOMContentLoaded',function(){var h=document.querySelector('.isg-sec-hero');if(h&&h.querySelector('.isg-heromap')&&h.querySelector('.isg-kicker')){W.run();}});})();</script>'''
for f,t in (('isg-lake-first',head),('isg-lake-early',early)):
    assert '\\' not in t, f   # the site strips backslashes
    open(f'src/lake-first/{f}.html','w').write(t)
print(base,len(head),{k:len(v) for k,v in by.items()})
