// Calcoli in C. Tutte le formule sono comuni alle tre edizioni.
export default function ({ parte, gruppo, es, guida }) {
  const T = String.raw;
  const sei = (livello, f) => {
    for (let a = 2; a <= 7; a++) es(livello, ...f(a, 2 + ((a + 2) % 5)));
  };
  const mancante = [T`\text{Il limite non esiste}`, T`\text{The limit does not exist}`, T`\text{El límite no existe}`];
  const frac = (a, b) => {
    const gcd = (x,y) => y ? gcd(y, x % y) : x;
    const d = gcd(Math.abs(a), b);
    return b === d ? String(a/d) : T`${a<0?'-':''}\frac{${Math.abs(a)/d}}{${b/d}}`;
  };
  parte('limiti-nel-piano', 'Limiti nel piano complesso|Limits in the complex plane|Límites en el plano complejo',['dominio-complesso']);
  guida('Calcolare il limite.|Evaluate the limit.|Calcular el límite.',
    [T`\lim_{z\to0}\left(4i+\frac{z^2\bar z}{|z|}\right)`,T`\left|\frac{z^2\bar z}{|z|}\right|=\frac{|z|^3}{|z|}=|z|^2`,T`|z|^2\to0`,T`L=4i`],
    'Il coniugato ha lo stesso modulo di $z$. Il modulo del termine aggiunto a $4i$ dipende quindi soltanto dalla distanza da zero e tende a zero lungo ogni cammino.|Conjugation preserves the modulus of $z$. The modulus of the term added to $4i$ therefore depends only on the distance from zero and tends to zero along every path.|El conjugado tiene el mismo módulo que $z$. Por tanto, el módulo del término sumado a $4i$ solo depende de la distancia a cero y tiende a cero por cualquier camino.');
  guida('Stabilire se esiste il limite in zero.|Determine whether the limit at zero exists.|Determinar si existe el límite en cero.',
    [T`f(z)=\frac{z+3\bar z}{2z},\quad z\ne0`,T`t\in\mathbb R\setminus\{0\}`,T`f(t)=\frac{4t}{2t}=2`,T`f(it)=\frac{-2it}{2it}=-1`,T`\nexists\lim_{z\to0}f(z)`],
    'Sull’asse reale la coniugazione lascia il punto invariato. Sull’asse immaginario ne cambia il segno. I due valori restano diversi quando $t$ tende a zero, quindi il limite non esiste.|Conjugation fixes points on the real axis and changes the sign of points on the imaginary axis. The two values remain different as $t$ tends to zero, so the limit does not exist.|La conjugación deja fijos los puntos del eje real y cambia el signo de los del eje imaginario. Los dos valores siguen siendo distintos cuando $t$ tiende a cero, por lo que el límite no existe.');
  gruppo('Calcolare i limiti semplificando il quoziente.|Simplify the quotient and evaluate each limit.|Simplificar el cociente y calcular los límites.');
  sei(1,(a,b)=>[T`\lim_{z\to ${a}i}\frac{z^2+${a*a}}{z-${a}i}`,T`${2*a}i`]);
  gruppo('Calcolare i limiti con una stima del modulo.|Use a modulus bound to evaluate each limit.|Calcular los límites mediante una cota del módulo.');
  sei(2,(a,b)=>[T`\lim_{z\to0}\left(${b}+\frac{\bar z^{${a+1}}}{z^{${a}}}\right)`,String(b)]);
  gruppo('Calcolare il limite, se esiste.|Evaluate each limit if it exists.|Calcular el límite si existe.');
  sei(2,(a,b)=>[T`\lim_{z\to0}\frac{${a}z^2+${b}\bar z^{${a}}}{|z|^2}`,mancante]);
  gruppo(T`Per $z=x+iy$, studiare il limite all’origine confrontando rette e curve.|For $z=x+iy$, investigate the limit at the origin by comparing lines and curves.|Para $z=x+iy$, estudiar el límite en el origen comparando rectas y curvas.`);
  sei(3,(a,b)=>[T`\lim_{z\to0}\frac{x^{${a+(a%2)}}y}{x^{${2*a}}+${b}y^2}`,a%2?'0':mancante]);

  parte('derivata-complessa','Derivate di funzioni olomorfe|Derivatives of holomorphic functions|Derivadas de funciones holomorfas',['derivata-complessa','esponenziale-complesso']);
  guida(T`Calcolare $f'(i)$.|Find $f'(i)$.|Calcular $f'(i)$.`,
    [T`f(z)=(z^2+4)e^{2z}`,T`f'(z)=2ze^{2z}+2(z^2+4)e^{2z}`,T`f'(i)=(2i+2(-1+4))e^{2i}`,T`f'(i)=(6+2i)e^{2i}`],
    'I due fattori sono interi, quindi si applica la regola del prodotto. La derivata dell’esponente vale $2$ e moltiplica il secondo termine. Sostituendo $i$ si ottiene il valore richiesto.|Both factors are entire, so the product rule applies. The derivative of the exponent is $2$, which multiplies the second term. Substituting $i$ gives the required value.|Ambos factores son funciones enteras, por lo que se aplica la regla del producto. La derivada del exponente vale $2$ y multiplica el segundo término. Al sustituir $i$ se obtiene el valor pedido.');
  guida(T`Calcolare $f''(0)$.|Find $f''(0)$.|Calcular $f''(0)$.`,
    [T`f(z)=\frac{z+i}{z+1}`,T`f'(z)=\frac{z+1-(z+i)}{(z+1)^2}`,T`f''(z)=\frac{-2(1-i)}{(z+1)^3}`,T`f''(0)=-2+2i`],
    'Il denominatore è diverso da zero in un intorno dell’origine, quindi si può derivare il quoziente. Al numeratore della derivata prima resta la costante $1-i$. La seconda derivazione riguarda solo la potenza del denominatore.|The denominator is nonzero near the origin, so the quotient rule applies. The numerator of the first derivative reduces to the constant $1-i$. Only the power of the denominator varies in the second differentiation.|El denominador es distinto de cero en un entorno del origen, por lo que se aplica la regla del cociente. El numerador de la primera derivada se reduce a la constante $1-i$. Al volver a derivar, solo varía la potencia del denominador.');
  gruppo(T`Calcolare $f'(i)$.|Find $f'(i)$.|Calcular $f'(i)$.`);
  sei(1,(a,b)=>[T`f(z)=${a}z^3+${b}z^2`,T`-${3*a}+${2*b}i`]);
  gruppo(T`Calcolare $f'(0)$ applicando la regola della catena.|Use the chain rule to find $f'(0)$.|Aplicar la regla de la cadena para calcular $f'(0)$.`);
  sei(2,(a,b)=>[T`f(z)=\sin(${a}z)\,e^{${b}z+i}`,T`${a}e^i`]);
  gruppo(T`Determinare $f'(z)$ nella parte del piano in cui è definita $f$.|Find $f'(z)$ on the domain of $f$.|Hallar $f'(z)$ en el dominio de $f$.`);
  sei(2,(a,b)=>[T`f(z)=\frac{${a}z-${b}}{z+${a}}`,T`\frac{${a*a+b}}{(z+${a})^2}`]);
  gruppo(T`Determinare la derivata di ordine $n$ nell’origine.|Find the derivative of order $n$ at the origin.|Hallar la derivada de orden $n$ en el origen.`);
  sei(3,(a,b)=>[T`f(z)=z^2 e^{${b}z},\quad n=${a+2}`,String((a+2)*(a+1)*(b**a))]);

  parte('criterio-cr','Condizioni di Cauchy-Riemann|Cauchy–Riemann equations|Ecuaciones de Cauchy-Riemann',['cauchy-riemann','derivata-complessa']);
  guida(T`Determinare $a,b$ reali affinché $f$ sia intera.|Find real $a,b$ such that $f$ is entire.|Hallar $a,b$ reales para que $f$ sea entera.`,
    [T`f(x+iy)=3x+ay+i(4x+by)`,T`u_x=3,\quad v_y=b`,T`u_y=a,\quad v_x=4`,T`b=3,\quad a=-4`,T`f(z)=(3+4i)z`],
    T`Le componenti sono polinomi, quindi sono differenziabili come funzioni reali. Le condizioni $u_x=v_y$ e $u_y=-v_x$ sono perciò necessarie e sufficienti. Sostituendo le derivate si ottengono entrambi i parametri.|The components are polynomials, so they are differentiable as real functions. Thus $u_x=v_y$ and $u_y=-v_x$ are necessary and sufficient. Substituting the derivatives determines both parameters.|Las componentes son polinomios, por lo que son diferenciables como funciones reales. Así, las condiciones $u_x=v_y$ y $u_y=-v_x$ son necesarias y suficientes. Al sustituir las derivadas se determinan ambos parámetros.`);
  guida('Trovare tutti i punti di derivabilità complessa e la derivata.|Find all points of complex differentiability and the derivative there.|Hallar todos los puntos de derivabilidad compleja y la derivada en ellos.',
    [T`f(x+iy)=x^2+3iy^2`,T`u_x=2x,\quad v_y=6y`,T`u_y=v_x=0`,T`2x=6y\iff x=3y`,T`f'(3y+iy)=6y`],
    T`Le componenti sono di classe $C^1$. La seconda equazione di Cauchy-Riemann vale ovunque, mentre la prima individua una retta. Su questa retta la derivata vale $u_x+iv_x=2x$.|The components are $C^1$. The second Cauchy–Riemann equation holds everywhere, while the first defines a line. On this line the derivative is $u_x+iv_x=2x$.|Las componentes son de clase $C^1$. La segunda ecuación de Cauchy-Riemann se cumple en todo el plano, mientras que la primera define una recta. En esta recta la derivada vale $u_x+iv_x=2x$.`);
  gruppo(T`Determinare il parametro reale $a$ per cui $f$ è intera.|Find the real parameter $a$ for which $f$ is entire.|Determinar el parámetro real $a$ para que $f$ sea entera.`);
  sei(1,(a,b)=>[T`f(x+iy)=${a}x+${b}y+i(ax+${a}y)`,T`a=-${b}`]);
  gruppo(T`Per quali valori reali di $a,b$ la funzione è olomorfa su tutto il piano?|For which real values of $a,b$ is the function holomorphic on the whole plane?|¿Para qué valores reales de $a,b$ es holomorfa la función en todo el plano?`);
  sei(2,(a,b)=>[T`f(x+iy)=${a}xy+i(ax^2+by^2)`,T`a=${frac(-a,2)},\quad b=${frac(a,2)}`]);
  gruppo(T`Per $z=x+iy$, trovare il luogo di derivabilità e la derivata su tale insieme.|For $z=x+iy$, find the set of points of differentiability and the derivative there.|Para $z=x+iy$, hallar el conjunto de puntos de derivabilidad y la derivada en él.`);
  sei(2,(a,b)=>[T`f(z)=(x-${a})^2+${b}z`,T`x=${a},\quad f'(z)=${b}`]);
  gruppo('Trovare tutti i punti di derivabilità complessa e i corrispondenti valori della derivata.|Find every point of complex differentiability and the corresponding derivative.|Hallar todos los puntos de derivabilidad compleja y los valores correspondientes de la derivada.');
  sei(3,(a,b)=>[T`f(z)=z^2+\bar z^3-${3*a*a}\bar z`,T`z=\pm ${a},\quad f'(\pm ${a})=\pm ${2*a}`]);

  parte('equazioni-esponenziali','Equazioni esponenziali e trigonometriche|Exponential and trigonometric equations|Ecuaciones exponenciales y trigonométricas',['esponenziale-complesso']);
  guida('Risolvere l’equazione nel piano complesso.|Solve the equation in the complex plane.|Resolver la ecuación en el plano complejo.',
    [T`e^{2z}=-5i,\quad z=x+iy`,T`e^{2x}=5,\quad 2y=-\frac{\pi}{2}+2k\pi`,T`z=\frac{\log5}{2}+i\left(-\frac{\pi}{4}+k\pi\right)`,T`k\in\mathbb Z`],
    T`Il modulo dell’esponenziale determina $x$. L’argomento di $-5i$ è $-\dfrac{\pi}{2}$ a meno di giri interi. Dividendo l’equazione degli argomenti per due si ottiene un passo di $\pi$ per $y$.|The modulus of the exponential determines $x$. An argument of $-5i$ is $-\dfrac{\pi}{2}$ up to whole turns. Dividing the argument equation by two gives a spacing of $\pi$ for $y$.|El módulo de la exponencial determina $x$. Un argumento de $-5i$ es $-\dfrac{\pi}{2}$ salvo vueltas completas. Al dividir la ecuación de los argumentos entre dos se obtiene un paso de $\pi$ para $y$.`);
  guida('Determinare tutte le soluzioni complesse.|Find all complex solutions.|Hallar todas las soluciones complejas.',
    [T`\cos z=\frac54,\quad w=e^{iz}`,T`w+\frac1w=\frac52`,T`(2w-1)(w-2)=0`,T`e^{iz}=2\quad\lor\quad e^{iz}=\frac12`,T`z=2k\pi\pm i\log2,\quad k\in\mathbb Z`],
    T`L’esponenziale non si annulla, quindi si può moltiplicare per $2w$. Le due radici sono reali positive. Scrivendo $z=x+iy$, l’argomento impone $x=2k\pi$ e il modulo $e^{-y}$ determina i due valori opposti di $y$.|The exponential never vanishes, so we can multiply by $2w$. Both roots are positive real numbers. Writing $z=x+iy$, the argument gives $x=2k\pi$ and the modulus $e^{-y}$ determines the two opposite values of $y$.|La exponencial nunca se anula, por lo que se puede multiplicar por $2w$. Ambas raíces son reales positivas. Al escribir $z=x+iy$, el argumento impone $x=2k\pi$ y el módulo $e^{-y}$ determina los dos valores opuestos de $y$.`);
  const soluzioni=T`Determinare tutte le soluzioni in $\mathbb C$, con $k\in\mathbb Z$.|Find all solutions in $\mathbb C$, with $k\in\mathbb Z$.|Hallar todas las soluciones en $\mathbb C$, con $k\in\mathbb Z$.`;
  gruppo(soluzioni);
  sei(1,(a,b)=>[T`e^z=${a}i`,T`z=\log ${a}+i\left(\frac{\pi}{2}+2k\pi\right)`]);
  gruppo(T`Risolvere rispetto a $z=x+iy$, con $k\in\mathbb Z$.|Solve for $z=x+iy$, with $k\in\mathbb Z$.|Resolver para $z=x+iy$, con $k\in\mathbb Z$.`);
  sei(2,(a,b)=>[T`e^{${a}iz}=-${b}`,T`z=\frac{(2k+1)\pi-i\log ${b}}{${a}}`]);
  gruppo(T`Usare una sostituzione per trovare tutte le soluzioni, con $k\in\mathbb Z$.|Use a substitution to find all solutions, with $k\in\mathbb Z$.|Usar una sustitución para hallar todas las soluciones, con $k\in\mathbb Z$.`);
  sei(2,(a,b)=>[T`e^{2z}-${a-1===1?'':a-1}e^z-${a}=0`,T`\begin{gathered} z=\log ${a}+2k\pi i\\ \lor\quad z=(2k+1)\pi i \end{gathered}`]);
  gruppo(soluzioni);
  sei(3,(a,b)=>[T`\cos(${b}z)=-${frac(a*a+1,2*a)}`,T`z=\frac{(2k+1)\pi\pm i\log ${a}}{${b}}`]);

  parte('rami','Logaritmi e potenze complesse|Logarithms and complex powers|Logaritmos y potencias complejas',['logaritmo']);
  guida('Calcolare il logaritmo principale.|Evaluate the principal logarithm.|Calcular el logaritmo principal.',
    [T`w=3e^{\frac{13\pi i}{6}}`,T`\frac{13\pi}{6}-2\pi=\frac\pi6`,T`|w|=3,\quad\operatorname{Arg}w=\frac\pi6`,T`\operatorname{Log}w=\log3+\frac{\pi i}{6}`],
    T`Sottraendo un giro si ottiene un angolo in $(-\pi,\pi)$. Per definizione del ramo principale, la parte reale del logaritmo è il logaritmo del modulo e la parte immaginaria è questo angolo.|Subtracting one full turn gives an angle in $(-\pi,\pi)$. By definition of the principal branch, the real part of the logarithm is the logarithm of the modulus and its imaginary part is this angle.|Al restar una vuelta completa se obtiene un ángulo en $(-\pi,\pi)$. Por definición de la rama principal, la parte real del logaritmo es el logaritmo del módulo y la parte imaginaria es este ángulo.`);
  guida('Calcolare la potenza usando il ramo principale.|Evaluate the power using the principal branch.|Calcular la potencia usando la rama principal.',
    [T`w=(2i)^{3i}`,T`\operatorname{Log}(2i)=\log2+\frac{\pi i}{2}`,T`3i\operatorname{Log}(2i)=3i\log2-\frac{3\pi}{2}`,T`w=e^{-\frac{3\pi}{2}}e^{3i\log2}`],
    T`La definizione di potenza complessa richiede di moltiplicare il logaritmo scelto per l’esponente. Poiché $i^2=-1$, il termine che contiene $\pi$ è reale negativo e determina il modulo del risultato.|By the definition of a complex power, we multiply the chosen logarithm by the exponent. Since $i^2=-1$, the term containing $\pi$ is real and negative and determines the modulus of the result.|La definición de potencia compleja requiere multiplicar el logaritmo elegido por el exponente. Como $i^2=-1$, el término que contiene $\pi$ es real negativo y determina el módulo del resultado.`);
  gruppo(T`Calcolare $\operatorname{Log}w$ con argomento in $(-\pi,\pi)$.|Find $\operatorname{Log}w$ with argument in $(-\pi,\pi)$.|Calcular $\operatorname{Log}w$ con argumento en $(-\pi,\pi)$.`);
  sei(1,(a,b)=>[T`w=${a}e^{\frac{${8*a+(a%2?5:3)}\pi i}{4}}`,T`\log ${a}${a%2?'-':'+'}\frac{3\pi i}{4}`]);
  gruppo(T`Calcolare $L(w)$ per il ramo con argomento in $(0,2\pi)$.|Evaluate $L(w)$ for the branch with argument in $(0,2\pi)$.|Calcular $L(w)$ para la rama con argumento en $(0,2\pi)$.`);
  sei(2,(a,b)=>[T`w=${a}(1-i)`,T`\log(${a}\sqrt2)+\frac{7\pi i}{4}`]);
  gruppo(T`Determinare la radice quadrata principale di $w$.|Find the principal square root of $w$.|Hallar la raíz cuadrada principal de $w$.`);
  sei(2,(a,b)=>[T`w=${a*a-1}${a%2?'-':'+'}${2*a}i`,T`${a}${a%2?'-':'+'}i`]);
  gruppo(T`Calcolare il valore principale della potenza e il suo modulo.|Find the principal value of the power and its modulus.|Hallar el valor principal de la potencia y su módulo.`);
  sei(3,(a,b)=>[T`w=(-${a}i)^{${b}i}`,T`\begin{gathered}w=e^{\frac{${b}\pi}{2}}e^{${b}i\log ${a}}\\|w|=e^{\frac{${b}\pi}{2}}\end{gathered}`]);

  parte('coniugate','Armonicità e coniugate armoniche|Harmonicity and harmonic conjugates|Armonicidad y conjugadas armónicas',['armoniche','cauchy-riemann']);
  guida(T`Per quale valore reale di $a$ la funzione è armonica?|For which real value of $a$ is the function harmonic?|¿Para qué valor real de $a$ es armónica la función?`,
    [T`u(x,y)=2x^3+axy^2+7y`,T`u_{xx}=12x,\qquad u_{yy}=2ax`,T`\Delta u=(12+2a)x`,T`12+2a=0\iff a=-6`],
    T`Il polinomio ha derivate seconde continue. È quindi armonico se il laplaciano si annulla per ogni punto. Poiché $x$ varia su tutta la retta reale, deve annullarsi il suo coefficiente.|The polynomial has continuous second derivatives. It is therefore harmonic if its Laplacian vanishes everywhere. Since $x$ ranges over the real line, its coefficient must vanish.|El polinomio tiene derivadas segundas continuas. Por tanto, es armónico si su laplaciano se anula en cada punto. Como $x$ recorre toda la recta real, su coeficiente debe anularse.`);
  guida(T`Trovare $v$ affinché $u+iv$ sia intera e $v(0,0)=1$.|Find $v$ so that $u+iv$ is entire and $v(0,0)=1$.|Hallar $v$ para que $u+iv$ sea entera y $v(0,0)=1$.`,
    [T`u(x,y)=4xy+3x`,T`v_y=u_x=4y+3`,T`v=2y^2+3y+C(x)`,T`C'(x)=-u_y=-4x`,T`v=2y^2+3y-2x^2+1`],
    T`Integrando rispetto a $y$, la costante può dipendere da $x$. La seconda condizione di Cauchy-Riemann ne fissa la derivata. Il valore nell’origine dà $C(0)=1$, quindi la coniugata è determinata.|When integrating with respect to $y$, the constant may depend on $x$. The second Cauchy–Riemann equation fixes its derivative. The value at the origin gives $C(0)=1$, so the conjugate is determined.|Al integrar respecto de $y$, la constante puede depender de $x$. La segunda ecuación de Cauchy-Riemann fija su derivada. El valor en el origen da $C(0)=1$, por lo que queda determinada la conjugada.`);
  gruppo(T`Trovare $c$ reale affinché $\Delta u=0$ su tutto il piano.|Find real $c$ such that $\Delta u=0$ throughout the plane.|Hallar $c$ real para que $\Delta u=0$ en todo el plano.`);
  sei(1,(a,b)=>[T`u=${a}x^2+${b}xy+cy^2`,T`c=-${a}`]);
  const conj=T`Trovare la coniugata $v$ di $u$ per cui $u+iv$ è intera e $v(0,0)=0$.|Find the conjugate $v$ of $u$ for which $u+iv$ is entire and $v(0,0)=0$.|Hallar la conjugada $v$ de $u$ para la que $u+iv$ es entera y $v(0,0)=0$.`;
  gruppo(conj);
  sei(2,(a,b)=>[T`u=${a}(x^2-y^2)+${b}y`,T`v=${2*a}xy-${b}x`]);
  gruppo(T`Ricostruire la funzione intera a partire dalla sua parte immaginaria $v$, sapendo che $f(0)=0$.|Recover the entire function from its imaginary part $v$, given $f(0)=0$.|Reconstruir la función entera a partir de su parte imaginaria $v$, sabiendo que $f(0)=0$.`);
  sei(2,(a,b)=>[T`v=e^{${a}x}\sin(${a}y)+${b}x`,T`f(z)=e^{${a}z}-1+${b}iz`]);
  gruppo(T`Determinare $a,b$ reali affinché il polinomio sia armonico.|Find real $a,b$ for which the polynomial is harmonic.|Hallar $a,b$ reales para que el polinomio sea armónico.`);
  sei(3,(a,b)=>[T`u=${a}x^4+ax^2y^2+by^4+${b}xy`,T`a=-${6*a},\quad b=${a}`]);

  parte('conformita','Conformità, aree e inverse locali|Conformality, areas and local inverses|Conformidad, áreas e inversas locales',['conformi','jacobiano-complesso']);
  guida(T`Determinare i fattori locali di lunghezza e area in $z_0$.|Find the local length and area scale factors at $z_0$.|Hallar los factores de escala locales de longitud y área en $z_0$.`,
    [T`f(z)=z^2+iz,\quad z_0=2+i`,T`f'(2+i)=2(2+i)+i=4+3i`,T`|f'(2+i)|=\sqrt{16+9}=5`,T`J_f(2+i)=5^2=25`],
    T`Il polinomio è olomorfo e la derivata nel punto è diversa da zero. Il differenziale moltiplica le lunghezze per il modulo della derivata. Le aree variano quindi secondo il quadrato di tale fattore.|The polynomial is holomorphic and its derivative at the point is nonzero. The differential scales lengths by the modulus of the derivative. Areas therefore scale by the square of this factor.|El polinomio es holomorfo y su derivada en el punto es distinta de cero. El diferencial multiplica las longitudes por el módulo de la derivada. Las áreas se multiplican, por tanto, por el cuadrado de este factor.`);
  guida(T`Determinare l’immagine della retta indicata.|Find the image of the given line.|Hallar la imagen de la recta indicada.`,
    [T`w=\frac1z,\qquad \operatorname{Im}z=1`,T`w=p+iq\ne0,\quad z=\frac{p-iq}{p^2+q^2}`,T`-q=p^2+q^2`,T`p^2+\left(q+\frac12\right)^2=\frac14,\quad w\ne0`],
    T`Sostituendo l’inversa nella condizione sulla parte immaginaria si ottiene un’equazione di secondo grado. Completando il quadrato si riconosce una circonferenza. Si esclude l’origine perché nessun reciproco può essere nullo.|Substituting the inverse into the condition on the imaginary part yields a quadratic equation. Completing the square gives a circle. The origin is excluded because no reciprocal can equal zero.|Al sustituir la inversa en la condición sobre la parte imaginaria se obtiene una ecuación de segundo grado. Al completar el cuadrado se reconoce una circunferencia. Se excluye el origen porque ningún recíproco puede ser cero.`);
  gruppo(T`Calcolare il determinante jacobiano reale $J_f$.|Find the real Jacobian determinant $J_f$.|Calcular el determinante jacobiano real $J_f$.`);
  sei(1,(a,b)=>[T`f(z)=(${a}+${b}i)z+1`,String(a*a+b*b)]);
  gruppo(T`Determinare i punti in cui $f$ non è conforme.|Find the points at which $f$ is not conformal.|Determinar los puntos en los que $f$ no es conforme.`);
  sei(2,(a,b)=>[T`f(z)=z^3+${3*a*a}z+${b}i`,T`z=\pm ${a}i`]);
  gruppo(T`Per l’inversa locale $g$ con $g(f(z_0))=z_0$, calcolare $g'(f(z_0))$.|For the local inverse $g$ with $g(f(z_0))=z_0$, find $g'(f(z_0))$.|Para la inversa local $g$ con $g(f(z_0))=z_0$, calcular $g'(f(z_0))$.`);
  sei(2,(a,b)=>[T`f(z)=\frac{z+${a}}{${b}-z},\quad z_0=0`,frac(b*b,a+b)]);
  gruppo(T`Determinare l’immagine del semipiano sotto la trasformazione indicata.|Find the image of the half-plane under the given transformation.|Hallar la imagen del semiplano mediante la transformación indicada.`);
  sei(3,(a,b)=>[T`w=\frac{${b}}{z},\quad\operatorname{Re}z>${a}`,T`\left|w-${frac(b,2*a)}\right|<${frac(b,2*a)}`]);
}
