#!/usr/bin/env python3
"""Seeded Monte Carlo of Syntyche scripted Fights against adversary cards. All numbers PLAYTEST."""
import random, sys, json, math, itertools
from multiprocessing import Pool

# name: grit, fight value, (A,D,F,M), traits, disarmable asset tag, kind
CARDS = {
 'Raider':   dict(grit=3, val=6,  r=(2,1,-1,1), sp={'volley'}, asset=True,  kind='minion', dead=True),
 'Hound':    dict(grit=3, val=3,  r=(1,1,None,2), sp={'hitrun','pack'}, asset=False, kind='minion'),
 'Knife':    dict(grit=3, val=2,  r=(1,-1,2,1), sp={'trick'}, asset=True, kind='minor'),
 'Veteran':  dict(grit=5, val=10, r=(4,2,0,2), sp={'heavy','last','callgun'}, asset=True, kind='est'),
 'Gun':      dict(grit=3, val=6,  r=(2,1,-1,1), sp={'volley'}, asset=True, kind='minor', dead=True),
 'Adept':    dict(grit=5, val=3,  r=(0,2,2,4), sp={'trick','cover'}, asset=True, kind='est'),
 'Warden':   dict(grit=5, val=5,  r=(2,4,0,2), sp={'interpose','repair'}, asset=True, kind='est'),
 'Marshal':  dict(grit=8, val=16, r=(3,6,1,3), sp={'command','callguard','cover','last'}, asset=True, kind='great'),
 'Paramount':dict(grit=12,val=12, r=(8,4,2,4), sp={'heavy','volley','cover','last'}, asset=True, kind='para'),
}
A,D,F,M = range(4)
STYLE = {'direct':(.75,.25,0,0), 'clever':(.55,.20,0,.25)}
GM = (.60,.20,.10,.10)

class P:
    def __init__(s, name, card=None, atk=3):
        s.name=name; s.card=card; s.atk=atk; s.penalty=0; s.traded=False; s.effort=2
        s.disarmed=False; s.aimed=False; s.trick=s.repair=s.hold=s.heavy=False
        s.share=0; s.cap=0; s.cleared=False
    def has(s,x): return s.card is not None and x in CARDS[s.card]['sp']

def roll(rng, mod, bonus):
    c = rng.randint(1,12); o = rng.randint(1,12)
    for _ in range(min(bonus,2)): o = max(o, rng.randint(1,12))
    return c+o+mod, c==o

