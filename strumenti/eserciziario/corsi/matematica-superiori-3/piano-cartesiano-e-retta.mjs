export default function({parte,gruppo,es,guida}) {
 const T=String.raw
 const dati=[[2,5],[3,8],[4,7],[5,11],[6,9],[7,12]]
 const P=(...r)=>r.filter(([c])=>c!==0).map(([c,m=''])=>(c<0?'-':'+')+(m&&Math.abs(c)===1?'':Math.abs(c))+m).join('').replace(/^\+/,'')||'0'
 const O=(...v)=>T`\left(${v.join(',')}\right)`
 const gcd=(a,b)=>b?gcd(b,a%b):a
 const fr=(a,b)=>{
  const d=gcd(Math.abs(a),Math.abs(b))*Math.sign(b)
  return d===b?String(a/d):(a*d<0?'-':'')+T`\frac{${Math.abs(a/d)}}{${b/d}}`
 }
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
 const ABC=(a,b,c,d,e,f)=>T`${AB(a,b,c,d)},\quad C${O(e,f)}`
 const L=(p,q)=>T`r:\ ${p},\qquad s:\ ${q}`
 const E=(a,b)=>T`\{${a},${b}\}`

 parte('spostamenti','Spostamenti e distanze|Displacements and distances|Desplazamientos y distancias',['coordinate','distanza'])
 s(1,T`Calcolare gli spostamenti con segno $\Delta x,\Delta y$ da $A$ a $B$.|Find the signed changes $\Delta x,\Delta y$ from $A$ to $B$.|Calcular los desplazamientos con signo $\Delta x,\Delta y$ de $A$ a $B$.`,
 (a,b)=>[AB(b,-a,-a,a+b),T`\Delta x=${-a-b},\quad\Delta y=${b+2*a}`],
 [4,6],[T`\Delta x=-4-6=-10`,T`\Delta y=10-(-4)=14`],
 T`Si sottraggono le coordinate di partenza da quelle di arrivo. Si procede verso sinistra e verso l’alto. Sommando gli spostamenti al punto di partenza si ottiene $(6-10,-4+14)=(-4,10)$.|Subtract the starting coordinates from the final ones. The movement is left and up. Adding the changes to the starting point gives $(6-10,-4+14)=(-4,10)$.|Se restan las coordenadas iniciales de las finales. Se avanza a la izquierda y hacia arriba. Al sumar los desplazamientos al punto inicial se obtiene $(6-10,-4+14)=(-4,10)$.`)
 s(2,T`Calcolare in forma esatta la lunghezza della spezzata $ABC$.|Find the exact length of the broken line $ABC$.|Calcular la longitud exacta de la línea poligonal $ABC$.`,
 (a,b)=>[ABC(-a,0,0,a,b,a-b),T`${a+b}\sqrt2`])
 s(3,T`Trovare tutte le ordinate $t$ per cui $AB$ ha la lunghezza assegnata.|Find all second coordinates $t$ for which $AB$ has the stated length.|Hallar todas las ordenadas $t$ para las que $AB$ tiene la longitud indicada.`,
 (a,b)=>[T`${AB(-b,-a,5*a-b,'t')},\qquad AB=${13*a}`,T`t\in${E(-13*a,11*a)}`],
 [3,7],[T`(8+7)^2+(t+3)^2=39^2`,T`(t+3)^2=1521-225=1296`,T`t+3=\pm36,\qquad t=-3\pm36`],
 T`La distanza orizzontale è fissata. La distanza verticale è il valore assoluto della differenza delle ordinate, perciò ci sono due segni. Entrambi danno $\sqrt{15^2+36^2}=39$.|The horizontal distance is fixed. The vertical distance is the absolute difference in heights, giving two signs. Both give $\sqrt{15^2+36^2}=39$.|La distancia horizontal es fija. La distancia vertical es el valor absoluto de la diferencia de ordenadas, por lo que hay dos signos. Ambos dan $\sqrt{15^2+36^2}=39$.`)

 parte('centri','Simmetria centrale e diagonali|Point reflection and diagonals|Simetría central y diagonales',['medio','coordinate'])
 s(1,T`Trovare il simmetrico di $P$ rispetto al centro $C$.|Reflect $P$ in the point $C$.|Hallar el simétrico de $P$ respecto al centro $C$.`,
 (a,b)=>[T`P${O(a,-b)},\quad C${O(-a,a+b)}`,O(-3*a,2*a+3*b)])
 s(2,T`Riflettere $P$ prima rispetto al centro $A$, poi rispetto al centro $B$. Dare il punto finale.|Reflect $P$ first in point $A$ and then in point $B$. Give the final point.|Aplicar a $P$ primero la simetría de centro $A$ y después la de centro $B$. Dar el punto final.`,
 (a,b)=>[T`P${O(a,2)},\quad ${AB(-b,a,a,b)}`,O(3*a+2*b,2+2*(b-a))],
 [3,7],[T`P'=(-14-3,6-2)=(-17,4)`,T`P''=(6+17,14-4)`],
 T`Per ogni simmetria si raddoppiano le coordinate del centro e si sottraggono quelle del punto da riflettere. Come controllo lo spostamento totale è $(20,8)$, il doppio dello spostamento da $A$ a $B$.|For each reflection double the centre coordinates and subtract the coordinates of the point being reflected. The total change is $(20,8)$, twice the change from $A$ to $B$.|En cada simetría se duplican las coordenadas del centro y se restan las del punto que se transforma. El desplazamiento total es $(20,8)$, el doble del desplazamiento de $A$ a $B$.`)
 s(3,T`I punti $A,B,C$ sono vertici consecutivi di un parallelogramma. Trovare $D$.|The points $A,B,C$ are consecutive vertices of a parallelogram. Find $D$.|Los puntos $A,B,C$ son vértices consecutivos de un paralelogramo. Hallar $D$.`,
 (a,b)=>[ABC(-b,a,a,a,2*a,b),'D'+O(a-b,b)],
 [4,9],[T`M_{AC}=\left(\frac{-9+8}2,\frac{4+9}2\right)=\left(-\frac12,\frac{13}2\right)`,T`x_D=-1-4,\qquad y_D=13-4`],
 T`Le diagonali si tagliano a metà, quindi il quarto vertice è il simmetrico del secondo rispetto al punto medio trovato. Il lato superiore va da $-5$ a $8$ e misura $13$, come quello inferiore.|The diagonals bisect each other, so reflect the second vertex in the midpoint just found. The upper side runs from $-5$ to $8$ and measures $13$, as does the lower side.|Las diagonales se cortan en su punto medio. El cuarto vértice es el simétrico del segundo respecto a ese punto. El lado superior va de $-5$ a $8$ y mide $13$, igual que el inferior.`)


 parte('intercette','Rette e intersezioni con gli assi|Lines and axis intercepts|Rectas y cortes con los ejes',['equazione','intersezioni','coordinate'])
 s(1,T`Trovare nell’ordine le intersezioni con gli assi $x$ e $y$.|Find the intercepts on the $x$ and $y$ axes in that order.|Hallar en orden los cortes con los ejes $x$ e $y$.`,
 (a,b)=>[imp(b,-a,-a*b),T`${O(a,0)},\qquad ${O(0,-b)}`],
 [3,7],[T`y=0\Rightarrow 7x-21=0\Rightarrow x=3`,T`x=0\Rightarrow -3y-21=0\Rightarrow y=-7`],
 T`Su ciascun asse si annulla la coordinata corrispondente all’altro asse. In entrambi i punti la parte $7x-3y$ vale $21$, come richiesto.|On each axis set the other coordinate to zero. At both points $7x-3y$ equals $21$, as required.|En cada eje se anula la coordenada del otro eje. En ambos puntos $7x-3y$ vale $21$, como se pide.`)
 s(2,T`Calcolare l’area del triangolo delimitato dalla retta e dagli assi.|Find the area of the triangle bounded by the line and the coordinate axes.|Calcular el área del triángulo limitado por la recta y los ejes.`,
 (a,b)=>[imp(b,2*a,-2*a*b),a*b])
 s(3,T`Trovare i due valori di $k$ per cui la retta delimita con gli assi un triangolo di area $S$.|Find both values of $k$ for which the line and the axes enclose a triangle of area $S$.|Hallar los dos valores de $k$ para los que la recta y los ejes delimitan un triángulo de área $S$.`,
 (a,b)=>[T`${a}x+y=k,\qquad S=${2*a*b*b}`,T`k=\pm${2*a*b}`],
 [3,4],[T`A\left(\frac k3,0\right),\quad B(0,k)`,T`S=\frac12\cdot\frac{\lvert k\rvert}3\cdot\lvert k\rvert=\frac{k^2}6`,T`k^2=6\cdot96=576`],
 T`I cateti sono le distanze dei due punti dall’origine e sono positive per un triangolo non degenere. Cambiare il segno del termine noto riflette il triangolo rispetto all’origine. In entrambi i casi $\dfrac{8\cdot24}2=96$.|The legs are the distances of the two points from the origin, positive for a nondegenerate triangle. Changing the sign of the constant reflects the triangle through the origin. Both cases give $\dfrac{8\cdot24}2=96$.|Los catetos son las distancias al origen, positivas en un triángulo no degenerado. Cambiar el signo del término independiente refleja el triángulo respecto al origen. En ambos casos $\dfrac{8\cdot24}2=96$.`)

 parte('allineamento','Allineamento e rette per due punti|Collinearity and lines through two points|Alineación y rectas por dos puntos',['due-punti','medio','equazione'])
 s(1,T`Trovare $k$ perché la retta per $A$ e $B$ sia verticale.|Find $k$ so the line through $A$ and $B$ is vertical.|Hallar $k$ para que la recta por $A$ y $B$ sea vertical.`,
 (a,b)=>[AB(a,b,'2k-'+b,-a),'k='+fr(a+b,2)])
 s(2,T`Trovare $t$ in modo che $A,B,C$ siano allineati.|Find $t$ so that $A,B,C$ are collinear.|Hallar $t$ para que $A,B,C$ estén alineados.`,
 (a,b)=>[ABC(-a,b,0,b-a,b,'t'),'t='+(-a)],
 [3,7],[T`m_{AB}=\frac{4-7}{0+3}=-1`,T`m_{BC}=\frac{t-4}7=-1,\qquad t-4=-7`],
 T`Le ascisse sono distinte e si possono confrontare le pendenze. Come controllo i tre punti hanno tutti la stessa somma delle coordinate, pari a $4$, quindi stanno sulla stessa retta.|The first coordinates are distinct, so the slopes can be compared. All three coordinate sums equal $4$, confirming that the points are on the same line.|Las abscisas son distintas y se pueden comparar las pendientes. En los tres puntos las coordenadas suman $4$, lo que confirma que están en la misma recta.`)
 s(3,T`Scrivere un’equazione della mediana da $C$ nel triangolo $ABC$.|Write an equation for the median from $C$ in triangle $ABC$.|Escribir una ecuación de la mediana desde $C$ en el triángulo $ABC$.`,
 (a,b)=>[ABC(-a,0,3*a,0,0,b),imp(b,a,-a*b)],
 [4,9],[T`M_{AB}=\left(\frac{-4+12}2,0\right)=(4,0)`,T`m_{CM}=\frac{0-9}{4-0}=-\frac94`,T`y-9=-\frac94x`],
 T`La mediana unisce il vertice al punto medio del lato opposto. Si costruisce la retta per i due punti. Nelle coordinate del punto medio si ritrova $9\cdot4+4\cdot0=36$.|The median joins a vertex to the opposite side’s midpoint. Construct the line through those two points. Substituting the midpoint gives $9\cdot4+4\cdot0=36$.|La mediana une el vértice con el punto medio del lado opuesto. Se traza la recta por ambos puntos. Al sustituir el punto medio se obtiene $9\cdot4+4\cdot0=36$.`)

 parte('parallele','Parallelismo, coincidenza e distanza|Parallel lines, coincidence and distance|Paralelismo, coincidencia y distancia',['parallele','distanza-parallele','punto-retta'])
 s(1,T`Trovare $k$ affinché le due rette coincidano.|Find $k$ so the two lines coincide.|Hallar $k$ para que las dos rectas coincidan.`,
 (a,b)=>[L(imp(1,-a,b),T`-${a}x+${a*a}y+k=0`),'k='+(-a*b)],
 [3,7],[T`x-3y+7=0`,T`-3x+9y-21=0`],
 T`Per ottenere lo stesso coefficiente di $x$ della seconda riga si moltiplica la prima equazione per meno tre. Il fattore deve essere lo stesso anche per il termine noto. Il punto $(-7,0)$ soddisfa entrambe le forme.|Multiply the first equation by minus three to match the coefficient of $x$ in the second row. Use the same factor on the constant. The point $(-7,0)$ satisfies both forms.|Se multiplica la primera ecuación por menos tres para igualar el coeficiente de $x$ de la segunda fila. Se aplica el mismo factor al término independiente. El punto $(-7,0)$ satisface ambas formas.`)
 s(2,T`Trovare $k$ perché le rette siano parallele distinte.|Find $k$ making the lines distinct and parallel.|Hallar $k$ para que las rectas sean paralelas distintas.`,
 (a,b)=>[L(imp(a,-1,b),T`kx-${b}y-${a}=0`),'k='+a*b])
 s(3,T`Calcolare la separazione verticale $h$ a parità di ascissa e la distanza perpendicolare $d$.|Find the vertical separation $h$ at a fixed first coordinate and the perpendicular distance $d$.|Calcular la separación vertical $h$ para una misma abscisa y la distancia perpendicular $d$.`,
 (a,b)=>[L(imp(4,-3,3*a),imp(4,-3,-3*b)),T`h=${a+b},\quad d=${fr(3*(a+b),5)}`],
 [3,7],[T`r:\ y=\frac43x+3,\quad s:\ y=\frac43x-7`,T`h=3-(-7)=10`,T`P(0,3)\in r,\quad d(P,s)=\frac{\lvert-9-21\rvert}{\sqrt{4^2+3^2}}`],
 T`La differenza delle ordinate non dipende dall’ascissa. La distanza più breve si misura invece lungo la perpendicolare. Risulta $6<10$, come previsto per due rette oblique.|The difference in heights is independent of the first coordinate. The shortest distance is measured along the perpendicular. We obtain $6<10$, as expected for these sloping lines.|La diferencia de ordenadas no depende de la abscisa. La distancia más corta se mide sobre la perpendicular. Se obtiene $6<10$, como se espera para dos rectas oblicuas.`)


 parte('normali','Perpendicolari, assi e altezze|Perpendicular lines, bisectors and altitudes|Perpendiculares, mediatrices y alturas',['perpendicolari','asse-segmento','intersezioni'])
 s(1,T`Trovare $k$ affinché le due rette siano perpendicolari.|Find $k$ so the lines are perpendicular.|Hallar $k$ para que las dos rectas sean perpendiculares.`,
 (a,b)=>[L(imp(a,b,-1),T`kx+${a}y=${b}`),'k='+(-b)])
 s(2,T`Trovare $t$ perché $Q$ sia equidistante da $A$ e da $B$.|Find $t$ so that $Q$ is equidistant from $A$ and $B$.|Hallar $t$ para que $Q$ equidiste de $A$ y $B$.`,
 (a,b)=>[T`Q${O('t',a)},\quad ${AB(-a,b,a,-b)}`,'t='+b],
 [3,7],[T`M=(0,0),\quad m_{AB}=\frac{-7-7}{3+3}=-\frac73`,T`QA=QB\iff Q\in\left\{(x,y)\mid y=\frac37x\right\}`,T`3=\frac37t`],
 T`I punti equidistanti dagli estremi formano l’asse del segmento. La retta passa per l’origine e ha pendenza opposta al reciproco della pendenza del segmento. Per controllo $QA^2=10^2+4^2=116=4^2+10^2=QB^2$.|The points equidistant from the endpoints form the perpendicular bisector. It passes through the origin and its slope is the negative reciprocal of the segment’s slope. Check that $QA^2=10^2+4^2=116=4^2+10^2=QB^2$.|Los puntos equidistantes de los extremos forman la mediatriz. Pasa por el origen y su pendiente es la opuesta del recíproco de la del segmento. Se verifica $QA^2=10^2+4^2=116=4^2+10^2=QB^2$.`)
 s(3,T`Trovare il piede $H$ dell’altezza da $C$ sulla retta $AB$.|Find the foot $H$ of the altitude from $C$ to line $AB$.|Hallar el pie $H$ de la altura desde $C$ sobre la recta $AB$.`,
 (a,b)=>[ABC(-a,0,a,2*a,0,b),'H'+O(fr(b-a,2),fr(b+a,2))],
 [3,7],[T`m_{AB}=\frac6{3+3}=1,\quad AB:\ y=x+3`,T`CH:\ y=-x+7,\qquad x+3=-x+7`,T`2x=4,\qquad y=2+3`],
 T`Si cerca la perpendicolare alla base passante per il terzo vertice. Il piede sta su entrambe le rette. L’ascissa $2$ è compresa fra $-3$ e $3$, quindi il piede cade sul segmento.|Find the line through the third vertex perpendicular to the base. The foot lies on both lines. Its first coordinate $2$ is between $-3$ and $3$, so the foot lies on the segment.|Se busca la perpendicular a la base por el tercer vértice. El pie pertenece a las dos rectas. Su abscisa $2$ está entre $-3$ y $3$, por lo que cae en el segmento.`)

 parte('intersezioni','Intersezioni con condizioni aggiuntive|Intersections with additional conditions|Intersecciones con condiciones adicionales',['intersezioni','equazione','punto-retta'])
 s(1,T`Le rette passano per lo stesso punto dell’asse verticale. Trovare $k$ e il punto.|The lines pass through the same point on the vertical axis. Find $k$ and the point.|Las rectas pasan por un mismo punto del eje vertical. Hallar $k$ y el punto.`,
 (a,b)=>[L(line(a,-b),T`x+${a}y=k`),T`k=${-a*b},\quad P${O(0,-b)}`],
 [3,7],[T`x=0\Rightarrow y=3\cdot0-7=-7`,T`k=0+3(-7)`],
 T`Si impone ascissa nulla nella prima equazione, poi si usa il punto nella seconda. La quota comune è negativa. Con il valore ottenuto la seconda retta incontra l’asse in $y=\dfrac{-21}3=-7$.|Set the first coordinate to zero in the first equation, then use the point in the second. The common height is negative. With the resulting value the second line meets the axis at $y=\dfrac{-21}3=-7$.|Se impone abscisa nula en la primera ecuación y se usa el punto en la segunda. La ordenada común es negativa. Con el valor hallado la segunda recta corta al eje en $y=\dfrac{-21}3=-7$.`)
 s(2,T`Trovare $k$ perché tre rette passino per lo stesso punto.|Find $k$ so all three lines pass through one point.|Hallar $k$ para que las tres rectas pasen por el mismo punto.`,
 (a,b)=>[T`${L('x+y='+(a+b),'x-y='+(a-b))},\quad u:\ ${a+1}x+2y=k`,'k='+(a*(a+1)+2*b)])
 s(3,T`Trovare i due punti di $r$ equidistanti dagli assi cartesiani.|Find the two points of $r$ equidistant from the coordinate axes.|Hallar los dos puntos de $r$ equidistantes de los ejes coordenados.`,
 (a,b)=>[T`r:\ ${imp(a,1,-b)}`,T`${O(fr(b,a+1),fr(b,a+1))},\quad ${O(fr(b,a-1),fr(-b,a-1))}`],
 [3,16],[T`\lvert x\rvert=\lvert y\rvert\iff y=x\ \lor\ y=-x`,T`3x+x=16\Rightarrow x=4,\quad y=4`,T`3x-x=16\Rightarrow x=8,\quad y=-8`],
 T`Le distanze dagli assi sono i valori assoluti delle coordinate. Si interseca la retta con entrambe le bisettrici. Le coppie ottenute soddisfano $3\cdot4+4=16$ e $3\cdot8-8=16$.|Distances to the axes are the absolute values of the coordinates. Intersect the line with both angle bisectors. The resulting pairs satisfy $3\cdot4+4=16$ and $3\cdot8-8=16$.|Las distancias a los ejes son los valores absolutos de las coordenadas. Se corta la recta con ambas bisectrices. Los pares obtenidos cumplen $3\cdot4+4=16$ y $3\cdot8-8=16$.`)

 parte('distanze','Distanze assegnate e proiezioni|Prescribed distances and projections|Distancias dadas y proyecciones',['punto-retta','distanza-parallele','perpendicolari','medio'])
 s(1,T`Trovare i due punti di ordinata $y_0$ a distanza $d$ da $r$.|Find the two points at height $y_0$ and distance $d$ from $r$.|Hallar los dos puntos de ordenada $y_0$ a distancia $d$ de $r$.`,
 (a,b)=>[T`y_0=-${a},\quad d=${a},\quad r:\ x=${b}`,T`${O(b-a,-a)},\quad${O(b+a,-a)}`])
 s(2,T`Trovare i due valori di $k$ per cui la distanza tra le parallele è $d$.|Find both values of $k$ giving distance $d$ between the parallel lines.|Hallar los dos valores de $k$ para que la distancia entre las paralelas sea $d$.`,
 (a,b)=>[T`${L('3x-4y='+b,'3x-4y=k')},\qquad d=${a}`,T`k\in${E(b-5*a,b+5*a)}`],
 [3,7],[T`\frac{\lvert7-k\rvert}{\sqrt{3^2+(-4)^2}}=3`,T`\lvert k-7\rvert=15,\qquad k=7\pm15`],
 T`I primi membri coincidono. Su ogni punto della prima retta l’espressione $3x-4y$ vale $7$. L’altra retta può trovarsi da entrambi i lati e in entrambi i casi la distanza è $\dfrac{15}5=3$.|The left sides agree. At each point of the first line $3x-4y$ equals $7$. The other line can lie on either side, with distance $\dfrac{15}5=3$ in both cases.|Los primeros miembros coinciden. En cada punto de la primera recta $3x-4y$ vale $7$. La otra recta puede estar a ambos lados y la distancia es $\dfrac{15}5=3$ en los dos casos.`)
 s(3,T`Trovare il simmetrico di $P$ rispetto alla retta $r$.|Reflect $P$ across line $r$.|Hallar el simétrico de $P$ respecto a la recta $r$.`,
 (a,b)=>[T`P${O(b+a,-2*a)},\qquad r:\ ${imp(1,-2,-b)}`,O(b-a,2*a)],
 [3,7],[T`H=(10-t,-6+2t),\quad H\in r`,T`10-t-2(-6+2t)-7=0,\quad 5t=15`,T`H=(7,0),\qquad P'=(14-10,0+6)`],
 T`Il piede si raggiunge muovendosi nella direzione perpendicolare $(1,-2)$. Si impone che appartenga alla retta. Il piede è il punto medio tra il punto e la sua immagine. Le due distanze dalla retta valgono entrambe $\dfrac{15}{\sqrt5}$.|Reach the foot by moving along the normal direction $(1,-2)$. Require the foot to lie on the line. It is the midpoint between the point and its reflection. Both distances from the line are $\dfrac{15}{\sqrt5}$.|Se llega al pie desplazándose en la dirección perpendicular $(1,-2)$. Se exige que el pie pertenezca a la recta. Es el punto medio entre el punto y su imagen. Ambas distancias a la recta valen $\dfrac{15}{\sqrt5}$.`)
}
