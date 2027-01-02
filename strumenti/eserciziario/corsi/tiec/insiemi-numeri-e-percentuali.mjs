import {laboratorio} from '../../laboratorio.mjs'
import {geometria} from '../../figure-scuola.mjs'
const t=String.raw

export default b=>{
 const {parte,serie:z,frazione:f,dec,righe:r}=laboratorio(b)
 const {figura}=geometria(b)
 const set=(...a)=>t`\{${a.join(',')}\}`
 const circ=(x,y)=>Array.from({length:121},(_,j)=>[x+3*Math.cos(Math.PI*j/60),y+3*Math.sin(Math.PI*j/60)].map(v=>v.toFixed(4)).join(',')).join(' ')
 parte('operazioni','Elementi e sottoinsiemi|Elements and subsets|Elementos y subconjuntos|Elemente und Teilmengen',['insieme','sottoinsieme','unione-intersezione','differenza-complementare'])
 z(1,t`Elenca gli elementi di $A\setminus B$.|List the elements of $A\setminus B$.|Enumera los elementos de $A\setminus B$.|Gib die Elemente von $A\setminus B$ an.`,i=>{
  const a=i+2
  return [r(t`A=${set(a,a+1,a+3,a+7)}`,t`B=${set(a-1,a+1,a+7)}`),set(a,a+3),t`A\cap B=${set(a+1,a+7)}`,t`A\setminus B=A\setminus ${set(a+1,a+7)}`]
 },'Parti dal primo insieme ed elimina gli elementi comuni. Gli elementi esclusivi del secondo non entrano nella differenza.|Start with the first set and remove common elements. Elements unique to the second set stay out of the difference.|Parte del primer conjunto y elimina los elementos comunes. Los exclusivos del segundo quedan fuera de la diferencia.|Entferne die gemeinsamen Elemente aus der ersten Menge. Elemente, die nur zur zweiten gehören, bleiben außerhalb der Differenz.')
 z(2,t`Nell’universo $U$ trova il complementare di $A\cup B$.|In the universe $U$ find the complement of $A\cup B$.|En el universo $U$ halla el complemento de $A\cup B$.|Bestimme in der Grundmenge $U$ das Komplement von $A\cup B$.`,i=>{
  const a=3+i
  return [r(t`U=\{${a},${a+1},\ldots,${a+7}\}`,t`A=${set(a,a+3,a+4)},\quad B=${set(a+2,a+3,a+7)}`),set(a+1,a+5,a+6)]
 })
 z(3,'Da $n$ servizi distinti si compone un pacchetto. Il servizio $A$ è obbligatorio e $B$ è escluso. Quanti pacchetti diversi si possono formare se l’ordine non conta?|A bundle is chosen from $n$ distinct services. Service $A$ is required and $B$ is excluded. How many different bundles are possible if order does not matter?|Se forma un paquete entre $n$ servicios distintos. El servicio $A$ es obligatorio y $B$ está excluido. ¿Cuántos paquetes hay si el orden no importa?|Ein Paket besteht aus einer Auswahl unter $n$ verschiedenen Diensten. Dienst $A$ ist Pflicht und $B$ ausgeschlossen. Wie viele Pakete gibt es unabhängig von der Reihenfolge?',i=>{
  const n=5+i
  return [t`n=${n}`,t`N=${2**(n-2)}`,t`m=${n}-2=${n-2}`,t`N=2^m=2^{${n-2}}`]
 },'Due scelte sono già fissate. Per ogni altro servizio decidi indipendentemente se includerlo.|Two choices are fixed. For every other service choose independently whether to include it.|Dos decisiones ya están fijadas. Para cada servicio restante decide de forma independiente si incluirlo.|Zwei Entscheidungen stehen fest. Bei jedem weiteren Dienst kannst du unabhängig über die Aufnahme entscheiden.')

 parte('clienti','Clienti comuni e diagrammi di Venn|Shared customers and Venn diagrams|Clientes comunes y diagramas de Venn|Gemeinsame Kunden und Venn-Diagramme',['unione-intersezione','differenza-complementare','cardinalita-unione'])
 const venn=figura('Clienti dei due canali|Customers of the two channels|Clientes de dos canales|Kunden beider Kanäle',circ(-1.7,0)+';'+circ(1.7,0)+';-6,-3.8 6,-3.8 6,3.8 -6,3.8 -6,-3.8','-3,1.3,A;3,1.3,B;5.25,3,U')
 z(1,t`In un gruppo di $N$ clienti, $u$ non usano alcun canale. Dati gli utenti di $A,B$ trova quanti usano entrambi.|Of $N$ customers, $u$ use neither channel. Given the user counts for $A,B$, find how many use both.|De $N$ clientes, $u$ no usan ningún canal. Dados los usuarios de $A,B$, halla cuántos usan ambos.|Von $N$ Kunden nutzen $u$ keinen Kanal. Bestimme aus den Nutzerzahlen von $A,B$ die Anzahl der Nutzer beider Kanäle.`,i=>{
  const a=50+2*i,d=36+i,n=84+2*i,u=9+i
  return [r(t`N=${n},\quad u=${u}`,t`\#A=${a},\quad\#B=${d}`),t`\#(A\cap B)=${a+d-n+u}`,t`\#(A\cup B)=${n}-${u}=${n-u}`,t`\#(A\cap B)=${a}+${d}-${n-u}`]
 },'Togli dal totale chi non usa alcun canale. La somma dei due conteggi supera l’unione proprio del numero di clienti comuni.|Subtract customers using neither channel from the total. The sum of both counts exceeds the union by the number of shared customers.|Resta del total a quienes no usan ningún canal. La suma de los dos recuentos supera la unión en el número de clientes comunes.|Ziehe die Kunden ohne Kanal vom Gesamtwert ab. Die Summe beider Nutzerzahlen übersteigt die Vereinigung um die Zahl der gemeinsamen Kunden.',venn)
 z(2,'I due canali hanno rispettivamente $a,b$ utenti e ne condividono $c$. Quanti utenti usano esattamente un canale?|The channels have $a,b$ users respectively and share $c$. How many users use exactly one channel?|Los canales tienen $a,b$ usuarios respectivamente y comparten $c$. ¿Cuántos usan exactamente un canal?|Die beiden Kanäle haben jeweils $a,b$ Nutzer, darunter $c$ gemeinsame. Wie viele nutzen genau einen Kanal?',i=>{
  const a=47+4*i,d=62+i,c=19+i
  return [t`a=${a},\quad b=${d},\quad c=${c}`,t`N=${a+d-2*c}`]
 },null,venn)
 z(3,t`Tre offerte $A,B,C$ hanno le adesioni indicate. I conteggi per coppie includono chi aderisce a tutte e tre. Quante persone aderiscono ad almeno due offerte?|Three offers $A,B,C$ have the given sign-up counts. Each pair includes people taking all three. How many people take at least two offers?|Tres ofertas $A,B,C$ tienen las adhesiones indicadas. Cada pareja incluye a quienes aceptan las tres. ¿Cuántas personas aceptan al menos dos ofertas?|Für drei Angebote $A,B,C$ sind die Anmeldezahlen angegeben. Die paarweisen Zahlen enthalten Personen mit allen drei Angeboten. Wie viele Personen nutzen mindestens zwei Angebote?`,i=>{
  const a=23+i,d=18+3*i,c=14+2*i,h=5+i
  return [r(t`\#(A\cap B)=${a},\quad \#(A\cap C)=${d}`,t`\#(B\cap C)=${c},\quad \#(A\cap B\cap C)=${h}`),t`N=${a+d+c-2*h}`,t`S=${a}+${d}+${c}=${a+d+c}`,t`N=S-2\cdot ${h}`]
 },'La somma delle intersezioni a coppie conta tre volte chi sceglie tutto. Sottrai due copie della zona centrale.|Adding the pairwise intersections counts each person taking every offer three times. Subtract two copies of the central region.|La suma de intersecciones por parejas cuenta tres veces a quienes eligen todo. Resta dos copias de la región central.|Die Summe der paarweisen Schnitte zählt Personen mit allen drei Angeboten dreifach. Ziehe die mittlere Region zweimal ab.',
 figura('Intersezioni di tre offerte|Intersections of three offers|Intersecciones de tres ofertas|Schnittmengen dreier Angebote',circ(-1.6,1)+';'+circ(1.6,1)+';'+circ(0,-1.7),'-2.6,2.4,A;2.6,2.4,B;0,-3.6,C'))

 parte('intervalli','Interi e intervalli reali|Integers and real intervals|Enteros e intervalos reales|Ganze Zahlen und reelle Intervalle',['insiemi-numerici','retta-reale-intervalli','proprieta-disuguaglianze'])
 z(1,t`Indica il più piccolo tra $\mathbb N,\mathbb Z,\mathbb Q,\mathbb R$ che contiene il numero.|Give the smallest of $\mathbb N,\mathbb Z,\mathbb Q,\mathbb R$ containing the number.|Indica el menor de $\mathbb N,\mathbb Z,\mathbb Q,\mathbb R$ que contiene el número.|Bestimme die kleinste der Mengen $\mathbb N,\mathbb Z,\mathbb Q,\mathbb R$, die die Zahl enthält.`,i=>{
  const a=i+2,k=i%4
  return [t`\frac{${[a*a,-a*a,a*a+1,1][k]}}{${k===3?t`\sqrt{${i+4}}`:a}}`,t`\mathbb ${['N','Z','Q','R'][k]}`,t`${a*a}=${a}\cdot ${a}`,t`\frac{${a*a}}{${a}}=${a}`]
 },'Semplifica prima di classificare. Qui il rapporto fra due interi è un naturale positivo.|Simplify before classifying. Here the ratio of two integers is a positive natural number.|Simplifica antes de clasificar. Aquí el cociente de dos enteros es un natural positivo.|Vereinfache vor der Zuordnung. Hier ist der Quotient zweier ganzer Zahlen eine positive natürliche Zahl.')
 z(2,t`Quanti interi contiene $I\cap J$?|How many integers does $I\cap J$ contain?|¿Cuántos enteros contiene $I\cap J$?|Wie viele ganze Zahlen enthält $I\cap J$?`,i=>{
  const a=2+i,d=8+i
  return [t`I=[-${a+3},${d}),\quad J=(-${a},${d+2}]`,t`N=${a+d-1}`]
 })
 z(3,'Se $x$ percorre l’intervallo indicato, trova l’intervallo di tutti i valori di $y$.|As $x$ runs over the given interval, find the interval of all values of $y$.|Si $x$ recorre el intervalo dado, halla el intervalo de todos los valores de $y$.|Für $x$ im angegebenen Intervall bestimme das Intervall aller Werte von $y$.',i=>{
  const a=4+i,c=9+i
  return [t`-${a}<x\le ${c},\quad y=\frac{5-x}{2}`,t`${f(5-c,2)}\le y<${f(5+a,2)}`,t`-${c}\le -x<${a}`,t`${5-c}\le 5-x<${5+a}`]
 },'Cambiando segno inverti entrambe le disuguaglianze. La successiva divisione per due ne conserva il verso.|Negation reverses both inequalities. The next division by two preserves their direction.|Cambiar de signo invierte las dos desigualdades. Dividir después por dos conserva su sentido.|Der Vorzeichenwechsel kehrt beide Ungleichungen um. Die anschließende Division durch zwei erhält die Richtung.')


 parte('decimali','Decimali finiti e periodici misti|Terminating and mixed recurring decimals|Decimales exactos y periódicos mixtos|Endliche und gemischt periodische Dezimalzahlen',['numeri-decimali','frazione-generatrice','confronto-frazioni'])
 z(1,'Trasforma la frazione in numero decimale esatto.|Write the fraction as an exact decimal.|Escribe la fracción como decimal exacto.|Schreibe den Bruch als exakte Dezimalzahl.',i=>{
  const a=7+2*i
  return [t`\frac{${a}}{80}`,dec(a/80),t`80\cdot125=10000`,t`\frac{${a}\cdot125}{10000}=\frac{${125*a}}{10000}`]
 },'Rendi il denominatore una potenza di dieci. Sposta la virgola di quattro posti a sinistra.|Make the denominator a power of ten. Move the decimal point four places left.|Convierte el denominador en una potencia de diez. Desplaza la coma cuatro lugares a la izquierda.|Erweitere den Nenner auf eine Zehnerpotenz. Verschiebe das Komma um vier Stellen nach links.')
 z(2,'Quanto manca al decimale per raggiungere la frazione? Esprimi la differenza come frazione ridotta.|How far is the decimal below the fraction? Express the difference as a reduced fraction.|¿Cuánto le falta al decimal para alcanzar la fracción? Expresa la diferencia como fracción irreducible.|Wie viel fehlt der Dezimalzahl zum Bruch? Gib die Differenz als gekürzten Bruch an.',i=>{
  const a=5+i,d=21+i
  return [t`${dec(a/20)},\quad\frac{${d}}{31}`,f(20*d-31*a,620)]
 })
 z(3,'Scrivi il periodico misto come frazione ridotta. Solo l’ultima cifra si ripete.|Write the mixed recurring decimal as a reduced fraction. Only the last digit repeats.|Escribe el periódico mixto como fracción irreducible. Solo se repite la última cifra.|Schreibe die gemischt periodische Dezimalzahl als gekürzten Bruch. Nur die letzte Ziffer wiederholt sich.',i=>{
  const a=i+1,c=(i+3)%8+1,h=2+i%4,n=10*h+a
  return [t`${h}{,}${a}\overline{${c}}`,f(9*n+c,90),[',','.',',',','].map(sep=>t`10x=${n}\text{${sep}}\overline{${c}},\quad100x=${10*n+c}\text{${sep}}\overline{${c}}`),t`90x=${10*n+c}-${n}=${9*n+c}`]
 },'Allinea le parti periodiche moltiplicando per dieci e per cento. La sottrazione elimina le infinite cifre comuni.|Multiply by ten and by one hundred to align the recurring parts. Subtraction cancels the shared infinite tail.|Multiplica por diez y por cien para alinear los períodos. La resta cancela las infinitas cifras comunes.|Multipliziere mit zehn und hundert, um die Perioden auszurichten. Beim Subtrahieren fallen alle gemeinsamen Nachkommastellen weg.')

 parte('confronti','Confronti e distanze sulla retta|Comparisons and distances on the line|Comparaciones y distancias en la recta|Vergleiche und Abstände auf der Zahlengeraden',['confronto-frazioni','confronto-radici-potenze','valore-assoluto'])
 z(1,'Quale frazione negativa è maggiore? Rispondi con la lettera.|Which negative fraction is greater? Give its letter.|¿Qué fracción negativa es mayor? Responde con la letra.|Welcher negative Bruch ist größer? Gib den Buchstaben an.',i=>{
  const a=3+i,d=a+(i%2? -1:2)
  return [t`A=-\frac{${a}}{${a+1}},\quad B=-\frac{${d}}{${d+1}}`,a<d?'A':'B',t`${a}\cdot ${d+1}=${a*(d+1)}<${d*(a+1)}=${d}\cdot ${a+1}`,t`-${a*(d+1)}>-${d*(a+1)}`]
 },'Confronta prima i valori assoluti con i prodotti incrociati. Fra due numeri negativi è maggiore quello più vicino a zero.|Compare magnitudes by cross multiplication. Of two negative numbers the one nearer zero is greater.|Compara los valores absolutos con productos cruzados. De dos números negativos es mayor el más cercano a cero.|Vergleiche die Beträge durch Kreuzmultiplikation. Von zwei negativen Zahlen ist die näher an null gelegene größer.')
 z(2,'Quale intero è più vicino alla radice indicata?|Which integer is closest to the given square root?|¿Qué entero está más cerca de la raíz indicada?|Welche ganze Zahl liegt der angegebenen Wurzel am nächsten?',i=>{
  const a=6+i
  return [t`\sqrt{${a*a+a+(i%2)}}`,String(a+i%2)]
 })
 z(3,'Trova gli interi $x$ per cui la distanza da $a$ è minore di $d$ e la distanza da $b$ è almeno due.|Find the integers $x$ whose distance from $a$ is less than $d$ and whose distance from $b$ is at least two.|Halla los enteros $x$ cuya distancia a $a$ es menor que $d$ y cuya distancia a $b$ es al menos dos.|Bestimme die ganzen Zahlen $x$ mit einem Abstand von $a$ kleiner als $d$ und einem Abstand von $b$ von mindestens zwei.',i=>{
  const a=5+i,d=4+i%2,h=a+1
  const xs=Array.from({length:2*d-1},(_,j)=>a-d+1+j).filter(x=>Math.abs(x-h)>=2)
  return [t`a=${a},\quad d=${d},\quad b=${h}`,set(...xs),t`${a-d}<x<${a+d}`,t`x\le ${h-2}\quad\lor\quad x\ge ${h+2}`]
 },'La prima condizione dà un intervallo aperto. Dalla lista escludi il secondo centro e gli interi adiacenti.|The first condition gives an open interval. Exclude the second centre and its neighbouring integers.|La primera condición da un intervalo abierto. Excluye el segundo centro y los enteros adyacentes.|Die erste Bedingung ergibt ein offenes Intervall. Entferne den zweiten Mittelpunkt und seine beiden Nachbarzahlen.')

 parte('periodicita','Fattori primi e scadenze|Prime factors and schedules|Factores primos y plazos|Primfaktoren und Termine',['fattori-primi','mcd-mcm','problemi-mcd-mcm'])
 z(1,'Trova il massimo esponente $e$ per cui $2^e$ divide $N$.|Find the greatest exponent $e$ for which $2^e$ divides $N$.|Halla el mayor exponente $e$ para el que $2^e$ divide a $N$.|Bestimme den größten Exponenten $e$, für den $2^e$ die Zahl $N$ teilt.',i=>{
  const a=3+i,d=3+2*(i%3)
  return [t`N=${d*2**a}`,t`e=${a}`,t`N=2^{${a}}\cdot ${d}`,t`2\nmid ${d}`]
 },'Dividi per due finché resta un numero dispari. Il numero di divisioni esatte è l’esponente cercato.|Divide by two until an odd number remains. Count the exact divisions to find the exponent.|Divide por dos hasta obtener un número impar. El número de divisiones exactas es el exponente buscado.|Teile durch zwei, bis eine ungerade Zahl bleibt. Die Anzahl der Divisionen ohne Rest ergibt den Exponenten.')
 z(2,'Di due interi positivi conosci il massimo comune divisore $D$, il minimo comune multiplo $M$ e il primo numero $a$. Trova il secondo.|Two positive integers have greatest common divisor $D$ and least common multiple $M$. The first is $a$. Find the second.|Dos enteros positivos tienen máximo común divisor $D$ y mínimo común múltiplo $M$. El primero es $a$. Halla el segundo.|Zwei positive ganze Zahlen haben den größten gemeinsamen Teiler $D$ und das kleinste gemeinsame Vielfache $M$. Die erste Zahl ist $a$. Bestimme die zweite.',i=>{
  const d=4+i,p=2+i
  return [t`D=${d},\quad M=${d*p*(p+1)},\quad a=${d*p}`,t`b=${d*(p+1)}`]
 })
 z(3,'Due addebiti ricorrono ogni $a,b$ giorni e coincidono oggi. Quante volte coincidono nei prossimi $T$ giorni, escludendo oggi e includendo l’ultimo giorno?|Two charges recur every $a,b$ days and coincide today. How many times will they coincide in the next $T$ days, excluding today and including the last day?|Dos cargos se repiten cada $a,b$ días y coinciden hoy. ¿Cuántas veces coincidirán en los próximos $T$ días, excluyendo hoy e incluyendo el último día?|Zwei Abbuchungen erfolgen alle $a,b$ Tage und fallen heute zusammen. Wie oft fallen sie in den nächsten $T$ Tagen zusammen, wenn heute nicht zählt und der letzte Tag mitzählt?',i=>{
  const k=2+i,m=4+i%4,h=12*k*m+(i%2?0:7)
  return [t`a=${3*k},\quad b=${4*k},\quad T=${h}`,t`N=${m}`,t`M=\frac{${3*k}\cdot ${4*k}}{${k}}=${12*k}`,t`${12*k*m}\le ${h}<${12*k*(m+1)}`]
 },'Gli addebiti coincidono ai multipli positivi del minimo comune multiplo. Conta i periodi completi entro la finestra.|The charges coincide at positive multiples of the least common multiple. Count the full periods in the window.|Los cargos coinciden en los múltiplos positivos del mínimo común múltiplo. Cuenta los períodos completos en el plazo.|Die Abbuchungen fallen bei positiven Vielfachen des kleinsten gemeinsamen Vielfachen zusammen. Zähle die vollen Perioden im Zeitraum.')


 parte('quote','Quote di mercato e punti percentuali|Market shares and percentage points|Cuotas de mercado y puntos porcentuales|Marktanteile und Prozentpunkte',['percentuale','variazione-percentuale','punti-percentuali'])
 z(1,'Un’impresa vende $a$ delle $N$ unità del mercato. Calcola la quota percentuale.|A firm sells $a$ of the market’s $N$ units. Find its percentage share.|Una empresa vende $a$ de las $N$ unidades del mercado. Calcula su cuota porcentual.|Ein Unternehmen verkauft $a$ der insgesamt $N$ Einheiten eines Marktes. Berechne seinen prozentualen Marktanteil.',i=>{
  const p=7+2*i,n=1500+200*i
  return [t`a=${p*n/100},\quad N=${n}`,t`${p}\%`,t`\frac{a}{N}=\frac{${p*n/100}}{${n}}=${dec(p/100)}`,t`100\cdot ${dec(p/100)}=${p}`]
 },'La base di confronto sono le vendite complessive del mercato. Moltiplica la quota decimale per cento.|Use total market sales as the reference. Multiply the decimal share by one hundred.|La referencia son las ventas totales del mercado. Multiplica la cuota decimal por cien.|Der gesamte Marktabsatz ist die Bezugsgröße. Multipliziere den Dezimalanteil mit hundert.')
 z(2,'Il tasso di rinnovo scende da $a$ a $b$. Di quanti punti percentuali è calato?|The renewal rate falls from $a$ to $b$. How many percentage points did it fall?|La tasa de renovación baja de $a$ a $b$. ¿Cuántos puntos porcentuales ha bajado?|Die Verlängerungsquote sinkt von $a$ auf $b$. Um wie viele Prozentpunkte ist sie gesunken?',i=>{
  const a=85+i,d=80-i
  return [t`a=${a}\%,\quad b=${d}\%`,String(a-d)]
 })
 z(3,'Una quota sale dal valore iniziale $a$ di $d$ punti percentuali. Trova l’aumento percentuale relativo al valore iniziale.|A share rises from its initial value $a$ by $d$ percentage points. Find the percentage increase relative to the starting value.|Una cuota aumenta desde el valor inicial $a$ en $d$ puntos porcentuales. Halla el aumento porcentual relativo al valor inicial.|Ein Anteil steigt vom Anfangswert $a$ um $d$ Prozentpunkte. Bestimme den prozentualen Zuwachs bezogen auf den Anfangswert.',i=>{
  const a=15+5*i,d=3+i%5
  return [t`a=${a}\%,\quad d=${d}`,t`${f(100*d,a)}\%`,t`b=(${a}+${d})\%=${a+d}\%`,t`\frac{b-a}{a}\cdot100=\frac{${d}}{${a}}\cdot100`]
 },'I punti percentuali misurano la differenza tra quote. Per trovare l’incremento relativo dividi la differenza per la quota di partenza.|Percentage points measure the difference between shares. Divide this difference by the initial share for relative growth.|Los puntos porcentuales miden la diferencia entre cuotas. Divídela por la cuota inicial para hallar el crecimiento relativo.|Prozentpunkte messen die Differenz der Anteile. Teile die Differenz für den relativen Zuwachs durch den Ausgangsanteil.')

 parte('prezzi','Prezzi iniziali e variazioni successive|Starting prices and successive changes|Precios iniciales y variaciones sucesivas|Ausgangspreise und aufeinanderfolgende Änderungen',['aumenti-e-sconti','variazioni-successive','valore-iniziale','metodi-rapidi'])
 z(1,'Dopo un rincaro del $p$ per cento il prezzo è $F$ euro. Trova il prezzo iniziale.|After a $p$ percent rise the price is $F$ euros. Find the original price.|Tras una subida del $p$ por ciento el precio es de $F$ euros. Halla el precio inicial.|Nach einer Erhöhung um $p$ Prozent beträgt der Preis $F$ Euro. Bestimme den Ausgangspreis.',i=>{
  const a=90+10*i,p=10+5*i
  return [t`p=${p},\quad F=${dec(a*(1+p/100))}`,t`P=${a}\,\mathrm{EUR}`,t`F=P\left(1+\frac{${p}}{100}\right)`,t`P=\frac{${dec(a*(1+p/100))}}{${dec(1+p/100)}}`]
 },'Il prezzo finale contiene già l’aumento. Dividi per il fattore di crescita per risalire al prezzo iniziale.|The final price already includes the increase. Divide by the growth factor to recover the original price.|El precio final ya incluye el aumento. Divide por el factor de crecimiento para recuperar el precio inicial.|Der Endpreis enthält die Erhöhung bereits. Teile durch den Wachstumsfaktor, um den Ausgangspreis zu erhalten.')
 z(2,'Un prezzo di $P$ euro scende del $p$ per cento e poi risale della stessa percentuale. Di quanti euro resta sotto il prezzo iniziale?|A price of $P$ euros falls by $p$ percent and then rises by the same percentage. How many euros below the starting price is it?|Un precio de $P$ euros baja un $p$ por ciento y después sube el mismo porcentaje. ¿Cuántos euros queda por debajo del precio inicial?|Ein Preis von $P$ Euro fällt um $p$ Prozent und steigt danach um denselben Prozentsatz. Wie viele Euro bleibt er unter dem Ausgangspreis?',i=>{
  const a=200+100*i,p=7+2*i
  return [t`P=${a},\quad p=${p}`,t`${dec(a*p*p/10000)}\,\mathrm{EUR}`]
 })
 z(3,'Dopo uno sconto del $p$ per cento e una riduzione fissa di $d$ euro il cliente paga $F$ euro. Quanto costava il prodotto prima delle due riduzioni?|After a $p$ percent discount and then a fixed reduction of $d$ euros the customer pays $F$ euros. What was the original price?|Tras un descuento del $p$ por ciento y luego una rebaja fija de $d$ euros el cliente paga $F$ euros. ¿Cuál era el precio original?|Nach einem Rabatt von $p$ Prozent und einem weiteren Abzug von $d$ Euro zahlt der Kunde $F$ Euro. Wie hoch war der ursprüngliche Preis?',i=>{
  const p=12+2*i,d=7+i,a=150+25*i,F=a*(1-p/100)-d
  return [t`p=${p},\quad d=${d},\quad F=${dec(F)}`,t`P=${a}\,\mathrm{EUR}`,t`F+d=${dec(F)}+${d}=${dec(F+d)}`,t`P=\frac{F+d}{1-p/100}=\frac{${dec(F+d)}}{${dec(1-p/100)}}`]
 },'Procedi in ordine inverso. Riaggiungi la riduzione fissa, poi dividi per la frazione di prezzo rimasta dopo lo sconto.|Work backwards. Add back the fixed reduction, then divide by the fraction left after the discount.|Deshaz los pasos en orden inverso. Suma la rebaja fija y divide por la fracción del precio que queda tras el descuento.|Gehe rückwärts vor. Addiere den festen Abzug und teile dann durch den nach dem Rabatt verbleibenden Preisanteil.')
}
