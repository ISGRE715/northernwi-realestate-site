"""Builds the area guide dropdown lists: each /wi/ page gets only the places that belong with it.
Usage: python3 -I build.py inputs_dir out.json   (see README.md for the inputs and the rule)
"""
import json, math, sys, glob, os, collections
IN, OUT = sys.argv[1], sys.argv[2]
rd = lambda f: json.load(open(os.path.join(IN, f)))
guides = rd('area-guides.json')['guides']
wi = rd('mapdata.json')['wi']
W = {}
for f in glob.glob(os.path.join(IN, 'isg-waters-*.json')): W.update(json.load(open(f)))
EXTRA = rd('extra.json')        # pages newer than area-guides.json, and town points the map lacks

TOWN_MI, TOWN_N, TOWN_MIN = 20, 8, 4
LAKE_MI, LAKE_N = 10, 10
COUNTY_LAKES = 12

# ---- positions, as lat/lng
lng0, lat0, kx, ky = wi['pj'][:4]
unmap = lambda x, y: (lat0 - y / ky, lng0 + x / (ky * kx))
def wtm(x, y):  # Wisconsin Transverse Mercator (EPSG:3071) to lat/lng
    a, f = 6378137.0, 1 / 298.257222101
    e2 = f * (2 - f); ep = e2 / (1 - e2); k0 = .9996
    M = (y + 4480000) / k0
    mu = M / (a * (1 - e2 / 4 - 3 * e2**2 / 64 - 5 * e2**3 / 256))
    e1 = (1 - math.sqrt(1 - e2)) / (1 + math.sqrt(1 - e2))
    p = mu + (1.5 * e1 - 27 * e1**3 / 32) * math.sin(2 * mu) + (21 * e1**2 / 16 - 55 * e1**4 / 32) * math.sin(4 * mu) + 151 * e1**3 / 96 * math.sin(6 * mu)
    C, T = ep * math.cos(p)**2, math.tan(p)**2
    N = a / math.sqrt(1 - e2 * math.sin(p)**2); R = a * (1 - e2) / (1 - e2 * math.sin(p)**2)**1.5
    D = (x - 520000) / (N * k0)
    la = p - N * math.tan(p) / R * (D**2 / 2 - (5 + 3 * T + 10 * C - 4 * C * C - 9 * ep) * D**4 / 24)
    lo = (D - (1 + 2 * T + C) * D**3 / 6) / math.cos(p)
    return math.degrees(la), -90 + math.degrees(lo)
def miles(a, b):
    dy = (a[0] - b[0]) * 69.05; dx = (a[1] - b[1]) * 69.17 * math.cos(math.radians((a[0] + b[0]) / 2))
    return math.hypot(dx, dy)

P = {}
def add(path, name, note=''):
    seg = path.strip('/').split('/')
    p = P[path] = dict(path=path, name=name, note=note, parent=None, counties=[], pt=None, acres=0, seg=seg)
    w = W.get(path)
    if path == '/wi/': p['kind'] = 'state'
    elif path == '/wi/lake-superior/': p['kind'] = 'great'
    elif w and w['kind'] == 'chain': p['kind'] = 'chain'
    elif w: p['kind'] = 'lake'
    elif len(seg) >= 3: p['kind'] = 'condo' if 'condos' in seg[2:] else 'community'
    elif seg[1].endswith('-county'): p['kind'] = 'county'
    else: p['kind'] = 'town'
    if len(seg) >= 3: p['parent'] = '/wi/' + seg[1] + '/'
    if w:
        p['counties'] = ['/wi/' + c.lower() + '-county/' for c in w['counties']]
        p['acres'], p['wbics'] = w['acres'], [str(m[1]) for m in w['members']]
        p['near'] = w['towns'][0] if w['towns'] else ''
        if p['kind'] != 'great':
            x0, y0, s = w['map']['pj']; mb = [m for m in w['map']['mb'] if m[3]]
            p['pts'] = [wtm(x0 + m[4] * s, y0 - m[5] * s) for m in mb if m[4] >= 0] or [wtm(x0 + w['map']['w'] / 2 * s, y0 - w['map']['h'] / 2 * s)]
            p['pt'] = p['pts'][0]
    if p['kind'] == 'town':
        c = [x for x in ('ashland barron bayfield burnett douglas iron price rusk sawyer washburn').split() if x.title() + ' County' in note]
        p['counties'] = ['/wi/' + x + '-county/' for x in c]
        bare = name.replace('City of ', '')
        xy = wi['tl'].get({'Madeline Island': 'La Pointe'}.get(bare, bare))
        p['pt'] = tuple(EXTRA['points'][path]) if path in EXTRA['points'] else unmap(*xy)
        p['pts'] = [p['pt']]
for g in guides: add(*g)
for e in EXTRA['pages']: 
    if e[0] not in P: add(*e)
for k, w in W.items():
    if k not in P and k in EXTRA['live']: add(k, w['name'])
missing = set(EXTRA['live']) - set(P); gone = set(P) - set(EXTRA['live'])
assert not missing and not gone, (missing, gone)

of = lambda *k: [p for p in P.values() if p['kind'] in k]
names = collections.Counter(p['name'] for p in of('lake'))
for p in P.values():
    p['label'] = p['name']
    if p['kind'] == 'lake' and names[p['name']] > 1:
        p['label'] += ' (%s)' % (p['near'] or p['counties'][0].split('/')[2].replace('-county', '').title() + ' County')
