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
  const sol=(...v)=>v.length?T`\{${v.join(',')}\}`:T`\varnothing`;

  parte('radici','Potenze, radici e reciproci|Powers, roots and reciprocals|Potencias, raíces y recíprocos',['potenze']);
  s(1,'Calcola esattamente il prodotto senza usare valori decimali.|Evaluate the product exactly without using decimals.|Calcula el producto exacto sin usar decimales.',
    '3 2;5 4;7 2;2 3;4 5;6 7',
    (a,b)=>T`${a**3}^{\dfrac23}\cdot ${b**2}^{-\dfrac12}`,(a,b)=>fr(a*a,b));
  s(2,T`Calcola la potenza invertendo prima la frazione.|Evaluate the power by first inverting the fraction.|Calcula la potencia invirtiendo primero la fracción.`,
    '2 5;5 3;3 4;7 2;4 5;3 8;5 6',
    (a,b)=>T`\left(\dfrac{${a**3}}{${b**3}}\right)^{-\dfrac23}`,(a,b)=>fr(b*b,a*a),
    T`\left(\dfrac{125}{216}\right)^{-\dfrac23}=\left(\dfrac{216}{125}\right)^{\dfrac23};\sqrt[3]{\dfrac{216}{125}}=\dfrac65;\left(\dfrac65\right)^2`,
    'L’esponente negativo richiede il reciproco. Il tre al denominatore dell’esponente indica la radice cubica e il due al numeratore indica il quadrato. La base iniziale era positiva e minore di uno, quindi il risultato deve superare uno.|A negative exponent calls for the reciprocal. The denominator three in the exponent gives a cube root and the numerator two gives a square. The original base was positive and less than one, so the result must exceed one.|El exponente negativo pide tomar el recíproco. El tres del denominador del exponente indica raíz cúbica y el dos del numerador indica cuadrado. La base inicial era positiva y menor que uno, así que el resultado debe superar la unidad.');
  s(3,T`Semplifica fino a ottenere un numero indipendente da $x$, per ogni $x$ reale.|Simplify to a number independent of $x$ for every real $x$.|Simplifica hasta obtener un número independiente de $x$ para todo $x$ real.`,
    '2 3 2;3 2 4;4 2 3;5 3 1;7 2 3;6 2 1;3 3 2',
    (a,b,c)=>T`\dfrac{${a*a}^{x+${b}}}{${a}^{2x+${c}}}`,(a,b,c)=>a**(2*b-c),
    T`9^{x+3}=(3^2)^{x+3}=3^{2x+6};\dfrac{3^{2x+6}}{3^{2x+2}}=3^{2x+6-(2x+2)}=3^4`,
    T`Riscrivi il numeratore con la base del denominatore e sottrai tutto il secondo esponente. Le potenze di tre sono positive, quindi il quoziente è sempre definito. Con $x=0$ ottieni anche $729:9=81$.|Rewrite the numerator with the base of the denominator and subtract the entire second exponent. Powers of three are positive so the quotient is always defined. At $x=0$ you also get $729:9=81$.|Escribe el numerador con la base del denominador y resta todo el segundo exponente. Las potencias de tres son positivas y el cociente siempre está definido. Con $x=0$ también obtienes $729:9=81$.`);

  parte('fattori','Ricostruire la funzione|Recovering the function|Reconstruir la función',['funzione','monotonia']);
  s(1,T`Per $f(x)=a^x$ con $a>0$ ricava la base dalla lettura indicata.|For $f(x)=a^x$ with $a>0$ find the base from the given reading.|Para $f(x)=a^x$ con $a>0$ halla la base a partir del dato indicado.`,
    '3 2;7 3;5 8;2 9;4 7;5 6',
    (a,b)=>T`f(-1)=\dfrac{${a}}{${b}}`,(a,b)=>'a='+fr(b,a));
  s(2,T`La funzione $f(x)=Ca^x$ con $C,a>0$ assume i valori dati. Calcola $f(1)$ senza determinare separatamente i due parametri.|The function $f(x)=Ca^x$ with $C,a>0$ takes the given values. Find $f(1)$ without finding both parameters separately.|La función $f(x)=Ca^x$ con $C,a>0$ toma los valores dados. Calcula $f(1)$ sin hallar por separado los dos parámetros.`,
    '4 81;9 25;16 49;36 4;100 9;25 64;12 27',
    T`f(0)=@1,\quad f(2)=@2`,(u,v)=>'f(1)='+Math.sqrt(u*v),
    T`\dfrac{f(1)}{f(0)}=a=\dfrac{f(2)}{f(1)};f(1)^2=f(0)f(2)=12\cdot27=324;f(1)>0\quad\Rightarrow\quad f(1)=\sqrt{324}`,
    T`In ogni passo della stessa lunghezza il rapporto è costante. Uguaglia i due rapporti e scegli la radice positiva perché la funzione è positiva. Per controllo, $\dfrac{18}{12}=\dfrac{27}{18}=\dfrac32$.|Equal steps give a constant ratio. Equate the two ratios and take the positive root because the function is positive. Check that $\dfrac{18}{12}=\dfrac{27}{18}=\dfrac32$.|Los pasos iguales dan una razón constante. Iguala las dos razones y toma la raíz positiva porque la función es positiva. Comprueba que $\dfrac{18}{12}=\dfrac{27}{18}=\dfrac32$.`);
  s(3,T`Trova $C$ e $a$ positivi perché $f(x)=Ca^x$ passi per i due punti indicati dai dati.|Find positive $C$ and $a$ so that $f(x)=Ca^x$ passes through the two points described by the data.|Halla $C$ y $a$ positivos para que $f(x)=Ca^x$ pase por los dos puntos indicados por los datos.`,
    '3 24;4 108;2 128;6 48;24 3;81 3;5 135',
    T`f(-1)=@1,\quad f(2)=@2`,(u,v)=>{const g=gcd(u,v), a=Math.round(Math.cbrt(v/g)), b=Math.round(Math.cbrt(u/g));if(a**3*u!==b**3*v)throw Error("Fattore irrazionale");return T`C=${fr(u*a,b)},\quad a=${fr(a,b)}`},
    T`\dfrac{f(2)}{f(-1)}=a^{2-(-1)}=a^3;a^3=\dfrac{135}{5}=27,\quad a=3;C=af(-1)=3\cdot5=15`,
    T`Dividi le ordinate per eliminare il coefficiente. Le ascisse distano tre unità, perciò estrai la radice cubica. La lettura alla prima ascissa dà il coefficiente e la seconda verifica $15\cdot3^2=135$.|Divide the outputs to eliminate the coefficient. The inputs are three units apart so take a cube root. The first reading gives the coefficient and the second checks $15\cdot3^2=135$.|Divide las ordenadas para eliminar el coeficiente. Las abscisas distan tres unidades, así que toma la raíz cúbica. El primer dato permite hallar el coeficiente y el segundo comprueba $15\cdot3^2=135$.`);

  parte('uguaglianze','Equazioni con una base comune|Equations with a common base|Ecuaciones con base común',['equazioni','potenze']);
  s(1,'Risolvi in campo reale scrivendo entrambi i membri con la stessa base.|Solve over the reals by using the same base on both sides.|Resuelve en los reales escribiendo ambos miembros con la misma base.',
    '3 5;2 7;5 2;4 6;7 3;6 4',
    (a,b)=>T`${a*a}^{x-${b}}=${a**3}^{x+1}`,(a,b)=>sol(-2*b-3));
  s(2,'Raccogli una potenza comune e trova tutte le soluzioni reali.|Factor out a common power and find all real solutions.|Saca una potencia común y halla todas las soluciones reales.',
    '2 3;3 2;4 2;5 1;6 2;7 1;3 3',
    (a,n)=>T`${a}^{x+1}+${a}^{x-1}=${(a*a+1)*a**n}`,(a,n)=>sol(n+1),
    T`3^{x+1}=3^{x-1}\cdot 3^2;3^{x-1}(9+1)=270;\quad3^{x-1}=27=3^3;x-1=3\quad\Rightarrow\quad x=4`,
    T`Gli esponenti differiscono di due. Dopo il raccoglimento dividi per dieci e uguaglia gli esponenti, dato che la base tre è maggiore di uno. Sostituendo trovi $3^5+3^3=243+27=270$.|The exponents differ by two. After factoring divide by ten and equate the exponents because the base three exceeds one. Substitution gives $3^5+3^3=243+27=270$.|Los exponentes difieren en dos. Tras sacar factor común divide por diez e iguala los exponentes porque la base tres supera uno. Al sustituir obtienes $3^5+3^3=243+27=270$.`);
  s(3,'Risolvi nei reali ed escludi i punti in cui l’esponente non è definito.|Solve over the reals and exclude points where the exponent is undefined.|Resuelve en los reales excluyendo los puntos donde el exponente no esté definido.',
    '3 2 5;4 7 3;2 5 6;7 6 8;5 2 4;6 9 2;2 7 4',
    (a,b,c)=>T`${a}^{\dfrac{x+${b}}{x-${c}}}=\dfrac1{${a*a}}`,(a,b,c)=>sol(fr(2*c-b,3)),
    T`x\ne4,\qquad\dfrac14=2^{-2};\dfrac{x+7}{x-4}=-2\quad\Rightarrow\quad x+7=-2x+8;3x=1,\quad x=\dfrac13`,
    T`Escludi quattro prima di moltiplicare per il denominatore. Le potenze della stessa base coincidono solo con esponenti uguali. Per $x=\dfrac13$ ottieni $\dfrac{22}{3}$ sopra e $-\dfrac{11}{3}$ sotto, quindi l’esponente vale meno due.|Exclude four before multiplying by the denominator. The powers with this base agree only when the exponents agree. At $x=\dfrac13$ you get $\dfrac{22}{3}$ above and $-\dfrac{11}{3}$ below, giving exponent minus two.|Excluye cuatro antes de multiplicar por el denominador. Las potencias de esta base solo coinciden cuando coinciden los exponentes. Con $x=\dfrac13$ obtienes $\dfrac{22}{3}$ arriba y $-\dfrac{11}{3}$ abajo, así que el exponente vale menos dos.`);

  parte('cresce','Confronti con base maggiore di uno|Comparisons with base above one|Comparaciones con base mayor que uno',['crescenti','monotonia']);
  s(1,'Trova gli intervalli reali in cui la prima potenza supera la seconda.|Find where the first power exceeds the second over the reals.|Halla los intervalos reales en los que la primera potencia supera a la segunda.',
    '3 5 1;2 4 7;5 7 3;7 8 6;4 2 9;6 9 2',
    T`@1^{3x-@2}>@1^{@3-x}`,(a,b,c)=>T`x>${fr(b+c,4)}`);
  s(2,'Risolvi tenendo conto del dominio della radice.|Solve taking the domain of the square root into account.|Resuelve teniendo en cuenta el dominio de la raíz.',
    '3 2 3;2 7 4;4 6 2;7 5 2;5 9 3;2 4 5;3 5 4',
    (a,b,c)=>T`${a}^{\sqrt{2x-${b}}}<${a**c}`,(a,b,c)=>T`\left[${fr(b,2)},${fr(b+c*c,2)}\right)`,
    T`2x-5\ge0,\quad81=3^4;0\le\sqrt{2x-5}<4;0\le2x-5<16\quad\Rightarrow\quad5\le2x<21`,
    T`La radice è non negativa e la base tre conserva il verso. Puoi elevare al quadrato il confronto con quattro. All’estremo sinistro la potenza vale uno e soddisfa la richiesta. All’estremo destro varrebbe $81$, escluso.|The root is nonnegative and base three preserves order. You may square the comparison with four. At the left endpoint the power is one and satisfies the condition. At the right it would equal $81$, which is excluded.|La raíz es no negativa y la base tres conserva el sentido. Puedes elevar al cuadrado la comparación con cuatro. En el extremo izquierdo la potencia vale uno y cumple la condición. En el derecho valdría $81$, que se excluye.`);
  s(3,'Risolvi con uno studio del segno dopo aver confrontato gli esponenti.|Compare exponents and use a sign chart to solve.|Compara los exponentes y resuelve con un estudio de signos.',
    '3 4 2;2 8 3;5 1 4;7 3 2;4 5 9;6 2 6;2 5 7',
    (a,b,c)=>T`${a}^{\dfrac{x+${b}}{x-${c}}}\ge ${a*a}`,(a,b,c)=>T`(${c},${b+2*c}]`,
    T`x\ne7,\quad\dfrac{x+5}{x-7}\ge2;\dfrac{x+5-2(x-7)}{x-7}=\dfrac{19-x}{x-7}\ge0;19-x\ge0,\quad x-7>0\quad\Rightarrow\quad7<x\le19`,
    T`Sottrai due prima di studiare il segno del rapporto. Sotto sette il denominatore è negativo e il numeratore positivo. Sopra diciannove avviene il contrario. A $x=19$ c’è uguaglianza, mentre $x=7$ annulla il denominatore.|Subtract two before checking the sign of the ratio. Below seven the denominator is negative and the numerator positive. Above nineteen the reverse holds. At $x=19$ there is equality, whereas $x=7$ makes the denominator zero.|Resta dos antes de estudiar el signo del cociente. Por debajo de siete el denominador es negativo y el numerador positivo. Por encima de diecinueve ocurre lo contrario. En $x=19$ hay igualdad y $x=7$ anula el denominador.`);

  parte('decresce','Confronti con base fra zero e uno|Comparisons with base between zero and one|Comparaciones con base entre cero y uno',['decrescenti','monotonia']);
  const rec=a=>T`\left(\dfrac1{${a}}\right)`;
  s(1,'Risolvi riconoscendo il valore della potenza di esponente zero.|Solve by recognising the value of the zeroth power.|Resuelve reconociendo el valor de la potencia de exponente cero.',
    '4 3 7;3 5 8;5 4 9;7 6 11;9 4 3;2 7 12',
    (a,b,c)=>T`${rec(a)}^{${b}x-${c}}\le1`,(a,b,c)=>T`x\ge ${fr(c,b)}`);
  s(2,'Porta i due membri alla stessa base frazionaria e risolvi.|Rewrite both sides with the same fractional base and solve.|Escribe ambos miembros con la misma base fraccionaria y resuelve.',
    '2 3 2;3 7 3;4 5 2;6 8 1;5 2 3;7 3 1;3 4 2',
    (a,b,c)=>T`${rec(a)}^{${b}-3x}>${a**c}`,(a,b,c)=>T`x>${fr(b+c,3)}`,
    T`9=\left(\dfrac13\right)^{-2};4-3x<-2\quad\Rightarrow\quad-3x<-6;x>2`,
    T`La base è minore di uno e inverte il verso. Anche dividere per meno tre inverte il verso. All’estremo $x=2$ le potenze coincidono, mentre per $x=3$ il primo membro vale $243$ e supera nove.|A base less than one reverses the order. Dividing by minus three also reverses it. At $x=2$ the powers coincide, while at $x=3$ the left side equals $243$ and exceeds nine.|Una base menor que uno invierte el sentido. Dividir por menos tres también lo invierte. En $x=2$ las potencias coinciden, mientras que para $x=3$ el primer miembro vale $243$ y supera nueve.`);
  s(3,'Risolvi la disequazione con esponente di secondo grado.|Solve the inequality with a quadratic exponent.|Resuelve la inecuación con exponente cuadrático.',
    '3 4 2;4 3 5;7 2 6;5 8 3;2 6 7;9 5 4;4 7 2',
    (a,b,c)=>T`${rec(a)}^{(x-${b})^2}\ge ${rec(a)}^{${c*c}}`,
    (a,b,c)=>T`[${b-c},${b+c}]`,
    T`(x-7)^2\le4;\lvert x-7\rvert\le2\quad\Rightarrow\quad-2\le x-7\le2;5\le x\le9`,
    T`La funzione decrescente trasforma il confronto in un limite superiore per il quadrato. La distanza da sette non può superare due. A entrambi gli estremi l’esponente è quattro e al centro $x=7$ la potenza vale uno.|The decreasing function turns the comparison into an upper bound on the square. The distance from seven cannot exceed two. Both endpoints give exponent four and at the centre $x=7$ the power is one.|La función decreciente convierte la comparación en una cota superior para el cuadrado. La distancia a siete no puede superar dos. En ambos extremos el exponente vale cuatro y en el centro $x=7$ la potencia vale uno.`);

  parte('nuova-variabile','Una potenza come incognita|A power as the unknown|Una potencia como incógnita',['sostituzione','equazioni','decrescenti']);
  s(1,T`Poni $u=a^x$ con $a$ la base data. Risolvi eliminando la radice nulla se compare.|Set $u=a^x$ with the given base $a$. Solve and discard the zero root if present.|Toma $u=a^x$ con la base dada $a$. Resuelve descartando la raíz nula si aparece.`,
    '3 3;5 2;4 3;7 1;6 2;2 5',
    (a,b)=>T`${a}^{2x}-${a**b}\cdot ${a}^x=0`,(a,b)=>sol(b));
  s(2,'Risolvi in campo reale scartando le radici non ammissibili della quadratica.|Solve over the reals and discard inadmissible quadratic roots.|Resuelve en los reales descartando las raíces no admisibles de la cuadrática.',
    '2 3 3;3 2 5;4 2 6;5 1 3;2 4 7;6 1 3;3 2 4',
    (a,b,c)=>T`${a*a}^{x}-${a**b-c}\cdot ${a}^{x}-${c*a**b}=0`,(a,b,c)=>sol(b),
    T`u=3^x>0,\quad9^x=u^2;u^2-5u-36=0\quad\Rightarrow\quad(u-9)(u+4)=0;u=9=3^2\quad\lor\quad u=-4<0`,
    T`Usa la potenza di tre come nuova incognita. I due numeri che danno il prodotto meno trentasei e la somma meno cinque sono meno nove e quattro. Solo la radice positiva può essere una potenza di tre. Il controllo dà $81-45-36=0$.|Use the power of three as the new unknown. Minus nine and four give product minus thirty-six and sum minus five. Only the positive root can be a power of three. Check that $81-45-36=0$.|Usa la potencia de tres como nueva incógnita. Menos nueve y cuatro dan producto menos treinta y seis y suma menos cinco. Solo la raíz positiva puede ser una potencia de tres. Comprueba que $81-45-36=0$.`);
  s(3,'Trova le soluzioni reali usando una sostituzione decrescente.|Find the real solutions using a decreasing substitution.|Halla las soluciones reales usando una sustitución decreciente.',
    '2 1 4;3 1 2;5 1 2;2 2 5;3 2 3;4 1 3;2 1 3',
    (a,b,c)=>T`${a}^{-2x}-${a**b+a**c}\cdot ${a}^{-x}+${a**(b+c)}<0`,(a,b,c)=>T`(-${c},-${b})`,
    T`u=2^{-x}>0,\quad u^2-10u+16<0;(u-2)(u-8)<0\quad\Rightarrow\quad2<u<8;2^1<2^{-x}<2^3\quad\Rightarrow\quad1<-x<3`,
    T`Il prodotto è negativo tra le due radici positive. Tornando a $x$ cambia l’ordine perché $2^{-x}$ decresce. Per $x=-2$ si ha $u=4$ e il prodotto vale $-8$. Gli estremi darebbero zero.|The product is negative between the two positive roots. Returning to $x$ reverses the order because $2^{-x}$ decreases. At $x=-2$ we have $u=4$ and the product is $-8$. The endpoints would give zero.|El producto es negativo entre las dos raíces positivas. Al volver a $x$ se invierte el orden porque $2^{-x}$ decrece. Para $x=-2$ se tiene $u=4$ y el producto vale $-8$. Los extremos darían cero.`);

  parte('traslare','Leggere un grafico trasformato|Reading a transformed graph|Leer una gráfica transformada',['trasformazioni','funzione']);
  s(1,T`Indica l’asintoto orizzontale e il valore di $f(h)$ dove $h$ è lo spostamento verso destra.|Give the horizontal asymptote and $f(h)$ where $h$ is the shift to the right.|Indica la asíntota horizontal y el valor de $f(h)$ donde $h$ es el desplazamiento a la derecha.`,
    '4 3 2 7;2 5 4 9;6 2 7 3;3 4 6 8;5 7 3 12;2 8 5 5',
    T`f(x)=@1\cdot @2^{x-@3}-@4`,(c,a,h,b)=>T`y=-${b},\quad f(${h})=${c-b}`);
  s(2,T`Per la funzione data trova l’immagine e le ascisse reali in cui la quota è $L$.|Find the range of the function and the real inputs at which its value is $L$.|Halla el recorrido de la función y las abscisas reales de los puntos de altura $L$.`,
    '9 3 2 3;7 2 5 8;16 4 3 4;10 5 6 10;19 2 3 1;18 3 5 23;11 4 2 3',
    T`f(x)=@1-@2\cdot @3^x,\quad L=@4`,
    (k,c,a,L)=>{let r=sol();if(k>L){const x=Math.round(Math.log((k-L)/c)/Math.log(a));if(k-c*a**x!==L)throw Error("Quota inattesa");r=sol(x)}return T`(-\infty,${k}),\quad S=${r}`},
    T`4\cdot2^x>0\quad\Rightarrow\quad f(x)<11;11-4\cdot2^x=3\quad\Rightarrow\quad 2^x=2;x=1,\quad f(1)=11-8=3`,
    'La potenza assume tutti i valori positivi. Moltiplicandola per meno quattro e sommando undici si raggiunge ogni quota sotto undici. La funzione è decrescente, quindi la soluzione verificata è unica.|The power takes every positive value. Multiplying by minus four and adding eleven gives every level below eleven. The function is decreasing, so the verified solution is unique.|La potencia toma todos los valores positivos. Al multiplicar por menos cuatro y sumar once se alcanza cualquier altura inferior a once. La función es decreciente, así que la solución comprobada es única.');
  s(3,T`La curva $f(x)=Ca^x+k$ con $a>0$, $a\ne1$, ha asintoto orizzontale $y=k$. Ricava $C$ e $a$ dalle due letture.|The curve $f(x)=Ca^x+k$ with $a>0$, $a\ne1$ has horizontal asymptote $y=k$. Find $C$ and $a$ from the two readings.|La curva $f(x)=Ca^x+k$ con $a>0$, $a\ne1$ tiene asíntota horizontal $y=k$. Halla $C$ y $a$ a partir de las dos lecturas.`,
    '7 11 19;12 9 3;-4 8 2;8 2 6;-7 -5 1;5 10 25;15 7 11',
    T`k=@1,\quad f(0)=@2,\quad f(1)=@3`,
    (k,u,v)=>T`C=${u-k},\qquad a=${fr(v-k,u-k)}`,
    T`C+15=7\quad\Rightarrow\quad C=-8;-8a+15=11\quad\Rightarrow\quad-8a=-4;a=\dfrac{-4}{-8}=\dfrac12`,
    T`Sottrai prima la quota dell’asintoto da entrambe le letture. Il rapporto fra i valori così ottenuti dà la base. Il controllo $15-8\cdot\dfrac12=11$ conferma la seconda lettura. Entrambe le quote sono sotto l’asintoto.|Subtract the asymptote level from both readings first. The ratio of the resulting values gives the base. The check $15-8\cdot\dfrac12=11$ confirms the second reading. Both levels lie below the asymptote.|Resta primero la altura de la asíntota de las dos lecturas. El cociente de los resultados da la base. La comprobación $15-8\cdot\dfrac12=11$ confirma la segunda lectura. Ambas alturas quedan bajo la asíntota.`);

  parte('tempo','Crescita e decadimento nel tempo|Growth and decay over time|Crecimiento y decrecimiento en el tiempo',['modelli','trasformazioni']);
  s(1,T`Un segnale di intensità iniziale $I_0$ si dimezza ogni $T$ minuti. Qual è la sua intensità dopo $t$ minuti nelle stesse unità?|A signal of initial intensity $I_0$ halves every $T$ minutes. What is its intensity after $t$ minutes in the same units?|Una señal de intensidad inicial $I_0$ se reduce a la mitad cada $T$ minutos. ¿Cuál es su intensidad al cabo de $t$ minutos en las mismas unidades?`,
    '144 6 18;320 5 20;216 3 9;512 12 60;84 7 14;250 4 12',
    T`I_0=@1,\quad T=@2,\quad t=@3`,(I,T,t)=>fr(I,2**(t/T)));
  s(2,T`Due contatori partono da $N$. A ogni ora il primo aumenta di $d$ unità e il secondo del $p$ per cento del suo valore corrente. Di quanto il secondo supera il primo dopo tre ore?|Two counters start at $N$. Each hour the first gains $d$ units and the second gains $p$ per cent of its current value. By how much does the second exceed the first after three hours?|Dos contadores empiezan en $N$. Cada hora el primero aumenta $d$ unidades y el segundo un $p$ por ciento de su valor actual. ¿En cuánto supera el segundo al primero tras tres horas?`,
    '1000 100 10;125 25 20;64 16 25;8000 400 5;80 40 50;250 100 40;320 80 25',
    T`N=@1,\quad d=@2,\quad p=@3`,(n,d,p)=>Math.round(n*(1+p/100)**3-(n+3*d)),
    T`A=320+3\cdot80=560;B=320\left(1+\dfrac{25}{100}\right)^3=320\left(\dfrac54\right)^3=625;B-A=625-560`,
    'Il primo contatore somma tre incrementi uguali. Il secondo moltiplica tre volte per lo stesso fattore. Ricontrolla i valori del secondo ora per ora, quattrocento, cinquecento e seicentoventicinque. Alla prima ora i due contatori erano pari.|The first counter adds three equal increments. The second multiplies by the same factor three times. Check its hourly values of four hundred, five hundred and six hundred and twenty-five. Both counters agreed after the first hour.|El primero suma tres incrementos iguales. El segundo multiplica tres veces por el mismo factor. Comprueba los valores del segundo hora a hora, cuatrocientos, quinientos y seiscientos veinticinco. Al cabo de la primera hora ambos coincidían.');
  s(3,T`Un oggetto si raffredda in una stanza a $A$ gradi Celsius costanti. Ogni $T$ minuti si dimezza la differenza di temperatura rispetto alla stanza. Al minuto $t$ si leggono $B$ gradi Celsius. Trova la temperatura iniziale.|An object cools in a room kept at $A$ degrees Celsius. The temperature difference from the room halves every $T$ minutes. At minute $t$ the reading is $B$ degrees Celsius. Find the initial temperature.|Un objeto se enfría en una habitación a $A$ grados Celsius constantes. La diferencia de temperatura con el ambiente se reduce a la mitad cada $T$ minutos. En el minuto $t$ la lectura es de $B$ grados Celsius. Halla la temperatura inicial.`,
    '18 6 18 24;21 8 16 32;16 4 16 20;19 7 21 28;23 5 10 38;17 3 15 19;22 4 12 29',
    T`A=@1,\quad T=@2,\quad t=@3,\quad B=@4`,(A,H,t,B)=>T`${A+(B-A)*2**(t/H)}\,^\circ\mathrm C`,
    T`\dfrac{12}{4}=3,\qquad29-22=7;B-A=(B_0-A)\cdot2^{-3};B_0=22+7\cdot8=78`,
    T`Indica la temperatura iniziale con $B_0$. Parti dalla differenza finale e annulla i tre dimezzamenti moltiplicando per otto. Aggiungi la temperatura ambiente. In avanti le differenze sono $56,28,14,7$ e l’ultima riporta a ventinove gradi.|Write $B_0$ for the starting temperature. Work back from the final difference, undoing three halvings by multiplying by eight. Add the room temperature. Forward differences are $56,28,14,7$ and the last gives twenty-nine degrees again.|Llama $B_0$ a la temperatura inicial. Parte de la diferencia final y deshaz tres reducciones a la mitad multiplicando por ocho. Suma la temperatura ambiente. Hacia adelante las diferencias son $56,28,14,7$ y la última devuelve veintinueve grados.`);
}
