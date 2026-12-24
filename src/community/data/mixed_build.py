"""Subdivisions that mix platted lots and condominium buildings. python3 mixed_build.py {slug}
A condominium building is one shape with its homes listed in u {tax id: unit}, because its units stack or sit a few steps apart."""
import json,re,sys,collections
json.dump({'L':json.load(open('cty.json')),'sgp':[]},open('county.json','w'));json.dump(json.load(open('ele.json')),open('elev.json','w'))
from data import *
from shapely.geometry import Point
MLS=json.load(open('mls.json'))
# Telemark Hills, second phase (plat of 2026): the county has the lots but not yet their lot numbers
PHASE2=set('39904 39905 39906 39907 39908 39909 39918 39914 39915 39916 39941 39928 39929 39934 39922 39933 39920 39921 39930 39931'.split())
# ground the owners share, not lots
SHARED={'39134','39242'}
CFG={
 'telemark-village':dict(key='tm',name='Telemark Village',at=[46.1855,-91.2495],step=20,pad=9,
   plats={'284':'Ski Village North','309':'The Village Kame','340':'Telemark Hills'},part=['642'],condo={'642':'Telemark Condominiums','302':'Valhalla Townhouses'},extra=lambda A:'Telemark Hills' if A['PARCELID'].strip() in PHASE2 else None),
 'lakewoods':dict(key='lw',name='Lakewoods',at=[46.1978,-91.1250],step=10,pad=3,lake=1,view=[-735,-395,560,515],
   plats={'321':"Young's Assessor's Plat"},condo={'622':'Lakewoods Villages','619':'Lakewoods Forest Ridges','629':'Oak Ridge'}),
 'port-superior':dict(key='ps',name='Port Superior',at=[46.7900,-90.8500],step=20,pad=4,lake=1,view=[-640,-560,690,150],
   plats={'257':'Port Superior Shores'},condo={'634':'Port Superior Village','651':'Waterford on the Bay','662':'Brookside Hideaway'}),
}
def sales_of(units):
    # one sale can cover two units: listed once, under the first
    o={}
    for pid,unit in units:
        for on,price,mls in MLS.get(pid,[]): o.setdefault(mls,[on,price,mls,unit])
    return sorted(o.values(),reverse=True)
def lakewater(M,clip):
    # an inland lake: the traced shore lines close against the edge of the picture; a piece is water where the ground is level with the lake
    from shapely.ops import polygonize
    L=[LineString([M.P.f(p) for p in l]) for l in json.load(open('lake.json'))]
    J=[]
    for l in L:
        for k in (0,-1):
            p=Point(l.coords[k])
            if l.coords[0]!=l.coords[-1] and clip.exterior.distance(p)<40: J.append(LineString([p,(p.x,clip.bounds[1]-1)]))
    net=unary_union(L+J+[clip.exterior]);out=[]
    for q in polygonize(net):
        c=q.representative_point();h=M.h(c.x,c.y)
        print('piece',round(q.area),round(c.x),round(c.y),round(h,1))
        if h<426.3 and q.area>800: out.append(q)
    return [flat(r.simplify(1.5).exterior.coords[:-1]) for r in parts(unary_union(out)) if r.area>3000]
