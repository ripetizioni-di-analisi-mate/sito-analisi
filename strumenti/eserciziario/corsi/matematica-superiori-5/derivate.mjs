import {coniche} from '../../coniche.mjs'
export default function(b) {
 const {parte}=b,{s,F,P,p,fr,quad,dati:D,righe:G,polilinea}=coniche(b),T=String.raw
 const aff=(a,d,x='x')=>P([a,x],[d])
 const lin=(a,d)=>'y='+aff(a,d)
 const coppie='2 5;3 7;4 11;5 8;6 13;7 9'
 const sec=F('Secante fra due punti del grafico|Secant through two points of a graph|Secante por dos puntos de una gráfica',polilinea(t=>[t,t*t/3],-1,4.2)+';-0.4,-2.5 4.3,5.333','0.56,0.65,A;3.65,5.64,B;2.54,-0.45,h',{tratteggi:'1,0.333 4,0.333 4,5.333',punti:'1,0.333;4,5.333'})
 parte('rapporto','Rapporto incrementale e derivata in un punto|Difference quotient and derivative at a point|Cociente incremental y derivada en un punto',['rapporto-incrementale','derivata','funzione-derivata'])
 s(1,'Trova la pendenza della secante per i punti del grafico di ascisse $u$ e $v$.|Find the slope of the secant through the points on the graph with first coordinates $u$ and $v$.|Halla la pendiente de la secante por los puntos de la gráfica de abscisas $u$ y $v$.',
 '2 7 11;3 4 9;4 1 5;5 6 8;6 3 10;7 5 12',(a,u,v)=>[D('f(x)='+a+'x^2+3','u='+u,'v='+v),'m='+a*(u+v)],null,null,sec)
 s(2,T`Calcola $f'(u)$ come limite del rapporto incrementale.|Find $f'(u)$ as the limit of the difference quotient.|Calcula $f'(u)$ como límite del cociente incremental.`,
 coppie+';4 3',(u,d)=>[D('f(x)='+P([1,'x^2'],[-d,'x'],[7]),'u='+u),"f'("+u+')='+(2*u-d)],
 [T`f(4)=11,\qquad f(4+h)=11+5h+h^2`,T`\frac{f(4+h)-f(4)}h=\frac{5h+h^2}h=5+h,\quad h\ne0`,T`\lim_{h\to0}(5+h)=5`],
 'Sviluppa il quadrato dopo aver sostituito la somma. Il termine costante sparisce nella differenza. Per incrementi diversi da zero dividi per il fattore comune e passa al limite.|Expand the square after substituting the sum. The constant term cancels in the difference. For nonzero increments divide out the common factor and take the limit.|Desarrolla el cuadrado tras sustituir la suma. El término constante se cancela en la diferencia. Para incrementos no nulos divide por el factor común y toma el límite.',sec)
 s(3,'Calcola il limite razionalizzando il numeratore. A quale derivata corrisponde il valore trovato?|Evaluate the limit by rationalizing the numerator. Which derivative does it represent?|Calcula el límite racionalizando el numerador. ¿A qué derivada corresponde el valor obtenido?',
 '2 7;3 5;4 9;5 12;6 11;8 15;3 7',(u,v)=>[T`\lim_{h\to0}\frac{\sqrt{${u*u}+${v}h}-${u}}h`,G(T`f(x)=\sqrt{${u*u}+${v}x}`,"f'(0)="+fr(v,2*u))],
 [T`\frac{(\sqrt{9+7h}-3)(\sqrt{9+7h}+3)}{h(\sqrt{9+7h}+3)}`,T`\frac{7h}{h(\sqrt{9+7h}+3)}=\frac7{\sqrt{9+7h}+3}`,T`\lim_{h\to0}\frac7{\sqrt{9+7h}+3}=\frac76`],
 'Il radicando è positivo vicino a zero. Il prodotto per il coniugato elimina la radice al numeratore. Riconosci il rapporto incrementale della funzione indicata nel punto zero.|The radicand is positive near zero. The conjugate removes the radical in the numerator. This is the difference quotient of the indicated function at zero.|El radicando es positivo cerca de cero. El producto por el conjugado elimina la raíz del numerador. Se reconoce el cociente incremental de la función indicada en cero.')

 const tang=F('Tangente in P e grafico della funzione|Tangent at P and the graph of the function|Tangente en P y gráfica de la función',polilinea(t=>[t,t*t/2],-2,3)+';-1,-2.625 3.5,4.125','1.31,1.63,P;3.3,3.35,t',{punti:'1.5,1.125'})
 parte('rette','Rette tangenti e normali|Tangent and normal lines|Rectas tangentes y normales',['retta-tangente','retta-normale'])
 s(1,'Ricava la tangente al grafico in $P$ dai dati locali.|Find the tangent to the graph at $P$ from the local data.|Halla la tangente a la gráfica en $P$ a partir de los datos locales.',
 '2 8 3;-4 7 2;5 -9 4;3 1 -6;-6 -7 5;7 13 -2',(u,v,d)=>[D('P'+p(u,v),"f'("+u+')='+d),lin(d,v-u*d)],null,null,tang)
 s(2,'Scrivi l’equazione della normale al grafico nel punto di ascissa $u$.|Write the equation of the normal to the graph at first coordinate $u$.|Escribe la ecuación de la normal a la gráfica en la abscisa $u$.',
 '2 -5;3 4;4 -3;5 7;6 -8;8 9;3 -7',(u,v)=>[D('f(x)='+P([1,'x^2'],[v]),'u='+u),P([1,'x'],[2*u,'y'])+'='+(u+2*u*(u*u+v))],
 [T`f(3)=2,\quad f'(x)=2x,\quad f'(3)=6`,T`m_n=-\frac16,\quad y-2=-\frac16(x-3)`,T`6y-12=-x+3`],
 'La derivata è la pendenza della tangente. La pendenza della normale è il suo reciproco cambiato di segno. Il punto di contatto soddisfa l’equazione perché $3+6\\cdot2=15$.|The derivative gives the tangent slope. The normal slope is its negative reciprocal. The contact point satisfies the equation since $3+6\\cdot2=15$.|La derivada da la pendiente de la tangente. La pendiente de la normal es su recíproco cambiado de signo. El punto de contacto satisface la ecuación porque $3+6\\cdot2=15$.')
 s(3,'Trova le due tangenti parallele alla retta indicata.|Find both tangent lines parallel to the given line.|Halla las dos tangentes paralelas a la recta dada.',
 '2 7;3 8;4 11;5 14;6 17;7 20;3 5',(u,d)=>[G('f(x)='+P([1,'x^3'],[-d,'x']),lin(3*u*u-d,1)),T`y=${3*u*u-d}x\pm ${2*u**3}`],
 [T`f'(x)=3x^2-5=22,\qquad x=\pm3`,T`f(3)=12,\quad f(-3)=-12`,T`q_1=12-22\cdot3=-54,\quad q_2=-12+66=54`],
 'Il parallelismo fissa il coefficiente angolare. Trova tutti i punti con quella derivata, poi ricava l’intercetta per ciascun punto. La simmetria rispetto all’origine spiega i segni opposti.|Parallelism fixes the slope. Find all points with that derivative, then compute each intercept. Symmetry about the origin explains the opposite signs.|El paralelismo fija la pendiente. Halla todos los puntos con esa derivada y después la ordenada en el origen de cada recta. La simetría respecto al origen explica los signos opuestos.',tang)


 parte('elementari','Derivate fondamentali e somme|Basic derivatives and sums|Derivadas elementales y sumas',['derivate-fondamentali','derivate-costante-potenze','derivate-seno-coseno','derivate-esponenziale-logaritmo'])
 s(1,'Deriva il polinomio e riduci i termini simili.|Differentiate the polynomial and collect like terms.|Deriva el polinomio y reduce los términos semejantes.',
 coppie,(a,d)=>['f(x)='+P([a,'x^4'],[-d,'x^2'],[3,'x'],[9]),"f'(x)="+P([4*a,'x^3'],[-2*d,'x'],[3])])
 s(2,T`Calcola $f'(0)$ usando le derivate di seno, coseno ed esponenziale.|Find $f'(0)$ using the derivatives of sine, cosine and the exponential.|Calcula $f'(0)$ usando las derivadas del seno, del coseno y de la exponencial.`,
 coppie+';8 5',(a,d)=>[T`f(x)=${a}\sin x+${d}\cos x-${d}e^x`,"f'(0)="+(a-d)],
 [T`f'(x)=8\cos x-5\sin x-5e^x`,T`f'(0)=8\cdot1-5\cdot0-5\cdot1`],
 'Deriva ogni termine prima di sostituire zero. Gli angoli sono in radianti. Il termine che contiene il seno nella derivata si annulla nel punto richiesto.|Differentiate each term before substituting zero. Angles are in radians. The sine term in the derivative vanishes at the required point.|Deriva cada término antes de sustituir cero. Los ángulos están en radianes. El término con seno en la derivada se anula en el punto pedido.')
 s(3,'Trova l’unico punto stazionario nel dominio positivo. Indica solo l’ascissa.|Find the unique stationary point on the positive domain. Give only the first coordinate.|Halla el único punto estacionario en el dominio positivo. Indica solo la abscisa.',
 '3 5;4 7;5 9;6 11;7 13;8 15;5 12',(a,d)=>[T`f(x)=${a}\ln x+\frac{${d}}x,\quad x>0`,'x='+fr(d,a)],
 [T`f'(x)=\frac5x-\frac{12}{x^2}=\frac{5x-12}{x^2}`,T`x^2>0,\quad 5x-12=0`,T`\frac{12}5>0`],
 'Il logaritmo richiede un argomento positivo. Nel dominio il denominatore della derivata è positivo e basta annullare il numeratore lineare.|The logarithm requires a positive argument. The denominator of the derivative is positive on the domain, so set the linear numerator equal to zero.|El logaritmo exige un argumento positivo. En el dominio el denominador de la derivada es positivo y basta con anular el numerador lineal.')

 parte('regole','Prodotti, quozienti e composizioni|Products, quotients and compositions|Productos, cocientes y composiciones',['regole-somma-prodotto','regola-quoziente','derivata-funzione-composta'])
 s(1,'Deriva il prodotto e raccogli il fattore esponenziale.|Differentiate the product and factor out the exponential.|Deriva el producto y saca factor común la exponencial.',
 coppie,(a,d)=>[T`f(x)=(${aff(a,d)})e^x`,T`f'(x)=(${aff(a,d+a)})e^x`])
 s(2,'Deriva la funzione razionale precisando dove è definita la derivata.|Differentiate the rational function and specify where its derivative is defined.|Deriva la función racional e indica dónde está definida la derivada.',
 coppie+';4 7',(a,d)=>[T`f(x)=\frac{${aff(a,-d)}}{x+${a}}`,T`f'(x)=\frac{${a*a+d}}{(x+${a})^2},\quad x\ne-${a}`],
 [T`x\ne-4,\quad u'=4,\quad v'=1`,T`f'(x)=\frac{4(x+4)-(4x-7)}{(x+4)^2}`,T`4x+16-4x+7=23`],
 'Indica con $u$ il numeratore e con $v$ il denominatore. Nel numeratore della derivata sottrai tutto il prodotto del numeratore iniziale con la derivata del denominatore.|Write $u$ for the numerator and $v$ for the denominator. In the new numerator subtract the entire product of the original numerator and the derivative of the denominator.|Llama $u$ al numerador y $v$ al denominador. En el nuevo numerador resta todo el producto del numerador inicial por la derivada del denominador.')
 s(3,'Applica la regola della catena due volte e semplifica la derivata.|Apply the chain rule twice and simplify the derivative.|Aplica dos veces la regla de la cadena y simplifica la derivada.',
 coppie+';3 4',(a,d)=>[T`f(x)=\ln\sqrt{${a}x^2+${d}}`,T`f'(x)=\frac{${a}x}{${a}x^2+${d}}`],
 [T`u=3x^2+4>0,\quad u'=6x`,T`f'(x)=\frac1{\sqrt u}\cdot\frac1{2\sqrt u}\cdot6x`,T`f'(x)=\frac{6x}{2u}`],
 'Procedi dalla funzione esterna verso quella interna. Il radicando è positivo su tutti i reali. Puoi controllare scrivendo il logaritmo della radice come metà del logaritmo del radicando.|Work from the outer function inward. The radicand is positive for every real number. Check by writing the log of the square root as half the log of the radicand.|Empieza por la función exterior y avanza hacia la interior. El radicando es positivo en todos los reales. Comprueba escribiendo el logaritmo de la raíz como la mitad del logaritmo del radicando.')

 parte('inversa','Derivata della funzione inversa|Derivative of an inverse function|Derivada de la función inversa',['derivata-funzione-inversa'])
 s(1,T`La funzione $f$ è invertibile e derivabile con derivata continua e mai nulla. Trova la derivata di $g=f^{-1}$ nel punto $v=f(u)$.|The function $f$ is invertible with a continuous nonzero derivative. Find the derivative of $g=f^{-1}$ at $v=f(u)$.|La función $f$ es invertible con derivada continua que nunca se anula. Halla la derivada de $g=f^{-1}$ en $v=f(u)$.`,
 '3 7 -5;-7 9 2;6 -7 4;9 4 -8;12 -5 7;14 10 3',(u,v,a)=>[D('f('+u+')='+v,"f'("+u+')='+a),"g'("+v+')='+fr(1,a)])
 s(2,T`Per $g=f^{-1}$ calcola $g'(v)$ senza ricavare l’espressione dell’inversa.|For $g=f^{-1}$ compute $g'(v)$ without finding an explicit inverse.|Para $g=f^{-1}$ calcula $g'(v)$ sin obtener la expresión de la inversa.`,
 '2 3;3 5;4 7;2 9;3 11;4 13;2 5',(u,a)=>[D(T`f(x)=x^3+${a}x`,'v='+(u**3+a*u)),"g'("+ (u**3+a*u)+')='+fr(1,3*u*u+a)],
 [T`f'(x)=3x^2+5>0`,T`f(2)=8+10=18,\quad g(18)=2`,T`g'(18)=\frac1{f'(2)}=\frac1{12+5}`],
 'La derivata positiva garantisce la stretta crescita. Individua la controimmagine prima di calcolare il reciproco della derivata. La pendenza trovata è positiva.|The positive derivative ensures strict increase. Find the preimage before taking the reciprocal of the derivative. The resulting slope is positive.|La derivada positiva garantiza el crecimiento estricto. Localiza la preimagen antes de tomar el recíproco de la derivada. La pendiente obtenida es positiva.')
 s(3,T`Nel dominio $x>0$ considera l’inversa $g$ della funzione data. Calcola $g'(v)$.|On $x>0$ consider the inverse $g$ of the given function. Compute $g'(v)$.|En el dominio $x>0$ considera la inversa $g$ de la función dada. Calcula $g'(v)$.`,
 coppie+';8 3',(a,d)=>[D(T`f(x)=${a}\ln x-${d}`,'v='+(-d)),"g'("+(-d)+')='+fr(1,a)],
 [T`8\ln x-3=-3\ \Longrightarrow\ \ln x=0`,T`g(-3)=1,\quad f'(x)=\frac8x>0`,T`g'(-3)f'(1)=1`],
 'La controimmagine è positiva e la derivata in quel punto è diversa da zero. Derivando la composizione dell’inversa con la funzione ottieni il prodotto uguale a uno.|The preimage is positive and the derivative there is nonzero. Differentiating the inverse composed with the function gives a product equal to one.|La preimagen es positiva y la derivada en ese punto es distinta de cero. Al derivar la composición de la inversa con la función se obtiene un producto igual a uno.')


 parte('successive','Derivata seconda e ordini superiori|Second and higher derivatives|Derivada segunda y órdenes superiores',['derivate-successive','derivate-seno-coseno'])
 s(1,'Calcola la derivata seconda del polinomio.|Find the second derivative of the polynomial.|Calcula la derivada segunda del polinomio.',
 coppie,(a,d)=>[T`f(x)=${a}x^3-${d}x^2+7x`,"f''(x)="+aff(6*a,-2*d)])
 s(2,'Calcola la derivata dell’ordine indicato.|Compute the derivative of the indicated order.|Calcula la derivada del orden indicado.',
 '2 21;3 34;4 27;5 48;6 55;7 38;8 31',(a,n)=>[D(T`f(x)=${a}\sin x`,'n='+n),T`f^{(${n})}(x)=${n%4>=2?'-':''}${a}${n%2?T`\cos`:T`\sin`} x`],
 [T`\sin x\to\cos x\to-\sin x\to-\cos x\to\sin x`,T`31=4\cdot7+3`,T`f^{(31)}(x)=f^{(3)}(x)`],
 'Dopo quattro derivazioni ritrovi la funzione iniziale. Il resto della divisione per quattro indica quanti altri passaggi servono. Il fattore costante si conserva.|Four derivatives return the original function. The remainder on division by four gives the extra steps needed. The constant factor stays in place.|Tras cuatro derivaciones se recupera la función inicial. El resto de dividir por cuatro indica cuántos pasos más hacen falta. Se conserva el factor constante.')
 s(3,T`Trova $f''(0)$ applicando la regola del prodotto a ogni passaggio.|Find $f''(0)$ by applying the product rule at each step.|Halla $f''(0)$ aplicando la regla del producto en cada paso.`,
 coppie+';3 2',(a,d)=>[T`f(x)=(${a}x+${d})e^{2x}`,"f''(0)="+4*(a+d)],
 [T`f'(x)=(3+6x+4)e^{2x}=(6x+7)e^{2x}`,T`f''(x)=(6+12x+14)e^{2x}`,T`f''(0)=20e^0`],
 'Ogni volta che derivi l’esponenziale moltiplica per la derivata dell’esponente. Sostituisci zero soltanto dopo aver calcolato la derivata seconda.|Each time you differentiate the exponential include the derivative of its exponent. Substitute zero only after taking the second derivative.|Cada vez que derives la exponencial multiplica por la derivada del exponente. Sustituye cero solo después de calcular la derivada segunda.')

 const spigolo=F('Due pendenze diverse nel punto P|Two different slopes at P|Dos pendientes distintas en P','-3,2 0,0 3,4','0,-0.43,P;1.22,2.4,r;-1.53,1.42,l',{punti:'0,0'})
 const tratti=(a,d)=>T`f(x)=\begin{cases}${a}x^2+${d}&x\le1\\mx+q&x>1\end{cases}`
 parte('raccordi','Derivate laterali e raccordi|One-sided derivatives and smooth joins|Derivadas laterales y uniones suaves',['derivata-destra-sinistra','derivabilita-continuita','punti-non-derivabilita','criterio-derivabilita'])
 s(1,'Trova nell’ordine le derivate sinistra e destra nel punto angoloso.|Find the left and right derivatives at the corner, in that order.|Halla, en este orden, las derivadas izquierda y derecha en el punto anguloso.',
 '3 1;5 2;7 4;9 5;11 6;13 7',(a,d)=>[T`f(x)=${a}|x-4|+${P([d,'x'])}`,D(d-a,d+a)],null,null,spigolo)
 s(2,T`Calcola le derivate laterali in $x=0$ e indica se $f'(0)$ esiste.|Find the one-sided derivatives at $x=0$ and state whether $f'(0)$ exists.|Calcula las derivadas laterales en $x=0$ e indica si existe $f'(0)$.`,
 coppie+';3 8',(a,d)=>[T`f(x)=${a}x|x|+${d}x`,T`f'_-(0)=f'_+(0)=f'(0)=${d}`],
 [T`f(0)=0,\quad\frac{f(h)-f(0)}h=3|h|+8,\quad h\ne0`,T`\lim_{h\to0^-}(-3h+8)=8`,T`\lim_{h\to0^+}(3h+8)=8`],
 'Il fattore che moltiplica il valore assoluto si semplifica con il denominatore. Entrambi i limiti sono finiti e coincidono. La funzione è quindi derivabile nell’origine.|The factor multiplying the absolute value cancels with the denominator. The two limits are finite and equal, so the function is differentiable at the origin.|El factor que multiplica al valor absoluto se simplifica con el denominador. Los dos límites son finitos e iguales, por lo que la función es derivable en el origen.')
 s(3,T`Determina $m,q$ affinché la funzione sia derivabile in $x=1$.|Determine $m,q$ so that the function is differentiable at $x=1$.|Determina $m,q$ para que la función sea derivable en $x=1$.`,
 coppie+';5 3',(a,d)=>[tratti(a,d),D('m='+2*a,'q='+(d-a))],
 [T`f(1)=8,\qquad \lim_{x\to1^+}f(x)=m+q`,T`m+q=8,\quad f'_-(1)=10,\quad f'_+(1)=m`,T`m=10,\qquad q=8-10`],
 'La derivabilità richiede prima la continuità. Dopo aver imposto che i due tratti si incontrino, uguaglia le loro pendenze. Con i valori ottenuti la retta passa per il punto di raccordo.|Differentiability first requires continuity. After making the two pieces meet, equate their slopes. With these values the line passes through the join.|La derivabilidad exige primero continuidad. Una vez que los dos tramos se unen, iguala sus pendientes. Con los valores obtenidos la recta pasa por el punto de unión.')

 parte('applicazioni','Differenziale, velocità e accelerazione|Differential, velocity and acceleration|Diferencial, velocidad y aceleración',['differenziale','velocita-accelerazione','intensita-corrente'])
 s(1,'Calcola il differenziale della funzione nel punto indicato per l’incremento dato.|Compute the differential at the given point for the stated increment.|Calcula la diferencial en el punto indicado para el incremento dado.',
 '3 5;4 9;5 11;6 7;8 13;9 17',(u,d)=>[D(T`f(x)=x^2+4`,'x='+u,'dx='+fr(1,d)),'df='+fr(2*u,d)])
 s(2,'La posizione è espressa in metri e il tempo in secondi. Calcola velocità e accelerazione con segno all’istante dato.|Position is in meters and time in seconds. Find signed velocity and acceleration at the given time.|La posición se mide en metros y el tiempo en segundos. Halla la velocidad y la aceleración con signo en el instante dado.',
 '3 1;5 2;7 3;9 4;12 3;11 6;8 2',(a,u)=>[D(T`s(t)=t^3-${a}t^2+4t`,'t='+u),G(T`v=${3*u*u-2*a*u+4}\,\mathrm{m/s}`,T`a=${6*u-2*a}\,\mathrm{m/s^2}`)],
 [T`v(t)=s'(t)=3t^2-16t+4`,T`a(t)=v'(t)=6t-16`,T`v(2)=12-32+4,\qquad a(2)=12-16`],
 'La prima derivata misura la variazione della posizione nel tempo. La seconda misura la variazione della velocità. I due valori negativi indicano che il moto è nel verso negativo e il modulo della velocità aumenta.|The first derivative measures change of position over time. The second measures change of velocity. The two negative values mean motion in the negative direction with increasing speed.|La primera derivada mide el cambio de posición con el tiempo. La segunda mide el cambio de velocidad. Ambos valores negativos indican movimiento en sentido negativo con rapidez creciente.')
 s(3,'La carica $Q$ è in coulomb e il tempo in secondi. Trova il primo istante positivo in cui la corrente istantanea si annulla.|Charge $Q$ is in coulombs and time in seconds. Find the first positive time when the instantaneous current vanishes.|La carga $Q$ se mide en culombios y el tiempo en segundos. Halla el primer instante positivo en que la corriente instantánea se anula.',
 '2 3;3 4;4 5;5 6;6 8;7 10;3 5',(u,v)=>[T`Q(t)=t^3-${3*(u+v)}t^2+${12*u*v}t,\quad t\ge0`,T`t=${2*u}\,\mathrm{s}`],
 [T`I(t)=Q'(t)=3t^2-48t+180`,T`t^2-16t+60=(t-6)(t-10)=0`,T`0<6<10`],
 'La corrente è la derivata della carica rispetto al tempo. Le due radici sono ammissibili. Poiché si cerca il primo istante, scegli la più piccola.|Current is the derivative of charge with respect to time. Both roots are admissible. Choose the smaller one for the first instant.|La corriente es la derivada de la carga respecto del tiempo. Ambas raíces son admisibles. Como se pide el primer instante, elige la menor.')
}
