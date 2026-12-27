(function(){
  /* ISG home, phones (Alex 2026-11-27). Below 768px the resting screen is laid out to fit the viewport:
     eXp square top left, the Lake Superior shoreline under it, the brand NORTHERNWI.REALESTATE wordmark (the header's
     own SVG, never typed text) across the content width with the hero text in navy on the white land, then the
     search bar, then the ISG grid logo with the office address beside it. The gaps above and below the search bar
     are equal; spare height is shared between the gaps so the first screen ends on a clean break, and nothing below
     the break peeks in. No fade-in, no scroll cue, no floating search bar on phones. Runs after the bundle's own
     layout (wraps ISG.homePanelLay). Backslash-free. */
  if(location.pathname!=='/')return;
  var MQ=767;
  function ph(){return document.documentElement.clientWidth<=MQ;}
  var P='html.isg-ph ',H=P+'.isg-wi.is-home ';
  var css=document.createElement('style');css.id='isg-homephone-css';
  css.textContent='.isg-ph-wm,.isg-ph-logo,svg.isg-ph-ar{display:none}'+
    '@media (max-width:767px){'+
    /* paragraphs justify without breaking words (Alex 12/13 2:30 PM) */
    'html.isg-ph body.home .cbl__widget.widget_2b1ea7a2fk1o p,html.isg-ph body.home .cbl__widget.widget_2sa7s6rze1f2 p,html.isg-ph body.home .cbl__widget.widget_5fpkg58ybhh p{text-align:justify!important;hyphens:none!important;-webkit-hyphens:none!important;overflow-wrap:normal!important;word-break:normal!important}'+
    /* both address lines run the full width beside the logo (Alex 12/13 4:38 PM) */
    'html.isg-ph body.home .pv4lm .pvc__ad{text-align:justify!important;text-align-last:justify!important}'+
    H+'.isg-wi-home,'+H+'.isg-wi-home p{color:#0c0f24!important}'+
    H+'.isg-wi-home .bigger-hero-text{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important;margin:0!important}'+
    H+'.isg-ph-wm{display:block;width:100%;line-height:0;margin:0 0 16px}'+
    H+'.isg-ph-wm svg{display:block;width:100%;height:auto}'+
    /* Explore Wisconsin on phones: a full-width white button with a black outline, set like the search row's Map button:
       14px Roboto Medium, 0.12em tracking, the same stroked arrow 8px after the text */
    P+'body .isg-wi.is-home .isg-wi-home a.btn.btn-spark:not(.isg-hx-m){border:1px solid #000000!important;background:#ffffff!important;box-shadow:none!important;color:#0c0f24!important;padding:0 16px!important;min-height:0!important;height:44px!important;width:100%!important;box-sizing:border-box!important;line-height:16px!important;font-size:14px!important;font-weight:500!important;letter-spacing:0.12em!important;display:flex!important;align-items:center!important;justify-content:center!important}'+
    P+'body .isg-wi.is-home .isg-wi-home .cbl__widget--button{display:block!important;width:100%!important}'+
    P+'body .isg-wi.is-home .isg-wi-home a.btn.btn-spark:not(.isg-hx-m) i.fa-arrow-right{display:none!important}'+
    P+'body .isg-wi.is-home .isg-wi-home a.btn.btn-spark::after{display:none!important}'+
    P+'body .isg-wi.is-home .isg-wi-home a.btn.btn-spark:not(.isg-hx-m):hover{background:#f4f4f4!important;color:#283362!important}'+
    P+'body .isg-wi.is-home .isg-wi-home a.btn.btn-spark:not(.isg-hx-m) svg.isg-ph-ar{display:block;width:16px;height:16px;margin-left:8px;fill:none;stroke:currentColor;stroke-width:2.2px;stroke-linecap:square;stroke-linejoin:miter;flex:none}'+
    P+'.isg-wi.is-home{display:flow-root}'+
    'html.isg-ph.isg-ph-short body .isg-wi.is-home .isg-wi-home .cbl__widget--button{display:none!important}'+
    'html.isg-ph.isg-ph-short body .isg-wi.is-home .isg-wi-home .cbl__widget--text{margin-bottom:0!important}'+
    H+'.isg-hx__row{transform:none!important}'+
    'html.isg-ph.pv4-fold body.isgpv4 .isg-wi .pv4tw,html.isg-ph.pv4-fold body.isgpv4 .isg-wi .pv4c,html.isg-ph.pv4-fold body #isgpv-svg{opacity:1!important}'+
    P+'.pv4cue{display:none!important}'+
    /* office block: grid logo with the address beside it, the paragraph below both */
    P+'body.isgpv4 .isg-wi.is-home .pv4tw{display:grid!important;grid-template-columns:auto 1fr;column-gap:20px;row-gap:20px;align-items:center}'+
    P+'body.isgpv4 .isg-wi.is-home .pv4tw>.isg-hsb__lm{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;margin:0!important}'+
    H+'.isg-ph-logo{display:block;grid-column:1;line-height:0}'+
    H+'.isg-ph-logo table{margin:0!important}'+
    H+'.isg-ph-logo td{border-top:0!important;border-left:0!important;background:none!important}'+
    P+'body.isgpv4 .isg-wi.is-home .pv4tw>.pv4lm{grid-column:2;float:none!important;text-align:left!important;margin:0!important}'+
    P+'body.isgpv4 .isg-wi.is-home .pv4tw>.isg-hsb__tx{grid-column:1 / -1;margin-top:0!important}'+
    '}';
  document.head.appendChild(css);
  function sqPatch(){
    var u=window.ISG&&ISG.homeSq;if(!u||u.__ph)return;
    var r=u.R;u.__ph=1;
    Object.defineProperty(u,'R',{configurable:true,get:function(){return ph()?this.L:this._R;},set:function(v){this._R=v;}});
    u._R=r;
  }
  /* the brand wordmark and the grid logo are copied from the header's own SVGs, once */
  function marks(hero,tw){
    var wm=hero.querySelector('.bigger-hero-text'),src=document.querySelector('.isg-home-wm svg');
    if(wm&&src&&!hero.querySelector('.isg-ph-wm')){var a=document.createElement('span');a.className='isg-ph-wm';a.setAttribute('aria-hidden','true');a.appendChild(src.cloneNode(true));a.firstChild.removeAttribute('style');a.firstChild.removeAttribute('role');wm.parentNode.insertBefore(a,wm);}
    [].forEach.call(hero.querySelectorAll('a.btn.btn-spark:not(.isg-hx-m)'),function(l){if(l.querySelector('svg.isg-ph-ar'))return;var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','isg-ph-ar');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');var p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d','M4 12h15M13 6l6 6-6 6');s.appendChild(p);l.appendChild(s);});
    if(tw&&!tw.querySelector('.isg-ph-logo')){var b=document.createElement('span');b.className='isg-ph-logo';b.setAttribute('role','img');b.setAttribute('aria-label','Inter-State Group');tw.insertBefore(b,tw.firstChild);}
  }
  /* 2027v1 ISG grid logo, ExtraBold, from the brand master "2027v1 ISG Logos HTML.html" (gridTable, black):
     3000 x 1952 units, 24-unit interior lines, cap height 287, no outer border. Never redrawn any other way. */
  function grid(el,h){
    var width=h*3000/1952,H2=h,b=width*24/3000,cw=width/5,rh=H2/3,fs=width*287/0.72/3000,nudge=0.04*fs,c='#000000',rows=['INTER','STATE','GROUP'];
    function f(n){return n.toFixed(2);}
    var out='<table cellpadding="0" cellspacing="0" border="0" style="width:'+f(width)+'px;min-width:'+f(width)+'px;table-layout:fixed;border-collapse:collapse;border-spacing:0;">';
    rows.forEach(function(word,r){
      var rhh=r<2?rh:rh-b/2;out+='<tr>';
      word.split('').forEach(function(letter,ci){
        var w=cw-(ci===0||ci===4?b/2:b),br=ci<4?'border-right:'+f(b)+'px solid '+c+';':'',bb=r<2?'border-bottom:'+f(b)+'px solid '+c+';':'';
        out+='<td style="'+br+bb+'width:'+f(w)+'px;height:'+f(rhh)+'px;padding:'+f(nudge)+'px 0 0 0;text-align:center;vertical-align:middle;font-family:Manrope,Calibri,Arial,sans-serif;font-weight:800;font-size:'+f(fs)+'px;line-height:1;letter-spacing:0;color:'+c+';">'+letter+'</td>';
      });
      out+='</tr>';
    });
    el.innerHTML=out+'</table>';el.dataset.h=String(Math.round(h));
  }
  function heroText(hero,tx){
    /* hero text set like the office paragraph so the two read as one voice */
    var p=hero.querySelector('.bigger-hero-text');p=p&&p.parentNode;if(!p||!tx)return;
    var s=getComputedStyle(tx);
    ['font-family','font-size','font-weight','line-height'].forEach(function(k){p.style.setProperty(k,s.getPropertyValue(k),'important');});
    /* 2026-12-26: the letter spacing is no longer set over a paragraph the text gap block (isg-justify-cap) has tightened.
       That block draws the top text a little tighter where its word gaps would open wide, and marks it: data-isg-jl holds the
       spacing it goes back to. This layout set the office paragraph's spacing over it on every run, so the wide gaps came
       back until that block's next pass, and stayed whenever this layout ran last. A marked paragraph keeps its spacing
       here; only the spacing it goes back to follows the office paragraph. */
    var lsp=s.getPropertyValue('letter-spacing');
    if(p.hasAttribute('data-isg-jl'))p.setAttribute('data-isg-jl',lsp);else p.style.setProperty('letter-spacing',lsp,'important');
  }
  function clear(){
    var d=document.documentElement;if(!d.classList.contains('isg-ph'))return;
    d.classList.remove('isg-ph','isg-ph-short');
    var q=function(s){return document.querySelector('.isg-wi.is-home '+s);},hsb=q('.isg-hsb'),c=q('.pv4c'),tx=q('.isg-hsb__tx'),wm=q('.bigger-hero-text');
    if(hsb)hsb.style.removeProperty('margin-top');if(c)c.style.removeProperty('margin-top');if(tx)tx.style.removeProperty('margin-top');
    if(wm&&wm.parentNode)['font-family','font-size','font-weight','line-height','letter-spacing'].forEach(function(k){wm.parentNode.style.removeProperty(k);});
  }
  function lay(){
    if(!ph()){clear();return;}
    var d=document.documentElement,e=document.querySelector('.isg-wi.is-home'),svg=e&&e.querySelector('.isg-wi__svg'),sup=svg&&svg.querySelector('path.isg-wi__sup2'),
      hero=e&&e.querySelector('.isg-wi-home'),hp=e&&e.querySelector('.isg-hp'),row=hp&&hp.querySelector('.isg-hx__row'),u=window.ISG&&ISG.homeSq;
    if(!e||!svg||!sup||!hero||!hp||!row||!u||!u.S)return;
    if(window.scrollY>2&&d.classList.contains('isg-ph')&&lay.vw===d.clientWidth&&e.style.paddingTop==='0px')return;
    if(lay.vw!==d.clientWidth)d.classList.remove('isg-ph-short');
    d.classList.add('isg-ph');lay.vw=d.clientWidth;
    if(!lay.vh){var vv=window.visualViewport;lay.vh=Math.min(window.innerHeight,d.clientHeight||1e9,vv&&vv.height?vv.height:1e9);}
    var vw=d.clientWidth,vh=lay.vh,pad=16,W=vw-2*pad;
    var tw=hp.querySelector('.pv4tw'),ad=hp.querySelector('.pv4lm'),tx=hp.querySelector('.isg-hsb__tx'),col=hp.querySelector('.pv4c');
    var hsb=hp.querySelector('.isg-hsb');
    marks(hero,tw);heroText(hero,tx);
    /* grid logo as large as the row allows beside the address (58 to 96px tall) */
    var lg=tw&&tw.querySelector('.isg-ph-logo'),adt=ad&&(ad.querySelector('.pvc__ad')||ad),Lw=58;
    if(lg&&adt){/* phones abbreviate West, so the address runs bigger (Alex 12/13 4:53 PM) */adt.innerHTML='715 Main Street W<br>Ashland, WI 54806';adt.style.setProperty('text-align','left','important');adt.style.setProperty('text-align-last','auto','important');adt.style.fontSize='15px';grid(lg,40);var rg=document.createRange();rg.selectNodeContents(adt);var aw=rg.getBoundingClientRect().width;Lw=Math.max(58,Math.min(96,Math.floor((W-20-aw)*1952/3000)));grid(lg,Lw);
      /* the address grows until its widest line reaches the right margin (Alex 12/13 2:29 PM) */
      var aw2=adt.getBoundingClientRect().width;adt.style.whiteSpace='nowrap';adt.style.fontSize=(Math.floor(Math.max(15,Math.min(26,15*aw2/aw))*100)/100)+'px';adt.style.removeProperty('text-align');adt.style.removeProperty('text-align-last');if(window.ISG_FITADDR)ISG_FITADDR(adt);}
    hero.style.width=W+'px';hero.style.maxWidth=W+'px';hero.style.left=Math.round(pad-e.getBoundingClientRect().left)+'px';
    /* shoreline geometry, with the svg at the top of the section */
    e.style.paddingTop='0px';svg.style.marginTop='0px';
    var sr=svg.getBoundingClientRect(),ctm=svg.getScreenCTM();if(!ctm)return;
    var inv=ctm.inverse(),pt=svg.createSVGPoint(),wib=svg.querySelector('clipPath#isgwi-wib path');
    function water(x,y){var p=new DOMPoint(x,y).matrixTransform(inv);pt.x=p.x;pt.y=p.y;return p.y<=2||sup.isPointInFill(pt)||(wib&&p.x<600&&!wib.isPointInFill(pt));}
    var x,y,i,firstLand=sr.height,deep=0;
    /* 2026-12-26, speed pass: the two traces below ask the map about a few thousand points, each a full check of the lake's
       outline, and this layout runs many times while the page loads. The answer only depends on the map's size and place on
       the screen, so it is kept and used again until one of those changes. */
    function r2(v){return Math.round(v*100)/100;}
    var gk=[vw,pad,W,r2(sr.width),r2(sr.height),r2(sr.left),r2(u.L),r2(u.S),Math.round(ctm.a*1e5),Math.round(ctm.d*1e5),r2(ctm.e-sr.left),r2(ctm.f-sr.top),(sup.getAttribute('d')||'').length,wib?(wib.getAttribute('d')||'').length:0].join('|');
    if(lay.geo&&lay.geo.k===gk){firstLand=lay.geo.f;deep=lay.geo.d;}
    else{
    for(i=0;i<=12;i++){x=u.L+u.S*i/12;for(y=sr.top+2;y<sr.bottom;y+=3){if(!water(x,y))break;}firstLand=Math.min(firstLand,y-sr.top);}
    for(i=0;i<=40;i++){x=pad+W*i/40;y=sr.bottom-2;while(y>sr.top&&!water(x,y))y-=4;deep=Math.max(deep,y+4-sr.top);}
    lay.geo={k:gk,f:firstLand,d:deep};lay.traces=(lay.traces||0)+1;
    }
    /* where the first screen may end: after the search bar, after the logo and address, or after the paragraph.
       The longest that fits wins. The gap under the search bar always equals the gap above it. */
    if(hsb)hsb.style.removeProperty('margin-top');if(tx)tx.style.removeProperty('margin-top');if(col)col.style.removeProperty('margin-top');
    var Hh=hero.offsetHeight,rr=row.getBoundingClientRect(),rowH=rr.height,natRow=tw?tw.getBoundingClientRect().top-rr.bottom:0;
    function below(el){return el?el.getBoundingClientRect().bottom-rr.bottom-natRow:0;}
    var head=ad||tw;
    /* G1 is the navy under the eXp square before the first land; it is never squeezed */
    var G1=24,G2=24,G3=24,GE=24,S=u.S,eTop=e.getBoundingClientRect().top+window.scrollY;
    var base=eTop+(S+G1-firstLand)+deep+G2+Hh+G3+rowH+GE;
    var st={rest:0,n:4,next:null},stops=[0];
    if(lg&&head&&tx){
      var adH=below(head),full=Math.max(adH,below(lg));stops=[0,Math.round(full),Math.round(below(tw))];
      if(col&&base+G3+below(tw)<=vh)st={rest:below(tw),n:5,next:'col'};
      else if(base+G3+full<=vh)st={rest:full,n:5,next:'tx'};
      else{
        /* the logo shrinks (never under 56px) and the gaps tighten to their floors so the logo and address
           still make the first screen on every flagship phone */
        var room=Math.floor(vh-(base-(G3-14)-(GE-14)-4)-14);
        if(room>=Math.max(56,adH)){grid(lg,Math.min(Lw,Math.max(56,room)));st={rest:Math.max(below(head),below(lg)),n:5,next:'tx'};}
      }
    }
    function total(s){return base+(s.n===5?G3:0)+s.rest;}
    /* a short screen takes space from the gaps around the search bar first (never under 14px), then at most 4px
       from the gap above the wordmark; the navy under the eXp square is never squeezed */
    var spare=vh-total(st),add=spare>=0?spare/st.n:0,cut=spare<0?-spare:0;
    var g1=G1+add,g2=G2+add,g3=G3+add,ge=GE+add,SAFE=16;
    if(cut){var k3=st.n===5?2:1,c3=Math.min(G3-14,cut/(k3+1));g3-=c3;cut-=c3*k3;var ce=Math.min(GE-14,cut);ge-=ce;cut-=ce;var c2=Math.min(4,cut);g2-=c2;cut-=c2;}
    /* still too tall (iPhone SE class): the Explore Wisconsin link goes; the search bar's Map button covers it */
    if(cut>0&&!d.classList.contains('isg-ph-short')){d.classList.add('isg-ph-short');return lay();}
    var k=Math.round(S+g1-firstLand);
    svg.style.marginTop=k+'px';
    e.style.background=k>0?'linear-gradient(#0C0F24 0, #0C0F24 '+(k+2)+'px, transparent '+(k+2)+'px)':'';
    var heroTop=Math.round(deep+k+g2);hero.style.top=heroTop+'px';
    var rowTop=Math.round(heroTop+Hh+g3);hp.style.top=rowTop+'px';
    /* the item after the break starts a little below the fold, so nothing peeks in on browsers whose toolbars cover the page */
    /* set on the block under the search bar, not the bar itself: the search script clears the bar's margins */
    function gapTo(el,after,g){var m=parseFloat(getComputedStyle(el).marginTop)||0,nat=el.getBoundingClientRect().top-after.getBoundingClientRect().bottom;el.style.setProperty('margin-top',Math.round(m+g-nat)+'px','important');}
    if(hsb)gapTo(hsb,row,st.n===5?g3:ge+SAFE);
    if(st.next==='tx')gapTo(tx,tw.querySelector('.isg-ph-logo')&&tw.querySelector('.isg-ph-logo').getBoundingClientRect().bottom>head.getBoundingClientRect().bottom?tw.querySelector('.isg-ph-logo'):head,ge+SAFE);
    /* 2026-12-26: the gap above the office map is no longer set here. The home section's own pass (isg-homesec-js, four times a
       second while the page loads, and after a scroll) clears it again every time, so the map and everything under it dropped
       21px after each run of this layout and came back a moment later. The page always settled on the home section's gap,
       and it keeps that one. */
    /* section height follows the panel; the next block meets it */
    e.style.paddingBottom='0px';
    var need=rowTop+hp.offsetHeight+48,have=e.offsetHeight;
    if(need>have)e.style.paddingBottom=Math.ceil(need-have)+'px';
    var blk=e.closest('.afe-block'),nx=blk&&blk.nextElementSibling;
    if(nx){nx.style.marginTop='0px';var gap=Math.floor(blk.getBoundingClientRect().bottom-hp.getBoundingClientRect().bottom);nx.style.position='relative';nx.style.zIndex='1';nx.style.marginTop=(-gap)+'px';}
    /* 2026-12-26: the home section's own pass sizes the address again a moment after this layout: from 15px, beside the logo
       at the size it ends at here. The two answers differed (by a hair everywhere, and by 10px of height on iPhones, where the
       logo is shrunk after the address was sized), so the address grew and shrank after every run of this layout. The same
       sizing is done here, last, and that pass finds nothing to change. */
    if(lg&&adt)addrFit(adt);
    window.dispatchEvent(new Event('scroll'));
    lay.last={vw:vw,vh:vh,stop:st.next||'search',logo:lg&&lg.dataset.h,k:k,firstLand:Math.round(firstLand),deep:Math.round(deep),heroTop:heroTop,Hh:Hh,rowTop:rowTop,rowH:Math.round(rowH),rests:stops,g3:Math.round(g3),spare:Math.round(spare)};
  }
  /* 2026-12-26: the office address on phones, sized step for step as the home section's pass sizes it (isg-homesec-js, second
     bridge(), phone branch), so every script that sizes it lands on the same answer. Used at the end of lay() and by
     isg-justify-cap. */
  function addrFit(adt){if(!adt||!adt.isConnected)return;adt.style.fontSize='15px';adt.style.lineHeight='1.45';adt.style.marginTop='0px';adt.style.setProperty('text-align','left','important');adt.style.setProperty('text-align-last','auto','important');var rgB=document.createRange();rgB.selectNodeContents(adt);var awB=rgB.getBoundingClientRect().width,lwB=adt.getBoundingClientRect().width;adt.style.whiteSpace='nowrap';if(awB>20&&lwB>awB){adt.style.fontSize=(Math.floor(Math.min(26,15*lwB/awB)*100)/100)+'px';}adt.style.removeProperty('text-align');adt.style.removeProperty('text-align-last');if(window.ISG_FITADDR)ISG_FITADDR(adt);}
  function hook(){
    var t=window.ISG;if(!t||!t.homePanelLay||!t.homeSq||!t.homeSq.S)return false;
    sqPatch();
    var c=t.homePanelLay;
    if(!c.ph){var f=function(){c.apply(this,arguments);try{lay();}catch(err){}};f.ph=1;if(c.hx)f.hx=c.hx;t.homePanelLay=f;}
    if(t.homeRefit)t.homeRefit();else lay();
    return true;
  }
  var n=0;(function go(){if(hook())return;if(++n<80)setTimeout(go,150);})();
  window.addEventListener('load',function(){setTimeout(function(){if(window.ISG&&ISG.homeRefit)ISG.homeRefit();},60);});
  [600,1500,3000,5000].forEach(function(ms){setTimeout(function(){try{lay();}catch(err){}},ms);});
  window.ISG_HOMEPHONE={lay:lay,addr:addrFit};
})();
