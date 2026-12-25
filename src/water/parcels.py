# parcels.py AUGMENTED_DIR OUT_JSON : the one count of shoreline parcels per lake, for every page and map. Run on the PC after any county parcel file changes.
# Totals only: {wbic: [parcels touching the lake, feet of frontage tagged on them]}. No owner, address or parcel number is written.
import csv,glob,collections,json,sys
csv.field_size_limit(10**8); n=collections.Counter(); ft=collections.Counter()
files=sorted(glob.glob(sys.argv[1]+'/20* County SPD.csv'))
for f in files:
    for r in csv.DictReader(open(f,encoding='utf-8-sig',errors='replace',newline='')):
        try: v=float(r['WF_FT'] or 0)
        except ValueError: continue
        if v>0 and r['WF_WBIC']: k=r['WF_WBIC'].split('.')[0]; n[k]+=1; ft[k]+=v
json.dump({'from':[f.replace('\\','/').split('/')[-1] for f in files],'lakes':{k:[n[k],round(ft[k])] for k in sorted(n)}},open(sys.argv[2],'w'),separators=(',',':')); print(len(files),'county files,',len(n),'lakes')
