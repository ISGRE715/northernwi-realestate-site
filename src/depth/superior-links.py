# Lake Superior maps: no loose road pieces (Alex 2026-12-24, "what is devries rd an island?").
# roads.py cuts every road 900 m past the shore, which leaves highways in pieces and shore roads joined to nothing. This puts back, per frame:
#   the highways whole, through the towns too; the shortest way from every road drawn for all homes to a highway;
#   and `way`: {road name: [points]}, the same for a road drawn only for a home on it, plus how a home's own road reaches the highway (the map keeps that in view).
# superior-links.py ROADS_RAW_JSON      Run from the repo root after superior-roads.py and before build.py; running it twice changes nothing.
#   ROADS_RAW_JSON: [[name, class, [x0, y0, dx, dy, ...]]] in EPSG:3071 metres (project files lake-depth-maps/superior/roads-raw.json.gz)
import sys,json,glob,gzip,heapq
from collections import defaultdict
import numpy as np
from shapely.geometry import LineString,Point
from shapely.ops import unary_union
from shapely.strtree import STRtree
f=sys.argv[1];RAW=json.load(gzip.open(f) if f.endswith('gz') else open(f))
SIDE,DEEP=40000,12000   # metres a highway runs on past the ends of the shore and behind it
HANG={'Hwy 112'}   # its sign hangs from the short piece below Ashland he approved
LINES=[]
for n,k,g in RAW:
    P=np.array(g,float).reshape(-1,2).cumsum(0)
    if len(P)>1 and k[:5] not in('S1100',): LINES.append([n,k,[tuple(p) for p in P]])
# a road that ends on the middle of another one meets it there
geo=[LineString(l[2]) for l in LINES];tree=STRtree(geo);cuts=defaultdict(set)
for i,l in enumerate(LINES):
    for e in (l[2][0],l[2][-1]):
        for j in tree.query(Point(e).buffer(4)):
            if j!=i and geo[j].distance(Point(e))<4 and e not in LINES[j][2]: cuts[j].add(e)
for j,es in cuts.items():
    s=sorted([(geo[j].project(Point(p)),0,p) for p in LINES[j][2][1:-1]]+[(geo[j].project(Point(e)),1,e) for e in es]); LINES[j][2]=[LINES[j][2][0]]+[p for _,_,p in s]+[LINES[j][2][-1]]
hg=[(l,LineString(l[2])) for l in LINES if l[1][:5]=='S1200']
def STRtreeNear(e,me): return any(l is not me and g.distance(Point(e))<30 for l,g in hg)
# an old piece of a highway that leads nowhere is not the highway
def ends(l): return l[2][0],l[2][-1]
hw=[l for l in LINES if l[1][:5]=='S1200'];at_=defaultdict(int)
for l in hw:
    for p in set(l[2]): at_[p]+=1
LINES=[l for l in LINES if not(l[1][:5]=='S1200' and l[2][0]==l[2][-1])]   # out and back on itself: a dead end that kept the name
LINES=[l for l in LINES if not(l[1][:5]=='S1200' and LineString(l[2]).length<2500 and any(at_[e]<2 for e in ends(l)) and not any(STRtreeNear(e,l) for e in ends(l) if at_[e]<2))]
COST={'S1200':.5,'S1400':1,'S1630':1,'S1640':1.5,'S1740':3}
G=defaultdict(dict)
for n,k,P in LINES:
    for a,b in zip(P,P[1:]):
        c=np.hypot(a[0]-b[0],a[1]-b[1])*COST[k[:5]]
        if a!=b and c<G[a].get(b,(1e9,))[0]: G[a][b]=G[b][a]=(c,k[:5])
N=list(G);XY=np.array(N)
def reach(src,goal,big=False,most=9e4):   # cheapest way from any of src to any of goal
    D={s:0 for s in src};B={};Q=[(0,s) for s in src];heapq.heapify(Q)
    while Q:
        d,u=heapq.heappop(Q)
        if d>D[u]: continue
        if d>most: return None
        if u in goal:
            w=[u]
            while w[-1] in B: w.append(B[w[-1]])
            return w[::-1]
        for v,(c,k) in G[u].items():
            if big and k!='S1200': continue
            if d+c<D.get(v,1e18): D[v]=d+c;B[v]=u;heapq.heappush(Q,(d+c,v))
def nodes(P,at,r=12):   # the network's own points under a road of the lake file
    L=LineString([(at[0]+x,at[1]-y) for x,y in zip(P[::2],P[1::2])]);b=L.bounds
    I=np.where((XY[:,0]>b[0]-r)&(XY[:,0]<b[2]+r)&(XY[:,1]>b[1]-r)&(XY[:,1]<b[3]+r))[0]
    return {N[i] for i in I if L.distance(Point(N[i]))<r}
def rel(w,at): return [int(round(v)) for p in (LineString(w).simplify(5).coords if len(w)>2 else w) for v in (p[0]-at[0],at[1]-p[1])]
def covers(o,run,at): return LineString(list(zip(o[::2],o[1::2]))).buffer(25).contains(LineString([(p[0]-at[0],at[1]-p[1]) for p in run]))
def hwy(n):   # the name the maps use
    import re
    m=re.search(r'(US Hwy|State Hwy|State Rd) (\d+)$',n);return m and ('US Hwy ' if m[1]=='US Hwy' else 'Hwy ')+m[2]
