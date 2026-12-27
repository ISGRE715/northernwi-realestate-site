
(function(){
  /* Justified text never shows wide word gaps (Alex 12/13 9:20 PM: "I don't ever want it looking like this").
     1. ISG_FITADDR(el): an address block (lines split by <br>) is sized so its widest line fills the width exactly;
        each shorter line is filled by a little extra letter spacing (at most 0.12em), never by stretched word gaps,
        and is left plain when that is not enough.
     2. Phones: a justified paragraph whose word gaps would pass 0.6em on any line is first tightened a little
        (letter spacing down by up to 0.06em) until the gaps fit; only if nothing fits is it set left. Type size is left alone.
     Runs after fonts load and on resize. Backslash-free. Rollback: delete this block. */
  function ls(el){var v=parseFloat(getComputedStyle(el).letterSpacing);return isNaN(v)?0:v;}
  window.ISG_FITADDR=function(el){
    if(!el||!el.isConnected)return;
    var old=el.querySelectorAll('.isg-al'),lines;
    if(old.length)lines=[].map.call(old,function(s){return s.innerHTML;});
    else lines=el.innerHTML.split(/<br ?[/]?>/i);
    el.innerHTML=lines.map(function(t){return '<span class="isg-al" style="display:block;white-space:nowrap;text-align:left;text-align-last:auto">'+t+'</span>';}).join('');
    var sp=[].slice.call(el.querySelectorAll('.isg-al'));
    var er=el.getBoundingClientRect(),pr=el.parentElement.getBoundingClientRect();
    var avail=Math.floor(pr.right-er.left);
    if(avail<60)return;
    var f0=parseFloat(getComputedStyle(el).fontSize)||15;
    /* visible width of a line: its box minus the trailing letter space */
    function vis(s){var r=document.createRange();r.selectNodeContents(s);return r.getBoundingClientRect().width-ls(s);}
    var wmax=Math.max.apply(null,sp.map(vis));if(!(wmax>10))return;
    var f=Math.floor(Math.max(12,Math.min(28,f0*avail/wmax))*100)/100;
    el.style.fontSize=f+'px';
    for(var i=0;i<8;i++){wmax=Math.max.apply(null,sp.map(vis));if(wmax<=avail)break;f=Math.floor((f-0.1)*100)/100;el.style.fontSize=f+'px';}
    var base=ls(el);
    sp.forEach(function(s){
      s.style.letterSpacing='';
      var w=vis(s),n=Math.max(1,(s.textContent||'').length-1),add=(avail-w)/n;
      if(add>0.3&&add<=0.12*f)s.style.letterSpacing=(base+add).toFixed(2)+'px';
    });
  };
  /* phones: paragraphs that would justify with wide gaps are tightened, else set left */
  function badJustify(p){
    var cs=getComputedStyle(p),fs=parseFloat(cs.fontSize)||16;
    var tw=document.createTreeWalker(p,NodeFilter.SHOW_TEXT,null),node,lines={},r=document.createRange();
    while((node=tw.nextNode())){
      var tx=node.nodeValue,re=/[^ ]+/g,m;
      while((m=re.exec(tx))){r.setStart(node,m.index);r.setEnd(node,m.index+m[0].length);
        var rs=r.getClientRects();for(var k=0;k<rs.length;k++){var c=rs[k];if(c.width<1)continue;var key=Math.round(c.top);
          (lines[key]=lines[key]||[]).push([c.left,c.right]);}}
    }
    var keys=Object.keys(lines).map(Number).sort(function(a,b){return a-b;});
    for(var i=0;i<keys.length-1;i++){
      var L=lines[keys[i]].sort(function(a,b){return a[0]-b[0];});if(L.length<2)continue;
      var gaps=0;for(var j=1;j<L.length;j++)gaps=Math.max(gaps,L[j][0]-L[j-1][1]);
      if(gaps>0.6*fs)return true;
    }
    return false;
  }
  function capAll(){
    /* Alex 12/15: paragraphs of one text block share one spacing, never one tight and one loose.
       Each block is checked as a whole: tightened together by at most 0.03em, else the whole block is set left. */
    if(window.innerWidth>=768)return;
    var els=[].filter.call(document.querySelectorAll('main p, .cbl__widget p, .isg-hsb__tx, .isg-wi-intro p, .isg-wi-intro'),function(p){return !p.closest('header,.sp-header,nav');});
    els.forEach(function(p){if(p.hasAttribute('data-isg-jl')){p.style.removeProperty('text-align');p.style.letterSpacing=p.getAttribute('data-isg-jl');p.removeAttribute('data-isg-jl');}});
    var groups=[];
    els.forEach(function(p){
      if(p.querySelector('p'))return;
      if(getComputedStyle(p).textAlign!=='justify'||(p.textContent||'').length<60)return;
      var g=null;for(var i=0;i<groups.length;i++){if(groups[i].k===p.parentNode){g=groups[i];break;}}
      if(!g){g={k:p.parentNode,ps:[]};groups.push(g);}g.ps.push(p);
    });
    groups.forEach(function(g){
      var ps=g.ps;if(!ps.some(badJustify))return;
      ps.forEach(function(p){p.setAttribute('data-isg-jl',p.style.letterSpacing||'');});
      var f0=parseFloat(getComputedStyle(ps[0]).fontSize)||16,l0=ls(ps[0]),ok=false;
      for(var e=1;e<=3&&!ok;e++){ps.forEach(function(p){p.style.setProperty('letter-spacing',(l0-e*0.01*f0).toFixed(2)+'px','important');});if(!ps.some(badJustify))ok=true;}
      if(!ok)ps.forEach(function(p){p.style.letterSpacing=p.getAttribute('data-isg-jl');p.style.setProperty('text-align','left','important');});
    });
  }
  /* Home page on phones (2026-12-26). The phone layout there sets the top text like the paragraph under the search bar and
     places the first screen by their heights, so a change made here moves the first screen. It used to follow on that
     layout's own timer, up to three seconds later, after the page had shown. Now it follows at once, and only when
     something here changed. This block then looks once more, because the layout may have handed the top text a new
     spacing, and it stops as soon as a look changes nothing (three rounds at most; the last word is this block's). */
  var HOME=location.pathname==='/',SEL='main p, .cbl__widget p, .isg-hsb__tx, .isg-wi-intro p, .isg-wi-intro';
  function state(){var s='';[].forEach.call(document.querySelectorAll(SEL),function(p){s+=p.style.letterSpacing+'/'+p.style.textAlign+';';});return s;}
  function home(){if(!HOME||window.innerWidth>=768)return;try{if(window.ISG_HOMEPHONE)window.ISG_HOMEPHONE.lay();}catch(e){}}
  /* The office address in the home page's phone layout is sized by that layout's own function, so this block, the layout and
     the home section all land on the same size. Before, each run here left it a hair different and the next pass put it back. */
  function addr(a){var h=window.ISG_HOMEPHONE;if(HOME&&h&&h.addr&&window.innerWidth<768&&document.documentElement.classList.contains('isg-ph')&&a.closest&&a.closest('.isg-wi.is-home')){h.addr(a);return;}window.ISG_FITADDR(a);}
  function run(){var i,s0;[].forEach.call(document.querySelectorAll('.pvc__ad'),addr);for(i=0;i<3;i++){s0=HOME?state():'';capAll();if(!HOME||state()===s0)return;home();}capAll();}
  var t=0;function soon(){clearTimeout(t);t=setTimeout(run,250);}
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(soon);
  window.addEventListener('load',function(){soon();setTimeout(run,1500);setTimeout(run,4000);});
  var W0=window.innerWidth;window.addEventListener('resize',function(){if(window.innerWidth!==W0){W0=window.innerWidth;soon();}});
  /* The home page's paragraph under the search bar is built by script after the page has loaded, and it is justified only
     once the phone layout is on. The timers above reached it about 1.5 seconds after the load, often after the page had
     shown: it lost a line in view, and the first screen moved (2026-12-26). It is set the moment both are there, and again
     if its typeface arrives later (seen as a change in the width of a test line). Each time: this block, the phone
     layout, this block again, because the top text takes its spacing from that paragraph and is then checked itself. */
  if(HOME){var hn=0,hk='',hc=document.createElement('canvas').getContext('2d'),hi=0;
    var ht=function(){
      var p,c,k;
      if(window.innerWidth>=768||!document.documentElement.classList.contains('isg-ph'))return false;
      p=document.querySelector('.isg-wi.is-home .isg-hp .isg-hsb__tx');if(!p)return false;
      c=getComputedStyle(p);hc.font=c.fontStyle+' '+c.fontWeight+' '+c.fontSize+' '+c.fontFamily;
      k=hc.measureText('Chequamegon Wisconsin 0123').width.toFixed(1)+'/'+p.getBoundingClientRect().width.toFixed(1);
      if(k!==hk){hk=k;run();home();run();}
      return true;
    };
    hi=setInterval(function(){if(++hn>240||window.innerWidth>=768||ht())clearInterval(hi);},50);
    if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',ht);
  }
})();
