"""State transfer returns -> community/sales.json, the Sales History on the Community Map.
  python3 -I src/community/data/sales.py "RETR 2026-12 ISG counties.xml" [more months]   adds those months
  python3 -I src/community/data/sales.py rows.json                                       same, from rows already read in the page
Run from the repo root. Months already in the file are replaced, so a rerun is safe.
Keeps date, price and how many lots went together. NEVER a name or an address: this repo is public.
A sale counts when money changed hands between unrelated parties for the whole property: price over $1,000, no fee exemption, conveyance type SALE
(or a land contract, SALE by another deed), relationship NONE, full ownership, whole parcels."""
import json, re, sys
KEY = json.load(open('src/community/data/lots-by-tax-number.json')); OUT = 'community/sales.json'

def rows(path):
    t = open(path, encoding='utf-8', errors='replace').read()
    if path.endswith('.json'): yield from json.loads(t); return
    month = re.search(r'(20\d\d-\d\d)', path.replace('\\', '/').split('/')[-1]).group(1)
    for p in re.split(r'(?=<Return[\s>])', t):
        if '<CountyCode>04<' not in p: continue
        g = lambda k: (re.findall(rf'<{k}>([^<]*)<', p) or [''])[0].strip(); a = lambda k: [x.strip() for x in re.findall(rf'<{k}>([^<]*)<', p)]
        yield [month, g('DocumentNumber'), g('RecordedDate'), g('ConveyanceDate'), g('DocumentType'), g('ConveyanceType'), g('GrantorGranteeRelationship'), g('Ownership'),
               g('Exemption'), g('EstimatedValue'), g('SalePrice'), a('ParcelNumber'), '/'.join(dict.fromkeys(a('PropertyUseType'))), '/'.join(dict.fromkeys(a('PartOfParcelTransferred')))]

def iso(d): m, dd, y = d.split('-'); return f'{y}-{m}-{dd}'
clean = lambda s: re.sub(r'\s+', ' ', s).strip()

def main(paths):
    try: old = json.load(open(OUT))
    except FileNotFoundError: old = dict(months=[], sales={})
    new, seen, months, left = {}, set(), set(), {}
    for path in paths:
        for mo, doc, rec, conv, kind, how, rel, own, exempt, est, price, parcels, use, part in rows(path):
            months.add(mo)
            lots = [KEY[clean(p)] for p in dict.fromkeys(parcels) if clean(p) in KEY]
            if not lots or doc in seen: continue
            seen.add(doc); price = round(float(price or 0))
            why = 'exempt' if exempt else 'no price' if price <= 1000 else 'related' if rel != 'NONE' else 'not a sale' if how != 'SALE' else 'share' if own != 'FULL' else 'part' if part != 'ALL' else ''
            if why: left[why] = left.get(why, 0) + 1; continue
            for l in lots: new.setdefault(l, []).append([iso(conv or rec), price, len(set(map(clean, parcels))), mo])
    sales = {l: [s for s in v if s[3] not in months] for l, v in old['sales'].items()}
    for l, v in new.items(): sales.setdefault(l, []).extend(v)
    sales = {l: sorted(v, reverse=True) for l, v in sorted(sales.items(), key=lambda q: int(q[0])) if v}
    done = sorted(set(old['months']) | months)
    json.dump(dict(through=done[-1], months=done, sales=sales), open(OUT, 'w'), separators=(',', ':'))
    print('months', len(done), done[0], 'to', done[-1], '| lots with a sale', len(sales), '| sales on lots', sum(map(len, sales.values())), '| left out', left)

if __name__ == '__main__': main(sys.argv[1:])
