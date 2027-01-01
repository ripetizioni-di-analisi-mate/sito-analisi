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
  parte('basi','Segni e basi|Signs and bases|Signos y bases',['base-e-segno','esponenti-non-positivi']);
  s(1,T`Calcola le due espressioni nell’ordine indicato. Fai attenzione alla posizione del segno meno.|Evaluate the two expressions in the given order. Pay attention to the position of the minus sign.|Calcula las dos expresiones en el orden indicado. Fíjate en la posición del signo menos.`,
    '6 2;4 3;3 5;2 6;7 3;5 4;3 4',T`(-@1)^{@2},\qquad -@1^{@2}`,(a,b)=>T`${(-a)**b},\qquad ${-(a**b)}`,
    T`(-3)^4=(-3)(-3)(-3)(-3)=9\cdot9;-3^4=-(3\cdot3\cdot3\cdot3)`,
    'Nel primo caso il meno è nella base e si ripete quattro volte. Nel secondo si prende l’opposto dopo aver calcolato la potenza. I valori assoluti coincidono e i segni sono opposti.|The first base includes the minus sign, so it occurs four times. In the second expression take the opposite after evaluating the power. The absolute values match and the signs are opposite.|En el primer caso el signo menos está en la base y se repite cuatro veces. En el segundo se toma el opuesto después de calcular la potencia. Los valores absolutos coinciden y los signos son opuestos.');
  s(2,'Calcola e scrivi la somma come frazione ridotta.|Calculate the sum as a fraction in lowest terms.|Calcula la suma y exprésala como fracción irreducible.',
    '4 3 7;5 2 3;2 5 8;7 2 9;3 3 4;6 2 11',T`(-@1)^{-@2}+(-@3)^0`,(a,n,b)=>fr((-a)**n+1,(-a)**n));
  s(3,'Calcola la differenza eliminando gli esponenti negativi.|Evaluate the difference by removing negative exponents.|Calcula la diferencia eliminando los exponentes negativos.',
    '3 5 2;4 3 3;2 7 3;5 4 2;7 5 2;3 2 4;5 2 3',
    T`\left(-\dfrac{@1}{@2}\right)^{-@3}-@1^{-@3}`,(a,b,n)=>fr((-b)**n-1,a**n),
    T`\left(-\dfrac52\right)^{-3}=\left(-\dfrac25\right)^3=-\dfrac8{125};5^{-3}=\dfrac1{125};-\dfrac8{125}-\dfrac1{125}=\dfrac{-8-1}{125}`,
    'Inverti ciascuna base e usa l’esponente positivo. Il cubo della frazione negativa rimane negativo. Sottraendo un altro centoventicinquesimo devi ottenere un numero ancora più piccolo.|Invert each base and use a positive exponent. Cubing the negative fraction gives a negative value. Subtracting another one hundred and twenty-fifth must make it smaller.|Invierte cada base y usa el exponente positivo. El cubo de la fracción negativa sigue siendo negativo. Al restar otro ciento veinticincoavo debes obtener un número aún menor.');

  parte('esponenti','Prodotti, quozienti e somme|Products, quotients and sums|Productos, cocientes y sumas',['potenze','esponenti-non-positivi']);
  s(1,'Scrivi il prodotto come un’unica potenza con la stessa base delle due potenze date.|Write the product as one power with the same base as the two given powers.|Escribe el producto como una sola potencia con la misma base que las dos dadas.',
    '7 3 4;11 4 6;8 5 3;13 7 2;6 8 4;9 6 9',T`(-@1)^{@2}\cdot(-@1)^{@3}`,(a,b,c)=>T`(-${a})^{${b+c}}`);
  s(2,T`Trova l’esponente intero $n$ senza espandere i prodotti.|Find the integer exponent $n$ without expanding the products.|Halla el exponente entero $n$ sin desarrollar los productos.`,
    '7 3 4 15;3 4 5 17;5 6 2 12;2 5 8 29;11 3 3 12;8 4 3 16;6 3 5 17',
    T`\dfrac{(@1^{@2})^{@3}}{@1^{@4}}=@1^n`,(a,b,c,d)=>'n='+(b*c-d),
    T`(6^3)^5=6^{3\cdot 5}=6^{15};\dfrac{6^{15}}{6^{17}}=6^{15-17};6^{-2}\cdot6^{17}=6^{15}`,
    'Per una potenza di potenza moltiplica gli esponenti. Nel quoziente sottrai l’esponente del denominatore. La base è positiva e maggiore di uno, quindi c’è un solo esponente adatto. Il prodotto con il denominatore restituisce il numeratore.|For a power raised to a power multiply the exponents. In the quotient subtract the denominator exponent. The base is greater than one so only one exponent works. Multiplication by the denominator gives the numerator back.|En una potencia de otra potencia multiplica los exponentes. En el cociente resta el del denominador. Como la base es mayor que uno, solo sirve un exponente. Al multiplicar por el denominador se recupera el numerador.');
  s(3,'Raccogli una potenza comune al numeratore e calcola il quoziente.|Factor out a common power in the numerator and calculate the quotient.|Saca una potencia común en el numerador y calcula el cociente.',
    '3 8 10 7;7 6 7 8;2 9 12 10;5 8 10 8;11 5 6 7;6 7 9 6;4 9 11 10',
    T`\dfrac{@1^{@2}+@1^{@3}}{@1^{@4}}`,(a,n,m,d)=>fr((1+a**(m-n))*a**Math.max(0,n-d),a**Math.max(0,d-n)),
    T`4^{11}=4^9\cdot4^2,\quad4^{10}=4^9\cdot4;\dfrac{4^9(1+4^2)}{4^9\cdot4}=\dfrac{1+16}4`,
    T`Il fattore $4^9$ moltiplica tutta la somma e si può semplificare. Come controllo dividi i due addendi separatamente per il denominatore. Ottieni $\dfrac14+4$.|The factor $4^9$ multiplies the whole sum and cancels. As a check divide each term separately by the denominator to get $\dfrac14+4$.|El factor $4^9$ multiplica toda la suma y se puede simplificar. Como comprobación, divide por separado los dos sumandos entre el denominador. Obtienes $\dfrac14+4$.`);

  parte('notazione','Ordini di grandezza|Orders of magnitude|Órdenes de magnitud',['notazione','potenze']);
  const sci=(c,n=0)=>{
    while(c>=10){c/=10;n++}
    while(c<1){c*=10;n--}
    return T`${dec(c)}\cdot10^{${n}}`;
  };
  s(1,T`Scrivi in notazione scientifica con coefficiente $c$ tale che $1\le c<10$.|Use scientific notation with coefficient $c$ such that $1\le c<10$.|Escribe en notación científica con coeficiente $c$ tal que $1\le c<10$.`,
    '0.00072;630500;0.0451;58300000;0.000093;12700',T`@1`,x=>sci(x));
  s(2,'Esegui il prodotto ed esprimi il risultato in notazione scientifica.|Multiply and express the result in scientific notation.|Multiplica y expresa el resultado en notación científica.',
    '2.5 6 6 -4;4.8 -7 2 3;7.2 -4 5 -2;3.6 4 4 2;8 5 1.5 -8;1.4 -3 3 7;6.4 -5 2.5 2',
    T`(@1\cdot10^{@2})(@3\cdot10^{@4})`,(a,m,b,n)=>sci(a*b,m+n),
    T`6{,}4\cdot2{,}5=16,\quad10^{-5}\cdot10^2=10^{-3};16\cdot10^{-3}=1{,}6\cdot10\cdot10^{-3}`,
    T`Moltiplica i coefficienti e somma gli esponenti delle potenze di dieci. Sposta la virgola di un posto a sinistra aumentando l’esponente di uno. La scrittura decimale è $0{,}016$.|Multiply the coefficients and add the exponents of the powers of ten. Move the decimal point one place left and increase the exponent by one. The decimal value is $0{,}016$.|Multiplica los coeficientes y suma los exponentes de las potencias de diez. Desplaza la coma un lugar a la izquierda y aumenta el exponente en uno. El valor decimal es $0{,}016$.`);
  s(3,'Calcola la differenza e scrivila in notazione scientifica.|Calculate the difference and write it in scientific notation.|Calcula la diferencia y escríbela en notación científica.',
    '1.2 -3 8 -4;4.5 5 7 3;1.1 -6 9 -7;2.3 7 6 6;1.5 4 8.5 3;5.7 -2 9 -4;1.3 6 7 5',
    T`@1\cdot10^{@2}-@3\cdot10^{@4}`,(a,m,b,n)=>sci(a*10**(m-n)-b,n),
    T`1{,}3\cdot10^6=13\cdot10^5;13\cdot10^5-7\cdot10^5=(13-7)\cdot10^5`,
    'Usa lo stesso esponente per entrambi i termini. Ora i coefficienti contano centinaia di migliaia e si possono sottrarre. Per controllo, seicentomila più settecentomila fa un milione e trecentomila.|Use the same exponent for both terms. The coefficients now count hundreds of thousands and can be subtracted. Check that six hundred thousand plus seven hundred thousand equals one million three hundred thousand.|Usa el mismo exponente en ambos términos. Los coeficientes cuentan centenas de millar y se pueden restar. Comprueba que seiscientos mil más setecientos mil suman un millón trescientos mil.');

  parte('rapporti','Rapporti e ripartizioni|Ratios and shares|Razones y repartos',['rapporti']);
  s(1,T`Calcola il rapporto tra la prima e la seconda lunghezza in forma ridotta.|Find the ratio of the first length to the second in lowest terms.|Calcula la razón entre la primera longitud y la segunda en forma irreducible.`,
    '2.4 90;1.8 135;0.84 96;1.75 125;0.72 108;3.15 180',T`@1\,\mathrm m,\qquad @2\,\mathrm{cm}`,(m,c)=>fr(Math.round(100*m),c));
  s(2,T`Trova il valore positivo di $x$ che rende vera la proporzione.|Find the positive value of $x$ that makes the proportion true.|Halla el valor positivo de $x$ que hace verdadera la proporción.`,
    '18 24 32;27 15 10;14 21 9;16 35 28;45 12 14;15 8 6;21 14 9',T`@1:x=@2:@3`,(a,b,c)=>'x='+fr(a*c,b),
    T`21\cdot9=14x;\quad x=\dfrac{189}{14}=\dfrac{27}2;21:\dfrac{27}2=\dfrac{42}{27}=\dfrac{14}9`,
    'Il divisore cercato deve essere diverso da zero. Uguaglia il prodotto degli estremi a quello dei medi. Dividi per quattordici e semplifica. Il risultato è positivo e, sostituendolo, i rapporti coincidono.|The unknown divisor must be nonzero. Set the product of the outer terms equal to that of the inner terms. Divide by fourteen and simplify. The answer is positive and gives equal ratios on substitution.|El divisor buscado debe ser distinto de cero. Iguala el producto de los extremos al de los medios. Divide por catorce y simplifica. El resultado es positivo y al sustituirlo coinciden las razones.');
  s(3,T`Tre classi ricevono in tutto $N$ biglietti. Trova quanti ne riceve ciascuna, nell’ordine $A,B,C$, rispettando entrambi i rapporti.|Three classes receive $N$ tickets in total. Find their shares in order $A,B,C$ using both ratios.|Tres clases reciben $N$ entradas en total. Halla cuántas recibe cada una en el orden $A,B,C$ respetando ambas razones.`,
    '76 2 3 2 3;102 3 4 2 5;148 4 5 3 2;105 1 2 3 6;144 3 5 2 4;161 2 3 4 1;130 3 4 2 3',
    T`N=@1,\quad A:B=@2:@3,\quad B:C=@4:@5`,(n,a,b,c,d)=>{let unit=n/(a*c+b*c+b*d);return T`${a*c*unit},\quad ${b*c*unit},\quad ${b*d*unit}`},
    T`B:C=2:3=4:6;\quad A:B:C=3:4:6;3+4+6=13,\qquad 130:13=10;3\cdot10,\quad4\cdot10,\quad6\cdot10`,
    'Raddoppia entrambi i termini del secondo rapporto perché la quota centrale sia espressa in quattro parti anche qui. Dividi il totale in tredici parti uguali. Le tre assegnazioni sommate restituiscono centotrenta.|Double both terms of the second ratio so that the middle share also has four parts there. Split the total into thirteen equal parts. The three allocations add up to one hundred and thirty.|Duplica ambos términos de la segunda razón para que la cuota central también tenga cuatro partes. Divide el total en trece partes iguales. Las tres cantidades suman ciento treinta.');

  parte('modelli','Proporzionalità e costo fisso|Proportionality and fixed costs|Proporcionalidad y coste fijo',['proporzionalita','proporzionalita-inversa']);
  s(1,T`Una stampante produce $n$ pagine in $t$ minuti a ritmo costante. Quante pagine stampa in $s$ minuti allo stesso ritmo?|A printer produces $n$ pages in $t$ minutes at a constant rate. How many pages does it print in $s$ minutes at that rate?|Una impresora produce $n$ páginas en $t$ minutos a ritmo constante. ¿Cuántas imprime en $s$ minutos al mismo ritmo?`,
    '136 8 13;95 5 14;189 9 23;224 14 9;286 13 4;345 15 7',T`n=@1,\quad t=@2,\quad s=@3`,(n,t,s)=>n*s/t);
  s(2,T`Una corsa costa una quota fissa $f$ più un importo costante per chilometro. Per $a$ chilometri si pagano in tutto $P$ euro. Quanto si paga per $b$ chilometri?|A ride costs a fixed fee $f$ plus a constant amount per kilometre. The total for $a$ kilometres is $P$ euros. How much does a ride of $b$ kilometres cost?|Un viaje cuesta una cuota fija $f$ más un importe constante por kilómetro. Por $a$ kilómetros se pagan en total $P$ euros. ¿Cuánto cuesta recorrer $b$ kilómetros?`,
    '3 6 12 13;4 8 14 6;5 12 26 9;2 5 13 11;3.5 10 18 14;4.5 6 12 15;5 8 17 12',
    T`f=@1\,\mathrm{EUR},\quad a=@2,\ P=@3,\ b=@4`,(f,a,p,b)=>dec(f+(p-f)*b/a)+T`\,\mathrm{EUR}`,
    T`17-5=12\ \mathrm{EUR};\dfrac{12}{8}=1{,}5\ \mathrm{EUR/km};5+12\cdot1{,}5=5+18`,
    'Togli la quota fissa prima di dividere per i chilometri. Calcola la parte variabile della nuova corsa e aggiungi di nuovo la quota fissa una volta sola. Quattro chilometri in più costano sei euro in più.|Subtract the fixed fee before dividing by the distance. Calculate the variable cost for the new ride and add the fixed fee back just once. The extra four kilometres cost another six euros.|Resta la cuota fija antes de dividir entre los kilómetros. Calcula la parte variable del nuevo viaje y suma la cuota fija una sola vez. Los cuatro kilómetros adicionales cuestan seis euros más.');
  s(3,T`Per riempire una vasca vuota, $n$ rubinetti identici impiegano $t$ minuti. Dopo $h$ minuti dall’avvio ne vengono chiusi $k$. Quanti minuti servono ancora? Ogni rubinetto aperto mantiene la stessa portata e non ci sono perdite.|It takes $n$ identical taps $t$ minutes to fill an empty tank. After $h$ minutes, $k$ taps are turned off. How many more minutes are needed? Each open tap keeps the same flow rate and there are no leaks.|Para llenar un depósito vacío, $n$ grifos idénticos tardan $t$ minutos. Tras $h$ minutos se cierran $k$ grifos. ¿Cuántos minutos más hacen falta? Cada grifo abierto conserva su caudal y no hay fugas.`,
    '6 35 11 2;5 42 18 3;8 45 15 3;9 32 12 5;7 38 14 4;10 54 21 4;6 40 14 3',
    T`n=@1,\quad t=@2,\quad h=@3,\quad k=@4`,(n,t,h,k)=>dec(n*(t-h)/(n-k))+T`\,\mathrm{min}`,
    T`40-14=26,\qquad6-3=3;6\cdot26=3\cdot x;\quad x=\dfrac{156}3`,
    'Considera solo l’acqua che manca. A volume fissato il prodotto tra il numero di rubinetti e il tempo è costante. Dimezzando i rubinetti raddoppiano i ventisei minuti che sarebbero serviti con tutti i rubinetti aperti.|Consider only the water still needed. For a fixed volume the product of the number of taps and the time is constant. Halving the taps doubles the twenty-six minutes that all the taps would have needed.|Considera solo el agua que falta. Para un volumen fijo, el producto del número de grifos por el tiempo es constante. Al reducir los grifos a la mitad se duplican los veintiséis minutos que harían falta con todos abiertos.');

  parte('quote','Percentuali e base di confronto|Percentages and reference amounts|Porcentajes y base de comparación',['percentuali']);
  s(1,T`Su $N$ posti a teatro, $v$ sono vuoti. Qual è la percentuale dei posti occupati?|A theatre has $N$ seats and $v$ are empty. What percentage of seats is occupied?|Un teatro tiene $N$ butacas y $v$ están vacías. ¿Qué porcentaje está ocupado?`,
    '240 54;320 72;160 52;400 78;350 112;520 156',T`N=@1,\quad v=@2`,(n,v)=>dec((n-v)*100/n)+T`\%`);
  s(2,T`La quota di studenti che arriva in bici passa da $a$ a $b$. Trova la variazione in punti percentuali e poi la variazione percentuale rispetto alla quota iniziale. Mantieni i segni.|The share of pupils cycling to school changes from $a$ to $b$. Find the change in percentage points, then the percentage change relative to the original share. Keep the signs.|La proporción de estudiantes que llegan en bici pasa de $a$ a $b$. Calcula la variación en puntos porcentuales y luego la variación porcentual respecto a la cuota inicial. Conserva los signos.`,
    '32 48;45 36;20 27;64 56;75 57;16 26;24 30',
    T`a=@1\%,\qquad b=@2\%`,(a,b)=>{const s=b>a?'+':'';return T`${s}${b-a},\qquad ${s}${dec(100*(b-a)/a)}\%`},
    T`30-24=6;\dfrac{6}{24}=\dfrac14,\quad \dfrac14\cdot100=25`,
    T`La sottrazione dà i punti percentuali. Per la variazione relativa usa come base la prima quota. Aumentando il $24\%$ di un quarto del suo valore si ritrova il $30\%$.|Subtraction gives percentage points. For relative change use the original share as the base. Increasing $24\%$ by a quarter of its value gives $30\%$ again.|La resta da los puntos porcentuales. Para la variación relativa usa como base la primera cuota. Al aumentar el $24\%$ en un cuarto de su valor se recupera el $30\%$.`);
  s(3,T`In due gruppi distinti di $n$ e $m$ studenti, rispettivamente, le percentuali di iscritti al laboratorio sono $p$ e $q$. Nessuno appartiene a entrambi. Trova la percentuale sui due gruppi riuniti.|Two groups of $n$ and $m$ pupils have workshop enrolment rates $p$ and $q$ respectively. No pupil belongs to both. Find the percentage for the groups combined.|En dos grupos de $n$ y $m$ alumnos, los porcentajes de inscritos en el taller son $p$ y $q$ respectivamente. Nadie pertenece a ambos. Halla el porcentaje para el conjunto de los dos grupos.`,
    '20 30 55 80;40 60 65 45;25 75 84 52;50 30 42 70;80 20 35 85;60 40 75 30;30 50 60 28',
    T`n=@1,\quad m=@2,\quad p=@3\%,\quad q=@4\%`,(n,m,p,q)=>dec((n*p+m*q)/(n+m))+T`\%`,
    T`30\cdot\dfrac{60}{100}=18,\quad 50\cdot\dfrac{28}{100}=14;\dfrac{18+14}{30+50}=\dfrac{32}{80}=\dfrac25`,
    'Calcola quanti iscritti ci sono in ciascun gruppo. Somma gli iscritti e dividili per il totale degli studenti. La quota è compresa fra le due date ed è più vicina a quella del gruppo più numeroso.|Count the enrolled pupils in each group. Add the counts and divide by the total number of pupils. The result is between the two rates and closer to that of the larger group.|Calcula los inscritos de cada grupo. Suma las cantidades y divide entre el total de alumnos. La proporción queda entre las dos tasas y más cerca de la del grupo mayor.');

  parte('variazioni','Aumenti, sconti e prezzo di partenza|Increases, discounts and original price|Aumentos, descuentos y precio de partida',['variazioni-successive','percentuali']);
  s(1,T`Un casco costa $P$ euro. A quanto ammonta il risparmio in euro se lo sconto è $s$?|A helmet costs $P$ euros. How many euros do you save with discount $s$?|Un casco cuesta $P$ euros. ¿Cuántos euros ahorras con un descuento $s$?`,
    '78 15;96 35;125 12;145 18;65 32;102 25',T`P=@1,\quad s=@2\%`,(p,s)=>dec(p*s/100)+T`\,\mathrm{EUR}`);
  s(2,T`Il prezzo di uno zaino aumenta della percentuale $a$ e poi diminuisce della percentuale $b$ calcolata sul nuovo prezzo. Trova la variazione percentuale finale con segno rispetto al prezzo iniziale.|The price of a backpack rises by $a$ and then falls by $b$ of the new price. Find the signed overall percentage change from the original price.|El precio de una mochila sube un porcentaje $a$ y después baja un porcentaje $b$ sobre el nuevo precio. Halla la variación porcentual total con signo respecto al precio inicial.`,
    '20 15;15 20;25 20;40 25;12 12;18 30;30 20',T`a=@1\%,\quad b=@2\%`,
    (a,b)=>{let v=(100+a)*(100-b)-10000;return (v>0?'+':'')+dec(v/100)+T`\%`},
    T`1+\dfrac{30}{100}=1{,}3,\quad1-\dfrac{20}{100}=0{,}8;1{,}3\cdot0{,}8=1{,}04,\quad1{,}04-1=0{,}04`,
    'Moltiplica i due fattori perché lo sconto si applica al prezzo aumentato. Sottrai uno dal fattore totale. Per controllo, partendo da cento euro si passa a centotrenta e si tolgono poi ventisei euro.|Multiply the two factors because the discount applies to the increased price. Subtract one from the combined factor. As a check, starting at one hundred euros gives one hundred and thirty, then twenty-six euros are taken off.|Multiplica los factores porque el descuento se aplica al precio aumentado. Resta uno al factor total. Como comprobación, al partir de cien euros se llega a ciento treinta y después se restan veintiséis euros.');
  s(3,T`Dopo due sconti successivi $s$ e $t$ una giacca costa $F$ euro. Trova il prezzo iniziale in euro. Il secondo sconto si applica al prezzo già ridotto.|After two successive discounts $s$ and $t$ a jacket costs $F$ euros. Find the original price in euros. The second discount applies to the reduced price.|Tras dos descuentos sucesivos $s$ y $t$ una chaqueta cuesta $F$ euros. Halla el precio inicial en euros. El segundo descuento se aplica al precio ya rebajado.`,
    '20 15 102;10 25 81;30 20 112;15 10 68.85;25 12 105.6;5 20 91.2;20 10 93.6',
    T`s=@1\%,\quad t=@2\%,\quad F=@3`,(s,t,f)=>dec(10000*f/((100-s)*(100-t)))+T`\,\mathrm{EUR}`,
    T`1-0{,}20=0{,}80,\quad1-0{,}10=0{,}90;93{,}60:0{,}90=104;\quad104:0{,}80=130`,
    T`Torna indietro dividendo prima per il secondo fattore e poi per il primo. Sono entrambi positivi. Il controllo in avanti è $130\cdot0{,}8\cdot0{,}9=93{,}60$.|Work backwards by dividing first by the second factor and then by the first. Both are positive. The forward check gives $130\cdot0{,}8\cdot0{,}9=93{,}60$.|Retrocede dividiendo primero por el segundo factor y luego por el primero. Ambos son positivos. La comprobación directa da $130\cdot0{,}8\cdot0{,}9=93{,}60$.`);

  parte('disegni','Scale e conversioni|Scale drawings and conversions|Escalas y conversiones',['scale','rapporti']);
  s(1,T`Su una carta in scala $1:k$ un sentiero misura $d$ centimetri. Trova la lunghezza reale in chilometri.|On a map at scale $1:k$ a path measures $d$ centimetres. Find its actual length in kilometres.|En un mapa a escala $1:k$ un sendero mide $d$ centímetros. Halla su longitud real en kilómetros.`,
    '25000 7.6;40000 3.2;75000 6.8;20000 8.5;50000 9.4;80000 6.25',T`k=@1,\qquad d=@2`,(k,d)=>dec(k*d/100000)+T`\,\mathrm{km}`);
  s(2,T`Una pista di lunghezza reale $D$ metri misura $c$ centimetri sulla pianta. Trova la scala nella forma $1:k$.|A track of actual length $D$ metres measures $c$ centimetres on the plan. Find the scale in the form $1:k$.|Una pista de longitud real $D$ metros mide $c$ centímetros en el plano. Halla la escala en la forma $1:k$.`,
    '84 7;182 6.5;75 3;240 9.6;360 8;175 5;156 12',T`D=@1,\qquad c=@2`,(d,c)=>'1:'+dec(d*100/c),
    T`156\,\mathrm m=15600\,\mathrm{cm};12:15600=(12:12):(15600:12)`,
    'Scrivi entrambe le misure in centimetri. Dividi i due termini del rapporto per dodici. Ogni centimetro sulla pianta corrisponde a tredici metri reali, quindi dodici centimetri rappresentano centocinquantasei metri.|Express both lengths in centimetres. Divide both terms of the ratio by twelve. Each centimetre on the plan represents thirteen metres, so twelve centimetres represent one hundred and fifty-six metres.|Expresa las dos longitudes en centímetros. Divide los términos de la razón por doce. Cada centímetro del plano corresponde a trece metros reales, así que doce centímetros representan ciento cincuenta y seis metros.');
  s(3,T`Un cortile rettangolare misura $a$ per $b$ centimetri su una pianta in scala $1:k$. Una parte di area reale $S$ in metri quadrati è coperta. Quanti metri quadrati restano scoperti?|A rectangular yard measures $a$ by $b$ centimetres on a plan at scale $1:k$. A portion of actual area $S$ square metres is covered. How many square metres are uncovered?|Un patio rectangular mide $a$ por $b$ centímetros en un plano a escala $1:k$. Hay una parte cubierta de área real $S$ en metros cuadrados. ¿Cuántos metros cuadrados quedan al descubierto?`,
    '6 8 150 15;3.5 5 400 48;8 12 125 35;4 9 250 64;5 6 300 120;4.5 7 200 30;6 9 200 54',
    T`a=@1,\quad b=@2,\quad k=@3,\quad S=@4`,(a,b,k,S)=>dec(a*b*(k/100)**2-S)+T`\,\mathrm{m}^2`,
    T`6\cdot200=1200\,\mathrm{cm}=12\,\mathrm m;9\cdot200=1800\,\mathrm{cm}=18\,\mathrm m;12\cdot18=216,\qquad216-54=162`,
    T`Applica la scala a entrambi i lati e converti in metri prima di moltiplicare. Sottrai l’area coperta. Controlla che l’area totale sia anche $6\cdot9\cdot2^2$ metri quadrati, perché ogni centimetro rappresenta due metri.|Scale both sides and convert to metres before multiplying. Subtract the covered area. Check that the total is also $6\cdot9\cdot2^2$ square metres because each centimetre represents two metres.|Aplica la escala a los dos lados y convierte a metros antes de multiplicar. Resta el área cubierta. Comprueba que el área total también es $6\cdot9\cdot2^2$ metros cuadrados porque cada centímetro representa dos metros.`);
}
