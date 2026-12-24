# Lake Superior page map (/wi/lake-superior/)
Depth lines, highways 2, 13, 53 and 63, county lines, island names, drawn into the page's own map (computers) and onto its Mapbox map (phones).
1. `data.py grid_ft.npy isg-mapdata-*.json isg-site-*.js data.json` (grid: project files lake-depth-maps/superior/)
2. `build.py` writes `js/isg-superior-{hash}.js`; the page loads that one file, pinned to a commit.
The base map itself (shore, towns, homes, cards) is the water module's; nothing in it is changed.
