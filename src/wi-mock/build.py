import json
d=json.load(open('sup_depth.json'))
d['names']=[[['Lake Superior'],30,800,[[838,112],[838,140],[800,205]],'0','Manrope,sans-serif'],
 [['Madeline Island'],12.5,400,[[712,152],[722,150],[705,168],[735,140]]],[['Stockton','Island'],12.5,400,[[748,83],[755,88],[752,92]]],[['Outer','Island'],12.5,400,[[800,30],[810,32],[803,45],[815,38]]]]
L=['Chippewa Flowage','Turtle Flambeau Flowage','Lac Courte Oreilles','Round Lake','Namekagon Lake','Nelson Lake','Gile Flowage','Long Lake','Lake Owen','Lake Nebagamon','Lake Chetac','Holcombe Flowage']
def two(n):
    w=n.split()
    if len(w)<2:return None
    return [w[0],' '.join(w[1:])] if len(w)<4 else [' '.join(w[:2]),' '.join(w[2:])]
d['lakes']=[[n,[n],two(n)] for n in L]
open('restyle.js','w').write(open('restyle.src.js').read().replace('(DATA)',json.dumps(d,separators=(',',':'))))
