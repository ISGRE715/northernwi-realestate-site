"""Photo base for a Community Map: writes `photo` into community/{slug}.json.

The picture itself is rendered by aerial-view.js (OBL.render) in a browser and uploaded to the site's media library.
Its camera numbers go in here; the ground heights come from the same elevation tiles the renderer used (Terrarium, zoom 13).

  python3 photo.py bolder-pointe
"""
import io, json, math, sys, urllib.request
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[3]
MEDIA = 'https://assets.agentfire3.com/uploads/sites/2744/2026/12/'
PHOTOS = {
    'bolder-pointe': dict(
        src=MEDIA + 'bolder-pointe-wi-lot-map-aerial.jpg', small=MEDIA + 'bolder-pointe-wi-lot-map-aerial-small.jpg',
        # render settings: lat 46.8567 lng -90.824 brg 109 dist 1480 up 740 hor -.17 fov 36 ex 1.4 z 18/16/13 match 200 gain 1.1 gam .95 sat 1.08
        cam=dict(lat=46.86105763261342, lng=-90.84238287212601, b=1.9024088846738192, cam=1168.3694820318142,
                 f=4000.98859832783, hor=-422.28, ex=1.4, w=2600, h=2484, kx=76123.44155445049),
        focus=[1250, 1242], names=[['Lake Superior', 560, 265], ['Madeline Island', 830, 85]]),
}
Z, tiles = 13, {}


def tile(x, y):
    if (x, y) not in tiles:
        raw = urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png', timeout=30).read()
        tiles[x, y] = Image.open(io.BytesIO(raw)).convert('RGB').load()
    return tiles[x, y]


def height(lat, lng):
    n, s = 256 * 2 ** Z, math.sin(math.radians(lat))
    fx, fy = (lng + 180) / 360 * n - .5, (.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * n - .5
    ix, iy = math.floor(fx), math.floor(fy)
    def at(x, y):
        r, g, b = tile(x // 256, y // 256)[x % 256, y % 256]
        return r * 256 + g + b / 256 - 32768
    a, b = fx - ix, fy - iy
    return (at(ix, iy) * (1 - a) + at(ix + 1, iy) * a) * (1 - b) + (at(ix, iy + 1) * (1 - a) + at(ix + 1, iy + 1) * a) * b


def main(slug):
    path = ROOT / 'community' / f'{slug}.json'
    data = json.loads(path.read_text())
    xs = [v for l in data['lots'] for v in l['r'][0::2]]
    ys = [v for l in data['lots'] for v in l['r'][1::2]]
    step = 20
    x0, y0 = math.floor(min(xs) / step - 1) * step, math.floor(min(ys) / step - 1) * step
    n, m = math.ceil((max(xs) - x0) / step) + 2, math.ceil((max(ys) - y0) / step) + 2
    z = [round(10 * height(data['at'][0] - (y0 + j * step) / data['k'][1], data['at'][1] + (x0 + i * step) / data['k'][0])) for j in range(m) for i in range(n)]
    data['photo'] = dict(PHOTOS[slug], grid=dict(x=x0, y=y0, step=step, n=n, m=m, z=z))
    path.write_text(json.dumps(data, separators=(',', ':'), ensure_ascii=False))
    print(slug, n, 'x', m, 'heights', min(z), 'to', max(z), 'corner', z[:6])


main(sys.argv[1])
