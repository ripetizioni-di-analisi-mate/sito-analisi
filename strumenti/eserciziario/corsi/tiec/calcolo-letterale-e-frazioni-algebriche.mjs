import {laboratorio} from '../../laboratorio.mjs'
const t=String.raw
export default b=>{
 const {parte,serie:z,frazione:f,righe:r}=laboratorio(b)
 parte('monomi','Coefficienti e gradi dei monomi|Coefficients and degrees of monomials|Coeficientes y grados de monomios|Koeffizienten und Grade von Monomen',['monomio','monomi-simili','operazioni-monomi'])
 z(1,'Riduci i termini simili.|Combine like terms.|Reduce los términos semejantes.|Fasse gleichartige Terme zusammen.',i=>{
  const a=3+i,d=2+i%3,h=t`a^{${d}}b`
  return [t`${a}${h}-${3*a+1}b a^{${d}}+${a+1}${h}`,t`-${a}${h}`,t`ba^{${d}}=${h}`,t`${a}-${3*a+1}+${a+1}=-${a}`]
 },'Riordina le lettere. La parte letterale è identica e puoi sommare i coefficienti con i rispettivi segni.|Reorder the variables. All terms have the same variable part, so add the signed coefficients.|Ordena las letras. La parte literal es idéntica y se pueden sumar los coeficientes con su signo.|Ordne die Variablen. Der Variablenteil ist gleich, daher kannst du die Koeffizienten mit ihren Vorzeichen addieren.')
 z(2,'Trova l’esponente naturale $n$ dato il grado totale $g$.|Find the nonnegative integer exponent $n$ given the total degree $g$.|Halla el exponente natural $n$ dado el grado total $g$.|Bestimme den natürlichen Exponenten $n$ aus dem Gesamtgrad $g$.',i=>{
  const a=2+i,d=3+i%3
  return [t`-5x^n(y^${d}z)^2,\quad g=${a+2*d+2}`,t`n=${a}`]
 })
 z(3,'Trova il monomio $M$ che rende vera l’identità.|Find the monomial $M$ that makes this an identity.|Halla el monomio $M$ que hace válida la identidad.|Bestimme das Monom $M$, für das die Identität gilt.',i=>{
  const a=2+i,d=3+i%3,k=3+i
  return [t`M(-${a}xy^2)^3=${k*a**3}x^{${d+3}}y^8`,t`M=-${k}x^{${d}}y^2`,t`(-${a}xy^2)^3=-${a**3}x^3 y^6`,t`\frac{${k*a**3}}{-${a**3}}=-${k},\quad ${d+3}-3=${d},\quad 8-6=2`]
 },'Il cubo conserva il segno negativo del coefficiente. Dividi i coefficienti e sottrai gli esponenti per risalire al fattore mancante.|Cubing preserves the negative sign. Divide the coefficients and subtract the exponents to recover the missing factor.|El cubo conserva el signo negativo. Divide los coeficientes y resta los exponentes para obtener el factor que falta.|Die dritte Potenz erhält das negative Vorzeichen. Dividiere die Koeffizienten und subtrahiere die Exponenten, um den fehlenden Faktor zu finden.')

 parte('grado','Polinomi e cancellazioni|Polynomials and cancellations|Polinomios y cancelaciones|Polynome und wegfallende Terme',['polinomio','operazioni-polinomi','grado-somma'])
 z(1,'Trova il grado totale e il grado in $x$, nell’ordine.|Find the total degree and the degree in $x$, in that order.|Halla el grado total y el grado en $x$, en ese orden.|Gib den Gesamtgrad und dann den Grad in $x$ an.',i=>{
  const n=2+i,d=3+i%3
  return [t`x^{${n}}y^{${d}}-4x^{${n+1}}+y^2`,t`(${n+d},${n+1})`,t`g=\max(${n}+${d},${n+1},2)=${n+d}`,t`g_x=\max(${n},${n+1},0)=${n+1}`]
 },'Per il grado totale confronta le somme degli esponenti di ciascun termine. Per il grado in una sola lettera confronta solo i suoi esponenti.|Compare exponent sums term by term for total degree. For the degree in one variable compare only its exponents.|Para el grado total compara las sumas de exponentes de cada término. Para el grado en una letra compara solo sus exponentes.|Vergleiche für den Gesamtgrad die Exponentensummen der einzelnen Terme. Für den Grad in einer Variablen zählen nur deren Exponenten.')
 z(2,'Ricava il coefficiente di $x^2$ nel prodotto.|Find the coefficient of $x^2$ in the product.|Obtén el coeficiente de $x^2$ en el producto.|Bestimme den Koeffizienten von $x^2$ im Produkt.',i=>{
  const a=2+i,d=3+i%4
  return [t`(${a}x^2-x+3)(2x^2+${d}x-4)`,String(6-4*a-d)]
 })
 z(3,'Per quali $a,b$ la somma ha grado uno?|For which $a,b$ does the sum have degree one?|¿Para qué valores de $a,b$ tiene grado uno la suma?|Für welche $a,b$ hat die Summe Grad eins?',i=>{
  const n=2+i,d=4+i%4
  return [t`(ax^3-${d}x^2+3x)+(${n}x^3+bx^2-1)`,t`a=-${n},\quad b=${d}`,t`(a+${n})x^3+(b-${d})x^2+3x-1`,t`a+${n}=0,\quad b-${d}=0`]
 },'Azzera entrambi i coefficienti dei termini di grado superiore al primo. Il termine lineare resta diverso da zero.|Set both higher-degree coefficients to zero. The linear term remains nonzero.|Anula los dos coeficientes de grado superior a uno. El término lineal sigue siendo distinto de cero.|Setze beide Koeffizienten der höheren Potenzen gleich null. Der lineare Term bleibt ungleich null.')

 parte('prodotti','Quadrati, cubi e tassi di crescita|Squares, cubes and growth rates|Cuadrados, cubos y tasas de crecimiento|Quadrate, Kuben und Wachstumsraten',['quadrato-binomio','somma-per-differenza','quadrato-trinomio','cubo-binomio'])
 z(1,'Riduci la differenza senza sviluppare i quadrati.|Simplify the difference without expanding the squares.|Reduce la diferencia sin desarrollar los cuadrados.|Vereinfache die Differenz, ohne die Quadrate auszumultiplizieren.',i=>{
  const a=2+i,d=3+i%3
  return [t`(${a}x+${d})^2-(${a}x-${d})^2`,t`${4*a*d}x`,t`A-B=${2*d},\quad A+B=${2*a}x`,t`A^2-B^2=${2*d}\cdot ${2*a}x`]
 },'Chiama i due binomi A e B. Nella loro differenza sparisce il termine in x, nella somma quello costante.|Call the two binomials A and B. The x terms cancel in their difference and the constants cancel in their sum.|Llama A y B a los dos binomios. En su diferencia desaparece el término en x y en su suma las constantes.|Nenne die beiden Klammern A und B. In der Differenz entfällt der Term mit x, in der Summe der konstante Term.')
 z(2,'Trova il coefficiente del termine misto $xy$.|Find the coefficient of the mixed term $xy$.|Halla el coeficiente del término mixto $xy$.|Bestimme den Koeffizienten des gemischten Terms $xy$.',i=>{
  const a=3+i,d=2+i%4
  return [t`(${a}x-${d}y+5)^2`,String(-2*a*d)]
 })
 z(3,'Un indice iniziale $I$ cresce ogni anno con tasso $r$ in forma decimale. Scrivi l’incremento totale dopo tre anni come polinomio in $r$.|An index starts at $I$ and grows annually at decimal rate $r$. Write the total increase after three years as a polynomial in $r$.|Un índice inicial $I$ crece cada año a una tasa decimal $r$. Escribe el aumento total tras tres años como polinomio en $r$.|Ein Index mit Anfangswert $I$ wächst jährlich mit der dezimalen Rate $r$. Gib den gesamten Zuwachs nach drei Jahren als Polynom in $r$ an.',i=>{
  const a=60+5*i
  return [t`I=${a}`,t`${a}r^3+${3*a}r^2+${3*a}r`,t`I_3=${a}(1+r)^3`,t`I_3-I=${a}(1+3r+3r^2+r^3)-${a}`]
 },'Moltiplica tre volte per il fattore di crescita, poi sottrai l’indice iniziale. Il termine costante si annulla.|Apply the growth factor three times, then subtract the initial index. The constant term cancels.|Aplica el factor de crecimiento tres veces y resta el índice inicial. El término constante se cancela.|Wende den Wachstumsfaktor dreimal an und ziehe dann den Anfangswert ab. Der konstante Term fällt weg.')

 parte('resti','Divisione e zeri razionali|Division and rational roots|División y raíces racionales|Division und rationale Nullstellen',['divisione-polinomi','regola-ruffini','teorema-resto','teorema-ruffini','zeri-razionali'])
 z(1,'Trova $k$ affinché $P$ sia divisibile per $D$.|Find $k$ such that $P$ is divisible by $D$.|Halla $k$ para que $P$ sea divisible por $D$.|Bestimme $k$ so, dass $P$ durch $D$ teilbar ist.',i=>{
  const a=2+i,d=4+i%3
  return [t`P=x^3+${d}x^2+k,\quad D=x-${a}`,t`k=-${a**3+d*a*a}`,t`P(${a})=${a**3}+${d*a*a}+k`,t`${a**3+d*a*a}+k=0`]
 },'Valuta il dividendo nello zero del divisore. Per avere una divisione esatta il resto deve annullarsi.|Evaluate the dividend at the root of the divisor. Exact division requires a zero remainder.|Evalúa el dividendo en la raíz del divisor. Para que la división sea exacta el resto debe ser cero.|Setze die Nullstelle des Divisors in den Dividenden ein. Bei exakter Division muss der Rest null sein.')
 z(2,'Trova il resto della divisione per il polinomio di secondo grado dato.|Find the remainder on division by the given quadratic.|Calcula el resto de la división por el polinomio de segundo grado dado.|Bestimme den Rest bei Division durch das angegebene quadratische Polynom.',i=>{
  const a=2+i,d=3+i%4
  return [t`(x^3+${d}x^2-1)\div(x^2-${a})`,t`R=${a}x+${a*d-1}`]
 })
 z(3,'Trova lo zero razionale e scomponi il cubico sui razionali.|Find the rational root and factor the cubic over the rationals.|Halla la raíz racional y factoriza el polinomio cúbico sobre los racionales.|Finde die rationale Nullstelle und zerlege das kubische Polynom über den rationalen Zahlen.',i=>{
  const a=3+2*i,d=3+i%3
  return [t`2x^3-${a}x^2+${2*d}x-${a*d}`,r(t`x_0=${f(a,2)}`,t`(2x-${a})(x^2+${d})`),t`x^2(2x-${a})+${d}(2x-${a})`,t`2x-${a}=0,\quad x^2+${d}>0`]
 },'Raggruppa i primi due e gli ultimi due termini. Il fattore lineare comune fornisce l’unico zero reale.|Group the first two and last two terms. Their common linear factor gives the only real root.|Agrupa los dos primeros términos y los dos últimos. El factor lineal común da la única raíz real.|Fasse die beiden ersten und die beiden letzten Terme zusammen. Der gemeinsame lineare Faktor liefert die einzige reelle Nullstelle.')

 parte('fattori','Strategie di scomposizione|Factorisation strategies|Estrategias de factorización|Strategien zum Faktorisieren',['scomposizione','raccoglimento','scomposizione-prodotti-notevoli','somma-differenza-cubi','trinomio-somma-prodotto','trinomio-secondo-grado','scomposizione-ruffini','ordine-scomposizione'])
 z(1,'Scomponi dopo il raccoglimento totale.|Factor out the common factor and finish the factorisation.|Extrae el factor común y completa la factorización.|Klammere den gemeinsamen Faktor aus und zerlege weiter.',i=>{
  const a=3+i,d=2+i%4
  return [t`${d}x^3-${2*d*a}x^2+${d*a*a}x`,t`${d}x(x-${a})^2`,t`${d}x(x^2-${2*a}x+${a*a})`,t`${a*a}=${a}^2,\quad ${2*a}=2\cdot ${a}`]
 },'Raccogli il fattore comune. Il termine centrale negativo e il quadrato finale identificano il quadrato di una differenza.|Factor out the common term. The negative middle term and the final square identify the square of a difference.|Extrae el factor común. El término central negativo y el cuadrado final identifican el cuadrado de una diferencia.|Klammere den gemeinsamen Faktor aus. Der negative Mittelterm und das letzte Quadrat kennzeichnen das Quadrat einer Differenz.')
 z(2,'Scomponi la somma di cubi sui razionali.|Factor the sum of cubes over the rationals.|Factoriza la suma de cubos sobre los racionales.|Zerlege die Summe der Kuben über den rationalen Zahlen.',i=>{
  const a=3+2*i
  return [t`8x^3+${a**3}`,t`(2x+${a})(4x^2-${2*a}x+${a*a})`]
 })
 z(3,'Usa lo zero indicato per scomporre il cubico in fattori lineari.|Use the given root to factor the cubic into linear factors.|Usa la raíz indicada para factorizar en factores lineales.|Zerlege das kubische Polynom mit der angegebenen Nullstelle in Linearfaktoren.',i=>{
  const a=3+i,d=a+2
  return [r(t`P=x^3-${a+d-1}x^2+${a*d-a-d}x+${a*d}`,t`x_0=-1`),t`(x+1)(x-${a})(x-${d})`,t`P=(x+1)(x^2-${a+d}x+${a*d})`,t`${a}+${d}=${a+d},\quad ${a}\cdot ${d}=${a*d}`]
 },'Dividi per il fattore associato allo zero dato. Le due radici del quoziente hanno somma opposta al coefficiente lineare e prodotto uguale al termine noto.|Divide by the factor for the given root. The roots of the quotient add to the negative of its linear coefficient and multiply to its constant term.|Divide por el factor de la raíz dada. Las raíces del cociente suman el opuesto del coeficiente lineal y su producto es el término independiente.|Dividiere durch den Faktor zur gegebenen Nullstelle. Die Nullstellensumme des Quotienten ist das Negative des linearen Koeffizienten, ihr Produkt der konstante Term.')

 parte('multipli','Fattori comuni e denominatori|Common factors and denominators|Factores comunes y denominadores|Gemeinsame Faktoren und Nenner',['mcd-mcm'])
 z(1,'Trova il massimo comune divisore con coefficiente intero positivo.|Find the greatest common divisor with a positive integer coefficient.|Halla el máximo común divisor con coeficiente entero positivo.|Bestimme den größten gemeinsamen Teiler mit positivem ganzzahligem Koeffizienten.',i=>{
  const a=3+i,d=2+i%3
  return [t`${3*a}x^${d}y^5,\quad ${5*a}x^${d+2}y^2`,t`${a}x^${d}y^2`,t`${3*a}=3\cdot ${a},\quad ${5*a}=5\cdot ${a}`,t`\min(${d},${d+2})=${d},\quad\min(5,2)=2`]
 },'Tre e cinque sono coprimi. Conserva il fattore numerico comune e la minore potenza di ciascuna variabile.|Three and five are coprime. Keep the common numeric factor and the smaller power of each variable.|Tres y cinco son coprimos. Conserva el factor numérico común y la menor potencia de cada variable.|Drei und fünf sind teilerfremd. Behalte den gemeinsamen Zahlenfaktor und die kleinere Potenz jeder Variablen.')
 z(2,'Trova il minimo comune multiplo monico dei tre polinomi.|Find the monic least common multiple of the three polynomials.|Halla el mínimo común múltiplo mónico de los tres polinomios.|Bestimme das normierte kleinste gemeinsame Vielfache der drei Polynome.',i=>{
  const a=2+i
  return [t`x^2+${a}x,\quad x^2-${a}x,\quad x^3`,t`x^3(x+${a})(x-${a})`]
 })
 z(3,'Determina il massimo comune divisore monico e il grado del minimo comune multiplo.|Find the monic greatest common divisor and the degree of the least common multiple.|Halla el máximo común divisor mónico y el grado del mínimo común múltiplo.|Bestimme den normierten größten gemeinsamen Teiler und den Grad des kleinsten gemeinsamen Vielfachen.',i=>{
  const a=2+i,d=2+i%3
  return [r(t`A=(x^2-${a*a})^{${d}}`,t`B=(x-${a})^{${d+2}}(x+${a})`),t`D=(x-${a})^{${d}}(x+${a}),\quad g=${2*d+2}`,t`A=(x-${a})^{${d}}(x+${a})^{${d}}`,t`M=(x-${a})^{${d+2}}(x+${a})^{${d}}`]
 },'Scomponi la differenza di quadrati prima di confrontare le potenze. Usa gli esponenti minori per il divisore e somma i maggiori per il grado del multiplo.|Factor the difference of squares first. Use the smaller exponents for the divisor and add the larger ones for the degree of the multiple.|Descompón primero la diferencia de cuadrados. Usa los exponentes menores para el divisor y suma los mayores para el grado del múltiplo.|Zerlege zuerst die Differenz der Quadrate. Die kleineren Exponenten liefern den Teiler, die Summe der größeren den Grad des Vielfachen.')

 parte('frazioni','Dominio delle frazioni algebriche|Domain of rational expressions|Dominio de las fracciones algebraicas|Definitionsbereich von Bruchtermen',['frazione-algebrica','semplificazione-frazioni','operazioni-frazioni'])
 z(1,'Riduci e indica i valori esclusi.|Simplify and state the excluded values.|Simplifica e indica los valores excluidos.|Vereinfache und gib die ausgeschlossenen Werte an.',i=>{
  const a=3+i
  return [t`\frac{x^2-${a*a}}{${a}-x}`,t`-x-${a},\quad x\ne ${a}`,t`x^2-${a*a}=(x-${a})(x+${a})`,t`${a}-x=-(x-${a}),\quad x\ne ${a}`]
 },'Il denominatore è l’opposto di un fattore del numeratore. La semplificazione conserva un segno meno e l’esclusione iniziale.|The denominator is the negative of a numerator factor. Keep the minus sign and the original exclusion when cancelling.|El denominador es el opuesto de un factor del numerador. Al simplificar conserva el signo menos y la exclusión original.|Der Nenner ist das Negative eines Zählerfaktors. Behalte beim Kürzen das Minuszeichen und den ursprünglichen Ausschluss bei.')
 z(2,'Sottrai e indica il dominio reale.|Subtract and give the real domain.|Resta e indica el dominio real.|Subtrahiere und gib den reellen Definitionsbereich an.',i=>{
  const a=3+i,d=2+i%3
  return [t`\frac{x}{x-${a}}-\frac{${d}}{x}`,t`\frac{x^2-${d}x+${a*d}}{x(x-${a})},\quad x\notin\{0,${a}\}`]
 })
 z(3,'Semplifica il quoziente conservando tutte le restrizioni.|Simplify the quotient and keep all restrictions.|Simplifica el cociente manteniendo todas las restricciones.|Vereinfache den Quotienten und behalte alle Einschränkungen bei.',i=>{
  const a=3+i,d=a+2
  return [t`\frac{x^2-${a*a}}{x-${d}}\div\frac{x+${a}}{x}`,t`\frac{x(x-${a})}{x-${d}},\quad x\notin\{-${a},0,${d}\}`,t`x\ne ${d},\quad x\ne0,\quad x+${a}\ne0`,t`\frac{(x-${a})(x+${a})}{x-${d}}\cdot\frac{x}{x+${a}}`]
 },'Oltre ai due denominatori deve essere diverso da zero il divisore. Solo dopo queste esclusioni moltiplica per il reciproco.|Both denominators and the divisor must be nonzero. Record those exclusions before multiplying by the reciprocal.|Los dos denominadores y el divisor deben ser distintos de cero. Anota las exclusiones antes de multiplicar por el recíproco.|Beide Nenner und der Divisor müssen ungleich null sein. Halte die Ausschlüsse fest, bevor du mit dem Kehrwert multiplizierst.')

 parte('rapidi','Verifiche rapide sui coefficienti|Quick coefficient checks|Comprobaciones rápidas de coeficientes|Schnelltests für Koeffizienten',['sostituzione-valori','controlli-rapidi'])
 z(1,'Calcola il termine noto senza espandere il prodotto.|Find the constant term without expanding.|Calcula el término independiente sin desarrollar el producto.|Bestimme den konstanten Term ohne Ausmultiplizieren.',i=>{
  const a=2+i,d=3+i%3
  return [t`P=(2x-${a})^2(x-${d})^3`,String(-a*a*d**3),t`P(0)=(-${a})^2(-${d})^3`,t`P(0)=${a*a}\cdot(-${d**3})`]
 },'Con la sostituzione di zero resta solo il termine costante. La potenza dispari del fattore negativo conserva il segno.|Substitute zero to isolate the constant term. The odd power keeps the negative sign.|Sustituye por cero para aislar el término independiente. La potencia impar conserva el signo negativo.|Setze null ein, um den konstanten Term zu erhalten. Die ungerade Potenz behält das Minuszeichen bei.')
 z(2,'Somma i coefficienti delle sole potenze di grado dispari.|Add only the coefficients of odd powers.|Suma solo los coeficientes de las potencias impares.|Addiere nur die Koeffizienten der ungeraden Potenzen.',i=>{
  const n=3+i
  return [t`P=(1+x)^{${n}}`,String(2**(n-1))]
 })
 z(3,'Di un polinomio $P$ sono dati due valori. Trova la somma dei coefficienti di grado pari, termine noto incluso.|Two values of $P$ are given. Find the sum of even-degree coefficients, including the constant term.|Se dan dos valores de $P$. Halla la suma de los coeficientes de grado par, incluido el término independiente.|Zwei Werte von $P$ sind bekannt. Finde die Summe der Koeffizienten gerader Potenzen einschließlich des konstanten Terms.',i=>{
  const a=21+5*i,d=3+i
  return [t`P(1)=${a},\quad P(-1)=-${d}`,t`S=${f(a-d,2)}`,t`P(1)=S+T,\quad P(-1)=S-T`,t`2S=P(1)+P(-1)=${a}-${d}`]
 },'Chiama T la somma dei coefficienti di grado dispari. Solo quei termini cambiano segno in meno uno, quindi sommando i due valori ottieni il doppio di S.|Let T be the sum of the odd-degree coefficients. Only those terms change sign at minus one, so adding both values gives twice S.|Llama T a la suma de los coeficientes de grado impar. Solo esos términos cambian de signo en menos uno. La suma de los dos valores da el doble de S.|T sei die Summe der Koeffizienten ungerader Potenzen. Nur diese Terme wechseln bei minus eins ihr Vorzeichen. Die Summe der beiden Werte ergibt das Doppelte von S.')
}
