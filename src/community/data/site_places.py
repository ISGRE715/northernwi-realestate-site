"""python3 patch.py in.js -> js/isg-site-{hash}.min.js with the two new places"""
import json,sys,re,subprocess
s=open(sys.argv[1]).read();R=json.load(open('rings.json'))
P=lambda a:'['+','.join('{lat:%s,lng:%s,alt:0}'%(x,y) for x,y in a)+']'
N=[('/wi/cable/telemark-village/','telemark-village','Homes, homesites and condominiums'),('/wi/bayfield/port-superior/','port-superior','Condominiums and lake lots')]
def r(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
r('t.PLACES={','t.PLACES={'+''.join('"%s":{sub:"%s",ring:%s,outline:%s},'%(u,sub,P(R[k]['ring']),P(R[k]['outline'])) for u,k,sub in N))
r('"/wi/cornucopia/sawgrass/","/wi/bayfield/condos/"]','"/wi/cornucopia/sawgrass/","/wi/cable/telemark-village/","/wi/bayfield/port-superior/","/wi/bayfield/condos/"]')
r('["/wi/bayfield/bolder-pointe/","Bolder Pointe","Homesite community"]]','["/wi/bayfield/bolder-pointe/","Bolder Pointe","Homesite community"],["/wi/bayfield/port-superior/","Port Superior","Condominiums and lake lots"]]')
h=5381
import hashlib
n=hashlib.sha256(s.encode()).hexdigest()[:8];f='/root/northernwi-realestate-site/js/isg-site-%s.min.js'%n;open(f,'w').write(s);print(f,len(s));subprocess.run(['node','--check',f],check=True)
