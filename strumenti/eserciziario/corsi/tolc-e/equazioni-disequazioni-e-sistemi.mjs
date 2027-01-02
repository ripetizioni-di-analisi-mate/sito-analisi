import {laboratorio} from '../../laboratorio.mjs'
import {geometria} from '../../figure-scuola.mjs'
const t=String.raw
export default b=>{
 const {parte,serie:z,frazione:f,righe:r}=laboratorio(b)
 const {figura}=geometria(b)
 parte('primo','Equazioni lineari e pareggio|Linear equations and break-even|Ecuaciones lineales y punto de equilibrio|Lineare Gleichungen und Gewinnschwelle',['equazione-e-soluzione','principi-di-equivalenza','equazioni-di-primo-grado'])
 z(1,'Trova l’incognita reale.|Find the real unknown.|Halla la incógnita real.|Bestimme die reelle Unbekannte.',i=>{
  const a=3+i,d=2+i%4
  return [t`${a}(x-${d})=${a+2}x-1`,t`x=${f(1-a*d,2)}`,t`${a}x-${a*d}=${a+2}x-1`,t`2x=1-${a*d}`]
 },'Sviluppa il prodotto e sottrai a entrambi i membri lo stesso termine in $x$. La differenza fra i coefficienti è due.|Expand the product and subtract the same term in $x$ on both sides. The coefficients differ by two.|Desarrolla el producto y resta el mismo término en $x$ en ambos miembros. La diferencia de coeficientes es dos.|Multipliziere aus und ziehe auf beiden Seiten denselben Term in $x$ ab. Die Koeffizienten unterscheiden sich um zwei.')
 z(2,'Elimina i denominatori numerici e risolvi.|Clear the numerical denominators and solve.|Elimina los denominadores numéricos y resuelve.|Beseitige die Zahlennenner und löse die Gleichung.',i=>{
  const a=3+i,d=4+i%4
  return [t`\frac{2x-${a}}3-\frac{x+${d}}4=1`,t`x=${f(12+4*a+3*d,5)}`]
 })
 z(3,'Due offerte hanno costi fissi $F_A,F_B$ e costi unitari $p_A,p_B$ in euro. Trova la quantità di pareggio e il costo comune.|Two offers have fixed costs $F_A,F_B$ and unit costs $p_A,p_B$ in euros. Find the break-even quantity and common cost.|Dos ofertas tienen costes fijos $F_A,F_B$ y costes unitarios $p_A,p_B$ en euros. Halla la cantidad de equilibrio y el coste común.|Zwei Angebote haben Fixkosten $F_A,F_B$ und Stückkosten $p_A,p_B$ in Euro. Bestimme die Menge mit gleichen Gesamtkosten und deren Höhe.',i=>{
  const a=30+5*i,p=8+i%4,d=2+i%3,q=15+2*i
  return [r(t`F_A=${a},\quad F_B=${a+d*q}`,t`p_A=${p},\quad p_B=${p-d}`),t`q=${q},\quad C=${a+p*q}\,\mathrm{EUR}`,t`${a}+${p}q=${a+d*q}+${p-d}q`,t`${d}q=${d*q},\qquad C=${a}+${p}\cdot ${q}`]
 },'Ogni unità acquistata riduce il vantaggio iniziale della prima offerta della differenza fra i costi unitari. All’intersezione i costi totali coincidono.|Each unit purchased reduces the first offer’s initial advantage by the difference in unit costs. The total costs agree at the intersection.|Cada unidad comprada reduce la ventaja inicial de la primera oferta en la diferencia de costes unitarios. En el cruce coinciden los costes totales.|Mit jedem Stück sinkt der anfängliche Vorteil des ersten Angebots um die Stückkostendifferenz. Im Schnittpunkt sind die Gesamtkosten gleich.',
 figura('Confronto delle offerte|Comparing the offers|Comparación de ofertas|Vergleich der Angebote','0,1 7,5.2;0,2.6 7,4','7.6,5.2,A;7.6,4,B;8.2,-0.4,q;-0.4,5.6,C',{frecce:'0,0,8.5,0;0,0,0,6',punti:'4,3.4',tratteggi:'4,0 4,3.4'}))

 parte('secondo','Radici e profitto|Roots and profit|Raíces y beneficio|Nullstellen und Gewinn',['equazioni-di-secondo-grado','equazioni-pure-e-spurie','formula-risolutiva','somma-e-prodotto'])
 z(1,'Trova entrambe le soluzioni reali.|Find both real solutions.|Halla las dos soluciones reales.|Bestimme beide reellen Lösungen.',i=>{
  const a=2+i,d=5+i%4
  return [t`${a}x^2=${d}x`,t`x\in\left\{0,${f(d,a)}\right\}`,t`${a}x^2-${d}x=0`,t`x(${a}x-${d})=0`]
 },'Raccogli l’incognita. Dividendo direttamente per essa perderesti la radice nulla.|Factor out the unknown. Dividing by it directly would discard the zero root.|Saca la incógnita como factor común. Dividir por ella directamente eliminaría la raíz nula.|Klammere die Unbekannte aus. Durch direktes Teilen würdest du die Lösung null verlieren.')
 z(2,'Senza calcolare le radici, trova la somma dei quadrati delle due soluzioni reali.|Without solving, find the sum of the squares of the two real roots.|Sin resolver, halla la suma de los cuadrados de las dos raíces reales.|Bestimme die Summe der Quadrate der beiden reellen Lösungen, ohne sie einzeln zu berechnen.',i=>{
  const a=3+i,d=2+i%3
  return [t`2x^2-${a}x-${d}=0`,t`x_1^2+x_2^2=${f(a*a+4*d,4)}`]
 })
 z(3,'Il profitto in euro dipende dalla quantità $q$ venduta. Trova i due volumi di vendita a profitto nullo.|Profit in euros depends on quantity sold $q$. Find both sales volumes giving zero profit.|El beneficio en euros depende de la cantidad vendida $q$. Halla los dos volúmenes de ventas con beneficio nulo.|Der Gewinn in Euro hängt von der Absatzmenge $q$ ab. Bestimme beide Mengen, bei denen der Gewinn null ist.',i=>{
  const a=4+i,d=a+5+i%3
  return [t`U(q)=-2q^2+${2*(a+d)}q-${2*a*d}`,t`q\in\{${a},${d}\}`,t`q^2-${a+d}q+${a*d}=0`,t`\Delta=${a+d}^2-4\cdot ${a*d}=${(d-a)**2}`,t`q=\frac{${a+d}\pm ${d-a}}2`]
 },'Poni il profitto uguale a zero e dividi per meno due. Entrambe le radici sono quantità intere positive e quindi ammissibili.|Set profit to zero and divide by negative two. Both roots are positive integers and hence admissible quantities.|Iguala el beneficio a cero y divide por menos dos. Ambas raíces son cantidades enteras positivas y admisibles.|Setze den Gewinn gleich null und teile durch minus zwei. Beide Lösungen sind positive ganze Zahlen und daher zulässige Mengen.')

 parte('riduzioni','Prodotti ed equazioni biquadratiche|Products and biquadratic equations|Productos y ecuaciones bicuadradas|Produkte und biquadratische Gleichungen',['annullamento-del-prodotto','equazioni-biquadratiche'])
 z(1,'Elenca le radici reali distinte.|List the distinct real roots.|Enumera las raíces reales distintas.|Gib die verschiedenen reellen Lösungen an.',i=>{
  const a=2+i,d=3+i%3
  return [t`(x+${a})^2(2x-${d})=0`,t`\left\{-${a},${f(d,2)}\right\}`,t`(x+${a})^2=0\iff x=-${a}`,t`2x-${d}=0\iff x=${f(d,2)}`]
 },'Basta che si annulli un fattore. La radice doppia compare una volta sola nell’insieme delle soluzioni.|One zero factor suffices. A repeated root appears only once in the solution set.|Basta que se anule un factor. La raíz doble aparece una sola vez en el conjunto solución.|Ein einziger Faktor null genügt. Die doppelte Lösung erscheint in der Lösungsmenge nur einmal.')
 z(2,'Somma le radici reali distinte dell’equazione.|Add the distinct real roots of the equation.|Suma las raíces reales distintas de la ecuación.|Addiere die verschiedenen reellen Lösungen der Gleichung.',i=>{
  const a=3+i,d=a+4
  return [t`(x^2-${a*a})(x-${d})=0`,String(d)]
 })
 z(3,'Trova tutte le radici reali della biquadratica.|Find all real roots of the biquadratic equation.|Halla las raíces reales de la bicuadrada.|Bestimme alle reellen Lösungen der biquadratischen Gleichung.',i=>{
  const a=2+i,d=a+2
  return [t`x^4-${a*a+d*d}x^2+${a*a*d*d}=0`,t`x\in\{-${d},-${a},${a},${d}\}`,t`u=x^2,\quad (u-${a*a})(u-${d*d})=0`,t`x^2=${a*a}\quad\lor\quad x^2=${d*d}`]
 },'Entrambe le radici nella variabile ausiliaria sono positive. Da ciascuna si ottengono due valori opposti dell’incognita iniziale.|Both roots in the auxiliary variable are positive. Each gives two opposite values of the original unknown.|Ambas raíces en la variable auxiliar son positivas. Cada una da dos valores opuestos de la incógnita inicial.|Beide Lösungen der Hilfsvariablen sind positiv. Jede ergibt zwei entgegengesetzte Werte der ursprünglichen Unbekannten.')

 parte('sistemi','Sistemi e composizione delle vendite|Systems and sales mix|Sistemas y composición de ventas|Gleichungssysteme und Absatzmix',['sistema-lineare','sostituzione-e-riduzione','numero-di-soluzioni-di-un-sistema'])
 z(1,'Risolvi per sostituzione.|Solve by substitution.|Resuelve por sustitución.|Löse durch Einsetzen.',i=>{
  const a=3+i,d=2+i%4
  return [t`\begin{cases}y=2x+${d}\\3x+y=${5*a+d}\end{cases}`,t`(x,y)=(${a},${2*a+d})`,t`3x+2x+${d}=${5*a+d}`,t`5x=${5*a},\quad y=2\cdot ${a}+${d}`]
 },'Sostituisci la prima espressione nella seconda equazione. Usa il valore trovato per ricostruire la seconda coordinata.|Substitute the first expression in the second equation. Use the resulting value to recover the second coordinate.|Sustituye la primera expresión en la segunda ecuación. Usa el valor obtenido para hallar la segunda coordenada.|Setze den ersten Ausdruck in die zweite Gleichung ein. Berechne mit dem erhaltenen Wert die zweite Koordinate.')
 z(2,'Per quale $k$ il sistema ha infinite soluzioni?|For which $k$ does the system have infinitely many solutions?|¿Para qué valor de $k$ hay infinitas soluciones?|Für welches $k$ gibt es unendlich viele Lösungen?',i=>{
  const a=2+i,d=3+i%4
  return [t`\begin{cases}2x-y=${a}\\${2*d}x-${d}y=k\end{cases}`,t`k=${a*d}`]
 })
 z(3,'Un teatro incassa $R$ euro da $N$ biglietti, venduti a prezzo intero $p$ o ridotto $s$. Trova nell’ordine biglietti interi e ridotti.|A theatre earns $R$ euros from $N$ tickets sold at full price $p$ or reduced price $s$. Give full-price and reduced ticket counts in order.|Un teatro recauda $R$ euros por $N$ entradas de precio completo $p$ o reducido $s$. Halla en orden las cantidades de entradas completas y reducidas.|Ein Theater erzielt $R$ Euro mit $N$ Karten zum vollen Preis $p$ oder ermäßigten Preis $s$. Gib zuerst die Zahl der Vollpreiskarten und dann die der ermäßigten Karten an.',i=>{
  const x=35+3*i,y=20+i,p=14+i,s=9+i%3,R=x*p+y*s
  return [t`R=${R},\quad N=${x+y},\quad p=${p},\quad s=${s}`,t`(x,y)=(${x},${y})`,t`x+y=${x+y},\quad ${p}x+${s}y=${R}`,t`${p-s}x=${R}-${s}\cdot ${x+y}=${(p-s)*x}`]
 },'Sottrai dall’incasso quello ipotetico con tutti i biglietti ridotti. La differenza corrisponde al sovrapprezzo per ciascun biglietto intero moltiplicato per il loro numero.|Subtract the hypothetical revenue if all tickets were reduced. The difference equals the extra charge per full ticket times the full ticket count.|Resta la recaudación que se obtendría con todas las entradas reducidas. La diferencia es el suplemento por entrada completa multiplicado por su número.|Ziehe den Erlös bei ausschließlich ermäßigten Karten ab. Die Differenz ist der Aufpreis pro Vollpreiskarte mal deren Anzahl.')

 parte('intervalli','Intervalli e vincoli simultanei|Intervals and simultaneous constraints|Intervalos y restricciones simultáneas|Intervalle und gemeinsame Bedingungen',['disequazioni-e-intervalli','disequazioni-di-primo-grado','segno-del-trinomio','sistemi-di-disequazioni'])
 z(1,'Un abbonamento prevede una quota fissa e un costo per ogni accesso. Trova il massimo numero intero di accessi entro il budget indicato.|A subscription charges a fixed fee plus a cost per visit. Find the largest whole number of visits within budget.|Un abono cobra una cuota fija y un coste por visita. Halla el máximo número entero de visitas dentro del presupuesto.|Ein Abo kostet eine Grundgebühr und einen Betrag pro Besuch. Bestimme die größtmögliche ganze Besuchszahl im Budget.',i=>{
  const a=20+i,d=4+i%3,n=74+7*i
  return [t`${a}+${d}x\le ${n}`,t`x_{\max}=${Math.floor((n-a)/d)}`,t`${d}x\le ${n-a}`,t`x\le\frac{${n-a}}{${d}}`]
 },'Sottrai la quota fissa dal budget. Dividi per il costo di un accesso e arrotonda per difetto.|Subtract the fixed fee from the budget. Divide by the cost per visit and round down.|Resta la cuota fija del presupuesto. Divide por el coste de una visita y redondea hacia abajo.|Ziehe die Grundgebühr vom Budget ab. Teile durch den Preis je Besuch und runde ab.')
 z(2,'Scrivi l’insieme soluzione reale.|Give the real solution set.|Escribe el conjunto solución real.|Gib die reelle Lösungsmenge an.',i=>{
  const a=2+i
  return [t`-x^2+${2*a}x-${a*a}<0`,t`\mathbb R\setminus\{${a}\}`]
 })
 z(3,'Trova gli interi che soddisfano entrambe le disequazioni.|Find the integers satisfying both inequalities.|Halla los enteros que cumplen ambas inecuaciones.|Bestimme die ganzen Zahlen, die beide Ungleichungen erfüllen.',i=>{
  const a=2+i,d=a+5
  return [t`\begin{cases}x^2-${a+d}x+${a*d}\le0\\2x>${2*a+4}\end{cases}`,t`\{${a+3},${a+4},${a+5}\}`,t`(x-${a})(x-${d})\le0\Rightarrow ${a}\le x\le ${d}`,t`${a+2}<x\le ${d}`]
 },'Il trinomio è non positivo tra le radici, estremi inclusi. Interseca con la seconda condizione e conserva solo gli interi.|The quadratic is nonpositive between the roots, including both endpoints. Intersect with the second condition and keep only integers.|El trinomio es no positivo entre las raíces, incluidos los extremos. Interseca con la segunda condición y conserva solo los enteros.|Zwischen den Nullstellen einschließlich der Ränder ist das Polynom nichtpositiv. Schneide mit der zweiten Bedingung und behalte nur ganze Zahlen.')

 parte('fratte','Equazioni e disequazioni fratte|Rational equations and inequalities|Ecuaciones e inecuaciones racionales|Bruchgleichungen und Bruchungleichungen',['equazioni-fratte','disequazioni-fratte'])
 z(1,'Risolvi l’equazione fratta.|Solve the rational equation.|Resuelve la ecuación racional.|Löse die Bruchgleichung.',i=>{
  const a=3+i,d=2+i%4
  return [t`\frac{${a}}{x+${d}}=2`,t`x=${f(a-2*d,2)}`,t`x\ne -${d},\quad ${a}=2(x+${d})`,t`2x=${a}-${2*d}`]
 },'Escludi lo zero del denominatore. Il numeratore è positivo, quindi il valore trovato rende il denominatore positivo.|Exclude the denominator’s zero. The positive numerator ensures the resulting denominator is positive.|Excluye el cero del denominador. El numerador positivo garantiza que el denominador obtenido sea positivo.|Schließe die Nullstelle des Nenners aus. Der positive Zähler führt bei der Lösung zu einem positiven Nenner.')
 z(2,'Risolvi l’equazione conservando le esclusioni iniziali.|Solve the equation retaining the initial restrictions.|Resuelve conservando las exclusiones iniciales.|Löse unter Beachtung der ursprünglichen Ausschlüsse.',i=>{
  const a=2+i,d=a+3
  return [t`\frac{1}{x-${a}}=\frac{2}{x+${d}}`,t`x=${2*a+d}`]
 })
 z(3,'Trova gli intervalli reali che soddisfano la disequazione.|Find the real intervals satisfying the inequality.|Halla los intervalos reales que cumplen la inecuación.|Gib die reellen Lösungsintervalle der Ungleichung an.',i=>{
  const a=3+i,d=4+i%4
  return [t`\frac{x+${a}}{x-${d}}\ge2`,t`(${d},${a+2*d}]`,t`\frac{${a+2*d}-x}{x-${d}}\ge0,\quad x\ne ${d}`,t`${d}<x\le ${a+2*d}`]
 },'Porta tutto a sinistra. Tra il polo e lo zero il numeratore e il denominatore sono entrambi positivi. Includi solo l’estremo che annulla il numeratore.|Move all terms to the left. Between the pole and the zero both numerator and denominator are positive. Include only the endpoint where the numerator vanishes.|Pasa todo a la izquierda. Entre el polo y el cero ambos términos de la fracción son positivos. Incluye solo el extremo que anula el numerador.|Bringe alles auf die linke Seite. Zwischen Pol und Nullstelle sind Zähler und Nenner positiv. Schließe nur den Randwert mit Zähler null ein.')

 parte('radicali','Equazioni e disequazioni irrazionali|Radical equations and inequalities|Ecuaciones e inecuaciones irracionales|Wurzelgleichungen und Wurzelungleichungen',['equazioni-irrazionali','disequazioni-irrazionali'])
 z(1,'Trova la soluzione reale.|Find the real solution.|Halla la solución real.|Bestimme die reelle Lösung.',i=>{
  const a=2+i,d=3+i%3
  return [t`\sqrt{${a}x+5}=${d}`,t`x=${f(d*d-5,a)}`,t`${a}x+5=${d*d}`,t`${a}x=${d*d-5}`]
 },'Il secondo membro è positivo. Dopo il quadrato verifica che il radicando sia proprio il quadrato del valore richiesto.|The right side is positive. After squaring, check that the radicand equals the square of the required value.|El segundo miembro es positivo. Tras elevar al cuadrado comprueba que el radicando sea el cuadrado del valor pedido.|Die rechte Seite ist positiv. Prüfe nach dem Quadrieren, ob der Radikand gleich dem Quadrat des geforderten Werts ist.')
 z(2,'Risolvi includendo la condizione di esistenza della radice.|Solve including the domain condition of the radical.|Resuelve incluyendo la condición de existencia de la raíz.|Löse unter Beachtung des Definitionsbereichs der Wurzel.',i=>{
  const a=3+i,d=2+i%4
  return [t`\sqrt{${a}-x}<${d}`,t`(${a-d*d},${a}]`]
 })
 z(3,'Risolvi la disequazione distinguendo il segno del secondo membro.|Solve the inequality by considering the sign of the right side.|Resuelve la inecuación distinguiendo el signo del segundo miembro.|Löse die Ungleichung mit Fallunterscheidung nach dem Vorzeichen der rechten Seite.',i=>{
  const a=2+i
  return [t`\sqrt{x+${a*(a-1)}}>x`,t`[-${a*(a-1)},${a})`,t`-${a*(a-1)}\le x<0\Rightarrow\sqrt{x+${a*(a-1)}}>x`,t`x\ge0,\quad x^2<x+${a*(a-1)}\iff x\ge0,\quad (x-${a})(x+${a-1})<0`,t`0\le x<${a}`]
 },'Nel dominio ogni valore negativo soddisfa la disequazione. Per i non negativi puoi elevare al quadrato e studiare il segno del trinomio. Unisci poi i due intervalli.|Every negative input in the domain works. For nonnegative inputs square both sides and study the sign of the quadratic. Then combine the intervals.|Todo valor negativo del dominio sirve. Para los no negativos eleva al cuadrado y estudia el signo del trinomio. Une los dos intervalos.|Jeder negative Wert im Definitionsbereich ist zulässig. Quadriere bei nichtnegativen Werten beide Seiten und prüfe das Vorzeichen des Polynoms. Vereinige dann die Intervalle.')

 parte('modulo','Distanze e tolleranze|Distances and tolerances|Distancias y tolerancias|Abstände und Toleranzen',['equazioni-con-valore-assoluto','disequazioni-con-valore-assoluto'])
 z(1,'Trova le soluzioni reali con lo scarto richiesto.|Find the real solutions with the specified deviation.|Halla las soluciones reales con la desviación indicada.|Bestimme die reellen Lösungen mit der angegebenen Abweichung.',i=>{
  const a=5+i,d=2+i%4
  return [t`|2x+${a}|=${d}`,t`x\in\left\{${f(-a-d,2)},${f(d-a,2)}\right\}`,t`2x+${a}=\pm ${d}`,t`2x=-${a}\pm ${d}`]
 },'Il modulo fissa la distanza da zero. L’espressione interna può assumere uno dei due valori opposti indicati.|The absolute value fixes distance from zero. The inner expression can take either of the two opposite values.|El valor absoluto fija la distancia al cero. La expresión interior puede tomar dos valores opuestos.|Der Betrag legt den Abstand zur Null fest. Der innere Ausdruck kann zwei entgegengesetzte Werte annehmen.')
 z(2,'Trova i prezzi $p$ ammessi in euro se lo scarto dal listino $L$ è al massimo il $q$ per cento del listino.|Find permissible prices $p$ in euros if the deviation from list price $L$ is at most $q$ percent of list price.|Halla los precios $p$ admisibles en euros si la desviación del precio de lista $L$ no supera el $q$ por ciento de este.|Bestimme die zulässigen Preise $p$ in Euro bei einer Abweichung vom Listenpreis $L$ um höchstens $q$ Prozent des Listenpreises.',i=>{
  const a=100+50*i,d=4+2*i
  return [t`L=${a},\quad q=${d}`,t`p\in[${a-a*d/100},${a+a*d/100}]`]
 })
 z(3,'Risolvi l’uguaglianza tra i due valori assoluti.|Solve the equality between the two absolute values.|Resuelve la igualdad entre los dos valores absolutos.|Löse die Gleichung mit den beiden Beträgen.',i=>{
  const a=4+i,d=2+i%3
  return [t`|2x-${a}|=|x+${d}|`,t`x\in\left\{${f(a-d,3)},${a+d}\right\}`,t`2x-${a}=x+${d}\ \lor\ 2x-${a}=-x-${d}`,t`x=${a+d}\ \lor\ 3x=${a-d}`]
 },'Due numeri hanno lo stesso valore assoluto quando sono uguali oppure opposti. Risolvi le due equazioni lineari e unisci le soluzioni.|Two numbers have equal absolute values if they are equal or opposite. Solve the two linear equations and combine the solutions.|Dos números tienen el mismo valor absoluto si son iguales u opuestos. Resuelve las dos ecuaciones lineales y reúne las soluciones.|Zwei Zahlen haben denselben Betrag, wenn sie gleich oder entgegengesetzt sind. Löse beide linearen Gleichungen und vereinige die Lösungen.')
}
