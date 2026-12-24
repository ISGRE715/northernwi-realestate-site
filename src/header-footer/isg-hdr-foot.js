/* ISG header stops at the footer (2026-12-24a). The fixed site header never slides over the footer: the footer's
   top edge pushes it up and off the screen. Near the footer the header changes from fixed to sticky inside a box
   that ends where the footer starts, so the browser itself does the push and nothing lags behind the scroll.
   Away from the footer the header is untouched. Same block in headers 1877, 1857 and 1977. */
(function ISG_HDRFOOT() {
  if (window.__isgHF) { return; }
  window.__isgHF = 1;
  var D = document, H = D.documentElement;
  function start() {
    var hd = D.querySelector('.sp-header--sticky'), ft = D.getElementById('page-footer');
    if (!hd || !ft || !hd.parentElement || !window.IntersectionObserver || !window.ResizeObserver) { return; }
    var box = hd.parentElement, on = false, last = -1, st = D.createElement('style');
    st.id = 'isg-hdr-foot-css';
    st.textContent = '@media screen{' +
      'html.isg-hf body{overflow:clip !important}' +
      'html.isg-hf .isg-hf-box{position:absolute !important;top:0 !important;left:0 !important;right:0 !important;height:var(--isg-hf-h) !important}' +
      'html.isg-hf body .isg-hf-box>.sp-header.sp-header--sticky{position:sticky !important;top:0 !important}}';
    D.head.appendChild(st);
    box.classList.add('isg-hf-box');
    function size() {
      if (!on) { return; }
      var h = ft.getBoundingClientRect().top - box.getBoundingClientRect().top;
      if (h !== last) { last = h; H.style.setProperty('--isg-hf-h', h + 'px'); }
    }
    new IntersectionObserver(function (es) {
      on = es[es.length - 1].isIntersecting;
      size();
      H.classList.toggle('isg-hf', on);
      size();
    }, { root: D, rootMargin: '0px 0px 200% 0px' }).observe(ft);
    var ro = new ResizeObserver(size);
    ro.observe(D.body);
    ro.observe(ft);
  }
  if (D.readyState === 'loading') { D.addEventListener('DOMContentLoaded', start); } else { start(); }
})();
