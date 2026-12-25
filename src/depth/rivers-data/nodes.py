import json,numpy as np,shapely,collections
from shapely.geometry import LineString,Polygon
from shapely.ops import linemerge
H=json.load(open('hyd.json'));L=collections.defaultdict(list);N={}
for n,w,o,h,ps in H['L'].values():
    if not n or 'nnamed' in n: continue
    N[w]=n
    for p in ps:
        if len(p)>3:L[w].append(LineString(np.reshape(p,(-1,2))))
print(list(H['P'].items())[0][1][:2]); 
bk=collections.defaultdict(list)
for n,w,rs in H['P'].values():
    if w in L:
        g=Polygon()
        for r in sorted((Polygon(np.reshape(r,(-1,2))).buffer(0) for r in rs if len(r)>7),key=lambda q:-q.area):g=g.symmetric_difference(r)
        bk[w].append(g)
out=[]
for w,ls in L.items():
    m=linemerge(ls);b=shapely.unary_union(bk[w]) if bk[w] else None
    ed=b.boundary if b is not None and not b.is_empty else None
    if ed is not None: shapely.prepare(b);tr=shapely.STRtree(list(getattr(ed,'geoms',[ed])))
    for g in getattr(m,'geoms',[m]):
        for s in np.arange(0,g.length,4000):
            t=np.arange(s,min(g.length,s+4000)+.1,25)
            P=shapely.line_interpolate_point(g,t);xy=shapely.get_coordinates(P)
            hw=np.zeros(len(P))
            if ed is not None:
                i=shapely.contains(b,P)
                if i.any(): hw[i]=shapely.distance(P[i],ed)
            if len(xy)>2:out.append([w,[int(v) for a,h in zip(xy,hw) for v in(round(a[0]),round(a[1]),round(min(h,250)))]])
print(len(out),sum(len(o[1])//3 for o in out));json.dump(out,open('nodes.json','w'),separators=(',',':'))
