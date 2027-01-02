#!/usr/bin/env python3
"""isg-homesec-js: a layout pass runs only when something it measures has moved.
   python3 edits.py LIVE_BLOCK OUT   (the whole <script> element, line feeds only). Prints length and djb2-xor."""
import sys
t=open(sys.argv[1],encoding='utf-8',newline='').read().replace('\r\n','\n')
def sub(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:70]); t=t.replace(a,b)
# one shared reader, at the top of the first part
sub("  function sharpen(){\n","""  /* At rest (2026-01-02): the passes below write and measure in turn, up to a hundred layouts each, and ran 45 times whether or not
     anything had moved. seen() reads, in one go, everything they depend on; rest(f) runs f only when that differs from what it was
     after f's last pass, once two passes in a row have ended the same. Anything that moves the page later starts them again. */
  var SEE=['.isg-wi.is-home','.isg-wi.is-home > svg','.isg-wi.is-home .isg-hp','#isg-hsb','.pv4tw','.pv4c','.pv4c svg.isg-om','.isg-hsb__lm','.pv4lm .pvc__ad','.isg-hsb__tx',
    '.isg-wi.is-home .isg-hx__row','.isg-wi.is-home .isg-hx__row form','.isg-wi.is-home .isg-hx__i','.isg-wi.is-home .pv4tg','.isg-wi.is-home .isg-hx__map','#isg-homesec-pin circle','.bigger-hero-text','.isg-hp .isg-hx__g','.row_2c9qocdx2la5','.block_1nmuti8w9wj7'];
  function seen(){
    var sy=window.scrollY,f=document.fonts,o=[window.innerWidth,window.innerHeight,document.documentElement.clientWidth,f?f.status:'',document.body.className.indexOf('isgpv4'),!!(window.ISG&&ISG.WI&&ISG.WI.pj)],w=document.querySelector('.isg-wi.is-home'),sv=w&&w.querySelector(':scope > svg'),bl=w&&w.closest('.afe-block'),nx=bl&&bl.nextElementSibling;
    if(sv)o.push(sv.getAttribute('viewBox'),!!sv.querySelector(':scope > path.isg-wi__sup2'),!!sv.getScreenCTM(),!!w.querySelector('.isg-hp__co p'));
    SEE.map(function(s){return document.querySelector(s);}).concat(bl,nx).forEach(function(e){
      if(!e){o.push('-');return;}var r=e.getBoundingClientRect();o.push(r.left.toFixed(1),(r.top+sy).toFixed(1),r.width.toFixed(1),r.height.toFixed(1));});
    ['.bigger-hero-text','.isg-hsb__lm','.pv4lm .pvc__ad','.isg-hsb__tx','.isg-wi.is-home .isg-hx__i'].forEach(function(s){var e=document.querySelector(s);if(!e)return;var c=getComputedStyle(e);o.push(c.fontFamily,c.fontSize,c.letterSpacing,c.marginBottom);});
    return o.join('|');
  }
  window.ISG_REST=function(f){var end=null,done=null;return function(){
    if(done!==null&&seen()===done)return;
    f();var e=seen();done=e===end?e:null;end=e;};};
  function sharpen(){
""")
sub("  var n=0,t=setInterval(function(){sharpen();reword();band();bridge();pull();if(++n>40)clearInterval(t);},250);",
    "  var lay=window.ISG_REST(function(){band();bridge();pull();}),n=0,t=setInterval(function(){sharpen();reword();lay();if(++n>40)clearInterval(t);},250);")
sub("  var n=0,t=setInterval(function(){run();if(++n>44)clearInterval(t);},250);",
    "  var lay=window.ISG_REST?window.ISG_REST(run):run,n=0,t=setInterval(function(){lay();if(++n>44)clearInterval(t);},250);")
t=t.replace('At rest (2026-01-02)','At rest (2027-01-02)')
# the shoreline questions: the layout asks the same 48,000 on each of its 10 or so runs
sub("  (function(){var P=window.SVGGeometryElement&&SVGGeometryElement.prototype;if(!P||P.isPointInFill.__isg)return;var orig=P.isPointInFill;",
"""  (function(){var P=window.SVGGeometryElement&&SVGGeometryElement.prototype;if(!P||P.isPointInFill.__isg)return;var native=P.isPointInFill;
    /* is this point of the map in the lake: the answer hangs on the shape and the point alone (both in the map's own units), so it is kept (2027-01-02). The shape is read again once in every task */
    var kept=window.WeakMap&&window.Map&&window.Promise?new WeakMap():null,fresh=[],total=0;
    function orig(p){
      if(!kept||!p||!this.getAttribute)return native.call(this,p);
      var k=kept.get(this);if(!k){k={d:null,x:null,at:NaN,col:null};kept.set(this,k);}
      if(fresh.indexOf(this)<0){if(!fresh.length)Promise.resolve().then(function(){fresh=[];});fresh.push(this);
        var d=this.getAttribute('d')+'|'+getComputedStyle(this).fillRule;if(d!==k.d||total>400000){k.d=d;k.x=new Map();k.at=NaN;if(total>400000)total=0;}}
      if(k.at!==p.x){k.at=p.x;k.col=k.x.get(p.x);if(!k.col){k.col=new Map();k.x.set(p.x,k.col);}}
      var a=k.col.get(p.y);if(a===undefined){a=native.call(this,p);k.col.set(p.y,a);total++;}
      return a;
    }""")
assert '\\' not in t[t.index('At rest'):t.index('function sharpen')]
open(sys.argv[2],'w',encoding='utf-8',newline='').write(t)
h=5381;b=t.encode('utf-16-le')
for i in range(0,len(b),2):h=((h*33)^(b[i]|b[i+1]<<8))&0xffffffff
print(len(b)//2,'%08x'%h)
