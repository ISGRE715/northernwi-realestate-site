# Show area pages sooner. Runs after patch.py and patch-carousel.py: python3 patch-show-sooner.py IN OUT
# Only at an address with ?isg_show=1 until Alex has seen the before and after.
# 1. the lower street map no longer starts while the page is fading in (it froze the fade for about a second on a phone)
# 2. the wait for a for-sale section that has not reported yet drops from 0.7 s to 0.25 s
import sys
s=open(sys.argv[1],newline='').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
r('else if((window.ISG_MAPLIST_CFG||{}).polys&&++k<30){setTimeout(n,200)}else{g()}};',
  'else if((window.ISG_MAPLIST_CFG||{}).polys&&++k<30){setTimeout(n,200)}else if(window.ISG_SHOW){w()}else{g()}},'
  'w=function(){var h=document.documentElement;if(h.classList.contains("isg-area-hold")||h.classList.contains("isg-pf")){setTimeout(w,60);return}'
  'setTimeout(function(){window.requestIdleCallback?requestIdleCallback(g,{timeout:1200}):g()},350)};')
r('return!t||!!n||Date.now()-L>700}return true};','return!t||!!n||Date.now()-L>(window.ISG_SHOW?250:700)}return true};')
open(sys.argv[2],'w',newline='').write(s)
