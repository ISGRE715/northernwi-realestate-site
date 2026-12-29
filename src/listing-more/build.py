# The listing pages' file for both sites. Run from the repo root: python3 src/listing-more/build.py [path to terser]
import json,hashlib,subprocess,sys,re
rd=lambda f:open(f).read()
css=' '.join(l.strip() for l in rd('src/community/area-map.css').splitlines())
area='var AREA_CSS='+json.dumps(css)+';\n'+rd('src/community/area-map.js')+rd('src/community/map-switch.js')+rd('src/listing-more/area.js')
# idx has no pinch prompt of its own: the shared one goes in, for Mapbox maps only, so its lake maps stay as they are
p=rd('src/pinch/isg-pinch.html'); pc=re.search(r'<style[^>]*>(.*?)</style>',p,re.S).group(1); pj=re.search(r'<script[^>]*>(.*?)</script>',p,re.S).group(1)
assert pj.count("document.querySelectorAll('svg')")==1
pinch="if(!window.__isgPinch&&!document.getElementById('isg-pinch-css')){var pc=document.createElement('style');pc.id='isg-pinch-css';pc.textContent="+json.dumps(pc)+";document.head.appendChild(pc);"+pj.replace("document.querySelectorAll('svg')",'[]')+'}'
more=[rd('src/listing-more/'+f+'.js') for f in('sheet','crumbs','sold-date')]
for name,parts in(('',['(function(){'+area+'})()']+more),('idx-',['(function(){'+area+'})()',"if(/^\\/(listing-detail|sold-listing\\/detail)\\//.test(location.pathname)){"+pinch+'}',more[0]])):
    js=subprocess.run([sys.argv[1] if len(sys.argv)>1 else 'terser','-c','-m'],input=';\n'.join(parts),capture_output=True,text=True,check=True).stdout
    f=f"js/isg-listing-more-{name}{hashlib.sha256(js.encode()).hexdigest()[:8]}.min.js"; open(f,'w').write(js); print(f,len(js))
