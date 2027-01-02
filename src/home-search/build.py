#!/usr/bin/env python3
"""isg-hsearch.html = live-before.html (the block live until 2027-01-01) + listings.js + the edits below. Prints the djb2."""
import os,re
D=os.path.dirname(os.path.abspath(__file__));r=lambda n:open(os.path.join(D,n),encoding='utf-8').read()
t=r('live-before.html')
def sub(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:70]); t=t.replace(a,b)
sub("  /* ---- area guides ---- */",r('listings.js')+"  /* ---- area guides ---- */")
# the observer: guides first, then the homes
sub("    var l=document.querySelector('.isg-hx__s .isg-hx__l');if(!l)return;\n    var kw=l.querySelector('a.isg-hx__kw:not(.isg-hx__gd)')",
    "    var l=document.querySelector('.isg-hx__s .isg-hx__l');if(!l)return;\n    var kw=l.querySelector('a.isg-hx__kw:not(.isg-hx__gd):not(.isg-hx__ls)')")
sub("    if(!kw||!G)return;\n","    if(kw)homes(l,textOf(kw));\n    if(!kw||!G)return;\n")
# enter on a row picked with the arrow keys
sub("    if(on&&on.classList.contains('isg-hx__gd')){","    if(on&&on.classList.contains('isg-hx__ls')&&early(on)){e.preventDefault();e.stopImmediatePropagation();return;}\n    if(on&&(on.classList.contains('isg-hx__gd')||on.classList.contains('isg-hx__ls'))){")
sub("e.target.closest('.isg-hx__gd')){e.preventDefault()","e.target.closest('.isg-hx__gd,.isg-hx__ls')){e.preventDefault()")
sub("the link itself opens the guide","the link itself opens the guide or the home")
# Search button and Enter: an MLS number opens its listing; an address with sales only opens those
sub("    var v=typed(form),k=kind(v);\n","""    var v=typed(form),k=kind(v),no=HOMES.mlsNo(v);
    if(no){
      e.preventDefault();e.stopImmediatePropagation();if(busy)return;busy=true;
      HOMES.find(v,[]).then(function(h){var g=h.filter(function(x){return x.hit;})[0];if(g)location.href=g.hit.detailUrl;else go('none',[v],v);});
      return;
    }
""")
sub("      if(!a.length){plain();return;}\n","""      if(!a.length){
        HOMES.find(v,[]).then(function(h){h=h.filter(function(x){return x.old.length;});
          if(h.length===1)location.href=HOMES.soldUrl(h[0]);
          else if(h.length)location.href=HOMES.search(h.reduce(function(o,x){return o.concat(x.label);},[]),true,v);
          else plain();});
        return;
      }
""")
# one address spelled two ways (Rd, RD) is one search, named by its address
sub("      go('streetAddress',a.map(","      a=a.filter(function(e,i){return a.findIndex(function(x){return HOMES.same(x.label)===HOMES.same(e.label);})===i;});\n      go('streetAddress',a.map(")
# looks
sub("P+'a:not(.isg-hx__gd)::before{","P+'a:not(.isg-hx__gd):not(.isg-hx__ls)::before{")
sub("      P+'.isg-hx__gt{flex:1 1 auto;min-width:0}'+\n","""      P+'.isg-hx__gt{flex:1 1 auto;min-width:0}'+
      P+'h6:not(.isg-hx__gh):not(.isg-hx__lh)::before{content:"Search by "}'+
      P+'a.isg-hx__ls.isg-hx__ls.isg-hx__ls{display:flex!important;align-items:center;gap:16px;padding-top:8px!important;padding-bottom:8px!important}'+
      P+'a.isg-hx__ls.isg-hx__ls.isg-hx__ls.on{background:#eeeeee!important}'+
      P+'a.isg-hx__ls>svg{position:absolute;left:var(--isg-hx-ic,18px);top:50%;width:20px;height:20px;margin-top:-10px;color:#283362}'+
      P+'a.isg-hx__ls.is-sold>svg{color:#686672}'+
      P+'a.isg-hx__ls small span{display:inline-block;margin-right:14px}'+
      P+'em.isg-hx__st{flex:none;padding:4px 10px;font:500 11px/19.8px Roboto,Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;background:var(--isg-bub,#EF9F27);color:var(--isg-bub-ink,#0c0f24)}'+
      P+'em.isg-hx__st[data-k="held"]{background:var(--isg-bub-held,#283362);color:var(--isg-bub-held-ink,#fff)}'+
      P+'em.isg-hx__st[data-k="sold"]{background:var(--isg-bub-sold,#686672);color:var(--isg-bub-sold-ink,#fff)}'+
""")
sub("'@media (max-width:767px){'+","'@media (max-width:767px){'+P+'a.isg-hx__ls.isg-hx__ls.isg-hx__ls{gap:10px;padding-right:12px!important}'+P+'a.isg-hx__ls small span:first-child{display:block;margin-right:0}'+P+'em.isg-hx__st{padding:3px 7px;font-size:10px;letter-spacing:.04em}'+")
assert '\\' not in t and not re.search(r'\{#|\{\{|\{%',t)
open(os.path.join(D,'isg-hsearch.html'),'w',encoding='utf-8').write(t)
h=5381
b=t.encode('utf-16-le')
for i in range(0,len(b),2): h=((h*33)^(b[i]|b[i+1]<<8))&0xffffffff
print(len(t),'%08x'%h)
