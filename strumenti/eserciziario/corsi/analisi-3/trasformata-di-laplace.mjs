// Trasformata unilatera F(s) = ∫₀^∞ f(t) exp(-st) dt. Le soluzioni causali si leggono per t ≥ 0.
export default function ({parte,gruppo,es,guida}) {
  const T=String.raw;
  const coppie=[[2,3],[3,5],[4,2],[5,7],[6,4],[7,2]];
  const fatt=[1,1,2,6,24,120,720,5040];
  const F=T`Calcolare $F(s)=\mathcal L[f](s)$ e indicare il semipiano di convergenza assoluta.|Find $F(s)=\mathcal L[f](s)$ and give the half-plane of absolute convergence.|Calcular $F(s)=\mathcal L[f](s)$ e indicar el semiplano de convergencia absoluta.`;
  const inv=T`Determinare l’antitrasformata causale per $t\ge0$.|Find the causal inverse transform for $t\ge0$.|Determinar la transformada inversa causal para $t\ge0$.`;
  const dom=(n,chiuso=false)=>T`\operatorname{Re}s${chiuso?'\\ge ': '>'}${n}`;
  const res=(f,n=0)=>T`${f},\quad ${dom(n)}`;
  const solve=T`Risolvere con la trasformata di Laplace per $t\ge0$.|Solve using the Laplace transform for $t\ge0$.|Resolver mediante la transformada de Laplace para $t\ge0$.`;

  parte('convergenza','Semipiano e frontiera|Half-plane and boundary|Semiplano y frontera',['laplace']);
  const conv=T`Trovare tutti i valori di $s$ per i quali l’integrale di Laplace converge assolutamente.|Find all values of $s$ for which the Laplace integral converges absolutely.|Determinar todos los valores de $s$ para los que la integral de Laplace converge absolutamente.`;
  guida(conv,[T`f(t)=\frac{e^{3t}}{(1+t)^2},\qquad \sigma=\operatorname{Re}s`,T`|e^{-st}f(t)|=\frac{e^{(3-\sigma)t}}{(1+t)^2}`,T`\int_0^\infty\frac{dt}{(1+t)^2}=1`,T`\operatorname{Re}s\ge3`],
    T`Per $\sigma>3$ l’esponenziale decade, mentre per $\sigma<3$ la crescita esponenziale prevale sul denominatore. Sulla frontiera $\sigma=3$ resta una potenza integrabile, quindi la retta è inclusa.|For $\sigma>3$ the exponential decays, whereas for $\sigma<3$ exponential growth dominates the denominator. On the boundary $\sigma=3$ an integrable power remains, so the line is included.|Para $\sigma>3$ la exponencial decrece, mientras que para $\sigma<3$ el crecimiento exponencial domina al denominador. En la frontera $\sigma=3$ queda una potencia integrable, por lo que la recta está incluida.`);
  guida(F,[T`f(t)=e^{2t}\big(\cosh(5t)-\sinh(5t)\big)`,T`\cosh(5t)-\sinh(5t)=e^{-5t}`,T`f(t)=e^{-3t}`,T`F(s)=\int_0^\infty e^{-(s+3)t}\,dt`,res(T`=\frac1{s+3}`,-3)],
    T`Le due funzioni iperboliche hanno lo stesso termine crescente. Nella differenza si conserva solo l’esponenziale decrescente. L’integrale converge assolutamente quando la parte reale di $s+3$ è positiva.|The two hyperbolic functions have the same growing term. Only the decaying exponential remains in the difference. The integral converges absolutely when the real part of $s+3$ is positive.|Las dos funciones hiperbólicas tienen el mismo término creciente. En la diferencia solo queda la exponencial decreciente. La integral converge absolutamente cuando la parte real de $s+3$ es positiva.`);
  gruppo(conv);
  for (const [a,b] of coppie) es(1,T`f(t)=e^{${a}t}+t^{${b}}`,dom(a));
  for (const [a,b] of coppie) es(2,T`f(t)=\frac{e^{-${b}t}}{(1+t)^{\frac{${a}}4}}`,dom(-b,a>4));
  for (const [a,b] of coppie) es(2,T`f(t)=e^{-${a}t}\cosh(${b}t)`,dom(b-a));
  gruppo(F);
  for (const [a,b] of coppie) es(3,T`f(t)=t^{${a}}e^{${b}t}\left(\cosh(${a}t)-\sinh(${a}t)\right)`,res(T`\frac{${fatt[a]}}{(s${a>b?'+':''}${a-b})^{${a+1}}}`,b-a));

  parte('tabella','Potenze e oscillazioni smorzate|Powers and damped oscillations|Potencias y oscilaciones amortiguadas',['tabella-laplace','ritardi']);
  guida(F,[T`f(t)=(2t^2-5)e^{-3t}`,T`\mathcal L[2t^2-5](s)=\frac4{s^3}-\frac5s`,T`F(s)=\frac4{(s+3)^3}-\frac5{s+3}`,dom(-3)],
    T`La trasformata del quadrato contiene il fattore $2!$. Per linearità si sottrae la trasformata della costante. Il fattore $e^{-3t}$ equivale a sostituire $s$ con $s+3$ in entrambi i termini.|The transform of the square contains a factor of $2!$. By linearity, subtract the transform of the constant. The factor $e^{-3t}$ replaces $s$ by $s+3$ in both terms.|La transformada del cuadrado contiene el factor $2!$. Por linealidad se resta la transformada de la constante. El factor $e^{-3t}$ equivale a sustituir $s$ por $s+3$ en ambos términos.`);
  guida(F,[T`f(t)=t e^{-2t}\cos(3t)`,T`G(s)=\frac{s+2}{(s+2)^2+9}`,T`F(s)=-G'(s)`,T`=\frac{2(s+2)^2-[(s+2)^2+9]}{[(s+2)^2+9]^2}`,res(T`=\frac{(s+2)^2-9}{[(s+2)^2+9]^2}`,-2)],
    T`Si trasforma prima il coseno smorzato. Derivando sotto l’integrale compare il fattore $-t$, perciò occorre cambiare il segno della derivata. La potenza di $t$ conserva il semipiano aperto di convergenza.|First transform the damped cosine. Differentiating under the integral introduces a factor of $-t$, so the derivative must be negated. The power of $t$ leaves the open half-plane of convergence unchanged.|Primero se transforma el coseno amortiguado. Al derivar bajo el signo integral aparece el factor $-t$, por lo que se cambia el signo de la derivada. La potencia de $t$ conserva el semiplano abierto de convergencia.`);
  gruppo(F);
  for(const [a,b] of coppie) es(1,T`f(t)=${b}t^{${a}}-${a}`,res(T`\frac{${b*fatt[a]}}{s^{${a+1}}}-\frac{${a}}s`));
  for(const [a,b] of coppie) es(1,T`f(t)=e^{-${b}t}\cos(${a}t)`,res(T`\frac{s+${b}}{(s+${b})^2+${a*a}}`,-b));
  for(const [a,b] of coppie) es(2,T`f(t)=\sin(${a}t)\cos(${b}t)`,res(T`\frac12\left(\frac{${a+b}}{s^2+${(a+b)**2}}${a>b?'+':'-'}\frac{${Math.abs(a-b)}}{s^2+${(a-b)**2}}\right)`));
  for(const [a,b] of coppie) es(3,T`f(t)=t e^{-${a}t}\sin(${b}t)`,res(T`\frac{${2*b}(s+${a})}{[(s+${a})^2+${b*b}]^2}`,-a));

  parte('condizioni','Derivate e dati iniziali|Derivatives and initial data|Derivadas y datos iniciales',['derivate-laplace','cauchy-laplace']);
  const op=T`Posto $Y=\mathcal L[y]$, trasformare l’espressione data per una funzione $y$ di classe $C^2$. Si suppongano di ordine esponenziale sia la funzione sia le sue prime due derivate.|Let $Y=\mathcal L[y]$. Transform the given expression for a function $y$ of class $C^2$. Assume that the function and its first two derivatives are of exponential order.|Sea $Y=\mathcal L[y]$. Transformar la expresión dada para una función $y$ de clase $C^2$ con la hipótesis de que tanto la función como sus dos primeras derivadas son de orden exponencial.`;
  guida(op,[T`y''+3y',\quad y(0)=2,\quad y'(0)=-1`,T`\mathcal L[y'']=s^2Y-2s+1`,T`\mathcal L[3y']=3sY-6`,T`\mathcal L[y''+3y']=(s^2+3s)Y-2s-5`],
    T`Per la derivata seconda si sottraggono $s y(0)$ e $y'(0)$. Il dato sulla derivata è negativo e contribuisce quindi con $+1$. La derivata prima introduce un ulteriore termine costante pari a $-6$.|For the second derivative, subtract $s y(0)$ and $y'(0)$. The initial derivative is negative, so its contribution is $+1$. The first derivative contributes a further constant term of $-6$.|Para la derivada segunda se restan $s y(0)$ e $y'(0)$. La derivada inicial es negativa, por lo que aporta $+1$. La derivada primera introduce otro término constante igual a $-6$.`);
  guida(solve,[T`y'+3y=6,\quad y(0)=-2`,T`sY+2+3Y=\frac6s`,T`Y=\frac{6-2s}{s(s+3)}=\frac2s-\frac4{s+3}`,T`y(t)=2-4e^{-3t}`],
    T`La trasformata della derivata contiene il termine $-y(0)=2$. Isolando $Y$ si ottiene un rapporto con due poli semplici. La scomposizione in fratti semplici separa la risposta costante dal termine decrescente.|The transform of the derivative includes the term $-y(0)=2$. Solving for $Y$ gives a quotient with two simple poles. Partial fractions separate the constant response from the decaying term.|La transformada de la derivada contiene el término $-y(0)=2$. Al despejar $Y$ se obtiene un cociente con dos polos simples. La descomposición en fracciones simples separa la respuesta constante del término decreciente.`);
  gruppo(op);
  for(const [a,b] of coppie) es(1,T`y'+${a}y,\quad y(0)=-${b}`,T`(s+${a})Y+${b}`);
  for(const [a,b] of coppie) es(2,T`y''-${a}y',\; y(0)=${b},\;y'(0)=${a}`,T`(s^2-${a}s)Y-${b}s+${a*(b-1)}`);
  gruppo(solve);
  for(const [a,b] of coppie) es(2,T`y'+${a}y=${a*b},\quad y(0)=0`,T`y(t)=${b}(1-e^{-${a}t})`);
  for(const [a,b] of coppie) es(3,T`y'+${a}y=${b}t,\quad y(0)=1`,T`y(t)=\frac{${a*b}t-${b}+${a*a+b}e^{-${a}t}}{${a*a}}`);

  parte('impulsi','Ritardi e segnali periodici|Delays and periodic signals|Retardos y señales periódicas',['ritardi','segnali-periodici']);
  const rit=T`Con $H$ gradino unitario, calcolare la trasformata per $\operatorname{Re}s>0$.|Let $H$ be the unit step. Find the transform for $\operatorname{Re}s>0$.|Sea $H$ el escalón unitario. Calcular la transformada para $\operatorname{Re}s>0$.`;
  guida(rit,[T`f(t)=H(t-3)(t^2-9)`,T`u=t-3,\qquad t^2-9=u^2+6u`,T`F(s)=e^{-3s}\int_0^\infty(u^2+6u)e^{-su}\,du`,T`=e^{-3s}\left(\frac2{s^3}+\frac6{s^2}\right)`],
    T`Il gradino annulla il segnale prima di $3$. Si misura il tempo dall’istante di accensione, quindi il polinomio va riscritto nella nuova variabile. Il termine costante scompare e il ritardo produce il fattore $e^{-3s}$.|The step makes the signal zero before $3$. Time is measured from the switching instant, so the polynomial must be rewritten in the new variable. The constant term cancels, and the delay contributes the factor $e^{-3s}$.|El escalón anula la señal antes de $3$. El tiempo se mide desde el instante de activación, por lo que se reescribe el polinomio en la nueva variable. El término constante se cancela y el retardo introduce el factor $e^{-3s}$.`);
  const per=T`Il segnale ha periodo $P$ ed è dato su $[0,P)$. Calcolare la trasformata per $\operatorname{Re}s>0$.|The signal has period $P$ and is given on $[0,P)$. Find the transform for $\operatorname{Re}s>0$.|La señal tiene período $P$ y se da en $[0,P)$. Calcular la transformada para $\operatorname{Re}s>0$.`;
  guida(per,[T`P=5,\quad f=2\mathbf1_{[1,4)}`,T`I(s)=2\int_1^4 e^{-st}\,dt=\frac{2(e^{-s}-e^{-4s})}s`,T`F(s)=I(s)\sum_{k=0}^\infty e^{-5ks}`,T`=\frac{2(e^{-s}-e^{-4s})}{s(1-e^{-5s})}`],
    T`In ogni periodo l’integrale ha lo stesso profilo e il peso esponenziale cambia di un fattore $e^{-5s}$. Poiché il modulo della ragione è minore di uno, la serie geometrica converge.|Each period has the same profile, and the exponential weight changes by a factor of $e^{-5s}$. Since the ratio has modulus less than one, the geometric series converges.|Cada período tiene el mismo perfil y el peso exponencial cambia por un factor $e^{-5s}$. Como el módulo de la razón es menor que uno, la serie geométrica converge.`);
  gruppo(rit);
  for(const [a,b] of coppie) es(1,T`f(t)=H(t-${a})\sin(${b}(t-${a}))`,T`\frac{${b}e^{-${a}s}}{s^2+${b*b}}`);
  for(const [a,b] of coppie) es(2,T`f(t)=H(t-${a})(t+${b})^2`,T`e^{-${a}s}\left(\frac2{s^3}+\frac{${2*(a+b)}}{s^2}+\frac{${(a+b)**2}}s\right)`);
  gruppo(per);
  for(const [a,b] of coppie) es(2,T`P=${a+b+1},\quad f=${a}\mathbf1_{[${b},${a+b})}`,T`\frac{${a}(e^{-${b}s}-e^{-${a+b}s})}{s(1-e^{-${a+b+1}s})}`);
  for(const [a,b] of coppie) es(3,T`P=${a},\qquad f(t)=${b}t`,T`\frac{${b}[1-(1+${a}s)e^{-${a}s}]}{s^2(1-e^{-${a}s})}`);

  parte('inversione','Fratti semplici e convoluzione|Partial fractions and convolution|Fracciones simples y convolución',['inversione-laplace','convoluzione-laplace']);
  guida(inv,[T`F(s)=\frac{3s+8}{(s+2)^2+9}`,T`3s+8=3(s+2)+2`,T`F(s)=\frac{3(s+2)}{(s+2)^2+9}+\frac{2}{(s+2)^2+9}`,T`f(t)=e^{-2t}\left(3\cos(3t)+\frac23\sin(3t)\right)`],
    T`Per riconoscere il coseno si esprime il numeratore in funzione di $s+2$. Il termine residuo è costante. La trasformata del seno di frequenza $3$ ha numeratore $3$, quindi il suo coefficiente è $\dfrac23$.|To identify the cosine, write the numerator in terms of $s+2$. The remaining term is constant. The transform of the sine with angular frequency $3$ has numerator $3$, so its coefficient is $\dfrac23$.|Para reconocer el coseno se expresa el numerador en función de $s+2$. El término restante es constante. La transformada del seno de frecuencia angular $3$ tiene numerador $3$, por lo que su coeficiente es $\dfrac23$.`);
  const con=T`Calcolare la convoluzione causale $(f*g)(t)$ per $t\ge0$.|Find the causal convolution $(f*g)(t)$ for $t\ge0$.|Calcular la convolución causal $(f*g)(t)$ para $t\ge0$.`;
  guida(con,[T`f(t)=t e^{-2t},\qquad g(t)=t^2 e^{-2t}`,T`F(s)=\frac1{(s+2)^2},\qquad G(s)=\frac2{(s+2)^3}`,T`F(s)G(s)=\frac2{(s+2)^5}`,T`(f*g)(t)=\frac{2t^4e^{-2t}}{4!}=\frac{t^4e^{-2t}}{12}`],
    T`Poiché i segnali sono continui e di ordine esponenziale, la trasformata della convoluzione è il prodotto delle trasformate in un semipiano comune. La potenza quinta del denominatore corrisponde alla quarta potenza del tempo.|The signals are continuous and of exponential order, so the transform of their convolution is the product of their transforms in a common half-plane. The fifth power in the denominator corresponds to the fourth power of time.|Las señales son continuas y de orden exponencial, por lo que la transformada de la convolución es el producto de las transformadas en un semiplano común. La quinta potencia del denominador corresponde a la cuarta potencia del tiempo.`);
  gruppo(inv);
  for(const [a,b] of coppie) es(1,T`F(s)=\frac{${b}}{(s+${a})^3}`,T`f(t)=\frac{${b}t^2}2e^{-${a}t}`);
  for(const [a,b] of coppie) es(2,T`F(s)=\frac{s+${a+b*b}}{(s+${a})^2+${b*b}}`,T`f(t)=e^{-${a}t}[\cos(${b}t)+${b}\sin(${b}t)]`);
  gruppo(con);
  for(const [a,b] of coppie) es(2,T`f(t)=e^{-${b}t},\;g(t)=t^{${a}}e^{-${b}t}`,T`\frac{t^{${a+1}}}{${a+1}}e^{-${b}t}`);
  gruppo(inv);
  for(const [a,b] of coppie) es(3,T`F(s)=\frac{${b}}{s(s+${a})^2}`,T`f(t)=\frac{${b}}{${a*a}}[1-(1+${a}t)e^{-${a}t}]`);

  parte('oscillatori','Oscillatori e risonanza|Oscillators and resonance|Osciladores y resonancia',['cauchy-laplace','derivate-laplace']);
  guida(solve,[T`y''+9y=0,\quad y(0)=2,\quad y'(0)=-6`,T`s^2Y-2s+6+9Y=0`,T`Y=\frac{2s}{s^2+9}-2\frac{3}{s^2+9}`,T`y(t)=2\cos(3t)-2\sin(3t)`],
    T`Il dato iniziale sulla posizione moltiplica $s$ nel numeratore. Il valore della velocità determina il coefficiente del seno dopo la divisione per la frequenza angolare $3$.|The initial displacement multiplies $s$ in the numerator. The initial velocity determines the sine coefficient after division by the angular frequency $3$.|El desplazamiento inicial multiplica a $s$ en el numerador. La velocidad inicial determina el coeficiente del seno al dividirla por la frecuencia angular $3$.`);
  guida(solve,[T`y''+4y=8\cos(2t),\quad y(0)=y'(0)=0`,T`(s^2+4)Y=\frac{8s}{s^2+4}`,T`Y=\frac{8s}{(s^2+4)^2}=-2\frac{d}{ds}\frac2{s^2+4}`,T`y(t)=2t\sin(2t)`],
    T`La frequenza della forzante coincide con quella naturale. Nella trasformata compaiono quindi poli doppi. Si riconosce la derivata della trasformata del seno e si ottiene il fattore $t$ che descrive la risonanza.|The forcing frequency equals the natural frequency, so the transform has double poles. Recognising the derivative of the sine transform yields the factor $t$ characteristic of resonance.|La frecuencia de la fuerza coincide con la frecuencia natural, por lo que aparecen polos dobles en la transformada. Al reconocer la derivada de la transformada del seno se obtiene el factor $t$ característico de la resonancia.`);
  gruppo(solve);
  for(const [a,b] of coppie) es(1,T`y''+${a*a}y=0,\; y(0)=0,\;y'(0)=${a*b}`,T`y(t)=${b}\sin(${a}t)`);
  for(const [a,b] of coppie) es(2,T`y''+${2*a}y'+${a*a}y=0,\;y(0)=1,\;y'(0)=${b}`,T`y(t)=[1+${a+b}t]e^{-${a}t}`);
  gruppo(T`Risolvere con i dati $y(0)=y'(0)=0$ per $t\ge0$.|Solve with $y(0)=y'(0)=0$ for $t\ge0$.|Resolver con $y(0)=y'(0)=0$ para $t\ge0$.`);
  for(const [a,b] of coppie) es(2,T`y''+${a*a}y=${a*a-b*b}\cos(${b}t)`,T`y(t)=\cos(${b}t)-\cos(${a}t)`);
  for(const [a,b] of coppie) es(3,T`y''+${a*a}y=${2*a*b}\cos(${a}t)`,T`y(t)=${b}t\sin(${a}t)`);

  parte('limiti','Valori iniziali e finali|Initial and final values|Valores iniciales y finales',['valori-limite','inversione-laplace']);
  const lim=T`Per il segnale causale di trasformata $F$, trovare $f(0^+)$ e il limite per $t\to+\infty$, se esiste.|For the causal signal with transform $F$, find $f(0^+)$ and the limit as $t\to+\infty$, if it exists.|Para la señal causal de transformada $F$, hallar $f(0^+)$ y el límite cuando $t\to+\infty$, si existe.`;
  guida(lim,[T`F(s)=\frac{3s+10}{s(s+2)}`,T`f(0^+)=\lim_{s\to+\infty}\frac{3s+10}{s+2}=3`,T`sF(s)=\frac{3s+10}{s+2}`,T`\lim_{t\to+\infty}f(t)=\lim_{s\to0^+}sF(s)=5`],
    T`La frazione è strettamente propria, quindi il segnale ha limite destro in zero. Dopo la semplificazione, l’unico polo di $sF(s)$ è $-2$. Si può quindi applicare il teorema del valore finale.|The rational function is strictly proper, so the signal has a right-hand limit at zero. After cancellation the only pole of $sF(s)$ is $-2$. The final value theorem therefore applies.|La fracción es estrictamente propia, por lo que la señal tiene límite por la derecha en cero. Tras simplificar, el único polo de $sF(s)$ es $-2$. Por tanto, se aplica el teorema del valor final.`);
  const nessuno=[T`\text{non esiste}`,T`\text{does not exist}`,T`\text{no existe}`];
  guida(lim,[T`F(s)=\frac{3}{s^2+9}`, T`sF(s)=\frac{3s}{(s-3i)(s+3i)}`, T`f(t)=\sin(3t),\qquad f(0^+)=0`,nessuno.map(n=>T`\lim_{t\to+\infty}f(t)\quad ${n}`)],
    T`I poli di $sF(s)$ sono immaginari puri, quindi il teorema del valore finale non si applica. L’antitrasformata oscilla periodicamente fra $-1$ e $1$ e non converge.|The poles of $sF(s)$ are purely imaginary, so the final value theorem does not apply. The inverse transform oscillates periodically between $-1$ and $1$ and does not converge.|Los polos de $sF(s)$ son imaginarios puros, por lo que no se aplica el teorema del valor final. La transformada inversa oscila periódicamente entre $-1$ y $1$ y no converge.`);
  gruppo(lim);
  for(const [a,b] of coppie) es(1,T`F(s)=\frac{${b}}{s+${a}}`,T`(${b},0)`);
  for(const [a,b] of coppie) es(2,T`F(s)=\frac{${b}s+${a*a}}{s(s+${a})}`,T`(${b},${a})`);
  for(const [a,b] of coppie) es(2,T`F(s)=\frac{${a}s+${b}}{s^2+${b*b}}`,nessuno.map(n=>T`(${a},\;${n})`));
  gruppo(T`Determinare i valori reali di $k$ per cui il segnale di trasformata $F$ ha limite finito per $t\to+\infty$ e calcolare tale limite.|For which real values of $k$ does the signal with transform $F$ have a finite limit as $t\to+\infty$? Find that limit.|¿Para qué valores reales de $k$ tiene la señal de transformada $F$ un límite finito cuando $t\to+\infty$? Calcular dicho límite.`);
  for(const [a,b] of coppie) es(3,T`F(s)=\frac{${b}s+k}{s(s-${a})}`,T`k=-${a*b},\quad \lim_{t\to+\infty} f(t)=${b}`);
}
