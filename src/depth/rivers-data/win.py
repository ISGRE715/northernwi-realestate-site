import pyproj,json,math,subprocess,sys,re,numpy as np,shapely
from collections import defaultdict
from shapely.geometry import Polygon,LineString,Point,box,MultiPolygon
from shapely.ops import unary_union,linemerge
S='/home/claude/alex-skills/plugins/isg-dev/skills/isgdev-bathymetry/scripts/'
H=json.load(open('hyd.json'));P=json.load(open('pt.json'))
C=lambda p:np.reshape(p,(-1,2))
LN=defaultdict(list);OR={};NM={}
for n,w,o,h,ps in H['L'].values():
    LN[w]+=[LineString(C(p)) for p in ps if len(p)>3];OR[w]=max(OR.get(w,0),o or 0);NM[w]=n
SAY={'Saint ':'St. ',' Fk':' Fork'}
def say(n):
    for a,b in SAY.items():n=n.replace(a,b) if a!=' Fk' else re.sub(r'\bFks?\b',lambda m:'Forks' if m[0]=='Fks' else 'Fork',n)
    return n
def poly(R):
    g=Polygon()
    for r in sorted((Polygon(r).buffer(0) for r in R if len(r)>3),key=lambda q:-q.area):g=g.symmetric_difference(r)
    return g
def mouth(w):
    g=linemerge(LN[w]);ends=[Point(q) for l in getattr(g,'geoms',[g]) for q in(l.coords[0],l.coords[-1])];best=(0,None)
    for v,ls in LN.items():
        if v==w or OR[v]<OR[w]:continue
        u=shapely.MultiLineString(ls)
        if u.distance(g)>12:continue
        if any(u.distance(e)<=12 for e in ends) and OR[v]>best[0]:best=(OR[v],v)
    return best[1]
# the download's own frame: a river that reaches it, or the state line, has no true length here
FR=[pyproj.Transformer.from_crs(4326,3071,always_xy=True).transform(a,b) for a,b in((-92.95,45.25),(-88.95,47.05))]
BORDER={2843800,2601400,2940300,1179900}
def whole(w):
    b=shapely.MultiLineString(LN[w]).bounds;return w not in BORDER and b[0]>FR[0][0]+9000 and b[1]>FR[0][1]+9000 and b[2]<FR[1][0]-9000
