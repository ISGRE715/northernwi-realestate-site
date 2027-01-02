/* search suggestions (Alex 2026-11-19): Wisconsin results only; the list spans the grey bar, white, no frame, type set like the bar */
  (function(){
    var CSSX='body.isgpv4 .isg-wi.is-home .isg-hx__row .isg-hx__l{border:0!important;border-radius:0!important;background:#ffffff!important;box-shadow:0 14px 30px rgba(12,15,36,.16)!important;padding:6px 0 10px!important;max-height:420px!important;scrollbar-width:thin;scrollbar-color:#c9cbd2 transparent}'+
      'body.isgpv4 .isg-wi.is-home .isg-hx__l a{display:block!important;padding:9px 18px!important;font:400 18px/1.35 Roboto,Arial,sans-serif!important;color:#0c0f24!important;letter-spacing:.2px;cursor:pointer;background:transparent}'+
      'body.isgpv4 .isg-wi.is-home .isg-hx__l a:hover,body.isgpv4 .isg-wi.is-home .isg-hx__l a.is-on,body.isgpv4 .isg-wi.is-home .isg-hx__l a:focus{background:#eeeeee!important}'+
      'body.isgpv4 .isg-wi.is-home .isg-hx__l a.isg-hx__kw{font-weight:500!important}'+
      'body.isgpv4 .isg-wi.is-home .isg-hx__l h6{margin:0!important;padding:16px 18px 6px!important;font:600 12px/1 Manrope,sans-serif!important;letter-spacing:.16em!important;text-transform:uppercase;color:#6b6f7d!important}'+
      'body.isgpv4 .isg-wi.is-home .isg-hx__l::-webkit-scrollbar{width:8px}body.isgpv4 .isg-wi.is-home .isg-hx__l::-webkit-scrollbar-thumb{background:#c9cbd2}';
    var st=document.createElement('style');st.id='isgpv4-sugg';st.textContent=CSSX;document.head.appendChild(st);
    function tidy(l){var busy=l.__busy;if(busy)return;l.__busy=1;
      [].forEach.call(l.querySelectorAll('a'),function(a){if(a.classList.contains('isg-hx__kw'))return;var t=(a.textContent||'').trim();if(!/, *WI( +[0-9]{5}(-[0-9]{4})?)?$/i.test(t))a.remove();/* addresses end in the zip (Peterson Hill Rd was dropped, Alex 2026-11-19) */});
      [].forEach.call(l.querySelectorAll('h6'),function(h){var n=h.nextElementSibling;if(!n||n.tagName!=='A')h.remove();});
      var row=document.querySelector('.isg-wi.is-home .isg-hx__row'),inp=row&&row.querySelector('input'),f=l.offsetParent;
      if(row&&inp&&f){var rr=row.getBoundingClientRect(),fr=f.getBoundingClientRect(),pad=Math.round(inp.getBoundingClientRect().left-rr.left);
        l.style.setProperty('left',Math.round(rr.left-fr.left)+'px','important');l.style.setProperty('width',Math.round(rr.width)+'px','important');l.style.setProperty('top',Math.round(rr.bottom-fr.top)+'px','important');
        [].forEach.call(l.querySelectorAll('a,h6'),function(e){e.style.setProperty('padding-left',pad+'px','important');});}
      l.__busy=0;}
    var mo=new MutationObserver(function(){var l=document.querySelector('.isg-wi.is-home .isg-hx__l');if(l)tidy(l);});
    /* an address picked from the list opens its listing page when exactly one listing matches; otherwise the search page (Alex 2026-11-19) */
    function isAddr(a){var e=a.previousElementSibling;while(e&&e.tagName!=='H6')e=e.previousElementSibling;return !!(e&&/address/i.test(e.textContent||''));}
    function goAddr(a){var full=(a.textContent||'').trim(),street=full.split(',')[0],cond=JSON.stringify({location:{streetAddress:[full]}});
      var srch='/listing/?condition='+encodeURIComponent(cond)+'&address='+encodeURIComponent(street)+'&pageKey=search&pageSize=12&currPage=1&listingSort=RELEVANCE&hideMap=0&zoom=18';
      var q=new URLSearchParams({action:'lofty_idx_api',path:'/search/realTimeListings',mobile:'false',listingSort:'RELEVANCE',condition:cond,timezone:'GMT-0600'});
      fetch('/wp-admin/admin-ajax.php?'+q.toString()).then(function(r){return r.json();}).then(function(j){var L=(j&&j.data&&j.data.listings)||[];var low=full.toLowerCase(),M=L.filter(function(x){return x.detailUrl&&String(x.address||'').trim()===full;});if(!M.length)M=L.filter(function(x){return x.detailUrl&&String(x.address||'').trim().toLowerCase()===low;});if(!M.length&&L.length===1&&L[0].detailUrl)M=L;var one=M.filter(function(x){return x.listingStatus==='Active';})[0]||M[0];location.href=one?one.detailUrl:srch;}).catch(function(){location.href=srch;});}
    function hit(e){var a=e.target&&e.target.closest&&e.target.closest('.isg-wi.is-home .isg-hx__l a');if(!a||a.classList.contains('isg-hx__kw')||!isAddr(a))return;e.preventDefault();e.stopImmediatePropagation();if(e.type==='click')goAddr(a);}
    ['mousedown','mouseup','click','touchend'].forEach(function(t){document.addEventListener(t,function(e){hit(e);if(t==='touchend'){var a=e.target&&e.target.closest&&e.target.closest('.isg-wi.is-home .isg-hx__l a');if(a&&!a.classList.contains('isg-hx__kw')&&isAddr(a))goAddr(a);}},true);});
    document.addEventListener('keydown',function(e){if(e.key!=='Enter')return;var a=document.querySelector('.isg-wi.is-home .isg-hx__l a.is-on,.isg-wi.is-home .isg-hx__l a.on');if(!a||a.classList.contains('isg-hx__kw')||!isAddr(a))return;e.preventDefault();e.stopImmediatePropagation();goAddr(a);},true);
    var tw0=setInterval(function(){var row=document.querySelector('.isg-wi.is-home .isg-hx__row');if(row){clearInterval(tw0);mo.observe(row,{childList:true,subtree:true});}},250);
  })();
