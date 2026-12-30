# River squares: the roads, rebuilt so every road still meets the roads it joins or crosses (rows `r` only; the rest of each square is untouched).
# roads2.py ALL_JSON REPO [EXTRA_JSON]   EXTRA: more road rows [name or '', class, flat line], the nameless pieces included
import json,sys,os,time,collections,numpy as np,shapely
from shapely.geometry import LineString,Point,box
from shapely.ops import linemerge,substring
from shapely import STRtree
T0=time.time();C=4000;repo=sys.argv[2]
sys.path.insert(0,os.environ['SKILL']);from roadname import name as rname
D=json.load(open(sys.argv[1]));rows=D['R']+(json.load(open('../pull.json'))['R']['2843800'] if os.path.exists('../pull.json') else [])
if len(sys.argv)>3: rows=rows+json.load(open(sys.argv[3]))
parts=lambda g:[] if g is None or g.is_empty else [q for q in getattr(g,'geoms',[g]) if q.geom_type=='LineString']
R=collections.defaultdict(list);at=collections.defaultdict(set);seen=set()
for n,c,p in rows:
    if len(p)<4 or (n,tuple(p)) in seen: continue
    seen.add((n,tuple(p)));m=rname(n) if n else ''
    m={'Saint Albans Rd':'St Albans Rd','I- 35':'I-35','Np RR':None}.get(m,m)
    if m is None or 'RR' in m.split(): continue
    k=(m,1 if m.startswith('County Hwy ') or m and c[5:6] in('C','S','U','I') else 0)
    q=[tuple(v) for v in np.reshape(p,(-1,2)).tolist()];q=[a for i,a in enumerate(q) if not i or a!=q[i-1]]
    if len(q)<2: continue
    R[k].append(LineString(q))
    for v in q: at[v].add(k)
def thin(l):   # simplified by 3 m, every point another road shares kept
    q=list(l.coords);cut=[0]+[i for i in range(1,len(q)-1) if len(at[tuple(int(t) for t in q[i][:2])])>1]+[len(q)-1];o=[q[0]]
    for a,b in zip(cut,cut[1:]): o+=list(LineString(q[a:b+1]).simplify(3).coords)[1:]
    return LineString(o)
Z=[]
for (m,h),ls in R.items():
    u=shapely.unary_union(ls);Z+=[(m,h,thin(l)) for l in (parts(linemerge(u)) if u.geom_type=='MultiLineString' else [u])]
Z=[z for z in Z if z[2].length>3];Z.sort(key=lambda z:(-z[1],z[0]=='',-z[2].length));geo=[z[2] for z in Z];zt=STRtree(geo);kept={}
bfs=shapely.buffer(geo,9,quad_segs=2);SAME=45   # the same road drawn twice runs beside itself for longer than this; a crossing or a junction does not
for i,(m,h,l) in enumerate(Z):
    o=[j for j in zt.query(l,predicate='dwithin',distance=8) if j in kept]
    if not o: kept[i]=[l];continue
    b=shapely.union_all(bfs[o]);twin=[q for q in parts(linemerge(l.intersection(b)) if l.intersection(b).geom_type=='MultiLineString' else l.intersection(b)) if q.length>SAME or q.length>.9*l.length and l.length>9]
    if not twin: kept[i]=[l];continue
    r=shapely.difference(l,shapely.union_all(shapely.buffer(twin,.01)));r=linemerge(r) if r.geom_type=='MultiLineString' else r;K=shapely.union_all([g for j in o for g in kept[j]]);ends={l.coords[0],l.coords[-1]};out=[]
    for q in parts(r):
        if q.length<12: continue
        c=list(q.coords)
        for e in(0,-1):
            if c[e] not in ends:
                p=K.interpolate(K.project(Point(c[e])))
                if p.distance(Point(c[e]))<14: c.insert(0,(p.x,p.y)) if e==0 else c.append((p.x,p.y))
        out.append(LineString(c))
    if out: kept[i]=out
RL=[];RK=[]
for i,v in kept.items():
    for l in v: RL.append(l);RK.append(Z[i][:2])
