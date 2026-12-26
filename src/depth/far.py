# A calmer outline and depth shades for a very large, many-armed lake seen whole (Alex 2026-12-25, on the Chippewa Flowage: "just fucking hideous. I cant tell you why").
# At 30 to 70 metres a pixel its 299 islands and channels, and four depths hugging the shore, turn to specks. The far shape leaves out what is too small to read there; the true one
# comes back as the visitor zooms in (lake-map.js, `far`). python3 -I src/depth/far.py depth/2399700.json ...   Needs numpy and opencv.
import json,sys,numpy as np,cv2
def ras(rs,lo,q,W,H):
    im=np.zeros((H,W),np.uint8)
    if rs: cv2.fillPoly(im,[np.round((np.array(r,float).reshape(-1,2)-lo)/q*16).astype(np.int32) for r in rs],1,8,4)
    return im
def disk(r): r=max(1,int(round(r)));return cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
def small(im,least,fill=None):
    n,l,s,_=cv2.connectedComponentsWithStats(im,connectivity=8 if fill is None else 4)
    o=im.copy()
    for i in range(1,n):
        if s[i,4]<least: o[l==i]=0
    return o
def smooth(im,s): return (cv2.GaussianBlur(im.astype(np.float32),(0,0),s)>.5).astype(np.uint8)
def gen(d,mpp):
    q=mpp/5; pad=60
    P=np.concatenate([np.array(r,float) for r in d['shore']]);lo=P.min(0)-pad*q;W,H=[int(v)+2*pad for v in (P.max(0)-P.min(0))/q]
    w=ras(d['shore'],lo,q,W,H)
    nx=np.zeros((H,W),np.uint8)
    for r in d.get('next',[]): nx|=ras([r[2]],lo,q,W,H)
    px=5
    # close hair-thin gaps, then islands too small to read go under
    c=cv2.morphologyEx(w,cv2.MORPH_CLOSE,disk(px*.45))
    land=small((1-c).astype(np.uint8),(px*px)*14,1); c=1-land
    core=cv2.morphologyEx(c,cv2.MORPH_OPEN,disk(px*.75))
    core=small(core,px*px*45)
    # thin arms stay only when they join two parts
    rest=c&(1-core); n,l,s,_=cv2.connectedComponentsWithStats(rest,connectivity=8)
    k,cl=cv2.connectedComponents(core); big=cv2.dilate(cl.astype(np.float32),disk(3)).astype(int); nb=cv2.dilate(((nx>0)&(core==0)).astype(np.uint8),disk(3))
    keep=core.copy(); up=list(range(k+1))
    def root(i):
        while up[i]!=i: i=up[i]
        return i
    # thickest first; a piece stays only if it joins parts that nothing else joins yet
    for i in sorted(range(1,n),key=lambda i:-s[i,4]/max(s[i,2],s[i,3])):
        if s[i,4]<px*px*2: continue
        x,y,a,b=s[i,:4];m=l[y:y+b,x:x+a]==i
        t={root(v) for v in set(np.unique(big[y:y+b,x:x+a][m]))-{0}}
        if len(t)>1 or t and nb[y:y+b,x:x+a][m].any() and max(a,b)>px*25:
            keep[y:y+b,x:x+a][m]=1; t=list(t)
            for v in t[1:]: up[v]=t[0]
    thin=keep&(1-core); thin=cv2.dilate(thin,disk(1.5))
    keep=smooth(keep|thin,px*.45)|cv2.dilate(thin,disk(1))
    keep=small(keep,px*px*10)
    out=[];prev=keep
    for z in sorted({x[0] for x in d['lines']}):
        g=ras([x[1] for x in d['lines'] if x[0]==z],lo,q,W,H)&keep
        g=cv2.morphologyEx(g|(1-keep),cv2.MORPH_CLOSE,disk(px*1.3))&keep  # a fringe too thin to read goes
        g=cv2.morphologyEx(g,cv2.MORPH_OPEN,disk(px*1.3))
        g=smooth(g|(1-prev),px*.8)&prev
        g=small(g,px*px*30); g=1-small((1-g).astype(np.uint8),px*px*30,1); g=g&prev
        g=cv2.morphologyEx(g,cv2.MORPH_OPEN,disk(px*.8)); g=small(g,px*px*30)
        if g.any(): out.append((z,g));prev=g
    return keep,out,lo,q
def trace(im,lo,q,eps):
    c,_=cv2.findContours(im,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE);o=[]
    for r in c:
        r=cv2.approxPolyDP(r,eps,True)[:,0]
        if len(r)>3: o.append([int(round(v)) for p in (r*q+lo) for v in p])
    return o
def light(l,eps):
    r=cv2.approxPolyDP(np.array(l,np.float32).reshape(-1,1,2),eps,False)[:,0]; return [int(round(v)) for p in r for v in p]
if __name__=='__main__':
    for f in sys.argv[1:]:
        d=json.load(open(f)); P=np.concatenate([np.array(r,float) for r in d['shore']]); w,h=P.max(0)-P.min(0)
        m=max(w/690,h/560); k,b,lo,q=gen(d,m)
        d['far']={'m':round(m,1),'shore':trace(k,lo,q,2.4),'lines':[[z,r] for z,g in b for r in trace(g,lo,q,2.4)]}
        # streams to within 6 metres, whole metres: the file loses more than the far shape adds
        for r in d.get('run',[]): r[1]=light(r[1],6)
        t=json.dumps(d,separators=(',',':'),ensure_ascii=False); open(f,'w').write(t); print(f,'m',d['far']['m'],'far',len(json.dumps(d['far'],separators=(',',':'))),'file',len(t))
