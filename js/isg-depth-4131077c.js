(function(){var CSS=".isg-dm{border-top:2px solid #111;padding-top:14px;margin:0 0 28px;color:#111;font-family:Roboto,sans-serif} .isg-dm-frame{position:relative} .isg-dm-frame>svg{position:absolute;left:0;top:0;overflow:visible} .isg-dm-title{position:absolute;left:0;top:0;z-index:1;max-width:100%} .isg-dm-name{font:800 20px/28px Manrope,sans-serif;letter-spacing:-.01em} .isg-dm-legend{position:absolute;z-index:1;font-size:14px;line-height:20px;color:#111} .isg-dm-keys,.isg-dm-set{display:flex} .isg-dm-col{width:190px} .isg-dm-col .isg-dm-keys,.isg-dm-col .isg-dm-set{flex-direction:column;align-items:flex-start;gap:6px} .isg-dm-row{width:100%} .isg-dm-row .isg-dm-keys,.isg-dm-row .isg-dm-set{flex-flow:row wrap;gap:4px 14px} .isg-dm-key{display:flex;align-items:center;gap:8px;white-space:nowrap} .isg-dm-num{font:500 12px Roboto,sans-serif;fill:#111} .isg-dm-road{font:400 12px Roboto,sans-serif;fill:#686672;stroke:#fff;stroke-width:4px;paint-order:stroke;stroke-linejoin:round} .isg-dm-road--on{stroke:none} .isg-dm-by{font:400 12px Roboto,sans-serif;fill:#111} .isg-dm-isle{font:500 12.5px Roboto,sans-serif;fill:#111;stroke:#fff;stroke-width:4px;paint-order:stroke;stroke-linejoin:round} .isg-dm-city{font:700 12.5px Roboto,sans-serif;fill:#111} .isg-dm-next a:hover .isg-dm-by,.isg-dm-next a:focus-visible .isg-dm-by{fill:#000;text-decoration:underline} .isg-dm-go{display:inline-block;margin:12px 0 0;padding:9px 16px;border:1.5px solid #111;border-radius:0;background:#fff;color:#111;font:500 13px/18px Roboto,sans-serif;letter-spacing:.08em;text-transform:uppercase;text-decoration:none;cursor:pointer} .isg-dm-go:hover,.isg-dm-go:focus-visible{background:#111;color:#fff} .isg-dm-info{position:absolute;z-index:1;font-size:14px;line-height:20px;color:#111} .isg-dm-head{font:800 14px/20px Manrope,sans-serif;padding-bottom:6px} /* the ISG grid: light lines between rows and columns that cross, never an outer border */ .isg-dm-fact{display:grid;grid-template-columns:104px 1fr} .isg-dm-fact>*{padding:7px 0} .isg-dm-fact>:last-child{padding-left:12px;border-left:1.5px solid #c4c4ca} .isg-dm-fact+.isg-dm-fact{border-top:1.5px solid #c4c4ca} .isg-dm-k{color:#333;font-size:12px;letter-spacing:.08em;text-transform:uppercase} .isg-dm-to .isg-dm-k,.isg-dm-pct .isg-dm-k{color:#111;font-size:14px;letter-spacing:0;text-transform:none} .isg-dm-to{grid-template-columns:1fr 92px} .isg-dm-pct{grid-template-columns:52px 1fr} .isg-dm-k a,.isg-dm-head a{color:#111;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px} .isg-dm-k a:hover,.isg-dm-k a:focus-visible,.isg-dm-head a:hover,.isg-dm-head a:focus-visible{text-decoration-thickness:2px} .isg-dm-group+.isg-dm-group,.isg-dm-side .isg-dm-part+.isg-dm-part,.isg-dm-fold .isg-dm-part+.isg-dm-part{margin-top:18px} .isg-dm-split .isg-dm-part:nth-child(2){position:absolute} .isg-dm-foot{display:grid;grid-template-columns:1fr 1fr;column-gap:28px} .isg-dm-more{display:none} .isg-dm-fold{display:block} .isg-dm-fold .isg-dm-more{display:block;width:100%;margin-top:14px} .isg-dm-tight .isg-dm-fact>*{padding:4px 0} .isg-dm-tight .isg-dm-fact>:last-child{padding-left:12px} .isg-dm-side .isg-dm-more{width:100%} .isg-dm-low .isg-dm-title{display:flex;align-items:center;gap:14px} .isg-dm-low .isg-dm-title .isg-dm-go{margin:0;padding:4px 10px;white-space:nowrap} .isg-dm-low .isg-dm-col .isg-dm-keys,.isg-dm-low .isg-dm-col .isg-dm-set{gap:1px} .isg-dm-low .isg-dm-key{line-height:18px}",HOMECSS=".isg-whm{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:6} .isg-whm svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible} .isg-whm path{stroke:#283362;stroke-width:1.5;fill:none} .isg-whm circle{fill:#283362} .isg-whm a.isg-whp{position:absolute;left:0;top:0;box-sizing:border-box;margin:0;padding:0;border-radius:0;background:#283362;color:#fff!important;font-family:Roboto,Arial,sans-serif;font-weight:500;letter-spacing:.2px;text-align:center;text-decoration:none!important;white-space:nowrap;pointer-events:auto;box-shadow:0 0 0 1.5px #fff;cursor:pointer} .isg-whm a.isg-whp.is-held{background:#fff;color:#283362!important;box-shadow:inset 0 0 0 1.5px #283362} .isg-whm a.isg-whp.isg-whp.is-sold{background:var(--isg-bub-sold,#686672);color:var(--isg-bub-sold-ink,#fff)!important;box-shadow:none} .isg-whm.isg-whm g.is-sold path{stroke:var(--isg-bub-sold,#686672)} .isg-whm.isg-whm g.is-sold circle{fill:var(--isg-bub-sold,#686672)} .isg-whm a.isg-whp.is-dot{border-radius:50%} .isg-whm a.isg-whp::after{content:\"\";position:absolute;inset:-7px -3px} .isg-whm a.isg-whp.isg-whp:hover,.isg-whm a.isg-whp.isg-whp.is-on{background:#0C0F24;color:#fff!important;z-index:2} .isg-whm a.isg-whp:focus-visible{outline:2px solid #0C0F24;outline-offset:2px} .isg-whc{position:absolute;z-index:120} .isg-whc.is-over{z-index:2147483001} .isg-wmap.is-off .isg-whm{display:none} .cbl__row .isg-amap.isg-amap{box-shadow:0 0 0 7px #fff} /* the lake map and the area map trade places without either being cut away; the two words above them hold still */ .isg-wtabs.is-slide:after{content:\"\";position:absolute;left:0;bottom:0;width:var(--w);height:2px;background:#000;transform:translateX(var(--x));transition:transform .32s cubic-bezier(.4,0,.1,1),width .32s cubic-bezier(.4,0,.1,1)} #isg-sec-hero .isg-wtabs.is-slide button{transition:color .2s} #isg-sec-hero .isg-wtabs.is-slide button.is-on{box-shadow:none} #isg-sec-hero .isg-wtabs.is-over{z-index:90} .isg-heromap.is-veil .isg-wmap{display:block!important;pointer-events:none} @media (max-width:991px){.isg-heromap.is-veil .isg-wmap{transition:opacity .34s}.isg-heromap.is-veil.is-thin .isg-wmap{opacity:0}} .isg-heromap.is-veil .isg-wmap .isg-whm{display:block} @media (prefers-reduced-motion:reduce){.isg-wtabs:after,.isg-heromap,.isg-heromap .isg-wmap,.isg-areafoot{transition:none!important;animation:none!important}}",AREACSS="/* phones: arrows, names, dots and cards, as on What's Nearby (Alex 2026-12-23: \"Perfect. Good job\") */ .isg-areafs{--list-h:54%;position:absolute;inset:0;background:var(--ground,#eee);overflow:hidden;touch-action:auto} .isg-areafs__map{position:absolute!important;left:0;right:0;top:0;bottom:var(--list-h)} .isg-areafoot{position:absolute;left:0;right:0;bottom:0;height:var(--list-h);background:#fff;display:flex;flex-direction:column;padding-bottom:env(safe-area-inset-bottom,0px)} /* the lists come in as the gray stands, the map once its places are on it */ .isg-areafoot,.isg-areafs__map{opacity:0} .isg-areafs.is-here .isg-areafoot,.isg-areafs.is-in .isg-areafs__map{opacity:1;transition:opacity .42s} .isg-areafs.is-going.is-going>*{opacity:0;transition:opacity var(--fade,160ms)} .isg-lbfs__area{position:absolute;left:0;right:0;bottom:0;z-index:80;background:#eee} /* a page whose own map has no full screen ready */ .isg-areafull{position:fixed;left:0;top:0;width:100%;height:100vh;height:100dvh;z-index:2147483000;margin:0;padding:0;display:flex;flex-direction:column;background:#fff;color:#0C0F24;overflow:hidden;overscroll-behavior:none;user-select:none;-webkit-user-select:none} .isg-areafull__map{position:relative;flex:1 1 0;min-height:0;background:#eee} .isg-areahead{flex:0 0 auto;display:flex;align-items:center;gap:10px;min-width:0;padding:10px 0 0} body .isg-sec .isg-areahead button.isg-areaarrow{position:relative;display:flex;flex:0 0 30px;width:30px;height:52px;min-height:0;margin:0;padding:0;align-items:center;justify-content:center;border:0;border-radius:0;background:#eee;color:#0C0F24;box-shadow:none;cursor:pointer} body .isg-sec .isg-areahead button.isg-areaarrow:after{content:\"\";position:absolute;inset:0 -9px} .isg-areaarrow svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.9} .isg-areabar{position:relative;flex:1 1 0;display:flex;gap:0 28px;min-width:0;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 44px,#000 calc(100% - 44px),transparent 100%);mask-image:linear-gradient(to right,transparent 0,#000 44px,#000 calc(100% - 44px),transparent 100%)} .isg-areabar:before,.isg-areabar:after{content:\"\";flex:0 0 50%} .isg-areabar::-webkit-scrollbar{display:none} body .isg-sec .isg-areabar button,body .isg-sec .isg-areabar button+button{flex:0 0 auto;width:auto;min-height:46px;margin:0;padding:0;border:0;background:none;color:#686672;font:500 15px/1.2 Roboto,Arial,sans-serif;letter-spacing:.09em;text-transform:uppercase;white-space:nowrap;box-shadow:none;cursor:pointer} body .isg-sec .isg-areabar button.is-on{color:#000} .isg-areadots{flex:0 0 auto;display:flex;align-items:center;justify-content:center;gap:8px;height:20px;margin-top:-8px;padding:0 0 10px;pointer-events:none} .isg-areadots i{width:6px;height:6px;border-radius:50%;background:#b9b9c0} .isg-areadots i.is-on{background:#0C0F24} .isg-areapages{--in:30px;--gap:10px;flex:1 1 auto;min-height:0;display:flex;gap:var(--gap);margin:0 0;color:#0C0F24;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none;font-family:Roboto,Arial,sans-serif} .isg-areapages:before,.isg-areapages:after{content:\"\";flex:0 0 calc(var(--in) - var(--gap))} .isg-areapages::-webkit-scrollbar{display:none} .isg-areapage{position:relative;flex:0 0 calc(100% - var(--in) - var(--in));box-sizing:border-box;height:100%;background:#eee;overflow-x:hidden;overflow-y:auto;scroll-snap-align:center;scroll-snap-stop:always} .isg-areapage h4.is-same{display:none} .isg-areapage h4.is-same+.isg-amap__row{margin-top:6px!important} @media (max-width:479px){.isg-areapages{--in:26px}} .isg-areapage .isg-amap__list{overflow:visible;padding:0 18px 14px} .isg-areapage .isg-amap__find{padding:16px 18px 0} /* the page's two map buttons stay above the open panel (80). The one rule for lake and subdivision pages: other blocks place these buttons with an id in the selector (isg-lake-fold), which outranked a plain class and let the panel cover them (Alex 2026-12-23) */ .isg-wtabs.is-over{z-index:90!important} .isg-amap{display:none;position:absolute;inset:0;z-index:80;background:#fff;color:#0C0F24;font-family:Roboto,Arial,sans-serif;grid-template:var(--top,56px) minmax(0,1fr)/380px minmax(0,1fr);transition:clip-path .56s cubic-bezier(.45,.05,.1,1)} .isg-amap.is-on{display:grid} .isg-amap__top{grid-column:1/3;display:flex;align-items:center;gap:22px;min-width:0} body .isg-sec .isg-amap__top button.isg-amap__x{flex:0 0 auto;width:44px;height:44px;min-height:0;margin:0 0 0 -13px;padding:0;border:0;border-radius:0;background:none;color:#0C0F24;display:flex;align-items:center;justify-content:center;box-shadow:none;cursor:pointer} .isg-amap__bar{display:flex;flex-wrap:nowrap;gap:clamp(14px,1.9vw,26px);min-width:0;overflow-x:auto;scrollbar-width:none} body .isg-sec .isg-amap__bar button{flex:0 0 auto;width:auto;height:auto;min-height:0;margin:0;padding:6px 0 7px;border:0;border-radius:0;background:none;color:#686672;font:400 14px/1.2 Roboto,Arial,sans-serif;letter-spacing:.07em;text-transform:uppercase;box-shadow:none;cursor:pointer} body .isg-sec .isg-amap__bar button:hover{color:#000;background:none} body .isg-sec .isg-amap__bar button.is-on{color:#000;background:none;box-shadow:inset 0 -2px 0 #000} .isg-amap__side{background:#eee;display:flex;flex-direction:column;min-height:0} .isg-amap__find{margin:0;padding:16px 22px 6px} body .isg-sec .isg-amap__find input{width:100%;height:44px;margin:0;padding:0 12px;box-sizing:border-box;border:0;border-radius:0;background:#fff;color:#0C0F24;font:400 16px/1.2 Roboto,Arial,sans-serif;letter-spacing:0;box-shadow:none;-webkit-appearance:none;appearance:none} body .isg-sec .isg-amap .isg-amap__find input:focus,body .isg-sec .isg-amap__find input:focus{outline:0!important;box-shadow:inset 0 -2px 0 #0C0F24} .isg-amap__list{position:relative;flex:1 1 auto;min-height:0;overflow-y:auto;padding:0 22px 14px} .isg-amap__map{position:relative;min-width:0;background:#e4e4e8} .isg-amap__map .mapboxgl-map{position:absolute;inset:0} body .isg-sec .isg-amap__list h4{margin:18px 0 2px!important;padding:0;font:800 16px/1.3 Manrope,Arial,sans-serif;letter-spacing:0;color:#0C0F24} .isg-amap__list p{margin:16px 0 6px;font:400 14px/1.45 Roboto,Arial,sans-serif;letter-spacing:0;color:#333;text-align:left} .isg-amap__list p.isg-amap__src{margin:12px 0 0;font-size:12px;color:#686672} body .isg-sec .isg-amap__list button.isg-amap__row{display:flex;width:100%;height:auto;min-height:48px;margin:0;padding:9px 0;gap:14px;align-items:center;justify-content:space-between;border:0;border-top:1.5px solid #dcdce0;border-radius:0;background:none;color:#0C0F24;text-align:left;box-shadow:none;cursor:pointer;letter-spacing:0;text-transform:none} body .isg-sec .isg-amap__list button.isg-amap__row.is-first{border-top:0} .isg-amap__row span{display:block;min-width:0} .isg-amap__row span+span{flex:0 0 auto;text-align:right} .isg-amap__row b{display:block;font:500 15px/1.3 Roboto,Arial,sans-serif} .isg-amap__row i{display:block;font:400 13px/1.35 Roboto,Arial,sans-serif;color:#444} .isg-amap__row:hover b,.isg-amap__row.is-on b{text-decoration:underline;text-underline-offset:3px} .isg-amap__row b.isg-amap__min{font-weight:700;text-decoration:none!important} /* Drive Times never scrolls: one line a row (Alex 2026-12-23) */ body .isg-sec .isg-amap__list.is-short button.isg-amap__row{min-height:44px;padding:6px 0} .is-short .isg-amap__row b{white-space:nowrap} .is-short .isg-amap__row span+span{display:flex;align-items:baseline;gap:10px} .is-short .isg-amap__row span+span i{width:62px} body .isg-sec .isg-amap :focus-visible,body .isg-sec .isg-areafoot :focus-visible{outline:2px solid #283362!important;outline-offset:-2px} /* lake pages: Lake Map / Area Map never move, so the names sit on their line in their type, and fade in once the panel is open (Alex 2026-12-23) */ .is-steady .isg-amap__top{align-items:flex-start;padding-right:var(--keep,200px)} .is-steady .isg-amap__map{background:var(--ground,#eee)} /* the panel opens in the page's own map ground, so that map never sits on it like a pasted box; the list's gray comes in with the area map */ .is-steady .isg-amap__side{background:var(--ground,#eee);transition:background-color .42s} .is-area .is-steady .isg-amap__side{background:#eee} .is-steady .isg-amap__map > div{opacity:0;transition:opacity .2s} .is-area .is-steady .isg-amap__map > div{opacity:1;transition:opacity .42s} /* map-switch.js: the page's map fades to its plain ground and back; once the panel has taken its place it is not there at all, its price links included */ .isg-mease > *{transition:opacity .36s!important} .isg-mflat{background:var(--ground,#eee)!important} .isg-mflat > *{opacity:0!important;transition:opacity .2s!important} @media (min-width:992px){.isg-heromap.is-veil{z-index:85;pointer-events:none}.is-veil.is-gone,.is-veil.is-gone *{visibility:hidden!important}} body .isg-sec .is-steady .isg-amap__top button.isg-amap__x{height:var(--top,56px);align-items:flex-start;padding-top:0} .is-steady .isg-amap__x svg{width:16px;height:16px} body .isg-sec .is-steady .isg-amap__bar button{height:var(--top,56px);padding:0;display:flex;align-items:flex-start;font-size:13px;line-height:1.2;position:relative;text-align:left;transition:color .2s} body .isg-sec .is-steady .isg-amap__bar button.is-on{box-shadow:none} .is-steady .isg-amap__bar button:after{content:\"\";position:absolute;left:0;right:0;top:19px;height:2px;background:#000;transform:scaleX(0);transition:transform .22s} .is-steady .isg-amap__bar button.is-on:after{transform:none} .is-steady .isg-amap__bar,.is-steady .isg-amap__x,.is-steady .isg-amap__side > *{opacity:0;transition:opacity .16s} .is-steady.is-open .isg-amap__bar,.is-steady.is-open .isg-amap__x,.is-steady.is-open .isg-amap__side > *{opacity:1;transition:opacity .28s .3s} /* the page's words step out before the sheet passes over them, so its edge never cuts through a line, and come back as it leaves (Alex 2026-12-25: \"crude but better\") */ @media (min-width:992px){.isg-mwords{transition:opacity .34s .54s!important}.isg-mwords.is-out{opacity:0!important;transition:opacity .2s!important}} /* on a computer the list comes in with the map, as the sheet settles */ @media (min-width:992px){.is-steady.is-open .isg-amap__bar,.is-steady.is-open .isg-amap__x,.is-steady.is-open .isg-amap__side > *{transition:opacity .42s .4s}} @media (max-width:1199px){.isg-amap{grid-template-columns:364px minmax(0,1fr)}.isg-amap__row{gap:8px}} @media (prefers-reduced-motion:reduce){.isg-amap,.is-steady *,.isg-mease > *,.isg-mwords{transition:none!important}} .isg-areaguard{position:absolute;inset:0;z-index:99} /* standing in a page of its own (listing pages): on a computer the panel is always open; on a phone the whole of it is one button to the full screen map */ .isg-amap.is-dock{position:relative;inset:auto;z-index:0;height:600px;transition:none} /* the visitor's own places make the list longer: the panel grows, so Drive Times still never scrolls */ .isg-amap.is-dock.is-more{height:auto;min-height:600px}.is-dock.is-more .isg-amap__list{overflow:visible} .is-dock .isg-amap__map > div{opacity:0}.is-dock.is-in .isg-amap__map > div{opacity:1;transition:opacity .42s} .isg-amap__mine{display:flex;align-items:stretch;border-top:1.5px solid #dcdce0}.isg-amap__mine.is-first{border-top:0} body .isg-sec .isg-amap__mine button.isg-amap__row{flex:1 1 auto;width:auto;min-width:0;border-top:0} body .isg-sec .isg-amap__mine button.isg-amap__off{flex:0 0 40px;width:40px;height:auto;min-height:44px;margin:0 -12px 0 0;padding:0;border:0;border-radius:0;background:none;color:#444;font:400 22px/1 Arial,sans-serif;box-shadow:none;cursor:pointer} body .isg-sec .isg-amap__mine button.isg-amap__off:hover{color:#000;background:none} .is-short .isg-amap__mine .isg-amap__row b{white-space:normal} .isg-areafs.is-rest{cursor:pointer;touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent} .isg-areafs.is-rest:focus-visible{outline:2px solid #283362;outline-offset:-2px} .isg-areafs.is-snap > *,.isg-areafs.is-still > *{transition:none!important} .isg-areafs.is-still{z-index:2;pointer-events:none;transition:opacity .24s}",LISTCSS="/* the listing controls of every clickable map (list-controls.js): on a phone the two menus along the bottom, as on the town maps; on a computer the same two in the map's lower left corner */ .isg-lc,.isg-lc *{box-sizing:border-box} .isg-lc{position:absolute;left:0;right:0;bottom:0;z-index:70;display:flex;background:#fff;border-top:1px solid #d6d6d6;padding-bottom:env(safe-area-inset-bottom,0px);color:#0C0F24;touch-action:none;cursor:default} body .isg-sec .isg-lc button{margin:0;border:0;border-radius:0;box-shadow:none;cursor:pointer;touch-action:manipulation} body .isg-sec .isg-lc button.isg-lc__tab{flex:1 1 0;display:flex;align-items:center;justify-content:center;gap:9px;width:auto;height:54px;min-height:0;padding:0 6px;background:#fff;color:#000;font:600 13px/1 Manrope,sans-serif;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap} body .isg-sec .isg-lc button.isg-lc__tab~button.isg-lc__tab{border-left:1px solid #d6d6d6} .isg-lc__tab:after{content:\"\";flex:none;width:8px;height:8px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:translateY(2px) rotate(-135deg);transition:transform .25s ease} body .isg-sec .isg-lc button.isg-lc__tab[aria-expanded=\"true\"]{background:#283362;color:#fff} .isg-lc__tab[aria-expanded=\"true\"]:after{transform:translateY(-2px) rotate(45deg)} .isg-lc__pn{position:absolute;left:0;right:0;bottom:100%;max-height:46vh;max-height:46dvh;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;background:#fff;visibility:hidden;opacity:.999;clip-path:inset(100% 0 0 0);transition:clip-path .25s ease,visibility 0s linear .25s} .isg-lc__pn.is-on{visibility:visible;clip-path:inset(0);transition:clip-path .25s ease,visibility 0s} /* the list keeps to the lower third, so a home's card has room over it */ .isg-lc__tab:first-child+.isg-lc__pn{max-height:33vh;max-height:33dvh} body .isg-sec .isg-lc button.isg-lc__r{display:flex;width:100%;height:auto;min-height:46px;align-items:center;gap:10px;padding:8px 16px;background:#fff;color:#000;border-bottom:1px solid #eee;font:400 16px/1.3 Roboto,Arial,sans-serif;letter-spacing:0;text-align:left;text-transform:none;touch-action:pan-y} .isg-lc__r span{flex:1 1 auto;min-width:0} .isg-lc__r b{display:block;font:600 16px/1.3 Manrope,sans-serif} .isg-lc__r small{display:block;margin-top:4px;font-size:13px;line-height:1.35;color:#686672} body .isg-sec .isg-lc button.isg-lc__r.is-on{background:#0C0F24;color:#fff} .isg-lc__r.is-on small{color:#fff} .isg-lc__no{padding:16px 16px 14px;font:400 16px/1.4 Roboto,Arial,sans-serif} body .isg-sec .isg-lc button.isg-lc__go{display:block;width:calc(100% - 32px);height:46px;margin:0 16px 16px;padding:0 14px;background:#0C0F24;color:#fff;font:600 13px/1.2 Manrope,sans-serif;letter-spacing:.08em;text-align:center;text-transform:uppercase} .isg-lc__pn h5{margin:0!important;padding:14px 16px 2px;font:700 14px/1.3 Manrope,sans-serif;letter-spacing:0;color:#0C0F24;text-transform:none} body .isg-sec .isg-lc button.isg-lc__ck{display:flex;width:100%;height:40px;min-height:0;align-items:center;gap:11px;padding:0 16px;background:none;color:#0C0F24;font:400 15px/1.2 Roboto,Arial,sans-serif;letter-spacing:0;text-align:left;text-transform:none;touch-action:pan-y} .isg-lc__ck i{display:block;flex:none;width:14px;height:14px;background:#d6d6da} .isg-lc__ck i.is-dot{border-radius:50%} .isg-lc__ck span{flex:1 1 auto} .isg-lc__ck em{flex:none;font-style:normal;font-size:13px;color:#686672} .isg-lc__ck[aria-checked=\"true\"] i{background:#0C0F24 url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M3 7.2l2.8 2.8L11 4.4' fill='none' stroke='%23fff' stroke-width='2'/%3E%3C/svg%3E\") center/14px no-repeat} /* a status carries its bubble's color on the map; off, it is an empty gray square like the others */ .isg-lc__ck[aria-checked=\"true\"] i.is-dot{background-color:var(--isg-bub,#EF9F27);background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M3 7.2l2.8 2.8L11 4.4' fill='none' stroke='%230C0F24' stroke-width='2'/%3E%3C/svg%3E\")} .isg-lc__ck[aria-checked=\"true\"] i.is-dot:is(.is-held,.is-sold){background-color:var(--isg-bub-held,#283362);background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M3 7.2l2.8 2.8L11 4.4' fill='none' stroke='%23fff' stroke-width='2'/%3E%3C/svg%3E\")} .isg-lc__ck[aria-checked=\"true\"] i.is-dot.is-sold{background-color:var(--isg-bub-sold,#686672)} .isg-lc__rg{position:relative;height:34px;margin:0 26px} .isg-lc__rg:before,.isg-lc__rg span{content:\"\";position:absolute;top:16px;height:2px} .isg-lc__rg:before{left:0;right:0;background:#d0d0d0} .isg-lc__rg span{background:#0C0F24} body .isg-sec .isg-lc .isg-lc__rg input{position:absolute;left:-10px;top:0;width:calc(100% + 20px);height:34px;min-height:0;margin:0;padding:0;border:0;background:none;box-shadow:none;pointer-events:none;-webkit-appearance:none;appearance:none} .isg-lc__rg input::-webkit-slider-runnable-track{height:34px;background:none} .isg-lc__rg input::-moz-range-track{background:none} .isg-lc__rg input::-webkit-slider-thumb{-webkit-appearance:none;pointer-events:auto;width:20px;height:20px;margin-top:7px;border:0;border-radius:0;background:#0C0F24;cursor:pointer} .isg-lc__rg input::-moz-range-thumb{pointer-events:auto;width:20px;height:20px;border:0;border-radius:0;background:#0C0F24;cursor:pointer} .isg-lc__tx{display:flex;align-items:center;gap:10px;padding:0 16px 8px;font:500 14px/1 Roboto,Arial,sans-serif} body .isg-sec .isg-lc .isg-lc__tx input{flex:1 1 0;width:100%;min-width:0;height:40px;min-height:0;margin:0;padding:0 11px;border:0;border-radius:0;background:#eee;color:#0C0F24;font:400 16px/1.2 Roboto,Arial,sans-serif;letter-spacing:0;box-shadow:none;-webkit-appearance:none;appearance:none;user-select:text;-webkit-user-select:text} body .isg-sec .isg-lc :focus-visible{outline:2px solid #3d6a9e!important;outline-offset:-3px} /* a computer: the two names in the corner, the open menu over them */ .isg-lc.is-desk{right:auto;width:300px;border:0;padding:0} body .isg-sec .isg-lc.is-desk button.isg-lc__tab{height:42px;font-size:12px} .isg-lc.is-desk .isg-lc__pn.isg-lc__pn{max-height:min(480px,calc(var(--lc-room,560px) - 60px));scrollbar-width:thin;scrollbar-color:#b9b9c0 transparent} body .isg-sec .isg-lc.is-desk button:is(.isg-lc__r,.isg-lc__ck):not(.is-on):hover{background:#eee} body .isg-sec .isg-lc.is-desk button.isg-lc__ck{height:34px;font-size:14px} body .isg-sec .isg-lc.is-desk .isg-lc__tx input{height:34px;font-size:14px} @media (prefers-reduced-motion:reduce){.isg-lc *{transition:none!important}}";
/* Where road names go, shared by the listing map and the clickable lake map. list: [{name, big, lots, p:[[x, y] px]}] -> [{name, line:[[x, y]]}], the straight line the middle of the letters sits on
   o: size (font px), box, walls [[left, top, right, bottom]], shore points, reach (px from shore, or 0), max, from (the property), own (the name of the road its address is on), stretch (the part of it nearest the property), wet(x, y), over(x, y) and banks (points) for the next lake's water, spots (building points to keep off).
   A name runs beside its own road in one straight line, never bent letter by letter, once. With no open stretch it is left out; only the property's own road then gets a level name beside it.
   The property's own road (the one in its address, else the nearest) goes first, then the roads with the most waterfront lots. */
/* the road in the lake file that a listing's address names, or '' */
function isgOwnRoad(road, address) {
  function plain(t) {
    t = ' ' + String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' ';
    [['(county|co|cty) (highway|hwy|road|rd|trunk)|cth', 'cohwy'], ['(state|st|wi|us|u s) (highway|hwy|road|rd|route|rte)|sth|highway|hwy', 'hwy'], ['road', 'rd'], ['drive', 'dr'], ['lane', 'ln'], ['trail', 'trl'], ['street', 'st'], ['avenue', 'ave'], ['court', 'ct'],
      ['point', 'pt'], ['north', 'n'], ['south', 's'], ['east', 'e'], ['west', 'w']].forEach(function (w) { t = t.replace(new RegExp(' (' + w[0] + ')(?= )', 'g'), ' ' + w[1]); });
    return t;
  }
  var at = plain(address), names = (road || []).map(function (r) { return r[0]; }).filter(function (n, i, a) { return a.indexOf(n) === i; });
  function find(cut) {
    var hit = names.filter(function (n) { var t = cut(plain(n)); return t.length > 4 && at.indexOf(t) >= 0; }).sort(function (a, b) { return b.length - a.length; });
    return hit;
  }
  var full = find(function (t) { return t; });
  if (full.length) return full[0];
  /* the same road without N, S, E or W, when only one fits */
  var loose = find(function (t) { return t.replace(/^ [nsew] /, ' '); });
  return loose.length === 1 ? loose[0] : '';
}
/* the work comes in steps, one road at a time, so a page that is already in use can take them between frames (isgSteps); isgRoadNames does it in one go */
function isgRoadNames(list, o) { return isgSteps(isgRoadSteps(list, o)); }
/* runs a stepped job: in one go and returns its result, or, with `then`, in slices of about 40 ms with the page free in between. `still` false drops the job */
/* easy: the map is on the move, so each frame has room for one short piece of this work */
function isgSteps(job, then, still, slice) {
  var s;
  if (!then) { do s = job.next(); while (!s.done); return s.value; }
  (function on() {
    if (still && !still()) return;
    var t = performance.now();
    do s = job.next(); while (!s.done && performance.now() - t < (isgSteps.easy ? 5 : slice || 40));
    if (s.done) then(s.value); else setTimeout(on, isgSteps.easy ? 11 : 0);
  })();
}
function* isgRoadSteps(list, o) {
  /* every road drawn must end up named. In turn: names over land; the ones left without room placed first; one shared name for two roads that meet and differ only by N, S, E or W (Pinecrest Rd); names out over the next lake's water */
  function plain(n) { return n.replace(/^[NSEW] /, ''); }
  function meet(a, b) {
    return list.some(function (r) { return r.name === a && r.p.some(function (q) { return list.some(function (t) { return t.name === b && t.p.some(function (z) { return Math.hypot(z[0] - q[0], z[1] - q[1]) < 3; }); }); }); });
  }
  var first = [], best = null;
  /* a name on a thin line is the last resort: it counts against a layout, a road without a name counts more (Alex 2026-12-22: names go on the road wherever there is room) */
  /* a name that has to cross the next lake's shore is half as bad as one on a line */
  function cost(g) { return g.bare.length * 10 + g.reduce(function (n, t) { return n + (t.tie ? 1 : t.rough ? .5 : 0); }, 0); }
  function off(g) { return g.bare.concat(g.filter(function (t) { return t.tie || t.rough; }).map(function (t) { return t.name; })); }
  function* go(sea) {
    for (var k = 0; k < 2 && (!best || cost(best) || k === 0); k++) {
      var got = yield* isgRoadTry(list, o, first, sea);
      if (!best || cost(got) < cost(best)) best = got; else if (k) break;
      first = off(got).concat(first).filter(function (n, i, a) { return a.indexOf(n) === i; });
    }
  }
  yield* go(false);
  for (var bad = off(best), at = 0; at < bad.length; at++) {
    var n = bad[at];
    if (n === o.own || plain(n) === n || off(best).indexOf(n) < 0) continue;
    var twin = list.filter(function (r) { return r.name !== n && r.name !== o.own && plain(r.name) !== r.name && plain(r.name) === plain(n) && meet(n, r.name); })[0];
    if (!twin) continue;
    twin = twin.name;
    var was = [list, best, first, o.kept];
    o.kept = Object.assign({}, o.kept, { road: {} });
    list = list.map(function (r) { return r.name === n || r.name === twin ? Object.assign({}, r, { name: plain(n) }) : r; });
    first = [plain(n)].concat(first.filter(function (f) { return f !== n && f !== twin; }));
    best = null;
    yield* go(false);
    if (cost(best) >= cost(was[1])) { list = was[0]; best = was[1]; first = was[2]; o.kept = was[3]; }
  }
  if (best.bare.length && o.over) yield* go(1);
  /* `noLine`: no thin lines at all. A road whose name does not fit on it or right beside it waits for a closer view */
  if (o.noLine) return best;
  /* then the thin line may pass over another road; last, it may meet its road close to where another one joins */
  if (best.bare.length) yield* go(2);
  if (best.bare.length) yield* go(3);
  /* and in the smaller type, the line a little longer */
  if (best.bare.length) yield* go(4);
  if (o.strict && best.bare.indexOf(o.own) >= 0) { o.strict = false; yield* go(4); }
  return best;
}
/* the county data cuts one road into short pieces: pieces of the same name that meet end to end are one line again, the straightest pair first, so a name may run across the cuts */
function isgJoin(list) {
  var by = {}, out = [];
  list.forEach(function (r) { if (r.p.length > 1) (by[r.name] || (by[r.name] = [])).push({ r: r, p: r.p.slice() }); });
  function way(p, end) { /* the direction the line leaves its end in, read a little way back */
    var q = end ? p.slice().reverse() : p, a = q[0], b = q[1], i = 1;
    while (i + 1 < q.length && Math.hypot(b[0] - a[0], b[1] - a[1]) < 10) b = q[++i];
    var l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  }
  Object.keys(by).forEach(function (name) {
    var set = by[name];
    while (name) {
      var best = null;
      for (var i = 0; i < set.length; i++) for (var j = i + 1; j < set.length; j++) [0, 1].forEach(function (a) { [0, 1].forEach(function (b) {
        var p = set[i].p, q = set[j].p, u = a ? p[p.length - 1] : p[0], v = b ? q[q.length - 1] : q[0];
        if (Math.hypot(u[0] - v[0], u[1] - v[1]) > 3) return;
        var m = way(p, a), n = way(q, b), turn = m[0] * n[0] + m[1] * n[1];
        if (turn < .5 && (!best || turn < best.turn)) best = { turn: turn, i: i, j: j, a: a, b: b };
      }); });
      if (!best) break;
      var one = set[best.i].p, two = set[best.j].p;
      if (!best.a) one.reverse();
      if (best.b) two.reverse();
      set[best.i].p = one.concat(two.slice(1));
      set[best.i].r = Object.assign({}, set[best.i].r, { lots: (set[best.i].r.lots || 0) + (set[best.j].r.lots || 0) });
      set.splice(best.j, 1);
    }
    set.forEach(function (t) { out.push({ name: name, big: t.r.big, lots: t.r.lots, p: t.p }); });
  });
  return out;
}
/* A road too short here for its name is left out, unless that would leave another drawn road joined to nothing (Lake Nancy, Karling Ct, Alex 2026-12-25).
   list: [{name, p:[[x, y] px]}], names: the roads to leave out. Returns those that can really go. */
function isgLeaveOut(list, names) {
  var gone = {}, near = 1.5;
  names.forEach(function (n) { if (n) gone[n] = true; });
  if (!Object.keys(gone).length) return [];
  function box(p) { var b = [1e9, 1e9, -1e9, -1e9]; p.forEach(function (q) { b = [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[0]), Math.max(b[3], q[1])]; }); return b; }
  function off(q, p) {
    for (var m = 1e9, i = 1; i < p.length; i++) {
      var a = p[i - 1], x = p[i][0] - a[0], y = p[i][1] - a[1], t = Math.max(0, Math.min(1, ((q[0] - a[0]) * x + (q[1] - a[1]) * y) / (x * x + y * y || 1)));
      m = Math.min(m, Math.hypot(a[0] + x * t - q[0], a[1] + y * t - q[1]));
    }
    return m;
  }
  var L = list.filter(function (r) { return r.p.length > 1; }), B = L.map(function (r) { return box(r.p); }), to = L.map(function () { return []; });
  function ends(p) { return [p[0], p[p.length - 1]]; }
  L.forEach(function (r, i) { for (var j = 0; j < i; j++) {
    if (B[i][0] > B[j][2] + near || B[j][0] > B[i][2] + near || B[i][1] > B[j][3] + near || B[j][1] > B[i][3] + near) continue;
    if (ends(r.p).some(function (q) { return off(q, L[j].p) < near; }) || ends(L[j].p).some(function (q) { return off(q, r.p) < near; })) { to[i].push(j); to[j].push(i); }
  } });
  /* from the longest drawn stretch outwards: the fewest left-out roads that still reach every other one come back */
  function parts() {
    var no = L.map(function () { return -1; }), out = [];
    L.forEach(function (r, i) {
      if (gone[r.name] || no[i] >= 0) return;
      for (var set = [i], k = 0; k < set.length; k++) { no[set[k]] = out.length; to[set[k]].forEach(function (j) { if (!gone[L[j].name] && set.indexOf(j) < 0) set.push(j); }); }
      out.push(set);
    });
    return out;
  }
  function size(set) { return set.reduce(function (n, i) { return n + L[i].p.reduce(function (m, q, k, a) { return k ? m + Math.hypot(q[0] - a[k - 1][0], q[1] - a[k - 1][1]) : 0; }, 0); }, 0); }
  for (var turn = 0; turn < 60; turn++) {
    var P = parts().sort(function (a, b) { return size(b) - size(a); }), back = null;
    for (var c = 1; c < P.length && !back; c++) {
      var from = {}, q = P[c].slice(), hit = -1;
      q.forEach(function (i) { from[i] = -1; });
      for (var k = 0; k < q.length && hit < 0; k++) to[q[k]].forEach(function (j) {
        if (hit >= 0 || from[j] !== undefined) return;
        from[j] = q[k];
        if (gone[L[j].name]) q.push(j); else hit = q[k];
      });
      if (hit >= 0) for (back = []; hit >= 0; hit = from[hit]) if (gone[L[hit].name]) back.push(L[hit].name);
    }
    if (!back || !back.length) break;
    back.forEach(function (n) { delete gone[n]; });
  }
  return Object.keys(gone);
}
/* the site's typeface, Roboto 400: width of each character from space to ~, in hundredths of the type size. Written down rather than measured,
   because a page measured before its typeface arrives lays the names out differently from one load to the next */
var ISG_WIDTHS = [25, 26, 32, 62, 56, 73, 62, 17, 34, 35, 43, 57, 20, 28, 26, 41, 56, 56, 56, 56, 56, 56, 56, 56, 56, 56, 24, 21, 51, 55, 52, 47, 90, 65, 62, 65, 66, 57, 55, 68, 71, 27, 55, 63, 54, 87, 71, 69, 63, 69, 62, 59, 60, 65, 64, 89, 63, 60, 60, 27, 41, 27, 42, 45, 31, 54, 56, 52, 56, 53, 35, 56, 55, 24, 24, 51, 24, 88, 55, 57, 56, 57, 34, 52, 33, 55, 48, 75, 50, 47, 50, 34, 24, 34, 68];
function isgWide(rows, size) {
  return Math.max.apply(0, rows.map(function (t) {
    return t.split('').reduce(function (sum, c) { return sum + (ISG_WIDTHS[c.charCodeAt(0) - 32] || 60); }, 0) * size / 100;
  }));
}
/* distance to the nearest of many points, up to `most`, at every 2 px spot of a frame W by H (and 40 px around it): each point is painted into a table once, so a look-up costs nothing and a phone can afford it */
function isgNearest(points, most, W, H) {
  var P = 40, w = Math.ceil((W + 2 * P) / 2) + 1, h = Math.ceil((H + 2 * P) / 2) + 1, far = most * most, t = new Float32Array(w * h).fill(far), r = Math.ceil(most / 2);
  function add(p) {
    var x = (p[0] + P) / 2, y = (p[1] + P) / 2, a = Math.max(0, Math.ceil(x - r)), b = Math.min(w - 1, Math.floor(x + r)), c = Math.max(0, Math.ceil(y - r)), d = Math.min(h - 1, Math.floor(y + r));
    if (a > b) return;
    for (var j = c; j <= d; j++) for (var i = a, dy = (j - y) * (j - y), k = j * w + a; i <= b; i++, k++) { var m = 4 * ((i - x) * (i - x) + dy); if (m < t[k]) t[k] = m; }
  }
  /* a big lake has thousands of points on top of each other at this size: one within a couple of px of a painted one adds nothing */
  if (points.length < 3000) points.forEach(add);
  else points.forEach(function (p) { var i = Math.round((p[0] + P) / 2), j = Math.round((p[1] + P) / 2); if (i < 0 || j < 0 || i >= w || j >= h || t[j * w + i] > 2) add(p); });
  function at(x, y) {
    var i = Math.round((x + P) / 2), j = Math.round((y + P) / 2);
    return i < 0 || j < 0 || i >= w || j >= h ? most : Math.sqrt(t[j * w + i]);
  }
  at.add = add;
  return at;
}
/* the same table for several sets of points at once (up to `most`): at(x, y, no) is how far the nearest point outside set `no` is */
function isgTwoNearest(sets, most, W, H) {
  var P = 40, w = Math.ceil((W + 2 * P) / 2) + 1, h = Math.ceil((H + 2 * P) / 2) + 1, far = most * most, one = new Float32Array(w * h).fill(far), two = new Float32Array(w * h).fill(far), who = new Int16Array(w * h).fill(-1), r = Math.ceil(most / 2);
  sets.forEach(function (runs, n) { runs.forEach(function (pts) { pts.forEach(function (p) {
    if (!p) return;
    var x = (p[0] + P) / 2, y = (p[1] + P) / 2, a = Math.max(0, Math.ceil(x - r)), b = Math.min(w - 1, Math.floor(x + r)), c = Math.max(0, Math.ceil(y - r)), d = Math.min(h - 1, Math.floor(y + r));
    for (var j = c; j <= d; j++) for (var i = a, dy = (j - y) * (j - y), k = j * w + a; i <= b; i++, k++) {
      var m = 4 * ((i - x) * (i - x) + dy);
      if (m < one[k]) { if (who[k] !== n) { two[k] = one[k]; who[k] = n; } one[k] = m; } else if (m < two[k] && who[k] !== n) two[k] = m;
    }
  }); }); });
  return function (x, y, no) {
    var i = Math.round((x + P) / 2), j = Math.round((y + P) / 2), k = j * w + i;
    return i < 0 || j < 0 || i >= w || j >= h ? most : Math.sqrt(who[k] === no ? two[k] : one[k]);
  };
}
/* free distance around a box (centre, width, height), up to `most`, to lists of points sorted into 16 px squares, so only the few beside the box are read.
   skip: the list left out, unless `but` says its point at that place counts all the same */
function isgSpots(lists) {
  var S = 16, bin = {};
  lists.forEach(function (l, n) { for (var i = 0; i < l.length; i++) { var k = Math.floor(l[i][0] / S) + 4096 + 8192 * (Math.floor(l[i][1] / S) + 4096); (bin[k] || (bin[k] = [])).push([l[i][0], l[i][1], n, i]); } });
  /* least: stops as soon as the distance is known to be no better than this */
  return function (x, y, w, h, most, skip, but, least) {
    var a = Math.floor((x - w / 2 - most) / S) + 4096, b = Math.floor((x + w / 2 + most) / S) + 4096, c = Math.floor((y - h / 2 - most) / S) + 4096, d = Math.floor((y + h / 2 + most) / S) + 4096, m = most;
    for (var j = c; j <= d; j++) for (var i = a; i <= b; i++) {
      var q = bin[i + 8192 * j];
      if (q) for (var n = 0; n < q.length; n++) {
        if (q[n][2] === skip && !(but && but(q[n][3]))) continue;
        var g = Math.hypot(Math.max(0, Math.abs(q[n][0] - x) - w / 2), Math.max(0, Math.abs(q[n][1] - y) - h / 2));
        if (g < m) { m = g; if (!m || m <= least) return m; }
      }
    }
    return m;
  };
}
/* is a spot inside any of these outlines (px), on the same kind of table */
function isgWithin(rings, W, H) {
  var P = 40, w = Math.ceil((W + 2 * P) / 2) + 1, h = Math.ceil((H + 2 * P) / 2) + 1, t = new Uint8Array(w * h);
  rings.forEach(function (r) {
    /* each edge is read once and noted in the rows it crosses: a shore of ten thousand points was read again for every row */
    var rows = [], j, end;
    for (var i = 0, n = r.length - 1; i < r.length; n = i++) {
      var p = r[i], q = r[n], up = Math.min(p[1], q[1]), low = Math.max(p[1], q[1]);
      for (j = Math.max(0, Math.floor((up + P) / 2) - 1), end = Math.min(h - 1, Math.ceil((low + P) / 2) + 1); j <= end; j++) {
        var y = j * 2 - P + .01;
        if ((p[1] > y) !== (q[1] > y)) (rows[j] || (rows[j] = [])).push((q[0] - p[0]) * (y - p[1]) / (q[1] - p[1]) + p[0]);
      }
    }
    for (j = 0; j < rows.length; j++) {
      var cut = rows[j]; if (!cut) continue;
      cut.sort(function (a, b) { return a - b; });
      for (var c = 0; c + 1 < cut.length; c += 2) for (var x = Math.max(0, Math.ceil((cut[c] + P) / 2)), e = Math.min(w - 1, Math.floor((cut[c + 1] + P) / 2)); x <= e; x++) t[j * w + x] = 1;
    }
  });
  return function (x, y) { var i = Math.round((x + P) / 2), j = Math.round((y + P) / 2); return i >= 0 && j >= 0 && i < w && j < h && t[j * w + i] === 1; };
}
/* least squares cubic through points [t, y], t from -1 to 1 */
function isgCurve(pts) {
  var A = [0, 1, 2, 3].map(function (i) {
    return [0, 1, 2, 3].map(function (j) { return pts.reduce(function (s, p) { return s + Math.pow(p[0], i + j); }, 0); }).concat(pts.reduce(function (s, p) { return s + p[1] * Math.pow(p[0], i); }, 0));
  });
  for (var c = 0; c < 4; c++) {
    if (Math.abs(A[c][c]) < 1e-9) return null;
    for (var r = 0; r < 4; r++) if (r !== c) for (var k = 4, m = A[r][c] / A[c][c]; k >= c; k--) A[r][k] -= m * A[c][k];
  }
  return A.map(function (v, i) { return v[4] / v[i]; });
}
function* isgRoadTry(list, o, first, sea) {
  var FW = o.box[2], FH = o.box[3];
  if (!o.kept) o.kept = { shore: isgNearest(o.shore, o.reach ? o.reach + 62 : 48, FW, FH), bank: isgNearest(o.banks || [], 24, FW, FH), wet: o.wet, over: o.over, road: {} };
  if (!o.kept.rule && o.rule && o.rule.length) o.kept.rule = isgNearest(o.rule, 24, FW, FH);
  var ruled = false;   /* ruled: no letter on a county or ZIP code line (Alex 2026-12-27) */
  var K = o.kept, named = isgNearest([], 24, FW, FH);   /* named: how far the names already placed are */
  var SIDES = [];
  [1, 1.6, 2.4, 3.2].forEach(function (far) { [[-1, 0], [1, 0], [0, -1], [0, 1], [-.5, -1], [.5, -1], [-.5, 1], [.5, 1], [-.9, -.7], [.9, -.7], [-.9, .7], [.9, .7]].forEach(function (d) { SIDES.push([d[0] * (d[1] ? 1 : 1 + (far - 1) / 4), d[1] * far, far]); }); });
  var by = {}, out = [], hh = o.size * .55, afloat = false;
  var toShore = K.shore;
  /* how far a name's cells stay from the shore, or -1 when one is off the frame, on water, on text or beyond the reach */
  function clear(cells, room, loose, far, size, snug) {
    /* a name on its road may stand closer to a shore, as the road itself does; its letters still never touch one */
    var hh = (size || o.size) * .55, air = snug ? 0 : 3;
    for (var t = 0; t < cells.length; t++) {
      var x = cells[t][0], y = cells[t][1];
      if (x < o.box[0] + hh || x > o.box[2] - hh || y < o.box[1] + hh || y > o.box[3] - hh || (!afloat && K.wet(x, y)) || (o.over && (loose > 1 ? false : loose ? K.bank(x, y) < hh + 1 : K.over(x, y) || K.bank(x, y) < hh - (snug ? 1 : 0))) ||
        o.walls.some(function (r) { return x > r[0] - hh && x < r[2] + hh && y > r[1] - hh && y < r[3] + hh; }) ||
        named(x, y) < 2.2 * hh + 6 || (ruled && K.rule(x, y) < hh + 1)) return -1;
      var d = toShore(x, y);
      if (d < hh + air || (o.reach && !far && d > o.reach + 60)) return -1;
      room = Math.min(room, d);
    }
    return room;
  }
  isgJoin(list).forEach(function (r) {
    var e = by[r.name] || (by[r.name] = { name: r.name, lots: r.lots || 0, runs: [], len: 0, home: 1e9 }), pts = [];
    for (var i = 0; i + 1 < r.p.length; i++) {
      var a = r.p[i], b = r.p[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(d / 4));
      for (var k = 0; k < n; k++) pts.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
    }
    pts = pts.map(function (q) {
      /* only the part of the road that is drawn counts */
      var ok = q[0] > o.box[0] && q[0] < o.box[2] && q[1] > o.box[1] && q[1] < o.box[3] && !K.wet(q[0], q[1]) &&
        (r.name === o.own || !o.walls.some(function (r) { return q[0] > r[0] && q[0] < r[2] && q[1] > r[1] && q[1] < r[3]; })) && (!o.reach || toShore(q[0], q[1]) <= o.reach || (r.name === o.own && o.stretch.some(function (z) { return Math.hypot(z[0] - q[0], z[1] - q[1]) < 12; })));
      if (ok && o.from) e.home = Math.min(e.home, Math.hypot(q[0] - o.from[0], q[1] - o.from[1]));
      if (ok) e.len += 4;
      return ok ? q : null;
    });
    e.runs.push(pts);
  });
  function scrap(e) { return !!o.cut && o.cut[e.name] && e.len < 260; }
  var order = Object.keys(by).map(function (k) { return by[k]; }).filter(function (e) { return e.name && (e.len > (o.least || 32) || (e.name === o.own && e.len > 0)); });
  var own = order.filter(function (e) { return e.name === o.own; })[0] || o.from && order.slice().sort(function (a, b) { return a.home - b.home; })[0];
  order.sort(function (a, b) { var i = first.indexOf(a.name), j = first.indexOf(b.name); return (b === own) - (a === own) || (i < 0 ? 99 : i) - (j < 0 ? 99 : j) || a.len / a.name.length - b.len / b.name.length; });
  var all = [];
  Object.keys(by).map(function (k) { return by[k]; }).forEach(function (e) { e.runs.forEach(function (p) { p.forEach(function (q) { if (q) all.push(q); }); }); });
  /* near another road: one table for all of them, holding for every spot its nearest road and the nearest one with another name (this took most of a large map's time road by road) */
  function other(e, x, y, lim) {
    var T = K.road[' two'] || (K.road[' two'] = isgTwoNearest(Object.keys(by).map(function (k) { return by[k].runs; }), 16, FW, FH));
    return T(x, y, e.no) < lim;
  }
  Object.keys(by).forEach(function (k, i) { by[k].no = i; });
  var roadAt = K.all || (K.all = isgNearest(all, 24, FW, FH));
  /* is a spot clearly nearer to this road than to any other */
  function owns(e, x, y, w) {
    function gap(q) { return Math.hypot(Math.max(0, Math.abs(q[0] - x) - w / 2), q[1] - y); }
    var me = 1e9, other = 1e9;
    order.forEach(function (f) { f.runs.forEach(function (p) { p.forEach(function (q) { if (q) { if (f === e) me = Math.min(me, gap(q)); else other = Math.min(other, gap(q)); } }); }); });
    return me < 32 && other > me + 6;
  }
  /* a name set along its road: the stretch it stands on is smoothed to one gentle curve, so the letters stay evenly spaced and never jump at a corner in the data */
  function longer(l) { /* the drawn curve runs on a little, so a wider fallback typeface loses no letter */
    function on(a, b) { var d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [b[0] + (b[0] - a[0]) / d * 14, b[1] + (b[1] - a[1]) / d * 14]; }
    return [on(l[2], l[0])].concat(l, [on(l[l.length - 3], l[l.length - 1])]);
  }
  function bend(e, on, size) {
    var w = isgWide([e.name], size) + 4, n = Math.ceil(w / 4), hh = size * .55, best = null;
    e.runs.forEach(function (p) {
      for (var i = 0; i + n < p.length; i += 2) {
        if (!p[i] || !p[i + n]) continue;
        var c = p.slice(i, i + n + 1);
        if (c.some(function (q) { return !q; })) continue;
        if (c[n][0] < c[0][0]) c.reverse();
        var a = c[0], ux = c[n][0] - a[0], uy = c[n][1] - a[1], chord = Math.hypot(ux, uy);
        if (chord < w * .84) continue;
        ux /= chord; uy /= chord;
        var pts = c.map(function (q) { return [((q[0] - a[0]) * ux + (q[1] - a[1]) * uy) / chord * 2 - 1, (q[1] - a[1]) * ux - (q[0] - a[0]) * uy]; }), f = isgCurve(pts);
        if (!f || pts.some(function (q) { return Math.abs(at(q[0]) - q[1]) > (on ? 2.2 : 4); })) continue;
        var tight = 0;
        for (var t = -1; t <= 1; t += .1) { var s1 = slope(t); tight = Math.max(tight, Math.abs(2 * f[2] + 6 * f[3] * t) * 4 / chord / chord / Math.pow(1 + s1 * s1, 1.5)); }
        if (tight > 1 / (size * 4.5)) continue;
        (on ? [0] : [-(hh + 6.5), hh + 6.5]).forEach(function (d) {
          var line = [], lean = 0;
          for (var t = -1; t <= 1.001; t += .05) {
            var m = slope(t), l = Math.hypot(1, m), x = (t + 1) / 2 * chord - m / l * d, y = at(t) + d / l;
            line.push([a[0] + ux * x - uy * y, a[1] + uy * x + ux * y]);
          }
          var room = clear(line, 34, 0, e === own, size, on);
          if (room < 0) return;
          /* never upside down, never over another road */
          for (var z = 1; z < line.length; z++) if (line[z][0] < line[z - 1][0] - 1.5) return;
          if (line.some(function (q) { return on ? other(e, q[0], q[1], hh + 2) : roadAt(q[0], q[1]) < hh + 2; })) return;
          var score = room - tight * 900 - Math.abs(uy) * 14 + (d < 0 ? 6 : 0) - 8 * (o.spots || []).filter(function (q) { return line.some(function (z) { return Math.hypot(z[0] - q[0], z[1] - q[1]) < hh + 2; }); }).length;
          if (!best || score > best.score) best = { score: score, name: e.name, size: size, on: on, rows: [e.name], line: [line[0], line[line.length - 1]], path: longer(line), cells: line };
        });
      }
      function at(t) { return f[0] + t * (f[1] + t * (f[2] + t * f[3])); }
      function slope(t) { return (f[1] + t * (2 * f[2] + 3 * t * f[3])) * 2 / chord; }
    });
    return best;
  }
  for (var turn = 0; turn < order.length; turn++) { yield; var had = out.length; ruled = !!K.rule; place(order[turn]); if (ruled && out.length === had) { ruled = false; place(order[turn]); } }
  function place(e) {
    if (out.length >= o.max || out.some(function (t) { return t.name === e.name; })) return;
    var best = null, words = e.name.split(' '), forms = [[e.name]];
    /* two lines, never a lone Dr, Rd or N on one of them */
    if (o.every) for (var z = 1; z < words.length; z++) { var two = [words.slice(0, z).join(' '), words.slice(z).join(' ')]; if (two[0].length > 3 && two[1].length > 3 && !/^(Trail|Lane|Road|Drive|Court|Street|Avenue|Circle)$/.test(two[1])) forms.push(two); }
    /* always straight lines of letters, along the road. In turn: the whole name beside a stretch as long as itself; then longer than the stretch it stands on, or in two lines; then in the next lake's water, clear of its shore. Only the property's own road may cross that thin shore */
    /* [rows from, rows to, on the road itself, looseness]: whole name beside the road, whole name on the road, two lines beside it; then the same beside it over the next lake's thin shore or water */
    var small = Math.min(o.size, 10.5), B = o.size;
    /* where the next lake is a grey fill, a name half on and half off it reads badly: every spot fully on land or fully on water goes first */
    /* 'on': along the road's own gentle curve, the road showing through under the letters; 'by': the same curve beside the road */
    (o.filled ? [[0, 1, 0, 0, B], ['on', B], [0, 1, 1, 0, B], [1, 9, 0, 0, B], [0, 1, 0, 1, B], [1, 9, 0, 1, B], [0, 1, 0, 0, small], ['on', small], [0, 1, 1, 0, small], [1, 9, 0, 0, small], [1, 9, 0, 1, small], [0, 1, 1, 1, small], [0, 1, 1, 2, small]] :
      [[0, 1, 0, 0, B, 0, 1], ['on', B], ['by', B], [0, 1, 0, 0, B], [1, 9, 0, 0, B], ['on', small], ['by', small], [0, 1, 0, 1, B], [1, 9, 0, 1, B], [0, 1, 1, 0, B], [0, 1, 1, 2, B], [0, 1, 0, 0, small], [0, 1, 1, 2, small], [1, 9, 0, 0, small], [1, 9, 0, 1, small], [1, 9, 0, 2, small, 1], [0, 9, 0, 2, B]]).forEach(function (way) {
      if (typeof way[0] === 'string') { if (!best) best = bend(e, way[0] === 'on', way[1]); return; }
      var on = way[2], loose = way[3], size = way[4];
      if (best || (loose && !o.over) || (loose > 1 && !on && !way[5] && e !== own)) return;
      (on ? [1, .85, .65, .45, .33] : way[6] ? [1, .85] : [1, .85, .65, .45]).forEach(function (part) { if (!best) forms.slice(way[0], way[1]).forEach(function (rows) {
        var split = rows.length - 1, w = isgWide(rows, size) + 4, tall = split * 6.5, off = hh + 6.5 + tall, steps = Math.ceil(w / 6), n = Math.max(5, Math.ceil(w * part / 4));
        e.runs.forEach(function (p) {
          for (var i = 0; i + n < p.length; i += 2) {
            if (!p[i] || !p[i + n]) continue;
            var c = p.slice(i, i + n + 1);
            if (c.some(function (q) { return !q; })) continue;
            if (c[n][0] < c[0][0]) c.reverse();
            var ux = c[n][0] - c[0][0], uy = c[n][1] - c[0][1], chord = Math.hypot(ux, uy);
            if (chord < n * 4 * .86) continue;
            ux /= chord; uy /= chord;
            var mx = (c[0][0] + c[n][0]) / 2, my = (c[0][1] + c[n][1]) / 2;
            /* how far the road bows to each side of that straight line */
            var bow = c.map(function (q) { return (q[1] - my) * ux - (q[0] - mx) * uy; }), lo = Math.min.apply(0, bow), hi = Math.max.apply(0, bow);
            if (hi - lo > (on ? 12 : 16)) continue;
            (on || !loose || o.strict ? [1] : e === own ? [1, 1.6, 2.2, 2.8, 3.4] : [1, 1.4]).forEach(function (far) { (on ? [(lo + hi) / 2] : [lo - off * far, hi + off * far]).forEach(function (d, below) {
              var x = mx - uy * d, y = my + ux * d, cells = [];
              if (K.wet(x, y) || (!on && roadAt(x, y) < hh + 2)) return;
              rows.forEach(function (z, r) { var h = (r - split / 2) * 13; for (var t = 0; t <= steps; t++) { var k = (t / steps - .5) * w; cells.push([x + ux * k - uy * h, y + uy * k + ux * h]); } });
              var room = clear(cells, 34, loose, e === own, size);
              if (room < 0 || cells.some(function (q) { return on ? other(e, q[0], q[1], size * .55 + 1) : roadAt(q[0], q[1]) < hh + 2; })) return;
              /* level and above the line reads best; buildings under the letters read worst */
              var score = room - (hi - lo) * 2 - Math.abs(uy) * 14 + (below ? 0 : 6) - (far - 1) * 30 - split * 10 - 8 * (o.spots || []).filter(function (q) { return cells.some(function (z) { return Math.hypot(z[0] - q[0], z[1] - q[1]) < hh + 2; }); }).length;
              if (!best || score > best.score) best = { score: score, name: e.name, size: size, on: on, rough: loose > 1, rows: rows, line: [[x - ux * w / 2, y - uy * w / 2], [x + ux * w / 2, y + uy * w / 2]], cells: cells };
            }); });
          }
        });
      }); });
    });
    /* no stretch of the road takes its name: the name stands level in the nearest open land and a thin line ties it to its own road, so it can only be read as that road's. A road is never dropped because its name is hard to place (Alex 2026-12-22, Millicent Point Dr) */
    if (!best && e === own) {
      [0, 1].forEach(function (cross) { if (!best && (!cross || e === own)) forms.forEach(function (rows) {
        var ww = isgWide(rows, o.size) + 4, tall = hh + (rows.length - 1) * 6.5;
        e.runs.forEach(function (p) {
          for (var i = 0; i < p.length; i += 3) if (p[i]) SIDES.forEach(function (side) {
            var c = [p[i][0] + side[0] * (ww / 2 + 6), p[i][1] + side[1] * (tall + 8)], cells = [];
            rows.forEach(function (z, k) { for (var t = -4; t <= 4; t++) cells.push([c[0] + ww * t / 8, c[1] + (k - (rows.length - 1) / 2) * 13]); });
            /* on land before the next lake's water, where it could be read as that lake's name */
            var fee = side[2] * 12 + (rows.length - 1) * 8 + (o.over && cells.some(function (q) { return o.over(q[0], q[1]); }) ? 45 : 0);
            if (best && 20 - fee <= best.score) return;
            var room = clear(cells, 20, 2, e === own);
            if (room < 0 || (best && room - fee <= best.score) || (cross ? e.runs[0].concat.apply([], e.runs) : all).some(function (q) { return q && Math.abs(q[0] - c[0]) < ww / 2 + 1 && Math.abs(q[1] - c[1]) < tall + 1; })) return;
            var score = room - fee;
            if (o.banks && o.banks.some(function (q) { return Math.abs(q[0] - c[0]) < ww / 2 + 2 && Math.abs(q[1] - c[1]) < tall + 2; })) score -= 60;
            if (best && score <= best.score) return;
            if ((e !== own || o.strict) && !owns(e, c[0], c[1], ww)) return;
            best = { score: score, name: e.name, rows: rows, line: [[c[0] - ww / 2, c[1]], [c[0] + ww / 2, c[1]]], cells: cells };
          });
        });
      }); });
    }
    /* on a view zoomed in on the large lake map a road that only passes the corner of the frame stays without a name there: no line for a scrap (Alex 2026-12-24) */
    if (!best && !o.noLine && (o.every && !scrap(e) || e === own)) {
      /* the property's own road always gets its name: with no land in reach, on this lake's own open water */
      [0, 1].forEach(function (last) { if (best || (last && (e !== own || sea < 3))) return; afloat = !!last;
      (sea > 3 ? [B, small] : [B]).forEach(function (type) { var hh = type * .55, gap = type === B ? 13 : 11.5;
      (sea ? [18, 24, 36, 50, 66, 84, 110, 140] : [18, 24, 36, 50, 66]).forEach(function (reach) { if (!best) forms.forEach(function (rows) {
        var ww = isgWide(rows, type) + 4, tall = hh + (rows.length - 1) * gap / 2;
        e.runs.forEach(function (p) { for (var i = 0; i < p.length; i += e === own && o.strict !== undefined ? 1 : 5) if (p[i] && (sea > 2 || !other(e, p[i][0], p[i][1], 12))) for (var a = 0; a < 16; a++) {
          var dx = Math.cos(a * Math.PI / 8), dy = Math.sin(a * Math.PI / 8), q = p[i], end = [q[0] + dx * reach, q[1] + dy * reach], cells = [];
          /* the line meets the middle of the name's nearest side */
          var flat = Math.abs(dx) > .5, x = end[0] + (flat ? (dx > 0 ? 1 : -1) * (ww / 2 + 2) : 0), y = end[1] + (flat ? 0 : (dy > 0 ? 1 : -1) * (tall + 2));
          if (x - ww / 2 < o.box[0] || x + ww / 2 > o.box[2] || y < o.box[1] + tall || y > o.box[3] - tall || (!afloat && K.wet(x, y)) || roadAt(x, y) < hh + 3 || (!sea && K.over && K.over(x, y))) continue;
          rows.forEach(function (z, k) { for (var t = -4; t <= 4; t++) cells.push([x + ww * t / 8, y + (k - (rows.length - 1) / 2) * gap]); });
          var room = clear(cells, 20, sea ? 1 : 0, true, type);
          if (room < 0 || cells.some(function (z) { return roadAt(z[0], z[1]) < hh + 3; })) continue;
          for (var t = 6, ok = true; ok && t < reach; t += 3) {
            var lx = q[0] + dx * t, ly = q[1] + dy * t;
            ok = (afloat || !K.wet(lx, ly)) && (sea || !(o.over && K.over(lx, ly))) && (sea > 1 || !other(e, lx, ly, 5)) && (e === own && o.strict && t < 20 || !o.walls.some(function (r) { return lx > r[0] - 3 && lx < r[2] + 3 && ly > r[1] - 3 && ly < r[3] + 3; })) && named(lx, ly) >= hh + 3;
          }
          if (!ok || (best && room <= best.score)) continue;
          for (t = 6; t < reach; t += 5) cells.push([q[0] + dx * t, q[1] + dy * t]);
          best = { score: room, name: e.name, size: type, rows: rows, line: [[x - ww / 2, y], [x + ww / 2, y]], cells: cells, tie: [[q[0] + dx * 3, q[1] + dy * 3], end] };
        } });
      }); });
      }); }); afloat = false;
    }
    if (best) { out.push(best); best.cells.forEach(named.add); }
  }
  /* roads too short to read here: no name found and only a scrap showing */
  out.bare = order.filter(function (e) { return !scrap(e) && !out.some(function (t) { return t.name === e.name; }); }).map(function (e) { return e.name; });
  out.scraps = Object.keys(by).filter(function (k) { return by[k].len < 120 && !out.some(function (t) { return t.name === k; }); });
  return out;
}

/* Where a highway's sign stands, on both map styles. It never covers water (Alex 2026-12-22: a sign "can't go over where it's covering up important" geography): first a dry spot on its own road, then the same with a smaller sign, then dry land beside the road with a thin line to it.
   o: beside (also just off the road, for Lake Superior), at (points on the road), w and h (the sign at full size), box (left, top, right, bottom it stays inside), taken (boxes to keep off), own and near (tests for this lake's water and any other's), score(x, y, w, h). Returns { x, y, w, h, s, tie } or null. */
function isgSignSpot(o) {
  function free(x, y, w, h) {
    return x - w / 2 >= o.box[0] && x + w / 2 <= o.box[2] && y - h / 2 >= o.box[1] && y + h / 2 <= o.box[3]
      && !o.taken.some(function (b) { return x + w / 2 > b[0] && x - w / 2 < b[2] && y + h / 2 > b[1] && y - h / 2 < b[3]; });
  }
  function dry(x, y, w, h) {
    for (var i = 0, nx = Math.ceil(w / 4), ny = Math.ceil(h / 4); i <= nx; i++) for (var j = 0; j <= ny; j++) {
      var px = x + w * (i / nx - .5), py = y + h * (j / ny - .5);
      if (o.own(px, py) || o.near(px, py)) return false;
    }
    return true;
  }
  var best = null, s, i;
  function offer(x, y, tie) {
    var w = o.w * s, h = o.h * s, c;
    if (!free(x, y, w, h) || !dry(x, y, w + 4, h + 4)) return;
    c = o.score(x, y, w, h) - (tie ? Math.hypot(x - tie[0], y - tie[1]) + (o.beside ? 25 : 0) : 0);
    if (!best || c > best.score) best = { score: c, x: x, y: y, w: w, h: h, s: s, tie: tie && [tie, [x, y]] };
  }
  for (i = 0; i < 3 && !best; i++) {
    s = [1, .85, .72][i];
    o.at.forEach(function (p, k) {
      offer(p[0], p[1]);
      /* beside: a road close along the shore has no room for its sign on the line, so just beside it counts too, touching it or on a short line */
      if (o.beside && k % 2 === 0) for (var a = 0; a < 8; a++) [8, 14, 20, 27, 34].forEach(function (far) {
        var dx = Math.cos(a * Math.PI / 4), dy = Math.sin(a * Math.PI / 4), touch = Math.abs(dx * far) < o.w * s / 2 && Math.abs(dy * far) < o.h * s / 2;
        for (var t = 3; t < far; t += 3) if (o.own(p[0] + dx * t, p[1] + dy * t) || o.near(p[0] + dx * t, p[1] + dy * t)) return;
        offer(p[0] + dx * far, p[1] + dy * far, touch ? null : p);
      });
    });
  }
  for (i = 0; i < 4 && !best && !o.noLine; i++) {
    s = i % 2 ? .75 : 1;
    o.at.forEach(function (p, k) {
      if (k % 3 || p[0] < o.box[0] || p[0] > o.box[2] || p[1] < o.box[1] || p[1] > o.box[3]) return;
      (o.beside ? [26, 36, 48, 62].slice(0, i < 2 ? 3 : 4) : i < 2 ? [26, 36, 48, 62] : [18, 80, 100, 125, 150]).forEach(function (far) { for (var a = 0; a < 16; a++) {
        var dx = Math.cos(a * Math.PI / 8), dy = Math.sin(a * Math.PI / 8);
        for (var t = 3, ok = true; ok && t < far; t += 3) ok = !o.own(p[0] + dx * t, p[1] + dy * t) && !o.near(p[0] + dx * t, p[1] + dy * t);
        if (ok) offer(p[0] + dx * far, p[1] + dy * far, p);
      } });
    });
  }
  return best;
}
/* Lake depth map for a listing page. isgDepthMap(host, data, home, address)
   data: {name, at:[left, top] in EPSG:3071 metres, shore:[rings], lines:[[depth, ring]], max, src,
   land:[[x, y, 'r' ramp or 'c' carry-in]], road:[[name, 1 for a highway, [x, y, x, y ...], waterfront lots on it]] (one with fewer than two lots is drawn only for a listing on it), info:[[heading, [[label, value, link for the label]], 1 to stand on the left under the legend, link for the heading]],
   next:[[name, page, [x, y, x, y ...], edges it shares with this lake (none: a separate lake close by)]], open:[[ring, vertex]]: water that runs on into the next lake, where the outline is not a shore,
   page: the lake's own page}; rings and points are metres from `at`, y down.
   home: optional [x, y] in the same metres; without it there is no marker and no "This property".
   address: optional, the listing's own address; the road it names is always drawn and named, and the map reaches out to it.
   The element picks its own arrangement: it tries every place for the title and the legend around this lake's shape,
   at the width it is given, and keeps the one that shows the lake largest without any text touching the water. */
/* room: gives the height in px the whole section may take, so it is seen at once with no scrolling (left out: no limit) */
function isgDepthMap(host, data, home, address, room) {
  var NS = 'http://www.w3.org/2000/svg';
  /* a home the listing service places miles from its own road: the lake file says where it stands (put: [[number, street, x, y]]) */
  (data.put || []).forEach(function (p) { if (home && String(address || '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').indexOf(p[0] + ' ' + p[1] + ' ') === 0) home = [p[2], p[3]]; });
  /* a very large, many-armed lake is only ever seen whole here: the calm outline and depths made for that distance (far.py), or its shores merge into a black tangle */
  var CALM = data.far && data.far.shore.length ? 1 : 0;
  if (CALM) {
    var ring = function (f) { var r = []; for (var i = 0; i < f.length; i += 2) r.push([f[i], f[i + 1]]); return r; };
    data = Object.assign({}, data, { shore: data.far.shore.map(ring), lines: data.far.lines.map(function (l) { return [l[0], ring(l[1])]; }), open: [], bld: [] });
  }
  /* surveys differ in line spacing, so a pattern belongs to a line's place (shallowest first), never to a depth */
  /* never a solid one: only the shoreline is solid */
  var STYLE = [['11 4', 1.1], ['5 3', 1.2], ['2 2.5', 1.4], ['0.1 4.5', 2.2], ['9 3 1.5 3', 1.3]];
  var DEPTHS = data.lines.map(function (l) { return l[0]; }).sort(function (a, b) { return a - b; })
    .filter(function (d, i, a) { return !i || d !== a[i - 1]; });
  var GAP = 14, EDGE = 3, RIM = 30,   /* land shown above and below a lake that fills the height of the facts */
     LAND = data.land || [];
  /* room each marker needs around its point, px: left, top, right, bottom. The pin stands on its point. */
  var PIN = [14, 38, 14, 3], BADGE = [10, 10, 10, 10];
  var marks = LAND.map(function (p) { return [p, BADGE]; });
  if (home) marks.push([home, PIN]);
  /* the property's own road, and the stretch of it nearest the property: the map always has room for both */
  var OWN = isgOwnRoad(data.road, address), stretch = [], WAY = OWN && data.way && data.way[OWN] || [],
    ROADS = (data.road || []).filter(function (r) { return r[0] === OWN && (OWN || !data.city) || !r[4] && (r[1] || r[3] > 1); })
      .concat(WAY.map(function (p) { return ['', 0, p, 0]; }));   /* r[4]: a highway that is neither a main road nor a way to the lake (superior-roads.py) */
  if (home && OWN) stretch = nearestStretch(data.road.filter(function (r) { return r[0] === OWN; }), home, 160, 700);
  var HANG = [];
  var stay = marks.concat(stretch.map(function (p) { return [p, [18, 26, 18, 18]]; }));
  /* when its name finds no room, the map is laid out again with room kept above, below or beside that stretch, one after the other */
  var WIDE = OWN.length * 6.6 + 22, ROOMS = stretch.length ? [null, [18, 46, 18, 18], [18, 26, 18, 40], [18, 26, WIDE, 18], [WIDE, 26, 18, 18]] : [null],
    SKIRTS = [[0, 0, 84, 50], [0, 0, 0, 44], [0, 60, 0, 60], [0, 0, 60, 0], [40, 30, 60, 60]];

  function wayIn() {
    if (!home || !data.city) return [];
    function off(p, i) { return Math.hypot(p[i] - home[0], p[i + 1] - home[1]); }
    var p = WAY.slice().sort(function (a, b) { return Math.min(off(a, 0), off(a, a.length - 2)) - Math.min(off(b, 0), off(b, b.length - 2)); })[0] || [], out = [];
    /* its road is not known: the highway nearest the home */
    if (!p.length) p = [].concat.apply([], nearestStretch(ROADS.filter(function (r) { return /^(US )?Hwy /.test(r[0]); }), home, 160, 1e9));
    for (var i = 0; i < p.length; i += 2) out.push([[p[i], p[i + 1]], [18, 12, 18, 26]]);
    /* a highway miles inland would leave the shore too small to read: there the road runs off the edge of the map */
    var far = out.reduce(function (m, q) { return Math.max(m, x0 - q[0][0], q[0][0] - x1, y0 - q[0][1], q[0][1] - y1); }, 0);
    return far > .35 * Math.max(x1 - x0, y1 - y0) ? [] : out;
  }

  /* the shades of the lake pages (lake-map.js): deepest water #0C0F24, lighter with every step toward the shore. i: how many depth lines lie shallower */
  function shade(i) {
    var k = .6 * (1 - i / DEPTHS.length);
    return '#' + [[12, 143], [15, 166], [36, 232]].map(function (c) { return ('0' + Math.round(c[0] + (c[1] - c[0]) * k).toString(16)).slice(-2); }).join('');
  }
  function style(d) {
    var st = STYLE[DEPTHS.indexOf(d) % STYLE.length];
    return { 'stroke-width': st[1], 'stroke-dasharray': st[0], 'stroke-linecap': st[0] === '0.1 4.5' ? 'round' : 'butt' };
  }
  function area(r) {
    for (var i = 0, a = 0; i < r.length; i++) { var p = r[i], q = r[(i + 1) % r.length]; a += p[0] * q[1] - q[0] * p[1]; }
    return Math.abs(a / 2);
  }
  function inside(p, r) {
    for (var i = 0, j = r.length - 1, c = false; i < r.length; j = i++)
      if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c;
    return c;
  }
  /* the part of a road within `half` metres either way of its point nearest p, or nothing when that point is over `most` metres off */
  function nearestStretch(runs, p, half, most) {
    var best = null;
    runs.forEach(function (r) {
      for (var i = 0, q = []; i + 3 < r[2].length; i += 2) {
        var a = [r[2][i], r[2][i + 1]], b = [r[2][i + 2], r[2][i + 3]], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 20));
        for (var k = 0; k < n; k++) q.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
      }
      q.forEach(function (c, i) { var d = Math.hypot(c[0] - p[0], c[1] - p[1]); if (!best || d < best.d) best = { d: d, q: q, i: i }; });
    });
    if (!best || best.d > most) return [];
    return best.q.filter(function (c, i) { return Math.abs(i - best.i) * 20 <= half; });
  }
  /* points along a ring no further apart than `step` */
  function dense(r, step, cut) {   /* cut: a line that runs off the map, so its two ends are not joined */
    var out = [];
    r.forEach(function (p, i) {
      if (cut && i === r.length - 1) { out.push(p); return; }
      var q = r[(i + 1) % r.length], n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / step));
      for (var k = 0; k < n; k++) out.push([p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n]);
    });
    return out;
  }
  var water = [], islands = [];
  data.shore.forEach(function (r, i) {
    (data.shore.some(function (o, j) { return i !== j && area(o) > area(r) && inside(r[0], o); }) ? islands : water).push(r);
  });
  var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  water.forEach(function (r) {
    r.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
  });
  /* Lake Superior: how the home's road reaches the highway stays in the picture, so no road there hangs loose (superior-links.py) */
  var LINK = wayIn();
  if (data.city) HANG = signRoom();
  stay = HANG.concat(LINK, stay);
  stay.forEach(function (m) { var p = m[0]; x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
  var LW = x1 - x0, LH = y1 - y0;
  /* Lake Superior: land kept free for highway signs. One that only just enters the map hangs from the road it leaves; one that joins two towns stands midway between them, off the shore */
  function signRoom() {
    var out = [], runs = {}, towns = data.city.filter(function (c) { return c[0] > x0 && c[0] < x1 && c[1] > y0 - 500 && c[1] < y1 + 500; });
    function wet(x, y) { return water.some(function (r) { return inside([x, y], r); }) && !islands.some(function (r) { return inside([x, y], r); }); }
    ROADS.forEach(function (r) { if (/^(US )?Hwy /.test(r[0])) (runs[r[0]] = runs[r[0]] || []).push(r[2]); });
    Object.keys(runs).forEach(function (k) {
      var pts = [], p = runs[k][0], n = p.length, best = null;
      if (runs[k].length === 1 && Math.hypot(p[0] - p[n - 2], p[1] - p[n - 1]) < 2500) { out.push([p[1] < p[n - 1] ? [p[0], p[1]] : [p[n - 2], p[n - 1]], [20, 0, 20, 46], k]); return; }
      runs[k].forEach(function (p) { for (var i = 0; i < p.length; i += 2) pts.push([p[i], p[i + 1]]); });
      towns.forEach(function (a, i) { towns.slice(i + 1).forEach(function (b) {
        var d = Math.hypot(a[0] - b[0], a[1] - b[1]), far = home ? Math.hypot((a[0] + b[0]) / 2 - home[0], (a[1] + b[1]) / 2 - home[1]) : 0;
        if (![a, b].every(function (t) { return pts.some(function (q) { return Math.hypot(q[0] - t[0], q[1] - t[1]) < 1500; }); })) return;
        pts.forEach(function (q) {
          var m = Math.hypot(a[0] - q[0], a[1] - q[1]), o = Math.hypot(b[0] - q[0], b[1] - q[1]), v = Math.abs(m - o) / d + far / 1e5;
          if (m + o < d * 1.7 && (!best || v < best.v)) best = { v: v, q: q };
        });
      }); });
      if (!best) return;
      var q = best.q, west = wet(q[0] - 900, q[1]), east = wet(q[0] + 900, q[1]);
      if (west !== east) out.push([q, west ? [0, 12, 56, 12] : [56, 12, 0, 12], k]);
    });
    return out;
  }

  function el(tag, attrs, parent, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    parent.appendChild(e);
    return e;
  }
  function div(cls, parent, text) {
    var e = document.createElement('div');
    e.className = cls;
    if (text) e.textContent = text;
    parent.appendChild(e);
    return e;
  }

  /* the property is an open pin drawn with the shore's own line and a landing a small square badge, so they differ by shape and size, not color */
  function pin(g, x, y) {
    var d = 'M0 0L-10.1 -18.8A11.5 11.5 0 1 1 10.1 -18.8Z', at = 'translate(' + x + ' ' + (y - 1) + ')';
    /* solid brand blue, no outline: only black and white things are outlined */
    if (CALM) el('path', { d: d, transform: at, fill: 'none', stroke: '#fff', 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);   /* white behind it, or it is lost on shaded water */
    el('path', { d: d, transform: at, fill: '#283362' }, g);
    el('circle', { cx: x, cy: y - 25.3, r: 5, fill: '#fff' }, g);
  }
  function badge(g, x, y, kind) {
    var b = el('g', { transform: 'translate(' + (x - 9) + ' ' + (y - 9) + ')' }, g), ramp = kind !== 'c';
    el('rect', { x: -1, y: -1, width: 20, height: 20, rx: 4, fill: '#fff' }, b);
    el('rect', { x: .75, y: .75, width: 16.5, height: 16.5, rx: 3, fill: ramp ? '#111' : '#fff', stroke: '#111', 'stroke-width': 1.5 }, b);
    el('path', { d: ramp ? 'M3.5 9.5H14.5L12.5 13.5H5.5ZM6 8.5V5H9.5L11.5 8.5Z' : 'M3 7Q9 15 15 7Q9 10 3 7Z', fill: ramp ? '#fff' : '#111' }, b);
  }

  /* classified trout water: the river itself in blue, its pattern telling the class: 1 unbroken, 2 long dashes, 3 short ones */
  var TROUT = data.trout || [], BLUE = '#2a72d4';
  function trout(k, wide) { return Object.assign({ fill: 'none', stroke: BLUE, 'stroke-width': wide, 'stroke-linejoin': 'round' }, k === 1 ? {} : { 'stroke-dasharray': k === 2 ? '9 4' : '3 4' }); }

  host.classList.add('isg-dm');
  host.textContent = '';
  var frame = div('isg-dm-frame', host), title = div('isg-dm-title', frame);
  div('isg-dm-name', title, data.name);
  if (data.page) {
    var go = document.createElement('a');
    go.className = 'isg-dm-go'; go.href = data.page; go.textContent = 'See More'; go.setAttribute('aria-label', 'See more about ' + data.name);
    title.appendChild(go);
  }
  var legend = div('isg-dm-legend', frame);
  var keys = div('isg-dm-keys', legend), who = div('isg-dm-set', keys), deep = div('isg-dm-set', keys);
  function key(text, shape, tall) {
    var d = div('isg-dm-key', tall ? who : deep), g = el('svg', { width: 26, height: tall || 14, 'aria-hidden': 'true' }, d);
    shape(g);
    d.appendChild(document.createTextNode(text));
  }
  if (home) key('This property', function (g) { g.setAttribute('viewBox', '-18 -38 36 40'); pin(g, 0, 0); }, 28);
  [['r', 'Public boat landing'], ['c', 'Public carry-in']].forEach(function (k) {
    if (LAND.some(function (p) { return (p[2] === 'c') === (k[0] === 'c'); })) key(k[1], function (g) { badge(g, 13, 10, k[0]); }, 20);
  });
  [1, 2, 3].forEach(function (k) { if (TROUT.some(function (t) { return t[0] === k; })) key('Class ' + k + ' trout water', function (g) { el('path', { d: 'M0 10H26', fill: 'none', stroke: '#111', 'stroke-width': 1.2 }, g); el('path', Object.assign({ d: 'M0 10H26' }, trout(k, 4)), g); }, 20); });
  if (!who.firstChild) who.remove();
  if (CALM) [0].concat(DEPTHS).forEach(function (d, i, a) {
    key(a[i + 1] ? d + ' to ' + a[i + 1] + ' ft' : d + ' ft or more', function (g) { el('rect', { x: 1, y: 0, width: 24, height: 14, fill: shade(i) }, g); });
  });
  else DEPTHS.forEach(function (d) {
    key(d + ' ft', function (g) { el('path', Object.assign({ d: 'M1 7H25', stroke: '#000' }, style(d)), g); });
  });
  /* the deepest point is a row in the lake facts; a lake without facts yet has it under its depth lines */
  var facts = (data.info || []).map(function (g) {
    return g[0] === 'The lake' && !data.city ? [g[0], [].concat(g[1].slice(0, 1), [['Max depth', data.max + ' ft']], g[1].slice(1))].concat(g.slice(2)) : g;
  });
  if (!facts.length && !data.river) div('isg-dm-key', deep, 'Deepest point ' + data.max + ' ft');
  /* lake and shoreline facts, in the space the lake's shape leaves empty. On a phone the first few show and a button opens the rest. */
  var info = null, cols = [], page = 0, PAGES = [], groups = facts.map(function (g) {
    if (!info) { info = div('isg-dm-info', frame); cols = [div('isg-dm-part', info), div('isg-dm-part', info)]; }
    var d = div('isg-dm-group', cols[g[2] ? 1 : 0]);
    var top = div('isg-dm-head', d, g[3] ? '' : g[0]);
    if (g[3]) { var up = document.createElement('a'); up.href = g[3]; up.textContent = g[0]; top.appendChild(up); }
    g[1].forEach(function (r) { var f = div('isg-dm-fact' + (r[2] ? ' isg-dm-to' : /%$/.test(r[0]) ? ' isg-dm-pct' : ''), d); var k = div('isg-dm-k', f, r[2] ? '' : r[0]);
      if (r[2]) { var a = document.createElement('a'); a.href = r[2]; a.textContent = r[0]; k.appendChild(a); }
      div('isg-dm-v', f, r[1]); });
    return d;
  });
  if (info) {
    var more = document.createElement('button');
    more.type = 'button'; more.className = 'isg-dm-go isg-dm-more'; more.textContent = 'More facts';
    more.addEventListener('click', function () { page = (page + 1) % PAGES.length; turn(); });
    info.appendChild(more);
  }
  var TALL = .45;   /* on a phone the lake comes first: a taller map costs less than a smaller lake */
  var svg = null, drawn = null, most = 1e9, SIZES = {}, drawnAt = 0, firstAt = 0, lastW = 0, nameBoxes = [], isleBoxes = [], written = [], unnamed = [];
  var next = (data.next || []).map(function (n) {
    for (var i = 0, p = []; i < n[2].length; i += 2) p.push([n[2][i], n[2][i + 1]]);
    return { name: n[0], page: n[1], ring: p, open: n[3] };
  });

  /* outline points used for the room test, thinned to what a screen can show */
  var hull;
  /* land kept clear past the lake's farthest points, px: left, top, right, bottom, so short roads close to the shore have room for their names */
  function keepRoom(pad, skirt) {
    if (pad) stay = HANG.concat(marks, LINK, stretch.map(function (p, i) { return [p, i === stretch.length >> 1 ? pad : [18, 26, 18, 18]]; }));
    else stay = HANG.concat(marks, LINK, stretch.map(function (p) { return [p, [18, 26, 18, 18]]; }));
    hull = [].concat.apply([], water.map(function (r) { return dense(r, Math.max(LW, LH) / 160); }));
    if (skirt) {
      var q = [].concat.apply([], water), end = function (k, d) { return q.reduce(function (a, b) { return (b[k] - a[k]) * d > 0 ? b : a; }); };
      stay = stay.concat([[end(0, -1), [skirt[0], 0, 0, 0]], [end(1, -1), [0, skirt[1], 0, 0]], [end(0, 1), [0, 0, skirt[2], 0]], [end(1, 1), [0, 0, 0, skirt[3]]]]);
    }
    stay.forEach(function (m) { var p = m[0], b = m[1]; [-b[0], 0, b[2]].forEach(function (x) { [-b[1], b[3]].forEach(function (y) { hull.push([p[0], p[1], x, y]); }); }); });
  }

  function size(cls) {
    legend.className = 'isg-dm-legend ' + cls;
    return { w: Math.ceil(legend.offsetWidth), h: Math.ceil(legend.offsetHeight) };
  }

  /* what the facts block shows: `rows` holds, for each group, the first and last fact shown, or null for a group left out */
  function show(rows, button) {
    var first = true;
    cols.forEach(function (c, k) {
      var any = false;
      [].forEach.call(c.children, function (d) {
        var i = groups.indexOf(d), r = rows ? rows[i] : [0, 1e9];
        d.style.display = r ? '' : 'none';
        d.style.marginTop = r && rows ? (first ? 0 : 18) + 'px' : '';
        if (r) { any = true; first = false; }
        [].forEach.call(d.children, function (f, n) {
          f.style.display = !n || (r && n - 1 >= r[0] && n - 1 <= r[1]) ? '' : 'none';
          f.style.borderTop = n && r && n - 1 === r[0] ? '0' : '';
        });
      });
      c.style.display = any ? '' : 'none';
      c.style.marginTop = rows ? '0' : '';
    });
    more.style.display = button ? 'block' : 'none';
  }
  /* the facts block as it would stand: cls side (everything down the right), split (the lake's facts right, the shoreline's under the legend) or foot.
     o.tight: rows closer together. o.rows: on a phone, how many facts show under the map. o.fit: facts beside the map turn in pages of this height. */
  function infoSize(cls, w, o) {
    o = o || {};
    var id = [cls, w, o.tight, o.rows, o.fit].join(), fold = cls === 'foot' && w < 600, few = fold && data.river && facts.reduce(function (n, g) { return n + g[1].length; }, 0) < 5;   /* a small river's few facts all show, with no button */
    info.className = 'isg-dm-info isg-dm-' + cls + (fold ? ' isg-dm-fold' : '') + (o.tight ? ' isg-dm-tight' : '');
    info.style.width = w + 'px';
    var last = cols[1], out = { cls: cls, w: w, o: o };
    if (cls !== 'split') last.style.cssText = '';
    if (o.fit) out.pages = SIZES[id] ? SIZES[id].pages : pagesOf(o.fit);
    show(few ? null : o.fit ? out.pages[page] || out.pages[0] : fold ? groups.map(function (d, i) { return i || !o.rows ? null : [0, o.rows - 1]; }) : null, !few && fold || (o.fit && out.pages.length > 1));
    if (!SIZES[id]) SIZES[id] = Object.assign(out, { h: o.fit || Math.ceil(info.offsetHeight), low: cls === 'split' ? Math.ceil(last.offsetHeight) : 0 });
    return SIZES[id];
  }
  /* the facts cut into pages no taller than `most`: a group stays whole when it can, and its heading is repeated when it can't */
  function pagesOf(most) {
    show(null, true);
    var free = most - more.offsetHeight - 14, pages = [], rows = null, used = 0;
    function fresh() { rows = groups.map(function () { return null; }); pages.push(rows); used = 0; }
    fresh();
    groups.forEach(function (d, i) {
      var hs = [].map.call(d.children, function (f) { return f.offsetHeight; }), all = hs.reduce(function (a, b) { return a + b; });
      if (used && used + 18 + all > free) fresh();
      used += (used ? 18 : 0) + hs[0];
      for (var n = 1; n < hs.length; n++) {
        if (rows[i] && used + hs[n] > free) { fresh(); used = hs[0]; }
        rows[i] = [rows[i] ? rows[i][0] : n - 1, n - 1];
        used += hs[n];
      }
    });
    return pages;
  }
  /* the button turns the pages: beside the map only the facts change; on a phone the facts take the map's place, in a section of the same height */
  function turn() {
    var L = drawn, W = lastW, fold = L.al !== 'side' && W < 600, on = fold && page > 0;
    legend.style.visibility = svg.style.visibility = on ? 'hidden' : '';
    if (on) {
      show(PAGES[page], true);
      info.style.top = title.offsetHeight + 18 + 'px';
      more.style.marginTop = '14px';
      more.style.marginTop = Math.max(14, L.H - title.offsetHeight - 18 - info.offsetHeight + 14) + 'px';
    } else {
      more.style.marginTop = '';
      infoSize(L.info.cls, L.info.w, L.info.o);
      info.style.top = L.iy + 'px';
      if (L.al === 'side') spread(L, W);
    }
    more.textContent = PAGES.length > 1 && page === PAGES.length - 1 ? 'Fewer facts' : 'More facts';
    more.setAttribute('aria-expanded', String(page > 0));
  }

  /* the roomiest layout that fits the height: first as it is, then with closer rows, then with some of the facts behind the button.
     A lake is not drawn more than a fifth smaller only to keep every fact in view. */
  function arrange(W) {
    var best = layout(W, 1e9, 0);
    if (best.H <= most) return best;
    for (var cap = most, all = []; !all.length; cap += 40) all = [0, 1, 2].map(function (k) { return layout(W, cap, k); }).filter(Boolean);
    var top = Math.max.apply(0, all.map(function (L) { return L.s; }));
    return all.filter(function (L) { return L.s >= top * .8; })[0];
  }
  function layout(W, cap, step) {
    var T = { w: Math.ceil(title.offsetWidth), h: Math.ceil(title.offsetHeight) };
    var row = size('isg-dm-row'), col = size('isg-dm-col'), narrow = W < 600;
    /* the lake is drawn as large as its space allows: with facts beside it, as tall as they are; else up to this height */
    var maxH = narrow ? Math.min(W, 480) : info ? 500 : 420, best = null;
    var legends = ['under', 'bl', 'br', 'tr', 'row'];
    var sides = [];
    if (info && W >= 600) [300, 260, 230].forEach(function (w) { 
      var o = { tight: step > 0 };
      if (step > 1) return sides.push(infoSize('side', w, { tight: true, fit: cap }));
      sides.push(infoSize('side', w, o)); if (cols[1].firstChild) sides.push(infoSize('split', w, o));
    });
    /* under the map: on a phone the first facts, fewer when the height is short */
    var feet = !info ? [null] : W >= 600 ? [infoSize('foot', W, { tight: step > 0 })] : [[3], [2, 1], [0]][step].map(function (n) { return infoSize('foot', W, { rows: n, tight: step > 0 }); });
    var tall = sides.reduce(function (m, d) { return Math.max(m, d.h - 2 * RIM); }, maxH), full = Math.min((W - 2 * EDGE) / LW, Math.min(tall, cap) / LH);
    for (var cut = 0; cut < 27; cut++) {
      var s = full * (1 - cut * .035), w = LW * s, h = LH * s, over = [0, 0, 0, 0];
      stay.forEach(function (m) {
        var x = (m[0][0] - x0) * s, y = (m[0][1] - y0) * s, b = m[1];
        over = [Math.max(over[0], b[0] - x), Math.max(over[1], b[1] - y), Math.max(over[2], x + b[2] - w), Math.max(over[3], y + b[3] - h)];
      });
      if (w + over[0] + over[2] + 2 * EDGE > W + .5) continue;
      ['mid', 'beside', 'right', 'left'].concat(sides).forEach(function (al) {
        var side = al.cls ? al : null;
        if (h > (side ? Math.max(maxH, side.h - 2 * RIM) : maxH) + 1) return;
        var split = side && side.low, free = Math.max(T.w, col.w, split ? side.w : 0) + GAP;   /* beside: centred in the space next to the text */
        if (al === 'beside' && w + EDGE > W - free) return;
        if (side && w > W - side.w - 2 * GAP - (split ? side.w + RIM : 0)) return;
        /* facts down the right side: the lake sits in the middle of what is left, or tight against them */
        var ox = side ? Math.max(EDGE, (Math.min(free, W - side.w - GAP - w) + W - side.w - GAP - w) / 2) : al === 'mid' ? (W - w) / 2 : al === 'beside' ? (W + free - w) / 2 : al === 'right' ? W - w - EDGE : EDGE;
        ox = Math.max(EDGE + over[0], Math.min(ox, W - w - over[2] - (side ? side.w + GAP : EDGE)));
        /* highest and lowest water inside an x range, so a text block's distance is one look-up */
        function top(a, b) {
          var m = 1e9;
          hull.forEach(function (p) { var x = ox + (p[0] - x0) * s + (p[2] || 0); if (x > a - GAP && x < b + GAP) m = Math.min(m, (p[1] - y0) * s + (p[3] || 0)); });
          return m;
        }
        function bottom(a, b) {
          var m = -1e9;
          hull.forEach(function (p) { var x = ox + (p[0] - x0) * s + (p[2] || 0); if (x > a - GAP && x < b + GAP) m = Math.max(m, (p[1] - y0) * s + (p[3] || 0)); });
          return m;
        }
        legends.forEach(function (lg) {
          if (side && lg !== 'under' && (lg !== 'bl' || split)) return;
          var under = lg === 'under', bw = under ? Math.max(T.w, col.w) : T.w, bh = under ? T.h + 16 + col.h : T.h;
          if (lg === 'tr' && T.w + col.w + 40 > W) return;
          var oy = Math.max(EDGE + over[1], bh + GAP - top(0, bw));
          if (lg === 'tr') oy = Math.max(oy, col.h + GAP - top(W - col.w, W));
          var H = Math.max(oy + h + over[3] + EDGE, bh), lx = 0, ly = T.h + 16;
          if (lg === 'tr') { lx = W - col.w; ly = 0; H = Math.max(H, col.h); }
          if (lg === 'bl' || lg === 'br') {
            lx = lg === 'bl' ? 0 : W - col.w;
            ly = Math.max(oy + bottom(lx, lx + col.w) + GAP, H - col.h, lg === 'bl' ? T.h + 24 : 0);
            H = Math.max(H, ly + col.h);
          }
          if (lg === 'row') {
            ly = Math.max(oy + bottom(0, row.w) + GAP, H - row.h, T.h + 24);
            H = Math.max(H, ly + row.h);
          }
          var iy = 0;
          var low = 0;
          if (side) {
            if (ox + w + over[2] + GAP > W - side.w) return;
            H = Math.max(H, side.h);
            /* a column under the title can be the tallest thing here: its height counts before the lake is centred */
            if (split) H = Math.max(H, bh + 24 + side.low);
            /* spare height is shared above and below the lake */
            oy += Math.max(0, (H - oy - h - over[3] - EDGE) / 2);
            /* the legend under the lake moves down with it */
            if (lg === 'bl') { ly = Math.max(ly, oy + bottom(0, col.w) + GAP); H = Math.max(H, ly + col.h); }
            if (split) {
              low = Math.max(bh + 24, oy + bottom(0, side.w) + GAP);
              H = Math.max(H, low + side.low);
              low = Math.min(low, H - side.low);
            }
          }
          else {
            var M = H, foot = feet.filter(function (f) { return !f || M + 22 + f.h <= cap; })[0];
            if (foot) { iy = H + 22; H = iy + foot.h; }
          }
          if (H > cap || (!side && !foot && info)) return;
          var score = s / full - (narrow ? TALL : .8) * H / maxH - (side ? (split ? 0 : .04) + (300 - side.w) / 1500 : { mid: .02, beside: 0, right: .04, left: .05 }[al]) - { under: 0, bl: .03, br: .03, tr: .05, row: narrow ? -.02 : .05 }[lg];
          if (!best || score > best.score) best = { M: iy ? iy - 22 : Math.ceil(H), open: split && top(0, side.w) > 1e8, score: score, s: s, ox: ox, oy: oy, H: Math.ceil(H), lg: lg, lx: lx, ly: ly, al: side ? 'side' : al, info: side || foot, iy: iy, low: low };
        });
      });
    }
    return best;
  }

  /* the roads the waterfront lots are on, and highways (chosen when the lake file is built): a thick pale grey line without edges, so never mistaken for a shore (one black line) or a dashed depth line.
     They only use space the lake leaves free: none runs under text, across the water or past the frame. */
  /* an outline without the edges that are open water */
  function banks(r, open, X, Y) {
    for (var i = 0, n = r.length, d = '', on = false, first = open.length ? open[0] + 1 : 0; i < n; i++) {
      var k = (first + i) % n, p = r[k], q = r[(k + 1) % n];
      if (open.indexOf(k) >= 0) { on = false; continue; }
      if (!on) d += 'M' + X(p).toFixed(1) + ' ' + Y(p).toFixed(1);
      on = true;
      d += 'L' + X(q).toFixed(1) + ' ' + Y(q).toFixed(1);
    }
    return d + (open.length ? '' : 'Z');
  }
  /* what a line outside the lake may cover: it fades with distance from this lake and before it reaches any text; `whole` is a path that shows at any distance. Returns the text boxes. */
  function fade(id, W, H, lake, reach, g, whole, col) {   /* reach 0: no limit, only the frame and the text end it */
    var m = el('mask', { id: id, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: W, height: H }, g);
    [['f', 9], ['w', 3]].forEach(function (b) { el('feGaussianBlur', { stdDeviation: b[1] }, el('filter', { id: id + b[0], filterUnits: 'userSpaceOnUse', x: -60, y: -60, width: W + 120, height: H + 120 }, g)); });
    if (reach) el('path', { d: lake, fill: '#fff', stroke: '#fff', 'stroke-width': 2 * reach, 'stroke-linejoin': 'round', filter: 'url(#' + id + 'f)' }, m);
    else el('path', { d: 'M0 0H' + W + 'V' + H + 'H0Z', fill: '#fff' }, m);
    if (whole) el('path', { d: whole, fill: 'none', stroke: '#fff', 'stroke-width': 24, 'stroke-linecap': 'round', filter: 'url(#' + id + 'w)' }, m);
    el('path', { d: lake, fill: '#000', 'fill-rule': data.city ? 'evenodd' : 'nonzero', stroke: '#000', 'stroke-width': 3 }, m);
    var f = frame.getBoundingClientRect(), t = el('g', { filter: 'url(#' + id + 'w)' }, m);
    el('path', { d: 'M0 0H' + W + 'V' + H + 'H0Z', fill: 'none', stroke: '#000', 'stroke-width': reach ? 12 : 22 }, reach ? t : el('g', { filter: 'url(#' + id + 'f)' }, m));
    return [title].concat([].slice.call(legend.querySelectorAll('.isg-dm-key')), groups, info ? [more] : [], col).filter(function (e) { return e.length || e.offsetHeight; }).map(function (e) {
      var r = e.length ? null : e.getBoundingClientRect(), b = r ? [r.left - f.left - 8, r.top - f.top - 6, r.right - f.left + 8, r.bottom - f.top + 6] : e;
      el('rect', { x: b[0], y: b[1], width: b[2] - b[0], height: b[3] - b[1], fill: '#000' }, t);
      return b;
    });
  }
  /* where the water runs on into another lake, or a separate lake lies close by, that lake shows as a fine grey shoreline with its name, linked to its page.
     It takes all the space the frame leaves free, and fades only at the frame and before text. */
  /* a neighboring shore as the pieces that lie in the frame, in points about 5 px apart; open edges and scraps under about 45 px are left out */
  function strands(n, X, Y, W, H) {
    var out = [], run = [], N = n.ring.length, first = n.open.length ? n.open[0] + 1 : 0;
    function end() { if (run.length) out.push(run); run = []; }
    function add(p) { if (p[0] > -2 && p[0] < W + 2 && p[1] > -2 && p[1] < H + 2) run.push(p); else end(); }
    for (var i = 0; i < N; i++) {
      var k = (first + i) % N, a = n.ring[k], b = n.ring[(k + 1) % N];
      if (n.open.indexOf(k) >= 0) { end(); continue; }
      a = [X(a), Y(a)]; b = [X(b), Y(b)];
      if (!run.length) add(a);
      for (var t = 1, m = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 5)); t <= m; t++) add([a[0] + (b[0] - a[0]) * t / m, a[1] + (b[1] - a[1]) * t / m]);
    }
    end();
    return out;
  }
  function onward(W, L, X, Y, path, s) {
    if (!next.length) return;
    var id = 'dn' + Math.random().toString(36).slice(2), g = el('g', { 'class': 'isg-dm-next' }, svg), walls = fade(id, W, L.M, COAST.map(path).join(''), 0, g, '', L.cols);
    var shore = [].concat.apply([], water.map(function (r) { return dense(r.map(function (p) { return [X(p), Y(p)]; }), 5); }));
    marks.forEach(function (k) { var b = k[1], x = X(k[0]), y = Y(k[0]); walls.push([x - b[0] - 2, y - b[1] - 2, x + b[2] + 2, y + b[3] + 2]); });
    /* what a name beside a lake keeps off: the drawn roads and every shore */
    var lines = shore.slice();
    next.forEach(function (n) { lines = lines.concat(dense(n.ring.map(function (p) { return [X(p), Y(p)]; }), 6)); });
    ROADS.forEach(function (r) { for (var i = 0, p = []; i < r[2].length; i += 2) p.push([X([r[2][i], 0]), Y([0, r[2][i + 1]])]); lines = lines.concat(dense(p.concat(p.slice(1, -1).reverse()), 6)); });
    function shows(p) { return p[0] > -9 && p[0] < W + 9 && p[1] > -9 && p[1] < L.M + 9; }
    lines = lines.filter(shows);
    function pixels(r) { return r.map(function (p) { return [X(p), Y(p)]; }); }
    var lakes = isgWithin(next.map(function (n) { return pixels(n.ring); }).concat(water.map(pixels)), W, L.M), toShore = isgNearest(shore, 160, W, L.M), line = isgNearest(lines, 8, W, L.M);
    function small(n) { return !n.open.length && area(n.ring) < 250000; }
    next.forEach(function (n) {
      /* the part of its shore that shows. A separate lake cut down to a scrap by the frame or the text is left out */
      var ways = strands(n, X, Y, W, L.M), full = dense(n.ring.map(function (p) { return [X(p), Y(p)]; }), 5).length;
      ways = ways.filter(function (w) { return w.length > 9; });
      var seen = [].concat.apply([], ways).filter(function (p) { return !walls.some(function (r) { return p[0] > r[0] && p[0] < r[2] && p[1] > r[1] && p[1] < r[3]; }); });
      if (small(n) ? seen.length < full * .6 : seen.length < 16) return;
      /* near the frame its shore has faded: a name goes by the part that can be seen, and an arc that is all fade is left out */
      var clear = seen.filter(function (p) { return p[0] > 12 && p[0] < W - 12 && p[1] > 12 && p[1] < L.M - 12; });
      if (clear.length < 8) return;
/* a home between two lakes: the second one gets the same bold shore and its own depth lines, as far as it shows */
      var twin = data.twin && n.page && data.twin.page === n.page ? data.twin : null;
      el('path', { d: ways.map(function (w) { return 'M' + w.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'); }).join(''), fill: 'none', stroke: twin ? '#000' : '#a3a3aa', 'stroke-width': twin ? 2.2 : 1.2, 'stroke-linejoin': 'round', mask: 'url(#' + id + ')' }, g);
      if (twin) twin.lines.forEach(function (l) {
        if (DEPTHS.indexOf(l[0]) < 0) return;   /* only depths the legend names */
        el('path', Object.assign({ d: path(l[1].map(function (p) { return [p[0] + twin.at[0] - data.at[0], p[1] + data.at[1] - twin.at[1]]; })), fill: 'none', stroke: '#000', 'stroke-linejoin': 'round', mask: 'url(#' + id + ')' }, style(l[0])), g);
      });
      var words = n.name.split(' '), sets = [[n.name]].concat(words.length > 1 ? [words] : []), px = dense(n.ring.map(function (p) { return [X(p), Y(p)]; }), 5), best = null;
      if (!n.name) return;
      var mine = isgWithin([pixels(n.ring)], W, L.M);
      var others = shore.concat.apply(shore, next.filter(function (o) { return o !== n; }).map(function (o) { return dense(o.ring.map(function (p) { return [X(p), Y(p)]; }), 6).filter(shows); }));
      function within(rows, snug) {
        if (best) return;
        var w = Math.max.apply(0, rows.map(function (t) { return t.length; })) * (snug ? 5.7 : 6.1) + (snug ? 0 : 2), h = rows.length * (snug ? 11.5 : 13);
        for (var x = w / 2 + 2; x < W - w / 2 - 2; x += 5) for (var y = h / 2 + 2; y < L.M - h / 2 - 2; y += 5) {
          if ([[0, 0], [-1, -1], [1, -1], [-1, 1], [1, 1], [0, -1], [0, 1], [-1, 0], [1, 0]].some(function (c) {
            var a = x + c[0] * w / 2, b = y + c[1] * h / 2;
            return !mine(a, b) || walls.some(function (r) { return a > r[0] && a < r[2] && b > r[1] && b < r[3]; });
          })) continue;
          /* never out in blank space: some of its drawn shore has to stand by the name */
          var bank = 40, own = toShore(x, y);
          if (best && 12 - own / 12 <= best.score) continue;
          if (!clear.some(function (p) { return Math.max(0, Math.abs(p[0] - x) - w / 2) < 40 && Math.max(0, Math.abs(p[1] - y) - h / 2) < 40; })) continue;
          px.forEach(function (p) { bank = Math.min(bank, Math.hypot(Math.max(0, Math.abs(p[0] - x) - w / 2), Math.max(0, Math.abs(p[1] - y) - h / 2))); });
          if (bank < (snug ? 1.2 : 3)) continue;
          var score = Math.min(bank, 12) - own / 12;
          if (!best || score > best.score) best = { score: score, x: x, y: y, rows: rows };
        }
      }
      sets.forEach(function (rows) { within(rows, false); });
      /* no room inside for its name: the name stands beside it on open land, level with its middle or centred over or under it, and always clearly nearer to it than to any other shore */
      if (!best && clear.length >= 10) sets.forEach(function (rows) {
        var w = Math.max.apply(0, rows.map(function (t) { return t.length; })) * 6.3 + 4, h = rows.length * 13 - 1;
        var bx = seen.map(function (p) { return p[0]; }), by = seen.map(function (p) { return p[1]; });
        var cx = (Math.min.apply(0, bx) + Math.max.apply(0, bx)) / 2, cy = (Math.min.apply(0, by) + Math.max.apply(0, by)) / 2;
        function gap(list, x, y) { return list.reduce(function (m, p) { return Math.min(m, Math.hypot(Math.max(0, Math.abs(p[0] - x) - w / 2), Math.max(0, Math.abs(p[1] - y) - h / 2))); }, 99); }
        var near = isgNearest(clear, w / 2 + h / 2 + 16, W, L.M);
        for (var x = w / 2 + 2; x < W - w / 2 - 2; x += 4) for (var y = h / 2 + 3; y < L.M - h / 2 - 3; y += 4) {
          if (near(x, y) >= w / 2 + h / 2 + 15) continue;
          if (nameBoxes.some(function (r) { return x + w / 2 > r[0] && x - w / 2 < r[2] && y + h / 2 > r[1] && y - h / 2 < r[3]; })) continue;
          var shut = false;
          for (var k = -4; k <= 4 && !shut; k++) for (var v = -1; v <= 1 && !shut; v++) {
            var a = x + k * w / 8, b = y + v * h / 2;
            shut = lakes(a, b) || line(a, b) < 3 || walls.some(function (r) { return a > r[0] && a < r[2] && b > r[1] && b < r[3]; });
          }
          if (shut) continue;
          var off = gap(clear, x, y);
          if (off < 4 || off > 13 || gap(lines, x, y) < 4) continue;
          var other = gap(others, x, y);
          if (other < 2 * off + 4) continue;
          var score = -off - Math.min(Math.abs(x - cx), Math.abs(y - cy)) / 3 + Math.min(other, 40) / 4 - (rows.length > 1 ? 3 : 0);
          if (!best || score > best.score) best = { score: score, x: x, y: y, rows: rows };
        }
      });
      /* last, a snug fit inside: the letters clear the shore, only the space around them is less */
      within(sets[sets.length - 1], true);
      if (!best) best = tied(mine, lakes, sets, walls, lines, W, L);
      if (!best) { unnamed.push(n.name); return; }
      if (best.tie) {
        el('path', { d: 'M' + best.tie.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'), stroke: '#8e8e96', 'stroke-width': 1, 'class': 'isg-dm-tie' }, g);
        for (var t = 0; t <= 1; t += .1) { var lx = best.tie[0][0] + (best.tie[1][0] - best.tie[0][0]) * t, ly = best.tie[0][1] + (best.tie[1][1] - best.tie[0][1]) * t; nameBoxes.push([lx - 2, ly - 2, lx + 2, ly + 2]); }
      }
      var to = n.page ? el('a', { href: n.page }, g) : g;
      best.rows.forEach(function (t, i) { el('text', { x: best.x, y: best.y + 4 + (i - (best.rows.length - 1) / 2) * 13, 'text-anchor': 'middle', 'class': 'isg-dm-by' }, to, t); });
      var half = Math.max.apply(0, best.rows.map(function (t) { return t.length; })) * 3.2 + 4, tall = best.rows.length * 7 + 2;
      nameBoxes.push([best.x - half, best.y - tall, best.x + half, best.y + tall]);
    });
  }
  /* a lake hemmed in by roads and shores: its name stands in the nearest open land, tied to it by a thin line, as on the area guide map */
  function tied(mine, lakes, sets, walls, lines, W, L) {
    var close = isgNearest(lines, 24, W, L.M);
    function blocked(x, y, pad) { return walls.concat(nameBoxes).some(function (r) { return x > r[0] - pad && x < r[2] + pad && y > r[1] - pad && y < r[3] + pad; }); }
    var vis = [], best = null;
    for (var x = 14; x < W - 12; x += 4) for (var y = 14; y < L.M - 12; y += 4) if (mine(x, y) && !blocked(x, y, 0)) vis.push([x, y]);
    if (!vis.length) return null;
    var cx = vis.reduce(function (m, p) { return m + p[0]; }, 0) / vis.length, cy = vis.reduce(function (m, p) { return m + p[1]; }, 0) / vis.length;
    var heart = vis.reduce(function (a, p) { return Math.hypot(p[0] - cx, p[1] - cy) < Math.hypot(a[0] - cx, a[1] - cy) ? p : a; });
    [20, 28, 38, 50, 64, 80].forEach(function (far) { if (!best) sets.forEach(function (rows, two) {
      var w = Math.max.apply(0, rows.map(function (t) { return t.length; })) * 6.3 + 4, h = rows.length * 13 - 1;
      for (var a = 0; a < 24; a++) {
        var dx = Math.cos(a * Math.PI / 12), dy = Math.sin(a * Math.PI / 12), ex = heart[0] + dx * far, ey = heart[1] + dy * far, flat = Math.abs(dx) > .5;
        var x = ex + (flat ? (dx > 0 ? 1 : -1) * (w / 2 + 2) : 0), y = ey + (flat ? 0 : (dy > 0 ? 1 : -1) * (h / 2 + 2)), ok = true;
        if (x < w / 2 + 2 || x > W - w / 2 - 2 || y < h / 2 + 3 || y > L.M - h / 2 - 3) continue;
        for (var k = -4; k <= 4 && ok; k++) for (var v = -1; v <= 1 && ok; v++) {
          var u = x + k * w / 8, z = y + v * h / 2;
          ok = !lakes(u, z) && close(u, z) >= 3 && !blocked(u, z, 2);
        }
        if (!ok) continue;
        var room = lines.reduce(function (m, p) { return Math.min(m, Math.hypot(Math.max(0, Math.abs(p[0] - x) - w / 2), Math.max(0, Math.abs(p[1] - y) - h / 2))); }, 99);
        if (room < 4) continue;
        for (var t = 0; ok && t < far; t += 3) { var q = [heart[0] + dx * t, heart[1] + dy * t]; ok = (mine(q[0], q[1]) || !lakes(q[0], q[1])) && !blocked(q[0], q[1], 3); }
        var score = Math.min(16, room) - (two ? 2 : 0);
        if (ok && (!best || score > best.score)) best = { score: score, x: x, y: y, rows: rows, tie: [heart, [ex, ey]] };
      }
    }); });
    return best;
  }
  /* a line through the points with its corners rounded */
  function curve(p) {
    function at(x, y) { return x.toFixed(1) + ' ' + y.toFixed(1); }
    for (var i = 1, d = 'M' + at(p[0][0], p[0][1]); i + 1 < p.length; i++) {
      var a = p[i - 1], b = p[i], c = p[i + 1];
      function toward(q) { var l = Math.hypot(q[0] - b[0], q[1] - b[1]) || 1, k = Math.min(9, l / 2) / l; return at(b[0] + (q[0] - b[0]) * k, b[1] + (q[1] - b[1]) * k); }
      d += 'L' + toward(a) + 'Q' + at(b[0], b[1]) + ' ' + toward(c);
    }
    return d + 'L' + at(p[p.length - 1][0], p[p.length - 1][1]);
  }
  /* buildings near the shore, true to shape: small solid grey, no outline, so they read as texture behind the lines */
  function buildings(X, Y, s, H, blocks) {
    if (!data.bld) return;
    el('path', { 'class': 'isg-dm-bld', fill: '#8e8e96', d: data.bld.filter(function (b) {
      var y = Y([0, b[1]]), x = X([b[0], 0]);
      /* never under a text column, the title or the legend */
      return y > 5 && y < H - 5 && !blocks.some(function (r) { return x > r[0] - 10 && x < r[2] + 10 && y > r[1] - 10 && y < r[3] + 10; });
    }).map(function (b) {
      for (var i = 0, d = ''; i < b.length; i += 2) d += (i ? 'L' : 'M') + X([b[i], 0]).toFixed(1) + ' ' + Y([0, b[i + 1]]).toFixed(1);
      return d + 'Z';
    }).join('') }, svg);
  }
  function twoLines(rows, x) {
    return rows.map(function (t, i) { var e = document.createElementNS('http://www.w3.org/2000/svg', 'tspan'); e.setAttribute('x', i ? x : +x + 1.6); /* the space after the first line counts in its width */ e.setAttribute('dy', i ? '13' : '-2.3'); e.textContent = t + (i ? '' : ' '); return e; });
  }
  /* on Lake Superior an island is land like the mainland, with its own roads and towns (Madeline Island); elsewhere islands are left out of the search for room */
  var COAST = data.city ? water.concat(islands) : water;
  var onIsle = !!home && (data.isle || []).some(function (n) {
    for (var r = data.shore[n[1]], i = 0, j = r.length - 1, on = false; i < r.length; j = i++) if ((r[i][1] > home[1]) !== (r[j][1] > home[1]) && home[0] < (r[j][0] - r[i][0]) * (home[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) on = !on;
    return on || isgToRing(home, r) < 80;
  });
  function inLake(X, Y, W, M) {
    function pixels(r) { return r.map(function (p) { return [X(p), Y(p)]; }); }
    var wet = isgWithin(water.map(pixels), W, M), dry = COAST === water ? null : isgWithin(islands.map(pixels), W, M);
    /* for a home on an island the water goes on past the edge of the frame as it is at the edge, so no road is named out there */
    if (!dry || !onIsle) return dry ? function (x, y) { return wet(x, y) && !dry(x, y); } : wet;
    var l = X([x0, 0]) + 3, r = X([x1, 0]) - 3, t = Y([0, y0]) + 3, b = Y([0, y1]) - 3;
    return function (x, y) { x = Math.max(l, Math.min(r, x)); y = Math.max(t, Math.min(b, y)); return wet(x, y) && !dry(x, y); };
  }
  /* a map that shows only a stretch of shore (Lake Superior) marks the towns on it: a black dot and the name, clear of the water where there is room */
  function cities(W, L, X, Y) {
    if (!data.city) return;
    var g = el('g', {}, svg), shore = [].concat.apply([], COAST.map(function (r) { return dense(r.map(function (p) { return [X(p), Y(p)]; }), 5); }));
    var wet = inLake(X, Y, W, L.M);
    var taken = L.cols.concat([title, legend].map(function (e) { return [e.offsetLeft, e.offsetTop, e.offsetLeft + e.offsetWidth, e.offsetTop + e.offsetHeight]; }));
    marks.forEach(function (k) { var b = k[1], x = X(k[0]), y = Y(k[0]); taken.push([x - b[0], y - b[1], x + b[2], y + b[3]]); });
    data.city.forEach(function (c) {
      var x = X(c), y = Y(c), w = c[2].length * 6.6 + 4, h = 13, best = null;
      /* a town beyond the stretch drawn, or under the title, is on another map */
      if (c[0] < x0 || c[0] > x1 || c[1] < y0 || c[1] > y1 + 12 / L.s || y > L.M - 5 || taken.slice(L.cols.length, L.cols.length + 2).some(function (r) { return x > r[0] && x < r[2] && y > r[1] && y < r[3]; }) || L.cols.some(function (r) { return x > r[0] && x < r[2] && y > r[1] && y < r[3]; })) return;
      [6, 12, 20, 28].forEach(function (d) { for (var a = 0; a < 16; a++) {
        var dx = Math.cos(a * Math.PI / 8), dy = Math.sin(a * Math.PI / 8), cx = x + dx * (w / 2 + d), cy = y + dy * (h / 2 + d);
        if (cx < w / 2 + 2 || cx > W - w / 2 - 2 || cy < h / 2 + 2 || cy > L.M - h / 2 - 2) continue;
        if (taken.some(function (r) { return cx + w / 2 > r[0] && cx - w / 2 < r[2] && cy + h / 2 > r[1] && cy - h / 2 < r[3]; })) continue;
        var hit = shore.filter(function (p) { return Math.abs(p[0] - cx) < w / 2 + 1 && Math.abs(p[1] - cy) < h / 2 + 1; }).length;
        var score = (hit ? 40 + hit * 6 : 0) + d / 2 + (wet(cx, cy) ? 30 : 0) + Math.abs(dy) * 2;
        if (!best || score < best.score) best = { score: score, x: cx, y: cy, hit: hit };
      } });
      if (best && best.hit && c[2] !== data.town) return;   /* another town whose name would lie across the shore: it is on its own map */
      el('circle', { cx: x, cy: y, r: 3.4, fill: '#111' }, g);
      nameBoxes.push([x - 5, y - 5, x + 5, y + 5]); taken.push([x - 5, y - 5, x + 5, y + 5]);
      if (!best) { unnamed.push(c[2]); return; }
      el('text', { x: best.x, y: best.y + 4, 'text-anchor': 'middle', 'class': 'isg-dm-city' }, g, c[2]);
      var b = [best.x - w / 2 - 2, best.y - h / 2 - 1, best.x + w / 2 + 2, best.y + h / 2 + 1]; nameBoxes.push(b); taken.push(b);
    });
    return g;
  }
  /* an island on a Lake Superior map is named on its own land, where it is widest, clear of its shore, towns, roads and the pin, in one or two rows;
     one too small for its name has it in the water beside it, nearer to it than to any other shore, and over a depth line only when nothing else is left */
  function isles(W, L, X, Y) {
    if (!data.isle) return;
    var g = el('g', {}, svg), sea = null, wet = inLake(X, Y, W, L.M), boxes = L.cols.concat([title, legend].map(function (e) { return [e.offsetLeft, e.offsetTop, e.offsetLeft + e.offsetWidth, e.offsetTop + e.offsetHeight]; }), nameBoxes);
    marks.forEach(function (k) { var b = k[1], x = X(k[0]), y = Y(k[0]); boxes.push([x - b[0], y - b[1], x + b[2], y + b[3]]); });
    var ways = [].concat.apply([], ROADS.map(function (r) {
      for (var i = 0, p = [], o = []; i < r[2].length; i += 2) p.push([X([r[2][i], 0]), Y([0, r[2][i + 1]])]);
      p.forEach(function (a, i) { var b = p[i + 1] || a, n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 5) || 1; for (var k = 0; k < n; k++) o.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); });
      return o;
    }));
    data.isle.forEach(function (n) {
      var ring = dense(data.shore[n[1]].map(function (p) { return [X(p), Y(p)]; }), 5), on = isgWithin([ring], W, L.M), best = null;
      var xs = ring.map(function (p) { return p[0]; }), ys = ring.map(function (p) { return p[1]; });
      function gap(list, x, y, w, h, most) { for (var i = 0; i < list.length; i++) most = Math.min(most, Math.hypot(Math.max(0, Math.abs(list[i][0] - x) - w / 2), Math.max(0, Math.abs(list[i][1] - y) - h / 2))); return most; }
      [[n[0]], n[0].split(' ')].forEach(function (rows) {
        var w = Math.max.apply(0, rows.map(function (t) { return t.length; })) * 6.8 + 2, h = rows.length * 14 - 2;
        for (var x = Math.max(w / 2 + 2, Math.min.apply(0, xs)); x < Math.min(W - w / 2 - 2, Math.max.apply(0, xs)); x += 4) for (var y = Math.max(h / 2 + 2, Math.min.apply(0, ys)); y < Math.min(L.M - h / 2 - 2, Math.max.apply(0, ys)); y += 4) {
          if (!on(x, y) || !on(x - w / 2, y) || !on(x + w / 2, y)) continue;
          if (boxes.some(function (r) { return x + w / 2 + 3 > r[0] && x - w / 2 - 3 < r[2] && y + h / 2 + 2 > r[1] && y - h / 2 - 2 < r[3]; })) continue;
          var bank = gap(ring, x, y, w, h, 16);
          if (bank < 2) continue;
          /* the land round the pin is left for the name of the home's own road */
          var score = bank + gap(ways, x, y, w, h, 12) * 2 - (rows.length > 1 ? 4 : 0) - (home ? Math.max(0, 70 - gap([[X(home), Y(home)]], x, y, w, h, 70)) : 0);
          if (!best || score > best.score) best = { score: score, x: x, y: y, w: w, h: h, rows: rows };
        }
      });
      if (!best) {
        if (!sea) sea = [].concat.apply([], data.lines.map(function (l) { return dense(l[1].map(function (p) { return [X(p), Y(p)]; }), 5, l[2]); }));
        var others = [].concat.apply([], data.shore.filter(function (r, i) { return i !== n[1]; }).map(function (r) { return dense(r.map(function (p) { return [X(p), Y(p)]; }), 5); }));
        [[n[0]], n[0].split(' ')].forEach(function (rows) {
          var w = Math.max.apply(0, rows.map(function (t) { return t.length; })) * 6.8 + 2, h = rows.length * 14 - 2;
          for (var x = Math.max(w / 2 + 2, X([x0, 0]) + w / 2); x < Math.min(W, X([x1, 0])) - w / 2 - 2; x += 4) for (var y = Y([0, y0]) + h / 2 + 4; y < L.M - h / 2 - 2; y += 4) {
            if (!wet(x, y) || !wet(x - w / 2, y) || !wet(x + w / 2, y)) continue;
            var own = gap(ring, x, y, w, h, 45);
            if (own > 44 || own < 4 || gap(others, x, y, w, h, own + 9) < own + 8) continue;
            if (boxes.some(function (r) { return x + w / 2 + 3 > r[0] && x - w / 2 - 3 < r[2] && y + h / 2 + 2 > r[1] && y - h / 2 - 2 < r[3]; })) continue;
            var room = gap(sea, x, y, w, h, 10);
            var over = room < 4 ? sea.filter(function (p) { return Math.abs(p[0] - x) < w / 2 + 3 && Math.abs(p[1] - y) < h / 2 + 3; }).length : 0;
            var score = room - own - (rows.length > 1 ? 2 : 0) - (room < 4 ? 40 + over * 2 : 0);
            if (!best || score > best.score) best = { score: score, x: x, y: y, w: w, h: h, rows: rows };
          }
        });
      }
      if (!best) { unnamed.push(n[0]); return; }
      best.rows.forEach(function (t, i) { el('text', { x: best.x, y: best.y + 4 + (i - (best.rows.length - 1) / 2) * 14, 'text-anchor': 'middle', 'class': 'isg-dm-isle' }, g, t); });
      var b = [best.x - best.w / 2 - 2, best.y - best.h / 2 - 1, best.x + best.w / 2 + 2, best.y + best.h / 2 + 1]; nameBoxes.push(b); boxes.push(b); isleBoxes.push(b);
    });
    return g;
  }
  function isgToRing(p, r) {
    for (var m = 1e9, i = 0, j = r.length - 1; i < r.length; j = i++) {
      var a = r[j], b = r[i], dx = b[0] - a[0], dy = b[1] - a[1], q = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
      m = Math.min(m, Math.hypot(p[0] - a[0] - q * dx, p[1] - a[1] - q * dy));
    }
    return m;
  }
  function roads(W, L, X, Y, path, s) {
    if (!data.road) return 0;
    var g = el('g', { 'class': 'isg-dm-roads' }, svg), id = 'dr' + Math.random().toString(36).slice(2);
    /* on Lake Superior a highway that runs in under the legend does not come out below it as a scrap */
    var walls = fade(id, W, L.M, COAST.map(path).join(''), 0, g, '', data.city && L.lg === 'row' ? L.cols.concat([[-9, L.ly - 4, W + 9, L.H + 9]]) : L.cols);
    var pens = el('g', { mask: 'url(#' + id + ')', fill: 'none', stroke: '#eee', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
    var list = ROADS.map(function (r) {
      for (var i = 0, p = []; i < r[2].length; i += 2) p.push([X([r[2][i], 0]), Y([0, r[2][i + 1]])]);
      return { name: r[0], big: r[1], pen: el('path', { d: curve(p), 'stroke-width': r[1] ? 5 : 4 }, pens), lots: r[3] || 0, p: p };
    });
    marks.forEach(function (k) { var b = k[1], x = X(k[0]), y = Y(k[0]); walls.push([x - b[0] - 3, y - b[1] - 3, x + b[2] + 3, y + b[3] + 3]); });
    walls = walls.concat(nameBoxes);
    var shore = [].concat.apply([], COAST.map(function (r) { return dense(r.map(function (p) { return [X(p), Y(p)]; }), 4); }));
    var rims = [].concat.apply([], next.map(function (n) { return dense(n.ring.map(function (p) { return [X(p), Y(p)]; }), 5); }))
      .concat([].concat.apply([], TROUT.filter(function (t) { return !t[2]; }).map(function (t) { return dense(t[1].map(function (p) { return [X(p), Y(p)]; }), 5, true); })));   /* and the trout streams beside a river */
    function pixels(r) { return r.map(function (p) { return [X(p), Y(p)]; }); }
    /* a numbered or lettered highway carries its sign, the same as on the area guide maps: a box for a county highway, a pill for a state or US one (Alex 2026-12-22) */
    /* the layout that won was worked out once already: its names and signs are taken over, not looked for again */
    var held = KEPT[KEY], keep = {}, signs = [], spare = [], ownWet = inLake(X, Y, W, L.M), nextWet = isgWithin(next.map(function (n) { return pixels(n.ring); }), W, L.M);
    /* points on the line as it is drawn, which is smoothed */
    function drawn(pen) {
      /* walked along by arithmetic: asking the browser for each point of a long road took seconds on a big lake */
      var way = [], o = [], left = 0;
      (pen.getAttribute('d').match(/[MLQ][^MLQ]*/g) || []).forEach(function (c) {
        var v = c.slice(1).trim().split(/[ ,]+/).map(Number), a = way[way.length - 1];
        if (c[0] !== 'Q') { way.push([v[0], v[1]]); return; }
        for (var i = 1; i <= 8; i++) { var t = i / 8, u = 1 - t; way.push([u * u * a[0] + 2 * u * t * v[0] + t * t * v[2], u * u * a[1] + 2 * u * t * v[1] + t * t * v[3]]); }
      });
      way.forEach(function (p, i) {
        if (!i) { o.push(p); left = 5; return; }
        var a = way[i - 1], l = Math.hypot(p[0] - a[0], p[1] - a[1]);
        for (; left <= l && l; left += 5) o.push([a[0] + (p[0] - a[0]) * left / l, a[1] + (p[1] - a[1]) * left / l]);
        left -= l;
      });
      return o;
    }
    list.forEach(function (r) {
      var m = r.big && r.name.match(/^(?:(County) |US )?Hwy ([A-Z0-9]{1,3})$/);
      if (m) { r.hwy = r.name; r.sign = [m[2], !!m[1]]; }
    });
    /* on Lake Superior the land just behind the home is kept for the name of its own road, so that name is never read as the next road's */
    var yard = data.city && home && OWN && !/Hwy/.test(OWN) ? [[X(home) - 40, Y(home) - 40, X(home) + 40, Y(home) + 62]] : [];
    /* the sign with the least road to stand on goes first */
    function short(r) { return data.city && HANG.some(function (h) { return h[2] === r.hwy && h[1][3] > 40; }) ? 0 : 1; }
    list.filter(function (r, i) { return r.sign && list.every(function (q, j) { return j >= i || q.hwy !== r.hwy; }); }).sort(function (a, b) { return short(a) - short(b); }).forEach(function (r) {
      var bw = r.sign[1] ? 26 : 34, at = [];
      var others = [].concat.apply([], list.filter(function (q) { return (q.hwy || q.name) !== r.hwy; }).map(function (q) { return dense(q.p, 6); }));
      list.filter(function (q) { return q.hwy === r.hwy; }).forEach(function (q) { drawn(q.pen).forEach(function (p) {
        if (p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < L.M && !walls.some(function (b) { return p[0] > b[0] && p[0] < b[2] && p[1] > b[1] && p[1] < b[3]; })) at.push(p);
      }); });
      /* on Lake Superior a highway's sign stands midway between two towns it joins, nearest the home first, so it reads as the road from one to the other */
      var ends = (data.city || []).filter(function (c) {   /* the road passes within a mile of the town */
        return ROADS.some(function (q) { for (var i = 0; q[0] === r.hwy && i < q[2].length; i += 2) if (Math.hypot(q[2][i] - c[0], q[2][i + 1] - c[1]) < 1500) return true; return false; });
      }).map(function (c) { return [X([c[0], 0]), Y([0, c[1]])]; }).filter(function (c) { return c[0] > 0 && c[0] < W && c[1] > 0 && c[1] < L.M; });
      function along(x, y) {
        var top = 0;
        ends.forEach(function (a, i) { ends.slice(i + 1).forEach(function (b) {
          var d = Math.hypot(a[0] - b[0], a[1] - b[1]), p = Math.hypot(a[0] - x, a[1] - y), q = Math.hypot(b[0] - x, b[1] - y);
          if (d < 60 || p + q > d * 1.7) return;
          top = Math.max(top, 160 - 120 * Math.abs(p - q) / d - (home ? Math.min(60, Math.hypot((a[0] + b[0]) / 2 - X(home), (a[1] + b[1]) / 2 - Y(home)) * .15) : 0));
        }); });
        return top;
      }
      var best = held && held[r.hwy] !== undefined ? held[r.hwy] : isgSignSpot({ beside: !!data.city, at: at, w: bw, h: 22, box: [12, 12, W - 12, L.M - 12], taken: walls.map(function (b) { var m = data.city ? 6 : 24; return [b[0] - m, b[1] - 6, b[2] + m, b[3] + 6]; }).concat(yard), own: ownWet, near: nextWet,
        score: function (x, y, w, h) {
          function gap(pts, most) { return pts.reduce(function (n, z) { return Math.min(n, Math.hypot(Math.max(0, Math.abs(z[0] - x) - w / 2), Math.max(0, Math.abs(z[1] - y) - h / 2))); }, most); }
          /* in the open middle of its stretch, not where the map fades into the text beside it */
          var edge = Math.min(x, W - x, y, L.M - y);
          walls.forEach(function (b) { edge = Math.min(edge, Math.hypot(Math.max(b[0] - x, 0, x - b[2]), Math.max(b[1] - y, 0, y - b[3]))); });
          return along(x, y) + Math.min(edge, 60) * 1.5 + gap(shore, 20) + gap(others, 16) * 2 + gap(rims, 10) * 2 - Math.abs(y - L.M / 2) * .04 - (home && r.hwy === OWN ? Math.hypot(x - X(home), y - Y(home)) * .3 : 0);
        } });
      keep[r.hwy] = best;
      if (best) { signs.push([r, best]); walls.push([best.x - best.w / 2 - 5, best.y - best.h / 2 - 5, best.x + best.w / 2 + 5, best.y + best.h / 2 + 5]); }
      else if (at.length > 12) spare.push(r.hwy);
    });
    list.forEach(function (r) { if (r.sign) r.name = ''; });
    var names = held ? held[' names'] : isgRoadNames(list, {
      size: 12, box: [2, 2, W - 2, L.M - 2], walls: walls, shore: shore, reach: 0, every: true, strict: data.city ? true : undefined, spots: (data.bld || []).map(function (b) { return [X([b[0], 0]), Y([0, b[1]])]; }), max: 99, from: home && [X(home), Y(home)], own: OWN, stretch: stretch.map(function (p) { return [X(p), Y(p)]; }),
      wet: inLake(X, Y, W, L.M),
      over: isgWithin(next.map(function (n) { return pixels(n.ring); }), W, L.M),
      banks: rims
    });
    keep[' names'] = names; KEPT[KEY] = held || keep;
    written = [].concat.apply([], names.map(function (t) { return t.cells; }));
    var out = isgLeaveOut(list, names.scraps);
    list.forEach(function (r) { if (r.name && out.indexOf(r.name) >= 0) r.pen.remove(); });
    /* a short road kept only because another one hangs on it gets its name last, in the room the other names left; none of them moves */
    var kept = held ? names.scraps.filter(function (n) { return n && out.indexOf(n) < 0; }) : [];
    if (kept.length) {
      var late = isgRoadNames(list.map(function (r) { return Object.assign({}, r, { name: kept.indexOf(r.name) >= 0 ? r.name : '' }); }), {
        size: 12, least: 12, box: [2, 2, W - 2, L.M - 2], walls: walls.concat(written.map(function (c) { return [c[0] - 5, c[1] - 5, c[0] + 5, c[1] + 5]; })), shore: shore, reach: 0, every: true, max: 99, stretch: [],
        wet: inLake(X, Y, W, L.M), over: nextWet, banks: rims
      });
      late.forEach(function (t) { names.push(t); });
      written = [].concat.apply([], names.map(function (t) { return t.cells; }));
    }
    host.setAttribute('data-bare', names.bare.concat(spare, unnamed).join(', '));
    /* a loose stub of a road that is drawn elsewhere says nothing */
    list.forEach(function (r) {
      function run(p) { return p.reduce(function (n, q, i) { return i ? n + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0; }, 0); }
      if (r.name && run(r.p) < 18 && list.some(function (o) { return o !== r && o.name === r.name && run(o.p) >= 18; })) r.pen.remove();
    });
    signs.forEach(function (t) {
      var x = t[1].x, y = t[1].y, w = t[1].w, h = t[1].h;
      if (t[1].tie) el('path', { d: 'M' + t[1].tie.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'), stroke: '#8e8e96', 'stroke-width': 1, 'class': 'isg-dm-tie' }, g);
      nameBoxes.push([x - w / 2 - 2, y - h / 2 - 2, x + w / 2 + 2, y + h / 2 + 2]);
      var b = el('g', { 'class': 'isg-dm-sign', 'data-road': t[0].hwy }, g);
      el('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: t[0].sign[1] ? 0 : h / 2, fill: '#fff', stroke: '#0C0F24', 'stroke-width': 1.6 }, b);
      el('text', { x: x, y: y, dy: '.35em', 'text-anchor': 'middle', fill: '#0C0F24', style: 'font:700 ' + 13 * t[1].s + 'px Roboto,sans-serif' }, b, t[0].sign[0]);
    });
    /* letters set along a path would each paint a white edge over the letter before, so those carry none */
    names.forEach(function (t) {
      if (t.tie) el('path', { d: 'M' + t.tie.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'), stroke: '#8e8e96', 'stroke-width': 1, 'class': 'isg-dm-tie' }, g);
      if (t.path) {
        var pid = id + 'n' + names.indexOf(t), tx = el('text', { dy: '.35em', 'text-anchor': 'middle', 'class': 'isg-dm-road isg-dm-road--on', style: 'font-size:' + t.size + 'px' }, g);
        el('path', { id: pid, fill: 'none', d: 'M' + t.path.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') }, g);
        el('textPath', { href: '#' + pid, startOffset: '50%' }, tx, t.name);
        return;
      }
      var a = t.line[0], b = t.line[1], x = ((a[0] + b[0]) / 2).toFixed(1), y = ((a[1] + b[1]) / 2).toFixed(1);
      el('text', { x: x, y: y, dy: '.35em', 'text-anchor': 'middle', transform: 'rotate(' + (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI).toFixed(1) + ' ' + x + ' ' + y + ')', 'class': 'isg-dm-road' + (t.on && !t.rough ? ' isg-dm-road--on' : ''), style: 'font-size:' + (t.size || 12) + 'px' }, g, t.rows && t.rows.length > 1 ? '' : t.name).append(...(t.rows && t.rows.length > 1 ? twoLines(t.rows, x) : []));
    });
    return names.bare.length + spare.length + unnamed.length + names.filter(function (t) { return t.tie; }).length / 20 + (OWN && !names.some(function (t) { return t.name === OWN; }) && !signs.some(function (t) { return t[0].hwy === OWN; }) ? 100 : 0);
  }

  var KEPT = {}, KEY = '';
  function draw() {
    var W = frame.clientWidth, cap = room ? room() - (host.offsetHeight - frame.offsetHeight) : 1e9;
    if (!W || (W === lastW && Math.abs(cap - most) < 2)) return;
    lastW = W;
    most = cap;
    host.classList.toggle('isg-dm-low', cap < 320);   /* a phone on its side: the name and its button share a line */
    SIZES = {};
    page = 0;
    KEPT = {};
    /* the first layout that names the property's own road and every other road on the road itself; else the one that names the most, with the fewest names on a thin line */
    var tries = ROOMS.map(function (p) { return [p, null]; }), best = null, set = false;
    var began = Date.now();
    for (var i = 0; i < tries.length; i++) {
      /* a slow phone never waits: after about a second the best layout so far stands */
      if (i && Date.now() - began > 900) break;
      var miss = render(W, tries[i][0], tries[i][1], true);
      /* room for names never comes at the price of a small lake: a fifth smaller weighs as much as one name */
      if (!i) firstAt = drawnAt;
      var lost = Math.max(0, 1 - drawnAt / firstAt);
      miss += lost * 5 + Math.max(0, lost - .25) * 20;   /* past a quarter smaller, no number of names makes up for it */
      if (!best || miss < best.miss) best = { miss: miss, i: i };
      if (!miss) break;
      /* its own road is named: from here on only land around the lake is added */
      if (miss < 100 && !set) { set = true; var good = tries[i][0]; tries = tries.slice(0, i + 1).concat(SKIRTS.map(function (k) { return [good, k]; })); }
    }
    i = best.i;
    render(W, tries[i][0], tries[i][1]);
    if (info) {
      PAGES = drawn.info.pages || [null];
      if (drawn.al !== 'side' && W < 600) { infoSize('foot', W, drawn.info.o); PAGES = [null].concat(pagesOf(drawn.H - title.offsetHeight - 18)); }
      turn();
    }
    host.setAttribute('data-try', i);
  }
  /* columns beside the lake run the full height: first block at the top edge, last at the bottom edge, even space between, so all four corners are marked */
  function spread(L, W) {
    function fall(list, from, least) {   /* list: blocks under the first one; returns the space between blocks */
      var sum = list.reduce(function (n, e) { return n + e.offsetHeight; }, from);
      return Math.max(least, (L.H - sum) / list.length);
    }
    function seen(e) { return e.offsetHeight; }
    var right = [].slice.call(cols[0].children).concat(L.low ? [] : [].slice.call(cols[1].children)).filter(seen);
    if (L.info.o.fit) {   /* a page of facts: its button is the last block */
      if (seen(more)) right.push(more);
      var gap = right.length > 1 ? fall(right.slice(1), right[0].offsetHeight, 14) : 0;
      right.slice(1).forEach(function (e) { e.style.marginTop = gap + 'px'; });
      return;
    }
    if (right.length > 1) { var a = fall(right.slice(1), right[0].offsetHeight, 18); right.slice(1).forEach(function (e) { e.style.marginTop = a + 'px'; }); if (!L.low && cols[1].firstChild) { cols[1].firstChild.style.marginTop = (a - 18) + 'px'; } }
    if (!L.open) return;
    var left = [].slice.call(cols[1].children), t = title.offsetHeight, b = fall([legend].concat(left), t, 16);
    legend.style.top = t + b + 'px';
    cols[1].style.top = t + 2 * b + legend.offsetHeight + 'px';
    left.slice(1).forEach(function (e) { e.style.marginTop = b + 'px'; });
  }
  /* draws the map; with `test`, stops after the roads and returns how many went without a name, the property's own counting for 100 and a name on a thin line for a twentieth */
  function render(W, pad, skirt, test) {
    KEY = W + '|' + pad + '|' + skirt;
    keepRoom(pad, skirt);
    if (svg) svg.remove();
    var L = drawn = arrange(W), s = drawnAt = L.s;
    legend.className = 'isg-dm-legend ' + (L.lg === 'row' ? 'isg-dm-row' : 'isg-dm-col');
    legend.style.left = L.lx + 'px';
    legend.style.top = L.ly + 'px';
    if (info) {
      infoSize(L.info.cls, L.info.w, L.info.o);
      info.style.left = (W - L.info.w) + 'px';
      info.style.top = L.iy + 'px';
      if (L.low) cols[1].style.cssText = 'left:' + (L.info.w - W) + 'px;top:' + L.low + 'px;width:' + L.info.w + 'px';
      if (L.al === 'side') spread(L, W);
    }
    frame.style.height = L.H + 'px';
    host.setAttribute('data-arrange', L.lg + ' ' + L.al);
    function X(p) { return L.ox + (p[0] - x0) * s; }
    function Y(p) { return L.oy + (p[1] - y0) * s; }
    function path(r, cut) { return 'M' + r.map(function (p) { return X(p).toFixed(1) + ' ' + Y(p).toFixed(1); }).join('L') + (cut === true ? '' : 'Z'); }
    svg = el('svg', { width: W, height: L.H, viewBox: '0 0 ' + W + ' ' + L.H, role: 'img',
      'aria-label': data.river ? 'Map of the ' + data.name + ' at this property' : 'Depth map of ' + data.name + ', deepest point ' + data.max + ' feet' }, frame);
    /* nothing of the map runs between the blocks of a text column */
    L.cols = L.al === 'side' ? [[W - L.info.w - 8, -9, W + 9, L.H + 9]].concat(L.open ? [[-9, -9, L.info.w + 8, L.H + 9]] : []) : [];
    nameBoxes = [];
    isleBoxes = [];
    unnamed = [];
    written = [];
    var towns = cities(W, L, X, Y), names = isles(W, L, X, Y);
    onward(W, L, X, Y, path, s);
    buildings(X, Y, s, L.M, L.cols.concat([title, legend].map(function (e) { return [e.offsetLeft, e.offsetTop, e.offsetLeft + e.offsetWidth, e.offsetTop + e.offsetHeight]; })));
    var miss = roads(W, L, X, Y, path, s);
    if (towns) svg.appendChild(towns);   /* over the roads */
    if (names) svg.appendChild(names);
    if (test) return miss;
    if (TROUT.length) streams(W, L, X, Y);
    /* a lake drawn very narrow gets a finer shore, so its two banks never merge */
    var per = 0, sum = 0;
    water.forEach(function (r) { sum += area(r); dense(r, 1e9).forEach(function (p, i, q) { var n = q[(i + 1) % q.length]; per += Math.hypot(n[0] - p[0], n[1] - p[1]); }); });
    var pen = CALM ? 1.4 : 2 * sum / per * s < 16 ? 1.5 : 2.2;
    /* depth lines five to a hair's width cannot be read at this distance: the water is shaded by depth, as on its lake page */
    if (CALM) [data.shore].concat(DEPTHS.map(function (d) { return data.lines.filter(function (l) { return l[0] === d; }).map(function (l) { return l[1]; }); })).forEach(function (rings, i) {
      el('path', { d: rings.map(function (r) { return path(r); }).join(''), fill: shade(i), 'fill-rule': 'evenodd' }, svg);
    });
    else el('path', { d: water.map(function (r) {
      var i = data.shore.indexOf(r);
      return banks(r, (data.open || []).filter(function (o) { return o[0] === i; }).map(function (o) { return o[1]; }), X, Y);
    }).join(''), fill: 'none', stroke: '#000', 'stroke-width': pen, 'stroke-linejoin': 'round' }, svg);
    /* an island is white like the land around the lake, with the same bold shore, so it never reads as a depth line */
    var isl = islands.filter(function (r) { return Math.sqrt(area(r)) * s > 3; });
    if (isl.length && !CALM) el('path', { d: isl.map(path).join(''), fill: data.city ? 'none' : '#fff', stroke: data.river ? 'none' : '#000', 'stroke-width': pen, 'stroke-linejoin': 'round' }, svg);

    /* on a river an island can run off the map, so its shore is left open there like the banks */
    if (isl.length && data.river) el('path', { d: isl.map(function (r) { var i = data.shore.indexOf(r); return banks(r, (data.open || []).filter(function (o) { return o[0] === i; }).map(function (o) { return o[1]; }), X, Y); }).join(''), fill: 'none', stroke: '#000', 'stroke-width': pen, 'stroke-linejoin': 'round' }, svg);
    var pts = data.lines.map(function (l) { return dense(l[1].map(function (p) { return [X(p), Y(p)]; }), 4, l[2]); });
    var shore = data.shore.map(function (r) { return dense(r.map(function (p) { return [X(p), Y(p)]; }), 5); });
    var texts = [title, legend].map(function (e) { return [e.offsetLeft, e.offsetTop, e.offsetLeft + e.offsetWidth, e.offsetTop + e.offsetHeight]; });
    var placed = [], spots = isgSpots(pts.concat(shore)), wet = data.city || data.river ? inLake(X, Y, W, L.M) : null;
    function len(i) { return pts[i].reduce(function (t, p, j, a) { var n = a[(j + 1) % a.length]; return t + Math.hypot(n[0] - p[0], n[1] - p[1]); }, 0); }
    function near(list, x, y, m) {
      for (var i = 0; i < list.length; i++) { var d = Math.hypot(list[i][0] - x, list[i][1] - y); if (d < m) m = d; }
      return m;
    }
    if (!CALM) data.lines.forEach(function (line, k) {
      /* a speck too small to read is left out, unless it is that depth's only line */
      if (len(k) < 48 && data.lines.some(function (o, i) { return o[0] === line[0] && len(i) >= 48; })) return;
      var p = el('path', Object.assign({ d: path(line[1], !!line[2]), fill: 'none', stroke: '#000', 'stroke-linejoin': 'round' }, style(line[0])), svg);
      var me = pts[k], n = me.length, best = null;
      if (n < 24) return;
      function others(x, y, m, least) {
        /* never a number behind the title, its button or the legend */
        if (texts.some(function (e) { return x > e[0] - 12 && x < e[2] + 12 && y > e[1] - 10 && y < e[3] + 10; })) return 0;
        /* nor on land: a Lake Superior map has islands and a mainland beside its lines */
        if (wet && !(wet(x, y) && wet(x - 8, y) && wet(x + 8, y))) return 0;
        if (isleBoxes.some(function (b) { return x > b[0] - 10 && x < b[2] + 10 && y > b[1] - 8 && y < b[3] + 8; })) return 0;
        m = spots(x, y, 0, 0, m, k, null, least);
        placed.forEach(function (b) { m = Math.min(m, Math.hypot(b[0] - x, b[1] - y) - 14); });
        written.forEach(function (b) { m = Math.min(m, Math.hypot(b[0] - x, b[1] - y) - 10); });
        marks.forEach(function (k) { var b = k[1]; m = Math.min(m, Math.hypot(X(k[0]) - x, Y(k[0]) + (b[3] - b[1]) / 2 - y) - (b[1] + b[3]) / 2 - 4); });
        return m;
      }
      for (var i = 0; i < n; i += 2) {
        if (line[2] && off(me[i][0], me[i][1])) continue;
        var q = me[i], room = others(q[0], q[1], 60, best ? best.room : -1);
        if (best && room <= best.room) continue;
        for (var j = 0; j < n; j += 2) { var g = Math.abs(i - j); if (Math.min(g, n - g) > 11) room = Math.min(room, Math.hypot(me[j][0] - q[0], me[j][1] - q[1])); }
        if (!best || room > best.room) best = { x: q[0], y: q[1], room: room };
      }
      /* a line that runs off the map: its number stays on the map, clear of the towns and signs */
      function off(x, y) { return x < X([x0, 0]) + 10 || x > X([x1, 0]) - 10 || y < Y([0, y0]) + 9 || y > Y([0, y1]) - 9 || nameBoxes.some(function (b) { return x > b[0] - 10 && x < b[2] + 10 && y > b[1] - 6 && y < b[3] + 6; }); }
      if (!best) return;
      /* a small ring keeps its whole outline: its number sits beside it */
      if (n < 100) {
        var spot = null;
        for (var gx = best.x - 80; gx < best.x + 80; gx += 4) for (var gy = best.y - 80; gy < best.y + 80; gy += 4) {
          var own = near(me, gx, gy, 99);
          if (own < 11 || own > 15 || (line[2] && off(gx, gy))) continue;
          var r = others(gx, gy, 60, spot ? spot.room : -1);
          if (!spot || r > spot.room) spot = { x: gx, y: gy, room: r };
        }
        if (spot && spot.room > 9) {
          placed.push([spot.x, spot.y]);
          el('text', { x: spot.x, y: spot.y + 4, 'text-anchor': 'middle', 'class': 'isg-dm-num' }, svg, line[0]);
        }
        return;
      }
      if (best.room < 8) return;   /* no clear spot: the legend still names the line */
      placed.push([best.x, best.y]);
      /* open the line behind its number so the background can stay transparent */
      var id = 'dm' + Math.random().toString(36).slice(2), m = el('mask', { id: id, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: W, height: L.H }, svg);
      el('rect', { width: W, height: L.H, fill: '#fff' }, m);
      var wide = line[0] > 99 ? 13 : 10; el('rect', { x: best.x - wide, y: best.y - 8, width: 2 * wide, height: 16, fill: '#000' }, m);
      p.setAttribute('mask', 'url(#' + id + ')');
      el('text', { x: best.x, y: best.y + 4, 'text-anchor': 'middle', 'class': 'isg-dm-num' }, svg, line[0]);
    });
    if (names) svg.appendChild(names);   /* over the depth lines */
    LAND.forEach(function (p) {
      var x = X(p), y = Y(p);
      /* a landing beside the property sits clear of the pin */
      if (home && Math.abs(x - X(home)) < 24 && y < Y(home) + 11 && y > Y(home) - 48) x = X(home) + (x < X(home) ? -24 : 24);
      badge(svg, x, y, p[2]);
    });
    if (TROUT.length) streams(W, L, X, Y, true);
    if (data.flow) flows(W, L, X, Y);
    if (home) pin(svg, X(home), Y(home));
    return miss;
  }
  /* trout water on the river itself: a river drawn with two banks is tinted between them with the class line down its middle, a single line is drawn over in blue; a stream that joins it is a thinner line */
  function streams(W, L, X, Y, over) {
    var full = L.cols.concat([title, legend].map(function (e) { return [e.offsetLeft - 6, e.offsetTop - 6, e.offsetLeft + e.offsetWidth + 6, e.offsetTop + e.offsetHeight + 6]; }));
    var g = el('g', { 'class': 'isg-dm-trout' }, svg), banks = [].concat.apply([], data.shore.map(function (r) { return dense(r.map(function (p) { return [X(p), Y(p)]; }), 3); })), id = 'isg-dm-w' + Math.random().toString(36).slice(2);
    if (!over) el('path', { 'clip-rule': 'evenodd', d: data.shore.map(function (r) { return 'M' + r.map(function (p) { return X(p).toFixed(1) + ' ' + Y(p).toFixed(1); }).join('L') + 'Z'; }).join('') }, el('clipPath', { id: id }, g));
    TROUT.forEach(function (t) {
      if (!t[2] && over) return;
      var runs = [[]];
      dense(t[1].map(function (p) { return [X(p), Y(p)]; }), 3, true).forEach(function (p) {
        var out = p[0] < 2 || p[0] > W - 2 || p[1] < 2 || p[1] > L.M - 2 || full.some(function (b) { return p[0] > b[0] && p[0] < b[2] && p[1] > b[1] && p[1] < b[3]; });
        if (t[2] && !out) { var line = banks.some(function (q) { return Math.abs(q[0] - p[0]) < 2.6 && Math.abs(q[1] - p[1]) < 2.6; }); out = line !== !!over; }
        if (out) { if (runs[runs.length - 1].length) runs.push([]); } else runs[runs.length - 1].push(p);
      });
      var d = runs.filter(function (r) { return r.length > (t[2] ? 1 : 12); }).map(function (r) { return 'M' + r.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'); }).join('');
      if (!d) return;
      if (!t[2]) el('path', { d: d, fill: 'none', stroke: '#555', 'stroke-width': 1, 'stroke-linejoin': 'round' }, g);
      if (t[2] && !over) el('path', { d: d, fill: 'none', stroke: '#cfe0f8', 'stroke-width': 90, 'stroke-linejoin': 'round', 'clip-path': 'url(#' + id + ')' }, g);
      if (t[0]) el('path', Object.assign({ d: d }, trout(t[0], t[2] ? over ? 4 : 3 : 2.4)), g);
    });
  }
  /* the river's flow: one level word and a straight arrow beside the river, clear of every name, sign, road and the pin */
  function flows(W, L, X, Y) {
    var o = frame.getBoundingClientRect(), full = L.cols.concat([title, legend].map(function (e) { return [e.offsetLeft, e.offsetTop, e.offsetLeft + e.offsetWidth, e.offsetTop + e.offsetHeight]; }));
    [].forEach.call(svg.querySelectorAll('text,rect'), function (e) {
      if (e.closest('mask')) return;
      var b = e.getBoundingClientRect(); if (b.width) full.push([b.left - o.left, b.top - o.top, b.right - o.left, b.bottom - o.top]);
    });
    if (home) full.push([X(home) - 14, Y(home) - 40, X(home) + 14, Y(home) + 8]);
    var ways = [].concat.apply([], ROADS.map(function (r) { var p = []; for (var i = 0; i < r[2].length; i += 2) p.push([X([r[2][i], 0]), Y([0, r[2][i + 1]])]); return dense(p, 6, true); })), shores = [].concat.apply([], data.shore.map(function (r) { return dense(r.map(function (p) { return [X(p), Y(p)]; }), 5); }));
    streams.done = {};
    /* the names of the trout streams that join it */
    TROUT.forEach(function (t) {
      if (t[2] || !t[3] || streams.done[t[3]]) return;
      var w = t[3].length * 5.6 / 2 + 4, best = null, line = dense(t[1].map(function (p) { return [X(p), Y(p)]; }), 6, true);
      line.forEach(function (p) {
        [[w + 6, 0], [-w - 6, 0], [0, 15], [0, -15]].forEach(function (d) {
          var x = p[0] + d[0], y = p[1] + d[1], b = [x - w, y - 7, x + w, y + 7];
          if (b[0] < 2 || b[2] > W - 2 || b[1] < 2 || b[3] > L.M - 2 || full.some(function (o) { return b[0] < o[2] + 3 && b[2] > o[0] - 3 && b[1] < o[3] + 3 && b[3] > o[1] - 3; })) return;
          if (line.concat(ways, shores).some(function (q) { return q[0] > b[0] - 2 && q[0] < b[2] + 2 && q[1] > b[1] - 1 && q[1] < b[3] + 1; })) return;
          var v = Math.hypot(x - W / 2, y - L.M / 2); if (!best || v < best.v) best = { x: x, y: y, v: v, b: b };
        });
      });
      if (!best) return;
      streams.done[t[3]] = 1; full.push(best.b);
      el('text', { x: best.x, y: best.y + 4, 'text-anchor': 'middle', 'class': 'isg-dm-num', style: 'font-size:11px;fill:#444;font-style:italic' }, svg, t[3]);
    });
    var lines = [].concat.apply([], data.lines.map(function (l) { return dense(l[1].map(function (p) { return [X(p), Y(p)]; }), 4, l[2]); })), wet = lines.length ? inLake(X, Y, W, L.M) : null, runs = [], best = null;
    /* the points come in order down each piece of the river; a jump starts a new piece */
    data.flow.forEach(function (f, i) { var b = data.flow[i - 1]; if (!b || Math.hypot(f[0] - b[0], f[1] - b[1]) > 120) runs.push([]); runs[runs.length - 1].push([X(f), Y(f)]); });
    var small = [].concat.apply([], TROUT.map(function (t) { return dense(t[1].map(function (p) { return [X(p), Y(p)]; }), 5, true); })), homes = (data.bld || []).map(function (b) { return [X(b), Y(b)]; });
    var near = function (list, p, d) { return list.some(function (q) { return Math.abs(q[0] - p[0]) < d && Math.abs(q[1] - p[1]) < d && Math.hypot(q[0] - p[0], q[1] - p[1]) < d; }); };
    /* a level word with a short straight arrow at its end, pointing the way the river runs there; nothing bends (Alex 2026-12-24) */
    [['Downstream', 63], ['Flow', 26]].some(function (word) {
      var wide = word[1] + 34, w = wide / 2, h = 13;
      runs.forEach(function (run) {
        for (var i = 0; i < run.length; i++) {
          var j = i, m = i; while (j < run.length - 1 && Math.hypot(run[j][0] - run[i][0], run[j][1] - run[i][1]) < 90) j++;
          var a = run[i], b = run[j], c = Math.hypot(b[0] - a[0], b[1] - a[1]); if (c < 40) break;
          m = (i + j) >> 1; var u = [(b[0] - a[0]) / c, (b[1] - a[1]) / c], n = [-u[1], u[0]], reach = Math.abs(n[0]) * w + Math.abs(n[1]) * h;
          [1, -1].forEach(function (side) {
            for (var d = wet ? 0 : reach + 6; d < reach + 70; d += 6) {
              var x = run[m][0] + n[0] * d * side, y = run[m][1] + n[1] * d * side, box = [x - w, y - h, x + w, y + h];
              if (box[0] < 5 || box[2] > W - 5 || box[1] < 5 || box[3] > L.M - 5) continue;
              if (wet && [[0, 0], [2, 1], [0, 3], [2, 3], [1, 1], [1, 3]].some(function (q) { return !wet(box[q[0]], box[q[1]]); })) continue;
              if (full.some(function (o) { return box[0] < o[2] + 5 && box[2] > o[0] - 5 && box[1] < o[3] + 4 && box[3] > o[1] - 4; })) continue;
              if ([shores, lines, small, ways].some(function (l) { return l.some(function (q) { return q[0] > box[0] - 5 && q[0] < box[2] + 5 && q[1] > box[1] - 4 && q[1] < box[3] + 4; }); })) continue;
              var v = Math.abs(Math.hypot(x - (home ? X(home) : W / 2), y - (home ? Y(home) : L.M / 2)) - 100) + (d - (wet ? 0 : reach)) * 3 + homes.filter(function (q) { return q[0] > box[0] - 3 && q[0] < box[2] + 3 && q[1] > box[1] - 3 && q[1] < box[3] + 3; }).length * 14;
              if (!best || v < best.v) best = { v: v, x: x, y: y, w: w, u: u, word: word };
              break;
            }
          });
        }
      });
      return best;
    });
    if (!best) return;
    var g = el('g', { 'class': 'isg-dm-flow' }, svg), left = best.u[0] < -.2;
    el('text', { x: (left ? best.x + best.w - best.word[1] / 2 : best.x - best.w + best.word[1] / 2).toFixed(1), y: (best.y + 4).toFixed(1), 'text-anchor': 'middle', 'class': 'isg-dm-num', style: 'font-size:12px;font-weight:400;fill:#333' }, g, best.word[0]);
    el('path', { d: 'M-12 0H12M6 -4L12 0L6 4', fill: 'none', stroke: '#333', 'stroke-width': 1.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', transform: 'translate(' + (left ? best.x - best.w + 13 : best.x + best.w - 13).toFixed(1) + ' ' + best.y.toFixed(1) + ') rotate(' + (Math.atan2(best.u[1], best.u[0]) * 180 / Math.PI).toFixed(1) + ')' }, g);
  }
  draw();
  if (window.ResizeObserver) new ResizeObserver(draw).observe(frame);
  var later; addEventListener('resize', function () { clearTimeout(later); later = setTimeout(draw, 120); });
}
var CHAINS=[["Eau Claire Chain of Lakes","/wi/barnes/eau-claire-chain/",[2742700,2742100,2741600]],["Pike Chain of Lakes","/wi/iron-river/pike-chain/",[2903200,2903700,2902900,2903100,2903800,2903600,2902800]],["Butternut Lake & Schnur Lake","/wi/butternut/butternut-schnur-lakes/",[2283300,2284000]],["Phillips Chain of Lakes","/wi/phillips/phillips-chain/",[2239300,2240100,2239400,2240000]],["Pike Lake Chain","/wi/park-falls/pike-lake-chain/",[2267800,2268300,2268500,2268600]],["Chetek Chain of Lakes","/wi/chetek/chetek-chain/",[2094100,2094000,2094300,2094600,2089500,2089700]],["Big Chetac and Birch Lakes","/wi/birchwood/big-chetac-birch-lakes/",[2113300,2113000]],["Red Cedar Chain of Lakes","/wi/birchwood/red-cedar-chain/",[2109600,2109800,2112800]],["Lost Land and Teal Lakes","/wi/hayward/lost-land-teal-lakes/",[2418600,2417000]],["Round and Little Round Lakes","/wi/hayward/round-little-round-lakes/",[2395600,2395500]],["Island Chain of Lakes","/wi/weyerhaeuser/island-chain/",[2350200,2350500,2350400,2350600]]];
var BIGCSS=".isg-lbdim{position:fixed;inset:0;z-index:79;background:rgba(255,255,255,.72)} .isg-lbig{position:absolute;left:0;right:0;top:0;z-index:81;background:#fff;box-shadow:0 0 0 7px #fff;clip-path:inset(-7px -7px 0 -7px);color:#0C0F24} .isg-lbig span{position:absolute;left:32px;top:0;font:800 15px/1.2 Manrope,Arial,sans-serif;letter-spacing:0} body .isg-sec .isg-lbig button.isg-lbx{position:absolute;left:-13px;top:0;width:44px;height:var(--strip,30px);min-height:0;margin:0;padding:1px 0 0;border:0;border-radius:0;background:none;color:#0C0F24;display:flex;align-items:flex-start;justify-content:center;box-shadow:none;cursor:pointer} .isg-lbx svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.6} .isg-heromap.is-lbig{z-index:85} /* a tall lake's large map is narrower than the row: the listings map under it must not show beside it */ .isg-heromap.is-lbig>.isg-maplist-map{visibility:hidden!important} #isg-sec-hero .isg-wtabs.is-over{z-index:90} .isg-wmap.is-big{cursor:grab;touch-action:none!important;z-index:60} .isg-wmap.is-big>svg{touch-action:none!important} /* the ground's picture is left out: a style change on its shapes would have it painted anew as a drag begins */ .isg-wmap.is-drag,.isg-wmap.is-drag>:not(.isg-wgp),.isg-wmap.is-drag>:not(.isg-wgp) *{cursor:grabbing!important;user-select:none} /* names, signs, numbers and prices step out while the map grows or shrinks, and come back once it stands */ .isg-wmap :is(.isg-wnm,.isg-wdp,.isg-wdn,g.isg-wb,text,.isg-whm){transition:opacity .22s} .isg-wmap.is-lbmove :is(.isg-wnm,.isg-wdp,.isg-wdn,g.isg-wb,text,.isg-whm){opacity:0!important;transition:opacity .08s} body .isg-sec .isg-wmap button.isg-lbgo{position:absolute;right:4px;top:4px;left:auto;bottom:auto;z-index:8;width:40px;height:40px;min-height:0;margin:0;padding:0;border:0;border-radius:0;background:none;color:#0C0F24;display:none;align-items:center;justify-content:center;box-shadow:none;cursor:pointer;opacity:.62;transition:opacity .2s,transform .25s cubic-bezier(.3,.7,.2,1)} body .isg-sec .isg-heromap .isg-wmap button.isg-lbgo:focus:not(:focus-visible),body .isg-sec .isg-lbzoom button:focus:not(:focus-visible),body .isg-sec .isg-lbig button:focus:not(:focus-visible){outline:0!important} body .isg-sec .isg-wmap button.isg-lbgo:hover,body .isg-sec .isg-wmap button.isg-lbgo:focus-visible{opacity:1;background:none;transform:scale(1.35)} body .isg-sec .isg-wmap button.isg-lbgo:focus-visible,body .isg-sec .isg-lbzoom button:focus-visible{outline-offset:-3px!important} body .isg-sec .isg-wmap.is-big button.isg-lbgo,body .isg-sec .isg-wmap.is-big button.isg-lbgo:hover{right:6px;top:6px;width:36px;height:42px;background:#fff;opacity:1;transform:none} /* the mouse anywhere on the small map wakes the button: it darkens and grows, and its corners push outward three times (Alex 2026-12-24: \"just animate the fullscreen button so people can see it when they hover the map at all\") */ @media (hover:hover){body .isg-sec .isg-wmap:not(.is-big):hover button.isg-lbgo{opacity:1;transform:scale(1.35)} .isg-wmap:not(.is-big):hover .isg-lbgo path{animation:isg-lbout .9s ease-in-out 3}} .isg-lbgo path:nth-child(1){--x:-4px;--y:-4px}.isg-lbgo path:nth-child(2){--x:4px;--y:-4px}.isg-lbgo path:nth-child(3){--x:-4px;--y:4px}.isg-lbgo path:nth-child(4){--x:4px;--y:4px} @keyframes isg-lbout{45%{transform:translate(var(--x),var(--y))}} @media (prefers-reduced-motion:reduce){.isg-wmap .isg-lbgo path{animation:none!important}} .isg-lbgo svg{overflow:visible;width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:miter} .isg-lbzoom{position:absolute;right:6px;top:48px;z-index:8;display:none;flex-direction:column;background:#fff} body .isg-sec .isg-lbzoom button{width:36px;height:36px;min-height:0;margin:0;padding:0;border:0;border-radius:0;background:#fff;color:#0C0F24;display:flex;align-items:center;justify-content:center;box-shadow:none;cursor:pointer} body .isg-sec .isg-lbzoom button:disabled{color:#b9b9c0;cursor:default} body .isg-sec .isg-lbzoom button.isg-lbback{display:none} body .isg-sec .is-in .isg-lbzoom button.isg-lbback{display:flex} .isg-lbzoom svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2} .isg-wmap.is-big .isg-wi__reset{display:none!important} .isg-lbig>*{transition:opacity .2s} .isg-lbig.is-bare>*{opacity:0!important} .isg-lbsheet{position:absolute;left:0;right:0;z-index:84;background:#eee;box-shadow:0 0 0 7px #fff;clip-path:inset(0 -7px -7px -7px)} body .isg-sec .isg-wmap button.isg-lbgo{display:flex} @media (min-width:992px){.isg-wmap.is-big .isg-lbzoom{display:flex}.isg-wmap:not(.is-big)>svg{cursor:pointer}} /* phones: the map fills the screen under the shared top bar */ .isg-lbfs{position:fixed;left:0;top:0;width:100%;height:100vh;height:100dvh;z-index:2147483000;margin:0;padding:0;color:#0C0F24;touch-action:none;overscroll-behavior:none;overflow:hidden;user-select:none;-webkit-user-select:none} .isg-lbfs__bg{position:absolute;inset:0;background:#fff} .isg-lbfs__map{position:absolute;left:0;right:0;bottom:0;top:73px} body .isg-lbfs .isg-wmap.is-big button.isg-lbgo{display:none} .isg-lbalone .sp-header{opacity:0!important;visibility:hidden!important;pointer-events:none!important} /* the page's own letter spacing is in the map's units and would spread the names apart at every zoom */ .isg-wmap.is-big :is(.isg-wnm text:not(.isg-wnc),.isg-wnew text:not(.isg-wnc),.isg-wgone text:not(.isg-wnc),.isg-wdn){letter-spacing:.018em} /* rivers and boundary lines keep the small map's weight: in the map's own units they grew thick on the large one and thicker with every zoom */ .isg-wmap.is-big>svg>path[stroke-width=\"5\"]:not([class]){vector-effect:non-scaling-stroke;stroke-width:2.2px} .isg-wmap.is-big>svg>path[stroke-width=\"5\"][stroke-dasharray]:not([class]){stroke-dasharray:1.5 8} .isg-wmap.is-big>svg>path.isg-wzl{vector-effect:non-scaling-stroke;stroke-width:1.6px;stroke-dasharray:11 7} /* the ground's picture under the large map (lake-ground.js), almost a third of a frame wider on every side */ .isg-wmap>svg.isg-wgp{position:absolute!important;left:-30%!important;top:-30%!important;width:160%!important;height:160%!important;max-width:none!important;max-height:none!important;margin:0!important;z-index:-1;pointer-events:none;transform-origin:18.75% 18.75%;will-change:transform} .isg-wmap.is-glide>svg.isg-wmap__svg [data-gd]{visibility:hidden} .isg-wmap.is-big :is(.isg-wnm,.isg-wnew,.isg-wgone) text.isg-whl.isg-whl{letter-spacing:0}";
/* The page's own drawing under a lake map, put right before anything is placed on it (Alex 2026-12-24, on Minong Flowage's doubled county line and blocky river).
   A border was drawn four times (once per county, and again from each county's ZIP code edges), and streams and lakes from rough outlines.
   Changes both the picture and the record's map, so names keep clear of what is really drawn. Lake files give the true shapes: `shore`, and `run` for streams. */
function isgCleanBase(svg, map, lakes) {
  if (svg.__isgClean || !map.pj) return;
  svg.__isgClean = 1;
  var pj = map.pj, near = 130 * pj[2];
  function line(d) {
    return d.split('M').slice(1).map(function (t) {
      var n = t.replace(/[lzL]/g, ' ').replace(/-/g, ' -').trim().split(/[ ,]+/).map(Number), rel = t.indexOf('L') < 0, x = 0, y = 0, o = [];
      for (var i = 0; i + 1 < n.length; i += 2) { x = rel ? x + n[i] : n[i]; y = rel ? y + n[i + 1] : n[i + 1]; o.push([x, y]); }
      return o;
    });
  }
  /* absolute start, then relative steps, as the page writes its own paths; steps are taken from the rounded point so nothing drifts */
  function path(at, flat, shut) {
    var x = 0, y = 0, o = '';
    for (var i = 0; i + 1 < flat.length; i += 2) {
      var a = Math.round((at[0] + flat[i] - pj[0]) * pj[2] * 10), b = Math.round((pj[1] - at[1] + flat[i + 1]) * pj[2] * 10);
      o += (i ? (i === 2 ? 'l' : ' ') : 'M') + (a - x) / 10 + ' ' + (b - y) / 10; x = a; y = b;
    }
    return o + (shut ? 'z' : '');
  }
  function apart(p, lines, far) {
    return lines.every(function (l) {
      for (var i = 1; i < l.length; i++) {
        var a = l[i - 1], b = l[i], dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
        if (Math.hypot(a[0] + dx * t - p[0], a[1] + dy * t - p[1]) < far) return false;
      }
      return true;
    });
  }
  /* what is left of a line once the stretches lying on others are gone */
  function rest(l, others, far) {
    var out = [], run = null;
    for (var i = 1; i < l.length; i++) {
      var a = l[i - 1], b = l[i], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 20));
      for (var k = 0; k < n; k++) {
        var p = [a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n], q = [a[0] + (b[0] - a[0]) * (k + 1) / n, a[1] + (b[1] - a[1]) * (k + 1) / n];
        if (!apart([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], others, far)) { run = null; continue; }
        if (run) run.push(q); else out.push(run = [p, q]);
      }
    }
    return out;
  }
  function plot(ls) { return ls.map(function (l) { return 'M' + l.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'); }).join(''); }
  /* one line per border */
  var drawn = [];
  [].forEach.call(svg.querySelectorAll('path[stroke-dasharray="4 22"]'), function (e) {
    var mine = line(e.getAttribute('d')), left = drawn.length ? [].concat.apply([], mine.map(function (l) { return rest(l, drawn, near); })) : mine;
    if (left.length) { if (drawn.length) e.setAttribute('d', plot(left)); } else e.parentNode.removeChild(e);
    drawn = drawn.concat(left);
  });
  /* the page adds the ZIP edges by itself, sometimes after this */
  function zips() {
    [].forEach.call(svg.querySelectorAll('.isg-wzl'), function (e) {
      if (e.__isgClean || !drawn.length) return;
      e.__isgClean = 1;
      var left = [].concat.apply([], line(e.getAttribute('d')).map(function (l) { return rest(l, drawn, near); }));
      if (left.length) e.setAttribute('d', plot(left)); else e.parentNode.removeChild(e);
    });
  }
  zips();
  new MutationObserver(zips).observe(svg, { childList: true });
  /* streams */
  var runs = lakes.filter(function (d) { return d.run; })[0];
  if (runs) {
    var old = [].filter.call(svg.querySelectorAll('path[stroke-opacity=".5"]'), function (e) { return map.st.some(function (s) { return s[1] === e.getAttribute('d'); }); }), by = {};
    runs.run.forEach(function (r) { by[r[0]] = (by[r[0]] || '') + path(runs.at, r[1]); });
    map.st = Object.keys(by).map(function (n) { return [n, by[n]]; });
    if (old.length) {
      old[0].setAttribute('d', map.st.map(function (s) { return s[1]; }).join(''));
      old.slice(1).forEach(function (e) { e.parentNode.removeChild(e); });
      svg.__isgFlow = old[0];
    }
  }
  /* the page's own lakes, in their true outline */
  map.mb.forEach(function (m) {
    var d = lakes.filter(function (x) { return String(x.wbic) === String(m[1]) && x.shore && x.shore.length; })[0], e = svg.querySelectorAll('path[data-wb="' + m[1] + '"]');
    if (!d || e.length !== 1 || map.mb.filter(function (o) { return o[1] === m[1]; }).length > 1) return;
    m[3] = d.shore.map(function (r) { return path(d.at, [].concat.apply([], r), true); }).join('');
    e[0].setAttribute('d', m[3]);
  });
}
/* The towns and the ZIP code lines of a lake map (Alex 2026-12-27, on Turtle-Flambeau: "you should have a point on the map for mercer proper. your mercer 54547 label is just kind
   of out there randomly and the dotted line on the map is not labeled. this goes for all maps"). A town's name stands at the town itself, beside its point; a ZIP code area is named
   along its line, each side on its own side. Nothing is written in the middle of an area any more.
   Points: the town itself (USGS place names), never the middle of its census area, in the maps' own metres. Barnes has none there, so it has its line only. */
var ISG_TOWNS = 'Almena:360935,551275;Ashland:452300,680261;Barron:375284,549205;Barronett:364672,575638;Bayfield:457577,704464;Birchwood:398794,578161;Brantwood:511010,565469;Bruce:420453,554497;Brule:399143,676700;Butternut:482028,615609;Cable:420326,637970;Cameron:383519,549822;Catawba:478627,562677;Chetek:390589,539170;Clam Lake:450332,632654;Clayton:349858,542059;Clear Lake:341773,533443;Comstock:357808,558114;Conrath:438725,546367;Cornucopia:436000,709507;Couderay:418440,592157;Cumberland:362321,564057;Dallas:377604,533336;Danbury:336408,617515;Drummond:423183,652249;Exeland:423092,577914;Fifield:487245,600768;Foxboro:344435,671991;Frederic:327790,579133;Glen Flora:450149,558419;Glidden:475315,629210;Gordon:381360,643052;Grand View:434752,655477;Grantsburg:311439,592705;Hawkins:463771,560415;Hawthorne:377226,671619;Hayward:405071,616563;Herbster:423833,707312;Hertel:350991,595083;Highbridge:463387,657511;Holcombe:432276,528486;Hurley:505669,664031;Iron Belt:495063,658598;Iron River:412067,677723;Kennan:474157,562153;La Pointe:459952,700917;Lac du Flambeau:528360,610687;Ladysmith:433692,554979;Lake Nebagamon:389600,672663;Maple:388178,681009;Marengo:457229,661316;Mason:438576,662949;Mellen:469118,650426;Mercer:515159,632438;Minong:378948,626710;Montreal:501099,661632;New Auburn:397627,526805;Ogema:496679,552274;Ojibwa:433210,592211;Park Falls:485766,606854;Phillips:488827,580417;Poplar:382165,680487;Port Wing:414141,701061;Prairie Farm:364466,531211;Prentice:497635,563658;Radisson:425039,589096;Rice Lake:384215,560644;Ridgeland:371136,527316;Sarona:379385,583537;Saxon:488198,668942;Sheldon:445061,537888;Shell Lake:370206,586897;Siren:334925,593006;Solon Springs:379789,654917;South Range:368106,683515;Spooner:373233,596062;Springbrook:389158,609722;Stone Lake:400384,598036;Superior:359205,696288;Tony:442428,557087;Trego:378742,604516;Turtle Lake:352309,548997;Upson:488703,655139;Washburn:451551,689249;Webster:336284,603162;Weyerhaeuser:409810,550974;Winter:441400,594513';
/* The counties across the outer lines: the page's record leaves them out, so their side of the line had no name. Boxes in metres, for a spot well over the line; the middle says which side */
var ISG_OUTER = [['Vilas County', 516897, 602938, 603002, 647937], ['Oneida County', 516879, 565719, 594135, 602265], ['Lincoln County', 516854, 516282, 564831, 563654], ['Taylor County', 447528, 506284, 516085, 545354], ['Chippewa County', 389638, 487819, 447072, 536491], ['Dunn County', 349606, 468760, 388853, 528195], ['Polk County', 293058, 528549, 351936, 588112]];
function isgPlaces(svg, map, wtm) {
  var pj = map.pj, W = map.W || map.w, H = map.HH || map.h, me = { towns: [], seen: 0, zips: [], pts: [] }, areas = null;
  function on(x, y) { return [(x - pj[0]) * pj[2], (pj[1] - y) * pj[2]]; }
  ISG_TOWNS.split(';').forEach(function (t) { var a = t.split(':'), q = a[1].split(','), p = on(+q[0], +q[1]); if (p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < H) me.towns.push({ name: a[0], p: p }); });
  function steps(d) {
    return String(d || '').split('M').slice(1).map(function (t) {
      var n = t.replace(/[lz]/g, ' ').replace(/-/g, ' -').trim().split(/[ ,]+/).map(Number), x = 0, y = 0, o = [];
      for (var i = 0; i + 1 < n.length; i += 2) { x += n[i]; y += n[i + 1]; o.push([x, y]); }
      return o;
    });
  }
  /* the ZIP code areas in and around the map, from the county maps the page has loaded, laid on this map as the page lays their lines */
  function load() {
    var rec = window.ISG && ISG.water && ISG.water.rec, all = [], C = window.ISG && ISG.COUNTIES;
    if (!rec || !C || !wtm) return null;
    var ready = (rec.counties || []).map(function (c) { var o = C[c.toLowerCase().replace(/ /g, '-') + '-county']; if (o) o.isgName = c.replace(/ County$/, '') + ' County'; return o; }).filter(function (c) { return c && c.m && c.m.pj; });
    if (!ready.length) return null;
    ready.forEach(function (c) {
      var n = c.m.pj, a = n[3] / 111320;
      function at(p) { var q = wtm(n[1] - (p[1] + n[5] * a) / n[3], (p[0] + n[4] * a) / (n[2] * n[3]) + n[0]); return on(q[0], q[1]); }
      (c.m.z || []).forEach(function (z) {
        var rs = steps(z[2]).map(function (r) { return r.map(at); }), b = [1e9, 1e9, -1e9, -1e9];
        rs.forEach(function (r) { r.forEach(function (p) { b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; }); });
        if (b[0] < W && b[2] > 0 && b[1] < H && b[3] > 0) all.push({ name: z[1], zip: z[0], county: c.isgName, rings: rs, b: b });
      });
    });
    return all;
  }
  function area(p) {
    for (var n = 0; n < areas.length; n++) {
      var z = areas[n], c = false; if (p[0] < z.b[0] || p[0] > z.b[2] || p[1] < z.b[1] || p[1] > z.b[3]) continue;
      z.rings.forEach(function (r) { for (var i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; });
      if (c) return z;
    }
    return null;
  }
  /* the line is drawn as many short pieces: they are joined end to end, and broken where three areas meet */
  function chains(lines) {
    var by = {}, out = [], left = [];
    function key(p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }
    lines.forEach(function (l) { var e = { l: l }; left.push(e); [l[0], l[l.length - 1]].forEach(function (p) { (by[key(p)] = by[key(p)] || []).push(e); }); });
    function grow(pts) {
      for (;;) {
        var end = pts[pts.length - 1], q = by[key(end)] || [], next = q.length === 2 ? q.filter(function (e) { return !e.done; })[0] : null; if (!next) return pts;
        next.done = 1; var l = key(next.l[0]) === key(end) ? next.l : next.l.slice().reverse(); for (var i = 1; i < l.length; i++) pts.push(l[i]);
      }
    }
    left.forEach(function (e) { if (e.done) return; e.done = 1; out.push(grow(grow(e.l.slice()).reverse())); });
    return out;
  }
  /* once the page has its towns' data and has drawn the lines. Says how many lines there are, so a map laid out before that is laid out again */
  me.count = function () { return svg.querySelectorAll('.isg-wzl').length; };
  me.load = function () {
    var es = [].slice.call(svg.querySelectorAll('.isg-wzl')), had = es.map(function (e) { return e.getAttribute('d').length; }).join(); if (had === me.had) return me;
    areas = areas || load(); if (!areas) return me;
    me.had = had; me.zips = []; me.pts = [];
    me.towns.forEach(function (t) { var z = area(t.p); t.zip = z && z.name === t.name ? z.zip : ''; });
    var by = {}, drawn = '';
    chains([].concat.apply([], es.map(function (e) { return e.getAttribute('d').split('M').slice(1).map(function (t) { return t.replace(/L/g, ' ').trim().split(/[ ,]+/).map(Number).reduce(function (o, n, i) { if (i % 2) o[o.length - 1].push(n); else o.push([n]); return o; }, []); }); }))).forEach(function (l) {
      if (l.length < 2) return;
      me.pts.push(l); drawn += 'M' + l.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L');
      /* what lies on either side: asked at several spots, 150 m off the line */
      var votes = {}, off = 150 * pj[2];
      for (var s = 1; s < 8; s++) {
        var i = Math.min(l.length - 1, Math.max(1, Math.round(l.length * s / 8))), a = l[i - 1], b = l[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2;
        [1, -1].forEach(function (u) { var z = area([x - (b[1] - a[1]) / d * off * u, y + (b[0] - a[0]) / d * off * u]); if (z) { var n = z.name + ' ' + z.zip; votes[n] = (votes[n] || 0) + 1; } });
      }
      Object.keys(votes).sort(function (p, q) { return votes[q] - votes[p]; }).slice(0, 2).forEach(function (n) { if (votes[n] > 1) (by[n] = by[n] || []).push(l); });
    });
    /* one line, dashed all along. In loose pieces each piece began its own dash, so a winding stretch looked like a creek */
    es.forEach(function (e, i) { e.setAttribute('d', i ? '' : drawn); }); me.had = es.map(function (e) { return e.getAttribute('d').length; }).join();
    Object.keys(by).forEach(function (n) { me.zips.push({ name: n, lines: by[n], holds: function (p) { var z = area(p); return !!z && z.name + ' ' + z.zip === n; } }); });
    return me;
  };
  /* the lines again, without the pieces that found no name (step: 3 px on screen, in the map's units) */
  me.draw = function (bare, step) {
    var key = bare.map(function (l) { return l[0].map(Math.round) + ' ' + l[l.length - 1].map(Math.round); }).join(), e = svg.querySelector('.isg-wzl'); if (!e || !me.pts.length || key === (me.bare || '')) return;
    me.bare = key;
    var gone = {}, g = step * 2;
    function cell(p) { return Math.floor(p[0] / g) + ' ' + Math.floor(p[1] / g); }
    bare.forEach(function (l) { l.forEach(function (p) { (gone[cell(p)] = gone[cell(p)] || []).push(p); }); });
    function hit(p) { for (var x = -1; x < 2; x++) for (var y = -1; y < 2; y++) if ((gone[cell([p[0] + x * g, p[1] + y * g])] || []).some(function (q) { return Math.hypot(q[0] - p[0], q[1] - p[1]) < step * 1.2; })) return true; return false; }
    var d = '';
    me.pts.forEach(function (l) {
      if (!bare.length) { d += 'M' + l.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'); return; }
      var pen = false;
      for (var i = 0; i < l.length; i++) {
        var p = l[i], q = l[i + 1] || p, n = q === p ? 1 : Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / step)), was = false;
        for (var j = 0; j < n; j++) { var c = [p[0] + (q[0] - p[0]) * j / n, p[1] + (q[1] - p[1]) * j / n], h = hit(c); if (h) { pen = false; } else if (!pen || j === 0 || was) { d += (pen ? 'L' : 'M') + c[0].toFixed(1) + ' ' + c[1].toFixed(1); pen = true; } was = h; if (!h && j < n - 1 && hit([p[0] + (q[0] - p[0]) * (j + 1) / n, p[1] + (q[1] - p[1]) * (j + 1) / n])) d += 'L' + c[0].toFixed(1) + ' ' + c[1].toFixed(1); }
      }
    });
    e.setAttribute('d', d || 'M0 0'); me.had = [].map.call(svg.querySelectorAll('.isg-wzl'), function (e) { return e.getAttribute('d').length; }).join();
  };
  /* the county a spot lies in, by its ZIP code areas (each county's areas end at its own line). '' where the page has no areas */
  me.county = function (p) { var z = areas && area(p); return z ? z.county : ''; };
  /* the county over an outer line, for a spot well past it */
  me.outer = function (p) { var x = p[0] / pj[2] + pj[0], y = pj[1] - p[1] / pj[2]; return ISG_OUTER.filter(function (o) { return x > o[1] && x < o[3] && y > o[2] && y < o[4]; })[0]; };
  return me;
}
/* Area guide lake pages (/wi/{lake}-{wbic}/): the page's own lake on the clickable map gets its depth lines, each with its depth in feet written on it.
   Lines are white on the navy lake, under every name, and take no taps, so hover, tap and pinch work as before.
   A lake file with roads also gets the area guide style of the listing map (Alex 2026-12-22): the view closes in on the lake, roads in white with their names, buildings by the shore, and every lake name inside its own lake or right beside it.
   A lake without a depth file leaves the map as it is. */
/* A page that shows several lakes (a chain) passes its own name: the roads and homes come from one file for the whole page, the depth lines from each lake's file. */
/* wtm: latitude and longitude to the files' metres, for the homes for sale */
function isgLakeMapDepth(get, chain, wtm) {
  var NS = 'http://www.w3.org/2000/svg';
  /* by a line's place from shore, never by depth; none is solid */
  var STYLE = [['9 3', 1.1], ['4.5 2.5', 1.1], ['0.1 3.6', 1.9], ['8 2.5 1.5 2.5', 1.2], ['2 2.2', 1.2]];
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  /* county names: each stands on its own side of the county line, wherever this view has room for it. The page kept one fixed spot for every pair, and a crop, a phone
     or another name in that spot dropped both (Alex 2026-12-23, Red Cedar Lake: "no label for Washburn county"). Middles of the counties, in the map's own metres: */
  var COUNTY = { Barron: [375261, 551273], Rusk: [431670, 555785], Sawyer: [431537, 601347], Washburn: [381147, 604495], Burnett: [336025, 601224], Douglas: [372487, 663616], Bayfield: [429673, 684725], Ashland: [468420, 649821], Iron: [501503, 642964], Price: [491964, 578557], Vilas: [557908, 619720] };
  /* o: map, px (map to screen), W, H, taken (boxes to keep off, added to), own and near (on this lake, on another), put(rows, x, y, turn). Returns the counties left without a name */
  function countyNames(o) {
    var W = o.W, H = o.H, pj = o.map.pj, wide = 8.5, off = 12, step = 3, named = o.named || {}, all = [];
    (o.map.cl || []).forEach(function (c) {
      var at = COUNTY[c[0].replace(' County', '')];
      if (!c[1] || !at) return;
      var runs = rings(c[1]).map(function (l) { return fine(l.map(o.px), step, true); });
      if (!o.zips) all.push({ name: c[0], runs: runs, mid: o.px([(at[0] - pj[0]) * pj[2], (pj[1] - at[1]) * pj[2]]), seen: [].concat.apply([], runs).filter(function (p) { return p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < H; }) });
    });
    /* the ZIP code areas are named the same way along their own lines */
    if (o.zips) o.zips.forEach(function (z) {
      var runs = z.lines.map(function (l) { return fine(l.map(o.px), step, true); });
      all.push({ name: z.name, runs: runs, holds: z.holds, town: z.town, seen: [].concat.apply([], runs).filter(function (p) { return p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < H; }) });
    });
    else if (o.places) outer();
    /* the far side of an outer county line, where the record knows no county */
    function outer() {
      var by = {}, m = 2500 * pj[2] * Math.hypot(o.px([1, 0])[0] - o.px([0, 0])[0], 0), ks = o.px([1, 0])[0] - o.px([0, 0])[0], zero = o.px([0, 0]), had = isgSpots(all.map(function (c) { return c.seen; }));
      all.forEach(function (c, n) { c.runs.forEach(function (l) {
        var run = null, was = null;
        l.forEach(function (p, i) {
          if (p[0] < 0 || p[0] > W || p[1] < 0 || p[1] > H) { run = null; return; }
          var q = l[Math.min(l.length - 1, i + 4)], a = l[Math.max(0, i - 4)], d = Math.hypot(q[0] - a[0], q[1] - a[1]) || 1, x = -(q[1] - a[1]) / d, y = (q[0] - a[0]) / d;
          if ((c.mid[0] - p[0]) * x + (c.mid[1] - p[1]) * y > 0) { x = -x; y = -y; }
          var far = had(p[0], p[1], 0, 0, 7, n) < 6 ? null : o.places.outer([(p[0] + x * m - zero[0]) / ks, (p[1] + y * m - zero[1]) / ks]);
          if (!far) { run = null; return; }
          if (!run || was !== far[0]) { was = far[0]; by[was] = by[was] || { name: was, runs: [], at: far }; by[was].runs.push(run = []); }
          run.push(p);
        });
      }); });
      Object.keys(by).forEach(function (n) { var c = by[n], f = c.at; all.push({ name: n, runs: c.runs, mid: o.px([((f[1] + f[3]) / 2 - pj[0]) * pj[2], (pj[1] - (f[2] + f[4]) / 2) * pj[2]]), seen: [].concat.apply([], c.runs) }); });
    }
    if (!all.length) return [];
    /* the county on either side, looked up. A county's middle only guesses it: where Ashland and Iron counties jog, both middles lie on the same side.
       1: c is ahead, -1: behind, 0: not known */
    var ks0 = o.px([1, 0])[0] - o.px([0, 0])[0], at0 = o.px([0, 0]), known = {};
    function county(x, y) { var k = Math.round(x) + ' ' + Math.round(y); return k in known ? known[k] : known[k] = o.places.county([(x - at0[0]) / ks0, (y - at0[1]) / ks0]); }
    function truth(c, x, y, nx, ny) {
      if (c.holds || !o.places) return 0;
      var f = county(x + nx * 10, y + ny * 10), b = county(x - nx * 10, y - ny * 10);
      return f === b ? 0 : f === c.name ? 1 : b === c.name ? -1 : f && !b ? -1 : b && !f ? 1 : 0;
    }
    /* on which side of its line an area lies */
    function toward(c, x, y, nx, ny) { var t = truth(c, x, y, nx, ny); return t ? t > 0 : c.holds ? c.holds(x + nx * 10, y + ny * 10) : (c.mid[0] - x) * nx + (c.mid[1] - y) * ny > 0; }
    var line = isgSpots(all.map(function (c) { return c.seen; }));
    /* fair: off rivers, creeks and other lakes. Only a county with no such spot anywhere may stand on one (Minong: "Washburn County" lay on the Totagatic River) */
    var fair = true, flow = isgSpots([[].concat.apply([], (o.map.st || []).map(function (s) { return [].concat.apply([], rings(s[1]).map(function (l) { return fine(l.map(o.px), step, true); })); })).filter(function (p) { return p[0] > -9 && p[0] < W + 9 && p[1] > -9 && p[1] < H + 9; })]);
    function wet(x, y, w, h) { return fair && (flow(x, y, w - ink * 6, h - ink * 5, 4) < 3 - ink * 2 || over(x, y, w - ink * 6, h - ink * 5, o.near)); }
    /* clean 2: off every road too. 1: off the highways. 0: neither, when a name has no other place (the coordinator's list of 2026-12-27: "Park Falls 54552" lay on Highway 182) */
    var clean = 2, ink = 0; /* ink 1: measured on the letters alone, for a county among many small lakes */
    function road(x, y, w, h) { return clean > 0 && !!o.paved && ((clean > 1 ? o.paved : o.main)(x, y, w, h, 4) < 3); }
    /* tight: a county that is only a strip at the edge of the view may stand closer to the frame and the line */
    function open(x, y, w, h, tight) {
      var rim = tight ? 2 : 6;
      return x - w / 2 > rim && x + w / 2 < W - rim && y - h / 2 > rim && y + h / 2 < H - rim && !o.taken.some(function (r) { return x + w / 2 > r[0] - 4 && x - w / 2 < r[2] + 4 && y + h / 2 > r[1] - 4 && y - h / 2 < r[3] + 4; });
    }
    function over(x, y, w, h, on) { var a = Math.ceil(w / 5), b = Math.ceil(h / 5); for (var i = 0; i <= a; i++) for (var j = 0; j <= b; j++) if (on(x + w * (i / a - .5), y + h * (j / b - .5))) return true; return false; }
    /* how good a spot is: open ground, off the lake, away from the frame and from what is there already */
    function rate(x, y, w, h) {
      var room = Math.min(40, x - w / 2, W - x - w / 2, y - h / 2, H - y - h / 2);
      o.taken.forEach(function (r) { room = Math.min(room, Math.hypot(Math.max(0, r[0] - x - w / 2, x - w / 2 - r[2]), Math.max(0, r[1] - y - h / 2, y - h / 2 - r[3]))); });
      return room - (over(x, y, w, h, o.near) ? 30 : 0);
    }
    /* where the line jogs, two counties' middles can lie on the same side of it, and the side is then a guess: no name goes there */
    function unsure(c, x, y, nx, ny) {
      if (c.holds) return toward(c, x, y, nx, ny) === toward(c, x, y, -nx, -ny);
      if (truth(c, x, y, nx, ny)) return false;
      var side = (c.mid[0] - x) * nx + (c.mid[1] - y) * ny > 0;
      return all.some(function (b) { return b !== c && (b.mid[0] - x) * nx + (b.mid[1] - y) * ny > 0 === side && b.seen.some(function (p) { return Math.hypot(p[0] - x, p[1] - y) < 6; }); });
    }
    /* along the line: names is one county, or two back to back */
    function along(c, names, tight, only) {
      var len = Math.max.apply(0, names.map(function (n) { return n.name.length; })) * wide, half = Math.ceil(len / 2 / step), best = null;
      (only || c.runs).forEach(function (run) {
        for (var i = half; i < run.length - half; i += 2) {
          var a = run[i - half], z = run[i + half], long = Math.hypot(z[0] - a[0], z[1] - a[1]);
          if (long < len * .94) continue;
          var ux = (z[0] - a[0]) / long, uy = (z[1] - a[1]) / long, cx = (a[0] + z[0]) / 2, cy = (a[1] + z[1]) / 2, bent = false;
          for (var j = i - half; j <= i + half && !bent; j += 2) bent = Math.abs((run[j][0] - cx) * uy - (run[j][1] - cy) * ux) > 4;
          if (bent) continue;
          if (names[1]) { var m = line(cx, cy, 0, 0, 9, all.indexOf(c)); if (m > 4 || !names[1].seen.some(function (p) { return Math.hypot(p[0] - cx, p[1] - cy) < 6; })) continue; }
          if (unsure(c, cx, cy, -uy, ux)) continue;
          var turn = Math.atan2(uy, ux) * 180 / Math.PI; if (turn > 88) turn -= 180; if (turn < -92) turn += 180;
          var score = 0, spots = names.map(function (n) {
            var side = toward(n, cx, cy, -uy, ux) ? 1 : -1, x = cx - uy * side * (tight ? 10 : off), y = cy + ux * side * (tight ? 10 : off), l = n.name.length * wide;
            var w = l * Math.abs(ux) + 12 * Math.abs(uy), h = l * Math.abs(uy) + 12 * Math.abs(ux);
            if (!open(x, y, w, h, tight) || over(x, y, w, h, o.own) || wet(x, y, w, h)) return null;
            /* no border runs through a border's name, its own or another */
            for (var q = -l / 2; q <= l / 2; q += 6) if (line(x + ux * q, y + uy * q, 0, 0, 7) < 5 || o.bars && o.bars(x + ux * q, y + uy * q, 0, 0, 8) < 7 || road(x + ux * q, y + uy * q, 8, 8)) return null;
            score += rate(x, y, w, h);
            return { rows: [n.name], x: x, y: y, w: w, h: h, turn: turn };
          });
          if (spots.indexOf(null) >= 0) continue;
          if (!best || score > best.score) best = { spots: spots, score: score };
        }
      });
      return best;
    }
    /* no straight stretch long enough: level, in its own county, close to the line and never across one */
    function level(c, tight, only, short) {
      /* a ZIP area whose town has its own point on the map is not named a second time out in the open, only along its line */
      if (c.town && !short) return null;
      var best = null, seen = only || c.seen, words = c.holds ? [c.name.slice(0, -6), c.name.slice(-5)] : c.name.split(' ');
      [[c.name], words].concat(short ? [[words[0]]] : []).forEach(function (rows, two) {
        var w = Math.max.apply(0, rows.map(function (r) { return r.length; })) * wide, h = rows.length * 13;
        seen.forEach(function (p, i) {
          var q = seen[Math.min(seen.length - 1, i + 3)], r = seen[Math.max(0, i - 3)], long = Math.hypot(q[0] - r[0], q[1] - r[1]);
          if (i % 2 || !long || long > step * 9) return;
          var nx = -(q[1] - r[1]) / long, ny = (q[0] - r[0]) / long;
          if (!toward(c, p[0], p[1], nx, ny)) { nx = -nx; ny = -ny; }
          if (unsure(c, p[0], p[1], nx, ny)) return;
          (c.holds ? tight ? [3, 28] : [5, 9, 14, 20] : tight ? [3, 50, 70, 95, 125] : [5, 12, 22, 34]).forEach(function (gap) {
            var far = Math.abs(nx) * w / 2 + Math.abs(ny) * h / 2 + gap, x = p[0] + nx * far, y = p[1] + ny * far;
            if (!open(x, y, w, h, tight) || line(x, y, w, h, 4) < (tight ? 2.5 : 4) || o.bars && o.bars(x, y, w, h, 4) < 3 || over(x, y, w, h, o.own) || wet(x, y, w, h) || road(x, y, w, h)) return;
            for (var s = 8; s < gap; s += 3) if (line(p[0] + nx * s, p[1] + ny * s, 0, 0, 4) < 4) return;
            if (c.holds && !c.holds(x, y)) return;
            var score = rate(x, y, w, h) - gap - two * 4 - (!fair && flow(x, y, w, h, 4) < 3 ? 25 : 0) - (c.holds && flow(p[0], p[1], 0, 0, 5) < 4 ? 40 : 0);
            if (!best || score > best.score) best = { spots: [{ rows: rows, x: x, y: y, w: w, h: h, turn: 0 }], score: score };
          });
        });
      });
      return best;
    }
    /* no spot beside the line itself: the nearest clear ground in its own county, a little way in */
    function inland(c) {
      if (c.holds || !o.places || !c.seen.length) return null;
      var best = null, seen = isgSpots([c.seen]), b = [1e9, 1e9, -1e9, -1e9];
      c.seen.forEach(function (p) { b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; });
      [[c.name], c.name.split(' ')].forEach(function (rows, two) {
        var w = Math.max.apply(0, rows.map(function (r) { return r.length; })) * wide, h = rows.length * 13;
        for (var x = Math.max(w / 2 + 3, b[0] - w / 2 - 80); x <= Math.min(W - w / 2 - 3, b[2] + w / 2 + 80); x += 6) for (var y = Math.max(h / 2 + 3, b[1] - h / 2 - 80); y <= Math.min(H - h / 2 - 3, b[3] + h / 2 + 80); y += 5) {
          if (!open(x, y, w, h, true) || road(x, y, w, h) || line(x, y, w, h, 4) < 3 || o.bars && o.bars(x, y, w, h, 4) < 3) continue;
          var gap = seen(x, y, w, h, 80); if (gap > 79 || best && -gap - two * 4 <= best.score) continue;
          var side = county(x, y), f = side ? side === c.name : (o.places.outer([(x - at0[0]) / ks0, (y - at0[1]) / ks0]) || [])[0] === c.name;
          if (!f || over(x, y, w, h, o.own) || wet(x, y, w, h)) continue;
          best = { spots: [{ rows: rows, x: x, y: y, w: w, h: h, turn: 0 }], score: -gap - two * 4 };
        }
      });
      return best;
    }
    function set(at, names) {
      if (!at) return;
      at.spots.forEach(function (s, i) { o.put(s.rows.map(function (r) { return r.toUpperCase(); }), s.x, s.y, s.turn); o.taken.push([s.x - s.w / 2, s.y - s.h / 2, s.x + s.w / 2, s.y + s.h / 2]); named[names[i].name] = 1; if (o.posts) o.posts.push([names[i].name, s.x, s.y]); });
    }
    all.sort(function (a, b) { return b.seen.length - a.seen.length; });
    line = isgSpots(all.map(function (c) { return c.seen; }));
    all.forEach(function (a, i) { all.slice(i + 1).forEach(function (b) {
      if (o.only && (o.only.indexOf(a.name) < 0 || o.only.indexOf(b.name) < 0)) return;
      /* a small map names each county once */
      if (W < 600 ? named[a.name] || named[b.name] : named[a.name] && named[b.name] && (o.posts && !o.only || a.seen.length + b.seen.length < 300)) return;
      set(along(a, [a, b]), [a, b]);
    }); });
    /* full screen sets its names again after every drag, so it takes the short way there */
    (o.paved && o.big ? [[true, 1, 0], [true, 0, 0], [false, 0, 0]] : o.paved ? [[true, 2, 0], [true, 1, 0], [true, 2, 1], [true, 1, 1], [true, 0, 0], [false, 1, 0], [false, 0, 0]] : [[true, 0, 0], [false, 0, 0]]).forEach(function (f) {
      fair = f[0]; clean = f[1]; ink = f[2];
      /* on the small map a county with no clear spot left asks for its place ahead of the other names in the next try; an area named along its line never stands on a highway */
      if (o.paved && (!fair || !clean || ink) && (o.zips || o.again)) return;
      all.forEach(function (c) { if (!named[c.name] && (!o.only || o.only.indexOf(c.name) >= 0)) set(along(c, [c]) || level(c) || along(c, [c], true) || level(c, true) || !o.big && inland(c), [c]); });
    });
    if (o.posts && !o.only) stretches();
    /* a border can run into the view more than once, or a long way: every stretch says what lies on both its sides (Alex 2026-12-27: "the dotted line on the map is not
       labeled. this goes for all maps"). Only what a stretch still lacks is added, off rivers and lakes */
    function stretches() {
      var most = W < 600 ? 700 : 420, apart = 260, near1 = all.map(function (c) { return isgSpots([c.seen]); });
      fair = true; clean = 2; ink = 0;
      function lacks(c, seg, far) { return !o.posts.some(function (t) { return t[0] === c.name && seg.some(function (p) { return Math.hypot(p[0] - t[1], p[1] - t[2]) < (far || 45); }); }); }
      /* never the same name twice side by side */
      function fresh(at, names, apart1) { return at && at.spots.every(function (s, i) { return !o.posts.some(function (t) { return t[0] === names[i].name && Math.hypot(s.x - t[1], s.y - t[2]) < (apart1 || apart); }); }) ? at : null; }
      all.forEach(function (a, i) { all.forEach(function (b, j) {
        if (j <= i) return;
        var segs = [], seg = null;
        a.runs.forEach(function (run) { seg = null; run.forEach(function (p) {
          /* under the lake itself a line is not seen: each piece of it on land is a line of its own (the ZIP line through Turtle-Flambeau was named only past its far end) */
          if (p[0] < 0 || p[0] > W || p[1] < 0 || p[1] > H || o.zips && o.own(p[0], p[1]) || near1[j](p[0], p[1], 0, 0, 5) > 4) { seg = null; return; }
          /* a border that turns a corner is two lines to the eye */
          var n = seg ? seg.length : 0, u = n > 16 && seg[n - 9], v = n > 16 && seg[n - 17];
          if (u && ((p[0] - u[0]) * (u[0] - v[0]) + (p[1] - u[1]) * (u[1] - v[1])) / (Math.hypot(p[0] - u[0], p[1] - u[1]) * Math.hypot(u[0] - v[0], u[1] - v[1]) || 1) < .35) seg = null;
          if (!seg) segs.push(seg = []); seg.push(p);
        }); });
        segs.forEach(function (l) {
          if (l.length * step < (o.zips ? 15 : 40)) return;
          var n = Math.max(1, Math.round(l.length * step / most)), size = Math.ceil(l.length / n);
          for (var q = 0; q < n; q++) {
            var part = l.slice(q * size, (q + 1) * size), left = [a, b].filter(function (c) { return lacks(c, part); });
            if (left.length === 2) { var two = fresh(along(a, [a, b], false, [part]), [a, b]); if (two) { set(two, [a, b]); continue; } }
            (o.paved ? o.big ? [1] : [2, 1] : [0]).forEach(function (f) {
              clean = f;
              left.forEach(function (c) { if (lacks(c, part)) set(fresh(along(c, [c], false, [part]), [c]) || fresh(level(c, false, part), [c]) || fresh(along(c, [c], true, [part]), [c]) || fresh(level(c, true, part), [c]), [c]); });
            });
            /* a straight piece still bare on a side, often between two arms of the lake: a name that stands near another piece may come again, or the town alone */
            if (o.paved) clean = 1;
            if (o.zips && n < 2 && Math.hypot(l[0][0] - l[l.length - 1][0], l[0][1] - l[l.length - 1][1]) > l.length * step * .9) [a, b].forEach(function (c) { if (lacks(c, part)) set(fresh(level(c, false, part, true) || level(c, true, part, true), [c], 110), [c]); });
            /* no room for any name on either side: that piece is left out of the drawing until the visitor zooms in. A piece along a creek reads as the creek and stays */
            if (o.zips && o.bare) {
              var dry = [], cut = null; part.forEach(function (p) { if (flow(p[0], p[1], 0, 0, 6) < 5) cut = null; else { if (!cut) dry.push(cut = []); cut.push(p); } });
              if (dry.length < 2 && dry[0] && dry[0].length > part.length * .7) dry = [part];
              dry.forEach(function (d) {
                if (d.length * step < 15) return;
                var far = d.length * step < 100 ? 65 : 85;
                if (!lacks(a, d, far) || !lacks(b, d, far)) return;
                /* only a long straight piece earns a name here: a short one, or one that wanders, would leave the name out in the open (Alex: "just kind of out there randomly") */
                if (d.length * step > 90 && Math.hypot(d[0][0] - d[d.length - 1][0], d[0][1] - d[d.length - 1][1]) > d.length * step * .9) [a, b].forEach(function (c) { if (lacks(c, d)) set(fresh(along(c, [c], true, [d]) || level(c, false, d, true) || level(c, true, d, true), [c], 110), [c]); });
                if (lacks(a, d, far) && lacks(b, d, far)) o.bare(d);
              });
            }
            clean = 2;
          }
        });
      }); });
    }
    return all.filter(function (c) { return !named[c.name] && (!o.only || o.only.indexOf(c.name) >= 0) && c.seen.length * step > 60; }).map(function (c) { return c.name; });
  }
  function pen(i) {
    var s = STYLE[i % STYLE.length];
    return { fill: 'none', stroke: '#fff', 'stroke-width': s[1], 'stroke-dasharray': s[0], 'stroke-linecap': s[0] === '0.1 3.6' ? 'round' : 'butt',
      'stroke-linejoin': 'round', 'vector-effect': 'non-scaling-stroke' };
  }
  /* a file's metres to the map's own units */
  function ring(d, pts, pj) { return pts.map(function (p) { return [(d.at[0] + p[0] - pj[0]) * pj[2], (pj[1] - d.at[1] + p[1]) * pj[2]]; }); }
  /* the page's own path data (absolute M, relative l) as rings */
  function rings(d) {
    return d.split('M').slice(1).map(function (t) {
      var n = t.replace(/[lz]/g, ' ').replace(/-/g, ' -').trim().split(/[ ,]+/).map(Number), x = 0, y = 0, o = [];
      for (var i = 0; i + 1 < n.length; i += 2) { x += n[i]; y += n[i + 1]; o.push([x, y]); }
      return o;
    });
  }
  function within(x, y, rs) {
    var c = false;
    rs.forEach(function (r) { for (var i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > y) !== (r[j][1] > y) && x < (r[j][0] - r[i][0]) * (y - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; });
    return c;
  }
  /* skip(p, q): this edge is left out. Always one list that grows: joining a new list per edge stood still for a second on a large lake zoomed in (Chippewa, 2026-12-26) */
  function fine(r, step, open, skip) {
    var o = [];
    for (var i = 0; i < r.length - (open ? 1 : 0); i++) {
      var p = r[i], q = r[(i + 1) % r.length]; if (skip && skip(p, q)) continue;
      var n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / step));
      for (var j = 0; j < n; j++) o.push([p[0] + (q[0] - p[0]) * j / n, p[1] + (q[1] - p[1]) * j / n]);
    }
    return o;
  }
  /* the height a phone's map needs, from the lake's outline alone */
  function least(map, many) {
    var q = [].concat.apply([], [].concat.apply([], map.mb.map(function (m) { return rings(m[3]); }))), span = function (k) { var v = q.map(function (p) { return p[k]; }); return Math.max.apply(0, v) - Math.min.apply(0, v); }, r = span(1) / span(0);
    return function (w) { return Math.round(many ? Math.max(w * .72, Math.min(w * 1.2, w * r / 1.3)) : Math.max(w * .5, Math.min(Math.max(w * .74, 340), w * r / 1.75))); };
  }
  /* The surroundings: view, roads, buildings and names. Returns the function that sets the view and places the names for the size on screen. */
  /* many: the page shows several lakes (a chain), so each of them is named on its own water */
  function around(svg, map, lakes, many, homes) {
    var pj = map.pj, own = [], home = null, lastW = 0, lastH = 0, lastT = 0, lastN = 0;
    /* the state's list adds a number to some flowages, and still carries one name nobody should read on a map */
    function tidy(n) { return /^negro /i.test(n || '') ? '' : (n || '').replace(/ \d{3}$/, ''); }
    var crew = map.mb.map(function (m) { return { name: tidy(m[0]), rings: rings(m[3]), own: true }; });
    crew.forEach(function (m) { own = own.concat(m.rings); });
    /* land inside a lake (its rings run the other way round). A border can cross a large island and is named there: Turtle-Flambeau's arms close round some 2,300 acres */
    var isles = [].concat.apply([], crew.map(function (m) {
      var a = m.rings.map(function (r) { for (var i = 0, j = r.length - 1, t = 0; i < r.length; j = i++) t += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return t; }), big = a.reduce(function (p, q) { return Math.abs(q) > Math.abs(p) ? q : p; }, 0);
      return m.rings.filter(function (r, i) { return a[i] * big < 0; });
    }));
    var next = [].concat.apply([], lakes.map(function (d) { return (d.next || []).map(function (n) {
      for (var i = 0, p = []; i < n[2].length; i += 2) p.push([n[2][i], n[2][i + 1]]);
      return { name: n[0], ring: ring(d, p, pj) };
    }); }));
    function mid(r) { return r.reduce(function (a, p) { return [a[0] + p[0] / r.length, a[1] + p[1] / r.length]; }, [0, 0]); }
    /* a lake the page's record leaves unnamed takes the name the lake file has for it */
    var others = map.ow.map(function (o) {
      var rs = rings(o[2]), name = tidy(o[0]);
      if (/^un(named)? (spring|lake|pond)$/i.test(name)) name = '';
      return { name: name, rings: rs };
    });
    next.forEach(function (n) {
      if (/^un(named)? /i.test(n.name) || others.some(function (o) { return o.name === n.name; }) || crew.some(function (o) { return o.name === n.name; })) return;
      var m = mid(n.ring), best = null;
      others.forEach(function (o) { if (o.name || !o.rings[0]) return; var c = mid(o.rings[0]), d = Math.hypot(m[0] - c[0], m[1] - c[1]); if (d < 40 && (!best || d < best.d)) best = { d: d, o: o }; });
      if (best) best.o.name = n.name;
    });
    var roads = [], refs = map.rd.map(function (r) { return String(r[1]); }), extra = {};
    lakes.forEach(function (d) { (d.road || []).forEach(function (r) {
      for (var i = 0, p = []; i < r[2].length; i += 2) p.push([r[2][i], r[2][i + 1]]);
      /* highways are on the page's map already, with their badges */
      if (/(Hwy|Highway) /.test(r[0]) && !/\bOld\b/.test(r[0]) && refs.indexOf(r[0].split(' ').pop()) >= 0) return;
      if (!r[1] && !(r[3] >= 2)) return;
      /* one the page's map lacks gets the same sign as the rest, never its name written out */
      var hw = r[1] && r[0].match(/^(?:(County) |US )?Hwy ([A-Z0-9]{1,3})$/);
      if (hw) { (extra[r[0]] = extra[r[0]] || { ref: hw[2], cty: !!hw[1], line: [] }).line.push(ring(d, p, pj)); return; }
      roads.push({ name: r[0], lots: r[3] || 0, p: ring(d, p, pj) });
    }); });
    var under = el('g', { 'class': 'isg-wrd', 'pointer-events': 'none', fill: 'none', stroke: '#fff', 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
    roads.forEach(function (r) { r.pen = el('path', { d: 'M' + r.p.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'), 'vector-effect': 'non-scaling-stroke' }, under); });
    svg.insertBefore(under, svg.querySelector('a, .isg-wmap__ow, .isg-wmap__mb'));
    var spots = [];
    lakes.forEach(function (d) { (d.bld || []).forEach(function (b) { for (var i = 0, q = []; i < b.length; i += 2) q.push([b[i], b[i + 1]]); spots.push(ring(d, q, pj)); }); });
    el('path', { 'class': 'isg-wbd', fill: '#8e8e96', 'pointer-events': 'none', d: spots.map(function (b) {
      /* true footprints, drawn half again as large so they can be seen */
      var c = mid(b);
      return 'M' + b.map(function (p) { return (c[0] + (p[0] - c[0]) * 1.5).toFixed(1) + ' ' + (c[1] + (p[1] - c[1]) * 1.5).toFixed(1); }).join('L') + 'z';
    }).join('') }, under).setAttribute('stroke', 'none');
    Object.keys(extra).forEach(function (n) {
      var h = extra[n], at = h.line[0][h.line[0].length >> 1], x = Math.round(at[0]), y = Math.round(at[1]), w = h.cty ? 64 : 88;
      h.line.forEach(function (l) { el('path', { d: 'M' + l.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'), 'stroke-width': h.cty ? 11 : 16 }, under); });
      var g = el('g', { 'class': 'isg-wb', 'data-x': x, 'data-y': y, 'pointer-events': 'none' }, svg);
      el('rect', { x: x - w / 2, y: y - 28, width: w, height: 56, rx: h.cty ? 0 : 28, fill: '#fff', stroke: '#0C0F24', 'stroke-width': 4 }, g);
      el('text', { x: x, y: y + 12, 'font-size': 34, 'font-weight': 700, fill: '#0C0F24', 'text-anchor': 'middle' }, g).textContent = h.ref;
      g.__line = h.line;
    });
    var names = el('g', { 'class': 'isg-wnm', 'pointer-events': 'none' }, svg), ref = 1;   /* ref: the width of the view the names were laid out for */
    [].forEach.call(svg.querySelectorAll('g.isg-wcn'), function (g) { g.remove(); });
    /* the page's own scripts show their lake names again on phones; one replaced here stays hidden */
    el('style', {}, svg).textContent = '.isg-wl[data-isgoff],.isg-wb[data-isgoff],.isg-wzl[data-isgoff]{visibility:hidden!important}.isg-wzd{display:none!important}';
    [].forEach.call(svg.querySelectorAll('text.isg-wl--ow,text.isg-wl--mb'), function (t) { t.setAttribute('data-isgoff', ''); });
    var badges = [].map.call(svg.querySelectorAll('g.isg-wb'), function (g, i) { return { g: g, kids: [].map.call(g.children, function (c) { var z = {}; ['width', 'height', 'rx', 'font-size'].forEach(function (n) { if (c.getAttribute(n)) z[n] = +c.getAttribute(n); }); return [c, +c.getAttribute('x'), +c.getAttribute('y'), z]; }), x: +g.getAttribute('data-x'), y: +g.getAttribute('data-y'), line: g.__line || rings((map.rd.filter(function (r) { return String(r[1]).length < 4; })[i] || ['', '', ''])[2]) }; });

    /* the lake fills the view, with room around it for its neighbors */
    function view(b, out, loose) {
      var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      own.forEach(function (r) { r.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }); });
      /* a small lake right beside this one is taken in whole, never cut to a scrap at the edge */
      var tall = y1 - y0, wide = x1 - x0, bx = [x0, y0, x1, y1];
      others.forEach(function (o) {
        if (!o.name) return;
        var q = [1e9, 1e9, -1e9, -1e9];
        o.rings.forEach(function (r) { r.forEach(function (p) { q = [Math.min(q[0], p[0]), Math.min(q[1], p[1]), Math.max(q[2], p[0]), Math.max(q[3], p[1])]; }); });
        if (q[0] < bx[2] && q[2] > bx[0] && (q[3] - q[1]) < tall * .4 && q[1] < bx[3] + tall * .13 && q[3] > bx[1] - tall * .13) { y0 = Math.min(y0, Math.max(q[1], bx[1] - tall * .3)); y1 = Math.max(y1, Math.min(q[3], bx[3] + tall * .3)); }
      });
      /* a short frame, as on phones, goes to the lake itself */
      var low = b.height < 400;
      if (low || many) { y0 = bx[1]; y1 = bx[3]; }
      var h = Math.max(tall * (many ? 1.07 : low ? 1.12 : 1.2), (y1 - y0) * 1.1, wide * (many ? 1.12 : 1.26) * b.height / b.width), w = h * b.width / b.height;
      w *= out; h *= out;
      /* never past the edge of what the page's map holds, the large map included: it used to show more and blur the gap (Alex 2026-12-25, his phone: "these maps
         still fade out at the bottom") */
      if (loose) return [w, h];
      var most = Math.min(1, map.W / w, map.HH / h); w *= most; h *= most;
      function seat() { return [Math.max(0, Math.min(map.W - w, (x0 + x1 - w) / 2)), Math.max(0, Math.min(map.HH - h, (y0 + y1 - h) / 2)), w, h]; }
      var at = seat(), rim = 14 / b.width * w;
      /* a home for sale just past the edge is taken in, as long as the lake keeps most of its size */
      var past = homes.list.filter(function (o) { return o.p[0] < at[0] + rim || o.p[0] > at[0] + w - rim || o.p[1] < at[1] + rim || o.p[1] > at[1] + h - rim; });
      if (past.length) {
        var X0 = x0, Y0 = y0, X1 = x1, Y1 = y1, room = Math.max(w, h) * .3;
        past.forEach(function (o) {
          if (o.p[0] < at[0] - room || o.p[0] > at[0] + w + room || o.p[1] < at[1] - room || o.p[1] > at[1] + h + room) return;
          x0 = Math.min(x0, o.p[0] - rim * 2); x1 = Math.max(x1, o.p[0] + rim * 2); y0 = Math.min(y0, o.p[1] - rim * 2); y1 = Math.max(y1, o.p[1] + rim * 2);
        });
        var H = Math.max(h, y1 - y0, (x1 - x0) * b.height / b.width), grow = Math.min(H / h, 1.3, map.W / w, map.HH / h);
        if (H / h > 1.3) { x0 = X0; y0 = Y0; x1 = X1; y1 = Y1; } else { w *= grow; h *= grow; }
        at = seat();
      }
      return at;
    }
    var vast = lakes.some(function (d) { return d.far; }), places = isgPlaces(svg, map, wtm);
    map.W = map.W || map.w; map.HH = map.HH || map.h;
    /* phones: a tall lake asks the first-screen fit for a taller map, so it is not drawn small in a low strip */
    (function () {
      svg.__isgLeast = least(map, many);
      if (window.isgLakeFit) window.isgLakeFit();
    })();
    var shy = [], first = [], lined = (map.cl || []).some(function (c) { return c[1]; });
    var ids = 0, turn = 0, busy = false, next1 = [], cover = null, best = null;
    /* a hard lake is laid out several times. Each try runs on its own so the page never locks up, under a still copy of the last finished map; `done` runs once the map stands */
    run.view = function (w, h) { return view({ width: w, height: h }, 1); };
    /* how wide the large map can be at this height with the whole lake in it and ground right to its sides */
    run.span = function (w, h) { var v = view({ width: w, height: h }, 1, true); return v[0] > map.W ? Math.round(w * map.W / v[0]) : w; };
    /* everyone who asked while the map was being laid out hears when it stands */
    function after(done) { if (done && next1.indexOf(done) < 0) next1.push(done); }
    /* the small map and the large one each stay as they were laid out, names, signs, prices and all, so going back to one is not laid out again */
    run.keep = function () {
      return busy ? null : { names: names, ref: ref, was: [lastW, lastH, lastT, lastN, home.slice(), best, shy, first, map.w, map.h], at: homes.at, full: svg.__isgFull, pins: badges.map(function (q) { return q.pin; }),
        all: [].map.call(svg.querySelectorAll('*'), function (e) { return [e, [].map.call(e.attributes, function (a) { return [a.name, a.value]; }), [].slice.call(e.childNodes).filter(function (c) { return !c.classList || !c.classList.contains('isg-wgone'); })]; }) };
    };
    run.back = function (k) {
      turn++; busy = false; next1 = []; if (cover) { cover.remove(); cover = null; }
      near.drop(); ref = k.ref;
      /* the names laid out for a zoomed view give way to the ones kept */
      if (names !== k.names) { names.remove(); names = k.names; svg.appendChild(names); names.getAnimations().forEach(function (a) { a.cancel(); }); }
      var w = k.was; lastW = w[0]; lastH = w[1]; lastT = w[2]; lastN = w[3]; home = w[4].slice(); best = w[5]; shy = w[6]; first = w[7]; map.w = w[8]; map.h = w[9]; svg.__isgFull = k.full; badges.forEach(function (q, i) { q.pin = k.pins[i]; });
      k.all.forEach(function (q) {
        var e = q[0], had = {};
        q[1].forEach(function (a) { had[a[0]] = 1; if (e.getAttribute(a[0]) !== a[1]) e.setAttribute(a[0], a[1]); });
        [].slice.call(e.attributes).forEach(function (a) { if (!had[a.name]) e.removeAttribute(a.name); });
        if (e.childNodes.length !== q[2].length || q[2].some(function (c, i) { return e.childNodes[i] !== c; })) e.replaceChildren.apply(e, q[2]);
      });
      if (svg.__isgSetF) svg.__isgSetF(home);
      homes.at = k.at; homes.draw();
    };
    /* the other size starts from no earlier result */
    run.fresh = function () { best = null; shy = []; first = []; };
    run.ref = function () { return ref; };
    /* The large map on the move. What is written on it is pinned to its spot on the ground and rides along at its own size; as the map zooms, more names fade in and
       crowded ones fade out, and none slides across the map (Alex 2026-12-25: "the moving of every single element when the scope readjusts is a little weird. Can you make
       it a bit smoother ore like Google maps"). What needed a line from far away stands on its own road or lake up close (2026-12-24: "when you zoom in there might not be
       a need for those road names and stuff to still have lines coming off of them"). Each view is worked out in short slices beside the names on show; `placed` runs
       once they are in, before the change shows */
    var zoomed = null;
    function near(v, placed, whole) {
      near.drop();
      var me = ++turn, old = names, rest = home, at = homes.at, b = svg.getBoundingClientRect(), z = zoomed = { whole: whole, v: v.slice(), b: b, then: [], old: old };
      names = z.names = el('g', { 'class': 'isg-wnew', 'pointer-events': 'none', style: 'visibility:hidden' }, svg);
      z.undo = function () { names = old; home = rest; homes.at = at; z.names.remove(); };
      isgSteps(lay(b, 1, 12, z), function () {
        var was = stands(old), signs = badges.map(ghost);
        zoomed = null; home = rest; old.__ref = ref; ref = v[2];
        z.then.forEach(function (f) { f(); });
        gone(old); names.setAttribute('class', 'isg-wnm'); names.style.visibility = ''; homes.draw(!whole);
        placed(old); change(was, old, signs);
      }, function () { return me === turn; }, 9);
    }
    near.drop = function () { if (zoomed) { turn++; zoomed.undo(); zoomed = null; } };
    /* the large map's own frame, before its names are placed for it */
    run.wide = function (v) {
      turn++; busy = false; if (cover) { cover.remove(); cover = null; } home = v.slice(0, 4); map.w = home[2]; map.h = home[3]; svg.__isgFull = home.slice();
      run.fresh(); var b = svg.getBoundingClientRect(); lastW = b.width; lastH = b.height;
      if (window.ISG && ISG.water && ISG.water.labels) ISG.water.labels();
    };
    run.near = near; run.drop = near.drop;
    /* back to the whole view: the names it had */
    run.home = function (k, placed) { near.drop(); var old = names, was = stands(old), signs = badges.map(ghost); old.__ref = ref; homes.soft = true; run.back(k); homes.soft = false; svg.appendChild(old); gone(old); placed(old); change(was, old, signs); };
    function gone(g) { g.setAttribute('class', 'isg-wgone'); }
    function spot(e) { var r = e.getBoundingClientRect(); return [(r.left + r.right) / 2, (r.top + r.bottom) / 2]; }
    /* where every name on show stands */
    function stands(g) {
      var o = {};
      [].forEach.call(g.querySelectorAll('text'), function (t) { var a = /rotate\((-?[\d.]+)/.exec(t.getAttribute('transform') || ''); o[t.__pin ? t.__pin.key : t.textContent] = { e: t, at: spot(t), turn: a ? +a[1] : 0, tie: t.__tie }; });
      return o;
    }
    /* a sign is one piece that is moved: a copy of it fades out where it stood */
    function ghost(q) {
      if (q.g.hasAttribute('data-isgoff') || getComputedStyle(q.g).visibility === 'hidden') return null;
      var c = q.g.cloneNode(true); c.setAttribute('class', 'isg-wbg'); return { c: c, at: spot(q.g) };
    }
    /* what has not moved stays as it is; the rest fades in and out where it stands */
    function change(was, old, signs) {
      if (!svg.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { old.remove(); return; }
      function come(e) { e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease' }); }
      function still(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]) < 1.6; }
      var now = stands(names), ties = [];
      Object.keys(now).forEach(function (key) {
        var n = now[key], w = was[key], same = w && still(w.at, n.at) && Math.abs(w.turn - n.turn) < 1;
        if (same) w.e.style.display = 'none'; else come(n.e);
        if (n.tie) { ties.push(n.tie); if (same && w.tie) w.tie.style.display = 'none'; else come(n.tie); }
      });
      [].forEach.call(names.querySelectorAll('.isg-wtie'), function (t) { if (ties.indexOf(t) < 0) come(t); });
      badges.forEach(function (q, i) {
        var w = signs[i], on = !q.g.hasAttribute('data-isgoff') && getComputedStyle(q.g).visibility !== 'hidden';
        if (w && on && still(w.at, spot(q.g))) return;
        if (w) old.appendChild(w.c);
        if (on) come(q.g);
      });
      old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: 'ease', fill: 'forwards' }); setTimeout(function () { if (old !== names) old.remove(); }, 220);
    }
    return run;
    function run(done) {
      var b = svg.getBoundingClientRect();
      if (b.width < 100) return;
      /* the page adds its town names late, once its own data is in */
      var towns = svg.querySelectorAll('text.isg-wl--zn').length + places.load().count();
      if (Math.abs(b.width - lastW) < 2 && Math.abs(b.height - lastH) < 2 && towns === lastT && homes.list.length === lastN && home) { if (busy) after(done); else if (done) done(); return; }
      lastW = b.width; lastH = b.height; lastT = towns; lastN = homes.list.length;
      /* as close as every road and lake can still be named; each step back shows a little more land; on a small screen road names go a size down last */
      var tries = [[1, 12], [1.07, 12], [1.15, 12], [1.24, 12], [1, 10.5], [1.07, 10.5], [1.15, 10.5], [1.24, 10.5]];
      /* several lakes at once: the frame is theirs, and one layout is slow enough on a phone */
      many && (tries = [[1, 12], [1, 10.5]]);
      /* the large map keeps the view it grew to, and has room for its names */
      if (svg.__isgBig) tries = [[1, 12]];
      /* the order they are tried in: most likely winner first, measured on eight lakes at phone and computer size. A slow phone stops once it has spent half a second
         and keeps the best so far, since eight layouts held the finished map back about four seconds there (Alex 2026-12-23: "the load times on these lake maps are
         insanely long"). A map laid out before starts from what won last time and stops if it names as much */
      var order = svg.__isgBig ? [0] : many ? [0, 1] : [0, 2, 1, 4, 5, 6, 3, 7], began = performance.now(), last = -1;
      if (best) { order.splice(order.indexOf(best[0]), 1); order.unshift(best[0]); }
      var left = tries.map(function () { return 1e9; }), asks = [[]], wants = [best ? best[2] : []], keep = [], kept = [], me = ++turn, still = cover || svg.cloneNode(true);
      busy = true; after(done);
      /* while the large map is up the visitor is already using the page: the work goes in slices, so nothing stops */
      function pass(t, then) { var job = lay(b, t[0], t[1]); if (svg.__isgBig) isgSteps(job, then, function () { return me === turn; }); else then(isgSteps(job)); }
      function step(i) {
        if (me !== turn) return;
        var n = order[i], enough = i > 1 && performance.now() - began > 500 || i === 1 && best && left[last] <= best[1];
        if (i < tries.length && !enough) {
          shy = asks[i]; first = wants[i];
          pass(tries[n], function (short) {
            left[n] = short; last = n; keep[n] = shy; kept[n] = first;
            wants[i + 1] = first.concat((svg.getAttribute('data-lone') || '').split(', ').filter(function (n) { return n && first.indexOf(n) < 0; }));
            /* the next try keeps the prices away from every road this one could not name */
            asks[i + 1] = shy.concat((svg.getAttribute('data-bare') || '').split(', ').filter(function (n) { return n && shy.indexOf(n) < 0; }));
            if (!short) return stand();
            if (!svg.__isgBig) lid();
            setTimeout(function () { step(i + 1); }, 0);
          });
        } else {
          var win = left.indexOf(Math.min.apply(0, left)), t = tries[win];
          if (win === last) stand(); else { shy = keep[win]; first = kept[win]; pass(t, stand); }
        }
      }
      function stand() {
        var n = left.indexOf(Math.min.apply(0, left)); best = [n, left[n], kept[n]];
        /* the phone page crops its map from this view each time it fits the first screen */
        svg.__isgFull = home.slice();
        homes.draw();
        busy = false;
        var go = next1; next1 = [];
        if (cover) { lift(cover); cover = null; }
        go.forEach(function (f) { f(); });
      }
      /* the picture the visitor has been looking at stays on top while the names are worked out */
      function lid() {
        if (cover) return;
        cover = still; cover.setAttribute('aria-hidden', 'true'); cover.style.cssText += ';position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none;background:#eee';
        isgOwnIds(cover);
        svg.parentNode.insertBefore(cover, svg.nextSibling);
      }
      if (seen() && !svg.__isgBig) lid();
      step(0);
    }
    function seen() { return !document.hidden && !document.documentElement.classList.contains('isg-area-hold') && !svg.closest('.isg-hmw,.isg-lkv'); }
    /* the finished map takes over without a jump: the picture on top glides to the new view as it fades, so the lake is one lake all the way
       (Alex dislikes a map that shifts after it shows). Only the picture moves; the map under it is being measured and stands still */
    function lift(old) {
      var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!seen() || calm || !old.animate) { old.remove(); return; }
      var a = (old.getAttribute('viewBox') || '').split(' ').map(Number), v = (svg.getAttribute('viewBox') || '').split(' ').map(Number), b = svg.getBoundingClientRect(), k = a[2] / v[2], to = 'none';
      if (k > .5 && k < 2 && Math.abs(a[2] / a[3] / (v[2] / v[3]) - 1) < .03) to = 'translate(' + ((a[0] - v[0]) / v[2] * b.width).toFixed(2) + 'px,' + ((a[1] - v[1]) / v[3] * b.height).toFixed(2) + 'px) scale(' + k.toFixed(4) + ')';
      old.style.transformOrigin = '0 0';
      var run = old.animate([{ transform: to === 'none' ? 'none' : 'translate(0px,0px) scale(1)', opacity: 1 }, { transform: to, opacity: 0 }], { duration: 420, easing: 'ease', fill: 'forwards' });
      run.onfinish = run.oncancel = function () { old.remove(); };
      [].forEach.call(svg.parentNode.querySelectorAll('.isg-whm'), function (t) { t.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'ease' }); });
    }
    /* the map's own buttons (lake-big.js) keep their corners */
    function corners(W, H) { return svg.__isgBig && !window.matchMedia('(min-width: 992px)').matches ? [] : [[W - 46, 0, W, svg.__isgBig ? 162 : 46]].concat(svg.__isgBig ? [[0, H - 42, 300, H]] : []); }
    /* Z: the view the large map is zoomed to (see near); nothing on show changes until that layout is whole */
    function* lay(b, out, type, Z) {
      /* `into`: zoomed in. The large map's whole view is worked out beside the names on show too, by the rules of a map at rest */
      var into = Z && !Z.whole;
      home = Z ? Z.v.slice() : view(b, out);
      if (!Z) { map.w = home[2]; map.h = home[3]; ref = home[2]; }
      var shown = homes.at;
      if (Z); else if (svg.__isgSetF) svg.__isgSetF(home); else svg.setAttribute('viewBox', home.map(function (q) { return Math.round(q * 10) / 10; }).join(' '));
      var k = b.width / home[2], W = b.width, H = b.height;
      function px(p) { return [(p[0] - home[0]) * k, (p[1] - home[1]) * k]; }
      function all(rs) { return rs.map(function (r) { return r.map(px); }); }
      /* zoomed in, only what is in or near the frame is gone through */
      function off(p, q) { return p[0] < -60 && q[0] < -60 || p[1] < -60 && q[1] < -60 || p[0] > W + 60 && q[0] > W + 60 || p[1] > H + 60 && q[1] > H + 60; }
      function dots(r, step, open) { return fine(r, step, open, into && off); }
      function runs(l) {
        if (!into) return [l];
        for (var i = 1, o = [], c = null; i < l.length; i++) { if (off(l[i - 1], l[i])) c = null; else if (c) c.push(l[i]); else o.push(c = [l[i - 1], l[i]]); }
        return o;
      }
      var mine = all(own), near = others.map(function (o) { return { name: o.name, rings: all(o.rings) }; }), taken = corners(W, H), put1 = {}, posts = [];
      var mineWet = isgWithin(mine, W, H), nearWet = isgWithin([].concat.apply([], near.map(function (o) { return o.rings; })), W, H);
      function wet(x, y) { return mineWet(x, y) || nearWet(x, y); }
      var onIsle = isles.length && isgWithin(all(isles), W, H);
      function openWet(x, y) { return mineWet(x, y) && !(onIsle && onIsle(x, y)); }
      names.textContent = '';
      /* the map may be on the move while a view is worked out: where something on show will stand in that view. Its size on screen stays; `grow` for what is drawn in the map's own units */
      var live = svg.getScreenCTM(), corner = svg.getBoundingClientRect();
      function seat(e, grow) {
        var r = e.getBoundingClientRect(); if (!r.width) return null;
        if (!Z) return [r.left - corner.left, r.top - corner.top, r.right - corner.left, r.bottom - corner.top];
        live = svg.getScreenCTM();
        var c = px([((r.left + r.right) / 2 - live.e) / live.a, ((r.top + r.bottom) / 2 - live.f) / live.d]), g = grow ? k / live.a / 2 : .5;
        return [c[0] - r.width * g, c[1] - r.height * g, c[0] + r.width * g, c[1] + r.height * g];
      }
      /* county lines and ZIP code lines: no name lies across one (Alex 2026-12-27: "hay lake's label has a line through it") */
      places.load();
      var borders = [].concat.apply([], (map.cl || []).filter(function (c) { return c[1]; }).map(function (c) { return [].concat.apply([], rings(c[1]).map(function (l) { return dots(l.map(px), 4, true); })); })), dashes = [].concat.apply([], places.pts.map(function (l) { return dots(l.map(px), 4, true); })), lax = false;
      var rim = isgSpots([borders]), zipRim = isgSpots([dashes]);
      function crossed(x, y, w, h) { return rim(x, y, w, h, 3) < 2 || zipRim(x, y, w, h, 3) < 2; }
      function free(x, y, w, h) { return (lax || !crossed(x, y, w, h)) && x - w / 2 > 6 && x + w / 2 < W - 6 && y - h / 2 > 6 && y + h / 2 < H - 6 && !taken.some(function (r) { return x + w / 2 > r[0] - 4 && x - w / 2 < r[2] + 4 && y + h / 2 > r[1] - 4 && y - h / 2 < r[3] + 4; }); }
      function edge(x, y, w, h) { for (var i = 0, o = []; i <= 6; i++) { var t = i / 6 - .5; o.push([x + w * t, y - h / 2], [x + w * t, y + h / 2], [x - w / 2, y + h * t], [x + w / 2, y + h * t]); } return o; }
      function rowsOf(name) { var w = name.split(' '), f = [[name]]; for (var i = 1; i < w.length; i++) f.push([w.slice(0, i).join(' '), w.slice(i).join(' ')]); return f; }
      /* every river and creek: a name that has to lie over one breaks the line behind its letters (Alex 2026-12-27: a lake's "label has a line through it") */
      var streams = null;
      function creek(x, y, w, h) {
        if (!streams) streams = isgSpots([[].concat.apply([], (map.st || []).map(function (s) { return [].concat.apply([], rings(s[1]).map(function (l) { return dots(l.map(px), 4, true); })); }))]);
        return streams(x, y, w, h, 1) < 1;
      }
      function write(rows, x, y, size, attrs) {
        if (!attrs.stroke && !/^#fff/.test(attrs.fill) && creek(x, y, isgWide(rows, size) * (attrs['letter-spacing'] ? 1.25 : 1), rows.length * size)) attrs = Object.assign({}, attrs, { stroke: '#eeeeee', 'paint-order': 'stroke', 'stroke-linejoin': 'round', 'stroke-width': 6 / k });
        /* Safari paints spaced letters one by one, so a letter's halo bites into the letter before it ("Second" read "Seccnd"). Names with a halo are not spaced, and spaced county names get a thin one */
        if (attrs['paint-order']) { if (attrs['letter-spacing']) attrs['stroke-width'] = 2.5 / k; else attrs = Object.assign({}, attrs, { 'class': ((attrs['class'] || '') + ' isg-whl').trim() }); }
        var t = el('text', Object.assign({ 'text-anchor': 'middle', 'font-family': 'Roboto, sans-serif', 'font-size': size / k, x: x / k + home[0], y: y / k + home[1] }, attrs), names);
        rows.forEach(function (r, i) { el('tspan', { x: x / k + home[0], dy: (i ? 1.1 : .35 - (rows.length - 1) * .55) + 'em' }, t).textContent = r; });
        /* what the pinch zoom scales from */
        t.__isgb = [size / k, attrs['stroke-width'] ? +attrs['stroke-width'] : 0];
        return t;
      }
      /* `at` is the middle of the name the line leads to: the pinch zoom shrinks the name and keeps that end of the line on it */
      var ties = [];
      function tie(l, at, kept) {
        ties.push(l);
        /* zoomed in, a name a step away from its road or lake needs no line (Alex 2026-12-24) */
        if (into && !kept && l.reduce(function (n, p, i) { return i ? n + Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0; }, 0) < 20) return null;
        var on = l.map(function (p) { return [p[0] / k + home[0], p[1] / k + home[1]]; });
        var t = el('path', { d: 'M' + on.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'), stroke: '#686672', 'stroke-width': 1, 'vector-effect': 'non-scaling-stroke', fill: 'none', 'class': 'isg-wtie' }, names);
        if (!at) return t;
        var far = [l[0], l[l.length - 1]].map(function (p) { return Math.hypot(p[0] - at[0], p[1] - at[1]); });
        t.__isgtie = { l: on, end: far[0] < far[1] ? 0 : l.length - 1, at: [at[0] / k + home[0], at[1] / k + home[1]] };
        /* on the large map the whole line keeps its size, from the spot it leads to */
        if (svg.__isgBig) t.__isgtie.a = on[far[0] < far[1] ? l.length - 1 : 0];
        return t;
      }
      /* the large map: every name keeps the spot on the ground it speaks for (a) and how far it stands from it on screen (off), so it can ride along and be put back as it was */
      var used = {}, held = {};
      function nearest(pts, x, y) { var b = null, m = 1e9; pts.forEach(function (p) { var d = Math.hypot(p[0] - x, p[1] - y); if (d < m) { m = d; b = p; } }); return b; }
      function strip(x, y, w, turn, rows) { var c = Math.cos(turn * Math.PI / 180), z = Math.sin(turn * Math.PI / 180), n = Math.ceil(w / 12), o = []; for (var j = 0; j < (rows || 1); j++) for (var i = 0; i <= n; i++) { var u = (i / n - .5) * w, v = (j - ((rows || 1) - 1) / 2) * 13; o.push([x + c * u - z * v, y + z * u + c * v]); } return o; }
      function pin(t, o) {
        if (!svg.__isgBig) return;
        function rel(l) { return l && l.map(function (p) { return [p[0] - o.a[0], p[1] - o.a[1]]; }); }
        used[o.key] = 1; t.__tie = o.line || null;
        t.__pin = Object.assign({}, o, { g: [o.a[0] / k + home[0], o.a[1] / k + home[1]], off: [o.at[0] - o.a[0], o.at[1] - o.a[1]], shift: [(o.at[0] - o.a[0]) / k, (o.at[1] - o.a[1]) / k], cells: rel(o.cells), tie: rel(o.tie), path: rel(o.path), vw: o.vw || home[2], line: null });
      }
      /* a name that stands: the same words, shape and line at the same spot on the ground */
      function put(key) {
        var h = held[key], p = h.p, line = p.tie ? tie(h.tie, h.at, true) : null, t;
        if (p.path) t = onRoad(p.rows[0], h.path, p.size, h.at);
        else { t = (p.kind === 'town' ? townText : write)(p.rows, h.at[0], h.at[1], p.size, p.attrs); if (p.turn) t.setAttribute('transform', 'rotate(' + p.turn + ' ' + t.getAttribute('x') + ' ' + t.getAttribute('y') + ')'); }
        pin(t, Object.assign({}, p, { a: h.a, at: h.at, cells: h.cells, tie: h.tie, path: h.path, line: line }));
      }
      /* a name along its road's own curve */
      function onRoad(name, path, size, at) {
        var pid = 'isgrn' + (++ids), g = path.map(function (p) { return [p[0] / k + home[0], p[1] / k + home[1]]; }), row = el('text', { 'text-anchor': 'middle', 'font-family': 'Roboto, sans-serif', 'font-size': size / k, dy: '.35em', fill: '#686672', 'class': 'isg-wrn' }, names);
        row.__curve = [el('path', { id: pid, fill: 'none', d: 'M' + g.map(function (p) { return p[0].toFixed(2) + ' ' + p[1].toFixed(2); }).join('L') }, names), at ? [at[0] / k + home[0], at[1] / k + home[1]] : null];
        el('textPath', { href: '#' + pid, startOffset: '50%' }, row).textContent = name;
        row.__isgb = [size / k, 0];
        return row;
      }
      /* best spot fully inside a lake: the roomiest, one line before two */
      function inside(rs, forms, size, least) {
        var best = null, pts = [].concat.apply([], rs.map(function (r) { return dots(r, 4); })).filter(function (p) { return p[0] > -20 && p[0] < W + 20 && p[1] > -20 && p[1] < H + 20; });
        if (!pts.length && !into) return null;
        var own = isgWithin(rs, W, H), bank = isgSpots([pts]), step = size > 12 || into ? 6 : 4;
        var x0 = 1e9, x1 = 0, y0 = 1e9, y1 = 0;
        pts.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
        /* the lake may run on past the frame */
        if (into) { x0 = y0 = 0; x1 = W; y1 = H; }
        x0 = 8 + step * Math.max(0, Math.floor((x0 - 8) / step)); y0 = 8 + step * Math.max(0, Math.floor((y0 - 8) / step));
        forms.forEach(function (rows, two) {
          var w = Math.max.apply(0, rows.map(function (t) { return t.length; })) * size * .56, h = rows.length * size * 1.1;
          for (var x = x0; x < Math.min(W, x1); x += step) for (var y = y0; y < Math.min(H, y1); y += step) {
            if (!own(x, y) || !free(x, y, w, h) || !edge(x, y, w, h).every(function (p) { return own(p[0], p[1]); })) continue;
            var room = bank(x, y, w, h, into ? 40 : 16) - (into ? Math.hypot(x - W / 2, y - H / 2) / 60 : 0);
            if ((room >= least || into && bank(x, y, w, h, 16) >= least) && (!best || room - (two ? 3 : 0) > best.room)) best = { rows: rows, x: x, y: y, w: w, h: h, room: room - (two ? 3 : 0) };
          }
        });
        return best;
      }
      /* a long narrow lake takes its name along its length: the roomiest straight spot at any slant */
      function along(rs, forms, size) {
        var own = isgWithin(rs, W, H), pts = [].concat.apply([], rs.map(function (r) { return dots(r, 4); })), bank = isgSpots([pts]), best = null, x0 = 1e9, x1 = 0, y0 = 1e9, y1 = 0;
        pts.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
        forms.forEach(function (rows, two) {
          var w = isgWide(rows, size) + 4, h = rows.length * size * 1.1;
          for (var x = Math.max(8, x0); x < Math.min(W - 8, x1); x += 4) for (var y = Math.max(8, y0); y < Math.min(H - 8, y1); y += 4) {
            if (!own(x, y) || bank(x, y, 0, 0, h / 2 + 1) < h / 2 + 1) continue;
            for (var a = -80; a <= 90; a += 10) {
              var c = Math.cos(a * Math.PI / 180), z = Math.sin(a * Math.PI / 180), room = 9;
              for (var t = -w / 2, ok = true; ok && t <= w / 2 + 3; t += 5) {
                var u = Math.min(t, w / 2), qx = x + c * u, qy = y + z * u;
                ok = own(qx, qy) && (lax || !crossed(qx, qy, h, h)) && qx > 6 && qx < W - 6 && qy > 6 && qy < H - 6;
                if (ok) { room = Math.min(room, bank(qx, qy, 0, 0, h / 2 + 9) - h / 2); ok = room > 0; }
              }
              if (!ok) continue;
              var score = room - Math.abs(a) * .04 - (two ? 2 : 0);
              if (!best || score > best.score) best = { rows: rows, x: x, y: y, w: w * Math.abs(c) + h * Math.abs(z), h: w * Math.abs(z) + h * Math.abs(c), turn: a, score: score, size: size };
            }
          }
        });
        return best;
      }
      var lines = [].concat.apply([], roads.map(function (r) { return r.p; }).concat([].concat.apply([], badges.map(function (g) { return g.line; }))).map(function (l) { return dots(l.map(px), 5, true); })), paved = isgSpots([lines]), main = [].concat.apply([], [].concat.apply([], map.rd.map(function (r) { return rings(r[2]); })).map(function (l) { return dots(l.map(px), 5, true); })), every1 = isgSpots([lines, main]); main = isgSpots([main]);
      /* the page writes its town names in the middle of each ZIP code area; here a town is named at its own point and an area along its line */
      function tuck() { [].forEach.call(svg.querySelectorAll('text.isg-wl--zn'), function (t) { t.setAttribute('data-isgoff', ''); }); }
      if (Z) Z.then.push(tuck); else tuck();
      if (into) { hold(); yield; }
      /* what still stands well in this view stays: prices, then signs, then names. A line is let go once the map is half again as close, for a spot with no line */
      function hold() {
        var walls = taken.slice(), stay = held.homes = [];
        function clear(r, gap) { return !walls.some(function (b) { return r[2] > b[0] - gap && r[0] < b[2] + gap && r[3] > b[1] - gap && r[1] < b[3] + gap; }); }
        function closer(p) { return p.vw / Z.v[2]; }
        function dryBox(x, y, w, h) { for (var i = 0; i <= 6; i++) for (var j = 0; j <= 2; j++) if (wet(x + w * (i / 6 - .5), y + h * (j / 2 - .5))) return false; return true; }
        shown.forEach(function (s) {
          var a = px(s.h.p), d = [a[0] - s.a[0], a[1] - s.a[1]], r = [s.r[0] + d[0], s.r[1] + d[1], s.r[2] + d[0], s.r[3] + d[1]], x = (r[0] + r[2]) / 2, y = (r[1] + r[3]) / 2, far = Math.hypot(s.e[0] - s.a[0], s.e[1] - s.a[1]);
          if (s.dot || !s.vw || a[0] < 5 || a[0] > W - 5 || a[1] < 5 || a[1] > H - 5 || x < 8 || x > W - 8 || y < 8 || y > H - 8 || far > 14 && closer(s) > 1.5 || !clear(r, 3)) return;
          if (homes.list.some(function (o) { if (o === s.h) return false; var q = px(o.p); return q[0] > r[0] - 4 && q[0] < r[2] + 4 && q[1] > r[1] - 4 && q[1] < r[3] + 4; })) return;
          walls.push(r); stay.push({ h: s.h, a: a, e: [s.e[0] + d[0], s.e[1] + d[1]], r: r, w: s.w, t: s.t, size: s.size, close: true, score: s.score, vw: s.vw });
        });
        badges.forEach(function (q, i) {
          var p = q.pin; if (!p) return;
          var a = px(p.g), x = a[0] + p.off[0], y = a[1] + p.off[1], r = [x - p.w / 2, y - p.h / 2, x + p.w / 2, y + p.h / 2];
          if (p.tie && closer(p) > 1.5 || a[0] < 0 || a[0] > W || a[1] < 0 || a[1] > H || x < 12 || x > W - 12 || y < 12 || y > H - 12 || !clear(r, 3) || !dryBox(x, y, p.w + 4, p.h + 4)) return;
          walls.push(r); taken.push(r); held['sign ' + i] = { x: x, y: y, w: p.w, h: p.h, s: p.s, tie: p.tie && [a, [x, y]], vw: p.vw };
        });
        var lanes = null, laneNo = {}, inner = {};
        function lane(name) {
          if (!lanes) { var by = {}; roads.forEach(function (r) { (by[r.name] = by[r.name] || []).push(r); }); var list = Object.keys(by); list.forEach(function (n, i) { laneNo[n] = i; }); lanes = isgSpots(list.map(function (n) { return [].concat.apply([], by[n].map(function (r) { return dots(r.p.map(px), 4, true); })); }).concat([[].concat.apply([], [].concat.apply([], badges.map(function (g) { return g.line; })).map(function (l) { return dots(l.map(px), 5, true); }))])); }
          return laneNo[name];
        }
        [].forEach.call(Z.old.querySelectorAll('text'), function (t) {
          var p = t.__pin; if (!p || held[p.key]) return;
          var a = px(p.g), at = [a[0] + p.off[0], a[1] + p.off[1]], z = closer(p);
          function abs(l) { return l && l.map(function (q) { return [q[0] + a[0], q[1] + a[1]]; }); }
          if (at[0] < 6 || at[0] > W - 6 || at[1] < 8 || at[1] > H - 8 || p.tie && (z > 1.5 || a[0] < 0 || a[0] > W || a[1] < 0 || a[1] > H) || !p.within && !p.on && z > 2.6) return;
          var cells = abs(p.cells), hh = p.size * .55, rs = p.w ? [[at[0] - p.w / 2, at[1] - p.h / 2, at[0] + p.w / 2, at[1] + p.h / 2]] : cells.filter(function (q, i) { return i % (p.skip || 1) === 0 || i === cells.length - 1; }).map(function (q) { return [q[0] - hh, q[1] - hh, q[0] + hh, q[1] + hh]; });
          /* a name the frame would cut is let go, and set again where it is whole */
          if (rs.some(function (r) { return r[0] < 2 || r[2] > W - 2 || r[1] < 2 || r[3] > H - 2; })) return;
          if (!rs.every(function (r) { return clear(r, 2); })) return;
          if (p.kind !== 'road' && p.kind !== 'county' && !(many && p.within && p.no < crew.length) && rs.some(function (r) { return crossed((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, r[2] - r[0], r[3] - r[1]); })) return;
          if (p.kind === 'lake') {
            if (p.within) {
              var o = every0()[p.no], own = inner[p.no] = inner[p.no] || isgWithin(all(o.rings), W, H);
              if (!(p.turn ? cells : edge(at[0], at[1], p.w, p.h)).every(function (q) { return q[0] < 0 || q[0] > W || q[1] < 0 || q[1] > H || own(q[0], q[1]); })) return;
            } else if (!dryBox(at[0], at[1], p.w, p.h) || paved(at[0], at[1], p.w + 4, p.h + 4, 1) < 1) return;
          } else if (p.kind === 'road') {
            var no = lane(p.road);
            if (!p.afloat && cells.some(function (q) { return wet(q[0], q[1]); })) return;
            if (p.on ? cells.some(function (q) { return lanes(q[0], q[1], 0, 0, hh + 1, no) < hh + 1; }) || p.road && cells.some(function (q) { return own1(q) > 5; }) : cells.some(function (q) { return paved(q[0], q[1], 0, 0, hh + 2) < hh; })) return;
          } else if (cells.some(function (q) { return wet(q[0], q[1]); }) || p.kind === 'county' && !p.over && rs.some(function (r) { return every1((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, 8, 8, 4) < 2; })) return;
          function own1(q) { var m = 9; roads.forEach(function (r) { if (r.name !== p.road && r.name.replace(/^[NSEW] /, '') !== p.road) return; for (var i = 1; i < r.p.length && m > 5; i++) { var u = px(r.p[i - 1]), v = px(r.p[i]), dx = v[0] - u[0], dy = v[1] - u[1], f = Math.max(0, Math.min(1, ((q[0] - u[0]) * dx + (q[1] - u[1]) * dy) / (dx * dx + dy * dy || 1))); m = Math.min(m, Math.hypot(u[0] + dx * f - q[0], u[1] + dy * f - q[1])); } }); return m; }
          rs.forEach(function (r) { walls.push(r); taken.push(r); });
          held[p.key] = { p: p, a: a, at: at, cells: cells, tie: abs(p.tie), path: abs(p.path) };
        });
      }
      function every0() { return (many ? crew : []).concat(others); }
      /* homes for sale first: every name and sign keeps off their prices */
      if (homes.list.length) homes.seat(px, W, H, { stay: held.homes, close: !!into, taken: corners(W, H), wet: nearWet, own: mineWet, shy: shy.length && isgSpots([[].concat.apply([], roads.filter(function (r) { return shy.indexOf(r.name) >= 0; }).map(function (r) { return dots(r.p.map(px), 5, true); }))]), paved: isgSpots([[].concat.apply([], roads.map(function (r) { return r.p; }).concat([].concat.apply([], badges.map(function (g) { return g.line; }))).map(function (l) { return dots(l.map(px), 5, true); }))]) })
        .forEach(function (s) { s.vw = s.vw || home[2]; taken.push(s.r); if (!s.dot) for (var t = 0; t <= 1; t += .25) { var x = s.a[0] + (s.e[0] - s.a[0]) * t, y = s.a[1] + (s.e[1] - s.a[1]) * t; taken.push([x - 4, y - 4, x + 4, y + 4]); } });
      if (Z) { var seated = homes.at; homes.at = shown; Z.then.push(function () { homes.at = seated; }); }
      /* a county the last try had no room for goes in ahead of the roads; the rest take what the other names leave (see the end) */
      if (window.ISG && ISG.water && ISG.water.labels && !Z) ISG.water.labels();
      townNames();
      if (first.length && !Z) counties(first);
      function counties(only, kind) {
        if (kind ? !places.zips.length : !lined) return [];
        var walls = taken.slice(), before;
        function box(t, grow) { var r = seat(t, grow); if (r) walls.push(r); }
        [].forEach.call(svg.querySelectorAll('text.isg-wl--co'), function (t) { if (!Z) t.style.display = ''; box(t); });
        if (!only) {
          [].forEach.call(names.querySelectorAll('text.isg-wrn'), function (t) { box(t, true); });
          ties.forEach(function (l) { for (var i = 1; i < l.length; i++) for (var s = 0; s <= 1; s += .05) { var x = l[i - 1][0] + (l[i][0] - l[i - 1][0]) * s, y = l[i - 1][1] + (l[i][1] - l[i - 1][1]) * s; walls.push([x - 1, y - 1, x + 1, y + 1]); } });
        }
        before = walls.length;
        var zips = kind === 'zip' ? places.zips.map(function (z) { return { name: z.name, town: places.towns.some(function (t) { var q = px(t.p); return t.zip && t.name + ' ' + t.zip === z.name && q[0] > 4 && q[0] < W - 4 && q[1] > 4 && q[1] < H - 4; }), lines: z.lines, holds: function (x, y) { return z.holds([x / k + home[0], y / k + home[1]]); } }; }) : null;
        var bare = [];
        var none = countyNames({ bare: zips && function (l) { bare.push(l.map(function (p) { return [p[0] / k + home[0], p[1] / k + home[1]]; })); }, map: map, px: px, W: W, H: H, taken: walls, own: kind ? openWet : mineWet, near: nearWet, paved: every1, main: main, big: !!svg.__isgBig, again: !svg.__isgBig && !only, only: only, named: put1, posts: posts, places: places, zips: zips, bars: zips ? rim : zipRim, put: function (rows, x, y, turn) {
          var t = write(rows, x, y, 10.5, { fill: '#686672', 'letter-spacing': '.14em', 'class': 'isg-wnc' });
          if (turn) t.setAttribute('transform', 'rotate(' + turn.toFixed(1) + ' ' + t.getAttribute('x') + ' ' + t.getAttribute('y') + ')');
          if (!svg.__isgBig) return;
          var who = rows.join(' '), n = 0, line = nearest(kind ? dashes : borders, x, y);
          while (used['county ' + who + n]) n++;
          pin(t, { key: 'county ' + who + n, kind: 'county', name1: (kind ? places.zips.map(function (z) { return z.name; }) : (map.cl || []).concat(ISG_OUTER).map(function (c) { return c[0]; })).filter(function (n) { return n.toUpperCase() === who; })[0] || who, at: [x, y], a: line || [x, y], turn: turn || 0, rows: rows, over: strip(x, y, Math.max.apply(0, rows.map(function (q) { return q.length; })) * 8.5, turn || 0, rows.length).some(function (q) { return every1(q[0], q[1], 8, 8, 4) < 2; }), size: 10.5, attrs: { fill: '#686672', 'letter-spacing': '.14em', 'class': 'isg-wnc' }, cells: strip(x, y, Math.max.apply(0, rows.map(function (q) { return q.length; })) * 8.5, turn || 0, rows.length) });
        } });
        if (zips) { var hide = function () { places.draw(bare, 3 / k); }; if (Z) Z.then.push(hide); else hide(); }
        taken = taken.concat(walls.slice(before));
        return none;
      }
      /* the dashed line is drawn only where it says what it parts */
      function zipLines() {
        if (!places.zips.length) return;
        counties(null, 'zip');
        var named = places.zips.some(function (z) { return put1[z.name]; });
        function show() { [].forEach.call(svg.querySelectorAll('.isg-wzl'), function (e) { if (named) e.removeAttribute('data-isgoff'); else e.setAttribute('data-isgoff', ''); }); }
        if (Z) Z.then.push(show); else show();
        if (!named) { dashes = []; zipRim = isgSpots([[]]); }
      }
      /* a town in view: its point, and its name beside it, clear of water and borders and of roads where there is room */
      function townNames() {
        var size = svg.__isgBig || W > 599 ? 14 : 12.5;
        places.towns.forEach(function (t) {
          var p = px(t.p), key = 'town ' + t.name; if (p[0] < 4 || p[0] > W - 4 || p[1] < 4 || p[1] > H - 4) return;
          ['#eeeeee', '#000'].forEach(function (c, i) { el('path', { d: 'M' + t.p[0].toFixed(1) + ' ' + t.p[1].toFixed(1) + 'h.01', stroke: c, 'stroke-width': i ? 8 : 12, 'stroke-linecap': 'round', 'vector-effect': 'non-scaling-stroke', fill: 'none', 'class': 'isg-wtd' }, names); });
          taken.push([p[0] - 6, p[1] - 6, p[0] + 6, p[1] + 6]);
          if (held[key]) return put(key);
          var w = Math.max(t.name.length * size * .56, t.zip ? 34 : 0), h = size * (t.zip ? 1.95 : 1.1), best = null;
          for (var hard = 1; hard >= 0 && !best; hard--) [9, 14, 20, 28].forEach(function (gap) {
            [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (d, n) {
              var x = p[0] + d[0] * (w / 2 + gap), y = p[1] + d[1] * (h / 2 + (d[0] ? gap / 2 : gap - 2));
              if (!free(x, y, w, h) || edge(x, y, w, h).concat([[x, y]]).some(function (q) { return hard ? wet(q[0], q[1]) : mineWet(q[0], q[1]); })) return;
              var score = Math.min(8, paved(x, y, w, h, 8)) * 3 - gap - n * .5;
              if (!best || score > best.score) best = { x: x, y: y, score: score };
            });
          });
          if (!best) return;
          var how = { fill: '#000', stroke: '#eeeeee', 'paint-order': 'stroke', 'stroke-linejoin': 'round', 'font-weight': 500, 'class': 'isg-wtn' }, e = townText(t.zip ? [t.name, t.zip] : [t.name], best.x, best.y, size, how);
          pin(e, { key: key, kind: 'town', at: [best.x, best.y], a: p, w: w, h: h, rows: t.zip ? [t.name, t.zip] : [t.name], size: size, attrs: how, cells: strip(best.x, best.y, w, 0, t.zip ? 2 : 1) });
          taken.push([best.x - w / 2, best.y - h / 2, best.x + w / 2, best.y + h / 2]);
        });
      }
      function townText(rows, x, y, size, attrs) {
        var e = write(rows, x, y, size, Object.assign({}, attrs, { 'stroke-width': 3.5 / k }));
        if (rows[1]) { var z = e.lastChild; z.setAttribute('font-size', '.72em'); z.setAttribute('font-weight', 400); z.setAttribute('fill', '#686672'); z.setAttribute('dy', '1.35em'); }
        return e;
      }
      /* highway badges: on their own road, in view, never over water */
      var lost = [];
      badges.forEach(function (g, no) {
        var kept = held['sign ' + no], at = [].concat.apply([], g.line.map(function (r) { return dots(r.map(px), 4, true); })).filter(function (p) { return p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < H; });
        var trim = vast && W < 600 && !svg.__isgBig ? .78 : 1, full = (g.kids[0][3].width || 64) * .42 * trim;
        var best = kept || isgSignSpot({ noLine: svg.__isgBig || vast, at: at, w: full, h: 24 * trim, box: [6, 6, W - 6, H - 6], taken: taken.map(function (r) { return [r[0] - 4, r[1] - 4, r[2] + 4, r[3] + 4]; }), own: mineWet, near: nearWet,
          score: function (x, y) { return Math.min(x, W - x, y, H - y, 60) - Math.abs(y - H / 2) * .05; } });
        if (best && !kept && trim < 1) best.s = trim;
        /* an attribute, not a style: the page's own scripts clear a sign's style and would bring back one that has no room */
        if (Z) Z.then.push(show); else show();
        function show() { g.pin = best && svg.__isgBig ? { g: ground(best.tie ? best.tie[0] : [best.x, best.y]), off: best.tie ? [best.x - best.tie[0][0], best.y - best.tie[0][1]] : [0, 0], w: best.w, h: best.h, s: best.s, tie: !!best.tie, vw: best.vw || (Z ? Z.v : home)[2] } : null; if (best) { g.g.removeAttribute('data-isgoff'); stand(); } else g.g.setAttribute('data-isgoff', ''); }
        if (!best) { if (at.length > 15) lost.push('Hwy ' + g.g.textContent); return; }
        function ground(p) { return [p[0] / k + (Z ? Z.v : home)[0], p[1] / k + (Z ? Z.v : home)[1]]; }
        function stand() {
          var X = best.x / k + (Z ? Z.v : home)[0], Y = best.y / k + (Z ? Z.v : home)[1];
          g.kids.forEach(function (c) {
            c[0].setAttribute('x', (c[1] - g.x) * best.s + X); c[0].setAttribute('y', (c[2] - g.y) * best.s + Y);
            for (var a in c[3]) c[0].setAttribute(a, c[3][a] * best.s);
          });
          g.g.setAttribute('data-x', X); g.g.setAttribute('data-y', Y);
          if (Z) g.g.setAttribute('transform', 'translate(' + X + ' ' + Y + ') scale(' + .42 * map.w / W + ') translate(' + -X + ' ' + -Y + ')');
        }
        taken.push([best.x - best.w / 2 - 2, best.y - best.h / 2 - 2, best.x + best.w / 2 + 2, best.y + best.h / 2 + 2]);
        /* the line to a sign standing off its road stops at the sign's edge, never across its letters */
        if (best.tie) {
          var dx = best.tie[0][0] - best.x, dy = best.tie[0][1] - best.y, cut = Math.min(1, Math.min((best.w / 2 + 1) / (Math.abs(dx) || .01), (best.h / 2 + 1) / (Math.abs(dy) || .01)));
          tie([best.tie[0], [best.x + dx * cut, best.y + dy * cut]], [best.x, best.y]);
        }
      });
      if (window.ISG && ISG.water && ISG.water.labels && !Z) ISG.water.labels();
      /* town and county names belong to the page and stay put: every other name keeps off them */
      [].forEach.call(svg.querySelectorAll('text.isg-wl--cn,text.isg-wl--co,g.isg-wcn'), function (t) {
        var r = seat(t);
        if (r && getComputedStyle(t).visibility !== 'hidden') taken.push(r);
      });
      /* the large map has room: its borders are named before the lakes and roads, which have many places to stand */
      if (svg.__isgBig) { borderNames(); counties(); zipLines(); yield; }
      function borderNames() { Object.keys(held).forEach(function (q) { if (/^county /.test(q)) { put(q); put1[held[q].p.name1] = 1; posts.push([held[q].p.name1].concat(held[q].at)); } }); }
      var missed = [];
      /* rivers and creeks are drawn as thin lines: a name lies across one, its own aside, only when it has no other place */
      var flows = (map.st || []).concat((map.cl || []).filter(function (c) { return c[1]; }).map(function (c) { return ['', c[1]]; })).map(function (s) { return { name: s[0], pts: [].concat.apply([], rings(s[1]).map(function (l) { return dots(l.map(px), 4, true); })) }; }).concat([{ name: '', pts: dashes }]);
      function dry(name) { return isgSpots([[].concat.apply([], flows.filter(function (s) { return s.name !== name; }).map(function (s) { return s.pts; }))]); }
      /* other lakes: inside when it fits, else right beside their own shore and far from any other */
      var named = many ? crew.map(function (m) { return { name: m.name, rings: all(m.rings), own: true }; }) : [], every = named.concat(near);
      /* among several lakes, the ones between them are named before the ones at the edges */
      if (many && !into) { var bank = [].concat.apply([], mine).filter(function (p, i) { return i % 6 === 0; }); near.forEach(function (o) { o.far = Math.floor(Math.min.apply(0, [].concat.apply([], o.rings).filter(function (p, i) { return i % 4 === 0; }).map(function (p) { return bank.reduce(function (m, q) { return Math.min(m, Math.hypot(p[0] - q[0], p[1] - q[1])); }, 1e9); })) / 60); }); }
      every.forEach(function (o) { o.pts = [].concat.apply([], o.rings.map(function (r) { return dots(r, 5); })); o.seen = o.pts.filter(function (p) { return p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < H; }); o.fills = into && !o.seen.length && isgWithin(o.rings, W, H)(W / 2, H / 2); });
      var shores = isgSpots(every.map(function (o) { return o.pts; }).concat(many ? [] : [[].concat.apply([], mine.map(function (r) { return dots(r, 5); }))]));
      yield;
      every.filter(function (o) { return o.name && (o.seen.length > 8 || o.fills); }).sort(function (a, b) { return (b.own ? 1 : 0) - (a.own ? 1 : 0) || (a.far || 0) - (b.far || 0) || b.seen.length - a.seen.length; }).forEach(function (o) {
          var no = every.indexOf(o); if (held['lake ' + no]) return put('lake ' + no);
          var forms = rowsOf(o.name), line = null, at = inside(o.rings, forms, 12, 3), me = every.indexOf(o), calm = dry(o.name), seen = isgSpots([o.seen]), c = mid(o.seen);
          if (!at && o.own) at = inside(o.rings, forms, 12, 1) || along(o.rings, forms, 12) || along(o.rings, forms, 10.5);
          /* only the page's own lake may be named across a border, when it has no other place */
          if (!at && o.own) { lax = true; at = inside(o.rings, forms, 12, 1) || along(o.rings, forms, 12) || along(o.rings, forms, 10.5); lax = false; }
          var wetName = !!at;
          /* clear of every creek first, its own included; over one only when nothing else is left */
          function beside(any) { [0, 1].forEach(function (tight) { if (!at) forms.forEach(function (rows, two) {
            var w = Math.max.apply(0, rows.map(function (t) { return t.length; })) * 6.7, h = rows.length * 13.2;
            o.seen.forEach(function (q) { [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(function (d) {
              var x = q[0] + d[0] * (w / 2 + 5), y = q[1] + d[1] * (h / 2 + 5);
              if (!free(x, y, w, h) || edge(x, y, w, h).some(function (p) { return wet(p[0], p[1]); }) || paved(x, y, w + 6, h + 6, 1) < 1) return;
              var gap = seen(x, y, w, h, 13);
              if (gap < 3 || gap > 12) return;
              var far = shores(x, y, w, h, 30, me);
              if (far < gap * 2 + (tight ? 1 : 4) || (!any && (creek(x, y, w + 2, h + 2) || calm(x, y, w + 2, h + 2, 1) < 1))) return;
              var score = 30 - gap - Math.abs(d[0] ? y - c[1] : x - c[0]) * .4 + (d[1] ? 4 : 0) - (two ? 4 : 0) - (calm(x, y, w + 2, h + 2, 1) < 1 ? 60 : 0);
              if (!at || score > at.score) at = { rows: rows, x: x, y: y, w: w, h: h, score: score };
            }); });
          }); }); }
          beside(false); beside(true);
          if (!at) { at = inside(o.rings, forms, 12, 1); wetName = !!at; }
          /* a small lake hemmed in by roads: its name stands in the nearest open land, tied to the lake by a thin line, like a road's */
          /* zoomed in, a lake that only shows a corner takes no line */
          if (!at && !svg.__isgBig && !vast && !(into && o.rings.some(function (r) { return r.some(function (p) { return p[0] < 0 || p[0] > W || p[1] < 0 || p[1] > H; }); }))) {
            var vis = [], self = isgWithin(o.rings, W, H);
            for (var gx = 6; gx < W; gx += 6) for (var gy = 6; gy < H; gy += 6) if (self(gx, gy)) vis.push([gx, gy]);
            var heart = vis.length ? mid(vis) : null;
            if (heart) [24, 34, 46, 60, 78, 96].forEach(function (far) { if (!at) forms.forEach(function (rows, two) {
              var w = Math.max.apply(0, rows.map(function (t) { return t.length; })) * 6.7, h = rows.length * 13.2;
              for (var a = 0; a < 24; a++) {
                var dx = Math.cos(a * Math.PI / 12), dy = Math.sin(a * Math.PI / 12), ex = heart[0] + dx * far, ey = heart[1] + dy * far, flat = Math.abs(dx) > .5;
                var x = ex + (flat ? (dx > 0 ? 1 : -1) * (w / 2 + 3) : 0), y = ey + (flat ? 0 : (dy > 0 ? 1 : -1) * (h / 2 + 3));
                if (!free(x, y, w, h) || edge(x, y, w, h).some(function (p) { return wet(p[0], p[1]); }) || paved(x, y, w + 6, h + 6, 1) < 1) continue;
                for (var t = 0, ok = true; ok && t < far; t += 3) {
                  var lx = heart[0] + dx * t, ly = heart[1] + dy * t;
                  ok = (self(lx, ly) || !wet(lx, ly)) && !taken.some(function (b) { return lx > b[0] - 3 && lx < b[2] + 3 && ly > b[1] - 3 && ly < b[3] + 3; });
                }
                var score = paved(x, y, w, h, 16) - (two ? 2 : 0) - (calm(x, y, w + 2, h + 2, 1) < 1 ? 30 : 0);
                if (ok && (!at || score > at.score)) at = { rows: rows, x: x, y: y, w: w, h: h, score: score, tie: [heart, [ex, ey]] };
              }
            }); });
            if (at) {
              /* the line stops just inside the shore, clear of the lake's depth lines and numbers */
              var from = at.tie[0], to = at.tie[1], long = Math.hypot(to[0] - from[0], to[1] - from[1]);
              for (var t = long; t > 0 && !self(from[0] + (to[0] - from[0]) * t / long, from[1] + (to[1] - from[1]) * t / long); t -= 1);
              t = Math.max(0, t - 5) / long;
              at.tie = [[from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t], to];
              line = tie(at.tie, [at.x, at.y]);
              for (var t = 0; t <= 1; t += .1) { var lx = at.tie[0][0] + (at.tie[1][0] - at.tie[0][0]) * t, ly = at.tie[0][1] + (at.tie[1][1] - at.tie[0][1]) * t; taken.push([lx - 2, ly - 2, lx + 2, ly + 2]); }
            }
          }
          if (!at) missed.push(o.name);
          if (!at) return;
          var how = { fill: o.own && wetName ? '#fff' : '#0C0F24', 'class': o.own && wetName ? 'isg-wln' : 'isg-wnb', 'font-weight': o.own ? 700 : 400 }, label = write(at.rows, at.x, at.y, at.size || 12, how);
          if (at.turn) label.setAttribute('transform', 'rotate(' + at.turn + ' ' + label.getAttribute('x') + ' ' + label.getAttribute('y') + ')');
          pin(label, { key: 'lake ' + no, kind: 'lake', no: no, within: wetName, at: [at.x, at.y], a: wetName ? [at.x, at.y] : line ? at.tie[0] : nearest(o.seen, at.x, at.y) || [at.x, at.y], w: at.w, h: at.h, turn: at.turn || 0, rows: at.rows, size: at.size || 12, attrs: how, cells: strip(at.x, at.y, isgWide(at.rows, at.size || 12) + 4, at.turn || 0, at.rows.length), tie: line && at.tie, line: line });
          taken.push([at.x - at.w / 2, at.y - at.h / 2, at.x + at.w / 2, at.y + at.h / 2]);
        });
      /* roads: every one drawn is named, by the same rules as the listing map; a road is never dropped for want of room */
      var cut = into ? {} : null, list = [].concat.apply([], roads.map(function (r) {
        var p = r.p.map(px);
        if (into && p.some(function (q) { return q[0] < 0 || q[0] > W || q[1] < 0 || q[1] > H; })) cut[r.name] = 1;
        /* one whose name stands only keeps the others off */
        if (held['road ' + r.name] || held['road ' + r.name.replace(/^[NSEW] /, '')]) { if (Z) Z.then.push(function () { r.pen.style.display = ''; }); return runs(p).map(function (l) { return { name: '', big: 1, lots: 0, p: l }; }); }
        return runs(p).map(function (l) { return { name: r.name, big: 0, lots: r.lots, p: l, pen: r.pen }; });
      }));
      /* highways carry a badge; here they only keep names and lines off them */
      badges.forEach(function (g) { g.line.forEach(function (l) { runs(l.map(px)).forEach(function (p) { list.push({ name: '', big: 1, lots: 0, p: p }); }); }); });
      yield;
      var got = yield* isgRoadSteps(list, { noLine: svg.__isgBig || vast, cut: cut, size: type, box: [4, 4, W - 4, H - 4], walls: taken.map(function (r) { return [r[0] - 3, r[1] - 4, r[2] + 3, r[3] + 4]; }), shore: [].concat.apply([], mine.map(function (r) { return dots(r, 4); })), reach: 0, every: true, filled: true, rule: borders.concat(dashes), spots: spots.map(function (b) { return px(mid(b)); }), max: 99, stretch: [],
        wet: mineWet, over: nearWet,
        banks: [].concat.apply([], near.concat(flows).map(function (o) { return o.pts; })) });
      /* the large map has no lines from a name to its road (Alex 2026-12-25, in full screen on his phone: "It looks like a bunch of static arcs like they're constantly moving";
         "You just don't show the name of the road until you zoom in just like Google maps"): every road is drawn, and its name comes in once it fits there */
      var out = svg.__isgBig || vast ? [] : isgLeaveOut(list, got.scraps.filter(function (n) { return !(cut && cut[n]); }));
      function pens() { list.forEach(function (r) { if (r.pen) r.pen.style.display = r.name && out.indexOf(r.name) >= 0 ? 'none' : ''; }); }
      if (Z) Z.then.push(pens); else pens();
      got.forEach(function (n) {
        var a = n.line[0], z = n.line[1], x = (a[0] + z[0]) / 2, y = (a[1] + z[1]) / 2;
        var line = n.tie ? tie(n.tie, [x, y]) : null, t, turn = 0, how = { fill: wet(x, y) ? '#33343f' : '#686672', 'class': 'isg-wrn' }, size = n.size || type, end = n.tie && (Math.hypot(n.tie[0][0] - x, n.tie[0][1] - y) > Math.hypot(n.tie[1][0] - x, n.tie[1][1] - y) ? n.tie[0] : n.tie[1]);
        if (n.path) { var m = n.cells[n.cells.length >> 1]; x = m[0]; y = m[1]; t = onRoad(n.name, n.path, n.size, m); }
        else {
          t = write(n.rows || [n.name], x, y, size, how); turn = (Math.atan2(z[1] - a[1], z[0] - a[0]) * 180 / Math.PI).toFixed(1);
          t.setAttribute('transform', 'rotate(' + turn + ' ' + t.getAttribute('x') + ' ' + t.getAttribute('y') + ')');
        }
        if (!svg.__isgBig) return;
        var road = roads.filter(function (r) { return r.name === n.name || r.name.replace(/^[NSEW] /, '') === n.name; });
        pin(t, { key: 'road ' + n.name, kind: 'road', road: n.name, on: !!(n.path || n.on), afloat: n.cells.some(function (q) { return wet(q[0], q[1]); }), at: [x, y], a: n.path || n.on ? [x, y] : line ? end : nearest([].concat.apply([], road.map(function (r) { return dots(r.p.map(px), 4, true); })), x, y) || [x, y],
          turn: +turn, rows: n.rows || [n.name], size: size, attrs: how, cells: n.cells, skip: n.path ? 3 : 2, path: n.path, tie: line && n.tie, line: line });
      });
      Object.keys(held).forEach(function (q) { if (/^road /.test(q)) put(q); });
      var lone = counties(); if (!svg.__isgBig) zipLines();
      if (Z) return 0;
      svg.setAttribute('data-lone', lone.join(', '));
      svg.setAttribute('data-bare', got.bare.concat(missed, lost).join(', '));
      /* a county that would not fit on an empty map is only a sliver of this view, and is let go */
      var slim = lone.length ? countyNames({ map: map, px: px, W: W, H: H, taken: [], own: mineWet, near: nearWet, only: lone, put: function () {} }) : [];
      return got.bare.length * 2 + missed.length + lost.length + (lone.length - slim.length) * 40;
    }
  }
  /* a lake page with no depth map yet, or no roads: the homes stand on the page's own map, clear of its names and signs */
  function plain(svg, map, homes) {
    var lastW = 0, lastV = '', n = 0, names = null, wasW = 0, wasH = 0, wasT = -1;
    return function (done) { counties(); put(); if (typeof done === 'function') done(); };
    /* placed on the view at rest only: a pinch zoom scales them where they stand */
    function counties() {
      var b = svg.getBoundingClientRect(), m = svg.getScreenCTM(), reset = svg.parentNode.querySelector('.isg-wi__reset'), towns = svg.querySelectorAll('text.isg-wl--zn').length;
      if (b.width < 100 || !m || !(map.cl || []).some(function (c) { return c[1]; }) || (reset && reset.style.display !== 'none') || (Math.abs(b.width - wasW) < 2 && Math.abs(b.height - wasH) < 2 && towns === wasT)) return;
      wasW = b.width; wasH = b.height; wasT = towns;
      [].forEach.call(svg.querySelectorAll('g.isg-wcn'), function (g) { g.remove(); });
      if (!names) names = el('g', { 'pointer-events': 'none' }, svg);
      names.textContent = '';
      if (window.ISG && ISG.water && ISG.water.labels) ISG.water.labels();
      function px(p) { return [p[0] * m.a + m.e - b.left, p[1] * m.d + m.f - b.top]; }
      function on(list, at) { return isgWithin([].concat.apply([], list.map(function (o) { return rings(o[at]); })).map(function (r) { return r.map(px); }), b.width, b.height); }
      var lone = countyNames({ map: map, px: px, W: b.width, H: b.height, own: on(map.mb, 3), near: on(map.ow, 2),
        taken: [].map.call(svg.querySelectorAll('text, g.isg-wb'), function (t) { var r = t.getBoundingClientRect(); return [r.left - b.left, r.top - b.top, r.right - b.left, r.bottom - b.top]; }).filter(function (r) { return r[2] > r[0]; }),
        put: function (rows, x, y, turn) {
          var X = (x + b.left - m.e) / m.a, Y = (y + b.top - m.f) / m.d, t = el('text', { x: X, y: Y, 'text-anchor': 'middle', 'font-family': 'Roboto, sans-serif', 'font-size': 10.5 / m.a, fill: '#686672', 'letter-spacing': '.14em', 'class': 'isg-wnc' }, names);
          rows.forEach(function (r, i) { el('tspan', { x: X, dy: (i ? 1.1 : .35 - (rows.length - 1) * .55) + 'em' }, t).textContent = r; });
          t.__isgb = [10.5 / m.a, 0];
          if (turn) t.setAttribute('transform', 'rotate(' + turn.toFixed(1) + ' ' + X + ' ' + Y + ')');
        } });
      svg.setAttribute('data-lone', lone.join(', '));
    }
    function put() {
      var b = svg.getBoundingClientRect(), m = svg.getScreenCTM(), v = svg.getAttribute('viewBox');
      if (b.width < 100 || !m || !homes.list.length || (Math.abs(b.width - lastW) < 2 && v === lastV && n === homes.list.length)) return;
      lastW = b.width; lastV = v; n = homes.list.length;
      function px(p) { return [p[0] * m.a + m.e - b.left, p[1] * m.d + m.f - b.top]; }
      var wet = isgWithin([].concat.apply([], map.mb.map(function (o) { return rings(o[3]); }).concat(map.ow.map(function (o) { return rings(o[2]); }))).map(function (r) { return r.map(px); }), b.width, b.height);
      var taken = [].filter.call(svg.querySelectorAll('text, g.isg-wb'), function (t) { return getComputedStyle(t).visibility !== 'hidden'; }).map(function (t) { var r = t.getBoundingClientRect(); return [r.left - b.left, r.top - b.top, r.right - b.left, r.bottom - b.top]; }).filter(function (r) { return r[2] > r[0]; });
      homes.seat(px, b.width, b.height, { taken: taken, wet: function () { return false; }, own: wet }); homes.draw();
    }
  }
  function draw(svg, map, lakes, chain, homes) {
    var set = chain ? around(svg, map, [chain], true, homes) : lakes.some(function (d) { return d.road; }) ? around(svg, map, lakes, false, homes) : plain(svg, map, homes);
    set();
    var pj = map.pj, box = svg.parentNode, all = [], lines = [], walls = [], id = 'isg-wdm';
    lakes.forEach(function (d) { d.lines.forEach(function (l) { if (all.indexOf(l[0]) < 0) all.push(l[0]); }); });
    all.sort(function (a, b) { return a - b; });
    var g = el('g', { 'class': 'isg-wdl', 'pointer-events': 'none' }), mask = el('mask', { id: id, maskUnits: 'userSpaceOnUse', x: -4000, y: -4000, width: 12000, height: 12000 }, g);
    /* The map on the page shades its lakes, light at the shore and darker with every line, and the dashed lines and numbers come in on the large
       map (Alex 2026-12-24, on the Pike chain: "the bathymetry just looks bad ... It's all too small"; the same evening, for single lakes too: "I thought you
       were going to make all area guide lake pages look like this"), at every screen size (2026-12-25, on his phone: "Totally unupgraded"). On a phone the lines
       and numbers come in once the map is pinched larger. A lake with no survey has nothing to shade */
    var soft = all.length > 0, tint = null, shapes = [], specks = [];
    if (lakes.some(function (d) { return d.far; })) {
      specks = [].filter.call(svg.querySelectorAll('.isg-wmap__ow'), function (e) { return !e.closest('a'); }).map(function (e) { return [e, rings(e.getAttribute('d')).reduce(function (n, r) { return n + size2(r)[0]; }, 0)]; });
      /* its creeks are as pale as the lakes they join, and thin: drawn darker than both, they were the loudest thing on the map */
      var flow = svg.__isgFlow, ponds = svg.querySelectorAll('.isg-wmap__ow'), end = ponds[ponds.length - 1];
      if (flow) {
        flow.setAttribute('stroke', '#afb0b5'); flow.setAttribute('stroke-opacity', '1'); flow.setAttribute('pointer-events', 'none'); flow.style.cssText = 'stroke-width:1.5px;vector-effect:non-scaling-stroke';
        if (end) { while (end.parentNode !== svg) end = end.parentNode; svg.insertBefore(flow, end.nextSibling); }
      }
      /* the Area Map takes the true water from here (area-map.js) */
      svg.__isgWater = { lakes: lakes.filter(function (d) { return d.far; }).map(function (d) { return rings2(d); }), others: map.ow.map(function (o) { return rings(o[2]); }), rivers: map.st.filter(function (s) { return /river$/i.test(s[0]); }).map(function (s) { return rings(s[1]); }), size: [map.W, map.HH] };
    }
    /* a very large lake with many arms has a calmer shape for the view of the whole of it (far.py) */
    function shape(d, m, steps, edge, bands, hole) {
      var face = svg.querySelector('path[data-wb="' + m[1] + '"]'), calm = [flat(d, d.far.shore)].concat(steps.map(function (v) { return flat(d, d.far.lines.filter(function (l) { return l[0] === v; }).map(function (l) { return l[1]; })); }));
      if (face) shapes.push({ m: d.far.m, face: face, set: function (far) {
        var e = far ? calm : edge;
        [face, hole].forEach(function (p) { if (p) p.setAttribute('d', e[0]); });
        bands.forEach(function (p, i) { p.setAttribute('d', e[i] + e[i + 1]); });
      } });
    }
    function rings2(d) { return d.far.shore.map(function (r) { for (var i = 0, p = []; i < r.length; i += 2) p.push([r[i], r[i + 1]]); return ring(d, p, pj); }); }
    function flat(d, rs) { return rs.map(function (r) { for (var i = 0, o = 'M'; i < r.length; i += 2) o += (i ? 'L' : '') + ((d.at[0] + r[i] - pj[0]) * pj[2]).toFixed(1) + ' ' + ((pj[1] - d.at[1] + r[i + 1]) * pj[2]).toFixed(1); return o + 'Z'; }).join(''); }
    /* the shape for this distance; which one is on is read off the map itself, since a kept view puts its own back */
    function dress(k) {
      if (!shapes.length) return false;
      var far = 1 / (k * pj[2]) > shapes[0].m * .6;
      /* specks: ponds under 5 px across, and the buildings, wait for a closer view */
      specks.forEach(function (s) { s[0].style.display = far && s[1] * k * k < 25 ? 'none' : ''; });
      [].forEach.call(svg.querySelectorAll('.isg-wbd'), function (e) { e.style.display = far ? 'none' : ''; });
      if (shapes[0].face.getAttribute('data-far') !== String(+far)) { shapes.forEach(function (s) { s.set(far); }); shapes[0].face.setAttribute('data-far', +far); }
      /* its dashed lines and numbers wait until they have room, closer still */
      return 1 / (k * pj[2]) > shapes[0].m * .3;
    }
    if (soft) {
      var cp = el('clipPath', { id: id + '-c' }, g);
      map.mb.forEach(function (m) { el('path', { d: m[3], 'clip-rule': 'evenodd' }, cp); });
      tint = el('g', { 'class': 'isg-wds', 'clip-path': 'url(#' + id + '-c)' }, g);
      /* every lake's deepest water is the site's own navy, #0C0F24, and each step toward the shore is lighter (Alex 2026-12-24: "make sure that the starting color for
         the lake is 0c0f24"). Each band lies over the lake's own shape, which keeps its color, so a lake that opens a page still lights up under the mouse */
      map.mb.forEach(function (m) {
        var d = lakes.filter(function (d) { return String(d.wbic) === String(m[1]); })[0]; if (!d) return;
        var steps = all.filter(function (v) { return d.lines.some(function (l) { return l[0] === v; }); }), edge = [m[3]].concat(steps.map(function (v) {
          return d.lines.filter(function (l) { return l[0] === v; }).map(function (l) { return 'M' + ring(d, l[1], pj).map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z'; }).join('');
        }));
        var bands = steps.map(function (v, i) { return el('path', { d: edge[i] + edge[i + 1], fill: '#8fa6e8', 'fill-opacity': +(.42 * (1 - i / steps.length)).toFixed(3), 'fill-rule': 'evenodd' }, tint); });
        if (d.far) shape(d, m, steps, edge, bands, cp.children[map.mb.indexOf(m)]);
      });
    }
    /* one with no survey has the shape too, with nothing to shade */
    if (!soft) lakes.forEach(function (d) { map.mb.forEach(function (m) { if (d.far && String(d.wbic) === String(m[1])) shape(d, m, [], [m[3]], [], null); }); });
    var pens = el('g', { mask: 'url(#' + id + ')', 'class': 'isg-wdp' }, g), nums = el('g', {}, g);
    lakes.forEach(function (d, lake) {
      d.shore.forEach(function (r) { walls.push({ lake: lake, ring: ring(d, r, pj) }); });
      d.lines.forEach(function (l) {
        var r = ring(d, l[1], pj);
        lines.push({ lake: lake, depth: l[0], ring: r, pen: el('path', Object.assign({ d: 'M' + r.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L') + 'Z' }, pen(all.indexOf(l[0]))), pens) });
      });
    });
    var own = svg.querySelectorAll('.isg-wmap__mb'), last = own[own.length - 1];
    while (last.parentNode !== svg) last = last.parentNode;
    svg.insertBefore(g, last.nextSibling);

    /* each depth is written once, in a gap in its own line, where it has the most room; the map has no legend (Alex 2026-12-21) */
    function size2(r) { for (var i = 0, a = 0, p = 0; i < r.length; i++) { var u = r[i], v = r[(i + 1) % r.length]; a += u[0] * v[1] - v[0] * u[1]; p += Math.hypot(v[0] - u[0], v[1] - u[1]); } return [Math.abs(a) / 2, p]; }
    /* several lakes at once are drawn small: a depth whose line would stand under 5 px from the last one drawn waits until the visitor zooms in */
    function thin(k) {
      if (!chain) return;
      lakes.forEach(function (d, lake) {
        function sum(list) { return list.map(function (x) { return size2(x.ring); }).reduce(function (a, b) { return [a[0] + b[0], a[1] + b[1]]; }, [0, 0]); }
        var last = size2(walls.filter(function (w) { return w.lake === lake; })[0].ring);
        all.forEach(function (v) {
          var mine = lines.filter(function (l) { return l.lake === lake && l.depth === v; }), m = sum(mine);
          if (!mine.length) return;
          var off = (last[0] - m[0]) / ((last[1] + m[1]) / 2) * k < 5 || m[0] * k * k < 120;
          /* a ring too small to read as a line looks like a stray letter; it goes unless it is all that depth has */
          var most = Math.max.apply(0, mine.map(function (l) { return size2(l.ring)[1] * k; }).concat(0));
          mine.forEach(function (l) { l.off = off || (most > 48 && size2(l.ring)[1] * k < 48); l.pen.style.display = l.off ? 'none' : ''; });
          if (!off) last = m;
        });
      });
    }
    function place() { set(number); }
    /* on a computer the map comes up once, finished */
    var up = false;
    function number() { write(); if (!up) { up = true; isgLakeShow(); } }
    function write() {
      var b = svg.getBoundingClientRect(), ctm = svg.getScreenCTM();
      if (b.width < 100 || !ctm) return;
      var k = ctm.a, size = b.width < 600 ? 10 : 12, STEP = 3, taken = [];
      function px(r) {
        var o = [];
        for (var i = 0; i < r.length; i++) {
          var p = r[i], q = r[(i + 1) % r.length], n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) * k / STEP));
          for (var j = 0; j < n; j++) o.push([(p[0] + (q[0] - p[0]) * j / n) * k + ctm.e, (p[1] + (q[1] - p[1]) * j / n) * k + ctm.f]);
        }
        return o;
      }
      var far = dress(k);
      thin(k);
      var lite = far || soft && !svg.__isgBig && !(set.ref && +svg.getAttribute('viewBox').split(' ')[2] < set.ref() * .9);
      pens.style.display = lite ? 'none' : '';
      var had = svg.__isgBig && !lite ? [].map.call(nums.children, function (t) { return t.__at; }).filter(Boolean) : [], shown = nums.children.length > 0;
      nums.textContent = ''; mask.textContent = '';
      el('rect', { x: -4000, y: -4000, width: 12000, height: 12000, fill: '#fff' }, mask);
      [].forEach.call(svg.querySelectorAll('text, g.isg-wb'), function (t) {
        if (t.closest('.isg-wgone')) return;
        var r = t.getBoundingClientRect(), c = getComputedStyle(t);
        if (r.width && c.visibility !== 'hidden' && c.display !== 'none') taken.push([r.left, r.top, r.right, r.bottom]);
        /* depth lines stop short of a lake's own name */
        if (r.width && t.classList.contains('isg-wln')) {
          var q = t.getBBox(), hole = el('rect', { x: q.x - 2 / k, y: q.y, width: q.width + 4 / k, height: q.height, fill: '#000' }, mask);
          if (t.getAttribute('transform')) hole.setAttribute('transform', t.getAttribute('transform'));
        }
      });
      [].forEach.call(box.querySelectorAll('.isg-whp'), function (t) { var r = t.getBoundingClientRect(); if (r.width) taken.push([r.left, r.top, r.right, r.bottom]); });
      var pts = lines.map(function (l) { return px(l.ring); }), shore = walls.map(function (w) { return px(w.ring); }), hw = size * .62, hh = size * .5;
      if (lite) return;
      /* free distance around a number's box */
      var round = lakes.map(function (d, lake) {
        return isgSpots(pts.map(function (p, n) { return !lines[n].off && lines[n].lake === lake ? p : []; }).concat([[].concat.apply([], shore.filter(function (w, n) { return walls[n].lake === lake; }))]));
      });
      var jobs = [];
      lakes.forEach(function (d, lake) { all.slice().reverse().forEach(function (v) { jobs.push([v, lake]); }); });
      jobs.forEach(function (job) {
        var v = job[0], best = null, stay = false;
        /* a number that still has room stays in its spot */
        had.forEach(function (q) { if (!best && q.v === v && q.lake === job[1] && !lines[q.n].off) test(lines[q.n], q.n, function (x, y) { return Math.hypot(x - q.at[0] * k - ctm.e, y - q.at[1] * k - ctm.f) < 3; }); });
        if (best && best.room >= 2) stay = true; else {
          best = null;
          lines.forEach(function (l, n) { test(l, n); });
        }
        function test(l, n, only) {
          if (l.off || l.depth !== v || l.lake !== job[1]) return;
          var me = pts[n], N = me.length;
          if (N * STEP < 34) return;
          for (var i = 0; i < N; i += only ? 1 : 2) {
            var x = me[i][0], y = me[i][1], room = 14;
            if (only && !only(x, y)) continue;
            if (x < b.left + 12 || x > b.right - 12 || y < b.top + 12 || y > b.bottom - 12) continue;
            for (var t = 0; t < taken.length && room > 0; t++) {
              var r = taken[t], d = Math.hypot(Math.max(0, r[0] - x - hw, x - hw - r[2]), Math.max(0, r[1] - y - hh, y - hh - r[3]));
              room = Math.min(room, d);
            }
            /* the lake's shore, its other lines, and this same line passing by again */
            if (room > 0) room = round[l.lake](x, y, 2 * hw, 2 * hh, room, n, function (j) { var a = Math.abs(i - j); return Math.min(a, N - a) * STEP > 26; });
            if (!best || room > best.room) best = { x: x, y: y, room: room, n: n };
          }
        }
        if (!best || best.room < 1) return;
        var X = (best.x - ctm.e) / k, Y = (best.y - ctm.f) / k, w = (hw + 1.5) / k, h = (hh + 1.5) / k;
        taken.push([best.x - hw - 6, best.y - hh - 6, best.x + hw + 6, best.y + hh + 6]);
        el('rect', { x: X - w, y: Y - h, width: 2 * w, height: 2 * h, fill: '#000' }, mask);
        var num = el('text', { x: X, y: Y + size * .36 / k, 'font-size': size / k, 'font-weight': 500, 'font-family': 'Roboto, sans-serif', fill: '#fff', 'text-anchor': 'middle', 'class': 'isg-wdn', 'data-w': svg.getAttribute('viewBox').split(' ')[2] }, nums);
        num.textContent = v; num.__at = { v: v, lake: job[1], n: best.n, at: [X, Y] };
        if (svg.__isgBig && shown && !stay && num.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) num.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease' });
      });
    }
    /* what the layout depends on: the same picture as last time is left as it is, since placing every name again costs a slow computer up to a second */
    function look() {
      var b = svg.getBoundingClientRect(), n = [svg.getAttribute('viewBox'), Math.round(b.width), Math.round(b.height), document.fonts ? document.fonts.status : ''];
      [].forEach.call(svg.querySelectorAll('text, g.isg-wb'), function (t) { if (t.parentNode === nums || t.closest('.isg-wgone')) return; var r = t.getBoundingClientRect(); n.push(Math.round(r.left - b.left), Math.round(r.top - b.top), Math.round(r.width), t.style.visibility + t.style.display); });
      [].forEach.call(box.querySelectorAll('.isg-whp'), function (t) { n.push(t.textContent); });
      return n.join();
    }
    var due = 0, seen = '';
    function again() { if (svg.__isgHold || look() === seen) return; if (svg.__isgBig) place(); else softly(place); seen = look(); }
    function soon() { clearTimeout(due); due = setTimeout(again, 150); }
    place(); seen = look();
    /* the page finishes its names and crop a little later; a zoom or a new crop changes the view box */
    [600, 1500, 3500, 6000, 10000].forEach(function (t) { setTimeout(again, t); });
    homes.ready.then(function () { place(); seen = look(); });
    /* depth lines and numbers the small map leaves out come in softly */
    function come() { if (svg.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) [pens, nums].forEach(function (g) { g.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'ease' }); }); }
    function softly(draw, first) { var hid = pens.style.display === 'none'; draw(); if (hid) come(); else if (first && nums.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) nums.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease' }); }
    /* the large map on computers (lake-big.js) */
    if (set.view) isgLakeBig(svg, {
      keep: function () { var k = set.keep(); if (k) k.seen = seen; return k; }, back: function (k) { set.back(k); seen = k.seen; }, fresh: set.fresh, ref: set.ref, drop: set.drop,
      near: function (v, then, whole) { set.near(v, then, whole); }, numbers: function (first) { softly(number, first); seen = look(); }, home: function (k, then) { var hid = pens.style.display === 'none'; set.home(k, function (old) { then(old); if (hid) come(); seen = k.seen; }); },
      pin: homes.pin, shut: homes.shut, homes: homes,
      name: ((document.querySelector('#isg-sec-hero h1') || {}).textContent || map.mb[0][0]).trim(), view: set.view, span: set.span, wide: set.wide, prices: function () { return homes.at; }, relay: function (done) { set(function () { if (look() !== seen) { number(); seen = look(); } done(); }); } });
    new MutationObserver(soon).observe(svg, { attributes: true, attributeFilter: ['viewBox'] });
    if (window.ResizeObserver) new ResizeObserver(soon).observe(box);
  }
  function wait(n) {
    var W = window.ISG && window.ISG.water, rec = W && W.rec, svg = document.querySelector('.isg-wmap__svg');
    if (!rec || !rec.map || !rec.map.pj || !svg || !svg.querySelector('.isg-wmap__mb')) { if (n) setTimeout(function () { wait(n - 1); }, 50); return; }
    if (svg.querySelector('.isg-wdl')) return;
    isgLakeVeil();
    var whole = null, homes = isgLakeHomes(svg, rec.map, wtm);
    /* the loading icon keeps the map's space, so the map waits for late prices: coming in after the map, they dropped in on it and moved a road name (2026-12-24) */
    var soon = Promise.race([homes.ready, new Promise(function (go) { setTimeout(go, window.ISG_WAIT ? 5000 : 2500); })]);
    var look = document.createElement('style'); look.id = 'isg-homes-css'; look.textContent = HOMECSS; document.head.appendChild(look);
    isgLakeArea(svg, rec.map, wtm);
    /* the index lists lakes with depth lines only; a lake with no survey still has a file here, with its roads and buildings (2026-12-24) */
    (chain ? get('chain-' + chain + '.json') : Promise.resolve(null)).then(function (c) { whole = c; return get('index.json'); }).then(function (ix) {
      return Promise.all(rec.map.mb.map(function (m) { return String(m[1]); }).filter(function (k, i, a) { return (!chain || ix && ix[k]) && a.indexOf(k) === i; })
        .map(function (k) { return get(k + '.json'); }));
    }).then(function (d) {
      /* phones: the map's height is settled now, before the wait for homes and town names, so a slow phone never shows the page and then grows the map (2026-12-24) */
      var got = d.filter(Boolean);
      if (got.length && (chain ? whole : got.some(function (x) { return x.road; }))) svg.__isgLeast = least(rec.map, !!chain);
      svg.__isgSized = 1;
      return soon.then(function () { return d; });
    }).then(function (d) {
      /* the page picks the place for its town names from the map as it stands: they go on before the depth map changes the view, or they land in odd places */
      /* many lakes have no town name in view: once the page has been through its list there is nothing left to wait for (it cost 1.2 s, 2026-12-24) */
      return new Promise(function (go) {
        var asked = false, over = false;
        (function named(n) {
          if (W.__tw && !asked && window.ISG.mapData) { asked = true; window.ISG.mapData(function () { over = true; }); }
          if (n < 1 || over || svg.querySelector('text.isg-wl--zn')) go(d); else setTimeout(function () { named(n - 1); }, 40);
        })(30);
      });
    }).then(function (d) {
      d = d.filter(Boolean);
      if (svg.querySelector('.isg-wdl')) return;
      isgCleanBase(svg, rec.map, whole ? [whole].concat(d) : d);
      if (!d.length || (chain && !whole)) {
        var put = plain(svg, rec.map, homes); homes.ready.then(put); new MutationObserver(put).observe(svg, { attributes: true, attributeFilter: ['viewBox'] });
        [0, 600, 1500, 3500, 6000, 10000].forEach(function (t) { setTimeout(put, t); }); setTimeout(isgLakeShow, 0); window.addEventListener('resize', function () { setTimeout(put, 200); }); return;
      }
      /* the map shows itself once its names stand; the timer is only for a drawing that never gets there */
      function go() { setTimeout(isgLakeShow, 8000); draw(svg, rec.map, d, whole, homes); }
      /* the page has just come up: let the visitor's first picture of it land before the names are worked out, which holds a slow phone still for up to a second */
      function held() { return document.documentElement.classList.contains('isg-area-hold'); }
      function soft() { requestAnimationFrame(function () { requestAnimationFrame(function () { setTimeout(go, 0); }); }); }
      /* the words never wait for the map (Alex 2026-12-24): the page shows first, the loading icon keeps the map's space, then the names are worked out */
      if (document.hidden) go();
      else (function out(n) { if (held() && n) setTimeout(function () { out(n - 1); }, 50); else soft(); })(80);
    });
  }
  wait(400);
  isgSteadyCounty();
}

/* On computers the site keeps everything in the map's place hidden until the listings map has its homes and has stood still, up to 12 seconds.
   That map lies unseen under the lake map, and a lake with no homes for sale always waited the full 12 (Alex 2026-12-23: "the load times on these
   lake maps are insanely long"). The lake map shows as soon as it is drawn. */
function isgLakeShow() {
  var box = document.querySelector('.isg-sec-hero .isg-heromap'), lake = box && box.querySelector('.isg-wmap');
  if (!lake) return;
  box.__isgShown = true;
  if ((box.classList.contains('isg-hmw') || box.classList.contains('isg-lkv')) && lake.animate) {
    /* the street map underneath stays out of sight until the lake map covers it, or it shows through the fade */
    box.classList.add('isg-lkf'); setTimeout(function () { box.classList.remove('isg-lkf'); }, 400);
    lake.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease' });
  }
  box.classList.remove('isg-hmw', 'isg-lkv');
  /* the site's own timer adds the class once, when it first finds the map */
  setTimeout(function () { box.classList.remove('isg-hmw'); }, 200);
}
/* The site's own hold (computers) ends as soon as the street map underneath has its homes, which can be before the lake map is finished. The plain map then showed,
   and changed to the finished one with a zoom and a fade (Alex 2026-12-24, Lake Millicent: "looks bad"). So the lake map has its own hold, ended only by isgLakeShow. */
function isgLakeVeil() {
  var box = document.querySelector('.isg-sec-hero .isg-heromap'), css = document.createElement('style');
  css.id = 'isg-lakeveil-css';
  css.textContent = '.isg-heromap.isg-lkv>*:not(.isg-wait):not(.isg-wtabs){opacity:0!important;transition:none!important}.isg-heromap.isg-lkf>.isg-maplist-map{opacity:0!important;transition:none!important}' +
    /* a lake answers the mouse only when it opens a page (Alex 2026-12-24: "why the Lost Lake and Pike Lake tint when I hover over them when they're not clickable"); linked lakes sit inside an <a> */
    '.isg-wmap__svg>path.isg-wmap__ow{pointer-events:none}' +
    /* nor does the page's own lake, which opens nothing (Alex 2026-12-24: "i see no reason why the subject lake needs to highlight on hover") */
    '.isg-wmap__svg>path.isg-wmap__mb{pointer-events:none}';
  document.head.appendChild(css);
  if (!box) return;
  box.classList.add('isg-lkv'); window.ISG_LAKE_BUSY = 1; /* read by the loading icon's own limit as well (src/wait) */
  /* the box stands at its final size meanwhile, with the ISG grid loading icon in it (Alex 2026-12-24); src/wait */
  if (window.ISG_WAIT) window.ISG_WAIT.on(box);
  /* a missing lake file ends the wait at once (above); a slow phone gets the time it needs, up to 40 s,
     or its half-made map shows and then changes (seen on the Pike Chain on Google's slow phone, 2026-12-24) */
  setTimeout(function late(n) { if (!box.classList.contains('isg-lkv')) return; if (window.ISG_LAKE_BUSY && n !== 0) return setTimeout(function () { late((n || 30) - 1); }, 1000); isgLakeShow(); }, window.ISG_WAIT ? 12000 : 8000);
}

/* Phones: two of the site's scripts take turns on the county line over the lake's name, one writing it on one line and one letting it wrap, and the whole page
   moved up and down with it while loading. The header block sizes the line to fit beside the logo square, so one line is held. */
function isgSteadyCounty() {
  (function look(n) {
    var line = document.querySelector('#isg-sec-hero .isg-kicker');
    if (!line) { if (n) setTimeout(function () { look(n - 1); }, 50); return; }
    var told = 0;
    function hold() {
      if (window.innerWidth > 767 || !document.documentElement.classList.contains('isg-aph')) return;
      if (line.style.getPropertyValue('white-space') !== 'nowrap' || !line.style.getPropertyPriority('white-space')) line.style.setProperty('white-space', 'nowrap', 'important');
      /* sized while it still wrapped, the line can be too long for one: the header lays itself out again at once, not seconds later in front of the visitor */
      if (told === window.innerWidth || !window.ISG_APH || !window.ISG_APH.lay) return;
      told = window.innerWidth; window.ISG_APH.lay();
      var r = document.createRange(); r.selectNodeContents(line);
      if (r.getBoundingClientRect().right > document.documentElement.clientWidth) told = 0;
    }
    window.addEventListener('resize', hold);
    hold(); new MutationObserver(hold).observe(line, { attributes: true, attributeFilter: ['style'] });
  })(400);
}

/* A lake on a chain that has its own page links up to it, right under the lake's name.
   Two lakes that share a page are not a chain: each already links the other on its own map, so neither gets the line (Alex 2026-12-23). */
function isgChainLink(id) {
  var c = CHAINS.filter(function (c) { return /chain/i.test(c[0]) && c[2].indexOf(id) >= 0; })[0];
  function put() {
    var h = document.querySelector('h1.cb-title'), box = h && h.closest('.cbl__widget');
    if (!box || document.querySelector('.isg-upchain')) return;
    var p = document.createElement('p'), a = document.createElement('a');
    p.className = 'isg-upchain';
    p.style.cssText = 'margin:0 0 14px;font:400 16px/24px Roboto,sans-serif;color:#111';
    a.href = c[1]; a.textContent = c[0]; a.style.cssText = 'color:inherit;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px';
    p.appendChild(document.createTextNode('Part of the '));
    p.appendChild(a);
    box.parentNode.insertBefore(p, box.nextSibling);
  }
  /* the page hold (src/area-hold) waits for this line, or its words would show and then move down */
  function done() { if (c) put(); window.__isgLakeTop = 1; document.dispatchEvent(new Event('isg-lake-top')); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', done); else done();
}

/* a copy of a map keeps its own clips and masks: with the same ids twice on a page, Safari may lose the depths of the one that stays */
function isgOwnIds(copy) {
  [].forEach.call(copy.querySelectorAll('[id]'), function (e) { var old = 'url(#' + e.id + ')'; e.id += '-still'; [].forEach.call(copy.querySelectorAll('[mask],[clip-path],[fill]'), function (u) { ['mask', 'clip-path', 'fill'].forEach(function (k) { if (u.getAttribute(k) === old) u.setAttribute(k, 'url(#' + e.id + ')'); }); }); });
}
/* What makes a detailed map (Chippewa Flowage, Turtle-Flambeau) heavy to move is its ground: thousands of shore points, shaded depths and dashed lines, painted
   anew for every step of a drag or zoom (Alex 2026-12-26: "its laggy as fuck"). So the large map keeps a finished picture of the ground under itself, a third of
   a frame wider on every side. While the map moves, that picture is only shifted and scaled, which the graphics chip does, and the map itself draws just its names and
   signs; the moment it stands, the real ground is back, sharp. Nothing is left out of either. */
function isgGround(svg) {
  var box = svg.parentNode, pic = null, base = null, on = false, end = 0, late = 0, me = {}, M = .3;
  var LETTERS = 'text,g.isg-wb,.isg-wbg,.isg-wnm,.isg-wnew,.isg-wgone,.isg-wtie,g.isg-wcn';
  function lettered(e) { return e.matches(LETTERS) || !!e.querySelector(LETTERS); }
  function ground(e) { return !/^(defs|clipPath|mask|style|title|pattern)$/.test(e.localName) && !lettered(e); }
  function frame(v) {
    base = v.slice(0, 4); pic.setAttribute('viewBox', [v[0] - v[2] * M, v[1] - v[3] * M, v[2] * (1 + 2 * M), v[3] * (1 + 2 * M)].map(function (n) { return n.toFixed(2); }).join(' ')); pic.style.transform = 'none';
  }
  /* the part of the ground the picture holds. It is drawn afresh before a zoom has stretched it enough to look soft (Alex turned that down on /wi/);
     one turn of the wheel is over in a fifth of a second, so it may stretch further than a pinch, which can be held */
  function holds(v, quick) {
    var k = base[2] / v[2];
    return k < (quick ? 1.75 : 1.35) && k > .7 && v[0] >= base[0] - base[2] * M && v[1] >= base[1] - base[3] * M && v[0] + v[2] <= base[0] + base[2] * (1 + M) && v[1] + v[3] <= base[1] + base[3] * (1 + M);
  }
  function still() { clearTimeout(end); end = 0; if (on) { on = isgSteps.easy = false; box.classList.remove('is-glide'); } }
  /* the map stands at v: a new picture, once the names and numbers have come in */
  me.take = function (v) {
    clearTimeout(late); late = setTimeout(function () {
      if (on) return me.take(v);
      var n = svg.cloneNode(false), ids = {}; n.removeAttribute('role'); n.removeAttribute('aria-label'); n.setAttribute('aria-hidden', 'true'); n.setAttribute('class', 'isg-wgp');
      [].forEach.call(svg.children, function (e) {
        /* the depths: their shading and lines are ground, the numbers in them are lettering */
        if (e.classList.contains('isg-wdl')) { var c = e.cloneNode(true); [].forEach.call(c.querySelectorAll('g:not(.isg-wds):not(.isg-wdp)'), function (q) { q.remove(); }); n.appendChild(c); [].forEach.call(e.querySelectorAll('.isg-wds,.isg-wdp'), function (q) { q.setAttribute('data-gd', ''); }); return; }
        var g = ground(e); if (g !== e.hasAttribute('data-gd')) e.toggleAttribute('data-gd', g);
        if (g || !lettered(e)) n.appendChild(e.cloneNode(true));
      });
      [].forEach.call(n.querySelectorAll('[id]'), function (e) { ids['url(#' + e.id + ')'] = 'url(#' + e.id + '-pic)'; e.id += '-pic'; });
      [].forEach.call(n.querySelectorAll('[mask],[clip-path],[fill]'), function (e) { ['mask', 'clip-path', 'fill'].forEach(function (k) { var to = ids[e.getAttribute(k)]; if (to) e.setAttribute(k, to); }); });
      [].forEach.call(n.querySelectorAll('a'), function (e) { e.removeAttribute('href'); });
      n.style.cssText = ''; if (pic) pic.remove(); pic = n; frame(v); box.insertBefore(pic, svg);
    }, 380);
  };
  /* the map is on its way through v */
  me.go = function (v, quick) {
    if (!pic) return;
    clearTimeout(late);
    if (!holds(v, quick)) frame(v);
    var K = box.clientWidth / v[2];
    pic.style.transform = 'translate(' + ((base[0] - v[0]) * K).toFixed(2) + 'px,' + ((base[1] - v[1]) * K).toFixed(2) + 'px) scale(' + (base[2] / v[2]).toFixed(5) + ')';
    if (!on) { on = isgSteps.easy = true; box.classList.add('is-glide'); }
    clearTimeout(end); end = setTimeout(still, 160);
  };
  me.off = function () { clearTimeout(late); still(); if (pic) pic.remove(); pic = base = null; };
  return me;
}
/* The lake map grown over the top of the page (Alex 2026-12-24, on the Pike chain: "on desktop we should allow a full screen button just like a little icon ...
   cause it to grow like the area map does to cover up the hero and everything ... allow somebody to scroll in on it").
   It is the page's own map, moved to a larger frame and back, never a second one: scroll or the two buttons zoom, a drag moves it, X, Esc or the same corner icon
   puts it back. Under 992px it fills the screen under the top bar every full screen map shares (isg-mapbar): two fingers zoom, one moves, X or the phone's own back
   button closes (Alex 2026-12-25: "make it work on mobile too"). `o`: name, view(w, h) the resting view for a frame, relay(done) lays the names out again */
function isgLakeBig(svg, o) {
  var box = svg.parentNode, hm = svg.closest('.isg-heromap'), row = hm && hm.closest('.cbl__row'), tabs = document.querySelector('.isg-wtabs'), wide = window.matchMedia('(min-width: 992px)');
  if (!row || !tabs || box.querySelector('.isg-lbgo')) return;
  var st = document.createElement('style'); st.id = 'isg-lbig-css'; st.textContent = BIGCSS; document.head.appendChild(st);
  var GROW = ['M9 4H4v5', 'M15 4h5v5', 'M9 20H4v-5', 'M15 20h5v-5'].map(function (d) { return '<path d="' + d + '"/>'; }).join(''), SHRINK = '<path d="M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5"/>', EASE = 'cubic-bezier(.3,.7,.2,1)', LONG = 460;
  function icon(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; }
  function button(cls, label, d, parent) { var b = document.createElement('button'); b.type = 'button'; b.className = cls; b.setAttribute('aria-label', label); b.title = label; b.innerHTML = icon(d); parent.appendChild(b); return b; }
  var go = button('isg-lbgo', 'Full screen', GROW, box), tools = document.createElement('div'); tools.className = 'isg-lbzoom'; box.appendChild(tools);
  var plus = button('', 'Zoom in', '<path d="M12 5v14M5 12h14"/>', tools), minus = button('', 'Zoom out', '<path d="M5 12h14"/>', tools), back = button('isg-lbback', 'Reset the view', '<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5M4.5 4v4h4"/>', tools);
  var panel = document.createElement('div'), side = panel; panel.className = 'isg-lbig'; panel.setAttribute('role', 'group'); panel.setAttribute('aria-label', 'Map of ' + o.name);
  var shut = button('isg-lbx', 'Close the large map', '<path d="M5 5l14 14M19 5L5 19"/>', panel), title = document.createElement('span'); title.textContent = o.name; panel.appendChild(title);
  /* the rest of the page stands back under an even white while the map is open, the header left clear (Alex 2026-12-24: "a transparent white overlay on the rest of the
     page beneath it aside from the header", "no gradient"); a click there closes the map */
  var dim = document.createElement('div'); dim.className = 'isg-lbdim'; dim.addEventListener('click', function () { close(); });
  /* phones: the whole screen, over everything. The map itself is moved in here (stage) and back to its place (spot) */
  var phone = false, layer = null, stage = null, bar = null, spot = document.createElement('div'), said = false;
  if (!wide.matches) setTimeout(isgBarFile, 1500);
  function lift() {
    layer = document.createElement('div'); layer.className = 'isg-sec isg-lbfs'; layer.setAttribute('role', 'dialog'); layer.setAttribute('aria-label', 'Map of ' + o.name);
    panel = document.createElement('div'); panel.className = 'isg-lbfs__bg'; layer.appendChild(panel);
    stage = document.createElement('div'); stage.className = 'isg-lbfs__map'; layer.appendChild(stage); document.body.appendChild(layer);
    var words = tabs.querySelectorAll('button');
    bar = window.isgMapBar(panel, { title: o.name, reset: function () { if (face === 'area') svg.__isgArea.area.reset(); else if (open && !moving) to(full.slice()); }, close: function () { close(); }, cur: 'lake',
      modes: words.length > 1 ? [['lake', words[0].textContent.trim()], ['area', words[1].textContent.trim()]] : [], go: function (k) { if (k === 'area') toArea(); else toLake(); } });
    stage.style.top = bar.el.offsetHeight + 'px'; controls(layer); stage.style.bottom = lists ? lists.el.offsetHeight + 'px' : '0';
    ['touchmove', 'wheel'].forEach(function (n) { layer.addEventListener(n, function (e) { if (e.cancelable && !e.target.closest('.isg-lc__pn,.isg-areafs')) e.preventDefault(); }, { passive: false }); });
    /* the phones' own two-finger zoom stays out of the large map */
    layer.addEventListener('touchstart', function (e) { if (box.contains(e.target)) e.stopPropagation(); }, { capture: true, passive: true });
  }
  /* The homes and their filters (src/list-controls), on the large map only. A change lays the prices and names out again where the map stands */
  var lists = null;
  function controls(parent) {
    if (!o.homes || !o.homes.store) { lists = null; return; }
    lists = isgListControls(parent, o.homes.store, { desk: !phone, name: o.name, pick: find, moved: function () { o.shut(); } });
    o.homes.floor = function () { var q = lists && lists.el.getBoundingClientRect(); return q && (phone || lists.high()) ? q.top - (phone ? lists.high() : 0) : innerHeight; };
    o.homes.changed = function () { if (!open || moving) return; o.shut(); large = null; laid = counted = null; o.drop(); asked = null; clearTimeout(rest); rest = setTimeout(stir, 30); };
  }
  /* the part of the large map nothing lies over, on the screen: above the open list on a phone, beside it on a computer */
  function clear4() {
    var b = box.getBoundingClientRect(), q = lists && lists.el.getBoundingClientRect(), side = !phone && lists && lists.open() && b.right - q.right > 340;
    return { l: side ? q.right : b.left, r: b.right, mid: (b.left + b.right) / 2, t: Math.max(0, b.top), b: Math.min(phone && lists ? o.homes.floor() : b.bottom, innerHeight), x: b.left, y: b.top };
  }
  /* A home picked in the list (Alex 2026-12-25: "position the card center in the map area on screen with the point for the property directly below. Same for all listings.
     Move the map to fit"): the map goes to it, close enough for its price to stand; card, point and price together stand in the middle of the clear part.
     Near the map's side edge the map stops at its edge instead of showing empty ground: the card stays centered and the point falls to one side under it (Alex 2026-12-25:
     "all of the point to fall on either side of it so long as the card is centered"). stay: a price pressed on the map, which keeps the zoom it was pressed at */
  function find(l, stay) {
    var h = o.homes.list.filter(function (q) { return q.all.some(function (s) { return s.id === l.id; }); })[0], me = ++find.n; if (!h || moving) return;
    o.shut(); o.homes.picked = h;
    var w = stay ? (goal || cur)[2] : Math.min((goal || cur)[2], full[2] / 2.4), k = full.h / (w * full[3] / full[2]), c = clear4(), across = c.mid, under = 34, room = c.b - c.t - under - o.homes.gap - 12, tall = o.homes.tall(l, room);
    var y = c.t + Math.max(6, (c.b - c.t - tall - o.homes.gap - under) / 2) + tall + o.homes.gap;
    /* the middle is the middle of the whole map wherever the card clears the open list there, which it does on any computer screen of ordinary width; only on a narrow
       one is it the middle of what the list leaves (Alex 2026-12-27: "selecting the listings in the for sale tab still does not center them despite having ample room") */
    if (c.mid - o.homes.broad(l, room) / 2 - 12 < c.l) across = (c.l + c.r) / 2;
    /* the view's left side: the point centered, then no ground past the map's sides in the clear part, then the point and its price whole on the screen */
    var L = (c.l - c.x) / k, R = (c.r - c.x) / k, side = 40 / k, x = Math.max(full[0] - (across === c.mid ? 0 : L), Math.min(full[0] + full[2] - R, h.p[0] - (across - c.x) / k));
    x = Math.max(h.p[0] - R + side, Math.min(h.p[0] - L - side, x));
    to([x, h.p[1] - (y - c.y) / k, w, 0], true);
    /* the price of a home picked where the map already stands moves under its point too */
    if (goal && same(goal, laid)) { laid = null; }
    /* a slow phone may need longer for the way there: the card waits for the map to stand, then up to 3.6 s for the prices */
    (function look(n) { if (!open || me !== find.n || face !== 'lake') return; if (raf || goal) return setTimeout(function () { look(n); }, 60); if (n && (asked || !same(cur, laid))) return setTimeout(function () { look(n - 1); }, 60); o.homes.show(l, room, across); })(60);
  }
  find.n = 0;
  if (o.homes) o.homes.press = function (l) { if (!open || moving || !lists) return false; lists.light(l, true); find(l, true); return true; };
  /* THE AREA MAP ON A PHONE is always full screen: pressed on the page it opens there at once, and pressed on the full screen lake map it takes that map's place under the same
     bar (Alex 2026-12-25: "There should be no non-full screen area map on mobile", "I don't want it to take me out of full screen. I just want it to go straight into the other full
     screen version so make sure we have transitions"). The open map fades to plain gray, the other fades in: the times of map-switch.js. One press of the phone's back closes it all */
  var face = 'lake', ground = null, flip = 0;
  function fadeTo(e, v, ms) { var from = getComputedStyle(e).opacity; e.style.opacity = v; if (!calm() && e.animate) e.animate([{ opacity: from }, { opacity: v }], { duration: ms, easing: 'ease' }); }
  function toArea(now) {
    var A = svg.__isgArea && svg.__isgArea.area; if (!A || !layer || face === 'area') return;
    var t = ++flip; face = 'area'; bar.mark('area', now); bar.moved(false); o.shut(); if (lists) { lists.close(); lists.el.inert = true; }
    if (!ground) { ground = document.createElement('div'); ground.className = 'isg-lbfs__area'; ground.style.top = stage.style.top; ground.style.opacity = 0; layer.appendChild(ground); }
    fadeTo(ground, 1, now ? 0 : FADE); if (now) ground.getAnimations().forEach(function (a) { a.cancel(); });
    setTimeout(function () { if (t === flip && layer) A.into(ground, function (b) { if (bar && face === 'area') bar.moved(b); }); }, now || calm() ? 0 : FADE);
  }
  function toLake() {
    if (face !== 'area' || !ground) return;
    var t = ++flip, from = Date.now(); face = 'lake'; bar.mark('lake'); bar.moved(!resting(cur)); if (lists) lists.el.inert = false; svg.__isgArea.area.hide(calm() ? 0 : FADE); stir();
    /* the lake map's names are worked out behind the gray, so it comes in whole */
    (function look() {
      if (t !== flip || !layer) return;
      if (Date.now() - from < FADE || (asked || !laid) && Date.now() - from < 1500) return setTimeout(look, 40);
      svg.__isgArea.area.out(); fadeTo(ground, 0, 420); setTimeout(function () { if (t === flip && ground) { ground.remove(); ground = null; } }, calm() ? 0 : 430);
    })();
  }
  /* straight from the page: the lake map is made large under the gray, ready for the way back */
  function openArea() {
    if (open || moving || busy) return false; if (!window.isgMapBar) { grow.next = openArea; grow(); return true; }
    phone = true; settleSmall();
    /* the page keeps its picture of the lake while the Area Map fades in over it */
    var still = calm() ? null : box.cloneNode(true); if (still) isgOwnIds(still); lay(); stand();
    if (still) { still.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;margin:0'; still.inert = true; spot.appendChild(still); setTimeout(function () { still.remove(); }, 300); }
    toArea(true); if (!calm()) layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease' }); return true;
  }
  function settleSmall() { if (svg.__isgFull) { var mine = box.querySelector('.isg-wi__reset'); if (mine && mine.style.display !== 'none') mine.click(); } }
  function onBack() { if (open && phone) { said = false; close(); } }
  /* moving: the map is on its way */
  var open = false, moving = 0, full = null, cur = null, goal = null, raf = 0, small = null, large = null;
  function calm() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches || !box.animate; }
  function nums() { return svg.getAttribute('viewBox').split(' ').map(Number); }
  function write(v) { cur = v; svg.setAttribute('viewBox', v.map(function (n) { return Math.round(n * 100) / 100; }).join(' ')); }
  function css(e, m) { Object.keys(m).forEach(function (k) { if (m[k] === null) e.style.removeProperty(k); else e.style.setProperty(k, m[k], 'important'); }); }

  /* everything written on the map keeps its size on screen; z is how much of the resting view is showing */
  var fit = 1;
  function by() { return open ? cur[2] / o.ref() * fit : 1; }
  function sizes(z) {
    /* names stand at the size of the view they were laid out for, which may be a zoomed one (o.near) or, until the large map's own names are in, one in the small frame (fit) */
    var z1 = by(), own = svg.querySelector('g.isg-wnm');
    /* names on their way out keep their size too, from the view they were made for */
    function of(e) { var g = e.closest('.isg-wgone'); return !g ? z1 : g.__ref ? cur[2] / g.__ref * (g.__fit || 1) : 0; }
    [].forEach.call(svg.querySelectorAll('g.isg-wb'), function (g) {
      var x = g.getAttribute('data-x'), y = g.getAttribute('data-y'), t = g.getAttribute('transform') || '';
      if (g.__lbz === undefined || t !== g.__lbz) g.__lbt = t;
      g.__lbz = z < .995 ? 'translate(' + x + ' ' + y + ') scale(' + z + ') translate(' + -x + ' ' + -y + ') ' + g.__lbt : g.__lbt;
      if (t !== g.__lbz) g.setAttribute('transform', g.__lbz);
    });
    [].forEach.call(svg.querySelectorAll('.isg-wtie'), function (p) {
      var q = p.__isgtie, zr = of(p); if (!q || !zr || p.closest('.isg-wnew')) return;
      if (q.a) { p.setAttribute('d', 'M' + q.l.map(function (e) { return (q.a[0] + (e[0] - q.a[0]) * zr).toFixed(1) + ' ' + (q.a[1] + (e[1] - q.a[1]) * zr).toFixed(1); }).join('L')); return; }
      p.setAttribute('d', 'M' + q.l.map(function (e, i) { return i === q.end ? [q.at[0] + (e[0] - q.at[0]) * zr, q.at[1] + (e[1] - q.at[1]) * zr] : e; }).map(function (e) { return e[0].toFixed(1) + ' ' + e[1].toFixed(1); }).join('L'));
    });
    [].forEach.call(svg.querySelectorAll('text'), function (t) {
      if (/^isg-wb/.test(t.parentNode.getAttribute('class')) || t.closest('.isg-wnew')) return;
      var out = t.closest('.isg-wgone'), zr = of(t); if (out && !zr) return;
      /* a depth's number is written for the zoom it was placed at */
      if (t.classList.contains('isg-wdn')) { if (!t.__lbk) t.__lbk = [parseFloat(t.getAttribute('font-size')), +t.getAttribute('data-w')]; t.style.fontSize = t.__lbk[0] * cur[2] / t.__lbk[1] * fit + 'px'; return; }
      if (!t.__isgb) { var c = getComputedStyle(t); t.__isgb = [parseFloat(c.fontSize) || 0, parseFloat(c.strokeWidth) || 0]; }
      var b = t.__isgb, s = out || own && own.contains(t) ? zr : z;
      /* each stands off its own spot on the ground by the same distance on screen, at every zoom */
      if (t.__pin) t.style.translate = Math.abs(zr - 1) > .002 && (t.__pin.shift[0] || t.__pin.shift[1]) ? (t.__pin.shift[0] * (zr - 1)).toFixed(2) + 'px ' + (t.__pin.shift[1] * (zr - 1)).toFixed(2) + 'px' : '';
      if (t.__curve && t.__curve[1]) { var c1 = t.__curve[1]; t.__curve[0].setAttribute('transform', Math.abs(zr - 1) > .002 ? 'translate(' + c1[0] + ' ' + c1[1] + ') scale(' + zr.toFixed(4) + ') translate(' + -c1[0] + ' ' + -c1[1] + ')' : ''); }
      if (Math.abs(s - 1) > .005) { if (b[0]) t.style.fontSize = b[0] * s + 'px'; if (b[1]) t.style.strokeWidth = b[1] * s + 'px'; }
      else { t.style.fontSize = ''; t.style.strokeWidth = ''; if (s === z) t.__isgb = null; }
    });
  }
  /* loose: a home at the map's edge may bring the view past it. From there a drag or a zoom never jumps: the view may stay as far out as it is, less as it widens, and only comes back */
  function clamp(v, loose) {
    var w = Math.max(full[2] / 8, Math.min(full[2], v[2])), h = w * full[3] / full[2]; if (loose) return [v[0], v[1], w, h];
    var by = Math.max(0, Math.min(1, (full[2] - w) / Math.max(1e-6, full[2] - cur[2])));
    function keep(i, size) { var a = full[i], z = full[i] + full[i + 2], under = Math.max(0, a - cur[i]) * by, over = Math.max(0, cur[i] + cur[i + 2] - z) * by; return Math.max(a - under, Math.min(z + over - size, v[i])); }
    return [keep(0, w), keep(1, h), w, h];
  }
  /* sizes follow the zoom alone: a plain move leaves every name as it is */
  var earth = isgGround(svg), sized = 0;
  function show(v) {
    var from = cur && cur.slice(0, 4); write(v); var z = v[2] / full[2]; if (Math.abs(sized / cur[2] - 1) > 1e-5) { sizes(z); sized = cur[2]; }
    if (!moving && from && from.join() !== v.slice(0, 4).join() && !calm()) earth.go(v, !!raf);
    var off = !resting(v); box.classList.toggle('is-in', off); if (phone && bar) bar.moved(off); minus.disabled = z > .995; plus.disabled = z < .126;
    if (!moving) { svg.__isgHold = true; stir(); }
  }
  /* While the map moves, the names for where it is going are already being worked out, one view after another; each set fades in as soon as it is ready.
     asked: the view being worked out, laid: the one the names on show were made for, counted: the one the depth numbers were */
  var rest = 0, riding = [], asked = null, laid = null, counted = null;
  function same(a, b) { return !!a && !!b && Math.abs(a[2] - b[2]) + Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) < full[2] * .0008; }
  /* the resting view: all of the map, where it belongs. A price pressed at that zoom moves the map off it, without coming closer */
  function resting(v) { return v[2] > full[2] * .995 && Math.abs(v[0] - full[0]) + Math.abs(v[1] - full[1]) < full[2] * .01; }
  function stir() {
    if (!open || moving || asked || face === 'area') return;
    clearTimeout(rest);
    var want = (goal || cur).slice(0, 4), whole = resting(want);
    if (same(want, laid)) {
      if (goal || same(cur, counted)) return;
      /* at rest */
      counted = cur.slice(0, 4);
      if (!whole || !large) o.numbers(!large);
      if (whole && !large) { var k = o.keep(); large = k && { w: full.w, h: full.h, k: k }; }
      earth.take(cur);
      return;
    }
    asked = want;
    function on(old) { if (old) old.__fit = fit; fit = 1; asked = null; laid = want; write(at); sizes(cur[2] / full[2]); sized = cur[2]; rest = setTimeout(stir, 50); }
    var at = cur;
    if (whole && large) o.home(large.k, on); else o.near(want, function (old) { at = cur; on(old); }, whole);
  }
  /* a wheel's steps run together into one glide */
  function glide() {
    if (!open || moving || !goal) { raf = 0; return; }
    var d = goal.map(function (g, i) { return g - cur[i]; }), near = Math.abs(d[2]) < goal[2] * .002 && Math.abs(d[0]) + Math.abs(d[1]) < goal[2] * .002;
    if (trip && !calm()) {
      var t = Math.min(1, (performance.now() - trip.on) / 600); if (t >= 1) { trip = null; show(goal); goal = null; raf = 0; stir(); return; }
      show(between(trip.from, goal, t)); raf = requestAnimationFrame(glide); return;
    }
    show(near || calm() ? goal : cur.map(function (c, i) { return c + d[i] * .3; }));
    if (near || calm()) { goal = null; raf = 0; stir(); } else raf = requestAnimationFrame(glide);
  }
  function to(v, loose) { goal = clamp(v, loose); trip = loose ? { from: cur.slice(0, 4), on: performance.now() } : null; if (!raf) raf = requestAnimationFrame(glide); }
  /* the way to a home picked in the list: one even zoom and move together, slow at both ends, in the town map's time */
  var trip = null;
  function between(a, b, t) {
    var e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, w = a[2] * Math.pow(b[2] / a[2], e), h = w * full[3] / full[2], u = Math.abs(a[2] / b[2] - 1) < .02 ? e : (w - a[2]) / (b[2] - a[2]);
    function mid(i) { var p = a[i] + a[i + 2] / 2, q = b[i] + b[i + 2] / 2; return p + (q - p) * u; }
    return [mid(0) - w / 2, mid(1) - h / 2, w, h];
  }
  /* by: how many times closer; fx, fy: the spot that stays put, as a share of the frame */
  function zoom(by, fx, fy) {
    var v = goal || cur, w = Math.max(full[2] / 8, Math.min(full[2], v[2] / by)), h = w * full[3] / full[2];
    to([v[0] + (v[2] - w) * fx, v[1] + (v[3] - h) * fy, w, h]);
  }

  /* where the large map stands: across the whole top section, never leaving part of it showing, and as tall as the screen has room for */
  function room() {
    if (phone) { var q = stage.getBoundingClientRect(); return { x: 0, y: 0, w: q.width, h: q.height, strip: 0, all: 0, shift: 0, alone: false }; }
    var r = row.getBoundingClientRect(), m = hm.getBoundingClientRect(), strip = Math.max(30, Math.round(m.top - r.top)), head = document.querySelector('.sp-header'), under = 12;
    if (head && /fixed|sticky/.test(getComputedStyle(head).position)) under = Math.max(12, head.getBoundingClientRect().bottom + 12);
    var tall = innerHeight - Math.max(under, r.top) - strip - 20, shift = 0, most = Math.min(innerHeight - 12 - strip - 20, r.width * .9), alone = most - tall > 50;
    /* scrolled too far down, or an ordinary monitor, where the page's header would cost the map a good part of its height: the page comes along and the
       header steps out while the map is open, so the map has the whole window and all of it is in view (Alex 2026-12-24: "consider whether or not that aspect ratio is actually going to fit on most monitors") */
    if (alone) under = 12;
    if (r.top < under || alone) { shift = r.top - under; tall = innerHeight - under - strip - 20; }
    /* a tall lake gets a slightly narrower map, in the middle, so the map runs solid to its sides */
    var h = Math.round(Math.max(360, Math.min(tall, r.width * .9))), w = o.span(r.width, h);
    return { x: r.left - m.left + (r.width - w) / 2, y: r.top - m.top + strip, w: w, h: h, strip: strip, all: r.height, shift: shift, alone: alone };
  }
  /* the header is out of the way only while the map is what the visitor is looking at */
  var solo = false, gone = false;
  function alone(on) { solo = on; header(); }
  function header() {
    var out = solo && row.getBoundingClientRect().bottom > 160, bar = document.querySelector('.sp-header'), root = document.documentElement.classList;
    if (out === gone) return;
    gone = out;
    if (!bar || calm()) return root.toggle('isg-lbalone', out);
    if (!out) root.remove('isg-lbalone');   /* it comes back once the map is nearly home, never over it */
    var run = bar.animate([{ opacity: out ? 1 : 0 }, { opacity: out ? 0 : 1 }], { duration: out ? 180 : 220, delay: out ? 0 : 240, easing: 'ease', fill: 'both' });
    run.onfinish = function () { if (out && gone) root.add('isg-lbalone'); run.cancel(); };
  }
  window.addEventListener('scroll', function () { if (solo) header(); }, { passive: true });
  function seat(at) {
    css(box, { left: at.x + 'px', top: at.y + 'px', right: 'auto', bottom: 'auto', width: at.w + 'px', height: at.h + 'px', 'min-height': '0', 'max-height': 'none', 'aspect-ratio': 'auto', margin: '0' });
    if (phone) return;
    /* the whole map fits the window; what is left of the top section under it is covered too */
    css(panel, { height: Math.max(at.strip + at.h + (at.alone ? 24 : 0), at.all) + 'px' }); panel.style.setProperty('--strip', at.strip + 'px');
  }
  function unseat() { box.style.cssText = small.css; }
  /* from one look of the map to another in one glide. The map is drawn once, for the large frame, and only moved */
  function glideBox(from, end, then, more) {
    var me = ++moving, B = { duration: LONG, easing: EASE, fill: 'both' };
    function map(s) { var k = s.r.w / s.v[2], K = full.w / full[2]; return 'translate(' + (s.r.x + (full[0] - s.v[0]) * k).toFixed(2) + 'px,' + (s.r.y + (full[1] - s.v[1]) * k).toFixed(2) + 'px) scale(' + (k / K).toFixed(5) + ')'; }
    function cut(s) { return 'inset(' + [s.r.y, full.w - s.r.x - s.r.w, full.h - s.r.y - s.r.h, s.r.x].map(function (n) { return n.toFixed(1) + 'px'; }).join(' ') + ')'; }
    function foot(s) { return phone ? 'none' : 'inset(-7px -7px ' + (s.r.big ? 0 : Math.max(0, panel.offsetHeight - parseFloat(panel.style.getPropertyValue('--strip')) - s.r.y - s.r.h)).toFixed(1) + 'px -7px)'; }
    svg.style.transformOrigin = '0 0';
    var runs = [svg.animate([{ transform: map(from) }, { transform: map(end) }], B), box.animate([{ clipPath: cut(from) }, { clipPath: cut(end) }], B),
      panel.animate([{ opacity: end.r.big ? 0 : 1 }, { opacity: end.r.big ? 1 : 0 }], { duration: end.r.big ? 260 : LONG, easing: 'ease', fill: 'both' }),
      /* the white behind the map ends where the map ends, so no second edge runs across the photos below */
      panel.animate([{ clipPath: foot(from) }, { clipPath: foot(end) }], B),
      dim.animate([{ opacity: end.r.big ? 0 : 1 }, { opacity: end.r.big ? 1 : 0 }], { duration: LONG, easing: 'ease', fill: 'both' })].slice(0, phone ? 3 : 5).concat(more ? more(from) : []), did = false;
    function done() { if (did || me !== moving) return; did = true; runs.forEach(function (a) { a.cancel(); }); then(); }
    runs[0].onfinish = done; setTimeout(done, LONG + 400);
  }
  function names(on) { box.classList.toggle('is-lbmove', !on); }
  /* The map grew as a bare picture and everything on it then snapped into place (Alex 2026-12-24: "the opening of the map is kind of a hard flash"). So the small map's
     names, signs and prices ride along at their own size while it grows, and glide to their new places once those are worked out. `s0`: how small the map starts */
  function ride(from) {
    var k = from.r.w / from.v[2], K = full.w / full[2], s0 = k / K, tx = from.r.x + (full[0] - from.v[0]) * k, ty = from.r.y + (full[1] - from.v[1]) * k, N = 12, how = { duration: LONG, easing: EASE, fill: 'both' }, runs = [], off = [];
    function at(n) { return 1 / (s0 + (1 - s0) * n / N); }
    function frames(f) { for (var n = 0, o = []; n <= N; n++) o.push(f(at(n))); return o; }
    [].forEach.call(svg.querySelectorAll('.isg-wnm text, g.isg-wb, text.isg-wl--zn, text.isg-wl--cn, text.isg-wl--co, text.isg-wdn, g.isg-wcn'), function (e) {
      if (e.closest('g.isg-wb, g.isg-wcn') !== (e.localName === 'g' ? e : null)) return;
      var q = e.getBBox(), m = e.transform.baseVal.consolidate(), t = m ? m.matrix : { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }, x = q.x + q.width / 2, y = q.y + q.height / 2;
      if (!q.width) return;
      x = [t.a * x + t.c * y + t.e, t.b * x + t.d * y + t.f]; y = x[1]; x = x[0];
      /* a name the large frame would cut (a phone's is narrower than its small map) fades out on the way instead */
      if (e.localName === 'text' && e.closest('.isg-wnm')) {
        var turned = Math.abs(t.b) > .02, hw = (turned ? Math.abs(t.a) * q.width + Math.abs(t.c) * q.height : q.width) / 2 * K, sx = (x - full[0]) * K;
        if (sx - hw < 0 || sx + hw > full.w) { off.push([x, y, q.width]); e.style.opacity = 0; runs.push(e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: 'ease', fill: 'both' })); }
      }
      runs.push(e.animate(frames(function (c) { return { transform: 'translate(' + x + 'px,' + y + 'px) scale(' + c + ') translate(' + -x + 'px,' + -y + 'px) matrix(' + [t.a, t.b, t.c, t.d, t.e, t.f].join(',') + ')' }; }), how));
    });
    /* each line ends where its name is */
    [].forEach.call(svg.querySelectorAll('.isg-wtie'), function (p) {
      var q = p.__isgtie, zr = by(); if (!q) return;
      if (off.some(function (n) { return Math.abs(n[0] - q.at[0]) < n[2] * .55 && Math.abs(n[1] - q.at[1]) < 12 / K; })) { p.style.opacity = 0; runs.push(p.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: 'ease', fill: 'both' })); }
      runs.push(p.animate(frames(function (c) { return { d: 'path("M' + q.l.map(function (e, i) { return i === q.end ? [q.at[0] + (e[0] - q.at[0]) * zr * c, q.at[1] + (e[1] - q.at[1]) * zr * c] : e; }).map(function (e) { return e[0].toFixed(2) + ' ' + e[1].toFixed(2); }).join('L') + '")' }; }), how));
    });
    /* prices lie over the map, not in it: each keeps to its own home */
    o.prices().forEach(function (s) {
      if (!s.g) return;
      var X = (s.h.p[0] - full[0]) * K, Y = (s.h.p[1] - full[1]) * K, off = [{ translate: (tx + X * s0 - X).toFixed(1) + 'px ' + (ty + Y * s0 - Y).toFixed(1) + 'px' }, { translate: '0px 0px' }];
      runs.push(s.g.animate(off, how), s.el.animate(off, how));
    });
    return riding = runs;
  }
  /* back on the small map: its names were taken off and put back in one go, so the style sheet's own fade never runs for them */
  function settle() {
    var me = ++moving; goal = null; svg.__isgHold = false;
    o.relay(function () {
      if (me !== moving) return;
      moving = 0; names(true); if (calm()) return;
      [].forEach.call(box.querySelectorAll('.isg-wnm, .isg-wdp, .isg-wdn, g.isg-wb, g.isg-wcn, text.isg-wl--zn, text.isg-wl--cn, text.isg-wl--co, .isg-whm'), function (e) { e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease' }); });
    });
  }
  /* On a computer the small map and the large one trade places the way the Lake Map and the Area Map do (Alex 2026-12-25: "what about lake to fullscreen", "ditto"):
     the open one fades to plain gray, the plain sheet alone grows or shrinks, the other fades in as it settles. Same times as map-switch.js. busy: the change under way */
  var FADE = 160, SHEET = 560, NEAR = 400, busy = null;
  function later(f, ms) { var b = busy; b.t.push(setTimeout(function () { if (busy === b) f(); }, ms)); }
  function run(e, f, o) { var a = e.animate(f, Object.assign({ fill: 'both', easing: 'ease' }, o)); busy.a.push(a); return a; }
  function spotOf(e) { var a = e.getBoundingClientRect(), r = row.getBoundingClientRect(); return { left: a.left - r.left + 'px', top: a.top - r.top + 'px', width: a.width + 'px', height: a.height + 'px' }; }
  function begin(at, z) { var e = document.createElement('div'); e.className = 'isg-lbsheet'; Object.assign(e.style, at, { right: 'auto', zIndex: z }); row.appendChild(e); busy = { t: [], a: [], sheet: e, next: null }; }
  function finishFade() { if (!busy) return; var b = busy; busy = null; b.t.forEach(clearTimeout); b.a.forEach(function (a) { a.cancel(); }); b.sheet.remove(); if (!open) dim.remove(); if (b.next && open) b.next(); }
  /* the page's own street map sits under the lake map: it must not show through while the lake map is faded out */
  function under() { return [].filter.call(hm.children, function (e) { return e !== box; }).map(function (e) { return run(e, [{ opacity: 0 }, { opacity: 0 }], { duration: 1 }); }); }
  function slideSheet(from, to) { Object.assign(busy.sheet.style, to); run(busy.sheet, [from, to], { duration: SHEET, easing: 'cubic-bezier(.45,.05,.1,1)' }); }
  function fadeOpen(lay) {
    var from = spotOf(box); begin(from, 86); row.appendChild(dim);
    run(busy.sheet, [{ opacity: 0 }, { opacity: 1 }], { duration: FADE }); run(dim, [{ opacity: 0 }, { opacity: 1 }], { duration: FADE + 120 });
    later(function () {
      under(); var hide = [box, panel].map(function (e) { return run(e, [{ opacity: 0 }, { opacity: 0 }], { duration: 1 }); });
      lay(); busy.sheet.style.zIndex = 84; slideSheet(from, spotOf(box)); stand();
      /* its names are worked out behind the sheet, so the map comes in whole */
      var since = Date.now(); later(function look() {
        if ((asked || !laid) && Date.now() - since < NEAR + 700) return later(look, 40);
        hide.forEach(function (a) { a.cancel(); }); [box, panel].forEach(function (e) { run(e, [{ opacity: 0 }, { opacity: 1 }], { duration: 420 }); });
        later(finishFade, Math.max(430, SHEET - (Date.now() - since) + 20));
      }, NEAR);
    }, FADE);
  }
  function fadeClose(home) {
    var from = spotOf(box); begin(from, 84); under();
    [box, panel].forEach(function (e) { run(e, [{ opacity: 1 }, { opacity: 0 }], { duration: FADE }); });
    later(function () {
      home(); put(); row.appendChild(dim); busy.sheet.style.zIndex = 86; busy.a.splice(0).forEach(function (a) { a.cancel(); });
      slideSheet(from, spotOf(box)); run(busy.sheet, [{ opacity: 1 }, { opacity: 0 }], { duration: 420, delay: NEAR }); run(dim, [{ opacity: 1 }, { opacity: 0 }], { duration: 340, delay: 380 });
      later(finishFade, NEAR + 440);
    }, FADE);
  }
  /* the large map stands: it can be used at once, while the places for its names are worked out */
  function stand() { if (o.homes) { o.homes.picked = null; o.homes.wide(true); } o.pin(false); moving = 0; goal = null; names(true); asked = laid = counted = null; sized = 0; show(full.slice()); }
  function grow() {
    if (open || moving || leaving || busy) return;
    if (!wide.matches && !window.isgMapBar) { isgBarFile(); if (!grow.wait) { grow.wait = setInterval(function () { if (window.isgMapBar || wide.matches) { clearInterval(grow.wait); grow.wait = 0; var f = grow.next || grow; grow.next = null; f(); } }, 60); setTimeout(function () { clearInterval(grow.wait); grow.wait = 0; }, 6000); } return; }
    if (hm.classList.contains('is-veil') || row.classList.contains('is-area')) return;
    phone = !wide.matches; isgNoPrompt(box);
    /* a phone's own pinch may have the small map zoomed: it starts from the whole view */
    if (phone) settleSmall();
    if (!phone && !calm()) return fadeOpen(lay);
    lay();
    if (calm()) { stand(); return; }
    o.pin(true);
    glideBox({ r: small.r, v: small.v }, { r: { x: 0, y: 0, w: full.w, h: full.h, big: 1 }, v: full }, stand, ride);
  }
  /* the map's place on the page keeps its plain ground while the map is away, or the listings map under it shows for a moment */
  function hold() { spot.textContent = ''; spot.style.cssText = 'position:absolute;background:#eee;overflow:hidden;left:' + box.offsetLeft + 'px;top:' + box.offsetTop + 'px;width:' + box.offsetWidth + 'px;height:' + box.offsetHeight + 'px;z-index:' + getComputedStyle(box).zIndex; }
  /* the frame, the page around it and the map's own view, all at once */
  function lay() {
    var b = box.getBoundingClientRect(), m = hm.getBoundingClientRect(), at;
    if (phone) { lift(); m = stage.getBoundingClientRect(); }
    at = room();
    small = { css: box.style.cssText, v: nums(), r: { x: b.left - m.left - at.x, y: b.top - m.top - at.y, w: b.width, h: b.height } };
    small.k = o.keep(); alone(at.alone);
    open = true; svg.__isgHold = true; svg.__isgBig = true;
    if (phone) { hold(); box.replaceWith(spot); stage.appendChild(box); document.documentElement.classList.add('isg-mapfs'); history.pushState({ isgMap: 1 }, ''); said = true; }
    else { controls(box); if (lists) lists.el.style.setProperty('--lc-room', at.h + 'px'); panel = side; row.appendChild(dim); row.appendChild(panel); hm.classList.add('is-lbig'); tabs.classList.add('is-over'); }
    box.classList.add('is-big'); seat(at);
    full = Object.assign(o.view(at.w, at.h), { w: at.w, h: at.h }); if (large && (large.w !== at.w || large.h !== at.h)) large = null;
    fit = b.width / at.w; write(full.slice()); o.wide(full); sizes(1);
    go.innerHTML = icon(SHRINK); go.setAttribute('aria-label', 'Close the large map'); go.title = 'Close'; box.classList.remove('is-in'); minus.disabled = true; plus.disabled = false;
    small.y = Math.abs(at.shift) > 2 ? [scrollY, scrollY + at.shift] : null;
    if (small.y) window.scrollBy({ top: at.shift, behavior: calm() ? 'auto' : 'smooth' });
  }
  /* a tapped lake's "View ..." button goes when the large map does, and on a tap elsewhere; a home's card (o.shut) goes with the map too (Alex 2026-12-25: "that button remains on the screen and it can't be dismissed") */
  function disarm() {
    [].forEach.call(box.querySelectorAll('a.is-arm'), function (a) { a.classList.remove('is-arm'); });
    [].forEach.call(box.querySelectorAll('.isg-wgo.is-on'), function (a) { a.classList.remove('is-on'); });
    if (window.ISG && ISG.water) ISG.water.__arm = null;
  }
  function put() {
    disarm(); o.shut(); if (o.homes) o.homes.wide(false); if (lists) { lists.el.remove(); lists = null; } open = false; fit = 1; svg.__isgBig = false; side.classList.remove('is-bare'); hm.classList.remove('is-lbig'); tabs.classList.remove('is-over'); box.classList.remove('is-big', 'is-in'); if (layer) { spot.replaceWith(box); clear(layer); layer = stage = bar = ground = null; face = 'lake'; flip++; document.documentElement.classList.remove('isg-mapfs'); } else { panel.remove(); dim.remove(); } unseat(); if (small.k) o.back(small.k); else o.fresh();
    write(small.v.slice()); sizes(1); go.innerHTML = icon(GROW); go.setAttribute('aria-label', 'Full screen'); go.title = 'Full screen'; settle();
  }
  /* closed from the Area Map: that map fades away over the page, whose own map is back in its place */
  function clear(l) {
    if (face !== 'area') return l.remove();
    function end() { if (!layer) svg.__isgArea.area.out(); l.remove(); } l.style.pointerEvents = 'none'; if (calm()) return end();
    fadeTo(l, 0, 260); setTimeout(end, 270);
  }
  function close(now) {
    if (busy) { if (now) { busy.next = null; finishFade(); } else { busy.next = close; return; } }
    clearTimeout(rest); earth.off(); o.drop(); asked = null; disarm(); o.shut();
    /* the step added for the phone's back button goes with the map */
    if (open && said) { said = false; history.back(); }
    if (!open || moving) { if (open && now) { moving++; o.pin(false); svg.getAnimations().concat(box.getAnimations(), panel.getAnimations(), dim.getAnimations(), riding).forEach(function (a) { a.cancel(); }); alone(false); if (small.y) window.scrollTo({ top: small.y[0], behavior: 'auto' }); put(); } return; }
    function home() { alone(false); /* the page goes back to where it was, unless the visitor has moved it since */
      if (small.y && Math.abs(scrollY - small.y[1]) < 4) window.scrollTo({ top: small.y[0], behavior: now || calm() ? 'auto' : 'smooth' }); }
    svg.__isgHold = true; goal = null;
    if (!phone && !now && !calm()) return fadeClose(home);
    names(false); home();
    if (now || calm() || face === 'area') return put();
    var was = cur.slice(); write(full.slice()); sizes(1);
    glideBox({ r: { x: 0, y: 0, w: full.w, h: full.h, big: 1 }, v: was }, { r: small.r, v: small.v }, put);
  }
  go.addEventListener('click', function () { if (open) close(); else grow(); });
  shut.addEventListener('click', function () { close(); go.focus({ preventScroll: true }); });
  plus.addEventListener('click', function () { zoom(1.7, .5, .5); }); minus.addEventListener('click', function () { zoom(1 / 1.7, .5, .5); }); back.addEventListener('click', function () { to(full.slice()); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open && !leaving) close(); });
  window.addEventListener('popstate', onBack);
  /* the two words above the map: Area Map puts this one away first, Lake Map closes it */
  document.addEventListener('click', function (e) {
    var t = open && e.target.closest && e.target.closest('.isg-wtabs button'); if (!t) return;
    if (t === tabs.querySelector('button') && !leaving) close();   /* Area Map: leave(), called by the switch */
  }, true);
  /* Area Map pressed while the large map is open: its picture has faded to plain gray (map-switch.js); the gray sheet eases to the height of the area map's own,
     which already lies under it, and the small map is laid out again only after that, out of sight, so nothing stutters */
  var leaving = null;
  function finish() { if (!leaving) return; var l = leaving; leaving = null; clearTimeout(l.t); l.home(); l.sheet.remove(); moving++; svg.getAnimations().concat(box.getAnimations(), panel.getAnimations(), riding).forEach(function (a) { a.cancel(); }); o.pin(false); put(); tabs.classList.add('is-over'); }
  function leave(fade, grow, then) {
    var l = leaving = { t: 0, sheet: document.createElement('div') }, from = Date.now(), was = small.y;
    /* the header comes back and the page returns to where it was, once, also when the visitor turns back at once */
    l.home = function () { l.home = function () {}; alone(false); if (was && (moving || Math.abs(scrollY - was[1]) < 4)) window.scrollTo({ top: was[0], behavior: calm() ? 'auto' : 'smooth' }); };
    clearTimeout(rest); earth.off(); o.drop(); asked = null; panel.classList.add('is-bare');
    (function go() {
      if (leaving !== l) return;
      /* still growing: it gets there first */
      if (moving || busy || Date.now() - from < fade) { l.t = setTimeout(go, moving || busy ? 30 : fade - (Date.now() - from)); return; }
      var strip = parseFloat(panel.style.getPropertyValue('--strip')), end = row.getBoundingClientRect().height - strip, how = { duration: grow, easing: 'cubic-bezier(.45,.05,.1,1)', fill: 'both' };
      l.home(); moving++; svg.__isgHold = true; goal = null; clearTimeout(rest);
      l.sheet.className = 'isg-lbsheet'; l.sheet.style.top = strip + 'px'; l.sheet.style.height = end + 'px'; row.appendChild(l.sheet); panel.remove(); then();
      if (calm()) return finish();
      l.sheet.animate([{ height: full.h + 'px' }, { height: end + 'px' }], how); dim.animate([{ opacity: 1 }, { opacity: 0 }], how);
      /* the area map underneath shows through as the sheet settles */
      l.sheet.animate([{ opacity: 1 }, { opacity: 0 }], { duration: grow * .28, delay: grow * .72, easing: 'ease', fill: 'both' });
      l.t = setTimeout(function () { l.sheet.remove(); dim.remove(); l.t = setTimeout(finish, 700); }, grow + 10);
    })();
  }
  svg.__isgLarge = { area: openArea, grow: function () { if (open || moving || busy) return false; grow(); return true; }, open: function () { return open ? parseFloat(panel.style.getPropertyValue('--strip')) + full.h : 0; }, leave: leave, finish: finish };
  var late = 0;
  window.addEventListener('resize', function () {
    if (!open || leaving) return;
    if (wide.matches === phone) return close(true);
    clearTimeout(late); late = setTimeout(function () { if (!open || moving) return; svg.__isgHold = true; earth.off(); box.style.cssText = small.css; alone(false); var at = room(); alone(at.alone); seat(at); fit *= full.w / at.w; full = Object.assign(o.view(at.w, at.h), { w: at.w, h: at.h }); write(full.slice()); o.wide(full); sizes(1); large = null; stand(); }, 160);
  });

  box.addEventListener('wheel', function (e) {
    if (e.target.closest('.isg-lc')) return;
    if (!open || e.ctrlKey && !e.deltaY) return;
    e.preventDefault(); if (moving) return;
    var b = svg.getBoundingClientRect(), d = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1);
    zoom(Math.exp(-Math.max(-240, Math.min(240, d)) * (e.ctrlKey ? .01 : .0022)), (e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height);
  }, { passive: false });
  isgWholeTap(box, function () { return !open; }, function () { grow(); });
  /* one finger or the mouse moves the map, two fingers zoom it; a press that moved is not a click on a lake or a price */
  var on = {}, was = null, dragged = false;
  function held() { return Object.keys(on).map(function (k) { return on[k]; }); }
  function grab() { var p = held(); was = p.length ? { v: (goal || cur).slice(), x: p.reduce(function (a, q) { return a + q[0]; }, 0) / p.length, y: p.reduce(function (a, q) { return a + q[1]; }, 0) / p.length, d: p[1] ? Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) || 1 : 0 } : null; }
  box.addEventListener('pointerdown', function (e) {
    if (!Object.keys(on).length) dragged = false;
    if (open && lists && lists.open() === 'filter' && !e.target.closest('.isg-lc')) lists.close();
    if (!open || moving || e.button > 0 || e.target.closest('button,.isg-lc')) return;
    on[e.pointerId] = [e.clientX, e.clientY]; grab();
  });
  window.addEventListener('pointermove', function (e) {
    if (!on[e.pointerId] || !was || !open) return;
    on[e.pointerId] = [e.clientX, e.clientY];
    var p = held(), x = p.reduce(function (a, q) { return a + q[0]; }, 0) / p.length, y = p.reduce(function (a, q) { return a + q[1]; }, 0) / p.length;
    if (!dragged && p.length < 2 && Math.hypot(x - was.x, y - was.y) < 5) return;
    dragged = true; box.classList.add('is-drag');
    var b = svg.getBoundingClientRect(), by = p[1] && was.d ? Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) / was.d : 1, w = Math.max(full[2] / 8, Math.min(full[2], was.v[2] / by)), h = w * full[3] / full[2];
    goal = null; show(clamp([was.v[0] + was.v[2] * (was.x - b.left) / b.width - w * (x - b.left) / b.width, was.v[1] + was.v[3] * (was.y - b.top) / b.height - h * (y - b.top) / b.height, w, h]));
  });
  /* the page opens a lake as the mouse button comes up (isg-water), before any click: heard first here, so the end of a drag never reaches it */
  ['pointerup', 'pointercancel'].forEach(function (n) { window.addEventListener(n, function (e) { if (!on[e.pointerId]) return; delete on[e.pointerId]; box.classList.remove('is-drag'); grab(); if (dragged) e.stopPropagation(); }, true); });
  box.addEventListener('dragstart', function (e) { if (open) e.preventDefault(); });
  box.addEventListener('click', function (e) {
    if (dragged) { dragged = false; e.preventDefault(); e.stopPropagation(); return; }
    if (open && !e.target.closest('a,button')) disarm();
    /* open ground on the small map opens the large one; a lake or a price keeps its own link */
    if (!open && !e.target.closest('a,button,[data-wb],.isg-wgo')) grow();
  }, true);
  /* the phones' own two-finger zoom stays out of the large map */
  hm.addEventListener('touchstart', function (e) { if (open && box.contains(e.target)) e.stopPropagation(); }, { capture: true, passive: true });
}
/* Reads a street address into parts, so Road and RD, or County Road G and Cty Rd G, are one. Copied from src/listing-dup/match.js; change both together. */
var isgAddr = (function () {
  var WORDS = { STREET: 'ST', AVENUE: 'AVE', ROAD: 'RD', DRIVE: 'DR', LANE: 'LN', COURT: 'CT', BOULEVARD: 'BLVD', PLACE: 'PL', TRAIL: 'TRL', CIRCLE: 'CIR', PARKWAY: 'PKWY',
    HIGHWAY: 'HWY', TERRACE: 'TER', NORTH: 'N', SOUTH: 'S', EAST: 'E', WEST: 'W', FIRST: '1ST', SECOND: '2ND', THIRD: '3RD', FOURTH: '4TH', FIFTH: '5TH', SIXTH: '6TH', SEVENTH: '7TH',
    EIGHTH: '8TH', NINTH: '9TH', TENTH: '10TH', SAINT: 'ST', MOUNT: 'MT', LK: 'LAKE', RIV: 'RIVER', STATE: 'HWY', STH: 'HWY', US: 'HWY', USH: 'HWY', CTH: 'COUNTY', CTY: 'COUNTY', CO: 'COUNTY', CR: 'COUNTY', AV: 'AVE', TR: 'TRL' };
  var TYPES = { ST: 1, AVE: 1, RD: 1, DR: 1, LN: 1, CT: 1, BLVD: 1, PL: 1, TRL: 1, CIR: 1, PKWY: 1, TER: 1, WAY: 1 }, DIR = { N: 1, S: 1, E: 1, W: 1, NE: 1, NW: 1, SE: 1, SW: 1 };
  var NONE = { TBD: 1, XXX: 1, XXXX: 1, XX: 1, ON: 1, OFF: 1, '0': 1, '00': 1, '000': 1, LT: 1 };
  return function (s) {
    var t = String(s || '').toUpperCase().replace(/#/g, ' UNIT ').replace(/[^A-Z0-9 ]+/g, ' ').split(' ').filter(Boolean).map(function (w) { return WORDS[w] || w; });
    var o = { num: '', dir: [], type: '', unit: '', lot: '', name: '' }, rest = [], i, w, m;
    for (i = 0; i < t.length; i++) {
      w = t[i];
      if (/^(UNIT|APT|SUITE|STE|LOT|LT|LOTS)$/.test(w) && t[i + 1]) { o[/^L/.test(w) ? 'lot' : 'unit'] = t[++i]; continue; }
      if (!rest.length && !o.num && (m = w.match(/^([NSEW]?)([0-9]+)([A-Z]?)$/)) && Number(m[2]) && t.length > 1) { o.num = m[2] + m[3]; if (m[1]) o.dir.push(m[1]); continue; }
      if (NONE[w]) continue;
      if (DIR[w] && !(rest.length && rest[rest.length - 1] === 'COUNTY')) { o.dir.push(w); continue; }
      if (w === rest[rest.length - 1]) continue; /* STATE HWY and US HWY are both HWY now */
      rest.push(w);
    }
    /* COUNTY HWY A, COUNTY RD A and CTH A are one road */
    if (rest[0] === 'COUNTY') rest = rest.filter(function (x, n) { return n === 0 || (x !== 'HWY' && x !== 'RD'); });
    else if (rest[0] === 'HWY') rest = rest.filter(function (x) { return x !== 'RD'; });
    if (rest.length > 1 && TYPES[rest[rest.length - 1]]) o.type = rest.pop();
    o.name = rest.join(' ');
    return o;
  };
})();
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
/* Homes for sale on a lake page's map (Alex 2026-12-23): each listing's price stands beside its spot, joined to it by a short line, and
   opens the listing. The listings are the page's own live feed, shown as the MLS sends them; nothing is stored.
   Solid blue is for sale, white is under contract; the card says the status in words. */
function isgLakeHomes(svg, map, wtm) {
  var NS = 'http://www.w3.org/2000/svg', box = svg.parentNode, me = { list: [], at: [] }, layer = null, card = null, off = 0;
  function money(n) { return n >= 999500 ? '$' + String(Math.round(n / 1e4) / 100) + 'M' : '$' + Math.round(n / 1000) + 'K'; }
  /* the homes and the filters are the shared ones (src/list-controls): the small map always shows what is for sale, the large one what its filters let through */
  var cond = null, every = [], base = [], shown = false;
  function read() { if (!cond && window.ISG && ISG.place) cond = ISG.place.cond; if (cond && !me.store) { me.store = isgHomeStore(cond); me.store.changed = function () { if (shown) { pickOut(); if (me.changed) me.changed(); } }; } return cond; }
  function feed() {
    if (!read()) return null;
    var F = window.__afFeedCache = window.__afFeedCache || {}, key = 'all-listing' + JSON.stringify(cond);
    if (!F[key]) F[key] = fetch('/wp-admin/admin-ajax.php?action=lofty_idx_api&path=' + encodeURIComponent('/search/realTimeListings') + '&condition=' + encodeURIComponent(JSON.stringify(cond)) +
      '&pageSize=100&page=1&currPage=1&listingSort=RELEVANCE&listingType=all-listing&timezone=GMT-0500', { credentials: 'same-origin' }).then(function (r) { return r.json(); });
    return F[key];
  }
  function spots(L) {
    var pj = map.pj, one = {}, agree = function (p, q) { return (!p.type || !q.type || p.type === q.type) && (!p.dir.length || !q.dir.length || p.dir.some(function (d) { return q.dir.indexOf(d) >= 0; })); };
    return L.filter(function (l) { return +l.latitude && +l.longitude; }).map(function (l) {
      var p = wtm(+l.latitude, +l.longitude), n = +(l.__sold && +l.soldPrice > 0 ? l.soldPrice : l.price);
      return { l: l, n: n, sold: !!l.__sold, p: [(p[0] - pj[0]) * pj[2], (pj[1] - p[1]) * pj[2]], text: (l.__sold ? 'Sold ' : '') + money(n), held: !l.__sold && /contingent|pending|contract|bump/i.test(l.listingStatus || '') };
    }).filter(function (h) {
      if (!(h.n > 0)) return false;
      /* one home entered twice (as a house and as a business, say) stands once, and its card shows both listings */
      var l = h.l, a = h.addr = isgAddr(l.streetAddress), k = a.num && a.name ? [a.num, a.name, a.unit, a.lot, h.n, h.held, h.sold].join('|') : '', same = k ? one[k] = one[k] || [] : [];
      var f = same.filter(function (o) { return agree(a, o.addr) && Math.abs(l.latitude - o.l.latitude) < .0006 && Math.abs(l.longitude - o.l.longitude) < .0009; })[0];
      if (f) { f.all.push(l); return false; }
      h.all = [l]; same.push(h);
      return true;
    });
  }
  me.ready = new Promise(function (done) {
    (function look(n) { var f = feed(); if (f) return done(f); if (!n) return done(null); setTimeout(function () { look(n - 1); }, 100); })(50);
  }).then(function (j) {
    return me.list = base = spots((j && j.data && j.data.listings || []).filter(function (l) { return +l.price > 0 && !/sold|closed/i.test(l.listingStatus || ''); }));
  }).catch(function () { return []; });
  /* the homes the filters leave; the ones the small map has stay the same ones, so their prices need not be drawn again */
  function pickOut() {
    if (!every.length) every = base.concat(spots(me.store.all.filter(function (l) { return !base.some(function (h) { return h.all.some(function (o) { return o.id === l.id; }); }); })));
    me.list = every.filter(function (h) { return h.all.some(me.store.pass); }); if (!me.list.length) me.at = [];
  }
  /* true: the large map, with its filters as they were left; false: the small map again */
  me.wide = function (on) {
    shown = on; if (!on) { me.list = base; return; }
    if (read() && me.store.ready) pickOut();
  };

  /* A price stands on open land near its home: clear of every other price, off the lake and the roads as far as it can. o.taken holds what may not be covered.
     Two lines never cross, and a line stays off the lake, so a price sits on its own home's side (Alex 2026-12-23: "Why the crisscross?"). */
  me.seat = function (px, W, H, o) {
    var seen = me.list.map(function (h) { return { h: h, a: px(h.p) }; }).filter(function (s) { return s.a[0] > 4 && s.a[0] < W - 4 && s.a[1] > 4 && s.a[1] < H - 4; });
    var size = W < 600 ? 11 : 12, tall = W < 600 ? 19 : 21, NONE = 400;
    me.missing = me.list.length - seen.length;
    function hit(r, q, gap) { return r[0] < q[2] + gap && r[2] > q[0] - gap && r[1] < q[3] + gap && r[3] > q[1] - gap; }
    function side(a, b, c) { return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); }
    function meet(a, b, c, d) { return side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0; }
    function over(a, b, r) {
      var x0 = r[0] - 2, y0 = r[1] - 2, x1 = r[2] + 2, y1 = r[3] + 2;
      return [a, b].some(function (p) { return p[0] > x0 && p[0] < x1 && p[1] > y0 && p[1] < y1; }) || meet(a, b, [x0, y0], [x1, y1]) || meet(a, b, [x1, y0], [x0, y1]);
    }
    function near(a, b, p) { var dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(a[0] + dx * t - p[0], a[1] + dy * t - p[1]); }
    function clash(p, q) { return hit(p.r, q.r, 4) || over(q.a, q.e, p.r) || over(p.a, p.e, q.r) || meet(p.a, p.e, q.a, q.e); }
    /* every place a price could stand, the best few in each direction */
    /* a home picked in the list (Alex 2026-12-25: "position the card center in the map area on screen with the point for the property directly below"): its card
       stands over its point, so its price goes straight under the point, before every other price */
    var pick = shown && seen.filter(function (s) { return s.h === me.picked; })[0];
    if (pick) {
      var pw = Math.round(pick.h.text.length * size * .6 + 13), py = pick.a[1] + 9;
      pick.at = { h: pick.h, a: pick.a, e: [pick.a[0], py], r: [pick.a[0] - pw / 2, py, pick.a[0] + pw / 2, py + tall], w: pw, t: tall, size: size, close: o.close, score: 0 }; pick.fix = true;
    }
    /* on the large map a price that still stands well keeps its place */
    (o.stay || []).forEach(function (q) { seen.forEach(function (s) { if (s.h === q.h && !s.fix && !(pick && clash(q, pick.at))) { s.at = q; s.fix = true; } }); });
    seen.forEach(function (s) {
      if (s.fix) return;
      var w = Math.round(s.h.text.length * size * .6 + 13);
      s.can = [];
      for (var k = 0; k < 24; k++) {
        var dx = Math.cos(k * Math.PI / 12), dy = Math.sin(k * Math.PI / 12), reach = Math.min(w / 2 / Math.max(1e-6, Math.abs(dx)), tall / 2 / Math.max(1e-6, Math.abs(dy))), some = [];
        /* zoomed in there is room to stand right at the home, with no line, and a price may cover a little water before it goes far (Alex 2026-12-24: "If we don't need the lines when zoomed in then let's not keep lines") */
        for (var far = o.close ? 4 : 9; far <= 84; far += 5) {
          var x = s.a[0] + dx * (far + reach), y = s.a[1] + dy * (far + reach), r = [x - w / 2, y - tall / 2, x + w / 2, y + tall / 2], edge = [s.a[0] + dx * far, s.a[1] + dy * far];
          if (r[0] < 5 || r[2] > W - 5 || r[1] < 5 || r[3] > H - 5) continue;
          if (seen.some(function (t) { return t !== s && (hit(r, [t.a[0], t.a[1], t.a[0], t.a[1]], 5) || Math.hypot(t.a[0] - s.a[0], t.a[1] - s.a[1]) > 9 && near(s.a, edge, t.a) < 6); })) continue;
          if (o.taken.some(function (t) { return hit(r, t, 3); })) continue;
          var wet = 0, sea = 0;
          for (var i = 0; i <= 4; i++) for (var j = 0; j <= 2; j++) { var X = r[0] - 2 + (w + 4) * i / 4, Y = r[1] - 2 + (tall + 4) * j / 2; wet += o.own(X, Y) ? 5 : o.wet(X, Y) ? 2.5 : 0; }
          for (i = 1; i <= 8; i++) if (o.own(s.a[0] + dx * far * i / 8, s.a[1] + dy * far * i / 8)) sea++;
          some.push({ h: s.h, a: s.a, e: edge, r: r, w: w, t: tall, size: size, close: o.close, score: far + wet * (o.close ? 1.5 : 6) + sea * far / 2 + (o.paved && o.paved(x, y, w, tall, 1) < 1 ? 14 : 0) + (o.shy ? 2 * Math.max(0, 26 - o.shy(x, y, w, tall, 26)) : 0) });
        }
        s.can = s.can.concat(some.sort(function (a, b) { return a.score - b.score; }).slice(0, seen.length > 30 ? 3 : 8));
      }
      s.can.sort(function (a, b) { return a.score - b.score; });
    });
    /* the most crowded homes choose first */
    seen.forEach(function (s) { s.n = seen.filter(function (t) { return Math.hypot(t.a[0] - s.a[0], t.a[1] - s.a[1]) < 60; }).length; });
    seen.sort(function (a, b) { return b.n - a.n || a.a[1] - b.a[1]; });
    function free(s, but) { for (var i = 0; i < s.can.length; i++) if (!seen.some(function (t) { return t !== s && t !== but && t.at && clash(s.can[i], t.at); })) return s.can[i]; return null; }
    function cost(s) { return s.at ? s.at.score : NONE; }
    seen.forEach(function (s) { if (!s.fix) s.at = free(s); });
    /* then each may move a neighbor along when the two do better together */
    for (var turn = 0, moved = true; moved && turn < 4; turn++) {
      moved = false;
      seen.forEach(function (s) {
        if (s.fix) return;
        for (var i = 0; i < s.can.length && s.can[i].score < cost(s) - 1; i++) {
          var c = s.can[i], foes = seen.filter(function (t) { return t !== s && t.at && clash(c, t.at); });
          if (foes.length > 1 || foes[0] && foes[0].fix) continue;
          var f = foes[0], was = s.at, old = f && f.at, before = cost(s) + (f ? cost(f) : 0);
          s.at = c;
          if (f) { f.at = null; f.at = free(f); }
          if (cost(s) + (f ? cost(f) : 0) < before - 1) { moved = true; break; }
          s.at = was; if (f) f.at = old;
        }
      });
    }
    /* no room for a price: the home keeps its dot, which opens the same card */
    me.at = seen.map(function (s) { return s.at || { h: s.h, a: s.a, e: s.a, r: [s.a[0] - 7, s.a[1] - 7, s.a[0] + 7, s.a[1] + 7], w: 14, t: 14, dot: true }; });
    return me.at;
  };

  function el(tag, cls, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; }
  /* a card too tall for the room it has gets a shorter photo */
  function trim(c, room) { var p = c.querySelector('.isg-mc__photo'), over = c.offsetHeight - room; if (p && over > 0) p.style.setProperty('height', Math.max(36, p.offsetHeight - over) + 'px', 'important'); }
  /* how tall this home's card will stand, in at most this much room */
  me.broad = function (l, room) { me.tall(l, room); return me.tall.wide || 0; };
  me.tall = function (l, room) {
    var h = me.list.filter(function (q) { return q.all.some(function (o) { return o.id === l.id; }); })[0]; if (!h || !window.ISG || !ISG.popCard) return 0;
    var c = el('div', 'isg-whc is-touch isg-fading', document.body), n; c.style.visibility = 'hidden'; c.style.left = c.style.top = 0; c.innerHTML = ISG.popCard(h.all); trim(c, room); n = c.offsetHeight; me.tall.wide = c.offsetWidth; c.remove(); return n;
  };
  function shut() { clearTimeout(off); if (card) { card.remove(); card = null; } [].forEach.call(layer ? layer.querySelectorAll('.is-on') : [], function (a) { a.classList.remove('is-on'); }); }
  me.shut = shut;
  /* spot: the home was picked in the list, { x, y, room }: x is the middle of the clear part of the map, y where the home's point stands on the screen, room how tall the card may be; the card goes centered at x, over the point */
  function open(a, s, touch, spot) {
    if (!window.ISG || !ISG.popCard) return;
    shut(); a.classList.add('is-on');
    /* on a phone the large map covers the whole screen (lake-big.js), and the card lies over it (Alex 2026-12-25: "no card comes up"; it opened behind the map) */
    var full = a.closest('.isg-lbfs');
    card = el('div', 'isg-whc' + (touch ? ' is-touch' : '') + (full ? ' is-over' : ''), document.body); card.innerHTML = ISG.popCard(s.h.all);
    if (spot) trim(card, spot.room);
    var b = a.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight, head = document.querySelector('.sp-header'), low = me.floor && shown ? me.floor() : innerHeight, top = full ? layer.getBoundingClientRect().top : head && /fixed|sticky/.test(getComputedStyle(head).position) ? Math.max(0, head.getBoundingClientRect().bottom) : 0;
    var x = Math.max(8, Math.min(document.documentElement.clientWidth - w - 8, b.left + b.width / 2 - w / 2)), up = b.top - h - 10, down = b.bottom + 10;
    var y = up >= top + 4 ? up : down + h <= low - 4 ? down : null;
    /* no room above or below: beside the price */
    if (y === null) { y = Math.max(top + 4, Math.min(low - h - 4, b.top + b.height / 2 - h / 2)); x = b.left > w + 18 ? b.left - w - 10 : Math.min(document.documentElement.clientWidth - w - 8, b.right + 10); }
    if (spot) { x = Math.max(8, Math.min(document.documentElement.clientWidth - w - 8, spot.x - w / 2)); y = Math.min(spot.y, b.top) - me.gap - h; }
    card.style.left = x + scrollX + 'px'; card.style.top = y + scrollY + 'px';
    card.addEventListener('mouseenter', function () { clearTimeout(off); }); card.addEventListener('mouseleave', shut);
  }
  /* a home picked in the list: its card opens at its price */
  me.show = function (l, room, mid) { var s = me.at.filter(function (q) { return q.el && q.h.all.some(function (o) { return o.id === l.id; }); })[0]; if (!s) return;
    var m = svg.getScreenCTM(), y = s.h.p[1] * m.d + m.f; open(s.el, s, true, { x: mid === undefined ? s.h.p[0] * m.a + m.e : mid, y: y, room: room || 1e4 }); };
  me.gap = 12;
  /* soft: on the large map a price that has not moved is left as it is, the others fade in and out where they stand */
  var out = [], drawn = [];
  me.draw = function (soft) {
    soft = (soft === true || me.soft) && box.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!layer) {
      layer = el('div', 'isg-whm', box); if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
      document.addEventListener('pointerdown', function (e) { if (card && !card.contains(e.target) && !layer.contains(e.target)) shut(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });
      window.addEventListener('resize', shut);
    }
    var ties = layer.querySelector('svg'), was = soft ? drawn : [], left = was.slice();
    if (!soft) { shut(); layer.textContent = ''; out = []; ties = document.createElementNS(NS, 'svg'); layer.appendChild(ties); }
    function shape(s) { return [s.dot ? 1 : 0, s.w, lined(s) ? 1 : 0].concat([s.r[0] - s.a[0], s.r[1] - s.a[1], s.e[0] - s.a[0], s.e[1] - s.a[1]].map(function (n) { return Math.round(n); })).join(); }
    function lined(s) { return !s.dot && Math.hypot(s.e[0] - s.a[0], s.e[1] - s.a[1]) >= (s.close ? 15 : 6); }
    function fade(q, on) { [q.g, q.el].forEach(function (e) { var a = e.animate([{ opacity: on ? 0 : 1 }, { opacity: on ? 1 : 0 }], { duration: on ? 260 : 200, easing: 'ease', fill: on ? 'none' : 'forwards' }); if (!on) a.onfinish = function () { e.remove(); out = out.filter(function (o) { return o !== q; }); }; }); }
    var fresh = [];
    me.at.forEach(function (s) {
      var b = was.filter(function (q) { return q.h === s.h; })[0], key = shape(s);
      if (b && b.key === key) { s.g = b.g; s.el = b.el; left.splice(left.indexOf(b), 1); fresh.push({ h: s.h, key: key, g: s.g, el: s.el, s: s }); return; }
      var g = s.g = document.createElementNS(NS, 'g'), a = s.el = el('a', 'isg-whp isg-bub' + (s.h.held ? ' is-held' : s.h.sold ? ' is-sold' : '') + (s.dot ? ' is-dot' : ''), layer), tap = false;
      if (!s.dot) g.innerHTML = (!lined(s) ? '' : '<path d="M0 0L' + (s.e[0] - s.a[0]).toFixed(1) + ' ' + (s.e[1] - s.a[1]).toFixed(1) + '"/>') + '<circle r="3.5"/>';
      if (s.h.held || s.h.sold) g.setAttribute('class', s.h.held ? 'is-held' : 'is-sold');
      ties.appendChild(g);
      a.href = s.h.l.detailUrl || (s.h.sold ? '/sold-listing/detail/' : '/listing-detail/') + s.h.l.id + '/';
      a.setAttribute('aria-label', s.h.text + ', ' + (s.h.l.streetAddress || '') + ', ' + (s.h.l.listingStatus || '') + (s.h.all.length > 1 ? ', ' + s.h.all.length + ' listings' : ''));
      if (!s.dot) { a.textContent = s.h.text; a.style.fontSize = s.size + 'px'; }
      a.style.width = s.w + 'px'; a.style.height = a.style.lineHeight = s.t + 'px';
      a.addEventListener('pointerdown', function (e) { tap = e.pointerType !== 'mouse'; });
      a.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') open(a, s); });
      a.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { clearTimeout(off); off = setTimeout(shut, 300); } });
      a.addEventListener('focus', function () { if (!tap) open(a, s); });
      /* a finger sees the card first, and the card opens the listing */
      a.addEventListener('click', function (e) { if (tap || s.h.all.length > 1) { e.preventDefault(); if (!(tap && me.press && me.press(s.h.l))) open(a, s, true); } });
      var q = { h: s.h, key: key, g: g, el: a, s: s }; fresh.push(q); if (soft) fade(q, true);
    });
    left.forEach(function (q) { q.el.style.pointerEvents = 'none'; if (q.el.classList.contains('is-on')) shut(); out.push(Object.assign({}, q.s, { g: q.g, el: q.el })); fade(out[out.length - 1], false); });
    drawn = fresh;
    me.move();
  };
  /* a zoom or a new crop carries the prices along at their own size */
  me.move = function () {
    var m = svg.getScreenCTM(), b = box.getBoundingClientRect();
    if (!m || !layer) return;
    me.at.concat(out).forEach(function (s) {
      if (!s.g) return;   /* placed but not drawn yet: the map moved while it was still being laid out */
      var x = s.h.p[0] * m.a + m.e - b.left, y = s.h.p[1] * m.d + m.f - b.top, dx = (s.r[0] + s.r[2]) / 2 - s.a[0], dy = (s.r[1] + s.r[3]) / 2 - s.a[1];
      var past = x < 0 || y < 0 || x > b.width || y > b.height;
      s.g.style.display = s.el.style.display = past ? 'none' : '';
      s.g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')');
      s.el.style.transform = 'translate(' + (x + dx - s.w / 2).toFixed(1) + 'px,' + (y + dy - s.t / 2).toFixed(1) + 'px)';
    });
  };
  /* while the map grows the prices are carried by the large map's own glide (lake-big.js), from the places they have in the finished frame */
  var pinned = false;
  me.pin = function (on) { if (on) me.move(); pinned = on; };
  new MutationObserver(function () { shut(); if (!pinned) me.move(); }).observe(svg, { attributes: true, attributeFilter: ['viewBox', 'preserveAspectRatio'] });
  return me;
}
/* The second view of a lake page's map: the Area Map (drive times, schools, stores), the same one subdivision pages have. */
function isgLakeArea(svg, map, wtm) {
  /* metres back to latitude and longitude, by closing in on the answer */
  function unwtm(x, y) {
    for (var i = 0, a = 45.5, o = -90; i < 6; i++) { var p = wtm(a, o); a += (y - p[1]) / 111150; o += (x - p[0]) / (111320 * Math.cos(a * Math.PI / 180)); }
    return [a, o];
  }
  var hm = svg.closest('.isg-heromap'), tabs = document.querySelector('.isg-wtabs'), on = tabs && tabs.querySelectorAll('button');
  if (!hm || !on || on.length < 2 || !hm.closest('.cbl__row')) return;
  var st = document.createElement('style'); st.id = 'isg-area-css'; st.textContent = AREACSS; document.head.appendChild(st);
  on[1].textContent = 'Area map';
  /* the middle of the largest lake on the page */
  var d = map.mb.map(function (m) { return m[3]; }).sort(function (a, b) { return b.length - a.length; })[0], big = isgRings(d).sort(function (a, b) { return b.length - a.length; })[0];
  var x = big.map(function (p) { return p[0]; }), y = big.map(function (p) { return p[1]; }), c = isgMiddle(big, Math.min.apply(0, x), Math.min.apply(0, y), Math.max.apply(0, x), Math.max.apply(0, y));
  var at = unwtm(map.pj[0] + c[0] / map.pj[2], map.pj[1] - c[1] / map.pj[2]);
  var name = (document.querySelector('h1.cb-title') || {}).textContent || map.mb[0][0];
  svg.__isgArea = isgMapSwitch({ hm: hm, row: hm.closest('.cbl__row'), tabs: tabs, on: on, face: svg.parentNode, large: function () { return svg.__isgLarge; }, ground: '#eee', title: name.trim(),
    /* a phone: the Area Map is always full screen, inside the lake map's own (lake-big.js) */
    full: function () { return !!svg.__isgLarge && svg.__isgLarge.area(); }, page: function () { return !!svg.__isgLarge && svg.__isgLarge.grow(); }, area: { name: name.trim(), box: [0, 0, 0, 0], at: at, k: [1, 1], water: water() } });
  /* what the Area Map needs to know of the lake itself: how far it reaches, so it is never cut by the frame, and for a very large one its true shape and its neighbors',
     since the background map's own water is a rough, angular outline from that far out (Alex 2026-12-25, on the Chippewa Flowage) */
  function water() {
    function far(p) { var q = unwtm(map.pj[0] + p[0] / map.pj[2], map.pj[1] - p[1] / map.pj[2]); return [+q[1].toFixed(5), +q[0].toFixed(5)]; }
    var all = [].concat.apply([], map.mb.map(function (m) { return [].concat.apply([], isgRings(m[3])); })), x = all.map(function (p) { return p[0]; }), y = all.map(function (p) { return p[1]; });
    var a = far([Math.min.apply(0, x), Math.max.apply(0, y)]), b = far([Math.max.apply(0, x), Math.min.apply(0, y)]);
    return { box: [a, b], names: map.mb.map(function (m) { return m[0]; }), shape: function () {
      var w = svg.__isgWater; if (!w) return null;
      function shut(r) { var o = r.map(far); o.push(o[0]); return o; }
      /* from this far out a pond or an island is a speck: small ponds are marked 's' and wait for a closer view, islands under .08 sq km (two pixels) are left out */
      function km(r) { return isgSize(r) / 2e6 / map.pj[2] / map.pj[2]; }
      function fill(own) { return function (rs) {
        var gs = isgNest(rs).map(function (g) { return g.filter(function (r, i) { return !i || km(r) > .08; }); }), all = gs.reduce(function (n, g) { return n + km(g[0]); }, 0);
        return { type: 'Feature', properties: { k: own || all > .4 ? 'w' : 's' }, geometry: { type: 'MultiPolygon', coordinates: gs.map(function (g) { return g.map(shut); }) } };
      }; }
      var W = w.size[0], H = w.size[1];
      return { type: 'FeatureCollection', features: [{ type: 'Feature', properties: { k: 'g' }, geometry: { type: 'Polygon', coordinates: [shut([[0, 0], [W, 0], [W, H], [0, H]])] } }]
        .concat(w.others.map(fill(false)), w.lakes.map(fill(true)), { type: 'Feature', properties: { k: 'r' }, geometry: { type: 'MultiLineString', coordinates: [].concat.apply([], w.rivers).map(function (r) { return r.map(far); }) } }) };
    } };
  }
}
/* rings to polygons: a ring inside an odd number of others is a hole (an island) in the smallest of them */
function isgSize(r) { for (var i = 0, a = 0; i < r.length; i++) { var u = r[i], v = r[(i + 1) % r.length]; a += u[0] * v[1] - v[0] * u[1]; } return Math.abs(a); }
function isgNest(rs) {
  function within(p, r) { for (var i = 0, j = r.length - 1, c = false; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; }
  var l = rs.filter(function (r) { return r.length > 2; }).map(function (r) { return { r: r, n: isgSize(r) }; }).sort(function (a, b) { return b.n - a.n; }), out = [];
  l.forEach(function (q, i) {
    var over = l.slice(0, i).filter(function (o) { return within(q.r[0], o.r); });
    if (over.length % 2) { var home = over[over.length - 1]; if (home.g) home.g.push(q.r); } else out.push(q.g = [q.r]);
  });
  return out;
}
function isgRings(d) {
  return d.split('M').slice(1).map(function (t) {
    var n = t.replace(/[lz]/g, ' ').replace(/-/g, ' -').trim().split(/[ ,]+/).map(Number), x = 0, y = 0, o = [];
    for (var i = 0; i + 1 < n.length; i += 2) { x += n[i]; y += n[i + 1]; o.push([x, y]); }
    return o;
  });
}
/* the spot farthest from any shore: always on the water, whatever the lake's shape */
function isgMiddle(r, x0, y0, x1, y1) {
  var best = null;
  for (var i = 1; i < 24; i++) for (var j = 1; j < 24; j++) {
    var x = x0 + (x1 - x0) * i / 24, y = y0 + (y1 - y0) * j / 24, c = false, m = 1e9;
    for (var a = 0, b = r.length - 1; a < r.length; b = a++) { if ((r[a][1] > y) !== (r[b][1] > y) && x < (r[b][0] - r[a][0]) * (y - r[a][1]) / (r[b][1] - r[a][1]) + r[a][0]) c = !c; m = Math.min(m, Math.hypot(r[a][0] - x, r[a][1] - y)); }
    if (c && (!best || m > best[2])) best = [x, y, m];
  }
  return best || [(x0 + x1) / 2, (y0 + y1) / 2];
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
/* THE AREA MAP FULL SCREEN, on a phone, over whatever page it belongs to: the shared top bar, then the map, its names and its cards. Used by the switch below and by
   listing pages (src/listing-more/area.js). o: title; bar what else the top bar gets (the map names); gone() the screen has closed and the map is free again.
   open(then): then() runs once it stands. Back, Escape, the X and a turn to computer width all close it */
function isgAreaScreen(area, o) {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, layer = null, said = false, tries = 0, me = {};
  me.on = function () { return !!layer; };
  me.open = function (then) {
    if (layer || tries) return; if (window.isgMapBar) return build(then); isgBarFile(); tries = 100;
    (function wait() { if (window.isgMapBar) { tries = 0; return build(then); } if (--tries) setTimeout(wait, 60); else if (o.gone) o.gone(); })();
  };
  function build(then) {
    layer = document.createElement('div'); layer.className = 'isg-sec isg-areafull'; layer.setAttribute('role', 'dialog'); layer.setAttribute('aria-label', 'Area map of ' + o.title);
    document.body.appendChild(layer); var stage = document.createElement('div'); stage.className = 'isg-areafull__map';
    var bar = window.isgMapBar(layer, Object.assign({ title: o.title, reset: area.reset, close: function () { me.shut(); } }, o.bar));
    layer.appendChild(stage); document.documentElement.classList.add('isg-mapfs'); history.pushState({ isgMap: 1 }, ''); said = true;
    layer.addEventListener('touchmove', function (e) { if (e.cancelable && !e.target.closest('.isg-areafs')) e.preventDefault(); }, { passive: false });
    area.into(stage, function (b) { bar.moved(b); }); if (then) then(); if (!calm) layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease' });
    /* a second tap, or the finger that opened it, never presses something in the map that has just come up */
    if (o.guard) { var g = document.createElement('div'); g.className = 'isg-areaguard'; layer.appendChild(g); setTimeout(function () { g.remove(); }, 450); }
  }
  me.shut = function () {
    if (!layer) return; var l = layer; layer = null; if (said) { said = false; history.back(); }
    document.documentElement.classList.remove('isg-mapfs'); l.style.pointerEvents = 'none'; function end() { if (!layer) { area.out(); if (o.gone) o.gone(); } l.remove(); }
    if (calm) return end(); l.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease', fill: 'both' }); setTimeout(end, 270);
  };
  window.addEventListener('popstate', function () { if (layer) { said = false; me.shut(); } }); matchMedia('(min-width: 992px)').addEventListener('change', function () { me.shut(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') me.shut(); });
  return me;
}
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
    else { e.stopImmediatePropagation(); if (!o.full || !o.full()) screen.open(); }
  }, true);
  on[0].addEventListener('click', function () { area.close(); });
  /* the Area Map in a full screen of its own */
  var screen = isgAreaScreen(area, { title: o.title, bar: { cur: 'area', modes: [['page', on[0].textContent.trim()], ['area', on[1].textContent.trim()]], go: function (k) { if (k === 'page') { screen.shut(); if (o.page) onward(); } } } });
  /* on to the page's own map, full screen too: once this one's step back is done, or that step would close the new one; the map may still be getting ready */
  function onward() {
    var n = 0, off = false; function go() { if (off) return; off = true; window.removeEventListener('popstate', go); setTimeout(look, 0); }
    function look() { if (screen.on() || big.matches || o.page() || n++ > 40) return; setTimeout(look, 100); }
    window.addEventListener('popstate', go); setTimeout(go, 350);
  }
  slide(); if (window.ResizeObserver) new ResizeObserver(slide).observe(tabs);
  me.slide = slide; me.mark = mark; me.area = area; return me;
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
/* What a page may add to d, all optional (listing pages, src/listing-more/area.js, use them): home [lng, lat] in place of box, at and k; gl() the map library when the page
   has another copy of its own; style the background map; say the words a screen reader hears for the place; wi false outside Wisconsin, whose schools these are; district the
   words shown when the state's school list has nothing; island a home that is reached by ferry; keep a place found with the search box stays in Drive Times for the visit; route the color of the drives and the picked dot (amber when left out).
   Such a page has no map of its own under this one, so there it stands in the page: dock(parent) on a computer, rest(slot, open) on a phone */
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
  var c = d.home ? null : [(d.box[0] + d.box[2]) / 2, (d.box[1] + d.box[3]) / 2], home = d.home || [d.at[1] + c[0] / d.k[0], d.at[0] - c[1] / d.k[1]], cos = Math.cos(home[1] * Math.PI / 180);
  var token = window.ISG_MAP_TOKEN || (window.ISG && ISG.MAP_TOKEN) || (window.mapboxgl && mapboxgl.accessToken);
  function GL() { return d.gl ? d.gl() : window.mapboxgl; }
  var say = d.say || d.name, docked = false, resting = null;
  var row = hm.closest('.cbl__row') || hm.parentNode, calmMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var maps = {}, map = null, el = null, wide = false, now = -1, mode = '', turn = 0, shown = [], keys = [], ui = null;
  function mk(tag, cls, parent, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; }
  function choices(bar) {
    bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'What is around ' + say);
    KINDS.forEach(function (k, i) { var b = mk('button', '', bar, k[0]); b.type = 'button'; b.addEventListener('click', function () { choose(i); }); if (gone && gone[i]) b.style.display = 'none'; keys.push([i, b]); });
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
    return get('directions/v5/mapbox/driving/' + home.map(function (v) { return v.toFixed(5); }).join(',') + ';' + (+p[0]).toFixed(5) + ',' + (+p[1]).toFixed(5) + '?geometries=geojson&overview=full' + (d.island ? '' : '&exclude=ferry'))
      .then(function (j) { return j.routes && j.routes[0] || null; }).catch(function () { return null; });
  }
  function time(s) { var m = s / 60; m = m < 30 ? Math.max(1, Math.round(m)) : Math.round(m / 5) * 5; return m < 60 ? m + ' min' : Math.floor(m / 60) + ' hr' + (m % 60 ? ' ' + m % 60 + ' min' : ''); }
  function miles(m) { m /= 1609.344; var t = m < 10 ? m.toFixed(1) : String(Math.round(m)); return t + (t === '1.0' ? ' mile' : ' miles'); }
  /* drive to each, quickest first; a place across water, near on the map and far by road, is dropped */
  /* Madeline Island is a ferry ride away, which no drive time shows (Mapbox gives La Pointe 14 minutes from Bayfield), so it stays off a mainland list */
  function timed(places) {
    places = places.filter(function (p) { return d.island || !/(^|, )La Pointe$/i.test(p.sub || ''); });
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
  /* the visitor's own places (Alex 2026-12-22: "so someone can type in their own address. maybe someone wants to search for their job"): one found with the search box and
     picked stays at the top of Drive Times, on every listing they open, until they close the browser or take it off. Only in this browser, nothing is sent to us */
  var MINE = 'isg-near-mine', mine = []; if (d.keep) try { mine = (JSON.parse(sessionStorage.getItem(MINE)) || []).slice(0, 5); } catch (e) { }
  function save() { try { sessionStorage.setItem(MINE, JSON.stringify(mine.map(function (p) { return { name: p.name, sub: p.sub, at: p.at }; }))); } catch (e) { } }
  function same(a, b) { return a.name === b.name && Math.hypot(a.at[0] - b.at[0], a.at[1] - b.at[1]) < 1e-5; }
  function remember(p) { mine = [p].concat(mine.filter(function (q) { return !same(p, q); })).slice(0, 5); save(); }
  function forget(p) { mine = mine.filter(function (q) { return !same(p, q); }); save(); if (wide) panelList(0, gather(0)); else load(0, gather(0)); }
  function yours() { return Promise.all(mine.map(function (p) { return drive(p.at).then(function (r) { return { name: p.name, sub: p.sub, at: p.at, route: r, mine: 1 }; }); })); }
  /* enough towns of each kind, by the straight line, that the quickest by road is always among them */
  function towns() {
    var by = TOWNS.slice().sort(function (a, b) { return flat([a[1], a[2]]) - flat([b[1], b[2]]); }), use = [];
    [[1, 5], [2, 3], [3, 4], [4, 3], [5, 2]].forEach(function (k) { by.filter(function (t) { return t[3] >= k[0]; }).slice(0, k[1]).forEach(function (t) { if (use.indexOf(t) < 0) use.push(t); }); });
    var own = d.town && TOWNS.concat(SMALL).filter(function (t) { return t[0].toLowerCase().replace(/[^a-z]+/g, '-') === d.town.toLowerCase().replace(/[^a-z]+/g, '-') && flat([t[1], t[2]]) < 60; })[0];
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
    if (!p.mine) return;
    var w = mk('div', 'isg-amap__mine' + (first ? ' is-first' : ''), list), x; w.appendChild(b); x = mk('button', 'isg-amap__off', w, String.fromCharCode(215)); x.type = 'button'; x.setAttribute('aria-label', 'Remove ' + p.name); x.addEventListener('click', function () { forget(p); });
  }
  function note(s, list) { list.innerHTML = ''; mk('p', '', list, s); }
  /* groups: [heading, places] */
  function draw(list, i, groups, none) {
    var all = [].concat.apply([], groups.map(function (g) { return g[1]; }));
    if (!all.length) note(none, list);
    else {
      list.classList.toggle('is-short', i === 0); list.innerHTML = '';
      groups.forEach(function (g) { if (!g[1].length) return; mk('h4', KINDS[i] && KINDS[i][0] === g[0] ? 'is-same' : '', list, g[0]); g[1].forEach(function (p, n) { line(p, !n, list); }); });
      mk('p', 'isg-amap__src', list, i === 1 ? 'Wisconsin Department of Public Instruction. Confirm the assigned school with the district.' : 'Places and drive times: Mapbox.' + (d.island || (d.keep && all.some(function (p) { return /54850|la pointe/i.test(p.name + ' ' + (p.sub || '')); })) ? ' Allow extra time for the Madeline Island ferry.' : ''));
    }
    return all;
  }
  function mark(i) { now = i; keys.forEach(function (q) { q[1].classList.toggle('is-on', q[0] === i); q[1].setAttribute('aria-pressed', q[0] === i); }); }
  /* what a tab holds: its groups, and what to say when there are none */
  function gather(i) {
    var k = KINDS[i];
    /* only what no other tab shows, short enough never to scroll (Alex 2026-12-23) */
    if (i === 0) return Promise.all([timed(towns()).then(townsFor), timed(airports()), yours()]).then(function (q) {
      return [q[0].concat(q[2]).some(function (p) { return p.route; }) ? [['Your places', q[2]], ['Towns', q[0]], ['Airports with airline flights', q[1]]] : [], 'Drive times could not be loaded.'];
    });
    if (i === 1) return schools().then(function (s) { return timed(s.list).then(function (L) { if (!L.length && d.district) return [[], d.district]; return [[[s.ds.map(function (x) { return x.DISTRICT; }).join(' and ') + ' School District', L]], 'No schools found.']; }); }).catch(function () { return [[], d.district || 'Schools could not be loaded.']; });
    if (k[0] === 'Hardware') return Promise.all([stores().then(function (L) { return timed(L.slice(0, 4)); }).catch(function () { return null; }), bigStores()]).then(function (q) { if (!q[0] && !q[1].length) return [[], 'This list could not be loaded.']; return [[['Hardware', q[0] || []], ['Large home stores', q[1]]], 'None within a two hour drive.']; });
    return places(k).then(function (L) { return timed(L.slice(0, 6)); }).then(function (L) { return [[[k[0], L]], 'None within ' + k[2] + ' miles.']; }).catch(function () { return [[], 'This list could not be loaded.']; });
  }
  function choose(i) {
    if (!wide) return turnTo(i);
    ui.find.value = ui.find.last = ''; panelList(i, gather(i));
  }
  function panelList(i, job) {
    var t = ++turn; mark(i); ui.box.classList.toggle('is-more', i === 0 && mine.length > 0); shown = []; paint(true); note('Loading', ui.list); ui.list.scrollTop = 0;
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
  if (d.wi === false) drop(1);
  /* the page the thumb came to rest on is the one the map shows; its neighbors are filled as soon as a finger lands */
  var rest = 0;
  side.addEventListener('scroll', function () { if (!wide && side.clientWidth) follow(Math.max(0, Math.min(kinds().length - 1, side.scrollLeft / step()))); clearTimeout(rest); rest = setTimeout(function () { if (wide || !side.clientWidth) return; var i = kinds()[Math.round(side.scrollLeft / step())]; if (i !== now && pages[i]) turnTo(i, true); }, 90); }, { passive: true });
  side.addEventListener('click', function (e) { if (e.target !== side) return; var L = kinds(); choose(L[Math.max(0, Math.min(L.length - 1, at(now) + (e.clientX > innerWidth / 2 ? 1 : -1)))]); });
  side.addEventListener('touchstart', function () { var L = kinds(), n = at(now); load(L[n + 1]); load(L[n - 1]); }, { passive: true });
  /* a turned phone keeps its page */
  var turned = 0, was = innerWidth; window.addEventListener('resize', function () { if (innerWidth === was) return; was = innerWidth; clearTimeout(turned); turned = setTimeout(fit, 200); });
  function fit() { if (wide || !shell.isConnected) return; side.scrollLeft = at(now) * step(); follow(at(now)); if (map) map.resize(); }

  /* any place, store or address, nearest drive first */
  function find(q) {
    return get('search/searchbox/v1/forward?q=' + encodeURIComponent(q) + '&proximity=' + home.map(function (v) { return v.toFixed(4); }).join(',') + '&limit=8&country=us&types=poi,address,place&language=en').then(function (j) {
      var had = {};
      return timed((j.features || []).filter(function (f) { var p = f.properties, id = p.name + '|' + (p.address || ''); if (had[id] || NEVER.test(p.name + ' ' + (p.poi_category || []).slice(0, 1)) || flat(f.geometry.coordinates) > 200) return false; had[id] = 1; return true; }).slice(0, 6)
        .map(function (f) { var p = f.properties; return { name: p.name, found: d.keep, at: f.geometry.coordinates, sub: [p.address !== p.name && calm(p.address), (p.place_formatted || '').split(',')[0]].filter(function (s) { return s && !/[0-9]{5}/.test(s); }).join(', ') }; }));
    }).then(function (L) { return [[['Results', L]], 'Nothing found within 200 miles.']; }).catch(function () { return [[], 'The search could not be loaded.']; });
  }
  /* the search field; run gets the words, or nothing once the field is emptied */
  function finder(parent, run) {
    var form = mk('form', 'isg-amap__find', parent), f = mk('input', '', form), wait = 0; f.type = 'search'; f.placeholder = 'Search places near here'; f.setAttribute('aria-label', 'Search places near ' + say); f.autocomplete = 'off'; f.last = '';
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
    shown.forEach(function (q) { if (q.row) q.row.classList.toggle('is-on', q === p); }); if (p.found) remember(p);
    if (!map) return; dotsOn(p); if (!p.route) return; set('isg-area-way', [way(p)]); frame([p]);
  }
  var seen = [];
  function frame(L) {
    seen = L;
    var b = new (GL().LngLatBounds)(home, home); if (d.water && L.length !== 1) d.water.box.forEach(function (p) { b.extend(p); }); L.forEach(function (p) { b.extend(p.at); if (L.length === 1 && p.route) p.route.geometry.coordinates.forEach(function (q) { b.extend(q); }); });
    var small = el.clientWidth < 500; map.fitBounds(b, { padding: !wide ? { top: 56, bottom: 34, left: 60, right: 90 } : small ? { top: 34, bottom: 90, left: 60, right: 90 } : wide ? { top: 60, bottom: 60, left: 90, right: 120 } : { top: 45, bottom: 75, left: 80, right: 110 }, maxZoom: 14, duration: calmMotion || resting || (wide ? docked ? !ui.box.classList.contains('is-in') : d.veiled && d.veiled() : !shell.classList.contains('is-in')) ? 0 : 700 });
  }
  function paint(still) {
    if (!map) return;
    set('isg-area-way', shown.filter(function (p) { return wide && p.route && (now === 0 || p.far); }).map(way));
    dotsOn();
    /* a phone opens on the towns, with no roads drawn; a tap on a row or a dot draws its own way there. Everything at once was "hard to look at" (Alex 2026-12-23) */
    var near = wide ? shown : shown.filter(function (p) { return !p.away && !p.far; });
    if (!still && shown.length) { frame(near.length ? near : shown); var then = !wide ? drawn : docked ? settled : d.drawn; if (then) { map.once('idle', then); map.triggerRepaint(); } }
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
    m.addLayer({ id: 'isg-area-way', type: 'line', source: 'isg-area-way', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': d.route || '#EF9F27', 'line-width': 3 } }, under);
    /* dots are brand blue, solid, no outline: never navy or white (Alex 2026-12-22). The community is the pin from
       the lake maps, never a dot (Alex: "the subject property and map items need to have different icons"), and its name wins any clash */
    m.addLayer({ id: 'isg-area-pts', type: 'circle', source: 'isg-area-pts', layout: { 'circle-sort-key': ['case', ['get', 'on'], 1, 0] }, paint: { 'circle-radius': 8, 'circle-color': ['case', ['get', 'on'], d.route || '#EF9F27', '#506caa'] } });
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
    var G = GL(), look = d.style || (window.ISG && ISG.MAP_STYLE); if (!G || !look) return null; G.accessToken = token;
    var m = new G.Map({ container: wide ? ui.map : board, style: look, center: home, zoom: 9, projection: 'mercator', cooperativeGestures: wide, pitchWithRotate: false, dragRotate: false, touchPitch: false });
    if (wide) m.addControl(new G.NavigationControl({ showCompass: false }), 'bottom-right');
    else { m.touchZoomRotate.disableRotation(); m.on('moveend', function (e) { if (moved && !wide) moved(!!e.originalEvent || strayed && !e.isgFit); strayed = !!e.originalEvent; }); }
    return m;
  }
  /* ---- a phone: in a full screen frame. on(b): the visitor has moved the map ---- */
  var moved = null, strayed = false, slow = 0;
  function drawn() { clearTimeout(slow); if (wide || !shell.isConnected || shell.classList.contains('is-in')) return; shell.classList.add('is-in'); }
  function into(stage, on) {
    wake(); wide = docked = false; moved = on; strayed = false; shell.classList.remove('is-in', 'is-going'); stage.appendChild(shell); shell.offsetWidth; shell.classList.add('is-here'); ready(); fit();
    /* it shows once its places are on it, or after a while without them */
    clearTimeout(slow); slow = setTimeout(drawn, 1600); if (map && seen.length) { map.once('idle', drawn); map.triggerRepaint(); }
  }
  function hide(ms) { shell.style.setProperty('--fade', ms + 'ms'); shell.classList.add('is-going'); }
  function out() { shell.remove(); shell.classList.remove('is-in', 'is-here', 'is-going'); moved = null; }
  /* ---- standing in the page on a phone (Alex 2026-12-26, listing pages: "it looks like an interactive element but tapping anything should transition it into fullscreen mode"):
     the same map, names and cards, but none of them answers in place. A tap, a long press, two fingers or a sideways drag opens the full screen map, and a tapped name, arrow
     or place is carried out there; a thumb going up or down scrolls the page. open(then): the page puts it full screen, then runs then() ---- */
  var still = null, held0 = 0, from = null;
  function parts(off) { board.inert = foot.inert = off; }
  /* its room in the page changes as a phone is turned, or as the visitor's own places make the list longer */
  var room = null; function track(e) { if (!window.ResizeObserver) return; if (room) room.disconnect(); room = new ResizeObserver(function () { requestAnimationFrame(function () { if (map) map.resize(); }); }); room.observe(e); }
  function standBy(slot, open) {
    var again = still && still.parentNode === slot; wide = docked = false; moved = null; resting = { slot: slot, open: open };
    if (ui) ui.box.remove(); shell.classList.remove('is-going'); shell.classList.add('is-rest', 'is-here'); shell.classList.toggle('is-snap', !!again); shell.classList.toggle('is-in', !!again);
    parts(true); shell.setAttribute('role', 'button'); shell.tabIndex = 0; shell.setAttribute('aria-label', 'Open the map of what is around ' + say + ' in full screen'); board.__isgtapfs = 1;
    slot.insertBefore(shell, slot.firstChild); shell.offsetWidth; shown.forEach(function (q) { if (q.row) q.row.classList.remove('is-on'); }); ready(); fit(); track(board);
    clearTimeout(slow); slow = setTimeout(drawn, 1600);
    if (again) { var s = still, off = function () { if (!s) return; s.style.opacity = 0; var e = s; s = null; if (still === e) still = null; shell.classList.remove('is-snap'); setTimeout(function () { e.remove(); }, 260); }; if (map) { map.once('idle', off); map.triggerRepaint(); } setTimeout(off, 1500); }
    if (window.ISG_PINCH) window.ISG_PINCH();
  }
  function wake() {
    if (!resting) return; resting = null; shell.classList.remove('is-rest', 'is-snap'); parts(false); board.__isgtapfs = 0; ['role', 'tabindex', 'aria-label'].forEach(function (a) { shell.removeAttribute(a); });
  }
  /* a picture of it stays in its place while the map itself is full screen, so the page behind never shows a hole as that one fades in and out */
  function leaveStill(slot) {
    if (still) still.remove(); still = shell.cloneNode(true); still.classList.add('is-still'); still.removeAttribute('tabindex'); still.setAttribute('aria-hidden', 'true'); still.inert = true;
    [].forEach.call(still.querySelectorAll('.isg-pinch'), function (e) { e.remove(); });
    try { var a = map && map.getCanvas(), b = still.querySelector('canvas'); if (a && b) { map.redraw(); b.width = a.width; b.height = a.height; b.getContext('2d').drawImage(a, 0, 0); } } catch (e) { }
    slot.appendChild(still); [[bar, '.isg-areabar'], [side, '.isg-areapages']].forEach(function (q) { still.querySelector(q[1]).scrollLeft = q[0].scrollLeft; });
  }
  function lift(x, y) {
    if (!resting) return; clearTimeout(held0); from = null; var hit = null, go = resting;
    if (x != null) { parts(false); hit = document.elementFromPoint(x, y); parts(true); hit = hit && shell.contains(hit) && hit.closest('.isg-areafoot button, .isg-areafoot input'); }
    leaveStill(go.slot); go.open(function () { if (hit) hit[hit.localName === 'input' ? 'focus' : 'click'](); });
  }
  shell.addEventListener('pointerdown', function (e) { if (!resting || e.button) return; from = [e.clientX, e.clientY]; clearTimeout(held0); held0 = setTimeout(function () { lift(); }, 450); });
  shell.addEventListener('pointermove', function (e) { if (!resting || !from) return; var x = Math.abs(e.clientX - from[0]), y = Math.abs(e.clientY - from[1]); if (x > 12 && x > y * 1.2) lift(); else if (y > 10) { clearTimeout(held0); from = null; } });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { shell.addEventListener(n, function () { clearTimeout(held0); from = null; }); });
  shell.addEventListener('touchstart', function (e) { if (resting && e.touches.length > 1) lift(); }, { passive: true });
  shell.addEventListener('click', function (e) { if (resting) { e.preventDefault(); e.stopPropagation(); lift(e.clientX, e.clientY); } }, true);
  shell.addEventListener('contextmenu', function (e) { if (resting) e.preventDefault(); });
  shell.addEventListener('keydown', function (e) { if (resting && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); lift(); } });
  /* ---- standing in the page on a computer: the same panel, always open ---- */
  function settled() { if (ui) ui.box.classList.add('is-in'); }
  function dock(parent) {
    wake(); if (still) { still.remove(); still = null; } shell.remove(); shell.classList.remove('is-in', 'is-here', 'is-going'); wide = docked = true; if (!ui) panel(true); parent.appendChild(ui.box); ui.box.classList.add('is-on', 'is-open'); ready(); track(ui.map); setTimeout(settled, 4000);
  }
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
  function panel(still) {
    ui = { box: mk('div', 'isg-amap' + (d.tabs ? ' is-steady' : '') + (still ? ' is-dock' : ''), still ? null : row) }; ui.box.setAttribute('role', 'region'); ui.box.setAttribute('aria-label', 'Area map of ' + say);
    var top = mk('div', 'isg-amap__top', ui.box); ui.x = mk('button', 'isg-amap__x', top); ui.x.type = 'button'; ui.x.setAttribute('aria-label', 'Close the area map');
    ui.x.innerHTML = '<svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true"><path d="M1.5 1.5L16.5 16.5M16.5 1.5L1.5 16.5" stroke="currentColor" stroke-width="2"/></svg>'; ui.x.addEventListener('click', close); if (still) ui.x.remove();
    choices(mk('div', 'isg-amap__bar', top));
    var pane = mk('div', 'isg-amap__side', ui.box); ui.find = finder(pane, function (q) { if (q) panelList(-2, find(q)); else if (now === -2) choose(0); });
    ui.list = mk('div', 'isg-amap__list', pane); ui.list.setAttribute('aria-live', 'polite'); ui.map = mk('div', '', mk('div', 'isg-amap__map', ui.box));
    ui.box.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !docked) close(); });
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
  function flip() { if (wide && !docked && !big.matches) close(true); }
  return {
    /* a computer: across the row, over the text */
    open: function (large) { open(large); },
    into: into, dock: dock, rest: standBy, hide: hide, out: out, reset: function () { if (map && seen.length) { if (moved) moved(false); strayed = false; frame(seen); } },
    close: function () { close(); }
  };
}
/* River homes: the stretch of river around a home, cut from the river squares (depth/rivers/{column}_{row}.json, 4 km each, metres from the square's
   top left corner, y down) into the same record a lake file holds, so isgDepthMap draws it. How the squares are made: isgdev-bathymetry, scripts/rivers.
   v: {river: [name, miles, flows into, [landing x, y, carry-in ...], named landings [x, y, name]]}  w: water pieces [river, ring ...]  n: lakes close by [name, id, ring]
   a: what the state says of a stretch [flow, square miles, type, trout class, rating, wild, musky, sturgeon, species]  f: points down the river, 45 m apart [river, a, [x, y ...]]
   t: trout water [class, stream, name, line]  r: roads [name, highway, homes on it, line]  b: buildings  l: landings [x, y, kind, river]  k: lots [river, x, y, lots, built, feet, owners x 4, metres wide]
   d: depth lines [river, feet, line]  z: soundings, the deepest in every 200 m [river, x, y, feet]  s: fishing piers [x, y, name, river]  (the St. Louis River at Superior only) */
function isgRiver(get, P, reach, town) {
  var R = 1300, at = [Math.round(P[0] - R), Math.round(P[1] + R)], home = [P[0] - at[0], at[1] - P[1]];
  function each(a, f) { for (var i = 0; i < a.length; i += 2) f(a[i], a[i + 1], i); }
  function pairs(a, o) { var r = []; each(a, function (x, y) { r.push([x + o[0], y + o[1]]); }); return r; }
  function flat(r) { return [].concat.apply([], r.map(function (p) { return [Math.round(p[0]), Math.round(p[1])]; })); }
  function edge(p, r, open) {
    for (var i = 0, m = 1e9, n = r.length - (open ? 1 : 0); i < n; i++) {
      var a = r[i], b = r[(i + 1) % r.length], dx = b[0] - a[0], dy = b[1] - a[1], q = dx * dx + dy * dy, t = q ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / q)) : 0;
      m = Math.min(m, Math.hypot(a[0] + dx * t - p[0], a[1] + dy * t - p[1]));
    }
    return m;
  }
  function inside(p, r) {
    for (var i = 0, j = r.length - 1, on = false; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) on = !on;
    return on;
  }
  function area(r) { for (var i = 0, j = r.length - 1, s = 0; i < r.length; j = i++) s += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return Math.abs(s) / 2; }
  /* a ring cut to the window */
  function cut(r) {
    [[0, 0, 1], [0, 2 * R, -1], [1, 0, 1], [1, 2 * R, -1]].forEach(function (s) {
      var out = [];
      r.forEach(function (b, i) {
        var a = r[(i + r.length - 1) % r.length], ia = (a[s[0]] - s[1]) * s[2] >= 0, ib = (b[s[0]] - s[1]) * s[2] >= 0;
        if (ia !== ib) { var t = (s[1] - a[s[0]]) / (b[s[0]] - a[s[0]]); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
        if (ib) out.push(b);
      });
      r = out;
    });
    return r;
  }
  /* a line cut to a box: the pieces that stay */
  function trim(l, b) {
    var out = [], run = [];
    for (var i = 0; i + 1 < l.length; i++) {
      var p = l[i], q = l[i + 1], t0 = 0, t1 = 1, d = [q[0] - p[0], q[1] - p[1]], ok = true;
      [[-d[0], p[0] - b[0]], [d[0], b[2] - p[0]], [-d[1], p[1] - b[1]], [d[1], b[3] - p[1]]].forEach(function (e) {
        if (!e[0]) { if (e[1] < 0) ok = false; } else { var t = e[1] / e[0]; if (e[0] < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t); }
      });
      if (!ok || t0 > t1) { if (run.length) out.push(run); run = []; continue; }
      if (!run.length || t0 > 0) { if (run.length) out.push(run); run = [[p[0] + d[0] * t0, p[1] + d[1] * t0]]; }
      run.push([p[0] + d[0] * t1, p[1] + d[1] * t1]);
      if (t1 < 1) { out.push(run); run = []; }
    }
    if (run.length) out.push(run);
    return out.filter(function (r) { return r.length > 1; });
  }
  /* lines of one kind that were cut where two squares meet are joined again; oneWay keeps the direction they run */
  function join(list, gap, oneWay) {
    for (var go = true; go;) {
      go = false;
      outer: for (var i = 0; i < list.length; i++) for (var j = 0; j < list.length; j++) {
        if (i === j) continue;
        var a = list[i], b = list[j], e = a[a.length - 1];
        if (!oneWay && Math.hypot(e[0] - b[0][0], e[1] - b[0][1]) > gap) {
          var z = b[b.length - 1];
          if (Math.hypot(e[0] - z[0], e[1] - z[1]) <= gap) b = b.slice().reverse(); else if (j > i && Math.hypot(a[0][0] - b[0][0], a[0][1] - b[0][1]) <= gap) { a = a.slice().reverse(); e = a[a.length - 1]; } else continue;
        }
        if (Math.hypot(e[0] - b[0][0], e[1] - b[0][1]) > gap) continue;
        list[i] = a.concat(b.slice(gap < 2 ? 1 : 0)); list.splice(j, 1); go = true; break outer;
      }
    }
    return list;
  }
  return get('rivers/index.json').then(function (ix) {
    if (!ix) return null;
    var want = [], C = ix.c, M = R + 400, near = false;
    for (var i = Math.floor((P[0] - M) / C); i <= Math.floor((P[0] + M) / C); i++) for (var j = Math.floor((P[1] - M) / C); j <= Math.floor((P[1] + M) / C); j++) {
      var has = (ix.r[j - ix.j] || '')[i - ix.i] || '0';
      if (has === '0') continue;
      want.push([i, j]); if (has === '2') near = true;
    }
    if (!near) return null;
    /* a home whose map was drawn by hand and approved keeps it */
    var own = (ix.h || []).filter(function (h) { return Math.hypot(h[0] - P[0], h[1] - P[1]) < 120; })[0];
    if (own) return get('rivers/' + own[2]).then(function (d) { return d && { own: 1, m: 24, h: [P[0] - d.at[0], d.at[1] - P[1]], d: d }; });
    return Promise.all(want.map(function (k) { return get('rivers/' + k[0] + '_' + k[1] + '.json'); })).then(function (all) {
      var T = []; all.forEach(function (t, n) { if (t) T.push({ t: t, o: [want[n][0] * C - at[0], at[1] - (want[n][1] + 1) * C] }); });
      function rows(k, f) { T.forEach(function (x) { (x.t[k] || []).forEach(function (r) { f(r, x.o, x.t); }); }); }
      /* the river the home is on: the one whose water is nearest */
      var W = {}, best = null, name = {};
      T.forEach(function (x) { for (var w in x.t.v || {}) name[w] = x.t.v[w]; });
      rows('w', function (r, o) {
        var rings = r.slice(1).map(function (q) { return pairs(q, o); }), m = Math.min.apply(0, rings.map(function (q) { return edge(home, q); }));
        if (inside(home, rings[0])) m = 0;
        (W[r[0]] = W[r[0]] || []).push({ rings: rings, m: m });
        if (!best || m < best.m || m === best.m && r[0] === 2843800) best = { m: m, w: r[0] };
      });
      if (!best || best.m > reach) return null;
      var w = best.w, V = name[w], seams = [[], []];
      T.forEach(function (x) { [0, 1].forEach(function (a) { [x.o[a], x.o[a] + C].forEach(function (v) { if (v > 1 && v < 2 * R - 1) seams[a].push(v); }); }); });
      seams = [seams[0].concat(0, 2 * R), seams[1].concat(0, 2 * R)];
      function onCut(a, b) { return seams.some(function (s, k) { return s.some(function (v) { return Math.abs(a[k] - v) < 1.5 && Math.abs(b[k] - v) < 1.5; }); }); }
      var ps = W[w].map(function (p) { var r = p.rings.map(cut).filter(function (q) { return q.length > 2 && area(q) > 4; }); return { r: r, m: !r.length ? 1e9 : inside(home, r[0]) ? 0 : Math.min.apply(0, r.map(function (q) { return edge(home, q); })), a: r.length ? area(r[0]) : 0 }; }).filter(function (p) { return p.r.length; });
      if (!ps.length) return null;
      /* pieces that meet at a seam are one stretch; a far loop that only clips a corner is left out */
      ps.forEach(function (p, i) { p.g = i; p.s = []; p.r.forEach(function (r) { r.forEach(function (a, i) { var b = r[(i + 1) % r.length]; if (onCut(a, b)) p.s.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]); }); }); });
      ps.forEach(function (p) { ps.forEach(function (q) { if (p.g !== q.g && p.s.some(function (a) { return q.s.some(function (b) { return Math.hypot(a[0] - b[0], a[1] - b[1]) < 6; }); })) { var g = q.g; ps.forEach(function (z) { if (z.g === g) z.g = p.g; }); } }); });
      var by = {}; ps.forEach(function (p) { var g = by[p.g] = by[p.g] || { m: 1e9, a: 0 }; g.m = Math.min(g.m, p.m); g.a += p.a; });
      var least = Math.min.apply(0, ps.map(function (p) { return p.m; }));
      ps = ps.filter(function (p) { var g = by[p.g]; return g.m === least || g.m < R * .7 && g.a > 300; });
      var shore = [], open = [];
      ps.forEach(function (p) { p.r.forEach(function (r) { r.forEach(function (a, i) { if (onCut(a, r[(i + 1) % r.length])) open.push([shore.length, i]); }); shore.push(r.map(function (a) { return [+a[0].toFixed(1), +a[1].toFixed(1)]; })); }); });
      function shoreAway(p) { return Math.min.apply(0, shore.map(function (r) { return edge(p, r); })); }
      /* the way it runs, and what the state says about this stretch */
      var runs = [], A = null, ad = 1e9;
      rows('f', function (r, o, t) {
        if (r[0] !== w) return;
        var run = [];
        pairs(r[2], o).forEach(function (p) {
          var d = Math.hypot(p[0] - home[0], p[1] - home[1]); if (d < ad) { ad = d; A = t.a[r[1]]; }
          if (p[0] > 0 && p[0] < 2 * R && p[1] > 0 && p[1] < 2 * R) run.push(p); else if (run.length) { runs.push(run); run = []; }
        });
        if (run.length) runs.push(run);
      });
      var flow = [];
      join(runs, 75, true).forEach(function (r) {
        r.forEach(function (p, i) {
          var a = r[Math.max(0, i - 1)], b = r[Math.min(r.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
          if (d > 15 && (shoreAway(p) < 14 || shore.some(function (s) { return inside(p, s); }))) flow.push([p[0], p[1], +((b[0] - a[0]) / d).toFixed(2), +((b[1] - a[1]) / d).toFixed(2)]);
        });
      });
      var lines = {}, box = [0, 0, 2 * R, 2 * R];
      rows('t', function (r, o) { var k = r[0] + '|' + r[1] + '|' + r[2]; trim(pairs(r[3], o), box).forEach(function (l) { (lines[k] = lines[k] || []).push(l); }); });
      var trout = [];
      Object.keys(lines).forEach(function (k) { var q = k.split('|'); join(lines[k], 1.9).forEach(function (l) { if (+q[1] !== w || l.some(function (p) { return shoreAway(p) < 14 || shore.some(function (s) { return inside(p, s); }); })) trout.push([+q[0], l, +q[1] === w ? 1 : 0, q[2]]); }); });
      /* a class with only a stub in view would put a line in the legend that nobody can find on the map */
      function span(l) { for (var i = 1, n = 0; i < l.length; i++) n += Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]); return n; }
      var x0 = 1e9, x1 = 0, y0 = 1e9, y1 = 0; shore.forEach(function (r) { r.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }); });
      trout = trout.filter(function (t) { return trim(t[1], [x0 - 40, y0 - 40, x1 + 40, y1 + 40]).reduce(function (n, l) { return n + span(l); }, 0) >= 120; });
      /* color is a highlight: a river that is trout water from end to end stays plain and only a stretch of another class is colored; streams of the plain class stay plain too; the Fish row names the class (Alex 2026-12-24) */
      var sums = [0, 0, 0, 0]; trout.forEach(function (t) { if (t[2]) sums[t[0]] += span(t[1]); });
      var most = [1, 2, 3].reduce(function (a, b) { return sums[b] > sums[a] ? b : a; }), long = 0;
      flow.forEach(function (p, i) { var q = flow[i - 1], d = q ? Math.hypot(p[0] - q[0], p[1] - q[1]) : 0; if (d < 120) long += d; });
      var whole = sums[most] && sums[1] + sums[2] + sums[3] >= .85 * long ? most : 0;
      if (whole) trout = trout.filter(function (t) { return !(t[2] && t[0] === whole); }).map(function (t) { return t[0] === whole ? [0].concat(t.slice(1)) : t; });
      var ways = {}, wide = [x0 - 900, y0 - 900, x1 + 900, y1 + 900], road = [];
      rows('r', function (r, o) { var k = r[0] + '|' + r[1]; ways[k] = ways[k] || { n: 0, l: [] }; ways[k].n += r[2]; trim(pairs(r[3], o), wide).forEach(function (l) { ways[k].l.push(l); }); });
      Object.keys(ways).forEach(function (k) {
        var q = k.split('|');
        join(ways[k].l, 1.9).forEach(function (l) { if (+q[1] || ways[k].n > 1 || l.some(function (p) { return shoreAway(p) < 500; })) road.push([q[0], +q[1], flat(l), ways[k].n]); });
      });
      road.sort(function (a, b) { return b[1] - a[1] || b[3] - a[3]; });
      var next = [], bld = [], land = [], lots = null, ld = 1e9;
      rows('n', function (r, o) { var c = cut(pairs(r[2], o)); if (c.length > 2 && area(c) > 2000) next.push([r[0], '', flat(c), c.map(function (a, i) { return onCut(a, c[(i + 1) % c.length]) ? i : -1; }).filter(function (i) { return i >= 0; })]); });
      rows('b', function (r, o) { var p = pairs(r, o); if (p[0][0] > 0 && p[0][0] < 2 * R && p[0][1] > 0 && p[0][1] < 2 * R && p.some(function (q) { return shoreAway(q) < 75; })) bld.push(flat(p)); });
      rows('l', function (r, o) { var p = [r[0] + o[0], r[1] + o[1]]; if (r[3] === w && p[0] > 0 && p[0] < 2 * R && p[1] > 0 && p[1] < 2 * R) land.push([p[0], p[1], r[2]]); });
      rows('k', function (r, o) { var d = Math.hypot(r[1] + o[0] - home[0], r[2] + o[1] - home[1]); if (r[0] === w && d < 700 && d < ld) { ld = d; lots = r.slice(3); } });
      /* the facts */
      var depth = {}, dl = [], deep = 0;
      rows('d', function (r, o) { if (r[0] === w) trim(pairs(r[2], o), box).forEach(function (l) { (depth[r[1]] = depth[r[1]] || []).push(l); }); });
      Object.keys(depth).sort(function (a, b) { return a - b; }).forEach(function (f) { join(depth[f], 1.9).forEach(function (l) { var e = l[l.length - 1], shut = l.length > 4 && Math.hypot(e[0] - l[0][0], e[1] - l[0][1]) < 2; if (shut) l = l.slice(0, -1); dl.push(shut ? [+f, l] : [+f, l, 1]); }); });
      rows('z', function (r, o) { var p = [r[1] + o[0], r[2] + o[1]]; if (r[0] === w && p[0] > 0 && p[0] < 2 * R && p[1] > 0 && p[1] < 2 * R) deep = Math.max(deep, r[3]); });
      var num = function (n) { return Math.round(n).toLocaleString('en-US'); }, riv = [], fish = [], acc = [], info = [];
      A = A || [0, 0, '', 0, 0, 0, 0, 0, ''];
      var wd = lots && lots[7] ? lots[7] * 3.2808 : 0;
      if (deep) riv.push(['Max depth here', deep + ' ft']);
      if (wd > 30) riv.push(['Width here', 'About ' + num(wd < 300 ? Math.round(wd / 10) * 10 : Math.round(wd / 50) * 50) + ' ft']);
      if (A[0] >= 1) riv.push(['Avg flow', num(A[0]) + ' cubic ft a second']);
      if (V[1] >= 1) riv.push(['Length', (V[1] >= 10 ? Math.round(V[1]) : V[1].toFixed(1)) + ' miles']);
      if (V[2]) riv.push(['Flows into', V[2]]);
      if (A[1] >= 1 || w === 2843800) riv.push(['Drains', num(A[1] || 3634) + ' sq miles']);
      var kind = { 'Coldwater': 'Coldwater stream', 'Cool-Cold Headwater': 'Cool to cold headwater', 'Cool-Warm Headwater': 'Cool to warm headwater', 'Warm Headwater': 'Warm headwater', 'Cool-Cold Mainstem': 'Cool to cold river', 'Cool-Warm Mainstem': 'Cool to warm river', 'Warm Mainstem': 'Warmwater river', 'Large River': 'Large river' }[A[2]];
      if (kind) riv.push(['Type', kind]);
      if (A[4]) riv.push(['State rating', ['', 'Outstanding water', 'Exceptional water'][A[4]]]);
      if (A[5]) riv.push(['Protected as', 'National Wild and Scenic River']);
      if (!A[3] && whole) A = A.slice(0, 3).concat(whole, A.slice(4));
      if (A[3]) fish.push(['Trout', ['', 'Class 1, self-sustaining', 'Class 2, some stocking', 'Class 3, stocked'][A[3]]]);
      if (A[8]) fish.push(['Species', A[8]]);
      if (w === 2843800) fish.push(['Game fish', 'Walleye, musky, northern pike, smallmouth bass, lake sturgeon'], ['Panfish', 'Yellow perch, black crappie, rock bass, pumpkinseed'], ['Also', 'Channel catfish, burbot, redhorse']);
      else if (A[6]) fish.push(['Musky', A[6]]);
      if (A[7] && w !== 2843800) fish.push(['Sturgeon', 'Naturally reproducing']);
      var bl = null; for (i = 0; i < (V[3] || []).length; i += 3) { var mi = Math.hypot(V[3][i] - P[0], V[3][i + 1] - P[1]) / 1609.34; if (mi < 10 && (!bl || mi < bl[0])) bl = [mi, V[3][i + 2]]; }
      var called = bl && (V[4] || []).filter(function (n) { return Math.abs(Math.hypot(n[0] - P[0], n[1] - P[1]) / 1609.34 - bl[0]) < .001; })[0];
      if (bl) acc.push(['Boat landing', (called ? called[2] + ', ' : '') + bl[0].toFixed(1) + ' miles' + (bl[1] ? ', carry-in' : '')]);
      var pier = null; rows('s', function (r, o) { var m = Math.hypot(r[0] + o[0] - home[0], r[1] + o[1] - home[1]) / 1609.34; if (r[3] === w && m < 2 && (!pier || m < pier[0])) pier = [m, r[2]]; });
      if (pier) acc.push(['Shore fishing', pier[0].toFixed(1) + ' miles']);
      if (riv.length) info.push(['The river', riv]);
      if (fish.length) info.push(['Fish', fish]);
      if (acc.length) info.push(['Access', acc]);
      if (lots && lots[0] > 2) {
        info.push(['The shoreline here', [['Lots', 'About ' + num(lots[0]) + (lots[1] ? ', ' + num(lots[1]) + ' with buildings' : '')]].concat(lots[2] >= 30 ? [['Typical lot', 'About ' + num(Math.round(lots[2] / 5) * 5) + ' ft of frontage']] : []), 1]);
        var o4 = lots.slice(3, 7), sum = o4[0] + o4[1] + o4[2] + o4[3];
        if (sum >= 25) {
          var pc = o4.map(function (n) { return Math.floor(100 * n / sum); }), left = 100 - pc[0] - pc[1] - pc[2] - pc[3];
          [0, 1, 2, 3].sort(function (a, b) { return 100 * o4[b] % sum - 100 * o4[a] % sum; }).slice(0, left).forEach(function (i) { pc[i]++; });
          info.push(['Ownership here', ['Owner Occupant', 'Elsewhere in ' + (town || 'town'), 'Elsewhere in Wisconsin', 'Out of State'].map(function (t, i) { return [pc[i] + '%', t]; }).filter(function (r) { return r[0] !== '0%'; }), 1]);
        }
      }
      return { m: best.m, h: home, d: { name: V[0], wbic: 'river', at: at, shore: shore, lines: dl, max: 0, land: land, open: open, page: '', next: next, river: 1, trout: trout, flow: flow, road: road, bld: bld, info: info } };
    });
  });
}
/* Listing and sold detail pages: find the lake from the listing's own location, draw its depth map above Key Details.
   A lake without a file, or a home not on it, leaves the page as it is. */
(function () {
  var BASE = window.ISG_DEPTH_BASE || (document.currentScript && document.currentScript.src.replace(/js[/][^/]*$/, 'depth/')) || '';
  /* the ISG site (Lofty) shows the same maps on its listing pages; the lake pages they link to are on northernwi.realestate */
  var ISG = /(^|[.])inter-state[.]realestate$/.test(location.hostname), HOME = 'https://northernwi.realestate';
  var early = {};
  function get(u) { return early[u] || load(u); }
  /* a file that fails on the way is asked for again, three times: without its file a lake is drawn plain, with no depths (Alex 2026-12-26). One that isn't there (404) is not */
  function load(u, n) {
    return fetch(BASE + u).then(function (r) { if (!r.ok && r.status !== 404) throw r.status; return r.ok ? r.json() : null; }).then(function (d) { return ISG && d && d.shore ? abroad(d) : d; })
      .catch(function () { return n > 2 ? null : new Promise(function (go) { setTimeout(go, [400, 1500, 4000][n || 0]); }).then(function () { return load(u, (n || 0) + 1); }); });
  }
  function abroad(d) {
    function to(p) { return p && p.charAt(0) === '/' ? HOME + p : p; }
    if (d.page) d.page = to(d.page);
    (d.next || []).forEach(function (n) { n[1] = to(n[1]); n[0] = n[0].replace(/ \d{3}$/, ''); });
    (d.info || []).forEach(function (g) { if (g[3]) g[3] = to(g[3]); g[1].forEach(function (f) { if (f[2]) f[2] = to(f[2]); }); });
    return d;
  }
  /* a lake page's own lake is the only one filled in navy, so its name is left off the map; its neighbors keep theirs (Alex 2026-12-22). Lake Superior is not a numbered page and keeps its own */
  if (/^[/]wi[/].*[0-9]{7}[/]?$/.test(location.pathname)) {
    var bare = document.createElement('style');
    bare.textContent = '.isg-wmap text.isg-wl--mb{visibility:hidden!important}'; document.head.appendChild(bare);
    /* the lake's files are asked for now, not once the page's own map is up */
    ['index.json', location.pathname.match(/([0-9]{7})[/]?$/)[1] + '.json'].forEach(function (u) { early[u] = load(u); });
    isgChainLink(+location.pathname.match(/([0-9]{7})[/]?$/)[1]); return isgLakeMapDepth(get, null, wtm);
  }
  /* a page that shows several lakes together keeps every name */
  var here = location.pathname.replace(/[/]*$/, '/'), chain = CHAINS.filter(function (c) { return c[1] === here; })[0];
  if (chain) { ['index.json', 'chain-' + here.split('/').slice(-2)[0] + '.json'].forEach(function (u) { early[u] = load(u); }); var src = document.createElement('style'); src.textContent = '.isg-wsrc{display:none!important}'; document.head.appendChild(src); return isgLakeMapDepth(get, here.split('/').slice(-2)[0], wtm); }
  if (here === '/wi/lake-superior/') { (function look(n) { if (document.querySelector('.isg-heromap .isg-wmap__svg')) isgLakeShow(); else if (n) setTimeout(function () { look(n - 1); }, 50); })(400); return; }
  if (!/^[/](listing-detail|sold-listing[/]detail)[/]/.test(location.pathname)) return;
  var ONSHORE = 80;   /* metres from the water's edge */
  var NAMED = 300;    /* the same, when the listing itself names the lake: a lot set back from the water */

  var SECOND = 100;   /* a second lake this close is drawn with its own depths too: the home stands between two lakes */

  /* WGS84 to Wisconsin Transverse Mercator (EPSG:3071), metres */
  function wtm(lat, lon) {
    var R = Math.PI / 180, a = 6378137, f = 1 / 298.257222101, e = f * (2 - f), p = lat * R, A = (lon + 90) * R * Math.cos(p);
    var n = a / Math.sqrt(1 - e * Math.pow(Math.sin(p), 2)), T = Math.pow(Math.tan(p), 2), g = e / (1 - e), C = g * Math.pow(Math.cos(p), 2);
    var M = a * ((1 - e / 4 - 3 * e * e / 64 - 5 * e * e * e / 256) * p - (3 * e / 8 + 3 * e * e / 32 + 45 * e * e * e / 1024) * Math.sin(2 * p) +
      (15 * e * e / 256 + 45 * e * e * e / 1024) * Math.sin(4 * p) - 35 * e * e * e / 3072 * Math.sin(6 * p));
    return [520000 + .9996 * n * (A + (1 - T + C) * Math.pow(A, 3) / 6 + (5 - 18 * T + T * T + 72 * C - 58 * g) * Math.pow(A, 5) / 120),
      -4480000 + .9996 * (M + n * Math.tan(p) * (A * A / 2 + (5 - T + 9 * C + 4 * C * C) * Math.pow(A, 4) / 24 + (61 - 58 * T + T * T + 600 * C - 330 * g) * Math.pow(A, 6) / 720))];
  }
  function toShore(p, r) {
    for (var i = 0, m = 1e9; i < r.length; i++) {
      var a = r[i], b = r[(i + 1) % r.length], dx = b[0] - a[0], dy = b[1] - a[1], q = dx * dx + dy * dy;
      var t = q ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / q)) : 0;
      m = Math.min(m, Math.hypot(a[0] + dx * t - p[0], a[1] + dy * t - p[1]));
    }
    return m;
  }
  /* the page already waits for its photo (html.isg-ldh, about 2 s); this keeps it waiting for the map too, so nothing moves once it shows */
  var H = document.documentElement, hold = document.createElement('style');
  hold.textContent = 'html.isg-dmh body{opacity:0 !important}'; document.head.appendChild(hold);
  if (H.classList.contains('isg-ldh')) H.classList.add('isg-dmh');
  function show() { H.classList.remove('isg-dmh'); }
  setTimeout(show, 2500);
  function where() {
    var hit = null;
    if (ISG) {   /* the listing's structured data; a sold page's is a rough point up to a mile off, so there only its map frame counts */
      if (!/^[/]sold-listing/.test(location.pathname)) [].forEach.call(document.querySelectorAll('script[type="application/ld+json"]'), function (e) {
        var m = !hit && e.textContent.match(/"latitude"[: "]*(-?[0-9.]+)"?[, ]*"longitude"[: "]*(-?[0-9.]+)/);
        if (m) { where.at = [+m[1], +m[2]]; hit = wtm(+m[1], +m[2]); }
      });
      [].forEach.call(document.querySelectorAll('.md-map iframe, iframe[src*="maps.google"]'), function (e) {
        var m = !hit && decodeURIComponent(e.getAttribute('src') || e.getAttribute('data-src') || '').match(/[?&]q=(-?[0-9.]+),(-?[0-9.]+)/);
        if (m) { where.at = [+m[1], +m[2]]; hit = wtm(+m[1], +m[2]); }
      });
      return hit;
    }
    [].forEach.call(document.querySelectorAll('input[type=hidden]'), function (i) {
      if (hit || i.value.indexOf('mapCenter') < 0) return;
      try { var c = JSON.parse(i.value); c = c.mapCenter || (c.data && c.data.mapCenter); if (+c.lat && +c.lng) hit = wtm(+c.lat, +c.lng); } catch (e) {}
    });
    return hit;
  }
  function spot() {
    if (ISG) {
      var t = [].filter.call(document.querySelectorAll('.detail-info-group .detail-title'), function (e) { return /^key details$/i.test(e.textContent.trim()); })[0];
      return t && t.closest('.key-info');
    }
    return [].filter.call(document.querySelectorAll('.lofty-info-title'), function (e) { return /^key details$/i.test(e.textContent.trim()); })[0];
  }
  /* Lake Superior is kept as many overlapping maps under ten-digit town codes, each cut so the homes it is for see their whole town or four miles of shore
     each way, whichever is more: a home gets the map cut for the shore nearest it, its own town's first */
  function stretch(keys, ix, P) {
    var sup = keys.filter(function (k) { return k.length > 7; }), rest = keys.filter(function (k) { return k.length === 7; });
    if (!sup.length) return Promise.resolve(rest);
    return get('superior.json').then(function (S) {
      if (!S) return rest.concat(sup.slice(0, 1));
      function within(code) {
        var h = false;
        (S.town[code] || []).forEach(function (r) {
          for (var i = 0, j = r.length - 2; i < r.length; j = i, i += 2)
            if ((r[i + 1] > P[1]) !== (r[j + 1] > P[1]) && P[0] < (r[j] - r[i]) * (P[1] - r[i + 1]) / (r[j + 1] - r[i + 1]) + r[i]) h = !h;
        });
        return h;
      }
      function far(k) {
        var n = 1e9; (S.spots[k] || []).forEach(function (v, i, a) { if (i % 2 === 0) n = Math.min(n, Math.hypot(v - P[0], a[i + 1] - P[1])); });
        return n + (within(k.slice(0, 10)) ? 0 : 5e3);
      }
      return rest.concat(sup.map(function (k) { return [far(k), k]; }).sort(function (a, b) { return a[0] - b[0]; }).slice(0, 1).map(function (x) { return x[1]; }));
    });
  }
  /* the lake the listing names, from the lake link under the breadcrumb; the page draws that link itself, so it is given a moment */
  function named(ix, sup) {
    if (ISG) {
      var row = [].filter.call(document.querySelectorAll('.info-content'), function (r) { var t = r.querySelector('.info-title'); return t && /^body of water$/i.test(t.textContent.trim()); })[0];
      var said = row && row.querySelector('.info-data');
      if (sup && said && /^lake superior/i.test(said.textContent.trim())) return Promise.resolve(sup);
      var at = said && window.ISGWaterName && where.at;
      if (!at) return Promise.resolve(null);
      return window.ISGWaterName.resolve(BASE.replace(/depth[/]$/, 'water-names/tiles/'), said.textContent.trim(), '', at[0], at[1]).then(function (w) { return w.wbic && ix[w.wbic] ? String(w.wbic) : null; });
    }
    return new Promise(function (done) {
      var n = 0;
      (function look() {
        var a = document.querySelector('.isg-crumbs .isg-water a[href]'), m = a && a.getAttribute('href').match(/-([0-9]{7})[/]?$/);
        if (m) return done(ix[m[1]] ? m[1] : null);
        if (sup && a && /lake-superior/.test(a.getAttribute('href'))) return done(sup);
        if (++n > 15) return done(null);
        setTimeout(look, 100);
      })();
    });
  }
  /* the ISG site: a white lifted panel on its gray page, and Lofty's own names for the two typefaces (one name per weight) */
  function lofty(css) {
    return css.replace(/font:([0-9]+) ([^;}]*?)(Roboto|Manrope),/g, 'font:400 $2font-$3-$1,$3,').replace('font-family:Roboto,', 'font-family:font-Roboto-400,Roboto,') +
      '.isg-dm svg text[style*="700"]{font-family:font-Roboto-700,Roboto!important;font-weight:400!important}' +
      '.isg-dm{box-sizing:border-box;background:#fff;border-top:0;padding:24px;margin:0 0 32px;box-shadow:var(--isg-sh-2,0 8px 24px rgba(12,15,36,.12))}' +
      '@media(max-width:767px){.isg-dm{padding:18px 15px}}';
  }
  /* the height a visitor sees at once: the screen (a phone's with its address bar showing) less the site's sticky header and bottom bar, and a little air */
  var probe;
  function room() {
    if (!probe) { probe = document.createElement('div'); probe.style.cssText = 'position:fixed;top:0;left:-9px;width:1px;height:100vh;height:100svh;visibility:hidden;pointer-events:none'; document.body.appendChild(probe); }
    function bar(sel, least) {
      return [].reduce.call(document.querySelectorAll(sel), function (m, e) { return /fixed|sticky/.test(getComputedStyle(e).position) ? Math.max(m, e.offsetHeight) : m; }, least);
    }
    var phone = ISG ? document.body.classList.contains('mobile') : innerWidth < 992;
    return Math.min(innerHeight, probe.offsetHeight || innerHeight) - 24 -
      (ISG ? bar('.pc-fixed-banner,.mobile-fixed-banner', phone ? 86 : 111) + bar('.detail-bottom-menu', phone ? 65 : 0)
        : bar('.sp-header', phone ? 88 : 164) + bar('.lofty-mobile-fix-bottom', phone ? 70 : 0));
  }
  /* the town in the page's title (14615 Cranberry River Rd, Herbster, WI 54844) */
  function town() { var m = document.title.match(/, *([^,]+), *WI\b/); return m ? m[1].trim() : ''; }
  /* the listing itself names the river, not only a road called after it */
  function says(n) {
    var t = (document.querySelector(ISG ? '#main, main, body' : 'main, body') || document.body).textContent;
    return new RegExp('\\b' + n.replace(/^(St[.]|East|West|North|South)( Fork)? /, '').replace(/[.*+?^$(){}|]/g, '.') + '\\b(?! *(?:Rd|Road|Dr|Drive|Ln|Lane|Trl|Trail|St|Street|Ave|Avenue|Ct|Way|Cir|Pl)\\b)', 'i').test(t);
  }
  var index = get('index.json');
  var tries = 0;
  function start() {
    var P = where();
    if (ISG && (!P || !spot())) { if (++tries < 80) setTimeout(start, 250); return; }   /* Lofty draws the page after it loads */
    if (!P || document.querySelector('.isg-dm')) return show();
    function inside(p, r) {
      for (var i = 0, j = r.length - 1, on = false; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) on = !on;
      return on;
    }
    function near(keys, reach) {
      return Promise.all(keys.map(function (k) { return get(k + '.json'); })).then(function (all) {
        var hits = [];
        all.forEach(function (d) {
          if (!d) return;
          var h = [P[0] - d.at[0], d.at[1] - P[1]], m = Math.min.apply(0, d.shore.map(function (r) { return toShore(h, r); }));
          /* every home on a named island is on its map, however far from the water */
          if ((d.isle || []).some(function (n) { return inside(h, d.shore[n[1]]); })) m = 0;
          if (m <= Math.max(reach, SECOND)) hits.push({ m: m, d: d, h: h });
        });
        hits.sort(function (a, b) { return a.m - b.m; });
        var best = hits[0];
        if (!best || best.m > reach) return null;
        /* the water beside the home is a lake we have a page for but no depth map: the lake next door is never shown in its place */
        if ((best.d.next || []).some(function (n) {
          for (var i = 0, r = []; i < n[2].length; i += 2) r.push([n[2][i], n[2][i + 1]]);
          return n[1] && !hits.some(function (o) { return o.d.page === n[1]; }) && toShore(best.h, r) < Math.min(best.m, ONSHORE);
        })) return null;
        if (hits[1] && hits[1].m <= SECOND && !best.d.city && !hits[1].d.city) best.d.twin = hits[1].d;
        return best;
      });
    }
    /* asked for at once, beside the lake files, so a river home's map is there when the page shows */
    var river = isgRiver(get, P, NAMED, town()).catch(function () { return null; });
    var lake = index.then(function (ix) {
      if (!ix) return null;
      return stretch(Object.keys(ix).filter(function (k) {
        var b = ix[k];
        return P[0] > b[0] - SECOND && P[0] < b[0] + b[2] + SECOND && P[1] < b[1] + SECOND && P[1] > b[1] - b[3] - SECOND;
      }), ix, P).then(function (keys) {
        return near(keys, ONSHORE).then(function (best) {
          if (best) return best;
          /* the listing's own words are waited for only when a lake is close enough for them to matter */
          var close = Object.keys(ix).filter(function (k) { var b = ix[k]; return k.length === 7 && P[0] > b[0] - NAMED && P[0] < b[0] + b[2] + NAMED && P[1] < b[1] + NAMED && P[1] > b[1] - b[3] - NAMED; }).concat(keys.filter(function (k) { return k.length > 7; }));
          return Promise.all(close.map(function (k) { return near([k], NAMED); })).then(function (h) { return h.some(Boolean) ? named(ix, keys.filter(function (k) { return k.length > 7; })[0]).then(function (k) { return k ? near([k], NAMED) : null; }) : null; });
        });
      });
    });
    /* a home with an approved river map of its own does not wait for the lakes */
    river.then(function (r) { return r && r.own ? null : lake; }).then(function (best) {
      /* no lake: a home on a named river gets the stretch of river around it */
      return best || river.then(function (r) { return r && (r.m <= ONSHORE || says(r.d.name)) ? r : null; });
    }).then(function (best) {
      var key = spot();
      if (!best || !key || document.querySelector('.isg-dm')) return;
      var st = document.createElement('style'); st.id = 'isg-depth-css'; st.textContent = ISG ? lofty(CSS) : CSS;
      /* the map names and links the lake (and its chain), so the lake line under the breadcrumb goes: the MLS can also name the lake next door. A river map links nowhere, so a river home keeps its line (Alex 2026-12-24) */
      if (!best.d.river) st.textContent += '.isg-crumbs .isg-water{display:none!important}';
      document.head.appendChild(st);
      var host = document.createElement('section'); host.style.gridColumn = '1 / -1';
      key.parentNode.insertBefore(host, key);
      isgDepthMap(host, best.d, best.h, decodeURIComponent(location.pathname.replace(/[/]$/, '').split('/').pop()), room);
      /* Lofty redraws parts of the page as it goes: the map is put back where it was */
      if (ISG) setInterval(function () { var k = spot(); if (k && host.nextElementSibling !== k) k.parentNode.insertBefore(host, k); }, 1000);
    }).then(show, show);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
})();
