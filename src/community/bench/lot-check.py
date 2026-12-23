import json
from shapely.geometry import Polygon,LineString
from shapely.validation import make_valid
from shapely.ops import unary_union
from PIL import Image,ImageDraw
d=json.load(open('community/bolder-pointe.json'))
pts=lambda r:[(r[i],r[i+1]) for i in range(0,len(r),2)]
R={l['pid']:Polygon(pts(l['r'])).buffer(0) for l in d['lots']}
F={l['pid']:Polygon(pts(l['f'])).buffer(0) for l in d['lots']}
ks=list(R)
print('overlaps m2',[(a,b,round(R[a].intersection(R[b]).area,1)) for i,a in enumerate(ks) for b in ks[:i] if R[a].intersection(R[b]).area>2])
u=unary_union(list(R.values()));print('sliver holes m2',round(u.buffer(1).buffer(-1).area-u.area,1))
roads=[LineString(pts(r[2])) for r in d['roads']];print([(r[0],r[1]) for r in d['roads']])
for l in d['lots']:
    cut=R[l['pid']].difference(F[l['pid']])
    ps=[p for p in getattr(cut,'geoms',[cut]) if p.area>20]
    print(l['s'],l['n'],'cut',[(round(p.area),'crossed by road' if any(q.intersects(p) for q in roads) else 'no road') for p in ps],'extra',round(F[l['pid']].difference(R[l['pid']]).area,1))
x0,y0,x1,y1=d['box'];k=2.2;im=Image.new('RGB',(int((x1-x0+60)*k),int((y1-y0+60)*k)),'white');D=ImageDraw.Draw(im)
T=lambda q:[((x-x0+30)*k,(y-y0+30)*k) for x,y in q]
for l in d['lots']: D.polygon(T(pts(l['f'])),fill='#d6d6d6')
for l in d['lots']: D.line(T(pts(l['r'])+pts(l['r'])[:1]),fill='red',width=2)
for r in d['roads']: D.line(T(pts(r[2])),fill='black',width=4)
im.save('/tmp/h/chk.png');print(im.size)
