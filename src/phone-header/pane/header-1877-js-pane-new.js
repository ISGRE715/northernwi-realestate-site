/* ISG header fits the hero columns (Alex 2026-11-02). Page columns are never resized; the header adapts to them. With a split hero (992px and up) the logo spans column one (navy square to end of lettering) and the menu plus the Inter-State Group mark span column two. Pages without a split hero keep the header as set in the editor. */
(function () {
  var last = '';
  function q(s) { return document.querySelector(s); }
  function imp(e, p, v) { e.style.setProperty(p, v, 'important'); }
  function fit() {
    var img = q('.sp-header .column_47gwhvceovl img.cb-image');
    if (!img) { return; }
    var row = img.closest('.cbl__row');
    var lc = q('.sp-header .column_47gwhvceovl'), nc = q('.sp-header .column_6o5os31orcn'), mc = q('.sp-header .column_94uh2aqyttp'), wg = img.closest('.cbl__widget');
    [row, lc, nc, mc, img, wg].forEach(function (e) { if (e) { ['max-width', 'width', 'flex', 'margin-left'].forEach(function (p) { e.style.removeProperty(p); }); } });
    var sig = '';
    var hero = q('.isg-sec-hero');
    if (hero && row && lc && nc && mc && wg && window.matchMedia('(min-width:992px)').matches) {
      var bx = [].slice.call(hero.querySelectorAll('.cbl__column-box')).filter(function (b) { return b.offsetWidth > 0; }).sort(function (x, y) { return x.getBoundingClientRect().left - y.getBoundingClientRect().left; });
      if (bx.length === 2 && Math.abs(bx[0].getBoundingClientRect().top - bx[1].getBoundingClientRect().top) <= 2) {
        var pr = bx[0].style.paddingRight; bx[0].style.paddingRight = '';
        var a = bx[0].getBoundingClientRect(), b = bx[1].getBoundingClientRect();
        bx[0].style.paddingRight = pr;
        imp(row, 'max-width', (b.right - a.left) + 'px');
        imp(lc, 'flex', '0 0 ' + (b.left - a.left) + 'px'); imp(lc, 'max-width', (b.left - a.left) + 'px');
        imp(nc, 'flex', '1 1 auto'); imp(nc, 'max-width', 'none');
        imp(mc, 'flex', '0 0 auto'); imp(mc, 'max-width', 'none');
        imp(img, 'width', ((a.right - a.left) * 9600 / 8998) + 'px'); imp(img, 'max-width', 'none');
        var ir = img.getBoundingClientRect(), sq = ir.left + ir.width * 300 / 9600, ml = parseFloat(getComputedStyle(wg).marginLeft) || 0;
        imp(wg, 'margin-left', (ml + a.left - sq) + 'px');
        sig = [a.left, a.right, b.left, b.right].map(Math.round).join(',');
      }
    }
    if (sig !== last) { last = sig; setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 0); }
  }
  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
  [0, 800, 2000, 4000].forEach(function (t) { setTimeout(fit, t); });
})();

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
    /* a pass in the making: each of its rules is a variable on the element, read here (see put) */
    A+'body:not(#isg-x) .isg-p-ml{margin-left:var(--isg-p-ml) !important}'+
    A+'body:not(#isg-x) .isg-p-mt{margin-top:var(--isg-p-mt) !important}'+
    A+'body:not(#isg-x) .isg-p-mb{margin-bottom:var(--isg-p-mb) !important}'+
    A+'body:not(#isg-x) .isg-p-fs{font-size:var(--isg-p-fs) !important}'+
    A+'body:not(#isg-x) .isg-p-fw{font-weight:var(--isg-p-fw) !important}'+
    A+'body:not(#isg-x) .isg-p-ls{letter-spacing:var(--isg-p-ls) !important}'+
    A+'body:not(#isg-x) .isg-p-ws{white-space:var(--isg-p-ws) !important}'+
    A+'body:not(#isg-x) #isg-sec-hero .isg-stats.isg-p-pd .isg-x>*{padding:var(--isg-p-pd) !important}'+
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
  /* every size and offset still ends up in one style element of our own, so no other script can wipe it. That element is
     written once per pass at most, and only when its text changed (2026-12-25): Safari restyles the whole page every time a
     style element is rewritten, about 65 ms a time on a lake page, and a pass used to try its sizes by rewriting it, about
     70 times a pass and 620 times while one lake page loaded. In Safari's engine that page took 26 s to load and stood still
     for most of a minute; Android was fine.
     While a pass runs, each rule is a variable on its own element, read by the fixed isg-p- rules above, which costs next to
     nothing. A rule kept in the style element names its class with -c on the end; that class is on the element only between
     passes. The sizes and offsets come out the same as before. */
  var dyn=document.createElement('style');dyn.id='isg-aph-dyn';document.head.appendChild(dyn);
  var R={},LIVE='',PASS=0,EL={},HO={},NP=0,NS=0,NW=0,NH=0;
  var PV={'margin-left':'ml','margin-top':'mt','margin-bottom':'mb','font-size':'fs','font-weight':'fw','letter-spacing':'ls','white-space':'ws','padding':'pd'};
  var PK={'isg-aph-kw':['margin-left','margin-top'],'isg-aph-tw':['margin-left','margin-top'],'isg-aph-tb':['margin-bottom'],'isg-aph-xw':['margin-top'],
    'isg-aph-kf':['font-size','letter-spacing','white-space'],'isg-aph-tf':['font-size','font-weight','white-space'],'isg-aph-cp':['padding']};
  /* rule k as it stands in R, shown on its element through variables */
  function show(k){
    var e=EL[k],ps=PK[k],v=R[k],w={},d,i,j,s,h;if(!e||!ps)return;h=HO[k]||e;
    if(v){d=v.slice(v.indexOf('{')+1,v.lastIndexOf('}')).split(';');for(i=0;i<d.length;i++){j=d[i].indexOf(':');if(j>0)w[d[i].slice(0,j).trim()]=d[i].slice(j+1).split('!')[0].trim();}}
    for(i=0;i<ps.length;i++){s='isg-p-'+PV[ps[i]];
      if(w[ps[i]]!=null){if(h.style.getPropertyValue('--'+s)!==w[ps[i]])h.style.setProperty('--'+s,w[ps[i]]);if(!e.classList.contains(s))e.classList.add(s);}
      else if(e.classList.contains(s))e.classList.remove(s);}
  }
  function save(){var t='';for(var q in R)t+=R[q];t=t?'@media (max-width:767px){'+t+'}':'';if(t!==LIVE){dyn.textContent=t;LIVE=t;NW++;}}
  function put(k,v){if(v)R[k]=v;else delete R[k];if(!PASS||(v&&!PK[k]))save();else show(k);}
  function rule(c,d){return 'html.isg-aph body:not(#isg-x) .'+c+'-c{'+d+'}';}
  /* a pass begins: the kept rules step aside (their -c class comes off) and stand in as variables, so nothing changes on screen */
  function begin(P){
    if(PASS++)return;
    var k,o,i;for(k in PK){o=document.getElementsByClassName(k+'-c');for(i=o.length-1;i>=0;i--)o[i].classList.remove(k+'-c');}
    EL={'isg-aph-kw':P.k,'isg-aph-tw':P.t,'isg-aph-tb':P.t,'isg-aph-xw':P.x,'isg-aph-kf':P.kt,'isg-aph-tf':P.h1,'isg-aph-cp':EL['isg-aph-cp']};
    HO={'isg-aph-kf':P.k,'isg-aph-tf':P.t};
    for(k in R)show(k);
  }
  /* a pass ends: its rules go into the style element and take over from the variables */
  function end(){
    if(--PASS)return;
    var k,e,i,ps;save();
    for(k in PK){e=EL[k];if(!e)continue;if(R[k])e.classList.add(k+'-c');ps=PK[k];for(i=0;i<ps.length;i++)e.classList.remove('isg-p-'+PV[ps[i]]);}
  }
  /* what the last pass was worked out from: the window, the header and its logo, the title's lines and the blocks around them.
     While none of it has moved, another pass would only give the same answer, so it is skipped. Seven timers ask for a pass,
     and other scripts ask too: about 11 times while one lake page loaded (2026-12-25). Fonts in, page loaded and the last
     timer always get a full pass. Anything new that a pass reads goes in here too */
  function sig(P){
    var sy=window.scrollY,r=document.createRange(),o,ai=window.ISG&&window.ISG.AREA_IMG,pk=location.pathname,
      a=[window.innerWidth,document.documentElement.clientWidth,ST?1:0,window.ISG_AREAFOLD?1:0,window.ISG_WIFOLD?1:0,ai?String(ai[pk]||ai[pk+'/']||1):0];
    function box(e,pg){if(!e){a.push('-');return;}var b=e.getBoundingClientRect();a.push(Math.round(b.left*2),pg===2?0:Math.round((b.top+(pg?sy:0))*2),Math.round(b.width*2),Math.round(b.height*2));}
    function txt(e){if(!e){a.push('-');return;}r.selectNodeContents(e);var b=r.getBoundingClientRect();a.push(e.textContent,Math.round(b.width*2),Math.round(b.height*2));}
    box(P.hd);box(P.im);box(P.k,1);box(P.t,1);box(P.x,1);txt(P.kt);txt(P.h1);
    if(LAKE||WI){o=P.t.nextElementSibling;box(o,1);a.push(o?getComputedStyle(o).marginTop:'');}
    if(!LAKE)a.push(Math.round(Math.min(window.innerHeight,(window.visualViewport&&window.visualViewport.height)||1e9)));
    if(!LAKE&&!WI){
      box(document.querySelector('#isg-sec-hero .isg-afb'),1);
      box(document.querySelector('#isg-sec-hero .isg-aph-pho,#isg-sec-hero .isg-aph-hm,#isg-sec-hero .isg-stats.isg-aph-st'),1);
      o=document.querySelector('#isg-sec-hero .isg-heroph');a.push(o?getComputedStyle(o).backgroundImage:'');
      a.push(document.querySelector('#isg-sec-hero .isg-heromap')||document.querySelector('#isg-sec-map .isg-maplist-map')?1:0,document.querySelector('#isg-sec-hero .isg-stats')?1:0);
      /* the page's own fit of this column (isg-area-fold) also runs by itself: its sizes and marks sit on the column, and it wraps the
         text around the side menu tab. How far down the screen the tab sits is left out: it moves with a phone's address bar */
      o=P.x.parentNode;a.push(o.className,o.getAttribute('style')||'');box(document.querySelector('a.isg-ham'),2);
    }
    return a.join('|');
  }
  function clr(){de.classList.remove('isg-aph','isg-aph-on');R={};put('x','');st.sig='';hmback();
    var o=document.querySelector('#isg-sec-hero .isg-stats.isg-aph-st');if(o&&SH&&SH.parentNode){o.classList.remove('isg-aph-st','isg-aph-r1','isg-aph-nn');o.style.removeProperty('margin-top');o.style.removeProperty('margin-bottom');SH.parentNode.insertBefore(o,SH.nextSibling);}}
  /* sizes are always pinned in our own rule: the site's hero fitter re-sizes the kicker and title on every resize
     (a phone's address bar showing or hiding), which blew the kicker up when scrolling back up */
  /* the title is measured in the weight it will be shown in: measured in the last fit's weight, a title near the edge of its room
     flipped between one line and two on every timed fit (2026-12-24) */
  function wt(f){return ';font-weight:'+(f>=44?500:(f>=34?600:700))+' !important';}
  /* the largest size, from top down to low in half pixels, that passes ok(); low itself when none does. The same answer as trying
     every size in turn, in a handful of tries: among sizes that share one weight a smaller one passes whenever a larger one does,
     so those are halved; a lighter weight higher up is always tried first */
  function pick(top,low,same,set,ok){
    var hi=Math.round(top*2),en=Math.round(low*2),lo,a,b,m;
    while(hi>en){
      lo=hi;while(lo-1>en&&same((lo-1)/2)===same(hi/2))lo--;
      set(hi/2);if(ok())return hi/2;
      if(lo<hi){set(lo/2);if(ok()){a=hi;b=lo;while(a-b>1){m=(a+b)>>1;set(m/2);if(ok())b=m;else a=m;}set(b/2);return b/2;}}
      hi=lo-1;
    }
    set(en/2);return en/2;
  }
  function fitp(el,c,start,max,min,extra){
    if(!el)return start;el.classList.add(c);
    var r=document.createRange(),ex=function(f){return typeof extra==='function'?extra(f):extra||'';};
    return pick(start,min,ex,function(f){put(c,rule(c,'font-size:'+f+'px !important'+ex(f)));},function(){r.selectNodeContents(el);return r.getBoundingClientRect().width<=max;});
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
  function lay(force){
    var P=parts(),q,same;if(!P)return;
    if(window.innerWidth>767){clr();st.ok=0;return;}
    q=st.P;same=st.ok&&q&&q.k===P.k&&q.t===P.t&&q.x===P.x&&q.h1===P.h1&&q.kt===P.kt&&q.im===P.im;
    /* never while the page is scrolled (2026-12-25): a pass made there comes out different from one made at the top, because the
       page's own fit wraps the text around the side menu tab where the tab sits on the page at that moment. A town page swapped a
       photo in and shrank its text that way, and kept it after the scroll back up. While the fit made at this width stands, a pass
       asked for down the page waits, and is made by the first call or scroll that finds the page exactly at the top. Exactly: an
       iPhone pulls the page past its top and lets it spring back, and the tab does not ride along, so that counts as scrolled too */
    if(!PASS&&same&&window.scrollY!==0&&st.w===window.innerWidth&&st.cw===de.clientWidth){NH++;st.due=force===true?2:(st.due||1);on();return;}
    if(force!==true&&st.due!==2&&!PASS&&same&&st.sig&&sig(P)===st.sig){NS++;st.due=0;on();return;}
    NP++;begin(P);
    try{lay0(P);}finally{end();}
    /* a pass that had to be made down the page (the first one, or the width changed) is made again at the top */
    if(!PASS&&st.ok){st.sig=sig(P);st.w=window.innerWidth;st.cw=de.clientWidth;st.due=window.scrollY!==0?2:0;}
  }
  function lay0(P){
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
      pick(38,18,wt,function(f){put('isg-aph-tf',rule('isg-aph-tf','font-size:'+f+'px !important'+wt(f)));},function(){
        var hb=(P.k||P.t).getBoundingClientRect().top,he=P.t.getBoundingClientRect().bottom;
        var lines=Math.round(P.h1.getBoundingClientRect().height/parseFloat(getComputedStyle(P.h1).lineHeight));
        return lines<=2&&he-hb<=S;
      });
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
            if(add>0){EL['isg-aph-cp']=blk;put('isg-aph-cp','html.isg-aph body:not(#isg-x) #isg-sec-hero .isg-stats.isg-aph-cp-c .isg-x>*{padding:'+(16+add)+'px 0 !important}');free=room();}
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
  window.addEventListener('scroll',function(){if(rq)return;rq=1;requestAnimationFrame(function(){rq=0;var d=st.due;
    if(d&&window.scrollY===0){st.due=0;try{lay(d===2);}catch(e){}}
    on();});},{passive:true});
  var W=0;
  window.addEventListener('resize',function(){if(window.innerWidth===W)return;W=window.innerWidth;lay();});
  function go(f){W=window.innerWidth;try{lay(f===true);}catch(e){}}
  function full(){go(true);}
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(full);
  /* the last timed pass is always made, as every one of them used to be; the earlier ones only when something moved */
  [0,300,900,2000,4000,7000].forEach(function(ms){setTimeout(go,ms);});setTimeout(full,11000);
  window.addEventListener('load',full);
  window.ISG_APH={lay:lay,get st(){return st;},get n(){return {run:NP,skip:NS,held:NH,save:NW};}};
})();

