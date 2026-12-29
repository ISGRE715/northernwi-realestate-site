"""Writes each condominium unit's own outline into community/{place}.json as ur {tax id: ring}, metres in the file's own frame.
python3 -I src/lot-card/units.py FOLDER   (FOLDER holds the county parcel pulls ps.json, tm.json and lw.json)
A building whose units the county draws as one shape for all of them (Telemark Condominiums, Lakewoods Villages) gets none."""
import json,sys,os
FILES={'port-superior':'ps','telemark-village':'tm','lakewoods':'lw'}
def area(p): return abs(sum(p[i-1][0]*p[i][1]-p[i][0]*p[i-1][1] for i in range(len(p))))/2
for slug,key in FILES.items():
    f=f'community/{slug}.json';d=json.load(open(f));raw={}
    for A,g in json.load(open(os.path.join(sys.argv[1],key+'.json'))):
        if not g: continue
        p=max(([((q[0]-d['at'][1])*d['k'][0],(d['at'][0]-q[1])*d['k'][1]) for q in r] for r in g if len(r)>3),key=area)
        raw[A['PARCELID'].strip()]=p[:-1] if p[0]==p[-1] else p
    n=0
    for l in d['lots']:
        l.pop('ur',None);u=l.get('u')
        if not u or any(k not in raw for k in u): continue
        rs=[raw[k] for k in u];xs=[q[0] for r in rs for q in r];ys=[q[1] for r in rs for q in r]
        # the same shape for every unit is the building, not the unit
        c={(round(min(q[0] for q in r)),round(min(q[1] for q in r))) for r in rs}
        if len(u)>1 and len(c)<=2 and len(u)>2: continue
        l['ur']={k:[round(v,1) for q in raw[k] for v in q] for k in u};n+=len(u)
    json.dump(d,open(f,'w'),separators=(',',':'),ensure_ascii=False)
    print(slug,'units drawn',n,'of',sum(len(l.get('u') or {}) for l in d['lots']),{l['s'] for l in d['lots'] if l.get('u') and not l.get('ur')})
