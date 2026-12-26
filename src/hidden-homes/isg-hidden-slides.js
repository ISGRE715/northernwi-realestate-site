/* ISG: takes one hidden home out of a carousel. Called by isg-no-timeshare in the Head box, which decides which homes. */
(function(){
  window.isgDropSlide=function(box,s){
    if(!window.jQuery||!jQuery.fn.slick)return;
    /* where the slide stands now: the carousel never renumbers its slides after one is taken out */
    var n=[].filter.call(s.parentNode?s.parentNode.children:[],function(x){return !x.classList.contains('slick-cloned');}).indexOf(s);
    if(n>=0)jQuery(box).slick('slickRemove',n);
  };
  if(window.isgHidden&&isgHidden.again)isgHidden.again();
})();
