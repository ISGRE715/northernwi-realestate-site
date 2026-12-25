import json,glob
t=json.load(open(glob.glob('/tmp/claude-tool-results/c998dba0*/mcp-remote*dnjaoagavpia*')[0]))[0]['text'];d=json.loads(json.JSONDecoder().raw_decode(t)[0])
for l in d:print(l,d[l]['k'],d[l]['n'],d[l].get('more'),len(d[l]['f']),d[l]['f'][0][0])
json.dump(d,open('areas.json','w'))
