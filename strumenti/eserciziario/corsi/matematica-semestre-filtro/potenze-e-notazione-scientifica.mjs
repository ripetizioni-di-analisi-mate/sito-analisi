import {laboratorio} from '../../laboratorio.mjs'
const t=String.raw
const p=(a,n)=>a+'^{'+n+'}'
const pow=n=>p(10,n)

export default b=>{
 const {parte,serie:s,frazione:f,dec}=laboratorio(b)
 const sc=(a,n)=>dec(a)+t`\cdot `+pow(n)
 const norm=(a,n)=>{
  while(a>=10){a/=10;n++}
  while(a<1){a*=10;n--}
  return sc(a,n)
 }
 parte('segni','Base, segno e reciproco|Base, sign and reciprocal|Base, signo y recíproco|Basis, Vorzeichen und Kehrwert',['potenze','esponente-negativo'])
 s(1,'Calcola la potenza con base negativa.|Evaluate the power with a negative base.|Calcula la potencia de base negativa.|Berechne die Potenz mit negativer Basis.',
  i=>{const a=2+i,n=2+i%2
   return [p('(-'+a+')',n),String((-a)**n),Array(n).fill('(-'+a+')').join('\\cdot ')]},
  'La base comprende il segno meno. Con un numero pari di fattori negativi il prodotto è positivo, con un numero dispari è negativo.|The minus sign is part of the base. An even number of negative factors gives a positive product and an odd number gives a negative one.|El signo menos forma parte de la base. Un número par de factores negativos da un producto positivo y uno impar da un producto negativo.|Das Minuszeichen gehört zur Basis. Eine gerade Anzahl negativer Faktoren ergibt ein positives Produkt, eine ungerade Anzahl ein negatives.')
 s(2,'Scrivi come frazione ridotta.|Write in lowest terms.|Escribe como fracción irreducible.|Schreibe als vollständig gekürzten Bruch.',
  i=>{const a=2+i,n=2+i%3;return [p('(-'+a+')',-n),f(1,(-a)**n)]})
 s(3,'Calcola la differenza, distinguendo il segno della base da quello esterno.|Evaluate the difference, distinguishing the sign of the base from an external minus sign.|Calcula la diferencia distinguiendo el signo de la base del signo exterior.|Berechne die Differenz und unterscheide das Vorzeichen der Basis vom vorangestellten Minuszeichen.',
  i=>{const a=i+2,n=2+2*(i%2)
   return [t`${p('(-'+a+')',-n)}-\left(-${p(a,-n)}\right)`,f(2,a**n),t`\frac{1}{${p(a,n)}}+\frac{1}{${p(a,n)}}`,t`\frac{2}{${a**n}}`]},
  'La prima potenza è positiva perché l’esponente è pari. Il secondo termine è negativo perché il meno è esterno alla potenza. Sottraendo questo termine si sommano due reciproci uguali.|The first power is positive because the exponent is even. The second term is negative because the minus sign is outside the power. Subtracting it adds two equal reciprocals.|La primera potencia es positiva porque el exponente es par. El segundo término es negativo porque el signo menos está fuera de la potencia. Al restarlo se suman dos recíprocos iguales.|Die erste Potenz ist wegen des geraden Exponenten positiv. Der zweite Term ist negativ, weil das Minuszeichen vor der Potenz steht. Beim Subtrahieren werden zwei gleiche Kehrwerte addiert.')

 parte('proprieta','Riduzione a una base comune|Reducing to a common base|Reducción a una base común|Umformen auf eine gemeinsame Basis',['proprieta','basi-diverse'])
 s(1,'Riduci il prodotto a una sola potenza di due.|Write the product as a single power of two.|Reduce el producto a una sola potencia de dos.|Schreibe das Produkt als eine einzige Zweierpotenz.',
   i=>{const a=3+i,n=1+2*i
    return [t`${p(2,a)}\cdot ${p(2,-n)}`,p(2,a-n),p(2,a+'+(-'+n+')')]},
   'Le basi sono uguali. Si sommano gli esponenti con il loro segno, anche quando il risultato è nullo o negativo.|The bases are the same. Add the signed exponents, even when the result is zero or negative.|Las bases son iguales. Se suman los exponentes con su signo, incluso si el resultado es cero o negativo.|Die Basen sind gleich. Addiere die Exponenten mit ihren Vorzeichen, auch wenn das Ergebnis null oder negativ ist.')
 s(2,'Scrivi il quoziente come potenza di tre.|Write the quotient as a power of three.|Escribe el cociente como potencia de tres.|Schreibe den Quotienten als Dreierpotenz.',
   i=>{const a=i+1,c=3+i%3
    return [t`\frac{${p(9,a)}}{${p(3,-c)}}`,p(3,2*a+c)]})
 s(3,'Esprimi il risultato come potenza di due.|Express the result as a power of two.|Expresa el resultado como potencia de dos.|Schreibe das Ergebnis als Zweierpotenz.',
   i=>{const a=2+i,c=i+1,h=2+i%4
    return [t`\frac{(${p(4,-a)})^2\cdot ${p(8,c)}}{${p(2,-h)}}`,p(2,-4*a+3*c+h),t`\frac{${p(2,-4*a)}\cdot ${p(2,3*c)}}{${p(2,-h)}}`,p(2,-4*a+'+'+3*c+'-(-'+h+')')]},
   'Quattro è il quadrato di due e otto è il cubo di due. Nella potenza di potenza si moltiplicano gli esponenti. Nel quoziente si sottrae l’esponente del denominatore, che qui è negativo.|Four is two squared and eight is two cubed. Multiply the exponents for a power raised to a power. In the quotient subtract the denominator exponent, which is negative here.|Cuatro es dos al cuadrado y ocho es dos al cubo. Al elevar una potencia a otra se multiplican los exponentes. En el cociente se resta el exponente del denominador, que aquí es negativo.|Vier ist das Quadrat und acht die dritte Potenz von zwei. Bei einer Potenz einer Potenz werden die Exponenten multipliziert. Beim Teilen wird der hier negative Exponent des Nenners subtrahiert.')

 parte('normalizzare','Scala e normalizzazione|Scale and normalisation|Escala y normalización|Größenordnung und Normierung',['scientifica','confronto-scientifico','somma-scala-comune'])
 s(1,'Scrivi il numero in notazione scientifica normalizzata.|Write in normalised scientific notation.|Escribe en notación científica normalizada.|Schreibe in normierter wissenschaftlicher Schreibweise.',
   i=>{const a=12+9*i,h=3+i%4
    return [dec(a/10**h),sc(a/10,1-h),sc(a,-h),t`${dec(a/10)}\cdot 10\cdot ${pow(-h)}`]},
   'Si porta la prima cifra diversa da zero a sinistra della virgola. Poiché il numero iniziale è minore di uno, l’esponente finale è negativo.|Move the decimal point just after the first nonzero digit. The original number is below one, so the final exponent is negative.|Se coloca la coma tras la primera cifra distinta de cero. Como el número inicial es menor que uno, el exponente final es negativo.|Setze das Komma hinter die erste von null verschiedene Ziffer. Da die Ausgangszahl kleiner als eins ist, ist der endgültige Exponent negativ.')
 s(2,'Confronta i due numeri sulla stessa scala.|Compare the two numbers on a common scale.|Compara los dos números en la misma escala.|Vergleiche die Zahlen auf derselben Skala.',
   i=>{const a=2+i%7,c=10*a+(-1)**i*(1+i),n=i-5
    return [t`${sc(a,n)}\quad ?\quad ${sc(c,n-1)}`,sc(a,n)+(10*a>c?'>':'<')+sc(c,n-1)]})
 s(3,'Calcola la differenza e normalizzala.|Subtract and normalise the result.|Calcula la diferencia y normalízala.|Berechne die Differenz und normiere sie.',
   i=>{const a=1+i%4,c=8-i%6,n=i-7
    return [sc(a,n)+'-'+sc(c,n-1),norm(a*10-c,n-1),sc(10*a,n-1)+'-'+sc(c,n-1),t`(${a*10}-${c})\cdot ${pow(n-1)}`]},
   'Per ridurre di uno l’esponente del primo termine si moltiplica il coefficiente per dieci. Le potenze di dieci ora coincidono, quindi si sottraggono i coefficienti.|Multiply the first coefficient by ten to lower its exponent by one. The powers of ten now match, so subtract the coefficients.|Para disminuir en uno el primer exponente se multiplica el coeficiente por diez. Las potencias de diez ya coinciden y se restan los coeficientes.|Multipliziere den ersten Koeffizienten mit zehn, um den Exponenten um eins zu verringern. Da die Zehnerpotenzen nun gleich sind, werden die Koeffizienten subtrahiert.')

 parte('prodotti','Prodotti e rapporti fra scale|Products and ratios across scales|Productos y razones entre escalas|Produkte und Quotienten über mehrere Skalen',['operazioni','esponente-del-prodotto'])
 s(1,'Normalizza il prodotto.|Normalise the product.|Normaliza el producto.|Normiere das Produkt.',
   i=>{const a=3+i%6,c=4+i%4,n=2+i,h=4+i%3
    return [t`(${sc(a,n)})(${sc(c,-h)})`,norm(a*c,n-h),t`(${a}\cdot ${c})\cdot ${pow(n+'-'+h)}`,sc(a*c,n-h)]},
   'Si moltiplicano i coefficienti e si sommano gli esponenti. Se il prodotto dei coefficienti raggiunge dieci, lo si divide per dieci e si aumenta di uno l’esponente.|Multiply coefficients and add exponents. If the coefficient product reaches ten, divide it by ten and increase the exponent by one.|Se multiplican los coeficientes y se suman los exponentes. Si el producto de los coeficientes alcanza diez, se divide entre diez y se aumenta el exponente en uno.|Multipliziere die Koeffizienten und addiere die Exponenten. Erreicht das Produkt der Koeffizienten zehn, teile es durch zehn und erhöhe den Exponenten um eins.')
 s(2,'Calcola il quoziente in notazione scientifica.|Evaluate the quotient in scientific notation.|Calcula el cociente en notación científica.|Gib den Quotienten in wissenschaftlicher Schreibweise an.',
   i=>{const a=1+i%6,c=[2,4,5,8][i%4],n=3+i,h=1+i%3
    return [t`\frac{${sc(a,-n)}}{${sc(c,-h)}}`,norm(a/c,h-n)]})
 s(3,t`Un sensore raccoglie $N$ dati in un intervallo $t$. Calcola il tasso medio in $\mathrm{s}^{-1}$, in notazione scientifica.|A sensor collects $N$ readings in time $t$. Find the average rate in $\mathrm{s}^{-1}$ in scientific notation.|Un sensor registra $N$ datos en un tiempo $t$. Halla la tasa media en $\mathrm{s}^{-1}$ en notación científica.|Ein Sensor erfasst $N$ Werte in der Zeit $t$. Berechne die mittlere Rate in $\mathrm{s}^{-1}$ in wissenschaftlicher Schreibweise.`,
   i=>{const a=1+i%5,c=[4,5,8][i%3],n=3+i%4,h=1+Math.floor(i/3)
    return [t`N=${sc(a,n)},\quad t=${sc(c,-h)}\,\mathrm{ms}`,t`r=${norm(a/c,n+h+3)}\,\mathrm{s}^{-1}`,t`t=${sc(c,-h-3)}\,\mathrm{s}`,t`r=\frac{${a}}{${c}}\cdot ${pow(n+'-(-'+(h+3)+')')}\,\mathrm{s}^{-1}`]},
   'Per passare dai millisecondi ai secondi si diminuisce l’esponente di tre. Il tempo è al denominatore, quindi l’esponente negativo va sottratto.|Subtract three from the time exponent to convert milliseconds to seconds. Time is in the denominator, so subtract its negative exponent.|Para pasar de milisegundos a segundos se reduce el exponente en tres. El tiempo está en el denominador, de modo que se resta su exponente negativo.|Beim Umrechnen von Millisekunden in Sekunden verringert sich der Exponent um drei. Die Zeit steht im Nenner, daher wird ihr negativer Exponent subtrahiert.')

 parte('radici','Radici e potenze razionali|Roots and rational powers|Raíces y potencias racionales|Wurzeln und rationale Potenzen',['radici','radici-e-potenze-frazionarie','radice-prodotto','esponente-della-radice'])
 s(1,'Trova la radice quadrata principale.|Find the principal square root.|Halla la raíz cuadrada principal.|Berechne die nichtnegative Quadratwurzel.',
   i=>{const n=4+i
     return [t`\sqrt{(-${n})^2}`,String(n),t`\sqrt{${n*n}}=\lvert-${n}\rvert`]},
   'La radice quadrata di un quadrato è il valore assoluto della base. Il risultato è quindi positivo anche se la base è negativa.|The square root of a square is the absolute value of the base. The result is therefore positive even though the base is negative.|La raíz cuadrada de un cuadrado es el valor absoluto de la base. El resultado es positivo aunque la base sea negativa.|Die Quadratwurzel eines Quadrats ist der Betrag der Basis. Das Ergebnis ist daher trotz negativer Basis positiv.')
 s(2,'Riduci la potenza a una frazione.|Write the power as a fraction.|Expresa la potencia como fracción.|Schreibe die Potenz als Bruch.',
   i=>{const n=2+i;return [t`${n**3}^{-\frac{2}{3}}`,f(1,n*n)]})
 s(3,'Estrai la radice e scrivi il risultato in notazione scientifica.|Take the root and express the result in scientific notation.|Extrae la raíz y escribe el resultado en notación científica.|Ziehe die Wurzel und gib das Ergebnis in wissenschaftlicher Schreibweise an.',
   i=>{const n=4+i%6,k=1+i
    return [t`\sqrt{${sc(n*n/10,-2*k+1)}}`,sc(n,-k),t`\sqrt{${sc(n*n,-2*k)}}`,t`\sqrt{${n*n}}\cdot ${pow(f(-2*k,2))}`]},
   'Si rende pari l’esponente abbassandolo di uno e moltiplicando per dieci il coefficiente. Si estrae la radice del coefficiente e si dimezza l’esponente.|Lower the exponent by one to make it even and multiply the coefficient by ten. Take the square root of the coefficient and halve the exponent.|Se disminuye el exponente en uno para hacerlo par y se multiplica el coeficiente por diez. Se extrae la raíz cuadrada del coeficiente y se divide el exponente entre dos.|Verringere den Exponenten um eins, damit er gerade wird, und multipliziere den Koeffizienten mit zehn. Ziehe die Quadratwurzel des Koeffizienten und halbiere den Exponenten.')

 parte('stima','Stime e ordini di grandezza|Estimates and orders of magnitude|Estimaciones y órdenes de magnitud|Abschätzungen und Größenordnungen',['stime','ordini-di-grandezza'])
 s(1,'Trova la potenza di dieci più vicina in senso moltiplicativo.|Find the nearest power of ten on a multiplicative scale.|Halla la potencia de diez más próxima en sentido multiplicativo.|Bestimme die im multiplikativen Sinn nächstgelegene Zehnerpotenz.',
   i=>{const a=[1.7,3.8,2.1,8.4,3.1,3.2,2.8,6.6,4.5][i],n=i-5
    return [sc(a,n),pow(n+Number(a*a>10)),t`${dec(a)}^2=${dec(a*a)}${a*a>10?'>':'<'}10`]},
   t`Il coefficiente si confronta con $\sqrt{10}$. Poiché è positivo, si può confrontare il suo quadrato con dieci. Se il quadrato supera dieci, è più vicina la potenza successiva.|Compare the coefficient with $\sqrt{10}$. It is positive, so compare its square with ten. If the square exceeds ten, the next power is closer.|Se compara el coeficiente con $\sqrt{10}$. Como es positivo, se puede comparar su cuadrado con diez. Si lo supera, la potencia siguiente está más cerca.|Vergleiche den Koeffizienten mit $\sqrt{10}$. Da er positiv ist, kann man sein Quadrat mit zehn vergleichen. Ist das Quadrat größer als zehn, liegt die nächste Potenz näher.`)
 s(2,'Individua i due interi consecutivi fra cui si trova la radice.|Find the consecutive integers between which the root lies.|Halla los dos enteros consecutivos entre los que se encuentra la raíz.|Bestimme die beiden aufeinanderfolgenden ganzen Zahlen, zwischen denen die Wurzel liegt.',
   i=>{const n=4+i,x=n*n+2+i
    return [t`\sqrt{${x}}`,t`${n}<\sqrt{${x}}<${n+1}`]})
 s(3,t`Dati due intervalli indipendenti, trova gli estremi esatti del rapporto $\dfrac{x}{y}$.|Given two independent intervals, find the exact bounds of the ratio $\dfrac{x}{y}$.|Dados dos intervalos independientes, halla los extremos exactos del cociente $\dfrac{x}{y}$.|Bestimme für zwei unabhängige Intervalle die genauen Grenzen des Quotienten $\dfrac{x}{y}$.`,
   i=>{const a=5+i,c=2+i%4
    return [t`${a}\le x\le ${a+3},\quad ${c}\le y\le ${c+2}`,t`${f(a,c+2)}\le \frac{x}{y}\le ${f(a+3,c)}`,t`r_{\min}=\frac{x_{\min}}{y_{\max}}=\frac{${a}}{${c+2}}`,t`r_{\max}=\frac{x_{\max}}{y_{\min}}=\frac{${a+3}}{${c}}`]},
   'Le due variabili sono positive. Il rapporto cresce con il numeratore e diminuisce con il denominatore. L’indipendenza permette di scegliere gli estremi opposti contemporaneamente.|Both variables are positive. The ratio increases with the numerator and decreases with the denominator. Independence lets us choose opposite endpoints simultaneously.|Las dos variables son positivas. La razón crece con el numerador y disminuye con el denominador. La independencia permite elegir extremos opuestos a la vez.|Beide Größen sind positiv. Der Quotient wächst mit dem Zähler und fällt mit dem Nenner. Wegen der Unabhängigkeit können entgegengesetzte Randwerte gleichzeitig gewählt werden.')

 parte('precisione','Cifre significative e arrotondamento|Significant figures and rounding|Cifras significativas y redondeo|Signifikante Stellen und Runden',['cifre-significative','arrotondamenti'])
 const fixed=(x,n)=>x.toFixed(n).replace('.','{,}')
 s(1,'Quante cifre significative ha la misura?|How many significant figures does the measurement have?|¿Cuántas cifras significativas tiene la medida?|Wie viele signifikante Stellen hat der Messwert?',
   i=>{const k=i%3+1,a=10+i,n=3+i%2
    return ['0{,}'+'0'.repeat(n-2)+a+'0'.repeat(k)+t`\,\mathrm{m}`,'N='+String(k+2),fixed(a/10,k+1)+t`\cdot `+pow(1-n)+t`\,\mathrm{m}`]},
   'Gli zeri prima della prima cifra non nulla fissano la scala. Gli zeri finali dopo la virgola indicano invece la precisione dichiarata e si contano.|Leading zeros set the scale. Trailing zeros after the decimal point indicate the stated precision and count as significant.|Los ceros iniciales fijan la escala. Los ceros finales después de la coma indican la precisión declarada y se cuentan.|Führende Nullen bestimmen die Skala. Endnullen nach dem Komma geben die ausgewiesene Genauigkeit an und zählen mit.')
 s(2,'Somma le lunghezze e arrotonda alla posizione meno precisa dei dati. A metà scegli il valore superiore.|Add the lengths and round to the least precise decimal place in the data. Round ties upwards.|Suma las longitudes y redondea a la posición menos precisa de los datos. En caso de empate, redondea hacia arriba.|Addiere die Längen und runde auf die gröbste angegebene Dezimalstelle. Runde bei Gleichstand auf.',
   i=>{const a=128+i*7,b=21+i
    return [t`${fixed(a/100,2)}\,\mathrm{cm}+${fixed(b/10,1)}\,\mathrm{cm}`,fixed(Math.floor((a+b*10+5)/10)/10,1)+t`\,\mathrm{cm}`]})
 s(3,'Calcola la massa dal volume $V$ e dalla densità $d$. Nel prodotto mantieni le cifre significative giustificate dai dati. A metà arrotonda per eccesso.|Find mass from volume $V$ and density $d$. Keep the significant figures justified by the data in the product. Round ties upwards.|Calcula la masa a partir del volumen $V$ y la densidad $d$. Conserva en el producto las cifras significativas justificadas por los datos. En caso de empate redondea hacia arriba.|Berechne aus Volumen $V$ und Dichte $d$ die Masse. Gib das Produkt mit den durch die Messwerte begründeten signifikanten Stellen an. Runde bei Gleichstand auf.',
   i=>{const v=13+i,d=115+7*i
    return [t`V=${fixed(v/10,1)}\,\mathrm{mL},\quad d=${fixed(d/100,2)}\,\mathrm{g/mL}`,t`m\simeq ${fixed(Math.floor((v*d+50)/100)/10,1)}\,\mathrm{g}`,t`m=dV`,t`m=${fixed(d/100,2)}\cdot ${fixed(v/10,1)}\,\mathrm{g}=${fixed(v*d/1000,3)}\,\mathrm{g}`]},
   'Il volume ha due cifre significative e la densità ne ha tre. Si calcola tutto il prodotto prima di arrotondare alle due cifre significative consentite dal volume.|The volume has two significant figures and the density has three. Evaluate the full product before rounding to the two significant figures allowed by the volume.|El volumen tiene dos cifras significativas y la densidad tres. Se calcula todo el producto antes de redondear a las dos cifras significativas permitidas por el volumen.|Das Volumen hat zwei signifikante Stellen und die Dichte drei. Berechne zuerst das vollständige Produkt und runde dann auf die durch das Volumen vorgegebenen zwei signifikanten Stellen.')
}
