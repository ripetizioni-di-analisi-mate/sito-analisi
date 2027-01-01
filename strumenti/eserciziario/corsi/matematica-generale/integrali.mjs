export default function({parte,gruppo,es,guida}) {
 const T=String.raw
 const sei=(l,f)=>[2,3,4,5,6,7].forEach((a,i)=>es(l,...f(a,[3,5,2,6,4,3][i],i)))
 const mcd=(a,b)=>b?mcd(b,a%b):a
 const fr=(n,d=1)=>{
   const k=mcd(Math.abs(n),d)
   return d===k?String(n/k):T`${n<0?'-':''}\dfrac{${Math.abs(n)/k}}{${d/k}}`
 }
 const dec=n=>String(Number(n.toFixed(5))).replace('.','{,}')

 const prim=T`Determinare le primitive su ciascun intervallo di continuità. La costante $C$ è arbitraria.|Find all antiderivatives on each interval of continuity. The constant $C$ is arbitrary.|Hallar las primitivas en cada intervalo de continuidad. La constante $C$ es arbitraria.`
 const int=(f,F)=>[T`\int ${f}\,dx`,T`${F}+C`]
 const named=(f,l,u)=>T`\int_{${l}}^{${u}}${f}\,dx`
 const fixed='Calcolare l’integrale definito.|Evaluate the definite integral.|Calcular la integral definida.'
 parte('primitive','Primitive e condizioni iniziali|Antiderivatives and initial conditions|Primitivas y condiciones iniciales',['primitiva','primitive-di-una-funzione','integrali-immediati','integrali-forma-composta'])
 const cond=T`Determinare la primitiva $F$ che soddisfa la condizione assegnata.|Find the antiderivative $F$ satisfying the given condition.|Hallar la primitiva $F$ que satisface la condición dada.`
 guida(prim,[T`\int\left(9x^2-\dfrac4{x^3}\right)dx`,T`9\int x^2\,dx-4\int x^{-3}\,dx`,T`3x^3-4\dfrac{x^{-2}}{-2}+C`,T`3x^3+\dfrac2{x^2}+C`],
 T`Applichiamo la regola delle potenze ai due addendi perché nessun esponente è $-1$. La costante può essere diversa sui due lati di zero. Derivando $2x^{-2}$ si ritrova $-4x^{-3}$.|Use the power rule on both terms since neither exponent is $-1$. The constant may differ on the two sides of zero. Differentiating $2x^{-2}$ recovers $-4x^{-3}$.|Aplicamos la regla de las potencias a ambos términos porque ningún exponente vale $-1$. La constante puede ser distinta a ambos lados de cero. Al derivar $2x^{-2}$ se recupera $-4x^{-3}$.`)
 guida(cond,[T`F'(x)=5e^{2x}+6,\quad F(0)=8`,T`F(x)=\dfrac52e^{2x}+6x+C`,T`\dfrac52+C=8\Rightarrow C=\dfrac{11}2`,T`F(x)=\dfrac52e^{2x}+6x+\dfrac{11}2`],
 T`Dividiamo per la derivata dell’esponente, poi imponiamo il valore iniziale. La continuità su tutta la retta assicura una primitiva e la condizione ne sceglie una sola. Per controllo $F(0)=8$.|Divide by the derivative of the exponent, then impose the initial value. Continuity on the real line ensures existence of an antiderivative and the condition selects just one. As a check $F(0)=8$.|Dividimos por la derivada del exponente y luego imponemos el valor inicial. La continuidad en toda la recta garantiza una primitiva y la condición elige una sola. Como control, $F(0)=8$.`)
 gruppo(prim)
 sei(1,(a,b)=>int(T`(${a+1}x^{${a}}-${2*b}x)`,T`x^{${a+1}}-${b}x^2`))
 sei(2,(a,b)=>int(T`\left(${3*a}\sqrt x+\dfrac{${b}}x\right)`,T`${2*a}x\sqrt x+${b}\ln x`))
 gruppo(cond)
 sei(2,(a,b)=>[T`F'(x)=${a*b}e^{${a}x}-${a},\quad F(0)=${a+b}`,T`F(x)=${b}e^{${a}x}-${a}x+${a}`])
 sei(3,(a,b)=>[T`F'(x)=\dfrac{${2*a}x}{${a}x^2+${b}},\quad F(0)=${a}`,T`F(x)=\ln\left(\dfrac{${a}x^2+${b}}{${b}}\right)+${a}`])

 parte('sostituzione','Cambi di variabile|Changes of variable|Cambios de variable',['integrazione-per-sostituzione','integrali-forma-composta','sostituzione-integrale-definito'])
 const sost=T`Integrare per sostituzione sugli intervalli di continuità.|Integrate by substitution on the intervals of continuity.|Integrar por sustitución en los intervalos de continuidad.`
 guida(sost,[T`\int x\sqrt{3x^2+8}\,dx`,T`u=3x^2+8,\quad du=6x\,dx`,T`\dfrac16\int\sqrt u\,du=\dfrac19u^{\frac32}+C`,T`\dfrac19(3x^2+8)^{\frac32}+C`],
 T`Il radicando è positivo su tutta la retta. Il fattore $x$ permette di riconoscere il differenziale della nuova variabile. Derivando il risultato si ottiene il coefficiente $\dfrac19\cdot\dfrac32\cdot6=1$.|The radicand is positive everywhere. The factor $x$ identifies the differential of the new variable. Differentiating the result gives the coefficient $\dfrac19\cdot\dfrac32\cdot6=1$.|El radicando es positivo en toda la recta. El factor $x$ permite reconocer el diferencial de la nueva variable. Al derivar el resultado se obtiene el coeficiente $\dfrac19\cdot\dfrac32\cdot6=1$.`)
 guida(fixed,[T`\int_0^9\dfrac{\sqrt x}{2+\sqrt x}\,dx`,T`t=\sqrt x,\quad x=t^2,\quad dx=2t\,dt,\quad 0\le t\le3`,T`2\int_0^3\dfrac{t^2}{t+2}\,dt=2\int_0^3\left(t-2+\dfrac4{t+2}\right)dt`,T`\left[t^2-4t+8\ln(t+2)\right]_0^3`,T`8\ln\dfrac52-3`],
 'La sostituzione crescente trasforma entrambi gli estremi. La divisione tra polinomi separa la parte elementare dal termine logaritmico. Il risultato è positivo e inferiore a nove, come previsto perché l’integranda è compresa fra zero e uno.|The increasing substitution transforms both endpoints. Polynomial division separates the polynomial and logarithmic terms. The result is positive and below nine, as expected since the integrand lies between zero and one.|La sustitución creciente transforma ambos extremos. La división de polinomios separa la parte polinómica del término logarítmico. El resultado es positivo y menor que nueve, como corresponde a un integrando entre cero y uno.')
 gruppo(sost)
 sei(1,(a,b)=>int(T`x(${a}x^2+${b})^{${b}}`,T`\dfrac{(${a}x^2+${b})^{${b+1}}}{${2*a*(b+1)}}`))
 sei(2,(a,b)=>int(T`\dfrac{(\ln x+${b})^{${a}}}{x}`,T`\dfrac{(\ln x+${b})^{${a+1}}}{${a+1}}`))
 gruppo(fixed)
 sei(2,(a,b)=>[named(T`\dfrac{x}{x^2+${b}}`,0,a),T`\dfrac12\ln\left(${fr(a*a+b,b)}\right)`])
 sei(3,(a,b)=>[named(T`\dfrac{1}{${a}+\sqrt x}`,0,b*b),T`${2*b}-${2*a}\ln\left(${fr(a+b,a)}\right)`])

 parte('parti','Prodotti e integrazione per parti|Products and integration by parts|Productos e integración por partes',['integrazione-per-parti','formula-fondamentale'])
 const parts='Integrare per parti su ciascun intervallo di continuità.|Integrate by parts on each interval of continuity.|Integrar por partes en cada intervalo de continuidad.'
 guida(parts,[T`\int x e^{-4x}\,dx`,T`u=x,\quad du=dx,\quad dv=e^{-4x}\,dx,\quad v=-\dfrac{e^{-4x}}4`,T`-\dfrac{x e^{-4x}}4+\dfrac14\int e^{-4x}\,dx`,T`-\dfrac{(4x+1)e^{-4x}}{16}+C`],
 'Deriviamo il fattore lineare per ridurne il grado e integriamo l’esponenziale. La formula per parti lascia un integrale immediato. Derivando il prodotto finale i termini senza il fattore lineare si cancellano.|Differentiate the linear factor to reduce its degree and integrate the exponential. The remaining integral is immediate. Differentiating the final product cancels the terms without the linear factor.|Derivamos el factor lineal para reducir su grado e integramos la exponencial. Queda una integral inmediata. Al derivar el producto final se cancelan los términos sin el factor lineal.')
 guida(fixed,[T`\int_1^e x^2\ln x\,dx`,T`u=\ln x,\quad dv=x^2\,dx,\quad du=\dfrac{dx}x,\quad v=\dfrac{x^3}3`,T`\left[\dfrac{x^3}3\ln x\right]_1^e-\dfrac13\int_1^e x^2\,dx`,T`\dfrac{e^3}{3}-\dfrac{e^3-1}{9}=\dfrac{2e^3+1}{9}`],
 T`Il logaritmo è derivabile sull’intervallo positivo. Derivandolo si semplifica una potenza di $x$ nel secondo integrale. L’estremo inferiore contribuisce con il termine positivo $\dfrac19$, anche se il logaritmo lì si annulla.|The logarithm is differentiable on the positive interval. Its derivative cancels one power of $x$ in the second integral. The lower endpoint contributes a positive $\dfrac19$ even though the logarithm vanishes there.|El logaritmo es derivable en el intervalo positivo. Al derivarlo se simplifica una potencia de $x$ en la segunda integral. El extremo inferior aporta el término positivo $\dfrac19$ aunque allí se anula el logaritmo.`)
 gruppo(parts)
 sei(1,(a,b)=>int(T`${a}x e^{x+${b}}`,T`${a}(x-1)e^{x+${b}}`))
 sei(2,(a,b)=>int(T`x^{${a}}\ln(${b}x)`,T`\dfrac{x^{${a+1}}}{${a+1}}\left[\ln(${b}x)-\dfrac1{${a+1}}\right]`))
 gruppo(fixed)
 sei(2,(a,b)=>[named(T`x e^{-${a}x}`,0,b),T`\dfrac{1-${1+a*b}e^{-${a*b}}}{${a*a}}`])
 sei(3,(a,b)=>[named(T`x^2e^{${a}x}`,0,b),T`\dfrac{${a*a*b*b-2*a*b+2}e^{${a*b}}-2}{${a**3}}`])

 parte('razionali','Divisione e fratti semplici|Division and partial fractions|División y fracciones simples',['razionali-primo-grado','razionali-secondo-grado'])
 guida(prim,[T`\int\dfrac{2x^2+x+8}{x+3}\,dx`,T`2x^2+x+8=(2x-5)(x+3)+23`,T`\int\left(2x-5+\dfrac{23}{x+3}\right)dx`,T`x^2-5x+23\ln|x+3|+C`],
 T`Dividiamo perché il grado del numeratore supera quello del denominatore. Il valore assoluto rende il logaritmo utilizzabile su ciascun lato di $-3$. Sostituendo $x=-3$ nel numeratore si ritrova il resto $23$.|Divide since the numerator has higher degree than the denominator. The absolute value makes the logarithm valid on either side of $-3$. Substitution of $x=-3$ in the numerator recovers the remainder $23$.|Dividimos porque el numerador tiene grado mayor que el denominador. El valor absoluto permite usar el logaritmo a ambos lados de $-3$. Al sustituir $x=-3$ en el numerador se recupera el resto $23$.`)
 guida(prim,[T`\int\dfrac{5x-2}{x^2+x-6}\,dx`,T`\dfrac{5x-2}{(x-2)(x+3)}=\dfrac A{x-2}+\dfrac B{x+3}`,T`5x-2=A(x+3)+B(x-2)`,T`x=2\Rightarrow A=\dfrac85,\quad x=-3\Rightarrow B=\dfrac{17}5`,T`\dfrac85\ln|x-2|+\dfrac{17}5\ln|x+3|+C`],
 T`Dopo aver eliminato il denominatore otteniamo un’identità polinomiale, valida anche nelle due radici escluse dalla frazione iniziale. Ciascuna radice isola un coefficiente. Il controllo $A+B=5$ restituisce il coefficiente principale.|Clearing denominators gives a polynomial identity, valid even at the two roots excluded from the original fraction. Each root isolates one coefficient. The check $A+B=5$ recovers the leading coefficient.|Al eliminar el denominador obtenemos una identidad polinómica válida incluso en las dos raíces excluidas de la fracción inicial. Cada raíz aísla un coeficiente. La comprobación $A+B=5$ recupera el coeficiente principal.`)
 gruppo(prim)
 sei(1,(a,b)=>int(T`\dfrac{x+${a+b}}{x+${b}}`,T`x+${a}\ln|x+${b}|`))
 sei(2,(a,b)=>int(T`\dfrac{x^2+${b}}{x-${a}}`,T`\dfrac{x^2}{2}+${a}x+${a*a+b}\ln|x-${a}|`))
 sei(2,(a,b)=>int(T`\dfrac{${a}x+${a*b+a}}{(x+${b})^2}`,T`${a}\ln|x+${b}|-\dfrac{${a}}{x+${b}}`))
 sei(3,(a,b)=>int(T`\dfrac{${a+b}x+${a*b}}{(x-${a})(x+${2*b})}`,T`${a}\ln|x-${a}|+${b}\ln|x+${2*b}|`))


 parte('fondamentale','Somme, media e funzione integrale|Sums, mean value and accumulation functions|Sumas, media y función integral',['somme-di-riemann','proprieta-integrale-definito','teorema-della-media','teorema-fondamentale'])
 const media=T`Determinare il valore medio e tutti i punti $c$ dell’intervallo in cui la funzione lo assume.|Find the average value and all points $c$ in the interval where the function attains it.|Hallar el valor medio y todos los puntos $c$ del intervalo donde la función lo alcanza.`
 const fund=T`Calcolare $F'(x)$ con il teorema fondamentale e la regola della catena.|Find $F'(x)$ using the fundamental theorem and the chain rule.|Calcular $F'(x)$ mediante el teorema fundamental y la regla de la cadena.`
 guida(media,[T`f(x)=x^2+2,\quad [-3,3]`,T`\bar f=\dfrac16\int_{-3}^3(x^2+2)\,dx`,T`\bar f=\dfrac13\left[\dfrac{x^3}{3}+2x\right]_0^3=5`,T`c^2+2=5\Rightarrow c=\pm\sqrt3`],
 'La continuità assicura che il valore medio sia assunto almeno una volta. La funzione è pari, dunque possiamo integrare su metà intervallo e raddoppiare. Entrambe le radici trovate appartengono all’intervallo.|Continuity ensures the average is attained at least once. Evenness allows integration over half the interval followed by doubling. Both roots belong to the interval.|La continuidad asegura que el valor medio se alcanza al menos una vez. La función es par, así que podemos integrar en medio intervalo y duplicar. Ambas raíces pertenecen al intervalo.')
 guida(fund,[T`F(x)=\int_x^{x^2}\dfrac{dt}{1+t^2}`,T`G(u)=\int_0^u\dfrac{dt}{1+t^2},\quad F(x)=G(x^2)-G(x)`,T`G'(u)=\dfrac1{1+u^2}`,T`F'(x)=\dfrac{2x}{1+x^4}-\dfrac1{1+x^2}`],
 T`L’integranda è continua sulla retta. Con un estremo fisso separiamo i due contributi e deriviamo anche gli estremi variabili. In $x=0$ resta soltanto il termine inferiore, con segno negativo.|The integrand is continuous on the real line. Use a fixed endpoint to separate both contributions and differentiate the moving endpoints too. At $x=0$ only the negative lower term remains.|El integrando es continuo en la recta. Con un extremo fijo separamos las dos contribuciones y derivamos también los extremos móviles. En $x=0$ queda solo el término inferior con signo negativo.`)
 gruppo(T`Sapendo che $f$ è continua, calcolare $\int_a^c f(x)\,dx$ con l’additività.|For continuous $f$ use additivity to find $\int_a^c f(x)\,dx$.|Para $f$ continua calcular $\int_a^c f(x)\,dx$ mediante la aditividad.`)
 sei(1,(a,b)=>[T`\int_a^b f(x)\,dx=${a},\qquad\int_c^b f(x)\,dx=${b}`,a-b])
 gruppo(T`Calcolare la somma di Riemann con $n$ intervalli di uguale lunghezza e valutazione agli estremi destri.|Find the Riemann sum with $n$ equal subintervals and right endpoints.|Calcular la suma de Riemann con $n$ intervalos iguales y evaluación en los extremos derechos.`)
 sei(2,(a,b)=>[T`f(x)=${a}x+${b},\quad [0,2],\quad n=${a+1}`,fr(2*(a*(a+2)+b*(a+1)),a+1)])
 gruppo(media)
 sei(2,(a,b)=>[T`f(x)=x^2+${b},\qquad [0,${3*a}]`,T`\bar f=${3*a*a+b},\quad c=${a}\sqrt3`])
 gruppo(fund)
 sei(3,(a,b)=>[T`F(x)=\int_{${a}x}^{x^2}\dfrac{1}{${b}+t^2}\,dt`,T`F'(x)=\dfrac{2x}{${b}+x^4}-\dfrac{${a}}{${b}+${a*a}x^2}`])

 parte('aree','Aree e integrali impropri|Areas and improper integrals|Áreas e integrales impropias',['integrale-e-area','area-tra-curve','impropri-potenze','impropri-esponenziale'])
 const area=T`Calcolare l’area totale compresa fra i due grafici nell’intervallo indicato.|Find the total area between the graphs on the stated interval.|Calcular el área total entre las dos gráficas en el intervalo indicado.`
 const imp=T`Stabilire se l’integrale improprio converge. In caso affermativo calcolarlo.|Determine whether the improper integral converges and, if so, evaluate it.|Decidir si la integral impropia converge y, en tal caso, calcularla.`
 guida(area,[T`y=x^2,\quad y=3x,\quad [0,4]`,T`x^2-3x=x(x-3),\quad x=0,3`,T`A=\int_0^3(3x-x^2)\,dx+\int_3^4(x^2-3x)\,dx`,T`A=\left[\dfrac{3x^2}2-\dfrac{x^3}3\right]_0^3+\left[\dfrac{x^3}3-\dfrac{3x^2}2\right]_3^4`,T`A=\dfrac92+\dfrac{11}6=\dfrac{19}3`],
 T`La retta è sopra la parabola fino a $3$, poi l’ordine si inverte. Sommiamo le due aree positive. L’integrale della differenza con segno avrebbe modulo minore, perché sottrarrebbe la seconda regione.|The line lies above the parabola up to $3$, then their order reverses. Add the two positive areas. The signed difference would have smaller absolute integral because it would subtract the second region.|La recta está por encima de la parábola hasta $3$ y después se invierte el orden. Sumamos las dos áreas positivas. La integral de la diferencia con signo tendría menor módulo porque restaría la segunda región.`)
 guida(imp,[T`\int_3^{+\infty}\dfrac{12}{(x+1)^3}\,dx`,T`\lim_{B\to+\infty}\left[-\dfrac6{(x+1)^2}\right]_3^B`,T`\lim_{B\to+\infty}\left(\dfrac6{16}-\dfrac6{(B+1)^2}\right)`,T`\dfrac38`],
 T`Su ogni intervallo troncato l’integranda è continua. L’estremo superiore dà un termine che tende a zero. Il limite è finito e positivo, come previsto confrontando la coda con $12x^{-3}$.|The integrand is continuous on each truncated interval. The upper endpoint contributes a term tending to zero. The limit is finite and positive, as expected by comparing the tail with $12x^{-3}$.|El integrando es continuo en cada intervalo truncado. El extremo superior da un término que tiende a cero. El límite es finito y positivo, como indica la comparación con $12x^{-3}$ en la cola.`)
 gruppo(area)
 sei(1,(a,b)=>[T`y=${a}x,\quad y=x^2,\quad [0,${a}]`,T`A=${fr(a**3,6)}`])
 sei(2,(a,b)=>[T`y=x^2,\quad y=${a*a},\quad [0,${a+b}]`,T`A=${fr(2*a**3+3*a*b*b+b**3,3)}`])
 gruppo(imp)
 sei(2,(a,b)=>[named(T`\dfrac{${b}}{x^{${fr(a,4)}}}`,1,T`+\infty`),a<=4?T`+\infty`:fr(4*b,a-4)])
 sei(3,(a,b)=>[named(T`(x+${b})e^{-${a}x}`,0,T`+\infty`),fr(1+a*b,a*a)])

 parte('costi','Dal costo marginale ai surplus|From marginal cost to surplus|Del coste marginal a los excedentes',['costo-dal-marginale','surplus'])
 const cost=T`Dal costo fisso e dal costo marginale determinare il costo totale $C(q)$ in euro per $q\ge0$.|Given fixed and marginal costs, find total cost $C(q)$ in euros for $q\ge0$.|Con el coste fijo y el marginal hallar el coste total $C(q)$ en euros para $q\ge0$.`
 const surplus=T`Dalla domanda e dall’offerta inverse per $q\ge0$ trovare la quantità di equilibrio e i surplus del consumatore $S_C$ e del produttore $S_P$ in euro.|Given inverse demand and supply for $q\ge0$, find equilibrium quantity, consumer surplus $S_C$ and producer surplus $S_P$ in euros.|Con la demanda y la oferta inversas para $q\ge0$ hallar la cantidad de equilibrio y los excedentes del consumidor $S_C$ y del productor $S_P$ en euros.`
 guida(cost,[T`C(0)=720,\qquad C'(q)=16+\dfrac{80}{q+4}`,T`C(q)=720+\int_0^q\left(16+\dfrac{80}{x+4}\right)dx`,T`C(q)=720+16q+80[\ln(x+4)]_0^q`,T`C(q)=720+16q+80\ln\left(\dfrac{q+4}4\right)`],
 T`Il costo marginale è continuo per quantità non negative. Integrandolo si ottiene il costo variabile, cui aggiungiamo il costo fisso. In $q=0$ il logaritmo si annulla e si recuperano $720$ euro.|Marginal cost is continuous for nonnegative output. Integration yields variable cost, to which fixed cost is added. At $q=0$ the logarithm vanishes, recovering $720$ euros.|El coste marginal es continuo para cantidades no negativas. La integración da el coste variable, al que sumamos el coste fijo. En $q=0$ el logaritmo se anula y se recuperan $720$ euros.`)
 guida(surplus,[T`p_d(q)=60-q^2,\qquad p_s(q)=15+4q`,T`(q-5)(q+9)=0\Rightarrow q^*=5,\quad p^*=35`,T`S_C=\int_0^5(25-q^2)\,dq=125-\dfrac{125}3=\dfrac{250}3`,T`S_P=\int_0^5(20-4q)\,dq=100-50=50`,T`\int_0^5(45-4q-q^2)\,dq=\dfrac{400}3=\dfrac{250}3+50`],
 'Escludiamo la quantità negativa. Fino all’equilibrio la domanda inversa supera il prezzo di mercato e l’offerta inversa gli resta sotto. Le due differenze positive sommano all’area fra domanda e offerta, che controlliamo con un terzo integrale.|Discard the negative quantity. Up to equilibrium inverse demand exceeds the market price and inverse supply stays below it. The two positive gaps sum to the area between demand and supply, verified by a third integral.|Descartamos la cantidad negativa. Hasta el equilibrio la demanda inversa supera el precio de mercado y la oferta inversa queda por debajo. Las dos diferencias positivas suman el área entre demanda y oferta, comprobada con una tercera integral.')
 gruppo(cost)
 sei(1,(a,b)=>[T`C(0)=${120*a},\qquad C'(q)=${b+8}+${2*a}q`,T`C(q)=${120*a}+${b+8}q+${a}q^2`])
 gruppo(T`Calcolare il costo aggiuntivo in euro per passare dalla produzione $q_1$ a $q_2$ conoscendo il costo marginale.|Given marginal cost, find the additional cost in euros of raising output from $q_1$ to $q_2$.|Conocido el coste marginal, calcular el coste adicional en euros al pasar de $q_1$ a $q_2$.`)
 sei(2,(a,b)=>[T`C'(q)=${b}+3q^2,\qquad q_1=${a},\quad q_2=${a+b}`,T`\Delta C=${b*b+(a+b)**3-a**3}`])
 gruppo(surplus)
 const sol=(q,c,p)=>T`q^*=${q},\qquad S_C=${c},\qquad S_P=${p}`
 sei(2,(a,b)=>[T`p_d(q)=${10+2*a*(a+b)}-${a}q,\quad p_s(q)=10+${b}q`,sol(2*a,2*a**3,2*b*a*a)])
 sei(3,(a,b)=>[T`p_d(q)=${12+3*a*(3*a+b)}-q^2,\quad p_s(q)=12+${b}q`,sol(3*a,18*a**3,fr(9*b*a*a,2))])


 parte('flussi','Medie temporali e flussi attualizzati|Time averages and discounted flows|Medias temporales y flujos descontados',['valore-medio','valore-attuale-flusso','impropri-esponenziale'])
 const medio=T`Un impianto produce $q(t)$ unità all’ora, con $t$ in ore. Determinare la produzione oraria media nell’intervallo indicato.|A plant produces $q(t)$ units per hour with $t$ in hours. Find mean hourly output over the given interval.|Una planta produce $q(t)$ unidades por hora, con $t$ en horas. Hallar la producción media por hora en el intervalo dado.`
 const stream=T`Il flusso continuo $f(t)$ è espresso in euro all’anno e $t$ in anni. Con intensità istantanea annua costante $\delta$ determinare il valore attuale in euro dei pagamenti nell’intervallo indicato.|The continuous cash flow $f(t)$ is in euros per year and $t$ is in years. For constant annual force of interest $\delta$ find the present value in euros of payments over the stated interval.|El flujo continuo $f(t)$ se mide en euros anuales y $t$ en años. Con intensidad instantánea anual constante $\delta$ hallar el valor actual en euros de los pagos del intervalo dado.`
 guida(medio,[T`q(t)=28+8t-t^2,\quad [1,5]`,T`\bar q=\dfrac1{5-1}\int_1^5(28+8t-t^2)\,dt`,T`\bar q=\dfrac14\left[28t+4t^2-\dfrac{t^3}3\right]_1^5`,T`\bar q=\dfrac14\left(112+96-\dfrac{124}3\right)=\dfrac{125}3`],
 T`L’integrale dà la produzione complessiva. Dividiamo per quattro ore, la durata effettiva del periodo. Il risultato è compreso fra le trentacinque e le quarantaquattro unità orarie prodotte rispettivamente al minimo e al massimo.|The integral gives total output. Divide by four hours, the actual duration. The result lies between the minimum and maximum rates of thirty-five and forty-four units per hour.|La integral da la producción total. Dividimos por cuatro horas, la duración efectiva del periodo. El resultado queda entre el mínimo de treinta y cinco y el máximo de cuarenta y cuatro unidades por hora.`)
 guida(stream,[T`f(t)=3200e^{0{,}02t},\qquad\delta=0{,}06,\quad [0,+\infty)`,T`V=\int_0^{+\infty}3200e^{0{,}02t}e^{-0{,}06t}\,dt`,T`V=3200\lim_{T\to+\infty}\left[-25e^{-0{,}04t}\right]_0^T`,T`V=80000`],
 T`Si attualizza ogni pagamento alla data zero. Sottraiamo il tasso di crescita dall’intensità e otteniamo $0{,}04>0$, condizione che assicura la convergenza. Moltiplicando il valore attuale per questa differenza si recupera il flusso iniziale.|Discount every payment to time zero. Subtract the growth rate from the force of interest to obtain $0{,}04>0$, ensuring convergence. Multiplying present value by this difference gives the initial cash flow.|Actualizamos cada pago al instante cero. Restamos la tasa de crecimiento a la intensidad y obtenemos $0{,}04>0$, lo que garantiza la convergencia. Al multiplicar el valor actual por esta diferencia se recupera el flujo inicial.`)
 gruppo(medio)
 sei(1,(a,b)=>[T`q(t)=${10*a}+${b}t,\quad [1,${2*a+1}]`,T`\bar q=${10*a+b*(a+1)}`])
 gruppo(stream)
 sei(2,(a,b)=>[T`f(t)=${500*a*b},\quad\delta=${dec(a/100)},\quad [${b},${b+3}]`,T`V=${50000*b}(e^{-${dec(a*b/100)}}-e^{-${dec(a*(b+3)/100)}})`])
 sei(2,(a,b)=>[T`f(t)=${500*a*b}e^{${dec(a/100)}t},\quad\delta=${dec((a+b)/100)},\quad [0,+\infty)`,T`V=${50000*a}`])
 sei(3,(a,b)=>[T`f(t)=${100*a}+${b}t,\quad\delta=${dec(a/100)},\quad [0,+\infty)`,T`V=${fr(10000*(a*a+b),a*a)}`])
}
