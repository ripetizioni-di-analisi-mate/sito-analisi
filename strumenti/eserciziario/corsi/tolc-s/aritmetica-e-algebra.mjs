import {laboratorio} from '../../laboratorio.mjs'
import {geometria} from '../../figure-scuola.mjs'
const t=String.raw
export default b=>{
 const {parte,serie:z,frazione:f,righe:r,dec,segno:sg}=laboratorio(b)
 const {figura}=geometria(b)
 parte('razionali','Frazioni e stime|Fractions and estimates|Fracciones y estimaciones|Brüche und Schätzungen',['numeri-razionali','operazioni-frazioni','decimali','stime'])
 z(1,'Quanto manca a uno? Scrivi la frazione ridotta.|How much is missing to make one? Give a reduced fraction.|¿Cuánto falta para llegar a uno? Da una fracción reducida.|Wie viel fehlt bis eins? Gib einen gekürzten Bruch an.',i=>{
  const a=3+i,d=a+3
  return [t`\frac1{${a}}+\frac1{${d}}`,f(a*d-a-d,a*d),t`1-\frac{${d}+${a}}{${a*d}}`,t`\frac{${a*d}-${d+a}}{${a*d}}`]
 },'Porta uno e le due frazioni allo stesso denominatore prima di sottrarre.|Give one and both fractions a common denominator before subtracting.|Pon uno y ambas fracciones sobre el mismo denominador antes de restar.|Bringe eins und beide Brüche vor dem Subtrahieren auf denselben Nenner.')
 z(2,'Arrotonda al centesimo più vicino.|Round to the nearest hundredth.|Redondea a la centésima más cercana.|Runde auf Hundertstel.',i=>{
  const a=11+i
  return [t`\frac{${a}}{23}`,dec(Math.round(100*a/23)/100)]
 })
 z(3,'Calcola esattamente. La barra indica il periodo.|Calculate exactly. The bar marks repeating digits.|Calcula exactamente. La barra indica el periodo.|Rechne exakt. Der Strich kennzeichnet die Periode.',i=>{
  const a=i+1,d=2+i%4
  return [t`0{,}${a}\overline{${d}}-0{,}${a}`,f(d,90),t`x=0{,}${a}\overline{${d}},\quad 100x-10x=${9*a+d}`,t`\frac{${9*a+d}}{90}-\frac{${9*a}}{90}`]
 },'Sposta la virgola oltre la cifra non periodica e poi oltre il primo periodo. Sottrai le due uguaglianze per eliminare la coda.|Move the decimal point past the first digit and then past one repeating digit. Subtract the equations to remove the repeating tail.|Mueve la coma tras la primera cifra y luego tras un periodo. Resta las igualdades para eliminar la parte periódica.|Verschiebe das Komma erst um eine, dann um zwei Stellen. Subtrahiere die Gleichungen, um die Periode zu beseitigen.')

 parte('divisione','Divisione e divisibilità|Division and divisibility|División y divisibilidad|Division und Teilbarkeit',['divisibilita','divisione-resto'])
 z(1,'Ricostruisci il dividendo da divisore $d$, quoziente $q$ e resto $r$.|Recover the dividend from divisor $d$, quotient $q$ and remainder $r$.|Recupera el dividendo a partir del divisor $d$, cociente $q$ y resto $r$.|Bestimme den Dividenden aus Divisor $d$, Quotient $q$ und Rest $r$.',i=>{
  const d=7+i,q=4+i,r=2+i%4
  return [t`d=${d},\quad q=${q},\quad r=${r}`,String(d*q+r),t`0\le ${r}<${d}`,t`dq+r=${d*q}+${r}`]
 },'Ogni gruppo completo ha la dimensione del divisore. Aggiungi al loro totale il resto.|Each full group has the size of the divisor. Add the remainder to their total.|Cada grupo completo tiene el tamaño del divisor. Añade el resto al total.|Jede volle Gruppe hat die Größe des Divisors. Addiere den Rest zur Gesamtzahl.')
 z(2,'Trova il resto della divisione di $3n+5$ per $d$.|Find the remainder when $3n+5$ is divided by $d$.|Halla el resto de dividir $3n+5$ entre $d$.|Bestimme den Rest von $3n+5$ bei Division durch $d$.',i=>{
  const d=6+i,n=7*d+3+i%3
  return [t`n=${n},\quad d=${d}`,String((3*n+5)%d)]
 })
 z(3,'Di due interi positivi conosci il massimo comune divisore $D$, il minimo comune multiplo $M$ e il primo numero $a$. Trova il secondo.|Two positive integers have greatest common divisor $D$ and least common multiple $M$. The first is $a$. Find the second.|Dos enteros positivos tienen máximo común divisor $D$ y mínimo común múltiplo $M$. El primero es $a$. Halla el segundo.|Zwei positive ganze Zahlen haben den größten gemeinsamen Teiler $D$ und das kleinste gemeinsame Vielfache $M$. Die erste ist $a$. Finde die zweite.',i=>{
  const k=3+i,d=4+i%4
  return [t`D=${k},\quad M=${k*d*(d+1)},\quad a=${k*d}`,String(k*(d+1)),t`ab=DM=${k*k*d*(d+1)}`,t`b=\frac{${k*k*d*(d+1)}}{${k*d}}`]
 },'Il prodotto dei due interi coincide con quello tra massimo comune divisore e minimo comune multiplo.|The product of two integers is the product of their greatest common divisor and least common multiple.|El producto de dos enteros positivos coincide con el de su máximo común divisor y su mínimo común múltiplo.|Das Produkt zweier positiver ganzer Zahlen ist gleich dem Produkt aus ihrem größten gemeinsamen Teiler und ihrem kleinsten gemeinsamen Vielfachen.')

 parte('quote','Quote e variazioni|Shares and changes|Cuotas y variaciones|Anteile und Änderungen',['rapporti','percentuali'])
 z(1,'Un sentiero di $L$ km è diviso in due tratti nel rapporto $a:b$. Calcola la lunghezza del primo tratto in km.|A trail of $L$ km is divided into two sections in the ratio $a:b$. Find the length of the first section in km.|Una senda de $L$ km se divide en dos tramos en razón $a:b$. Halla la longitud del primero en km.|Ein Weg von $L$ km wird im Verhältnis $a:b$ in zwei Abschnitte geteilt. Wie lang ist der erste Abschnitt in km?',i=>{
  const a=2+i,b=5+i%3,d=3+i%2
  return [t`L=${d*(a+b)},\quad a:b=${a}:${b}`,t`${a*d}\,\mathrm{km}`,t`a+b=${a+b}`,t`\frac{${d*(a+b)}}{${a+b}}\cdot ${a}`]
 },'Somma le parti del rapporto. Ricava la lunghezza di una parte e moltiplica per il primo numero.|Add the ratio terms. Find the length of one share and multiply by the first number.|Suma los términos de la razón. Halla la longitud de una parte y multiplica por el primer número.|Addiere die Verhältniszahlen. Multipliziere die Länge eines Anteils mit der ersten Zahl.')
 z(2,'Il conteggio passa da $A$ a $B$. Trova la variazione percentuale con segno.|A count changes from $A$ to $B$. Find the signed percentage change.|El recuento pasa de $A$ a $B$. Calcula la variación porcentual con signo.|Die Anzahl ändert sich von $A$ auf $B$. Bestimme die prozentuale Änderung mit Vorzeichen.',i=>{
  const a=100*(2+i),p=(i%2?1:-1)*(8+i)
  return [t`A=${a},\quad B=${a*(100+p)/100}`,t`${sg(p)}\%`]
 })
 z(3,'Il numero di osservazioni cresce del $p$ per cento. La quota di errori scende dal $10$ al $5$ per cento. Di quale percentuale diminuisce il numero di errori?|Observations increase by $p$ percent. The error rate falls from $10$ to $5$ percent. By what percentage does the number of errors fall?|Las observaciones aumentan un $p$ por ciento. La tasa de errores baja del $10$ al $5$ por ciento. ¿En qué porcentaje disminuye el número de errores?|Die Zahl der Beobachtungen steigt um $p$ Prozent. Die Fehlerquote fällt von $10$ auf $5$ Prozent. Um wie viel Prozent sinkt die Fehlerzahl?',i=>{
  const p=12+4*i
  return [t`p=${p}`,t`${50-p/2}\%`,t`\frac{E_1}{E_0}=\frac{${100+p}}{100}\cdot\frac{5}{10}=\frac{${50+p/2}}{100}`,t`100-${50+p/2}=${50-p/2}`]
 },'Il rapporto tra le quantità di errori è il prodotto dei rapporti tra i totali e tra le quote. Il calo è la parte mancante rispetto a cento.|Multiply the ratio of totals by the ratio of error rates. The drop is the shortfall from one hundred percent.|Multiplica la razón entre totales por la razón entre tasas de error. La disminución es lo que falta hasta cien por cien.|Multipliziere das Verhältnis der Gesamtzahlen mit dem der Fehlerquoten. Die Abnahme ist die Differenz zu hundert Prozent.')

 parte('scala','Potenze e misure|Powers and measurements|Potencias y medidas|Potenzen und Messwerte',['potenze','notazione-scientifica'])
 z(1,'Riduci a una sola potenza di tre.|Write as one power of three.|Reduce a una potencia de tres.|Schreibe als eine Potenz von drei.',i=>{
  const n=3+i,d=2+i%4
  return [t`\left(9^{-${n}}\cdot 3^${d}\right)^2`,t`3^{${2*d-4*n}}`,t`9^{-${n}}=3^{-${2*n}}`,t`2(-${2*n}+${d})=${2*d-4*n}`]
 },'Riscrivi nove in base tre e somma gli esponenti del prodotto. Il quadrato raddoppia la somma.|Write nine as a power of three and add the product exponents. Squaring doubles the sum.|Escribe nueve en base tres y suma los exponentes del producto. El cuadrado duplica la suma.|Schreibe neun als Dreierpotenz und addiere die Exponenten im Produkt. Quadrieren verdoppelt die Summe.')
 z(2,'Somma in notazione scientifica normalizzata.|Add and give normalised scientific notation.|Suma en notación científica normalizada.|Addiere und schreibe in normierter wissenschaftlicher Notation.',i=>{
  const a=3+i%5,b=2+i%4,n=5+i
  return [t`${a}\cdot10^{-${n}}+${b}\cdot10^{-${n+1}}`,t`${dec(a+b/10)}\cdot10^{-${n}}`]
 })
 z(3,'Un cubo ha spigolo $s$ in metri. Esprimi il volume in centimetri cubi in notazione scientifica.|A cube has edge $s$ metres. Give its volume in cubic centimetres in scientific notation.|Un cubo tiene arista $s$ en metros. Expresa su volumen en centímetros cúbicos en notación científica.|Ein Würfel hat die Kantenlänge $s$ in Metern. Gib sein Volumen in Kubikzentimetern in wissenschaftlicher Notation an.',i=>{
  const a=3+i%3,n=4+Math.floor(i/3)
  return [t`s=${a}\cdot10^{-${n}}`,t`${dec(a**3/(a===5?100:10))}\cdot10^{${6-3*n+(a===5?2:1)}}\,\mathrm{cm}^3`,t`s=${a}\cdot10^{${2-n}}\,\mathrm{cm}`,t`V=${a**3}\cdot10^{${3*(2-n)}}\,\mathrm{cm}^3`]
 },'Converti lo spigolo prima di elevarlo al cubo. Sposta poi la virgola finché il coefficiente è compreso fra uno incluso e dieci escluso.|Convert the edge before cubing it. Then shift the decimal point until the coefficient is at least one and below ten.|Convierte la arista antes de elevarla al cubo. Luego mueve la coma hasta que el coeficiente sea al menos uno y menor que diez.|Rechne die Kantenlänge vor dem Kubieren um. Verschiebe das Komma, bis der Faktor mindestens eins und kleiner als zehn ist.')

 parte('radicali','Radici e distanza|Roots and distance|Raíces y distancia|Wurzeln und Abstand',['radici','razionalizzazione','valore-assoluto'])
 z(1,'Trova la distanza tra $A$ e $B$.|Find the distance between $A$ and $B$.|Halla la distancia entre $A$ y $B$.|Bestimme den Abstand von $A$ und $B$.',i=>{
  const a=3+i,d=2+i%4
  return [t`A=-\sqrt{${a*a}},\quad B=\sqrt{(-${d})^2}`,String(a+d),t`A=-${a},\quad B=${d}`,t`|B-A|=|${d}+${a}|`]
 },'Il meno esterno alla radice resta. La radice di un quadrato restituisce il valore assoluto.|A minus outside the root stays. The square root of a square gives the absolute value.|El signo menos exterior se mantiene. La raíz cuadrada de un cuadrado da el valor absoluto.|Ein äußeres Minus bleibt erhalten. Die Quadratwurzel eines Quadrats ergibt den Betrag.')
 z(2,'Razionalizza il denominatore.|Rationalise the denominator.|Racionaliza el denominador.|Rationalisiere den Nenner.',i=>{
  const a=[2,3,5,6,7,10,11,13][i]
  return [t`\frac{${2*a}}{\sqrt{${a}}}`,t`2\sqrt{${a}}`]
 })
 z(3,'Trova tutti gli interi che verificano la condizione.|Find every integer satisfying the condition.|Halla los enteros que cumplen la condición.|Bestimme alle ganzen Zahlen, die die Bedingung erfüllen.',i=>{
  const a=3+i
  return [t`|x-\sqrt{${a*a+1}}|<2`,t`\{${a-1},${a},${a+1},${a+2}\}`,t`${a}<\sqrt{${a*a+1}}<${a+1}`,t`\sqrt{${a*a+1}}-2<x<\sqrt{${a*a+1}}+2`]
 },'Localizza la radice tra due consecutivi. I due estremi distano quattro e nessuno è intero.|Locate the root between consecutive integers. The endpoints are four apart and neither is an integer.|Sitúa la raíz entre enteros consecutivos. Los extremos distan cuatro y ninguno es entero.|Ordne die Wurzel zwischen benachbarten ganzen Zahlen ein. Die Grenzen liegen vier Einheiten auseinander und sind nicht ganzzahlig.')

 parte('polinomi','Gradi e fattori|Degrees and factors|Grados y factores|Grade und Faktoren',['polinomi','scomposizioni','cubi-resto','frazioni-algebriche'])
 z(1,'Trova grado e coefficiente direttore.|Find the degree and leading coefficient.|Halla el grado y el coeficiente principal.|Bestimme Grad und Leitkoeffizient.',i=>{
  const a=2+i,d=2+i%3
  return [t`(x^${d}-${a})(3-${a}x)^2`,t`(${d+2},${a*a})`,t`x^${d}(-${a}x)^2=${a*a}x^${d+2}`]
 },'Moltiplica solo i termini di grado massimo dei fattori.|Multiply only the leading terms of the factors.|Multiplica solo los términos de mayor grado.|Multipliziere nur die Terme höchsten Grades der Faktoren.')
 z(2,'Trova il resto della divisione.|Find the remainder.|Halla el resto de la división.|Bestimme den Divisionsrest.',i=>{
  const a=2+i,d=3+i%3
  return [t`((x-${a})^3+${d}x)\div(x-${a+2})`,String(8+(a+2)*d)]
 })
 z(3,'Semplifica indicando i valori reali esclusi.|Simplify and state the excluded real values.|Simplifica indicando los valores reales excluidos.|Vereinfache und nenne die ausgeschlossenen reellen Werte.',i=>{
  const a=2+i
  return [t`\frac{x^3-${a**3}}{x^2-${a*a}}`,t`\frac{x^2+${a}x+${a*a}}{x+${a}},\quad x\ne\pm ${a}`,t`x^2-${a*a}=(x-${a})(x+${a})`,t`x^3-${a**3}=(x-${a})(x^2+${a}x+${a*a})`]
 },'La differenza di cubi e quella di quadrati hanno un fattore comune. Conserva entrambe le esclusioni iniziali.|The differences of cubes and squares share a factor. Retain both original exclusions.|Las diferencias de cubos y cuadrados comparten un factor. Conserva ambas exclusiones iniciales.|Kuben- und Quadratdifferenz haben einen gemeinsamen Faktor. Behalte beide ursprünglichen Ausschlüsse bei.')

 parte('vincoli','Equazioni e sistemi|Equations and systems|Ecuaciones y sistemas|Gleichungen und Systeme',['equazioni-lineari','sistemi'])
 z(1,'Trova $x$ nei reali.|Find real $x$.|Halla $x$ real.|Bestimme das reelle $x$.',i=>{
  const a=2+i,d=3+i%4
  return [t`${d}-2(x+${a})=x`,t`x=${f(d-2*a,3)}`,t`${d}-2x-${2*a}=x`,t`3x=${d-2*a}`]
 },'Il meno davanti alla parentesi cambia entrambi i segni. Raccogli le incognite a destra.|The minus reverses both signs inside the brackets. Collect the unknowns on the right.|El menos cambia ambos signos del paréntesis. Reúne las incógnitas a la derecha.|Das Minus kehrt beide Vorzeichen in der Klammer um. Sammle die Variablen rechts.')
 z(2,'Trova il valore di $x+y$ senza isolare le variabili.|Find $x+y$ without isolating the variables.|Halla $x+y$ sin aislar las variables.|Bestimme $x+y$, ohne die Variablen einzeln zu berechnen.',i=>{
  const a=3+i,d=7+i%4
  return [t`\begin{cases}3x-y=${a}\\-x+3y=${d}\end{cases}`,f(a+d,2)]
 })
 z(3,'Le temperature $A$ e $B$ hanno media $m$. Se $A$ aumenta di $h$, raggiunge il doppio di $B$. Trova i valori iniziali.|Temperatures $A$ and $B$ have mean $m$. Raising $A$ by $h$ makes it twice $B$. Find the original values.|Las temperaturas $A$ y $B$ tienen media $m$. Al aumentar $A$ en $h$ se obtiene el doble de $B$. Halla los valores originales.|Die Temperaturen $A$ und $B$ haben den Mittelwert $m$. Erhöht man $A$ um $h$, erhält man das Doppelte von $B$. Finde die Anfangswerte.',i=>{
  const m=12+3*i,h=3+3*(i%3)
  return [t`m=${m},\quad h=${h}`,t`A=${(4*m-h)/3},\quad B=${(2*m+h)/3}`,t`A+B=${2*m},\quad A+${h}=2B`,t`3B=${2*m+h},\quad A=${2*m}-B`]
 },'Raddoppia la media per ricavare la somma. Sostituisci la prima variabile nella seconda relazione.|Double the mean to recover the sum. Substitute for the first variable in the second relation.|Duplica la media para hallar la suma. Sustituye la primera variable en la segunda relación.|Verdopple den Mittelwert für die Summe. Ersetze die erste Variable in der zweiten Gleichung.')

 parte('parametri','Parametri e minimi|Parameters and minima|Parámetros y mínimos|Parameter und Minima',['equazioni-quadratiche','quadrato-completo'])
 z(1,'Trova il valore minimo su tutti i reali.|Find the minimum over the reals.|Halla el mínimo en los reales.|Bestimme das Minimum auf den reellen Zahlen.',i=>{
  const a=2+i,d=3+i%3
  return [t`x^2+${2*a}x+${a*a+d}`,t`m=${d}`,t`(x+${a})^2+${d}`,t`x=-${a}\Rightarrow (x+${a})^2=0`]
 },'Il quadrato è non negativo e si annulla nel vertice.|The square is nonnegative and vanishes at the vertex.|El cuadrado es no negativo y se anula en el vértice.|Das Quadrat ist nicht negativ und wird am Scheitelpunkt null.')
 z(2,'Una radice è $u$. Trova $k$ e l’altra radice $v$.|One root is $u$. Find $k$ and the other root $v$.|Una raíz es $u$. Halla $k$ y la otra raíz $v$.|Eine Nullstelle ist $u$. Bestimme $k$ und die andere Nullstelle $v$.',i=>{
  const a=3+i,d=a+2+i
  return [t`x^2+kx-${a*d}=0,\quad u=${a}`,t`k=${d-a},\quad v=-${d}`]
 })
 z(3,'Per quali $k$ le radici reali hanno distanza $d$?|For which $k$ are the real roots $d$ apart?|¿Para qué $k$ distan $d$ las raíces reales?|Für welche $k$ haben die reellen Nullstellen Abstand $d$?',i=>{
  const a=2+i,d=2*a+2
  return [t`x^2-2kx+${a*a}=0,\quad d=${d}`,t`k=\pm\sqrt{${a*a+(a+1)**2}}`,t`x=k\pm\sqrt{k^2-${a*a}}`,t`2\sqrt{k^2-${a*a}}=${d}\Rightarrow k^2=${a*a+(a+1)**2}`]
 },'La distanza è il doppio della parte radicale. Risolvi per il quadrato del parametro e usa entrambi i segni.|The distance is twice the radical term. Solve for the squared parameter and keep both signs.|La distancia es el doble del radical. Despeja el parámetro al cuadrado y toma ambos signos.|Der Abstand ist doppelt so groß wie der Wurzelterm. Bestimme das Quadrat des Parameters und verwende beide Vorzeichen.')

 parte('segni','Segni e condizioni di esistenza|Signs and domain restrictions|Signos y condiciones de existencia|Vorzeichen und Definitionsbedingungen',['disequazioni','segni-prodotti','segni-frazioni','dominio','equazioni-irrazionali'])
 z(1,'Dove è negativo il prodotto?|Where is the product negative?|¿Dónde es negativo el producto?|Wo ist das Produkt negativ?',i=>{
  const a=2+i,d=3+i%4
  return [t`(x-${a})(-x-${d})`,t`(-\infty,-${d})\cup(${a},+\infty)`,t`-(x-${a})(x+${d})<0`,t`(x-${a})(x+${d})>0`]
 },'Raccogliendo il meno cambia il verso. Il prodotto dei due fattori crescenti è positivo fuori dagli zeri.|Taking out the minus reverses the inequality. The two increasing factors have positive product outside the roots.|Extraer el signo menos invierte la desigualdad. El producto de los factores crecientes es positivo fuera de las raíces.|Das Ausklammern des Minus kehrt die Ungleichung um. Außerhalb der Nullstellen ist das Produkt der steigenden Faktoren positiv.')
 z(2,'Trova il dominio reale del radicale.|Find the real domain of the radical.|Halla el dominio real del radical.|Bestimme den reellen Definitionsbereich der Wurzel.',i=>{
  const a=3+i,d=2+i%4
  return [t`\sqrt{\frac{${a}-x}{x+${d}}}`,t`(-${d},${a}]`]
 })
 z(3,'Risolvi e scarta le radici estranee.|Solve and discard extraneous roots.|Resuelve y descarta las raíces extrañas.|Löse und verwirf Scheinlösungen.',i=>{
  const a=3+i,d=2+i%4
  return [t`\sqrt{x${sg(d*(d+1)-a)}}=x-${a}`,t`x=${a+d+1}`,t`u=x-${a}\ge0,\quad u^2-u-${d*(d+1)}=0`,t`(u+${d})(u-${d+1})=0\Rightarrow u=${d+1}`]
 },'Usa il secondo membro come incognita non negativa. Dopo il quadrato resta un’unica radice ammissibile.|Use the right side as a nonnegative unknown. Only one root is admissible after squaring.|Usa el segundo miembro como incógnita no negativa. Tras elevar al cuadrado solo queda una raíz admisible.|Verwende die rechte Seite als nicht negative Unbekannte. Nach dem Quadrieren bleibt nur eine zulässige Lösung.')
}
