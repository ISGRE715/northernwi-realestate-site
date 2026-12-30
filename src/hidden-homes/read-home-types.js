/* Reads the dwelling type of every home for sale from Northwest Wisconsin MLS (feed 700), and prints stats/home-types.json.
   Run in a tab signed in to crm.lofty.com, with the Inter-State account open: paste it whole, wait about a minute, read window.HT.
   HT.state is "done" or says why it stopped. HT.file is the text of the file. Reads only, one request every 3 seconds.
   Nothing here is kept by hand: a home is on the list only because its MLS record says manufactured or mobile. */
window.HT={state:'reading',file:''};
(async function(){
  try{
    var all={},total=0,p=1,pages=1,mobile=[],newest=0;
    for(;p<=pages;p++){
      var r=await fetch('/admin/lead/alert/listings/168676?pageSize=200&page='+p+'&isSold=false&condition='+encodeURIComponent('{"data":{"mls":["700"]}}'),{credentials:'include'});
      if(!r.ok){HT.state='stopped: answer '+r.status;return;}
      var d=(await r.json()).data;
      if(!d||!d.searchResult){HT.state='stopped: no homes in the answer';return;}
      total=d.counts;pages=d.totalPage;
      d.searchResult.forEach(function(l){all[l.id]=l;});
      if(p<pages)await new Promise(function(k){setTimeout(k,3000);});
    }
    var ids=Object.keys(all);
    if(ids.some(function(i){return Number(all[i].mlsOrgId)!==700;})){HT.state='stopped: homes from another MLS in the answer';return;}
    if(ids.length<total*0.98){HT.state='stopped: read '+ids.length+' of '+total;return;}
    ids.forEach(function(i){
      newest=Math.max(newest,Number(i));
      if(/manufactured|mobile/i.test(all[i].dwellingType||''))mobile.push(Number(i));
    });
    if(!mobile.length){HT.state='stopped: no home has a mobile or manufactured type, so the field has probably changed';return;}
    mobile.sort(function(a,b){return a-b;});
    HT.file=JSON.stringify({generated:new Date().toISOString(),newest:newest,homes:ids.length,mobile:mobile});
    HT.state='done';
  }catch(e){HT.state='stopped: '+e.message;}
})();
