import {laboratorio} from '../../laboratorio.mjs'
import {geometria} from '../../figure-scuola.mjs'
const t=String.raw
export default b=>{
 const {parte,serie:z,frazione:f,righe:r,dec,segno:sg}=laboratorio(b)
 const {figura}=geometria(b)
 const cerchio=Array.from({length:73},(_,i)=>[Math.cos(i*Math.PI/36)*3,Math.sin(i*Math.PI/36)*3].map(x=>x.toFixed(3)).join(',')).join(' ')
 parte('triangoli','Vincoli nei triangoli|Triangle constraints|Condiciones en triángulos|Bedingungen in Dreiecken',['angoli','triangoli','pitagora'])
 z(1,t`In un triangolo isoscele l’angolo al vertice è $\alpha$. Trova un angolo alla base.|An isosceles triangle has vertex angle $\alpha$. Find a base angle.|En un triángulo isósceles el ángulo del vértice es $\alpha$. Halla un ángulo de la base.|Ein gleichschenkliges Dreieck hat den Spitzenwinkel $\alpha$. Bestimme einen Basiswinkel.`,i=>{
  const a=26+8*i
  return [t`\alpha=${a}^\circ`,t`${90-a/2}^\circ`,t`2\beta+${a}^\circ=180^\circ`,t`2\beta=${180-a}^\circ`]
 },'I due angoli alla base si dividono in parti uguali l’ampiezza rimanente.|The base angles share the remaining angle sum equally.|Los ángulos de la base se reparten por igual la suma restante.|Die Basiswinkel teilen die restliche Winkelsumme zu gleichen Teilen.')
 z(2,'I lati di un triangolo sono $a,b,x$. Qual è il minimo intero possibile per $x$?|The side lengths are $a,b,x$. Find the smallest possible integer $x$.|Los lados miden $a,b,x$. Halla el mínimo entero posible para $x$.|Die Seitenlängen sind $a,b,x$. Bestimme die kleinste mögliche ganze Zahl $x$.',i=>{
  const a=4+i,d=8+2*i
  return [t`a=${a},\quad b=${d}`,String(d-a+1)]
 })
 z(3,'Trova l’altezza relativa alla base $b$ di un triangolo isoscele di lati uguali $s$.|Find the altitude to base $b$ of an isosceles triangle with equal sides $s$.|Halla la altura sobre la base $b$ de un triángulo isósceles con lados iguales $s$.|Bestimme die Höhe zur Basis $b$ im gleichschenkligen Dreieck mit Schenkellänge $s$.',i=>{
  const k=2+i
  return [t`b=${10*k},\quad s=${13*k}`,t`h=${12*k}`,t`\frac b2=${5*k}`,t`h^2=${13*k}^2-${5*k}^2=${144*k*k}`]
 },'L’altezza dimezza la base. Applica Pitagora usando il lato uguale come ipotenusa.|The altitude bisects the base. Use an equal side as the hypotenuse in Pythagoras’ theorem.|La altura divide la base por la mitad. Aplica Pitágoras con uno de los lados iguales como hipotenusa.|Die Höhe halbiert die Basis. Wende den Satz des Pythagoras mit einem Schenkel als Hypotenuse an.',
 figura('Base e altezza|Base and altitude|Base y altura|Basis und Höhe','0,0 5,0 2.5,5 0,0;2.5,0.5 3,0.5 3,0','2.5,-0.5,b;0.7,2.7,s;4.3,2.7,s;2.9,2,h',{tratteggi:'2.5,0 2.5,5'}))

 parte('scala','Similitudine e aree|Similarity and areas|Semejanza y áreas|Ähnlichkeit und Flächen',['similitudine','aree','poligoni'])
 z(1,'Un poligono convesso ha $D$ diagonali uscenti da un vertice. Quanti lati ha?|A convex polygon has $D$ diagonals from one vertex. How many sides does it have?|Un polígono convexo tiene $D$ diagonales desde un vértice. ¿Cuántos lados tiene?|Ein konvexes Vieleck hat $D$ Diagonalen von einer Ecke aus. Wie viele Seiten hat es?',i=>{
  const n=2+i
  return [t`D=${n}`,t`n=${n+3}`,t`D=n-1-2`,t`n=${n}+3`]
 },'Escludi il vertice scelto e i due adiacenti dal conteggio dei possibili estremi.|Exclude the chosen vertex and its two neighbours from the possible endpoints.|Excluye el vértice elegido y los dos adyacentes de los posibles extremos.|Die gewählte Ecke und beide Nachbarecken scheiden als Endpunkte aus.')
 z(2,'Un trapezio ha basi $a,b$ e area $A$. Trova l’altezza.|A trapezium has parallel sides $a,b$ and area $A$. Find its height.|Un trapecio tiene bases $a,b$ y área $A$. Halla la altura.|Ein Trapez hat parallele Seiten $a,b$ und Fläche $A$. Bestimme die Höhe.',i=>{
  const a=3+i,d=a+4,k=5+i
  return [t`a=${a},\quad b=${d},\quad A=${(a+d)*k/2}`,String(k)]
 })
 z(3,'Nel triangolo $ABC$, il segmento $DE$ parallelo a $BC$ delimita il triangolo minore $ADE$. Data l’area totale $S$, trova l’area del trapezio residuo.|In triangle $ABC$, segment $DE$ parallel to $BC$ cuts off triangle $ADE$. Given total area $S$, find the remaining trapezium area.|En el triángulo $ABC$, el segmento $DE$ paralelo a $BC$ delimita el triángulo menor $ADE$. Dada el área total $S$, halla el área restante del trapecio.|Im Dreieck $ABC$ trennt die Strecke $DE$ parallel zu $BC$ das Dreieck $ADE$ ab. Berechne aus der Gesamtfläche $S$ die Fläche des übrigen Trapezes.',i=>{
  const a=2+i,d=a+3,k=2+i%4
  return [t`AD=${a},\quad AB=${d},\quad S=${k*d*d}`,String(k*(d*d-a*a)),t`\frac{S_{ADE}}{S}=\left(\frac{${a}}{${d}}\right)^2`,t`S-S_{ADE}=${k*d*d}-${k*a*a}`]
 },'Le aree dei triangoli simili stanno nel rapporto dei quadrati dei lati omologhi. Sottrai la parte piccola dal totale.|The area ratio is the square of the corresponding side ratio. Subtract the small area from the total.|La razón de áreas es el cuadrado de la razón de lados correspondientes. Resta la menor del total.|Das Flächenverhältnis ist das Quadrat des Seitenverhältnisses. Ziehe die kleinere Fläche von der Gesamtfläche ab.',
 figura('Taglio parallelo|Parallel cut|Corte paralelo|Paralleler Schnitt','0,0 6,0 2,5 0,0;1,2.5 4,2.5','2,5.5,A;-0.4,-0.3,B;6.4,-0.3,C;0.5,2.5,D;4.5,2.5,E'))

 parte('settore','Misure nel cerchio|Circle measurements|Medidas del círculo|Maße am Kreis',['cerchio','settori'])
 z(1,'Dal raggio $r$ e dall’angolo al centro in gradi trova l’area del settore.|Given radius $r$ and central angle in degrees, find the sector area.|Dados el radio $r$ y el ángulo central en grados, halla el área del sector.|Berechne aus Radius $r$ und Mittelpunktswinkel in Grad die Sektorfläche.',i=>{
  const a=6+6*i,d=30+15*i
  return [t`r=${a},\quad\alpha=${d}^\circ`,t`${f(a*a*d,360)}\pi`,t`S=\pi\cdot ${a*a}`,t`S_\alpha=\frac{${d}}{360}S`]
 },'La quota di area è la stessa dell’angolo rispetto al giro completo.|The area fraction is the angle fraction of a full turn.|La fracción de área coincide con la fracción de vuelta.|Der Flächenanteil entspricht dem Winkelanteil am Vollkreis.')
 z(2,'Un settore di raggio $r$ ha arco lungo $L$. Trova il perimetro del settore.|A sector of radius $r$ has arc length $L$. Find its perimeter.|Un sector de radio $r$ tiene arco de longitud $L$. Halla su perímetro.|Ein Sektor mit Radius $r$ hat die Bogenlänge $L$. Bestimme seinen Umfang.',i=>{
  const a=3+i,d=a+1
  return [t`r=${a},\quad L=${d}\pi`,t`${d}\pi+${2*a}`]
 })
 z(3,'Una corda dista $d$ dal centro di un cerchio di raggio $r$. Trova la sua lunghezza.|A chord lies at distance $d$ from the centre of a circle of radius $r$. Find its length.|Una cuerda dista $d$ del centro de un círculo de radio $r$. Halla su longitud.|Eine Sehne hat Abstand $d$ vom Mittelpunkt eines Kreises mit Radius $r$. Bestimme ihre Länge.',i=>{
  const k=2+i
  return [t`d=${3*k},\quad r=${5*k}`,t`c=${8*k}`,t`\left(\frac c2\right)^2=${5*k}^2-${3*k}^2=${16*k*k}`,t`c=2\cdot ${4*k}`]
 },'La perpendicolare dal centro divide la corda a metà. Raddoppia il cateto calcolato con Pitagora.|The perpendicular from the centre bisects the chord. Double the leg found by Pythagoras’ theorem.|La perpendicular desde el centro biseca la cuerda. Duplica el cateto obtenido con Pitágoras.|Das Lot vom Mittelpunkt halbiert die Sehne. Verdopple die mit dem Satz des Pythagoras berechnete Kathete.',
 figura('Distanza dalla corda|Distance to the chord|Distancia a la cuerda|Abstand zur Sehne',cerchio+';-2.4,1.8 2.4,1.8 0,0;0,1.4 0.4,1.4 0.4,1.8','0,2.2,c;-0.4,0.9,d;1.4,0.5,r;0,-0.45,O',{punti:'0,0',tratteggi:'0,0 0,1.8'}))

 parte('volumi','Volumi e conversioni|Volumes and conversions|Volúmenes y conversiones|Volumina und Umrechnungen',['volumi','unita-geometriche'])
 z(1,'Trova il volume in litri di un cubo di spigolo $a$ cm.|Find the volume in litres of a cube with edge $a$ cm.|Halla el volumen en litros de un cubo de arista $a$ cm.|Bestimme das Volumen eines Würfels mit Kantenlänge $a$ cm in Litern.',i=>{
  const a=15+5*i
  return [t`a=${a}`,t`${dec(a**3/1000)}\,\mathrm L`,t`V=${a**3}\,\mathrm{cm}^3`,t`1\,\mathrm L=1000\,\mathrm{cm}^3`]
 },'Eleva al cubo la lunghezza in centimetri, poi dividi per mille.|Cube the length in centimetres and divide by one thousand.|Eleva al cubo la longitud en centímetros y divide por mil.|Berechne die dritte Potenz der Länge in Zentimetern und teile durch tausend.')
 z(2,'Una piramide a base quadrata ha volume $V$ e altezza $h$. Trova il lato della base.|A square pyramid has volume $V$ and height $h$. Find the base edge.|Una pirámide de base cuadrada tiene volumen $V$ y altura $h$. Halla el lado de la base.|Eine quadratische Pyramide hat Volumen $V$ und Höhe $h$. Bestimme die Grundkante.',i=>{
  const a=3+i,h=6+3*i
  return [t`V=${h*a*a/3},\quad h=${h}`,String(a)]
 })
 z(3,'Una sfera di raggio $r$ è inscritta in un cilindro retto. Trova il volume interno al cilindro ed esterno alla sfera.|A sphere of radius $r$ is inscribed in a right cylinder. Find the volume inside the cylinder but outside the sphere.|Una esfera de radio $r$ está inscrita en un cilindro recto. Halla el volumen interior al cilindro y exterior a la esfera.|Eine Kugel mit Radius $r$ ist einem geraden Zylinder einbeschrieben. Berechne das Volumen zwischen Zylinder und Kugel.',i=>{
  const a=2+i
  return [t`r=${a}`,t`${f(2*a**3,3)}\pi`,t`V_c=\pi\cdot ${a}^2\cdot ${2*a}`,t`V_s=\frac43\pi\cdot ${a}^3`]
 },'Il cilindro ha altezza pari al diametro e lo stesso raggio della sfera. Sottrai il volume della sfera.|The cylinder height equals the diameter and its radius equals the sphere radius. Subtract the sphere volume.|La altura es el diámetro y los radios coinciden. Resta el volumen de la esfera.|Die Zylinderhöhe entspricht dem Durchmesser und die Radien sind gleich. Ziehe das Kugelvolumen ab.',
 figura('Sezione assiale|Axial section|Sección axial|Axialschnitt',cerchio+';-3,-3 3,-3 3,3 -3,3 -3,-3;0,0 3,0','1.5,0.4,r;3.5,0,2r',{punti:'0,0'}))

 parte('coordinate','Punti e luoghi|Points and loci|Puntos y lugares|Punkte und Ortslinien',['coordinate','luoghi'])
 z(1,'Trova il punto medio del segmento.|Find the midpoint of the segment.|Halla el punto medio del segmento.|Bestimme den Mittelpunkt der Strecke.',i=>{
  const a=2+i,d=3+i%3
  return [t`A=(-${a},${d}),\quad B=(${3*a},${d+2})`,t`(${a},${d+1})`,t`x_M=\frac{-${a}+${3*a}}2`,t`y_M=\frac{${d}+${d+2}}2`]
 },'Fai la media separatamente per le ascisse e per le ordinate.|Average the horizontal and vertical coordinates separately.|Calcula por separado las medias de las abscisas y las ordenadas.|Bilde die Mittelwerte beider Koordinaten getrennt.')
 z(2,'Trova la distanza esatta dei punti.|Find the exact distance between the points.|Halla la distancia exacta entre los puntos.|Bestimme den exakten Abstand der Punkte.',i=>{
  const a=2+i
  return [t`A=(1,-2),\quad B=(${1+a},${2*a-2})`,t`${a}\sqrt5`]
 })
 z(3,'Trova il punto sull’asse orizzontale equidistante da $A$ e $B$.|Find the point on the horizontal axis equidistant from $A$ and $B$.|Halla el punto del eje horizontal equidistante de $A$ y $B$.|Bestimme den Punkt auf der waagerechten Achse mit gleichem Abstand von $A$ und $B$.',i=>{
  const a=2+i,d=3+i%4
  return [t`A=(${a},${2*d}),\quad B=(${a+d},-${d})`,t`(${a-d},0)`,t`u=x-${a},\quad u^2+${4*d*d}=(u-${d})^2+${d*d}`,t`${2*d}u=-${2*d*d}\Rightarrow u=-${d}`]
 },'Usa ordinata nulla e uguaglia i quadrati delle distanze. Lo spostamento orizzontale dal primo punto semplifica i calcoli.|Set the vertical coordinate to zero and equate squared distances. Use the horizontal offset from the first point.|Pon la ordenada igual a cero e iguala las distancias al cuadrado. Usa el desplazamiento horizontal desde el primer punto.|Setze die zweite Koordinate gleich null und die Abstandsquadrate gleich. Nutze den waagerechten Versatz zum ersten Punkt.')

 parte('rette','Rette e distanze|Lines and distances|Rectas y distancias|Geraden und Abstände',['rette','parallelismo'])
 z(1,'Trova l’intersezione con l’asse orizzontale.|Find the horizontal intercept.|Halla el corte con el eje horizontal.|Bestimme den Schnittpunkt mit der waagerechten Achse.',i=>{
  const a=2+i,d=3+i%3
  return [t`${d}x-2y+${a*d}=0`,t`(-${a},0)`,t`y=0\Rightarrow ${d}x=-${a*d}`]
 },'Sull’asse orizzontale la seconda coordinata è nulla.|On the horizontal axis the second coordinate is zero.|En el eje horizontal la segunda coordenada es cero.|Auf der waagerechten Achse ist die zweite Koordinate null.')
 z(2,'Trova la perpendicolare alla retta data passante per $P$.|Find the line through $P$ perpendicular to the given line.|Halla la perpendicular a la recta dada que pasa por $P$.|Bestimme die Senkrechte zur gegebenen Geraden durch $P$.',i=>{
  const a=2+i,d=3+i%3
  return [t`y=${a}x+3,\quad P=(${a},${d})`,t`x+${a}y=${a*(d+1)}`]
 })
 z(3,'Trova la distanza di $P$ dalla retta.|Find the distance from $P$ to the line.|Halla la distancia de $P$ a la recta.|Bestimme den Abstand von $P$ zur Geraden.',i=>{
  const a=3+i,d=2+i%4
  return [t`P=(-${a},${d}),\quad 3x-4y=${a}`,f(4*(a+d),5),t`\sqrt{3^2+(-4)^2}=5`,t`\frac{|-${3*a}-${4*d}-${a}|}{5}`]
 },'Valuta il primo membro della forma implicita con tutti i termini a sinistra. Dividi il valore assoluto per la lunghezza della normale.|Evaluate the line expression with all terms on the left. Divide its absolute value by the length of the normal vector.|Evalúa la expresión con todos los términos a la izquierda. Divide su valor absoluto por la longitud del vector normal.|Bringe alle Terme nach links und setze den Punkt ein. Teile den Betrag durch die Länge des Normalenvektors.')

 parte('circonferenze','Centro, raggio e intersezioni|Centre, radius and intersections|Centro, radio e intersecciones|Mittelpunkt, Radius und Schnittpunkte',['circonferenza-cartesiana','intersezioni-circonferenza'])
 z(1,'Determina centro e raggio.|Find the centre and radius.|Halla el centro y el radio.|Bestimme Mittelpunkt und Radius.',i=>{
  const a=2+i,d=3+i%4
  return [t`x^2+y^2-${2*a}x+${2*d}y=${2*a+1}`,t`C=(${a},-${d}),\quad r=\sqrt{${(a+1)**2+d*d}}`,t`(x-${a})^2+(y+${d})^2=${2*a+1}+${a*a}+${d*d}`]
 },'Completa entrambi i quadrati aggiungendo i termini mancanti a destra.|Complete both squares by adding the missing terms on the right.|Completa ambos cuadrados añadiendo los términos necesarios a la derecha.|Ergänze beide Quadrate und addiere rechts die fehlenden Terme.')
 z(2,'Trova i due punti con l’ascissa assegnata.|Find both points with the given horizontal coordinate.|Halla los dos puntos con la abscisa dada.|Bestimme beide Punkte mit der vorgegebenen ersten Koordinate.',i=>{
  const k=2+i
  return [t`x^2+(y-2)^2=${25*k*k},\quad x=-${4*k}`,t`(-${4*k},${2-3*k}),\quad (-${4*k},${2+3*k})`]
 })
 z(3,'La circonferenza ha centro $C$ ed è tangente alla retta data. Trova la sua area interna.|A circle with centre $C$ is tangent to the given line. Find the enclosed area.|La circunferencia de centro $C$ es tangente a la recta dada. Halla el área interior.|Der Kreis mit Mittelpunkt $C$ berührt die gegebene Gerade. Bestimme seine Fläche.',i=>{
  const a=2+i,d=3+i%4
  return [t`C=(${a},${d}),\quad x+y+${a+d}=0`,t`${2*(a+d)**2}\pi`,t`r=\frac{${a}+${d}+${a+d}}{\sqrt2}`,t`S=\pi\frac{${2*(a+d)}^2}{2}`]
 },'Il raggio è la distanza del centro dalla tangente. Il quadrato nella formula dell’area elimina il radicale.|The radius equals the distance from the centre to the tangent. Squaring for the area removes the radical.|El radio es la distancia del centro a la tangente. El cuadrado de la fórmula del área elimina la raíz.|Der Radius ist der Abstand des Mittelpunkts zur Tangente. Das Quadrieren für die Fläche beseitigt die Wurzel.',
 figura('Raggio al punto di tangenza|Radius at the point of contact|Radio al punto de tangencia|Radius zum Berührpunkt',cerchio+';0,0 -2.1213,-2.1213;-4.2426,0 0,-4.2426','0,0.5,C;-2.55,-2.55,T;-0.6,-1.3,r',{punti:'0,0;-2.1213,-2.1213'}))

 parte('movimenti','Ordine delle trasformazioni|Order of transformations|Orden de las transformaciones|Reihenfolge der Abbildungen',['trasformazioni'])
 z(1,'Trasla $P$ del vettore $v$ e rifletti il risultato rispetto alla retta $y=x$.|Translate $P$ by vector $v$ and reflect the result across $y=x$.|Traslada $P$ con el vector $v$ y refleja el resultado respecto a $y=x$.|Verschiebe $P$ um den Vektor $v$ und spiegle das Ergebnis an $y=x$.',i=>{
  const a=3+i,d=2+i%4
  return [t`P=(${a},-1),\quad v=(2,${d})`,t`(${d-1},${a+2})`,t`P+v=(${a+2},${d-1})`,t`(x,y)\mapsto(y,x)`]
 },'Somma prima le coordinate del vettore. Solo dopo scambia le coordinate tra loro.|Add the vector coordinates first. Then swap the resulting coordinates.|Suma primero las coordenadas del vector y después intercambia las coordenadas resultantes.|Addiere zuerst die Vektorkoordinaten. Vertausche danach die erhaltenen Koordinaten.')
 z(2,'Applica alla circonferenza l’omotetia di centro l’origine e rapporto $k$. Trova il nuovo centro e il nuovo raggio.|Dilate the circle about the origin by factor $k$. Find the new centre and radius.|Aplica a la circunferencia la homotecia de centro el origen y razón $k$. Halla el nuevo centro y radio.|Strecke den Kreis vom Ursprung aus mit Faktor $k$. Bestimme den neuen Mittelpunkt und Radius.',i=>{
  const a=3+i,d=2+i%4
  return [t`C=(${a},-2),\quad r=${d},\quad k=${d}`,t`C'=(${a*d},-${2*d}),\quad r'=${d*d}`]
 })
 z(3,'Ruota $P$ di un quarto di giro antiorario attorno a $C$. Trova il punto finale.|Rotate $P$ a quarter turn anticlockwise about $C$. Find the final point.|Gira $P$ un cuarto de vuelta en sentido antihorario alrededor de $C$. Halla el punto final.|Drehe $P$ um eine Vierteldrehung gegen den Uhrzeigersinn um $C$. Bestimme den Bildpunkt.',i=>{
  const a=2+i,d=3+i%3
  return [t`P=(${a+d},${a+1}),\quad C=(${a},${a})`,t`P'=(${a-1},${a+d})`,t`P-C=(${d},1)`,t`(${d},1)\mapsto(-1,${d})`,t`P'=C+(-1,${d})`]
 },'Porta il centro nell’origine. Scambia le coordinate e cambia segno alla nuova prima coordinata. Riaggiungi il centro.|Move the centre to the origin. Swap coordinates and negate the new first coordinate. Add the centre back.|Lleva el centro al origen. Intercambia las coordenadas y cambia el signo de la nueva primera coordenada. Vuelve a sumar el centro.|Verschiebe das Zentrum in den Ursprung. Vertausche die Koordinaten und negiere die neue erste. Addiere das Zentrum wieder.',
 figura('Quarto di giro|Quarter turn|Cuarto de vuelta|Vierteldrehung','0,0 4,1;0,0 -1,4;0.6,0.15 0.45,0.75 -0.15,0.6','0,-0.5,C;4.4,1,P;-1,4.5,P′',{punti:'0,0;4,1;-1,4'}))

 parte('regioni','Intersezioni di semipiani|Intersections of half-planes|Intersecciones de semiplanos|Schnittmengen von Halbebenen',['regioni'])
 z(1,'Quale dei tre punti soddisfa entrambe le condizioni?|Which point meets both conditions?|¿Qué punto cumple ambas condiciones?|Welcher Punkt erfüllt beide Bedingungen?',i=>{
  const a=2+i,d=4+i%3,k=i%3
  const p=[t`(${a},${d-1})`,t`(${a+1},${d})`,t`(${a-1},${d-1})`]
  return [r(t`x\ge ${a},\quad y<${d}`,t`A=${p[k]},\ B=${p[(k+1)%3]},\ C=${p[(k+2)%3]}`),'ACB'[k],t`${a}\ge ${a},\quad ${d-1}<${d}`,p[0]]
 },'Il bordo verticale è incluso, quello orizzontale è escluso. Ogni punto deve superare entrambi i controlli.|The vertical boundary is included and the horizontal one excluded. A point must pass both tests.|El borde vertical está incluido y el horizontal excluido. El punto debe cumplir ambas condiciones.|Der senkrechte Rand gehört dazu, der waagerechte bleibt ausgeschlossen. Beide Bedingungen müssen gelten.')
 z(2,'Quanti punti a coordinate intere appartengono alla regione?|How many lattice points are in the region?|¿Cuántos puntos de coordenadas enteras hay en la región?|Wie viele Gitterpunkte liegen in der Region?',i=>{
  const a=2+i,d=3+i%4
  return [t`-1<x\le ${a},\quad 1\le y<${d}`,String((a+1)*(d-1))]
 })
 z(3,'Trova l’area della regione delimitata dai tre semipiani.|Find the area of the region bounded by the three half-planes.|Halla el área de la región limitada por los tres semiplanos.|Bestimme die Fläche des Gebiets, das die drei Halbebenen einschließen.',i=>{
  const a=2+i,d=3+i%4,k=3+i
  return [t`x\ge ${a},\quad y\ge ${d},\quad x+2y\le ${a+2*d+2*k}`,t`S=${k*k}`,t`u=x-${a}\ge0,\quad v=y-${d}\ge0`,t`u+2v\le ${2*k}`,t`S=\frac{${2*k}\cdot ${k}}2`]
 },'Usa il vertice retto come origine. Gli intercetti della retta obliqua danno i due cateti del triangolo.|Use the right-angle vertex as the origin. The intercepts of the sloping line give the legs of the triangle.|Usa el vértice recto como origen. Los cortes de la recta oblicua indican los dos catetos.|Lege den Ursprung in den rechten Winkel. Die Achsenabschnitte der schrägen Geraden liefern die Katheten.',
 figura('Regione triangolare|Triangular region|Región triangular|Dreiecksgebiet','0,0 6,0 0,3 0,0;0,0.5 0.5,0.5 0.5,0','6.7,-0.4,u;-0.4,3.8,v;2,1,S',{frecce:'-0.8,0,6.8,0;0,-0.8,0,3.8',punti:'0,0;6,0;0,3'}))
}
