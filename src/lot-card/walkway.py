# The recorded walking path easement at Sawgrass, from the plats' own calls, into community/sawgrass.json.
# Sources: Tierra Shores plat, sheet 3 (county survey 3925); Sawgrass First Addition plat, sheet 4 (county survey 4158).
# Plat bearings are turned onto the county's lines by the side both plats share: S 11-04-41 W on the plat.
import json,math
F='community/sawgrass.json'; d=json.load(open(F)); k=.3048
B=lambda ns,g,m,s,ew:(lambda a:math.radians({'NE':a,'SE':180-a,'SW':180+a,'NW':360-a}[ns+ew]))(g+m/60+s/3600)
P=lambda r:[(r[i],r[i+1]) for i in range(0,len(r),2)]
low,up=(-38.9,223.9),(-15.5,116.2)            # the shared side in the county's lines, highway end first
turn=math.atan2(up[0]-low[0],low[1]-up[1])-B('N',11,4,41,'E')
def go(p,b,ft): return (p[0]+math.sin(b+turn)*ft*k,p[1]-math.cos(b+turn)*ft*k)
def run(p,calls):
    o=[p]
    for b,ft in calls: o.append(go(o[-1],b,ft))
    return o
pob=go(low,B('N',11,4,41,'E'),47.51)
west=run(pob,[(B('N',85,25,0,'W'),82.42),(B('S',89,5,0,'W'),140.33),(B('S',85,6,0,'W'),71.94),(B('S',60,40,0,'W'),43.36),(B('S',77,30,0,'W'),24.59),(B('N',86,0,0,'W'),24.17),(B('N',64,40,0,'W'),56),(B('S',67,58,0,'W'),118.9),(B('S',55,0,0,'W'),100.48),(B('S',83,6,0,'W'),66.84),(B('N',83,20,0,'W'),35.67),(B('N',59,0,30,'W'),51.57),(B('N',79,35,30,'W'),20.03),(B('S',66,30,0,'W'),30.82),(B('N',89,0,0,'W'),73.3),(B('N',42,0,0,'W'),56.12),(B('S',55,40,0,'W'),134.92)])
spur=run(west[8],[(B('N',0,15,49,'E'),62.88)])
start=go(pob,B('S',85,25,0,'E'),5.03)
east=run(start,[(B('N',11,4,41,'E'),232.92),(B('N',80,0,0,'E'),659.25)])
# the 50 ft walking and sewer easement goes on south, S 03-45 W between lots 3 and 4, to Lot 1 of CSM 614 beside the highway; its middle line, up from that lot's north side
foot=(166.8,222.2); top=go(foot,B('N',3,45,0,'E'),500); a,b=east[-2],east[-1]
t=((a[0]-foot[0])*(b[1]-a[1])-(a[1]-foot[1])*(b[0]-a[0]))/((top[0]-foot[0])*(b[1]-a[1])-(top[1]-foot[1])*(b[0]-a[0]))
south=[(foot[0]+(top[0]-foot[0])*t,foot[1]+(top[1]-foot[1])*t),foot]
if __name__=='__main__':
    # the shore is the county's LiDAR shoreline layer and the beach the Town of Bell's two parcels on the county's public land layer, both in the map's own metres
    c=json.load(open('src/lot-card/sawgrass-county.json')); s=c['shore']; flat=lambda l:[round(v,1) for p in l for v in p]
    d['water']=[s+[-2053.1,s[-1]]]; d['beach']=['Public Beach',c['beach']]
    # each end runs on to the road it opens on: Tierra Road's turnaround, and Tierra Road up the 50 ft walking and sewer easement
    d['paths']=[['Walking path easement',flat(l)] for l in (west,spur+[(-203.9,179.8)],[pob]+east+[(179.9,90.7)],south)]
    d['box']=[-470,-201.6,358.8,330]; d['toward']=[['Cornucopia',-330,342]]
    d['facts']=[f for f in d['facts'] if f[0]!='Beach access']+[['Beach access','Walking path easement to the public beach']]
    json.dump(d,open(F,'w'),separators=(',',':')); print('turn',math.degrees(turn),'path ends',west[-1])
