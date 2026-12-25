# Builds the next js/isg-depth-{hash}.js from the live built file: swaps in this branch's lake map parts. Use until the full source tree is back on one
# branch (build.py needs every part). python3 -I src/depth/patch-live.py js/isg-depth-{live}.js {commit whose lake map parts are in it}
import sys,json,hashlib,subprocess
live,at=sys.argv[1:3]; s=open(live).read()
def was(f): return subprocess.run(['git','show',at+':src/depth/'+f],capture_output=True,text=True,check=True).stdout
def css(t): return 'var BIGCSS='+json.dumps(' '.join(l.strip() for l in t.splitlines()))+';'
def swap(name,old,new):
    global s
    if s.count(old)!=1: sys.exit('that '+name+' is not in the live file')
    s=s.replace(old,new)
for f in ('depth-map.js','roads.js','homes.js','lake-map.js','lake-big.js'): swap(f,was(f),open('src/depth/'+f).read())
swap('lake-big.css',css(was('lake-big.css')),css(open('src/depth/lake-big.css').read()))
f='js/isg-depth-'+hashlib.sha256(s.encode()).hexdigest()[:8]+'.js'; open(f,'w').write(s); print(f)
