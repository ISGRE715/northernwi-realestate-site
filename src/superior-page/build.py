import sys,hashlib,os
h=os.path.dirname(os.path.abspath(__file__));s=open(h+'/superior-page.js').read()+('' if 'nofull' in sys.argv else open(h+'/full.js').read().replace('(SIGHTS)',open(h+'/sights.json').read().strip())) # nofull: without full screen on phones
for a in sys.argv: # md1, md2, md3: which way full screen shows the places
    if a in ('md1','md2','md3'): s=s.replace('var MD=1','var MD='+a[2])
if 'mdtry' in sys.argv: s=s.replace('var MD=1,','var MD,').replace('open.n=0;','open.n=0;MD=W.__md||1;') # one file to look at all three on one page load
s=s.replace('__DATA__ is','(DATA) is').replace('__DATA__',open(h+'/data.json').read().strip());assert '\\' not in s
f='isg-superior-'+hashlib.md5(s.encode()).hexdigest()[:8]+'.js';open(h+'/../../js/'+f,'w').write(s);print(f,len(s))
