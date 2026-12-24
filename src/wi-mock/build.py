import json
d=json.load(open('sup_depth.json'))
d['names']=[[['Lake Superior'],30,700,[[838,112],[838,140],[800,205],[775,215]],'.02em'],[['Chequamegon','Bay'],12,400,[[x,y] for y in range(196,216,2) for x in range(636,664,2)]],
 [['Madeline Island'],14,400,[[712,152],[722,150],[705,168],[735,140]]],[['Stockton','Island'],14,400,[[748,83],[755,88],[752,92]]],[['Outer','Island'],14,400,[[800,30],[810,32],[803,45],[815,38]]],[['Sand','Island'],14,400,[[594,50],[592,44],[596,40],[600,36],[612,34],[600,30]]]]
L=['Chippewa Flowage','Turtle Flambeau Flowage','Lac Courte Oreilles','Round Lake','Grindstone Lake','Namekagon Lake','Nelson Lake','Gile Flowage','Long Lake','Lake Chetac','Red Cedar Lake','Lake Owen','Minong Flowage','Holcombe Flowage','Moose Lake','Bear Lake','Big Sand Lake','Upper Eau Claire Lake','Dairyland Reservoir','Saint Croix Flowage','Butternut Lake','Lake Nebagamon']
def two(n):
    w=n.split()
    if len(w)<2:return None
    return [w[0],' '.join(w[1:])] if len(w)<4 else [' '.join(w[:2]),' '.join(w[2:])]
d['lakes']=[[n,[n],two(n)] for n in L]
open('restyle.js','w').write(open('restyle.src.js').read().replace('(DATA)',json.dumps(d,separators=(',',':'))))
