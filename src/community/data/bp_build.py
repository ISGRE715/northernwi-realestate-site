from data import *
bp={a['PARCELID']:(a,g) for a,g in json.load(open('bp.json'))}
M=Comm('bp',46.857,-90.8255);P=M.P
th=math.radians(47.19);ne=(math.sin(th),-math.cos(th));se=(math.cos(th),math.sin(th))
S={}
def L(csm,n,pid,ac,kinds,nw,sw,sold=()): S[(csm,n)]=dict(pid=pid,ac=ac,k=kinds,nw=nw,se=sw)
a=[[271.46,50,117.86],[257.90,50,130.99],[223.76,50,164.69],[189.62,50,200.39],[195.17,50,191.59]]
for i in range(4): L('2342',i+1,str(39310+i),1.51,'BEV',a[i],a[i+1])
L('2127',2,'38235',1.615,'BN',[159.14,312.22],[158.58,307.78]);L('2127',1,'38234',1.597,'BN',[158.58,307.78],[158.04,303.33])
L('2129',1,'38238',1.596,'BN',[158.04,303.33],[166.48,298.9]);L('2129',2,'38239',1.609,'BN',[166.48,298.9],[174.95,294.45])
L('2128',1,'38230',1.623,'BN',[174.95,294.45],[183.43,290.01]);L('2128',2,'38231',1.637,'BN',[183.43,290.01],[190.60,285.57]);L('2128',3,'38232',1.610,'BN',[190.60,285.57],[193.46,265.27])
b=[[174.20,50,234.48],[190.36,50,217.02],[215.51,50,199.57],[228.30,50,182.11]]
for i in range(3): L('2301',i+1,str(39087+i),[1.56,1.60,1.60][i],'BEV',b[i],b[i+1])
L('2127',3,'38236',3.427,'RNBR',[27.13,318.55,428.05,50.18],[25.21,293.9,405.41,50])
L('2127',4,'38237',3.798,'RNBNR',[25.21,70.6,502.37,126.34,50],[25.31,70.88,485.86,114.02,50.01])
L('2129',4,'38241',3.880,'RNBNR',[25.31,70.88,485.86,114.02,50.01],[25,59.48,417.43,124.35,50])
L('2129',3,'38240',2.994,'RNBNR',[25,59.48,417.43,124.35,50],[25.02,61.28,360.39,133.29,50.08])
L('2128',4,'38233',2.525,'RNBNR',[25.02,61.28,360.39,133.29,50.08],[25.51,72.78,360.38,130.24,50.01])
c=[[50.39,317.93,165.03,49.97],[50.30,278.80,167.83,53.07],[50.16,266.21,144.85,50.58],[53.32,294.48,139.37,50.63],[50.16,336.91,134.99,50.01]]
for i in range(4): L('2351',i+1,str(39337+i),[2.53,2.32,2.26,2.46][i],'RBVR',c[i],c[i+1])
import csv
sales=json.load(open('bp_sales.json'))
lots=[];polys=[]
for (csm,n),q in S.items():
    A,g=bp[q['pid']];r=[P.f(p) for p in g[0]][:-1];poly=Polygon(r).buffer(0);polys.append(poly)
    uv=[(p[0]*ne[0]+p[1]*ne[1],p[0]*se[0]+p[1]*se[1]) for p in r];um=sum(u for u,v in uv)/len(uv);vm=sum(v for u,v in uv)/len(uv)
    ext=lambda su,sv:r[max(range(len(uv)),key=lambda j:su*(uv[j][0]-um)+sv*2*(uv[j][1]-vm))]
    WN,EN,ES,WS=ext(-1,-1),ext(1,-1),ext(1,1),ext(-1,1)
    tn=sum(q['nw']);ts=sum(q['se']);cn=[0];cs=[0]
    for x in q['nw']:cn.append(cn[-1]+x/tn)
    for x in q['se']:cs.append(cs[-1]+x/ts)
    z=[];nc=[];build=None
    for i,k in enumerate(q['k']):
        t0n,t1n,t0s,t1s=cn[i],cn[i+1],cs[i],cs[i+1]
        if i==0:t0n=t0s=-.2
        if i==len(q['k'])-1:t1n=t1s=1.2
        def pt(a,b,t):return lerp(a,b,t)
        # widen across so bowed sides are not clipped
        a1,a2,b2,b1=pt(WN,EN,t0n),pt(WN,EN,t1n),pt(WS,ES,t1s),pt(WS,ES,t0s)
        w=lambda p,q_:(p[0]+(p[0]-q_[0])*.2,p[1]+(p[1]-q_[1])*.2)
        quad=Polygon([w(a1,b1),w(a2,b2),w(b2,a2),w(b1,a1)]);zone=quad.intersection(poly)
        if k=='B':
            s1=LineString([WN,EN]).buffer(25*FT);s2=LineString([WS,ES]).buffer(25*FT)
            strip=unary_union([s1,s2]).intersection(zone);build=zone.difference(strip)
            nc=[fl2(p.exterior.coords[:-1]) for p in parts(strip)];build=max(parts(build),key=lambda p:p.area)
            z.append(['B',fl2(build.exterior.coords[:-1])])
        else:
            for p in parts(zone): z.append([k,fl2(p.exterior.coords[:-1])])
    ce=build.centroid;el=M.h(ce.x,ce.y)
    B_i=q['k'].index('B')
    lots.append(dict(n=str(n),s=csm,pid=q['pid'],ac=q['ac'],addr=(A['SITEADRESS'] or '').title() or None,r=fl2(r),z=z,nc=nc,
      d=[round(tn),round(math.dist(EN,ES)/FT),round(ts),round(math.dist(WN,WS)/FT)],c=[round(v,1) for v in (*WN,*EN,*ES,*WS)],
      ba=round(build.area/FT/FT/100)*100,bd=[round(q['nw'][B_i]),round(q['se'][B_i])],el=round(el/FT/5)*5,up=round((el-LAKE)/FT/10)*10,sales=sales.get(q['pid'],[])))
U=unary_union(polys);x0,y0,x1,y1=U.bounds;clip=box(x0-640,y0-300,x1+640,y1+300)
D=dict(slug='bolder-pointe',name='Bolder Pointe',at=M.at,k=[round(P.kx,2),round(P.ky,2)],lots=lots,roads=M.roads(clip),bld=M.blds(clip,20),con=M.contours(20,clip),box=[round(v,1) for v in (x0,y0,x1,y1)])
json.dump(D,open('bolder-pointe.json','w'),separators=(',',':'),ensure_ascii=False)
if __name__=='__main__':
    import os
    print(os.path.getsize('bolder-pointe.json'),len(D['con']),[r[:2]+[len(r[2])//2] for r in D['roads']],len(D['bld']),D['box'])
    for l in lots: print(l['s'],l['n'],l['ac'],round(Polygon(list(zip(l['r'][::2],l['r'][1::2]))).area/4046.86,3),l['addr'],l['d'],'ba',l['ba'],'el',l['el'],l['up'],l['sales'])
