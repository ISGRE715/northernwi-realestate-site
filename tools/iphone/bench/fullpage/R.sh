#!/bin/bash
# R.sh fold engine script label scale [shot]
cd /home/claude/lab; NEWFOLD=$PWD/$1.html GDK_SCALE=$5 METER=meter.js,touch.js timeout 170 node wk.js --page wi --engine $2 --w 390 --h 700 --secs 14 --overrides ov.json --after $3.js --label $4 $6 </dev/null 2>&1 | tail -1
