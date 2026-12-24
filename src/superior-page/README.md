# Lake Superior page map (/wi/lake-superior/)
Highways 2, 13, 53 and 63, county lines, island names, drawn into the page's own map on computers. No depth lines: Alex took them off 2026-12-24 (they are in commit 6b44f1a3).
1. `data.py grid_ft.npy isg-mapdata-*.json isg-site-*.js data.json` (grid: project files lake-depth-maps/superior/)
2. `join.py` closes small gaps where highways meet
3. `build.py` writes `js/isg-superior-{hash}.js`; the page loads that one file, pinned to a commit.
The base map itself (shore, towns, homes, cards) is the water module's; nothing in it is changed.
