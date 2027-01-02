  /* ---- listings (Alex 2027-01-01): each home with its status, price and MLS number; its past sales under it ----
     The suggestions only offer addresses that are on the market, with no status, and never an MLS number. So the homes behind
     them, and sold homes, are asked for here. One sale opens its page, several open the sold search for that address. */
  var HOMES=(function(){
    var API='/wp-admin/admin-ajax.php?',mem={},DIRS={NORTH:'N',SOUTH:'S',EAST:'E',WEST:'W',AVENUE:'AVE',ROAD:'RD',STREET:'ST',DRIVE:'DR',LANE:'LN',COURT:'CT',BOULEVARD:'BLVD',PLACE:'PL',TRAIL:'TRL',CIRCLE:'CIR',HIGHWAY:'HWY',
      FIRST:'1ST',SECOND:'2ND',THIRD:'3RD',FOURTH:'4TH',FIFTH:'5TH',SIXTH:'6TH',SEVENTH:'7TH',EIGHTH:'8TH',NINTH:'9TH',TENTH:'10TH',WISCONSIN:'WI'};
    function toks(s){return String(s||'').toUpperCase().replace(/['’.]/g,'').replace(/[^A-Z0-9]+/g,' ').trim().replace(/^([0-9]+)([NSEW]) /,'$1 $2 ').split(' ').map(function(w){return DIRS[w]||w;}).filter(Boolean);}
    function same(a){return toks(a).join(' ');}
    function numbered(a){return /^[NSEW]?0*[1-9][0-9]*[A-Z]?( |$)/i.test(String(a).trim())&&!/^[0-9.]+ acres?( |$)/i.test(String(a).trim());}
    function wi(a){return /, *WI( +[0-9]{5}(-[0-9]{4})?)?$/i.test(String(a||'').trim());}
    function sold(l){return /sold|closed/i.test(l.listingStatus||'');}
    function ask(cond,isSold){
      var o={action:'lofty_idx_api',path:'/search/realTimeListings',mobile:'false',listingSort:'RELEVANCE',condition:JSON.stringify(cond),pageSize:'50',page:'1',timezone:'GMT-0600'};
      if(isSold)o.listingType='sold-listing';
      var k=(isSold?'s':'a')+o.condition;
      if(!mem[k])mem[k]=Promise.race([fetch(API+new URLSearchParams(o)).then(function(r){return r.json();}).then(function(j){
        return ((j&&j.data&&j.data.listings)||[]).filter(function(l){return l&&l.id&&wi(l.address)&&sold(l)===!!isSold;});
      }),new Promise(function(y,n){setTimeout(n,8000);})]).catch(function(){delete mem[k];return [];});
      return mem[k];
    }
    function both(cond){return Promise.all([ask(cond,false),ask(cond,true)]).then(function(r){return r[0].concat(r[1]);});}
    /* an MLS number: six digits or more, with or without its letters (a zip has five) */
    function mlsNo(v){var m=v.trim().toUpperCase().replace(/^MLS *#? */,'').replace(/^#/,'').match(/^([A-Z]{0,4})([0-9]{6,})$/);return m?{all:m[1]?[m[1]+m[2]]:[m[2],'LSA'+m[2]]}:null;}
    /* every typed word is in the address; the last one may be half typed */
    function fits(v){var q=toks(v);return function(l){var w=toks(l.address),at=0;return q.every(function(t,n){
      for(;at<w.length;at++){if(w[at]===t||(n===q.length-1&&w[at].indexOf(t)===0)){at++;return true;}if(!n)return false;}return false;});};}
    function soldAt(v){
      var st=v.split(',')[0].trim(),ok=fits(v),cut=st.split(' ').slice(0,-1).join(' ');
      /* both at once: a half typed last word finds nothing on its own */
      return Promise.all([ask({location:{none:[st]}},true),toks(st).length>1?ask({location:{none:[cut]}},true):[]]).then(function(r){
        var a=r[0].filter(ok);return a.length?a:r[1].filter(ok);
      });
    }
    /* the same sale entered in two MLSs is one sale */
    function sales(list){
      var out=[];list.slice().sort(function(a,b){return String(a.soldDateStr||'')<String(b.soldDateStr||'')?1:-1;}).forEach(function(l){
        if(!out.some(function(o){return +o.soldPrice===+l.soldPrice&&Math.abs(Date.parse(String(o.soldDateStr).slice(0,10))-Date.parse(String(l.soldDateStr).slice(0,10)))<=14*864e5;}))out.push(l);
      });return out;
    }
    function group(labels,rows,no){
      var by={},keys=[],ids={};
      function at(a){var k=same(a);if(!by[k]){by[k]={label:a,act:[],old:[]};keys.push(k);}return by[k];}
      labels.forEach(at);
      rows.forEach(function(l){
        if(ids[l.id])return;ids[l.id]=1;
        /* a lot with no house number shares its address with its neighbors, so its sales are never put together */
        var g=sold(l)&&!numbered(l.address)?(by['#'+l.id]={label:l.address,act:[],old:[]},keys.push('#'+l.id),by['#'+l.id]):at(l.address);
        (sold(l)?g.old:g.act).push(l);
      });
      function hit(l){return !!no&&no.all.indexOf(String(l.mlsListingId).toUpperCase())>=0;}
      return keys.map(function(k){var g=by[k];g.act.sort(function(a,b){return hit(b)-hit(a);});g.all=g.old;g.old=sales(g.old);g.hit=g.act.concat(g.all).filter(hit)[0];return g;});
    }
    /* the homes for a typed text and the addresses suggested for it */
    function prime(v){var no=mlsNo(v);return no?both({mlsListingId:no.all}):numbered(v)&&toks(v).length>1?soldAt(v):Promise.resolve([]);}
    /* part is called with the homes on the market as soon as they are in; the past sales follow */
    function find(v,labels,part){
      var no=mlsNo(v),sale=labels.filter(numbered),first=prime(v),act=labels.length?ask({location:{streetAddress:labels}},false):Promise.resolve([]);
      if(part&&labels.length)act.then(function(r){var k=labels.map(same);part(group(labels,r.filter(function(l){return k.indexOf(same(l.address))>=0;}),no).slice(0,8));});
      return Promise.all([first,act,sale.length?ask({location:{streetAddress:sale}},true):[]]).then(function(r){
        var keys=labels.map(same),rows=r[0].concat(r[1].concat(r[2]).filter(function(l){return keys.indexOf(same(l.address))>=0;}));
        /* an MLS number brings the home's other listing and its sales along */
        var more=no?r[0].map(function(l){return l.address;}).filter(numbered):[];
        return (more.length?both({location:{streetAddress:more}}):Promise.resolve([])).then(function(x){
          var mk=more.map(same);return group(labels,rows.concat(x.filter(function(l){return mk.indexOf(same(l.address))>=0;})),no).slice(0,8);
        });
      });
    }
    var WORD={'active under contract':'Contingent','offer bump':'Contingent','back on market':'Active','back+on+market':'Active','reactivated':'Active','price changed':'Active','offer show':'Active','coming+soon':'Coming Soon'};
    function status(l){var s=String(l.listingStatus||'').trim();return WORD[s.toLowerCase()]||s;}
    function search(labels,isSold,name){return '/listing/?condition='+encodeURIComponent(JSON.stringify({location:{streetAddress:labels}}))+'&address='+encodeURIComponent(name)+(isSold?'&status=sold':'');}
    function soldUrl(g){return g.old.length===1?g.old[0].detailUrl:search(g.all.map(function(l){return l.address;}).filter(function(a,i,x){return x.map(same).indexOf(same(a))===i;}),true,g.label.split(',')[0]);}
    return {find:find,prime:prime,mlsNo:mlsNo,same:same,wi:wi,status:status,search:search,soldUrl:soldUrl};
  })();
  function money(n){return +n>0?'$'+Math.round(+n).toLocaleString('en-US'):'';}
  function day(s){var m=String(s||'').match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})/);return m?+m[2]+'/'+ +m[3]+'/'+m[1].slice(2):'';}
  function mls(l){var n=String(l.mlsListingId||'').replace(/^LSA/i,'');return n?'MLS# '+n:'';}
  var HOME='<path d="M3.5 11.5L12 4l8.5 7.5M6 9.8V20h12V9.8M10 20v-6h4v6"></path>',CHECK='<path d="M4.5 12.5l5 5 10-11"></path>';
  function row(o){
    var a=document.createElement('a'),c=ISG_case(o.label),i=c.indexOf(',');
    a.className='isg-hx__kw isg-hx__ls'+(o.sold?' is-sold':'');a.href=o.url;
    a.innerHTML=SV+(o.sold?CHECK:HOME)+'</svg><span class="isg-hx__gt"><b></b><small></small></span>'+(o.tag?'<em class="isg-hx__st"></em>':'');
    a.querySelector('b').textContent=i>0?c.slice(0,i):c;
    var s=a.querySelector('small');[i>0?c.slice(i+1).trim():''].concat(o.facts).filter(Boolean).forEach(function(t){var x=document.createElement('span');x.textContent=t;s.appendChild(x);});
    if(o.tag){var e=a.querySelector('em');e.textContent=o.tag;e.setAttribute('data-k',o.k);}
    return a;
  }
  function ISG_case(t){try{return window.ISG_addrCase?String(window.ISG_addrCase(t)||t):t;}catch(e){return t;}}
  function rowsOf(g){
    var out=g.act.map(function(l){var s=HOMES.status(l);return row({label:l.address,url:l.detailUrl,facts:[money(l.price),mls(l)],tag:s,k:/contingent|pending/i.test(s)?'held':'on'});});
    if(!out.length&&!g.old.length)out.push(row({label:g.label,url:HOMES.search([g.label],false,g.label.split(',')[0]),facts:[]}));
    if(g.old.length){
      var one=g.old.length===1,l=g.old[0],d=day(l.soldDateStr),p=money(l.soldPrice);
      out.push(row({label:l.address,url:HOMES.soldUrl(g),sold:1,k:'sold',tag:one?'Sold listing':'Sold listings',
        facts:one?['Sold'+(d?' '+d:'')+(p?' for '+p:''),mls(l)]:[g.old.length+' sales'+(d?', last sold '+d:''),g.hit&&g.all.indexOf(g.hit)>=0?mls(g.hit):'']}));
    }
    return out;
  }
  /* now: what the open list stands for, its homes once they are in, and the promise of them */
  var now={key:null,v:'',homes:null,wait:null};
  function homes(l,v){
    var old=[].filter.call(l.querySelectorAll('h6'),function(h){return !h.classList.contains('isg-hx__gh')&&/^address$/i.test(h.textContent.trim());})[0],labels=[],seen={};
    if(l.querySelector('.isg-hx__lh')&&!old&&now.v===v)return; /* already drawn for this list */
    if(old)for(var n=old.nextElementSibling;n&&n.tagName==='A';n=n.nextElementSibling){var t=n.textContent.trim(),k=HOMES.same(t);if(HOMES.wi(t)&&!seen[k]){seen[k]=1;labels.push(t);}}
    var key=v+'|'+labels.join('|');
    if(now.key!==key){
      now={key:key,v:v,labels:labels,homes:null,wait:null};
      if(labels.length||/[0-9]/.test(v)){
        var mine=now;mine.wait=HOMES.find(v,labels,function(h){if(!mine.homes){mine.part=h;if(now===mine)put(l);}}).then(function(h){mine.homes=h;if(now===mine)put(l);return h;});
      }
    }
    put(l,old);
  }
  function put(l,old){
    if(!l.isConnected)return;
    var kw=l.querySelector('a.isg-hx__kw:not(.isg-hx__gd):not(.isg-hx__ls)');if(!kw||textOf(kw)!==now.v)return;
    var on=l.querySelector('a.isg-hx__ls.on'),was=on&&on.getAttribute('href'),top=l.scrollTop,end=null;
    if(old){end=old.nextElementSibling;while(end&&end.tagName==='A'){var x=end.nextElementSibling;end.remove();end=x;}old.remove();}
    [].forEach.call(l.querySelectorAll('.isg-hx__ls,.isg-hx__lh'),function(e){if(e.nextElementSibling&&!e.nextElementSibling.matches('.isg-hx__ls,.isg-hx__lh'))end=e.nextElementSibling;e.remove();});
    var gs=now.homes||now.part||(now.labels||[]).map(function(a){return {label:a,act:[],old:[]};});if(!gs.length)return;
    var f=document.createDocumentFragment(),h=document.createElement('h6');h.className='isg-hx__lh';h.textContent='Listings';f.appendChild(h);
    gs.forEach(function(g){rowsOf(g).forEach(function(r){if(was&&r.getAttribute('href')===was)r.classList.add('on');f.appendChild(r);});});
    l.insertBefore(f,end);l.scrollTop=top;
  }
  function textOf(kw){var t=kw.textContent.trim();return t.slice(t.indexOf('“')+1,t.lastIndexOf('”'));}
  /* a row pressed before its home came in: wait for it, then open the home, else the search the row stands for */
  function early(a){
    if(!a||a.querySelector('em')||now.homes||!now.wait)return false;
    var k=HOMES.same(a.querySelector('b').textContent),url=a.href;if(busy)return true;busy=true;
    now.wait.then(function(h){var g=h.filter(function(x){return HOMES.same(x.label.split(',')[0])===k;})[0];busy=false;location.href=g&&g.act.length?g.act[0].detailUrl:url;});
    return true;
  }
  /* past sales and MLS numbers need no suggestions: ask for them as soon as the typing rests */
  var rest=0;
  document.addEventListener('input',function(e){
    if(!e.target.classList||!e.target.classList.contains('isg-hx__i'))return;var v=e.target.value.trim();
    clearTimeout(rest);rest=setTimeout(function(){HOMES.prime(v);},200);
  },true);
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('.isg-hx__l a.isg-hx__ls');
    if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&early(a)){e.preventDefault();e.stopImmediatePropagation();}
  },true);
