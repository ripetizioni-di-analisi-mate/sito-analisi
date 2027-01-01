import {geometria} from '../../figure-scuola.mjs'
export default function(b) {
 const {parte}=b,{figura:F,serie:s}=geometria(b),T=String.raw
 const par=F('Trasversale di due rette parallele|Transversal across two parallel lines|Transversal de dos rectas paralelas','0,0 8,0;0,3 8,3;1,-1.5 5,4.5','3.13,0.42,α;5.17,3.42,β;2.77,2.23,γ;4.56,2,δ;7.76,3.27,r;7.76,0.27,s')
 parte('trasversale','Angoli fra parallele e trasversale|Angles formed by parallel lines and a transversal|Ángulos entre paralelas y una transversal',['concetti','regole'])
 s(par,1,T`Dato $\alpha$ in gradi, determinare il corrispondente $\beta$ e l’alterno interno $\gamma$.|Given $\alpha$ in degrees, find the corresponding angle $\beta$ and alternate interior angle $\gamma$.|Dado $\alpha$ en grados, hallar el correspondiente $\beta$ y el alterno interno $\gamma$.`,
  T`\alpha`,'32;46;51;67;75;84;62',T`a\beta a\gamma`,a=>[a,a],
  [T`r\parallel s\ \Longrightarrow\ \beta=\alpha=62^\circ`,T`\gamma=\beta`],
  'Le parallele formano angoli corrispondenti uguali. Nell’intersezione superiore i due angoli richiesti sono anche opposti al vertice.|Parallel lines give equal corresponding angles. At the upper intersection the two required angles are also vertically opposite.|Las rectas paralelas forman ángulos correspondientes iguales. En la intersección superior los dos ángulos pedidos también son opuestos por el vértice.')
 s(par,2,T`Calcolare $\alpha$ e $\beta$ dal valore di $\delta$ in gradi.|Calculate $\alpha$ and $\beta$ from the value of $\delta$ in degrees.|Calcular $\alpha$ y $\beta$ a partir del valor de $\delta$ en grados.`,
  T`\delta`,'103;117;128;134;149;156',T`a\alpha a\beta`,d=>[180-d,180-d])
 s(par,2,T`La somma degli angoli alterni interni $\alpha$ e $\gamma$ misura $S$ gradi. Ricavare $\delta$.|The alternate interior angles $\alpha$ and $\gamma$ add up to $S$ degrees. Find $\delta$.|Los ángulos alternos internos $\alpha$ y $\gamma$ suman $S$ grados. Hallar $\delta$.`,
  'S','76;98;114;122;144;158',T`a\delta`,S=>180-S/2)
 s(par,3,T`Si sa che $\delta=k\alpha$. Trovare i due angoli coniugati interni.|Given $\delta=k\alpha$, find both same-side interior angles.|Sabiendo que $\delta=k\alpha$, hallar los dos ángulos interiores del mismo lado.`,
  'k','1.25;1.4;1.5;2.6;3.5;6.5;2.75',T`a\alpha a\delta`,k=>[180/(k+1),180*k/(k+1)],
  [T`\alpha+\delta=180^\circ`,T`(1+2{,}75)\alpha=180^\circ`,T`\alpha=\frac{180^\circ}{3{,}75}=48^\circ`,T`\delta=2{,}75\cdot48^\circ`],
  'I due angoli interni dalla stessa parte della trasversale sono supplementari. Si sostituisce il maggiore con il multiplo noto del minore.|Interior angles on the same side of the transversal are supplementary. Replace the larger angle by the given multiple of the smaller one.|Los dos ángulos interiores del mismo lado de la transversal son suplementarios. Se sustituye el mayor por el múltiplo dado del menor.')

 const gen=F('La diagonale AC divide la figura in due triangoli|Diagonal AC divides the figure into two triangles|La diagonal AC divide la figura en dos triángulos','0,0 7,0 6,3 1,4.5 0,0','0,-0.41,A;7,-0.41,B;6.32,3.1,C;1,4.81,D',{tratteggi:'0,0 6,3',poligoni:'0,0 6,3 1,4.5'})
 parte('quadrilatero','Angoli e perimetro di un quadrilatero convesso|Angles and perimeter of a convex quadrilateral|Ángulos y perímetro de un cuadrilátero convexo',['metodo','controlli'])
 s(gen,1,T`Dati tre angoli interni in gradi, trovare il quarto in D.|Given three interior angles in degrees, find the fourth at D.|Dados tres ángulos interiores en grados, hallar el cuarto en D.`,
  T`\widehat{A} \widehat{B} \widehat{C}`,'74 81 126;80 64 103;86 72 117;68 88 135;93 81 76;120 73 91;77 82 110',T`a\widehat{D}`,(a,b,c)=>360-a-b-c,
  [T`\widehat A+\widehat B+\widehat C+\widehat D=2\cdot180^\circ`,T`\widehat D=360^\circ-(77^\circ+82^\circ+110^\circ)`,T`\widehat D=360^\circ-269^\circ`],
  'La diagonale forma due triangoli. Sommando tutti gli angoli dei due triangoli si contano esattamente i quattro angoli del quadrilatero.|The diagonal gives two triangles. Adding all their angles counts exactly the four angles of the quadrilateral.|La diagonal forma dos triángulos. La suma de todos sus ángulos cuenta exactamente los cuatro ángulos del cuadrilátero.')
 s(gen,2,T`Conoscendo in gradi gli angoli in A e C e sapendo che quelli in B e D sono uguali, trovare l’angolo in B.|Given the angles at A and C in degrees and equal angles at B and D, find the angle at B.|Dados en grados los ángulos en A y C y sabiendo que los de B y D son iguales, hallar el ángulo en B.`,
  T`\widehat{A} \widehat{C}`,'84 126;69 119;95 105;85 94;74 115;56 111',T`a\widehat{B}`,(a,c)=>(360-a-c)/2)
 s(gen,2,T`Dai perimetri dei due triangoli e dalla diagonale in centimetri ricavare il perimetro esterno.|Given both triangle perimeters and the diagonal in centimeters, find the outer perimeter.|Con los perímetros de los dos triángulos y la diagonal en centímetros, hallar el perímetro exterior.`,
  'P_{ABC} P_{ACD} AC','20 24 8;34 31 12;39 35 14;46 43 18;30 27 11;56 52 21','lP',(p,q,a)=>p+q-2*a)
 s(gen,3,T`Dal perimetro del quadrilatero e da quelli dei due triangoli, tutti in centimetri, ricavare la diagonale AC.|Given the perimeter of the quadrilateral and those of both triangles, all in centimeters, find diagonal AC.|Con el perímetro del cuadrilátero y los de los dos triángulos, todos en centímetros, hallar la diagonal AC.`,
  'P P_{ABC} P_{ACD}','44 38 36;49 44 39;35 29 32;62 51 49;82 65 67;64 61 54;58 49 45','lAC',(p,a,c)=>(a+c-p)/2,
  [T`P_{ABC}+P_{ACD}=P+2AC`,T`2AC=@2+@3-@1`,T`AC=\frac{36}{2}`],
  'Nella somma dei due perimetri ogni lato esterno compare una volta. Rimangono due copie della diagonale, una per ciascun triangolo.|Each outer side appears once in the sum of the two perimeters. Two copies of the diagonal remain, one for each triangle.|Al sumar los dos perímetros cada lado exterior aparece una vez. Quedan dos copias de la diagonal, una por triángulo.')

 const para=F('Lati opposti paralleli|Opposite sides are parallel|Lados opuestos paralelos','0,0 6,0 8,3 2,3 0,0','0,-0.5,A;6,-0.5,B;8,3.31,C;2,3.31,D')
 const diagonali=F('Intersezione O delle diagonali|Diagonals meeting at O|Intersección O de las diagonales','0,0 6,0 8,3 2,3 0,0;0,0 8,3;6,0 2,3','0,-0.5,A;6,-0.5,B;8,3.31,C;2,3.31,D;3.98,1.99,O',{punti:'4,1.5'})
 parte('parallelogramma','Lati, angoli e diagonali del parallelogramma|Sides, angles and diagonals of a parallelogram|Lados, ángulos y diagonales del paralelogramo',['esempi','problemi'])
 s(para,1,T`Nel parallelogramma ABCD ricavare i lati BC e CD da perimetro e lato AB, in centimetri.|In parallelogram ABCD, use the perimeter and side AB in centimeters to find BC and CD.|En el paralelogramo ABCD, hallar BC y CD con el perímetro y el lado AB en centímetros.`,
  'P AB','54 15;76 21;100 27;68 19;82 26;92 30;64 20','lBC lCD',(p,a)=>[p/2-a,a],
  [T`AB+BC=\frac{@1}{2}`,T`BC=32-20`,T`CD=AB=20`],
  'I lati opposti sono uguali. Nel semiperimetro entrano una volta la base e una volta il lato consecutivo.|Opposite sides are equal. The semiperimeter contains the base and the next side once each.|Los lados opuestos son iguales. El semiperímetro incluye una vez la base y una vez el lado consecutivo.')
 s(para,2,T`Nel parallelogramma, $S$ è la somma in gradi degli angoli opposti A e C. Ricavare le misure in B e C.|In the parallelogram, $S$ is the sum in degrees of opposite angles A and C. Find the measures at B and C.|En el paralelogramo, $S$ es la suma en grados de los ángulos opuestos A y C. Hallar las medidas en B y C.`,
  'S','70;86;96;102;130;148',T`a\widehat{B} a\widehat{C}`,x=>[180-x/2,x/2])
 s(diagonali,2,T`Le diagonali del parallelogramma si incontrano in O. In centimetri trovare $AC+BD$ dai due tratti indicati.|The diagonals of the parallelogram meet at O. Find $AC+BD$ in centimeters from the two given lengths.|Las diagonales del paralelogramo se cortan en O. Hallar $AC+BD$ en centímetros a partir de los tramos dados.`,
  'AO DO','13 8;6 4.5;18 12;21 14.5;16 9;11 7','lAC+BD',(a,b)=>2*(a+b))
 s(diagonali,3,T`ABCD è un parallelogramma. Noti il perimetro di AOB e le diagonali in centimetri, ricavare le lunghezze AB e CD.|ABCD is a parallelogram. Given the perimeter of AOB and the diagonals in centimeters, find lengths AB and CD.|ABCD es un paralelogramo. Conocidos el perímetro de AOB y las diagonales en centímetros, hallar AB y CD.`,
  'P_{AOB} AC BD','34 28 14;40 30 18;56 44 20;31 22 17;49 36 24;65 52 30;43 34 18','lAB=CD',(p,x,y)=>p-(x+y)/2,
  [T`AO=\frac{@2}{2}`,T`BO=\frac{@3}{2}`,T`AB=43-17-9`,T`CD=AB`],
  'Ogni diagonale taglia l’altra a metà. Tolte le due semidiagonali dal perimetro del triangolo rimane il lato AB, uguale a CD.|Each diagonal bisects the other. Subtract both half-diagonals from the triangle perimeter to obtain side AB, equal to CD.|Cada diagonal divide la otra por la mitad. Al restar ambas semidiagonales del perímetro del triángulo queda el lado AB, igual a CD.')


 const alt=F('Altezza DH relativa ad AB|Altitude DH to base AB|Altura DH sobre la base AB','0,0 6,0 8,3 2,3 0,0;2,0.28 2.28,0.28 2.28,0','0,-0.5,A;6,-0.5,B;8,3.31,C;2,3.31,D;2,-0.5,H;1.59,1.05,h',{poligoni:'0,0 6,0 8,3 2,3',tratteggi:'2,3 2,0'})
 parte('area','Area e altezza del parallelogramma|Area and altitude of a parallelogram|Área y altura del paralelogramo',['applicazioni','esempi'])
 s(alt,1,T`Calcolare l’area del parallelogramma dalle lunghezze in centimetri.|Find the area of the parallelogram from the lengths in centimeters.|Calcular el área del paralelogramo con las longitudes en centímetros.`,
  'AB DH','12 7;15 6;23 11;18 8.5;24 10.5;17 9;16 7.5','sA',(a,h)=>a*h,
  [T`A=@1\cdot @2`,T`16\cdot7+16\cdot0{,}5=112+8`],
  'DH è perpendicolare alla base AB. Si moltiplicano le loro misure e si esprime il risultato in centimetri quadrati.|DH is perpendicular to base AB. Multiply their lengths and express the result in square centimeters.|DH es perpendicular a la base AB. Se multiplican sus medidas y el resultado se expresa en centímetros cuadrados.')
 s(alt,2,T`Calcolare l’altezza DH conoscendo l’area in centimetri quadrati e la base in centimetri.|Find the altitude DH given the area in square centimeters and base in centimeters.|Hallar la altura DH con el área en centímetros cuadrados y la base en centímetros.`,
  'A AB','132 12;252 21;264 24;112 16;216 18;195 15','lDH',(a,x)=>a/x)
 s(alt,2,T`Di un parallelogramma sono dati in centimetri il perimetro $P$, il lato AD e l’altezza DH. Calcolare l’area.|A parallelogram has perimeter $P$, side AD and altitude DH in centimeters as given. Find the area.|Se dan en centímetros el perímetro $P$, el lado AD y la altura DH de un paralelogramo. Hallar el área.`,
  'P AD DH','50 9 7;72 14 12;46 10 9;84 18 15;88 17 10;102 23 14','sA',(p,x,h)=>(p/2-x)*h)
 s(alt,3,T`Sono date in centimetri le lunghezze dei due lati consecutivi e dell’altezza DH. Trovare l’altezza relativa al lato AD.|Given two consecutive side lengths and altitude DH in centimeters, find the altitude to side AD.|Se dan en centímetros dos lados consecutivos y la altura DH. Hallar la altura relativa al lado AD.`,
  'AB AD DH','18 12 8;24 16 10;16 10 7.5;20 15 9;27 18 12;22 16 12;30 20 14','lh_{AD}',(a,b,h)=>a*h/b,
  [T`A=@1\cdot @3`,T`A=AD\cdot h_{AD}`,T`h_{AD}=\frac{420}{20}`,T`20\cdot21=30\cdot14`],
  'L’area resta la stessa quando si cambia la base scelta. Il prodotto del lato AD per la sua altezza deve quindi dare 420 centimetri quadrati.|Changing the chosen base leaves the area unchanged. Side AD times its own altitude must therefore give 420 square centimeters.|Cambiar la base elegida conserva el área. El producto del lado AD por su altura debe dar 420 centímetros cuadrados.')

 const rett=F('Rettangolo e punto medio delle diagonali|Rectangle and diagonal midpoint|Rectángulo y punto medio de las diagonales','0,0 7,0 7,3.5 0,3.5 0,0;0,0 7,3.5;7,0 0,3.5;0,0.32 0.32,0.32 0.32,0','0,-0.44,A;7,-0.44,B;7,3.82,C;0,3.82,D;3.5,2.16,O',{punti:'3.5,1.75'})
 const rom=F('Diagonali del rombo|Diagonals of a rhombus|Diagonales del rombo','0,0 4,-2.5 8,0 4,2.5 0,0;0,0 8,0;4,-2.5 4,2.5;4,0.32 4.32,0.32 4.32,0','-0.37,-0.14,A;4,-2.97,B;8.38,-0.14,C;4,2.78,D;3.62,-0.62,O',{poligoni:'0,0 4,-2.5 8,0 4,2.5',punti:'4,0'})
 const quadr=F('Il quadrato e la sua diagonale|A square and its diagonal|El cuadrado y su diagonal','0,0 4,0 4,4 0,4 0,0;0,0.3 0.3,0.3 0.3,0','0,-0.36,A;4,-0.36,B;4,4.19,C;0,4.19,D',{tratteggi:'0,0 4,4',poligoni:'0,0 4,0 4,4'})
 parte('speciali','Rettangoli, rombi e quadrati|Rectangles, rhombuses and squares|Rectángulos, rombos y cuadrados',['casi-particolari','applicazioni','controlli'])
 s(rett,1,T`In un rettangolo è data la lunghezza AO in centimetri. Trovare BD e DO.|In a rectangle the length AO is given in centimeters. Find BD and DO.|En un rectángulo se da la longitud AO en centímetros. Hallar BD y DO.`,
  'AO','3.5;6.8;11;14.5;16;27','lBD lDO',a=>[2*a,a])
 s(rom,2,T`Le diagonali del rombo si tagliano in O. Ricavare l’area dai due segmenti dati in centimetri.|The diagonals of a rhombus meet at O. Find the area from the two given lengths in centimeters.|Las diagonales del rombo se cortan en O. Calcular el área a partir de los dos segmentos dados en centímetros.`,
  'AO BO','7 5;9 4.5;10 8;15 11;11 7;20 8;13 6','sA',(a,b)=>2*a*b,
  [T`AC=2\cdot @1`,T`BD=2\cdot @2`,T`A=\frac{AC\cdot BD}{2}`,T`A=\frac{26\cdot12}{2}`],
  'AO e BO sono metà delle diagonali. Le diagonali perpendicolari dividono il rombo in quattro triangoli rettangoli, ciascuno di area 39 centimetri quadrati.|AO and BO are half-diagonals. The perpendicular diagonals split the rhombus into four right triangles, each of area 39 square centimeters.|AO y BO son semidiagonales. Las diagonales perpendiculares dividen el rombo en cuatro triángulos rectángulos de 39 centímetros cuadrados cada uno.')
 s(quadr,2,T`Dal perimetro $P$ di un quadrato in centimetri calcolare la lunghezza del lato e l’area.|Use the perimeter $P$ of a square in centimeters to find its side length and area.|A partir del perímetro $P$ de un cuadrado en centímetros, calcular el lado y el área.`,
  'P','26;44;50;68;78;104','lAB sA',p=>[p/4,(p/4)**2])
 s(rett,3,T`In un rettangolo AB supera BC di $d$ centimetri. Dal perimetro in centimetri ricavare i lati e l’area.|In a rectangle AB exceeds BC by $d$ centimeters. Use the perimeter in centimeters to find both side lengths and area.|En un rectángulo AB supera a BC en $d$ centímetros. Con el perímetro en centímetros, hallar los lados y el área.`,
  'P d','42 5;58 9;68 8;74 13;90 15;106 17;86 11','lAB lBC sA',(p,d)=>[(p+2*d)/4,(p-2*d)/4,(p*p-4*d*d)/16],
  [T`AB+BC=\frac{@1}{2}`,T`AB-BC=11`,T`2AB=43+11=54`,T`BC=43-27=16`,T`A=27\cdot16`],
  'La somma dei lati consecutivi è il semiperimetro. Sommando le due relazioni si elimina il lato più corto e si ottiene il doppio del più lungo.|The sum of adjacent sides is half the perimeter. Adding the two relations eliminates the shorter side and gives twice the longer side.|La suma de los lados consecutivos es el semiperímetro. Al sumar ambas relaciones se elimina el lado menor y se obtiene el doble del mayor.')


 const trap=F('Basi parallele AB e DC|Parallel bases AB and DC|Bases paralelas AB y DC','0,0 8,0 5.5,3 1.5,3 0,0;1.5,0.28 1.78,0.28 1.78,0','0,-0.52,A;8,-0.52,B;5.5,3.3,C;1.5,3.3,D;1.5,-0.52,H;1.92,1.31,h',{tratteggi:'1.5,3 1.5,0',poligoni:'0,0 8,0 5.5,3 1.5,3'})
 const isosc=F('Trapezio isoscele|Isosceles trapezoid|Trapecio isósceles','0,0 8,0 6,3 2,3 0,0;0.8,1.63 1.2,1.37;6.8,1.37 7.2,1.63','0,-0.5,A;8,-0.5,B;6,3.32,C;2,3.32,D')
 parte('trapezio','Basi, lati obliqui e area del trapezio|Bases, legs and area of a trapezoid|Bases, lados oblicuos y área del trapecio',['applicazioni','regole','metodo'])
 s(trap,1,T`Calcolare l’area del trapezio dalle due basi e dall’altezza in centimetri.|Find the area of the trapezoid from both bases and height in centimeters.|Calcular el área del trapecio con las bases y la altura en centímetros.`,
  'AB DC DH','12 8 4;15 6 8;22 14 9;29 18 12;21 8 7;34 15 11;26 12 7','sA',(a,b,h)=>(a+b)*h/2,
  [T`A=\frac{(@1+@2)\cdot @3}{2}`,T`A=\frac{38\cdot7}{2}=19\cdot7`],
  'Una seconda copia ruotata completa un parallelogramma alto sette centimetri con base pari alla somma delle basi. Al trapezio spetta metà dell’area.|A rotated copy completes a parallelogram seven centimeters high with a base equal to the sum of the two bases. The trapezoid has half its area.|Una copia girada completa un paralelogramo de siete centímetros de altura cuya base es la suma de las dos bases. El trapecio ocupa la mitad del área.')
 s(trap,2,T`Calcolare gli angoli in D e C del trapezio, date in gradi le misure in A e B. Le basi sono AB e DC.|Find the angles at D and C of the trapezoid given those at A and B in degrees. Its bases are AB and DC.|Calcular los ángulos en D y C del trapecio dadas en grados las medidas en A y B. Las bases son AB y DC.`,
  T`\widehat{A} \widehat{B}`,'64 48;73 54;82 31;58 43;79 67;56 75',T`a\widehat{D} a\widehat{C}`,(a,b)=>[180-a,180-b])
 s(isosc,2,T`Dal perimetro e dalle basi di un trapezio isoscele in centimetri, trovare la lunghezza di ogni lato obliquo.|Given the perimeter and bases of an isosceles trapezoid in centimeters, find the length of each leg.|A partir del perímetro y las bases de un trapecio isósceles en centímetros, hallar la longitud de cada lado oblicuo.`,
  'P AB DC','50 20 12;72 28 16;80 34 22;56 24 11;66 25 17;88 36 21','lAD=BC',(p,a,b)=>(p-a-b)/2)
 s(trap,3,T`La base maggiore supera la minore di $d$ centimetri. Dati area in centimetri quadrati e altezza in centimetri, trovare entrambe le basi.|The longer base exceeds the shorter by $d$ centimeters. Given the area in square centimeters and height in centimeters, find both bases.|La base mayor supera a la menor en $d$ centímetros. Dadas el área en centímetros cuadrados y la altura en centímetros, hallar las dos bases.`,
  'A DH d','90 9 6;144 8 10;175 7 12;162 9 11;315 15 16;216 12 8;228 12 14','lAB lDC',(a,h,d)=>[a/h+d/2,a/h-d/2],
  [T`AB+DC=\frac{2\cdot @1}{@2}`,T`AB+DC=38,\quad AB-DC=14`,T`2AB=38+14=52`,T`DC=38-26`,T`\frac{(26+12)\cdot12}{2}=228`],
  'Dall’area si ricava la somma delle basi. Aggiungendo la differenza si trova il doppio della base maggiore. Alla fine si ricalcola l’area.|Use the area to recover the sum of the bases. Adding the difference gives twice the longer base. Recalculate the area as a check.|A partir del área se obtiene la suma de las bases. Al añadir la diferencia se halla el doble de la base mayor. Para comprobar se vuelve a calcular el área.')
}
