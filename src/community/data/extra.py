"""More buildings and golf holes for finished lot files. python3 extra.py {county raw json} {key} {slug} [golf text file "course name"]
Run after everything else. bld2: every building the county maps in the drawn area that is not already in bld (bld stays as it is: the lot
cards and names read it). golf: fairways f, greens g, bunkers b, ponds w, traced by OpenStreetMap (credit line required on the map)."""
import json,sys,os
from shapely.geometry import Polygon,Point,box
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from geo import *
raw,key,slug=sys.argv[1:4]
B0=(-91.12,46.2) if slug=='lakewoods' else (-90.85,46.81)   # where a course's text file starts counting
f='/root/northernwi-realestate-site/community/'+slug+'.json';D=json.load(open(f));P=Proj(*D['at'])
xy=[(r[2][i],r[2][i+1]) for r in D['roads'] for i in range(0,len(r[2]),2)];clip=box(min(p[0] for p in xy),min(p[1] for p in xy),max(p[0] for p in xy),max(p[1] for p in xy))
flat=lambda c:[round(v*10)/10 for p in c for v in p]
have=[Polygon(list(zip(b[::2],b[1::2]))).buffer(0) for b in D['bld']]
from shapely.strtree import STRtree
T=STRtree(have);o=[]
for a,g in json.load(open(raw))['L'][key].get('2',[]):
    if a.get('status')=='demolished' or not g: continue
    p=Polygon([P.f(q) for q in g[0]]).buffer(0)
    if p.area<25 or not p.within(clip) or p.geom_type!='Polygon': continue
    c=p.representative_point()
    if any(have[i].buffer(.5).contains(c) for i in T.query(c)): continue
    o.append(flat(p.simplify(.7).exterior.coords[:-1]))
D['bld2']=o
if len(sys.argv)>4:
    G={}
    for l in open(sys.argv[4]):
        k,r=l.strip().split(':');x=y=0;p=[]
        for q in r.split(): a,b=map(int,q.split(','));x+=a;y+=b;p.append(P.f((B0[0]+x/1e5,B0[1]+y/1e5)))
        q=Polygon(p).buffer(0).simplify(.8)
        for s in getattr(q,'geoms',[q]):
            if s.area>20: G.setdefault(k,[]).append(flat(s.exterior.coords[:-1]))
    D['golf']=dict(name=sys.argv[5],**G)
    h=sys.argv[4][:-4]+'-holes.json'
    if os.path.exists(h):
        H=json.load(open(h));D['golf']['n']=[[n]+[round(v,1) for v in P.f((x,y))] for n,x,y in H['n']]
        c=Point(P.f(H['c']));D['golf']['c']=next((b for b in D['bld']+o if Polygon(list(zip(b[::2],b[1::2]))).buffer(0).contains(c)),None)
json.dump(D,open(f,'w'),separators=(',',':'),ensure_ascii=False);print(slug,'bld',len(D['bld']),'bld2',len(o),{k:len(v) for k,v in D.get('golf',{}).items() if k!='name'},os.path.getsize(f))
