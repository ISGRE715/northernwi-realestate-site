(function () {
  function isgAlign() {
    var c = document.getElementById('isg-about');
    if (!c || !c.parentElement) return;
    var p = c.parentElement.getBoundingClientRect(), o = c.getBoundingClientRect();
    c.style.setProperty('--isg-l', Math.max(16, Math.round(p.left - o.left)) + 'px');
    c.style.setProperty('--isg-r', Math.max(16, Math.round(o.right - p.right)) + 'px');
  }
  isgAlign();
  window.addEventListener('resize', isgAlign);
  window.addEventListener('load', isgAlign);
  setTimeout(isgAlign, 600);
  setTimeout(isgAlign, 2000);
})();
