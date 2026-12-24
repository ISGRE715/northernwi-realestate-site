# Lake Superior maps show the arterial roads and the roads that go out to the lake, nothing else (Alex 2026-12-24).
# Marks every other highway in depth/55*.json with a fifth value of 1: the map draws it only for a home on that road.
# Run from the repo root after finish.py and before build.py; running it twice changes nothing.
import json,glob
from shapely.geometry import LineString
from shapely.ops import unary_union
LOTS={r[0] for f in glob.glob('depth/55*.json') for r in json.load(open(f))['road'] if r[1] and r[3]>1}   # waterfront lots stand on it, on one map or another
LINKS={'Hwy 137'}   # a state highway that only joins two others behind a town
for f in sorted(glob.glob('depth/55*.json')):
    d=json.load(open(f));op={tuple(o) for o in d['open']}
    shore=unary_union([LineString([r[j],r[(j+1)%len(r)]]) for i,r in enumerate(d['shore']) for j in range(len(r)) if (i,j) not in op]).buffer(500)
    by={}
    for r in d['road']:
        if r[1]:by.setdefault(r[0],[]).append(r)
    off=[]
    for n,rows in by.items():
        g=unary_union([LineString(list(zip(r[2][::2],r[2][1::2]))) for r in rows])
        # a county highway stays when waterfront lots stand on it, or when most of it runs by the shore (County A to Saxon Harbor)
        county='County' in n or 'Co Rd' in n
        if n in LINKS or county and n not in LOTS and (g.length<400 or g.intersection(shore).length<g.length/2):off.append(n)
    for r in d['road']:
        if len(r)>5:continue   # added by superior-links.py
        del r[4:]
        if r[1] and r[0] in off:r.append(1)
    json.dump(d,open(f,'w'),separators=(',',':'));print(d['wbic'],d['town'],'left out:',', '.join(off) or 'none')
