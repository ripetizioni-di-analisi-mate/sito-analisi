export default function({parte,gruppo,es,guida}){
  const T=String.raw;
  const dec=x=>String(Number(x.toPrecision(12))).replace('.','{,}');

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

  parte('casi','Scelte in più fasi e casi sovrapposti|Successive choices and overlapping cases|Elecciones sucesivas y casos solapados',['principio-fondamentale','diagramma-albero','principio-somma','insiemi-non-disgiunti']);
  s(1,T`Per un laboratorio si sceglie una sede e un turno. Le $a$ sedi al mare offrono $m$ turni ciascuna e le $b$ sedi in montagna ne offrono $p$ ciascuna. Quante scelte ci sono?|For a workshop choose one site and one time slot. Each of the $a$ seaside sites offers $m$ slots and each of the $b$ mountain sites offers $p$. How many choices are there?|Para un taller se elige una sede y un turno. Cada una de las $a$ sedes de costa ofrece $m$ turnos y cada una de las $b$ sedes de montaña ofrece $p$. ¿Cuántas opciones hay?`,
    '4 3 2 5;6 2 3 4;2 7 3 5;3 4 5 6;7 2 4 3;3 6 2 4',
    T`a=@1,\quad m=@2,\quad b=@3,\quad p=@4`,(a,m,b,p)=>a*m+b*p);
  s(2,T`Ci sono $a$ percorsi per arrivare al rifugio e $b$ per tornare. Esattamente $c$ si possono usare in entrambi i sensi. Quanti viaggi di andata e ritorno usano due percorsi diversi?|There are $a$ routes to the lodge and $b$ back. Exactly $c$ work both ways. How many round trips use two different routes?|Hay $a$ rutas de ida al refugio y $b$ de vuelta. Exactamente $c$ sirven en ambos sentidos. ¿Cuántos viajes de ida y vuelta usan dos rutas distintas?`,
    '7 5 3;9 4 2;6 6 6;5 8 4;8 7 1;4 9 0;6 5 2',
    T`a=@1,\quad b=@2,\quad c=@3`,(a,b,c)=>a*b-c,
    T`6\cdot5=30;\#\{(r,r)\}=2;30-2`,
    T`Conta tutte le coppie ordinate. Ogni percorso comune dà una sola coppia vietata. Come verifica, quattro andate lasciano cinque ritorni e due ne lasciano quattro, quindi $4\cdot5+2\cdot4=28$.|Count all ordered pairs. Each shared route gives one forbidden pair. As a check, four outward routes allow five returns and two allow four, so $4\cdot5+2\cdot4=28$.|Cuenta todos los pares ordenados. Cada ruta común da un solo par prohibido. Como control, cuatro idas permiten cinco vueltas y dos permiten cuatro, luego $4\cdot5+2\cdot4=28$.`);
  s(3,T`I biglietti da uno a $N$ sono numerati consecutivamente. Quanti numeri sono multipli di uno solo fra $a$ e $b$?|Tickets are numbered consecutively from one through $N$. How many numbers are multiples of exactly one of $a$ and $b$?|Los billetes se numeran del uno al $N$. ¿Cuántos números son múltiplos de exactamente uno de los valores $a$ y $b$?`,
    '90 4 6;115 5 8;132 6 9;145 4 12;81 3 7;104 8 10;98 6 8',
    T`N=@1,\quad a=@2,\quad b=@3`,
    (n,a,b)=>Array.from({length:n},(_,i)=>i+1).filter(k=>(k%a===0)!==(k%b===0)).length,
    T`\left\lfloor\dfrac{98}6\right\rfloor=16,\quad \left\lfloor\dfrac{98}8\right\rfloor=12;24,48,72,96;\quad16+12-2\cdot4`,
    T`Conta i multipli usando i quozienti interi. I multipli comuni di ventiquattro entrano due volte ma devono essere esclusi del tutto. Restano dodici multipli soltanto di sei e otto soltanto di otto.|Count multiples using whole-number quotients. The common multiples of twenty-four are counted twice and must be excluded entirely. Twelve are multiples of six alone and eight of eight alone.|Cuenta los múltiplos con los cocientes enteros. Los múltiplos comunes de veinticuatro entran dos veces y deben excluirse por completo. Quedan doce múltiplos solo de seis y ocho solo de ocho.`);

  parte('incarichi','Disposizioni senza ripetizione|Ordered selections without repetition|Variaciones sin repetición',['disposizioni-semplici','numero-disposizioni-semplici','disposizioni-fattoriali']);
  s(1,T`Fra $n$ musicisti distinti si assegnano $k$ assoli diversi, al massimo uno a persona. Quante assegnazioni sono possibili?|Among $n$ distinct musicians assign $k$ different solos, at most one per person. How many assignments are possible?|Entre $n$ músicos distintos se asignan $k$ solos diferentes, como máximo uno por persona. ¿Cuántas asignaciones hay?`,
    '7 4;9 2;13 5;10 4;6 3;11 3',
    T`n=@1,\qquad k=@2`,D);
  s(2,T`Fra $n$ concorrenti si classificano i primi $k$ in ordine, senza ex aequo. Quante classifiche comprendono una concorrente fissata in un posto qualsiasi?|From $n$ competitors rank the first $k$ without ties. How many rankings include a specified competitor in any position?|De $n$ concursantes se clasifican los primeros $k$ en orden, sin empates. ¿Cuántas clasificaciones incluyen a una concursante fijada en cualquier puesto?`,
    '8 3;12 4;7 5;10 3;13 4;6 5;14 3',
    T`n=@1,\qquad k=@2`,(n,k)=>k*D(n-1,k-1),
    T`D_{13,2}=13\cdot12=156;3D_{13,2}=3\cdot156`,
    T`Scegli uno dei tre posti per la concorrente. Riempi gli altri due in ordine con persone diverse. Per controllo, da tutte le classifiche sottrai quelle che la escludono, $14\cdot13\cdot12-13\cdot12\cdot11=468$.|Choose one of three places for the competitor. Fill the other two in order with different people. Check by subtracting rankings that exclude her from all rankings, $14\cdot13\cdot12-13\cdot12\cdot11=468$.|Elige uno de los tres puestos para la concursante. Llena los otros dos en orden con personas distintas. Comprueba restando del total las clasificaciones que la excluyen, $14\cdot13\cdot12-13\cdot12\cdot11=468$.`);
  s(3,T`Un numero di $k$ cifre distinte usa soltanto le cifre da zero a $d$ comprese. Quanti di questi numeri finiscono con una cifra dispari?|A number of $k$ distinct digits uses only digits from zero to $d$ inclusive. How many such numbers end in an odd digit?|Un número de $k$ cifras distintas usa solo las cifras de cero a $d$ inclusive. ¿Cuántos de esos números terminan en cifra impar?`,
    '3 6;4 8;5 7;3 9;4 5;5 8;4 6',
    T`k=@1,\qquad d=@2`,(k,d)=>Math.ceil(d/2)*(d-1)*D(d-1,k-2),
    T`u\in\{1,3,5\};6-1=5,\qquad D_{5,2}=5\cdot4;3\cdot5\cdot5\cdot4`,
    T`Scegli prima le unità dispari. Per la prima cifra escludi zero e la cifra usata. Nelle posizioni interne lo zero è ammesso. A unità fissate puoi controllare con $6\cdot5\cdot4-5\cdot4=100$ togliendo i casi che iniziano con zero.|Choose the odd final digit first. Exclude zero and the used digit from the first position. Zero is allowed inside. For a fixed final digit check with $6\cdot5\cdot4-5\cdot4=100$ by removing strings starting with zero.|Elige primero las unidades impares. Para la primera cifra excluye el cero y la cifra usada. En el interior se admite el cero. Con las unidades fijadas comprueba con $6\cdot5\cdot4-5\cdot4=100$ al retirar los casos que empiezan por cero.`);

  parte('ripetizioni','Sequenze e sottoinsiemi|Strings and subsets|Secuencias y subconjuntos',['disposizioni-ripetizione','numero-disposizioni-ripetizione','numero-sottoinsiemi']);
  s(1,T`Per ogni fase di un gioco si sceglie una delle $s$ azioni, anche più volte. Quante sequenze di $t$ azioni iniziano e finiscono con la stessa azione?|At each stage of a game choose one of $s$ actions, allowing repeats. How many sequences of $t$ actions start and end with the same action?|En cada etapa de un juego se elige una de $s$ acciones y se permiten repeticiones. ¿Cuántas secuencias de $t$ acciones empiezan y terminan con la misma acción?`,
    '3 7;4 5;6 4;2 9;5 6;7 4',
    T`s=@1,\qquad t=@2`,(s,t)=>s**(t-1));
  s(2,T`Da $n$ brani distinti scegli un sottoinsieme, senza ordine. Fra $h$ brani segnalati devi includerne almeno uno. Quanti sottoinsiemi vanno bene?|Choose an unordered subset of $n$ distinct tracks. Include at least one of the $h$ highlighted tracks. How many subsets qualify?|Elige un subconjunto sin ordenar de $n$ canciones distintas. Incluye al menos una de las $h$ destacadas. ¿Cuántos subconjuntos sirven?`,
    '9 2;10 3;7 4;12 2;8 3;11 5;8 2',
    T`n=@1,\qquad h=@2`,(n,h)=>2**n-2**(n-h),
    T`2^8=256;\quad 2^{8-2}=64;256-64`,
    T`Per ogni brano decidi se includerlo. Escludendo entrambi i segnalati restano sei scelte binarie libere. Puoi controllare scegliendo uno dei tre sottoinsiemi non vuoti dei segnalati, $3\cdot64=192$.|For each track decide whether to include it. Excluding both highlighted tracks leaves six free yes-or-no choices. Check by choosing one of the three nonempty subsets of highlighted tracks, $3\cdot64=192$.|Decide si incluyes cada canción. Al excluir las dos destacadas quedan seis decisiones binarias libres. Comprueba eligiendo uno de los tres subconjuntos no vacíos de las destacadas, $3\cdot64=192$.`);
  s(3,T`Una sequenza di $k$ simboli usa un alfabeto di $m$ lettere, con ripetizioni. Quante sequenze contengono entrambe le lettere distinte $A,B$ almeno una volta ciascuna?|A string of $k$ symbols uses an alphabet of $m$ letters with repetition. How many strings contain both distinct letters $A,B$ at least once each?|Una secuencia de $k$ símbolos usa un alfabeto de $m$ letras con repeticiones. ¿Cuántas secuencias contienen las dos letras distintas $A,B$ al menos una vez cada una?`,
    '3 11;5 9;6 4;4 9;5 2;7 3;4 3',
    T`k=@1,\qquad m=@2`,(k,m)=>m**k-2*(m-1)**k+(m-2)**k,
    T`3^4=81,\qquad 2^4=16;81-2\cdot16+1^4`,
    T`Togli le sequenze prive della prima lettera e quelle prive della seconda. La sequenza formata dalla sola terza lettera è stata tolta due volte e va aggiunta una volta. Con entrambe le lettere presenti i casi sono $14$ senza la terza e $36$ con la terza.|Remove strings missing the first letter and those missing the second. The string made only of the third letter was removed twice and must be added back once. With both letters present there are $14$ cases without the third and $36$ with it.|Quita las secuencias sin la primera letra y las que no tienen la segunda. La formada solo por la tercera se quitó dos veces y debe sumarse una vez. Con ambas letras presentes hay $14$ casos sin la tercera y $36$ con ella.`);


  parte('permutazioni','Ordinamenti lineari e circolari|Linear and circular orders|Ordenaciones lineales y circulares',['permutazioni-semplici','fattoriale','numero-permutazioni','permutazioni-circolari']);
  s(1,T`Si espongono in fila $n$ foto diverse. Le prime $h$ posizioni sono già occupate da foto fissate in ordine. In quanti modi completi la fila?|Display $n$ different photos in a row. The first $h$ positions already contain fixed photos in a fixed order. How many ways can you complete the row?|Se exponen en fila $n$ fotos distintas. Las primeras $h$ posiciones ya contienen fotos fijadas en orden. ¿De cuántas maneras se completa la fila?`,
    '9 3;7 2;10 2;8 5;11 4;6 6',
    T`n=@1,\quad h=@2`,(n,h)=>fact(n-h));
  s(2,T`Fra $n$ libri diversi in fila, $b$ volumi di una collana devono stare tutti vicini, in qualsiasi ordine. Quante file si ottengono?|Of $n$ distinct books in a row, $b$ volumes of one series must stay together in any order. How many rows are possible?|Entre $n$ libros distintos en fila, $b$ volúmenes de una colección deben quedar juntos en cualquier orden. ¿Cuántas filas se obtienen?`,
    '7 3;8 2;9 4;6 4;10 5;8 5;8 3',
    T`n=@1,\qquad b=@2`,(n,b)=>fact(n-b+1)*fact(b),
    T`8-3+1=6;\quad6!=720,\qquad3!=6;720\cdot6`,
    T`Tratta la collana come un solo oggetto, poi ordina i tre volumi interni. Come controllo il blocco può iniziare in sei posizioni, si ordinano gli altri cinque libri e si ottiene $6\cdot5!\cdot3!=4320$.|Treat the series as one object and then order its three volumes. Check using six starting positions for the block and five other books to arrange, giving $6\cdot5!\cdot3!=4320$.|Trata la colección como un solo objeto y ordena sus tres volúmenes. Comprueba con seis posiciones iniciales para el bloque y cinco libros restantes por ordenar, lo que da $6\cdot5!\cdot3!=4320$.`);
  s(3,T`Si siedono $n$ persone distinte in cerchio. Fra loro due amici specifici $A,B$ non devono sedere vicini. Le rotazioni coincidono, le immagini speculari sono distinte. Quante disposizioni restano?|Seat $n$ distinct people in a circle. Two specified friends $A,B$ must not sit next to each other. Rotations count as the same and reflections as different. How many arrangements remain?|Se sientan $n$ personas distintas en círculo. Dos amigos concretos $A,B$ no deben quedar juntos. Las rotaciones coinciden y las imágenes especulares se distinguen. ¿Cuántas disposiciones quedan?`,
    '4;6;7;9;10;11;8',
    T`n=@1,\quad A\not\sim B`,n=>(n-3)*fact(n-2),
    T`8-1=7,\qquad 7-2=5;6!=720;5\cdot720`,
    T`Fissa un amico per eliminare le rotazioni. L’altro ha cinque posti consentiti e gli altri sei si permutano liberamente. Sottraendo i casi adiacenti da tutti i casi si ha $7!-2\cdot6!=3600$.|Fix one friend to remove rotations. The other has five allowed seats and the remaining six people can be permuted freely. Subtracting adjacent cases from all cases gives $7!-2\cdot6!=3600$.|Fija un amigo para eliminar las rotaciones. El otro dispone de cinco lugares y las otras seis personas se permutan libremente. Restando los casos adyacentes del total se obtiene $7!-2\cdot6!=3600$.`);

  parte('uguali','Permutazioni con oggetti indistinguibili|Permutations with indistinguishable objects|Permutaciones con objetos indistinguibles',['permutazioni-ripetute','scelta-modello']);
  s(1,T`Quante file distinte si formano usando $r$ tessere rosse, $g$ gialle e $v$ verdi, identiche per colore?|How many distinct rows use $r$ red tiles, $g$ yellow ones and $v$ green ones, identical within each colour?|¿Cuántas filas distintas se forman usando $r$ fichas rojas, $g$ amarillas y $v$ verdes, idénticas dentro de cada color?`,
    '2 3 2;4 2 3;3 1 4;2 5 1;4 4 2;3 2 1',
    T`r=@1,\quad g=@2,\quad v=@3`,(r,g,v)=>C(r+g+v,r)*C(g+v,g));
  s(2,T`Un percorso sulla griglia richiede $a$ passi a destra e $b$ in alto, senza altri movimenti. Quanti percorsi passano per $(u,v)$ partendo dall’origine?|A grid path requires $a$ steps right and $b$ up with no other moves. How many paths from the origin pass through $(u,v)$?|Un camino en la cuadrícula requiere $a$ pasos a la derecha y $b$ hacia arriba, sin otros movimientos. ¿Cuántos caminos desde el origen pasan por $(u,v)$?`,
    '6 4 3 1;5 5 2 3;8 4 2 2;7 3 4 2;5 6 1 4;4 8 3 3;7 5 3 2',
    T`a=@1,\quad b=@2,\quad (u,v)=(@3,@4)`,(a,b,u,v)=>C(u+v,u)*C(a+b-u-v,a-u),
    T`\dfrac{5!}{3!\,2!}=10;7-3=4,\quad 5-2=3,\quad\dfrac{7!}{4!\,3!}=35;10\cdot35`,
    T`Dividi il percorso nel punto obbligato. Ogni tratto ordina due tipi di passi ripetuti. Ogni scelta iniziale può continuare in tutti i modi del secondo tratto. I percorsi trovati sono meno dei $\dbinom{12}5=792$ totali.|Split the path at the required point. Each leg orders two kinds of repeated steps. Any first leg can be followed by any second leg. The count is below the total of $\dbinom{12}5=792$.|Divide el camino en el punto obligatorio. Cada tramo ordena dos tipos de pasos repetidos. Cualquier primer tramo admite cualquier segundo tramo. El resultado es menor que el total de $\dbinom{12}5=792$.`);
  s(3,T`Forma file con $a$ copie di $A$, $b$ di $B$ e $c$ di $C$. Quante file non hanno due $A$ adiacenti?|Make strings with $a$ copies of $A$, $b$ of $B$ and $c$ of $C$. How many have no two adjacent $A$ symbols?|Forma filas con $a$ copias de $A$, $b$ de $B$ y $c$ de $C$. ¿Cuántas no tienen dos letras $A$ adyacentes?`,
    '4 3 1;2 4 3;5 2 2;3 1 3;6 2 1;4 4 2;3 2 3',
    T`a=@1,\quad b=@2,\quad c=@3`,(a,b,c)=>C(b+c,b)*C(b+c+1,a),
    T`\dfrac{5!}{2!\,3!}=10;5+1=6,\qquad\dbinom63=20;10\cdot20`,
    T`Ordina prima le lettere diverse da $A$. Fra loro e alle estremità ci sono sei spazi. Scegline tre per inserire una copia in ciascuno. Togliendo tutte le $A$ recuperi la fila di partenza e gli spazi scelti, quindi non conti due volte.|Order letters other than $A$ first. There are six gaps including the ends. Choose three gaps and place one copy in each. Removing all the $A$ symbols recovers the original string and the chosen gaps, so nothing is counted twice.|Ordena antes las letras distintas de $A$. Hay seis huecos contando los extremos. Elige tres e inserta una copia en cada uno. Al quitar todas las $A$ recuperas la fila inicial y los huecos elegidos, sin contar dos veces.`);

  parte('combinazioni','Gruppi e combinazioni con ripetizione|Groups and combinations with repetition|Grupos y combinaciones con repetición',['combinazioni-semplici','numero-combinazioni','combinazioni-ripetizione','scelta-modello']);
  s(1,T`In una raccolta di $n$ racconti diversi scegli $k$ titoli senza ordine. Due titoli prestabiliti sono obbligatori. Quante selezioni puoi fare?|From $n$ distinct stories choose $k$ titles without ordering them. Two specified titles are required. How many selections are possible?|De $n$ cuentos distintos elige $k$ títulos sin orden. Dos títulos concretos son obligatorios. ¿Cuántas selecciones puedes hacer?`,
    '9 5;12 6;10 7;14 5;8 4;11 6',
    T`n=@1,\qquad k=@2`,(n,k)=>C(n-2,k-2));
  s(2,T`Distribuisci $m$ gettoni identici in $d$ scatole numerate, almeno uno in ciascuna. Quante distribuzioni sono possibili?|Distribute $m$ identical tokens among $d$ numbered boxes with at least one per box. How many distributions are possible?|Distribuye $m$ fichas idénticas en $d$ cajas numeradas con al menos una en cada una. ¿Cuántos repartos hay?`,
    '7 3;10 4;8 6;12 5;9 2;8 8;9 4',
    T`m=@1,\qquad d=@2`,(m,d)=>C(m-1,d-1),
    T`9-4=5,\quad 4-1=3;\dbinom{5+3}3=\dfrac{8\cdot7\cdot6}{3\cdot2}`,
    T`Metti prima un gettone per scatola. Ordina i cinque gettoni rimasti e tre separatori scegliendo le posizioni dei separatori. Per controllo puoi separare direttamente i nove gettoni in quattro gruppi non vuoti scegliendo tre degli otto spazi interni.|First put one token in each box. Arrange the five remaining tokens and three dividers by choosing the divider positions. Check by splitting the original nine tokens into four nonempty groups using three of the eight internal gaps.|Pon primero una ficha por caja. Ordena las cinco fichas restantes y tres separadores eligiendo las posiciones de estos. También puedes separar las nueve fichas iniciales en cuatro grupos no vacíos eligiendo tres de los ocho huecos interiores.`);
  s(3,T`Un laboratorio offre $d$ colori di perline, con scorta illimitata. Si scelgono $m$ perline senza ordine, con al massimo due rosse. Il rosso è fra i colori. Quante composizioni ci sono?|A workshop has unlimited beads in $d$ colours including red. Choose $m$ beads without regard to order, at most two of them red. How many compositions are possible?|Un taller ofrece cuentas ilimitadas de $d$ colores incluido el rojo. Se eligen $m$ cuentas sin orden y como máximo dos rojas. ¿Cuántas composiciones hay?`,
    '4 6;5 5;3 7;6 4;5 8;7 3;4 5',
    T`d=@1,\qquad m=@2`,(d,m)=>C(d+m-1,m)-C(d+m-4,m-3),
    T`\dbinom{4+5-1}5=\dbinom85=56;5-3=2,\qquad\dbinom{4+2-1}2=10;56-10`,
    T`Dal totale togli le scelte con almeno tre rosse. Riservate tre rosse, le altre due possono essere di qualsiasi colore. Separando invece i casi con zero, una e due rosse si ottiene $21+15+10=46$.|Subtract selections containing at least three red beads from the total. After setting aside three red ones, the other two may have any colour. Splitting by zero, one and two red beads gives $21+15+10=46$.|Del total resta las selecciones con al menos tres rojas. Apartadas tres rojas, las otras dos pueden ser de cualquier color. Separando los casos de cero, una y dos rojas se obtiene $21+15+10=46$.`);


  parte('triangolo','Coefficienti e triangolo di Tartaglia|Coefficients and Pascal’s triangle|Coeficientes y triángulo de Pascal',['coefficiente-binomiale','binomiali-complementari','legge-stifel','stifel-significato','triangolo-tartaglia','proprieta-tartaglia']);
  s(1,T`Usa la simmetria e calcola il coefficiente binomiale.|Use symmetry to evaluate the binomial coefficient.|Usa la simetría y calcula el coeficiente binomial.`,
    '14 12;16 13;18 15;19 17;21 18;22 20',
    T`\dbinom{@1}{@2}`,C);
  s(2,T`Riscrivi con la legge di Stifel come un solo coefficiente binomiale e calcolalo.|Use Pascal’s identity to combine into one binomial coefficient and evaluate it.|Usa la identidad de Pascal para obtener un solo coeficiente binomial y calcúlalo.`,
    '9 3;11 4;10 2;7 4;12 6;14 2;10 4',
    (n,k)=>T`\dbinom{${n}}{${k}}+\dbinom{${n}}{${k+1}}`,(n,k)=>T`\dbinom{${n+1}}{${k+1}}=${C(n+1,k+1)}`,
    T`\dbinom{10}4+\dbinom{10}5=\dbinom{11}5;\dbinom{11}5=\dfrac{11\cdot10\cdot9\cdot8\cdot7}{5\cdot4\cdot3\cdot2}`,
    T`Due voci adiacenti danno la voce fra loro nella riga successiva. Le scelte di cinque elementi fra undici si dividono infatti secondo la presenza di un elemento fissato. Le due voci valgono $210+252=462$.|Two neighbours add to the entry between them in the next row. Choosing five of eleven splits according to whether a fixed element is included. The two entries give $210+252=462$.|Dos entradas contiguas suman la situada entre ellas en la fila siguiente. Elegir cinco de once se divide según se incluya o no un elemento fijo. Las entradas dan $210+252=462$.`);
  s(3,T`Nella riga $n$ del triangolo, numerata partendo da zero, togli le prime due voci e le ultime due. Quanto vale la somma rimanente?|In row $n$ of the triangle, starting at row zero, remove the first two and last two entries. Find the remaining sum.|En la fila $n$ del triángulo, numerando desde cero, quita las dos primeras y las dos últimas entradas. Halla la suma restante.`,
    '6;7;9;10;12;13;8',
    T`\sum_{j=2}^{@1-2}\dbinom{@1}j`,n=>2**n-2*(n+1),
    T`\sum_{j=0}^8\dbinom8j=2^8=256;\dbinom80+\dbinom81+\dbinom87+\dbinom88=1+8+8+1;256-18`,
    T`Sottrai dal totale le quattro voci esterne, uguali a coppie per simmetria. Controlla con la somma esplicita delle cinque voci interne $28+56+70+56+28=238$.|Subtract the four outer entries from the total, using symmetry to pair them. Check with the explicit sum of the five inner entries $28+56+70+56+28=238$.|Resta del total las cuatro entradas exteriores, iguales por parejas por simetría. Comprueba con la suma explícita de las cinco interiores $28+56+70+56+28=238$.`);

  parte('sviluppi','Binomio di Newton|Binomial theorem|Binomio de Newton',['binomio-newton','termine-generale','somma-binomiali']);
  s(1,T`Indica la somma di tutti i coefficienti del polinomio senza svilupparlo.|Find the sum of all coefficients of the polynomial without expanding.|Indica la suma de todos los coeficientes del polinomio sin desarrollarlo.`,
    '5 3 6;3 6 5;4 7 4;7 3 5;3 3 8;2 4 7',
    T`(@1x-@2)^{@3}`,(a,b,n)=>(a-b)**n);
  s(2,T`Trova il coefficiente del monomio indicato nello sviluppo di $P$.|Find the coefficient of the indicated monomial in the expansion of $P$.|Halla el coeficiente del monomio indicado en el desarrollo de $P$.`,
    '2 3 6 3;3 2 7 4;2 5 5 2;3 4 6 4;4 3 7 5;2 3 8 3;3 2 5 3',
    (a,b,n,k)=>T`P=(${a}x-${b}y)^{${n}},\quad x^{${n-k}}y^{${k}}`,
    (a,b,n,k)=>C(n,k)*a**(n-k)*(-b)**k,
    T`x^2y^3\quad\Rightarrow\quad k=3;\dbinom53(3x)^2(-2y)^3;\dbinom53\cdot3^2\cdot(-2)^3=10\cdot9\cdot(-8)`,
    T`Scegli tre dei cinque fattori da cui prendere il termine con $y$. Negli altri due prendi il termine con $x$. Il segno è negativo perché tre è dispari e il grado totale resta cinque.|Choose three of five factors to supply the $y$ term. Use the $x$ term in the other two. The sign is negative since three is odd, and the total degree stays five.|Elige tres de los cinco factores para tomar el término con $y$. En los otros dos toma el término con $x$. El signo es negativo porque tres es impar y el grado total sigue siendo cinco.`);
  s(3,T`Per $x\ne0$ trova il termine indipendente da $x$ dopo lo sviluppo. Scrivi zero se manca.|For $x\ne0$ find the term independent of $x$ after expansion. Write zero if it is absent.|Para $x\ne0$ halla el término independiente de $x$ tras desarrollar. Escribe cero si no existe.`,
    '2 3;3 6;4 5;2 9;5 4;4 6;3 9',
    T`\left(x^2-\dfrac{@1}{x}\right)^{@2}`,
    (a,n)=>n%3?0:C(n,2*n/3)*(-a)**(2*n/3),
    T`\dbinom9k(x^2)^{9-k}\left(-\dfrac3x\right)^k;2(9-k)-k=0\quad\Rightarrow\quad k=6;\dbinom96(-3)^6=84\cdot729`,
    T`Azzera l’esponente complessivo della variabile e controlla che l’indice sia intero fra zero e nove. Il termine usa tre fattori quadratici e sei reciproci, quindi le potenze si cancellano e il segno è positivo.|Set the total exponent of the variable to zero and check the index is an integer from zero to nine. The term uses three quadratic factors and six reciprocals, so powers cancel and the sign is positive.|Iguala a cero el exponente total de la variable y comprueba que el índice sea entero entre cero y nueve. El término usa tres factores cuadráticos y seis recíprocos, por lo que las potencias se cancelan y el signo es positivo.`);
}
