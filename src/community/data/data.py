import json,math
from geo import *
from shapely.geometry import Polygon,LineString,MultiPolygon,box
from shapely.ops import unary_union
import numpy as np, contourpy
C=json.load(open('county.json')); EL=json.load(open('elev.json'))
LAKE=183.4
def elev(k):
    v=EL[k];W,H=v['W'],v['H'];d=np.array([int(x) for x in v['d'].split()],float).reshape(H,W);z=np.cumsum(d,axis=1)/10
    b=[float(x) for x in v['b'].split(',')];return b,W,H,z
class Comm:
    def __init__(s,key,lat,lng): s.key=key;s.P=Proj(lat,lng);s.at=[lat,lng];s.b,s.W,s.H,s.z=elev(key)
    def h(s,x,y):
        lng=x/s.P.kx+s.P.g;lat=s.P.a-y/s.P.ky;b=s.b
        i=(lng-b[0])/(b[2]-b[0])*s.W-.5;j=(b[3]-lat)/(b[3]-b[1])*s.H-.5
        i=min(max(i,0),s.W-1.001);j=min(max(j,0),s.H-1.001);a,c=int(i),int(j);u,v=i-a,j-c;z=s.z
        return (z[c,a]*(1-u)+z[c,a+1]*u)*(1-v)+(z[c+1,a]*(1-u)+z[c+1,a+1]*u)*v
    def contours(s,step_ft,clip,tol=1.2,minlen=60):
        b=s.b;xs=[s.P.f((b[0]+(i+.5)/s.W*(b[2]-b[0]),0))[0] for i in range(s.W)];ys=[s.P.f((0,b[3]-(j+.5)/s.H*(b[3]-b[1])))[1] for j in range(s.H)]
        z=s.z.copy()
        for _ in range(3): # light smoothing
            q=np.pad(z,1,mode='edge');z=(q[:-2,1:-1]+q[2:,1:-1]+q[1:-1,:-2]+q[1:-1,2:]+4*q[1:-1,1:-1])/8
        g=contourpy.contour_generator(xs,ys,z/FT);o=[]
        for ft in range(int(z.min()/FT//step_ft+1)*step_ft,int(z.max()/FT)+1,step_ft):
            for l in g.lines(ft):
                m=LineString(l).simplify(tol).intersection(clip)
                for q in getattr(m,'geoms',[m]):
                    if q.geom_type=='LineString' and q.length>minlen:o.append([ft,flat(q.coords)])
        return o
    def water(s,clip,m=183.75):
        b=s.b;xs=[s.P.f((b[0]+(i+.5)/s.W*(b[2]-b[0]),0))[0] for i in range(s.W)];ys=[s.P.f((0,b[3]-(j+.5)/s.H*(b[3]-b[1])))[1] for j in range(s.H)]
        o=[]
        polys,offs=contourpy.contour_generator(xs,ys,s.z,fill_type='OuterOffset').filled(0,m)
        for p,f in zip(polys,offs):
            q=Polygon(p[f[0]:f[1]]).buffer(0).intersection(clip)
            for r in parts(q):
                if r.area>20000:o.append(flat(r.simplify(1.5).exterior.coords[:-1]))
        return o
    def layer(s,n): return C['L'][s.key].get(str(n),[])
    def roads(s,clip,skip=()):
        by={}
        for a,g in s.layer(6):
            for p in g or []: by.setdefault((a.get('FullStNm') or a.get('DsplayName') or '',a.get('St_Jdx') or ''),[]).append(LineString([s.P.f(q) for q in p]))
        from shapely.ops import linemerge
        o=[]
        for (n,k),ls in by.items():
            if n in skip: continue
            m=linemerge(ls) if len(ls)>1 else ls[0]
            m=m.intersection(clip)
            for q in getattr(m,'geoms',[m]):
                if q.geom_type=='LineString' and q.length>15:o.append([n,k,flat(q.simplify(.6).coords)])
        return o
    def blds(s,clip,minm=30):
        o=[]
        for a,g in s.layer(2):
            if a.get('status')=='demolished' or not g: continue
            p=Polygon([s.P.f(q) for q in g[0]]).buffer(0)
            if p.area>=minm and p.within(clip): o.append(flat(p.simplify(.4).exterior.coords[:-1]))
        return o
def flat(c): return [round(v*10)/10 for p in c for v in p]
def fl2(c): return [round(v*10)/10 for p in c for v in p]
def parts(g): return [q for q in getattr(g,'geoms',[g]) if q.geom_type=='Polygon' and q.area>2]
def lerp(a,b,t): return (a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)
