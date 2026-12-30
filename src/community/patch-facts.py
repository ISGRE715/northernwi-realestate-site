"""Bolder Pointe's About facts and lot cards (Alex 2026-12-30): nothing that says where or how much may be built, no cutting
rule, no fee; shared wells as a question to us. Run at the package's root: python3 -I src/community/patch-facts.py OLD.js"""
import json,sys,os
def djb(s):
    h=5381
    b=s.encode('utf-16-le')
    for i in range(0,len(b),2): h=((h*33)^(b[i]|b[i+1]<<8))&0xffffffff
    return '%08x'%h
p='community/bolder-pointe.json'
raw=open(p,encoding='utf-8').read(); d=json.loads(raw)
drop=('Building area','Yearly maintenance fee','No-cut strip')
d['facts']=[f for f in d['facts'] if f[0] not in drop and f[0]!='Shared wells']+[['Shared wells','Ask us about availability','/contact/']]
for k in ('hatch','zone','keep'): d.pop(k,None)
d.pop('pipe',None)
for l in d['lots']:
    for k in ('ba','bd','nc','w','wp','wl'): l.pop(k,None)  # wells too: about 40 ft off, and nothing says who may join
    for k in ('z','q'):
        l[k]=[z for z in l.get(k,[]) if z[0]=='E']
open(p,'w',encoding='utf-8').write(json.dumps(d,ensure_ascii=False,separators=(',',':')))
old=sys.argv[1]; s=open(old,encoding='utf-8',newline='').read()
a="mk('isg-cm__v', c, f[1]); });\n    after.parentNode.insertBefore(sec, after.nextSibling);"
assert s.count(a)==1
b="var v = mk('isg-cm__v', c, f[2] ? '' : f[1]); if (f[2]) { var go = document.createElement('a'); go.href = f[2]; go.textContent = f[1]; go.style.cssText = 'color:inherit;text-decoration:underline;text-underline-offset:3px'; v.appendChild(go); } });\n    after.parentNode.insertBefore(sec, after.nextSibling);"
s=s.replace(a,b)
# four facts stand in one row from tablet width up, not three and one
a="if (d.facts.length < 4) g.classList.add('is-rows');"; assert s.count(a)==1
s=s.replace(a,a+" if (d.facts.length === 4) g.classList.add('is-four');")
a='.isg-cmfacts{display:grid;'; assert s.count(a)==1
four='@media(min-width:768px){.isg-cmfacts.is-four{grid-template-columns:repeat(4,1fr)!important} .is-four .isg-cmfact{border-top:0!important} .is-four .isg-cmfact:nth-child(4){border-left:1.5px solid #dcdce0!important;padding-left:20px!important}} '
s=s.replace(a,four+a)
# heights keep out from under the full screen button, which can arrive after they are drawn
a="host.querySelector('.isg-mgo') ? host.closest('.is-phone') ? 10 : host.closest('.cmf') ? 92 : 50 : 10;"; assert s.count(a)==1
s=s.replace("top = x > W - 52 && "+a,"top = x > W - 52 ? host.closest('.is-phone') ? 10 : host.closest('.cmf') ? 92 : 58 : 10;")
assert s.count('? 92 : 58 : 10;')==1
new='js/isg-community-'+djb(s)+'.js'
open(new,'w',encoding='utf-8',newline='').write(s); print(new)
