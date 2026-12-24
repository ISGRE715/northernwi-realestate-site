import numpy as np,json
from scipy.ndimage import gaussian_filter
from skimage.measure import find_contours,approximate_polygon
KY=449.2745710571165;KX=.692773*KY
g=np.load('grid_ft.npy');H,W=g.shape;G0=g
wet=np.load('wet.npy');S=4;XA,YA=190,-110
xu=lambda c:((c+.5)/W*2.15-92.35+92.9294)*KX
yu=lambda r:(47.11-(47.2-(r+.5)/H*.7))*KY
N=590;rows=np.arange(H);last=g[:,W-12]
def shore(x):
    col=wet[:,min(int((x-XA)*S),wet.shape[1]-1)];return np.nonzero(col)[0].max()/S+YA
sh0=shore;s0=shore(848);dr=.7/H*KY;ext=np.zeros((H,N),g.dtype)
for j in range(N):
    sh=(s0-shore(xu(W+j)))/dr;r=rows+sh*np.clip((yu(rows)-20)/80,0,1);v=np.interp(r,rows,last,right=0);t=min(1,j/170);t=t*t*(3-2*t);off=np.clip((sh0(xu(W+j))-yu(rows))/45,0,1);ext[:,j]=v*(1-t*off)+460*t*off
g=np.concatenate([g,ext],1);s=gaussian_filter(g,2.0);s0_=gaussian_filter(G0,2.0)
X=lambda c:((c+.5)/W*2.15-92.35+92.9294)*KX
Y=lambda r:(47.11-(47.2-(r+.5)/H*.7))*KY
out={'fill':{},'line':{}}
for L in (50,200,400,600):
    p=np.pad(s,1);d=''
    for c in find_contours(p,L):
        q=np.array([(X(b-1),Y(a-1)) for a,b in c]);q=approximate_polygon(q,.12)
        if len(q)>4:d+='M'+'L'.join('%.1f %.1f'%tuple(v) for v in q)+'Z'
    out['fill'][L]=d;ln=[]
    for c in find_contours(s0_,L):
        q=np.array([(X(b),Y(a)) for a,b in c]);q=approximate_polygon(q,.12)
        if np.hypot(*np.diff(q,axis=0).T).sum()>14:ln.append([[round(float(x),1),round(float(y),1)] for x,y in q])
    out['line'][L]=ln
json.dump(out,open('sup_depth.json','w'),separators=(',',':'))
print({k:len(v) for k,v in out['fill'].items()},{k:len(v) for k,v in out['line'].items()})
