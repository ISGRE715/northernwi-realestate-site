(function(){var CSS=".isg-cm{position:relative;overflow:hidden;background:#fff;font-family:Roboto,Arial,sans-serif;color:#0C0F24} .isg-cm .isg-cm__svg{position:absolute;inset:0;width:100%;height:100%!important;display:block;float:none} .isg-cm__svg *{vector-effect:non-scaling-stroke} .isg-cm__con path.isg-cm__water{fill:#0C0F24;stroke:none} .isg-cm__con path.isg-cm__sand{stroke:none} .isg-cm__walk path{fill:none;stroke:#0C0F24;stroke-width:2;stroke-dasharray:.1 4.6;stroke-linecap:round;stroke-linejoin:round} .isg-cm__walk{pointer-events:none} .isg-cm__reach{stroke:#686672;stroke-width:1;fill:none} /* the lake maps' own lines: see STYLE in src/depth/depth-map.js */ .isg-cm__road path{fill:none;stroke:#eee;stroke-width:var(--road,4px);stroke-linejoin:round;stroke-linecap:round;pointer-events:none} .isg-cm__road .is-hwy{stroke-width:calc(var(--road,4px) + 1px)} .isg-cm__near path,.isg-cm__edge{fill:none;stroke:#a3a3aa;stroke-width:1.2;stroke-linejoin:round;pointer-events:none} .isg-cm__out{fill:none;stroke:#000;stroke-width:2.2;stroke-linejoin:round;pointer-events:none} .is-many .isg-cm__out{stroke-width:1.6} .isg-cm__out.is-pick{stroke-width:3} .isg-cm__build,.isg-cm__keep,.isg-cm__ease{fill:none;stroke:#111;pointer-events:none} .isg-cm__build{stroke-width:1.2;stroke-dasharray:5 3} .isg-cm__keep{stroke-width:1.4;stroke-dasharray:2 2.5} .isg-cm__ease{stroke-width:1.1;stroke-dasharray:11 4} .isg-cm:not(.has-build) .isg-cm__lines:not(.is-on) .isg-cm__build,.isg-cm:not(.has-keep) .isg-cm__keep.is-all,.isg-cm.is-open .isg-cm__keep.is-all,.isg-cm__lines:not(.is-on) .isg-cm__keep,.isg-cm__lines:not(.is-on) .isg-cm__ease{display:none} .isg-cm:not(.has-size) .isg-cm__ac{display:none} .isg-cm__tags{transition:opacity .25s} .is-fly .isg-cm__tags,.is-fly .isg-cm__pins{opacity:0;transition:opacity .1s} .isg-cm__zone,.isg-cm__wave,.isg-cm__pipe{transition:opacity .25s}.is-fly .isg-cm__zone,.is-fly .isg-cm__wave,.is-fly .isg-cm__pipe{opacity:0;transition:none} .isg-cm__card.is-on{animation:isg-cm-up .55s cubic-bezier(.3,.7,.2,1)} @keyframes isg-cm-up{from{transform:translateY(100%)}to{transform:none}} @media (prefers-reduced-motion:reduce){.isg-cm__card.is-on{animation:none}} .isg-cm__bar{fill:none;stroke:#111;stroke-width:1.2} .isg-cm__bar.is-wet{stroke:#fff} .isg-cm__face{fill:#fff;fill-opacity:0;transition:fill .12s,fill-opacity .12s} .isg-cm__lot.is-live .isg-cm__face{fill:#283362;fill-opacity:1} .isg-cm__lot.is-over .isg-cm__face{fill:#2f4b62;fill-opacity:1} .isg-cm__lines.is-live .isg-cm__build,.isg-cm__lines.is-live .isg-cm__keep{display:none} .isg-cm__lines.is-over .isg-cm__build,.isg-cm__lines.is-over .isg-cm__keep{stroke:#fff} .isg-cm__bld path{fill:#8b8b95;stroke:none;pointer-events:none} .isg-cm__hit{fill:transparent;stroke:transparent;cursor:pointer;outline:none} .isg-cm__hit:focus-visible{stroke:#283362;stroke-width:4} .isg-cm__sw{position:absolute;right:0;bottom:0;z-index:2;display:flex;flex-direction:column;gap:6px} body .isg-cm .isg-cm__sw button{display:flex;align-items:center;justify-content:flex-start;gap:9px;width:auto;height:auto;margin:0;border:0;border-radius:0;background:#eee;color:#283362;font:400 13px/1 Roboto,Arial,sans-serif;letter-spacing:0;text-transform:none;padding:9px 12px;cursor:pointer;box-shadow:none;transition:background-color .15s ease-in-out,color .15s ease-in-out} body .isg-cm .isg-cm__sw button:hover{background:#d9d9d9} body .isg-cm .isg-cm__sw button.is-on{background:#0C0F24;color:#fff} body .isg-cm .isg-cm__sw button.is-on:hover{background:#2b4a68} .isg-cm__sw svg,.isg-cm__sw i{display:block;flex:none;width:24px!important;height:4px!important} .isg-cm__sw svg path{display:inline!important;stroke:currentColor} .isg-cm.is-open .isg-cm__sw{display:none} .is-slim .isg-cm__sw{left:0;flex-direction:row} body .isg-cm.is-slim .isg-cm__sw button{flex:1 1 auto;justify-content:center;gap:6px;height:38px;padding:0 4px;font-size:12px;white-space:nowrap} .is-slim .isg-cm__sw svg{width:16px!important}.is-slim .isg-cm__sw i{display:none} .isg-cm__tags{pointer-events:none} .isg-cm__tags text{font:400 12px Roboto,Arial,sans-serif;fill:#111;paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round} .isg-cm__tags .isg-cm__r{fill:#686672} .isg-cm__tags .isg-cm__n{font:700 12px Manrope,Arial,sans-serif;stroke:#fff;stroke-width:2.5px} .isg-cm__tags .isg-cm__n.is-live,.isg-cm__tags .isg-cm__n.is-tag,.isg-cm__tags .isg-cm__n.is-part{font-weight:800;font-size:13px} .isg-cm__tags .isg-cm__n.is-live{fill:#fff;stroke:#283362} .isg-cm__tags .isg-cm__ac{transition:fill .12s} .isg-cm__tags .is-over{fill:#fff;stroke:#2f4b62} .isg-cm__tags .isg-cm__z{stroke:#fff} .isg-cm__tags .isg-cm__n.is-tag{fill:#fff;stroke:none} .isg-cm__tag{fill:#283362;stroke:none} .isg-cm__tags .isg-cm__n.is-part{stroke:#fff;stroke-width:5px} .isg-cm__tags .isg-cm__w{fill:#fff;stroke:none;font-weight:500;font-size:13px;letter-spacing:.06em} .isg-cm__tags .isg-cm__key.is-wet{fill:#fff;stroke:none} .isg-cm__flag{position:absolute;left:0;top:0;padding:9px 13px;background:#0C0F24;color:#fff;font:400 13px/1.35 Roboto,Arial,sans-serif;white-space:nowrap;pointer-events:none;visibility:hidden;z-index:3} .isg-cm__flag.is-on{visibility:visible} .isg-cm__flag b{display:block;font:800 14px/1.3 Manrope,Arial,sans-serif} .isg-cm__card{position:absolute;left:0;right:0;bottom:0;background:#fff;display:none;z-index:4;padding:14px 0 0} .isg-cm__card.is-on{display:block} .isg-cm__top{display:flex;align-items:baseline;gap:12px;padding:0 48px 12px 16px;position:relative} .isg-cm__name{font:800 20px/1.2 Manrope,Arial,sans-serif;white-space:nowrap} .isg-cm__addr{font-size:14px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .isg-cm__x{position:absolute;right:4px;top:-10px;width:44px;height:44px;padding:0;border:0;background:none;color:#0C0F24;cursor:pointer;display:flex;align-items:center;justify-content:center} .isg-cm__grid{display:flex;border-top:1.5px solid #dcdce0} .isg-cm__cell{flex:1 1 0;min-width:0;padding:10px 8px 11px 16px;border-left:1.5px solid #dcdce0} .isg-cm__cell:first-child{border-left:0} .isg-cm__k{font:400 12px/1.3 Roboto,Arial,sans-serif;text-transform:uppercase;letter-spacing:.08em} .isg-cm__v{font:800 17px/1.3 Manrope,Arial,sans-serif;margin-top:2px} .isg-cm__row{display:flex;align-items:center;justify-content:space-between;gap:12px;border-top:1.5px solid #dcdce0;padding:10px 16px;font-size:14px;line-height:1.35} .isg-cm__row.is-live .isg-cm__say{font:800 16px/1.3 Manrope,Arial,sans-serif} .isg-cm__past{overflow-y:auto;overscroll-behavior:contain} .isg-cm__go{color:#0C0F24!important;font-weight:500;text-decoration:underline!important;text-underline-offset:3px;white-space:nowrap} .isg-cm.is-low .isg-cm__card{padding-top:9px} .isg-cm.is-low .isg-cm__top{padding-bottom:7px} .isg-cm.is-low .isg-cm__name{font-size:17px} .isg-cm.is-low .isg-cm__cell{padding:6px 6px 7px 12px} .isg-cm.is-low .isg-cm__k{font-size:12px;letter-spacing:.02em;white-space:nowrap} .isg-cm.is-low .isg-cm__v{font-size:15px;margin-top:0} .isg-cm.is-low .isg-cm__row{padding:7px 12px} /* a plat drawn as the clickable map on every lake page (b() in the water module, src/depth/lake-map.js): grey land, white roads, grey buildings, the same lettering. Lots are light and navy stays with the water (Alex 2026-12-23); height lines run over land and lots alike, each hundred feet written in its own line as a lake's depths are */ /* white ground, lots #eeeeee: the map has no box of its own, it ends where its lines are cut off (Alex 2026-12-23) */ .isg-cm.is-sheet{background:#fff} .is-sheet .isg-cm__face{fill:#eeeeee;fill-opacity:1;transition:fill .3s,fill-opacity .3s} /* a lot with a listing is one soft blue whatever its status; the bubble alone says active or contingent (Alex 2026-12-23: no shades of the amber on the lot) */ .is-sheet .isg-cm__lot.is-live .isg-cm__face,.is-sheet .isg-cm__lot.is-hold .isg-cm__face{fill:#94a6cd} .is-sheet .isg-cm__lot.is-over .isg-cm__face{fill:#dcdce1} .is-sheet .isg-cm__lot.is-on .isg-cm__face{fill:#fff;fill-opacity:1} .is-sheet .isg-cm__lot.is-live.is-over .isg-cm__face,.is-sheet .isg-cm__lot.is-hold.is-over .isg-cm__face{fill:#506caa} .is-sheet .isg-cm__edge{stroke:#fff;stroke-width:var(--gap,5);stroke-linejoin:round} .is-sheet.is-open .isg-cm__lines .isg-cm__edge{stroke:#fff;stroke-width:6} .isg-cm__full{display:none}.is-sheet .isg-cm__full{display:inline;fill:#fff;stroke:#fff;stroke-width:12;paint-order:stroke;pointer-events:none} .is-sheet .isg-cm__out.is-pick{fill:none;stroke:#31303f;stroke-width:2.5} .is-sheet .isg-cm__high path{fill:none;stroke:#e3e3e7;stroke-width:1;stroke-linejoin:round;pointer-events:none} .is-sheet .isg-cm__high .is-hundred{stroke:#d6d6db;stroke-width:1.75} .is-sheet .isg-cm__road path{stroke:#31303f} .is-sheet .isg-cm__near,.is-sheet .isg-cm__out:not(.is-pick),.is-sheet .isg-cm__build,.is-sheet .isg-cm__keep,.is-sheet .isg-cm__ease{display:none!important} .is-sheet .isg-cm__bld path{fill:#a2a2ab;transition:fill .3s}.is-sheet.is-open .isg-cm__bld path{fill:#686672} .isg-cm__golf path{stroke:none;pointer-events:none}.isg-cm .is-mow{fill:#c3cbc6}.isg-cm .is-mown{fill:#b7c0ba}.isg-cm__golf .is-g{fill:#9ca8a0}.isg-cm:not(.is-open) .is-again{display:none}.isg-cm__golf .is-b{fill:#fff}.isg-cm__golf .is-w{fill:#0c0f24} .isg-cm__tags .isg-cm__pole{fill:none;stroke:#55645b;stroke-width:1.5}.isg-cm__tags .isg-cm__hole-no{fill:#55645b;stroke:#fff;stroke-width:1;paint-order:stroke} .is-sheet .isg-cm__tags .isg-cm__hole{font:700 10.5px Roboto,Arial,sans-serif;fill:#fff;stroke:none} .isg-cm__tags .isg-cm__tie{fill:none;stroke:#31303f;stroke-width:1}.isg-cm__tags .isg-cm__club{fill:#31303f;stroke:#fff;stroke-width:1.5;paint-order:stroke}.is-sheet .isg-cm__tags .isg-cm__clubname{font:700 12px Roboto,Arial,sans-serif;fill:#31303f} .is-sheet .isg-cm__tags .isg-cm__course{font:500 12px Roboto,Arial,sans-serif;letter-spacing:.3px} .isg-cm__osm{position:absolute;background:#fff;padding:3px 7px;left:0;bottom:0;z-index:1;font:400 11px/1.35 Roboto,Arial,sans-serif;color:#55545f;pointer-events:none}.isg-cm__svy{padding:7px 12px 9px;font:400 11px/1.35 Roboto,Arial,sans-serif;color:#55545f}.cmf .isg-cm__svy{padding-left:16px}.isg-cm__osm a{color:inherit;text-decoration:none;pointer-events:auto}.is-open .isg-cm__osm{display:none} .is-sheet .isg-cm__zone path,.is-sheet .isg-cm__wave path{fill:none;stroke:#31303f;stroke-width:1.2;pointer-events:none} .is-sheet .isg-cm__zone .is-rim{stroke-dasharray:9 3} .is-sheet .isg-cm__zone .is-ease{stroke-dasharray:8 2.5 1.5 2.5} .is-sheet .isg-cm__wave path{stroke-dasharray:.1 3.6;stroke-width:1.9;stroke-linecap:round} .is-sheet:not(.is-open) .isg-cm__zone,.is-sheet .isg-cm__wave path:not(.is-on),.is-sheet:not(.is-open) .isg-cm__pipe{display:none} .is-sheet .isg-cm__tags text{stroke:#fff;stroke-width:4px;fill:#31303f} .is-sheet .isg-cm__tags .isg-cm__w{fill:#fff;stroke:none} .is-sheet .isg-cm__tags .isg-cm__lotn{font:800 13px Manrope,Arial,sans-serif;fill:#31303f;stroke:none} .is-sheet .isg-cm__tags .isg-cm__lotn.is-live{fill:#fff;stroke:#31303f;stroke-width:6px} .is-sheet .isg-cm__tags .isg-cm__z,.is-sheet .isg-cm__tags .isg-cm__d.is-in{fill:#31303f;stroke:#fff} .is-sheet .isg-cm__tags .isg-cm__d{fill:#31303f;stroke:none} .is-sheet .isg-cm__tags .isg-cm__ht{font:400 11px Roboto,Arial,sans-serif;fill:#31303f;stroke:#fff;stroke-width:5px}.is-sheet .isg-cm__tags .isg-cm__ht.is-hundred{font-weight:700;fill:#31303f}  /* a well: a ring with a dot, only while a lot is open */ .isg-cm .is-well,.isg-cm .is-wellin,.isg-cm .is-wellhole{fill:none;stroke-linecap:round;pointer-events:none} .isg-cm path.is-well{stroke:#fff;stroke-width:13}.isg-cm path.is-wellin{stroke:#33343f;stroke-width:10}.isg-cm path.is-wellhole{stroke:#fff;stroke-width:4} .isg-cm__keys{display:flex;flex-wrap:wrap;gap:4px 22px;border-top:1.5px solid #dcdce0;padding:10px 16px;font-size:14px;line-height:20px} .isg-cm__line{display:flex;align-items:center;gap:8px;white-space:nowrap} .isg-cm__line svg{flex:none;width:30px!important;height:14px!important} .isg-cm__line path{fill:none;stroke:#111;stroke-width:1.2} .isg-cm__line .is-zone{stroke-dasharray:9 3}.isg-cm__line .is-cut{stroke-dasharray:.1 3.6;stroke-width:1.9;stroke-linecap:round}.isg-cm__line .is-ease{stroke-dasharray:8 2.5 1.5 2.5} .is-slim .isg-cm__keys{gap:4px 12px;padding:7px 12px;font-size:12px}.is-slim .isg-cm__line{gap:5px}.is-slim .isg-cm__line svg{width:20px!important} /* the two names over the map's right corner, as on the lake pages */ body .isg-sec .isg-cmtabs{position:absolute;right:0;left:auto;top:0;bottom:auto;z-index:70;display:flex;justify-content:flex-end;gap:22px;margin:0;width:auto} body .isg-sec .isg-cmtabs button,body .isg-sec .isg-cmtabs button+button{flex:0 0 auto;width:auto;height:auto;padding:0 0 5px;border:0;background:none;color:#686672;font:400 13px/1.2 Roboto,Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;box-shadow:none;cursor:pointer} body .isg-sec .isg-cmtabs button.is-on{background:none;color:#000;box-shadow:inset 0 -2px 0 #000} @media (min-width:768px){body .isg-sec-hero .isg-heromap:has(+ .isg-cmtabs){margin-top:30px!important}} .isg-cmhost.isg-cm{margin:0;padding:0;position:absolute;inset:0;z-index:20} .isg-cmin > .isg-cmhost{top:28px} body .isg-sec .isg-cmin.isg-heromap > .isg-maplist-map{top:28px!important;height:calc(100% - 28px)!important} /* the site's section spacing skips anything hidden or set absolute, so the frame needs a background picture of its own to count (white is fine); without it the next section slides up under the map */ .isg-cmin.isg-maplist-map{background:linear-gradient(#fff,#fff) 0 28px no-repeat!important;overflow:hidden} .isg-cmin.isg-maplist-map > .mapboxgl-canvas-container{position:relative!important;top:28px} .isg-cmin.isg-maplist-map > .mapboxgl-control-container{position:absolute;inset:28px 0 0 0;pointer-events:none} .isg-cmon > *:not(.isg-cmhost):not(.isg-cmtabs){opacity:0!important;visibility:hidden!important;pointer-events:none!important;transition:none!important} .isg-cmon .isg-maplist-map *{visibility:hidden!important} .isg-cmlots{padding:25px 0;color:#0C0F24;font-family:Roboto,Arial,sans-serif} .isg-cmlots h2.cb-title{margin-bottom:14px!important} @media(min-width:768px){.isg-cmfacts.is-four{grid-template-columns:repeat(4,1fr)!important} .is-four .isg-cmfact{border-top:0!important} .is-four .isg-cmfact:nth-child(4){border-left:1.5px solid #dcdce0!important;padding-left:20px!important}} .isg-cmfacts{display:grid;grid-template-columns:repeat(3,1fr);margin:0 0 28px} .isg-cmfact{padding:16px 16px 16px 20px;border-left:1.5px solid #dcdce0;border-top:1.5px solid #dcdce0} .isg-cmfact:nth-child(3n+1){border-left:0;padding-left:0} .isg-cmfact:nth-child(-n+3){border-top:0} @media (max-width:767px){ .isg-cmfacts{grid-template-columns:repeat(2,1fr);margin-bottom:20px} .isg-cmfact,.isg-cmfact:nth-child(3n+1){padding:12px 8px 12px 14px;border-left:1.5px solid #dcdce0} .isg-cmfact:nth-child(-n+3){border-top:1.5px solid #dcdce0} .isg-cmfact:nth-child(-n+2){border-top:0} .isg-cmfact:nth-child(odd){border-left:0;padding-left:0} .isg-cmfact .isg-cm__k{letter-spacing:.03em} .isg-cmfact .isg-cm__v{font-size:15px} .isg-cmfacts.is-rows{grid-template-columns:1fr} .isg-cmfacts.is-rows .isg-cmfact{display:flex;justify-content:space-between;align-items:baseline;padding:11px 0;border-left:0;border-top:1.5px solid #dcdce0} .isg-cmfacts.is-rows .isg-cmfact:first-child{border-top:0} } /* the listing maps' price bubble and hover card */ .isg-cm__pins{position:absolute;left:0;top:0;width:0;height:0;z-index:2} /* the bubble's look belongs to the shared map standard (.isg-bub): colors, corners and size are never set here */ .isg-cm__pins a.isg-cm__pin{position:absolute;transform:translate(-50%,-50%)} .isg-cm__pins a.isg-cm__pin:after{content:\"\";position:absolute;inset:-9px} .isg-cm__pop{position:absolute;left:0;top:0;transform-origin:0 0;z-index:5;visibility:hidden} .isg-cm__pop.is-on{visibility:visible} /* the site holds the street map back until it has finished; the lots do not wait for it */ .isg-heromap.isg-hmw:not(.is-thin) > .isg-cmhost{opacity:1!important} /* the lots and the area map trade places as on the lake pages: neither is cut away, and the two words above them hold still */ body .isg-sec .isg-cmtabs:after{content:\"\";position:absolute;left:0;bottom:0;width:var(--w,0);height:2px;background:#000;transform:translateX(var(--x,0));transition:transform .32s cubic-bezier(.4,0,.1,1),width .32s cubic-bezier(.4,0,.1,1)} body .isg-sec .isg-cmtabs button{transition:color .2s} body .isg-sec .isg-cmtabs button.is-on{box-shadow:none} .is-veil > .isg-cmhost{transition:opacity .34s;pointer-events:none} .is-veil.is-thin > .isg-cmhost{opacity:0!important} .isg-cmarea.is-veil > .isg-cmhost{z-index:58} .isg-cmarea > .isg-areafoot{animation:isg-areain .32s .06s both} .isg-cmarea.is-back > .isg-areafoot{animation:none;opacity:0;transition:opacity .2s} @keyframes isg-areain{from{opacity:0}} .cbl__row .isg-amap.isg-amap{box-shadow:0 0 0 7px #fff} @media (min-width:992px){.isg-heromap.is-veil,.isg-cmin.is-veil{z-index:85;pointer-events:none}.is-veil > .isg-cmtabs{pointer-events:auto}.isg-heromap.is-veil{transition:opacity .34s}.isg-heromap.is-veil.is-thin{opacity:0}.isg-cmin.is-veil.is-thin{background:linear-gradient(transparent,transparent) 0 28px no-repeat!important}} @media (prefers-reduced-motion:reduce){.isg-cmtabs:after,.isg-cmhost,.isg-heromap,.isg-areafoot{transition:none!important;animation:none!important}} /* phones: arrows, names, dots and cards, as on What's Nearby (Alex 2026-12-23: \"Perfect. Good job\") */ .isg-areafs{--list-h:54%;position:absolute;inset:0;background:var(--ground,#eee);overflow:hidden;touch-action:auto} .isg-areafs__map{position:absolute!important;left:0;right:0;top:0;bottom:var(--list-h)} .isg-areafoot{position:absolute;left:0;right:0;bottom:0;height:var(--list-h);background:#fff;display:flex;flex-direction:column;padding-bottom:env(safe-area-inset-bottom,0px)} /* the lists come in as the gray stands, the map once its places are on it */ .isg-areafoot,.isg-areafs__map{opacity:0} .isg-areafs.is-here .isg-areafoot,.isg-areafs.is-in .isg-areafs__map{opacity:1;transition:opacity .42s} .isg-areafs.is-going.is-going>*{opacity:0;transition:opacity var(--fade,160ms)} .isg-lbfs__area{position:absolute;left:0;right:0;bottom:0;z-index:80;background:#eee} /* a page whose own map has no full screen ready */ .isg-areafull{position:fixed;left:0;top:0;width:100%;height:100vh;height:100dvh;z-index:2147483000;margin:0;padding:0;display:flex;flex-direction:column;background:#fff;color:#0C0F24;overflow:hidden;overscroll-behavior:none;user-select:none;-webkit-user-select:none} .isg-areafull__map{position:relative;flex:1 1 0;min-height:0;background:#eee} .isg-areahead{flex:0 0 auto;display:flex;align-items:center;gap:10px;min-width:0;padding:10px 0 0} body .isg-sec .isg-areahead button.isg-areaarrow{position:relative;display:flex;flex:0 0 30px;width:30px;height:52px;min-height:0;margin:0;padding:0;align-items:center;justify-content:center;border:0;border-radius:0;background:#eee;color:#0C0F24;box-shadow:none;cursor:pointer} body .isg-sec .isg-areahead button.isg-areaarrow:after{content:\"\";position:absolute;inset:0 -9px} .isg-areaarrow svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.9} .isg-areabar{position:relative;flex:1 1 0;display:flex;gap:0 28px;min-width:0;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 44px,#000 calc(100% - 44px),transparent 100%);mask-image:linear-gradient(to right,transparent 0,#000 44px,#000 calc(100% - 44px),transparent 100%)} .isg-areabar:before,.isg-areabar:after{content:\"\";flex:0 0 50%} .isg-areabar::-webkit-scrollbar{display:none} body .isg-sec .isg-areabar button,body .isg-sec .isg-areabar button+button{flex:0 0 auto;width:auto;min-height:46px;margin:0;padding:0;border:0;background:none;color:#686672;font:500 15px/1.2 Roboto,Arial,sans-serif;letter-spacing:.09em;text-transform:uppercase;white-space:nowrap;box-shadow:none;cursor:pointer} body .isg-sec .isg-areabar button.is-on{color:#000} .isg-areadots{flex:0 0 auto;display:flex;align-items:center;justify-content:center;gap:8px;height:20px;margin-top:-8px;padding:0 0 10px;pointer-events:none} .isg-areadots i{width:6px;height:6px;border-radius:50%;background:#b9b9c0} .isg-areadots i.is-on{background:#0C0F24} .isg-areapages{--in:30px;--gap:10px;flex:1 1 auto;min-height:0;display:flex;gap:var(--gap);margin:0 0;color:#0C0F24;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none;font-family:Roboto,Arial,sans-serif} .isg-areapages:before,.isg-areapages:after{content:\"\";flex:0 0 calc(var(--in) - var(--gap))} .isg-areapages::-webkit-scrollbar{display:none} .isg-areapage{position:relative;flex:0 0 calc(100% - var(--in) - var(--in));box-sizing:border-box;height:100%;background:#eee;overflow-x:hidden;overflow-y:auto;scroll-snap-align:center;scroll-snap-stop:always} .isg-areapage h4.is-same{display:none} .isg-areapage h4.is-same+.isg-amap__row{margin-top:6px!important} @media (max-width:479px){.isg-areapages{--in:26px}} .isg-areapage .isg-amap__list{overflow:visible;padding:0 18px 14px} .isg-areapage .isg-amap__find{padding:16px 18px 0} /* the page's two map buttons stay above the open panel (80). The one rule for lake and subdivision pages: other blocks place these buttons with an id in the selector (isg-lake-fold), which outranked a plain class and let the panel cover them (Alex 2026-12-23) */ .isg-wtabs.is-over{z-index:90!important} .isg-amap{display:none;position:absolute;inset:0;z-index:80;background:#fff;color:#0C0F24;font-family:Roboto,Arial,sans-serif;grid-template:var(--top,56px) minmax(0,1fr)/380px minmax(0,1fr);transition:clip-path .56s cubic-bezier(.45,.05,.1,1)} .isg-amap.is-on{display:grid} .isg-amap__top{grid-column:1/3;display:flex;align-items:center;gap:22px;min-width:0} body .isg-sec .isg-amap__top button.isg-amap__x{flex:0 0 auto;width:44px;height:44px;min-height:0;margin:0 0 0 -13px;padding:0;border:0;border-radius:0;background:none;color:#0C0F24;display:flex;align-items:center;justify-content:center;box-shadow:none;cursor:pointer} .isg-amap__bar{display:flex;flex-wrap:nowrap;gap:clamp(14px,1.9vw,26px);min-width:0;overflow-x:auto;scrollbar-width:none} body .isg-sec .isg-amap__bar button{flex:0 0 auto;width:auto;height:auto;min-height:0;margin:0;padding:6px 0 7px;border:0;border-radius:0;background:none;color:#686672;font:400 14px/1.2 Roboto,Arial,sans-serif;letter-spacing:.07em;text-transform:uppercase;box-shadow:none;cursor:pointer} body .isg-sec .isg-amap__bar button:hover{color:#000;background:none} body .isg-sec .isg-amap__bar button.is-on{color:#000;background:none;box-shadow:inset 0 -2px 0 #000} .isg-amap__side{background:#eee;display:flex;flex-direction:column;min-height:0} .isg-amap__find{margin:0;padding:16px 22px 6px} body .isg-sec .isg-amap__find input{width:100%;height:44px;margin:0;padding:0 12px;box-sizing:border-box;border:0;border-radius:0;background:#fff;color:#0C0F24;font:400 16px/1.2 Roboto,Arial,sans-serif;letter-spacing:0;box-shadow:none;-webkit-appearance:none;appearance:none} body .isg-sec .isg-amap .isg-amap__find input:focus,body .isg-sec .isg-amap__find input:focus{outline:0!important;box-shadow:inset 0 -2px 0 #0C0F24} .isg-amap__list{position:relative;flex:1 1 auto;min-height:0;overflow-y:auto;padding:0 22px 14px} .isg-amap__map{position:relative;min-width:0;background:#e4e4e8} .isg-amap__map .mapboxgl-map{position:absolute;inset:0} body .isg-sec .isg-amap__list h4{margin:18px 0 2px!important;padding:0;font:800 16px/1.3 Manrope,Arial,sans-serif;letter-spacing:0;color:#0C0F24} .isg-amap__list p{margin:16px 0 6px;font:400 14px/1.45 Roboto,Arial,sans-serif;letter-spacing:0;color:#333;text-align:left} .isg-amap__list p.isg-amap__src{margin:12px 0 0;font-size:12px;color:#686672} body .isg-sec .isg-amap__list button.isg-amap__row{display:flex;width:100%;height:auto;min-height:48px;margin:0;padding:9px 0;gap:14px;align-items:center;justify-content:space-between;border:0;border-top:1.5px solid #dcdce0;border-radius:0;background:none;color:#0C0F24;text-align:left;box-shadow:none;cursor:pointer;letter-spacing:0;text-transform:none} body .isg-sec .isg-amap__list button.isg-amap__row.is-first{border-top:0} .isg-amap__row span{display:block;min-width:0} .isg-amap__row span+span{flex:0 0 auto;text-align:right} .isg-amap__row b{display:block;font:500 15px/1.3 Roboto,Arial,sans-serif} .isg-amap__row i{display:block;font:400 13px/1.35 Roboto,Arial,sans-serif;color:#444} .isg-amap__row:hover b,.isg-amap__row.is-on b{text-decoration:underline;text-underline-offset:3px} .isg-amap__row b.isg-amap__min{font-weight:700;text-decoration:none!important} /* Drive Times never scrolls: one line a row (Alex 2026-12-23) */ body .isg-sec .isg-amap__list.is-short button.isg-amap__row{min-height:44px;padding:6px 0} .is-short .isg-amap__row b{white-space:nowrap} .is-short .isg-amap__row span+span{display:flex;align-items:baseline;gap:10px} .is-short .isg-amap__row span+span i{width:62px} body .isg-sec .isg-amap :focus-visible,body .isg-sec .isg-areafoot :focus-visible{outline:2px solid #283362!important;outline-offset:-2px} /* lake pages: Lake Map / Area Map never move, so the names sit on their line in their type, and fade in once the panel is open (Alex 2026-12-23) */ .is-steady .isg-amap__top{align-items:flex-start;padding-right:var(--keep,200px)} .is-steady .isg-amap__map{background:var(--ground,#eee)} /* the panel opens in the page's own map ground, so that map never sits on it like a pasted box; the list's gray comes in with the area map */ .is-steady .isg-amap__side{background:var(--ground,#eee);transition:background-color .42s} .is-area .is-steady .isg-amap__side{background:#eee} .is-steady .isg-amap__map > div{opacity:0;transition:opacity .2s} .is-area .is-steady .isg-amap__map > div{opacity:1;transition:opacity .42s} /* map-switch.js: the page's map fades to its plain ground and back; once the panel has taken its place it is not there at all, its price links included */ .isg-mease > *{transition:opacity .36s!important} .isg-mflat{background:var(--ground,#eee)!important} .isg-mflat > *{opacity:0!important;transition:opacity .2s!important} @media (min-width:992px){.isg-heromap.is-veil{z-index:85;pointer-events:none}.is-veil.is-gone,.is-veil.is-gone *{visibility:hidden!important}} body .isg-sec .is-steady .isg-amap__top button.isg-amap__x{height:var(--top,56px);align-items:flex-start;padding-top:0} .is-steady .isg-amap__x svg{width:16px;height:16px} body .isg-sec .is-steady .isg-amap__bar button{height:var(--top,56px);padding:0;display:flex;align-items:flex-start;font-size:13px;line-height:1.2;position:relative;text-align:left;transition:color .2s} body .isg-sec .is-steady .isg-amap__bar button.is-on{box-shadow:none} .is-steady .isg-amap__bar button:after{content:\"\";position:absolute;left:0;right:0;top:19px;height:2px;background:#000;transform:scaleX(0);transition:transform .22s} .is-steady .isg-amap__bar button.is-on:after{transform:none} .is-steady .isg-amap__bar,.is-steady .isg-amap__x,.is-steady .isg-amap__side > *{opacity:0;transition:opacity .16s} .is-steady.is-open .isg-amap__bar,.is-steady.is-open .isg-amap__x,.is-steady.is-open .isg-amap__side > *{opacity:1;transition:opacity .28s .3s} /* the page's words step out before the sheet passes over them, so its edge never cuts through a line, and come back as it leaves (Alex 2026-12-25: \"crude but better\") */ @media (min-width:992px){.isg-mwords{transition:opacity .34s .54s!important}.isg-mwords.is-out{opacity:0!important;transition:opacity .2s!important}} /* on a computer the list comes in with the map, as the sheet settles */ @media (min-width:992px){.is-steady.is-open .isg-amap__bar,.is-steady.is-open .isg-amap__x,.is-steady.is-open .isg-amap__side > *{transition:opacity .42s .4s}} @media (max-width:1199px){.isg-amap{grid-template-columns:364px minmax(0,1fr)}.isg-amap__row{gap:8px}} @media (prefers-reduced-motion:reduce){.isg-amap,.is-steady *,.isg-mease > *,.isg-mwords{transition:none!important}} /* the lot map in the large frame, with the listing controls (full.js) */ .cmf.is-desk .isg-cm__osm{left:312px} /* an open lot's card takes the whole foot of a computer's map */ .cmf.is-desk .cmf__st:has(.isg-cm.is-open) > .isg-lc{visibility:hidden}",LISTCSS="/* the listing controls of every clickable map (list-controls.js): on a phone the two menus along the bottom, as on the town maps; on a computer the same two in the map's lower left corner */ .isg-lc,.isg-lc *{box-sizing:border-box} .isg-lc{position:absolute;left:0;right:0;bottom:0;z-index:70;display:flex;background:#fff;border-top:1px solid #d6d6d6;padding-bottom:env(safe-area-inset-bottom,0px);color:#0C0F24;touch-action:none;cursor:default} body .isg-sec .isg-lc button{margin:0;border:0;border-radius:0;box-shadow:none;cursor:pointer;touch-action:manipulation} body .isg-sec .isg-lc button.isg-lc__tab{flex:1 1 0;display:flex;align-items:center;justify-content:center;gap:9px;width:auto;height:54px;min-height:0;padding:0 6px;background:#fff;color:#000;font:600 13px/1 Manrope,sans-serif;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap} body .isg-sec .isg-lc button.isg-lc__tab~button.isg-lc__tab{border-left:1px solid #d6d6d6} .isg-lc__tab:after{content:\"\";flex:none;width:8px;height:8px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:translateY(2px) rotate(-135deg);transition:transform .25s ease} body .isg-sec .isg-lc button.isg-lc__tab[aria-expanded=\"true\"]{background:#283362;color:#fff} .isg-lc__tab[aria-expanded=\"true\"]:after{transform:translateY(-2px) rotate(45deg)} .isg-lc__pn{position:absolute;left:0;right:0;bottom:100%;max-height:46vh;max-height:46dvh;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;background:#fff;visibility:hidden;opacity:.999;clip-path:inset(100% 0 0 0);transition:clip-path .25s ease,visibility 0s linear .25s} .isg-lc__pn.is-on{visibility:visible;clip-path:inset(0);transition:clip-path .25s ease,visibility 0s} /* the list keeps to the lower third, so a home's card has room over it */ .isg-lc__tab:first-child+.isg-lc__pn{max-height:33vh;max-height:33dvh} body .isg-sec .isg-lc button.isg-lc__r{display:flex;width:100%;height:auto;min-height:46px;align-items:center;gap:10px;padding:8px 16px;background:#fff;color:#000;border-bottom:1px solid #eee;font:400 16px/1.3 Roboto,Arial,sans-serif;letter-spacing:0;text-align:left;text-transform:none;touch-action:pan-y} .isg-lc__r span{flex:1 1 auto;min-width:0} .isg-lc__r b{display:block;font:600 16px/1.3 Manrope,sans-serif} .isg-lc__r small{display:block;margin-top:4px;font-size:13px;line-height:1.35;color:#686672} body .isg-sec .isg-lc button.isg-lc__r.is-on{background:#0C0F24;color:#fff} .isg-lc__r.is-on small{color:#fff} .isg-lc__no{padding:16px 16px 14px;font:400 16px/1.4 Roboto,Arial,sans-serif} body .isg-sec .isg-lc button.isg-lc__go{display:block;width:calc(100% - 32px);height:46px;margin:0 16px 16px;padding:0 14px;background:#0C0F24;color:#fff;font:600 13px/1.2 Manrope,sans-serif;letter-spacing:.08em;text-align:center;text-transform:uppercase} .isg-lc__pn h5{margin:0!important;padding:14px 16px 2px;font:700 14px/1.3 Manrope,sans-serif;letter-spacing:0;color:#0C0F24;text-transform:none} body .isg-sec .isg-lc button.isg-lc__ck{display:flex;width:100%;height:40px;min-height:0;align-items:center;gap:11px;padding:0 16px;background:none;color:#0C0F24;font:400 15px/1.2 Roboto,Arial,sans-serif;letter-spacing:0;text-align:left;text-transform:none;touch-action:pan-y} .isg-lc__ck i{display:block;flex:none;width:14px;height:14px;background:#d6d6da} .isg-lc__ck i.is-dot{border-radius:50%} .isg-lc__ck span{flex:1 1 auto} .isg-lc__ck em{flex:none;font-style:normal;font-size:13px;color:#686672} .isg-lc__ck[aria-checked=\"true\"] i{background:#0C0F24 url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M3 7.2l2.8 2.8L11 4.4' fill='none' stroke='%23fff' stroke-width='2'/%3E%3C/svg%3E\") center/14px no-repeat} /* a status carries its bubble's color on the map; off, it is an empty gray square like the others */ .isg-lc__ck[aria-checked=\"true\"] i.is-dot{background-color:var(--isg-bub,#EF9F27);background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M3 7.2l2.8 2.8L11 4.4' fill='none' stroke='%230C0F24' stroke-width='2'/%3E%3C/svg%3E\")} .isg-lc__ck[aria-checked=\"true\"] i.is-dot:is(.is-held,.is-sold){background-color:var(--isg-bub-held,#283362);background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M3 7.2l2.8 2.8L11 4.4' fill='none' stroke='%23fff' stroke-width='2'/%3E%3C/svg%3E\")} .isg-lc__ck[aria-checked=\"true\"] i.is-dot.is-sold{background-color:var(--isg-bub-sold,#686672)} .isg-lc__rg{position:relative;height:34px;margin:0 26px} .isg-lc__rg:before,.isg-lc__rg span{content:\"\";position:absolute;top:16px;height:2px} .isg-lc__rg:before{left:0;right:0;background:#d0d0d0} .isg-lc__rg span{background:#0C0F24} body .isg-sec .isg-lc .isg-lc__rg input{position:absolute;left:-10px;top:0;width:calc(100% + 20px);height:34px;min-height:0;margin:0;padding:0;border:0;background:none;box-shadow:none;pointer-events:none;-webkit-appearance:none;appearance:none} .isg-lc__rg input::-webkit-slider-runnable-track{height:34px;background:none} .isg-lc__rg input::-moz-range-track{background:none} .isg-lc__rg input::-webkit-slider-thumb{-webkit-appearance:none;pointer-events:auto;width:20px;height:20px;margin-top:7px;border:0;border-radius:0;background:#0C0F24;cursor:pointer} .isg-lc__rg input::-moz-range-thumb{pointer-events:auto;width:20px;height:20px;border:0;border-radius:0;background:#0C0F24;cursor:pointer} .isg-lc__tx{display:flex;align-items:center;gap:10px;padding:0 16px 8px;font:500 14px/1 Roboto,Arial,sans-serif} body .isg-sec .isg-lc .isg-lc__tx input{flex:1 1 0;width:100%;min-width:0;height:40px;min-height:0;margin:0;padding:0 11px;border:0;border-radius:0;background:#eee;color:#0C0F24;font:400 16px/1.2 Roboto,Arial,sans-serif;letter-spacing:0;box-shadow:none;-webkit-appearance:none;appearance:none;user-select:text;-webkit-user-select:text} body .isg-sec .isg-lc :focus-visible{outline:2px solid #3d6a9e!important;outline-offset:-3px} /* a computer: the two names in the corner, the open menu over them */ .isg-lc.is-desk{right:auto;width:300px;border:0;padding:0} body .isg-sec .isg-lc.is-desk button.isg-lc__tab{height:42px;font-size:12px} .isg-lc.is-desk .isg-lc__pn.isg-lc__pn{max-height:min(480px,calc(var(--lc-room,560px) - 60px));scrollbar-width:thin;scrollbar-color:#b9b9c0 transparent} body .isg-sec .isg-lc.is-desk button:is(.isg-lc__r,.isg-lc__ck):not(.is-on):hover{background:#eee} body .isg-sec .isg-lc.is-desk button.isg-lc__ck{height:34px;font-size:14px} body .isg-sec .isg-lc.is-desk .isg-lc__tx input{height:34px;font-size:14px} @media (prefers-reduced-motion:reduce){.isg-lc *{transition:none!important}}";
/* THE LISTING CONTROLS of every clickable map: lakes, communities, and counties when they come (Alex 2026-12-25: "So lake map should have all the listing filters including
   for one like this where there are no active listings", "The rules for a community and the rules for a lake map should be basically identical when it comes to their display").
   The Area Map never has them: it shows what is around the place. Change a control here and every map gets it.
   isgHomeStore(cond)   the homes for sale and sold in one place, and the filters; the page's own two feeds, so nothing is asked for twice
     load()             reads both feeds once and gives back a promise
     all                every listing; a sold one has __sold
     pass(l)            is it on the map with the filters as they stand
     changed            called after every change
   isgListControls(parent, store, o)   the two menus along the bottom of a full screen map, or its lower left corner on a computer (o.desk)
     o.name, o.pick(l) a home was picked in the list, o.moved() a menu opened or closed
     gives back { el, close(), high() how much of the map an open menu covers, fill() } */
function isgHomeStore(cond) {
  var F = window.__afFeedCache = window.__afFeedCache || {}, me = { all: [], changed: function () {} }, job = null;
  var S = me.state = { active: true, held: true, sold: false, water: false, types: {}, price: [0, 0], beds: [0, 0], baths: [0, 0] };
  function feed(type) {
    var key = type + JSON.stringify(cond);
    if (!F[key]) F[key] = fetch('/wp-admin/admin-ajax.php?action=lofty_idx_api&path=' + encodeURIComponent('/search/realTimeListings') + '&condition=' + encodeURIComponent(JSON.stringify(cond)) +
      '&pageSize=100&page=1&currPage=1&listingSort=RELEVANCE&listingType=' + type + '&timezone=GMT-0500', { credentials: 'same-origin' }).then(function (r) { return r.json(); });
    return Promise.resolve(F[key]).then(function (j) { return j && j.data && j.data.listings || []; }).catch(function () { delete F[key]; me.short = true; return []; });
  }
  me.price = function (l) { return +(l.__sold && +l.soldPrice > 0 ? l.soldPrice : l.price) || 0; };
  me.kind = function (l) { return l.__sold ? 'sold' : /contingent|pending|contract|bump/i.test(l.listingStatus || '') ? 'held' : 'active'; };
  me.load = function () {
    if (job) return job; me.short = false;
    return job = Promise.all([feed('all-listing'), feed('sold-listing')]).then(function (q) {
      var had = {};
      me.all = q[0].filter(function (l) { return !/sold|closed/i.test(l.listingStatus || ''); })
        .concat(q[1].map(function (l) { return Object.assign({}, l, { __sold: true, listingStatus: /sold/i.test(l.listingStatus || '') ? l.listingStatus : 'Sold' }); }))
        .filter(function (l) { if (!+l.latitude || !+l.longitude || had[l.id]) return false; return had[l.id] = true; });
      kinds();
      if (me.short) job = null;   /* a feed that did not answer is asked again the next time the map opens */
      return me.all;
    });
  };
  function kinds() {
    var list = window.ISG && ISG.mapTypes ? ISG.mapTypes() : [];
    me.types = list.filter(function (t) { return t[0] !== 'waterfront' && me.all.some(t[2]); }); me.types.forEach(function (t) { if (S.types[t[0]] === undefined) S.types[t[0]] = true; });
    me.wet = list.filter(function (t) { return t[0] === 'waterfront' && me.all.some(t[2]); })[0];
  }
  /* a map that draws only some of what the search holds (a community's own lots) keeps just those */
  me.keep = function (f) { me.all = me.all.filter(f); kinds(); };
  function within(q, v, known) { return !q[0] && !q[1] || known && !(q[0] && v < q[0]) && !(q[1] && v > q[1]); }
  /* everything but the status */
  function fits(l) {
    if (me.types && me.types.length && !me.types.every(function (t) { return S.types[t[0]]; }) && !me.types.some(function (t) { return S.types[t[0]] && t[2](l); })) return false;
    if (S.water && me.wet && !me.wet[2](l)) return false;
    var p = me.price(l), b = +l.bedrooms, a = +l.bathrooms;
    return within(S.price, p, p > 0) && within(S.beds, b, b >= 0) && within(S.baths, a, a >= 0);
  }
  me.pass = function (l) { return S[me.kind(l)] && fits(l); };
  me.count = function (kind) { return me.all.filter(function (l) { return me.kind(l) === kind && fits(l); }).length; };
  /* how the map opens: homes for sale and under contract, sold ones off, nothing filtered */
  me.plain = function () { return S.active && S.held && !S.sold && !S.water && Object.keys(S.types).every(function (k) { return S.types[k]; }) && !S.price.concat(S.beds, S.baths).some(Boolean); };
  return me;
}
function isgListControls(parent, store, o) {
  var S = store.state, tabs = {}, now = '', rows = [], on = null, me = {};
  if (!document.getElementById('isg-lc-css')) { var st = document.createElement('style'); st.id = 'isg-lc-css'; st.textContent = LISTCSS; document.head.appendChild(st); }
  function el(tag, cls, p, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (p) p.appendChild(e); if (tag === 'button') e.type = 'button'; return e; }
  function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
  function brief(n) { return '$' + (n >= 1e6 ? Math.round(n / 1e5) / 10 + 'M' : Math.round(n / 1e3) + 'K'); }
  var bar = me.el = el('div', 'isg-lc' + (o.desk ? ' is-desk' : ''), parent); bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Homes on the map');
  function add(k, name) {
    var b = el('button', 'isg-lc__tab', bar, name), p = el('div', 'isg-lc__pn', bar); b.setAttribute('aria-expanded', 'false'); p.inert = true;
    b.addEventListener('click', function () { open(now === k ? '' : k); }); tabs[k] = { b: b, p: p };
  }
  add('list', 'For Sale'); add('filter', 'Filter');
  function open(k) {
    if (k === now) return; var a = document.activeElement; if (!k && a && a.tagName === 'INPUT' && bar.contains(a)) a.blur();
    now = k; Object.keys(tabs).forEach(function (q) { var t = tabs[q]; t.b.setAttribute('aria-expanded', q === k); t.p.classList.toggle('is-on', q === k); t.p.inert = q !== k; }); if (o.moved) o.moved(k);
  }
  me.close = function () { open(''); };
  me.open = function () { return now; };
  me.high = function () { return now ? tabs[now].p.offsetHeight : 0; };
  /* the first menu is named for what is on the map */
  function title() { tabs.list.b.textContent = S.sold ? S.active || S.held ? 'For Sale & Sold' : 'Sold' : 'For Sale'; bar.classList.toggle('is-set', !store.plain()); }
  function changed() { title(); fill(); marks(); store.changed(); }

  /* ---- the homes ---- */
  function fill() {
    var p = tabs.list.p, L = store.all.filter(store.pass).sort(function (a, b) { return !!a.__sold - !!b.__sold || (a.__sold ? String(b.soldDateStr || '').localeCompare(String(a.soldDateStr || '')) : store.price(b) - store.price(a)); });
    p.textContent = ''; rows = [];
    if (!L.length) {
      /* a place with nothing for sale still has its sold homes, one tap away */
      var none = !store.all.some(function (l) { return !l.__sold; }), sold = store.count('sold');
      el('div', 'isg-lc__no', p, !store.ready ? 'Loading' : none && !S.sold ? 'Nothing is for sale here right now.' : 'Nothing matches the filters.');
      if (store.ready && !S.sold && sold) { var go = el('button', 'isg-lc__go', p, 'Show sold homes (' + sold + ')'); go.addEventListener('click', function () { S.sold = true; changed(); }); }
      return;
    }
    L.forEach(function (l) {
      var b = el('button', 'isg-lc__r', p), s = el('span', '', b), fx, ac = +l.lotSize / 43560, t = String(l.listingStatus || '').trim(), day = l.__sold && /^(\d{4})-(\d\d)/.exec(l.soldDateStr || '');
      el('b', '', s, store.price(l) ? money(store.price(l)) : 'Price not listed'); fx = el('small', 'isg-facts', s);
      /* address, beds, baths and acres, each in a column of its own; every home wears its status in the map cards' own label. Both looks live in src/map-bar, shared with the town and county lists (Alex 2026-12-25) */
      [l.streetAddress || '', l.bedrooms > 0 ? l.bedrooms + ' bd' : '', l.bathrooms > 0 ? l.bathrooms + ' ba' : '', ac > 0 ? (ac >= 10 ? Math.round(ac) : Math.round(ac * 100) / 100) + ' ac' : ''].forEach(function (x) { el('span', '', fx, x); });
      if (l.__sold) el('em', 'isg-st is-sold', b, 'Sold' + (day ? ' ' + +day[2] + '/' + day[1] : '')); else if (store.kind(l) === 'held') el('em', 'isg-st is-held', b, /active/i.test(t) || !t ? 'Contingent' : t);
      else el('em', 'isg-st', b, /coming/i.test(t) ? 'Coming Soon' : 'Active');
      if (on && on === l.id) b.classList.add('is-on');
      b.addEventListener('click', function () { me.light(l); o.pick(l); }); rows.push([l, b]);
    });
  }
  /* show: the home was picked on the map, so an open list brings its row into view */
  me.light = function (l, show) {
    on = l && l.id;
    rows.forEach(function (r) {
      var b = r[1], mine = !!l && r[0].id === l.id, p = b.closest('.isg-lc__pn'); b.classList.toggle('is-on', mine);
      if (!mine || !show || !p || !p.classList.contains('is-on')) return;
      var q = b.getBoundingClientRect(), c = p.getBoundingClientRect(); if (q.top < c.top || q.bottom > c.bottom) p.scrollTop += (q.top + q.bottom - c.top - c.bottom) / 2;
    });
  };

  /* ---- the filters: the same ones, steps and words as the listings map has ---- */
  var checks = [], RANGE = { price: ['Price', [0, 25e3, 5e4, 75e3, 1e5, 15e4, 2e5, 25e4, 3e5, 4e5, 5e5, 75e4, 1e6, 15e5, 2e6, 0], brief], beds: ['Beds', [0, 1, 2, 3, 4, 5, 6, 0], String], baths: ['Baths', [0, 1, 2, 3, 4, 5, 0], String] };
  function read(k, t) {
    t = String(t || '').toLowerCase().replace(/[$, ]/g, ''); if (k !== 'price') return Math.max(0, parseInt(t, 10) || 0);
    var by = /k$/.test(t) ? 1e3 : /m$/.test(t) ? 1e6 : 1, n = parseFloat(t); return n > 0 ? Math.round(n * by) : 0;
  }
  function check(p, name, get, set, dot, kind) {
    var b = el('button', 'isg-lc__ck', p), i = el('i', dot ? 'is-dot ' + dot : '', b); b.setAttribute('role', 'checkbox'); i.setAttribute('aria-hidden', 'true'); el('span', '', b, name); var n = kind && el('em', '', b);
    b.addEventListener('click', function () { set(); changed(); }); checks.push(function () { b.setAttribute('aria-checked', !!get()); if (n) n.textContent = store.count(kind); });
  }
  function marks() { checks.forEach(function (f) { f(); }); }
  function range(p, k) {
    var R = RANGE[k], v = R[1], T = v.length - 1, low = R[0].toLowerCase(); el('h5', '', p, R[0]);
    var r = el('div', 'isg-lc__rg', p), fillIn = el('span', '', r), line = el('div', 'isg-lc__tx', p), ends = [0, 1].map(function (e) {
      var q = el('input', '', r); q.type = 'range'; q.min = 0; q.max = T; q.step = 1; q.value = e ? T : 0; q.setAttribute('aria-label', (e ? 'Maximum ' : 'Minimum ') + low); return q;
    }), text = [0, 1].map(function (e) { if (e) el('span', '', line, 'to'); var q = el('input', '', line); q.type = 'text'; if (k !== 'price') q.inputMode = 'numeric'; q.placeholder = e ? 'No max' : 'No min'; q.setAttribute('aria-label', (e ? 'Maximum ' : 'Minimum ') + low); return q; });
    function near(n, e) { if (!n) return e ? T : 0; var b = 1; for (var a = 1; a < T; a++) if (Math.abs(v[a] - n) < Math.abs(v[b] - n)) b = a; return b; }
    function show() { var a = +ends[0].value, b = +ends[1].value; fillIn.style.left = a / T * 100 + '%'; fillIn.style.width = (b - a) / T * 100 + '%'; [0, 1].forEach(function (e) { text[e].value = S[k][e] ? R[2](S[k][e]) : ''; }); }
    checks.push(function () { [0, 1].forEach(function (e) { if (ends[e] !== document.activeElement) ends[e].value = near(S[k][e], e); }); show(); });
    ends.forEach(function (q, e) {
      function slid() { if (+ends[1].value < 1) ends[1].value = 1; if (+ends[0].value > +ends[1].value) q.value = ends[1 - e].value; S[k] = [+ends[0].value ? v[+ends[0].value] : 0, +ends[1].value < T ? v[+ends[1].value] : 0]; show(); }
      q.addEventListener('input', slid); q.addEventListener('change', function () { slid(); changed(); });
    });
    text.forEach(function (q, e) {
      q.addEventListener('change', function () { S[k][e] = read(k, q.value); if (S[k][0] && S[k][1] && S[k][0] > S[k][1]) S[k].reverse(); ends[0].value = near(S[k][0], 0); ends[1].value = near(S[k][1], 1); changed(); });
      q.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); q.blur(); } });
    });
  }
  function build() {
    var p = tabs.filter.p; p.textContent = ''; checks = []; el('h5', '', p, 'Status');
    [['active', 'For sale', 'is-for'], ['held', 'Contingent or pending', 'is-held'], ['sold', 'Sold', 'is-sold']].forEach(function (q) { check(p, q[1], function () { return S[q[0]]; }, function () { S[q[0]] = !S[q[0]]; }, q[2], q[0]); });
    var types = store.types || [];
    if (types.length > 1 || store.wet) el('h5', '', p, 'Property type');
    if (types.length > 1) types.forEach(function (t) { check(p, t[1], function () { return S.types[t[0]]; }, function () { /* the last one stays on */ if (S.types[t[0]] && types.filter(function (q) { return S.types[q[0]]; }).length === 1) return; S.types[t[0]] = !S.types[t[0]]; }); });
    if (store.wet) check(p, 'Waterfront only', function () { return S.water; }, function () { S.water = !S.water; });
    ['price', 'beds', 'baths'].forEach(function (k) { range(p, k); }); marks();
  }
  me.fill = function () { title(); fill(); build(); };
  bar.addEventListener('keydown', function (e) { if (e.key === 'Escape' && now) { e.stopPropagation(); var b = tabs[now].b; open(''); b.focus(); } });
  /* a slide in a menu is the menu's own; the map under it never hears of it */
  ['pointerdown', 'wheel', 'touchstart', 'click', 'dblclick'].forEach(function (n) { bar.addEventListener(n, function (e) { e.stopPropagation(); }, { passive: true }); });
  me.fill(); store.load().then(function () { store.ready = true; me.fill(); });
  return me;
}
/* The community map: a subdivision's own lots, drawn from its recorded surveys and the county's parcels.
   isgCommunityMap(host, data, feed) draws it into host and keeps it fitted to host's size.
   data is community/{slug}.json (metres from data.at, y down). feed is a promise of the page's listings.
   Overview: every lot with its number, its building area and where no building may go; a lot for sale is filled navy with its price.
   A tap on a lot closes in on it: side lengths, each zone named, and a card with its facts, its listing and every past sale.
   A community drafted from its surveys (data.hatch) looks like the clickable map on a lake page, its lots light, height lines
   over all of it and navy kept for water (Alex 2026-12-23): it opens as nothing but its lots, their names and what is for sale; acres, no-build zones, no-cutting lines, wells and
   the key to them come with the tap. Never a satellite picture, a third dimension, a shade or a gradient.
   Zones differ by pattern and label, never by color alone. Names keep their size at every zoom. */
