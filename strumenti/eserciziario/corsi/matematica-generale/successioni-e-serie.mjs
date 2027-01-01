export default function({parte,gruppo,es,guida}){
 const T=String.raw;
 const dati=[[2,5,3],[3,7,2],[4,9,5],[5,8,2],[6,11,4],[7,13,3],[8,12,2]];
 // Sei casi per gruppo. L’ultima terna serve solo agli esempi guidati.
 function s(l,t,caso,nota){
  gruppo(t);
  for(const [a,b,k] of dati.slice(0,6)){
   const [q,r]=caso(a,b,k);
   es(l,q,String(r));
  }
  if(nota){
   const [q,r,...passi]=caso(...dati[6]);
   guida(t,[q,...passi,String(r)],nota);
  }
 }
 const q=(a,b)=>{
  const gcd=(x,y)=>y?gcd(y,x%y):x,d=gcd(Math.abs(a),b);
  return d===b?String(a/b):(a<0?'-':'')+T`\dfrac{${Math.abs(a)/d}}{${b/d}}`;
 };
 const add=a=>a<0?String(a):a?'+'+a:'';
 const mult=a=>a===1?'':String(a);

 parte('termini','Termini, estremi e monotonia|Terms, bounds and monotonicity|Términos, cotas y monotonía',['successione','successione-monotona']);
 s(1,T`Per $n\ge1$ calcolare il termine indicato.|For $n\ge1$ evaluate the indicated term.|Para $n\ge1$ calcular el término indicado.`,
 (a,b,k)=>[T`u_n=${b}+(-1)^n(${k}n-1),\quad n=${a}`,T`u_{${a}}=${b+(-1)**a*(k*a-1)}`]);
 s(2,T`Calcolare $u_4$ con la relazione ricorsiva per $n\ge1$.|Find $u_4$ using the recurrence for $n\ge1$.|Calcular $u_4$ con la recurrencia para $n\ge1$.`,
 (a,b)=>[T`u_1=${a},\quad u_{n+1}=${b}-2u_n`,T`u_4=${3*b-8*a}`,
 T`u_2=${b}-2\cdot ${a}=${b-2*a}`,T`u_3=${b}-2(${b-2*a})=${4*a-b}`,T`u_4=${b}-2\cdot ${4*a-b}`],
 T`Ogni passo usa il termine appena calcolato. Al secondo passaggio si sottrae un numero negativo. A ritroso, dimezzando la differenza tra dodici e l’ultimo termine si ritrova il terzo.|Each step uses the term just computed. In the second step a negative number is subtracted. Working backwards, half the difference between twelve and the last term recovers the third.|Cada paso usa el término recién calculado. En el segundo paso se resta un número negativo. En sentido inverso, la mitad de la diferencia entre doce y el último término reproduce el tercero.`);
 s(2,T`Per $n\ge1$ calcolare $\inf u_n$ e $\sup u_n$ in quest’ordine.|For $n\ge1$ find $\inf u_n$ and $\sup u_n$ in that order.|Para $n\ge1$ hallar $\inf u_n$ y $\sup u_n$ en ese orden.`,
 (a,b,k)=>[T`u_n=${b}-\dfrac{${a}}{n+${k}}`,T`\left(${q(b*(k+1)-a,k+1)},${b}\right)`]);
 s(3,T`Trovare il minimo indice intero $N\ge1$ per cui $u_{n+1}>u_n$ per ogni $n\ge N$.|Find the smallest integer $N\ge1$ such that $u_{n+1}>u_n$ for every $n\ge N$.|Hallar el menor entero $N\ge1$ tal que $u_{n+1}>u_n$ para todo $n\ge N$.`,
 (a,b)=>[T`u_n=n^2-${2*a+1}n+${b}`,T`N=${a+1}`,
 T`u_{n+1}-u_n=2n+1-${2*a+1}`,T`2n-${2*a}>0\iff n>${a}`],
 T`Il termine costante si elimina nella differenza. L’indice cercato è il primo intero oltre la soglia stretta. All’indice precedente la differenza è zero, quindi anticipare la soglia violerebbe la richiesta.|The constant cancels in the difference. Take the first integer strictly beyond the threshold. At the previous index the difference is zero, so an earlier start fails the condition.|El término constante se cancela en la diferencia. Toma el primer entero que supera estrictamente el umbral. En el índice anterior la diferencia es cero, de modo que empezar antes incumpliría la condición.`);

 parte('aritmetiche','Progressioni aritmetiche|Arithmetic progressions|Progresiones aritméticas',['progressione-aritmetica','somma-aritmetica']);
 s(1,T`Data una progressione aritmetica di ragione $d$, trovare $u_1$.|For an arithmetic progression of common difference $d$, find $u_1$.|Dada una progresión aritmética de diferencia $d$, hallar $u_1$.`,
 (a,b,k)=>[T`u_{${b}}=${a*k},\qquad d=-${k}`,T`u_1=${a*k+(b-1)*k}`]);
 s(2,T`Dai due termini della progressione aritmetica ricavare $d$ e $u_1$.|Use the two terms of an arithmetic progression to find $d$ and $u_1$.|A partir de dos términos de una progresión aritmética hallar $d$ y $u_1$.`,
 (a,b,k)=>[T`u_{${a}}=${b},\quad u_{${b}}=${b+(b-a)*k}`,T`d=${k},\quad u_1=${b-(a-1)*k}`,
 T`(${b}-${a})d=${b+(b-a)*k}-${b}`,T`u_1=${b}-(${a}-1)\cdot ${k}`],
 T`La differenza degli indici conta i passi. Dividi l’incremento per quel numero e torna al primo termine. Dopo undici passi dal primo termine si ottiene venti, come richiesto.|The index difference counts the steps. Divide the increase by that count and work back to the first term. Eleven steps from the first term give twenty as required.|La diferencia entre los índices cuenta los pasos. Divide el incremento por ese número y vuelve al primer término. Tras once pasos desde el primero se obtiene veinte, como se pedía.`);
 s(2,'Sommare solo i termini compresi fra gli indici assegnati, estremi inclusi.|Sum only the terms between the stated indices, including both endpoints.|Sumar solo los términos comprendidos entre los índices indicados, incluidos ambos extremos.',
 (a,b,k)=>[T`\sum_{j=${a}}^{${b}}(${k}j+${a})`,(b-a+1)*(k*(a+b)+2*a)/2]);
 s(3,T`Il primo mese un negozio vende $u_1$ unità. Ogni mese ne vende $d$ in più rispetto al precedente. Dopo quanti mesi interi raggiunge il totale $S$?|A shop sells $u_1$ units in month one. Each month sales increase by $d$ units over the previous month. After how many full months does cumulative sales volume reach $S$?|El primer mes una tienda vende $u_1$ unidades. Cada mes vende $d$ más que el anterior. ¿Tras cuántos meses completos alcanza el total $S$?`,
 (a,b,k)=>[T`u_1=${10*a},\quad d=${2*k},\quad S=${b*(10*a+(b-1)*k)}`,T`n=${b}`,
 T`S_n=\dfrac n2[${20*a}+${2*k}(n-1)]`,T`${k}n^2+${10*a-k}n-${b*(10*a+(b-1)*k)}=0`,T`(n-${b})(${k}n+${10*a+k*(b-1)})=0`],
 T`Somma la progressione mensile e conserva la sola radice positiva. Nel dodicesimo mese si vendono $124$ unità. La media fra il primo e l’ultimo valore, moltiplicata per dodici, dà $1224$ unità.|Sum the monthly progression and keep the only positive root. Month twelve brings $124$ units. The average of the first and last values times twelve gives $1224$ units.|Suma la progresión mensual y conserva la única raíz positiva. En el duodécimo mes se venden $124$ unidades. La media entre el primer y el último valor multiplicada por doce da $1224$ unidades.`);

 parte('geometriche','Ragione e somme finite|Common ratio and finite sums|Razón y sumas finitas',['progressione-geometrica','somma-geometrica']);
 s(1,T`Calcolare $u_5$ nella progressione geometrica di ragione $q$.|Find $u_5$ in the geometric progression with ratio $q$.|Calcular $u_5$ en la progresión geométrica de razón $q$.`,
 (a,b,k)=>[T`u_2=${b},\quad q=-${k}`,T`u_5=${-b*k**3}`]);
 s(2,T`Trovare tutte le possibili ragioni reali $q$ di una progressione geometrica con i due termini dati.|Find all possible real ratios $q$ of a geometric progression with these two terms.|Hallar todas las razones reales posibles $q$ de una progresión geométrica con estos dos términos.`,
 (a,b,k)=>[T`u_{${a}}=${b},\quad u_{${a+2}}=${b*k*k}`,T`q=\pm ${k}`,
 T`u_{${a+2}}=q^2 u_{${a}}`,T`q^2=\dfrac{${b*k*k}}{${b}}=${k*k}`],
 T`I posti differiscono di due, quindi il rapporto determina il quadrato della ragione. Entrambi i segni sono ammissibili. Il termine intermedio può valere ventiquattro oppure meno ventiquattro e il successivo vale sempre quarantotto.|The terms are two steps apart, so their quotient fixes the square of the ratio. Both signs work. The middle term may be twenty-four or minus twenty-four and the next is always forty-eight.|Los índices distan dos pasos y el cociente fija el cuadrado de la razón. Ambos signos son admisibles. El término intermedio puede ser veinticuatro o menos veinticuatro y el siguiente siempre es cuarenta y ocho.`);
 s(2,'Calcolare la somma geometrica finita.|Evaluate the finite geometric sum.|Calcular la suma geométrica finita.',
 (a,b,k)=>[T`\sum_{j=0}^{${k}}${b}\left(-\dfrac{1}{${a}}\right)^j`,q(b*(a**(k+1)-(-1)**(k+1))/(a+1),a**k)]);
 s(3,T`Un bene vale inizialmente $V_0$ euro e perde ogni anno la frazione $s$ del valore di inizio anno. Trovare il primo anno alla cui fine il valore è strettamente inferiore a $B$ euro.|An asset starts at $V_0$ euros and loses fraction $s$ of its opening value each year. Find the first year ending strictly below $B$ euros.|Un bien vale inicialmente $V_0$ euros y pierde cada año la fracción $s$ de su valor inicial de ese año. Hallar el primer año que termina con valor estrictamente inferior a $B$ euros.`,
 (a,b,k)=>[T`V_0=${b*2**k*100},\quad s=\dfrac12,\quad B=${100*b}`,T`n=${k+1}`,
 T`V_n=${b*2**k*100}\left(\dfrac12\right)^n`,T`V_n<${100*b}\iff 2^n>${2**k}`],
 T`Il valore si dimezza a ogni passaggio. Alla fine del secondo anno coincide con la soglia e dopo il terzo vale seicento euro. La disuguaglianza è stretta, quindi conta il terzo anno.|Value halves at each step. It equals the threshold at the end of year two and falls to six hundred euros after year three. The strict inequality selects year three.|El valor se reduce a la mitad en cada paso. Al final del segundo año coincide con el umbral y al final del tercero vale seiscientos euros. La desigualdad estricta selecciona el tercer año.`);


 parte('limiti','Limiti e confronto tra successioni|Limits and comparison of sequences|Límites y comparación de sucesiones',['regole-limiti-successioni','limite-potenza','numero-e','limite-successione']);
 const ln=f=>T`\lim_{n\to+\infty}${f}`;
 s(1,'Calcolare il limite del rapporto.|Evaluate the limit of the quotient.|Calcular el límite del cociente.',
 (a,b,k)=>[ln(T`\dfrac{${a}n^2-${b}n+1}{${k}n^2+${a}}`),q(a,k)]);
 s(2,'Calcolare il limite razionalizzando.|Evaluate the limit by rationalising.|Calcular el límite racionalizando.',
 (a,b,k)=>[ln(T`\left(\sqrt{${k*k}n^2+${b}n}-${k}n\right)`),q(b,2*k),
 T`\dfrac{${b}n}{\sqrt{${k*k}n^2+${b}n}+${k}n}`,T`\dfrac{${b}}{\sqrt{${k*k}+\dfrac{${b}}n}+${k}}\longrightarrow\dfrac{${b}}{${2*k}}`],
 T`Moltiplica per la somma delle due quantità e dividi per l’indice positivo. Il denominatore tende a quattro. La differenza iniziale è positiva, come il limite ottenuto.|Multiply by the sum of the two terms and divide by the positive index. The denominator tends to four. The original difference is positive, as is its limit.|Multiplica por la suma de las dos cantidades y divide entre el índice positivo. El denominador tiende a cuatro. La diferencia inicial es positiva, al igual que el límite obtenido.`);
 s(2,'Calcolare il limite confrontando le basi delle potenze.|Find the limit by comparing the exponential bases.|Hallar el límite comparando las bases de las potencias.',
 (a,b,k)=>[ln(T`\dfrac{${a}^n-${k}\cdot ${b}^n}{${a}\cdot ${b}^n+(-1)^n}`),q(-k,a)]);
 s(3,'Calcolare il limite riconducendolo alla successione che definisce il numero di Nepero.|Use the sequence defining Euler’s number to find the limit.|Calcular el límite mediante la sucesión que define el número de Euler.',
 (a,b,k)=>[ln(T`\left(1-\dfrac{${a}}{n+${b}}\right)^{${k}n}`),T`e^{-${a*k}}`,
 T`m=n+${b},\quad ${k}n=${k}m-${k*b}`,T`\left[\left(1-\dfrac{${a}}m\right)^m\right]^{${k}}\left(1-\dfrac{${a}}m\right)^{-${k*b}}`],
 T`La base è positiva per ogni indice positivo. Con il cambio di indice la potenza interna tende a $e^{-8}$ e il fattore con esponente fisso tende a uno. Il limite è fra zero e uno come i termini.|The base is positive for every positive index. After reindexing the inner power tends to $e^{-8}$ and the fixed power tends to one. The limit lies between zero and one like the terms.|La base es positiva para todo índice positivo. Tras cambiar el índice la potencia interior tiende a $e^{-8}$ y el factor con exponente fijo tiende a uno. El límite está entre cero y uno como los términos.`);

 parte('serie','Serie geometriche e somme telescopiche|Geometric and telescoping series|Series geométricas y telescópicas',['serie','condizione-necessaria','serie-geometrica','somma-geometrica']);
 const sum=(j,t)=>T`\sum_{n=${j}}^{+\infty}${t}`;
 s(1,'Determinare il limite delle somme parziali, anche se infinito.|Find the limit of the partial sums, allowing an infinite limit.|Determinar el límite de las sumas parciales, aunque sea infinito.',
 (a,b,k)=>[sum(1,T`\dfrac{${a%2?-a:a}n+${k}}{${b}n+1}`),T`${a%2?'-':'+'}\infty`]);
 s(2,'Sommare la serie tenendo conto dell’indice iniziale.|Sum the series taking account of the starting index.|Sumar la serie teniendo en cuenta el índice inicial.',
 (a,b,k)=>[sum(k,T`${b}\left(-\dfrac1{${a}}\right)^n`),q(b*(-1)**k,a**(k-1)*(a+1)),
 T`r=-\dfrac1{${a}},\quad u_{${k}}=${q(b*(-1)**k,a**k)}`,T`S=\dfrac{u_{${k}}}{1-r}=\dfrac{${b}}{${a**k}}\cdot\dfrac{${a}}{${a+1}}`],
 T`Il modulo della ragione è minore di uno. La somma parte dal primo termine effettivo, positivo perché l’indice iniziale è pari. Il secondo termine è negativo e la somma resta inferiore al primo.|The ratio has magnitude below one. Start from the actual first term, positive because the starting index is even. The second term is negative and the sum stays below the first.|El módulo de la razón es menor que uno. El primer término efectivo es positivo porque el índice inicial es par. El segundo es negativo y la suma queda por debajo del primero.`);
 s(2,T`Calcolare il resto $S-S_N$ dopo aver sommato i termini dal primo a $N$.|Find the remainder $S-S_N$ after summing terms one through $N$.|Calcular el resto $S-S_N$ tras sumar los términos desde el primero hasta $N$.`,
 (a,b,k)=>[T`S=${sum(1,T`\dfrac{${b}}{${a}^n}`)},\quad N=${k}`,q(b,a**k*(a-1))]);
 s(3,'Sommare la serie mediante cancellazione nelle somme parziali.|Sum the series by cancellation in the partial sums.|Sumar la serie por cancelación en las sumas parciales.',
 (a,b,k)=>[sum(a,T`\dfrac{${b}}{n(n+2)}`),q(b*(2*a+1),2*a*(a+1)),
 T`\dfrac{${b}}{n(n+2)}=${q(b,2)}\left(\dfrac1n-\dfrac1{n+2}\right)`,
 T`S_N=${q(b,2)}\left(\dfrac1{${a}}+\dfrac1{${a+1}}-\dfrac1{N+1}-\dfrac1{N+2}\right)`],
 T`Gli indici distano due posti. Restano quindi due addendi iniziali e due finali. I termini finali tendono a zero e la somma è positiva, come ciascun addendo.|The indices differ by two, leaving two leading terms and two trailing terms. The latter tend to zero and the sum is positive, as is every summand.|Los índices distan dos lugares. Quedan dos sumandos iniciales y dos finales. Los últimos tienden a cero y la suma es positiva como cada sumando.`);

 parte('applicazioni','Versamenti, ricavi e flussi periodici|Deposits, revenue and periodic flows|Depósitos, ingresos y flujos periódicos',['somma-aritmetica','somma-geometrica','serie-geometrica','limite-potenza']);
 s(1,T`Il primo versamento è $R_1$ euro e ogni versamento successivo aumenta di $d$ euro. Senza interessi, calcolare il totale in euro dei primi $n$ versamenti.|The first deposit is $R_1$ euros and each subsequent deposit increases by $d$ euros. Without interest, find the total in euros of the first $n$ deposits.|El primer ingreso es de $R_1$ euros y cada ingreso posterior aumenta en $d$ euros. Sin intereses, calcular el total en euros de los primeros $n$ ingresos.`,
 (a,b,k)=>[T`R_1=${a*20},\quad d=${k*5},\quad n=${b}`,(2*a*20+(b-1)*k*5)*b/2]);
 s(2,T`Nel primo trimestre una licenza genera un ricavo $R_1$ in euro. In seguito il ricavo trimestrale è la frazione $r$ di quello precedente. Calcolare il ricavo cumulato in euro in $n$ trimestri.|A licence earns $R_1$ euros in the first quarter. Each following quarter earns fraction $r$ of the preceding amount. Find total revenue in euros over $n$ quarters.|Una licencia genera $R_1$ euros el primer trimestre. En cada trimestre posterior el ingreso es la fracción $r$ del anterior. Calcular el ingreso acumulado en euros en $n$ trimestres.`,
 (a,b,k)=>[T`R_1=${b*2**k*10},\quad r=\dfrac12,\quad n=${k+1}`,T`S=${b*10*(2**(k+1)-1)}`,
 T`S=R_1\dfrac{1-r^n}{1-r}`,T`S=${b*2**k*10}\cdot2\left(1-\dfrac1{${2**(k+1)}}\right)`],
 T`Il primo trimestre corrisponde all’esponente zero. Per tre trimestri entrano $480$, $240$ e $120$ euro. La somma diretta conferma il risultato.|Quarter one corresponds to exponent zero. Over three quarters the receipts are $480$, $240$ and $120$ euros. Direct addition confirms the result.|El primer trimestre corresponde al exponente cero. En los tres trimestres se reciben $480$, $240$ y $120$ euros. La suma directa confirma el resultado.`);
 s(2,T`Il numero medio di clienti segue $u_{n+1}=r u_n+c$ con $u_0$ dato e $n\ge0$. Determinare il limite del numero medio di clienti.|The mean customer count follows $u_{n+1}=r u_n+c$ with given $u_0$ and $n\ge0$. Find the limiting mean customer count.|El número medio de clientes sigue $u_{n+1}=r u_n+c$ con $u_0$ dado y $n\ge0$. Hallar el límite del número medio de clientes.`,
 (a,b,k)=>[T`r=${q(a-1,a)},\quad c=${b*10},\quad u_0=${k*20}`,T`\lim_{n\to+\infty}u_n=${10*a*b}`]);
 s(3,T`Il primo incasso di $R$ euro arriva alla fine dell’anno $m$ e si ripete ogni anno per sempre. Dato il fattore annuo di sconto $v$, calcolare il valore attuale $V$ in euro al tempo zero.|A first payment of $R$ euros is received at the end of year $m$ and repeats annually forever. Given the annual discount factor $v$, find present value $V$ in euros at time zero.|El primer cobro de $R$ euros se recibe al final del año $m$ y se repite anualmente para siempre. Dado el factor anual de descuento $v$, calcular el valor actual $V$ en euros en el instante cero.`,
 (a,b,k)=>[T`R=${a*100},\quad m=${k},\quad v=\dfrac{${b-1}}{${b}}`,T`V=${q(a*100*(b-1)**k,b**(k-1))}`,
 T`V=\sum_{j=${k}}^{+\infty}${100*a}\left(\dfrac{${b-1}}{${b}}\right)^j`,T`V=\dfrac{R v^m}{1-v}=${a*100}\cdot\dfrac{${(b-1)**k}}{${b**k}}\cdot ${b}`],
 T`Sconta il primo incasso per due anni e somma la serie di ragione inferiore a uno. Anticipando la rendita di un anno il valore attuale aumenterebbe del fattore $\dfrac{12}{11}$, come conferma il primo termine.|Discount the first receipt for two years and sum the series with ratio below one. Advancing the stream by one year would multiply present value by $\dfrac{12}{11}$, consistent with the first term.|Descuenta el primer cobro dos años y suma la serie de razón menor que uno. Adelantar la renta un año multiplicaría el valor actual por $\dfrac{12}{11}$, como confirma el primer término.`);
}
