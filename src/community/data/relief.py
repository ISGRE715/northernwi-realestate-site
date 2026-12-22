# Shaded ground and the community's outline for one lot file. python3 relief.py {slug} {elevation key} {out dir}
# Writes {slug}.webp (grey relief, a soft shadow round the community, faded to the map's ground tone at its edge)
# and adds to {slug}.json: relief = [x, y, width, height] in the lot file's metres, out = the community's outline rings.
import json,sys
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from shapely.geometry import Polygon
from shapely.ops import unary_union
from geo import Proj
GROUND=230                     # #e6e6e6, the map's ground
slug,key,dst=sys.argv[1:4]
D=json.load(open(f'{dst}/{slug}.json'));E=json.load(open('elev.json'))[key];P=Proj(*D['at'])
W,H=E['W'],E['H'];z=np.cumsum(np.array([int(v) for v in E['d'].split()],float).reshape(H,W),axis=1)/10
b=[float(v) for v in E['b'].split(',')];x0,y0=P.f((b[0],b[3]));x1,y1=P.f((b[2],b[1]))
def smooth(a,n):
    for _ in range(n):
        q=np.pad(a,1,mode='edge');a=(q[:-2,1:-1]+q[2:,1:-1]+q[1:-1,:-2]+q[1:-1,2:]+4*q[1:-1,1:-1])/8
    return a
SC=3;w,h=W*SC,H*SC;m=(x1-x0)/w
z=np.asarray(Image.fromarray(smooth(z,5).astype('f')).resize((w,h),Image.BICUBIC),float);z=smooth(z,6)
gy,gx=np.gradient(z,m)
def shade(az,alt,ex):
    a,t=np.radians(az),np.radians(alt);n=np.sqrt(1+(gx*ex)**2+(gy*ex)**2)
    return (np.sin(t)+np.cos(t)*(-gx*ex*np.sin(a)+gy*ex*np.cos(a)))/n
s=.65*shade(315,45,4)+.35*shade(270,55,4);s-=np.median(s)
g=GROUND+np.clip(s*105,-80,25)
rings=[Polygon([(l['r'][i],l['r'][i+1]) for i in range(0,len(l['r']),2)]).buffer(0) for l in D['lots']]
gap={'apostle-highlands':16,'brickyard-creek':4}.get(slug,13)   # closes over the roads between lots, never over open ground
U=unary_union(rings).buffer(gap,join_style=2).buffer(-gap,join_style=2).union(unary_union(rings)).buffer(.3,join_style=2).simplify(.4)
polys=[p for p in getattr(U,'geoms',[U]) if p.area>20]
flat=lambda c:[round(v*10)/10 for q in c for v in q]
D['out']=[[flat(p.exterior.coords[:-1])] for p in polys]
mask=Image.new('L',(w,h),0);d=ImageDraw.Draw(mask)
px=lambda c:[((x-x0)/m,(y-y0)/m) for x,y in c]
for p in polys: d.polygon(px(p.exterior.coords),fill=255)
r=9/m
cast=np.asarray(mask.transform(mask.size,Image.AFFINE,(1,0,-r*.5,0,1,-r*.7)).filter(ImageFilter.GaussianBlur(r)),float)/255
g=g-cast*(1-np.asarray(mask,float)/255)*58      # beside the community, never on its lots
yy,xx=np.mgrid[0:h,0:w];e=np.minimum(np.minimum(xx,w-1-xx)/(w*.07),np.minimum(yy,h-1-yy)/(h*.07)).clip(0,1);e=e*e*(3-2*e)
g=GROUND+(g-GROUND)*e
Image.fromarray(g.clip(0,255).astype('uint8')).convert('RGB').save(f'{dst}/{slug}.webp',quality=62,method=6)
D['relief']=[round(v,1) for v in (x0,y0,x1-x0,y1-y0)]
json.dump(D,open(f'{dst}/{slug}.json','w'),separators=(',',':'),ensure_ascii=False)
import os;print(slug,(w,h),'webp',os.path.getsize(f'{dst}/{slug}.webp'),'outlines',len(polys))
