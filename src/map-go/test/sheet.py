import sys,glob
from PIL import Image,ImageDraw
d,h,out=sys.argv[1],int(sys.argv[2]),sys.argv[3];f=sorted(glob.glob(d+'/*.jpg'));n=int(sys.argv[4]) if len(sys.argv)>4 else 14
if len(f)>n:f=[f[round(i*(len(f)-1)/(n-1))] for i in range(n)]
o=[]
for x in f:
    i=Image.open(x).convert('RGB');i=i.resize((i.width*h//i.height,h));ImageDraw.Draw(i).text((2,2),x[-9:-4],fill='red');o.append(i)
w=max(i.width for i in o)+6;c=max(1,1900//w);s=Image.new('RGB',(w*c,(h+6)*((len(o)+c-1)//c)),'red')
for k,i in enumerate(o):s.paste(i,(k%c*w,k//c*(h+6)))
s.save(out)