(function(){
  /* ISG area guides: opening or closing a Lakes, Rivers or Zip Codes list under the map must not move the page (Alex 12/13).
     The browser's scroll anchoring shifted the page about 30px on each tap; anchoring is off while the list animates. Rollback: delete this block. */
  var t=0;
  function hold(e){var h=e.target&&e.target.closest&&e.target.closest('.isg-tdir__h,.isg-cmap__h');if(!h)return;
    if(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' ')return;
    var a=document.documentElement,b=document.body;a.style.overflowAnchor='none';b.style.overflowAnchor='none';
    clearTimeout(t);t=setTimeout(function(){a.style.overflowAnchor='';b.style.overflowAnchor='';},700);}
  document.addEventListener('click',hold,true);document.addEventListener('keydown',hold,true);
})();

(function(){
  /* OFF 2026-12-19 (Alex: the whole ISG logo aligns right to the content margin; the header column already does that, so no shift). To restore, remove the word return; after fit(){. Was: ISG tablet and desktop header (Alex 12/13): the ISG logo sits as far from the right edge as the eXp lockup sits from the left, so the menu never crowds it. Rollback: delete this block. */
  function fit(){return;var hd=document.querySelector('header .sp-header');if(!hd)return;var lg=hd.querySelector('.widget_ad6v7ellv28'),lk=hd.querySelector('[class*=column_47gwhvceovl] img');if(!lg||!lk)return;lg.style.transform='';if(window.innerWidth<992)return;var a=lg.querySelector('a')||lg,r=a.getBoundingClientRect(),L=lk.getBoundingClientRect().left,R=document.documentElement.clientWidth-r.right,dx=Math.round(R-L);if(dx>0)lg.style.transform='translateX('+dx+'px)';}
  window.addEventListener('resize',fit);window.addEventListener('load',fit);[0,500,1500,4000].forEach(function(t){setTimeout(fit,t);});
})();

