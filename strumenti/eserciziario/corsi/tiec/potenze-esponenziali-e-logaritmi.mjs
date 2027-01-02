import {laboratorio} from '../../laboratorio.mjs'
import {geometria} from '../../figure-scuola.mjs'
const t=String.raw

export default b=>{
 const {parte,serie:z,frazione:f,dec,righe:r}=laboratorio(b)
 const {figura}=geometria(b)
 const curva=fn=>Array.from({length:101},(_,j)=>fn(j/100).map(v=>v.toFixed(5)).join(',')).join(' ')
 parte('esponenti','Segni ed esponenti interi|Signs and integer exponents|Signos y exponentes enteros|Vorzeichen und ganzzahlige Exponenten',['potenza','esponente-zero-e-negativo','proprieta-potenze'])
 z(1,'Calcola il prodotto tenendo conto delle parentesi.|Evaluate the product, paying attention to the brackets.|Calcula el producto teniendo en cuenta los paréntesis.|Berechne das Produkt unter Beachtung der Klammern.',i=>{
  const a=3+i,n=4+i
  return [t`(-${a})^{${n}}\cdot ${a}^{-${n-2}}`,String((-1)**n*a*a),t`(-${a})^{${n}}=(-1)^{${n}}\cdot ${a}^{${n}}`,t`(-1)^{${n}}\cdot ${a}^{${n}-${n-2}}`]
 },'Separa il segno dalla potenza della base positiva. La parità del primo esponente decide il segno finale.|Separate the sign from the positive base power. The parity of the first exponent determines the final sign.|Separa el signo de la potencia de base positiva. La paridad del primer exponente determina el signo final.|Trenne das Vorzeichen von der Potenz mit positiver Basis. Die Parität des ersten Exponenten entscheidet über das Vorzeichen.')
 z(2,'Trova l’esponente $k$ che rende vera l’uguaglianza.|Find the exponent $k$ that makes the equality true.|Halla el exponente $k$ que hace cierta la igualdad.|Bestimme den Exponenten $k$, für den die Gleichung gilt.',i=>{
  const a=2+i%4,n=4+i
  return [t`\frac{(${a}^{${n}})^3}{${a}^{k}}=${a}^2`,t`k=${3*n-2}`]
 })
 z(3,'Calcola il valore esatto riducendo le potenze alla stessa base.|Find the exact value by rewriting the powers with a common base.|Calcula el valor exacto reduciendo las potencias a una misma base.|Berechne den exakten Wert durch Umformen auf eine gemeinsame Basis.',i=>{
  const a=2+i,n=3+i%3
  return [t`\frac{${a*a}^{${n}}\cdot ${a}^0}{${a**3}^{${n+1}}}`,f(1,a**(n+3)),t`${a*a}=${a}^2,\quad ${a**3}=${a}^3,\quad ${a}^0=1`,t`${a}^{2\cdot ${n}-3\cdot ${n+1}}=${a}^{-${n+3}}`]
 },'Moltiplica gli esponenti nelle potenze di potenze. Una differenza negativa porta la potenza al denominatore.|Multiply exponents in a power of a power. A negative difference puts the power in the denominator.|Multiplica los exponentes en una potencia de otra potencia. Una diferencia negativa lleva la potencia al denominador.|Multipliziere beim Potenzieren einer Potenz die Exponenten. Bei negativer Differenz steht die Potenz im Nenner.')

 parte('radici','Radici ed esponenti razionali|Roots and rational exponents|Raíces y exponentes racionales|Wurzeln und rationale Exponenten',['radice','esponente-razionale','proprieta-radici'])
 z(1,'Estrai dalla radice quadrata il massimo fattore intero.|Take the largest integer factor outside the square root.|Extrae de la raíz cuadrada el mayor factor entero.|Ziehe den größtmöglichen ganzzahligen Faktor vor die Quadratwurzel.',i=>{
  const a=i+4,d=[2,3,5][i%3]
  return [t`\sqrt{${a*a*d}}`,t`${a}\sqrt{${d}}`,t`${a*a*d}=${a}^2\cdot ${d}`,t`\sqrt{${a}^2}\cdot\sqrt{${d}}`]
 },'Individua il più grande quadrato perfetto che divide il radicando. Il fattore residuo è primo.|Identify the largest perfect square dividing the radicand. The remaining factor is prime.|Identifica el mayor cuadrado perfecto que divide al radicando. El factor restante es primo.|Bestimme die größte Quadratzahl, die den Radikanden teilt. Der verbleibende Faktor ist eine Primzahl.')
 z(2,'Calcola la potenza estraendo prima la radice quarta.|Evaluate the power by taking the fourth root first.|Calcula la potencia extrayendo primero la raíz cuarta.|Berechne die Potenz, indem du zuerst die vierte Wurzel ziehst.',i=>{
  const a=i+2
  return [t`${a**4}^{\frac34}`,String(a**3)]
 })
 z(3,t`Semplifica per $x<0$ senza perdere il segno.|Simplify for $x<0$, keeping track of signs.|Simplifica para $x<0$ cuidando el signo.|Vereinfache für $x<0$ und beachte das Vorzeichen.`,i=>{
  const a=4+i,d=2+i%3
  return [t`\sqrt{${a*a}x^2}-\sqrt[3]{${d**3}x^3}`,t`-${a+d}x`,t`\sqrt{${a*a}x^2}=${a}\lvert x\rvert=-${a}x`,t`\sqrt[3]{${d**3}x^3}=${d}x`]
 },'La radice quadrata restituisce il valore assoluto. La radice cubica conserva il segno del suo argomento.|The square root of a square gives an absolute value. A cube root preserves the sign of its argument.|La raíz cuadrada de un cuadrado da el valor absoluto. La raíz cúbica conserva el signo del argumento.|Die Quadratwurzel eines Quadrats ergibt den Betrag. Die Kubikwurzel erhält das Vorzeichen des Radikanden.')

 parte('ordini','Notazione scientifica e confronti|Scientific notation and comparisons|Notación científica y comparaciones|Wissenschaftliche Schreibweise und Vergleiche',['notazione-scientifica','riduzione-notazione-scientifica','confronto-potenze','confronto-basi'])
 z(1,'Scrivi il valore in notazione scientifica normalizzata.|Write the value in normalised scientific notation.|Escribe el valor en notación científica normalizada.|Schreibe den Wert in normierter wissenschaftlicher Schreibweise.',i=>{
  const a=13+7*i,n=4+i
  return [t`${a}\cdot10^{-${n}}`,t`${dec(a/10)}\cdot10^{-${n-1}}`,t`${a}=${dec(a/10)}\cdot10`,t`10\cdot10^{-${n}}=10^{1-${n}}`]
 },'Dividi il coefficiente per dieci e aumenta l’esponente di una unità. Il valore resta invariato.|Divide the coefficient by ten and increase the exponent by one. The value stays unchanged.|Divide el coeficiente por diez y aumenta el exponente en una unidad. El valor se conserva.|Teile den Vorfaktor durch zehn und erhöhe den Exponenten um eins. Der Wert bleibt unverändert.')
 z(2,'Quale delle due potenze è maggiore? Indica la lettera.|Which power is greater? Give its letter.|¿Qué potencia es mayor? Indica la letra.|Welche Potenz ist größer? Gib den Buchstaben an.',i=>{
  const a=8+2*i,d=3*a/2+(-1)**i
  return [t`A=8^{${a}},\quad B=4^{${d}}`,3*a>2*d?'A':'B']
 })
 z(3,'Ogni operazione genera una commissione $c$ in euro. Scrivi in notazione scientifica il totale delle commissioni per $N$ operazioni.|Each transaction generates a fee $c$ in euros. Write the total fees for $N$ transactions in scientific notation.|Cada operación genera una comisión $c$ en euros. Expresa en notación científica la comisión total de $N$ operaciones.|Jeder Vorgang erzeugt eine Gebühr $c$ in Euro. Gib die gesamten Gebühren für $N$ Vorgänge in wissenschaftlicher Schreibweise an.',i=>{
  const a=2+i%4,d=5+i%5,n=6+i%3
  return [r(t`c=${a}\cdot 10^{-3}`,t`N=${d}\cdot10^{${n}}`),t`${dec(a*d/10)}\cdot10^{${n-2}}\,\mathrm{EUR}`,t`cN=${a}\cdot ${d}\cdot10^{${n}-3}`,t`${a*d}=${dec(a*d/10)}\cdot10`]
 },'Moltiplica i coefficienti e somma gli esponenti. Normalizza il prodotto alla fine.|Multiply the coefficients and add the exponents. Normalise the product at the end.|Multiplica los coeficientes y suma los exponentes. Normaliza el producto al final.|Multipliziere die Vorfaktoren und addiere die Exponenten. Normiere das Produkt zum Schluss.')


 parte('crescita','Crescita e riduzione nel tempo|Growth and decay over time|Crecimiento y decrecimiento en el tiempo|Wachstum und Abnahme im Zeitverlauf',['funzione-esponenziale','monotonia-esponenziale','confronto-basi'])
 z(1,'Un indice raddoppia ogni tre mesi. Parte da $I_0$. Trova il valore dopo $m$ mesi.|An index doubles every three months. Its starting value is $I_0$. Find the value after $m$ months.|Un índice se duplica cada tres meses. Parte de $I_0$. Halla el valor tras $m$ meses.|Ein Index verdoppelt sich alle drei Monate. Der Anfangswert ist $I_0$. Bestimme den Wert nach $m$ Monaten.',i=>{
  const a=12+3*i,n=2+i%5
  return [t`I_0=${a},\quad m=${3*n}`,t`I=${a*2**n}`,t`n=\frac{${3*n}}{3}=${n}`,t`I=${a}\cdot 2^{${n}}`]
 },'Dividi il tempo per la durata di un periodo di raddoppio. Ogni periodo introduce un fattore due.|Divide elapsed time by the doubling period. Each period contributes a factor of two.|Divide el tiempo por el período de duplicación. Cada período introduce un factor dos.|Teile die Zeit durch die Verdopplungsdauer. Jede Periode liefert einen Faktor zwei.')
 z(2,'Una macchina perde ogni anno il venti per cento del valore residuo. Se dopo tre anni vale $V$ euro, quanto valeva all’inizio?|A machine loses twenty percent of its remaining value each year. After three years it is worth $V$ euros. What was its initial value?|Una máquina pierde cada año el veinte por ciento del valor residual. Tras tres años vale $V$ euros. ¿Cuánto valía al inicio?|Eine Maschine verliert jährlich zwanzig Prozent ihres Restwerts. Nach drei Jahren ist sie $V$ Euro wert. Wie hoch war der Anfangswert?',i=>{
  const a=16+3*i
  return [t`V=${512*a}\,\mathrm{EUR}`,t`V_0=${1000*a}\,\mathrm{EUR}`]
 })
 z(3,'Due reti hanno rispettivamente $A_0,B_0$ utenti. La prima raddoppia ogni mese, la seconda quadruplica. Dopo quanti mesi interi la seconda supera per la prima volta la prima?|Two networks start with $A_0,B_0$ users respectively. The first doubles monthly and the second quadruples. After how many whole months does the second first exceed the first?|Dos redes parten de $A_0,B_0$ usuarios. La primera se duplica cada mes y la segunda se cuadruplica. ¿Tras cuántos meses enteros supera la segunda por primera vez a la primera?|Zwei Netze starten mit $A_0,B_0$ Nutzern. Das erste verdoppelt sich monatlich, das zweite vervierfacht sich. Nach wie vielen vollen Monaten ist das zweite erstmals größer?',i=>{
  const h=7+i,n=2+i
  return [t`A_0=${h*2**n},\quad B_0=${h}`,t`m=${n+1}`,t`${h}\cdot4^m>${h*2**n}\cdot 2^m`,t`2^m>${2**n}=2^{${n}}`,t`m>${n}`]
 },'Dividi per la potenza positiva comune. Nel mese in cui le reti si equivalgono non c’è ancora sorpasso.|Divide by the common positive power. The month of equality does not yet count as a lead.|Divide por la potencia positiva común. En el mes del empate aún no hay adelantamiento.|Teile durch die gemeinsame positive Potenz. Im Monat mit Gleichstand liegt das zweite Netz noch nicht vorn.',
 figura('Confronto delle due crescite|Comparing the two growth curves|Comparación de los dos crecimientos|Vergleich beider Wachstumsverläufe','0,6 0,0 6,0;'+curva(u=>[5*u,0.5*2**(3*u)])+';'+curva(u=>[5*u,0.08*4**(3*u)]),'-0.4,6,N;6,-0.4,m;5.4,3.8,A;5.4,5.25,B'))

 parte('base','Base, argomento e stime|Base, argument and estimates|Base, argumento y estimaciones|Basis, Argument und Abschätzungen',['logaritmo','condizioni-esistenza-logaritmo','valori-notevoli-logaritmo','funzione-logaritmica','stime-logaritmi'])
 z(1,'Determina la base reale ammissibile del logaritmo.|Find the admissible real base of the logarithm.|Determina la base real admisible del logaritmo.|Bestimme die zulässige reelle Basis des Logarithmus.',i=>{
  const a=2+i
  return [t`\log_b ${a*a}=-2`,t`b=${f(1,a)}`,t`b^{-2}=${a*a}`,t`b^2=\frac{1}{${a*a}},\quad b>0`]
 },'Traduci in forma esponenziale. La base deve essere positiva e diversa da uno, quindi scegli la radice positiva.|Use exponential form. The base must be positive and different from one, so choose the positive root.|Pasa a forma exponencial. La base debe ser positiva y distinta de uno, así que toma la raíz positiva.|Verwende die Exponentialform. Die Basis muss positiv und ungleich eins sein. Wähle die positive Wurzel.')
 z(2,'Trova tutti i valori di $x$ per cui il logaritmo è definito nei reali.|Find all values of $x$ for which the real logarithm is defined.|Halla todos los valores de $x$ para los que existe el logaritmo real.|Bestimme alle Werte von $x$, für die der reelle Logarithmus definiert ist.',i=>{
  const a=i+2,d=i+7
  return [t`\log_{x-${a}}(${d}-x)`,t`x\in(${a},${d})\setminus\{${a+1}\}`]
 })
 z(3,'Fra quali interi consecutivi cade il valore indicato?|Between which consecutive integers does the given value lie?|¿Entre qué enteros consecutivos está el valor dado?|Zwischen welchen aufeinanderfolgenden ganzen Zahlen liegt der Wert?',i=>{
  const a=2+i%3,n=2+i,h=a**n+1+i
  return [t`L=\log_{\frac1{${a}}} ${h}`,t`${-n-1}<L<${-n}`,t`${a}^{${n}}=${a**n}<${h}<${a**(n+1)}=${a}^{${n+1}}`,t`L=-\log_{${a}} ${h}`]
 },'Confronta l’argomento con le potenze del reciproco della base. Il segno meno inverte l’ordine dei due estremi.|Bound the argument using powers of the reciprocal base. The minus sign reverses the order of the endpoints.|Acota el argumento con potencias de la base recíproca. El signo menos invierte el orden de los extremos.|Vergleiche das Argument mit Potenzen des Kehrwerts der Basis. Das Minuszeichen kehrt die Reihenfolge der Grenzen um.')

 parte('proprieta','Prodotti, quozienti e cambio di base|Products, quotients and change of base|Productos, cocientes y cambio de base|Produkte, Quotienten und Basiswechsel',['proprieta-logaritmi','cambio-di-base'])
 z(1,'Calcola usando un solo logaritmo.|Evaluate using a single logarithm.|Calcula con un único logaritmo.|Berechne mit nur einem Logarithmus.',i=>{
  const a=3+i,n=2+i
  return [t`\log_2 ${a*2**n}-\log_2 ${a}`,String(n),t`\log_2\left(\frac{${a*2**n}}{${a}}\right)`,t`\log_2(2^{${n}})`]
 },'La differenza fra logaritmi nella stessa base è il logaritmo del quoziente degli argomenti.|A difference of logarithms in the same base equals the logarithm of the ratio of their arguments.|La diferencia de logaritmos en la misma base es el logaritmo del cociente de los argumentos.|Die Differenz zweier Logarithmen zur gleichen Basis ist der Logarithmus des Quotienten ihrer Argumente.')
 z(2,'Esprimi il valore come frazione ridotta con un cambio di base.|Use a change of base to give the value as a reduced fraction.|Expresa el valor como fracción irreducible mediante un cambio de base.|Gib den Wert durch Basiswechsel als gekürzten Bruch an.',i=>{
  const a=i+2,n=3+i%3
  return [t`\log_{${a**n}} ${a**(n+1)}`,f(n+1,n)]
 })
 z(3,t`Usa $\log_{10}2\simeq0{,}3010$ e $\log_{10}3\simeq0{,}4771$ per stimare il logaritmo indicato.|Use $\log_{10}2\simeq0{,}3010$ and $\log_{10}3\simeq0{,}4771$ to estimate the given logarithm.|Usa $\log_{10}2\simeq0{,}3010$ y $\log_{10}3\simeq0{,}4771$ para estimar el logaritmo indicado.|Schätze den Logarithmus mit $\log_{10}2\simeq0{,}3010$ und $\log_{10}3\simeq0{,}4771$ ab.`,i=>{
  const a=2+i%3,d=2+Math.floor(i/3),n=2**a*3**d
  return [t`L=\log_{10} ${n}`,t`L\simeq ${dec((3010*a+4771*d)/10000)}`,t`${n}=2^${a}\cdot3^${d}`,t`L=${a}\log_{10}2+${d}\log_{10}3`,t`L\simeq ${a}\cdot0{,}3010+${d}\cdot0{,}4771`]
 },'Scomponi l’argomento nei due fattori primi disponibili. Gli esponenti diventano coefficienti dei logaritmi.|Factor the argument into powers of the two available primes. The exponents become coefficients of the logarithms.|Descompón el argumento en potencias de los dos primos disponibles. Los exponentes pasan a ser coeficientes de los logaritmos.|Zerlege das Argument in Potenzen der beiden Primzahlen. Die Exponenten werden zu Vorfaktoren der Logarithmen.')


 parte('esponenziali','Equazioni e disequazioni esponenziali|Exponential equations and inequalities|Ecuaciones e inecuaciones exponenciales|Exponentialgleichungen und Ungleichungen',['equazioni-stessa-base','equazioni-esponenziali-elementari','cambio-di-variabile','disequazioni-esponenziali','disequazioni-sempre-vere'])
 z(1,'Risolvi riscrivendo i due membri come potenze di tre.|Solve by writing both sides as powers of three.|Resuelve escribiendo ambos miembros como potencias de tres.|Schreibe beide Seiten als Dreierpotenzen und löse die Gleichung.',i=>{
  const a=3+i,n=5+i
  return [t`9^{x+${a}}=3^{${n}}`,t`x=${f(n-2*a,2)}`,t`3^{2(x+${a})}=3^{${n}}`,t`2x=${n}-${2*a}`]
 },'La base comune è positiva e diversa da uno. L’uguaglianza delle potenze implica l’uguaglianza degli esponenti.|The common base is positive and different from one. Equal powers therefore have equal exponents.|La base común es positiva y distinta de uno. La igualdad de potencias implica la de exponentes.|Die gemeinsame Basis ist positiv und ungleich eins. Gleiche Potenzen haben deshalb gleiche Exponenten.')
 z(2,'Trova l’insieme delle soluzioni reali della disequazione esponenziale.|Find the real solution set of the exponential inequality.|Halla el conjunto de soluciones reales de la inecuación exponencial.|Bestimme die reelle Lösungsmenge der Exponentialungleichung.',i=>{
  const n=2+i,a=i%3===0?-n:2**n
  return [t`\left(\frac12\right)^{x-3}>${a}`,a<0?t`\mathbb R`:t`x<${3-n}`]
 })
 z(3,'Risolvi l’equazione mediante un cambio di variabile.|Solve the equation by substitution.|Resuelve la ecuación mediante un cambio de variable.|Löse die Gleichung durch Substitution.',i=>{
  const a=1+i%3,d=4+i
  return [t`4^x-${2**a+2**d}\cdot2^x+${2**(a+d)}=0`,t`x\in\{${a},${d}\}`,t`u=2^x>0,\quad4^x=u^2`,t`(u-${2**a})(u-${2**d})=0`,t`2^x=${2**a}\quad\lor\quad2^x=${2**d}`]
 },'Ottieni una quadratica nella nuova variabile. Entrambe le radici sono positive, quindi ciascuna produce una soluzione reale.|The new variable gives a quadratic. Both roots are positive, so each yields one real solution.|Se obtiene una cuadrática en la nueva variable. Las dos raíces son positivas y cada una da una solución real.|Die neue Variable führt auf eine quadratische Gleichung. Beide Wurzeln sind positiv und liefern je eine reelle Lösung.')

 parte('logaritmiche','Equazioni e disequazioni logaritmiche|Logarithmic equations and inequalities|Ecuaciones e inecuaciones logarítmicas|Logarithmische Gleichungen und Ungleichungen',['condizioni-esistenza-logaritmo','equazioni-logaritmiche','disequazioni-logaritmiche','metodi-rapidi'])
 z(1,'Risolvi con la definizione di logaritmo.|Solve using the definition of a logarithm.|Resuelve con la definición de logaritmo.|Löse mit der Definition des Logarithmus.',i=>{
  const a=2+i,h=4+i
  return [t`\log_{${a}}(2x+${h})=3`,t`x=${f(a**3-h,2)}`,t`2x+${h}=${a}^3=${a**3}>0`,t`2x=${a**3}-${h}`]
 },'Il secondo membro è l’esponente da dare alla base per ottenere l’argomento. La potenza è positiva, dunque il dominio è rispettato.|Raise the base to the exponent on the right to obtain the argument. This power is positive, so the domain condition holds.|Eleva la base al exponente del segundo miembro para obtener el argumento. La potencia positiva garantiza la condición de existencia.|Potenziere die Basis mit dem Exponenten auf der rechten Seite, um das Argument zu erhalten. Die positive Potenz erfüllt die Definitionsbedingung.')
 z(2,'Risolvi imponendo che l’argomento sia positivo.|Solve subject to the argument being positive.|Resuelve exigiendo que el argumento sea positivo.|Löse unter der Bedingung, dass das Argument positiv ist.',i=>{
  const a=2+i,n=2+i%4
  return [t`\log_{\frac12}(x-${a})\ge-${n}`,t`${a}<x\le ${a+2**n}`]
 })
 z(3,'Trova le soluzioni reali dell’equazione con due logaritmi.|Find the real solutions of the equation involving two logarithms.|Halla las soluciones reales de la ecuación con dos logaritmos.|Bestimme die reellen Lösungen der Gleichung mit zwei Logarithmen.',i=>{
  const a=i+2,c=a+1,d=2*a+1
  return [t`\log_{${d}}(x-${a})+\log_{${d}}(x+${a})=1`,t`x=${c}`,t`x>${a}`,t`(x-${a})(x+${a})=${d}`,t`x^2=${d}+${a*a}=${c*c}`]
 },'Entrambi gli argomenti devono essere positivi. Dopo aver unito i logaritmi e risolto la quadratica, scarta la radice negativa.|Both arguments must be positive. After combining the logarithms and solving the quadratic, discard the negative root.|Ambos argumentos deben ser positivos. Tras combinar los logaritmos y resolver la cuadrática, descarta la raíz negativa.|Beide Argumente müssen positiv sein. Fasse die Logarithmen zusammen, löse die quadratische Gleichung und verwerfe die negative Wurzel.')
}
