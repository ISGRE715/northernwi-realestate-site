Lot files for the community maps, built from county parcels, roads, buildings and ground heights.
Raw pulls (bp.json, ah.json, bc.json, county.json, elev.json, sales_all.json) are kept off this public repo, in OneDrive Claude/website/communities/_community-map/.
- plat_build.py {slug}: a recorded plat. Lots come from the plat code and lot number inside the state parcel ID.
- bp_build.py: Bolder Pointe, whose building areas and view corridors are laid out from the six certified survey maps.
- relief.py {slug} {elevation key} {community folder}: run last, every time a lot file is rebuilt. Writes {slug}.webp (shaded ground) and adds the community's outline to {slug}.json.
