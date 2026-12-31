export default function ({parte,gruppo,es,guida}) {
  const T=String.raw;
  const sei=(livello,f)=>[[2,7],[3,4],[4,9],[5,3],[6,5],[7,6]].forEach(([a,b],i)=>es(livello,...f(a,b,i)));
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
  const inter=(l,h,chiuso=false)=>chiuso?T`[${l},${h}]`:T`(${l},${h})`;
  parte('distanze','Distanze, segni e radici quadrate|Distances, signs and square roots|Distancias, signos y raíces cuadradas',['definizione-valore-assoluto','modulo-come-distanza','radice-del-quadrato','valore-assoluto-quoziente']);
  const sempl='Scrivere senza valori assoluti né radicali, nelle condizioni indicate.|Remove absolute values and radicals under the stated conditions.|Escribir sin valores absolutos ni radicales en las condiciones indicadas.';
  guida(sempl,[T`\sqrt{(2x-11)^2},\qquad x\le 5`,T`2x-11\le 10-11=-1`,T`\sqrt{(2x-11)^2}=|2x-11|`,T`=-(2x-11)=11-2x`],
    T`La radice quadrata principale è non negativa, quindi la radice del quadrato coincide con il valore assoluto. Nell’intervallo assegnato la base è negativa, perciò se ne prende l’opposto.|The principal square root is nonnegative, so the square root of the square equals the absolute value. On the given interval the base is negative, so we take its opposite.|La raíz cuadrada principal es no negativa, por lo que la raíz del cuadrado coincide con el valor absoluto. En el intervalo dado la base es negativa, así que se toma su opuesto.`);
  guida(sempl,[T`\left|\frac{x-4}{x+2}\right|,\qquad -2<x<4`,T`x-4<0,\qquad x+2>0`,T`\frac{|x-4|}{|x+2|}=\frac{4-x}{x+2}`],
    T`Il denominatore è positivo e quindi diverso da zero. Si applica la proprietà del modulo di un quoziente. Solo il numeratore cambia segno perché è negativo nell’intervallo dato.|The denominator is positive and hence nonzero. We use the absolute value rule for quotients. Only the numerator changes sign because it is negative throughout the interval.|El denominador es positivo y por tanto distinto de cero. Se aplica la propiedad del valor absoluto de un cociente. Solo cambia de signo el numerador porque es negativo en el intervalo dado.`);
  gruppo('Calcolare la distanza tra i due punti della retta reale.|Find the distance between the two points on the real line.|Calcular la distancia entre los dos puntos de la recta real.');
  sei(1,(a,b)=>[T`A=-${a},\qquad B=\frac{${b}}{2}`,q(2*a+b,2)]);
  gruppo(sempl);
  sei(1,(a,b)=>[T`\sqrt{(${a}x-${b})^2},\quad x\le0`,P(b,-a)]);
  sei(2,(a,b)=>[T`|x+${a}|-|x-${b}|,\quad -${a}<x<${b}`,P(a-b,2)]);
  sei(3,(a,b)=>[T`\sqrt{\frac{(x+${a})^2}{(x-${b})^2}},\quad x<-${a}`,T`\frac{x+${a}}{x-${b}}`]);

  parte('livelli','Una distanza assegnata|A prescribed distance|Una distancia dada',['equazioni-con-modulo','modulo-come-distanza']);
  guida(solve,[T`|4x+3|=9`,T`4x+3=9\quad\lor\quad 4x+3=-9`,T`4x=6\quad\lor\quad4x=-12`,T`x\in\left\{-3,\frac32\right\}`],
    T`La distanza da zero vale $9$ per due numeri opposti. Si risolvono quindi due equazioni lineari, sottraendo $3$ e dividendo per $4$ in ciascun caso.|Two opposite numbers are at distance $9$ from zero. We therefore solve two linear equations, subtracting $3$ and dividing by $4$ in each case.|Dos números opuestos distan $9$ de cero. Por tanto, se resuelven dos ecuaciones lineales restando $3$ y dividiendo entre $4$ en cada caso.`);
  guida(solve,[T`|x^2-6|=10`,T`x^2-6=10\quad\lor\quad x^2-6=-10`,T`x^2=16\quad\lor\quad x^2=-4`,T`x\in\{-4,4\}`],
    T`Il primo caso dà due radici opposte. Nel secondo si richiede che un quadrato reale sia negativo, condizione impossibile. Restano quindi le due radici del primo caso.|The first case gives two opposite roots. The second would require a negative real square, which is impossible. Thus only the two roots from the first case remain.|El primer caso da dos raíces opuestas. El segundo exigiría que un cuadrado real fuera negativo, lo cual es imposible. Por tanto, quedan las dos raíces del primer caso.`);
  gruppo(solve);
  sei(1,(a,b)=>[T`|x+${a}|=${b}`,set(-a-b,b-a)]);
  sei(1,(a,b,i)=>[T`|${a}x+${b}|=${i%2?-a:0}`,i%2?empty:set(q(-b,a))]);
  sei(2,(a,b)=>[T`|${a}x-${a*b}|=${a+1}`,set(q(a*b-a-1,a),q(a*b+a+1,a))]);
  gruppo(T`Trovare i valori reali di $k$ per cui si hanno quattro soluzioni reali distinte.|Find the real values of $k$ giving four distinct real solutions.|Hallar los valores reales de $k$ para los que hay cuatro soluciones reales distintas.`);
  sei(3,(a,b)=>[T`|x^2-${a*a}|=k+${b}`,T`-${b}<k<${a*a-b}`]);

  parte('moduli-uguali','Equazioni fra due moduli|Equations with two absolute values|Ecuaciones entre dos valores absolutos',['equazione-due-moduli','modulo-come-distanza']);
  guida(solve,[T`|x+6|=|x-4|`,T`x+6=x-4\implies6=-4`,T`x+6=-x+4\implies2x=-2`,T`x=-1`],
    T`I due argomenti possono essere uguali oppure opposti. Il primo caso è impossibile. Nel secondo si trova il punto medio tra $-6$ e $4$, che ha la stessa distanza da entrambi.|The two arguments may be equal or opposite. The first case is impossible. The second gives the midpoint between $-6$ and $4$, which is equidistant from both.|Los argumentos pueden ser iguales u opuestos. El primer caso es imposible. En el segundo se obtiene el punto medio entre $-6$ y $4$, equidistante de ambos.`);
  guida(solve,[T`|x^2-4|=|3x|`,T`x^2-3x-4=0\quad\lor\quad x^2+3x-4=0`,T`(x-4)(x+1)=0`,T`\lor\quad (x+4)(x-1)=0`,T`x\in\{-4,-1,1,4\}`],
    T`Confrontando il primo argomento con il secondo e con il suo opposto si ottengono due quadratiche. Basta che una delle due sia soddisfatta, quindi si prende l’unione delle radici.|Equating the first argument to the second and then to its opposite gives two quadratics. Either equation suffices, so we take the union of their roots.|Al igualar el primer argumento al segundo y luego a su opuesto se obtienen dos ecuaciones cuadráticas. Basta que se cumpla una de ellas, por lo que se toma la unión de las raíces.`);
  gruppo(solve);
  sei(1,(a,b)=>[T`|x+${a}|=|x-${b}|`,set(q(b-a,2))]);
  sei(2,(a,b)=>[T`|2x+${a}|=|x-${b}|`,set(-a-b,q(b-a,3))]);
  sei(2,(a,b)=>[T`|x(x+${a})|=|${b}x|`,set(-a-b,0,b-a)]);
  sei(3,(a,b)=>[T`|x^2-${a*b}|=|${Math.abs(b-a)===1?'':Math.abs(b-a)}x|`,set(...[-a,-b,a,b].sort((x,y)=>x-y))]);

  parte('secondo-membro','Equazioni con secondo membro variabile|Equations with a variable right-hand side|Ecuaciones con segundo miembro variable',['equazione-modulo-uguale-espressione']);
  guida(solve,[T`|x+7|=3x-1`,T`3x-1\ge0\iff x\ge\frac13`,T`x+7=3x-1\implies x=4`,T`-x-7=3x-1\implies x=-\frac32`,T`S=\{4\}`],
    T`Il secondo membro deve essere non negativo perché è uguale a un modulo. Fra i due candidati solo $4$ soddisfa questa condizione. Sostituendolo, entrambi i membri valgono $11$.|The right-hand side must be nonnegative because it equals an absolute value. Only $4$ satisfies this condition. Substituting it gives $11$ on both sides.|El segundo miembro debe ser no negativo porque es igual a un valor absoluto. Solo $4$ satisface esta condición. Al sustituirlo, ambos miembros valen $11$.`);
  guida(solve,[T`|x^2-9|=2x+6`,T`2x+6\ge0\iff x\ge-3`,T`x^2-2x-15=(x-5)(x+3)`,T`x^2+2x-3=(x-1)(x+3)`,T`S=\{-3,1,5\}`],
    T`Il confronto dell’argomento con $2x+6$ e con il suo opposto dà i due trinomi da annullare. Tutte le radici rispettano il vincolo. Il valore $-3$ compare in entrambi i casi e si conta una sola volta.|Equating the argument to $2x+6$ and its opposite gives the two quadratics to set equal to zero. All roots satisfy the restriction. The value $-3$ appears in both cases and is counted once.|Al igualar el argumento a $2x+6$ y a su opuesto se obtienen los dos trinomios que se deben anular. Todas las raíces cumplen la condición. El valor $-3$ aparece en ambos casos y se cuenta una sola vez.`);
  gruppo(solve);
  sei(1,(a,b)=>[T`|x-${a}|=x+${b}`,set(q(a-b,2))]);
  sei(2,(a,b)=>[T`|x+${a}|=${b}x`,set(q(a,b-1))]);
  sei(2,(a,b)=>[T`|${a}x|=x+${b}`,set(q(-b,a+1),q(b,a-1))]);
  sei(3,(a,b)=>[T`|x^2-${a*a}|=${b}x+${a*b}`,set(...[-a,a-b,a+b].filter(z=>z>=-a))]);

  parte('intervalli','Distanze limitate superiormente|Upper bounds on distance|Cotas superiores de la distancia',['disequazioni-minore','modulo-come-distanza']);
  guida(solve,[T`|3x+5|<8`,T`-8<3x+5<8`,T`-13<3x<3`,T`-\frac{13}3<x<1`],
    T`La distanza dell’argomento da zero è minore di $8$ se l’argomento è compreso fra $-8$ e $8$. Si sottrae $5$ in tutti e tre i membri e si divide per il numero positivo $3$.|The argument is less than $8$ units from zero if it lies between $-8$ and $8$. Subtract $5$ from all three parts and divide by the positive number $3$.|El argumento dista menos de $8$ unidades de cero si está entre $-8$ y $8$. Se resta $5$ a los tres miembros y se divide entre el número positivo $3$.`);
  guida(solve,[T`|x^2-13|\le12`,T`-12\le x^2-13\le12`,T`1\le x^2\le25`,T`1\le|x|\le5`,T`x\in[-5,-1]\cup[1,5]`],
    T`Sommando $13$ si ottengono due estremi non negativi. La radice quadrata conserva il verso e trasforma $x^2$ in $|x|$. Si prendono quindi sia i valori positivi ammessi sia i loro opposti.|Adding $13$ gives two nonnegative bounds. Taking square roots preserves the order and changes $x^2$ into $|x|$. We therefore include both the admissible positive values and their opposites.|Al sumar $13$ se obtienen dos extremos no negativos. La raíz cuadrada conserva el orden y transforma $x^2$ en $|x|$. Se incluyen así tanto los valores positivos admisibles como sus opuestos.`);
  gruppo(solve);
  sei(1,(a,b)=>[T`|x+${a}|<${b}`,inter(-a-b,b-a)]);
  sei(2,(a,b)=>[T`|${b}-${a}x|\le ${a+b}`,inter(-1,q(a+2*b,a),true)]);
  sei(2,(a,b,i)=>[T`|x-${a}|+${b}${i%2?'<' :T`\le `}${b}`,i%2?empty:set(a)]);
  sei(3,(a,b)=>[T`|2x^2-${a*a+b*b}|\le ${Math.abs(b*b-a*a)}`,union(inter(-Math.max(a,b),-Math.min(a,b),true),inter(Math.min(a,b),Math.max(a,b),true))]);

  parte('semirette','Distanze limitate inferiormente|Lower bounds on distance|Cotas inferiores de la distancia',['disequazioni-maggiore','modulo-come-distanza']);
  guida(solve,[T`|5-2x|\ge9`,T`5-2x\ge9\quad\lor\quad5-2x\le-9`,T`-2x\ge4\quad\lor\quad-2x\le-14`,T`x\le-2\quad\lor\quad x\ge7`],
    T`L’argomento deve distare almeno $9$ da zero. Si considerano i due lati dell’origine. Dividendo per $-2$ si inverte il verso di entrambe le disequazioni e si uniscono le semirette.|The argument must be at least $9$ units from zero. Consider both sides of the origin. Dividing by $-2$ reverses both inequalities, and the solution is the union of the two half-lines.|El argumento debe distar al menos $9$ unidades de cero. Se consideran ambos lados del origen. Al dividir entre $-2$ se invierte el sentido de las dos desigualdades y se unen las semirrectas.`);
  guida(solve,[T`|x^2-17|>8`,T`x^2>25\quad\lor\quad x^2<9`,T`|x|>5\quad\lor\quad |x|<3`,T`(-\infty,-5)\cup(-3,3)\cup(5,+\infty)`],
    T`Il primo caso produce due semirette esterne, il secondo un intervallo centrato in zero. La disuguaglianza è stretta, quindi i quattro estremi finiti sono esclusi.|The first case gives two outer half-lines and the second an interval centered at zero. The inequality is strict, so all four finite endpoints are excluded.|El primer caso da dos semirrectas exteriores y el segundo un intervalo centrado en cero. La desigualdad es estricta, por lo que se excluyen los cuatro extremos finitos.`);
  gruppo(solve);
  sei(1,(a,b)=>[T`|x-${a}|\ge ${b}`,outside(a-b,a+b,true)]);
  sei(1,(a,b,i)=>[T`|${a}x-${b}|>${i%2?-b:0}`,i%2?all:except(q(b,a))]);
  sei(2,(a,b)=>[T`|${a}x+${b}|>${2*b}`,outside(q(-3*b,a),q(b,a))]);
  sei(3,(a,b)=>[T`|2x^2-${a*a+b*b}|>${Math.abs(b*b-a*a)}`,union(union(upper(-Math.max(a,b)),inter(-Math.min(a,b),Math.min(a,b))),lower(Math.max(a,b)))]);

  parte('confronti','Confronti con espressioni variabili|Comparisons with variable expressions|Comparaciones con expresiones variables',['disequazione-modulo-espressione','equazione-due-moduli']);
  guida(solve,[T`|2x-7|<x+2`,T`\begin{cases}2x-7<x+2\\2x-7>-x-2\end{cases}`,T`\begin{cases}x<9\\3x>5\end{cases}`,T`\frac53<x<9`],
    T`L’argomento deve essere minore del secondo membro e maggiore del suo opposto. Le condizioni valgono insieme, quindi si intersecano le due semirette. Nell’intersezione il secondo membro è positivo.|The argument must be less than the right-hand side and greater than its opposite. Both conditions must hold, so the two half-lines are intersected. The right-hand side is positive on the intersection.|El argumento debe ser menor que el segundo miembro y mayor que su opuesto. Las dos condiciones deben cumplirse a la vez, por lo que se intersecan las semirrectas. En la intersección el segundo miembro es positivo.`);
  guida(solve,[T`|3x-2|\ge |x+6|`,T`(3x-2)^2-(x+6)^2\ge0`,T`(2x-8)(4x+4)\ge0`,T`x\in(-\infty,-1]\cup[4,+\infty)`],
    T`Entrambi i membri sono non negativi, quindi il confronto dei quadrati è equivalente. La differenza si scompone nel prodotto di due fattori lineari. Il prodotto è non negativo all’esterno delle radici e nelle radici stesse.|Both sides are nonnegative, so comparing their squares is equivalent. The difference factors into two linear factors. Their product is nonnegative outside the roots and at the roots themselves.|Ambos miembros son no negativos, por lo que es equivalente comparar sus cuadrados. La diferencia se descompone en dos factores lineales. El producto es no negativo fuera de las raíces y en las propias raíces.`);
  gruppo(solve);
  sei(1,(a,b)=>[T`|x-${a}|<x+${b}`,lower(q(a-b,2))]);
  sei(2,(a,b)=>[T`|${a}x|\le x+${b}`,inter(q(-b,a+1),q(b,a-1),true)]);
  sei(2,(a,b)=>[T`|x+${a}|>${b}x`,upper(q(a,b-1))]);
  sei(3,(a,b)=>[T`|2x+${a}|\ge|x-${b}|`,outside(-a-b,q(b-a,3),true)]);

  parte('zone','Somme di distanze e studio per intervalli|Sums of distances and interval analysis|Sumas de distancias y estudio por intervalos',['due-valori-assoluti','disuguaglianza-triangolare','disequazioni-maggiore']);
  guida(solve,[T`|x+5|+|x-2|=7`,T`x<-5:\quad -2x-3>7`,T`-5\le x\le2:\quad x+5+2-x=7`,T`x>2:\quad 2x+3>7`,T`S=[-5,2]`],
    T`I punti $-5$ e $2$ distano $7$. Fra questi punti la somma delle distanze è costante e coincide con la distanza fra gli estremi. Fuori dal segmento si aggiunge il doppio della distanza dall’estremo più vicino.|The points $-5$ and $2$ are $7$ units apart. Between them the sum of distances is constant and equals the distance between the endpoints. Outside the segment twice the distance to the nearer endpoint is added.|Los puntos $-5$ y $2$ distan $7$ unidades. Entre ellos la suma de las distancias es constante e igual a la distancia entre los extremos. Fuera del segmento se añade el doble de la distancia al extremo más cercano.`);
  guida(solve,[T`\big||x-2|-4\big|=3`,T`t=|x-2|\ge0,\quad |t-4|=3`,T`t=1\quad\lor\quad t=7`,T`x=2\pm1\quad\lor\quad x=2\pm7`,T`S=\{-5,1,3,9\}`],
    T`Si sceglie come incognita ausiliaria il modulo interno. Entrambi i valori trovati sono positivi, quindi ciascuno individua due punti equidistanti da $2$.|Choose the inner absolute value as the auxiliary unknown. Both resulting values are positive, so each gives two points equidistant from $2$.|Se elige como incógnita auxiliar el valor absoluto interior. Ambos valores obtenidos son positivos, por lo que cada uno determina dos puntos equidistantes de $2$.`);
  gruppo(solve);
  sei(1,(a,b)=>[T`|x+${a}|+|x-${b}|=${a+b}`,inter(-a,b,true)]);
  sei(2,(a,b)=>[T`|x+${a}|+|x-${b}|\le ${a+3*b}`,inter(-a-b,2*b,true)]);
  sei(2,(a,b)=>[T`\big||x|-${a+b}\big|=${b}`,set(-a-2*b,-a,a,a+2*b)]);
  sei(3,(a,b)=>[T`\frac{|x|-${a+b}}{x-${a}}\le0`,union(upper(-a-b,true),T`(${a},${a+b}]`)]);
}
