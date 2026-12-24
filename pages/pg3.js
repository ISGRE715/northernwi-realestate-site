
(function () {
  var R = document.getElementById('isg-pg');
  if (!R) return;
  var BASE = 'https://raw.githubusercontent.com/ISGRE715/northernwi-realestate-site/main/buyers/';
  function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }

  /* Buyers searching panel: same buyer file and the same type and price test as the /buyers/ page */
  var bz = R.querySelector('.pg-bz');
  if (bz) {
    var G = { homes: ['Single Family Home', 'Multi-Family', 'Mobile Home'], condos: ['Condo', 'Townhouse'], land: ['Vacant Land'], commercial: ['Commercial'] };
    var GN = { homes: 'homes', condos: 'condos', land: 'land', commercial: 'commercial property' };
    var GG = { Homes: G.homes, Condos: G.condos, Land: G.land, Commercial: G.commercial };
    var list = [], grp = 'homes';
    var inp = bz.querySelector('[data-bz-price]');
    var price = function () { return parseInt(String(inp.value).replace(/[^0-9]/g, ''), 10) || 0; };
    var kinds = function (n) {
      var u = [];
      (n.types || []).forEach(function (t) { (GG[t] || [t]).forEach(function (x) { if (u.indexOf(x) < 0) u.push(x); }); });
      return u;
    };
    var count = function (types, p, tol) {
      return list.filter(function (n) {
        var ts = kinds(n);
        if (!types.some(function (x) { return ts.indexOf(x) >= 0; })) return false;
        return !p || (p >= (n.min || 0) * (1 - tol) && (!n.max || p <= n.max * (1 + tol)));
      }).length;
    };
    var about = function (n) { return n >= 30 ? 'About ' + (Math.round(n / 10) * 10) : String(n); };
    var draw = function () {
      if (!list.length) return;
      var p = price(), n = count(G[grp], p, 0);
      if (!n && p) n = count(G[grp], p, 0.2);
      bz.querySelector('[data-bz-n]').textContent = about(n);
      bz.querySelector('[data-bz-txt]').textContent = (n === 1 ? 'buyer is' : 'buyers are') + ' searching for ' + GN[grp] + (p ? ' around ' + money(p) : '') + '.';
      var q = 'type=' + encodeURIComponent(G[grp].map(function (t) { return t.toLowerCase(); }).join(',')) + (p ? '&price=' + p : '');
      bz.querySelector('[data-bz-go]').setAttribute('href', '/buyers/?' + q);
    };
    bz.querySelectorAll('[data-g]').forEach(function (b) {
      b.addEventListener('click', function () {
        bz.querySelectorAll('[data-g]').forEach(function (x) { x.classList.toggle('on', x === b); });
        grp = b.getAttribute('data-g');
        if (grp === 'land' && price() === 300000) inp.value = money(100000);
        draw();
      });
    });
    inp.addEventListener('input', draw);
    inp.addEventListener('blur', function () { var p = price(); inp.value = p ? money(p) : ''; draw(); });
    fetch(BASE + 'buyers.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
      list = (d.buyers || []).filter(function (n) {
        return (n.cities || []).length + (n.zips || []).length + (n.counties || []).length + (n.water || []).length > 0;
      });
      var t = list.length;
      bz.querySelector('[data-bz-total]').textContent = t >= 100 ? (Math.floor(t / 50) * 50) + '+' : String(t);
      draw();
    }).catch(function () {});
  }

  /* Recent sales: the team sold file behind /our-sales/, newest first, shown as the MLS sent them */
  var sg = R.querySelector('[data-sales]');
  if (sg) {
    fetch(BASE + 'sold.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
      var s = (d.sales || []).filter(function (x) { return x.previewPicture && x.detailUrl; });
      s.sort(function (a, b) { return a.soldDateStr < b.soldDateStr ? 1 : a.soldDateStr > b.soldDateStr ? -1 : 0; });
      sg.innerHTML = s.slice(0, 8).map(function (x) {
        var e = function (v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
        return '<a class="pg-sc" href="' + e(x.detailUrl) + '"><div class="ph"><img loading="lazy" src="' + e(x.previewPicture) + '" alt="' + e(x.streetAddress + ', ' + x.city) + '"><span class="tag">Sold</span><span class="pr">' + money(x.soldPrice) + '</span></div>' +
          '<div class="bd"><b>' + e(x.streetAddress) + '</b><span>' + e(x.city) + ', ' + e(x.state) + ' ' + e(x.zipCode) + '</span></div></a>';
      }).join('');
    }).catch(function () {});
  }

  /* Review filter on the reviews page */
  var f = R.querySelector('.pg-rvf');
  if (f) {
    f.querySelectorAll('[data-f]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-f');
        f.querySelectorAll('[data-f]').forEach(function (x) { x.classList.toggle('on', x === b); });
        R.querySelectorAll('.pg-allrv .pg-rv').forEach(function (t) {
          t.classList.toggle('off', k !== 'all' && (t.getAttribute('data-k') || '').indexOf(k) < 0);
        });
      });
    });
  }
})();
;(function(){function a(){if(document.getElementById('contact'))return;var f=document.querySelector('.cbl__block form');if(f){var b=f.closest('.cbl__block');if(b)b.id='contact';}}document.addEventListener('DOMContentLoaded',a);window.addEventListener('load',a);setTimeout(a,500);setTimeout(a,2000);})();
;(function(){
  /* phones: the opening fills the first screen exactly, photo takes the slack */
  function fit(){
    var t=document.querySelector('#isg-pg .pg-topx'); if(!t) return;
    var im=t.querySelector('.pg-ph img'); if(!im) return;
    if(window.innerWidth>767){ im.style.height=''; im.style.aspectRatio=''; return; }
    im.style.height=''; im.style.aspectRatio='';
    var r=t.getBoundingClientRect(), top=r.top+window.scrollY;
    var base=im.getBoundingClientRect().height, rest=r.height-base;
    var want=window.innerHeight-top-rest;
    var w=im.getBoundingClientRect().width;
    if(want>=w*0.4 && want<=w*1.1){ im.style.aspectRatio='auto'; im.style.height=Math.round(want)+'px'; }
  }
  var tm; function later(){ clearTimeout(tm); tm=setTimeout(fit,120); }
  window.addEventListener('resize',later); window.addEventListener('load',fit);
  setTimeout(fit,50); setTimeout(fit,900); setTimeout(fit,2500);
})();
;(function(){
  /* Contact: move AgentFire's lead form widget into our Send a Message tile, hide its old block */
  function mv(){
    var box=document.querySelector('#isg-pg [data-msg]'); if(!box||box.getAttribute('data-done')) return true;
    var w=null, bl=document.querySelectorAll('.cbl__block');
    for(var i=0;i<bl.length;i++){ if(bl[i].querySelector('#isg-pg')) continue; var x=bl[i].querySelector('.cbl__widget--lead_form'); if(x){ w=x; break; } }
    if(!w) return false;
    var old=w.closest('.cbl__block');
    box.appendChild(w); box.setAttribute('data-done','1');
    if(old){ old.style.display='none'; old.removeAttribute('id'); }
    return true;
  }
  if(!mv()){ var n=0, iv=setInterval(function(){ if(mv()||++n>40) clearInterval(iv); },150); }
})();
