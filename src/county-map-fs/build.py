"""Writes js/isg-cmfs-{hash}.js from the newest isg-cmfs-*.html (style + script). The hash is the site's usual djb2-xor of the text."""
import json,os,glob,re
here=os.path.dirname(os.path.abspath(__file__));root=os.path.dirname(os.path.dirname(here))
s=open(sorted(glob.glob(here+'/isg-cmfs-*.html'))[-1]).read()
css=re.search(r'<style id="isg-cmfs-css">\n(.*?)</style>',s,re.S)[1];js=re.search(r'<script id="isg-cmfs">\n(.*?)</script>',s,re.S)[1]
mark="if(window.__isgCmfs){return}window.__isgCmfs=1;\n";assert js.count(mark)==1
out=js.replace(mark,mark+"var st0=document.createElement('style');st0.id='isg-cmfs-css';st0.textContent="+json.dumps(css)+";document.head.appendChild(st0);\n")
h=5381
for c in out: h=((h*33)^ord(c))&0xffffffff
p=root+'/js/isg-cmfs-%08x.js'%h
open(p,'w').write(out);print(p,len(out))
