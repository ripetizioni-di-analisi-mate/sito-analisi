import {laboratorio} from '../../laboratorio.mjs'
const t=String.raw
export default b=>{
 const {parte,serie:z,frazione:f,righe:r,segno:sg}=laboratorio(b)
 parte('razionali','Dal decimale alla frazione|From decimals to fractions|Del decimal a la fracción|Von der Dezimalzahl zum Bruch',['numeri-razionali','operazioni-frazioni','decimali'])
 z(1,'Calcola e riduci ai minimi termini.|Evaluate and reduce to lowest terms.|Calcula y reduce a la mínima expresión.|Berechne und kürze vollständig.',i=>{
  const a=3+i,d=a+2
  return [t`\frac{${a}}{${d}}-\frac{${d}}{${a}}`,f(a*a-d*d,a*d),t`\frac{${a}^2-${d}^2}{${a}\cdot ${d}}`,t`\frac{${a*a}-${d*d}}{${a*d}}`]
 },'Il prodotto dei denominatori è un denominatore comune. La seconda frazione supera uno, quindi la differenza è negativa.|The product of the denominators is a common denominator. The second fraction exceeds one, so the difference is negative.|El producto de los denominadores es un denominador común. La segunda fracción supera la unidad, así que la diferencia es negativa.|Das Produkt der Nenner ist ein gemeinsamer Nenner. Der zweite Bruch ist größer als eins, daher ist die Differenz negativ.')
 z(2,'Converti in frazione irriducibile. La barra indica il periodo.|Convert to a reduced fraction. The bar marks the repeating block.|Convierte en fracción irreducible. La barra indica el período.|Wandle in einen gekürzten Bruch um. Der Strich kennzeichnet die Periode.',i=>{
  const a=1+i,d=8-i
  return [t`0{,}${a}\overline{${d}}`,f(9*a+d,90)]
 })
 z(3,'Calcola il quoziente senza approssimare.|Find the quotient without rounding.|Calcula el cociente sin redondear.|Berechne den Quotienten ohne Rundung.',i=>{
  const a=2+i,d=a+3
  return [t`\frac{1-\frac1{${a}}}{1+\frac1{${d}}}`,f((a-1)*d,a*(d+1)),t`1-\frac1{${a}}=\frac{${a-1}}{${a}},\quad 1+\frac1{${d}}=\frac{${d+1}}{${d}}`,t`\frac{${a-1}}{${a}}\cdot\frac{${d}}{${d+1}}`]
 },'Riduci separatamente numeratore e denominatore. Dividi per la seconda frazione moltiplicando per il suo reciproco.|Simplify the numerator and denominator separately. To divide by the second fraction, multiply by its reciprocal.|Simplifica numerador y denominador por separado. Para dividir por la segunda fracción, multiplica por su inversa.|Vereinfache Zähler und Nenner getrennt. Multipliziere für die Division mit dem Kehrwert des zweiten Bruchs.')

 parte('divisione','Resti, stime e multipli|Remainders, estimates and multiples|Restos, estimaciones y múltiplos|Reste, Abschätzungen und Vielfache',['divisibilita','divisione-resto','stime'])
 z(1,t`Trova il resto $r$ della divisione euclidea di $n$ per $d$, con $0\le r<d$.|Find the remainder $r$ in Euclidean division of $n$ by $d$, with $0\le r<d$.|Halla el resto $r$ de dividir $n$ entre $d$ con $0\le r<d$.|Bestimme den Rest $r$ der euklidischen Division von $n$ durch $d$ mit $0\le r<d$.`,i=>{
  const d=5+i,n=4*d-2-i%3
  return [t`n=-${n},\quad d=${d}`,t`r=${4*d-n}`,t`-${4*d}\le-${n}<-${3*d}`,t`-${n}=(-4)\cdot ${d}+${4*d-n}`]
 },'Con dividendo negativo parti dal multiplo subito inferiore. La distanza da quel multiplo dà il resto non negativo.|For a negative dividend start at the next lower multiple. The distance from that multiple gives the nonnegative remainder.|Con dividendo negativo parte del múltiplo inmediatamente inferior. La distancia a ese múltiplo da el resto no negativo.|Beginne bei negativem Dividenden mit dem nächstkleineren Vielfachen. Der Abstand dazu ist der nichtnegative Rest.')
 z(2,'Individua i due interi consecutivi fra cui cade la radice.|Find the consecutive integers between which the root lies.|Halla los dos enteros consecutivos entre los que está la raíz.|Bestimme die beiden aufeinanderfolgenden ganzen Zahlen, zwischen denen die Wurzel liegt.',i=>{
  const n=14+3*i,x=n*n+2*i+5
  return [t`u=\sqrt{${x}}`,t`${n}<u<${n+1}`]
 })
 z(3,'Due spie lampeggiano insieme ora, con periodi $a,b$ in secondi. Quante volte lampeggeranno insieme nei prossimi $T$ secondi? Escludi ora e includi l’istante finale.|Two lights flash together now with periods $a,b$ in seconds. How often will they flash together in the next $T$ seconds? Exclude now and include the endpoint.|Dos luces parpadean juntas ahora con períodos $a,b$ en segundos. ¿Cuántas veces coincidirán en los próximos $T$ segundos? Excluye el instante actual e incluye el final.|Zwei Lampen blinken jetzt gleichzeitig mit Perioden $a,b$ in Sekunden. Wie oft blinken sie in den nächsten $T$ Sekunden gemeinsam? Zähle den Endzeitpunkt mit, den Startzeitpunkt nicht.',i=>{
  const k=2+i,T=240+30*i
  return [t`a=${3*k},\quad b=${5*k},\quad T=${T}`,t`N=${Math.floor(T/(15*k))}`,t`a=3\cdot ${k},\quad b=5\cdot ${k}`,t`L=3\cdot5\cdot ${k}=${15*k},\quad N=\left\lfloor\frac{${T}}{${15*k}}\right\rfloor`]
 },'Il primo nuovo lampo comune arriva dopo il minimo comune multiplo dei periodi. Conta i multipli positivi entro la durata assegnata.|The next joint flash occurs after the least common multiple of the periods. Count positive multiples within the time limit.|El siguiente destello conjunto llega tras el mínimo común múltiplo de los períodos. Cuenta sus múltiplos positivos dentro del plazo.|Das kleinste gemeinsame Vielfache der Perioden gibt die Wartezeit bis zum nächsten gemeinsamen Aufleuchten an. Zähle dessen positive Vielfache im Zeitfenster.')

 parte('variazioni','Rapporti e variazioni relative|Ratios and relative changes|Razones y variaciones relativas|Verhältnisse und relative Änderungen',['rapporti','percentuali'])
 z(1,'Due ingranaggi esterni con $a,b$ denti sono in presa. Il primo compie $n$ giri. Quanti giri compie il secondo in valore assoluto?|Two external gears with $a,b$ teeth mesh. The first turns $n$ times. How many turns does the second make, ignoring direction?|Dos ruedas dentadas de $a,b$ dientes engranan. La primera da $n$ vueltas. ¿Cuántas da la segunda sin tener en cuenta el sentido?|Zwei außenverzahnte Räder mit $a,b$ Zähnen greifen ineinander. Das erste dreht sich $n$ Mal. Wie viele Umdrehungen macht das zweite unabhängig von der Drehrichtung?',i=>{
  const a=12+2*i,d=26+2*i,n=7+i
  return [t`a=${a},\quad b=${d},\quad n=${n}`,t`N=${f(a*n,d)}`,t`an=bN`,t`N=\frac{${a}\cdot ${n}}{${d}}`]
 },'Al contatto passa lo stesso numero di denti su ciascuna ruota. I giri sono quindi inversamente proporzionali ai numeri di denti.|The same number of teeth passes the contact point on each wheel. Turns are therefore inversely proportional to tooth counts.|Por el contacto pasa el mismo número de dientes de cada rueda. Las vueltas son inversamente proporcionales al número de dientes.|Am Kontaktpunkt laufen gleich viele Zähne beider Räder vorbei. Die Umdrehungszahlen sind daher umgekehrt proportional zu den Zähnezahlen.')
 z(2,'Dopo una riduzione del $p$ per cento il prezzo è $S$ euro. Trova il prezzo iniziale.|After a reduction of $p$ percent the price is $S$ euros. Find the initial price.|Tras una rebaja del $p$ por ciento el precio es de $S$ euros. Halla el precio inicial.|Nach einem Rabatt von $p$ Prozent beträgt der Preis $S$ Euro. Bestimme den ursprünglichen Preis.',i=>{
  const p=10+5*i,k=2+i
  return [t`p=${p},\quad S=${k*(100-p)}`,t`${100*k}\,\mathrm{EUR}`]
 })
 z(3,'Il lato di un quadrato aumenta del $p$ per cento. Di quale percentuale deve diminuire l’area nuova per tornare all’area iniziale?|A square’s side increases by $p$ percent. By what percentage must the new area decrease to return to the original area?|El lado de un cuadrado aumenta un $p$ por ciento. ¿Qué porcentaje debe disminuir el área nueva para volver a la inicial?|Die Seitenlänge eines Quadrats steigt um $p$ Prozent. Um wie viel Prozent muss die neue Fläche sinken, um wieder die ursprüngliche Fläche zu erreichen?',i=>{
  const p=5+5*i,w=(100+p)**2
  return [t`p=${p}`,t`${f(100*(w-10000),w)}\%`,t`\frac{A_1}{A_0}=\left(\frac{${100+p}}{100}\right)^2=\frac{${w}}{10000}`,t`100\frac{A_1-A_0}{A_1}=100\left(1-\frac{10000}{${w}}\right)`]
 },'L’area segue il quadrato del fattore lineare. Per la diminuzione la base di confronto è l’area dopo l’aumento.|Area scales as the square of the linear factor. The base for the decrease is the area after the increase.|El área varía con el cuadrado del factor lineal. La base para la disminución es el área tras el aumento.|Für die Fläche gilt das Quadrat des linearen Faktors. Bezugsgröße der Abnahme ist die bereits vergrößerte Fläche.')

 parte('potenze','Potenze e notazione scientifica|Powers and scientific notation|Potencias y notación científica|Potenzen und wissenschaftliche Schreibweise',['potenze','notazione-scientifica'])
 z(1,'Scrivi come unica potenza di due.|Write as a single power of two.|Escribe como una sola potencia de dos.|Schreibe als eine einzige Zweierpotenz.',i=>{
  const a=3+i,d=a+2
  return [t`8^{${a}}\cdot4^{-${d}}`,t`2^{${3*a-2*d}}`,t`(2^3)^{${a}}\cdot(2^2)^{-${d}}`,t`2^{${3*a}-${2*d}}`]
 },'Riscrivi entrambe le basi come potenze di due. Moltiplica gli esponenti nelle potenze annidate e sommali nel prodotto.|Rewrite both bases as powers of two. Multiply nested exponents and add exponents in the product.|Expresa ambas bases como potencias de dos. Multiplica los exponentes anidados y súmalos en el producto.|Schreibe beide Basen als Zweierpotenzen. Multipliziere die Exponenten verschachtelter Potenzen und addiere sie beim Produkt.')
 z(2,'Calcola in notazione scientifica normalizzata.|Evaluate in normalised scientific notation.|Calcula en notación científica normalizada.|Berechne in normierter wissenschaftlicher Schreibweise.',i=>{
  const a=2+i,k=4+i
  return [t`(${a}\cdot10^{-${k}})(7\cdot10^3)`,t`${String(7*a/10).replace('.','{,}')}\cdot10^{${4-k}}`]
 })
 z(3,'Ogni campione occupa $s$ byte e ne arrivano $n$ al secondo per $m$ minuti. Trova il volume totale in megabyte decimali.|Each sample takes $s$ bytes and $n$ samples arrive per second for $m$ minutes. Find the total in decimal megabytes.|Cada muestra ocupa $s$ bytes y llegan $n$ por segundo durante $m$ minutos. Halla el total en megabytes decimales.|Jede Probe benötigt $s$ Byte. Pro Sekunde treffen $n$ Proben ein, insgesamt $m$ Minuten lang. Bestimme das Volumen in dezimalen Megabyte.',i=>{
  const a=2+i,m=4+i
  return [t`s=${a}\cdot10^2,\quad n=3\cdot10^3,\quad m=${m}`,t`${18*a*m}\,\mathrm{MB}`,t`N=3\cdot10^3\cdot60\cdot ${m}`,t`\frac{sN}{10^6}=\frac{${a}\cdot3\cdot60\cdot ${m}}{10}`]
 },'Conta prima i campioni in tutti i secondi. Moltiplica per la dimensione di uno e dividi per un milione di byte per megabyte.|Count the samples over all seconds. Multiply by the size of one and divide by one million bytes per megabyte.|Cuenta las muestras de todos los segundos. Multiplica por el tamaño de una y divide por un millón de bytes por megabyte.|Zähle die Proben über alle Sekunden. Multipliziere mit der Größe einer Probe und teile durch eine Million Byte je Megabyte.')

 parte('radici','Radici, segno e distanza|Roots, sign and distance|Raíces, signo y distancia|Wurzeln, Vorzeichen und Abstand',['radici','razionalizzazione','valore-assoluto'])
 z(1,'Calcola usando la radice principale.|Evaluate using the principal square root.|Calcula con la raíz principal.|Berechne mit der nichtnegativen Quadratwurzel.',i=>{
  const a=2+i,d=a+5+i%3
  return [t`\sqrt{(${a}-${d})^2}-(${a}-${d})`,String(2*(d-a)),t`\sqrt{(${a}-${d})^2}=|${a}-${d}|=${d-a}`,t`${d-a}-(-${d-a})`]
 },'La radice del quadrato è il valore assoluto. Qui il numero di partenza è negativo e viene poi sottratto.|The square root of the square is the absolute value. Here the original number is negative and is then subtracted.|La raíz del cuadrado es el valor absoluto. Aquí el número inicial es negativo y después se resta.|Die Quadratwurzel des Quadrats ist der Betrag. Die ursprüngliche Zahl ist negativ und wird anschließend abgezogen.')
 z(2,'Riduci la somma a un solo radicale con coefficiente intero.|Reduce the sum to a single radical with an integer coefficient.|Reduce la suma a un radical con coeficiente entero.|Fasse die Summe zu einer Wurzel mit ganzzahligem Vorfaktor zusammen.',i=>{
  const a=2+i,d=3+i%3
  return [t`\sqrt{${3*a*a}}+2\sqrt{${3*d*d}}`,t`${a+2*d}\sqrt3`]
 })
 z(3,'Razionalizza e semplifica la differenza.|Rationalise and simplify the difference.|Racionaliza y simplifica la diferencia.|Mache die Nenner rational und vereinfache die Differenz.',i=>{
  const a=[3,5,6,7,10,11,13,14,15][i]
  return [t`\frac{1}{\sqrt{${a}}-1}-\frac{1}{\sqrt{${a}}+1}`,f(2,a-1),t`\frac{(\sqrt{${a}}+1)-(\sqrt{${a}}-1)}{(\sqrt{${a}}-1)(\sqrt{${a}}+1)}`,t`\frac{2}{${a}-1}`]
 },'I denominatori sono coniugati. Il loro prodotto è una differenza di quadrati e le radici al numeratore si cancellano.|The denominators are conjugates. Their product is a difference of squares and the radicals in the numerator cancel.|Los denominadores son conjugados. Su producto es una diferencia de cuadrados y las raíces del numerador se cancelan.|Die Nenner sind konjugiert. Ihr Produkt ist eine Differenz von Quadraten und im Zähler fallen die Wurzeln weg.')

 parte('fattori','Coefficienti e fattori comuni|Coefficients and common factors|Coeficientes y factores comunes|Koeffizienten und gemeinsame Faktoren',['polinomi','scomposizioni','cubi-resto','frazioni-algebriche'])
 z(1,'Trova il coefficiente di $x^2$ nel prodotto.|Find the coefficient of $x^2$ in the product.|Halla el coeficiente de $x^2$ en el producto.|Bestimme den Koeffizienten von $x^2$ im Produkt.',i=>{
  const a=3+i,d=2+i%4
  return [t`(x-${a})(x^2+${d}x-7)`,String(d-a),t`x\cdot ${d}x-${a}\cdot x^2`,t`(${d}-${a})x^2`]
 },'Contribuiscono il prodotto dei due termini lineari e quello del termine costante per il termine quadratico.|Two products contribute, the two linear terms together and the constant times the quadratic term.|Contribuyen el producto de los términos lineales y el de la constante por el término cuadrático.|Es zählen das Produkt der linearen Terme und das Produkt aus Konstante und quadratischem Term.')
 z(2,'Scomponi completamente sui reali.|Factor completely over the reals.|Factoriza completamente sobre los reales.|Zerlege vollständig über den reellen Zahlen.',i=>{
  const a=2+i
  return [t`x^4+${a**3}x`,t`x(x+${a})(x^2-${a}x+${a*a})`]
 })
 z(3,'Semplifica indicando anche le esclusioni iniziali.|Simplify and give the original exclusions.|Simplifica indicando las exclusiones iniciales.|Vereinfache und gib die ursprünglichen Ausschlüsse an.',i=>{
  const a=2+i
  return [t`\frac{x^3-${a**3}}{x^2-${a*a}}`,t`\frac{x^2+${a}x+${a*a}}{x+${a}},\quad x\ne\pm ${a}`,t`x^3-${a**3}=(x-${a})(x^2+${a}x+${a*a})`,t`x^2-${a*a}=(x-${a})(x+${a})`]
 },'Il fattore comune si cancella solo dove la frazione esiste. Conserva entrambe le esclusioni anche dopo la riduzione.|The common factor cancels only where the fraction exists. Keep both exclusions after simplification.|El factor común se cancela solo donde existe la fracción. Conserva ambas exclusiones tras simplificar.|Kürze den gemeinsamen Faktor nur im Definitionsbereich des Bruchs. Beide Ausschlüsse bleiben erhalten.')

 parte('lineari','Equazioni e vincoli simultanei|Equations and simultaneous constraints|Ecuaciones y restricciones simultáneas|Gleichungen und gemeinsame Bedingungen',['equazioni-lineari','sistemi'])
 z(1,'Trova l’incognita reale.|Find the real unknown.|Halla la incógnita real.|Bestimme die reelle Unbekannte.',i=>{
  const a=3+i,d=a+2
  return [t`\frac{x+2}{${a}}=\frac{x+5}{${d}}`,t`x=${f(5*a-2*d,2)}`,t`${d}(x+2)=${a}(x+5)`,t`2x=${5*a}-${2*d}`]
 },'Moltiplica per il prodotto dei due denominatori, entrambi positivi. Riunisci i termini con l’incognita nello stesso membro.|Multiply by the product of the two positive denominators. Collect the terms in the unknown on one side.|Multiplica por el producto de los denominadores positivos. Agrupa los términos con la incógnita en el mismo miembro.|Multipliziere mit dem Produkt der beiden positiven Nenner. Fasse die Terme mit der Unbekannten auf einer Seite zusammen.')
 z(2,'Per quale $k$ l’equazione non ha soluzioni reali?|For which $k$ does the equation have no real solution?|¿Para qué valor de $k$ no hay solución real?|Für welches $k$ gibt es keine reelle Lösung?',i=>{
  const a=3+i,d=2+i%4
  return [t`k(${d}x+1)=${a*d}x+${a+1}`,t`k=${a}`]
 })
 z(3,'Un’officina usa solo barre da 2 e 5 metri. Consuma $N$ barre intere per un totale di $L$ metri. Trova il numero di barre corte e di barre lunghe, in quest’ordine.|A workshop uses only 2 and 5 metre rods. It consumes $N$ whole rods totalling $L$ metres. Find the counts of short and long rods in that order.|Un taller usa solo barras de 2 y 5 metros. Utiliza $N$ barras enteras que suman $L$ metros. Halla las cantidades de barras cortas y largas, en ese orden.|Eine Werkstatt nutzt nur Stäbe von 2 und 5 Metern. Sie verbraucht $N$ ganze Stäbe mit insgesamt $L$ Metern. Gib die Anzahl der kurzen und der langen Stäbe in dieser Reihenfolge an.',i=>{
  const n=20+2*i,y=6+i,l=2*n+3*y
  return [t`N=${n},\quad L=${l}`,t`(${n-y},${y})`,t`x+y=${n},\qquad 2x+5y=${l}`,t`3y=${l}-2\cdot ${n}=${3*y}`]
 },'Sottrai il doppio del numero di barre dalla lunghezza totale. Restano tre metri per ciascuna barra lunga.|Subtract twice the rod count from the total length. Three metres remain per long rod.|Resta el doble del número de barras de la longitud total. Quedan tres metros por cada barra larga.|Ziehe die doppelte Stabanzahl von der Gesamtlänge ab. Pro langem Stab bleiben drei Meter übrig.')

 parte('quadratiche','Radici, parametri e sostituzioni|Roots, parameters and substitutions|Raíces, parámetros y sustituciones|Nullstellen, Parameter und Substitutionen',['equazioni-quadratiche','quadrato-completo'])
 z(1,'Risolvi nei reali completando il quadrato.|Solve over the reals by completing the square.|Resuelve en los reales completando el cuadrado.|Löse durch quadratische Ergänzung über den reellen Zahlen.',i=>{
  const a=3+i,d=2+i%3
  return [t`x^2+${2*a}x=${d*d-a*a}`,t`x\in\{${-a-d},${-a+d}\}`,t`x^2+${2*a}x+${a*a}=${d*d}`,t`x+${a}=\pm ${d}`]
 },'Aggiungi il quadrato di metà del coefficiente lineare ai due membri. Considera entrambi i segni della radice.|Add the square of half the linear coefficient to both sides. Take both signs of the square root.|Suma a ambos miembros el cuadrado de la mitad del coeficiente lineal. Considera los dos signos de la raíz.|Addiere auf beiden Seiten das Quadrat des halben linearen Koeffizienten. Berücksichtige beide Vorzeichen der Wurzel.')
 z(2,'Trova i valori reali di $k$ che danno due radici reali distinte.|Find all real $k$ giving two distinct real roots.|Halla los valores reales de $k$ que dan dos raíces reales distintas.|Bestimme alle reellen $k$, für die es zwei verschiedene reelle Lösungen gibt.',i=>{
  const a=2+i
  return [t`x^2+2kx+${a*a}=0`,t`k\in(-\infty,-${a})\cup(${a},+\infty)`]
 })
 z(3,'Risolvi l’equazione biquadratica in campo reale.|Solve the biquadratic equation over the reals.|Resuelve la ecuación bicuadrada en los reales.|Löse die biquadratische Gleichung über den reellen Zahlen.',i=>{
  const a=3+i,d=2+i%3
  return [t`x^4-${a*a-d}x^2-${a*a*d}=0`,t`x=\pm ${a}`,t`u=x^2\ge 0,\qquad(u-${a*a})(u+${d})=0`,t`u=${a*a}\Rightarrow x^2=${a*a}`]
 },'La variabile ausiliaria è un quadrato. Scarta la sua radice negativa e ricava due valori opposti dalla radice positiva.|The auxiliary variable is a square. Discard its negative root and recover two opposite values from the positive root.|La variable auxiliar es un cuadrado. Descarta la raíz negativa y recupera dos valores opuestos de la positiva.|Die Hilfsvariable ist ein Quadrat. Verwirf ihre negative Lösung. Die positive liefert zwei entgegengesetzte Werte.')

 parte('segni','Intersezioni e segni|Intersections and signs|Intersecciones y signos|Schnittmengen und Vorzeichen',['disequazioni','segni-prodotti','segni-frazioni'])
 z(1,'Scrivi la soluzione come intervallo.|Write the solution as an interval.|Expresa la solución como intervalo.|Gib die Lösung als Intervall an.',i=>{
  const a=2+i,d=4+i%3
  return [t`-${a}<${d}-2x\le ${a+5}`,t`[${f(d-a-5,2)},${f(d+a,2)})`,t`-${a+d}<-2x\le ${a+5-d}`,t`${f(d+a,2)}>x\ge ${f(d-a-5,2)}`]
 },'Sottrai la costante in tutte le posizioni. Dividere per meno due inverte entrambi i versi e scambia gli estremi.|Subtract the constant throughout. Dividing by negative two reverses both inequalities and swaps the endpoints.|Resta la constante en los tres términos. Dividir por menos dos invierte ambas desigualdades e intercambia los extremos.|Ziehe die Konstante überall ab. Teilen durch minus zwei kehrt beide Ungleichungen um und vertauscht die Grenzen.')
 z(2,'Trova la soluzione reale del prodotto di tre fattori.|Solve the three-factor inequality over the reals.|Resuelve la inecuación de tres factores en los reales.|Löse die Ungleichung mit drei Faktoren über den reellen Zahlen.',i=>{
  const a=2+i,d=a+4
  return [t`(x+${a})(x-1)(${d}-x)>0`,t`(-\infty,-${a})\cup(1,${d})`]
 })
 z(3,'Determina dove la frazione è non negativa.|Find where the fraction is nonnegative.|Determina dónde la fracción es no negativa.|Bestimme, wo der Bruch nichtnegativ ist.',i=>{
  const a=2+i,d=a+3,c=3+i%3
  return [t`\frac{x-${d}}{(x-${a})^2(x+${c})}\ge 0`,t`(-\infty,-${c})\cup[${d},+\infty)`,t`x\notin\{-${c},${a}\}`,t`\frac{x-${d}}{x+${c}}\ge0\qquad (x\ne ${a})`]
 },'Il quadrato è positivo dove è definito il quoziente. Togliendolo mantieni l’esclusione del suo zero. Il rapporto resta negativo fra i due estremi semplici.|The square is positive wherever the quotient exists. Keep its zero excluded when removing it. The ratio is negative between the two simple endpoints.|El cuadrado es positivo donde existe el cociente. Al quitarlo conserva la exclusión de su cero. La razón es negativa entre los dos extremos simples.|Im Definitionsbereich ist das Quadrat positiv. Seine Nullstelle bleibt beim Weglassen ausgeschlossen. Zwischen den beiden einfachen Grenzen ist der Quotient negativ.')

 parte('domini','Esistenza e verifica delle radici|Domain checks and root verification|Dominio y comprobación de raíces|Definitionsbereich und Lösungsprobe',['dominio','equazioni-irrazionali'])
 z(1,'Indica i valori ammessi dalla formula.|State the admissible values for the formula.|Indica los valores admitidos por la fórmula.|Gib die zulässigen Werte für die Formel an.',i=>{
  const a=4+i
  return [t`\frac{3}{\sqrt{x^2-${a*a}}}`,t`x<-${a}\quad\lor\quad x>${a}`,t`x^2-${a*a}>0`,t`|x|>${a}`]
 },'La radice deve esistere ed essere diversa da zero perché è al denominatore. Il radicando deve quindi essere strettamente positivo.|The square root in the denominator must exist and be nonzero. Its radicand must therefore be strictly positive.|La raíz del denominador debe existir y no anularse. Por tanto el radicando debe ser estrictamente positivo.|Die Wurzel im Nenner muss existieren und darf nicht null sein. Ihr Radikand muss also strikt positiv sein.')
 z(2,'Risolvi in campo reale mantenendo le condizioni iniziali.|Solve over the reals subject to the original restrictions.|Resuelve en los reales conservando las condiciones iniciales.|Löse über den reellen Zahlen unter Beachtung der ursprünglichen Bedingungen.',i=>{
  const a=3+i,d=a+2
  return [t`\frac{x^2-${a*a}}{x-${a}}=${a+d}`,t`x=${d}`]
 })
 z(3,'Trova tutte le soluzioni reali dell’equazione con due radicali.|Find all real solutions of the two-radical equation.|Halla todas las soluciones reales de la ecuación con dos radicales.|Bestimme alle reellen Lösungen der Gleichung mit zwei Wurzeln.',i=>{
  const a=2+i,d=2+i%3,c=(a+d)**2-a*a
  return [t`\sqrt{x+${c}}-\sqrt{x}=${d}`,t`x=${a*a}`,t`x\ge0,\quad\sqrt{x+${c}}=\sqrt{x}+${d}`,t`${c}=${2*d}\sqrt x+${d*d}\Rightarrow\sqrt x=${a}`,t`\sqrt{${(a+d)**2}}-\sqrt{${a*a}}=${d}`]
 },'Isola una radice. I membri sono non negativi e si possono elevare al quadrato. Elimina la radice rimasta e controlla il risultato nella formula iniziale.|Isolate one radical. Both sides are nonnegative, so they can be squared. Remove the remaining root and check the original equation.|Aísla una raíz. Ambos miembros son no negativos y se pueden elevar al cuadrado. Elimina la raíz restante y comprueba la ecuación inicial.|Isoliere eine Wurzel. Beide Seiten sind nichtnegativ und dürfen quadriert werden. Beseitige die verbleibende Wurzel und prüfe die Ausgangsgleichung.')
}