class Fight:
    def __init__(s, rng, n, foes, style, off, tags=1, locked=False, woe_extra=None):
        s.rng=rng; s.style=style; s.tags=tags; s.locked=locked
        s.pcs=[P('pc%d'%i, atk=4 if i==0 else 3) for i in range(n)]
        s.foes=[P(f,f) for f in foes]
        s.pstart=(rng.randint(1,12)+rng.randint(1,12)+6)//3 + n-1
        top=max(s.foes,key=lambda p:CARDS[p.card]['val']); s.top=top
        s.fstart=CARDS[top.card]['val']+len(foes)-1+2
        s.pd=s.pstart; s.fd=s.fstart
        if woe_extra is None: woe_extra = 4 if off>=6 else 2 if off>=3 else 0
        s.woe=2*n+woe_extra; s.woe0=s.woe
        s.boss=next((p for p in s.foes if p.card=='Marshal'),None)
        s.cornered=s.desperate=False
        if s.boss: s.split()
        s.weak=False; s.ptag_known=False
        s.imp=[None,None]; s.gain=[False,False]   # side 0 = PCs, 1 = foes
        s.acted=[set(),set()]; s.last=[None,None]
        s.reserve={'callgun':2,'callguard':2}; s.coming=[]; s.laststand=False
        s.injuries=0; s.calls=0; s.volleys=0
    # ---- boss shares
    def split(s):
        esc=[p for p in s.foes if p is not s.boss]
        boss=math.ceil(s.fstart/2); rest=s.fstart-boss
        for p in esc: p.share=0
        for _ in range(2):
            for p in esc:
                if rest: p.share+=1; rest-=1
        s.boss.share=boss+rest
        for p in s.foes:
            p.cap=p.share
            if p.share==0 and p is not s.boss: p.cleared=True
        s.had_escorts=any(p.share for p in esc)
    def foe_loss(s, x):
        x=min(x,s.fd); s.fd-=x
        if s.boss:
            for p in [q for q in s.foes if q is not s.boss]+[s.boss]:
                t=min(p.share,x); p.share-=t; x-=t
                if p is not s.boss and p.share==0: p.cleared=True
    def foe_restore(s, x, actor):
        x=max(0,min(x, s.fstart-s.fd)); s.fd+=x
        if s.boss:
            for p in [actor]+[q for q in s.foes if q is not actor]:
                t=min(max(0,p.cap-p.share),x); p.share+=t; x-=t
                if p.share: p.cleared=False
    # ---- injury trade
    def pc_loss(s, x, trade):
        if x<=0: return
        if trade:
            free=[p for p in s.pcs if not p.traded]
            ends = x>=s.pd
            need = x-s.pd+1 if ends else 0
            if free and ((ends and need<=3) or (not ends and x>=3)):
                cancel=min(3, need if ends else x)
                p=s.rng.choice(free); p.traded=True; p.penalty=cancel+1
                x-=cancel; s.injuries+=1
        s.pd=max(0,s.pd-x)
    # ---- scripting
    def available(s, side):
        if side==0: return s.pcs
        return [p for p in s.foes if not p.cleared] or ([s.boss] if s.boss else s.foes)
    def pick(s, side, boss_done):
        av=s.available(side)
        if len(av)==1: return av[0]
        if side==1 and s.boss and s.boss in av and not boss_done[0] and s.last[side] is not s.boss:
            if s.rng.random()<0.5 or boss_done[1]==2: return s.boss
        pool=[p for p in av if p not in s.acted[side] and p is not s.last[side]]
        if not pool:
            s.acted[side]=set()
            pool=[p for p in av if p is not s.last[side]]
        return s.rng.choice(pool)
    def category(s, side):
        w=STYLE[s.style] if side==0 else GM
        c=s.rng.choices((A,D,F,M),w)[0]
        if c==D and (s.pd>=s.pstart if side==0 else s.fd>=s.fstart): c=A
        return c
    def script(s):
        out=[[],[]]; bd=[False,0]
        for v in range(3):
            for side in (0,1):
                p=s.pick(side,bd); s.acted[side].add(p); s.last[side]=p
                if p is s.boss: bd[0]=True
                c=s.category(side)
                if side==1 and c==F and CARDS[p.card]['r'][F] is None: c=A
                out[side].append((p,c))
            bd[1]+=1
        return out
    # ---- specials helpers
    def can(s, p, sp):
        if not p.has(sp): return False
        if p is s.boss:
            if sp=='last' and not s.cornered: return False
            if sp=='cover' and s.locked and not s.cornered: return False
        return True
    def pay(s,c):
        if s.woe<c: return False
        s.woe-=c; return True
    def call_window(s):
        for p in s.foes:
            if p.cleared: continue
            for sp,card in (('callgun','Gun'),('callguard','Raider')):
                while p.has(sp) and s.reserve[sp] and s.pay(1):
                    s.reserve[sp]-=1; s.coming.append(card); s.calls+=1
    def arrive(s):
        for card in s.coming:
            q=P(card,card); s.foes.append(q); s.fd+=1
            if s.boss: q.share=q.cap=1
        s.coming=[]
    # ---- one action
    def mods(s, side, p, c):
        if side==0:
            m=(p.atk,2,1,2)[c]-p.penalty
        else:
            r=CARDS[p.card]['r'][c]
            if p is s.boss and s.desperate:
                if c==A: r+=2
                if c==D: r=1
            if s.boss and s.boss is not p and not s.boss.cleared and CARDS[p.card]['kind']=='minion': r+=1
            if p.has('pack') and c==A and s.attacked: r+=1
            m=r
        bonus=0
        if s.imp[side] is not None and s.imp[side]<s.volleys: m-=3; s.imp[side]=None
        if s.gain[side] is not False and s.gain[side]<s.volleys: bonus+=1; s.gain[side]=False
        if side==0 and c==A and p.effort: p.effort-=1; bonus+=1
        if side==1 and c==A and CARDS[p.card].get('dead') and not p.aimed: p.aimed=True; bonus+=1
        return m,bonus
    def tagpow(s, side, p):
        if side==0: return 1
        return max(0, s.tags-(1 if p.disarmed else 0))
    def volley(s, acts):
        (pa,pc),(fa,fc)=acts
        if fa is None: return
        cat=(pc,fc); who=(pa,fa)
        trumped=[cat[i]==D and cat[1-i]==F or cat[i]==F and cat[1-i]==A for i in (0,1)]
        versus = not any(trumped) and not (pc==fc and pc in (A,D,M)) and not ({pc,fc}=={A,F} or {pc,fc}=={D,F})
        area = fc==A and fa.has('volley') and s.pay(2)
        res=[None,None]
        for i in (0,1):
            if trumped[i]:
                if s.imp[i] is not None and s.imp[i]<s.volleys: s.imp[i]=None
                if s.gain[i] is not False and s.gain[i]<s.volleys: s.gain[i]=False
                continue
            m,b=s.mods(i,who[i],cat[i]); res[i]=roll(s.rng,m,b)
        power=[None,None]
        for i in (0,1):
            if res[i] is None: continue
            t,match=res[i]
            if versus:
                o=res[1-i][0]
                if t>o: power[i]=s.tagpow(i,who[i])+1+(t-o)//3+match
            elif t>=15:
                power[i]=s.tagpow(i,who[i])+1+(t-15)//3+match
        ploss=floss=0; ptrade=False; frest=prest=0; repair=None; extra_ploss=0
        # PC effects
        if power[0] is not None:
            P0=power[0]
            if s.style=='clever' and not s.weak and P0>=1: s.weak=True; P0-=1
            if pc in (A,F):
                if s.weak and s.style=='clever': P0+=1
                if P0>0: floss=P0+1
            elif pc==D: prest=P0
            else:
                tgt=[q for q in s.foes if not q.cleared and not q.disarmed and CARDS[q.card]['asset']]
                if P0>=3 and tgt and s.style=='clever':
                    q=max(tgt,key=lambda q:(q is s.top, CARDS[q.card]['val'])); q.disarmed=True; P0-=3
                    if q is s.top: s.foe_loss(1)
                if P0>0 and s.gain[0] is False: s.gain[0]=s.volleys; P0-=1
                if P0>0 and s.imp[1] is None: s.imp[1]=s.volleys; P0-=1
        # foe effects
        if power[1] is not None:
            P1=power[1]
            if fc==A and fa.has('heavy') and not fa.heavy: fa.heavy=True; P1+=1
            if fc in (A,F):
                if P1>0: ploss=P1+1+(1 if area else 0); ptrade=True
            elif fc==D: frest=P1
            else:
                if P1>0 and s.gain[1] is False: s.gain[1]=s.volleys; P1-=1
                if P1>0 and s.imp[0] is None: s.imp[0]=s.volleys; P1-=1
                if fa.has('hitrun'): extra_ploss=1
                if s.can(fa,'cover') and s.gain[1] is False and s.pay(1): s.gain[1]=s.volleys
            if fa.has('trick') and not fa.trick and s.imp[0] is None and s.pay(1): fa.trick=True; s.imp[0]=s.volleys
            if fa.has('repair') and not fa.repair and s.fd<s.fstart and s.pay(1): fa.repair=True; repair=fa
        if floss:
            for q in s.foes:
                if not q.cleared and q.has('interpose') and not q.hold and sum(not z.cleared for z in s.foes)>1: q.hold=True; floss-=1; break
            s.foe_loss(floss)
        s.pc_loss(ploss,ptrade); s.pc_loss(extra_ploss,False)
        if prest: s.pd=min(s.pstart,s.pd+prest) if s.pd<s.pstart else s.pd
        if frest: s.foe_restore(frest,fa)
        if repair and s.fd>0: s.foe_restore(2,repair)
        if fc==A: s.attacked=True
    def run(s):
        ex=0; final=False
        while ex<30:
            ex+=1; s.attacked=False
            for p in s.foes: p.trick=p.repair=p.hold=p.heavy=False
            plan=s.script()
            for v in range(3):
                s.call_window()
                pa,pc=plan[0][v]; fa,fc=plan[1][v]
                if fa is not None and fa.cleared:
                    alt=[q for q in s.foes if not q.cleared]
                    fa=s.rng.choice(alt) if alt else None
                    if fa is not None and fc==F and CARDS[fa.card]['r'][F] is None: fc=A
                s.volleys+=1
                s.volley(((pa,pc),(fa,fc)))
                p0=s.pd<=0; f0=s.fd<=0
                if p0 and f0: return 'mutual'
                if p0: return 'foes'
                if f0:
                    bearer=[q for q in s.foes if not q.cleared and s.can(q,'last')]
                    if not s.laststand and bearer and s.pay(2):
                        s.laststand=True
                        # one final volley: next scripted pair, or a fresh one
                        nxt=(plan[0][v+1],plan[1][v+1]) if v<2 else (lambda pl:(pl[0][0],pl[1][0]))(s.script())
                        (pa,pc),(fa,fc)=nxt
                        if fa.cleared: fa=bearer[0]
                        if fc==F and CARDS[fa.card]['r'][F] is None: fc=A
                        s.volleys+=1; s.volley(((pa,pc),(fa,fc))); s.fd=0
                        return 'mutual' if s.pd<=0 else 'pcs'
                    return 'pcs'
                if s.boss and not s.boss.cleared:
                    esc=[q for q in s.foes if q is not s.boss and not q.cleared]
                    if s.fd<=s.fstart//2 or (s.had_escorts and not esc): s.cornered=True
                    if s.fd<=s.fstart//3: s.desperate=True
            s.arrive()
        return 'stall'

