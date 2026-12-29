"""True stream lines for every lake page: writes `run` ([[name, [x, y, ...]], ...], metres from `at`, y down) into depth/{key}.json.
The page's own records (isg-waters-*.json) hold a rough copy of each stream, which looks blocky when the map is large.
Lines come from the DNR's 1:24,000 hydro layer (hyd.json, made by the river maps' tools); whatever lies inside a lake is cut away.
usage: streams.py HYD_JSON [page path or key ...]"""
import glob, json, os, sys, collections
from shapely.geometry import LineString, Polygon, box
from shapely.ops import linemerge, unary_union
from shapely.strtree import STRtree

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')


def rings(d):
    out = []
    for t in d.split('M')[1:]:
        n = [float(v) for v in t.replace('l', ' ').replace('z', ' ').replace('-', ' -').replace(',', ' ').split()]
        x = y = 0
        r = []
        for i in range(0, len(n) - 1, 2):
            x += n[i]
            y += n[i + 1]
            r.append((x, y))
        if len(r) > 3:
            out.append(r)
    return out


def solid(rs):
    """rings to one shape, a ring inside another being an island"""
    shape = None
    for p in sorted((Polygon(r).buffer(0) for r in rs), key=lambda p: -p.area):
        shape = p if shape is None else shape.symmetric_difference(p)
    return shape


def main():
    hyd = json.load(open(sys.argv[1]))
    want = set(sys.argv[2:])
    flow = [(v[0], LineString(list(zip(p[::2], p[1::2])))) for v in hyd['L'].values() if v[0] and v[0] != 'Unnamed' for p in v[4] if len(p) >= 4]
    tree = STRtree([f[1] for f in flow])
    done = 0
    for f in sorted(glob.glob(os.path.join(ROOT, 'isg-waters-*.json'))):
        for path, rec in json.load(open(f)).items():
            m = rec['map']
            # Lake Superior keeps its own drawing
            if 'pj' not in m or rec.get('kind') == 'great':
                continue
            key = 'chain-' + path.strip('/').split('/')[-1]
            if not os.path.exists(os.path.join(ROOT, 'depth', key + '.json')):
                w = rec['wbic']
                key = str(w[0] if isinstance(w, list) else w)
            file = os.path.join(ROOT, 'depth', key + '.json')
            if want and path not in want and key not in want:
                continue
            if not os.path.exists(file):
                print('no file', key, path)
                continue
            d = json.load(open(file))
            left, top, k = m['pj'][:3]
            wide, high = m['w'] / k, m['h'] / k
            # a wide window shows ground past the record's own edges
            view = box(left - wide / 2, top - high * 1.1, left + wide * 1.5, top + high * .1)
            home = lambda r: [(left + x / k, top - y / k) for x, y in r]
            wet = [solid([home(r) for r in rings(s)]) for s in [o[2] for o in m['ow']] + [o[3] for o in m['mb']]]
            wet += [solid([[(d['at'][0] + x, d['at'][1] - y) for x, y in r] for r in d.get('shore', []) if len(r) > 3])]
            wet = unary_union([w for w in wet if w is not None and not w.is_empty])
            by = collections.defaultdict(list)
            for i in tree.query(view):
                g = flow[i][1].intersection(view).difference(wet)
                by[flow[i][0]] += [p for p in getattr(g, 'geoms', [g]) if p.geom_type == 'LineString' and p.length > 1]
            run = []
            for name in sorted(by):
                if not by[name]:
                    continue
                g = linemerge(by[name])
                for p in getattr(g, 'geoms', [g]):
                    # a scrap left between two outlines of the same shore
                    if p.length < 40:
                        continue
                    p = p.simplify(2)
                    run.append([name, [round(v) for x, y in p.coords for v in (x - d['at'][0], d['at'][1] - y)]])
            if run != d.get('run'):
                d['run'] = run
                if not run:
                    del d['run']
                json.dump(d, open(file, 'w'), separators=(',', ':'), ensure_ascii=False)
            done += 1
    print(done, 'files')


main()
