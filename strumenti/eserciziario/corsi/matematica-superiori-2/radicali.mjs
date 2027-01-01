export default function({parte,gruppo,es,guida}) {
 const T=String.raw
 const dati=[[2,7],[3,5],[4,13],[5,11],[6,17],[8,3]]
 const gcd=(a,b)=>b?gcd(b,a%b):a
 const fr=(a,b)=>{
  const d=gcd(Math.abs(a),Math.abs(b))*Math.sign(b)
  return d===b?String(a/d):(a*d<0?'-':'')+T`\frac{${Math.abs(a/d)}}{${b/d}}`
 }
 function s(l,t,f,g,passi,nota){
   gruppo(t)
   for(const [a,b] of dati){const [q,r]=f(a,b);es(l,q,String(r))}
   if(g){
     const [q,r]=f(...g)
     guida(t,[q,...passi,String(r)],nota)
   }
 }
 const rid='Semplificare e dare il risultato esatto.|Simplify and give the exact result.|Simplificar y dar el resultado exacto.'
 const dom='Scrivere il dominio reale.|Write the real domain.|Escribir el dominio real.'
 const raz='Razionalizzare il denominatore e ridurre la frazione.|Rationalize the denominator and reduce the fraction.|Racionalizar el denominador y simplificar la fracción.'
 parte('reali','Radici reali e razionalità|Real roots and rationality|Raíces reales y racionalidad',['reali','definizione'])
 s(1,T`Tra $A$ e $B$ scegliere il numero razionale e scriverne il valore.|Choose the rational number among $A$ and $B$ and give its value.|Elegir el número racional entre $A$ y $B$ y dar su valor.`,
 (a,b)=>{
   const u=T`\sqrt{${a*a*b}}`,v=T`\sqrt{${(a+b)**2}}`
   return [T`A=${a%2?u:v},\quad B=${a%2?v:u}`,(a%2?'B=':'A=')+(a+b)]
 },[7,3],[T`A=\sqrt{147}=\sqrt{49\cdot3}=7\sqrt3`,T`B=\sqrt{100}=\sqrt{10^2}`],
 T`Il fattore tre non è un quadrato perfetto. Moltiplicare la sua radice per sette la lascia irrazionale. L’altro radicando è un quadrato perfetto e si controlla con $10\cdot10=100$.|Three is not a perfect square. Its square root remains irrational after multiplication by seven. The other radicand is a perfect square, as $10\cdot10=100$ confirms.|El tres no es un cuadrado perfecto. Su raíz sigue siendo irracional al multiplicarla por siete. El otro radicando es un cuadrado perfecto y se comprueba con $10\cdot10=100$.`)
 s(2,rid,(a,b)=>[T`\sqrt[4]{(-${a})^4}+\sqrt[3]{-${b**3}}`,a-b])
 s(3,T`Trovare il minimo intero positivo $k$ che rende intera la radice.|Find the smallest positive integer $k$ for which the square root is an integer.|Hallar el menor entero positivo $k$ que convierte la raíz en un número entero.`,
 (a,b)=>[T`\sqrt{${a*a*b}k}`,'k='+b],
 [7,5],[T`245=7^2\cdot5,\qquad 245k=7^2\cdot5k`,T`245\cdot5=7^2\cdot5^2=35^2`],
 T`In un quadrato perfetto ogni fattore primo ha esponente pari. Manca un fattore cinque. Ogni scelta ammessa è multipla di cinque e il più piccolo multiplo positivo funziona, perché la radice vale $35$.|Each prime in a perfect square has an even exponent. One factor of five is missing. Every valid choice is a multiple of five and the least positive multiple works since the root is $35$.|En un cuadrado perfecto cada primo tiene exponente par. Falta un factor cinco. Toda elección válida es múltiplo de cinco y el menor múltiplo positivo funciona, pues la raíz vale $35$.`)

 parte('domini','Radicandi e denominatori|Radicands and denominators|Radicandos y denominadores',['dominio','definizione'])
 s(1,dom,(a,b)=>[T`\sqrt[4]{${b}-${a}x}`,T`x\le ${fr(b,a)}`],
 [7,3],[T`3-7x\ge0,\quad -7x\ge-3`,T`3-7\cdot\frac37=0`],
 T`Una radice quarta richiede un radicando non negativo. Dividendo per meno sette si inverte il verso della disuguaglianza. L’estremo è incluso, perché la radice quarta di zero è zero.|A fourth root requires a nonnegative radicand. Dividing by minus seven reverses the inequality. The endpoint is included because the fourth root of zero is zero.|La raíz cuarta requiere un radicando no negativo. Al dividir por menos siete se invierte el sentido de la desigualdad. El extremo se incluye porque la raíz cuarta de cero es cero.`)
 s(2,dom,(a,b)=>[T`\frac{${a}}{\sqrt[3]{x^2-${b*b}}}`,T`\mathbb R\setminus\{-${b},${b}\}`])
 s(3,dom,(a,b)=>[T`\sqrt{\frac{x+${a}}{${b}-x}}`,T`[-${a},${b})`],
 [7,5],[T`5-x\ne0,\qquad \frac{x+7}{5-x}\ge0`,T`x+7\ge0,\quad5-x>0\quad\Longrightarrow\quad -7\le x<5`,T`x<-7,\quad x>5\quad\Longrightarrow\quad\varnothing`],
 T`Per ottenere un quoziente non negativo si cercano segni uguali o numeratore nullo. I due fattori non possono essere entrambi negativi. In $-7$ la radice vale zero, in $5$ la frazione non esiste.|A nonnegative quotient needs like signs or a zero numerator. Both factors cannot be negative together. At $-7$ the root is zero, while at $5$ the fraction is undefined.|Un cociente no negativo necesita signos iguales o numerador nulo. Los dos factores no pueden ser negativos a la vez. En $-7$ la raíz vale cero y en $5$ la fracción no existe.`)

 parte('estrazione','Fattori, indici e valori assoluti|Factors, indices and absolute values|Factores, índices y valores absolutos',['semplificazione','definizione'])
 s(1,'Estrarre tutti i fattori quadrati.|Extract all perfect square factors.|Extraer todos los factores cuadrados.',
 (a,b)=>[T`\sqrt{${(a+5)**2*b}}`,T`${a+5}\sqrt{${b}}`])
 s(2,T`Semplificare senza valori assoluti usando la condizione su $x$.|Use the condition on $x$ to simplify without absolute values.|Usar la condición sobre $x$ para simplificar sin valores absolutos.`,
 (a,b)=>[T`\sqrt{${a*a}(x-${b})^2},\qquad x\le${b}`,T`${a*b}-${a}x`],
 [7,2],[T`\sqrt{49(x-2)^2}=7\lvert x-2\rvert`,T`x-2\le0,\qquad 7\lvert x-2\rvert=7(2-x)`],
 T`La radice quadrata restituisce una quantità non negativa. Poiché la differenza è negativa o nulla, ne serve l’opposto. In $x=1$ entrambe le forme valgono $7$.|The square root is nonnegative. The difference is negative or zero, so take its opposite. At $x=1$ both forms give $7$.|La raíz cuadrada devuelve una cantidad no negativa. Como la diferencia es negativa o nula, se toma su opuesto. En $x=1$ ambas formas valen $7$.`)
 s(3,T`Ridurre l’indice a tre, con $x$ reale di segno qualsiasi.|Reduce the index to three for any real $x$.|Reducir el índice a tres para cualquier $x$ real.`,
 (a,b)=>[T`\sqrt[6]{(${a}x-${b})^2}`,T`\sqrt[3]{\lvert ${a}x-${b}\rvert}`],
 [7,3],[T`u=7x-3,\qquad \lvert u\rvert^2=u^2`,T`v=\sqrt[3]{\lvert u\rvert}\ge0,\qquad v^6=(v^3)^2=u^2`],
 T`Per ottenere la radice sesta, la nuova espressione deve essere non negativa e la sua sesta potenza deve restituire il radicando. Il valore assoluto garantisce entrambi i fatti. Con $x=0$ si ottiene $\sqrt[3]3$, positivo.|For the sixth root, the new expression must be nonnegative and its sixth power must recover the radicand. The absolute value ensures both. When $x=0$ the result is positive, namely $\sqrt[3]3$.|Para obtener la raíz sexta, la nueva expresión debe ser no negativa y su sexta potencia debe recuperar el radicando. El valor absoluto garantiza ambas cosas. Con $x=0$ se obtiene $\sqrt[3]3$, positivo.`)


 parte('operazioni','Somme, prodotti e quozienti|Sums, products and quotients|Sumas, productos y cocientes',['operazioni','semplificazione'])
 s(1,rid,(a,b)=>[T`\sqrt{${(a+3)**2*b}}-\sqrt{${4*b}}+\sqrt{${b}}`,T`${a+2}\sqrt{${b}}`],
 [7,3],[T`\sqrt{300}=10\sqrt3,\quad\sqrt{12}=2\sqrt3`,T`10\sqrt3-2\sqrt3+\sqrt3=(10-2+1)\sqrt3`],
 T`Si estraggono i quadrati perfetti per ottenere radicali simili. Si sommano solo i coefficienti, contando anche l’uno dell’ultimo termine. Rispetto al primo termine si perde una sola copia di $\sqrt3$.|Extract perfect squares to obtain like radicals. Add only their coefficients, including the implicit one in the last term. The result is one copy of $\sqrt3$ less than the first term.|Se extraen cuadrados perfectos para obtener radicales semejantes. Se suman solo los coeficientes, incluido el uno del último término. Se pierde una sola copia de $\sqrt3$ respecto al primer término.`)
 s(2,rid,(a,b)=>[T`\frac{\sqrt{${a*a*b}}\cdot\sqrt{${2*b}}}{\sqrt{2}}`,a*b])
 s(3,rid,(a,b)=>[T`(\sqrt{${b}}-${a})^2+${a}\sqrt{${b}}`,T`${b+a*a}-${a}\sqrt{${b}}`],
 [7,5],[T`5-14\sqrt5+49+7\sqrt5`,T`5+49=54,\qquad -14\sqrt5+7\sqrt5=-7\sqrt5`],
 T`Nel quadrato della differenza il doppio prodotto ha segno negativo. L’ultimo termine ne cancella la metà. Come controllo, raccogliendo un fattore dal prodotto iniziale si ottiene ancora $\sqrt5(\sqrt5-7)+49$.|The cross term in a squared difference is negative. The last term cancels half of it. As a check, regrouping the original product gives $\sqrt5(\sqrt5-7)+49$.|En el cuadrado de la diferencia el doble producto es negativo. El último término cancela la mitad. Como comprobación, al reagrupar el producto inicial se obtiene de nuevo $\sqrt5(\sqrt5-7)+49$.`)

 parte('razionalizzare','Un radicale al denominatore|One radical in the denominator|Un radical en el denominador',['razionalizzazione','operazioni'])
 s(1,raz,(a,b)=>[T`\frac{${a+b}}{\sqrt{${b}}}`,T`\frac{${a+b}\sqrt{${b}}}{${b}}`])
 s(2,raz,(a,b)=>[T`\frac{${(a+1)*b}}{\sqrt[3]{${b*b}}}`,T`${a+1}\sqrt[3]{${b}}`],
 [6,3],[T`\sqrt[3]9\cdot\sqrt[3]3=\sqrt[3]{27}=3`,T`\frac{21}{\sqrt[3]9}\cdot\frac{\sqrt[3]3}{\sqrt[3]3}=\frac{21\sqrt[3]3}{3}`],
 T`Per completare il cubo di tre manca un fattore tre. Il quoziente resta uguale perché si moltiplica per uno. Il controllo dà $7\sqrt[3]3\cdot\sqrt[3]9=21$.|One more factor of three completes the cube. Multiplying by one preserves the quotient. The check gives $7\sqrt[3]3\cdot\sqrt[3]9=21$.|Falta un factor tres para completar el cubo. Al multiplicar por uno se conserva el cociente. La comprobación da $7\sqrt[3]3\cdot\sqrt[3]9=21$.`)
 s(3,raz,(a,b)=>[T`\frac{${a}}{\sqrt[3]{-${b}}}`,T`-\frac{${a}\sqrt[3]{${b*b}}}{${b}}`],
 [7,5],[T`\sqrt[3]{-5}\cdot\sqrt[3]{25}=\sqrt[3]{-125}=-5`,T`\frac7{\sqrt[3]{-5}}\cdot\frac{\sqrt[3]{25}}{\sqrt[3]{25}}=\frac{7\sqrt[3]{25}}{-5}`],
 T`La radice cubica del numero negativo è negativa. Moltiplicando sopra e sotto per la radice cubica di venticinque si completa il cubo. Si porta il segno meno davanti alla frazione, che resta negativa come in partenza.|A negative number has a negative cube root. Multiply both numerator and denominator by the cube root of twenty-five to complete the cube. Move the minus sign in front of the fraction, preserving the original negative sign.|La raíz cúbica de un número negativo es negativa. Al multiplicar arriba y abajo por la raíz cúbica de veinticinco se completa el cubo. Se coloca el signo menos delante de la fracción, que sigue siendo negativa como al principio.`)

 parte('coniugati','Somma per differenza al denominatore|Conjugates in the denominator|Conjugados en el denominador',['coniugato','dominio'])
 s(1,rid,(a,b)=>[T`(${a}+\sqrt{${b}})(${a}-\sqrt{${b}})`,a*a-b],
 [7,3],[T`7^2-7\sqrt3+7\sqrt3-(\sqrt3)^2`,T`7^2-3=49-3`],
 T`I termini misti di segno opposto si cancellano. Resta la differenza dei quadrati. Il risultato è positivo come previsto, perché $7>\sqrt3$ e i due fattori sono positivi.|The opposite cross terms cancel, leaving the difference of the squares. The result is positive as expected because $7>\sqrt3$ and both factors are positive.|Los términos mixtos de signo opuesto se anulan. Queda la diferencia de cuadrados. El resultado es positivo como se esperaba porque $7>\sqrt3$ y ambos factores son positivos.`)
 s(2,raz,(a,b)=>[T`\frac{${b-2}}{\sqrt{${b}}+\sqrt2}`,T`\sqrt{${b}}-\sqrt2`])
 s(3,T`Trovare il valore $x_0$ in cui il coniugato del denominatore si annulla e calcolare $f(x_0)$ usando la frazione iniziale.|Find the value $x_0$ where the conjugate of the denominator vanishes and evaluate $f(x_0)$ using the original fraction.|Hallar el valor $x_0$ donde se anula el conjugado del denominador y calcular $f(x_0)$ con la fracción inicial.`,
 (a,b)=>[T`f(x)=\frac{${b}}{\sqrt{x+${a}}+${a}}`,T`x_0=${a*a-a},\qquad f(x_0)=${fr(b,2*a)}`],
 [7,5],[T`x\ge-7,\quad\sqrt{x+7}-7=0`,T`\sqrt{x+7}=7\iff x+7=49\iff x=42`,T`\sqrt{42+7}+7=14\ne0`],
 T`Si cercano gli zeri della differenza, perché il denominatore iniziale è una somma. Si può elevare al quadrato poiché entrambi i membri sono non negativi. In $42$ la frazione iniziale è definita, ma moltiplicare sopra e sotto per il coniugato darebbe una divisione per zero.|Find the zeros of the difference because the original denominator is a sum. Squaring is valid since both sides are nonnegative. At $42$ the original fraction is defined, but multiplying top and bottom by the conjugate would give division by zero.|Se buscan los ceros de la diferencia porque el denominador inicial es una suma. Es válido elevar al cuadrado ya que ambos miembros son no negativos. En $42$ la fracción inicial está definida, pero multiplicar arriba y abajo por el conjugado daría una división por cero.`)


 parte('potenze','Potenze con esponente frazionario|Powers with fractional exponents|Potencias con exponentes fraccionarios',['potenze','definizione'])
 s(1,rid,(a,b)=>[T`${a**3}^{\frac23}+${b}`,a*a+b])
 s(2,rid,(a,b)=>[T`\left(\frac{${a*a}}{${b*b}}\right)^{-\frac32}`,fr(b**3,a**3)],
 [3,2],[T`\left(\frac94\right)^{-\frac32}=\left(\frac49\right)^{\frac32}`,T`\sqrt{\frac49}=\frac23,\qquad \left(\frac23\right)^3=\frac{2^3}{3^3}`],
 T`L’esponente negativo richiede il reciproco. Al numeratore e al denominatore ci sono ora quadrati perfetti. Si estrae la radice e si eleva al cubo. La base iniziale supera uno, quindi il risultato è compreso fra zero e uno.|A negative exponent calls for the reciprocal. Both numerator and denominator are now perfect squares. Take the square root and then cube it. The original base exceeds one, so the result lies between zero and one.|El exponente negativo exige tomar el recíproco. El numerador y el denominador son cuadrados perfectos. Se extrae la raíz cuadrada y se eleva al cubo. La base inicial supera la unidad, así que el resultado está entre cero y uno.`)
 s(3,T`Con $x>0$ scrivere il risultato come un’unica potenza di $x$.|For $x>0$ write the result as a single power of $x$.|Con $x>0$ escribir el resultado como una única potencia de $x$.`,
 (a,b)=>[T`\frac{(x^{\frac{${a}}{${b}}})^3}{\sqrt{x}}`,T`x^{${fr(6*a-b,2*b)}}`],
 [7,5],[T`(x^{\frac75})^3=x^{\frac{21}5},\qquad \sqrt x=x^{\frac12}`,T`\frac{21}5-\frac12=\frac{42-5}{10}`],
 T`Nella potenza di potenza si moltiplicano gli esponenti. Nel quoziente si sottrae quello del denominatore. La base è positiva, dunque la divisione è ammessa. Sommando di nuovo $\dfrac12$ si recupera $\dfrac{21}5$.|Multiply exponents for a power of a power. In the quotient, subtract the denominator’s exponent. A positive base makes the division valid. Adding $\dfrac12$ back gives $\dfrac{21}5$.|En la potencia de una potencia se multiplican los exponentes. En el cociente se resta el exponente del denominador. La base positiva permite la división. Al volver a sumar $\dfrac12$ se recupera $\dfrac{21}5$.`)

 parte('ordine','Confronti senza approssimare|Comparing without rounding|Comparaciones sin aproximar',['confronti','coniugato','potenze'])
 s(1,T`Trovare l’intero $n$ tale che $n<r<n+1$.|Find the integer $n$ for which $n<r<n+1$.|Hallar el entero $n$ tal que $n<r<n+1$.`,
 (a,b)=>[T`r=\sqrt{${(a+7)**2+b}}`,'n='+(a+7)],
 [7,5],[T`14^2=196,\qquad 15^2=225`,T`196<201<225,\qquad 14<\sqrt{201}<15`],
 T`Si cercano quadrati perfetti consecutivi fra cui cade il radicando. La radice quadrata conserva l’ordine. Le due disuguaglianze sono strette perché il radicando non coincide con nessuno dei due quadrati.|Find consecutive perfect squares enclosing the radicand. The square root preserves order. Both inequalities are strict since the radicand equals neither square.|Se buscan cuadrados perfectos consecutivos entre los que cae el radicando. La raíz cuadrada conserva el orden. Ambas desigualdades son estrictas porque el radicando no coincide con ninguno de los cuadrados.`)
 s(2,T`Confrontare $A$ e $B$ senza usare valori decimali.|Compare $A$ and $B$ without decimals.|Comparar $A$ y $B$ sin usar decimales.`,
 (a,b)=>[T`A=-${a}\sqrt{${b}},\qquad B=-${b}\sqrt{${a}}`,a>b?'A<B':'A>B'])
 s(3,T`Calcolare esattamente il più piccolo intero $m$ maggiore di $u$ razionalizzando prima il denominatore.|Find the smallest integer $m$ greater than $u$ exactly, first rationalizing the denominator.|Calcular exactamente el menor entero $m$ mayor que $u$ racionalizando primero el denominador.`,
 (a,b)=>[T`u=\frac{1}{\sqrt{${a*a+1}}-${a}}`,'m='+(2*a+1)],
 [7,5],[T`u=\frac{\sqrt{50}+7}{50-49}=\sqrt{50}+7`,T`49<50<64,\quad 7<\sqrt{50}<8`,T`14<u<15`],
 T`Il denominatore è positivo perché $\sqrt{50}>7$. Si moltiplicano numeratore e denominatore per la somma corrispondente. Aggiungendo sette alle due stime della radice si ottengono interi consecutivi. Solo quello superiore supera il valore cercato.|The denominator is positive because $\sqrt{50}>7$. Multiply numerator and denominator by the corresponding sum. Adding seven to both bounds of the root gives consecutive integers. Only the upper one exceeds the given number.|El denominador es positivo porque $\sqrt{50}>7$. Se multiplican numerador y denominador por la suma correspondiente. Al sumar siete a las dos cotas de la raíz se obtienen enteros consecutivos. Solo el superior supera el número dado.`)
}
