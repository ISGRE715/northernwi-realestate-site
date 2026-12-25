# every named river -> map squares 4 km wide for the listing pages (format: see the bottom)
import json,re,sys,os,time,shutil,collections,numpy as np,shapely
from shapely.geometry import Polygon,LineString,Point,box,MultiPolygon,MultiLineString
from shapely.ops import linemerge
from shapely import STRtree
S='/home/claude/alex-skills/plugins/isg-dev/skills/isgdev-bathymetry/scripts/';sys.path.insert(0,S);from roadname import name as rname
T0=time.time();C=4000;H=json.load(open('hyd.json'));D=json.load(open('all.json'));A=D['A'];LOT=json.load(open('lots.json')) if os.path.exists('lots.json') else {}
import importlib.util
src=open('win.py').read();ns={}
exec(src[src.index('SAY='):src.index('def poly')],{'re':re},ns)
def say(n):return re.sub(r'\bFks?\b',lambda m:'Forks' if m[0]=='Fks' else 'Fork',n.replace('Saint ','St. '))
xy=lambda p:np.reshape(p,(-1,2))
def poly(R):
    g=Polygon()
    for r in sorted((Polygon(xy(r)).buffer(0) for r in R if len(r)>7),key=lambda q:-q.area):g=g.symmetric_difference(r)
    return g
parts=lambda g:[] if g is None or g.is_empty else list(getattr(g,'geoms',[g]))
LN=collections.defaultdict(list);OR={};NM={}
for n,w,o,h,ps in H['L'].values():
    LN[w]+=[LineString(xy(p)) for p in ps if len(p)>3];OR[w]=max(OR.get(w,0),o or 0);NM[w]=n
NAMED={w for w,n in NM.items() if n and 'nnamed' not in n}
import pyproj
FR=[pyproj.Transformer.from_crs(4326,3071,always_xy=True).transform(a,b) for a,b in((-92.95,45.25),(-88.95,47.05))]
BORDER={2843800,2601400,2940300,1179900}
G={w:linemerge(LN[w]) for w in NAMED}
def whole(w):
    b=G[w].bounds;return w not in BORDER and b[0]>FR[0][0]+9000 and b[1]>FR[0][1]+9000 and b[2]<FR[1][0]-9000
allw=list(LN);AT=STRtree([MultiLineString(LN[w]) for w in allw])
def mouth(w):
    ends=[Point(q) for l in parts(G[w]) for q in(l.coords[0],l.coords[-1])];best=(0,None)
    for i in set(AT.query(ends,predicate='dwithin',distance=12)[1]):
        v=allw[i]
        if v!=w and OR[v]>=OR[w] and OR[v]>best[0]:best=(OR[v],v)
    return best[1] if best[1] in NAMED else None
