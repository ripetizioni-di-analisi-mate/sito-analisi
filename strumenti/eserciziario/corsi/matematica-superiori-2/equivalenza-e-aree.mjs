import {geometria} from '../../figure-scuola.mjs'
export default function(b) {
 const {parte}=b,{figura:F,serie}=geometria(b),T=String.raw
 function s(fig,l,t,...dati){
   const unita=['Lunghezze in cm e aree in cm². ','Lengths in cm and areas in cm². ','Longitudes en cm y áreas en cm². ']
   serie(fig,l,t.split('|').map((v,i)=>unita[i]+v),...dati)
 }
 const rett=F('Due rettangoli equivalenti|Two rectangles of equal area|Dos rectángulos de igual área','0,0 6,0 6,2 0,2 0,0;7.5,0 11.5,0 11.5,3 7.5,3 7.5,0','3,-0.75,b_1;-0.48,0.81,h_1;9.5,-0.75,b_2;12.1,1.3,h_2',{poligoni:'0,0 6,0 6,2 0,2;7.5,0 11.5,0 11.5,3 7.5,3'})
 parte('equivalenza','Stessa area e perimetri diversi|Equal areas and different perimeters|Misma área y distintos perímetros',['equivalenza','problemi'])
 s(rett,1,T`Due rettangoli sono equivalenti. Calcolare l’area del secondo con i dati del primo.|Two rectangles have equal areas. Find the area of the second from the first rectangle’s dimensions.|Dos rectángulos tienen la misma área. Calcular el área del segundo a partir de las dimensiones del primero.`,
  'b_1 h_1','14 8;15 6;20 12;16.5 9;18 7;31 4','sA_2',(a,h)=>a*h)
 s(rett,2,T`Calcolare la base del secondo rettangolo sapendo che le aree sono uguali.|Find the base of the second rectangle given that the areas are equal.|Hallar la base del segundo rectángulo sabiendo que las áreas son iguales.`,
  'b_1 h_1 h_2','20 6 8;24 9 12;28 10 14;15 6 7.5;45 8 15;35 12 21;27 8 12','lb_2',(x,y,z)=>x*y/z,
  [T`A=@1\cdot @2`,T`b_2 h_2=216`,T`b_2=\frac{216}{12}`,T`18\cdot12=27\cdot8`],
  'Le due basi possono avere misure diverse. Il prodotto della base per la sua altezza deve essere lo stesso nei due rettangoli.|The bases may differ. The product of each base and its height must be the same in both rectangles.|Las dos bases pueden ser distintas. El producto de cada base por su altura debe coincidir en ambos rectángulos.')
 s(rett,2,T`Dati l’area comune e le due basi, calcolare i perimetri.|Given the common area and both bases, find the perimeters.|Dadas el área común y las dos bases, hallar los perímetros.`,
  'A b_1 b_2','96 24 12;84 21 14;120 30 15;150 25 15;200 40 20;180 30 20','lP_1 lP_2',(a,x,y)=>[2*(x+a/x),2*(y+a/y)])
 s(rett,3,T`Il primo rettangolo ha perimetro $P_1$ e base $b_1$. Trovare altezza e perimetro del secondo, equivalente al primo, con base $b_2$.|The first rectangle has perimeter $P_1$ and base $b_1$. Find the height and perimeter of the second, of equal area, with base $b_2$.|El primer rectángulo tiene perímetro $P_1$ y base $b_1$. Hallar la altura y el perímetro del segundo, de igual área, con base $b_2$.`,
  'P_1 b_1 b_2','52 20 15;62 21 15;80 30 20;50 18 14;72 24 18;90 35 25;64 24 16','lh_2 lP_2',(p,x,y)=>{const h=x*(p/2-x)/y;return [h,2*(h+y)]},
  [T`h_1=\frac{@1}{2}-@2`,T`A=24\cdot8=192`,T`h_2=\frac{192}{16}=12`,T`P_2=2(16+12)`],
  'Il semiperimetro è la somma di due lati consecutivi. Nota l’altezza del primo rettangolo si usa l’area comune per trovare quella del secondo.|Half the perimeter is the sum of adjacent sides. Use the first height to get the common area and then the second height.|El semiperímetro es la suma de dos lados consecutivos. Con la primera altura se halla el área común y luego la segunda altura.')

 const elle=F('Rettangolo con un angolo ritagliato|Rectangle with a corner removed|Rectángulo con una esquina recortada','0,0 8,0 8,2 5,2 5,5 0,5 0,0','4,-0.56,B;-0.42,2.38,H;6.48,2.32,b;5.42,3.54,h',{tratteggi:'5,5 8,5 8,2',poligoni:'0,0 8,0 8,2 5,2 5,5 0,5'})
 const fascia=F('Due strisce perpendicolari|Two perpendicular strips|Dos franjas perpendiculares','0,0 8,0 8,5 0,5 0,0','4,-0.56,B;-0.42,2.38,H;4,5.32,u;8.46,2.33,v',{poligoni:'3,0 5,0 5,5 3,5;0,2 8,2 8,3 0,3'})
 parte('ritagli','Ritagli e sovrapposizioni|Cutouts and overlaps|Recortes y superposiciones',['scomposizioni','problemi'])
 s(elle,1,T`Togliere dal rettangolo di dimensioni $B,H$ un angolo rettangolare di dimensioni $b,h$. Trovare l’area rimasta.|From a rectangle of dimensions $B,H$ remove a rectangular corner of dimensions $b,h$. Find the remaining area.|De un rectángulo de dimensiones $B,H$ recortar una esquina de dimensiones $b,h$. Hallar el área restante.`,
  'B H b h','14 8 5 3;25 15 9 8;21 14 7 6;28 16 11 9;16 9 4 5;32 20 12 8;18 12 6 7','sA',(x,y,u,v)=>x*y-u*v,
  [T`A_0=@1\cdot @2`,T`A_1=@3\cdot @4`,T`A=216-42`,T`12\cdot12+6\cdot5=174`],
  'Si sottrae la parte rimossa dall’area iniziale. Per il controllo si sommano le aree del blocco a sinistra e di quello in basso a destra.|Subtract the cutout from the initial area. Check by adding the areas of the block on the left and the block at the lower right.|Se resta la parte retirada del área inicial. Para comprobar, se suman las áreas del bloque izquierdo y del bloque inferior derecho.')
 s(elle,2,T`Il ritaglio ha area $S$ e base $b$. Trovare la lunghezza del tratto verticale rimasto sul bordo destro.|The cutout has area $S$ and base $b$. Find the remaining vertical length along the right edge.|El recorte tiene área $S$ y base $b$. Hallar la longitud vertical restante del borde derecho.`,
  'H S b','18 42 6;15 64 8;17 88 11;26 72 6;23 95 5;20 96 12','ll',(h,a,x)=>h-a/x)
 s(fascia,2,T`Nel foglio di dimensioni $B,H$ si incrociano una striscia verticale larga $u$ e una orizzontale alta $v$. Trovare l’area coperta almeno una volta.|On a sheet of dimensions $B,H$, a vertical strip of width $u$ crosses a horizontal strip of height $v$. Find the area covered at least once.|En una hoja de dimensiones $B,H$ se cruzan una franja vertical de ancho $u$ y una horizontal de altura $v$. Hallar el área cubierta al menos una vez.`,
  'B H u v','18 12 4 2;24 16 6 3;28 20 4 4;15 9 5 2;22 17 7 3;32 14 8 4','sA',(x,y,u,v)=>x*v+y*u-u*v)
 s(fascia,3,T`Una striscia verticale larga $u$ e una orizzontale alta $v$ attraversano tutto un foglio di dimensioni $B,H$. Resta scoperta l’area $S$. Trovare $v$.|A vertical strip of width $u$ and a horizontal strip of height $v$ cross a sheet of dimensions $B,H$ from edge to edge. Area $S$ is uncovered. Find $v$.|Una franja vertical de ancho $u$ y otra horizontal de altura $v$ cruzan una hoja de dimensiones $B,H$ de borde a borde. El área sin cubrir es $S$. Hallar $v$.`,
  'B H u S','18 12 4 126;22 16 6 192;24 15 4 220;30 20 8 352;16 9 3 78;32 21 7 375;26 18 6 260','lv',(x,y,u,a)=>y-a/(x-u),
  [T`S=(B-u)(H-v)`,T`260=(26-6)(18-v)`,T`18-v=\frac{260}{20}=13`,T`v=18-13`],
  'Accostando i quattro angoli scoperti si forma un rettangolo di larghezza 20. Si ricava l’altezza di questo rettangolo prima di sottrarla da quella del foglio.|Bring the four uncovered corners together to form a rectangle of width 20. Find its height first and subtract it from the sheet height.|Al juntar las cuatro esquinas descubiertas se forma un rectángulo de ancho 20. Se halla su altura y se resta de la altura de la hoja.')


 const base=F('Triangolo e parallelogramma fra le stesse parallele|Triangle and parallelogram between the same parallels|Triángulo y paralelogramo entre las mismas paralelas','0,0 6,0 8,3 2,3 0,0;0,0 4,3 6,0;4,0.36 4.36,0.36 4.36,0','0,-0.5,A;6,-0.5,B;8,3.32,C;2,3.32,D;4,3.3,E;4,-0.52,H',{tratteggi:'4,0 4,3',poligoni:'0,0 4,3 6,0'})
 const est=F('Altezza esterna CH|Exterior altitude CH|Altura exterior CH','2,0 8,0 0,3.5 2,0;0,0.36 0.36,0.36 0.36,0','2,-0.53,A;8,-0.53,B;0,3.8,C;0,-0.53,H',{tratteggi:'0,3.5 0,0 2,0',poligoni:'2,0 8,0 0,3.5'})
 parte('altezze','Basi e altezze interne ed esterne|Bases and interior and exterior altitudes|Bases y alturas interiores y exteriores',['triangolo','parallelogramma'])
 s(base,1,T`E sta sul lato DC del parallelogramma. Trovare le aree di ABE e ABCD.|E lies on side DC of the parallelogram. Find the areas of ABE and ABCD.|E está en el lado DC del paralelogramo. Hallar las áreas de ABE y ABCD.`,
  'AB EH','19 6;20 7;14 9;25 11;32 15;18 12','sA_{ABE} sA_{ABCD}',(x,y)=>[x*y/2,x*y])
 s(est,2,T`H si trova oltre A sulla retta AB. Calcolare l’area di ABC dai segmenti indicati.|H lies beyond A on line AB. Find the area of ABC from the given lengths.|H está más allá de A sobre la recta AB. Calcular el área de ABC a partir de los segmentos dados.`,
  'HB HA CH','22 6 8;17 3 12;21 8 6;25 5 9;18 9 7;16 5 5;31 7 11','sA_{ABC}',(x,y,h)=>(x-y)*h/2,
  [T`AB=@1-@2`,T`A_{ABC}=\frac{AB\cdot CH}{2}`,T`A_{ABC}=\frac{24\cdot11}{2}`,T`\frac{31\cdot11}2-\frac{7\cdot11}2=132`],
  'La base è il tratto AB. Anche se H è esterno, CH misura la distanza di C dalla retta della base. Per controllo si sottraggono le aree dei due triangoli rettangoli.|The base is AB. Although H is outside, CH measures the distance from C to the line of the base. Check by subtracting the areas of the two right triangles.|La base es AB. Aunque H es exterior, CH mide la distancia de C a la recta de la base. Se comprueba restando las áreas de los dos triángulos rectángulos.')
 s(base,2,T`ABCD è un parallelogramma ed E sta su DC. Ricavare EH dall’area di ABE e dal lato DC.|ABCD is a parallelogram and E lies on DC. Find EH from the area of ABE and side DC.|ABCD es un paralelogramo y E pertenece a DC. Hallar EH a partir del área de ABE y del lado DC.`,
  'A_{ABE} DC','75 15;180 30;99 22;56 14;234 36;132 24','lEH',(a,d)=>2*a/d)
 s(est,3,T`Trovare l’altezza esterna CH e l’area di ABC da AC, AH e AB.|Find the exterior altitude CH and the area of ABC from AC, AH and AB.|Hallar la altura exterior CH y el área de ABC con AC, AH y AB.`,
  'AC AH AB','13 5 19;17 8 16;25 7 15;26 10 21;29 20 24;34 16 28;15 9 18','lCH sA_{ABC}',(x,y,z)=>{const h=Math.sqrt(x*x-y*y);return [h,h*z/2]},
  [T`CH^2=@1^2-@2^2`,T`CH=\sqrt{225-81}=12`,T`A_{ABC}=\frac{18\cdot12}2`],
  'Il lato AC è l’ipotenusa del triangolo rettangolo AHC. La sua lunghezza serve a ottenere l’altezza da abbinare alla base AB.|AC is the hypotenuse of right triangle AHC. Use it to obtain the altitude corresponding to base AB.|AC es la hipotenusa del triángulo rectángulo AHC. Su longitud sirve para obtener la altura correspondiente a la base AB.')

 const tra=F('Trapezio diviso dalla diagonale AC|Trapezoid divided by diagonal AC|Trapecio dividido por la diagonal AC','0,0 8,0 5.5,4 1.5,4 0,0;0,0 5.5,4;1.5,0.33 1.83,0.33 1.83,0','0,-0.49,A;8,-0.49,B;5.5,4.35,C;1.5,4.35,D;1.5,-0.49,H',{poligoni:'0,0 5.5,4 1.5,4',tratteggi:'1.5,0 1.5,4'})
 parte('trapezio','Trapezio e triangoli della diagonale|Trapezoid and the triangles formed by a diagonal|Trapecio y triángulos formados por una diagonal',['trapezio','triangolo','problemi'])
 s(tra,1,T`AB e DC sono paralleli. Trovare l’area del triangolo ADC con base DC.|AB and DC are parallel. Find the area of triangle ADC with base DC.|AB y DC son paralelos. Hallar el área del triángulo ADC de base DC.`,
  'DC DH','8 7;11 9;15 8;22 13;20 6;17 12','sA_{ADC}',(x,h)=>x*h/2)
 s(tra,2,T`Dato il trapezio con basi AB e DC, ricavare l’area di ABC dall’area di ADC e dalle basi.|Given a trapezoid with bases AB and DC, use the area of ADC and the bases to find the area of ABC.|En un trapecio de bases AB y DC, obtener el área de ABC a partir del área de ADC y de las bases.`,
  'A_{ADC} AB DC','45 18 10;98 26 14;60 27 15;35 24 7;72 30 18;56 21 16;66 19 12','sA_{ABC}',(a,x,y)=>a*x/y,
  [T`DH=\frac{2\cdot @1}{@3}`,T`DH=\frac{132}{12}=11`,T`A_{ABC}=\frac{19\cdot11}2`],
  'I vertici A e C distano quanto l’altezza del trapezio dalle rispettive basi opposte. I due triangoli hanno quindi la stessa altezza.|A and C are each one trapezoid height from the opposite base. The two triangles therefore have equal heights.|A y C distan una altura del trapecio de sus respectivas bases opuestas. Los dos triángulos tienen la misma altura.')
 s(tra,2,T`L’area totale del trapezio è $S$. Le basi sono AB e DC. Trovare la base maggiore AB.|The total area of the trapezoid is $S$. Its bases are AB and DC. Find the longer base AB.|El área total del trapecio es $S$. Sus bases son AB y DC. Hallar la base mayor AB.`,
  'S DH DC','132 8 12;280 14 16;300 12 22;108 9 8;176 11 14;196 14 10','lAB',(a,h,y)=>2*a/h-y)
 s(tra,3,T`Le aree di ABC e ADC differiscono di $D$ e la loro somma è $S$. Sapendo che $AB>DC$ e che le basi sono parallele, trovare le due lunghezze.|The areas of ABC and ADC differ by $D$ and sum to $S$. Given $AB>DC$ and parallel bases, find both lengths.|Las áreas de ABC y ADC difieren en $D$ y suman $S$. Si $AB>DC$ y las bases son paralelas, hallar ambas longitudes.`,
  'D S DH','36 144 9;24 108 6;42 154 7;60 210 10;33 165 11;64 256 16;40 200 8','lAB lDC',(d,u,h)=>[(u+d)/h,(u-d)/h],
  [T`A_{ABC}=\frac{200+40}2=120`,T`A_{ADC}=\frac{200-40}2=80`,T`AB=\frac{2\cdot120}{8},\quad DC=\frac{2\cdot80}{8}`,T`\frac{(30+20)\cdot8}2=200`],
  'Alla base più lunga corrisponde l’area maggiore perché l’altezza è comune. Si ricavano prima le due aree dalla somma e dalla differenza.|The longer base gives the larger area because both heights are equal. First recover the two areas from their sum and difference.|La base mayor corresponde al área mayor porque la altura es común. Primero se obtienen las dos áreas a partir de su suma y su diferencia.')


 const rom=F('Rombo con centro O|Rhombus with center O|Rombo con centro O','0,0 4,-2.8 8,0 4,2.8 0,0;0,0 8,0;4,-2.8 4,2.8;4,0.33 4.33,0.33 4.33,0','-0.42,-0.15,A;4,-3.35,B;8.42,-0.15,C;4,3.13,D;3.58,-0.65,O',{poligoni:'0,0 4,0 4,2.8'})
 parte('rombo','Rombo e semidiagonali|Rhombus and half-diagonals|Rombo y semidiagonales',['rombo','triangolo'])
 s(rom,1,'L’area di AOD è nota. Calcolare l’area del rombo.|Given the area of AOD, find the area of the rhombus.|Se conoce el área de AOD. Hallar el área del rombo.',
  'A_{AOD}','18;12.5;24;6.5;20.5;38','sA',a=>4*a)
 s(rom,2,'Dall’area del rombo e dalla diagonale AC ricavare la semidiagonale OD.|Use the rhombus area and diagonal AC to find half-diagonal OD.|A partir del área del rombo y de la diagonal AC, hallar la semidiagonal OD.',
  'A AC','80 16;120 20;216 24;154 22;99 18;300 30;144 24','lOD',(a,x)=>a/x,
  [T`A=\frac{AC\cdot BD}2=AC\cdot OD`,T`OD=\frac{@1}{@2}`,T`\frac{24\cdot12}2=144`],
  'Le diagonali si dimezzano a vicenda. La metà della diagonale BD è OD, quindi basta dividere l’area per la diagonale intera AC.|The diagonals bisect each other. Half of BD is OD, so divide the area by the full diagonal AC.|Las diagonales se bisecan. La mitad de BD es OD, por lo que basta dividir el área por la diagonal completa AC.')
 s(rom,2,'Dal lato AD e da OD trovare la diagonale AC e l’area del rombo.|Use side AD and OD to find diagonal AC and the rhombus area.|Con el lado AD y OD, hallar la diagonal AC y el área del rombo.',
  'AD OD','10 6;13 5;17 8;25 15;26 10;37 12','lAC sA',(a,v)=>{const u=Math.sqrt(a*a-v*v);return [2*u,2*u*v]})
 s(rom,3,T`La diagonale AC misura $k$ volte BD. Dall’area del rombo ricavare le diagonali.|Diagonal AC is $k$ times BD. Use the rhombus area to find both diagonals.|La diagonal AC mide $k$ veces BD. Con el área del rombo hallar ambas diagonales.`,
  'k A','2 144;3 150;1.5 192;2.5 80;4 392;1.25 250;2 81','lAC lBD',(k,a)=>{const y=Math.sqrt(2*a/k);return [k*y,y]},
  [T`AC=2BD`,T`81=\frac{2BD\cdot BD}{2}=BD^2`,T`BD=\sqrt{81}=9`,T`AC=2\cdot9`],
  'Sostituendo la diagonale maggiore nella formula dell’area resta il quadrato della minore. Una lunghezza è positiva, quindi si sceglie la radice positiva.|Substituting the longer diagonal in the area formula leaves the square of the shorter one. Take the positive root for a length.|Al sustituir la diagonal mayor en la fórmula del área queda el cuadrado de la menor. Para una longitud se toma la raíz positiva.')

 const esa=F('Esagono regolare e triangolo centrale|Regular hexagon and central triangle|Hexágono regular y triángulo central','-2,3.464 2,3.464 4,0 2,-3.464 -2,-3.464 -4,0 -2,3.464;-2,3.464 0,0 2,3.464;0,3.12 0.34,3.12 0.34,3.464','0,-0.62,O;-2.32,3.83,A;2.32,3.83,B;0,3.83,M;0.39,1.9,a',{tratteggi:'0,0 0,3.464;0,0 4,0;0,0 -4,0;0,0 2,-3.464;0,0 -2,-3.464',poligoni:'0,0 -2,3.464 2,3.464'})
 const corn=F('Cornice quadrata di spessore uniforme|Square frame of uniform width|Marco cuadrado de anchura uniforme','0,0 6,0 6,6 0,6 0,0;1,1 5,1 5,5 1,5 1,1;0,3 1,3','3,-0.51,L;3,2.83,l;0.45,3.24,t',{poligoni:'0,0 6,0 6,6 0,6',fori:'1,1 5,1 5,5 1,5'})
 parte('composte','Poligoni regolari e cornici|Regular polygons and frames|Polígonos regulares y marcos',['regolari','scomposizioni','problemi'])
 s(esa,1,'L’area di uno dei sei triangoli centrali è nota. Calcolare l’area dell’esagono regolare.|One of the six central triangles has the given area. Find the area of the regular hexagon.|Se conoce el área de uno de los seis triángulos centrales. Hallar el área del hexágono regular.',
  'A_{AOB}','8;11.5;14;16.5;21.5;30','sA',a=>6*a)
 s(esa,2,'Dal perimetro di un esagono regolare ricavare l’apotema in forma esatta.|Given the perimeter of a regular hexagon, find its exact apothem.|A partir del perímetro de un hexágono regular, hallar su apotema exacta.',
  'P','36;60;72;84;96;120;48','la',x=>T`${x/12}\sqrt3`,
  [T`AB=\frac{@1}{6}`,T`OA=8,\quad AM=4`,T`a^2=8^2-4^2=48`,T`a=\sqrt{16\cdot3}`],
  'Il triangolo centrale è equilatero. L’altezza OM divide il lato in due parti e si trova con il teorema di Pitagora.|The central triangle is equilateral. Its altitude OM bisects the side, so use the Pythagorean theorem.|El triángulo central es equilátero. Su altura OM divide el lado en dos mitades y se calcula con el teorema de Pitágoras.')
 s(corn,2,T`Calcolare l’area di una cornice quadrata di lato esterno $L$ e spessore $t$.|Find the area of a square frame with outer side $L$ and width $t$.|Hallar el área de un marco cuadrado de lado exterior $L$ y ancho $t$.`,
  'L t','16 2;24 3;30 4;26 2.5;42 6;50 7','sA',(x,t)=>x*x-(x-2*t)**2)
 s(corn,3,T`Una cornice quadrata ha area $A$ e spessore $t$. Ricavare i lati esterno e interno.|A square frame has area $A$ and width $t$. Find its outer and inner side lengths.|Un marco cuadrado tiene área $A$ y ancho $t$. Hallar sus lados exterior e interior.`,
  'A t','112 2;180 3;336 4;440 5;520 5;816 6;252 3','lL ll',(a,t)=>[a/(4*t)+t,a/(4*t)-t],
  [T`l=L-6`,T`252=L^2-(L-6)^2`,T`252=12L-36`,T`L=\frac{288}{12}=24`,T`24^2-18^2=252`],
  'Da ogni lato si tolgono due spessori. Sviluppando il quadrato del lato interno, i due termini di secondo grado si eliminano e rimane un’equazione lineare.|Subtract two widths from each outer dimension. Expanding the inner square cancels both quadratic terms and leaves a linear equation.|De cada lado se restan dos anchos. Al desarrollar el cuadrado del lado interior se cancelan los dos términos cuadráticos y queda una ecuación lineal.')
}
