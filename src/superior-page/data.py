"""Data for the Lake Superior page map -> data.json. Units are the Wisconsin map's own: x=(lon+92.9294)*KX, y=(47.11-lat)*KY.
usage: data.py grid_ft.npy isg-mapdata.json isg-site.js out.json   (needs numpy scipy scikit-image shapely)
Depth lines: NOAA grid. Highways: the county maps' own, only 2, 13, 53 and 63 (bathymetry rule 87). County lines and islands: the site bundle's own shapes."""
import numpy as np,json,re,sys
from scipy.ndimage import gaussian_filter
from skimage.measure import find_contours
from shapely.geometry import LineString,Polygon,Point,MultiLineString
from shapely.ops import linemerge,unary_union
grid,mapdata,site,out=sys.argv[1:5]
KY=449.2745710571165;KX=.692773*KY;F=[-92.9294,47.11,.692773,KY];LV=[20,50,100,200,400,600,800]
g=np.load(grid);H,W=g.shape;s=gaussian_filter(g,2.0);dep={}
for L in LV:
    res=[]
    for c in find_contours(s,L):
        l=LineString([(((c1+.5)/W*2.15-92.35+92.9294)*KX,(47.11-(47.2-(r+.5)/H*.7))*KY) for r,c1 in c])
        if l.length>=(8 if L>20 else 12):res.append([round(v,1) for p in l.simplify(.14).coords for v in p])
    dep[L]=res
def paths(d):
    o=[];x=y=0;cur=[];t=re.findall(r'[Mlhvz]|-?[\d.]+',d);i=0;m='M'
    while i<len(t):
        if t[i] in 'Mlz':
            m=t[i];i+=1
            if m=='z':
                if cur:cur.append(cur[0])
                continue
        a,b=float(t[i]),float(t[i+1]);i+=2
        if m=='M':
            if len(cur)>1:o.append(cur)
            x,y=a,b;cur=[(x,y)];m='l'
        else:x+=a;y+=b;cur.append((x,y))
    if len(cur)>1:o.append(cur)
    return o
C=json.load(open(mapdata))['c'];R=111320;a=KY/R;hw=[]
for n in('douglas','bayfield','ashland','iron'):
    m=C[n+'-county'];p=m['pj'];d=p[3]/R;gx=F[2]/p[2]*a/d;q=a/d;h=((p[0]-F[0])*F[2]*R+F[2]/p[2]*p[4])*a;y=((F[1]-p[1])*R+p[5])*a
    for cl,path in m['h']:hw+=[(cl,LineString([(u*gx+h,v*q+y) for u,v in l])) for l in paths(path)]
# one highway of a class is told from the others by the site's own stored town routes (routes.json: Ashland to Duluth and so on), or by a point on it
RT=json.load(open(sys.path[0]+'/routes.json'))
def near(cl,keys,pts=(),skip=None):
    z=[l for c,l in hw if c==cl]
    if keys:
        way=unary_union([LineString(np.array(RT[k].split(),float).reshape(-1,2)) for k in keys]).buffer(1.3)
        got=[l.intersection(way) for l in z]
    else:got=[]
    for l in z:
        if any(l.distance(Point(p))<1.5 for p in pts):got.append(l)
    u=unary_union([k for q in got for k in getattr(q,'geoms',[q]) if k.geom_type=='LineString' and k.length>.05])
    if skip is not None:u=u.difference(skip.buffer(.8))
    u=linemerge(u) if u.geom_type=='MultiLineString' else u
    return [k for k in getattr(u,'geoms',[u]) if k.length>.8]
road={'2':near('US',['ashland.d','saxon.a'],[(793,276)])}
two=unary_union(road['2'])
road['13']=near('WI',['bayfield.a','bayfield.d'],[(650,290),(645,262)],two)
road['53']=near('US',[],[(348,360),(336,262)],two);road['63']=near('US',[],[(585,285)],two)
S=open(site).read()
def wix(k):
    i=S.index('t.WIX.'+k+'=');i=S.index('"',i)+1;return S[i:S.index('"',i)]
rings=[Polygon(r) for r in paths(wix('SUP')) if len(r)>3];rings.sort(key=lambda r:-r.area)
N=dict(Madeline=(46.80,-90.70),Stockton=(46.93,-90.58),Outer=(47.04,-90.42),Oak=(46.94,-90.73),Sand=(46.98,-90.95),Basswood=(46.85,-90.755),Hermit=(46.885,-90.69),Michigan=(46.875,-90.49),Bear=(47.02,-90.765),Manitou=(46.96,-90.655),Cat=(47.01,-90.565),Ironwood=(47.0,-90.615),Otter=(47.0,-90.69),Rocky=(47.03,-90.68),Devils=(47.07,-90.73),Raspberry=(46.975,-90.80),York=(46.98,-90.86));N['North Twin']=(47.07,-90.59);N['South Twin']=(47.03,-90.65)
isl=[]
for k,(la,lo) in N.items():
    p=Point((lo+92.9294)*KX,(47.11-la)*KY);r=min(rings[1:],key=lambda r:r.distance(p));q=r.representative_point();b=r.bounds
    print(k,round(r.distance(p),1),round(r.area));isl.append([k+' Island',round(q.x,1),round(q.y,1),[round(v,1) for v in b],round(r.area)])
isl.sort(key=lambda i:-i[4])
i=S.index('t.WIX.CO=');j=S.index('}',i);CO=json.loads(S[i+9:j+1]);co=[]
shp={k:unary_union([Polygon(r).buffer(0) for r in paths(CO[k+'-county'])]) for k in('douglas','bayfield','ashland','iron','washburn','sawyer','burnett','price')}
seen=[]
ks=list(shp)
for u in range(len(ks)):
    for v in range(u):
        x=shp[ks[u]].buffer(.6).boundary.intersection(shp[ks[v]].buffer(.6))
        x=shp[ks[u]].boundary.intersection(shp[ks[v]].buffer(.8))
        if x.is_empty:continue
        x=linemerge(x) if x.geom_type=='MultiLineString' else x
        for l in getattr(x,'geoms',[x]):
            if l.geom_type=='LineString' and l.length>4:co.append(l)
flat=lambda l,t:[round(v,1) for p in l.simplify(t).coords for v in p]
D=dict(d=dep,r={k:[flat(l,.12) for l in v if l.length>1] for k,v in road.items()},i=isl,c=[flat(l,.15) for l in co])
json.dump(D,open(out,'w'),separators=(',',':'));print({k:(len(v)) for k,v in dep.items()},{k:(len(v),round(sum(l.length for l in v))) for k,v in road.items()},len(co),len(open(out).read()))