function isgCommunityMap(host, data, feed, state_sales) {
  var NS = 'http://www.w3.org/2000/svg', FT = 0.3048, uid = 'cm' + Math.random().toString(36).slice(2, 7);
  var W = 0, H = 0, view = null, full = null, open = null, lots = data.lots.map(function (l) { return { l: l, live: null, now: null, sold: [], all: [], then: [] }; });
  var css = getComputedStyle(document.documentElement), meas = document.createElement('canvas').getContext('2d');
  function el(tag, at, parent) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (parent) parent.appendChild(e); return e; }
  function div(cls, parent, text) { var e = document.createElement('div'); e.className = cls; if (text) e.textContent = text; if (parent) parent.appendChild(e); return e; }
  function pts(a) { for (var o = [], i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; }
  /* a height line bends through the middle of each of its steps, never in corners */
  function curve(a) {
    var p = pts(a), n = p.length, f = function (q, r) { return ((q[0] + r[0]) / 2).toFixed(1) + ' ' + ((q[1] + r[1]) / 2).toFixed(1); };
    if (Math.hypot(p[0][0] - p[n - 1][0], p[0][1] - p[n - 1][1]) < 15) {
      p.pop(); n--; var o = 'M' + f(p[n - 1], p[0]); p.forEach(function (q, i) { o += 'Q' + q.join(' ') + ' ' + f(q, p[(i + 1) % n]); }); return o + 'z';
    }
    var d = 'M' + p[0].join(' '); for (var i = 1; i < n - 1; i++) d += 'Q' + p[i].join(' ') + ' ' + (i === n - 2 ? p[n - 1].join(' ') : f(p[i], p[i + 1])); return d;
  }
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

  /* a condominium building is one shape; u holds its homes, tax ID to unit number. part: its tax bills are shares of a unit, so no count is given */
  function units(l) { return l.u ? Object.keys(l.u) : l.pid ? [l.pid] : []; }
  /* the state's sales of a lot, or of each home in a building: [date, price, parcels on the deed, unit] */
  function deeds(state, l) {
    var had = {}, o = [];
    units(l).forEach(function (id) {
      ((state || {})[id] || []).forEach(function (q) {
        /* two units on one deed are one sale */
        if (l.u && q[2] > 1 && had[q[0] + q[1]]) return;
        had[q[0] + q[1]] = 1; o.push([q[0], q[1], q[2], l.u && l.u[id]]);
      });
    });
    return o;
  }
  function unit_of(x) { var m = String(x.streetAddress || '').match(/(?:unit|apt|#)[ #]*([0-9]*[a-z]?[0-9]*)[ ]*$/i); return m ? m[1].toUpperCase() : ''; }
  function much(l) { return l.part ? 'Condominiums' : l.u ? units(l).length + (units(l).length === 1 ? ' unit' : ' units') : acres(l.ac); }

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
  function state_of(x) { var s = String(x.listingStatus || ''); return /pending/i.test(s) ? 'Pending' : /contract|contingen/i.test(s) ? 'Contingent' : /coming/i.test(s) ? 'Coming soon' : 'For sale'; }

  host.classList.add('isg-cm');
  host.innerHTML = '';
  /* slick-slide: the site's section spacing measures every shape on the page, off the edge of the frame too, and skips these */
  var svg = el('svg', { 'class': 'isg-cm__svg slick-slide', role: 'group', 'aria-label': 'Map of the lots at ' + data.name }, host), defs = el('defs', {}, svg);
  if (matchMedia('(pointer: coarse)').matches) svg.style.touchAction = 'pan-x pan-y';
  var note = div('isg-cm__osm', host); note.textContent = 'Not a survey. Lot lines are approximate.';
  var geo = el('g', {}, svg);
  function layer(cls) { return el('g', { 'class': cls }, geo); }
  var draft = true, gCon = layer('isg-cm__con'), gHigh = layer('isg-cm__high'), gLot = layer(''), gSale = layer(''), gGolf = layer('isg-cm__golf'), gZone = layer('isg-cm__zone'), gWave = layer('isg-cm__wave'), gRoad = layer('isg-cm__road'), gNear = layer('isg-cm__near'), gLine = layer(''), gOut = layer(''), gPipe = layer('isg-cm__pipe'), gBld = layer('isg-cm__bld'), gHit = layer(''), tags = el('g', { 'class': 'isg-cm__tags' }, svg);
  (data.water || []).forEach(function (w) { el('path', { d: path(w, 1), 'class': 'isg-cm__water' }, gCon); });
  /* a public beach is dots, never a color alone; a recorded walking path is a dotted line */
  if (data.beach) {
    var sand = el('pattern', { id: uid + 's', width: 7, height: 7, patternUnits: 'userSpaceOnUse' }, defs); [[1.5, 1.5], [5, 5]].forEach(function (q) { el('circle', { cx: q[0], cy: q[1], r: .9, fill: '#686672' }, sand); });
    data.beach[1].forEach(function (r) { el('path', { d: path(r, 1), 'class': 'isg-cm__sand', style: 'fill:url(#' + uid + 's)' }, gCon); }); gCon.insertBefore(gCon.lastChild, gCon.firstChild);
    (data.water || []).forEach(function (w) { el('path', { d: path(w, 1), 'class': 'isg-cm__water' }, gCon); });
  }
  if (data.paths) { var gWalk = el('g', { 'class': 'isg-cm__walk' }); geo.insertBefore(gWalk, gHit); data.paths.forEach(function (r) { el('path', { d: path(r[1]) }, gWalk); }); }
  var homes = (data.bld || []).map(function (b) { return heart(pts(b)); });
  (data.roads || []).forEach(function (r) { el('path', { d: draft && r[2].length > 4 ? curve(r[2]) : path(r[2]), 'class': /highway|hwy/i.test(r[0]) ? 'is-hwy' : '' }, gRoad); });
  (data.near || []).forEach(function (r) { el('path', { d: path(r) }, gNear); });
  lots.forEach(function (o) {
    o.g = el('g', { 'class': 'isg-cm__lot' }, gLot); o.lines = el('g', { 'class': 'isg-cm__lines' }, gLine);
    el('path', { d: path(o.l.f || o.l.r, 1), 'class': 'isg-cm__face' }, o.g);
    el('path', { d: path(o.l.f || o.l.r, 1), 'class': 'isg-cm__edge' }, o.lines);
    (o.l.z || []).forEach(function (z) { if (z[0] === 'B') el('path', { d: path(z[1], 1), 'class': 'isg-cm__build' }, o.lines); });
    (o.l.q || []).forEach(function (z) { el('path', { d: path(z[1], 1), 'class': z[0] === 'E' ? 'isg-cm__ease' : 'isg-cm__keep' }, o.lines); });
  });
  /* what the recorded surveys show on a lot, clipped to the open one */
  if (draft) {
    (data.con || []).forEach(function (c) { if (c[1].length > 8) el('path', { d: curve(c[1]), 'class': c[0] % 100 ? '' : 'is-hundred' }, gHigh); });
    host.classList.add('is-sheet'); var shape = el('path', {}, el('clipPath', { id: uid }, defs)); [gZone, gWave].forEach(function (g) { g.setAttribute('clip-path', 'url(#' + uid + ')'); });
    el('path', { d: (data.zone || []).map(function (q) { return path(q, 1); }).join(''), 'class': 'is-rim' }, gZone);
    el('path', { d: (data.ease || []).map(function (q) { return path(q); }).join(''), 'class': 'is-ease' }, gZone);
    lots.forEach(function (o) { o.wave = el('path', { d: (o.l.w || []).map(function (q) { return path(q); }).join('') }, gWave); });
    ['is-well', 'is-wellin', 'is-wellhole'].forEach(function (c) { lots.forEach(function (o) { if (o.l.wp) (o.pipe = o.pipe || []).push(el('path', { d: 'M' + o.l.wp[0] + ' ' + o.l.wp[1] + 'h0', 'class': c }, gPipe)); }); });
  }
  if (data.out && data.out.length > 6) gOut.classList.add('is-many');
  (data.out || []).forEach(function (p) { el('path', { d: p.map(function (q) { return path(q, 1); }).join(''), 'class': 'isg-cm__out' }, gOut); });
  (data.keep || []).forEach(function (r) { el('path', { d: path(r, 1), 'class': 'isg-cm__keep is-all' }, gLine); });
  /* the gaps are drawn half on each side of a true lot line; the open lot fills to its own lines, and its neighbors give up the gap */
  var full = el('path', { 'class': 'isg-cm__full' }, gLine), pickd = el('path', { 'class': 'isg-cm__out is-pick' }, gOut);
  if (draft) geo.insertBefore(gLine, gZone);
  /* every building the county maps, as two paths: near the lots, and the rest of the frame (Alex 2026-12-23: "more building footprints") */
  [data.bld, data.bld2].forEach(function (a) { if (a && a.length) el('path', { d: a.map(function (b) { return path(b, 1); }).join('') }, gBld); });
  /* the golf course beside the lots, hole by hole: mown stripes on the fairways, a flag on each green (Alex 2026-12-23: "holes of the golf course too") */
  var golf = data.golf || null, greens = golf ? golf.g.map(function (g) { return heart(pts(g)); }) : [];
  if (golf) {
    var mow = el('pattern', { id: uid + 'm', width: 14, height: 14, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(35)' }, defs); el('rect', { width: 14, height: 14, 'class': 'is-mow' }, mow); el('rect', { width: 7, height: 14, 'class': 'is-mown' }, mow);
    ['f', 'g', 'b', 'w'].forEach(function (k) { var e = el('path', { d: (golf[k] || []).map(function (q) { return path(q, 1); }).join(''), 'class': 'is-' + k }, gGolf); if (k === 'f') e.style.fill = 'url(#' + uid + 'm)'; });
    /* the course runs over the lots themselves: under their lines on the whole map, and again on the open lot, which is painted white */
    gGolf.id = uid + 'g'; var again = el('g', { 'clip-path': 'url(#' + uid + ')', 'class': 'isg-cm__golf is-again' }); geo.insertBefore(again, gZone); el('use', { href: '#' + uid + 'g' }, again);
    note.innerHTML += '<br>Golf course <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>';
  }
  lots.forEach(function (o) {
    o.hit = el('path', { d: path(o.l.r, 1), 'class': 'isg-cm__hit', tabindex: 0, role: 'button', 'aria-label': o.name + ', ' + much(o.l) }, gHit);
    o.hit.addEventListener('click', function (e) { if (moved) return; e.stopPropagation(); if (held && !mouse) return peek(null); pick(open === o ? null : o); });
    o.hit.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(open === o ? null : o); } if (e.key === 'Escape') pick(null); });
    if (matchMedia('(hover: hover)').matches) {
      o.hit.addEventListener('mouseenter', function () { flag(o); });
      o.hit.addEventListener('mouseleave', function () { flag(null); });
    }
  });
  svg.addEventListener('click', function () { if (held) peek(null); if (!moved && open) pick(null); });
  var tip = div('isg-cm__flag', host), card = div('isg-cm__card', host), moved = false, pins = div('isg-cm__pins', host), pop = div('isg-cm__pop', host);

  /* the county maps' layer buttons; each carries a sample of its own line, so the map needs no legend */
  var sw = div('isg-cm__sw', host);
  function button(name, cls, on, line) {
    var b = document.createElement('button'); b.type = 'button'; b.innerHTML = line ? '<svg viewBox="0 0 24 4" width="24" height="4"><path d="M0 2H24" class="' + line + '"/></svg>' : '<i></i>'; b.appendChild(document.createTextNode(name));
    function set() { b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); host.classList.toggle(cls, on); draw(); }
    b.addEventListener('click', function (e) { e.stopPropagation(); on = !on; set(); }); sw.appendChild(b); set();
  }
  if (!draft && lots.some(function (o) { return o.l.ba; })) button('Building Areas', 'has-build', host.clientWidth >= 560, 'isg-cm__build');
  if (data.keep && !draft) button('No-Build Zones', 'has-keep', false, 'isg-cm__keep');
  if (!draft && sw.children.length) button('Lot Sizes', 'has-size', true); else sw.remove(), sw = null;

  function status(o) {
    var a = o.live; if (a) return o.all.length > 1 ? o.all.length + ' for sale' : state_of(a) + ' $' + comma(a.price);
    var s = o.sold[0]; return s ? 'Sold ' + day(s.on) + ', $' + comma(s.price) : '';
  }
  function flag(o) {
    if (open) o = null;   // the map moves under a still mouse once a lot is open, and a neighbor's name would stand on it
    lots.forEach(function (q) { q.g.classList.toggle('is-over', q === o); q.lines.classList.toggle('is-over', q === o); if (q.tag) q.tag.classList.toggle('is-over', q === o); });
    tip.classList.toggle('is-on', !!o && open !== o);
    if (!o || open === o) return;
    tip.innerHTML = ''; var b = document.createElement('b'); b.textContent = o.name; tip.appendChild(b);
    var t = document.createElement('span'); t.textContent = [much(o.l), status(o)].filter(Boolean).join(' \u00b7 '); tip.appendChild(t);
    var p = at([(o.box[0] + o.box[2]) / 2, o.box[1]]), w = tip.offsetWidth, h = tip.offsetHeight, q = at([0, o.box[3]]);
    var y = p[1] - h - 8; if (y < 6) y = Math.min(H - h - 6, q[1] + 8);
    tip.style.transform = 'translate(' + Math.round(Math.max(6, Math.min(W - w - 6, p[0] - w / 2))) + 'px,' + Math.round(y) + 'px)';
  }
  /* a listing on the map is the site's own price bubble and hover card (ISG.popCard), as on every listing map. A mouse sees the card on
     hover and a click opens the listing; a finger's first tap shows the card, a tap on the card opens it. The lot itself opens the lot view */
  var held = null, bye = 0, mouse = matchMedia('(hover: hover)').matches;
  function peek(b, room, mid) {
    clearTimeout(bye); if (b === held) return; held = b; pop.classList.toggle('is-on', !!b); if (!b) return;
    flag(null); pop.innerHTML = window.ISG && ISG.popCard ? ISG.popCard(b.all.length > 1 ? b.all : b.x) : ''; if (!pop.firstChild) { held = null; return pop.classList.remove('is-on'); } if (room) trim(room);
    /* a map shorter than the card (small phones) shows the whole card a little smaller, never cut off */
    var low = large && large.floor ? large.floor() : H, k = Math.min(1, (low - 8) / pop.offsetHeight), edge = k < 1 ? 4 : 8;
    var w = pop.offsetWidth * k, h = pop.offsetHeight * k, up = b.at[1] - 21 - h, down = b.at[1] + 21, y = up >= 8 ? up : down + h <= low - 8 ? down : null, x = (mid === undefined ? b.at[0] : mid) - w / 2;
    if (y === null) { y = Math.max(edge, Math.min(low - h - edge, b.at[1] - h / 2)); x = b.at[0] + (b.at[0] < W / 2 ? 38 : -38 - w); }
    pop.style.transform = 'translate(' + Math.round(Math.max(8, Math.min(W - w - 8, x))) + 'px,' + Math.round(y) + 'px)' + (k < 1 ? ' scale(' + k.toFixed(3) + ')' : '');
  }
  /* the card has its own View Listing button, so the pointer gets time to cross to it and the card stays while the pointer is on it */
  function leave() { clearTimeout(bye); bye = setTimeout(function () { peek(null); }, 300); }
  if (mouse) { pop.addEventListener('mouseenter', function () { clearTimeout(bye); }); pop.addEventListener('mouseleave', leave); }
  pop.addEventListener('focusout', function (v) { if (mouse && !pop.contains(v.relatedTarget)) leave(); });
  /* what a lot shows: small, the home for sale on it; large, what the listing controls let through (src/list-controls), its sold ones included */
  var large = null, seen = [];
  function sift() {
    lots.forEach(function (o) {
      var L = large ? o.all.filter(large.pass) : []; o.now = large ? L.filter(function (x) { return state_of(x) === 'For sale'; }).pop() || L[0] || null : o.live;
      o.then = large && !o.now ? o.sold.filter(function (s) { return s.x && large.pass(s.x); }).map(function (s) { return s.x; }) : [];
    });
  }
  function bubbles() {
    var by = [], stand = []; seen = []; peek(null); pins.innerHTML = ''; if (open) return;
    lots.forEach(function (o) { var x = o.now || o.then[0]; if (!x) return; var b = by.filter(function (q) { return q.x === x; })[0]; if (b) b.lots.push(o); else by.push({ x: x, sold: !o.now, all: o.now ? [x] : o.then, lots: [o] }); });
    by.sort(function (a, b) { return a.sold - b.sold || (a.sold ? String(b.x.soldDateStr || '').localeCompare(String(a.x.soldDateStr || '')) : 0); });
    by.forEach(function (b) {
      var c = b.lots.map(function (o) { return at(heart(o.ring)); }), n = c.length, e = document.createElement('a');
      b.at = [c.reduce(function (t, q) { return t + q[0]; }, 0) / n, c.reduce(function (t, q) { return t + q[1]; }, 0) / n];
      if (b.at[0] < 20 || b.at[1] < 10 || b.at[0] > W - 20 || b.at[1] > H - 10) return;
      var cost = b.sold && +b.x.soldPrice > 0 ? +b.x.soldPrice : +b.x.price, say = (b.sold ? 'Sold ' : '') + short(cost), half = wide(say, '700 13px Roboto') / 2 + 9;
      /* a sold price with no room is a dot until the map is closer; it opens the same card */
      var full = b.sold && stand.some(function (q) { return Math.abs(q[0] - b.at[0]) < q[2] + half + 2 && Math.abs(q[1] - b.at[1]) < 24; }); stand.push([b.at[0], b.at[1], full ? 6 : half]); seen.push(b);
      e.className = 'isg-cm__pin isg-bub' + (/Pending|Contingent/.test(state_of(b.x)) ? ' is-held' : '') + (b.sold ? ' is-sold' : '') + (full ? ' is-dot' : ''); e.href = b.x.detailUrl || '/listing-detail/' + b.x.id + '/'; e.textContent = full ? '' : say;
      e.setAttribute('aria-label', (b.sold ? 'Sold' : state_of(b.x)) + ', $' + comma(cost) + ', ' + b.lots.map(function (o) { return o.name; }).join(' and ')); e.style.left = b.at[0].toFixed(1) + 'px'; e.style.top = b.at[1].toFixed(1) + 'px';
      if (mouse) { e.addEventListener('mouseenter', function () { peek(b); }); e.addEventListener('mouseleave', leave); }
      e.addEventListener('focus', function () { if (mouse) peek(b); }); e.addEventListener('blur', function (v) { if (mouse && !pop.contains(v.relatedTarget)) peek(null); });
      e.addEventListener('click', function (v) { v.stopPropagation(); if (!mouse) { v.preventDefault(); if (held !== b && large && large.floor) { if (large.light) large.light(b.x); find(b.x, true); } else peek(held === b ? null : b); } });
      pins.appendChild(e);
    });
  }
  /* the usual lot, across: a plat of small lots gets narrower gaps and roads, so the lots stay the shapes one sees */
  var usual = lots.map(function (o) { return Math.min(o.box[2] - o.box[0], o.box[3] - o.box[1]); }).sort(function (a, b) { return a - b; })[lots.length >> 1];
  function gap(k) { return open ? 6 : Math.max(1.5, Math.min(5, usual * k * .13)); }
  function roadw(k) { if (draft) return open ? Math.min(7, 6 * k) : Math.max(1.75, Math.min(3, usual * k * .1)); return Math.max(3, Math.min(open ? 12 : 6, 9 * k)); }
  function at(p) { return [(p[0] - view.x) * view.s + W / 2, (p[1] - view.y) * view.s + H / 2]; }

  function fit(b, l, t, r, m) { var s = Math.min((W - l - r) / (b[2] - b[0]), (H - t - m) / (b[3] - b[1])); return { s: s, x: (b[0] + b[2]) / 2 - (l - r) / 2 / s, y: (b[1] + b[3]) / 2 - (t - m) / 2 / s }; }
  function home() {
    var p = Math.max(12, Math.min(W, H) * .035); var r = p + (draft ? 40 : 0), v = fit(data.show || data.box, p, p, r, p + (sw && W < 560 ? 38 : 0));
    /* a place whose way in matters more than the land behind it: spare width goes to the west, as far as the drawing reaches */
    if (data.show) v.x = Math.min(v.x, Math.max(data.west + W / 2 / v.s, data.show[2] + r / v.s - W / 2 / v.s));
    return v; }
  /* the view glides: one zoom about a fixed point, the names wait until it lands */
  var still = true, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function place(v) {
    geo.setAttribute('transform', 'translate(' + (W / 2 - v.x * v.s) + ' ' + (H / 2 - v.y * v.s) + ') scale(' + v.s + ')');
  }
  function pose(from, to, t) {
    var e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, s = from.s * Math.pow(to.s / from.s, e), u = Math.abs(from.s / to.s - 1) < .02 ? e : (1 / from.s - 1 / s) / (1 / from.s - 1 / to.s);
    return { s: s, x: from.x + (to.x - from.x) * u, y: from.y + (to.y - from.y) * u };
  }
  /* one drawing, moved every frame: a real zoom in or out, and a straight pan between lots. Two pictures fading into each other
     looked bad (Alex 2026-12-23); the drawing is light enough now to redraw each frame */
  var trip = null;
  function where() { return pose(trip.from, trip.to, Math.min(1, (performance.now() - trip.on) / trip.ms)); }
  function halt() { if (!trip) return; view = where(); cancelAnimationFrame(trip.id); trip = null; host.classList.remove('is-fly'); }
  function glide(to) {
    halt(); var from = view, wide0 = parseFloat(svg.style.getPropertyValue('--road')) || roadw(to.s), wide1 = roadw(to.s);
    function land_at() { trip = null; view = to; draw(); host.classList.remove('is-fly'); }
    if (still || calm || !from || (Math.abs(from.s / to.s - 1) < .001 && Math.hypot(from.x - to.x, from.y - to.y) * to.s < 1)) return land_at();
    var pan = Math.abs(from.s / to.s - 1) < .02, far = Math.hypot(from.x - to.x, from.y - to.y) * to.s;
    trip = { from: from, to: to, on: performance.now(), ms: pan ? Math.max(380, Math.min(800, 300 + far * .7)) : 850 }; host.classList.add('is-fly');
    (function step() {
      var t = (performance.now() - trip.on) / trip.ms; if (t >= 1) return land_at();
      place(where()); svg.style.setProperty('--road', (wide0 + (wide1 - wide0) * Math.max(0, t)).toFixed(2) + 'px'); trip.id = requestAnimationFrame(step);
    })();
  }
  function pick(o) {
    var near = open && o && !still && view; open = o; [pickd, full].forEach(function (e) { e.setAttribute('d', o ? path(o.l.f || o.l.r, 1) : ''); }); if (draft && o) shape.setAttribute('d', path(o.l.f || o.l.r, 1)); tip.classList.remove('is-on');
    host.classList.toggle('is-open', !!o);
    lots.forEach(function (q) { q.g.classList.toggle('is-on', q === o); q.lines.classList.toggle('is-on', q === o); if (q.wave) q.wave.classList.toggle('is-on', q === o); (q.pipe || []).forEach(function (e) { e.style.display = q === o ? '' : 'none'; }); q.hit.setAttribute('aria-pressed', q === o); });
    fill(o); if (o && large && large.opened) large.opened();
    if (!o) return glide(home());
    var c = card.offsetHeight, m = Math.min(W, H) < 460 ? 26 : 44;
    var to = fit(o.box, m, m, m, c + m);
    /* from one lot to the next the zoom stays put, unless the new lot would not fit or would stand tiny */
    if (near) { var s0 = trip ? trip.to.s : view.s, s1 = Math.max(to.s / 1.6, Math.min(to.s, s0)); to = { s: s1, x: (o.box[0] + o.box[2]) / 2, y: (o.box[1] + o.box[3]) / 2 + c / 2 / s1 }; }
    glide(to);
  }

  /* the card: the lot's facts in the site's grid, then its listing or its last sales */
  function fill(o) {
    card.innerHTML = ''; card.classList.toggle('is-on', !!o); if (!o) return;
    var l = o.l, slim = l.ba && W < 560, top = div('isg-cm__top', card), name = div('isg-cm__name', top, o.name);
    var sub = [l.n ? l.addr : '', /^[0-9]+$/.test(l.s || '') ? (l.addr ? '' : 'Survey map ' + l.s) : l.s || l.where, slim && l.pid ? 'Tax ID ' + l.pid : ''].filter(Boolean).join(', '); if (sub) div('isg-cm__addr', top, sub);
    var x = document.createElement('button'); x.type = 'button'; x.className = 'isg-cm__x'; x.setAttribute('aria-label', 'Show every lot'); x.innerHTML = '<svg viewBox="0 0 14 14" width="14" height="14"><path d="M1 1L13 13M13 1L1 13" stroke="currentColor" stroke-width="1.6"/></svg>';
    x.addEventListener('click', function (e) { e.stopPropagation(); pick(null); }); top.appendChild(x);
    var g = div('isg-cm__grid', card);
    [l.part ? null : l.u ? ['In this building', much(l)] : ['Lot size', acres(l.ac)], l.ba ? ['Building area', comma(l.ba) + ' sq ft'] : null, l.up ? [W < (l.ba ? 900 : 440) ? 'Above lake' : 'Above ' + (data.waterName || 'Lake Superior'), comma(l.up) + ' ft'] : null, l.pid && !slim ? ['Tax ID', String(l.pid)] : null].filter(Boolean).forEach(function (f) {
      var c = div('isg-cm__cell', g); div('isg-cm__k', c, f[0]); div('isg-cm__v', c, f[1]);
    });
    if (draft) {
      var has = function (t) { return (l.z || []).some(function (z) { return t.indexOf(z[0]) >= 0; }); }, keys = div('isg-cm__keys', card);
      if (has('VN')) keyed(keys, W < 560 ? 'No-build' : 'No-build zone', '<path class="is-zone" d="M0 7H30"/>');
      if ((l.w || []).length) keyed(keys, 'No cutting, 25 ft', '<path class="is-cut" d="M0 7H30"/>');
      if (has('E')) keyed(keys, W < 560 ? 'Easement' : 'Landscape easement', '<path class="is-ease" d="M0 7H30"/>');
      if (l.wl) keyed(keys, W < 560 ? l.wl : l.wl + ', approximate spot', '<path class="is-well" d="M15 7h0"/><path class="is-wellin" d="M15 7h0"/><path class="is-wellhole" d="M15 7h0"/>');
      if (!keys.firstChild) keys.remove();
    }
    if (data.pages && data.pages[l.s]) { var kin = div('isg-cm__row', card), go = document.createElement('a'); div('isg-cm__say', kin, l.s); go.className = 'isg-cm__go'; go.href = data.pages[l.s]; go.textContent = 'View Condo Page'; kin.appendChild(go); }
    var a = o.live, s = o.sold;
    (l.u ? o.all : a ? [a] : []).forEach(function (x) { var row = div('isg-cm__row is-live', card); div('isg-cm__say', row, (l.u && unit_of(x) ? 'Unit ' + unit_of(x) + ', ' : '') + state_of(x) + ', $' + comma(x.price)); link(row, x, 'View Listing'); });
    if (s.length) past(s);
    div('isg-cm__svy', card, 'Not a survey. Lot lines are approximate.');
  }
  function past(s) { var list = div('isg-cm__past', card); list.style.maxHeight = (H < 420 ? 86 : 144) + 'px';
    s.forEach(function (q) { var row = div('isg-cm__row', list); div('isg-cm__say', row, (q.unit ? 'Unit ' + q.unit + ' sold ' : 'Sold ') + day(q.on) + ' for $' + comma(q.price) + (q.lots > 1 ? ', with ' + (q.lots - 1) + ' other ' + (q.deed ? 'parcel' : 'lot') + (q.lots > 2 ? 's' : '') : '')); if (q.x) link(row, q.x, 'View Sale'); });
  }
  /* what each line on the open lot means, drawn as it is on the lot */
  function keyed(p, name, art) { var k = div('isg-cm__line', p); k.innerHTML = '<svg viewBox="0 0 30 14" width="30" height="14">' + art + '</svg>'; k.appendChild(document.createTextNode(name)); }
  function link(p, x, t) { var a = document.createElement('a'); a.className = 'isg-cm__go'; a.href = x.detailUrl; a.textContent = t; p.appendChild(a); }

  /* names: whole straight lines, never bent, never over one another */
  function draw() {
    if (!view) return;
    var k = view.s; place(view);
    svg.style.setProperty('--road', roadw(k) + 'px'); svg.style.setProperty('--gap', gap(k) + 'px'); host.classList.toggle('is-far', k < .65);
    var roadside = draft ? (data.roads || []).map(function (r) { return pts(r[2]).map(at); }) : [];
    if (draft) lots.forEach(function (o) { o.face = pts(o.l.f || o.l.r).map(at); });
    tags.innerHTML = ''; lots.forEach(function (o) { o.tag = null; }); var used = (sw && !open ? [[W - sw.offsetWidth - 8, H - sw.offsetHeight - 8, W, H]] : large && large.corner ? [[0, H - large.corner[1], large.corner[0], H]] : []).concat(!open && note.offsetWidth ? [[0, H - note.offsetHeight - 2 - (data.paths ? Math.max(0, H - note.offsetTop - note.offsetHeight) : 0), note.offsetWidth + 3 + (data.paths ? note.offsetLeft : 0), H]] : []), built = host.classList.contains('has-build'), rims = (data.out || []).map(function (q) { return pts(q[0]).map(at); });
    function hits(b) { return used.some(function (u) { return b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1]; }); }
    function text(p, t, cls, turn) { var e = el('text', { x: p[0].toFixed(1), y: p[1].toFixed(1), 'class': cls, 'text-anchor': 'middle', dy: '.35em' }, tags); if (turn) e.setAttribute('transform', 'rotate(' + turn.toFixed(1) + ' ' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')'); e.textContent = t; return e; }
    function spans(p, w, h, turn) { var a = turn * Math.PI / 180, n = Math.max(1, Math.round(w / h)), o = []; for (var i = 0; i < n; i++) { var f = (i + .5) / n * w - w / 2, x = p[0] + f * Math.cos(a), y = p[1] + f * Math.sin(a); o.push([x - h / 2, y - h / 2, x + h / 2, y + h / 2]); } return o; }

    /* where most lots are too small for a number, none shows one and each part of the plat carries its name instead */
    var tight = !open && lots.filter(function (o) { return o.l.n; }).length && lots.filter(function (o) { return o.l.n && Math.min(o.box[2] - o.box[0], o.box[3] - o.box[1]) * k >= 19; }).length < lots.length * .6;
    var tags2 = []; if (draft) { bubbles(); [].forEach.call(pins.children, function (e) { var x = parseFloat(e.style.left), y = parseFloat(e.style.top), w = wide(e.textContent, '700 13px Roboto') / 2 + 9; used.push([x - w, y - 13, x + w, y + 13]); }); } // names keep clear of the bubbles
    if (golf) flags(); var shorts = [];
    /* each hole flies its number on its green, the clubhouse is the one dark building beside its name (Alex 2026-12-23: "Can you number the golf holes?", "Mark the clubhouse"); a course with no numbered source flies plain flags */
    function flags() {
      (golf.n || greens.map(function (g) { return ['', g[0], g[1]]; })).forEach(function (h) {
        var p = at([h[1], h[2]]), t = String(h[0]), w = t ? (t.length > 1 ? 18 : 14) : 8; if (p[0] < 20 || p[1] < 28 || p[0] > W - 20 || p[1] > H - 4) return;
        var way = [1, -1].filter(function (d) { var x = p[0] + (d < 0 ? -w : 0); return !hits([x - 1, p[1] - 23, x + w + 1, p[1]]); })[0]; if (!way) { if (open || !t) return; way = 1; }
        var x = p[0] + (way < 0 ? -w : 0), y = p[1] - 22; el('path', { d: 'M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'V' + y.toFixed(1), 'class': 'isg-cm__pole' }, tags);
        el('rect', { x: x.toFixed(1), y: y.toFixed(1), width: w, height: t ? 13 : 7, 'class': 'isg-cm__hole-no' }, tags); if (t) text([x + w / 2, y + 6.5], t, 'isg-cm__hole');
        used.push([x - 2, y - 2, x + w + 2, p[1] + 2]);
      });
      if (!golf.c) return; var r = pts(golf.c).map(at), c = heart(r), lo = Math.max.apply(0, r.map(function (q) { return q[1]; })), hi = Math.min.apply(0, r.map(function (q) { return q[1]; })), le = Math.min.apply(0, r.map(function (q) { return q[0]; })), ri = Math.max.apply(0, r.map(function (q) { return q[0]; })), w = wide('Clubhouse', '700 12px Roboto') + 8;
      el('path', { d: 'M' + r.map(function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('L') + 'Z', 'class': 'isg-cm__club' }, tags); used.push([le, hi, ri, lo]);
      var q = [[c[0], hi - 9], [le - w / 2 - 2, c[1]], [ri + w / 2 + 2, c[1]], [c[0], lo + 9]].filter(clear)[0], tie = false;
      function clear(q) { var b = [q[0] - w / 2, q[1] - 7, q[0] + w / 2, q[1] + 7]; return b[0] > 2 && b[1] > 2 && b[2] < W - 2 && b[3] < H - 2 && !hits(b); }
      /* on a phone the flags fill the ground around it, so the name stands off and a thin line ties it to the building */
      for (var d = 20; !q && d <= 130; d += 10) for (var i = 0; !q && i < 16; i++) { var t = [c[0] + Math.sin(i * Math.PI / 8) * (d + w / 2), c[1] - Math.cos(i * Math.PI / 8) * d]; if (clear(t)) q = t, tie = true; }
      if (!q) return; used.push([q[0] - w / 2, q[1] - 7, q[0] + w / 2, q[1] + 7]); text(q, 'Clubhouse', 'isg-cm__clubname');
      if (tie) { var ex = Math.max(q[0] - w / 2 + 2, Math.min(q[0] + w / 2 - 2, c[0])), ey = q[1] + (c[1] > q[1] + 7 ? 8 : c[1] < q[1] - 7 ? -8 : 0); tags.insertBefore(el('path', { d: 'M' + c[0].toFixed(1) + ' ' + c[1].toFixed(1) + 'L' + ex.toFixed(1) + ' ' + ey.toFixed(1), 'class': 'isg-cm__tie' }, tags), tags.firstChild); }
    }
    lots.forEach(function (o) {
      if (open === o) return;
      var p = at(o.mid), a = o.now, st = a && state_of(a);
      if (draft) (a && st === 'For sale' ? gSale : gLot).appendChild(o.g); // height lines stop at a lot for sale
      o.g.classList.toggle('is-live', !!a && st === 'For sale'); o.lines.classList.toggle('is-live', !!a && st === 'For sale'); o.g.classList.toggle('is-hold', !!a && st !== 'For sale');
      if (p[0] < 8 || p[1] < 8 || p[0] > W - 8 || p[1] > H - 8) return;
      if (tight && a) return tags2.push(o);
      var room = Math.min((o.box[2] - o.box[0]), (o.box[3] - o.box[1])) * k; if (room < 15 && !a) return; if (tight && !a) return;
      if (draft) return; if (twice && open) return; if (twice && !a) return size_of(o); var t = a && !open ? short(a.price) : o.l.n, bs = (k * 12 < 6 ? [] : homes).filter(function (b) { return inside(b, o.ring); }).map(at);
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
    if (!open && !draft) key();
    if (!draft) tags2.forEach(price); if (open) zones(open); else if (tight) sections(); if (data.waterName) lake(); if (data.beach) beach();
    if (draft) heights(); if (golf) links();
    function onroad(b) {   // does a road run through this box
      if (data.paths) { var g = onroad.g || (onroad.g = dots(data.roads.map(function (r) { return r[2]; }), 6)); for (var h = 0; h < g.length; h++) { var u = g[h]; if (u[0] > b[0] - 3 && u[0] < b[2] + 3 && u[1] > b[1] - 3 && u[1] < b[3] + 3) return true; } return false; }
      return (data.roads || []).some(function (r) { var p = pts(r[2]).map(at); for (var i = 1; i < p.length; i++) for (var n = Math.ceil(Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]) / 6), k = 0; k <= n; k++) { var x = p[i - 1][0] + (p[i][0] - p[i - 1][0]) * k / (n || 1), y = p[i - 1][1] + (p[i][1] - p[i - 1][1]) * k / (n || 1); if (x > b[0] - 3 && x < b[2] + 3 && y > b[1] - 3 && y < b[3] + 3) return true; } return false; });
    }
    function dots(ls, gap) { var o = []; ls.forEach(function (l) { var p = pts(l).map(at); for (var i = 1; i < p.length; i++) for (var n = Math.ceil(Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]) / gap) || 1, k = 0; k <= n; k++) { var x = p[i - 1][0] + (p[i][0] - p[i - 1][0]) * k / n, y = p[i - 1][1] + (p[i][1] - p[i - 1][1]) * k / n; if (x > -20 && y > -20 && x < W + 20 && y < H + 20) o.push([x, y]); } }); return o; }
    function links() {
      if (open) return; var w = wide(golf.name, '500 12px Roboto') + 8, c = greens.reduce(function (a, g) { return [a[0] + g[0] / greens.length, a[1] + g[1] / greens.length]; }, [0, 0]), m = at(c), best = null;
      for (var x = -160; x <= 160; x += 16) for (var y = -110; y <= 110; y += 10) { var q = [m[0] + x, m[1] + y], b = [q[0] - w / 2, q[1] - 8, q[0] + w / 2, q[1] + 8], far = Math.hypot(x, y * 1.5); if (b[0] < 4 || b[1] < 4 || b[2] > W - 4 || b[3] > H - 4 || hits(b) || (best && far >= best[1]) || onroad(b)) continue; best = [q, far, b]; }
      if (best) { used.push(best[2]); text(best[0], golf.name, 'isg-cm__course'); }
    }
    (data.roads || []).forEach(function (r) { road(r); }); if (data.paths && !open) { tieName('Walking path easement', data.paths[0][1]); order(shorts).forEach(function (r) { tieName(r[0], r[1], 0, 1); }); } if (data.beach) document.getElementById(uid + 's').setAttribute('patternTransform', 'scale(' + (1 / k).toFixed(4) + ')');

    function zones(o) {
      o.g.classList.remove('is-live', 'is-hold'); o.lines.classList.remove('is-live');
      var l = o.l, c = l.c ? pts(l.c).map(at) : null;
      if (c && l.d) [[0, 1, l.d[0]], [1, 2, l.d[1]], [2, 3, l.d[2]], [3, 0, l.d[3]]].forEach(function (e) {
        var a = c[e[0]], b = c[e[1]], t = e[2] + ' ft', w = wide(t, '400 12px Roboto') + 8, len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (len < w + 4) return;
        var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], q = [(c[0][0] + c[2][0]) / 2, (c[0][1] + c[2][1]) / 2], nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len;
        if ((m[0] - q[0]) * nx + (m[1] - q[1]) * ny < 0) { nx = -nx; ny = -ny; }
        var turn = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; if (turn > 90) turn -= 180; if (turn < -90) turn += 180;
        var off = draft ? 14 : 11, p = [m[0] + nx * off, m[1] + ny * off];
        /* on the road's side the length stands inside the lot, clear of the road */
        var paved = draft && (data.roads || []).some(function (r) { var q = pts(r[2]).map(at); return q.some(function (v, i) { return i && Math.min(away(p, [q[i - 1], v]), away(m, [q[i - 1], v])) < roadw(k) / 2 + 24; }); });
        if (paved) {
          var face = pts(o.l.f || o.l.r).map(at), th = turn * Math.PI / 180, deep = 14;
          function clear(v) { return [[-1, -1], [1, -1], [1, 1], [-1, 1]].every(function (z) { return inside([v[0] + Math.cos(th) * z[0] * w / 2 - Math.sin(th) * z[1] * 12, v[1] + Math.sin(th) * z[0] * w / 2 + Math.cos(th) * z[1] * 12], face); }); }
          while (deep < 80 && !clear([m[0] - nx * deep, m[1] - ny * deep])) deep += 3;
          if (deep >= 80) return; p = [m[0] - nx * deep, m[1] - ny * deep];
        }
        /* black letters never stand on a neighbor that is for sale: they move inside (the plat's tints are pale enough for them) */
        var blue = !paved && lots.some(function (n) { return n !== o && n.live && inside(p, n.ring.map(at)); });
        if (!draft && blue) p = [m[0] - nx * 11, m[1] - ny * 11];
        text(p, t, 'isg-cm__d' + (paved ? ' is-in' : ''), turn); used = used.concat(spans(p, w, 14, turn));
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
      if (draft) (l.z || []).forEach(function (z) { if (z[0] === 'B') put(pts(z[1]).map(at), ['Building area'], 'isg-cm__z', tries); });
      if (!draft) (l.z || []).forEach(function (z) {
        var say = { B: ['Building area', comma(l.ba) + ' sq ft'], V: ['View corridor', 'no buildings'], N: ['Clear zone', 'no buildings'], E: ['Landscape easement'] }[z[0]];
        if (say) put(pts(z[1]).map(at), say, 'isg-cm__z' + (z[0] === 'B' ? ' is-build' : ''), z[0] === 'E' ? [turn + 90, turn] : tries);
      });
      if (!draft) (l.nc || []).forEach(function (t) { put(pts(t).map(at), ['25 ft, no cutting'], 'isg-cm__z', [turn]); });
    }
    /* every height line runs off the right side, so its height stands there, all in one column (Alex 2026-12-23) */
    function heights() {
      function paves(b) { return roadside.some(function (q) { return q.some(function (v, i) { return i && [0, .25, .5, .75, 1].some(function (f) { return away([b[0] + (b[2] - b[0]) * f, (b[1] + b[3]) / 2], [q[i - 1], v]) < 9; }); }); }); }
      /* down the right side, as Alex asked; where water or a road leaves no height lines there, the left side, then the first clear column in from the right */
      var right = W - (W < 460 ? 22 : 30), tries = [right, 44], best = null; for (var c = right - 20; c > W * .7; c -= 20) tries.push(c);
      for (var i = 0; i < tries.length; i++) { var got = column(tries[i]); if (!best || got.took.length > best.took.length) best = got; if (best.took.length > 3) break; }
      var x = best.x;
      best.took.sort(function (a, b) { return a[0] - b[0]; }).forEach(function (h, i) {
        text([x, h[0]], comma(h[1]), 'isg-cm__ht' + (h[1] % 100 ? '' : ' is-hundred')).setAttribute('text-anchor', 'end'); used.push([x - 32, h[0] - 7, x + 4, h[0] + 7]);
        if (!i) text([x + 4, h[0]], 'ft', 'isg-cm__ht').setAttribute('text-anchor', 'start');
      });
      function column(x) {
      /* a computer's full screen button, or the zoom buttons of the full screen map, stand in the top right corner */
      var low = H - (open ? card.offsetHeight : 0) - 9, all = [], took = [], top = x > W - 52 && host.querySelector('.isg-mgo') ? host.closest('.is-phone') ? 10 : host.closest('.cmf') ? 92 : 50 : 10;
      (data.con || []).forEach(function (c) {
        var q = pts(c[1]), m = q.slice(1).map(function (v, i) { return at([(v[0] + q[i][0]) / 2, (v[1] + q[i][1]) / 2]); });
        m.forEach(function (v, i) { var u = m[i - 1]; if (!i || (u[0] < x - 12) === (v[0] < x - 12)) return; var y = u[1] + (v[1] - u[1]) * (x - 12 - u[0]) / (v[0] - u[0]); if (y > top && y < low) all.push([y, c[0]]); });
      });
      /* round hundreds first, then whatever has room */
      all.sort(function (a, b) { return (a[1] % 100 ? 1 : 0) - (b[1] % 100 ? 1 : 0) || a[0] - b[0]; }).forEach(function (h) {
        if (took.some(function (t) { return Math.abs(t[0] - h[0]) < 11 || (t[1] === h[1] && Math.abs(t[0] - h[0]) < H / 2); }) || paves([x - 32, h[0] - 7, x + 4, h[0] + 7]) || hits([x - 30, h[0] - 6, x + 4, h[0] + 6]) || lots.some(function (o) { return [-32, -14, 2].some(function (e) { return inside([x + e, h[0]], o.face); }); })) return;
        took.push(h);
      });
      return { x: x, took: took };
      }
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
      var t = data.waterName, w = wide(t, '500 13px Roboto') + 26, best = null, rings = data.water.map(function (q) { return pts(q).map(at); }), shore = lots.map(function (o) { return o.ring.map(at); });
      for (var x = w / 2 + 8; x < W - w / 2 - 6; x += 14) for (var y = 16; y < H - 14; y += 14) {
        if (!rings.some(function (r) { return [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 0]].every(function (q) { return inside([x + q[0] * w / 2, y + q[1] * 13], r); }); }) || !free([x, y], w, 20) || onlot(x, y)) continue;
        var m = Math.min(x, W - x, y, H - y); if (!best || m > best.m) best = { m: m, p: [x, y] };
      }
      if (best) { used.push(free(best.p, w, 20)); text(best.p, t, 'isg-cm__w'); }
      else if (/ /.test(t) && !open) two();
      /* narrow water, as on a phone: the name on two lines */
      function two() {
        var a = t.split(' '), z = Math.max(wide(a[0], '500 13px Roboto'), wide(a.slice(1).join(' '), '500 13px Roboto')) * 1.08 + 8;
        for (var x = z / 2 + 3; x < W - z / 2 - 3; x += 5) for (var y = 20; y < H - 20; y += 8) {
          if (!free([x, y], z, 36) || ![-1, -.5, 0, .5, 1].every(function (f) { return [-17, 0, 17].every(function (g) { var q = [x + f * z / 2, y + g]; return rings.some(function (r) { return inside(q, r); }) && !shore.some(function (r) { return inside(q, r); }); }); })) continue;
          var m = Math.min(x, y, H - y); if (!best || m > best.m) best = { m: m, p: [x, y] };
        }
        if (best) { used.push(free(best.p, z, 36)); text([best.p[0], best.p[1] - 8], a[0], 'isg-cm__w'); text([best.p[0], best.p[1] + 8], a.slice(1).join(' '), 'isg-cm__w'); }
      }
      /* a point of land can reach under the middle of the name while its corners stay on water */
      function onlot(x, y) { for (var i = -4; i <= 4; i++) for (var j = -1; j <= 1; j++) { var q = [x + i * w / 8, y + j * 11]; if (shore.some(function (r) { return inside(q, r); }) || !rings.some(function (r) { return inside(q, r); })) return true; } return false; }
    }
    /* the beach's name on its dots, on white; then the path's, then names of roads too short to carry their own, each tied to its road by a thin line */
    function beach() {
      var t = data.beach[0], w = wide(t, '500 12px Roboto') + 12, best = null, walk = dots((data.paths || []).map(function (r) { return r[1]; }), 5), rings = data.beach[1].map(function (r) { return pts(r).map(at); }), wet = (data.water || []).map(function (r) { return pts(r).map(at); });
      [9, 4, 0].forEach(function (gap) { if (best) return;
      for (var x = w / 2 + 4; x < W - w / 2 - 4; x += 8) for (var y = 12; y < H - 10; y += 6) {
        var p = [x, y], s = [-1, -.5, 0, .5, 1].map(function (q) { return [x + q * w / 2, y]; }); if (s.some(function (q) { return wet.some(function (r) { return gap ? away(q, r) < gap : inside(q, r); }); }) || !free(p, w, 16) || walk.some(function (u) { return Math.abs(u[0] - x) < w / 2 + 2 && Math.abs(u[1] - y) < 11; }) || onroad([x - w / 2, y - 7, x + w / 2, y + 7])) continue;
        var on = s.filter(function (q) { return rings.some(function (r) { return inside(q, r); }); }).length; if (!on) continue;
        if (!best || on > best.on) best = { on: on, p: p };
      } });
      if (!best) return tieName(t, [].concat.apply([], data.beach[1]), 1); used.push(free(best.p, w, 16)); el('rect', { x: (best.p[0] - w / 2 + 2).toFixed(1), y: (best.p[1] - 8).toFixed(1), width: w - 4, height: 16, fill: '#fff' }, tags); text(best.p, t, 'isg-cm__r', 0).setAttribute('style', 'fill:#0C0F24;font-weight:500');
    }
    function order(a) {
      var key = [W, H, view.x, view.y, view.s, a.length, used.length].join(); if (order.key === key) return order.got; var keep = used, best = null; a.sort(function (x, y) { return x[1].length - y[1].length; });
      a.concat([0]).forEach(function (x, i) { var o = i < a.length ? [a[i]].concat(a.slice(0, i), a.slice(i + 1)) : a.slice().reverse(), sum = 0; used = keep.slice(); o.forEach(function (r) { sum += tieName(r[0], r[1], 0, 1, 1); }); if (!best || sum < best.sum) best = { sum: sum, o: o }; });
      used = keep; order.key = key; return order.got = best.o;
    }
    /* a long side is cut into short ones, so a name can hang from any part of it */
    function fine(a) { var o = [a[0]]; for (var i = 1; i < a.length; i++) for (var n = Math.ceil(Math.hypot(a[i][0] - a[i - 1][0], a[i][1] - a[i - 1][1]) / 12) || 1, q = 1; q <= n; q++) o.push([a[i - 1][0] + (a[i][0] - a[i - 1][0]) * q / n, a[i - 1][1] + (a[i][1] - a[i - 1][1]) * q / n]); return o; }
    function tieName(t, line, dark, dot, dry) {
      var others = dot ? data.roads.filter(function (q) { return q[2] !== line; }).map(function (q) { return pts(q[2]).map(at); }) : [];
      function apart(q) { return others.reduce(function (m, l) { for (var i = 1; i < l.length; i++) m = Math.min(m, away(q, [l[i - 1], l[i]])); return m; }, 1e9); }
      function beads(a, b) { for (var o = [], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4) || 1, i = 0; i <= n; i++) { var x = a[0] + (b[0] - a[0]) * i / n, y = a[1] + (b[1] - a[1]) * i / n; o.push([x - 2, y - 2, x + 2, y + 2]); } return o; }
      var p = fine(pts(line).map(at)), w = wide(t, '400 12px Roboto') + 6, best = null, faces = tieName.f || (tieName.f = lots.filter(function (o) { return o.live; }).map(function (o) { return o.ring.map(at); }));
      var wet = (data.water || []).concat(data.beach ? data.beach[1] : []).map(function (r) { return pts(r).map(at); });
      function soak(b) { return [0, .25, .5, .75, 1].some(function (f) { return [b[1], b[3]].some(function (y) { return wet.some(function (r) { return inside([b[0] + f * (b[2] - b[0]), y], r); }); }); }); }
      var steps = near.g || (near.g = dots((data.paths || []).map(function (r) { return r[1]; }), 5)); function near(b) { return steps.some(function (u) { return u[0] > b[0] - 3 && u[0] < b[2] + 3 && u[1] > b[1] - 3 && u[1] < b[3] + 3; }); }
      p.forEach(function (a, i) { if (!i) return; var z = [(a[0] + p[i - 1][0]) / 2, (a[1] + p[i - 1][1]) / 2]; if (z[0] < 4 || z[1] < 4 || z[0] > W - 4 || z[1] > H - 20) return; var gone = dot ? apart(z) : 99, shy = Math.max(0, 14 - gone) * 3; if (gone < 8) return; if (dot && hits([z[0] - 3, z[1] - 3, z[0] + 3, z[1] + 3])) return;
        for (var d = 10; d <= (dot ? 70 : 60); d += 5) if (!best || d + shy < best.d) for (var j = 0; j < 16; j++) {
          var cs = Math.cos(j * Math.PI / 8), sn = Math.sin(j * Math.PI / 8), c = [z[0] + cs * (d + w / 2 * Math.abs(cs)), z[1] + sn * d], b = free(c, w, 15); if (!b || onroad(b) || near(b) || soak(b)) continue;
          if (faces.some(function (f) { return away(c, f) < 6; })) continue;
          var e = [Math.max(b[0] + 3, Math.min(b[2] - 3, z[0])), Math.max(b[1] + 2, Math.min(b[3] - 2, z[1]))], m = d + ([.35, .55, .75, .95].some(function (f) { var x = z[0] + (e[0] - z[0]) * f, y = z[1] + (e[1] - z[1]) * f; return Math.hypot(x - z[0], y - z[1]) > 7 && onroad([x, y, x, y]); }) ? 40 : 0) + shy; if (dot && beads(z, e).some(hits)) continue; if (!best || m < best.d) best = { d: m, z: z, c: c, b: b };
        } });
      if (dry) { if (!best) return 400; used.push(best.b, [best.z[0] - 4, best.z[1] - 4, best.z[0] + 4, best.z[1] + 4]); used = used.concat(beads(best.z, [Math.max(best.b[0] + 3, Math.min(best.b[2] - 3, best.z[0])), Math.max(best.b[1] + 2, Math.min(best.b[3] - 2, best.z[1]))])); return best.d; }
      if (!best) return; if (dot) { el('circle', { cx: best.z[0].toFixed(1), cy: best.z[1].toFixed(1), r: 2.6, fill: '#fff', stroke: '#686672' }, tags); used.push([best.z[0] - 4, best.z[1] - 4, best.z[0] + 4, best.z[1] + 4]); } used.push(best.b); var e = [Math.max(best.b[0] + 3, Math.min(best.b[2] - 3, best.z[0])), Math.max(best.b[1] + 2, Math.min(best.b[3] - 2, best.z[1]))];
      tags.insertBefore(el('path', { d: 'M' + best.z.map(function (q) { return q.toFixed(1); }).join(' ') + 'L' + e.map(function (q) { return q.toFixed(1); }).join(' '), 'class': 'isg-cm__reach' }, tags), tags.firstChild); if (dot) used = used.concat(beads(best.z, e)); var e2 = text(best.c, t, 'isg-cm__r', 0); if (dark) e2.setAttribute('style', 'fill:#0C0F24;font-weight:500');
    }
    function brink(p, r) { for (var m = 1e9, i = 0, j = r.length - 1; i < r.length; j = i++) m = Math.min(m, away(p, [r[j], r[i]])); return m; }
    function road(r) {
      if (!r[0]) return;
      var p = pts(r[2]).map(at), t = r[0].replace(/^South County/, 'County').replace(/^State Highway/, 'Highway').replace(/^County Highway/, 'County Hwy').replace(/ (Road|Lane|Trail|Drive|Avenue|Boulevard|Circle)$/, function (m, w) { return ' ' + { Road: 'Rd', Lane: 'Ln', Trail: 'Trl', Drive: 'Dr', Avenue: 'Ave', Boulevard: 'Blvd', Circle: 'Cir' }[w]; }), w = wide(t, '400 12px Roboto')  + 6, best = null, seg = [0];
      for (var i = 1; i < p.length; i++) seg.push(seg[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
      var len = seg[seg.length - 1]; if (len < w) { if (data.paths && !open && ours()) shorts.push([t, r[2]]); return; }
      function ours() { return lots.some(function (o) { return p.some(function (q) { return away(q, o.ring.map(at)) < 9 * k + 6; }); }); }
      function on(d) { for (var i = 1; i < seg.length - 1 && seg[i] < d; i++); var f = (d - seg[i - 1]) / (seg[i] - seg[i - 1] || 1); return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * f, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * f]; }
      /* on a map that is there to show where roads meet, a name keeps off the other roads */
      var rest = data.show || data.paths ? data.roads.filter(function (q) { return q !== r; }).map(function (q) { return pts(q[2]).map(at); }).concat((data.paths || []).map(function (q) { return pts(q[1]).map(at); })) : [];
      function cross(s) { return s.filter(function (b) { var g = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; return rest.some(function (l) { for (var i = 1; i < l.length; i++) if (away(g, [l[i - 1], l[i]]) < (data.paths ? 13 : 9)) return true; return false; }); }).length; }
      for (var d = w / 2; d <= len - w / 2; d += 8) {
        var a = on(d - w / 2), b = on(d + w / 2), ch = Math.hypot(b[0] - a[0], b[1] - a[1]), turn = Math.atan2(b[1] - a[1], b[0] - a[0]), bow = 0;
        for (var q = 1; q < 6; q++) { var m = on(d - w / 2 + w * q / 6); bow = Math.max(bow, Math.abs(-(m[0] - a[0]) * Math.sin(turn) + (m[1] - a[1]) * Math.cos(turn))); }
        if (bow > 11) continue;
        (data.paths && !open ? [-1, 1] : [-1, 1, -2, 2, -3, 3]).forEach(function (step) {
          var side = step < 0 ? -1 : 1, more = Math.abs(step) - 1, off = side * (9 + more * 8 + bow + Math.min(12, 9 * k) / 2), c = [(a[0] + b[0]) / 2 - Math.sin(turn) * off, (a[1] + b[1]) / 2 + Math.cos(turn) * off], deg = turn * 180 / Math.PI; if (deg > 90) deg -= 180; if (deg < -90) deg += 180;
          var s = spans(c, w, 14, deg); if (s.some(function (b) { return b[0] < 3 || b[1] < 3 || b[2] > W - 3 || b[3] > H - (open ? card.offsetHeight : 0) - 3 || hits(b); })) return;
          if (lots.some(function (o) { return o !== open && o.live && s.some(function (b) { return inside([(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], o.ring.map(at)); }); })) return;
          var over = s.filter(function (b) { var g = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; return lots.some(function (o) { return inside(g, o.ring.map(at)); }); }).length;
          if (rims.some(function (q) { return s.some(function (b) { return away([(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], q) < 9 && brink([(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], q) < 8; }); })) return;
          if (data.paths && !open && cross(s)) return;
          var cost = bow + over * 6 + cross(s) * 8 + more * 5 + Math.abs(d - len / 2) / len * 3; if (!best || cost < best.cost) best = { cost: cost, c: c, deg: deg, s: s };
        });
      }
      if (best && !(best.cost > 14 && (open || tight))) { text(best.c, t, 'isg-cm__r', best.deg); used = used.concat(best.s); }
      else if (data.paths && !open && ours()) shorts.push([t, r[2]]);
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
  svg.addEventListener('pointerdown', function (e) { if (trip) { halt(); draw(); } touch[e.pointerId] = { x: e.clientX, y: e.clientY }; var m = mids(); if (m.n === 1) moved = false; start = { m: m, v: view }; });
  svg.addEventListener('pointermove', function (e) {
    if (!touch[e.pointerId] || !start) return; touch[e.pointerId] = { x: e.clientX, y: e.clientY };
    var m = mids(), h = home(), zoomed = view.s > h.s * 1.03;
    if (m.n < 2 && (e.pointerType === 'touch' && !host.closest('.is-phone') || !zoomed)) return; // full screen on a phone, one finger moves the map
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

  /* full screen on a computer (full.js): the wheel and the two buttons zoom, a drag moves; the whole view is as far out as it goes */
  var aim = null, roll = 0;
  function bound(v) { var h = home(), hx = W / 2 / h.s, hy = H / 2 / h.s, vx = W / 2 / v.s, vy = H / 2 / v.s; v.x = Math.max(h.x - hx + vx, Math.min(h.x + hx - vx, v.x)); v.y = Math.max(h.y - hy + vy, Math.min(h.y + hy - vy, v.y)); return v; }
  function zoom(k, x, y) {
    if (trip) halt(); var h = home(), v = aim || view, s = Math.max(h.s, Math.min(h.s * 12, v.s * k)), px = (x == null ? W / 2 : x) - W / 2, py = (y == null ? H / 2 : y) - H / 2;
    aim = bound({ s: s, x: v.x + px / v.s - px / s, y: v.y + py / v.s - py / s }); flag(null); host.classList.add('is-fly'); if (!roll) roll = requestAnimationFrame(step);
  }
  function step() {
    roll = 0; if (!aim) return; var q = 1 / view.s + (1 / aim.s - 1 / view.s) * .32, near = Math.abs(aim.s / view.s - 1) < .004 && Math.hypot(aim.x - view.x, aim.y - view.y) * view.s < .6;
    if (near || calm) { view = aim; aim = null; host.classList.remove('is-fly'); svg.style.setProperty('--road', roadw(view.s) + 'px'); draw(); return; }
    view = { s: 1 / q, x: view.x + (aim.x - view.x) * .32, y: view.y + (aim.y - view.y) * .32 }; place(view); roll = requestAnimationFrame(step);
  }
  svg.addEventListener('pointerdown', function () { if (aim) { aim = null; host.classList.remove('is-fly'); draw(); } }, true);
  /* Three sources, one line per sale: the page's sold listings, the sales kept in the lot file, and the state's transfer returns, which
     also hold what never came to market. A state sale within 10 days of a listed one, or 75 days and 3 percent, is that same sale. */
  function take(list, state) {
    var past = {}; lots.forEach(function (o) { o.sold = []; o.all = []; });
    lots.forEach(function (o) { (o.l.sales || []).forEach(function (s) { (past[s[2]] = past[s[2]] || []).push(o); o.sold.push({ on: s[0], price: s[1], id: s[2], unit: s[3] }); }); });
    (list || []).forEach(function (x) {
      var to = match(x), sold = /sold|closed/i.test(x.listingStatus || ''), id = String(x.mlsListingId || '').replace(/[^0-9]/g, '');
      /* the deed says which lot sold; the listing's point on the map can sit on a neighbor */
      if (sold && +x.soldPrice > 0) {
        var deed = lots.filter(function (o) { return deeds(state, o.l).some(function (q) { return Math.abs(new Date(String(x.soldDateStr).slice(0, 10)) - new Date(q[0])) <= 10 * 864e5 && Math.abs(q[1] - x.soldPrice) <= q[1] * .03; }); });
        if (deed.length && !deed.some(function (o) { return to.indexOf(o) >= 0; })) to = deed;
      }
      to.forEach(function (o) {
        if (!sold) { o.all.push(x); if (!o.live || state_of(x) === 'For sale') o.live = x; return; }
        var old = o.sold.filter(function (s) { return s.id === id; })[0], s = old || { id: id, unit: o.l.u && unit_of(x) };
        s.on = String(x.soldDateStr || s.on || '').slice(0, 10); s.price = +x.soldPrice > 0 ? +x.soldPrice : s.price || +x.price; s.x = x; s.lots = to.length;
        if (!old) o.sold.push(s);
      });
    });
    lots.forEach(function (o) {
      o.sold.forEach(function (s) { if (past[s.id]) s.lots = past[s.id].length; });
      deeds(state, o.l).forEach(function (q) {
        var twin = o.sold.filter(function (s) { var days = Math.abs(new Date(s.on) - new Date(q[0])) / 864e5; return !(s.deed && s.unit !== q[3]) && (days <= 10 || days < 75 && (Math.abs(s.price - q[1]) <= q[1] * .03 || (q[2] > 1 && s.price <= q[1]))); })[0];
        if (!twin) o.sold.push({ on: q[0], price: q[1], lots: q[2] || 1, deed: 1, unit: q[3] });
      });
      o.sold.sort(function (a, b) { return a.on < b.on ? 1 : -1; });
    });
    sift(); draw(); if (open) pick(open);
    host.dispatchEvent(new CustomEvent('isg-cm-ready', { bubbles: true }));
  }
  /* a home picked in the list (Alex 2026-12-25: "position the card center in the map area on screen with the point for the property directly below"): the map goes to it, and card
     and price stand together in the middle of the part of the map the list leaves clear. Where the drawing ends at the side the map stops: the card stays centered and
     the point falls to one side under it (Alex 2026-12-25: "all of the point to fall on either side of it so long as the card is centered"). stay: a price pressed on
     the map, which keeps the zoom it was pressed at */
  function find(l, stay) {
    var o = holds(l)[0], n = 0, me = ++find.n; if (!o) return; if (open) pick(null); peek(null);
    var c = heart(o.ring), h = home(), low = large && large.floor ? large.floor() : H, left = large && large.left ? large.left() : 0, room = low - 21 - 12 - 12, s = Math.max(aim ? aim.s : view.s, stay ? 0 : h.s * 2.4); aim = null;
    var b = holders(l, o); pop.innerHTML = window.ISG && ISG.popCard ? ISG.popCard(b) : ''; trim(room); var tall = Math.min(room, pop.offsetHeight), y = Math.max(8, (low - tall - 33) / 2) + tall + 21;
    /* the middle of the whole map wherever the card clears the open list there; on a narrow map the middle of what the list leaves (Alex 2026-12-27) */
    var whole = W / 2 - pop.offsetWidth / 2 - 12 >= left, across = whole ? W / 2 : (left + W) / 2;
    var L = (left - W / 2) / s, R = W / 2 / s, side = 40 / s, r = data.relief || [0, 0, 0, 0];
    /* the map may move as far as its hills are drawn, not only as far as the resting view shows */
    var x = Math.max(Math.min(h.x - W / 2 / h.s, r[0]) - (whole ? -R : L), Math.min(Math.max(h.x + W / 2 / h.s, r[0] + r[2]) - R, c[0] - (across - W / 2) / s));
    x = Math.max(c[0] - R + side, Math.min(c[0] - L - side, x));
    glide({ s: s, x: x, y: c[1] - (y - H / 2) / s });
    (function look() { if (me !== find.n || open || n++ > 60) return; if (trip) return setTimeout(look, 40); var b = seen.filter(function (q) { return q.lots.indexOf(o) >= 0; })[0]; if (b) peek(b, room, across); })();
  }
  function holders(l, o) { return o.now ? [o.now] : o.then.length ? o.then : [l]; }
  /* a card too tall for the room it has gets a shorter photo */
  function trim(room) { var p = pop.querySelector('.isg-mc__photo'), over = pop.offsetHeight - room; if (p && over > 0) p.style.setProperty('height', Math.max(36, p.offsetHeight - over) + 'px', 'important'); }
  find.n = 0;
  function holds(l) { return lots.filter(function (o) { return o.all.concat(o.sold.map(function (s) { return s.x || {}; })).some(function (x) { return x.id === l.id; }); }); }
  take([]);
  var ready = Promise.all([Promise.resolve(feed).catch(function () { return []; }), Promise.resolve(state_sales).catch(function () { return {}; })]).then(function (q) { take(q[0], q[1]); });
  return { lots: lots, ready: ready, pick: function (i) { pick(i == null ? null : lots[i]); }, size: size, status: status, zoom: zoom, find: find, has: function (l) { return holds(l).length > 0; }, shut: function () { peek(null); },
    /* q: {pass(l), floor(), corner [w, h], opened()} while the map is large, null when it is small again */
    large: function (q) { large = q; sift(); }, sift: function () { sift(); draw(); }, home: function () { aim = null; if (open) pick(null); else glide(home()); } };
}
/* The Area Map: what is around a community. On a computer it opens across the whole row, over the text, with a list and a search box
   beside the map, the same look as What's Nearby on listing pages; the X at its top left closes it. On a phone it is only ever full
   screen (Alex 2026-12-25), inside a full screen map's frame: into(stage) puts it there, the map on top and the choices under it. Places, drive times and schools are read live with the same tables and rules as
   src/listing-more/area.js: change a rule in both. */
/* The three or four towns people at a place drive to, out of its towns timed by road: the nearest one for groceries, for school and county business, for the hospital and the big stores,
   and the nearest city. One town often does several, so the list is as long as the place needs; a smaller town is left out when a fuller one is hardly farther. An open fourth place goes
   to where the wider area works, within an hour and a quarter, or to a hospital town when that is much nearer (so two lakes side by side get the same one), and a list still under three
   gets the next town of any kind. */
function townsFor(all) {
  var L = all.filter(function (p) { return p.route; }), out = L.filter(function (p) { return p.own; });
  if (!L.length) return all.slice(0, 4);
  function min(p) { return p.route.duration / 60; }
  function first(kind, not) { return L.filter(function (p) { return p.kind >= kind && !(not && not(p)); }).sort(function (a, b) { return min(a) - min(b); })[0]; }
  function add(p) { if (p && out.indexOf(p) < 0) out.push(p); }
  function more(kind, far) { return first(kind, function (p) { return p.kind > 4 || out.indexOf(p) > -1 || min(p) > far; }); }
  [1, 2, 3, 5].forEach(function (k) {
    var p = first(k); if (!p || out.some(function (q) { return q.own && q.kind >= k; })) return;
    if (L.some(function (q) { return q.kind > p.kind && min(q) - min(p) < 6; })) return;
    add(p);
  });
  if (out.length < 4) { var work = more(4, 75), near = more(3, 60); add(work && !(near && min(work) - min(near) >= 15) ? work : near); }
  if (out.length < 3) add(first(1, function (p) { return p.kind > 4 || min(p) > 60 || out.some(function (q) { return q === p || (q.kind > p.kind && Math.abs(min(q) - min(p)) < 3); }); }));
  return out.sort(function (a, b) { return (b.own || 0) - (a.own || 0) || min(a) - min(b); }).slice(0, 4);
}
function isgAreaMap(hm, d, back) {
  /* Which towns Drive Times lists (Alex 2026-12-26: "they need to have better logic to be more accurate on their own"). The last number is what people drive there for, each kind
     covering the ones below it: 1 groceries, 2 groceries, a high school and county offices or a hospital, 3 a hospital and a big store, 4 where the wider area works, 5 the city.
     Checked 2026-12-26 against the stores and hospitals on the map and the state's list of public schools. A place with only a name on the map is not here. townsFor() does the rest */
  var TOWNS = [["Duluth",-92.1005,46.7867,5], ["Eau Claire",-91.4985,44.8113,5], ["Wausau",-89.6301,44.9591,5], ["Minneapolis",-93.265,44.9778,5], ["Green Bay",-88.0133,44.5133,5],
    ["Superior",-92.1041,46.7208,4], ["Ashland",-90.8838,46.5924,4], ["Rice Lake",-91.7382,45.5061,4], ["Rhinelander",-89.4121,45.6366,4], ["Menomonie",-91.9193,44.8755,4], ["Chippewa Falls",-91.3929,44.9369,4], ["Marshfield",-90.1718,44.6688,4], ["Stevens Point",-89.5746,44.5236,4],
    ["Hayward",-91.4846,46.013,3], ["Ironwood",-90.171,46.4547,3], ["Minocqua",-89.7112,45.8713,3], ["Medford",-90.3401,45.1386,3], ["Merrill",-89.6835,45.1805,3], ["Ladysmith",-91.104,45.463,3], ["St. Croix Falls",-92.6402,45.4099,3], ["Antigo",-89.1523,45.1402,3],
    ["Washburn",-90.8948,46.6733,2], ["Spooner",-91.8893,45.8225,2], ["Barron",-91.8491,45.4013,2], ["Cumberland",-92.0194,45.5322,2], ["Park Falls",-90.4416,45.9344,2], ["Phillips",-90.4005,45.6966,2], ["Amery",-92.3621,45.3069,2], ["Grantsburg",-92.6824,45.7763,2], ["Eagle River",-89.2443,45.9172,2], ["Tomahawk",-89.7293,45.4711,2], ["Chetek",-91.651,45.3141,2], ["Siren",-92.381,45.7858,2], ["Crandon",-88.9029,45.5719,2], ["Pine City",-92.9685,45.826,2], ["Osceola",-92.7049,45.3205,2],
    ["Bayfield",-90.8182,46.8108,1], ["Birchwood",-91.5507,45.6577,1], ["Cable",-91.2937,46.2012,1], ["Danbury",-92.3765,46.0096,1], ["Frederic",-92.4626,45.6528,1], ["Hurley",-90.2087,46.4454,1], ["Iron River",-91.4001,46.5794,1], ["Lac du Flambeau",-89.8967,45.9624,1], ["Mellen",-90.6605,46.3241,1], ["Mercer",-90.0416,46.1614,1], ["Minong",-91.8258,46.099,1], ["Prentice",-90.2951,45.5417,1], ["Solon Springs",-91.8293,46.3479,1], ["Turtle Lake",-92.15,45.3906,1], ["Webster",-92.3626,45.8798,1], ["Winter",-91.0129,45.8221,1], ["Clear Lake",-92.2679,45.2481,1], ["Shell Lake",-91.9099,45.7264,1], ["Luck",-92.4824,45.5764,1], ["Hinckley",-92.9441,46.0111,1], ["Moose Lake",-92.7619,46.4541,1], ["Boulder Junction",-89.6446,46.1116,1], ["Manitowish Waters",-89.8857,46.1391,1]];
  /* smaller towns, only for a page whose own town is one of them: the page's own town always leads the list (Alex 2026-12-23: "why is cable not the first town on that drive time thing?") */
  var SMALL = [["Almena",-92.0381,45.4148],["Barnes",-91.4891,46.3107],["Barronett",-91.9938,45.6363],["Brantwood",-90.1146,45.5539],["Bruce",-91.2793,45.4636],["Brule",-91.571,46.5584],["Butternut",-90.4976,46.0133],["Cameron",-91.7397,45.4037],["Catawba",-90.5335,45.537],["Clam Lake",-90.9037,46.1618],["Clayton",-92.1644,45.3276],["Comstock",-92.0751,45.4776],["Conrath",-91.0357,45.3841],["Cornucopia",-91.108,46.8567],["Couderay",-91.2966,45.7974],["Dallas",-91.8145,45.2581],["Drummond",-91.25,46.3437],["Exeland",-91.2413,45.6675],["Fifield",-90.4221,45.8798],["Foxboro",-92.2881,46.4986],["Glen Flora",-90.8934,45.497],["Glidden",-90.5721,46.1346],["Gordon",-91.7994,46.2399],["Grand View",-91.1035,46.3679],["Hawkins",-90.7173,45.5119],["Hawthorne",-91.8608,46.503],["Herbster",-91.242,46.8422],["Hertel",-92.175,45.809],["Highbridge",-90.7343,46.3891],["Holcombe",-91.1189,45.2232],["Iron Belt",-90.3192,46.4031],["Kennan",-90.5869,45.5301],["La Pointe",-90.7867,46.779],["Lake Nebagamon",-91.7043,46.4977],["Maple",-91.7207,46.5896],["Marengo",-90.8082,46.422],["Mason",-91.0598,46.4362],["Montreal",-90.2418,46.4331],["New Auburn",-91.5662,45.1987],["Ogema",-90.3003,45.4567],["Ojibwa",-91.1167,45.7981],["Poplar",-91.7824,46.5818],["Port Wing",-91.3805,46.7757],["Prairie Farm",-91.98,45.2363],["Radisson",-91.2172,45.7674],["Ridgeland",-91.8981,45.198],["Sarona",-91.8065,45.7111],["Saxon",-90.4098,46.4941],["Sheldon",-90.9567,45.312],["South Range",-91.9835,46.6081],["Springbrook",-91.6889,45.9468],["Stone Lake",-91.552,45.8388],["Tony",-90.9972,45.4803],["Trego",-91.8332,45.9052],["Upson",-90.407,46.3688],["Weyerhaeuser",-91.4152,45.4255]];
  /* airports with airline flights, the same table as What's Nearby on listing pages; the two nearest show, then Minneapolis */
  var AIR = [['Duluth (DLH)', -92.1801, 46.8380], ['Ironwood (IWD)', -90.1350, 46.5246], ['Rhinelander (RHI)', -89.4602, 45.6253],
    ['Eau Claire (EAU)', -91.4812, 44.8606], ['Wausau, Mosinee (CWA)', -89.6718, 44.7843], ['Green Bay (GRB)', -88.1241, 44.4933], ['Minneapolis (MSP)', -93.2107, 44.8831]];
  /* label, Mapbox category, farthest miles, names to keep, names to drop */
  var KINDS = [['Drive Times'], ['Schools'],
    /* Mapbox files BP and Amoco gas stations that take Kroger fuel points as Kroger supermarkets */
    ['Groceries', 'supermarket', 32, null, /dollar|garden|tastes of|^kroger|ice machine|salsa|farm stand|produce stand/i],
    ['Hardware', 'hardware_store', 45, /hardware|hank|true value|do it best|fleet|lumber|building center|home center|harbor freight|northern tool/i, /bissell|rug doctor|menards|home depot|lowe.?s|re-?builders/i],
    ['Dining', 'restaurant', 18, null, null],
    ['Hospital', 'hospital', 45, /hospital|medical center/i, /emergency|animal|veterinar|pet |bayfield county memorial|urgent care|:| md$|stroke|sleep|pathology|behavioral|trauma/i],
    ['Gas', 'gas_station', 25, null, null],
    ['Marinas', 'marina', 20, /marina/i, /park|association|storage/i],
    ['Golf', 'golf_course', 30, null, null]];
  function kind(name) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i][0] === name) return i; }
  /* pins Mapbox drops far from the store's own address, by street number and town. Found 2026-12-23 by checking all 1,042 addresses these lists can show
     in our area against Mapbox's own address lookup; only these three were off. How to run it again: src/listing-more/README. */
  var MOVED = { '5159n|winter': [-91.0117, 45.8217], '11602|presque isle': [-89.7290, 46.2441], '11679|grantsburg': [-92.5835, 45.7714] };
  /* never shown, whatever list they turn up in (Alex 2026-12-22) */
  var NEVER = /smoke ?shop|tobacco|vape|vapor|cigar|liquor/i;
  /* the big home stores, however far, as long as the drive is under two hours (Alex 2026-12-22) */
  var BIG = [['Menards', /^menards/i], ['The Home Depot', /^the home depot/i], ["Lowe's", /^lowe.?s( home improvement)?$/i]], BIGMAX = 7200;
  function calm(a) { return a && a === a.toUpperCase() ? a.replace(/[A-Z]{3,}/g, function (w) { return w.charAt(0) + w.slice(1).toLowerCase(); }) : a; }
  var DPI = 'https://services8.arcgis.com/o4NJgD3NfeHnWy06/arcgis/rest/services/';
  var c = [(d.box[0] + d.box[2]) / 2, (d.box[1] + d.box[3]) / 2], home = [d.at[1] + c[0] / d.k[0], d.at[0] - c[1] / d.k[1]], cos = Math.cos(home[1] * Math.PI / 180);
  var token = window.ISG_MAP_TOKEN || (window.ISG && ISG.MAP_TOKEN) || (window.mapboxgl && mapboxgl.accessToken);
  var row = hm.closest('.cbl__row') || hm.parentNode, calmMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var maps = {}, map = null, el = null, wide = false, now = -1, mode = '', turn = 0, shown = [], keys = [], ui = null;
  function mk(tag, cls, parent, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; }
  function choices(bar) {
    bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'What is around ' + d.name);
    KINDS.forEach(function (k, i) { var b = mk('button', '', bar, k[0]); b.type = 'button'; b.addEventListener('click', function () { choose(i); }); keys.push([i, b]); });
  }
  /* phones and upright tablets: the map, one row of names under it, and the lists as pages the thumb swipes through, all in one screen
     (Alex 2026-12-23: "Make the list of places under the map swipable ... like a carousel", "make map + list 1 viewport or it gets a scroll on the list"). The look is the one he approved on What's Nearby:
     arrows, names, a dot a category, cards */
  var shell = mk('div', 'isg-cmarea isg-areafs'), board = mk('div', 'isg-areafs__map', shell), foot = mk('div', 'isg-areafoot', shell), head = mk('div', 'isg-areahead', foot); arrow('Previous category', 'M15 5l-7 7 7 7', -1);
  var bar = mk('div', 'isg-areabar', head); arrow('Next category', 'M9 5l7 7-7 7', 1);
  var dots = mk('div', 'isg-areadots', foot), side = mk('div', 'isg-areapages', foot), pages = []; dots.setAttribute('aria-hidden', 'true'); KINDS.forEach(function () { mk('i', '', dots); }); choices(bar);
  function arrow(say, d, by) {
    var b = mk('button', 'isg-areaarrow', head); b.type = 'button'; b.setAttribute('aria-label', say); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
    b.addEventListener('click', function () { var L = kinds(); choose(L[(at(now) + by + L.length) % L.length]); });
  }
  /* a category with nothing in range is not there at all: no name, no dot, no page (Alex 2026-12-25: "When none just hide the category").
     The numbers of the categories stay; at() says where one stands among those showing */
  var gone = {}, asked = 0;
  function kinds() { return KINDS.map(function (k, i) { return i; }).filter(function (i) { return !gone[i]; }); }
  function at(i) { return Math.max(0, kinds().indexOf(i)); }
  /* a list that could not be loaded has no groups, so it never counts as nothing in range */
  function none(i, q) { return i > 0 && q[0].length > 0 && !q[0].some(function (g) { return g[1].length; }); }
  function drop(i) {
    if (gone[i]) return; var was = at(now), next = kinds()[at(i) + 1]; gone[i] = 1;
    keys.forEach(function (q) { if (q[0] === i) q[1].style.display = 'none'; }); dots.children[i].style.display = pages[i].el.style.display = 'none';
    if (now === i) { now = -1; choose(gone[next] == null && next != null ? next : kinds().pop()); }
    else if (!wide && now >= 0 && side.clientWidth) { if (at(now) !== was) side.scrollLeft = at(now) * step(); follow(side.scrollLeft / step()); }
  }
  /* asked once, as the area map first opens, without drive times */
  function sweep() {
    if (asked) return; asked = 1;
    KINDS.forEach(function (k, i) { if (k[1] && k[0] !== 'Hardware') places(k).then(function (L) { if (!L.length) drop(i); }).catch(function () { }); });
  }
  /* one card a category, its neighbors showing at both edges */
  function step() { var L = kinds(); return pages[L[1]].el.offsetLeft - pages[L[0]].el.offsetLeft; }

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
  /* Madeline Island is a ferry ride away, which no drive time shows (Mapbox gives La Pointe 14 minutes from Bayfield), so it stays off a mainland list */
  function timed(places) {
    places = places.filter(function (p) { return !/(^|, )La Pointe$/i.test(p.sub || ''); });
    return Promise.all(places.map(function (p) { return drive(p.at).then(function (r) { p.route = r; return p; }); })).then(function (all) {
      var some = all.some(function (p) { return p.route; });
      return all.filter(function (p) { return p.route ? p.own || p.route.distance / 1609.344 < flat(p.at) * 3 + 6 : !some; }).sort(function (a, b) { return (b.own || 0) - (a.own || 0) || (a.route && b.route ? a.route.duration - b.route.duration : flat(a.at) - flat(b.at)); });
    });
  }
  /* One store is one row, at its own address. Mapbox lists many stores two or three times: under their own name and under the co-op, fuel brand
     or old name. Same street number in the same town is the same store, and its own name wins. Restaurants are left alone: two can share a building. */
  function rank(n) { return /^(hardware hank|ace hardware)$/i.test(n) ? 1 : /^true value$/i.test(n) ? 2 : /^do it best/i.test(n) ? 3 : /^(bp|amoco|cenex|citgo.*|mobil|shell|sunoco|exxon|marathon|holiday station.*)$|gas station$|lp gas|^atm/i.test(n) ? 2 : /^flambeau/i.test(n) ? 3 : /^er -|memorial|sacred heart|maintenance|storage/i.test(n) ? 2 : /^(essentia|aspirus|tamarack|marshfield)/i.test(n) ? -1 : 0; }
  function door(p) { var m = String(p.address || '').match(/^[A-Z]*[0-9]+[A-Z]?(?![A-Za-z])/i); return m ? m[0].toLowerCase() + '|' + (p.place_formatted || '').split(',')[0].toLowerCase() : ''; }
  function places(k) {
    return get('search/searchbox/v1/category/' + k[1] + '?proximity=' + home.map(function (v) { return v.toFixed(4); }).join(',') + '&limit=25&country=us&language=en').then(function (j) {
      var out = [], had = {};
      (j.features || []).map(function (f) {
        var p = f.properties, d = door(p);
        return { name: String(p.name).replace(/^ER - /, ''), rank: rank(p.name) + (d ? 0 : 4), cat: (p.poi_category || []).slice(0, 1), at: MOVED[d] || f.geometry.coordinates, door: d, sub: [calm(p.address), (p.place_formatted || '').split(',')[0]].filter(function (s) { return s && !/[0-9]{5}/.test(s); }).join(', ') };
      }).filter(function (p) { return !NEVER.test(p.name + ' ' + p.cat) && !(k[3] && !k[3].test(p.name)) && !(k[4] && k[4].test(p.name)) && flat(p.at) <= k[2]; })
        .sort(function (a, b) { return a.rank - b.rank || flat(a.at) - flat(b.at); }).forEach(function (p) {
          var twin = out.some(function (q) {
            var gap = Math.hypot((p.at[0] - q.at[0]) * 48, (p.at[1] - q.at[1]) * 69);
            if (k[0] === 'Dining') return false;
            return (p.door && q.door === p.door) || (!p.door && gap < .04) || (k[0] === 'Hospital' && gap < .3) || (/^(true value|do it best)$/i.test(p.name) && gap < .12);
          });
          if (!twin) out.push(p);
        });
      /* a chain shows once, at its nearest store; hardware brands are many separate stores, so they all stay */
      return out.sort(function (a, b) { return flat(a.at) - flat(b.at); }).filter(function (p) { if (k[0] === 'Hardware') return true; var n = p.name.toLowerCase().replace(/[^a-z0-9]/g, ''); if (had[n]) return false; return had[n] = 1; });
    });
  }
  function stores() { return places(KINDS[kind('Hardware')]); }
  function bigStores() {
    return Promise.all(BIG.map(function (q) {
      return get('search/searchbox/v1/forward?q=' + encodeURIComponent(q[0]) + '&proximity=' + home.map(function (v) { return v.toFixed(4); }).join(',') + '&limit=5&country=us&types=poi&language=en').then(function (j) {
        return timed((j.features || []).filter(function (f) { return q[1].test(f.properties.name) && flat(f.geometry.coordinates) < 115; })
          .map(function (f) { return { name: q[0], far: 1, at: f.geometry.coordinates, sub: (f.properties.place_formatted || '').split(',').slice(0, 1).join('') }; }).sort(function (a, b) { return flat(a.at) - flat(b.at); }).slice(0, 2));
      }).then(function (L) { return L.filter(function (p) { return p.route && p.route.duration < BIGMAX; }).slice(0, 1); }).catch(function () { return []; });
    })).then(function (q) { return [].concat.apply([], q).sort(function (a, b) { return a.route.duration - b.route.duration; }); });
  }
  /* enough towns of each kind, by the straight line, that the quickest by road is always among them */
  function towns() {
    var by = TOWNS.slice().sort(function (a, b) { return flat([a[1], a[2]]) - flat([b[1], b[2]]); }), use = [];
    [[1, 5], [2, 3], [3, 4], [4, 3], [5, 2]].forEach(function (k) { by.filter(function (t) { return t[3] >= k[0]; }).slice(0, k[1]).forEach(function (t) { if (use.indexOf(t) < 0) use.push(t); }); });
    var own = d.town && TOWNS.concat(SMALL).filter(function (t) { return t[0].toLowerCase().replace(/[^a-z]+/g, '-') === d.town.toLowerCase().replace(/[^a-z]+/g, '-'); })[0];
    return (own ? [own] : []).concat(use.filter(function (t) { return t !== own; })).map(function (t) { return { name: t[0], at: [t[1], t[2]], sub: '', kind: t[3] || 0, own: t === own ? 1 : 0 }; });
  }
  function airports() {
    var by = AIR.slice(0, -1).sort(function (a, b) { return flat([a[1], a[2]]) - flat([b[1], b[2]]); }).slice(0, 2);
    return by.concat(AIR.slice(-1)).map(function (t) { return { name: t[0], at: [t[1], t[2]], sub: '', away: 1 }; });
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
  function line(p, first, list) {
    var b = mk('button', 'isg-amap__row' + (first ? ' is-first' : ''), list), l = mk('span', '', b), r = mk('span', '', b); b.type = 'button';
    mk('b', '', l, p.name); if (p.sub) mk('i', '', l, p.sub);
    if (p.route) { mk('b', 'isg-amap__min', r, time(p.route.duration)); mk('i', '', r, miles(p.route.distance)); }
    p.row = b; b.addEventListener('click', function () { pick(p); });
  }
  function note(s, list) { list.innerHTML = ''; mk('p', '', list, s); }
  /* groups: [heading, places] */
  function draw(list, i, groups, none) {
    var all = [].concat.apply([], groups.map(function (g) { return g[1]; }));
    if (!all.length) note(none, list);
    else {
      list.classList.toggle('is-short', i === 0); list.innerHTML = '';
      groups.forEach(function (g) { if (!g[1].length) return; mk('h4', KINDS[i] && KINDS[i][0] === g[0] ? 'is-same' : '', list, g[0]); g[1].forEach(function (p, n) { line(p, !n, list); }); });
      mk('p', 'isg-amap__src', list, i === 1 ? 'Wisconsin Department of Public Instruction. Confirm the assigned school with the district.' : 'Places and drive times: Mapbox.');
    }
    return all;
  }
  function mark(i) { now = i; keys.forEach(function (q) { q[1].classList.toggle('is-on', q[0] === i); q[1].setAttribute('aria-pressed', q[0] === i); }); }
  /* what a tab holds: its groups, and what to say when there are none */
  function gather(i) {
    var k = KINDS[i];
    /* only what no other tab shows, short enough never to scroll (Alex 2026-12-23) */
    if (i === 0) return Promise.all([timed(towns()).then(townsFor), timed(airports())]).then(function (q) {
      return [q[0].some(function (p) { return p.route; }) ? [['Towns', q[0]], ['Airports with airline flights', q[1]]] : [], 'Drive times could not be loaded.'];
    });
    if (i === 1) return schools().then(function (s) { return timed(s.list).then(function (L) { return [[[s.ds.map(function (x) { return x.DISTRICT; }).join(' and ') + ' School District', L]], 'No schools found.']; }); }).catch(function () { return [[], 'Schools could not be loaded.']; });
    if (k[0] === 'Hardware') return Promise.all([stores().then(function (L) { return timed(L.slice(0, 4)); }).catch(function () { return null; }), bigStores()]).then(function (q) { if (!q[0] && !q[1].length) return [[], 'This list could not be loaded.']; return [[['Hardware', q[0] || []], ['Large home stores', q[1]]], 'None within a two hour drive.']; });
    return places(k).then(function (L) { return timed(L.slice(0, 6)); }).then(function (L) { return [[[k[0], L]], 'None within ' + k[2] + ' miles.']; }).catch(function () { return [[], 'This list could not be loaded.']; });
  }
  function choose(i) {
    if (!wide) return turnTo(i);
    ui.find.value = ui.find.last = ''; panelList(i, gather(i));
  }
  function panelList(i, job) {
    var t = ++turn; mark(i); shown = []; paint(true); note('Loading', ui.list); ui.list.scrollTop = 0;
    job.then(function (q) { if (t !== turn) return; if (none(i, q)) return drop(i); shown = draw(ui.list, i, q[0], q[1]); paint(); });
  }

  /* ---- the swiped pages ---- */
  function turnTo(i, swiped) {
    mark(i); pages.forEach(function (P, j) { P.el.inert = i !== j; });
    if (!swiped) { var x = at(i) * step(); side.scrollTo({ left: x, behavior: calmMotion || Math.abs(x - side.scrollLeft) > step() * 1.5 ? 'auto' : 'smooth' }); }
    if (!swiped) follow(at(i), calmMotion ? 'auto' : 'smooth');
    shown = pages[i].shown; paint(!shown.length); load(i);
  }
  /* the names move with the finger, and the dots say where it is */
  function follow(v, how) {
    var L = kinds(), n = Math.floor(v), t = v - n, a = bar.children[L[n]], b = bar.children[L[Math.min(n + 1, L.length - 1)]], near = L[Math.round(v)]; if (!a) return;
    var mid = function (e) { return e.offsetLeft + e.offsetWidth / 2; }; bar.scrollTo({ left: mid(a) + (mid(b) - mid(a)) * t - bar.clientWidth / 2, behavior: how || 'auto' });
    [].forEach.call(dots.children, function (e, j) { e.classList.toggle('is-on', j === near); });
    if (!how) keys.forEach(function (q) { if (bar.contains(q[1])) q[1].classList.toggle('is-on', q[0] === near); });
  }
  function load(i, job) {
    var P = pages[i]; if (!P || (P.state && !job)) return; var t = P.turn = (P.turn || 0) + 1; P.state = 1; P.shown = []; note('Loading', P.list);
    (job || gather(i)).then(function (q) { if (t !== P.turn) return; if (none(i, q)) return drop(i); P.state = q[0].length ? 2 : 0; P.shown = draw(P.list, i, q[0], q[1]); if (!wide && now === i) { shown = P.shown; paint(); } });
  }
  KINDS.forEach(function (k, i) { var e = mk('div', 'isg-areapage', side); if (!i) finder(e, function (q) { load(0, q ? find(q) : gather(0)); }); pages.push({ el: e, list: mk('div', 'isg-amap__list', e), shown: [], state: 0 }); });
  /* the page the thumb came to rest on is the one the map shows; its neighbors are filled as soon as a finger lands */
  var rest = 0;
  side.addEventListener('scroll', function () { if (!wide && side.clientWidth) follow(Math.max(0, Math.min(kinds().length - 1, side.scrollLeft / step()))); clearTimeout(rest); rest = setTimeout(function () { if (wide || !side.clientWidth) return; var i = kinds()[Math.round(side.scrollLeft / step())]; if (i !== now && pages[i]) turnTo(i, true); }, 90); }, { passive: true });
  side.addEventListener('click', function (e) { if (e.target === side) var L = kinds(); choose(L[Math.max(0, Math.min(L.length - 1, at(now) + (e.clientX > innerWidth / 2 ? 1 : -1)))]); });
  side.addEventListener('touchstart', function () { var L = kinds(), n = at(now); load(L[n + 1]); load(L[n - 1]); }, { passive: true });
  /* a turned phone keeps its page */
  var turned = 0, was = innerWidth; window.addEventListener('resize', function () { if (innerWidth === was) return; was = innerWidth; clearTimeout(turned); turned = setTimeout(fit, 200); });
  function fit() { if (wide || !shell.isConnected) return; side.scrollLeft = at(now) * step(); follow(at(now)); if (map) map.resize(); }

  /* any place, store or address, nearest drive first */
  function find(q) {
    return get('search/searchbox/v1/forward?q=' + encodeURIComponent(q) + '&proximity=' + home.map(function (v) { return v.toFixed(4); }).join(',') + '&limit=8&country=us&types=poi,address,place&language=en').then(function (j) {
      var had = {};
      return timed((j.features || []).filter(function (f) { var p = f.properties, id = p.name + '|' + (p.address || ''); if (had[id] || NEVER.test(p.name + ' ' + (p.poi_category || []).slice(0, 1)) || flat(f.geometry.coordinates) > 200) return false; had[id] = 1; return true; }).slice(0, 6)
        .map(function (f) { var p = f.properties; return { name: p.name, at: f.geometry.coordinates, sub: [p.address !== p.name && calm(p.address), (p.place_formatted || '').split(',')[0]].filter(function (s) { return s && !/[0-9]{5}/.test(s); }).join(', ') }; }));
    }).then(function (L) { return [[['Results', L]], 'Nothing found within 200 miles.']; }).catch(function () { return [[], 'The search could not be loaded.']; });
  }
  /* the search field; run gets the words, or nothing once the field is emptied */
  function finder(parent, run) {
    var form = mk('form', 'isg-amap__find', parent), f = mk('input', '', form), wait = 0; f.type = 'search'; f.placeholder = 'Search places near here'; f.setAttribute('aria-label', 'Search places near ' + d.name); f.autocomplete = 'off'; f.last = '';
    function go() { clearTimeout(wait); var q = f.value.trim(); if (q === f.last || (q && q.length < 3)) return; f.last = q; run(q); }
    form.addEventListener('submit', function (e) { e.preventDefault(); go(); }); f.addEventListener('input', function () { clearTimeout(wait); wait = setTimeout(go, 700); });
    return f;
  }

  /* ---- the map ---- */
  function pt(p, props) { return { type: 'Feature', geometry: { type: 'Point', coordinates: p }, properties: props || {} }; }
  function way(p) { return { type: 'Feature', geometry: p.route.geometry, properties: {} }; }
  function set(id, f) { map.getSource(id).setData({ type: 'FeatureCollection', features: f }); }
  /* the picked place's dot is amber like its route, the others stay blue (Alex 2026-12-25: "make the selected destination point amber as well. all others remain blue") */
  function dotsOn(on) { set('isg-area-pts', shown.map(function (p, i) { return pt(p.at, { i: i, on: p === on, name: p.name + (p.route ? String.fromCharCode(10) + time(p.route.duration) : '') }); })); }
  function pick(p) {
    shown.forEach(function (q) { if (q.row) q.row.classList.toggle('is-on', q === p); });
    if (!map) return; dotsOn(p); if (!p.route) return; set('isg-area-way', [way(p)]); frame([p]);
  }
  var seen = [];
  function frame(L) {
    seen = L;
    var b = new mapboxgl.LngLatBounds(home, home); if (d.water && L.length !== 1) d.water.box.forEach(function (p) { b.extend(p); }); L.forEach(function (p) { b.extend(p.at); if (L.length === 1 && p.route) p.route.geometry.coordinates.forEach(function (q) { b.extend(q); }); });
    var small = el.clientWidth < 500; map.fitBounds(b, { padding: !wide ? { top: 56, bottom: 34, left: 60, right: 90 } : small ? { top: 34, bottom: 90, left: 60, right: 90 } : wide ? { top: 60, bottom: 60, left: 90, right: 120 } : { top: 45, bottom: 75, left: 80, right: 110 }, maxZoom: 14, duration: calmMotion || (wide ? d.veiled && d.veiled() : !shell.classList.contains('is-in')) ? 0 : 700 });
  }
  function paint(still) {
    if (!map) return;
    set('isg-area-way', shown.filter(function (p) { return wide && p.route && (now === 0 || p.far); }).map(way));
    dotsOn();
    /* a phone opens on the towns, with no roads drawn; a tap on a row or a dot draws its own way there. Everything at once was "hard to look at" (Alex 2026-12-23) */
    var near = wide ? shown : shown.filter(function (p) { return !p.away && !p.far; });
    if (!still && shown.length) { frame(near.length ? near : shown); if (wide ? d.drawn : drawn) { map.once('idle', wide ? d.drawn : drawn); map.triggerRepaint(); } }
  }
  function pin() {
    var c = document.createElement('canvas'), k = 3 * 1.25, g; c.width = Math.round(28 * k); c.height = Math.round(38 * k); g = c.getContext('2d');
    g.setTransform(k, 0, 0, k, 14 * k, 38 * k); g.fillStyle = '#506caa'; g.fill(new Path2D('M0 0L-10.1 -18.8A11.5 11.5 0 1 1 10.1 -18.8Z'));
    g.beginPath(); g.arc(0, -24.3, 5, 0, 7); g.fillStyle = '#fff'; g.fill(); return g.getImageData(0, 0, c.width, c.height);
  }
  /* a lake page: the pin already carries the lake's name, so the background map does not write it again; a very large lake gets its true shape (homes.js, water) */
  function lake(m) {
    /* the lake's name comes from several places: our own lake names, the background map's, and its nature areas (the Chippewa Flowage is one of those too) */
    m.getStyle().layers.filter(function (l) { return l.type === 'symbol' && (/^our-.*lake-name$/.test(l.id) || /^(natural|poi)_label$/.test(l['source-layer'] || '')); }).forEach(function (l) {
      var id = l.id, f = m.getFilter(id), not = ['!', ['in', ['get', 'name'], ['literal', d.water.names.concat(d.name)]]]; m.setFilter(id, f ? ['all', f, not] : not);
    });
    (function go(n) {
      var g = d.water.shape(); if (!g) { if (n) setTimeout(function () { go(n - 1); }, 500); return; }
      var under = m.getLayer('road-path') ? 'road-path' : (m.getStyle().layers.filter(function (l) { return /^road|^isg-area/.test(l.id) || l.type === 'symbol'; })[0] || {}).id;
      m.addSource('isg-area-lake', { type: 'geojson', data: g, tolerance: .2 });
      [['g', 'fill', { 'fill-color': '#fff', 'fill-antialias': false }], ['r', 'line', { 'line-color': '#9fb0c4', 'line-width': 1.2 }], ['w', 'fill', { 'fill-color': '#0c0f24' }], ['s', 'fill', { 'fill-color': '#0c0f24' }, 10.4]].forEach(function (q) {
        /* closer in, the background map's own water is the finer one; much farther out the lake is a dot either way */
        m.addLayer({ id: 'isg-area-lake-' + q[0], type: q[1], source: 'isg-area-lake', minzoom: q[3] || 8.4, maxzoom: 11.6, filter: ['==', ['get', 'k'], q[0]], paint: q[2] }, under);
      });
    })(20);
  }
  function layers(m) {
    if (m.getSource('isg-area-pts')) return;
    var font = ['Open Sans Regular', 'Arial Unicode MS Regular'];
    (m.getStyle().layers || []).some(function (l) { var f = l.layout && l.layout['text-font']; if (Array.isArray(f) && typeof f[0] === 'string' && f[0] !== 'literal') { font = f; return true; } return false; });
    if (d.water) lake(m);
    var none = { type: 'geojson', data: { type: 'FeatureCollection', features: [] } };
    m.addSource('isg-area-way', none); m.addSource('isg-area-pts', none); m.addSource('isg-area-home', { type: 'geojson', data: pt(home, { name: d.name }) });
    /* the drive lies on the roads and lakes and under every name and highway sign (the first of them in the background map, whose slots stand between the signs and the names: Alex 2026-12-25, "dont lets the routes cover up highway indicia"); amber, as blue is lost among the navy lakes (Alex 2026-12-25: "either brand blue or amber depending on visibility against the white") */
    var L = m.getStyle().layers, under = (L.filter(function (l) { return l.type === 'symbol'; })[0] || {}).id;
    m.addLayer({ id: 'isg-area-case', type: 'line', source: 'isg-area-way', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#fff', 'line-width': 6 } }, under);
    m.addLayer({ id: 'isg-area-way', type: 'line', source: 'isg-area-way', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#EF9F27', 'line-width': 3 } }, under);
    /* dots are brand blue, solid, no outline: never navy or white (Alex 2026-12-22). The community is the pin from
       the lake maps, never a dot (Alex: "the subject property and map items need to have different icons"), and its name wins any clash */
    m.addLayer({ id: 'isg-area-pts', type: 'circle', source: 'isg-area-pts', layout: { 'circle-sort-key': ['case', ['get', 'on'], 1, 0] }, paint: { 'circle-radius': 8, 'circle-color': ['case', ['get', 'on'], '#EF9F27', '#506caa'] } });
    if (!m.hasImage('isg-area-pin')) m.addImage('isg-area-pin', pin(), { pixelRatio: 3 });
    [['isg-area-names', 'isg-area-pts'], ['isg-area-homename', 'isg-area-home']].forEach(function (q) {
      var own = q[1] === 'isg-area-home';
      m.addLayer({ id: q[0], type: 'symbol', source: q[1], layout: Object.assign(own ? { 'icon-image': 'isg-area-pin', 'icon-anchor': 'bottom', 'icon-allow-overlap': true, 'text-optional': true } : {}, { 'text-field': ['get', 'name'], 'text-font': font, 'text-size': 13, 'text-variable-anchor': own ? ['left', 'right', 'top'] : ['left', 'right', 'top', 'bottom'], 'text-radial-offset': own ? 1.4 : 1, 'text-justify': 'auto', 'text-max-width': m.getContainer().clientWidth < 600 ? 8 : 11 }), paint: { 'text-color': '#0C0F24', 'text-halo-color': '#fff', 'text-halo-width': 2 } });
    });
    ['isg-area-pts', 'isg-area-names'].forEach(function (id) {
      m.on('click', id, function (e) { var p = e.features[0] && shown[e.features[0].properties.i]; if (!p) return; pick(p); var w = wide ? ui.list : pages[now].el; if (p.row) w.scrollTop += p.row.getBoundingClientRect().top - w.getBoundingClientRect().top - 60; });
      m.on('mouseenter', id, function () { m.getCanvas().style.cursor = 'pointer'; }); m.on('mouseleave', id, function () { m.getCanvas().style.cursor = ''; });
    });
  }
  function full() {
    if (!window.mapboxgl || !window.ISG || !ISG.MAP_STYLE) return null; mapboxgl.accessToken = token;
    var m = new mapboxgl.Map({ container: wide ? ui.map : board, style: ISG.MAP_STYLE, center: home, zoom: 9, projection: 'mercator', cooperativeGestures: wide, pitchWithRotate: false, dragRotate: false, touchPitch: false });
    if (wide) m.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'bottom-right');
    else { m.touchZoomRotate.disableRotation(); m.on('moveend', function (e) { if (moved && !wide) moved(!!e.originalEvent || strayed && !e.isgFit); strayed = !!e.originalEvent; }); }
    return m;
  }
  /* ---- a phone: in a full screen frame. on(b): the visitor has moved the map ---- */
  var moved = null, strayed = false, slow = 0;
  function drawn() { clearTimeout(slow); if (wide || !shell.isConnected || shell.classList.contains('is-in')) return; shell.classList.add('is-in'); }
  function into(stage, on) {
    wide = false; moved = on; strayed = false; shell.classList.remove('is-in', 'is-going'); stage.appendChild(shell); shell.offsetWidth; shell.classList.add('is-here'); ready(); fit();
    /* it shows once its places are on it, or after a while without them */
    clearTimeout(slow); slow = setTimeout(drawn, 1600); if (map && seen.length) { map.once('idle', drawn); map.triggerRepaint(); }
  }
  function hide(ms) { shell.style.setProperty('--fade', ms + 'ms'); shell.classList.add('is-going'); }
  function out() { shell.remove(); shell.classList.remove('is-in', 'is-here', 'is-going'); moved = null; }
  function ready() {
    /* a layer can only be added once the style is in; asking the map whether it is ready also says no while tiles load */
    var id = wide ? 'full' : 'own', tries = 0; map = null;
    (function go() {
      if (id !== (wide ? 'full' : 'own')) return;
      try { if (!maps[id]) maps[id] = full(); if (!maps[id]) throw 0; layers(maps[id]); } catch (e) { if (++tries < 80) setTimeout(go, 150); return; }
      map = maps[id]; el = map.getContainer(); map.resize(); paint();
    })();
    /* each size keeps lists of its own, so a turned tablet fills the one it now shows */
    if (now < 0 || mode !== id) choose(Math.max(now, 0)); mode = id; sweep();
  }

  /* ---- opening across the row, and closing ---- */
  function panel() {
    ui = { box: mk('div', 'isg-amap' + (d.tabs ? ' is-steady' : ''), row) }; ui.box.setAttribute('role', 'region'); ui.box.setAttribute('aria-label', 'Area map of ' + d.name);
    var top = mk('div', 'isg-amap__top', ui.box); ui.x = mk('button', 'isg-amap__x', top); ui.x.type = 'button'; ui.x.setAttribute('aria-label', 'Close the area map');
    ui.x.innerHTML = '<svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true"><path d="M1.5 1.5L16.5 16.5M16.5 1.5L1.5 16.5" stroke="currentColor" stroke-width="2"/></svg>'; ui.x.addEventListener('click', close);
    choices(mk('div', 'isg-amap__bar', top));
    var pane = mk('div', 'isg-amap__side', ui.box); ui.find = finder(pane, function (q) { if (q) panelList(-2, find(q)); else if (now === -2) choose(0); });
    ui.list = mk('div', 'isg-amap__list', pane); ui.list.setAttribute('aria-live', 'polite'); ui.map = mk('div', '', mk('div', 'isg-amap__map', ui.box));
    ui.box.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }
  /* it grows out of the map's own place, and goes back into it */
  function seat() { var a = row.getBoundingClientRect(), b = hm.getBoundingClientRect(), h = ui.box.offsetHeight; return 'inset(' + [b.top - a.top, a.right - b.right, a.top + h - b.bottom, b.left - a.left].map(function (v) { return Math.max(0, Math.round(v)) + 'px'; }).join(' ') + ')'; }
  /* a row shorter than the panel grows with it, and the page below rides down and up instead of hopping; the panel keeps its full height meanwhile, so its map is sized once */
  var rise = 0, held = 0, EASE = 'min-height .56s cubic-bezier(.45,.05,.1,1)';
  function hold(yes) { ui.box.style.height = yes && rise ? row.clientHeight + 'px' : ''; ui.box.style.bottom = yes && rise ? 'auto' : ''; }
  /* large: the height of the page's own map when that is open across the top already; the panel then starts as tall as that and takes over from it */
  var unfold = 0;
  function open(large) {
    if (!ui) panel(); wide = true; if (getComputedStyle(row).position === 'static') row.style.position = 'relative';
    /* where the page has its own two map buttons, they stay where they are: the names share their line and the map starts where the page's map starts */
    if (d.tabs) { var t = Math.round(hm.getBoundingClientRect().top - row.getBoundingClientRect().top) + (d.inset || 0); ui.box.style.setProperty('--top', (t >= 28 && t <= 70 ? t : 56) + 'px'); ui.box.style.setProperty('--keep', d.tabs.offsetWidth + 28 + 'px'); }
    var kid = hm; while (kid.parentElement && kid.parentElement !== row) kid = kid.parentElement; if (row.clientHeight - kid.offsetHeight < 2) row.style.justifyContent = 'flex-start'; /* the row centers its content: without this a short opening hops down when the row grows */
    if (d.ground) ui.box.style.setProperty('--ground', d.ground);
    row.style.transition = 'none'; row.style.minHeight = ''; var low = row.offsetHeight; row.style.minHeight = '600px'; rise = d.grow && !calmMotion ? Math.max(0, row.offsetHeight - low) : 0;
    var midway = ui.box.classList.contains('is-on'); ui.box.classList.add('is-on'); hold(true);
    if (!midway) { ui.box.style.transition = 'none'; ui.box.style.clipPath = large ? 'inset(0px 0px ' + Math.max(0, Math.round(ui.box.offsetHeight - large)) + 'px -20px)' : seat(); ui.box.offsetWidth; ui.box.style.transition = ''; }
    if (rise && !midway) { row.style.minHeight = 600 - rise + 'px'; row.offsetHeight; row.style.transition = EASE; row.style.minHeight = '600px'; clearTimeout(held); held = setTimeout(function () { if (wide) hold(false); }, 600); }
    clearTimeout(unfold); unfold = setTimeout(function () { if (!wide) return; ui.box.style.clipPath = 'inset(0px 0px 0px -20px)'; ui.box.classList.add('is-open'); }, midway ? 0 : d.fade || 0); ready(); ui.x.focus({ preventScroll: true });
  }
  function close(now) {
    if (!wide) return; wide = false; map = null; clearTimeout(unfold); var quick = calmMotion || now === true, wait = d.tabs && !quick ? 160 : 0; ui.box.classList.remove('is-open'); back();
    /* with the page's own buttons the area map fades to the plain ground first, then the plain panel draws in */
    function shrink() { if (wide) return; if (rise && !quick) { hold(true); ui.box.style.clipPath = seat(); row.style.transition = EASE; row.style.minHeight = 600 - rise + 'px'; } else ui.box.style.clipPath = seat(); } if (wait) setTimeout(shrink, wait); else shrink();
    /* the page's own map stands over the panel's last few pixels, so it can start to come back while they settle */
    if (d.near && !quick) setTimeout(function () { if (!wide) d.near(); }, wait + 400);
    setTimeout(function () { if (wide) return; ui.box.classList.remove('is-on'); row.style.transition = row.style.minHeight = row.style.justifyContent = ''; hold(false); if (d.gone) d.gone(); }, quick ? 0 : wait + 580);
  }
  var big = matchMedia('(min-width: 992px)'); (big.addEventListener ? big.addEventListener('change', flip) : big.addListener(flip));
  function flip() { if (wide && !big.matches) close(true); }
  return {
    /* a computer: across the row, over the text */
    open: function (large) { open(large); },
    into: into, hide: hide, out: out, reset: function () { if (map && seen.length) { if (moved) moved(false); strayed = false; frame(seen); } },
    close: function () { close(); }
  };
}
/* The one switch between a page's own map and its Area Map, for lake and subdivision pages alike, so change the look and timing here and nowhere else.
   On a computer (Alex 2026-12-24: "can we begin by fading to or from eeeeee so the map element doesnt hand out off to the side while the rest shirinks and grows?"):
   the open map first fades to its plain ground, the plain sheet then grows or shrinks by itself, and the other map fades in as the sheet settles. The steps run into
   each other with no pause between them, and the page's words step out before the sheet passes over them. No map is in view while a size visibly changes. On a phone the Area Map only exists full screen.
   The two words never move; one line glides from word to word.
   o: hm the map's box, row the row it opens across, tabs and on the two words, area what isgAreaMap needs, and what differs by page:
   face (the element whose contents are the page's map; it carries the ground color itself), large (gives the page's map grown over the top, once there is one: see isgLakeBig),
   ground (the color the page's map stands on), grow (ease the page below down when the row is short), title (the place, for the full screen bar),
   full (a phone: opens the Area Map inside the page's own full screen map; false when that is not ready), page (a phone: opens that map from the Area Map's own full screen; false while it is not ready) */
/* the shared top bar (src/map-bar), fetched from beside this file the first time a phone needs it */
var isgBarFrom = (document.currentScript && document.currentScript.src) || '';
function isgBarFile() {
  if (window.isgMapBar || document.getElementById('isg-lbbar')) return;
  var f = document.createElement('script'); f.id = 'isg-lbbar'; f.async = true; f.src = isgBarFrom.replace(/[^/]*$/, 'isg-mapbar-0434895f.js'); document.head.appendChild(f);
}
/* THE SMALL MAP ON A PHONE only opens the full screen one: a finger anywhere on it, prices and lakes too, so the page's words "Tap for full screen" are true
   (Alex 2026-12-25: "on the lake page it says pinch to zoom. Bad, it should only say tap for full screen"). A mouse on a computer keeps every link.
   el: the small map; can(): it stands on the page and can open; go(): open it. The buttons on the map stay buttons */
function isgWholeTap(el, can, go) {
  var finger = matchMedia('(hover: none)').matches;
  function mine(e) { return e.target.closest && el.contains(e.target) && !e.target.closest('button') && can(); }
  window.addEventListener('pointerdown', function (e) { finger = e.pointerType !== 'mouse' || matchMedia('(hover: none)').matches; }, true);
  ['pointerdown', 'pointerup', 'pointerover', 'pointerenter', 'mouseover', 'mouseenter', 'mousedown', 'mouseup', 'click'].forEach(function (n) {
    window.addEventListener(n, function (e) {
      if (!finger || !mine(e)) return; e.stopPropagation(); if (n === 'mousedown' || n === 'click') e.preventDefault();
      if (n === 'click') { isgNoPrompt(el); go(); }
    }, true);
  });
}
/* the page's prompt (isg-pinch) does not come along into the full screen map */
function isgNoPrompt(el) { [].forEach.call(el.querySelectorAll('.isg-pinch'), function (p) { p.remove(); }); }
function isgMapSwitch(o) {
  var hm = o.hm, row = o.row, tabs = o.tabs, on = o.on, big = matchMedia('(min-width: 992px)'), turn = 0, since = 0, ripe = null, me = {};
  function mark(i) { [].forEach.call(on, function (b, j) { b.classList.toggle('is-on', i === j); b.setAttribute('aria-pressed', i === j); }); slide(); }
  function slide() { var b = tabs.querySelector('.is-on') || on[0]; if (!b.offsetWidth) return; tabs.style.setProperty('--x', b.offsetLeft + 'px'); tabs.style.setProperty('--w', b.offsetWidth + 'px'); tabs.classList.add('is-slide'); }
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, face = o.face || hm, FADE = calm ? 0 : 160, GROW = calm ? 0 : 560, NEAR = calm ? 0 : 400, late = 0, large = null, back = -1;
  function swap(out) { hm.classList.toggle('is-thin', out); row.classList.toggle('is-area', out); }
  /* everything else that stands in the row */
  function words(out) {
    for (var n = hm; n && n !== row; n = n.parentElement) [].forEach.call(n.parentElement.children, function (k) {
      if (k === n || k.contains(tabs) || k.localName === 'style' || /(^| )isg-(amap|lb)/.test(k.className)) return;
      k.classList.add('isg-mwords'); k.classList.toggle('is-out', out);
    });
  }
  function thin(t) { if (t === turn) swap(true); }
  function flat(yes) { face.classList.add('isg-mease'); face.classList.toggle('isg-mflat', yes); }
  function veil() { var t = ++turn; clearTimeout(late); since = Date.now(); ripe = null; swap(false); hm.classList.remove('is-back'); hm.classList.add('is-veil'); tabs.classList.add('is-over'); setTimeout(function () { thin(t); }, 1600); }
  function drawn() { if (ripe === turn || !hm.classList.contains('is-veil')) return; var t = ripe = turn; setTimeout(function () { thin(t); }, Math.max(0, (FADE + NEAR) - (Date.now() - since))); }
  function bare() { turn++; words(false); swap(false); hm.classList.remove('is-veil', 'is-back', 'is-gone'); face.classList.remove('isg-mease', 'isg-mflat'); tabs.classList.remove('is-over'); }
  /* the panel is back on the map's own place, plain on plain: the page's map takes over there and fades in */
  function home() {
    if (back === turn) return;
    if (!hm.classList.contains('is-gone') && !face.classList.contains('isg-mflat')) return bare();
    var t = back = ++turn; hm.classList.remove('is-gone'); face.offsetWidth; flat(false); late = setTimeout(function () { if (t === turn) bare(); }, calm ? 0 : 420);
  }
  var area = isgAreaMap(hm, Object.assign({ tabs: tabs, ground: o.ground, grow: o.grow, drawn: drawn, gone: home, fade: FADE, veiled: function () { return hm.classList.contains('is-veil') && !hm.classList.contains('is-thin'); } }, o.area, { near: home /* last: a community's own data also has a "near", its neighbors' lots */ }),
    function () { turn++; if (large) large.finish(); swap(false); words(false); mark(0); on[0].focus({ preventScroll: true }); });
  on[1].addEventListener('click', function (e) {
    /* on a computer it opens across the row; on a phone it is always full screen (Alex 2026-12-25), in the page's own full screen map where that is ready (o.full), else in one of its own */
    if (big.matches) {
      e.stopImmediatePropagation(); if (on[1].classList.contains('is-on')) return; veil(); flat(true); words(true); mark(1);
      var t = turn, tall = (large = o.large && o.large()) && large.open();
      area.open(tall);
      if (tall) large.leave(FADE, GROW, function () { if (t === turn) hm.classList.add('is-gone'); });
      else setTimeout(function () { if (t === turn) hm.classList.add('is-gone'); }, FADE + 70);
    }
    else { e.stopImmediatePropagation(); if (!o.full || !o.full()) alone(); }
  }, true);
  on[0].addEventListener('click', function () { area.close(); });
  /* the Area Map in a full screen of its own */
  var layer = null, said = false;
  function alone() {
    if (layer) return; if (!window.isgMapBar) { isgBarFile(); if (!alone.n) alone.n = 100; if (--alone.n) setTimeout(alone, 60); return; } alone.n = 0;
    layer = document.createElement('div'); layer.className = 'isg-sec isg-areafull'; layer.setAttribute('role', 'dialog'); layer.setAttribute('aria-label', 'Area map of ' + o.title);
    document.body.appendChild(layer); var stage = document.createElement('div'); stage.className = 'isg-areafull__map';
    var bar = window.isgMapBar(layer, { title: o.title, reset: area.reset, close: function () { shut(); }, cur: 'area', modes: [['page', on[0].textContent.trim()], ['area', on[1].textContent.trim()]],
      go: function (k) { if (k === 'page') { shut(); if (o.page) onward(); } } });
    layer.appendChild(stage); document.documentElement.classList.add('isg-mapfs'); history.pushState({ isgMap: 1 }, ''); said = true;
    layer.addEventListener('touchmove', function (e) { if (e.cancelable && !e.target.closest('.isg-areafs')) e.preventDefault(); }, { passive: false });
    area.into(stage, function (b) { bar.moved(b); }); if (!calm) layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease' });
  }
  /* on to the page's own map, full screen too: once this one's step back is done, or that step would close the new one; the map may still be getting ready */
  function onward() {
    var n = 0, off = false; function go() { if (off) return; off = true; window.removeEventListener('popstate', go); setTimeout(look, 0); }
    function look() { if (layer || big.matches || o.page() || n++ > 40) return; setTimeout(look, 100); }
    window.addEventListener('popstate', go); setTimeout(go, 350);
  }
  function shut() {
    if (!layer) return; var l = layer; layer = null; if (said) { said = false; history.back(); }
    document.documentElement.classList.remove('isg-mapfs'); l.style.pointerEvents = 'none'; function end() { if (!layer) area.out(); l.remove(); }
    if (calm) return end(); l.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease', fill: 'both' }); setTimeout(end, 270);
  }
  window.addEventListener('popstate', function () { if (layer) { said = false; shut(); } }); big.addEventListener('change', function () { shut(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });
  slide(); if (window.ResizeObserver) new ResizeObserver(slide).observe(tabs);
  me.slide = slide; me.mark = mark; me.area = area; return me;
}
/* Subdivision lots, full screen: in place on a computer, the whole screen on a phone or tablet (Alex 2026-12-25: "let all clickable maps go fullscreen like this";
   "The rules for a community and the rules for a lake map should be basically identical when it comes to their display"). The page's own lot map is moved
   into the large frame and back: src/map-bar holds the frame, its motion, the corner button and the top line. As on the lake maps the homes and their filters
   (src/list-controls) stand on the large lot map, never on the Area Map, and on a phone the Area Map takes the lot map's place under the same bar.
   store: the homes, null for a place with no search of its own; A: the page's Area Map (area-map.js). Gives back { area() } for a press on Area Map on a phone's page */
function isgCommunityFull(host, hm, map, d, tabs, store, A) {
  var K = window.isgMapDesk, box = null, st = null, spot = null, bar = null, lists = null, face = 'lots', ground = null, flip = 0, FADE = 160, me = { area: function () { return false; }, lots: function () { return false; } }, hand = null;
  function set() { K = window.isgMapDesk; if (host.querySelector('.isg-mgo')) return; hand = phones(); K.button(host, 'Full screen', function () { if (K.can()) grow(); else hand.open(); }); me.area = function () { return !K.can() && hand.open(true); }; me.lots = function () { return !K.can() && hand.open(); }; }
  function calm() { return matchMedia('(prefers-reduced-motion: reduce)').matches || !document.body.animate; }
  /* what both large maps put away on leaving */
  function small() { flip++; if (face === 'area') A.out(); face = 'lots'; ground = lists = null; if (store) store.changed = function () {}; map.large(null); }
  function home() {
    if (!box) return; small();
    box.removeEventListener('wheel', wheel); spot.replaceWith(host); map.pick(null); map.size(); map.sift(); box.remove(); box = spot = st = null;
    window.removeEventListener('popstate', bye); window.removeEventListener('resize', fit); document.removeEventListener('keydown', key);
  }
  function bye() { if (box) K.leave(box, home); }
  function close() { if (!box) return; if (history.state && history.state.isgMap) { history.back(); setTimeout(bye, 250); } else bye(); }
  function key(e) { if (e.key === 'Escape') close(); }
  function fit() { if (box && !K.fit(box)) { home(); K.drop(); } else if (box) room(); }
  function room() { if (st) st.style.setProperty('--lc-room', st.clientHeight + 'px'); }
  function wheel(e) { if (e.target.closest('.isg-cm__card,.isg-lc,.isg-areafs')) return; e.preventDefault(); var r = host.getBoundingClientRect(), n = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1); map.zoom(Math.exp(-Math.max(-240, Math.min(240, n)) * (e.ctrlKey ? .01 : .0022)), e.clientX - r.left, e.clientY - r.top); }
  /* the homes and their filters, along the bottom on a phone, in the lower left corner on a computer */
  function controls(phone) {
    if (!store) return;
    lists = isgListControls(phone ? box : st, store, { desk: !phone, name: d.name, pick: function (l) { map.find(l); }, moved: function () { map.shut(); } });
    if (phone) st.style.bottom = 'calc(env(safe-area-inset-bottom,0px) + ' + lists.el.offsetHeight + 'px)'; room();
    map.large({ pass: store.pass, light: function (l) { lists.light(l, true); }, corner: phone ? null : [300, 42], opened: function () { lists.close(); }, floor: function () { return host.clientHeight - (phone ? lists.high() : 0); }, left: function () { return !phone && lists.open() && host.clientWidth > 640 ? 300 : 0; } });
    store.changed = function () { if (box) map.sift(); };
  }
  /* the same fades as on the lake maps (src/depth/lake-big.js) */
  function fadeTo(e, v, ms) { var from = getComputedStyle(e).opacity; e.style.opacity = v; if (!calm() && ms) e.animate([{ opacity: from }, { opacity: v }], { duration: ms, easing: 'ease' }); }
  function toArea(now) {
    if (!box || face === 'area') return; var t = ++flip; face = 'area'; bar.mark('area', now); bar.moved(false); map.shut(); if (lists) { lists.close(); lists.el.inert = true; }
    if (!ground) { ground = document.createElement('div'); ground.className = 'isg-lbfs__area'; ground.style.top = bar.el.offsetHeight + 'px'; ground.style.opacity = 0; box.appendChild(ground); }
    fadeTo(ground, 1, now ? 0 : FADE); setTimeout(function () { if (t === flip && box) A.into(ground, function (b) { if (bar && face === 'area') bar.moved(b); }); }, now || calm() ? 0 : FADE);
  }
  function toLots() {
    if (!box || face !== 'area') return; var t = ++flip; face = 'lots'; bar.mark('lots'); bar.moved(true); if (lists) lists.el.inert = false; A.hide(calm() ? 0 : FADE);
    setTimeout(function () { if (t !== flip || !box) return; A.out(); fadeTo(ground, 0, 420); setTimeout(function () { if (t === flip && ground) { ground.remove(); ground = null; } }, calm() ? 0 : 430); }, calm() ? 0 : FADE);
  }
  /* on a computer the Area Map opens across the page's row instead */
  function across() { var step = history.state && history.state.isgMap; K.swap(box, function () { home(); tabs.querySelectorAll('button')[1].click(); return function () { return hm.classList.contains('is-thin'); }; }); if (step) history.back(); }
  function grow() {
    K.open({ names: true, host: hm, row: hm.closest('.cbl__row') || hm.parentNode, start: function () {
      box = document.createElement('div'); box.className = 'cmf isg-sec is-on is-alone'; document.body.appendChild(box); K.seat(box, close);
      bar = window.isgMapBar(box, { title: d.name, reset: function () { map.home(); }, close: close, modes: [['lots', 'Community Map'], ['area', 'Area Map']], cur: 'lots', go: function (w) { if (box && w === 'area') across(); } });
      st = document.createElement('div'); st.className = 'cmf__st'; box.appendChild(st); spot = document.createElement('div'); spot.className = 'isg-cmspot'; host.replaceWith(spot); st.appendChild(host);
      var zm = document.createElement('div'); zm.className = 'cmf__zm'; st.appendChild(zm);
      [['Zoom in', 'M12 5v14M5 12h14', 1.8], ['Zoom out', 'M5 12h14', 1 / 1.8]].forEach(function (q) { var b = document.createElement('button'); b.type = 'button'; b.title = q[0]; b.setAttribute('aria-label', q[0]); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + q[1] + '"/></svg>'; b.addEventListener('click', function () { map.zoom(q[2]); }); zm.appendChild(b); });
      controls(false); map.size(); map.sift(); bar.moved(true); box.addEventListener('wheel', wheel, { passive: false });
      history.pushState({ isgMap: 1 }, ''); window.addEventListener('popstate', bye); window.addEventListener('resize', fit); document.addEventListener('keydown', key);
    } });
  }

  /* PHONES AND TABLETS. The map grows from its place on the page to the whole screen in one glide and back, with the lake maps' own times (src/depth/lake-big.js).
     Built in "Speed up page loading site-wide"; the look of the box is src/map-bar. open(true) opens it with the Area Map in front, which simply fades in */
  function phones() {
    var LONG = 460, EASE = 'cubic-bezier(.3,.7,.2,1)', back = null, gap = null, was = null, busy = false, queued = false, step = false;
    /* where the drawing stands in its box: across, down, size */
    function pose() { var m = host.querySelector('.isg-cm__svg > g').transform.baseVal.consolidate().matrix; return [m.e, m.f, m.a]; }
    function rect() { var a = gap.getBoundingClientRect(), b = st.getBoundingClientRect(); return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height, W: b.width, H: b.height }; }
    /* the large drawing laid over the small one, and cut to the small one's box */
    function over(r) { var n = pose(), k = was.p[2] / n[2]; return { move: 'translate(' + (r.x + was.p[0] - n[0] * k).toFixed(2) + 'px,' + (r.y + was.p[1] - n[1] * k).toFixed(2) + 'px) scale(' + k.toFixed(5) + ')',
      cut: 'inset(' + [r.y, r.W - r.x - r.w, r.H - r.y - r.h, r.x].map(function (v) { return v.toFixed(1) + 'px'; }).join(' ') + ')' }; }
    function glide(out, then) {
      if (calm()) return then();
      busy = true; var o = over(rect()), far = out && Math.abs(was.p[2] / pose()[2] - 1) > .2, how = { duration: LONG, easing: EASE, fill: 'both' }, runs = [], end = false;
      function run(e, f, h) { if (e) runs.push(e.animate(out ? f.slice().reverse() : f, h || how)); }
      [].forEach.call(host.querySelectorAll('.isg-cm__svg, .isg-cm__pins'), function (e) { e.style.transformOrigin = '0 0'; e.style.overflow = 'visible'; run(e, [{ transform: o.move }, { transform: 'none' }]); });
      run(host, [{ clipPath: o.cut }, { clipPath: 'inset(0px 0px 0px 0px)' }]);
      run(back, [{ opacity: 0 }, { opacity: 1 }], { duration: out ? LONG : 260, easing: 'ease', fill: 'both' });
      if (lists) run(lists.el, [{ opacity: 0 }, { opacity: 1 }], { duration: out ? 160 : 260, easing: 'ease', fill: 'both' });
      /* (overflow: what a zoomed in map has off its edges is there again as it shrinks) the names are laid out anew for the large map: they come in as it settles, and step out first on the way back */
      [].forEach.call(host.querySelectorAll('.isg-cm__tags, .isg-cm__card' + (far ? ', .isg-cm__pins' : '')), function (e) { run(e, [{ opacity: 0 }, { opacity: 1 }], out ? { duration: 140, easing: 'ease', fill: 'both' } : { duration: 260, delay: 180, easing: 'ease', fill: 'both' }); });
      function done() { if (end) return; end = true; busy = false; then(); runs.forEach(function (a) { a.cancel(); }); [].forEach.call(host.querySelectorAll('.isg-cm__svg, .isg-cm__pins'), function (e) { e.style.overflow = ''; }); }
      runs[0].onfinish = done; setTimeout(done, LONG + 400);
    }
    function top() { st.style.top = bar.el.offsetHeight + 'px'; if (ground) ground.style.top = bar.el.offsetHeight + 'px'; if (lists) st.style.bottom = 'calc(env(safe-area-inset-bottom,0px) + ' + lists.el.offsetHeight + 'px)'; room(); }
    function open(area) {
      if (box || !window.isgMapBar || hm.classList.contains('is-veil') || !hm.classList.contains('isg-cmon')) return false;
      isgNoPrompt(host); map.pick(null); map.size(); was = { p: pose(), across: hm.clientWidth };
      box = document.createElement('div'); box.className = 'cmf isg-sec is-on is-phone'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Map of ' + d.name);
      back = document.createElement('div'); back.className = 'cmf__bg'; st = document.createElement('div'); st.className = 'cmf__st'; box.appendChild(back); box.appendChild(st); document.body.appendChild(box);
      bar = window.isgMapBar(back, { title: d.name, reset: function () { if (face === 'area') A.reset(); else map.home(); }, close: close, modes: [['lots', 'Community Map'], ['area', 'Area Map']], cur: 'lots', go: function (w) { if (!box || busy) return; if (w === 'area') toArea(); else toLots(); } });
      gap = document.createElement('div'); gap.className = 'isg-cmspot'; gap.style.cssText = 'position:absolute;left:' + host.offsetLeft + 'px;top:' + host.offsetTop + 'px;width:' + host.offsetWidth + 'px;height:' + host.offsetHeight + 'px';
      host.replaceWith(gap); st.appendChild(host); document.documentElement.classList.add('isg-mapfs'); controls(true); top(); map.size(); map.sift(); bar.moved(true);
      ['touchmove', 'wheel'].forEach(function (n) { box.addEventListener(n, function (e) { if (e.cancelable && !e.target.closest('.isg-cm__past,.isg-lc,.isg-areafs')) e.preventDefault(); }, { passive: false }); });
      history.pushState({ isgMap: 1 }, ''); step = true; window.addEventListener('popstate', pop); window.addEventListener('resize', turn); document.addEventListener('keydown', esc);
      if (area) { toArea(true); fade(false); } else glide(false, function () { if (queued) { queued = false; setTimeout(close, 0); } });
      return true;
    }
    /* the whole screen at once: the way in and out with the Area Map in front */
    function fade(out, then) { if (calm()) return then && then(); box.animate([{ opacity: out ? 1 : 0 }, { opacity: out ? 0 : 1 }], { duration: 260, easing: 'ease', fill: out ? 'both' : 'none' }); if (then) { busy = true; setTimeout(function () { busy = false; then(); }, 260); } }
    function home() {
      if (!box) return; var leave = step; step = busy = queued = false; small();
      window.removeEventListener('popstate', pop); window.removeEventListener('resize', turn); document.removeEventListener('keydown', esc);
      gap.replaceWith(host); document.documentElement.classList.remove('isg-mapfs'); map.pick(null); map.size(); map.sift(); box.remove(); box = st = back = gap = bar = null;
      if (leave) history.back();
    }
    function close() {
      if (!box) return; if (busy) { queued = true; return; }
      if (step) { step = false; history.back(); } map.shut(); if (lists) lists.close();
      if (face === 'area') return fade(true, home);
      /* turned since it was opened: the small map is laid out for another width, so there is nothing to glide to */
      if (Math.abs(hm.clientWidth - was.across) > 2) return home();
      /* the small map's own prices, for the way back */
      if (store) store.changed = function () {}; map.large(null); map.sift();
      /* zoomed in, the prices would shrink to specks: they step out with the names and come back with them */
      var far = Math.abs(was.p[2] / pose()[2] - 1) > .2;
      glide(true, function () { home(); if (!calm()) { [].forEach.call(host.querySelectorAll('.isg-cm__tags' + (far ? ', .isg-cm__pins' : '')), function (e) { e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease' }); }); } });
    }
    function pop() { step = false; close(); }
    function turn() { if (!box) return; if (K.can()) return home(); top(); }
    function esc(e) { if (e.key === 'Escape') close(); }
    return { open: open };
  }
  if (K) set(); else { window.addEventListener('isg-mapdesk', set, { once: true }); if (matchMedia('(hover: none), (any-pointer: coarse), (max-width: 991px)').matches) isgBarFile(); }
  /* a finger's tap anywhere on the small map opens it large, as on a lake map */
  isgWholeTap(host, function () { return !!hand && !box && !K.can(); }, function () { hand.open(); });
  return me;
}
/* Subdivision pages: the hero map gets two views, Community Map (the lots) and Area Map (the page's own Mapbox map).
   PAGES names the pages that have a lot file in community/. LIVE names the ones visitors see; the rest show only in browsers
   that opened a page with #cmap (#cmap-off ends it). */
(function () {
  var KIN = '.isg-kin{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}.isg-kin a{position:relative;display:block;height:260px;overflow:hidden;background:#0c0f24}'
    + '.isg-kin__img{position:absolute;inset:0;background-size:cover;background-position:center;transition:transform .4s ease}.isg-kin a:hover .isg-kin__img{transform:scale(1.03)}'
    + '.isg-kin__name{position:absolute;left:0;right:0;bottom:0;padding:40px 20px 18px;background:linear-gradient(rgba(12,15,36,0),rgba(12,15,36,.82));color:#fff;font:600 19px/1.25 Manrope,sans-serif;letter-spacing:.3px}'
    + '@media (max-width:767px){.isg-kin{grid-template-columns:repeat(2,minmax(0,1fr))}.isg-kin a{height:170px}.isg-kin a:last-child:nth-child(odd){grid-column:span 2}.isg-kin__name{font-size:15px;padding:30px 12px 12px}}';
  var LIVE = { 'bolder-pointe': 1, 'apostle-highlands': 1, 'brickyard-creek': 1, 'sawgrass': 1, 'telemark-village': 1, 'port-superior': 1, 'lakewoods': 1 }, PAGES = { '/wi/bayfield/bolder-pointe': 'bolder-pointe', '/wi/bayfield/apostle-highlands': 'apostle-highlands', '/wi/bayfield/brickyard-creek': 'brickyard-creek', '/wi/cornucopia/sawgrass': 'sawgrass', '/wi/cable/telemark-village': 'telemark-village', '/wi/bayfield/port-superior': 'port-superior', '/wi/cable/lakewoods': 'lakewoods' };
  var here = location.pathname.replace(/[/]+$/, ''), slug = PAGES[here];
  window.isgPlaceNumbers = null; // no numbers of its own, so the numbers row doesn't wait for them
  cards(); part(); kin();
  if (!slug) return;
  try {
    if (location.hash === '#cmap') localStorage.setItem('isg-cmap', '1');
    if (location.hash === '#cmap-off') localStorage.removeItem('isg-cmap');
    if (!LIVE[slug] && !localStorage.getItem('isg-cmap')) return;
  } catch (e) { if (!LIVE[slug]) return; }
  var BASE = window.ISG_COMMUNITY_BASE || (document.currentScript && document.currentScript.src.replace(/js[/][^/]*$/, 'community/')) || '';
  var data = fetch(BASE + slug + '.json').then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });

  /* the state's transfer returns by parcel, date, price and lots in the sale, never a name: added to every month by a scheduled task, so
     it is read from the branch and not from the fixed version; the fixed copy stands in when that fails */
  function read(u) { return fetch(u).then(function (r) { if (!r.ok) throw 0; return r.json(); }); }
  var sold = read('https://raw.githubusercontent.com/ISGRE715/northernwi-realestate-site/claude/project-thread-ffulzj/community/sales.json').catch(function () { return read(BASE + 'sales.json'); }).then(function (j) { return j.sales || {}; }).catch(function () { return {}; });

  /* what the numbers row under the opening words shows when the MLS has fewer than 3 sales in a year (src/stats-row): the sales a visitor
     can open on this map, each once, and the lot counts */
  var tell; window.isgPlaceNumbers = new Promise(function (r) { tell = r; });
  function numbers(d, map) {
    var from = new Date(); from.setFullYear(from.getFullYear() - 5); from = from.toISOString().slice(0, 10); // the last five years, moving on by itself
    var seen = {}, sales = [], money = function (v) { return '$' + (v >= 999500 ? (v / 1e6).toFixed(2).replace(/0$/, '') + 'M' : Math.round(v / 1e3) + 'K'); };
    map.lots.forEach(function (o, i) {
      (o.sold || []).forEach(function (s) {
        var key = s.id ? 'm' + s.id : s.on + '|' + s.price + (s.lots > 1 ? '' : '|' + i + '|' + (s.unit || ''));
        if (seen[key] || !(s.price > 0) || !(s.on >= from)) return; seen[key] = 1; sales.push(s);
      });
    });
    sales = sales.filter(function (s) { return s.id || !sales.some(function (q) { return q.id && q.price === s.price && Math.abs(new Date(q.on) - new Date(s.on)) <= 10 * 864e5; }); });
    sales.sort(function (a, b) { return a.on < b.on ? 1 : -1; });
    var out = [], n = sales.length, by = sales.map(function (s) { return s.price; }).sort(function (a, b) { return a - b; });
    if (n > 2) out.push(['5-year sales', String(n)], ['Median sale', money(n % 2 ? by[(n - 1) / 2] : (by[n / 2 - 1] + by[n / 2]) / 2)]);
    if (n) out.push(['Last sale', money(sales[0].price)], ['Last sold', 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[+sales[0].on.slice(5, 7) - 1] + ' ' + sales[0].on.slice(0, 4)]);
    var count = (d.facts || []).filter(function (f) { return /^[0-9,]+$/.test(f[1]); });
    return { boxes: out.concat(count).slice(0, 6), note: (n ? 'Sales in the last 5 years, from state transfer records and the MLS.' : '') + (count.length ? (n ? ' ' : '') + 'Property counts from county records.' : '') };
  }

  /* the homes and their filters are the lake maps' own (src/list-controls) */
  var store = null;
  function listings() {
    var place = ((window.ISG && ISG.PLACES) || {})[here + '/'];
    if (!place || !place.ring) return Promise.resolve([]);
    store = isgHomeStore({ location: { mapPath: place.ring } }); return store.load();
  }

  function build(d, hm) {
    var st = document.createElement('style'); st.id = 'isg-community-css'; st.textContent = CSS; document.head.appendChild(st);
    /* a section, because the page stays hidden until its sections, headings and images hold still */
    var grown = null, host = document.createElement('section'); host.className = 'isg-cmhost'; hm.appendChild(host);
    var tabs = document.createElement('div'); tabs.className = 'isg-wtabs isg-cmtabs is-slide'; tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', 'Map view');
    var bare = !hm.classList.contains('isg-heromap'), row = hm.closest('.cbl__row') || hm.parentNode;
    /* the live map's pins and key sit above anything laid over them, so they are out of sight while the lots show */
    var on = ['Community Map', 'Area Map'].map(function (t, i) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = t;
      tabs.appendChild(b); return b;
    });
    /* the switch itself is the lake pages' own, one file for both: map-switch.js */
    var turn = isgMapSwitch({
      title: d.name, full: function () { return !!grown && grown.area(); }, page: function () { return !!grown && grown.lots(); },
      hm: hm, row: row, tabs: tabs, on: on, ground: '#fff', grow: 1, area: Object.assign({}, d, { inset: bare ? 28 : 0, town: here.split('/')[2] }),
      enter: function () { host.style.height = host.offsetHeight + 'px'; host.style.bottom = 'auto'; hm.classList.remove('isg-cmon'); }, // the box grows for the lists; the lots keep their size
      leave: function () { host.style.height = host.style.bottom = ''; hm.classList.add('isg-cmon'); if (window.ISG_COMMUNITY) ISG_COMMUNITY.size(); }
    }), slide = turn.slide;
    /* the page's phone fit moves the map between the text and the buttons; the names go with it */
    function seat() {
      var phone = bare || matchMedia('(max-width: 767px)').matches; hm.classList.toggle('isg-cmin', phone);
      if (phone ? tabs.parentNode !== hm : hm.nextSibling !== tabs) { if (phone) hm.appendChild(tabs); else hm.parentNode.insertBefore(tabs, hm.nextSibling); }
      slide();
    }
    seat(); window.addEventListener('resize', seat);
    new MutationObserver(seat).observe(hm.parentNode, { childList: true });
    hm.classList.add('isg-cmon'); turn.mark(0);
    /* the aerial comes in whole, then the map opens on it; without it the flat drawing stands in */
    var feed = listings(), go = function () { var map = window.ISG_COMMUNITY = isgCommunityMap(host, d, feed, sold); 
      /* only homes on one of the lots drawn here are listed and counted */
      if (store) { var got = map.ready.then(function () { store.keep(map.has); return store.all; }); store.load = function () { return got; }; }
      grown = isgCommunityFull(host, hm, map, d, tabs, store, turn.area); map.ready.then(function () { tell(numbers(d, map)); }, function () { tell(null); }); }; facts(d);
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
  /* a condominium inside a community names it, with a link, in its own grid of facts */
  function part() {
    var OF = { '/wi/bayfield/condos/port-superior': 1, '/wi/bayfield/condos/waterford-on-the-bay': 1, '/wi/bayfield/condos/brookside-hideaway': 1 }; if (!OF[here]) return;
    var n = 0; (function look() {
      var box = document.querySelector('.isg-condox__facts'); if (!box) { if (++n < 150) setTimeout(look, 100); return; }
      var f = document.createElement('div'), k = document.createElement('span'), v = document.createElement('span'), a = document.createElement('a'); f.className = 'isg-fact'; k.textContent = 'Part of';
      a.href = '/wi/bayfield/port-superior/'; a.textContent = 'Port Superior'; a.style.cssText = 'color:inherit;text-decoration:underline;text-underline-offset:3px'; v.appendChild(a); f.appendChild(k); f.appendChild(v); box.appendChild(f);
    })();
  }
  /* the condominiums inside a community, as the photo cards town pages use, right above the homes for sale (Alex 2026-12-23, on a row of text
     links: "why not use cards for the condo pages. you basically hid it in there"). A condominium's own page shows the community and its neighbors */
  function kin() {
    var A = 'https://assets.agentfire3.com/uploads/sites/2744/2026/', C = '/wi/bayfield/condos/', ALL = [
      ['/wi/bayfield/port-superior', 'Port Superior', A + '12/port-superior-wi-aerial-view-768x384.fit.jpg'],
      [C + 'port-superior', 'Port Superior Village', A + '11/port-superior-bayfield-condominium-768x768.fit.jpg'],
      [C + 'waterford-on-the-bay', 'Waterford on the Bay', A + '11/waterford-on-the-bay-bayfield-condominium-color-768x768.fit.jpg'],
      [C + 'brookside-hideaway', 'Brookside Hideaway', A + '11/brookside-hideaway-bayfield-condominium-768x768.fit.jpg']];
    if (!ALL.some(function (c) { return c[0] === here; })) return;
    var n = 0; (function look() {
      var at = document.querySelector('.isg-sec-forsale'); if (!at) { if (++n < 150) setTimeout(look, 100); return; }
      var st = document.createElement('style'), sec = document.createElement('div'), box = document.createElement('div'), h = document.createElement('h2'), g = document.createElement('div');
      st.textContent = KIN; document.head.appendChild(st); sec.className = 'isg-sec cbl cbl__block'; sec.id = 'isg-sec-kin'; box.className = 'cbl__container container'; h.className = 'cb-title h2'; g.className = 'isg-kin';
      h.textContent = here === ALL[0][0] ? 'Condominiums In Port Superior' : 'More In Port Superior';
      ALL.forEach(function (c) {
        if (c[0] === here) return; var a = document.createElement('a'), i = document.createElement('span'), t = document.createElement('span');
        a.href = c[0] + '/'; i.className = 'isg-kin__img'; i.style.backgroundImage = 'url("' + c[2] + '")'; t.className = 'isg-kin__name'; t.textContent = c[1]; a.appendChild(i); a.appendChild(t); g.appendChild(a);
      });
      box.appendChild(h); box.appendChild(g); sec.appendChild(box); at.parentNode.insertBefore(sec, at);
    })();
  }
  /* a few facts about the community in the site's grid. No table of lots: the map is the list (Alex 2026-12-22) */
  function facts(d) {
    var after = document.querySelector('.isg-sec-forsale') || document.querySelector('.isg-sec-nav'); if (!after || !d.facts) return;
    function mk(cls, parent, text) { var e = document.createElement('div'); e.className = cls; if (text) e.textContent = text; if (parent) parent.appendChild(e); return e; }
    var sec = mk('isg-sec isg-cmlots cbl cbl__block'), box = mk('cbl__container container', sec), h = document.createElement('h2'); sec.id = 'isg-sec-lots';
    h.className = 'cb-title h2'; h.textContent = 'About ' + d.name; box.appendChild(h);
    var g = mk('isg-cmfacts', box); if (d.facts.length < 4) g.classList.add('is-rows'); if (d.facts.length === 4) g.classList.add('is-four');
    d.facts.forEach(function (f) { var c = mk('isg-cmfact', g); mk('isg-cm__k', c, f[0]); var v = mk('isg-cm__v', c, f[2] ? '' : f[1]); if (f[2]) { var go = document.createElement('a'); go.href = f[2]; go.textContent = f[1]; go.style.cssText = 'color:inherit;text-decoration:underline;text-underline-offset:3px'; v.appendChild(go); } });
    after.parentNode.insertBefore(sec, after.nextSibling);
  }
  /* a page whose opening holds a photo beside the words keeps its map full width further down; these get the map in the photo's place, the
     two columns every other community page has (Alex 2026-12-23 on Apostle Highlands: "regular two column placement it does not need to be full width") */
  var PAIR = { '/wi/bayfield/apostle-highlands': 1 };
  function pair() {
    if (document.querySelector('.isg-sec-hero .isg-heromap .isg-maplist-map')) return true;
    var map = document.querySelector('.isg-maplist-map'), box = document.querySelector('.isg-sec-hero .cbl__widget--image'), sec = document.getElementById('isg-sec-map'); if (!map || !box) return false;
    [].forEach.call(box.children, function (e) { e.style.display = 'none'; }); box.classList.add('isg-heromap'); box.appendChild(map); if (sec) sec.style.display = 'none';
    [].forEach.call(document.querySelectorAll('.isg-jump a[href$="#isg-sec-map"]'), function (a) { a.style.display = 'none'; });
    window.dispatchEvent(new Event('resize')); return true;
  }
  function start() {
    var n = 0;
    data.then(function (d) {
      if (!d) return;
      (function look() {
        /* the older pages keep their map in its own section, and phones lift it into the hero */
        if (PAIR[here] && !pair()) { if (++n < 100) setTimeout(look, 100); return; }
        var hm = document.querySelector('.isg-sec-hero .isg-heromap') || document.querySelector('.isg-sec .isg-maplist-map.mapboxgl-map');
        if (hm) return build(d, hm);
        if (++n < 100) setTimeout(look, 100);
      })();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
})();
