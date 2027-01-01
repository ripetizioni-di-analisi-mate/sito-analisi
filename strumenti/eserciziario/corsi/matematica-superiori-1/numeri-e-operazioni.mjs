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
  parte('classificare','Da una scrittura al numero|From an expression to a number|De la expresión al número',['insiemi-numerici']);
  const minimo=(a,b)=>fr(a,b)+T`\in\mathbb ${a%b?'Q':a/b<0?'Z':'N'}`;
  s(1,T`Calcola e indica il più piccolo degli insiemi $\mathbb N,\mathbb Z,\mathbb Q$ che contiene il risultato. Lo zero è naturale.|Calculate and give the smallest of $\mathbb N,\mathbb Z,\mathbb Q$ containing the result. Zero is a natural number.|Calcula e indica el menor de los conjuntos $\mathbb N,\mathbb Z,\mathbb Q$ que contiene el resultado. El cero es natural.`,
    '19 27;43 16;37 37;22 38;52 14;63 91',T`@1-@2`,(a,b)=>minimo(a-b,1));
  s(2,T`Riduci il quoziente e scegli il più piccolo insieme che lo contiene fra $\mathbb N,\mathbb Z,\mathbb Q$. Considera naturale anche lo zero.|Simplify the quotient and choose the smallest set containing it among $\mathbb N,\mathbb Z,\mathbb Q$. Include zero among the natural numbers.|Simplifica el cociente y elige el menor conjunto que lo contiene entre $\mathbb N,\mathbb Z,\mathbb Q$. Incluye el cero entre los naturales.`,
    '15 33 6;52 22 5;26 44 12;39 39 7;14 49 15;61 26 9;29 53 10',T`\dfrac{@1-@2}{@3}`,(a,b,c)=>minimo(a-b,c),
    T`29-53=-24;\dfrac{-24}{10}=-\dfrac{12}{5};-15<-12<-10`,
    'Sottrai prima i numeri al numeratore e dividi entrambi i termini per due. Dividendo le tre parti della disuguaglianza per cinque trovi un risultato tra due interi consecutivi, meno tre e meno due. Serve quindi l’insieme dei razionali.|Subtract in the numerator first and divide both terms by two. Dividing all three parts of the inequality by five places the answer between consecutive integers, minus three and minus two. This requires the rationals.|Resta primero en el numerador y divide ambos términos por dos. Al dividir las tres partes de la desigualdad por cinco, el resultado queda entre dos enteros consecutivos, menos tres y menos dos. Hace falta el conjunto de los racionales.');
  s(3,T`Scrivi la frazione tra i due interi consecutivi che la racchiudono.|Place the fraction between the two consecutive integers that bound it.|Escribe la fracción entre los dos enteros consecutivos que la acotan.`,
    '26 7;45 8;71 9;38 11;49 6;83 13;67 12',T`-\dfrac{@1}{@2}`,(a,b)=>T`${Math.floor(-a/b)}<${fr(-a,b)}<${Math.ceil(-a/b)}`,
    T`5\cdot12=60,\quad 6\cdot12=72;60<67<72;-72<-67<-60`,
    'Cerca i multipli di dodici vicini a sessantasette. Passando agli opposti si inverte l’ordine. Dividi poi per dodici. Per controllo, il numero è più vicino a meno sei perché la distanza fra sessantasette e settantadue è la minore.|Find the multiples of twelve around sixty-seven. Taking opposites reverses their order. Now divide by twelve. As a check the number is closer to minus six because the gap from sixty-seven to seventy-two is smaller.|Busca los múltiplos de doce cercanos a sesenta y siete. Al tomar los opuestos se invierte el orden. Divide por doce. Como comprobación, el número queda más cerca de menos seis porque la distancia entre sesenta y siete y setenta y dos es menor.');

  parte('coordinate','Distanze e punti sulla retta|Distances and points on the number line|Distancias y puntos en la recta',['retta','frazioni']);
  s(1,T`Parti dal punto $C$ della retta. Trova, in ordine crescente, le due coordinate a distanza $d$ da $C$.|Start at point $C$ on the number line. Find the two coordinates at distance $d$ from $C$, in increasing order.|Parte del punto $C$ de la recta. Halla en orden creciente las dos coordenadas a distancia $d$ de $C$.`,
    '-11 4;6 17;-8 8;14 5;-13 16;0 15;-9 14',T`C=@1,\quad d=@2`,(c,d)=>T`${c-d},\quad ${c+d}`,
    T`x_1=C-d,\quad x_2=C+d;x_1=-9-14,\quad x_2=-9+14;\lvert-23+9\rvert=\lvert5+9\rvert=14`,
    'Spostati di quattordici unità verso sinistra e poi, ripartendo dal centro, di altrettante verso destra. Le differenze rispetto al centro hanno segno opposto e lo stesso valore assoluto.|Move fourteen units left and then start again at the centre and move fourteen units right. The differences from the centre have opposite signs and the same absolute value.|Desplázate catorce unidades a la izquierda y vuelve al centro para avanzar otras tantas a la derecha. Las diferencias respecto al centro tienen signos opuestos e igual valor absoluto.');
  s(2,T`Confronta le frazioni negative inserendo $<$, $=$ oppure $>$.|Compare the negative fractions using $<$, $=$ or $>$.|Compara las fracciones negativas usando $<$, $=$ o $>$.`,
    '7 12 9 16;11 15 13 18;8 14 12 21;13 20 7 10;15 22 11 16;14 17 17 21',
    T`-\dfrac{@1}{@2}\ \square\ -\dfrac{@3}{@4}`,(a,b,c,d)=>a*d>b*c?'<':a*d<b*c?'>':'=');
  s(3,T`Il punto $M$ è a metà tra $A$ e $B$. Date le coordinate di $A$ e $M$, ricava quella di $B$.|Point $M$ is halfway between $A$ and $B$. Given the coordinates of $A$ and $M$, find the coordinate of $B$.|El punto $M$ está a mitad de camino entre $A$ y $B$. Con las coordenadas de $A$ y $M$, halla la de $B$.`,
    '-7 4 5 6;13 6 1 4;11 8 -3 4;-13 5 -2 3;-9 7 5 14;4 9 7 12;17 6 -1 3',
    (a,b,m,d)=>T`A=${fr(a,b)},\quad M=${fr(m,d)}`,(a,b,m,d)=>'B='+fr(2*m*b-a*d,b*d),
    T`2M=A+B\quad\Rightarrow\quad B=2M-A;B=-\dfrac23-\dfrac{17}6=\dfrac{-4-17}6;\dfrac{17}6+\left(-\dfrac72\right)=-\dfrac46=2M`,
    'Raddoppia la coordinata del punto medio per ottenere la somma degli estremi. Sottrai la coordinata nota e usa i sesti per fare i conti. La somma dei due estremi divisa per due restituisce il punto medio.|Double the midpoint coordinate to get the sum of the endpoints. Subtract the known coordinate and use sixths for the calculation. The sum of both endpoints divided by two gives the midpoint back.|Duplica la coordenada del punto medio para obtener la suma de los extremos. Resta la coordenada conocida y usa sextos para calcular. La suma de los dos extremos dividida por dos devuelve el punto medio.');

  parte('segni','Segni e ordine dei calcoli|Signs and order of operations|Signos y orden de las operaciones',['operazioni']);
  s(1,'Elimina le parentesi e calcola.|Remove the brackets and calculate.|Quita los paréntesis y calcula.',
    '19 14 7;26 38 3;45 16 22;31 42 11;63 57 9;14 23 5',T`-@1-(-@2)+(-@3)`,(a,b,c)=>-a+b-c);
  s(2,'Esegui prodotti e divisioni nell’ordine corretto.|Carry out multiplication and division in the correct order.|Efectúa las multiplicaciones y divisiones en el orden correcto.',
    '42 7 4 9;36 9 5 7;63 7 6 22;72 8 3 27;90 6 2 41;132 11 3 13;56 8 5 24',T`(-@1):(-@2)\cdot @3-@4`,(a,b,c,d)=>a/b*c-d,
    T`(-56):(-8)=7;7\cdot5-24=35-24`,
    'Divisione e prodotto hanno la stessa priorità, quindi parti da sinistra. Il quoziente è positivo perché i due numeri sono negativi. Per controllo somma ventiquattro al risultato, dividi per cinque e ritrovi sette.|Division and multiplication have the same priority, so start on the left. The quotient is positive because both numbers are negative. Add twenty-four to the result and divide by five to check that you get seven.|División y multiplicación tienen la misma prioridad, así que empieza por la izquierda. El cociente es positivo porque ambos números son negativos. Suma veinticuatro al resultado y divide por cinco para comprobar que obtienes siete.');
  s(3,'Calcola partendo dalle parentesi più interne.|Calculate from the innermost brackets outwards.|Calcula empezando por los paréntesis interiores.',
    '8 6 3 7 9;18 4 6 9 3;27 12 5 8 11;26 21 3 9 4;41 16 7 4 8;9 13 4 5 5;32 17 4 3 9',
    T`@1-[@2-@3\cdot(@4-@5)]`,(a,b,c,d,e)=>a-(b-c*(d-e)),
    T`3-9=-6,\quad 4\cdot(-6)=-24;17-(-24)=41;32-41`,
    'Calcola la differenza interna prima di moltiplicare. Togliere un numero negativo fa aumentare il valore nella parentesi quadra. Poiché quarantuno supera trentadue di nove, il risultato finale è negativo.|Calculate the inner difference before multiplying. Subtracting a negative number increases the value inside the square brackets. Since forty-one exceeds thirty-two by nine the final answer is negative.|Calcula la diferencia interior antes de multiplicar. Restar un número negativo aumenta el valor del corchete. Como cuarenta y uno supera en nueve a treinta y dos, el resultado final es negativo.');

  parte('proprieta','Calcolo mentale e proprietà|Mental arithmetic and properties|Cálculo mental y propiedades',['proprieta-operazioni','operazioni']);
  s(1,'Calcola a mente cercando due addendi che si annullano.|Calculate mentally by finding two terms that cancel.|Calcula mentalmente buscando dos sumandos que se anulan.',
    '39 25 17;48 32 19;67 24 41;91 63 18;82 31 52;58 19 43',T`-@1+@2+@1-@3`,(a,b,c)=>b-c);
  s(2,'Raccogli il fattore comune e calcola.|Factor out the common factor and calculate.|Saca factor común y calcula.',
    '37 58 48;49 79 81;86 47 42;65 34 31;29 78 98;74 59 55;43 71 76',T`@1\cdot @2-@3\cdot @1`,(a,b,c)=>a*(b-c),
    T`43\cdot71-43\cdot76;43\cdot(71-76)=43\cdot(-5)`,
    'Scambia i fattori del secondo prodotto. Ora la distributiva permette di calcolare una sola moltiplicazione. Per controllare il segno osserva che il secondo prodotto è più grande del primo.|Swap the factors in the second product. Use the distributive property to perform just one multiplication. To check the sign, note that the second product is greater than the first.|Intercambia los factores del segundo producto. La propiedad distributiva permite hacer una sola multiplicación. Comprueba el signo observando que el segundo producto es mayor que el primero.');
  s(3,T`Le parentesi cambiano il risultato. Calcola la differenza $P-Q$.|The brackets change the result. Calculate the difference $P-Q$.|Los paréntesis cambian el resultado. Calcula la diferencia $P-Q$.`,
    '43 24 11;50 47 19;73 25 28;32 39 15;81 65 21;78 83 32;27 34 13',
    T`P=@1-(@2-@3),\quad Q=(@1-@2)-@3`,(a,b,c)=>'P-Q='+2*c,
    T`P=27-21=6,\quad Q=-7-13=-20;P-Q=6-(-20)=6+20`,
    'La sottrazione non è associativa. Sviluppa le due parentesi separatamente. Nel primo calcolo il tredici si aggiunge, nel secondo si sottrae. Perciò la differenza deve essere due volte tredici.|Subtraction is not associative. Work out the two bracketed expressions separately. Thirteen is added in the first calculation and subtracted in the second, so the difference must be twice thirteen.|La resta no es asociativa. Resuelve los paréntesis por separado. En el primer cálculo se suma trece y en el segundo se resta. Por eso la diferencia debe valer dos veces trece.');

  parte('divisori','Divisori, resti e multipli|Divisors, remainders and multiples|Divisores, restos y múltiplos',['divisibilita','problemi']);
  s(1,T`Dividi $a$ per $b$ e scrivi quoziente intero $q$ e resto $r$.|Divide $a$ by $b$ and give the integer quotient $q$ and remainder $r$.|Divide $a$ entre $b$ e indica el cociente entero $q$ y el resto $r$.`,
    '127 9;183 14;154 11;27 32;305 21;472 25',T`a=@1,\quad b=@2`,(a,b)=>T`q=${Math.floor(a/b)},\quad r=${a%b}`);
  s(2,T`Due nastri lunghi $a$ e $b$ centimetri vanno tagliati in pezzi tutti della stessa lunghezza intera, senza avanzi. Trova la massima lunghezza in centimetri.|Two ribbons are $a$ and $b$ centimetres long. Cut both into equal pieces of a whole number of centimetres with no waste. Find the greatest possible length in centimetres.|Dos cintas de $a$ y $b$ centímetros se cortan en trozos iguales de un número entero de centímetros, sin sobrantes. Halla la mayor longitud posible en centímetros.`,
    '168 98;182 117;198 132;215 129;225 144;203 145;234 144',T`a=@1,\quad b=@2`,(a,b)=>gcd(a,b)+T`\,\mathrm{cm}`,
    T`234=144+90,\quad144=90+54;90=54+36,\quad54=36+18;36=2\cdot18`,
    'La lunghezza deve dividere entrambi i nastri. Cerca il massimo comune divisore con le divisioni successive, fermandoti al resto zero. L’ultimo divisore dà tredici pezzi dal primo nastro e otto dal secondo.|The length must divide both ribbon lengths. Use successive divisions to find the greatest common divisor, stopping at a zero remainder. The last divisor gives thirteen pieces from the first ribbon and eight from the second.|La longitud debe dividir las dos medidas. Busca el máximo común divisor con divisiones sucesivas hasta llegar al resto cero. El último divisor da trece trozos de la primera cinta y ocho de la segunda.');
  s(3,T`Tre luci lampeggiano insieme all’istante zero, poi ogni $a,b,c$ secondi rispettivamente. Quante volte lampeggiano insieme dopo l’avvio ed entro il secondo $T$ incluso?|Three lights flash together at time zero and then every $a,b,c$ seconds respectively. How many times do they flash together after the start up to and including second $T$?|Tres luces parpadean juntas en el instante cero y luego cada $a,b,c$ segundos respectivamente. ¿Cuántas veces coinciden después del inicio y hasta el segundo $T$ incluido?`,
    '6 9 15 275;8 10 12 360;9 12 18 179;15 20 24 119;7 14 21 216;10 16 24 500;12 15 18 560',
    T`a=@1,\ b=@2,\ c=@3,\ T=@4`,(a,b,c,t)=>Math.floor(t*gcd(a,b)*gcd(a*b/gcd(a,b),c)/(a*b*c)),
    T`12=2^2\cdot3,\quad15=3\cdot5,\quad18=2\cdot3^2;2^2\cdot3^2\cdot5=180;180,\ 360,\ 540\le560<720`,
    'Il primo incontro richiede il minimo comune multiplo. Prendi ogni fattore primo con l’esponente più alto. Conta i multipli positivi fino al limite. Il quarto cade oltre il limite e lo zero è escluso.|For the first coincidence find the least common multiple. Take each prime factor to its highest power. Count the positive multiples up to the limit. The fourth is too late and zero is excluded.|Para la primera coincidencia busca el mínimo común múltiplo. Toma cada factor primo con el mayor exponente. Cuenta los múltiplos positivos hasta el límite. El cuarto queda fuera y el cero está excluido.');

  parte('razionali','Operazioni con frazioni|Operations with fractions|Operaciones con fracciones',['frazioni','operazioni']);
  s(1,'Completa l’uguaglianza con il numeratore mancante.|Complete the equality with the missing numerator.|Completa la igualdad con el numerador que falta.',
    '6 14 35;12 21 28;18 24 20;15 25 45;24 36 15;14 35 65',T`-\dfrac{@1}{@2}=\dfrac{\square}{@3}`,(a,b,c)=>-a*c/b);
  s(2,'Somma le due frazioni con segni diversi e riduci il risultato ai minimi termini.|Add the two fractions with opposite signs and give the result in lowest terms.|Suma las dos fracciones de signos distintos y reduce el resultado a su mínima expresión.',
    '7 10 11 15;5 12 3 8;13 14 9 21;4 9 7 12;11 20 5 16;7 18 13 24;11 12 7 18',
    T`-\dfrac{@1}{@2}+\dfrac{@3}{@4}`,(a,b,c,d)=>fr(c*b-d*a,b*d),
    T`36=3\cdot12=2\cdot18;-\dfrac{33}{36}+\dfrac{14}{36}=\dfrac{-33+14}{36}`,
    'Usa il minimo comune multiplo dei denominatori. Moltiplica per tre entrambi i termini della prima frazione e per due quelli della seconda. Il risultato è negativo come l’addendo di valore assoluto maggiore. Diciannove non divide trentasei.|Use the least common multiple of the denominators. Multiply both terms of the first fraction by three and those of the second by two. The result is negative like the term with greater absolute value. Nineteen does not divide thirty-six.|Usa el mínimo común múltiplo de los denominadores. Multiplica los dos términos de la primera fracción por tres y los de la segunda por dos. El resultado es negativo como el sumando de mayor valor absoluto. Diecinueve no divide a treinta y seis.');
  s(3,'Calcola la differenza e poi dividi per la frazione negativa. Riduci il risultato.|Calculate the difference and then divide by the negative fraction. Simplify the result.|Calcula la diferencia y después divide por la fracción negativa. Simplifica el resultado.',
    '3 8 5 6 11 12;7 9 1 4 5 18;13 15 3 5 4 9;7 10 7 8 21 20;4 7 2 9 11 14;1 6 5 12 7 9;5 8 7 12 5 6',
    T`\left(\dfrac{@1}{@2}-\dfrac{@3}{@4}\right):\left(-\dfrac{@5}{@6}\right)`,(a,b,c,d,e,f)=>fr((b*c-a*d)*f,b*d*e),
    T`\dfrac{15}{24}-\dfrac{14}{24}=\dfrac1{24};\dfrac1{24}\cdot\left(-\dfrac65\right)=-\dfrac{6}{120}`,
    T`Porta le frazioni ai ventiquattresimi. Dividere per una frazione non nulla equivale a moltiplicare per il suo reciproco. Moltiplicando il risultato per $-\dfrac56$ si ritrova $\dfrac1{24}$.|Write both fractions in twenty-fourths. Dividing by a nonzero fraction means multiplying by its reciprocal. Multiplying the result by $-\dfrac56$ gives $\dfrac1{24}$ again.|Escribe las fracciones en veinticuatroavos. Dividir por una fracción no nula equivale a multiplicar por su inversa. Al multiplicar el resultado por $-\dfrac56$ se recupera $\dfrac1{24}$.`);

  parte('decimal','Decimali finiti e periodici|Terminating and recurring decimals|Decimales finitos y periódicos',['decimali','frazioni']);
  s(1,'Trasforma il decimale in frazione ridotta.|Write the decimal as a fraction in lowest terms.|Convierte el decimal en fracción irreducible.',
    '245;675;1325;2395;4125;3085',a=>dec(a/1000),(a)=>fr(a,1000));
  s(2,T`Quale frazione ridotta rappresenta $x$? La barra indica il periodo.|Which fraction in lowest terms represents $x$? The bar marks the repeating block.|¿Qué fracción irreducible representa $x$? La barra indica el período.`,
    '2 3 48;0 4 27;1 5 36;4 1 54;0 7 63;3 6 81;1 2 45',
    T`x=@1{,}@2\overline{@3}`,(u,d,p)=>fr((10*u+d)*99+p,990),
    T`10x=12{,}454545\ldots;1000x=1245{,}454545\ldots;990x=1245-12=1233,\quad x=\dfrac{1233}{990}`,
    'Sposta la virgola prima all’inizio del periodo, poi di altre due cifre. Le parti decimali coincidono e si cancellano nella sottrazione. Dividi per novecentonovanta e semplifica per nove. Come controllo, il risultato è compreso fra 1,24 e 1,25.|Move the decimal point to the start of the repeating block and then two more places. The fractional parts match and cancel on subtraction. Divide by nine hundred and ninety and simplify by nine. The answer lies between 1.24 and 1.25 as expected.|Mueve la coma al inicio del período y después dos posiciones más. Las partes decimales coinciden y se anulan al restar. Divide entre novecientos noventa y simplifica por nueve. Como comprobación, el resultado queda entre 1,24 y 1,25.');
  s(3,T`Trova il minimo intero positivo $m$ per cui il prodotto ha scrittura decimale finita.|Find the smallest positive integer $m$ for which the product has a terminating decimal expansion.|Halla el menor entero positivo $m$ para que el producto tenga expresión decimal finita.`,
    '15 84;18 150;14 180;22 126;21 132;39 168;14 252',
    T`m\cdot\dfrac{@1}{@2}`,(a,b)=>{let n=b/gcd(a,b);for(const q of [2,5])while(n%q===0)n/=q;return 'm='+n},
    T`\dfrac{14}{252}=\dfrac1{18},\quad18=2\cdot3^2;3^2=9,\quad9\cdot\dfrac1{18}=\dfrac12=0{,}5`,
    'Riduci prima la frazione. In un denominatore ridotto sono ammessi solo fattori due e cinque per avere un decimale finito. Per eliminare entrambi i fattori tre serve almeno nove e il prodotto di prova conferma che basta.|First reduce the fraction. A terminating decimal allows only factors two and five in the reduced denominator. Removing both factors of three requires at least nine. The trial product confirms that nine works.|Reduce primero la fracción. Para obtener un decimal finito, el denominador reducido solo puede tener factores dos y cinco. Eliminar ambos factores tres exige al menos nueve y el producto de prueba confirma que basta.');

  parte('situazioni','Porzioni, posti e scorte|Portions, seats and supplies|Porciones, plazas y existencias',['problemi','divisibilita','frazioni']);
  s(1,T`Per portare $n$ ragazzi alla gara si usano pulmini con $p$ posti per passeggeri. Qual è il minimo numero di pulmini per un unico viaggio?|To take $n$ pupils to a competition, each minibus has $p$ passenger seats. What is the smallest number of minibuses needed for one trip?|Para llevar a $n$ estudiantes a una competición se usan minibuses de $p$ plazas para pasajeros. ¿Cuál es el número mínimo de minibuses para un solo viaje?`,
    '76 12;143 16;108 18;89 14;102 15;178 21;127 18',T`n=@1,\quad p=@2`,(n,p)=>Math.ceil(n/p),
    T`127=7\cdot18+1;7\cdot18=126<127\le144=8\cdot18`,
    'Il quoziente conta i pulmini pieni. Resta un ragazzo da trasportare, quindi serve un altro pulmino. Controlla che togliendo un mezzo i posti diventerebbero insufficienti.|The quotient counts full minibuses. One pupil is left so another minibus is needed. Check that removing one vehicle would leave too few seats.|El cociente cuenta los minibuses llenos. Queda un estudiante por llevar, así que hace falta otro minibús. Comprueba que al quitar un vehículo faltarían plazas.');
  s(2,T`Un vassoio contiene $n$ biscotti. A merenda se ne mangia una frazione $a$ del totale, poi si regala una frazione $b$ di quelli rimasti. Quanti biscotti restano?|A tray holds $n$ biscuits. A fraction $a$ of all the biscuits is eaten, then a fraction $b$ of the remaining ones is given away. How many are left?|Una bandeja contiene $n$ galletas. Se come una fracción $a$ del total y se regala una fracción $b$ de las que quedan. ¿Cuántas quedan al final?`,
    '84 2 7 1 4;72 1 3 3 8;96 3 8 2 5;135 2 9 2 7;144 5 12 3 7;160 3 10 5 8;126 2 7 4 9',
    T`n=@1,\quad a=\dfrac{@2}{@3},\quad b=\dfrac{@4}{@5}`,(n,a,b,c,d)=>n*(b-a)*(d-c)/(b*d),
    T`126\cdot\dfrac27=36,\quad126-36=90;90\cdot\dfrac49=40,\quad90-40=50`,
    'La seconda frazione si applica ai novanta biscotti avanzati. Somma i trentasei mangiati, i quaranta regalati e quelli rimasti per riottenere il totale iniziale.|Apply the second fraction to the ninety biscuits left after the snack. Add the thirty-six eaten, the forty given away and those left to recover the original total.|La segunda fracción se aplica a las noventa galletas que quedan. Suma las treinta y seis que se comieron, las cuarenta regaladas y las que quedan para recuperar el total inicial.');
  s(3,T`Si preparano kit da $3$ fogli e $2$ adesivi. Ci sono $f$ fogli e $a$ adesivi. Dopo aver formato il massimo numero di kit completi, quanti fogli e quanti adesivi restano sciolti?|Each kit needs $3$ sheets and $2$ stickers. There are $f$ sheets and $a$ stickers. After making as many complete kits as possible, how many loose sheets and stickers remain, respectively?|Cada lote lleva $3$ hojas y $2$ pegatinas. Hay $f$ hojas y $a$ pegatinas. Tras formar el máximo número de lotes completos, ¿cuántas hojas y cuántas pegatinas quedan sueltas?`,
    '65 35;76 56;120 79;98 65;132 94;74 59',T`f=@1,\quad a=@2`,(f,a)=>{const n=Math.min(Math.floor(f/3),Math.floor(a/2));return T`${f-3*n},\quad ${a-2*n}`});
}
