"""Shapes for isg-clickmap: one small file for the ten counties, one per county.

    python3 -I src/clickmap/build_data.py MAPDATA.json SITE_BUNDLE.js GUIDES.json LAKES.json

Nothing is redrawn. Land, zips, lakes and rivers are the county maps' own shapes (isg-mapdata-*.json); the Lake Superior
shore and the Apostle Islands are the home page landmass (WIX in the site bundle). Needs shapely. Writes clickmap/*.json.
"""
import json, os, re, sys
from shapely.geometry import Polygon, box, shape, LineString, MultiLineString
from shapely.ops import unary_union, polylabel, linemerge
from shapely import affinity, make_valid, set_precision

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'clickmap')
M = 111320.0
mapdata, bundle, guides, lakes = [open(a, encoding='utf-8').read() for a in sys.argv[1:5]]
D = json.loads(mapdata); C = D['c']; WI = D['wi']
GUIDES = {g[0] for g in json.loads(guides)['guides']}
LAKES = json.loads(lakes)
TIGER = {f['properties']['NAME']: shape(f['geometry']) for f in json.load(open(os.path.join(ROOT, 'geo/wi-shapes.json')))['c']['features']}


def rings(p):
    out = []; x = y = 0; cur = None
    for c, b in re.findall('([A-Za-z])([^A-Za-z]*)', p):
        n = [float(v) for v in re.findall(r'-?\d*\.?\d+', b)]
        if c in 'zZ':
            x, y = cur[0]; continue
        assert c in 'MlL', 'path letter ' + c
        for i in range(0, len(n) - 1, 2):
            if c == 'M' and i == 0:
                x, y = n[0], n[1]; cur = [(x, y)]; out.append(cur); continue
            if c == 'l': x += n[i]; y += n[i + 1]
            else: x, y = n[i], n[i + 1]
            cur.append((x, y))
    return out


def polys(g):
    if g.is_empty: return []
    return [q for q in getattr(g, 'geoms', [g]) for q in (polys(q) if hasattr(q, 'geoms') else [q]) if q.geom_type == 'Polygon']


def geom(p):
    g = Polygon()
    for r in rings(p):
        if len(r) > 3: g = g.symmetric_difference(Polygon(r).buffer(0))
    return g


def rel(pts, close):
    q = [(round(x * 10), round(y * 10)) for x, y in pts]; d = [q[0]]
    for a in q[1:]:
        if a != d[-1]: d.append(a)
    if close and len(d) > 1 and d[-1] == d[0]: d.pop()
    if len(d) < (3 if close else 2): return ''
    f = lambda v: ('%.1f' % (v / 10)).replace('.0', '') if v % 10 == 0 else '%.1f' % (v / 10)
    return 'M%s %sl' % (f(d[0][0]), f(d[0][1])) + ' '.join('%s %s' % (f(b[0] - a[0]), f(b[1] - a[1])) for a, b in zip(d, d[1:])) + ('z' if close else '')


def path(g, tol=0, least=0):
    out = []
    for p in polys(g):
        if p.area < least: continue
        if tol: p = p.simplify(tol)
        for r in [p.exterior] + list(p.interiors): out.append(rel(list(r.coords), True))
    return ''.join(out)


def lines(g):
    g = linemerge(g) if g.geom_type == 'MultiLineString' else g
    return ''.join(rel(list(l.coords), False) for l in getattr(g, 'geoms', [g]) if l.geom_type == 'LineString' and l.length > .4)


def slug(s): return s.lower().replace(' ', '-')


def zip_url(z, name):
    """The town's own page when there is one, else the zip address, which the site sends to its search."""
    u = '/wi/' + slug(name) + '/'
    return u if u in GUIDES else '/wi/' + z + '/'


BIG = {'Superior', 'Ashland', 'Rice Lake'}
CITY = BIG | {'Mellen', 'Bayfield', 'Washburn', 'Hurley', 'Montreal', 'Park Falls', 'Phillips', 'Hayward', 'Spooner', 'Shell Lake', 'Ladysmith', 'Barron', 'Chetek', 'Cumberland'}


def tier(n): return 1 if n in BIG else 2 if n in CITY else 3


def nm(k): return k.replace('-county', '').title()


