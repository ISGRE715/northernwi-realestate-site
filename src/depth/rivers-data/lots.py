# lot rows for the squares: counted where the state's parcel map answered, width everywhere
import json,glob,collections,numpy as np,shapely
from scipy.spatial import cKDTree
t=json.load(open(glob.glob('/tmp/claude-tool-results/c998dba0*/mcp-remote*ulwgjkgbczxr*')[0]))[0]['text'];d=json.loads(json.JSONDecoder().raw_decode(t)[0]);print('parcels',d[0],'chunks',d[1],'left',d[2],'rows',d[3])
lot=collections.defaultdict(list)
for r in d[4]:lot[r[0]].append(r)
stl=json.load(open('ex.json'))['stl'];lot[2843800].append([2843800,356056,695282]+stl['lots']+stl['own']+[0])
N=json.load(open('nodes.json'));P=collections.defaultdict(list)
for w,v in N:P[w].append(np.reshape(v,(-1,3)))
WD=json.load(open('width.json'));WT={int(w):(lambda a:(cKDTree(a[:,:2]),a[:,2]))(np.vstack([np.reshape(p,(-1,3)) for p in ps])) for w,ps in WD.items()}
out=[]
for w,ps in P.items():
    a=np.vstack(ps).astype(float);t=cKDTree(a[:,:2]);q=np.vstack([p[::20] for p in ps]);L=lot.get(w,[]);LT=cKDTree([r[1:3] for r in L]) if L else None
    for x,y,h in q:
        z=WT[w][1][WT[w][0].query_ball_point((x,y),550)];wd=0
        if len(z) and (z>0).mean()>.7 and w!=2843800:wd=round(float(np.median(z[z>0])),1)
        r=[0]*7
        if LT is not None:
            e,i=LT.query((x,y))
            if e<=(700 if w==2843800 else 300):r=L[i][3:10]
        if wd>9 or r[0]>2:out.append([w,int(x),int(y)]+list(r)+[wd])
out=[r for r in out if r[0]!=2843800]+[[2843800,356056,695282]+stl['lots']+stl['own']+[0]]
json.dump({'k':out},open('lots.json','w'),separators=(',',':'));print(len(out),'rows,',sum(r[3]>2 for r in out),'with lots')
for n,p in dict(chip=[435815,593451],nam=[407961,617972],cran=[423237,702599],mid=[376161,667121],stl=[356056,695282]).items():
    print(n,min(out,key=lambda r:np.hypot(r[1]-p[0],r[2]-p[1])))
