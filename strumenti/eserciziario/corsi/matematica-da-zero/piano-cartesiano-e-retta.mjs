import {coniche} from '../../coniche.mjs'
export default function(b) {
 const {parte}=b,{s,F,P,fr,p,righe,dati}=coniche(b),T=String.raw
 const pt=(a,c)=>'P'+p(a,c)
 const ab=(a,b,c,d)=>dati('A'+p(a,b),'B'+p(c,d))
 const graf=(m,c=0)=>'y='+P([m,'x'],[c])
 const lat=(a,b)=>P([a,'x'],[b,'y'])
 const piano='-4,0 4,0;0,-3 0,3;3.68,0.17 4,0 3.68,-0.17;-0.17,2.68 0,3 0.17,2.68'
 const assi='4,-0.5,x;-0.45,3,y;-0.43,-0.48,O'
 const dis=(t,v,z,etichette=assi)=>F(t,piano+';'+v,etichette+';'+z)
 const quad=F('Assi e quadranti|Axes and quadrants|Ejes y cuadrantes',piano,assi+';2,1.5,I;-2,1.5,II;-2,-1.5,III;2,-1.5,IV')
 const segn=(x,u)=>x<0?u[0]:x>0?u[1]:u[2]
 const posizione=(x,y)=>x===0&&y===0?'O':x===0?'y':y===0?'x':T`\mathrm{${segn(y,[segn(x,['III','IV']),segn(x,['II','I'])])}}`
 parte('coordinate','Leggere le coordinate|Reading coordinates|Leer coordenadas',['piano-cartesiano','coordinate','punti-sugli-assi','quadranti'])
 s(1,'Indica il quadrante di $P$. Se il punto è su un asse scrivi $x$ o $y$, se è l’origine scrivi $O$.|Give the quadrant of $P$. For an axis write $x$ or $y$, and for the origin write $O$.|Indica el cuadrante de $P$. Si está en un eje escribe $x$ o $y$, y para el origen escribe $O$.',
 '2 6;-7 -1;0 4;5 -3;-6 0;0 0;-4 3',(u,v)=>[pt(u,v),posizione(u,v)],
 [T`x=-4<0,\qquad y=3>0`,T`(-,+)\longrightarrow\mathrm{II}`],
 'Leggi prima l’ascissa e spostati a sinistra. Poi sali di tre unità. Sei nel quadrante in alto a sinistra.|Read the horizontal coordinate first and move left. Then go up three units. You are in the top-left quadrant.|Lee primero la abscisa y desplázate a la izquierda. Después sube tres unidades. Estás en el cuadrante superior izquierdo.',quad)
 s(2,'Scrivi i due punti ottenuti da $P$ proiettandolo prima sull’asse $x$ e, separatamente, sull’asse $y$.|Find the two projections of $P$ onto the $x$-axis and the $y$-axis, in that order.|Halla las dos proyecciones de $P$ sobre el eje $x$ y el eje $y$, en ese orden.',
 '3 7;-6 4;1 -5;-7 -2;9 2;-4 -8',(u,v)=>[pt(u,v),dati('H'+p(u,0),'K'+p(0,v))],
 null,null,dis('Proiezioni sugli assi|Projections onto the axes|Proyecciones sobre los ejes','2.7,0 2.7,2 0,2','2.75,-0.5,H;-0.5,2,K;3.16,2.34,P'))
 s(3,'Parti da $P$. Aggiungi $u$ all’ascissa e $v$ all’ordinata. Scrivi il nuovo punto $Q$ e il suo quadrante.|Start at $P$. Add $u$ to the first coordinate and $v$ to the second. Give the new point $Q$ and its quadrant.|Parte de $P$. Suma $u$ a la abscisa y $v$ a la ordenada. Escribe el nuevo punto $Q$ y su cuadrante.',
 '-5 1 7 -4;4 -6 -9 8;3 4 -8 -7;-6 -2 9 5;1 -3 -2 8;-4 2 6 -5;2 3 -6 -5',(a,c,u,v)=>[dati(pt(a,c),'u='+u,'v='+v),dati('Q'+p(a+u,c+v),posizione(a+u,c+v))],
 [T`x_Q=2-6=-4`,T`y_Q=3-5=-2`],
 'I due spostamenti sono negativi. Il punto finale è a sinistra dell’asse verticale e sotto l’asse orizzontale.|Both displacements are negative. The final point lies left of the vertical axis and below the horizontal axis.|Los dos desplazamientos son negativos. El punto final está a la izquierda del eje vertical y debajo del horizontal.',quad)
 const seg=F('Differenze delle coordinate|Coordinate differences|Diferencias de coordenadas','0,0 6,0 6,4 0,0;5.5,0 5.5,0.5 6,0.5','-0.46,0,A;6.5,4,B;6.46,0,H;3,-0.5,Δx;6.6,2,Δy')
 const mid=F('Il punto M divide il segmento in due parti uguali|M divides the segment into two equal parts|M divide el segmento en dos partes iguales','0,0 7,2.8;-0.1,0.25 0.1,-0.25;3.4,1.65 3.6,1.15;6.9,3.05 7.1,2.55','-0.5,0,A;3.2,2.05,M;7.52,2.8,B')
 parte('segmenti','Distanza e punto medio|Distance and midpoint|Distancia y punto medio',['distanza-sugli-assi','distanza-tra-due-punti','punto-medio'])
 s(1,'Il segmento è orizzontale o verticale. Calcola la sua lunghezza.|The segment is horizontal or vertical. Find its length.|El segmento es horizontal o vertical. Calcula su longitud.',
 '1 8 9 8;-6 -4 -6 5;7 2 -4 2;3 10 3 -2;-8 -5 -1 -5;0 6 0 -7',(a,b,c,d)=>[ab(a,b,c,d),'AB='+Math.hypot(a-c,b-d)])
 s(2,'Calcola la distanza fra i punti con il teorema di Pitagora.|Find the distance between the points using Pythagoras.|Calcula la distancia entre los puntos con el teorema de Pitágoras.',
 '-4 1 2 9;-5 -7 0 5;3 -5 -5 10;5 7 -7 2;-11 -1 4 7;2 6 -1 2;-1 -3 3 0',(a,b,c,d)=>[ab(a,b,c,d),T`AB=\sqrt{${(c-a)**2+(d-b)**2}}=${Math.hypot(c-a,d-b).toFixed(0)}`],
 [T`\Delta x=3-(-1)=4,\qquad\Delta y=0-(-3)=3`,T`AB^2=4^2+3^2=16+9`],
 'Usa le differenze delle coordinate come cateti. Prendi la radice positiva perché la distanza fra due punti distinti è positiva.|Use the coordinate differences as the legs. Take the positive root since distinct points have a positive distance.|Usa las diferencias de coordenadas como catetos. Toma la raíz positiva porque la distancia entre puntos distintos es positiva.',seg)
 s(3,'Conosci un estremo $A$ e il punto medio $M$. Ricostruisci l’altro estremo $B$.|Given one endpoint $A$ and the midpoint $M$, recover the other endpoint $B$.|Conoces un extremo $A$ y el punto medio $M$. Calcula el otro extremo $B$.',
 '2 -7 5 -1;-6 4 -1 3;1 1 0 -2;4 9 7 3;-7 -6 -4 0;0 5 4 1;-3 2 1 5',(a,b,c,d)=>[dati('A'+p(a,b),'M'+p(c,d)),'B'+p(2*c-a,2*d-b)],
 [T`\frac{-3+x_B}{2}=1,\qquad x_B=2+3`,T`\frac{2+y_B}{2}=5,\qquad y_B=10-2`],
 'Raddoppia ciascuna coordinata del punto medio e togli quella di A. Controlla che la media fra meno tre e cinque sia uno.|Double each midpoint coordinate and subtract the matching coordinate of A. Check that the mean of minus three and five is one.|Duplica cada coordenada del punto medio y resta la correspondiente de A. Comprueba que la media de menos tres y cinco sea uno.',mid)
 const tab=(v,w)=>T`\begin{array}{c|ccc}x&${v.join('&')}\\\hline y&${w.join('&')}\end{array}`
 const fn=(a,c)=>'f(x)='+P([a,'x'],[c])
 parte('tabelle','Funzioni e tabelle|Functions and tables|Funciones y tablas',['funzione','grafico-di-una-funzione'])
 s(1,'Sostituisci $t$ al posto di $x$ e calcola $f(t)$.|Substitute $t$ for $x$ and find $f(t)$.|Pon $t$ en lugar de $x$ y calcula $f(t)$.',
 '2 -4 5;3 1 -2;-4 7 3;-2 -6 -4;5 -9 0;-1 4 8;-3 2 -5',(a,c,t)=>[dati(fn(a,c),'t='+t),'f('+t+')='+(a*t+c)],
 [T`f(-5)=-3\cdot(-5)+2`,T`f(-5)=15+2`],
 'Metti la parentesi intorno al numero negativo. Il prodotto dei due fattori negativi è positivo. Poi aggiungi due.|Put brackets around the negative input. The product of two negative factors is positive. Then add two.|Pon entre paréntesis el valor negativo. El producto de los dos factores negativos es positivo. Después suma dos.')
 s(2,'Completa la tabella dei valori della funzione $y=f(x)$.|Complete the value table for $y=f(x)$.|Completa la tabla de valores de la función $y=f(x)$.',
 '2 1 -3 2;-3 4 -2 3;5 -6 -1 1;-1 -5 -4 2;4 3 -2 5;-2 8 -5 4',(a,c,l,h)=>{const v=[l,0,h];return[righe(fn(a,c),tab(v,['?','?','?'])),tab(v,v.map(z=>a*z+c))]})
 s(3,'Il punto $P$ appartiene al grafico della funzione data. Trova la costante $k$.|Point $P$ belongs to the graph of the given function. Find the constant $k$.|El punto $P$ pertenece a la gráfica de la función dada. Halla la constante $k$.',
 '3 1 5;-2 -3 1;4 -2 3;-5 3 -4;2 6 -2;-1 8 0;3 -4 2',(a,u,v)=>[dati(graf(a)+'+k',pt(u,v)),'k='+(v-a*u)],
 [T`2=3\cdot(-4)+k`,T`2=-12+k,\qquad k=2+12`],
 'Le coordinate di un punto del grafico rendono vera l’equazione. Sostituiscile e isola la costante.|The coordinates of a point on the graph satisfy its equation. Substitute both and isolate the constant.|Las coordenadas de un punto de la gráfica cumplen la ecuación. Sustitúyelas y despeja la constante.')
 const prop=dis('Esempio con pendenza positiva|Example with a positive slope|Ejemplo con pendiente positiva','-3,-2 3,2;2.3,1.53 2.3,0','2.1,2.1,P',assi.replace('-0.48,O','0.53,O'))
 parte('origine','Rette passanti per l’origine|Lines through the origin|Rectas por el origen',['retta-per-l-origine','segno-coefficiente-angolare'])
 s(1,'Trova la pendenza $m$ della retta che passa per l’origine e per $P$.|Find the slope $m$ of the line through the origin and $P$.|Calcula la pendiente $m$ de la recta por el origen y $P$.',
 '3 12;4 6;-5 10;6 -9;7 0;-2 -8;8 12',(u,v)=>[pt(u,v),'m='+fr(v,u)],
 [T`y=mx\quad\Longrightarrow\quad 12=8m`,T`m=\frac{12}{8}=\frac{4\cdot3}{4\cdot2}`],
 'Per una retta che passa per l’origine dividi l’ordinata per l’ascissa, se diversa da zero. Semplifica dividendo per quattro.|For a line through the origin divide the vertical coordinate by the nonzero horizontal coordinate. Reduce the fraction by four.|En una recta por el origen divide la ordenada por la abscisa si es distinta de cero. Simplifica dividiendo por cuatro.',prop)
 s(2,'Trova l’ascissa del punto della retta con l’ordinata indicata.|Find the horizontal coordinate of the point on the line with the given vertical coordinate.|Halla la abscisa del punto de la recta que tiene la ordenada indicada.',
 '2 14;-3 -15;4 -6;-5 20;6 9;-7 0',(a,v)=>[dati(graf(a),'y='+v),'x='+fr(v,a)])
 s(3,'Sulla stessa retta passante per l’origine si trovano $A$ e $B$. Calcola il valore di $t$.|Points $A$ and $B$ are on the same line through the origin. Find $t$.|Los puntos $A$ y $B$ están en la misma recta por el origen. Calcula $t$.',
 '2 5 6;-3 9 5;4 -10 8;5 2 -10;6 -3 -2;-2 -8 3;3 6 -5',(u,v,w)=>[ab(u,v,w,'t'),'t='+fr(w*v,u)],
 [T`m=\frac63=2`,T`t=2\cdot(-5)`],
 'Calcola il coefficiente con il punto noto e usalo anche per B. Cambiando segno all’ascissa cambia segno anche l’ordinata.|Use the known point to find the slope and apply it to B. The vertical coordinate changes sign when the horizontal coordinate does.|Calcula el coeficiente con el punto conocido y úsalo para B. Al cambiar de signo la abscisa también cambia de signo la ordenada.')

 const inc=dis('Esempio di intercette sui due assi|Example of intercepts on both axes|Ejemplo de cortes con los ejes','-1.2,3 3.6,-1.8','1.75,0.54,A;0.44,2.13,B')
 parte('intercetta','Pendenza e intercette|Slope and intercepts|Pendiente y cortes con los ejes',['retta-y-mx-q','grafico-di-una-funzione'])
 s(1,'Leggi il coefficiente angolare $m$ e l’ordinata all’origine $q$.|Read off the slope $m$ and the vertical intercept $q$.|Identifica la pendiente $m$ y la ordenada en el origen $q$.',
 '2 -5;-3 6;1 9;-1 -4;5 0;0 7',(m,q)=>[graf(m,q),dati('m='+m,'q='+q)])
 s(2,'Scrivi i punti di intersezione con gli assi, prima quello sull’asse $x$, poi quello sull’asse $y$.|Find the intercepts, first on the $x$-axis and then on the $y$-axis.|Halla los cortes, primero con el eje $x$ y después con el eje $y$.',
 '-2 8;3 -9;4 6;-1 -4;2 -7;-3 5;-2 3',(m,q)=>[graf(m,q),ab(fr(-q,m),0,0,q)],
 [T`y=0\quad\Rightarrow\quad -2x+3=0\quad\Rightarrow\quad x=\frac32`,T`x=0\quad\Rightarrow\quad y=-2\cdot0+3=3`],
 'Ogni punto sull’asse orizzontale ha ordinata nulla. Ogni punto sull’asse verticale ha ascissa nulla. Il disegno mostra come leggere le due intersezioni.|Every point on the horizontal axis has zero vertical coordinate. Every point on the vertical axis has zero horizontal coordinate. The diagram shows the two intercepts.|Todo punto del eje horizontal tiene ordenada cero. Todo punto del eje vertical tiene abscisa cero. El dibujo muestra los dos cortes.',inc)
 s(3,'Trova $m$ affinché la retta indicata passi per $P$.|Find $m$ so that the given line passes through $P$.|Halla $m$ para que la recta pase por $P$.',
 '1 5 -9;-3 4 7;2 -6 5;6 -2 0;-5 3 -8;8 5 10;7 -3 1',(q,u,v)=>[dati('y=mx'+P([q]).replace(/^(?=\d)/,'+'),pt(u,v)),'m='+fr(v-q,u)],
 [T`1=-3m+7`,T`-3m=1-7=-6`,T`m=\frac{-6}{-3}`],
 'Togli l’ordinata all’origine dal valore di y e dividi per l’ascissa del punto. Il quoziente di due valori negativi è positivo.|Subtract the intercept from the given y value and divide by the horizontal coordinate. Two negative values give a positive quotient.|Resta la ordenada en el origen del valor de y y divide por la abscisa del punto. El cociente de dos valores negativos es positivo.')
 const ass=dis('Una retta verticale e una orizzontale|A vertical and a horizontal line|Una recta vertical y otra horizontal','2,-2.8 2,2.8;-3.6,1.5 3.6,1.5','2.46,2,P;2.46,-1.8,r;-2.5,2,s')
 parte('implicita','Rette orizzontali, verticali e forma implicita|Horizontal and vertical lines and implicit form|Rectas horizontales, verticales y forma implícita',['rette-parallele-agli-assi','forma-implicita'])
 s(1,'Scrivi le equazioni della verticale $r$ e dell’orizzontale $s$ per $P$.|Write the equations of the vertical line $r$ and the horizontal line $s$ through $P$.|Escribe las ecuaciones de la vertical $r$ y la horizontal $s$ que pasan por $P$.',
 '-2 8;6 -4;0 -3;7 0;-4 -1;5 9;2 4',(u,v)=>[pt(u,v),dati('r\\colon x='+u,'s\\colon y='+v)],
 [T`P=(2;4)`,T`x_P=2,\qquad y_P=4`],
 'Sulla verticale l’ascissa resta due anche quando si sale o si scende. Sull’orizzontale l’ordinata rimane quattro.|On the vertical line the horizontal coordinate stays at two as you move up or down. On the horizontal line the vertical coordinate stays at four.|En la vertical la abscisa se mantiene en dos aunque subas o bajes. En la horizontal la ordenada se mantiene en cuatro.',ass)
 const imp=(a,d,c)=>P([a,'x'],[d,'y'],[c])+'=0'
 s(2,'Esplicita $y$ nell’equazione della retta.|Solve the line equation for $y$.|Despeja $y$ en la ecuación de la recta.',
 '2 1 -3;3 -1 8;4 2 -12;6 -3 9;-5 1 4;8 4 16',(a,d,c)=>[imp(a,d,c),graf(-a/d,-c/d)])
 s(3,'Determina $k$ affinché il punto $P$ soddisfi l’equazione in forma implicita.|Find $k$ so that $P$ satisfies the implicit equation.|Calcula $k$ para que el punto $P$ satisfaga la ecuación implícita.',
 '3 -2 4 5;2 5 -3 1;-1 4 7 3;6 1 -1 -4;5 -3 0 2;7 2 1 -3;4 -3 2 -1',(a,d,u,v)=>[dati(lat(a,d)+'+k=0',pt(u,v)),'k='+(-a*u-d*v)],
 [T`4\cdot2-3\cdot(-1)+k=0`,T`8+3+k=0,\qquad11+k=0`],
 'Sostituisci le coordinate e controlla i segni. Il prodotto meno tre per meno uno aggiunge tre. La costante deve annullare la somma.|Substitute the coordinates and check the signs. Minus three times minus one adds three. The constant must cancel the sum.|Sustituye las coordenadas y comprueba los signos. Menos tres por menos uno suma tres. La constante debe anular la suma.')
 parte('punti','Costruire una retta|Finding a line|Hallar una recta',['retta-per-un-punto','retta-per-due-punti'])
 s(1,'Scrivi la retta di pendenza $m$ passante per $P$.|Write the line with slope $m$ passing through $P$.|Escribe la recta de pendiente $m$ que pasa por $P$.',
 '1 3 2;-2 4 3;3 -2 -1;-1 -5 5;4 1 -6;0 8 3;2 -1 4',(m,u,v)=>[dati('m='+m,pt(u,v)),graf(m,v-m*u)],
 [T`y-4=2(x+1)`,T`y=2x+2+4`],
 'La differenza tra x e meno uno si scrive come somma. Controlla la retta inserendo meno uno al posto di x. Devi ottenere quattro.|Subtracting negative one gives a sum. Check the line by replacing x with minus one. The result should be four.|Restar menos uno da una suma. Comprueba la recta sustituyendo x por menos uno. Debes obtener cuatro.')
 s(2,'Trova la pendenza della retta passante per i due punti.|Find the slope of the line through both points.|Halla la pendiente de la recta que pasa por los dos puntos.',
 '1 7 4 1;-2 -1 6 3;-8 2 -5 2;7 8 2 6;-3 4 3 -1;4 -1 -2 5',(a,b,c,d)=>[ab(a,b,c,d),'m='+fr(d-b,c-a)])
 s(3,'Ricava l’equazione della retta che passa per $A$ e $B$. Considera anche le rette verticali.|Find the equation of the line through $A$ and $B$. Allow for vertical lines too.|Obtén la ecuación de la recta por $A$ y $B$. Considera también las rectas verticales.',
 '2 5 4 11;-3 7 0 1;5 -4 5 9;6 0 2 4;-1 -6 3 -6;-4 -5 1 5;1 4 3 0',(a,b,c,d)=>{
 if(c===a)return[ab(a,b,c,d),'x='+a]
 const m=(d-b)/(c-a)
 return[ab(a,b,c,d),graf(m,b-m*a)]},
 [T`m=\frac{0-4}{3-1}=-2`,T`4=-2\cdot1+q\quad\Longrightarrow\quad q=6`],
 'I punti hanno ascisse diverse. Calcola la pendenza e poi usa A per trovare l’intercetta. Sostituendo tre nell’equazione ottieni zero, come richiesto da B.|The horizontal coordinates differ. Find the slope, then use A to get the intercept. Substituting three gives zero as required by B.|Las abscisas son distintas. Calcula la pendiente y usa A para hallar la ordenada en el origen. Al sustituir tres obtienes cero, como exige B.')
 const par=F('Due rette con uguale pendenza|Two lines of equal slope|Dos rectas con la misma pendiente','0,0 6,3;0,2 6,5','1,-0.16,r;1,3.2,s')
 const perp=F('Due rette perpendicolari|Two perpendicular lines|Dos rectas perpendiculares','-3,-1.5 3,1.5;-1.5,3 1.5,-3;0.6,0.3 0.3,0.9 -0.3,0.6','3.5,1.5,r;-2,3,s')
 parte('relazioni','Parallele e perpendicolari|Parallel and perpendicular lines|Paralelas y perpendiculares',['rette-parallele','rette-perpendicolari','rette-parallele-agli-assi'])
 s(1,'Quale coefficiente angolare deve avere una retta parallela alla retta data?|What slope must a line parallel to the given line have?|¿Qué pendiente debe tener una recta paralela a la dada?',
 '3 6;-4 -2;2 7;1 -5;-5 1;0 4',(a,c)=>[graf(a,c),'m='+a],null,null,par)
 s(2,'Determina il coefficiente angolare di una perpendicolare alla retta data.|Find the slope of a line perpendicular to the given line.|Halla la pendiente de una perpendicular a la recta dada.',
 '3 1;2 -6;-4 7;1 3;-1 -7;5 2;-3 8',(a,c)=>[graf(a,c),'m='+fr(-1,a)],
 [T`(-3)m=-1`,T`m=\frac{-1}{-3}`],
 'Il prodotto delle due pendenze vale meno uno. Cambia segno e prendi il reciproco della pendenza iniziale.|The product of the slopes equals minus one. Change the sign and take the reciprocal of the original slope.|El producto de las pendientes es menos uno. Cambia el signo y toma el recíproco de la pendiente inicial.',perp)
 s(3,'Scrivi la perpendicolare alla retta data passante per $P$.|Write the perpendicular to the given line through $P$.|Escribe la perpendicular a la recta dada que pasa por $P$.',
 '2 3 4 1;-3 7 6 -2;4 -5 8 3;-2 -7 -4 6;5 3 -5 -3;-4 2 12 1;3 4 6 5',(a,c,u,v)=>{
 const q=v+u/a;return [dati(graf(a,c),pt(u,v)),'y='+fr(-1,a)+'x'+(q>0?'+':'')+(q||'')]},
 [T`m=-\frac13,\quad 5=-\frac13\cdot6+q`,T`5=-2+q\quad\Rightarrow\quad q=7`],
 'Trova prima la pendenza della perpendicolare. L’intercetta dipende dal punto assegnato. Controlla che il prodotto delle pendenze sia meno uno.|First find the perpendicular slope. The intercept depends on the specified point. Check that the product of the slopes is minus one.|Obtén primero la pendiente perpendicular. La ordenada en el origen depende del punto dado. Comprueba que el producto de pendientes es menos uno.',perp)

 const sistema=(r,s)=>T`\begin{cases}${r}\\${s}\end{cases}`
 const incrocio=F('Il punto comune alle due rette|The common point of the two lines|El punto común de las dos rectas',
 '-3,-1.5 3,1.5;-3,2 3,-2','0,0.72,P;3.5,1.5,r;3.5,-2,s')
 parte('sistemi','Intersezioni e sistemi lineari|Intersections and linear systems|Intersecciones y sistemas lineales',['sistema-lineare','metodo-di-sostituzione','metodo-di-riduzione','sistemi-impossibili-indeterminati'])
 s(1,'Trova l’intersezione sostituendo l’ascissa della prima riga nella seconda.|Find the intersection by substituting the first row’s horizontal coordinate in the second row.|Halla la intersección sustituyendo la abscisa de la primera fila en la segunda.',
 '3 -2 5;-4 3 2;1 5 -7;-2 -1 -4;0 4 9;6 2 -6',(u,m,c)=>[sistema('x='+u,graf(m,c)),pt(u,m*u+c)])
 s(2,'Risolvi per riduzione. Scrivi la soluzione come coppia ordinata.|Solve by elimination. Give the solution as an ordered pair.|Resuelve por reducción. Da la solución como par ordenado.',
 '2 1 4 3;1 3 -2 5;3 2 0 -3;2 3 1 -2;4 1 -2 -1;3 1 5 2;2 3 4 1',(a,d,u,v)=>[sistema(lat(a,d)+'='+(a*u+d*v),lat(a,-d)+'='+(a*u-d*v)),p(u,v)],
 [T`(2x+3y)+(2x-3y)=11+5`,T`4x=16\quad\Rightarrow\quad x=4`,T`8+3y=11\quad\Rightarrow\quad y=1`],
 'Somma membro a membro per cancellare i termini opposti in y. Dopo la sostituzione controlla anche la seconda equazione. Otto meno tre dà cinque.|Add the equations to cancel the opposite y terms. After substitution check the second equation too. Eight minus three gives five.|Suma las ecuaciones para cancelar los términos opuestos en y. Tras sustituir comprueba también la segunda ecuación. Ocho menos tres da cinco.',incrocio)
 s(3,'Stabilisci se il sistema ha una soluzione, nessuna o infinite. Nel primo caso scrivi le coordinate, negli altri due usa il numero di soluzioni.|Decide whether the system has one, no or infinitely many solutions. For one give the coordinates, otherwise give the number of solutions.|Decide si el sistema tiene una solución, ninguna o infinitas. Si es única da las coordenadas, en los demás casos indica el número de soluciones.',
 '2 3 4 -1;-1 5 -2 7;2 1 2 8;3 -5 -1 4;1 4 3 -2;-3 2 -6 4;2 5 6 9',(a,c,d,h)=>{
 const q=sistema(graf(a,c),lat(-d,2)+'='+h)
 if(2*a===d)return [q,2*c===h?T`N=\infty`:'N=0']
 return [q,p(fr(h-2*c,2*a-d),fr(a*h-d*c,2*a-d))]},
 [T`-6x+2y=9\quad\Rightarrow\quad y=3x+\frac92`,T`2x+5=3x+\frac92\quad\Rightarrow\quad x=\frac12`,T`y=2\cdot\frac12+5=6`],
 'Porta entrambe le rette in forma esplicita. Le pendenze diverse garantiscono un solo punto comune. A pendenze uguali dovresti confrontare le intercette.|Put both lines in explicit form. Different slopes guarantee one common point. For equal slopes you would compare intercepts.|Escribe las dos rectas en forma explícita. Las pendientes distintas garantizan un solo punto común. Con pendientes iguales compararías las ordenadas en el origen.')
}
