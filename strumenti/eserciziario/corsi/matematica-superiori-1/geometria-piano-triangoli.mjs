import {geometria} from '../../figure-scuola.mjs'
export default function(b) {
 const {parte}=b,{figura:F,serie:s}=geometria(b),T=String.raw
 const segmento=F('Tre punti allineati|Three collinear points|Tres puntos alineados','0,0 8,0','0,-0.51,A;3,-0.51,B;8,-0.51,C',{punti:'0,0;3,0;8,0'})
 const medio=F('M è il punto medio di AB|M is the midpoint of AB|M es el punto medio de AB','0,0 9,0;1.5,-0.14 1.5,0.14;4.5,-0.14 4.5,0.14','0,-0.51,A;3,-0.51,M;6,-0.51,B;9,-0.51,C',{punti:'0,0;3,0;6,0;9,0'})
 parte('segmenti','Somma e differenza di segmenti|Adding and subtracting segments|Suma y diferencia de segmentos',['concetti'])
 s(segmento,1,'In centimetri, trovare la lunghezza totale $AC$ con $B$ interno al segmento.|In centimeters, find the total length $AC$ with $B$ inside the segment.|En centímetros, hallar la longitud total $AC$ con $B$ interior al segmento.',
  'AB BC','7 12;3.5 9;6 8.5;2.5 5.5;8 11;16 18;5.5 7','lAC',(a,b)=>a+b,
  [T`AC=@1+@2`,T`12{,}5-7=5{,}5`],
  'Le due parti si incontrano solo in B. Si sommano le loro lunghezze e si controlla che, togliendo la seconda, resti la prima.|The two parts meet only at B. Add their lengths and check that subtracting the second gives the first.|Las dos partes solo coinciden en B. Se suman sus longitudes y se comprueba que al restar la segunda queda la primera.')
 s(segmento,1,'Il punto B è fra A e C. Ricavare $BC$ dalle lunghezze in centimetri.|Point B lies between A and C. Find $BC$ from the lengths in centimeters.|El punto B está entre A y C. Hallar $BC$ a partir de las longitudes en centímetros.',
  'AC AB','19 8;27 12.5;38 16;8.5 2.5;14.2 6.7;63 28','lBC',(c,a)=>c-a)
 s(medio,2,'M è il punto medio di AB e C è oltre B. Calcolare $MC$ con i dati in centimetri.|M is the midpoint of AB and C lies beyond B. Find $MC$ with lengths in centimeters.|M es el punto medio de AB y C está más allá de B. Calcular $MC$ con los datos en centímetros.',
  'AB AC','12 25;15 21;18 30;10 17;8.4 12;13 23.5','lMC',(a,c)=>c-a/2)
 s(medio,3,'I punti sono in ordine A, M, B, C e $AM=MB$. Dati $AC$ e $MC$ in centimetri, trovare $AB$ e $BC$.|The points are in order A, M, B, C with $AM=MB$. Given $AC$ and $MC$ in centimeters, find $AB$ and $BC$.|Los puntos están en orden A, M, B, C con $AM=MB$. Dados $AC$ y $MC$ en centímetros, hallar $AB$ y $BC$.',
  'AC MC','28 17;37 23;25 15.5;54 32;16.5 12;31 22;42 26','lAB lBC',(c,m)=>[2*(c-m),2*m-c],
  [T`AM=@1-@2`,T`AB=2\cdot16=32`,T`BC=42-32`,T`MC=16+10=26`],
  'I segmenti AC e MC hanno in comune tutto il tratto da M a C. La differenza è metà di AB. Si controlla il risultato ricostruendo MC.|AC and MC share the entire stretch from M to C. Their difference is half of AB. Check by reconstructing MC.|AC y MC comparten todo el tramo de M a C. La diferencia es la mitad de AB. Se comprueba reconstruyendo MC.')

 const retto=F('Un angolo retto diviso in due|A right angle split in two|Un ángulo recto dividido en dos','0,4 0,0 6,0;0,0 5,3.8;0,0.4 0.4,0.4 0.4,0','2.1,0.49,α;0.84,1.88,β')
 const opposti=F('Due rette incidenti in O|Two lines meeting at O|Dos rectas secantes en O','-4,0 4,0;-3,-2.4 3,2.4','1.65,0.45,α;-0.38,1.05,β;-1.65,-0.73,γ;0.55,-1.34,O',{punti:'0,0'})
 parte('angoli','Angoli complementari, supplementari e opposti|Complementary, supplementary and vertically opposite angles|Ángulos complementarios, suplementarios y opuestos por el vértice',['regole'])
 s(retto,1,'Calcolare il complemento di $\\alpha$ dato in gradi.|Find the complement of $\\alpha$ given in degrees.|Calcular el complemento de $\\alpha$ dado en grados.',
  T`\alpha`,'18;26;37;43;61;72;34',T`a\beta`,a=>90-a,
  [T`\alpha+\beta=90^\circ`,T`\beta=90^\circ-34^\circ`,T`34^\circ+56^\circ=90^\circ`],
  'I due angoli riempiono un angolo retto. La misura mancante si ottiene sottraendo la parte nota da novanta gradi.|The two angles fill a right angle. Subtract the known measure from ninety degrees to find the other part.|Los dos ángulos forman un ángulo recto. Se resta la medida conocida de noventa grados para hallar la otra parte.')
 s(opposti,2,T`Sono dati i gradi di $\gamma$. Trovare $\alpha$ e l’angolo adiacente $\beta$.|Given $\gamma$ in degrees, find $\alpha$ and the adjacent angle $\beta$.|Dado $\gamma$ en grados, hallar $\alpha$ y el ángulo adyacente $\beta$.`,
  T`\gamma`,'29;41;53;66;77;82',T`a\alpha a\beta`,g=>[g,180-g])
 s(retto,2,T`In un angolo retto si ha $\beta=k\alpha$. Trovare entrambi gli angoli.|In a right angle, $\beta=k\alpha$. Find both angles.|En un ángulo recto se cumple $\beta=k\alpha$. Hallar ambos ángulos.`,
  'k','2;3;4;5;8;9',T`a\alpha a\beta`,k=>[90/(k+1),90*k/(k+1)])
 s(opposti,3,T`L’angolo $\beta$ supera $\gamma$ di $d$ gradi. Ricavare $\alpha$ e $\beta$.|Angle $\beta$ exceeds $\gamma$ by $d$ degrees. Find $\alpha$ and $\beta$.|El ángulo $\beta$ supera a $\gamma$ en $d$ grados. Hallar $\alpha$ y $\beta$.`,
  'd','22;38;46;68;92;105;74',T`a\alpha a\beta`,d=>[(180-d)/2,(180+d)/2],
  [T`\gamma=\alpha,\quad\beta=\alpha+74^\circ`,T`2\alpha+74^\circ=180^\circ`,T`\alpha=\frac{106^\circ}{2}=53^\circ`,T`\beta=53^\circ+74^\circ`],
  'Gli angoli opposti al vertice sono uguali. Sostituendo l’angolo maggiore con quello minore più la differenza, la somma contiene due volte il minore.|Vertically opposite angles are equal. Write the larger angle as the smaller one plus the difference. Their sum then contains twice the smaller angle.|Los ángulos opuestos por el vértice son iguales. Al escribir el mayor como el menor más la diferencia, la suma contiene dos veces el menor.')

 const tri=F('Triangolo ABC|Triangle ABC|Triángulo ABC','0,0 7,0 2.7,3.6 0,0','-0.18,-0.51,A;7.18,-0.51,B;2.7,3.89,C',{poligoni:'0,0 7,0 2.7,3.6'})
 const est=F('Lato AB prolungato fino a D|Side AB extended to D|Lado AB prolongado hasta D','0,0 9,0;0,0 2.2,3.6 5.5,0','0,-0.56,A;5.5,-0.56,B;2.2,3.9,C;9,-0.56,D;6.04,0.79,ε',{punti:'9,0'})
 parte('interni','Angoli interni ed esterni di un triangolo|Interior and exterior angles of a triangle|Ángulos interiores y exteriores de un triángulo',['esempi'])
 s(tri,1,'Dati in gradi gli angoli in A e B, trovare l’angolo in C.|Given the angles at A and B in degrees, find the angle at C.|Dados los ángulos en A y B en grados, hallar el ángulo en C.',
  T`\widehat{A} \widehat{B}`,'64 53;41 39;73 50;55 72;35 49;67 28',T`a\widehat{C}`,(a,b)=>180-a-b)
 s(est,2,T`Calcolare l’angolo esterno $\varepsilon=\angle CBD$ dagli angoli in A e C dati in gradi.|Find the exterior angle $\varepsilon=\angle CBD$ from the angles at A and C given in degrees.|Hallar el ángulo exterior $\varepsilon=\angle CBD$ a partir de los ángulos en A y C dados en grados.`,
  T`\widehat{A} \widehat{C}`,'55 68;60 42;82 31;79 65;28 78;37 64;48 73',T`a\varepsilon`,(a,c)=>a+c,
  [T`\widehat B=180^\circ-(48^\circ+73^\circ)=59^\circ`,T`\varepsilon=180^\circ-59^\circ`,T`\varepsilon=48^\circ+73^\circ`],
  'L’angolo esterno completa l’angolo in B fino a un angolo piatto. Si ottiene lo stesso valore sommando i due interni non adiacenti.|The exterior angle and the angle at B form a straight angle. Adding the two remote interior angles gives the same result.|El ángulo exterior completa con el ángulo en B un ángulo llano. Se obtiene el mismo valor sumando los dos interiores no adyacentes.')
 s(est,2,T`Conoscendo in gradi $\varepsilon$ e l’angolo in A, calcolare gli angoli interni in B e C.|Given $\varepsilon$ and the angle at A in degrees, find the interior angles at B and C.|Dados $\varepsilon$ y el ángulo en A en grados, calcular los ángulos interiores en B y C.`,
  T`\varepsilon \widehat{A}`,'110 42;136 53;124 65;150 63;103 49;141 72',T`a\widehat{B} a\widehat{C}`,(e,a)=>[180-e,e-a])
 s(tri,3,T`Gli angoli in A, B e C sono proporzionali ad $a,b,c$ in quest’ordine. Calcolare le tre misure.|Angles at A, B and C are proportional to $a,b,c$ in order. Find all three measures.|Los ángulos en A, B y C son proporcionales a $a,b,c$ en ese orden. Hallar las tres medidas.`,
  'a b c','3 2 5;4 3 5;3 4 8;7 5 6;5 4 11;8 7 9;6 4 5',T`a\widehat{A} a\widehat{B} a\widehat{C}`,(a,b,c)=>[a,b,c].map(x=>180*x/(a+b+c)),
  [T`(6+4+5)x=180^\circ`,T`x=\frac{180^\circ}{15}=12^\circ`,T`6x=72^\circ,\quad4x=48^\circ,\quad5x=60^\circ`,T`72^\circ+48^\circ+60^\circ=180^\circ`],
  'Il totale è diviso in quindici parti uguali. Si trova l’ampiezza di una parte e la si moltiplica per ciascun coefficiente.|Divide the total into fifteen equal parts. Find the size of one part and multiply it by each coefficient.|El total se divide en quince partes iguales. Se halla la amplitud de una parte y se multiplica por cada coeficiente.')


 const med=F('Mediana CM|Median CM|Mediana CM','0,0 8,0 2,3.8 0,0;2,3.8 4,0;2,-0.13 2,0.13;6,-0.13 6,0.13','0,-0.41,A;8,-0.41,B;2,4.14,C;4,-0.41,M')
 const bis=F('Bisettrice CD|Angle bisector CD|Bisectriz CD','0,0 8,0 3,4 0,0;3,4 3.50781,0','0,-0.4,A;8,-0.4,B;3,4.29,C;3.51,-0.4,D')
 const al=F('Altezza CH|Altitude CH|Altura CH','0,0 7,0 2.5,4 0,0;2.5,0.34 2.84,0.34 2.84,0','0,-0.51,A;7,-0.51,B;2.5,4.3,C;2.5,-0.51,H',{tratteggi:'2.5,4 2.5,0'})
 const due=F('Corrispondenza fra i vertici|Corresponding vertices|Correspondencia de vértices','0,0 4,0 1.5,2.4 0,0;6,0 10,0 8.5,2.4 6,0;2,-0.16 2,0.16;8,-0.16 8,0.16','0,-0.61,A;4,-0.61,B;1.5,2.78,C;6,-0.61,E;10,-0.61,D;8.5,2.78,F')
 parte('segmenti-notevoli','Mediana, altezza, bisettrice e congruenza|Medians, altitudes, angle bisectors and congruence|Mediana, altura, bisectriz y congruencia',['segmenti-triangolo','metodo','controlli'])
 s(med,1,'CM è mediana. Con le lunghezze date in centimetri, trovare il perimetro di ACM.|CM is a median. Use the lengths in centimeters to find the perimeter of ACM.|CM es mediana. Con las medidas dadas en centímetros, hallar el perímetro de ACM.',
  'AB AC CM','16 7 6;20 11 8;24 10 9;18 8 7;14 5 6;26 12 9;22 9 8','lP_{ACM}',(a,b,c)=>a/2+b+c,
  [T`AM=\frac{@1}{2}`,T`P_{ACM}=AM+AC+CM`,T`P_{ACM}=11+9+8`],
  'La mediana arriva nel punto medio della base. Al perimetro del triangolo piccolo partecipa solo metà della base iniziale.|The median reaches the midpoint of the base. Only half the original base contributes to the smaller triangle’s perimeter.|La mediana llega al punto medio de la base. Solo la mitad de la base inicial forma parte del perímetro del triángulo pequeño.')
 s(al,2,T`CH è l’altezza interna. Date in gradi le ampiezze in A e B, trovare $\angle ACH$ e $\angle HCB$.|CH is an interior altitude. Given the angles at A and B in degrees, find $\angle ACH$ and $\angle HCB$.|CH es una altura interior. Dados en grados los ángulos en A y B, hallar $\angle ACH$ y $\angle HCB$.`,
  T`\widehat{A} \widehat{B}`,'64 38;27 66;32 56;53 27;81 34;45 39',T`a\angle{ACH} a\angle{HCB}`,(a,b)=>[90-a,90-b])
 s(bis,2,T`CD è la bisettrice interna. Dai dati in gradi ricavare $\angle ACD$ e $\angle ADC$.|CD is the internal angle bisector. Use the data in degrees to find $\angle ACD$ and $\angle ADC$.|CD es la bisectriz interior. A partir de los datos en grados, hallar $\angle ACD$ y $\angle ADC$.`,
  T`\widehat{A} \widehat{C}`,'54 68;48 86;63 72;35 98;66 52;43 71',T`a\angle{ACD} a\angle{ADC}`,(a,c)=>[c/2,180-a-c/2])
 s(due,3,T`Si ha $AB=DE$, $AC=DF$ e $\widehat A=\widehat D$. Dal perimetro di ABC e dalle lunghezze in centimetri trovare $EF$ e la somma $BC+EF$.|Given $AB=DE$, $AC=DF$ and $\widehat A=\widehat D$, use the perimeter of ABC and lengths in centimeters to find $EF$ and the sum $BC+EF$.|Se cumple $AB=DE$, $AC=DF$ y $\widehat A=\widehat D$. Con el perímetro de ABC y las longitudes en centímetros, hallar $EF$ y la suma $BC+EF$.`,
  'P_{ABC} DE AC','25 10 7;37 15 10;42 16 11;49 19 14;30 12 8;55 25 14;34 14 9','lEF lBC+EF',(p,d,a)=>[p-d-a,2*(p-d-a)],
  [T`AB=DE=14,\quad DF=AC=9`,T`\triangle ABC\cong\triangle DEF`,T`BC=34-14-9=11`,T`EF=BC,\quad BC+EF=2\cdot11`],
  'L’angolo noto è compreso fra i due lati noti. Per il criterio lato, angolo, lato i triangoli sono congruenti e i lati opposti agli angoli dati sono uguali.|The given angle lies between the two known sides. Side-angle-side congruence gives equal sides opposite the given angles.|El ángulo conocido está comprendido entre los dos lados conocidos. Por el criterio lado, ángulo, lado los triángulos son congruentes y los lados opuestos a esos ángulos son iguales.')

 const iso=F('Triangolo isoscele di base AB|Isosceles triangle with base AB|Triángulo isósceles de base AB','0,0 7,0 3.5,4.3 0,0;1.57,2.3 1.93,2;5.07,2 5.43,2.3','0,-0.44,A;7,-0.44,B;3.5,4.59,C',{poligoni:'0,0 7,0 3.5,4.3'})
 parte('isoscele','Angoli e lati del triangolo isoscele|Angles and sides of an isosceles triangle|Ángulos y lados del triángulo isósceles',['problemi','isoscele-converso','applicazioni'])
 s(iso,1,T`Si ha $AC=BC$. Trovare gli angoli alla base se l’angolo al vertice è dato in gradi.|Given $AC=BC$, find the base angles from the vertex angle in degrees.|Se cumple $AC=BC$. Hallar los ángulos de la base a partir del ángulo del vértice en grados.`,
  T`\widehat{C}`,'28;43;66;81;112;136;74',T`a\widehat{A}=\widehat{B}`,c=>(180-c)/2,
  [T`\widehat A+\widehat B=180^\circ-74^\circ`,T`2\widehat A=106^\circ`,T`\widehat A=\frac{106^\circ}2`],
  'I lati uguali hanno angoli opposti uguali. Tolto l’angolo al vertice, i due angoli alla base si dividono in parti uguali i gradi rimasti.|Equal sides have equal opposite angles. Subtract the vertex angle, then divide the remaining degrees equally between the base angles.|A lados iguales se oponen ángulos iguales. Al restar el ángulo del vértice se reparten por igual los grados restantes entre los dos ángulos de la base.')
 s(iso,2,T`Gli angoli in A e B sono uguali. Trovare $BC$ dal perimetro e dalla base in centimetri.|The angles at A and B are equal. Find $BC$ from the perimeter and base in centimeters.|Los ángulos en A y B son iguales. Hallar $BC$ a partir del perímetro y la base en centímetros.`,
  'P AB','43 13;50 16;69 23;85 35;40 18;52 21','lBC',(p,b)=>(p-b)/2)
 s(iso,2,'Ogni lato congruente supera la base di $d$ centimetri. Dal perimetro in centimetri ricavare la base.|Each equal side exceeds the base by $d$ centimeters. Use the perimeter in centimeters to find the base.|Cada lado igual supera a la base en $d$ centímetros. A partir del perímetro en centímetros, hallar la base.',
  'P d','32 4;41 7;50 4;62 10;59 7;91 8','lAB',(p,d)=>(p-2*d)/3)
 s(iso,3,T`La base è $AB=k\cdot AC$ con $AC=BC$. Dal perimetro in centimetri ricavare i due lati distinti.|The base is $AB=k\cdot AC$ with $AC=BC$. Use the perimeter in centimeters to find the two distinct lengths.|La base es $AB=k\cdot AC$ con $AC=BC$. Con el perímetro en centímetros, hallar las dos longitudes distintas.`,
  'P k','35 1.5;45 0.5;55 0.75;64 1.2;76 1.8;70 0.8;52 1.25','lAC lAB',(p,k)=>[p/(2+k),k*p/(2+k)],
  [T`P=2AC+1{,}25AC=3{,}25AC`,T`AC=\frac{52}{3{,}25}=16`,T`AB=1{,}25\cdot16`,T`16+16+20=52`],
  'Scelto il lato obliquo come unità, il perimetro contiene due lati interi e un altro lato moltiplicato per il fattore dato. La somma finale verifica il perimetro.|Taking one equal side as the unit gives two whole units plus the given multiple for the base. Check by adding the three lengths.|Si se toma un lado igual como unidad, el perímetro contiene dos unidades más el múltiplo dado para la base. La suma final comprueba el perímetro.')


 parte('costruzione','Quando si può costruire il triangolo|When a triangle can be constructed|Cuándo se puede construir el triángulo',['disuguaglianza','applicazioni'])
 s(tri,1,'I lati AB e BC misurano un numero intero di centimetri. Trovare la minima lunghezza intera possibile di AC, in centimetri.|AB and BC measure whole numbers of centimeters. Find the smallest possible integer length of AC in centimeters.|AB y BC miden números enteros de centímetros. Hallar la menor longitud entera posible de AC en centímetros.',
  'AB BC','8 13;7 11;10 17;24 15;27 17;18 23;13 19','lAC_{\\min}',(a,b)=>Math.abs(a-b)+1,
  [T`|AB-BC|<AC<AB+BC`,T`|13-19|<AC<13+19`,T`6<AC<32`],
  'Una lunghezza di sei centimetri allineerebbe i vertici. Il primo intero ammesso supera di uno la differenza in valore assoluto.|A length of six centimeters would put the vertices on one line. The first allowed integer is one more than the absolute difference.|Una longitud de seis centímetros alinearía los vértices. El primer entero admisible supera en uno la diferencia en valor absoluto.')
 s(tri,2,'Dati AC e BC in centimetri, trovare il massimo perimetro intero possibile, con AB intero.|Given AC and BC in centimeters, find the largest possible integer perimeter with integer AB.|Dados AC y BC en centímetros, hallar el mayor perímetro entero posible con AB entero.',
  'AC BC','13 5;19 15;24 21;7 10;15 22;36 25','lP_{\\max}',(a,b)=>2*(a+b)-1)
 s(tri,2,'Dati due lati $a,b$ in centimetri, contare le possibili misure intere in centimetri del terzo lato.|Given two sides $a,b$ in centimeters, count the possible whole-centimeter lengths of the third side.|Dados dos lados $a,b$ en centímetros, contar las posibles longitudes enteras en centímetros del tercer lado.',
  'a b','16 9;12 12;21 8;24 14;30 27;36 19','nN',(a,b)=>2*Math.min(a,b)-1)
 s(iso,3,'In un triangolo isoscele di perimetro intero $P$ in centimetri, trovare la minima e la massima lunghezza intera di AC compatibili con una base positiva. Si ammette il caso equilatero.|For an isosceles triangle of integer perimeter $P$ in centimeters, find the smallest and largest integer lengths of AC compatible with a positive base. Equilateral triangles are allowed.|En un triángulo isósceles de perímetro entero $P$ en centímetros, hallar las longitudes enteras mínima y máxima de AC compatibles con una base positiva. Se admite el caso equilátero.',
  'P','37;48;63;72;81;95;54','lAC_{\\min} lAC_{\\max}',p=>[Math.floor(p/4)+1,Math.floor((p-1)/2)],
  [T`AC=BC=x,\qquad AB=54-2x`,T`0<54-2x<2x`,T`\frac{54}{4}<x<\frac{54}{2}`,T`13{,}5<x<27`],
  'La base deve essere positiva e più corta della somma degli altri due lati. La prima condizione fissa il limite superiore del lato uguale e la seconda il limite inferiore.|The base must be positive and shorter than the sum of the two equal sides. The first condition bounds each equal side from above and the second from below.|La base debe ser positiva y menor que la suma de los otros dos lados. La primera condición da la cota superior del lado igual y la segunda la cota inferior.')
}
