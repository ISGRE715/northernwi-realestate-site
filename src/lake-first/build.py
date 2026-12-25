# Lake pages: each lake's own record as a small script, so the words are written in the same turn as the title and buttons.
# Run from the repo root with the live water script and the folder holding its isg-waters-*.json files (the commit in ISG.water.base):
#   python3 src/lake-first/build.py js/isg-water-XXXXXXXX.min.js FOLDER
# 1. Writes lake-first/{DNR number}.js. Commit and push them.
# 2. python3 src/lake-first/build.py html COMMIT   writes the two page blocks that point at that commit.
# Run both again whenever the water script's data address changes. Until then a record with another data address is ignored and the page loads as it did before.
import glob,json,os,re,sys
HERE='src/lake-first/'
def shape(rec,path):
    chain=rec.get('kind')=='chain'
    # phones: how tall the lake is for its width, so the map box gets its height with the words, not once the lake map script and the lake's file are in
    # (2026-12-24, Google's phone test: words at about 7 s, 3 s of it that wait). Same sum as rings() and least() in src/depth/lake-map.js, and only where that script uses it: a lake file with roads
    m=rec.get('map') or {}
    if not m.get('pj') or not m.get('mb') or not (os.path.exists('depth/chain-'+path.split('/')[-2]+'.json') if chain else any(json.load(open(f)).get('road') for f in {f'depth/{b[1]}.json' for b in m['mb']} if os.path.exists(f))): return None
    X=[];Y=[]
    for b in m['mb']:
        for t in b[3].split('M')[1:]:
            n=[float(v) for v in re.split(r'[ ,]+',re.sub('[lz]',' ',t).replace('-',' -').strip())]; x=y=0
            for i in range(0,len(n)-1,2): x+=n[i]; y+=n[i+1]; X.append(x); Y.append(y)
    return (max(Y)-min(Y))/(max(X)-min(X))
if sys.argv[1]!='html':
    base=re.findall(r'ISG\.water\.base="([^"]+)"',open(sys.argv[1]).read())[-1]; n=0
    chains=[c for c in json.load(open('src/depth/chains.json')) if 'chain' in c[0].lower()]   # as isgChainLink in src/depth/lake-map.js picks them
    os.makedirs('lake-first',exist_ok=True)
    for old in glob.glob('lake-first/*.js'): os.remove(old)
    for f in sorted(glob.glob(sys.argv[2]+'/isg-waters-*.json')):
        for path,rec in json.load(open(f)).items():
            m=re.fullmatch(r'/wi/[^/]+-([0-9]{5,})/',path); chain=rec.get('kind')=='chain'
            if m or chain:   # a page that shows several lakes together is kept under the last part of its address
                key=m[1] if m else path.split('/')[-2]
                open(f'lake-first/{key}.js','w').write('window.__isgLakeRec='+json.dumps({'base':base,'path':path,'rec':rec,'up':next((c[:2] for c in chains if m and int(m[1]) in c[2]),None),**({'r':r} if (r:=shape(rec,path)) else {}),**({'c':1} if chain else {})},separators=(',',':'),ensure_ascii=False)+';\n'); n+=1
    print(n,'records for',base); sys.exit()
at='https://cdn.jsdelivr.net/gh/ISGRE715/northernwi-realestate-site@'+sys.argv[2]+'/lake-first/'
name="window.ISG_LF"   # the record of this page, set by the first block (one_page.py)
head='<script id="isg-lake-first">/* Lake pages (2026-12-24, Alex: the page first, never blank until all is in): the lake\'s own record is asked for at once, not after the whole page is read. Built by src/lake-first/build.py */(function(){var n='+name+';if(!n){return;}/* pages that show several lakes leave out the data line; the lake map script says so later */if(isNaN(n)){var c=document.createElement("style");c.textContent=".isg-wsrc{display:none!important}";document.head.appendChild(c);}var s=document.createElement("script");s.src="'+at+'"+n+".js";document.head.appendChild(s);})();</script>'
early='<script id="isg-lake-early">/* If the record is not here yet, wait for it: it is a few KB and already on its way */(function(){var n='+name+''';if(n&&window.ISG&&ISG.water&&!window.__isgLakeRec){document.write('<scr'+'ipt src="'''+at+''''+n+'.js"></scr'+'ipt>');}})();</script>'''
early+='''<script id="isg-lake-words">/* The words are written in the same turn as the title and buttons, not after the rest of the page has built itself */(function(){var W=window.ISG&&ISG.water,R=window.__isgLakeRec,p='/'+location.pathname.split('/').filter(function(a){return a;}).join('/')+'/',e=W&&W.ix&&W.ix[p],load=W&&W.load;if(!e||!load||!R||R.base!==W.base||R.path!==p){return;}W.load=function(x){return x===e?Promise.resolve(R.rec):load(x);};document.addEventListener('DOMContentLoaded',function(){var h=document.querySelector('.isg-sec-hero');if(!W.ready||!h||!h.querySelector('.isg-heromap')||!h.querySelector('.isg-kicker')){return;}W.run();W.ready.then(function(){/* phones: the map box gets its height now, as least() in the lake map script would give it */var g=document.querySelector('#isg-sec-hero .isg-wmap > svg');if(g&&R.r&&!g.__isgSized){g.__isgLeast=function(w){return Math.round(R.c?Math.max(w*.72,Math.min(w*1.2,w*R.r/1.3)):Math.max(w*.5,Math.min(Math.max(w*.74,340),w*R.r/1.75)));};g.__isgSized=1;}/* the line up to the lake's chain, written the same as isgChainLink in the lake map script, which then leaves it be */var t=document.querySelector('h1.cb-title'),b=t&&t.closest('.cbl__widget');if(R.up&&b&&!document.querySelector('.isg-upchain')){var q=document.createElement('p'),a=document.createElement('a');q.className='isg-upchain';q.style.cssText='margin:0 0 14px;font:400 16px/24px Roboto,sans-serif;color:#111';a.href=R.up[1];a.textContent=R.up[0];a.style.cssText='color:inherit;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px';q.appendChild(document.createTextNode('Part of the '));q.appendChild(a);b.parentNode.insertBefore(q,b.nextSibling);}window.__isgLakeTop=1;document.dispatchEvent(new Event('isg-fit'));document.dispatchEvent(new Event('isg-lake-words'));});});})();</script>'''
for f,t in (('isg-lake-first',head),('isg-lake-early',early)):
    assert '\\' not in t, f   # the site strips backslashes
    open(HERE+f+'.html','w').write(t)
