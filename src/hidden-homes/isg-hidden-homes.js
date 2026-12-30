/* ISG: homes kept off this site, one list of even tests for every listing from every MLS, never a list of addresses.
   Alex 2026-12-26: "I do not want to market timeshares to my buyers"; mobile homes only at $200,000 and up, and no homes
   on rented lots at any price ("1: sure").
   t  timeshare or fractional: by the MLS type, or by remarks that sell a fraction, an interval or weeks of a home.
   p  type Mobile Home priced under $200,000. Judged again in every answer, so a price change shows or hides it by itself.
   l  rented lot: the MLS ownership says so, or the remarks do. Outside the Mobile Home type the remarks count only when the
      listing has no land of its own; land and commercial listings are never judged by remarks.
   r  lease: purchase type For Rent, or a Lease type. Shown only when the search itself asks for rentals.
   Northwest Wisconsin MLS files mobile homes as houses. Its Dwelling Type tells, and the search
   answers leave it out. stats/home-types.json has it for every home of that MLS, read from Lofty's CRM search by a run, never
   kept by hand (Alex 2026-12-29: "fixed list is unacceptable"). Homes newer than the file are asked for here, a few at a time.
   It also joins two names with a ~, which is shown as a comma (people) or a dash (offices), sold homes included.
   LSAR rule 18.2.4, GNMLS rule 18.2.4 and NorthstarMLS rule 12.2(e) allow choosing by objective tests like these.
   For-sale searches only; sold homes are untouched. A hidden home's own page goes to the listing search.
   Head box right after isg-county-one, in the place of the timeshare-only version. No backslashes. Rollback: that version. */
