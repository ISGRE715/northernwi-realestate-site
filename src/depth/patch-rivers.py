# Builds the next js/isg-depth-{hash}.js from the live built file: swaps in this branch's depth-map.js, its styles and loader.js, and adds rivers.js.
# python3 -I src/depth/patch-rivers.py js/isg-depth-{live}.js {commit whose sources are in it}
import sys,json,hashlib,subprocess
live,at=sys.argv[1:3]; s=open(live).read()
old=lambda f:subprocess.run(['git','show',at+':src/depth/'+f],capture_output=True,text=True,check=True).stdout
css=lambda t:json.dumps(' '.join(l.strip() for l in t.splitlines()))
now=lambda f:open('src/depth/'+f).read()
had='function isgRiver(' in s
for f in('depth-map.js','depth-map.css','loader.js')+(('rivers.js',) if had else ()):
    a,b=(css(old(f)),css(now(f))) if f.endswith('css') else (old(f),now(f))
    if s.count(a)!=1: sys.exit(f+' of that commit is not in the live file')
    if f=='loader.js' and not had: b=now('rivers.js')+b
    s=s.replace(a,b)
f='js/isg-depth-'+hashlib.sha256(s.encode()).hexdigest()[:8]+'.js'; open(f,'w').write(s); print(f,len(s))
