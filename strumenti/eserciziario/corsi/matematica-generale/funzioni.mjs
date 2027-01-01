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

 parte('domini','Intervalli e condizioni di esistenza|Intervals and domain restrictions|Intervalos y condiciones de existencia',['intervalli','insiemi','dominio-naturale']);
 const dom='Determinare il dominio naturale reale.|Find the natural real domain.|Determinar el dominio natural real.';
 s(1,T`Determinare $A\setminus B$.|Find $A\setminus B$.|Determinar $A\setminus B$.`,
 (a,b,k)=>[T`A=[-${b},${b}),\quad B=(-${a},${a}]`,T`[-${b},-${a}]\cup(${a},${b})`]);
 s(2,dom,(a,b,k)=>[T`f(x)=\dfrac{\sqrt{x+${b}}}{x^2-${a*a}}`,T`[-${b},-${a})\cup(-${a},${a})\cup(${a},+\infty)`,
 T`\begin{cases}x+${b}\ge0\\(x-${a})(x+${a})\ne0\end{cases}`,T`x\ge-${b},\quad x\ne\pm${a}`],
 T`Il radicando ammette lo zero, mentre i due zeri del denominatore vanno esclusi. Sono entrambi a destra dell’estremo sinistro, dove il denominatore vale $80$.|The radicand may vanish, while both denominator zeros must be removed. Both are to the right of the left endpoint, where the denominator is $80$.|El radicando puede anularse, mientras que se excluyen ambos ceros del denominador. Los dos están a la derecha del extremo izquierdo, donde el denominador vale $80$.`);
 s(2,dom,(a,b)=>[T`f(x)=\ln\!\left(\dfrac{${b}-x}{x+${a}}\right)`,T`(-${a},${b})`]);
 s(3,dom,(a,b)=>[T`f(x)=\dfrac{1}{\sqrt{\ln\!\left(\dfrac{x+${b}}{${a}x}\right)}}`,T`\left(0,${q(b,a-1)}\right)`,
 T`\ln\!\left(\dfrac{x+${b}}{${a}x}\right)>0\iff \dfrac{x+${b}}{${a}x}>1`,T`\dfrac{${b}-${mult(a-1)}x}{${a}x}>0`],
 T`La radice è al denominatore, quindi il logaritmo deve essere positivo. Sottrai uno e studia il segno del rapporto. A sinistra di zero il numeratore è positivo e il denominatore negativo. All’estremo destro il logaritmo si annulla.|The square root is in the denominator, so the logarithm must be positive. Subtract one and check signs. Left of zero the numerator is positive and the denominator negative. At the right endpoint the logarithm vanishes.|La raíz está en el denominador y el logaritmo debe ser positivo. Resta uno y estudia los signos. A la izquierda de cero el numerador es positivo y el denominador negativo. En el extremo derecho se anula el logaritmo.`);

 parte('immagini','Immagine, inversa e composizione|Range, inverse and composition|Imagen, inversa y composición',['funzione','monotonia','iniettiva','funzione-inversa','funzione-composta']);
 s(1,T`Determinare l’immagine di $I$ tramite $f$.|Find the image of $I$ under $f$.|Hallar la imagen de $I$ por $f$.`,
 (a,b,k)=>[T`f(x)=${b}-${a}x,\quad I=(-${k},${b}]`,T`[${b-a*b},${b+a*k})`]);
 const inv=T`Trovare $f^{-1}(y)$ e il suo dominio.|Find $f^{-1}(y)$ and its domain.|Hallar $f^{-1}(y)$ y su dominio.`;
 s(2,inv,(a,b)=>[T`f(x)=(x-${a})^2+${b},\quad x\le${a}`,T`f^{-1}(y)=${a}-\sqrt{y-${b}},\quad y\ge${b}`,
 T`(x-${a})^2=y-${b}\ge0`,T`x-${a}=-\sqrt{y-${b}}`],
 T`La parabola è strettamente decrescente nel ramo scelto e ammette inversa. Il segno meno mantiene la controimmagine sul ramo sinistro. Al valore minimo corrisponde l’ascissa del vertice.|The chosen branch is strictly decreasing and has an inverse. The minus sign keeps the preimage on the left branch. The minimum maps back to the vertex abscissa.|La rama elegida es estrictamente decreciente y admite inversa. El signo menos conserva la preimagen en la rama izquierda. Al mínimo le corresponde la abscisa del vértice.`);
 s(2,inv,(a,b,k)=>[T`f(x)=${a}+\ln(${b}-${k}x)`,T`f^{-1}(y)=\dfrac{${b}-e^{y-${a}}}{${k}},\quad y\in\mathbb R`]);
 s(3,T`Scrivere $(f\circ g)(x)$ e il suo dominio reale.|Write $(f\circ g)(x)$ and its real domain.|Escribir $(f\circ g)(x)$ y su dominio real.`,
 (a,b)=>[T`f(x)=\sqrt{${a}-x},\quad g(x)=\dfrac{${a*b}}{x}`,T`\sqrt{${a}-\dfrac{${a*b}}x},\quad x\in(-\infty,0)\cup[${b},+\infty)`,
 T`x\ne0,\quad ${a}-\dfrac{${a*b}}x\ge0`,T`\dfrac{${a}(x-${b})}{x}\ge0`],
 T`La funzione interna esclude zero. Per la radice si confrontano i segni di numeratore e denominatore, senza moltiplicare per una quantità di segno incerto. Nell’estremo incluso la composta vale zero.|The inner function excludes zero. For the radical compare numerator and denominator signs without multiplying by an expression of unknown sign. At the included endpoint the composition is zero.|La función interior excluye el cero. Para la raíz se comparan los signos sin multiplicar por una expresión de signo incierto. En el extremo incluido la composición vale cero.`);

 parte('grafici','Rette e parabole|Lines and parabolas|Rectas y parábolas',['funzione-lineare','retta-per-due-punti','vertice-parabola','grafico']);
 s(1,'Determinare la pendenza della retta per i punti dati.|Find the slope through the given points.|Calcular la pendiente de la recta por los puntos dados.',
 (a,b,k)=>[T`A=(-${a},${b}),\quad B=(${k},-${a})`,q(-a-b,k+a)]);
 s(2,T`Trovare la retta per $P$ parallela ad $r$.|Find the line through $P$ parallel to $r$.|Hallar la recta por $P$ paralela a $r$.`,
 (a,b,k)=>[T`P=(-${a},${b}),\quad r:\ ${k}x+y=${b}`,T`y=-${k}x${add(b-k*a)}`]);
 s(2,'Determinare il vertice e il valore massimo reale.|Find the vertex and the maximum over the reals.|Hallar el vértice y el máximo real.',
 (a,b,k)=>[T`f(x)=-${k}x^2+${2*k*a}x-${b}`,T`V=(${a},${k*a*a-b}),\quad\max f=${k*a*a-b}`,
 T`f(x)=-${k}(x^2-${2*a}x+${a*a})+${k*a*a}-${b}`,T`f(x)=${k*a*a-b}-${k}(x-${a})^2`],
 T`Completa il quadrato. Il termine sottratto è non negativo e si annulla solo al vertice. Sostituendo l’ascissa otto nel polinomio iniziale si ritrova il massimo.|Complete the square. The subtracted term is nonnegative and vanishes only at the vertex. Substitution of eight in the original polynomial recovers the maximum.|Completa el cuadrado. El término restado es no negativo y solo se anula en el vértice. Al sustituir ocho en el polinomio original se recupera el máximo.`);
 s(3,T`Trovare $c$ affinché retta e parabola abbiano un solo punto comune reale e determinarlo.|Find $c$ giving a single real intersection of the line and parabola and locate it.|Hallar $c$ para que recta y parábola tengan un solo punto común real y determinarlo.`,
 (a,b,k)=>[T`y=x^2+${k}x+${b},\quad y=${2*a+k}x+c`,T`c=${b-a*a},\quad P=(${a},${a*a+k*a+b})`,
 T`x^2-${2*a}x+${b}-c=0`,T`(x-${a})^2=c+${a*a-b}`],
 T`Uguaglia le ordinate. Il quadrato ha una sola soluzione quando il secondo membro è zero. Con il valore ottenuto entrambe le ordinate valgono $92$.|Equate the ordinates. The square gives a unique solution when the right side is zero. At the resulting value both ordinates are $92$.|Iguala las ordenadas. El cuadrado da una única solución cuando el segundo miembro es cero. Con el valor hallado ambas ordenadas valen $92$.`);


 parte('potenze','Potenze e logaritmi|Powers and logarithms|Potencias y logaritmos',['esponenziale','logaritmo','dominio-naturale']);
 const solve='Risolvere nei reali.|Solve over the reals.|Resolver en los reales.';
 s(1,solve,(a,b,k)=>[T`${a}^{2x-${b}}=${a**k}`,T`x=${q(b+k,2)}`]);
 s(2,solve,(a,b,k)=>[T`\left(\dfrac{1}{${a}}\right)^{${k}x-${b}}\ge ${a*a}`,T`x\le ${q(b-2,k)}`,
 T`${a*a}=\left(\dfrac{1}{${a}}\right)^{-2}`,T`${k}x-${b}\le -2`],
 T`La base è positiva e minore di uno. La funzione è decrescente, quindi il confronto fra esponenti cambia verso. All’estremo incluso entrambi i membri valgono $64$.|The base lies between zero and one. The function decreases, so the inequality reverses when comparing exponents. Both sides equal $64$ at the included endpoint.|La base es positiva y menor que uno. La función decrece y la desigualdad cambia de sentido al comparar exponentes. En el extremo incluido ambos miembros valen $64$.`);
 s(2,solve,(a,b,k)=>[T`\ln(x+${k*b})-\ln x=\ln ${k+1}`,T`x=${b}`]);
 s(3,solve,(a,b)=>[T`e^{2x}-${a+b}e^x+${a*b}=0`,T`x\in\{\ln ${a},\ln ${b}\}`,
 T`t=e^x>0,\quad t^2-${a+b}t+${a*b}=0`,T`(t-${a})(t-${b})=0`],
 T`L’esponenziale assume ogni valore positivo una volta sola. Entrambe le radici della quadratica sono positive e danno due soluzioni. Somma e prodotto delle radici sono $20$ e $96$.|The exponential takes each positive value exactly once. Both quadratic roots are positive and yield two solutions. Their sum and product are $20$ and $96$.|La exponencial toma una sola vez cada valor positivo. Ambas raíces de la cuadrática son positivas y dan dos soluciones. Su suma y producto son $20$ y $96$.`);

 parte('mercato','Intersezioni ed equilibrio di mercato|Intersections and market equilibrium|Intersecciones y equilibrio de mercado',['funzione-lineare','domanda-offerta','equilibrio-di-mercato']);
 s(1,T`Trovare l’ascissa dell’intersezione tra i grafici di $f$ e $g$.|Find the abscissa where the graphs of $f$ and $g$ meet.|Hallar la abscisa de intersección de las gráficas de $f$ y $g$.`,
 (a,b,k)=>[T`f(x)=${a*b+k}-${a}x,\quad g(x)=${k}x+${k}`,T`x=${q(a*b,a+k)}`]);
 s(2,T`Per quali $x\ge0$ le due funzioni sono entrambe non negative?|For which $x\ge0$ are both functions nonnegative?|¿Para qué $x\ge0$ son ambas funciones no negativas?`,
 (a,b,k)=>[T`f(x)=${k*b}-${k}x,\quad g(x)=${a}x-${a*a}`,T`x\in[${a},${b}]`]);
 s(2,T`Con prezzo $p$ in euro e quantità non negativi, determinare prezzo e quantità di equilibrio.|With price $p$ in euros and quantity both nonnegative, find equilibrium price and quantity.|Con precio $p$ en euros y cantidad no negativos, hallar precio y cantidad de equilibrio.`,
 (a,b,k)=>[T`q_d=${(a+k)*b-a}-${a}p,\quad q_s=${k}p-${a}`,T`p^*=${b},\quad q^*=${k*b-a}`,
 T`${(a+k)*b-a}-${a}p=${k}p-${a}`,T`${a+k}p=${(a+k)*b}`],
 T`Il mercato è in equilibrio quando domanda e offerta coincidono. Le pendenze opposte garantiscono una sola intersezione. Al prezzo di dodici euro entrambe le funzioni danno sedici unità.|The market clears where demand equals supply. Opposite slopes ensure a unique intersection. At twelve euros both functions give sixteen units.|El equilibrio se alcanza cuando la demanda iguala a la oferta. Las pendientes opuestas garantizan una intersección única. A doce euros ambas funciones dan dieciséis unidades.`);
 s(3,T`Un’imposta unitaria $t$ in euro separa il prezzo pagato $p$ da quello netto $p-t$ incassato dai venditori. Determinare all’equilibrio entrambi i prezzi in euro e la quantità, tutti non negativi.|A unit tax $t$ in euros separates the price paid $p$ from the net price $p-t$ received by sellers. Find both equilibrium prices in euros and the quantity, all nonnegative.|Un impuesto unitario $t$ en euros separa el precio pagado $p$ del precio neto $p-t$ recibido por los vendedores. Hallar ambos precios de equilibrio en euros y la cantidad, todos no negativos.`,
 (a,b,k)=>[T`q_d=${(a+k)*b+a*a}-${a}p,\quad q_s=${k}(p-t),\quad t=${a}`,T`p=${b+a},\quad p-t=${b},\quad q=${k*b}`,
 T`${(a+k)*b+a*a}-${a}p=${k}p-${k*a}`,T`${a+k}p=${(a+k)*(a+b)}`],
 T`L’offerta dipende dal prezzo netto. Dopo aver uguagliato le quantità, sottrai l’imposta dal prezzo di acquisto. La differenza fra i prezzi è otto euro e le due quantità valgono ventiquattro.|Supply depends on the net price. After equating quantities subtract the tax from the purchase price. The price difference is eight euros and both quantities are twenty-four.|La oferta depende del precio neto. Tras igualar las cantidades resta el impuesto al precio de compra. La diferencia es de ocho euros y ambas cantidades valen veinticuatro.`);

 parte('impresa','Costi, ricavo e profitto|Costs, revenue and profit|Costes, ingresos y beneficio',['costo-ricavo-profitto','punto-di-pareggio','costo-medio','vertice-parabola']);
 s(1,T`Calcolare il costo medio in euro per unità alla quantità indicata. Il costo totale è in euro.|Find average cost in euros per unit at the stated quantity. Total cost is in euros.|Calcular el coste medio en euros por unidad para la cantidad indicada. El coste total está en euros.`,
 (a,b,k)=>[T`C(q)=${10*a*b}+${k}q,\quad q=${10*b}`,T`\bar C(${10*b})=${a+k}`]);
 s(2,T`Un’impresa vende a prezzo unitario fisso $p$ in euro. Con il costo indicato in euro, trovare la minima quantità intera per un profitto strettamente positivo.|A firm sells at fixed unit price $p$ in euros. Given cost in euros, find the smallest integer quantity yielding strictly positive profit.|Una empresa vende a precio unitario fijo $p$ en euros. Dado el coste en euros, hallar la menor cantidad entera que dé beneficio estrictamente positivo.`,
 (a,b,k)=>[T`C(q)=${10*a*b+k}+${k}q,\quad p=${a+k}`,T`q_{\min}=${10*b+Math.floor(k/a)+1}`,
 T`\pi(q)=${a}q-${10*a*b+k}>0`,T`q>${q(10*a*b+k,a)}`],
 T`Sottrai il costo dal ricavo e passa al primo intero strettamente superiore alla soglia. Con centoventi unità si perdono due euro, mentre con centoventuno se ne guadagnano sei.|Subtract cost from revenue and take the first integer strictly above the threshold. At one hundred and twenty units the loss is two euros. One more unit yields six euros of profit.|Resta el coste al ingreso y toma el primer entero estrictamente superior al umbral. Con ciento veinte unidades se pierden dos euros y con una más se ganan seis.`);
 const imp=T`Il prezzo unitario $p(q)$ e il costo totale $C(q)$ sono in euro. Sono ammesse quantità reali $q\ge0$ con prezzo non negativo.|Unit price $p(q)$ and total cost $C(q)$ are in euros. Allow real quantities $q\ge0$ with nonnegative price.|El precio unitario $p(q)$ y el coste total $C(q)$ están en euros. Se admiten cantidades reales $q\ge0$ con precio no negativo.`;
 const obj=t=>imp.split('|').map((p,i)=>p+' '+t.split('|')[i]).join('|');
 s(2,obj('Trovare le quantità di pareggio.|Find the break-even quantities.|Hallar las cantidades de equilibrio entre costes e ingresos.'),
 (a,b,k)=>[T`p(q)=${a+b+k}-q,\quad C(q)=${a*b}+${k}q`,T`q\in\{${a},${b}\}`]);
 s(3,obj('Determinare la quantità ottima e il profitto massimo in euro.|Find the optimal quantity and maximum profit in euros.|Determinar la cantidad óptima y el beneficio máximo en euros.'),
 (a,b,k)=>[T`p(q)=${2*k*b+a}-${k}q,\quad C(q)=${a*b}+${a}q`,T`q^*=${b},\quad\pi_{\max}=${k*b*b-a*b}`,
 T`\pi(q)=q\,p(q)-C(q)=-${k}q^2+${2*k*b}q-${a*b}`,T`\pi(q)=${k*b*b-a*b}-${k}(q-${b})^2`],
 T`Il profitto raggiunge il massimo quando il quadrato è nullo. La quantità è ammissibile perché il prezzo è trentadue euro. Dal ricavo di $384$ euro si sottrae un costo di $192$ euro.|Profit is maximised where the square vanishes. The quantity is feasible because the price is thirty-two euros. Revenue is $384$ euros and cost is $192$ euros.|El beneficio se maximiza cuando el cuadrado se anula. La cantidad es admisible porque el precio es de treinta y dos euros. Del ingreso de $384$ euros se resta un coste de $192$ euros.`);
}
