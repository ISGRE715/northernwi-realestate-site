(function(){
  /* ISG area guides, phone header (Alex 2026-12-13). Below 768px, at rest: a larger eXp square where the header's
     square sits, no wordmark or grey bar, and the page's two-line title (kicker and name) beside the square, centered
     on it; the page text starts under the square. Once the title scrolls under the bar, the square shrinks to the
     header's own square and the full header (wordmark, grey bar) fades in, the same motion as the home page.
     Lake pages (Alex 12/13 9:46) get the same header; their map, not the text, starts under the square, and isg-lake-fold
     still sizes the map to the first screen. Backslash-free. Rollback: delete this block. */
  var p=location.pathname;
  if(p.indexOf('/wi/')!==0&&p!=='/wi')return;
  /* the /wi/ state page (Alex 12/13 2:02 PM) gets the same header: its title is the bare h1, its text starts under the square, the map is untouched */
  var WI=p==='/wi/'||p==='/wi';
  var sg=p.replace(/[/]+$/,'').split('/').pop().split('-').pop();
  /* chain pages (/wi/town/name-chain/ or -lakes/) are lake pages too: their map comes first, 12/22 */
  var LAKE=/^[0-9]{5,}$/.test(sg)||/^[/]wi[/][^/]+[/][^/]+-(chain|lakes)[/]*$/.test(p);
  var de=document.documentElement,K=1.45,GAP=14,G=18,RG=14;
  var css=document.createElement('style');css.id='isg-aph-css';
  var A='html.isg-aph ',N='html.isg-aph:not(.isg-aph-on) ',O='html.isg-aph.isg-aph-on ';
  css.textContent='.isg-aph-sq{display:none}@media (max-width:767px){'+
    A+'.isg-aph-sq{display:block;position:absolute;left:0;top:0;overflow:hidden;z-index:6;transform-origin:0 0;transition:transform .55s cubic-bezier(.65,0,.35,1);line-height:0}'+
    A+'.isg-aph-sq img{display:block;height:100%;width:auto;max-width:none;opacity:1 !important}'+
    A+'.sp-header img.cb-image:not(.isg-aph-im){transition:opacity .3s ease}'+
    N+'.sp-header img.cb-image:not(.isg-aph-im){opacity:0 !important}'+
    O+'.sp-header img.cb-image:not(.isg-aph-im){transition-delay:.45s}'+
    /* no white block under the bar: the header is clear, and a white backing runs only down to the grey bar, as on the home page */
    A+'.sp-header,'+A+'.sp-header .cbl__block{background-color:transparent !important;box-shadow:none !important}'+
    A+'.sp-header::before{content:"";position:absolute;left:0;top:0;width:100%;height:var(--isg-aph-wb,0px);background:#fff;opacity:0;transition:none;pointer-events:none}'+
    /* the white above the logo appears at once (Alex 12/13 11:19) without cutting across text: the title fades out as the header comes on
       (it would otherwise show through above the grey bar), and the white snaps in the moment it is gone; it snaps out at once going back */
    O+'.sp-header::before{opacity:1;transition:opacity 0s linear .16s}'+
    A+'.isg-aph-kw,'+A+'.isg-aph-tw{transition:opacity .15s ease}'+
    O+'.isg-aph-kw,'+O+'.isg-aph-tw{opacity:0}'+
    /* at rest the hidden header must not catch taps meant for the title links; only the square is live */
    N+'.sp-header,'+N+'.sp-header *{pointer-events:none !important}'+
    N+'.sp-header .isg-aph-sq{pointer-events:auto !important}'+
    A+'body:not(#isg-x) .isg-afc .isg-afk{padding-top:0 !important}'+
    A+'body:not(#isg-x) .isg-afc .isg-aft{padding-bottom:0 !important}'+
    A+'#isg-sec-hero .isg-stats.isg-aph-st{display:block !important;margin:0 !important}'+
    A+'.isg-aph-st .isg-x{display:grid !important;grid-template-columns:repeat(3,1fr) !important}'+
    A+'.isg-aph-st.isg-aph-own .isg-x>.r{border-right:2px solid #000}'+
    A+'.isg-aph-st.isg-aph-own .isg-x>.b{border-bottom:2px solid #000}'+
    /* each stat sits left in its cell, 14px off the line (the bundle sizes and centers them while they are hidden, which left them on the lines) */
    A+'.isg-aph-st .isg-x>*{display:flex !important;flex-direction:column !important;justify-content:flex-start !important;align-items:stretch !important;text-align:left !important}'+
    A+'.isg-aph-st .isg-stat{display:block !important;width:auto !important;margin:0 !important;padding-left:14px !important;transform:none !important}'+
    A+'.isg-aph-st .isg-x>:nth-child(3n+1) .isg-stat{padding-left:0 !important}'+
    A+'.isg-aph-st .isg-stats__note{text-wrap:balance}'+
    A+'.isg-aph-st.isg-aph-r1 .isg-x>:nth-child(n+4){display:none !important}'+
    A+'.isg-aph-st.isg-aph-r1 .isg-x>*{border-bottom:0 !important}'+
    A+'.isg-aph-st.isg-aph-r1 .isg-stats__note,'+A+'.isg-aph-st.isg-aph-nn .isg-stats__note{display:none !important}'+
    A+'.isg-aph-map{margin:0;background:#eceae4;overflow:hidden}'+
    A+'.isg-aph-map img{display:block;width:100%;height:100%;object-fit:cover}'+
    A+'.isg-aph-hm .mapboxgl-map,'+A+'.isg-aph-hm .isg-maplist-map{height:100% !important;aspect-ratio:auto !important}'+
    A+'.isg-aph-pho{margin:0;background-color:#eceae4;background-size:cover;background-position:center}'+
    'html.isg-aph.isg-aph-ph #isg-sec-hero .isg-heroph{display:none !important}'+
    A+'.isg-aph-k,'+A+'.isg-aph-t{white-space:nowrap}'+
    A+'.isg-aph-t.isg-aph-t2{white-space:normal;text-wrap:balance}'+
    '}';
  document.head.appendChild(css);
  var st={};
  function parts(){
    if(WI){var wt=document.querySelector('.isg-wi-head h1.isg-wi-title'),wx=document.querySelector('.isg-wi-head .isg-wi-intro');if(!wt||!wx)return null;
      var whd=document.querySelector('header .sp-header'),wim=whd&&whd.querySelector('img.cb-image:not(.isg-aph-im)');if(!whd||!wim)return null;
      return {x:wx,k:null,t:wt,h1:wt,kt:null,hd:whd,im:wim};}
    var x=document.querySelector('#isg-sec-hero .widget_15l60fd5esio');if(!x)return null;
    var col=x.parentNode,k=null,t=null,c=col.children;
    for(var i=0;i<c.length;i++){if(c[i].querySelector('h1'))t=c[i];}
    if(!t)return null;
    if(c[0]&&c[0]!==t&&c[0].querySelector('.isg-kicker'))k=c[0];
    var hd=document.querySelector('header .sp-header'),im=hd&&hd.querySelector('img.cb-image:not(.isg-aph-im)');
    if(!hd||!im)return null;
    return {x:x,k:k,t:t,h1:t.querySelector('h1'),kt:k&&k.querySelector('.isg-kicker'),hd:hd,im:im};
  }
  /* every size and offset lives in one style element of our own, so no other script can wipe it */
  var dyn=document.createElement('style');dyn.id='isg-aph-dyn';document.head.appendChild(dyn);
  var R={};
  function put(k,v){if(v)R[k]=v;else delete R[k];var t='';for(var q in R)t+=R[q];dyn.textContent=t?'@media (max-width:767px){'+t+'}':'';}
  function rule(c,d){return 'html.isg-aph body:not(#isg-x) .'+c+'{'+d+'}';}
  function clr(){de.classList.remove('isg-aph','isg-aph-on');R={};put('x','');hmback();
    var o=document.querySelector('#isg-sec-hero .isg-stats.isg-aph-st');if(o&&SH&&SH.parentNode){o.classList.remove('isg-aph-st','isg-aph-r1','isg-aph-nn');o.style.removeProperty('margin-top');o.style.removeProperty('margin-bottom');SH.parentNode.insertBefore(o,SH.nextSibling);}}
  /* sizes are always pinned in our own rule: the site's hero fitter re-sizes the kicker and title on every resize
     (a phone's address bar showing or hiding), which blew the kicker up when scrolling back up */
  /* the title is measured in the weight it will be shown in: measured in the last fit's weight, a title near the edge of its room
     flipped between one line and two on every timed fit (2026-12-24) */
  function wt(f){return ';font-weight:'+(f>=44?500:(f>=34?600:700))+' !important';}
  function fitp(el,c,start,max,min,extra){
    if(!el)return start;el.classList.add(c);
    var fs=start,r=document.createRange();
    for(var i=0;i<60;i++){put(c,rule(c,'font-size:'+fs+'px !important'+(typeof extra==='function'?extra(fs):extra||'')));r.selectNodeContents(el);if(r.getBoundingClientRect().width<=max||fs<=min)break;fs-=0.5;}
    return fs;
  }
  /* the site's own stats block (towns have one, hidden on phones) moves above the buttons; pages without one get a copy in the same markup */
  var LB=[['t','For sale now'],['s','Sold properties'],['n','New listings'],['h','Homes for sale'],['l','Land for sale'],['w','Waterfront']],ST=null,STP=null,SH=null;
  function sblock(){
    var o=document.querySelector('#isg-sec-hero .isg-stats');
    if(o){if(!SH){SH=document.createComment('isg-stats');o.parentNode.insertBefore(SH,o);}o.classList.add('isg-aph-st');return o;}
    if(!ST){stats();return null;}
    var g=document.createElement('div');g.className='isg-stats isg-aph-st isg-aph-own';
    var x=document.createElement('div');x.className='isg-x isg-statx';
    LB.forEach(function(e,i){var c=document.createElement('div');c.className=(i%3<2?'r ':'')+(i<3?'b':'');
      var t=document.createElement('div');t.className='isg-stat';t.setAttribute('data-k',e[0]);
      var k=document.createElement('span');k.className='isg-stat__k';k.textContent=e[1];
      var v=document.createElement('span');v.className='isg-stat__v';v.textContent=fmt(ST[e[0]]);
      t.appendChild(k);t.appendChild(v);c.appendChild(t);x.appendChild(c);});
    g.appendChild(x);
    var nt=document.createElement('p');nt.className='isg-stats__note';nt.textContent='Sales in the last 12 months. New listings in the last 90 days.';g.appendChild(nt);
    return g;
  }
  function fmt(n){return n==null?'':(n>=500?'500+':String(n));}
  /* county numbers come from the site's daily stats file (the same numbers as the /wi/ map cards) */
  function stats(){
    if(STP)return STP;
    var u=window.ISG&&window.ISG.WI_STATS_URL;if(!u)return null;
    var k=p.replace(/[/]+$/,'').split('/').pop();
    STP=fetch(u).then(function(r){return r.json();}).then(function(j){var v=j&&j.d&&j.d[k];ST=v&&v.t!=null?v:false;if(ST)lay();return ST;}).catch(function(){ST=false;});
    return STP;
  }
  var DEV=p.replace(/[/]+$/,'').split('/').length>=4;
  /* development pages (Alex 12/13 11:24): the page's own map moves up into the space, never a second map */
  var HM=null;
  function hmap(h){
    var m=document.querySelector('#isg-sec-hero .isg-heromap')||document.querySelector('#isg-sec-map .isg-maplist-map');if(!m)return null;
    if(!HM||HM.__el!==m){HM=document.createComment('isg-aph-hm');HM.__el=m;HM.__st=m.getAttribute('style');m.parentNode.insertBefore(HM,m);}
    m.classList.add('isg-aph-hm');m.style.setProperty('height',Math.max(80,Math.round(h))+'px','important');m.style.setProperty('aspect-ratio','auto','important');
    return m;
  }
  function hmback(){
    if(!HM||!HM.parentNode)return;var m=HM.__el;if(!m.classList.contains('isg-aph-hm'))return;
    m.classList.remove('isg-aph-hm');if(HM.__st==null)m.removeAttribute('style');else m.setAttribute('style',HM.__st);
    HM.parentNode.insertBefore(m,HM.nextSibling);kick();
  }
  function kick(){setTimeout(function(){window.dispatchEvent(new Event('resize'));},60);}
  function sphoto(h){
    var o=document.querySelector('#isg-sec-hero .isg-heroph'),bg=o&&getComputedStyle(o).backgroundImage;
    if(!bg||bg==='none'){var a=window.ISG&&window.ISG.AREA_IMG,k=location.pathname;var u=a&&(a[k]||a[k+'/']);if(!u||typeof u!=='string')return null;bg='url("'+u+'")';}
    var d=document.createElement('div');d.className='isg-aph-pho';d.style.height=Math.max(80,Math.round(h))+'px';d.style.backgroundImage=bg;
    d.setAttribute('role','img');d.setAttribute('aria-label',(document.querySelector('#isg-sec-hero h1')||{}).textContent||'');
    return d;
  }
  function lay(){
    var P=parts();if(!P)return;
    if(window.innerWidth>767){clr();st.ok=0;return;}
    var y0=window.scrollY;
    de.classList.add('isg-aph');
    if(P.k)P.k.classList.add('isg-aph-kw');P.t.classList.add('isg-aph-tw');P.x.classList.add('isg-aph-xw');
    put('isg-aph-kw','');put('isg-aph-tw','');put('isg-aph-xw','');
    var hr=P.hd.getBoundingClientRect(),ir=P.im.getBoundingClientRect(),s=ir.height;if(!s)return;
    var L=ir.left-hr.left,T=ir.top-hr.top,S=Math.round(s*K);
    var sq=P.hd.querySelector('.isg-aph-sq');
    if(!sq){sq=document.createElement('a');sq.className='isg-aph-sq';sq.href='/';sq.setAttribute('aria-label','northernwi.realestate home');
      var im=document.createElement('img');im.className='cb-image isg-aph-im';im.alt='';im.src=P.im.currentSrc||P.im.src;sq.appendChild(im);
      if(getComputedStyle(P.hd).position==='static')P.hd.style.position='relative';P.hd.appendChild(sq);}
    var off=s*300/1800;L=L+off;sq.firstChild.style.marginLeft=(-S*300/1800).toFixed(2)+'px';
    sq.style.width=sq.style.height=S+'px';sq.style.left=L.toFixed(2)+'px';sq.style.top=Math.round(T)+'px';
    P.hd.style.setProperty('--isg-aph-wb',Math.round(T+s*1498/1800)+'px');
    st={ok:1,s:s,S:S,sq:sq,P:P,T:T,wb:Math.round(T+s*1498/1800)};
    /* title beside the square: its left edge, the room it has, one line each */
    var x0=Math.round(hr.left+L+S+GAP),room=document.documentElement.clientWidth-x0-RG-GAP,ml={};
    [['isg-aph-kw',P.k],['isg-aph-tw',P.t]].forEach(function(a){var e=a[1];if(!e)return;ml[a[0]]=Math.round((parseFloat(getComputedStyle(e).marginLeft)||0)+x0-e.getBoundingClientRect().left);put(a[0],rule(a[0],'margin-left:'+ml[a[0]]+'px !important'));});
    if(P.kt){P.kt.classList.add('isg-aph-k');fitp(P.kt,'isg-aph-kf',17,room,10,';letter-spacing:.125em !important;white-space:nowrap !important');}
    P.h1.classList.add('isg-aph-t');P.h1.classList.remove('isg-aph-t2');var f1=fitp(P.h1,'isg-aph-tf',38,room,26,function(f){return wt(f)+';white-space:nowrap !important';});
    var rr=document.createRange();rr.selectNodeContents(P.h1);
    if(rr.getBoundingClientRect().width>room+1){
      /* a long name goes on two balanced lines, sized so kicker and name stay within the square's height */
      P.h1.classList.add('isg-aph-t2');
      var f2=38;put('isg-aph-tf',rule('isg-aph-tf','font-size:'+f2+'px !important'+wt(f2)));
      for(var j=0;j<40;j++){
        var hb=(P.k||P.t).getBoundingClientRect().top,he=P.t.getBoundingClientRect().bottom;
        var lines=Math.round(P.h1.getBoundingClientRect().height/parseFloat(getComputedStyle(P.h1).lineHeight));
        if((lines<=2&&he-hb<=S)||f2<=18)break;
        f2-=0.5;put('isg-aph-tf',rule('isg-aph-tf','font-size:'+f2+'px !important'+wt(f2)));
      }
    }
    /* weight follows size (type system curve, one step under for page titles as the site's phone titles are) */
    
    /* centered on the square, measured from the two lines; the header is fixed and the title is not, so page positions add the scroll (a re-layout while scrolled pushed the title down) */
    var tc=P.k?'isg-aph-kw':'isg-aph-tw',top=(P.k||P.t),tb=top.getBoundingClientRect().top,bb=P.t.getBoundingClientRect().bottom,ph=bb-tb;
    var want=hr.top+T+(S-ph)/2,mt=parseFloat(getComputedStyle(top).marginTop)||0;
    var mtv=Math.round(mt+want-(tb+window.scrollY));
    /* the lines sit left, beside the square (Alex 12/13 11:20 PM reversed the 4:41 PM centering; to center again set sh to half the room left over by the longest line) */
    var mw=0;[P.kt,P.h1].forEach(function(e){if(!e)return;var r=document.createRange();r.selectNodeContents(e);[].forEach.call(r.getClientRects(),function(c){if(c.width>mw)mw=c.width;});});
    var sh=0;
    [['isg-aph-kw',P.k],['isg-aph-tw',P.t]].forEach(function(a){if(!a[1])return;put(a[0],rule(a[0],'margin-left:'+(ml[a[0]]+sh)+'px !important'+(a[0]===tc?';margin-top:'+mtv+'px !important':'')));});
    if(LAKE||WI){
      /* lake pages: the map starts under the square (its own top margin is set inline by isg-lake-fold, so the gap is set below the title) */
      var nx=P.t.nextElementSibling;P.t.classList.add('isg-aph-tb');put('isg-aph-tb',rule('isg-aph-tb','margin-bottom:0px !important'));
      if(nx){var nm=parseFloat(getComputedStyle(nx).marginTop)||0,nt=nx.getBoundingClientRect().top+window.scrollY;
        put('isg-aph-tb',rule('isg-aph-tb','margin-bottom:'+Math.max(0,Math.round(nm+(hr.top+T+S+G)-nt))+'px !important'));}
      /* /wi/: its own fold script refits the text and stats to the first screen under the moved title */
      if(WI&&window.ISG_WIFOLD)try{window.ISG_WIFOLD(true);}catch(e){}
      if(window.scrollY!==y0)window.scrollTo(0,y0);
      st.th=P.h1.getBoundingClientRect().bottom+window.scrollY;st.v=undefined;on();return;
    }
    /* text starts under the square */
    var xb=P.x.getBoundingClientRect().top,xm=parseFloat(getComputedStyle(P.x).marginTop)||0;
    put('isg-aph-xw',rule('isg-aph-xw','margin-top:'+Math.round(xm+(hr.top+T+S+G)-(xb+window.scrollY))+'px !important'));
    put('isg-aph-fill','');put('isg-aph-gm','');put('isg-aph-cp','');
    [].forEach.call(P.x.parentNode.querySelectorAll('.isg-aph-map,.isg-aph-pho,.isg-aph-own'),function(o){o.parentNode.removeChild(o);});hmback();de.classList.remove('isg-aph-ph');
    var os=document.querySelector('#isg-sec-hero .isg-stats.isg-aph-st');if(os){os.classList.remove('isg-aph-st','isg-aph-r1','isg-aph-nn');os.style.removeProperty('margin-top');os.style.removeProperty('margin-bottom');}
    if(window.ISG_AREAFOLD)try{window.ISG_AREAFOLD(true);}catch(e){}
    var bt=document.querySelector('#isg-sec-hero .isg-afb');
    if(bt){
      var VH=Math.round(Math.min(window.innerHeight,(window.visualViewport&&window.visualViewport.height)||1e9));
      var room=function(){return VH-(bt.getBoundingClientRect().bottom+window.scrollY);};
      var free=room(),RY=28,blk=null,kind='';
      var fold=function(){if(window.ISG_AREAFOLD)try{window.ISG_AREAFOLD(true);}catch(e){}};
      var pfs=function(){var q=P.x.querySelector('p');return q?parseFloat(getComputedStyle(q).fontSize)||16:16;};
      var rg=document.createRange();rg.selectNodeContents(P.x);
      var gap=function(m1,m2){blk.style.setProperty('margin-top','0px','important');blk.style.setProperty('margin-bottom','0px','important');
        var tb=rg.getBoundingClientRect().bottom,b=blk.getBoundingClientRect(),u=bt.getBoundingClientRect().top;
        blk.style.setProperty('margin-top',Math.round(m1-(b.top-tb))+'px','important');blk.style.setProperty('margin-bottom',Math.round(m2-(u-b.bottom))+'px','important');};
      /* one even rhythm (Alex 12/13): the space between the text and the buttons holds one block, with the same gap above and below it.
         development pages get a map of the development, towns and counties their own photo (both take whatever height is left),
         else the site's stats grid, which the text fit makes room for (text kept at 16px or more, 15px for a single row), dropping its note, then its second row */
      if(free>=120){
        /* the map only when it gets a real height (Alex 12/13: a strip is too small); otherwise the stats grid below */
        if(DEV&&free-2*RY>=240){blk=hmap(Math.floor(free-2*RY));kind='m';}
        if(!blk&&!DEV){blk=sphoto(Math.floor(free-2*RY));if(blk){kind='p';de.classList.add('isg-aph-ph');}}
        if(blk){bt.parentNode.insertBefore(blk,bt);gap(RY,RY);free=room();blk.style.setProperty('height',Math.max(80,Math.round(blk.getBoundingClientRect().height+free))+'px','important');var im=kind!=='m'&&blk.querySelector('img');if(im)im.style.height='100%';if(kind==='m')kick();}
      }
      if(!blk&&free>=80){
        blk=sblock();
        if(blk){
          kind='s';bt.parentNode.insertBefore(blk,bt);
          var steps=[['',16],['isg-aph-nn',16],['isg-aph-r1',16],['isg-aph-r1',15]],fit=false;
          for(var si=0;si<steps.length&&!fit;si++){if(steps[si][0])blk.classList.add(steps[si][0]);gap(RY,RY);fold();gap(RY,RY);free=room();fit=free>=0&&pfs()>=steps[si][1];}
          if(!fit){if(blk.classList.contains('isg-aph-own'))blk.parentNode.removeChild(blk);else{blk.classList.remove('isg-aph-st','isg-aph-r1','isg-aph-nn');blk.style.removeProperty('margin-top');blk.style.removeProperty('margin-bottom');}blk=null;fold();}
          else{
            /* spare room first makes the stat rows taller, then widens the two gaps evenly (up to 48px each); anything past that stays below the arrow */
            var nr=blk.classList.contains('isg-aph-r1')?1:2,add=Math.min(10,Math.floor(free*0.4/(2*nr)));
            if(add>0){put('isg-aph-cp','html.isg-aph body:not(#isg-x) #isg-sec-hero .isg-stats.isg-aph-st .isg-x>*{padding:'+(16+add)+'px 0 !important}');free=room();}
            var e=Math.max(0,Math.min(20,Math.floor(free/2)));gap(RY+e,RY+e);
          }
        }
      }
      var col=P.x.parentNode;if(col.classList.contains('isg-afc'))col.classList.add('isg-afc--fit');
    }
    if(window.scrollY!==y0)window.scrollTo(0,y0);
    st.th=P.h1.getBoundingClientRect().bottom+window.scrollY;st.v=undefined;
    on();
  }
  function on(){
    if(!st.ok)return;
    /* on as soon as the page leaves the very top, off only when it is fully back at the top: one switch point both ways (Alex 12/13 11:23 PM) */
    var y=window.scrollY,ly=st.ly==null?y:st.ly,v=st.v;st.ly=y;
    v=y>0;
    if(v!==st.v){st.v=v;de.classList.toggle('isg-aph-on',v);st.sq.style.transform=v?'scale('+(st.s/st.S).toFixed(4)+')':'none';}
  }
  var rq=0;
  window.addEventListener('scroll',function(){if(rq)return;rq=1;requestAnimationFrame(function(){rq=0;on();});},{passive:true});
  var W=0;
  window.addEventListener('resize',function(){if(window.innerWidth===W)return;W=window.innerWidth;lay();});
  function go(){W=window.innerWidth;try{lay();}catch(e){}}
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go);
  [0,300,900,2000,4000,7000,11000].forEach(function(ms){setTimeout(go,ms);});
  window.addEventListener('load',go);
  window.ISG_APH={lay:lay,get st(){return st;}};
})();

