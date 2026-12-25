/* ISG_HDRNAV (2026-12-25, Alex: "Header nav Buttons jerk around"). The header menu sits still. The space before Search equals
   the space between the buttons. Two scripts used to argue over it: the site bundle set the menu column's left margin and this
   header's own fit cleared it, so the buttons moved up to 35px and back on every timed run. The margin now lives in one style
   rule, which neither can clear, and is worked out before the browser paints. Rollback: remove this block. */
(function(){
  if(window.ISG_HDRNAV){return;}
  window.ISG_HDRNAV=1;
  var st=document.createElement('style'),m=0,ro=null,seen=[];
  st.id='isg-hdr-nav-css';
  document.head.appendChild(st);
  function put(v){
    m=v;
    st.textContent='@media (min-width:992px){html body .sp-header .isg-hdr-navcol{margin-left:'+v.toFixed(2)+'px !important}}';
  }
  function box(el){var r=document.createRange();r.selectNodeContents(el);return r.getBoundingClientRect();}
  function watch(el){if(ro&&el&&seen.indexOf(el)<0){seen.push(el);ro.observe(el);}}
  function fit(){
    var menu=document.querySelector('.sp-header .isg-hdr-navcol .spark-menu--horizontal'),
        img=document.querySelector('.sp-header img.cb-image'),
        mark=document.querySelector('.isg-hdr-mark .isg-mark'),a,k,i,off;
    if(!menu||!img||!mark){return false;}
    a=[].slice.call(menu.querySelectorAll(':scope > li > a'));
    watch(img);watch(mark);watch(menu.closest('.cbl__row-box'));a.forEach(watch);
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
