# src/community/*.js + css -> js/isg-community-{hash}.js. Run from the repo root.
import json,hashlib
css=' '.join(l.strip() for f in('community-map','area-map') for l in open(f'src/community/{f}.css'))
js='(function(){var CSS='+json.dumps(css)+';\n'+open('src/community/community-map.js').read()+open('src/community/area-map.js').read()+open('src/community/map-switch.js').read()+open('src/community/loader.js').read()+'})();\n'
import glob,os
[os.remove(x) for x in glob.glob("js/isg-community-*.js")]
f=f"js/isg-community-{hashlib.sha256(js.encode()).hexdigest()[:8]}.js"; open(f,'w').write(js); print(f,len(js))
