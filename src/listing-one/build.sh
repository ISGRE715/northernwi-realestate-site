#!/bin/sh
# Joins the matcher, the picker and the search page part into js/isg-listing-one-{hash}.min.js. Prints the file name.
set -e
cd "$(dirname "$0")"; T=$(mktemp)
{ echo '(function(){'; cat match.js one.js; echo 'window.ISG_ONE=ISG_ONE;'; cat search.js; echo '})();'; } > "$T.js"
npx --yes terser "$T.js" -c -m -o "$T.min"
if grep -q '\\' "$T.min"; then echo 'STOP: backslash in the build' >&2; exit 1; fi
H=$(sha256sum "$T.min" | cut -c1-8); cp "$T.min" "../../js/isg-listing-one-$H.min.js"; echo "js/isg-listing-one-$H.min.js"
