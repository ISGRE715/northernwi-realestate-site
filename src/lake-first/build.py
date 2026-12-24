# Lake pages: each lake's own record as a small script, so the words are written in the same turn as the title and buttons.
# Run from the repo root with the live water script and the folder holding its isg-waters-*.json files (the commit in ISG.water.base):
#   python3 src/lake-first/build.py js/isg-water-XXXXXXXX.min.js FOLDER
# 1. Writes lake-first/{DNR number}.js. Commit and push them.
# 2. python3 src/lake-first/build.py html COMMIT   writes the two page blocks that point at that commit.
# Run both again whenever the water script's data address changes. Until then a record with another data address is ignored and the page loads as it did before.
import glob,json,os,re,sys
HERE='src/lake-first/'
if sys.argv[1]!='html':
    base=re.findall(r'ISG\.water\.base="([^"]+)"',open(sys.argv[1]).read())[-1]; n=0
    chains=[c for c in json.load(open('src/depth/chains.json')) if 'chain' in c[0].lower()]   # as isgChainLink in src/depth/lake-map.js picks them
    os.makedirs('lake-first',exist_ok=True)
    for old in glob.glob('lake-first/*.js'): os.remove(old)
    for f in sorted(glob.glob(sys.argv[2]+'/isg-waters-*.json')):
        for path,rec in json.load(open(f)).items():
            m=re.fullmatch(r'/wi/[^/]+-([0-9]{5,})/',path)
            if m:
                open(f'lake-first/{m[1]}.js','w').write('window.__isgLakeRec='+json.dumps({'base':base,'path':path,'rec':rec,'up':next((c[:2] for c in chains if int(m[1]) in c[2]),None)},separators=(',',':'),ensure_ascii=False)+';\n'); n+=1
    print(n,'records for',base); sys.exit()
at='https://cdn.jsdelivr.net/gh/kj7dvj2k/northernwi-realestate-site@'+sys.argv[2]+'/lake-first/'
name="(location.pathname.match(new RegExp('^/wi/[^/]+-([0-9]{5,})/?$'))||[])[1]"
head='<script id="isg-lake-first">/* Lake pages (2026-12-24, Alex: the page first, never blank until all is in): the lake\'s own record is asked for at once, not after the whole page is read. Built by src/lake-first/build.py */(function(){var n='+name+';if(!n){return;}var s=document.createElement("script");s.src="'+at+'"+n+".js";document.head.appendChild(s);})();</script>'
early='<script id="isg-lake-early">/* If the record is not here yet, wait for it: it is a few KB and already on its way */(function(){var n='+name+''';if(n&&window.ISG&&ISG.water&&!window.__isgLakeRec){document.write('<scr'+'ipt src="'''+at+''''+n+'.js"></scr'+'ipt>');}})();</script>'''
early+='''<script id="isg-lake-words">/* The words are written in the same turn as the title and buttons, not after the rest of the page has built itself */(function(){var W=window.ISG&&ISG.water,R=window.__isgLakeRec,p='/'+location.pathname.split('/').filter(function(a){return a;}).join('/')+'/',e=W&&W.ix&&W.ix[p],load=W&&W.load;if(!e||!load||!R||R.base!==W.base||R.path!==p){return;}W.load=function(x){return x===e?Promise.resolve(R.rec):load(x);};document.addEventListener('DOMContentLoaded',function(){var h=document.querySelector('.isg-sec-hero');if(!W.ready||!h||!h.querySelector('.isg-heromap')||!h.querySelector('.isg-kicker')){return;}W.run();W.ready.then(function(){/* the line up to the lake's chain, written the same as isgChainLink in the lake map script, which then leaves it be */var t=document.querySelector('h1.cb-title'),b=t&&t.closest('.cbl__widget');if(R.up&&b&&!document.querySelector('.isg-upchain')){var q=document.createElement('p'),a=document.createElement('a');q.className='isg-upchain';q.style.cssText='margin:0 0 14px;font:400 16px/24px Roboto,sans-serif;color:#111';a.href=R.up[1];a.textContent=R.up[0];a.style.cssText='color:inherit;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px';q.appendChild(document.createTextNode('Part of the '));q.appendChild(a);b.parentNode.insertBefore(q,b.nextSibling);}window.__isgLakeTop=1;document.dispatchEvent(new Event('isg-fit'));document.dispatchEvent(new Event('isg-lake-words'));});});})();</script>'''
for f,t in (('isg-lake-first',head),('isg-lake-early',early)):
    assert '\\' not in t, f   # the site strips backslashes
    open(HERE+f+'.html','w').write(t)
