// Main site script: swaps for round two of the speed pass. Used with fix/patch-min.js.
//   node fix/patch-min.js /home/claude/work/live/isg-site-a8a5a942.min.js fix/out fix/site.patch.js --name isg-site
module.exports = [
  {
    why: 'a listing row that gets more homes than it was built with: collect the new slides (was: one carousel call per home, and the carousel takes itself apart and rebuilds on every call)',
    find: 'for(var l=0;l<s;l++){var c=o.cloneNode(true);[].forEach.call(c.querySelectorAll(".af-status-badge, .isg-chip")',
    put: 'for(var l=0,isgQ=[];l<s;l++){var c=o.cloneNode(true);[].forEach.call(c.querySelectorAll(".af-status-badge, .isg-chip")'
  },
  {
    why: 'and hand them to the carousel in one call: it appends every element it is given, in order, then rebuilds once',
    find: 'g.appendChild(c);d.appendChild(g);try{jQuery(a).slick("slickAdd",d)}catch(t){}}if(!t.classList.con',
    put: 'g.appendChild(c);d.appendChild(g);isgQ.push(d)}if(isgQ.length){try{jQuery(a).slick("slickAdd",isgQ)}catch(t){}}if(!t.classList.con'
  }
];
