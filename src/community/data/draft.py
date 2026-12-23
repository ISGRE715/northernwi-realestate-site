"""Adds the survey sheet's own drafting to a lot file whose zones come from recorded survey maps: no-build hatching, landscape easement
dots, the wavy no-cutting lines, both edges of each road, a pipe at each lot corner. Run after near.py: draft.py {slug} {sheet line} ..."""
import json,sys,math,random
from shapely.geometry import Polygon,LineString,MultiLineString,Point,box
from shapely.ops import unary_union,linemerge
from shapely import affinity
slug,*sheet=sys.argv[1:];F='/root/northernwi-realestate-site/community/%s.json'%slug
d=json.load(open(F));pts=lambda a:list(zip(a[::2],a[1::2]));flat=lambda c:[round(v,1) for p in c for v in p]
geoms=lambda g:list(getattr(g,'geoms',[g]))
zone=lambda ks:unary_union([Polygon(pts(r)).buffer(.05) for l in d['lots'] for k,r in l['z'] if k in ks])
own=unary_union([Polygon(pts(l['r'])).buffer(.6) for l in d['lots']])
FT=.3048
# hatching: broken strokes at one steep angle, staggered row to row, the way the 2024 sheet draws it
nb=zone('VN');b=nb.bounds;c=((b[0]+b[2])/2,(b[1]+b[3])/2);R=900;L=[];gap=7.5;on,off=15,5
for i in range(int(-R/gap),int(R/gap)):
    x=c[0]+i*gap;y=c[1]-R+(i%3)*(on+off)/3
    while y<c[1]+R: L.append(LineString([(x,y),(x,y+on)]));y+=on+off
h=affinity.rotate(MultiLineString(L),12,origin=c).intersection(nb.buffer(-.4))
d['hatch']=[flat(q.coords) for q in geoms(h) if q.geom_type=='LineString' and q.length>2]
d['zone']=[flat(p.simplify(.3).exterior.coords[:-1]) for p in geoms(nb.buffer(.5).buffer(-.5)) if p.area>200]
# easement: even dots, nudged so no rows show
random.seed(35);E=zone('E');D=[];s=3.1
if not E.is_empty:
    x0,y0,x1,y1=E.bounds;y=y0;n=0
    while y<y1:
        x=x0+(n%2)*s/2
        while x<x1:
            p=(x+random.uniform(-.7,.7),y+random.uniform(-.7,.7))
            if E.buffer(-1).contains(Point(p)): D+=[round(p[0],1),round(p[1],1)]
            x+=s
        y+=s*.87;n+=1
d['dots']=D
d['ease']=[flat(p.simplify(.3).exterior.coords[:-1]) for p in geoms(E.buffer(.5).buffer(-.5))] if D else []
# no-cutting line: the building area's sides, 25 ft in from each side lot line
for l in d['lots']:
    l['w']=[];c=pts(l['c']);sides=[LineString(c[:2]),LineString(c[2:])]
    for k,r in l['z']:
        if k!='B': continue
        p=pts(r);p.append(p[0])
        for a,e in zip(p,p[1:]):
            m=Point((a[0]+e[0])/2,(a[1]+e[1])/2)
            if math.dist(a,e)>25 and any(abs(s.distance(m)-25*FT)<2.5 for s in sides): l['w'].append(flat([a,e]))
# roads: inside the lots, the 50 ft strip the surveys record; outside them, the county's centerline
strips=[];mid=[]
for l in d['lots']:
    lot=Polygon(pts(l['r'])).buffer(0);c=pts(l['c']);S=unary_union([LineString(c[:2]),LineString(c[2:])]).buffer(3)
    for k,r in l['z']:
        if k!='R': continue
        z=Polygon(pts(r)).buffer(.05);strips.append(z);front=lot.exterior.intersection(z.buffer(.5)).difference(S)
        front=max(geoms(linemerge(front) if front.geom_type!='LineString' else front),key=lambda g:g.length)
        for side in (1,-1):
            m=front.offset_curve(side*25*FT)
            if m.intersection(z).length>m.length*.7:
                q=list(m.coords);u=lambda a,e:((e[0]-a[0])/math.dist(a,e),(e[1]-a[1])/math.dist(a,e));f,g=u(q[1],q[0]),u(q[-2],q[-1])
                m=LineString([(q[0][0]+f[0]*9,q[0][1]+f[1]*9)]+q+[(q[-1][0]+g[0]*9,q[-1][1]+g[1]*9)]).intersection(z)
                mid+=[x for x in geoms(m) if x.length>4];break