(function(){
  if(window.__isgNoTs)return;window.__isgNoTs=1;
  var NOT=/(not|no|never|isn.?t|non)[ -]+(a |an |just a )?(timeshares?|time[ -]shares?|fractional)( ownership)?([, ]+(or|and|nor) (a )?(timeshares?|time[ -]shares?|fractional)( ownership)?)?/g;
  var IS=/(^|[^a-z-])time[ -]?shares?([^a-z]|$)|fractional(ly)?[ -]+(owner|owned|interest|vacation|deed)|interval[ -]+owner|1[/][0-9]+(th)?[ -]+(fractional|deeded)/;
  var WEEKS=/[0-9]+ weeks? (of use|of ownership|per year|each year|every year|a year|annually)/,PART=/(^|[^a-z])shares?([^a-z]|$)|1[/][0-9]+|ownership/;
  /* quick look at the raw answer, so an answer with nothing to drop is never parsed */
  var FLOOR=200000,MOBILE=/^(mobile|manufactured)( (home|house))?$/i;
  var MADE={},READ=Infinity,TYPES='https://raw.githubusercontent.com/ISGRE715/northernwi-realestate-site/claude/project-thread-29g67e/stats/home-types.json';   /* READ: the newest id in the file */
  var LOTNOT=/(no|not on|not a|without|never|why)[ -]+(a |any |more |pay |paying |monthly )*(lot|land|site|space|ground)?[ -]*(rent|rental|leased|lease|rented)([ -]+(lot|land|site|fees?))?/g;
  var LOT=/(^|[^a-z-])(lot[ -]+(rent|lease|rental)([^a-z]|$)|(site|space|pad)[ -]+(rent|lease)([^a-z]|$)|(leased|rented|rental)[ -]+(lot|land|site|pad)([^a-z]|$)|land[ -]+(lease|rent)([^a-z]|$))/;
  var OWNLOT=/lot rental|(leased|rented) (land|lot)|(land|lot|ground) lease/i;
  var RENT=/"purchaseType":"For Rent"|"primaryType":"[^"]*Lease/i;
  var HINT=/mobile home|manufactured|lot rental|(lot|site|space|pad|land|ground)[ -]+(rent|lease)|(leased|rented|rental)[ -]+(lot|land|site|pad)|time[ -]?share|fractional|interval|1[/][0-9]+(th)?[ -]+deeded|weeks? (of|per|each|every|a|annually)/i;
  var KEY='isgHide',ids={};   /* id: why, remembered for answers that carry less */
  try{ids=JSON.parse(localStorage.getItem(KEY))||{};localStorage.removeItem('isgNoTs');}catch(e){}

  /* the types: last visit's copy at once, a fresh one each hour. With no copy yet, a for-sale search waits for it, 1.5 s at most */
  var ready=false,wait=[];
  function take(o){
    if(!o||!Array.isArray(o.mobile)||!(o.newest>0))return false;
    MADE={};o.mobile.forEach(function(i){MADE[i]=1;});READ=o.newest;return true;
  }
  function go(){if(ready)return;ready=true;wait.splice(0).forEach(function(f){f();});}
  function when(f){if(ready)f();else wait.push(f);}
  (function(){
    var c=null;try{c=JSON.parse(localStorage.getItem('isgTypes'));}catch(e){}
    if(c&&take(c.o)){go();if(Date.now()-c.at<3600000)return;}
    setTimeout(go,1500);
    var x=new XMLHttpRequest();
    x.onloadend=function(){
      try{var o=JSON.parse(x.responseText);if(x.status===200&&take(o))localStorage.setItem('isgTypes',JSON.stringify({at:Date.now(),o:o}));}catch(e){}
      go();
    };
    x.open('GET',TYPES);x.send();
  })();

  function words(l){return String(l.detailsDescribe||'').toLowerCase().replace(/<[^>]*>/g,' ').replace(/[^!-~]+/g,' ');}
  function share(l){
    if(/time[ -]?share|fractional|interval/i.test([l.propertyType,l.secondaryType,l.primaryType].join(' ')))return true;
    var t=words(l).replace(NOT,' ');
    return IS.test(t)||(WEEKS.test(t)&&PART.test(t));
  }
  function money(v){return typeof v==='number'?v:Number(String(v||'').replace(/[^0-9.]/g,''))||0;}
  /* some homes carry two types in one, such as Mobile Home, Single Family Home */
  function mobile(l){return MADE[l.id]===1||MOBILE.test(String(l.dwellingType||'').trim())||String(l.propertyType||'').split(',').some(function(t){return MOBILE.test(t.trim());});}
  function cheap(l){var p=money(l.price);return mobile(l)&&p>0&&p<FLOOR;}
  function rented(l){
    if(OWNLOT.test(l.ownerShip||''))return true;
    if(!l.propertyType||/land|commercial|business|farm/i.test(l.propertyType))return false;
    if(!mobile(l)&&money(l.lotSize)>0)return false;
    return LOT.test(words(l).replace(LOTNOT,' '));
  }
  function lease(l){return /rent/i.test(l.purchaseType||'')||/(^| )lease$/i.test(String(l.primaryType||'').trim());}
  function why(l){return !l||typeof l!=='object'?'':share(l)?'t':rented(l)?'l':cheap(l)?'p':lease(l)?'r':'';}
  window.isgHidden=why;
  window.isgIsTimeshare=function(l){return why(l)==='t';};

  function save(){try{
    var k=Object.keys(ids),o={};k.slice(-400).forEach(function(i){o[i]=ids[i];});localStorage.setItem(KEY,JSON.stringify(o));
  }catch(e){}}
  function learn(id,w){if(id&&ids[id]!==w){ids[id]=w;save();}}
  function forget(id){if(ids[id]){delete ids[id];save();}}
  function known(t){return Object.keys(ids).concat(Object.keys(MADE)).some(function(i){return t.indexOf(i)>=0;});}
  function isSold(l){return /sold|closed/i.test(l.listingStatus||'');}
  var rentals=false;   /* this answer is to a search that asks for rentals */
  function drop(l){
    if(!l||typeof l!=='object'||Array.isArray(l)||!l.id||isSold(l))return false;
    var w=why(l),was=ids[l.id];
    if(w==='r'&&rentals)return false;
    if(!w)look(l);
    if(w){if(was!=='l'||w!=='p')learn(l.id,w);return true;}
    if(!was)return false;
    /* hidden before, not by this answer: let it back only if the answer carries what hid it */
    if(was==='t'?!!l.detailsDescribe:was==='p'?money(l.price)>=FLOOR||(!!l.propertyType&&money(l.price)>0&&!maybe(l)):was==='r'?!!l.purchaseType:!!l.ownerShip){forget(l.id);return false;}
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
  /* the page's own home comes from Northwest Wisconsin MLS: say so after the agent and office */
  var credit=0,tries=0,MLS='Northwest Wisconsin MLS';
  function whose(t){
    if(credit||typeof t!=='string'||t.indexOf('"mlsOrgId":700')<0)return;
    var m=location.pathname.match(/(?:listing-detail|sold-listing[/]detail)[/]([0-9]+)/);if(!m)return;
    try{var i=JSON.parse(t).data.info;if(i&&String(i.id)===m[1]&&Number(i.mlsOrgId)===700){credit=1;line();}}catch(e){}
  }
  function names(t){
    whose(t);
    if(typeof t!=='string'||t.indexOf('~')<0)return t;
    return t.replace(/"([a-zA-Z]*[aA]gent(Organization|Org)?Name)":"([^"]*~[^"]*)"/g,function(m,k,o,v){
      return '"'+k+'":"'+v.replace(/ *~ */g,o?' - ':', ')+'"';
    });
  }
  function clean(t,rent){
    t=names(t);
    if(typeof t!=='string'||!(HINT.test(t)||RENT.test(t)||known(t)||t.indexOf('"mlsOrgId":700')>=0))return t;
    try{
      rentals=!!rent;
      var j=JSON.parse(t),d=j&&j.data,gone={},n;
      if(d&&own(d.info)&&!isSold(d.info)&&why(d.info)&&why(d.info)!=='r'){learn(d.info.id,why(d.info));location.replace('/listing/');return t;}
      sweep(j,gone);n=Object.keys(gone).length;if(!n)return t;
      if(d&&typeof d.html==='string')d.html=cards(d.html,gone);
      if(d&&d.listings)['counts','currentCount'].forEach(function(k){if(typeof d[k]==='number')d[k]=Math.max(d.listings.length,d[k]-n);});
      soon();
      return JSON.stringify(j);
    }catch(e){return t;}
  }

  /* a house from Northwest Wisconsin MLS under the floor, newer than the ids read: its own page says if it is a mobile home */
  function maybe(l){return Number(l.mlsOrgId)===700&&l.primaryType==='Residential'&&/residence|other|mixed/i.test(l.secondaryType||'')&&money(l.price)>0&&money(l.price)<FLOOR;}
  var seen={},queue=[],busy=0,left=6;
  try{seen=JSON.parse(localStorage.getItem('isgRead'))||{};}catch(e){}
  function look(l){
    if(Number(l.id)<=READ||seen[l.id]||!maybe(l)||queue.indexOf(l.id)>=0)return;
    queue.push(l.id);if(!busy){busy=1;setTimeout(next,document.readyState==='complete'?1500:6000);}
  }
  function next(){
    var id=queue.shift();if(!id||left--<=0){busy=0;return;}
    var x=new XMLHttpRequest();
    x.onloadend=function(){
      try{
        var i=JSON.parse(gt.call(x)).data.info;
        if(i&&String(i.id)===String(id)){
          seen[id]=1;var k=Object.keys(seen);if(k.length>400)delete seen[k[0]];
          localStorage.setItem('isgRead',JSON.stringify(seen));
          if(why(i)==='p'){learn(id,'p');page();}
        }
      }catch(e){}
      setTimeout(next,400);
    };
    open.call(x,'GET','/wp-admin/admin-ajax.php?action=lofty_idx&path=%2Flisting%2Fdetail&isSold=false&listingId='+id);send.call(x);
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
  function rentAsk(u){
    var m=String(u).match(/[?&]condition=([^&]*)/);if(!m)return false;
    try{return /rent|lease/i.test(JSON.stringify(JSON.parse(decodeURIComponent(m[1].split('+').join('%20'))).purchaseType||''));}catch(e){return false;}
  }
  /* and every for-sale search leaves leases out, so its count and pages are right */
  function floor(u){
    if(typeof u!=='string'||!ours(u)||soldAsk(u)||u.indexOf('condition=')<0)return u;
    return u.split('&').map(function(part){
      if(part.indexOf('condition=')!==0)return part;
      try{
        var c=JSON.parse(decodeURIComponent(part.slice(10).split('+').join('%20'))),t=c.propertyType,p=String(c.price||',').split(',');
        var low=Array.isArray(t)&&t.length===1&&MOBILE.test(t[0])&&!(Number(p[0])>=FLOOR||(Number(p[1])&&Number(p[1])<FLOOR));
        var any=!c.purchaseType||!c.purchaseType.length;
        if(!low&&!any)return part;
        if(low)c.price=FLOOR+','+(p[1]||'');
        if(any)c.purchaseType=['For Sale'];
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
    if(ours(u)){
      var x=this,raw,out,rent=rentAsk(u);
      x.__isgSold=soldAsk(String(u));x.__isgWait=args.length<3||args[2]!==false;
      var once=function(t){if(t!==raw){raw=t;out=x.__isgSold?names(t):clean(t,rent);}return out;};
      /* another block may already read this answer its own way: go through it */
      var pt=Object.getOwnPropertyDescriptor(x,'responseText'),pr=Object.getOwnPropertyDescriptor(x,'response');
      pt=pt&&!pt.get.__isgTs?pt.get:gt;pr=pr&&!pr.get.__isgTs?pr.get:gr;
      var g1=function(){var t=pt.call(x);return x.readyState===4?once(t):t;};
      var js,jo;
      var g2=function(){
        var r=pr.call(x);if(x.readyState!==4||!r)return r;
        if(typeof r==='string')return once(r);
        if(x.responseType!=='json')return r;
        if(js!==r){js=r;var a=JSON.stringify(r),b=x.__isgSold?names(a):clean(a,rent);jo=a===b?r:JSON.parse(b);}
        return jo;
      };
      g1.__isgTs=g2.__isgTs=1;
      Object.defineProperty(x,'responseText',{configurable:true,get:g1});
      Object.defineProperty(x,'response',{configurable:true,get:g2});
    }
    return open.apply(this,args);
  };
  X.send=function(b){if(b&&soldAsk(typeof b==='string'?b:b instanceof URLSearchParams?b.toString():b instanceof FormData?String(b.get('listingType')):''))this.__isgSold=true;
    if(ready||!this.__isgWait||this.__isgSold)return send.apply(this,arguments);
    var x=this,a=arguments,off=0,ab=x.abort;
    x.abort=function(){off=1;return ab.apply(x,arguments);};
    when(function(){delete x.abort;if(!off)send.apply(x,a);});
  };
  if(window.fetch){var f=window.fetch;window.fetch=function(i,n){
    var u=typeof i==='string'?i:(i&&(i.url||i.href))||'',a=[].slice.call(arguments);if(typeof i==='string')a[0]=floor(i);
    if(!ours(u))return f.apply(this,a);
    var me=this,sold=soldAsk(u)||(n&&n.body&&soldAsk(String(n.body))),rent=rentAsk(u);
    var p=ready||sold?f.apply(me,a):new Promise(function(ok){when(function(){ok(f.apply(me,a));});});
    return p.then(function(r){
      if(!r.ok)return r;
      return r.clone().text().then(function(t){var c=sold?names(t):clean(t,rent);return c===t?r:new Response(c,{status:r.status,statusText:r.statusText,headers:r.headers});},function(){return r;});
    });
  };}
  /* a listing page's own "Listed by" line comes from the server with the ~ still in it */
  function line(){
    var a=document.querySelectorAll('.lofty-mls-info');
    for(var i=0;i<a.length;i++){
      var w=document.createTreeWalker(a[i],4,null,false),n;
      while((n=w.nextNode())){
        var v=n.nodeValue;if(v.indexOf('~')<0)continue;
        var k=v.indexOf('•');if(k<0)k=v.length;
        n.nodeValue=v.slice(0,k).replace(/ *~ */g,', ')+v.slice(k).replace(/ *~ */g,' - ');
      }
    }
    var p=credit&&document.querySelector('p.lofty-mls-info');
    if(!p||p.textContent.indexOf(MLS)>=0)return;
    /* a sold page's lines are relabeled "Listing Agent" and "Selling Agent" by isg-ld-soldnames: the name goes on the first one */
    if(location.pathname.indexOf('/sold-listing/')===0){
      var s=p.querySelector('.isg-sold-agent');
      if(s&&/^Listing Agent/.test(s.textContent))s.textContent+=' • '+MLS;else if(tries++<60)setTimeout(line,250);
    }else if(/Listed by/.test(p.textContent))p.appendChild(document.createTextNode(' • '+MLS));
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',line);else line();
  window.addEventListener('load',line);
})();
