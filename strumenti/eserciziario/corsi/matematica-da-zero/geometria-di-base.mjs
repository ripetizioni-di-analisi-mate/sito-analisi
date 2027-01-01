import {geometria} from '../../figure-scuola.mjs'
import {coniche} from '../../coniche.mjs'
export default function(b) {
 const {parte}=b,{serie:g,figura:F}=geometria(b),{polilinea}=coniche(b),T=String.raw
 const pi=T`\pi`
 const spezzata=F('Tre punti allineati|Three collinear points|Tres puntos alineados',
 '0,0 8,0;0,-0.22 0,0.22;3,-0.22 3,0.22;8,-0.22 8,0.22','0,0.7,A;3,0.7,B;8,0.7,C')
 const angolo=F('Un angolo retto diviso in due|A right angle split in two|Un ángulo recto dividido en dos','0,4 0,0 5,0;0,0 4,3;0,0.52 0.52,0.52 0.52,0','2.3,0.73,α;0.95,2.1,β')
 const inc=F('Due rette incidenti|Two intersecting lines|Dos rectas secantes','-4,0 4,0;-3,-3 3,3','2.3,0.86,α;-0.85,1.3,β;-2.3,-0.86,γ;0.85,-1.3,δ')
 parte('elementi','Segmenti e angoli|Segments and angles|Segmentos y ángulos',['elementi-geometria','angolo','angoli-complementari-supplementari','angoli-opposti-al-vertice'])
 g(spezzata,1,'B è fra A e C. Conosci $AB$ e $BC$ in centimetri. Quanto misura $AC$?|B lies between A and C. Given $AB$ and $BC$ in centimetres, find $AC$.|B está entre A y C. Conoces $AB$ y $BC$ en centímetros. ¿Cuánto mide $AC$?',
 'AB BC','4 9;8 5;6 11;3.5 8;9 4.5;2.5 7.5;6.5 5','lAC',(a,b)=>a+b,
 [T`AC=@1+@2`,T`6+5=11,\qquad11+0{,}5=11{,}5`],
 'I due segmenti si toccano in B e insieme coprono tutto il segmento AC. Somma prima le unità e poi aggiungi il mezzo centimetro.|The two segments meet at B and together cover AC. Add the whole centimetres first and then the extra half centimetre.|Los segmentos se tocan en B y juntos cubren AC. Suma los centímetros enteros y añade después el medio centímetro.')
 g(angolo,2,'Un angolo retto è diviso in due parti. Conosci $\\alpha$ in gradi. Trova la misura di $\\beta$.|A right angle is split into two parts. Given $\\alpha$ in degrees, find $\\beta$.|Un ángulo recto se divide en dos partes. Conoces $\\alpha$ en grados. Calcula $\\beta$.',
 T`\alpha`,'18;29;34;53;66;81',T`a\beta`,a=>90-a)
 g(inc,3,'Due rette formano quattro angoli come in figura. L’angolo $\\beta$ misura $k$ volte $\\alpha$. Calcola i quattro angoli in gradi.|Two lines form four angles as shown. Angle $\\beta$ is $k$ times $\\alpha$. Find all four angles in degrees.|Dos rectas forman cuatro ángulos como en la figura. El ángulo $\\beta$ mide $k$ veces $\\alpha$. Calcula los cuatro ángulos en grados.',
 'k','2;4;5;8;9;11;3',T`a\alpha a\beta a\gamma a\delta`,k=>{let a=180/(1+k);return [a,180-a,a,180-a]},
 [T`\alpha+3\alpha=180^\circ`,T`\alpha=45^\circ,\quad\beta=135^\circ`,T`\gamma=\alpha,\quad\delta=\beta`],
 'Due angoli adiacenti formano mezzo giro. Dividi centottanta gradi in quattro parti uguali e poi usa le coppie di angoli opposti al vertice.|Adjacent angles here form half a turn. Divide one hundred and eighty degrees into four equal parts and use vertically opposite angles.|Dos ángulos adyacentes forman media vuelta. Divide ciento ochenta grados en cuatro partes iguales y usa los ángulos opuestos por el vértice.')
 const tri=F('Lati e angoli del triangolo|Sides and angles of a triangle|Lados y ángulos del triángulo',
 '0,0 2.5,4.2 7,0 0,0','3.5,-0.49,c;0.74,2.22,b;5.25,2.4,a;1.22,0.62,α;5.45,0.57,β;2.67,3,γ')
 const iso=F('Base e lati uguali|Base and equal sides|Base y lados iguales',
 '0,0 3.5,4.8 7,0 0,0;1.53,2.56 1.97,2.24;5.03,2.24 5.47,2.56','3.5,-0.52,b;1,2.45,l;6,2.45,l;1.3,0.62,α;5.7,0.62,α;3.5,3.55,γ')
 parte('triangoli','Triangoli e perimetro|Triangles and perimeter|Triángulos y perímetro',['poligono-perimetro','somma-angoli-triangolo','classificazione-triangoli','triangoli-isosceli-rettangoli'])
 g(tri,1,'I tre lati sono espressi in centimetri. Calcola il perimetro del triangolo.|The three sides are in centimetres. Find the perimeter of the triangle.|Los tres lados se expresan en centímetros. Calcula el perímetro del triángulo.',
 'a b c','5 7 9;3 4 5;11 9 8;4.5 6 7;8 12 13;7.5 9 10','lP',(a,b,c)=>a+b+c)
 g(tri,2,'Sono note le misure in gradi di due angoli interni. Trova il terzo.|Two interior angles are given in degrees. Find the third.|Se conocen dos ángulos interiores en grados. Halla el tercero.',
 T`\alpha \beta`,'38 51;74 42;65 65;33 90;112 25;48 58;57 68',T`a\gamma`,(a,b)=>180-a-b,
 [T`\alpha+\beta+\gamma=180^\circ`,T`\gamma=180^\circ-(57^\circ+68^\circ)`,T`180-125=55`],
 'Somma prima i due angoli noti e sottrai il totale da centottanta. I tre angoli devono ricostruire un angolo piatto.|Add the known angles and subtract their sum from one hundred and eighty. Together all three angles form a straight angle.|Suma los dos ángulos conocidos y resta el resultado de ciento ochenta. Los tres ángulos deben formar un ángulo llano.')
 g(iso,3,'Un triangolo isoscele ha perimetro $P$ e base $b$, in centimetri. Trova la misura di ciascun lato uguale.|An isosceles triangle has perimeter $P$ and base $b$ in centimetres. Find each equal side.|Un triángulo isósceles tiene perímetro $P$ y base $b$ en centímetros. Halla cada lado igual.',
 'P b','32 10;29 9;43 13;48 18;39 14;51 15;34 12','ll',(p,b)=>(p-b)/2,
 [T`2l+b=P`,T`2l=@1-@2`,T`l=\frac{22}{2}`],
 'Tolta la base rimangono i due lati uguali. Dividi per due e verifica il perimetro sommando undici, undici e dodici.|Subtract the base to leave the two equal sides. Halve the remainder and check by adding eleven, eleven and twelve.|Al quitar la base quedan los dos lados iguales. Divide entre dos y comprueba sumando once, once y doce.')
 const quad=F('Angoli interni del quadrilatero|Interior angles of a quadrilateral|Ángulos interiores del cuadrilátero',
 '0,0 7,0 6,3 2,4.5 0,0;0,0 6,3','0,-0.46,A;7,-0.46,B;6.46,3.3,C;1.75,5,D')
 const rett=F('Base e altezza del rettangolo|Base and height of a rectangle|Base y altura del rectángulo',
 '0,0 6,0 6,3.5 0,3.5 0,0;0,0.54 0.54,0.54 0.54,0','3,-0.47,b;6.5,1.75,h')
 const quadrato=F('Lato del quadrato|Side of a square|Lado de un cuadrado','0,0 4,0 4,4 0,4 0,0','2,-0.5,l;4.5,2,l')
 parte('quadrilateri','Quadrilateri, contorno e superficie|Quadrilaterals, boundary and area|Cuadriláteros, contorno y superficie',['quadrilateri','somma-angoli-quadrilatero','area','area-rettangolo'])
 g(quadrato,1,'Il lato del quadrato è dato in centimetri. Calcola perimetro e area con le rispettive unità.|The side of a square is given in centimetres. Find its perimeter and area with their units.|El lado del cuadrado se da en centímetros. Calcula perímetro y área con sus unidades.',
 'l','2;5;7;9;12;3.5;6','lP sA',l=>[4*l,l*l],
 [T`P=4\cdot @1`,T`A=@1\cdot @1`],
 'Per il contorno somma quattro lati uguali. Per l’area conta sei file da sei quadratini di un centimetro di lato.|Add four equal sides for the boundary. For the area count six rows of six unit squares, each one centimetre wide.|Para el contorno suma cuatro lados iguales. Para el área cuenta seis filas de seis cuadrados de un centímetro de lado.')
 g(quad,2,'I tre numeri sono le misure in gradi degli angoli nei vertici A, B e C di un quadrilatero convesso. Trova il quarto angolo.|The three values are angles in degrees at A, B and C of a convex quadrilateral. Find the fourth angle.|Los tres datos son los ángulos en grados en A, B y C de un cuadrilátero convexo. Halla el cuarto ángulo.',
 'A B C','85 95 120;78 92 110;70 100 90;45 130 75;114 82 66;98 105 85','aD',(a,b,c)=>360-a-b-c)
 g(rett,3,'Il perimetro $P$ e la base $b$ del rettangolo sono in centimetri. Ricava l’altezza e poi l’area.|The perimeter $P$ and base $b$ of the rectangle are in centimetres. Find its height and then its area.|El perímetro $P$ y la base $b$ del rectángulo están en centímetros. Halla la altura y luego el área.',
 'P b','30 9;44 16;37 11;52 18;66 19;76 24;46 15','lh sA',(p,b)=>[p/2-b,b*(p/2-b)],
 [T`b+h=\frac{P}{2}=\frac{46}{2}=23`,T`h=23-15=8`,T`A=15\cdot8`],
 'Metà perimetro comprende una base e un’altezza. Isola l’altezza e moltiplicala per la base per ottenere i centimetri quadrati.|Half the perimeter contains one base and one height. Find the height and multiply by the base to obtain square centimetres.|La mitad del perímetro contiene una base y una altura. Halla la altura y multiplícala por la base para obtener centímetros cuadrados.')

 const altezza=F('Triangolo con altezza sulla base|Triangle with altitude to its base|Triángulo con altura sobre la base',
 '0,0 3,4 7,0 0,0;3,4 3,0;3.5,0 3.5,0.5 3,0.5','3.6,-0.5,b;3.5,1.8,h')
 const rombo=F('Diagonali del rombo|Diagonals of a rhombus|Diagonales del rombo',
 '0,0 4,2.4 8,0 4,-2.4 0,0 8,0;4,2.4 4,-2.4','2.3,-0.54,D;4.5,1.1,d')
 const trapezio=F('Altezza fra le basi parallele|Height between the parallel bases|Altura entre las bases paralelas',
 '0,0 8,0 6,3 2,3 0,0;2,3 2,0;2,0.46 2.46,0.46 2.46,0','4,-0.5,B;4,3.55,b;2.47,1.5,h')
 parte('aree','Basi, altezze e diagonali|Bases, heights and diagonals|Bases, alturas y diagonales',['altezza-triangolo','area-parallelogramma-triangolo','area-rombo-trapezio'])
 g(altezza,1,'Calcola l’area del triangolo conoscendo base e altezza in centimetri.|Find the area of a triangle given its base and height in centimetres.|Calcula el área de un triángulo con la base y la altura dadas en centímetros.',
 'b h','8 3;11 6;9 5;14 10;15 4;7 6;12 5','sA',(a,h)=>a*h/2,
 [T`A=\frac{@1\cdot @2}{2}`,T`A=\frac{60}{2}`],
 'Con due copie del triangolo puoi costruire un parallelogramma con la stessa base e la stessa altezza. Il triangolo occupa metà della sua area.|Two copies of the triangle form a parallelogram with the same base and height. The triangle occupies half of its area.|Dos copias del triángulo forman un paralelogramo con la misma base y altura. El triángulo ocupa la mitad de su área.')
 g(rombo,2,'Il rombo ha diagonali $D$ e $d$ date in centimetri. Trova l’area.|A rhombus has diagonals $D$ and $d$ in centimetres. Find its area.|Un rombo tiene diagonales $D$ y $d$ en centímetros. Calcula el área.',
 'D d','10 8;16 7;21 12;9 5;14 11;18 15','sA',(a,d)=>a*d/2)
 g(trapezio,3,'In un trapezio l’area $A$ è in centimetri quadrati, la base maggiore $B$ e l’altezza $h$ in centimetri. Calcola la base minore.|In a trapezoid, area $A$ is in square centimetres and the longer base $B$ and height $h$ are in centimetres. Find the shorter base.|El área $A$ de un trapecio está en centímetros cuadrados y la base mayor $B$ y la altura $h$ en centímetros. Halla la base menor.',
 'A B h','42 10 6;80 12 8;92 16 8;60 17 5;135 19 9;156 20 12;88 14 8','lb',(a,B,h)=>2*a/h-B,
 [T`2A=(B+b)h`,T`B+b=\frac{@1\cdot2}{@3}`,T`b=22-14`],
 'Raddoppia l’area e dividi per l’altezza. Hai trovato la somma delle basi. Ora togli la base che conosci e controlla che resti una lunghezza positiva inferiore a quattordici.|Double the area and divide by the height to get the sum of the bases. Subtract the known base and check that the remaining length is positive and less than fourteen.|Duplica el área y divide por la altura para obtener la suma de las bases. Resta la base conocida y comprueba que la longitud sea positiva y menor que catorce.')
 const pit=F('Ipotenusa opposta all’angolo retto|Hypotenuse opposite the right angle|Hipotenusa frente al ángulo recto',
 '0,0 5,0 0,4 0,0;0,0.5 0.5,0.5 0.5,0','2.5,-0.53,a;-0.48,2,b;2.85,2.38,c')
 const isoh=F('L’altezza divide la base a metà|The altitude bisects the base|La altura divide la base por la mitad',
 '0,0 3,4.2 6,0 0,0;3,4.2 3,0;3.48,0 3.48,0.48 3,0.48;1.5,-0.17 1.5,0.17;4.5,-0.17 4.5,0.17','3,-0.52,b;3.46,1.52,h;1,2.28,l;5,2.28,l')
 parte('pitagora','Riconoscere il triangolo rettangolo|Spotting a right triangle|Reconocer el triángulo rectángulo',['teorema-di-pitagora','terne-pitagoriche','diagonale-altezza'])
 g(pit,1,'Conosci le lunghezze dei cateti in centimetri. Trova l’ipotenusa.|Given both legs in centimetres, find the hypotenuse.|Conoces las longitudes de los catetos en centímetros. Halla la hipotenusa.',
 'a b','3 4;6 8;12 5;8 15;7 24;10 24','lc',(a,b)=>Math.sqrt(a*a+b*b))
 g(pit,2,'Sono noti l’ipotenusa $c$ e il cateto $a$, in centimetri. Trova $b$.|Given the hypotenuse $c$ and leg $a$ in centimetres, find $b$.|Se conocen la hipotenusa $c$ y el cateto $a$ en centímetros. Calcula $b$.',
 'c a','13 5;15 12;20 16;25 15;29 21;34 30;17 8','lb',(c,a)=>Math.sqrt(c*c-a*a),
 [T`b^2=@1^2-@2^2`,T`b^2=289-64=225`,T`b=\sqrt{225}`],
 'Parti dal quadrato del lato più lungo e togli quello del cateto noto. Controlla il risultato con la terna otto, quindici, diciassette.|Start with the square of the longest side and subtract the square of the known leg. Check using the eight, fifteen, seventeen triple.|Parte del cuadrado del lado mayor y resta el cuadrado del cateto conocido. Comprueba con la terna ocho, quince, diecisiete.')
 g(isoh,3,'Il triangolo isoscele ha base $b$ e lati uguali di lunghezza $l$, in centimetri. Calcola altezza e area.|An isosceles triangle has base $b$ and equal sides of length $l$ in centimetres. Find its height and area.|Un triángulo isósceles tiene base $b$ y lados iguales de longitud $l$ en centímetros. Halla la altura y el área.',
 'b l','8 5;12 10;24 13;16 17;14 25;30 25;10 13','lh sA',(b,l)=>{const h=Math.sqrt(l*l-b*b/4);return [h,b*h/2]},
 [T`\frac b2=\frac{10}{2}=5`,T`h^2=13^2-5^2=144,\qquad h=12`,T`A=\frac{10\cdot12}{2}`],
 'Applica Pitagora a metà del triangolo. Quando passi all’area del triangolo intero usa di nuovo tutta la base di dieci centimetri.|Apply Pythagoras to half of the triangle. For the area of the whole triangle use the full ten-centimetre base again.|Aplica Pitágoras a la mitad del triángulo. Para el área del triángulo completo vuelve a usar la base de diez centímetros.')
 const cer=y=>polilinea(t=>[3*Math.cos(t),y*Math.sin(t)],0,2*Math.PI)
 const circ=F('Raggio, centro e diametro|Radius, centre and diameter|Radio, centro y diámetro',cer(3)+';-3,0 3,0;0,0 0,3','0,-0.53,O;0.5,1.52,r;1.57,-0.52,d')
 parte('cerchio','Raggio, circonferenza e area|Radius, circumference and area|Radio, circunferencia y área',['circonferenza-cerchio','pi-greco','area-cerchio'])
 g(circ,1,'Il diametro è dato in centimetri. Calcola il raggio.|Given the diameter in centimetres, find the radius.|Dado el diámetro en centímetros, calcula el radio.',
 'd','6;13;18;21;24;35;15','lr',d=>d/2,
 [T`d=r+r=2r`,T`r=\frac{@1}{2}`],
 'Il centro divide il diametro in due segmenti della stessa lunghezza. Anche un diametro dispari si può dividere per due ottenendo un numero decimale.|The centre divides the diameter into two equal segments. Halving an odd whole number gives a decimal ending in five tenths.|El centro divide el diámetro en dos segmentos iguales. Al dividir un entero impar por dos obtienes un decimal que termina en cinco décimas.')
 g(circ,2,'Dato il raggio in centimetri, calcola la lunghezza della circonferenza e l’area del cerchio. Conserva $\\pi$.|Given the radius in centimetres, find the circumference and area. Keep $\\pi$ exact.|Dado el radio en centímetros, calcula la longitud de la circunferencia y el área del círculo. Conserva $\\pi$.',
 'r','2;3;5;7;9;12','lC sA',r=>[2*r+pi,r*r+pi])
 g(circ,3,'La circonferenza misura $k\\pi$ centimetri. Trova il raggio e poi l’area esatta del cerchio.|The circumference is $k\\pi$ centimetres. Find the radius and then the exact area of the circle.|La circunferencia mide $k\\pi$ centímetros. Calcula el radio y después el área exacta del círculo.',
 'k','8;12;16;20;26;30;22','lr sA',k=>[k/2,k*k/4+pi],
 [T`2\pi r=22\pi\quad\Rightarrow\quad2r=22`,T`r=11,\qquad A=\pi\cdot11^2`],
 'Semplifica pi greco da entrambi i membri per trovare il diametro. Dopo averlo dimezzato eleva al quadrato il raggio e moltiplica per pi greco.|Cancel pi on both sides to find the diameter. Halve it, square the radius and multiply by pi.|Simplifica el factor pi en los dos miembros para hallar el diámetro. Divide entre dos, eleva el radio al cuadrado y multiplica por pi.')

 parte('unita','Cambiare unità di misura|Converting units|Cambiar unidades de medida',['unita-lunghezza','unita-area','area-rettangolo'])
 g(spezzata,1,'Sul segmento $AC$ la parte $AB$ è lunga $u$ metri e la parte $BC$ è lunga $v$ centimetri. Esprimi $AC$ in centimetri.|On segment $AC$, part $AB$ is $u$ metres long and $BC$ is $v$ centimetres long. Express $AC$ in centimetres.|En el segmento $AC$, la parte $AB$ mide $u$ metros y $BC$ mide $v$ centímetros. Expresa $AC$ en centímetros.',
 'u v','2 15;3 28;4 35;1.2 32;2.5 48;0.8 75;1.5 25','lAC',(u,v)=>100*u+v,
 [T`1\,\mathrm m=100\,\mathrm{cm}`,T`AB=1{,}5\cdot100=150\,\mathrm{cm}`,T`AC=150+25`],
 'Prima di sommare le lunghezze esprimile nella stessa unità. Un metro e mezzo equivale a cento centimetri più cinquanta centimetri.|Before adding the lengths express them in the same unit. One and a half metres is one hundred centimetres plus fifty centimetres.|Antes de sumar las longitudes exprésalas en la misma unidad. Un metro y medio equivale a cien centímetros más cincuenta centímetros.')
 g(quadrato,2,'Il lato del quadrato è dato in metri. Esprimi l’area in centimetri quadrati.|The side of a square is in metres. Give the area in square centimetres.|El lado del cuadrado está en metros. Expresa el área en centímetros cuadrados.',
 'l','1;2;0.5;0.6;1.2;1.5','sA',l=>(l*100)**2)
 g(rett,3,'In un pannello rettangolare la base $b$ è in centimetri e l’altezza $h$ in metri. Calcola perimetro in metri e area in metri quadrati.|In a rectangular panel the base $b$ is in centimetres and the height $h$ in metres. Give the perimeter in metres and the area in square metres.|En un panel rectangular la base $b$ está en centímetros y la altura $h$ en metros. Calcula el perímetro en metros y el área en metros cuadrados.',
 'b h','125 0.8;175 1.2;240 1.5;85 0.6;320 1.8;215 1.4;150 0.9','mP qA',(a,h)=>[2*(a/100+h),a*h/100],
 [T`150\,\mathrm{cm}=1{,}5\,\mathrm{m}`,T`P=2(1{,}5+0{,}9)=2\cdot2{,}4`,T`A=1{,}5\cdot0{,}9`],
 'Trasforma solo la base in metri. Per misurare il contorno somma le lunghezze, mentre per la superficie moltiplica le due dimensioni.|Convert just the base to metres. Add lengths to measure the boundary and multiply the two dimensions to find the area.|Convierte solo la base a metros. Para medir el contorno suma las longitudes y para la superficie multiplica las dos dimensiones.')
 const cubo=F('Tre spigoli della stessa lunghezza|Three edges of equal length|Tres aristas de igual longitud',
 '0,0 4,0 4,4 0,4 0,0;4,0 5.6,1.3 5.6,5.3 4,4;0,4 1.6,5.3 5.6,5.3',
 '2,-0.5,l;6.12,3.3,l;5.24,0.3,l')
 const sol=F('Tre dimensioni del parallelepipedo|Three dimensions of the rectangular box|Tres dimensiones del ortoedro',
 '0,0 6,0 6,2.8 0,2.8 0,0;6,0 8,1.2 8,4 6,2.8;0,2.8 2,4 8,4','3,-0.5,a;7.5,0.2,b;8.5,2.6,h')
 const cilindro=F('Il cilindro e la base circolare|Cylinder and circular base|Cilindro y base circular',
 cer(0.85)+';'+polilinea(t=>[3*Math.cos(t),5+0.85*Math.sin(t)],0,2*Math.PI)+';-3,0 -3,5;3,0 3,5;0,5 3,5','1.2,4.59,r;3.5,2.5,h')
 parte('volumi','Misurare i volumi|Measuring volume|Medir volúmenes',['volume-parallelepipedo','volume-cilindro','volumi-e-litri'])
 g(cubo,1,'Lo spigolo del cubo misura $l$ centimetri. Calcola il volume in centimetri cubi.|The edge of a cube measures $l$ centimetres. Find its volume in cubic centimetres.|La arista del cubo mide $l$ centímetros. Calcula el volumen en centímetros cúbicos.',
 'l','3;4;6;8;10;12','vV',l=>l**3)
 g(cilindro,2,'Il cilindro ha raggio $r$ e altezza $h$ in centimetri. Calcola il volume lasciando $\\pi$ nel risultato.|A cylinder has radius $r$ and height $h$ in centimetres. Find its volume in terms of $\\pi$.|El cilindro tiene radio $r$ y altura $h$ en centímetros. Calcula el volumen dejando $\\pi$ en el resultado.',
 'r h','2 7;5 9;3 10;6 4;4 11;7 12;3 8','vV',(r,h)=>r*r*h+pi,
 [T`A_b=\pi r^2=\pi\cdot3^2=9\pi`,T`V=A_b h=9\pi\cdot8`],
 'Trova prima l’area del cerchio di base. Moltiplicandola per l’altezza passi dai centimetri quadrati ai centimetri cubi.|First find the area of the circular base. Multiplying by the height takes you from square centimetres to cubic centimetres.|Calcula primero el área del círculo de la base. Al multiplicar por la altura pasas de centímetros cuadrados a centímetros cúbicos.')
 g(sol,3,'La base interna della vasca misura $a$ per $b$ centimetri. Versi $L$ litri d’acqua nella vasca vuota, abbastanza alta da contenerli. Trova l’altezza dell’acqua.|The inside base of a tank measures $a$ by $b$ centimetres. Pour $L$ litres into the empty tank, which is tall enough to hold them. Find the water depth.|La base interior del depósito mide $a$ por $b$ centímetros. Se vierten $L$ litros de agua en el depósito vacío, de altura suficiente. Calcula la altura del agua.',
 'a b L','50 40 14;30 20 9;80 25 36;60 40 48;75 40 27;100 45 63;40 25 12','lh',(a,b,v)=>1000*v/(a*b),
 [T`12\,\mathrm L=12000\,\mathrm{cm}^3`,T`A_b=40\cdot25=1000\,\mathrm{cm}^2`,T`h=\frac{12000}{1000}`],
 'Converti i litri in centimetri cubi e dividi per l’area della base. Con questa base ogni strato alto un centimetro contiene un litro.|Convert litres to cubic centimetres and divide by the base area. With this base each layer one centimetre deep holds one litre.|Convierte los litros a centímetros cúbicos y divide por el área de la base. Con esta base cada capa de un centímetro de altura contiene un litro.')
}
