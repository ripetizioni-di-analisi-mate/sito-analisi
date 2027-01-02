import {laboratorio} from '../../laboratorio.mjs'
const t=String.raw
export default b=>{
 const {parte,serie:z,frazione:f,segno:sg}=laboratorio(b)
 parte('formule','Costi e ricavi|Costs and revenue|Costes e ingresos|Kosten und Erlöse',['espressioni-letterali','formule-inverse'])
 z(1,'Dal prezzo unitario $p$, dalle vendite in unità $q$ e dal costo totale $C$ ricava l’utile in euro.|Find profit in euros from unit price $p$, quantity sold $q$ and total cost $C$.|Con el precio unitario $p$, las unidades vendidas $q$ y el coste total $C$, halla el beneficio en euros.|Bestimme den Gewinn in Euro aus dem Stückpreis $p$, der Absatzmenge $q$ und den Gesamtkosten $C$.',i=>{
  const p=12+i,q=30+2*i,c=410+20*i
  return [t`p=${p},\quad q=${q},\quad C=${c}`,t`U=${p*q-c}\,\mathrm{EUR}`,t`R=pq=${p}\cdot ${q}=${p*q}`,t`U=R-C=${p*q}-${c}`]
 },'Moltiplica il prezzo per le unità vendute. Sottraendo i costi dai ricavi puoi ottenere anche una perdita.|Multiply price by units sold. Subtracting costs from revenue may also give a loss.|Multiplica el precio por las unidades vendidas. Al restar los costes de los ingresos también puedes obtener una pérdida.|Multipliziere Preis und Absatzmenge. Nach Abzug der Kosten vom Erlös kann auch ein Verlust entstehen.')
 z(2,'Isola il prezzo $p$ nella formula con quantità $q>0$.|Isolate price $p$ in the formula with quantity $q>0$.|Despeja el precio $p$ en la fórmula con cantidad $q>0$.|Löse die Formel nach dem Preis $p$ auf, wenn $q>0$ gilt.',i=>{
  const a=3+i,d=80+15*i
  return [t`U=(p-${a})q-${d}`,t`p=${a}+\frac{U+${d}}{q}`]
 })
 z(3,'Dato il ricavo $R(q)$, calcola l’incremento esatto passando da $q$ a $q+1$ unità.|Given revenue $R(q)$, find the exact increase from $q$ to $q+1$ units.|Dados los ingresos $R(q)$, halla el incremento exacto al pasar de $q$ a $q+1$ unidades.|Gegeben ist der Erlös $R(q)$. Bestimme die genaue Änderung beim Übergang von $q$ auf $q+1$ Stück.',i=>{
  const a=44+5*i,d=2+i%4
  return [t`R(q)=${a}q-${d}q^2`,t`\Delta R=${a-d}-${2*d}q`,t`\Delta R=R(q+1)-R(q)`,t`\Delta R=${a}-${d}[(q+1)^2-q^2]`,t`(q+1)^2-q^2=2q+1`]
 },'Sottrai i due ricavi. Nel termine quadratico compare la differenza di due quadrati consecutivi.|Subtract the two revenues. The quadratic term gives the difference of consecutive squares.|Resta los ingresos. El término cuadrático da una diferencia de cuadrados consecutivos.|Subtrahiere die Erlöse. Im quadratischen Term entsteht die Differenz aufeinanderfolgender Quadrate.')

 parte('monomi','Grado e operazioni sui monomi|Degree and operations on monomials|Grado y operaciones con monomios|Grad und Rechnen mit Monomen',['monomi','operazioni-monomi'])
 z(1,'Trova coefficiente e grado totale, in quest’ordine.|Give the coefficient and total degree in that order.|Indica el coeficiente y el grado total en ese orden.|Gib den Koeffizienten und dann den Gesamtgrad an.',i=>{
  const a=3+i,d=2+i%3,k=4+i
  return [t`-${k}x^{${a}}y^{${d}}z`,t`(-${k},${a+d+1})`,t`z=z^1`,t`g=${a}+${d}+1`]
 },'Il segno appartiene al coefficiente. Somma gli esponenti, incluso quello implicito pari a uno.|The sign belongs to the coefficient. Add the exponents, including the implicit one.|El signo pertenece al coeficiente. Suma los exponentes, incluido el uno implícito.|Das Vorzeichen gehört zum Koeffizienten. Addiere alle Exponenten einschließlich der nicht ausgeschriebenen Eins.')
 z(2,'Riduci il prodotto a un monomio.|Reduce the product to one monomial.|Reduce el producto a un monomio.|Fasse das Produkt zu einem Monom zusammen.',i=>{
  const a=2+i,d=2+i%3
  return [t`(-${a}x^2y^{${d}})^2(-3xy)`,t`-${3*a*a}x^5y^{${2*d+1}}`]
 })
 z(3,t`Semplifica per $x,y\ne0$.|Simplify for $x,y\ne0$.|Simplifica para $x,y\ne0$.|Vereinfache für $x,y\ne0$.`,i=>{
  const a=3+i,d=3+i%3
  return [t`\frac{(${a}x^3y^{${d}})^2}{-${2*a}x^4y^{${d+1}}}`,t`${f(-a,2)}x^2y^{${d-1}}`,t`\frac{${a*a}}{-${2*a}}\cdot x^{6-4}\cdot y^{${2*d}-${d+1}}`,t`\frac{${a*a}}{-${2*a}}=${f(-a,2)}`]
 },'Eleva al quadrato il numeratore. Dividi i coefficienti e sottrai gli esponenti della stessa lettera.|Square the numerator. Divide coefficients and subtract exponents of like variables.|Eleva al cuadrado el numerador. Divide los coeficientes y resta los exponentes de cada letra.|Quadriere den Zähler. Teile die Koeffizienten und subtrahiere bei gleichen Variablen die Exponenten.')

 parte('identita','Grado e identità dei polinomi|Degree and polynomial identities|Grado e identidades polinómicas|Grad und Polynomidentitäten',['polinomi','grado-di-un-polinomio','operazioni-polinomi','principio-di-identita'])
 z(1,'Dopo la riduzione indica grado e coefficiente direttore.|After simplification give the degree and leading coefficient.|Tras simplificar indica el grado y el coeficiente principal.|Gib nach Vereinfachung Grad und Leitkoeffizienten an.',i=>{
  const a=3+i,d=5+i%3
  return [t`(x^{${a+1}}-${d}x^{${a}}+1)-(x^{${a+1}}+2x^{${a}})`,t`(${a},-${d+2})`,t`x^{${a+1}}-x^{${a+1}}=0`,t`P(x)=(-${d}-2)x^{${a}}+1`]
 },'Distribuisci il segno meno. I termini di grado più alto si annullano.|Distribute the minus sign. The highest terms cancel.|Distribuye el signo menos. Los términos de mayor grado se anulan.|Verteile das Minuszeichen. Die höchsten Terme fallen weg.')
 z(2,'Trova la somma dei coefficienti senza sviluppare il prodotto.|Find the sum of coefficients without expanding.|Halla la suma de coeficientes sin desarrollar.|Bestimme die Koeffizientensumme ohne Ausmultiplizieren.',i=>{
  const a=2+i,d=3+i%3
  return [t`P(x)=(${a}x-1)^3(x^2+${d}x+1)`,String((a-1)**3*(d+2))]
 })
 z(3,'Determina $a,b$ affinché l’identità valga per ogni $x$.|Find $a,b$ so the identity holds for all $x$.|Determina $a,b$ para que la identidad valga para todo $x$.|Bestimme $a,b$, sodass die Identität für alle $x$ gilt.',i=>{
  const a=3+i,d=2+i%4,k=4+i
  return [t`(ax+b)(x-${k})=${a}x^2${sg(d-a*k)}x-${d*k}`,t`a=${a},\quad b=${d}`,t`ax^2+(b-${k}a)x-${k}b`,t`a=${a},\quad -${k}b=-${d*k}`,t`b-${k}a=${sg(d-a*k)}`]
 },'Confronta prima i termini quadratici e quelli costanti. Verifica poi il coefficiente lineare.|Compare quadratic and constant terms first. Then check the linear coefficient.|Compara primero los términos cuadráticos y constantes. Comprueba después el coeficiente lineal.|Vergleiche zuerst die quadratischen und konstanten Terme. Prüfe danach den linearen Koeffizienten.')

 parte('prodotti','Prodotti notevoli e calcolo rapido|Special products and mental arithmetic|Productos notables y cálculo mental|Binomische Formeln und Kopfrechnen',['prodotti-notevoli'])
 z(1,'Calcola usando una differenza di quadrati.|Evaluate using a difference of squares.|Calcula mediante una diferencia de cuadrados.|Berechne mithilfe einer Differenz von Quadraten.',i=>{
  const a=100+10*i,d=2+i
  return [t`${a-d}\cdot ${a+d}`,String(a*a-d*d),t`(${a}-${d})(${a}+${d})`,t`${a}^2-${d}^2`]
 },'Usa la media dei due fattori come centro. Gli scarti opposti eliminano i termini misti.|Use the mean of the factors as the centre. Opposite deviations cancel the cross terms.|Usa la media de los factores como centro. Las desviaciones opuestas cancelan los términos mixtos.|Nutze den Mittelwert der Faktoren als Mitte. Die entgegengesetzten Abweichungen lassen die gemischten Terme wegfallen.')
 z(2,'Trova il coefficiente di $x$ nello sviluppo del cubo.|Find the coefficient of $x$ in the expanded cube.|Halla el coeficiente de $x$ en el desarrollo del cubo.|Bestimme den Koeffizienten von $x$ in der ausmultiplizierten dritten Potenz.',i=>{
  const a=2+i,d=3+i%4
  return [t`(${a}x-${d})^3`,String(3*a*d*d)]
 })
 z(3,'Dalla somma e dal prodotto di due numeri reali calcola la somma dei loro cubi.|From the sum and product of two real numbers find the sum of their cubes.|Con la suma y el producto de dos números reales calcula la suma de sus cubos.|Berechne aus Summe und Produkt zweier reeller Zahlen die Summe ihrer dritten Potenzen.',i=>{
  const s=6+i,p=4+i
  return [t`x+y=${s},\quad xy=${p}`,t`x^3+y^3=${s**3-3*p*s}`,t`(x+y)^3=x^3+y^3+3xy(x+y)`,t`x^3+y^3=${s}^3-3\cdot ${p}\cdot ${s}`]
 },'Sviluppa il cubo della somma e raccogli il prodotto nei due termini misti.|Expand the cube of the sum and factor the product out of the two cross terms.|Desarrolla el cubo de la suma y saca el producto como factor común en los términos mixtos.|Multipliziere die dritte Potenz der Summe aus und klammere in den gemischten Termen das Produkt aus.')

 parte('fattori','Scomposizioni successive|Factoring in stages|Factorización por etapas|Schrittweises Faktorisieren',['scomposizione','raccoglimento','scomposizione-prodotti-notevoli','trinomio-di-secondo-grado'])
 z(1,'Scomponi raccogliendo il massimo fattore comune e usando un prodotto notevole.|Factor out the greatest common factor and use a special product.|Saca el máximo factor común y usa un producto notable.|Klammere den größten gemeinsamen Faktor aus und nutze eine binomische Formel.',i=>{
  const a=2+i,d=3+i%3
  return [t`${a}x^3-${a*d*d}x`,t`${a}x(x-${d})(x+${d})`,t`${a}x(x^2-${d*d})`,t`${d*d}=${d}^2`]
 },'Raccogli il fattore comune ai due termini. Nella parentesi rimane una differenza di quadrati.|Remove the common factor. A difference of squares remains in brackets.|Extrae el factor común. Queda una diferencia de cuadrados entre paréntesis.|Klammere den gemeinsamen Faktor aus. In der Klammer bleibt eine Differenz von Quadraten.')
 z(2,'Scomponi per raccoglimento parziale.|Factor by grouping.|Factoriza por agrupación.|Faktorisiere durch Gruppieren.',i=>{
  const a=3+i,d=2+i%4
  return [t`xy+${a}x-${d}y-${d*a}`,t`(x-${d})(y+${a})`]
 })
 z(3,'Scomponi il trinomio in due fattori lineari interi.|Factor the trinomial into two linear factors with integer coefficients.|Factoriza el trinomio en dos factores lineales con coeficientes enteros.|Zerlege das Trinom in zwei Linearfaktoren mit ganzzahligen Koeffizienten.',i=>{
  const a=2+i,d=3+i%3
  return [t`${a}x^2+${a*d-1}x-${d}`,t`(${a}x-1)(x+${d})`,t`${a}x^2+${a*d}x-x-${d}`,t`${a}x(x+${d})-(x+${d})`]
 },'Spezza il termine lineare in modo da ottenere lo stesso binomio nei due gruppi. Espandendo il risultato ricontrolla il segno del termine noto.|Split the linear term to get a common binomial in both groups. Expand the result to check the constant term’s sign.|Desdobla el término lineal para obtener un binomio común en los dos grupos. Desarrolla el resultado para comprobar el signo del término independiente.|Zerlege den linearen Term so, dass beide Gruppen dasselbe Binom enthalten. Kontrolliere durch Ausmultiplizieren das Vorzeichen der Konstante.')

 parte('divisione','Resto e divisione sintetica|Remainders and synthetic division|Resto y división sintética|Rest und Horner-Schema',['divisione-con-resto','regola-di-ruffini','teorema-del-resto'])
 z(1,'Calcola il resto della divisione per il divisore indicato.|Find the remainder on division by the stated divisor.|Calcula el resto de la división por el divisor indicado.|Bestimme den Divisionsrest für den angegebenen Divisor.',i=>{
  const a=2+i,d=4+i%4
  return [t`P(x)=x^3-${d}x+5,\quad D(x)=x+${a}`,t`R=${d*a+5-a**3}`,t`D(-${a})=0`,t`R=P(-${a})=(-${a})^3+${d*a}+5`]
 },'Il resto è il valore del polinomio nello zero del divisore. Qui lo zero è negativo.|The remainder is the polynomial evaluated at the divisor’s root. That root is negative here.|El resto es el valor del polinomio en la raíz del divisor. Aquí la raíz es negativa.|Der Rest ist der Polynomwert an der Nullstelle des Divisors. Diese ist hier negativ.')
 z(2,'Ricava il quoziente della divisione esatta.|Find the quotient of this exact division.|Halla el cociente de esta división exacta.|Bestimme den Quotienten dieser Division ohne Rest.',i=>{
  const a=2+i,d=3+i
  return [t`(x^3-${a}x^2+${d}x-${a*d})\div(x-${a})`,t`Q(x)=x^2+${d}`]
 })
 z(3,'Trova quoziente e resto, includendo il coefficiente mancante nella divisione sintetica.|Find quotient and remainder, including the missing coefficient in synthetic division.|Halla cociente y resto incluyendo el coeficiente ausente en la división sintética.|Bestimme Quotient und Rest und beachte im Horner-Schema den fehlenden Koeffizienten.',i=>{
  const a=2+i,d=4+i%3,c=a*a+d
  return [t`(x^3+${d}x-7)\div(x-${a})`,t`Q=x^2+${a}x+${c},\quad R=${a*c-7}`,t`(1,0,${d},-7)`,t`0+${a}\cdot 1=${a},\quad ${d}+${a}^2=${c}`,t`-7+${a}\cdot ${c}=${a*c-7}`]
 },'Scrivi zero per il termine quadratico. A ogni passo moltiplica il risultato precedente per lo zero del divisore e aggiungi il coefficiente successivo. L’ultimo valore è il resto.|Write zero for the quadratic term. Multiply each result by the divisor’s root and add the next coefficient. The final value is the remainder.|Escribe cero para el término cuadrático. Multiplica cada resultado por la raíz del divisor y suma el coeficiente siguiente. El último valor es el resto.|Setze für den quadratischen Term null ein. Multipliziere jedes Ergebnis mit der Nullstelle des Divisors und addiere den nächsten Koeffizienten. Der letzte Wert ist der Rest.')

 parte('multipli','Divisori e multipli di polinomi|Polynomial divisors and multiples|Divisores y múltiplos de polinomios|Teiler und Vielfache von Polynomen',['mcd-e-mcm-polinomi'])
 z(1,'Trova il massimo comune divisore monico.|Find the monic greatest common divisor.|Halla el máximo común divisor mónico.|Bestimme den normierten größten gemeinsamen Teiler.',i=>{
  const a=3+i,d=2+i%3
  return [t`x^{${d}}(x-${a})^2,\quad x^{${d+2}}(x-${a})`,t`x^{${d}}(x-${a})`,t`\min(${d},${d+2})=${d}`,t`\min(2,1)=1`]
 },'Per ogni fattore comune conserva il minore dei due esponenti.|For each common factor keep the smaller exponent.|Para cada factor común conserva el exponente menor.|Übernimm für jeden gemeinsamen Faktor den kleineren Exponenten.')
 z(2,'Trova il minimo comune multiplo monico.|Find the monic least common multiple.|Halla el mínimo común múltiplo mónico.|Bestimme das normierte kleinste gemeinsame Vielfache.',i=>{
  const a=3+i
  return [t`x^2-${a*a},\quad x^2-${2*a}x+${a*a}`,t`(x-${a})^2(x+${a})`]
 })
 z(3,'Due polinomi monici hanno gradi $p,q$. Il loro massimo comune divisore ha grado $d$. Trova il grado del minimo comune multiplo.|Two monic polynomials have degrees $p,q$. Their greatest common divisor has degree $d$. Find the degree of the least common multiple.|Dos polinomios mónicos tienen grados $p,q$. El máximo común divisor tiene grado $d$. Halla el grado del mínimo común múltiplo.|Zwei normierte Polynome haben die Grade $p,q$. Der größte gemeinsame Teiler hat Grad $d$. Bestimme den Grad des kleinsten gemeinsamen Vielfachen.',i=>{
  const a=5+i,d=3+i%3,c=2+i%2
  return [t`p=${a},\quad q=${d},\quad d=${c}`,t`m=${a+d-c}`,t`d+m=p+q=${a+d}`,t`m=${a+d}-${c}`]
 },'Per ogni fattore la somma tra esponente minimo e massimo coincide con la somma dei due esponenti originali. La stessa relazione vale per i gradi.|For each factor the minimum plus the maximum exponent equals the sum of the original exponents. The same relation holds for degrees.|Para cada factor la suma de los exponentes mínimo y máximo coincide con la suma de los originales. Lo mismo vale para los grados.|Für jeden Faktor ist die Summe aus kleinstem und größtem Exponenten gleich der Summe der ursprünglichen Exponenten. Dasselbe gilt für die Grade.')

 parte('frazioni','Frazioni algebriche e costo medio|Algebraic fractions and average cost|Fracciones algebraicas y coste medio|Algebraische Brüche und Durchschnittskosten',['frazioni-algebriche','semplificazione-frazioni-algebriche','operazioni-frazioni-algebriche'])
 z(1,'Semplifica indicando i valori esclusi.|Simplify and state the excluded values.|Simplifica e indica los valores excluidos.|Vereinfache und gib die ausgeschlossenen Werte an.',i=>{
  const a=3+i
  return [t`\frac{x^2+${2*a}x+${a*a}}{x^2+${a}x}`,t`\frac{x+${a}}x,\quad x\notin\{-${a},0\}`,t`x^2+${a}x=x(x+${a})`,t`\frac{(x+${a})^2}{x(x+${a})}`]
 },'Escludi gli zeri del denominatore e poi cancella solo una copia del fattore comune.|Exclude the denominator’s zeros and then cancel just one copy of the common factor.|Excluye los ceros del denominador y después cancela una sola copia del factor común.|Schließe die Nullstellen des Nenners aus und kürze dann genau einmal den gemeinsamen Faktor.')
 z(2,'Riduci a una frazione e indica le condizioni di esistenza.|Combine into one fraction and give the domain restrictions.|Reduce a una fracción e indica las condiciones de existencia.|Fasse zu einem Bruch zusammen und gib die Definitionsbedingungen an.',i=>{
  const a=3+i
  return [t`\frac{1}{x-${a}}+\frac{1}{x+${a}}`,t`\frac{2x}{x^2-${a*a}},\quad x\ne\pm ${a}`]
 })
 z(3,'Per $q>0$ unità il costo totale è $C(q)$. Calcola come varia il costo medio unitario raddoppiando la produzione, nuovo meno precedente.|For $q>0$ units total cost is $C(q)$. Find the change in average unit cost when output doubles, new minus old.|Para $q>0$ unidades el coste total es $C(q)$. Halla la variación del coste medio al duplicar la producción, nuevo menos anterior.|Für $q>0$ Stück betragen die Gesamtkosten $C(q)$. Bestimme bei doppelter Produktion die Änderung der Stückkosten als neuen Wert minus alten Wert.',i=>{
  const a=2+i,d=6+i%3,c=80+20*i
  return [t`C(q)=${a}q^2+${d}q+${c}`,t`\Delta c=${a}q-\frac{${c/2}}q`,t`c(q)=${a}q+${d}+\frac{${c}}q`,t`c(2q)=${2*a}q+${d}+\frac{${c/2}}q`,t`\Delta c=c(2q)-c(q)`]
 },'Dividi il costo totale per la quantità prodotta in ciascun caso. Il costo fisso per unità si dimezza mentre il termine costante del costo medio si cancella.|Divide total cost by output in each case. Fixed cost per unit halves and the constant term of average cost cancels.|Divide el coste total por la producción en cada caso. El coste fijo por unidad se reduce a la mitad y el término constante del coste medio se cancela.|Teile jeweils die Gesamtkosten durch die Stückzahl. Die Fixkosten je Stück halbieren sich und der konstante Term der Stückkosten fällt weg.')
}
