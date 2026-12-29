# One hand-made or lake file: its road rows replaced by the same roads of the rebuilt network (net.pkl from roads2.py), so they meet. Names shown stay the same: the lot counts are kept by name.
# roads3.py NET FILE REACH_M
import json,pickle,re,sys,shapely
from shapely.geometry import box,LineString
from shapely.ops import linemerge
RL,RK,W=pickle.load(open(sys.argv[1],'rb'));f=sys.argv[2];m=float(sys.argv[3]);d=json.load(open(f));ax,ay=d['at'];p=[q for r in d['shore'] for q in r]
B=box(ax+min(q[0] for q in p)-m,ay-max(q[1] for q in p)-m,ax+max(q[0] for q in p)+m,ay-min(q[1] for q in p)+m)
lots={};big={};was={}
for r in d['road']: lots[r[0]]=max(lots.get(r[0],0),r[3]);big[r[0]]=max(big.get(r[0],0),r[1]);was.setdefault(r[0],[]).append(LineString([(ax+r[2][i],ay-r[2][i+1]) for i in range(0,len(r[2]),2)]))
o=[]
for j in sorted(shapely.STRtree(RL).query(B,predicate='intersects').tolist()):
    n,h=RK[j];g=RL[j].intersection(B)
    if g.is_empty: continue
    g=linemerge(g) if g.geom_type=='MultiLineString' else g
    for z in getattr(g,'geoms',[g]):
        if z.geom_type=='LineString' and z.length>1.5: o.append([n,big.get(n,int(n.startswith('I-'))) if n else 0,[int(round(v)) for x,y in z.coords for v in(x-ax,ay-y)],lots.get(n,0) if n and any(z.distance(q)<60 for q in was.get(n,[])) else 0])
print('names gone',sorted(set(lots)-{r[0] for r in o}),'rows',len(d['road']),'->',len(o),'new names',len({r[0] for r in o}-set(lots)))
o.sort(key=lambda r:(-r[1],-r[3],r[0]));d['road']=o;json.dump(d,open(f,'w'),separators=(',',':'),ensure_ascii=False)
