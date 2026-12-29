# "Not a survey" on the subdivision lot maps (Alex 2026-12-29: "we need a not a survey disclaimer on anything showing lot lines").
# The live file was built from sources that are on no branch, so it is patched as built: python3 src/community/patch-survey.py LIVE_FILE. The same edits are made to the sources here.
import sys,hashlib,json
SAY='Not a survey. Lot lines are approximate.'
CSS0='.isg-cm__osm{position:absolute;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 2px #fff;left:8px;bottom:5px;font:400 10px/1.2 Roboto,Arial,sans-serif;color:#686672;pointer-events:none}'
CSS1='.isg-cm__osm{position:absolute;background:#fff;padding:3px 7px;left:0;bottom:0;z-index:1;font:400 11px/1.35 Roboto,Arial,sans-serif;color:#55545f;pointer-events:none}.isg-cm__svy{padding:7px 12px 9px;font:400 11px/1.35 Roboto,Arial,sans-serif;color:#55545f}.cmf .isg-cm__svy{padding-left:16px}'
OSM0="div('isg-cm__osm', host).innerHTML = 'Golf course "
OSM1="note.innerHTML += '<br>Golf course "
SVG0="  if (matchMedia('(pointer: coarse)').matches) svg.style.touchAction = 'pan-x pan-y';\n"
NOTE="  var note = div('isg-cm__osm', host); note.textContent = '"+SAY+"';\n"
LIST0="    if (!s.length) return; var list = div('isg-cm__past', card);"
LIST1="    if (s.length) past(s);\n    div('isg-cm__svy', card, '"+SAY+"');\n  }\n  function past(s) { var list = div('isg-cm__past', card);"
# names on the map keep clear of the line
USED0='var used = sw && !open ? [[W - sw.offsetWidth - 8, H - sw.offsetHeight - 8, W, H]] : large && large.corner ? [[0, H - large.corner[1], large.corner[0], H]] : [], built'
USED1='var used = (sw && !open ? [[W - sw.offsetWidth - 8, H - sw.offsetHeight - 8, W, H]] : large && large.corner ? [[0, H - large.corner[1], large.corner[0], H]] : []).concat(!open && note.offsetWidth ? [[0, H - note.offsetHeight - 2, note.offsetWidth + 3, H]] : []), built'
def patch(t,pairs):
    for a,b in pairs:
        assert t.count(a)==1,(t.count(a),a[:70]); t=t.replace(a,b)
    return t
if __name__=='__main__':
    t=patch(open(sys.argv[1]).read(),[(CSS0,CSS1),(OSM0,OSM1),(SVG0,SVG0+NOTE),(USED0,USED1),(LIST0,LIST1)])
    f='js/isg-community-'+hashlib.sha256(t.encode()).hexdigest()[:8]+'.js'; open(f,'w').write(t); print(f,len(t))
    c='src/community/community-map.css'; j='src/community/community-map.js'
    if SAY not in open(j).read():
        J=patch(open(j).read(),[(OSM0,OSM1),(SVG0,SVG0+NOTE),(USED0,USED1),(LIST0,LIST1)]); C=patch(open(c).read(),[(CSS0,CSS1)])
        open(j,'w').write(J); open(c,'w').write(C)
