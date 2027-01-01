import {laboratorio} from '../../laboratorio.mjs'
const t=String.raw
export default b=>{
 const {parte,serie:z,frazione:f,righe:r,segno:sg}=laboratorio(b)
 parte('ordine','Ordine e distanze sulla retta|Order and distances on the number line|Orden y distancias en la recta|Ordnung und Abstände auf der Zahlengeraden',['numeri-reali'])
 z(1,'Ordina i due saldi dal minore al maggiore.|Order the two balances from least to greatest.|Ordena los dos saldos de menor a mayor.|Ordne die beiden Kontostände der Größe nach, beginnend mit dem kleineren.',i=>{
  const n=2+i,a=t`-\frac{${n}}{${n+1}}`,c=t`-\frac{${n+1}}{${n+2}}`
  return [i%2?t`B=${c},\quad A=${a}`:t`A=${a},\quad B=${c}`,t`${c}<${a}`,t`A=-\frac{${n*(n+2)}}{${(n+1)*(n+2)}},\quad B=-\frac{${(n+1)**2}}{${(n+1)*(n+2)}}`,t`-${(n+1)**2}<-${n*(n+2)}`]
 },'Porta le frazioni allo stesso denominatore positivo. Dei due saldi negativi è minore quello più lontano da zero.|Use a common positive denominator. Of two negative balances, the one farther from zero is smaller.|Usa un denominador común positivo. De dos saldos negativos, el menor es el más alejado de cero.|Bringe die Brüche auf einen gemeinsamen positiven Nenner. Von zwei negativen Kontoständen ist der weiter von null entfernte kleiner.')
 z(2,'Individua sulla retta il punto equidistante dalle due posizioni date e la sua distanza da ciascuna.|Find the point on the number line equidistant from the two given positions and its distance to each.|Halla el punto de la recta equidistante de las dos posiciones y su distancia a cada una.|Bestimme den Punkt auf der Zahlengeraden mit gleichem Abstand zu beiden Positionen und gib diesen Abstand an.',i=>{
  const a=-3-2*i,c=10+i
  return [t`x_A=${a},\quad x_B=${c}`,t`x_M=${f(a+c,2)},\quad d=${f(c-a,2)}`]
 })
 z(3,'Quanti interi sono strettamente compresi fra i due estremi?|How many integers lie strictly between the two endpoints?|¿Cuántos enteros hay estrictamente entre los dos extremos?|Wie viele ganze Zahlen liegen strikt zwischen den beiden Grenzen?',i=>{
  const a=3+i,c=6+i%4
  return [t`-\sqrt{${a*a+2}}<x<\frac{${2*c+1}}2`,t`N=${a+c+1}`,t`-${a+1}<-\sqrt{${a*a+2}}<-${a},\quad ${c}<\frac{${2*c+1}}2<${c+1}`,t`N=${c}-(-${a})+1`]
 },'Confronta il radicando con due quadrati consecutivi. Passando ai valori negativi si inverte l’ordine. Conta gli interi dal primo all’ultimo includendo entrambi e lo zero.|Compare the radicand with consecutive squares. Negating the roots reverses the order. Count from the first integer to the last, including both and zero.|Compara el radicando con dos cuadrados consecutivos. Al negar las raíces se invierte el orden. Cuenta desde el primer entero hasta el último incluyendo ambos y el cero.|Vergleiche den Radikanden mit zwei aufeinanderfolgenden Quadratzahlen. Beim Negieren der Wurzeln kehrt sich die Reihenfolge um. Zähle beide Randzahlen und die Null mit.')

 parte('rapporti','Ripartizioni, tassi e unità|Allocations, rates and units|Repartos, tasas y unidades|Aufteilung, Quoten und Einheiten',['rapporti-percentuali'])
 z(1,'Due reparti si dividono un budget $T$ in euro nel rapporto dato. Trova la quota del secondo.|Two departments split a budget $T$ in euros in the given ratio. Find the second share.|Dos departamentos se reparten un presupuesto $T$ en euros en la razón indicada. Halla la segunda parte.|Zwei Abteilungen teilen ein Budget $T$ in Euro im angegebenen Verhältnis. Bestimme den zweiten Anteil.',i=>{
  const a=2+i%3,d=5+i,k=110+20*i
  return [t`A:B=${a}:${d},\quad T=${(a+d)*k}`,t`B=${d*k}\,\mathrm{EUR}`,t`u=\frac{${(a+d)*k}}{${a}+${d}}=${k}`,t`B=${d}\cdot ${k}`]
 },'La somma dei termini del rapporto dà il numero di quote uguali. Trova il valore di una quota e moltiplicalo per il secondo termine.|Add the ratio terms to get the number of equal parts. Find the value of one part and multiply it by the second term.|Suma los términos de la razón para contar las partes iguales. Calcula el valor de una parte y multiplícalo por el segundo término.|Die Summe der Verhältniswerte ergibt die Anzahl gleicher Teile. Multipliziere den Wert eines Teils mit dem zweiten Verhältniswert.')
 z(2,'Una quota di mercato passa da $p$ a $q$. Calcola prima l’aumento in punti percentuali, poi quello relativo in percentuale.|Market share rises from $p$ to $q$. Find first the increase in percentage points, then the relative percentage increase.|Una cuota de mercado pasa de $p$ a $q$. Calcula primero el aumento en puntos porcentuales y luego el incremento porcentual relativo.|Ein Marktanteil steigt von $p$ auf $q$. Berechne zuerst den Anstieg in Prozentpunkten und dann den relativen Anstieg in Prozent.',i=>{
  const a=10+5*i,d=3+i
  return [t`p=${a}\%,\quad q=${a+d}\%`,t`\left(${d},\ ${f(100*d,a)}\%\right)`]
 })
 z(3,t`In due fasi successive si perde prima il $20\%$ del liquido e poi il $p$ per cento del residuo. Con il volume iniziale $V$ in litri, quante confezioni complete da $v$ millilitri si ottengono?|Two stages remove first $20\%$ of a liquid and then $p$ percent of what remains. Starting with $V$ litres, how many full packs of $v$ millilitres can be filled?|Se pierde primero el $20\%$ del líquido y luego el $p$ por ciento de lo que queda. Con $V$ litros iniciales, ¿cuántos envases completos de $v$ mililitros se llenan?|Zuerst gehen $20\%$ einer Flüssigkeit verloren und anschließend $p$ Prozent des Restes. Ausgehend von $V$ Litern, wie viele volle Packungen zu je $v$ Millilitern lassen sich abfüllen?`,i=>{
  const V=16+3*i,p=5+2*i,v=275+25*(i%3),m=8*V*(100-p),n=Math.floor(m/v)
  return [t`V=${V},\quad p=${p},\quad v=${v}`,t`N=${n}`,t`V_f=1000\cdot ${V}\cdot\frac{80}{100}\cdot\frac{${100-p}}{100}=${m}\,\mathrm{mL}`,t`${m}=${v}\cdot ${n}+${m-n*v}`]
 },'Applica ogni percentuale al volume disponibile in quella fase. Converti in millilitri prima della divisione. Il resto non basta per un’altra confezione.|Apply each percentage to the volume available at that stage. Convert to millilitres before dividing. The remainder cannot fill another pack.|Aplica cada porcentaje al volumen disponible en esa fase. Convierte a mililitros antes de dividir. El resto no alcanza para otro envase.|Wende jeden Prozentsatz auf das in dieser Stufe verfügbare Volumen an. Rechne vor dem Teilen in Milliliter um. Der Rest reicht für keine weitere Packung.')

 parte('insiemi','Intersezioni e coppie ordinate|Intersections and ordered pairs|Intersecciones y pares ordenados|Schnittmengen und geordnete Paare',['insiemi'])
 z(1,t`Quanti elementi appartengono a uno solo fra $A$ e $B$?|How many elements belong to exactly one of $A$ and $B$?|¿Cuántos elementos pertenecen a uno solo de los conjuntos $A$ y $B$?|Wie viele Elemente gehören zu genau einer der Mengen $A$ und $B$?`,i=>{
  const a=16+2*i,d=23+3*i,c=5+i
  return [t`|A|=${a},\quad |B|=${d},\quad |A\cap B|=${c}`,t`N=${a+d-2*c}`,t`|A\setminus B|=${a}-${c},\quad|B\setminus A|=${d}-${c}`,t`N=${a-c}+${d-c}`]
 },'Elimina gli elementi comuni da ciascun gruppo. Le due parti rimaste sono disgiunte, quindi puoi sommare le loro cardinalità.|Remove the common elements from each group. The two parts left are disjoint, so their sizes add.|Retira los elementos comunes de cada grupo. Las dos partes restantes son disjuntas y sus cardinales se suman.|Entferne die gemeinsamen Elemente aus jeder Gruppe. Die verbleibenden Teile sind disjunkt, also addieren sich ihre Anzahlen.')
 z(2,t`Nell’universo $U$ calcola $|A^c\cap B^c|$.|In the universal set $U$ find $|A^c\cap B^c|$.|En el universo $U$ calcula $|A^c\cap B^c|$.|Berechne in der Grundmenge $U$ die Anzahl $|A^c\cap B^c|$.`,i=>{
  const a=28+i,d=21+i,c=4+i%3,u=60+i*4
  return [r(t`|U|=${u},\quad |A|=${a}`,t`|B|=${d},\quad |A\cap B|=${c}`),t`${u-a-d+c}`]
 })
 z(3,t`Quante coppie di $A\times B$ hanno coordinate diverse? Conta anche le coppie che differiscono solo nell’ordine come distinte.|How many pairs in $A\times B$ have different coordinates? Count reversed pairs separately when both are present.|¿Cuántos pares de $A\times B$ tienen coordenadas distintas? Si también aparece el par invertido, cuéntalo por separado.|Wie viele Paare in $A\times B$ haben verschiedene Koordinaten? Zähle vertauschte Paare getrennt, falls beide vorkommen.`,i=>{
  const a=6+i,d=9+i%4,c=2+i%5,u=a+d-c
  return [t`|A|=${a},\quad |B|=${d},\quad |A\cup B|=${u}`,t`N=${a*d-c}`,t`|A\cap B|=${a}+${d}-${u}=${c}`,t`N=${a}\cdot ${d}-${c}`]
 },'Il prodotto cartesiano contiene tutte le scelte ordinate. Ogni elemento comune dà esattamente una coppia con coordinate uguali, da sottrarre.|The Cartesian product contains all ordered choices. Each common element gives exactly one pair with equal coordinates to subtract.|El producto cartesiano contiene todas las elecciones ordenadas. Cada elemento común da exactamente un par de coordenadas iguales que se debe restar.|Das kartesische Produkt enthält alle geordneten Möglichkeiten. Jedes gemeinsame Element liefert genau ein abzuziehendes Paar mit gleichen Koordinaten.')

 parte('polinomi','Fattori, esclusioni e resti|Factors, exclusions and remainders|Factores, exclusiones y restos|Faktoren, Ausschlüsse und Reste',['polinomi'])
 z(1,'Scomponi il trinomio in fattori monici di primo grado.|Factor the trinomial into monic linear factors.|Descompón el trinomio en factores lineales mónicos.|Zerlege das Trinom in normierte Linearfaktoren.',i=>{
  const a=2+i,d=a+3+i%3
  return [t`x^2-${d-a}x-${a*d}`,t`(x+${a})(x-${d})`,t`${a}-${d}=${a-d},\qquad ${a}\cdot(-${d})=-${a*d}`,t`x^2+${a}x-${d}x-${a*d}`]
 },'Cerca due interi con somma uguale al coefficiente lineare e prodotto uguale al termine noto. Scrivi il termine lineare come somma e raccogli a coppie.|Find two integers whose sum is the linear coefficient and whose product is the constant term. Split the linear term and factor by grouping.|Busca dos enteros cuya suma sea el coeficiente lineal y cuyo producto sea el término independiente. Desdobla el término lineal y agrupa por parejas.|Suche zwei ganze Zahlen mit dem linearen Koeffizienten als Summe und dem konstanten Term als Produkt. Zerlege den linearen Term und klammere paarweise aus.')
 z(2,'Riduci la frazione e indica tutti i valori reali esclusi in origine.|Simplify the fraction and list every real value excluded originally.|Simplifica la fracción e indica todos los valores reales excluidos al inicio.|Kürze den Bruch und gib alle ursprünglich ausgeschlossenen reellen Werte an.',i=>{
  const a=3+i,d=a+2
  return [t`\frac{x^2-${a*a}}{x^2+2x-${a*d}}`,t`\frac{x+${a}}{x+${d}},\quad x\notin\{-${d},${a}\}`]
 })
 z(3,'Per quale valore di $k$ il polinomio è divisibile per il fattore indicato?|For which value of $k$ is the polynomial divisible by the given factor?|¿Para qué valor de $k$ es divisible el polinomio por el factor dado?|Für welchen Wert von $k$ ist das Polynom durch den angegebenen Faktor teilbar?',i=>{
  const a=2+i,d=7+2*i
  return [t`P(x)=x^3+kx^2+${d},\quad x+${a}`,t`k=${f(a**3-d,a*a)}`,t`P(-${a})=-${a**3}+${a*a}k+${d}=0`,t`${a*a}k=${a**3}-${d}`]
 },'Il resto della divisione per un fattore lineare monico è il valore del polinomio nello zero del fattore. Imporre resto nullo dà un’equazione lineare nel parametro.|The remainder on division by a monic linear factor is the polynomial evaluated at the factor’s root. Setting this remainder to zero gives a linear equation in the parameter.|El resto al dividir por un factor lineal mónico es el valor del polinomio en la raíz del factor. Igualarlo a cero da una ecuación lineal en el parámetro.|Der Rest bei Division durch einen normierten Linearfaktor ist der Polynomwert an dessen Nullstelle. Setzt man ihn gleich null, erhält man eine lineare Gleichung für den Parameter.')

 parte('radicali','Potenze e radicali|Powers and radicals|Potencias y radicales|Potenzen und Wurzeln',['potenze-radicali'])
 z(1,'Esprimi il valore come frazione ridotta con denominatore positivo.|Write the value as a reduced fraction with positive denominator.|Expresa el valor como fracción irreducible con denominador positivo.|Gib den Wert als gekürzten Bruch mit positivem Nenner an.',i=>{
  const a=2+i,m=2+i%3
  return [t`\frac{(${a}^{-${m}})^2}{${a}^{-${m}}}`,f(1,a**m),t`${a}^{-${2*m}-(-${m})}=${a}^{-${m}}`,t`\frac{1}{${a}^{${m}}}`]
 },'Nella potenza di una potenza moltiplica gli esponenti. Nel quoziente sottrai l’esponente del denominatore, che qui è negativo.|Multiply exponents in a power of a power. In the quotient subtract the denominator’s exponent, which is negative here.|En la potencia de una potencia multiplica los exponentes. En el cociente resta el exponente del denominador, que aquí es negativo.|Beim Potenzieren einer Potenz multiplizierst du die Exponenten. Im Quotienten ziehst du den hier negativen Exponenten des Nenners ab.')
 z(2,'Razionalizza il denominatore e riduci il risultato.|Rationalise the denominator and simplify.|Racionaliza el denominador y simplifica.|Mache den Nenner rational und vereinfache.',i=>{
  const a=[2,3,5,6,7,10,11,13][i],d=2+i
  return [t`\frac{${(a-1)*d}}{\sqrt{${a}}-1}`,t`${d}(\sqrt{${a}}+1)`]
 })
 z(3,'Risolvi nei reali eliminando le eventuali soluzioni estranee.|Solve over the reals and discard any extraneous roots.|Resuelve en los reales y descarta las posibles raíces extrañas.|Löse über den reellen Zahlen und schließe Scheinlösungen aus.',i=>{
  const a=3+i,d=2+i%4,c=d*(d-1)-a
  return [t`\sqrt{x${c?sg(c):''}}=x-${a}`,t`x=${a+d}`,t`u=x-${a}\ge 0,\qquad \sqrt{u+${d*(d-1)}}=u`,t`u^2-u-${d*(d-1)}=(u-${d})(u+${d-1})=0`,t`u=${d},\quad x=${a}+${d}`]
 },'Il secondo membro deve essere non negativo. Con la sostituzione indicata resta una sola radice ammissibile dopo il quadrato. Sostituendola, i due membri coincidono.|The right side must be nonnegative. After the substitution and squaring, only one root is admissible. Substitution back gives equal sides.|El segundo miembro debe ser no negativo. Tras el cambio y la elevación al cuadrado solo queda una raíz admisible. Al sustituirla coinciden ambos miembros.|Die rechte Seite muss nichtnegativ sein. Nach der Substitution und dem Quadrieren bleibt nur eine zulässige Wurzel. Einsetzen bestätigt die Gleichheit.')

 parte('equazioni','Formule e vincoli sulle radici|Formulae and conditions on roots|Fórmulas y condiciones sobre las raíces|Formeln und Bedingungen an Lösungen',['formule-equazioni'])
 z(1,'Ricava il costo fisso $F$ dalla formula del costo medio $C$ per $n$ unità. I costi sono in euro.|Find the fixed cost $F$ from the formula for average cost $C$ for $n$ units. Costs are in euros.|Halla el coste fijo $F$ a partir de la fórmula del coste medio $C$ para $n$ unidades. Los costes están en euros.|Bestimme die Fixkosten $F$ aus der Formel für die Durchschnittskosten $C$ bei $n$ Stück. Die Kosten sind in Euro angegeben.',i=>{
  const a=7+i,n=40+5*i,c=a+6+i%3
  return [t`C=\frac{F+${a}n}{n},\quad C=${c},\quad n=${n}`,t`F=${n*(c-a)}\,\mathrm{EUR}`,t`nC=F+${a}n`,t`F=n(C-${a})=${n}(${c}-${a})`]
 },'Moltiplica il costo medio per il numero di unità per tornare al costo totale. Sottrai il costo variabile di tutte le unità.|Multiply average cost by the number of units to recover total cost. Subtract the variable cost of all units.|Multiplica el coste medio por el número de unidades para recuperar el coste total. Resta el coste variable de todas las unidades.|Multipliziere die Durchschnittskosten mit der Stückzahl, um die Gesamtkosten zu erhalten. Ziehe die variablen Kosten aller Einheiten ab.')
 z(2,'Per quale $k$ l’equazione ha una radice reale doppia? Indica anche la radice.|For which $k$ does the equation have a double real root? Give the root as well.|¿Para qué valor de $k$ tiene la ecuación una raíz real doble? Indica también la raíz.|Für welches $k$ hat die Gleichung eine reelle Doppelwurzel? Gib auch die Lösung an.',i=>{
  const d=2+i,a=2+i%3
  return [t`${a}x^2-${2*d}x+k=0`,t`k=${f(d*d,a)},\quad x=${f(d,a)}`]
 })
 z(3,t`Senza calcolare le singole radici reali $x_1,x_2$, trova $\frac1{x_1}+\frac1{x_2}$.|Without computing the individual real roots $x_1,x_2$, find $\frac1{x_1}+\frac1{x_2}$.|Sin calcular por separado las raíces reales $x_1,x_2$, halla $\frac1{x_1}+\frac1{x_2}$.|Bestimme für die reellen Lösungen $x_1,x_2$ ohne Einzelberechnung den Wert $\frac1{x_1}+\frac1{x_2}$.`,i=>{
  const a=2+i%3,c=5+i,d=3+2*i
  return [t`${a}x^2+${d}x-${c}=0`,f(d,c),t`x_1+x_2=-\frac{${d}}{${a}},\quad x_1x_2=-\frac{${c}}{${a}}`,t`\frac{x_1+x_2}{x_1x_2}=\frac{-${d}}{-${c}}`]
 },'Confronta i coefficienti con quelli della forma fattorizzata. Il prodotto delle radici è negativo, quindi le radici sono reali, distinte e diverse da zero.|Compare coefficients with the factored form. The product of the roots is negative, so they are real, distinct and nonzero.|Compara los coeficientes con los de la forma factorizada. El producto de las raíces es negativo, luego son reales, distintas y no nulas.|Vergleiche die Koeffizienten mit denen der faktorisierten Form. Das negative Produkt der Lösungen zeigt, dass sie reell, verschieden und ungleich null sind.')

 parte('disequazioni','Verso, distanza e segno|Direction, distance and sign|Sentido, distancia y signo|Richtung, Abstand und Vorzeichen',['disequazioni'])
 z(1,'Risolvi la disequazione nei reali.|Solve the inequality over the reals.|Resuelve la inecuación en los reales.|Löse die Ungleichung über den reellen Zahlen.',i=>{
  const a=3+i,d=5+i,c=13+4*i
  return [t`\frac{${c}-${a}x}{${d}}>2`,t`x<${f(c-2*d,a)}`,t`${c}-${a}x>${2*d}`,t`-${a}x>${2*d-c}`]
 },'Il denominatore è positivo, perciò il primo prodotto conserva il verso. La divisione finale per un coefficiente negativo lo inverte.|The denominator is positive, so multiplying by it keeps the direction. The final division by a negative coefficient reverses it.|El denominador es positivo y al multiplicar por él se conserva el sentido. La división final por un coeficiente negativo lo invierte.|Der Nenner ist positiv, daher bleibt die Richtung beim Multiplizieren erhalten. Durch die abschließende Division durch einen negativen Koeffizienten kehrt sie sich um.')
 z(2,'Trova gli intervalli reali che soddisfano la condizione di distanza.|Find the real intervals satisfying the distance condition.|Halla los intervalos reales que cumplen la condición de distancia.|Bestimme die reellen Intervalle, die die Abstandsbedingung erfüllen.',i=>{
  const a=4+i,d=7+2*i
  return [t`|3x-${a}|\ge ${d}`,t`(-\infty,${f(a-d,3)}]\cup[${f(a+d,3)},+\infty)`]
 })
 z(3,'Determina l’insieme soluzione mantenendo tutte le esclusioni della frazione iniziale.|Find the solution set, retaining every exclusion from the original fraction.|Halla el conjunto solución manteniendo todas las exclusiones de la fracción inicial.|Bestimme die Lösungsmenge unter Beachtung aller Definitionslücken des ursprünglichen Bruchs.',i=>{
  const a=2+i,d=a+3,c=2+i%4
  return [t`\frac{(x-${d})(x+${c})}{x-${a}}\le0`,t`(-\infty,-${c}]\cup(${a},${d}]`,t`-${c}<${a}<${d},\qquad x\ne ${a}`,t`x\in(-\infty,-${c})\cup(${a},${d})\Rightarrow\frac{(x-${d})(x+${c})}{x-${a}}<0`]
 },'A destra dell’ultimo zero il quoziente è positivo. Ogni fattore cambia segno una sola volta e in un punto diverso. Aggiungi i due zeri del numeratore e lascia escluso quello del denominatore.|To the right of the last zero the quotient is positive. Each factor changes sign once at a different point. Include both zeros of the numerator and exclude the denominator’s zero.|A la derecha del último cero el cociente es positivo. Cada factor cambia de signo una sola vez en un punto distinto. Incluye ambos ceros del numerador y excluye el del denominador.|Rechts der letzten Nullstelle ist der Quotient positiv. Jeder Faktor wechselt sein Vorzeichen genau einmal an einer anderen Stelle. Nimm die beiden Zählernullstellen auf und schließe die Nennernullstelle aus.')

 parte('sistemi','Sistemi e coppie ammissibili|Systems and admissible pairs|Sistemas y pares admisibles|Gleichungssysteme und zulässige Paare',['sistemi'])
 z(1,'Determina il prezzo unitario $x$ e il prezzo unitario $y$ in euro dai due totali.|Find unit prices $x$ and $y$ in euros from the two totals.|Determina los precios unitarios $x$ e $y$ en euros a partir de los dos totales.|Bestimme die Stückpreise $x$ und $y$ in Euro aus den beiden Gesamtbeträgen.',i=>{
  const x=4+i,y=8+i%4,a=2*x+3*y,d=3*x+2*y
  return [t`\begin{cases}2x+3y=${a}\\3x+2y=${d}\end{cases}`,t`(x,y)=(${x},${y})`,t`5x=3\cdot ${d}-2\cdot ${a}=${5*x}`,t`x=${x},\quad y=\frac{${a}-2\cdot ${x}}3`]
 },'Triplica la seconda equazione e sottrai il doppio della prima. I termini in $y$ si cancellano. Sostituisci il valore ottenuto nella prima equazione.|Triple the second equation and subtract twice the first. The terms in $y$ cancel. Substitute the result into the first equation.|Triplica la segunda ecuación y resta el doble de la primera. Se cancelan los términos en $y$. Sustituye el valor obtenido en la primera ecuación.|Verdreifache die zweite Gleichung und ziehe das Doppelte der ersten ab. Die Terme mit $y$ fallen weg. Setze das Ergebnis in die erste Gleichung ein.')
 z(2,'Per quale $k$ le rette sono parallele e distinte?|For which $k$ are the lines parallel and distinct?|¿Para qué valor de $k$ son las rectas paralelas y distintas?|Für welches $k$ sind die Geraden parallel und verschieden?',i=>{
  const a=2+i,d=3+i%3
  return [t`\begin{cases}${a}x-y=4\\kx-${d}y=${4*d+1}\end{cases}`,t`k=${a*d}`]
 })
 z(3,'Trova tutte le coppie reali ordinate che soddisfano il sistema.|Find all ordered real pairs satisfying the system.|Halla todos los pares ordenados reales que satisfacen el sistema.|Bestimme alle geordneten reellen Zahlenpaare, die das System erfüllen.',i=>{
  const a=2+i,d=a+1+i%3
  return [t`\begin{cases}x+y=${a+d}\\x^2+y^2=${a*a+d*d}\end{cases}`,t`\{(${a},${d}),(${d},${a})\}`,t`2xy=(x+y)^2-(x^2+y^2)=${(a+d)**2}-${a*a+d*d}`,t`u^2-${a+d}u+${a*d}=(u-${a})(u-${d})=0`]
 },'Dalla somma e dalla somma dei quadrati risali al prodotto. Le due incognite sono radici della stessa equazione di secondo grado. Lo scambio di coordinate preserva entrambe le condizioni.|Recover the product from the sum and the sum of squares. Both unknowns are roots of the same quadratic equation. Swapping coordinates preserves both conditions.|Deduce el producto a partir de la suma y la suma de cuadrados. Las incógnitas son raíces de la misma ecuación cuadrática. Intercambiar las coordenadas conserva ambas condiciones.|Ermittle das Produkt aus Summe und Quadratsumme. Beide Unbekannten sind Lösungen derselben quadratischen Gleichung. Vertauschen der Koordinaten erhält beide Bedingungen.')
}