Tl=collections.defaultdict(lambda:dict(v={},w=[],n=[],a=[],f=[],t=[],r=[],b=[],l=[],s=[],k=[],d=[],z=[]))
loc=lambda k,c:[int(round(v)) for x,y in c for v in(x-k[0]*C,(k[1]+1)*C-y)]
def cells(b,p=0):
    for i in range(int((b[0]-p)//C),int((b[2]+p)//C)+1):
        for j in range(int((b[1]-p)//C),int((b[3]+p)//C)+1):yield i,j
bx=lambda k:box(k[0]*C,k[1]*C,k[0]*C+C,k[1]*C+C)
bank=collections.defaultdict(list);lakes=[]
for n,w,rs in H['P'].values():
    if w in NAMED:bank[w].append(poly(rs))
    elif n and 'nnamed' not in n:
        g=poly(rs)
        if g.area>=4000:lakes.append((n,w,g))
# nearest-class lookups
def tree(rows):return STRtree([MultiLineString([xy(q) for q in g if len(q)>3]) for a,g in rows]) if rows else None
for k in('tr','mu1','st4','d3','d4'):A[k]=[r for r in A[k] if any(len(q)>3 for q in r[1])]
FT={k:tree(A[k]) for k in('tr','mu1','st4','d3','d4')}
def near(k,p,w,d,iw):
    b=(d,None)
    for i in FT[k].query(p,predicate='dwithin',distance=d):
        if str(w) in str(A[k][i][0][iw]):
            q=FT[k].geometries[i].distance(p)
            if q<=b[0]:b=(q,A[k][i][0])
    return b[1]
MU={'Self':'Self-sustaining','Natu':'Natural and stocked','Repr':'Stocked'}
MU2={'Self':'Self-sus','Natu':'Natural rep','Repr':'Reproduction UNK'}
# musky and sturgeon waters the state draws as areas (the wide rivers): a river point has to lie in one, and the row has to name the river
AR=json.load(open('areas.json'));sx=lambda n:' '.join(sorted(re.sub(r'[^a-z ]','',re.sub(r'\(.*?\)','',n.lower()).replace('saint','st')).split()))
AP={l:[(sx(next(x for x in a if isinstance(x,str) and re.search('[A-Za-z]{3}',x) and not re.search('eproduc|stocking|Waters?$',x))),next((MU[k] for x in a if isinstance(x,str) for k in MU2 if x.startswith(MU2[k])),''),poly(g).buffer(60)) for a,g in AR[l]['f']] for l in('2','5')}
AT2={l:STRtree([x[2] for x in AP[l]]) for l in AP}
def inside(l,p,nm):
    for i in AT2[l].query(p,predicate='within'):
        if sx(nm) in AP[l][i][0] or set(sx(nm).split())<=set(AP[l][i][0].split()):return AP[l][i]
nc=collections.defaultdict(list)
for a,p in A['nc']:nc[(a[0] or '').lower()].append((p,a))
SP={}
for a,g in A['sp']:SP.setdefault((a[1] or '').lower(),a[0])
def species(n):
    s=SP.get(n.lower())
    if not s:return ''
    k=[x for x in('brook','brown','rainbow') if x in s];o='coho salmon' if 'coho' in s else ''
    return ((', '.join(k[:-1])+' and '+k[-1] if len(k)>1 else ''.join(k))+' trout'+(', '+o if o else '')).capitalize()
# the St. Louis River at Superior: the bays that belong to it, and its depths off the harbor chart
# above its bay (PK) the Pokegama is its own river
HB=box(350400,688300,359800,699800);w0=2843800
pj=json.load(open('../pull.json'));PK=box(350400,688300,359800,691900);HN={'Saint Louis River','Spirit Lake','Lake Superior','Mud Lake','Pokegama River'}
hw=[(q[1],poly(q[3]).difference(PK) if q[1]=='Pokegama River' else poly(q[3])) for q in pj['W']];hc=shapely.unary_union([g.buffer(1.5) for n,g in hw if n in HN])
hc=shapely.unary_union([hc]+[g.buffer(1.5) for n,g in hw if n=='Unnamed' and g.distance(hc)<4]).buffer(-1.5).intersection(HB);hc=max(parts(hc.buffer(-8).buffer(8).intersection(hc)),key=lambda g:g.area)
old=shapely.unary_union(bank[w0]);bank[w0]=[shapely.unary_union([hc,old.difference(HB)])]
enc=json.load(open('../enc.json'));AR2=[(v,poly(g)) for t in('227','228') for v,_,g in enc[t] if v is not None];DL=[]
for m,ft in((1.8,6),(3.6,12),(5.4,18)):
    g=shapely.unary_union([a.buffer(1) for v,a in AR2 if v>=m-.05]).buffer(-1).intersection(hc).buffer(8).buffer(-16).buffer(8).intersection(hc.buffer(-6))
    for h in parts(g):
        if h.area<9000:continue
        for q in [h.exterior]+[i for i in h.interiors if Polygon(i).area>9000]:DL.append((ft,q.simplify(4)))
SND=[(x,y,z*3.2808) for x,y,z in json.load(open('../snd.json')) if hc.contains(Point(x,y))]
D['R']+=pj['R']['2843800'];D['B']+=[b for b in pj['B']['2843800']]
print('harbor',round(hc.area/1e6,1),'sq km,',len(DL),'depth lines,',len(SND),'soundings')
def owner(q,m=150):
    if hc.distance(q)<=80:return w0
    j=RV.nearest(q);return NL[j] if RV.geometries[j].distance(q)<=m else None
NL=list(NAMED);RV=STRtree([G[w] for w in NL]);LD=collections.defaultdict(list)   # every public landing on each river: x, y, 1 for carry-in
for a,p in A['bl']:
    if a[3]!='Yes':
        q=Point(p);j=owner(q)
        if j:LD[j]+=[int(p[0]),int(p[1]),1 if a[1]=='CARRY-IN' else 0]
print('ready',round(time.time()-T0));miss=0
HNAMES=[[int(p[0]),int(p[1]),{'Billings Park Boat Ramp':'Billings Park','Arrowhead Bridge Fishing Pier & Boat Launch':'Arrowhead Bridge','Sajac Memorial Park Boat Ramp':'Sajac Memorial Park','Pokegama River Access':'Pokegama River'}[a[0]]] for a,p in A['bl'] if HB.contains(Point(p)) and hc.distance(Point(p))<=80]
print(HNAMES)
def river(ws):
  global Tl
  Tl=collections.defaultdict(lambda:dict(v={},w=[],n=[],a=[],f=[],t=[],r=[],b=[],l=[],s=[],k=[],d=[],z=[]));miss=0
  for w in ws:
    g=G[w];nm=say(NM[w]);bk=shapely.unary_union([b.buffer(1.5) for b in bank[w]]).buffer(-1.5) if bank[w] else Polygon()
    wat=shapely.unary_union([bk,g.difference(bk.buffer(3)).buffer(1.5)]).buffer(1).buffer(-1).simplify(1.5)
    m=mouth(w);mi=round(g.length/1609.34,1) if whole(w) else 0;info=[nm,mi,say(NM[m]) if m else '',LD.get(w,[])]
    if w==w0:info=[nm,179,'Lake Superior',LD.get(w,[]),HNAMES]
    for h in parts(wat):
        shapely.prepare(h)
        for k in cells(h.bounds):
            q=bx(k)
            if not h.intersects(q):continue
            for z in parts(h.intersection(q)):
                if z.geom_type!='Polygon' or z.area<8:continue
                t=Tl[k];t['v'][w]=info;t['w'].append([w]+[loc(k,list(r.coords)[:-1]) for r in [z.exterior]+[i for i in z.interiors if Polygon(i).area>600]])
    nk=nc.get(NM[w].lower(),[]);nt=STRtree([Point(p) for p,_ in nk]) if nk else None;sp=species(NM[w])
    miss+=not nk
    for l in parts(g):
        # the downstream points, one every 45 m, with what the state says about that stretch
        n=max(1,int(l.length//45));P=shapely.line_interpolate_point(l,np.minimum(l.length,22+45*np.arange(n)));c=shapely.get_coordinates(P);cur=None;last=None
        for i in range(n):
            if i%6==0 or last is None:
                p=P[i];a=[0,0,'',0,0,0,0,0,'']
                if nt is not None:
                    j=nt.nearest(p)
                    if Point(nk[j][0]).distance(p)<2500:x=nk[j][1];a[0]=round(x[3]*2)/2 if (x[3] or 0)<10 else round(x[3] or 0);a[1]=round((x[1] or 0)/2.58999);a[2]=x[2] or ''
                q=near('tr',p,w,400,3);a[3]={'CLASS I':1,'CLASS II':2,'CLASS III':3}.get(q[2],0) if q else 0
                q=near('d4',p,w,400,0);a[4]={'ORW':1,'ERW':2}.get(q[1],0) if q else 0
                a[5]=1 if near('d3',p,w,400,0) else 0
                q=near('mu1',p,w,400,0);z=inside('2',p,NM[w]);a[6]=MU[q[3][:4]] if q else z[1] if z else 0
                a[7]=1 if near('st4',p,w,400,0) or inside('5',p,NM[w]) else 0;a[8]=sp if a[3] else '';last=a
            k=(int(c[i][0]//C),int(c[i][1]//C));t=Tl[k];t['v'][w]=info
            if last not in t['a']:t['a'].append(last)
            z=t['a'].index(last)
            if cur!=(k,z):t['f'].append([w,z,[]]);cur=(k,z)
            t['f'][-1][2]+=loc(k,[c[i]])
  return dict(Tl),miss
import multiprocessing as mp
ws=sorted(NAMED,key=lambda w:-G[w].length)
with mp.get_context('fork').Pool(4) as pool:
    for z,m in pool.map(river,[ws[i::16] for i in range(16)],chunksize=1):
        miss+=m
        for k,t in z.items():
            u=Tl[k];o=len(u['a']);u['v'].update(t['v']);u['w']+=t['w'];u['a']+=t['a'];u['f']+=[[a,b+o,c] for a,b,c in t['f']]
print('rivers',round(time.time()-T0),len(Tl),'squares; no state flow data',miss)
# trout water, any classified stream
by=collections.defaultdict(list)
for a,g in A['tr']:by[a[3]]+=[({'CLASS I':1,'CLASS II':2,'CLASS III':3}[a[2]],LineString(xy(q)),say(a[1] or a[0] or '')) for q in g if len(q)>3]
for v,T in by.items():
    st=STRtree([t[1] for t in T]);gg=linemerge(LN[v]) if LN.get(v) else None
    for l in parts(gg) if gg is not None else [t[1] for t in T]:
        if l.length<60:continue
        n=int(l.length//15);Q=shapely.line_interpolate_point(l,np.linspace(0,l.length,n+1));i,d=st.query_nearest(Q,return_distance=True,all_matches=False);run=[];cl=0;nm=''
        for q,j,e in list(zip(Q,i[1],d))+[(None,0,1e9)]:
            c=T[j][0] if e<150 else 0
            if c!=cl:
                if cl and len(run)>3:
                    r=LineString(run).simplify(1.5)
                    for k in cells(r.bounds):
                        for z in parts(r.intersection(bx(k))):
                            if z.geom_type=='LineString':Tl[k]['t'].append([cl,v,'' if re.search('Trib|nnamed',nm) else nm,loc(k,z.coords)])
                run=run[-1:] if c else [];cl=c
            if c:run.append(q);nm=T[j][2]
print('trout',round(time.time()-T0))
rivt=STRtree([G[w] for w in NAMED]);use={k for k in Tl};wide={(i+a,j+b) for i,j in use for a in(-1,0,1) for b in(-1,0,1)}
for n,w,g in lakes:
    if not len(rivt.query(g,predicate='dwithin',distance=1500)):continue
    g=g.simplify(4)
    for k in cells(g.bounds):
        if k not in wide:continue
        for z in parts(g.intersection(bx(k))):
            if z.geom_type=='Polygon' and z.area>=2000:Tl[k]['n'].append([say(n),w]+[loc(k,list(z.exterior.coords)[:-1])])
# buildings: within 75 m of a river's edge
W=[];
for w in NAMED:
    W+=parts(shapely.unary_union([b for b in bank[w]]+[G[w]]))
WT=STRtree(W);B=[Polygon(xy(r)) for s,r in D['B'] if len(r)>7];hit=np.unique(WT.query(B,predicate='dwithin',distance=75)[0]);print('buildings',len(hit),round(time.time()-T0))
# roads, named and merged; how many riverside buildings stand by each
R=collections.defaultdict(list);seen=set()
for n,c,p in D['R']:
    m=rname(n)
    if not m:continue
    m={'Saint Albans Rd':'St Albans Rd','I- 35':'I-35','Np RR':''}.get(m,m)
    if m:R[m,1 if m.startswith('County Hwy ') or c[5:6] in('C','S','U','I') else 0].append(LineString(xy(p)) if len(p)>3 else None)
RL=[];RK=[]
# the Census draws a road once per map scale, and two names can share one line: the highway, then the longer, is kept
Z=[]
for (m,h),ls in R.items():
    ls=[l for l in ls if l is not None and l.length>5]
    if ls:u=shapely.unary_union(ls);Z+=[(m,h,l.simplify(3)) for l in (parts(linemerge(u)) if u.geom_type=='MultiLineString' else [u])]
Z=[z for z in Z if z[2].length>5];Z.sort(key=lambda z:(-z[1],-z[2].length));geo=[z[2] for z in Z];zt=STRtree(geo);kept=np.zeros(len(Z),bool)
bfs=shapely.buffer(geo,9,quad_segs=2)
for i,(m,h,l) in enumerate(Z):
    o=[j for j in zt.query(l,predicate='dwithin',distance=8) if kept[j]]
    r=shapely.difference(l,shapely.union_all(bfs[o])) if o else l
    for q in parts(r):
        if q.geom_type=='LineString' and (q.length>30 or q.length>l.length*.9):RL.append(q);RK.append((m,h));kept[i]=True
print('roads',len(Z),'kept',len(RL),round(time.time()-T0))
RT=STRtree(RL);cen=[B[i].representative_point() for i in hit];ix,ds=RT.query_nearest(cen,return_distance=True,all_matches=False)
own=collections.Counter()
for a,b,d in zip(ix[0],ix[1],ds):
    if d<150:own[RK[b][0],int(cen[a].x//C),int(cen[a].y//C)]+=1
for i in hit:
    b=B[i];p=b.simplify(.8).exterior.coords[:-1];q=b.representative_point();k=(int(q.x//C),int(q.y//C));Tl[k]['b'].append(loc(k,p))
near500=set(np.unique(rivt.query(RL,predicate='dwithin',distance=1200)[0]))|set(np.nonzero(shapely.dwithin(np.array(RL,dtype=object),hc.simplify(10),1200))[0])
for i in near500:
    for k in cells(RL[i].bounds):
        for z in parts(RL[i].intersection(bx(k))):
            if z.geom_type=='LineString' and z.length>5:Tl[k]['r'].append([RK[i][0],RK[i][1],own[RK[i][0],k[0],k[1]],loc(k,z.coords)])
for key,rows in(('l',A['bl']),('s',A['sf'])):
    for a,p in rows:
        if key=='l' and a[3]=='Yes':continue
        q=Point(p);j=owner(q)
        if not j:continue
        k=(int(p[0]//C),int(p[1]//C));Tl[k][key].append(loc(k,[p])+['c' if a[1]=='CARRY-IN' else 'r',j] if key=='l' else loc(k,[p])+[(a[0] or '').title().replace('Fishing Pier','pier'),j])
for row in LOT.get('k',[]):
    w,x,y=row[:3];k=(int(x//C),int(y//C));Tl[k]['k'].append([w]+loc(k,[(x,y)])+row[3:])
for ft,q in DL:
    q=LineString([p for p in q.coords if 1]);
    for k in cells(q.bounds):
        z=q.intersection(bx(k));z=linemerge(z) if z.geom_type=='MultiLineString' else z
        for l in parts(z):
            if l.geom_type=='LineString':Tl[k]['d'].append([w0,ft,loc(k,l.coords)])
sq={}
for x,y,z in SND:
    k=(int(x//200),int(y//200))
    if z>sq.get(k,(0,0,0))[2]:sq[k]=(x,y,z)
for x,y,z in sq.values():
    k=(int(x//C),int(y//C));Tl[k]['z'].append([w0]+loc(k,[(x,y)])+[round(z)])
shutil.rmtree('tiles',ignore_errors=True);os.mkdir('tiles');tot=0;big=0;keep=[]
for k,t in Tl.items():
    if not(t['w'] or t['r'] or t['t'] or t['n']) or k not in wide:continue
    t={a:b for a,b in t.items() if b};s=json.dumps(t,separators=(',',':'),ensure_ascii=False);open(f'tiles/{k[0]}_{k[1]}.json','w').write(s);tot+=len(s);big=max(big,len(s));keep.append(k)
i0,j0=min(k[0] for k in keep),min(k[1] for k in keep);wd=max(k[0] for k in keep)-i0+1;row=collections.defaultdict(lambda:['0']*wd)
for k in keep:row[k[1]][k[0]-i0]='2' if Tl[k]['f'] else '1'
o=json.load(open('/home/claude/northernwi-realestate-site/preview/rivers/9900000.json'));json.dump(o,open('tiles/st-albans.json','w'),separators=(',',':'))   # the map Alex approved 12/24 stays as it is
json.dump(dict(c=C,i=i0,j=j0,h=[[356056,695282,'st-albans.json']],r=[''.join(row[j]) for j in range(j0,max(k[1] for k in keep)+1)]),open('tiles/index.json','w'),separators=(',',':'))
print(len(keep),'squares',round(tot/1e6,1),'MB, largest',big,'bytes',round(time.time()-T0),'s')
