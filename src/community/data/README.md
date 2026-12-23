Lot files for the community maps, built from county parcels, roads, buildings and ground heights.
Raw pulls (bp.json, ah.json, bc.json, county.json, elev.json, sales_all.json) are kept off this public repo, in OneDrive Claude/website/communities/_community-map/.
- plat_build.py {slug}: a recorded plat. Lots come from the plat code and lot number inside the state parcel ID.
- bp_build.py: Bolder Pointe, whose building areas and view corridors are laid out from the six certified survey maps.
- relief.py {slug} {elevation key} {community folder}: run last, every time a lot file is rebuilt. Adds the community's outline to {slug}.json. The shaded ground it also writes is no longer drawn (Alex 2026-12-22: "The lidar shading on that map is atrocious").
- sales.py: state transfer returns (RETR) into community/sales.json, the past sales on each lot's card. lots-by-tax-number.json ties the number the state prints to the county's lot id;
  add a new place's lots there when its lot file is built. The weekly RETR task runs it for every month it files. Dates, prices and lot counts only, never a name or address.