print('roads',len(Z),'kept',len(RL),round(time.time()-T0))
# an end that stops just short of a road is brought onto it: any road within 14 m, one it points at within 30 (50 when dead ahead), its own next piece within 40.
# One that runs a few metres past the last road it meets is cut back to it. (The Census draws highways and streets at different scales, so their ends do not match.)
t=STRtree(RL);n=cutb=0;NEW=[]
def on(j,p): g=RL[j];z=g.interpolate(g.project(p));return z.x,z.y
for i,l in enumerate(RL):
    c=list(l.coords)
    for e in(0,-1):
        p=Point(c[e]);J=[j for j in t.query(p,predicate='dwithin',distance=50).tolist() if j!=i]
        if not J: continue
        d=[RL[j].distance(p) for j in J];m=int(np.argmin(d))
        if d[m]<.6: continue
        u=np.subtract(c[e],c[1 if e==0 else -2]);u=u/(np.hypot(*u) or 1);best=None
        for j,w in zip(J,d):
            q=on(j,p);v=np.subtract(q,c[e]);ahead=float(u@v)/(np.hypot(*v) or 1);same=RK[j]==RK[i] and RK[i][0] and min(np.hypot(*np.subtract(RL[j].coords[0],q)),np.hypot(*np.subtract(RL[j].coords[-1],q)))<5
            if (w<14 or w<30 and ahead>.5 or ahead>.8 and w<50 or same and w<40 and ahead>-.2) and (best is None or w<best[0]): best=(w,q,j)
        met=[RL[j].intersection(l) for j in J];met=[l.project(Point(q.coords[0])) for g in met if not g.is_empty for q in getattr(g,'geoms',[g])]
        far=[(v if e==0 else l.length-v) for v in met]
        if far and min(far)<35 and l.length>60:   # it has crossed the road it ends at
            v=min(far)
            if v>.6:
                g=substring(LineString(c),v,LineString(c).length) if e==0 else substring(LineString(c),0,LineString(c).length-v)
                if g.geom_type=='LineString' and g.length>5: c=list(g.coords);cutb+=1
            continue
        if best: c.insert(0,best[1]) if e==0 else c.append(best[1]);n+=1
    NEW.append(LineString(c))
RL=NEW
print('ends brought in',n,'cut back',cutb,round(time.time()-T0))
# one network? (needs: ends on lines, or crossings)
t=STRtree(RL);a,b=t.query(RL,predicate='dwithin',distance=.8);par=list(range(len(RL)))
def f(i):
    while par[i]!=i: par[i]=par[par[i]];i=par[i]
    return i
for i,j in zip(a.tolist(),b.tolist()): par[f(i)]=f(j)
L=collections.Counter()
for i,l in enumerate(RL): L[f(i)]+=l.length
print('separate pieces',len(L),'biggest km',[round(v/1000) for k,v in L.most_common(8)],'km outside the biggest',round((sum(L.values())-max(L.values()))/1000),'of',round(sum(L.values())/1000))
import pickle;pickle.dump((RL,RK,[L[f(i)] for i in range(len(RL))]),open(os.environ.get('NETOUT','/dev/null'),'wb'))
if os.environ.get('DRY'): sys.exit()
own=collections.defaultdict(int);T={}
d=repo+'/depth/rivers/'
for fn in os.listdir(d):
    if fn[0] in '0123456789': T[tuple(int(v) for v in fn[:-5].split('_'))]=json.load(open(d+fn))
B=[];BK=[]
for k,q in T.items():
    for r in q.get('b',[]):
        v=np.reshape(r,(-1,2)).mean(0);B.append(Point(k[0]*C+v[0],(k[1]+1)*C-v[1]));BK.append(k)
named=[i for i,k in enumerate(RK) if k[0]];nt=STRtree([RL[i] for i in named]);ix,ds=nt.query_nearest(B,return_distance=True,all_matches=False)
for u,v,w in zip(ix[0],ix[1],ds):
    if w<150: own[(RK[named[v]][0],)+BK[u]]+=1
out=collections.defaultdict(list)
for l,(m,h) in zip(RL,RK):
    x0,y0,x1,y1=l.bounds
    for i in range(int(x0//C),int(x1//C)+1):
        for j in range(int(y0//C),int(y1//C)+1):
            if (i,j) not in T: continue
            g=l.intersection(box(i*C,j*C,i*C+C,j*C+C))
            for z in parts(linemerge(g) if g.geom_type=='MultiLineString' else g):
                if z.length>1.5: out[i,j].append([m,h,own[m,i,j] if m else 0,[int(round(v)) for x,y in z.coords for v in(x-i*C,(j+1)*C-y)]])
tot=0
for k,q in T.items():
    q.pop('r',None)
    if out[k]: q['r']=out[k]
    s=json.dumps(q,separators=(',',':'),ensure_ascii=False);tot+=len(s);open(f'{d}{k[0]}_{k[1]}.json','w').write(s)
print(len(T),'squares',round(tot/1e6,1),'MB',round(time.time()-T0),'s')
