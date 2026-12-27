#!/bin/sh
# Joins the matcher, the styles and the notice into one file named by its contents. Prints the file name.
set -e
cd "$(dirname "$0")"; T=$(mktemp)
{ echo '(function(){'; cat match.js rec.js; node -e 'var c=require("fs").readFileSync("dup.css","utf8").replace(/\/\*[^]*?\*\//g,"").replace(/\s*\n\s*/g,"");console.log("var isgDupStyle=document.createElement(\"style\");isgDupStyle.id=\"isg-dup-css\";isgDupStyle.textContent="+JSON.stringify(c).replace(/\\"/g,"\x27")+";")'; cat dup.js; echo '})();'; } > "$T.js"
npx --yes terser "$T.js" -c -m -o "$T.min"
H=$(sha256sum "$T.min" | cut -c1-8); cp "$T.min" "../../js/isg-listing-dup-$H.min.js"; echo "js/isg-listing-dup-$H.min.js"
