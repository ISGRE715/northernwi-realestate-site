# job.sh name w h from tos
export NODE_PATH=$(npm root -g);mkdir -p r/$1;cd r/$1;sed "s#./nav.js#../../nav.js#" ../../n2.js>n2.js;timeout 75 node n2.js "$2" "$3" "$4" "$5">log 2>&1;echo "== $1";cut -c1-900 log
