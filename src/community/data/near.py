"""Adds two things to a community's lot file: near, the lines between the parcels around it, and each zone drawn a hair inside its lot (q), so its line never doubles the lot line."""
import json,sys
from geo import *
from shapely.geometry import Polygon,LineString,box
from shapely.ops import unary_union,linemerge
slug,src=sys.argv[1:];F='/root/northernwi-realestate-site/community/%s.json'%slug
d=json.load(open(F));P=Proj(*d['at']);pts=lambda a:list(zip(a[::2],a[1::2]))
flat=lambda c:[round(v,1) for p in c for v in p]
own=unary_union([Polygon(pts(l['r'])).buffer(0) for l in d['lots']]);mine={l['pid'] for l in d['lots']}
b=own.bounds;clip=box(b[0]-900,b[1]-700,b[2]+900,b[3]+700)
L=[]
for a,g in json.load(open(src)):
    if a['PARCELID'] in mine: continue
    for r in g: L.append(Polygon([P.f(p) for p in r]).buffer(0).simplify(.8).boundary)
u=unary_union(L).intersection(clip).difference(own.buffer(5))
# a line drawn twice a few metres apart is one line; what is cut off then reaches back to the line it met
from shapely.geometry import Point
from shapely.ops import nearest_points
keep=[];m=linemerge(u)
for q in sorted(getattr(m,'geoms',[m]),key=lambda q:-q.length):
    was=unary_union(keep) if keep else None
    if was is not None: q=q.difference(was.buffer(7))
    for w in getattr(q,'geoms',[q]):
        if w.geom_type!='LineString' or w.length<25: continue
        c=list(w.coords)
        for i in (0,-1):
            e=Point(c[i])
            for g in (was,own.boundary):
                if g is not None and e.distance(g)<14: n=nearest_points(e,g)[1].coords[0];c=[n]+c if i==0 else c+[n];break
        keep.append(LineString(c))
d['near']=[flat(q.simplify(1).coords) for q in keep]
for l in d['lots']:
    l['q']=[]
    for z in l['z']:
        k,r=z
        if k=='B':   # hair-thin spikes left by the setback cut go
            g=Polygon(pts(r)).buffer(0).buffer(-.8,join_style=2).buffer(.8,join_style=2);g=max(getattr(g,'geoms',[g]),key=lambda w:w.area);z[1]=flat(g.simplify(.5).exterior.coords[:-1]);continue
        if k=='R': continue   # the road's own strip: the road is already drawn
        q=Polygon(pts(r)).buffer(0).buffer(-1.8,join_style=2)
        for w in getattr(q,'geoms',[q]):
            if not w.is_empty and w.area>40: l['q'].append([k,flat(w.simplify(.3).exterior.coords[:-1])])
# side by side no-build zones read as one zone, with one line around it
Z=unary_union([Polygon(pts(r)).buffer(0) for l in d['lots'] for k,r in l['z'] if k in 'VN']).buffer(2.5,join_style=2).buffer(-4.5,join_style=2)
d['keep']=[flat(w.simplify(.6).exterior.coords[:-1]) for w in getattr(Z,'geoms',[Z]) if w.area>200]
json.dump(d,open(F,'w'),separators=(',',':'));print(len(d['near']),len(d['keep']),sum(len(l['q']) for l in d['lots']))
