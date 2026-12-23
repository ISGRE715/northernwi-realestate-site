# Fits the Zip Codes, Lakes and Rivers lists beside the county map without re-measuring what has not changed. Run on the newest main script: IN OUT
import sys
s=open(sys.argv[1]).read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
# a list is rebuilt during one fitting only when its column count, width or open state differs from what is already on the page
r('e=Math.min(e,i.length)||1;L.innerHTML="";','e=Math.min(e,i.length)||1;var y=window.ISG_FAST&&k.__fitting?[e,n,!!L.closest(".is-shut")].join():"";if(y&&L.__built===y){return}L.__built=y;L.innerHTML="";')
r('if(Vt){Tt();return}ie(false);var n=L;zt=true;','if(Vt){Tt();return}["z","l","r"].forEach(function(t){k.querySelector(\'[data-k="\'+t+\'"]\').__built=""});k.__fitting=1;ie(false);var n=L;zt=true;')
r('if(!qt()){ie(true)}ne()};var Pt=','if(!qt()){ie(true)}ne();k.__fitting=0};var Pt=')
open(sys.argv[2],'w').write(s)
