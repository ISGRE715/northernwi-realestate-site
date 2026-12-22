import json,math
FT=0.3048
class Proj:
    def __init__(s,lat,lng):
        s.a=lat;s.g=lng;p=math.radians(lat)
        s.kx=(111412.84*math.cos(p)-93.5*math.cos(3*p)); s.ky=111132.92-559.82*math.cos(2*p)+1.175*math.cos(4*p)
    def f(s,q): return ((q[0]-s.g)*s.kx,(s.a-q[1])*s.ky)   # metres, y down
