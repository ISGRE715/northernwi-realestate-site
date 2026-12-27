/* Refresh of EVERY published page, lists 1 to 23, after a Scripts & Metas save (12/27). Keep this text in sessionStorage isgE and run it on each list.
   Per list: E.go(n) opens Bulk edit and returns the button's place | real click on Update | wait 12 s | E.done(n+1) checks and moves on.
   Pages with their own template, and 1954, 1959, 2565, are skipped and named: refresh those from their own edit screens. */
window.E={
base:'/wp-admin/edit.php?post_type=page&post_status=publish&show_custom_pages=1&paged=',
snap:function(){var o={};document.querySelectorAll('#the-list tr[id^="post-"]').forEach(function(r){var id=r.id.slice(5),d=document.getElementById('inline_'+id);if(!d)return;var g=function(q){var e=d.querySelector(q);return e?e.textContent:''};o[id]=[g('.post_title'),g('.post_name'),g('.page_template'),g('.post_parent'),g('.post_author'),g('._status')]});return o},
on:function(){return +(new URLSearchParams(location.search).get('paged')||1)},
go:async function(n){if(E.on()!==n)throw new Error('on list '+E.on()+' not '+n);var s=E.snap(),all=Object.keys(s),skip=all.filter(function(i){return ({1954:1,1959:1,2565:1})[i]||(s[i][2]&&s[i][2]!=='default')||s[i][5]!=='publish'}),ids=all.filter(function(i){return skip.indexOf(i)<0});
if(!ids.length)throw new Error('none on '+n);sessionStorage.setItem('isgSnap',JSON.stringify(s));
document.querySelectorAll('#the-list input[name="post[]"]').forEach(function(b){b.checked=ids.indexOf(b.value)>=0});
document.getElementById('bulk-action-selector-top').value='edit';document.getElementById('doaction').click();
await new Promise(function(r){setTimeout(r,1200)});var b=document.getElementById('bulk-edit');
var set=[...b.querySelectorAll('select')].filter(function(e){return e.value!=='-1'&&e.value!==''}).map(function(e){return e.name+'='+e.value}).concat([...b.querySelectorAll('input:checked')].map(function(e){return e.name}),[...b.querySelectorAll('textarea')].filter(function(e){return e.value}).map(function(e){return e.name}));
if(set.length)throw new Error('fields set: '+set.join(' '));sessionStorage.setItem('isgPick',String(ids.length));
var u=document.querySelector('#the-list #bulk_edit');u.scrollIntoView({block:'center'});await new Promise(function(r){setTimeout(r,300)});var q=u.getBoundingClientRect();
return n+': '+ids.length+' of '+all.length+' | skipped '+skip.map(function(i){return i+' '+s[i][1]}).join(', ')+' | button '+Math.round(q.left+q.width/2)+','+Math.round(q.top+q.height/2)+' of '+innerWidth},
at:function(x,y){var e=document.elementFromPoint(x,y);if(!e||!e.closest('#bulk_edit'))throw new Error('button not at '+x+','+y+': '+(e&&e.outerHTML.slice(0,80)));return 'ok'},
done:function(next){var a=JSON.parse(sessionStorage.getItem('isgSnap')),b=E.snap(),bad=Object.keys(b).filter(function(i){return a[i]&&JSON.stringify(a[i])!==JSON.stringify(b[i])}).map(function(i){return b[i][1]});
var m=((document.querySelector('#message,.notice.updated')||{}).textContent||'').match(/([0-9]+) pages? updated/),p=+sessionStorage.getItem('isgPick');
if(!m||+m[1]!==p||bad.length)throw new Error('stop: picked '+p+', answer '+(m&&m[0])+', changed '+bad.join(' '));
var d=JSON.parse(sessionStorage.getItem('isgDoneE')||'[]');d.push(p);sessionStorage.setItem('isgDoneE',JSON.stringify(d));sessionStorage.setItem('isgPick','0');
if(next)setTimeout(function(){location.href=E.base+next},300);return m[0]+' | lists '+d.length+' | total '+d.reduce(function(a,b){return a+b},0)+' | answer ms '+Math.round(performance.getEntriesByType('navigation')[0].responseStart)}
};
