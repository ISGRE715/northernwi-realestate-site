(function(){var CSS=".isg-cm{position:relative;overflow:hidden;background:#fff;font-family:Roboto,Arial,sans-serif;color:#0C0F24} .isg-cm .isg-cm__svg{position:absolute;inset:0;width:100%;height:100%!important;display:block;float:none} .isg-cm__svg *{vector-effect:non-scaling-stroke} .isg-cm__con path.isg-cm__water{fill:#0C0F24;stroke:none} /* the lake maps' own lines: see STYLE in src/depth/depth-map.js */ .isg-cm__road path{fill:none;stroke:#eee;stroke-width:var(--road,4px);stroke-linejoin:round;stroke-linecap:round;pointer-events:none} .isg-cm__road .is-hwy{stroke-width:calc(var(--road,4px) + 1px)} .isg-cm__near path,.isg-cm__edge{fill:none;stroke:#a3a3aa;stroke-width:1.2;stroke-linejoin:round;pointer-events:none} .isg-cm__out{fill:none;stroke:#000;stroke-width:2.2;stroke-linejoin:round;pointer-events:none} .is-many .isg-cm__out{stroke-width:1.6} .isg-cm__out.is-pick{stroke-width:3} .isg-cm__build,.isg-cm__keep,.isg-cm__ease{fill:none;stroke:#111;pointer-events:none} .isg-cm__build{stroke-width:1.2;stroke-dasharray:5 3} .isg-cm__keep{stroke-width:1.4;stroke-dasharray:2 2.5} .isg-cm__ease{stroke-width:1.1;stroke-dasharray:11 4} .isg-cm:not(.has-build) .isg-cm__lines:not(.is-on) .isg-cm__build,.isg-cm:not(.has-keep) .isg-cm__keep.is-all,.isg-cm.is-open .isg-cm__keep.is-all,.isg-cm__lines:not(.is-on) .isg-cm__keep,.isg-cm__lines:not(.is-on) .isg-cm__ease{display:none} .isg-cm:not(.has-size) .isg-cm__ac{display:none} .isg-cm__tags{transition:opacity .25s} .is-fly .isg-cm__tags{opacity:0;transition:none} .isg-cm__air{position:absolute;inset:0;overflow:hidden;pointer-events:none} .isg-cm .isg-cm__sheet{position:absolute;left:-50%;top:-50%;width:200%!important;height:200%!important;max-width:none!important;transform-origin:50% 50%;will-change:transform,opacity} .isg-cm__sheet *{vector-effect:non-scaling-stroke} .is-fly>.isg-cm__svg{visibility:hidden} .isg-cm__card.is-on{animation:isg-cm-up .55s cubic-bezier(.3,.7,.2,1)} @keyframes isg-cm-up{from{transform:translateY(100%)}to{transform:none}} @media (prefers-reduced-motion:reduce){.isg-cm__card.is-on{animation:none}} .isg-cm__bar{fill:none;stroke:#111;stroke-width:1.2} .isg-cm__bar.is-wet{stroke:#fff} .isg-cm__face{fill:#fff;fill-opacity:0;transition:fill .12s,fill-opacity .12s} .isg-cm__lot.is-live .isg-cm__face{fill:#283362;fill-opacity:1} .isg-cm__lot.is-over .isg-cm__face{fill:#2f4b62;fill-opacity:1} .isg-cm__lines.is-live .isg-cm__build,.isg-cm__lines.is-live .isg-cm__keep{display:none} .isg-cm__lines.is-over .isg-cm__build,.isg-cm__lines.is-over .isg-cm__keep{stroke:#fff} .isg-cm__bld path{fill:#8b8b95;stroke:none;pointer-events:none} .isg-cm__hit{fill:transparent;stroke:transparent;cursor:pointer;outline:none} .isg-cm__hit:focus-visible{stroke:#283362;stroke-width:4} .isg-cm__sw{position:absolute;right:0;bottom:0;z-index:2;display:flex;flex-direction:column;gap:6px} body .isg-cm .isg-cm__sw button{display:flex;align-items:center;justify-content:flex-start;gap:9px;width:auto;height:auto;margin:0;border:0;border-radius:0;background:#eee;color:#14304A;font:400 13px/1 Roboto,Arial,sans-serif;letter-spacing:0;text-transform:none;padding:9px 12px;cursor:pointer;box-shadow:none;transition:background-color .15s ease-in-out,color .15s ease-in-out} body .isg-cm .isg-cm__sw button:hover{background:#d9d9d9} body .isg-cm .isg-cm__sw button.is-on{background:#14304A;color:#fff} body .isg-cm .isg-cm__sw button.is-on:hover{background:#2b4a68} .isg-cm__sw svg,.isg-cm__sw i{display:block;flex:none;width:24px!important;height:4px!important} .isg-cm__sw svg path{display:inline!important;stroke:currentColor} .isg-cm.is-open .isg-cm__sw{display:none} .is-slim .isg-cm__sw{left:0;flex-direction:row} body .isg-cm.is-slim .isg-cm__sw button{flex:1 1 auto;justify-content:center;gap:6px;height:38px;padding:0 4px;font-size:12px;white-space:nowrap} .is-slim .isg-cm__sw svg{width:16px!important}.is-slim .isg-cm__sw i{display:none} .isg-cm__tags{pointer-events:none} .isg-cm__tags text{font:400 12px Roboto,Arial,sans-serif;fill:#111;paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round} .isg-cm__tags .isg-cm__r{fill:#686672} .isg-cm__tags .isg-cm__n{font:700 12px Manrope,Arial,sans-serif;stroke:#fff;stroke-width:2.5px} .isg-cm__tags .isg-cm__n.is-live,.isg-cm__tags .isg-cm__n.is-tag,.isg-cm__tags .isg-cm__n.is-part{font-weight:800;font-size:13px} .isg-cm__tags .isg-cm__n.is-live{fill:#fff;stroke:#283362} .isg-cm__tags .isg-cm__ac{transition:fill .12s} .isg-cm__tags .is-over{fill:#fff;stroke:#2f4b62} .isg-cm__tags .isg-cm__z{stroke:#fff} .isg-cm__tags .isg-cm__n.is-tag{fill:#fff;stroke:none} .isg-cm__tag{fill:#283362;stroke:none} .isg-cm__tags .isg-cm__n.is-part{stroke:#fff;stroke-width:5px} .isg-cm__tags .isg-cm__w{fill:#fff;stroke:none;font-weight:500;font-size:13px;letter-spacing:.06em} .isg-cm__tags .isg-cm__key.is-wet{fill:#fff;stroke:none} .isg-cm__flag{position:absolute;left:0;top:0;padding:9px 13px;background:#0C0F24;color:#fff;font:400 13px/1.35 Roboto,Arial,sans-serif;white-space:nowrap;pointer-events:none;visibility:hidden;z-index:3} .isg-cm__flag.is-on{visibility:visible} .isg-cm__flag b{display:block;font:800 14px/1.3 Manrope,Arial,sans-serif} .isg-cm__card{position:absolute;left:0;right:0;bottom:0;background:#fff;display:none;z-index:4;padding:14px 0 0} .isg-cm__card.is-on{display:block} .isg-cm__top{display:flex;align-items:baseline;gap:12px;padding:0 48px 12px 16px;position:relative} .isg-cm__name{font:800 20px/1.2 Manrope,Arial,sans-serif;white-space:nowrap} .isg-cm__addr{font-size:14px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .isg-cm__x{position:absolute;right:4px;top:-10px;width:44px;height:44px;padding:0;border:0;background:none;color:#0C0F24;cursor:pointer;display:flex;align-items:center;justify-content:center} .isg-cm__grid{display:flex;border-top:1.5px solid #dcdce0} .isg-cm__cell{flex:1 1 0;min-width:0;padding:10px 8px 11px 16px;border-left:1.5px solid #dcdce0} .isg-cm__cell:first-child{border-left:0} .isg-cm__k{font:400 12px/1.3 Roboto,Arial,sans-serif;text-transform:uppercase;letter-spacing:.08em} .isg-cm__v{font:800 17px/1.3 Manrope,Arial,sans-serif;margin-top:2px} .isg-cm__row{display:flex;align-items:center;justify-content:space-between;gap:12px;border-top:1.5px solid #dcdce0;padding:10px 16px;font-size:14px;line-height:1.35} .isg-cm__row.is-live .isg-cm__say{font:800 16px/1.3 Manrope,Arial,sans-serif} .isg-cm__past{overflow-y:auto;overscroll-behavior:contain} .isg-cm__go{color:#0C0F24!important;font-weight:500;text-decoration:underline!important;text-underline-offset:3px;white-space:nowrap} .isg-cm.is-low .isg-cm__card{padding-top:9px} .isg-cm.is-low .isg-cm__top{padding-bottom:7px} .isg-cm.is-low .isg-cm__name{font-size:17px} .isg-cm.is-low .isg-cm__cell{padding:6px 6px 7px 12px} .isg-cm.is-low .isg-cm__k{font-size:12px;letter-spacing:.02em;white-space:nowrap} .isg-cm.is-low .isg-cm__v{font-size:15px;margin-top:0} .isg-cm.is-low .isg-cm__row{padding:7px 12px} /* a survey sheet: black ink on white, weight tells the lines apart */ .is-sheet{box-sizing:border-box} .is-sheet::after{content:\"\";position:absolute;inset:0;border:1.5px solid #0C0F24;pointer-events:none;z-index:5} .is-sheet .isg-cm__zone path,.is-sheet .isg-cm__wave path{fill:none;stroke:#0C0F24;stroke-width:.8;pointer-events:none} .is-sheet .isg-cm__zone .is-rim{stroke-width:.9} .is-sheet .isg-cm__zone .is-dots,.isg-cm__sw svg path.is-dots{stroke-width:1.7;stroke-linecap:round} .is-sheet .isg-cm__wave path{stroke-width:.9}.is-sheet .isg-cm__wave path.is-over{stroke:none} .is-sheet:not(.has-hatch) .is-hatch,.is-sheet:not(.has-dots) .isg-cm__zone .is-dots,.is-sheet:not(.has-wave) .isg-cm__wave{display:none} .is-sheet .isg-cm__build,.is-sheet .isg-cm__keep,.is-sheet .isg-cm__ease{display:none!important} .is-sheet .isg-cm__near path{stroke:#8b8b95;stroke-width:.8;stroke-dasharray:14 5} .is-sheet .isg-cm__edge{stroke:#0C0F24;stroke-width:1.5} .is-sheet .isg-cm__out{stroke:#0C0F24;stroke-width:2.6} .is-sheet .isg-cm__out.is-pick{stroke-width:3.2} .is-sheet .isg-cm__road path{stroke:#0C0F24;stroke-width:.8;stroke-dasharray:12 3 2 3;stroke-linecap:butt} .is-sheet .isg-cm__road .is-side{stroke-dasharray:6 3;stroke-width:.9} .is-sheet .isg-cm__pipe path{fill:none;stroke-linecap:round;pointer-events:none} .is-sheet .isg-cm__pipe .is-ring{stroke:#0C0F24;stroke-width:8} .is-sheet .isg-cm__pipe .is-core{stroke:#fff;stroke-width:5.2} .is-far .isg-cm__pipe .is-ring{stroke-width:5.6}.is-far .isg-cm__pipe .is-core{stroke-width:3.2} .is-far .is-more{display:none}.is-far.is-sheet .isg-cm__zone path{stroke-width:.6}.is-far.is-sheet .isg-cm__zone .is-dots{stroke-width:1.3} .is-far.is-sheet .isg-cm__edge{stroke-width:1.2}.is-far.is-sheet .isg-cm__wave path{stroke-width:.6} .is-sheet .isg-cm__bld path{fill:#fff;stroke:#0C0F24;stroke-width:1.2} .is-sheet .isg-cm__tags text{fill:#0C0F24} .is-sheet .isg-cm__tags .isg-cm__lotn{font:italic 700 12px Roboto,Arial,sans-serif;letter-spacing:.06em;stroke-width:3px} .is-sheet .isg-cm__tags .isg-cm__lotn.is-big{font-size:15px} .is-sheet .isg-cm__tags .isg-cm__acre{font:400 12px Roboto,Arial,sans-serif;stroke-width:3px} .is-sheet .isg-cm__tags .isg-cm__acre.is-big{font-size:13px} .is-sheet .isg-cm__tags .isg-cm__lotn,.is-sheet .isg-cm__tags .isg-cm__acre{stroke:none} .is-sheet .isg-cm__halo text{fill:#fff!important;stroke:#fff!important;stroke-width:4.5px!important} .is-sheet .isg-cm__tags .isg-cm__z{stroke-width:7px} .is-sheet .isg-cm__tags .is-live{fill:#fff;stroke:#283362} .is-sheet .isg-cm__tags .isg-cm__acre.is-live{font-weight:700} .is-sheet .isg-cm__tags .is-over text{fill:#fff;stroke:none} .is-sheet .isg-cm__tags .isg-cm__d{font-style:italic} .is-sheet .isg-cm__tags .isg-cm__r{fill:#0C0F24;font:italic 400 12px Roboto,Arial,sans-serif;letter-spacing:.12em} .is-sheet .isg-cm__tags .isg-cm__loc{font:400 12px Roboto,Arial,sans-serif;letter-spacing:.06em} .isg-cm__plate rect{fill:#fff;stroke:#0C0F24;stroke-width:1}.isg-cm__plate rect.is-ink,.isg-cm__north.is-ink{fill:#0C0F24} .isg-cm__north{fill:#fff;stroke:#0C0F24;stroke-width:1.2;stroke-linejoin:miter} .is-sheet .isg-cm__sw{right:14px;bottom:auto;top:14px;gap:0;border:1px solid #0C0F24;background:#fff} body .isg-cm.is-sheet .isg-cm__sw button{background:#fff;color:#0C0F24;gap:10px;padding:0 12px 0 10px;height:30px;font-size:12px} body .isg-cm.is-sheet .isg-cm__sw button+button{border-top:1px solid #0C0F24} body .isg-cm.is-sheet .isg-cm__sw button:hover{background:#eee} body .isg-cm.is-sheet .isg-cm__sw button:not(.is-on){color:#8b8b95;text-decoration:line-through} .is-sheet .isg-cm__sw svg{width:30px!important;height:14px!important} .is-sheet .isg-cm__sw svg *{fill:none;stroke:currentColor;stroke-width:1} .is-sheet .isg-cm__sw svg path.is-dots{stroke-width:1.8} .is-sheet.is-slim .isg-cm__sw{left:0;right:0;bottom:0;top:auto} body .isg-cm.is-sheet.is-slim .isg-cm__sw button{flex:1 1 0;padding:0 3px;gap:0;height:40px;font-size:12px} body .isg-cm.is-sheet.is-slim .isg-cm__sw button+button{border-top:0;border-left:1px solid #0C0F24} .is-sheet.is-slim .isg-cm__sw svg{display:none} /* the two names over the map's right corner, as on the lake pages */ body .isg-sec .isg-cmtabs{position:absolute;right:0;left:auto;top:0;bottom:auto;z-index:70;display:flex;justify-content:flex-end;gap:22px;margin:0;width:auto} body .isg-sec .isg-cmtabs button,body .isg-sec .isg-cmtabs button+button{flex:0 0 auto;width:auto;height:auto;padding:0 0 5px;border:0;background:none;color:#686672;font:400 13px/1.2 Roboto,Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;box-shadow:none;cursor:pointer} body .isg-sec .isg-cmtabs button.is-on{background:none;color:#000;box-shadow:inset 0 -2px 0 #000} @media (min-width:768px){body .isg-sec-hero .isg-heromap:has(+ .isg-cmtabs){margin-top:30px!important}} .isg-cmhost.isg-cm{margin:0;padding:0;position:absolute;inset:0;z-index:20} .isg-cmin > .isg-cmhost{top:28px} body .isg-sec .isg-cmin.isg-heromap > .isg-maplist-map{top:28px!important;height:calc(100% - 28px)!important} .isg-cmin.isg-maplist-map{background:none!important;overflow:hidden} .isg-cmin.isg-maplist-map > .mapboxgl-canvas-container{position:relative!important;top:28px} .isg-cmin.isg-maplist-map > .mapboxgl-control-container{position:absolute;inset:28px 0 0 0;pointer-events:none} .isg-cmon > *:not(.isg-cmhost):not(.isg-cmtabs){opacity:0!important;visibility:hidden!important;pointer-events:none!important;transition:none!important} .isg-cmon .isg-maplist-map *{visibility:hidden!important} .isg-cmlots{padding:25px 0;color:#0C0F24;font-family:Roboto,Arial,sans-serif} .isg-cmlots h2.cb-title{margin-bottom:14px!important} .isg-cmfacts{display:grid;grid-template-columns:repeat(3,1fr);margin:0 0 28px} .isg-cmfact{padding:16px 16px 16px 20px;border-left:1.5px solid #dcdce0;border-top:1.5px solid #dcdce0} .isg-cmfact:nth-child(3n+1){border-left:0;padding-left:0} .isg-cmfact:nth-child(-n+3){border-top:0} @media (max-width:767px){ .isg-cmfacts{grid-template-columns:repeat(2,1fr);margin-bottom:20px} .isg-cmfact,.isg-cmfact:nth-child(3n+1){padding:12px 8px 12px 14px;border-left:1.5px solid #dcdce0} .isg-cmfact:nth-child(-n+3){border-top:1.5px solid #dcdce0} .isg-cmfact:nth-child(-n+2){border-top:0} .isg-cmfact:nth-child(odd){border-left:0;padding-left:0} .isg-cmfact .isg-cm__k{letter-spacing:.03em} .isg-cmfact .isg-cm__v{font-size:15px} .isg-cmfacts.is-rows{grid-template-columns:1fr} .isg-cmfacts.is-rows .isg-cmfact{display:flex;justify-content:space-between;align-items:baseline;padding:11px 0;border-left:0;border-top:1.5px solid #dcdce0} .isg-cmfacts.is-rows .isg-cmfact:first-child{border-top:0} } /* the Area Map's own row of choices, in the plain capital words the tabs use, on a white band along the map's bottom edge */ .isg-areabar{display:none;position:absolute;left:0;right:0;bottom:0;height:44px;z-index:60;background:#fff;border-top:1.5px solid #dcdce0;align-items:center;justify-content:space-between;gap:20px;padding:0 16px;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none} .isg-areabar::-webkit-scrollbar{display:none} body .isg-sec .isg-areabar button,body .isg-sec .isg-areabar button+button{flex:0 0 auto;width:auto;height:44px;margin:0;padding:0;border:0;background:none;color:#686672;font:400 13px/44px Roboto,Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;white-space:nowrap;box-shadow:none;cursor:pointer} body .isg-sec .isg-areabar button.is-on{color:#000;box-shadow:inset 0 -3px 0 #000} .isg-areacard{display:none;position:absolute;left:0;bottom:44px;z-index:59;max-width:100%;box-sizing:border-box;background:#fff;color:#0C0F24;padding:10px 16px;font:400 14px/1.35 Roboto,Arial,sans-serif} .isg-areacard b{display:block;font:800 16px/1.3 Manrope,Arial,sans-serif} .isg-areacard span,.isg-areacard i{display:block;font-style:normal} .isg-cmarea > .isg-areabar{display:flex} .isg-cmarea > .isg-areacard.is-on{display:block} .isg-cmarea .isg-maplegend{display:none!important} .isg-cmarea .mapboxgl-ctrl-bottom-left,.isg-cmarea .mapboxgl-ctrl-bottom-right{bottom:46px} .isg-cmarea .isg-maplist-pin{display:none!important}  /* the area map open across the row, the look of What's Nearby on listing pages */ .isg-amap{display:none;position:absolute;inset:0;z-index:80;background:#fff;color:#0C0F24;font-family:Roboto,Arial,sans-serif;grid-template:56px minmax(0,1fr)/380px minmax(0,1fr);transition:clip-path .42s cubic-bezier(.3,.7,.2,1)} .isg-amap.is-on{display:grid} .isg-amap__top{grid-column:1/3;display:flex;align-items:center;gap:22px;min-width:0} body .isg-sec .isg-amap__top button.isg-amap__x{flex:0 0 auto;width:44px;height:44px;min-height:0;margin:0 0 0 -13px;padding:0;border:0;border-radius:0;background:none;color:#0C0F24;display:flex;align-items:center;justify-content:center;box-shadow:none;cursor:pointer} .isg-amap__bar{display:flex;flex-wrap:nowrap;gap:clamp(14px,1.9vw,26px);min-width:0;overflow-x:auto;scrollbar-width:none} body .isg-sec .isg-amap__bar button{flex:0 0 auto;width:auto;height:auto;min-height:0;margin:0;padding:6px 0 7px;border:0;border-radius:0;background:none;color:#686672;font:400 14px/1.2 Roboto,Arial,sans-serif;letter-spacing:.07em;text-transform:uppercase;box-shadow:none;cursor:pointer} body .isg-sec .isg-amap__bar button:hover{color:#000;background:none} body .isg-sec .isg-amap__bar button.is-on{color:#000;background:none;box-shadow:inset 0 -2px 0 #000} .isg-amap__side{background:#eee;display:flex;flex-direction:column;min-height:0} .isg-amap__find{margin:0;padding:16px 22px 6px} body .isg-sec .isg-amap__find input{width:100%;height:44px;margin:0;padding:0 12px;box-sizing:border-box;border:1.5px solid #0C0F24;border-radius:0;background:#fff;color:#0C0F24;font:400 16px/1.2 Roboto,Arial,sans-serif;letter-spacing:0;box-shadow:none;-webkit-appearance:none;appearance:none} .isg-amap__list{position:relative;flex:1 1 auto;min-height:0;overflow-y:auto;padding:0 22px 14px} .isg-amap__map{position:relative;min-width:0;background:#e4e4e8} .isg-amap__map .mapboxgl-map{position:absolute;inset:0} body .isg-sec .isg-amap__list h4{margin:18px 0 2px!important;padding:0;font:800 16px/1.3 Manrope,Arial,sans-serif;letter-spacing:0;color:#0C0F24} .isg-amap__list p{margin:16px 0 6px;font:400 14px/1.45 Roboto,Arial,sans-serif;letter-spacing:0;color:#333;text-align:left} .isg-amap__list p.isg-amap__src{margin:12px 0 0;font-size:12px;color:#686672} body .isg-sec .isg-amap__list button.isg-amap__row{display:flex;width:100%;height:auto;min-height:48px;margin:0;padding:9px 0;gap:14px;align-items:center;justify-content:space-between;border:0;border-top:1.5px solid #dcdce0;border-radius:0;background:none;color:#0C0F24;text-align:left;box-shadow:none;cursor:pointer;letter-spacing:0;text-transform:none} body .isg-sec .isg-amap__list button.isg-amap__row.is-first{border-top:0} .isg-amap__row span{display:block;min-width:0} .isg-amap__row span+span{flex:0 0 auto;text-align:right} .isg-amap__row b{display:block;font:500 15px/1.3 Roboto,Arial,sans-serif} .isg-amap__row i{display:block;font:400 13px/1.35 Roboto,Arial,sans-serif;color:#444} .isg-amap__row:hover b,.isg-amap__row.is-on b{text-decoration:underline;text-underline-offset:3px} .isg-amap__row b.isg-amap__min{font-weight:700;text-decoration:none!important} body .isg-sec .isg-amap :focus-visible{outline:2px solid #283362!important;outline-offset:-2px} @media (max-width:1199px){.isg-amap{grid-template-columns:320px minmax(0,1fr)}} @media (prefers-reduced-motion:reduce){.isg-amap{transition:none}}  /* a price or a sale is read over the house it belongs to */";
/* The community map: a subdivision's own lots, drawn from its recorded surveys and the county's parcels.
   isgCommunityMap(host, data, feed) draws it into host and keeps it fitted to host's size.
   data is community/{slug}.json (metres from data.at, y down). feed is a promise of the page's listings.
   Overview: every lot with its number, its building area and where no building may go; a lot for sale is filled navy with its price.
   A tap on a lot closes in on it: side lengths, each zone named, and a card with its facts, its listing and every past sale.
   The linework is the listing pages' lake maps (Alex 2026-12-22): white ground, the community's edge the one bold black line, lot lines
   and neighbors' lines light grey, the building area a dashed line and a no-build zone a dotted one, roads solid #eee. Never a satellite
   picture, a third dimension, a shade or a gradient. It answers like the county maps: a lot lights up under the pointer, buttons
   switch each layer.
   Zones differ by pattern and label, never by color alone. Names keep their size at every zoom. */
function isgCommunityMap(host, data, feed, state_sales) {
  var NS = 'http://www.w3.org/2000/svg', FT = 0.3048, uid = 'cm' + Math.random().toString(36).slice(2, 7);
  var W = 0, H = 0, view = null, full = null, open = null, lots = data.lots.map(function (l) { return { l: l, live: null, sold: [] }; });
  var css = getComputedStyle(document.documentElement), meas = document.createElement('canvas').getContext('2d');
  function el(tag, at, parent) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (parent) parent.appendChild(e); return e; }
  function div(cls, parent, text) { var e = document.createElement('div'); e.className = cls; if (text) e.textContent = text; if (parent) parent.appendChild(e); return e; }
  function pts(a) { for (var o = [], i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; }
  function path(a, shut) { var d = 'M'; for (var i = 0; i < a.length; i += 2) d += (i ? 'L' : '') + a[i] + ' ' + a[i + 1]; return d + (shut ? 'z' : ''); }
  function box(a) { var b = [1e9, 1e9, -1e9, -1e9]; for (var i = 0; i < a.length; i += 2) { b[0] = Math.min(b[0], a[i]); b[2] = Math.max(b[2], a[i]); b[1] = Math.min(b[1], a[i + 1]); b[3] = Math.max(b[3], a[i + 1]); } return b; }
  function inside(p, r) { for (var c = false, i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; }
  function away(p, r) { if (inside(p, r)) return 0; for (var m = 1e9, i = 0, j = r.length - 1; i < r.length; j = i++) { var a = r[j], b = r[i], x = b[0] - a[0], y = b[1] - a[1], q = x * x + y * y, t = q ? Math.max(0, Math.min(1, ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / q)) : 0; m = Math.min(m, Math.hypot(a[0] + x * t - p[0], a[1] + y * t - p[1])); } return m; }
  function heart(r) { var a = 0, x = 0, y = 0; for (var i = 0, j = r.length - 1; i < r.length; j = i++) { var f = r[j][0] * r[i][1] - r[i][0] * r[j][1]; a += f; x += (r[j][0] + r[i][0]) * f; y += (r[j][1] + r[i][1]) * f; } return a ? [x / 3 / a, y / 3 / a] : r[0]; }
  function acres(n) { return (Math.round(n * 100) / 100).toFixed(2) + (n === 1 ? ' acre' : ' acres'); }
  function comma(n) { return String(Math.round(n)).replace(/([0-9])(?=([0-9]{3})+(?![0-9]))/g, '$1,'); }
  function short(n) { return n >= 1e6 ? '$' + (n / 1e6).toFixed(2).replace(/0$/, '') + 'M' : '$' + Math.round(n / 1000) + 'K'; }
  function day(s) { var d = String(s).slice(0, 10).split('-'); return +d[1] + '/' + +d[2] + '/' + d[0]; }
  function wide(t, font) { meas.font = font; return meas.measureText(t).width; }

  /* the spot in a lot with the most room around it, clear of its lines and buildings */
  function roomy(o) {
    var r = o.ring, b = o.box, mine = (data.bld || []).map(pts).filter(function (q) { return inside(heart(q), r); }), best = null, c = heart(r);
    function rim(p, q) { for (var m = 1e9, i = 0, j = q.length - 1; i < q.length; j = i++) m = Math.min(m, away(p, [q[j], q[i]])); return m; }
    for (var i = 1; i < 14; i++) for (var j = 1; j < 14; j++) {
      var p = [b[0] + (b[2] - b[0]) * i / 14, b[1] + (b[3] - b[1]) * j / 14]; if (!inside(p, r) || mine.some(function (q) { return inside(p, q); })) continue;
      var m = Math.min.apply(0, [rim(p, r)].concat(mine.map(function (q) { return rim(p, q); }))) - Math.hypot(p[0] - c[0], p[1] - c[1]) * .15; if (!best || m > best.m) best = { m: m, p: p };
    }
    return best ? best.p : c;
  }
  /* where the surveys start over at 1, a lot number tells no lot from another, so the overview writes each lot's acres instead */
  var twice = lots.filter(function (o) { return o.l.n && /^[0-9]+$/.test(o.l.s || ''); }).length === lots.length;
  lots.forEach(function (o) {
    var z = (o.l.z || []).filter(function (q) { return q[0] === 'B'; })[0];
    o.ring = pts(o.l.r); o.geo = o.ring; o.box = box(o.l.r); o.mid = z ? heart(pts(z[1])) : roomy(o); o.name = o.l.n ? (o.l.t || (/&/.test(o.l.n) ? 'Lots' : 'Lot')) + ' ' + o.l.n : o.l.addr || 'Unnumbered lot';
  });

  /* listings onto lots. The survey lots carry recorded acres, so size decides between neighbors; nothing here is kept by hand. */
  function match(x) {
    var p = [(+x.longitude - data.at[1]) * data.k[0], (data.at[0] - +x.latitude) * data.k[1]], ac = +x.lotSize > 0 ? +x.lotSize / 43560 : 0;
    var id = String(x.mlsListingId || '').replace(/[^0-9]/g, ''), known = lots.filter(function (o) { return (o.l.sales || []).some(function (s) { return s[2] === id; }) || (o.l.mls || []).indexOf(id) >= 0; });
    if (known.length) return known;
    if (!isFinite(p[0]) || !+x.latitude) return [];
    var near = lots.map(function (o) { return { o: o, d: away(p, o.geo) }; }).filter(function (n) { return n.d < 130; }).sort(function (a, b) { return a.d - b.d; });
    if (!near.length) return [];
    var num = String(x.streetAddress || '').match(/Lots?[ ]+([0-9]+)/i), house = String(x.streetAddress || '').match(/^([0-9]{4,6})[ ]/);
    if (house) { var h = near.filter(function (n) { return n.o.l.addr && n.o.l.addr.indexOf(house[1] + ' ') === 0; }); if (h.length) return [h[0].o]; }
    if (num) { var m = near.filter(function (n) { return n.o.l.n === num[1]; }); if (m.length) near = m; }
    if (ac) {
      var same = near.filter(function (n) { return Math.abs(n.o.l.ac - ac) < .025; });
      if (same.length) return [same[0].o];
      /* two neighbors sold as one */
      for (var i = 0; i < near.length; i++) for (var j = i + 1; j < near.length; j++) if (near[i].d < 60 && near[j].d < 90 && Math.abs(near[i].o.l.ac + near[j].o.l.ac - ac) < .03) return [near[i].o, near[j].o];
    }
    return near[0].d < 40 ? [near[0].o] : [];
  }
  function state_of(x) { var s = String(x.listingStatus || ''); return /contract|contingen|pending/i.test(s) ? 'Under contract' : /coming/i.test(s) ? 'Coming soon' : 'For sale'; }

  host.classList.add('isg-cm');
  host.innerHTML = '';
  /* slick-slide: the site's section spacing measures every shape on the page, off the edge of the frame too, and skips these */
  var svg = el('svg', { 'class': 'isg-cm__svg slick-slide', role: 'group', 'aria-label': 'Map of the lots at ' + data.name }, host), defs = el('defs', {}, svg);
  if (matchMedia('(pointer: coarse)').matches) svg.style.touchAction = 'pan-x pan-y';
  var geo = el('g', {}, svg);
  function layer(cls) { return el('g', { 'class': cls }, geo); }
  var draft = data.hatch, gCon = layer('isg-cm__con'), gZone = layer('isg-cm__zone'), gLot = layer(''), gWave = layer('isg-cm__wave'), gRoad = layer('isg-cm__road'), gNear = layer('isg-cm__near'), gLine = layer(''), gOut = layer(''), gPipe = layer('isg-cm__pipe'), gBld = layer('isg-cm__bld'), gHit = layer(''), tags = el('g', { 'class': 'isg-cm__tags' }, svg);
  (data.water || []).forEach(function (w) { el('path', { d: path(w, 1), 'class': 'isg-cm__water' }, gCon); });
  var homes = (data.bld || []).map(function (b) { return heart(pts(b)); });
  (draft ? data.center.map(function (q) { return ['', '', q]; }) : data.roads || []).forEach(function (r) { el('path', { d: path(r[2]), 'class': /highway|hwy/i.test(r[0]) ? 'is-hwy' : '' }, gRoad); });
  (data.near || []).forEach(function (r) { el('path', { d: path(r) }, gNear); });
  lots.forEach(function (o) {
    o.g = el('g', { 'class': 'isg-cm__lot' }, gLot); o.lines = el('g', { 'class': 'isg-cm__lines' }, gLine);
    el('path', { d: path(o.l.r, 1), 'class': 'isg-cm__face' }, o.g);
    el('path', { d: path(o.l.r, 1), 'class': 'isg-cm__edge' }, o.lines);
    (o.l.z || []).forEach(function (z) { if (z[0] === 'B') el('path', { d: path(z[1], 1), 'class': 'isg-cm__build' }, o.lines); });
    (o.l.q || []).forEach(function (z) { el('path', { d: path(z[1], 1), 'class': z[0] === 'E' ? 'isg-cm__ease' : 'isg-cm__keep' }, o.lines); });
  });
  /* the survey sheets' own drafting: a hatched no-build zone, a dotted easement, a wavy no-cutting line, a pipe at each corner */
  if (draft) {
    host.classList.add('is-sheet');
    el('path', { d: data.hatch.map(function (q) { return path(q); }).join(''), 'class': 'is-hatch' }, gZone);
    el('path', { d: data.zone.concat(data.ease).map(function (q) { return path(q, 1); }).join(''), 'class': 'is-rim' }, gZone);
    [0, 1].forEach(function (more) { el('path', { d: pts(data.dots).filter(function (q, i) { return (i % 4 > 0) == more; }).map(function (q) { return 'M' + q[0] + ' ' + q[1] + 'h0'; }).join(''), 'class': 'is-dots' + (more ? ' is-more' : '') }, gZone); });
    lots.forEach(function (o) { o.wave = el('path', { d: (o.l.w || []).map(wavy).join('') }, gWave); });
    (data.edge || []).forEach(function (q) { el('path', { d: path(q), 'class': 'is-side' }, gRoad); });
    ['is-ring', 'is-core'].forEach(function (c) { el('path', { d: pts(data.pipe).map(function (q) { return 'M' + q[0] + ' ' + q[1] + 'h0'; }).join(''), 'class': c }, gPipe); });
  }
  function wavy(q) {
    var x = q[2] - q[0], y = q[3] - q[1], len = Math.hypot(x, y), n = Math.max(2, Math.round(len / 4.4)), ux = x / n, uy = y / n, a = 1.5, o = 'M' + q[0] + ' ' + q[1];
    for (var i = 0; i < n; i++) o += 'q' + [ux / 2 - y / len * a * (i % 2 ? 1 : -1), uy / 2 + x / len * a * (i % 2 ? 1 : -1), ux, uy].map(function (v) { return v.toFixed(2); }).join(' ');
    return o;
  }
  if (data.out && data.out.length > 6) gOut.classList.add('is-many');
  (data.out || []).forEach(function (p) { el('path', { d: p.map(function (q) { return path(q, 1); }).join(''), 'class': 'isg-cm__out' }, gOut); });
  (data.keep || []).forEach(function (r) { el('path', { d: path(r, 1), 'class': 'isg-cm__keep is-all' }, gLine); });
  var pickd = el('path', { 'class': 'isg-cm__out is-pick' }, gOut);
  (data.bld || []).forEach(function (b) { el('path', { d: path(b, 1) }, gBld); });
  lots.forEach(function (o) {
    o.hit = el('path', { d: path(o.l.r, 1), 'class': 'isg-cm__hit', tabindex: 0, role: 'button', 'aria-label': o.name + ', ' + acres(o.l.ac) }, gHit);
    o.hit.addEventListener('click', function (e) { if (moved) return; e.stopPropagation(); pick(open === o ? null : o); });
    o.hit.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(open === o ? null : o); } if (e.key === 'Escape') pick(null); });
    if (matchMedia('(hover: hover)').matches) {
      o.hit.addEventListener('mouseenter', function () { flag(o); });
      o.hit.addEventListener('mouseleave', function () { flag(null); });
    }
  });
  svg.addEventListener('click', function () { if (!moved && open) pick(null); });
  var tip = div('isg-cm__flag', host), card = div('isg-cm__card', host), moved = false;

  /* the county maps' layer buttons; each carries a sample of its own line, so the map needs no legend */
  var sw = div('isg-cm__sw', host);
  function button(name, cls, on, line) {
    var b = document.createElement('button'); b.type = 'button'; b.innerHTML = line ? '<svg viewBox="0 0 24 4" width="24" height="4"><path d="M0 2H24" class="' + line + '"/></svg>' : '<i></i>'; b.appendChild(document.createTextNode(name));
    function set() { b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); host.classList.toggle(cls, on); draw(); }
    b.addEventListener('click', function (e) { e.stopPropagation(); on = !on; set(); }); sw.appendChild(b); set();
  }
  if (draft) {
    legend('No-build zone', 'has-hatch', '<rect x=".5" y=".5" width="29" height="13"/><path d="M5 13L8 1M11 13L14 1M17 13L20 1M23 13L26 1"/>');
    legend('No cutting, 25 ft', 'has-wave', '<path d="M0 7q2.5-7 5 0t5 0t5 0t5 0t5 0t5 0"/>');
    if (data.dots.length) legend('Landscape easement', 'has-dots', '<rect x=".5" y=".5" width="29" height="13"/><path class="is-dots" d="M5 4h0M10 9h0M14 4h0M19 10h0M22 5h0M26 9h0M6 10h0"/>');
  }
  function legend(name, cls, art) {
    button(name, cls, true); var b = sw.lastChild; b.firstChild.remove(); b.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 30 14" width="30" height="14">' + art + '</svg>');
  }
  if (draft) ; else if (lots.some(function (o) { return o.l.ba; })) button('Building Areas', 'has-build', host.clientWidth >= 560, 'isg-cm__build');
  if (data.keep && !draft) button('No-Build Zones', 'has-keep', false, 'isg-cm__keep');
  if (draft) ; else if (sw.children.length) button('Lot Sizes', 'has-size', true); else sw.remove(), sw = null;

  function status(o) {
    var a = o.live; if (a) return state_of(a) + ' $' + comma(a.price);
    var s = o.sold[0]; return s ? 'Sold ' + day(s.on) + ', $' + comma(s.price) : '';
  }
  function flag(o) {
    if (open) o = null;   // the map moves under a still mouse once a lot is open, and a neighbor's name would stand on it
    lots.forEach(function (q) { q.g.classList.toggle('is-over', q === o); q.lines.classList.toggle('is-over', q === o); if (q.tag) q.tag.classList.toggle('is-over', q === o); if (q.halo) q.halo.style.display = q === o ? 'none' : ''; if (q.wave) q.wave.classList.toggle('is-over', q === o); });
    tip.classList.toggle('is-on', !!o && open !== o);
    if (!o || open === o) return;
    tip.innerHTML = ''; var b = document.createElement('b'); b.textContent = o.name; tip.appendChild(b);
    var t = document.createElement('span'); t.textContent = [acres(o.l.ac), status(o)].filter(Boolean).join(' \u00b7 '); tip.appendChild(t);
    var p = at([(o.box[0] + o.box[2]) / 2, o.box[1]]), w = tip.offsetWidth, h = tip.offsetHeight, q = at([0, o.box[3]]);
    var y = p[1] - h - 8; if (y < 6) y = Math.min(H - h - 6, q[1] + 8);
    tip.style.transform = 'translate(' + Math.round(Math.max(6, Math.min(W - w - 6, p[0] - w / 2))) + 'px,' + Math.round(y) + 'px)';
  }
  function roadw(k) { return Math.max(3, Math.min(open ? 12 : 6, 9 * k)); }
  function at(p) { return [(p[0] - view.x) * view.s + W / 2, (p[1] - view.y) * view.s + H / 2]; }

  function fit(b, l, t, r, m) { var s = Math.min((W - l - r) / (b[2] - b[0]), (H - t - m) / (b[3] - b[1])); return { s: s, x: (b[0] + b[2]) / 2 - (l - r) / 2 / s, y: (b[1] + b[3]) / 2 - (t - m) / 2 / s }; }
  function home() {
    var p = Math.max(12, Math.min(W, H) * .035); return fit(data.box, p, p, p, p + (sw && W < 560 ? 38 : 0)); }
  /* the view glides: one zoom about a fixed point, the names wait until it lands */
  var still = true, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function place(v) {
    geo.setAttribute('transform', 'translate(' + (W / 2 - v.x * v.s) + ' ' + (H / 2 - v.y * v.s) + ') scale(' + v.s + ')');
  }
  function pose(from, to, t) {
    var e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, s = from.s * Math.pow(to.s / from.s, e), u = Math.abs(from.s / to.s - 1) < .02 ? e : (1 / from.s - 1 / s) / (1 / from.s - 1 / to.s);
    return { s: s, x: from.x + (to.x - from.x) * u, y: from.y + (to.y - from.y) * u };
  }
  /* the browser flies two finished drawings, the map as it looks at the start and as it looks at the end, the first fading into the
     second. Redrawing the lines every frame ran at 14 a second on his computer; this runs at full speed */
  var air = null, trip = null;
  function sheet(v) {
    var s = svg.cloneNode(false), g = geo.cloneNode(true); s.removeAttribute('role'); s.removeAttribute('aria-label'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'isg-cm__sheet slick-slide');
    g.lastChild.remove();   // the tap targets stay on the real map
    s.setAttribute('viewBox', '0 0 ' + 2 * W + ' ' + 2 * H); g.setAttribute('transform', 'translate(' + (W - v.x * v.s) + ' ' + (H - v.y * v.s) + ') scale(' + v.s + ')');
    s.style.setProperty('--road', roadw(v.s) + 'px'); s.appendChild(g); return air.appendChild(s);
  }
  function ground() { if (air) air.remove(); air = null; trip = null; host.classList.remove('is-fly'); }
  function glide(to) {
    var from = view, ms = 900; if (trip) from = pose(trip.from, trip.to, Math.min(1, (trip.run.currentTime || 0) / ms)); ground();
    function land_at() { view = to; draw(); ground(); }
    if (still || calm || !from || !host.animate || (Math.abs(from.s / to.s - 1) < .001 && Math.hypot(from.x - to.x, from.y - to.y) * to.s < 1)) return land_at();
    air = div('isg-cm__air'); host.insertBefore(air, svg);
    var one = sheet(from), two = sheet(to), r = Math.abs(Math.log(to.s / from.s)), n = 45, sets = [[], []];
    for (var i = 0; i <= n; i++) {
      var v = pose(from, to, i / n), done = r < .05 ? i / n : Math.abs(Math.log(v.s / from.s)) / r, f = Math.max(0, Math.min(1, (done - .35) / .4));
      [from, to].forEach(function (q, h) { sets[h].push({ transform: 'translate(' + (q.x - v.x) * v.s + 'px,' + (q.y - v.y) * v.s + 'px) scale(' + v.s / q.s + ')', opacity: h ? f : 1 - f }); });
    }
    var run = two.animate(sets[1], { duration: ms, fill: 'both' }); one.animate(sets[0], { duration: ms, fill: 'both' });
    trip = { from: from, to: to, run: run }; host.classList.add('is-fly'); run.onfinish = land_at;
  }
  function pick(o) {
    open = o; pickd.setAttribute('d', o ? path(o.l.r, 1) : ''); tip.classList.remove('is-on');
    host.classList.toggle('is-open', !!o);
    lots.forEach(function (q) { q.g.classList.toggle('is-on', q === o); q.lines.classList.toggle('is-on', q === o); q.hit.setAttribute('aria-pressed', q === o); });
    fill(o);
    if (!o) return glide(home());
    var c = card.offsetHeight, m = Math.min(W, H) < 460 ? 26 : 44;
    var to = fit(o.box, m, m, m, c + m); glide(to);
  }

  /* the card: the lot's facts in the site's grid, then its listing or its last sales */
  function fill(o) {
    card.innerHTML = ''; card.classList.toggle('is-on', !!o); if (!o) return;
    var l = o.l, slim = l.ba && W < 560, top = div('isg-cm__top', card), name = div('isg-cm__name', top, o.name);
    var sub = [l.n ? l.addr : '', /^[0-9]+$/.test(l.s || '') ? (l.addr ? '' : 'Survey map ' + l.s) : l.s || l.where, slim && l.pid ? 'Tax ID ' + l.pid : ''].filter(Boolean).join(', '); if (sub) div('isg-cm__addr', top, sub);
    var x = document.createElement('button'); x.type = 'button'; x.className = 'isg-cm__x'; x.setAttribute('aria-label', 'Show every lot'); x.innerHTML = '<svg viewBox="0 0 14 14" width="14" height="14"><path d="M1 1L13 13M13 1L1 13" stroke="currentColor" stroke-width="1.6"/></svg>';
    x.addEventListener('click', function (e) { e.stopPropagation(); pick(null); }); top.appendChild(x);
    var g = div('isg-cm__grid', card);
    [['Lot size', acres(l.ac)], l.ba ? ['Building area', comma(l.ba) + ' sq ft'] : null, l.up ? [W < (l.ba ? 900 : 440) ? 'Above lake' : 'Above Lake Superior', comma(l.up) + ' ft'] : null, l.pid && !slim ? ['Tax ID', String(l.pid)] : null].filter(Boolean).forEach(function (f) {
      var c = div('isg-cm__cell', g); div('isg-cm__k', c, f[0]); div('isg-cm__v', c, f[1]);
    });
    var a = o.live, s = o.sold;
    if (a) { var row = div('isg-cm__row is-live', card); div('isg-cm__say', row, state_of(a) + ', $' + comma(a.price)); link(row, a, 'View Listing'); }
    if (!s.length) return; var list = div('isg-cm__past', card); list.style.maxHeight = (H < 420 ? 86 : 144) + 'px';
    s.forEach(function (q) { var row = div('isg-cm__row', list); div('isg-cm__say', row, 'Sold ' + day(q.on) + ' for $' + comma(q.price) + (q.lots > 1 ? ', with ' + (q.lots - 1) + ' other ' + (q.deed ? 'parcel' : 'lot') + (q.lots > 2 ? 's' : '') : '')); if (q.x) link(row, q.x, 'View Sale'); });
  }
  function link(p, x, t) { var a = document.createElement('a'); a.className = 'isg-cm__go'; a.href = x.detailUrl; a.textContent = t; p.appendChild(a); }

  /* names: whole straight lines, never bent, never over one another */
  function draw() {
    if (!view) return;
    var k = view.s; place(view);
    svg.style.setProperty('--road', roadw(k) + 'px'); host.classList.toggle('is-far', k < .65);
    gBld.style.display = k * 12 < 6 ? 'none' : '';
    tags.innerHTML = ''; lots.forEach(function (o) { o.tag = o.halo = null; }); var used = sw && !open ? [draft ? [sw.offsetLeft - 6, sw.offsetTop - 6, W, sw.offsetTop + sw.offsetHeight + 6] : [W - sw.offsetWidth - 8, H - sw.offsetHeight - 8, W, H]] : [], built = host.classList.contains('has-build'), rims = (data.out || []).map(function (q) { return pts(q[0]).map(at); });
    function hits(b) { return used.some(function (u) { return b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1]; }); }
    function text(p, t, cls, turn) { var e = el('text', { x: p[0].toFixed(1), y: p[1].toFixed(1), 'class': cls, 'text-anchor': 'middle', dy: '.35em' }, tags); if (turn) e.setAttribute('transform', 'rotate(' + turn.toFixed(1) + ' ' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')'); e.textContent = t; return e; }
    function spans(p, w, h, turn) { var a = turn * Math.PI / 180, n = Math.max(1, Math.round(w / h)), o = []; for (var i = 0; i < n; i++) { var f = (i + .5) / n * w - w / 2, x = p[0] + f * Math.cos(a), y = p[1] + f * Math.sin(a); o.push([x - h / 2, y - h / 2, x + h / 2, y + h / 2]); } return o; }

    /* where most lots are too small for a number, none shows one and each part of the plat carries its name instead */
    var tight = !open && lots.filter(function (o) { return o.l.n; }).length && lots.filter(function (o) { return o.l.n && Math.min(o.box[2] - o.box[0], o.box[3] - o.box[1]) * k >= 19; }).length < lots.length * .6;
    var tags2 = [];
    var halo = draft && el('g', { 'class': 'isg-cm__halo' }, tags);
    lots.forEach(function (o) {
      if (open === o) return;
      var p = at(o.mid), a = o.live, st = a && state_of(a);
      o.g.classList.toggle('is-live', !!a && st === 'For sale'); o.lines.classList.toggle('is-live', !!a && st === 'For sale'); o.g.classList.toggle('is-hold', !!a && st !== 'For sale');
      if (p[0] < 8 || p[1] < 8 || p[0] > W - 8 || p[1] > H - 8) return;
      if (tight && a) return tags2.push(o);
      var room = Math.min((o.box[2] - o.box[0]), (o.box[3] - o.box[1])) * k; if (room < 15 && !a) return; if (tight && !a) return;
      if (draft) { if (!open) label(o); return; } if (twice && open) return; if (twice && !a) return size_of(o); var t = a && !open ? short(a.price) : o.l.n, bs = (k * 12 < 6 ? [] : homes).filter(function (b) { return inside(b, o.ring); }).map(at);
      /* a price sits on solid navy that hides the house, so only a lot number steps aside for one */
      if (bs.length && (!a || open)) { var dy = bs.some(function (q) { return Math.abs(q[0] - p[0]) < 16 && Math.abs(q[1] - p[1]) < 14; }); if (dy) { var side = [[0, 20], [0, -20], [22, 0], [-22, 0]].map(function (q) { return [p[0] + q[0], p[1] + q[1]]; }).filter(function (q) { return inside(q, o.ring.map(at)) && !bs.some(function (c) { return Math.hypot(c[0] - q[0], c[1] - q[1]) < 15; }); }); if (side.length) p = side[0]; } }
      /* a price that is wider than its lot turns to run along the lot */
      var w = wide(t, '800 13px Manrope') + 2, deg = 0, ring = o.ring.map(at);
      function fits(c) { return [-1, 1].every(function (q) { return [-6, 6].every(function (h) { return inside([c[0] + q * (w / 2 + 5), c[1] + h], ring); }); }); }
      if (a && !open && fits(at(heart(o.ring)))) p = at(heart(o.ring));
      if (a && !open && !fits(p)) {
        var far = 0; ring.forEach(function (q, i) { var n = ring[(i + 1) % ring.length], d = Math.hypot(n[0] - q[0], n[1] - q[1]); if (d > far) { far = d; deg = Math.atan2(n[1] - q[1], n[0] - q[0]) * 180 / Math.PI; } });
        if (deg > 90) deg -= 180; if (deg < -90) deg += 180; p = at(heart(o.ring));
      }
      var s = deg ? spans(p, w, 12, deg) : [[p[0] - w / 2, p[1] - 6, p[0] + w / 2, p[1] + 6]];
      if (s.some(hits) && !a) return; used = used.concat(s); text(p, t, 'isg-cm__n' + (a ? ' is-live' : ''), deg);
    });
    if (!open) { if (draft) { rimwise(); plate(); } else key(); }
    tags2.forEach(price); if (open) zones(open); else if (tight) sections(); if (data.waterName) lake();
    (data.roads || []).forEach(function (r) { road(r); });

    function zones(o) {
      o.g.classList.remove('is-live', 'is-hold'); o.lines.classList.remove('is-live');
      var l = o.l, c = l.c ? pts(l.c).map(at) : null;
      if (c && l.d) [[0, 1, l.d[0]], [1, 2, l.d[1]], [2, 3, l.d[2]], [3, 0, l.d[3]]].forEach(function (e) {
        var a = c[e[0]], b = c[e[1]], t = e[2] + (draft ? '\u2032' : ' ft'), w = wide(t, '400 12px Roboto') + 8, len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (len < w + 4) return;
        var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], q = [(c[0][0] + c[2][0]) / 2, (c[0][1] + c[2][1]) / 2], nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len;
        if ((m[0] - q[0]) * nx + (m[1] - q[1]) * ny < 0) { nx = -nx; ny = -ny; }
        var turn = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; if (turn > 90) turn -= 180; if (turn < -90) turn += 180;
        var p = [m[0] + nx * 11, m[1] + ny * 11];
        /* black letters never stand on a neighbor that is for sale */
        if (lots.some(function (n) { return n !== o && n.live && inside(p, n.ring.map(at)); })) p = [m[0] - nx * 11, m[1] - ny * 11];
        text(p, t, 'isg-cm__d', turn); used = used.concat(spans(p, w, 14, turn));
      });
      var turn = c ? Math.atan2(c[1][1] - c[0][1], c[1][0] - c[0][0]) * 180 / Math.PI : 0, tries = c ? [turn, turn + 90, 0] : [0];
      function put(r, lines, cls, ways) {
        for (var n = lines.length; n > 0; n--) {
          var t = lines.slice(0, n), w = Math.max.apply(0, t.map(function (s) { return wide(s, '400 12px Roboto'); })) + 6, h = n * 15 + 2, c0 = heart(r);
          for (var i = 0; i < ways.length; i++) for (var j = 0; j < 7; j++) {
            var rot = ways[i]; while (rot > 90) rot -= 180; while (rot <= -90) rot += 180;
            var a = rot * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), f = [0, 6, -6, 12, -12, 20, -20][j], m = [c0[0] + ux * f, c0[1] + uy * f];
            if (![[-1, -1], [1, -1], [1, 1], [-1, 1], [0, -1], [0, 1]].every(function (q) { return inside([m[0] + ux * q[0] * w / 2 - uy * q[1] * h / 2, m[1] + uy * q[0] * w / 2 + ux * q[1] * h / 2], r); })) continue;
            var took = []; t.forEach(function (line, k) { var e = (k - (n - 1) / 2) * 15; took = took.concat(spans([m[0] - uy * e, m[1] + ux * e], w - 6, 11, rot)); });
            if (took.some(hits)) continue;
            t.forEach(function (line, k) { var e = (k - (n - 1) / 2) * 15; text([m[0] - uy * e, m[1] + ux * e], line, cls, rot); });
            used = used.concat(took); return;
          }
        }
      }
      (l.z || []).forEach(function (z) {
        var say = { B: ['Building area', comma(l.ba) + ' sq ft'], V: ['View corridor', 'no buildings'], N: ['Clear zone', 'no buildings'], E: ['Landscape easement'] }[z[0]]; if (draft && say) say = say.map(function (t) { return t.toUpperCase(); });
        if (say) put(pts(z[1]).map(at), say, 'isg-cm__z' + (z[0] === 'B' ? ' is-build' : ''), z[0] === 'E' ? [turn + 90, turn] : tries);
      });
      (l.nc || []).forEach(function (t) { put(pts(t).map(at), [draft ? 'NO CUTTING, 25 FT' : '25 ft, no cutting'], 'isg-cm__z', [turn]); });
    }
    function free(p, w, h) { var b = [p[0] - w / 2, p[1] - h / 2, p[0] + w / 2, p[1] + h / 2]; return b[0] > 3 && b[1] > 3 && b[2] < W - 3 && b[3] < H - (open ? card.offsetHeight : 0) - 3 && !hits(b) ? b : null; }
    /* on the tight overview a price sits level in its own tag, touching its lot */
    function price(o) {
      var t = short(o.live.price), w = wide(t, '800 13px Manrope') + 12, h = 19, r = o.ring.map(at), b = box([].concat.apply([], r)), c = at(o.mid), best = null;
      [[c[0], c[1]], [c[0], b[1] - h / 2 + 2], [c[0], b[3] + h / 2 - 2], [b[2] + w / 2 - 2, c[1]], [b[0] - w / 2 + 2, c[1]], [b[2] + w / 2 - 2, b[1]], [b[0] - w / 2 + 2, b[1]], [b[2] + w / 2 - 2, b[3]], [b[0] - w / 2 + 2, b[3]]].forEach(function (p, i) {
        var f = free(p, w + 4, h + 4); if (!f) return;
        var on = tags2.filter(function (q) { var e = at(q.mid); return q !== o && e[0] > f[0] && e[0] < f[2] && e[1] > f[1] && e[1] < f[3]; }).length, cost = i + on * 20;
        if (!best || cost < best.cost) best = { cost: cost, p: p, f: f };
      });
      if (!best) return; used.push(best.f);
      el('rect', { x: (best.p[0] - w / 2).toFixed(1), y: (best.p[1] - h / 2).toFixed(1), width: w.toFixed(1), height: h, 'class': 'isg-cm__tag' }, tags); text(best.p, t, 'isg-cm__n is-tag');
    }
    /* how far a stretch of the map is, in whichever corner the lots leave open */
    function key() {
      var ft = [2000, 1000, 500, 200, 100].filter(function (f) { return f * FT * k <= 110; })[0]; if (!ft) return;
      var bar = ft * FT * k, w = bar + 62, h = 16, g = 14;
      var spot = [[W - w - g, H - h - g], [g, H - h - g], [W - w - g, g], [g, g]].filter(function (c) {
        var b = [c[0] - 6, c[1] - 6, c[0] + w + 6, c[1] + h + 6];
        for (var x = b[0]; x <= b[2]; x += 12) for (var y = b[1]; y <= b[3]; y += 9) if (lots.some(function (o) { return inside([x, y], o.ring.map(at)); })) return false;
        return dip(c) % 6 === 0 && !hits(b);
      })[0];
      /* on the lake or on the land, never half of each */
      function dip(c) { return [0, .5, 1].reduce(function (n, f) { return n + [0, 1].filter(function (v) { return (data.water || []).some(function (q) { return inside([c[0] + f * w, c[1] + v * h], pts(q).map(at)); }); }).length; }, 0); }
      if (!spot) return;
      var x = spot[0], y = spot[1], wet = dip(spot) === 6, on = 'isg-cm__key' + (wet ? ' is-wet' : '');
      var by = y + h - 6; el('path', { d: 'M' + x + ' ' + (by - 5) + 'v5h' + bar.toFixed(1) + 'v-5', 'class': 'isg-cm__bar' + (wet ? ' is-wet' : '') }, tags);
      text([x + bar + 8, by - 3], comma(ft) + ' ft', on).setAttribute('text-anchor', 'start');
      used.push([x - 6, y - 6, x + w + 6, y + h + 6]);
    }
    function reach(ring, m, r) { for (var t = 0; t < 400 && inside([m[0] + t * Math.cos(r), m[1] + t * Math.sin(r)], ring); t += 2); return t; }
    /* each lot's name and acres, set along the lot inside its building area, as the surveys letter them */
    function label(o) {
      var a = o.live && state_of(o.live) === 'For sale' ? o.live : null; o.wave.style.display = a ? 'none' : ''; var z = (o.l.z || []).filter(function (q) { return q[0] === 'B'; })[0], lot = o.ring.map(at), c = pts(o.l.c).map(at);
      var ring = a || !z ? lot : pts(z[1]).map(at), deg = Math.atan2(c[1][1] - c[0][1], c[1][0] - c[0][0]) * 180 / Math.PI, m = heart(ring), thick = Math.hypot(c[3][0] - c[0][0], c[3][1] - c[0][1]);
      if (deg > 90) deg -= 180; if (deg <= -90) deg += 180; var r = deg * Math.PI / 180, nx = -Math.sin(r), ny = Math.cos(r);
      var two = W >= 560, ac = o.l.ac.toFixed(two ? 2 : 1) + ' AC', say = two ? [o.name.toUpperCase(), a ? short(a.price) : ac] : [a ? short(a.price) : ac], big = two && thick > 60;
      var house = homes.filter(function (h) { return inside(h, o.ring); }).map(at), gap = big ? 9 : 6.2;
      var g = el('g', {}, tags); o.tag = g;
      var tw = wide(say[say.length - 1], '400 12px Roboto'), room = a || !z ? 1e3 : reach(ring, m, r) * 2, in0 = Math.max(0, tw / 2 + 5 - room / 2) * ((c[1][0] - c[0][0]) * Math.cos(r) + (c[1][1] - c[0][1]) * Math.sin(r) < 0 ? -1 : 1) * (o.l.z[0][0] === 'R' ? 0 : 1);
      var f = [in0, 14, -14, 24, -24, 34, -34, 44].filter(function (f) { var q = [m[0] + f * Math.cos(r), m[1] + f * Math.sin(r)]; return k * 12 < 6 || !house.some(function (h) { return Math.hypot(h[0] - q[0], h[1] - q[1]) < 34; }); })[0] || 0;
      say.forEach(function (t, i) { var e = two ? (i ? gap : -gap) : 0, q = [m[0] + f * Math.cos(r) + nx * e, m[1] + f * Math.sin(r) + ny * e], n = text(q, t, (i || !two ? 'isg-cm__acre' : 'isg-cm__lotn') + (big ? ' is-big' : '') + (a ? ' is-live' : ''), deg); if (!a) (o.halo = o.halo || el('g', {}, halo)).appendChild(n.cloneNode(true)); g.appendChild(n); used = used.concat(spans(q, wide(t, '500 12px Roboto'), 12, deg)); });
    }
    function road_near(m, q) { var d = Math.hypot(m[0] - q[0], m[1] - q[1]), p = [m[0] + (m[0] - q[0]) / d * 11, m[1] + (m[1] - q[1]) / d * 11]; return data.edge.some(function (e) { return e.length > 2 && far(p, pts(e).map(at)) < 9; }); }
    function far(p, r) { for (var m = 1e9, i = 1; i < r.length; i++) m = Math.min(m, away(p, [r[i - 1], r[i]])); return m; }
    /* the length of every lot line on the outside of the plat */
    function rimwise() {
      lots.forEach(function (o) {
        var c = pts(o.l.c).map(at), q = [(c[0][0] + c[2][0]) / 2, (c[0][1] + c[2][1]) / 2];
        [0, 1, 2, 3].forEach(function (i) {
          if (k > 0 && road_near([(c[i][0] + c[(i + 1) % 4][0]) / 2, (c[i][1] + c[(i + 1) % 4][1]) / 2], q)) return;
          var a = c[i], b = c[(i + 1) % 4], t = o.l.d[i] + '\u2032', len = Math.hypot(b[0] - a[0], b[1] - a[1]), w = wide(t, '400 12px Roboto'); if (len < w + 10) return;
          var nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if ((m[0] - q[0]) * nx + (m[1] - q[1]) * ny < 0) { nx = -nx; ny = -ny; }
          var p = [m[0] + nx * 10, m[1] + ny * 10]; if (lots.some(function (n) { return inside(p, n.ring.map(at)); })) return;
          var turn = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; if (turn > 90) turn -= 180; if (turn <= -90) turn += 180;
          var s = spans(p, w, 11, turn); if (s.some(hits)) return; used = used.concat(s); text(p, t, 'isg-cm__d', turn);
        });
      });
    }
    /* the sheet's plate: north arrow, where the land lies, a surveyor's scale */
    function plate() {
      var ft = [800, 400, 200].filter(function (f) { return f * FT * k <= (W < 560 ? 90 : 190); })[0] || 100, len = ft * FT * k, x = 16, y = H - (W < 560 ? 56 : 18), g = el('g', { 'class': 'isg-cm__plate' }, tags), h = 5;
      [0, 1].forEach(function (row) { for (var i = 0; i < 4; i++) el('rect', { x: (x + len * i / 4).toFixed(1), y: y - 20 + row * h, width: (len / 4).toFixed(1), height: h, 'class': (i + row) % 2 ? '' : 'is-ink' }, g); });
      (W < 560 ? [0, 1] : [0, .5, 1]).forEach(function (f) { var n = text([x + len * f, y - 1], comma(ft * f) + (f === 1 ? ' ft' : ''), 'isg-cm__key'); n.setAttribute('text-anchor', f ? 'middle' : 'start'); });
      used.push([x, y - 24, x + len + 20, y + 8]);
      if (W >= 560 && data.sheet) data.sheet.forEach(function (t, i) { var n = text([x, y - 52 + i * 17], t.toUpperCase(), 'isg-cm__loc'); n.setAttribute('text-anchor', 'start'); used.push([x, y - 60 + i * 17, x + 250, y - 44 + i * 17]); });
      var nx = W - (W < 560 ? 22 : 38), s = W < 560 ? .72 : 1, ny = W < 560 ? 12 : H - 104; el('path', { d: 'M0 0V62M-7 40L0 0L7 40L0 33z', transform: 'translate(' + nx + ' ' + ny + ') scale(' + s + ')', 'class': 'isg-cm__north' }, g); el('path', { d: 'M0 0L0 33L-7 40z', transform: 'translate(' + nx + ' ' + ny + ') scale(' + s + ')', 'class': 'isg-cm__north is-ink' }, g);
      text([nx, ny + 62 * s + 10], 'N', 'isg-cm__lotn is-big'); used.push([nx - 14, ny, nx + 14, ny + 90 * s]);
    }
    /* acres, along the lot, beside its house */
    function size_of(o) {
      var t = (Math.round(o.l.ac * 10) / 10).toFixed(1) + ' ac', w = wide(t, '400 12px Roboto') + 6, b = (o.l.z || []).filter(function (z) { return z[0] === 'B'; })[0], lot = o.ring.map(at), near = homes.filter(function (h) { return inside(h, o.ring); }).map(at);
      /* inside the building area first, along it, then across it, then anywhere in the lot clear of its lines */
      var area = built && b && pts(b[1]).map(at), far = 0, deg = 0;
      lot.forEach(function (q, i) { var n = lot[(i + 1) % lot.length], d = Math.hypot(n[0] - q[0], n[1] - q[1]); if (d > far) { far = d; deg = Math.atan2(n[1] - q[1], n[0] - q[0]) * 180 / Math.PI; } });
      if (deg > 90) deg -= 180; if (deg <= -90) deg += 180;
      (area && W < 560 ? [area] : [area, lot]).filter(Boolean).some(function (ring) {
        var c = heart(ring), rad = deg * Math.PI / 180, ux = Math.cos(rad), uy = Math.sin(rad);
        return [0, 12, -12, 24, -24, 36, -36, 50, -50, 65, -65, 80, -80].some(function (f) {
          var p = [c[0] + ux * f, c[1] + uy * f], box4 = [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 0]].map(function (q) { return [p[0] + ux * q[0] * w / 2 - uy * q[1] * 7, p[1] + uy * q[0] * w / 2 + ux * q[1] * 7]; });
          if (!box4.every(function (q) { return inside(q, ring) && !(ring === lot && area && inside(q, area)); })) return false;
          if (near.some(function (q) { return Math.hypot(q[0] - p[0], q[1] - p[1]) < w / 2 + 8; })) return false;
          var s = spans(p, w, 12, deg); if (s.some(hits)) return false; used = used.concat(s); o.tag = text(p, t, 'isg-cm__ac', deg); return true;
        });
      });
    }
    function sections() {
      var by = {}; lots.forEach(function (o) { if (o.l.s) (by[o.l.s] = by[o.l.s] || []).push(at(o.mid)); });
      Object.keys(by).forEach(function (s) {
        var a = by[s], c = [a.reduce(function (t, p) { return t + p[0]; }, 0) / a.length, a.reduce(function (t, p) { return t + p[1]; }, 0) / a.length], w = wide(s, '800 13px Manrope') + 14;
        for (var i = 0; i < 15; i++) { var p = [c[0], c[1] + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 7], b = free(p, w, 16); if (b) { used.push(b); text(p, s, 'isg-cm__n is-part'); return; } }
      });
    }
    function lake() {
      var t = data.waterName, w = wide(t, '500 13px Roboto') + 26, best = null, rings = data.water.map(function (q) { return pts(q).map(at); });
      for (var x = w / 2 + 8; x < W - w / 2 - 6; x += 14) for (var y = 16; y < H - 14; y += 14) {
        if (!rings.some(function (r) { return [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 0]].every(function (q) { return inside([x + q[0] * w / 2, y + q[1] * 13], r); }); }) || !free([x, y], w, 20)) continue;
        var m = Math.min(x, W - x, y, H - y); if (!best || m > best.m) best = { m: m, p: [x, y] };
      }
      if (best) { used.push(free(best.p, w, 20)); text(best.p, t, 'isg-cm__w'); }
    }
    function brink(p, r) { for (var m = 1e9, i = 0, j = r.length - 1; i < r.length; j = i++) m = Math.min(m, away(p, [r[j], r[i]])); return m; }
    function road(r) {
      if (!r[0]) return;
      var p = pts(r[2]).map(at), t = r[0].replace(/^South County/, 'County').replace(/^State Highway/, 'Highway').replace(/^County Highway/, 'County Hwy').replace(/ (Road|Lane|Trail|Drive|Avenue|Boulevard|Circle)$/, function (m, w) { return ' ' + { Road: 'Rd', Lane: 'Ln', Trail: 'Trl', Drive: 'Dr', Avenue: 'Ave', Boulevard: 'Blvd', Circle: 'Cir' }[w]; }), w = wide(t, '400 12px Roboto') * (draft ? 1.22 : 1) + 6, best = null, seg = [0];
      for (var i = 1; i < p.length; i++) seg.push(seg[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
      var len = seg[seg.length - 1]; if (len < w) return;
      function on(d) { for (var i = 1; i < seg.length - 1 && seg[i] < d; i++); var f = (d - seg[i - 1]) / (seg[i] - seg[i - 1] || 1); return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * f, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * f]; }
      for (var d = w / 2; d <= len - w / 2; d += 8) {
        var a = on(d - w / 2), b = on(d + w / 2), ch = Math.hypot(b[0] - a[0], b[1] - a[1]), turn = Math.atan2(b[1] - a[1], b[0] - a[0]), bow = 0;
        for (var q = 1; q < 6; q++) { var m = on(d - w / 2 + w * q / 6); bow = Math.max(bow, Math.abs(-(m[0] - a[0]) * Math.sin(turn) + (m[1] - a[1]) * Math.cos(turn))); }
        if (bow > 11) continue;
        [-1, 1, -2, 2, -3, 3].forEach(function (step) {
          var side = step < 0 ? -1 : 1, more = Math.abs(step) - 1, off = side * (9 + more * 8 + bow + Math.min(12, 9 * k) / 2), c = [(a[0] + b[0]) / 2 - Math.sin(turn) * off, (a[1] + b[1]) / 2 + Math.cos(turn) * off], deg = turn * 180 / Math.PI; if (deg > 90) deg -= 180; if (deg < -90) deg += 180;
          var s = spans(c, w, 14, deg); if (s.some(function (b) { return b[0] < 3 || b[1] < 3 || b[2] > W - 3 || b[3] > H - (open ? card.offsetHeight : 0) - 3 || hits(b); })) return;
          if (lots.some(function (o) { return o !== open && o.live && s.some(function (b) { return inside([(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], o.ring.map(at)); }); })) return;
          var over = s.filter(function (b) { var g = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; return lots.some(function (o) { return inside(g, o.ring.map(at)); }); }).length;
          if (rims.some(function (q) { return s.some(function (b) { return away([(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], q) < 9 && brink([(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], q) < 8; }); })) return;
          var cost = bow + over * 6 + more * 5 + Math.abs(d - len / 2) / len * 3; if (!best || cost < best.cost) best = { cost: cost, c: c, deg: deg, s: s };
        });
      }
      if (best && !(best.cost > 14 && (open || tight))) { text(best.c, t, 'isg-cm__r', best.deg); used = used.concat(best.s); }
    }
  }

  function size() {
    var r = host.getBoundingClientRect(); if (r.width < 40 || r.height < 40 || (Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1)) return;
    W = r.width; H = r.height; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); host.classList.toggle('is-low', H < 420); host.classList.toggle('is-slim', W < 560);
    still = true; pick(open); still = false;
  }
  if (window.ResizeObserver) new ResizeObserver(size).observe(host); window.addEventListener('resize', size); size();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);

  /* two fingers zoom, the names keep their size; one finger scrolls the page, or moves the map once it is zoomed in */
  var touch = {}, start = null;
  function mids() { var a = Object.keys(touch).map(function (i) { return touch[i]; }), r = svg.getBoundingClientRect(); return { n: a.length, x: a.reduce(function (s, p) { return s + p.x; }, 0) / a.length - r.left, y: a.reduce(function (s, p) { return s + p.y; }, 0) / a.length - r.top, d: a.length > 1 ? Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) : 0 }; }
  svg.addEventListener('pointerdown', function (e) { if (trip) { var t = trip.to; ground(); view = t; draw(); } touch[e.pointerId] = { x: e.clientX, y: e.clientY }; var m = mids(); if (m.n === 1) moved = false; start = { m: m, v: view }; });
  svg.addEventListener('pointermove', function (e) {
    if (!touch[e.pointerId] || !start) return; touch[e.pointerId] = { x: e.clientX, y: e.clientY };
    var m = mids(), h = home(), zoomed = view.s > h.s * 1.03;
    if (m.n < 2 && (e.pointerType === 'touch' || !zoomed)) return;
    if (m.n < 2 && Math.hypot(m.x - start.m.x, m.y - start.m.y) < 4) return;
    moved = true; flag(null);
    var s = m.n > 1 && start.m.d ? Math.max(h.s, Math.min(h.s * 12, start.v.s * m.d / start.m.d)) : start.v.s;
    var g = [start.v.x + (start.m.x - W / 2) / start.v.s, start.v.y + (start.m.y - H / 2) / start.v.s];
    view = { s: s, x: g[0] - (m.x - W / 2) / s, y: g[1] - (m.y - H / 2) / s };
    var hx = W / 2 / h.s, hy = H / 2 / h.s, vx = W / 2 / s, vy = H / 2 / s;
    view.x = Math.max(h.x - hx + vx, Math.min(h.x + hx - vx, view.x)); view.y = Math.max(h.y - hy + vy, Math.min(h.y + hy - vy, view.y));
    draw();
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { svg.addEventListener(n, function (e) { delete touch[e.pointerId]; start = Object.keys(touch).length ? { m: mids(), v: view } : null; if (n !== 'pointerup') setTimeout(function () { moved = false; }, 0); }); });

  /* Three sources, one line per sale: the page's sold listings, the sales kept in the lot file, and the state's transfer returns, which
     also hold what never came to market. A state sale within 10 days of a listed one, or 75 days and 3 percent, is that same sale. */
  function take(list, state) {
    var past = {}; lots.forEach(function (o) { o.sold = []; });
    lots.forEach(function (o) { (o.l.sales || []).forEach(function (s) { (past[s[2]] = past[s[2]] || []).push(o); o.sold.push({ on: s[0], price: s[1], id: s[2] }); }); });
    (list || []).forEach(function (x) {
      var to = match(x), sold = /sold|closed/i.test(x.listingStatus || ''), id = String(x.mlsListingId || '').replace(/[^0-9]/g, '');
      /* the deed says which lot sold; the listing's point on the map can sit on a neighbor */
      if (sold && +x.soldPrice > 0) {
        var deed = lots.filter(function (o) { return ((state || {})[o.l.pid] || []).some(function (q) { return Math.abs(new Date(String(x.soldDateStr).slice(0, 10)) - new Date(q[0])) <= 10 * 864e5 && Math.abs(q[1] - x.soldPrice) <= q[1] * .03; }); });
        if (deed.length && !deed.some(function (o) { return to.indexOf(o) >= 0; })) to = deed;
      }
      to.forEach(function (o) {
        if (!sold) { if (!o.live || state_of(x) === 'For sale') o.live = x; return; }
        var old = o.sold.filter(function (s) { return s.id === id; })[0], s = old || { id: id };
        s.on = String(x.soldDateStr || s.on || '').slice(0, 10); s.price = +x.soldPrice > 0 ? +x.soldPrice : s.price || +x.price; s.x = x; s.lots = to.length;
        if (!old) o.sold.push(s);
      });
    });
    lots.forEach(function (o) {
      o.sold.forEach(function (s) { if (past[s.id]) s.lots = past[s.id].length; });
      ((state || {})[o.l.pid] || []).forEach(function (q) {
        var twin = o.sold.filter(function (s) { var days = Math.abs(new Date(s.on) - new Date(q[0])) / 864e5; return days <= 10 || days < 75 && (Math.abs(s.price - q[1]) <= q[1] * .03 || (q[2] > 1 && s.price <= q[1])); })[0];
        if (!twin) o.sold.push({ on: q[0], price: q[1], lots: q[2] || 1, deed: 1 });
      });
      o.sold.sort(function (a, b) { return a.on < b.on ? 1 : -1; });
    });
    draw(); if (open) pick(open);
    host.dispatchEvent(new CustomEvent('isg-cm-ready', { bubbles: true }));
  }
  take([]);
  Promise.all([Promise.resolve(feed).catch(function () { return []; }), Promise.resolve(state_sales).catch(function () { return {}; })]).then(function (q) { take(q[0], q[1]); });
  return { lots: lots, pick: function (i) { pick(i == null ? null : lots[i]); }, size: size, status: status };
}
/* The Area Map: what is around a community. On a computer it opens across the whole row, over the text, with a list and a search box
   beside the map, the same look as What's Nearby on listing pages; the X at its top left closes it. On a phone it is the page's own
   map in place, with the choices under it. Places, drive times and schools are read live with the same tables and rules as
   src/listing-more/area.js: change a rule in both. */
