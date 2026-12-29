# Adds the river link to the listing detail file. sh src/river-link/pack.sh js/isg-listing-detail-{base}.min.js {commit holding water-names/rivers} {terser}
sed "s#@@BASE@@#https://cdn.jsdelivr.net/gh/ISGRE715/northernwi-realestate-site@$2/water-names/rivers/#" src/river-link/link.js > /tmp/rl.js
"$3" /tmp/rl.js -c -m -o /tmp/rl.min.js
{ cat "$1"; printf '\n'; cat /tmp/rl.min.js; } > /tmp/ld.js
h=$(sha256sum /tmp/ld.js | cut -c1-8); cp /tmp/ld.js "js/isg-listing-detail-$h.min.js"; echo "js/isg-listing-detail-$h.min.js"
