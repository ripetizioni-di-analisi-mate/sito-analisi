// Piano cartesiano ortonormale. Le equazioni equivalenti di una stessa retta differiscono per un fattore non nullo.
export default function ({parte,gruppo,es,guida}) {
  const T=String.raw
  const sei=(liv,f)=>[2,3,4,5,6,7].forEach((a,i)=>es(liv,...f(a,[3,5,2,6,7,4][i],i)))
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a)
  function q(a,b) {
    const d=gcd(a,b)
    return b===d?String(a/d):T`${a<0?'-':''}\frac{${Math.abs(a)/d}}{${b/d}}`
  }
  const segno=n=>n>0?'+'+n:n<0?String(n):''
  const punto=(x,y)=>T`\left(${x},${y}\right)`
  const sq=n=>Number.isInteger(Math.sqrt(n))?String(Math.sqrt(n)):T`\sqrt{${n}}`
  const vertice='Determinare il vertice e l’asse di simmetria della parabola.|Find the vertex and axis of symmetry of the parabola.|Hallar el vértice y el eje de simetría de la parábola.'
  const circolo='Determinare il centro e il raggio della circonferenza.|Find the centre and radius of the circle.|Determinar el centro y el radio de la circunferencia.'
  const punti=T`Calcolare la distanza fra $A$ e $B$ e il punto medio $M$.|Find the distance between $A$ and $B$ and their midpoint $M$.|Calcular la distancia entre $A$ y $B$ y el punto medio $M$.`
  const retta=T`Scrivere l’equazione della retta per $A$ e $B$.|Find the equation of the line through $A$ and $B$.|Hallar la ecuación de la recta que pasa por $A$ y $B$.`
  const dist=T`Calcolare la distanza di $P$ dalla retta indicata.|Find the distance from $P$ to the given line.|Calcular la distancia de $P$ a la recta indicada.`
  const fuochi='Determinare le coordinate dei fuochi.|Find the coordinates of the foci.|Determinar las coordenadas de los focos.'
  const conica='Ridurre l’equazione alla forma canonica e individuare il centro.|Put the equation in standard form and identify the centre.|Reducir la ecuación a la forma canónica e identificar el centro.'
  const tangenti=T`Determinare i valori di $k$ per i quali la retta è tangente alla curva.|Find all values of $k$ for which the line is tangent to the curve.|Hallar los valores de $k$ para los que la recta es tangente a la curva.`

  parte('segmenti','Distanze, punti medi e luoghi geometrici|Distances, midpoints and loci|Distancias, puntos medios y lugares geométricos',['distanza-e-punto-medio'])
  guida(punti,[T`A=(-5,4),\quad B=(7,-1)`,T`\Delta x=7+5=12,\quad\Delta y=-1-4=-5`,T`AB=\sqrt{12^2+(-5)^2}=13`,T`M=\left(\frac{-5+7}2,\frac{4-1}2\right)=\left(1,\frac32\right)`],
    'Le differenze delle coordinate danno le componenti dello spostamento. Il teorema di Pitagora fornisce la distanza. Per il punto medio si calcolano separatamente le medie delle ascisse e delle ordinate.|The coordinate differences give the components of the displacement. The Pythagorean theorem gives the distance. For the midpoint we average the two horizontal coordinates and the two vertical coordinates separately.|Las diferencias de las coordenadas dan las componentes del desplazamiento. El teorema de Pitágoras da la distancia. Para el punto medio se calculan por separado las medias de las abscisas y de las ordenadas.')
  guida(T`Trovare il punto dell’asse $x$ equidistante da $A$ e $B$.|Find the point on the $x$-axis equidistant from $A$ and $B$.|Hallar el punto del eje $x$ equidistante de $A$ y $B$.`,
    [T`A=(1,3),\quad B=(5,-1),\quad P=(t,0)`,T`PA^2=(t-1)^2+9,\quad PB^2=(t-5)^2+1`,T`t^2-2t+10=t^2-10t+26`,T`8t=16\Rightarrow P=(2,0)`],
    'Le distanze sono non negative, quindi si possono uguagliare i loro quadrati. Le due espressioni contengono lo stesso termine quadratico e la condizione si riduce a un’equazione lineare.|Distances are nonnegative, so we can equate their squares. The two expressions have the same quadratic term, reducing the condition to a linear equation.|Las distancias son no negativas, de modo que se pueden igualar sus cuadrados. Las expresiones tienen el mismo término cuadrático y la condición se reduce a una ecuación lineal.')
  gruppo(punti)
  sei(1,(a,b)=>[T`A=(-${a},${b}),\quad B=(${a+2},${a-b})`,T`AB=${sq((2*a+2)**2+(a-2*b)**2)},\quad M=${punto(1,q(a,2))}`])
  gruppo(T`Determinare l’estremo $B$ del segmento di punto medio $M$.|Find endpoint $B$ of the segment with midpoint $M$.|Hallar el extremo $B$ del segmento cuyo punto medio es $M$.`)
  sei(1,(a,b)=>[T`A=(${b},-${a}),\quad M=(${a},${b})`,punto(2*a-b,2*b+a)])
  gruppo(T`Determinare i punti dell’asse $y$ alla distanza $d$ da $A$.|Find the points on the $y$-axis at distance $d$ from $A$.|Hallar los puntos del eje $y$ a distancia $d$ de $A$.`)
  sei(2,(a,b)=>[T`A=(${a},${b}),\quad d=${sq(a*a+b*b)}`,T`(0,0),\quad(0,${2*b})`])
  gruppo(T`Trovare il luogo dei punti equidistanti da $A$ e $B$.|Find the locus of points equidistant from $A$ and $B$.|Hallar el lugar geométrico de los puntos equidistantes de $A$ y $B$.`)
  sei(3,(a,b)=>[T`A=(${a},0),\quad B=(0,-${b})`,T`${2*a}x+${2*b}y=${a*a-b*b}`])

  parte('rette','Rette parallele e perpendicolari|Parallel and perpendicular lines|Rectas paralelas y perpendiculares',['retta','coefficiente-angolare','condizione-perpendicolarita'])
  guida(retta,[T`A=(2,-3),\quad B=(8,1)`,T`m=\frac{1+3}{8-2}=\frac23`,T`y+3=\frac23(x-2)`,T`3y+9=2x-4\Rightarrow 2x-3y=13`],
    'Le ascisse sono distinte, quindi il rapporto tra le variazioni delle coordinate è definito. Nella forma punto-pendenza si usa il primo punto. Eliminando il denominatore si ottiene l’equazione implicita.|The horizontal coordinates differ, so the ratio of the coordinate changes is defined. We use the first point in the point-slope equation. Clearing the denominator gives the implicit equation.|Las abscisas son distintas, por lo que el cociente entre las variaciones de las coordenadas está definido. Se usa el primer punto en la forma punto-pendiente. Al eliminar el denominador se obtiene la ecuación implícita.')
  guida(T`Trovare la perpendicolare alla retta $r$ passante per $P$.|Find the perpendicular to $r$ through $P$.|Hallar la perpendicular a $r$ que pasa por $P$.`,
    [T`r:\ 2x+5y=8,\quad P=(-2,4)`,T`m_r=-\frac25,\qquad m=-\frac1{m_r}=\frac52`,T`y-4=\frac52(x+2)`,T`2y=5x+18`],
    'Le due rette oblique sono perpendicolari quando il prodotto dei coefficienti angolari vale meno uno. Trovata la pendenza, si impone il passaggio per il punto assegnato.|Two nonvertical lines with nonzero slopes are perpendicular when the product of their slopes is minus one. Once the slope is known, we require the line to pass through the given point.|Dos rectas oblicuas son perpendiculares cuando el producto de sus pendientes vale menos uno. Una vez hallada la pendiente se impone el paso por el punto dado.')
  gruppo(retta)
  sei(1,(a,b)=>[T`A=(${a},-${b}),\quad B=(${a},${a})`,T`x=${a}`])
  sei(2,(a,b)=>[T`A=(-${a},${b}),\quad B=(0,${a*a+b})`,T`y=${a}x+${a*a+b}`])
  gruppo(T`Trovare la retta per $P$ parallela a $r$.|Find the line through $P$ parallel to $r$.|Hallar la recta por $P$ paralela a $r$.`)
  sei(2,(a,b)=>[T`r:\ ${a}x-${b}y=1,\quad P=(${b},-${a})`,T`${a}x-${b}y=${2*a*b}`])
  gruppo(T`Determinare $k$ affinché le due rette siano perpendicolari.|Find $k$ so that the two lines are perpendicular.|Determinar $k$ para que las dos rectas sean perpendiculares.`)
  sei(3,(a,b)=>[T`kx+${a}y=2,\quad ${b}x-3y=5`,T`k=${q(3*a,b)}`])

  parte('distanze','Distanze e intersezioni fra rette|Distances and intersections of lines|Distancias e intersecciones entre rectas',['distanza-punto-retta','retta','condizione-perpendicolarita'])
  guida(dist,[T`P=(-2,5),\quad 5x-12y+18=0`,T`5(-2)-12\cdot5+18=-52`,T`\sqrt{5^2+(-12)^2}=13`,T`d=\frac{|-52|}{13}=4`],
    'Nell’equazione implicita si sostituiscono le coordinate del punto. Il valore assoluto rende il numeratore non negativo. Si divide per la lunghezza del vettore normale per ottenere la distanza.|Substitute the point coordinates in the implicit equation. The absolute value makes the numerator nonnegative. Dividing by the length of the normal vector gives the distance.|Se sustituyen las coordenadas del punto en la ecuación implícita. El valor absoluto hace que el numerador sea no negativo. Se divide por la longitud del vector normal para obtener la distancia.')
  guida(T`Trovare il piede della perpendicolare da $P$ alla retta $r$.|Find the foot of the perpendicular from $P$ to $r$.|Hallar el pie de la perpendicular trazada desde $P$ a la recta $r$.`,
    [T`P=(4,0),\qquad r:\ y=2x+2`,T`s:\ y=-\frac12(x-4)`,T`2x+2=-\frac x2+2\Rightarrow x=0`,T`y=2,\qquad H=(0,2)`],
    'La perpendicolare ha pendenza reciproca e opposta a quella della retta assegnata. Si scrive la sua equazione usando il punto dato. Il piede appartiene a entrambe le rette, quindi si uguagliano le due espressioni dell’ordinata.|The perpendicular has slope equal to the negative reciprocal of the given slope. Its equation uses the given point. The foot lies on both lines, so we equate the two expressions for the vertical coordinate.|La perpendicular tiene como pendiente el opuesto del recíproco de la pendiente dada. Se escribe su ecuación usando el punto dado. El pie pertenece a las dos rectas y por tanto se igualan las dos expresiones de la ordenada.')
  gruppo(dist)
  sei(1,(a,b)=>[T`P=(${a},-${b}),\quad 3x+4y+${a}=0`,q(4*Math.abs(a-b),5)])
  gruppo('Determinare il punto di intersezione delle rette.|Find the intersection of the lines.|Hallar el punto de intersección de las rectas.')
  sei(2,(a,b)=>[T`x+y=${a},\quad x-y=${b}`,punto(q(a+b,2),q(a-b,2))])
  gruppo(T`Determinare $k$ affinché la retta disti $d$ dall’origine.|Find all $k$ for which the line is at distance $d$ from the origin.|Hallar los valores de $k$ para que la distancia de la recta al origen sea $d$.`)
  sei(2,(a,b)=>[T`${3*a}x-${4*a}y+k=0,\qquad d=${b}`,T`k=\pm ${5*a*b}`])
  gruppo(T`Trovare la proiezione ortogonale di $P$ su $r$.|Find the orthogonal projection of $P$ onto $r$.|Hallar la proyección ortogonal de $P$ sobre $r$.`)
  sei(3,(a,b)=>[T`P=(${a},${b}),\quad r:\ x+2y=0`,punto(q(4*a-2*b,5),q(b-2*a,5))])


  parte('parabole','Parabole e rette tangenti|Parabolas and tangent lines|Parábolas y rectas tangentes',['parabola','vertice-della-parabola','parabola-asse-orizzontale'])
  guida(vertice,[T`x=2y^2+12y+11`,T`x=2(y^2+6y+9)-18+11`,T`x=2(y+3)^2-7`,T`V=(-7,-3),\quad y=-3`],
    'La variabile al quadrato è l’ordinata, quindi l’asse è orizzontale. Il quadrato si annulla per $y=-3$. In quel punto l’ascissa assume il valore minimo e si ottiene il vertice.|The squared variable is the vertical coordinate, so the axis is horizontal. The square vanishes at $y=-3$. There the horizontal coordinate is minimal, giving the vertex.|La variable elevada al cuadrado es la ordenada, por lo que el eje es horizontal. El cuadrado se anula en $y=-3$. En ese punto la abscisa es mínima y se obtiene el vértice.')
  guida(tangenti,[T`y=x^2+3,\quad y=6x+k`,T`x^2-6x+3-k=0`,T`(x-3)^2=6+k`,T`6+k=0\iff k=-6`,T`T=(3,12)`],
    'Per avere tangenza l’equazione delle intersezioni deve ammettere una sola radice doppia. Nella forma con il quadrato isolato ciò accade quando il secondo membro è nullo. Si sostituisce poi l’ascissa nella parabola per trovare il punto di contatto.|Tangency means that the intersection equation has a double root. With the square isolated, this occurs when the right-hand side vanishes. Substituting the horizontal coordinate into the parabola gives the point of contact.|Para que haya tangencia, la ecuación de las intersecciones debe tener una raíz doble. Con el cuadrado aislado esto sucede cuando se anula el segundo miembro. Al sustituir la abscisa en la parábola se obtiene el punto de contacto.')
  gruppo(vertice)
  sei(1,(a,b)=>[T`y=-${a}(x+${b})^2+${a}`,T`V=(-${b},${a}),\quad x=-${b}`])
  sei(2,(a,b)=>[T`x=y^2-${2*a}y+${a*a+b}`,T`V=(${b},${a}),\quad y=${a}`])
  gruppo(T`Trovare la parabola con asse verticale, vertice $V$ e passante per $P$.|Find the parabola with vertical axis and vertex $V$ passing through $P$.|Hallar la parábola de eje vertical y vértice $V$ que pasa por $P$.`)
  sei(2,(a,b)=>[T`V=(${a},-${b}),\quad P=(${a+2},${3*b})`,T`y=${b}(x-${a})^2-${b}`])
  gruppo(tangenti)
  sei(3,(a,b)=>[T`y=x^2-${a},\qquad y=${2*b}x+k`,T`k=${-a-b*b}`])

  parte('circonferenze','Circonferenze, corde e tangenti|Circles, chords and tangents|Circunferencias, cuerdas y tangentes',['circonferenza','completamento-dei-quadrati','retta-e-circonferenza'])
  guida(circolo,[T`x^2+y^2+8x-6y+9=0`,T`(x+4)^2-16+(y-3)^2-9+9=0`,T`(x+4)^2+(y-3)^2=16`,T`C=(-4,3),\quad r=4`],
    'Si completano separatamente i quadrati nelle due variabili. Le coordinate del centro annullano i due quadrati. La radice positiva del secondo membro dà il raggio.|Complete the squares separately in the two variables. The coordinates of the centre make the two squares vanish. The positive square root of the right-hand side gives the radius.|Se completan los cuadrados por separado en las dos variables. Las coordenadas del centro anulan los dos cuadrados. La raíz positiva del segundo miembro da el radio.')
  guida('Determinare la lunghezza della corda individuata dalla retta indicata.|Find the length of the chord cut out by the given line.|Hallar la longitud de la cuerda determinada por la recta dada.',
    [T`x^2+y^2=25,\quad 3x+4y=15`,T`r=5,\quad d=\frac{15}{\sqrt{9+16}}=3`,T`\left(\frac{AB}2\right)^2=5^2-3^2=16`,T`AB=2\cdot4=8`],
    'La perpendicolare dal centro divide la corda in due segmenti uguali. Il raggio è l’ipotenusa del triangolo rettangolo formato con la distanza dalla retta e la semicorda. Si applica quindi il teorema di Pitagora.|The perpendicular from the centre bisects the chord. The radius is the hypotenuse of the right triangle whose legs are the distance to the line and half the chord. We can therefore apply the Pythagorean theorem.|La perpendicular desde el centro divide la cuerda en dos segmentos iguales. El radio es la hipotenusa del triángulo rectángulo cuyos catetos son la distancia a la recta y la mitad de la cuerda. Se aplica así el teorema de Pitágoras.')
  gruppo(circolo)
  sei(1,(a,b)=>[T`(x+${a})^2+(y-${b})^2=${a*a+b*b}`,T`C=(-${a},${b}),\quad r=${sq(a*a+b*b)}`])
  sei(2,(a,b)=>[T`x^2+y^2-${2*a}x+${2*b}y${segno(-2*a*b)}=0`,T`C=(${a},-${b}),\quad r=${a+b}`])
  gruppo('Calcolare la lunghezza della corda intercettata dalla retta.|Find the length of the chord cut out by the line.|Calcular la longitud de la cuerda determinada por la recta.')
  sei(2,(a,b)=>[T`x^2+y^2=${a*a+b*b},\quad x=${a}`,2*b])
  gruppo(tangenti)
  sei(3,(a,b)=>[T`(x-${a})^2+y^2=${b*b},\quad 3x+4y=k`,T`k=${3*a}\pm ${5*b}`])

  parte('ellissi','Ellissi, semiassi e fuochi|Ellipses, semi-axes and foci|Elipses, semiejes y focos',['ellisse','ridurre-e-disegnare'])
  guida(fuochi,[T`\frac{x^2}{15}+\frac{y^2}{64}=1`,T`a^2=15,\quad b^2=64>15`,T`c^2=64-15=49`,T`F_{1,2}=(0,\pm7)`],
    'Il denominatore maggiore è quello del termine in $y$, quindi i fuochi stanno sull’asse verticale. La differenza fra i quadrati dei semiassi dà il quadrato della distanza di ciascun fuoco dal centro.|The larger denominator belongs to the term in $y$, so the foci lie on the vertical axis. The difference of the squared semi-axis lengths gives the squared distance from each focus to the centre.|El denominador mayor corresponde al término en $y$, por lo que los focos se sitúan en el eje vertical. La diferencia de los cuadrados de los semiejes da el cuadrado de la distancia de cada foco al centro.')
  guida('Trovare l’ellisse dati i fuochi e la somma delle distanze di ogni suo punto dai fuochi.|Find the ellipse given its foci and the sum of the distances from each point to the foci.|Hallar la elipse dados sus focos y la suma de las distancias desde cada punto a los focos.',
    [T`F_{1,2}=(\pm3,0),\quad PF_1+PF_2=14`,T`c=3,\quad 2a=14\Rightarrow a=7`,T`b^2=a^2-c^2=49-9=40`,T`\frac{x^2}{49}+\frac{y^2}{40}=1`],
    'Il segmento focale è orizzontale e ha punto medio nell’origine. La somma costante delle distanze coincide con la lunghezza dell’asse maggiore. Dalla distanza focale si ricava quindi il semiasse minore.|The focal segment is horizontal and its midpoint is the origin. The constant sum of distances equals the major axis length. The distance from the centre to a focus then gives the semi-minor axis.|El segmento focal es horizontal y tiene su punto medio en el origen. La suma constante de las distancias coincide con la longitud del eje mayor. La distancia del centro a cada foco permite obtener el semieje menor.')
  const ell=(a,b)=>T`\frac{x^2}{${a}}+\frac{y^2}{${b}}=1`
  gruppo(T`Determinare i semiassi nelle direzioni $x$ e $y$, in quest’ordine.|Find the semi-axis lengths in the $x$ and $y$ directions, in that order.|Determinar los semiejes en las direcciones $x$ e $y$, en ese orden.`)
  sei(1,(a,b)=>[T`${b*b}x^2+${a*a}y^2=${a*a*b*b}`,punto(a,b)])
  gruppo(fuochi)
  sei(2,(a,b,i)=>[i%2?ell(a*a,a*a+b*b):ell(a*a+b*b,b*b),i%2?T`(0,\pm${b})`:T`(\pm${a},0)`])
  gruppo(T`Determinare l’ellisse dati i fuochi e la lunghezza $L$ dell’asse maggiore.|Find the ellipse given its foci and major axis length $L$.|Hallar la elipse dados los focos y la longitud $L$ del eje mayor.`)
  sei(2,(a,b)=>[T`F_{1,2}=(0,\pm${b}),\quad L=${2*(a+b)}`,ell(a*a+2*a*b,(a+b)**2)])
  gruppo(tangenti)
  sei(3,(a,b)=>[T`${ell(a*a,(b+8)**2)},\quad y=x+k`,T`k=\pm${sq(a*a+(b+8)**2)}`])


  parte('iperboli','Iperboli e asintoti|Hyperbolas and asymptotes|Hipérbolas y asíntotas',['iperbole','iperbole-equilatera'])
  guida('Trovare i vertici, i fuochi e le rette asintotiche.|Find the vertices, foci and asymptotes.|Hallar los vértices, los focos y las asíntotas.',
    [T`\frac{y^2}{25}-\frac{x^2}{144}=1`,T`V_{1,2}=(0,\pm5)`,T`c^2=25+144=169\Rightarrow F_{1,2}=(0,\pm13)`,T`\frac{y^2}{25}-\frac{x^2}{144}=0\iff y=\pm\frac5{12}x`],
    'Il segno positivo del termine in $y$ individua l’asse dei fuochi. Il quadrato della distanza focale dal centro è la somma dei denominatori. Annullando la parte di secondo grado si trovano le due rette asintotiche.|The positive sign of the term in $y$ identifies the focal axis. The sum of the denominators gives the squared distance from a focus to the centre. Setting the quadratic part equal to zero gives the two asymptotes.|El signo positivo del término en $y$ identifica el eje focal. La suma de los denominadores da el cuadrado de la distancia de un foco al centro. Al igualar a cero la parte cuadrática se obtienen las dos asíntotas.')
  guida('Determinare le intersezioni fra la retta e l’iperbole.|Find the intersections of the line and the hyperbola.|Determinar las intersecciones entre la recta y la hipérbola.',
    [T`xy=12,\quad y=x+1`,T`x(x+1)=12`,T`(x+4)(x-3)=0`,T`x=-4\ \lor\ x=3`,T`A=(-4,-3),\quad B=(3,4)`],
    'La retta assegna una sola ordinata per ogni ascissa. Si sostituisce la sua espressione nel prodotto delle coordinate. Ciascuna radice dell’equazione quadratica determina così un punto comune.|The line gives one vertical coordinate for each horizontal coordinate. Substituting it into the product of the coordinates gives a quadratic equation. Each root determines one intersection.|La recta asigna una sola ordenada a cada abscisa. Se sustituye su expresión en el producto de las coordenadas. Cada raíz de la ecuación cuadrática determina así un punto común.')
  const ip=(a,b)=>T`\frac{x^2}{${a}}-\frac{y^2}{${b}}=1`
  gruppo('Determinare gli asintoti.|Find the asymptotes.|Determinar las asíntotas.')
  sei(1,(a,b)=>[ip((a+5)**2,b*b),T`y=\pm ${q(b,a+5)==='1'?'':q(b,a+5)}x`])
  gruppo(fuochi)
  sei(2,(a,b)=>[T`\frac{y^2}{${a*a}}-\frac{x^2}{${b*b}}=1`,T`(0,\pm${sq(a*a+b*b)})`])
  gruppo(T`Trovare l’iperbole con centro nell’origine e assi cartesiani di simmetria dati i vertici e gli asintoti.|Find the hyperbola centred at the origin with the coordinate axes as symmetry axes, given its vertices and asymptotes.|Hallar la hipérbola con centro en el origen y ejes coordenados de simetría dados los vértices y las asíntotas.`)
  sei(2,(a,b)=>[T`V_{1,2}=(\pm${a},0),\quad y=\pm ${b}x`,ip(a*a,(a*b)**2)])
  gruppo('Determinare tutti i punti comuni tra la retta e l’iperbole.|Find all intersections of the line and the hyperbola.|Determinar todos los puntos comunes de la recta y la hipérbola.')
  sei(3,(a,b)=>[T`xy=${a*b},\quad y=x${segno(b-a)}`,T`(-${b},-${a}),\quad (${a},${b})`])

  parte('coniche','Riduzione e classificazione delle coniche|Standard forms and classification of conics|Reducción y clasificación de cónicas',['riconoscere-una-conica','ridurre-e-disegnare','completamento-dei-quadrati'])
  guida(conica,[T`9x^2+4y^2+36x-8y+4=0`,T`9(x+2)^2-36+4(y-1)^2-4+4=0`,T`9(x+2)^2+4(y-1)^2=36`,T`\frac{(x+2)^2}{4}+\frac{(y-1)^2}{9}=1`,T`C=(-2,1)`],
    'Prima di completare ciascun quadrato si raccoglie il coefficiente del termine quadratico. Si divide poi per trentasei per ottenere il secondo membro unitario. I denominatori sono entrambi positivi, quindi la conica è un’ellisse.|Factor out each quadratic coefficient before completing its square. Dividing by thirty-six gives a right-hand side of one. Both denominators are positive, so the conic is an ellipse.|Antes de completar cada cuadrado se extrae el coeficiente del término cuadrático. Se divide luego por treinta y seis para obtener uno en el segundo miembro. Los dos denominadores son positivos y la cónica es una elipse.')
  guida(T`Per quali valori reali di $k$ l’equazione rappresenta una circonferenza di raggio positivo?|For which real values of $k$ does the equation represent a circle of positive radius?|¿Para qué valores reales de $k$ representa la ecuación una circunferencia de radio positivo?`,
    [T`x^2+y^2-6x+10y+k=0`,T`(x-3)^2+(y+5)^2=34-k`,T`r^2>0\iff34-k>0`,T`k<34`],
    'I quadrati completati annullano il primo membro nel centro. Per avere una circonferenza di raggio positivo occorre che il secondo membro sia positivo. L’uguaglianza corrisponde al solo centro.|The completed squares vanish at the centre. A circle of positive radius requires a positive right-hand side. Equality gives just the centre.|Los cuadrados completados se anulan en el centro. Para tener una circunferencia de radio positivo el segundo miembro debe ser positivo. La igualdad da únicamente el centro.')
  gruppo(T`Individuare il vertice della parabola dopo aver isolato la variabile di primo grado.|Find the vertex of the parabola after isolating the variable that occurs linearly.|Hallar el vértice de la parábola tras despejar la variable de primer grado.`)
  sei(1,(a,b)=>[T`y^2+${2*a}y-x+${a*a+b}=0`,punto(b,-a)])
  gruppo(conica)
  sei(2,(a,b)=>[T`4x^2+y^2-${8*a}x+${2*b}y${segno(4*a*a+b*b-16)}=0`,T`\begin{gathered}\frac{(x-${a})^2}4+\frac{(y+${b})^2}{16}=1\\ C=(${a},-${b})\end{gathered}`])
  sei(2,(a,b)=>[T`x^2-9y^2+${2*a}x+${18*b}y${segno(a*a-9*b*b-36)}=0`,T`\begin{gathered}\frac{(x+${a})^2}{36}-\frac{(y-${b})^2}4=1\\ C=(-${a},${b})\end{gathered}`])
  gruppo(T`Per quali $k$ reali l’equazione rappresenta un’ellisse non degenere?|For which real $k$ does the equation represent a nondegenerate ellipse?|¿Para qué valores reales de $k$ representa la ecuación una elipse no degenerada?`)
  sei(3,(a,b)=>[T`${a}x^2+y^2-${2*a*b}x+${2*a}y+k=0`,T`k<${a*b*b+a*a}`])
}
