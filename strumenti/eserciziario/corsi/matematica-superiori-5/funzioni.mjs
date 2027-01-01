export default function(banca){
 const {parte,gruppo,es,guida}=banca
 const T=String.raw
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a)
 function q(a,b=1,p=''){
   if(!b)throw Error('Denominatore nullo')
   if(!a)return '0'
   const g=gcd(a,b)*Math.sign(b)
   a/=g;b/=g
   const n=(p&&Math.abs(a)===1?'':Math.abs(a))+p
   return (a<0?'-':'')+(b===1?n:T`\frac{${n}}{${b}}`)
 }
 const pi=(a,b=1)=>q(a,b,T`\pi`)
 const rows=(...z)=>T`\begin{gathered}${z.join('\\\\')}\end{gathered}`

 const set=(...z)=>T`\left\{${z.join(',')}\right\}`
 const pair=(a,b)=>T`\left(${a},${b}\right)`
 const lr=(a,b)=>T`${a},\qquad ${b}`
 const dati=[[11,5],[15,3],[12,8],[13,4],[17,6],[14,7]]
 function s(l,ask,fn,steps,note){
   gruppo(ask)
   for(const [a,b] of dati)es(l,...fn(a,b,a+b))
   if(steps){
     const [t,r]=fn(5,2,7)
     guida(ask,[t,...steps,r],note)
   }
 }

 parte('domini','Domini algebrici e trascendenti|Algebraic and transcendental domains|Dominios algebraicos y trascendentes',['classificazione','dominio','potenze-radici','esponenziali-logaritmi'])
 s(1,'Trova il dominio reale considerando entrambi i radicali.|Find the real domain considering both radicals.|Halla el dominio real considerando ambos radicales.',(a,b,c)=>[T`f(x)=\sqrt{x+${a}}+\sqrt{${b}-2x}`,T`\left[-${a},${q(b,2)}\right]`])
 s(2,'Determina il dominio del logaritmo del quoziente.|Find the domain of the logarithm of the quotient.|Determina el dominio del logaritmo del cociente.',(a,b,c)=>[T`f(x)=\ln\left(\frac{x+${a}}{${b}-x}\right)`,T`(-${a},${b})`],
 [T`x\ne2,\quad\frac{x+5}{2-x}>0`,T`x+5>0,\quad2-x>0\ \iff\ -5<x<2`,T`x+5<0,\quad2-x<0\ \Rightarrow\ x<-5,\quad x>2`,T`f(0)=\ln\frac52`],
 'Il logaritmo richiede un rapporto positivo. È possibile avere entrambi i termini positivi. Per averli negativi servirebbero due condizioni incompatibili. Zero appartiene all’intervallo e dà un argomento positivo.|The logarithm requires a positive ratio. Both terms can be positive. Making both negative would require incompatible conditions. Zero lies in the interval and gives a positive argument.|El logaritmo exige un cociente positivo. Ambos términos pueden ser positivos. Para que ambos sean negativos se necesitarían condiciones incompatibles. El cero pertenece al intervalo y da un argumento positivo.')
 s(2,'Trova il dominio della frazione facendo attenzione agli zeri del logaritmo.|Find the domain of the fraction, accounting for zeros of the logarithm.|Halla el dominio de la fracción teniendo en cuenta los ceros del logaritmo.',(a,b,c)=>[T`f(x)=\frac{\sqrt{${a}-x}}{\ln(x+${b})}`,T`(-${b},${a}]\setminus${set(1-b)}`])
 s(3,'Determina il dominio reale del reciproco della radice.|Find the real domain of the reciprocal of the square root.|Determina el dominio real del recíproco de la raíz.',(a,b,c)=>[T`f(x)=\frac1{\sqrt{\ln(x^2-${a*a-1})}}`,T`(-\infty,-${a})\cup(${a},+\infty)`],
 [T`\ln(x^2-24)>0\ \iff\ x^2-24>1`,T`x^2>25\ \iff\ x<-5\ \lor\ x>5`,T`x=\pm5\ \Rightarrow\ \ln(25-24)=0`],
 'Una radice al denominatore deve essere positiva. Il logaritmo naturale è positivo solo per argomenti maggiori di uno, condizione che ne garantisce anche l’esistenza. In entrambi gli estremi si avrebbe una divisione per zero.|The square root in the denominator must be positive. A natural logarithm is positive only for arguments greater than one, which also ensures it exists. Both endpoints would give division by zero.|Una raíz en el denominador debe ser positiva. El logaritmo natural es positivo solo para argumentos mayores que uno, condición que garantiza también su existencia. En ambos extremos se dividiría por cero.')

 parte('segno','Valori, segno e intersezioni|Values, signs and intercepts|Valores, signo e intersecciones',['funzione','grafico-funzione','segno-intersezioni','immagine'])
 s(1,'Trova il punto di intersezione con l’asse verticale.|Find the vertical intercept as a point.|Halla el punto de corte con el eje vertical.',(a,b,c)=>[T`f(x)=\frac{${a}e^x-${b}}{x^2+${c}}`,pair(0,q(a-b,c))])
 s(2,'Trova tutte le ascisse in cui il grafico incontra l’asse orizzontale.|Find every input where the graph meets the horizontal axis.|Halla todas las abscisas donde la gráfica corta el eje horizontal.',(a,b,c)=>[T`f(x)=\frac{\ln(x^2-${b*b-1})}{x-${b}}`,set(-b)],
 [T`x^2>3,\quad x\ne2`,T`\ln(x^2-3)=0\ \iff\ x^2-3=1`,T`x=\pm2,\qquad f(-2)=\frac{\ln 1}{-4}=0`],
 'Un quoziente si annulla quando il numeratore è zero e il denominatore è diverso da zero. Si impone che l’argomento del logaritmo sia uno. Si scarta la radice positiva e si verifica l’altra.|A quotient vanishes when its numerator is zero and its denominator is nonzero. Set the logarithm’s argument equal to one. Reject the positive root and check the other one.|Un cociente se anula cuando el numerador es cero y el denominador es distinto de cero. Se iguala a uno el argumento del logaritmo. Se descarta la raíz positiva y se comprueba la otra.')
 s(2,T`Trova dove $f(x)\ge0$ senza dimenticare il dominio.|Find where $f(x)\ge0$ within the domain.|Halla dónde $f(x)\ge0$ respetando el dominio.`,(a,b,c)=>[T`f(x)=\frac{e^x-e^{${b}}}{${a}-x}`,T`[${b},${a})`])
 s(3,T`Determina l’insieme delle controimmagini del livello $y_0$.|Find the set of preimages of level $y_0$.|Determina el conjunto de preimágenes del nivel $y_0$.`,(a,b,c)=>[lr(T`f(x)=\ln\lvert x-${a}\rvert`,T`y_0=\ln ${b}`),set(a-b,c)],
 [T`x\ne5,\quad\ln\lvert x-5\rvert=\ln2`,T`\lvert x-5\rvert=2\ \iff\ x-5=\pm2`,T`\lvert3-5\rvert=\lvert7-5\rvert=2`],
 'Il logaritmo è iniettivo sugli argomenti positivi. Si cercano quindi i due punti distanti due dal centro cinque. Le distanze positive confermano il dominio e lo stesso livello per entrambi i punti.|The logarithm is injective on positive arguments. Find the two points at distance two from five. Both distances are positive and equal, confirming the domain and the common level.|El logaritmo es inyectivo para argumentos positivos. Se buscan los dos puntos a distancia dos de cinco. Las distancias positivas e iguales confirman el dominio y el mismo nivel en ambos puntos.')

 parte('proprieta','Simmetria, periodicità e monotonia|Symmetry, periodicity and monotonicity|Simetría, periodicidad y monotonía',['funzioni-pari-dispari','funzioni-periodiche','periodo-sin-kx','funzioni-monotone','funzioni-goniometriche'])
 s(1,T`Calcola $f(-x)-f(x)$ per evidenziare i termini che cambiano segno.|Compute $f(-x)-f(x)$ to isolate the terms that change sign.|Calcula $f(-x)-f(x)$ para aislar los términos que cambian de signo.`,(a,b,c)=>[T`f(x)=${a}\cos x-${b}x^3`,T`${2*b}x^3`])
 s(2,T`Trova il valore reale di $m$ che rende la funzione pari.|Find the real value of $m$ that makes the function even.|Halla el valor real de $m$ que hace par la función.`,(a,b,c)=>[T`f(x)=\frac{${a}x^2+(${b}m-${a})x+1}{1+x^2}`,T`m=${q(a,b)}`],
 [T`1+x^2>0,\quad D=\mathbb R`,T`f(x)-f(-x)=\frac{2(2m-5)x}{1+x^2}`,T`2m-5=0`,T`f(-x)=\frac{5x^2+1}{1+x^2}=f(x)`],
 'Il dominio è simmetrico e il denominatore è pari. La differenza fra i valori in ascisse opposte deve annullarsi per ogni ascissa. Si annulla quindi il coefficiente del termine lineare e si controlla la formula rimasta.|The domain is symmetric and the denominator is even. The difference at opposite inputs must vanish for every input. Set the linear coefficient to zero and check the remaining expression.|El dominio es simétrico y el denominador es par. La diferencia en abscisas opuestas debe anularse para toda abscisa. Se anula el coeficiente lineal y se comprueba la expresión restante.')
 s(2,'Determina il periodo positivo minimo usando la duplicazione.|Use a double-angle identity to find the least positive period.|Determina el periodo positivo mínimo mediante la duplicación.',(a,b,c)=>[T`f(x)=${a}\sin^2(${b}x)+${c}`,T`T=${pi(1,b)}`])
 s(3,'Trova l’intervallo più ampio di stretta decrescenza senza usare derivate.|Find the largest interval of strict decrease without derivatives.|Halla el mayor intervalo de decrecimiento estricto sin usar derivadas.',(a,b,c)=>[T`f(x)=\ln(x^2+${2*b}x+${b*b+a})`,T`(-\infty,-${b}]`],
 [T`x^2+4x+9=(x+2)^2+5\ge5`,T`x_1<x_2\le-2\ \Rightarrow\ (x_1+2)^2>(x_2+2)^2`,T`f(x_1)>f(x_2)`,T`f(-3)=\ln6=f(-1),\qquad f(-2)=\ln5`],
 'La distanza da meno due diminuisce sul ramo sinistro e aumenta sul destro. Il logaritmo è strettamente crescente, quindi conserva entrambi gli ordini. I valori vicini al minimo controllano il cambio di monotonia.|Distance from minus two decreases on the left branch and increases on the right. The logarithm is strictly increasing and preserves both orderings. Values near the minimum check the change of monotonicity.|La distancia a menos dos disminuye en la rama izquierda y aumenta en la derecha. El logaritmo es estrictamente creciente y conserva ambas relaciones de orden. Los valores próximos al mínimo comprueban el cambio de monotonía.')


 parte('inversa','Biiezioni e rami inversi|Bijections and inverse branches|Biyeciones y ramas inversas',['iniettiva-suriettiva','monotona-iniettiva','funzione-inversa','grafico-inversa','restrizione'])
 s(1,T`Quale codominio $B$ rende biiettiva la funzione $f\colon\mathbb R\to B$?|Which codomain $B$ makes $f\colon\mathbb R\to B$ bijective?|¿Qué codominio $B$ hace biyectiva la función $f\colon\mathbb R\to B$?`,(a,b,c)=>[T`f(x)=${a}-${b}e^x`,T`B=(-\infty,${a})`])
 s(2,T`Trova l’inversa e il suo dominio $D$ per la restrizione indicata.|Find the inverse and its domain $D$ for the given restriction.|Halla la inversa y su dominio $D$ para la restricción indicada.`,(a,b,c)=>[lr(T`f(x)=e^{(x+${b})^2}`,T`x\le-${b}`),rows(T`f^{-1}(y)=-${b}-\sqrt{\ln y}`,T`D=[1,+\infty)`)],
 [T`y=e^{(x+2)^2}\ge1`,T`\ln y=(x+2)^2,\quad x+2\le0`,T`x+2=-\sqrt{\ln y}`,T`f(-2-\sqrt{\ln y})=e^{\ln y}=y`],
 'Il ramo è strettamente decrescente. L’esponenziale raggiunge uno all’estremo e ogni valore maggiore sul ramo. Il segno meno davanti alla radice conserva la restrizione. La composizione restituisce ogni ordinata ammessa.|The branch is strictly decreasing. The exponential reaches one at the endpoint and every larger value along the branch. The minus sign before the root respects the restriction. Composition returns every allowed output.|La rama es estrictamente decreciente. La exponencial alcanza uno en el extremo y todos los valores mayores en la rama. El signo menos de la raíz conserva la restricción. La composición devuelve cada ordenada admitida.')
 s(2,T`Trova il punto del grafico dell’inversa con ascissa $u$.|Find the point with first coordinate $u$ on the inverse graph.|Halla el punto de abscisa $u$ de la gráfica de la inversa.`,(a,b,c)=>[lr(T`f(x)=\ln(${b}x-${a})`,T`u=\ln ${c}`),T`\left(\ln ${c},${q(a+c,b)}\right)`])
 s(3,T`Ricava l’inversa e il dominio $D$ dell’inversa.|Find the inverse function and its domain $D$.|Obtén la función inversa y su dominio $D$.`,(a,b,c)=>[T`f(x)=\frac{${a}e^x}{e^x+${b}}`,rows(T`f^{-1}(y)=\ln\left(\frac{${b}y}{${a}-y}\right)`,T`D=(0,${a})`)],
 [T`y(e^x+2)=5e^x,\quad(5-y)e^x=2y`,T`y=5\ \Rightarrow\ 0=10`,T`e^x=\frac{2y}{5-y}>0\ \iff\ 0<y<5`,T`f(0)=\frac53,\qquad\frac{2\cdot\frac53}{5-\frac53}=1`],
 'Il denominatore iniziale è positivo. Si raccoglie l’esponenziale e si esclude il valore che ne annulla il coefficiente. Il rapporto deve essere positivo. La sua immagine tramite il logaritmo dà un solo ingresso per ogni livello ammesso. Si controlla il livello ottenuto in zero.|The original denominator is positive. Collect the exponential and exclude the value that cancels its coefficient. The quotient must be positive. Taking its logarithm gives a unique input for each allowed level. Check the level reached at zero.|El denominador inicial es positivo. Se agrupa la exponencial y se excluye el valor que anula su coeficiente. El cociente debe ser positivo. Su logaritmo da una entrada única para cada nivel admisible. Se comprueba el nivel alcanzado en cero.')

 const fg=(f,g)=>lr('f(x)='+f,'g(x)='+g)
 parte('composte','Composizione e vincoli intermedi|Composition and intermediate restrictions|Composición y restricciones intermedias',['funzione-composta','dominio','esponenziali-logaritmi'])
 s(1,T`Calcola $(g\circ f)(0)$ senza espandere la composta.|Evaluate $(g\circ f)(0)$ without expanding the composition.|Calcula $(g\circ f)(0)$ sin desarrollar la composición.`,(a,b,c)=>[fg(T`e^x+${a}`,T`\sqrt{x+${b}}`),T`\sqrt{${c+1}}`])
 s(2,T`Semplifica $g\circ f$ e indicane il dominio $D$.|Simplify $g\circ f$ and state its domain $D$.|Simplifica $g\circ f$ e indica su dominio $D$.`,(a,b,c)=>[fg(T`\ln(${a}-x)`,T`e^x+${b}`),rows(T`(g\circ f)(x)=${c}-x`,T`D=(-\infty,${a})`)],
 [T`5-x>0\ \iff\ x<5`,T`g(f(x))=e^{\ln(5-x)}+2=5-x+2`,T`g(f(4))=e^0+2=3,\qquad7-4=3`],
 'Si impone l’esistenza del logaritmo prima della semplificazione. L’esponenziale accetta ogni uscita reale del logaritmo e ne restituisce l’argomento. La formula lineare mantiene la restrizione. Si controlla un ingresso ammesso.|Require the logarithm to exist before simplifying. The exponential accepts every real output of the logarithm and returns its argument. Retain the restriction on the linear expression. Check an allowed input.|Se exige la existencia del logaritmo antes de simplificar. La exponencial admite toda salida real del logaritmo y devuelve su argumento. Se conserva la restricción en la expresión lineal. Se comprueba una entrada admitida.')
 s(2,T`Determina il dominio di $g\circ f$ considerando il segno richiesto dal logaritmo.|Find the domain of $g\circ f$ using the sign required by the logarithm.|Determina el dominio de $g\circ f$ con el signo exigido por el logaritmo.`,(a,b,c)=>[fg(T`\sqrt{x+${a}}`,T`\ln(x-${b})`),T`(${b*b-a},+\infty)`])
 s(3,T`Trova il dominio comune alle due composte $g\circ f$ e $f\circ g$.|Find the common domain of $g\circ f$ and $f\circ g$.|Halla el dominio común de $g\circ f$ y $f\circ g$.`,(a,b,c)=>[fg(T`\sqrt{x-${b}}`,T`\frac{${a+b*b-4}}x`),T`\left(${b},${q(a+b*b-4,b)}\right]`],
 [T`g(f(x))=\frac5{\sqrt{x-2}},\quad x>2`,T`f(g(x))=\sqrt{\frac5x-2},\quad\frac{5-2x}x\ge0`,T`0<x\le\frac52`,T`x=\frac52\ \Rightarrow\ f(g(x))=0,\quad g(f(x))=5\sqrt2`],
 'Per la prima composta la radice deve essere positiva. Per la seconda si studia il segno del rapporto. Si intersecano le condizioni e si controlla che all’estremo destro entrambe le espressioni esistano.|For the first composition the root must be positive. For the second, study the sign of the ratio. Intersect the conditions and check that both expressions exist at the right endpoint.|Para la primera composición la raíz debe ser positiva. Para la segunda se estudia el signo del cociente. Se intersecan las condiciones y se comprueba que ambas expresiones existan en el extremo derecho.')


 parte('trasformazioni','Trasformazioni e problemi di livello|Transformations and level sets|Transformaciones y conjuntos de nivel',['traslazioni','simmetrie','dilatazioni','valore-assoluto','immagine'])
 s(1,T`Trova il valore $g(u)$ ricostruendo l’ingresso di $f$.|Find $g(u)$ by recovering the input to $f$.|Halla $g(u)$ reconstruyendo la entrada de $f$.`,(a,b,c)=>[rows(T`f(-${a})=${b},\quad u=${c}`,T`g(x)=${a}-${b}f(${b}-x)`),T`g(${c})=${a-b*b}`])
 s(2,T`Determina l’insieme immagine di $g$ a partire da quello di $f$.|Find the range of $g$ from the range of $f$.|Determina la imagen de $g$ a partir de la de $f$.`,(a,b,c)=>[rows(T`f(D_f)=(-${b},${a}]`,T`g(x)=${c}-${b}f(3-x)`),T`[${c-a*b},${c+b*b})`],
 [T`-2<f(3-x)\le5`,T`-10\le-2f(3-x)<4`,T`7-10\le g(x)<7+4`,T`7-2\cdot5=-3,\qquad 7-2(-2)=11`],
 'Ogni ingresso iniziale si ottiene come tre meno una opportuna ascissa. La modifica interna conserva quindi l’immagine. Il fattore negativo inverte l’ordine dei valori. Il massimo incluso diventa il minimo incluso.|Every original input equals three minus some horizontal coordinate. The inner transformation therefore preserves the range. The negative factor reverses the order. The attained maximum becomes the attained minimum.|Cada entrada inicial se obtiene como tres menos alguna abscisa. La transformación interior conserva así la imagen. El factor negativo invierte el orden. El máximo incluido se convierte en el mínimo incluido.')
 s(2,T`Trova le ascisse dei punti di minimo assoluto del grafico.|Find the inputs at which the graph attains its global minimum.|Halla las abscisas de los puntos de mínimo absoluto de la gráfica.`,(a,b,c)=>[T`y=\left\lvert\lvert x-${a}\rvert-${b}\right\rvert+${c}`,set(a-b,c)])
 s(3,T`Un segnale $s(t)$ è osservato per $t\ge0$. Per quali livelli reali $m$ l’equazione $s(t)=m$ ha esattamente quattro soluzioni distinte?|A signal $s(t)$ is observed for $t\ge0$. For which real levels $m$ does $s(t)=m$ have exactly four distinct solutions?|Se observa una señal $s(t)$ para $t\ge0$. ¿Para qué niveles reales $m$ tiene $s(t)=m$ exactamente cuatro soluciones distintas?`,(a,b,c)=>[T`s(t)=\left\lvert(t-${c})^2-${b*b}\right\rvert`,T`0<m<${b*b}`],
 [T`m\ge0,\quad (t-7)^2=4+m\quad\lor\quad(t-7)^2=4-m`,T`0<m<4\ \Rightarrow\ 0<4-m<4+m<8<49`,T`t=7\pm\sqrt{4+m},\quad t=7\pm\sqrt{4-m}`,T`m=0:\ 2,\qquad m=4:\ 3`],
 'Per avere quattro tempi distinti servono due quadrati positivi e diversi. Entrambe le radici positive sono minori di sette, quindi anche i tempi ottenuti per sottrazione sono ammessi. Al livello zero le due coppie coincidono e al livello quattro una coppia si riduce a un solo tempo.|Four distinct times require two different positive squares. Both positive roots are less than seven, so subtracting them still gives allowed times. At level zero the pairs coincide. At level four one pair collapses to a single time.|Cuatro tiempos distintos exigen dos cuadrados positivos diferentes. Las dos raíces positivas son menores que siete, así que los tiempos obtenidos por resta son admisibles. En el nivel cero las parejas coinciden y en el nivel cuatro una pareja se reduce a un solo tiempo.')
}
