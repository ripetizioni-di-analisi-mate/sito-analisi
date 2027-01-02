import {laboratorio} from '../../laboratorio.mjs'
import {geometria} from '../../figure-scuola.mjs'
const t=String.raw
export default b=>{
 const {parte,serie:z,frazione:f,dec}=laboratorio(b)
 const {figura}=geometria(b)
 parte('retta','Decimali e ordinamento|Decimals and order|Decimales y orden|Dezimalzahlen und Ordnung',['insiemi-numerici','numeri-decimali','frazione-generatrice','retta-reale'])
 z(1,'Trasforma il decimale finito in frazione ridotta.|Convert the terminating decimal to a fraction in lowest terms.|Convierte el decimal finito en fracción irreducible.|Schreibe die endliche Dezimalzahl als vollständig gekürzten Bruch.',i=>{
  const a=125+150*i
  return [dec(a/1000),f(a,1000),t`\frac{${a}}{1000}`,t`\frac{${a/25}}{40}`]
 },'Tre cifre decimali indicano millesimi. Dividi entrambi i termini per venticinque e continua a ridurre finché sono coprimi.|Three decimal places represent thousandths. Divide both terms by twenty-five and keep reducing until they are coprime.|Tres cifras decimales indican milésimas. Divide ambos términos por veinticinco y sigue simplificando hasta que sean coprimos.|Drei Nachkommastellen stehen für Tausendstel. Teile Zähler und Nenner durch fünfundzwanzig und kürze weiter, bis sie teilerfremd sind.')
 z(2,'Converti in frazione. La barra copre le due cifre periodiche.|Convert to a fraction. The bar covers the two repeating digits.|Convierte en fracción. La barra cubre las dos cifras periódicas.|Schreibe als Bruch. Der Strich kennzeichnet die beiden periodischen Ziffern.',i=>{
  const a=2+i,d=13+10*i
  return [[',','.',',',','].map(sep=>t`${a}\text{${sep}}\overline{${d}}`),f(99*a+d,99)]
 })
 z(3,'Ordina i valori crescenti usando le lettere.|Put the values in increasing order using their letters.|Ordena los valores de menor a mayor usando las letras.|Ordne die Werte aufsteigend mithilfe ihrer Buchstaben.',i=>{
  const n=2+i,h=[t`${n}`,t`\sqrt{${n*n+n}}`,t`\frac{${2*n+1}}{2}`],k=i%3
  return [t`A=${h[k]},\quad B=${h[(k+1)%3]},\quad C=${h[(k+2)%3]}`,['A<B<C','C<A<B','B<C<A'][k],t`${n}^2=${n*n}<${n*n+n}`,t`${n*n+n}<\frac{${(2*n+1)**2}}4=\left(\frac{${2*n+1}}2\right)^2`]
 },'Per valori positivi il quadrato conserva l’ordine. Il radicando supera il primo quadrato e dista un quarto da quello maggiore.|Squaring positive values preserves order. The radicand exceeds the smaller square and falls one quarter short of the larger one.|Elevar al cuadrado números positivos conserva el orden. El radicando supera el cuadrado menor y queda un cuarto por debajo del mayor.|Bei positiven Zahlen bleibt beim Quadrieren die Ordnung erhalten. Der Radikand liegt über dem kleineren Quadrat und ein Viertel unter dem größeren.')

 parte('divisori','Divisibilità e lotti|Divisibility and batches|Divisibilidad y lotes|Teilbarkeit und Lose',['divisori-e-multipli','criteri-di-divisibilita','mcd-e-mcm'])
 z(1,'Trova la cifra $d$ che rende il numero di tre cifre divisibile per nove.|Find digit $d$ making the three-digit number divisible by nine.|Halla la cifra $d$ que hace divisible por nueve el número de tres cifras.|Bestimme die Ziffer $d$, mit der die dreistellige Zahl durch neun teilbar ist.',i=>{
  const a=1+i,c=i===7?2:1,d=(9-(a+c)%9)%9
  return [t`\overline{${a}d${c}}`,t`d=${d}`,t`${a}+d+${c}=${a+c}+d`,t`${a+c}+d=${a+c+d}`]
 },'Il numero è divisibile per nove quando lo è la somma delle cifre. Cerca il multiplo raggiungibile aggiungendo una sola cifra.|A number is divisible by nine when its digit sum is. Find the multiple reachable by adding a single digit.|Un número es divisible por nueve cuando lo es la suma de sus cifras. Busca el múltiplo alcanzable añadiendo una sola cifra.|Eine Zahl ist durch neun teilbar, wenn ihre Quersumme es ist. Suche das Vielfache, das durch Addieren einer Ziffer erreichbar ist.')
 z(2,'Si usano tutti gli $a$ quaderni e le $b$ penne per confezionare kit identici. Quanti kit si possono fare al massimo?|All $a$ notebooks and $b$ pens go into identical kits. What is the greatest possible number of kits?|Se usan los $a$ cuadernos y los $b$ bolígrafos en lotes idénticos. ¿Cuántos lotes se pueden hacer como máximo?|Alle $a$ Hefte und $b$ Stifte werden auf gleiche Pakete verteilt. Wie viele Pakete sind höchstens möglich?',i=>{
  const k=3+i
  return [t`a=${8*k},\quad b=${15*k}`,String(k)]
 })
 z(3,'La stessa tiratura si può imballare esattamente sia in pacchi da $a$ copie sia in pacchi da $b$. Trova la minima tiratura strettamente maggiore di $L$.|A print run fits exactly into packs of either $a$ or $b$ copies. Find the smallest run strictly above $L$.|Una tirada puede envasarse sin resto en paquetes de $a$ o de $b$ copias. Halla la tirada mínima estrictamente mayor que $L$.|Eine Auflage passt ohne Rest in Pakete zu $a$ oder $b$ Exemplaren. Bestimme die kleinste Auflage strikt über $L$.',i=>{
  const k=2+i,l=100+50*i,m=12*k,n=Math.floor(l/m)+1
  return [t`a=${3*k},\quad b=${4*k},\quad L=${l}`,t`N=${m*n}`,t`m=\frac{${3*k}\cdot ${4*k}}{${k}}=${m}`,t`${m*(n-1)}\le ${l}<${m*n}`]
 },'Dividi il prodotto delle capienze per il massimo comune divisore. Ottieni il minimo comune multiplo. Scegli il primo suo multiplo che supera la soglia.|Divide the product of pack sizes by their greatest common divisor to get their least common multiple. Select its first multiple above the threshold.|Divide el producto de las capacidades por su máximo común divisor para obtener el mínimo común múltiplo. Elige el primer múltiplo que supere el límite.|Teile das Produkt der Packungsgrößen durch ihren größten gemeinsamen Teiler. Wähle vom kleinsten gemeinsamen Vielfachen das erste Vielfache über der Grenze.')

 parte('frazioni','Frazioni e priorità|Fractions and order of operations|Fracciones y prioridad|Brüche und Rechenreihenfolge',['frazioni-equivalenti','operazioni-frazioni','ordine-delle-operazioni'])
 z(1,'Trova il numeratore mancante.|Find the missing numerator.|Halla el numerador que falta.|Bestimme den fehlenden Zähler.',i=>{
  const a=4+i,d=5+i%3
  return [t`\frac{${a}}{${a+3}}=\frac{N}{${(a+3)*d}}`,t`N=${a*d}`,t`${(a+3)*d}=${a+3}\cdot ${d}`,t`N=${a}\cdot ${d}`]
 },'Il fattore che moltiplica il denominatore deve moltiplicare anche il numeratore.|Scale the numerator by the same factor as the denominator.|Multiplica el numerador por el mismo factor que el denominador.|Multipliziere Zähler und Nenner mit demselben Faktor.')
 z(2,'Calcola esattamente rispettando le priorità.|Evaluate exactly in the correct order.|Calcula exactamente respetando la prioridad.|Berechne exakt in der richtigen Reihenfolge.',i=>{
  const a=2+i,b=3+i%3
  return [t`1-\left(\frac{${a}}{${a+1}}\right)^2\div\frac{${a}}{${b}}`,f((a+1)**2-a*b,(a+1)**2)]
 })
 z(3,'Un fondo destina una frazione $a$ alla ricerca e una frazione $b$ del residuo alla formazione. La disponibilità finale è $R$ euro. Trova il capitale iniziale.|A fund allocates fraction $a$ to research and fraction $b$ of the remainder to training. The final balance is $R$ euros. Find the initial capital.|Un fondo destina la fracción $a$ a investigación y la fracción $b$ del resto a formación. Quedan $R$ euros. Halla el capital inicial.|Ein Fonds verwendet den Anteil $a$ für Forschung und den Anteil $b$ des Rests für Weiterbildung. Es bleiben $R$ Euro. Bestimme das Anfangskapital.',i=>{
  const d=3+i,e=4+i%3,k=75+5*i
  return [t`a=\frac1{${d}},\quad b=\frac1{${e}},\quad R=${k*(d-1)*(e-1)}`,t`C=${k*d*e}\,\mathrm{EUR}`,t`R=C\cdot\frac{${d-1}}{${d}}\cdot\frac{${e-1}}{${e}}`,t`C=${k*(d-1)*(e-1)}\cdot\frac{${d*e}}{${(d-1)*(e-1)}}`]
 },'Moltiplica le frazioni che restano dopo le due assegnazioni. Dividi il saldo finale per la frazione complessivamente conservata.|Multiply the fractions remaining after the two allocations. Divide the final balance by the overall fraction retained.|Multiplica las fracciones restantes tras los dos repartos. Divide el saldo final por la fracción total conservada.|Multipliziere die nach beiden Zuteilungen verbleibenden Anteile. Teile den Endbetrag durch den insgesamt verbliebenen Anteil.')

 parte('rapporti','Produzione e proporzioni|Production and proportions|Producción y proporciones|Produktion und Verhältnisse',['rapporti-e-proporzioni','proporzionalita'])
 z(1,'A costo unitario costante, $a$ pezzi costano $C$ euro. Quanto costano $b$ pezzi?|At a constant unit price, $a$ items cost $C$ euros. What do $b$ items cost?|Con precio unitario constante, $a$ piezas cuestan $C$ euros. ¿Cuánto cuestan $b$ piezas?|Bei konstantem Stückpreis kosten $a$ Teile $C$ Euro. Was kosten $b$ Teile?',i=>{
  const a=6+i,b=14+i,d=5+2*i
  return [t`a=${a},\quad C=${dec(a*d/2)},\quad b=${b}`,t`${dec(b*d/2)}\,\mathrm{EUR}`,t`c=\frac{${dec(a*d/2)}}{${a}}=${dec(d/2)}`,t`bc=${b}\cdot ${dec(d/2)}`]
 },'Il rapporto fra costo e numero di pezzi rimane costante. Ricava prima il costo per pezzo.|Cost divided by quantity stays constant. Find the cost per item first.|La razón entre coste y cantidad es constante. Calcula primero el coste por pieza.|Das Verhältnis von Preis zu Stückzahl bleibt konstant. Bestimme zuerst den Stückpreis.')
 z(2,'Una commessa richiede $h$ ore con $n$ macchine identiche. Quante ore servono con $m$ macchine allo stesso ritmo e lavoro perfettamente divisibile?|A job takes $h$ hours using $n$ identical machines. How many hours with $m$ machines at the same rate and perfectly divisible work?|Un encargo necesita $h$ horas con $n$ máquinas idénticas. ¿Cuántas horas con $m$ máquinas al mismo ritmo y trabajo perfectamente divisible?|Ein Auftrag dauert $h$ Stunden mit $n$ gleichen Maschinen. Wie viele Stunden brauchen $m$ Maschinen bei gleicher Leistung und beliebig teilbarer Arbeit?',i=>{
  const a=12+i,d=4+i%3
  return [t`h=${a},\quad n=${d},\quad m=${d+3}`,t`t=${f(a*d,d+3)}\,\mathrm h`]
 })
 z(3,'Tre soci dividono un utile di $U$ euro secondo i due rapporti indicati. Quanto riceve il terzo?|Three partners divide a profit of $U$ euros in the given ratios. What does the third receive?|Tres socios reparten un beneficio de $U$ euros según las dos razones indicadas. ¿Cuánto recibe el tercero?|Drei Partner teilen einen Gewinn von $U$ Euro in den angegebenen Verhältnissen. Wie viel erhält der dritte?',i=>{
  const a=2+i,d=3+i%4,k=150+10*i,n=2*a+6+3*d
  return [t`A:B=${a}:3,\quad B:C=2:${d},\quad U=${k*n}`,t`C=${3*d*k}\,\mathrm{EUR}`,t`A:B:C=${2*a}:6:${3*d}`,t`C=${n*k}\cdot\frac{${3*d}}{${n}}`]
 },'Porta a sei il numero di quote del socio comune ai due rapporti. Somma le tre quote proporzionali prima di calcolare la parte del terzo.|Scale both ratios so the shared partner has six parts. Add all three weights before calculating the third share.|Expresa la parte del socio común con seis unidades en ambas razones. Suma los tres pesos antes de calcular la tercera parte.|Bringe den gemeinsamen Anteil in beiden Verhältnissen auf sechs Teile. Addiere alle drei Gewichte und berechne den Anteil des dritten Partners.')

 parte('percentuali','Margini e variazioni successive|Margins and successive changes|Márgenes y variaciones sucesivas|Margen und aufeinanderfolgende Änderungen',['percentuale','variazioni-percentuali','variazioni-successive'])
 z(1,'Un prodotto costa $C$ euro e si vende a $P$ euro. Trova il margine percentuale sul prezzo di vendita.|An item costs $C$ euros and sells for $P$ euros. Find the profit margin as a percentage of the selling price.|Un producto cuesta $C$ euros y se vende a $P$ euros. Halla el margen porcentual sobre el precio de venta.|Ein Produkt kostet im Einkauf $C$ Euro und wird für $P$ Euro verkauft. Bestimme die Marge in Prozent des Verkaufspreises.',i=>{
  const p=60+10*i,d=12+3*i
  return [t`C=${p-d},\quad P=${p}`,t`${f(100*d,p)}\%`,t`P-C=${p}-${p-d}=${d}`,t`100\frac{P-C}{P}=100\cdot\frac{${d}}{${p}}`]
 },'Il margine richiesto rapporta il guadagno al prezzo di vendita. Il ricarico userebbe il costo come base.|The margin divides profit by the selling price. Markup would use cost as its base.|El margen relaciona la ganancia con el precio de venta. El recargo tomaría el coste como base.|Die Marge bezieht den Gewinn auf den Verkaufspreis. Der Aufschlag würde sich auf den Einkaufspreis beziehen.')
 z(2,'Il prezzo aumenta del $p$ per cento e le unità vendute diminuiscono del $q$ per cento. Trova la variazione percentuale con segno dei ricavi.|Price rises by $p$ percent and units sold fall by $q$ percent. Find the signed percentage change in revenue.|El precio sube un $p$ por ciento y las unidades vendidas bajan un $q$ por ciento. Halla la variación porcentual con signo de los ingresos.|Der Preis steigt um $p$ Prozent, der Absatz sinkt um $q$ Prozent. Bestimme die prozentuale Umsatzänderung mit Vorzeichen.',i=>{
  const p=8+2*i,q=4+3*i
  return [t`p=${p},\quad q=${q}`,t`${dec((100+p)*(100-q)/100-100)}\%`]
 })
 z(3,'Due sconti successivi, il primo del $p$ per cento, equivalgono a uno sconto totale del $s$ per cento. Trova la percentuale del secondo.|Two successive discounts, the first of $p$ percent, amount to a total discount of $s$ percent. Find the second discount rate.|Dos descuentos sucesivos, el primero del $p$ por ciento, equivalen a uno del $s$ por ciento. Halla el porcentaje del segundo.|Zwei aufeinanderfolgende Rabatte, der erste von $p$ Prozent, ergeben einen Gesamtrabatt von $s$ Prozent. Bestimme den zweiten Rabattsatz.',i=>{
  const p=5+2*i,q=12+i,s=p+q-p*q/100
  return [t`p=${p},\quad s=${dec(s)}`,t`${q}\%`,t`(100-${p})\left(1-\frac{q}{100}\right)=${dec(100-s)}`,t`q=100\left(1-\frac{${dec(100-s)}}{${100-p}}\right)`]
 },'Parti da un prezzo di cento. La seconda riduzione agisce sul prezzo già scontato. Dividi il prezzo finale per quello intermedio per trovare il fattore residuo.|Start from a price of one hundred. The second discount applies to the reduced price. Divide the final price by the intermediate price to find the remaining fraction.|Parte de un precio de cien. El segundo descuento se aplica al precio ya rebajado. Divide el precio final por el intermedio para hallar la fracción restante.|Gehe von einem Preis von hundert aus. Der zweite Rabatt gilt für den bereits reduzierten Preis. Teile den Endpreis durch den Zwischenpreis, um den verbleibenden Anteil zu erhalten.')

 parte('distanza','Scarti e valore assoluto|Deviations and absolute value|Desviaciones y valor absoluto|Abweichungen und Betrag',['valore-assoluto','distanza','proprieta-valore-assoluto'])
 z(1,'Un saldo passa da $A$ a $B$ euro. Trova l’entità della variazione senza segno.|A balance changes from $A$ to $B$ euros. Find the magnitude of the change.|Un saldo pasa de $A$ a $B$ euros. Halla la magnitud de la variación.|Ein Saldo ändert sich von $A$ auf $B$ Euro. Bestimme den Betrag der Änderung.',i=>{
  const a=20+3*i,c=12+2*i
  return [t`A=${a},\quad B=-${c}`,t`${a+c}\,\mathrm{EUR}`,t`B-A=-${c}-${a}=-${a+c}`,t`|B-A|=|-${a+c}|`]
 },'Sottrai il saldo iniziale da quello finale e prendi il valore assoluto. Attraversando lo zero si sommano le due distanze dallo zero.|Subtract the initial balance from the final one and take the absolute value. When crossing zero the two distances from zero add.|Resta el saldo inicial del final y toma el valor absoluto. Al cruzar el cero se suman ambas distancias al cero.|Ziehe den Anfangssaldo vom Endsaldo ab und bilde den Betrag. Beim Überqueren der Null addieren sich die beiden Abstände zur Null.')
 z(2,'Trova entrambe le posizioni alla distanza $d$ dal punto di coordinata $a$.|Find both positions at distance $d$ from coordinate $a$.|Halla las dos posiciones a distancia $d$ del punto de coordenada $a$.|Bestimme beide Stellen im Abstand $d$ von der Stelle $a$.',i=>{
  const d=7+i,a=2+2*i
  return [t`d=${d},\quad a=-${a}`,t`\{-${a+d},${d-a}\}`]
 })
 z(3,'Su una strada rettilinea i depositi $A,B$ hanno le coordinate indicate. Trova il minimo di $|x-A|+|x-B|$ e tutte le posizioni $x$ che lo realizzano.|Depots $A,B$ lie on a straight road at the given coordinates. Find the minimum of $|x-A|+|x-B|$ and all positions $x$ attaining it.|Dos depósitos $A,B$ están en una carretera recta en las coordenadas dadas. Halla el mínimo de $|x-A|+|x-B|$ y todas las posiciones $x$ que lo alcanzan.|Die Lager $A,B$ liegen auf einer geraden Straße an den angegebenen Stellen. Bestimme das Minimum von $|x-A|+|x-B|$ und alle Stellen $x$, die es erreichen.',i=>{
  const a=3+i,d=8+2*i
  return [t`A=-${a},\quad B=${d}`,t`m=${a+d},\quad x\in[-${a},${d}]`,t`|x-A|+|x-B|\ge |B-A|=${a+d}`,t`A\le x\le B\Rightarrow (x-A)+(B-x)=B-A`]
 },'Tra i depositi la somma coincide con la distanza fra loro. All’esterno si aggiunge due volte la distanza dal deposito più vicino.|Between the depots the sum equals their separation. Outside the interval twice the distance to the nearer depot is added.|Entre los depósitos la suma es la distancia entre ellos. Fuera se añade dos veces la distancia al depósito más cercano.|Zwischen den Lagern entspricht die Summe ihrem Abstand. Außerhalb kommt zweimal der Abstand zum näheren Lager hinzu.',
 figura('Punto intermedio sulla strada|Intermediate point on the road|Punto intermedio de la carretera|Zwischenpunkt auf der Straße','0,0 8,0','1,-0.5,A;3.5,-0.5,x;7,-0.5,B',{punti:'1,0;3.5,0;7,0'}))

 parte('potenze','Ordini di grandezza|Orders of magnitude|Órdenes de magnitud|Größenordnungen',['potenze','proprieta-potenze','esponente-zero-negativo','notazione-scientifica','confronto-potenze'])
 z(1,'Calcola esattamente includendo la potenza di esponente zero.|Evaluate exactly, including the zeroth power.|Calcula exactamente incluyendo la potencia de exponente cero.|Berechne exakt einschließlich der Potenz mit Exponent null.',i=>{
  const a=2+i
  return [t`${a}^{-2}+(-${a})^0`,f(a*a+1,a*a),t`${a}^{-2}=\frac1{${a*a}},\quad(-${a})^0=1`,t`\frac{1+${a*a}}{${a*a}}`]
 },'La base diversa da zero elevata a zero dà uno. L’esponente negativo richiede il reciproco della potenza corrispondente.|A nonzero base raised to zero gives one. A negative exponent gives the reciprocal of the corresponding positive power.|Una base no nula elevada a cero da uno. Un exponente negativo da el recíproco de la potencia positiva correspondiente.|Eine von null verschiedene Basis hoch null ergibt eins. Ein negativer Exponent liefert den Kehrwert der entsprechenden positiven Potenz.')
 z(2,'Ordina le tre potenze dalla minore alla maggiore usando le lettere.|Order the three powers from least to greatest using their letters.|Ordena las potencias de menor a mayor usando las letras.|Ordne die drei Potenzen aufsteigend mithilfe ihrer Buchstaben.',i=>{
  const n=2+i,k=i%2
  return [t`A=9^{${n}},\quad B=3^{${2*n+(k?1:-1)}},\quad C=27^{${n}}`,k?'A<B<C':'B<A<C']
 })
 z(3,'Il fatturato $R$ in euro deriva da $n$ ordini. Trova il ricavo medio in euro per ordine in notazione scientifica normalizzata.|Revenue $R$ in euros comes from $n$ orders. Express average revenue in euros per order in normalised scientific notation.|Los ingresos $R$ en euros provienen de $n$ pedidos. Expresa el ingreso medio en euros por pedido en notación científica normalizada.|Der Umsatz $R$ in Euro stammt aus $n$ Bestellungen. Gib den durchschnittlichen Erlös in Euro je Bestellung in normierter wissenschaftlicher Schreibweise an.',i=>{
  const a=2+0.5*i,k=6+i%3
  return [t`R=${dec(a)}\cdot10^{${k}},\quad n=8\cdot10^4`,t`${dec(10*a/8)}\cdot10^{${k-5}}\,\mathrm{EUR}`,t`\frac Rn=\frac{${dec(a)}}8\cdot10^{${k}-4}`,t`${dec(a/8)}\cdot10^{${k-4}}`]
 },'Dividi i coefficienti e sottrai gli esponenti. Il primo coefficiente ottenuto è minore di uno. Moltiplicalo per dieci e riduci l’esponente di una unità.|Divide coefficients and subtract exponents. The resulting coefficient is below one. Multiply it by ten and reduce the exponent by one.|Divide los coeficientes y resta los exponentes. El coeficiente obtenido es menor que uno. Multiplícalo por diez y reduce el exponente en una unidad.|Teile die Vorfaktoren und subtrahiere die Exponenten. Der erhaltene Vorfaktor ist kleiner als eins. Multipliziere ihn mit zehn und verringere den Exponenten um eins.')

 parte('radici','Radici e potenze razionali|Roots and rational powers|Raíces y potencias racionales|Wurzeln und rationale Potenzen',['radice','radice-di-un-quadrato','proprieta-radici','razionalizzazione','esponente-razionale'])
 z(1,'Calcola la somma delle radici reali indicate.|Evaluate the sum of the indicated real roots.|Calcula la suma de las raíces reales indicadas.|Berechne die Summe der angegebenen reellen Wurzeln.',i=>{
  const a=3+i,d=4+2*i
  return [t`\sqrt[3]{-${a**3}}+\sqrt{(-${d})^2}`,String(d-a),t`\sqrt[3]{-${a**3}}=-${a},\quad\sqrt{(-${d})^2}=${d}`,t`-${a}+${d}`]
 },'La radice cubica conserva il segno del radicando. La radice quadrata del quadrato restituisce invece il valore assoluto.|The cube root keeps the sign of the radicand. The square root of the square returns the absolute value.|La raíz cúbica conserva el signo del radicando. La raíz cuadrada del cuadrado devuelve el valor absoluto.|Die Kubikwurzel behält das Vorzeichen des Radikanden. Die Quadratwurzel des Quadrats liefert den Betrag.')
 z(2,'Scrivi il valore come frazione ridotta.|Write the value as a reduced fraction.|Escribe el valor como fracción irreducible.|Gib den Wert als gekürzten Bruch an.',i=>{
  const a=2+i
  return [t`${a**3}^{-\frac{2}{3}}`,f(1,a*a)]
 })
 z(3,'Elimina le radici dal denominatore e riduci la frazione.|Remove the radicals from the denominator and simplify.|Elimina las raíces del denominador y simplifica.|Beseitige die Wurzeln im Nenner und vereinfache.',i=>{
  const a=[3,5,6,7,10,11,13,14,15][i],d=a-2
  return [t`\frac{${d}}{\sqrt{${a}}+\sqrt2}`,t`\sqrt{${a}}-\sqrt2`,t`\frac{${d}(\sqrt{${a}}-\sqrt2)}{(\sqrt{${a}}+\sqrt2)(\sqrt{${a}}-\sqrt2)}`,t`(\sqrt{${a}})^2-(\sqrt2)^2=${a}-2=${d}`]
 },'Moltiplica entrambi i termini per il coniugato del denominatore. Il nuovo denominatore coincide con il numeratore iniziale e si semplifica.|Multiply top and bottom by the conjugate of the denominator. The new denominator equals the original numerator and cancels.|Multiplica ambos términos por el conjugado del denominador. El nuevo denominador coincide con el numerador inicial y se cancela.|Erweitere mit dem konjugierten Ausdruck des Nenners. Der neue Nenner stimmt mit dem ursprünglichen Zähler überein und kürzt sich heraus.')
}
