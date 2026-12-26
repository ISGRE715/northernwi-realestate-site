/* ISG: fractional and timeshare homes stay off this site (Alex 2026-12-26: "I do not want to market timeshares to my buyers").
   One even test for every listing from every MLS, never a list of addresses: the MLS files it as a timeshare, or its own
   remarks sell a fraction, an interval or weeks of a home. A home that says it is "not a timeshare" stays.
   LSAR rule 18.2.4 and NorthstarMLS rule 12.2(e) allow choosing by an objective test like this.
   For-sale searches only; sold homes are untouched. A timeshare's own page goes to the listing search.
   Goes in the Head box right after isg-county-one. No backslashes. Rollback: delete this block. */
(function(){
  if(window.__isgNoTs)return;window.__isgNoTs=1;
  var NOT=/(not|no|never|isn.?t|non)[ -]+(a |an |just a )?(timeshares?|time[ -]shares?|fractional)( ownership)?([, ]+(or|and|nor) (a )?(timeshares?|time[ -]shares?|fractional)( ownership)?)?/g;
  var IS=/(^|[^a-z-])time[ -]?shares?([^a-z]|$)|fractional(ly)?[ -]+(owner|owned|interest|vacation|deed)|interval[ -]+owner|1[/][0-9]+(th)?[ -]+(fractional|deeded)/;
  var WEEKS=/[0-9]+ weeks? (of use|of ownership|per year|each year|every year|a year|annually)/,PART=/(^|[^a-z])shares?([^a-z]|$)|1[/][0-9]+|ownership/;
  /* quick look at the raw answer, so an answer with nothing to drop is never parsed */
  var HINT=/time[ -]?share|fractional|interval|1[/][0-9]+(th)?[ -]+deeded|weeks? (of|per|each|every|a|annually)/i;
  var KEY='isgNoTs',ids={};
  try{(JSON.parse(localStorage.getItem(KEY))||[]).forEach(function(i){ids[i]=1;});}catch(e){}

  function test(l){
    if(!l||typeof l!=='object')return false;
    if(/time[ -]?share|fractional|interval/i.test([l.propertyType,l.secondaryType,l.primaryType].join(' ')))return true;
    var t=String(l.detailsDescribe||'').toLowerCase().replace(/<[^>]*>/g,' ').replace(/[^!-~]+/g,' ').replace(NOT,' ');
    return IS.test(t)||(WEEKS.test(t)&&PART.test(t));
  }
  window.isgIsTimeshare=test;

  function learn(id){
    if(!id||ids[id])return;ids[id]=1;
    try{localStorage.setItem(KEY,JSON.stringify(Object.keys(ids).slice(-200)));}catch(e){}
  }
  function known(t){return Object.keys(ids).some(function(i){return t.indexOf(i)>=0;});}
  function isSold(l){return /sold|closed/i.test(l.listingStatus||'');}
  function drop(l){
    if(!l||typeof l!=='object'||Array.isArray(l)||!l.id||isSold(l))return false;
    if(typeof l.detailsDescribe==='string'&&l.detailsDescribe){
      if(test(l)){learn(l.id);return true;}
      delete ids[l.id];return false;   /* the remarks changed: it is a whole home now */
    }
    if(test(l)){learn(l.id);return true;}
    return !!ids[l.id];
  }
  /* take them out of every list inside an answer; gone collects their ids */
  function sweep(x,gone){
    if(!x||typeof x!=='object')return;
    if(Array.isArray(x)){
      for(var i=x.length-1;i>=0;i--){if(drop(x[i])){gone[x[i].id]=1;x.splice(i,1);}else sweep(x[i],gone);}
      return;
    }
    Object.keys(x).forEach(function(k){sweep(x[k],gone);});
  }
  /* the search answer also carries ready-made cards as text */
  function cards(h,gone){
    var b=document.implementation.createHTMLDocument('').createElement('div'),hit=false;b.innerHTML=h;
    [].forEach.call(b.querySelectorAll('[house-id]'),function(c){if(gone[c.getAttribute('house-id')]){c.remove();hit=true;}});
    return hit?b.innerHTML:h;
  }
  function own(l){return l&&l.id&&location.pathname.indexOf('/listing-detail/'+l.id)===0;}
  function clean(t){
    if(typeof t!=='string'||!(HINT.test(t)||known(t)))return t;
    try{
      var j=JSON.parse(t),d=j&&j.data,gone={},n;
      if(d&&own(d.info)&&!isSold(d.info)&&test(d.info)){learn(d.info.id);location.replace('/listing/');return t;}
      sweep(j,gone);n=Object.keys(gone).length;if(!n)return t;
      if(d&&typeof d.html==='string')d.html=cards(d.html,gone);
      if(d&&d.listings)['counts','currentCount'].forEach(function(k){if(typeof d[k]==='number')d[k]=Math.max(d.listings.length,d[k]-n);});
      soon();
      return JSON.stringify(j);
    }catch(e){return t;}
  }

  /* cards the server put in the page itself */
  function page(){
    if(!Object.keys(ids).length)return;
    [].forEach.call(document.querySelectorAll('.cbw-slider__slide a[href*="/listing-detail/"]'),function(a){
      var m=a.getAttribute('href').match(/listing-detail[/]([0-9]+)/);if(!m||!ids[m[1]])return;
      var s=a.closest('.slick-slide'),box=a.closest('.slick-initialized'),n=s?Number(s.getAttribute('data-slick-index')):NaN;
      if(box&&window.jQuery){if(!s.classList.contains('slick-cloned')&&isFinite(n))jQuery(box).slick('slickRemove',n);}
      else a.closest('.cbw-slider__slide').remove();
    });
  }
  var due=0;
  function soon(){if(due)return;due=setTimeout(function(){due=0;page();},0);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',page);else page();
  window.addEventListener('load',page);

  function ours(u){return String(u).indexOf('lofty_idx')>0;}
  function soldAsk(s){return typeof s==='string'&&s.indexOf('sold-listing')>=0;}
  var X=XMLHttpRequest.prototype,open=X.open,send=X.send;
  function get(k){return Object.getOwnPropertyDescriptor(X,k).get;}
  var gt=get('responseText'),gr=get('response');
  X.open=function(m,u){
    if(ours(u)&&!soldAsk(String(u))){
      var x=this,raw,out;
      x.__isgSold=false;
      var once=function(t){if(x.__isgSold)return t;if(t!==raw){raw=t;out=clean(t);}return out;};
      /* another block may already read this answer its own way: go through it */
      var pt=Object.getOwnPropertyDescriptor(x,'responseText'),pr=Object.getOwnPropertyDescriptor(x,'response');
      pt=pt&&!pt.get.__isgTs?pt.get:gt;pr=pr&&!pr.get.__isgTs?pr.get:gr;
      var g1=function(){var t=pt.call(x);return x.readyState===4?once(t):t;};
      var js,jo;
      var g2=function(){
        var r=pr.call(x);if(x.readyState!==4||!r)return r;
        if(typeof r==='string')return once(r);
        if(x.responseType!=='json'||x.__isgSold)return r;
        if(js!==r){js=r;var a=JSON.stringify(r),b=clean(a);jo=a===b?r:JSON.parse(b);}
        return jo;
      };
      g1.__isgTs=g2.__isgTs=1;
      Object.defineProperty(x,'responseText',{configurable:true,get:g1});
      Object.defineProperty(x,'response',{configurable:true,get:g2});
    }
    return open.apply(this,arguments);
  };
  X.send=function(b){if(b&&soldAsk(typeof b==='string'?b:b instanceof URLSearchParams?b.toString():b instanceof FormData?String(b.get('listingType')):''))this.__isgSold=true;return send.apply(this,arguments);};
  if(window.fetch){var f=window.fetch;window.fetch=function(i,n){
    var u=typeof i==='string'?i:(i&&(i.url||i.href))||'',p=f.apply(this,arguments);
    if(!ours(u)||soldAsk(u)||(n&&n.body&&soldAsk(String(n.body))))return p;
    return p.then(function(r){
      if(!r.ok)return r;
      return r.clone().text().then(function(t){var c=clean(t);return c===t?r:new Response(c,{status:r.status,statusText:r.statusText,headers:r.headers});},function(){return r;});
    });
  };}
})();
