import glob,subprocess,sys
from PIL import Image,ImageDraw,ImageFont
D=glob.glob('/tmp/claude-tool-results/*/')[0]
def F(k):
    g=glob.glob(D+'*-'+k+'-*.jpg'); assert len(g)==1,(k,g); return g[0]
font=ImageFont.truetype(glob.glob('/usr/share/fonts/**/DejaVuSans.ttf',recursive=True)[0],17)
def clip(title,start,frames,hold=1.3,lead=1.0):
    """frames: [(ms,key)...] ; start: key shown before the click"""
    seq=[(start,lead)]
    t=[m for m,_ in frames]
    seq[0]=(start,lead+t[0]/1000)
    for i,(m,k) in enumerate(frames):
        d=(t[i+1]-m)/1000 if i+1<len(frames) else hold
        seq.append((k,d))
    return [(title,k,d) for k,d in seq]
exec(open('/tmp/vid/clips.py').read())
out=[];cache={};pal=[]
fps=50
p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','940x456','-r',str(fps),'-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-movflags','+faststart',sys.argv[1]],stdin=subprocess.PIPE)
T=0;n=0
for title,k,d in ALL:
    if (title,k) not in cache:
        im=Image.new('RGB',(940,456),'white');im.paste(Image.open(F(k)).convert('RGB').crop((0,0,940,422)),(0,0))
        g=ImageDraw.Draw(im);g.rectangle((0,422,940,456),fill='#0C0F24');g.text((470,439),title,font=font,fill='white',anchor='mm');cache[(title,k)]=im.tobytes()
    T+=d
    while n<round(T*fps): p.stdin.write(cache[(title,k)]);n+=1
p.stdin.close();p.wait();print('seconds',T)
