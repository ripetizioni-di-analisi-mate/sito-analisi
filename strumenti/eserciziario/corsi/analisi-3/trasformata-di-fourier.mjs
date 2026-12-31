// Convenzione della teoria: F[f](ξ) = ∫ f(x) exp(-iξx) dx.
export default function ({parte,gruppo,es,guida}) {
  const T=String.raw;
  const c=n=>n===1?'':n===-1?'-':String(n);
  const segno=n=>n>0?'+'+n:String(n);
  const fraz=(n,d)=>{
    const mcd=(a,b)=>b?mcd(b,a%b):a;
    const g=mcd(Math.abs(n),d);
    return d===g?String(n/g):(n<0?'-':'')+T`\frac{${Math.abs(n)/g}}{${d/g}}`;
  };
  const ind=(a,b)=>T`\mathbf1_{[${a},${b}]}`;
  const dati=[[2,3],[3,2],[4,5],[5,4],[6,7],[7,6]];
  const coppie=[[2,3],[3,-2],[4,1],[5,-4],[6,5],[7,-3]];
  const trasformare=T`Calcolare $\widehat f(\xi)$ con il nucleo $e^{-i\xi x}$.|Find $\widehat f(\xi)$ using the kernel $e^{-i\xi x}$.|Calcular $\widehat f(\xi)$ con el núcleo $e^{-i\xi x}$.`;
  const trovare=T`Calcolare la trasformata di Fourier di $f$.|Find the Fourier transform of $f$.|Calcular la transformada de Fourier de $f$.`;

  parte('impulsi','Impulsi e integrali di Fourier|Pulses and Fourier integrals|Pulsos e integrales de Fourier',['fourier','esempi-fourier']);
  guida(T`Calcolare $\widehat f(\xi)$ anche in zero.|Find $\widehat f(\xi)$, including its value at zero.|Calcular $\widehat f(\xi)$ también en cero.`,
    [T`f=3\mathbf1_{[-2,4]}`, T`\widehat f(0)=3(4+2)=18`, T`\xi\ne0,\quad\widehat f(\xi)=3\int_{-2}^4 e^{-i\xi x}\,dx`, T`=\frac{3(e^{2i\xi}-e^{-4i\xi})}{i\xi}`,T`=6e^{-i\xi}\frac{\sin(3\xi)}{\xi}`],
    T`In zero l’integrale è l’area del rettangolo. Per ogni altra frequenza si integra l’esponenziale tra gli estremi del supporto. Raccogliendo $e^{-i\xi}$ si ottiene una differenza di esponenziali con esponenti opposti, quindi si applica la formula di Eulero.|At zero the integral is the area of the rectangle. At every other frequency, integrate the exponential between the endpoints of the support. Factoring out $e^{-i\xi}$ gives a difference of exponentials with opposite exponents, so Euler’s formula applies.|En cero la integral es el área del rectángulo. Para las demás frecuencias se integra la exponencial entre los extremos del soporte. Al extraer el factor $e^{-i\xi}$ se obtiene una diferencia de exponenciales con exponentes opuestos, por lo que se aplica la fórmula de Euler.`);
  guida(trovare,[T`f(x)=e^{2x}\mathbf1_{(-\infty,0]}(x)`,T`\widehat f(\xi)=\int_{-\infty}^0e^{(2-i\xi)x}\,dx`,T`=\left[\frac{e^{(2-i\xi)x}}{2-i\xi}\right]_{-\infty}^0`,T`=\frac1{2-i\xi}`],
    T`Il supporto è la semiretta negativa. Poiché la parte reale del coefficiente di $x$ è $2$, il modulo dell’esponenziale tende a zero a sinistra. Resta quindi solo il contributo della primitiva in zero.|The support is the negative half-line. The real part of the coefficient of $x$ is $2$, so the modulus of the exponential tends to zero at the left endpoint. Only the value of the antiderivative at zero remains.|El soporte es la semirrecta negativa. La parte real del coeficiente de $x$ es $2$, por lo que el módulo de la exponencial tiende a cero en el extremo izquierdo. Solo queda el valor de la primitiva en cero.`);
  gruppo(T`Calcolare $\widehat f(0)$.|Find $\widehat f(0)$.|Calcular $\widehat f(0)$.`);
  for(const [a,b] of coppie) es(1,T`f=${a}${ind(-a,1)}${b>0?'+':''}${c(b)}${ind(0,3)}`,String(a*(a+1)+3*b));
  gruppo(T`Trovare il primo zero positivo di $\widehat f$.|Find the smallest positive zero of $\widehat f$.|Hallar el primer cero positivo de $\widehat f$.`);
  for(const [a,b] of coppie) es(1,T`f=${c(b)}${ind(1-a,1+a)}`,T`\frac{\pi}{${a}}`);
  gruppo(trasformare);
  for(const [a,b] of coppie) {
    const dir=Math.sign(b);
    es(2,T`f(x)=${Math.abs(b)===1?'':Math.abs(b)}e^{${-dir*a}x}\mathbf1_{${dir>0?'[0,+\\infty)':'(-\\infty,0]'}}(x)`,T`\frac{${Math.abs(b)}}{${a}${dir>0?'+':'-'}i\xi}`);
  }
  for(const [a,b] of coppie) es(3,T`f(x)=(${a}${b>0?'+':''}${c(b)}\operatorname{sgn}x)e^{-${a}|x|}`,T`\frac{${2*a*a}${segno(-2*b)}i\xi}{${a*a}+\xi^2}`);

  parte('cambi','Traslazione, modulazione e scala|Translation, modulation and scaling|Traslación, modulación y cambio de escala',['proprieta-fourier','esempi-fourier']);
  const inF=T`Per $f\in L^1(\mathbb R)$ porre $F=\widehat f$. Esprimere $\widehat g$ in termini di $F$.|For $f\in L^1(\mathbb R)$, let $F=\widehat f$. Express $\widehat g$ in terms of $F$.|Para $f\in L^1(\mathbb R)$, sea $F=\widehat f$. Expresar $\widehat g$ en función de $F$.`;
  guida(inF,[T`g(x)=f(3-2x)`,T`y=3-2x,\quad x=\frac{3-y}{2}`,T`\widehat g(\xi)=\frac{e^{-\frac32 i\xi}}2\int_{\mathbb R}f(y)e^{\frac{i\xi y}2}\,dy`, T`=\frac12 e^{-\frac32 i\xi} F\left(-\frac\xi2\right)`],
    T`Il cambio di variabile inverte gli estremi, quindi il fattore di misura è positivo. L’esponenziale ha segno positivo nel termine che contiene $y$, perciò la frequenza nella trasformata di $f$ è negativa per $\xi>0$.|The substitution reverses the limits, so the measure factor is positive. The term in $y$ in the exponent has a positive sign, so the frequency in the transform of $f$ is negative for $\xi>0$.|El cambio de variable invierte los límites, por lo que el factor de medida es positivo. El término en $y$ del exponente lleva signo positivo, de modo que la frecuencia en la transformada de $f$ es negativa para $\xi>0$.`);
  guida(trovare,[T`f(x)=e^{4ix}e^{-2|x+3|}`,T`h(x)=e^{-2|x|},\quad\widehat h(\xi)=\frac4{4+\xi^2}`,T`\mathcal F[h(x+3)](\xi)=e^{3i\xi}\widehat h(\xi)`,T`\widehat f(\xi)=\frac{4e^{3i(\xi-4)}}{4+(\xi-4)^2}`],
    T`La traslazione verso sinistra produce una fase di segno positivo. La modulazione si applica all’intero dato traslato, quindi la sostituzione di $\xi$ con $\xi-4$ modifica anche la fase.|The shift to the left gives a positive phase. Modulation acts on the entire shifted function, so replacing $\xi$ by $\xi-4$ also changes the phase.|La traslación hacia la izquierda produce una fase positiva. La modulación afecta a toda la función trasladada, por lo que al sustituir $\xi$ por $\xi-4$ también cambia la fase.`);
  gruppo(inF);
  for(const [a,b] of coppie) es(1,T`g(x)=${a} f(x${segno(b)})`,T`${a} e^{${c(b)}i\xi} F(\xi)`);
  for(const [a,b] of coppie) es(2,T`g(x)=f(${b>0?a:-a}x${segno(b)})`,T`\frac1{${a}}e^{i\frac{${Math.abs(b)}}{${a}}\xi}F\left(${b>0?'':'-'}\frac{\xi}{${a}}\right)`);
  gruppo(trasformare);
  for(const [a,b] of coppie) es(2,T`f(x)=e^{${c(b)}ix}e^{-${a}(x-2)^2}`,T`\sqrt{\frac{\pi}{${a}}}e^{-2i(\xi${segno(-b)})-\frac{(\xi${segno(-b)})^2}{${4*a}}}`);
  for(const [a,b] of dati) {
    const sin=a%2===1;
    es(3,T`f(x)=e^{-${a}|x|}${sin?'\\sin':'\\cos'}(${b}x)`,
       T`${sin?'-':''}\frac{${sin?4*a*b+'i\\xi':2*a+'(\\xi^2+'+(a*a+b*b)+')'}}{[${a*a}+(\xi-${b})^2][${a*a}+(\xi+${b})^2]}`);
  }

  parte('momenti','Derivate e momenti|Derivatives and moments|Derivadas y momentos',['derivate-fourier']);
  const mom=T`Calcolare $\widehat f'(0)$ e $\widehat f''(0)$.|Find $\widehat f'(0)$ and $\widehat f''(0)$.|Calcular $\widehat f'(0)$ y $\widehat f''(0)$.`;
  guida(mom,[T`f=2\mathbf1_{[-1,3]}`, T`\widehat f'(0)=-2i\int_{-1}^3 x\,dx=-8i`, T`\widehat f''(0)=-2\int_{-1}^3 x^2\,dx`, T`=-\frac23(27+1)=-\frac{56}3`],
    T`Il supporto è limitato e i primi due momenti assoluti sono finiti. Si può quindi derivare sotto il segno di integrale. Ogni derivata del nucleo introduce un fattore $-ix$, il cui quadrato vale $-x^2$.|The support is bounded and the first two absolute moments are finite, so differentiation under the integral sign is valid. Each derivative of the kernel contributes a factor $-ix$, whose square is $-x^2$.|El soporte es acotado y los dos primeros momentos absolutos son finitos, por lo que se puede derivar bajo el signo integral. Cada derivada del núcleo introduce el factor $-ix$, cuyo cuadrado es $-x^2$.`);
  guida(trovare,[T`f(x)=x e^{-8x^2}`,T`G(\xi)=\sqrt{\frac\pi8}e^{-\frac{\xi^2}{32}}`,T`G'(\xi)=-\frac{\xi}{16}G(\xi)`,T`\widehat f(\xi)=iG'(\xi)=-\frac{i\xi}{16}G(\xi)`],
    T`Si prende come $G$ la trasformata della gaussiana senza il fattore $x$. Poiché il prodotto per $x$ è integrabile, la derivazione rispetto alla frequenza dà $G'=-i\widehat f$. Moltiplicando per $i$ si ottiene la trasformata richiesta.|Let $G$ be the transform of the Gaussian without the factor $x$. Since the product with $x$ is integrable, differentiating with respect to frequency gives $G'=-i\widehat f$. Multiplication by $i$ yields the required transform.|Sea $G$ la transformada de la gaussiana sin el factor $x$. Como el producto por $x$ es integrable, al derivar respecto de la frecuencia se obtiene $G'=-i\widehat f$. Al multiplicar por $i$ se obtiene la transformada pedida.`);
  gruppo(T`Per $f$ di Schwartz, esprimere la trasformata di $g$ mediante $F=\widehat f$.|For a Schwartz function $f$, express the transform of $g$ in terms of $F=\widehat f$.|Para una función de Schwartz $f$, expresar la transformada de $g$ en función de $F=\widehat f$.`);
  for(const [a,b] of coppie) es(1,T`g=${a}f''${b>0?'+':''}${c(b)}f'+f`,T`(1-${a}\xi^2${b>0?'+':''}${c(b)}i\xi)F(\xi)`);
  gruppo(mom);
  for(const [a,b] of coppie) {
    const l=b-a-1,h=b+a+1;
    es(2,T`f=${ind(l,h)}`,T`\left(${-2*(a+1)*b}i,${fraz(l**3-h**3,3)}\right)`);
  }
  gruppo(trasformare);
  for(const [a,b] of dati) es(2,T`f(x)=${b}x e^{-${a}|x|}`,T`-\frac{${4*a*b}i\xi}{(${a*a}+\xi^2)^2}`);
  for(const [a,b] of dati) es(3,T`f(x)=(x^2-${b})e^{-${a}x^2}`,T`\left(\frac1{${2*a}}-\frac{\xi^2}{${4*a*a}}-${b}\right)\sqrt{\frac\pi{${a}}}e^{-\frac{\xi^2}{${4*a}}}`);

  parte('convoluzioni','Sovrapposizione e convoluzione|Overlap and convolution|Solapamiento y convolución',['convoluzione','teorema-convoluzione']);
  const conv=T`Calcolare $(f*g)(x)$ nel punto indicato.|Evaluate $(f*g)(x)$ at the given point.|Calcular $(f*g)(x)$ en el punto indicado.`;
  guida(conv,[T`f=\mathbf1_{[-2,1]},\quad g=3\mathbf1_{[1,5]},\quad x=4`, T`-2\le4-y\le1\iff3\le y\le6`,T`[3,6]\cap[1,5]=[3,5]`,T`(f*g)(4)=\int_3^5 3\,dy=6`],
    T`L’integrando è diverso da zero quando $4-y$ appartiene al primo intervallo e $y$ al secondo. Sull’intersezione delle due condizioni il prodotto vale $3$, quindi si moltiplica la lunghezza comune per $3$.|The integrand is nonzero when $4-y$ lies in the first interval and $y$ in the second. The product is $3$ where both conditions hold, so the common length is multiplied by $3$.|El integrando es distinto de cero cuando $4-y$ pertenece al primer intervalo e $y$ al segundo. El producto vale $3$ donde se cumplen ambas condiciones, por lo que se multiplica la longitud común por $3$.`);
  const tc=T`Calcolare $\widehat{f*g}$.|Find $\widehat{f*g}$.|Calcular $\widehat{f*g}$.`;
  guida(tc,[T`f(x)=e^{-2|x-1|},\quad g(x)=e^{-3|x|}`,T`\widehat f=\frac{4e^{-i\xi}}{4+\xi^2},\qquad \widehat g=\frac6{9+\xi^2}`,T`\widehat{f*g}=\widehat f\,\widehat g`,T`=\frac{24e^{-i\xi}}{(4+\xi^2)(9+\xi^2)}`],
    T`Entrambe le funzioni sono integrabili, perciò la trasformata della convoluzione è il prodotto delle trasformate. La traslazione del primo esponenziale di una unità verso destra introduce il fattore $e^{-i\xi}$.|Both functions are integrable, so the Fourier transform of their convolution is the product of their transforms. Shifting the first exponential one unit to the right introduces the factor $e^{-i\xi}$.|Ambas funciones son integrables, por lo que la transformada de su convolución es el producto de sus transformadas. La traslación de la primera exponencial una unidad a la derecha introduce el factor $e^{-i\xi}$.`);
  gruppo(conv);
  for(const [a,b] of coppie) {
    const x=b+1;
    es(1,T`f=${ind(-a,2)},\; g=${a}${ind(-1,4)},\; x=${x}`,String(a*Math.max(0,Math.min(x+a,4)-Math.max(x-2,-1))));
  }
  gruppo(T`Trovare il supporto e il massimo di $f*g$.|Find the support and maximum of $f*g$.|Hallar el soporte y el máximo de $f*g$.`);
  for(const [a,b] of coppie) es(2,T`f=${a}${ind(0,a)},\quad g=${ind(b,3+b)}`,T`[${b},${a+b+3}],\quad ${a*Math.min(a,3)}`);
  gruppo(tc);
  for(const [a,b] of coppie) es(2,T`f(x)=e^{-${a}|x${segno(b)}|},\; g(x)=e^{-x^2}`,T`\frac{${2*a}\sqrt{\pi}}{${a*a}+\xi^2}e^{${c(b)}i\xi-\frac{\xi^2}4}`);
  gruppo(T`Ricavare $(f*g)(x)$ mediante inversione di una gaussiana.|Obtain $(f*g)(x)$ by inverting a Gaussian transform.|Obtener $(f*g)(x)$ mediante la inversión de una transformada gaussiana.`);
  for(const [a,b] of dati) es(3,T`f(x)=e^{-${a}x^2},\; g(x)=e^{-${b}(x-${a})^2}`,T`\sqrt{\frac\pi{${a+b}}}\,e^{-\frac{${a*b}}{${a+b}}(x-${a})^2}`);

  parte('energia','Inversione e identità di Plancherel|Inversion and Plancherel’s identity|Inversión e identidad de Plancherel',['inversione-fourier']);
  const energia=T`Calcolare $\lVert\widehat f\rVert_2^2$.|Compute $\lVert\widehat f\rVert_2^2$.|Calcular $\lVert\widehat f\rVert_2^2$.`;
  guida(energia,[T`f=2\mathbf1_{[0,3]}-\mathbf1_{[2,5]}`,T`\|f\|_2^2=2\cdot 2^2+1\cdot1^2+2\cdot(-1)^2`,T`=8+1+2=11`,T`\lVert\widehat f\rVert_2^2=2\pi\cdot11=22\pi`],
    T`La funzione ha valori $2$, $1$ e $-1$ sui tre intervalli delimitati da $0,2,3,5$, a meno degli estremi. Si integra il quadrato su ciascun intervallo. Con la convenzione del capitolo, Plancherel moltiplica il risultato per $2\pi$.|The function takes the values $2$, $1$ and $-1$ on the three intervals determined by $0,2,3,5$, apart from the endpoints. Integrate its square on each interval. With the convention used here, Plancherel’s identity gives a factor of $2\pi$.|La función toma los valores $2$, $1$ y $-1$ en los tres intervalos delimitados por $0,2,3,5$, salvo en los extremos. Se integra su cuadrado en cada intervalo. Con la convención del capítulo, la identidad de Plancherel introduce un factor de $2\pi$.`);
  const inv=T`Ricavare la funzione continua $f$ dalla trasformata data.|Recover the continuous function $f$ from the given transform.|Obtener la función continua $f$ a partir de la transformada dada.`;
  guida(inv,[T`\widehat f(\xi)=\frac{12e^{2i\xi}}{9+(\xi-1)^2}`,T`h(x)=2e^{-3|x|},\quad\widehat h(\xi)=\frac{12}{9+\xi^2}`, T`g(x)=e^{ix}h(x),\quad\widehat g(\xi)=\widehat h(\xi-1)`,T`f(x)=g(x+2)=2e^{i(x+2)}e^{-3|x+2|}`],
    T`Il denominatore centrato in $1$ corrisponde alla modulazione dell’esponenziale bilaterale. La fase esterna trasla l’intera funzione modulata. L’inversione vale in ogni punto perché il dato ricostruito è continuo e sia il dato sia la trasformata sono integrabili.|The denominator centred at $1$ corresponds to modulating the two-sided exponential. The outer phase shifts the entire modulated function. Inversion holds everywhere because the recovered function is continuous and both it and its transform are integrable.|El denominador centrado en $1$ corresponde a la modulación de la exponencial bilateral. La fase exterior traslada toda la función modulada. La inversión vale en cada punto porque la función reconstruida es continua y tanto ella como su transformada son integrables.`);
  gruppo(energia);
  for(const [a,b] of coppie) es(1,T`f=${a}${ind(-1,2)}${b>0?'+':''}${c(b)}${ind(1,4)}`,T`${2*(2*a*a+(a+b)**2+2*b*b)}\pi`);
  gruppo(inv);
  for(const [a,b] of coppie) es(2,T`\widehat f(\xi)=\frac{${4*a}e^{${c(b)}i\xi}}{${a*a}+\xi^2}`,T`2e^{-${a}|x${segno(b)}|}`);
  gruppo('Calcolare l’integrale mediante l’identità di Plancherel.|Use Plancherel’s identity to evaluate the integral.|Calcular la integral mediante la identidad de Plancherel.');
  for(const [a,b] of dati) es(2,T`\int_{\mathbb R}\frac{\sin(${a}\xi)\sin(${b+1}\xi)}{\xi^2}\,d\xi`,T`${Math.min(a,b+1)}\pi`);
  for(const [a,b] of coppie) es(3,T`\int_{\mathbb R}\frac{\cos(${Math.abs(b)}\xi)}{(${a*a}+\xi^2)^2}\,d\xi`,T`${fraz(1+a*Math.abs(b),2*a**3)}\pi e^{-${a*Math.abs(b)}}`);

  parte('masse','Masse di Dirac e salti|Dirac masses and jumps|Masas de Dirac y saltos',['distribuzioni']);
  const dist=T`Calcolare $\widehat T$ nel senso delle distribuzioni temperate.|Find $\widehat T$ in the sense of tempered distributions.|Calcular $\widehat T$ en el sentido de las distribuciones temperadas.`;
  guida(dist,[T`T=3\delta_{-1}-2\delta'_2`,T`\widehat{\delta_{-1}}=e^{i\xi}`,T`\widehat{\delta'_2}=i\xi e^{-2i\xi}`,T`\widehat T=3e^{i\xi}-2i\xi e^{-2i\xi}`],
    T`La trasformata di una massa si ottiene valutando il nucleo nel punto di concentrazione. La derivata della seconda massa introduce il fattore $i\xi$. Per linearità si conservano i coefficienti delle due distribuzioni.|The transform of a point mass is obtained by evaluating the kernel at its location. Differentiating the second mass introduces the factor $i\xi$. Linearity preserves the two coefficients.|La transformada de una masa puntual se obtiene evaluando el núcleo en su punto de concentración. La derivada de la segunda masa introduce el factor $i\xi$. Por linealidad se conservan ambos coeficientes.`);
  const der=T`Determinare la derivata distribuzionale di $f$.|Find the distributional derivative of $f$.|Determinar la derivada distribucional de $f$.`;
  guida(der,[T`f=4\mathbf1_{[-1,0]}-2\mathbf1_{[0,3]}`, T`\langle f',\varphi\rangle=-4\int_{-1}^0\varphi'+2\int_0^3\varphi'`,T`=4\varphi(-1)-6\varphi(0)+2\varphi(3)`,T`f'=4\delta_{-1}-6\delta_0+2\delta_3`],
    T`Per definizione si integra la derivata della funzione test con il segno cambiato. In zero si sommano due contributi. Il loro coefficiente coincide con il salto dal valore sinistro $4$ al valore destro $-2$.|By definition the derivative acts by integrating against the negative of the test function’s derivative. Two terms combine at zero. Their coefficient equals the jump from the left value $4$ to the right value $-2$.|Por definición se integra contra la derivada de la función de prueba cambiada de signo. En cero se suman dos términos. Su coeficiente equivale al salto del valor izquierdo $4$ al valor derecho $-2$.`);
  gruppo(dist);
  for(const [a,b] of coppie) es(1,T`T=${a}\delta_{${b}}+\delta_0`,T`${a}e^{${c(-b)}i\xi}+1`);
  gruppo(der);
  for(const [a,b] of dati) es(2,T`f=${a}${ind(-b,0)}-${b}${ind(0,a)}`,T`${a}\delta_{-${b}}-${a+b}\delta_0+${b}\delta_{${a}}`);
  gruppo(dist);
  for(const [a,b] of coppie) es(2,T`T=\delta''_{${b}}+${a}\delta'_{${b}}`,T`(-\xi^2+${a}i\xi)e^{${c(-b)}i\xi}`);
  gruppo(T`Calcolare $f''$ in senso distribuzionale.|Find $f''$ in the distributional sense.|Calcular $f''$ en sentido distribucional.`);
  for(const [a,b] of coppie) es(3,T`f(x)=e^{-${a}|x${segno(-b)}|}`,T`${a*a}e^{-${a}|x${segno(-b)}|}-${2*a}\delta_{${b}}`);

  parte('diffusione','Diffusione sulla retta|Diffusion on the real line|Difusión en la recta',['calore-fourier']);
  const eq=T`Per $u_t=\kappa u_{xx}$ sulla retta, trovare la soluzione di Schwartz per $t>0$ con dato iniziale $u_0$.|For $u_t=\kappa u_{xx}$ on the real line, find the Schwartz class solution for $t>0$ with initial data $u_0$.|Para $u_t=\kappa u_{xx}$ en la recta, hallar la solución de la clase de Schwartz para $t>0$ con dato inicial $u_0$.`;
  guida(eq,[T`\kappa=2,\quad u_0(x)=3e^{-x^2}`,T`\widehat u_0(\xi)=3\sqrt\pi\,e^{-\frac{\xi^2}4}`,T`\widehat u(t,\xi)=e^{-2t\xi^2}\widehat u_0(\xi)`,T`=3\sqrt\pi\,e^{-\frac{1+8t}{4}\xi^2}`,T`u(t,x)=\frac3{\sqrt{1+8t}}e^{-\frac{x^2}{1+8t}}`],
    T`La trasformata rispetto a $x$ riduce il problema all’equazione $\partial_t\widehat u=-2\xi^2\widehat u$. Il prodotto di due gaussiane è ancora una gaussiana. Per invertire si confrontano gli esponenti e si regola il coefficiente in modo da conservare la massa $3\sqrt\pi$.|Transforming in $x$ reduces the problem to $\partial_t\widehat u=-2\xi^2\widehat u$. The product of two Gaussians is again Gaussian. To invert, compare exponents and adjust the coefficient so that the mass remains $3\sqrt\pi$.|Al transformar respecto de $x$ se obtiene $\partial_t\widehat u=-2\xi^2\widehat u$. El producto de dos gaussianas es otra gaussiana. Para invertir se comparan los exponentes y se ajusta el coeficiente para conservar la masa $3\sqrt\pi$.`);
  const mm=T`Per la soluzione di Schwartz di $u_t=u_{xx}$ sulla retta con dato $u_0$, calcolare $\int_{\mathbb R}x u(t,x)\,dx$.|For the Schwartz class solution of $u_t=u_{xx}$ on the real line with initial data $u_0$, find $\int_{\mathbb R}x u(t,x)\,dx$.|Para la solución de la clase de Schwartz de $u_t=u_{xx}$ en la recta con dato $u_0$, calcular $\int_{\mathbb R}x u(t,x)\,dx$.`;
  guida(mm,[T`u_0(x)=4e^{-(x-3)^2}`,T`\partial_\xi\widehat u(t,0)=\widehat u_0'(0)`,T`\int_{\mathbb R}x u(t,x)\,dx=i\widehat u_0'(0)`,T`=4\int_{\mathbb R}(y+3)e^{-y^2}\,dy=12\sqrt\pi`],
    T`Il moltiplicatore $e^{-t\xi^2}$ vale uno in zero e la sua derivata è nulla in quel punto. La regola del prodotto dà quindi la conservazione del primo momento. Ponendo $y=x-3$, il termine dispari ha integrale nullo.|The multiplier $e^{-t\xi^2}$ equals one at zero and its derivative vanishes there. The product rule thus gives conservation of the first moment. With $y=x-3$, the odd term integrates to zero.|El multiplicador $e^{-t\xi^2}$ vale uno en cero y su derivada se anula allí. Por la regla del producto se conserva el primer momento. Al poner $y=x-3$, la integral del término impar es nula.`);
  gruppo(T`Per $u_t=\kappa u_{xx}$ sulla retta e dato di Schwartz, calcolare $\widehat u(t,\xi)$ alla frequenza indicata.|For $u_t=\kappa u_{xx}$ on the real line with Schwartz initial data, find $\widehat u(t,\xi)$ at the given frequency.|Para $u_t=\kappa u_{xx}$ en la recta con dato de Schwartz, calcular $\widehat u(t,\xi)$ en la frecuencia indicada.`);
  for(const [a,b] of coppie) es(1,T`\kappa=${a},\quad\xi=${b},\quad \widehat u_0(${b})=${a+b}`,T`${c(a+b)}e^{-${a*b*b}t}`);
  gruppo(mm);
  for(const [a,b] of coppie) es(2,T`u_0(x)=${a}e^{-(x${segno(-b)})^2}`, T`${a*b}\sqrt{\pi}`);
  gruppo(eq);
  for(const [a,b] of coppie) es(2,T`\kappa=${a},\quad u_0(x)=e^{-2(x${segno(-b)})^2}`,T`\frac1{\sqrt{1+${8*a}t}}e^{-\frac{2(x${segno(-b)})^2}{1+${8*a}t}}`);
  for(const [a,b] of dati) es(3,T`\kappa=${a},\quad u_0(x)=x e^{-${b}x^2}`,T`\frac{x}{(1+${4*a*b}t)^{\frac32}}e^{-\frac{${b}x^2}{1+${4*a*b}t}}`);
}
