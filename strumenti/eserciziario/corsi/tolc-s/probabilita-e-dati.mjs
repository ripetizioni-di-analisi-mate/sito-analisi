import { laboratorio } from '../../laboratorio.mjs';
import { geometria } from '../../figure-scuola.mjs';
import { righe as testo } from '../../lettura.mjs';

const t=String.raw;
const sequenza=(n,x=1)=>Array.from({length:n},(_,i)=>x+i);
const fac=n=>sequenza(n).reduce((a,b)=>a*b,1);
const scegli=(n,r)=>fac(n)/fac(r)/fac(n-r);
const vi=(...r)=>r.join(t`,\quad `);
const tabella=(titolo,...righe)=>t`\begin{array}{c|${'r'.repeat(titolo.length-1)}}${titolo.join('&')}\\\hline ${righe.map(r=>r.join('&')).join(t`\\`)}\end{array}`;

export default function(b) {
  const {parte,serie,righe,frazione:f,dec}=laboratorio(b);
  const {figura}=geometria(b);
  parte('esiti','Esiti e pesi|Outcomes and weights|Resultados y pesos|Ergebnisse und Gewichte',['insiemi-ed-esiti','equiprobabilita']);
  serie(1,t`Una tessera è scelta uniformemente fra quelle numerate da $1$ a $N$. Trova la probabilità di un multiplo di $d$.|Choose uniformly among tiles numbered from $1$ to $N$. Find the probability of a multiple of $d$.|Elige al azar con igual probabilidad una ficha del $1$ al $N$. Halla la probabilidad de un múltiplo de $d$.|Ziehe gleichverteilt eine Karte von $1$ bis $N$. Bestimme die Wahrscheinlichkeit für ein Vielfaches von $d$.`,i=>{
    const n=19+4*i,d=3+i%4,k=Math.floor(n/d);
    return [vi('N='+n,'d='+d),f(k,n),t`${k}\cdot ${d}\le ${n}<${k+1}\cdot ${d}`,t`P=\frac{${k}}{${n}}`];
  },'Conta i multipli positivi senza superare l’ultima tessera. Dividi per il numero di esiti equiprobabili.|Count positive multiples up to the last tile. Divide by the number of equally likely outcomes.|Cuenta los múltiplos positivos hasta la última ficha. Divide por el número de resultados equiprobables.|Zähle die positiven Vielfachen bis zur letzten Karte. Teile durch die Anzahl gleich wahrscheinlicher Ergebnisse.');
  serie(2,t`Un indice si ferma uniformemente sulla circonferenza. Due settori disgiunti hanno ampiezze $a,b$. Trova la probabilità di fermarsi fuori da entrambi.|A pointer stops uniformly around a circle. Two disjoint sectors have angles $a,b$. Find the probability of landing outside both.|Una aguja se detiene uniformemente en un círculo. Dos sectores disjuntos miden $a,b$. Halla la probabilidad de quedar fuera de ambos.|Ein Zeiger stoppt gleichverteilt am Kreis. Zwei disjunkte Sektoren haben Winkel $a,b$. Bestimme die Wahrscheinlichkeit, außerhalb beider zu landen.`,i=>{
    const a=35+5*i,b=120-3*i;
    return [vi(t`a=${a}^\circ`,t`b=${b}^\circ`),f(360-a-b,360)];
  });
  serie(3,t`Un dado rosso e uno blu, indipendenti ed equi, hanno facce da $1$ a $n$. Qual è la probabilità che la differenza assoluta sia $d$?|Independent fair red and blue dice have faces from $1$ to $n$. What is the probability of an absolute difference of $d$?|Dos dados justos e independientes, rojo y azul, tienen caras de $1$ a $n$. ¿Qué probabilidad hay de una diferencia absoluta de $d$?|Zwei unabhängige faire Würfel, rot und blau, tragen Zahlen von $1$ bis $n$. Wie wahrscheinlich ist die absolute Differenz $d$?`,i=>{
    const n=[4,6,8,10,12,20,6,8,10][i],d=[1,3,2,4,7,5,1,6,3][i];
    return [vi('n='+n,'d='+d),f(2*(n-d),n*n),t`1\le\min(R,B)\le ${n-d}`,t`N=2(${n}-${d}),\quad|\Omega|=${n*n}`];
  },'Scelto il valore minore, il maggiore è fissato. Poiché la distanza è positiva, puoi scambiare i due colori ottenendo due esiti distinti.|The smaller value fixes the larger. Since the gap is positive, swapping colours gives two distinct outcomes.|El menor fija el mayor. Como la distancia es positiva, intercambiar los colores produce dos resultados distintos.|Der kleinere Wert legt den größeren fest. Der positive Abstand erlaubt zwei verschiedene Farbzuordnungen.');

  parte('conteggi','Scelte ordinate e gruppi|Ordered choices and groups|Elecciones ordenadas y grupos|Geordnete Auswahl und Gruppen',['conteggi','permutazioni','combinazioni']);
  serie(1,t`Il codice di un campione inizia con una fra $m$ lettere, seguita da due cifre decimali diverse fra loro. Lo zero è ammesso. Quanti codici esistono?|A sample code uses one of $m$ letters followed by two distinct decimal digits. Zero is allowed. How many codes exist?|El código de una muestra empieza con una de $m$ letras, seguida de dos cifras decimales distintas. Se admite el cero. ¿Cuántos códigos hay?|Ein Probencode beginnt mit einem von $m$ Buchstaben, gefolgt von zwei verschiedenen Dezimalziffern. Null ist erlaubt. Wie viele Codes gibt es?`,i=>{
    const m=6+i;
    return ['m='+m,String(90*m),t`N_1=${m},\quad N_2=10,\quad N_3=9`,t`N=${m}\cdot10\cdot9`];
  },'La prima cifra ha dieci scelte. Per la seconda escludi solo la cifra già usata. Moltiplica per le scelte della lettera.|The first digit has ten choices. For the second exclude only the digit used. Multiply by the letter choices.|Hay diez opciones para la primera cifra. Para la segunda excluye solo la cifra usada. Multiplica por las letras posibles.|Die erste Ziffer hat zehn Möglichkeiten. Schließe bei der zweiten nur die benutzte Ziffer aus. Multipliziere mit der Buchstabenzahl.');
  serie(2,t`Disponi in fila $n$ strumenti distinti. Un termometro e un barometro devono occupare le due estremità in ordine libero. Quante file?|Line up $n$ distinct instruments. A thermometer and a barometer must occupy the two ends in either order. How many arrangements?|Ordena $n$ instrumentos distintos en fila. Un termómetro y un barómetro ocupan los extremos en cualquier orden. ¿Cuántas filas hay?|Stelle $n$ verschiedene Geräte in eine Reihe. Thermometer und Barometer stehen in beliebiger Reihenfolge an den Enden. Wie viele Anordnungen?`,i=>{
    const n=5+i;
    return ['n='+n,String(2*fac(n-2))];
  });
  serie(3,t`Da $a$ geologi e $b$ fisici, gruppi disgiunti, forma squadre di quattro con almeno tre geologi. Quante squadre distinte?|From disjoint groups of $a$ geologists and $b$ physicists form teams of four with at least three geologists. How many teams?|De grupos disjuntos de $a$ geólogos y $b$ físicos forma equipos de cuatro con al menos tres geólogos. ¿Cuántos equipos?|Bilde aus getrennten Gruppen von $a$ Geologen und $b$ Physikern Viererteams mit mindestens drei Geologen. Wie viele Teams gibt es?`,i=>{
    const a=5+i,b=4+i%4;
    return [vi('a='+a,'b='+b),String(scegli(a,3)*b+scegli(a,4)),t`N_3=\binom{${a}}3\cdot ${b}=${scegli(a,3)*b}`,t`N_4=\binom{${a}}4=${scegli(a,4)}`,t`N=N_3+N_4`];
  },'L’ordine dei membri non conta. Separa le squadre con tre geologi da quelle con quattro e somma i conteggi.|Member order does not matter. Count teams with three and four geologists separately and add.|El orden no importa. Cuenta por separado los equipos con tres y cuatro geólogos y suma.|Die Reihenfolge spielt keine Rolle. Zähle Teams mit drei und vier Geologen getrennt und addiere.');

  parte('eventi','Unione e complemento|Union and complement|Unión y complemento|Vereinigung und Gegenereignis',['unione-e-complemento','regole-eventi']);
  const eventi=(a,b,c)=>righe(vi(t`P(A)=${f(a,100)}`,t`P(B)=${f(b,100)}`),t`P(A\cap B)=${f(c,100)}`);
  serie(1,t`Calcola la probabilità che non accada né $A$ né $B$.|Find the probability that neither $A$ nor $B$ occurs.|Halla la probabilidad de que no ocurra ni $A$ ni $B$.|Wie wahrscheinlich ist es, dass weder $A$ noch $B$ eintritt?`,i=>{
    const a=27+2*i,b=48-i,c=10+i%4;
    return [eventi(a,b,c),f(100-a-b+c,100),t`P(A\cup B)=\frac{${a}+${b}-${c}}{100}`,t`1-P(A\cup B)=1-${f(a+b-c,100)}`];
  },'Nella somma delle probabilità l’intersezione compare due volte. Toglila una volta, poi passa al complemento.|The sum counts the intersection twice. Subtract it once, then take the complement.|La suma cuenta dos veces la intersección. Réstala una vez y toma el complemento.|Die Summe zählt den Schnitt doppelt. Ziehe ihn einmal ab und bilde das Gegenereignis.');
  serie(2,t`Trova la probabilità che si verifichi esattamente uno fra $A$ e $B$.|Find the probability that exactly one of $A$ and $B$ occurs.|Halla la probabilidad de que ocurra exactamente uno entre $A$ y $B$.|Wie wahrscheinlich ist es, dass genau eines von $A$ und $B$ eintritt?`,i=>{
    const a=35+i,b=53+2*i,c=16+i;
    return [eventi(a,b,c),f(a+b-2*c,100)];
  });
  serie(3,t`Senza ipotesi di indipendenza trova i valori minimo e massimo possibili di $P(A\cap B)$.|Without assuming independence find the minimum and maximum possible values of $P(A\cap B)$.|Sin suponer independencia halla el mínimo y máximo posibles de $P(A\cap B)$.|Bestimme ohne Unabhängigkeitsannahme Minimum und Maximum von $P(A\cap B)$.`,i=>{
    const a=25+7*i,b=49+i,l=Math.max(0,a+b-100),h=Math.min(a,b);
    return [vi(t`P(A)=${f(a,100)}`,t`P(B)=${f(b,100)}`),t`(${f(l,100)},${f(h,100)})`,t`P(A\cup B)\le1\Rightarrow P(A\cap B)\ge ${f(a+b-100,100)}`,t`P(A\cap B)\le\min(P(A),P(B))`];
  },'Per il minimo separa gli eventi quanto possibile e ricorda che le probabilità sono non negative. Per il massimo includi l’evento meno probabile nell’altro.|For the minimum separate events as far as possible and use nonnegativity. For the maximum nest the less likely event in the other.|Para el mínimo separa los eventos al máximo sin probabilidades negativas. Para el máximo incluye el menos probable en el otro.|Für das Minimum trenne die Ereignisse so weit wie möglich und beachte die Nichtnegativität. Für das Maximum lege das seltenere in das andere.');

  parte('condizionamento','Condizionamento e indipendenza|Conditioning and independence|Condicionamiento e independencia|Bedingung und Unabhängigkeit',['indipendenza-e-condizionamento','indipendenza','tabelle-e-percentuali']);
  const matrice=(a,b,c,d)=>tabella(['','B',t`\bar B`],['A',a,b],[t`\bar A`,c,d]);
  serie(1,t`Scegli una scheda a caso con probabilità uniforme. Dai conteggi trova $P(A\mid B)$.|Choose a record uniformly. Use the counts to find $P(A\mid B)$.|Elige una ficha uniformemente. Usa los recuentos para hallar $P(A\mid B)$.|Wähle eine Karte gleichverteilt. Berechne aus den Anzahlen $P(A\mid B)$.`,i=>{
    const a=8+i,b=20+2*i,c=19-i,d=25+i;
    return [matrice(a,b,c,d),f(a,a+c),t`n(B)=${a}+${c}=${a+c}`,t`P(A\mid B)=\frac{n(A\cap B)}{n(B)}`];
  },'Resta nella colonna fissata dalla condizione. Al numeratore prendi la cella che soddisfa anche l’evento richiesto.|Stay in the conditioning column. Use the cell also meeting the required event as numerator.|Usa solo la columna fijada por la condición. Toma como numerador la celda del evento pedido.|Bleibe in der vorgegebenen Spalte. Nimm als Zähler die Zelle, die auch das gesuchte Ereignis erfüllt.');
  serie(2,t`Estraendo uniformemente una scheda, gli eventi $A,B$ sono indipendenti?|For a uniformly drawn record, are events $A,B$ independent?|Al extraer uniformemente una ficha, ¿son independientes los eventos $A,B$?|Sind die Ereignisse $A,B$ bei gleichverteilter Auswahl einer Karte unabhängig?`,i=>{
    const a=6+i,b=11+i%3,c=2*a,d=2*b+(i%3===0?1:0);
    return [matrice(a,b,c,d),testo(a*d===b*c?'Sì|Yes|Sí|Ja':'No|No|No|Nein')];
  });
  serie(3,t`Trova la frequenza assoluta mancante $x$ perché, estraendo una scheda uniformemente, $A$ e $B$ siano indipendenti.|Find the missing count $x$ so that for a uniform draw $A$ and $B$ are independent.|Halla la frecuencia absoluta $x$ para que en una extracción uniforme $A$ y $B$ sean independientes.|Bestimme die fehlende Anzahl $x$, sodass bei gleichverteilter Auswahl $A$ und $B$ unabhängig sind.`,i=>{
    const a=4+i,b=7+i%4,c=(3+i%2)*a;
    return [matrice(a,b,c,'x'),'x='+b*c/a,t`\frac{${a}}{${a+b}}=\frac{${c}}{${c}+x}`,t`${a}x=${b}\cdot ${c}`];
  },'L’indipendenza impone la stessa proporzione nella prima colonna di entrambe le righe. Moltiplica in croce.|Independence requires the same first-column proportion in each row. Cross-multiply.|La independencia exige la misma proporción en la primera columna de ambas filas. Multiplica en cruz.|Bei Unabhängigkeit ist der Anteil der ersten Spalte in beiden Zeilen gleich. Multipliziere über Kreuz.');

  parte('percorsi','Estrazioni e probabilità inversa|Draws and inverse probability|Extracciones y probabilidad inversa|Ziehen und umgekehrte Wahrscheinlichkeit',['estrazioni-e-diagrammi-ad-albero','probabilita-totale']);
  serie(1,t`Da $r$ sfere rosse e $b$ blu estrai a caso due sfere senza reinserimento. Trova la probabilità di due blu.|From $r$ red and $b$ blue balls draw two at random without replacement. Find the probability of two blues.|De $r$ bolas rojas y $b$ azules extrae dos al azar sin reposición. Halla la probabilidad de dos azules.|Ziehe aus $r$ roten und $b$ blauen Kugeln zufällig zwei ohne Zurücklegen. Wie wahrscheinlich sind zwei blaue?`,i=>{
    const a=3+i,u=7+i%3,n=a+u;
    return [vi('r='+a,'b='+u),f(u*(u-1),n*(n-1)),t`P(B_1)=${f(u,n)}`,t`P(B_2\mid B_1)=${f(u-1,n-1)}`,t`P(B_1\cap B_2)=P(B_1)P(B_2\mid B_1)`];
  },'Dopo una blu togli una sfera sia dal totale sia dalle blu. Moltiplica le due probabilità del percorso.|After a blue remove one from the total and one from the blue count. Multiply the two path probabilities.|Tras una azul resta una del total y una de las azules. Multiplica las dos probabilidades del recorrido.|Nach einer blauen Kugel sinken beide Anzahlen um eins. Multipliziere die beiden Pfadwahrscheinlichkeiten.');
  serie(2,t`Un’urna contiene $r$ palline rosse e $b$ blu. In tre estrazioni casuali indipendenti con reinserimento, trova la probabilità di esattamente due rosse.|An urn holds $r$ red and $b$ blue balls. In three independent random draws with replacement find the probability of exactly two reds.|Una urna contiene $r$ bolas rojas y $b$ azules. En tres extracciones aleatorias independientes con reposición halla la probabilidad de exactamente dos rojas.|Eine Urne enthält $r$ rote und $b$ blaue Kugeln. Wie wahrscheinlich sind genau zwei rote bei drei unabhängigen zufälligen Ziehungen mit Zurücklegen?`,i=>{
    const a=5+i,b=4+i%4;
    return [vi('r='+a,'b='+b),f(3*a*a*b,(a+b)**3)];
  });
  const albero=figura('Provenienza e colore|Origin and colour|Procedencia y color|Herkunft und Farbe','0,0 3,2 6,3;3,2 6,1;0,0 3,-2 6,-1;3,-2 6,-3','-0.4,0,O;3,2.4,A;3,-2.4,B;6.4,3,R;6.4,1,N;6.4,-1,R;6.4,-3,N');
  serie(3,t`Scegli una fra due urne con probabilità indicate, poi una pallina a caso. È rossa $R$ anziché nera $N$. Trova $P(A\mid R)$.|Choose between two urns with the given probabilities, then draw a random ball. It is red $R$ rather than black $N$. Find $P(A\mid R)$.|Elige una de dos urnas con las probabilidades dadas y extrae una bola al azar. Es roja $R$ en vez de negra $N$. Halla $P(A\mid R)$.|Wähle eine von zwei Urnen wie angegeben und ziehe eine zufällige Kugel. Sie ist rot $R$ statt schwarz $N$. Berechne $P(A\mid R)$.`,i=>{
    const a=2+i,b=12-a,r=3+i%3,s=8-i%3;
    return [righe(vi(t`P(A)=${f(a,12)}`,t`P(B)=${f(b,12)}`),t`P(R\mid A)=${f(r,10)}`,t`P(R\mid B)=${f(s,10)}`),f(a*r,a*r+b*s),t`P(A\cap R)=${f(a,12)}\cdot ${f(r,10)}`,t`P(B\cap R)=${f(b,12)}\cdot ${f(s,10)}`,t`P(A\mid R)=\frac{${a*r}}{${a*r}+${b*s}}`];
  },'Segui i due percorsi che terminano nel rosso. Il rapporto fra il contributo della prima urna e la loro somma dà la probabilità richiesta.|Follow both paths ending in red. Divide the first urn’s contribution by their sum.|Sigue ambos caminos que terminan en rojo. Divide la aportación de la primera urna por la suma.|Verfolge beide Pfade zu Rot. Teile den Beitrag der ersten Urne durch die Summe beider Beiträge.',albero);

  parte('frequenze','Frequenze e variabili|Frequencies and variables|Frecuencias y variables|Häufigkeiten und Variablen',['variabili','frequenze']);
  const freq=v=>tabella(['x',0,1,2,3],['n',...v]);
  serie(1,t`La variabile $x$ conta gli allarmi in un turno e $n$ i turni. Quanti turni hanno al massimo due allarmi?|Variable $x$ counts alarms per shift and $n$ counts shifts. How many shifts have at most two alarms?|La variable $x$ cuenta alarmas por turno y $n$ cuenta turnos. ¿Cuántos turnos tienen como máximo dos alarmas?|Die Variable $x$ zählt Alarme pro Schicht und $n$ Schichten. Wie viele Schichten haben höchstens zwei Alarme?`,i=>{
    const a=6+i,b=12-i,c=8+i,d=5+i%2;
    return [freq([a,b,c,d]),String(a+b+c),t`x\le2\Rightarrow x\in\{0,1,2\}`,t`N=${a}+${b}+${c}`];
  },'Somma le frequenze delle prime tre colonne di dati, inclusa quella con zero allarmi.|Add the counts in the first three data columns, including zero alarms.|Suma los recuentos de las tres primeras columnas de datos, incluida la de cero alarmas.|Addiere die ersten drei Datenhäufigkeiten einschließlich der Schichten ohne Alarm.');
  serie(2,t`Dalle frequenze assolute $n$ trova la frequenza relativa di $x>1$ come frazione ridotta.|From counts $n$ find the relative frequency of $x>1$ as a reduced fraction.|Con las frecuencias absolutas $n$ halla la frecuencia relativa de $x>1$ como fracción irreducible.|Bestimme aus den Anzahlen $n$ die relative Häufigkeit von $x>1$ als gekürzten Bruch.`,i=>{
    const a=11+i,b=8+i%4,c=8,d=6+2*i;
    return [freq([a,b,c,d]),f(c+d,a+b+c+d)];
  });
  serie(3,t`La tabella riporta frequenze cumulate assolute $F$. Trova la media di $x$.|The table gives cumulative counts $F$. Find the mean of $x$.|La tabla muestra frecuencias absolutas acumuladas $F$. Halla la media de $x$.|Die Tabelle zeigt kumulierte Anzahlen $F$. Bestimme das Mittel von $x$.`,i=>{
    const a=3+i,b=10+i,c=9+i%3,d=4+i,n=a+b+c+d;
    return [tabella(['x',0,1,2,3],['F',a,a+b,a+b+c,n]),f(b+2*c+3*d,n),t`(n_0,n_1,n_2,n_3)=(${a},${b},${c},${d})`,t`\bar x=\frac{${b}+2\cdot ${c}+3\cdot ${d}}{${n}}`];
  },'Sottrai le cumulate consecutive per ricostruire i pesi. L’ultima cumulata è il totale delle osservazioni.|Subtract consecutive cumulative counts to recover weights. The last cumulative count gives the total.|Resta acumulados consecutivos para recuperar los pesos. El último acumulado es el total.|Bilde Differenzen aufeinanderfolgender Summenhäufigkeiten für die Gewichte. Die letzte ist die Gesamtzahl.');

  parte('centro','Valori centrali e dispersione|Centre and spread|Centro y dispersión|Lage und Streuung',['media-mediana-e-variabili','mediana-moda']);
  serie(1,'Trova nell’ordine mediana, moda e campo di variazione.|Find median, mode and range in that order.|Halla por orden mediana, moda y rango.|Bestimme der Reihe nach Median, Modalwert und Spannweite.',i=>{
    const a=4+i,b=a+3,c=a+5,d=c+2,e=d+6+i;
    return [[d,b,a,c,b,e].join(','),t`(${f(b+c,2)},${b},${e-a})`,[a,b,b,c,d,e].join(t`\le `),t`M=\frac{${b}+${c}}{2},\quad R=${e}-${a}`];
  },'Ordina i valori. La mediana è la media dei due centrali, la moda si ripete e il campo è massimo meno minimo.|Sort the values. Average the middle pair for the median, find the repeated mode and subtract minimum from maximum for the range.|Ordena los datos. Promedia los dos centrales para la mediana, busca el valor repetido y resta el mínimo del máximo para el rango.|Sortiere die Werte. Bilde den Mittelwert der beiden zentralen Werte für den Median, finde den wiederholten Wert und bilde die Spannweite aus den Extremen.');
  serie(2,t`La media di $n$ misure è $m$. Correggendo una misura da $a$ a $b$, quale media si ottiene?|The mean of $n$ readings is $m$. After correcting one reading from $a$ to $b$, what is the new mean?|La media de $n$ medidas es $m$. Al corregir una de $a$ a $b$, ¿cuál es la nueva media?|Der Mittelwert von $n$ Messungen ist $m$. Wie lautet er nach Korrektur eines Wertes von $a$ auf $b$?`,i=>{
    const n=6+i,m=17+i,a=13+2*i,b=26-i;
    return [righe(vi('n='+n,'m='+m),vi('a='+a,'b='+b)),f(n*m+b-a,n)];
  });
  serie(3,t`Il primo gruppo di $n$ campioni ha media $a$. Il secondo ha media $b$. Insieme hanno media $m$. Quanto è numeroso il secondo gruppo?|The first group of $n$ samples has mean $a$. The second has mean $b$. Their combined mean is $m$. Find the second group size.|El primer grupo de $n$ muestras tiene media $a$. El segundo tiene media $b$. La media conjunta es $m$. Halla el tamaño del segundo grupo.|Die erste Gruppe mit $n$ Proben hat Mittelwert $a$. Die zweite hat Mittelwert $b$. Zusammen ist das Mittel $m$. Wie groß ist die zweite Gruppe?`,i=>{
    const a=8+i,b=a+7,m=a+2+i%4,n=(b-m)*(4+i);
    return [righe(vi('n='+n,'a='+a),vi('b='+b,'m='+m)),String(n*(m-a)/(b-m)),t`${a}\cdot ${n}+${b}x=${m}(${n}+x)`,t`${b-m}x=${n*(m-a)}`];
  },'Scrivi la somma complessiva sia per gruppi sia tramite la media totale. Il gruppo con media più vicina al valore totale pesa di più.|Express the sum by groups and using the overall mean. The group closer to the combined mean has greater weight.|Expresa la suma por grupos y mediante la media total. Pesa más el grupo cuya media está más cerca de la conjunta.|Schreibe die Summe gruppenweise und über das Gesamtmittel. Das nähere Gruppenmittel hat das größere Gewicht.');

  parte('quote','Quote, variazioni e arrotondamenti|Shares, changes and rounding|Cuotas, variaciones y redondeo|Anteile, Änderungen und Rundung',['tabelle-e-percentuali','percentuali-dati','campioni']);
  serie(1,t`In un campione di $N$ osservazioni, $r$ sono valide. Esprimi la quota valida in percentuale con una cifra decimale.|Of $N$ observations in a sample, $r$ are valid. State the valid percentage to one decimal place.|De $N$ observaciones de una muestra, $r$ son válidas. Da el porcentaje válido con una cifra decimal.|Von $N$ Beobachtungen einer Stichprobe sind $r$ gültig. Gib den Prozentsatz mit einer Nachkommastelle an.`,i=>{
    const n=37+2*i,r=21+i;
    return [vi('N='+n,'r='+r),t`${(100*r/n).toFixed(1).replace('.','{,}')}\%`,t`p=\frac{${r}}{${n}}\cdot100`,t`p\simeq ${dec(Math.round(100000*r/n)/1000)}`];
  },'Dividi per tutte le osservazioni e arrotonda solo alla fine. La quota descrive il campione osservato.|Divide by the total count and round only at the end. The share describes the observed sample.|Divide por el total y redondea solo al final. La cuota describe la muestra observada.|Teile durch die Gesamtzahl und runde erst am Ende. Der Anteil beschreibt die Stichprobe.');
  serie(2,t`Una quota passa da $a$ a $b$. Trova prima la differenza in punti percentuali, poi la variazione percentuale relativa con segno.|A share moves from $a$ to $b$. Give the change in percentage points, then the signed relative percentage change.|Una cuota pasa de $a$ a $b$. Halla el cambio en puntos porcentuales y luego la variación porcentual relativa con signo.|Ein Anteil ändert sich von $a$ auf $b$. Gib die Änderung in Prozentpunkten und dann die relative prozentuale Änderung mit Vorzeichen an.`,i=>{
    const a=20+5*i,b=a+(i%2===0?4:-6);
    return [vi('a='+a+t`\%`,'b='+b+t`\%`),t`(${b-a},${f(100*(b-a),a)}\%)`];
  });
  serie(3,t`Una percentuale su $N$ risposte è pubblicata come $p$ per cento, arrotondata all’intero più vicino con metà verso l’alto. Quali conteggi interi sono possibili?|A percentage of $N$ responses is reported as $p$ percent rounded to the nearest integer, halves up. Which integer counts are possible?|Un porcentaje de $N$ respuestas se publica como $p$ por ciento redondeado al entero más cercano, con mitades hacia arriba. ¿Qué recuentos enteros son posibles?|Ein Anteil von $N$ Antworten wird als $p$ Prozent angegeben, auf ganze Zahlen gerundet, bei halben nach oben. Welche ganzen Anzahlen sind möglich?`,i=>{
    const n=200+25*i,p=20+3*i,a=n*(2*p-1)/200,b=n*(2*p+1)/200;
    return [vi('N='+n,'p='+p),sequenza(Math.ceil(b)-Math.ceil(a),Math.ceil(a)).join(','),t`${dec(p-.5)}\le \frac{100x}{${n}}<${dec(p+.5)}`,t`${dec(a)}\le x<${dec(b)}`];
  },'Includi il limite inferiore ed escludi quello superiore. Converti entrambi in conteggi prima di selezionare gli interi.|Include the lower endpoint and exclude the upper. Convert both to counts before selecting integers.|Incluye el límite inferior y excluye el superior. Convierte ambos en recuentos antes de elegir enteros.|Schließe die untere Grenze ein und die obere aus. Rechne beide in Anzahlen um, bevor du ganze Zahlen auswählst.');

  parte('grafici','Barre, settori e istogrammi|Bars, sectors and histograms|Barras, sectores e histogramas|Balken, Sektoren und Histogramme',['grafici','campioni']);
  serie(1,t`Le barre indicano i conteggi nelle tre stazioni. Ogni unità verticale vale $k$ avvistamenti. Quanti avvistamenti in tutto?|Bars show counts at three stations. One vertical unit means $k$ sightings. How many sightings in total?|Las barras muestran recuentos en tres estaciones. Cada unidad vertical vale $k$ avistamientos. ¿Cuántos hay en total?|Die Balken zeigen Zählungen an drei Stationen. Eine Höheneinheit steht für $k$ Sichtungen. Wie viele Sichtungen gibt es insgesamt?`,i=>{
    const k=3+i;
    return ['k='+k,String(9*k),t`h_A=2,\quad h_B=4,\quad h_C=3`,t`N=(2+4+3)\cdot ${k}`];
  },'Somma le altezze lette sulla stessa scala e moltiplica per il valore di un’unità.|Add heights on the shared scale and multiply by the value of one unit.|Suma las alturas en la misma escala y multiplica por el valor de una unidad.|Addiere die Höhen auf der gemeinsamen Skala und multipliziere mit dem Wert einer Einheit.',
  figura('Avvistamenti per stazione|Sightings by station|Avistamientos por estación|Sichtungen je Station','0,4.5 0,0 7,0;1,0 1,2 2,2 2,0;3,0 3,4 4,4 4,0;5,0 5,3 6,3 6,0','1.5,-0.5,A;3.5,-0.5,B;5.5,-0.5,C;-0.4,0,0;-0.4,1,1;-0.4,2,2;-0.4,3,3;-0.4,4,4',{tratteggi:'0,1 6,1;0,2 6,2;0,3 6,3;0,4 3,4'}));
  serie(2,t`Un grafico a torta rappresenta $N$ osservazioni. Un settore ne comprende $u$. Calcolane l’angolo in gradi.|A pie chart represents $N$ observations. One sector contains $u$. Find its angle in degrees.|Un gráfico circular representa $N$ observaciones. Un sector contiene $u$. Halla su ángulo en grados.|Ein Kreisdiagramm zeigt $N$ Beobachtungen. Ein Sektor enthält $u$. Berechne seinen Winkel in Grad.`,i=>{
    const n=72*(2+i),u=(7+2*i)*(2+i);
    return [vi('N='+n,'u='+u),t`${360*u/n}^\circ`];
  });
  serie(3,t`Le classi di un istogramma hanno ampiezze $w$ e densità di frequenza assoluta $h$. Trova la frazione di osservazioni nella classe B.|Histogram classes have widths $w$ and count densities $h$. Find the fraction of observations in class B.|Las clases de un histograma tienen amplitud $w$ y densidad de frecuencia absoluta $h$. Halla la fracción de observaciones en la clase B.|Histogrammklassen haben Breiten $w$ und absolute Häufigkeitsdichten $h$. Bestimme den Anteil der Beobachtungen in Klasse B.`,i=>{
    const a=4+i,b=5+i%3,c=2+i%4,n=2*a+5*b+3*c;
    return [tabella(['','A','B','C'],['w',2,5,3],['h',a,b,c]),f(5*b,n),t`(n_A,n_B,n_C)=(2\cdot ${a},5\cdot ${b},3\cdot ${c})`,t`N=${2*a}+${5*b}+${3*c}=${n}`];
  },'Il numero di osservazioni è l’area del rettangolo. Dividi l’area della seconda classe per l’area totale.|Counts are rectangle areas. Divide the second class area by total area.|Los recuentos son áreas de rectángulos. Divide el área de la segunda clase por el área total.|Die Anzahlen sind Rechteckflächen. Teile die Fläche der zweiten Klasse durch die Gesamtfläche.');
}
