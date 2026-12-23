import json,sys
from shapely.geometry import Polygon
from shapely.ops import unary_union
o={}
for slug,join in(('telemark-village',190),('port-superior',150)):
    d=json.load(open('community/%s.json'%slug));U=unary_union([Polygon(list(zip(l['r'][::2],l['r'][1::2]))).buffer(0) for l in d['lots']])
    g=U.buffer(join).buffer(-join)
    if g.geom_type!='Polygon': g=U.convex_hull; print(slug,'hull')
    g=Polygon(g.exterior)
    ll=lambda p:[[round(d['at'][0]-y/d['k'][1],6),round(d['at'][1]+x/d['k'][0],6)] for x,y in p.exterior.coords]
    ring=g.buffer(18).simplify(6);out=g.simplify(4);o[slug]=dict(ring=ll(ring),outline=ll(out));print(slug,len(o[slug]['ring']),len(o[slug]['outline']),round(g.area/4046.86),'ac',ring.contains(U))
json.dump(o,open('rings.json','w'))
