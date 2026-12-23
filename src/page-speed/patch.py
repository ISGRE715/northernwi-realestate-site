"""String patches on the live minified bundle. usage: patch.py in out"""
import sys
s=open(sys.argv[1]).read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(c,a[:90])
    s=s.replace(a,b)
# 1. one request per listing address on a page: identical requests share one answer; each caller gets its own copy
import re
pat=re.compile(r'fetch\(("/wp-admin/admin-ajax\.php\?action=lofty_idx_api&path="(?:(?!\{credentials).)*?|L|L\.replace\("&page=1&currPage=1","&page="\+n\+"&currPage="\+n\)),\{credentials:"same-origin"\}\)\.then\(function\(t\)\{return t\.json\(\)\}\)')
s,k=pat.subn(lambda m:'ISG_GET('+m.group(1)+')',s)
print('listing requests patched',k)
# 2. map names measured in one pass
a=s.index('var K=function(t,e,L,i,n){var a=n||[];'); b=s.index('var tt=document.querySelector(".isg-wi-mapslot");',a)
s=s[:a]+'''var K=function(t,e,L,i,n){var a=n||[],c=d.viewBox&&d.viewBox.baseVal,p=Math.max(et,c&&c.width?c.x:et),g=Math.min(et+Lt,c&&c.width?c.x+c.width:et+Lt);var q=[];e.forEach(function(e){if(e.x<et||e.x>et+Lt||e.y>h+(M-h)*.4||e.n==="Foxboro"){return}var r=(e.alt||[[0,0]])[0],x=Math.round(e.x+r[0]),y=Math.round(e.y+r[1]);var w=e.href?l("a",{href:e.href,class:"isg-wi__ca","data-c":e.slug},t):null;var u=l("text",{x:x,y:y,class:"isg-wi__t"+(L||"")+(e.c||"")},w||t);u.textContent=e.n;if(i){u.setAttribute("data-cs",i(e))}q.push({e:e,u:u,w:w,x:x,y:y})});q.forEach(function(r){r.b=r.u.getBBox()});q.forEach(function(r){var e=r.e,n=e.alt||[[0,0]],b=r.b,u=r.u;for(var k=0;k<n.length;k++){var o=e.x+n[k][0],x=Math.round(o),y=Math.round(e.y+n[k][1]),X=b.x-r.x+x,Y=b.y-r.y+y;var m=X<p+3?p+3-X:X+b.width>g-3?g-3-X-b.width:0;if(m){var x2=Math.round(o+m);X+=x2-x;x=x2}var v=[X-2,Y-1,X+b.width+2,Y+b.height+1];if(!(k===n.length-1&&e.force)&&a.some(function(t){return v[0]<t[2]&&v[2]>t[0]&&v[1]<t[3]&&v[3]>t[1]})){continue}a.push(v);if(x!==r.x){u.setAttribute("x",x)}if(y!==r.y){u.setAttribute("y",y)}return}(r.w||u).parentNode.removeChild(r.w||u)});return a};'''+s[b:]
# 3. do not redraw the names when neither the map's width nor the fonts changed
rep('var pt=function(){ct();','var pt=function(){var fk=d.getBoundingClientRect().width+"|"+(document.fonts?[].filter.call(Array.from(document.fonts),function(t){return t.status==="loaded"}).length:0)+"|"+(d.getAttribute("viewBox")||"");if(pt.k===fk){return}pt.k=fk;ct();')
# 4. highway shields: hide, measure all, then decide
rep('[].forEach.call(I.childNodes,function(e){var a;e.style.display="";try{a=e.getBBox()}catch(t){return}','[].forEach.call(I.childNodes,function(e){e.style.display=""});var bx=[].map.call(I.childNodes,function(e){try{return e.getBBox()}catch(t){return null}});[].forEach.call(I.childNodes,function(e,ix){var a=bx[ix];if(!a){return}')
# 5. the big names' boxes are read once, not once per county
rep('var o=[].filter.call(W.querySelectorAll("text"),function(e){return(e.getAttribute("data-cs")||"").split(" ").indexOf(t)<0}).map(function(t){var e=t.getBBox();return[e.x-2,e.y-1,e.x+e.width+2,e.y+e.height+1]});',
 'var o=wb.filter(function(e){return e[4].indexOf(t)<0}).map(function(e){return e.slice(0,4)});')
