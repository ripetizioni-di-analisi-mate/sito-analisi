export default function({parte,gruppo,es,guida}) {
 const T=String.raw
 const dati=[[2,7],[3,5],[4,9],[5,4],[6,11],[8,3]]
 const P=(...r)=>r.filter(([c])=>c!==0).map(([c,m=''])=>(c<0?'-':'+')+(m&&Math.abs(c)===1?'':Math.abs(c))+m).join('').replace(/^\+/,'')||'0'
 const O=(...v)=>T`\left(${v.join(';')}\right)`
 const gcd=(a,b)=>b?gcd(b,a%b):a
 const fr=(a,b)=>{
  const d=gcd(Math.abs(a),Math.abs(b))*Math.sign(b)
  return d===b?String(a/d):(a*d<0?'-':'')+T`\frac{${Math.abs(a/d)}}{${b/d}}`
 }
 const sys=(...v)=>T`\begin{cases}${v.join(T`\\`)}\end{cases}`
 function s(l,t,f,g,passi,nota){
   gruppo(t)
   for(const [a,b] of dati){const [q,r]=f(a,b);es(l,q,String(r))}
   if(g){
     const [q,r]=f(...g)
     guida(t,[q,...passi,String(r)],nota)
   }
 }
 const no=T`S=\varnothing`
 const family=v=>T`S=\{(t;${v})\mid t\in\mathbb R\}`
 const choose='Quale dei due punti appartiene a entrambe le rette?|Which of the two points lies on both lines?|¿Cuál de los dos puntos pertenece a ambas rectas?'
 parte('controllo','Controllare una coppia ordinata|Checking an ordered pair|Comprobar un par ordenado',['soluzione'])
 s(1,choose,(a,b)=>{
   const m=O(a,b),n=O(b,a),p=a%2===0
   return [T`${sys('x+y='+(a+b),'2x-y='+(2*a-b))}\qquad P${p?m:n},\quad Q${p?n:m}`,p?'P'+m:'Q'+m]
 },[7,4],[T`4+7=11,\qquad 7+4=11`,T`2\cdot4-7=1\ne10`,T`2\cdot7-4=10`],
 T`Le due coppie hanno la stessa somma. Per distinguerle si controlla la seconda equazione, mantenendo l’ordine delle coordinate. Solo $Q$ supera entrambe le prove.|The pairs have the same sum. To tell them apart, check the second equation without reversing the coordinates. Only $Q$ passes both tests.|Los pares tienen la misma suma. Para distinguirlos se comprueba la segunda ecuación respetando el orden de las coordenadas. Solo $Q$ supera ambas pruebas.`)
 s(2,T`Calcolare il termine noto $k$ affinché la coppia data sia soluzione.|Find the constant $k$ that makes the given pair a solution.|Calcular el término independiente $k$ para que el par dado sea solución.`,
 (a,b)=>[T`${sys('x-3y='+(a+3*b),'2x+y=k')}\qquad (x;y)=${O(a,-b)}`,'k='+(2*a-b)])
 s(3,T`Trovare $h$ e $k$ sapendo che il punto indicato è comune alle due rette.|Find $h$ and $k$ given that the point lies on both lines.|Hallar $h$ y $k$ sabiendo que el punto pertenece a ambas rectas.`,
 (a,b)=>[T`${sys('hx+y='+(-a*b+b),'x-ky='+(a+a*b))}\qquad P${O(a,b)}`,T`h=-${b},\quad k=-${a}`],
 [4,6],[T`4h+6=-18,\quad 4-6k=28`,T`4h=-24,\quad -6k=24`,T`(-6)\cdot4+6=-18,\quad 4-(-4)\cdot6=28`],
 T`Si sostituisce la stessa coppia in ogni riga. Ciascuna equazione contiene ora una sola lettera. Nella seconda il coefficiente di $k$ è negativo. La verifica recupera i due termini noti.|Substitute the same pair into both rows. Each equation now has just one unknown. The coefficient of $k$ in the second row is negative. The check recovers both constants.|Se sustituye el mismo par en ambas filas. Cada ecuación tiene ahora una sola incógnita. En la segunda el coeficiente de $k$ es negativo. La comprobación recupera los dos términos independientes.`)

 parte('sostituzione','Sostituzione e confronto|Substitution and equating expressions|Sustitución e igualación',['sostituzione','soluzione'])
 s(1,T`Sostituire l’espressione di $x$ nella seconda equazione e trovare la coppia soluzione.|Substitute the expression for $x$ in the second equation and find the solution pair.|Sustituir la expresión de $x$ en la segunda ecuación y hallar el par solución.`,
 (a,b)=>[sys('x='+a+'-2y','3x+y='+(3*a-5*b)),O(a-2*b,b)],
 [7,3],[T`3(7-2y)+y=6`,T`21-5y=6,\qquad -5y=-15`,T`y=3,\qquad x=7-2\cdot3=1`],
 T`La parentesi conserva entrambi i termini di $x$ quando si moltiplica per tre. Trovata la seconda coordinata, la prima si legge dalla riga iniziale. La verifica dà $3\cdot1+3=6$.|Brackets keep both terms of $x$ together when multiplying by three. Once the second coordinate is known, use the first row for the first coordinate. The check gives $3\cdot1+3=6$.|Los paréntesis mantienen juntos los dos términos de $x$ al multiplicar por tres. Con la segunda coordenada se obtiene la primera en la fila inicial. La comprobación da $3\cdot1+3=6$.`)
 s(2,T`Uguagliare le due espressioni di $y$ e trovare il punto d’incontro.|Equate the two expressions for $y$ and find the intersection.|Igualar las dos expresiones de $y$ y hallar el punto de corte.`,
 (a,b)=>[sys('y='+a+'x-'+b,'y=-2x+'+a*b),O(fr(b*(a+1),a+2),fr(b*(a*a-2),a+2))])
 s(3,T`Ricavare $y$ dalla seconda equazione, poi risolvere per sostituzione.|Solve the second equation for $y$, then use substitution to solve the system.|Despejar $y$ en la segunda ecuación y resolver por sustitución.`,
 (a,b)=>[sys('2(x-y)+'+a+'y='+b,'3x+y='+a),O(fr(b-a*(a-2),8-3*a),fr(2*a-3*b,8-3*a))],
 [5,7],[T`y=5-3x,\qquad 2x+3y=7`,T`2x+3(5-3x)=7,\quad -7x=-8`,T`x=\frac87,\quad y=5-\frac{24}7=\frac{11}7`],
 T`Si uniscono i termini simili prima di sostituire. Dividendo due numeri negativi si ottiene un’ascissa positiva. Nel primo membro iniziale si ritrova $2\left(-\dfrac37\right)+\dfrac{55}7=7$.|Collect like terms before substituting. Dividing two negative numbers gives a positive first coordinate. The original left side gives $2\left(-\dfrac37\right)+\dfrac{55}7=7$.|Se reducen términos semejantes antes de sustituir. Al dividir dos números negativos se obtiene una abscisa positiva. En el primer miembro inicial se recupera $2\left(-\dfrac37\right)+\dfrac{55}7=7$.`)


 parte('riduzione','Eliminare una delle incognite|Eliminating one unknown|Eliminar una incógnita',['riduzione','parametri'])
 s(1,T`Sommare le equazioni per eliminare $x$ e trovare entrambe le incognite.|Add the equations to eliminate $x$ and find both unknowns.|Sumar las ecuaciones para eliminar $x$ y hallar ambas incógnitas.`,
 (a,b)=>[sys(a+'x+2y='+(a*b-2*a),'-'+a+'x+3y='+(-a*b-3*a)),O(b,-a)])
 s(2,T`Moltiplicare le righe per far coincidere i coefficienti di $y$. Risolvere per sottrazione.|Scale the rows to make the coefficients of $y$ equal. Solve by subtracting.|Multiplicar las filas para igualar los coeficientes de $y$. Resolver por resta.`,
 (a,b)=>[sys('2x+3y='+(2*a+3*b),'5x+4y='+(5*a+4*b)),O(a,b)],
 [4,7],[T`4(2x+3y)=4\cdot29,\quad3(5x+4y)=3\cdot48`,sys('8x+12y=116','15x+12y=144'),T`7x=28,\quad x=4,\qquad 3y=29-8=21`],
 T`Il minimo comune multiplo di tre e quattro è dodici. Si sottrae la prima riga trasformata dalla seconda. Con l’ascissa trovata si torna alla prima equazione iniziale. La seconda dà $5\cdot4+4\cdot7=48$.|The least common multiple of three and four is twelve. Subtract the first scaled row from the second. Use the resulting first coordinate in the original first equation. The second gives $5\cdot4+4\cdot7=48$.|El mínimo común múltiplo de tres y cuatro es doce. Se resta la primera fila transformada de la segunda. Con la abscisa obtenida se vuelve a la primera ecuación inicial. La segunda da $5\cdot4+4\cdot7=48$.`)
 s(3,'Eliminare i denominatori numerici e risolvere per riduzione.|Clear the numerical denominators and solve by elimination.|Eliminar los denominadores numéricos y resolver por reducción.',
 (a,b)=>[sys(T`\frac{x-${a}}2+\frac y3=${b}`,T`\frac{x-${a}}3-\frac y2=${a}`),O(fr(25*a+18*b,13),fr(12*b-18*a,13))],
 [3,11],[sys('3(x-3)+2y=66','2(x-3)-3y=18'),T`9(x-3)+6y+4(x-3)-6y=198+36`,T`13(x-3)=234,\quad x=21,\qquad 2y=66-54=12`],
 T`Si moltiplicano le due equazioni per sei. Si lasciano insieme i termini $x-3$ e si sommano il triplo della prima riga e il doppio della seconda. Le frazioni iniziali danno $9+2=11$ e $6-3=3$.|Multiply both equations by six. Keep $x-3$ together and add three times the first row to twice the second. The original fractions give $9+2=11$ and $6-3=3$.|Se multiplican ambas ecuaciones por seis. Se mantiene junto el bloque $x-3$ y se suman el triple de la primera fila y el doble de la segunda. Las fracciones iniciales dan $9+2=11$ y $6-3=3$.`)

 parte('determinanti','Determinanti e regola di Cramer|Determinants and Cramer’s rule|Determinantes y regla de Cramer',['cramer','classificazione'])
 s(1,T`Calcolare il determinante $D$ dei coefficienti, usando l’ordine $x,y$.|Calculate the coefficient determinant $D$ in the order $x,y$.|Calcular el determinante $D$ de los coeficientes en el orden $x,y$.`,
 (a,b)=>[sys(a+'x-2y='+b,'3x+'+b+'y='+a),'D='+(a*b+6)],
 [7,2],[T`D=\begin{vmatrix}7&-2\\3&2\end{vmatrix}`,T`D=7\cdot2-(-2)\cdot3=14+6`],
 T`Nelle due colonne si scrivono soltanto i coefficienti delle incognite. Il prodotto della seconda diagonale è negativo, perciò sottraendolo si supera quattordici. Il determinante diverso da zero assicura una sola soluzione.|Write only the coefficients of the unknowns in the two columns. The second diagonal product is negative, so subtracting it gives more than fourteen. The nonzero determinant guarantees one solution.|En las dos columnas se escriben solo los coeficientes de las incógnitas. El producto de la segunda diagonal es negativo, por lo que al restarlo se supera catorce. El determinante distinto de cero garantiza una solución única.`)
 s(2,T`Calcolare $D_x,D_y$ sostituendo una colonna alla volta con i termini noti.|Find $D_x,D_y$ by replacing one column at a time with the constants.|Calcular $D_x,D_y$ sustituyendo cada vez una columna por los términos independientes.`,
 (a,b)=>[sys('x+'+a+'y='+b,'2x-y='+a),T`D_x=${-b-a*a},\quad D_y=${a-2*b}`])
 s(3,'Risolvere con la regola di Cramer.|Solve using Cramer’s rule.|Resolver con la regla de Cramer.',
 (a,b)=>[sys(a+'x+3y='+b,'2x-5y='+a),O(fr(5*b+3*a,5*a+6),fr(2*b-a*a,5*a+6))],
 [4,7],[T`D=4(-5)-3\cdot2=-26`,T`D_x=7(-5)-3\cdot4=-47,\quad D_y=4\cdot4-7\cdot2=2`,T`x=\frac{-47}{-26},\quad y=\frac{2}{-26}`],
 T`La prima colonna viene sostituita per trovare il numeratore di $x$, la seconda per quello di $y$. Si divide per lo stesso determinante non nullo. Nella seconda equazione si ottiene $\dfrac{47}{13}+\dfrac{5}{13}=4$.|Replace the first column for the numerator of $x$ and the second for that of $y$. Divide by the same nonzero determinant. The second equation gives $\dfrac{47}{13}+\dfrac{5}{13}=4$.|Se sustituye la primera columna para el numerador de $x$ y la segunda para el de $y$. Se divide por el mismo determinante no nulo. En la segunda ecuación se obtiene $\dfrac{47}{13}+\dfrac{5}{13}=4$.`)


 parte('numero','Nessuna, una o infinite soluzioni|No solution, one or infinitely many|Ninguna, una o infinitas soluciones',['classificazione','soluzione','riduzione'])
 const count=T`Indicare il numero $N$ di soluzioni, usando $\infty$ se sono infinite.|Give the number $N$ of solutions, writing $\infty$ if there are infinitely many.|Indicar el número $N$ de soluciones, usando $\infty$ si son infinitas.`
 s(1,count,(a,b)=>{
   const j=a%3
   return [sys('x-'+a+'y='+b,'2x-'+(2*a+(j===1?1:0))+'y='+(2*b+(j===2?1:0))),['N=\\infty','N=1','N=0'][j]]
 },[7,9],[T`2x-14y=18,\qquad 2x-15y=18`,T`-y=0,\quad y=0,\quad x=9`],
 T`Si confronta il doppio della prima riga con la seconda. I termini noti coincidono, ma i coefficienti di $y$ differiscono di uno. La differenza determina una sola ordinata e la prima riga una sola ascissa. La coppia $(9;0)$ verifica entrambe.|Compare twice the first row with the second. The constants match but the coefficients of $y$ differ by one. Subtraction gives just one second coordinate and the first row fixes the first coordinate. The pair $(9;0)$ satisfies both.|Se compara el doble de la primera fila con la segunda. Los términos independientes coinciden pero los coeficientes de $y$ difieren en una unidad. La resta determina una sola ordenada y la primera fila una sola abscisa. El par $(9;0)$ verifica ambas.`)
 s(2,T`Scrivere tutte le soluzioni scegliendo $x=t$.|Give all solutions by setting $x=t$.|Escribir todas las soluciones tomando $x=t$.`,
 (a,b)=>[sys(a+'x+y='+b,3*a+'x+3y='+3*b),family(b+'-'+a+'t')])
 s(3,'Sviluppare le parentesi e scrivere l’insieme delle soluzioni.|Expand the brackets and give the solution set.|Desarrollar los paréntesis y escribir el conjunto de soluciones.',
 (a,b)=>[sys(a+'(x+y)='+a+'x+'+a+'y','2(x-'+b+'y)=2x-'+(2*b+(a%3===0?0:1))+'y'+(a%3===2?'+'+a:'')),a%3===0?T`S=\mathbb R^2`:family(a%3===2?a:0)],
 [5,8],[sys('5x+5y=5x+5y','2x-16y=2x-17y+5'),T`0=0,\qquad -16y+17y=5`,T`y=5,\qquad 2x-80=2x-85+5`],
 T`La prima equazione è sempre vera. Nella seconda si elimina $x$ e resta una condizione solo sull’ordinata. La sostituzione mostra che ogni ascissa va bene. I punti formano una retta orizzontale.|The first equation always holds. In the second, $x$ cancels and only the second coordinate is fixed. Substitution shows that any first coordinate works. The points form a horizontal line.|La primera ecuación es siempre cierta. En la segunda se elimina $x$ y queda una condición solo sobre la ordenada. La sustitución muestra que sirve cualquier abscisa. Los puntos forman una recta horizontal.`)

 parte('casi','Parametri e valori esclusi|Parameters and excluded values|Parámetros y valores excluidos',['parametri','classificazione','sostituzione'])
 s(1,T`Trovare $k$ affinché le due rette coincidano.|Find $k$ so the two lines coincide.|Hallar $k$ para que las dos rectas coincidan.`,
 (a,b)=>[sys('x-'+a+'y='+b,'-'+b+'x+'+a*b+'y=k'),'k='+(-b*b)])
 s(2,T`Indicare il valore escluso di $x$ e risolvere sul dominio ammesso.|Give the excluded value of $x$ and solve on the allowed domain.|Indicar el valor excluido de $x$ y resolver en el dominio admitido.`,
 (a,b)=>{
   const d=a%2===0?0:1
   return [sys(T`\frac{x^2-${a*a}}{x-${a}}+y=${2*a+b+d}`,'x-y='+(a-b+d)),T`x\ne${a},\qquad ${d?'(x;y)='+O(a+d,b):no}`]
 },[4,6],[T`x\ne4,\qquad \frac{(x-4)(x+4)}{x-4}=x+4`,sys('x+y=10','x-y=-2'),T`2x=8,\quad x=4,\quad y=6,\qquad 4-4=0`],
 T`Prima di cancellare si esclude lo zero del denominatore. La somma delle righe semplificate dà una sola coppia candidata. La sua ascissa annulla il denominatore iniziale e va scartata.|Exclude the denominator’s zero before cancelling. Adding the simplified rows gives a single candidate pair. Its first coordinate makes the original denominator zero, so discard the pair.|Se excluye el cero del denominador antes de simplificar. La suma de las filas simplificadas da un único par candidato. Su abscisa anula el denominador inicial y se descarta el par.`)
 s(3,T`Trovare tutte le soluzioni per ogni parametro reale $k$.|Find all solutions for every real parameter $k$.|Hallar todas las soluciones para cada parámetro real $k$.`,
 (a,b)=>{
   const d=a%2===0?0:b
   const normal=d?O(T`\frac{${b}}{k-${a}}`,T`${b}-\frac{${a*b}}{k-${a}}`):O(0,b)
   return [sys('kx+y='+(b+d),a+'x+y='+b),T`\begin{gathered}k\ne${a}\Rightarrow(x;y)=${normal}\\k=${a}\Rightarrow ${d?no:family(b+'-'+a+'t')}\end{gathered}`]
 },[5,7],[T`(k-5)x=14-7=7`,T`k\ne5\Rightarrow x=\frac7{k-5},\quad y=7-5x`,T`k=5\Rightarrow 0x=7`],
 T`Si sottrae la seconda riga dalla prima. Si divide per $k-5$ solo se è diverso da zero. In quel caso la prima riga si controlla con $kx+y=(k-5)x+7=14$. Se il coefficiente è nullo si ottiene una contraddizione.|Subtract the second row from the first. Divide by $k-5$ only if it is nonzero. Then check the first row using $kx+y=(k-5)x+7=14$. A zero coefficient gives a contradiction.|Se resta la segunda fila de la primera. Solo se divide por $k-5$ si es distinto de cero. En tal caso se comprueba la primera fila con $kx+y=(k-5)x+7=14$. Un coeficiente nulo da una contradicción.`)


 parte('terne','Tre incognite|Three unknowns|Tres incógnitas',['tre-incognite','riduzione','sostituzione'])
 s(1,T`Partire da $z$ e ricostruire la terna $(x;y;z)$.|Start with $z$ and find the triple $(x;y;z)$.|Partir de $z$ y hallar la terna $(x;y;z)$.`,
 (a,b)=>[sys('x+2y-z='+a,'y+3z='+b,'z='+a),O(8*a-2*b,b-3*a,a)])
 s(2,T`Calcolare prima la somma delle tre incognite, poi trovare $(x;y;z)$.|First calculate the sum of all three unknowns, then find $(x;y;z)$.|Calcular primero la suma de las tres incógnitas y luego hallar $(x;y;z)$.`,
 (a,b)=>[sys('x+y='+(a+b),'y+z='+(a+2*b),'x+z='+(2*a+b)),O(a,b,a+b)],
 [4,5],[T`2(x+y+z)=9+14+13=36`,T`x+y+z=18`,T`x=18-14,\quad y=18-13,\quad z=18-9`],
 T`Sommando le tre righe ogni incognita compare due volte. Dalla somma totale si toglie di volta in volta la coppia che lascia la lettera cercata. Si controllano le somme $4+5=9$, $5+9=14$ e $4+9=13$.|Adding the rows counts each unknown twice. From the total, subtract each pair to find the missing variable. Check the sums $4+5=9$, $5+9=14$ and $4+9=13$.|Al sumar las filas cada incógnita se cuenta dos veces. Del total se resta cada par para obtener la letra que falta. Se comprueban las sumas $4+5=9$, $5+9=14$ y $4+9=13$.`)
 s(3,T`Eliminare $x$ da due equazioni e risolvere il sistema completo.|Eliminate $x$ from two equations and solve the whole system.|Eliminar $x$ de dos ecuaciones y resolver el sistema completo.`,
 (a,b)=>[sys('x+y+z='+b,'2x-y+3z='+(2*b-4*a),'x+3y-2z='+(b+5*a)),O(b,a,-a)],
 [3,8],[sys('-3y+z=-12','2y-3z=15'),T`-9y+3z+2y-3z=-36+15,\quad -7y=-21`,T`y=3,\quad z=-12+9=-3,\quad x=8-3+3=8`],
 T`Si sottrae il doppio della prima riga dalla seconda e la prima dalla terza. Il triplo della prima nuova equazione elimina $z$ nella somma. Le ultime due righe iniziali danno $16-3-9=4$ e $8+9+6=23$.|Subtract twice the first row from the second and the first row from the third. Adding three times the first new equation to the other eliminates $z$. The last two original rows give $16-3-9=4$ and $8+9+6=23$.|Se resta el doble de la primera fila de la segunda y la primera de la tercera. Al sumar el triple de la primera nueva ecuación a la otra se elimina $z$. Las dos últimas filas iniciales dan $16-3-9=4$ y $8+9+6=23$.`)

 parte('modelli','Dai dati alle equazioni|From data to equations|De los datos a las ecuaciones',['problemi','riduzione','soluzione'])
 s(1,T`Un rettangolo ha perimetro $P$ e il lato lungo supera il corto di $d$, in centimetri. Trovare nell’ordine lato lungo e lato corto in centimetri.|A rectangle has perimeter $P$. The longer side exceeds the shorter by $d$, in centimetres. Find the longer and shorter sides in that order, in centimetres.|Un rectángulo tiene perímetro $P$ y el lado largo supera al corto en $d$, en centímetros. Hallar en ese orden el lado largo y el corto en centímetros.`,
 (a,b)=>[T`P=${4*a+2*b},\quad d=${b}`,O(a+b,a)])
 s(2,T`In un parcheggio ci sono $N$ biciclette e tricicli in tutto, con $R$ ruote. Trovare il numero di biciclette $x$ e di tricicli $y$.|A parking area holds $N$ bicycles and tricycles in total, with $R$ wheels. Find the number of bicycles $x$ and tricycles $y$.|Hay $N$ bicicletas y triciclos en total en un aparcamiento, con $R$ ruedas. Hallar el número de bicicletas $x$ y de triciclos $y$.`,
 (a,b)=>[T`N=${2*a+b},\quad R=${4*a+3*b}`,T`x=${2*a},\quad y=${b}`],
 [7,5],[sys('x+y=19','2x+3y=43'),T`2x+2y=38,\qquad y=43-38=5`,T`x=19-5=14,\qquad 2\cdot14+3\cdot5=43`],
 T`Contando due ruote per veicolo ne mancano cinque. Ogni triciclo aggiunge una ruota, quindi il numero mancante dà i tricicli. Entrambi i conteggi sono interi positivi e la loro somma è diciannove.|Counting two wheels per vehicle leaves five wheels unaccounted for. Each tricycle adds one wheel, so the difference counts the tricycles. Both counts are positive integers and add up to nineteen.|Al contar dos ruedas por vehículo faltan cinco ruedas. Cada triciclo añade una rueda, así que la diferencia indica cuántos triciclos hay. Ambas cantidades son enteros positivos y suman diecinueve.`)
 s(3,T`Si mescolano $x$ grammi di una lega con il $20\%$ di rame e $y$ grammi di un’altra con il $35\%$ di rame. La massa finale è $M$ grammi, di cui $C$ di rame. Trovare le due masse iniziali senza perdite.|Mix $x$ grams of an alloy containing $20\%$ copper with $y$ grams of another containing $35\%$ copper. The final mass is $M$ grams, including $C$ grams of copper. Find both initial masses assuming no losses.|Se mezclan $x$ gramos de una aleación con el $20\%$ de cobre e $y$ gramos de otra con el $35\%$ de cobre. La masa final es de $M$ gramos, de los que $C$ son de cobre. Hallar las masas iniciales sin pérdidas.`,
 (a,b)=>[T`M=${20*(a+b)},\quad C=${4*a+7*b}`,T`x=${20*a},\quad y=${20*b}`],
 [7,4],[sys('x+y=220',T`\frac{20}{100}x+\frac{35}{100}y=56`),T`4x+7y=1120,\quad 4x+4y=880`,T`3y=240,\quad y=80,\qquad x=220-80=140`],
 T`Si conservano sia la massa totale sia la massa di rame. Moltiplicando la seconda riga per venti si eliminano le frazioni. Si sottrae poi il quadruplo della prima. Le due leghe forniscono rispettivamente $28$ e $28$ grammi di rame.|Both total mass and copper mass are conserved. Multiply the second row by twenty to clear fractions, then subtract four times the first row. The alloys contribute $28$ and $28$ grams of copper respectively.|Se conservan tanto la masa total como la de cobre. Se multiplica la segunda fila por veinte para eliminar las fracciones y se resta el cuádruple de la primera. Las aleaciones aportan respectivamente $28$ y $28$ gramos de cobre.`)
}
