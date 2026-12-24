/* THE TOP BAR OF EVERY FULL SCREEN MAP (2026-12-23). Alex: "this goes for all full screen maps, the top part feels a bit crude. all the
   buttons and the title and whatnot". One file for the county, town and /wi/ maps; its look is changed here and nowhere else.
   isgMapBar(box, {title, close, reset, modes:[[key,label],...], cur, go}) puts the bar at the top of box and gives back
     el        the bar
     moved(b)  shows Reset only once the map has left its opening view
     mark(k)   moves the line to that map's name */
(function(){
var W=window,D=document;if(W.isgMapBar){return}
var st=D.createElement('style');st.id='isg-mapbar-css';st.textContent='__CSS__';D.head.appendChild(st);
function el(t,c,p,x){var e=D.createElement(t);e.className=c;if(x!=null){e.textContent=x}p.appendChild(e);if(t==='button'){e.type='button'}return e}
var DRAW={close:'M4 4 18 18M18 4 4 18',reset:'M4.2 8.2A7.4 7.4 0 1 1 3.6 12M4 3.6v4.8h4.8'};
function icon(k,label,p,f){var b=el('button','isg-mbar__i is-'+k,p);b.setAttribute('aria-label',label);b.innerHTML='<svg viewBox="0 0 22 22" aria-hidden="true"><path d="'+DRAW[k]+'"/></svg>';
  b.addEventListener('click',function(e){e.stopPropagation();f()});return b}
W.isgMapBar=function(box,o){
  var bar=el('div','isg-mbar',box),me={el:bar},btn={},s=null,on=o.cur;box.insertBefore(bar,box.firstChild);
  var t=el('div','isg-mbar__t',bar,o.title);
  /* the name is as big as its place allows: beside two lines of buttons one word to a line, up to 34px; beside one line of them, up to 30px; never under 20 */
  function size(){var two=s&&W.innerWidth<600,cap=two?34:W.innerHeight<=480?24:30,w=0;t.textContent='';t.style.fontSize='20px';
    (two?String(o.title).split(' '):[o.title]).forEach(function(x,i){if(i){t.appendChild(D.createTextNode(' '))}var e=el('span','',t,x);e.style.whiteSpace='nowrap';w=Math.max(w,e.getBoundingClientRect().width);if(two){e.style.display='block'}});
    if(w&&t.clientWidth){t.style.fontSize=Math.max(20,Math.min(cap,Math.floor(20*(t.clientWidth-2)/w)))+'px'}}
  function slide(still){if(!s||!bar.isConnected){return}var b=btn[on],w=b.offsetWidth-parseFloat(getComputedStyle(b).letterSpacing||0);if(!b.offsetWidth){return}
    s.classList.toggle('is-still',!!still);s.style.setProperty('--x',b.offsetLeft+'px');s.style.setProperty('--w',w+'px')}
  me.mark=function(k,still){on=k;Object.keys(btn).forEach(function(q){btn[q].classList.toggle('is-on',q===k);btn[q].setAttribute('aria-pressed',q===k?'true':'false')});slide(still)};
  if(o.modes&&o.modes.length>1){s=D.createElement('div');s.className='isg-mbar__s';s.setAttribute('role','group');s.setAttribute('aria-label','Map');
    o.modes.forEach(function(m){btn[m[0]]=el('button','isg-mbar__m',s,m[1]);btn[m[0]].addEventListener('click',function(e){e.stopPropagation();o.go(m[0])})})}
  var r=icon('reset','Show the whole map',bar,o.reset);icon('close','Close the map',bar,o.close);r.classList.add('is-off');
  if(s){bar.classList.add('is-two');bar.appendChild(s);order();me.mark(on,true)}size();
  function lay(){if(s){order()}size();slide(true)}
  if(W.ResizeObserver){new ResizeObserver(lay).observe(bar)}if(D.fonts&&D.fonts.ready){D.fonts.ready.then(lay)}
  /* on one line the names come before the icons, for the eye and for the keyboard */
  function order(){var wide=W.innerWidth>=600,at=wide?r:null;if(s.nextSibling!==at){bar.insertBefore(s,at)}}
  me.moved=function(b){r.classList.toggle('is-off',!b)};
  return me};
})();
