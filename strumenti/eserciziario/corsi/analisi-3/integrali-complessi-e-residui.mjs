// Circonferenze, sviluppi e residui. Ciascun gruppo esplicita il verso del contorno.
export default function ({ parte, gruppo, es, guida }) {
  const T = String.raw;
  function sei(l, f) {
    for(let n=2; n<=7; n++) es(l,...f(n,[3,5,2,6,7,4][n-2]));
  }
  function q(a,b,c='') {
    const gcd=(x,y)=>y?gcd(y,x%y):x;
    if(!a) return '0';
    const d=gcd(Math.abs(a),b), num=(Math.abs(a)===d && c?'':Math.abs(a)/d)+c;
    return (a<0?'-':'')+(b===d?num:T`\frac{${num}}{${b/d}}`);
  }
  const pos='Calcolare gli integrali percorrendo ogni circonferenza una volta in senso antiorario.|Evaluate the integrals, traversing each circle once counterclockwise.|Calcular las integrales recorriendo cada circunferencia una vez en sentido antihorario.';
  const neg='Calcolare gli integrali percorrendo ogni circonferenza una volta in senso orario.|Evaluate the integrals, traversing each circle once clockwise.|Calcular las integrales recorriendo cada circunferencia una vez en sentido horario.';
  const esempio='Calcolare l’integrale sulla circonferenza orientata in senso antiorario.|Evaluate the integral on the counterclockwise circle.|Calcular la integral sobre la circunferencia orientada en sentido antihorario.';
  const res0='Calcolare il residuo in zero.|Find the residue at zero.|Calcular el residuo en cero.';
  const reale='Calcolare l’integrale reale con il teorema dei residui.|Evaluate the real integral using the residue theorem.|Calcular la integral real mediante el teorema de los residuos.';
  const zeri='Contare gli zeri nella regione indicata, tenendo conto delle molteplicità.|Count the zeros in the given region, including multiplicities.|Contar los ceros en la región indicada, teniendo en cuenta sus multiplicidades.';

  parte('cammini','Primitive, archi e orientazione|Antiderivatives, arcs and orientation|Primitivas, arcos y orientación',['integrale-complesso','cauchy']);
  guida(T`Calcolare l’integrale sul segmento orientato da $i$ a $2$.|Evaluate the integral on the line segment from $i$ to $2$.|Calcular la integral sobre el segmento orientado de $i$ a $2$.`,
    [T`\int_\gamma (3z^2-2z)\,dz`,T`F(z)=z^3-z^2`,T`F(2)=8-4=4`,T`F(i)=-i+1`,T`F(2)-F(i)=3+i`],
    T`Il polinomio ha una primitiva su tutto il piano. L’integrale dipende quindi soltanto dagli estremi orientati. Si sottrae il valore della primitiva nel punto iniziale da quello nel punto finale.|The polynomial has an antiderivative on the whole plane. The integral therefore depends only on the ordered endpoints. Subtract the value of the antiderivative at the initial point from its value at the final point.|El polinomio tiene una primitiva en todo el plano. Por tanto, la integral solo depende de los extremos y su orden. Se resta el valor de la primitiva en el punto inicial de su valor en el punto final.`);
  guida('Calcolare l’integrale sull’arco parametrizzato.|Evaluate the integral along the parametrized arc.|Calcular la integral sobre el arco parametrizado.',
    [T`\int_\gamma\bar z\,dz,\quad z=3e^{-it},\quad 0\le t\le\frac\pi3`,T`\bar z=3e^{it},\quad dz=-3ie^{-it}\,dt`,T`\bar z\,dz=-9i\,dt`,T`-9i\int_0^{\frac\pi3}dt=-3\pi i`],
    T`Il segno negativo dell’esponente indica il verso orario e compare anche nella derivata del cammino. Moltiplicando il coniugato per il differenziale, gli esponenziali si semplificano e resta un integrando costante.|The negative sign in the exponent indicates clockwise motion and also appears in the derivative of the path. Multiplying the conjugate by the differential cancels the exponentials, leaving a constant integrand.|El signo negativo del exponente indica el sentido horario y también aparece en la derivada del camino. Al multiplicar el conjugado por el diferencial se cancelan las exponenciales y queda un integrando constante.`);
  gruppo('Calcolare gli integrali lungo il segmento orientato fra gli estremi indicati.|Integrate along the line segment from the lower endpoint shown to the upper one.|Calcular las integrales sobre el segmento orientado desde el límite inferior hasta el superior.');
  sei(1,(a,b)=>[T`\int_{i}^{${a}}(2z+${b})\,dz`,T`${a*a+b*a+1}-${b}i`]);
  gruppo(T`Integrare su $\gamma$ con $0\le t\le2\pi$.|Integrate along $\gamma$ for $0\le t\le2\pi$.|Integrar sobre $\gamma$ con $0\le t\le2\pi$.`);
  sei(2,(a,b)=>[T`\int_\gamma\frac{dz}{z+${b}},\quad\gamma(t)=-${b}+2e^{${a%2?'-':''}${a}it}`,q((a%2?-2:2)*a,1,T`\pi i`)]);
  gruppo(T`Calcolare $\int_\gamma\bar z\,dz$ sugli archi indicati.|Evaluate $\int_\gamma\bar z\,dz$ on the given arcs.|Calcular $\int_\gamma\bar z\,dz$ sobre los arcos indicados.`);
  sei(2,(a,b)=>[T`\gamma(t)=${a}e^{it},\quad 0\le t\le\frac{\pi}{${b}}`,q(a*a,b,T`\pi i`)]);
  gruppo([T`Calcolare $\int_\gamma |z|^2\,dz$ sui segmenti dati, con $0\le t\le1$.`,T`Evaluate $\int_\gamma |z|^2\,dz$ along the given line segments, with $0\le t\le1$.`,T`Calcular $\int_\gamma |z|^2\,dz$ en los segmentos dados, con $0\le t\le1$.`]);
  sei(3,(a,b)=>[T`\gamma(t)=${a}+${b}it`,q(b*(3*a*a+b*b),3,'i')]);

  parte('formula-integrale','Formula integrale di Cauchy e derivate|Cauchy’s integral formula and derivatives|Fórmula integral de Cauchy y derivadas',['formula-cauchy','cauchy']);
  guida(esempio,[T`\oint_{|z|=3}\frac{z^3+1}{z-2}\,dz`,T`f(z)=z^3+1,\quad |2|<3`,T`f(2)=8+1=9`,T`2\pi i f(2)=18\pi i`],
    T`Il numeratore è intero e il punto $2$ è interno alla circonferenza. Si applica quindi la formula di Cauchy di ordine zero. Il verso positivo dà il fattore $2\pi i$.|The numerator is entire and the point $2$ lies inside the circle. Cauchy’s formula of order zero therefore applies. Positive orientation gives the factor $2\pi i$.|El numerador es una función entera y el punto $2$ está dentro de la circunferencia. Por tanto, se aplica la fórmula de Cauchy de orden cero. La orientación positiva da el factor $2\pi i$.`);
  guida('Calcolare l’integrale in senso orario.|Evaluate the integral clockwise.|Calcular la integral en sentido horario.',
    [T`\oint_{|z-1|=2}\frac{e^{3z}}{(z-1)^4}\,dz`,T`f^{(3)}(z)=27e^{3z}`,T`-\frac{2\pi i}{3!}f^{(3)}(1)`,T`=-\frac{2\pi i}{6}\,27e^3=-9\pi i e^3`],
    T`La quarta potenza al denominatore richiede la derivata terza del numeratore, olomorfo sul disco e sul bordo. Il punto $1$ è il centro del disco. Il verso orario inverte il segno della formula di Cauchy.|The fourth power in the denominator calls for the third derivative of the numerator, which is holomorphic on and inside the circle. The point $1$ is the center of the disk. Clockwise orientation reverses the sign in Cauchy’s formula.|La cuarta potencia del denominador requiere la tercera derivada del numerador, holomorfo en el disco y en su borde. El punto $1$ es el centro del disco. El sentido horario invierte el signo de la fórmula de Cauchy.`);
  gruppo(pos);
  sei(1,(a,b)=>[T`\oint_{|z|=${b}}\frac{z^2+${a}}{z+${a}}\,dz`,q(a<b?2*(a*a+a):0,1,T`\pi i`)]);
  gruppo(neg);
  sei(2,(a,b)=>[T`\oint_{|z|=${a+1}}\frac{z^3+${b}z}{(z-${a})^2}\,dz`,q(-2*(3*a*a+b),1,T`\pi i`)]);
  gruppo(pos);
  sei(2,(a,b)=>[T`\oint_{|z|=2}\frac{e^{${a}z}}{z^4}\,dz`,q(a**3,3,T`\pi i`)]);
  gruppo(pos);
  sei(3,(a,b)=>[T`\oint_{|z|=1}\frac{dz}{z^{${a+1}}(${b}-z)}`,q(2,b**(a+1),T`\pi i`)]);

  parte('stime-media','Massimo del modulo, stime e media|Maximum modulus, estimates and mean values|Máximo del módulo, estimaciones y valor medio',['identita-massimo','formula-cauchy','media-sul-cerchio']);
  guida('Determinare il massimo indicato.|Determine the indicated maximum.|Determinar el máximo indicado.',
    [T`\max_{|z|\le 3}|2z-5|`,T`|2z-5|\le 2|z|+5\le 11`,T`|2(-3)-5|=11`,T`M=11`],
    T`La disuguaglianza triangolare fornisce un limite superiore sul disco. Nel punto $-3$ del bordo i due addendi hanno lo stesso argomento, quindi si raggiunge la maggiorazione e il massimo vale $11$.|The triangle inequality gives an upper bound on the disk. At the boundary point $-3$ the two terms have the same argument, so the bound is attained and the maximum is $11$.|La desigualdad triangular proporciona una cota superior en el disco. En el punto $-3$ del borde los dos sumandos tienen el mismo argumento, por lo que se alcanza la cota y el máximo vale $11$.`);
  guida(T`Sia $f$ intera. Applicare la stima di Cauchy alla terza derivata nel centro indicato.|Let $f$ be entire. Apply Cauchy’s estimate to the third derivative at the given center.|Sea $f$ entera. Aplicar la estimación de Cauchy a la tercera derivada en el centro indicado.`,
    [T`\max_{|z-i|=2}|f(z)|=12`,T`R=2,\quad n=3,\quad M_R=12`,T`|f^{(3)}(i)|\le\frac{3!M_R}{R^3}`,T`=\frac{6\cdot12}{8}=9`],
    T`La funzione è olomorfa su un intorno del disco chiuso. La stima si applica quindi con il raggio della circonferenza su cui è noto il massimo. Il fattoriale dipende dall’ordine della derivata.|The function is holomorphic on a neighborhood of the closed disk. The estimate therefore uses the radius of the circle on which the maximum is known. The factorial depends on the order of the derivative.|La función es holomorfa en un entorno del disco cerrado. Por tanto, en la estimación se usa el radio de la circunferencia donde se conoce el máximo. El factorial depende del orden de la derivada.`);
  gruppo('Determinare il massimo del modulo sul disco chiuso.|Find the maximum modulus on the closed disk.|Hallar el máximo del módulo en el disco cerrado.');
  sei(1,(a,b)=>[T`f(z)=z^2-${b}i,\quad |z|\le ${a}`,String(a*a+b)]);
  gruppo('Calcolare la media sulla circonferenza con il parametro angolare uniforme.|Find the mean on the circle using the uniform angular parameter.|Calcular la media sobre la circunferencia con parámetro angular uniforme.');
  sei(2,(a,b)=>[T`\frac1{2\pi}\int_0^{2\pi}(${a}i+${b}e^{it})^3\,dt`,T`-${a**3}i`]);
  gruppo([T`Per $f$ intera e $M_R=\max_{|z|=R}|f(z)|$, trovare la maggiorazione di $|f''(0)|$ data dalla stima di Cauchy.`,T`For entire $f$ and $M_R=\max_{|z|=R}|f(z)|$, find the upper bound on $|f''(0)|$ given by Cauchy’s estimate.`,T`Para $f$ entera y $M_R=\max_{|z|=R}|f(z)|$, hallar la cota superior de $|f''(0)|$ dada por la estimación de Cauchy.`]);
  sei(2,(a,b)=>[T`R=${a},\quad M_R=${b}`,T`|f''(0)|\le ${q(2*b,a*a)}`]);
  gruppo('Trovare il massimo del modulo della funzione razionale sul disco chiuso.|Find the maximum modulus of the rational function on the closed disk.|Hallar el máximo del módulo de la función racional en el disco cerrado.');
  sei(3,(a,b)=>[T`f(z)=\frac{z+${a}}{${b+2}-z},\quad |z|\le2`,q(a+2,b)]);

  parte('sviluppi','Serie di Taylor e di Laurent|Taylor and Laurent series|Series de Taylor y de Laurent',['laurent']);
  guida('Trovare lo sviluppo nella corona indicata.|Find the expansion in the specified annulus.|Hallar el desarrollo en la corona indicada.',
    [T`f(z)=\frac{1}{z^2(4+z)},\quad 0<|z|<4`,T`f(z)=\frac{1}{4z^2}\frac{1}{1+\frac z4}`,T`\left|-\frac z4\right|<1`,T`f(z)=\sum_{n=0}^\infty\frac{(-1)^nz^{n-2}}{4^{n+1}}`],
    T`La serie geometrica converge nella corona perché la ragione ha modulo minore di uno. Il fattore $z^{-2}$ abbassa di due il grado di ogni termine. Il termine di grado $-1$ corrisponde quindi a $n=1$.|The geometric series converges in the annulus because its ratio has modulus less than one. The factor $z^{-2}$ lowers every exponent by two. The term of degree $-1$ therefore corresponds to $n=1$.|La serie geométrica converge en la corona porque su razón tiene módulo menor que uno. El factor $z^{-2}$ reduce en dos el exponente de cada término. Por tanto, el término de grado $-1$ corresponde a $n=1$.`);
  guida(T`Trovare il coefficiente di $z^{-4}$ nello sviluppo esterno.|Find the coefficient of $z^{-4}$ in the exterior expansion.|Hallar el coeficiente de $z^{-4}$ en el desarrollo exterior.`,
    [T`f(z)=\frac{1}{z-5},\quad |z|>5`,T`f(z)=\frac1z\frac{1}{1-\frac5z}`,T`f(z)=\sum_{n=0}^\infty 5^nz^{-n-1}`,T`-n-1=-4\iff n=3`,T`c_{-4}=5^3=125`],
    T`All’esterno del disco il rapporto $\dfrac5z$ ha modulo minore di uno. La serie geometrica in tale rapporto contiene potenze negative di $z$. Confrontando gli esponenti si individua il coefficiente richiesto.|Outside the disk the ratio $\dfrac5z$ has modulus less than one. The geometric series in this ratio contains negative powers of $z$. Matching the exponents identifies the required coefficient.|Fuera del disco la razón $\dfrac5z$ tiene módulo menor que uno. La serie geométrica en dicha razón contiene potencias negativas de $z$. Al comparar los exponentes se identifica el coeficiente pedido.`);
  gruppo(T`Calcolare il coefficiente di $z^3$ nello sviluppo di Taylor in zero.|Find the coefficient of $z^3$ in the Taylor expansion at zero.|Calcular el coeficiente de $z^3$ en el desarrollo de Taylor en cero.`);
  sei(1,(a,b)=>[T`f(z)=\frac{${b}}{1+${a}z}`,String(-b*a**3)]);
  gruppo(T`Calcolare il coefficiente di $z^{-2}$ nella corona indicata.|Find the coefficient of $z^{-2}$ in the given annulus.|Hallar el coeficiente de $z^{-2}$ en la corona indicada.`);
  sei(2,(a,b)=>[T`f(z)=\frac{${b}}{z^4(${a}-z)},\quad 0<|z|<${a}`,q(b,a**3)]);
  gruppo('Determinare lo sviluppo di Laurent nella regione esterna indicata.|Find the Laurent expansion in the specified exterior region.|Determinar el desarrollo de Laurent en la región exterior indicada.');
  sei(2,(a,b)=>[T`f(z)=\frac1{z^2(z+${a})},\quad |z|>${a}`,T`\sum_{n=0}^\infty\frac{(-${a})^n}{z^{n+3}},\quad |z|>${a}`]);
  gruppo(T`Trovare il coefficiente di $z^{-3}$ nella corona fra i due poli.|Find the coefficient of $z^{-3}$ in the annulus between the two poles.|Hallar el coeficiente de $z^{-3}$ en la corona entre los dos polos.`);
  sei(3,(a,b)=>[T`\begin{gathered}f(z)=\frac{1}{(z-${a})(z+${a+b})}\\ ${a}<|z|<${a+b}\end{gathered}`,q(a*a,2*a+b)]);

  parte('residui-locali','Poli e singolarità essenziali|Poles and essential singularities|Polos y singularidades esenciales',['singolarita','laurent']);
  guida('Trovare il residuo nel punto indicato.|Find the residue at the given point.|Hallar el residuo en el punto indicado.',
    [T`f(z)=\frac{z+3}{z^2-4},\quad z_0=-2`,T`h(z)=z^2-4,\quad h'(-2)=-4`,T`\operatorname{Res}(f,-2)=\frac{-2+3}{-4}=-\frac14`],
    T`Il denominatore ha uno zero semplice in $-2$ e il numeratore vale uno. Si tratta quindi di un polo semplice. Il residuo è il rapporto fra il valore del numeratore e la derivata del denominatore nel polo.|The denominator has a simple zero at $-2$ and the numerator equals one there. This gives a simple pole. The residue is the numerator divided by the derivative of the denominator, both evaluated at the pole.|El denominador tiene un cero simple en $-2$ y el numerador vale uno en ese punto. Por tanto, se trata de un polo simple. El residuo es el cociente entre el numerador y la derivada del denominador, ambos evaluados en el polo.`);
  guida(res0,[T`f(z)=z^2 e^{\frac2z}`,T`e^{\frac2z}=\sum_{n=0}^\infty \frac{2^n}{n!} z^{-n}`,T`2-n=-1\iff n=3`,T`\operatorname{Res}(f,0)=\frac{2^3}{3!}=\frac43`],
    T`Moltiplicando per $z^2$, gli esponenti della serie diventano $2-n$. Restano infinite potenze negative, quindi la singolarità è essenziale. Il residuo coincide con il coefficiente della sola potenza di grado $-1$.|Multiplying by $z^2$ changes the exponents to $2-n$. Infinitely many negative powers remain, so the singularity is essential. The residue is the coefficient of the single power of degree $-1$.|Al multiplicar por $z^2$, los exponentes pasan a ser $2-n$. Quedan infinitas potencias negativas, por lo que la singularidad es esencial. El residuo es el coeficiente de la única potencia de grado $-1$.`);
  gruppo('Calcolare il residuo nel polo indicato.|Find the residue at the given pole.|Calcular el residuo en el polo indicado.');
  sei(1,(a,b)=>[T`f(z)=\frac{z+${b}}{z^2-${a*a}},\quad z_0=${a}`,q(a+b,2*a)]);
  gruppo(T`Determinare l’ordine $m$ del polo in zero e il residuo $R$.|Find the order $m$ of the pole at zero and the residue $R$.|Determinar el orden $m$ del polo en cero y el residuo $R$.`);
  sei(2,(a,b)=>[T`f(z)=\frac{\sin(${a}z)}{z^{${b+2}}}`,T`m=${b+1},\quad R=${b%2?'0':q((-1)**(b/2)*a**(b+1),[1,1,2,6,24,120,720,5040][b+1])}`]);
  gruppo(res0);
  sei(2,(a,b)=>[T`f(z)=z\,e^{-\frac{${a}}z}`,q(a*a,2)]);
  gruppo(T`Calcolare il residuo nel polo di ordine tre indicato.|Find the residue at the indicated third-order pole.|Calcular el residuo en el polo de orden tres indicado.`);
  sei(3,(a,b)=>[T`f(z)=\frac{ze^{${b}z}}{(z-${a})^3},\quad z_0=${a}`,q(2*b+a*b*b,2,T`e^{${b*a}}`)]);

  parte('contorni-retta','Contorni chiusi e integrali reali|Closed contours and real integrals|Contornos cerrados e integrales reales',['residui','singolarita']);
  guida(esempio,[T`\oint_{|z|=2}\frac{z+2}{z(z-1)}\,dz`,T`R_0=\frac{2}{-1}=-2,\quad R_1=\frac{1+2}{1}=3`,T`2\pi i(R_0+R_1)=2\pi i`],
    T`I poli semplici $0$ e $1$ sono entrambi interni. Moltiplicando per il fattore che si annulla in ciascun polo e passando al limite si trovano i due residui. La loro somma vale uno, quindi si ottiene il risultato indicato.|Both simple poles $0$ and $1$ are inside the circle. Multiplying by the factor that vanishes at each pole and taking the limit gives the two residues. Their sum is one, yielding the stated result.|Los polos simples $0$ y $1$ están dentro de la circunferencia. Al multiplicar por el factor que se anula en cada polo y pasar al límite se obtienen los dos residuos. Su suma vale uno, de donde se obtiene el resultado indicado.`);
  guida(reale,[T`\int_{\mathbb R}\frac{dx}{(x-1)^2+9}`,T`z_0=1+3i,\quad R_0=\frac1{2(z_0-1)}=\frac1{6i}`,T`\left|\int_{C_R} f(z)\,dz\right|\le\frac{\pi R}{R^2-9}\to0`,T`2\pi iR_0=\frac\pi3`],
    T`Si chiude il segmento da $1-R$ a $1+R$ con il semicerchio superiore $C_R$ centrato in $1$, con $R>3$. Sul semicerchio il denominatore ha modulo almeno $R^2-9$. L’integrale sull’arco tende quindi a zero e resta il contributo del solo polo superiore.|Close the segment from $1-R$ to $1+R$ with the upper semicircle $C_R$ centered at $1$, with $R>3$. On this semicircle the denominator has modulus at least $R^2-9$. The arc integral therefore tends to zero, leaving only the contribution of the upper pole.|Se cierra el segmento de $1-R$ a $1+R$ con la semicircunferencia superior $C_R$ de centro $1$, con $R>3$. En la semicircunferencia el módulo del denominador es al menos $R^2-9$. La integral sobre el arco tiende por tanto a cero y solo queda la contribución del polo superior.`);
  gruppo(pos);
  sei(1,(a,b)=>[T`\oint_{|z|=${a+1}}\frac{${b}z+1}{z^2-${a*a}}\,dz`,T`${2*b}\pi i`]);
  gruppo(neg);
  sei(2,(a,b)=>[T`\oint_{|z|=${a+1}}\frac{${b}\,dz}{z(z-${a})(z-${a+2})}`,q(b,a+2,T`\pi i`)]);
  gruppo(reale);
  sei(2,(a,b)=>[T`\int_{-\infty}^\infty \frac{x^2\,dx}{(x^2+${a*a})(x^2+${b*b})}`,q(1,a+b,T`\pi`)]);
  gruppo('Calcolare l’integrale oscillante scegliendo il semipiano di chiusura.|Choose a half-plane to close the contour and evaluate the oscillatory integral.|Elegir el semiplano de cierre y calcular la integral oscilatoria.');
  sei(3,(a,b)=>[T`\int_{\mathbb R}\frac{e^{${a%2?'-':''}${b}ix}}{x^2+${a*a}}\,dx`,T`\frac{\pi}{${a}}e^{-${a*b}}`]);

  parte('zeri-poli','Zeri, poli e principio dell’argomento|Zeros, poles and the argument principle|Ceros, polos y principio del argumento',['argomento-rouche']);
  guida(zeri,[T`p(z)=z^6+8z^2-3,\quad |z|<1`,T`|z|=1\implies |z^6-3|\le4`,T`4<8=|8z^2|`,T`N(p)=N(8z^2)=2`],
    T`Sul bordo il modulo di $8z^2$ supera quello della somma degli altri termini. Per il teorema di Rouché i due polinomi hanno quindi lo stesso numero di zeri interni. Lo zero nell’origine del monomio ha molteplicità due.|On the boundary the modulus of $8z^2$ exceeds that of the sum of the remaining terms. By Rouché’s theorem the two polynomials therefore have the same number of interior zeros. The monomial has a double zero at the origin.|En el borde el módulo de $8z^2$ supera al de la suma de los demás términos. Por el teorema de Rouché, ambos polinomios tienen el mismo número de ceros interiores. El monomio tiene un cero doble en el origen.`);
  guida([T`Calcolare l’integrale sul cerchio positivo $|z|=2$.`,T`Evaluate the integral on the positively oriented circle $|z|=2$.`,T`Calcular la integral sobre la circunferencia positiva $|z|=2$.`],
    [T`f(z)=\frac{(z+i)^2(z+4)}{(z-1)^3}`,T`I=\oint_{|z|=2}\frac{f'(z)}{f(z)}\,dz`,T`N=2,\quad P=3`,T`I=2\pi i(N-P)=-2\pi i`],
    T`Il punto $-i$ è uno zero doppio interno e $-4$ è esterno. Il polo triplo in $1$ è interno. Poiché sul bordo la funzione è finita e diversa da zero, il principio dell’argomento dà la differenza tra i due conteggi con molteplicità.|The double zero at $-i$ lies inside and $-4$ lies outside. The triple pole at $1$ is inside. Since the function is finite and nonzero on the boundary, the argument principle gives the difference between the two counts with multiplicity.|El cero doble en $-i$ está dentro y $-4$ está fuera. El polo triple en $1$ está dentro. Como en el borde la función es finita y no se anula, el principio del argumento da la diferencia entre ambos recuentos con multiplicidad.`);
  gruppo(zeri);
  sei(1,(a,b)=>[T`p(z)=z^{${a+3}}+${a+2}z^{${a}}+1,\quad |z|<1`,String(a)]);
  gruppo(T`Con la circonferenza percorsa una volta in senso antiorario, calcolare $\dfrac1{2\pi i}\oint\dfrac{f'}f\,dz$.|Traversing the circle once counterclockwise, find $\dfrac1{2\pi i}\oint\dfrac{f'}f\,dz$.|Con la circunferencia recorrida una vez en sentido antihorario, calcular $\dfrac1{2\pi i}\oint\dfrac{f'}f\,dz$.`);
  sei(2,(a,b)=>[T`f(z)=\frac{(z-i)^{${a}}(z-5)}{(z+1)^{${b}}},\quad |z|=3`,String(a-b)]);
  gruppo('Contare le radici nel disco con molteplicità usando una stima sul bordo.|Count the roots in the disk with multiplicity using a boundary estimate.|Contar las raíces en el disco con multiplicidad mediante una estimación en el borde.');
  sei(2,(a,b)=>[T`p(z)=(z-1)^{${a+2}}+${a}z-1,\quad |z-1|<2`,String(a+2)]);
  gruppo(zeri);
  sei(3,(a,b)=>[T`p(z)=z^{${a+4}}+${a+3}z^2+2,\quad 1<|z|<2`,String(a+2)]);
}
