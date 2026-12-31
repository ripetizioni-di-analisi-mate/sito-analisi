// Intervalli reali. I candidati ottenuti elevando al quadrato rispettano le condizioni di segno.
export default function ({parte,gruppo,es,guida}) {
  const T=String.raw
  const sei=(liv,f)=>[2,3,4,5,6,7].forEach((a,i)=>es(liv,...f(a,[3,5,2,6,7,4][i],i)))
  const sol=(...s)=>T`\{${s.join(',')}\}`
  const pos=(n,chiuso=false)=>T`${chiuso?'[':'('}${n},+\infty)`
  const neg=(n,chiuso=false)=>T`(-\infty,${n}${chiuso?']':')'}`
  const vuoto=T`\varnothing`
  const eq='Risolvere l’equazione in campo reale.|Solve the equation over the reals.|Resolver la ecuación en los reales.'
  const neq='Risolvere la disequazione in campo reale.|Solve the inequality over the reals.|Resolver la inecuación en los reales.'
  const dominio='Determinare il dominio reale dell’espressione.|Find the real domain of the expression.|Determinar el dominio real de la expresión.'
  const cambio=T`Risolvere ponendo $t=\sqrt x$.|Solve by setting $t=\sqrt x$.|Resolver mediante el cambio $t=\sqrt x$.`
  const param=T`Determinare per quali valori reali di $k$ l’equazione ammette almeno una soluzione reale.|Find the real values of $k$ for which the equation has at least one real solution.|Hallar los valores reales de $k$ para los que la ecuación admite al menos una solución real.`

  parte('domini','Intersezione delle condizioni di esistenza|Intersecting domain restrictions|Intersección de las condiciones de existencia',['condizioni-di-esistenza'])
  guida(dominio,[T`\sqrt{2x+6}+\frac1{\sqrt{5-x}}`,T`\begin{cases}2x+6\ge0\\5-x>0\end{cases}`,T`\begin{cases}x\ge-3\\x<5\end{cases}`,T`D=[-3,5)`],
    'La prima radice ammette anche il valore zero. Per la seconda il vincolo è stretto perché la radice compare al denominatore. Le due condizioni devono valere contemporaneamente.|The first square root may be zero. The second requires a strict inequality because it appears in the denominator. Both conditions must hold simultaneously.|La primera raíz puede valer cero. Para la segunda se exige una desigualdad estricta porque aparece en el denominador. Ambas condiciones deben cumplirse a la vez.')
  guida(dominio,[T`\frac1{\sqrt{x^2-9}-4}`,T`x^2-9\ge0\iff |x|\ge3`,T`\sqrt{x^2-9}=4\iff x^2=25`,T`D=\big((-\infty,-3]\cup[3,+\infty)\big)\setminus\{-5,5\}`],
    'La radice esiste sulle due semirette esterne. Da queste si eliminano i punti che annullano l’intero denominatore. Gli estremi delle semirette sono ammessi perché in essi il denominatore vale $-4$.|The square root exists on the two outer half-lines. We remove the points where the whole denominator vanishes. The endpoints are allowed since the denominator there equals $-4$.|La raíz existe en las dos semirrectas exteriores. Se quitan los puntos que anulan todo el denominador. Se admiten los extremos porque en ellos el denominador vale $-4$.')
  gruppo(dominio)
  sei(1,(a,b)=>[T`\sqrt{${a}x+${a*b}}+\sqrt[3]{x-${b}}`,pos(-b,true)])
  sei(2,(a,b)=>[T`\frac{\sqrt{${a}-x}}{\sqrt[4]{x+${b}}}`,T`(-${b},${a}]`])
  sei(2,(a,b)=>[T`\sqrt{\frac{x+${a}}{x-${b}}}`,T`${neg(-a,true)}\cup ${pos(b)}`])
  sei(3,(a,b)=>[T`\frac1{\sqrt{x+${a}}-\sqrt{${b}-x}}`,T`[-${a},${b}]\setminus\left\{${half(b-a)}\right\}`])
  function half(n){return n%2?T`${n<0?'-':''}\frac{${Math.abs(n)}}2`:String(n/2)}

  parte('equazioni','Una radice e un secondo membro lineare|A single radical and a linear right-hand side|Una raíz y un segundo miembro lineal',['equazione-radice-uguale','condizioni-di-esistenza'])
  guida(eq,[T`\sqrt{3x+10}=x`,T`\begin{cases}x\ge0\\x^2-3x-10=0\end{cases}`,T`(x-5)(x+2)=0`,T`x=5,\quad\sqrt{15+10}=5`],
    'La radice è non negativa, quindi si impone lo stesso segno al secondo membro. Il candidato negativo viola questa condizione. Sostituendo il candidato positivo si verifica l’uguaglianza iniziale.|The square root is nonnegative, so the right-hand side must be nonnegative as well. The negative candidate violates this condition. Substituting the positive candidate verifies the original equation.|La raíz es no negativa, por lo que se exige el mismo signo al segundo miembro. El candidato negativo incumple esta condición. Al sustituir el candidato positivo se verifica la igualdad inicial.')
  guida(eq,[T`\sqrt{9-4x}=3-2x`,T`x\le\frac32,\quad 9-4x=9-12x+4x^2`,T`4x(x-2)=0`,T`2>\frac32,\quad \sqrt9=3`,T`S=\{0\}`],
    'Il segno della funzione lineare limita i valori ammessi dall’alto. Fra le due radici del polinomio soltanto zero soddisfa il vincolo. In quel punto entrambi i membri valgono tre.|The sign of the linear function gives an upper bound on admissible values. Of the two polynomial roots only zero meets it. At that point both sides equal three.|El signo de la función lineal establece una cota superior para los valores admisibles. De las dos raíces del polinomio solo cero la cumple. En ese punto ambos miembros valen tres.')
  gruppo(eq)
  sei(1,(a,b,i)=>[T`\sqrt{${a}x+${b*b+a*b}}=${i%3===2?'-':''}${b}`,i%3===2?vuoto:sol(-b)])
  sei(2,(a,b)=>[T`\sqrt{${a}x+${b*(a+b)}}=x`,sol(a+b)])
  sei(2,(a,b)=>[T`\sqrt{${a+b}x-${a*b}}=x`,sol(Math.min(a,b),Math.max(a,b))])
  sei(3,(a,b)=>[T`\sqrt{(x-${a})^2+${b*b}}=${a+b}-x`,sol(a)])

  parte('due-radici','Equazioni con due radicali|Equations with two radicals|Ecuaciones con dos radicales',['equazione-due-radici','equazione-radice-uguale'])
  guida(eq,[T`\sqrt{x^2-4}=\sqrt{x+2}`,T`x\ge-2,\quad x^2-x-6=0`,T`(x+2)(x-3)=0`,T`x=-2\Rightarrow 0=0`,T`x=3\Rightarrow \sqrt5=\sqrt5`,T`S=\{-2,3\}`],
    'Le due radici coincidono quando i radicandi sono uguali e il loro valore comune è non negativo. È sufficiente imporre il segno del radicando lineare. Anche il valore che lo annulla è ammesso.|The square roots agree when their radicands are equal and the common value is nonnegative. It suffices to check the sign of the linear radicand. The value making it zero is also allowed.|Las raíces coinciden cuando los radicandos son iguales y su valor común es no negativo. Basta comprobar el signo del radicando lineal. También se admite el valor que lo anula.')
  guida(eq,[T`\sqrt{x+19}-\sqrt{x+3}=2`,T`x\ge-3,\quad\sqrt{x+19}=2+\sqrt{x+3}`,T`x+19=x+7+4\sqrt{x+3}`,T`\sqrt{x+3}=3\Rightarrow x=6`,T`\sqrt{25}-\sqrt9=2`],
    'Isolando la prima radice si ottengono due membri non negativi sul dominio. Nel quadrato della somma compare il doppio prodotto. Dopo la semplificazione resta una sola radice e si può elevare nuovamente al quadrato.|Isolating the first radical gives two nonnegative sides on the domain. Squaring the sum introduces twice the product. After cancellation one radical remains and we can square again.|Al aislar la primera raíz se obtienen dos miembros no negativos en el dominio. Al elevar la suma al cuadrado aparece el doble producto. Tras simplificar queda una sola raíz y se puede volver a elevar al cuadrado.')
  gruppo(eq)
  sei(1,(a,b)=>[T`\sqrt{x+${a}}=\sqrt{${a+2*b}-x}`,sol(b)])
  sei(2,(a,b)=>[T`\sqrt{x^2-${a*b}}=\sqrt{${Math.abs(a-b)===1?'':Math.abs(a-b)}x}`,sol(Math.max(a,b))])
  sei(2,(a,b)=>[T`\sqrt{x+${a*a+2*a*b}}-\sqrt x=${a}`,sol(b*b)])
  sei(3,(a,b)=>[T`\sqrt{x+${a}}+\sqrt{${a*a+b*b-a}-x}=${a+b}`,sol(Math.min(a*a,b*b)-a,Math.max(a*a,b*b)-a)])

  parte('minore','Maggiorazioni di una radice quadrata|Upper bounds for a square root|Cotas superiores de una raíz cuadrada',['quadrato-conserva-ordine','disequazione-radice-minore'])
  guida(neq,[T`\sqrt{x+12}<x`,T`\begin{cases}x+12\ge0\\x>0\\x^2-x-12>0\end{cases}`,T`(x+3)(x-4)>0\iff x<-3\ \lor\ x>4`,T`S=(4,+\infty)`],
    'Il secondo membro deve essere strettamente positivo perché supera una radice quadrata. Con questo vincolo il confronto tra i quadrati è equivalente a quello iniziale. La semiretta negativa va esclusa.|The right-hand side must be strictly positive because it exceeds a square root. With that restriction we can compare the squares equivalently. The negative half-line is excluded.|El segundo miembro debe ser estrictamente positivo porque supera una raíz cuadrada. Con esta restricción la comparación de los cuadrados es equivalente a la inicial. Se excluye la semirrecta negativa.')
  guida(neq,[T`\sqrt{9-x^2}\le x+3`,T`-3\le x\le3,\quad x+3\ge0`,T`9-x^2\le x^2+6x+9`,T`2x(x+3)\ge0\iff x\le-3\ \lor\ x\ge0`,T`S=\{-3\}\cup[0,3]`],
    'Il secondo membro è non negativo sull’intero dominio. Si può quindi elevare al quadrato. L’intersezione con il dominio conserva un punto isolato a sinistra, perché in quel punto entrambi i membri sono nulli.|The right-hand side is nonnegative throughout the domain, so we may square both sides. Intersecting with the domain retains an isolated point on the left because both sides vanish there.|El segundo miembro es no negativo en todo el dominio, por lo que se pueden elevar al cuadrado ambos miembros. La intersección con el dominio conserva un punto aislado a la izquierda porque allí se anulan ambos miembros.')
  gruppo(neq)
  sei(1,(a,b)=>[T`\sqrt{${a}-x}<${b}`,T`(${a-b*b},${a}]`])
  sei(2,(a,b)=>[T`\sqrt{x+${(a+4)*(a+5)}}\le x`,pos(a+5,true)])
  sei(2,(a,b)=>[T`\sqrt{${a*a}-x^2}<x+${a}`,T`(0,${a}]`])
  sei(3,(a,b)=>[T`\sqrt{${a+b}x-${a*b}}\le x`,T`\left[${q(a*b,a+b)},${Math.min(a,b)}\right]\cup ${pos(Math.max(a,b),true)}`])
  function q(a,b){let u=a,v=b;while(v)[u,v]=[v,u%v];return u===b?String(a/b):T`\frac{${a/u}}{${b/u}}`}


  parte('maggiore','Secondo membro di segno variabile|A right-hand side that changes sign|Segundo miembro de signo variable',['disequazione-radice-maggiore','condizioni-di-esistenza'])
  guida(neq,[T`\sqrt{x+20}>x`,T`-20\le x<0\Rightarrow\sqrt{x+20}>x`,T`x\ge0:\quad\sqrt{x+20}>x\iff x^2-x-20<0`,T`(x+4)(x-5)<0\iff -4<x<5`,T`S=[-20,0)\cup[0,5)=[-20,5)`],
    'Quando il secondo membro è negativo basta che la radice esista. Per i valori non negativi si confrontano i quadrati e si conserva il tratto da zero incluso a cinque escluso. La soluzione è l’unione dei due tratti.|When the right-hand side is negative, the existence of the square root suffices. For nonnegative values we compare the squares and retain the interval from zero inclusive to five exclusive. The solution is the union of the two intervals.|Cuando el segundo miembro es negativo basta con que exista la raíz. Para los valores no negativos se comparan los cuadrados y se conserva el tramo desde cero incluido hasta cinco excluido. La solución es la unión de los dos tramos.')
  guida(neq,[T`\sqrt{x^2-16}\ge x-2`,T`x\le-4\ \lor\ x\ge4`,T`x\le-4\Rightarrow x-2<0`,T`x\ge4:\quad\sqrt{x^2-16}\ge x-2\iff x^2-16\ge x^2-4x+4`,T`4x\ge20\iff x\ge5`,T`S=(-\infty,-4]\cup[5,+\infty)`],
    'Sulla semiretta sinistra la disequazione è sempre soddisfatta perché la radice è non negativa. Sulla semiretta destra entrambi i membri sono non negativi. Dopo il quadrato i termini di secondo grado si cancellano.|The inequality holds throughout the left half-line since the square root is nonnegative. On the right half-line both sides are nonnegative. The quadratic terms cancel after squaring.|En la semirrecta izquierda siempre se cumple la inecuación porque la raíz es no negativa. En la semirrecta derecha ambos miembros son no negativos. Tras elevar al cuadrado se cancelan los términos de segundo grado.')
  gruppo(neq)
  sei(1,(a,b)=>[T`\sqrt{${a}-x}\ge -${b}`,neg(a,true)])
  sei(2,(a,b)=>[T`\sqrt{x+${a*(a+1)}}\ge x`,T`[-${a*(a+1)},${a+1}]`])
  sei(2,(a,b)=>[T`\sqrt{${a*a}-x^2}>x`,T`\left[-${a},\frac{${a}}{\sqrt2}\right)`])
  sei(3,(a,b)=>[T`\sqrt{x^2-${(a+b)**2}}>x-${a}`,T`${neg(-a-b,true)}\cup ${pos(q((a+b)**2+a*a,2*a))}`])

  parte('sostituzione','Equazioni e disequazioni per sostituzione|Equations and inequalities by substitution|Ecuaciones e inecuaciones por sustitución',['equazione-radice-uguale','quadrato-conserva-ordine'])
  guida(cambio,[T`x+4\sqrt{x}-21=0`,T`t\ge0,\quad t^2+4t-21=0`,T`(t+7)(t-3)=0`,T`t=3\Rightarrow x=9`,T`9+4\sqrt9-21=0`],
    'La variabile ausiliaria rappresenta una radice quadrata, quindi si scarta la soluzione negativa del polinomio. Per recuperare il valore dell’incognita iniziale si eleva al quadrato il valore ammesso.|The auxiliary variable represents a square root, so we discard the negative root of the polynomial. Squaring the admissible value recovers the original unknown.|La variable auxiliar representa una raíz cuadrada, por lo que se descarta la raíz negativa del polinomio. Para recuperar la incógnita inicial se eleva al cuadrado el valor admitido.')
  guida(cambio,[T`x-7\sqrt x+12\le0`,T`t\ge0,\quad(t-3)(t-4)\le0`,T`3\le t\le4`,T`9\le x\le16`],
    'Il prodotto è non positivo tra le radici, estremi inclusi. Questo intervallo rispetta il vincolo sulla variabile ausiliaria. Poiché il quadrato è crescente sui non negativi, gli estremi si possono elevare al quadrato mantenendo l’ordine.|The product is nonpositive between the roots, including both endpoints. This interval satisfies the restriction on the auxiliary variable. Squaring preserves the order of the endpoints because they are nonnegative.|El producto es no positivo entre las raíces, incluidos ambos extremos. El intervalo respeta la condición sobre la variable auxiliar. Como el cuadrado es creciente en los no negativos, se pueden elevar al cuadrado los extremos manteniendo el orden.')
  gruppo(cambio)
  sei(1,(a,b)=>[T`x-${2*a}\sqrt{x}+${a*a}=0`,sol(a*a)])
  sei(2,(a,b)=>[T`x+${a}\sqrt{x}-${b*(a+b)}=0`,sol(b*b)])
  sei(2,(a,b)=>[T`x-${a+b}\sqrt{x}+${a*b}<0`,T`(${Math.min(a*a,b*b)},${Math.max(a*a,b*b)})`])
  gruppo(T`Risolvere ponendo $t=\sqrt{x+1}$.|Solve by setting $t=\sqrt{x+1}$.|Resolver mediante el cambio $t=\sqrt{x+1}$.`)
  sei(3,(a,b)=>[T`\frac{x+1-${a*a}}{\sqrt{x+1}-${b}}\le0`,a<b?T`[${a*a-1},${b*b-1})`:T`(${b*b-1},${a*a-1}]`])

  parte('dispari','Radici cubiche e monotonia|Cube roots and monotonicity|Raíces cúbicas y monotonía',['indice-dispari','cubo-crescente'])
  guida(eq,[T`\sqrt[3]{x^3-3x^2+12}=x`,T`x^3-3x^2+12=x^3`,T`x^2=4`,T`S=\{-2,2\}`],
    'La funzione cubica è strettamente crescente su tutta la retta. Elevare al cubo è quindi un’operazione equivalente anche quando il secondo membro è negativo. I due termini cubici si cancellano e si conservano entrambe le soluzioni.|The cube function is strictly increasing on the entire real line. Cubing is therefore equivalent even when the right-hand side is negative. The two cubic terms cancel and both solutions are retained.|La función cúbica es estrictamente creciente en toda la recta. Por tanto, elevar al cubo es una operación equivalente incluso cuando el segundo miembro es negativo. Los términos cúbicos se cancelan y se conservan las dos soluciones.')
  guida(neq,[T`\sqrt[3]{2x-7}\ge\sqrt[3]{5-x}`,T`2x-7\ge5-x`,T`3x\ge12`,T`x\ge4`],
    'Le due radici cubiche esistono per ogni numero reale. La monotonia permette di confrontare direttamente i radicandi. L’estremo appartiene alla soluzione perché sono ammesse anche radici uguali.|Both cube roots exist for every real number. Monotonicity allows direct comparison of the radicands. The endpoint is included because equality is allowed.|Las dos raíces cúbicas existen para todo número real. La monotonía permite comparar directamente los radicandos. El extremo pertenece a la solución porque se admite la igualdad.')
  gruppo(eq)
  sei(1,(a,b)=>[T`\sqrt[3]{x-${b}}=-${a}`,sol(b-a**3)])
  gruppo(neq)
  sei(2,(a,b)=>[T`\sqrt[3]{${a*b}-${a}x}<\sqrt[3]{x+${b}}`,pos(q((a-1)*b,a+1))])
  sei(2,(a,b)=>[T`\sqrt[3]{x^2-${a*a+b**3}}\le-${b}`,T`[-${a},${a}]`])
  sei(3,(a,b)=>[T`\sqrt[3]{x^3+${a}x^2-${a*b*b}}>x`,T`${neg(-b)}\cup ${pos(b)}`])

  parte('parametri','Equazioni con parametro|Equations with a parameter|Ecuaciones con parámetro',['condizioni-di-esistenza','equazione-radice-uguale','equazione-due-radici'])
  guida(param,[T`\sqrt{x^2+6x+13}=k`,T`(x+3)^2+4=k^2,\quad k\ge0`,T`(x+3)^2=k^2-4\ge0`,T`k\ge2`],
    'Completando il quadrato si trova il minimo del radicando. Il minimo dell’espressione è quindi la radice quadrata di quattro e ogni valore maggiore viene raggiunto. Per il valore di soglia la soluzione è unica.|Completing the square gives the minimum of the radicand. The minimum of the radical is the square root of that number and every larger value is attained. At the threshold the solution is unique.|Al completar el cuadrado se obtiene el mínimo del radicando. El mínimo del radical es la raíz cuadrada de ese número y se alcanza todo valor mayor. En el umbral la solución es única.')
  guida(param,[T`\sqrt{x+k}=x+2`,T`t=x+2\ge0,\quad t-2+k=t^2`,T`k=t^2-t+2=\left(t-\frac12\right)^2+\frac74`,T`k\ge\frac74`],
    'La variabile ausiliaria è il secondo membro e deve essere non negativa. Il vertice della parabola ha ascissa positiva, quindi il valore minimo è ammesso. Sul ramo a destra del vertice si raggiungono tutti i valori superiori.|The auxiliary variable is the right-hand side and must be nonnegative. The vertex has a positive first coordinate, so the minimum is attained. The branch to the right of the vertex takes every larger value.|La variable auxiliar es el segundo miembro y debe ser no negativa. El vértice de la parábola tiene abscisa positiva, por lo que se alcanza el mínimo. La rama a la derecha del vértice toma todos los valores superiores.')
  gruppo(param)
  sei(1,(a,b)=>[T`\sqrt{x+${a}}=k-${b}`,T`k\ge${b}`])
  sei(2,(a,b)=>[T`\sqrt{${a*a}-(x-${b})^2}=k+${a}`,T`-${a}\le k\le0`])
  sei(2,(a,b)=>[T`\sqrt{x-${a}}=\sqrt{${b}k-x}`,T`k\ge ${q(a,b)}`])
  gruppo(T`Determinare per quali valori reali di $k$ l’equazione ha due soluzioni reali distinte.|Find the real values of $k$ for which the equation has two distinct real solutions.|Hallar los valores reales de $k$ para los que la ecuación tiene dos soluciones reales distintas.`)
  sei(3,(a,b)=>[T`\sqrt{${2*a}x+k}=x+${b}`,T`${2*a*b-a*a}<k\le ${2*a*b}`])
}
