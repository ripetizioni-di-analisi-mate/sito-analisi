import {laboratorio} from '../../laboratorio.mjs'
import {geometria} from '../../figure-scuola.mjs'
const t=String.raw
export default b=>{
 const {parte,serie:z,frazione:f,righe:r}=laboratorio(b)
 const {figura}=geometria(b)
 parte('equivalenza','Soluzioni ed equivalenza|Solutions and equivalence|Soluciones y equivalencia|Lösungen und Äquivalenz',['equazione','principi-di-equivalenza','equazione-primo-grado','metodi-rapidi'])
 z(1,'Trova $k$ affinché il valore proposto sia soluzione.|Find $k$ so the given value is a solution.|Halla $k$ para que el valor dado sea solución.|Bestimme $k$ so, dass der angegebene Wert eine Lösung ist.',i=>{
  const a=3+i,d=2+i%4
  return [t`${a}x+k=7,\quad x=-${d}`,t`k=${7+a*d}`,t`${a}\cdot(-${d})+k=7`,t`k=7+${a*d}`]
 },'Sostituisci la soluzione indicata e isola il parametro.|Substitute the proposed solution and isolate the parameter.|Sustituye la solución propuesta y aísla el parámetro.|Setze die vorgegebene Lösung ein und stelle nach dem Parameter um.')
 z(2,'Risolvi l’equazione lineare.|Solve the linear equation.|Resuelve la ecuación lineal.|Löse die lineare Gleichung.',i=>{
  const a=4+i,d=3+i%3
  return [t`\frac{x+${a}}{${d}}=${a}-x`,t`x=${f(a*(d-1),d+1)}`]
 })
 z(3,'Per quale $k$ l’equazione è impossibile?|For which $k$ is there no solution?|¿Para qué valor de $k$ no hay solución?|Für welches $k$ gibt es keine Lösung?',i=>{
  const a=3+i,d=2+i%3
  return [t`k(x-2)=${a}x+${d}`,t`k=${a}`,t`(k-${a})x=${d}+2k`,t`k=${a}\Rightarrow 0x=${d+2*a}`]
 },'Annulla il coefficiente dell’incognita. Il secondo membro resta positivo. Per ogni altro parametro si può dividere per il coefficiente.|Set the coefficient of the unknown to zero. The right side stays positive. For every other parameter you can divide by the coefficient.|Anula el coeficiente de la incógnita. El segundo miembro sigue siendo positivo. Para los demás parámetros se puede dividir por el coeficiente.|Setze den Koeffizienten der Unbekannten gleich null. Die rechte Seite bleibt positiv. Bei jedem anderen Parameterwert ist die Division durch den Koeffizienten möglich.')

 parte('quadratiche','Radici doppie e radici distinte|Repeated and distinct roots|Raíces dobles y distintas|Doppelte und verschiedene Nullstellen',['discriminante','formula-risolutiva','formula-ridotta','somma-e-prodotto','equazioni-pure-e-spurie','controlli-rapidi'])
 z(1,'Trova entrambe le radici reali.|Find both real roots.|Halla ambas raíces reales.|Bestimme beide reellen Lösungen.',i=>{
  const a=2+i,d=2*a+1
  return [t`${a*a}x^2-${d*d}=0`,t`x=\pm ${f(d,a)}`,t`x^2=\frac{${d*d}}{${a*a}}`,t`|x|=\frac{${d}}{${a}}`]
 },'Estrai la radice del rapporto di due quadrati. Sono ammissibili entrambi i segni.|Take the square root of the ratio of squares. Both signs are possible.|Extrae la raíz del cociente de cuadrados. Ambos signos son posibles.|Ziehe die Wurzel aus dem Quotienten der Quadrate. Beide Vorzeichen sind möglich.')
 z(2,'Trova il valore di $k$ per cui esiste una radice doppia.|Find $k$ giving a double root.|Halla $k$ para que exista una raíz doble.|Bestimme $k$ für eine doppelte Nullstelle.',i=>{
  const a=3+i,d=2+i%3
  return [t`${d}x^2+${2*a}x+k=0`,t`k=${f(a*a,d)}`]
 })
 z(3,'Calcola la distanza fra le radici reali senza approssimare.|Find the exact distance between the real roots.|Calcula la distancia exacta entre las raíces reales.|Berechne den exakten Abstand der reellen Lösungen.',i=>{
  const a=3+i,d=[2,3,5,6,7,10,11,13,14][i]
  return [t`x^2-${2*a}x+${a*a-d}=0`,t`2\sqrt{${d}}`,t`(x-${a})^2=${d}`,t`x_{1,2}=${a}\pm\sqrt{${d}}`]
 },'Completa il quadrato. Le soluzioni distano dal loro punto medio della stessa quantità. Raddoppia tale distanza.|Complete the square. Each solution is equally far from the midpoint. Double that distance.|Completa el cuadrado. Las soluciones equidistan del punto medio. Duplica esa distancia.|Ergänze zum Quadrat. Beide Lösungen sind gleich weit vom Mittelpunkt entfernt. Verdopple diesen Abstand.')

 parte('fratte','Equazioni fratte e radici escluse|Rational equations and excluded roots|Ecuaciones fraccionarias y raíces excluidas|Bruchgleichungen und ausgeschlossene Lösungen',['equazioni-fratte','fratte-secondo-grado'])
 z(1,'Risolvi nel dominio reale.|Solve over the reals.|Resuelve en el dominio real.|Löse im reellen Definitionsbereich.',i=>{
  const a=2+i,d=3+i%3
  return [t`\frac{x+${a}}{x-${d}}=-1`,t`x=${f(d-a,2)}`,t`x\ne ${d},\quad x+${a}=${d}-x`,t`2x=${d}-${a}`]
 },'Escludi lo zero del denominatore e distribuisci il segno meno su tutta la parentesi.|Exclude the denominator root and distribute the minus sign across the whole bracket.|Excluye la raíz del denominador y distribuye el signo menos en todo el paréntesis.|Schließe die Nullstelle des Nenners aus und verteile das Minus auf die ganze Klammer.')
 z(2,'Trova tutte le soluzioni reali.|Find all real solutions.|Halla todas las soluciones reales.|Bestimme alle reellen Lösungen.',i=>{
  const a=2+i,d=a+3
  return [t`x+\frac{${a*d}}{x}=${a+d}`,t`x\in\{${a},${d}\}`]
 })
 z(3,'Indica la soluzione valida e il candidato escluso.|State the valid solution and the excluded candidate.|Indica la solución válida y el candidato excluido.|Gib die gültige Lösung und den ausgeschlossenen Kandidaten an.',i=>{
  const a=3+i,d=2+i%3,k=2*a+d
  return [t`\frac{x^2-${a*a}}{x-${a}}=${k}`,t`x=${a+d},\quad x\ne ${a}`,t`x\ne ${a},\quad x^2-${k}x+${a*(a+d)}=0`,t`(x-${a})(x-${a+d})=0`]
 },'Moltiplicando per il denominatore ottieni un trinomio. Scarta la radice che annulla il denominatore originale.|Clearing the denominator yields a quadratic. Reject the root that makes the original denominator zero.|Al eliminar el denominador obtienes un trinomio. Descarta la raíz que anula el denominador original.|Nach dem Beseitigen des Nenners entsteht eine quadratische Gleichung. Verwirf die Nullstelle des ursprünglichen Nenners.')

 parte('intervalli','Verso e intersezione dei vincoli|Inequality direction and intersection|Sentido e intersección de las desigualdades|Ungleichungsrichtung und Schnittmengen',['disequazione','principi-disequazioni','segno-trinomio','sistemi-disequazioni'])
 z(1,'Isola $x$ controllando il verso.|Isolate $x$ and check the direction.|Despeja $x$ y revisa el sentido.|Stelle nach $x$ um und prüfe die Richtung.',i=>{
  const a=10+2*i,d=3+i%4
  return [t`${a}-${d}x>3`,t`x<${f(a-3,d)}`,t`-${d}x>-${a-3}`,t`x<\frac{-${a-3}}{-${d}}`]
 },'Sottrai il termine costante e inverti il verso quando dividi per il numero negativo.|Subtract the constant and reverse the inequality when dividing by a negative number.|Resta la constante e invierte el sentido al dividir por un número negativo.|Subtrahiere die Konstante und kehre die Richtung bei der Division durch die negative Zahl um.')
 z(2,'Trova l’insieme soluzione reale.|Find the real solution set.|Halla el conjunto de soluciones reales.|Bestimme die reelle Lösungsmenge.',i=>{
  const a=3+i,d=[2,0,-1,-4][i%4],u=Math.sqrt(Math.max(0,-d))
  const soluzione=d>0?t`\mathbb R`:d===0?t`\mathbb R\setminus\{-${a}\}`:t`(-\infty,-${a+u})\cup(-${a-u},+\infty)`
  return [t`x^2+${2*a}x+${a*a+d}>0`,soluzione]
 })
 z(3,'Interseca i due insiemi soluzione.|Intersect the two solution sets.|Interseca los dos conjuntos solución.|Bilde die Schnittmenge der beiden Lösungsmengen.',i=>{
  const a=2+i,d=a+3
  return [t`\begin{cases}x^2>${a*a}\\-${d}\le x<${d}\end{cases}`,t`[-${d},-${a})\cup(${a},${d})`,t`x<-${a}\ \lor\ x>${a}`,t`[-${d},${d})\setminus[-${a},${a}]`]
 },'Dal secondo intervallo elimina tutti i punti tra le radici della prima disequazione, comprese le radici. Dei due estremi esterni solo quello sinistro è incluso.|Remove the closed interval between the two roots from the second interval. Only the left outer endpoint is included.|Quita del segundo intervalo el tramo cerrado entre las dos raíces. De los extremos exteriores solo se incluye el izquierdo.|Entferne aus dem zweiten Intervall das abgeschlossene Stück zwischen den beiden Nullstellen. Von den äußeren Grenzen ist nur die linke enthalten.')

 parte('segni','Segno di prodotti e rapporti|Signs of products and ratios|Signo de productos y cocientes|Vorzeichen von Produkten und Quotienten',['disequazioni-prodotto','disequazioni-fratte'])
 z(1,'Risolvi usando i segni dei fattori.|Solve using the factor signs.|Resuelve usando los signos de los factores.|Löse mit den Vorzeichen der Faktoren.',i=>{
  const a=3+i,d=2+i%4
  return [t`(x+${a})(${d}-x)\ge0`,t`[-${a},${d}]`,t`x+${a}\ge0\iff x\ge -${a}`,t`${d}-x\ge0\iff x\le ${d}`]
 },'Fra i due zeri entrambi i fattori sono positivi. Fuori da questo intervallo hanno segni opposti. Includi gli zeri.|Both factors are positive between the roots. Outside this interval their signs differ. Include the roots.|Entre las raíces ambos factores son positivos. Fuera tienen signos opuestos. Incluye las raíces.|Zwischen den Nullstellen sind beide Faktoren positiv. Außerhalb haben sie verschiedene Vorzeichen. Schließe die Nullstellen ein.')
 z(2,'Risolvi trattando lo zero doppio separatamente.|Solve by treating the double root separately.|Resuelve tratando la raíz doble por separado.|Betrachte die doppelte Nullstelle beim Lösen gesondert.',i=>{
  const a=3+i,d=2+i%3
  return [t`(x-${a})^2(x+${d})\le0`,t`(-\infty,-${d}]\cup\{${a}\}`]
 })
 z(3,'Risolvi la disequazione fratta conservando le esclusioni.|Solve the rational inequality and retain the exclusions.|Resuelve la inecuación fraccionaria manteniendo las exclusiones.|Löse die Bruchungleichung und behalte die Ausschlüsse bei.',i=>{
  const a=2+i,d=a+3
  return [t`\frac{x^2-${a*a}}{(x-${a})(x-${d})}<0`,t`(-${a},${a})\cup(${a},${d})`,t`x\notin\{${a},${d}\},\quad\frac{x+${a}}{x-${d}}<0`,t`-${a}<x<${d},\quad x\ne ${a}`]
 },'Il rapporto ridotto è negativo tra lo zero del numeratore e quello del denominatore. Rimuovi anche il punto perso nella semplificazione.|The reduced ratio is negative between the roots of the numerator and denominator. Remove the point lost in cancellation as well.|El cociente reducido es negativo entre las raíces del numerador y del denominador. Quita también el punto perdido al simplificar.|Der gekürzte Bruch ist zwischen den Nullstellen von Zähler und Nenner negativ. Entferne zusätzlich die Nullstelle des gekürzten Faktors.')

 parte('sistemi','Riduzione e determinanti|Elimination and determinants|Reducción y determinantes|Elimination und Determinanten',['sistema-lineare','metodo-riduzione','regola-di-cramer'])
 z(1,'Risolvi sommando le due equazioni.|Solve by adding the equations.|Resuelve sumando las ecuaciones.|Löse durch Addition beider Gleichungen.',i=>{
  const a=3+i,d=2+i%4
  return [t`\begin{cases}2x+y=${2*a+d}\\x-y=${a-d}\end{cases}`,t`(${a},${d})`,t`3x=${3*a}\Rightarrow x=${a}`,t`y=${a}-${a-d}`]
 },'Nella somma si elimina la seconda incognita. Ricavala poi dalla seconda equazione.|Adding eliminates the second variable. Recover it from the second equation.|Al sumar se elimina la segunda incógnita. Despéjala después en la segunda ecuación.|Beim Addieren fällt die zweite Variable weg. Bestimme sie dann aus der zweiten Gleichung.')
 z(2,'Per quale $k$ il sistema non ha una soluzione unica?|For which $k$ does the system fail to have a unique solution?|¿Para qué valor de $k$ el sistema no tiene una solución única?|Für welches $k$ besitzt das System keine eindeutige Lösung?',i=>{
  const a=2+i,d=3+i%3
  return [t`\begin{cases}x+${a}y=1\\${d}x+ky=0\end{cases}`,t`k=${a*d}`]
 })
 z(3,'Usa la regola di Cramer per trovare la sola coordinata $y$.|Use Cramer’s rule to find only the $y$ coordinate.|Usa la regla de Cramer para hallar solo la coordenada $y$.|Bestimme nur die Koordinate $y$ mit der Cramerschen Regel.',i=>{
  const a=3+i,d=2+i%4
  return [t`\begin{cases}${a}x+2y=1\\-x+${d}y=5\end{cases}`,t`y=${f(5*a+1,a*d+2)}`,t`D=${a}\cdot ${d}-2(-1)=${a*d+2}`,t`D_y=${a}\cdot5-1(-1)=${5*a+1}`]
 },'Sostituisci la seconda colonna con i termini noti. Dividi il nuovo determinante per quello del sistema, che è positivo.|Replace the second column with the constants. Divide the new determinant by the positive determinant of the system.|Sustituye la segunda columna por los términos independientes. Divide el nuevo determinante por el del sistema, que es positivo.|Ersetze die zweite Spalte durch die rechte Seite. Teile die neue Determinante durch die positive Determinante des Systems.')

 parte('secondo','Sistemi di secondo grado|Quadratic systems|Sistemas de segundo grado|Quadratische Gleichungssysteme',['metodo-sostituzione','sistemi-secondo-grado'])
 z(1,'Trova entrambe le coppie ordinate.|Find both ordered pairs.|Halla ambos pares ordenados.|Bestimme beide geordneten Paare.',i=>{
  const a=2+i,d=a+4
  return [t`\begin{cases}x+y=${a+d}\\xy=${a*d}\end{cases}`,t`\{(${a},${d}),(${d},${a})\}`,t`y=${a+d}-x,\quad x(${a+d}-x)=${a*d}`,t`(x-${a})(x-${d})=0`]
 },'Sostituisci la somma nel prodotto per ottenere il trinomio. Lo scambio fra le due coordinate dà la seconda coppia.|Use the sum to eliminate one variable from the product. Swapping the two coordinates gives the second pair.|Usa la suma para eliminar una variable del producto. Intercambia las coordenadas para obtener el segundo par.|Nutze die Summe, um eine Variable im Produkt zu ersetzen. Vertausche die Koordinaten für das zweite Paar.')
 z(2,'Somma le ordinate dei due punti di intersezione.|Add the ordinates of the two intersections.|Suma las ordenadas de los dos puntos de intersección.|Addiere die beiden y-Koordinaten der Schnittpunkte.',i=>{
  const a=2+i,d=3+i%4
  return [t`\begin{cases}y=x^2\\y=${a}x+${d}\end{cases}`,t`y_1+y_2=${a*a+2*d}`]
 })
 z(3,'Trova la coppia con la prima coordinata maggiore.|Find the pair whose first coordinate exceeds its second.|Halla el par cuya primera coordenada supera a la segunda.|Finde das Paar, dessen erste Koordinate größer als die zweite ist.',i=>{
  const d=2+i,a=d+3
  return [t`\begin{cases}x+y=${a+d}\\x^2+y^2=${a*a+d*d}\end{cases}`,t`(${a},${d})`,t`2xy=${a+d}^2-${a*a+d*d}=${2*a*d}`,t`x^2-${a+d}x+${a*d}=(x-${d})(x-${a})=0`]
 },'Il quadrato della somma permette di trovare il prodotto. Ricostruisci i due numeri e assegna il maggiore alla prima coordinata.|The square of the sum gives the product. Recover both numbers and put the larger one first.|El cuadrado de la suma permite hallar el producto. Recupera los dos números y coloca primero el mayor.|Aus dem Quadrat der Summe ergibt sich das Produkt. Bestimme beide Zahlen und setze die größere an die erste Stelle.')

 parte('modelli','Dal testo al modello|From words to equations|Del enunciado al modelo|Vom Text zur Gleichung',['problemi-equazioni'])
 z(1,'Un laboratorio ha spese fisse $F$ e guadagna $m$ euro per pezzo prima di tali spese. Quanti pezzi servono per un utile netto di $U$ euro?|A workshop has fixed costs $F$ and earns $m$ euros per item before those costs. How many items yield a net profit of $U$ euros?|Un taller tiene costes fijos $F$ y gana $m$ euros por pieza antes de esos costes. ¿Cuántas piezas dan un beneficio neto de $U$ euros?|Eine Werkstatt hat Fixkosten $F$ und erzielt vor deren Abzug $m$ Euro pro Stück. Wie viele Stück ergeben $U$ Euro Reingewinn?',i=>{
  const a=4+i,d=20+3*i
  return [t`F=${12*a},\quad m=${a},\quad U=${d*a}`,t`q=${12+d}`,t`${a}q-${12*a}=${a*d}`,t`${a}q=${(d+12)*a}`]
 },'Aggiungi i costi fissi all’utile desiderato. Dividi per il margine di un pezzo.|Add fixed costs to the target profit. Divide by the margin on one item.|Suma los costes fijos al beneficio deseado. Divide por el margen de una pieza.|Addiere die Fixkosten zum angestrebten Gewinn. Teile durch den Deckungsbeitrag pro Stück.')
 z(2,'Un negozio vende $N$ pacchi da tre o da otto penne, per un totale di $P$ penne. Quanti pacchi da otto vende?|A shop sells $N$ packs of three or eight pens, totalling $P$ pens. How many packs of eight are sold?|Una tienda vende $N$ paquetes de tres u ocho bolígrafos, con $P$ bolígrafos en total. ¿Cuántos paquetes de ocho vende?|Ein Geschäft verkauft $N$ Packungen mit drei oder acht Stiften, insgesamt $P$ Stifte. Wie viele Achterpackungen verkauft es?',i=>{
  const a=32+2*i,d=12+i
  return [t`N=${a},\quad P=${3*a+5*d}`,String(d)]
 })
 z(3,'Un cartello rettangolare ha area $A$ in centimetri quadrati. La base supera l’altezza di $d$ centimetri. Trova il perimetro.|A rectangular sign has area $A$ in square centimetres. Its width exceeds its height by $d$ centimetres. Find its perimeter.|Un cartel rectangular tiene área $A$ en centímetros cuadrados. Su base supera a la altura en $d$ centímetros. Halla el perímetro.|Ein rechteckiges Schild hat die Fläche $A$ in Quadratzentimetern. Es ist $d$ Zentimeter breiter als hoch. Bestimme den Umfang.',i=>{
  const a=24+3*i,d=6+i
  return [t`A=${a*(a+d)},\quad d=${d}`,t`P=${2*(2*a+d)}\,\mathrm{cm}`,t`x(x+${d})=${a*(a+d)}`,t`(x-${a})(x+${a+d})=0`,t`x=${a},\quad x+${d}=${a+d}`]
 },'Chiama x l’altezza. Dal prodotto dei lati ricava l’unica radice positiva. Raddoppia la somma delle due lunghezze.|Let x be the height. The product of the sides gives a single positive root. Double the sum of the lengths.|Llama x a la altura. El producto de los lados da una única raíz positiva. Duplica la suma de las longitudes.|Bezeichne die Höhe mit x. Das Produkt der Seiten liefert eine einzige positive Lösung. Verdopple die Summe beider Seitenlängen.',
 figura('Dimensioni del cartello|Dimensions of the sign|Dimensiones del cartel|Abmessungen des Schilds','0,0 5,0 5,4 0,4 0,0','2.5,-0.5,x+d;-0.5,2,x;2.5,2,A'))
}
