export default function({parte,gruppo,es,guida}) {
 const T=String.raw
 const sei=(l,f)=>[2,3,4,5,6,7].forEach((a,i)=>es(l,...f(a,[3,5,2,6,4,3][i],i)))
 const mcd=(a,b)=>b?mcd(b,a%b):a
 const fr=(n,d=1)=>{
   const k=mcd(Math.abs(n),d)
   return d===k?String(n/k):T`${n<0?'-':''}\dfrac{${Math.abs(n)/k}}{${d/k}}`
 }
 const piu=n=>n>0?'+'+n:n<0?String(n):''
 const val=n=>n===1?'':n===-1?'-':String(n)
 const dec=n=>String(Number(n.toFixed(5))).replace('.','{,}')

 const punto=T`Calcolare $f'(x_0)$ con il limite del rapporto incrementale.|Find $f'(x_0)$ from the limit of the difference quotient.|Calcular $f'(x_0)$ con el límite del cociente incremental.`
 const tg=T`Scrivere l’equazione della tangente al grafico in $x_0$.|Write the equation of the tangent to the graph at $x_0$.|Escribir la ecuación de la tangente a la gráfica en $x_0$.`
 parte('tangenti','Rapporto incrementale e tangente|Difference quotient and tangent|Cociente incremental y tangente',['derivata','retta-tangente','derivabile-continua'])
 guida(punto,[T`f(x)=\sqrt{3x+7},\quad x_0=3`,T`\dfrac{f(3+h)-f(3)}h=\dfrac{\sqrt{16+3h}-4}{h}`,T`\dfrac{16+3h-16}{h(\sqrt{16+3h}+4)}=\dfrac{3}{\sqrt{16+3h}+4}`,T`f'(3)=\lim_{h\to 0}\dfrac3{\sqrt{16+3h}+4}=\dfrac38`],
 T`Il radicando è positivo vicino a tre. Moltiplicando per il coniugato compare il fattore $h$, che possiamo cancellare prima del limite. Il segno positivo concorda con la crescita della radice.|The radicand is positive near three. Multiplication by the conjugate produces the factor $h$, which cancels before taking the limit. The positive sign agrees with the increasing square root.|El radicando es positivo cerca de tres. Al multiplicar por el conjugado aparece el factor $h$, que se cancela antes del límite. El signo positivo concuerda con el crecimiento de la raíz.`)
 guida(tg,[T`f(x)=\dfrac{4x+1}{x+2},\quad x_0=2`,T`f(2)=\dfrac94,\qquad f'(x)=\dfrac{4(x+2)-(4x+1)}{(x+2)^2}`,T`f'(2)=\dfrac7{16},\quad y-\dfrac94=\dfrac7{16}(x-2)`,T`y=\dfrac7{16}x+\dfrac{11}{8}`],
 T`Il denominatore vale quattro nel punto indicato. Applichiamo la regola del quoziente per trovare la pendenza, quindi usiamo il punto di contatto. Sostituendo $x=2$ nella retta si ritrova $\dfrac94$.|The denominator equals four at the given point. Use the quotient rule for the slope and then the point of contact. Substituting $x=2$ in the line gives $\dfrac94$ again.|El denominador vale cuatro en el punto dado. Usamos la regla del cociente para la pendiente y luego el punto de contacto. Al sustituir $x=2$ en la recta se recupera $\dfrac94$.`)
 gruppo(punto)
 sei(1,(a,b)=>[T`f(x)=${a}x^2-${b}x+${a+b},\quad x_0=-${b}`,-2*a*b-b])
 sei(2,(a,b)=>[T`f(x)=\dfrac{${a}}{x+${b}},\quad x_0=${a}`,fr(-a,(a+b)**2)])
 gruppo(tg)
 sei(2,(a,b)=>[T`f(x)=${a}e^{${b}x}+x^2,\quad x_0=0`,T`y=${a*b}x+${a}`])
 gruppo(T`Determinare $k$ affinché la funzione sia derivabile nel punto di raccordo.|Find $k$ so the function is differentiable at the join.|Hallar $k$ para que la función sea derivable en el punto de unión.`)
 sei(3,(a,b)=>[T`f(x)=\begin{cases}x^2+${b}x &x\le ${a}\\${a*a+b*a}+k(x-${a})&x>${a}\end{cases}`,T`k=${2*a+b}`])

 const deriv=T`Calcolare $f'(x)$ nei punti interni del dominio.|Find $f'(x)$ at interior points of the domain.|Calcular $f'(x)$ en los puntos interiores del dominio.`
 parte('regole','Potenze, prodotti e quozienti|Powers, products and quotients|Potencias, productos y cocientes',['derivate-elementari','regole-di-derivazione'])
 guida(deriv,[T`f(x)=(x^2-3x)\ln x,\quad x>0`,T`u'=2x-3,\qquad v'=\dfrac1x`,T`f'=(2x-3)\ln x+\dfrac{x^2-3x}{x}`,T`f'=(2x-3)\ln x+x-3`],
 T`Poniamo $u=x^2-3x$ e $v=\ln x$. Deriviamo un fattore per volta lasciando l’altro invariato. In $x=1$ il primo termine si annulla e il secondo dà $-2$.|Set $u=x^2-3x$ and $v=\ln x$. Differentiate one factor at a time, keeping the other fixed. At $x=1$ the first term vanishes and the second gives $-2$.|Tomamos $u=x^2-3x$ y $v=\ln x$. Derivamos un factor cada vez dejando fijo el otro. En $x=1$ el primer término se anula y el segundo da $-2$.`)
 guida(deriv,[T`f(x)=\dfrac{x^2-8}{x+4}`,T`x\ne -4,\qquad f'(x)=\dfrac{2x(x+4)-(x^2-8)}{(x+4)^2}`,T`f'(x)=\dfrac{x^2+8x+8}{(x+4)^2}`,T`f(x)=x-4+\dfrac8{x+4}\Rightarrow f'(x)=1-\dfrac8{(x+4)^2}`],
 'Il quoziente è derivabile dove il denominatore è diverso da zero. Sviluppiamo il numeratore facendo attenzione al segno meno. Derivando dopo la divisione tra polinomi otteniamo la stessa espressione.|The quotient is differentiable wherever the denominator is nonzero. Expand the numerator keeping the minus sign. Differentiating after polynomial division gives the same expression.|El cociente es derivable donde el denominador es distinto de cero. Desarrollamos el numerador manteniendo el signo menos. Al derivar después de dividir los polinomios obtenemos la misma expresión.')
 gruppo(deriv)
 sei(1,(a,b)=>[T`f(x)=${a}x^{${b}}+\dfrac{${a+b}}{x^2}`,T`${a*b}x${b>2?'^{'+(b-1)+'}':''}-\dfrac{${2*(a+b)}}{x^3}`])
 sei(2,(a,b)=>[T`f(x)=(${a}x-${b})e^x`,T`(${a}x${piu(a-b)})e^x`])
 sei(2,(a,b)=>[T`f(x)=\dfrac{${a}x-${b}}{x+${a+b}}`,T`\dfrac{${a*(a+b)+b}}{(x+${a+b})^2}`])
 sei(3,(a,b)=>[T`f(x)=\dfrac{x^{${a}}\ln x}{x+${b}}`,T`\dfrac{x${a>2?'^{'+(a-1)+'}':''}[(${val(a-1)}x+${a*b})\ln x+x+${b}]}{(x+${b})^2}`])

 parte('catena','Composizione e derivate successive|Chain rule and higher derivatives|Composición y derivadas sucesivas',['regole-di-derivazione','derivate-successive'])
 const seconda=T`Calcolare $f''(x)$ nel dominio indicato.|Find $f''(x)$ on the stated domain.|Calcular $f''(x)$ en el dominio indicado.`
 guida(deriv,[T`f(x)=\ln(5+e^{-2x})`,T`u=5+e^{-2x}>0,\quad u'=-2e^{-2x}`,T`f'(x)=\dfrac{u'}u=\dfrac{-2e^{-2x}}{5+e^{-2x}}`,T`f'(x)=-\dfrac{2}{5e^{2x}+1}`],
 'La derivata del logaritmo va moltiplicata per quella dell’argomento. Anche l’esponente richiede la regola della catena. Il risultato è sempre negativo, come previsto perché l’argomento decresce.|Multiply the derivative of the logarithm by that of its argument. The exponent also requires the chain rule. The result is always negative as expected since the argument decreases.|Multiplicamos la derivada del logaritmo por la de su argumento. El exponente también requiere la regla de la cadena. El resultado es siempre negativo, como corresponde al argumento decreciente.')
 guida(seconda,[T`f(x)=x e^{-3x},\quad x\in\mathbb R`,T`f'(x)=e^{-3x}(1-3x)`,T`f''(x)=-3e^{-3x}(1-3x)-3e^{-3x}`,T`f''(x)=(9x-6)e^{-3x}`],
 T`I fattori sono derivabili due volte. Applichiamo due volte la regola del prodotto e raccogliamo l’esponenziale. Nel punto $x=0$ i due addendi della seconda derivata valgono entrambi $-3$.|Both factors are twice differentiable. Apply the product rule twice and factor out the exponential. At $x=0$ both terms of the second derivative equal $-3$.|Ambos factores son dos veces derivables. Aplicamos dos veces la regla del producto y sacamos factor común exponencial. En $x=0$ los dos términos de la segunda derivada valen $-3$.`)
 gruppo(deriv)
 sei(1,(a,b)=>[T`f(x)=(${a}x^2+${b})^{${b}}`,T`${2*a*b}x(${a}x^2+${b})${b>2?'^{'+(b-1)+'}':''}`])
 sei(2,(a,b)=>[T`f(x)=\sqrt{${a}+e^{${b}x}}`,T`\dfrac{${b}e^{${b}x}}{2\sqrt{${a}+e^{${b}x}}}`])
 gruppo(seconda)
 sei(2,(a,b)=>[T`f(x)=\ln(${a}x+${b}),\quad x>${fr(-b,a)}`,T`-\dfrac{${a*a}}{(${a}x+${b})^2}`])
 sei(3,(a,b)=>[T`f(x)=e^{${a}x^2-${b}x},\quad x\in\mathbb R`,T`[(${2*a}x-${b})^2+${2*a}]e^{${a}x^2-${b}x}`])


 parte('lagrange','Punti intermedi e monotonia|Mean value points and monotonicity|Puntos intermedios y monotonía',['teorema-di-fermat','teorema-di-lagrange','monotonia-e-derivata'])
 const lag=T`Con il teorema di Lagrange trovare tutti i punti interni $c$ per cui la tangente è parallela alla secante fra gli estremi.|Use the mean value theorem to find all interior points $c$ where the tangent is parallel to the secant joining the endpoints.|Con el teorema del valor medio hallar todos los puntos interiores $c$ donde la tangente es paralela a la secante entre extremos.`
 const grow=T`Determinare l’insieme in cui $f'(x)>0$.|Find the set where $f'(x)>0$.|Determinar el conjunto donde $f'(x)>0$.`
 guida(lag,[T`f(x)=\sqrt{x+2},\qquad [2,14]`,T`m=\dfrac{f(14)-f(2)}{14-2}=\dfrac{4-2}{12}=\dfrac16`,T`\dfrac1{2\sqrt{c+2}}=\dfrac16\Rightarrow c+2=9`,T`c=7,\qquad 2<7<14`],
 'Il radicando è positivo su tutto l’intervallo, perciò la funzione è continua sul chiuso e derivabile all’interno. Uguagliamo la derivata alla pendenza della secante. La derivata è strettamente decrescente e il punto trovato è unico.|The radicand is positive throughout, so the function is continuous on the closed interval and differentiable inside it. Set the derivative equal to the secant slope. The derivative is strictly decreasing, so the point found is unique.|El radicando es positivo en todo el intervalo, por lo que la función es continua en el cerrado y derivable en el interior. Igualamos la derivada a la pendiente de la secante. Como la derivada es estrictamente decreciente, el punto es único.')
 guida(grow,[T`f(x)=(x+4)e^{-2x}`,T`f'(x)=e^{-2x}[1-2(x+4)]`,T`f'(x)>0\iff -2x-7>0`,T`x\in\left(-\infty,-\dfrac72\right)`],
 T`L’esponenziale è positivo, quindi basta studiare il fattore lineare. Dividendo per un numero negativo si inverte il verso della disuguaglianza. Per controllo $f'(-4)>0$ e $f'(0)<0$.|The exponential is positive, so study the linear factor alone. Division by a negative number reverses the inequality. As a check $f'(-4)>0$ and $f'(0)<0$.|La exponencial es positiva, así que basta estudiar el factor lineal. Al dividir por un número negativo se invierte la desigualdad. Como control, $f'(-4)>0$ y $f'(0)<0$.`)
 gruppo(T`Trovare il punto $c$ di Rolle nell’intervallo indicato.|Find the Rolle point $c$ in the given interval.|Hallar el punto $c$ del teorema de Rolle en el intervalo indicado.`)
 sei(1,(a,b)=>[T`f(x)=(x-${a})(x-${a+2*b}),\qquad [${a},${a+2*b}]`,T`c=${a+b}`])
 gruppo(lag)
 sei(2,(a,b)=>[T`f(x)=\dfrac{${b}}x,\qquad [${a},${4*a}]`,T`c=${2*a}`])
 gruppo(grow)
 sei(2,(a,b)=>[T`f(x)=2x^3-${3*a}x^2-${6*b*(a+b)}x`,T`(-\infty,-${b})\cup(${a+b},+\infty)`])
 sei(3,(a,b)=>[T`f(x)=(x-${a})^2e^{-${b}x}`,T`\left(${a},${fr(a*b+2,b)}\right)`])

 parte('limiti','Forme indeterminate e regola di de l’Hôpital|Indeterminate forms and L’Hôpital’s rule|Formas indeterminadas y regla de L’Hôpital',['de-l-hopital'])
 const lim='Calcolare il limite con la regola di de l’Hôpital dopo aver verificato la forma indeterminata.|Check the indeterminate form and evaluate the limit with L’Hôpital’s rule.|Comprobar la forma indeterminada y calcular el límite con la regla de L’Hôpital.'
 guida(lim,[T`\lim_{x\to0}\dfrac{\ln(1+4x)-4x}{x^2}`,T`\lim_{x\to0}\dfrac{\dfrac4{1+4x}-4}{2x}`,T`\lim_{x\to0}\dfrac{-16x}{2x(1+4x)}`,T`\lim_{x\to0}\dfrac{-8}{1+4x}=-8`],
 T`Entrambi i termini tendono a zero e sono derivabili vicino a zero, dove $2x\ne0$ fuori dal punto. Dopo una derivazione basta semplificare. Il segno concorda con $\ln(1+t)\le t$ per $t>-1$.|Both terms tend to zero and are differentiable near zero, with $2x\ne0$ away from the point. One differentiation and cancellation suffice. The sign agrees with $\ln(1+t)\le t$ for $t>-1$.|Ambos términos tienden a cero y son derivables cerca de cero, con $2x\ne0$ fuera del punto. Basta derivar una vez y simplificar. El signo concuerda con $\ln(1+t)\le t$ para $t>-1$.`)
 guida(lim,[T`\lim_{x\to+\infty}x^2e^{-5x}`,T`\lim_{x\to+\infty}\dfrac{x^2}{e^{5x}}`,T`\lim_{x\to+\infty}\dfrac{2x}{5e^{5x}}`,T`\lim_{x\to+\infty}\dfrac{2}{25e^{5x}}=0`],
 'Trasformiamo il prodotto in un quoziente fra quantità che tendono entrambe all’infinito. I denominatori hanno derivata positiva. La seconda applicazione lascia un numeratore costante e conferma che il limite è zero da valori positivi.|Rewrite the product as a quotient of quantities both tending to infinity. The denominators have positive derivatives. The second application leaves a constant numerator and confirms convergence to zero through positive values.|Escribimos el producto como cociente de cantidades que tienden a infinito. Los denominadores tienen derivada positiva. La segunda aplicación deja un numerador constante y confirma que se llega a cero por valores positivos.')
 gruppo(lim)
 sei(1,(a,b)=>[T`\lim_{x\to0}\dfrac{e^{${a}x}-1}{${b}x}`,fr(a,b)])
 sei(2,(a,b)=>[T`\lim_{x\to1}\dfrac{\ln x}{x^{${b}}-x^{${a+b}}}`,fr(-1,a)])
 sei(2,(a,b)=>[T`\lim_{x\to+\infty}\dfrac{\ln(${a}+x^{${b}})}{\ln(x^{${a}}+${b})}`,fr(b,a)])
 sei(3,(a,b)=>[T`\lim_{x\to0}\dfrac{e^{${b}x}-1-${b}x}{${a}x^2}`,fr(b*b,2*a)])

 parte('differenziale','Stime locali ed errori|Local estimates and errors|Estimaciones locales y errores',['approssimazione-lineare','retta-tangente'])
 const stima=T`Calcolare la stima lineare di $f(x_0+\Delta x)$ attorno a $x_0$.|Compute the linear estimate of $f(x_0+\Delta x)$ about $x_0$.|Calcular la estimación lineal de $f(x_0+\Delta x)$ alrededor de $x_0$.`
 const errore=T`Trovare l’errore con segno $f(x_0+h)-f(x_0)-f'(x_0)h$.|Find the signed error $f(x_0+h)-f(x_0)-f'(x_0)h$.|Hallar el error con signo $f(x_0+h)-f(x_0)-f'(x_0)h$.`
 guida(stima,[T`f(x)=\sqrt x,\quad x_0=16,\quad \Delta x=-0{,}24`,T`f(16)=4,\quad f'(16)=\dfrac1{2\sqrt{16}}=\dfrac18`,T`f(15{,}76)\simeq 4-\dfrac{0{,}24}{8}`,T`f(15{,}76)\simeq3{,}97`],
 T`La tangente approssima la radice vicino al quadrato perfetto. La variazione è negativa perché diminuisce l’argomento. Per controllo $3{,}97^2=15{,}7609$, appena sopra il radicando.|The tangent approximates the root near the perfect square. The change is negative because the argument decreases. As a check $3{,}97^2=15{,}7609$, just above the radicand.|La tangente aproxima la raíz cerca del cuadrado perfecto. La variación es negativa porque disminuye el argumento. Como control, $3{,}97^2=15{,}7609$, apenas por encima del radicando.`)
 guida(errore,[T`f(x)=\dfrac1x,\quad x_0=3,\quad h=\dfrac13`,T`f(3)+f'(3)h=\dfrac13-\dfrac1{27}=\dfrac8{27}`,T`f(3+h)=\dfrac3{10}`,T`E=\dfrac3{10}-\dfrac8{27}=\dfrac1{270}`],
 'Calcoliamo prima il valore sulla tangente e poi quello esatto. L’errore è positivo, quindi il valore sulla retta è minore. Sommando l’errore alla stima si ritrova il valore esatto.|First compute the value on the tangent and then the exact value. The positive error means the value on the line is smaller. Adding the error back recovers the exact value.|Calculamos primero el valor sobre la tangente y luego el exacto. El error positivo indica que el valor sobre la recta es menor. Al sumar el error a la estimación se recupera el valor exacto.')
 gruppo(stima)
 sei(1,(a,b)=>[T`f(x)=e^{${a}x},\quad x_0=0,\quad\Delta x=-${dec(b/1000)}`,dec(1-a*b/1000)])
 sei(2,(a,b)=>[T`f(x)=\sqrt x,\quad x_0=${a*a},\quad\Delta x=${dec(2*a*b/100)}`,dec(a+b/100)])
 gruppo(errore)
 sei(2,(a,b)=>[T`f(x)=${b}x^2-${a}x,\quad x_0=${b},\quad h=${dec(a/100)}`,dec(b*a*a/10000)])
 sei(3,(a,b)=>[T`f(x)=\dfrac{${b}}{x},\quad x_0=${a},\quad h=\dfrac1{${a}}`,fr(b,a**3*(a*a+1))])


 parte('marginali','Costi, ricavi e profitto marginali|Marginal cost, revenue and profit|Costes, ingresos y beneficio marginales',['funzioni-marginali','marginale-e-medio'])
 const costo=T`Il costo totale $C$ è in euro. Calcolare il costo marginale in euro per unità alla quantità $q_0$.|Total cost $C$ is in euros. Find marginal cost in euros per unit at output $q_0$.|El coste total $C$ está en euros. Calcular el coste marginal en euros por unidad para la cantidad $q_0$.`
 const profit=T`Dalla domanda inversa $p(q)$ e dal costo totale $C(q)$, entrambi espressi in euro, trovare il profitto marginale in $q_0$.|Given inverse demand $p(q)$ and total cost $C(q)$, both in euros, find marginal profit at $q_0$.|Con la demanda inversa $p(q)$ y el coste total $C(q)$, ambos en euros, hallar el beneficio marginal en $q_0$.`
 guida(costo,[T`C(q)=360+12q+0{,}04q^2,\quad q_0=75`,T`C'(q)=12+0{,}08q`,T`C'(75)=12+0{,}08\cdot75=18`],
 T`Il costo fisso ha derivata nulla. Il costo marginale è di $18$ euro per unità. La variazione esatta per un’unità in più supera la stima di $0{,}04$ euro, pari al termine quadratico dell’incremento.|Fixed cost has zero derivative. Marginal cost is $18$ euros per unit. The exact cost of one additional unit exceeds the estimate by $0{,}04$ euros, the quadratic term in the increment.|El coste fijo tiene derivada nula. El coste marginal es de $18$ euros por unidad. El coste exacto de una unidad adicional supera la estimación en $0{,}04$ euros, el término cuadrático del incremento.`)
 guida(profit,[T`p(q)=82-0{,}4q,\quad C(q)=170+16q+0{,}1q^2,\quad q_0=40`,T`R(q)=qp(q)=82q-0{,}4q^2`,T`\pi'(q)=R'(q)-C'(q)=82-0{,}8q-16-0{,}2q`,T`\pi'(40)=66-40=26`],
 T`Il prezzo dipende dalla quantità, quindi il ricavo marginale differisce dal prezzo. Per controllo, a quaranta unità il ricavo marginale è $50$ e il costo marginale $24$ euro per unità. La differenza è positiva.|Price depends on output, so marginal revenue differs from price. As a check at forty units marginal revenue is $50$ and marginal cost is $24$ euros per unit. The difference is positive.|El precio depende de la cantidad, por lo que el ingreso marginal difiere del precio. Como control, para cuarenta unidades el ingreso marginal es $50$ y el coste marginal $24$ euros por unidad. La diferencia es positiva.`)
 gruppo(costo)
 sei(1,(a,b)=>[T`C(q)=${150*a}+${b+9}q+${dec(a/100)}q^2,\quad q_0=50`,T`C'(50)=${a+b+9}`])
 gruppo(T`Dalla domanda inversa in euro trovare la quantità alla quale il ricavo marginale è nullo e il prezzo è positivo.|Given inverse demand in euros, find output where marginal revenue is zero and price is positive.|Con la demanda inversa en euros, hallar la cantidad con ingreso marginal nulo y precio positivo.`)
 sei(2,(a,b)=>[T`p(q)=${4*a*b}-${dec(a/10)}q`,T`q=${20*b}`])
 gruppo(profit)
 sei(2,(a,b)=>[T`p(q)=${60+2*a}-${dec(a/10)}q,\quad C(q)=${140*b}+${10+b}q+0{,}1q^2,\quad q_0=20`,T`\pi'(20)=${46-2*a-b}`])
 gruppo(T`Per $q>0$ calcolare la derivata del costo medio $\bar C(q)$ alla quantità assegnata. I costi sono in euro.|For $q>0$ find the derivative of average cost $\bar C(q)$ at the given output. Costs are in euros.|Para $q>0$ calcular la derivada del coste medio $\bar C(q)$ en la cantidad dada. Los costes están en euros.`)
 sei(3,(a,b)=>[T`C(q)=${100*a}+${b+6}q+${dec(b/10)}q^2,\quad q_0=20`,T`\bar C'(20)=${fr(2*b-5*a,20)}`])

 parte('elasticita','Elasticità e variazioni del ricavo|Elasticity and changes in revenue|Elasticidad y variaciones del ingreso',['elasticita','elasticita-e-ricavo','approssimazione-lineare'])
 const elast=T`Calcolare l’elasticità della domanda rispetto al prezzo con il suo segno in $p_0$.|Compute the signed price elasticity of demand at $p_0$.|Calcular la elasticidad de la demanda respecto al precio con su signo en $p_0$.`
 const prezzo=T`Per $p>0$ determinare il prezzo al quale la domanda ha elasticità $-1$.|For $p>0$ find the price at which demand has elasticity $-1$.|Para $p>0$ hallar el precio al que la demanda tiene elasticidad $-1$.`
 guida(elast,[T`q_d(p)=270-6p,\qquad p_0=15`,T`q_d(15)=180,\qquad q_d'(15)=-6`,T`\varepsilon(15)=\dfrac{15}{180}(-6)=-\dfrac12`],
 T`La quantità è positiva, dunque si può dividere per la domanda. L’elasticità ha modulo minore di uno e un piccolo aumento di prezzo accresce il ricavo. Derivando direttamente $R(p)=270p-6p^2$ si ottiene ancora $90$ in quel punto.|Quantity is positive so division by demand is valid. Elasticity has magnitude below one and a small price increase raises revenue. Differentiating $R(p)=270p-6p^2$ directly also gives $90$ there.|La cantidad es positiva, así que se puede dividir por la demanda. El módulo de la elasticidad es menor que uno y un pequeño aumento del precio eleva el ingreso. Al derivar directamente $R(p)=270p-6p^2$ también se obtiene $90$ en ese punto.`)
 guida(prezzo,[T`q_d(p)=\dfrac{900}{(p+8)^3}`,T`q_d'(p)=-\dfrac{2700}{(p+8)^4}`,T`\varepsilon(p)=-\dfrac{3p}{p+8}=-1`,T`3p=p+8\Rightarrow p=4`],
 T`Si semplifica il fattore di scala perché moltiplica sia la domanda sia la derivata. La soluzione è positiva. Per controllo $R'(p)=\dfrac{900(8-2p)}{(p+8)^4}$ si annulla allo stesso prezzo.|The scale factor cancels since it multiplies both demand and its derivative. The solution is positive. As a check $R'(p)=\dfrac{900(8-2p)}{(p+8)^4}$ vanishes at the same price.|El factor de escala se cancela porque multiplica tanto la demanda como su derivada. La solución es positiva. Como control, $R'(p)=\dfrac{900(8-2p)}{(p+8)^4}$ se anula al mismo precio.`)
 gruppo(elast)
 sei(1,(a,b)=>[T`q_d(p)=${10*a*(b+1)}-${a}p,\quad p_0=10`,T`\varepsilon(10)=${fr(-1,b)}`])
 sei(2,(a,b)=>[T`q_d(p)=${120*b}e^{-${dec(a/100)}p},\quad p_0=${5*b}`,T`\varepsilon(${5*b})=${fr(-a*b,20)}`])
 gruppo(T`È nota la domanda derivabile e positiva al prezzo $p_0$ con la relativa elasticità. Trovare $R'(p_0)$ per $R(p)=p q_d(p)$.|Given positive differentiable demand and its elasticity at $p_0$ find $R'(p_0)$ for $R(p)=p q_d(p)$.|Conocidas la demanda derivable positiva y su elasticidad en $p_0$, hallar $R'(p_0)$ para $R(p)=p q_d(p)$.`)
 sei(2,(a,b)=>[T`q_d(p_0)=${100*b},\quad \varepsilon(p_0)=-${fr(a,4)}`,T`R'(p_0)=${25*b*(4-a)}`])
 gruppo(prezzo)
 sei(3,(a,b)=>[T`q_d(p)=\dfrac{${240*a}}{(p+${a*b})^{${a+1}}}`,T`p=${b}`])
}
