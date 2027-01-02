import mpmath as mp, json
mp.mp.dps=30
A=abs; e=mp.e
# f, punti esclusi dal dominio / estremi dominio, massimi, minimi, non derivabili (con derivate laterali), asintoti vert, lat (+,-)
phi=None
E=[
('e^(1/(1-|x|))',lambda x:mp.exp(1/(1-A(x))),[-1,1],[],[(0,e)],[(0,-e,e)],[-1,1],(0,1),(0,1)),
('x/(1+|x|)',lambda x:x/(1+A(x)),[],[],[],[],[],(0,1),(0,-1)),
('sqrt|x| e^-x',lambda x:mp.sqrt(A(x))*mp.exp(-x),[],[(.5,1/mp.sqrt(2*e))],[(0,0)],[(0,-mp.inf,mp.inf)],[],(0,0),None),
('x ln|x|',lambda x:x*mp.log(A(x)),[0],[(-1/e,1/e)],[(1/e,-1/e)],[],[],None,None),
('arctan|x|-ln(1+x^2)/2',lambda x:mp.atan(A(x))-mp.log(1+x*x)/2,[],[(-1,mp.pi/4-mp.log(2)/2),(1,mp.pi/4-mp.log(2)/2)],[(0,0)],[(0,-1,1)],[],None,None),
('ln|x|/x',lambda x:mp.log(A(x))/x,[0],[(e,1/e)],[(-e,-1/e)],[],[0],(0,0),(0,0)),
('sqrt|x^2-4|',lambda x:mp.sqrt(A(x*x-4)),[],[(0,2)],[(-2,0),(2,0)],[(-2,-mp.inf,mp.inf),(2,-mp.inf,mp.inf)],[],(1,0),(-1,0)),
('e^|x-1| - x',lambda x:mp.exp(A(x-1))-x,[],[],[(1,0)],[(1,-2,0)],[],None,None),
('x-2arctan|x|',lambda x:x-2*mp.atan(A(x)),[],[(0,0)],[(1,1-mp.pi/2)],[(0,3,-1)],[],(1,-mp.pi),(1,-mp.pi)),
('x e^(1/|x|)',lambda x:x*mp.exp(1/A(x)),[0],[(-1,-e)],[(1,e)],[],[0],(1,1),(1,-1)),
('(x-1)^2 e^-|x|',lambda x:(x-1)**2*mp.exp(-A(x)),[],[(-1,4/e),(3,4/e**3)],[(1,0)],[(0,-1,-3)],[],(0,0),(0,0)),
('arctan|x^2-1|',lambda x:mp.atan(A(x*x-1)),[],[(0,mp.pi/4)],[(-1,0),(1,0)],[(-1,-2,2),(1,-2,2)],[],(0,mp.pi/2),(0,mp.pi/2)),
('GUIDA1 (x+2)e^-|x|',lambda x:(x+2)*mp.exp(-A(x)),[],[(0,2)],[(-3,-e**-3)],[(0,3,-1)],[],(0,0),(0,0)),
('GUIDA2 sqrt(x^2(x+3))',lambda x:mp.sqrt(x*x*(x+3)),None,[(-2,2)],[(0,0)],[(0,-mp.sqrt(3),mp.sqrt(3))],[],None,None),
]
def scan(f,a=-12.0,b=12.0,h=0.001,off=0.00037):
    import math
    n=int((b-a)/h); xs=[a+off+i*h for i in range(n)]; v=[]
    for x in xs:
        try: y=f(mp.mpf(x)); y=float(y) if not isinstance(y,mp.mpc) else None
        except Exception: y=None
        v.append(y)
    M=[];m=[];ND=[]
    for i in range(1,len(v)-1):
        p,q,r=v[i-1:i+2]
        if None in(p,q,r): continue
        if q>p and q>=r: M.append(xs[i])
        if q<p and q<=r: m.append(xs[i])
    for i in range(2,len(v)-2):
        w=v[i-2:i+3]
        if None in w: continue
        l=(w[2]-w[0])/(2*h); r=(w[4]-w[2])/(2*h); 
        if abs(r-l)>0.3+0.02*abs(l): ND.append(xs[i])
    g=lambda L:[L[0]]+[L[i] for i in range(1,len(L)) if L[i]-L[i-1]>0.05] if L else []
    return g(M),g(m),g(ND)
ok=True
for nome,f,ex,mx,mn,nd,vert,ap,am in E:
    M,m,N=scan(f); ex2=ex or []
    lim=lambda L:[x for x in L if all(abs(x-a)>0.02 for a in ex2)]
    M,m,N=lim(M),lim(m),lim([x for x in N if all(abs(x-a)>0.5 for a in (ex2+([-3] if nome.startswith('GUIDA2') else [])))])
    chk=[len(M)==len(mx) and all(abs(a-float(b[0]))<.01 for a,b in zip(M,sorted(mx))),
         len(m)==len(mn) and all(abs(a-float(b[0]))<.01 for a,b in zip(m,sorted(mn))),
         all(abs(f(mp.mpf(x))-y)<1e-20 for x,y in mx+mn),
         len(N)==len(nd) and all(abs(a-float(b[0]))<.05 for a,b in zip(N,sorted(nd)))]
    d=mp.mpf(10)**-12
    for x,l,r in nd:
        L=(f(mp.mpf(x))-f(x-d))/d; R=(f(x+d)-f(mp.mpf(x)))/d
        chk.append((abs(L-l)<1e-4 if mp.isfinite(l) else L<-1e4) and (abs(R-r)<1e-4 if mp.isfinite(r) else R>1e4))
    for a in ex2:
        big=max(abs(f(a+s*mp.mpf(10)**-k)) for s in(1,-1) for k in (200,)) if 'ln' in nome else max(abs(f(a+s*mp.mpf('0.005'))) for s in(1,-1))
        chk.append((big>50)==(a in vert) if 'ln|x^2' not in nome else big>400)
    for s,as_ in ((1,ap),(-1,am)):
        if nome.startswith('GUIDA2') and s<0: continue
        t=[s*mp.mpf(10)**k for k in(4,6,8)]
        if as_: chk.append(abs(f(t[2])-as_[0]*t[2]-as_[1])<1e-5)
        else:
            try: q=[f(x)/x for x in t[:2]]; lo=abs(q[1]-q[0])>1e-3*abs(q[0]) or abs(f(t[1])-q[1]*t[1])>0; 
            except OverflowError: lo=True
            big=abs(f(t[1]))
            chk.append(big>10)
    print(('OK ' if all(chk) else 'NO '),nome,[round(x,3) for x in M],[round(x,3) for x in m],[round(x,3) for x in N],'' if all(chk) else chk); ok&=all(chk)
print('TUTTO OK' if ok else 'PROBLEMI')
