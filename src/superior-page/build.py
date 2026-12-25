import sys,hashlib,os
h=os.path.dirname(os.path.abspath(__file__));s=open(h+'/superior-page.js').read()+('' if 'nofull' in sys.argv else open(h+'/full.js').read().replace('(SIGHTS)',open(h+'/sights.json').read().strip())) # nofull: without full screen on phones
s=s.replace('__DATA__ is','(DATA) is').replace('__DATA__',open(h+'/data.json').read().strip());assert '\\' not in s
f='isg-superior-'+hashlib.md5(s.encode()).hexdigest()[:8]+'.js';open(h+'/../../js/'+f,'w').write(s);print(f,len(s))
