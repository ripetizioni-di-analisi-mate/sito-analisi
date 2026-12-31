export default function ({parte,gruppo,es,guida}) {
  const T=String.raw;
  const sei=(livello,f)=>[[2,7],[3,4],[4,9],[5,3],[6,5],[7,6]].forEach(([a,b],i)=>es(livello,...f(a,b,i)));
  const segno=n=>n>0?'+'+n:String(n);
  // Coefficienti dal termine noto al termine di grado massimo.
  function P(...v){
    return v.map((n,k)=>{
      if(!n)return '';
      const coeff=k && Math.abs(n)===1?'':Math.abs(n);
      return (n<0?'-':'+')+coeff+(k===0?'':k===1?'x':T`x^{${k}}`);
    }).reverse().join('').replace(/^\+/,'')||'0';
  }
  const solve=T`Risolvere in $\mathbb R$.|Solve over $\mathbb R$.|Resolver en $\mathbb R$.`;
  const empty=T`\varnothing`, all=T`\mathbb R`;
  const set=(...v)=>T`\left\{${v.join(',\\,')}\right\}`;
  const q=(n,m)=>{
    const gcd=(a,b)=>b?gcd(b,a%b):a;
    const d=gcd(Math.abs(n),m);
    return m===d?String(n/d):(n<0?'-':'')+T`\frac{${Math.abs(n)/d}}{${m/d}}`;
  };
  const lower=(a,e=false)=>T`${e?'[':'('}${a},+\infty)`;
  const upper=(a,e=false)=>T`(-\infty,${a}${e?']':')'}`;
  const union=(a,b)=>T`${a}\cup ${b}`;
  const except=a=>T`\mathbb R\setminus ${set(a)}`;
  const outside=(a,b,e=false)=>union(upper(a,e),lower(b,e));
  parte('primo-grado','Equazioni e disequazioni lineari|Linear equations and inequalities|Ecuaciones e inecuaciones lineales',['equazioni-primo-grado','disequazioni-primo-grado']);
  guida(solve,[T`\frac{x-3}4+\frac{x+1}2=5`,T`x-3+2(x+1)=20`,T`3x-1=20`,T`3x=21\implies x=7`],
    T`Moltiplicando entrambi i membri per il minimo comune multiplo $4$ si eliminano i denominatori. Dopo aver sommato i termini simili si aggiunge uno ai due membri e si divide per $3$.|Multiplying both sides by the least common multiple $4$ clears the denominators. After collecting like terms, add one to both sides and divide by $3$.|Al multiplicar ambos miembros por el mínimo común múltiplo $4$ se eliminan los denominadores. Tras reducir los términos semejantes, se suma uno a ambos miembros y se divide entre $3$.`);
  guida(solve,[T`4-3(x+1)\le 2x-9`,T`1-3x\le 2x-9`,T`-5x\le-10`,T`x\ge 2`],
    T`Si sottrae $2x$ e si sottrae uno da entrambi i membri. Poiché il coefficiente di $x$ è negativo, la divisione per $-5$ inverte il verso della disequazione. Il valore $2$ realizza l’uguaglianza.|Subtract $2x$ and one from both sides. Since the coefficient of $x$ is negative, dividing by $-5$ reverses the inequality. Equality holds at $2$.|Se restan $2x$ y uno a ambos miembros. Como el coeficiente de $x$ es negativo, al dividir entre $-5$ se invierte el sentido de la desigualdad. En $2$ se cumple la igualdad.`);
  gruppo(solve);
  sei(1,(a,b)=>[T`${a}(x-${b})=${a+1}x+2`,set(-a*b-2)]);
  sei(1,(a,b)=>[T`${b}-${a}x\ge x+${a*(a+1)+b}`,upper(-a,true)]);
  gruppo('Determinare l’insieme delle soluzioni, anche quando il termine lineare si annulla.|Find the solution set, including cases where the linear term cancels.|Hallar el conjunto de soluciones, también cuando se anula el término lineal.');
  sei(2,(a,b,i)=>[T`${a}(x+${b})=${a}x+${a*b+i%2}`,i%2?empty:all]);
  gruppo(T`Trovare per quali valori reali di $k$ l’equazione non ha soluzioni in $x$.|Find the real values of $k$ for which the equation has no solution in $x$.|Hallar los valores reales de $k$ para los que la ecuación no tiene solución en $x$.`);
  sei(3,(a,b)=>[T`(k^2-${a*a})x=(k-${a})(k+${b})`,T`k=-${a}`]);

  parte('secondo-grado','Discriminante e relazioni fra le radici|Discriminant and relations between roots|Discriminante y relaciones entre raíces',['equazioni-secondo-grado','discriminante','equazioni-incomplete','somma-e-prodotto']);
  guida(solve,[T`3x^2-8x-3=0`,T`\Delta=(-8)^2-4\cdot3(-3)=100`,T`x=\frac{8\pm10}{6}`,T`x_1=-\frac13,\quad x_2=3`],
    T`Il discriminante è positivo, perciò ci sono due radici reali distinte. La formula risolutiva usa il numero opposto al coefficiente lineare e la radice quadrata del discriminante. Il denominatore vale il doppio di $3$.|The discriminant is positive, so there are two distinct real roots. The quadratic formula uses the negative of the linear coefficient and the square root of the discriminant. The denominator is twice $3$.|El discriminante es positivo, por lo que hay dos raíces reales distintas. La fórmula general utiliza el opuesto del coeficiente lineal y la raíz cuadrada del discriminante. El denominador es el doble de $3$.`);
  const dist=T`Determinare i valori reali di $k$ per cui ci sono due radici reali distinte.|Find the real values of $k$ for which there are two distinct real roots.|Hallar los valores reales de $k$ para los que hay dos raíces reales distintas.`;
  guida(dist,[T`x^2+6x+2k-1=0`,T`\Delta=36-4(2k-1)=40-8k`,T`40-8k>0\iff k<5`],
    T`Il coefficiente di secondo grado vale uno per ogni parametro. Si richiede quindi un discriminante strettamente positivo. Per $k=5$ l’equazione ha una radice doppia, perciò l’estremo è escluso.|The quadratic coefficient is one for every parameter value. The discriminant must therefore be strictly positive. At $k=5$ there is a double root, so the endpoint is excluded.|El coeficiente cuadrático vale uno para cualquier parámetro. Por tanto, el discriminante debe ser estrictamente positivo. Para $k=5$ hay una raíz doble, por lo que se excluye el extremo.`);
  gruppo(solve);
  sei(1,(a,b)=>[T`${a}x^2+${a*b}x=0`,set(-b,0)]);
  gruppo('Calcolare il discriminante e determinare il numero di soluzioni reali distinte.|Compute the discriminant and the number of distinct real solutions.|Calcular el discriminante y el número de soluciones reales distintas.');
  sei(2,(a,b,i)=>{const k=(i%3-1)*b;return [P(a*a+k,-2*a,1)+'=0',T`\Delta=${-4*k},\quad N=${1-Math.sign(k)}`]});
  gruppo(T`Date la somma $s$ e il prodotto $p$ delle radici, ricostruire il polinomio monico di secondo grado.|Given the sum $s$ and product $p$ of the roots, recover the monic quadratic polynomial.|Dadas la suma $s$ y el producto $p$ de las raíces, reconstruir el polinomio mónico de segundo grado.`);
  sei(2,(a,b)=>[T`s=${a-b},\quad p=${-a*b}`,P(-a*b,b-a,1)]);
  gruppo(dist);
  sei(3,(a,b)=>[T`x^2-2kx+${a+b}k-${a*b}=0`,outside(Math.min(a,b),Math.max(a,b))]);

  parte('sostituzione','Fattorizzazioni e cambi di variabile|Factoring and substitution|Factorización y cambio de variable',['legge-di-annullamento','grado-superiore','biquadratiche']);
  guida(solve,[T`x^3-4x^2-9x+36=0`,T`x^2(x-4)-9(x-4)=0`,T`(x-4)(x-3)(x+3)=0`,T`x\in\{-3,3,4\}`],
    T`Dopo il raccoglimento parziale compare il fattore comune $x-4$. Il secondo fattore è una differenza di quadrati. Il prodotto si annulla quando almeno uno dei tre fattori lineari è nullo.|Grouping reveals the common factor $x-4$. The other factor is a difference of squares. The product vanishes when at least one of the three linear factors is zero.|La agrupación deja el factor común $x-4$. El otro factor es una diferencia de cuadrados. El producto se anula cuando al menos uno de los tres factores lineales es cero.`);
  guida(solve,[T`x^4-7x^2-18=0`,T`t=x^2\ge0,\quad t^2-7t-18=0`,T`(t-9)(t+2)=0`,T`t=9\implies x=\pm3`],
    T`La sostituzione trasforma l’equazione in una quadratica con radici $9$ e $-2$. Poiché il quadrato di un numero reale è non negativo, solo $9$ è ammissibile. Entrambi i numeri opposti con quadrato $9$ sono soluzioni.|Substitution yields a quadratic with roots $9$ and $-2$. Since a real square is nonnegative, only $9$ is admissible. Both opposite numbers whose square is $9$ are solutions.|La sustitución da una ecuación cuadrática con raíces $9$ y $-2$. Como un cuadrado real es no negativo, solo se admite $9$. Los dos números opuestos cuyo cuadrado es $9$ son soluciones.`);
  gruppo(solve);
  sei(1,(a,b)=>[T`x^2(x+${a})(x-${b})=0`,set(-a,0,b)]);
  sei(2,(a,b)=>[P(a*b*b,-b*b,-a,1)+'=0',set(...[-b,b,a].sort((x,y)=>x-y))]);
  gruppo('Risolvere con una sostituzione reale.|Solve using a real substitution.|Resolver mediante una sustitución real.');
  sei(2,(a,b)=>[P(-a*a*b,0,b-a*a,0,1)+'=0',set(-a,a)]);
  sei(3,(a,b)=>[P(-((a*b)**3),0,0,b**3-a**3,0,0,1)+'=0',set(-b,a)]);

  parte('parabole','Segno del trinomio|Sign of a quadratic|Signo del trinomio',['segno-della-parabola','discriminante']);
  guida(solve,[T`-x^2+5x+14\ge0`,T`x^2-5x-14\le0`,T`(x+2)(x-7)\le0`,T`x\in[-2,7]`],
    T`La moltiplicazione per $-1$ cambia il verso. Il trinomio ottenuto ha coefficiente direttore positivo ed è negativo tra le due radici. L’uguaglianza ammette anche entrambi gli estremi.|Multiplying by $-1$ reverses the inequality. The new quadratic has positive leading coefficient and is negative between the roots. Equality includes both endpoints.|Al multiplicar por $-1$ se invierte el sentido. El trinomio obtenido tiene coeficiente principal positivo y es negativo entre las raíces. La igualdad admite ambos extremos.`);
  guida(solve,[T`9x^2+12x+4>0`,T`(3x+2)^2>0`,T`3x+2\ne0`,T`x\in\mathbb R\setminus\left\{-\frac23\right\}`],
    T`Il trinomio è un quadrato. È quindi positivo in tutti i punti in cui la base è diversa da zero. La radice doppia è l’unico punto escluso perché la disuguaglianza è stretta.|The quadratic is a square. It is positive wherever the base is nonzero. The double root is the only excluded point because the inequality is strict.|El trinomio es un cuadrado. Por tanto, es positivo donde la base es distinta de cero. La raíz doble es el único punto excluido porque la desigualdad es estricta.`);
  gruppo(solve);
  sei(1,(a,b)=>[P(-a*b,b-a,1)+T`\le0`,T`[-${b},${a}]`]);
  sei(2,(a,b)=>[P(a*b,a-b,-1)+'<0',outside(-b,a)]);
  sei(2,(a,b,i)=>[P(b*b,-2*a*b,a*a)+(i%2?T`\le0`:'>0'),i%2?set(q(b,a)):except(q(b,a))]);
  gruppo(T`Trovare i valori reali di $k$ per cui la disequazione è vera per ogni $x$ reale.|Find the real values of $k$ for which the inequality holds for all real $x$.|Hallar los valores reales de $k$ para los que la inecuación se cumple para todo $x$ real.`);
  sei(3,(a,b)=>[T`x^2+${2*a}x+${b}k>0`,T`k>${q(a*a,b)}`]);

  parte('segni','Segno e molteplicità|Signs and multiplicities|Signos y multiplicidades',['tabella-dei-segni','segno-e-molteplicita']);
  guida(solve,[T`(x+2)^2(x-4)\ge0`,T`x\ne -2\implies(x+2)^2>0`,T`x-4\ge0\iff x\ge4`,T`x=-2\implies 0\ge0`,T`x\in\{-2\}\cup[4,+\infty)`],
    T`Fuori dalla radice doppia il segno è quello di $x-4$. Nella radice doppia il prodotto vale zero, quindi $-2$ è una soluzione isolata.|Away from the double root the sign is that of $x-4$. At the double root the product is zero, so $-2$ is an isolated solution.|Fuera de la raíz doble el signo es el de $x-4$. En la raíz doble el producto vale cero, por lo que $-2$ es una solución aislada.`);
  guida(solve,[T`x^4-20x^2+64<0`,T`(x^2-4)(x^2-16)<0`,T`4<x^2<16\iff 2<|x|<4`,T`x\in(-4,-2)\cup(2,4)`],
    T`Il prodotto è negativo quando i due fattori hanno segni opposti. Poiché il primo è sempre maggiore del secondo, il primo deve essere positivo e il secondo negativo. I due intervalli sono simmetrici rispetto all’origine.|The product is negative when the factors have opposite signs. Since the first factor is always larger, it must be positive and the second negative. The two intervals are symmetric about the origin.|El producto es negativo cuando los factores tienen signos opuestos. Como el primero siempre es mayor, debe ser positivo y el segundo negativo. Los dos intervalos son simétricos respecto del origen.`);
  gruppo(solve);
  sei(1,(a,b)=>[T`(x+${a})(x^2+${b})>0`,lower(-a)]);
  sei(2,(a,b)=>[T`(x+${a})^2(x-${b})>0`,lower(b)]);
  sei(2,(a,b)=>[T`(x+${a})^3(x-${b})^2\le0`,union(upper(-a,true),set(b))]);
  sei(3,(a,b)=>[P(a*a*(b+8)**2,0,-a*a-(b+8)**2,0,1)+T`\ge0`,T`(-\infty,-${b+8}]\cup[-${a},${a}]\cup[${b+8},+\infty)`]);

  parte('equazioni-fratte','Equazioni fratte e valori esclusi|Rational equations and excluded values|Ecuaciones racionales y valores excluidos',['condizioni-di-esistenza','equazioni-fratte','annullamento-di-una-frazione']);
  const fr=T`Indicare il dominio $D$ e l’insieme delle soluzioni reali $S$.|State the domain $D$ and the real solution set $S$.|Indicar el dominio $D$ y el conjunto de soluciones reales $S$.`;
  guida(fr,[T`\frac{x^2-x-12}{x-4}=0`,T`D=\mathbb R\setminus\{4\}`,T`x^2-x-12=(x-4)(x+3)`,T`x+3=0\implies S=\{-3\}`],
    T`Una frazione è nulla se il numeratore è zero e il denominatore è diverso da zero. La radice $4$ annulla anche il denominatore. Resta quindi solo $-3$.|A fraction vanishes if its numerator is zero and its denominator is nonzero. The root $4$ also makes the denominator zero. This leaves only $-3$.|Una fracción se anula si su numerador es cero y su denominador es distinto de cero. La raíz $4$ también anula el denominador. Por tanto, solo queda $-3$.`);
  guida(fr,[T`\frac{3}{x+1}+\frac2{x-2}=\frac1{x^2-x-2}`,T`D=\mathbb R\setminus\{-1,2\}`,T`3(x-2)+2(x+1)=1`,T`5x-4=1\implies S=\{1\}`],
    T`Il denominatore comune è $(x+1)(x-2)$. Nel dominio è diverso da zero, quindi la moltiplicazione per tale prodotto dà un’equazione equivalente. La soluzione $1$ appartiene al dominio.|The common denominator is $(x+1)(x-2)$. It is nonzero on the domain, so multiplying by this product gives an equivalent equation. The solution $1$ is in the domain.|El denominador común es $(x+1)(x-2)$. En el dominio es distinto de cero, por lo que multiplicar por ese producto da una ecuación equivalente. La solución $1$ pertenece al dominio.`);
  const ds=(a,s)=>T`D=${except(a)},\quad S=${s}`;
  gruppo(fr);
  sei(1,(a,b)=>[T`\frac{x-${a}}{x+${b}}=0`,ds(-b,set(a))]);
  sei(2,(a,b)=>[T`\frac{${P(-a*b,b-a,1)}}{x+${b}}=0`,ds(-b,set(a))]);
  sei(2,(a,b,i)=>[T`\frac{x^2-${a*a}}{x-${a}}=x+${i%2?a:b}`,ds(a,i%2?except(a):empty)]);
  gruppo(solve);
  sei(3,(a,b)=>[T`\frac{${a}}{x-1}-\frac{${b}}{x+1}=\frac{${a+b+a*(a-b)}}{x^2-1}`,set(a)]);

  parte('disequazioni-fratte','Segno di un quoziente|Sign of a quotient|Signo de un cociente',['disequazioni-fratte','segno-del-quoziente','condizioni-di-esistenza']);
  guida(solve,[T`\frac{x+4}{x-2}<0`,T`x\ne2,\quad x+4=0\iff x=-4`,T`\begin{cases}x+4>0\\ x-2<0\end{cases}\iff -4<x<2`,T`x\in(-4,2)`],
    T`Il quoziente è negativo se i segni sono opposti. Poiché il numeratore supera il denominatore di $6$, può essere negativo solo il denominatore. Entrambi gli estremi sono esclusi.|The quotient is negative when the signs differ. Since the numerator exceeds the denominator by $6$, only the denominator can be negative in that case. Both endpoints are excluded.|El cociente es negativo si los signos son opuestos. Como el numerador supera al denominador en $6$, solo el denominador puede ser negativo en ese caso. Ambos extremos quedan excluidos.`);
  guida(solve,[T`\frac{x+3}{x-5}\ge 2`,T`x\ne5,\quad \frac{x+3-2(x-5)}{x-5}\ge0`,T`\frac{13-x}{x-5}\ge0`,T`x\in(5,13]`],
    T`Si sottrae $2$ e si riduce a denominatore comune perché il segno di $x-5$ dipende da $x$. I due fattori sono positivi tra $5$ e $13$. Si include solo lo zero del numeratore.|Subtract $2$ and use a common denominator because the sign of $x-5$ depends on $x$. Both factors are positive between $5$ and $13$. Only the zero of the numerator is included.|Se resta $2$ y se reduce a denominador común porque el signo de $x-5$ depende de $x$. Ambos factores son positivos entre $5$ y $13$. Solo se incluye el cero del numerador.`);
  gruppo(solve);
  sei(1,(a,b)=>[T`\frac{x-${a}}{x+${b}}\le0`,T`(-${b},${a}]`]);
  sei(2,(a,b)=>[T`\frac{(x+${a})^2}{x-${b}}\ge0`,union(set(-a),lower(b))]);
  sei(2,(a,b)=>[T`\frac{x^2-${a*a}}{x-${a}}\le ${a+a+b}`,T`(-\infty,${a})\cup(${a},${a+b}]`]);
  sei(3,(a,b)=>[T`\frac1{x-${a}}<\frac1{x+${b}}`,T`(-${b},${a})`]);

  parte('intersezioni','Sistemi e intersezioni|Systems and intersections|Sistemas e intersecciones',['sistemi-di-disequazioni','tabella-dei-segni','segno-del-quoziente']);
  const sistema=(a,b)=>T`\begin{cases}${a}\\ ${b}\end{cases}`;
  guida(solve,[sistema(T`x^2-16\le0`,T`3x+6>0`),T`-4\le x\le4,\quad x>-2`,T`[-4,4]\cap(-2,+\infty)=(-2,4]`],
    T`La prima condizione limita $x$ all’intervallo chiuso fra le radici. La seconda esclude i numeri minori o uguali a $-2$. L’intersezione conserva l’estremo $4$.|The first condition restricts $x$ to the closed interval between the roots. The second excludes numbers less than or equal to $-2$. The intersection keeps the endpoint $4$.|La primera condición restringe $x$ al intervalo cerrado entre las raíces. La segunda excluye los números menores o iguales a $-2$. La intersección conserva el extremo $4$.`);
  guida(solve,[sistema(T`\frac{x-2}{x+3}\ge0`,T`x^2<25`),T`S_1=(-\infty,-3)\cup[2,+\infty)`,T`S_2=(-5,5)`,T`S_1\cap S_2=(-5,-3)\cup[2,5)`],
    T`La frazione è non negativa all’esterno dei due punti critici. Lo zero del denominatore è escluso, quello del numeratore è incluso. Intersecando ciascuna semiretta con il secondo intervallo si ottengono due intervalli limitati.|The fraction is nonnegative outside the two critical points. The denominator’s zero is excluded and the numerator’s zero is included. Intersecting each half-line with the second interval gives two bounded intervals.|La fracción es no negativa fuera de los dos puntos críticos. Se excluye el cero del denominador y se incluye el del numerador. Al intersectar cada semirrecta con el segundo intervalo se obtienen dos intervalos acotados.`);
  gruppo(solve);
  sei(1,(a,b)=>[sistema(T`2x+${2*a}>0`,T`${b}-x\ge0`),T`(-${a},${b}]`]);
  sei(2,(a,b)=>[sistema(T`x^2\le ${a*a}`,T`x\ge ${b}`),a<b?empty:T`[${b},${a}]`]);
  sei(2,(a,b)=>[sistema(T`x^2\ge ${a*a}`,T`x^2\le ${(a+b)**2}`),T`[-${a+b},-${a}]\cup[${a},${a+b}]`]);
  sei(3,(a,b)=>[sistema(T`\frac{x+${b}}{x-${a}}>0`,T`${P(-((a+b)**2),0,1)}\le0`),T`[-${a+b},-${b})\cup(${a},${a+b}]`]);
}
