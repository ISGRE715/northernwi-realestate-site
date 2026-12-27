/* Marks a listing or sold page shown in its computer version (html.isg-pc), for the style block isg-ld-between-css. Reads the browser's name
   after isg-ld-tablet has settled it, the same thing the listing plugin reads. Must stay below isg-ld-tablet. Backslash-free. */
(function () {
  if (!/^[/](listing-detail|sold-listing[/]detail)[/]/.test(location.pathname)) return;
  if (!/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)) document.documentElement.classList.add('isg-pc');
})();
