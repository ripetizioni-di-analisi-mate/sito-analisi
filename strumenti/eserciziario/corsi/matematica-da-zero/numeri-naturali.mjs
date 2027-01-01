import {coniche} from '../../coniche.mjs'

export default function(b){
 const {parte}=b,{s,F,righe,dati}=coniche(b),T=String.raw
 const campi=(nomi,...v)=>dati(...nomi.split(' ').map((n,i)=>n+'='+v[i]))
 const seq=n=>Array.from({length:n},(_,i)=>i)
 const prod=v=>v.join(T`\cdot `)

 parte('ordine','Prima, dopo e sulla retta|Before, after and on the number line|Antes, después y en la recta',['numeri-naturali','ordine-numeri-naturali','retta-dei-numeri','confronto-numeri'])
 const linea=F('Quattro salti uguali da A a B|Four equal jumps from A to B|Cuatro saltos iguales de A a B',
 seq(5).map(x=>T`${2*x},-0.18 ${2*x},0.18`).join(';'),'0,-0.65,A;4,-0.65,M;8,-0.65,B',{frecce:'-0.6,0,9,0',punti:'0,0;4,0;8,0'})
 s(1,'Scrivi il naturale subito prima e quello subito dopo il numero dato.|Write the natural number just before and just after the given number.|Escribe el natural anterior y el posterior al número dado.',
 '1;28;90;301;1099;7000',n=>['n='+n,T`${n-1}<${n}<${n+1}`])
 s(2,'Riordina i quattro numeri dal minore al maggiore.|Arrange the four numbers from smallest to largest.|Ordena los cuatro números de menor a mayor.',
 '630 306 603 360;1820 1280 1802 1082;705 570 507 750;1304 1430 1340 1043;980 908 809 890;4506 4056 4560 4065;829 982 892 928',(...v)=>[dati(...v),v.sort((a,b)=>a-b).join('<')],
 [T`829,892<900,\qquad 928,982>900`,T`829<892,\qquad 928<982`],
 'Prima confronta le centinaia. Nei due gruppi confronta le decine, leggendo da sinistra. Controlla che ciascuno dei quattro numeri compaia una volta sola.|Compare the hundreds first. Within each group compare the tens, reading from the left. Check that each of the four numbers occurs once.|Compara primero las centenas. Dentro de cada grupo compara las decenas, leyendo desde la izquierda. Comprueba que cada número aparezca una sola vez.')
 s(2,'Le pagine da $a$ a $b$ sono tutte illustrate, comprese la prima e l’ultima. Quante pagine illustrate ci sono?|Every page from $a$ to $b$ is illustrated, including both endpoints. How many pages is that?|Todas las páginas desde $a$ hasta $b$ están ilustradas, incluidas ambas. ¿Cuántas páginas son?',
 '19 26;37 55;86 102;115 138;49 60;72 72',(a,c)=>[campi('a b',a,c),T`${c}-${a}+1=${c-a+1}`])
 s(3,T`Da $A$ a $B$ ci sono quattro salti uguali. Quanto vale un salto $s$? Quale numero trovi sulla tacca centrale $M$?|There are four equal jumps from $A$ to $B$. How long is one jump $s$? What number is at the middle tick $M$?|De $A$ a $B$ hay cuatro saltos iguales. ¿Cuánto mide cada salto $s$? ¿Qué número corresponde a la marca central $M$?`,
 '6 22;11 39;24 44;30 62;48 96;86 110;17 53',(a,c)=>{const h=(c-a)/4
 return[campi('A B',a,c),T`s=(${c}-${a}):4=${h},\quad M=${a}+2\cdot${h}=${a+2*h}`]},
 [T`53-17=36,\qquad36:4=9`,T`17+9=26,\qquad26+9=35`],
 'Conta gli spazi fra le cinque tacche. Sono quattro e ciascuno vale 9. Dalla tacca centrale fai altri due salti di 9 e arrivi a 53.|Count the gaps between five ticks. There are four, each worth 9. Two more jumps of 9 from the middle take you to 53.|Cuenta los espacios entre las cinco marcas. Son cuatro y cada uno vale 9. Con otros dos saltos de 9 desde el centro llegas a 53.',linea)

 parte('cifre','Il posto delle cifre|Place value|Valor posicional',['sistema-decimale','confronto-numeri'])
 s(1,'Nel numero $N$ trova il valore della cifra $c$ tenendo conto della sua posizione.|In $N$, find the place value of digit $c$.|En $N$, halla el valor de la cifra $c$ según su posición.',
 '4712 7;6381 3;9452 9;5813 1;7194 4;81267 1',(n,c)=>{const p=10**[...String(n)].reverse().indexOf(String(c));return[campi('N c',n,c),T`${c}\cdot${p}=${c*p}`]})
 s(2,'Componi il numero con $a$ migliaia, $b$ centinaia, $c$ decine e $d$ unità.|Build the number with $a$ thousands, $b$ hundreds, $c$ tens and $d$ ones.|Forma el número con $a$ millares, $b$ centenas, $c$ decenas y $d$ unidades.',
 '4 0 7 3;6 8 0 2;7 0 0 5;9 4 2 0;3 0 8 0;2 5 0 0;8 0 3 6',(a,b,c,d)=>[campi('a b c d',a,b,c,d),T`${a*1000}+${b*100}+${c*10}+${d}=${a*1000+b*100+c*10+d}`],
 [T`8\cdot1000=8000,\qquad0\cdot100=0`,T`3\cdot10=30,\qquad6\cdot1=6`],
 'Scrivi una cifra per ogni posizione. Lo zero tiene il posto delle centinaia. Per controllare, togli 36 dal risultato e ritrovi le otto migliaia.|Write one digit in each position. Zero holds the hundreds place. Subtract 36 from the result to recover the eight thousands.|Escribe una cifra en cada posición. El cero ocupa el lugar de las centenas. Al quitar 36 del resultado recuperas los ocho millares.')
 s(2,'Scambia tra loro la cifra delle unità e quella delle centinaia. Scrivi il nuovo numero.|Swap the ones and hundreds digits. Write the new number.|Intercambia las unidades y las centenas. Escribe el número nuevo.',
 '3824;7251;4976;6135;2587;9463',n=>{const [a,b,c,d]=String(n);return['N='+n,T`${a}000+${d}00+${c}0+${b}=${a}${d}${c}${b}`]})
 s(3,'Usa una volta ciascuna delle quattro cifre. Qual è la differenza tra il maggiore e il minore numero di quattro cifre che puoi formare?|Use each digit once. What is the difference between the largest and smallest four-digit numbers you can form?|Usa cada cifra una vez. ¿Cuál es la diferencia entre el mayor y el menor número de cuatro cifras que puedes formar?',
 '3 0 7 1;6 5 0 4;2 8 9 0;5 1 4 0;9 0 6 3;7 5 2 0;4 0 2 8',(...v)=>{const [a,b,c,d]=[...v].sort((x,y)=>x-y),hi=Number(''+d+c+b+a),lo=Number(''+b+a+c+d)
 return[dati(...v),T`${hi}-${lo}=${hi-lo}`]},
 [T`8>4>2>0\ \Longrightarrow\ 8420`,T`2\cdot1000+0\cdot100+4\cdot10+8=2048`],
 'Per il minimo scegli come prima cifra la più piccola diversa da zero. Metti subito dopo lo zero. La sottrazione si controlla con $2048+6372=8420$.|For the minimum choose the smallest nonzero digit first. Put zero next. Check the subtraction with $2048+6372=8420$.|Para el mínimo empieza por la menor cifra distinta de cero. Coloca después el cero. Comprueba la resta con $2048+6372=8420$.')

 parte('somme','Unire, togliere e completare|Adding, taking away and finding the gap|Sumar, quitar y completar',['addizione','sottrazione'])
 s(1,'Somma prima le unità, poi le decine.|Add the ones first, then the tens.|Suma primero las unidades y luego las decenas.',
 '38 47;69 24;76 56;93 58;57 78;87 35',(a,c)=>[a+'+'+c,T`${a+c-a%10-c%10}+${a%10+c%10}=${a+c}`])
 s(2,'Trova l’addendo mancante nella casella.|Find the missing addend in the box.|Halla el sumando que falta en la casilla.',
 '87 156;139 421;248 507;475 921;936 1580;609 1014;286 604',(a,c)=>[T`${a}+\square=${c}`,T`${c}-${a}=${c-a}`],
 [T`286+14=300,\qquad300+304=604`,T`14+304=318,\qquad286+318=604`],
 'Completa il primo centinaio utile, poi conta quanto manca al totale. La somma dei due aumenti riempie la casella. L’ultima addizione conferma il risultato.|Reach the next hundred, then count the gap to the total. The two increases together fill the box. The final addition checks the result.|Llega a la centena siguiente y cuenta lo que falta hasta el total. La suma de los dos aumentos llena la casilla. La última suma comprueba el resultado.')
 s(2,'Esegui la sottrazione e controlla sommando la differenza al numero sottratto.|Subtract and check by adding the difference to the number subtracted.|Resta y comprueba sumando la diferencia al sustraendo.',
 '713 358;901 437;842 265;1220 689;1602 998;2060 1753',(a,c)=>[a+'-'+c,dati(String(a-c),T`${a-c}+${c}=${a}`)])
 s(3,'Prima della sosta il tram trasporta un numero sconosciuto di persone. Scendono $a$ persone e ne salgono $b$. Alla ripartenza ce ne sono $N$. Quante erano a bordo prima della sosta?|At a tram stop $a$ people get off and $b$ get on. The tram leaves with $N$ people. How many were on board before the stop?|En una parada del tranvía bajan $a$ personas y suben $b$. El tranvía sale con $N$ personas. ¿Cuántas había antes de la parada?',
 '13 8 34;9 16 42;21 14 29;15 22 51;18 7 25;12 9 46;16 23 54',(a,c,n)=>[campi('a b N',a,c,n),T`${n}-${c}+${a}=${n-c+a}`],
 [T`54-23=31`,T`31+16=47`],
 'Ripercorri la fermata al contrario. Togli chi è appena salito e rimetti chi è sceso. In ordine di viaggio, $47-16+23=54$.|Work through the stop backwards. Remove the new passengers and put back those who got off. In travel order, $47-16+23=54$.|Recorre la parada al revés. Quita a quienes subieron y añade a quienes bajaron. En el orden del viaje, $47-16+23=54$.')

 parte('gruppi','Gruppi uguali e resti|Equal groups and remainders|Grupos iguales y restos',['moltiplicazione','divisione','divisione-con-resto'])
 s(1,'Ogni vassoio contiene $p$ paste. Quante paste ci sono in $v$ vassoi pieni?|Each tray holds $p$ pastries. How many pastries are on $v$ full trays?|Cada bandeja tiene $p$ pasteles. ¿Cuántos pasteles hay en $v$ bandejas llenas?',
 '12 6;15 8;24 5;18 7;21 9;16 11',(p,v)=>[campi('p v',p,v),T`${p}\cdot${v}=${p*v}`])
 s(2,'Trova il quoziente $q$ e il resto $r$.|Find the quotient $q$ and remainder $r$.|Halla el cociente $q$ y el resto $r$.',
 '83 7;129 5;252 9;179 12;218 13;316 15;194 8',(a,d)=>{const q=Math.floor(a/d),r=a%d
 return[a+':'+d,righe(campi('q r',q,r),T`${a}=${d}\cdot${q}+${r}`)]},
 [T`8\cdot20=160,\qquad194-160=34`,T`8\cdot4=32,\quad34-32=2,\quad20+4=24`],
 'Forma prima venti gruppi da otto. Con le 34 unità rimaste ne fai altri quattro. Le ultime due unità non bastano per un altro gruppo perché il resto è minore di 8.|Make twenty groups of eight first. The remaining 34 units make four more groups. The last two units cannot form another group since the remainder is less than 8.|Forma primero veinte grupos de ocho. Las 34 unidades restantes permiten formar cuatro grupos más. Las dos últimas no bastan para otro grupo porque el resto es menor que 8.')
 s(2,'Un album contiene in totale $n$ foto. Ci sono $p$ pagine complete con lo stesso numero di foto e altre $r$ foto sull’ultima pagina. Quante foto contiene ogni pagina completa?|An album contains $n$ photos in total. There are $p$ full pages with equal numbers of photos and $r$ more photos on the last page. How many photos fit on one full page?|Un álbum contiene $n$ fotos en total. Hay $p$ páginas completas con igual número de fotos y otras $r$ fotos en la última página. ¿Cuántas fotos caben en cada página completa?',
 '86 10 6;113 9 5;159 13 3;89 14 5;124 15 4;216 21 6',(n,p,r)=>[campi('n p r',n,p,r),T`(${n}-${r}):${p}=${(n-r)/p}`])
 s(3,'Un artigiano raccoglie $n$ tessere. Le mette in buste da $b$, poi sistema $k$ buste piene in ogni scatola. Trova il numero di scatole complete e quante tessere restano fuori da queste scatole.|A craft worker packs $n$ tiles into bags of $b$ and puts $k$ full bags in each box. Find the number of full boxes and how many tiles remain outside them.|Un artesano reparte $n$ teselas en bolsas de $b$ y coloca $k$ bolsas llenas en cada caja. Halla las cajas completas y las teselas que quedan fuera de ellas.',
 '275 7 6;416 8 5;342 9 4;309 6 8;580 12 7;435 10 6;347 8 6',(n,c,k)=>{const t=c*k,q=Math.floor(n/t)
 return[campi('n b k',n,c,k),T`${n}=${q}\cdot${t}+${n%t},\quad(q,r)=(${q},${n%t})`]},
 [T`8\cdot6=48,\quad48\cdot7=336`,T`347-336=11,\qquad11=8+3`],
 'Ogni scatola contiene 48 tessere. Dopo sette scatole restano una busta completa e tre tessere sciolte. Tutte e undici vanno contate fra quelle fuori dalle scatole.|Each box contains 48 tiles. After seven boxes there is one full bag and three loose tiles. All eleven count as tiles outside the boxes.|Cada caja contiene 48 teselas. Después de siete cajas quedan una bolsa llena y tres teselas sueltas. Las once cuentan como teselas fuera de las cajas.')

 parte('proprieta','Calcolo mentale con le proprietà|Mental arithmetic using operation properties|Cálculo mental con las propiedades',['proprieta-commutativa','proprieta-associativa','proprieta-distributiva','elemento-neutro','zero-moltiplicazione-divisione'])
 s(1,'Calcola osservando quali termini valgono zero.|Work out the value by spotting the zero terms.|Calcula observando qué términos valen cero.',
 '83 9 17;58 4 25;99 7 32;142 12 61;75 23 48;301 18 24',(a,c,d)=>[T`${a}\cdot1+0:${c}+${d}\cdot0`,T`${a}+0+0=${a}`])
 s(2,'Cambia l’ordine degli addendi per formare due gruppi che valgano 100 o 200.|Reorder the terms to make two groups worth 100 or 200 each.|Cambia el orden de los sumandos para formar dos grupos que sumen 100 o 200 cada uno.',
 '18 27 100 200;43 16 200 200;59 64 100 100;71 23 200 100;62 19 200 200;88 34 100 100;76 17 100 100',(a,c,u,v)=>[T`${a}+${c}+${u-a}+${v-c}`,T`(${a}+${u-a})+(${c}+${v-c})=${u+v}`],
 [T`76+24=100,\qquad 17+83=100`,T`76+17=93,\quad 24+83=107,\quad 93+107=200`],
 'Cerca il compagno di 76 che completa 100. Anche i due numeri rimasti sommano 100. Per controllo, sommando invece i primi due e gli ultimi due ritrovi 200.|Find the partner of 76 that makes 100. The two remaining numbers also add to 100. Check by adding the first two and last two instead to get 200 again.|Busca el número que completa 100 con 76. Los dos restantes también suman 100. Comprueba sumando los dos primeros y los dos últimos para volver a obtener 200.')
 s(2,'Raggruppa i fattori per ottenere prima un prodotto che termina con due zeri.|Group the factors to make a product ending in two zeros first.|Agrupa los factores para obtener primero un producto terminado en dos ceros.',
 '4 23 25;5 19 20;8 7 25;2 36 50;12 9 25;15 13 20',(a,c,d)=>[prod([a,c,d]),T`${a*d}\cdot${c}=${a*c*d}`])
 s(3,'Raccogli il fattore comune e calcola la differenza.|Factor out the common number and evaluate the difference.|Extrae el factor común y calcula la diferencia.',
 '17 36 26;24 57 37;32 44 39;19 86 76;46 53 33;27 105 95;38 74 49',(a,c,d)=>[T`${a}\cdot${c}-${d}\cdot${a}`,T`${a}(${c}-${d})=${a*(c-d)}`],
 [T`38\cdot74-49\cdot38=38\cdot74-38\cdot49`,T`74-49=25,\quad 38\cdot25=40\cdot25-2\cdot25`],
 'Scambia i fattori nel secondo prodotto. Le 74 copie di 38 diventano 25 dopo averne tolte 49. Come controllo, 40 gruppi da 25 danno 1000 e due gruppi in meno danno 950.|Swap the factors of the second product. Removing 49 of the 74 copies of 38 leaves 25 copies. Check with 40 groups of 25, which make 1000. Two fewer groups give 950.|Intercambia los factores del segundo producto. De las 74 copias de 38 quita 49 y quedan 25. Para comprobar, 40 grupos de 25 dan 1000 y dos grupos menos dan 950.')

 parte('potenze','Fattori uguali e potenze|Equal factors and powers|Factores iguales y potencias',['potenza','espressione','ordine-delle-operazioni'])
 s(1,'Conta i fattori uguali, scrivi il prodotto come potenza e calcola.|Count the equal factors, write the product as a power and evaluate.|Cuenta los factores iguales, escribe el producto como potencia y calcula.',
 '4 3;5 4;3 5;6 3;2 7;8 3',(a,n)=>[prod(Array(n).fill(a)),T`${a}^{${n}}=${a**n}`])
 s(2,'Confronta le potenze calcolando entrambi i valori. Inserisci il simbolo corretto nella casella.|Evaluate both powers and compare. Put the correct sign in the box.|Calcula ambas potencias y compáralas. Completa la casilla con el signo correcto.',
 '6 2 3 3;2 6 8 2;7 2 4 3;3 3 5 2;9 2 2 7;4 4 2 8;5 3 11 2',(a,n,c,k)=>{const u=a**n,v=c**k
 return[T`${a}^{${n}}\ \square\ ${c}^{${k}}`,T`${u}${u===v?'=':u>v?'>':'<'}${v}`]},
 [T`5^3=5\cdot5\cdot5=25\cdot5=125`,T`11^2=11\cdot11=121`],
 'L’esponente indica il numero di fattori. Qui la base minore dà la potenza maggiore. La differenza fra i due risultati è 4.|The exponent counts factors. Here the smaller base produces the larger power. The difference between the two results is 4.|El exponente indica el número de factores. Aquí la base menor da la potencia mayor. La diferencia entre los resultados es 4.')
 s(2,'Trova l’esponente naturale positivo che completa l’uguaglianza.|Find the positive whole-number exponent that completes the equality.|Halla el exponente natural positivo que completa la igualdad.',
 '3 6;4 5;5 3;11 2;6 4;2 9',(a,n)=>[T`${a}^{\square}=${a**n}`,T`${a}^{${n-1}}\cdot${a}=${a**n},\quad\square=${n}`])
 s(3,'Un disegno parte da $N$ pallini. A ogni passaggio ciascun pallino è sostituito da $k$ nuovi pallini. Quanti pallini ci sono dopo $p$ passaggi?|A drawing starts with $N$ dots. At each step each dot is replaced by $k$ new dots. How many dots are there after $p$ steps?|Un dibujo parte de $N$ puntos. En cada paso se sustituye cada punto por $k$ puntos nuevos. ¿Cuántos hay tras $p$ pasos?',
 '5 2 5;7 3 3;4 5 2;3 4 3;8 2 6;6 3 4;9 2 4',(n,k,p)=>[campi('N k p',n,k,p),T`${n}\cdot${k}^{${p}}=${n*k**p}`],
 [T`9\longrightarrow18\longrightarrow36\longrightarrow72\longrightarrow144`,T`2^4=2\cdot2\cdot2\cdot2=16`],
 'Ogni passaggio raddoppia il numero dei pallini. I nove iniziali sono già presenti prima di cominciare. Moltiplica quindi 9 per 16 e controlla che il risultato sia il doppio di 72.|Each step doubles the number of dots. The original nine are there before the first step. Multiply 9 by 16 and check that the result is twice 72.|Cada paso duplica los puntos. Los nueve iniciales ya están antes de empezar. Multiplica 9 por 16 y comprueba que el resultado sea el doble de 72.')

 parte('espressioni','Quale operazione eseguire prima?|Which operation comes first?|¿Qué operación va primero?',['espressione','ordine-delle-operazioni','espressioni-con-parentesi','proprieta-ed-espressioni'])
 s(1,'Calcola eseguendo il prodotto prima della somma.|Multiply before adding.|Multiplica antes de sumar.',
 '13 8 4;21 7 9;34 5 6;65 4 8;42 9 3;87 6 5',(a,c,d)=>[T`${a}+${c}\cdot${d}`,T`${a}+${c*d}=${a+c*d}`])
 s(2,'Ci sono moltiplicazioni e divisioni consecutive. Procedi da sinistra a destra, poi sottrai.|There are consecutive multiplications and divisions. Work from left to right, then subtract.|Hay multiplicaciones y divisiones consecutivas. Avanza de izquierda a derecha y después resta.',
 '84 7 3 11;81 9 4 17;99 11 5 22;56 8 6 14;63 7 8 21;108 12 3 19;96 8 5 13',(a,d,c,h)=>[T`${a}:${d}\cdot${c}-${h}`,T`${a/d}\cdot${c}-${h}=${a/d*c-h}`],
 [T`96:8=12,\quad12\cdot5=60`,T`60-13=60-10-3`],
 'La divisione e il prodotto hanno la stessa precedenza. Qui incontri prima la divisione. Aggiungi 13 al risultato e recuperi 60, il valore prima della sottrazione.|Division and multiplication have equal priority. Here division appears first. Add 13 back to the result to recover 60, the value before subtraction.|La división y la multiplicación tienen la misma prioridad. Aquí aparece antes la división. Al sumar 13 al resultado recuperas 60, el valor anterior a la resta.')
 s(2,'Risolvi prima la parentesi tonda e poi la quadra.|Evaluate the round brackets first and then the square brackets.|Resuelve primero el paréntesis y luego el corchete.',
 '74 3 13 8 9;91 2 18 7 6;83 4 17 12 8;97 7 15 9 5;64 5 12 6 13;85 6 14 8 12',(n,k,a,c,d)=>[T`${n}-[${k}\cdot(${a}-${c})+${d}]`,T`${n}-[${k}\cdot${a-c}+${d}]=${n-k*(a-c)-d}`])
 s(3,'Calcola dall’interno verso l’esterno, rispettando la precedenza delle potenze.|Work from the inside out, evaluating powers first within each bracket.|Calcula de dentro hacia fuera respetando la prioridad de las potencias.',
 '3 5 2 3 4;4 7 3 5 6;6 8 4 7 8;7 5 3 8 4;8 6 2 5 3;5 4 2 6 9;9 7 3 8 6',(a,c,d,h,k)=>[T`\{[${a}^2-(${c}-${d})]\cdot${h}\}+${k}`,T`(${a*a}-${c-d})\cdot${h}+${k}=${(a*a-c+d)*h+k}`],
 [T`7-3=4,\qquad9^2=81,\qquad81-4=77`,T`77\cdot8=560+56=616,\qquad616+6=622`],
 'Calcola le tonde e il quadrato prima della sottrazione nelle quadre. Chiudi le graffe moltiplicando per 8. Per risalire al valore delle quadre fai $(622-6):8=77$.|Evaluate the inner brackets and the square before subtracting inside the square brackets. Multiply by 8 to finish the braces. Work back with $(622-6):8=77$.|Calcula el paréntesis y el cuadrado antes de restar en los corchetes. Multiplica por 8 para cerrar las llaves. Para recuperar el valor de los corchetes haz $(622-6):8=77$.')
}
