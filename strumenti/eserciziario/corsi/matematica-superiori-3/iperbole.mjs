import {coniche} from '../../coniche.mjs'
export default function(b) {
 const {parte}=b,{s,F,p,P,ip,fr,dati:D,righe:G,polilinea}=coniche(b),T=String.raw
 const rami=[-1,1].map(z=>polilinea(t=>[z*3*Math.cosh(t),2*Math.sinh(t)],-1.42,1.42)).join(';')
 const assi=F('I due rami e i vertici|The two branches and vertices|Las dos ramas y los vértices',rami,'-3.63,-0.83,A;3.65,-0.83,B;0.05,-0.83,O',{punti:'-3,0;3,0;0,0',tratteggi:'-6.5,0 6.5,0'})
 const asintoti=F('Rami e diagonali del rettangolo|Branches and diagonals of the rectangle|Ramas y diagonales del rectángulo',rami+';-3,-2 -3,2 3,2 3,-2 -3,-2','0,0.83,O;0,-2.8,2a;3.64,-0.24,2b',{tratteggi:'-6.6,-4.4 6.6,4.4;-6.6,4.4 6.6,-4.4'})
 const terne='7 24 25;15 8 17;9 12 15;20 21 29;12 35 37;16 30 34;10 24 26'
 parte('distanze','Differenza delle distanze focali|Difference of focal distances|Diferencia de distancias focales',['definizione'])
 s(1,'Da un punto $P$ dell’iperbole sono note le due distanze focali. Trova la distanza fra i vertici.|The focal distances of a point $P$ on the hyperbola are known. Find the distance between the vertices.|Se conocen las distancias focales de un punto $P$ de la hipérbola. Halla la distancia entre los vértices.',
 '8 26;31 7;12 28;41 5;19 49;47 21',(u,v)=>[D('PF_1='+u,'PF_2='+v),'2a='+Math.abs(u-v)])
 s(2,'I fuochi sono sull’asse orizzontale, $F_1$ a sinistra e $F_2$ a destra. Sul ramo destro trova la distanza dal fuoco di sinistra.|The foci lie on the horizontal axis, $F_1$ on the left and $F_2$ on the right. For a point on the right branch find its distance from the left focus.|Los focos están en el eje horizontal, $F_1$ a la izquierda y $F_2$ a la derecha. Para un punto de la rama derecha halla su distancia al foco izquierdo.',
 '3 11;5 13;8 15;9 8;12 17;15 14;7 9',(a,v)=>[D('a='+a,'PF_2='+v),'PF_1='+(2*a+v)],
 [T`PF_1>PF_2,\quad PF_1-PF_2=2a`,T`PF_1=9+2\cdot7`,T`23-9=14`],
 'Il punto è più vicino al fuoco di destra. Per questo la differenza tra la prima distanza e la seconda è positiva. Il controllo restituisce la distanza tra i vertici.|The point is nearer the right focus. Therefore the first distance minus the second is positive. The check recovers the separation of the vertices.|El punto está más cerca del foco derecho. Por eso la primera distancia menos la segunda es positiva. La comprobación recupera la separación de los vértices.')
 s(3,'Un vertice dista $m$ dal fuoco vicino e $M$ da quello lontano. Calcola $a$ e la semidistanza focale $c$.|A vertex lies at distances $m$ and $M$ from the nearer and farther foci. Calculate $a$ and half the focal separation $c$.|Un vértice dista $m$ del foco próximo y $M$ del lejano. Calcula $a$ y la semidistancia focal $c$.',
 '2 16;7 19;9 33;14 28;6 36;11 39;5 23',(m,n)=>[D('m='+m,'M='+n),D('a='+(n-m)/2,'c='+(n+m)/2)],
 [T`m=c-a,\quad M=c+a`,T`2c=5+23=28,\quad 2a=23-5=18`,T`14-9=5,\quad14+9=23`],
 'Il vertice si trova tra i fuochi. Le due distanze sommate danno la distanza focale, mentre la loro differenza dà la distanza tra i vertici.|The vertex lies between the foci. The distances add up to the focal separation, and their difference is the separation of the vertices.|El vértice está entre los focos. Las distancias suman la separación focal y su diferencia da la separación entre los vértices.')

 parte('vertici','Vertici e fascia senza punti|Vertices and the gap between branches|Vértices y franja sin puntos',['assi','punti'])
 s(1,'Trova le coordinate dei vertici $A$ e $B$, da sinistra a destra.|Find the vertices $A$ and $B$, from left to right.|Halla los vértices $A$ y $B$, de izquierda a derecha.',
 '3 14;6 53;8 19;10 47;11 130;14 34',(a,k)=>[ip(a*a,k),D('A'+p(-a,0),'B'+p(a,0))],null,null,assi)
 s(2,'Determina l’intervallo aperto delle ordinate tra i due rami che la curva non raggiunge.|Find the open interval of missing second coordinates between the branches.|Halla el intervalo abierto de ordenadas entre las ramas que la curva no alcanza.',
 '2 7;3 8;4 11;5 7;7 5;9 4;6 5',(a,d)=>[T`${d*d}y^2-${a*a}x^2=${a*a*d*d}`,p(-a,a)],
 [ip(25,36,0,0,true),T`y^2=36\left(1+\frac{x^2}{25}\right)\ge36`,T`|y|\ge 6`],
 'Porta il termine in $x^2$ a destra. Il valore più piccolo di $y^2$ si ha per $x=0$. Le ordinate dei vertici sono ammesse e restano fuori dall’intervallo richiesto.|Move the term in $x^2$ to the right. The least value of $y^2$ occurs at $x=0$. The vertices are on the curve, so their second coordinates are excluded from the gap.|Pasa el término en $x^2$ a la derecha. El mínimo de $y^2$ se alcanza en $x=0$. Las ordenadas de los vértices están permitidas y quedan fuera del intervalo pedido.')
 s(3,'L’iperbole ha centro nell’origine e assi di simmetria coordinati. Conosci il vertice $V$ e un punto $P$. Ricava l’equazione.|The hyperbola is centered at the origin and symmetric about both coordinate axes. Given vertex $V$ and point $P$, find its equation.|La hipérbola tiene centro en el origen y es simétrica respecto de ambos ejes coordenados. Conoces el vértice $V$ y un punto $P$. Halla su ecuación.',
 '1 3;3 1;4 3;5 2;6 5;7 4;2 3',(u,v)=>[D('V'+p(3*u,0),'P'+p(5*u,4*v)),ip(9*u*u,9*v*v)],
 [T`a=6,\qquad \frac{100}{36}-\frac{144}{b^2}=1`,T`\frac{144}{b^2}=\frac{16}{9}`,T`b^2=144\cdot\frac9{16}=81`],
 'Il vertice è sull’asse orizzontale. Sostituisci le coordinate di $P$ per determinare il secondo denominatore. Il controllo dà $\dfrac{25}{9}-\dfrac{16}{9}=1$.|The vertex is on the horizontal axis. Substitute the coordinates of $P$ to determine the second denominator. The check gives $\dfrac{25}{9}-\dfrac{16}{9}=1$.|El vértice está en el eje horizontal. Sustituye las coordenadas de $P$ para obtener el segundo denominador. La comprobación da $\dfrac{25}{9}-\dfrac{16}{9}=1$.')


 parte('fuochi','Fuochi ed eccentricità|Foci and eccentricity|Focos y excentricidad',['fuochi'])
 s(1,'Calcola la semidistanza focale $c$.|Find half the distance between the foci, $c$.|Calcula la semidistancia focal $c$.',
 terne.split(';').slice(0,6).join(';'),(a,d,c)=>[ip(a*a,d*d),'c='+c])
 s(2,'Trova entrambi i fuochi e l’eccentricità.|Find both foci and the eccentricity.|Halla ambos focos y la excentricidad.',
 terne,(a,d,c)=>[ip(d*d,a*a,0,0,true),D(T`(0;\pm ${c})`,'e='+fr(c,a))],
 [T`a^2=100,\quad b^2=576`,T`c^2=a^2+b^2=676,\quad c=26`,T`e=\frac ca=\frac{26}{10}=\frac{13}{5}>1`],
 'Il termine positivo è quello in $y^2$. I fuochi si trovano sull’asse verticale. L’eccentricità supera uno perché i fuochi sono più lontani dal centro dei vertici.|The positive term contains $y^2$. The foci lie on the vertical axis. The eccentricity exceeds one because the foci are farther from the center than the vertices are.|El término positivo contiene $y^2$. Los focos se sitúan en el eje vertical. La excentricidad supera la unidad porque los focos están más lejos del centro que los vértices.')
 s(3,'L’iperbole è centrata nell’origine e ha i fuochi sull’asse orizzontale. Dai dati focali ricava l’equazione.|The hyperbola is centered at the origin with foci on the horizontal axis. Use the focal data to find its equation.|La hipérbola tiene centro en el origen y focos en el eje horizontal. Usa los datos focales para hallar su ecuación.',
 '4 7;5 11;6 13;8 15;11 17;12 19;7 9',(a,c)=>[D('F_1F_2='+2*c,'e='+fr(c,a)),ip(a*a,c*c-a*a)],
 [T`c=\frac{18}{2}=9,\quad a=\frac{c}{e}=9\cdot\frac79=7`,T`b^2=c^2-a^2=81-49=32`,T`\sqrt{49+32}=9`],
 'Dall’eccentricità risali alla distanza tra il centro e ciascun vertice. Il quadrato di questa distanza è il denominatore del termine positivo.|Use the eccentricity to find the distance from the center to each vertex. Its square is the denominator of the positive term.|Usa la excentricidad para obtener la distancia del centro a cada vértice. Su cuadrado es el denominador del término positivo.')

 parte('asintoti','Asintoti e rettangolo di riferimento|Asymptotes and the reference rectangle|Asíntotas y rectángulo de referencia',['asintoti'])
 s(1,'Trova il valore positivo della pendenza di un asintoto.|Find the positive slope of an asymptote.|Halla la pendiente positiva de una asíntota.',
 '2 5;3 7;4 9;6 7;8 3;11 4',(a,d)=>[ip(a*a,d*d),'m='+fr(d,a)],null,null,asintoti)
 s(2,'Scrivi le equazioni degli asintoti della curva con asse trasverso verticale.|Write the equations of the asymptotes of this hyperbola with vertical transverse axis.|Escribe las ecuaciones de las asíntotas de esta hipérbola de eje transverso vertical.',
 '4 5;5 11;7 3;8 9;9 14;12 7;6 11',(a,d)=>[ip(d*d,a*a,0,0,true),T`y=\pm ${fr(a,d)}x`],
 [T`\frac{y^2}{36}-\frac{x^2}{121}=0`,T`121y^2=36x^2`,T`(11y-6x)(11y+6x)=0`],
 'Per gli asintoti di questa iperbole centrata uguaglia a zero la parte quadratica. Le due rette passano per l’origine e hanno pendenze opposte.|Set the quadratic part equal to zero to find the asymptotes of this centered hyperbola. Both lines pass through the origin and have opposite slopes.|Iguala a cero la parte cuadrática para obtener las asíntotas de esta hipérbola centrada. Las rectas pasan por el origen y tienen pendientes opuestas.')
 s(3,'Sono dati il vertice destro e un asintoto di un’iperbole con centro nell’origine e asse trasverso orizzontale. Ricava l’equazione.|Given the right vertex and one asymptote of an origin-centered hyperbola with horizontal transverse axis, find its equation.|Se conocen el vértice derecho y una asíntota de una hipérbola con centro en el origen y eje transverso horizontal. Halla la ecuación.',
 '10 4;12 8;15 6;16 12;21 14;25 15;14 10',(a,d)=>[D('V'+p(a,0),'y='+fr(d,a)+'x'),ip(a*a,d*d)],
 [T`a=14,\quad \frac ba=\frac57`,T`b=14\cdot\frac57=10`,T`a^2=196,\qquad b^2=100`],
 'L’asintoto passa per un angolo del rettangolo di riferimento. Il rapporto tra altezza e larghezza è la sua pendenza. Verifica che il vertice soddisfi l’equazione con ordinata zero.|The asymptote passes through a corner of the reference rectangle. Its slope is the ratio of height to width. Check that the vertex satisfies the equation at height zero.|La asíntota pasa por una esquina del rectángulo de referencia. Su pendiente es el cociente entre altura y anchura. Comprueba que el vértice cumple la ecuación con ordenada cero.',asintoti)

 parte('sezioni','Corde e rette per il centro|Chords and lines through the center|Cuerdas y rectas por el centro',['punti','asintoti'])
 s(1,'Ricava le due ascisse corrispondenti all’ordinata data.|Find both first coordinates for the given second coordinate.|Calcula las dos abscisas correspondientes a la ordenada dada.',
 '2 1;3 2;4 1;5 3;6 7;7 9',(u,v)=>[D(ip(9*u*u,9*v*v),'y='+(-4*v)),T`x=\pm ${5*u}`])
 s(2,'Calcola la lunghezza della corda intercettata sulla retta verticale.|Find the length of the chord cut out on the vertical line.|Calcula la longitud de la cuerda sobre la recta vertical.',
 '1 2;2 3;3 1;4 5;5 2;6 4;2 5',(u,v)=>[D(ip(16*u*u,16*v*v),'x='+5*u),'L='+6*v],
 [T`\frac{y^2}{400}=\frac{100}{64}-1=\frac{9}{16}`,T`y^2=225,\quad y=\pm15`,T`L=|15-(-15)|`],
 'Sostituisci l’ascissa e conserva entrambe le radici. I punti sono sullo stesso ramo e hanno ordinate opposte, quindi la lunghezza è il doppio dell’ordinata positiva.|Substitute the first coordinate and keep both roots. The endpoints lie on the same branch and have opposite second coordinates, so double the positive one to find the length.|Sustituye la abscisa y conserva ambas raíces. Los extremos están en la misma rama y tienen ordenadas opuestas. La longitud es el doble de la ordenada positiva.')
 s(3,'Per quali pendenze $m$ la retta $y=mx$ taglia l’iperbole in due punti distinti?|For which slopes $m$ does the line $y=mx$ cut the hyperbola at two distinct points?|¿Para qué pendientes $m$ corta la recta $y=mx$ a la hipérbola en dos puntos distintos?',
 '4 7;5 2;7 8;8 13;10 3;13 6;9 5',(a,d)=>[ip(a*a,d*d),T`-${fr(d,a)}<m<${fr(d,a)}`],
 [T`x^2\left(\frac1{81}-\frac{m^2}{25}\right)=1`,T`\frac1{81}-\frac{m^2}{25}>0`,T`81m^2<25`],
 'Il coefficiente di $x^2$ deve essere positivo per ottenere due radici reali opposte. Al limite si ottiene un asintoto e l’equazione si riduce a $0=1$.|The coefficient of $x^2$ must be positive to give two opposite real roots. At either bound the line is an asymptote and the equation reduces to $0=1$.|El coeficiente de $x^2$ debe ser positivo para obtener dos raíces reales opuestas. En cada extremo la recta es una asíntota y la ecuación se reduce a $0=1$.')

 const prodotto=F('Prodotto costante positivo|Positive constant product|Producto constante positivo',[-1,1].map(z=>polilinea(t=>[z*t,z*4/t],0.8,5)).join(';'),'-0.5,-0.6,O;5.5,-0.58,x;-0.45,5.25,y',{tratteggi:'-5.3,0 5.3,0;0,-5.3 0,5.3'})
 parte('equilatera','Iperbole equilatera e prodotto costante|Rectangular hyperbola and constant product|Hipérbola equilátera y producto constante',['equilatera'])
 s(1,'L’iperbole $xy=k$ passa per il punto indicato. Calcola $k$.|The hyperbola $xy=k$ passes through the given point. Find $k$.|La hipérbola $xy=k$ pasa por el punto dado. Calcula $k$.',
 '2 11;-3 -14;4 13;-5 -7;8 9;-11 -6',(x,y)=>['P'+p(x,y),'k='+x*y],null,null,prodotto)
 s(2,'I punti $P$ e $Q$ appartengono alla stessa iperbole $xy=k$. Trova l’ordinata incognita.|Points $P$ and $Q$ lie on the same hyperbola $xy=k$. Find the missing second coordinate.|Los puntos $P$ y $Q$ pertenecen a la misma hipérbola $xy=k$. Halla la ordenada desconocida.',
 '2 5 3;3 7 4;4 3 8;5 9 2;6 11 5;7 8 6;4 9 3',(u,v,z)=>[D('P'+p(-u,v*z),'Q'+p(v,'t')),'t='+(-u*z)],
 [T`k=(-4)\cdot27=-108`,T`9t=-108,\qquad t=\frac{-108}9`,T`9\cdot(-12)=-108`],
 'Il prodotto delle coordinate resta costante nei due rami. Il valore negativo impone coordinate di segno opposto per ciascun punto.|The product of the coordinates stays constant on both branches. A negative product requires coordinates of opposite signs at each point.|El producto de las coordenadas es constante en ambas ramas. Un producto negativo exige coordenadas de signos opuestos en cada punto.')
 s(3,'Trova entrambe le intersezioni della curva con la retta.|Find both intersections of the curve and the line.|Halla ambas intersecciones de la curva con la recta.',
 '2 3;3 5;4 2;5 4;6 3;7 2;3 4',(a,m)=>[D('xy='+m*a*a,'y='+m+'x'),D(p(-a,-m*a),p(a,m*a))],
 [T`x\cdot4x=36,\qquad x^2=9`,T`x=\pm3,\qquad y=4x`,T`(-3)(-12)=3\cdot12=36`],
 'Sostituisci l’espressione dell’ordinata nel prodotto. Ogni ascissa determina una sola ordinata e i due punti si corrispondono per simmetria centrale.|Substitute the expression for the second coordinate into the product. Each first coordinate gives one second coordinate, and the two points are symmetric about the origin.|Sustituye la expresión de la ordenada en el producto. Cada abscisa determina una sola ordenada y los dos puntos son simétricos respecto del origen.',prodotto)

 parte('traslata','Centro, vertici e asintoti traslati|Translated center, vertices and asymptotes|Centro, vértices y asíntotas trasladados',['traslata','asintoti'])
 s(1,'Individua il centro della curva.|Locate the center of the curve.|Localiza el centro de la curva.',
 '4 7;-5 6;2 -8;-3 -11;7 12;9 -13',(h,k)=>[ip(27,11,h,k),'C'+p(h,k)])
 s(2,'Determina le coordinate dei vertici dell’iperbole traslata.|Find the vertices of the translated hyperbola.|Halla los vértices de la hipérbola trasladada.',
 '5 2 4;-4 7 5;8 -3 6;9 4 7;-7 -3 8;-8 5 9;-2 -6 5',(h,k,a)=>[ip(37,a*a,h,k,true),D(p(h,k-a),p(h,k+a))],
 [T`C(-2;-6),\qquad a=\sqrt{25}=5`,T`x=-2\ \Longrightarrow\ (y+6)^2=25`,T`y=-6\pm5`],
 'Il termine positivo individua la direzione verticale. L’ascissa è quella del centro. Le due ordinate devono avere media $-6$.|The positive term indicates the vertical direction. The first coordinate is that of the center. The two second coordinates must average $-6$.|El término positivo indica la dirección vertical. La abscisa coincide con la del centro. La media de las dos ordenadas debe ser $-6$.')
 s(3,'Calcola le intercette sull’asse verticale degli asintoti. Ordinale dalla minore alla maggiore.|Calculate the vertical intercepts of the asymptotes in increasing order.|Calcula las ordenadas en el origen de las asíntotas y ordénalas de menor a mayor.',
 '4 3 2;5 -7 4;6 9 5;7 -4 3;8 7 6;9 -11 8;3 -5 4',(h,k,d)=>[ip(h*h,d*d,h,k),D('q_1='+(k-d),'q_2='+(k+d))],
 [T`y+5=\pm\frac43(x-3)`,T`x=0\ \Longrightarrow\ y+5=\pm4`,T`y=-5\pm4`],
 'Scrivi le rette nelle coordinate relative al centro. Per le intercette poni a zero l’ascissa nel sistema iniziale. La media dei due valori coincide con l’ordinata del centro.|Write the lines in coordinates relative to the center. For the intercepts set the original first coordinate to zero. The two values average to the second coordinate of the center.|Escribe las rectas en coordenadas relativas al centro. Para las ordenadas en el origen anula la abscisa en el sistema inicial. La media de los dos valores coincide con la ordenada del centro.')

 const om=(h,k,z)=>T`y=\frac{${P([k,'x'],[z-k*h])}}{${P([1,'x'],[-h])}}`
 parte('omografica','Funzione omografica e reciproco traslato|Linear fractional functions and shifted reciprocals|Función homográfica y recíproco trasladado',['omografica','traslata'])
 s(1,'Trova gli asintoti della funzione omografica.|Find the asymptotes of the linear fractional function.|Halla las asíntotas de la función homográfica.',
 '3 2 1;4 -5 2;-6 -3 5;-7 4 3;9 5 -8;8 -2 -1',(h,k,z)=>[om(h,k,z),D('x='+h,'y='+k)])
 s(2,'Riscrivi la curva nella forma $(x-h)(y-k)=K$.|Rewrite the curve in the form $(x-h)(y-k)=K$.|Reescribe la curva en la forma $(x-h)(y-k)=K$.',
 '5 3 7;2 -5 -8;-4 3 9;6 4 -11;-8 -5 -13;9 -7 14;-3 2 -7',(h,k,z)=>[om(h,k,z),'('+P([1,'x'],[-h])+')('+P([1,'y'],[-k])+')='+z],
 [T`2x-1=2(x+3)-7`,T`y=2-\frac{7}{x+3},\quad x\ne-3`,T`(x+3)y=2(x+3)-7`],
 'Separa un multiplo del denominatore e il resto. Il resto è diverso da zero, quindi il prodotto finale esclude già l’ascissa vietata.|Split the numerator into a multiple of the denominator and a remainder. The nonzero remainder means that the final product already excludes the forbidden first coordinate.|Separa un múltiplo del denominador y el resto. Como el resto es distinto de cero, el producto final ya excluye la abscisa prohibida.')
 s(3,'Determina la funzione omografica non costante che ha gli asintoti dati e passa per $P$.|Find the nonconstant linear fractional function with the given asymptotes passing through $P$.|Determina la función homográfica no constante con las asíntotas dadas que pasa por $P$.',
 '-5 4 2 3;4 -6 -3 5;7 5 4 -3;-6 -4 -2 -7;2 7 5 6;9 -3 -4 2;3 -2 2 5',(h,k,u,v)=>[D('x='+h,'y='+k,'P'+p(h+u,k+v)),om(h,k,u*v)],
 [T`(x-3)(y+2)=K`,T`K=(5-3)(3+2)=10`,T`y=-2+\frac{10}{x-3}=\frac{-2(x-3)+10}{x-3}`,T`\frac{-2\cdot5+16}{5-3}=3`],
 'Gli asintoti individuano il centro e il punto determina il prodotto costante. Isola l’ordinata e unisci le frazioni. Verifica sostituendo l’ascissa del punto.|The asymptotes locate the center and the point determines the constant product. Solve for the second coordinate and combine the fractions. Check by substituting the first coordinate of the point.|Las asíntotas determinan el centro y el punto fija el producto constante. Despeja la ordenada y reúne las fracciones. Comprueba sustituyendo la abscisa del punto.')
}
