import {laboratorio} from '../../laboratorio.mjs'
import {geometria} from '../../figure-scuola.mjs'
const t=String.raw
export default b=>{
 const {parte,serie:z,frazione:f,righe:r,segno:sg}=laboratorio(b)
 const {figura}=geometria(b)
 parte('dominio','Valori, dominio e immagine|Values, domain and range|Valores, dominio e imagen|Funktionswerte, Definitions- und Wertebereich',['dominio-e-grafico'])
 z(1,'Applica la funzione a tratti all’ingresso $u$.|Evaluate the piecewise function at $u$.|Evalúa la función a trozos en $u$.|Berechne den Wert der abschnittsweise definierten Funktion an der Stelle $u$.',i=>{
  const a=3+i,u=a+[0,-2,3][i%3],d=2+i%4
  return [t`f(x)=\begin{cases}${d}x& x<${a}\\x+${d}& x\ge ${a}\end{cases},\quad u=${u}`,t`f(${u})=${u<a?d*u:u+d}`,t`${u}\ge ${a}`,t`f(${u})=${u}+${d}`]
 },'Confronta l’ingresso con la soglia prima di sostituirlo. Il secondo ramo comprende anche la soglia.|Compare the input with the threshold before substituting. The second branch also includes the threshold.|Compara la entrada con el umbral antes de sustituir. El segundo tramo incluye también el umbral.|Vergleiche vor dem Einsetzen den Eingabewert mit der Grenze. Der zweite Zweig schließt die Grenze ein.')
 z(2,'Trova il dominio reale della funzione.|Find the real domain of the function.|Halla el dominio real de la función.|Bestimme den reellen Definitionsbereich der Funktion.',i=>{
  const a=2+i,d=a+4+i%3
  return [t`f(x)=\frac{\sqrt{x-${a}}}{\sqrt{${d}-x}}`,t`D_f=[${a},${d})`]
 })
 z(3,'Trova l’immagine esatta della funzione sull’intervallo indicato.|Find the exact range of the function on the stated interval.|Halla la imagen exacta de la función en el intervalo indicado.|Bestimme den genauen Wertebereich der Funktion auf dem angegebenen Intervall.',i=>{
  const a=3+i,d=4+i%3,c=5+i
  return [t`f(x)=${c}-(x-${a})^2,\quad ${a-2}\le x<${a+d}`,t`\operatorname{Im}(f)=(${c-d*d},${c}]`,t`-2\le x-${a}<${d}`,t`0\le(x-${a})^2<${d*d}`]
 },'Il vertice cade nel dominio e fornisce il massimo. L’estremo destro escluso è più lontano dal vertice di quello sinistro. Il valore limite inferiore non viene quindi raggiunto.|The vertex belongs to the domain and gives the maximum. The excluded right endpoint lies farther from the vertex than the left one. The lower bound is therefore never attained.|El vértice pertenece al dominio y da el máximo. El extremo derecho excluido está más lejos del vértice que el izquierdo. Por eso no se alcanza la cota inferior.|Der Scheitel liegt im Definitionsbereich und liefert das Maximum. Der ausgeschlossene rechte Rand liegt weiter vom Scheitel entfernt als der linke. Die untere Grenze wird daher nicht erreicht.',
 figura('Estremi del tratto di parabola|Endpoints of the parabolic arc|Extremos del arco de parábola|Endpunkte des Parabelbogens',Array.from({length:31},(_,j)=>[j/5,4-(j/5-2)**2/4].join(',')).join(' '),'0,3.55,A;2,4.5,V;6.4,0,B',{punti:'0,3,,pieno;2,4,,pieno',nodi:'B,6,0',cerniere:'B',nomi:0}))

 parte('inversa','Composizione e inversione|Composition and inversion|Composición e inversión|Verkettung und Umkehrung',['composizione-e-inversa'])
 z(1,t`Calcola $(g\circ f)(u)$.|Evaluate $(g\circ f)(u)$.|Calcula $(g\circ f)(u)$.|Berechne $(g\circ f)(u)$.`,i=>{
  const a=4+i,d=3+i%3,u=2+i%4
  return [t`f(x)=${a}-${d}x,\quad g(x)=x^2+2,\quad u=${u}`,t`(g\circ f)(${u})=${(a-d*u)**2+2}`,t`f(${u})=${a}-${d}\cdot ${u}=${a-d*u}`,t`g(${a-d*u})=(${a-d*u})^2+2`]
 },'La funzione a destra del simbolo di composizione agisce per prima. Il suo intero risultato diventa l’argomento della seconda.|The function to the right of the composition symbol acts first. Its entire output becomes the argument of the second function.|La función situada a la derecha del símbolo de composición actúa primero. Su resultado completo pasa a ser el argumento de la segunda.|Die Funktion rechts vom Verkettungszeichen wird zuerst angewendet. Ihr gesamtes Ergebnis wird zum Argument der zweiten Funktion.')
 z(2,'Determina l’inversa e il suo dominio.|Find the inverse function and its domain.|Halla la función inversa y su dominio.|Bestimme die Umkehrfunktion und ihren Definitionsbereich.',i=>{
  const a=3+i,d=5+i%3
  return [t`f(x)=${d}+(x-${a})^2,\quad x\le ${a}`,t`f^{-1}(y)=${a}-\sqrt{y-${d}},\quad y\ge ${d}`]
 })
 z(3,t`Trova il dominio reale di $g\circ f$.|Find the real domain of $g\circ f$.|Halla el dominio real de $g\circ f$.|Bestimme den reellen Definitionsbereich von $g\circ f$.`,i=>{
  const a=3+i,d=a+3+i%4
  return [t`f(x)=\sqrt{x+${a}},\quad g(t)=\frac1{t-${d}}`,t`[-${a},${d*d-a})\cup(${d*d-a},+\infty)`,t`x+${a}\ge0,\quad\sqrt{x+${a}}\ne ${d}`,t`x\ge-${a},\quad x\ne ${d*d}-${a}`]
 },'La radice deve esistere e il suo valore deve evitare il polo della seconda funzione. Il polo è positivo, quindi l’equazione che lo individua si può elevare al quadrato senza introdurre radici spurie.|The square root must exist and its value must avoid the pole of the outer function. The pole is positive, so squaring the equation locating it introduces no spurious roots.|La raíz debe existir y su valor debe evitar el polo de la función exterior. Como el polo es positivo, elevar al cuadrado la ecuación que lo localiza no introduce raíces extrañas.|Die Wurzel muss existieren und ihr Wert darf nicht die Polstelle der äußeren Funktion sein. Die Polstelle ist positiv. Beim Quadrieren der zugehörigen Gleichung entstehen daher keine Scheinlösungen.')

 parte('trasformazioni','Potenze e trasformazioni dei grafici|Powers and graph transformations|Potencias y transformaciones de gráficas|Potenzen und Graphentransformationen',['potenze-e-valore-assoluto'])
 z(1,'Da un punto del grafico di $f$ ricava il punto corrispondente sul grafico di $g$.|Given a point on the graph of $f$, find the corresponding point on the graph of $g$.|Dado un punto de la gráfica de $f$, halla el punto correspondiente de la gráfica de $g$.|Bestimme zu einem Punkt auf dem Graphen von $f$ den entsprechenden Punkt auf dem Graphen von $g$.',i=>{
  const a=2+i,c=3+i%4,d=4+i%3
  return [t`f(${a})=${c},\quad g(x)=${d}-2f(x+3)`,t`(${a-3},${d-2*c})`,t`x+3=${a}\Rightarrow x=${a-3}`,t`g(${a-3})=${d}-2\cdot ${c}`]
 },'Uguaglia l’argomento interno all’ascissa nota. L’ordinata si ottiene moltiplicando il valore noto per meno due e aggiungendo la costante.|Set the inner argument equal to the known horizontal coordinate. Multiply the given function value by negative two and add the constant to find the new vertical coordinate.|Iguala el argumento interior a la abscisa conocida. Para hallar la ordenada multiplica el valor dado por menos dos y suma la constante.|Setze das innere Argument gleich der bekannten Abszisse. Multipliziere den gegebenen Funktionswert mit minus zwei und addiere die Konstante für die neue Ordinate.')
 z(2,'Indica il vertice e gli zeri del grafico.|Give the vertex and zeros of the graph.|Indica el vértice y los ceros de la gráfica.|Gib den Scheitelpunkt und die Nullstellen des Graphen an.',i=>{
  const a=3+i,d=2+i%3,c=5+i
  return [t`f(x)=${c}-${d}|x-${a}|`,r(t`V=(${a},${c})`,t`x_1=${f(a*d-c,d)},\quad x_2=${f(a*d+c,d)}`)]
 })
 z(3,'Indica il centro di simmetria e determina gli intervalli in cui la funzione è positiva.|Give the centre of symmetry and find the intervals on which the function is positive.|Indica el centro de simetría y determina los intervalos en que la función es positiva.|Gib das Symmetriezentrum an und bestimme die Intervalle, in denen die Funktion positiv ist.',i=>{
  const a=2+i,d=3+i%4
  return [t`f(x)=${d}-(x-${a})^{-1}`,r(t`C=(${a},${d})`,t`(-\infty,${a})\cup(${f(d*a+1,d)},+\infty)`),t`f(x)=\frac{${d}x-${a*d+1}}{x-${a}},\quad x\ne ${a}`,t`f(x)=0\iff x=\frac{${a*d+1}}{${d}}`]
 },'Trasla il grafico della funzione reciproca riflessa. Il centro è il punto di incontro degli asintoti. Per avere segno positivo, numeratore e denominatore devono essere entrambi positivi oppure entrambi negativi.|Translate the reflected reciprocal graph. The centre is where the asymptotes meet. The numerator and denominator must be either both positive or both negative for the quotient to be positive.|Traslada la gráfica reflejada de la función recíproca. El centro es la intersección de las asíntotas. El cociente es positivo cuando numerador y denominador son ambos positivos o ambos negativos.|Verschiebe den gespiegelten Graphen der Kehrwertfunktion. Das Zentrum ist der Schnittpunkt der Asymptoten. Für einen positiven Quotienten müssen Zähler und Nenner entweder beide positiv oder beide negativ sein.')

 parte('logaritmi','Esponenziali e logaritmi|Exponentials and logarithms|Exponenciales y logaritmos|Exponentialfunktionen und Logarithmen',['esponenziali-e-logaritmi'])
 z(1,'Trova lo zero della funzione logaritmica.|Find the zero of the logarithmic function.|Halla el cero de la función logarítmica.|Bestimme die Nullstelle der Logarithmusfunktion.',i=>{
  const a=2+i%3,d=3+i,k=2+i%2
  return [t`f(x)=\log_{${a}}(x+${d})-${k}`,t`x=${a**k-d}`,t`x>-${d},\quad \log_{${a}}(x+${d})=${k}`,t`x+${d}=${a}^{${k}}=${a**k}`]
 },'Per annullare la funzione isola il logaritmo e passa alla forma esponenziale. La potenza di una base positiva garantisce che l’argomento sia positivo.|To find the zero, isolate the logarithm and rewrite in exponential form. A power of a positive base ensures the argument is positive.|Para hallar el cero aísla el logaritmo y pasa a la forma exponencial. Una potencia de base positiva garantiza que el argumento sea positivo.|Isoliere für die Nullstelle den Logarithmus und schreibe die Gleichung in Exponentialform. Eine Potenz mit positiver Basis garantiert ein positives Argument.')
 z(2,'Risolvi la disequazione esponenziale.|Solve the exponential inequality.|Resuelve la inecuación exponencial.|Löse die Exponentialungleichung.',i=>{
  const a=2+i%3,k=2+i%4,d=6+2*i
  return [t`\left(\frac1{${a}}\right)^{2x-${d}}\ge ${a**k}`,t`x\le ${f(d-k,2)}`]
 })
 z(3,'Determina le soluzioni reali rispettando il dominio di entrambi i logaritmi.|Find the real solutions subject to the domains of both logarithms.|Determina las soluciones reales respetando el dominio de ambos logaritmos.|Bestimme die reellen Lösungen unter Beachtung beider Logarithmusbereiche.',i=>{
  const a=3+i,d=2+i%3,c=d*(d+2)
  return [t`\log_2(x-${a})+\log_2(x-${a-2})=\log_2 ${c}`,t`x=${a+d}`,t`u=x-${a}>0,\quad u(u+2)=${c}`,t`(u-${d})(u+${d+2})=0\Rightarrow u=${d}`]
 },'Gli argomenti devono essere entrambi positivi. Sommare i logaritmi equivale a prendere il logaritmo del prodotto. Delle due radici del trinomio solo quella positiva è ammessa per $u$.|Both arguments must be positive. Adding the logarithms gives the logarithm of the product. Of the two quadratic roots, only the positive one is admissible for $u$.|Ambos argumentos deben ser positivos. La suma de los logaritmos es el logaritmo del producto. Solo la raíz positiva del trinomio es admisible para $u$.|Beide Argumente müssen positiv sein. Die Summe der Logarithmen ist der Logarithmus des Produkts. Von den beiden Lösungen der quadratischen Gleichung ist nur die positive für $u$ zulässig.')

 parte('piana','Settori, similitudine e trapezi|Sectors, similarity and trapezoids|Sectores, semejanza y trapecios|Kreissektoren, Ähnlichkeit und Trapeze',['geometria-piana'])
 z(1,t`Calcola l’area esatta del settore circolare di raggio $r$ e angolo al centro $\alpha$. Le lunghezze sono in centimetri.|Find the exact area of a circular sector of radius $r$ and central angle $\alpha$. Lengths are in centimetres.|Calcula el área exacta del sector circular de radio $r$ y ángulo central $\alpha$. Las longitudes están en centímetros.|Berechne den genauen Flächeninhalt des Kreissektors mit Radius $r$ und Mittelpunktswinkel $\alpha$. Längen sind in Zentimetern angegeben.`,i=>{
  const a=4+i,d=[45,120,60,90,150,30,72,135,75][i]
  return [t`r=${a},\quad\alpha=${d}^\circ`,t`A=${f(a*a*d,360)}\pi\,\mathrm{cm}^2`,t`\frac{A}{\pi r^2}=\frac{\alpha}{360^\circ}`,t`A=\frac{${d}}{360}\cdot ${a*a}\pi`]
 },'Il settore occupa la stessa frazione del disco che il suo angolo occupa del giro completo. Conserva il fattore pi greco nel risultato.|The sector occupies the same fraction of the disc as its angle does of a full turn. Keep the factor pi in the result.|El sector ocupa la misma fracción del disco que su ángulo de una vuelta completa. Conserva el factor pi en el resultado.|Der Flächenanteil des Sektors am Kreis entspricht dem Anteil seines Winkels am Vollwinkel. Behalte den Faktor Pi im Ergebnis bei.')
 z(2,t`Nel triangolo $ABC$ il segmento $DE$ è parallelo a $BC$. Trova la frazione di area occupata dal trapezio $DBCE$ rispetto al triangolo intero.|In triangle $ABC$ segment $DE$ is parallel to $BC$. Find the fraction of the full triangle’s area occupied by trapezoid $DBCE$.|En el triángulo $ABC$ el segmento $DE$ es paralelo a $BC$. Halla la fracción del área total que ocupa el trapecio $DBCE$.|Im Dreieck $ABC$ ist die Strecke $DE$ parallel zu $BC$. Welchen Anteil an der gesamten Dreiecksfläche hat das Trapez $DBCE$?`,i=>{
  const a=2+i,d=3+i%3
  return [t`AD:DB=${a}:${d}`,f((a+d)**2-a*a,(a+d)**2)]
 },undefined,figura('Taglio parallelo alla base|Cut parallel to the base|Corte paralelo a la base|Schnitt parallel zur Grundseite','0,0 3,5 8,0 0,0;1.8,3 5,3','3,5.55,A;-0.4,-0.4,B;8.4,-0.4,C;1.3,3.2,D;5.5,3.2,E'))
 z(3,'Un trapezio isoscele ha basi $B,b$ e lati obliqui di lunghezza $l$ in centimetri. Calcola il rapporto tra area e perimetro.|An isosceles trapezoid has bases $B,b$ and legs of length $l$ in centimetres. Find its area divided by its perimeter.|Un trapecio isósceles tiene bases $B,b$ y lados oblicuos de longitud $l$ en centímetros. Calcula la razón entre área y perímetro.|Ein gleichschenkliges Trapez hat die Grundseiten $B,b$ und die Schenkellänge $l$ in Zentimetern. Bestimme das Verhältnis von Fläche zu Umfang.',i=>{
  const k=1+i%3,d=4+i,a=d+6*k,l=5*k,h=4*k
  return [t`B=${a},\quad b=${d},\quad l=${l}`,t`\frac AP=${f((a+d)*h,2*(a+d+2*l))}\,\mathrm{cm}`,t`s=\frac{${a}-${d}}2=${3*k},\quad h=\sqrt{${l}^2-${3*k}^2}=${h}`,t`A=\frac{${a+d}\cdot ${h}}2,\quad P=${a+d}+2\cdot ${l}`]
 },'Le due altezze ritagliano due triangoli rettangoli congruenti. La proiezione orizzontale di ciascun lato obliquo è metà della differenza delle basi. Il rapporto tra area e perimetro ha le dimensioni di una lunghezza.|The two altitudes cut off congruent right triangles. Each leg projects horizontally over half the difference of the bases. Area divided by perimeter has units of length.|Las dos alturas delimitan dos triángulos rectángulos congruentes. La proyección horizontal de cada lado oblicuo es la mitad de la diferencia de las bases. La razón entre área y perímetro tiene unidades de longitud.|Die beiden Höhen trennen zwei kongruente rechtwinklige Dreiecke ab. Die waagerechte Projektion jedes Schenkels ist die halbe Differenz der Grundseiten. Fläche durch Umfang ergibt eine Länge.',
 figura('Proiezioni dei lati obliqui|Projections of the legs|Proyecciones de los lados oblicuos|Projektionen der Schenkel','0,0 3,4 7,4 10,0 0,0','5,-0.65,B;5,4.55,b;1,2.2,l;1.65,0.5,s;3.5,1.8,h',{tratteggi:'3,0 3,4;7,0 7,4'}))

 parte('rette','Distanze e rette nel piano|Distances and lines in the plane|Distancias y rectas en el plano|Abstände und Geraden in der Ebene',['rette-e-distanze'])
 z(1,'Trova lunghezza e punto medio del segmento.|Find the length and midpoint of the segment.|Halla la longitud y el punto medio del segmento.|Bestimme Länge und Mittelpunkt der Strecke.',i=>{
  const a=-3-i,d=4+i%4,k=1+i%3,x=a+3*k,y=d-4*k
  return [t`A=(${a},${d}),\quad B=(${x},${y})`,t`AB=${5*k},\quad M=\left(${f(x+a,2)},${f(y+d,2)}\right)`,t`AB=\sqrt{${3*k}^2+(-${4*k})^2}`,t`M=\left(\frac{${a+x}}2,\frac{${d+y}}2\right)`]
 },'La lunghezza si calcola con le differenze delle coordinate. Per il punto medio si usano le medie aritmetiche delle due ascisse e delle due ordinate.|Use coordinate differences for the length. For the midpoint average the two horizontal coordinates and the two vertical coordinates separately.|Usa diferencias de coordenadas para la longitud. Para el punto medio calcula por separado las medias aritméticas de las dos abscisas y de las dos ordenadas.|Verwende für die Länge die Koordinatendifferenzen. Bilde für den Mittelpunkt die Mittelwerte der beiden Abszissen und der beiden Ordinaten getrennt.')
 z(2,'Scrivi l’equazione della retta passante per $P$ e perpendicolare alla retta data.|Write the equation of the line through $P$ perpendicular to the given line.|Escribe la ecuación de la recta que pasa por $P$ y es perpendicular a la recta dada.|Bestimme die Gleichung der Geraden durch $P$, die senkrecht zur gegebenen Geraden steht.',i=>{
  const a=2+i,d=3+i%4,c=2+i%3
  return [t`P=(${d},${c}),\quad ${a}x-3y=7`,t`3x+${a}y=${3*d+a*c}`]
 })
 z(3,t`La retta $y=kx+1$ passa per l’intersezione delle due rette indicate. Trova $k$.|The line $y=kx+1$ passes through the intersection of the two given lines. Find $k$.|La recta $y=kx+1$ pasa por la intersección de las dos rectas dadas. Halla $k$.|Die Gerade $y=kx+1$ verläuft durch den Schnittpunkt der beiden gegebenen Geraden. Bestimme $k$.`,i=>{
  const a=2+i,d=a+3+i%3
  return [t`2x+y=${2*a+d},\quad x-2y=${a-2*d}`,t`k=${f(d-1,a)}`,t`5x=2\cdot ${2*a+d}${sg(a-2*d)}=${5*a}`,t`x=${a},\quad y=${d},\quad ${d}=${a}k+1`]
 },'Elimina la seconda coordinata per trovare l’intersezione. L’ascissa è diversa da zero, quindi il passaggio per quel punto determina un’unica pendenza.|Eliminate the second coordinate to find the intersection. Its horizontal coordinate is nonzero, so passing through the point fixes a unique slope.|Elimina la segunda coordenada para hallar la intersección. La abscisa es distinta de cero, de modo que el paso por ese punto determina una única pendiente.|Eliminiere die zweite Koordinate, um den Schnittpunkt zu finden. Seine Abszisse ist von null verschieden. Damit legt der Punkt die Steigung eindeutig fest.')

 parte('coniche','Parabole, circonferenze e tangenza|Parabolas, circles and tangency|Parábolas, circunferencias y tangencia|Parabeln, Kreise und Berührung',['parabole-e-circonferenze'])
 z(1,'Individua il vertice e il valore minimo della parabola.|Find the vertex and minimum value of the parabola.|Halla el vértice y el valor mínimo de la parábola.|Bestimme den Scheitelpunkt und den Minimalwert der Parabel.',i=>{
  const a=2+i,d=3+i%3
  return [t`y=2x^2-${4*a}x+${2*a*a+d}`,t`V=(${a},${d}),\quad y_{\min}=${d}`,t`y=2(x^2-${2*a}x+${a*a})+${d}`,t`y=2(x-${a})^2+${d}`]
 },'Completa il quadrato dopo aver raccolto il coefficiente del termine quadratico. Il quadrato ha minimo zero e il suo coefficiente è positivo.|Factor out the leading coefficient and complete the square. The square has minimum zero and its coefficient is positive.|Saca factor común el coeficiente principal y completa el cuadrado. El mínimo del cuadrado es cero y su coeficiente es positivo.|Klammere den Leitkoeffizienten aus und ergänze zum Quadrat. Das Quadrat hat den kleinsten Wert null und sein Koeffizient ist positiv.')
 z(2,'Trova centro e raggio della circonferenza.|Find the centre and radius of the circle.|Halla el centro y el radio de la circunferencia.|Bestimme Mittelpunkt und Radius des Kreises.',i=>{
  const a=2+i,d=3+i%4,l=d+a+1
  return [t`x^2+y^2-${2*a}x+${2*d}y=${l*l-d*d-a*a}`,t`C=(${a},-${d}),\quad r=${l}`]
 })
 z(3,'Per quale $q$ la retta è tangente alla parabola? Trova anche il punto di contatto.|For which $q$ is the line tangent to the parabola? Also find the point of contact.|¿Para qué valor de $q$ es tangente la recta a la parábola? Halla también el punto de contacto.|Für welches $q$ berührt die Gerade die Parabel? Bestimme auch den Berührpunkt.',i=>{
  const a=2+i,d=3+i%3,c=2+i%2
  return [t`y=x^2-${2*c}x+${d},\quad y=${2*a}x+q`,t`q=${d-(a+c)**2},\quad T=(${a+c},${a*a-c*c+d})`,t`x^2-${2*(a+c)}x+${d}-q=0`,t`(x-${a+c})^2=q+${(a+c)**2-d}`,t`x_T=${a+c},\qquad y_T=${2*a}\cdot ${a+c}${sg(d-(a+c)**2)}`]
 },'Uguaglia le ordinate e completa il quadrato. Una sola intersezione reale richiede che il secondo membro sia zero. Sostituisci poi l’ascissa nella retta.|Equate the vertical coordinates and complete the square. A single real intersection requires the right side to be zero. Substitute the horizontal coordinate into the line.|Iguala las ordenadas y completa el cuadrado. Para tener una sola intersección real el segundo miembro debe ser cero. Sustituye la abscisa en la recta.|Setze die Ordinaten gleich und ergänze zum Quadrat. Für genau einen reellen Schnittpunkt muss die rechte Seite null sein. Setze dann die Abszisse in die Gerade ein.')

 parte('trigonometria','Angoli e triangoli rettangoli|Angles and right triangles|Ángulos y triángulos rectángulos|Winkel und rechtwinklige Dreiecke',['trigonometria'])
 z(1,'Converti l’angolo da gradi a radianti e indica il quadrante del lato finale.|Convert the angle from degrees to radians and state the quadrant of the terminal side.|Convierte el ángulo de grados a radianes e indica el cuadrante del lado final.|Rechne den Winkel von Grad in Bogenmaß um und gib den Quadranten des Endschenkels an.',i=>{
  const a=[30,135,225,330,120,210,315,60,240][i],q=['I','II','III','IV'][Math.floor(a/90)]
  return [t`\theta=${a}^\circ`,t`\theta=${f(a,180)}\pi,\quad \mathrm{${q}}`,t`\theta=\frac{${a}}{180}\pi`,t`180^\circ<${a}^\circ<270^\circ`]
 },'Un angolo piatto misura pi greco radianti. Per il quadrante confronta l’angolo con i multipli di un angolo retto a partire dal semiasse orizzontale positivo in senso antiorario.|A straight angle measures pi radians. Identify the quadrant by counting right angles anticlockwise from the positive horizontal axis.|Un ángulo llano mide pi radianes. Para identificar el cuadrante cuenta ángulos rectos en sentido antihorario desde el semieje horizontal positivo.|Ein gestreckter Winkel misst Pi im Bogenmaß. Bestimme den Quadranten, indem du rechte Winkel von der positiven waagerechten Halbachse aus gegen den Uhrzeigersinn zählst.')
 z(2,t`Calcola il valore esatto di $\cos(\arcsin u)$ usando il ramo principale.|Find the exact value of $\cos(\arcsin u)$ using the principal branch.|Calcula el valor exacto de $\cos(\arcsin u)$ usando la rama principal.|Berechne den genauen Wert von $\cos(\arcsin u)$ auf dem Hauptzweig.`,i=>{
  const a=i+2,d=a*a+1
  return [t`u=${f((i%2?-1:1)*(a*a-1),d)}`,f(2*a,d)]
 })
 z(3,t`Da due punti $A,B$ sul terreno orizzontale allineati con la base $C$ di una torre si osserva la cima $T$ con angoli di elevazione $\alpha,\beta$. Con $B$ tra $A$ e $C$, calcola l’altezza in metri.|From two points $A,B$ on level ground in line with a tower’s base $C$, the top $T$ is seen at elevation angles $\alpha,\beta$. With $B$ between $A$ and $C$, find the height in metres.|Desde dos puntos $A,B$ del terreno horizontal alineados con la base $C$ de una torre se ve la cima $T$ con ángulos de elevación $\alpha,\beta$. Con $B$ entre $A$ y $C$, halla la altura en metros.|Von zwei Punkten $A,B$ auf ebenem Boden in einer Linie mit dem Turmfuß $C$ sieht man die Spitze $T$ unter den Höhenwinkeln $\alpha,\beta$. Der Punkt $B$ liegt zwischen $A$ und $C$. Bestimme die Höhe in Metern.`,i=>{
  const d=10+2*i,u=3+i%3,v=1+i%2
  return [t`AB=${d}\,\mathrm m,\quad \tan\alpha=\frac1{${u}},\quad\tan\beta=${f(1,v)}`,t`CT=${f(d,u-v)}\,\mathrm m`,t`AC=${u}\cdot CT,\qquad BC=${v}\cdot CT`,t`AB=AC-BC=(${u}-${v})\cdot CT`]
 },'Nei due triangoli la tangente è il rapporto tra altezza e distanza orizzontale. Esprimi entrambe le distanze mediante l’altezza comune e sottraile.|In each triangle the tangent is the height divided by horizontal distance. Express both distances in terms of the common height and subtract them.|En los dos triángulos la tangente es la razón entre altura y distancia horizontal. Expresa ambas distancias mediante la altura común y réstalas.|In beiden Dreiecken ist der Tangens das Verhältnis von Höhe zu waagerechter Entfernung. Drücke beide Entfernungen durch die gemeinsame Höhe aus und bilde die Differenz.',
 figura('Due viste della torre|Two views of the tower|Dos vistas de la torre|Zwei Blickrichtungen zum Turm','0,0 9,0 9,4 0,0;5,0 9,4;8.6,0 8.6,0.4 9,0.4','0,-0.5,A;5,-0.5,B;9,-0.5,C;9.1,4.5,T;2.5,0.5,α;6.4,0.5,β',{punti:'0,0;5,0;9,0;9,4'}))
}
