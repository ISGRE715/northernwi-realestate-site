"""Writes js/isg-mapbar-{hash}.js from isg-mapbar.css and isg-mapbar.js. The hash is the site's usual djb2-xor of the text."""
import json,os
here=os.path.dirname(os.path.abspath(__file__));root=os.path.dirname(os.path.dirname(here))
css=''.join(l.strip() for l in open(here+'/isg-mapbar.css') if l.strip() and not l.startswith('/*'))
out=open(here+'/isg-mapbar.js').read().replace("'__CSS__'",json.dumps(css))
h=5381
for c in out: h=((h*33)^ord(c))&0xffffffff
p=root+'/js/isg-mapbar-%08x.js'%h
open(p,'w').write(out);print(p,len(out))
