#!/bin/bash
# P2.sh label steps w h scale page : with the new block
cd /home/claude/lab; GDK_SCALE=${5:-3} METER=meter.js,touch.js timeout 200 node wk.js --page ${6:-home} --engine safari --w $3 --h $4 --secs 15 --steps $2.js --overrides ov_ss.json --label $1 </dev/null 2>&1 | grep "steps:\|READ ERR" | sed "s/^/$1 /"
