import {laboratorio} from '../../laboratorio.mjs'
import {geometria} from '../../figure-scuola.mjs'
const t=String.raw
export default b=>{
 const {parte,serie:z,frazione:f,righe:r,segno:sg}=laboratorio(b)
 const {figura}=geometria(b)
 const arco=(cx,cy,r,a=0,d=360)=>Array.from({length:81},(_,i)=>{
  const u=(a+(d-a)*i/80)*Math.PI/180
  return [(cx+r*Math.cos(u)).toFixed(4),(cy+r*Math.sin(u)).toFixed(4)].join(',')
 }).join(' ')
 parte('triangoli','Angoli e lati dei triangoli|Angles and sides of triangles|Ángulos y lados de triángulos|Winkel und Seiten von Dreiecken',['angoli','triangoli','pitagora'])
 z(1,t`Un triangolo ha due angoli interni $\alpha,\beta$. Trova l’angolo esterno adiacente al terzo.|Two interior angles of a triangle are $\alpha,\beta$. Find the exterior angle adjacent to the third.|Dos ángulos interiores de un triángulo son $\alpha,\beta$. Halla el exterior adyacente al tercero.|Zwei Innenwinkel eines Dreiecks sind $\alpha,\beta$. Bestimme den Außenwinkel am dritten Eckpunkt.`,i=>{
  const a=26+3*i,d=43+i
  return [t`\alpha=${a}^\circ,\quad\beta=${d}^\circ`,t`${a+d}^\circ`,t`\gamma=180^\circ-${a}^\circ-${d}^\circ=${180-a-d}^\circ`,t`\delta=180^\circ-${180-a-d}^\circ`]
 },'La somma degli angoli interni è un angolo piatto. L’angolo esterno è il supplementare del terzo interno.|Interior angles sum to a straight angle. The exterior angle supplements the third interior angle.|Los ángulos interiores suman un ángulo llano. El exterior es suplementario del tercer ángulo interior.|Die Innenwinkel ergeben einen gestreckten Winkel. Der Außenwinkel ergänzt den dritten Innenwinkel zu einem gestreckten Winkel.')
 z(2,'Due lati misurano $a,b$ centimetri. Quanti valori interi in centimetri può assumere il terzo lato di un triangolo non degenere?|Two sides measure $a,b$ centimetres. How many integer lengths in centimetres can the third side of a nondegenerate triangle have?|Dos lados miden $a,b$ centímetros. ¿Cuántas longitudes enteras en centímetros puede tener el tercer lado de un triángulo no degenerado?|Zwei Seiten messen $a,b$ Zentimeter. Wie viele ganzzahlige Längen in Zentimetern sind für die dritte Seite eines nicht entarteten Dreiecks möglich?',i=>{
  const a=4+i,d=a+3+i%4
  return [t`a=${a},\quad b=${d}`,t`N=${2*a-1}`]
 })
 z(3,'In un triangolo rettangolo di cateti $a,b$ calcola l’altezza relativa all’ipotenusa nella stessa unità.|In a right triangle with legs $a,b$, find the altitude to the hypotenuse in the same unit.|En un triángulo rectángulo de catetos $a,b$ calcula la altura sobre la hipotenusa en la misma unidad.|Berechne in einem rechtwinkligen Dreieck mit Katheten $a,b$ die Höhe zur Hypotenuse in derselben Einheit.',i=>{
  const k=i+1
  return [t`a=${5*k},\quad b=${12*k}`,t`h=${f(60*k,13)}`,t`c=\sqrt{${5*k}^2+${12*k}^2}=${13*k}`,t`ch=ab\Rightarrow h=\frac{${5*k}\cdot ${12*k}}{${13*k}}`]
 },'Confronta le due formule per il doppio dell’area. Usando come base l’ipotenusa devi scegliere l’altezza perpendicolare a essa.|Compare two expressions for twice the area. When the base is the hypotenuse, use the altitude perpendicular to it.|Compara dos expresiones del doble del área. Al tomar la hipotenusa como base usa la altura perpendicular a ella.|Vergleiche zwei Ausdrücke für die doppelte Fläche. Ist die Hypotenuse die Grundseite, brauchst du die Höhe senkrecht zu ihr.',
 figura('Altezza dal vertice retto|Altitude from the right angle|Altura desde el ángulo recto|Höhe vom rechten Winkel','0,0 6,0 0,4 0,0;0,0.35 0.35,0.35 0.35,0','-0.45,2,a;3,-0.5,b;3.3,2.4,c;1.25,1.05,h',{tratteggi:'0,0 1.846,2.769'}))

 parte('scala','Similitudine e rapporti di scala|Similarity and scale factors|Semejanza y escala|Ähnlichkeit und Maßstab',['similitudine'])
 z(1,'Un disegno in scala $1:n$ riporta una lunghezza $d$ in centimetri. Trova la misura reale in metri.|A drawing at scale $1:n$ shows length $d$ in centimetres. Find the actual length in metres.|Un plano a escala $1:n$ muestra una longitud $d$ en centímetros. Halla la longitud real en metros.|In einer Zeichnung im Maßstab $1:n$ ist die Länge $d$ in Zentimetern angegeben. Bestimme die tatsächliche Länge in Metern.',i=>{
  const a=125+25*i,d=3+i
  return [t`n=${a},\quad d=${d}`,t`L=${f(a*d,100)}\,\mathrm m`,t`L=${a}\cdot ${d}\,\mathrm{cm}`,t`L=\frac{${a*d}}{100}\,\mathrm m`]
 },'Moltiplica per il denominatore della scala per tornare alla misura reale. Cento centimetri fanno un metro.|Multiply by the scale denominator to recover the actual length. One hundred centimetres make a metre.|Multiplica por el denominador de la escala para recuperar la longitud real. Cien centímetros equivalen a un metro.|Multipliziere mit dem Maßstabsnenner, um die reale Länge zu erhalten. Hundert Zentimeter ergeben einen Meter.')
 z(2,'Due figure simili hanno aree $A_1,A_2$. Dato il primo perimetro trova il secondo, a parità di unità.|Two similar figures have areas $A_1,A_2$. Given the first perimeter, find the second in the same units.|Dos figuras semejantes tienen áreas $A_1,A_2$. Dado el primer perímetro, halla el segundo en las mismas unidades.|Zwei ähnliche Figuren haben die Flächen $A_1,A_2$. Bestimme aus dem ersten Umfang den zweiten in denselben Einheiten.',i=>{
  const a=2+i,d=a+3
  return [t`A_1=${3*a*a},\quad A_2=${3*d*d},\quad P_1=${8*a}`,t`P_2=${8*d}`]
 })
 z(3,'Un oggetto e il suo modello sono solidi simili. Il rapporto fra i volumi del modello e dell’oggetto è $r$. Dalla superficie totale del modello $S_m$ ricava quella dell’oggetto.|An object and its model are similar solids. The model-to-object volume ratio is $r$. Given the model’s total surface area $S_m$, find the object’s total surface area.|Un objeto y su maqueta son sólidos semejantes. La razón de volúmenes entre maqueta y objeto es $r$. A partir de la superficie total de la maqueta $S_m$ halla la del objeto.|Ein Körper und sein Modell sind ähnlich. Das Volumenverhältnis von Modell zu Körper ist $r$. Bestimme aus der Modelloberfläche $S_m$ die Oberfläche des Körpers.',i=>{
  const k=2+i,a=8+i
  return [t`r=\frac1{${k**3}},\quad S_m=${a}\,\mathrm{cm}^2`,t`S=${a*k*k}\,\mathrm{cm}^2`,t`k=\sqrt[3]{1/r}=${k}`,t`S=k^2 S_m=${k}^2\cdot ${a}\,\mathrm{cm}^2`]
 },'Passando dal modello all’oggetto le dimensioni lineari crescono con la radice cubica del rapporto inverso fra i volumi. La superficie cresce con il quadrato del fattore lineare.|From model to object, lengths scale by the cube root of the inverse volume ratio. Surface area scales by the square of the length factor.|Del modelo al objeto las longitudes crecen con la raíz cúbica de la razón inversa de volúmenes. La superficie crece con el cuadrado del factor lineal.|Vom Modell zum Körper wachsen die Längen mit der Kubikwurzel des umgekehrten Volumenverhältnisses. Die Oberfläche wächst mit dem Quadrat des Längenfaktors.')

 parte('poligoni','Poligoni e aree composte|Polygons and composite areas|Polígonos y áreas compuestas|Vielecke und zusammengesetzte Flächen',['aree','poligoni'])
 z(1,'Un poligono convesso ha $n$ lati. Calcola il numero delle diagonali.|A convex polygon has $n$ sides. Find its number of diagonals.|Un polígono convexo tiene $n$ lados. Calcula el número de diagonales.|Ein konvexes Vieleck hat $n$ Seiten. Berechne die Anzahl der Diagonalen.',i=>{
  const a=7+i
  return [t`n=${a}`,t`D=${a*(a-3)/2}`,t`n-3=${a-3}`,t`2D=${a}\cdot ${a-3}`]
 },'Da ogni vertice escludi il vertice stesso e i due vicini. Ogni diagonale ha due estremi e viene contata due volte.|At each vertex exclude that vertex and its two neighbours. Each diagonal has two endpoints and is counted twice.|En cada vértice excluye el propio vértice y sus dos vecinos. Cada diagonal tiene dos extremos y se cuenta dos veces.|Schließe an jeder Ecke die Ecke selbst und beide Nachbarecken aus. Jede Diagonale hat zwei Endpunkte und wird doppelt gezählt.')
 z(2,'Un poligono regolare ha l’angolo esterno indicato. Trova la somma degli angoli interni.|A regular polygon has the given exterior angle. Find the sum of its interior angles.|Un polígono regular tiene el ángulo exterior dado. Halla la suma de sus ángulos interiores.|Ein regelmäßiges Vieleck hat den angegebenen Außenwinkel. Berechne die Summe seiner Innenwinkel.',i=>{
  const a=[15,18,24,30,36,40,45,60][i]
  return [t`\alpha=${a}^\circ`,t`${180*(360/a-2)}^\circ`]
 })
 z(3,'Da un rettangolo di lati $a,b$ si asporta un triangolo rettangolo con cateti metà di ciascun lato, come in figura. Trova l’area residua in unità quadrate.|From a rectangle of sides $a,b$ remove a right triangle whose legs are half the corresponding sides as shown. Find the remaining area in square units.|De un rectángulo de lados $a,b$ se quita un triángulo rectángulo de catetos iguales a la mitad de los lados respectivos. Halla el área restante en unidades cuadradas.|Von einem Rechteck mit Seiten $a,b$ wird wie gezeigt ein rechtwinkliges Dreieck mit jeweils halb so langen Katheten abgeschnitten. Bestimme die Restfläche in Flächeneinheiten.',i=>{
  const a=11+2*i,d=5+i
  return [t`a=${a},\quad b=${d}`,t`A=${f(7*a*d,8)}`,t`A_\triangle=\frac12\cdot\frac a2\cdot\frac b2=\frac{ab}8`,t`A=\frac78\cdot ${a}\cdot ${d}`]
 },'Il triangolo asportato è metà di un quarto del rettangolo. Rimangono sette ottavi della superficie originaria.|The removed triangle is half of one quarter of the rectangle. Seven eighths of the original area remain.|El triángulo retirado es la mitad de un cuarto del rectángulo. Quedan siete octavos de la superficie original.|Das abgeschnittene Dreieck ist die Hälfte eines Viertels des Rechtecks. Sieben Achtel der ursprünglichen Fläche bleiben übrig.',
 figura('Angolo asportato|Removed corner|Esquina recortada|Abgeschnittene Ecke','0,0 8,0 8,2 4,4 0,4 0,0','4,-0.5,a;-0.45,2,b;6,4.55,a/2;8.6,3,b/2',{tratteggi:'4,4 8,4 8,2'}))

 parte('archi','Archi, corde e settori|Arcs, chords and sectors|Arcos, cuerdas y sectores|Bögen, Sehnen und Sektoren',['cerchio','settori'])
 z(1,'Calcola la lunghezza dell’arco dato il diametro $d$ e l’angolo al centro in gradi.|Find the arc length from diameter $d$ and central angle in degrees.|Calcula la longitud del arco con el diámetro $d$ y el ángulo central en grados.|Berechne aus dem Durchmesser $d$ und dem Mittelpunktswinkel in Grad die Bogenlänge.',i=>{
  const d=9+i,a=45+15*i
  return [t`d=${d},\quad\alpha=${a}^\circ`,t`\ell=${f(d*a,360)}\pi`,t`C=${d}\pi`,t`\ell=C\frac{\alpha}{360^\circ}=${d}\pi\cdot\frac{${a}}{360}`]
 },'Il rapporto fra arco e circonferenza coincide con quello tra angolo al centro e angolo giro.|The ratio of arc length to circumference equals the ratio of central angle to a full turn.|La razón entre arco y circunferencia coincide con la del ángulo central respecto de una vuelta.|Bogenlänge und Umfang stehen im selben Verhältnis wie Mittelpunktswinkel und Vollwinkel.')
 z(2,'Dal raggio $r$ e dalla lunghezza della corda $c$ trova la distanza della corda dal centro.|Given radius $r$ and chord length $c$, find the distance from the centre to the chord.|Con el radio $r$ y la longitud de cuerda $c$ halla la distancia del centro a la cuerda.|Bestimme aus Radius $r$ und Sehnenlänge $c$ den Abstand der Sehne vom Mittelpunkt.',i=>{
  const k=i+1
  return [t`r=${5*k},\quad c=${8*k}`,t`d=${3*k}`]
 })
 z(3,'Una corda in un cerchio di raggio $r$ sottende un angolo al centro retto. Trova l’area del segmento circolare minore.|A chord of a circle of radius $r$ subtends a right angle at the centre. Find the area of the minor circular segment.|Una cuerda de un círculo de radio $r$ subtiende un ángulo central recto. Halla el área del segmento circular menor.|Eine Sehne in einem Kreis mit Radius $r$ gehört zu einem rechten Mittelpunktswinkel. Bestimme die Fläche des kleineren Kreisabschnitts.',i=>{
  const a=4+2*i
  return [t`r=${a}`,t`A=${a*a/4}(\pi-2)`,t`A_s=\frac{${a}^2\pi}4,\quad A_\triangle=\frac{${a}^2}{2}`,t`A=A_s-A_\triangle`]
 },'Il settore è un quarto di disco. Sottrai il triangolo rettangolo isoscele formato dai due raggi e dalla corda.|The sector is a quarter disc. Subtract the isosceles right triangle formed by the two radii and the chord.|El sector es un cuarto de disco. Resta el triángulo rectángulo isósceles formado por los radios y la cuerda.|Der Sektor ist ein Viertelkreis. Ziehe das gleichschenklige rechtwinklige Dreieck aus den beiden Radien und der Sehne ab.',
 figura('Corda e quarto di cerchio|Chord and quarter circle|Cuerda y cuarto de círculo|Sehne und Viertelkreis',arco(0,0,5,0,90)+';0,0 5,0 0,5 0,0;0.4,0 0.4,0.4 0,0.4','-0.4,-0.35,O;5.4,-0.2,A;-0.4,5,B;2.5,-0.45,r;-0.45,2.5,r'))

 parte('solidi','Volumi, superfici e unità|Volumes, surfaces and units|Volúmenes, superficies y unidades|Volumen, Oberflächen und Einheiten',['volumi','unita-geometriche'])
 z(1,'Un serbatoio rettangolare ha dimensioni interne $a,b,h$ in centimetri. Trova la capacità in litri.|A rectangular tank has internal dimensions $a,b,h$ in centimetres. Find its capacity in litres.|Un depósito rectangular tiene dimensiones interiores $a,b,h$ en centímetros. Halla la capacidad en litros.|Ein quaderförmiger Tank hat die Innenmaße $a,b,h$ in Zentimetern. Bestimme das Fassungsvermögen in Litern.',i=>{
  const a=35+i,d=20+2*i,h=25+i
  return [t`a=${a},\quad b=${d},\quad h=${h}`,t`V=${f(a*d*h,1000)}\,\mathrm L`,t`V=${a}\cdot ${d}\cdot ${h}\,\mathrm{cm}^3`,t`1\,\mathrm L=1000\,\mathrm{cm}^3`]
 },'Moltiplica le tre dimensioni interne. Un litro equivale al volume di un cubo di spigolo dieci centimetri.|Multiply the three internal dimensions. One litre is the volume of a cube with edge length ten centimetres.|Multiplica las tres dimensiones interiores. Un litro es el volumen de un cubo de arista de diez centímetros.|Multipliziere die drei Innenmaße. Ein Liter entspricht einem Würfel mit zehn Zentimetern Kantenlänge.')
 z(2,'Trova la superficie totale di un cilindro chiuso di diametro $d$ e altezza $h$.|Find the total surface area of a closed cylinder of diameter $d$ and height $h$.|Halla el área total de un cilindro cerrado de diámetro $d$ y altura $h$.|Bestimme die gesamte Oberfläche eines geschlossenen Zylinders mit Durchmesser $d$ und Höhe $h$.',i=>{
  const a=2+i,d=6+i%3
  return [t`d=${2*a},\quad h=${d}`,t`S=${2*a*(a+d)}\pi`]
 })
 z(3,'Una sfera di raggio $R$ è fusa per formare coni pieni identici di raggio $r$ e altezza $h$. Senza perdite di volume quanti coni completi si ottengono?|A sphere of radius $R$ is melted to make identical solid cones of radius $r$ and height $h$. With no volume loss, how many complete cones can be made?|Se funde una esfera de radio $R$ para formar conos macizos iguales de radio $r$ y altura $h$. Sin pérdida de volumen, ¿cuántos conos completos se obtienen?|Eine Kugel mit Radius $R$ wird zu gleichen massiven Kegeln mit Radius $r$ und Höhe $h$ eingeschmolzen. Wie viele ganze Kegel entstehen ohne Volumenverlust?',i=>{
  const a=6+i,d=2+i%3,h=5+i
  return [t`R=${a},\quad r=${d},\quad h=${h}`,t`N=${Math.floor(4*a**3/(d*d*h))}`,t`\frac{V_s}{V_c}=\frac{4\pi R^3}{\pi r^2h}=\frac{${4*a**3}}{${d*d*h}}`,t`N=\left\lfloor \frac{V_s}{V_c}\right\rfloor`]
 },'Dividi il volume della sfera per quello di un cono. I fattori comuni si cancellano. Conta solo i coni interi prendendo la parte intera inferiore.|Divide the volume of the sphere by the volume of one cone. Common factors cancel. Round down to count only complete cones.|Divide el volumen de la esfera por el de un cono. Los factores comunes se cancelan. Redondea hacia abajo para contar solo los conos completos.|Teile das Kugelvolumen durch das Volumen eines Kegels. Gemeinsame Faktoren kürzen sich. Runde ab, um nur vollständige Kegel zu zählen.')

 parte('luoghi','Coordinate e luoghi geometrici|Coordinates and loci|Coordenadas y lugares geométricos|Koordinaten und geometrische Orte',['coordinate','luoghi'])
 z(1,'Conosci il punto medio $M$ e un estremo $A$. Ricava l’altro estremo.|Given midpoint $M$ and endpoint $A$, find the other endpoint.|Dados el punto medio $M$ y un extremo $A$, halla el otro extremo.|Bestimme aus dem Mittelpunkt $M$ und dem Endpunkt $A$ den anderen Endpunkt.',i=>{
  const a=2+i,d=3+i%3
  return [t`M=(${a},-${d}),\qquad A=(-${d},${a+1})`,t`B=(${2*a+d},${-2*d-a-1})`,t`x_B=2x_M-x_A=${2*a}+${d}`,t`y_B=2y_M-y_A=-${2*d}-${a+1}`]
 },'Le coordinate del punto medio sono le medie delle coordinate degli estremi. Inverti separatamente le due medie.|Midpoint coordinates are the averages of endpoint coordinates. Undo each average separately.|Las coordenadas del punto medio son las medias de las de los extremos. Despeja cada coordenada por separado.|Die Mittelpunktkoordinaten sind die Mittelwerte der Endpunktkoordinaten. Löse beide Mittelwertgleichungen einzeln auf.')
 z(2,'Quali punti dell’asse verticale distano $d$ da $P$?|Which points on the vertical axis are at distance $d$ from $P$?|¿Qué puntos del eje vertical distan $d$ de $P$?|Welche Punkte auf der senkrechten Achse haben den Abstand $d$ von $P$?',i=>{
  const k=1+i,d=2+i
  return [t`d=${5*k},\quad P=(${3*k},${d})`,t`(0,${d-4*k}),\quad(0,${d+4*k})`]
 })
 z(3,'Scrivi l’equazione del luogo dei punti equidistanti da $A$ e $B$.|Write the equation of the locus of points equidistant from $A$ and $B$.|Escribe la ecuación del lugar de puntos equidistantes de $A$ y $B$.|Bestimme die Gleichung aller Punkte mit gleichem Abstand von $A$ und $B$.',i=>{
  const a=2+i,d=4+i%3
  return [t`A=(${a},0),\quad B=(0,${d})`,t`${2*a}x-${2*d}y=${a*a-d*d}`,t`(x-${a})^2+y^2=x^2+(y-${d})^2`,t`-${2*a}x+${a*a}=-${2*d}y+${d*d}`]
 },'Uguaglia i quadrati delle distanze. I termini quadratici si cancellano e resta la retta perpendicolare al segmento nel suo punto medio.|Equate squared distances. The quadratic terms cancel, leaving the perpendicular bisector of the segment.|Iguala los cuadrados de las distancias. Se cancelan los términos cuadráticos y queda la mediatriz del segmento.|Setze die Abstandsquadrate gleich. Die quadratischen Terme fallen weg und es bleibt die Mittelsenkrechte der Strecke.')

 parte('rette','Pendenza, parallelismo e distanza|Slope, parallel lines and distance|Pendiente, paralelismo y distancia|Steigung, Parallelität und Abstand',['rette','parallelismo'])
 z(1,'Calcola la pendenza della retta per i punti dati.|Find the slope of the line through the given points.|Calcula la pendiente de la recta por los puntos dados.|Berechne die Steigung der Geraden durch die gegebenen Punkte.',i=>{
  const a=3+i,d=2+i%5
  return [t`A=(-${a},${d}),\quad B=(4,-${a+1})`,t`m=${f(-a-1-d,a+4)}`,t`\Delta x=4+${a},\quad \Delta y=-${a+1}-${d}`,t`m=\frac{\Delta y}{\Delta x}`]
 },'Sottrai le coordinate nello stesso ordine per entrambi gli assi. La retta scende da sinistra a destra, quindi la pendenza è negativa.|Subtract coordinates in the same order on both axes. The line falls from left to right, so the slope is negative.|Resta las coordenadas en el mismo orden en ambos ejes. La recta baja de izquierda a derecha y su pendiente es negativa.|Subtrahiere die Koordinaten auf beiden Achsen in derselben Reihenfolge. Die Gerade fällt von links nach rechts und hat negative Steigung.')
 z(2,'Trova la parallela alla retta data passante per il punto $P$.|Find the parallel to the given line through point $P$.|Halla la paralela a la recta dada que pasa por $P$.|Bestimme die Parallele zur gegebenen Geraden durch $P$.',i=>{
  const a=2+i,d=3+i%5
  return [t`${a}x+2y=1,\quad P=(${d},-1)`,t`${a}x+2y=${a*d-2}`]
 })
 z(3,'Calcola la distanza fra le rette parallele.|Find the distance between the parallel lines.|Calcula la distancia entre las rectas paralelas.|Berechne den Abstand zwischen den parallelen Geraden.',i=>{
  const a=4+i,d=7+i%4
  return [t`3x-4y=${a},\quad 6x-8y=-${2*d}`,t`d=${f(a+d,5)}`,t`3x-4y=-${d}`,t`d=\frac{|${a}-(-${d})|}{\sqrt{3^2+(-4)^2}}`]
 },'Riduci le due equazioni agli stessi coefficienti delle coordinate. Dividi la differenza assoluta dei termini noti per la lunghezza della normale comune.|Give the coordinates the same coefficients in both equations. Divide the absolute difference of the constants by the length of the common normal vector.|Iguala los coeficientes de las coordenadas en ambas ecuaciones. Divide la diferencia absoluta de los términos independientes por la longitud del vector normal común.|Bringe die Koordinaten in beiden Gleichungen auf dieselben Koeffizienten. Teile die absolute Differenz der Konstanten durch die Länge des gemeinsamen Normalenvektors.')

 parte('circonferenza','Circonferenze e rette|Circles and lines|Circunferencias y rectas|Kreise und Geraden',['circonferenza-cartesiana','intersezioni-circonferenza'])
 z(1,'Trova la circonferenza con centro $C$ passante per $P$.|Find the circle with centre $C$ through $P$.|Halla la circunferencia de centro $C$ que pasa por $P$.|Bestimme den Kreis mit Mittelpunkt $C$ durch $P$.',i=>{
  const a=2+i,d=3+i%4
  return [t`C=(-${a},${d}),\quad P=(1,${d+2})`,t`(x+${a})^2+(y-${d})^2=${(a+1)**2+4}`,t`r^2=CP^2=(1+${a})^2+2^2`,t`(x-x_C)^2+(y-y_C)^2=r^2`]
 },'Nel secondo membro compare il quadrato del raggio. Ricavalo direttamente dalle coordinate senza estrarre la radice.|The right side contains the radius squared. Obtain it directly from the coordinates without taking a square root.|El segundo miembro contiene el radio al cuadrado. Calcúlalo directamente con las coordenadas sin extraer la raíz.|Rechts steht das Quadrat des Radius. Berechne es direkt aus den Koordinaten, ohne die Wurzel zu ziehen.')
 z(2,'Trova le intersezioni della circonferenza con la retta orizzontale.|Find the intersections of the circle with the horizontal line.|Halla las intersecciones de la circunferencia con la recta horizontal.|Bestimme die Schnittpunkte des Kreises mit der waagerechten Geraden.',i=>{
  const a=3+i,k=1+i%3
  return [t`(x-${a})^2+y^2=${25*k*k},\quad y=-${3*k}`,t`(${a-4*k},-${3*k}),\quad(${a+4*k},-${3*k})`]
 })
 z(3,'Determina tutti i valori di $k$ per cui la retta è tangente alla circonferenza.|Find all values of $k$ for which the line is tangent to the circle.|Determina todos los valores de $k$ para los que la recta es tangente a la circunferencia.|Bestimme alle Werte von $k$, für die die Gerade den Kreis berührt.',i=>{
  const a=2+i,d=3+i%4
  return [t`(x-${a})^2+y^2=${d*d},\quad 4x+3y=k`,t`k\in\{${4*a-5*d},${4*a+5*d}\}`,t`C=(${a},0),\qquad r=${d}`,t`\frac{|${4*a}-k|}{5}=${d}\Rightarrow k=${4*a}\pm ${5*d}`]
 },'Una tangente dista dal centro esattamente un raggio. Il valore assoluto fornisce due parallele sui lati opposti del centro.|A tangent lies exactly one radius from the centre. The absolute value gives two parallel lines on opposite sides of the centre.|Una tangente está a un radio del centro. El valor absoluto da dos paralelas a lados opuestos del centro.|Eine Tangente hat vom Mittelpunkt den Abstand eines Radius. Der Betrag liefert zwei Parallelen auf gegenüberliegenden Seiten des Mittelpunkts.',
 figura('Tangenti parallele|Parallel tangents|Tangentes paralelas|Parallele Tangenten',arco(0,0,2.5)+';-0.4,4.7 4.4,-1.7;-4.4,1.7 0.4,-4.7','-0.45,0.3,C;2.65,1.7,T_1;-2.65,-1.7,T_2',{tratteggi:'-2,-1.5 2,1.5',punti:'0,0;2,1.5;-2,-1.5'}))

 parte('coniche','Parabola, ellisse e iperbole|Parabola, ellipse and hyperbola|Parábola, elipse e hipérbola|Parabel, Ellipse und Hyperbel',['coniche'])
 z(1,'Trova il vertice della parabola e la sua retta di simmetria.|Find the vertex and axis of symmetry of the parabola.|Halla el vértice y el eje de simetría de la parábola.|Bestimme Scheitelpunkt und Symmetrieachse der Parabel.',i=>{
  const a=3+i,d=4+i%3
  return [t`y=-x^2+${2*a}x-${d}`,t`V=(${a},${a*a-d}),\quad x=${a}`,t`y=-(x-${a})^2+${a*a}-${d}`,t`(x-${a})^2=0\iff x=${a}`]
 },'Quando il quadrato si annulla si raggiunge il massimo. La verticale per quel punto divide la parabola in due parti simmetriche.|The maximum occurs when the square vanishes. The vertical through that point divides the parabola into two symmetric parts.|Al anularse el cuadrado se alcanza el máximo. La vertical por ese punto divide la parábola en dos partes simétricas.|Beim Verschwinden des Quadrats wird das Maximum erreicht. Die Senkrechte durch diesen Punkt teilt die Parabel in zwei symmetrische Teile.')
 z(2,'Trova la distanza tra i fuochi dell’ellisse.|Find the distance between the foci of the ellipse.|Halla la distancia entre los focos de la elipse.|Bestimme den Abstand der Brennpunkte der Ellipse.',i=>{
  const k=1+i
  return [t`9x^2+25y^2=${225*k*k}`,t`F_1F_2=${8*k}`]
 })
 z(3,'Determina i fuochi e le equazioni degli asintoti dell’iperbole.|Find the foci and the equations of the asymptotes of the hyperbola.|Determina los focos y las ecuaciones de las asíntotas de la hipérbola.|Bestimme die Brennpunkte und die Gleichungen der Asymptoten der Hyperbel.',i=>{
  const a=2+i,d=a*a-1,c=2*a
  return [t`\frac{x^2}{${d*d}}-\frac{y^2}{${c*c}}=1`,r(t`F_{1,2}=(\pm ${a*a+1},0)`,t`y=\pm ${f(c,d)}x`),t`a=${d},\quad b=${c}`,t`c=\sqrt{${d*d}+${c*c}}=${a*a+1},\qquad m=\pm\frac ba`]
 },'Il termine positivo individua l’asse dei fuochi. Il quadrato della semidistanza focale è la somma dei quadrati dei semiassi. Le pendenze hanno modulo pari al rapporto fra semiasse verticale e orizzontale.|The positive term locates the focal axis. The square of half the focal distance equals the sum of the squared semiaxes. Both slopes have magnitude equal to the vertical semiaxis divided by the horizontal one.|El término positivo indica el eje focal. El cuadrado de la semidistancia focal es la suma de los cuadrados de los semiejes. Las pendientes tienen como módulo el cociente entre semieje vertical y horizontal.|Der positive Term zeigt die Brennpunktachse an. Das Quadrat des halben Brennpunktabstands ist die Summe der Halbachsenquadrate. Der Steigungsbetrag ist das Verhältnis der senkrechten zur waagerechten Halbachse.')
}
