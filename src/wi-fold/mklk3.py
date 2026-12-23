# lakes.json (lakes with a page) + the site's own county map lakes that have no page -> lakes2.json. No page: path '' and flag 3.
import json,re,io,contextlib
from math import *
src=open('mklk.py').read();a=src.index('def area(r)');b=src.index('own={}');exec(src[a:b])
src2=open('mklk2.py').read();exec(src2[src2.index('def span'):src2.index("W=198.1")]);i0=src.index('def path(R)');exec(src[i0:src.index('out=[]',i0)])
m=json.load(open('../northernwi-realestate-site/isg-mapdata-4c17a406.json'));D=json.load(open('lk_d.json'));J=json.load(open('lakes.json'))
mt={}
for g,M,d in D:
    for c,v in m['c'].items():
        if any(t[2][:60]==d[:60] for t in v['l']):mt[c]=M
def R(d,M):
    o=[]
    for s in re.findall(r'M[^M]+',d):
        n=[float(q) for q in re.findall(r'-?\d+\.?\d*',s)];x,y=n[0],n[1];p=[(x,y)]
        for i in range(2,len(n)-1,2):x+=n[i];y+=n[i+1];p.append((x,y))
        o.append([(M[0]*x+M[4],M[3]*y+M[5]) for x,y in p])
    return o
pg=[l[11] for l in J if l[11]];new={}
for c,v in m['c'].items():
    for t in v['l']:
        if 'Chain of Lakes' in t[0]:continue
        r=R(t[2],mt[c]);P=[p for q in r for p in q];q=(min(p[0] for p in P),min(p[1] for p in P),max(p[0] for p in P),max(p[1] for p in P))
        if any(b[0]-1.5<q[0] and q[2]<b[2]+1.5 and b[1]-1.5<q[1] and q[3]<b[3]+1.5 for b in pg):continue
        if not(202<q[0] and q[2]<930 and q[3]<827):continue
        n=re.sub(r' \(.*\)','',t[0]);co=c.split('-')[0].title()
        k=(n,round(t[1]));e=new.get(k)
        if e:e[0]+=r;e[1].append(co)
        else:new[k]=[r,[co]]
for (n,ac),(r,cs) in sorted(new.items(),key=lambda t:-t[0][1]):
    d,x,y=pole(r);ys=span(r,x,3) or [y];P=[p for q in r for p in q]
    J.append(['',n,' & '.join(cs)+(' Counties' if len(cs)>1 else ' County'),ac,0,'',round(x,1),round(max(ys),1),round(min(ys),1),path(r),3,[floor(min(p[0] for p in P)),floor(min(p[1] for p in P)),ceil(max(p[0] for p in P)),ceil(max(p[1] for p in P))]])
s=json.dumps(J,ensure_ascii=False,separators=(',',':'));open('lakes2.json','w').write(s)
N=[j for j in J if not j[0]];print(len(J),len(N),len(s),[(j[1],j[3]) for j in N])
names={j[1] for j in J if j[0]};print('same name as a page lake:',[(j[1],j[2]) for j in N if j[1] in names])
