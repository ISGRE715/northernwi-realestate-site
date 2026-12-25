# lot rows for the squares from lots_pc.py's cells (totals only): the cell of the same river nearest each river point; width measured from the banks
import json,glob,base64,lzma,hashlib,collections,numpy as np
from scipy.spatial import cKDTree
import sys
t=open(sys.argv[1]).read().strip();print(hashlib.md5(t.encode()).hexdigest())
C={}
for c in json.loads(lzma.decompress(base64.b64decode(t))):
    a=np.array(c[1:]).T;a[:,0]=np.cumsum(a[:,0]);a[:,1]=np.cumsum(a[:,1]);C[c[0]]=(cKDTree(a[:,:2]*500+250),a[:,2:])
stl=json.load(open('ex.json'))['stl'];N=json.load(open('nodes.json'));P=collections.defaultdict(list)
for w,v in N:P[w].append(np.reshape(v,(-1,3)))
WT={int(w):(lambda a:(cKDTree(a[:,:2]),a[:,2]))(np.vstack([np.reshape(p,(-1,3)) for p in ps])) for w,ps in json.load(open('width.json')).items()}
out=[];miss=0
for w,ps in P.items():
    if w==2843800:continue
    for x,y,h in np.vstack([p[::20] for p in ps]):
        z=WT[w][1][WT[w][0].query_ball_point((x,y),550)];wd=0
        if len(z) and (z>0).mean()>.7:wd=round(float(np.median(z[z>0])),1)
        r=[0]*7
        if w in C:
            e,i=C[w][0].query((x,y))
            if e<=360:r=[int(v) for v in C[w][1][i]]
        if wd>9 or r[0]>2:out.append([w,int(x),int(y)]+r+[wd])
out.append([2843800,356056,695282]+stl['lots']+stl['own']+[0])   # St Albans, approved 12/24
json.dump({'k':out},open('lots.json','w'),separators=(',',':'));print(len(out),'rows,',sum(r[3]>2 for r in out),'with lots,',len({r[0] for r in out if r[3]>2}),'rivers')
old=json.load(open('lots.before-hide.json'))['k'];o={(r[0],r[1],r[2]):r for r in old if r[3]>2};n={(r[0],r[1],r[2]):r for r in out if r[3]>2}
b=[k for k in o if k in n];print('old rows',len(o),'both',len(b));print('median ratio lots',np.median([n[k][3]/o[k][3] for k in b]),'ft',np.median([n[k][5]/max(1,o[k][5]) for k in b]))
rows=json.load(open('riv_rows.json'));K=cKDTree([r[1:3] for r in out]);nl=0
for r in rows:
    i=[j for j in K.query_ball_point(r[4:6],700) if out[j][3]>2]
    nl+=bool(i)
print('listings',len(rows),'with lots',nl)