(function(){
  /* ISG phone menu (Alex 12/13 12:17): on phones the side menu opens over the right 62% of the screen, not the whole page;
     the rest of the page dims and a tap on it closes the menu. Rollback: delete this block. */
  var s=document.createElement('style');s.id='isg-menu-half';
  s.textContent='@media (max-width:767px){'+
    '.sp-menu-mobile{width:62% !important;box-shadow:-8px 0 24px rgba(0,0,0,.18)}'+
    'html.slide-left .sp-menu-mobile{left:38% !important}'+
    '.sp-menu-mobile img{max-width:100%;height:auto}'+
    'body::after{content:"";position:fixed;inset:0;background:rgba(0,0,0,.35);opacity:0;pointer-events:none;transition:opacity .3s;z-index:100009}'+
    'html.slide-left body::after{opacity:1;pointer-events:auto}'+
    '}';
  document.head.appendChild(s);
  document.addEventListener('click',function(e){
    if(window.innerWidth>767||!document.documentElement.classList.contains('slide-left'))return;
    var m=document.querySelector('.sp-menu-mobile');if(!m||m.contains(e.target))return;
    if(e.clientX>=m.getBoundingClientRect().left)return;
    var c=m.querySelector('[class*=close]');if(c){e.preventDefault();e.stopPropagation();c.click();}
  },true);
})();
(function(){
  /* ISG area guides, phones and tablets: the lists under the clickable map, made for touch (Alex 12/13 11:22 PM: the
     overlay was "jarring", drop the desktop grids on mobile and tablet). Under 992px (the one-column layout) the map, a Zip Codes / Lakes / Rivers
     switcher and one list in its own scroll box sit in the page as one block sized to one screen under the header. There is
     no mode to enter or leave. A first tap on an item zooms the map and holds the page still (if the block is not fully on
     screen it glides into place once); a second tap on the same item opens its page. In the Listings view a tap switches
     back to the Area map. Desktop untouched. Backslash-free. Rollback: delete this block. */
  if(location.pathname.indexOf('/wi/')!==0)return;
  var de=document.documentElement,ACT=null,TAP=null,tabs=null,HOLD=0,BAR=44,VH=0,W0=0;
  var css=document.createElement('style');css.id='isg-mm-css';
  css.textContent='@media all{'+
    /* the map and its layer buttons share the map's box, so the switcher sits right under the buttons */
    'html.isg-mm .isg-cmap__stage{height:var(--isg-mm-h,320px) !important;min-height:0 !important;display:flex !important;flex-direction:column !important}'+
    'html.isg-mm .isg-cmap__svg{flex:1 1 auto !important;min-height:0 !important;height:auto !important;width:100% !important}'+
    /* the layer buttons are left off here: two rows of buttons under the map read as one muddle on a small screen */
    'html.isg-mm .isg-cmap__tg{display:none !important}'+
    '.isg-mm-tabs{display:none}'+
    'html.isg-mm .isg-mm-tabs{display:flex;margin:0;background:#fff;border-bottom:2px solid #0c0f24}'+
    '.isg-mm-tabs button{flex:1 1 0;height:42px;border:0;background:#fff;color:#0c0f24;font:600 13px/1 Manrope,Roboto,Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase;padding:0;cursor:pointer;touch-action:manipulation}'+
    '.isg-mm-tabs button.is-on{background:#0c0f24;color:#fff}'+
    'html.isg-mm .isg-cmap__dir{display:block !important;height:var(--isg-mm-l,320px) !important;max-height:none !important;overflow-y:auto !important;-webkit-overflow-scrolling:touch;margin:0 0 24px !important;padding:8px 0 16px !important;border-bottom:1px solid #d9d9de}'+
    'html.isg-mm .isg-cmap__sec{display:none !important}'+
    'html.isg-mm .isg-cmap__sec.isg-mm-act{display:block !important;margin:0 !important;padding:0 !important;border:0 !important}'+
    'html.isg-mm .isg-mm-act .isg-cmap__h{display:none !important}'+
    'html.isg-mm .isg-mm-act .isg-cmap__cols{display:grid !important;max-height:none !important;height:auto !important;overflow:visible !important;padding-top:0 !important;opacity:1 !important;visibility:visible !important}'+
    'html.isg-mm .isg-mm-act .isg-cmap__cols::before{display:none !important}'+
    'html.isg-mm .isg-mm-act .isg-cmap__col{display:block !important}'+
    /* the bundle's desktop hover logic clamps the page text to three lines with a More button after a finger leaves a list
       item (a phone sends mouse leave events too), which pulled the whole page up under the reader; not on touch screens */
    'html.isg-mm #isg-sec-hero .widget_15l60fd5esio[style*="max-height"]{max-height:none !important;overflow:visible !important}'+
    'html.isg-mm .isg-seo-more{display:none !important}'+
    '}'+
    /* touch tablets keep the desktop layout (Alex 12/15: the one-screen view broke on his tablet); only the hero text never collapses after a tap */
    'html.isg-mt #isg-sec-hero .widget_15l60fd5esio[style*="max-height"]{max-height:none !important;overflow:visible !important}'+
    'html.isg-mt .isg-seo-more{display:none !important}';
  document.head.appendChild(css);
  /* phones (one column) and touch tablets up to 1366px wide get the one-screen map and lists; on a tablet the lists move from under the text to under the map (Alex 12/15: "We need this element to work above the fold and be responsive") */
  function tch(){return !!window.matchMedia&&window.matchMedia('(hover: none) and (pointer: coarse)').matches;}
  function tab2(){return false;/* tablets: desktop layout, map right, lists left; the bundle minimizes the text on a list tap (Alex 12/15 8:44) */}
  function mob(){return !window.__isgCmfsOn&&(window.innerWidth<992||tab2());}/* 2026-12-23: the county maps on phones are drawn by isg-cmfs (Head box); this view stays off while that is on */
  function tt(){return false;}
  var DH=null;
  function place(on){var d=dir(),c=cmap();if(!d||!c)return;
    if(on){if(!DH)DH={p:d.parentNode,n:d.nextSibling};
      /* the bundle puts the lists back under the text at 992px and up (at 0.8, 2, 4 and 8 s and on resize); on a touch tablet that move is skipped */
      if(!DH.p.__isgA){DH.p.__isgA=DH.p.appendChild;DH.p.appendChild=function(x){if(x===dir()&&tab2())return x;return DH.p.__isgA.call(this,x);};}
      if(d.parentNode!==c.parentNode){c.parentNode.insertBefore(d,c.nextSibling);if(tabs)c.parentNode.insertBefore(tabs,d);}}
    else if(DH&&d.parentNode!==DH.p){DH.p.insertBefore(d,DH.n);if(tabs)DH.p.insertBefore(tabs,d);}}
  function mt(){de.classList.toggle('isg-mt',tt());}
  function stage(){return document.querySelector('.isg-cmap__stage');}
  function dir(){return document.querySelector('.isg-cmap__dir');}
  function secs(){return [].slice.call(document.querySelectorAll('.isg-cmap__dir .isg-cmap__sec'));}
  function secOf(k){return document.querySelector('.isg-cmap__dir .isg-cmap__sec[data-s="'+k+'"]');}
  function cmap(){return document.querySelector('.isg-cmap');}
  function topY(){var t=0;[].forEach.call(document.querySelectorAll('.sp-header'),function(e){var p=getComputedStyle(e).position;if((p==='fixed'||p==='sticky')&&e.offsetHeight)t=Math.max(t,e.getBoundingClientRect().bottom);});return Math.max(0,Math.round(t));}
  /* the bundle centers the whole map with a smooth window scroll after a list tap; that jump is skipped here */
  var sTo=window.scrollTo;
  window.scrollTo=function(a){if(mob()&&de.classList.contains('isg-mm')&&Date.now()<HOLD&&a&&typeof a==='object'&&a.behavior==='smooth'&&!a.__isg)return;return sTo.apply(window,arguments);};
  function act(s){
    if(!s)return;if(ACT&&ACT!==s)ACT.classList.remove('isg-mm-act');ACT=s;s.classList.add('isg-mm-act');
    if(tabs)[].forEach.call(tabs.children,function(b){b.classList.toggle('is-on',b.getAttribute('data-s')===s.getAttribute('data-s'));});
    var d=dir();if(d)d.scrollTop=0;
  }
  function clearLit(keep){
    if(!keep&&document.querySelector('.isg-cmap__dir [data-cx].is-on')){var d=dir();if(d)d.dispatchEvent(new MouseEvent('click',{bubbles:true}));}
    [].forEach.call(document.querySelectorAll('[data-cx].is-on'),function(e){if(e.getAttribute('data-cx')!==keep)e.classList.remove('is-on');});
  }
  /* one block, one screen: the header's bottom to the screen's bottom holds the map, the switcher and the list */
  function sizes(){
    var st=stage();if(!st)return;
    /* the Area / Listings chips sit above the map's box, inside the block */
    var T=topY(),c=cmap(),extra=Math.max(0,Math.round(st.getBoundingClientRect().top-(c?c.getBoundingClientRect().top:st.getBoundingClientRect().top))),room=VH-T-extra;
    var H=Math.round(Math.max(260,Math.min(st.getBoundingClientRect().width*1.25,(room-BAR)*0.58)));
    var L=Math.max(180,room-BAR-H);
    st.style.setProperty('--isg-mm-h',H+'px');var d=dir();if(d)d.style.setProperty('--isg-mm-l',L+'px');
    window.dispatchEvent(new Event('resize'));
  }
  function build(){
    var st=stage(),d=dir();if(!st||!d||!secs().length)return false;
    place(tab2());d=dir();
    if(!tabs){
      tabs=document.createElement('div');tabs.className='isg-mm-tabs';
      secs().forEach(function(s){var h=s.querySelector('.isg-cmap__h'),b=document.createElement('button');b.type='button';b.setAttribute('data-s',s.getAttribute('data-s'));b.textContent=((h&&h.textContent)||'').replace(/[^A-Za-z ]/g,'').trim();tabs.appendChild(b);});
      d.parentNode.insertBefore(tabs,d);
      tabs.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;e.preventDefault();e.stopPropagation();var s=secOf(b.getAttribute('data-s'));if(s&&s!==ACT){clearLit();TAP=null;act(s);}fit();});
    }
    VH=Math.round(window.innerHeight);W0=window.innerWidth;
    var sv=document.querySelector('.isg-cmap__svg');if(sv&&!sv.__isgPar){sv.__isgPar=1;sv.setAttribute('preserveAspectRatio','xMidYMid slice');}
    if(sv&&!sv.__osa){sv.__vb0=sv.getAttribute('viewBox');sv.__osa=sv.setAttribute;sv.setAttribute=function(n,v){if(n==='viewBox'&&Date.now()<BLK&&de.classList.contains('isg-mm'))return;return sv.__osa.call(this,n,v);};}
    de.classList.add('isg-mm');act(ACT||secs()[0]);sizes();
    return true;
  }
  /* frame a tapped place to the phone map's own shape: the shape whole, with room around it, never half off the map (Alex 12/14) */
  var BLK=0;
  function frameTo(cx){
    var sv=document.querySelector('.isg-cmap__svg');if(!sv||!sv.__osa)return;
    var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
    [].forEach.call(sv.querySelectorAll('[data-cx="'+cx+'"]'),function(e){try{var b=e.getBBox();if(!b.width&&!b.height)return;x0=Math.min(x0,b.x);y0=Math.min(y0,b.y);x1=Math.max(x1,b.x+b.width);y1=Math.max(y1,b.y+b.height);}catch(_){}});
    if(x1<x0)return;
    var r=sv.getBoundingClientRect();if(!r.width||!r.height)return;var A=r.width/r.height;
    var f=(sv.__vb0||'0 0 1000 1533').split(' ').map(Number),FW=f[2],FH=f[3];
    var w=x1-x0,h=y1-y0,p=Math.max(30,0.15*Math.max(w,h));w+=2*p;h+=2*p;if(w<260)w=260;if(h<260/A)h=260/A;
    if(w/h<A)w=h*A;else h=w/A;
    var mx=(x0+x1)/2,my=(y0+y1)/2,x=mx-w/2,y=my-h/2;
    if(w<=FW)x=Math.min(Math.max(x,f[0]),f[0]+FW-w);if(h<=FH)y=Math.min(Math.max(y,f[1]),f[1]+FH-h);
    var c=(sv.getAttribute('viewBox')||'').split(' ').map(Number),t=[x,y,w,h];if(c.length!==4)c=t;
    BLK=Date.now()+1600;var t0=Date.now(),D=420;
    (function step(){var k=Math.min(1,(Date.now()-t0)/D),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
      sv.__osa.call(sv,'viewBox',c.map(function(v,i){return (v+(t[i]-v)*e).toFixed(1);}).join(' '));
      if(k<1)setTimeout(step,16);})();
  }
  /* glide the block fully into view only when part of it is off the screen */
  function fit(){
    var st=cmap()||stage();if(!st)return;var T=topY(),r=st.getBoundingClientRect();
    if(r.top<T-4||r.top+(VH-T)>window.innerHeight+4)sTo.call(window,{top:Math.round(r.top+window.scrollY-T),behavior:'smooth',__isg:1});
  }
  document.addEventListener('pointerdown',function(e){if(mob()&&e.target.closest&&e.target.closest('.isg-cmap__dir [data-cx]'))HOLD=Date.now()+1200;},true);
  document.addEventListener('click',function(e){
    if(!mob()||!de.classList.contains('isg-mm'))return;
    var h=e.target.closest&&e.target.closest('.isg-cmap__dir .isg-cmap__h');if(h){e.preventDefault();e.stopPropagation();return;}
    var a=e.target.closest&&e.target.closest('.isg-cmap__dir [data-cx]');if(!a)return;
    HOLD=Date.now()+1200;
    var stg=stage();if(stg&&stg.classList.contains('is-lmap')){var ar=[].filter.call(document.querySelectorAll('.isg-cmap__mode .isg-cmap__chip'),function(c){return /Area/.test(c.textContent);})[0];if(ar)ar.click();}
    var cx=a.getAttribute('data-cx'),first=TAP!==cx;TAP=cx;
    if(first){fit();frameTo(cx);
      /* river rows: the exact-search block opens a river's search on any tap; a first tap only zooms and lights it */
      if(cx.charAt(0)==='r'&&a.tagName!=='A'){e.preventDefault();e.stopImmediatePropagation();clearLit();a.dispatchEvent(new MouseEvent('mouseenter'));
        [].forEach.call(document.querySelectorAll('[data-cx="'+cx+'"]'),function(el){el.classList.add('is-on');});return;}
      clearLit();if(a.tagName==='A')e.preventDefault();
    }else clearLit(cx);
  },true);
  window.addEventListener('resize',mt);mt();
  window.addEventListener('resize',function(){if(window.innerWidth===W0||!tabs)return;W0=window.innerWidth;
    if(!mob()){de.classList.remove('isg-mm');place(false);return;}place(tab2());VH=Math.round(window.innerHeight);de.classList.add('isg-mm');sizes();});
  var k=0,iv=setInterval(function(){if(++k>80){clearInterval(iv);return;}if(mob()&&build()){clearInterval(iv);setTimeout(sizes,1500);setTimeout(sizes,4000);}else if(!mob()&&stage()){clearInterval(iv);}},250);
})();
(function(){
  /* ISG area guides: the site's section spacing pass reruns 0.5 s after every scroll and resize and costs about a quarter second on a desktop (far more on a phone), stalling the page after each scroll. Scroll does not change spacing, so the rerun is skipped while the page height and width are what they were after the last pass (Alex 12/13 9:26 PM, map lists). */
  if(window.__isgRhy)return;window.__isgRhy=1;
  var oST=window.setTimeout,last='',n=0;
  function key(){var d=document.documentElement;return d.scrollHeight+'x'+d.clientWidth;}
  var iv=setInterval(function(){
    var R=window.ISG&&window.ISG.rhythm;if(!R){if(++n>100)clearInterval(iv);return;}clearInterval(iv);
    window.setTimeout=function(fn,ms){
      if(fn===R){if(ms===500&&key()===last)return 0;var a=[].slice.call(arguments);a[0]=function(){R();last=key();};return oST.apply(window,a);}
      return oST.apply(window,arguments);
    };
  },200);
})();
/* ISG header stops at the footer (2026-12-24a). The fixed site header never slides over the footer: the footer's
   top edge pushes it up and off the screen. Near the footer the header changes from fixed to sticky inside a box
   that ends where the footer starts, so the browser itself does the push and nothing lags behind the scroll.
   Away from the footer the header is untouched. Same block in headers 1877, 1857 and 1977. */
