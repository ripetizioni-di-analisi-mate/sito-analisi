export default function ({parte,gruppo,es,guida}) {
  const T=String.raw;
  const c=n=>n===1?'':n===-1?'-':String(n);
  const s=n=>n>0?'+'+n:n===0?'':String(n);
  const q=(n,d=1)=>{
    if(d<0)return q(-n,-d);
    const gcd=(a,b)=>b?gcd(b,a%b):a;
    const g=gcd(Math.abs(n),d);
    return d===g?String(n/g):(n<0?'-':'')+T`\frac{${Math.abs(n)/g}}{${d/g}}`;
  };
  const serie=(l,f)=>[[2,3],[3,5],[4,2],[5,4],[7,2]].forEach(([a,b],j)=>es(l,...f(a,b,j+1)));
  const eq=T`Risolvere in $\mathbb R$.|Solve over $\mathbb R$.|Resolver en $\mathbb R$.`;
  const calc='Calcolare il valore esatto.|Find the exact value.|Calcular el valor exacto.';
  const param=T`Determinare per quali valori reali di $k$ l’equazione ammette soluzioni reali.|Find all real values of $k$ for which the equation has real solutions.|Determinar para qué valores reales de $k$ la ecuación tiene soluciones reales.`;
  const dom=T`Trovare il dominio reale di $f$.|Find the real domain of $f$.|Hallar el dominio real de $f$.`;
  const L=a=>T`\log_{${a}}`;
  const R=a=>L(T`\frac1{${a}}`);
  const F=n=>T`\frac1{${n}}`;
  const logx=a=>T`${L(a)}x`;

  parte('valori','Definizione e cambio di base|Definition and change of base|Definición y cambio de base',['definizione-logaritmo','cambio-di-base']);
  guida(calc,[T`\log_{\frac1{27}}\sqrt3`,T`\left(3^{-3}\right)^x=3^{\frac12}`,T`-3x=\frac12`,T`x=-\frac16`],
    T`Il logaritmo cercato è l’esponente da assegnare alla base per ottenere la radice. Riscrivendo entrambi i numeri come potenze di tre si possono uguagliare gli esponenti. La base è minore di uno e l’argomento supera uno, quindi il risultato è negativo.|The logarithm is the exponent that gives the square root when applied to the base. Writing both numbers as powers of three allows us to equate the exponents. The base is less than one and the argument exceeds one, so the result is negative.|El logaritmo es el exponente al que se eleva la base para obtener la raíz. Al escribir ambos números como potencias de tres se pueden igualar los exponentes. La base es menor que uno y el argumento supera uno, por lo que el resultado es negativo.`);
  guida(calc,[T`\log_5 7\cdot\log_{49}125`,T`\log_5 7=\frac{\ln7}{\ln5}`,T`\log_{49}125=\frac{3\ln5}{2\ln7}`,T`\frac{\ln7}{\ln5}\cdot\frac{3\ln5}{2\ln7}=\frac32`],
    T`Il cambio di base esprime entrambi i fattori con logaritmi naturali. Poiché $125=5^3$ e $49=7^2$, gli esponenti diventano coefficienti. I logaritmi che si semplificano sono entrambi diversi da zero.|Changing base expresses both factors in terms of natural logarithms. Since $125=5^3$ and $49=7^2$, the exponents become coefficients. Both logarithms that cancel are nonzero.|El cambio de base expresa ambos factores mediante logaritmos naturales. Como $125=5^3$ y $49=7^2$, los exponentes pasan a ser coeficientes. Los dos logaritmos que se simplifican son distintos de cero.`);
  gruppo(calc);
  serie(1,(a,b)=>[T`${L(a)}${F(a**b)}`,String(-b)]);
  serie(1,(a,b,j)=>[T`${R(a)}${a**(7-j)}`,String(j-7)]);
  serie(2,(a,b)=>[T`${L(a*a)}\sqrt[${b}]{${a**3}}`,q(3,2*b)]);
  serie(2,(a,b)=>[T`${L(a)}11\cdot\log_{11}${a**b}`,String(b)]);
  serie(3,(a,b)=>[T`\frac{\ln ${a**b}}{\ln 11}\cdot\frac{\ln121}{\ln ${a**3}}`,q(2*b,3)]);

  parte('proprieta','Prodotti, quozienti e potenze|Products, quotients and powers|Productos, cocientes y potencias',['proprieta-logaritmi','cambio-di-base']);
  const unico=T`Per $x>0$ e $y>0$ scrivere un unico logaritmo.|For $x>0$ and $y>0$, write as a single logarithm.|Para $x>0$ e $y>0$, escribir un solo logaritmo.`;
  guida(unico,[T`2\ln x-\frac12\ln y+\ln 3`,T`2\ln x=\ln(x^2),\quad\frac12\ln y=\ln\sqrt y`,T`\ln(3x^2)-\ln\sqrt y`,T`=\ln\left(\frac{3x^2}{\sqrt y}\right)`],
    T`I coefficienti diventano esponenti degli argomenti positivi. Alla somma corrisponde il prodotto degli argomenti. La sottrazione del logaritmo della radice pone la radice al denominatore.|The coefficients become exponents of the positive arguments. Adding logarithms corresponds to multiplying the arguments. Subtracting the logarithm of the square root puts that root in the denominator.|Los coeficientes pasan a ser exponentes de los argumentos positivos. A la suma corresponde el producto de los argumentos. Al restar el logaritmo de la raíz, la raíz pasa al denominador.`);
  guida(calc,[T`\log_4 15+\log_4 12-\log_4 45`,T`=\log_4\left(\frac{15\cdot12}{45}\right)`,T`=\log_4 4=1`],
    T`Tutti gli argomenti sono positivi e la base è comune. Si possono quindi applicare le regole del prodotto e del quoziente. L’argomento finale coincide con la base e il logaritmo vale uno.|All arguments are positive and the base is the same. The product and quotient rules therefore apply. The final argument equals the base, so the logarithm is one.|Los argumentos son positivos y la base es común. Por tanto se aplican las reglas del producto y del cociente. El argumento final coincide con la base y el logaritmo vale uno.`);
  gruppo(calc);
  serie(1,(a,b)=>[T`${L(a)}(${11*a**b})-${L(a)}11`,String(b)]);
  serie(1,(a,b)=>[T`${L(a)}\left(\frac{${a}}{11}\right)+${L(a)}(${11*a**(b-2)})`,String(b-1)]);
  gruppo(unico);
  serie(2,(a,b)=>[T`${a}\ln x-${b}\ln y+\ln ${a+b}`,T`\ln\left(\frac{${a+b}x^{${a}}}{y^{${b}}}\right)`]);
  serie(2,(a,b)=>[T`${L(a)} x+\frac1{${b}}${L(a)}y-2`,T`${L(a)}\left(\frac{x\sqrt[${b}]{y}}{${a*a}}\right)`]);
  gruppo(T`Per $x>0$ semplificare in funzione di $x$.|For $x>0$, simplify in terms of $x$.|Para $x>0$, simplificar en función de $x$.`);
  serie(3,(a,b)=>[T`${a*a}^{${L(a)}(${b}x)-${L(a*a)}x}`,T`${b*b}x`]);

  parte('domini','Condizioni di esistenza|Domain restrictions|Condiciones de existencia',['condizioni-di-esistenza','funzione-logaritmica']);
  guida(dom,[T`f(x)=\ln\left(\frac{x+2}{x-6}\right)`,T`\frac{x+2}{x-6}>0`,T`x<-2\quad\lor\quad x>6`,T`D=(-\infty,-2)\cup(6,+\infty)`],
    T`Il quoziente deve essere positivo. I due fattori possono quindi essere entrambi negativi oppure entrambi positivi. Lo zero del numeratore e quello del denominatore restano esclusi per motivi diversi.|The quotient must be positive, so both factors may be negative or both may be positive. The zeros of the numerator and denominator are excluded for different reasons.|El cociente debe ser positivo, de modo que ambos factores pueden ser negativos o ambos positivos. Se excluyen los ceros del numerador y del denominador por razones distintas.`);
  guida(dom,[T`f(x)=\frac{1}{\sqrt{\log_{\frac14}(x+3)}}`,T`\log_{\frac14}(x+3)>0`,T`0<x+3<1`,T`D=(-3,-2)`],
    T`Poiché la radice è al denominatore, il radicando deve essere strettamente positivo. Il logaritmo è decrescente e si annulla quando l’argomento vale uno. L’argomento deve quindi trovarsi fra zero e uno.|The square root is in the denominator, so its radicand must be strictly positive. The logarithm is decreasing and vanishes at argument one. The argument must therefore lie between zero and one.|La raíz está en el denominador, por lo que el radicando debe ser estrictamente positivo. El logaritmo es decreciente y se anula cuando el argumento vale uno. El argumento debe estar entre cero y uno.`);
  gruppo(dom);
  serie(1,(a,b)=>[T`f(x)=\ln(${a}x-${b})`,T`\left(${q(b,a)},+\infty\right)`]);
  serie(1,(a,b)=>[T`f(x)=${L(a)}(${b*b}-x^2)`,T`(-${b},${b})`]);
  serie(2,(a,b)=>[T`f(x)=\ln\left(\frac{x-${a}}{x+${b}}\right)`,T`(-\infty,-${b})\cup(${a},+\infty)`]);
  serie(2,(a,b)=>[T`f(x)=\sqrt{${R(a)}(${b}x+1)}`,T`\left(-${F(b)},0\right]`]);
  serie(3,(a,b)=>[T`f(x)=\frac{\ln(${a+b}-x)}{${L(a)}(x-${b})}`,T`(${b},${b+1})\cup(${b+1},${a+b})`]);

  parte('equazioni','Argomenti uguali e termini costanti|Equal arguments and constant terms|Argumentos iguales y términos constantes',['equazioni-logaritmiche','logaritmo-uguale-k']);
  guida(eq,[T`\log_{\frac13}(5x+1)=-2`,T`5x+1=\left(\frac13\right)^{-2}=9`,T`5x=8,\qquad x=\frac85`],
    T`La definizione di logaritmo permette di ricavare l’argomento. L’esponente negativo inverte la base, quindi il secondo membro vale nove. Il valore ottenuto rende positivo l’argomento.|The definition of a logarithm determines the argument. A negative exponent inverts the base, giving nine on the right. The resulting value makes the argument positive.|La definición de logaritmo determina el argumento. El exponente negativo invierte la base, de modo que el segundo miembro vale nueve. El valor obtenido hace positivo el argumento.`);
  guida(eq,[T`\ln(x^2-8)=\ln(2x)`,T`x^2-8=2x,\quad x>0`,T`(x-4)(x+2)=0`,T`x=4,\qquad 4^2-8=8=2\cdot4`],
    T`Due logaritmi naturali coincidono se gli argomenti sono uguali e positivi. Una volta imposta l’uguaglianza, basta verificare la positività di $2x$. La radice $-2$ è quindi esclusa.|Two natural logarithms agree when their arguments are equal and positive. Once equality is imposed, it suffices to check that $2x$ is positive. The root $-2$ is therefore excluded.|Dos logaritmos naturales coinciden cuando sus argumentos son iguales y positivos. Una vez impuesta la igualdad basta comprobar que $2x$ sea positivo. Se excluye por tanto la raíz $-2$.`);
  gruppo(eq);
  serie(1,(a,b)=>[T`${L(a)}(x+${b})=3`,T`x=${a**3-b}`]);
  serie(1,(a,b)=>[T`${R(a)}(${b}x-2)=-2`,T`x=${q(a*a+2,b)}`]);
  serie(2,(a,b)=>[T`${L(a)}(x+${b})=${L(a)}(${a+b}-x)`,T`x=${q(a,2)}`]);
  serie(2,(a,b)=>[T`\ln(x^2-${a*(a+b)})=\ln(${b}x)`,T`x=${a+b}`]);
  serie(3,(a,b)=>[T`${L(a)}|x-${b}|=-1`,T`x=${b}\pm${F(a)}`]);

  parte('combinazioni','Somme e differenze di logaritmi|Sums and differences of logarithms|Sumas y diferencias de logaritmos',['proprieta-logaritmi','equazioni-logaritmiche','cambio-di-base']);
  guida(eq,[T`\ln(x-3)+\ln(x+1)=\ln 12`,T`x>3,\qquad(x-3)(x+1)=12`,T`x^2-2x-15=(x-5)(x+3)=0`,T`x=5`],
    T`Il dominio richiede che entrambi gli argomenti siano positivi. Sul dominio la somma è il logaritmo del prodotto. La radice $-3$ rende negativi entrambi gli argomenti originari, quindi resta solo la radice positiva.|The domain requires both arguments to be positive. On this domain the sum is the logarithm of the product. The root $-3$ makes both original arguments negative, so only the positive root remains.|El dominio exige que ambos argumentos sean positivos. En él la suma es el logaritmo del producto. La raíz $-3$ hace negativos los dos argumentos originales, por lo que solo queda la raíz positiva.`);
  guida(eq,[T`\log_5(x+8)-\log_5(x-4)=1`,T`x>4,\qquad\frac{x+8}{x-4}=5`,T`x+8=5x-20`,T`x=7,\qquad \frac{7+8}{7-4}=5`],
    T`Il secondo argomento impone la condizione più restrittiva. La differenza diventa il logaritmo del quoziente. Nel dominio il denominatore è positivo, quindi si può moltiplicare per esso e risolvere l’equazione lineare.|The second argument gives the stronger restriction. The difference becomes the logarithm of the quotient. The denominator is positive on the domain, so we may multiply through by it and solve the linear equation.|El segundo argumento impone la condición más restrictiva. La diferencia se convierte en el logaritmo del cociente. En el dominio el denominador es positivo, por lo que se puede multiplicar por él y resolver la ecuación lineal.`);
  gruppo(eq);
  serie(1,(a,b)=>[T`${L(a)} x+${L(a)} ${b}=2`,T`x=${q(a*a,b)}`]);
  serie(1,(a,b)=>[T`${L(a)} x-${L(a)} ${b}=1`,T`x=${a*b}`]);
  serie(2,(a,b)=>[T`${L(a)}(x+${b})-${L(a)}(x-${b})=1`,T`x=${q(b*(a+1),a-1)}`]);
  serie(2,(a,b)=>[T`${logx(a)}+${logx(a*a)}=${2*b}`,T`x=${a}^{${q(4*b,3)}}`]);
  serie(3,(a,b)=>[T`\ln(x-${a})+\ln(x+${b})=\ln ${b*(a+2*b)}`,T`x=${a+b}`]);

  parte('sostituzione','Sostituzioni e basi variabili|Substitution and variable bases|Sustituciones y bases variables',['sostituzione-logaritmica','cambio-di-base','condizioni-di-esistenza']);
  guida(eq,[T`(\log_5 x)^2+\log_5 x-6=0`,T`x>0,\quad t=\log_5 x`,T`(t+3)(t-2)=0`,T`x\in\left\{5^{-3},5^2\right\}=\left\{\frac1{125},25\right\}`],
    T`Il logaritmo può assumere ogni valore reale. Si conservano quindi entrambe le radici del trinomio. La radice negativa corrisponde a un valore dell’incognita compreso tra zero e uno.|A logarithm can take any real value, so both roots of the quadratic are retained. The negative root gives a value of the unknown between zero and one.|El logaritmo puede tomar cualquier valor real, por lo que se conservan ambas raíces del trinomio. La raíz negativa corresponde a un valor de la incógnita entre cero y uno.`);
  guida(eq,[T`\log_3 x-6\log_x 3=1`,T`x>0,\quad x\ne 1,\quad t=\log_3 x\ne0`,T`t-\frac6t=1`,T`(t-3)(t+2)=0`,T`x\in\left\{\frac19,27\right\}`],
    T`Il cambio di base dà $\log_x 3=\dfrac1t$. Poiché la base variabile deve essere diversa da uno, il prodotto per $t$ è lecito. Le due radici sono non nulle e producono due basi ammissibili.|Changing base gives $\log_x 3=\dfrac1t$. Since the variable base must differ from one, multiplication by $t$ is valid. Both roots are nonzero and yield admissible bases.|El cambio de base da $\log_x 3=\dfrac1t$. Como la base variable debe ser distinta de uno, se puede multiplicar por $t$. Las dos raíces son no nulas y dan bases admisibles.`);
  gruppo(eq);
  serie(1,(a,b)=>[T`(${logx(a)})^2=${b*b}`,T`x\in\left\{${F(a**b)},${a**b}\right\}`]);
  serie(1,(a,b)=>[T`${L(a)}(${logx(b)})=1`,T`x=${b**a}`]);
  serie(2,(a,b)=>[T`(${logx(a)})^2-${c(b-1)}${logx(a)}-${b}=0`,T`x\in\left\{${F(a)},${a**b}\right\}`]);
  serie(2,(a,b)=>[T`\log_x ${a**b}=-2`,T`x=${a}^{${q(-b,2)}}`]);
  serie(3,(a,b)=>[T`${logx(a)}+${b}\log_x ${a}=${b+1}`,T`x\in\{${a},${a**b}\}`]);

  parte('intervalli','Disequazioni e parametri|Inequalities and parameters|Inecuaciones y parámetros',['disequazioni-logaritmiche','disequazioni-logaritmo-numero','sostituzione-logaritmica']);
  guida(eq,[T`\log_{\frac13}(2x+5)\ge-2`,T`0<2x+5\le9`,T`-5<2x\le4`,T`-\frac52<x\le2`],
    T`La base è minore di uno e la funzione è decrescente. L’argomento deve quindi essere al più nove e allo stesso tempo positivo. Il primo estremo è escluso perché annulla l’argomento.|The base is less than one and the function is decreasing. The argument must therefore be at most nine and also positive. The lower endpoint is excluded because the argument vanishes there.|La base es menor que uno y la función es decreciente. El argumento debe ser a lo sumo nueve y al mismo tiempo positivo. Se excluye el extremo inferior porque anula el argumento.`);
  guida(eq,[T`(\log_4 x)^2-3\log_4 x-4<0`,T`x>0,\qquad t=\log_4 x`,T`(t+1)(t-4)<0\iff-1<t<4`,T`4^{-1}<x<4^4`,T`\frac14<x<256`],
    T`Il coefficiente del quadrato è positivo, quindi il trinomio è negativo fra le due radici. Elevando quattro agli estremi dell’intervallo si conserva l’ordine perché la base supera uno.|The quadratic has a positive leading coefficient, so it is negative between its roots. Raising four to each endpoint preserves their order because the base exceeds one.|El coeficiente del término cuadrático es positivo, por lo que el trinomio es negativo entre sus raíces. Al elevar cuatro a cada extremo se conserva el orden porque la base es mayor que uno.`);
  gruppo(eq);
  serie(1,(a,b)=>[T`${L(a)}(x-${b})\le2`,T`${b}<x\le ${b+a*a}`]);
  serie(1,(a,b)=>[T`${R(a)}(x+${b})<-2`,T`x>${a*a-b}`]);
  serie(2,(a,b)=>[T`${R(a)}(x+${b})\le ${R(a)}(${a+b}-x)`,T`${q(a,2)}\le x<${a+b}`]);
  serie(2,(a,b)=>[T`(${logx(a)})^2<${b*b}`,T`${F(a**b)}<x<${a**b}`]);
  gruppo(param);
  serie(3,(a,b)=>[T`${L(a)}(x-${b})+${L(a)}(k-x)=2`,T`k\ge ${b+2*a}`]);
}
