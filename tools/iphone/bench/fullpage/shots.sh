cd /home/claude/lab; for k in $2; do ./R.sh $1 chrome spot_$k sp_${k}_zm 2 --shot >/dev/null; done
python3 - <<'P'
from PIL import Image,ImageChops
import glob
for a in sorted(glob.glob('out/sp_*_zl.png')):
    x=Image.open(a).convert('RGB');y=Image.open(a.replace('_zl','_zm')).convert('RGB')
    d=ImageChops.difference(x,y).convert('L');h=d.histogram();print(a[7:-7],d.getbbox(),'>8:',sum(h[9:]),'>30:',sum(h[31:]),'>60:',sum(h[61:]))
P
