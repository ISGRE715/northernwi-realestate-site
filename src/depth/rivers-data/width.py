# how wide each river is, every 100 m: straight across, bank to bank
import json,collections,numpy as np,shapely
from shapely.geometry import Polygon
H=json.load(open('hyd.json'));N=json.load(open('nodes.json'));C=1500
bk=collections.defaultdict(list);W={w for w,_ in N}
def poly(R):
    g=Polygon()
    for r in sorted((Polygon(np.reshape(r,(-1,2))).buffer(0) for r in R if len(r)>7),key=lambda q:-q.area):g=g.symmetric_difference(r)
    return g
cell={}
for n,w,rs in H['P'].values():
    if w not in W:continue
    g=poly(rs);b=g.bounds
    if g.is_empty:continue
    for i in range(int(b[0]//C),int(b[2]//C)+1):
        s=shapely.intersection(g,shapely.box(i*C,b[1],i*C+C,b[3]))
        if s.is_empty:continue
        for j in range(int(s.bounds[1]//C),int(s.bounds[3]//C)+1):
            q=shapely.intersection(s,shapely.box(i*C,j*C,i*C+C,j*C+C))
            if not q.is_empty:cell.setdefault((w,i,j),[]).append(q)
cell={k:shapely.union_all(v) for k,v in cell.items()};out=collections.defaultdict(list)
for w,v in N:
    a=np.reshape(v,(-1,3)).astype(float);k=np.arange(0,len(a),4);p=a[k];d=a[np.minimum(k+2,len(a)-1),:2]-a[np.maximum(k-2,0),:2];l=np.hypot(*d.T);l[l==0]=1;n=np.c_[-d[:,1],d[:,0]]/l[:,None];r=np.minimum(4*p[:,2]+10,600)[:,None]
    seg=shapely.linestrings(np.stack([p[:,:2]-n*r,p[:,:2]+n*r],1));wd=np.zeros(len(p))
    for q in range(len(p)):
        if p[q,2]>0:
            i,j=int(p[q,0]//C),int(p[q,1]//C);t=0
            x0,y0,x1,y1=seg[q].bounds
            for ii in range(int(x0//C),int(x1//C)+1):
                for jj in range(int(y0//C),int(y1//C)+1):
                    g=cell.get((w,ii,jj))
                    if g is not None:t+=shapely.intersection(seg[q],g).length
            wd[q]=t
    out[w].append(np.c_[p[:,:2],wd].round(1).tolist())
json.dump(out,open('width.json','w'))
