export default function({parte,gruppo,es,guida}){
  const T=String.raw;
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const dec=x=>String(Number(x.toPrecision(12))).replace('.','{,}');
  function fr(a,b=1){
    const d=gcd(a,b);
    if(!b)throw Error('Denominatore nullo');
    return Math.abs(b)===d?String(a/b):(a*b<0?'-':'')+T`\dfrac{${Math.abs(a)/d}}{${Math.abs(b)/d}}`;
  }
  // Il settimo caso, dove presente, è riservato alla guida svolta.
  function s(l,testo,dati,modello,f,passi,nota){
    gruppo(testo);
    for(const [j,row] of dati.split(';').entries()){
      const v=row.trim().split(/\s+/).map(Number);
      const t=typeof modello==='function'?modello(...v):modello.replace(/@(\d)/g,(_,k)=>dec(v[k-1]));
      const r=f(...v);
      if(j<6)es(l,t,typeof r==='number'?dec(r):r);
      else guida(testo,[t,...passi.split(';'),typeof r==='number'?dec(r):r],nota);
    }
  }

  const fact=n=>n<2?1:n*fact(n-1);
  const D=(n,k)=>fact(n)/fact(n-k);
  const C=(n,k)=>k<0||k>n?0:D(n,k)/fact(k);

  parte('esiti','Esiti ed eventi|Outcomes and events|Resultados y sucesos',['esperimento-aleatorio','eventi','operazioni-eventi','probabilita-classica']);
  s(1,T`Si estrae uniformemente un numero intero da $1$ a $N$ inclusi. Trova la probabilità che sia un quadrato perfetto.|An integer from $1$ through $N$ is drawn uniformly. Find the probability of a perfect square.|Se extrae uniformemente un entero entre $1$ y $N$ incluidos. Halla la probabilidad de que sea un cuadrado perfecto.`,
    '31;42;57;80;99;121',
    T`\Omega=\{1,\ldots,@1\}`,n=>fr(Math.floor(Math.sqrt(n)),n));
  s(2,T`Due ruote indipendenti danno interi $X,Y$ uniformi da uno a $m$. Calcola la probabilità che la differenza in valore assoluto sia $d$.|Two independent wheels give uniform integers $X,Y$ from one through $m$. Find the probability that their absolute difference is $d$.|Dos ruletas independientes dan enteros uniformes $X,Y$ de uno a $m$. Halla la probabilidad de que la diferencia en valor absoluto sea $d$.`,
    '7 2;8 5;6 3;9 4;10 1;5 0;8 3',
    T`m=@1,\qquad d=@2,\qquad \lvert X-Y\rvert=d`,(m,d)=>fr(d===0?m:2*(m-d),m*m),
    T`\#\Omega=8^2=64;(1,4),(2,5),(3,6),(4,7),(5,8);P=\dfrac{5+5}{64}`,
    T`Elenca le coppie in cui il secondo valore supera il primo di tre. Scambiando le coordinate trovi altre cinque coppie. Non ci sono sovrapposizioni perché la differenza richiesta è positiva. Il risultato è minore di $\dfrac14$, come conferma il conteggio.|List pairs in which the second value exceeds the first by three. Swapping coordinates gives five more pairs. There is no overlap since the requested difference is positive. The count confirms a probability below $\dfrac14$.|Enumera los pares en los que el segundo supera al primero en tres. Intercambia las coordenadas para obtener cinco pares más. No hay solapamiento porque la diferencia requerida es positiva. El recuento confirma una probabilidad menor que $\dfrac14$.`);
  s(3,T`Si sceglie uniformemente una sequenza di $n$ simboli binari. Qual è la probabilità che si legga allo stesso modo nei due versi?|Choose a binary string of length $n$ uniformly. What is the probability that it reads the same in both directions?|Se elige uniformemente una secuencia binaria de longitud $n$. ¿Cuál es la probabilidad de que se lea igual en ambos sentidos?`,
    '5;6;8;9;10;12;7',
    T`n=@1,\qquad \Omega=\{0,1\}^n`,n=>fr(1,2**Math.floor(n/2)),
    T`(a,b,c,d,c,b,a);\#\Omega=2^7=128;\quad P=\dfrac{2^4}{2^7}`,
    T`Scegli liberamente i primi tre simboli e quello centrale. Gli altri sono obbligati dalla simmetria. Come controllo ci sono tre coppie da far coincidere e ciascuna dimezza il numero delle possibilità.|Choose the first three symbols and the middle one freely. Symmetry determines the others. As a check there are three pairs to match, each halving the number of possibilities.|Elige libremente los tres primeros símbolos y el central. La simetría fija los demás. Como control hay tres parejas que deben coincidir y cada una reduce las posibilidades a la mitad.`);

  parte('modelli','Frequenze e probabilità assegnate|Frequencies and assigned probabilities|Frecuencias y probabilidades asignadas',['probabilita-frequentista','probabilita-soggettiva','assiomi-probabilita','evento-contrario','proprieta-probabilita']);
  s(1,T`In due sessioni si registrano $a$ arrivi in ritardo su $n$ e $b$ su $m$. Stima con la frequenza complessiva la probabilità di un arrivo senza ritardo.|In two sessions there are $a$ late arrivals out of $n$ and $b$ out of $m$. Estimate the probability of arriving without delay using the combined frequency.|En dos sesiones se registran $a$ llegadas tardías de $n$ y $b$ de $m$. Estima la probabilidad de llegar sin retraso con la frecuencia conjunta.`,
    '4 21 3 19;5 24 2 16;7 35 6 25;3 40 4 25;8 25 6 30;9 40 4 20',
    T`a=@1,\quad n=@2,\quad b=@3,\quad m=@4`,(a,n,b,m)=>fr(n+m-a-b,n+m));
  s(2,T`Un giocatore valuta equo pagare $c$ gettoni per riceverne $V$ se si verifica $A$ e zero altrimenti. Secondo il modello soggettivo lineare, quale probabilità assegna all’evento contrario?|A player considers it fair to pay $c$ tokens to receive $V$ if $A$ occurs and zero otherwise. Under the linear subjective model, what probability does the player assign to the complementary event?|Un jugador considera justo pagar $c$ fichas para recibir $V$ si ocurre $A$ y cero en caso contrario. En el modelo subjetivo lineal, ¿qué probabilidad asigna al suceso contrario?`,
    '9 15;7 28;16 40;13 20;18 24;5 16;14 35',
    T`c=@1,\qquad V=@2`,(c,v)=>fr(v-c,v),
    T`35P(A)=14;\quad P(A)=\dfrac{14}{35}=\dfrac25;P(\overline A)=1-\dfrac25`,
    T`Il prezzo equo uguaglia la vincita media valutata dal giocatore. Per il contrario sottrai da uno. La verifica è che i due prezzi complementari siano $14$ e $21$, con somma pari al premio certo.|The fair price equals the player’s expected payout. Subtract from one for the complement. The two complementary prices are $14$ and $21$, adding up to the certain prize.|El precio justo iguala el premio medio estimado por el jugador. Para el contrario resta de uno. Los precios complementarios son $14$ y $21$ y su suma coincide con el premio seguro.`);
  s(3,T`In uno spazio con $m$ esiti numerati da uno, la probabilità dell’esito $j$ è $cj$. Trova la costante $c$ e la probabilità che il numero superi $h$.|In a space with $m$ outcomes numbered from one, outcome $j$ has probability $cj$. Find the constant $c$ and the probability of a number above $h$.|En un espacio con $m$ resultados numerados desde uno, el resultado $j$ tiene probabilidad $cj$. Halla la constante $c$ y la probabilidad de obtener un número superior a $h$.`,
    '6 4;7 2;8 5;10 7;12 9;9 3;8 6',
    T`m=@1,\quad h=@2,\quad P(\{j\})=cj`,
    (m,h)=>T`c=${fr(2,m*(m+1))},\quad P=${fr(m*(m+1)-h*(h+1),m*(m+1))}`,
    T`1=c(1+2+\dots+8)=36c;c=\dfrac1{36};P(\{7,8\})=\dfrac{7+8}{36}`,
    T`Imponi che la somma delle probabilità sia uno. Somma i pesi degli esiti oltre sei. Il complementare ha peso $1+2+\dots+6=21$ e $21+15=36$.|Require the probabilities to sum to one. Add the weights above six. The complement has weight $1+2+\dots+6=21$ and $21+15=36$.|Exige que las probabilidades sumen uno. Suma los pesos de los resultados superiores a seis. El complementario tiene peso $1+2+\dots+6=21$ y $21+15=36$.`);

  parte('unioni','Unioni e sovrapposizioni|Unions and overlaps|Uniones y solapamientos',['eventi-incompatibili','somma-incompatibili','teorema-somma','somma-tre-eventi']);
  s(1,T`Un’estrazione dà un solo colore. Rosso, verde e giallo hanno le probabilità indicate. Trova la probabilità di un altro colore.|One draw gives a single colour. Red, green and yellow have the indicated probabilities. Find the probability of any other colour.|Una extracción da un solo color. Rojo, verde y amarillo tienen las probabilidades indicadas. Halla la probabilidad de obtener otro color.`,
    '25 14 31;34 26 18;10 40 50;23 29 32;16 18 27;26 36 21',
    T`P(R)=@1\,\%,\quad P(V)=@2\,\%,\quad P(G)=@3\,\%`,(a,b,c)=>fr(100-a-b-c,100));
  s(2,T`Trova la probabilità che accada esattamente uno fra $A$ e $B$. I dati sono percentuali.|Find the probability that exactly one of $A$ and $B$ occurs. Data are percentages.|Halla la probabilidad de que ocurra exactamente uno de $A$ y $B$. Los datos son porcentajes.`,
    '54 47 21;42 33 12;28 64 18;60 42 17;75 35 20;41 48 0;63 37 19',
    T`P(A)=@1\,\%,\quad P(B)=@2\,\%,\quad P(A\cap B)=@3\,\%`,
    (a,b,c)=>fr(a+b-2*c,100),
    T`P(A\cap\overline B)=(63-19)\,\%=44\,\%;P(B\cap\overline A)=(37-19)\,\%=18\,\%;P=(44+18)\,\%`,
    T`Togli l’intersezione da ciascun evento e somma le due parti incompatibili. Verifica che la probabilità ottenuta più quella dell’intersezione dia quella dell’unione, $62\,\%+19\,\%=81\,\%$.|Remove the overlap from each event and add the two disjoint parts. Check that the result plus the overlap gives the union probability, $62\,\%+19\,\%=81\,\%$.|Quita la intersección de cada suceso y suma las dos partes incompatibles. Comprueba que el resultado más la intersección da la unión, $62\,\%+19\,\%=81\,\%$.`);
  s(3,T`Tre eventi hanno ciascuno probabilità $p$. Ogni intersezione a due ha probabilità $u$ e quella tripla probabilità $t$. Trova la probabilità che non ne avvenga nessuno.|Three events each have probability $p$. Each pairwise intersection has probability $u$ and the triple intersection has probability $t$. Find the probability that none occurs.|Tres sucesos tienen cada uno probabilidad $p$. Cada intersección por pares tiene probabilidad $u$ y la triple tiene probabilidad $t$. Halla la probabilidad de que no ocurra ninguno.`,
    '25 8 2;37 15 7;31 11 4;42 21 9;19 7 3;52 30 18;35 12 6',
    T`p=@1\,\%,\qquad u=@2\,\%,\qquad t=@3\,\%`,
    (p,u,t)=>fr(100-3*p+3*u-t,100),
    T`P(A\cup B\cup C)=3p-3u+t;(3\cdot35-3\cdot12+6)\,\%=75\,\%;P=1-\dfrac{75}{100}`,
    T`Le tre sottrazioni eliminano anche l’intersezione tripla, da aggiungere una volta. Completa a uno. Per controllo le parti esclusive valgono ciascuna $17\,\%$ e le parti di due soli eventi $6\,\%$ ciascuna. Con la parte tripla si arriva al $75\,\%$.|Subtracting the three pairwise overlaps also removes the triple overlap, so add it once. Take the complement. Each single-only region is $17\,\%$ and each pair-only region $6\,\%$. With the triple overlap this gives $75\,\%$.|Las tres restas eliminan también la intersección triple, que debes sumar una vez. Toma el complementario. Cada región exclusiva vale $17\,\%$ y cada región de solo dos sucesos $6\,\%$. Con la parte triple se llega al $75\,\%$.`);


  parte('condizione','Cambiare lo spazio di riferimento|Changing the reference space|Cambio del espacio de referencia',['probabilita-condizionata','condizionata-equiprobabili','teorema-prodotto']);
  s(1,T`Si estrae uniformemente un intero da uno a $N$. Sapendo che è pari, qual è la probabilità che sia multiplo di $d$?|Draw an integer uniformly from one to $N$. Given that it is even, what is the probability that it is a multiple of $d$?|Se extrae uniformemente un entero de uno a $N$. Sabiendo que es par, ¿qué probabilidad hay de que sea múltiplo de $d$?`,
    '35 3;51 4;46 5;59 6;63 7;77 8',
    T`N=@1,\qquad d=@2`,(n,d)=>fr(Math.floor(n/(d%2?2*d:d)),Math.floor(n/2)));
  s(2,T`Sono note la probabilità dell’unione e quelle dei due eventi. Calcola $P(\overline A\mid B)$.|The union probability and both event probabilities are known. Find $P(\overline A\mid B)$.|Se conocen las probabilidades de la unión y de ambos sucesos. Calcula $P(\overline A\mid B)$.`,
    '40 35 60;58 30 68;48 26 61;60 42 88;39 56 74;30 55 85;45 40 75',
    T`P(A)=@1\,\%,\quad P(B)=@2\,\%,\quad P(A\cup B)=@3\,\%`,
    (a,b,u)=>fr(u-a,b),
    T`P(\overline A\cap B)=P(A\cup B)-P(A);P(\overline A\cap B)=(75-45)\,\%=30\,\%;P(\overline A\mid B)=\dfrac{30}{40}`,
    T`Dell’unione tieni solo la parte esterna al primo evento. Dividi per la probabilità dell’evento noto. L’intersezione vale $10\,\%$ e occupa il quarto rimanente del gruppo di riferimento.|Keep only the part of the union outside the first event. Divide by the probability of the given event. The overlap is $10\,\%$ and accounts for the remaining quarter of the reference group.|Conserva solo la parte de la unión exterior al primer suceso. Divide por la probabilidad del suceso conocido. La intersección vale $10\,\%$ y ocupa el cuarto restante del grupo de referencia.`);
  s(3,T`Un concorrente supera il turno iniziale con probabilità $p$. Fra chi lo supera la probabilità di vincere la finale è $q$. Solo chi supera il turno accede alla finale. Sapendo che non ha vinto, qual è la probabilità che vi sia arrivato?|A contestant passes the first round with probability $p$. Among those who pass, the probability of winning the final is $q$. Only those who pass enter the final. Given that the contestant did not win, what is the probability of having reached the final?|Un concursante supera la primera ronda con probabilidad $p$. Entre quienes pasan, la probabilidad de ganar la final es $q$. Solo quienes pasan acceden a la final. Sabiendo que no ganó, ¿cuál es la probabilidad de haber llegado a la final?`,
    '45 20;75 40;55 60;80 25;50 30;60 75;70 40',
    T`p=@1\,\%,\qquad q=@2\,\%`,(p,q)=>fr(p*(100-q),10000-p*q),
    T`P(V)=0{,}7\cdot0{,}4=0{,}28,\quad P(\overline V)=0{,}72;P(F\cap\overline V)=0{,}7\cdot0{,}6=0{,}42;P(F\mid\overline V)=\dfrac{42}{72}`,
    T`Indica con $F$ la finale e con $V$ la vittoria. Moltiplica lungo il ramo dei finalisti sconfitti, poi dividi per tutti i casi senza vittoria. Il denominatore include anche gli eliminati, $42+30=72$ su cento.|Let $F$ denote reaching the final and $V$ winning. Multiply along the losing finalist branch, then divide by the probability of not winning. The denominator also includes first-round losses, $42+30=72$ per hundred.|Llama $F$ a llegar a la final y $V$ a ganar. Multiplica en la rama de finalistas derrotados y divide por la probabilidad de no ganar. El denominador también incluye los eliminados, $42+30=72$ de cada cien.`);

  parte('indipendenza','Indipendenza e contrari|Independence and complements|Independencia y complementarios',['eventi-indipendenti','prove-indipendenti','indipendenza-contrari']);
  s(1,T`Gli eventi $A,B$ sono indipendenti. Calcola la probabilità che non ne avvenga nessuno.|Events $A,B$ are independent. Find the probability that neither occurs.|Los sucesos $A,B$ son independientes. Halla la probabilidad de que no ocurra ninguno.`,
    '15 32;36 50;55 78;42 35;90 12;28 25',
    T`P(A)=@1\,\%,\qquad P(B)=@2\,\%`,(p,q)=>fr((100-p)*(100-q),10000));
  s(2,T`In $N$ esiti equiprobabili, $a$ appartengono ad $A$, $b$ a $B$ e $c$ a entrambi. Stabilisci se gli eventi sono indipendenti.|Of $N$ equally likely outcomes, $a$ belong to $A$, $b$ to $B$ and $c$ to both. Determine if the events are independent.|Entre $N$ resultados equiprobables, $a$ pertenecen a $A$, $b$ a $B$ y $c$ a ambos. Decide si los sucesos son independientes.`,
    '32 12 16 6;50 18 20 9;45 15 24 8;36 12 9 0;25 15 10 6;28 21 12 8;40 16 15 7',
    T`N=@1,\quad a=@2,\quad b=@3,\quad c=@4`,
    (n,a,b,c)=>(n*c===a*b?'indipendenti|independent|independientes':'dipendenti|dependent|dependientes').split('|').map(z=>T`\text{${z}}`),
    T`P(A\cap B)=\dfrac7{40};P(A)P(B)=\dfrac{16}{40}\cdot\dfrac{15}{40}=\dfrac6{40};\dfrac7{40}\ne\dfrac6{40}`,
    T`Il prodotto delle probabilità dovrebbe coincidere con quella dell’intersezione. Qui c’è un esito comune in più rispetto ai sei richiesti. Anche $P(B\mid A)=\dfrac7{16}$ differisce da $P(B)=\dfrac38$.|The product of probabilities would have to equal the intersection probability. There is one extra shared outcome beyond the six required. Also $P(B\mid A)=\dfrac7{16}$ differs from $P(B)=\dfrac38$.|El producto de probabilidades debería coincidir con la probabilidad de la intersección. Hay un resultado común más que los seis necesarios. También $P(B\mid A)=\dfrac7{16}$ difiere de $P(B)=\dfrac38$.`);
  s(3,T`Tre sensori indipendenti inviano un segnale con le probabilità indicate. Qual è la probabilità che almeno due inviino il segnale?|Three independent sensors transmit with the probabilities shown. What is the probability that at least two transmit?|Tres sensores independientes emiten una señal con las probabilidades dadas. ¿Cuál es la probabilidad de que al menos dos emitan?`,
    '70 60 80;50 30 70;65 40 50;90 50 80;20 50 25;35 60 40;50 80 30',
    T`p_1=@1\,\%,\quad p_2=@2\,\%,\quad p_3=@3\,\%`,
    (a,b,c)=>fr(100*(a*b+a*c+b*c)-2*a*b*c,1e6),
    T`P(110)=0{,}5\cdot0{,}8\cdot0{,}7=0{,}28;P(101)=0{,}03,\quad P(011)=0{,}12,\quad P(111)=0{,}12;P=0{,}28+0{,}03+0{,}12+0{,}12`,
    T`Uno indica segnale e zero silenzio. Moltiplica le probabilità di ogni configurazione e somma i casi incompatibili. Condizionando sul primo sensore si ritrova $0{,}5\cdot0{,}86+0{,}5\cdot0{,}24=0{,}55$.|One means transmission and zero silence. Multiply probabilities within each configuration and add disjoint cases. Conditioning on the first sensor confirms $0{,}5\cdot0{,}86+0{,}5\cdot0{,}24=0{,}55$.|Uno indica señal y cero silencio. Multiplica dentro de cada configuración y suma los casos incompatibles. Al condicionar por el primer sensor se obtiene $0{,}5\cdot0{,}86+0{,}5\cdot0{,}24=0{,}55$.`);

  parte('campioni','Campioni e reimmissione|Sampling and replacement|Muestras y reemplazo',['estrazioni-senza-reimmissione','estrazioni-con-reimmissione','probabilita-classica']);
  s(1,T`Si estrae una tessera per tre volte con reimmissione, scegliendo ogni volta in modo indipendente e uniforme fra $m$ tessere numerate. Trova la probabilità di tre numeri distinti.|Draw a tile three times with replacement, each time independently and uniformly from $m$ numbered tiles. Find the probability of three distinct numbers.|Se extrae una ficha tres veces con reemplazo, cada vez de forma independiente y uniforme entre $m$ fichas numeradas. Halla la probabilidad de tres números distintos.`,
    '4;7;9;10;12;15',
    T`m=@1,\qquad n=3`,m=>fr((m-1)*(m-2),m*m));
  s(2,T`Fra $r$ libri rossi e $b$ blu, tutti distinti, si scelgono uniformemente quattro libri senza ripetizioni. Qual è la probabilità di averne due per colore?|From $r$ red and $b$ blue books, all distinct, choose four uniformly without replacement. What is the probability of two of each colour?|Entre $r$ libros rojos y $b$ azules, todos distintos, se eligen cuatro uniformemente sin reemplazo. ¿Cuál es la probabilidad de obtener dos de cada color?`,
    '4 7;5 9;6 6;3 8;7 9;8 5;6 4',
    T`r=@1,\quad b=@2,\quad n=4`,(r,b)=>fr(C(r,2)*C(b,2),C(r+b,4)),
    T`\dbinom{10}4=210;\dbinom62\dbinom42=15\cdot6=90;P=\dfrac{90}{210}`,
    T`Conta i gruppi di quattro senza ordine. Per quelli favorevoli scegli separatamente due rossi e due blu. Controlla contando i sei ordini dei colori, ciascuno con probabilità $\dfrac{6\cdot5\cdot4\cdot3}{10\cdot9\cdot8\cdot7}$.|Count unordered groups of four. For favourable groups choose two red and two blue separately. Check by counting six colour orders, each with probability $\dfrac{6\cdot5\cdot4\cdot3}{10\cdot9\cdot8\cdot7}$.|Cuenta grupos de cuatro sin orden. Para los favorables elige dos rojos y dos azules por separado. Comprueba con los seis órdenes de colores, cada uno de probabilidad $\dfrac{6\cdot5\cdot4\cdot3}{10\cdot9\cdot8\cdot7}$.`);
  s(3,T`Un mazzo di $N$ carte ha $h$ carte speciali. In un ordine casuale uniforme, qual è la probabilità che la prima carta speciale compaia esattamente al posto $k$?|A deck of $N$ cards includes $h$ special cards. In a uniformly random ordering, what is the probability that the first special card appears exactly at position $k$?|Una baraja de $N$ cartas contiene $h$ especiales. En un orden aleatorio uniforme, ¿cuál es la probabilidad de que la primera especial aparezca justo en el puesto $k$?`,
    '10 3 4;14 5 3;12 6 2;9 4 5;8 3 7;15 4 6;12 4 3',
    T`N=@1,\quad h=@2,\quad k=@3`,(n,h,k)=>fr(C(n-k,h-1),C(n,h)),
    T`\#\Omega=\dbinom{12}4=495;\quad\dbinom{12-3}{4-1}=\dbinom93=84;P=\dfrac{84}{495}`,
    T`Scegli le posizioni delle carte speciali. La terza è obbligata e le rimanenti devono stare dopo. Come controllo, servono due carte ordinarie e poi una speciale, con probabilità $\dfrac8{12}\cdot\dfrac7{11}\cdot\dfrac4{10}$.|Choose the special card positions. Position three is fixed and the rest must follow it. Check with two ordinary cards followed by a special one, of probability $\dfrac8{12}\cdot\dfrac7{11}\cdot\dfrac4{10}$.|Elige las posiciones de las cartas especiales. La tercera es obligatoria y las demás deben ir después. Comprueba con dos cartas ordinarias y luego una especial, de probabilidad $\dfrac8{12}\cdot\dfrac7{11}\cdot\dfrac4{10}$.`);


  parte('cause','Probabilità totale e Bayes|Total probability and Bayes’ theorem|Probabilidad total y teorema de Bayes',['partizione','probabilita-totale','teorema-bayes']);
  s(1,T`Si sceglie in modo uniforme una delle tre sale di un cinema, poi uno spettatore uniforme nella sala scelta. Le quote di abbonati sono $p,q,r$. Trova la probabilità di scegliere un abbonato.|Choose one of three cinema screens uniformly and then one viewer uniformly in that room. The shares of pass holders are $p,q,r$. Find the probability of choosing a pass holder.|Se elige uniformemente una de tres salas de cine y luego un espectador uniforme de la sala elegida. Las proporciones de abonados son $p,q,r$. Halla la probabilidad de elegir a un abonado.`,
    '30 45 60;15 50 25;25 38 12;40 70 34;32 55 66;72 46 20',
    T`p=@1\,\%,\qquad q=@2\,\%,\qquad r=@3\,\%`,(p,q,r)=>fr(p+q+r,300));
  s(2,T`Il bus segue la linea $A$ con probabilità $p$, altrimenti segue $B$. Le probabilità di ritardo sono rispettivamente $u,v$. Sapendo che è puntuale o in anticipo, trova la probabilità che abbia seguito $A$.|The bus uses route $A$ with probability $p$ and otherwise $B$. Delay probabilities are $u,v$ respectively. Given it arrived on time or early, find the probability it used $A$.|El autobús sigue la línea $A$ con probabilidad $p$ y en otro caso la $B$. Las probabilidades de retraso son $u,v$ respectivamente. Sabiendo que llegó puntual o antes, halla la probabilidad de que siguiera la línea $A$.`,
    '40 10 30;60 25 20;20 50 10;75 40 60;55 10 35;70 50 25;30 20 40',
    T`p=@1\,\%,\qquad u=@2\,\%,\qquad v=@3\,\%`,(p,u,v)=>fr(p*(100-u),p*(100-u)+(100-p)*(100-v)),
    T`P(A\cap\overline R)=0{,}3\cdot0{,}8=0{,}24;P(B\cap\overline R)=0{,}7\cdot0{,}6=0{,}42;P(A\mid\overline R)=\dfrac{24}{24+42}`,
    T`Indica il ritardo con $R$. Per ogni linea usa la probabilità complementare e moltiplica per la quota di viaggi. Dividi il contributo della prima per il totale senza ritardi. La probabilità sale oltre il $30\,\%$ perché la prima linea è più puntuale.|Let $R$ be a delay. Use the complementary probability for each route and multiply by the trip share. Divide the first contribution by the total without delays. The probability rises above $30\,\%$ because the first route is more punctual.|Indica el retraso con $R$. Usa la probabilidad complementaria de cada línea y multiplica por la proporción de viajes. Divide la primera contribución por el total sin retrasos. La probabilidad sube del $30\,\%$ porque la primera línea es más puntual.`);
  s(3,T`Si sceglie a caso una delle due scatole equiprobabili e si estraggono due sfere uniformemente senza reimmissione. Ciascuna contiene $N$ sfere, di cui $a$ dorate nella prima e $b$ nella seconda. Sapendo che una sola è dorata, qual è la probabilità di aver scelto la prima scatola?|Choose one of two equally likely boxes and draw two balls uniformly without replacement. Each has $N$ balls, with $a$ gold in the first and $b$ in the second. Given exactly one gold ball was drawn, what is the probability of choosing the first box?|Se elige una de dos cajas equiprobables y se extraen dos bolas uniformemente sin reemplazo. Cada una tiene $N$ bolas, con $a$ doradas en la primera y $b$ en la segunda. Sabiendo que salió solo una dorada, ¿cuál es la probabilidad de haber elegido la primera caja?`,
    '8 3 6;10 2 5;12 1 4;9 4 5;15 5 9;7 2 3;10 3 6',
    T`N=@1,\quad a=@2,\quad b=@3`,(n,a,b)=>fr(a*(n-a),a*(n-a)+b*(n-b)),
    T`P(E\mid A)=\dfrac{3\cdot7}{45},\qquad P(E\mid B)=\dfrac{6\cdot4}{45};P(E)=\dfrac{21+24}{90};P(A\mid E)=\dfrac{21}{90}\cdot\dfrac{90}{45}`,
    T`Sia $E$ l’estrazione di una dorata e una non dorata. Fra le quarantacinque coppie di ogni scatola conti quelle miste. I pesi delle scatole sono uguali, quindi basta confrontare i due conteggi. Il primo è minore, in accordo con una risposta sotto la metà.|Let $E$ denote drawing one gold and one nongold ball. Count mixed pairs among the forty-five pairs per box. The boxes have equal weights, so compare the two counts. The first is smaller, consistent with an answer below one half.|Sea $E$ extraer una dorada y otra no dorada. Cuenta los pares mixtos entre los cuarenta y cinco de cada caja. Los pesos de las cajas son iguales y basta comparar ambos recuentos. El primero es menor, de acuerdo con una respuesta inferior a la mitad.`);

  parte('ripetute','Prove ripetute di Bernoulli|Repeated Bernoulli trials|Ensayos repetidos de Bernoulli',['schema-bernoulli','bernoulli-almeno-uno','prove-indipendenti']);
  s(1,T`In $n$ lanci indipendenti di una moneta equilibrata trova la probabilità di esattamente $k$ teste.|In $n$ independent tosses of a fair coin find the probability of exactly $k$ heads.|En $n$ lanzamientos independientes de una moneda equilibrada halla la probabilidad de obtener exactamente $k$ caras.`,
    '7 2;8 3;9 5;10 4;11 6;12 2',
    T`n=@1,\quad k=@2,\quad p=\dfrac12`,(n,k)=>fr(C(n,k),2**n));
  s(2,T`Una prova ha probabilità di successo $p$ e viene ripetuta indipendentemente $n$ volte. Trova la probabilità di almeno due successi.|A trial has success probability $p$ and is repeated independently $n$ times. Find the probability of at least two successes.|Una prueba tiene probabilidad de éxito $p$ y se repite independientemente $n$ veces. Halla la probabilidad de al menos dos éxitos.`,
    '3 4;4 5;7 5;6 3;4 2;5 4;4 3',
    T`p=\dfrac1{@2},\qquad n=@1`,(n,d)=>fr(d**n-(d-1)**n-n*(d-1)**(n-1),d**n),
    T`P(0)=\left(\dfrac23\right)^4=\dfrac{16}{81};P(1)=4\cdot\dfrac13\cdot\left(\dfrac23\right)^3=\dfrac{32}{81};1-\dfrac{16+32}{81}`,
    T`Togli da uno i casi di zero e di un solo successo. Per un successo ci sono quattro posizioni possibili. Come verifica, i casi con due, tre e quattro successi hanno numeratori $24,8,1$ sul denominatore comune ottantuno.|Subtract the probabilities of zero and one success from one. There are four positions for a single success. As a check the cases with two, three and four successes have numerators $24,8,1$ over the common denominator eighty-one.|Resta de uno las probabilidades de cero y un éxito. Para un solo éxito hay cuatro posiciones. Como control, los casos de dos, tres y cuatro éxitos tienen numeradores $24,8,1$ sobre el denominador común ochenta y uno.`);
  s(3,T`Nelle $n$ prove indipendenti il successo ha probabilità $p$. Se $X$ conta i successi e se ne è avuto almeno uno, trova la probabilità che il successo sia stato uno solo.|In $n$ independent trials the success probability is $p$. If $X$ counts successes and there was at least one, find the probability of exactly one.|En $n$ pruebas independientes la probabilidad de éxito es $p$. Si $X$ cuenta los éxitos y hubo al menos uno, halla la probabilidad de que hubiese uno solo.`,
    '5 3;6 2;3 5;7 2;4 4;6 5;3 3',
    T`n=@1,\qquad p=\dfrac1{@2},\qquad X\ge1`,
    (n,d)=>fr(n*(d-1)**(n-1),d**n-(d-1)**n),
    T`P(X=1)=3\cdot\dfrac13\cdot\left(\dfrac23\right)^2=\dfrac{12}{27};P(X\ge1)=1-\left(\dfrac23\right)^3=\dfrac{19}{27};P(X=1\mid X\ge1)=\dfrac{12}{27}\cdot\dfrac{27}{19}`,
    T`Il numero di successi è $X$. L’evento di un solo successo è già contenuto nell’evento noto. Dividi quindi le probabilità. Per controllo, i casi di due e tre successi hanno probabilità totale $\dfrac7{27}$ e completano il denominatore.|The success count is $X$. Exactly one success already implies the given event. Divide the probabilities. As a check, two and three successes have total probability $\dfrac7{27}$ and complete the denominator.|El número de éxitos es $X$. Un solo éxito ya implica el suceso conocido. Divide las probabilidades. Como control, dos y tres éxitos tienen probabilidad total $\dfrac7{27}$ y completan el denominador.`);
}
