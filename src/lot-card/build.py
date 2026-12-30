# src/lot-card/*.js + css -> js/isg-lot-card-{hash}.js. Run from the repo root. The file reads community/*.json and parcels/*.json from its own commit.
import json,hashlib,re,glob,os
PAGES={'bolder-pointe':'/wi/bayfield/bolder-pointe/','apostle-highlands':'/wi/bayfield/apostle-highlands/','brickyard-creek':'/wi/bayfield/brickyard-creek/','sawgrass':'/wi/cornucopia/sawgrass/','telemark-village':'/wi/cable/telemark-village/','port-superior':'/wi/bayfield/port-superior/','lakewoods':'/wi/cable/lakewoods/'}
P={}
for s,page in PAGES.items():
    d=json.load(open(f'community/{s}.json')); xs=[v for l in d['lots'] for v in l['r'][::2]]; ys=[v for l in d['lots'] for v in l['r'][1::2]]
    ids=sorted({str(q[2]) for l in d['lots'] for q in l.get('sales') or [] if len(q)>2 and q[2]}|{str(m) for l in d['lots'] for m in l.get('mls') or []})
    ad=sorted({m.group(1)+m.group(2).lower() for l in d['lots'] if l.get('addr') for m in [re.match(r'(\d{4,6}) ([A-Za-z]+)',l['addr'])] if m})
    P[s]=[page,d['at'],d['k'],[round(min(xs)),round(min(ys)),round(max(xs)),round(max(ys))],ids,ad]
M=json.load(open('src/parcels/listings.json'))
M={os.path.basename(p)[:-5]:M[os.path.basename(p)[:-5]] for p in sorted(glob.glob('parcels/*.json'))}
R=lambda f:open('src/lot-card/'+f).read()
js='(function(){var CSS='+json.dumps(' '.join(l.strip() for l in R('lot-card.css').splitlines()))+',PLACES='+json.dumps(P,separators=(',',':'))+',PARCELS='+json.dumps(M,separators=(',',':'))+';\n'+R('lot-card.js')+R('match.js')+R('land.js')+R('../parcels/pull.js')+R('loader.js')+'})();\n'
for o in glob.glob('js/isg-lot-card-*.js'): os.remove(o)
f=f"js/isg-lot-card-{hashlib.sha256(js.encode()).hexdigest()[:8]}.js"; open(f,'w').write(js); print(f,len(js))
