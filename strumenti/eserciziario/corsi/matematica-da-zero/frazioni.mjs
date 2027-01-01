import {coniche} from '../../coniche.mjs'

export default function(b){
 const {parte}=b,{s,F,fr,dati:D,righe:G}=coniche(b),T=String.raw
 const d=(a,c)=>T`\dfrac{${a}}{${c}}`
 const r=(a,c=1)=>fr(a,c).replace('\\frac','\\dfrac')

 const griglia=(n,righe=1)=>Array.from({length:n+1},(_,x)=>x+',0 '+x+','+righe).concat(Array.from({length:righe+1},(_,y)=>'0,'+y+' '+n+','+y)).join(';')
 const griglia10=F('Dieci caselle uguali in una striscia|Ten equal boxes in a strip|Diez casillas iguales en una tira',griglia(10),'')
 const griglia12=F('Dodici riquadri di uguale area|Twelve equal rectangles|Doce recuadros de igual área',griglia(6,2),'')
 const retta=F('Da zero a due con cinque passi per unità|Five steps per unit from zero to two|De cero a dos con cinco pasos por unidad','0,0 10,0;'+Array.from({length:11},(_,i)=>i+',-0.18 '+i+',0.18').join(';'),'0,-0.65,0;5,-0.65,1;10,-0.65,2')

 parte('leggere','Le parti di un intero|Parts of a whole|Partes de un entero',['frazione','frazione-come-quoziente','tipi-di-frazioni','frazioni-sulla-retta'])
 s(1,T`Colora mentalmente le prime $n$ caselle. Scrivi la frazione colorata mantenendo al denominatore il numero totale di caselle.|Imagine shading the first $n$ boxes. Write the shaded fraction using the total number of boxes as denominator.|Imagina que coloreas las primeras $n$ casillas. Escribe la fracción coloreada con el número total de casillas en el denominador.`,
 '1;4;5;7;9;10',n=>['n='+n,d(n,10)],null,null,griglia10)
 s(2,T`La figura è un vassoio. Copri $k$ riquadri con biscotti e lascia liberi gli altri. Scrivi la frazione libera ai minimi termini.|The diagram represents a tray. Cover $k$ rectangles with biscuits and leave the rest empty. Write the empty fraction in lowest terms.|La figura es una bandeja. Cubre $k$ recuadros con galletas y deja libres los demás. Escribe la fracción libre en su forma irreducible.`,
 '2;3;5;7;8;11;4',k=>['k='+k,r(12-k,12)],
 [T`2\cdot6=12,\qquad12-4=8`,T`\dfrac{8}{12}=\dfrac{8\div4}{12\div4}`],
 T`Conta sei riquadri in ciascuna delle due file. Togli i quattro occupati e metti gli otto liberi sopra il totale. Dividi entrambi i numeri per quattro. Per controllare, dividi il vassoio in tre gruppi da quattro e lasciane liberi due.|Count six rectangles in each of two rows. Subtract the four covered ones and put the eight empty ones over the total. Divide both numbers by four. To check, split the tray into three groups of four and leave two groups empty.|Cuenta seis recuadros en cada una de las dos filas. Resta los cuatro ocupados y pon los ocho libres sobre el total. Divide ambos números por cuatro. Para comprobar, divide la bandeja en tres grupos de cuatro y deja dos grupos libres.`,griglia12)
 s(2,T`Dividi $p$ pizze uguali fra $n$ persone in parti uguali. Scrivi la porzione per persona come numero di pizze intere più una frazione propria ridotta. Se il resto è zero scrivi solo l’intero.|Share $p$ equal pizzas equally among $n$ people. Give each share as whole pizzas plus a reduced proper fraction. If there is no remainder, give only the integer.|Reparte $p$ pizzas iguales a partes iguales entre $n$ personas. Escribe la ración como pizzas enteras más una fracción propia reducida. Si no sobra nada escribe solo el entero.`,
 '9 7;14 8;17 6;21 7;26 10;28 12',(p,n)=>[D('p='+p,'n='+n),String(Math.floor(p/n))+(p%n?'+'+r(p%n,n):'')])
 s(3,T`Parti dal numero $1$ sulla retta. Vai a destra di $a$ passi e poi a sinistra di $b$ passi. Ogni passo arriva alla tacca vicina. Scrivi il numero di arrivo ai minimi termini.|Start at $1$ on the line. Take $a$ steps right and then $b$ steps left. Each step reaches the next tick. Give the final number in lowest terms.|Parte del $1$ en la recta. Avanza $a$ pasos a la derecha y luego $b$ a la izquierda. Cada paso llega a la marca siguiente. Escribe el número final en forma irreducible.`,
 '2 4;4 2;3 7;5 1;4 4;1 6;3 2',(a,c)=>[D('a='+a,'b='+c),r(5+a-c,5)],
 [T`1=\dfrac55,\qquad\dfrac55+\dfrac35=\dfrac85`,T`\dfrac85-\dfrac25=\dfrac{8-2}{5}`],
 T`Fra zero e uno ci sono cinque intervalli, perciò ogni passo vale un quinto. Aggiungi tre quinti e togline due. Il risultato è esattamente una tacca a destra di uno, come conferma il disegno.|There are five intervals from zero to one, so each step is one fifth. Add three fifths and subtract two. The result is exactly one tick to the right of one, as the diagram confirms.|Entre cero y uno hay cinco intervalos, así que cada paso vale un quinto. Suma tres quintos y resta dos. El resultado queda una marca a la derecha de uno, como confirma la figura.`,retta)

 parte('ridurre','Frazioni equivalenti e confronto|Equivalent fractions and comparisons|Fracciones equivalentes y comparación',['frazioni-equivalenti','proprieta-invariantiva','minimi-termini','semplificazione','confronto-stesso-denominatore','minimo-comune-denominatore','confronto-frazioni'])
 s(1,T`Trova il numeratore mancante. Il valore della frazione deve restare uguale.|Find the missing numerator. The fraction must keep its value.|Halla el numerador que falta. La fracción debe conservar su valor.`,
 '3 8 4;4 9 5;7 12 3;11 6 6;5 14 7;13 8 9',(a,c,k)=>[d(a,c)+'='+d('x',c*k),'x='+a*k])
 s(2,T`Riduci la frazione ai minimi termini dividendo sopra e sotto per lo stesso numero.|Reduce the fraction to lowest terms by dividing top and bottom by the same number.|Reduce la fracción dividiendo el numerador y el denominador por el mismo número.`,
 '26 39;42 66;55 35;76 96;88 104;91 119;63 99',(a,c)=>[d(a,c),r(a,c)],
 [T`63=9\cdot7,\qquad99=9\cdot11`,T`\dfrac{63}{99}=\dfrac{9\cdot7}{9\cdot11}`],
 T`Il fattore nove compare sopra e sotto. Dividi entrambe le parti per nove. Sette e undici non hanno divisori comuni oltre a uno, quindi hai finito. Moltiplicando entrambi per nove ritrovi i numeri di partenza.|Nine is a factor of the top and the bottom. Divide both by nine. Seven and eleven have no common factor greater than one, so you are done. Multiplying both by nine restores the original numbers.|El factor nueve aparece arriba y abajo. Divide ambas partes por nueve. Siete y once no tienen divisores comunes salvo el uno, así que has terminado. Al multiplicar ambos por nueve recuperas los números de partida.`)
 s(2,T`Scrivi la frazione maggiore delle due. Cerca prima il numeratore o il denominatore che hanno in comune.|Write the larger fraction. First look for a shared numerator or denominator.|Escribe la fracción mayor. Busca primero el numerador o el denominador común.`,
 '8 17 11 17;7 11 7 15;13 18 13 16;9 13 8 13;16 21 17 21;11 19 11 23',(a,c,u,v)=>[D(d(a,c),d(u,v)),a*v>u*c?d(a,c):d(u,v)])
 s(3,T`Ordina le tre frazioni dalla più piccola alla più grande. Usa un denominatore comune per confrontarle.|Order the three fractions from smallest to largest. Use a common denominator to compare them.|Ordena las tres fracciones de menor a mayor. Usa un denominador común para compararlas.`,
 '7 12 5 8 1 2;4 5 17 20 7 10;2 3 11 18 7 9;13 15 9 10 5 6;5 7 11 14 19 21;8 9 5 6 17 18;5 8 3 4 7 12',(a,c,u,v,j,k)=>{
 const p=[[a,c],[u,v],[j,k]]
 return [D(...p.map(w=>d(...w))),p.sort(([x,y],[z,w])=>x*w-y*z).map(w=>d(...w)).join('<')]
 },[T`\dfrac58=\dfrac{15}{24},\qquad\dfrac34=\dfrac{18}{24}`,T`\dfrac7{12}=\dfrac{14}{24},\qquad14<15<18`],
 T`Il primo multiplo comune di otto, quattro e dodici è ventiquattro. Moltiplica le frazioni sopra e sotto rispettivamente per tre, sei e due. Ora basta confrontare i numeratori. Le due frazioni più piccole distano soltanto un ventiquattresimo.|The first common multiple of eight, four and twelve is twenty-four. Multiply the top and bottom of the fractions by three, six and two respectively. Now compare the numerators. The two smallest fractions differ by just one twenty-fourth.|El primer múltiplo común de ocho, cuatro y doce es veinticuatro. Multiplica arriba y abajo por tres, seis y dos, respectivamente. Ahora basta comparar los numeradores. Las dos fracciones menores solo difieren en un veinticuatroavo.`)


 parte('somme','Somme e differenze|Sums and differences|Sumas y restas',['minimo-comune-denominatore','addizione-sottrazione','segno-frazione'])
 s(1,T`Somma le frazioni con lo stesso denominatore e riduci il risultato.|Add the fractions with the same denominator and simplify.|Suma las fracciones con el mismo denominador y simplifica.`,
 '5 8 13;8 7 11;3 5 14;7 4 15;11 5 18;13 8 16',(a,c,k)=>[d(a,k)+'+'+d(c,k),r(a+c,k)])
 s(2,T`Calcola la differenza e conserva il segno del risultato.|Subtract and keep the sign of the answer.|Calcula la diferencia y conserva el signo del resultado.`,
 '9 10 3 5;4 7 9 14;11 15 2 3;7 9 13 18;3 8 11 16;7 12 5 6;4 9 13 18',(a,c,u,v)=>[d(a,c)+'-'+d(u,v),r(a*v-u*c,c*v)],
 [T`\dfrac49=\dfrac{4\cdot2}{9\cdot2}=\dfrac8{18}`,T`\dfrac8{18}-\dfrac{13}{18}=\dfrac{8-13}{18}`],
 T`Trasforma i noni in diciottesimi. Ora togli tredici parti da otto, quindi vai cinque parti sotto zero. Somma di nuovo tredici diciottesimi al risultato e ritrovi gli otto diciottesimi iniziali.|Change ninths into eighteenths. Taking thirteen parts away from eight takes you five parts below zero. Add thirteen eighteenths back to the result to recover the original eight eighteenths.|Convierte los novenos en dieciochoavos. Al quitar trece partes de ocho quedas cinco partes por debajo de cero. Suma de nuevo trece dieciochoavos para recuperar los ocho iniciales.`)
 s(2,T`Quanta strada manca per arrivare al numero intero indicato per primo? Sottrai la frazione e semplifica.|How far is the fraction from the whole number shown first? Subtract the fraction and simplify.|¿Cuánto le falta a la fracción para llegar al entero que aparece primero? Resta la fracción y simplifica.`,
 '2 7 9;3 11 8;5 17 6;4 14 15;6 29 10;7 25 12',(n,a,c)=>[n+'-'+d(a,c),r(n*c-a,c)])
 s(3,T`Scrivi le tre frazioni con un unico denominatore. Esegui i calcoli da sinistra e semplifica.|Give the three fractions a common denominator. Work from left to right and simplify.|Escribe las tres fracciones con un denominador común. Calcula de izquierda a derecha y simplifica.`,
 '3 8 5 6 7 12;5 6 7 9 1 3;7 15 3 5 4 9;11 12 5 8 7 24;5 14 2 7 11 21;4 9 5 12 7 6;5 8 7 12 1 6',(a,c,u,v,j,k)=>[d(a,c)+'+'+d(u,v)+'-'+d(j,k),r(a*v*k+u*c*k-j*c*v,c*v*k)],
 [T`\dfrac{15}{24}+\dfrac{14}{24}-\dfrac4{24}`,T`\dfrac{15+14-4}{24}=\dfrac{29-4}{24}`],
 T`Il ventiquattro contiene otto tre volte, dodici due volte e sei quattro volte. Usa gli stessi fattori per i numeratori. Dopo la somma togli quattro parti. Il totale supera un intero di un ventiquattresimo.|Twenty-four contains eight three times, twelve twice and six four times. Use the same factors on the numerators. After adding, remove four parts. The total is one twenty-fourth more than a whole.|El veinticuatro contiene tres veces al ocho, dos al doce y cuatro al seis. Usa esos mismos factores en los numeradores. Después de sumar quita cuatro partes. El total supera la unidad en un veinticuatroavo.`)

 parte('prodotti','Prodotti, reciproci e divisioni|Products, reciprocals and division|Productos, inversos y divisiones',['moltiplicazione-frazioni','reciproco','divisione-frazioni','segno-frazione'])
 s(1,T`Trova il reciproco. Moltiplicato per il numero dato deve dare uno.|Find the reciprocal. Its product with the given number must equal one.|Halla el inverso. Multiplicado por el número dado debe dar uno.`,
 '8 13;15 7;2 17;19 12;24 11;21 25',(a,c)=>[d(a,c),d(c,a)])
 s(2,T`Moltiplica semplificando in croce prima di calcolare i prodotti.|Multiply, cancelling common factors across the fractions first.|Multiplica simplificando en cruz antes de calcular los productos.`,
 '9 16 8 15;14 25 15 21;22 27 9 11;18 35 14 27;21 26 39 28;16 33 22 24;15 28 14 25',(a,c,u,v)=>[d(a,c)+T`\cdot `+d(u,v),r(a*u,c*v)],
 [T`\dfrac{15\cdot14}{28\cdot25}`,T`\dfrac{3\cdot1}{2\cdot5}=\dfrac3{10}`],
 T`Dividi quindici e venticinque per cinque, poi quattordici e ventotto per quattordici. Moltiplica ciò che resta. Verifica senza semplificare prima, ottenendo $\dfrac{210}{700}$, lo stesso valore.|Divide fifteen and twenty-five by five, then fourteen and twenty-eight by fourteen. Multiply what remains. Check without cancelling first to get $\dfrac{210}{700}$, the same value.|Divide quince y veinticinco por cinco, luego catorce y veintiocho por catorce. Multiplica lo que queda. Comprueba sin simplificar primero para obtener $\dfrac{210}{700}$, el mismo valor.`)
 s(2,T`Trasforma la divisione in una moltiplicazione e calcola il risultato ridotto.|Turn the division into multiplication and give a simplified result.|Convierte la división en una multiplicación y da el resultado simplificado.`,
 '8 15 4 9;21 25 7 10;16 21 8 7;11 12 22 15;5 18 10 27;13 20 39 25',(a,c,u,v)=>[d(a,c)+T`\div `+d(u,v),r(a*v,c*u)])
 s(3,T`Esegui moltiplicazione e divisione nell’ordine scritto. Attenzione ai segni.|Carry out multiplication and division in the order shown. Watch the signs.|Multiplica y divide en el orden indicado. Presta atención a los signos.`,
 '4 7 14 9 2 3;5 12 8 15 4 9;7 18 6 5 7 15;9 11 22 27 4 3;13 20 5 26 3 8;8 21 7 16 2 5;7 10 4 21 5 9',(a,c,u,v,j,k)=>['-'+d(a,c)+T`\cdot `+d(u,v)+T`\div\left(-${d(j,k)}\right)`,r(a*u*k,c*v*j)],
 [T`-\dfrac7{10}\cdot\dfrac4{21}=-\dfrac{2}{15}`,T`-\dfrac2{15}\cdot\left(-\dfrac95\right)=\dfrac{18}{75}`],
 T`Il primo prodotto è negativo. Per dividere capovolgi solo l’ultima frazione e mantieni il suo segno. Due segni meno danno un risultato positivo. Dividi diciotto e settantacinque per tre e controlla che il risultato sia minore di uno.|The first product is negative. To divide, invert only the last fraction, keeping its sign. Two minus signs give a positive result. Divide eighteen and seventy-five by three and check that the result is below one.|El primer producto es negativo. Para dividir invierte solo la última fracción sin cambiar su signo. Dos signos negativos dan un resultado positivo. Divide dieciocho y setenta y cinco por tres y comprueba que el resultado es menor que uno.`)


 parte('quantita','Dalla quantità alla parte e ritorno|From the whole to a part and back|Del total a la parte y viceversa',['frazione-di-un-numero','problema-inverso'])
 s(1,T`Un album ha $N$ spazi. La frazione $f$ degli spazi contiene una figurina. Quante figurine ci sono?|An album has $N$ spaces. A fraction $f$ of the spaces contain one sticker each. How many stickers are there?|Un álbum tiene $N$ espacios. Una fracción $f$ de los espacios contiene un cromo por espacio. ¿Cuántos cromos hay?`,
 '42 5 7;54 4 9;80 7 10;84 5 12;96 11 16;120 7 15',(n,a,c)=>[D('N='+n,'f='+d(a,c)),String(n*a/c)])
 s(2,T`In una scatola ci sono $N$ matite. La frazione $f$ è rossa. Quante matite sono di altri colori?|A box contains $N$ pencils. A fraction $f$ are red. How many are other colours?|Hay $N$ lápices en una caja. Una fracción $f$ es de color rojo. ¿Cuántos son de otros colores?`,
 '36 7 9;56 3 8;75 8 15;88 5 11;108 5 12;130 7 13;72 5 8',(n,a,c)=>[D('N='+n,'f='+d(a,c)),String(n-n*a/c)],
 [T`72\div8=9,\qquad9\cdot5=45`,T`72-45=27,\qquad9\cdot3=27`],
 T`Dividi le matite in otto gruppi uguali. Cinque gruppi sono rossi. Togli le quarantacinque matite rosse dal totale e verifica contando direttamente i tre gruppi di altri colori.|Split the pencils into eight equal groups. Five groups are red. Subtract the forty-five red pencils from the total and check by counting the three groups of other colours directly.|Divide los lápices en ocho grupos iguales. Cinco grupos son rojos. Resta los cuarenta y cinco lápices rojos del total y comprueba contando directamente los tres grupos de otros colores.`)
 s(2,T`Hai già letto $p$ pagine, che sono la frazione $f$ dell’intero libro. Quante pagine ha il libro?|You have read $p$ pages, a fraction $f$ of the whole book. How many pages does the book have?|Has leído $p$ páginas, que suponen la fracción $f$ del libro entero. ¿Cuántas páginas tiene el libro?`,
 '55 5 14;63 7 12;88 4 11;91 7 15;99 9 16;125 5 8',(n,a,c)=>[D('p='+n,'f='+d(a,c)),String(n*c/a)])
 s(3,T`Dopo aver speso la frazione $f$ dei tuoi risparmi restano $R$ euro. Trova prima la somma iniziale e poi quella spesa, entrambe in euro.|After spending a fraction $f$ of your savings you have $R$ euros left. Find the original amount and then the amount spent, both in euros.|Tras gastar una fracción $f$ de tus ahorros te quedan $R$ euros. Halla primero el importe inicial y después el gastado, ambos en euros.`,
 '42 4 7;55 6 11;64 5 9;72 7 15;105 5 12;98 3 10;45 4 9',(n,a,c)=>[D('R='+n,'f='+d(a,c)),D(n*c/(c-a),n*a/(c-a))],
 [T`1-\dfrac49=\dfrac59`,T`45\div5=9,\qquad9\cdot9=81`,T`81-45=36`],
 T`Gli euro rimasti rappresentano cinque parti su nove. Una parte vale nove euro. Moltiplica per nove per ricostruire il totale, poi sottrai il resto. Per controllo le quattro parti spese valgono proprio trentasei euro.|The remaining money represents five parts out of nine. One part is nine euros. Multiply by nine to recover the total, then subtract what remains. As a check the four parts spent are worth exactly thirty-six euros.|El dinero restante representa cinco partes de nueve. Una parte vale nueve euros. Multiplica por nueve para reconstruir el total y resta lo que queda. Como comprobación, las cuatro partes gastadas valen exactamente treinta y seis euros.`)

 parte('espressioni','Potenze e ordine delle operazioni|Powers and order of operations|Potencias y orden de las operaciones',['potenza-di-una-frazione','numeri-razionali','espressioni-con-frazioni'])
 const pot=(a,c,k)=>T`\left(-${d(a,c)}\right)^${k}`
 s(1,T`Eleva la frazione alla potenza indicata, compreso il segno dentro la parentesi.|Raise the fraction to the indicated power, including the sign inside the brackets.|Eleva la fracción a la potencia indicada, incluido el signo del paréntesis.`,
 '3 7 2;2 9 3;5 11 2;4 7 3;8 5 2;3 4 4',(a,c,k)=>[pot(a,c,k),r((-a)**k,c**k)])
 s(2,T`Calcola la potenza e poi esegui la sottrazione.|Evaluate the power, then subtract.|Calcula la potencia y luego resta.`,
 '3 8 7 16;5 6 2 9;7 10 1 4;4 9 2 27;2 5 7 25;5 12 1 6;3 5 4 15',(a,c,u,v)=>[pot(a,c,2)+'-'+d(u,v),r(a*a*v-c*c*u,c*c*v)],
 [T`\dfrac9{25}-\dfrac4{15}`,T`\dfrac{27}{75}-\dfrac{20}{75}=\dfrac{27-20}{75}`],
 T`Il quadrato di una frazione negativa è positivo. Per confrontare i due termini porta il primo a settantacinquesimi moltiplicando per tre e il secondo per cinque. La differenza è positiva, perché ventisette supera venti.|The square of a negative fraction is positive. Write both terms in seventy-fifths by multiplying top and bottom by three in the first and five in the second. The difference is positive because twenty-seven exceeds twenty.|El cuadrado de una fracción negativa es positivo. Para obtener un denominador de setenta y cinco multiplica arriba y abajo por tres en la primera y por cinco en la segunda. La diferencia es positiva porque veintisiete supera a veinte.`)
 s(2,T`Esegui prima la somma fra parentesi. Dividi poi per la frazione esterna.|Add inside the brackets first. Then divide by the fraction outside.|Suma primero dentro del paréntesis. Después divide por la fracción exterior.`,
 '7 8 1 4 3 5;2 9 5 6 7 12;3 10 4 15 17 20;5 12 7 18 2 3;4 7 3 14 11 21;5 16 3 8 9 10',(a,c,u,v,j,k)=>[T`\left(${d(a,c)}+${d(u,v)}\right)\div ${d(j,k)}`,r((a*v+u*c)*k,c*v*j)])
 s(3,T`Procedi dalle parentesi alla potenza, poi alla moltiplicazione e infine alla sottrazione.|Work from the brackets to the power, then multiply and finally subtract.|Calcula el paréntesis, luego la potencia, después el producto y al final la resta.`,
 '3 7 7 8;4 9 9 10;7 12 24 5;3 10 5 7;5 11 11 3;7 15 15 8;5 8 16 3',(a,c,u,v)=>[T`1-\left(1-${d(a,c)}\right)^2\cdot${d(u,v)}`,r(c*c*v-(c-a)**2*u,c*c*v)],
 [T`1-\left(\dfrac38\right)^2\cdot\dfrac{16}3`,T`1-\dfrac9{64}\cdot\dfrac{16}3=1-\dfrac34`,T`\dfrac44-\dfrac34`],
 T`Nelle parentesi togli cinque ottavi da otto ottavi. Eleva al quadrato il tre e l’otto. Nel prodotto semplifica sedici con sessantaquattro e tre con nove. Il risultato più tre quarti deve dare uno.|Inside the brackets take five eighths from eight eighths. Square both three and eight. In the product cancel sixteen against sixty-four and three against nine. The result plus three quarters must equal one.|Dentro del paréntesis resta cinco octavos de ocho octavos. Eleva al cuadrado el tres y el ocho. En el producto simplifica dieciséis con sesenta y cuatro y tres con nueve. El resultado más tres cuartos debe dar uno.`)
}

