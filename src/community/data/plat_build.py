# A subdivision's lots from the county's platted parcels: community/{slug}.json. python3 plat_build.py [slug]
from data import *
import sys,re
SALES=json.load(open('sales_all.json'))
SRC={'ah':json.load(open('ah.json')),'bc':json.load(open('bc.json')),'sg':C['sgp']}
CFG={
 'apostle-highlands':dict(key='ah',src='ah',name='Apostle Highlands & Deerfield Estates',at=[46.81,-90.847],step=20,plats={'159':'Deerfield Estates','158':'Deerfield First Addition','108':'Apostle Highlands','107':'Wood Addition','109':'Nob Hill','110':'Oak Ridge','111':'Springhill','112':'Springhill South','340':'Sunset Ridge'}),
 'deerfield-estates':dict(key='df',src='ah',lay='ah',name='Deerfield Estates',at=[46.811,-90.8365],step=20,plats={'159':'Deerfield Estates','158':'First Addition'}),
 'sawgrass':dict(key='sg',src='sg',name='Sawgrass',at=[46.863,-91.0925],step=10,plats={'331':'Sawgrass First Addition','326':'Tierra Shores'}),
 'brickyard-creek':dict(key='bc',src='bc',name='Brickyard Creek',at=[46.844,-90.792],step=10,unit=1,plats={'605':'Brickyard Creek','656':'Brickyard Creek II','665':'Brickyard Creek III','334':'Brickyard Creek III'}),
}
def build(slug):
    c=CFG[slug];M=Comm(c['key'],*c['at']);M.key=c.get('lay',c['key']);P=M.P;lots=[];polys=[];seen=set()
    for A,g in SRC[c['src']]:
        t=A['TAXPARCELID'];pl=t and t.split('-')[-2]
        if pl not in c['plats'] or not g or A['PARCELID'] in seen: continue
        seen.add(A['PARCELID']);num=int(t.split('-')[-1]);poly=max((Polygon([P.f(p) for p in ring]).buffer(0) for ring in g if len(ring)>3),key=lambda p:p.area)
        if poly.area<20: print('small',t,poly.area);continue
        u=10000 if pl in('107','340','334') else 1000;n=num//u;more=num%u
        have={int(q['TAXPARCELID'].split('-')[-1])//u for q,_ in SRC[c['src']] if q['TAXPARCELID'] and q['TAXPARCELID'].split('-')[-2]==pl}
        n=(f'{n} & {n+1}' if num%u==u/10 and n+1 not in have and any(h>n for h in have) else str(n)) if num%u in(0,u/10) else ''
        ac=A['GISACRES'] or A['DEEDACRES'] or 0;ga=poly.area/4046.86
        if ac and abs(ac-ga)>max(.08,ga*.06): print('acres',t[-9:],A['PARCELID'],'deed',ac,'gis',A['GISACRES'],'drawn',round(ga,2))
        polys.append(poly);q=poly.simplify(.35);ce=poly.representative_point();el=M.h(ce.x,ce.y)
        l=dict(n='' if c.get('unit') else n,s=c['plats'][pl],pid=A['PARCELID'],ac=round(ac or ga,2),addr=re.sub(r'\bHwy (\w)',r'Hwy \1',(A['SITEADRESS'] or '').title()) or None,r=fl2(max(parts(q),key=lambda p:p.area).exterior.coords[:-1]),up=round((el-LAKE)/FT/10)*10,sales=SALES.get(A['PARCELID'],[]))
        lots.append(l)
    U=unary_union(polys);x0,y0,x1,y1=U.bounds
    b=M.b;ex=[P.f((b[0],b[3])),P.f((b[2],b[1]))];h=(y1-y0)
    W2=max(h*1.42,(x1-x0)*.6);mx=(x0+x1)/2;clip=box(max(ex[0][0]+4,mx-W2-60),max(ex[0][1]+4,y0-(x1-x0)*.5-60),min(ex[1][0]-4,mx+W2+60),min(ex[1][1]-4,y1+(x1-x0)*.5+60))
    con=M.contours(c['step'],clip,2.2,90)
    con=[q for q in con if q[0]*FT>LAKE+1.5];wat=M.water(clip) if c['key'] in('sg','bc') else []
    # open lake past the pulled heights: the water runs on to the map's edge
    e=round(clip.bounds[2 if c['key']=='bc' else 0],1);far=e+(1200 if c['key']=='bc' else -1200)
    wat=[[far if i%2==0 and abs(v-e)<.2 else v for i,v in enumerate(w)] for w in wat]
    D=dict(slug=slug,name=c['name'],at=M.at,k=[round(P.kx,2),round(P.ky,2)],lots=lots,roads=M.roads(clip),bld=M.blds(U.buffer(200),20),con=con,water=wat,waterName='Lake Superior' if wat else None,box=[round(v,1) for v in (x0,y0,x1,y1)])
    if c.get('unit'): D['heading']='Homes and Homesites'
    A=[l['ac'] for l in lots if l['ac']>=.1];U_=[l['up'] for l in lots]
    D['facts']=[['Homes and homesites' if c.get('unit') else 'Lots',str(len(lots))],['Lot size',f'{min(A):.2f} to {max(A):.2f} acres'],['Above Lake Superior',f'{min(U_)} to {max(U_)} ft']]
    json.dump(D,open(slug+'.json','w'),separators=(',',':'),ensure_ascii=False)
    import os;print(slug,os.path.getsize(slug+'.json'),'lots',len(lots),'nonum',[l['pid'] for l in lots if not l['n']][:20],'bld',len(D['bld']),'con',len(con),'roads',sorted({r[0] for r in D['roads']}),'box',D['box'],'clip',[round(v) for v in clip.bounds],'up',min(l['up'] for l in lots),max(l['up'] for l in lots),'sold lots',sum(1 for l in lots if l['sales']))
for s in sys.argv[1:] or CFG: build(s)