(function ISG_HDRFOOT() {
  if (window.__isgHF) { return; }
  window.__isgHF = 1;
  var D = document, H = D.documentElement;
  function start() {
    var hd = D.querySelector('.sp-header--sticky'), ft = D.getElementById('page-footer');
    if (!hd || !ft || !hd.parentElement || !window.IntersectionObserver || !window.ResizeObserver) { return; }
    var box = hd.parentElement, on = false, last = -1, st = D.createElement('style');
    st.id = 'isg-hdr-foot-css';
    st.textContent = '@media screen{' +
      'html.isg-hf body{overflow:clip !important}' +
      'html.isg-hf .isg-hf-box{position:absolute !important;top:0 !important;left:0 !important;right:0 !important;height:var(--isg-hf-h) !important}' +
      'html.isg-hf body .isg-hf-box>.sp-header.sp-header--sticky{position:sticky !important;top:0 !important}}';
    D.head.appendChild(st);
    box.classList.add('isg-hf-box');
    function size() {
      if (!on) { return; }
      var h = ft.getBoundingClientRect().top - box.getBoundingClientRect().top;
      if (h !== last) { last = h; H.style.setProperty('--isg-hf-h', h + 'px'); }
    }
    new IntersectionObserver(function (es) {
      on = es[es.length - 1].isIntersecting;
      size();
      H.classList.toggle('isg-hf', on);
      size();
    }, { root: D, rootMargin: '0px 0px 200% 0px' }).observe(ft);
    var ro = new ResizeObserver(size);
    ro.observe(D.body);
    ro.observe(ft);
  }
  if (D.readyState === 'loading') { D.addEventListener('DOMContentLoaded', start); } else { start(); }
})();
/* ISG_HDRNAV (2026-12-25, Alex: "Header nav Buttons jerk around"). The header menu sits still. The space before Search equals
   the space between the buttons. Two scripts used to argue over it: the site bundle set the menu column's left margin and this
   header's own fit cleared it, so the buttons moved up to 35px and back on every timed run. The margin now lives in one style
   rule, which neither can clear, and is worked out before the browser paints. Same day, Alex: About leaves the header menu and
   the ISG logo opens About; it stays in the footer and the phone side menu. Join left with it at 1 PM and came back at 6 PM (Alex). Rollback: remove this block. */