def mover(pj):
    """A county map's units to the /wi/ map's units."""
    s = pj[3] / M; W = WI['pj']; t = W[3] / pj[3]
    dx = (pj[0] - W[0]) * W[2] * W[3]; dy = (W[1] - pj[1]) * W[3]
    kx = W[2] / pj[2]  # each county map stretches longitude for its own latitude
    return [t * kx, 0, 0, t, pj[4] * s * t * kx + dx, pj[5] * s * t + dy]


def words(s): return ' '.join(sorted(w for w in re.sub('[^a-z0-9 ]', '', s.lower()).split() if w not in ('lake', 'of')))


def lake_url(name, county):
    for r in LAKES:
        if r[0] and words(r[1]) == words(name) and nm(county) in str(r[2]): return r[0]
    return ''


def save(name, o):
    p = os.path.join(OUT, name + '.json')
    json.dump(o, open(p, 'w', encoding='utf-8'), separators=(',', ':'), ensure_ascii=False)
    print('%-20s %4d KB  %3d areas' % (name, os.path.getsize(p) // 1024, len(o['a'])))


def borders(shapes, outer):
    """White lines run between areas only, never along the outside or the shore."""
    edge = []; near = [s.buffer(.6) for s in shapes]
    for i, s in enumerate(shapes):
        for j in range(i + 1, len(shapes)):
            if near[i].intersects(shapes[j]): edge.append(s.boundary.intersection(near[j]))
    solid = outer.buffer(1, join_style=2).buffer(-1, join_style=2)
    return unary_union(edge).difference(solid.boundary.buffer(.5)).simplify(.1)


os.makedirs(OUT, exist_ok=True)
WIX = dict((m.group(1), m.group(2)) for m in re.finditer(r'(?:WIX=\{|WIX\.)(\w+)[:=]"([^"]*)"', bundle))
SUP = geom(WIX['SUP'])

# the ten counties
land = {}; towns = []; water = []; seen = []
for k, c in C.items():
    mv = mover(c['pj']); put = lambda p: affinity.affine_transform(geom(p), mv)
    land[k] = put(c['land']).buffer(0)
    for z in c['z']:
        g = put(z[2]).buffer(0).intersection(land[k])
        pt = affinity.affine_transform(LineString([(z[3], z[4]), (z[3], z[4] + 1)]), mv).coords[0]
        towns.append([k, z[0], z[1], g, pt])
    for l in c['l']:
        if l[1] >= 400:
            g = put(l[2]).buffer(0)
            if not any(g.intersection(o).area > .3 * min(g.area, o.area) for o in seen): seen.append(g); water.append((l[1], g))
W = WI['pj']; lon = lambda x: W[0] + x / (W[2] * W[3]); lat = lambda y: W[1] - y / W[3]
have = unary_union(list(land.values())).buffer(1)
for p in polys(SUP):
    for hole in p.interiors:
        isl = Polygon(hole); q = isl.representative_point()
        if isl.area < .4 or isl.intersects(have): continue
        from shapely.geometry import Point
        for k in ('ashland-county', 'bayfield-county'):
            if TIGER[nm(k) + ' County'].contains(Point(lon(q.x), lat(q.y))): land[k] = unary_union([land[k], isl]); break
# neighbours were simplified apart, so close the hairlines between them and let nothing overlap
done = Polygon(); order = list(land)
for k in order:
    g = land[k].buffer(.6, join_style=2).buffer(-.6, join_style=2); g = unary_union([g, land[k]]).difference(done); land[k] = g; done = unary_union([done, g])
allc = done.buffer(.9, join_style=2).buffer(-.9, join_style=2)
for p in polys(allc.difference(done)):
    k = max(order, key=lambda q: land[q].buffer(.2).intersection(p).area)
    land[k] = unary_union([land[k], p.buffer(.01)])
done = unary_union(list(land.values()))
# the lake is a rectangle: straight down from Douglas's shore on the west and Iron's on the east (county map rule)
box_of = lambda k: affinity.affine_transform(geom(C[k]['sup']), mover(C[k]['pj'])).bounds
x0 = box_of('douglas-county')[0]; x1 = box_of('iron-county')[2]; b = done.bounds; pad = 14; top = b[1] - pad
foot = max(box_of('iron-county')[3], box_of('ashland-county')[3])
bits = sorted(polys(box(x0, top, x1, foot).difference(done)), key=lambda p: -p.area); lake = bits[0].buffer(.05)
for p in bits[1:]:  # Superior Bay, behind Wisconsin Point
    if p.area > 3: lake = unary_union([lake, p.buffer(.05)])
for p in polys(lake.difference(lake.buffer(-.5).buffer(.9))):  # a thread of lake left down the land's straight edge
    if p.bounds[3] - p.bounds[1] > 12 and p.bounds[2] - p.bounds[0] < 2: lake = lake.difference(p.buffer(.1))
lake = max(polys(lake), key=lambda p: p.area) if not lake.is_empty else lake
fx, fy, fw, fh = b[0] - 4, top, b[2] - b[0] + 8, b[3] - top + 4
sh = lambda g: affinity.translate(g, -fx, -fy)
big = lambda g: max(polys(g), key=lambda p: p.area)
areas = []
for k in order:
    p = polylabel(big(land[k]), .5); g = sh(land[k])
    areas.append([k, nm(k) + ' County', '', path(g, .12, .3), round(p.x - fx, 1), round(p.y - fy, 1), '/wi/' + k + '/', '', 1])
# one town is one place, even where its zip crosses a county line; two towns that share a zip stay two
one = {}
for k, z, name, g, pt in towns:
    g = unary_union(polys(g.intersection(land[k])))
    if not g.is_empty: one.setdefault((z, name), []).append((g, pt, nm(k)))
rows = []; merged = []
for (z, name), q in one.items():
    q.sort(key=lambda t: -t[0].area); g = unary_union([t[0].buffer(.4, join_style=2) for t in q]).intersection(done) if len(q) > 1 else q[0][0]
    merged.append(g); cs = [t[2] for t in q]; pt = q[0][1]
    where = cs[0] + ' County' if len(cs) == 1 else ', '.join(cs[:-1]) + ' & ' + cs[-1] + ' Counties'
    rows.append([z + '|' + slug(name), name, z, path(sh(g), .12, .3), round(pt[0] - fx, 1), round(pt[1] - fy, 1), zip_url(z, name), where, tier(name)])
region = {'n': 'Northern Wisconsin', 'W': round(fw, 1), 'H': round(fh, 1), 'pj': [W[0], W[1], W[2], W[3], round(-fx, 2), round(-fy, 2)],
          'land': path(sh(done), .12, .3), 'sup': path(sh(lake), .12), 'supl': [round((x0 + x1) / 2 - fx, 1), 0],
          'lk': [['', a, path(sh(g), .1, .2), ''] for a, g in water], 'rv': [],
          'b': lines(borders([sh(land[k]) for k in order], sh(done)))}
q = polylabel(affinity.scale(sh(lake), 1, 3, origin=(0, 0)), 1); region['supl'] = [round(q.x, 1), round(q.y / 3, 1)]
save('counties', dict(region, a=areas, lk=[l for l in region['lk'] if l[1] >= 1000]))
save('towns', dict(region, a=rows, b2=lines(borders([sh(g) for g in merged], sh(done)))))

# one county at a time, in its own map's units
for k, c in C.items():
    L = geom(c['land']); S = geom(c['sup']) if c['sup'] else Polygon()
    bb = unary_union([L, S]).bounds if c['sup'] else L.bounds; ox, oy = bb[0] - 6, bb[1] - (0 if c['sup'] else 6)
    mv = lambda g: affinity.translate(g, -ox, -oy); s = c['pj'][3] / M
    raw = lambda p, close=True: ''.join(rel([(x - ox, y - oy) for x, y in r], close) for r in rings(p) if len(r) > 1)
    save(k, {'n': nm(k) + ' County', 'W': round(bb[2] - ox + 6, 1), 'H': round(bb[3] - oy + 6, 1),
             'pj': [c['pj'][0], c['pj'][1], c['pj'][2], c['pj'][3], round(-ox - c['pj'][4] * s, 2), round(-oy - c['pj'][5] * s, 2)],
             'land': raw(c['land']), 'sup': raw(c['sup']) if c['sup'] else '', 'supl': [c['supl'][0] - ox, c['supl'][1] - oy] if c.get('supl') else None,
             'lk': [[l[0], l[1], raw(l[2]), lake_url(l[0], k)] for l in c['l']], 'rv': [[r[0], raw(r[1], False)] for r in c['r'] if not (len(r) > 3 and r[3])],
             'b': raw(c['zb'], False),
             'a': [[z[0] + '|' + slug(z[1]), z[1], z[0], path(mv(geom(z[2]).intersection(L)), 0, 1), round(z[3] - ox, 1), round(z[4] - oy, 1), zip_url(z[0], z[1]), nm(k) + ' County', tier(z[1])] for z in c['z']]})
