# Our waterfront listings: the state's shoreline can stand up to 25 m off the county's lot lines, which leaves a lot on the water drawn short of it.
# The strip between the water and the parcels is water too, so the shore follows the lots. Run once over parcels/*.json, after pull.js. Needs shapely.
import json,glob
from shapely.geometry import Polygon,box
from shapely.ops import unary_union
def poly(r):
    p=Polygon(list(zip(r[::2],r[1::2]))); return p if p.is_valid else p.buffer(0)
for f in sorted(glob.glob('parcels/*.json')):
    d=json.load(open(f))
    if not d['water'] or d.get('shore'): continue
    # islands are rings inside rings, so rings combine by exclusive or
    W=Polygon()
    for r in sorted(d['water'],key=lambda r:-poly(r).area): W=W.symmetric_difference(poly(r))
    own=unary_union([poly(l['r']) for l in d['lots'] if l.get('own')]); far=own.distance(W)
    if not W.area or far>25: continue
    # some counties give the lake itself a parcel
    d['lots']=[l for l in d['lots'] if l.get('own') or poly(l['r']).intersection(W).area<.5*max(1,poly(l['r']).area)]
    land=unary_union([poly(l['r']) for l in d['lots']]).buffer(.3); xs=[v for r in d['water'] for v in r[::2]]; ys=[v for r in d['water'] for v in r[1::2]]
    strip=W.buffer(25).difference(land).difference(W).intersection(box(min(xs),min(ys),max(xs),max(ys)))
    strip=strip.difference(unary_union([Polygon(g.exterior) for g in getattr(W,'geoms',[W])])).buffer(-1).buffer(1)   # an island without a parcel stays an island
    new=W.union(strip).buffer(.4).buffer(-.4).simplify(.5)
    out=[]
    for g in getattr(new,'geoms',[new]):
        for r in [g.exterior,*g.interiors]:
            if Polygon(r).area>=120: out.append([round(v,1) for p in list(r.coords)[:-1] for v in p])
    print(f,d['waterName'],round(far,1),len(d['water']),'->',len(out),round(W.area),'->',round(new.area))
    d['water']=out; d['shore']=1; json.dump(d,open(f,'w'),separators=(',',':'),ensure_ascii=False)
