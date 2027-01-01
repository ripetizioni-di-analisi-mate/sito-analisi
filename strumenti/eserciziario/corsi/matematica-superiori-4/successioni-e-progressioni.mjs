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

  parte('indici','Indici e ricorrenze|Indices and recurrences|Índices y recurrencias',['successione','termine-generale','grafico-successione','successione-ricorsiva']);
  s(1,T`Trova il punto del grafico di ascissa $k$ per la successione indicizzata da $n=1$.|Find the graph point with horizontal coordinate $k$ for the sequence starting at $n=1$.|Halla el punto de abscisa $k$ en la gráfica de la sucesión que empieza en $n=1$.`,
    '4 3 6;2 7 9;6 5 8;5 9 11;3 4 7;8 5 10',
    T`a_n=(-1)^n(@1n-@2),\quad k=@3`,(a,b,k)=>T`(${k},${(-1)**k*(a*k-b)})`);
  s(2,T`Calcola $a_5$ applicando la ricorrenza per $n\ge1$.|Compute $a_5$ by applying the recurrence for $n\ge1$.|Calcula $a_5$ aplicando la recurrencia para $n\ge1$.`,
    '4 7 2;5 -3 3;7 8 4;3 6 3;-2 5 2;8 1 4;6 5 3',
    T`a_1=@1,\quad a_2=@2,\quad a_{n+2}=a_{n+1}-@3a_n`,
    (a,b,c)=>{for(let k=3;k<=5;k++)[a,b]=[b,b-c*a];return b},
    T`a_3=5-3\cdot6=-13;a_4=-13-3\cdot5=-28;a_5=-28-3(-13)`,
    T`Usa ogni volta gli ultimi due termini, moltiplicando per tre il meno recente. L’ultima sottrazione diventa una somma. Controlla tornando indietro con $11+3(-13)=-28$.|Use the last two terms each time, multiplying the earlier one by three. The last subtraction becomes an addition. Check backwards with $11+3(-13)=-28$.|Usa en cada paso los dos últimos términos, multiplicando por tres el anterior de los dos. La última resta se convierte en suma. Comprueba hacia atrás con $11+3(-13)=-28$.`);
  s(3,T`La regola vale per $n\ge1$. Ricostruisci il primo termine a partire dal quarto.|The rule holds for $n\ge1$. Recover the first term from the fourth.|La regla vale para $n\ge1$. Recupera el primer término a partir del cuarto.`,
    '2 3 4;3 2 5;4 7 -2;2 11 8;5 3 1;3 5 -4;2 5 6',
    (a,b,c)=>T`a_{n+1}=${a}a_n-${b}n,\qquad a_4=${a**3*c-b*(a*a+2*a+3)}`,
    (a,b,c)=>'a_1='+c,
    T`a_n=\dfrac{a_{n+1}+5n}2;a_3=\dfrac{-7+15}2=4,\qquad a_2=\dfrac{4+10}2=7;a_1=\dfrac{7+5}2`,
    T`Isola il termine precedente e usa gli indici tre, due, uno in quest’ordine. Il coefficiente di $a_n$ è diverso da zero, quindi ogni passo ha un’unica risposta. Verifica l’ultimo dato con $2\cdot4-15=-7$.|Isolate the preceding term and use indices three, two, one in order. The coefficient of $a_n$ is nonzero, so each step has a unique answer. Check the last value with $2\cdot4-15=-7$.|Despeja el término anterior y usa los índices tres, dos, uno en ese orden. El coeficiente de $a_n$ es distinto de cero, así que cada paso tiene una única respuesta. Comprueba el último dato con $2\cdot4-15=-7$.`);

  parte('estremi','Estremi e monotonia|Extrema and monotonicity|Extremos y monotonía',['successione-monotona','successione-limitata','monotonia-definitiva']);
  s(1,T`Per $n\ge1$ indica il massimo della successione e l’indice in cui si raggiunge.|For $n\ge1$ give the maximum of the sequence and the index where it is attained.|Para $n\ge1$ indica el máximo de la sucesión y el índice en que se alcanza.`,
    '4 12 3;8 15 2;5 7 4;2 9 5;6 14 6;7 18 2',
    T`a_n=@1+\dfrac{@2}{n+@3}`,(a,b,c)=>T`M=${fr(a*(1+c)+b,c+1)},\quad n=1`);
  s(2,T`Per $n\ge1$ trova il minimo $m$ e il massimo $M$ separando indici pari e dispari.|For $n\ge1$ find the minimum $m$ and maximum $M$ by separating even and odd indices.|Para $n\ge1$ halla el mínimo $m$ y el máximo $M$ separando índices pares e impares.`,
    '6 12 2;5 15 4;8 20 3;4 18 5;7 14 6;3 16 1;9 24 2',
    T`a_n=@1+(-1)^n\dfrac{@2}{n+@3}`,(a,b,c)=>T`m=${fr(a*(c+1)-b,c+1)},\quad M=${fr(a*(c+2)+b,c+2)}`,
    T`a_1=9-\dfrac{24}3=1,\quad a_2=9+\dfrac{24}4=15;\lvert a_n-9\rvert=\dfrac{24}{n+2};n\ge3\quad\Rightarrow\quad\lvert a_n-9\rvert\le\dfrac{24}{5}<6`,
    T`Il primo indice dispari dà lo scarto negativo più grande in valore assoluto, il primo pari quello positivo più grande. Dal terzo termine la distanza da nove è inferiore a sei, quindi nessun termine successivo esce dagli estremi trovati.|The first odd index gives the largest negative deviation in magnitude and the first even index gives the largest positive deviation. From the third term the distance from nine is less than six, so no later value lies outside these bounds.|El primer índice impar da la mayor desviación negativa en valor absoluto y el primer par la mayor positiva. Desde el tercer término la distancia a nueve es menor que seis, así que ningún valor posterior queda fuera de estos extremos.`);
  s(3,T`Trova il minimo indice intero $N\ge1$ tale che $a_{n+1}>a_n$ per ogni $n\ge N$.|Find the least integer index $N\ge1$ such that $a_{n+1}>a_n$ for every $n\ge N$.|Halla el menor índice entero $N\ge1$ tal que $a_{n+1}>a_n$ para todo $n\ge N$.`,
    '7 6;12 1;9 5;14 12;16 9;19 7;11 8',
    T`a_n=n^2-@1n+@2`,(a,b)=>'N='+(Math.floor((a-1)/2)+1),
    T`a_{n+1}-a_n=(n+1)^2-n^2-11=2n-10;2n-10>0\quad\Longleftrightarrow\quad n>5;a_5=a_6=-22,\quad a_7=-20`,
    T`La differenza tra termini consecutivi deve essere positiva. È crescente, quindi dopo il primo indice valido la condizione resta vera. Il pareggio tra quinto e sesto termine esclude l’indice cinque.|The difference of consecutive terms must be positive. It increases, so once the condition holds it stays true. Equality of the fifth and sixth terms rules out index five.|La diferencia entre términos consecutivos debe ser positiva. Es creciente, así que una vez cumplida la condición seguirá siendo válida. El empate entre el quinto y el sexto término excluye el índice cinco.`);

  parte('induzione','Somme e induzione|Sums and induction|Sumas e inducción',['principio-induzione','somma-primi-naturali','somma-quadrati','disuguaglianza-bernoulli']);
  s(1,T`Calcola la somma usando le formule per i naturali e per i loro quadrati.|Evaluate the sum using the formulas for natural numbers and their squares.|Calcula la suma con las fórmulas de los naturales y de sus cuadrados.`,
    '8 2;12 3;15 4;11 7;18 5;20 9',
    T`\sum_{k=1}^{@1} k(k+@2)`,(n,c)=>n*(n+1)*(2*n+1+3*c)/6);
  s(2,T`Usa la stima di Bernoulli $(1+x)^n\ge1+nx$ con $x=q-1$. Trova il minimo intero positivo $n$ per cui la sola stima garantisce $q^n>M$.|Use Bernoulli’s bound $(1+x)^n\ge1+nx$ with $x=q-1$. Find the least positive integer $n$ for which the bound alone guarantees $q^n>M$.|Usa la cota de Bernoulli $(1+x)^n\ge1+nx$ con $x=q-1$. Halla el menor entero positivo $n$ para el que la cota por sí sola garantiza $q^n>M$.`,
    '2 5;5 8;4 6;8 9;12 4;6 3;15 7',
    (p,m)=>T`q=${dec(1+p/100)},\qquad M=${m}`,(p,m)=>Math.floor(100*(m-1)/p)+1,
    T`x=0{,}15,\qquad 1+0{,}15n>7;n>\dfrac6{0{,}15}=40;1+0{,}15\cdot41=7{,}15`,
    T`Confronta la stima inferiore con la soglia richiesta. A quaranta la stima dà soltanto sette. L’intero successivo basta. Stai cercando il primo indice certificato da questa stima, che può essere più grande di quello della potenza effettiva.|Compare the lower bound with the target. At forty the bound gives only seven. The next integer works. You are finding the first index certified by this bound, which can exceed the first index for the actual power.|Compara la cota inferior con el umbral. Para cuarenta la cota solo da siete. El entero siguiente basta. Buscas el primer índice garantizado por esta cota, que puede superar al primero de la potencia real.`);
  s(3,T`Trova $c$ e verifica per induzione che $a_n=c+b\,r^{n-1}$ per ogni $n\ge1$ con i dati assegnati.|Find $c$ and verify by induction that $a_n=c+b\,r^{n-1}$ for every $n\ge1$ with the given data.|Halla $c$ y comprueba por inducción que $a_n=c+b\,r^{n-1}$ para todo $n\ge1$ con los datos dados.`,
    '3 4 7;2 9 3;4 2 5;5 7 2;3 5 6;2 8 4;4 5 3',
    (r,b,c)=>T`r=${r},\quad b=${b},\quad a_1=${c+b},\quad a_{n+1}=${r}a_n-${c*(r-1)}`,
    (r,b,c)=>T`c=${c},\qquad a_n=${c}+${b}\cdot${r}^{n-1}`,
    T`8=c+5\cdot4^0\quad\Rightarrow\quad c=3;a_n=3+5\cdot4^{n-1}\quad\Rightarrow\quad a_{n+1}=4(3+5\cdot4^{n-1})-9;a_{n+1}=12-9+5\cdot4^n=3+5\cdot4^n`,
    T`Il primo dato determina la costante e verifica il passo base. Sostituisci l’ipotesi sul termine di indice $n$ nella ricorrenza. Ottieni la formula con indice $n+1$, quindi l’induzione è completa. Controlla con $a_2=32-9=23$.|The initial value determines the constant and verifies the base case. Substitute the hypothesis for index $n$ into the recurrence. This gives the formula at $n+1$, completing the induction. Check with $a_2=32-9=23$.|El dato inicial determina la constante y verifica el caso base. Sustituye la hipótesis para el índice $n$ en la recurrencia. Obtienes la fórmula para $n+1$ y completas la inducción. Comprueba con $a_2=32-9=23$.`);


  parte('differenze','Progressioni aritmetiche|Arithmetic sequences|Progresiones aritméticas',['progressione-aritmetica','termine-generale-aritmetica','media-aritmetica','termini-equidistanti-aritmetica','somma-aritmetica']);
  s(1,T`Fra $A$ e $B$ si inseriscono $k$ termini per formare una progressione aritmetica. Scrivi la ragione $d$ e il primo numero inserito.|Between $A$ and $B$ insert $k$ terms to form an arithmetic sequence. Give the common difference $d$ and the first inserted value.|Entre $A$ y $B$ se insertan $k$ términos para formar una progresión aritmética. Indica la diferencia $d$ y el primer valor insertado.`,
    '14 -6 3;-8 10 5;5 19 3;11 5 4;9 54 8;-7 21 6',
    T`A=@1,\qquad B=@2,\qquad k=@3`,(a,b,k)=>T`d=${fr(b-a,k+1)},\quad a_2=${fr(a*k+b,k+1)}`);
  s(2,T`In una progressione aritmetica due termini sono noti. Trova $a_1$ e la ragione $d$.|Two terms of an arithmetic sequence are known. Find $a_1$ and the common difference $d$.|Se conocen dos términos de una progresión aritmética. Halla $a_1$ y la diferencia $d$.`,
    '3 6 8 26;5 19 9 7;4 13 10 22;6 3 12 -9;7 -9 11 5;8 21 13 21;4 8 10 23',
    T`a_{@1}=@2,\qquad a_{@3}=@4`,
    (i,a,j,b)=>T`a_1=${fr(a*(j-1)-b*(i-1),j-i)},\quad d=${fr(b-a,j-i)}`,
    T`a_{10}-a_4=(10-4)d;\quad6d=23-8=15,\qquad d=\dfrac52;a_1=8-3\cdot\dfrac52`,
    T`Dal quarto al decimo termine ci sono sei incrementi uguali. Per tornare al primo ne sottrai tre dal quarto. Verifica il termine più lontano con $\dfrac12+9\cdot\dfrac52=23$.|Six equal increments lead from term four to term ten. Subtract three of them from term four to recover the first. Check the last given term with $\dfrac12+9\cdot\dfrac52=23$.|Hay seis incrementos iguales del cuarto al décimo término. Resta tres al cuarto para volver al primero. Comprueba el dato más lejano con $\dfrac12+9\cdot\dfrac52=23$.`);
  s(3,T`In una progressione aritmetica è nota la somma di due termini. Calcola $S_N$ senza ricavare la ragione.|The sum of two terms in an arithmetic sequence is known. Compute $S_N$ without finding the common difference.|En una progresión aritmética se conoce la suma de dos términos. Calcula $S_N$ sin hallar la diferencia.`,
    '3 14 29;7 19 -8;5 12 23;9 20 13;8 14 18;4 17 33;6 15 27',
    (i,j,a)=>T`a_{${i}}+a_{${j}}=${a},\qquad N=${i+j-1}`,(i,j,a)=>fr((i+j-1)*a,2),
    T`6+15=21=1+20;a_1+a_{20}=a_6+a_{15}=27;S_{20}=\dfrac{20}2(a_1+a_{20})=10\cdot27`,
    T`Le coppie di indici con la stessa somma danno la stessa somma dei termini. Usa quindi la coppia degli estremi. Il controllo si ottiene raggruppando direttamente i venti addendi in dieci coppie da ventisette.|Pairs of indices with equal sums give equal sums of terms. Use the pair of endpoints. Check directly by grouping the twenty terms into ten pairs worth twenty-seven each.|Las parejas de índices con la misma suma dan la misma suma de términos. Usa la pareja de extremos. Comprueba agrupando los veinte sumandos en diez parejas de veintisiete cada una.`);

  parte('rapporti','Progressioni geometriche|Geometric sequences|Progresiones geométricas',['progressione-geometrica','termine-generale-geometrica','media-geometrica','andamento-geometrica']);
  s(1,T`In una progressione geometrica di ragione $q$ calcola $a_k$ a partire dal terzo termine.|For a geometric sequence with common ratio $q$, compute $a_k$ from the third term.|En una progresión geométrica de razón $q$ calcula $a_k$ a partir del tercer término.`,
    '7 -2 6;-4 3 7;11 -3 5;24 -2 1;18 3 2;40 -2 2',
    T`a_3=@1,\qquad q=@2,\qquad k=@3`,(a,q,k)=>k>=3?a*q**(k-3):fr(a,q**(3-k)));
  s(2,T`Inserisci due medi geometrici positivi fra $A$ e $B$, in quest’ordine.|Insert two positive geometric means between $A$ and $B$ in this order.|Inserta dos medios geométricos positivos entre $A$ y $B$ en ese orden.`,
    '5 40;81 3;4 108;56 7;3 192;135 5;16 54',
    T`A=@1,\qquad B=@2`,
    (a,b)=>{const q=Math.cbrt(b/a);return T`a_2=${dec(a*q)},\qquad a_3=${dec(a*q*q)}`},
    T`54=16q^3,\quad q^3=\dfrac{27}8;q=\dfrac32,\qquad 16\cdot\dfrac32=24;24\cdot\dfrac32=36`,
    T`Due termini interni dividono il percorso in tre moltiplicazioni uguali. Estrai la radice cubica del rapporto fra gli estremi e applicala in successione. L’ultimo passaggio dà $36\cdot\dfrac32=54$.|Two inserted terms require three equal multiplications. Take the cube root of the ratio of the endpoints and apply it in succession. The final step gives $36\cdot\dfrac32=54$.|Dos términos interiores requieren tres multiplicaciones iguales. Extrae la raíz cúbica del cociente de los extremos y aplícala sucesivamente. El último paso da $36\cdot\dfrac32=54$.`);
  s(3,T`Trova tutte le ragioni reali $q$ compatibili con i due termini geometrici. Usa l’insieme vuoto se non esistono.|Find all real common ratios $q$ consistent with the two terms of a geometric sequence. Use the empty set if none exist.|Halla todas las razones reales $q$ compatibles con los dos términos geométricos. Usa el conjunto vacío si no existen.`,
    '3 7 2 3;4 5 3 -2;2 9 2 -3;5 -4 4 2;3 -5 3 3;6 3 4 -2;4 7 4 3',
    (i,a,j,r)=>T`a_{${i}}=${a},\qquad a_{${i+j}}=${a*Math.sign(r)*Math.abs(r)**j}`,
    (i,a,j,r)=>j%2?T`\{${r}\}`:r>0?T`\{-${r},${r}\}`:T`\varnothing`,
    T`a_8=a_4q^4\quad\Rightarrow\quad q^4=\dfrac{567}7=81;(q^2)^2=81,\quad q^2=9;q=-3\quad\lor\quad q=3`,
    T`Dividi i termini e usa come esponente la differenza degli indici. Poiché il quadrato è non negativo, scarta il valore meno nove per il quadrato. Entrambi i segni della ragione superano il controllo $7(\pm3)^4=567$.|Divide the terms and use the index difference as exponent. Since a square is nonnegative, discard minus nine for the square. Both possible signs pass the check $7(\pm3)^4=567$.|Divide los términos y usa como exponente la diferencia de índices. Como un cuadrado es no negativo, descarta menos nueve como valor del cuadrado. Ambos signos superan la comprobación $7(\pm3)^4=567$.`);

  parte('somma-prodotto','Somme e prodotti geometrici|Geometric sums and products|Sumas y productos geométricos',['somma-geometrica','prodotto-geometrica','somma-geometrica-infinita']);
  s(1,T`Calcola la somma dei primi $n$ termini della progressione geometrica, controllando se $q=1$.|Sum the first $n$ terms of the geometric sequence, checking whether $q=1$.|Suma los primeros $n$ términos de la progresión geométrica comprobando si $q=1$.`,
    '4 -2 6;9 1 11;3 -3 5;6 2 8;-4 3 4;7 -1 8',
    T`a_1=@1,\qquad q=@2,\qquad n=@3`,(a,q,n)=>q===1?n*a:a*(1-q**n)/(1-q));
  s(2,T`La progressione geometrica ha termini positivi. Calcola il prodotto $P_n$ dei primi $n$ termini dagli estremi indicati.|The geometric sequence has positive terms. Compute the product $P_n$ of the first $n$ terms from the given endpoints.|La progresión geométrica tiene términos positivos. Calcula el producto $P_n$ de los primeros $n$ términos a partir de los extremos dados.`,
    '2 16 4;3 48 5;1 32 6;16 2 4;9 1 3;5 40 4;2 32 5',
    T`a_1=@1,\qquad a_{@3}=@2`,
    (a,b,n)=>(a*b)**(n/2),
    T`a_1a_5=a_2a_4=2\cdot32=64;a_3^2=64\quad\Rightarrow\quad a_3=8;P_5=64^2\cdot8`,
    T`Accoppia i termini equidistanti dagli estremi. Il centrale ha quadrato uguale al prodotto di ciascuna coppia e si prende positivo. Verifica con la progressione $2,4,8,16,32$ di ragione due.|Pair terms equally far from the endpoints. The square of the middle term equals each pair product, and the term is positive. Check with the sequence $2,4,8,16,32$ of common ratio two.|Empareja los términos equidistantes de los extremos. El cuadrado del término central coincide con cada producto y se toma la raíz positiva. Comprueba con la progresión $2,4,8,16,32$ de razón dos.`);
  s(3,T`Una progressione geometrica ha primo termine $a_1$ e somma infinita $S$. Trova la ragione reale o indica che nessuna è possibile.|A geometric sequence has first term $a_1$ and infinite sum $S$. Find the real common ratio or indicate that none is possible.|Una progresión geométrica tiene primer término $a_1$ y suma infinita $S$. Halla la razón real o indica que ninguna es posible.`,
    '9 12;15 10;14 7;7 21;9 -18;-20 -15;16 8',
    T`a_1=@1,\qquad S=@2`,
    (a,s)=>Math.abs(s-a)<Math.abs(s)?'q='+fr(s-a,s):T`\varnothing`,
    T`\lvert q\rvert<1,\quad 8=\dfrac{16}{1-q};1-q=2\quad\Rightarrow\quad q=-1;S_1=16,\quad S_2=0,\quad S_3=16,\quad S_4=0`,
    T`La formula per la somma infinita richiede un rapporto di modulo minore di uno. L’unico candidato viola la condizione. Le somme parziali oscillano fra zero e sedici e non si avvicinano a otto.|The infinite sum formula requires a ratio of absolute value below one. The only candidate fails this test. Partial sums alternate between zero and sixteen and do not approach eight.|La fórmula de la suma infinita exige una razón de valor absoluto menor que uno. El único candidato incumple esta condición. Las sumas parciales oscilan entre cero y dieciséis y no se acercan a ocho.`);


  parte('capitali','Interessi e versamenti|Interest and deposits|Intereses y aportaciones',['interesse-semplice','interesse-composto','rate-costanti']);
  s(1,T`Con interesse semplice al tasso annuo $i$, il montante passa da $M_2$ a $M_5$ euro. Trova il capitale iniziale $C$ in euro e $i$ in percentuale.|With simple interest at annual rate $i$, the balance moves from $M_2$ to $M_5$ euros. Find the initial principal $C$ in euros and $i$ as a percentage.|Con interés simple al tipo anual $i$, el saldo pasa de $M_2$ a $M_5$ euros. Halla el capital inicial $C$ en euros e $i$ en porcentaje.`,
    '1200 3;2400 4;800 6;1500 2;1750 4;3200 5',
    (c,i)=>T`M_2=${c*(100+2*i)/100},\qquad M_5=${c*(100+5*i)/100}`,
    (c,i)=>T`C=${c},\qquad i=${i}\,\%`);
  s(2,T`Per lo stesso capitale $C$ in euro e tasso annuo $i$, di quanti euro il montante composto supera quello semplice dopo tre anni? La capitalizzazione è annua.|For the same principal $C$ in euros and annual rate $i$, how many euros more does compound interest yield than simple interest after three years? Compounding is annual.|Para el mismo capital $C$ en euros y tipo anual $i$, ¿en cuántos euros supera el saldo compuesto al simple al cabo de tres años? La capitalización es anual.`,
    '10000 3;5000 4;4000 5;2500 6;1250 8;1800 10;2500 4',
    T`C=@1,\qquad i=@2\,\%`,
    (c,i)=>c*i*i*(300+i)/1e6,
    T`M_{\mathrm c}=2500(1{,}04)^3=2812{,}16;M_{\mathrm s}=2500(1+3\cdot0{,}04)=2800;M_{\mathrm c}-M_{\mathrm s}=2812{,}16-2800`,
    T`Con l’interesse composto si moltiplica ogni anno per lo stesso fattore. Con quello semplice si aggiunge ogni anno lo stesso importo. Il vantaggio è positivo e si controlla sviluppando la differenza $2500(3i^2+i^3)$.|With compound interest multiply by the same factor every year. With simple interest add the same amount every year. The gain is positive and can be checked by expanding the difference as $2500(3i^2+i^3)$.|Con interés compuesto se multiplica por el mismo factor cada año. Con interés simple se añade la misma cantidad anual. La ventaja es positiva y se comprueba desarrollando la diferencia $2500(3i^2+i^3)$.`);
  s(3,T`A fine anno si versano $R$ euro per tre anni su un conto inizialmente vuoto al tasso composto annuo $i$. Trova i soli interessi in euro subito dopo il terzo versamento.|At each year end for three years, $R$ euros are deposited into an initially empty account at annual compound rate $i$. Find just the interest in euros immediately after deposit three.|Al final de cada año durante tres años se ingresan $R$ euros en una cuenta inicialmente vacía al tipo compuesto anual $i$. Halla solo los intereses en euros justo después del tercer ingreso.`,
    '400 3;650 4;1200 2;240 5;500 6;750 8;900 4',
    T`R=@1,\qquad i=@2\,\%`,
    (r,i)=>r*i*(300+i)/10000,
    T`V=900(1{,}04)^2+900(1{,}04)+900;V=973{,}44+936+900=2809{,}44;I=2809{,}44-3\cdot900`,
    T`Il primo versamento produce interessi per due anni, il secondo per uno e il terzo per zero. Sottrai le tre quote versate. Verifica sommando gli interessi separati $73{,}44+36=109{,}44$.|The first deposit earns interest for two years, the second for one and the third for zero. Subtract the three deposits. Check by adding the individual interest amounts $73{,}44+36=109{,}44$.|El primer ingreso genera intereses durante dos años, el segundo durante uno y el tercero durante cero. Resta los tres ingresos. Comprueba sumando los intereses por separado $73{,}44+36=109{,}44$.`);

  parte('riduzioni','Figure e somme residue|Figures and remaining sums|Figuras y sumas restantes',['quadrati-inscritti','potenze-qn','somma-geometrica-infinita']);
  s(1,T`Il primo quadrato ha lato $L$ in centimetri. Ogni nuovo quadrato unisce i punti medi dei lati del precedente. Trova l’area in centimetri quadrati del quadrato di posto $k$.|The first square has side $L$ in centimetres. Each new square joins the midpoints of the previous sides. Find the area in square centimetres of square number $k$.|El primer cuadrado tiene lado $L$ en centímetros. Cada nuevo cuadrado une los puntos medios de los lados del anterior. Halla el área en centímetros cuadrados del cuadrado de lugar $k$.`,
    '12 5;10 4;18 6;14 3;16 7;9 4',
    T`L=@1,\qquad k=@2`,(l,k)=>fr(l*l,2**(k-1)));
  s(2,T`Un foglio di area $A$ in centimetri quadrati viene dimezzato più volte, conservando una sola metà ogni volta. Qual è il minimo numero di tagli per scendere sotto $B$ centimetri quadrati?|A sheet of area $A$ in square centimetres is repeatedly halved, keeping one half each time. What is the least number of cuts needed to go below $B$ square centimetres?|Una hoja de área $A$ en centímetros cuadrados se divide en mitades conservando solo una mitad cada vez. ¿Cuál es el mínimo número de cortes para bajar de $B$ centímetros cuadrados?`,
    '360 45;420 14;560 18;960 15;450 8;275 22;640 20',
    T`A=@1,\qquad B=@2`,(a,b)=>{let n=0;while(a>=b){a/=2;n++}return n},
    T`A_n=\dfrac{640}{2^n},\qquad A_n<20;2^n>32=2^5\quad\Rightarrow\quad n>5;A_5=20,\qquad A_6=10`,
    T`Il foglio intero corrisponde a zero tagli. Ogni taglio dimezza l’area. Al quinto taglio la soglia è raggiunta ma la disuguaglianza è stretta, quindi serve un altro taglio.|The uncut sheet corresponds to zero cuts. Each cut halves the area. The fifth cut reaches the threshold, but the inequality is strict, so one more cut is needed.|La hoja entera corresponde a cero cortes. Cada corte reduce el área a la mitad. El quinto alcanza el umbral, pero la desigualdad es estricta, así que hace falta otro corte.`);
  s(3,T`Una spezzata infinita ha primo segmento lungo $L$ metri. Ogni segmento ha la lunghezza del precedente divisa per $d$. Quanti metri restano da percorrere subito dopo i primi $k$ segmenti?|An infinite polygonal path starts with a segment of length $L$ metres. Each segment has the previous length divided by $d$. How many metres remain after completing the first $k$ segments?|Una línea poligonal infinita empieza con un segmento de $L$ metros. Cada segmento mide la longitud del anterior dividida por $d$. ¿Cuántos metros quedan tras recorrer los primeros $k$ segmentos?`,
    '72 3 2;48 2 5;125 5 3;84 4 2;135 3 4;50 2 4;81 3 3',
    T`L=@1,\qquad d=@2,\qquad k=@3`,(l,d,k)=>fr(l,(d-1)*d**(k-1)),
    T`a_4=\dfrac{81}{3^3}=3,\qquad q=\dfrac13;S_{\mathrm r}=3+1+\dfrac13+\dots;S_{\mathrm r}=\dfrac{3}{1-\dfrac13}`,
    T`La parte residua comincia con il quarto segmento. Somma la progressione infinita di ragione inferiore a uno. La lunghezza totale è $\dfrac{243}2$ e togliendo $81+27+9=117$ ritrovi il risultato.|The remaining path starts with segment four. Sum the infinite progression whose ratio is below one. The total length is $\dfrac{243}2$ and subtracting $81+27+9=117$ confirms the answer.|El recorrido restante empieza en el cuarto segmento. Suma la progresión infinita de razón menor que uno. La longitud total es $\dfrac{243}2$ y al restar $81+27+9=117$ se confirma el resultado.`);
}