dl = collections.Counter(p['label'] for p in of('lake'))
for p in of('lake'):
    if dl[p['label']] > 1: p['label'] = p['label'][:-1] + ', %s acres)' % format(round(p['acres']), ',')
# condos hub reads as a place on its own
abc = lambda L: sorted(L, key=lambda p: p['label'].replace('City of ', '').lower())
dist = lambda a, b: min(miles(x, y) for x in a['pts'] for y in b['pts'])
def near(p, kinds, mi, n, least=0, skip=()):
    c = sorted(((dist(p, q), q) for q in of(*kinds) if q is not p and q['path'] not in skip), key=lambda t: t[0])
    return abc([q for i, (d, q) in enumerate(c[:n]) if d <= mi or i < least])
def inside(t):  # everything filed under a town: communities, chains, the condo page
    return [q for q in P.values() if q['parent'] == t['path'] and (q['kind'] != 'condo' or q['seg'][-1] == 'condos')]
shore = ['/wi/' + s + '/' for s in W['/wi/lake-superior/']['shore']]
sup = P['/wi/lake-superior/']
short = lambda p: p['name'].replace('City of ', '')
counties = lambda p: abc([P[c] for c in p['counties'] if c in P])
def groups(p):
    k = p['kind']; G = []
    if k == 'state': return [['Counties', abc(of('county'))]]
    if k == 'county':
        G.append(['Towns in ' + p['name'], abc([q for q in of('town') if p['path'] in q['counties']])])
        big = sorted([q for q in of('lake') if p['path'] in q['counties']], key=lambda q: -q['acres'])
        L = abc(big[:COUNTY_LAKES])
        if p['path'] in sup['counties']: L = [sup] + L
        G.append(['Largest lakes' if len(big) > COUNTY_LAKES else 'Lakes', L])
        G.append(['Other counties', abc([q for q in of('county') if q is not p])])
        return G
    if k == 'great':
        return [['Towns on the lake', abc([P[s] for s in shore])], ['Counties', counties(p)]]
    if k == 'lake':
        ch = [c for c in of('chain') if set(c['wbics']) & set(p['wbics'])]
        mates = [q for q in of('lake') if q is not p and any(set(q['wbics']) & set(c['wbics']) for c in ch)]
        for c in ch: G.append(['Same chain', [c] + abc(mates)]); break
        G.append(['Nearby lakes', near(p, ['lake'], LAKE_MI, LAKE_N, 3, [m['path'] for m in mates])])
        G.append(['Nearby towns', near(p, ['town'], TOWN_MI, 5, 3)])
    elif k == 'chain':
        m = [q for q in of('lake') if set(q['wbics']) & set(p['wbics'])]
        G.append(['Lakes on this chain', abc(m)])
        G.append(['Nearby lakes', near(p, ['lake'], LAKE_MI, LAKE_N, 3, [q['path'] for q in m])])
        G.append(['Nearby towns', near(p, ['town'], TOWN_MI, 5, 3)])
        p['counties'] = p['counties'] or P[p['parent']]['counties']
    else:
        t = p if k == 'town' else P[p['parent']]
        own = abc(inside(t))
        if k == 'town': G.append(['In ' + short(t), own])
        else: G.append(['In ' + short(t), [t] + own])
        if k == 'condo':
            hub = P[t['path'] + 'condos/']
            G = [['Condominiums', [hub] + abc([q for q in of('condo') if q is not hub])], ['In ' + short(t), [t] + [q for q in own if q is not hub]]]
        if k != 'condo': 
            L = near(t, ['lake'], LAKE_MI, LAKE_N, 0)
            if t['path'] in shore: L = [sup] + L
            G.append(['Nearby lakes', L])
        G.append(['Nearby towns', near(t, ['town'], TOWN_MI, TOWN_N, TOWN_MIN)])
        p['counties'] = t['counties']
    G.append(['County' if len(p['counties']) == 1 else 'Counties', counties(p)])
    return G
order = sorted(P); ix = {k: i for i, k in enumerate(order)}
lists = {}
for k in order:
    lists[ix[k]] = [[t, [ix[q['path']] for q in L if q['path'] != k]] for t, L in groups(P[k])]
    lists[ix[k]] = [g for g in lists[ix[k]] if g[1]]
out = {'p': [[k, P[k]['label']] for k in order], 'g': [lists[i] for i in range(len(order))]}
json.dump(out, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
if len(sys.argv) > 3:
    for k in sys.argv[3:]:
        print('\n' + k, P[k]['label'])
        for t, L in out['g'][ix[k]]: print('  %s: %s' % (t, ', '.join(out['p'][i][1] for i in L)))
n = sorted((sum(len(g[1]) for g in lists[i]), order[i]) for i in lists)
print(len(order), 'pages; shortest', n[:4], 'longest', n[-4:])
print('bytes', os.path.getsize(OUT))
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'around.js')).read()
js = src.replace('/*DATA*/0', json.dumps(out, ensure_ascii=True, separators=(',', ':')))
import hashlib
name = 'isg-around-%s.js' % hashlib.sha256(js.encode()).hexdigest()[:8]
open(os.path.join(os.path.dirname(OUT), name), 'w').write(js); print(name, len(js))
