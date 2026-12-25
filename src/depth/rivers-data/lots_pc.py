# River lots and owners from the county parcel files on Alex's PC. Runs there; prints totals only: no owner, address or parcel number leaves the script.
# python3 -I lots_pc.py AUGMENTED_DIR WBIC_DELTAS OUT   (deltas: river numbers, each minus the one before, 100s written positive /100, others negative)
import csv,glob,sys,re,math,json,collections,statistics as st,zlib,base64
W=set();p=0
for d in map(int,open(sys.argv[2]).read().split(',')):
    p+=d*100 if d>=0 else -d; W.add(str(p))
def tm(lon,lat):
    a=6378137;f=1/298.257222101;e=f*(2-f);k=.9996;L=math.radians(lon+90);q=math.radians(lat);ep=e/(1-e);s,c,t=math.sin(q),math.cos(q),math.tan(q)**2
    n=a/math.sqrt(1-e*s*s);C=ep*c*c;A=L*c
    M=a*((1-e/4-3*e*e/64-5*e**3/256)*q-(3*e/8+3*e*e/32+45*e**3/1024)*math.sin(2*q)+(15*e*e/256+45*e**3/1024)*math.sin(4*q)-35*e**3/3072*math.sin(6*q))
    return 520000+k*n*(A+(1-t+C)*A**3/6+(5-18*t+t*t+72*C-58*ep)*A**5/120),-4480000+k*(M+n*math.tan(q)*(A*A/2+(5-t+9*C+4*C*C)*A**4/24+(61-58*t+t*t+600*C-330*ep)*A**6/720))
def n(v):
    try:return float(v)
    except:return 0
S={'NORTH':'N','SOUTH':'S','EAST':'E','WEST':'W','ROAD':'RD','DRIVE':'DR','LANE':'LN','STREET':'ST','AVENUE':'AVE','AV':'AVE','COURT':'CT','CIRCLE':'CIR','TRAIL':'TRL','TR':'TRL','POINT':'PT','HIGHWAY':'HWY','COUNTY':'CO','CTY':'CO','CTH':'CO HWY','PLACE':'PL','LAKE':'LK'}
def key(a):
    a=re.sub(r'\s+',' ',re.sub(r'[.,#]',' ',a.upper())).strip();a=re.sub(r'^([NSEW]) (\d+)\b',r'\1\2',a);a=re.sub(r'^(\d+)([NSEW])\b',r'\2\1',a)
    return ' '.join(S.get(x,x) for x in a.split())
def mailed(m):
    u=key(m);z=re.search(r'\b(\d{5})(?:[ -]?\d{4})?$',u);k=re.sub(r'[ -]*\d{5}(?:[ -]?\d{4})?$','',u);q=re.match(r'(.*) ([A-Z]{2})$',k)
    return (q[1] if q else k),(q[2] if q else ''),(z[1] if z else '')
R=collections.defaultdict(list);cnt=collections.Counter()
for f in sorted(glob.glob(sys.argv[1]+'/20* County SPD.csv')):
    for r in csv.DictReader(open(f,encoding='utf-8-sig')):
        w=r['WF_WBIC'].split('.')[0]
        if w not in W or n(r['WF_FT'])<=0 or not n(r['LATITUDE']):continue
        x,y=tm(n(r['LONGITUDE']),n(r['LATITUDE']));pub=r['AUXCLASS'].startswith('X');m=None
        if not pub and r['PSTLADRESS'].strip():
            b,s,z=mailed(r['PSTLADRESS']);site=mailed(r['SITEADRESS'])[0];no=b.split(' ')[0] if b else ''
            here=s in('WI','') and site and (b==site or b.startswith(site+' ') or site.startswith(b+' ') or (re.search(r'\d',no) and site.split(' ')[0]==no))
            zp=(r['ZCTA5CE20'] or r['ZIPCODE'])[:5];m=((b,s),0 if here else 1 if s=='WI' and z and z==zp else 2 if s=='WI' else 3 if s else 2)
        R[w].append((x,y,n(r['WF_FT']),n(r['IMPVALUE'])>0,m));cnt[f.split('/')[-1][11:-15]]+=1
print('sanity',[round(v) for v in tm(-91.4248,46.6168)],dict(cnt),len(R))
out=[];G=500
for w,ps in R.items():
    cells={(int(x//G)+i,int(y//G)+j) for x,y,*_ in ps for i in(-1,0,1) for j in(-1,0,1)}
    for cx,cy in sorted(cells):
        X,Y=cx*G+G/2,cy*G+G/2;q=[r for r in ps if abs(r[0]-X)<=1300 and abs(r[1]-Y)<=1300]
        if len(q)<3:continue
        o={}
        for r in q:
            if r[4]:o[r[4][0]]=min(o.get(r[4][0],9),r[4][1])
        c=collections.Counter(o.values());out.append([int(w),cx,cy,len(q),sum(r[3] for r in q),round(st.median(r[2] for r in q)),c[0],c[1],c[2],c[3]])
json.dump(out,open(sys.argv[3]+'.json','w'));b=base64.b64encode(zlib.compress(json.dumps(out,separators=(',',':')).encode(),9)).decode();open(sys.argv[3],'w').write(b);print(len(out),'cells',len(b))
