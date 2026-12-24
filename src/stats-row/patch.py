"""python3 patch.py in.js : the numbers row of area pages when few homes sold (writes js/isg-site-{hash}.min.js)
Fewer than 3 MLS sales in the row's period: no zeros, no dashes, no months of supply. A subdivision page shows its own recorded
sales and county facts instead (window.isgPlaceNumbers, set by src/community/loader.js). Other pages keep only the boxes that say
something; a lake left with fewer than 2 shows the DNR facts its own opening words state, a town shows no row."""
import sys, hashlib, subprocess, os
s = open(sys.argv[1]).read()
def r(a, b):
    global s
    assert s.count(a) == 1, (a[:80], s.count(a)); s = s.replace(a, b)
# 6/26 reads as a day
r('m.getMonth()+1+"/"+String(m.getFullYear()).slice(2)', '"Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[m.getMonth()]+" "+m.getFullYear()')
# the lake medians: a dash is not a number
r('if(w==null&&Z.length<2){Z.unshift(["Median, homes","-"])}if(x==null&&Z.length<2){Z.push(["Median, land","-"])}', '')
r('d.push(["Months supply",c.length?(i.length/(c.length/12)).toFixed(1):"0.0"]);', 'if(c.length>2){d.push(["Months supply",(i.length/(c.length/12)).toFixed(1)])}')
note = '(c.length?"Sales in the last "+l+" months.":"No MLS sales in the last "+l+" months.")+(s?" Median sold prices.":" New listings in the last 90 days.")'
r('if(d.length<2){return}var C=document.createElement("div");C.className="isg-stats";',
  'd=d.filter(function(t){return t[1]!=="0"});'
  'var has=function(e){return d.some(function(t){return t[0].indexOf(e)===0})};'
  'var F=[c.length?"Sales in the last "+l+" months.":n.length?"MLS sales on record.":"",has("Median")?"Median sold prices.":"",has("New")?"New listings in the last 90 days.":""].filter(Boolean).join(" ");'
  'var J=function(){'
  'if(d.length<2&&s){var X=(e.querySelector(".cbl__text")||e).textContent.replace(/,/g,""),q=function(t){var e=X.match(t);return e&&Number(e[1]).toLocaleString("en-US")};'
  'var Y=[["Acres",q(/([0-9.]+) acres/)],["Deepest point",q(/([0-9.]+) feet at (?:the|its) deepest/)||q(/deepest water is ([0-9.]+) feet/)],["Average depth",q(/averages ([0-9.]+) feet/)],["Shoreline",q(/([0-9.]+) miles? of shoreline/)]].filter(function(t){return t[1]}).map(function(t){return t[0]==="Acres"?t:[t[0],t[1]+(t[0]==="Shoreline"?" mi":" ft")]});'
  'if(d.length+Y.length>1){d=d.concat(Y);F="Lake facts from the Wisconsin DNR."}}'
  'if(d.length<2){return}var C=document.createElement("div");C.className="isg-stats";')
# phones: every value on one line and all at one size, the largest that fits the narrowest cell, so the cells match and the lines meet
r('var B=function(){var t=[].slice.call(C.querySelectorAll(".isg-stat"));t.forEach(function(t){t.style.width="auto"});',
  'var W=0;var B=function(){W=C.clientWidth;var t=[].slice.call(C.querySelectorAll(".isg-stat"));t.forEach(function(t){t.style.width="auto"});'
  'var Q=t.reduce(function(e,t){var c=t.parentNode,g=getComputedStyle(c),p=parseFloat(g.paddingLeft)+parseFloat(g.paddingRight);var h=getComputedStyle(t);p+=parseFloat(h.paddingLeft)+parseFloat(h.paddingRight);return c.clientWidth?Math.min(e,c.clientWidth-(p<10?10:p+8)):e},9999);'
  '[["isg-stat__v",14],["isg-stat__k",8]].forEach(function(o){var l=[].slice.call(C.querySelectorAll("."+o[0]));'
  'var x=function(){return l.reduce(function(e,t){var L=document.createRange();L.selectNodeContents(t);return Math.max(e,L.getBoundingClientRect().width)},0)};'
  'l.forEach(function(t){t.style.fontSize=t.style.letterSpacing=""});if(Q<20||x()<=Q){return}'
  'l.forEach(function(t){t.style.letterSpacing="0"});var w=x();if(w>Q){var z=Math.max(o[1],Math.floor(parseFloat(getComputedStyle(l[0]).fontSize)*Q/w*2)/2);l.forEach(function(t){t.style.fontSize=z+"px"})}});')
r('window.addEventListener("resize",B);if(document.fonts&&', 'window.addEventListener("resize",B);if(window.ResizeObserver){new ResizeObserver(function(){if(C.clientWidth!==W){B()}}).observe(C)}new MutationObserver(B).observe(C,{attributes:true,attributeFilter:["class"]});if(document.fonts&&')
r('.isg-stat__v{display:block;font-family:Manrope', '.isg-stats .isg-stat__v{white-space:nowrap;}.isg-stat__v{display:block;font-family:Manrope')
r('k.textContent=' + note + ';', 'k.textContent=F;')
r('if(document.fonts&&document.fonts.ready){document.fonts.ready.then(B)}f()})},500)}function N()',
  'if(document.fonts&&document.fonts.ready){document.fonts.ready.then(B)}f()};'
  'var V=((window.ISG&&ISG.PLACES)||{})[location.pathname],O=0;'
  'if(c.length>2||s||!V||!V.outline){J();return}'
  'var U=function(t){if(window.isgPlaceNumbers!==undefined||++O>10){t(window.isgPlaceNumbers)}else{setTimeout(function(){U(t)},300)}};'
  'Promise.race([new Promise(U),new Promise(function(t){setTimeout(t,6000)})]).then(function(t){if(t&&t.boxes.length>1){d=(i.length?[["For sale now",String(i.length)]]:[]).concat(t.boxes).slice(0,6);F=t.note}J()},J)'
  '})},500)}function N()')
h = hashlib.sha256(s.encode()).hexdigest()[:8]
f = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../js/isg-site-%s.min.js' % h)
open(f, 'w').write(s); print(os.path.normpath(f), len(s)); subprocess.run(['node', '--check', f], check=True)
