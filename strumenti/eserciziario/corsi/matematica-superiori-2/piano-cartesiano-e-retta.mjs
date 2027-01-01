export default function({parte,gruppo,es,guida}) {
 const T=String.raw
 const dati=[[2,7],[3,5],[4,9],[5,4],[6,11],[8,3]]
 const P=(...r)=>r.filter(([c])=>c!==0).map(([c,m=''])=>(c<0?'-':'+')+(m&&Math.abs(c)===1?'':Math.abs(c))+m).join('').replace(/^\+/,'')||'0'
 const O=(...v)=>T`\left(${v.join(';')}\right)`
 const gcd=(a,b)=>b?gcd(b,a%b):a
 const fr=(a,b)=>{
  const d=gcd(Math.abs(a),Math.abs(b))*Math.sign(b)
  return d===b?String(a/d):(a*d<0?'-':'')+T`\frac{${Math.abs(a/d)}}{${b/d}}`
 }
 const sys=(...v)=>T`\begin{cases}${v.join(T`\\`)}\end{cases}`
 function s(l,t,f,g,passi,nota){
   gruppo(t)
   for(const [a,b] of dati){const [q,r]=f(a,b);es(l,q,String(r))}
   if(g){
     const [q,r]=f(...g)
     guida(t,[q,...passi,String(r)],nota)
   }
 }
 const line=(m,q)=>'y='+P([m,'x'],[q])
 const imp=(a,b,c)=>P([a,'x'],[b,'y'],[c])+'=0'
 const AB=(a,b,c,d)=>T`A${O(a,b)},\quad B${O(c,d)}`
 const thru=T`Scrivere un’equazione della retta per $A$ e $B$.|Write an equation for the line through $A$ and $B$.|Escribir una ecuación de la recta que pasa por $A$ y $B$.`
 parte('assi','Assi, simmetrie e quadranti|Axes, reflections and quadrants|Ejes, simetrías y cuadrantes',['lettura-coordinate','coordinate'])
 s(1,T`Trovare il simmetrico $Q$ del punto $P$ rispetto all’asse verticale.|Find the reflection $Q$ of point $P$ in the vertical axis.|Hallar el simétrico $Q$ del punto $P$ respecto al eje vertical.`,
 (a,b)=>['P'+O(-a,b+3),'Q'+O(a,b+3)],
 [7,5],[T`x_Q=-x_P=-(-7)=7,\quad y_Q=y_P=8`,T`\frac{-7+7}{2}=0,\qquad \frac{8+8}{2}=8`],
 T`La riflessione rispetto all’asse verticale lascia invariata l’ordinata. Le ascisse sono opposte. Il punto medio del segmento che unisce i due punti si trova sull’asse, all’altezza $8$.|Reflection in the vertical axis preserves the second coordinate. The first coordinates are opposites. The midpoint of the segment joining the points lies on the axis at height $8$.|La reflexión respecto al eje vertical mantiene la ordenada. Las abscisas son opuestas. El punto medio del segmento que une los puntos está sobre el eje a la altura $8$.`)
 s(2,T`Nel terzo quadrante cercare il punto che dista $d_x$ dall’asse orizzontale e $d_y$ da quello verticale.|In the third quadrant find the point whose distances from the horizontal and vertical axes are $d_x$ and $d_y$, respectively.|En el tercer cuadrante hallar el punto que dista $d_x$ del eje horizontal y $d_y$ del vertical.`,
 (a,b)=>[T`d_x=${b},\quad d_y=${a}`,O(-a,-b)])
 s(3,T`Trovare tutti i punti dell’asse orizzontale a distanza $r$ da $P$.|Find all points on the horizontal axis at distance $r$ from $P$.|Hallar todos los puntos del eje horizontal a distancia $r$ de $P$.`,
 (a,b)=>[T`r=${5*a},\quad P${O(b,-4*a)}`,T`${O(b-3*a,0)},\qquad ${O(b+3*a,0)}`],
 [3,7],[T`Q(x;0),\qquad (x-7)^2+12^2=15^2`,T`(x-7)^2=225-144=81`,T`x-7=\pm9,\quad x=7\pm9`],
 T`Sull’asse orizzontale l’ordinata è zero. La distanza al quadrato dà un’equazione con due soluzioni, una a sinistra e una a destra di $7$. Entrambi gli spostamenti orizzontali hanno lunghezza $9$ e con il cateto verticale danno $15$.|On the horizontal axis the second coordinate is zero. Squared distance gives two solutions, one to either side of $7$. Both horizontal steps have length $9$ and give a distance of $15$ with the vertical leg.|Sobre el eje horizontal la ordenada es cero. La distancia al cuadrado da dos soluciones, una a cada lado de $7$. Los dos desplazamientos horizontales miden $9$ y con el cateto vertical dan una distancia de $15$.`)

 parte('segmenti','Distanza e punto medio|Distance and midpoint|Distancia y punto medio',['coordinate','lettura-coordinate'])
 s(1,T`Calcolare la lunghezza $AB$.|Find the length $AB$.|Calcular la longitud $AB$.`,
 (a,b)=>[AB(-b,a,3*a-b,-3*a),'AB='+5*a])
 s(2,T`Trovare il punto medio $M$ del segmento $AB$.|Find the midpoint $M$ of segment $AB$.|Hallar el punto medio $M$ del segmento $AB$.`,
 (a,b)=>[AB(-a,-b,b+1,2*a),'M'+O(fr(b+1-a,2),fr(2*a-b,2))],
 [7,3],[T`x_M=\frac{-7+4}{2}=-\frac32`,T`y_M=\frac{-3+14}{2}=\frac{11}2`,T`x_M+7=4-x_M=\frac{11}2`],
 T`Si fa la media delle due ascisse e separatamente quella delle ordinate. Le ascisse dei due estremi distano allo stesso modo dal valore medio. Anche i due spostamenti verticali sono uguali e valgono $\dfrac{17}2$.|Average the two first coordinates and then the two second coordinates separately. Both first coordinates are equally far from their mean. The two vertical steps are also equal, each measuring $\dfrac{17}2$.|Se calcula la media de las abscisas y por separado la de las ordenadas. Ambas abscisas distan lo mismo de su media. Los desplazamientos verticales también son iguales y miden $\dfrac{17}2$.`)
 s(3,T`Il punto $M$ è il punto medio di $AB$. Ricostruire l’estremo $B$.|Point $M$ is the midpoint of $AB$. Recover endpoint $B$.|El punto $M$ es el punto medio de $AB$. Hallar el extremo $B$.`,
 (a,b)=>[T`A${O(a,b)},\quad M${O(-b,fr(a,2))}`,'B'+O(-2*b-a,a-b)],
 [7,5],[T`\frac{7+x_B}2=-5,\qquad\frac{5+y_B}2=\frac72`,T`x_B=-10-7,\quad y_B=7-5`],
 T`Si raddoppiano le coordinate del punto medio e si sottraggono quelle note. Facendo la media si ritrovano $\dfrac{7-17}2=-5$ e $\dfrac{5+2}2=\dfrac72$.|Double the midpoint coordinates and subtract those of the known endpoint. Averaging recovers $\dfrac{7-17}2=-5$ and $\dfrac{5+2}2=\dfrac72$.|Se duplican las coordenadas del punto medio y se restan las del extremo conocido. Las medias devuelven $\dfrac{7-17}2=-5$ y $\dfrac{5+2}2=\dfrac72$.`)

 parte('pendenze','Pendenza e intercetta|Slope and intercept|Pendiente y ordenada en el origen',['pendenza','pendenza-costante','generale'])
 s(1,T`Calcolare il coefficiente angolare $m$ della retta per i due punti.|Find the slope $m$ of the line through both points.|Calcular la pendiente $m$ de la recta que pasa por ambos puntos.`,
 (a,b)=>[AB(-b,2*a,a-b,2*a-b),'m='+fr(-b,a)],
 [7,5],[T`x_B-x_A=2-(-5)=7,\qquad y_B-y_A=9-14=-5`,T`m=\frac{y_B-y_A}{x_B-x_A}=\frac{-5}{7}`],
 T`Si mantiene lo stesso ordine per entrambe le variazioni. La retta scende quando si va a destra, come conferma il segno negativo della pendenza. Con uno spostamento orizzontale di sette l’ordinata cala di cinque.|Use the same order for both changes. The line falls as you move right, consistent with the negative slope. Seven units to the right give a drop of five units.|Se mantiene el mismo orden para ambas variaciones. La recta baja al avanzar hacia la derecha, como confirma la pendiente negativa. Al avanzar siete unidades la ordenada baja cinco.`)
 s(2,T`Portare la retta nella forma $y=mx+q$ e indicare $m,q$.|Put the line in the form $y=mx+q$ and give $m,q$.|Pasar la recta a la forma $y=mx+q$ e indicar $m,q$.`,
 (a,b)=>[imp(2*a,-2,2*b),T`${line(a,b)},\quad m=${a},\quad q=${b}`])
 s(3,T`Per quale valore di $k$ il punto $P$ appartiene alla retta?|For which value of $k$ does $P$ lie on the line?|¿Para qué valor de $k$ pertenece $P$ a la recta?`,
 (a,b)=>[T`kx-3y+${b}=0,\qquad P${O(-a,b)}`,'k='+fr(-2*b,a)],
 [7,5],[T`-7k-3\cdot5+5=0`,T`-7k=10,\qquad k=\frac{10}{-7}`],
 T`Si sostituiscono le coordinate del punto. Il coefficiente che moltiplica il parametro è negativo, perciò il parametro trovato è negativo. Il controllo dà $\left(-\dfrac{10}7\right)(-7)-15+5=0$.|Substitute the point’s coordinates. The coefficient multiplying the parameter is negative, so the resulting parameter is negative. The check gives $\left(-\dfrac{10}7\right)(-7)-15+5=0$.|Se sustituyen las coordenadas del punto. El coeficiente que multiplica el parámetro es negativo, así que el parámetro obtenido es negativo. La comprobación da $\left(-\dfrac{10}7\right)(-7)-15+5=0$.`)


 parte('costruire','Costruire una retta|Finding the equation of a line|Hallar la ecuación de una recta',['per-un-punto','generale','pendenza-costante'])
 s(1,thru,(a,b)=>a%2?[AB(-a,b,-a,-2*b),'x='+(-a)]:[AB(a,-b,-a,-b),'y='+(-b)],
 [7,3],[T`x_A=x_B=-7,\quad y_A=3\ne-6=y_B`,T`x_B-x_A=0`],
 T`Le due ascisse sono uguali e le ordinate diverse. La retta è verticale e il rapporto che darebbe la pendenza ha denominatore nullo. L’equazione trovata è soddisfatta da entrambi i punti, qualunque sia la loro ordinata.|The first coordinates agree and the second coordinates differ. The line is vertical and the slope ratio has a zero denominator. Both points satisfy the equation regardless of their heights.|Las abscisas son iguales y las ordenadas diferentes. La recta es vertical y el cociente de la pendiente tiene denominador nulo. Ambos puntos satisfacen la ecuación sin importar su ordenada.`)
 s(2,T`Scrivere in forma esplicita la retta per $P$ di pendenza $m$.|Write the line through $P$ with slope $m$ in slope-intercept form.|Escribir en forma explícita la recta por $P$ de pendiente $m$.`,
 (a,b)=>[T`P${O(a,-b)},\qquad m=-${a}`,line(-a,a*a-b)])
 s(3,thru,(a,b)=>[AB(-b,a,a,b),imp(b-a,-a-b,b*b+a*a)],
 [4,7],[T`m=\frac{7-4}{4-(-7)}=\frac3{11}`,T`y-4=\frac3{11}(x+7)`,T`11y-44=3x+21`],
 T`La differenza delle ascisse è diversa da zero. Si usa il primo punto nella formula della retta e si eliminano i denominatori. Sostituendo il secondo punto si ottiene $12-77+65=0$.|The change in the first coordinate is nonzero. Use the first point in the point-slope equation and clear denominators. Substituting the second point gives $12-77+65=0$.|La diferencia de las abscisas no es nula. Se usa el primer punto en la fórmula de la recta y se eliminan los denominadores. Al sustituir el segundo punto se obtiene $12-77+65=0$.`)

 parte('direzioni','Parallele e perpendicolari|Parallel and perpendicular lines|Rectas paralelas y perpendiculares',['posizioni','prodotto-pendenze','per-un-punto','coordinate'])
 s(1,T`Trovare la parallela a $r$ passante per $P$.|Find the line parallel to $r$ through $P$.|Hallar la paralela a $r$ que pasa por $P$.`,
 (a,b)=>[T`r:\ ${line(a,-b)},\qquad P${O(-a,b)}`,line(a,b+a*a)])
 s(2,T`Trovare la perpendicolare a $r$ che passa per $P$.|Find the line perpendicular to $r$ through $P$.|Hallar la perpendicular a $r$ que pasa por $P$.`,
 (a,b)=>[T`r:\ ${imp(a,b,-1)},\qquad P${O(a,-b)}`,imp(b,-a,-2*a*b)],
 [4,7],[T`4x+7y-1=0\Rightarrow m_r=-\frac47`,T`m=-\frac{1}{m_r}=\frac74`,T`y+7=\frac74(x-4),\qquad 4y+28=7x-28`],
 T`Il prodotto delle due pendenze deve valere meno uno. Si usa dunque il reciproco cambiato di segno. Per il punto dato si ha $28+28-56=0$ e il prodotto $\left(-\dfrac47\right)\dfrac74=-1$ conferma la direzione.|The slopes must multiply to minus one. Take the negative reciprocal. The given point gives $28+28-56=0$ and the product $\left(-\dfrac47\right)\dfrac74=-1$ confirms the direction.|El producto de las pendientes debe valer menos uno. Se toma el opuesto del recíproco. Para el punto dado se obtiene $28+28-56=0$ y el producto $\left(-\dfrac47\right)\dfrac74=-1$ confirma la dirección.`)
 s(3,T`Trovare l’asse di $AB$, cioè la perpendicolare al segmento nel suo punto medio.|Find the perpendicular bisector of $AB$, the perpendicular through its midpoint.|Hallar la mediatriz de $AB$, la perpendicular al segmento por su punto medio.`,
 (a,b)=>[AB(-a,b,a,b+2*a),line(-1,b+a)],
 [3,8],[T`M\left(\frac{-3+3}2;\frac{8+14}2\right)=(0;11)`,T`m_{AB}=\frac{14-8}{3+3}=1,\quad m=-1`,T`y-11=-(x-0)`],
 T`Il punto medio fissa il passaggio della retta. Il reciproco cambiato di segno ne fissa la pendenza. La retta passa anche per $(11;0)$ e da quel punto entrambe le distanze al quadrato valgono $260$.|The midpoint supplies a point on the line. The negative reciprocal gives its slope. The line also passes through $(11;0)$ and both squared distances from that point to the endpoints equal $260$.|El punto medio fija un punto de la recta. El opuesto del recíproco fija la pendiente. La recta pasa también por $(11;0)$ y desde ese punto ambas distancias a los extremos al cuadrado valen $260$.`)

 parte('incontri','Intersezioni di rette e segmenti|Intersections of lines and segments|Intersecciones de rectas y segmentos',['intersezioni','intersezioni-con-vincoli','posizioni'])
 s(1,'Trovare il punto comune alla verticale e alla retta obliqua.|Find the intersection of the vertical line and the sloping line.|Hallar el punto común de la vertical y la recta oblicua.',
 (a,b)=>[sys('x='+(-a),line(b,2)),O(-a,2-a*b)])
 s(2,'Trovare il punto d’incontro delle due rette.|Find the intersection of the two lines.|Hallar el punto de corte de las dos rectas.',
 (a,b)=>[sys(imp(2,1,-a),imp(1,-2,b)),O(fr(2*a-b,5),fr(a+2*b,5))],
 [3,8],[T`y=3-2x,\qquad x-2(3-2x)+8=0`,T`5x+2=0,\quad x=-\frac25`,T`y=3+\frac45=\frac{19}5`],
 T`Si ricava l’ordinata dalla prima retta e la si sostituisce nella seconda. La prima equazione è così soddisfatta per costruzione. Per la seconda si controlla $-\dfrac25-\dfrac{38}5+8=0$.|Solve the first line for the second coordinate and substitute in the second line. The first equation then holds by construction. In the second, check $-\dfrac25-\dfrac{38}5+8=0$.|Se despeja la ordenada en la primera recta y se sustituye en la segunda. Así la primera ecuación se cumple por construcción. En la segunda se comprueba $-\dfrac25-\dfrac{38}5+8=0$.`)
 s(3,T`Trovare l’intersezione $I$ dei due segmenti, includendo gli estremi.|Find the intersection $I$ of the two segments, including their endpoints.|Hallar la intersección $I$ de los dos segmentos, incluidos los extremos.`,
 (a,b)=>[sys(T`y=2x+${b},\quad 0\le x\le${a}`,T`y=${3*a+b}-x,\quad ${a+(a%2)}\le x\le${a+b}`),a%2?T`I=\varnothing`:T`I=\{${O(a,2*a+b)}\}`],
 [7,3],[T`2x+3=24-x,\quad 3x=21`,T`x=7,\quad y=17`,T`0\le7\le7,\qquad 7<8`],
 T`Prima si intersecano le rette intere. Il punto comune è un estremo del primo segmento, ma il secondo inizia all’ascissa $8$. Poiché le due rette hanno pendenze diverse non c’è un altro punto da provare.|First intersect the full lines. Their common point is an endpoint of the first segment, but the second starts at the first coordinate $8$. Different slopes rule out another possible intersection.|Primero se cortan las rectas completas. El punto común es un extremo del primer segmento, pero el segundo empieza en la abscisa $8$. Como las pendientes son distintas no hay otro punto que comprobar.`)


 parte('distanze','Distanze da rette e proiezioni|Distances to lines and projections|Distancias a rectas y proyecciones',['distanza-retta','per-un-punto','posizioni','intersezioni'])
 s(1,T`Calcolare la distanza di $P$ da $r$.|Find the distance from $P$ to $r$.|Calcular la distancia de $P$ a $r$.`,
 (a,b)=>[T`P${O(a,-b)},\quad r:\ ${imp(3,-4,a)}`,'d='+fr(4*(a+b),5)],
 [7,3],[T`d=\frac{\lvert3\cdot7-4(-3)+7\rvert}{\sqrt{3^2+(-4)^2}}`,T`d=\frac{\lvert21+12+7\rvert}5=\frac{40}5`],
 T`Si sostituisce il punto nella parte a sinistra dello zero e si divide il valore assoluto per la radice della somma dei quadrati dei due coefficienti. Cambiando segno all’intera equazione si ottiene ancora $\dfrac{\lvert-40\rvert}5=8$.|Substitute the point into the left side. Divide its absolute value by the square root of the sum of the squares of the two coefficients. Reversing the sign of the whole equation still gives $\dfrac{\lvert-40\rvert}5=8$.|Se sustituye el punto en el primer miembro y se divide su valor absoluto por la raíz de la suma de los cuadrados de los dos coeficientes. Al cambiar el signo de toda la ecuación se obtiene aún $\dfrac{\lvert-40\rvert}5=8$.`)
 s(2,'Calcolare la distanza fra le due rette parallele.|Find the distance between the two parallel lines.|Calcular la distancia entre las dos rectas paralelas.',
 (a,b)=>[T`r:\ ${imp(5,12,a)},\qquad s:\ ${imp(-10,-24,2*b)}`,'d='+fr(a+b,13)])
 s(3,T`Trovare il piede $H$ della perpendicolare da $P$ alla retta $r$.|Find the foot $H$ of the perpendicular from $P$ to line $r$.|Hallar el pie $H$ de la perpendicular desde $P$ a la recta $r$.`,
 (a,b)=>[T`P${O(b+3*a,4*a)},\qquad r:\ ${imp(3,4,-3*b)}`,'H'+O(b,0)],
 [3,8],[T`m_r=-\frac34,\quad m_{PH}=\frac43`,T`y-12=\frac43(x-17)\quad\Longrightarrow\quad4x-3y=32`,sys('3x+4y=24','4x-3y=32'),T`9x+12y+16x-12y=72+128,\qquad25x=200`,T`x=8,\quad 24+4y=24`],
 T`Il piede appartiene alla retta assegnata e alla perpendicolare per il punto dato. Si intersecano le due rette eliminando l’ordinata. La distanza fra i punti vale $\sqrt{9^2+12^2}=15$, come nella formula della distanza $\dfrac{\lvert51+48-24\rvert}5=15$.|The foot lies on the given line and on the perpendicular through the given point. Intersect the lines by eliminating the second coordinate. The distance between the points is $\sqrt{9^2+12^2}=15$, matching the line distance formula $\dfrac{\lvert51+48-24\rvert}5=15$.|El pie pertenece a la recta dada y a la perpendicular por el punto dado. Se cortan las dos rectas eliminando la ordenada. La distancia entre los puntos es $\sqrt{9^2+12^2}=15$, como en la fórmula de distancia $\dfrac{\lvert51+48-24\rvert}5=15$.`)

 parte('applicare','Aree e modelli lineari|Areas and linear models|Áreas y modelos lineales',['applicazioni','distanza-retta','pendenza-costante','coordinate'])
 s(1,T`Calcolare l’area del triangolo $ABC$ usando il lato orizzontale come base.|Find the area of triangle $ABC$ using the horizontal side as base.|Calcular el área del triángulo $ABC$ tomando el lado horizontal como base.`,
 (a,b)=>[T`${AB(-a,-b,a,-b)},\quad C${O(0,a)}`,a*(a+b)])
 s(2,T`Una cisterna si riempie a ritmo costante a partire dall’istante zero. Due letture danno i punti $(t;V)$ in minuti e litri. Scrivere $V$ in funzione di $t$ durante il riempimento.|A tank fills at a constant rate from time zero. Two readings give the points $(t;V)$ in minutes and litres. Write $V$ in terms of $t$ while it fills.|Un depósito se llena a ritmo constante desde el instante cero. Dos lecturas dan los puntos $(t;V)$ en minutos y litros. Escribir $V$ en función de $t$ durante el llenado.`,
 (a,b)=>[AB(2,2*a+3*b,7,7*a+3*b),T`V=${a}t+${3*b}`],
 [7,5],[T`m=\frac{64-29}{7-2}=\frac{35}5=7`,T`29=7\cdot2+q,\qquad q=29-14=15`,T`7\cdot7+15=64`],
 T`La crescita del volume divisa per il tempo trascorso dà la portata in litri al minuto. L’intercetta è il volume iniziale. Si ricava usando la prima lettura e si verifica il modello con la seconda.|Divide the volume increase by elapsed time to obtain litres per minute. The intercept is the initial volume. Find it from the first reading and check the model with the second.|Se divide el aumento del volumen por el tiempo transcurrido para obtener el caudal en litros por minuto. La ordenada en el origen es el volumen inicial. Se calcula con la primera lectura y se comprueba el modelo con la segunda.`)
 s(3,T`Calcolare l’area del triangolo $ABC$ usando come altezza la distanza di $C$ dalla retta $AB$.|Find the area of triangle $ABC$ using the distance from $C$ to line $AB$ as the height.|Calcular el área del triángulo $ABC$ usando como altura la distancia de $C$ a la recta $AB$.`,
 (a,b)=>[T`${AB(0,b,3*a,b+4*a)},\quad C${O(0,-b)}`,3*a*b],
 [4,7],[T`AB=\sqrt{12^2+16^2}=20`,T`y-7=\frac43x\quad\Longrightarrow\quad4x-3y+21=0`,T`h=\frac{\lvert0+21+21\rvert}{\sqrt{16+9}}=\frac{42}5`,T`\frac{AB\cdot h}2=\frac{20\cdot42}{2\cdot5}`],
 T`Si trova prima la lunghezza della base inclinata, poi la distanza perpendicolare del terzo vertice dalla retta che la contiene. Per controllo si può usare come base il segmento verticale lungo $14$. L’altezza corrispondente è $12$ e si ritrova la stessa area.|Find the length of the sloping base, then the perpendicular distance from the third vertex to the line containing it. As a check use the vertical segment of length $14$ as base. The corresponding height is $12$, giving the same area.|Se halla la longitud de la base inclinada y luego la distancia perpendicular del tercer vértice a la recta que la contiene. Se puede comprobar con el segmento vertical de longitud $14$ como base. La altura correspondiente es $12$ y se obtiene la misma área.`)
}