for f in sorted(glob.glob('depth/55*.json')):
    d=json.load(open(f));at=d['at'];d.pop('way',None)
    road=[r for r in d['road'] if r[0] and not (len(r)>5)]   # rows this script added carry a sixth value; a nameless scrap says nothing
    S=np.array([p for r in d['shore'] for p in r]);x0,y0=S.min(0);x1,y1=S.max(0)
    op={tuple(o) for o in d['open']};real=unary_union([LineString([r[j],r[(j+1)%len(r)]]) for i,r in enumerate(d['shore']) for j in range(len(r)) if (i,j) not in op])
    for r in road:   # lots counted for another road of the same name miles inland
        if not r[1] and r[3]>1 and LineString(list(zip(r[2][::2],r[2][1::2]))).distance(real)>500: r[3]=1
    drawn=lambda r:len(r)<5 and (r[1] or r[3]>1)
    big={r[0] for r in d['road'] if r[0] and r[1] and (len(r)<5 or len(r)>5) and hwy(r[0].replace('Hwy','State Hwy') if r[0][0]=='H' else r[0]) and r[0] not in HANG}
    new=[]
    for n,k,P in LINES:
        if k[:5]=='S1200' and hwy(n) in big:   # never the old highway beside it, a local road now
            run=[]
            for p in P+[None]:
                x,y=(p[0]-at[0],at[1]-p[1]) if p else (1e9,0)
                if x0-SIDE<x<x1+SIDE and y0-SIDE<y<y1+DEEP: run.append(p)
                else:
                    if len(run)>1 and not any(o[0]==hwy(n) and covers(o[2],run,at) for o in new): new.append([hwy(n),1,rel(run,at),0,0,1])
                    run=[]
    near={h:min([LineString(list(zip(r[2][::2],r[2][1::2]))).distance(real) for r in new if r[0]==h] or [9e9]) for h in big}
    if min(near.values(),default=9e9)<1500: big={h for h in big if near[h]<3000}   # one that stays miles inland only shows as a scrap behind the legend
    road=[r for r in road if r[0] not in near]+[r for r in new if r[0] in big]
    # a highway that goes by street names through a town: its pieces joined along the main streets
    for h in sorted(big):
        ps=[nodes(r[2],at,6) for r in road if r[0]==h]
        while ps:
            me=ps.pop();again=True
            while again:
                again=False
                for q in list(ps):
                    if q&me: me|=q;ps.remove(q);again=True
            rest=set().union(*ps) if ps else set()
            if not rest: break
            w=reach(me,rest,True,5000)
            if w: road.append([h,1,rel(w,at),0,0,1]);ps.append(me|set(w))
    hub=set()
    for r in road:
        if r[1] and r[0] in big|HANG: hub|=nodes(r[2],at,6 if r[0] in big else 12)
    note=[]
    if not hub:   # an island: its longest county highway is the hub
        c=[r for r in road if r[1]] or [r for r in road if drawn(r)]
        if c:
            t=max(c,key=lambda r:len(r[2]));hub=nodes(t[2],at);note.append('hub '+t[0])
    todo=[r for r in road if drawn(r) and not(r[1] and r[0] in big)]
    # nearest first, so later ones join the ways already drawn
    while todo and hub:
        got=[(r,nodes(r[2],at)) for r in todo];todo=[]
        for r,n in got:
            if n&hub: hub|=n
            else: todo.append(r)
        if len(todo)<len(got): continue
        best=None
        for r in todo:
            w=reach(nodes(r[2],at),hub)
            if w is None:   # an island beside the mainland: its longest highway is a hub of its own
                off=[q for q in todo if reach(nodes(q[2],at),hub) is None];c=[q for q in off if q[1]] or off;t=max(c,key=lambda q:len(q[2]))
                hub|=nodes(t[2],at);todo.remove(t);note.append('island hub '+t[0]);break
            c=len(rel(w,at)) and sum(np.hypot(a[0]-b[0],a[1]-b[1]) for a,b in zip(w,w[1:]))
            if best is None or c<best[0]: best=(c,r,w)
        else:
            c,r,w=best;road.append(['',0,rel(w,at),2,0,1]);hub|=set(w);note.append(f'{r[0]} +{c:.0f} m')
    way={}
    if hub:
        main=set()
        for r in road:
            if r[1] and r[0] in big|HANG: main|=nodes(r[2],at,6)
        isle=hub-main;main=main or hub
        for nm in sorted({r[0] for r in road if r[0]} - big):
            src=set().union(*[nodes(r[2],at) for r in road if r[0]==nm])
            if not src: continue
            ps=[nodes(r[2],at) for r in road if r[0]==nm];o=[]
            for p in ps:
                if p&main:   # it meets the highway itself: only the crossing is kept, so the map reaches out to it
                    c=sorted(p&main)
                    for q in {c[0],c[-1]}: o.append(rel([q,(q[0]+1,q[1])],at))
                elif p:
                    w=reach(p,main) or reach(p,isle)
                    if w and len(w)>1: o.append(rel(w,at))
            if o: way[nm]=[list(t) for t in dict.fromkeys(map(tuple,o))]
    for r in road:
        if len(r)>5: r[4]=0
    d['road']=road
    if way: d['way']=way
    s=json.dumps(d,separators=(',',':'),ensure_ascii=False);open(f,'w').write(s);print(f[6:-5],d['town'],len(s)//1024,'KB; way',len(way),'; '+', '.join(note))