def build(slug):
    c=CFG[slug];M=Comm(c['key'],*c['at']);P=M.P;lots=[];polys=[];seen=set();B=collections.defaultdict(list)
    for A,g in json.load(open(c['key']+'.json')):
        pid=A['PARCELID'].strip();t=A['TAXPARCELID'];pl=t.split('-')[-2] if t else None
        if not g or not pid or pid in seen or pid in SHARED: continue
        s=c['plats'].get(pl) or (not t and c.get('extra') and c['extra'](A)) or None
        poly=max((Polygon([P.f(p) for p in r]).buffer(0) for r in g if len(r)>3),key=lambda p:p.area)
        ad=re.sub(r'\s+',' ',(A['SITEADRESS'] or '')).strip().title() or None
        if pl in c['condo']:
            seen.add(pid)
            if ad is None: continue   # the ground round the units
            m=re.match(r'(.*?) Unit (\w+)$',ad or '');B[(pl,m.group(1) if m else ad)].append((pid,m.group(2).upper() if m else t.split('-')[-1],poly));continue
        if not s: continue
        seen.add(pid);ga=poly.area/4046.86;ac=A['GISACRES'] or A['DEEDACRES'] or 0
        if ac and abs(ac-ga)>max(.08,ga*.06): print('acres',pid,t,ac,'drawn',round(ga,2))
        if ga>3.5 or ga<.05: print('odd size',pid,t,ad,ac,round(ga,2))
        num=int(t.split('-')[-1]) if t else 0;n=str(num//1000) if num and num%1000==0 and num//1000<89 else ''
        ce=poly.representative_point();up=round((M.h(ce.x,ce.y)-(425.8 if slug=='lakewoods' else LAKE))/FT/10)*10
        polys.append(poly);l=dict(n=n,s=s,pid=pid,ac=round(ga if not ac or abs(ac-ga)>max(.08,ga*.2) else ac,2),addr=ad,r=flat(poly.simplify(.35).exterior.coords[:-1]),sales=MLS.get(pid,[]))
        if c.get('lake'): l['up']=up
        lots.append(l)
    FEET=[Polygon([P.f(p) for p in g[0]]).buffer(0) for _,g in M.layer(2) if g]
    # a lot drawn over a smaller one gives up that ground
    for i,l in enumerate(lots):
        for j,m in enumerate(lots):
            if i!=j and polys[i].area>polys[j].area and polys[i].intersection(polys[j]).area>3:
                polys[i]=max(parts(polys[i].difference(polys[j])),key=lambda p:p.area);l['r']=flat(polys[i].simplify(.35).exterior.coords[:-1]);print('gives way',l['pid'],'to',m['pid'],l['ac'],round(polys[i].area/4046.86,2))
    for (pl,ad),v in B.items():
        # units share a shape when they are in the same building as the county draws it, or, with no building drawn, when they touch
        near=lambda p:max(range(len(FEET)),key=lambda i:FEET[i].intersection(p.buffer(3)).area)
        by=collections.defaultdict(list)
        for u in v:
            i=near(u[2]);by[i if FEET[i].intersection(u[2].buffer(3)).area>3 else 'none'].append(u)
        for i,us in sorted(by.items(),key=lambda e:-len(e[1])):
            part=unary_union([p.buffer(1) for _,_,p in us]);mine=[(a,b) for a,b,_ in us];on=[] if i=='none' else [FEET[i]]
            q=unary_union(on or [part]).buffer(c['pad'],join_style=2,mitre_limit=1.5).simplify(.4);q=max(parts(q),key=lambda p:p.area)
            for o in polys: q=q.difference(o.buffer(.2)) if o.intersects(q) else q
            q=Polygon(max(parts(q),key=lambda p:p.area).exterior);polys.append(q)
            lots.append(dict(n='',s=c['condo'][pl],u={a:b for a,b in sorted(mine,key=lambda z:z[1])},addr=ad,r=flat(q.exterior.coords[:-1]),sales=sales_of(mine)))
            if pl in c.get('part',()): lots[-1]['part']=1   # its tax bills are shares of a unit, so they are not counted as homes
            print(pl,ad,len(mine),round(part.area),[b for _,b in mine][:12])
    U=unary_union(polys);x0,y0,x1,y1=U.bounds;b=M.b;a0=P.f((b[0],b[3]));a1=P.f((b[2],b[1]))
    clip=box(a0[0]+4,a0[1]+4,a1[0]-4,a1[1]-4)
    con=M.contours(c['step'],clip,2.2,90);wat=lakewater(M,clip) if slug=='lakewoods' else M.water(clip) if c.get('lake') else []
    if c.get('lake'): con=[q for q in con if q[0]*FT>(426 if slug=='lakewoods' else LAKE)+1.5]
    D=dict(slug=slug,name=c['name'],at=M.at,k=[round(P.kx,2),round(P.ky,2)],lots=lots,roads=M.roads(clip),bld=M.blds(U.buffer(200),20),con=con,water=wat,waterName=('Lake Namekagon' if slug=='lakewoods' else 'Lake Superior') if wat else None,box=c.get('view') or [round(v,1) for v in (x0,y0,x1,y1)],heading='Homes and Homesites')
    A=[l['ac'] for l in lots if l.get('ac',0)>=.1];n=sum(len(l['u']) for l in lots if l.get('u'));shared=any(l.get('part') for l in lots)
    D['facts']=[['Lots',str(len(lots)-sum('u' in l for l in lots))],['Condominium buildings',str(sum('u' in l for l in lots))] if shared else ['Condominiums',str(n)],['Lot size',f'{min(A):.2f} to {max(A):.2f} acres']]
    json.dump(D,open('/root/northernwi-realestate-site/community/'+slug+'.json','w'),separators=(',',':'),ensure_ascii=False)
    print(slug,D['facts'],collections.Counter(l['s'] for l in lots),'con',len(con),'bld',len(D['bld']),'box',D['box'],'clip',[round(v) for v in clip.bounds])
for s in sys.argv[1:] or CFG: build(s)