def flow(w,B,at):
    out=[]
    for l in LN[w]:
        for i in range(max(1,int(l.length//45))):
            t=min(l.length,22+i*45);p=l.interpolate(t)
            if not B.contains(p):continue
            a,b=l.interpolate(max(0,t-25)),l.interpolate(min(l.length,t+25));d=a.distance(b)
            if d<15:continue
            out.append([round(p.x-at[0]),round(at[1]-p.y),round((b.x-a.x)/d,2),round((a.y-b.y)/d,2)])
    return out
ENC=json.load(open('../enc.json'));AR=[(v,poly(g)) for t in('227','228') for v,_,g in ENC[t] if v is not None]
def estuary(B):
    p=json.load(open('../pull.json'));N={'Saint Louis River','Spirit Lake','Lake Superior','Mud Lake','Pokegama River'}
    W=[(w[1],poly(w[3])) for w in p['W']];c=unary_union([g.buffer(1.5) for n,g in W if n in N])
    c=unary_union([c]+[g.buffer(1.5) for n,g in W if n=='Unnamed' and g.distance(c)<4]).buffer(-1.5).intersection(B)
    c=c.buffer(-8).buffer(8).intersection(c);return max(getattr(c,'geoms',[c]),key=lambda g:g.area)
def depths(U,X,put,p,r):
    out=[]
    for m,ft in((1.8,6),(3.6,12),(5.4,18)):
        g=unary_union([a.buffer(1) for v,a in AR if v>=m-.05]).buffer(-1).intersection(U).buffer(8).buffer(-16).buffer(8).intersection(U.buffer(-6))
        for h in getattr(g,'geoms',[g]):
            if h.is_empty or h.area<9000:continue
            for q in [h.exterior]+[i for i in h.interiors if Polygon(i).area>9000]:
                c=list(q.simplify(4).coords)[:-1];on=[any(abs(a[t]-v)<14 for t,v in X) for a in c]
                if not any(on):out.append([ft,put(c)]);continue
                s=on.index(True);c=c[s:]+c[:s];on=on[s:]+on[:s];run=[]
                for a,o in zip(c+[c[0]],on+[True]):
                    if o:
                        if len(run)>2:out.append([ft,put(run),1])
                        run=[]
                    else:run.append(a)
    return out
EX=json.load(open('ex.json'))
def build(k,p,r):
    d=P[k];home=Point(p);harbor=k=='stl';w=2843800 if harbor else min(LN,key=lambda v:min(l.distance(home) for l in LN[v]))
    for q in d['W']:
        if not harbor and q[2]==602 and q[0] in LN and 'nnamed' not in q[1] and poly(q[3]).distance(home)<min(l.distance(home) for l in LN[w]):w=q[0]
    B=box(p[0]-r,p[1]-r,p[0]+r,p[1]+r)
    ln=unary_union(LN[w]).intersection(B.buffer(300));bank=unary_union([poly(q[3]).buffer(1.5) for q in d['W'] if q[0]==w]).buffer(-1.5)
    wat=unary_union([bank,ln.difference(bank.buffer(3)).buffer(1.5)]).buffer(1).buffer(-1).intersection(B)
    if harbor:wat=estuary(B)
    # the stretch the home is on, and any other piece of the same river close by; a far loop that only clips a corner says nothing
    ps=sorted(getattr(wat,'geoms',[wat]),key=lambda g:g.distance(home));ps=ps[:1]+[g for g in ps[1:] if g.distance(home)<r*.7 and g.area>300]
    at=[round(p[0]-r),round(p[1]+r)];put=lambda c:[[round(a-at[0],1),round(at[1]-b,1)] for a,b in c]
    X=((0,p[0]-r),(0,p[0]+r),(1,p[1]-r),(1,p[1]+r));cut=lambda a,b:any(abs(a[t]-v)<3 and abs(b[t]-v)<3 for t,v in X)
    sh=[];op=[]
    for g in ps:
        g=g.simplify(1.5)
        for q in [g.exterior]+[i for i in g.interiors if Polygon(i).area>600]:
            c=list(q.coords)[:-1];i=len(sh);sh.append(put(c));op+=[[i,j] for j in range(len(c)) if cut(c[j],c[(j+1)%len(c)])]
    nx=[]
    for q in d['W']:
        if harbor or q[0]==w or 'nnamed' in (q[1] or 'Unnamed'):continue
        g=poly(q[3]).intersection(B)
        for h in getattr(g,'geoms',[g]):
            if h.area<4000:continue
            c=list(h.simplify(4).exterior.coords)[:-1];nx.append([say(q[1]),'',[v for a in put(c) for v in a],[j for j in range(len(c)) if cut(c[j],c[(j+1)%len(c)])]])
    # facts
    near=ln.intersection(home.buffer(500));a=bank.intersection(home.buffer(500)).area;L=near.length;R=[]
    if a>0 and L>100 and bank.buffer(5).intersection(near).length>L*.7:
        ft=a/L*3.2808;R.append(['Width here',f'About {round(ft/10)*10 if ft<300 else round(ft/50)*50:,} ft'])
    mi=sum(l.length for l in LN[w])/1609.34;m=mouth(w)
    if whole(w):R.append(['Length',f'{round(mi)} miles' if mi>=10 else f'{mi:.1f} miles'])
    if m:R.append(['Flows into',say(NM[m])])
    lands=[(Point(g['x'],g['y']).distance(home)/1609.34,x) for x,g in d['A'] if g and x['ABANDON_FLAG']!='Yes' and min(l.distance(Point(g['x'],g['y'])) for l in LN[w])<150]
    e=EX.get(k,{})
    if harbor:R=[['Max depth here',f"{round(max(z for x,y,z in json.load(open('../snd.json')) if wat.contains(Point(x,y)))*3.2808)} ft"]]
    if e.get('q'):R.insert(1 if R and R[0][0]=='Width here' else 0,['Avg flow',f"{e['q']:,.0f} cubic ft a second"])
    if e.get('km2'):R.append(['Drains',f"{e['km2']/2.58999:,.0f} sq miles"])
    R+=e.get('river',[])
    F=[]
    def one(key):
        z=[(unary_union([LineString(c) for c in g if len(c)>1]).distance(home),i,a) for i,(a,g) in enumerate(d['F'][key]) if g and str(w) in str(a['WBIC'])];z=[q for q in z if q[0]<400];return min(z)[2] if z else None
    t=one('tr');o=one('or')
    if t:F.append(['Trout',{'CLASS I':'Class 1, self-sustaining','CLASS II':'Class 2, some stocking','CLASS III':'Class 3, stocked'}.get(t['TROUT_CLASS_CODE'],t['TROUT_CLASS_CODE'].title())])
    if e.get('species'):F.append(['Species',e['species']])
    if e.get('musky'):F.append(['Musky',e['musky']])
    if e.get('sturgeon'):F.append(['Sturgeon',e['sturgeon']])
    F+=e.get('fish',[])
    Z=[]
    if e.get('nc'):Z.append(['Type',{'Coldwater':'Coldwater stream','Cool-Warm Headwater':'Cool to warm headwater','Cool-Cold Mainstem':'Cool to cold river','Large River':'Large river'}[e['nc']]])
    if o:Z.append(['State rating',{'ORW':'Outstanding water','ERW':'Exceptional water'}[o['ORW_ERW']]])
    if e.get('wild'):Z.append(['Protected as','National Wild and Scenic River'])
    Y=e.get('access',[])
    if lands and not Y:
        t,x=min(lands,key=lambda q:q[0]);Y=[['Boat landing',f'{t:.1f} miles'+(', carry-in' if x['LANDING_TYPE_CODE']=='CARRY-IN' else '')]]
    info=[['The river',R+Z]]+([['Fish',F]] if F else [])+([['Access',Y]] if Y else [])
    if e.get('lots'):
        n,bu,ft=e['lots'];q=e['own'];T=sum(q);v=[100*x//T for x in q]
        for i in sorted(range(4),key=lambda i:-(100*q[i]%T))[:100-sum(v)]:v[i]+=1
        info+=[['The shoreline here',[['Lots',f'About {n}, {bu} with buildings'],['Typical lot',f'About {5*round(ft/5):,} ft of frontage']],1],
          ]+([['Ownership here',[[f'{x}%',l] for x,l in zip(v,['Owner Occupant','Elsewhere in '+e['town'],'Elsewhere in Wisconsin','Out of State']) if x],1]] if T>=25 else [])
    # the class comes from the DNR's trout layer, the line itself from the finer hydro layer the map is drawn from
    trout=[];by=defaultdict(list)
    for a,g in d['F']['tr']:
        c={'CLASS I':1,'CLASS II':2,'CLASS III':3}.get(a['TROUT_CLASS_CODE'])
        if c:by[a['WBIC']]+=[(c,LineString(q),say(a['LOCAL_NAME'] or a['OFFICIAL_NAME'] or '')) for q in g or [] if len(q)>1]
    for v,T in by.items():
        for l in linemerge(LN[v]).geoms if LN.get(v) and linemerge(LN[v]).geom_type!='LineString' else ([linemerge(LN[v])] if LN.get(v) else [t[1] for t in T]):
            z=l.intersection(B)
            for h in getattr(z,'geoms',[z]):
                if h.geom_type!='LineString' or h.length<60:continue
                q=[h.interpolate(i*h.length/max(1,int(h.length//15))) for i in range(int(h.length//15)+1)];run=[];cl=0
                for p1 in q+[None]:
                    t=min((t for t in T),key=lambda t:t[1].distance(p1)) if p1 else None
                    c=t[0] if t and t[1].distance(p1)<150 else 0
                    if c!=cl:
                        if cl and len(run)>3:trout.append([cl,put(LineString(run).simplify(1.5).coords),1 if v==w else 0,'' if re.search('Trib|nnamed',nm) else nm])
                        run=run[-1:] if c else [];cl=c
                    if c:run.append(p1);nm=t[2]
    land=[[round(g['x']-at[0]),round(at[1]-g['y']),'c' if x['LANDING_TYPE_CODE']=='CARRY-IN' else 'r'] for x,g in d['A'] if g and x['ABANDON_FLAG']!='Yes' and B.contains(Point(g['x'],g['y'])) and (wat.distance(Point(g['x'],g['y']))<80 if harbor else min(l.distance(Point(g['x'],g['y'])) for l in LN[w])<150)]
    o=dict(name=say(NM[w]),wbic=k,at=at,shore=sh,lines=depths(wat,X,put,p,r) if harbor else [],max=0,land=land,open=op,page='',next=nx,river=1,trout=trout,flow=flow(w,unary_union(ps).buffer(12),at))
    json.dump(o,open(f'd/{k}.json','w'));size=lambda r:abs(sum(r[i]*r[(i+3)%len(r)]-r[(i+2)%len(r)]*r[i+1] for i in range(0,len(r),2)))/2
    json.dump(dict(L={},R={k:d['R']},B={k:[[round(size(b)),b] for b in d['B']]}),open(f'n-{k}.json','w'));json.dump({},open('none.json','w'))
    for c in(['roads.py',f'n-{k}.json','d','none.json'],['buildings.py',f'n-{k}.json',f'd/{k}.json']):
        q=subprocess.run([sys.executable,'-I',S+c[0]]+c[1:],capture_output=True,text=True)
        if q.returncode:print(q.stderr[-400:])
    o=json.load(open(f'd/{k}.json'));o['info']=info
    for q in o['road']:q[0]={'Saint Albans Rd':'St Albans Rd','I- 35':'I-35','Np RR':''}.get(q[0],q[0])
    json.dump(o,open(f'd/{k}.json','w'),separators=(',',':'));print(k,o['name'],info,len(sh),'rings',len(json.dumps(o)),'bytes; next',[n[0] for n in nx])
if __name__=='__main__':
    PT=dict(stl=[356056,695282],chip=[435815,593451],flam=[425409,544420],nam=[407961,617972],cran=[423237,702599],mid=[376161,667121])
    for k,p in PT.items():build(k,p,int(sys.argv[1]) if k=='stl' else 1300)
