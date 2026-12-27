# src/depth/*.js + css -> js/isg-depth-{hash}.js, and depth/index.json from the lake files. Run from the repo root.
# It stops first if a lake's map and its page text give different parcel counts (src/water/counts.js).
import json,glob,hashlib,os,subprocess,sys
if subprocess.run(['node','src/water/counts.js','check']).returncode: sys.exit('Fix the parcel counts first: node src/water/counts.js write {the live water file}')
read=lambda f:' '.join(l.strip() for l in open(f))
css=read('src/depth/depth-map.css')
js='(function(){var CSS='+json.dumps(css)+',HOMECSS='+json.dumps(read('src/depth/homes.css'))+',AREACSS='+json.dumps(read('src/community/area-map.css'))+',LISTCSS='+json.dumps(read('src/list-controls/list-controls.css'))+';\n'+open('src/depth/roads.js').read()+open('src/depth/depth-map.js').read()+'var CHAINS='+open('src/depth/chains.json').read()+';\nvar BIGCSS='+json.dumps(read('src/depth/lake-big.css'))+';\n'+open('src/depth/clean-base.js').read()+open('src/depth/place-names.js').read()+open('src/depth/lake-map.js').read()+open('src/depth/lake-ground.js').read()+open('src/depth/lake-big.js').read()+open('src/depth/addr.js').read()+open('src/list-controls/list-controls.js').read()+open('src/depth/homes.js').read()+open('src/community/map-switch.js').read()+open('src/community/area-map.js').read()+open('src/depth/rivers.js').read()+open('src/depth/loader.js').read()+'})();\n'
f=f"js/isg-depth-{hashlib.sha256(js.encode()).hexdigest()[:8]}.js"; open(f,'w').write(js)
ix={}
for p in sorted(glob.glob('depth/[0-9]*.json')):
    d=json.load(open(p))
    if not d['lines']: continue   # no survey: the lake page still gets its roads and buildings, a listing page gets no map
    q=[x for r in d['shore'] for x in r]; ix[d['wbic']]=[round(d['at'][0]),round(d['at'][1]),max(x[0] for x in q),max(x[1] for x in q)]
json.dump(ix,open('depth/index.json','w'),separators=(',',':')); print(f,len(js),ix)
