// Potenze e radici. I confronti sono effettuati prima di estrarre le radici.
export default function ({parte,gruppo,es,guida}) {
  const T=String.raw
  const sei=(liv,f)=>[2,3,4,5,6,7].forEach((a,i)=>es(liv,...f(a,[3,5,2,6,7,4][i],i)))
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a)
  function q(a,b) {
    const d=gcd(a,b)
    return b===d?String(a/d):T`${a<0?'-':''}\frac{${Math.abs(a)/d}}{${b/d}}`
  }
  const pow=(x,n)=>n===1?x:T`${x}^{${n}}`
  const root=n=>T`\sqrt{${n}}`
  const calc='Calcolare.|Evaluate each expression.|Calcular.'
  const riduci='Semplificare.|Simplify each expression.|Simplificar.'
  const dominio='Determinare il dominio reale.|Find the real domain.|Determinar el dominio real.'
  const rad=[2,3,5,6,7,10]

  parte('intere','Segni, reciproci e potenze intere|Signs, reciprocals and integer powers|Signos, recíprocos y potencias enteras',['potenze-a-esponente-intero'])
  guida(calc,[T`(-3)^{-2}-(-3^{-2})`,T`(-3)^{-2}=\frac1{(-3)^2}=\frac19`,T`-3^{-2}=-\frac1{3^2}=-\frac19`,T`\frac19-\left(-\frac19\right)=\frac29`],
    'Nel primo termine anche il segno appartiene alla base. Nel secondo la potenza si calcola prima di applicare il segno meno. Si sottrae dunque un numero negativo.|The sign belongs to the base in the first term. In the second term we evaluate the power before applying the minus sign. We are therefore subtracting a negative number.|En el primer término el signo forma parte de la base. En el segundo se calcula la potencia antes de aplicar el signo menos. Por tanto se resta un número negativo.')
  guida(calc,[T`\left(-\frac34\right)^{-3}+\left(\frac23\right)^0`,T`=\left(-\frac43\right)^3+1`,T`=-\frac{64}{27}+\frac{27}{27}`,T`=-\frac{37}{27}`],
    'L’esponente negativo richiede di invertire la frazione. La potenza dispari conserva il segno della base. La seconda base è diversa da zero, quindi la sua potenza di esponente zero vale uno.|The negative exponent calls for the reciprocal. The odd power preserves the sign of the base. The second base is nonzero, so its zeroth power is one.|El exponente negativo exige invertir la fracción. La potencia impar conserva el signo de la base. La segunda base es distinta de cero, por lo que su potencia de exponente cero vale uno.')
  gruppo(calc)
  sei(1,(a,b)=>[T`(-${a})^${b}-${a}^${b}`,(-a)**b-a**b])
  sei(1,(a,b)=>[T`(-${a})^0+(-1)^${b}-${b}^{-2}`,q((1+(-1)**b)*b*b-1,b*b)])
  sei(2,(a,b,i)=>[T`\left(-\frac{${a}}{${b}}\right)^{-${2+i%3}}`,q((-b)**(2+i%3),a**(2+i%3))])
  sei(3,(a,b)=>[T`\frac{${a}^{-2}-${b}^{-2}}{${a}^{-1}+${b}^{-1}}`,q(b-a,a*b)])

  parte('proprieta','Prodotti, quozienti e potenze di potenze|Products, quotients and powers of powers|Productos, cocientes y potencias de potencias',['proprieta-delle-potenze'])
  guida(riduci,[T`\frac{12^4}{6^2\cdot 2^6}`,T`=\frac{6^4\cdot 2^4}{6^2\cdot2^6}`,T`=6^{4-2}\cdot 2^{4-6}`,T`=\frac{36}{4}=9`],
    'Poiché dodici è il prodotto di sei e due, la potenza del numeratore si può scrivere con le due basi del denominatore. Per ciascuna base si sottraggono gli esponenti.|Since twelve is the product of six and two, the numerator can be written using the two bases in the denominator. We subtract the exponents for each base.|Como doce es el producto de seis y dos, el numerador se puede escribir con las dos bases del denominador. Se restan los exponentes para cada base.')
  const nonzero=T`Semplificare per $x,y\ne0$, usando solo esponenti positivi.|Simplify for $x,y\ne0$, using only positive exponents.|Simplificar para $x,y\ne0$ usando solo exponentes positivos.`
  guida(nonzero,[T`\left(\frac{x^2}{y^3}\right)^{-2}\frac{x^5}{y^8}`,T`=\frac{y^6}{x^4}\frac{x^5}{y^8}`,T`=x^{5-4}y^{6-8}`,T`=\frac{x}{y^2}`],
    'L’inversione della prima frazione rende positivo l’esponente esterno. Elevando al quadrato si raddoppiano gli esponenti interni. La potenza di esponente negativo rimasta si scrive al denominatore.|Taking the reciprocal of the first fraction makes the outer exponent positive. Squaring doubles the inner exponents. The remaining power with a negative exponent is written in the denominator.|Al invertir la primera fracción el exponente exterior pasa a ser positivo. Al elevar al cuadrado se duplican los exponentes interiores. La potencia restante de exponente negativo se escribe en el denominador.')
  gruppo(calc)
  sei(1,(a,b)=>[T`\frac{${a}^{${b+4}}\cdot ${a}^{-${b}}}{${a}^2}`,a*a])
  sei(2,(a,b)=>[T`\frac{${a*b}^3}{${a}^5\cdot ${b}^2}`,q(b,a*a)])
  gruppo(nonzero)
  sei(2,(a,b)=>[T`\frac{(x^${a}y^{-${b}})^2}{x^${a}y^{-${b+1}}}`,T`\frac{x^${a}}{${pow('y',b-1)}}`])
  gruppo(T`Determinare $n$ intero affinché l’uguaglianza valga per ogni $x>0$.|Find the integer $n$ for which the equality holds for all $x>0$.|Hallar el entero $n$ para que la igualdad se cumpla para todo $x>0$.`)
  sei(3,(a,b)=>[T`\frac{(x^${a})^{n+1}}{x^{${a*b+1}}}=${pow('x',a-1)}`,T`n=${b}`])

  parte('domini','Radici e condizioni di esistenza|Roots and real domains|Raíces y condiciones de existencia',['radici'])
  guida(dominio,[T`\frac{\sqrt{8-2x}}{\sqrt[4]{x+3}}`,T`\begin{cases}8-2x\ge0\\x+3>0\end{cases}`,T`\begin{cases}x\le4\\x>-3\end{cases}`,T`D=(-3,4]`],
    'Le radici hanno indice pari. Il numeratore può annullarsi, mentre il denominatore deve essere diverso da zero. Si intersecano quindi una semiretta chiusa e una aperta.|Both indices are even. The numerator may vanish, whereas the denominator must be nonzero. We therefore intersect one closed and one open half-line.|Ambos índices son pares. El numerador puede anularse, mientras que el denominador debe ser distinto de cero. Se intersecan por tanto una semirrecta cerrada y otra abierta.')
  guida(dominio,[T`\sqrt{\frac{x-5}{x+4}}`,T`x\ne-4,\quad\frac{x-5}{x+4}\ge0`,T`x<-4\quad\lor\quad x\ge5`,T`D=(-\infty,-4)\cup[5,+\infty)`],
    'La frazione è positiva quando numeratore e denominatore hanno lo stesso segno. Lo zero del numeratore è ammesso perché la radice di zero esiste. Il punto che annulla il denominatore resta escluso.|The fraction is positive when numerator and denominator have the same sign. The zero of the numerator is allowed because zero has a square root. The zero of the denominator is excluded.|La fracción es positiva cuando numerador y denominador tienen el mismo signo. Se admite el cero del numerador porque existe la raíz de cero. Se excluye el cero del denominador.')
  gruppo(dominio)
  sei(1,(a,b,i)=>[T`\sqrt[${a}]{${b}-x}`,i%2?T`\mathbb R`:T`(-\infty,${b}]`])
  sei(2,(a,b)=>[T`\frac{\sqrt[3]{x-${a}}}{\sqrt{${b*b}-x^2}}`,T`(-${b},${b})`])
  sei(2,(a,b)=>[T`\sqrt{(x+${a})(${b}-x)}+\frac1{x}`,T`[-${a},0)\cup(0,${b}]`])
  sei(3,(a,b)=>[T`\sqrt{${a}-\sqrt{x+${b}}}`,T`[-${b},${a*a-b}]`])

  parte('estrazione','Fattori esterni e valore assoluto|Extracting factors and absolute values|Extracción de factores y valor absoluto',['radici','proprieta-delle-radici'])
  guida(T`Semplificare per $x$ reale.|Simplify for real $x$.|Simplificar para $x$ real.`,
    [T`\sqrt{45x^6}`,T`=\sqrt{(3x^3)^2\cdot5}`,T`=|3x^3|\sqrt5`,T`=3|x|^3\sqrt5`],
    'La radice quadrata è non negativa. Poiché il cubo può essere negativo, il fattore estratto deve comparire in valore assoluto.|The square root is nonnegative. Since a cube may be negative, the extracted factor must appear inside an absolute value.|La raíz cuadrada es no negativa. Como el cubo puede ser negativo, el factor extraído debe figurar en valor absoluto.')
  guida(T`Semplificare sapendo che $x<3$.|Simplify given that $x<3$.|Simplificar sabiendo que $x<3$.`,
    [T`\sqrt[4]{(x-3)^4}+2x`,T`=|x-3|+2x`,T`=3-x+2x`,T`=3+x`],
    'La radice quarta della quarta potenza restituisce il modulo. L’ipotesi rende negativa la differenza, quindi per eliminare il modulo se ne cambia il segno.|The fourth root of a fourth power gives the absolute value. The given condition makes the difference negative, so we change its sign to remove the absolute value.|La raíz cuarta de una cuarta potencia da el valor absoluto. La hipótesis hace negativa la diferencia, por lo que se cambia su signo para quitar el valor absoluto.')
  gruppo(riduci)
  sei(1,(a,b,i)=>[root(a*a*rad[i]),T`${a}${root(rad[i])}`])
  gruppo('Semplificare per ogni valore reale della variabile.|Simplify for every real value of the variable.|Simplificar para todo valor real de la variable.')
  sei(2,(a,b,i)=>[T`\sqrt{${b*b*rad[i]}x^{${2*a}}}`,T`${b}${pow(a%2?'|x|':'x',a)}${root(rad[i])}`])
  sei(2,(a,b)=>[T`\sqrt[3]{-${a**3}x^{${3*b}}}`,T`-${a}x^${b}`])
  gruppo('Eliminare i radicali tenendo conto dell’intervallo indicato.|Remove the radicals using the given interval.|Eliminar los radicales teniendo en cuenta el intervalo indicado.')
  sei(3,(a,b)=>[T`\sqrt{(x+${a})^2}+\sqrt{(x-${b})^2},\quad -${a}<x<${b}`,a+b])


  parte('somme','Operazioni con i radicali|Operations with radicals|Operaciones con radicales',['proprieta-delle-radici'])
  guida(riduci,[T`2\sqrt{75}-\sqrt{147}+\sqrt{12}`,T`=2\sqrt{25\cdot3}-\sqrt{49\cdot3}+\sqrt{4\cdot3}`,T`=(10-7+2)\sqrt3`,T`=5\sqrt3`],
    'Si estraggono i quadrati perfetti dai tre radicandi. Poiché la parte radicale è comune, basta sommare i coefficienti con i rispettivi segni.|Extracting perfect squares from the three radicands gives the same radical in each term. We can therefore add the signed coefficients.|Al extraer los cuadrados perfectos de los tres radicandos se obtiene el mismo radical en cada término. Basta entonces sumar los coeficientes con sus signos.')
  guida(riduci,[T`\sqrt{13-4\sqrt3}`,T`13=12+1,\quad 4\sqrt3=2\sqrt{12}\cdot1`,T`\sqrt{13-4\sqrt3}=\sqrt{(\sqrt{12}-1)^2}`,T`=2\sqrt3-1`],
    'Per riconoscere il quadrato di una differenza si cercano due numeri la cui somma sia tredici e il cui prodotto sia dodici. La radice di dodici è maggiore di uno, quindi la differenza scelta è positiva.|To recognise a squared difference, we look for two numbers whose sum is thirteen and whose product is twelve. The square root of twelve exceeds one, so the chosen difference is positive.|Para reconocer el cuadrado de una diferencia se buscan dos números cuya suma sea trece y cuyo producto sea doce. La raíz de doce es mayor que uno, de modo que la diferencia elegida es positiva.')
  gruppo(riduci)
  sei(1,(a,b,i)=>[T`${root((a+b)**2*rad[i])}-${root(a*a*rad[i])}`,T`${b}${root(rad[i])}`])
  sei(2,(a,b,i)=>[T`(\sqrt{${rad[i]}}-${a})(\sqrt{${rad[i]}}+${a})`,rad[i]-a*a])
  sei(2,(a,b,i)=>[T`\frac{\sqrt[3]{${a**3*rad[i]}}\cdot\sqrt[3]{${b**3*rad[i]**2}}}{\sqrt{${a*a}}}`,b*rad[i]])
  sei(3,(a,b,i)=>[T`\sqrt{${a*a+rad[i]}-${2*a}${root(rad[i])}}`,T`${a}-${root(rad[i])}`])

  parte('esponenti','Esponenti razionali e reali|Rational and real exponents|Exponentes racionales y reales',['esponente-razionale','esponente-reale','proprieta-delle-potenze'])
  guida(calc,[T`\left(\frac{16}{81}\right)^{-\frac34}`,T`=\left(\frac{81}{16}\right)^{\frac34}`,T`=\left(\frac{\sqrt[4]{81}}{\sqrt[4]{16}}\right)^3`,T`=\left(\frac32\right)^3=\frac{27}{8}`],
    'Si inverte la base positiva per rendere positivo l’esponente. Il denominatore dell’esponente indica l’indice della radice e il numeratore indica la potenza successiva.|Taking the reciprocal of the positive base makes the exponent positive. The denominator of the exponent gives the root index and the numerator gives the subsequent power.|Se invierte la base positiva para que el exponente sea positivo. El denominador del exponente indica el índice de la raíz y el numerador indica la potencia posterior.')
  guida(T`Scrivere come potenza di $x$ per $x>0$.|Express as a power of $x$ for $x>0$.|Escribir como potencia de $x$ para $x>0$.`,
    [T`\frac{\sqrt[3]{x^5}}{\sqrt[4]{x}}`,T`=\frac{x^{\frac53}}{x^{\frac14}}`,T`=x^{\frac{20}{12}-\frac3{12}}`,T`=x^{\frac{17}{12}}`],
    'La base positiva permette di scrivere entrambi i radicali come potenze. Nel quoziente si sottraggono gli esponenti dopo averli ridotti allo stesso denominatore.|The positive base allows both radicals to be written as powers. In the quotient we subtract the exponents after putting them over a common denominator.|La base positiva permite escribir ambos radicales como potencias. En el cociente se restan los exponentes tras reducirlos al mismo denominador.')
  gruppo(calc)
  sei(1,(a,b)=>[T`${a**3}^{-\frac23}`,q(1,a*a)])
  sei(2,(a,b)=>[T`\frac{${a}^{${b}+\sqrt{${a+1}}}}{${a}^{\sqrt{${a+1}}+1}}`,a**(b-1)])
  gruppo(T`Scrivere come potenza di $x$ per $x>0$.|Write as a power of $x$ for $x>0$.|Escribir como potencia de $x$ para $x>0$.`)
  sei(2,(a,b)=>[T`\frac{\sqrt[${a}]{x^{${a+1}}}}{\sqrt[${b}]{x}}`,T`x^{${q((a+1)*b-a,a*b)}}`])
  sei(3,(a,b,i)=>[T`\left(x^{\sqrt{${rad[i]}}-${a}}\right)^{\sqrt{${rad[i]}}+${a}}`,T`x^{${rad[i]-a*a}}`])

  parte('razionalizzazione','Razionalizzazione del denominatore|Rationalising denominators|Racionalización del denominador',['razionalizzazione','proprieta-delle-radici'])
  const raz='Razionalizzare e semplificare.|Rationalise and simplify.|Racionalizar y simplificar.'
  guida(raz,[T`\frac{3}{2+\sqrt7}`,T`=\frac{3(2-\sqrt7)}{(2+\sqrt7)(2-\sqrt7)}`,T`=\frac{3(2-\sqrt7)}{4-7}`,T`=\sqrt7-2`],
    'Moltiplicando numeratore e denominatore per il coniugato si ottiene una differenza di quadrati al denominatore. Il denominatore negativo cambia il segno di entrambi gli addendi.|Multiplying the numerator and denominator by the conjugate gives a difference of squares in the denominator. The negative denominator reverses the signs of both terms.|Al multiplicar el numerador y el denominador por el conjugado se obtiene una diferencia de cuadrados en el denominador. El denominador negativo cambia el signo de ambos sumandos.')
  guida(raz,[T`\frac{7}{\sqrt[4]{8}}`,T`=\frac{7\sqrt[4]{2}}{\sqrt[4]{8\cdot2}}`,T`=\frac{7\sqrt[4]{2}}{\sqrt[4]{16}}`,T`=\frac{7\sqrt[4]{2}}2`],
    'Il radicando è il cubo di due. Manca quindi un fattore due per ottenere una quarta potenza. Moltiplicando la frazione per il rapporto tra due radici quarte uguali si conserva il valore.|The radicand is two cubed. One more factor of two therefore gives a fourth power. Multiplying the fraction by the ratio of two identical fourth roots preserves its value.|El radicando es el cubo de dos. Por tanto, falta un factor dos para obtener una cuarta potencia. Al multiplicar la fracción por el cociente de dos raíces cuartas iguales se conserva el valor.')
  gruppo(raz)
  sei(1,(a,b,i)=>[T`\frac{${a*rad[i]}}{${root(rad[i])}}`,T`${a}${root(rad[i])}`])
  sei(2,(a,b,i)=>[T`\frac{${a*a-rad[i]}}{${a}-${root(rad[i])}}`,T`${a}+${root(rad[i])}`])
  sei(2,(a,b,i)=>[T`\frac{${(b+1)*rad[i]}}{\sqrt[3]{${rad[i]**2}}}`,T`${b+1}\sqrt[3]{${rad[i]}}`])
  sei(3,(a,b,i)=>{
    const d=rad[i],k=[2,2,2,3,3,3][i],s=k**3-d
    return [T`\frac{${s}}{${k}-\sqrt[3]{${d}}}`,T`${k*k}+${k}\sqrt[3]{${d}}+\sqrt[3]{${d*d}}`]
  })

  parte('confronto','Confronti senza approssimazioni|Exact comparisons|Comparaciones exactas',['confronto-tra-potenze','confronto-tra-radici'])
  const confronta='Confrontare i due numeri senza approssimazioni.|Compare the two numbers without approximating them.|Comparar los dos números sin aproximaciones.'
  guida(confronta,[T`\sqrt[3]{7},\quad\sqrt{3}`,T`\left(\sqrt[3]{7}\right)^6=7^2=49`,T`(\sqrt{3})^6=3^3=27`,T`49>27\Rightarrow\sqrt[3]{7}>\sqrt{3}`],
    'Entrambi i numeri sono positivi, quindi la sesta potenza conserva l’ordine. L’esponente sei è multiplo dei due indici e consente di confrontare due interi.|Both numbers are positive, so taking sixth powers preserves order. Six is a multiple of both indices and allows us to compare two integers.|Los dos números son positivos, por lo que elevarlos a la sexta potencia conserva el orden. Seis es múltiplo de ambos índices y permite comparar dos enteros.')
  guida(confronta,[T`\left(\frac25\right)^{\sqrt5},\quad\left(\frac25\right)^{\frac94}`,T`5=\frac{80}{16}<\frac{81}{16}`,T`\sqrt5<\frac94`,T`\left(\frac25\right)^{\sqrt5}>\left(\frac25\right)^{\frac94}`],
    'Per ordinare gli esponenti positivi si confrontano i loro quadrati. Poiché la base è compresa fra zero e uno, all’esponente minore corrisponde la potenza maggiore.|To order the positive exponents, we compare their squares. Since the base lies between zero and one, the smaller exponent gives the larger power.|Para ordenar los exponentes positivos se comparan sus cuadrados. Como la base está entre cero y uno, al exponente menor le corresponde la potencia mayor.')
  gruppo(confronta)
  function confronto(u,v,d){return [T`${u},\quad ${v}`,T`${u}${d<0?'<':d>0?'>':'='}${v}`]}
  sei(1,(a,b)=>confronto(T`\left(${q(a,b)}\right)^${a}`,T`\left(${q(a,b)}\right)^{-${b}}`,a-b))
  sei(2,(a,b)=>confronto(T`${a}^{24}`,T`${b}^{16}`,a**3-b*b))
  sei(2,(a,b)=>confronto(root(a+1),T`\sqrt[3]{${b+3}}`,(a+1)**3-(b+3)**2))
  sei(3,(a,b,i)=>{
    const c=[9,16,11,22,25,22][i]
    return confronto(T`${root(a)}+${root(b)}`,root(c),4*a*b-(c-a-b)**2)
  })
}
