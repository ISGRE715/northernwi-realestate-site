"""The lot as drawn (f): its shape up to the roads that run over it, so no strip of it shows on the far side. lane.py {slug} [half width, m]"""
import json,sys
from shapely.geometry import Polygon,LineString
from shapely.ops import unary_union
slug=sys.argv[1];half=float(sys.argv[2]) if len(sys.argv)>2 else 8
F='/root/northernwi-realestate-site/community/%s.json'%slug
d=json.load(open(F));pts=lambda a:list(zip(a[::2],a[1::2]))
lane=unary_union([LineString(pts(r[2])).buffer(half) for r in d['roads'] if len(r[2])>=4]);cut=0
for l in d['lots']:
    l.pop('f',None);p=Polygon(pts(l['r'])).buffer(0);g=p.difference(lane)
    if g.is_empty: continue
    g=max(getattr(g,'geoms',[g]),key=lambda q:q.area)
    if p.area-g.area<1: continue
    if g.area<p.area*.5: print('kept whole',l['s'],l['n'],round(g.area/p.area,2)); continue
    l['f']=[round(v,1) for c in g.simplify(.2).exterior.coords[:-1] for v in c];cut+=1
json.dump(d,open(F,'w'),separators=(',',':'),ensure_ascii=False);print(slug,'cut',cut,'of',len(d['lots']))
