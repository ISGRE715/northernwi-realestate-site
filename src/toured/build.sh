#!/bin/sh
# Joins the address matcher, the styles and the note into one file named by its contents. No backslashes needed by the site boxes: they only load it.
set -e
cd "$(dirname "$0")"; T=$(mktemp)
{ echo '(function(){'; cat addr.js keys.js; node -e 'var c=require("fs").readFileSync("toured.css","utf8").replace(/\s*\n\s*/g,"");console.log("var isgTourStyle="+JSON.stringify(c)+";")'; cat toured.js; echo '})();'; } > "$T.js"
npx --yes terser "$T.js" -c -m -o "$T.min"
H=$(sha256sum "$T.min" | cut -c1-8); cp "$T.min" "../../js/isg-toured-$H.min.js"; echo "js/isg-toured-$H.min.js"
