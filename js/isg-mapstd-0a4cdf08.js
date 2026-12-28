/* northernwi.realestate: hands every listing map the shared bubble and card (standard.css). Loaded in the Head box, before the maps draw. */
(function () {
  if (window.__isgMapStd) return;
  window.__isgMapStd = 1;
  var st = document.createElement('style'); st.id = 'isg-mapstd-css'; st.textContent = ':root{--isg-bub: #EF9F27;--isg-bub-ink: #0c0f24;--isg-chip-ink: var(--isg-bub-ink);--isg-bub-held: #283362;--isg-bub-held-ink: #fff;--isg-bub-sold: #686672;--isg-bub-sold-ink: #fff;--isg-bub-corner: 0;--isg-bub-size: 12px;--isg-bub-tall: 21px;--isg-bub-dot: 14px;--isg-bub-many: 24px;--isg-card-wide: 288px;--isg-card-photo: 168px;--isg-card-lift: 0 10px 30px rgba(12,15,36,.26);--isg-card-go: #0c0f24;--isg-card-go-ink: #fff;--isg-f-text: Roboto,Arial,sans-serif;--isg-f-bub: Roboto,Arial,sans-serif;--isg-f-head: Manrope,Arial,sans-serif;--isg-f-fact: Manrope,Arial,sans-serif}@media (max-width: 767px){:root{--isg-bub-size: 11px;--isg-bub-tall: 19px}}.isg-bub{box-sizing: border-box;display: inline-block;height: var(--isg-bub-tall);padding: 0 6px;border: 0;border-radius: var(--isg-bub-corner);background: var(--isg-bub);color: var(--isg-bub-ink);font: 500 var(--isg-bub-size)/var(--isg-bub-tall) var(--isg-f-bub);letter-spacing: .2px;text-align: center;text-decoration: none;white-space: nowrap;cursor: pointer;transition: background-color .14s,color .14s}.isg-bub.is-held{background: var(--isg-bub-held);color: var(--isg-bub-held-ink)}.isg-bub.is-sold{background: var(--isg-bub-sold);color: var(--isg-bub-sold-ink)}.isg-bub.is-dot{width: var(--isg-bub-dot);height: var(--isg-bub-dot);padding: 0;border-radius: 50%;font-size: 0}.isg-bub.is-dot.is-sold{width: 10px;height: 10px}.isg-bub.is-many{min-width: var(--isg-bub-many);height: var(--isg-bub-many);padding: 0 5px;border-radius: calc(var(--isg-bub-many) / 2);line-height: var(--isg-bub-many)}.isg-bub:hover,.isg-bub.is-on{background: var(--isg-bub);color: var(--isg-bub-ink)}.isg-bub.is-held:hover,.isg-bub.is-held.is-on{background: var(--isg-bub-held);color: var(--isg-bub-held-ink)}.isg-bub.is-sold:hover,.isg-bub.is-sold.is-on{background: var(--isg-bub-sold);color: var(--isg-bub-sold-ink)}.isg-bub.isg-bub:hover,.isg-bub.isg-bub:focus{text-decoration: none !important}.isg-mc .isg-chip{display: inline-block;padding: 6px 8px 5px;background: var(--isg-bub);color: var(--isg-chip-ink);font: 500 10px/1 var(--isg-f-bub);letter-spacing: 1.4px;text-transform: uppercase}.isg-mc .isg-chip.is-held{background: var(--isg-bub-held);color: var(--isg-bub-held-ink)}.isg-mc .isg-chip.is-sold{background: var(--isg-bub-sold);color: var(--isg-bub-sold-ink)}.isg-mc{display: block;width: var(--isg-card-wide);max-width: calc(100vw - 24px);background: #fff;color: #0c0f24;box-shadow: var(--isg-card-lift);font: 400 13px/1.4 var(--isg-f-text);text-align: left;text-decoration: none;overflow: hidden}.isg-mc__photo{position: relative;display: block;height: var(--isg-card-photo);background: #eee center/cover no-repeat}.isg-mc__photo .isg-chip{position: absolute;left: 12px;top: 12px}.isg-mc__body{display: block;padding: 14px 16px 0}.isg-mc__price{display: block;font: 800 22px/1.15 var(--isg-f-head);letter-spacing: -.2px}.isg-mc__price s,.isg-mc__price small{margin-left: 8px;color: #686672;font: 400 12px/1 var(--isg-f-text);letter-spacing: 0}.isg-mc__street{display: block;margin-top: 7px;overflow: hidden;font-size: 14px;font-weight: 500;text-overflow: ellipsis;white-space: nowrap}.isg-mc__town{display: block;color: #686672;overflow: hidden;text-overflow: ellipsis;white-space: nowrap}.isg-mc__facts{display: flex;flex-wrap: nowrap;align-items: center;gap: 14px;min-height: 20px;margin-top: 9px;color: #686672;font-size: calc(13px * var(--isg-fit,1));white-space: nowrap;animation: isg-facts 1ms}.isg-mc__facts.is-tight{gap: calc(9px * var(--isg-fit,1))}.isg-mc__fact{flex: none}.isg-mc__fact b{margin-right: 4px;color: #0c0f24;font: 700 calc(14px * var(--isg-fit,1))/1.4 var(--isg-f-fact)}@keyframes isg-facts{from{outline-color: transparent}}.isg-mc__go{display: block;height: 42px;margin: 14px 16px 16px;background: var(--isg-card-go);color: var(--isg-card-go-ink);font: 500 14px/42px var(--isg-f-bub);letter-spacing: .02em;text-align: center}@keyframes isg-calm{from{opacity: 0}}.isg-mc{animation: isg-calm .16s ease-out}.isg-fading .isg-mc{animation: none}@media (prefers-reduced-motion: reduce){.isg-mc{animation: none}}html body .marker-house .marker-shape.marker-shape{display: inline-block !important;box-sizing: border-box !important;width: auto !important;min-width: 0 !important;height: var(--isg-bub-tall) !important;padding: 0 6px !important;border: 0 !important;border-radius: var(--isg-bub-corner) !important;background: var(--isg-bub) !important;color: var(--isg-bub-ink) !important;box-shadow: none !important;opacity: 1 !important;font: 500 var(--isg-bub-size)/var(--isg-bub-tall) var(--isg-f-bub) !important;letter-spacing: .2px !important;white-space: nowrap !important}html body .marker-house .marker-shape.marker-shape::before{content: "$" !important;position: static !important;display: inline !important;width: auto !important;height: auto !important;margin: 0 !important;border: 0 !important;background: none !important;transform: none !important}html body .marker-house .marker-shape.marker-shape::after{display: none !important}html body .marker-house .marker-shape-circle.marker-shape-circle,html body .marker-house .marker-shape.marker-shape.is-dot{box-sizing: border-box !important;width: var(--isg-bub-dot) !important;height: var(--isg-bub-dot) !important;padding: 0 !important;border: 0 !important;border-radius: 50% !important;background: var(--isg-bub) !important;box-shadow: none !important;font-size: 0 !important;line-height: 0 !important}html body .marker-house :is(.marker-shape.marker-shape,.marker-shape-circle.marker-shape-circle):is(.is-held,[class*="pending" i],[class*="contingent" i],[class*="contract" i],[class*="bump" i]){background: var(--isg-bub-held) !important;color: var(--isg-bub-held-ink) !important}html body .marker-house .marker-shape.marker-shape:is([class*="status-sold" i],[class*="status-closed" i]){background: var(--isg-bub-sold) !important;color: var(--isg-bub-sold-ink) !important}html[data-isg-many="sold"] body .marker-house .marker-shape.marker-shape::before{content: "Sold $" !important}html[data-isg-many="sold"] body .marker-house :is(.marker-shape.marker-shape,.marker-shape-circle.marker-shape-circle){background: var(--isg-bub-sold) !important;color: var(--isg-bub-sold-ink) !important}html body .marker-aggre.marker-aggre{border: 0 !important;background: var(--isg-bub) !important;color: var(--isg-bub-ink) !important;box-shadow: none !important}html[data-isg-many="sold"] body .marker-aggre.marker-aggre{background: var(--isg-bub-sold) !important;color: var(--isg-bub-sold-ink) !important}html[data-isg-many="held"] body .marker-aggre.marker-aggre{background: var(--isg-bub-held) !important;color: var(--isg-bub-held-ink) !important}html body .marker-aggre .marker-shape.marker-shape{color: inherit !important;font-family: var(--isg-f-bub) !important;font-weight: 500 !important}html body .marker-house:hover :is(.marker-shape,.marker-shape-circle):is(.marker-shape,.marker-shape-circle):is(.marker-shape,.marker-shape-circle),html body .marker-aggre.marker-aggre.marker-aggre:hover{background: var(--isg-bub) !important;color: var(--isg-bub-ink) !important}html body .marker-house:hover :is(.marker-shape,.marker-shape-circle):is(.marker-shape,.marker-shape-circle):is(.marker-shape,.marker-shape-circle):is(.is-held,[class*="pending" i],[class*="contingent" i],[class*="contract" i],[class*="bump" i]){background: var(--isg-bub-held) !important;color: var(--isg-bub-held-ink) !important}html body .marker-house:hover :is(.marker-shape,.marker-shape-circle):is(.marker-shape,.marker-shape-circle):is(.marker-shape,.marker-shape-circle):is([class*="status-sold" i],[class*="status-closed" i]),html[data-isg-many="sold"] body .marker-house:hover :is(.marker-shape,.marker-shape-circle):is(.marker-shape,.marker-shape-circle):is(.marker-shape,.marker-shape-circle),html[data-isg-many="sold"] body .marker-aggre.marker-aggre.marker-aggre:hover{background: var(--isg-bub-sold) !important;color: var(--isg-bub-sold-ink) !important}html[data-isg-many="held"] body .marker-aggre.marker-aggre.marker-aggre:hover{background: var(--isg-bub-held) !important;color: var(--isg-bub-held-ink) !important}html body .isg-maplist-pin.isg-bub{box-sizing: border-box !important;width: auto !important;min-width: 0 !important;height: var(--isg-bub-tall) !important;padding: 0 6px !important;border: 0 !important;border-radius: var(--isg-bub-corner) !important;box-shadow: none !important;background: var(--isg-bub) !important;color: var(--isg-bub-ink) !important;font: 500 var(--isg-bub-size)/var(--isg-bub-tall) var(--isg-f-bub) !important;letter-spacing: .2px !important;opacity: 1 !important;translate: 0 50%}html body .isg-maplist-pin.isg-bub::before{display: none !important}html body .isg-maplist-pin.isg-bub::after{content: "" !important;display: block !important;position: absolute !important;inset: -8px -3px !important;border: 0 !important;background: none !important}html body .isg-maplist-pin.isg-bub.is-held{background: var(--isg-bub-held) !important;color: var(--isg-bub-held-ink) !important}html body .isg-maplist-pin.isg-bub.is-sold{background: var(--isg-bub-sold) !important;color: var(--isg-bub-sold-ink) !important}html body .isg-maplist-pin.isg-bub.is-dot{width: var(--isg-bub-dot) !important;height: var(--isg-bub-dot) !important;padding: 0 !important;border-radius: 50% !important;font-size: 0 !important;line-height: 0 !important}html body .isg-maplist-pin.isg-bub.is-dot.is-sold{width: 10px !important;height: 10px !important}html body .isg-maplist-pin.isg-bub.is-many{width: auto !important;min-width: var(--isg-bub-many) !important;height: var(--isg-bub-many) !important;padding: 0 5px !important;border-radius: calc(var(--isg-bub-many) / 2) !important;line-height: var(--isg-bub-many) !important}html body .isg-maplist-pin.isg-bub:hover{background: var(--isg-bub) !important;color: var(--isg-bub-ink) !important}html body .isg-maplist-pin.isg-bub.is-held:hover{background: var(--isg-bub-held) !important;color: var(--isg-bub-held-ink) !important}html body .isg-maplist-pin.isg-bub.is-sold:hover{background: var(--isg-bub-sold) !important;color: var(--isg-bub-sold-ink) !important}html body .isg-maplist-pin.isg-bub.is-under{visibility: hidden !important;pointer-events: none !important}.isg-maplegend__dot.isg-bubkey{background: var(--isg-bub) !important;border: 0 !important;box-shadow: none !important}.isg-maplegend__dot.isg-bubkey.is-held{background: var(--isg-bub-held) !important}.isg-maplegend__dot.isg-bubkey.is-sold{background: var(--isg-bub-sold) !important}.isg-whm a.isg-whp.isg-whp{background: var(--isg-bub);color: var(--isg-bub-ink) !important;border-radius: var(--isg-bub-corner);box-shadow: none}.isg-whm a.isg-whp.isg-whp.is-held{background: var(--isg-bub-held);color: var(--isg-bub-held-ink) !important;box-shadow: none}.isg-whm a.isg-whp.isg-whp.is-dot{border-radius: 50%}html body .isg-whm a.isg-whp.isg-whp:is(:hover,.is-on){background: var(--isg-bub);color: var(--isg-bub-ink) !important}html body .isg-whm a.isg-whp.isg-whp.is-held:is(:hover,.is-on){background: var(--isg-bub-held);color: var(--isg-bub-held-ink) !important}html body .isg-whm a.isg-whp.isg-whp.is-sold:is(:hover,.is-on){background: var(--isg-bub-sold);color: var(--isg-bub-sold-ink) !important}.isg-whm.isg-whm path{stroke: var(--isg-bub)}.isg-whm.isg-whm circle{fill: var(--isg-bub)}.isg-whm.isg-whm g.is-held path{stroke: var(--isg-bub-held)}.isg-whm.isg-whm g.is-held circle{fill: var(--isg-bub-held)}.isg-whc.isg-whc{pointer-events: auto}.isg-lotmap .isg-lotmap__pin.isg-lotmap__pin{height: var(--isg-bub-tall);padding: 0 6px;border: 0;border-radius: var(--isg-bub-corner);box-shadow: none;background: var(--isg-bub);color: var(--isg-bub-ink);font: 500 var(--isg-bub-size)/var(--isg-bub-tall) var(--isg-f-bub)}.isg-lotmap .isg-lotmap__pin.isg-lotmap__pin::before,.isg-lotmap .isg-lotmap__pin.isg-lotmap__pin::after{display: none}.isg-lotmap .isg-lotmap__pin.isg-lotmap__pin--pending.isg-lotmap__pin{background: var(--isg-bub-held);color: var(--isg-bub-held-ink)}.isg-lotmap .isg-lotmap__pin.isg-lotmap__pin:hover{background: var(--isg-bub);color: var(--isg-bub-ink)}.isg-lotmap .isg-lotmap__pin.isg-lotmap__pin--pending.isg-lotmap__pin:hover{background: var(--isg-bub-held);color: var(--isg-bub-held-ink)}.isg-gpt.isg-gpt > circle:not(.isg-gpt__d){fill: transparent;stroke: none}.isg-gpt.isg-gpt > .isg-gpt__d{fill: var(--isg-bub);transform: scale(1.3);transform-box: fill-box;transform-origin: center}.isg-gpt.isg-gpt.is-held > .isg-gpt__d{fill: var(--isg-bub-held)}.isg-gpt.isg-gpt .isg-gpt__c{fill: var(--isg-bub-ink)}.isg-gpt.isg-gpt:is(:hover,.is-on) > .isg-gpt__d{fill: var(--isg-bub)}.isg-gpt.isg-gpt.is-held:is(:hover,.is-on) > .isg-gpt__d{fill: var(--isg-bub-held)}.isg-gpt.isg-gpt:is(:hover,.is-on) .isg-gpt__c{fill: var(--isg-bub-ink)}:is(.isg-wibox__l i,.isg-gmb__dot,.isg-gmb i,.isg-gmb span):is([style*="34,197,94"]){background: var(--isg-bub) !important}:is(.isg-wibox__l i,.isg-gmb__dot,.isg-gmb i,.isg-gmb span):is([style*="239,159,39"],[style*="245,158,11"]){background: var(--isg-bub-held) !important}.isg-gmb__dot[style*="12,15,36"]{background: var(--isg-bub-sold) !important}.isg-sec-hero > .isg-glc.isg-glc{box-shadow: var(--isg-card-lift)}.isg-glc .isg-glc__p.isg-glc__p{height: var(--isg-card-photo)}.isg-glc .isg-glc__b{padding: 14px 16px 0}.isg-glc .isg-glc__pr{font: 800 22px/1.15 var(--isg-f-head);letter-spacing: -.2px}.isg-glc .isg-glc__one .isg-glc__ad{margin-top: 7px;font-size: 14px;font-weight: 500}.isg-glc .isg-glc__ci{color: #686672;font-size: 13px}.isg-glc .isg-glc__one .isg-glc__sp{flex-wrap: wrap;gap: 2px 14px;margin-top: 9px;color: #686672;font-size: 13px;letter-spacing: 0;text-transform: none}.isg-glc .isg-glc__one .isg-glc__sp span{padding: 0;border: 0}.isg-glc .isg-glc__one .isg-glc__tt{gap: 0 16px;margin: 12px 16px 0;padding-top: 10px;border-top: 1px solid #e3e3e6}.isg-glc .isg-glc__one .isg-glc__tr{padding: 0;border: 0}.isg-glc .isg-glc__tl{color: #686672;font-size: 12px;letter-spacing: 0;text-transform: none}.isg-glc .isg-glc__tv{margin-top: 0}.isg-glc .isg-glc__td{color: #686672}.isg-glc .isg-glc__go{margin: 14px 16px 16px;padding: 0;height: 42px;font: 500 14px/42px var(--isg-f-bub);letter-spacing: .02em;text-transform: none}.isg-glc.isg-glc.isg-glc *{letter-spacing: 0 !important}.isg-glc.isg-glc .isg-glc__go{text-transform: capitalize !important}.isg-fading,.isg-fading *{pointer-events: none !important}.isg-gband .isg-wibox{transition: opacity .2s !important}.isg-gband .isg-gzip{transition: fill-opacity .25s !important}.isg-gband .isg-grt > *,.isg-gband .isg-gqr > *{animation: isg-calm .25s ease-out}.isg-gband .isg-fading > *{animation: none}.isg-sec-hero > .isg-glc.isg-glc{transition: opacity .16s ease-out}.isgb-pin.isgb-pin{width: 10px;height: 10px;background: var(--isg-bub-sold)}.isgb-pin.isgb-pin:hover{background: var(--isg-bub-sold)}html body .isg-pc.isg-mc.isg-mc{width: var(--isg-card-wide);padding: 0 !important}html body .isg-mc .isg-chip{left: 12px;right: auto;top: 12px;background: var(--isg-bub) !important;color: var(--isg-chip-ink) !important}html body .isg-mc .isg-chip.is-held{background: var(--isg-bub-held) !important;color: var(--isg-bub-held-ink) !important}html body .isg-mc .isg-chip.is-sold{background: var(--isg-bub-sold) !important;color: var(--isg-bub-sold-ink) !important}.isg-mc .isg-mc__go{color: #fff !important}html:not([data-isg-keys]) body .isg-pc.isg-mc:focus{outline: none !important}html body .mapboxgl-popup.isg-mappop-wrap.isg-mappop-wrap .isg-mc,html body .mapboxgl-popup.isg-mappop-wrap.isg-mappop-wrap .isg-mc *,html body .mapboxgl-popup.isg-mappop-wrap.isg-mappop-wrap .isg-pc--list,html body .mapboxgl-popup.isg-mappop-wrap.isg-mappop-wrap .isg-pc--list *{pointer-events: auto !important}html body .af-status-badge.af-status-badge{background: var(--isg-bub) !important;color: var(--isg-chip-ink) !important}html body .af-status-badge.af-status-badge:is([class*="conting"],[class*="pending"],[class*="contract"],[class*="bump"]){background: var(--isg-bub-held) !important;color: var(--isg-bub-held-ink) !important}html body .af-status-badge.af-status-badge:is([class*="--sold"],[class*="--closed"]){background: var(--isg-bub-sold) !important;color: var(--isg-bub-sold-ink) !important}html body .mapboxgl-popup.isg-mappop-wrap.isg-mappop-wrap .mapboxgl-popup-close-button.mapboxgl-popup-close-button{pointer-events: auto !important;right: 8px !important;top: 8px !important;width: 32px !important;height: 32px !important;padding: 0 !important;border: 0 !important;border-radius: 50% !important;background: #fff !important;color: #0c0f24 !important;text-shadow: none !important;box-shadow: none !important;font: 400 22px/32px Roboto,Arial,sans-serif !important;z-index: 2}html body .lofty-status-tag.lofty-status-tag:is(.active,.comingsoon,[class*="coming" i]){background: var(--isg-bub) !important;color: var(--isg-chip-ink) !important}html body .lofty-status-tag.lofty-status-tag:is([class*="conting" i],[class*="pending" i],[class*="contract" i],[class*="bump" i]){background: var(--isg-bub-held) !important;color: var(--isg-bub-held-ink) !important}html body .lofty-status-tag.lofty-status-tag:is([class*="sold" i],[class*="closed" i]){background: var(--isg-bub-sold) !important;color: var(--isg-bub-sold-ink) !important}html body .isg-mm-rng input[type=range]::-webkit-slider-thumb{border-radius: 50%}html body .isg-mm-rng input[type=range]::-moz-range-thumb{border-radius: 50%}';
  if (/^\/(listing|sold-listing|report)\/?$/.test(location.pathname)) st.textContent += 'html body .marker-pop.marker-pop.marker-pop[data-isg-own]{padding: 0 !important;border: 0 !important;background: none !important}html[data-isg-map="sold"] body .marker-pop.marker-pop.marker-pop[data-isg-own]{left: 50% !important;width: var(--isg-card-wide) !important;border-radius: 0 !important;box-shadow: none !important;transform: translateX(-50%) !important}html[data-isg-map="sold"] body .marker-pop[data-isg-own] > :not(.isg-lpop){display: none !important}html[data-isg-map="sold"] body .marker-pop > .isg-lpop{display: flex;flex-direction: column;gap: 8px;max-height: 60vh;overflow-y: auto}html[data-isg-map="sold"] body .site-map .map-box [data-isg-up]{z-index: 999 !important}html body .marker-pop .isg-lpop .isg-mc{display: block !important;margin: 0 !important;padding: 0 !important;border: 0 !important;box-shadow: var(--isg-card-lift)}';
  /* last in the page's order of styles, so it is moved to the end once the page has loaded */
  document.head.appendChild(st);
  window.addEventListener('load', function () { document.head.appendChild(st); });
  function color(n) { return getComputedStyle(document.documentElement).getPropertyValue('--isg-bub' + n).trim(); }
  /* a size from standard.css, so the room a bubble is given always matches the bubble that is drawn */
  function px(n) { return parseFloat(color(n)) || 0; }
  function state(t) { return /sold|closed/i.test(t) ? 'is-sold' : /conting|pending|contract|bump|accepted/i.test(t) ? 'is-held' : ''; }
  function text(e) { return e ? e.textContent.trim() : ''; }
  function esc(t) { var d = document.createElement('i'); d.textContent = t; return d.innerHTML; }

  /* A card's beds, baths, square feet and acres stay on one line (Alex 2026-12-26: "resize specs on cards as not to wrap like this"). Shared by both sites; build.py puts it in each.
     Too long for the card: the gaps close first, then the text shrinks a little, and only then the words shorten to bd, ba, sqft, ac, as in the map lists.
     The line is measured as drawn, so a visitor's larger text setting is counted too. */
  function isgFacts(e) {
    var short = { bed: 'bd', beds: 'bd', bath: 'ba', baths: 'ba', 'sq ft': 'sqft', acre: 'ac', acres: 'ac' }, k = 1;
    function over() { return e.clientWidth ? e.scrollWidth / e.clientWidth : 0; }
    function shrink(floor) {
      for (var i = 0; i < 4 && over() > 1 && k > floor; i++) { k = Math.max(floor, k / over() * .995); e.style.setProperty('--isg-fit', k.toFixed(3)); }
    }
    e.classList.remove('is-tight'); e.style.removeProperty('--isg-fit');
    if (over() <= 1) return;
    e.classList.add('is-tight'); shrink(.86);
    if (over() <= 1) return;
    [].forEach.call(e.children, function (f) { var t = f.lastChild, s = t && t.nodeType === 3 && short[t.nodeValue.trim()]; if (s) t.nodeValue = s; });
    k = 1; e.style.removeProperty('--isg-fit'); shrink(.5);
  }
  /* each line tells when it is first drawn: its own empty animation starts */
  document.addEventListener('animationstart', function (ev) { if (ev.animationName === 'isg-facts') isgFacts(ev.target); });

  /* THE CARD. The site's own card is read and laid out again, so its price, sold price and status rules stay the site's. */
  function card(html) {
    var box = document.createElement('div'); box.innerHTML = html;
    var a = box.querySelector('a.isg-pc'); if (!a || a.classList.contains('isg-mc')) return html;
    var q = function (c) { return a.querySelector('.isg-pc__' + c); }, chip = text(q('st')), town = [].map.call(a.querySelectorAll('.isg-pc__r2 span'), text);
    var names = { bd: 'beds', ba: 'baths', 'sq ft': 'sq ft', acres: 'acres' };
    var facts = text(q('sp')).split('\u00b7').map(function (f) { var m = f.trim().match(/^([0-9.,]+)\s+(.+)$/); return m && names[m[2]] ? '<span class="isg-mc__fact"><b>' + m[1] + '</b>' + (m[1] === '1' ? names[m[2]].replace(/s$/, '') : names[m[2]]) + '</span>' : ''; }).join('');
    var p = q('p'), pic = p && p.getAttribute('style');
    return '<a class="isg-pc isg-mc" href="' + esc(a.getAttribute('href')).replace(/"/g, '&quot;') + '"><span class="isg-mc__photo"' + (pic ? ' style="' + esc(pic).replace(/"/g, '&quot;') + '"' : '') + '>' +
      '<span class="isg-pc__st isg-chip ' + state(chip) + '">' + esc(chip) + '</span></span><span class="isg-mc__body"><span class="isg-mc__price">' + esc(text(q('pr'))) + (q('was') ? '<s>' + esc(text(q('was'))) + '</s>' : '') + (q('pct') ? '<small>' + esc(text(q('pct'))) + '</small>' : '') + '</span>' +
      '<span class="isg-mc__street">' + esc(text(q('ad'))) + '</span><span class="isg-mc__town">' + esc(town[0] || '') + '</span>' +
      (facts ? '<span class="isg-mc__facts">' + facts + '</span>' : '') + '</span><span class="isg-mc__go">View Listing</span></a>';
  }
  function wrap() {
    var I = window.ISG; if (!I || !I.popCard || I.popCard.__std) return;
    var was = I.popCard; I.popCard = function () { var h = was.apply(this, arguments); try { h = card(h); requestAnimationFrame(function () { [].forEach.call(document.querySelectorAll('.isg-mc__facts'), isgFacts); }); return h; } catch (e) { return h; } }; I.popCard.__std = 1;
    /* the site slid the whole map on every hover to make room for the card. With a mouse the card finds its own place and the map holds still. */
    var pan = I.popFit; if (pan) I.popFit = function (map, pop) { if (window.matchMedia('(hover: hover)').matches) place(map, pop); else pan.apply(this, arguments); };
  }
  /* above its bubble, or below, or beside it: the first spot where all of it shows. Margins, because the map library owns the transform. */
  function place(map, pop) {
    var el = pop.getElement && pop.getElement(); if (!el || !el.isConnected) return;
    el.style.margin = '0';
    var m = map.getContainer().getBoundingClientRect(), head = document.querySelector('.sp-header'), under = head && getComputedStyle(head).position === 'fixed' ? head.getBoundingClientRect().bottom : 0;
    var r = el.getBoundingClientRect(), at = map.project(pop.getLngLat()), x = m.left + at.x, y = m.top + at.y, w = r.width, h = r.height, gap = 10;
    var L = m.left + gap, R = m.right - gap - w, T = Math.max(m.top, under) + gap, B = Math.min(m.bottom, innerHeight) - gap - h;
    if (B < T) B = T;
    function hold(v, a, b) { return Math.max(a, Math.min(b, v)); }
    var mid = hold(x - w / 2, L, R), half = hold(y - h / 2, T, B);
    var spot = [[mid, y - h - 24], [mid, y + 12], [x + 34, half], [x - w - 34, half]].filter(function (s) { return s[0] >= L && s[0] <= R && s[1] >= T && s[1] <= B; })[0] || [mid, hold(y - h - 24, T, B)];
    el.style.margin = Math.round(spot[1] - r.top) + 'px 0 0 ' + Math.round(spot[0] - r.left) + 'px';
    if (!pop.__isgHeld) { pop.__isgHeld = 1; map.on('moveend', function () { if (pop.isOpen() && window.matchMedia('(hover: hover)').matches) place(map, pop); }); }
  }

  /* a listings map zooms and pans, and never turns or tilts (Alex 2026-12-24) */
  function flat(map) {
    if (map.dragRotate) map.dragRotate.disable();
    if (map.touchPitch) map.touchPitch.disable();
    ['touchZoomRotate', 'keyboard'].forEach(function (h) { if (map[h] && map[h].disableRotation) map[h].disableRotation(); });
    /* a bubble, a card and its X keep the lifting finger to themselves, so the map believed it was still down, and the next tap anywhere
       dragged the map from the old spot to the new one in a single jump. The map lets go when the last finger does. A glide just started stays. */
    window.addEventListener('touchend', function (ev) {
      if (ev.touches.length || !map.getContainer().contains(ev.target)) return;
      setTimeout(function () { if (!(map.isEasing && map.isEasing())) map.stop(); }, 0);
    }, { capture: true, passive: true });
  }

  /* THE MAP LIBRARY: which map a bubble is on, and the Lake Superior phone map's colors */
  function lib(L) {
    if (!L || !L.Marker || L.__isgStd) return; L.__isgStd = 1;
    var add = L.Marker.prototype.addTo, layer = L.Map.prototype.addLayer;
    L.Marker.prototype.addTo = function (map) {
      var e = this.getElement && this.getElement();
      if (e && e.classList.contains('isg-maplist-pin')) { e.__map = map; if (!map.__isgStd) { map.__isgStd = 1; flat(map); ['moveend', 'zoomend', 'resize'].forEach(function (n) { map.on(n, function () { later(map.getContainer(), 0); }); }); map.on('zoom', function () { later(map.getContainer(), 120); }); } }
      return add.apply(this, arguments);
    };
    /* the library focuses the card's link as it opens, and the browser scrolls the map to show it */
    var show = L.Popup && L.Popup.prototype.addTo;
    if (show) L.Popup.prototype.addTo = function () { if (this.options && /isg-mappop-wrap/.test(this.options.className || '')) this.options.focusAfterOpen = false; return show.apply(this, arguments); };
    L.Map.prototype.addLayer = function (l) {
      var p = l && l.paint;
      if (p && l.id === 'isg-pc') { p['circle-color'] = ['case', ['>', ['get', 'x'], 0], color('-held'), color('')]; p['circle-stroke-width'] = 0; }
      if (p && l.id === 'isg-pn') p['text-color'] = ['case', ['>', ['get', 'x'], 0], color('-held-ink'), color('-ink')];
      if (p && l.id === 'isg-pt') { p['circle-color'] = ['match', ['get', 's'], 1, color('-held'), 2, color('-sold'), color('')]; p['circle-stroke-width'] = 0; }
      /* What's Nearby on listing pages: homes carry a price, shops and towns a name */
      if (p && l.id === 'isg-near-pts') p['circle-color'] = ['case', ['==', ['slice', ['get', 'name'], 0, 1], '$'], color(''), p['circle-color']];
      if (p && l.id === 'isg-hl') { p['circle-color'] = color('-on'); p['circle-stroke-width'] = 0; }
      return layer.apply(this, arguments);
    };
  }

  /* PRICE, DOT OR COUNT. A price shows where there is room for it, a dot where there is not, and a number where several homes share a
     spot. Zooming in makes room, so the dots become prices. Homes for sale choose first. */
  /* one rule for both kinds of map: s has a box r and a middle x, y; true when its price would touch another bubble or sit on a neighbor's spot */
  function crowded(s, set, all) {
    var r = s.r;
    return set.some(function (t) { return t !== r && r[0] < t[2] + 3 && r[2] > t[0] - 3 && r[1] < t[3] + 3 && r[3] > t[1] - 3; }) ||
      all.some(function (t) { return t !== s && t.x > r[0] - 9 && t.x < r[2] + 9 && t.y > r[1] - 9 && t.y < r[3] + 9; });
  }
  function box4(x, y, w, h) { return [x - w / 2, y - h / 2, x + w / 2, y + h / 2]; }
  var due = new Map();
  function later(box, wait) { if (due.has(box)) { if (wait) return; clearTimeout(due.get(box)); } due.set(box, setTimeout(function () { due.delete(box); try { seat(box); } catch (e) { } }, wait)); }
  function seat(box) {
    var rank = { '': 0, 'is-held': 1, 'is-sold': 2 }, size = px('-size'), tall = px('-tall'), dot = px('-dot'), round = px('-many'), set = [], spots = [];
    [].forEach.call(box.querySelectorAll('.isg-maplist-pin'), function (e) {
      if (!e.__map || !e.__ll) return;
      dress(e); e.classList.remove('is-under', 'is-many', 'is-dot'); e.__in = null;
      if (e.style.display === 'none') return;
      var p = e.__map.project(e.__ll); spots.push({ e: e, x: p.x, y: p.y, w: e.__price.length * size * .6 + 13, k: rank[e.__state] });
    });
    spots.sort(function (a, b) { return a.k - b.k || a.y - b.y || a.x - b.x; });
    /* homes nearly on top of each other are one number */
    var lead = [];
    spots.forEach(function (s) { var l = lead.filter(function (t) { return Math.hypot(t.x - s.x, t.y - s.y) < 13; })[0]; if (l) l.all.push(s); else { s.all = [s]; lead.push(s); } });
    /* a number that would touch another number, or cover a dot, takes it in */
    function touch() {
      for (var i = 0; i < lead.length; i++) for (var j = i + 1; j < lead.length; j++) {
        var s = lead[i], t = lead[j], big = (s.all.length > 1) + (t.all.length > 1);
        if (big && Math.hypot(t.x - s.x, t.y - s.y) < (big > 1 ? round + 2 : round - 4)) { s.all = s.all.concat(t.all); lead.splice(j, 1); return true; }
      }
    }
    while (touch()) { }
    lead.forEach(function (s) {
      var many = s.all.length > 1, w = many ? round : s.w, h = many ? round : tall;
      s.r = box4(s.x, s.y, w, h);
      if (many) { s.e.textContent = s.all.length; s.e.classList.add('is-many'); s.e.__in = s.all.map(function (t) { return t.e; }); s.e.title = s.all.length + ' homes here'; s.all.slice(1).forEach(function (t) { t.e.classList.add('is-under'); }); set.push(s.r); }
      else { s.e.textContent = s.e.__price; s.e.removeAttribute('title'); }
    });
    lead.forEach(function (s) {
      if (s.all.length > 1) return;
      if (crowded(s, set, lead)) { s.e.classList.add('is-dot'); set.push(box4(s.x, s.y, dot, dot)); } else set.push(s.r);
    });
  }
  function dress(e) {
    if (e.__price !== undefined) return;
    e.__state = state(e.__g || ''); e.__price = (e.__state === 'is-sold' ? 'Sold ' : '') + text(e); e.textContent = e.__price;
    e.classList.add('isg-bub'); if (e.__state) e.classList.add(e.__state);
  }
  /* THE SEARCH PAGES draw Lofty's own bubbles. Same rule: a price where it fits, a dot where it does not, homes for sale first. */
  var soon = 0;
  var results = /^\/(listing|sold-listing|report)\/?$/.test(location.pathname), sold = /^\/sold-listing/.test(location.pathname);
  if (sold) document.documentElement.setAttribute('data-isg-map', 'sold');
  /* THE NUMBERED CIRCLES on Lofty's search maps say only how many homes, so their color comes from what the search asks for: all sold gray, all contingent
     or pending blue, anything else amber. Sold is a page address on idx (/sold-listing and every place under it, a single sold home aside) and status=sold on northernwi.realestate.
     Shared by both sites; build.py puts it in each. Reads the address again only when it has changed. */
  var asked = null;
  function circles() {
    var at = location.pathname + location.search; if (at === asked) return; asked = at;
    var q = new URLSearchParams(location.search), c = {}, is = '', root = document.documentElement;
    try { c = JSON.parse(q.get('condition') || '{}') || {}; } catch (e) { c = {}; }
    var picked = [].concat(c.listingStatus || c.listingstatus || []).join(',').split(',').filter(Boolean);
    if (/^\/sold-listing(?!\/detail)(\/|$)/.test(location.pathname) || q.get('status') === 'sold') is = 'sold';
    else if (picked.length && picked.every(function (s) { return /pending|contingent|contract|bump/i.test(s); })) is = 'held';
    if (is) root.setAttribute('data-isg-many', is); else root.removeAttribute('data-isg-many');
  }
  if (results) circles();
  function search(wait) { clearTimeout(soon); soon = setTimeout(function () {
    var dot = px('-dot'), set = [], all = [].map.call(document.querySelectorAll('.marker-house > .marker-shape'), function (e) { e.classList.remove('is-dot'); return { e: e, k: state(e.className) ? 1 : 0 }; });
    all.forEach(function (s) { var r = s.e.getBoundingClientRect(); s.w = r.width; s.x = r.left + r.width / 2; s.y = r.top + r.height / 2; s.r = [r.left, r.top, r.right, r.bottom]; });
    all = all.filter(function (s) { return s.w; }).sort(function (a, b) { return a.k - b.k || a.y - b.y || a.x - b.x; });
    all.forEach(function (s) { s.dot = crowded(s, set, all); set.push(s.dot ? box4(s.x, s.y, dot, dot) : s.r); });
    all.forEach(function (s) { s.e.classList.toggle('is-dot', s.dot); });
  }, wait); }

  /* THE SOLD SEARCH: Lofty's small popup there has no button, so its facts are laid out again as the shared card. The town is only in the link. */
  function soldCard(a) {
    var q = function (c) { return a.querySelector(c); }, img = q('img'), addr = text(q('.addr')), slug = (a.pathname.match(/detail\/[0-9]+\/(.+?)-([A-Z]{2})\/?$/) || []), street = addr.replace(/[^A-Za-z0-9]+/g, '-').replace(/-$/, '');
    var town = slug[1] && slug[1].indexOf(street + '-') === 0 ? slug[1].slice(street.length + 1).replace(/-/g, ' ') + ', ' + slug[2] : '';
    var facts = [].map.call(a.querySelectorAll('.desc-span'), function (f) { var m = text(f).match(/^([0-9.,]+)\s+(.+)$/); return m ? '<span class="isg-mc__fact"><b>' + m[1] + '</b>' + esc(m[2].toLowerCase().replace('sqft', 'sq ft')) + '</span>' : ''; }).join('');
    var c = document.createElement('a'); c.className = 'isg-mc'; c.href = a.href; if (a.target) { c.target = a.target; c.rel = 'noopener noreferrer'; }
    c.innerHTML = '<span class="isg-mc__photo"><span class="isg-chip is-sold">Sold</span></span><span class="isg-mc__body"><span class="isg-mc__price">' + esc(text(q('.price'))) + '</span><span class="isg-mc__street">' + esc(addr) + '</span>' + (town ? '<span class="isg-mc__town">' + esc(town) + '</span>' : '') + (facts ? '<span class="isg-mc__facts">' + facts + '</span>' : '') + '</span><span class="isg-mc__go">View Listing</span>';
    if (img && img.src) c.firstChild.style.backgroundImage = 'url("' + img.src + '")';
    return c;
  }
  function soldPop(m, tries) {
    var pop = m.querySelector('.marker-pop'), homes = pop ? [].slice.call(pop.querySelectorAll('.house-list a[href]')) : [];
    if (!homes.length) { if (tries < 10) setTimeout(function () { if (m.matches(':hover') || m.querySelector('.marker-pop')) soldPop(m, tries + 1); }, 60); return; }
    var key = homes.map(function (a) { return a.href; }).join(), old = pop.querySelector(':scope > .isg-lpop');
    if (!old || old.__key !== key) {
      if (old) old.remove();
      old = document.createElement('div'); old.className = 'isg-lpop'; old.__key = key;
      homes.forEach(function (a) { old.appendChild(soldCard(a)); });
      pop.appendChild(old); pop.setAttribute('data-isg-own', '');
    }
    standBy(m, pop);
  }
  /* above the bubble, below it, or beside it: wherever all of the card fits on the map */
  function standBy(m, pop) {
    var set = function (n, v) { pop.style.setProperty(n, v, 'important'); }, map = (m.closest('.site-map') || document.body).getBoundingClientRect(), r = m.getBoundingClientRect();
    var head = document.querySelector('.sp-header'), top = Math.max(map.top, head && getComputedStyle(head).position === 'fixed' ? head.getBoundingClientRect().bottom : 0) + 8, bottom = Math.min(map.bottom, innerHeight) - 8, h = pop.offsetHeight, w = pop.offsetWidth, mid = r.left + r.width / 2, over = r.top - 10 - h >= top, under = r.bottom + 10 + h <= bottom;
    var right = map.right - r.right >= w + 16, beside = !over && !under && (right || r.left - map.left >= w + 16);
    set('bottom', over || (!under && !beside) ? 'calc(100% + 10px)' : 'auto');
    set('top', beside ? Math.max(top, Math.min(bottom - h, r.top - h / 2)) - r.top + 'px' : over || !under ? 'auto' : 'calc(100% + 10px)');
    set('margin-left', (beside ? (right ? 1 : -1) * (r.width / 2 + 6 + w / 2) : mid - w / 2 < map.left + 8 ? map.left + 8 - mid + w / 2 : mid + w / 2 > map.right - 8 ? map.right - 8 - mid - w / 2 : 0) + 'px');
  }
  if (/^\/sold-listing\/?$/.test(location.pathname)) ['mouseover', 'click'].forEach(function (n) {
    document.addEventListener(n, function (ev) { var m = ev.target.closest && ev.target.closest('.marker-house'); if (m && !(ev.target.closest('.isg-lpop'))) setTimeout(function () { soldPop(m, 0); }, n === 'click' ? 60 : 0); }, true);
  });

  /* the bubble under the pointer, and its card, sit above the others. Marked by hand: a :has() rule here made every page slow. */
  if (results) document.addEventListener('mouseover', function (ev) {
    var m = ev.target.closest && ev.target.closest('.marker-house'), e = m;
    [].forEach.call(document.querySelectorAll('[data-isg-up]'), function (u) { if (!m || !u.contains(m)) u.removeAttribute('data-isg-up'); });
    while (sold && e && (e = e.parentElement) && !e.matches('.map-box')) e.setAttribute('data-isg-up', '');
  }, { capture: true, passive: true });

  /* THE FOR-SALE SEARCH. Lofty slid the map on every hover to make room above the bubble, and opened a card on every bubble the pointer crossed.
     With a mouse the map holds still, the card finds its own place, and it waits for the pointer to rest. */
  if (results) {
    var pressed = 0, pause = 0, fine = function () { return window.matchMedia('(hover: hover)').matches; };
    var hold = function () {
      var P = window.H && window.H.Map && window.H.Map.prototype; if (!P || P.__isgHold) return; P.__isgHold = 1;
      var go = P.setCenter; P.setCenter = function () { return fine() && Date.now() - pressed > 700 && document.querySelector('.marker-house:hover') ? this : go.apply(this, arguments); };
    };
    document.addEventListener('pointerdown', function () { pressed = Date.now(); }, { capture: true, passive: true });
    document.addEventListener('mouseenter', function (ev) {
      var e = ev.target; if (e.nodeType !== 1 || !ev.isTrusted || !fine() || !e.matches('.marker-house')) return;
      hold(); ev.stopImmediatePropagation(); clearTimeout(pause);
      pause = setTimeout(function () { if (e.isConnected && e.matches(':hover')) { e.dispatchEvent(new MouseEvent('mouseenter')); seated(e); } }, 110);
    }, true);
    /* runs after the site's own placing, in the same breath, so the card is never seen in two spots */
    var seated = function (e) { var own = fine() && !sold && e.querySelector('.marker-pop > .isg-lpop'); if (own && own.offsetHeight) standBy(e, own.parentNode); };
    document.addEventListener('mouseover', function (ev) { var e = ev.target.closest && ev.target.closest('.marker-house'); if (e) seated(e); });
    new MutationObserver(function (l) { l.forEach(function (m) { if (m.target.matches('.marker-pop')) { var e = m.target.closest('.marker-house'); if (e && !m.target.__seating) { m.target.__seating = 1; seated(e); setTimeout(function () { m.target.__seating = 0; }, 0); } } }); }).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['class', 'data-isg'] });
  }

  /* a zoom moves the bubbles without redrawing them, so they are seated again once it settles */
  if (results) {
    search(0);
    var calm = 0, settle = function (ev) { if (!(ev.target.closest && ev.target.closest('.site-map'))) return; search(300); clearTimeout(calm); calm = setTimeout(function () { search(0); }, 1200); };
    ['wheel', 'click', 'touchend'].forEach(function (n) { document.addEventListener(n, settle, { capture: true, passive: true }); });
  }

  /* CALM. Sweeping the pointer across a map must not flash things on and off (Alex 2026-12-23: "a strobey flickering nightmare").
     A bubble opens its card, and a town lights up, only when the pointer rests there; what leaves fades out as what arrives fades in. */
  var REST = 110, HOT = '.isg-gpt,.isg-maplist-pin,.isg-whp,.isg-lotmap__pin', still = window.matchMedia('(prefers-reduced-motion: reduce)').matches, rest = 0;
  function mouse(ev) { return ev.isTrusted && window.matchMedia('(hover: hover)').matches && (!ev.pointerType || ev.pointerType === 'mouse'); }
  ['mouseenter', 'pointerenter'].forEach(function (n) {
    document.addEventListener(n, function (ev) {
      var e = ev.target; if (e.nodeType !== 1 || !mouse(ev) || !e.matches(HOT) || e.matches('.is-many')) return;
      /* a lake price listens for the pointer, every other bubble for the mouse */
      if (n !== (e.matches('.isg-whp') ? 'pointerenter' : 'mouseenter')) return;
      ev.stopImmediatePropagation(); clearTimeout(rest);
      var x = ev.clientX, y = ev.clientY;
      rest = setTimeout(function () { if (e.isConnected && e.matches(':hover')) e.dispatchEvent(new (n === 'mouseenter' ? MouseEvent : PointerEvent)(n, { clientX: x, clientY: y, pointerType: 'mouse' })); }, REST);
    }, true);
  });
  function fade(e, from, to, ms) { return e.animate ? e.animate([{ opacity: from }, { opacity: to }], { duration: still ? 1 : ms, easing: 'ease-out', fill: 'forwards' }) : null; }
  function ghost(e, home, next) {
    e.classList.add('isg-fading'); [].forEach.call(e.querySelectorAll('[id]'), function (i) { i.removeAttribute('id'); });
    home.insertBefore(e, next && next.parentNode === home ? next : null);
    var a = fade(e, 1, 0, 160); if (a) a.onfinish = function () { e.remove(); }; else e.remove();
  }
  /* a card taken off the page leaves a copy that fades */
  function gone(m) {
    /* roads on the Lake Superior map: the old ones stay until the new ones are in, so a road both share never blinks */
    if (!still && m.target.matches && m.target.matches('.isg-gqr:not(.isg-fading),.isg-grt:not(.isg-fading)') && m.target.parentNode) {
      var was = m.target.cloneNode(false); was.classList.add('isg-fading'); [].forEach.call(m.removedNodes, function (n) { if (!n.isConnected) was.appendChild(n); });
      if (was.firstChild) { m.target.parentNode.insertBefore(was, m.target); was.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, delay: 220, fill: 'both' }).onfinish = function () { was.remove(); }; }
      return;
    }
    [].forEach.call(m.removedNodes, function (n) {
      if (n.nodeType !== 1 || still || n.classList.contains('isg-fading') || !n.matches('.isg-whc,.isg-mappop-wrap') || !m.target.isConnected) return;
      if (n.isConnected) return;
      var c = n.cloneNode(true); ghost(c, m.target, m.nextSibling);
    });
  }

  /* Lake Superior: crossing the shore redrew the town box, its shading and the roads at every step. Now a town waits for the pointer to rest,
     and nothing about it changes while a home's card is open. */
  function shore() {
    var band = null, wait = 0, now = null, want = null;
    function town(t) { var e = t && t.closest && t.closest('[data-t]'); return e ? e.getAttribute('data-t') : null; }
    function open() { return document.querySelector('.isg-sec-hero > .isg-glc.is-on'); }
    document.addEventListener('mousemove', function (ev) {
      var t = ev.target, b = t.closest && t.closest('.isg-gband'); if (!b || !mouse(ev) || b.classList.contains('is-stack')) return;
      ev.stopImmediatePropagation(); band = b;
      if (open() || t.closest('.isg-gpt,.isg-gcl')) { clearTimeout(wait); want = now; return; }
      var to = town(t); if (to === want) return;
      want = to; clearTimeout(wait); if (to === now) return;
      wait = setTimeout(function () { if (open() || !t.isConnected) { want = now; return; } swap(b, function () { t.dispatchEvent(new MouseEvent('mousemove', { bubbles: true })); }); now = to; }, to ? 140 : 320);
    }, true);
    document.addEventListener('mouseleave', function (ev) { if (ev.target.nodeType === 1 && ev.target.matches('.isg-gband')) { clearTimeout(wait); now = want = null; } }, true);
    function swap(b, go) {
      var box = b.querySelector('.isg-wibox:not(.isg-fading)'), on = box && box.classList.contains('is-on'), old = on && !still ? box.cloneNode(true) : null;
      go();
      if (old) { ghost(old, b); if (box.classList.contains('is-on')) fade(box, 0, 1, 200).onfinish = function () { this.cancel(); }; }
    }
    /* the card goes where it leaves the town box alone, so opening one changes nothing else */
    new MutationObserver(function (l) {
      l.forEach(function (m) {
        var c = m.target; if (!c.matches || !c.matches('.isg-sec-hero > .isg-glc.is-on') || (m.oldValue || '').indexOf('is-on') > -1) return;
        var box = document.querySelector('.isg-gband:not(.is-stack) .isg-wibox.is-on:not(.isg-fading)'); if (!box) return;
        var dot = document.querySelector('.isg-gpt:hover'), r = c.getBoundingClientRect(), k = box.getBoundingClientRect(), d = dot && dot.getBoundingClientRect(), head = document.querySelector('.sp-header'), top = head ? head.getBoundingClientRect().bottom + 6 : 8;
        function hits(x, y) { return x < k.right + 8 && x + r.width > k.left - 8 && y < k.bottom + 8 && y + r.height > k.top - 8; }
        if (!d || !hits(r.left, r.top)) return;
        var mid = d.left + d.width / 2 - r.width / 2, half = d.top + d.height / 2 - r.height / 2, tries = [[mid, d.top - r.height - 8], [mid, d.bottom + 8], [d.right + 10, half], [d.left - r.width - 10, half], [d.right + 10, d.top - r.height], [d.left - r.width - 10, d.top - r.height], [d.right + 10, d.bottom], [d.left - r.width - 10, d.bottom]];
        for (var i = 0; i < tries.length; i++) {
          var x = tries[i][0], y = tries[i][1];
          if (x > 8 && x + r.width < document.documentElement.clientWidth - 8 && y > top && y + r.height < innerHeight - 4 && !hits(x, y)) { c.style.left = parseFloat(c.style.left) + x - r.left + 'px'; c.style.top = parseFloat(c.style.top) + y - r.top + 'px'; return; }
        }
      });
    }).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true });
  }
  if (/^\/wi\/lake-superior\/?$/.test(location.pathname)) shore();

  /* a number opens up: the map moves in on its homes, or lists them when they share one spot */
  function many(ev) { var e = ev.target && ev.target.closest && ev.target.closest('.isg-maplist-pin.is-many'); return e && e.__in ? e : null; }
  ['mouseenter', 'mouseover'].forEach(function (n) { document.addEventListener(n, function (ev) { if (ev.target.nodeType === 1 && many(ev)) ev.stopImmediatePropagation(); }, { capture: true, passive: true }); });
  document.addEventListener('click', function (ev) {
    var e = many(ev), key = ev.target.closest && ev.target.closest('.isg-maplegend');
    if (key) { var host = key.closest('.mapboxgl-map') || key.parentNode; setTimeout(function () { later(host, 0); }, 30); }
    if (!e) return;
    ev.stopImmediatePropagation(); ev.preventDefault(); open(e);
  }, true);
  /* the map's own code answers a finger lifting off a price before any click comes, so a number has to answer there too */
  var down = null;
  document.addEventListener('touchstart', function (ev) { var t = ev.touches[0]; down = null; if (many(ev)) { if (ev.touches.length === 1) down = [t.clientX, t.clientY]; ev.stopImmediatePropagation(); } }, { capture: true, passive: true });
  document.addEventListener('touchend', function (ev) {
    var e = many(ev), t = ev.changedTouches[0]; if (!e) return;
    ev.stopImmediatePropagation();
    if (!down || Math.abs(t.clientX - down[0]) + Math.abs(t.clientY - down[1]) > 12) return;
    down = null; ev.preventDefault(); open(e);
  }, { capture: true, passive: false });
  /* the X only closes: without this the same tap also lands on the listing link under it */
  document.addEventListener('touchend', function (ev) {
    var x = ev.target.closest && ev.target.closest('.isg-mappop-wrap .mapboxgl-popup-close-button'); if (!x) return;
    ev.preventDefault(); ev.stopImmediatePropagation(); x.click();
  }, { capture: true, passive: false });
  /* a list never runs past the edge of its map: it is no taller than the map, and the map slides over to show all of it */
  function fit(pop, map) {
    var el = pop.getElement(), m = map.getContainer().getBoundingClientRect(), list = el.querySelector('.isg-pc--list'), gap = 10;
    if (list) list.style.setProperty('max-height', Math.min(m.height - 2 * gap - 16, innerHeight * .6) + 'px', 'important');
    if (window.matchMedia('(hover: hover)').matches) return place(map, pop);
    var r = el.getBoundingClientRect(), x = r.right > m.right - gap ? r.right - m.right + gap : r.left < m.left + gap ? r.left - m.left - gap : 0, y = r.bottom > m.bottom - gap ? r.bottom - m.bottom + gap : r.top < m.top + gap ? r.top - m.top - gap : 0;
    if (x || y) map.panBy([x, y], { duration: 0 });
  }
  function open(e) {
    [].forEach.call(document.querySelectorAll('.isg-mappop-wrap'), function (w) { w.remove(); });
    var map = e.__map, x = e.__in.map(function (t) { return t.__ll[0]; }), y = e.__in.map(function (t) { return t.__ll[1]; }), a = [Math.min.apply(0, x), Math.min.apply(0, y)], b = [Math.max.apply(0, x), Math.max.apply(0, y)];
    if (Math.max(b[0] - a[0], b[1] - a[1]) > .0004 && map.getZoom() < map.getMaxZoom() - .5) { map.fitBounds([a, b], { padding: 90, maxZoom: Math.min(map.getMaxZoom(), map.getZoom() + 4), duration: 600 }); return; }
    var L = window.__isgGL || window.mapboxgl;
    window.__isgPopSticky = true;
    var pop = new L.Popup({ closeButton: false, closeOnClick: true, offset: 16, maxWidth: '330px', className: 'isg-mappop-wrap' }).setLngLat(e.__ll).setHTML(window.ISG.popCard(e.__in.map(function (t) { return t.__l; }))).addTo(map);
    fit(pop, map);
  }

  /* the map library puts the focus on a card as it opens; its ring is for people moving by keyboard */
  document.addEventListener('keydown', function () { document.documentElement.setAttribute('data-isg-keys', ''); }, true);
  ['pointerdown', 'pointermove'].forEach(function (n) { document.addEventListener(n, function () { if (document.documentElement.hasAttribute('data-isg-keys')) document.documentElement.removeAttribute('data-isg-keys'); }, { capture: true, passive: true }); });

  /* what the maps draw is dressed as it arrives, before it is painted */
  var OURS = '.isg-maplist-pin,.isg-maplegend__dot,.isg-gpt,.marker-house,.isg-lpop';
  function look(n) {
    /* one question for everything a page adds; almost all of it is not a map, and stops here */
    if (n.nodeType !== 1 || !(n.matches(OURS) || (n.firstElementChild && n.querySelector(OURS)))) return;
    var c = n.classList, all = function (s) { return n.matches(s) ? [n] : n.querySelectorAll(s); };
    [].forEach.call(all('.isg-maplist-pin'), function (e) { if (e.__map) later(e.__map.getContainer(), 0); });
    [].forEach.call(all('.isg-maplegend__dot:not(.isg-maplegend__dot--comm)'), function (d) { c = d.classList; c.add('isg-bubkey'); var s = state(d.parentNode ? text(d.parentNode) : ''); if (s) c.add(s); });
    if (all('.marker-house').length) search(60);
    [].forEach.call(all('.isg-lpop'), function (p) { if (p.parentNode) p.parentNode.setAttribute('data-isg-own', ''); });
    [].forEach.call(all('.isg-gpt'), function (g) { if (g.__gs && g.__gs.length && g.__gs.every(function (e) { return e[5]; })) g.classList.add('is-held'); });
  }
  /* the /wi/ map has no listing bubbles and its hover is frame-sensitive: nothing watches that page */
  if (/^\/wi\/?$/.test(location.pathname)) return;
  new MutationObserver(function (list) { if (results) circles(); wrap(); lib(window.mapboxgl); lib(window.__isgGL); list.forEach(function (m) { [].forEach.call(m.addedNodes, look); if (results && m.removedNodes.length && m.target.matches && m.target.matches('[data-isg-own]') && !m.target.querySelector(':scope > .isg-lpop')) m.target.removeAttribute('data-isg-own'); if (m.removedNodes.length) gone(m); }); }).observe(document.documentElement, { childList: true, subtree: true });
  /* town maps draw the moment the map library arrives, before the timer below can look: this runs ahead of the page's own load handler */
  document.addEventListener('load', function (e) { if (e.target && e.target.tagName === 'SCRIPT') { wrap(); lib(window.mapboxgl); lib(window.__isgGL); } }, true);
  var n = 0, t = setInterval(function () { wrap(); lib(window.mapboxgl); lib(window.__isgGL); if (++n > 600 || (window.ISG && ISG.popCard && ISG.popCard.__std && window.__isgGL && window.__isgGL.__isgStd)) clearInterval(t); }, 50);
})();
