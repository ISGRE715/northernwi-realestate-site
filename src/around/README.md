# Area guide dropdown lists
Each /wi/ page's dropdown lists only the places that belong with it.
- Community or condo: its town, that town's other communities, nearby lakes and towns, the county.
- Town: its communities and chains, lakes within 10 miles (closest 10), towns within 20 miles (closest 8, at least 4), the county.
- Lake or chain: its chain, lakes within 10 miles (closest 10), closest 5 towns, the county.
- County: its towns, its 12 largest lakes, the other counties.
- Lakes that share a name carry their town, or county, in brackets.

Rebuild after a /wi/ page is added, removed or moved: `python3 -I build.py inputs/ out/lists.json [page to print ...]`.
Inputs in one folder: area-guides.json (data/), mapdata.json (the live isg-mapdata file), the isg-waters-*.json files, and extra.json here
(`live` = every published /wi/ address, `pages` = pages area-guides.json lacks, `points` = town positions the map lacks).
