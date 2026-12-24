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
  'var Y=[["Acres",q(/([0-9.]+) acres/)],["Deepest point",q(/([0-9.]+) feet at (?:the|its) deepest/)||q(/deepest water is ([0-9.]+) feet/)],["Average depth",q(/averages ([0-9.]+) feet/)],["Miles of shoreline",q(/([0-9.]+) miles? of shoreline/)]].filter(function(t){return t[1]}).map(function(t){return/epth|eepest/.test(t[0])?[t[0],t[1]+" ft"]:t});'
  'if(d.length+Y.length>1){d=d.concat(Y);F="Lake facts from the Wisconsin DNR."}}'
  'if(d.length<2){return}var C=document.createElement("div");C.className="isg-stats";')
# a month and year stays on one line on a phone
r('n.className="isg-stat__v";n.textContent=t[1];L.appendChild(i);', 'n.className="isg-stat__v"+(t[1].length>7?" isg-stat__v--long":"");n.textContent=t[1];L.appendChild(i);')
r('.isg-stats .isg-stat__v{font-size:28px;letter-spacing:1px;}', '.isg-stats .isg-stat__v{font-size:28px;letter-spacing:1px;}.isg-stats .isg-stat__v--long{font-size:20px;letter-spacing:0;line-height:28px;white-space:nowrap;}')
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
