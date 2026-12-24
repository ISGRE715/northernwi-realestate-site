# Lake Superior page map (/wi/lake-superior/)
Highways 2, 13, 53 and 63 and county lines, drawn into the page's own map on computers. No depth lines: Alex took them off 2026-12-24 (they are in commit 6b44f1a3).
1. `data.py grid_ft.npy isg-mapdata-*.json isg-site-*.js data.json` (grid: project files lake-depth-maps/superior/)
2. `join.py` closes small gaps where highways meet
3. `build.py` writes `js/isg-superior-{hash}.js`; the page loads that one file, pinned to a commit.
The base map itself (shore, towns, homes, cards) is the water module's; nothing in it is changed.
4. Island names show only while the pointer is on the island (Alex 2026-12-24: "fuck it just show the names on hover only. eagle isalnd too"). `i` in data.json is [name, outline], taken from the bundle's own shore with a 0.15 simplify; Eagle and Gull were added by hand of their coordinates (data.py `N`), so a rebuild with data.py must write outlines, not boxes.