# survey map 2342 puts the 50 ft road just outside its lots, along their front line
if slug=='bolder-pointe':
    f=[]
    for l in d['lots']:
        if l['s']=='2342': c=pts(l['c']);f+=[c[0],c[3]]
    z=[p for i,p in enumerate(f) if i==0 or math.dist(p,f[i-1])>2];line=LineString(z)
    m=max((line.offset_curve(q*25*FT) for q in(1,-1)),key=lambda g:-g.intersection(own).length);mid.append(m)
    strips.append(unary_union([m.buffer(25*FT,cap_style=2,join_style=2)]).difference(own).buffer(.3))
S=unary_union(strips).buffer(.6).buffer(-.5) if strips else Polygon()
rd=[LineString(pts(r[2])).simplify(.8) for r in d['roads']]
out=[x for q in rd for x in geoms(q.difference(own.buffer(1) if strips else Polygon())) if x.length>25]
# where a recorded strip runs beside the county's line, the strip is the road
if strips: out=[x for q in out for x in geoms(q.difference(S.difference(own).buffer(6))) if x.length>25]
def reach(q):   # a road that meets the plat runs right up to its line
    c=list(q.coords)
    for i,j in ((0,1),(-1,-2)):
        if strips and own.distance(Point(c[i]))<3:
            a,e=c[j],c[i];n=math.dist(a,e);c[i]=(e[0]+(e[0]-a[0])/n*14,e[1]+(e[1]-a[1])/n*14)
    return LineString(c)
wide=[reach(q) for q in out];J=[]
for q in out:
    for e in (q.coords[0],q.coords[-1]):
        t=min((Point(p) for m in mid for p in (m.coords[0],m.coords[-1])),key=lambda p:p.distance(Point(e)),default=None)
        if t is not None and 1<t.distance(Point(e))<30 and own.distance(Point(e))>3: J.append(LineString([e,(t.x,t.y)]))
out+=J
u=unary_union([S]+[q.buffer(25*FT,cap_style=2,join_style=1).difference(own) for q in wide+J]).buffer(4).buffer(-4).simplify(.3)
u=unary_union([g for g in geoms(u) if g.area>400])
# a strip's edge that is a lot line is already drawn, heavier
rim=unary_union([Polygon(pts(l['r'])).exterior for l in d['lots']]).buffer(1.5) if strips else Polygon()
E1=unary_union([g.exterior for g in geoms(u)]+[LineString(i.coords) for g in geoms(u) for i in g.interiors]).difference(rim)
E1=linemerge(E1) if E1.geom_type!='LineString' else E1
d['edge']=[flat(q.coords) for q in geoms(E1) if q.length>3]
M=linemerge(unary_union(mid+out)) if len(mid+out)>1 else (mid+out)[0]
d['center']=[flat(q.simplify(.3).coords) for q in geoms(M)]
# pipes: one at each corner two lots share
P=[]
for l in d['lots']:
    for q in pts(l['c']):
        if all(math.dist(q,o)>2.5 for o in P): P.append(q)
d['pipe']=flat(P)
if sheet: d['sheet']=sheet
json.dump(d,open(F,'w'),separators=(',',':'),ensure_ascii=False)
print({k:len(d[k]) for k in('hatch','dots','ease','edge','pipe','zone')},[len(l['w']) for l in d['lots']])
