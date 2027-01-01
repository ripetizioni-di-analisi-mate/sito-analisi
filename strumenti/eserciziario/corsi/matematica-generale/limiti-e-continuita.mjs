export default function({parte,gruppo,es,guida}){
 const T=String.raw;
 const dati=[[2,5,3],[3,7,2],[4,9,5],[5,8,2],[6,11,4],[7,13,3],[8,12,2]];
 // Sei casi per gruppo. L’ultima terna serve solo agli esempi guidati.
 function s(l,t,caso,nota){
  gruppo(t);
  for(const [a,b,k] of dati.slice(0,6)){
   const [q,r]=caso(a,b,k);
   es(l,q,String(r));
  }
  if(nota){
   const [q,r,...passi]=caso(...dati[6]);
   guida(t,[q,...passi,String(r)],nota);
  }
 }
 const q=(a,b)=>{
  const gcd=(x,y)=>y?gcd(y,x%y):x,d=gcd(Math.abs(a),b);
  return d===b?String(a/b):(a<0?'-':'')+T`\dfrac{${Math.abs(a)/d}}{${b/d}}`;
 };
 const add=a=>a<0?String(a):a?'+'+a:'';
 const mult=a=>a===1?'':String(a);

 const lim=(a,e)=>T`\lim_{x\to ${a}}${e}`,inf=T`+\infty`;
 parte('finito','Limiti in un punto|Limits at a point|Límites en un punto',['limite-finito','algebra-dei-limiti','tecniche-forme-indeterminate']);
 s(1,'Calcolare il limite per sostituzione diretta.|Evaluate by direct substitution.|Calcular por sustitución directa.',
 (a,b,k)=>[lim(-a,T`\dfrac{x^2+${k}}{x-${b}}`),q(-a*a-k,a+b)]);
 s(2,'Calcolare il limite scomponendo i polinomi.|Evaluate the limit by factoring the polynomials.|Calcular el límite factorizando los polinomios.',
 (a,b,k)=>[lim(a,T`\dfrac{x^2+${b-a}x-${a*b}}{x^2-${a*a}}`),q(a+b,2*a),
 T`\dfrac{(x-${a})(x+${b})}{(x-${a})(x+${a})}`,T`\dfrac{x+${b}}{x+${a}}\longrightarrow\dfrac{${a+b}}{${2*a}}`],
 T`Il fattore comune si semplifica nell’intorno privato del punto. Il denominatore rimasto tende a sedici, quindi la sostituzione è lecita. Il limite supera uno perché il numeratore tende a venti.|Cancel the common factor in a punctured neighbourhood. The remaining denominator tends to sixteen, so substitution is valid. The limit exceeds one since the numerator tends to twenty.|Cancela el factor común en un entorno reducido. El denominador restante tiende a dieciséis y permite sustituir. El límite supera uno porque el numerador tiende a veinte.`);
 s(2,'Eliminare la forma indeterminata mediante il coniugato.|Remove the indeterminate form using the conjugate.|Eliminar la indeterminación con el conjugado.',
 (a,b,k)=>[lim(a,T`\dfrac{\sqrt{${k}x+${b*b-k*a}}-${b}}{x-${a}}`),q(k,2*b)]);
 s(3,'Calcolare il limite riducendo le frazioni allo stesso denominatore.|Find the limit using a common denominator.|Calcular el límite reduciendo las fracciones a un denominador común.',
 (a,b)=>[lim(a,T`\left(\dfrac{1}{x-${a}}-\dfrac{${a+b}}{x^2+${b-a}x-${a*b}}\right)`),q(1,a+b),
 T`x^2+${b-a}x-${a*b}=(x-${a})(x+${b})`,
 T`\dfrac{x+${b}-${a+b}}{(x-${a})(x+${b})}=\dfrac1{x+${b}}\quad(x\ne${a},-${b})`],
 T`Le due frazioni prese separatamente diventano illimitate. Dopo la sottrazione resta un fattore comune. Il quoziente semplificato è positivo da entrambi i lati del punto e ha lo stesso limite laterale.|Each fraction separately becomes unbounded. Subtraction leaves a common factor. The reduced quotient is positive on both sides of the point and has equal one-sided limits.|Las dos fracciones por separado crecen en módulo sin cota. Tras la resta queda un factor común. El cociente reducido es positivo a ambos lados del punto y tiene límites laterales iguales.`);

 parte('infinito','Comportamento all’infinito e asintoti|Behaviour at infinity and asymptotes|Comportamiento en el infinito y asíntotas',['limiti-infiniti','asintoti','tecniche-forme-indeterminate']);
 s(1,'Determinare il limite mediante i termini di grado massimo.|Use the leading terms to find the limit.|Usar los términos de mayor grado para hallar el límite.',
 (a,b,k)=>[lim(inf,T`\dfrac{${b}x^3-x+${k}}{1-${a}x^3}`),q(-b,a)]);
 s(2,'Razionalizzare prestando attenzione al segno della variabile.|Rationalise, taking account of the sign of the variable.|Racionalizar teniendo en cuenta el signo de la variable.',
 (a,b,k)=>[lim(T`-\infty`,T`\left(\sqrt{${a*a}x^2+${b}x+${k}}+${a}x\right)`),q(-b,2*a),
 T`\dfrac{${b}x+${k}}{\sqrt{${a*a}x^2+${b}x+${k}}-${a}x}`,
 T`\dfrac{-${b}-\dfrac{${k}}x}{\sqrt{${a*a}+\dfrac{${b}}x+\dfrac{${k}}{x^2}}+${a}}\longrightarrow-\dfrac{${b}}{${2*a}}`],
 T`Dopo aver moltiplicato per il coniugato dividi per $-x$, positivo a sinistra di zero. Il segno è coerente con la differenza iniziale perché per $x$ molto negativo la radice è minore di $-8x$.|After using the conjugate divide by $-x$, positive to the left of zero. The sign agrees with the original difference because for very negative $x$ the radical is smaller than $-8x$.|Tras usar el conjugado divide por $-x$, positivo a la izquierda de cero. El signo concuerda con la diferencia inicial porque para $x$ muy negativo la raíz es menor que $-8x$.`);
 s(2,'Trovare gli asintoti verticali e orizzontali.|Find the vertical and horizontal asymptotes.|Hallar las asíntotas verticales y horizontales.',
 (a,b,k)=>[T`f(x)=\dfrac{${a}x+${k}}{x-${b}}`,T`x=${b},\quad y=${a}`]);
 s(3,'Trovare tutti gli asintoti reali.|Find all real asymptotes.|Hallar todas las asíntotas reales.',
 (a,b,k)=>[T`f(x)=\dfrac{x^2+${a+b}x+${a*b+k}}{x+${a}}`,T`x=-${a},\quad y=x+${b}`,
 T`f(x)=x+${b}+\dfrac{${k}}{x+${a}}`,T`\lim_{x\to\pm\infty}[f(x)-x-${b}]=0`,T`\lim_{x\to-${a}^+}f(x)=+\infty`],
 T`La divisione separa la retta e un resto che tende a zero alle due estremità. L’unico zero del denominatore è un polo perché il resto della divisione è due. Avvicinandosi da sinistra la funzione tende a meno infinito.|Division separates the line from a term tending to zero at both ends. The sole denominator zero is a pole since the remainder is two. From the left the function tends to negative infinity.|La división separa la recta de un término que tiende a cero en ambos extremos. El único cero del denominador es un polo porque el resto es dos. Por la izquierda la función tiende a menos infinito.`);

 parte('notevoli','Limiti notevoli e ordini di crescita|Standard limits and growth rates|Límites notables y órdenes de crecimiento',['limiti-notevoli','gerarchia-infiniti','algebra-dei-limiti']);
 s(1,'Calcolare il limite con il seno in radianti.|Evaluate with the sine argument in radians.|Calcular con el argumento del seno en radianes.',
 (a,b)=>[lim(0,T`\dfrac{\sin(${a}x)}{${b}x}`),q(a,b)]);
 s(2,'Usare i limiti notevoli del logaritmo e dell’esponenziale.|Use the standard logarithmic and exponential limits.|Usar los límites notables del logaritmo y de la exponencial.',
 (a,b)=>[lim(0,T`\dfrac{\ln(1+${b}x)}{e^{-${a}x}-1}`),q(-b,a),
 T`-\dfrac{${b}}{${a}}\cdot\dfrac{\ln(1+${b}x)}{${b}x}\cdot\dfrac{-${a}x}{e^{-${a}x}-1}`,T`-\dfrac{${b}}{${a}}\cdot1\cdot1`],
 T`Entrambi i rapporti normalizzati tendono a uno. Il logaritmo è definito vicino a zero e per $x>0$ il denominatore è negativo. Il risultato ha quindi il segno atteso.|Both normalised ratios tend to one. The logarithm is defined near zero and for $x>0$ the denominator is negative. The result has the expected sign.|Ambos cocientes normalizados tienden a uno. El logaritmo está definido cerca de cero y para $x>0$ el denominador es negativo. El resultado tiene el signo esperado.`);
 s(2,'Calcolare il limite confrontando le velocità di crescita.|Evaluate by comparing growth rates.|Calcular comparando las velocidades de crecimiento.',
 (a,b,k)=>[lim(inf,T`\dfrac{${k}e^x+x^{${b}}}{${a}e^x-(\ln x)^{${k}}}`),q(k,a)]);
 s(3,'Calcolare il limite con il logaritmo della potenza.|Find the limit using the logarithm of the power.|Calcular el límite mediante el logaritmo de la potencia.',
 (a,b,k)=>[lim(0,T`\left(\dfrac{1+${b}x}{1+${a}x}\right)^{\dfrac{${k}}{x}}`),T`e^{${k*(b-a)}}`,
 T`\ln f(x)=${k}\left(\dfrac{\ln(1+${b}x)}{x}-\dfrac{\ln(1+${a}x)}{x}\right)`,T`\lim_{x\to0}\ln f(x)=${k}(${b}-${a})=${k*(b-a)}`],
 T`Vicino a zero entrambi i binomi sono positivi. Passa al logaritmo della funzione e usa due volte il limite notevole. Per continuità dell’esponenziale si torna alla potenza. Il risultato supera uno, come i valori per $x>0$.|Both binomials are positive near zero. Take the logarithm and use the standard limit twice. Continuity of the exponential recovers the power. The result exceeds one, like the values for $x>0$.|Ambos binomios son positivos cerca de cero. Toma el logaritmo y usa dos veces el límite notable. La continuidad de la exponencial recupera la potencia. El resultado supera uno como los valores para $x>0$.`);


 parte('raccordi','Limiti laterali e continuità|One-sided limits and continuity|Límites laterales y continuidad',['limite-destro-sinistro','continuita','discontinuita','limiti-infiniti']);
 s(1,T`Calcolare il limite da sinistra e da destra nel punto $x_0$, in quest’ordine.|Find the left and right limits at $x_0$ in that order.|Hallar los límites por la izquierda y por la derecha en $x_0$, en ese orden.`,
 (a,b)=>[T`f(x)=\dfrac{${b}|x-${a}|}{x-${a}},\quad x_0=${a}`,T`(-${b},${b})`]);
 s(2,T`Definire $f(x_0)$ affinché il prolungamento sia continuo.|Define $f(x_0)$ to make the extension continuous.|Definir $f(x_0)$ para que la extensión sea continua.`,
 (a,b,k)=>[T`f(x)=\dfrac{x-${a*a}}{\sqrt{x}-${a}}+${k},\quad x_0=${a*a}`,T`f(${a*a})=${2*a+k}`,
 T`x-${a*a}=(\sqrt x-${a})(\sqrt x+${a})`,T`f(x)=\sqrt x+${a+k}\quad(x\ge0,\ x\ne ${a*a})`],
 T`Il fattore che si annulla si elimina fuori dal punto. La funzione semplificata è continua e al punto vale diciotto. Assegnando quel valore si ottiene lo stesso limite da entrambi i lati.|Cancel the vanishing factor away from the point. The simplified function is continuous and equals eighteen at the point. That value agrees with both one-sided limits.|Cancela el factor que se anula fuera del punto. La función simplificada es continua y en el punto vale dieciocho. Ese valor coincide con ambos límites laterales.`);
 s(2,T`Determinare il parametro $c$ che rende $f$ continua nel punto di raccordo.|Find the parameter $c$ making $f$ continuous at the join.|Determinar el parámetro $c$ que hace continua $f$ en el punto de unión.`,
 (a,b,k)=>[T`f(x)=\begin{cases}${k}x+${b}&x<${a}\\x^2+c&x\ge${a}\end{cases}`,T`c=${k*a+b-a*a}`]);
 s(3,T`Trovare $c,d$ per la continuità su tutto $\mathbb R$.|Find $c,d$ for continuity throughout $\mathbb R$.|Hallar $c,d$ para la continuidad en todo $\mathbb R$.`,
 (a,b,k)=>[T`f(x)=\begin{cases}${b}&x\le0\\cx+d&0<x<${a}\\${k}x+${a+b}&x\ge${a}\end{cases}`,T`c=${k+1},\quad d=${b}`,
 T`\begin{cases}d=${b}\\${a}c+d=${k*a+a+b}\end{cases}`,T`${a}c=${a*(k+1)}`],
 T`Ogni tratto è continuo al suo interno. Il primo raccordo fissa l’intercetta, il secondo la pendenza. Ai due estremi il tratto centrale assume per limite i valori dodici e trentasei, come i tratti esterni.|Each piece is continuous inside its interval. The first join fixes the intercept and the second the slope. At the two ends the middle piece tends to twelve and thirty-six, matching the outer pieces.|Cada tramo es continuo en su interior. La primera unión fija la ordenada en el origen y la segunda la pendiente. En los extremos el tramo central tiende a doce y treinta y seis, como los tramos exteriores.`);

 parte('teoremi','Zeri, valori intermedi e tariffe|Zeros, intermediate values and tariffs|Ceros, valores intermedios y tarifas',['teorema-degli-zeri','valori-intermedi','weierstrass','continuita']);
 s(1,T`Calcolare minimo e massimo assoluti sull’intervallo chiuso $I$, in quest’ordine.|Find the absolute minimum and maximum on the closed interval $I$ in that order.|Hallar el mínimo y el máximo absolutos en el intervalo cerrado $I$, en ese orden.`,
 (a,b,k)=>[T`f(x)=${k}x-${a},\quad I=[-${a},${b}]`,T`(${-a*(k+1)},${b*k-a})`]);
 s(2,T`Applicare un passo di bisezione all’intervallo $I$. Indicare la metà chiusa contenente l’unico zero positivo.|Take one bisection step on $I$. Give the closed half containing the unique positive zero.|Aplicar un paso de bisección al intervalo $I$. Indicar la mitad cerrada que contiene el único cero positivo.`,
 (a,b,k)=>[T`f(x)=x^3-${a**3+(a%2?1:-1)*k},\quad I=[${a-1},${a+1}]`,a%2?T`[${a},${a+1}]`:T`[${a-1},${a}]`,
 T`f(${a-1})=${(a-1)**3-a**3+k},\quad f(${a+1})=${(a+1)**3-a**3+k}`,T`f(${a})=${k}>0`],
 T`Il polinomio è continuo sul segmento e ha segni opposti agli estremi. Il punto medio ha segno positivo, quindi si conserva la metà sinistra. La crescita stretta del cubo assicura l’unicità dello zero.|The polynomial is continuous on the interval and has opposite signs at its ends. The midpoint gives a positive value, so keep the left half. Strict increase of the cube ensures uniqueness.|El polinomio es continuo en el intervalo y tiene signos opuestos en los extremos. El punto medio da un valor positivo, por lo que se conserva la mitad izquierda. El crecimiento estricto del cubo garantiza la unicidad.`);
 s(2,T`Una tariffa $C$ in euro dipende dal consumo reale $q\ge0$. Determinare la quota fissa $c$ del secondo tratto per evitare salti al cambio di fascia.|A tariff $C$ in euros depends on real consumption $q\ge0$. Find the fixed component $c$ of the second tier so that the bill has no jump at the threshold.|Una tarifa $C$ en euros depende del consumo real $q\ge0$. Determinar la parte fija $c$ del segundo tramo para evitar saltos en el umbral.`,
 (a,b,k)=>[T`C(q)=\begin{cases}${a}+${k+1}q&0\le q\le${b}\\c+${k}q&q>${b}\end{cases}`,T`c=${a+b}`]);
 s(3,T`Prezzo unitario $p(q)$ e costo $C(q)$ sono in euro. Con il teorema degli zeri trovare, fra gli intervalli unitari a estremi interi contenuti in $I$, quello con una quantità di pareggio.|Unit price $p(q)$ and cost $C(q)$ are in euros. Use the intermediate value theorem to identify the unit interval with integer endpoints inside $I$ containing a break-even quantity.|El precio unitario $p(q)$ y el coste $C(q)$ están en euros. Aplicar el teorema de Bolzano para hallar el intervalo unitario de extremos enteros incluido en $I$ que contiene una cantidad de equilibrio.`,
 (a,b,k)=>[T`p(q)=${a+b},\quad C(q)=q^2+${a}q+${b-2},\quad I=[${b-2},${b}]`,
 T`[${b-1},${b}]`,
 T`\pi(q)=${b}q-q^2-${b-2}`,
 T`\pi(${b-2})=${b-2},\quad\pi(${b-1})=1,\quad\pi(${b})=-${b-2}`],
 T`Il profitto è un polinomio continuo. Cambia segno nel secondo intervallo. Il vertice è a sei unità, a sinistra dell’intero segmento, quindi il profitto è strettamente decrescente sul segmento e lo zero è unico.|Profit is a continuous polynomial. Its sign changes in the second interval. The vertex is at six units, to the left of the whole segment. Profit therefore decreases strictly there and the zero is unique.|El beneficio es un polinomio continuo. Cambia de signo en el segundo intervalo. El vértice está en seis unidades, a la izquierda de todo el segmento. Por tanto el beneficio decrece estrictamente en él y el cero es único.`);

 parte('modelli','Limiti nei modelli economici|Limits in economic models|Límites en modelos económicos',['limiti-infiniti','limiti-notevoli','asintoti','continuita']);
 s(1,T`Il costo totale $C(q)$ è in euro. Calcolare il limite del costo medio in euro per unità per $q\to+\infty$.|Total cost $C(q)$ is in euros. Find the limit of average cost in euros per unit as $q\to+\infty$.|El coste total $C(q)$ está en euros. Calcular el límite del coste medio en euros por unidad para $q\to+\infty$.`,
 (a,b)=>[T`C(q)=${b*100}+${a}q,\quad q>0`,T`\lim_{q\to+\infty}\bar C(q)=${a}`]);
 s(2,T`Un bene ha prezzo unitario $p(q)$ in euro per $q>0$. Trovare il livello a cui tende il ricavo totale in euro quando la quantità cresce senza limite.|A product has unit price $p(q)$ in euros for $q>0$. Find the limiting total revenue in euros as quantity increases without bound.|Un bien tiene precio unitario $p(q)$ en euros para $q>0$. Hallar el valor al que tiende el ingreso total en euros cuando la cantidad crece sin límite.`,
 (a,b,k)=>[T`p(q)=\dfrac{${a*b*10}}{${k}q+${b}}`,T`\lim_{q\to+\infty}R(q)=${q(a*b*10,k)}`,
 T`R(q)=\dfrac{${a*b*10}q}{${k}q+${b}}`,T`R(q)=\dfrac{${a*b*10}}{${k}+\dfrac{${b}}q}`],
 T`Il ricavo è il prodotto fra quantità e prezzo. Dividi per la quantità prima di passare al limite. Per ogni quantità finita positiva il denominatore supera due e il ricavo rimane sotto il limite.|Revenue is quantity times price. Divide through by quantity before taking the limit. For every finite positive quantity the denominator exceeds two, keeping revenue below the limit.|El ingreso es la cantidad por el precio. Divide por la cantidad antes de tomar el límite. Para toda cantidad finita positiva el denominador supera dos y el ingreso queda por debajo del límite.`);
 s(2,T`Un costo totale $C(q)$ in euro è definito per quantità reali $q\ge0$. Trovare il limite destro in zero del costo medio in euro per unità.|Total cost $C(q)$ in euros is defined for real quantities $q\ge0$. Find the right limit at zero of average cost in euros per unit.|Un coste total $C(q)$ en euros se define para cantidades reales $q\ge0$. Hallar el límite por la derecha en cero del coste medio en euros por unidad.`,
 (a,b,k)=>[T`C(q)=${b}\ln(1+${a}q)+${k}q`,T`\lim_{q\to0^+}\bar C(q)=${a*b+k}`]);
 s(3,T`Per un progetto l’incasso cumulato $R(t)$ in euro dipende dagli anni $t\ge0$. Determinare l’incasso medio annuo limite nei primi $t$ anni quando $t\to0^+$.|Cumulative project receipts $R(t)$ in euros depend on years $t\ge0$. Find the limiting average annual receipts over the first $t$ years as $t\to0^+$.|Los ingresos acumulados $R(t)$ en euros dependen de los años $t\ge0$. Hallar el límite del ingreso anual medio de los primeros $t$ años cuando $t\to0^+$.`,
 (a,b,k)=>[T`R(t)=${100*b}\left(1-e^{-\dfrac{t}{${a}}}\right)+${10*k}t`,
 T`\lim_{t\to0^+}\dfrac{R(t)}t=${q(100*b+10*k*a,a)}`,
 T`u=-\dfrac{t}{${a}},\quad u\to0^-`,
 T`\dfrac{R(t)}{t}=\dfrac{${100*b}}{${a}}\cdot\dfrac{e^u-1}{u}+${10*k}`],
 T`La media è il rapporto fra incasso e tempo. Con il cambio di variabile il rapporto esponenziale tende a uno. La parte lineare aggiunge venti euro annui ai centocinquanta del primo termine.|The average is receipts divided by time. After substitution the exponential quotient tends to one. The linear part adds twenty euros per year to the first term’s one hundred and fifty.|La media es el cociente entre ingreso y tiempo. Tras el cambio de variable el cociente exponencial tiende a uno. La parte lineal añade veinte euros anuales a los ciento cincuenta del primer término.`);
}
