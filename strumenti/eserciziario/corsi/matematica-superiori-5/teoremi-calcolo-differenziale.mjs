import {coniche} from '../../coniche.mjs'
export default function(b) {
 const {parte}=b,{s,F,P,fr,quad,dati:D,righe:G,polilinea}=coniche(b),T=String.raw
 const aff=(a,d)=>P([a,'x'],[d])
 const casi='2 7;3 5;4 9;5 11;6 13;7 15'
 const seg=(u,v)=>'['+u+';'+v+']'
 const zero=f=>T`\lim_{x\to0}${f}`
 const inf=f=>T`\lim_{x\to+\infty}${f}`
 parte('fermat','Estremi interni e teorema di Fermat|Interior extrema and Fermat’s theorem|Extremos interiores y teorema de Fermat',['estremi-relativi','teorema-fermat'])
 s(1,'La funzione è derivabile su tutti i reali. Trova l’unica ascissa che soddisfa la condizione necessaria di Fermat.|The function is differentiable on the real line. Find the only first coordinate satisfying the necessary condition in Fermat’s theorem.|La función es derivable en todos los reales. Halla la única abscisa que cumple la condición necesaria del teorema de Fermat.',
 casi,(a,d)=>['f(x)='+P([a,'x^2'],[-d,'x'],[5]),'x='+fr(d,2*a)])
 s(2,'Per quale $k$ il polinomio ha un minimo locale in $u$?|For which $k$ does the polynomial have a local minimum at $u$?|¿Para qué valor de $k$ tiene el polinomio un mínimo local en $u$?',
 '3 2;5 -3;2 4;4 -5;6 7;8 -4;7 3',(a,u)=>[D(T`f(x)=${a}x^2+kx+6`,'u='+u),'k='+(-2*a*u)],
 [T`f'(x)=14x+k,\quad f'(3)=42+k`,T`42+k=0`,T`f(x)=7(x-3)^2-57\ge-57=f(3)`],
 'Il punto è interno e la funzione è derivabile, quindi la derivata deve annullarsi. Dopo aver trovato il parametro, completa il quadrato per verificare che si tratti di un minimo.|The point is interior and the function is differentiable, so its derivative must vanish. After finding the parameter, complete the square to verify that the point is a minimum.|El punto es interior y la función es derivable, así que la derivada debe anularse. Tras hallar el parámetro, completa el cuadrado para comprobar que es un mínimo.')
 s(3,'Trova tutti i valori di $k$ per i quali il punto indicato è un massimo locale stretto.|Find all values of $k$ for which the indicated point is a strict local maximum.|Halla todos los valores de $k$ para los que el punto indicado es un máximo local estricto.',
 casi+';5 4',(a,u)=>[D(T`f(x)=(k-${a})${quad('x',u)}+7`,'u='+u),'k<'+a],
 [T`f'(4)=0\quad\forall k\in\mathbb R`,T`f(x)-f(4)=(k-5)(x-4)^2`,T`x\ne4\ \Longrightarrow\ (x-4)^2>0`],
 'La derivata si annulla per ogni parametro. Per un massimo stretto la differenza dei valori deve essere negativa nei punti vicini diversi da quello dato. Il caso di uguaglianza darebbe una funzione costante.|The derivative vanishes for every parameter. A strict maximum requires a negative difference at nearby points other than the given one. Equality would give a constant function.|La derivada se anula para todo parámetro. Un máximo estricto exige una diferencia negativa en los puntos próximos distintos del dado. La igualdad daría una función constante.')

 const rolle=F('Estremi alla stessa quota e tangente orizzontale|Endpoints at the same height and a horizontal tangent|Extremos a la misma altura y tangente horizontal',polilinea(t=>[t,t*t/3],-3,3)+';-1.8,0 1.8,0','-3.27,3.2,A;3.28,3.2,B;0,-0.43,P',{tratteggi:'-3,3 3,3',punti:'-3,3;3,3;0,0'})
 parte('rolle','Ipotesi e punti di Rolle|Rolle’s theorem and its hypotheses|Teorema de Rolle e hipótesis',['teorema-rolle'])
 s(1,'Trova il punto interno $c$ previsto dal teorema di Rolle.|Find the interior point $c$ guaranteed by Rolle’s theorem.|Halla el punto interior $c$ que garantiza el teorema de Rolle.',
 '-7 4;-3 8;2 11;4 16;-9 5;-4 15',(u,v)=>[D('f(x)=('+aff(1,-u)+')('+aff(1,-v)+')',seg(u,v)),'c='+fr(u+v,2)],null,null,rolle)
 s(2,'Determina $k$ affinché valga il teorema di Rolle e trova la corrispondente ascissa interna $c$.|Find $k$ so that Rolle’s theorem applies and give the corresponding interior value $c$.|Determina $k$ para que se aplique el teorema de Rolle y halla la abscisa interior $c$.',
 '-5 9;-8 2;1 13;3 17;-11 7;5 21;-2 8',(u,v)=>[D(T`f(x)=x^2+kx-7`,seg(u,v)),D('k='+(-u-v),'c='+fr(u+v,2))],
 [T`f(-2)=-3-2k,\quad f(8)=57+8k`,T`-3-2k=57+8k,\quad 10k=-60`,T`f'(x)=2x-6,\quad -2<3<8`],
 'I polinomi sono continui e derivabili. Imponi l’uguaglianza dei valori agli estremi. Per il parametro così ottenuto annulla la derivata e controlla che la radice sia interna.|Polynomials are continuous and differentiable. Equate the endpoint values. With that parameter set the derivative equal to zero and check that the root lies inside.|Los polinomios son continuos y derivables. Iguala los valores en los extremos. Con ese parámetro anula la derivada y verifica que la raíz sea interior.',rolle)
 s(3,'Trova tutte le ascisse interne con tangente orizzontale nell’intervallo dato.|Find all interior first coordinates with a horizontal tangent on the given interval.|Halla todas las abscisas interiores con tangente horizontal en el intervalo dado.',
 '2;3;5;6;7;9;4',a=>[D(T`f(x)=x^3-${3*a*a}x`,T`[-${a}\sqrt3;${a}\sqrt3]`),T`c=\pm ${a}`],
 [T`f(x)=x(x^2-48),\qquad f(\pm4\sqrt3)=0`,T`f'(x)=3x^2-48=3(x-4)(x+4)`,T`-4\sqrt3<-4<4<4\sqrt3`],
 'Il polinomio soddisfa le ipotesi di Rolle. Il teorema garantisce almeno una radice interna della derivata. La fattorizzazione mostra che qui le radici interne sono due.|The polynomial satisfies the hypotheses of Rolle’s theorem. The theorem guarantees at least one interior zero of the derivative. Factoring shows that there are two here.|El polinomio cumple las hipótesis de Rolle. El teorema garantiza al menos una raíz interior de la derivada. La factorización muestra que aquí hay dos.')

 const lag=F('Tangente parallela alla secante|Tangent parallel to the secant|Tangente paralela a la secante',polilinea(t=>[t,t*t/4],-2,4.4)+';-2,1 4,4;-1,-0.75 4,1.75','-2.28,1.3,A;4.15,4.36,B;1.2,-0.25,P',{punti:'-2,1;4,4;1,0.25'})
 parte('lagrange','Pendenza media e istantanea|Average and instantaneous slopes|Pendientes media e instantánea',['teorema-lagrange','lagrange-velocita'])
 s(1,'Calcola la pendenza della secante per gli estremi del grafico sull’intervallo indicato.|Find the slope of the secant through the graph endpoints on the given interval.|Calcula la pendiente de la secante por los extremos de la gráfica en el intervalo dado.',
 casi,(a,d)=>[D(T`f(x)=x^2+${d}x-3`,seg(-a,d)),2*d-a],null,null,lag)
 s(2,T`Per l’intervallo dato trova il punto di Lagrange $c$ della funzione radice.|Find the mean value point $c$ for the square root function on the given interval.|Halla el punto de Lagrange $c$ de la función raíz en el intervalo dado.`,
 '2 7;3 6;4 9;5 8;6 11;7 12;3 7',(a,d)=>[D(T`f(x)=\sqrt x`,seg(a*a,d*d)),'c='+fr((a+d)**2,4)],
 [T`m=\frac{7-3}{49-9}=\frac1{10}`,T`f'(c)=\frac1{2\sqrt c}=\frac1{10}`,T`\sqrt c=5,\quad 9<25<49`],
 'L’intervallo ha estremi positivi, quindi la funzione è continua e derivabile anche nei punti interni. Uguaglia la derivata alla pendenza media. La radice positiva determina un solo punto.|Both endpoints are positive, so the function is continuous on the interval and differentiable inside it. Equate the derivative to the mean slope. The positive square root gives one point.|Los extremos son positivos, por lo que la función es continua en el intervalo y derivable en su interior. Iguala la derivada a la pendiente media. La raíz positiva determina un solo punto.')
 s(3,'Lo spazio percorso è in metri e il tempo in secondi. Quando la velocità istantanea è uguale a quella media nell’intervallo dato?|Distance is in meters and time in seconds. When does instantaneous speed equal the average over the given interval?|El espacio recorrido se mide en metros y el tiempo en segundos. ¿Cuándo coincide la velocidad instantánea con la media en el intervalo dado?',
 '2 4;3 7;4 6;5 9;6 11;7 12;3 5',(u,d)=>[D(T`s(t)=t^3+${d}t`,seg(0,3*u)),T`t=${u}\sqrt3\,\mathrm{s}`],
 [T`v_m=\frac{s(9)-s(0)}9=\frac{729+45}9=86`,T`v(t)=3t^2+5=86`,T`t^2=27,\quad 0<t<9`],
 'La legge oraria è polinomiale e la velocità è positiva. Il teorema di Lagrange garantisce un istante interno. La soluzione negativa cade fuori dall’intervallo osservato.|The distance function is a polynomial and speed is positive. The mean value theorem guarantees an interior time. The negative solution is outside the observation interval.|La función del espacio es polinómica y la velocidad es positiva. El teorema de Lagrange garantiza un instante interior. La solución negativa queda fuera del intervalo observado.')


 parte('conseguenze','Derivate uguali e monotonia|Equal derivatives and monotonicity|Derivadas iguales y monotonía',['derivata-nulla','stessa-derivata','criterio-monotonia','monotonia-derivata-segno'])
 s(1,T`Due funzioni derivabili su un intervallo hanno la stessa derivata. I punti $u,v$ gli appartengono. Trova $g(v)$.|Two differentiable functions have the same derivative on an interval containing $u,v$. Find $g(v)$.|Dos funciones derivables tienen la misma derivada en un intervalo que contiene $u,v$. Halla $g(v)$.`,
 '3 6 12;5 -7 8;-8 9 -3;2 -1 -4;9 4 11;-3 -8 16',(a,d,z)=>[D('f(u)='+a,'g(u)='+d,'f(v)='+z),'g(v)='+(d+z-a)])
 s(2,T`La funzione è continua su $[a,b]$ e derivabile all’interno. Conosci $f(a)$ e i limiti indicati per la derivata. Trova l’intervallo più stretto garantito per $f(b)$.|The function is continuous on $[a,b]$ and differentiable inside. Given $f(a)$ and the derivative bounds, find the tightest guaranteed interval for $f(b)$.|La función es continua en $[a,b]$ y derivable en el interior. Conoces $f(a)$ y las cotas dadas de la derivada. Halla el intervalo más ajustado garantizado para $f(b)$.`,
 '2 6 1 -3 4;3 9 2 1 4;4 7 11 -4 5;1 5 -7 -3 -1;5 11 4 2 6;7 15 -2 -5 1;2 7 8 -2 3',(u,v,z,l,h)=>[G(D('a='+u,'b='+v,'f(a)='+z),T`${l}\le f'(x)\le ${h}`),T`f(b)\in${seg(z+l*(v-u),z+h*(v-u))}`],
 [T`f(7)-8=5f'(c),\quad 2<c<7`,T`-10\le5f'(c)\le15`,T`8-10\le f(7)\le8+15`],
 'Il teorema di Lagrange lega l’incremento della funzione a un valore della derivata. Il fattore cinque è positivo e conserva i versi. Funzioni lineari con le pendenze estreme raggiungono i due limiti.|The mean value theorem expresses the change in terms of a derivative value. The positive factor five preserves the inequalities. Linear functions with the extreme slopes attain both bounds.|El teorema de Lagrange expresa el incremento mediante un valor de la derivada. El factor positivo cinco conserva los sentidos. Las funciones lineales con las pendientes extremas alcanzan las dos cotas.')
 s(3,'Per quali $k$ il polinomio è strettamente crescente su tutti i reali?|For which $k$ is the polynomial strictly increasing on the real line?|¿Para qué valores de $k$ es el polinomio estrictamente creciente en todos los reales?',
 '2;3;5;6;7;9;4',u=>[T`f(x)=x^3-${3*u}x^2+kx`,T`k\ge ${3*u*u}`],
 [T`f'(x)=3x^2-24x+k=3(x-4)^2+k-48`,T`f'(4)=k-48\ge0`,T`k=48\ \Longrightarrow\ f(x)=(x-4)^3+64`],
 'Una derivata negativa in un punto esclude la crescita. Sopra la soglia la derivata è positiva ovunque. Alla soglia si annulla solo in un punto e la funzione è ancora una cubica strettamente crescente.|A negative derivative at any point rules out increase. Above the threshold the derivative is positive everywhere. At the threshold it vanishes at just one point and the function remains a strictly increasing cubic.|Una derivada negativa en un punto impide el crecimiento. Por encima del umbral la derivada es positiva en todas partes. En el umbral se anula solo en un punto y la cúbica sigue siendo estrictamente creciente.')

 parte('cauchy','Rapporti di incrementi e teorema di Cauchy|Ratios of increments and Cauchy’s theorem|Cocientes de incrementos y teorema de Cauchy',['teorema-cauchy'])
 s(1,T`Calcola il rapporto tra l’incremento di $f$ e quello di $g$ sull’intervallo dato.|Find the change in $f$ divided by the change in $g$ on the given interval.|Calcula el cociente entre el incremento de $f$ y el de $g$ en el intervalo dado.`,
 casi,(a,d)=>[G(D(T`f(x)=x^2+${d}`,T`g(x)=${a}x-3`),'I='+seg(1,d)),fr(d+1,a)])
 s(2,T`Trova il punto $c$ garantito dal teorema di Cauchy.|Find the point $c$ guaranteed by Cauchy’s mean value theorem.|Halla el punto $c$ garantizado por el teorema de Cauchy.`,
 '2 5;3 8;4 7;5 12;6 11;7 10;2 6',(u,v)=>[G(D(T`f(x)=x^3`,T`g(x)=x^2`),'I='+seg(u,v)),'c='+fr(2*(v**3-u**3),3*(v*v-u*u))],
 [T`g'(x)=2x>0\quad(2<x<6)`,T`\frac{216-8}{36-4}=\frac{208}{32}=\frac{13}2`,T`\frac{3c^2}{2c}=\frac{13}2,\quad 3c=13`],
 'I due polinomi sono continui e derivabili. La derivata della seconda funzione non si annulla nell’intervallo. Il valore ricavato è compreso fra due e sei.|Both polynomials are continuous and differentiable. The derivative of the second function never vanishes inside the interval. The result lies between two and six.|Ambos polinomios son continuos y derivables. La derivada de la segunda función no se anula en el intervalo. El resultado está entre dos y seis.')
 s(3,T`Trova il punto interno $c$ in cui il rapporto delle derivate coincide con quello degli incrementi.|Find the interior point $c$ where the ratio of derivatives equals the ratio of increments.|Halla el punto interior $c$ donde el cociente de las derivadas coincide con el de los incrementos.`,
 '2 8;3 12;4 9;5 20;7 28;8 18;6 24',(u,v)=>[G(D(T`f(x)=x`,T`g(x)=\frac1x`),'I='+seg(u,v)),'c='+Math.sqrt(u*v)],
 [T`\frac{24-6}{\frac1{24}-\frac16}=\frac{18}{-\frac18}=-144`,T`g'(c)=-\frac1{c^2}\ne0,\qquad \frac{f'(c)}{g'(c)}=-c^2`,T`c^2=144,\qquad 6<c<24`],
 'L’intervallo è positivo e la funzione reciproca è continua e derivabile. Il rapporto degli incrementi è negativo perché la seconda funzione decresce. Fra le due radici scegli quella positiva.|The interval is positive and the reciprocal function is continuous and differentiable. The ratio of increments is negative because the second function decreases. Choose the positive root.|El intervalo es positivo y la función recíproca es continua y derivable. El cociente de incrementos es negativo porque la segunda función decrece. Elige la raíz positiva.')


 parte('hopital','Rapporti indeterminati e regola di de l’Hôpital|Indeterminate quotients and L’Hôpital’s rule|Cocientes indeterminados y regla de L’Hôpital',['teorema-de-l-hopital','confronto-infiniti'])
 s(1,'Calcola il limite dopo aver riconosciuto la forma indeterminata.|Identify the indeterminate form and evaluate the limit.|Identifica la forma indeterminada y calcula el límite.',
 casi,(a,d)=>[zero(T`\frac{\sin(${a}x)}{\ln(1+${d}x)}`),fr(a,d)])
 s(2,'Calcola il limite verificando se la regola si può applicare una seconda volta.|Find the limit and check whether the rule can be applied a second time.|Calcula el límite comprobando si se puede aplicar la regla por segunda vez.',
 casi+';5 3',(a,d)=>[zero(T`\frac{e^{${a}x}-1-${a}x}{${d}x^2}`),fr(a*a,2*d)],
 [T`\frac00\ \Longrightarrow\ \lim_{x\to0}\frac{5e^{5x}-5}{6x}`,T`\frac00\ \Longrightarrow\ \lim_{x\to0}\frac{25e^{5x}}6`,T`e^0=1`],
 'Entrambi i rapporti hanno numeratore e denominatore che tendono a zero. Le derivate dei denominatori sono diverse da zero vicino al punto escluso. Deriva separatamente numeratore e denominatore a ogni passaggio.|In both quotients the numerator and denominator tend to zero. The denominator derivatives are nonzero in a punctured neighborhood. Differentiate numerator and denominator separately at each step.|En ambos cocientes numerador y denominador tienden a cero. Las derivadas de los denominadores no se anulan en un entorno reducido. Deriva por separado el numerador y el denominador en cada paso.')
 s(3,'Calcola il limite confrontando la crescita dei due logaritmi.|Evaluate the limit by comparing the growth of the two logarithms.|Calcula el límite comparando el crecimiento de los dos logaritmos.',
 '2 5;3 4;4 7;5 8;6 11;7 9;3 7',(a,d)=>[inf(T`\frac{\ln(1+x^{${a}})}{\ln(2+x^{${d}})}`),fr(a,d)],
 [T`\lim_{x\to+\infty}\frac{3x^2}{1+x^3}\cdot\frac{2+x^7}{7x^6}`,T`\lim_{x\to+\infty}\frac{3(1+2x^{-7})}{7(1+x^{-3})}`],
 'Entrambi i logaritmi tendono a più infinito. Per ascisse positive la derivata del denominatore è positiva. Il rapporto delle derivate si semplifica dividendo per la potenza di grado maggiore.|Both logarithms tend to positive infinity. The denominator has positive derivative for positive inputs. Simplify the ratio of derivatives by dividing by the highest power.|Los dos logaritmos tienden a más infinito. La derivada del denominador es positiva para valores positivos. Simplifica el cociente de las derivadas dividiendo por la potencia de mayor grado.')

 parte('prodotti','Prodotti e differenze indeterminate|Indeterminate products and differences|Productos y diferencias indeterminados',['forma-zero-per-infinito','forma-infinito-meno-infinito','confronto-infiniti'])
 s(1,'Calcola il limite riscrivendo il prodotto come un rapporto.|Find the limit by rewriting the product as a quotient.|Calcula el límite escribiendo el producto como un cociente.',
 casi,(a,d)=>[T`\lim_{x\to0^+}x^{${a}}\ln(${d}x)`,0])
 s(2,'Calcola il limite portando il fattore esterno al denominatore.|Find the limit by moving the outside factor to the denominator.|Calcula el límite pasando el factor exterior al denominador.',
 casi+';7 4',(a,d)=>[inf(T`${a}x\ln\left(1+\frac{${d}}x\right)`),a*d],
 [T`7\lim_{x\to+\infty}\frac{\ln(1+\frac4x)}{\frac1x}`,T`7\lim_{x\to+\infty}\frac{-4x^{-2}}{(1+\frac4x)(-x^{-2})}`,T`7\lim_{x\to+\infty}\frac4{1+\frac4x}`],
 'Il prodotto ha un fattore che diverge e uno che tende a zero. Il nuovo rapporto è una forma zero su zero e la derivata della funzione reciproca non si annulla per valori positivi.|One factor diverges and the other tends to zero. The new quotient has the form zero over zero and the derivative of the reciprocal never vanishes for positive inputs.|Un factor diverge y el otro tiende a cero. El nuevo cociente presenta la forma cero entre cero y la derivada de la función recíproca no se anula para valores positivos.')
 s(3,'Riunisci la differenza in una frazione e calcola il limite.|Combine the difference into one fraction and find the limit.|Reduce la diferencia a una fracción y calcula el límite.',
 '2;3;5;6;7;9;4',a=>[T`\lim_{x\to0^+}\left(\frac1x-\frac{${a}}{e^{${a}x}-1}\right)`,fr(a,2)],
 [T`\lim_{x\to0^+}\frac{e^{4x}-1-4x}{x(e^{4x}-1)}`,T`\lim_{x\to0^+}\frac{4e^{4x}-4}{e^{4x}-1+4xe^{4x}}`,T`\lim_{x\to0^+}\frac{16e^{4x}}{8e^{4x}+16xe^{4x}}`,T`\frac{16}8=2`],
 'I due termini divergono entrambi a più infinito. Dopo averli riuniti applica due volte la regola ai rapporti di forma zero su zero. Le derivate dei denominatori sono positive per ascisse positive.|Both terms tend to positive infinity. After combining them, apply the rule twice to the zero over zero quotients. The denominator derivatives are positive for positive inputs.|Ambos términos tienden a más infinito. Una vez reunidos, aplica la regla dos veces a los cocientes de forma cero entre cero. Las derivadas de los denominadores son positivas para valores positivos.')

 parte('potenze','Potenze con esponente variabile|Powers with variable exponents|Potencias con exponente variable',['forme-esponenziali','teorema-de-l-hopital'])
 s(1,'Calcola il limite della potenza con base tendente a uno.|Find the limit of the power whose base tends to one.|Calcula el límite de la potencia cuya base tiende a uno.',
 casi,(a,d)=>[inf(T`\left(1+\frac{${a}}x\right)^{${d}x}`),T`e^{${a*d}}`])
 s(2,'Calcola il limite della forma zero alla zero passando al logaritmo.|Evaluate the zero-to-zero form by taking logarithms.|Calcula el límite de la forma cero elevado a cero tomando logaritmos.',
 casi+';3 7',(a,d)=>[T`\lim_{x\to0^+}(${a}x)^{${d}x}`,1],
 [T`y=(3x)^{7x},\quad\ln y=7x\ln(3x)`,T`\lim_{x\to0^+}\ln y=7\lim_{x\to0^+}\frac{\ln(3x)}{x^{-1}}`,T`7\lim_{x\to0^+}\frac{x^{-1}}{-x^{-2}}=7\lim_{x\to0^+}(-x)=0`,T`e^0=1`],
 'La base è positiva a destra dello zero. Nel logaritmo il prodotto diventa un rapporto di quantità divergenti. La regola dà limite nullo per il logaritmo. Torna alla potenza con l’esponenziale.|The base is positive to the right of zero. In the logarithm rewrite the product as a quotient of divergent quantities. The rule gives zero for the log limit. Exponentiate to return to the power.|La base es positiva a la derecha del cero. En el logaritmo escribe el producto como cociente de cantidades divergentes. La regla da límite cero para el logaritmo. Vuelve a la potencia con la exponencial.')
 s(3,'Trova il limite esatto della potenza con base divergente ed esponente tendente a zero.|Find the exact limit as the base diverges and the exponent tends to zero.|Halla el límite exacto de la potencia con base divergente y exponente que tiende a cero.',
 casi+';3 4',(a,d)=>[inf(T`(x^{${a}}+5)^{\frac1{${d}\ln x}}`),T`e^{${fr(a,d)}}`],
 [T`\ln y=\frac{\ln(x^3+5)}{4\ln x}`,T`\lim_{x\to+\infty}\ln y=\lim_{x\to+\infty}\frac{3x^2}{x^3+5}\cdot\frac x4`,T`\lim_{x\to+\infty}\frac3{4+20x^{-3}}=\frac34`],
 'Per valori maggiori di uno la base è positiva e il logaritmo al denominatore è diverso da zero. Calcola il limite del logaritmo con la regola di de l’Hôpital e usa la continuità dell’esponenziale.|For inputs greater than one the base is positive and the logarithm in the denominator is nonzero. Apply L’Hôpital’s rule to the logarithm and use continuity of the exponential.|Para valores mayores que uno la base es positiva y el logaritmo del denominador no se anula. Aplica la regla de L’Hôpital al logaritmo y usa la continuidad de la exponencial.')
}
