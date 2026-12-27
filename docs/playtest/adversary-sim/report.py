#!/usr/bin/env python3
"""Summarise results.json. All numbers PLAYTEST.

Per-fight rows give player win %: direct 1 tag, direct 2 tags, clever 1 tag, clever 2 tags.
Marshal rows add the phase-locked Covering Move (direct, 1 and 2 tags). The last block gives
(lowest, highest) win % by tags, style, party size and start gap.
"""
import json, collections, statistics as st
R=json.load(open('results.json'))
K=collections.defaultdict(list)
for r in R: K[(r['key'],r['style'],r['tags'],r['locked'])].append(r)
print('max seed gap', max(abs(v[0]['win']-v[1]['win']) for v in K.values()), 'max stall', max(r['stall'] for r in R))
def avg(k,f): return st.mean(x[f] for x in K[k])
def band(off): return 'Easy' if off<=-3 else 'Standard' if off<=2 else 'Hard' if off<=5 else 'Deadly'
keys=[]
for r in R:
    if r['key'] not in keys: keys.append(r['key'])
def off(k): return K[(k,'direct',1,False)][0]['off']
for k in keys:
    row=[k,off(k)]
    for sty in ('direct','clever'):
        for t in (1,2): row.append(round(100*avg((k,sty,t,False),'win')))
    if 'Marshal' in k: row+=['locked',round(100*avg((k,'direct',1,True),'win')),round(100*avg((k,'direct',2,True),'win'))]
    row+=['| vol',round(avg((k,'direct',1,False),'volleys'),1),'inj',round(avg((k,'direct',1,False),'injuries'),1),'woe',round(avg((k,'direct',1,False),'woe'),1),'calls',round(avg((k,'direct',1,False),'calls'),1),'mut',round(100*avg((k,'direct',1,False),'mutual')),'rem',round(100*avg((k,'direct',1,False),'remain'))]
    print(*row)
print()
for t in (1,2):
  for sty in ('direct','clever'):
    for n in (3,4,5,6):
        b=collections.defaultdict(list)
        for k in keys:
            if k.startswith(('few','many')) and K[(k,sty,t,False)][0]['n']==n: b[off(k)].append(avg((k,sty,t,False),'win'))
        print(t,sty,n,{o:(round(100*min(v)),round(100*max(v))) for o,v in sorted(b.items())})
