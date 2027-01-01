import {coniche} from '../../coniche.mjs'
export default function(b) {
 const {parte}=b,{s,F,p,P,e,fr,dati:D,righe:G,polilinea}=coniche(b),T=String.raw
 const ovale=polilinea(t=>[5*Math.cos(t),3*Math.sin(t)],0,2*Math.PI)
 const fuochi=F('Distanze di P dai due fuochi|Distances from P to the two foci|Distancias de P a los dos focos',ovale+';-4,0 3,2.4 4,0','-4,-0.73,F_1;4,-0.73,F_2;3.35,2.82,P',{punti:'-4,0;4,0;3,2.4',tratteggi:'-5,0 5,0'})
 const assi=F('Semiassi orizzontale e verticale|Horizontal and vertical semiaxes|Semiejes horizontal y vertical',ovale+';0,3 0,0 5,0','2.3,-0.6,u;-0.48,1.3,v;-0.5,-0.6,O',{tratteggi:'-5,0 0,0 0,-3'})
 const terne='17 8 15;20 16 12;25 7 24;29 21 20;37 35 12;26 10 24;13 12 5'
 parte('distanze','Somma e limiti delle distanze focali|Sum and bounds of focal distances|Suma y límites de las distancias focales',['definizione','distanze-focali'])
 s(1,'P appartiene all’ellisse di semiasse maggiore $a$. Calcola la distanza dal secondo fuoco.|P lies on the ellipse with semimajor axis $a$. Find its distance from the second focus.|P pertenece a la elipse de semieje mayor $a$. Calcula su distancia al segundo foco.',
 '7 9;11 5;16 20;18 17;23 29;27 40;14 19',(a,d)=>[D('a='+a,'PF_1='+d),'PF_2='+(2*a-d)],
 [T`PF_1+PF_2=2a=28`,T`PF_2=28-19`,T`19+9=28`],
 'La somma delle distanze è la lunghezza dell’asse maggiore. Raddoppia il semiasse prima di sottrarre la distanza nota.|The distances add up to the length of the major axis. Double the semimajor axis before subtracting the known distance.|Las distancias suman la longitud del eje mayor. Duplica el semieje mayor antes de restar la distancia conocida.',fuochi)
 s(2,'Dati l’asse maggiore e la distanza tra i fuochi, trova l’intervallo dei valori di $PF_1$.|Given the major axis length and the distance between the foci, find the range of $PF_1$.|Dadas la longitud del eje mayor y la distancia entre los focos, halla el intervalo de valores de $PF_1$.',
 '9 7;14 6;20 15;22 17;27 11;31 23',(a,c)=>[D('2a='+2*a,'F_1F_2='+2*c),T`PF_1\in[${a-c};${a+c}]`],null,null,fuochi)
 s(3,'Le distanze di P dai fuochi hanno somma $S$ e differenza orientata $d=PF_1-PF_2$. Trova le due distanze e la minima distanza possibile tra i fuochi.|The focal distances of P have sum $S$ and signed difference $d=PF_1-PF_2$. Find both distances and the least possible separation of the foci.|Las distancias focales de P tienen suma $S$ y diferencia con signo $d=PF_1-PF_2$. Halla ambas distancias y la separación mínima entre los focos.',
 '26 6;38 -10;44 16;50 -28;52 14;68 -48;34 -8',(u,d)=>[D('S='+u,'d='+d),G(D('PF_1='+(u+d)/2,'PF_2='+(u-d)/2),T`\min F_1F_2=${Math.abs(d)}`)],
 [T`2PF_1=S+d=34-8=26`,T`PF_1=13,\quad PF_2=34-13=21`,T`F_1F_2\ge |13-21|=8`],
 'Sommando le equazioni si elimina la seconda distanza. Il minimo si raggiunge allineando i fuochi dalla stessa parte di P. La loro distanza è allora la differenza in valore assoluto.|Adding the equations eliminates the second distance. The minimum occurs when the foci lie on the same ray from P. Their separation then equals the absolute difference.|Al sumar las ecuaciones se elimina la segunda distancia. El mínimo se alcanza al colocar los focos en la misma semirrecta desde P. Su separación es entonces la diferencia en valor absoluto.')

 parte('assi','Semiassi e coordinate relative|Semiaxes and scaled coordinates|Semiejes y coordenadas relativas',['assi','riscalamento'])
 s(1,'Trova le lunghezze degli assi orizzontale e verticale, in quest’ordine.|Find the lengths of the horizontal and vertical axes, in that order.|Halla las longitudes de los ejes horizontal y vertical, en ese orden.',
 '12 5;7 4;15 6;16 11;19 9;23 13',(u,v)=>[e(u*u,v*v),D(2*u,2*v)],null,null,assi)
 s(2,'Ricava il semiasse orizzontale $u$ e il semiasse verticale $v$.|Find the horizontal semiaxis $u$ and the vertical semiaxis $v$.|Halla el semieje horizontal $u$ y el semieje vertical $v$.',
 '3 7;4 9;5 11;7 8;9 13;8 15;6 11',(u,v)=>[T`${v*v}x^2+${u*u}y^2=${u*u*v*v}`,D('u='+u,'v='+v)],
 [T`\frac{121x^2}{4356}+\frac{36y^2}{4356}=1`,e(36,121),T`u=\sqrt{36},\qquad v=\sqrt{121}`],
 'Dividi per il termine a destra. Il denominatore sotto ciascun quadrato è il quadrato del semiasse corrispondente. Con $x=6$ e $y=0$ il primo termine iniziale vale proprio $4356$.|Divide by the right side. Each denominator is the square of the corresponding semiaxis. At $x=6$ and $y=0$ the first term in the original equation is indeed $4356$.|Divide por el segundo miembro. Cada denominador es el cuadrado del semieje correspondiente. Con $x=6$ e $y=0$ el primer término inicial vale exactamente $4356$.')
 s(3,'Il punto $P$ dell’ellisse ha coordinate relative $(x/u;y/v)$ sulla circonferenza unitaria. Ricava $P$.|Point $P$ on the ellipse has scaled coordinates $(x/u;y/v)$ on the unit circle. Find $P$.|El punto $P$ de la elipse tiene coordenadas relativas $(x/u;y/v)$ en la circunferencia unidad. Halla $P$.',
 '2 1 -3 4;3 2 4 -3;4 1 -4 -3;5 3 3 4;6 5 4 3;7 4 3 -4;4 3 -3 4',(a,b,x,y)=>[G(D('u='+5*a,'v='+5*b),p(fr(x,5),fr(y,5))),'P'+p(a*x,b*y)],
 [T`x=20\left(-\frac35\right)=-12`,T`y=15\cdot\frac45=12`,T`\frac{144}{400}+\frac{144}{225}=\frac9{25}+\frac{16}{25}=1`],
 'Moltiplica la prima coordinata per il semiasse orizzontale e la seconda per quello verticale. Il segno di ciascuna coordinata si conserva.|Multiply the first coordinate by the horizontal semiaxis and the second by the vertical one. Each coordinate keeps its sign.|Multiplica la primera coordenada por el semieje horizontal y la segunda por el vertical. Se conserva el signo de cada coordenada.',assi)

 parte('fuochi','Orientazione e fuochi|Orientation and foci|Orientación y focos',['assi','fuochi'])
 s(1,'Calcola il quadrato della semidistanza focale $c$.|Let $c$ be half the distance between the foci. Compute its square.|Calcula el cuadrado de la semidistancia focal $c$.',
 '22 13;35 9;16 63;47 41;75 23;15 86',(a,b)=>[e(a,b),'c^2='+Math.abs(a-b)])
 s(2,'Trova le coordinate di entrambi i fuochi.|Find the coordinates of both foci.|Halla las coordenadas de ambos focos.',
 terne,(a,c,b)=>[e(b*b,a*a),T`(0;\pm ${c})`],
 [T`169>25,\quad a=13,\quad b=5`,T`c^2=a^2-b^2=169-25=144`,T`c=12,\qquad 12^2+5^2=13^2`],
 'Il denominatore maggiore è sotto $y^2$. I fuochi sono sull’asse verticale e hanno ascisse nulle. Il controllo si può fare dal vertice $(5;0)$, che dista $13$ da ciascun fuoco.|The larger denominator is under $y^2$. Both foci are on the vertical axis and have first coordinate zero. Check from the vertex $(5;0)$, which is $13$ units from either focus.|El mayor denominador está bajo $y^2$. Los focos están en el eje vertical y tienen abscisa cero. Se puede comprobar desde el vértice $(5;0)$, que dista $13$ de cada foco.')
 s(3,'Un vertice dell’asse maggiore dista $m$ e $M$ dai due fuochi. Trova il semiasse minore $b$.|A major vertex lies at distances $m$ and $M$ from the two foci. Find the semiminor axis $b$.|Un vértice del eje mayor dista $m$ y $M$ de los dos focos. Halla el semieje menor $b$.',
 '3 27;5 45;8 50;9 25;12 48;16 49;4 36',(m,n)=>[D('m='+m,'M='+n),'b='+Math.sqrt(m*n)],
 [T`m=a-c,\quad M=a+c`,T`b^2=a^2-c^2=(a-c)(a+c)`,T`b^2=4\cdot36=144`],
 'Le due distanze dal vertice sono la differenza e la somma di $a$ e $c$. Il loro prodotto dà direttamente il quadrato cercato. La lunghezza è positiva.|The distances from the vertex are the difference and the sum of $a$ and $c$. Their product gives the required square directly. Take the positive length.|Las distancias desde el vértice son la diferencia y la suma de $a$ y $c$. Su producto da directamente el cuadrado buscado. La longitud es positiva.')

 parte('eccentricita','Eccentricità e proporzioni|Eccentricity and proportions|Excentricidad y proporciones',['eccentricita'])
 s(1,'Calcola l’eccentricità dai due dati geometrici.|Compute the eccentricity from the two lengths.|Calcula la excentricidad a partir de las dos longitudes.',
 '7 2;9 3;13 7;18 15;19 16;24 14',(a,c)=>[D('2a='+2*a,'2c='+2*c),'e='+fr(c,a)])
 s(2,'Dall’eccentricità e dalla distanza tra i fuochi risali alla lunghezza dell’asse maggiore.|Recover the major axis length from the eccentricity and the distance between the foci.|A partir de la excentricidad y la distancia entre los focos, calcula la longitud del eje mayor.',
 '3 5 4;4 7 3;5 9 5;2 3 7;7 8 6;9 11 2;5 8 3',(u,v,k)=>[D('e='+fr(u,v),'F_1F_2='+2*u*k),'2a='+2*v*k],
 [T`c=\frac{30}2=15,\qquad e=\frac ca`,T`a=\frac ce=15\cdot\frac85=24`,T`\frac{15}{24}=\frac58`],
 'Dimezza la distanza focale prima di dividere per l’eccentricità. La domanda riguarda l’intero asse, quindi alla fine raddoppia il semiasse.|Halve the focal separation before dividing by the eccentricity. The question asks for the whole axis, so double the semiaxis at the end.|Divide la distancia focal entre dos antes de dividir por la excentricidad. Se pide el eje completo, por lo que al final hay que duplicar el semieje.')
 s(3,'Il rapporto $b/a$ tra semiasse minore e maggiore è noto. Calcola $e^2$ in forma ridotta.|Given the ratio $b/a$ of the minor to the major semiaxis, find $e^2$ in lowest terms.|Se conoce el cociente $b/a$ entre los semiejes menor y mayor. Calcula $e^2$ como fracción irreducible.',
 '2 5;5 6;4 9;7 11;3 8;9 10;5 7',(m,n)=>[T`\frac ba=${fr(m,n)}`,'e^2='+fr(n*n-m*m,n*n)],
 [T`e^2=\frac{a^2-b^2}{a^2}=1-\left(\frac ba\right)^2`,T`1-\frac{25}{49}=\frac{49-25}{49}`],
 'Dividi la relazione tra i tre quadrati per $a^2$. La scala dell’ellisse scompare e il risultato è compreso fra zero e uno.|Divide the relation between the three squares by $a^2$. The overall scale drops out and the answer lies between zero and one.|Divide la relación entre los tres cuadrados por $a^2$. La escala de la elipse desaparece y el resultado queda entre cero y uno.')


 const corda=F('Corda orizzontale alla quota h|Horizontal chord at height h|Cuerda horizontal a la altura h',ovale+';-4,1.8 4,1.8;0,0 0,1.8','-4.4,2.1,A;4.4,2.1,B;0.48,0.68,h;-0.4,-0.65,O',{tratteggi:'-5,0 5,0'})
 parte('sezioni','Intersezioni e larghezza di un arco|Intersections and width of an arch|Intersecciones y anchura de un arco',['punti'])
 s(1,'Calcola le due ordinate che corrispondono all’ascissa data.|Find both second coordinates for the given first coordinate.|Calcula las dos ordenadas correspondientes a la abscisa dada.',
 '2 3;3 4;4 5;6 7;5 2;7 4',(a,b)=>[D(e(25*a*a,25*b*b),'x='+(-3*a)),T`y=\pm ${4*b}`])
 s(2,'Trova la lunghezza della corda orizzontale $AB$ alla quota $h$.|Find the length of the horizontal chord $AB$ at height $h$.|Halla la longitud de la cuerda horizontal $AB$ a la altura $h$.',
 '3 1;4 2;6 4;7 2;8 5;9 4;5 3',(a,b)=>[D(e(25*a*a,25*b*b),'h='+3*b),'AB='+8*a],
 [T`\frac{x^2}{625}=1-\frac{9^2}{225}=\frac{16}{25}`,T`x^2=400,\quad x=\pm20`,T`AB=20-(-20)`],
 'Entrambi gli estremi hanno ordinata $9$. Il valore positivo dell’ascissa misura solo metà corda. Come controllo, la corda deve essere più corta del diametro orizzontale di lunghezza $50$.|Both endpoints have second coordinate $9$. The positive first coordinate measures only half the chord. As a check, the chord must be shorter than the horizontal diameter of length $50$.|Ambos extremos tienen ordenada $9$. La abscisa positiva mide solo media cuerda. Como comprobación, la cuerda debe ser más corta que el diámetro horizontal de longitud $50$.',corda)
 s(3,'Un passaggio ha il profilo della semiellisse superiore, con base sull’asse orizzontale. Un carico rettangolare è centrato e largo $L$. Qual è la sua massima altezza in metri? Tutte le misure sono in metri.|An opening follows the upper half of the ellipse with its base on the horizontal axis. A centered rectangular load has width $L$. Find its maximum height in meters. All lengths are in meters.|Un paso tiene el perfil de la semielipse superior, con base en el eje horizontal. Una carga rectangular centrada mide $L$ de ancho. ¿Cuál es su altura máxima en metros? Todas las medidas están en metros.',
 '5 3;10 4;10 6;15 8;15 7;20 11;10 5',(u,v)=>[D(e(u*u,v*v),'L='+8*u/5),T`h=${String(3*v/5).replace('.','{,}')} \,\mathrm{m}`],
 [T`x=\frac{16}{2}=8,\quad y\ge0`,T`\frac{y^2}{25}=1-\frac{64}{100}=\frac9{25}`,T`y^2=9,\quad 0\le y\le5`],
 'I due spigoli superiori toccano l’arco nello stesso istante. Usa metà della larghezza per l’ascissa dello spigolo destro e scegli la radice positiva.|Both upper corners touch the arch at the same time. Use half the width as the first coordinate of the right corner and choose the positive root.|Las dos esquinas superiores tocan el arco a la vez. Usa la mitad del ancho como abscisa de la esquina derecha y elige la raíz positiva.')

 parte('traslate','Il centro cambia posizione|Moving the center|Cambio de centro',['traslata','punti'])
 s(1,'Indica il centro $C$ dell’ellisse.|Give the center $C$ of the ellipse.|Indica el centro $C$ de la elipse.',
 '3 -4;-6 2;-5 -7;8 11;-9 13;10 -15',(h,k)=>[e(14,39,h,k),'C'+p(h,k)])
 s(2,'Trova i due estremi dell’asse maggiore.|Find the two endpoints of the major axis.|Halla los dos extremos del eje mayor.',
 '4 8 6;-7 11 8;12 -5 9;-8 -6 11;6 -13 14;15 7 12;-3 5 7',(h,k,v)=>[e(17,v*v,h,k),D(p(h,k-v),p(h,k+v))],
 [T`C(-3;5),\quad 49>17`,T`x=-3\ \Longrightarrow\ (y-5)^2=49`,T`y=5\pm7`],
 'Il denominatore maggiore è quello verticale. Tieni ferma l’ascissa del centro e spostati di sette unità in entrambi i versi. La media delle ordinate ottenute è $5$.|The larger denominator is on the vertical term. Keep the first coordinate of the center and move seven units up and down. The mean of the two second coordinates is $5$.|El denominador mayor es el del término vertical. Conserva la abscisa del centro y desplázate siete unidades hacia arriba y hacia abajo. La media de las ordenadas es $5$.')
 s(3,'Determina i punti di intersezione dell’ellisse con la retta indicata.|Find the intersections of the ellipse with the given line.|Halla las intersecciones de la elipse con la recta dada.',
 '4 2 3;-8 7 4;-7 -4 5;6 -9 6;13 -5 7;-14 6 8;3 -2 4',(h,k,v)=>[G(e(100,25*v*v,h,k),'x='+(h-8)),D(p(h-8,k-3*v),p(h-8,k+3*v))],
 [T`x-3=-8,\quad \frac{(y+2)^2}{400}=1-\frac{64}{100}`,T`(y+2)^2=144,\quad y=-2\pm12`],
 'La retta verticale fissa l’ascissa di entrambi i punti. Prima calcola lo scarto dal centro, poi torna alle coordinate del piano. Le due ordinate devono essere equidistanti da $-2$.|The vertical line fixes both first coordinates. Compute the offset from the center, then return to the original coordinates. The two second coordinates must be equally far from $-2$.|La recta vertical fija la abscisa de los dos puntos. Calcula el desplazamiento desde el centro y vuelve a las coordenadas del plano. Las dos ordenadas deben equidistar de $-2$.')

 parte('equazione','Ricostruire l’equazione|Reconstructing the equation|Reconstrucción de la ecuación',['ricostruzione','fuochi','traslata'])
 s(1,'L’ellisse ha centro nell’origine e assi coordinati come assi di simmetria. Scrivine l’equazione dai due vertici indicati.|The ellipse is centered at the origin and symmetric about both coordinate axes. Write its equation from the two given vertices.|La elipse tiene centro en el origen y es simétrica respecto de ambos ejes coordenados. Escribe su ecuación a partir de los dos vértices dados.',
 '3 8;4 13;8 5;9 6;11 7;14 10',(u,v)=>[D('A'+p(-u,0),'B'+p(0,v)),e(u*u,v*v)])
 s(2,'Scrivi l’equazione dell’ellisse con fuochi dati e somma delle distanze $S$.|Write the equation of the ellipse with the given foci and sum of distances $S$.|Escribe la ecuación de la elipse con los focos dados y suma de distancias $S$.',
 '2 7;5 12;6 14;7 15;10 17;12 21;4 9',(c,a)=>[D('F_1'+p(0,-c),'F_2'+p(0,c),'S='+2*a),e(a*a-c*c,a*a)],
 [T`C(0;0),\quad c=4,\quad a=\frac{18}{2}=9`,T`b^2=a^2-c^2=81-16=65`,T`(9-4)+(9+4)=18`],
 'Il centro è il punto medio dei fuochi. Il semiasse maggiore segue la loro retta, quindi $81$ va sotto il termine verticale. Il vertice superiore dà la somma richiesta.|The center is the midpoint between the foci. The major axis follows their line, so $81$ goes under the vertical term. The upper vertex gives the required sum.|El centro es el punto medio de los focos. El eje mayor sigue su recta, así que $81$ va bajo el término vertical. El vértice superior da la suma pedida.')
 s(3,'Sono dati il centro, un vertice dell’asse maggiore e un fuoco. Scrivi l’equazione.|Given the center, one major vertex and one focus, write the equation.|Dados el centro, un vértice del eje mayor y un foco, escribe la ecuación.',
 '6 3 8 4;-7 4 9 2;9 -7 11 8;-11 -8 12 9;4 -5 14 11;7 8 15 13;-2 3 7 3',(h,k,a,c)=>[D('C'+p(h,k),'V'+p(h+a,k),'F'+p(h-c,k)),e(a*a,a*a-c*c,h,k)],
 [T`a=|5-(-2)|=7,\quad c=|-5-(-2)|=3`,T`b^2=49-9=40`,T`X=x+2,\quad Y=y-3`],
 'Vertice e fuoco sono sulla stessa orizzontale, da parti opposte rispetto al centro. Misura le due distanze dal centro. Per il vertice si ottengono $X=7$ e $Y=0$, che verificano l’equazione.|The vertex and focus lie on the same horizontal line on opposite sides of the center. Measure both distances from the center. At the vertex, $X=7$ and $Y=0$ satisfy the equation.|El vértice y el foco están en la misma horizontal a lados opuestos del centro. Mide ambas distancias desde el centro. En el vértice, $X=7$ e $Y=0$ satisfacen la ecuación.')

 const tang=F('Tangente nel punto P|Tangent at P|Tangente en P',ovale+';-1,4.2 7,0.6','3.52,2.77,P;-0.4,-0.6,O',{punti:'0,0;3,2.4',tratteggi:'0,0 3,2.4'})
 parte('tangenti','Tangenti per un punto e tangenti parallele|Tangents at a point and parallel tangents|Tangentes en un punto y tangentes paralelas',['tangenti','tangenti-parallele'])
 s(1,'Trova i due valori di $k$ per i quali la retta verticale $x=k$ è tangente.|Find both values of $k$ for which the vertical line $x=k$ is tangent.|Calcula los dos valores de $k$ para los que la recta vertical $x=k$ es tangente.',
 '2 5;-4 7;6 8;-5 11;9 12;-7 13',(h,u)=>[e(u*u,14,h,4),D('k_1='+(h-u),'k_2='+(h+u))])
 s(2,'Scrivi l’equazione della tangente in $P$.|Write the equation of the tangent at $P$.|Escribe la ecuación de la tangente en $P$.',
 '2 1;3 2;4 1;5 2;5 4;6 5;4 3',(a,b)=>[G(e(25*a*a,25*b*b),'P'+p(3*a,4*b)),P([3*b,'x'],[4*a,'y'])+'='+25*a*b],
 [T`\frac{12x}{400}+\frac{12y}{225}=1`,T`\frac{3x}{100}+\frac{4y}{75}=1`,T`9\cdot12+16\cdot12=300`],
 'Sostituisci un fattore di ogni quadrato con la corrispondente coordinata del punto. Moltiplica per $300$ per eliminare i denominatori. La retta ottenuta passa per $P$.|Replace one factor in each square with the corresponding coordinate of the point. Multiply by $300$ to clear the denominators. The resulting line passes through $P$.|Sustituye un factor de cada cuadrado por la coordenada correspondiente del punto. Multiplica por $300$ para eliminar los denominadores. La recta obtenida pasa por $P$.',tang)
 s(3,'Trova entrambe le intercette $q$ per cui la retta è tangente.|Find both intercepts $q$ for which the line is tangent.|Halla las dos ordenadas en el origen $q$ para las que la recta es tangente.',
 '3 8 2;4 6 -2;5 24 2;6 16 -2;7 20 3;8 18 -3;4 5 3',(u,v,m)=>[G(e(u*u,v*v),'y='+P([m,'x'])+'+q'),T`q=\pm ${Math.sqrt(u*u*m*m+v*v)}`],
 [T`25x^2+16(3x+q)^2=400`,T`169x^2+96qx+16q^2-400=0`,T`\Delta=1600(169-q^2)=0`,T`q^2=169=16\cdot 3^2+25`],
 'Dopo la sostituzione si ha tangenza quando le due soluzioni coincidono. Le intercette sono opposte perché il centro è l’origine. Si può controllare con la formula delle tangenti parallele.|After substitution, tangency means that the two roots coincide. The intercepts are opposites because the center is the origin. Check with the parallel tangent formula.|Tras sustituir, hay tangencia cuando coinciden las dos raíces. Las ordenadas en el origen son opuestas porque el centro es el origen. Comprueba con la fórmula de las tangentes paralelas.')
}