rep('Object.keys(G).forEach(function(t){var e=l("g",{class:"isg-wi__cl","data-c":t},A);','var wb=[].map.call(W.querySelectorAll("text"),function(t){var e=t.getBBox();return[e.x-2,e.y-1,e.x+e.width+2,e.y+e.height+1,(t.getAttribute("data-cs")||"").split(" ")]});Object.keys(G).forEach(function(t){var e=l("g",{class:"isg-wi__cl","data-c":t},A);')
# 6. the street map starts when the visitor is near it; on county pages, where it sits hidden behind the area map, when they reach for the map or pick Listings
rep('t.map="central";ISG_MAP()}','t.map="central";ISG_NEAR(m,ISG_MAP)}')
# 7. /wi/: saved county numbers are used up to 14 hours old (they are refreshed four times a day), instead of every visitor counting 11 MB of listings
rep('Date.now()-Date.parse(t.generated)<4*36e5','Date.now()-Date.parse(t.generated)<14*36e5')
rep('var Gt=setTimeout(function(){Gt=0;zt()},2500);','var Gt=setTimeout(function(){Gt=0;zt()},12e3);')
# 8. area pages: the first screen no longer waits for the for-sale section lower down; that section stays unseen until it is built
rep('return!t||n==="done"||n==="none"||!n&&Date.now()-L>700}','if(!window.ISG_FAST){return!t||n==="done"||n==="none"||!n&&Date.now()-L>700}if(t&&n==="pending"&&!t.__hs){t.__hs=1;t.style.opacity="0";t.style.transition="opacity .3s";var q=Date.now(),z=setInterval(function(){if(t.dataset.isgTyped!=="pending"||Date.now()-q>8e3){clearInterval(z);t.style.opacity=""}},100)}return!t||!!n||Date.now()-L>700}')
# 9. county pages on computers: the menus beside the map are fitted again only when something moved since a pass that changed nothing
rep('if(t.lastElementChild!==k){t.appendChild(k)}Dt()};','if(t.lastElementChild!==k){t.appendChild(k)}if(!window.ISG_FAST){Dt();return}var e=function(){return[window.innerWidth,window.innerHeight,Vt].concat([t,m,k].map(function(t){var e=t.getBoundingClientRect();return[e.left,e.top,e.width,e.height].map(Math.round)}),k.outerHTML,m.style.cssText,$t?$t.style.cssText+$t.textContent.length:"").join("|")},L=e();if(k.__still===L){return}Dt();k.__still=e()===L?L:""};')
# 10. the same fit with less measuring: closed menus have no visible rows, and column counts that only change closed menus are not tried again
rep('var s=i.map(function(t){return t.getBoundingClientRect().height})','var s=window.ISG_FAST&&L.closest(".is-shut")?i.map(function(){return 0}):i.map(function(t){return t.getBoundingClientRect().height})')
FIT='n.some(function(t){jt(t);return qt()})'
assert s.count(FIT)==2
s=s.replace(FIT,'fit(n)')
rep('var Dt=function(){var t=window.innerWidth,e=m.','var fit=function(n){var t=function(t){return!At[t].classList.contains("is-shut")},e=t("z"),L=t("l")||t("r"),i={};return n.some(function(t,a){var r=(e?t[0]:"")+"|"+(L?t[1]+","+t[2]:"");if(window.ISG_FAST&&i[r]&&a<n.length-1){return false}i[r]=1;jt(t);return qt()})};var Dt=function(){var t=window.innerWidth,e=m.')
s='''function ISG_GET(u){var c=window.__isgGets=window.__isgGets||{};if(!c[u]){c[u]=fetch(u,{credentials:"same-origin"}).then(function(t){if(!t.ok){delete c[u]}return t.text()});c[u].catch(function(){delete c[u]})}return c[u].then(function(t){return JSON.parse(t)})}function ISG_NEAR(el,f){if(!window.ISG_FAST||!window.IntersectionObserver){f();return}var d=0,k=0,g=function(){if(!d){d=1;f()}},n=function(){var t=el.closest(".isg-cmap__stage");if(t){if(t.classList.contains("is-lmap")){g();return}["pointerenter","touchstart","focusin","click"].forEach(function(e){t.addEventListener(e,g,{passive:true})});new MutationObserver(function(e,L){if(t.classList.contains("is-lmap")){L.disconnect();g()}}).observe(t,{attributes:true,attributeFilter:["class"]})}else if((window.ISG_MAPLIST_CFG||{}).polys&&++k<30){setTimeout(n,200)}else{g()}};var o=new IntersectionObserver(function(t){if(t.some(function(t){return t.isIntersecting})){o.disconnect();n()}},{rootMargin:"600px 0px"});(window.ISG_LAID||function(g){g()})(function(){o.observe(el)})}'''+s
open(sys.argv[2],'w').write(s)
