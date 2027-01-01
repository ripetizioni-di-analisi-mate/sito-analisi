export default function({parte,gruppo,es,guida}){
  const T=String.raw;
  const elenco=v=>v.length?T`\{${v.join(';')} \}`:T`\varnothing`;
  const coppia=(x,y)=>T`(${x};${y})`;
  const intervallo=(a,b)=>Array.from({length:b-a+1},(_,j)=>a+j);
  const vero=b=>(b?['Vera','True','Verdadera']:['Falsa','False','Falsa']).map(w=>T`\text{${w}}`);
  // Sei esercizi per gruppo. Una settima riga, se presente, fornisce i dati della guida.
  function s(l,testo,dati,modello,f,passi,nota){
    gruppo(testo);
    for(const [j,row] of dati.split(';').entries()){
      const v=row.trim().split(/\s+/).map(Number);
      const t=typeof modello==='function'?modello(...v):modello.replace(/@(\d)/g,(_,k)=>v[k-1]);
      let r=f(...v);
      if(typeof r==='number')r=String(r);
      if(j<6)es(l,t,r);
      else guida(testo,[t,...passi.split('#'),r],nota);
    }
  }
  parte('elementi','Elementi, inclusione e uguaglianza|Elements, inclusion and equality|Elementos, inclusión e igualdad',['concetti','doppia-inclusione']);
  s(1,T`Elenca gli elementi di $A$ in ordine crescente.|List the elements of $A$ in increasing order.|Enumera los elementos de $A$ en orden creciente.`,
    '-7 -3;-4 1;13 19;-8 -5;2 7;8 9;-6 -1',T`A=\{x\in\mathbb Z\mid @1<x\le @2\}`,(a,b)=>elenco(intervallo(a+1,b)),
    T`-6<x\quad\Rightarrow\quad x\ge -5\quad(x\in\mathbb Z)#-5\le x\le -1,\qquad -1-(-5)+1=5`,
    'Parti dal primo intero dopo meno sei, escluso dalla disuguaglianza stretta. Fermati a meno uno, che è incluso. Controlla che l’elenco contenga cinque numeri contando anche i due estremi ammessi.|Start with the first integer after minus six, excluded by the strict inequality. Stop at minus one, which is included. Check that the list contains five numbers counting both allowed endpoints.|Empieza por el entero siguiente a menos seis, excluido por la desigualdad estricta. Termina en menos uno, que sí se incluye. Comprueba que hay cinco números al contar ambos extremos admitidos.');
  s(2,T`L’insieme $A$ contiene due numeri e un insieme. Stabilisci se l’affermazione scritta accanto è vera o falsa.|Set $A$ contains two numbers and a set. Decide whether the statement next to it is true or false.|El conjunto $A$ contiene dos números y un conjunto. Decide si la afirmación que lo acompaña es verdadera o falsa.`,
    '3 6 8 6;1 4 7 1;2 9 10 10;5 11 13 13;7 8 12 7;0 2 5 2',
    T`A=\{@1;@2;\{@3\}\},\qquad \{@4\}\in A`,(a,b,c,x)=>vero(c===x));
  s(3,T`Trova il valore di $k$ che rende uguali i due insiemi. L’ordine degli elementi è libero.|Find the value of $k$ that makes the two sets equal. The order of the elements is irrelevant.|Halla el valor de $k$ que hace iguales los dos conjuntos. El orden de los elementos es libre.`,
    '2 6 11 4;3 7 13 8;-2 1 4 3;4 9 17 2;-5 3 10 7;0 4 8 5;-4 5 12 6',
    T`A=\{@1;@2;@3\},\quad B=\{@3;k+@4;@1\}`,(a,b,c,d)=>'k='+(b-d),
    T`-4\in B,\qquad12\in B,\qquad5\in A#A\subseteq B\quad\Rightarrow\quad k+6=5#B=\{12;5;-4\}\subseteq A`,
    'Il cinque deve comparire anche nel secondo insieme. Può venire soltanto dall’espressione con la lettera. Sottrai sei e controlla che, dopo la sostituzione, nessun elemento del secondo insieme sia estraneo al primo.|Five must also appear in the second set. Only the expression with the letter can supply it. Subtract six and check that after substitution every element of the second set belongs to the first.|El cinco debe aparecer también en el segundo conjunto. Solo puede proceder de la expresión con la letra. Resta seis y comprueba que al sustituir todos los elementos del segundo conjunto pertenecen al primero.');

  parte('parti','Regioni di due insiemi|Regions of two sets|Regiones de dos conjuntos',['regole','controlli']);
  const due=(...v)=>T`A=${elenco(v.slice(0,3))},\quad B=${elenco(v.slice(3))}`;
  s(1,T`Trova prima $A\cap B$ e poi $B\setminus A$.|Find $A\cap B$ and then $B\setminus A$.|Halla primero $A\cap B$ y luego $B\setminus A$.`,
    '2 4 9 1 4 9;-1 0 3 0 3 7;6 7 8 2 3 5;0 5 9 0 5 9;4 6 10 1 6 8;5 8 11 11 13 15',
    due,(a,b,c,...B)=>T`${elenco(B.filter(x=>[a,b,c].includes(x)))},\quad ${elenco(B.filter(x=>![a,b,c].includes(x)))}`);
  s(2,T`Elenca gli elementi che appartengono a uno solo fra $A$ e $B$.|List the elements that belong to exactly one of $A$ and $B$.|Enumera los elementos que pertenecen a uno solo de los conjuntos $A$ y $B$.`,
    '1 3 6 2 3 7;5 6 9 1 5 6;-2 -1 4 -1 4 5;3 5 7 3 5 7;-3 2 9 -2 1 4;9 12 15 7 12 14;0 4 7 4 6 7',
    due,(a,b,c,...B)=>{let A=[a,b,c];return elenco([...A,...B].filter(x=>A.includes(x)!==B.includes(x)).sort((x,y)=>x-y))},
    T`A\cap B=\{4;7\}#A\setminus B=\{0\},\qquad B\setminus A=\{6\}#(A\setminus B)\cup(B\setminus A)=\{0;6\}`,
    'Scarta i due elementi comuni. Riunisci quanto rimane dei due insiemi. Per controllo, i quattro elementi dell’unione sono i due comuni e i due presenti una sola volta.|Discard the two common elements and combine what is left. Check that the four elements of the union consist of the two shared elements and the two appearing just once.|Descarta los dos elementos comunes y reúne los que quedan. Comprueba que los cuatro elementos de la unión son los dos comunes y los dos que aparecen una sola vez.');
  s(3,T`Ricostruisci $B$ conoscendo l’unione e gli elementi esclusivi di $A$.|Recover $B$ from the union and the elements exclusive to $A$.|Reconstruye $B$ a partir de la unión y los elementos exclusivos de $A$.`,
    '1 2 3 5 8 1 3;2 4 6 8 10 6 8;-5 -2 0 3 7 -2 7;3 5 7 9 11 5 9;0 2 5 6 7 0 7;-4 -1 1 6 9 -4 6;2 5 8 10 13 5 13',
    T`A\cup B=\{@1;@2;@3;@4;@5\},\quad A\setminus B=\{@6;@7\}`,
    (a,b,c,d,e,u,v)=>'B='+elenco([a,b,c,d,e].filter(x=>x!==u&&x!==v)),
    T`B=(A\cup B)\setminus(A\setminus B)#B=\{2;5;8;10;13\}\setminus\{5;13\}`,
    'Ogni elemento dell’unione è nel secondo insieme oppure solo nel primo. Togli dall’unione gli elementi esclusivi del primo. I tre rimasti e i due tolti ricostruiscono i cinque dati iniziali.|Each element of the union is in the second set or only in the first. Remove those exclusive to the first set. The three remaining elements and the two removed make up the original five.|Cada elemento de la unión está en el segundo conjunto o solo en el primero. Quita los exclusivos del primero. Los tres restantes y los dos retirados recuperan los cinco iniciales.');

  parte('conteggi','Iscrizioni e sovrapposizioni|Enrolments and overlaps|Inscripciones y coincidencias',['metodo','controlli']);
  s(1,T`In una scuola $a$ ragazzi giocano a basket, $b$ a pallavolo e $c$ a entrambi. Quanti praticano almeno uno dei due sport?|At a school $a$ pupils play basketball, $b$ play volleyball and $c$ play both. How many play at least one of the two sports?|En un centro $a$ alumnos juegan al baloncesto, $b$ al voleibol y $c$ a ambos. ¿Cuántos practican al menos uno de los dos deportes?`,
    '32 21 9;26 35 15;41 27 16;24 38 0;25 18 18;39 36 11',T`a=@1,\quad b=@2,\quad c=@3`,(a,b,c)=>a+b-c);
  s(2,T`Su $N$ visitatori, $a$ scelgono la visita guidata, $b$ il laboratorio e $e$ nessuna delle due attività. Quanti scelgono esattamente una delle due?|Of $N$ visitors, $a$ choose a guided tour, $b$ a workshop and $e$ neither. How many choose exactly one activity?|De $N$ visitantes, $a$ eligen la visita guiada, $b$ el taller y $e$ ninguna de las dos actividades. ¿Cuántos eligen exactamente una?`,
    '52 28 33 4;74 52 41 3;80 42 39 15;97 55 38 9;63 28 31 4;82 65 37 17;75 40 38 11',
    T`N=@1,\quad a=@2,\quad b=@3,\quad e=@4`,(N,a,b,e)=>2*(N-e)-a-b,
    T`\lvert A\cup B\rvert=75-11=64#\lvert A\cap B\rvert=40+38-64=14#(40-14)+(38-14)=26+24`,
    'Chiama A il gruppo della visita e B quello del laboratorio. Togli chi non ha scelto nulla. La somma delle iscrizioni supera l’unione di quattordici per via delle doppie scelte. Per controllo somma ventisei, ventiquattro, quattordici e undici.|Call the tour group A and the workshop group B. Remove those who chose neither. Enrolments exceed the union by fourteen because of double choices. Check by adding twenty-six, twenty-four, fourteen and eleven.|Llama A al grupo de la visita y B al del taller. Descuenta a quienes no eligieron nada. Las inscripciones superan la unión en catorce por las elecciones dobles. Comprueba sumando veintiséis, veinticuatro, catorce y once.');
  s(3,T`Su $N$ intervistati, $a$ leggono fumetti e $b$ leggono romanzi. Trova, nell’ordine, il minimo e il massimo numero possibile di persone che leggono entrambi.|Of $N$ respondents, $a$ read comics and $b$ read novels. Find the minimum and maximum possible numbers who read both, in that order.|De $N$ encuestados, $a$ leen cómics y $b$ leen novelas. Halla, en ese orden, el mínimo y el máximo de personas que pueden leer ambos.`,
    '45 21 19;62 39 47;54 18 36;87 62 39;75 23 75;90 63 48;58 39 32',
    T`N=@1,\quad a=@2,\quad b=@3`,(n,a,b)=>T`${Math.max(0,a+b-n)},\quad ${Math.min(a,b)}`,
    T`39+32=71,\qquad71-58=13#\lvert A\cap B\rvert\le32#39+32-13=58,\qquad39+32-32=39`,
    'Chiama A e B i due gruppi di lettori. La somma supera di tredici le persone disponibili, quindi almeno tredici sono contate due volte. Al massimo tutto il gruppo più piccolo è incluso nel maggiore. Le due unioni ottenute rientrano nel totale.|Call the reader groups A and B. The sum exceeds the number available by thirteen, so at least thirteen are counted twice. At most the smaller group lies entirely in the larger. Both resulting unions fit within the total.|Llama A y B a los grupos de lectores. La suma supera en trece las personas disponibles, así que al menos trece se cuentan dos veces. Como máximo, todo el grupo menor está en el mayor. Ambas uniones caben en el total.');

  parte('complementi','Complementari e operazioni composte|Complements and combined operations|Complementarios y operaciones compuestas',['applicazioni','distributiva','regole']);
  s(1,T`Nell’universo $U$ degli interi da $1$ a $n$ inclusi, $A$ è l’insieme dei multipli di $d$. Elenca $A^c$.|In the universe $U$ of integers from $1$ to $n$ inclusive, $A$ consists of the multiples of $d$. List $A^c$.|En el universo $U$ de los enteros del $1$ al $n$ incluidos, $A$ contiene exactamente los múltiplos de $d$. Enumera $A^c$.`,
    '9 3;7 4;10 2;8 5;6 3;11 2',T`n=@1,\quad d=@2`,(n,d)=>elenco(intervallo(1,n).filter(x=>x%d)));
  s(2,T`Calcola $(A\cup B)^c$ sapendo che $U$ contiene gli interi da $1$ a $8$ inclusi e nessun altro elemento. Usa i complementari dati.|Find $(A\cup B)^c$ using the given complements. The universe $U$ consists of the integers from $1$ to $8$ inclusive.|Calcula $(A\cup B)^c$ usando los complementarios dados. El universo $U$ consta de los enteros del $1$ al $8$ incluidos.`,
    '1 2 6 2 3 6;4 5 7 3 4 8;1 4 8 2 6 7;2 3 8 2 3 8;3 4 5 4 5 7;2 4 6 1 4 7;1 5 8 3 5 8',
    T`A^c=\{@1;@2;@3\},\quad B^c=\{@4;@5;@6\}`,(a,b,c,...B)=>elenco(B.filter(x=>[a,b,c].includes(x))),
    T`(A\cup B)^c=A^c\cap B^c#\{1;5;8\}\cap\{3;5;8\}#A\cup B=\{1;2;3;4;6;7\}`,
    'Essere fuori dall’unione richiede di stare fuori da entrambi gli insiemi. Con la legge di De Morgan cerca gli elementi comuni ai complementari. Per controllo, nell’unione mancano proprio il cinque e l’otto.|Being outside the union means being outside both sets. Use De Morgan’s law to find the elements common to the complements. As a check the union lacks exactly five and eight.|Estar fuera de la unión exige estar fuera de ambos conjuntos. Usa la ley de De Morgan y busca los elementos comunes a los complementarios. Comprueba que en la unión faltan justamente el cinco y el ocho.');
  s(3,T`Usa la proprietà distributiva per trovare $A\cap(B\cup C)$.|Use the distributive law to find $A\cap(B\cup C)$.|Usa la propiedad distributiva para hallar $A\cap(B\cup C)$.`,
    '2 3 7 1 3 2 4;0 4 9 2 4 4 9;1 5 8 3 6 2 5;3 6 9 1 4 2 5;2 6 7 2 6 6 7;-2 1 5 -2 5 1 4;1 4 6 2 6 4 6',
    T`A=\{@1;@2;@3\},\ B=\{@4;@5\},\ C=\{@6;@7\}`,
    (a,b,c,...r)=>elenco([a,b,c].filter(x=>r.includes(x))),
    T`A\cap(B\cup C)=(A\cap B)\cup(A\cap C)#A\cap B=\{6\},\qquad A\cap C=\{4;6\}#\{6\}\cup\{4;6\}`,
    'Interseca il primo insieme con ciascuno degli altri due. Riunisci i risultati scrivendo il sei una sola volta. Come verifica, l’unione dei due insiemi tra parentesi contiene due, quattro e sei. Solo gli ultimi due sono nel primo insieme.|Intersect the first set with each of the others. Combine the results and write six only once. To check, the union inside the brackets contains two, four and six. Only the last two are in the first set.|Interseca el primer conjunto con cada uno de los otros dos. Reúne los resultados escribiendo el seis una sola vez. Como comprobación, la unión entre paréntesis contiene dos, cuatro y seis. Solo los dos últimos están en el primer conjunto.');

  parte('coppie','Coppie ordinate, relazioni e funzioni|Ordered pairs, relations and functions|Pares ordenados, relaciones y funciones',['relazioni','funzioni']);
  s(1,T`Trova $x$ e $y$ perché le coppie ordinate siano uguali.|Find $x$ and $y$ so that the ordered pairs are equal.|Halla $x$ e $y$ para que los pares ordenados sean iguales.`,
    '4 7 2;5 -1 8;6 2 -3;2 -5 0;8 8 11;3 12 -2',T`(x+@1;@2)=(@3;y)`,(a,b,c)=>T`x=${c-a},\quad y=${b}`);
  s(2,T`Elenca le coppie $(x;y)$ del prodotto $A\times B$ che soddisfano $x<y$.|List the pairs $(x;y)$ in $A\times B$ that satisfy $x<y$.|Enumera los pares $(x;y)$ de $A\times B$ que cumplen $x<y$.`,
    '0 3 1 4;2 5 2 6;-1 2 -3 1;3 7 1 3;4 6 5 6;1 2 3 4;-2 3 -2 5',
    T`A=\{@1;@2\},\qquad B=\{@3;@4\}`,(a,b,c,d)=>elenco([a,b].flatMap(x=>[c,d].filter(y=>x<y).map(y=>coppia(x,y)))),
    T`A\times B=\{(-2;-2);(-2;5);(3;-2);(3;5)\}#-2=-2,\quad-2<5,\quad3>-2,\quad3<5`,
    'Fissa a turno ogni prima coordinata e abbinala alle due possibili seconde coordinate. La disuguaglianza stretta elimina la coppia con coordinate uguali e quella con prima coordinata maggiore. Restano due coppie sulle quattro iniziali.|Take each first coordinate in turn and pair it with both possible second coordinates. The strict inequality excludes the equal pair and the pair with a larger first coordinate. Two of the original four pairs remain.|Fija por turno cada primera coordenada y combínala con las dos segundas posibles. La desigualdad estricta descarta el par con coordenadas iguales y aquel cuya primera coordenada es mayor. Quedan dos de los cuatro pares iniciales.');
  s(3,T`Sia $A=\{1;2;3\}$ e $B=\{4;5;6\}$. Trova tutti i valori di $k\in B$ per cui la relazione data è una funzione da $A$ a $B$. Le coppie identiche contano una volta sola.|Let $A=\{1;2;3\}$ and $B=\{4;5;6\}$. Find every $k\in B$ for which the relation is a function from $A$ to $B$. Identical pairs count only once.|Sean $A=\{1;2;3\}$ y $B=\{4;5;6\}$. Halla todos los valores de $k\in B$ para los que la relación es una función de $A$ en $B$. Los pares idénticos cuentan una sola vez.`,
    '4 6 5 1;5 5 6 2;4 6 6 3;5 4 4 1;6 5 4 3;6 4 5 2;4 6 4 2',
    T`R=\{(1;@1);(2;@2);(3;@3);(@4;k)\}`,(a,b,c,i)=>'k='+[a,b,c][i-1],
    T`1\mapsto4,\qquad2\mapsto6,\qquad3\mapsto4#(2;k)=(2;6)#R=\{(1;4);(2;6);(3;4)\}`,
    'Ogni elemento di partenza deve avere una sola immagine. Il due ha già immagine sei e l’ultima coppia deve ripetere questo dato. Uno e tre possono avere la stessa immagine. Controlla che ogni elemento di partenza compaia una volta dopo aver tolto il doppione.|Every input must have a single image. Two already maps to six, so the last pair must repeat this. One and three may have the same image. Check that each input appears once after the duplicate is removed.|Cada elemento de partida debe tener una sola imagen. El dos ya tiene imagen seis y el último par debe repetir ese dato. Uno y tres pueden tener la misma imagen. Comprueba que cada elemento de partida aparece una vez al quitar el duplicado.');

  parte('valori','Negazione, congiunzione e disgiunzione|Negation, conjunction and disjunction|Negación, conjunción y disyunción',['esempi']);
  s(1,T`Decidi se la proposizione è vera o falsa. Basta che almeno una delle due condizioni sia vera.|Decide whether the statement is true or false. At least one of the conditions must hold.|Decide si la proposición es verdadera o falsa. Basta con que se cumpla al menos una condición.`,
    '5 3 12 4 14;7 6 45 8 12;3 5 15 3 12;6 4 23 5 10;8 2 21 9 11;4 9 36 2 18',
    T`(@1\cdot@2>@3)\lor(@4+@5=20)`,(a,b,c,d,e)=>vero(a*b>c||d+e===20));
  s(2,T`Indica se l’intera proposizione è vera o falsa. Applica la negazione alla congiunzione fra parentesi.|Decide whether the whole statement is true or false. Apply negation to the conjunction in brackets.|Indica si toda la proposición es verdadera o falsa. Aplica la negación a la conjunción entre paréntesis.`,
    '3 19 6;4 18 2;5 16 6;2 14 7;3 10 5;6 43 2;4 20 5',
    T`\neg\big((@1^2\le @2)\land(@3\mid @2)\big)`,(a,b,c)=>vero(!(a*a<=b&&b%c===0)),
    T`4^2=16\le20,\qquad20=5\cdot4#\neg\big((4^2\le20)\land(5\mid20)\big)\iff(16>20)\lor(5\nmid20)`,
    'La barra indica che cinque divide venti. Entrambe le condizioni sono vere, quindi lo è la congiunzione. Il simbolo esterno ne inverte il valore. Per controllo, nessuna delle due condizioni è falsa.|The bar means that five divides twenty. Both conditions hold, so the conjunction is true. The outer symbol reverses its value. As a check, neither condition is false.|La barra indica que cinco divide a veinte. Ambas condiciones son verdaderas, así que también lo es la conjunción. El símbolo exterior invierte su valor. Como comprobación, ninguna de las dos condiciones es falsa.');
  s(3,T`Considera le quattro righe della tabella di verità di $p,q$. In quante righe è vera la proposizione data?|Consider the four rows of the truth table for $p,q$. In how many rows is the given statement true?|Considera las cuatro filas de la tabla de verdad de $p,q$. ¿En cuántas filas es verdadera la proposición dada?`,
    '0;1;2;3;4;5;6',i=>[
      T`\neg(p\lor q)\land\neg p`,T`p\lor(\neg p\land q)`,T`\neg(p\lor q)\land p`,
      T`(p\lor q)\land(\neg p\lor q)`,T`(p\land\neg q)\lor\neg p`,
      T`\neg(p\land q)\lor q`,T`\neg(\neg p\land\neg q)\land\neg(p\land q)`][i],
    i=>[1,3,0,2,3,4,2][i],
    T`(p;q)\colon\ (1;1),\ (1;0),\ (0;1),\ (0;0)#\neg(\neg p\land\neg q)\colon\ 1,1,1,0#\neg(p\land q)\colon\ 0,1,1,1#\neg(\neg p\land\neg q)\land\neg(p\land q)\colon\ 0,1,1,0`,
    T`Usa $1$ per vero e $0$ per falso. Costruisci le due colonne intermedie e cerca dove valgono entrambe uno. Come controllo, si chiede che sia vera esattamente una delle due lettere. Ci sono due modi per sceglierla.|Use $1$ for true and $0$ for false. Build the two intermediate columns and locate rows where both show one. As a check, exactly one letter must be true. There are two ways to choose it.|Usa $1$ para verdadero y $0$ para falso. Construye las dos columnas intermedias y busca las filas donde ambas valen uno. Como comprobación, debe ser verdadera exactamente una de las dos letras. Hay dos formas de elegirla.`);

  parte('implicare','Implicazioni e controesempi|Implications and counterexamples|Implicaciones y contraejemplos',['problemi','esempi']);
  s(1,T`Sostituisci il valore di $n$ e stabilisci se l’implicazione è vera o falsa. La barra indica la divisibilità.|Substitute the value of $n$ and decide whether the implication is true or false. The bar denotes divisibility.|Sustituye el valor de $n$ y decide si la implicación es verdadera o falsa. La barra indica divisibilidad.`,
    '21 3 2;35 4 5;48 6 8;27 9 5;25 2 3;32 4 6;42 5 4',
    T`n=@1,\quad (@2\mid n)\Rightarrow(@3\mid n)`,(n,d,e)=>vero(n%d!==0||n%e===0),
    T`42=5\cdot8+2,\quad42=4\cdot10+2#5\nmid42,\quad4\nmid42`,
    'Entrambe le divisioni hanno resto due. L’implicazione sarebbe falsa soltanto con ipotesi vera e conclusione falsa. Qui l’ipotesi è falsa e il numero dato non è un controesempio.|Both divisions leave remainder two. The implication would be false only with a true premise and false conclusion. Here the premise is false and the given number is no counterexample.|Ambas divisiones dejan resto dos. La implicación solo sería falsa con hipótesis verdadera y conclusión falsa. Aquí la hipótesis es falsa y el número dado no es un contraejemplo.');
  s(2,T`Scrivi la contronominale dell’implicazione per $x$ intero, negando direttamente le disuguaglianze.|Write the contrapositive of the implication for integer $x$ by negating the inequalities directly.|Escribe la contrarrecíproca de la implicación para $x$ entero negando directamente las desigualdades.`,
    '7 3;11 6;8 5;4 0;13 9;16 10',
    T`x\ge @1\quad\Rightarrow\quad x>@2`,(a,b)=>T`x\le ${b}\quad\Rightarrow\quad x<${a}`);
  s(3,T`Ogni multiplo di $a$ è multiplo di $b$. Trova il più piccolo controesempio alla conversa tra gli interi maggiori di $h$.|Every multiple of $a$ is a multiple of $b$. Find the smallest counterexample to the converse among integers greater than $h$.|Todo múltiplo de $a$ es múltiplo de $b$. Halla el menor contraejemplo de la recíproca entre los enteros mayores que $h$.`,
    '18 6 16;20 5 22;21 7 11;16 8 30;24 4 45;30 10 38;15 5 27',
    T`a=@1,\quad b=@2,\quad h=@3`,(a,b,h)=>{let x=(Math.floor(h/b)+1)*b;return x%a?x:x+b},
    T`5\mid x,\quad15\nmid x,\quad x>27#30=5\cdot6=15\cdot2#35=5\cdot7=15\cdot2+5`,
    'La conversa scambia i ruoli dei due multipli. Per smentirla serve un multiplo di cinque che non sia multiplo di quindici. Il primo oltre la soglia è trenta, da scartare. Il successivo ha resto cinque nella divisione per quindici.|The converse switches the roles of the multiples. To disprove it find a multiple of five that is not a multiple of fifteen. The first above the threshold is thirty, which fails. The next leaves remainder five on division by fifteen.|La recíproca intercambia el papel de los múltiplos. Para refutarla busca un múltiplo de cinco que no sea múltiplo de quince. El primero sobre el límite es treinta y se descarta. El siguiente deja resto cinco al dividirlo entre quince.');

  parte('quanti','Quantificatori e negazioni|Quantifiers and negations|Cuantificadores y negaciones',['quantificatori','controlli']);
  s(1,T`Decidi se esiste in $D$ un testimone per la frase data. Rispondi indicando tutti i testimoni o l’insieme vuoto.|Decide whether the given statement has a witness in $D$. List all witnesses or give the empty set.|Decide si hay en $D$ algún testigo para el enunciado dado. Indica todos los testigos o el conjunto vacío.`,
    '-3 1 4 9;-4 -2 5 16;-5 3 5 25;1 4 7 36;-7 0 2 0;-8 4 6 36',
    T`D=\{@1;@2;@3\},\quad\exists x\in D,\ x^2=@4`,(a,b,c,k)=>elenco([a,b,c].filter(x=>x*x===k)));
  s(2,T`Nega la frase senza usare il simbolo $\neg$. Il dominio $D$ rimane lo stesso.|Negate the statement without using $\neg$. Keep the same domain $D$.|Niega la frase sin usar $\neg$. Mantén el mismo dominio $D$.`,
    '3 19;7 29;5 16;4 8;9 34;6 27;8 23',
    T`\forall x\in D,\quad x+@1<@2`,(a,b)=>T`\exists x\in D,\quad x+${a}\ge ${b}`,
    T`P(x)\colon\ x+8<23#\neg P(x)\colon\ x+8\ge23#\neg(\forall x\in D,\ P(x))\iff\exists x\in D,\ \neg P(x)`,
    T`Per negare una frase universale basta che almeno un elemento la violi. Includi l’uguaglianza. Per controllo, se $15\in D$, vale $15+8=23$ e il quindici smentisce la frase iniziale.|To negate a universal statement require at least one element violating it. Include equality. For a check, if $15\in D$ then $15+8=23$, and fifteen disproves the original statement.|Para negar una afirmación universal basta que al menos un elemento la incumpla. Incluye la igualdad. Como comprobación, si $15\in D$, entonces $15+8=23$ y el quince refuta el enunciado inicial.`);
  s(3,T`Nel dominio $D$ degli interi da $1$ a $n$ inclusi, elenca tutti i controesempi alla frase universale. Scrivi $\varnothing$ se la frase è vera.|In the domain $D$ of integers from $1$ to $n$ inclusive, list all counterexamples to the universal statement. Write $\varnothing$ if it is true.|En el dominio $D$ de los enteros del $1$ al $n$ incluidos, enumera todos los contraejemplos de la frase universal. Escribe $\varnothing$ si es verdadera.`,
    '9 4 3;10 5 2;11 6 4;8 7 2;13 8 3;12 9 2;14 9 4',
    T`n=@1,\quad\forall x\in D,\ (x\le @2)\lor(@3\mid x)`,
    (n,a,b)=>elenco(intervallo(a+1,n).filter(x=>x%b!==0)),
    T`\neg\big((x\le9)\lor(4\mid x)\big)\iff(x>9)\land(4\nmid x)#\{x\in D\mid x>9\}=\{10;11;12;13;14\}#12=4\cdot3`,
    'Per smentire una disgiunzione devi rendere false entrambe le condizioni. Fra i cinque numeri oltre nove scarta l’unico multiplo di quattro. Restano quattro controesempi, ognuno sufficiente da solo.|Both conditions must fail to disprove a disjunction. Among the five numbers above nine discard the only multiple of four. Four counterexamples remain, each sufficient on its own.|Para refutar una disyunción deben fallar ambas condiciones. Entre los cinco números mayores que nueve descarta el único múltiplo de cuatro. Quedan cuatro contraejemplos y basta cualquiera de ellos.');
}
