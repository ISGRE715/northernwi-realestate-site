#!/bin/sh
# TERSER=/path/to/terser sh src/our-sales/build.sh  -> js/isg-team-<hash>.min.js
cd "$(dirname "$0")/../.."; T=$(mktemp); sed '/__isgTeamTest/d' src/our-sales/isg-team.js > $T
"${TERSER:-terser}" $T -c -m --comments false -o $T.min; H=$(sha1sum $T.min | cut -c1-8); cp $T.min js/isg-team-$H.min.js; ls -l js/isg-team-$H.min.js
