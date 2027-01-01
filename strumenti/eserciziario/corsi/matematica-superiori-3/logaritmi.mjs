export default function({parte,gruppo,es,guida}){
  const T=String.raw;
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const dec=x=>String(Number(x.toPrecision(12))).replace('.','{,}');
  function fr(a,b=1){
    const d=gcd(a,b);
    if(!b)throw Error('Denominatore nullo');
    return Math.abs(b)===d?String(a/b):(a*b<0?'-':'')+T`\dfrac{${Math.abs(a)/d}}{${Math.abs(b)/d}}`;
  }
  // Il settimo caso, dove presente, è riservato alla guida svolta.
  function s(l,testo,dati,modello,f,passi,nota){
    gruppo(testo);
    for(const [j,row] of dati.split(';').entries()){
      const v=row.trim().split(/\s+/).map(Number);
      const t=typeof modello==='function'?modello(...v):modello.replace(/@(\d)/g,(_,k)=>dec(v[k-1]));
      const r=f(...v);
      if(j<6)es(l,t,typeof r==='number'?dec(r):r);
      else guida(testo,[t,...passi.split(';'),typeof r==='number'?dec(r):r],nota);
    }
  }
  const sol=(...v)=>v.length?T`\{${v.join(',')}\}`:T`\varnothing`;

  parte('leggere','Il logaritmo come esponente|The logarithm as an exponent|El logaritmo como exponente',['definizione']);
  s(1,'Calcola esattamente il logaritmo riscrivendo l’argomento come potenza.|Find the exact logarithm by rewriting its argument as a power.|Calcula el logaritmo exacto escribiendo el argumento como potencia.',
    '3 4;4 3;5 5;2 7;6 3;7 3',
    (a,n)=>T`\log_{${a}}\dfrac1{${a**n}}`,(a,n)=>-n);
  s(2,T`Calcola il valore esatto con la base minore di uno.|Find the exact value with the given base below one.|Halla el valor exacto con la base indicada menor que uno.`,
    '2 3;3 5;5 3;4 3;6 3;2 7;3 3',
    (a,n)=>T`\log_{\frac1{${a}}}\sqrt{${a**n}}`,(a,n)=>fr(-n,2),
    T`\sqrt{27}=\sqrt{3^3}=3^{\dfrac32};\left(\dfrac13\right)^u=3^{-u};-u=\dfrac32\quad\Rightarrow\quad u=-\dfrac32`,
    'La radice quadrata dimezza l’esponente nella base tre. Passando alla base reciproca il segno cambia. Il risultato negativo è coerente con una base inferiore a uno e un argomento maggiore di uno.|The square root halves the exponent in base three. Switching to the reciprocal base changes its sign. A negative result is consistent with a base below one and an argument above one.|La raíz cuadrada divide por dos el exponente en base tres. Al pasar a la base recíproca cambia el signo. El resultado negativo concuerda con una base menor que uno y un argumento mayor que uno.');
  s(3,T`Trova la base reale $a$ rispettando le condizioni $a>0$, $a\ne1$.|Find the real base $a$ subject to $a>0$, $a\ne1$.|Halla la base real $a$ cumpliendo $a>0$, $a\ne1$.`,
    '2 3;3 2;5 2;4 3;7 2;2 5;5 3',
    (u,v)=>T`\log_a ${u**v}=-\dfrac{${v}}2`,(u,v)=>'a='+fr(1,u*u),
    T`a^{-\dfrac32}=125;\left(a^{-\dfrac12}\right)^3=5^3\quad\Rightarrow\quad\dfrac1{\sqrt a}=5;\sqrt a=\dfrac15`,
    T`La definizione trasforma il logaritmo in una potenza. Prendi la radice cubica dei due membri e poi il reciproco. Il quadrato dà la base ammessa. Per controllo, $25^{\dfrac32}=5^3=125$.|Use the definition to turn the logarithm into a power. Take cube roots on both sides and then reciprocals. Squaring gives an admissible base. Check that $25^{\dfrac32}=5^3=125$.|La definición convierte el logaritmo en potencia. Toma la raíz cúbica de ambos miembros y luego los recíprocos. Al elevar al cuadrado obtienes una base admisible. Comprueba que $25^{\dfrac32}=5^3=125$.`);

  parte('operazioni','Prodotti, quozienti e potenze|Products, quotients and powers|Productos, cocientes y potencias',['proprieta','definizione']);
  s(1,'Scrivi come un solo logaritmo e calcola il valore esatto.|Combine into one logarithm and find its exact value.|Reúne en un solo logaritmo y calcula el valor exacto.',
    '2 3 3;3 5 2;5 2 3;4 7 2;6 5 2;2 5 4',
    (a,b,n)=>T`2\log_{${a}}${b*a**n}-\log_{${a}}${b*b}`,(a,b,n)=>2*n);
  s(2,T`Per $x>0$ semplifica fino a ottenere una costante.|For $x>0$ simplify to a constant.|Para $x>0$ simplifica hasta obtener una constante.`,
    '3 2 4;2 5 7;4 2 3;5 3 6;7 2 5;2 4 9;3 3 5',
    (a,n,b)=>T`\log_{${a}}(${a**n*b}x)-\log_{${a}}(${b}x)`,(a,n,b)=>n,
    T`x>0\quad\Rightarrow\quad 135x>0,\quad5x>0;\log_3\dfrac{135x}{5x}=\log_3 27;27=3^3`,
    T`Gli argomenti sono positivi e le basi coincidono. La differenza diventa il logaritmo del quoziente. Si può semplificare $x$ perché non è zero. Con $x=1$ il rapporto resta ventisette.|The arguments are positive and the bases match. The difference becomes the logarithm of the quotient. Cancel $x$ since it is nonzero. Taking $x=1$ still gives a ratio of twenty-seven.|Los argumentos son positivos y las bases coinciden. La diferencia se convierte en el logaritmo del cociente. Se puede simplificar $x$ porque no es cero. Con $x=1$ la razón sigue siendo veintisiete.`);
  s(3,T`Riduci a un solo logaritmo di base $a$ sul dominio $x\ne h$ indicato dai dati. Usa il valore assoluto per togliere il quadrato.|Reduce to one logarithm with base $a$ on the given domain $x\ne h$. Use an absolute value to remove the square.|Reduce a un solo logaritmo de base $a$ en el dominio dado $x\ne h$. Usa el valor absoluto para quitar el cuadrado.`,
    '2 7 3;3 4 5;5 8 2;7 2 6;4 9 7;6 5 4;3 6 2',
    T`a=@1,\ h=@2,\quad \dfrac12\log_{@1}\big((x-@2)^2\big)-\log_{@1}@3`,
    (a,h,b)=>T`\log_{${a}}\dfrac{\lvert x-${h}\rvert}{${b}}`,
    T`\dfrac12\log_3\big((x-6)^2\big)=\log_3\sqrt{(x-6)^2};\sqrt{(x-6)^2}=\lvert x-6\rvert;\log_3\lvert x-6\rvert-\log_3 2`,
    T`Porta il mezzo nell’argomento come radice quadrata. Il valore assoluto mantiene valida la formula anche a sinistra di sei. Per $x=4$ ottieni $\log_3 1=0$, mentre senza il valore assoluto l’argomento sarebbe negativo.|Move the one half into the argument as a square root. Absolute value keeps the formula valid even to the left of six. At $x=4$ you get $\log_3 1=0$, whereas omitting absolute value would give a negative argument.|Introduce el factor un medio en el argumento como raíz cuadrada. El valor absoluto mantiene válida la fórmula también a la izquierda de seis. En $x=4$ obtienes $\log_3 1=0$, mientras que sin valor absoluto el argumento sería negativo.`);

  parte('basi','Cambio di base e confronti|Changing bases and comparing values|Cambio de base y comparaciones',['base','proprieta']);
  s(1,'Calcola esattamente il rapporto usando il cambio di base.|Evaluate the ratio exactly using a change of base.|Calcula la razón exacta mediante el cambio de base.',
    '3 2 3;5 3 2;2 5 4;7 2 3;3 4 3;2 3 7',
    (a,m,n)=>T`\dfrac{\ln ${a**m}}{\ln ${a**n}}`,(a,m,n)=>fr(m,n));
  s(2,'Usa una base comune e trova il valore esatto del prodotto.|Use a common base to find the exact product.|Usa una base común y halla el valor exacto del producto.',
    '2 7 4;3 5 3;4 3 2;5 7 2;7 2 2;2 11 5;3 7 4',
    (a,b,m)=>T`\log_{${a}}${b}\cdot\log_{${b}}${a**m}`,(a,b,m)=>m,
    T`\log_3 7=\dfrac{\ln7}{\ln3},\quad\log_7 81=\dfrac{\ln81}{\ln7};\dfrac{\ln7}{\ln3}\cdot\dfrac{\ln81}{\ln7}=\dfrac{\ln81}{\ln3};\log_3 81=\log_3(3^4)`,
    T`Passa ai logaritmi naturali e semplifica il fattore $\ln7$, diverso da zero. Il prodotto riunisce la base del primo logaritmo e l’argomento del secondo. Controlla che $3^4=81$.|Use natural logarithms and cancel the nonzero factor $\ln7$. The product combines the first base with the second argument. Check that $3^4=81$.|Usa logaritmos naturales y simplifica el factor $\ln7$, distinto de cero. El producto reúne la primera base con el segundo argumento. Comprueba que $3^4=81$.`);
  s(3,T`Confronta $A$ e $B$ senza approssimare i logaritmi. Considera il segno del numeratore dopo il cambio di base.|Compare $A$ and $B$ without approximations. Consider the sign of the numerator after changing base.|Compara $A$ y $B$ sin aproximar los logaritmos. Considera el signo del numerador tras cambiar de base.`,
    '3 7 2 5;4 9 7 3;8 5 6 11;6 2 9 4;7 3 4 4;5 11 7 8;2 5 3 7',
    T`A=\log_{@1}\dfrac{@3}{@4},\quad B=\log_{@2}\dfrac{@3}{@4}`,
    (a,b,u,v)=>u===v?'A=B':(u-v)*(b-a)>0?'A>B':'A<B',
    T`L=\ln\dfrac37<0,\qquad 0<\ln2<\ln5;A=\dfrac L{\ln2},\qquad B=\dfrac L{\ln5};\dfrac1{\ln2}>\dfrac1{\ln5}`,
    T`Nel cambio di base il numeratore negativo è lo stesso. Moltiplicare il confronto dei reciproci per quel numero inverte il verso. Come controllo, $\dfrac37<\dfrac12$ ma $\dfrac37>\dfrac15$, quindi $A<-1<B$.|The common numerator is negative. Multiplying the comparison of reciprocals by it reverses the order. As a check, $\dfrac37<\dfrac12$ but $\dfrac37>\dfrac15$, hence $A<-1<B$.|El numerador común es negativo. Multiplicar la comparación de los recíprocos por él invierte el sentido. Como comprobación, $\dfrac37<\dfrac12$ pero $\dfrac37>\dfrac15$, luego $A<-1<B$.`);

  parte('vincoli','Dominio di argomenti e basi|Domain restrictions on arguments and bases|Dominio de argumentos y bases',['dominio','definizione']);
  s(1,'Trova il dominio comune dei due logaritmi prima di combinarli.|Find the common domain of the two logarithms before combining them.|Halla el dominio común de los dos logaritmos antes de combinarlos.',
    '3 14;6 17;2 11;4 13;8 15;5 16',
    T`\ln(x-@1)-\ln(@2-x)`,(a,b)=>T`(${a},${b})`);
  s(2,'Trova il dominio reale, escludendo anche gli zeri del denominatore.|Find the real domain, excluding zeros of the denominator as well.|Halla el dominio real excluyendo también los ceros del denominador.',
    '3 5;2 8;5 4;6 9;4 3;7 2;5 7',
    T`\dfrac{1}{\log_{@1}(@2-2x)}`,
    (a,b)=>T`\left(-\infty,${fr(b-1,2)}\right)\cup\left(${fr(b-1,2)},${fr(b,2)}\right)`,
    T`7-2x>0\quad\Rightarrow\quad x<\dfrac72;\log_5(7-2x)\ne0\quad\Rightarrow\quad7-2x\ne1;x\ne3`,
    'Per il logaritmo chiedi un argomento positivo. Per la frazione escludi il valore in cui il logaritmo è zero. Verifica che a tre l’argomento sia uno e a sette mezzi sia zero. I due estremi vanno esclusi per motivi diversi.|The logarithm requires a positive argument. The fraction also excludes the point where the logarithm vanishes. At three the argument is one and at seven halves it is zero. The two endpoints are excluded for different reasons.|El logaritmo exige un argumento positivo. La fracción excluye además el punto donde el logaritmo vale cero. En tres el argumento vale uno y en siete medios vale cero. Los extremos se excluyen por razones distintas.');
  s(3,'Determina il dominio controllando sia la base variabile sia l’argomento.|Find the domain by checking both the variable base and the argument.|Determina el dominio comprobando tanto la base variable como el argumento.',
    '3 12;5 15;8 21;2 11;4 16;7 20;6 19',
    T`\log_{x-@1}(@2-2x)`,
    (h,b)=>T`(${h},${h+1})\cup\left(${h+1},${fr(b,2)}\right)`,
    T`x-6>0,\quad x-6\ne1,\quad 19-2x>0;x>6,\qquad x\ne7,\qquad x<\dfrac{19}2`,
    T`La base deve essere positiva e diversa da uno. L’argomento deve essere positivo. Interseca le condizioni. A $x=7$ l’argomento è cinque, ma la base è uno e nessuna sua potenza dà cinque.|The base must be positive and different from one. The argument must be positive. Intersect the conditions. At $x=7$ the argument is five, but the base is one and no power of one gives five.|La base debe ser positiva y distinta de uno. El argumento debe ser positivo. Interseca las condiciones. Para $x=7$ el argumento es cinco, pero la base es uno y ninguna potencia de uno da cinco.`);

  parte('grafico','Traslazioni e funzione inversa|Translations and the inverse function|Traslaciones y función inversa',['funzione','dominio']);
  s(1,T`Indica l’asintoto verticale e l’ascissa in cui $f$ si annulla.|Give the vertical asymptote and the input where $f$ vanishes.|Indica la asíntota vertical y la abscisa donde se anula $f$.`,
    '3 7;2 5;5 16;7 12;6 9;4 11',
    T`f(x)=\log_{@1}(@2-x)`,(a,b)=>T`x=${b},\quad x_0=${b-1}`);
  s(2,T`Trova la funzione inversa $f^{-1}$ e il suo dominio.|Find the inverse function $f^{-1}$ and its domain.|Halla la función inversa $f^{-1}$ y su dominio.`,
    '2 7 3;3 5 4;5 6 2;7 3 6;4 9 2;6 2 5;3 8 2',
    T`f(x)=\log_{@1}(x+@2)-@3`,
    (a,b,c)=>T`f^{-1}(x)=${a}^{x+${c}}-${b},\quad D=\mathbb R`,
    T`y=\log_3(x+8)-2,\qquad x>-8;y+2=\log_3(x+8)\quad\Rightarrow\quad x+8=3^{y+2};x=3^{y+2}-8`,
    T`Isola il logaritmo e usa la definizione. L’inversa accetta ogni numero reale perché la potenza è sempre definita e positiva. Per controllo, $f(1)=0$ e $f^{-1}(0)=1$.|Isolate the logarithm and use its definition. The inverse accepts every real input because the power is always defined and positive. Check that $f(1)=0$ and $f^{-1}(0)=1$.|Aísla el logaritmo y usa la definición. La inversa admite cualquier número real porque la potencia siempre está definida y es positiva. Comprueba que $f(1)=0$ y $f^{-1}(0)=1$.`);
  s(3,T`La curva $f(x)=\log_a(x-h)+k$, con $a>0$, $a\ne1$, ha asintoto $x=h$. Dalle due ordinate ricava $a$ e $k$.|The curve $f(x)=\log_a(x-h)+k$ with $a>0$, $a\ne1$ has asymptote $x=h$. Use the two outputs to find $a$ and $k$.|La curva $f(x)=\log_a(x-h)+k$, con $a>0$, $a\ne1$, tiene asíntota $x=h$. Usa las dos ordenadas para hallar $a$ y $k$.`,
    '3 2 5 1;5 3 7 -1;7 1 4 1;2 4 8 -1;4 5 6 1;6 3 9 -1;8 4 5 -1',
    (h,k,c,d)=>T`h=${h},\quad f(${h+1})=${k},\quad f(${h+c})=${k+d}`,
    (h,k,c,d)=>T`a=${d>0?c:fr(1,c)},\qquad k=${k}`,
    T`f(9)=\log_a1+k=k=4;f(13)=\log_a5+4=3;\log_a5=-1\quad\Rightarrow\quad a^{-1}=5`,
    'La prima ascissa fa valere uno l’argomento. Questo rivela subito la traslazione verticale. Il secondo punto determina la base. La base ottenuta è minore di uno, come suggerisce la diminuzione delle ordinate.|At the first input the argument equals one, giving the vertical shift immediately. The second point determines the base. The base is below one, as suggested by the decreasing outputs.|En la primera abscisa el argumento vale uno y se obtiene directamente el desplazamiento vertical. El segundo punto determina la base. La base es menor que uno, como sugiere el descenso de las ordenadas.');

  parte('risolvere','Equazioni e controllo delle radici|Equations and checking roots|Ecuaciones y comprobación de raíces',['equazioni','proprieta','dominio']);
  s(1,'Trova la soluzione reale confrontando gli argomenti nel dominio comune.|Find the real solution by comparing the arguments in their common domain.|Halla la solución real comparando los argumentos en su dominio común.',
    '2 3 8;3 9 4;5 7 7;4 8 2;7 6 9;6 2 3',
    T`\log_{@1}(2x-@2)=\log_{@1}(x+@3)`,(a,b,c)=>sol(b+c));
  s(2,'Risolvi in campo reale riunendo i due logaritmi. Verifica le condizioni sulle singole espressioni.|Solve over the reals by combining the logarithms. Check the original expressions separately.|Resuelve en los reales uniendo los logaritmos. Comprueba las condiciones de cada expresión.',
    '3 5 2;4 7 3;5 8 4;2 9 5;6 4 2;8 6 5;7 5 3',
    (a,b,c)=>T`\ln(x-${a})+\ln(x+${b})=\ln ${c*(a+b+c)}`,
    (a,b,c)=>sol(a+c),
    T`x>7,\quad x>-5\quad\Rightarrow\quad x>7;(x-7)(x+5)=45\quad\Rightarrow\quad x^2-2x-80=0;(x-10)(x+8)=0,\quad x=10\ \lor\ x=-8`,
    T`Imponi la positività di ciascun argomento prima di formare il prodotto. La radice negativa rende negativi entrambi gli argomenti originali e si scarta. In $x=10$ il prodotto è $3\cdot15=45$.|Require each argument to be positive before forming the product. The negative root makes both original arguments negative and must be discarded. At $x=10$ the product is $3\cdot15=45$.|Exige que cada argumento sea positivo antes de formar el producto. La raíz negativa hace negativos ambos argumentos originales y se descarta. En $x=10$ el producto vale $3\cdot15=45$.`);
  s(3,T`Risolvi usando come incognita il logaritmo. Riporta tutte le soluzioni in $x$.|Solve using the logarithm as the unknown. Give all solutions in $x$.|Resuelve tomando el logaritmo como incógnita. Da todas las soluciones en $x$.`,
    '3 4 2;5 3 1;2 5 3;4 4 1;7 3 1;3 5 2;2 4 1',
    (a,u,v)=>T`(\log_{${a}}x)^2-${u-v}\log_{${a}}x-${u*v}=0`,(a,u,v)=>sol(fr(1,a**v),a**u),
    T`x>0,\quad t=\log_2 x;\quad t^2-3t-4=0;(t-4)(t+1)=0\quad\Rightarrow\quad t=4\ \lor\ t=-1;x=2^4\quad\lor\quad x=2^{-1}`,
    'Anche un logaritmo negativo è ammesso perché il suo argomento resta positivo. A ogni radice della quadratica corrisponde una potenza di due. Le due potenze hanno logaritmi quattro e meno uno, che annullano il trinomio.|A negative logarithm is allowed because its argument remains positive. Each quadratic root yields a power of two. The two powers have logarithms four and minus one, both zeros of the quadratic.|Un logaritmo negativo está permitido porque su argumento sigue siendo positivo. Cada raíz de la cuadrática da una potencia de dos. Sus logaritmos son cuatro y menos uno, ambos ceros del trinomio.');

  parte('intervalli','Disequazioni e verso del confronto|Inequalities and order|Inecuaciones y sentido de la comparación',['disequazioni','dominio']);
  s(1,'Trova l’intervallo delle soluzioni e controlla quali estremi sono inclusi.|Find the solution interval and check which endpoints are included.|Halla el intervalo solución y comprueba qué extremos se incluyen.',
    '2 8;3 7;5 6;4 13;6 3;7 11',
    T`1\le\log_{@1}(x-@2)<3`,(a,b)=>T`[${a+b},${a**3+b})`);
  s(2,'Risolvi la disequazione nel dominio comune dei due logaritmi.|Solve the inequality in the common domain of the two logarithms.|Resuelve la inecuación en el dominio común de los dos logaritmos.',
    '2 6 3;3 5 8;4 7 11;5 2 6;6 3 9;7 4 5;3 8 7',
    T`\log_{\frac1{@1}}(x+@2)<\log_{\frac1{@1}}(2x-@3)`,(a,b,c)=>T`\left(${fr(c,2)},${b+c}\right)`,
    T`x>-8,\quad x>\dfrac72\quad\Rightarrow\quad x>\dfrac72;0<\dfrac13<1\quad\Rightarrow\quad x+8>2x-7;x<15`,
    T`Parti dagli argomenti positivi. Il logaritmo in base un terzo è decrescente, quindi inverte l’ordine. Interseca le due condizioni. In $x=4$ gli argomenti sono dodici e uno, con il primo logaritmo negativo e il secondo nullo.|Start with positive arguments. A logarithm with base one third is decreasing, so it reverses the order. Intersect the two conditions. At $x=4$ the arguments are twelve and one, so the first logarithm is negative and the second zero.|Parte de argumentos positivos. El logaritmo en base un tercio es decreciente, por lo que invierte el orden. Interseca las dos condiciones. En $x=4$ los argumentos son doce y uno, con el primer logaritmo negativo y el segundo nulo.`);
  s(3,'Risolvi distinguendo le basi fra zero e uno dalle basi maggiori di uno.|Solve by separating bases between zero and one from bases greater than one.|Resuelve separando las bases entre cero y uno de las bases mayores que uno.',
    '4 3;6 5;11 7;3 8;9 4;7 6;5 9',
    (h,a)=>T`\log_{x-${h}}${a*a}\ge2`,(h,a)=>T`(${h+1},${h+a}]`,
    T`b=x-5>0,\quad b\ne1;0<b<1\quad\Rightarrow\quad\log_b81<0;b>1\quad\Rightarrow\quad 81\ge b^2\quad\Rightarrow\quad 1<b\le9;1<x-5\le9`,
    T`La base non può valere uno. Per una base minore di uno il logaritmo di ottantuno è negativo e non raggiunge due. Sopra uno confronta le potenze. All’estremo incluso $x=14$ ottieni $\log_9 81=2$.|The base cannot equal one. Below one the logarithm of eighty-one is negative and cannot reach two. Above one compare powers. At the included endpoint $x=14$ you get $\log_9 81=2$.|La base no puede valer uno. Por debajo de uno el logaritmo de ochenta y uno es negativo y no alcanza dos. Por encima de uno compara potencias. En el extremo incluido $x=14$ se obtiene $\log_9 81=2$.`);

  parte('soglie','Scale logaritmiche e tempi di soglia|Logarithmic scales and threshold times|Escalas logarítmicas y tiempos umbral',['modelli','base','disequazioni']);
  s(1,T`Due intensità sonore positive hanno livelli $L=10\log_{10}(I/I_0)$ in decibel con lo stesso riferimento. Trova $I_2/I_1$.|Two positive sound intensities have levels $L=10\log_{10}(I/I_0)$ in decibels with the same reference. Find $I_2/I_1$.|Dos intensidades sonoras positivas tienen niveles $L=10\log_{10}(I/I_0)$ en decibelios con la misma referencia. Halla $I_2/I_1$.`,
    '42 72;76 56;41 51;63 103;58 48;33 53',
    T`L_1=@1,\qquad L_2=@2`,(a,b)=>(b>=a?10**((b-a)/10):fr(1,10**((a-b)/10))));
  s(2,T`Un contatore mostra $N(t)=Ca^t$ ai minuti interi $t\ge0$. Quando supera per la prima volta la soglia $S$? Indica il minuto.|A counter shows $N(t)=Ca^t$ at whole minutes $t\ge0$. When does it first exceed the threshold $S$? Give the minute.|Un contador muestra $N(t)=Ca^t$ en los minutos enteros $t\ge0$. ¿Cuándo supera por primera vez el umbral $S$? Indica el minuto.`,
    '9 2 140;4 3 324;7 4 310;5 2 320;2 5 850;10 3 270;6 2 192',
    T`C=@1,\qquad a=@2,\qquad S=@3`,
    (c,a,s)=>{let n=0;while(c*a**n<=s)n++;return 't='+n},
    T`6\cdot2^t>192\quad\Rightarrow\quad2^t>32;t>\log_2 32=5;N(5)=192,\qquad N(6)=384`,
    T`Dividi per sei e applica il logaritmo crescente. Al quinto minuto si raggiunge la soglia, ma la richiesta è di superarla. Confrontando i due valori consecutivi trovi il primo minuto utile.|Divide by six and apply the increasing logarithm. At minute five the threshold is reached, but the question asks when it is exceeded. Compare the two consecutive readings to identify the first qualifying minute.|Divide por seis y aplica el logaritmo creciente. En el quinto minuto se alcanza el umbral, pero se pide superarlo. Compara los dos valores consecutivos para hallar el primer minuto que cumple la condición.`);
  s(3,T`La temperatura in gradi Celsius segue $Q(t)=B+C\,2^{-t/T}$ per $t\ge0$ reale in minuti. Trova il primo istante in minuti in cui $Q(t)\le S$.|Temperature in degrees Celsius follows $Q(t)=B+C\,2^{-t/T}$ for real $t\ge0$ in minutes. Find the first time in minutes when $Q(t)\le S$.|La temperatura en grados Celsius sigue $Q(t)=B+C\,2^{-t/T}$ para $t\ge0$ real en minutos. Halla el primer instante en minutos en que $Q(t)\le S$.`,
    '18 56 7 25;15 80 6 20;21 48 9 33;12 64 5 14;20 72 8 29;17 40 11 22;16 48 7 19',
    T`B=@1,\quad C=@2,\quad T=@3,\quad S=@4`,
    (b,c,t,s)=>'t='+dec(t*Math.log2(c/(s-b))),
    T`16+48\cdot2^{-t/7}\le19;\quad2^{-t/7}\le\dfrac3{48}=\dfrac1{16};-\dfrac t7\le\log_2\dfrac1{16}=-4;t\ge28`,
    T`Togli la temperatura di fondo e dividi per l’ampiezza positiva. Il logaritmo conserva l’ordine. Moltiplicare per meno sette lo inverte. Al primo istante ammesso la temperatura vale $16+\dfrac{48}{16}=19$ gradi e poi continua a scendere.|Subtract the background temperature and divide by the positive amplitude. The logarithm preserves order. Multiplication by minus seven reverses it. At the first allowed instant the temperature is $16+\dfrac{48}{16}=19$ degrees and continues to fall.|Resta la temperatura de fondo y divide por la amplitud positiva. El logaritmo conserva el orden. Al multiplicar por menos siete se invierte. En el primer instante admisible la temperatura vale $16+\dfrac{48}{16}=19$ grados y sigue bajando.`);
}
