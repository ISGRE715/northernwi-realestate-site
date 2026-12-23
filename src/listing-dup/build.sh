#!/bin/sh
# Joins the matcher, the styles and the notice into one file named by its contents. Prints the file name.
set -e
cd "$(dirname "$0")"; T=$(mktemp)
{ echo '(function(){'; cat match.js; node -e 'var c=require("fs").readFileSync("dup.css","utf8").replace(/\/\*[^]*?\*\//g,"").replace(/\s*\n\s*/g,"");console.log("var st=document.createElement(\"style\");st.id=\"isg-dup-css\";st.textContent="+JSON.stringify(c).replace(/\\"/g,"\x27")+";document.head.appendChild(st);")'; cat dup.js; echo '})();'; } > "$T.js"
npx --yes terser "$T.js" -c -m -o "$T.min"
H=$(sha256sum "$T.min" | cut -c1-8); cp "$T.min" "../../js/isg-listing-dup-$H.min.js"; echo "js/isg-listing-dup-$H.min.js"
