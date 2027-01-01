import {coniche} from '../../coniche.mjs'

export default function(b){
 const {parte}=b,{s,F,dati}=coniche(b),T=String.raw
 const campi=(nomi,...v)=>dati(...nomi.split(' ').map((n,i)=>n+'='+v[i]))
 const seq=n=>Array.from({length:n},(_,i)=>i)
 const prod=v=>v.join(T`\cdot `)

 const seg=x=>x>0?'+'+x:String(x)
 const p=x=>'('+seg(x)+')'
 const mag=x=>T`\lvert ${seg(x)}\rvert`
 const lista=v=>dati(...v.map(seg))
 const abs=Math.abs
 const linea=F('Ogni tacca vale un’unità. I numeri crescono verso destra.|Each tick marks one unit. Numbers increase to the right.|Cada marca indica una unidad. Los números crecen hacia la derecha.',
 seq(13).map(i=>T`${i},-0.18 ${i},0.18`).join(';'),seq(13).map(i=>T`${i},-0.65,${seg(i-6)}`).join(';'),{frecce:'-0.6,0,13,0'})
 parte('retta','A destra e a sinistra dello zero|To the right and left of zero|A la derecha y a la izquierda del cero',['numeri-relativi','retta-orientata','confronto'])
 s(1,'Parti da $A$ e vai di $s$ unità a destra. A quale numero arrivi?|Start at $A$ and move $s$ units to the right. Where do you land?|Parte de $A$ y avanza $s$ unidades a la derecha. ¿A qué número llegas?',
 '-6 3;-4 4;-3 8;-2 6;0 2;1 5',(a,d)=>[campi('A s',seg(a),d),seg(a+d)])
 s(2,'Inserisci il segno $<$, $>$ o $=$. Aiutati con le posizioni sulla retta.|Insert $<$, $>$ or $=$. Use the positions on the number line.|Escribe $<$, $>$ o $=$. Usa las posiciones en la recta.',
 '-6 -2;3 -5;0 -3;2 5;-4 -4;-1 0;-2 -5',(a,c)=>[T`${seg(a)}\ \square\ ${seg(c)}`,seg(a)+(a<c?'<':a>c?'>':'=')+seg(c)],
 [T`-5<-4<-3<-2`,T`-5<-2`],
 'Parti da meno cinque e fai tre passi a destra. Arrivi a meno due. Il numero più a destra è il maggiore. Controlla che il segno si apra verso meno due, che nella domanda compare a sinistra.|Start at minus five and take three steps right. You reach minus two. The number further right is greater. Check that the sign opens towards minus two, which is on the left in the question.|Parte de menos cinco y da tres pasos a la derecha. Llegas a menos dos. El número situado más a la derecha es mayor. Comprueba que el signo se abra hacia menos dos, que aparece a la izquierda en la pregunta.',linea)
 s(2,'Scrivi in ordine crescente tutti gli interi strettamente compresi tra $A$ e $B$. Lascia fuori i due estremi.|List all integers strictly between $A$ and $B$ in increasing order. Leave out both endpoints.|Escribe en orden creciente todos los enteros entre $A$ y $B$, sin incluir los extremos.',
 '-6 -2;-5 0;-3 2;-2 4;-1 5;0 6',(a,c)=>[campi('A B',seg(a),seg(c)),lista(seq(c-a-1).map(j=>a+j+1))])
 s(3,'Hai fatto $s$ passi unitari verso sinistra e sei arrivato in $B$. Trova la partenza $A$ e scrivi i numeri incontrati dalla partenza all’arrivo, estremi inclusi.|You took $s$ unit steps left and arrived at $B$. Find the start $A$ and list the numbers visited from start to finish, including both endpoints.|Has dado $s$ pasos de una unidad a la izquierda y has llegado a $B$. Halla el inicio $A$ y escribe los números recorridos desde el inicio hasta la llegada, incluidos ambos extremos.',
 '3 -4;5 -3;4 -6;6 0;3 1;6 -1;5 -2',(d,c)=>[campi('s B',d,seg(c)),dati('A='+seg(c+d),lista(seq(d).map(i=>c+d-1-i)))],
 [T`-2\to-1\to0`,T`0\to+1\to+2\to+3`],
 'Ripercorri la strada al contrario con cinque passi a destra. Due bastano per arrivare a zero e altri tre portano a più tre. Verifica tornando a sinistra. Nella lista ci sono sei numeri e cinque spazi fra loro.|Retrace the route with five steps right. Two take you to zero and three more take you to plus three. Check by moving left again. The list has six numbers with five gaps between them.|Recorre el camino al revés con cinco pasos a la derecha. Dos te llevan al cero y tres más a más tres. Comprueba el resultado volviendo a la izquierda. Hay seis números y cinco espacios entre ellos.',linea)

 parte('opposti','Segno, distanza e opposto|Sign, distance and opposite|Signo, distancia y opuesto',['valore-assoluto','concordi-discordi','numeri-opposti','confronto'])
 s(1,'Quale dei tre numeri ha lo stesso segno di $a$? Scrivilo insieme al suo valore assoluto.|Which of the three numbers has the same sign as $a$? Give it and its absolute value.|¿Cuál de los tres números tiene el mismo signo que $a$? Escríbelo junto con su valor absoluto.',
 '-8 9 -3 4;3 6 -5 -12;-1 12 3 -7;7 -5 1 -2;-10 -13 8 9;16 -3 -12 11',(a,...v)=>{const u=v.find(x=>x*a>0);return [dati('a='+seg(a),lista(v)),dati(seg(u),mag(u)+'='+abs(u))]})
 s(2,T`Trova i due interi opposti distanti $d$ da zero. Scrivi per primo quello minore.|Find the two opposite integers $d$ units from zero. Write the smaller one first.|Halla los dos enteros opuestos que están a $d$ unidades del cero. Escribe primero el menor.`,
 '4;7;9;12;20;31;6',d=>['d='+d,lista([-d,d])],
 [T`\lvert -6\rvert=6,\qquad\lvert+6\rvert=6`,T`-6<0<+6`],
 'Conta sei unità dallo zero verso sinistra e poi sei dallo zero verso destra. Ottieni due numeri con lo stesso valore assoluto e segni diversi. Verifica che il primo stia a sinistra dello zero.|Count six units left from zero and then six right from zero. You get two numbers with the same absolute value and different signs. Check that the first lies to the left of zero.|Cuenta seis unidades desde el cero hacia la izquierda y luego seis desde el cero hacia la derecha. Obtienes dos números con igual valor absoluto y distinto signo. Comprueba que el primero quede a la izquierda del cero.')
 s(2,'Scrivi prima il numero più vicino a zero e poi il più lontano fra i quattro. Confronta le distanze senza segno.|Write the number closest to zero first, then the one furthest from zero among the four. Compare unsigned distances.|Escribe primero el número más cercano al cero y después el más alejado de los cuatro. Compara las distancias sin signo.',
 '-8 3 -2 6;5 -10 -3 7;-11 0 1 4;6 -7 2 14;20 -17 -4 -9;4 -5 1 -8',(...v)=>{const w=[...v].sort((a,c)=>abs(a)-abs(c));return [lista(v),lista([w[0],w[3]])]})
 s(3,T`Scrivi in ordine crescente tutti gli interi $x$ che soddisfano la doppia condizione sul valore assoluto.|List in increasing order all integers $x$ that satisfy both bounds on the absolute value.|Escribe en orden creciente todos los enteros $x$ que cumplen las dos condiciones sobre el valor absoluto.`,
 '1 3;2 5;4 7;5 7;6 10;9 12;3 6',(a,c)=>[T`${a}\le\lvert x\rvert<${c}`,lista(seq(2*c-1).map(i=>i-c+1).filter(t=>abs(t)>=a))],
 [T`\lvert x\rvert=3,\ 4,\ 5`,T`x=\pm3,\ \pm4,\ \pm5`],
 'La distanza può valere 3 perché il primo segno ammette l’uguaglianza. Non può valere 6. Per ciascuna delle tre distanze scrivi entrambi i segni. Ricontando trovi sei numeri e lo zero resta escluso.|The distance can be 3 because the first sign allows equality. It cannot be 6. Write both signs for each of the three distances. Count again to check that you have six numbers and zero is excluded.|La distancia puede valer 3 porque el primer signo permite la igualdad. No puede valer 6. Escribe ambos signos para cada una de las tres distancias. Al contar de nuevo encontrarás seis números y el cero quedará excluido.')

 parte('addizioni','Il segno della somma|The sign of a sum|El signo de la suma',['addizione','parentesi-e-segni','proprieta-addizione'])
 const somma=(...v)=>v.map(p).join('+')
 s(1,'Somma i due numeri concordi. Mantieni il loro segno comune.|Add the two numbers with the same sign. Keep their common sign.|Suma los dos números del mismo signo. Conserva el signo común.',
 '-5 -9;7 16;-12 -8;14 10;-17 -13;25 15',(a,c)=>[somma(a,c),seg(a+c)])
 s(2,'I due addendi hanno segni diversi. Confronta i loro valori assoluti e poi calcola la somma.|The addends have different signs. Compare their absolute values and then find the sum.|Los sumandos tienen distinto signo. Compara sus valores absolutos y calcula la suma.',
 '9 -14;-6 15;-18 8;17 -12;20 -20;-25 16;13 -21',(a,c)=>[somma(a,c),seg(a+c)],
 [T`\lvert +13\rvert=13,\quad\lvert -21\rvert=21`,T`21>13,\quad21-13=8`],
 'Il numero con valore assoluto maggiore è negativo. Scrivi il suo segno davanti alla differenza tra 21 e 13. Per controllare sulla retta, da più tredici fai tredici passi a sinistra fino a zero e altri otto a sinistra.|The number with the larger absolute value is negative. Put its sign before the difference between 21 and 13. To check on the number line, start at plus thirteen and move thirteen steps left to zero, then eight more to the left.|El número de mayor valor absoluto es negativo. Pon su signo delante de la diferencia entre 21 y 13. Para comprobarlo en la recta, parte de más trece y da trece pasos a la izquierda hasta el cero y ocho más a la izquierda.')
 s(2,'Cambia l’ordine degli addendi per riunire due opposti. Quanto vale la somma?|Reorder the addends to put two opposite numbers together. What is the sum?|Cambia el orden de los sumandos para juntar dos opuestos. ¿Cuánto vale la suma?',
 '-6 14 6 9;15 -8 -9 -15;23 -4 -23 4;-10 6 -6 -11;-12 17 12 -22;8 5 -19 -5',(...v)=>[somma(...v),seg(v.reduce((a,c)=>a+c))])
 s(3,'In tre turni di un gioco hai ottenuto le variazioni di punteggio indicate. Partendo da zero, quale variazione serve nel quarto turno per chiudere di nuovo a zero?|The numbers show your score changes over three rounds. You started at zero. What change in the fourth round would bring you back to zero?|Los números indican cómo cambió tu puntuación en tres rondas. Partiste de cero. ¿Qué cambio necesitas en la cuarta ronda para volver a cero?',
 '12 -8 -7;-13 7 11;19 -14 -5;8 -17 -16;-25 16 15;22 -6 -8;-14 23 -16',(a,c,d)=>[T`${somma(a,c,d)}+\square=0`,T`\square=${seg(-a-c-d)}`],
 [T`(-14)+(+23)=+9`,T`(+9)+(-16)=-7`,T`(-7)+(+7)=0`],
 'Dopo tre turni mancano sette punti per tornare a zero. Il quarto cambiamento deve essere l’opposto del punteggio raggiunto. Controlla che i 30 punti guadagnati in totale compensino i 30 persi.|After three rounds you need seven points to return to zero. The fourth change must be the opposite of the score so far. Check that the total gain of 30 points cancels the 30 lost.|Tras tres rondas faltan siete puntos para volver a cero. El cuarto cambio debe ser el opuesto de la puntuación alcanzada. Comprueba que los 30 puntos ganados en total compensen los 30 perdidos.')

 parte('differenze','Sottrarre e togliere le parentesi|Subtracting and removing brackets|Restar y quitar paréntesis',['sottrazione','somma-algebrica','meno-davanti-alla-parentesi'])
 const dif=(a,c)=>p(a)+'-'+p(c)
 s(1,'Sostituisci la sottrazione con l’addizione dell’opposto. Poi calcola.|Replace subtraction with addition of the opposite. Then calculate.|Cambia la resta por la suma del opuesto. Después calcula.',
 '-8 2;3 -12;-10 -4;0 -16;6 13;-12 -12',(a,c)=>[dif(a,c),somma(a,-c)+'='+seg(a-c)])
 s(2,'Il termometro passa da $A$ a $B$. Calcola la variazione con il segno, cioè la temperatura finale meno quella iniziale.|The thermometer reading changes from $A$ to $B$. Find the signed change, final temperature minus initial temperature.|El termómetro pasa de $A$ a $B$. Calcula el cambio con signo, la temperatura final menos la inicial.',
 '-7 4;6 -8;-6 -10;0 -9;11 7;5 5;-13 -5',(a,c)=>{const u=T`\,{}^\circ\mathrm C`;return [campi('A B',seg(a)+u,seg(c)+u),dif(c,a)+'='+seg(c-a)+u]},
 [T`\Delta T=B-A`,T`(-5)-(-13)=(-5)+(+13)`,T`13-5=8`],
 'Sottrai la lettura iniziale anche se è negativa. Il suo opposto è più tredici. Il risultato deve essere positivo perché la temperatura sale. Se aggiungi otto gradi a meno tredici ritrovi meno cinque.|Subtract the initial reading even though it is negative. Its opposite is plus thirteen. The answer must be positive because the temperature rises. Adding eight degrees to minus thirteen gives minus five again.|Resta la lectura inicial aunque sea negativa. Su opuesto es más trece. El resultado debe ser positivo porque la temperatura sube. Al sumar ocho grados a menos trece recuperas menos cinco.')
 s(2,'Elimina le parentesi tonde e calcola la somma algebrica.|Remove the round brackets and evaluate the signed sum.|Quita los paréntesis y calcula la suma algebraica.',
 '8 -6 -14 3;-15 9 -3 -20;-9 -4 5 10;18 12 -7 -1;3 7 12 -8;-20 -15 5 -10',(a,c,d,e)=>[dif(a,c)+'+'+dif(d,e),T`${a}${seg(-c)}${seg(d)}${seg(-e)}=${seg(a-c+d-e)}`])
 s(3,'Calcola partendo dalle parentesi interne. Per la prova, apri prima la parentesi quadra cambiando il segno di ciascun termine al suo interno.|Work from the inner brackets out. To check, expand the square brackets first, reversing the sign of each term inside.|Calcula desde los paréntesis interiores. Para comprobarlo, abre primero los corchetes cambiando el signo de cada término interior.',
 '-8 4 9 2;7 10 3 12;-12 6 15 7;14 8 5 11;-3 9 16 4;10 12 7 5;-7 8 4 15',(a,c,d,e)=>[T`${a}-[${c}-(${d}-${e})]`,T`${a}-${c}+${d}-${e}=${seg(a-c+d-e)}`],
 [T`4-15=-11`,T`8-(-11)=8+11=19`,T`-7-19=-26`],
 'Il meno davanti alle tonde trasforma la sottrazione di meno undici in un’aggiunta di undici. Togli poi 19 da meno sette. Per la prova apri le quadre direttamente. Ottieni meno otto e più la parentesi tonda, perciò dentro le tonde i segni restano come sono.|The minus before the round brackets turns subtracting minus eleven into adding eleven. Then subtract 19 from minus seven. To check, expand the square brackets first. This gives minus eight and a plus before the round brackets, so their inner signs stay the same.|El menos delante de los paréntesis convierte la resta de menos once en una suma de once. Luego resta 19 a menos siete. Para comprobarlo abre primero los corchetes. Queda menos ocho y un más delante de los paréntesis, de modo que sus signos interiores se conservan.')

 parte('segni','Segni nei prodotti e nelle divisioni|Signs in multiplication and division|Signos en productos y divisiones',['regola-dei-segni','moltiplicare-per-meno-uno','prodotto-di-piu-fattori','divisione'])
 const per=(...v)=>prod(v.map(p))
 s(1,'Moltiplica per meno uno. Scrivi il numero che ottieni.|Multiply by minus one. Write the number you get.|Multiplica por menos uno. Escribe el número obtenido.',
 '-16;27;0;-52;43;-101',a=>[per(-1,a),seg(-a)])
 s(2,'Conta i fattori negativi per decidere il segno e calcola il prodotto.|Count the negative factors to determine the sign, then calculate the product.|Cuenta los factores negativos para decidir el signo y calcula el producto.',
 '-3 2 4;5 -6 -2;-8 -2 -5;7 4 3;-4 -1 9;-2 -6 -7;-3 5 -6',(...v)=>[per(...v),seg(v.reduce((a,c)=>a*c))],
 [T`(-)\cdot(+)\cdot(-)=+`,T`3\cdot5=15,\qquad15\cdot6=90`],
 'Due fattori negativi danno un prodotto positivo. Per controllare, moltiplica per primi meno tre e meno sei. Ottieni più diciotto, che moltiplicato per cinque dà più novanta.|The two minus signs cancel. To check, multiply minus three and minus six first. The result is plus eighteen, which times five gives plus ninety.|Los dos signos menos se compensan. Para comprobarlo multiplica primero menos tres y menos seis. Obtienes más dieciocho, que al multiplicarlo por cinco da más noventa.')
 s(2,'Calcola il quoziente. Verificalo moltiplicandolo per il divisore.|Find the quotient. Check by multiplying it by the divisor.|Calcula el cociente. Compruébalo multiplicándolo por el divisor.',
 '-81 9;48 -6;-77 -7;0 -12;55 11;-96 -8',(a,c)=>[p(a)+':'+p(c),T`${seg(a/c)},\quad${per(a/c,c)}=${seg(a)}`])
 s(3,'Trova il fattore mancante. Puoi calcolare prima il prodotto dei due fattori noti.|Find the missing factor. You can multiply the two known factors first.|Halla el factor que falta. Puedes multiplicar primero los dos factores conocidos.',
 '-2 5 40;4 -6 -72;-5 -7 -70;3 4 84;-3 7 0;8 -1 48;-6 -2 -60',(a,c,d)=>[T`${p(a)}\cdot\square\cdot${p(c)}=${seg(d)}`,T`\square=${p(d)}:${p(a*c)}=${seg(d/(a*c))}`],
 [T`(-6)\cdot(-2)=+12`,T`(+12)\cdot\square=-60`,T`60:12=5`],
 'Riunisci i fattori noti. Il prodotto di un numero positivo e del fattore mancante è negativo, quindi il fattore mancante deve essere negativo. La prova è il prodotto iniziale. Meno sei per meno cinque dà trenta, che per meno due dà meno sessanta.|Group the known factors. A positive number times the missing factor must give a negative result, so the missing factor is negative. Check in the original product. Minus six times minus five gives thirty, which times minus two gives minus sixty.|Agrupa los factores conocidos. Un número positivo por el factor que falta debe dar un resultado negativo, así que el factor es negativo. Comprueba el producto original. Menos seis por menos cinco da treinta, que por menos dos da menos sesenta.')

 parte('potenze','La base e il segno meno|The base and the minus sign|La base y el signo menos',['potenze-di-numeri-relativi','meno-davanti-alla-potenza'])
 const pot=(a,n)=>T`${p(a)}^{${n}}`
 s(1,'Osserva se l’esponente è pari o dispari e calcola la potenza.|Check whether the exponent is even or odd, then calculate the power.|Observa si el exponente es par o impar y calcula la potencia.',
 '-7 2;-5 3;-3 4;-2 6;-1 17;-8 1',(a,n)=>[pot(a,n),seg(a**n)])
 s(2,'Calcola le due potenze con i segni indicati e inserisci il simbolo $<$, $>$ o $=$.|Evaluate both expressions with the signs as shown and insert $<$, $>$ or $=$.|Calcula las dos expresiones con los signos indicados y escribe $<$, $>$ o $=$.',
 '6 2;4 3;2 4;3 5;8 2;1 11;3 4',(a,n)=>[T`-${a}^{${n}}\ \square\ ${pot(-a,n)}`,T`${-(a**n)}${n%2?'=':'<'}${seg((-a)**n)}`],
 [T`-3^4=-(3\cdot3\cdot3\cdot3)=-81`,T`(-3)^4=(-3)\cdot(-3)\cdot(-3)\cdot(-3)=+81`],
 'A sinistra il meno si applica dopo la potenza. A destra il meno è nella base e si ripete quattro volte. I valori assoluti coincidono. Sulla retta il numero negativo è a sinistra di quello positivo.|On the left, apply the minus sign after taking the power. On the right, the minus sign is part of the base and occurs four times. The absolute values agree. On the line the negative number lies to the left of the positive one.|A la izquierda el menos se aplica después de la potencia. A la derecha el menos pertenece a la base y se repite cuatro veces. Los valores absolutos coinciden. En la recta el negativo queda a la izquierda del positivo.')
 s(2,'Quale esponente intero da 1 a 6 manca? Moltiplica ogni volta per la stessa base finché raggiungi il valore dato.|Which integer exponent from 1 to 6 is missing? Keep multiplying by the base until you reach the given value.|¿Qué exponente entero del 1 al 6 falta? Multiplica cada vez por la misma base hasta llegar al valor dado.',
 '-2 3;-3 2;-5 1;-4 4;-2 5;-3 6',(a,n)=>[T`${p(a)}^{\square}=${seg(a**n)}`,T`\square=${n}`])
 s(3,'Calcola la differenza tra la potenza di base negativa e la potenza di base positiva. Controlla se si annullano.|Subtract the power with the positive base from the one with the negative base. Check whether they cancel.|Resta la potencia de base positiva de la de base negativa. Comprueba si se anulan.',
 '5 2;6 3;3 3;1 52;2 7;4 2;3 5',(a,n)=>[T`${pot(-a,n)}-${a}^{${n}}`,T`${seg((-a)**n)}-${a**n}=${seg((-a)**n-a**n)}`],
 [T`3^5=3\cdot3\cdot3\cdot3\cdot3=243`,T`(-3)^5=-243`,T`(-243)-(+243)=(-243)+(-243)`],
 'Cinque è dispari. La prima potenza è negativa e la seconda positiva. Sottrarre la seconda equivale ad aggiungere meno 243. Il risultato deve stare a sinistra dello zero a distanza doppia di 243.|Five is odd. The first power is negative and the second is positive. Subtracting the second means adding minus 243. The result must lie to the left of zero at twice the distance of 243.|Cinco es impar. La primera potencia es negativa y la segunda positiva. Restar la segunda equivale a sumar menos 243. El resultado debe quedar a la izquierda del cero a una distancia doble de 243.')

 parte('priorita','Più operazioni insieme|Combining operations|Operaciones combinadas',['espressioni','prodotto-di-piu-fattori','divisione','potenze-di-numeri-relativi'])
 s(1,'Esegui prima la moltiplicazione, poi l’addizione.|Multiply first and then add.|Primero multiplica y después suma.',
 '4 -6 3;-8 -4 -5;11 7 -2;-17 4 5;6 -3 2;-15 6 -4',(a,c,d)=>[p(a)+'+'+per(c,d),somma(a,c*d)+'='+seg(a+c*d)])
 s(2,'Moltiplicazioni e divisioni hanno la stessa precedenza. Procedi da sinistra a destra.|Multiplication and division have equal priority. Work from left to right.|La multiplicación y la división tienen la misma prioridad. Avanza de izquierda a derecha.',
 '-48 -6 -3 4;63 -9 6 -3;-24 4 -5 -2;54 6 -8 12;-84 -7 5 -10;0 -8 -7 4;36 -6 -4 -8',(a,c,d,e)=>[T`${p(a)}:${per(c,d)}:${p(e)}`,seg(a/c*d/e)],
 [T`(+36):(-6)=-6`,T`(-6)\cdot(-4)=+24`,T`(+24):(-8)=-3`],
 'Dividi 36 solo per meno sei. Moltiplica il risultato per meno quattro e poi dividi per meno otto. Come prova inverti l’ultimo passaggio. Meno tre per meno otto restituisce più ventiquattro.|Divide 36 by minus six alone. Multiply the result by minus four and then divide by minus eight. Check by reversing the last step. Minus three times minus eight gives plus twenty-four again.|Divide 36 solo entre menos seis. Multiplica el resultado por menos cuatro y luego divide entre menos ocho. Comprueba invirtiendo el último paso. Menos tres por menos ocho devuelve más veinticuatro.')
 s(2,'In un torneo ogni vittoria vale 3 punti, ogni sconfitta vale meno 2 punti. Parti da zero e ottieni $v$ vittorie e $s$ sconfitte. Quale punteggio raggiungi?|In a tournament each win scores 3 points and each loss scores minus 2 points. Starting from zero, you have $v$ wins and $s$ losses. What is your score?|En un torneo cada victoria vale 3 puntos y cada derrota vale menos 2 puntos. Partes de cero y sumas $v$ victorias y $s$ derrotas. ¿Qué puntuación alcanzas?',
 '2 5;4 6;7 4;6 0;0 8;5 11',(a,c)=>[campi('v s',a,c),T`${a}\cdot(+3)+${c}\cdot(-2)=${seg(3*a-2*c)}`])
 s(3,'Calcola prima la potenza e la parentesi tonda con la somma. Completa la parentesi quadra prima della divisione.|Evaluate the power and the sum in round brackets first. Finish the square brackets before dividing.|Calcula primero la potencia y la suma entre paréntesis. Completa el corchete antes de dividir.',
 '-4 2 -2 6;-3 3 -5 -4;-6 2 2 4;-2 4 9 -5;-7 2 -1 -6;-5 3 10 5;-4 3 -3 -5',(a,n,c,d)=>[T`[${pot(a,n)}-(${somma(c,d)})]:${p(a)}`,T`${p(a**n-c-d)}:${p(a)}=${seg((a**n-c-d)/a)}`],
 [T`(-4)^3=(-4)\cdot(-4)\cdot(-4)=-64`,T`(-3)+(-5)=-8`,T`(-64)-(-8)=-64+8=-56`],
 'La potenza ha esponente dispari. Sottrarre la somma negativa significa aggiungere otto. Per ultimo dividi due numeri negativi, ottenendo un risultato positivo. Controlla che quattordici per meno quattro restituisca il numero nella quadra.|The power has an odd exponent. Subtracting the negative sum means adding eight. Finally divide two negative numbers to obtain a positive answer. Check that fourteen times minus four gives the value in the square brackets.|La potencia tiene exponente impar. Restar la suma negativa equivale a sumar ocho. Al final divide dos números negativos para obtener un resultado positivo. Comprueba que catorce por menos cuatro dé el valor del corchete.')
}
