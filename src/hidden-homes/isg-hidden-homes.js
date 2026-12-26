/* ISG: homes kept off this site, one list of even tests for every listing from every MLS, never a list of addresses.
   Alex 2026-12-26: "I do not want to market timeshares to my buyers"; mobile homes only at $200,000 and up, and no homes
   on rented lots at any price ("1: sure").
   t  timeshare or fractional: by the MLS type, or by remarks that sell a fraction, an interval or weeks of a home.
   p  type Mobile Home priced under $200,000. Judged again in every answer, so a price change shows or hides it by itself.
   l  rented lot: the MLS ownership says so, or the remarks do. Outside the Mobile Home type the remarks count only when the
      listing has no land of its own; land and commercial listings are never judged by remarks.
   LSAR rule 18.2.4, GNMLS rule 18.2.4 and NorthstarMLS rule 12.2(e) allow choosing by objective tests like these.
   For-sale searches only; sold homes are untouched. A hidden home's own page goes to the listing search.
   Head box right after isg-county-one, in the place of the timeshare-only version. No backslashes. Rollback: that version. */
(function(){
  if(window.__isgNoTs)return;window.__isgNoTs=1;
  var NOT=/(not|no|never|isn.?t|non)[ -]+(a |an |just a )?(timeshares?|time[ -]shares?|fractional)( ownership)?([, ]+(or|and|nor) (a )?(timeshares?|time[ -]shares?|fractional)( ownership)?)?/g;
  var IS=/(^|[^a-z-])time[ -]?shares?([^a-z]|$)|fractional(ly)?[ -]+(owner|owned|interest|vacation|deed)|interval[ -]+owner|1[/][0-9]+(th)?[ -]+(fractional|deeded)/;
  var WEEKS=/[0-9]+ weeks? (of use|of ownership|per year|each year|every year|a year|annually)/,PART=/(^|[^a-z])shares?([^a-z]|$)|1[/][0-9]+|ownership/;
  /* quick look at the raw answer, so an answer with nothing to drop is never parsed */
  var FLOOR=200000,MOBILE=/^(mobile|manufactured)( home)?$/i;
  var LOTNOT=/(no|not on|not a|without|never|why)[ -]+(a |any |more |pay |paying |monthly )*(lot|land|site|space|ground)?[ -]*(rent|rental|leased|lease|rented)([ -]+(lot|land|site|fees?))?/g;
  var LOT=/(^|[^a-z-])(lot[ -]+(rent|lease|rental)([^a-z]|$)|(site|space|pad)[ -]+(rent|lease)([^a-z]|$)|(leased|rented|rental)[ -]+(lot|land|site|pad)([^a-z]|$)|land[ -]+(lease|rent)([^a-z]|$))/;
  var OWNLOT=/lot rental|(leased|rented) (land|lot)|(land|lot|ground) lease/i;
  var HINT=/mobile home|manufactured|lot rental|(lot|site|space|pad|land|ground)[ -]+(rent|lease)|(leased|rented|rental)[ -]+(lot|land|site|pad)|time[ -]?share|fractional|interval|1[/][0-9]+(th)?[ -]+deeded|weeks? (of|per|each|every|a|annually)/i;
  var KEY='isgHide',ids={};   /* id: why, remembered for answers that carry less */
  try{ids=JSON.parse(localStorage.getItem(KEY))||{};localStorage.removeItem('isgNoTs');}catch(e){}

  function words(l){return String(l.detailsDescribe||'').toLowerCase().replace(/<[^>]*>/g,' ').replace(/[^!-~]+/g,' ');}
  function share(l){
    if(/time[ -]?share|fractional|interval/i.test([l.propertyType,l.secondaryType,l.primaryType].join(' ')))return true;
    var t=words(l).replace(NOT,' ');
    return IS.test(t)||(WEEKS.test(t)&&PART.test(t));
  }
  function money(v){return typeof v==='number'?v:Number(String(v||'').replace(/[^0-9.]/g,''))||0;}
  /* some homes carry two types in one, such as Mobile Home, Single Family Home */
  function mobile(l){return String(l.propertyType||'').split(',').some(function(t){return MOBILE.test(t.trim());});}
  function cheap(l){var p=money(l.price);return mobile(l)&&p>0&&p<FLOOR;}
  function rented(l){
    if(OWNLOT.test(l.ownerShip||''))return true;
    if(!l.propertyType||/land|commercial|business|farm/i.test(l.propertyType))return false;
    if(!mobile(l)&&money(l.lotSize)>0)return false;
    return LOT.test(words(l).replace(LOTNOT,' '));
  }
  function why(l){return !l||typeof l!=='object'?'':share(l)?'t':rented(l)?'l':cheap(l)?'p':'';}
  window.isgHidden=why;
  window.isgIsTimeshare=function(l){return why(l)==='t';};

  function save(){try{
    var k=Object.keys(ids),o={};k.slice(-400).forEach(function(i){o[i]=ids[i];});localStorage.setItem(KEY,JSON.stringify(o));
  }catch(e){}}
  function learn(id,w){if(id&&ids[id]!==w){ids[id]=w;save();}}
  function forget(id){if(ids[id]){delete ids[id];save();}}
  function known(t){return Object.keys(ids).some(function(i){return t.indexOf(i)>=0;});}
  function isSold(l){return /sold|closed/i.test(l.listingStatus||'');}
  function drop(l){
    if(!l||typeof l!=='object'||Array.isArray(l)||!l.id||isSold(l))return false;
    var w=why(l),was=ids[l.id];
    if(w){if(was!=='l'||w!=='p')learn(l.id,w);return true;}
    if(!was)return false;
    /* hidden before, not by this answer: let it back only if the answer carries what hid it */
    if(was==='t'?!!l.detailsDescribe:was==='p'?!!l.propertyType&&money(l.price)>0:!!l.ownerShip){forget(l.id);return false;}
    return true;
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
      if(d&&own(d.info)&&!isSold(d.info)&&why(d.info)){learn(d.info.id,why(d.info));location.replace('/listing/');return t;}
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
      var s=a.closest('.slick-slide'),box=a.closest('.slick-initialized');
      /* a grid keeps several homes in one slide: take out the one home, never the slide */
      if(box&&s&&s.querySelectorAll('.cbw-slider__slide').length<2){if(window.isgDropSlide&&!s.classList.contains('slick-cloned'))window.isgDropSlide(box,s);}
      else a.closest('.cbw-slider__slide').remove();
    });
  }
  var due=0;
  function soon(){if(due)return;due=setTimeout(function(){due=0;page();},0);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',page);else page();
  window.addEventListener('load',page);
  /* the carousel part sits in the Body box (isg-hidden-slides) and runs this pass again when it arrives */
  window.isgHidden.again=page;

  /* a search for mobile homes alone asks from the floor up, so its count and pages are right */
  function floor(u){
    if(typeof u!=='string'||!ours(u)||soldAsk(u)||u.indexOf('condition=')<0)return u;
    return u.split('&').map(function(part){
      if(part.indexOf('condition=')!==0)return part;
      try{
        var c=JSON.parse(decodeURIComponent(part.slice(10).split('+').join('%20'))),t=c.propertyType,p=String(c.price||',').split(',');
        if(!Array.isArray(t)||t.length!==1||!MOBILE.test(t[0])||Number(p[0])>=FLOOR||(Number(p[1])&&Number(p[1])<FLOOR))return part;
        c.price=FLOOR+','+(p[1]||'');
        return 'condition='+encodeURIComponent(JSON.stringify(c));
      }catch(e){return part;}
    }).join('&');
  }
  function ours(u){return String(u).indexOf('lofty_idx')>0;}
  function soldAsk(s){return typeof s==='string'&&s.indexOf('sold-listing')>=0;}
  var X=XMLHttpRequest.prototype,open=X.open,send=X.send;
  function get(k){return Object.getOwnPropertyDescriptor(X,k).get;}
  var gt=get('responseText'),gr=get('response');
  X.open=function(m,u){
    var args=[].slice.call(arguments);args[1]=floor(u);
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
    return open.apply(this,args);
  };
  X.send=function(b){if(b&&soldAsk(typeof b==='string'?b:b instanceof URLSearchParams?b.toString():b instanceof FormData?String(b.get('listingType')):''))this.__isgSold=true;return send.apply(this,arguments);};
  if(window.fetch){var f=window.fetch;window.fetch=function(i,n){
    var u=typeof i==='string'?i:(i&&(i.url||i.href))||'',a=[].slice.call(arguments);if(typeof i==='string')a[0]=floor(i);var p=f.apply(this,a);
    if(!ours(u)||soldAsk(u)||(n&&n.body&&soldAsk(String(n.body))))return p;
    return p.then(function(r){
      if(!r.ok)return r;
      return r.clone().text().then(function(t){var c=clean(t);return c===t?r:new Response(c,{status:r.status,statusText:r.statusText,headers:r.headers});},function(){return r;});
    });
  };}
})();
