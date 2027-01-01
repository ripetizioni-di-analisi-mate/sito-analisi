import {fisica} from '../../fisica-scuola.mjs'

export default function(b){
 const {parte,F,num,s,misure,righe,fr}=fisica(b),T=String.raw
 const fig=(tit,{linee='',etichette='',...extra})=>b.schema(F(tit,linee,etichette,extra))
 
 function serie(l,t,campi,casi,uscita,calcolo,formula,legge,nota){
  const nomi=campi.split(' ').map(c=>c.split(':')[0])
  const [q,u]=uscita.split(':')
  const dati=casi.split(';').map(r=>r.split(' ').map(Number))
  const valori=dati.at(-1)
  const lett=q+'='+formula.replace(/@(\d)/g,(_,n)=>nomi[n-1])
  const numeri=formula.replace(/@(\d)/g,(_,n)=>valori[n-1]<0?'('+num(valori[n-1])+')':num(valori[n-1]))
  const sost=q+'='+T`\left(${numeri}\right)`+(u==='%'?T`\,\%`:u?T`\,\mathrm{${u}}`:'')
  s(l,t,dati,(...z)=>{
   const r=misure(uscita,calcolo(...z))
   const esempio=z.every((x,j)=>x===valori[j])&&Boolean(nota)
   return [misure(campi,...z),esempio?r:righe(lett,r)]
  },nota?[...[legge].flat(),lett,sost]:null,nota)
 }

 const seg=n=>n<0?String(n):'+'+n
 const valore=n=>n<0?'('+n+')':String(n)
 function algebra(l,testo,casi,genera,nota){
  const rig=casi.split(';').map(r=>r.split(' ').map(Number))
  const pass=nota?genera(...rig.at(-1)).slice(1,-1):null
  s(l,testo,rig,(...v)=>{
   const [q,...resto]=genera(...v)
   return [q,nota&&v.every((x,j)=>x===rig.at(-1)[j])?resto.at(-1):righe(...resto)]
  },pass,nota)
 }

 parte('calcolo','Espressioni e prodotti notevoli|Expressions and standard identities|Expresiones e identidades notables',['espressione-letterale','monomi','polinomi','prodotti-notevoli','scomposizione'])


 algebra(1,T`Riduci i termini simili e trova il coefficiente di $xy$.|Collect like terms and find the coefficient of $xy$.|Reduce términos semejantes y halla el coeficiente de $xy$.`,
 '8 14 6 3;11 20 4 5;17 9 2 6;14 12 7 4;23 18 5 7;15 21 9 2',(a,b,c,d)=>[
 T`${a}xy-${b}yx+${c}x^2+${d}xy`,
 T`k=${a}-${b}+${d}`,T`k=${a-b+d}`])
 algebra(2,T`Valuta il polinomio nel punto assegnato. Fai attenzione al quadrato di un numero negativo.|Evaluate the polynomial at the given point. Take care when squaring a negative number.|Evalúa el polinomio en el punto dado. Presta atención al cuadrado de un número negativo.`,
 '3 7 18 -4;5 6 11 -3;2 9 15 -7;8 4 23 -2;4 13 27 -5;7 11 31 -6;6 5 32 -4',(a,b,c,x)=>[
 T`P(x)=${a}x^2+${b}x-${c},\quad x=${x}`,
 T`P(${x})=${a}(${x})^2+${b}(${x})-${c}`,
 T`P(${x})=${a*x*x}${seg(b*x)}-${c}`,T`P(${x})=${a*x*x+b*x-c}`],
 T`Le parentesi fanno elevare al quadrato anche il segno. Il primo termine vale $96$, il secondo $-20$. Per verifica raccogli $x$ nei primi due termini e ottieni $(-4)(-24+5)-32=44$.|Parentheses include the sign in the square. The first term is $96$ and the second $-20$. Check by factoring out $x$ from the first two terms to get $(-4)(-24+5)-32=44$.|Los paréntesis incluyen el signo en el cuadrado. El primer término vale $96$ y el segundo $-20$. Comprueba sacando factor común $x$ en los dos primeros términos para obtener $(-4)(-24+5)-32=44$.`)
 algebra(2,'Calcola il prodotto a mente usando due numeri equidistanti da una cifra tonda.|Calculate mentally using numbers equally far from a round number.|Calcula mentalmente con dos números equidistantes de un número redondo.',
 '80 3;120 7;150 6;250 4;300 9;500 11',(a,b)=>[
 T`${a-b}\cdot ${a+b}`,T`(${a}-${b})(${a}+${b})=${a}^2-${b}^2`,T`${a*a-b*b}`])
 algebra(3,T`Determina $k$ affinché dopo lo sviluppo scompaia il termine di primo grado in $x$.|Find $k$ so the linear term in $x$ vanishes after expansion.|Determina $k$ para que, al desarrollar, desaparezca el término de primer grado en $x$.`,
 '2 7 4 9;3 4 6 5;5 2 3 8;4 9 7 6;6 3 8 4;7 5 2 11;3 8 5 6',(a,b,c,d)=>[
 T`(${a}x-${b})^2-(${c}x+${d})+kx`,
 T`${a*a}x^2+(k-${2*a*b}-${c})x${seg(b*b-d)}`,
 T`k-${2*a*b}-${c}=0`,T`k=${2*a*b+c}`],
 T`Del quadrato conta il doppio prodotto $-48x$. La seconda parentesi contribuisce con $-5x$. Ponendo $k=53$ rimane $9x^2+58$, che ha lo stesso valore in $1$ e in $-1$.|The square contributes the cross term $-48x$. The second bracket contributes $-5x$. Setting $k=53$ leaves $9x^2+58$, equal at $1$ and $-1$.|Del cuadrado interesa el doble producto $-48x$. El segundo paréntesis aporta $-5x$. Con $k=53$ queda $9x^2+58$, de igual valor en $1$ y en $-1$.`)


 parte('lineari','Equazioni lineari ed equivalenza|Linear equations and equivalence|Ecuaciones lineales y equivalencia',['equazione','principi-di-equivalenza','equazione-primo-grado','controlli-rapidi'])
 algebra(1,T`Isola $x$ e verifica il segno della soluzione.|Isolate $x$ and check the sign of the solution.|Despeja $x$ y comprueba el signo de la solución.`,
 '5 28 3;7 19 -2;9 34 5;6 17 7;8 23 -4;12 49 6',(a,b,x)=>[
 T`${b}-${a}x=${b-a*x}`,T`${a}x=${b}-${valore(b-a*x)}`,T`x=${x}`])
 algebra(2,'Risolvi distribuendo prima il segno meno davanti alla parentesi.|Solve by first distributing the minus sign before the brackets.|Resuelve distribuyendo primero el signo menos delante del paréntesis.',
 '8 3 6 4;6 9 2 -5;5 11 4 3;7 4 10 -2;12 5 7 6;9 6 4 -8;8 5 7 -3',(a,b,c,x)=>[
 T`${a}x-(${b}x-${c})=${(a-b)*x+c}`,
 T`${a}x-${b}x+${c}=${(a-b)*x+c}`,
 T`${a-b}x=${(a-b)*x}`,T`x=${x}`],
 T`Il termine costante nella parentesi cambia segno. Sottrai sette a entrambi i membri e dividi per tre. Il controllo dà $-24-(-15-7)=-2$, proprio il secondo membro.|The constant in brackets changes sign. Subtract seven from both sides and divide by three. Checking gives $-24-(-15-7)=-2$, the right-hand side.|El término constante del paréntesis cambia de signo. Resta siete en ambos miembros y divide entre tres. La comprobación da $-24-(-15-7)=-2$, el segundo miembro.`)
 algebra(2,T`Per quale valore di $k$ l’equazione in $x$ non ha soluzioni?|For which value of $k$ does the equation in $x$ have no solution?|¿Para qué valor de $k$ no tiene solución la ecuación en $x$?`,
 '4 8 3 7;6 11 5 10;13 9 6 4;7 14 2 3;12 5 8 7;8 17 4 6',(a,b,c,d)=>[
 T`(k+${a})x+${c}=${b}x+${d}`,
 T`(${a===b?'k':'k'+seg(a-b)})x=${d-c}`,T`k=${b-a}`])
 algebra(3,'Elimina i denominatori con un multiplo comune e risolvi.|Clear the denominators with a common multiple and solve.|Elimina los denominadores mediante un múltiplo común y resuelve.',
 '4 7 6 2 18;5 8 5 2 21;3 5 8 3 19;7 4 5 3 26;8 5 4 3 23;9 7 4 2 27;5 7 6 2 22',(b,d,m,n,x)=>{
   const a=b*m-x,c=x-d*n
   return [T`\dfrac{x+${a}}{${b}}-\dfrac{x-${c}}{${d}}=${m-n}`,
   T`${d}(x+${a})-${b}(x-${c})=${b*d*(m-n)}`,
   T`${d-b}x=${b*d*(m-n)}-${a*d}-${b*c}`,T`x=${x}`]
 },
 T`Moltiplica entrambi i membri per $35$. Il termine $-5(x-8)$ produce $+40$, che passi a destra con segno negativo. Si arriva a $2x=44$. Sostituendo ottieni $6-2=4$.|Multiply both sides by $35$. The term $-5(x-8)$ gives $+40$, which moves to the right with a minus sign. This yields $2x=44$. Substitution gives $6-2=4$.|Multiplica ambos miembros por $35$. El término $-5(x-8)$ da $+40$, que pasa a la derecha con signo negativo. Resulta $2x=44$. Al sustituir se obtiene $6-2=4$.`)


 parte('traduzione','Dal testo all’incognita|From words to the unknown|Del enunciado a la incógnita',['impostare-un-problema','traduzione-del-testo','problemi-sulle-eta','problemi-di-ripartizione','problemi-con-le-monete'])
 serie(1,T`Due uffici ricevono in totale $N$ pratiche. Il primo ne riceve $d$ più del secondo. Quante ne riceve il secondo?|Two offices receive $N$ files in total. The first gets $d$ more than the second. How many does the second get?|Dos oficinas reciben $N$ expedientes en total. La primera recibe $d$ más que la segunda. ¿Cuántos recibe la segunda?`,
 'N d','94 16;125 23;206 44;183 37;320 68;251 55','x',(n,d)=>(n-d)/2,T`\dfrac{@1-@2}{2}`)
 serie(2,T`Un genitore ha $a$ anni e il figlio $b$ anni. Fra quanti anni l’età del genitore sarà esattamente $k$ volte quella del figlio, contando le età in anni interi?|A parent is $a$ years old and the child is $b$. In how many years will the parent be exactly $k$ times as old as the child, using whole years?|Un progenitor tiene $a$ años y su hijo $b$. ¿Dentro de cuántos años la edad del progenitor será exactamente $k$ veces la del hijo, contando años enteros?`,
 'a b k','46 12 3;52 16 3;38 8 4;43 9 3;56 23 2;40 7 4;48 10 3','x',(a,b,k)=>(a-k*b)/(k-1),T`\dfrac{@1-@3\cdot @2}{@3-1}`,
 [T`48+x=3(10+x)`,T`48-30=3x-x,\quad 18=2x`],
 T`Aggiungi gli stessi anni a entrambe le età. Dopo nove anni si avranno $57$ e $19$ anni. Il primo numero è triplo del secondo e la differenza resta $38$.|Add the same number of years to both ages. After nine years the ages are $57$ and $19$. The first is three times the second and the difference stays $38$.|Suma los mismos años a ambas edades. Dentro de nueve años tendrán $57$ y $19$ años. El primer número triplica al segundo y la diferencia sigue siendo $38$.`)
 serie(2,T`Una somma $S$ è divisa fra tre beneficiari. Il secondo riceve il doppio del primo e il terzo riceve $d$ euro in meno del secondo. Trova la quota del terzo.|An amount $S$ is shared among three beneficiaries. The second gets twice the first share and the third gets $d$ euros less than the second. Find the third share.|Se reparte una suma $S$ entre tres personas. La segunda recibe el doble que la primera y la tercera recibe $d$ euros menos que la segunda. Halla la cantidad que recibe la tercera persona.`,
 'S:EUR d:EUR','3800 200;4650 350;5750 250;7300 450;8400 600;9800 700','q:EUR',(s,d)=>2*(s+d)/5-d,T`2\cdot\dfrac{@1+@2}{5}-@2`)
 serie(3,T`Un fondo cassa contiene $N$ monete da 50 centesimi, 1 euro e 2 euro, per $S$ euro. Le monete da 1 euro sono il doppio di quelle da 50 centesimi. Quante sono le monete da 2 euro?|A cash float has $N$ coins worth 50 cents, 1 euro or 2 euros, totalling $S$ euros. There are twice as many 1-euro coins as 50-cent coins. How many 2-euro coins are there?|Una caja contiene $N$ monedas de 50 céntimos, 1 euro y 2 euros, por un total de $S$ euros. Hay el doble de monedas de 1 euro que de 50 céntimos. ¿Cuántas monedas de 2 euros hay?`,
 'N S:EUR','34 40;45 55;50 58;28 35;40 48.5;56 63;42 49','y',(n,s)=>n-3*(2*n-s)/3.5,T`@1-3\cdot\dfrac{2\cdot @1-@2}{3{,}5}`,
 [T`x+2x+y=42,\quad0{,}5x+2x+2y=49`,T`2{,}5x+2(42-3x)=49,\quad x=10`],
 T`Chiama $x$ il numero di monete più piccole. Restano venti monete da un euro e dodici da due. Il conteggio dà $10+20+12=42$ e il valore è $5+20+24=49$ euro.|Let $x$ count the smallest coins. There are twenty one-euro coins and twelve two-euro coins. The count is $10+20+12=42$ and the value is $5+20+24=49$ euros.|Llama $x$ al número de monedas menores. Hay veinte de un euro y doce de dos. El recuento da $10+20+12=42$ y el valor es $5+20+24=49$ euros.`)


 parte('sistemi','Sistemi ed eliminazione|Systems and elimination|Sistemas y eliminación',['sistema-lineare','metodo-di-sostituzione','metodo-di-riduzione','sistemi-impossibili','verifica-delle-opzioni'])
 const sistema=(s,t)=>T`\begin{cases}${s}\\${t}\end{cases}`
 algebra(1,T`Sostituisci la seconda relazione nella prima e trova $(x,y)$.|Substitute the second relation into the first and find $(x,y)$.|Sustituye la segunda relación en la primera y halla $(x,y)$.`,
 '2 5 4;3 4 2;5 7 -3;4 3 6;2 11 -2;6 8 3',(k,d,y)=>[
 sistema(T`x+y=${(k+1)*y-d}`,T`x=${k}y-${d}`),
 T`${k+1}y=${(k+1)*y}`,T`(x,y)=(${k*y-d},${y})`])
 algebra(2,T`Somma le equazioni per eliminare $y$ e trova entrambe le incognite.|Add the equations to eliminate $y$ and find both unknowns.|Suma las ecuaciones para eliminar $y$ y halla ambas incógnitas.`,
 '2 5 3 4 2;3 4 5 -2 6;6 2 7 3 -1;5 3 4 2 7;4 7 2 -3 -5;8 5 3 1 -4;4 3 5 5 -2',(a,b,c,x,y)=>[
 sistema(T`${a}x+${c}y=${a*x+c*y}`,T`${b}x-${c}y=${b*x-c*y}`),
 T`${a+b}x=${(a+b)*x},\quad x=${x}`,
 T`${c}y=${a*x+c*y}-${valore(a*x)}=${c*y}`,T`(x,y)=(${x},${y})`],
 T`I coefficienti opposti di $y$ si annullano nella somma. Dopo aver trovato $x$ usa la prima equazione per l’altra incognita. Verifica nella seconda con $3\cdot5-5(-2)=25$.|The opposite coefficients of $y$ cancel when added. After finding $x$ use the first equation for the other unknown. Check the second with $3\cdot5-5(-2)=25$.|Los coeficientes opuestos de $y$ se anulan al sumar. Tras hallar $x$ usa la primera ecuación para la otra incógnita. Comprueba en la segunda con $3\cdot5-5(-2)=25$.`)
 algebra(2,T`Determina $k$ affinché il sistema abbia infinite soluzioni reali.|Find $k$ so the system has infinitely many real solutions.|Halla $k$ para que el sistema tenga infinitas soluciones reales.`,
 '2 3 7 4;5 4 13 3;3 7 11 2;4 5 -9 5;6 11 -8 3;7 2 15 6',(a,b,c,n)=>[
 sistema(T`${a}x-${b}y=${c}`,T`${a*n}x-${b*n}y=k`),
 T`k=${n}\cdot ${valore(c)}`,T`k=${n*c}`])
 algebra(3,T`Trova $x+y$ senza calcolare separatamente le incognite.|Find $x+y$ without solving separately for the unknowns.|Halla $x+y$ sin calcular las incógnitas por separado.`,
 '4 3 2 5;9 7 6 -2;6 4 -3 8;7 3 9 2;8 5 -4 1;9 4 2 -5;6 5 4 3',(a,b,x,y)=>{
   const p=(a+b)*x+(a-b)*y,q=(a-b)*x+(a+b)*y
   const c=k=>k===1?'':String(k)
   return [sistema(T`${a+b}x+${c(a-b)}y=${p}`,T`${c(a-b)}x+${a+b}y=${q}`),
   T`${2*a}x+${2*a}y=${p}+${valore(q)}`,
   T`${2*a}(x+y)=${p+q}`,T`x+y=${x+y}`]
 },
 T`I coefficienti si scambiano. Sommando membro a membro trovi $12(x+y)=84$. Come controllo, la differenza delle equazioni dà $10(x-y)=10$. La coppia $(4,3)$ soddisfa entrambe.|The coefficients swap places. Adding the equations gives $12(x+y)=84$. As a check their difference gives $10(x-y)=10$. The pair $(4,3)$ satisfies both.|Los coeficientes intercambian posiciones. Al sumar se obtiene $12(x+y)=84$. Como control, al restar resulta $10(x-y)=10$. El par $(4,3)$ cumple ambas.`)


 parte('due-vincoli','Problemi con due incognite|Problems with two unknowns|Problemas con dos incógnitas',['impostare-un-problema','problemi-con-due-incognite','metodo-di-sostituzione','metodo-di-riduzione'])
 serie(1,T`Un parcheggio contiene $N$ veicoli, tutti auto con quattro ruote o moto con due. Conti $R$ ruote a terra. Quante auto ci sono?|A car park has $N$ vehicles, all cars with four wheels or motorbikes with two. You count $R$ wheels on the ground. How many cars are there?|En un aparcamiento hay $N$ vehículos, todos coches de cuatro ruedas o motos de dos. Cuentas $R$ ruedas en el suelo. ¿Cuántos coches hay?`,
 'N R','34 106;57 194;82 286;76 252;115 346;68 238','x',(n,r)=>(r-2*n)/2,T`\dfrac{@2-2\cdot @1}{2}`)
 serie(2,T`Una sala vende $N$ biglietti, interi a $a$ euro e ridotti a $b$ euro. L’incasso è $S$ euro. Quanti sono i ridotti?|A venue sells $N$ tickets, full price at $a$ euros and reduced at $b$ euros. Revenue is $S$ euros. How many reduced tickets were sold?|Una sala vende $N$ entradas, normales a $a$ euros y reducidas a $b$ euros. Recauda $S$ euros. ¿Cuántas entradas reducidas se vendieron?`,
 'N a:EUR b:EUR S:EUR','80 14 9 980;125 16 10 1730;105 18 12 1710;92 15 8 1170;64 12 7 658;175 20 14 3080;120 15 9 1572','y',(n,a,b,s)=>(a*n-s)/(a-b),T`\dfrac{@2\cdot @1-@4}{@2-@3}`,
 [T`x+y=120,\quad 15x+9y=1572`,T`15(120-y)+9y=1572,\quad6y=228`],
 T`Se tutti pagassero intero l’incasso sarebbe $1800$ euro. Ogni ridotto toglie sei euro. Il controllo sui due conteggi dà $82\cdot15+38\cdot9=1572$ euro.|Full price for everyone would yield $1800$ euros. Each reduced ticket subtracts six euros. Checking both counts gives $82\cdot15+38\cdot9=1572$ euros.|Si todos pagaran la tarifa normal se recaudarían $1800$ euros. Cada entrada reducida resta seis euros. La comprobación de ambos recuentos da $82\cdot15+38\cdot9=1572$ euros.`)
 serie(2,T`Una prova di $N$ quesiti assegna $a$ punti per ogni risposta esatta e toglie $b$ punti per ogni errore. Rispondi a tutto e ottieni $P$ punti. Quante risposte sono esatte?|A test of $N$ questions gives $a$ points for each correct answer and deducts $b$ points for each error. You answer everything and score $P$ points. How many answers are correct?|En una prueba de $N$ preguntas ganas $a$ puntos por cada acierto y pierdes $b$ puntos por cada error. Respondes a todo y obtienes $P$ puntos. ¿Cuántos aciertos tienes?`,
 'N a b P','50 3 1 98;60 2 0.5 85;45 4 1 110;70 2 1 104;40 5 2 123;80 3 0.5 170','x',(n,a,b,p)=>(p+b*n)/(a+b),T`\dfrac{@4+@3\cdot @1}{@2+@3}`)
 serie(3,T`Due ordini contengono ciascuno $n$ cartelle uguali. Il primo comprende anche $a$ quaderni e costa $S$ euro. Il secondo comprende invece $b$ quaderni dello stesso tipo e costa $T$ euro. I prezzi unitari sono invariati. Trova il prezzo di una cartella.|Two orders each contain $n$ identical folders. The first also has $a$ notebooks and costs $S$ euros. The second instead has $b$ notebooks of the same kind and costs $T$ euros. Unit prices are unchanged. Find the price of one folder.|Dos pedidos contienen cada uno $n$ carpetas iguales. El primero lleva además $a$ cuadernos y cuesta $S$ euros. El segundo lleva en cambio $b$ cuadernos del mismo tipo y cuesta $T$ euros. Los precios unitarios son iguales. Halla el precio de una carpeta.`,
 'n a S:EUR b T:EUR','4 3 17 7 29;6 5 28 9 36;8 4 30 10 45;5 6 22 12 34;10 3 31 7 39;12 6 48 10 56;8 5 27 9 39','x:EUR',(n,a,s,b,t)=>(s-a*(t-s)/(b-a))/n,T`\dfrac{@3-@2\cdot\dfrac{@5-@3}{@4-@2}}{@1}`,
 [T`8x+5y=27,\quad 8x+9y=39`,T`4y=12,\quad y=3,\quad 8x=27-15`],
 T`Sottrai i due ordini per eliminare il costo delle cartelle. Trovato il prezzo di un quaderno, recupera il prezzo della cartella. Nel secondo ordine $8\cdot1{,}5+9\cdot3=39$ euro.|Subtract the orders to eliminate the folder cost. Use the price of a notebook to recover that of a folder. The second order gives $8\cdot1{,}5+9\cdot3=39$ euros.|Resta los pedidos para eliminar el coste de las carpetas. Con el precio de un cuaderno recupera el de la carpeta. El segundo pedido da $8\cdot1{,}5+9\cdot3=39$ euros.`)


 parte('quadratiche','Radici e vincoli di secondo grado|Quadratic roots and constraints|Raíces y condiciones de segundo grado',['equazione-secondo-grado','equazioni-incomplete','somma-e-prodotto','formula-risolutiva','problemi-di-secondo-grado'])
 algebra(1,'Trova entrambe le soluzioni reali senza perdere la soluzione nulla.|Find both real solutions without losing the zero root.|Halla ambas soluciones reales sin perder la raíz nula.',
 '3 8;5 -7;7 4;4 -9;6 11;9 -5',(a,x)=>[
 T`${a}x^2${seg(-a*x)}x=0`,
 T`${a}x(x${seg(-x)})=0`,T`x\in\{0,${x}\}`])
 algebra(2,'Usa somma e prodotto delle radici per risolvere l’equazione.|Use the sum and product of the roots to solve the equation.|Usa la suma y el producto de las raíces para resolver la ecuación.',
 '-6 11;-9 -4;5 13;-12 7;-8 15;4 17;-7 12',(x,y)=>[
 T`x^2${seg(-x-y)}x${seg(x*y)}=0`,
 T`x_1+x_2=${x+y},\qquad x_1x_2=${x*y}`,
 T`(x${seg(-x)})(x${seg(-y)})=0`,T`x\in\{${x},${y}\}`],
 T`Il prodotto negativo richiede segni opposti. Fra le coppie di divisori di $84$ cerca quella che differisce di cinque. La verifica con $(-7)^2-5(-7)-84=0$ conferma anche il segno della radice negativa.|A negative product requires opposite signs. Among factor pairs of $84$ find the two that differ by five. Checking $(-7)^2-5(-7)-84=0$ also confirms the sign of the negative root.|El producto negativo exige signos opuestos. Entre los pares de factores de $84$ busca los que difieren en cinco. La comprobación $(-7)^2-5(-7)-84=0$ confirma el signo de la raíz negativa.`)
 algebra(2,'Risolvi con il discriminante e riduci le frazioni.|Use the discriminant to solve and reduce any fractions.|Resuelve con el discriminante y simplifica las fracciones.',
 '2 3 4;3 5 -4;4 -3 5;5 7 3;6 -5 -3;8 3 -2',(a,n,x)=>{
   const b=-(a*x+n),c=n*x,d=b*b-4*a*c
   return [T`${a}x^2${seg(b)}x${seg(c)}=0`,T`\Delta=${d},\quad x=\dfrac{${-b}\pm ${Math.sqrt(d)}}{${2*a}}`,
   T`x\in\left\{${fr(n,a)},${x}\right\}`]
 })
 fig('Il lato lungo supera il lato corto di d.|The longer side exceeds the shorter side by d.|El lado largo supera al corto en d.',{poligoni:'0,0 5,0 5,2.7 0,2.7',etichette:'2.5,1.35,S;-0.5,1.35,x;2.5,-0.5,x+d'})
 serie(3,T`Un cortile rettangolare ha area $S$. Il lato maggiore supera quello minore di $d$ metri. Calcola la lunghezza del lato minore.|A rectangular courtyard has area $S$. Its longer side exceeds the shorter by $d$ metres. Find the shorter side length.|Un patio rectangular tiene área $S$. El lado mayor supera al menor en $d$ metros. Halla la longitud del lado menor.`,
 'S:m^2 d:m','126 5;160 12;234 5;315 6;308 8;198 7;204 5','x:m',(s,d)=>(Math.sqrt(d*d+4*s)-d)/2,T`\dfrac{\sqrt{@2^2+4\cdot @1}-@2}{2}`,
 [T`x(x+5)=204,\quad x^2+5x-204=0`,T`\Delta=25+816=841=29^2`],
 T`La radice $-17$ non può essere una lunghezza. Con quella positiva i lati sono $12\,\mathrm m$ e $17\,\mathrm m$. La loro differenza è cinque metri e il prodotto dà l’area richiesta.|The root $-17$ cannot be a length. The positive root gives sides of $12\,\mathrm m$ and $17\,\mathrm m$. Their difference is five metres and their product gives the required area.|La raíz $-17$ no puede ser una longitud. Con la positiva los lados son $12\,\mathrm m$ y $17\,\mathrm m$. Su diferencia es cinco metros y el producto da el área pedida.`)


 parte('soglie','Disequazioni, limiti di spesa e convenienza|Inequalities, budgets and price comparisons|Inecuaciones, presupuestos y comparación de precios',['disequazione','principi-disequazioni','problemi-con-disequazioni','controlli-rapidi'])

 algebra(1,T`Risolvi in $\mathbb R$. Indica da quale parte della soglia si trovano le soluzioni.|Solve in $\mathbb R$. Indicate which side of the threshold contains the solutions.|Resuelve en $\mathbb R$. Indica a qué lado del umbral están las soluciones.`,
 '4 21 3;7 29 -2;5 16 6;9 32 -4;11 23 5;6 18 -7',(a,b,x)=>[
 T`${b}-${a}x<${b-a*x}`,T`-${a}x<${-a*x}`,T`x>${x}`])
 serie(2,T`Per una spedizione si pagano $F$ euro fissi e $p$ euro per pacco. Quanti pacchi interi si possono inviare al massimo con $B$ euro?|A shipment costs a flat fee of $F$ euros plus $p$ euros per parcel. What is the greatest number of whole parcels that can be sent for $B$ euros?|Un envío cuesta $F$ euros fijos y $p$ euros por paquete. ¿Cuál es el máximo número de paquetes enteros que se puede enviar con $B$ euros?`,
 'F:EUR p:EUR B:EUR','3 5 41;7 6 79;9 8 97;12 9 110;15 4 89;16 7 125;8 3 37','n',(f,p,b)=>Math.floor((b-f)/p),T`\left\lfloor\dfrac{@3-@1}{@2}\right\rfloor`,
 [T`8+3n\le37`,T`3n\le 29,\quad n\le\dfrac{29}{3}`],
 T`Tolto il costo fisso, dividi il denaro rimasto per il prezzo di un pacco. Le parentesi con il piede in basso indicano l’arrotondamento per difetto. Nove pacchi costano $35$ euro e dieci costano $38$ euro, oltre il limite.|Subtract the flat fee and divide the remaining money by the cost per parcel. The floor brackets indicate rounding down. Nine parcels cost $35$ euros and ten cost $38$ euros, over budget.|Resta la cuota fija y divide el dinero restante por el coste de un paquete. Los corchetes de parte entera indican que se redondea hacia abajo. Nueve paquetes cuestan $35$ euros y diez cuestan $38$ euros, por encima del límite.`)
 serie(2,T`A un concorso sono iscritti $N$ candidati. La sala principale ha $A$ posti e ogni aula aggiuntiva ne ha $p$. Quante aule aggiuntive occorre aprire come minimo per far sedere tutti nello stesso momento?|There are $N$ candidates for an exam. The main hall has $A$ seats and each extra room has $p$ seats. What is the minimum number of extra rooms needed to seat everyone at once?|En una oposición hay $N$ aspirantes. El salón principal tiene $A$ plazas y cada aula adicional tiene $p$ plazas. ¿Cuántas aulas adicionales hay que abrir como mínimo para que todos se sienten al mismo tiempo?`,
 'N A p','295 140 32;485 210 25;620 280 42;750 360 45;912 405 30;1080 600 60','n',(n,a,p)=>Math.ceil((n-a)/p),T`\left\lceil\dfrac{@1-@2}{@3}\right\rceil`)
 serie(3,T`Il noleggio A costa $F$ euro fissi più $a$ euro per ora. Il noleggio B costa $G$ euro fissi più $b$ euro per ora. Per quale numero minimo di ore intere B costa strettamente meno di A?|Rental A costs $F$ euros plus $a$ euros per hour. Rental B costs $G$ euros plus $b$ euros per hour. What is the smallest whole number of hours for which B is strictly cheaper than A?|El alquiler A cuesta $F$ euros fijos más $a$ euros por hora. El alquiler B cuesta $G$ euros fijos más $b$ euros por hora. ¿Cuál es el mínimo número entero de horas para el que B resulta estrictamente más barato que A?`,
 'F:EUR a:EUR G:EUR b:EUR','9 12 35 7;12 15 42 9;16 18 55 11;20 24 61 14;24 16 60 12;28 22 85 10;15 13 47 9','n',(f,a,g,b)=>Math.floor((g-f)/(a-b))+1,T`\left\lfloor\dfrac{@3-@1}{@2-@4}\right\rfloor+1`,
 [T`47+9n<15+13n`,T`32<4n,\quad n>8`],
 T`La quota iniziale più alta di B si recupera risparmiando $4$ euro per ora. La soglia va superata. Dopo otto ore entrambi costano $119$ euro, dopo nove B costa $128$ euro contro i $132$ euro di A.|B’s larger initial fee is offset by saving $4$ euros per hour. The threshold must be exceeded. After eight hours both cost $119$ euros. After nine, B costs $128$ euros and A costs $132$ euros.|El mayor coste inicial de B se compensa ahorrando $4$ euros por hora. Hay que superar el umbral. A las ocho horas ambos cuestan $119$ euros. A las nueve B cuesta $128$ euros frente a los $132$ euros de A.`)
}

