# Builds data/area-guides.json, the list behind the home page search's area guide suggestions. A new page is found live by the search block; add it here at the next edit so it carries its kind and place.
import json,re
R='./'  # run from the repo root: python3 seo/area_guides.py
LD=json.load(open(R+'seo/lake-descriptions.json'))
rows=[]
for k,v in LD.items():
    m=re.match(r'Lakefront listings and recent sold prices on (.+) (near|in) ([A-Z][A-Za-z .]+?)\. Lake facts',v)
    n,a,b=m.groups(); ac=re.search(r'Lake facts: ([0-9,]+) acres',v)
    if k!='/wi/lake-superior/': rows.append([k,n,'Lake %s %s'%(a,b)+(', %s acres'%ac.group(1) if ac else '')])
T='''barronett:Barronett:Town:Barron comstock:Comstock:Community:Barron ridgeland:Ridgeland:Village:Dunn turtle-lake:Turtle Lake:Village:Barron almena:Almena:Village:Barron prairie-farm:Prairie Farm:Village:Barron dallas:Dallas:Village:Barron cameron:Cameron:Village:Barron cumberland:Cumberland:City:Barron barron:Barron:City:Barron rice-lake:Rice Lake:City:Barron chetek:Chetek:City:Barron conrath:Conrath:Village:Rusk sheldon:Sheldon:Village:Rusk tony:Tony:Village:Rusk glen-flora:Glen Flora:Village:Rusk weyerhaeuser:Weyerhaeuser:Village:Rusk ladysmith:Ladysmith:City:Rusk bruce:Bruce:Village:Rusk hawkins:Hawkins:Village:Rusk catawba:Catawba:Village:Price kennan:Kennan:Village:Price brantwood:Brantwood:Community:Price fifield:Fifield:Town:Price ogema:Ogema:Town:Price prentice:Prentice:Village:Price phillips:Phillips:City:Price park-falls:Park Falls:City:Price stone-lake:Stone Lake:Town:STONE exeland:Exeland:Village:Sawyer ojibwa:Ojibwa:Town:Sawyer radisson:Radisson:Village:Sawyer couderay:Couderay:Village:Sawyer winter:Winter:Village:Sawyer hertel:Hertel:Community:Burnett siren:Siren:Village:Burnett webster:Webster:Village:Burnett grantsburg:Grantsburg:Village:Burnett danbury:Danbury:Community:Burnett shell-lake:Shell Lake:City:Washburn sarona:Sarona:Town:Washburn springbrook:Springbrook:Town:Washburn spooner:Spooner:City:Washburn trego:Trego:Town:Washburn birchwood:Birchwood:Village:Washburn minong:Minong:Village:Washburn montreal:Montreal:City:Iron iron-belt:Iron Belt:Community:Iron upson:Upson:Community:Iron mercer:Mercer:Town:Iron hurley:Hurley:City:Iron saxon:Saxon:Town:Iron hayward:Hayward:City:Sawyer highbridge:Highbridge:Community:Ashland odanah:Odanah:Community:Ashland foxboro:Foxboro:Community:Douglas hawthorne:Hawthorne:Town:Douglas marengo:Marengo:Town:Ashland barnes:Barnes:Town:Bayfield cornucopia:Cornucopia:Community:Bayfield gordon:Gordon:Town:Douglas washburn:Washburn:City:Bayfield butternut:Butternut:Village:Ashland clam-lake:Clam Lake:Community:Ashland glidden:Glidden:Community:Ashland mellen:Mellen:City:Ashland herbster:Herbster:Community:Bayfield port-wing:Port Wing:Town:Bayfield iron-river:Iron River:Town:Bayfield mason:Mason:Village:Bayfield grand-view:Grand View:Town:Bayfield drummond:Drummond:Town:Bayfield cable:Cable:Town:Bayfield superior:Superior:City:Douglas south-range:South Range:Community:Douglas poplar:Poplar:Village:Douglas maple:Maple:Town:Douglas brule:Brule:Town:Douglas lake-nebagamon:Lake Nebagamon:Village:Douglas solon-springs:Solon Springs:Village:Douglas bayfield:Bayfield:City:Bayfield ashland:Ashland:City:Ashland'''
C='Ashland Barron Bayfield Burnett Douglas Iron Price Rusk Sawyer Washburn'.split()
stone='Sawyer'
for m in re.finditer(r'([a-z-]+):([^:]+):(City|Village|Town|Community):(\w+)(?: |$)',T):
    s,n,k,c=m.groups()
    if c=='STONE': c=stone
    if n in C: rows.append(['/wi/%s/'%s,'City of '+n,c+' County'])
    else: rows.append(['/wi/%s/'%s,n,'%s in %s County'%(k,c)])
for c in C: rows.append(['/wi/%s-county/'%c.lower(),c+' County','County in Wisconsin'])
B='/wi/bayfield/'
rows+=[['/wi/','Wisconsin','State'],['/wi/lake-superior/','Lake Superior','Great Lake'],
['/wi/la-pointe/','Madeline Island','Town of La Pointe, Ashland County'],
['/wi/barnes/eau-claire-chain/','Eau Claire Chain of Lakes','Lakes near Barnes'],['/wi/iron-river/pike-chain/','Pike Chain of Lakes','Lakes near Iron River'],
[B+'bolder-pointe/','Bolder Pointe','Community in Bayfield'],[B+'apostle-highlands/','Apostle Highlands','Community in Bayfield'],[B+'brickyard-creek/','Brickyard Creek','Community in Bayfield'],
[B+'condos/','Bayfield Condos','Condominiums in Bayfield']]
for s,n in {'waterford-on-the-bay':'Waterford on the Bay','schoolhouse':'Bayfield Schoolhouse','reiten-boat-yard':'Reiten Boatyard','port-superior':'Port Superior Village','first-washington':'First & Washington','brookside-hideaway':'Brookside Hideaway','boatworks':'Boatworks','bayfield-on-the-lake':'Bayfield on the Lake','andrew-tate':'Andrew Tate','ada-oday':"Ada O'Day"}.items():
    rows.append([B+'condos/%s/'%s,n,'Condominium in Bayfield'])
o={'asOf':'2026-12-22T00:00:00','guides':sorted(rows)}
json.dump(o,open(R+'data/area-guides.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(rows),len(set(r[0] for r in rows)),len(json.dumps(o)))
