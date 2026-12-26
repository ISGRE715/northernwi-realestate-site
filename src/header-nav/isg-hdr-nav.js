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
  /* Hover (Alex 2026-12-26: "Go for it. Looks good"): words turn brand blue and an underline draws in from the left. On Search the
     underline goes to its options, not the word. On the home page's navy the words stay white (that header's own rule) and the
     underline is white, because the blue cannot be read there. Source: isg-hdr-hover.css. @R and @S stand for the menu's items */
  var hv=document.createElement('style');
  hv.id='isg-hdr-hover-css';
  hv.textContent=[
    '@media (hover:hover) and (min-width:992px){ @R > a, @R > .sub-menu a{background-image:linear-gradient(currentColor,currentColor);background-repeat:no-repeat;background-size:0 2px;background-position:0 calc(100% - 16px);transition:color .2s ease,background-size .28s ease}',
    '@R > .sub-menu a{width:fit-content;background-origin:content-box;background-position:0 100%}',
    '@R:not(.menu-item-has-children) > a:hover, @R:not(.menu-item-has-children) > a:focus-visible, @R > .sub-menu a:hover, @R > .sub-menu a:focus-visible{background-size:100% 2px}',
    '@S:hover > a, @S > a:focus-visible, @R > .sub-menu a:hover, @R > .sub-menu a:focus-visible{color:#283362;background-color:transparent}',
    '}',
    '@media (prefers-reduced-motion:reduce){ html body .sp-header .spark-menu--horizontal a{transition:none}',
    '}'
  ].join('').split('@R').join('html body .sp-header .spark-menu--horizontal > li').split('@S').join('html body .sp-header--standard .spark-menu--horizontal > li');
  document.head.appendChild(hv);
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
