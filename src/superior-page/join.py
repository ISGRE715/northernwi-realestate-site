"""Run after data.py: a highway piece that stops just short of another one is carried to it, so no road shows a gap; a stub under 8 units is dropped.
python3 join.py   (rewrites data.json)"""
import json,math,os
f=os.path.join(os.path.dirname(os.path.abspath(__file__)),'data.json');d=json.load(open(f));r=d['r']
def near(p,a,b):
    dx,dy=b[0]-a[0],b[1]-a[1];L=dx*dx+dy*dy or 1e-9;t=max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L));q=(a[0]+t*dx,a[1]+t*dy);return math.hypot(p[0]-q[0],p[1]-q[1]),q
P={(k,i):[(q[j],q[j+1]) for j in range(0,len(q),2)] for k in r for i,q in enumerate(r[k])}
inside=lambda e:222<e[0]<800 and e[1]<290
def best(key,e):return min(near(e,o[j],o[j+1]) for K,o in P.items() if K!=key for j in range(len(o)-1))
for key in list(P):
    q=P[key]
    loose=[e for e in(q[0],q[-1]) if inside(e) and best(key,e)[0]>.35]
    n=sum(math.dist(a,b) for a,b in zip(q,q[1:]))
    if len(loose)==1 and n<8 and best(key,loose[0])[0]<2 and key[0]=='2' and loose[0][0]<280:print('stub dropped',key,round(n,1));del P[key];continue
    for at in(0,-1):
        e=q[at]
        if not inside(e):continue
        g,z=best(key,e)
        if .1<g<7:
            z=(round(z[0],1),round(z[1],1));q.insert(0,z) if at==0 else q.append(z)
            if g>.35:print('joined',key,round(g,2))
d['r']={k:[[v for p in P[(k,i)] for v in p] for i in range(len(r[k])) if (k,i) in P] for k in r}
json.dump(d,open(f,'w'),separators=(',',':'))
