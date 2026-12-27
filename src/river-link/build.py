# Named rivers for the breadcrumb link on listing pages: water-names/rivers/{name}.json, made from the river squares (depth/rivers).
# python3 src/river-link/build.py     each file: [{r: search ring [lat, lng ...], m: this river's lines, o: [[name, line] ...] other waters close by}]
# lines are [lat, lng ...] in 1/100000 degree. Two rivers of one name are two records; the page picks the one the home is on.
import json,glob,os,re,collections
from shapely.geometry import LineString,MultiLineString,Polygon
from shapely.ops import unary_union,linemerge
from shapely.strtree import STRtree
from pyproj import Transformer
T=Transformer.from_crs(3071,4326,always_xy=True)
C=json.load(open('depth/rivers/index.json'))['c']
REACH=800; name={}; seg=collections.defaultdict(list)
for f in glob.glob('depth/rivers/*_*.json'):
    i,j=map(int,os.path.basename(f)[:-5].split('_')); t=json.load(open(f)); o=(i*C,(j+1)*C)
    for k,v in (t.get('v') or {}).items(): name[int(k)]=v[0]
    for r in t.get('f',[]):
        p=[(o[0]+r[2][n],o[1]-r[2][n+1]) for n in range(0,len(r[2]),2)]
        run=[p[0]] if p else []
        for a,b in zip(p,p[1:]):
            if abs(a[0]-b[0])+abs(a[1]-b[1])>400:
                if len(run)>1: seg[r[0]].append(LineString(run))
                run=[]
            run.append(b)
        if len(run)>1: seg[r[0]].append(LineString(run))
def lines(g): return [l for l in getattr(g,'geoms',[g]) if l.geom_type=='LineString' and l.length>20]
def out(l):
    r=[]
    for x,y in l.simplify(20).coords:
        a,b=T.transform(x,y); r+=[round(b*1e5),round(a*1e5)]
    return r
G={w:MultiLineString(s) for w,s in seg.items() if w in name}
ids=list(G); tree=STRtree([G[w] for w in ids])
files=collections.defaultdict(list)
for w in ids:
    g=G[w]; need=g.buffer(REACH); big=need
    d=REACH
    while big.geom_type!='Polygon' and d<20000: d*=1.6; big=g.buffer(d)
    if big.geom_type!='Polygon': big=need.convex_hull
    big=Polygon(big.exterior); tol=100
    while True:
        ring=big.buffer(tol).simplify(tol)
        if ring.geom_type=='Polygon' and len(ring.exterior.coords)<=56 and ring.contains(need): break
        tol*=1.35
        if tol>30000: ring=need.convex_hull.buffer(500).simplify(400); break
    near=[]
    for k in tree.query(need):
        v=ids[k]
        if v==w: continue
        for l in lines(G[v].intersection(need)): near.append([name[v],out(l)])
    m=linemerge(g); 
    files[re.sub('[^a-z0-9]+','-',name[w].lower()).strip('-')].append({'r':out(LineString(ring.exterior.coords[:-1])) if 0 else [round(q*1e5) for x,y in ring.exterior.coords[:-1] for q in reversed(T.transform(x,y))],'m':[out(l) for l in lines(m)],'o':near})
n=0
for f in glob.glob('water-names/rivers/*.json'): os.remove(f)
for k,v in files.items():
    s=json.dumps(v,separators=(',',':')); n+=len(s); open(f'water-names/rivers/{k}.json','w').write(s)
print(len(files),n,max(len(r['r'])//2 for v in files.values() for r in v))
