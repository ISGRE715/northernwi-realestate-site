# A map shows more land than the roads in the lake's file cover, so roads stopped in the open. Adds the missing stretches from the rebuilt network (net.pkl from roads2.py) and closes short gaps.
# roads4.py NET DEPTH_DIR [WBIC ...]   none named: every inland lake. Run ONCE on the files as roads.py leaves them. New rows end in 1: they are drawn only where they join another road to the rest, and never count toward the layout or the home's own road.
import json,pickle,sys,glob,os,shapely
from shapely.geometry import box,LineString,Point
from shapely.ops import linemerge
RL,RK,W=pickle.load(open(sys.argv[1],'rb'));T=shapely.STRtree(RL)
HAND={'2081200':('3 5/8 St','3 1/4-5th St')}   # drawn 39 m short of its road in the Census
D=sys.argv[2];pick=sys.argv[3:]
for f in sorted(glob.glob(D+'/[0-9]*.json')):
    k=os.path.basename(f)[:-5];d=json.load(open(f))
    if pick and k not in pick or not d.get('road') or d.get('city') or d.get('river'): continue
    def close():   # a row that stops just short of a road is brought onto it: any road within 14 m, one it points at within 30
        G=[LineString([(r[2][i],r[2][i+1]) for i in range(0,len(r[2]),2)]) if len(r[2])>3 else LineString([(-9e9,0),(-9e9,1)]) for r in d['road']];t=shapely.STRtree(G);n=0
        for i,r in enumerate(d['road']):
            if len(r[2])<4: continue
            for e in(0,1):
                c=r[2][:2] if e==0 else r[2][-2:];b=r[2][2:4] if e==0 else r[2][-4:-2];q=Point(c);J=[j for j in t.query(q,predicate='dwithin',distance=30).tolist() if j!=i]
                if not J: continue
                w,j=min((G[j].distance(q),j) for j in J)
                if w<=1.5:   # it may only touch another end at the same spot, both a few metres short of the road ahead
                    if any(G[j].distance(q)<=1.5 and min(Point(z).distance(q) for z in(G[j].coords[0],G[j].coords[-1]))>1.5 for j in J): continue
                    far=[(G[j].distance(q),j) for j in J if 1.5<G[j].distance(q)<25]
                    if not far: continue
                    w,j=min(far);v=G[j].interpolate(G[j].project(q));r[2]=[int(round(v.x)),int(round(v.y))]+r[2] if e==0 else r[2]+[int(round(v.x)),int(round(v.y))];n+=1
                    G[i]=LineString([(r[2][z],r[2][z+1]) for z in range(0,len(r[2]),2)]);continue
                v=G[j].interpolate(G[j].project(q));u=(c[0]-b[0],c[1]-b[1]);ah=(u[0]*(v.x-c[0])+u[1]*(v.y-c[1]))/((u[0]**2+u[1]**2)**.5*w or 1)
                if w<14 or ah>.5:
                    p=[int(round(v.x)),int(round(v.y))];r[2]=p+r[2] if e==0 else r[2]+p;n+=1;G[i]=LineString([(r[2][z],r[2][z+1]) for z in range(0,len(r[2]),2)])
        return n
    ax,ay=d['at'];p=[q for r in d['shore'] for q in r];x0,x1=min(q[0] for q in p),max(q[0] for q in p);y0,y1=min(q[1] for q in p),max(q[1] for q in p);S=max(x1-x0,y1-y0)
    m=max(1500,.75*S);B=box(ax+x0-m,ay-y1-m,ax+x1+m,ay-y0+m);old=[LineString([(ax+r[2][i],ay-r[2][i+1]) for i in range(0,len(r[2]),2)]) for r in d['road'] if len(r[2])>3];U=shapely.union_all(old);hide=shapely.union_all(shapely.buffer(old,14,quad_segs=2));big={r[0] for r in d['road'] if r[1] and r[0]};n0=len(json.dumps(d));add=[]
    for j in T.query(B,predicate='intersects').tolist():
        g=RL[j].intersection(B).difference(hide)
        if g.is_empty: continue
        g=linemerge(g) if g.geom_type=='MultiLineString' else g
        for z in getattr(g,'geoms',[g]):
            if z.geom_type!='LineString' or z.length<2 or z.length<25 and not all(U.distance(Point(c))<20 for c in(z.coords[0],z.coords[-1])): continue
            z=z.simplify(4);c=list(z.coords)
            for e in(0,-1):
                q=Point(c[e])
                if U.distance(q)<20:
                    v=U.interpolate(U.project(q));c.insert(0,(v.x,v.y)) if e==0 else c.append((v.x,v.y))
            n=RK[j][0];add.append([n,1 if n in big else 0,[int(round(v)) for x,y in c for v in(x-ax,ay-y)],0,1])   # the last 1: a far piece, drawn only where it joins another road to the rest
    d['road']+=add
    if k in HAND:
        a,b=(shapely.union_all([LineString([(r[2][i],r[2][i+1]) for i in range(0,len(r[2]),2)]) for r in d['road'] if r[0]==n]) for n in HAND[k]);z=shapely.shortest_line(a,b);d['road'].append(['',0,[int(round(v)) for c in z.coords for v in c],0])
    n=close()+close();s=json.dumps(d,separators=(',',':'),ensure_ascii=False);open(f,'w').write(s);print(k,d['name'],round(S),'rows +',len(add),'ends closed',n,'KB',n0//1000,'->',len(s)//1000)
