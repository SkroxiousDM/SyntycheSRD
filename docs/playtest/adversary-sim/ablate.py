#!/usr/bin/env python3
"""Compare player tactics (PLAYTEST): one foe tag, one seed, starts even, 2 and 4 higher."""
import statistics as st
import adversary_sim as a
from multiprocessing import Pool
V={'direct':None,'clever':(.55,.20,0,.25),'weakness only':(.75,.25,0,0),'clever, 10% Maneuver':(.70,.20,0,.10)}
def go(j):
    name,key,n,foes,off=j
    if name=='direct': return name,a.cell((key,n,foes,off,'direct',1,False,11,20000))['win']
    a.STYLE['clever']=V[name]
    return name,a.cell((key,n,foes,off,'clever',1,False,11,20000))['win']
if __name__=='__main__':
    L=[l for l in a.lineups() if l[0].startswith(('few','many')) and l[3] in (0,2,4)]
    with Pool() as p: r=p.map(go,[(v,)+l for v in V for l in L],chunksize=1)
    for v in V: print(v, round(100*st.mean(w for n,w in r if n==v),1), len(L))
