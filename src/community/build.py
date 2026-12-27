# src/community/*.js + css -> js/isg-community-{hash}.js. Run from the repo root.
import json,hashlib
css=' '.join(l.strip() for f in('community-map','area-map','full') for l in open(f'src/community/{f}.css'))
listcss=' '.join(l.strip() for l in open('src/list-controls/list-controls.css'))
js='(function(){var CSS='+json.dumps(css)+',LISTCSS='+json.dumps(listcss)+';\n'+open('src/list-controls/list-controls.js').read()+open('src/community/community-map.js').read()+open('src/community/area-map.js').read()+open('src/community/map-switch.js').read()+open('src/community/full.js').read()+open('src/community/loader.js').read()+'})();\n'
import glob,os
f=f"js/isg-community-{hashlib.sha256(js.encode()).hexdigest()[:8]}.js"; open(f,'w').write(js); print(f,len(js))
