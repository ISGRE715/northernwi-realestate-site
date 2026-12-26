(function(){
  /* Opening text is justified on every page, no word split or broken at its hyphen (Alex 2026-12-24: "all of these above
     the fold body texts need to be justified with no word breaking"). isg-justify-cap set a block left whenever one word gap
     would pass 0.6em, so most pages lost it. Under 992px this block picks the line breaks itself: of all the ways to set a
     paragraph in the same number of lines it takes the one with the smallest word gaps, one letter spacing for the whole
     block (at most 0.03em tighter). The height never changes, so the first-screen fits are untouched. From 992px up the
     columns are wide enough for the browser's own lines. The whole text is set, down to its last paragraph, not only what
     starts on the first screen (Alex 2026-12-26, lake pages: "why is it not justified?"). Backslash-free. Body box, right after isg-addr-hold.
     Rollback: delete this block. */
  var SEL='.cbl__text p',WI='.isg-wi-intro',NOT='a,button,form,footer,header,.sp-header,.rev_cta_container,.is-home,[class*="slider"],[class*="card"],[class*="popup"],[class*="modal"]';
  var cv=document.createElement('canvas').getContext('2d'),SZ=[1];
  for(var q0=1;q0<=8;q0++){SZ.push(1-q0*0.01);if(q0<5)SZ.push(1+q0*0.01);}
  function px(v){return parseFloat(v)||0;}
  function imp(e,k,v){e.style.setProperty(k,v,'important');}
  function kids(p){var a=[],c=p.childNodes;for(var i=0;i<c.length;i++){var n=c[i];if(!(n.nodeType===1&&n.classList.contains('isg-tabsp')))a.push(n);}return a;}
  function restore(p){
    if(!p.__jl)return;
    var own=p.querySelectorAll('.isg-jl');
    if(own.length){for(var i=0;i<own.length;i++)own[i].parentNode.removeChild(own[i]);while(p.__jl.firstChild)p.appendChild(p.__jl.firstChild);}
    p.__jl=null;
  }
  /* the popup puts its own class names on the page itself, which don't count */
  function off(p){var e=p.closest(NOT);return p.closest(WI)||(e&&e!==document.documentElement&&e!==document.body);}
  /* a word with a hyphen in it stays on one line, whoever sets the lines */
  function glue(p){
    if(p.__jb)return;p.__jb=1;
    var tw=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),n,a=[];
    while((n=tw.nextNode()))if(n.data.indexOf('-')>=0)a.push(n);
    a.forEach(function(t){
      var f=document.createDocumentFragment(),b='';
      t.data.split(' ').forEach(function(w,i){
        if(i)b+=' ';
        if(w.indexOf('-')>0&&w.length<40){
          if(b)f.appendChild(document.createTextNode(b));b='';
          var s=document.createElement('span');s.className='isg-nb';imp(s,'white-space','nowrap');s.textContent=w;f.appendChild(s);
        }else b+=w;
      });
      if(b)f.appendChild(document.createTextNode(b));
      t.parentNode.replaceChild(f,t);
    });
  }
  function groups(){
    var out=[],ps=document.querySelectorAll(SEL),H=window.innerHeight;
    for(var i=0;i<ps.length;i++){
      var p=ps[i],g=p.parentNode,o=null,r=p.getBoundingClientRect();
      for(var j=0;j<out.length;j++)if(out[j].g===g)o=out[j];
      /* a text belongs here when a paragraph of it starts on the first screen; the ones after it come along (x.more) */
      if(!p.__jg&&(r.width<200||r.height<30||off(p)||p.querySelector('br,img,svg,button,input,iframe')))continue;
      var low=p.__jg!==1&&r.top+window.scrollY>H;
      if(low&&!o)continue;
      var c=getComputedStyle(p);
      if(c.textAlign==='center'||c.display==='none'||!r.height)continue;
      p.__jg=low?2:1;
      if(!o){o={g:g,ps:[],more:[]};out.push(o);}
      (low?o.more:o.ps).push(p);
    }
    return out;
  }
  /* the side menu tab: lines beside it are shorter */
  function floats(g){
    var a=[],e=g.querySelectorAll('.isg-tabsp');
    for(var i=0;i<e.length;i++){var r=e[i].getBoundingClientRect();if(r.width>0&&r.height>0)a.push([r.top,r.bottom,r.width]);}
    return a;
  }
  function sig(o){
    var s='';
    o.ps.concat(o.more).forEach(function(p){var c=getComputedStyle(p),r=p.getBoundingClientRect();s+=[r.width.toFixed(1),c.fontSize,c.lineHeight,c.fontWeight,c.fontFamily,p.querySelector('.isg-jl')?1:0,probe(c)].join('/')+'|';
      floats(p).forEach(function(f){s+=(f[0]-r.top).toFixed(0)+','+(f[1]-f[0]).toFixed(0)+','+f[2].toFixed(0)+';';});});
    return s;
  }
  function probe(c){cv.font=c.fontStyle+' '+c.fontWeight+' '+c.fontSize+' '+c.fontFamily;return cv.measureText('Chequamegon Wisconsin 0123').width.toFixed(1);}
  function words(p){
    var tw=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),n,w=[],cur=null,pos=0,all=[];
    while((n=tw.nextNode())){
      var c=getComputedStyle(n.parentNode);cv.font=c.fontStyle+' '+c.fontWeight+' '+c.fontSize+' '+c.fontFamily;
      var t=n.data,b='',i;
      for(i=0;i<=t.length;i++){
        var ch=t.charAt(i),sp=ch===' '||(ch!==''&&ch.charCodeAt(0)<33);
        if(ch===''||sp){
          if(b){if(!cur)cur={a:pos+i-b.length,w:0,n:0};cur.w+=cv.measureText(b).width;cur.n+=b.length;cur.b=pos+i;b='';}
          if(sp&&cur){w.push(cur);cur=null;}
        }else b+=ch;
      }
      pos+=t.length;all.push(n);
    }
    if(cur)w.push(cur);
    return {w:w,nodes:all};
  }
  /* smallest-gap way to set the words in exactly K lines; W(k) is the room on line k */
  function best(w,K,W0,ls,sp,fs,m){
    var W=W0.map(function(x){return x/m;});
    var N=w.length,i,j,k,F=[],B=[],A=[0];
    for(i=0;i<N;i++)A[i+1]=A[i]+w[i].w+w[i].n*ls;
    for(k=0;k<=K;k++){F.push([]);B.push([]);for(i=0;i<=N;i++)F[k][i]=Infinity;}
    F[0][0]=0;
    for(k=1;k<=K;k++){
      var room=W[k-1];
      for(j=k;j<=N;j++){
        if(k===K&&j<N)continue;
        for(i=j-1;i>=k-1;i--){
          var t=A[j]-A[i],g=j-i-1;
          if(t+g*(sp+ls)-ls>room)break;
          if(F[k-1][i]===Infinity)continue;
          var c;
          if(j===N)c=(t<room*0.15?0.02:0);
          else{if(!g)c=99;else{var e=(room-t+ls)/g/fs;c=Math.pow(e,6);}}
          c+=F[k-1][i];
          if(c<F[k][j]){F[k][j]=c;B[k][j]=i;}
        }
      }
    }
    if(F[K][N]===Infinity)return null;
    var cut=[],mx=0;j=N;
    for(k=K;k>0;k--){
      i=B[k][j];var up=0;
      if(j<N){
        var room1=W[k-1]-(A[j]-A[i])+ls,G=j-i-1,v=G?room1/G/fs:9,n=0;
        /* a loose line gives up to 0.02em to its letters */
        if(G&&v>0.55){for(var q=i;q<j;q++)n+=w[q].n;up=Math.min(0.02*fs,(room1-0.5*fs*G)/(n+G));v=(room1-up*n)/G/fs;}
        mx=Math.max(mx,v);
      }
      cut.unshift([i,j,up]);j=i;
    }
    return {cut:cut,max:mx};
  }
  /* isg-justify-cap also spaces these paragraphs or sets them left; one owner only, so its marks come off before the next paint */
  function own(p){
    if(!p.parentNode||p.parentNode.nodeType!==1)return;
    /* only what is really off is written, and only so often: two observers
       undoing each other froze /wi/ on phones (2026-12-24, first version) */
    var c=getComputedStyle(p),ls=getComputedStyle(p.parentNode).letterSpacing;
    if(c.textAlign==='justify'&&c.letterSpacing===ls)return;
    p.__jn=(p.__jn||0)+1;if(p.__jn>100)return;
    if(c.textAlign!=='justify')imp(p,'text-align','justify');
    if(c.letterSpacing!==ls)imp(p,'letter-spacing',ls);
  }
  /* a joined last sentence is a paragraph of its own again before the text is set anew, so it is decided afresh when the
     typeface arrives or the width changes (a stand-in typeface joined it in Safari, not in Chrome, 2026-12-26) */
  function join(o,q,e){
    var s=document.createElement('span');s.className='isg-jo';restore(q);
    s.appendChild(document.createTextNode(' '));while(e.firstChild)s.appendChild(e.firstChild);
    q.appendChild(s);e.parentNode.removeChild(e);o.more.splice(o.more.indexOf(e),1);o.jo={q:q,e:e,s:s};
  }
  function split(o){
    var j=o.jo,i;o.jo=null;if(!j)return;
    restore(j.q);if(j.s.parentNode!==j.q||j.q.parentNode!==o.g)return;
    j.s.removeChild(j.s.firstChild);while(j.s.firstChild)j.e.appendChild(j.s.firstChild);
    j.q.removeChild(j.s);o.g.insertBefore(j.e,j.q.nextSibling);i=o.more.indexOf(j.q);if(i>=0)o.more.splice(i+1,0,j.e);
  }
  function set(o,joined){
    if(!joined)split(o);
    var P=[],M=[],ok=true,fl;
    o.ps.concat(o.more).forEach(function(p){
      restore(p);glue(p);own(p);if(eye&&!p.__je){p.__je=1;eye.observe(p,{attributes:true,attributeFilter:['style']});}imp(p,'hyphens','none');imp(p,'-webkit-hyphens','none');imp(p,'word-break','normal');imp(p,'overflow-wrap','normal');
    });
    if(window.innerWidth>991){o.s=sig(o);return;}
    fl=floats(o.g);
    var base=px(getComputedStyle(o.g).letterSpacing);
    o.ps.concat(o.more).forEach(function(p,n){
      var c=getComputedStyle(p),r=p.getBoundingClientRect(),lh=px(c.lineHeight),fs=px(c.fontSize),d=words(p);
      cv.font=c.fontStyle+' '+c.fontWeight+' '+c.fontSize+' '+c.fontFamily;
      var K=lh?Math.round(r.height/lh):0;
      if(!K||!d.w.length){if(n<o.ps.length)ok=false;return;}
      (n<o.ps.length?P:M).push({p:p,K:K,top:r.top,h:r.height,w:r.width-0.6,d:d,fs:fs,lh:lh,sp:cv.measureText(' ').width});
    });
    /* the room on each line, with the paragraphs set in Ks lines of height lh */
    function rooms(Ks,lh){
      var dy=0;
      return P.map(function(x,i){
        var W=[];
        for(var k=0;k<Ks[i];k++){var y=x.top+dy+k*lh,w=x.w;for(var f=0;f<fl.length;f++)if(fl[f][0]<y+lh-0.5&&fl[f][1]>y+0.5)w=Math.min(w,x.w-fl[f][2]);W.push(w);}
        dy+=Ks[i]*lh-x.h;return W;
      });
    }
    /* the paragraphs below the first screen take the size, spacing and line height of the ones above, so the text reads as one;
       each keeps its line count unless one line more or less closes a wide gap */
    function rest(c){
      return M.map(function(x){
        var b=null;
        [0,-1,1].forEach(function(d){
          var K=x.K+d,W=[];if(K<1||(d&&b&&b.max<=0.55))return;
          for(var k=0;k<K;k++){var y=x.top+k*c.lh,w=x.w;for(var f=0;f<fl.length;f++)if(fl[f][0]<y+c.lh-0.5&&fl[f][1]>y+0.5)w=Math.min(w,x.w-fl[f][2]);W.push(w);}
          var r=best(x.d.w,K,W,c.ls/c.m,x.sp,x.fs,c.m);
          if(r&&(!b||r.max<b.max-0.05))b=r;
        });
        return b;
      });
    }
    if(ok){
      /* one size and one letter spacing for the whole block; the line height stays, so the block keeps its height */
      var pick=null,all=[],f0=P[0].fs,lo=Math.min(f0,14.5)/f0,K0=P.map(function(x){return x.K;}),T=0;
      K0.forEach(function(k){T+=k;});
      function look(Ks,lh,pen){
        var Wd=rooms(Ks,lh);
        for(var z=0;z<SZ.length;z++){
          var m=SZ[z];if(m<lo||(pen&&(lh/f0/m<1.44||lh/f0/m>1.74)))continue;
          for(var q=0;q<=6;q+=2){
            var ls=(base/f0-q*0.005)*f0*m,R=[],g=0;
            for(var i=0;i<P.length;i++){var b=best(P[i].d.w,Ks[i],Wd[i],ls/m,P[i].sp,P[i].fs,m);if(!b){R=null;break;}R.push(b);g=Math.max(g,b.max);}
            if(!R)continue;
            var sc=Math.max(g,0.42)+Math.abs(m-1)*0.9+q*0.004+pen;
            var cd={sc:sc,g:g,m:m,R:R,ls:ls,lh:lh};if(M.length)all.push(cd);
            if(!pick||sc<pick.sc)pick=cd;
          }
          if(pick&&pick.g<=0.42&&Math.abs(m-1)>0.02)break;
        }
      }
      look(K0,P[0].lh,0);
      /* still loose: one line more or less somewhere, the line height taking it up so the block keeps its height.
         Not when the tab's gap hangs in a later paragraph, which would move with it. */
      var late=P.some(function(x,i){return i&&x.p.querySelector('.isg-tabsp');});
      if(!late&&T>3&&(!pick||pick.g>0.55))P.forEach(function(x,i){[-1,1].forEach(function(d){var Ks=K0.slice();Ks[i]+=d;if(Ks[i]>0)look(Ks,P[0].lh*T/(T+d),0.05);});});
      if(pick&&M.length){
        /* of the settings nearly as good for the first screen, the one that also suits the paragraphs below it */
        var top=pick.sc+0.12,bs=Infinity;
        all.forEach(function(c){if(c.sc>top)return;c.L=rest(c);var g=0;c.L.forEach(function(b){g=Math.max(g,b?b.max:2);});var v=c.sc+Math.max(0,g-0.5);if(v<bs){bs=v;pick=c;}});
        /* a last sentence too short to set without holes between its words closes the paragraph above it instead */
        var n=M.length-1,x=M[n];
        if(n&&!joined&&x.K<4&&!(document.fonts&&document.fonts.status==='loading')&&!(pick.L[n]&&pick.L[n].max<=0.75)){
          join(o,M[n-1].p,x.p);set(o,1);return;
        }
      }
      if(pick){
        P.forEach(function(x,i){lines(x,pick.R[i].cut,pick.ls,pick.m,pick.lh);});
        o.max=pick.g;o.ls=pick.ls;o.m=pick.m;
        M.forEach(function(x,i){if(pick.L[i])lines(x,pick.L[i].cut,pick.ls,pick.m,pick.lh);});
      }
    }
    o.s=sig(o);
  }
  function lines(x,cut,ls,m,lh){
    var p=x.p,keep=document.createDocumentFragment(),ns=x.d.nodes,w=x.d.w,k=kids(p),out=document.createDocumentFragment();
    if(cut.length<2)return;
    function at(off){for(var i=0,s=0;i<ns.length;i++){if(off<=s+ns[i].data.length)return [ns[i],off-s];s+=ns[i].data.length;}}
    function from(off){for(var i=0,s=0;i<ns.length;i++){if(off<s+ns[i].data.length)return [ns[i],off-s];s+=ns[i].data.length;}}
    var box=document.createElement('span');k.forEach(function(n){box.appendChild(n);});
    cut.forEach(function(c,i){
      var r=document.createRange(),a=from(w[c[0]].a),b=at(w[c[1]-1].b);r.setStart(a[0],a[1]);r.setEnd(b[0],b[1]);
      var s=document.createElement('span'),t=r.commonAncestorContainer,f=r.cloneContents();
      if(t.nodeType===3)t=t.parentNode;
      while(t!==box){var h=t.cloneNode(false);h.appendChild(f);f=h;t=t.parentNode;}
      s.className='isg-jl';s.appendChild(f);s.appendChild(document.createTextNode(' '));
      imp(s,'display','block');imp(s,'text-align','justify');imp(s,'white-space','nowrap');imp(s,'letter-spacing',(ls+c[2]*m).toFixed(3)+'px');imp(s,'font-size',(x.fs*m).toFixed(3)+'px');imp(s,'line-height',lh+'px');
      imp(s,'text-align-last',i<cut.length-1?'justify':'left');
      out.appendChild(s);
    });
    while(box.firstChild)keep.appendChild(box.firstChild);
    p.__jl=keep;p.appendChild(out);
    /* a line that runs over means the measure was off: put the browser's own lines back */
    var L=p.querySelectorAll('.isg-jl');
    for(var i=0;i<L.length;i++)if(L[i].getBoundingClientRect().height>lh*1.5||L[i].scrollWidth>L[i].clientWidth+2){restore(p);return;}
  }
  var known=[],busy=0,eye=window.MutationObserver?new MutationObserver(function(m){m.forEach(function(x){own(x.target);});}):null,ro=window.ResizeObserver?new ResizeObserver(function(){run();}):null;
  function plain(){known.forEach(function(o){o.ps.concat(o.more).forEach(restore);o.s='';});}
  /* the first-screen fits always measure the plain text; the lines go back before the next paint */
  function wrap(n){
    var f=window[n];if(typeof f!=='function'||f.__j)return;
    var g=function(){if(!busy){busy=1;Promise.resolve().then(function(){busy=0;run();});}plain();return f.apply(this,arguments);};
    g.__j=1;window[n]=g;
  }
  function wi(){
    var n=0;document.querySelectorAll(WI+' p').forEach(function(p){if(!p.__jb){glue(p);if(p.querySelector('.isg-nb'))n=1;}});
    if(n&&window.innerWidth<=767&&typeof window.ISG_WIFOLD==='function')window.ISG_WIFOLD(true);
  }
  function run(){
    ['ISG_AREAFOLD','ISG_PAGEFOLD'].forEach(wrap);
    if(busy||!window.ISG_LF&&(!document.documentElement.classList.contains('isg-ready')||(document.fonts&&document.fonts.status==='loading')))return;
    /* /wi/ justifies its own text and fits the size and spacing to the screen (isg-wi-fold); only its hyphens are ours */
    wi();
    groups().forEach(function(o){
      var k=null;known.forEach(function(x){if(x.g===o.g)k=x;});
      if(k){k.ps=o.ps;k.more=o.more;o=k;}else{known.push(o);if(ro)ro.observe(o.g);}
      if(o.s!==sig(o))set(o);
    });
  }
  /* a fit that measures this text calls plain() before and run() after (isg-lake-fold does) */
  window.ISG_JUSTIFY={run:run,plain:plain,known:known};
  function burst(ms){var t=Date.now(),iv=setInterval(function(){run();if(Date.now()-t>ms)clearInterval(iv);},120);run();}
  if(window.MutationObserver)new MutationObserver(run).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',run);
  wi();burst(15000);
  var ww=window.innerWidth;
  window.addEventListener('resize',function(){if(window.innerWidth===ww)return;ww=window.innerWidth;plain();burst(3000);},true);
})();
