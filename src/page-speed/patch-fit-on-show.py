# Lists beside the county map are fitted once more right before the page shows. Goes with isg-area-hold.html. IN OUT, on the newest main script
import sys
s=open(sys.argv[1]).read()
a='se();[800,2e3,4e3,8e3].forEach(function(t){setTimeout(se,t)});'
assert s.count(a)==1
open(sys.argv[2],'w').write(s.replace(a,a+'document.addEventListener("isg-fit",se);'))
