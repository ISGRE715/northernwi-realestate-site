import hashlib
s=open('OLD.js',encoding='utf-8',newline='').read()
a='background-color .3s ease,border-color .3s ease !important;}"+"html.isg-home-hdr #page-container{padding-top:0 !important;}'
assert s.count(a)==1
n='background-color .3s ease,border-color .3s ease !important;}"+"@media (hover:hover) and (min-width:992px) and (prefers-reduced-motion:no-preference){html.isg-home-hdr body .sp-header .spark-menu--horizontal > li > a{transition:color .3s ease,fill .3s ease,stroke .3s ease,background-color .3s ease,border-color .3s ease,background-size .28s ease !important;}}"+"html.isg-home-hdr #page-container{padding-top:0 !important;}'
s=s.replace(a,n); h=hashlib.sha1(s.encode()).hexdigest()[:8]
open('isg-site-%s.min.js'%h,'w',encoding='utf-8',newline='').write(s); print(h,len(s.encode()))
