(function(){
  var p=location.pathname;
  if(p!=='/wi/'&&p!=='/wi')return;
  var W=0,busy=false,de=document.documentElement;
  var GAPS=[[22,24,18,12,12],[16,18,14,10,10],[12,14,12,8,8]];
  function q(s){return document.querySelector(s);}
  function setv(h,c){
    var n=['fs','lh','tm','gap','sp','pg','cp'];
    for(var i=0;i<n.length;i++)h.style.setProperty('--isg-'+n[i],i===1?String(c[i]):c[i]+'px');
  }
  function clearNotch(){
    var o=document.querySelectorAll('.isg-tabsp');
    for(var i=0;i<o.length;i++)o[i].parentNode.removeChild(o[i]);
  }
  function notch(){
    clearNotch();
    var t=q('a.isg-ham'),it=q('.isg-wi-head .isg-wi-intro');
    if(!t||!it)return;
    var tb=t.getBoundingClientRect(),ib=it.getBoundingClientRect();
    if(!tb.height||tb.left>=ib.right)return;
    var y=tb.top+window.scrollY,ps=it.querySelectorAll('p');
    for(var j=0;j<ps.length;j++){
      var pb=ps[j].getBoundingClientRect(),pt=pb.top+window.scrollY,pe=pt+pb.height;
      if(y+tb.height<pt||y>pe)continue;
      var a=document.createElement('span'),b=document.createElement('span');
      a.className='isg-tabsp';b.className='isg-tabsp';
      a.style.height=Math.max(0,y-pt-4)+'px';
      b.style.height=(tb.height+8)+'px';b.style.width=Math.ceil(ib.right-tb.left+6)+'px';
      ps[j].insertBefore(b,ps[j].firstChild);ps[j].insertBefore(a,b);
      if(y>=pt)break;
    }
  }
  function cue(st){
    if(st.querySelector('.isg-fold-cue'))return;
    var c=document.createElement('span');c.className='isg-fold-cue';c.setAttribute('aria-hidden','true');
    c.innerHTML='<svg viewBox="0 0 18 9" fill="none" stroke="#000" stroke-width="1.5"><path d="M1 1l8 7 8-7"/></svg>';
    st.appendChild(c);
  }
  function fit(force){
    if(busy)return;
    var h=q('.isg-wi-head'),st=q('.isg-wi-head__stats');
    if(!h||!st||!st.querySelector('.isg-statx'))return;
    if(window.innerWidth>767){h.classList.remove('isg-fold','isg-fold--fit');clearNotch();W=0;return;}
    if(!force&&W===window.innerWidth)return;
    busy=true;W=window.innerWidth;
    var H=Math.round(Math.min(window.innerHeight,(window.visualViewport&&window.visualViewport.height)||1e9));
    var y0=window.scrollY,pick=null,i,g,fs,free;
    h.classList.add('isg-fold','isg-fold--fit');cue(st);
    function tryc(c){setv(h,c);notch();return H-(st.getBoundingClientRect().bottom+y0);}
    for(g=0;g<GAPS.length&&!pick;g++){
      for(fs=18;fs>=14.5;fs-=0.25){
        var c=[fs,1.5].concat(GAPS[g]);free=tryc(c);
        if(free>=0){pick=c;break;}
        if(g===0&&fs<=16)break;
      }
    }
    if(pick){
      for(var lh=1.52;lh<=1.6001;lh+=0.02){var c2=pick.slice();c2[1]=Math.round(lh*100)/100;var f2=tryc(c2);if(f2>=0){pick=c2;free=f2;}else break;}
      free=tryc(pick);
      pick[2]+=free/2;pick[3]+=free/2;free=tryc(pick);
      if(Math.abs(free)>0.4){pick[3]+=free;tryc(pick);}
    }else{
      h.classList.remove('isg-fold--fit');setv(h,[16,1.5].concat(GAPS[0]));notch();
    }
    HH=window.innerHeight;
    busy=false;
  }
  window.ISG_WIFOLD=fit;
  // 2026-12-22 (Alex: big empty band under the text on his phone): the fit ran before the web font or the final screen height,
  // so the text later shrank and the spare room was left as a gap. Refit when the text box or the screen height changes while at the top.
  var HH=0,rt=null;
  function refit(){if(window.scrollY>8||window.innerWidth>767)return;clearTimeout(rt);rt=setTimeout(function(){fit(true);},120);}
  if(document.fonts){if(document.fonts.ready)document.fonts.ready.then(refit);if(document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',refit);}
  function room(){var st=q('.isg-wi-head__stats');if(!st||!W)return;var b=st.getBoundingClientRect().bottom+window.scrollY,H=Math.round(Math.min(window.innerHeight,(window.visualViewport&&window.visualViewport.height)||1e9));if(Math.abs(H-b)>3)refit();}
  if(window.ResizeObserver){var ro=0,roi=setInterval(function(){var it=q('.isg-wi-head .isg-wi-intro'),hd=q('.isg-wi-head');if(it&&hd&&!ro){ro=new ResizeObserver(function(){if(!busy)room();});ro.observe(it);ro.observe(hd);clearInterval(roi);}},300);setTimeout(function(){clearInterval(roi);},15000);}
  window.addEventListener('load',function(){setTimeout(room,300);});[2500,5000,9000].forEach(function(t){setTimeout(room,t);});
  function cards(){
    var m=q('.isg-wi'),box=m&&m.querySelector('.isg-wibox');
    if(!box||m.__cards)return;
    if(!(window.matchMedia&&window.matchMedia('(hover: none), (pointer: coarse)').matches))return;
    m.__cards=1;
    var go=null,goT=0,pend=0,ptm=0,hid=0;
    function fits(g){var nm=g.textContent.replace(/^(Open|View) /,'').replace(/ County$/,'');return nm&&box.textContent.indexOf(nm)>=0;}
    new MutationObserver(function(){
      var all=box.querySelectorAll('.isg-wibox__go'),now=Date.now(),i;
      for(i=0;i<all.length;i++){if(all[i].textContent.indexOf('Open ')===0)all[i].textContent='View '+all[i].textContent.slice(5);}
      if(all.length){var cur=all[all.length-1];for(i=0;i<all.length-1;i++)all[i].parentNode.removeChild(all[i]);if(cur!==go){go=cur;goT=now;}return;}
      if(go&&now-goT<1200&&box.classList.contains('is-on')&&fits(go))box.appendChild(go);
    }).observe(box,{childList:true});
    function hide(){
      hid=1;box.style.transition='none';box.style.opacity='0';
      if(window.ISG&&ISG.wiHook)ISG.wiHook(null);
    }
    window.addEventListener('pointerdown',function(e){
      if(e.pointerType!=='touch'||e.isgRe||!e.target.closest)return;
      if(!e.target.closest('.isg-wi')||e.target.closest('.isg-wibox'))return;
      if(pend){clearTimeout(ptm);pend=0;e.stopImmediatePropagation();hide();return;}
      if(!box.classList.contains('is-on'))return;
      e.stopImmediatePropagation();
      var tg=e.target,x=e.clientX,y=e.clientY,id=e.pointerId;
      pend=1;
      ptm=setTimeout(function(){pend=0;var ev=new PointerEvent('pointerdown',{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerType:'touch',isPrimary:true,pointerId:id});ev.isgRe=1;tg.dispatchEvent(ev);},140);
    },true);
    m.addEventListener('touchstart',function(e){if(!e.isgCz&&e.touches&&e.touches.length>1&&box.classList.contains('is-on'))hide();},{passive:true,capture:true});
    window.addEventListener('touchend',function(e){
      if(hid&&(!e.touches||!e.touches.length))setTimeout(function(){hid=0;box.style.transition='';box.style.opacity='';},350);
    },{passive:true});
  }
  var pn=0,piv=setInterval(function(){cards();if(q('.isg-wi .isg-wibox')||++pn>40)clearInterval(piv);},500);
  function ready(){return de.classList.contains('isg-ready');}
  function sc(){de.classList.toggle('isg-scrolled',window.scrollY>8);}
  window.addEventListener('scroll',sc,{passive:true});
  window.addEventListener('resize',function(){if(HH&&Math.abs(window.innerHeight-HH)>2&&window.innerWidth===W)refit();else fit(false);});
  var n=0,iv=setInterval(function(){if(ready()||++n>16){clearInterval(iv);return;}fit(true);},250);
  var so=new MutationObserver(function(){var st=q('.isg-wi-head__stats');if(st&&st.querySelector('.isg-statx')){so.disconnect();fit(true);}});
  so.observe(de,{childList:true,subtree:true});
  setTimeout(function(){so.disconnect();},15000);
  if(ready())fit(true);
  else{
    var mo=new MutationObserver(function(){if(ready()){mo.disconnect();fit(true);}});
    mo.observe(de,{attributes:true,attributeFilter:['class']});
  }
  document.addEventListener('DOMContentLoaded',function(){if(!ready())fit(true);});
})();