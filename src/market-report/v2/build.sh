#!/bin/sh
# TERSER=/path/to/terser sh src/market-report/v2/build.sh  -> js/isg-rpt-<hash>.min.js
cd "$(dirname "$0")/../../.."; T=$(mktemp)
"${TERSER:-terser}" src/market-report/v2/isg-rpt.js -c -m --comments false -o $T; H=$(sha1sum $T | cut -c1-8); cp $T js/isg-rpt-$H.min.js; ls -l js/isg-rpt-$H.min.js
