import {coniche} from '../../coniche.mjs'

export default function(b){
 const {parte}=b,{s,fr,righe,dati}=coniche(b),T=String.raw
 const num=x=>String(Number(x.toFixed(7))).replace('.','{,}')
 const rat=(a,d)=>T`\dfrac{${a}}{${d}}`
 const fra=(a,d)=>fr(a,d).replace('frac','dfrac')

 // Sesto esercizio e guida restano distinti. La settima riga è l’esempio.
 function serie(l,t,casi,f,passi,nota){
  s(l,t,casi,(...v)=>{
   const [q,formula,y,stampa=num]=f(...v)
   const risposta=formula+stampa(y)
   return [q,risposta]
  },passi,nota)
 }

 parte('interi','Segni, parentesi e punteggi|Signs, brackets and scores|Signos, paréntesis y puntuaciones',['numeri-naturali-e-interi','regole-dei-segni','ordine-operazioni','espressioni-numeriche'])
 serie(1,'Un montacarichi parte dal piano $p$ sotto terra, sale di $a$ piani e ne scende $b$. Qual è il piano finale se il piano strada è zero?|A goods lift starts $p$ floors below ground, goes up $a$ floors and down $b$. What is the final floor if street level is zero?|Un montacargas parte de la planta $p$ bajo tierra, sube $a$ plantas y baja $b$. ¿En qué planta acaba si la calle está en la planta cero?',
 '3 8 7;5 11 2;2 7 5;6 9 4;4 13 8;7 12 9',(p,a,d)=>[dati('p='+p,'a='+a,'b='+d),T`-${p}+${a}-${d}=`,a-d-p])
 serie(2,'Calcola rispettando la precedenza delle operazioni.|Evaluate using the order of operations.|Calcula respetando la jerarquía de las operaciones.',
 '48 6 2 7;36 4 3 6;56 7 4 9;45 5 5 8;72 8 3 10;84 7 6 9;54 6 4 8',(a,d,b,c)=>[T`${a}:(-${d})-[${b}-${c}]^2`,T`-${a/d}-${(b-c)**2}=`,-a/d-(b-c)**2],
 [T`54:(-6)=-9,\qquad 4-8=-4`,T`(-4)^2=16,\qquad -9-16=-9+(-16)`],
 'Esegui la divisione e calcola il quadrato della differenza. Il primo termine è negativo e ne sottrai uno positivo, quindi il risultato deve essere minore di $-9$.|Divide and square the difference. The first term is negative and you subtract a positive term, so the result must be less than $-9$.|Haz la división y eleva la diferencia al cuadrado. Al primer término negativo le restas uno positivo, así que el resultado debe ser menor que $-9$.')
 serie(2,'Una prova assegna 3 punti per risposta esatta, toglie 2 per errore e lascia a zero le omissioni. Su $N$ domande hai $e$ errori e $b$ risposte in bianco. Trova il punteggio.|A test awards 3 points per correct answer, deducts 2 per error and gives zero for blanks. In $N$ questions you have $e$ errors and $b$ blanks. Find your score.|Una prueba suma 3 puntos por acierto, resta 2 por error y da cero por cada respuesta en blanco. De $N$ preguntas tienes $e$ errores y $b$ en blanco. Calcula la puntuación.',
 '42 8 5;38 7 3;65 12 6;50 15 7;75 11 12;32 14 9',(n,e,b)=>[dati('N='+n,'e='+e,'b='+b),T`3(${n}-${e}-${b})-2\cdot${e}=`,3*(n-e-b)-2*e])
 serie(3,'Calcola la differenza tra il valore assoluto indicato e il quoziente con segno.|Evaluate the given absolute value minus the signed quotient.|Calcula la diferencia entre el valor absoluto indicado y el cociente con signo.',
 '7 6 3 28 4;18 4 6 48 8;9 5 4 42 3;30 7 5 54 9;27 4 3 40 5;16 9 2 63 7;14 8 5 36 4',(a,b,c,n,d)=>[T`\lvert ${a}+(-${b})\cdot ${c}\rvert-${n}:(-${d})`,T`${Math.abs(a-b*c)}-(-${n/d})=`,Math.abs(a-b*c)+n/d],
 [T`14-8\cdot5=-26,\quad \lvert-26\rvert=26`,T`36:(-4)=-9,\qquad 26-(-9)=26+9`],
 'Dentro il valore assoluto esegui prima il prodotto. Il divisore negativo rende negativo il quoziente. Sottrarlo aumenta il primo termine di nove unità, come puoi controllare togliendo 9 al risultato.|Multiply first inside the absolute value. The negative divisor makes the quotient negative. Subtracting it increases the first term by nine, as you can check by taking 9 off the result.|Dentro del valor absoluto multiplica primero. El divisor negativo hace negativo el cociente. Al restarlo sumas nueve al primer término, como puedes comprobar quitando 9 al resultado.')

 parte('divisori','Divisibilità, gruppi e coincidenze|Divisibility, groups and common schedules|Divisibilidad, grupos y coincidencias',['multipli-e-divisori','criteri-divisibilita','numeri-primi','scomposizione','numero-divisori','mcd','mcm','problemi-mcd-mcm'])
 const mcd=(a,b)=>b?mcd(b,a%b):a
 const mcm=(a,b)=>a/mcd(a,b)*b
 serie(1,'Sostituisci la casella con la cifra più piccola che renda il codice divisibile per 9.|Replace the box with the smallest digit that makes the code divisible by 9.|Sustituye la casilla por la cifra más pequeña que haga el código divisible por 9.',
 '5 8 4;7 1 5;2 9 7;8 3 1;4 5 6;9 8 6',(a,b,c)=>{const u=a+b+c,m=9*Math.ceil(u/9);return[T`\overline{${a}${b}\square ${c}}`,T`${m}-(${a}+${b}+${c})=`,m-u]})
 serie(2,'Quanti sono i divisori positivi del numero, compresi 1 e il numero stesso?|How many positive divisors does the number have, including 1 and itself?|¿Cuántos divisores positivos tiene el número, incluidos el 1 y el propio número?',
 '2 1 1;2 2 1;1 3 1;2 1 2;4 1 1;3 1 2;3 2 1',(a,b,c)=>[String(2**a*3**b*5**c),T`2^{${a}}\cdot3^{${b}}\cdot5^{${c}}\;\Rightarrow\;(${a}+1)(${b}+1)(${c}+1)=`,(a+1)*(b+1)*(c+1)],
 [T`360=8\cdot45=2^3\cdot3^2\cdot5`,T`d=2^a3^b5^c,\qquad a\in\{0,1,2,3\},\quad b\in\{0,1,2\},\quad c\in\{0,1\}`],
 'Ogni divisore corrisponde a una scelta indipendente degli esponenti, incluso lo zero. Puoi controllare contando le coppie di divisori con prodotto 360. I primi membri sono $1,2,3,4,5,6,8,9,10,12,15,18$.|Each divisor comes from an independent choice of exponents, including zero. Check by counting pairs of divisors with product 360. Their smaller members are $1,2,3,4,5,6,8,9,10,12,15,18$.|Cada divisor corresponde a una elección independiente de los exponentes, incluido el cero. Comprueba contando las parejas de divisores de producto 360. Sus miembros menores son $1,2,3,4,5,6,8,9,10,12,15,18$.')
 serie(2,'Un ufficio assegna $a$ pratiche urgenti e $b$ ordinarie al maggior numero possibile di squadre. Ogni squadra riceve le stesse quantità per tipo e nulla avanza. Quante pratiche totali riceve ciascuna squadra?|An office assigns $a$ urgent files and $b$ ordinary ones to as many teams as possible. Each gets the same number of each type with none left. How many files in total does each team get?|Una oficina reparte $a$ expedientes urgentes y $b$ ordinarios entre el mayor número de equipos posible. Cada equipo recibe la misma cantidad de cada tipo sin sobrantes. ¿Cuántos expedientes recibe en total cada equipo?',
 '132 198;154 242;96 168;144 216;204 252;175 245',(a,b)=>[dati('a='+a,'b='+b),T`\dfrac{${a}+${b}}{${mcd(a,b)}}=`,(a+b)/mcd(a,b)])
 serie(3,'Tre controlli automatici si ripetono ogni $a,b,c$ minuti. Partono insieme adesso. Quante volte scatteranno ancora tutti insieme nelle prossime $H$ ore, incluso l’istante finale?|Three automatic checks repeat every $a,b,c$ minutes. All start now. How many more times will all three occur together in the next $H$ hours, including the endpoint?|Tres controles automáticos se repiten cada $a,b,c$ minutos. Empiezan juntos ahora. ¿Cuántas veces más coincidirán en las próximas $H$ horas, incluido el instante final?',
 '9 12 18 5;14 21 28 8;6 16 24 6;8 10 12 9;15 18 27 10;10 16 20 4;12 16 18 8',(a,b,c,h)=>{const m=mcm(mcm(a,b),c);return[dati('a='+a,'b='+b,'c='+c,'H='+h),T`\left\lfloor\dfrac{${h}\cdot60}{${m}}\right\rfloor=`,Math.floor(60*h/m)]},
 [T`12=2^2\cdot3,\quad16=2^4,\quad18=2\cdot3^2`,T`2^4\cdot3^2=144,\qquad 480=3\cdot144+48`],
 'Il minimo comune multiplo dà i minuti tra coincidenze. Prendi gli esponenti massimi dei fattori primi e conta solo gli intervalli completi. Le coincidenze cadono ai minuti 144, 288 e 432. La quarta sarebbe al minuto 576.|The least common multiple gives the minutes between coincidences. Take the largest exponent of each prime and count only complete intervals. The checks coincide at minutes 144, 288 and 432. The fourth would be at minute 576.|El mínimo común múltiplo da los minutos entre coincidencias. Toma los exponentes máximos de cada primo y cuenta solo intervalos completos. Coinciden en los minutos 144, 288 y 432. La cuarta vez sería en el minuto 576.')

 parte('frazioni','Frazioni a confronto e operazioni|Comparing and calculating with fractions|Comparación y operaciones con fracciones',['numeri-razionali','frazione','frazioni-equivalenti','confronto-frazioni','operazioni-frazioni'])
 const rid=(q,f,n,d)=>[q,f,n/d,()=>fra(n,d)]
 serie(1,'Riduci la frazione ai minimi termini.|Reduce the fraction to lowest terms.|Reduce la fracción a su mínima expresión.',
 '98 154;126 189;170 238;132 180;204 272;175 225',(a,b)=>{const d=mcd(a,b);return rid(rat(a,b),rat(a+':'+d,b+':'+d)+'=',a,b)})
 serie(2,'Quale delle due frazioni è più vicina a uno? Scrivila in forma ridotta.|Which fraction is closer to one? Give it in lowest terms.|¿Qué fracción está más cerca de uno? Escríbela en su forma irreducible.',
 '13 15 16 19;12 13 19 20;17 16 13 15;21 23 25 27;26 29 18 17;10 11 15 17;23 25 16 15',(a,b,c,d)=>{
 const x=Math.abs(a-b)*d,y=Math.abs(c-d)*b
 return rid(dati(rat(a,b),rat(c,d)),T`${rat(x,b*d)}${x<y?'<':'>'}${rat(y,b*d)}\;\Rightarrow\;f=`,x<y?a:c,x<y?b:d)
 },[T`\left|1-\dfrac{23}{25}\right|=\dfrac{2}{25},\qquad \left|1-\dfrac{16}{15}\right|=\dfrac1{15}`,T`2\cdot15=30,\qquad 1\cdot25=25`],
 'Confronta le distanze da uno anche quando una frazione supera l’unità. La distanza minore identifica la risposta. Come controllo, i due scarti sono circa $0{,}08$ e $0{,}067$.|Compare absolute distances from one even when a fraction exceeds one. The shorter distance gives the answer. As a check the two gaps are about $0{,}08$ and $0{,}067$.|Compara las distancias a uno aunque una fracción supere la unidad. La distancia menor indica la respuesta. Como comprobación, las diferencias son aproximadamente $0{,}08$ y $0{,}067$.')
 serie(2,'Sottrai il prodotto e riduci il risultato ai minimi termini.|Subtract the product and reduce the result to lowest terms.|Resta el producto y reduce el resultado a su mínima expresión.',
 '7 8 3 4 5 6;11 12 4 9 3 8;2 5 5 6 9 10;5 7 3 8 14 9;4 9 7 12 8 7;5 6 9 10 5 12',(a,b,c,d,e,f)=>rid(T`${rat(a,b)}-${rat(c,d)}\cdot${rat(e,f)}`,rat(a*d*f+'-'+b*c*e,b*d*f)+'=',a*d*f-b*c*e,b*d*f))
 serie(3,'Calcola il quoziente delle due somme e semplifica.|Divide the first sum by the second and simplify.|Divide la primera suma por la segunda y simplifica.',
 '2 3 1 4 1 2 1 3;3 8 1 6 1 4 2 3;2 5 3 10 1 2 1 6;5 9 2 3 1 6 7 12;1 8 3 4 1 3 1 2;5 12 3 8 2 9 1 3;3 5 1 4 2 3 1 6',(a,b,c,d,e,f,g,h)=>{const n=a*d+b*c,m=e*h+f*g
 return rid(T`\left(${rat(a,b)}+${rat(c,d)}\right):\left(${rat(e,f)}+${rat(g,h)}\right)`,T`${fra(n,b*d)}\cdot${fra(f*h,m)}=`,n*f*h,b*d*m)},
 [T`\dfrac35+\dfrac14=\dfrac{12+5}{20}=\dfrac{17}{20}`,T`\dfrac23+\dfrac16=\dfrac{4+1}6=\dfrac56`],
 'Completa le somme prima di invertire il divisore. La prima somma supera di poco la seconda. Il quoziente deve quindi essere poco maggiore di uno.|Finish the sums before inverting the divisor. The first sum is slightly larger than the second, so the quotient should be just above one.|Completa las sumas antes de invertir el divisor. La primera suma supera en poco a la segunda, por lo que el cociente debe ser ligeramente mayor que uno.')

 parte('resti','Parti dell’intero e del resto|Fractions of a whole and of a remainder|Fracciones del total y del resto',['frazione-di-un-numero','problemi-inversi','frazione-del-resto'])
 serie(1,'In un archivio la frazione $f$ di $N$ fascicoli è già digitalizzata. Quanti fascicoli mancano?|A fraction $f$ of the $N$ files in an archive has been digitised. How many files remain?|En un archivo ya se ha digitalizado la fracción $f$ de $N$ expedientes. ¿Cuántos faltan?',
 '396 7 11;512 5 8;780 11 13;432 5 9;924 4 7;1050 13 15',(n,a,b)=>[dati('N='+n,'f='+rat(a,b)),T`${n}\cdot${rat(b-a,b)}=`,n*(b-a)/b])
 serie(2,'Dopo avere assegnato la frazione $f$ dei posti di un corso, restano $r$ posti liberi. Quanti posti aveva il corso in totale?|After a fraction $f$ of the places on a course has been filled, $r$ places are free. How many places were there in total?|Tras asignar la fracción $f$ de las plazas de un curso quedan $r$ libres. ¿Cuántas plazas había en total?',
 '5 8 27;7 12 45;2 7 85;9 11 18;4 9 55;8 15 77;7 10 42',(a,b,r)=>[dati('f='+rat(a,b),'r='+r),T`${r}\cdot${rat(b,b-a)}=`,r*b/(b-a)],
 [T`1-\dfrac7{10}=\dfrac3{10},\qquad \dfrac3{10}N=42`,T`\dfrac{N}{10}=42:3=14,\quad N=14\cdot10`],
 'I posti liberi rappresentano tre decimi. Prima risali a un decimo, poi all’intero. La verifica dà 98 posti occupati e 42 liberi.|The free places represent three tenths. Find one tenth first, then the whole. The check gives 98 occupied and 42 free places.|Las plazas libres representan tres décimas partes. Halla primero una décima y luego el total. La comprobación da 98 plazas ocupadas y 42 libres.')
 serie(2,'Al mattino si esamina la frazione $f$ delle $N$ domande e nel pomeriggio la frazione $g$ delle rimanenti. Quante domande si esaminano nel pomeriggio?|In the morning staff review a fraction $f$ of $N$ applications. In the afternoon they review a fraction $g$ of those remaining. How many do they review in the afternoon?|Por la mañana se revisa la fracción $f$ de las $N$ solicitudes y por la tarde la fracción $g$ de las restantes. ¿Cuántas se revisan por la tarde?',
 '432 5 9 3 4;735 2 7 4 5;960 3 8 7 10;540 7 12 2 5;880 3 11 5 8;630 4 9 3 7',(n,a,b,c,d)=>[dati('N='+n,'f='+rat(a,b),'g='+rat(c,d)),T`${n*(b-a)/b}\cdot${rat(c,d)}=`,n*(b-a)*c/b/d])
 serie(3,'Una biblioteca presta la frazione $f$ delle copie di un manuale e riserva la frazione $g$ di quelle rimaste. Restano disponibili $r$ copie. Quante ne ha prestate?|A library lends a fraction $f$ of its copies of a handbook and reserves a fraction $g$ of the remaining copies. There are $r$ copies still available. How many did it lend?|Una biblioteca presta la fracción $f$ de los ejemplares de un manual y reserva la fracción $g$ de los restantes. Quedan $r$ disponibles. ¿Cuántos ha prestado?',
 '3 5 1 4 18;4 7 2 3 8;5 8 1 3 24;2 9 3 7 28;7 10 2 5 27;3 11 5 8 15;5 9 3 8 20',(a,b,c,d,r)=>[dati('f='+rat(a,b),'g='+rat(c,d),'r='+r),T`${r}\cdot${rat(d,d-c)}\cdot${rat(a,b-a)}=`,r*d*a/(d-c)/(b-a)],
 [T`20:\dfrac58=32,\qquad 32=\dfrac49N`,T`N=32\cdot\dfrac94=72,\qquad \dfrac59N=72-32`],
 'Risalendo dai dati finali trovi prima le 32 copie rimaste dopo i prestiti. Per ogni quattro copie rimaste ne sono state prestate cinque. Delle 32 copie, 12 sono riservate e 20 disponibili.|Work backwards to find the 32 copies left after lending. For every four copies left, five were lent. Of the 32 copies, 12 are reserved and 20 available.|Retrocede desde los datos finales para hallar los 32 ejemplares que quedaron tras los préstamos. Por cada cuatro que quedaron se prestaron cinco. De los 32, hay 12 reservados y 20 disponibles.')

 parte('decimali','Decimali, periodi e arrotondamenti|Decimals, repeating digits and rounding|Decimales, periodos y redondeos',['numeri-decimali','frazione-generatrice','arrotondamento','frazioni-e-decimali-noti'])
 const due=x=>x.toFixed(2).replace('.','{,}')
 serie(1,'Trasforma il decimale finito in una frazione ridotta.|Convert the terminating decimal to a fraction in lowest terms.|Convierte el decimal exacto en una fracción irreducible.',
 '375;825;145;875;625;485',a=>rid(num(a/1000),rat(a,1000)+'=',a,1000))
 serie(2,'Trova la frazione generatrice del periodico misto in forma ridotta.|Write the mixed recurring decimal as a fraction in lowest terms.|Halla la fracción generatriz irreducible del decimal periódico mixto.',
 '1 2 4;0 4 6;2 3 8;0 7 2;3 5 1;1 8 3;2 1 6',(a,b,c)=>{const u=a*10+b,v=u*10+c
 return rid(T`${a}{,}${b}\overline{${c}}`,rat(v+'-'+u,90)+'=',v-u,90)},
 [T`x=2{,}1\overline6,\quad 10x=21{,}\overline6,\quad 100x=216{,}\overline6`,T`100x-10x=216-21=195,\quad 90x=195`],
 'Sposta la virgola finché le due parti decimali coincidono, poi sottrai. Riduci dividendo per 15. Il risultato è poco maggiore di due perché il numeratore supera il doppio del denominatore di una sola unità.|Shift the decimal point until the fractional parts match, then subtract. Reduce by dividing by 15. The result is just above two because the numerator is only one more than twice the denominator.|Desplaza la coma hasta que coincidan las partes decimales y resta. Simplifica dividiendo por 15. El resultado es algo mayor que dos porque el numerador supera en una unidad al doble del denominador.')
 serie(2,'La spesa totale di $S$ euro è riferita a $n$ richieste. Arrotonda il costo medio per richiesta al centesimo di euro.|The total cost of $S$ euros covers $n$ requests. Round the average cost per request to the nearest cent.|El gasto total de $S$ euros corresponde a $n$ solicitudes. Redondea el coste medio por solicitud al céntimo.',
 '214 9;146 11;85 14;130 16;223 17;391 13',(a,b)=>[dati('S='+a,'n='+b),T`${rat(a,b)}\simeq `,Math.floor((a*200+b)/(2*b))/100,due])
 serie(3,'Per $n$ voci dello stesso importo $x$ in euro, confronta due metodi. Arrotonda al centesimo prima ogni voce e poi somma. Sottrai da questo totale quello arrotondato solo alla fine. Nei casi a metà arrotonda verso l’alto.|For $n$ entries of $x$ euros each, compare two methods. Round each entry to cents before adding. From that total subtract the total rounded only at the end. Round ties upwards.|Para $n$ partidas de $x$ euros cada una, compara dos métodos. Redondea cada partida al céntimo antes de sumar. Resta de ese total el total redondeado solo al final. En los empates redondea hacia arriba.',
 '12 1486;25 3752;40 4527;18 2995;15 8254;36 1628;24 3316',(n,x)=>{const a=n*Math.floor((x+5)/10),b=Math.floor((n*x+5)/10)
 return[dati('n='+n,'x='+num(x/1000)),T`${due(a/100)}-${due(b/100)}=`,(a-b)/100,due]},
 [T`3{,}316\simeq3{,}32,\qquad 24\cdot3{,}32=79{,}68`,T`24\cdot3{,}316=79{,}584\simeq79{,}58`],
 'Ogni voce arrotondata aumenta di quattro millesimi. Il totale cresce di 96 millesimi, mentre l’altro metodo toglie quattro millesimi al totale esatto. La differenza è quindi di dieci centesimi.|Rounding each entry adds four thousandths. This adds 96 thousandths overall, while the other method removes four thousandths from the exact total. The difference is therefore ten cents.|Al redondear cada partida se suman cuatro milésimas. En conjunto se añaden 96 milésimas, mientras que el otro método quita cuatro milésimas al total exacto. La diferencia es de diez céntimos.')

 parte('potenze','Potenze e ordine di grandezza|Powers and order of magnitude|Potencias y orden de magnitud',['potenze','proprieta-potenze','esponente-negativo','notazione-scientifica','ordine-di-grandezza'])
 serie(1,'Scrivi come potenza di una sola base e calcola.|Write as one power and evaluate.|Escribe como una sola potencia y calcula.',
 '2 7 5 8;3 6 2 5;5 4 3 5;4 7 1 5;7 5 2 5;6 3 6 7',(a,b,c,d)=>[T`\dfrac{${a}^{${b}}\cdot${a}^{${c}}}{${a}^{${d}}}`,T`${a}^{${b}+${c}-${d}}=`,a**(b+c-d)])
 serie(2,'Elimina l’esponente negativo e sottrai. Riduci il risultato.|Remove the negative exponent and subtract. Simplify the result.|Elimina el exponente negativo y resta. Simplifica el resultado.',
 '3 5 2;4 7 3;2 5 6;5 8 7;6 7 4;3 8 5;4 9 5',(a,b,c)=>rid(T`\left(${rat(a,b)}\right)^{-2}-${rat(c,a)}`,rat(b*b+'-'+a*c,a*a)+'=',b*b-a*c,a*a),
 [T`\left(\dfrac49\right)^{-2}=\left(\dfrac94\right)^2=\dfrac{81}{16}`,T`\dfrac54=\dfrac{20}{16},\qquad \dfrac{81}{16}-\dfrac{20}{16}=\dfrac{61}{16}`],
 'Inverti la frazione, poi elevala al quadrato. Porta il secondo termine allo stesso denominatore. Come controllo, il quadrato è poco maggiore di 5 e la sottrazione lascia un valore compreso fra 3 e 4.|Invert the fraction and square it. Bring the second term to the same denominator. As a check the square is just over 5, and subtraction leaves a value between 3 and 4.|Invierte la fracción y elévala al cuadrado. Pasa el segundo término al mismo denominador. Como comprobación, el cuadrado es algo mayor que 5 y la resta deja un valor entre 3 y 4.')
 const sci=(a,b)=>T`${num(a)}\cdot10^{${b}}`
 serie(2,'Calcola il prodotto e scrivilo in notazione scientifica normalizzata.|Evaluate the product in normalised scientific notation.|Calcula el producto y exprésalo en notación científica normalizada.',
 '2.5 6 8 -4;4.8 -4 5 9;3.5 -6 6 2;7.2 3 4 -8;6.4 -3 2 -5;8.5 7 3 -2',(a,b,c,d)=>[T`(${sci(a,b)})(${sci(c,d)})`,sci(a*c,b+d)+'=',a*c*10**(b+d),()=>sci(a*c/10,b+d+1)])
 serie(3,'Trova l’ordine di grandezza della somma. Per $a$ tra 1 incluso e 10 escluso, porta $10^n$ a $10^{n+1}$ se il coefficiente $a$ di $a\\cdot10^n$ è almeno 5.|Find the order of magnitude of the sum. For $a$ from 1 inclusive to 10 exclusive, raise $10^n$ to $10^{n+1}$ if the coefficient $a$ in $a\\cdot10^n$ is at least 5.|Halla el orden de magnitud de la suma. Para $a$ entre 1 incluido y 10 excluido, pasa de $10^n$ a $10^{n+1}$ si el coeficiente $a$ de $a\\cdot10^n$ es al menos 5.',
 '4.3 6 6;4.6 -3 5;2.9 5 9;4.2 -6 8;9.8 3 6;3.9 -2 7;4.7 4 4',(a,n,b)=>{const u=Math.round(a*10)+b,e=n+(u>=50?1:0)
 return[sci(a,n)+'+'+sci(b,n-1),sci(u>=100?u/100:u/10,n+(u>=100?1:0))+T`\;\Rightarrow\;`,e,x=>T`10^{${x}}`]},
 [T`4\cdot10^3=0{,}4\cdot10^4`,T`(4{,}7+0{,}4)\cdot10^4=5{,}1\cdot10^4`],
 'Porta gli addendi alla stessa potenza di dieci. La somma supera la soglia anche se nessuno dei due addendi la raggiunge da solo. Il valore esatto è 51000, maggiore di 50000.|Use the same power of ten for both terms. The sum crosses the threshold even though neither term alone does. The exact value is 51000, greater than 50000.|Expresa los sumandos con la misma potencia de diez. La suma supera el umbral aunque ninguno de ellos lo alcance por sí solo. El valor exacto es 51000, mayor que 50000.')

 parte('radici','Radici, stime e controlli rapidi|Roots, estimates and quick checks|Raíces, estimaciones y comprobaciones rápidas',['radici','proprieta-radici','stima-radici','metodi-rapidi'])
 serie(1,'Calcola la somma delle due radici reali.|Find the sum of the two real roots.|Calcula la suma de las dos raíces reales.',
 '13 4;17 5;9 11;16 8;21 6;8 12',(a,b)=>[T`\sqrt{${a*a}}+\sqrt[3]{-${b**3}}`,T`${a}-${b}=`,a-b])
 serie(2,'Semplifica il quoziente senza approssimare le radici.|Simplify the quotient without approximating the roots.|Simplifica el cociente sin aproximar las raíces.',
 '3 7 3 2;5 8 2 3;7 6 2 5;2 11 5 4;11 5 1 3;6 7 1 4;2 9 3 5',(k,a,b,c)=>rid(T`\dfrac{\sqrt{${a*a*k}}-\sqrt{${b*b*k}}}{\sqrt{${c*c*k}}}`,rat(a+'-'+b,c)+'=',a-b,c),
 [T`\sqrt{162}=9\sqrt2,\quad \sqrt{18}=3\sqrt2,\quad \sqrt{50}=5\sqrt2`,T`\dfrac{(9-3)\sqrt2}{5\sqrt2}=\dfrac{6\sqrt2}{5\sqrt2}`],
 'Estrai i quadrati perfetti. Puoi semplificare il fattore comune dopo averlo raccolto al numeratore. Moltiplicando la risposta per il denominatore si ritrova $6\\sqrt2$.|Extract the perfect squares. Cancel the common factor once you have factored it out of the numerator. Multiplying the answer by the denominator recovers $6\\sqrt2$.|Extrae los cuadrados perfectos. Cancela el factor común tras sacarlo del numerador. Al multiplicar la respuesta por el denominador recuperas $6\\sqrt2$.')
 serie(2,'Un pannello quadrato ha area $S$ in centimetri quadrati. Arrotonda la lunghezza del lato al centimetro più vicino.|A square panel has area $S$ in square centimetres. Round its side length to the nearest centimetre.|Un panel cuadrado tiene área $S$ en centímetros cuadrados. Redondea su lado al centímetro más cercano.',
 '580;640;836;1090;1545;2020',a=>{const h=Math.floor(Math.sqrt(a))+.5
 return['S='+a,T`${a}${a<h*h?'<':'>'}${num(h)}^2\;\Rightarrow\;\sqrt{${a}}\simeq `,Math.round(Math.sqrt(a))]})
 serie(3,'Per stimare a mente il quoziente, arrotonda ciascuno dei tre dati a una cifra significativa prima di calcolare. Quale stima ottieni?|Estimate the quotient mentally by rounding each of the three inputs to one significant figure before calculating. What estimate do you get?|Para estimar mentalmente el cociente, redondea cada uno de los tres datos a una cifra significativa antes de calcular. ¿Qué estimación obtienes?',
 '3.98 712 0.21;0.59 1960 3.93;8.2 49.4 0.041;0.318 84 1.94;61 0.72 0.0297;19.7 598 0.78;0.806 296 0.039',(a,b,c)=>{const [u,v,w]=[a,b,c].map(x=>Number(x.toPrecision(1)))
 return[rat(num(a)+T`\cdot `+num(b),num(c)),rat(num(u)+T`\cdot `+num(v),num(w))+'=',u*v/w]},
 [T`0{,}806\simeq0{,}8,\quad296\simeq300,\quad0{,}039\simeq0{,}04`,T`\dfrac{0{,}8}{0{,}04}=\dfrac{80}{4}=20,\quad20\cdot300=6000`],
 'Gli zeri prima della prima cifra diversa da zero non sono significativi. Conviene dividere i due decimali per primi. Per controllo, moltiplicando 6000 per $0{,}04$ recuperi 240, il numeratore stimato.|Leading zeros are not significant. Divide the two decimals first. Multiplying 6000 by $0{,}04$ recovers 240, the estimated numerator.|Los ceros iniciales no son significativos. Conviene dividir primero los dos decimales. Como comprobación, al multiplicar 6000 por $0{,}04$ recuperas 240, el numerador estimado.')
}
