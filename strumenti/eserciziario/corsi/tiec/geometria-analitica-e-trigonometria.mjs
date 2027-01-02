import {laboratorio} from '../../laboratorio.mjs'
import {geometria} from '../../figure-scuola.mjs'
const t=String.raw

export default b=>{
 const {parte,serie:z,frazione:f,righe:r}=laboratorio(b)
 const {figura}=geometria(b)
 const curva=fn=>Array.from({length:121},(_,j)=>fn(j/120).map(x=>x.toFixed(4)).join(',')).join(' ')
 const cerchio=curva(u=>[4*Math.cos(2*Math.PI*u),4*Math.sin(2*Math.PI*u)])
 parte('mappa','Coordinate e distanze|Coordinates and distances|Coordenadas y distancias|Koordinaten und Abstände',['piano-cartesiano','distanza-due-punti','punto-medio'])
 z(1,'Per quale $k$ il punto medio di $AB$ appartiene all’asse delle ascisse?|For which $k$ does the midpoint of $AB$ lie on the horizontal axis?|¿Para qué valor de $k$ está el punto medio de $AB$ en el eje horizontal?|Für welches $k$ liegt der Mittelpunkt von $AB$ auf der waagerechten Achse?',i=>{
  const a=5+i,d=3+2*i
  return [t`A(-${a};${d}),\quad B(7;2k-1)`,t`k=${(1-d)/2}`,t`y_M=\frac{${d}+2k-1}2=0`,t`2k=1-${d}`]
 },'Sull’asse orizzontale l’ordinata è nulla. Le ordinate degli estremi devono essere opposte.|The vertical coordinate is zero on the horizontal axis. The endpoints need opposite vertical coordinates.|En el eje horizontal la ordenada es cero. Las ordenadas de los extremos deben ser opuestas.|Auf der waagerechten Achse ist die zweite Koordinate null. Die zweiten Koordinaten der Endpunkte müssen Gegenzahlen sein.')
 z(2,'I vertici opposti di una piazza quadrata sono $A,C$. Le coordinate sono in metri. Trova l’area in metri quadrati.|Opposite corners of a square plaza are $A,C$. Coordinates are in metres. Find the area in square metres.|Los vértices opuestos de una plaza cuadrada son $A,C$. Las coordenadas están en metros. Halla el área en metros cuadrados.|Die gegenüberliegenden Ecken eines quadratischen Platzes sind $A,C$. Die Koordinaten sind in Metern angegeben. Bestimme die Fläche in Quadratmetern.',i=>{
  const a=7+i,d=11+2*i
  return [t`A(-${a};3),\quad C(${a};${d})`,t`S=${2*a*a+(d-3)**2/2}\,\mathrm{m}^2`]
 },null,figura('Diagonale della piazza|Diagonal of the plaza|Diagonal de la plaza|Diagonale des Platzes','0,0 5,0 5,5 0,5 0,0','-0.35,-0.35,A;5.4,5.4,C',{tratteggi:'0,0 5,5'}))
 z(3,'Sull’asse orizzontale cerca il punto equidistante dalle due sedi $A,B$.|Find the point on the horizontal axis equidistant from offices $A,B$.|Halla el punto del eje horizontal equidistante de las sedes $A,B$.|Bestimme auf der waagerechten Achse den Punkt mit gleichem Abstand zu den Standorten $A,B$.',i=>{
  const a=4+i,d=6+i
  return [t`A(0;${a}),\quad B(4;${d})`,t`P(${f(16+d*d-a*a,8)};0)`,t`x^2+${a*a}=(x-4)^2+${d*d}`,t`8x=16+${d*d}-${a*a}`]
 },'Uguaglia i quadrati delle distanze per eliminare le radici. I termini quadratici si cancellano.|Equate the squared distances to remove the radicals. The quadratic terms cancel.|Iguala los cuadrados de las distancias para eliminar las raíces. Los términos cuadráticos se cancelan.|Setze die Abstandsquadrate gleich, um die Wurzeln zu vermeiden. Die quadratischen Terme fallen weg.')

 parte('retta','Retta e variazioni di prezzo|Lines and price changes|Rectas y variaciones de precio|Geraden und Preisänderungen',['retta-esplicita','coefficiente-angolare','retta-implicita','retta-per-due-punti','appartenenza-retta'])
 z(1,'Scrivi l’equazione della retta verticale passante per i punti dati.|Write the equation of the vertical line through the given points.|Escribe la ecuación de la recta vertical que pasa por los puntos dados.|Bestimme die Gleichung der senkrecht zur horizontalen Achse verlaufenden Geraden durch die Punkte.',i=>{
  const a=-3-i
  return [t`A(${a};${1+i}),\quad B(${a};-${i+5})`,t`x=${a}`,t`x_A=x_B=${a}`,t`y_A-y_B=${6+2*i}\ne0`]
 },'Gli estremi sono distinti e condividono l’ascissa. Tutti i punti della retta hanno quella stessa ascissa.|The distinct points share a horizontal coordinate. Every point on the line has that same coordinate.|Los puntos son distintos y tienen la misma abscisa. Toda la recta conserva esa abscisa.|Die beiden verschiedenen Punkte haben dieselbe erste Koordinate. Sie bleibt auf der ganzen Geraden gleich.')
 z(2,'Sulla retta di domanda si leggono le coppie $(q;p)$ di quantità e prezzo. Di quanti euro scende il prezzo se la quantità aumenta di sei unità?|The demand line contains the quantity and price pairs $(q;p)$. By how many euros does price fall when quantity rises by six units?|La recta de demanda contiene los pares de cantidad y precio $(q;p)$. ¿Cuántos euros baja el precio si la cantidad aumenta en seis unidades?|Die Nachfragegerade enthält die Mengen-Preis-Paare $(q;p)$. Um wie viele Euro sinkt der Preis bei einer Erhöhung der Menge um sechs Einheiten?',i=>{
  const a=14+i,d=12+2*i,h=9+3*i
  return [t`(${a};${70+h}),\quad(${a+d};70)`,t`${f(6*h,d)}\,\mathrm{EUR}`]
 })
 z(3,'Scrivi in forma implicita la retta che taglia gli assi nei punti dati.|Write an implicit equation of the line with the given intercepts.|Escribe en forma implícita la recta que corta los ejes en los puntos dados.|Bestimme eine implizite Gleichung der Geraden mit den gegebenen Achsenschnittpunkten.',i=>{
  const a=3+i,c=4+i
  return [t`A(-${a};0),\quad B(0;${c})`,t`${c}x-${a}y+${a*c}=0`,t`m=\frac{${c}-0}{0-(-${a})}=${f(c,a)}`,t`y=${f(c,a)}x+${c}`]
 },'Leggi l’intercetta verticale dal secondo punto. Moltiplica per il denominatore della pendenza e porta tutto a sinistra.|Read the vertical intercept from the second point. Multiply by the slope denominator and move everything to the left.|Lee la ordenada en el origen en el segundo punto. Multiplica por el denominador de la pendiente y pasa todo a la izquierda.|Lies den senkrechten Achsenabschnitt am zweiten Punkt ab. Multipliziere mit dem Nenner der Steigung und bringe alle Terme nach links.')

 parte('incroci','Direzioni e vincoli comuni|Directions and shared constraints|Direcciones y restricciones comunes|Richtungen und gemeinsame Bedingungen',['rette-parallele-perpendicolari','intersezione-rette','metodi-rapidi'])
 z(1,'Trova $k$ per ottenere due rette parallele distinte.|Find $k$ for two distinct parallel lines.|Halla $k$ para obtener dos rectas paralelas distintas.|Bestimme $k$ für zwei verschiedene parallele Geraden.',i=>{
  const a=3+i,d=2+i%4
  return [t`${a}x+2y=7,\quad kx+${2*d}y=1`,t`k=${a*d}`,t`-\frac{${a}}2=-\frac{k}{${2*d}}`,t`k=${a}\cdot ${d},\quad 7\cdot ${d}\ne1`]
 },'I coefficienti delle due variabili devono essere proporzionali. Verifica che il termine noto non segua la stessa proporzione.|The variable coefficients must be proportional. Check that the constant terms have a different ratio.|Los coeficientes de las variables deben ser proporcionales. Comprueba que los términos independientes tengan otra razón.|Die Koeffizienten der Variablen müssen proportional sein. Die konstanten Terme müssen ein anderes Verhältnis haben.')
 z(2,'Per quale parametro $a$ le rette sono perpendicolari?|For which parameter $a$ are the lines perpendicular?|¿Para qué parámetro $a$ son perpendiculares las rectas?|Für welchen Parameter $a$ stehen die Geraden senkrecht aufeinander?',i=>{
  const m=3+i,h=4+i%3
  return [t`y=${m}x-2,\quad ax-${h}y=3`,t`a=${f(-h,m)}`]
 })
 z(3,'Due vincoli di bilancio in euro valgono entrambi con uguaglianza. Ricava le quantità acquistate $x,y$.|Two euro budget constraints both hold with equality. Find the quantities purchased $x,y$.|Dos restricciones presupuestarias en euros se cumplen con igualdad. Halla las cantidades compradas $x,y$.|Zwei Budgetgrenzen in Euro werden genau erreicht. Bestimme die gekauften Mengen $x,y$.',i=>{
  const a=4+i,d=8+2*i,h=3*a+5*d,k=7*a+5*d
  return [t`3x+5y=${h},\quad 7x+5y=${k}`,t`x=${a},\quad y=${d}`,t`4x=${k}-${h}=${4*a}`,t`5y=${h}-3\cdot ${a}`]
 },'La soluzione è il punto comune alle due rette. Sottrai le equazioni per eliminare la quantità con coefficiente uguale.|The solution is the intersection. Subtract the equations to remove the quantity with matching coefficients.|La solución es el punto de corte. Resta las ecuaciones para eliminar la cantidad con coeficientes iguales.|Die Lösung ist der Schnittpunkt. Subtrahiere die Gleichungen, um die Variable mit gleichen Koeffizienten zu eliminieren.')


 parte('copertura','Circonferenze e copertura di una zona|Circles and coverage of an area|Circunferencias y cobertura de una zona|Kreise und Gebietsabdeckung',['equazione-circonferenza','centro-raggio','appartenenza-circonferenza','retta-circonferenza'])
 z(1,'Trova il valore di $k$ affinché la circonferenza passi per $P$.|Choose $k$ so that the circle passes through $P$.|Elige $k$ para que la circunferencia pase por $P$.|Bestimme $k$ so, dass der Kreis durch $P$ geht.',i=>{
  const a=3+i,d=8+i
  return [r(t`(x+2)^2+(y-4)^2=k`,t`P(${a};${d})`),t`k=${(a+2)**2+(d-4)**2}`,t`k=(${a}+2)^2+(${d}-4)^2`,t`k=${(a+2)**2}+${(d-4)**2}`]
 },'Sostituisci le coordinate nell’equazione. Il parametro è il quadrato della distanza dal centro.|Substitute the coordinates in the equation. The parameter is the squared distance to the centre.|Sustituye las coordenadas en la ecuación. El parámetro es el cuadrado de la distancia al centro.|Setze die Koordinaten in die Gleichung ein. Der Parameter ist das Quadrat des Abstands zum Mittelpunkt.')
 z(2,'Il confine della zona di consegna è la circonferenza data. Trova il punto più a nord, con asse verticale orientato a nord.|The given circle bounds a delivery area. Find its northernmost point if the vertical axis points north.|La circunferencia dada delimita la zona de reparto. Halla el punto más al norte si el eje vertical apunta al norte.|Der Kreis begrenzt das Liefergebiet. Bestimme den nördlichsten Punkt, wenn die senkrechte Achse nach Norden zeigt.',i=>{
  const a=3+i,d=7+i
  return [t`x^2+y^2+${2*a}x-4y=${d*d-a*a-4}`,t`N(-${a};${d+2})`]
 })
 z(3,'Quanti valori interi di $k$ danno due intersezioni distinte tra retta e circonferenza?|How many integers $k$ give two distinct intersections of the line and circle?|¿Cuántos enteros $k$ dan dos cortes distintos entre la recta y la circunferencia?|Für wie viele ganze Zahlen $k$ schneiden sich Gerade und Kreis in zwei verschiedenen Punkten?',i=>{
  const a=2+i,d=4+i
  return [r(t`(x-3)^2+(y+${a})^2=${d*d}`,t`y=k`),t`N=${2*d-1}`,t`(x-3)^2=${d*d}-(k+${a})^2>0`,t`${-d-a}<k<${d-a}`,t`N=${d-a}- (${-a-d})-1`]
 },'Le due quote estreme corrispondono a tangenti. Conta soltanto gli interi interni all’intervallo.|The two extreme heights give tangent lines. Count only integers strictly inside the interval.|Las alturas extremas corresponden a tangentes. Cuenta solo los enteros interiores al intervalo.|Die beiden Randhöhen ergeben Tangenten. Zähle nur die ganzen Zahlen im offenen Intervall.',
 figura('Secante fra due tangenti orizzontali|Secant between two horizontal tangents|Secante entre dos tangentes horizontales|Sekante zwischen zwei waagerechten Tangenten',cerchio+';-5,1.5 5,1.5','4.75,2,k',{tratteggi:'-5,4 5,4;-5,-4 5,-4'}))

 parte('parabola','Parabole e soglie di ricavo|Parabolas and revenue thresholds|Parábolas y umbrales de ingresos|Parabeln und Erlösschwellen',['parabola','vertice-parabola','intersezioni-parabola'])
 z(1,'Trova il punto del grafico simmetrico a $P$ rispetto all’asse della parabola.|Find the graph point symmetric to $P$ about the parabola’s axis.|Halla el punto de la gráfica simétrico a $P$ respecto al eje de la parábola.|Spiegle den Punkt $P$ an der Symmetrieachse der Parabel.',i=>{
  const a=i+4,c=i+3
  return [t`y=(x-${a})^2+${c},\quad P(2;${(a-2)**2+c})`,t`P'(${2*a-2};${(a-2)**2+c})`,t`x_V=${a}`,t`\frac{2+x'}2=${a},\quad y'=${(a-2)**2+c}`]
 },'I due punti hanno la stessa ordinata e il loro punto medio giace sull’asse della parabola.|The two points have the same height and their midpoint lies on the parabola’s axis.|Los dos puntos tienen la misma ordenada y su punto medio está en el eje de la parábola.|Beide Punkte haben dieselbe Höhe. Der Mittelpunkt ihrer Verbindungsstrecke liegt auf der Parabelachse.')
 z(2,'Quale $b$ assegna al vertice della parabola l’ascissa indicata?|Which $b$ gives the vertex the specified horizontal coordinate?|¿Qué valor de $b$ da al vértice la abscisa indicada?|Welcher Wert von $b$ liefert die angegebene Scheitelabszisse?',i=>{
  const a=2+i%4,x=5+i
  return [t`y=-${a}x^2+bx-3,\quad x_V=-${x}`,t`b=-${2*a*x}`]
 })
 z(3,'Per quali quantità $q$ il ricavo $R(q)$ raggiunge esattamente il valore $T$ in euro?|At which quantities $q$ does revenue $R(q)$ equal the target $T$ in euros?|¿Para qué cantidades $q$ alcanza el ingreso $R(q)$ exactamente el objetivo $T$ en euros?|Bei welchen Mengen $q$ erreicht der Erlös $R(q)$ genau den Zielwert $T$ in Euro?',i=>{
  const a=6+i,d=22+2*i
  return [t`R(q)=${a+d}q-q^2,\quad T=${a*d}`,t`q\in\{${a},${d}\}`,t`q^2-${a+d}q+${a*d}=0`,t`(q-${a})(q-${d})=0`]
 },'Interseca la parabola con la retta orizzontale alla quota richiesta. Le radici hanno somma pari al coefficiente lineare del ricavo e prodotto pari all’obiettivo.|Intersect the parabola with the horizontal target line. The roots sum to the linear revenue coefficient and multiply to the target.|Corta la parábola con la recta horizontal del objetivo. Las raíces suman el coeficiente lineal del ingreso y su producto es el objetivo.|Schneide die Parabel mit der waagerechten Zielgeraden. Die Summe der Wurzeln ist der lineare Erlöskoeffizient, ihr Produkt der Zielwert.',
 figura('Due quantità per lo stesso ricavo|Two quantities for the same revenue|Dos cantidades para el mismo ingreso|Zwei Mengen mit demselben Erlös','0,5 0,0 9,0;0,3 8,3;'+curva(u=>[8*u,16*u*(1-u)]),'-0.45,5,R;-0.45,3,T;9,-0.5,q;2,-0.5,q₁;6,-0.5,q₂',{tratteggi:'2,3 2,0;6,3 6,0'}))

 parte('rotazioni','Rotazioni e quadranti|Rotations and quadrants|Rotaciones y cuadrantes|Drehungen und Quadranten',['radianti','seno-coseno','segni-quadranti'])
 z(1,'Un disco compie la frazione di giro indicata. Esprimi in radianti l’angolo percorso in senso antiorario.|A disc makes the given fraction of a turn. Express the anticlockwise angle in radians.|Un disco recorre la fracción de vuelta indicada. Expresa en radianes el giro antihorario.|Eine Scheibe dreht sich um den angegebenen Bruchteil einer Umdrehung gegen den Uhrzeigersinn. Gib den Winkel im Bogenmaß an.',i=>{
  const n=3+2*i
  return [t`\frac{${n}}{32}`,t`\frac{${n}\pi}{16}`,t`1\;\mathrm{rev}=2\pi\;\mathrm{rad}`,t`\theta=2\pi\cdot\frac{${n}}{32}`]
 },'Un giro intero corrisponde a due pi greco radianti. Moltiplica per la frazione di giro e semplifica.|One turn is two pi radians. Multiply by the fraction of a turn and simplify.|Una vuelta equivale a dos pi radianes. Multiplica por la fracción de vuelta y simplifica.|Eine volle Drehung entspricht zwei Pi im Bogenmaß. Multipliziere mit dem Bruchteil und kürze.')
 z(2,'Indica il quadrante del punto finale sulla circonferenza goniometrica.|Give the quadrant of the terminal point on the unit circle.|Indica el cuadrante del punto final de la circunferencia trigonométrica.|Gib den Quadranten des Endpunkts auf dem Einheitskreis an.',i=>{
  const n=[-11,13,17,-7,11,19,-2,-10][i]
  return [t`\theta=\frac{${n}\pi}{8}`,t`\mathrm{${['I','II','III','IV'][Math.floor(((n%16+16)%16)/4)]}}`]
 })
 z(3,t`Riduci l’angolo all’intervallo $[0^\circ,360^\circ)$ e indica il segno della tangente.|Reduce the angle to $[0^\circ,360^\circ)$ and give the sign of the tangent.|Reduce el ángulo al intervalo $[0^\circ,360^\circ)$ e indica el signo de la tangente.|Bringe den Winkel in das Intervall $[0^\circ,360^\circ)$ und gib das Vorzeichen des Tangens an.`,i=>{
  const a=[120,45,300,225,150,60,315,210,135][i],n=i+2,x=a-n*360
  return [t`\theta=${x}^\circ`,t`${a}^\circ,\quad\tan\theta${a%180<90?'>':'<'}0`,t`${x}^\circ+${n}\cdot360^\circ=${a}^\circ`,t`\tan\theta=\frac{\sin ${a}^\circ}{\cos ${a}^\circ}`]
 },'Aggiungi giri interi finché l’angolo entra nell’intervallo. La tangente è negativa se seno e coseno hanno segni opposti.|Add full turns until the angle lies in the interval. Tangent is negative when sine and cosine have opposite signs.|Suma vueltas completas hasta entrar en el intervalo. La tangente es negativa si seno y coseno tienen signos opuestos.|Addiere volle Drehungen bis zum angegebenen Intervall. Bei verschiedenen Vorzeichen von Sinus und Kosinus ist der Tangens negativ.',
 figura('Quadranti della circonferenza goniometrica|Quadrants of the unit circle|Cuadrantes de la circunferencia trigonométrica|Quadranten des Einheitskreises',cerchio+';-4.8,0 4.8,0;0,-4.8 0,4.8','1.65,1.65,I;-1.65,1.65,II;-1.65,-1.65,III;1.65,-1.65,IV;4.8,-0.5,x;-0.45,4.8,y'))


 parte('rapporti','Valori notevoli e relazione fondamentale|Standard values and the Pythagorean identity|Valores notables e identidad fundamental|Besondere Werte und trigonometrischer Pythagoras',['valori-notevoli','relazione-fondamentale','segni-quadranti'])
 z(1,'Calcola senza arrotondare.|Evaluate without rounding.|Calcula sin redondear.|Berechne ohne Rundung.',i=>{
  const a=3+i,d=8+2*i
  return [t`${a}\sin30^\circ+${d}\cos60^\circ-\tan45^\circ`,f(a+d-2,2),t`\sin30^\circ=\cos60^\circ=\frac12,\quad\tan45^\circ=1`,t`\frac{${a}}2+\frac{${d}}2-1`]
 },'Gli angoli nel seno e nel coseno sono complementari. I due valori coincidono.|The angles in the sine and cosine are complementary. The two values agree.|Los ángulos del seno y el coseno son complementarios. Los dos valores coinciden.|Die Winkel bei Sinus und Kosinus ergänzen sich zu einem rechten Winkel. Beide Werte sind gleich.')
 const terne=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[12,35,37],[9,40,41],[28,45,53],[11,60,61]]
 z(2,t`Nel secondo quadrante trova $\cos\alpha$.|In the second quadrant find $\cos\alpha$.|En el segundo cuadrante halla $\cos\alpha$.|Bestimme im zweiten Quadranten $\cos\alpha$.`,i=>{
  const [a,d,c]=terne[i]
  return [t`\sin\alpha=${f(a,c)}`,f(-d,c)]
 })
 z(3,t`Nel terzo quadrante trova $\sin\alpha+\cos\alpha$ a partire dalla tangente.|In the third quadrant find $\sin\alpha+\cos\alpha$ from the tangent.|En el tercer cuadrante halla $\sin\alpha+\cos\alpha$ a partir de la tangente.|Bestimme im dritten Quadranten $\sin\alpha+\cos\alpha$ aus dem Tangens.`,i=>{
  const [a,d,c]=terne[(i+2)%9]
  return [t`\tan\alpha=${f(d,a)}`,f(-a-d,c),t`\cos^2\alpha=\frac1{1+\tan^2\alpha}=\frac{${a*a}}{${c*c}}`,t`\cos\alpha=${f(-a,c)},\quad\sin\alpha=${f(-d,c)}`]
 },'Ricava il quadrato del coseno dalla relazione fondamentale. Nel terzo quadrante entrambe le coordinate sono negative.|Use the Pythagorean identity to find cosine squared. Both coordinates are negative in the third quadrant.|Obtén el cuadrado del coseno con la identidad fundamental. En el tercer cuadrante ambas coordenadas son negativas.|Bestimme das Kosinusquadrat mit dem trigonometrischen Pythagoras. Im dritten Quadranten sind beide Koordinaten negativ.')

 parte('pendenze','Rampe e angoli di elevazione|Ramps and angles of elevation|Rampas y ángulos de elevación|Rampen und Höhenwinkel',['triangolo-rettangolo','valori-notevoli'])
 const rampa=figura('Proiezione orizzontale di una rampa|Horizontal projection of a ramp|Proyección horizontal de una rampa|Waagerechte Projektion einer Rampe','0,0 7,0 7,3 0,0;6.7,0 6.7,0.3 7,0.3','3.5,-0.45,d;7.4,1.5,h;3.3,1.9,L;1.8,0.37,α')
 z(1,t`Una rampa lunga $L$ forma un angolo di $30^\circ$ con l’orizzontale. Calcola il dislivello.|A ramp of length $L$ makes an angle of $30^\circ$ with the horizontal. Find the rise.|Una rampa de longitud $L$ forma un ángulo de $30^\circ$ con la horizontal. Halla el desnivel.|Eine Rampe der Länge $L$ bildet mit der Waagerechten einen Winkel von $30^\circ$. Berechne den Höhenunterschied.`,i=>{
  const a=5+2*i
  return [t`L=${a}\,\mathrm{m}`,t`h=${f(a,2)}\,\mathrm{m}`,t`\sin30^\circ=\frac{h}{L}`,t`h=${a}\cdot\frac12`]
 },'Il dislivello è il cateto opposto all’angolo dato. La rampa è l’ipotenusa.|The rise is the side opposite the given angle. The ramp is the hypotenuse.|El desnivel es el cateto opuesto al ángulo dado. La rampa es la hipotenusa.|Der Höhenunterschied ist die Gegenkathete zum gegebenen Winkel. Die Rampe ist die Hypotenuse.',rampa)
 z(2,t`Dalla proiezione orizzontale $d$ e da $\cos\alpha$ trova la lunghezza della rampa.|Use the horizontal projection $d$ and $\cos\alpha$ to find the ramp length.|A partir de la proyección horizontal $d$ y de $\cos\alpha$ halla la longitud de la rampa.|Bestimme aus der waagerechten Projektion $d$ und $\cos\alpha$ die Rampenlänge.`,i=>{
  const [,d,c]=terne[i],k=2+i%3
  return [t`d=${d*k}\,\mathrm{m},\quad\cos\alpha=${f(d,c)}`,t`L=${c*k}\,\mathrm{m}`]
 },null,rampa)
 z(3,t`Da due punti sullo stesso piano orizzontale, allineati con la base di una torre e dallo stesso lato, si vede la cima a $30^\circ$ e $60^\circ$. Se i punti distano $s$, trova l’altezza della torre.|Two points on level ground are aligned with the foot of a tower on the same side. The top has elevation angles $30^\circ$ and $60^\circ$. If the points are $s$ apart, find the height.|Desde dos puntos del suelo horizontal alineados con el pie de una torre y del mismo lado se ve la cima a $30^\circ$ y $60^\circ$. Si distan $s$, halla la altura.|Zwei Punkte auf waagerechtem Boden liegen auf einer Geraden mit dem Turmfuß auf derselben Seite. Die Höhenwinkel zur Spitze sind $30^\circ$ und $60^\circ$. Die Punkte haben Abstand $s$. Bestimme die Turmhöhe.`,i=>{
  const a=8+i
  return [t`s=${2*a}\,\mathrm m`,t`h=${a}\sqrt3\,\mathrm m`,t`h=d\tan60^\circ=(d+${2*a})\tan30^\circ`,t`3d=d+${2*a}\Rightarrow d=${a}`,t`h=d\sqrt3`]
 },'Indica con $d$ la distanza minore dalla base. Esprimi la stessa altezza con le tangenti dei due angoli.|Let $d$ denote the shorter distance from the base. Express the same height using the two tangents.|Llama $d$ a la menor distancia a la base. Expresa la misma altura con las tangentes de los dos ángulos.|Bezeichne den kleineren Abstand zum Turmfuß mit $d$. Drücke dieselbe Höhe mit den beiden Tangenswerten aus.',
 figura('Due punti di osservazione|Two observation points|Dos puntos de observación|Zwei Beobachtungspunkte','0,0 9,0 9,5.196 0,0;6,0 9,5.196;8.6,0 8.6,0.4 9,0.4','3,-0.48,s;7.5,-0.48,d;9.45,2.5,h;2.2,0.55,30°;7.3,0.65,60°'))
}