(function(){
  if(window.ISG_HDRNAV){return;}
  window.ISG_HDRNAV=1;
  var st=document.createElement('style'),m=0,ro=null,seen=[];
  st.id='isg-hdr-nav-css';
  var hide='html body .sp-header .spark-menu--horizontal > li.isg-hdr-out{display:none !important}';
  st.textContent=hide;
  document.head.appendChild(st);
  function put(v){
    m=v;
    st.textContent=hide+'@media (min-width:992px){html body .sp-header .isg-hdr-navcol{margin-left:'+v.toFixed(2)+'px !important}}';
  }
  function box(el){var r=document.createRange();r.selectNodeContents(el);return r.getBoundingClientRect();}
  function watch(el){if(ro&&el&&seen.indexOf(el)<0){seen.push(el);ro.observe(el);}}
  /* the written address, not a.pathname: Search is a # link, and on About that reads as /about.
     The home page's menu carries full addresses, so the site name is cut off first */
  function path(a){return (a.getAttribute('href')||'').replace(/^https?:[/][/][^/]+/,'').replace(/[/]+$/,'');}
  function trim(){
    [].forEach.call(document.querySelectorAll('.sp-header .spark-menu--horizontal > li'),function(li){
      var a=li.querySelector('a'),p=a?path(a):'';
      /* added once only: adding a class again counts as a change, and the watcher below would run without end */
      if(p==='/about'&&!li.classList.contains('isg-hdr-out')){li.classList.add('isg-hdr-out');}
    });
  }
  function logo(){
    var b=document.querySelector('.isg-hdr-mark');
    if(!b||b.getAttribute('href')==='/about/'){return;}
    b.setAttribute('href','/about/');
    b.setAttribute('aria-label','About Inter-State Group');
    b.removeAttribute('target');
    b.style.setProperty('cursor','pointer','important');
  }
  /* the bundle cancels every click on the logo (it was a button once); this runs first and lets the link work */
  document.addEventListener('click',function(e){
    if(e.target.closest&&e.target.closest('.isg-hdr-mark')){e.stopPropagation();}
  },true);
  function fit(){
    trim();logo();
    var menu=document.querySelector('.sp-header .isg-hdr-navcol .spark-menu--horizontal'),
        img=document.querySelector('.sp-header img.cb-image'),
        mark=document.querySelector('.isg-hdr-mark .isg-mark'),a,k,i,off;
    if(!menu||!img||!mark){return false;}
    a=[].slice.call(menu.querySelectorAll(':scope > li:not(.isg-hdr-out) > a'));
    watch(img);watch(mark);a.forEach(watch);
    k=menu.closest('.cbl__row-box');watch(k);if(k){[].forEach.call(k.children,watch);}
    if(window.innerWidth<992||a.length<2||!menu.offsetHeight||!img.offsetWidth){return true;}
    for(i=0;i<5;i++){
      k=box(a[0]);
      off=(k.left-img.getBoundingClientRect().right)-(box(a[1]).left-k.right);
      if(Math.abs(off)<0.5){break;}
      put(m-off*(a.length+1)/a.length);
    }
    return true;
  }
  if(window.ResizeObserver){ro=new ResizeObserver(fit);}
  window.addEventListener('resize',fit);
  window.addEventListener('load',fit);
  if(document.fonts&&document.fonts.ready){document.fonts.ready.then(fit);}
  if(!fit()&&window.MutationObserver){
    var mo=new MutationObserver(function(){if(fit()){mo.disconnect();}});
    mo.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
    setTimeout(function(){mo.disconnect();fit();},20000);
  }
})();