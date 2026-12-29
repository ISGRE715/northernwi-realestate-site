import json,glob,collections,sys
recs={}
for f in glob.glob('isg-waters-*.json'):
    for k,v in json.load(open(f)).items():
        if isinstance(v,dict) and v.get('wbic'): recs[str(v['wbic'])]=v
d=json.load(open('water-names/water-pages.json'))
def fishlist(fx):
    out=[]
    for k in ('A','C','P'):
        for s in fx.get(k,[]):
            if s not in out: out.append(s)
    out=[s if s in('Walleye',) else s for s in out]
    return out
D={};miss=collections.Counter()
for w,(path,name) in d.items():
    r=recs[w]; f=r['facts'].get(w) or next(iter(r['facts'].values()),{})
    place=('near '+r['towns'][0]) if r['towns'] else ('in '+r['counties'][0]+' County')
    parts=[f"{r['acres']:,} acres"]
    if f.get('d'): parts.append(f"{f['d']} ft max depth")
    else: miss['depth']+=1
    fl=fishlist(f.get('fish',{}))
    fl=[x if x=='Panfish' else x[0].lower()+x[1:] if x[0].isupper() and x not in ('Walleye',) else x for x in fl]
    fl=[x.lower() for x in fl]
    if not fl: miss['fish']+=1
    txt=f"Lakefront listings and recent sold prices on {name} {place}. Lake facts: "+", ".join(parts)
    if fl:
        k=3
        while k>0:
            fs=fl[:k]; fstr=fs[0] if len(fs)==1 else ", ".join(fs[:-1])+" and "+fs[-1]
            t=txt+f", {fstr}."
            if len(t)<=155: break
            k-=1
        txt=t if k>0 else txt+"."
    else: txt+="."
    D[path]=txt
c=collections.Counter(D.values())
L=sorted(len(t) for t in D.values())
print(miss, 'dups',sum(1 for v in c.values() if v>1),'len min/max',L[0],L[-1],'over155',sum(1 for x in L if x>155))
for p in ['/wi/minong-flowage-2692900/','/wi/long-lake-2767100/','/wi/yellow-lake-2675200/']: print(D[p],len(D[p]))
import random;random.seed(1)
for p in random.sample(list(D),4): print(D[p])
json.dump(D,open('/home/claude/seo/lake_desc.json','w'),ensure_ascii=False)
