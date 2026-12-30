import sys
s=open(sys.argv[1],newline='').read()
a='M.filter(function(t){return isFinite(t)}).sort(function(t,e){return e-t}).forEach(function(t){jQuery(a).slick("slickRemove",t)});'
assert s.count(a)==1
b='(function(L){var K=a.slick,R=K&&K.reinit;L.forEach(function(t,e){if(R&&e<L.length-1){K.reinit=function(){}}else if(R){K.reinit=R}try{jQuery(a).slick("slickRemove",t)}finally{if(R)K.reinit=R}})})(M.filter(function(t){return isFinite(t)}).sort(function(t,e){return e-t}));'
open(sys.argv[2],'w',newline='').write(s.replace(a,b))
