export default function({parte,gruppo,es,guida}) {
 const T=String.raw
 const sei=(l,f)=>[2,3,4,5,6,7].forEach((a,i)=>es(l,...f(a,[3,5,2,6,4,3][i],i)))
 const mcd=(a,b)=>b?mcd(b,a%b):a
 const fr=(n,d=1)=>{
   const k=mcd(Math.abs(n),d)
   return d===k?String(n/k):T`${n<0?'-':''}\dfrac{${Math.abs(n)/k}}{${d/k}}`
 }
 const dec=n=>String(Number(n.toFixed(5))).replace('.','{,}')

 const minmax=T`Trovare le ascisse dei punti di minimo e massimo relativi. Gli indici $\min,\max$ indicano il tipo di estremo.|Find the abscissas of the local minimum and maximum. The subscripts $\min,\max$ indicate the type of extremum.|Hallar las abscisas de los puntos de mínimo y máximo relativos. Los subíndices $\min,\max$ indican el tipo de extremo.`
 const ext=(l,r)=>T`x_{\min}=${l},\quad x_{\max}=${r}`
 const fl=T`Determinare le ascisse di tutti i flessi.|Find the abscissas of all inflection points.|Determinar las abscisas de todos los puntos de inflexión.`
 const inter=(l,r)=>T`\left(${l},${r}\right)`
 const out=(l,r)=>T`(-\infty,${l})\cup(${r},+\infty)`
 const lines=(...z)=>T`\begin{gathered}${z.join(T`\\`)}\end{gathered}`
 parte('estremi','Estremi relativi e punti stazionari|Local extrema and stationary points|Extremos relativos y puntos estacionarios',['punti-candidati','criterio-derivata-prima','criterio-derivata-seconda'])
 guida(minmax,[T`f(x)=x^3-3x^2-24x+5`,T`f'(x)=3(x^2-2x-8)=3(x+2)(x-4)`,T`f''(x)=6x-6`,T`f''(-2)=-18,\qquad f''(4)=18`,ext(4,-2)],
 T`Il polinomio è derivabile su tutta la retta e gli estremi locali possono trovarsi soltanto dove la derivata è nulla. La derivata seconda distingue i due casi. Come controllo, $f'$ passa da positiva a negativa in $-2$ e da negativa a positiva in $4$.|The polynomial is differentiable everywhere, so local extrema can occur only where its derivative vanishes. The second derivative distinguishes the two cases. As a check $f'$ changes from positive to negative at $-2$ and from negative to positive at $4$.|El polinomio es derivable en toda la recta, así que los extremos locales solo pueden estar donde se anula la derivada. La segunda derivada distingue ambos casos. Como control, $f'$ pasa de positiva a negativa en $-2$ y de negativa a positiva en $4$.`)
 const flat=T`Classificare il punto stazionario di ascissa $x_0$ come minimo, massimo o flesso orizzontale.|Classify the stationary point at $x_0$ as a minimum, maximum or stationary inflection.|Clasificar el punto estacionario de abscisa $x_0$ como mínimo, máximo o inflexión horizontal.`
 const infl=[T`\text{flesso orizzontale}`,T`\text{stationary inflection}`,T`\text{inflexión horizontal}`]
 guida(flat,[T`f(x)=(x+1)^3(x-5),\quad x_0=-1`,T`f'(x)=(x+1)^2(4x-14)`,T`f''(x)=12(x+1)(x-2)`,T`f'(-1)=f''(-1)=0`,infl],
 T`Vicino a $-1$ la derivata prima è negativa da entrambe le parti, perché il fattore quadratico è positivo fuori dal punto. La derivata seconda cambia segno, dunque la concavità cambia e la tangente è orizzontale.|Near $-1$ the first derivative is negative on both sides because the squared factor is positive away from the point. The second derivative changes sign, so concavity changes and the tangent is horizontal.|Cerca de $-1$ la primera derivada es negativa a ambos lados porque el factor cuadrático es positivo fuera del punto. La segunda derivada cambia de signo, así que cambia la concavidad y la tangente es horizontal.`)
 gruppo(minmax)
 sei(1,(a,b)=>[T`f(x)=x^3-${3*a*a}x-${b}`,ext(a,-a)])
 sei(2,(a,b)=>[T`f(x)=-(x-${a})^3+${3*b*b}(x-${a})`,ext(a-b,a+b)])
 gruppo(flat)
 sei(2,(a,b,i)=>[T`f(x)=${i%2?'-':''}(x-${a})^{${i%3?4:5}}+${b},\quad x_0=${a}`,i%3?i%2?T`\max`:T`\min`:infl])
 gruppo(minmax)
 sei(3,(a,b)=>[T`f(x)=(x+${b})^2e^{-${a}x}`,ext(-b,fr(2-a*b,a))])

 parte('concavita','Convessità e cambi di concavità|Convexity and changes in concavity|Convexidad y cambios de concavidad',['convessita-derivata-seconda','punto-di-flesso','condizioni-flesso'])
 const pos=T`Determinare dove $f''(x)>0$.|Determine where $f''(x)>0$.|Determinar dónde $f''(x)>0$.`
 guida(pos,[T`f(x)=x^4+4x^3-18x^2+2x`,T`f'(x)=4x^3+12x^2-36x+2`,T`f''(x)=12(x^2+2x-3)=12(x+3)(x-1)`,out(-3,1)],
 T`La derivata seconda è un trinomio con coefficiente principale positivo. È positiva all’esterno delle radici e negativa fra esse. Per esempio $f''(0)=-36$ conferma il segno nell’intervallo interno.|The second derivative is a quadratic with positive leading coefficient. It is positive outside the roots and negative between them. For instance $f''(0)=-36$ confirms the sign on the middle interval.|La segunda derivada es un trinomio de coeficiente principal positivo. Es positiva fuera de las raíces y negativa entre ellas. Por ejemplo $f''(0)=-36$ confirma el signo en el intervalo interior.`)
 guida(fl,[T`f(x)=(x-4)e^{2x}`,T`f'(x)=(2x-7)e^{2x}`,T`f''(x)=(4x-12)e^{2x}`,T`f''(2)<0<f''(4),\quad x_F=3`],
 'Dopo due applicazioni della regola del prodotto resta un fattore lineare moltiplicato per un esponenziale positivo. Il fattore lineare si annulla una volta sola e cambia segno, quindi il punto è un flesso.|Applying the product rule twice leaves a linear factor times a positive exponential. The linear factor vanishes just once and changes sign, so this is an inflection point.|Tras aplicar dos veces la regla del producto queda un factor lineal por una exponencial positiva. El factor lineal se anula una sola vez y cambia de signo, luego el punto es de inflexión.')
 gruppo(pos)
 sei(1,(a,b)=>[T`f(x)=${a}x^3-${3*a*b}x^2+${a+b}x`,T`(${b},+\infty)`])
 sei(2,(a,b)=>[T`f(x)=${6*a*a}x^2-x^4-${b}x`,inter(-a,a)])
 gruppo(fl)
 sei(2,(a,b)=>[T`f(x)=(x+${a})^5-${10*b*b}(x+${a})^3`,T`x=-${a},\quad x=-${a}\pm ${b}\sqrt3`])
 sei(3,(a,b)=>[T`f(x)=\ln(x^2+${a*a})+${b}x`,T`x=\pm ${a}`])

 parte('razionali','Asintoti e studio di funzioni razionali|Asymptotes and rational function analysis|Asíntotas y estudio de funciones racionales',['schema-studio-di-funzione','funzioni-pari-dispari','criterio-derivata-prima','convessita-derivata-seconda'])
 const asint='Determinare le equazioni degli asintoti verticali e obliqui.|Find the equations of all vertical and slant asymptotes.|Determinar las ecuaciones de las asíntotas verticales y oblicuas.'
 const full=T`Trovare dominio, asintoti e ascisse degli estremi relativi. Indicare gli insiemi $I_1,I_2$ in cui, rispettivamente, $f'>0$ e $f''>0$.|Find the domain, asymptotes and abscissas of local extrema. Give the sets $I_1,I_2$ where $f'>0$ and $f''>0$, respectively.|Hallar dominio, asíntotas y abscisas de los extremos relativos. Indicar los conjuntos $I_1,I_2$ donde se cumplen, respectivamente, $f'>0$ y $f''>0$.`
 guida(asint,[T`f(x)=\dfrac{3x^2-2x+6}{x-2}`,T`f(x)=3x+4+\dfrac{14}{x-2}`,T`\lim_{x\to2^\pm}f(x)=\pm\infty`,T`\lim_{x\to\pm\infty}(f(x)-3x-4)=0`,T`x=2,\qquad y=3x+4`],
 'La divisione tra polinomi separa la retta dal resto. La frazione residua diverge con segni opposti ai due lati del polo e tende a zero a entrambe le estremità. Moltiplicando per il denominatore si recupera il numeratore iniziale.|Polynomial division separates the line from the remainder. The remaining fraction diverges with opposite signs on either side of the pole and vanishes at both infinities. Multiplying back by the denominator recovers the original numerator.|La división de polinomios separa la recta del resto. La fracción residual diverge con signos opuestos a ambos lados del polo y tiende a cero en ambos infinitos. Al multiplicar por el denominador se recupera el numerador inicial.')
 guida(full,[T`f(x)=\dfrac{x^2+6x+13}{x+3}`,T`f(x)=x+3+\dfrac4{x+3},\quad D=\mathbb R\setminus\{-3\}`,T`x=-3,\qquad y=x+3`,T`f'(x)=\dfrac{(x+5)(x+1)}{(x+3)^2},\qquad f''(x)=\dfrac8{(x+3)^3}`,T`I_1=(-\infty,-5)\cup(-1,+\infty),\quad I_2=(-3,+\infty)`,ext(-1,-5)],
 T`La frazione residua diverge nel punto escluso e tende a zero all’infinito. Il segno di $f'$ passa da positivo a negativo nella prima radice e viceversa nella seconda. La concavità cambia attraversando $-3$, ma lì manca un punto del grafico.|The remainder diverges at the excluded point and vanishes at infinity. The sign of $f'$ changes from positive to negative at the first root and conversely at the second. Concavity changes across $-3$, but there is no graph point there.|La fracción residual diverge en el punto excluido y tiende a cero en el infinito. El signo de $f'$ pasa de positivo a negativo en la primera raíz y al revés en la segunda. La concavidad cambia al cruzar $-3$, pero allí falta un punto de la gráfica.`)
 gruppo(T`Calcolare il dominio e gli zeri reali della funzione.|Find the domain and real zeros of the function.|Calcular el dominio y los ceros reales de la función.`)
 sei(1,(a,b)=>[T`f(x)=\dfrac{x^2-${a*a}}{x-${a+b}}`,T`D=\mathbb R\setminus\{${a+b}\},\quad x=\pm ${a}`])
 gruppo(asint)
 sei(2,(a,b)=>[T`f(x)=\dfrac{${a}x^2+${b}}{x-${b}}`,T`x=${b},\quad y=${a}x+${a*b}`])
 gruppo(T`Indicare se la funzione è pari o dispari e determinare la sua immagine reale.|State whether the function is even or odd and find its real range.|Indicar si la función es par o impar y hallar su imagen real.`)
 sei(2,(a,b,i)=>[T`f(x)=\dfrac{${2*a*b}x${i%2?'^2':''}}{x^2+${a*a}}`,i%2?['pari','even','par'].map(s=>T`\text{${s}},\quad [0,${2*a*b})`):['dispari','odd','impar'].map(s=>T`\text{${s}},\quad [-${b},${b}]`)])
 gruppo(full)
 sei(3,(a,b)=>[T`f(x)=\dfrac{x^2-${2*a}x+${a*a+b*b}}{x-${a}}`,lines(T`D=\mathbb R\setminus\{${a}\},\quad x=${a},\ y=x-${a}`,ext(a+b,a-b),T`I_1=${out(a-b,a+b)},\quad I_2=(${a},+\infty)`)])


 parte('trascendenti','Esponenziali e logaritmi|Exponential and logarithmic functions|Exponenciales y logaritmos',['schema-studio-di-funzione','criterio-derivata-prima','condizioni-flesso','unico-punto-stazionario'])
 const punto=T`Determinare il punto di massimo assoluto con entrambe le coordinate.|Find both coordinates of the global maximum point.|Hallar las dos coordenadas del punto de máximo absoluto.`
 const log=T`Sul dominio $x>0$ trovare lo zero, l’ascissa di massimo, il flesso e gli asintoti.|For $x>0$ find the zero, the abscissa of the maximum, the inflection point and all asymptotes.|Para $x>0$ hallar el cero, la abscisa del máximo, el punto de inflexión y las asíntotas.`
 guida(punto,[T`f(x)=(2x+5)e^{-x}`,T`f'(x)=(-2x-3)e^{-x}`,T`f'(x)>0\iff x<-\dfrac32`,T`f\left(-\dfrac32\right)=2e^{\frac32}`,T`\left(-\dfrac32,2e^{\frac32}\right)`],
 T`Il fattore esponenziale conserva il segno positivo. La funzione cresce fino al punto stazionario e decresce dopo, quindi il massimo è assoluto. A destra la funzione tende a zero e a sinistra a $-\infty$, in accordo con la classificazione.|The exponential factor stays positive. The function increases up to the stationary point and decreases afterwards, so the maximum is global. The right limit is zero and the left limit is $-\infty$, consistent with the classification.|El factor exponencial se mantiene positivo. La función crece hasta el punto estacionario y decrece después, de modo que el máximo es absoluto. A la derecha tiende a cero y a la izquierda a $-\infty$, de acuerdo con la clasificación.`)
 guida(log,[T`f(x)=\dfrac{\ln x-1}x`,T`x_0=e,\qquad \lim_{x\to0^+}f=-\infty,\quad\lim_{x\to+\infty}f=0`,T`f'(x)=\dfrac{2-\ln x}{x^2},\qquad f''(x)=\dfrac{2\ln x-5}{x^3}`,T`x_{\max}=e^2,\quad F=\left(e^{\frac52},\dfrac{3}{2e^{\frac52}}\right)`,T`x=0,\quad y=0`],
 T`Lo zero si ottiene annullando il numeratore. Il logaritmo cresce meno di $x$ all’infinito. Sul dominio i denominatori delle derivate sono positivi, quindi i segni cambiano alle radici dei numeratori. Il flesso cade dopo il massimo.|Set the numerator to zero for the root. The logarithm grows more slowly than $x$ at infinity. Both derivative denominators are positive, so signs change at the numerator roots. The inflection point follows the maximum.|El cero se obtiene anulando el numerador. El logaritmo crece más despacio que $x$ en el infinito. Los denominadores de las derivadas son positivos, por lo que los signos cambian en las raíces de los numeradores. La inflexión queda después del máximo.`)
 gruppo(punto)
 sei(1,(a,b)=>[T`f(x)=${a}e^{-(x-${b})^2}`,inter(b,a)])
 sei(2,(a,b)=>{const u=a===4?8:a;return [T`f(x)=(x+${u})e^{-${b}x}`,inter(fr(1-u*b,b),T`\dfrac{e^{${u*b-1}}}{${b}}`)]})
 gruppo(T`Per $x>0$ ricavare l’ascissa del minimo assoluto e il valore minimo.|For $x>0$ find the abscissa of the global minimum and its value.|Para $x>0$ hallar la abscisa del mínimo absoluto y el valor mínimo.`)
 sei(2,(a,b)=>[T`f(x)=${b}x-${a*b}\ln x`,T`x_{\min}=${a},\quad f_{\min}=${a*b}(1-\ln ${a})`])
 gruppo(log)
 sei(3,(a,b)=>[T`f(x)=\dfrac{${b}(\ln x-${a})}{x}`,lines(T`x_0=e^{${a}},\quad x_{\max}=e^{${a+1}},\quad x=0,\ y=0`,T`F=\left(e^{${fr(2*a+3,2)}},\dfrac{${3*b}}{2e^{${fr(2*a+3,2)}}}\right)`)])

 parte('chiuso','Estremi assoluti su un intervallo chiuso|Absolute extrema on a closed interval|Extremos absolutos en un intervalo cerrado',['estremi-intervallo-chiuso','massimi-minimi-assoluti','punti-candidati'])
 const closed=T`Trovare i valori minimo $m$ e massimo $M$ sull’intervallo indicato.|Find the minimum value $m$ and maximum value $M$ over the stated interval.|Hallar los valores mínimo $m$ y máximo $M$ en el intervalo indicado.`
 const mm=(m,M)=>T`m=${m},\quad M=${M}`
 guida(closed,[T`f(x)=|x^2-9|,\quad [-1,4]`,T`f(x)=\begin{cases}9-x^2 &-1\le x\le 3\\ x^2-9 &3<x\le 4\end{cases}`,T`f(-1)=8,\quad f(0)=9,\quad f(3)=0,\quad f(4)=7`,mm(0,9)],
 T`La continuità sul compatto assicura entrambi gli estremi. Ai due estremi dell’intervallo aggiungiamo il punto stazionario $0$ e il punto angoloso $3$. Il minimo nullo concorda con la non negatività del valore assoluto.|Continuity on a compact interval guarantees both extrema. Besides the endpoints include the stationary point $0$ and the corner $3$. The zero minimum agrees with the nonnegativity of the absolute value.|La continuidad en el compacto garantiza ambos extremos. A los extremos del intervalo añadimos el punto estacionario $0$ y el punto anguloso $3$. El mínimo nulo concuerda con la no negatividad del valor absoluto.`)
 guida(closed,[T`f(x)=x^2e^{-x},\quad [1,4]`,T`f'(x)=x(2-x)e^{-x}`,T`f(1)=e^{-1},\quad f(2)=4e^{-2},\quad f(4)=16e^{-4}`,T`e^3>16\Rightarrow f(4)<f(1)`,mm('16e^{-4}','4e^{-2}')],
 T`Il solo punto stazionario interno è $2$. La derivata passa da positiva a negativa, dunque il massimo è lì. Il minimo va cercato fra gli estremi. Il confronto si verifica anche usando $e>2{,}6$.|The only interior stationary point is $2$. The derivative changes from positive to negative, giving the maximum there. Compare the endpoints for the minimum. The inequality also follows from $e>2{,}6$.|El único punto estacionario interior es $2$. La derivada pasa de positiva a negativa, por tanto allí está el máximo. El mínimo se busca en los extremos. La comparación también se verifica usando $e>2{,}6$.`)
 gruppo(closed)
 sei(1,(a,b)=>[T`f(x)=(x-${a})^2-${b},\quad [0,${2*a+1}]`,mm(-b,(a+1)**2-b)])
 sei(2,(a,b)=>[T`f(x)=|x-${a}|+${b}x,\quad [0,${2*a}]`,mm(a,a+2*a*b)])
 sei(2,(a,b)=>[T`f(x)=x^3-${3*a*a}x+${b},\quad [-${2*a},${a}]`,mm(b-2*a**3,b+2*a**3)])
 sei(3,(a,b)=>[T`f(x)=x+\dfrac{${a*a}}x+${b},\quad [1,${a*a+1}]`,mm(2*a+b,fr((a*a+1+b)*(a*a+1)+a*a,a*a+1))])

 parte('geometria','Ottimizzazione geometrica|Geometric optimisation|Optimización geométrica',['metodo-ottimizzazione','unico-punto-stazionario','criterio-derivata-seconda'])
 const box=T`Da un foglio quadrato di lato $L$ si rimuovono ai quattro angoli quadrati di lato $x$ e si piegano i bordi. Trovare $x$ e il volume massimo della scatola aperta. Misure in centimetri e centimetri cubi.|Take a square sheet of side $L$, remove squares of side $x$ from its corners and fold the edges up. Find $x$ and the maximum open box volume. Use centimetres and cubic centimetres.|De una lámina cuadrada de lado $L$ se cortan cuadrados de lado $x$ en las esquinas y se pliegan los bordes. Hallar $x$ y el volumen máximo de la caja abierta. Usar centímetros y centímetros cúbicos.`
 const next=T`Fra i punti della parabola indicata trovare quelli a distanza minima dal punto $P$.|Find the points on the given parabola closest to $P$.|Entre los puntos de la parábola dada hallar los más cercanos a $P$.`
 guida(box,[T`L=54\,\mathrm{cm}`,T`V(x)=x(54-2x)^2,\quad 0\le x\le27`,T`V'(x)=(54-2x)(54-6x)`,T`V(0)=V(27)=0,\quad V(9)=9\cdot36^2`,T`x=9\,\mathrm{cm},\qquad V_{\max}=11664\,\mathrm{cm^3}`],
 T`La base perde due strisce per lato e l’altezza coincide con il taglio. Includiamo i due casi degeneri solo per confrontare i volumi. L’unico candidato interno produce un volume positivo e lascia un lato di base pari a $36$ centimetri.|The base loses two strips along each dimension and the height equals the cut size. Include the two degenerate cases only to compare volumes. The only interior candidate gives a positive volume and a base side of $36$ centimetres.|La base pierde dos franjas en cada dimensión y la altura coincide con el corte. Incluimos los dos casos degenerados solo para comparar volúmenes. El único candidato interior da volumen positivo y deja una base de lado $36$ centímetros.`)
 guida(next,[T`y=x^2,\quad P=\left(0,\dfrac32\right)`,T`D(x)=d^2=x^2+\left(x^2-\dfrac32\right)^2`,T`D'(x)=4x(x^2-1)=0\iff x\in\{-1,0,1\}`,T`D(0)=\dfrac94,\qquad D(\pm1)=\dfrac54`,T`(-1,1),\qquad (1,1)`],
 'Il quadrato conserva l’ordine delle distanze non negative. Poiché la distanza cresce senza limite ai due estremi della retta, basta confrontare i valori stazionari. La simmetria della parabola spiega la coppia di minimi.|Squaring preserves the order of nonnegative distances. Since distance grows without bound in either direction, it suffices to compare stationary values. Symmetry of the parabola accounts for the two minima.|Elevar al cuadrado conserva el orden de las distancias no negativas. La distancia crece sin límite en ambas direcciones, así que basta comparar los valores estacionarios. La simetría de la parábola explica los dos mínimos.')
 gruppo(T`Tra i rettangoli di perimetro $P$ trovare l’area massima in metri quadrati.|Find the maximum area in square metres of a rectangle with perimeter $P$.|Entre los rectángulos de perímetro $P$ hallar el área máxima en metros cuadrados.`)
 sei(1,(a,b)=>[T`P=${4*(a+8)}\,\mathrm m`,T`A_{\max}=${(a+8)**2}\,\mathrm{m^2}`])
 gruppo(box)
 sei(2,(a,b)=>[T`L=${6*a}\,\mathrm{cm}`,T`x=${a}\,\mathrm{cm},\qquad V_{\max}=${16*a**3}\,\mathrm{cm^3}`])
 gruppo(T`Un rettangolo di base $x$ e altezza $y$ ha il vertice opposto all’origine sulla retta indicata e lati sugli assi positivi. Calcolare $x,y$ per l’area massima.|A rectangle of width $x$ and height $y$ has its corner opposite the origin on the given line and two sides on the positive axes. Find $x,y$ for maximum area.|Un rectángulo de base $x$ y altura $y$ tiene el vértice opuesto al origen sobre la recta dada y dos lados sobre los ejes positivos. Hallar $x,y$ para el área máxima.`)
 sei(2,(a,b)=>[T`${a}x+${b}y=${2*a*b}`,T`x=${b},\qquad y=${a}`])
 gruppo(next)
 sei(3,(a,b)=>[T`y=x^2+${b},\quad P=\left(0,${fr(2*a*a+2*b+1,2)}\right)`,T`(\pm ${a},${a*a+b})`])


 parte('profitto','Profitto e vincoli di capacità|Profit and capacity constraints|Beneficio y restricciones de capacidad',['profitto-massimo','estremi-intervallo-chiuso'])
 const profit=T`L’impresa produce una quantità continua $q\ge0$. Dal ricavo e dal costo totale in euro trovare la quantità ottima $q^*$ e il profitto massimo.|A firm produces a continuous quantity $q\ge0$. Given revenue and total cost in euros, find optimal output $q^*$ and maximum profit.|La empresa produce una cantidad continua $q\ge0$. Con el ingreso y el coste total en euros hallar la cantidad óptima $q^*$ y el beneficio máximo.`
 const cap=T`La capacità massima è $K$. Trovare la quantità continua $q\in[0,K]$ che massimizza il profitto assegnato in euro.|Maximum capacity is $K$. Find the continuous output $q\in[0,K]$ that maximises the given profit in euros.|La capacidad máxima es $K$. Hallar la cantidad continua $q\in[0,K]$ que maximiza el beneficio dado en euros.`
 guida(profit,[T`R(q)=74q,\qquad C(q)=2q^2+18q+130`,T`\pi(q)=56q-2q^2-130`,T`\pi'(q)=56-4q=0\iff q=14`,T`\pi''(q)=-4<0,\qquad R'(14)=C'(14)=74`,T`q^*=14,\qquad\pi_{\max}=262`],
 T`Il profitto si ottiene sottraendo il costo al ricavo. È strettamente concavo e il punto stazionario è ammissibile, quindi il massimo è globale. La produzione nulla darebbe una perdita di $130$ euro.|Subtract cost from revenue for profit. It is strictly concave and the stationary point is feasible, so the maximum is global. Zero output would give a loss of $130$ euros.|Restamos el coste al ingreso para obtener el beneficio. Es estrictamente cóncavo y el punto estacionario es admisible, por tanto el máximo es global. La producción nula daría una pérdida de $130$ euros.`)
 guida(cap,[T`\pi(q)=-q^3+12q^2-21q-18,\qquad K=6`,T`\pi'(q)=-3(q-1)(q-7)`,T`\{1,7\}\cap(0,6)=\{1\}`,T`\pi(0)=-18,\quad\pi(1)=-28,\quad\pi(6)=72`,T`q^*=6`],
 T`Sul segmento chiuso confrontiamo gli estremi e i punti stazionari interni. La radice $7$ supera la capacità. Il profitto cresce da $1$ fino a $6$ e supera quello della produzione nulla, quindi conviene usare tutta la capacità.|Compare endpoints and interior stationary points on the closed interval. The root $7$ exceeds capacity. Profit rises from $1$ to $6$ and exceeds profit at zero output, so full capacity is optimal.|En el intervalo cerrado comparamos los extremos y los puntos estacionarios interiores. La raíz $7$ supera la capacidad. El beneficio crece desde $1$ hasta $6$ y supera el de producción nula, así que conviene usar toda la capacidad.`)
 gruppo(profit)
 sei(1,(a,b)=>[T`R(q)=${8+4*a*b}q,\quad C(q)=${a}q^2+8q+${a*b}`,T`q^*=${2*b},\quad\pi_{\max}=${4*a*b*b-a*b}`])
 gruppo(cap)
 sei(2,(a,b,i)=>[T`\pi(q)=-${a}q^2+${4*a*b}q-${b},\quad K=${2*b+(i%2?3:-1)}`,T`q^*=${2*b-(i%2?0:1)}`])
 gruppo(T`Il costo in euro è $C(q)$ e il prezzo costante è $p$. Per $q\ge0$ continua trovare il prezzo che rende massimo il profitto alla quantità indicata.|Cost in euros is $C(q)$ and the constant price is $p$. For continuous $q\ge0$ find the price making the stated output profit maximising.|El coste en euros es $C(q)$ y el precio constante es $p$. Para $q\ge0$ continua hallar el precio que hace óptima la cantidad indicada para el beneficio.`)
 sei(2,(a,b)=>[T`C(q)=\dfrac{q^3}{3}+${a}q+${30*b},\qquad q^*=${b}`,T`p=${b*b+a}`])
 gruppo(cap)
 sei(3,(a,b)=>[T`\pi(q)=-q^3+${3*(a+3)}q^2-${12*a+24}q-${b},\quad K=${2*a+3}`,T`q^*=${2*a+3}`])

 parte('ricavi','Costo medio e ricavo massimo|Average cost and maximum revenue|Coste medio e ingreso máximo',['costo-medio-minimo','ricavo-massimo'])
 const avg=T`Per quantità continue $q>0$ trovare il punto di minimo del costo medio, indicando quantità e costo medio in euro per unità.|For continuous output $q>0$ find the minimum point of average cost, giving quantity and average cost in euros per unit.|Para cantidades continuas $q>0$ hallar el punto de mínimo del coste medio, indicando cantidad y coste medio en euros por unidad.`
 const rev=T`Dalla domanda ricavare il prezzo che massimizza $R(p)=p q_d(p)$ per $p\ge0$ con domanda non negativa.|Use demand to find the price maximising $R(p)=p q_d(p)$ for $p\ge0$ with nonnegative demand.|Con la demanda dada hallar el precio que maximiza $R(p)=p q_d(p)$ para $p\ge0$ con demanda no negativa.`
 guida(avg,[T`C(q)=3q^2+7q+432`,T`\bar C(q)=3q+7+\dfrac{432}q`,T`\bar C'(q)=3-\dfrac{432}{q^2}=0\iff q=12`,T`\bar C''(q)=\dfrac{864}{q^3}>0`,T`q^*=12,\qquad\bar C_{\min}=79=C'(12)`],
 'Dividiamo il costo totale per la quantità positiva. La derivata seconda del costo medio è positiva su tutto il dominio e assicura il minimo globale. Come verifica, costo medio e costo marginale coincidono nella soluzione.|Divide total cost by positive output. The second derivative of average cost is positive throughout, ensuring a global minimum. As a check, average and marginal costs coincide at the solution.|Dividimos el coste total por la cantidad positiva. La segunda derivada del coste medio es positiva en todo el dominio y garantiza el mínimo global. Como comprobación, el coste medio coincide con el marginal en la solución.')
 guida(rev,[T`q_d(p)=640e^{-0{,}08p}`,T`R(p)=640p\,e^{-0{,}08p}`,T`R'(p)=640e^{-0{,}08p}(1-0{,}08p)`,T`p^*=12{,}5,\qquad \varepsilon(p^*)=-0{,}08\cdot12{,}5=-1`],
 T`Il ricavo cresce fino al prezzo stazionario e decresce dopo perché il fattore esponenziale resta positivo. A quel prezzo la domanda è ancora positiva e l’elasticità unitaria in modulo conferma la condizione $R'=0$.|Revenue increases up to the stationary price and falls thereafter because the exponential stays positive. Demand is still positive at that price and unit elasticity in magnitude confirms $R'=0$.|El ingreso crece hasta el precio estacionario y decrece después porque la exponencial sigue positiva. La demanda sigue siendo positiva en ese precio y la elasticidad unitaria en módulo confirma $R'=0$.`)
 gruppo(rev)
 sei(1,(a,b)=>[T`q_d(p)=${20*a*b}-${a}p`,T`p^*=${10*b}`])
 gruppo(avg)
 sei(2,(a,b)=>[T`C(q)=${b}q^2+${a+5}q+${b*a*a}`,T`q^*=${a},\qquad \bar C_{\min}=${2*a*b+a+5}`])
 gruppo(rev)
 sei(2,(a,b)=>[T`q_d(p)=${3*a*a*b}-${b}p^2`,T`p^*=${a}`])
 gruppo(avg)
 sei(3,(a,b)=>[T`C(q)=${a}q^3+${a+b}q+${2*a*b**3}`,T`q^*=${b},\qquad \bar C_{\min}=${3*a*b*b+a+b}`])
}
