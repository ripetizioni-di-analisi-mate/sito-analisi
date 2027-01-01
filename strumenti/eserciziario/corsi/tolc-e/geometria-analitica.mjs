import {laboratorio} from '../../laboratorio.mjs'
import {geometria} from '../../figure-scuola.mjs'
const t=String.raw

export default b=>{
 const {parte,serie:z,segno:s,frazione:f,righe:r}=laboratorio(b)
 const {figura}=geometria(b)
 const pt=(x,y)=>t`(${x};${y})`
 const curva=fn=>Array.from({length:101},(_,j)=>fn(j/100).map(v=>v.toFixed(4)).join(',')).join(' ')
 parte('coordinate','Distanze e punti medi sulla mappa|Map distances and midpoints|Distancias y puntos medios en un mapa|Abstände und Mittelpunkte auf der Karte',['coordinate-cartesiane','distanza-tra-due-punti','punto-medio'])
 z(1,'Due negozi occupano i punti $A,B$. Trova la posizione del deposito a metà del segmento che li unisce.|Two shops are at $A,B$. Locate the warehouse halfway along the segment joining them.|Dos tiendas están en $A,B$. Sitúa el almacén en el punto medio del segmento que las une.|Zwei Läden liegen in $A,B$. Bestimme die Lage des Lagers in der Mitte der Verbindungsstrecke.',i=>{
  const a=-3-i,c=2*i+6
  return [t`A${pt(a,5)},\quad B${pt(c,-3-i)}`,t`M${pt(f(a+c,2),f(2-i,2))}`,t`x_M=\frac{${a}+${c}}2,\quad y_M=\frac{5-${3+i}}2`]
 },'Calcola separatamente le medie delle ascisse e delle ordinate.|Average the horizontal and vertical coordinates separately.|Calcula por separado las medias de las abscisas y de las ordenadas.|Bilde für jede Koordinate getrennt den Mittelwert.')
 z(2,'La scala della mappa è di $250$ metri per unità su entrambi gli assi. Calcola la distanza in linea d’aria in chilometri.|Both map axes use $250$ metres per unit. Find the straight-line distance in kilometres.|En ambos ejes del mapa una unidad representa $250$ metros. Calcula la distancia en línea recta en kilómetros.|Auf beiden Kartenachsen entspricht eine Einheit $250$ Metern. Berechne die Luftlinie in Kilometern.',i=>{
  const k=i+2
  return [t`U${pt(1-k,-2*k)},\quad V${pt(1+7*k,13*k)}`,t`d=${f(17*k,4)}\,\mathrm{km}`]
 })
 z(3,'Il punto $M$ è il centro del segmento $AB$. Ricava la distanza di $B$ dall’asse verticale.|Point $M$ is the midpoint of $AB$. Find the distance from $B$ to the vertical axis.|El punto $M$ es el punto medio de $AB$. Halla la distancia de $B$ al eje vertical.|Der Punkt $M$ halbiert die Strecke $AB$. Bestimme den Abstand von $B$ zur senkrechten Achse.',i=>{
  const a=i+4,c=-3-i
  return [t`A${pt(a,i)},\quad M${pt(c,4)}`,t`d=${a-2*c}`,t`2x_M=x_A+x_B`,t`x_B=2(${c})-${a}=${2*c-a}`,t`d=\lvert x_B\rvert`]
 },'Basta l’ascissa mancante. Il valore assoluto rende positiva la distanza a sinistra dell’asse.|Only the missing horizontal coordinate matters. Its absolute value gives a positive distance to the left of the axis.|Solo hace falta la abscisa desconocida. Su valor absoluto da una distancia positiva a la izquierda del eje.|Nur die fehlende erste Koordinate zählt. Ihr Betrag liefert links der Achse einen positiven Abstand.')

 parte('rette','Pendenza e intercetta|Slope and intercept|Pendiente y ordenada en el origen|Steigung und Achsenabschnitt',['equazione-esplicita','appartenenza','coefficiente-angolare','equazione-implicita','retta-per-due-punti'])
 z(1,'Trova la pendenza della retta in forma implicita.|Find the slope of the line given in implicit form.|Halla la pendiente de la recta en forma implícita.|Bestimme die Steigung der implizit gegebenen Geraden.',i=>{
  const a=3+i,d=8+i
  return [t`${a}x+${d}y=${3*d}`,t`m=${f(-a,d)}`,t`${d}y=-${a}x+${3*d}`,t`y=${f(-a,d)}x+3`]
 },'Isola l’ordinata dividendo tutti i termini per il suo coefficiente. Leggi la pendenza davanti all’ascissa.|Isolate the vertical coordinate by dividing every term by its coefficient. Read the slope from the horizontal variable’s coefficient.|Despeja la ordenada dividiendo todos los términos por su coeficiente. La pendiente es el coeficiente de la abscisa.|Löse nach der zweiten Koordinate auf. Der Faktor vor der ersten Koordinate ist die Steigung.')
 z(2,'Trova il valore di $k$ affinché la retta contenga $P$.|Find the value of $k$ that puts $P$ on the line.|Halla el valor de $k$ para que la recta pase por $P$.|Bestimme $k$ so, dass die Gerade durch $P$ geht.',i=>{
  const x=i+2,y=3*i-7
  return [t`y=kx+${5+i},\quad P${pt(x,y)}`,t`k=${f(y-5-i,x)}`]
 })
 z(3,'Il costo $C$ in euro è affine nella quantità $q$. Due preventivi indicano le coppie $(q;C)$. Ricava la formula del costo.|Cost $C$ in euros is an affine function of quantity $q$. Two quotes give pairs $(q;C)$. Find the cost formula.|El coste $C$ en euros es una función afín de la cantidad $q$. Dos presupuestos dan los pares $(q;C)$. Halla la fórmula del coste.|Die Kosten $C$ in Euro hängen affin von der Menge $q$ ab. Zwei Angebote liefern die Paare $(q;C)$. Bestimme die Kostenfunktion.',i=>{
  const m=7+i,h=85+15*i,a=12+i,d=27+i
  return [t`${pt(a,h+m*a)},\quad ${pt(d,h+m*d)}`,t`C(q)=${m}q+${h}`,t`m=\frac{${h+m*d}-${h+m*a}}{${d}-${a}}=${m}`,t`C(0)=${h+m*a}-${m}\cdot ${a}=${h}`]
 },'Dividi la variazione del costo per la variazione della quantità. Togli poi la parte variabile da un preventivo per risalire al costo fisso.|Divide the change in cost by the change in quantity. Subtract the variable part from one quote to recover the fixed cost.|Divide el cambio de coste por el cambio de cantidad. Resta la parte variable de un presupuesto para obtener el coste fijo.|Teile die Kostenänderung durch die Mengenänderung. Ziehe dann von einem Angebot die variablen Kosten ab, um die Fixkosten zu bestimmen.')

 parte('direzioni','Parallele, perpendicolari ed equilibrio|Parallel lines, perpendicular lines and equilibrium|Paralelas, perpendiculares y equilibrio|Parallelen, Senkrechten und Gleichgewicht',['rette-parallele-e-perpendicolari','intersezione-di-due-rette'])
 z(1,'Scrivi la parallela alla retta data passante per $P$.|Write the equation of the parallel line through $P$.|Escribe la ecuación de la paralela por $P$.|Gib die Gleichung der Parallelen durch $P$ an.',i=>{
  const m=2+i,y=3*i+4
  return [t`y=-${m}x-7,\quad P${pt(3,y)}`,t`y=-${m}x+${y+3*m}`,t`m=-${m}`,t`${y}=-${m}\cdot3+q`]
 },'Conserva la pendenza e determina l’intercetta imponendo il passaggio per il punto.|Keep the slope and use the point to determine the intercept.|Conserva la pendiente y usa el punto para determinar la ordenada en el origen.|Übernimm die Steigung und bestimme mit dem Punkt den Achsenabschnitt.')
 z(2,'Trova la retta perpendicolare alla retta data nel suo punto di intersezione con l’asse orizzontale.|Find the perpendicular to the given line at its horizontal intercept.|Halla la perpendicular a la recta dada en su corte con el eje horizontal.|Bestimme die Senkrechte zur gegebenen Geraden in deren Schnittpunkt mit der waagerechten Achse.',i=>{
  const m=3+i,h=4+i
  return [t`x-${m}y=${h}`,t`y=-${m}x+${m*h}`]
 })
 z(3,'Le rette della domanda e dell’offerta indicano il prezzo $p$ in funzione della quantità $q$. Trova la coppia di equilibrio $(q;p)$.|Demand and supply lines give price $p$ as a function of quantity $q$. Find the equilibrium pair $(q;p)$.|Las rectas de demanda y oferta dan el precio $p$ en función de la cantidad $q$. Halla el par de equilibrio $(q;p)$.|Die Nachfrage- und Angebotsgeraden geben den Preis $p$ in Abhängigkeit von der Menge $q$ an. Bestimme das Gleichgewicht $(q;p)$.',i=>{
  const q=11+i,h=8+i,a=h+5*q
  return [t`p=${a}-3q,\quad p=${h}+2q`,pt(q,h+2*q),t`${a}-3q=${h}+2q`,t`5q=${a-h}\Rightarrow q=${q}`,t`p=${h}+2\cdot ${q}`]
 },'Nel punto comune coincidono entrambi i prezzi. Sostituisci la quantità trovata in una delle due rette.|The two prices agree at the intersection. Substitute the resulting quantity into either line.|Ambos precios coinciden en la intersección. Sustituye la cantidad en cualquiera de las rectas.|Am Schnittpunkt stimmen die Preise überein. Setze die gefundene Menge in eine der Geradengleichungen ein.',
 figura('Prezzo e quantità di equilibrio|Equilibrium price and quantity|Precio y cantidad de equilibrio|Gleichgewichtspreis und Gleichgewichtsmenge','0,6 0,0 7,0;0,5 6,1;0,1.5 6,4.5','-0.4,6,p;7,-0.4,q;3,3.55,E',{tratteggi:'0,3 3,3 3,0'}))

 parte('distanze','Altezze e aree nel piano|Heights and areas in the plane|Alturas y áreas en el plano|Höhen und Flächen in der Ebene',['distanza-punto-retta','area-del-triangolo'])
 z(1,'Quanto dista l’origine dalla retta indicata?|How far is the origin from the given line?|¿A qué distancia está el origen de la recta dada?|Wie weit ist der Ursprung von der gegebenen Geraden entfernt?',i=>{
  const c=17+4*i
  return [t`5x-12y-${c}=0`,t`d=${f(c,13)}`,t`d=\frac{\lvert5\cdot0-12\cdot0-${c}\rvert}{\sqrt{5^2+12^2}}`]
 },'Usa il valore assoluto del primo membro calcolato nell’origine e dividilo per la norma del vettore normale.|Take the absolute value of the left side at the origin and divide by the length of the normal vector.|Toma el valor absoluto del primer miembro en el origen y divídelo por la longitud del vector normal.|Teile den Betrag der linken Seite am Ursprung durch die Länge des Normalenvektors.')
 z(2,'Calcola l’area del triangolo di vertici $A,B,C$.|Find the area of the triangle with vertices $A,B,C$.|Calcula el área del triángulo de vértices $A,B,C$.|Berechne die Fläche des Dreiecks mit Eckpunkten $A,B,C$.',i=>{
  const a=i+2
  return [t`A${pt(1,-a)},\quad B${pt(5,3-a)},\quad C${pt(-2,4)}`,t`S=${f(4*(4+a)+9,2)}`]
 })
 z(3,'Un lotto triangolare ha base di lunghezza $b$ sulla retta indicata e vertice opposto $V$. Trova l’area in metri quadrati se le coordinate sono in metri.|A triangular lot has a base of length $b$ on the given line and opposite vertex $V$. Find its area in square metres if coordinates are in metres.|Una parcela triangular tiene base de longitud $b$ sobre la recta dada y vértice opuesto $V$. Halla el área en metros cuadrados si las coordenadas están en metros.|Ein dreieckiges Grundstück hat eine Grundseite der Länge $b$ auf der Geraden und die gegenüberliegende Ecke $V$. Bestimme die Fläche in Quadratmetern bei Koordinaten in Metern.',i=>{
  const c=10+5*i,x=6+i,y=13+i,a=25+5*i
  return [r(t`3x+4y=${c}`,t`b=${a}\,\mathrm{m},\quad V${pt(x,y)}`),t`S=${f(a*(3*x+4*y-c),10)}\,\mathrm{m}^2`,t`h=\frac{\lvert3\cdot ${x}+4\cdot ${y}-${c}\rvert}{5}=${f(3*x+4*y-c,5)}`,t`S=\frac{b h}2`]
 },'La distanza del vertice dalla retta della base è l’altezza anche se il piede cade fuori dal lotto.|The distance from the vertex to the line containing the base is the height even if its foot is outside the lot.|La distancia del vértice a la recta de la base es la altura aunque su pie quede fuera de la parcela.|Der Abstand der Ecke zur Grundgeraden ist die Höhe, auch wenn der Fußpunkt außerhalb des Grundstücks liegt.',
 figura('Altezza esterna del lotto|External altitude of the lot|Altura exterior de la parcela|Außenhöhe des Grundstücks','2,0 7,0 0,4 2,0;0,0.3 0.3,0.3 0.3,0','4.5,-0.4,b;-0.4,2,h;-0.25,4.4,V',{tratteggi:'0,4 0,0 2,0'}))

 parte('parabola','Assi, vertici e intersezioni|Axes, vertices and intersections|Ejes, vértices e intersecciones|Achsen, Scheitel und Schnittpunkte',['parabola','vertice-e-asse','intersezioni-con-gli-assi','parabola-e-retta'])
 z(1,'Trova l’asse di simmetria della parabola.|Find the axis of symmetry of the parabola.|Halla el eje de simetría de la parábola.|Bestimme die Symmetrieachse der Parabel.',i=>{
  const a=i+2,c=9+2*i
  return [t`y=-2(x+${a})(x-${c})`,t`x=${f(c-a,2)}`,t`x_1=-${a},\quad x_2=${c}`,t`x_V=\frac{-${a}+${c}}{2}`]
 },'Leggi gli zeri nei fattori. L’asse verticale passa a metà tra le due intersezioni con l’asse orizzontale.|Read the zeros from the factors. The vertical axis lies midway between the two horizontal intercepts.|Lee los ceros en los factores. El eje vertical pasa a medio camino entre los cortes con el eje horizontal.|Lies die Nullstellen an den Faktoren ab. Die senkrechte Achse liegt genau in ihrer Mitte.')
 z(2,'Trova il vertice della parabola completando il quadrato.|Find the vertex by completing the square.|Halla el vértice completando el cuadrado.|Bestimme den Scheitel durch quadratische Ergänzung.',i=>{
  const a=3+i,c=10+i
  return [t`y=2x^2+${4*a}x+${c}`,t`V${pt(-a,c-2*a*a)}`]
 })
 z(3,'Per quale $k$ la retta è tangente alla parabola?|For which $k$ is the line tangent to the parabola?|¿Para qué valor de $k$ es la recta tangente a la parábola?|Für welches $k$ berührt die Gerade die Parabel?',i=>{
  const m=2+i,c=7+i
  return [t`y=x^2+${c},\quad y=${2*m}x+k`,t`k=${c-m*m}`,t`x^2-${2*m}x+${c}-k=0`,t`(x-${m})^2=k${s(m*m-c)}`,t`k${s(m*m-c)}=0`]
 },'La tangenza richiede una sola ascissa comune. Il quadrato ha un’unica radice reale quando è uguale a zero.|Tangency requires a single common horizontal coordinate. A squared linear expression equals a constant at just one real point if the constant is zero.|La tangencia exige una sola abscisa común. El cuadrado de una expresión lineal toma un valor una sola vez cuando ese valor es cero.|Für eine Berührung braucht man genau eine gemeinsame Abszisse. Das Quadrat eines linearen Terms nimmt nur den Wert null genau einmal an.',
 figura('Un solo punto di contatto|A single point of contact|Un único punto de contacto|Genau ein Berührpunkt',curva(u=>[-2+5*u,(-2+5*u)**2/2])+';-1,-1.5 4,3.5','1,0.98,T'))

 parte('cerchi','Centro, raggio e corde|Centre, radius and chords|Centro, radio y cuerdas|Mittelpunkt, Radius und Sehnen',['circonferenza','centro-e-raggio','retta-e-circonferenza'])
 z(1,'Indica centro e raggio della circonferenza.|Give the centre and radius of the circle.|Indica el centro y el radio de la circunferencia.|Gib Mittelpunkt und Radius des Kreises an.',i=>{
  const x=i+2,y=3+i%3,a=6+i
  return [t`(x+${x})^2+(y-${y})^2=${a*a}`,t`C${pt(-x,y)},\quad r=${a}`,t`x_C+${x}=0,\quad y_C-${y}=0`,t`r=\sqrt{${a*a}}`]
 },'Annulla ciascuna parentesi per trovare il centro. Il secondo membro è il quadrato del raggio.|Set each bracket to zero to find the centre. The right side is the squared radius.|Iguala cada paréntesis a cero para hallar el centro. El segundo miembro es el radio al cuadrado.|Setze beide Klammern einzeln gleich null, um den Mittelpunkt zu finden. Rechts steht das Quadrat des Radius.')
 z(2,'Ricava il diametro dall’equazione sviluppata.|Find the diameter from the expanded equation.|Halla el diámetro a partir de la ecuación desarrollada.|Bestimme den Durchmesser aus der ausmultiplizierten Gleichung.',i=>{
  const a=i+3,d=i+7
  return [t`x^2+y^2-${2*a}x+8y=${d*d-a*a-16}`,t`D=${2*d}`]
 })
 z(3,'Calcola la lunghezza della corda tagliata dalla retta sulla circonferenza.|Find the length of the chord cut by the line on the circle.|Halla la longitud de la cuerda que determina la recta en la circunferencia.|Bestimme die Länge der Sehne, die die Gerade aus dem Kreis ausschneidet.',i=>{
  const k=2+i
  return [r(t`(x-2)^2+(y+3)^2=${25*k*k}`,t`y=${3*k-3}`),t`AB=${8*k}`,t`(x-2)^2=${25*k*k}-${3*k}^2=${16*k*k}`,t`x=2\pm ${4*k}`,t`AB=(2+${4*k})-(2-${4*k})`]
 },'Sostituisci l’ordinata costante. La corda è orizzontale e la sua lunghezza è la differenza tra l’ascissa maggiore e quella minore.|Substitute the constant vertical coordinate. The chord is horizontal, so subtract the smaller horizontal coordinate from the larger one.|Sustituye la ordenada constante. La cuerda es horizontal y su longitud es la diferencia entre la mayor y la menor abscisa.|Setze die konstante zweite Koordinate ein. Die Sehne verläuft waagerecht. Ziehe die kleinere erste Koordinate von der größeren ab.',
 figura('Corda orizzontale|Horizontal chord|Cuerda horizontal|Waagerechte Sehne',curva(u=>[5*Math.cos(2*Math.PI*u),5*Math.sin(2*Math.PI*u)])+';-6,3 6,3;0,0 4,3','-4.8,3.6,A;4.8,3.6,B;0,-0.65,C',{tratteggi:'0,0 0,3'}))

 parte('luoghi','Luoghi geometrici e tangenti|Loci and tangents|Lugares geométricos y tangentes|Ortslinien und Tangenten',['luogo-geometrico','riconoscere-la-curva','tangente-in-un-punto','retta-e-circonferenza'])
 z(1,'Scrivi l’equazione del luogo dei punti distanti $d$ da $F$.|Write the equation of the locus of points at distance $d$ from $F$.|Escribe la ecuación del lugar de los puntos a distancia $d$ de $F$.|Bestimme die Gleichung aller Punkte mit Abstand $d$ von $F$.',i=>{
  const a=5+i,d=3+2*i
  return [t`F${pt(a,-2)},\quad d=${d}`,t`(x-${a})^2+(y+2)^2=${d*d}`,t`\sqrt{(x-${a})^2+(y+2)^2}=${d}`]
 },'Imponi la distanza fissa. Il suo valore è positivo, quindi il quadrato conserva tutte e sole le soluzioni.|Set the distance to the given value. Since it is positive, squaring preserves exactly the solutions.|Fija la distancia indicada. Como es positiva, elevar al cuadrado conserva exactamente las soluciones.|Setze den Abstand gleich dem gegebenen Wert. Da dieser positiv ist, bleibt die Lösungsmenge beim Quadrieren erhalten.')
 z(2,'Trova il luogo dei punti equidistanti da $A$ e $B$.|Find the locus of points equidistant from $A$ and $B$.|Halla el lugar de los puntos equidistantes de $A$ y $B$.|Bestimme die Ortslinie aller Punkte mit gleichem Abstand von $A$ und $B$.',i=>{
  const a=i+3
  return [t`A${pt(a-1,2)},\quad B${pt(a+1,6)}`,t`x+2y=${a+8}`]
 })
 z(3,'Trova l’intersezione con l’asse orizzontale della tangente in $T$ alla circonferenza data.|Where does the tangent at $T$ to the given circle meet the horizontal axis?|Halla el corte con el eje horizontal de la tangente en $T$ a la circunferencia dada.|Wo schneidet die Tangente im Punkt $T$ des gegebenen Kreises die waagerechte Achse?',i=>{
  const k=2+i
  return [t`x^2+y^2=${25*k*k},\quad T${pt(3*k,4*k)}`,t`P${pt(f(25*k,3),0)}`,t`m_{OT}=\frac43,\quad m_t=-\frac34`,t`y-${4*k}=-\frac34(x-${3*k})`,t`y=0\Rightarrow 3x=${25*k}`]
 },'Il raggio è perpendicolare alla tangente. Usa la pendenza reciproca cambiata di segno e imponi l’ordinata nulla.|The radius is perpendicular to the tangent. Use the negative reciprocal slope and set the vertical coordinate to zero.|El radio es perpendicular a la tangente. Usa la pendiente recíproca cambiada de signo y anula la ordenada.|Der Radius steht senkrecht zur Tangente. Verwende den negativen Kehrwert der Steigung und setze die zweite Koordinate gleich null.')

 parte('coniche','Ellissi, iperboli e vincoli di spesa|Ellipses, hyperbolas and spending constraints|Elipses, hipérbolas y límites de gasto|Ellipsen, Hyperbeln und Budgetvorgaben',['ellisse','iperbole','iperbole-equilatera','riconoscere-la-curva'])
 z(1,'Trova la lunghezza dell’asse maggiore dell’ellisse.|Find the length of the major axis of the ellipse.|Halla la longitud del eje mayor de la elipse.|Bestimme die Länge der großen Achse der Ellipse.',i=>{
  const a=i+3,d=a+4
  return [t`${d*d}x^2+${a*a}y^2=${a*a*d*d}`,t`L=${2*d}`,t`\frac{x^2}{${a*a}}+\frac{y^2}{${d*d}}=1`,t`a=${a},\quad b=${d},\quad L=2b`]
 },'Normalizza il secondo membro a uno. La radice del denominatore maggiore è la metà della lunghezza richiesta.|Divide through to make the right side one. The square root of the larger denominator is half the required length.|Divide para que el segundo miembro sea uno. La raíz del denominador mayor es la mitad de la longitud pedida.|Teile so, dass rechts eins steht. Die Wurzel aus dem größeren Nenner ist die halbe gesuchte Länge.')
 z(2,'Trova l’asintoto crescente dell’iperbole.|Find the increasing asymptote of the hyperbola.|Halla la asíntota creciente de la hipérbola.|Bestimme die steigende Asymptote der Hyperbel.',i=>{
  const a=5+i,d=a-2
  return [t`\frac{x^2}{${a*a}}-\frac{y^2}{${d*d}}=1`,t`y=${f(d,a)}x`]
 })
 z(3,'La spesa totale $pq$ in euro resta costante. Dal punto iniziale $(q_0;p_0)$ passa al punto con prezzo ridotto di $d$ euro. Di quanto cresce la quantità?|Total spending $pq$ in euros stays constant. Starting from $(q_0;p_0)$, reduce the price by $d$ euros. How much does quantity increase?|El gasto total $pq$ en euros se mantiene constante. Desde el punto inicial $(q_0;p_0)$ el precio baja $d$ euros. ¿Cuánto aumenta la cantidad?|Die Gesamtausgaben $pq$ in Euro bleiben konstant. Vom Ausgangspunkt $(q_0;p_0)$ aus sinkt der Preis um $d$ Euro. Um wie viel steigt die Menge?',i=>{
  const a=6+i,d=2+i%4,q=5*a
  return [t`${pt(q,a+d)},\quad d=${d}`,t`\Delta q=${5*d}`,t`pq=${q}\cdot ${a+d}=${q*(a+d)}`,t`q_1=\frac{${q*(a+d)}}{${a+d}-${d}}=${5*(a+d)}`,t`\Delta q=q_1-${q}`]
 },'Il vincolo è un ramo di iperbole nel primo quadrante. Dividi il budget per il nuovo prezzo e sottrai la quantità iniziale.|The constraint is a branch of a hyperbola in the first quadrant. Divide the budget by the new price and subtract the original quantity.|La restricción es una rama de hipérbola en el primer cuadrante. Divide el presupuesto por el precio nuevo y resta la cantidad inicial.|Die Bedingung ergibt einen Hyperbelast im ersten Quadranten. Teile das Budget durch den neuen Preis und ziehe die ursprüngliche Menge ab.',
 figura('Acquisti a spesa costante|Purchases at constant expenditure|Compras con gasto constante|Einkäufe bei konstanten Ausgaben','0,6 0,0 8,0;'+curva(u=>[1.4+6*u,8/(1.4+6*u)]),'-0.4,6,p;8,-0.4,q;2,-0.5,q₀;5,-0.5,q₁',{tratteggi:'0,4 2,4 2,0;0,1.6 5,1.6 5,0'}))
}
