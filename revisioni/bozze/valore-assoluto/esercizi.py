R=r'\mathbb{R}'
def r(*p): return r'$$\begin{array}{l} '+r' \\[7pt] '.join(r'\displaystyle '+x for x in p)+r' \end{array}$$'
def es(l,f,D,a,M,m,nd): return (l,'$$f(x) = '+f+'$$', r(r'\text{Dominio: } '+D, r'\text{Asintoti: } '+a, r'\text{Massimi relativi: } '+M, r'\text{Minimi relativi: } '+m, r'\text{Non derivabile in: } '+(r'\text{nessun punto}' if nd==N else nd)))
N=r'\text{nessuno}'; S0=R+r' \setminus \{0\}'
L=[
es(2,r'\frac{x}{1 + |x|}',R,r'y = 1 \ (x \to +\infty),\ \ y = -1 \ (x \to -\infty)',N,N,N),
es(2,r'\sqrt{|x|}\,e^{-x}',R,r'y = 0 \ (x \to +\infty)',r'\left(\frac{1}{2}, \frac{1}{\sqrt{2e}}\right)',r'(0, 0)',r'x = 0 \text{ (cuspide)}'),
es(2,r'x\,\ln|x|',S0,r'\text{nessuno, perché } \lim_{x \to 0} f(x) = 0',r'\left(-\frac{1}{e}, \frac{1}{e}\right)',r'\left(\frac{1}{e}, -\frac{1}{e}\right)',N),
es(2,r'\arctan|x| - \frac{1}{2}\ln\left(1 + x^{2}\right)',R,N,r'\left(\pm 1, \frac{\pi}{4} - \frac{\ln 2}{2}\right)',r'(0, 0)',r'x = 0 \text{ (angoloso)}'),
es(2,r'\frac{\ln|x|}{x}',S0,r'x = 0,\ \ y = 0',r'\left(e, \frac{1}{e}\right)',r'\left(-e, -\frac{1}{e}\right)',N),
es(2,r'\arctan\left|x^{2} - 1\right|',R,r'y = \frac{\pi}{2}',r'\left(0, \frac{\pi}{4}\right)',r'(-1, 0),\ (1, 0)',r'x = \pm 1 \text{ (angolosi)}'),
es(3,r'\sqrt{\left|x^{2} - 4\right|}',R,r'y = x \ (x \to +\infty),\ \ y = -x \ (x \to -\infty)',r'(0, 2)',r'(-2, 0),\ (2, 0)',r'x = \pm 2 \text{ (cuspidi)}'),
es(3,r'e^{|x - 1|} - x',R,N,N,r'(1, 0)',r'x = 1 \text{ (angoloso)}'),
es(3,r'e^{\frac{1}{1 - |x|}}',R+r' \setminus \{-1, 1\}',r'x = -1,\ \ x = 1,\ \ y = 1',N,r'(0, e)',r'x = 0 \text{ (angoloso)}'),
es(3,r'x - 2\arctan|x|',R,r'y = x - \pi',r'(0, 0)',r'\left(1, 1 - \frac{\pi}{2}\right)',r'x = 0 \text{ (angoloso)}'),
es(3,r'x\,e^{\frac{1}{|x|}}',S0,r'x = 0,\ \ y = x + 1 \ (x \to +\infty),\ \ y = x - 1 \ (x \to -\infty)',r'(-1, -e)',r'(1, e)',N),
es(3,r'(x - 1)^{2}\,e^{-|x|}',R,r'y = 0',r'\left(-1, \frac{4}{e}\right),\ \left(3, \frac{4}{e^{3}}\right)',r'(1, 0)',r'x = 0 \text{ (angoloso)}'),
]
if __name__=='__main__':
    import json; print(json.dumps(L,ensure_ascii=False))
