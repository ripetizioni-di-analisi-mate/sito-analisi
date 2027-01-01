export default function({parte,gruppo,es,guida}){
  const T=String.raw;
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  function fr(a,b=1){
    const d=gcd(a,b);
    return b===d?String(a/d):(a<0?'-':'')+T`\dfrac{${Math.abs(a)/d}}{${b/d}}`;
  }
  // Sei righe per il gruppo. La settima, quando presente, è la traccia della guida.
  function s(l,testo,dati,modello,f,passi,nota){
    gruppo(testo);
    const righe=dati.split(';').map(r=>r.trim().split(/\s+/).map(Number));
    for(let j=0;j<righe.length;j++){
      const v=righe[j], t=modello.replace(/@(\d)/g,(_,k)=>String(v[k-1]).replace('.','{,}'));
      const r=String(f(...v));
      if(j<6)es(l,t,r);
      else guida(testo,[t,...passi.split(';'),r],nota);
    }
  }
  const fact=n=>n<2?1:n*fact(n-1);
  const bin=(n,k)=>k<0||k>n?0:fact(n)/(fact(k)*fact(n-k));
  const serie=n=>Array.from({length:n},(_,j)=>j+1);
  parte('eventi','Esiti comuni, esclusi e incompatibili|Shared, excluded and mutually exclusive outcomes|Resultados comunes, excluidos e incompatibles',['eventi','operazioni-eventi']);
  const urna=t=>t.split('|').map((x,j)=>['Si estrae un biglietto fra quelli numerati da $1$ a $n$. ','Draw one ticket numbered from $1$ to $n$. ','Se extrae un billete de los numerados de $1$ a $n$. '][j]+x);
  s(1,urna(T`Contare i numeri pari strettamente maggiori di $h$.|Count even numbers strictly greater than $h$.|Contar los números pares estrictamente mayores que $h$.`),
    '13 4;17 7;21 12;28 19;35 9;48 26;19 8',T`n=@1,\quad h=@2`,
    (n,h)=>Math.floor(n/2)-Math.floor(h/2),
    T`A=\{2,4,6,8,10,12,14,16,18\};A\cap\{9,\ldots,19\}=\{10,12,14,16,18\};\left\lfloor\dfrac{19}2\right\rfloor-\left\lfloor\dfrac82\right\rfloor=9-4`,
    'Intersechiamo i pari con i numeri oltre la soglia. Otto è escluso perché la disuguaglianza è stretta. Contando i pari fino a diciannove e togliendo i primi quattro si verifica il risultato.|Intersect the evens with numbers above the threshold. Eight is excluded by the strict inequality. Counting all evens up to nineteen and removing the first four checks the result.|Intersecamos los pares con los números superiores al umbral. El ocho queda excluido por la desigualdad estricta. Contar los pares hasta diecinueve y quitar los cuatro primeros comprueba el resultado.');
  s(2,urna(T`L’evento $A$ comprende i multipli di $a$ e $B$ i multipli di $b$. Contare gli esiti di $A\setminus B$.|Event $A$ consists of multiples of $a$ and $B$ of multiples of $b$. Count the outcomes in $A\setminus B$.|El suceso $A$ contiene los múltiplos de $a$ y $B$ los de $b$. Contar los resultados de $A\setminus B$.`),
    '28 2 3;45 3 6;54 4 9;51 5 2;35 3 7;67 6 4',T`n=@1,\quad a=@2,\quad b=@3`,
    (n,a,b)=>serie(n).filter(x=>x%a===0&&x%b!==0).length);
  s(3,urna(T`Contare gli esiti che soddisfano esattamente una delle condizioni «multiplo di $a$» e «al più $h$».|Count outcomes satisfying exactly one of the conditions “multiple of $a$” and “at most $h$”.|Contar los resultados que cumplen exactamente una de las condiciones «múltiplo de $a$» y «como máximo $h$».`),
    '18 2 7;23 5 14;30 7 11;26 4 10;41 5 25;36 3 23;25 4 15',T`n=@1,\quad a=@2,\quad h=@3`,
    (n,a,h)=>serie(n).filter(x=>(x%a===0)!==(x<=h)).length,
    T`A=\{4,8,12,16,20,24\},\quad B=\{1,\ldots,15\};A\cap B=\{4,8,12\};\#(A\setminus B)+\#(B\setminus A)=(6-3)+(15-3)`,
    'I tre multipli entro la soglia soddisfano entrambe le condizioni. Li togliamo da ciascun elenco. Restano due insiemi disgiunti, con tre e dodici elementi. Insieme ai tre comuni ricostruiscono l’unione.|Three multiples within the threshold satisfy both conditions. Remove them from each list. The remaining sets are disjoint, with three and twelve elements. Adding the three shared outcomes recovers the union.|Los tres múltiplos dentro del umbral cumplen ambas condiciones. Los quitamos de cada lista. Quedan dos conjuntos disjuntos con tres y doce elementos. Al sumar los tres comunes se recupera la unión.');

  parte('masse','Masse degli esiti e partizioni|Outcome probabilities and partitions|Probabilidades de los resultados y particiones',['assiomi','masse-elementari','complementare','partizione']);
  s(1,T`Un ordine ha un solo esito fra consegnato, annullato e smarrito. Le probabilità dei primi due sono $p,q$. Calcolare la probabilità di smarrimento.|An order is either delivered, cancelled or lost. The first two probabilities are $p,q$. Find the probability of loss.|Un pedido se entrega, se cancela o se pierde, con un único resultado. Las probabilidades de los dos primeros son $p,q$. Calcular la probabilidad de pérdida.`,
    '78 19;81 12;65 27;89 7;70 25;92 6',T`p=@1\%,\quad q=@2\%`,(p,q)=>fr(100-p-q,100));
  s(2,T`Una ruota ha tre esiti $A,B,C$ con probabilità proporzionali ai pesi $a,b,c$. Trovare la probabilità di $A$ oppure $C$.|A spinner has outcomes $A,B,C$ with probabilities proportional to weights $a,b,c$. Find the probability of $A$ or $C$.|Una ruleta tiene resultados $A,B,C$ con probabilidades proporcionales a los pesos $a,b,c$. Hallar la probabilidad de $A$ o $C$.`,
    '1 2 7;4 7 3;5 2 4;3 5 9;5 4 3;8 5 2;2 7 6',T`(a,b,c)=(@1,@2,@3)`,(a,b,c)=>fr(a+c,a+b+c),
    T`(P(A),P(B),P(C))=(2t,7t,6t);15t=1,\quad t=\dfrac1{15};P(A\cup C)=2t+6t=\dfrac8{15}`,
    'La somma delle tre masse è uno, quindi si divide ogni peso per quindici. I due esiti richiesti si escludono a vicenda. La loro probabilità si ritrova sottraendo da uno la massa del secondo esito.|The masses sum to one, so divide each weight by fifteen. The two requested outcomes are mutually exclusive. Subtracting the second outcome’s probability from one gives the same answer.|Las masas suman uno, así que dividimos cada peso por quince. Los dos resultados pedidos son incompatibles. Al restar de uno la probabilidad del segundo se obtiene lo mismo.');
  s(3,T`Un selettore restituisce un intero $j$ da $1$ a $n$ con probabilità $cj$. Trovare la probabilità di ottenere un risultato maggiore di $r$.|A selector returns integer $j$ from $1$ to $n$ with probability $cj$. Find the probability of a result greater than $r$.|Un selector devuelve un entero $j$ entre $1$ y $n$ con probabilidad $cj$. Hallar la probabilidad de un resultado mayor que $r$.`,
    '5 3;7 2;9 6;11 5;8 4;12 9;6 4',T`n=@1,\quad r=@2`,(n,r)=>fr(n*(n+1)-r*(r+1),n*(n+1)),
    T`c(1+2+3+4+5+6)=1;\quad c=\dfrac1{21};P(j>4)=5c+6c`,
    'Le masse crescono con il numero estratto. La loro somma determina il coefficiente comune. Solo cinque e sei superano la soglia. La somma dei pesi esclusi è dieci e con quelli inclusi ricostruisce ventuno.|Masses increase with the selected number. Their sum determines the common coefficient. Only five and six exceed the threshold. The excluded weights sum to ten and together with those included give twenty-one.|Las masas crecen con el número elegido. Su suma determina el coeficiente común. Solo cinco y seis superan el umbral. Los pesos excluidos suman diez y con los incluidos se recupera veintiuno.');

  parte('unioni','Sovrapposizioni e inclusione ed esclusione|Overlaps and inclusion–exclusion|Solapamientos e inclusión y exclusión',['inclusione-esclusione','complementare']);
  s(1,T`I due guasti $A,B$ possono presentarsi insieme. Dalle probabilità date trovare quella di nessun guasto.|Faults $A,B$ may occur together. From the given probabilities find the probability of neither fault.|Los fallos $A,B$ pueden coincidir. Con las probabilidades dadas hallar la de que no ocurra ninguno.`,
    '12 24 6;25 36 14;8 19 3;38 42 17;45 18 11;51 30 9;24 35 9',T`P(A)=@1\%,\quad P(B)=@2\%,\quad P(A\cap B)=@3\%`,
    (a,b,c)=>fr(100-a-b+c,100),T`P(A\cup B)=\dfrac{24+35-9}{100}=\dfrac12;P((A\cup B)^c)=1-\dfrac12`,
    'La somma include due volte il guasto simultaneo. Sottraiamo una copia e passiamo al complementare. In questo caso la probabilità di nessun guasto coincide con quella di almeno un guasto.|The sum includes simultaneous failure twice. Subtract one copy and take the complement. Here the probability of neither fault equals that of at least one fault.|La suma cuenta dos veces el fallo simultáneo. Restamos una copia y tomamos el complementario. Aquí la probabilidad de ningún fallo coincide con la de al menos uno.');
  s(2,T`Fra $N$ abbonati, $a$ usano il servizio A, $b$ usano B e $u$ usano almeno uno dei due. Estraendo un abbonato a caso in modo uniforme, trovare la probabilità che usi un solo servizio.|Among $N$ subscribers, $a$ use service A, $b$ use B and $u$ use at least one. Find the probability that a uniformly chosen subscriber uses exactly one service.|Entre $N$ abonados, $a$ usan A, $b$ usan B y $u$ usan al menos uno. Hallar la probabilidad de que un abonado elegido uniformemente use un solo servicio.`,
    '80 42 30 57;90 47 59 78;100 70 42 87;120 50 85 105;150 80 96 130;125 54 74 105',T`N=@1,\quad a=@2,\quad b=@3,\quad u=@4`,
    (N,a,b,u)=>fr(2*u-a-b,N));
  s(3,T`Su $100$ componenti, $a,b,c$ presentano rispettivamente i difetti A, B, C. Le tre intersezioni a coppie contano ciascuna $h$ componenti, inclusi i $t$ con tutti i difetti. Scegliendo uniformemente un componente calcolare la probabilità di esattamente un difetto.|Of $100$ parts, $a,b,c$ have defects A, B, C respectively. Each pairwise intersection has $h$ parts, including the $t$ with all defects. Find the probability that a uniformly chosen part has exactly one defect.|De $100$ piezas, $a,b,c$ presentan respectivamente defectos A, B, C. Cada intersección por pares incluye $h$ piezas contando las $t$ con todos los defectos. Hallar la probabilidad de que una pieza elegida uniformemente tenga exactamente un defecto.`,
    '18 21 24 6 2;19 24 30 8 3;20 24 27 9 2;15 15 23 5 1;27 28 33 12 4;30 17 26 7 5;23 26 29 9 3',
    T`(a,b,c)=(@1,@2,@3),\quad h=@4,\quad t=@5`,(a,b,c,h,t)=>fr(a+b+c-6*h+3*t,100),
    T`N_2=3(h-t)=3(9-3)=18;N_1=a+b+c-2N_2-3t;N_1=23+26+29-36-9=33,\quad P=\dfrac{N_1}{100}`,
    'Ognuna delle tre coppie contiene sei pezzi con quei due soli difetti. Dalla somma dei conteggi togliamo due volte i pezzi con due difetti e tre volte quelli con tre. Restano otto, undici e quattordici pezzi con il solo difetto indicato.|Each pair contains six parts with just those two defects. From the sum of the three counts subtract twice the count with two defects and three times the count with three. This leaves eight, eleven and fourteen parts with the respective single defects.|Cada pareja contiene seis piezas con solo esos dos defectos. De la suma de los tres recuentos restamos dos veces las piezas con dos defectos y tres veces las que tienen tres. Quedan ocho, once y catorce piezas con el único defecto correspondiente.');

  parte('uniformi','Coppie e sequenze equiprobabili|Equally likely pairs and sequences|Pares y secuencias equiprobables',['equiprobabilita','principio-prodotto']);
  s(1,T`Due dadi regolari distinguibili con facce da $1$ a $m$ sono lanciati indipendentemente. Trovare la probabilità che la somma sia $s$.|Two distinguishable fair dice numbered $1$ through $m$ are rolled independently. Find the probability that the sum is $s$.|Se lanzan independientemente dos dados regulares distinguibles con caras de $1$ a $m$. Hallar la probabilidad de que la suma sea $s$.`,
    '4 5;8 7;10 14;12 9;6 11;8 13;10 16',T`m=@1,\quad s=@2`,
    (m,s)=>fr(m-Math.abs(s-m-1),m*m),T`\#\Omega=10^2=100;6\le x\le10,\qquad y=16-x;(6,10),(7,9),(8,8),(9,7),(10,6)`,
    'Ogni coppia ordinata ha la stessa probabilità. Per ottenere sedici il primo dado deve valere almeno sei e ciascun suo valore fissa il secondo. Le cinque coppie includono una sola volta la coppia con due otto.|Every ordered pair is equally likely. To reach sixteen the first die must show at least six and its value determines the second. The five pairs include the double eight once.|Cada pareja ordenada es equiprobable. Para sumar dieciséis el primer dado debe dar al menos seis y su valor fija el segundo. Los cinco pares incluyen una sola vez el doble ocho.');
  s(2,T`Si selezionano indipendentemente due interi uniformi da $1$ a $m$. Calcolare la probabilità che la loro differenza in valore assoluto sia $d$.|Select two integers independently and uniformly from $1$ to $m$. Find the probability that their absolute difference is $d$.|Se eligen dos enteros independientes y uniformes de $1$ a $m$. Hallar la probabilidad de que su diferencia absoluta sea $d$.`,
    '8 3;10 7;7 2;6 4;9 5;12 8',T`m=@1,\quad d=@2`,(m,d)=>fr(2*(m-d),m*m));
  s(3,T`Si registrano $n$ lanci indipendenti di una moneta regolare. Trovare la probabilità che compaiano entrambi i lati e che il primo e l’ultimo lancio coincidano.|Record $n$ independent flips of a fair coin. Find the probability that both sides appear and the first and last flips agree.|Se registran $n$ lanzamientos independientes de una moneda equilibrada. Hallar la probabilidad de que aparezcan ambas caras y coincidan el primer y el último lanzamiento.`,
    '3;4;6;7;9;11;5',T`n=@1`,n=>fr(2**(n-1)-2,2**n),
    T`\#\Omega=2^5=32;N_{1=5}=2\cdot2^3=16;N=16-2=14`,
    'Scelto il primo lato, l’ultimo è fissato e i tre lanci interni sono liberi. Eliminiamo le due sequenze costanti. Restano meno della metà delle trentadue sequenze equiprobabili.|Once the first side is chosen the last is fixed and the three interior flips are free. Remove both constant sequences. Fewer than half the thirty-two equally likely sequences remain.|Fijada la primera cara, la última queda determinada y los tres lanzamientos intermedios son libres. Quitamos las dos secuencias constantes. Quedan menos de la mitad de las treinta y dos secuencias equiprobables.');

  parte('ordini','Scelte per stadi e permutazioni con vincoli|Choices in stages and restricted permutations|Elecciones por etapas y permutaciones restringidas',['principio-prodotto','permutazioni']);
  s(1,T`Un itinerario ha tre tratti con $a,b,c$ percorsi alternativi. Ogni scelta su un tratto è ammessa con tutte quelle sugli altri. Contare gli itinerari completi.|A journey has three stages with $a,b,c$ alternative routes. All choices are compatible across stages. Count the complete journeys.|Un viaje tiene tres etapas con $a,b,c$ rutas alternativas. Cualquier elección es compatible con todas las demás etapas. Contar los recorridos completos.`,
    '3 6 4;8 3 2;5 5 7;7 2 6;4 9 2;6 8 3',T`(a,b,c)=(@1,@2,@3)`,(a,b,c)=>a*b*c);
  s(2,T`Tra $m$ relatori distinti, $h$ indicati devono parlare consecutivamente in ordine libero. Contare le scalette lineari di tutti i relatori.|Among $m$ distinct speakers, $h$ specified ones must speak consecutively in any order. Count linear schedules of all speakers.|De $m$ ponentes distintos, $h$ determinados deben intervenir consecutivamente en cualquier orden. Contar los programas lineales de todos los ponentes.`,
    '5 3;7 3;8 4;6 2;9 5;10 3;6 3',T`m=@1,\quad h=@2`,(m,h)=>fact(m-h+1)*fact(h),
    T`m-h+1=6-3+1=4;4!=24,\quad3!=6;N=4!\cdot3!=24\cdot6`,
    'I tre relatori consecutivi formano un blocco. Lo ordiniamo insieme ai tre relatori rimanenti e poi ordiniamo il suo interno. Ciascuna scaletta determina un solo ordine esterno e uno interno.|Treat the consecutive speakers as a single block. Arrange it with the other three speakers, then order its members. Each schedule determines one external and one internal order.|Agrupamos los tres ponentes consecutivos en un bloque. Lo ordenamos con los otros tres y después ordenamos sus miembros. Cada programa determina un orden exterior y uno interior.');
  s(3,T`Si dispongono $m$ fotografie distinte in fila. Contare le file in cui due fotografie prefissate hanno esattamente $h$ altre fotografie fra loro.|Arrange $m$ distinct photos in a row. Count the rows in which two specified photos have exactly $h$ other photos between them.|Se colocan $m$ fotos distintas en fila. Contar las filas en que dos fotos determinadas tienen exactamente $h$ fotos entre ellas.`,
    '6 1;7 4;8 3;9 2;5 2;10 6;7 2',T`m=@1,\quad h=@2`,(m,h)=>2*(m-h-1)*fact(m-2),
    T`d=2+1=3;(1,4),(2,5),(3,6),(4,7);N=(7-3)\cdot2\cdot5!`,
    'La distanza tra le posizioni supera di uno il numero di foto intermedie. Ci sono quattro coppie di posti e due ordini per le foto fissate. I cinque posti liberi si riempiono in centoventi modi, senza ripetere file.|The position gap is one more than the number of intervening photos. Four pairs of slots and two orders are possible for the specified photos. Fill the five free slots in one hundred and twenty ways without duplicating rows.|La distancia entre posiciones supera en uno el número de fotos intermedias. Hay cuatro pares de lugares y dos órdenes para las fotos fijadas. Las cinco posiciones libres se cubren de ciento veinte formas sin repetir filas.');

  parte('ripetizioni','Simboli ripetuti e sequenze ordinate|Repeated symbols and ordered sequences|Símbolos repetidos y secuencias ordenadas',['permutazioni-ripetute','disposizioni']);
  s(1,T`Un segnale contiene $k$ simboli, ciascuno scelto fra $m$ simboli distinti con ripetizioni ammesse. Quanti segnali ordinati si possono inviare?|A signal contains $k$ symbols, each selected from $m$ distinct symbols with repetition allowed. How many ordered signals are possible?|Una señal contiene $k$ símbolos elegidos entre $m$ distintos con repetición permitida. ¿Cuántas señales ordenadas se pueden enviar?`,
    '3 4;4 5;2 7;5 3;6 2;4 8',T`k=@1,\quad m=@2`,(k,m)=>m**k);
  s(2,T`Si formano file di gettoni usando tutti gli $a$ rossi, $b$ verdi e $c$ blu. Gettoni dello stesso colore sono indistinguibili. Contare le file diverse.|Line up all $a$ red, $b$ green and $c$ blue tokens. Tokens of each colour are indistinguishable. Count the distinct rows.|Se forman filas usando las $a$ fichas rojas, $b$ verdes y $c$ azules. Las del mismo color son indistinguibles. Contar las filas distintas.`,
    '2 3 2;1 4 3;3 4 2;5 2 1;3 3 3;4 2 4;3 2 2',T`a=@1,\quad b=@2,\quad c=@3`,
    (a,b,c)=>fact(a+b+c)/(fact(a)*fact(b)*fact(c)),
    T`n=3+2+2=7;N=\dfrac{7!}{3!\,2!\,2!}=\dfrac{5040}{24};\binom73\binom42=35\cdot6`,
    'Se etichettiamo i gettoni, ogni fila di colori compare tante volte quanti sono gli scambi interni ai tre colori. Dividiamo per quel prodotto. Scegliendo prima i posti rossi e poi i verdi si ottiene lo stesso numero.|Labelling tokens counts each colour row once per permutation within the three colours. Divide by the product of those counts. Choosing red positions and then green ones gives the same answer.|Al etiquetar las fichas cada fila se cuenta una vez por cada permutación interna de los tres colores. Dividimos por ese producto. Elegir primero los lugares rojos y luego los verdes da el mismo resultado.');
  s(3,T`Una sequenza di lunghezza $k$ usa simboli di un alfabeto di $m$ elementi. Contare le sequenze con esattamente un simbolo ripetuto due volte e gli altri tutti distinti.|A sequence of length $k$ uses an alphabet of $m$ symbols. Count sequences with exactly one symbol occurring twice and all others distinct.|Una secuencia de longitud $k$ usa un alfabeto de $m$ símbolos. Contar las secuencias con exactamente un símbolo que aparece dos veces y los demás distintos.`,
    '3 5;4 4;5 6;6 5;4 7;7 6;5 4',T`k=@1,\quad m=@2`,
    (k,m)=>m*bin(k,2)*fact(m-1)/fact(m-k+1),
    T`m=4,\qquad \binom52=10;D_{3,3}=3\cdot2\cdot1=6;N=4\cdot10\cdot6`,
    'Scegliamo il simbolo doppio e i suoi due posti senza ordinarli. Riempiamo i tre posti rimanenti con i tre simboli diversi. Ogni sequenza individua il proprio simbolo doppio, quindi non ci sono sovrapposizioni.|Choose the repeated symbol and its two positions without ordering them. Fill the remaining three slots with the other three symbols. Each sequence identifies its own repeated symbol, so there is no overlap.|Elegimos el símbolo doble y sus dos posiciones sin ordenarlas. Llenamos los tres lugares libres con los otros tres símbolos. Cada secuencia determina su símbolo doble y no hay solapamientos.');

  parte('gruppi','Incarichi e gruppi senza ordine|Distinct roles and unordered groups|Cargos distintos y grupos sin orden',['disposizioni','combinazioni','principio-prodotto']);
  s(1,T`Fra $N$ candidati si assegnano $r$ incarichi distinti. Nessuno può ricevere due incarichi. Contare le assegnazioni.|Among $N$ candidates assign $r$ distinct roles with at most one role per person. Count assignments.|Entre $N$ candidatos se reparten $r$ cargos distintos, como máximo uno por persona. Contar las asignaciones.`,
    '8 3;9 4;10 2;7 5;6 3;12 4;9 3',T`N=@1,\quad r=@2`,
    (n,r)=>fact(n)/fact(n-r),T`D_{N,r}=\dfrac{N!}{(N-r)!};D_{9,3}=\dfrac{9!}{6!}=9\cdot8\cdot7`,
    'Per il primo ruolo sono disponibili nove persone. Dopo ogni scelta ne resta una in meno. Scegliendo prima un gruppo di tre e distribuendo poi i tre incarichi si ottiene lo stesso risultato.|Nine people are eligible for the first role. Each choice removes one. Choosing three people and then assigning the three roles gives the same answer.|Para el primer cargo hay nueve personas. Cada elección reduce en uno las disponibles. Elegir primero tres personas y luego repartir los cargos da el mismo resultado.');
  s(2,T`Fra $N$ volontari si seleziona un gruppo di $r$ senza incarichi. Due persone indicate devono entrambe partecipare oppure entrambe restare fuori. Contare i gruppi ammessi.|From $N$ volunteers choose a group of $r$ with no roles. Two specified people must both join or both stay out. Count admissible groups.|Entre $N$ voluntarios se elige un grupo de $r$ sin cargos. Dos personas indicadas deben participar juntas o quedar ambas fuera. Contar los grupos admisibles.`,
    '10 4;11 5;8 5;13 3;9 7;12 6',T`N=@1,\quad r=@2`,(n,r)=>bin(n-2,r-2)+bin(n-2,r));
  s(3,T`Un gruppo di $r$ persone senza incarichi si forma fra $a$ tecnici e $b$ progettisti, tutti distinti e con un solo profilo. Contare i gruppi con almeno due tecnici e almeno un progettista.|Select $r$ people with no roles from $a$ technicians and $b$ designers, all distinct with one profile each. Count groups with at least two technicians and one or more designers.|Un grupo de $r$ personas sin cargos se elige entre $a$ técnicos y $b$ diseñadores, todos distintos y con un único perfil. Contar los grupos con al menos dos técnicos y al menos un diseñador.`,
    '4 6 5;5 7 6;3 5 4;6 4 5;4 7 3;5 4 8;4 5 6',
    T`r=@1,\quad a=@2,\quad b=@3`,(r,a,b)=>serie(r-1).filter(j=>j>=2).reduce((s,j)=>s+bin(a,j)*bin(b,r-j),0),
    T`2\le j\le3;\quad N=\binom52\binom62+\binom53\binom61;N=10\cdot15+10\cdot6`,
    'Il numero di tecnici è due oppure tre. Fissato questo numero, i progettisti completano il gruppo. Sommiamo i due conteggi perché nessun gruppo appartiene a entrambi i casi. Il totale è inferiore ai trecentotrenta gruppi senza vincoli.|There are two or three technicians. Designers fill the remaining places. Add both counts because no group belongs to both cases. The result is below the three hundred and thirty unrestricted groups.|Hay dos o tres técnicos. Los diseñadores completan el grupo. Sumamos los recuentos porque ningún grupo pertenece a ambos casos. El resultado es inferior a los trescientos treinta grupos sin restricciones.');

  parte('estrazioni','Campioni senza reinserimento|Sampling without replacement|Muestras sin reemplazo',['estrazioni','combinazioni','complementare']);
  const prelievo=t=>t.split('|').map((x,j)=>['Fra $N$ carte distinte, $R$ sono rosse. Se ne estraggono $n$ uniformemente senza reinserimento. ','Among $N$ distinct cards, $R$ are red. Draw $n$ uniformly without replacement. ','De $N$ cartas distintas, $R$ son rojas. Se extraen $n$ uniformemente sin reemplazo. '][j]+x);
  s(1,prelievo('Trovare la probabilità di non estrarre carte rosse.|Find the probability of drawing no red cards.|Hallar la probabilidad de no extraer cartas rojas.'),
    '12 5 3;15 6 4;8 2 3;18 4 4;10 7 2;11 3 5',
    T`N=@1,\quad R=@2,\quad n=@3`,(N,R,n)=>fr(bin(N-R,n),bin(N,n)));
  s(2,prelievo('Trovare la probabilità che le carte rosse siano esattamente $k$.|Find the probability of exactly $k$ red cards.|Hallar la probabilidad de obtener exactamente $k$ cartas rojas.'),
    '10 4 5 2;11 6 3 1;13 8 4 3;15 5 6 2;9 6 5 4;12 5 3 2;14 6 4 2',
    T`N=@1,\quad R=@2,\quad n=@3,\quad k=@4`,
    (N,R,n,k)=>fr(bin(R,k)*bin(N-R,n-k),bin(N,n)),
    T`\binom{14}4=1001,\quad\binom62=15,\quad\binom82=28;P=\dfrac{\binom62\binom82}{\binom{14}4}=\dfrac{420}{1001}`,
    'Ogni insieme di quattro carte ha la stessa probabilità. Scegliamo due carte rosse e due fra le altre otto. Il prodotto conta ciascun campione favorevole una sola volta e resta inferiore al numero totale di campioni.|Every four-card set is equally likely. Choose two red cards and two among the other eight. The product counts each favourable sample once and stays below the total sample count.|Cada conjunto de cuatro cartas es equiprobable. Elegimos dos rojas y dos de las otras ocho. El producto cuenta cada muestra favorable una sola vez y es inferior al total.');
  s(3,prelievo('Calcolare la probabilità che compaiano almeno due carte rosse.|Find the probability of drawing at least two red cards.|Calcular la probabilidad de obtener al menos dos cartas rojas.'),
    '12 4 4;10 3 5;13 5 6;9 4 3;15 7 3;14 6 5;11 5 4',
    T`N=@1,\quad R=@2,\quad n=@3`,(N,R,n)=>fr(bin(N,n)-bin(N-R,n)-R*bin(N-R,n-1),bin(N,n)),
    T`\binom{11}4=330;\quad N_0=\binom64=15,\qquad N_1=\binom51\binom63=100;P(K\ge2)=1-\dfrac{15+100}{330}=\dfrac{215}{330}`,
    'I casi esclusi sono zero rosse e una sola rossa. Sono disgiunti, quindi sommiamo i conteggi e sottraiamo la loro quota da uno. Le scelte favorevoli con due, tre e quattro rosse sono rispettivamente centocinquanta, sessanta e cinque.|The excluded cases are zero red cards and exactly one. They are disjoint, so add their counts and subtract their proportion from one. The favourable choices with two, three and four red cards number one hundred and fifty, sixty and five respectively.|Se excluyen cero rojas y una sola roja. Son casos disjuntos, así que sumamos los recuentos y restamos su proporción de uno. Las elecciones favorables con dos, tres y cuatro rojas son respectivamente ciento cincuenta, sesenta y cinco.');
}
