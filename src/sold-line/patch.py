"""Main script: the sold line quotes the median sale to list, like the "Sale to list" tile above it.
The line used the mean, so one page showed 96% on top and 94% below for the same sales (Lake Superior, 2026-12-24).
python3 -I src/sold-line/patch.py js/isg-site-OLD.min.js   -> js/isg-site-{hash}.min.js"""
import sys,os,hashlib
p=sys.argv[1];s=open(p,encoding='utf8').read()
def sub(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a);s=s.replace(a,b)
sub('var m=f.length?f.reduce(function(t,e){return t+e},0)/f.length*100:0;','f.sort(function(t,e){return t-e});var m=f.length?(f.length%2?f[(f.length-1)/2]:(f[f.length/2-1]+f[f.length/2])/2)*100:0;')
sub('" Sold for "+Math.round(m)+"% of asking price on average."','" Typically sold for "+Math.round(m)+"% of asking price."')
o=os.path.join(os.path.dirname(p),'isg-site-'+hashlib.md5(s.encode()).hexdigest()[:8]+'.min.js')
open(o,'w',encoding='utf8').write(s);print(o,len(s))
