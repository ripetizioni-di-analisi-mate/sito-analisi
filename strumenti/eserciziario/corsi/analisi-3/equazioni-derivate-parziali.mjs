// Variabili nell'ordine (t,x) per i problemi di evoluzione, (x,y) per quelli stazionari.
export default function ({parte,gruppo,es,guida}) {
  const T=String.raw;
  const esempi = f => [[2,5],[3,4],[4,2],[5,7],[6,3],[7,6],[8,9]].forEach(([a,b],i) => f(a,b,i));
  const fraz = (a,b) => {
    const mcd = (a,b) => b ? mcd(b,a%b) : a;
    const d = mcd(a,b);
    return b===d ? String(a/d) : T`\frac{${a/d}}{${b/d}}`;
  };
  const segno = a => a < 0 ? String(a) : '+' + a;
  const tipo = d => (d===0?['parabolica','parabolic','parabólica']:d<0?['ellittica','elliptic','elíptica']:['iperbolica','hyperbolic','hiperbólica']).map(s=>T`\text{${s}}`);
  parte('parte-principale','Discriminante e direzioni principali|Discriminant and principal directions|Discriminante y direcciones principales',['classificazione']);
  const classifica='Calcolare il discriminante e classificare l’equazione.|Compute the discriminant and classify the equation.|Calcular el discriminante y clasificar la ecuación.';
  guida(classifica,[T`2u_{xx}-6u_{xy}+5u_{yy}=u_x`,T`A=2,\quad B=-3,\quad C=5`,T`B^2-AC=9-10=-1<0`],
    T`Il termine di primo ordine non interviene nella classificazione. Poiché il coefficiente misto è $2B$, nel discriminante compare il quadrato di $-3$. Il segno negativo indica un’equazione ellittica.|The first-order term does not affect the classification. Since the mixed coefficient is $2B$, the discriminant contains the square of $-3$. The negative sign means the equation is elliptic.|El término de primer orden no interviene en la clasificación. Como el coeficiente mixto es $2B$, en el discriminante aparece el cuadrado de $-3$. El signo negativo indica una ecuación elíptica.`);
  const assi = T`Calcolare i coefficienti di $v_{\xi\xi}$ e $v_{\eta\eta}$ dopo la rotazione $\xi=\dfrac{x+y}{\sqrt2}$, $\eta=\dfrac{y-x}{\sqrt2}$.|Find the coefficients of $v_{\xi\xi}$ and $v_{\eta\eta}$ after the rotation $\xi=\dfrac{x+y}{\sqrt2}$, $\eta=\dfrac{y-x}{\sqrt2}$.|Calcular los coeficientes de $v_{\xi\xi}$ y $v_{\eta\eta}$ tras la rotación $\xi=\dfrac{x+y}{\sqrt2}$, $\eta=\dfrac{y-x}{\sqrt2}$.`;
  guida(assi,[T`3u_{xx}+10u_{xy}+3u_{yy}=0`,T`u_{xx}+u_{yy}=v_{\xi\xi}+v_{\eta\eta}`,T`2u_{xy}=v_{\xi\xi}-v_{\eta\eta}`,T`8v_{\xi\xi}-2v_{\eta\eta}=0`],
    'La somma delle derivate seconde pure è invariante per rotazione. La regola della catena trasforma il termine misto nella differenza indicata, quindi i coefficienti sono $3+5$ e $3-5$.|The sum of the pure second derivatives is invariant under rotation. The chain rule turns the mixed term into the indicated difference, so the coefficients are $3+5$ and $3-5$.|La suma de las derivadas segundas puras es invariante por rotación. La regla de la cadena transforma el término mixto en la diferencia indicada, por lo que los coeficientes son $3+5$ y $3-5$.');
  gruppo(classifica);
  esempi((a,b,i)=>{const c=[5,4,1,7,5,7,10][i],d=b*b-a*c;es(1,T`${a}u_{xx}${segno(2*b*(-1)**i)}u_{xy}+${c===1?'':c}u_{yy}=u`,tipo(d).map(s=>T`${d},\quad ${s}`))});
  gruppo(assi);
  esempi((a,b,i)=>{const k=i%2?b:-b;es(2,T`${a}u_{xx}${segno(2*k)}u_{xy}+${a}u_{yy}=0`,T`${a+k},\qquad ${a-k}`)});
  gruppo(T`Trovare l’insieme dei punti in cui l’equazione è ellittica.|Find the set of points where the equation is elliptic.|Hallar el conjunto de puntos en los que la ecuación es elíptica.`);
  esempi((a,b)=>es(3,T`${a}u_{xx}+${2*b}xu_{xy}+(1+y^2)u_{yy}=0`,T`${b*b}x^2<${a}(1+y^2)`));

  parte('caratteristiche','Trasporto e sorgenti|Transport and source terms|Transporte y términos fuente',['trasporto']);
  const tr = T`Risolvere sulla retta con $u(0,x)=f(x)$.|Solve on the real line with $u(0,x)=f(x)$.|Resolver en la recta con $u(0,x)=f(x)$.`;
  guida(tr,[T`u_t-3u_x=0,\quad f(x)=\cos(2x)`,T`x(s)=x-3(s-t),\quad x(0)=x+3t`,T`u(t,x)=\cos(2x+6t)`],
    T`La velocità è $-3$. La soluzione è costante lungo ogni caratteristica, quindi si valuta il dato iniziale nel punto raggiunto al tempo zero.|The velocity is $-3$. The solution is constant along each characteristic, so evaluate the initial profile at the point reached at time zero.|La velocidad es $-3$. La solución es constante a lo largo de cada característica, por lo que se evalúa el dato inicial en el punto alcanzado en el instante cero.`);
  guida(tr,[T`u_t+4u_x=2x+t,\quad f(x)=1`,T`x(s)=x-4t+4s`,T`u(t,x)=1+\int_0^t(2x-8t+9s)\,ds`,T`=1+2xt-\frac72t^2`],
    T`Lungo la caratteristica la derivata della soluzione coincide con il valore della sorgente nel punto $(s,x(s))$. Integrando rispetto a $s$ si ottiene l’incremento da sommare al dato iniziale.|Along the characteristic the derivative of the solution equals the source evaluated at $(s,x(s))$. Integration with respect to $s$ gives the increment to add to the initial value.|A lo largo de la característica, la derivada de la solución coincide con la fuente evaluada en $(s,x(s))$. La integración respecto de $s$ da el incremento que se suma al dato inicial.`);
  gruppo(tr);
  esempi((a,b,i)=>{const c=(-1)**i*a;es(1,T`u_t${segno(c)}u_x=0,\quad f(x)=\sin(${b}x)`,T`\sin(${b}x${segno(-c*b)}t)`)});
  gruppo(tr);
  esempi((a,b)=>es(2,T`u_t-${a}u_x=${b}u,\quad f(x)=x^2`,T`e^{${b}t}(x+${a}t)^2`));
  gruppo(tr);
  esempi((a,b)=>es(3,T`u_t+${a}u_x=${b}x^2,\quad f(x)=x`,T`x-${a}t+${b}t\left(x^2-${a}xt+${fraz(a*a,3)}t^2\right)`));

  parte('separazione','Autovalori e condizioni al bordo|Eigenvalues and boundary conditions|Autovalores y condiciones de contorno',['separazione']);
  const dir=T`Per $-X''=\lambda X$ su $(0,L)$ con estremi nulli, trovare l’autovalore di indice $n$ e un’autofunzione, partendo da $n=1$.|For $-X''=\lambda X$ on $(0,L)$ with zero endpoint values, find eigenvalue $n$ and an eigenfunction, starting at $n=1$.|Para $-X''=\lambda X$ en $(0,L)$ con valores nulos en los extremos, hallar el autovalor de índice $n$ y una autofunción, empezando en $n=1$.`;
  guida(dir,[T`L=5\pi,\quad n=3`,T`X(0)=0\ \Longrightarrow\ X=C\sin(\sqrt{\lambda}x)`,T`5\pi\sqrt\lambda=3\pi`,T`\lambda_3=\frac9{25},\qquad X_3(x)=\sin\left(\frac{3x}5\right)`],
    T`Gli autovalori di Dirichlet sono positivi. Il primo vincolo elimina il coseno, mentre il secondo impone che la fase finale sia un multiplo intero di $\pi$. Si sceglie il terzo multiplo positivo.|Dirichlet eigenvalues are positive. The first condition removes the cosine term and the second requires the final phase to be an integer multiple of $\pi$. Choose the third positive multiple.|Los autovalores de Dirichlet son positivos. La primera condición elimina el coseno y la segunda exige que la fase final sea un múltiplo entero de $\pi$. Se elige el tercer múltiplo positivo.`);
  const mix=T`Per $-X''=\lambda X$ con $X(0)=X'(L)=0$ trovare $\lambda_n$ contando da $n=1$.|For $-X''=\lambda X$ with $X(0)=X'(L)=0$, find $\lambda_n$ starting at $n=1$.|Para $-X''=\lambda X$ con $X(0)=X'(L)=0$, hallar $\lambda_n$ contando desde $n=1$.`;
  guida(mix,[T`L=2\pi,\quad n=4`,T`X=C\sin(\sqrt\lambda x),\quad \cos(2\pi\sqrt\lambda)=0`,T`2\pi\sqrt{\lambda_4}=\frac{7\pi}2`,T`\lambda_4=\frac{49}{16}`],
    T`Integrando contro $X$ si ottiene un autovalore non negativo, e per zero la soluzione affine sarebbe nulla. La derivata all’estremo destro si annulla al quarto zero positivo del coseno.|Integration against $X$ gives a nonnegative eigenvalue, and at zero the affine solution would vanish identically. The derivative at the right endpoint vanishes at the fourth positive zero of the cosine.|Al integrar contra $X$ se obtiene un autovalor no negativo y para cero la solución afín sería nula. La derivada en el extremo derecho se anula en el cuarto cero positivo del coseno.`);
  gruppo(dir);
  esempi((a,b)=>es(1,T`L=${a}\pi,\quad n=${b}`,T`${fraz(b*b,a*a)},\qquad\sin\left(${fraz(b,a)}x\right)`));
  gruppo(T`Calcolare la norma in $L^2(0,L)$ dell’autofunzione di Neumann indicata.|Find the $L^2(0,L)$ norm of the given Neumann eigenfunction.|Calcular la norma en $L^2(0,L)$ de la autofunción de Neumann indicada.`);
  esempi((a,b,i)=>es(2,T`L=${a}\pi,\quad X=${b}`+(i%3===0?'':T`\cos(${i+1}x)`),i%3===0?T`${b}\sqrt{${a}\pi}`:T`${b}\sqrt{\frac{${a}\pi}2}`));
  gruppo(mix);
  esempi((a,b)=>es(3,T`L=${a},\quad n=${b}`,T`\frac{${(2*b-1)**2}\pi^2}{${4*a*a}}`));

  parte('diffusione','Calore, decadimento e forzanti|Heat flow, decay and forcing|Calor, decaimiento y términos fuente',['calore','separazione']);
  const heat = T`Risolvere $u_t=\kappa u_{xx}$ su $(0,\pi)$ con valori nulli agli estremi e $u(0,x)=f(x)$.|Solve $u_t=\kappa u_{xx}$ on $(0,\pi)$ with zero endpoint values and $u(0,x)=f(x)$.|Resolver $u_t=\kappa u_{xx}$ en $(0,\pi)$ con valores nulos en los extremos y $u(0,x)=f(x)$.`;
  guida(heat,[T`\kappa=3,\quad f(x)=4\sin(2x)-\sin x`,T`a_2'=-12a_2,\qquad a_1'=-3a_1`,T`a_2=4e^{-12t},\qquad a_1=-e^{-3t}`,T`u=4e^{-12t}\sin(2x)-e^{-3t}\sin x`],
    T`Ogni seno si annulla agli estremi. La derivata seconda del modo di indice $n$ lo moltiplica per $-n^2$, quindi i due coefficienti evolvono con tassi diversi.|Each sine vanishes at both ends. The second derivative multiplies mode $n$ by $-n^2$, so the two coefficients decay at different rates.|Cada seno se anula en los extremos. La derivada segunda del modo de índice $n$ lo multiplica por $-n^2$, por lo que los coeficientes decaen a ritmos distintos.`);
  const force=T`Risolvere $u_t=\kappa u_{xx}+g(x)$ su $(0,\pi)$ con dato iniziale e valori agli estremi nulli.|Solve $u_t=\kappa u_{xx}+g(x)$ on $(0,\pi)$ with zero initial and endpoint values.|Resolver $u_t=\kappa u_{xx}+g(x)$ en $(0,\pi)$ con dato inicial y valores en los extremos nulos.`;
  guida(force,[T`\kappa=2,\quad g(x)=3\sin(4x)`,T`u=A(t)\sin(4x),\quad A'+32A=3`,T`e^{32t}A(t)=3\int_0^t e^{32s}\,ds`,T`u=\frac3{32}(1-e^{-32t})\sin(4x)`],
    T`La sorgente contiene un solo modo. Moltiplicando l’equazione del coefficiente per $e^{32t}$ si ottiene una derivata esatta e il termine iniziale è nullo.|The source contains only one mode. Multiplying the coefficient equation by $e^{32t}$ gives an exact derivative, and the initial term vanishes.|La fuente contiene un solo modo. Al multiplicar la ecuación del coeficiente por $e^{32t}$ se obtiene una derivada exacta y el término inicial es nulo.`);
  gruppo(heat);
  esempi((a,b)=>es(1,T`\kappa=${a},\quad f(x)=${a}\sin(${b}x)`,T`${a}e^{-${a*b*b}t}\sin(${b}x)`));
  gruppo(T`Per $u_t=\kappa u_{xx}$ su $(0,\pi)$ con estremi isolati e $u(0,x)=f(x)$ trovare il primo tempo in cui la norma uniforme dello scarto dalla media si dimezza.|For $u_t=\kappa u_{xx}$ on $(0,\pi)$ with insulated ends and $u(0,x)=f(x)$, find the first time the uniform norm of the deviation from the mean is halved.|Para $u_t=\kappa u_{xx}$ en $(0,\pi)$ con extremos aislados y $u(0,x)=f(x)$, hallar el primer instante en que la norma uniforme de la desviación respecto de la media se reduce a la mitad.`);
  esempi((a,b)=>es(2,T`\kappa=${b},\quad f(x)=${a}-${b}\cos(${a}x)`,T`\frac{\ln2}{${b*a*a}}`));
  gruppo(force);
  esempi((a,b)=>es(3,T`\kappa=${a},\qquad g(x)=${b}\sin(${b}x)`,T`\frac{1-e^{-${a*b*b}t}}{${a*b}}\sin(${b}x)`));


  parte('onde','Onde, dati iniziali ed energia|Waves, initial data and energy|Ondas, datos iniciales y energía',['onde']);
  const onda=T`Risolvere $u_{tt}=c^2u_{xx}$ su $(0,\pi)$ con estremi fissi, posizione iniziale $f$ e velocità iniziale $g$.|Solve $u_{tt}=c^2u_{xx}$ on $(0,\pi)$ with fixed ends, initial displacement $f$ and initial velocity $g$.|Resolver $u_{tt}=c^2u_{xx}$ en $(0,\pi)$ con extremos fijos, desplazamiento inicial $f$ y velocidad inicial $g$.`;
  guida(onda,[T`c=2,\quad f=0,\quad g(x)=9\sin(3x)`,T`u(t,x)=A(t)\sin(3x),\quad A''+36A=0`,T`A(0)=0,\quad A'(0)=9`,T`A=B\sin(6t),\quad 6B=9`,T`u(t,x)=\frac32\sin(6t)\sin(3x)`],
    T`La posizione iniziale nulla elimina il coseno temporale. Derivando il seno compare la pulsazione $6$, quindi l’ampiezza si ottiene dividendo il coefficiente della velocità per $6$.|Zero initial displacement removes the temporal cosine. Differentiating the sine gives a factor of $6$, so divide the velocity coefficient by $6$ to find the amplitude.|El desplazamiento inicial nulo elimina el coseno temporal. Al derivar el seno aparece la frecuencia angular $6$, por lo que se divide el coeficiente de la velocidad entre $6$ para obtener la amplitud.`);
  const linea=T`Risolvere $u_{tt}=c^2u_{xx}$ sulla retta con $u(0,x)=0$ e $u_t(0,x)=g(x)$.|Solve $u_{tt}=c^2u_{xx}$ on the real line with $u(0,x)=0$ and $u_t(0,x)=g(x)$.|Resolver $u_{tt}=c^2u_{xx}$ en la recta con $u(0,x)=0$ y $u_t(0,x)=g(x)$.`;
  guida(linea,[T`c=3,\quad g(x)=2x+5`,T`u(t,x)=\frac16\int_{x-3t}^{x+3t}(2s+5)\,ds`,T`=\frac16\left[s^2+5s\right]_{x-3t}^{x+3t}`,T`=t(2x+5)`],
    T`Nella formula di d’Alembert resta solo l’integrale della velocità iniziale. L’intervallo è centrato in $x$ e ha lunghezza $6t$, quindi la media del dato affine è $2x+5$.|Only the integral of the initial velocity remains in d’Alembert’s formula. The interval is centred at $x$ and has length $6t$, so the average of the affine function is $2x+5$.|En la fórmula de d’Alembert solo queda la integral de la velocidad inicial. El intervalo está centrado en $x$ y tiene longitud $6t$, por lo que el promedio del dato afín es $2x+5$.`);
  gruppo(onda);
  esempi((a,b)=>es(1,T`c=${a},\quad f=0,\quad g(x)=${a}\sin(${b}x)`,T`\frac1{${b}}\sin(${a*b}t)\sin(${b}x)`));
  gruppo(T`Per $u_{tt}=c^2u_{xx}$ con estremi fissi su $(0,\pi)$ e dati iniziali $f,g$ di posizione e velocità, trovare l’energia totale.|For $u_{tt}=c^2u_{xx}$ with fixed ends on $(0,\pi)$ and initial displacement and velocity $f,g$, find the total energy.|Para $u_{tt}=c^2u_{xx}$ con extremos fijos en $(0,\pi)$ y desplazamiento y velocidad iniciales $f,g$, hallar la energía total.`);
  esempi((a,b)=>es(2,T`c=${a},\quad f(x)=\sin(${b}x),\quad g(x)=${b}\sin x`,T`${fraz(b*b*(a*a+1),4)}\pi`));
  gruppo(linea);
  esempi((a,b,i)=>es(3,T`c=${a},\quad g(x)=${b}x^{${i%2+2}}-1`,i%2?T`${b}tx^3+${a*a*b}xt^3-t`:T`${b}tx^2+${fraz(a*a*b,3)}t^3-t`));

  parte('armoniche','Funzioni armoniche e dati di Dirichlet|Harmonic functions and Dirichlet data|Funciones armónicas y datos de Dirichlet',['laplace-edp']);
  const disc=T`Trovare la funzione armonica nel disco di raggio $R$ con dato al bordo $g(\theta)$, continua sul disco chiuso.|Find the harmonic function in the disk of radius $R$ with boundary values $g(\theta)$, continuous on the closed disk.|Hallar la función armónica en el disco de radio $R$ con dato de contorno $g(\theta)$, continua en el disco cerrado.`;
  guida(disc,[T`R=2,\quad g(\theta)=3-4\cos(3\theta)`,T`u(r,\theta)=A+Br^3\cos(3\theta)`,T`A=3,\quad 8B=-4`,T`u(r,\theta)=3-\frac{r^3}{2}\cos(3\theta)`],
    T`Il termine costante è già armonico. Per il modo di ordine tre si sceglie la potenza radiale regolare nell’origine. Imponendo il valore a $r=2$ si ricava il coefficiente e l’unicità di Dirichlet determina la soluzione.|The constant is already harmonic. For mode three, choose the radial power regular at the origin. Matching the value at $r=2$ gives the coefficient, and Dirichlet uniqueness determines the solution.|El término constante ya es armónico. Para el modo de orden tres se elige la potencia radial regular en el origen. Al imponer el valor en $r=2$ se obtiene el coeficiente y la unicidad de Dirichlet determina la solución.`);
  const rect=T`Risolvere $\Delta u=0$ in $(0,\pi)\times(0,h)$ con dato $g(x)$ su $y=0$ e valore nullo sugli altri tre lati.|Solve $\Delta u=0$ in $(0,\pi)\times(0,h)$ with data $g(x)$ on $y=0$ and zero on the other three sides.|Resolver $\Delta u=0$ en $(0,\pi)\times(0,h)$ con dato $g(x)$ en $y=0$ y valor nulo en los otros tres lados.`;
  guida(rect,[T`h=3,\quad g(x)=2\sin(4x)`,T`u=Y(y)\sin(4x),\quad Y''=16Y`,T`Y(3)=0,\quad Y=C\sinh(4(3-y))`,T`Y(0)=2,\quad C=\frac2{\sinh(12)}`,T`u=\frac{2\sinh(12-4y)}{\sinh(12)}\sin(4x)`],
    T`Il seno soddisfa i vincoli sui lati verticali. Il seno iperbolico traslato si annulla sul lato superiore, quindi il valore sul lato inferiore fissa l’unica costante rimasta.|The sine satisfies the conditions on the vertical sides. The shifted hyperbolic sine vanishes on the top edge, so the bottom value fixes the remaining constant.|El seno satisface las condiciones en los lados verticales. El seno hiperbólico desplazado se anula en el lado superior, por lo que el valor en el lado inferior fija la constante restante.`);
  gruppo(T`Determinare il parametro $a$ per cui $u$ è armonica.|Find the parameter $a$ for which $u$ is harmonic.|Determinar el parámetro $a$ para que $u$ sea armónica.`);
  esempi((a,b,i)=>es(1,T`u=${a}x^{${2+i%2}}+${b}xy+a${i%2?'x':''}y^2`,T`a=-${a*(i%2?3:1)}`));
  gruppo(disc);
  esempi((a,b)=>es(2,T`R=${a},\quad g(\theta)=${b}+\sin(${b}\theta)-\cos\theta`,T`${b}+\left(\frac r{${a}}\right)^{${b}}\sin(${b}\theta)-\frac r{${a}}\cos\theta`));
  gruppo(rect);
  esempi((a,b)=>es(3,T`h=${a},\quad g(x)=${a+1}\sin(${b}x)`,T`\frac{${a+1}\sinh(${a*b}-${b}y)}{\sinh(${a*b})}\sin(${b}x)`));

  parte('poisson','Poisson e derivate deboli|Poisson’s equation and weak derivatives|Ecuación de Poisson y derivadas débiles',['debole','lax-milgram']);
  const pois=T`Risolvere $-u''=f$ su $(0,1)$ con $u(0)=0$ e $u(1)=b$.|Solve $-u''=f$ on $(0,1)$ with $u(0)=0$ and $u(1)=b$.|Resolver $-u''=f$ en $(0,1)$ con $u(0)=0$ y $u(1)=b$.`;
  guida(pois,[T`f(x)=6x,\quad b=2`,T`u'=-3x^2+C,\quad u=-x^3+Cx+D`,T`D=0,\quad -1+C=2`,T`u(x)=3x-x^3`],
    T`L’equazione assegna la derivata seconda con segno opposto alla sorgente. Integrando due volte si introducono due costanti che si determinano usando entrambi i dati al bordo.|The second derivative is the negative of the source. Integrating twice introduces two constants, determined by the two endpoint values.|La derivada segunda es el opuesto de la fuente. Al integrar dos veces se introducen dos constantes que se determinan con ambos datos de contorno.`);
  const weak=T`Trovare la derivata debole quasi ovunque su $(0,1)$ e il quadrato della sua norma in $L^2$.|Find the weak derivative almost everywhere on $(0,1)$ and its squared $L^2$ norm.|Hallar la derivada débil casi en todas partes en $(0,1)$ y el cuadrado de su norma en $L^2$.`;
  guida(weak,[T`u(x)=|3x-1|+2x`,T`u'=\begin{cases}-1 & x<\frac13\\5&x>\frac13\end{cases}`,T`\|u'\|_2^2=\frac13+25\cdot\frac23=17`],
    T`La funzione è continua nel punto angoloso. I termini al raccordo nell’integrazione per parti si annullano, quindi la derivata debole coincide con le due pendenze quasi ovunque.|The function is continuous at the corner. The interface terms in integration by parts cancel, so the weak derivative agrees with the two slopes almost everywhere.|La función es continua en el punto anguloso. Los términos de unión se cancelan al integrar por partes, por lo que la derivada débil coincide con las dos pendientes casi en todas partes.`);
  gruppo(pois);
  esempi((a,b)=>es(1,T`f(x)=${(a+1)*(a+2)}x^{${a}},\quad b=${b}`,T`${b+1}x-x^{${a+2}}`));
  gruppo(weak);
  esempi((a,b)=>es(2,T`u(x)=|${a}x-1|+${b}x`,T`\begin{gathered}u'=\begin{cases}${b-a}&x<\frac1{${a}}\\${a+b}&x>\frac1{${a}}\end{cases}\\ \|u'\|_2^2=${(a+b)**2-4*b}\end{gathered}`));
  gruppo(T`Per $-u''=f$ su $(0,1)$ con estremi nulli, determinare $u'(0)$ e $u'(1)$ imponendo la continuità di $u$ e $u'$ al salto.|For $-u''=f$ on $(0,1)$ with zero endpoint values, find $u'(0)$ and $u'(1)$ by matching $u$ and $u'$ across the jump.|Para $-u''=f$ en $(0,1)$ con extremos nulos, hallar $u'(0)$ y $u'(1)$ imponiendo la continuidad de $u$ y $u'$ en el salto.`);
  esempi((a,b)=>es(3,T`f(x)=${b}\mathbf 1_{(0,\frac1{${a}})}(x)`,T`u'(0)=${fraz(b*(2*a-1),2*a*a)},\quad u'(1)=-${fraz(b,2*a*a)}`));

  parte('energia','Formulazione variazionale e minimo|Variational formulation and minimisation|Formulación variacional y mínimo',['lax-milgram','debole']);
  const J = T`In $H_0^1(0,1)$ trovare il minimo di $J(v)=\dfrac12\int_0^1 |v'|^2\,dx-\int_0^1 fv\,dx$.|In $H_0^1(0,1)$ find the minimum of $J(v)=\dfrac12\int_0^1 |v'|^2\,dx-\int_0^1 fv\,dx$.|En $H_0^1(0,1)$ hallar el mínimo de $J(v)=\dfrac12\int_0^1 |v'|^2\,dx-\int_0^1 fv\,dx$.`;
  guida(J,[T`f(x)=12`,T`-u''=12,\quad u=6x(1-x)`,T`\int_0^1 |u'|^2\,dx=\int_0^1 fu\,dx=12`,T`J(u)=-\frac12\int_0^1 fu\,dx=-6`],
    T`La soluzione debole minimizza il funzionale strettamente convesso. Usando la soluzione stessa come funzione test si sostituisce il termine quadratico con l’integrale del prodotto $fu$.|The weak solution minimises the strictly convex functional. Using the solution itself as a test function replaces the quadratic term by the integral of $fu$.|La solución débil minimiza el funcional estrictamente convexo. Al usar la propia solución como función de prueba se sustituye el término cuadrático por la integral de $fu$.`);
  const ritz=T`Sul sottospazio $v=\alpha x(1-x)$ trovare il parametro che minimizza $J(v)=\dfrac12\int_0^1 |v'|^2\,dx-\int_0^1fv\,dx$.|On the subspace $v=\alpha x(1-x)$ find the parameter minimising $J(v)=\dfrac12\int_0^1 |v'|^2\,dx-\int_0^1fv\,dx$.|En el subespacio $v=\alpha x(1-x)$ hallar el parámetro que minimiza $J(v)=\dfrac12\int_0^1 |v'|^2\,dx-\int_0^1fv\,dx$.`;
  guida(ritz,[T`f(x)=10x`,T`\int_0^1(1-2x)^2\,dx=\frac13`,T`\int_0^1 10x^2(1-x)\,dx=\frac56`,T`J(v)=\frac{\alpha^2}6-\frac{5\alpha}6`,T`\frac{\alpha}3-\frac56=0,\qquad \alpha=\frac52`],
    T`La funzione scelta si annulla agli estremi. La sostituzione riduce il problema a una quadratica con coefficiente principale positivo, quindi il punto stazionario è il minimo unico.|The trial function vanishes at both ends. Substitution reduces the problem to a quadratic with positive leading coefficient, so the stationary point is the unique minimum.|La función elegida se anula en los extremos. La sustitución reduce el problema a una cuadrática con coeficiente principal positivo, así que el punto estacionario es el único mínimo.`);
  gruppo(T`Calcolare $\int_0^1 |v'(x)|^2\,dx$.|Evaluate $\int_0^1 |v'(x)|^2\,dx$.|Calcular $\int_0^1 |v'(x)|^2\,dx$.`);
  esempi((a,b)=>es(1,T`v(x)=${b}\sin(${a}\pi x)`,T`${fraz(a*a*b*b,2)}\pi^2`));
  gruppo(ritz);
  esempi((a,b)=>es(2,T`f(x)=${b}x^{${a}}`,T`\alpha=${fraz(3*b,(a+2)*(a+3))}`));
  gruppo(J);
  esempi((a,b)=>es(3,T`f(x)=${b}\sin(${a}\pi x)`,T`-\frac{${b*b}}{${4*a*a}\pi^2}`));
}
