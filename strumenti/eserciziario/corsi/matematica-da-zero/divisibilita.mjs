import {coniche} from '../../coniche.mjs'

export default function(b){
 const {parte}=b,{s,F,righe,dati}=coniche(b),T=String.raw
 const campi=(nomi,...v)=>dati(...nomi.split(' ').map((n,i)=>n+'='+v[i]))
 const seq=n=>Array.from({length:n},(_,i)=>i)
 const prod=v=>v.join(T`\cdot `)

 const lista=v=>T`\{${v.join(',')}\}`
 const div=n=>seq(n+1).filter(x=>x>0&&n%x===0)
 const primo=n=>div(n).length===2
 const coppie=(a,c)=>div(a).filter(x=>c%x===0)
 const gcd=(a,c)=>c?gcd(c,a%c):a
 const lcm=(a,c)=>a*c/gcd(a,c)
 function fattori(n){
  let r=[]
  for(let p=2;p<=n;p++){
   let k=0
   while(n%p===0){k++;n/=p}
   if(k)r.push(k===1?String(p):T`${p}^{${k}}`)
  }
  return prod(r)
 }
 parte('multipli','Contare per salti e trovare i divisori|Counting in steps and finding divisors|Contar por saltos y hallar divisores',['multipli-e-divisori','divisori-di-un-numero','casi-particolari','somma-di-multipli'])
 s(1,'Parti da zero. Scrivi i primi sei multipli di $m$, compreso lo zero.|Start at zero. Write the first six multiples of $m$, including zero.|Empieza en cero. Escribe los seis primeros múltiplos de $m$, incluido el cero.',
 '4;7;9;11;13;16',m=>['m='+m,lista(seq(6).map(i=>m*i))])
 s(2,'Elenca in ordine crescente tutti i divisori positivi di $n$.|List all positive divisors of $n$ in increasing order.|Enumera de menor a mayor todos los divisores positivos de $n$.',
 '25;16;27;32;44;54;42',n=>['n='+n,lista(div(n))],
 [T`42=1\cdot42=2\cdot21`,T`42=3\cdot14=6\cdot7`],
 'Cerca le coppie che danno 42. Quattro e cinque lasciano resto. Dopo la coppia 6 e 7 ritrovi le stesse coppie in ordine inverso. Hai otto divisori distinti.|Look for pairs with product 42. Four and five leave a remainder. After the pair 6 and 7 the same pairs recur in reverse order. There are eight distinct divisors.|Busca las parejas cuyo producto sea 42. El cuatro y el cinco dejan resto. Tras la pareja 6 y 7 vuelves a encontrar las mismas parejas en orden inverso. Hay ocho divisores distintos.')
 s(2,'Scrivi i multipli di $m$ tra $a$ e $b$, includendo anche gli estremi se sono multipli.|Write the multiples of $m$ from $a$ to $b$, including either endpoint if it is a multiple.|Escribe los múltiplos de $m$ entre $a$ y $b$, incluidos los extremos si son múltiplos.',
 '6 22 42;9 35 71;11 44 87;13 48 101;5 0 24;14 60 112',(m,a,c)=>[campi('m a b',m,a,c),lista(seq(c+1).filter(x=>x>=a&&x%m===0))])
 s(3,'I numeri $a$ e $b$ sono multipli di $m$. Trova il naturale $k$ che soddisfa $a-b=m\\cdot k$, lavorando prima con i fattori.|Both $a$ and $b$ are multiples of $m$. Find the natural number $k$ satisfying $a-b=m\\cdot k$ by working with the factors first.|Los números $a$ y $b$ son múltiplos de $m$. Halla el natural $k$ que cumple $a-b=m\\cdot k$ trabajando primero con los factores.',
 '168 63 7;204 72 12;247 104 13;198 88 11;225 225 15;306 126 18;312 120 12',(a,c,m)=>[campi('a b m',a,c,m),T`k=${a/m}-${c/m}=${(a-c)/m}`],
 [T`312=12\cdot26,\qquad120=12\cdot10`,T`312-120=12\cdot(26-10)`],
 'Togli dieci gruppi da dodici dai ventisei gruppi iniziali. Restano sedici gruppi. Controlla che $12\\cdot16=192$ e che $192+120=312$.|Remove ten groups of twelve from the original twenty-six groups. Sixteen groups remain. Check that $12\\cdot16=192$ and $192+120=312$.|Quita diez grupos de doce de los veintiséis iniciales. Quedan dieciséis grupos. Comprueba que $12\\cdot16=192$ y que $192+120=312$.')

 parte('criteri','Controlli sulle cifre|Checking the digits|Comprobar las cifras',['criteri-2-5-10','criteri-4-25','criteri-3-9','criterio-11'])
 const filtra=ds=>n=>['n='+n,lista(ds.filter(x=>n%x===0))]
 s(1,'Elenca tutti i divisori di $n$ tra 2, 5 e 10.|List all divisors of $n$ among 2, 5 and 10.|Enumera todos los divisores de $n$ entre 2, 5 y 10.',
 '1826;3055;7130;9428;5105;8760',filtra([2,5,10]))
 s(2,'Scegli fra 2, 4, 5, 10 e 25 tutti i divisori del numero dato, guardando le due cifre finali.|Use the last two digits to find all divisors of the number among 2, 4, 5, 10 and 25.|Mira las dos últimas cifras para hallar todos los divisores del número entre 2, 4, 5, 10 y 25.',
 '3925;4600;5284;6170;9350;7412;8250',filtra([2,4,5,10,25]),
 [T`8250=8200+50,\quad50=2\cdot25=5\cdot10`,T`50=4\cdot12+2`],
 'Ogni centinaio è divisibile per tutti e cinque i numeri, quindi puoi controllare solo 50. La cifra finale zero basta per 2, 5 e 10. Anche 25 divide 50, mentre con 4 avanzano due unità.|Every hundred is divisible by all five numbers, so it suffices to check 50. The final zero works for 2, 5 and 10. Also 25 divides 50, while 4 leaves two units.|Cada centena es divisible por los cinco números, así que basta comprobar 50. El cero final sirve para 2, 5 y 10. También 25 divide a 50, mientras que al dividir entre 4 sobran dos unidades.')
 s(2,'Trova tutte le cifre da mettere nella casella perché il numero sia divisibile per 3 ma non per 9.|Find all digits that make the number divisible by 3 but not by 9.|Halla todas las cifras que hacen el número divisible por 3 pero no por 9.',
 '5 1 4;7 8 3;4 9 2;9 4 7;6 3 5;8 2 6',(a,c,d)=>[T`\overline{${a}\square ${c}${d}}`,lista(seq(10).filter(x=>(a+c+d+x)%3===0&&(a+c+d+x)%9!==0))])
 s(3,'Quale cifra rende il numero divisibile per 11? Usa le somme a posti alterni.|Which digit makes the number divisible by 11? Use sums in alternating positions.|¿Qué cifra hace el número divisible por 11? Usa las sumas de posiciones alternas.',
 '3 6 4;8 4 3;7 3 6;9 7 8;2 4 1;4 2 6;8 9 3',(a,c,d)=>{const x=(a+c-d+11)%11
 return[T`\overline{${a}\square ${c}${d}}`,T`(${a}+${c})-(${x}+${d})=${a+c-x-d},\quad\square=${x}`]},
 [T`8+9=17,\qquad3+\square\le12`,T`17-(3+\square)=11,\qquad3+\square=6`],
 'La differenza può andare da 5 a 14. In questo intervallo l’unico multiplo di 11 è 11. Nella casella va il 3. Infatti $8393=11\\cdot763$.|The difference ranges from 5 to 14. The only multiple of 11 in that interval is 11. The missing digit is 3. Indeed $8393=11\\cdot763$.|La diferencia va de 5 a 14. El único múltiplo de 11 en ese intervalo es 11. La cifra que falta es 3. En efecto $8393=11\\cdot763$.')

 parte('primi','Riconoscere i primi e scomporre|Recognising primes and factoring|Reconocer los primos y descomponer',['numeri-primi','crivello-di-eratostene','riconoscere-un-primo','scomposizione-in-fattori-primi','schema-in-colonna'])
 s(1,'Tra i cinque numeri elenca solo i primi, in ordine crescente.|List just the prime numbers among the five, in increasing order.|Enumera solo los primos de los cinco números, de menor a mayor.',
 '1 2 4 5 9;15 17 20 21 23;25 27 29 31 33;37 39 41 45 49;51 55 59 61 63;65 67 69 71 75',(...v)=>[dati(...v),lista(v.filter(primo))])
 s(2,'Applica il crivello e scrivi i numeri primi tra $a$ e $b$, estremi inclusi.|Use the sieve to find the primes from $a$ to $b$ inclusive.|Usa la criba para hallar los primos entre $a$ y $b$, extremos incluidos.',
 '13 28;32 51;50 67;73 92;94 110;115 131;82 100',(a,c)=>[campi('a b',a,c),lista(seq(c+1).filter(x=>x>=a&&primo(x)))],
 [T`83,85,87,89,91,93,95,97,99`,T`87=3\cdot29,\quad93=3\cdot31,\quad99=3\cdot33`,T`85=5\cdot17,\quad95=5\cdot19,\quad91=7\cdot13`],
 'Togli i pari, poi i multipli di 3, 5 e 7. Puoi fermarti perché il quadrato del primo successivo è $11^2=121$, oltre 100. Restano tre numeri.|Remove even numbers and then multiples of 3, 5 and 7. Stop because the next prime squared is $11^2=121$, above 100. Three numbers remain.|Quita los pares y después los múltiplos de 3, 5 y 7. Puedes parar porque el cuadrado del siguiente primo es $11^2=121$, mayor que 100. Quedan tres números.')
 s(2,'Scomponi $N$ in fattori primi scrivendo i fattori ripetuti come potenze.|Factor $N$ into primes, writing repeated factors as powers.|Descompón $N$ en factores primos y escribe los repetidos como potencias.',
 '132;175;216;308;378;484',n=>['N='+n,T`${n}=${fattori(n)}`])
 s(3,'Nello schema in colonna abbiamo già diviso $N$ per $p$ due volte. Quale numero $r$ rimane nella colonna? Completa la scomposizione di $N$ in fattori primi.|In the division ladder $N$ has already been divided by $p$ twice. What number $r$ remains in the column? Complete the prime factorisation of $N$.|En la descomposición en columna ya se ha dividido $N$ dos veces por $p$. ¿Qué número $r$ queda en la columna? Completa la factorización prima de $N$.',
 '420 2;693 3;1375 5;572 2;945 3;836 2;612 2',(n,p)=>[campi('N p',n,p),dati('r='+n/(p*p),T`${n}=${fattori(n)}`)],
 [T`612:2=306,\qquad306:2=153`,T`153:3=51,\quad51:3=17,\quad17:17=1`],
 'Dopo le prime due divisioni resta 153. La somma delle cifre è 9, quindi puoi dividere per 3. Continua fino a 1. Ricostruisci il numero con $4\\cdot9\\cdot17=612$.|After the first two divisions 153 remains. Its digits sum to 9, so divide by 3. Continue to 1. Rebuild the number with $4\\cdot9\\cdot17=612$.|Tras las dos primeras divisiones queda 153. Sus cifras suman 9, así que puedes dividir entre 3. Sigue hasta 1. Reconstruye el número con $4\\cdot9\\cdot17=612$.')

 parte('divisore-comune','Divisori comuni e numeri primi tra loro|Common divisors and coprime numbers|Divisores comunes y números coprimos',['massimo-comune-divisore','regola-mcd','numeri-primi-tra-loro','consecutivi-primi-tra-loro'])
 s(1,'Elenca tutti i divisori positivi comuni ad $a$ e $b$.|List all positive divisors common to $a$ and $b$.|Enumera todos los divisores positivos comunes a $a$ y $b$.',
 '12 28;16 40;21 49;32 45;24 54;42 63',(a,c)=>[campi('a b',a,c),lista(coppie(a,c))])
 s(2,'Usa i fattori primi per trovare il massimo comune divisore $D$ dei due numeri.|Use prime factors to find the greatest common divisor $D$ of the two numbers.|Usa los factores primos para hallar el máximo común divisor $D$ de los dos números.',
 '48 84;56 98;63 108;78 156;96 132;140 196;108 162',(a,c)=>{const d=gcd(a,c)
 return[campi('a b',a,c),T`D=${fattori(d)}=${d}`]},
 [T`108=2^2\cdot3^3,\qquad162=2\cdot3^4`,T`2^1\cdot3^3=2\cdot27`],
 'Tieni solo i fattori comuni, ciascuno con l’esponente più piccolo. Il divisore trovato entra due volte in 108 e tre volte in 162. I quozienti 2 e 3 non hanno altri fattori comuni.|Keep only shared primes, each with its smaller exponent. The divisor goes into 108 twice and 162 three times. The quotients 2 and 3 have no further common factor.|Conserva solo los primos comunes, cada uno con el menor exponente. El divisor cabe dos veces en 108 y tres en 162. Los cocientes 2 y 3 no tienen más factores comunes.')
 s(2,'Dividi $a$ e $b$ per il loro massimo comune divisore $D$. Scrivi la coppia di numeri primi tra loro così ottenuta, nello stesso ordine.|Divide $a$ and $b$ by their greatest common divisor $D$. Write the resulting coprime pair in the same order.|Divide $a$ y $b$ por su máximo común divisor $D$. Escribe la pareja de números coprimos resultante en el mismo orden.',
 '66 99;85 119;104 143;112 176;195 165;242 286',(a,c)=>{const d=gcd(a,c)
 return[campi('a b',a,c),T`D=${d},\quad(${a/d},${c/d})`]})
 s(3,'I numeri $a$ e $b$ sono multipli consecutivi di $m$. Calcola prima il loro massimo comune divisore e poi quello di $a,b,c$.|The numbers $a$ and $b$ are consecutive multiples of $m$. First find their greatest common divisor and then that of $a,b,c$.|Los números $a$ y $b$ son múltiplos consecutivos de $m$. Halla primero su máximo común divisor y luego el de $a,b,c$.',
 '54 63 42;72 84 54;112 128 60;130 143 49;105 120 70;176 198 88;126 144 75',(a,c,d)=>[campi('a b c',a,c,d),T`D_2=${c}-${a}=${c-a},\quad D_3=${gcd(c-a,d)}`],
 [T`126=7\cdot18,\quad144=8\cdot18,\quad144-126=18`,T`18=2\cdot3^2,\qquad75=3\cdot5^2`],
 'Ogni divisore comune dei primi due numeri divide anche la loro differenza. Qui 18 divide entrambi, quindi è il massimo. Confronta ora 18 e 75. Il solo primo comune è 3 e in 75 compare una volta.|Every common divisor of the first two numbers divides their difference. Here 18 divides both, so it is the greatest. Now compare 18 with 75. Their only shared prime is 3 and it occurs once in 75.|Todo divisor común de los dos primeros números divide su diferencia. Aquí 18 divide a ambos, así que es el máximo. Compara ahora 18 y 75. Su único primo común es 3 y en 75 aparece una vez.')

 parte('multiplo-comune','Il primo multiplo positivo in comune|The first common positive multiple|El primer múltiplo positivo común',['minimo-comune-multiplo','regola-mcm','prodotto-mcd-mcm','numeri-primi-tra-loro'])
 s(1,'Trova un multiplo positivo comune ad $a$ e $b$ più piccolo possibile e scrivi i due prodotti che lo danno.|Find the smallest positive common multiple of $a$ and $b$ and show both products giving it.|Halla el menor múltiplo común positivo de $a$ y $b$ y escribe los dos productos que lo dan.',
 '4 14;6 15;7 12;9 21;8 22;10 35',(a,c)=>{const m=lcm(a,c)
 return[campi('a b',a,c),T`${a}\cdot${m/a}=${c}\cdot${m/c}=${m}`]})
 s(2,'Calcola il minimo comune multiplo $M$ dei tre numeri con la scomposizione in fattori primi.|Use prime factorisation to find the least common multiple $M$ of the three numbers.|Calcula el mínimo común múltiplo $M$ de los tres números por factorización prima.',
 '8 14 28;6 16 24;10 21 35;12 27 54;15 18 42;22 33 44;18 30 40',(a,c,d)=>{const m=lcm(lcm(a,c),d)
 return[campi('a b c',a,c,d),T`M=${fattori(m)}=${m}`]},
 [T`18=2\cdot3^2,\quad30=2\cdot3\cdot5,\quad40=2^3\cdot5`,T`2^3\cdot3^2\cdot5=8\cdot9\cdot5`],
 'Prendi ogni primo presente almeno una volta con il suo esponente più alto. Controlla che 360 diviso per 18, 30 e 40 dia rispettivamente 20, 12 e 9 senza resto.|Take every prime that appears, using its highest exponent. Check that dividing 360 by 18, 30 and 40 gives 20, 12 and 9 respectively with no remainder.|Toma cada primo que aparezca con su exponente más alto. Comprueba que 360 entre 18, 30 y 40 da respectivamente 20, 12 y 9 sin resto.')
 s(2,'Sono dati due numeri e il loro massimo comune divisore $D$. Trova il minimo comune multiplo $M$ usando la relazione tra i due prodotti.|Two numbers and their greatest common divisor $D$ are given. Find their least common multiple $M$ using the relation between the two products.|Se dan dos números y su máximo común divisor $D$. Halla el mínimo común múltiplo $M$ con la relación entre los productos.',
 '14 49 7;22 55 11;26 39 13;35 54 1;64 80 16;42 91 7',(a,c,d)=>[campi('a b D',a,c,d),T`M=(${a}:${d})\cdot${c}=${a/d*c}`])
 s(3,'Di due numeri positivi conosci il primo $a$, il massimo comune divisore $D$ e il minimo comune multiplo $M$. Ricostruisci il secondo numero $b$.|For two positive numbers you know the first $a$, the greatest common divisor $D$ and least common multiple $M$. Find the second number $b$.|De dos números positivos conoces el primero $a$, el máximo común divisor $D$ y el mínimo común múltiplo $M$. Halla el segundo número $b$.',
 '21 7 105;32 4 224;54 6 270;56 14 168;45 5 180;64 8 448;28 4 252',(a,d,m)=>[campi('a D M',a,d,m),T`b=(${m}:${a})\cdot${d}=${m/a*d}`],
 [T`28\cdot b=4\cdot252,\qquad252:28=9`,T`b=4\cdot9,\qquad28=4\cdot7`],
 'Il prodotto dei numeri è uguale al prodotto del massimo comune divisore per il minimo comune multiplo. Dividi prima 252 per 28. I numeri 28 e 36 sono quattro volte 7 e 9, primi tra loro. Il massimo comune divisore è quindi proprio 4.|The product of the numbers equals the greatest common divisor times the least common multiple. Divide 252 by 28 first. Both 28 and 36 are four times the coprime numbers 7 and 9, so the greatest common divisor really is 4.|El producto de los números coincide con el del máximo común divisor y el mínimo común múltiplo. Divide primero 252 entre 28. Los números 28 y 36 son cuatro veces 7 y 9, que son coprimos. El máximo común divisor es por tanto 4.')

 parte('problemi','Gruppi uguali e incontri ripetuti|Equal groups and repeating events|Grupos iguales y coincidencias',['problemi-con-il-mcd','problemi-con-il-mcm'])
 s(1,'In un torneo ci sono $r$ ragazzi e $s$ ragazze. Forma più squadre possibili con lo stesso numero di ragazzi e lo stesso numero di ragazze in ciascuna. Tutti giocano. Quante squadre ottieni?|A tournament has $r$ boys and $s$ girls. Form as many teams as possible with the same number of boys and the same number of girls on each team. Everyone plays. How many teams do you get?|En un torneo hay $r$ chicos y $s$ chicas. Forma el mayor número de equipos con el mismo número de chicos y el mismo número de chicas en cada equipo. Todos juegan. ¿Cuántos equipos obtienes?',
 '10 15;18 24;28 16;24 32;27 18;30 42',(a,c)=>[campi('r s',a,c),'D='+gcd(a,c)])
 s(2,'Due tamburi battono insieme adesso. Il primo batte ogni $a$ secondi e il secondo ogni $b$ secondi. Dopo quanti secondi sentirai per la prima volta i due colpi insieme?|Two drums beat together now. One beats every $a$ seconds and the other every $b$ seconds. How many seconds until the next time they beat together?|Dos tambores suenan juntos ahora. Uno suena cada $a$ segundos y el otro cada $b$ segundos. ¿Cuántos segundos faltan para que vuelvan a sonar juntos por primera vez?',
 '3 5;4 6;4 12;5 8;6 9;8 10;6 8',(a,c)=>[campi('a b',a,c),T`t=${lcm(a,c)}\,\mathrm{s}`],
 [T`6,\ 12,\ 18,\ 24,\ldots`,T`8,\ 16,\ 24,\ldots`,T`6\cdot4=8\cdot3=24`],
 'Parti dal primo colpo dopo lo zero. Aggiungi ogni volta 6 secondi per il primo tamburo e 8 per il secondo. Il primo tempo positivo che compare nelle due liste è 24. Controlla contando quattro intervalli per il primo e tre per il secondo.|Start with the first beat after time zero. Add 6 seconds at a time for the first drum and 8 for the second. The first positive time in both lists is 24. Check by counting four intervals for the first drum and three for the second.|Empieza por el primer golpe después del instante cero. Suma cada vez 6 segundos para el primer tambor y 8 para el segundo. El primer tiempo positivo de ambas listas es 24. Compruébalo contando cuatro intervalos para el primero y tres para el segundo.')
 s(2,'Tre scaffali contengono $a,b,c$ libri. Forma pile con il maggior numero possibile di libri, lo stesso in ogni pila. Usa tutti i libri senza spostarli da uno scaffale all’altro. Quanti libri metti in ogni pila e quante pile ottieni in totale?|Three shelves hold $a,b,c$ books. Make stacks with as many books as possible in each, the same number in every stack. Use all the books without moving any to another shelf. Find the number of books per stack and the total number of stacks.|Tres estantes tienen $a,b,c$ libros. Haz pilas con el mayor número posible de libros, el mismo en cada pila. Usa todos los libros sin cambiarlos de estante. ¿Cuántos libros tiene cada pila y cuántas pilas hay en total?',
 '12 20 28;18 24 30;24 40 56;30 45 60;32 48 80;42 63 84',(a,c,d)=>{const h=gcd(gcd(a,c),d);return [campi('a b c',a,c,d),dati('D='+h,T`${a/h}+${c/h}+${d/h}=${(a+c+d)/h}`)]})
 s(3,'Hai più di $n$ perline. Puoi usarle tutte per fare file da $a$ oppure tutte per fare file da $b$, senza avanzi. Qual è il numero minimo di perline che puoi avere?|You have more than $n$ beads. You can arrange all of them in rows of $a$ or all of them in rows of $b$, with none left over. What is the smallest number of beads you could have?|Tienes más de $n$ cuentas. Puedes ponerlas todas en filas de $a$ o todas en filas de $b$, sin que sobre ninguna. ¿Cuál es la menor cantidad de cuentas que puedes tener?',
 '42 4 7;70 6 8;56 7 8;98 9 12;125 10 15;160 12 16;90 6 15',(n,a,c)=>{const m=lcm(a,c),j=Math.floor(n/m)+1;return [campi('n a b',n,a,c),T`${m}\cdot${j}=${m*j}`]},
 [T`6=2\cdot3,\quad 15=3\cdot5`,T`M=2\cdot3\cdot5=30`,T`30,\ 60,\ 90,\ 120,\ldots`,T`120:6=20,\quad120:15=8`],
 'Servono file intere in entrambi i casi. Prendi ogni fattore primo una volta perché qui nessuno si ripete nello stesso numero. Ottieni il primo multiplo comune positivo. Vai avanti a salti di 30 e scarta anche 90, perché devi superarlo. Con 120 perline ottieni 20 file da 6 o 8 da 15.|Both arrangements require complete rows. Take each prime factor once because here none is repeated within either number. That gives the first positive common multiple. Count on in steps of 30 and skip 90 too, since you need more. With 120 beads you can make 20 rows of 6 or 8 rows of 15.|Ambas disposiciones requieren filas completas. Toma cada factor primo una vez porque aquí ninguno se repite en un mismo número. Así obtienes el primer múltiplo común positivo. Avanza de 30 en 30 y descarta también 90 porque hay que superarlo. Con 120 cuentas formas 20 filas de 6 u 8 de 15.')
}
