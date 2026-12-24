# Builds the next js/isg-depth-{hash}.js from the live built file: swaps in this branch's lake-map.js and adds lake-big. Use until the full source tree is
# back on one branch (build.py needs every part). python3 -I src/depth/patch-live.py js/isg-depth-{live}.js {commit whose lake-map.js is in it}
import sys,json,hashlib,subprocess
live,at=sys.argv[1:3]; s=open(live).read()
old=subprocess.run(['git','show',at+':src/depth/lake-map.js'],capture_output=True,text=True,check=True).stdout
show=lambda f:subprocess.run(['git','show',at+':'+f],capture_output=True,text=True)
r=show('src/depth/roads.js').stdout or subprocess.run(['git','show','0681359c:src/depth/roads.js'],capture_output=True,text=True,check=True).stdout
if s.count(r)!=1: sys.exit('that roads.js is not in the live file')
s=s.replace(r,open('src/depth/roads.js').read())
h=show('src/depth/homes.js').stdout
if s.count(h)!=1: sys.exit('that homes.js is not in the live file')
s=s.replace(h,open('src/depth/homes.js').read())
new=open('src/depth/lake-map.js').read(); big=open('src/depth/lake-big.js').read(); css=' '.join(l.strip() for l in open('src/depth/lake-big.css'))
if s.count(old)!=1: sys.exit('that lake-map.js is not in the live file')
s=s.replace(old,'var BIGCSS='+json.dumps(css)+';\n'+new+big)
f='js/isg-depth-'+hashlib.sha256(s.encode()).hexdigest()[:8]+'.js'; open(f,'w').write(s); print(f)