def cell(job):
    key,n,foes,off,style,tags,locked,seed,N=job
    rng=random.Random(f'{seed}|{key}|{style}|{tags}|{locked}')
    w={'pcs':0,'foes':0,'mutual':0,'stall':0}; vol=inj=woe=calls=0; rem=0.0; wins=0; st=0
    for _ in range(N):
        f=Fight(rng,n,foes,style,off,tags,locked)
        st+=f.pstart
        r=f.run(); w[r]+=1; vol+=f.volleys; inj+=f.injuries; woe+=f.woe0-f.woe; calls+=f.calls
        if r=='pcs': wins+=1; rem+=min(1,f.pd/f.pstart)
    return dict(key=key,n=n,foes=foes,off=off,style=style,tags=tags,locked=locked,seed=seed,
        fstart=f.fstart,pstart=st/N,win=w['pcs']/N,mutual=w['mutual']/N,stall=w['stall']/N,
        volleys=vol/N,injuries=inj/N,woe=woe/N,woe0=f.woe0,calls=calls/N,remain=rem/wins if wins else 0)

def fstart(foes): return max(CARDS[f]['val'] for f in foes)+len(foes)+1

def lineups():
    pool=['Raider','Hound','Knife','Veteran','Gun','Adept','Warden']
    out=[]
    for n in (3,4,5,6):
        allc=[c for k in range(1,n+2) for c in itertools.combinations_with_replacement(pool,k)
              if all(c.count(x)<=2 for x in set(c)) and c.count('Veteran')<=1]
        for off in (-3,0,2,4,6):
            t=n+5+off
            best=min(abs(fstart(c)-t) for c in allc)
            ok=[c for c in allc if abs(fstart(c)-t)==best]
            few=min(ok,key=lambda c:(len(c),-len(set(c)),c))
            many=max(ok,key=lambda c:(len(c),len(set(c)),c))
            out.append((f'few n{n} {off:+d}',n,list(few),fstart(few)-(n+5)))
            out.append((f'many n{n} {off:+d}',n,list(many),fstart(many)-(n+5)))
        for name,fs in (('Marshal alone',['Marshal']),('Marshal +2',['Marshal','Raider','Raider']),
                        ('Marshal +4',['Marshal','Raider','Raider','Gun','Gun']),
                        ('Paramount alone',['Paramount']),('Paramount +2',['Paramount','Gun','Gun'])):
            out.append((f'{name} n{n}',n,fs,fstart(fs)-(n+5)))
    return out

if __name__=='__main__':
    N=int(sys.argv[1]) if len(sys.argv)>1 else 20000
    L=lineups(); jobs=[]
    for seed in (11,29):
        for key,n,foes,off in L:
            for style in STYLE:
                for tags in (1,2):
                    jobs.append((key,n,foes,off,style,tags,False,seed,N))
                    if 'Marshal' in key: jobs.append((key,n,foes,off,style,tags,True,seed,N))
    with Pool() as p: res=p.map(cell,jobs,chunksize=1)
    json.dump(res,open('results.json','w'))
    print(len(res),'setups done')
