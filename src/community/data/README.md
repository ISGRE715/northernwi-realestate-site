Lot files for the community maps, built from county parcels, roads, buildings and ground heights.
Raw pulls (bp.json, ah.json, bc.json, county.json, elev.json, sales_all.json) are kept off this public repo, in OneDrive Claude/website/communities/_community-map/.
- plat_build.py {slug}: a recorded plat. Lots come from the plat code and lot number inside the state parcel ID.
- bp_build.py: Bolder Pointe, whose building areas and view corridors are laid out from the six certified survey maps.
- relief.py {slug} {elevation key} {community folder}: run last, every time a lot file is rebuilt. Adds the community's outline to {slug}.json. The shaded ground it also writes is no longer drawn (Alex 2026-12-22: "The lidar shading on that map is atrocious").
- sales.py: state transfer returns (RETR) into community/sales.json, the past sales on each lot's card. lots-by-tax-number.json ties the number the state prints to the county's lot id;
  add a new place's lots there when its lot file is built. The weekly RETR task runs it for every month it files. Dates, prices and lot counts only, never a name or address.
- draft.py {slug} "{line 1}" "{line 2}": run after near.py for a place whose no-build zones, easements and no-cutting lines come from recorded survey maps. Adds the survey sheet's drafting (hatching, dots, wavy lines, road edges and centerlines, corner pipes) and the sheet's two lines of land description, copied from the recorded maps' own titles.
- mixed_build.py {slug}: a place that mixes platted lots and condominium buildings (Telemark Village, Port Superior). Each building is one shape with its units listed inside it. PHASE2 holds the tax numbers of lots the county has mapped but not yet numbered.
- ring.py: the search ring and outline for a new place, drawn round its lots.
- site_places.py {main script}: adds the new places' ring, outline and name to the site's main script and prints the new file.
- extra.py: run LAST, after a place's lot file is built. Adds bld2 (every other county building in the drawn frame; bld stays the near ones the lot cards read) and golf (fairways, greens, bunkers, ponds) from a traced OpenStreetMap text file such as golf-apostle-highlands.txt. The map must show the OpenStreetMap credit. No hole numbers exist in that source: never number the holes. Telemark's course has only an outline there, so no holes are drawn.