function isgAreaMap(hm, d, back) {
  /* name, lng, lat, 1 = a city of 25,000 or more */
  var TOWNS = [['Bayfield', -90.8182, 46.8108], ['Washburn', -90.8948, 46.6733], ['Ashland', -90.8838, 46.5924], ['Duluth', -92.1005, 46.7867, 1],
    ['Superior', -92.1041, 46.7208], ['Hayward', -91.4846, 46.0130], ['Spooner', -91.8893, 45.8225], ['Rice Lake', -91.7382, 45.5061], ['Barron', -91.8491, 45.4013],
    ['Cumberland', -92.0194, 45.5322], ['Chetek', -91.6510, 45.3141], ['Ladysmith', -91.1040, 45.4630], ['Park Falls', -90.4416, 45.9344], ['Phillips', -90.4005, 45.6966],
    ['Ironwood', -90.1710, 46.4547], ['Medford', -90.3401, 45.1386], ['Minocqua', -89.7112, 45.8713], ['Eagle River', -89.2443, 45.9172], ['Rhinelander', -89.4121, 45.6366],
    ['Tomahawk', -89.7293, 45.4711], ['Merrill', -89.6835, 45.1805], ['Antigo', -89.1523, 45.1402], ['Crandon', -88.9029, 45.5719], ['Grantsburg', -92.6824, 45.7763],
    ['Siren', -92.3810, 45.7858], ['St. Croix Falls', -92.6402, 45.4099], ['Amery', -92.3621, 45.3069], ['Menomonie', -91.9193, 44.8755], ['Chippewa Falls', -91.3929, 44.9369],
    ['Eau Claire', -91.4985, 44.8113, 1], ['Wausau', -89.6301, 44.9591, 1], ['Marshfield', -90.1718, 44.6688], ['Stevens Point', -89.5746, 44.5236, 1], ['Green Bay', -88.0133, 44.5133, 1], ['Minneapolis', -93.2650, 44.9778, 1]];
  /* label, Mapbox category, farthest miles, names to keep, names to drop */
  var KINDS = [['Drive Times'], ['Schools'],
    ['Groceries', 'supermarket', 32, null, /dollar|garden|tastes of/i],
    ['Hardware', 'hardware_store', 45, /hardware|hank|true value|do it best|fleet|lumber|building center|home center|harbor freight|northern tool/i, /bissell|rug doctor|menards|home depot|lowe.?s|re-?builders/i],
    ['Dining', 'restaurant', 18, null, null],
    ['Hospital', 'hospital', 45, /hospital|medical center/i, /emergency|animal|veterinar|pet |bayfield county memorial/i],
    ['Gas', 'gas_station', 25, null, null],
    ['Marinas', 'marina', 20, /marina/i, /park|association|storage/i],
    ['Golf', 'golf_course', 30, null, null]];
  function kind(name) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i][0] === name) return i; }
  /* never shown, whatever list they turn up in (Alex 2026-12-22) */
  var NEVER = /smoke ?shop|tobacco|vape|vapor|cigar|liquor/i;
  /* the big home stores, however far, as long as the drive is under two hours (Alex 2026-12-22) */
  var BIG = [['Menards', /^menards/i], ['The Home Depot', /^the home depot/i], ["Lowe's", /^lowe.?s( home improvement)?$/i]], BIGMAX = 7200;
  function calm(a) { return a && a === a.toUpperCase() ? a.replace(/[A-Z]{3,}/g, function (w) { return w.charAt(0) + w.slice(1).toLowerCase(); }) : a; }
  var DPI = 'https://services8.arcgis.com/o4NJgD3NfeHnWy06/arcgis/rest/services/';
  var c = [(d.box[0] + d.box[2]) / 2, (d.box[1] + d.box[3]) / 2], home = [d.at[1] + c[0] / d.k[0], d.at[0] - c[1] / d.k[1]], cos = Math.cos(home[1] * Math.PI / 180);
  var token = window.ISG_MAP_TOKEN || (window.ISG && ISG.MAP_TOKEN) || (window.mapboxgl && mapboxgl.accessToken);
  var row = hm.closest('.cbl__row') || hm.parentNode, calmMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var maps = {}, map = null, el = null, wide = false, now = -1, turn = 0, shown = [], keys = [], ui = null;
  function mk(tag, cls, parent, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; }
  function choices(bar) {
    bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'What is around ' + d.name);
    KINDS.forEach(function (k, i) { var b = mk('button', '', bar, k[0]); b.type = 'button'; b.addEventListener('click', function () { choose(i); }); keys.push([i, b]); });
  }
  /* phone: a strip of choices and one line about the place that was tapped */
  var bar = mk('div', 'isg-areabar', hm), card = mk('div', 'isg-areacard', hm); choices(bar);

  function get(url, abs) {
    var id = 'isg-area:' + url, old = null; try { old = sessionStorage.getItem(id); } catch (e) { }
    if (old) return Promise.resolve(JSON.parse(old));
    return fetch(abs ? url : 'https://api.mapbox.com/' + url + (url.indexOf('?') < 0 ? '?' : '&') + 'access_token=' + token).then(function (r) { if (!r.ok) throw Error(r.status); return r.json(); })
      .then(function (j) { if (j.error) throw Error('service'); try { sessionStorage.setItem(id, JSON.stringify(j)); } catch (e) { } return j; });
  }
  function flat(p) { return Math.hypot((p[0] - home[0]) * 69.17 * cos, (p[1] - home[1]) * 69.05); }
  function drive(p) {
    return get('directions/v5/mapbox/driving/' + home.map(function (v) { return v.toFixed(5); }).join(',') + ';' + (+p[0]).toFixed(5) + ',' + (+p[1]).toFixed(5) + '?geometries=geojson&overview=full&exclude=ferry')
      .then(function (j) { return j.routes && j.routes[0] || null; }).catch(function () { return null; });
  }
  function time(s) { var m = s / 60; m = m < 30 ? Math.max(1, Math.round(m)) : Math.round(m / 5) * 5; return m < 60 ? m + ' min' : Math.floor(m / 60) + ' hr' + (m % 60 ? ' ' + m % 60 + ' min' : ''); }
  function miles(m) { m /= 1609.344; var t = m < 10 ? m.toFixed(1) : String(Math.round(m)); return t + (t === '1.0' ? ' mile' : ' miles'); }
  /* drive to each, quickest first; a place across water, near on the map and far by road, is dropped */
  function timed(places) {
    return Promise.all(places.map(function (p) { return drive(p.at).then(function (r) { p.route = r; return p; }); })).then(function (all) {
      var some = all.some(function (p) { return p.route; });
      return all.filter(function (p) { return p.route ? p.route.distance / 1609.344 < flat(p.at) * 3 + 6 : !some; }).sort(function (a, b) { return a.route && b.route ? a.route.duration - b.route.duration : flat(a.at) - flat(b.at); });
    });
  }
  function places(k) {
    return get('search/searchbox/v1/category/' + k[1] + '?proximity=' + home.map(function (v) { return v.toFixed(4); }).join(',') + '&limit=25&country=us&language=en').then(function (j) {
      var had = {};
      return (j.features || []).filter(function (f) { var n = f.properties.name, a = f.properties.address || n; if (NEVER.test(n + ' ' + (f.properties.poi_category || []).slice(0, 1)) || had[n] || had[a] || (k[3] && !k[3].test(n)) || (k[4] && k[4].test(n)) || flat(f.geometry.coordinates) > k[2]) return false; had[n] = had[a] = 1; return true; })
        .map(function (f) { return { name: f.properties.name, at: f.geometry.coordinates, sub: [calm(f.properties.address), (f.properties.place_formatted || '').split(',')[0]].filter(function (s) { return s && !/[0-9]{5}/.test(s); }).join(', ') }; })
        .sort(function (a, b) { return flat(a.at) - flat(b.at); });
    });
  }
  /* a store listed twice, once by its own name and once by the co-op it buys from, is one store: keep its own name */
  function stores() {
    var bare = /^(true value|do it best|ace hardware|hardware hank)$/i, k = KINDS[kind('Hardware')];
    return get('search/searchbox/v1/category/' + k[1] + '?proximity=' + home.map(function (v) { return v.toFixed(4); }).join(',') + '&limit=25&country=us&language=en').then(function (j) {
      var out = [];
      (j.features || []).map(function (f) {
        var p = f.properties, town = (p.place_formatted || '').split(',')[0];
        return { name: p.name, at: f.geometry.coordinates, sub: [calm(p.address), town].filter(function (s) { return s && !/[0-9]{5}/.test(s); }).join(', '), door: (String(p.address || '').match(/^[A-Z]?[0-9]+/i) || [''])[0] + '|' + town, bare: bare.test(p.name) };
      }).filter(function (p) { return k[3].test(p.name) && !k[4].test(p.name) && !NEVER.test(p.name) && flat(p.at) <= k[2]; })
        .sort(function (a, b) { return a.bare - b.bare; }).forEach(function (p) {
          var twin = out.some(function (q) { return (p.door.charAt(0) !== '|' && q.door === p.door) || (/^(true value|do it best)$/i.test(p.name) && Math.hypot((p.at[0] - q.at[0]) * 48, (p.at[1] - q.at[1]) * 69) < .12); });
          if (!twin) out.push(p);
        });
      return out.sort(function (a, b) { return flat(a.at) - flat(b.at); });
    });
  }
  function bigStores() {
    return Promise.all(BIG.map(function (q) {
      return get('search/searchbox/v1/forward?q=' + encodeURIComponent(q[0]) + '&proximity=' + home.map(function (v) { return v.toFixed(4); }).join(',') + '&limit=5&country=us&types=poi&language=en').then(function (j) {
        return timed((j.features || []).filter(function (f) { return q[1].test(f.properties.name) && flat(f.geometry.coordinates) < 115; })
          .map(function (f) { return { name: q[0], far: 1, at: f.geometry.coordinates, sub: (f.properties.place_formatted || '').split(',').slice(0, 1).join('') }; }).sort(function (a, b) { return flat(a.at) - flat(b.at); }).slice(0, 2));
      }).then(function (L) { return L.filter(function (p) { return p.route && p.route.duration < BIGMAX; }).slice(0, 1); }).catch(function () { return []; });
    })).then(function (q) { return [].concat.apply([], q).sort(function (a, b) { return a.route.duration - b.route.duration; }); });
  }
  function towns() {
    var by = TOWNS.slice().sort(function (a, b) { return flat([a[1], a[2]]) - flat([b[1], b[2]]); }), near = by.filter(function (t) { return !t[3]; }).slice(0, 3).filter(function (t, i) { return !i || flat([t[1], t[2]]) < 45; }), big = by.filter(function (t) { return t[3]; }).slice(0, 1);
    return near.concat(big).filter(function (t) { return flat([t[1], t[2]]) < 160; }).map(function (t) { return { name: t[0], at: [t[1], t[2]], sub: '' }; });
  }
  function grades(a) { var g = String(a.GRADE_RANGE || '').split('-').map(function (x) { return x === 'PK' || x === 'KG' ? x.replace('KG', 'K') : String(Number(x) || x); }); return g[0] ? 'Grades ' + g.filter(function (x, i) { return !i || x !== g[0]; }).join(' to ') : ''; }
  function schools() {
    return get(DPI + 'Wisconsin_School_Districts/FeatureServer/9/query?f=json&where=1%3D1&outFields=DISTRICT,SDID,TYPE&returnGeometry=false&geometry=' + home.map(function (v) { return v.toFixed(5); }).join(',') + '&geometryType=esriGeometryPoint&inSR=4326&spatialRel=esriSpatialRelIntersects', 1).then(function (d) {
      var ds = (d.features || []).map(function (f) { return f.attributes; }); if (!ds.length) return { ds: [], list: [] };
      var where = 'SDID IN (' + ds.map(function (x) { return "'" + String(x.SDID).replace(/[^0-9]/g, '') + "'"; }).join(',') + ") AND VIRTUAL='No'";
      return get(DPI + 'Wisconsin_Public_Schools/FeatureServer/20/query?f=json&where=' + encodeURIComponent(where) + '&outFields=SCHOOL,SCHOOLTYPE,GRADE_RANGE,CITY,LAT,LON&returnGeometry=false', 1).then(function (s) {
        var n = {}, L = (s.features || []).map(function (f) { var a = f.attributes; return { name: a.SCHOOL, at: [a.LON, a.LAT], sub: [grades(a), a.CITY].filter(Boolean).join(', '), type: a.SCHOOLTYPE }; }).filter(function (p) { return p.at[0] && p.at[1]; })
          .sort(function (a, b) { return flat(a.at) - flat(b.at); }).filter(function (p) { n[p.type] = (n[p.type] || 0) + 1; return n[p.type] <= 3; }).slice(0, 8);
        return { ds: ds, list: L };
      });
    });
  }


  /* ---- the list ---- */
  function line(p, first) {
    var b = mk('button', 'isg-amap__row' + (first ? ' is-first' : ''), ui.list), l = mk('span', '', b), r = mk('span', '', b); b.type = 'button';
    mk('b', '', l, p.name); if (p.sub) mk('i', '', l, p.sub);
    if (p.route) { mk('b', 'isg-amap__min', r, time(p.route.duration)); mk('i', '', r, miles(p.route.distance)); }
    p.row = b; b.addEventListener('click', function () { pick(p); });
  }
  function note(s) { say(wide ? '' : s); if (ui) { ui.list.innerHTML = ''; mk('p', '', ui.list, s); } }
  function say(name, sub, more) {
    card.innerHTML = ''; card.classList.toggle('is-on', !!name); if (!name) return;
    mk('b', '', card, name); if (sub) mk('span', '', card, sub); if (more) mk('i', '', card, more);
  }
  /* groups: [heading, places] */
  function fill(t, groups, none) {
    if (t !== turn) return; groups = groups.filter(function (g) { return g[1].length; });
    shown = [].concat.apply([], groups.map(function (g) { return g[1]; }));
    if (!shown.length) note(none);
    else { say(); if (ui) { ui.list.innerHTML = ''; groups.forEach(function (g) { mk('h4', '', ui.list, g[0]); g[1].forEach(function (p, i) { line(p, !i); }); }); mk('p', 'isg-amap__src', ui.list, now === 1 ? 'Wisconsin Department of Public Instruction. Confirm the assigned school with the district.' : 'Places and drive times: Mapbox.'); } }
    paint();
  }
  function begin(i) {
    now = i; keys.forEach(function (q) { q[1].classList.toggle('is-on', q[0] === i); q[1].setAttribute('aria-pressed', q[0] === i); });
    shown = []; paint(true); note('Loading'); if (ui) ui.list.scrollTop = 0; return ++turn;
  }
  function near(name, n) { return places(KINDS[kind(name)]).then(function (L) { return timed(L.slice(0, n)); }).catch(function () { return []; }); }
  function choose(i) {
    if (ui) ui.find.value = ''; var t = begin(i), k = KINDS[i];
    if (i === 0) return Promise.all([timed(towns()), near('Hospital', 3), near('Groceries', 3)]).then(function (q) {
      fill(t, q[0].some(function (p) { return p.route; }) ? [['Towns', q[0]], ['Nearest hospital', q[1].slice(0, 1)], ['Nearest groceries', q[2].slice(0, 1)]] : [], 'Drive times could not be loaded.');
    });
    if (i === 1) return schools().then(function (s) { return timed(s.list).then(function (L) { fill(t, [[s.ds.map(function (x) { return x.DISTRICT; }).join(' and ') + ' School District', L]], 'No schools found.'); }); }).catch(function () { fill(t, [], 'Schools could not be loaded.'); });
    if (k[0] === 'Hardware') return Promise.all([stores().then(function (L) { return timed(L.slice(0, 4)); }).catch(function () { return []; }), bigStores()]).then(function (q) { fill(t, [['Hardware', q[0]], ['Large home stores', q[1]]], 'None within a two hour drive.'); });
    places(k).then(function (L) { return timed(L.slice(0, 6)); }).then(function (L) { fill(t, [[k[0], L]], 'None within ' + k[2] + ' miles.'); }).catch(function () { fill(t, [], 'This list could not be loaded.'); });
  }
  /* any place, store or address, nearest drive first */
  function search(q) {
    var t = begin(-2);
    get('search/searchbox/v1/forward?q=' + encodeURIComponent(q) + '&proximity=' + home.map(function (v) { return v.toFixed(4); }).join(',') + '&limit=8&country=us&types=poi,address,place&language=en').then(function (j) {
      var had = {};
      return timed((j.features || []).filter(function (f) { var p = f.properties, id = p.name + '|' + (p.address || ''); if (had[id] || NEVER.test(p.name + ' ' + (p.poi_category || []).slice(0, 1)) || flat(f.geometry.coordinates) > 200) return false; had[id] = 1; return true; }).slice(0, 6)
        .map(function (f) { var p = f.properties; return { name: p.name, at: f.geometry.coordinates, sub: [p.address !== p.name && calm(p.address), (p.place_formatted || '').split(',')[0]].filter(function (s) { return s && !/[0-9]{5}/.test(s); }).join(', ') }; }));
    }).then(function (L) { fill(t, [['Results', L]], 'Nothing found within 200 miles.'); }).catch(function () { fill(t, [], 'The search could not be loaded.'); });
  }

  /* ---- the map ---- */
  function pt(p, props) { return { type: 'Feature', geometry: { type: 'Point', coordinates: p }, properties: props || {} }; }
  function way(p) { return { type: 'Feature', geometry: p.route.geometry, properties: {} }; }
  function set(id, f) { map.getSource(id).setData({ type: 'FeatureCollection', features: f }); }
  function pick(p) {
    shown.forEach(function (q) { if (q.row) q.row.classList.toggle('is-on', q === p); });
    if (!wide) say(p.name, p.sub, p.route ? time(p.route.duration) + ' drive, ' + miles(p.route.distance) : '');
    if (!map || !p.route) return; set('isg-area-way', [way(p)]); if (wide) frame([p]);
  }
  function frame(L) {
    var b = new mapboxgl.LngLatBounds(home, home); L.forEach(function (p) { b.extend(p.at); if (L.length === 1 && p.route) p.route.geometry.coordinates.forEach(function (q) { b.extend(q); }); });
    var small = el.clientWidth < 500; map.fitBounds(b, { padding: small ? { top: 34, bottom: 90, left: 60, right: 90 } : wide ? { top: 60, bottom: 60, left: 90, right: 120 } : { top: 45, bottom: 75, left: 80, right: 110 }, maxZoom: 14, duration: calmMotion ? 0 : 700 });
  }
  function paint(still) {
    if (!map) return;
    set('isg-area-way', shown.filter(function (p) { return p.route && (now === 0 || p.far); }).map(way));
    set('isg-area-pts', shown.map(function (p, i) { return pt(p.at, { i: i, name: p.name + (p.route ? String.fromCharCode(10) + time(p.route.duration) : '') }); }));
    if (!still && shown.length) frame(shown);
  }
  function pin() {
    var c = document.createElement('canvas'), k = 3 * 1.25, g; c.width = Math.round(28 * k); c.height = Math.round(38 * k); g = c.getContext('2d');
    g.setTransform(k, 0, 0, k, 14 * k, 38 * k); g.fillStyle = '#506caa'; g.fill(new Path2D('M0 0L-10.1 -18.8A11.5 11.5 0 1 1 10.1 -18.8Z'));
    g.beginPath(); g.arc(0, -24.3, 5, 0, 7); g.fillStyle = '#fff'; g.fill(); return g.getImageData(0, 0, c.width, c.height);
  }
  function layers(m) {
    if (m.getSource('isg-area-pts')) return;
    var font = ['Open Sans Regular', 'Arial Unicode MS Regular'];
    (m.getStyle().layers || []).some(function (l) { var f = l.layout && l.layout['text-font']; if (Array.isArray(f) && typeof f[0] === 'string' && f[0] !== 'literal') { font = f; return true; } return false; });
    var none = { type: 'geojson', data: { type: 'FeatureCollection', features: [] } };
    m.addSource('isg-area-way', none); m.addSource('isg-area-pts', none); m.addSource('isg-area-home', { type: 'geojson', data: pt(home, { name: d.name }) });
    m.addLayer({ id: 'isg-area-case', type: 'line', source: 'isg-area-way', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#fff', 'line-width': 6 } });
    m.addLayer({ id: 'isg-area-way', type: 'line', source: 'isg-area-way', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#0C0F24', 'line-width': 3 } });
    /* dots are brand blue, solid, no outline: never navy or white (Alex 2026-12-22). The community is the pin from
       the lake maps, never a dot (Alex: "the subject property and map items need to have different icons"), and its name wins any clash */
    m.addLayer({ id: 'isg-area-pts', type: 'circle', source: 'isg-area-pts', paint: { 'circle-radius': 8, 'circle-color': '#506caa' } });
    if (!m.hasImage('isg-area-pin')) m.addImage('isg-area-pin', pin(), { pixelRatio: 3 });
    [['isg-area-names', 'isg-area-pts'], ['isg-area-homename', 'isg-area-home']].forEach(function (q) {
      var own = q[1] === 'isg-area-home';
      m.addLayer({ id: q[0], type: 'symbol', source: q[1], layout: Object.assign(own ? { 'icon-image': 'isg-area-pin', 'icon-anchor': 'bottom', 'icon-allow-overlap': true, 'text-optional': true } : {}, { 'text-field': ['get', 'name'], 'text-font': font, 'text-size': 13, 'text-variable-anchor': own ? ['left', 'right', 'top'] : ['left', 'right', 'top', 'bottom'], 'text-radial-offset': own ? 1.4 : 1, 'text-justify': 'auto', 'text-max-width': m.getContainer().clientWidth < 600 ? 8 : 11 }), paint: { 'text-color': '#0C0F24', 'text-halo-color': '#fff', 'text-halo-width': 2 } });
    });
    ['isg-area-pts', 'isg-area-names'].forEach(function (id) {
      m.on('click', id, function (e) { var p = e.features[0] && shown[e.features[0].properties.i]; if (!p) return; pick(p); if (wide && p.row) ui.list.scrollTop = Math.max(0, p.row.offsetTop - 60); });
      m.on('mouseenter', id, function () { m.getCanvas().style.cursor = 'pointer'; }); m.on('mouseleave', id, function () { m.getCanvas().style.cursor = ''; });
    });
  }
  /* the page's own map is made inside the page's code; it answers a window resize, and that is where it can be picked up */
  function own() {
    if (!window.mapboxgl) return null;
    var box = hm.classList.contains('mapboxgl-map') ? hm : hm.querySelector('.mapboxgl-map') || hm, got = null, P = mapboxgl.Map.prototype, was = P.resize;
    P.resize = function () { if (this.getContainer() === box) got = this; return was.apply(this, arguments); };
    window.dispatchEvent(new Event('resize')); P.resize = was; if (got) { got.setMaxBounds(null); got.setMinZoom(5); } return got;
  }
  function full() {
    if (!window.mapboxgl || !window.ISG || !ISG.MAP_STYLE) return null; mapboxgl.accessToken = token;
    var m = new mapboxgl.Map({ container: ui.map, style: ISG.MAP_STYLE, center: home, zoom: 9, projection: 'mercator', cooperativeGestures: true, pitchWithRotate: false, dragRotate: false });
    m.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'bottom-right'); return m;
  }
  function ready() {
    /* a layer can only be added once the style is in; asking the map whether it is ready also says no while tiles load */
    var id = wide ? 'full' : 'own', tries = 0; map = null;
    (function go() {
      if (id !== (wide ? 'full' : 'own')) return;
      try { if (!maps[id]) maps[id] = wide ? full() : own(); if (!maps[id]) throw 0; layers(maps[id]); } catch (e) { if (++tries < 80) setTimeout(go, 150); return; }
      map = maps[id]; el = map.getContainer(); map.resize(); paint();
    })();
    if (now < 0) choose(0);
  }

  /* ---- opening across the row, and closing ---- */
  function panel() {
    ui = { box: mk('div', 'isg-amap', row) }; ui.box.setAttribute('role', 'region'); ui.box.setAttribute('aria-label', 'Area map of ' + d.name);
    var top = mk('div', 'isg-amap__top', ui.box); ui.x = mk('button', 'isg-amap__x', top); ui.x.type = 'button'; ui.x.setAttribute('aria-label', 'Close the area map');
    ui.x.innerHTML = '<svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true"><path d="M1.5 1.5L16.5 16.5M16.5 1.5L1.5 16.5" stroke="currentColor" stroke-width="2"/></svg>'; ui.x.addEventListener('click', close);
    choices(mk('div', 'isg-amap__bar', top));
    var side = mk('div', 'isg-amap__side', ui.box), form = mk('form', 'isg-amap__find', side), wait = 0; ui.find = mk('input', '', form); ui.find.type = 'search'; ui.find.placeholder = 'Search places near here'; ui.find.setAttribute('aria-label', 'Search places near ' + d.name); ui.find.autocomplete = 'off';
    function go() { clearTimeout(wait); var q = ui.find.value.trim(); if (q.length > 2 && q !== ui.last) { ui.last = q; search(q); } else if (!q && now === -2) { ui.last = ''; choose(0); } }
    form.addEventListener('submit', function (e) { e.preventDefault(); go(); }); ui.find.addEventListener('input', function () { clearTimeout(wait); wait = setTimeout(go, 700); });
    ui.list = mk('div', 'isg-amap__list', side); ui.list.setAttribute('aria-live', 'polite'); ui.map = mk('div', '', mk('div', 'isg-amap__map', ui.box));
    ui.box.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }
  /* it grows out of the map's own place, and goes back into it */
  function seat() { var a = row.getBoundingClientRect(), b = hm.getBoundingClientRect(), h = ui.box.offsetHeight; return 'inset(' + [b.top - a.top, a.right - b.right, a.top + h - b.bottom, b.left - a.left].map(function (v) { return Math.max(0, Math.round(v)) + 'px'; }).join(' ') + ')'; }
  function open() {
    if (!ui) panel(); wide = true; if (getComputedStyle(row).position === 'static') row.style.position = 'relative';
    row.style.minHeight = '600px'; ui.box.classList.add('is-on'); ui.box.style.transition = 'none'; ui.box.style.clipPath = seat(); ui.box.offsetWidth;
    ui.box.style.transition = ''; ui.box.style.clipPath = 'inset(0px 0px 0px -20px)'; ready(); ui.x.focus({ preventScroll: true });
  }
  function close(now) {
    if (!wide) return; wide = false; map = null; ui.box.style.clipPath = seat(); back();
    setTimeout(function () { if (wide) return; ui.box.classList.remove('is-on'); row.style.minHeight = ''; }, calmMotion || now === true ? 0 : 440);
  }
  var big = matchMedia('(min-width: 992px)'); (big.addEventListener ? big.addEventListener('change', flip) : big.addListener(flip));
  function flip() { if (wide && !big.matches) close(true); else if (big.matches && hm.classList.contains('isg-cmarea')) back(); }
  return {
    /* true when it opened over the row, so the lots stay where they are underneath */
    open: function () { if (big.matches) { open(); return true; } wide = false; hm.classList.add('isg-cmarea'); ready(); return false; }
  };
}
/* Subdivision pages: the hero map gets two views, Community Map (the lots) and Area Map (the page's own Mapbox map).
   PAGES names the pages that have a lot file in community/. LIVE false keeps it to browsers that opened a page with #cmap (#cmap-off ends it). */
(function () {
  var LIVE = false, PAGES = { '/wi/bayfield/bolder-pointe': 'bolder-pointe', '/wi/bayfield/apostle-highlands': 'apostle-highlands', '/wi/bayfield/brickyard-creek': 'brickyard-creek', '/wi/cornucopia/sawgrass': 'sawgrass' };
  var here = location.pathname.replace(/[/]+$/, ''), slug = PAGES[here];
  cards();
  if (!slug) return;
  try {
    if (location.hash === '#cmap') localStorage.setItem('isg-cmap', '1');
    if (location.hash === '#cmap-off') localStorage.removeItem('isg-cmap');
    if (!LIVE && !localStorage.getItem('isg-cmap')) return;
  } catch (e) { if (!LIVE) return; }
  var BASE = window.ISG_COMMUNITY_BASE || (document.currentScript && document.currentScript.src.replace(/js[/][^/]*$/, 'community/')) || '';
  var data = fetch(BASE + slug + '.json').then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });

  /* the state's transfer returns by parcel, date, price and lots in the sale, never a name: added to every month by a scheduled task, so
     it is read from the branch and not from the fixed version; the fixed copy stands in when that fails */
  function read(u) { return fetch(u).then(function (r) { if (!r.ok) throw 0; return r.json(); }); }
  var sold = read('https://raw.githubusercontent.com/ISGRE715/northernwi-realestate-site/claude/project-thread-ffulzj/community/sales.json').catch(function () { return read(BASE + 'sales.json'); }).then(function (j) { return j.sales || {}; }).catch(function () { return {}; });

  function listings() {
    var place = ((window.ISG && ISG.PLACES) || {})[here + '/'];
    if (!place || !place.ring) return Promise.resolve([]);
    var q = '&condition=' + encodeURIComponent(JSON.stringify({ location: { mapPath: place.ring } })) + '&pageSize=100&page=1&currPage=1&listingSort=RELEVANCE&timezone=GMT-0500&listingType=';
    return Promise.all(['all-listing', 'sold-listing'].map(function (t) {
      return fetch('/wp-admin/admin-ajax.php?action=lofty_idx_api&path=/search/realTimeListings' + q + t).then(function (r) { return r.json(); }).then(function (r) { var d = r.data || r; return (d.data || d).listings || []; }).catch(function () { return []; });
    })).then(function (a) { return a[0].concat(a[1]); });
  }

  function build(d, hm) {
    var st = document.createElement('style'); st.id = 'isg-community-css'; st.textContent = CSS; document.head.appendChild(st);
    var area = isgAreaMap(hm, d, function () { show(true); on[1].focus({ preventScroll: true }); });
    /* a section, because the page stays hidden until its sections, headings and images hold still */
    var host = document.createElement('section'); host.className = 'isg-cmhost'; hm.appendChild(host);
    var tabs = document.createElement('div'); tabs.className = 'isg-wtabs isg-cmtabs'; tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', 'Map view');
    /* the live map's pins and key sit above anything laid over them, so they are out of sight while the lots show */
    var on = [['Community Map', true], ['Area Map', false]].map(function (t) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = t[0];
      b.addEventListener('click', function () { show(t[1]); }); tabs.appendChild(b); return b;
    });
    function show(lots) {
      if (!lots && area.open()) return;
      host.style.display = lots ? '' : 'none'; hm.classList.toggle('isg-cmon', lots);
      on.forEach(function (b, i) { b.classList.toggle('is-on', !i === lots); b.setAttribute('aria-pressed', !i === lots); });
      if (lots) hm.classList.remove('isg-cmarea');
    }
    var bare = !hm.classList.contains('isg-heromap');
    /* the page's phone fit moves the map between the text and the buttons; the names go with it */
    function seat() {
      var phone = bare || matchMedia('(max-width: 767px)').matches; hm.classList.toggle('isg-cmin', phone);
      if (phone ? tabs.parentNode !== hm : hm.nextSibling !== tabs) { if (phone) hm.appendChild(tabs); else hm.parentNode.insertBefore(tabs, hm.nextSibling); }
    }
    seat(); window.addEventListener('resize', seat);
    new MutationObserver(seat).observe(hm.parentNode, { childList: true });
    show(true);
    /* the aerial comes in whole, then the map opens on it; without it the flat drawing stands in */
    var feed = listings(), go = function () { window.ISG_COMMUNITY = isgCommunityMap(host, d, feed, sold); }; facts(d);
    go();
  }
  /* the server can keep an old copy of a town's page list that has no photo for a new community; its card then gets the photo here */
  function cards() {
    var PHOTO = { '/wi/cornucopia/sawgrass/': 'https://assets.agentfire3.com/uploads/sites/2744/2026/12/sawgrass-cornucopia-wi-aerial-view-768x384.fit.jpg' };
    if (!Object.keys(PHOTO).some(function (k) { return k.indexOf(here + '/') === 0 && k !== here + '/'; })) return;
    function put() {
      [].forEach.call(document.querySelectorAll('.isg-place'), function (a) {
        var src = PHOTO[a.pathname], box = a.querySelector('.isg-place__img--ring'); if (!src || !box) return;
        box.className = 'isg-place__img'; box.innerHTML = ''; box.style.backgroundImage = 'url("' + src + '")';
        a.classList.remove('isg-place--text'); a.classList.add('isg-place--photo');
      });
    }
    var eye = new MutationObserver(put); eye.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(function () { eye.disconnect(); }, 20000); put();
  }
  /* a few facts about the community in the site's grid. No table of lots: the map is the list (Alex 2026-12-22) */
  function facts(d) {
    var after = document.querySelector('.isg-sec-forsale') || document.querySelector('.isg-sec-nav'); if (!after || !d.facts) return;
    function mk(cls, parent, text) { var e = document.createElement('div'); e.className = cls; if (text) e.textContent = text; if (parent) parent.appendChild(e); return e; }
    var sec = mk('isg-sec isg-cmlots cbl cbl__block'), box = mk('cbl__container container', sec), h = document.createElement('h2'); sec.id = 'isg-sec-lots';
    h.className = 'cb-title h2'; h.textContent = 'About ' + d.name; box.appendChild(h);
    var g = mk('isg-cmfacts', box); if (d.facts.length < 4) g.classList.add('is-rows');
    d.facts.forEach(function (f) { var c = mk('isg-cmfact', g); mk('isg-cm__k', c, f[0]); mk('isg-cm__v', c, f[1]); });
    after.parentNode.insertBefore(sec, after.nextSibling);
  }
  function start() {
    var n = 0;
    data.then(function (d) {
      if (!d) return;
      (function look() {
        /* the older pages keep their map in its own section, and phones lift it into the hero */
        var hm = document.querySelector('.isg-sec-hero .isg-heromap') || document.querySelector('.isg-sec .isg-maplist-map.mapboxgl-map');
        if (hm) return build(d, hm);
        if (++n < 100) setTimeout(look, 100);
      })();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
})();
