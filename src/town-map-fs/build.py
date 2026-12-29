"""Writes js/isg-tmfs-{hash}.js from isg-tmfs.css and isg-tmfs.js. The hash is the site's usual djb2-xor of the text."""
import json,os,glob
here=os.path.dirname(os.path.abspath(__file__));root=os.path.dirname(os.path.dirname(here))
css=''.join(l.strip() for l in open(here+'/isg-tmfs.css') if l.strip())
out=open(here+'/isg-tmfs.js').read().replace("'__CSS__'",json.dumps(css))
h=5381
for c in out.encode('utf-16-le')[::2] and [ord(x) for x in out]: h=((h*33)^c)&0xffffffff
p=root+'/js/isg-tmfs-%08x.js'%h
open(p,'w').write(out);print(p,len(out))
