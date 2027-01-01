import {geometria} from '../../figure-scuola.mjs'
export default function(b) {
 const {parte}=b,{figura:F,serie}=geometria(b),T=String.raw
 function s(fig,l,t,...dati){
   const unita=['Misure in cm e aree in cm². ','Lengths in cm and areas in cm². ','Longitudes en cm y áreas en cm². ']
   serie(fig,l,t.split('|').map((v,i)=>unita[i]+v),...dati)
 }
 const R=Math.sqrt
 function rad(x){
   let d=1
   for(let i=2;i*i<=x;i++)if(x%(i*i)===0)d=i
   return d*d===x?d:T`${d===1?'':d}\sqrt{${x/(d*d)}}`
 }
 const ret=F('Triangolo rettangolo in A|Triangle with a right angle at A|Triángulo rectángulo en A','0,0 6,0 0,4 0,0;0,0.37 0.37,0.37 0.37,0','0,-0.46,A;6.17,-0.39,B;-0.24,4.24,C;3,-0.47,a;-0.38,1.98,b;3.3,2.2,c')
 const ob=F('Triangolo di lati a, b e c|Triangle with sides a, b and c|Triángulo de lados a, b y c','0,0 6,0 2.4,4 0,0','3,-0.46,c;0.76,2,a;4.7,2,b')
 parte('ipotenusa','Cateti, ipotenusa e teorema inverso|Legs, hypotenuse and converse theorem|Catetos, hipotenusa y teorema recíproco',['triangolo','pitagora','inverso'])
 s(ret,1,T`Calcolare l’ipotenusa dati i cateti $a,b$.|Find the hypotenuse given legs $a,b$.|Hallar la hipotenusa dados los catetos $a,b$.`,
  'a b','12 16;24 10;20 15;33 56;45 28;40 9;21 20','lc',Math.hypot,
  [T`c^2=@1^2+@2^2`,T`c^2=441+400=841`,T`c=\sqrt{841}`,T`29>21>20`],
  'L’ipotenusa è opposta all’angolo retto. La sua lunghezza si ottiene con la radice positiva e supera quella di ciascun cateto.|The hypotenuse lies opposite the right angle. Take the positive square root. It must exceed both leg lengths.|La hipotenusa se opone al ángulo recto. Se toma la raíz positiva y se comprueba que supera a ambos catetos.')
 s(ret,2,T`Calcolare il cateto $b$ conoscendo l’ipotenusa $c$ e l’altro cateto.|Find leg $b$ given the hypotenuse $c$ and the other leg.|Hallar el cateto $b$ conociendo la hipotenusa $c$ y el otro cateto.`,
  'c a','20 12;29 20;41 40;65 56;53 28;50 30','lb',(z,x)=>R(z*z-x*x))
 s(ret,2,'Trovare l’ipotenusa e ridurre la radice estraendo i fattori quadrati.|Find the hypotenuse and simplify the radical by extracting square factors.|Hallar la hipotenusa y simplificar la raíz extrayendo los factores cuadrados.',
  'a b','6 12;10 15;9 21;18 27;20 8;15 30','lc',(x,y)=>rad(x*x+y*y))
 s(ob,3,T`I lati sono $a,b,c$ con $c$ maggiore. Tenendo fissi $a,b$, di quanto va accorciato $c$ perché l’angolo opposto diventi retto?|The sides are $a,b,c$ with $c$ longest. Keeping $a,b$ fixed, by how much should $c$ be shortened to make the opposite angle right?|Los lados son $a,b,c$ con $c$ mayor. Manteniendo fijos $a,b$, ¿cuánto se debe acortar $c$ para que el ángulo opuesto sea recto?`,
  'a b c','6 8 12;8 15 18;12 35 40;20 21 32;16 30 39;9 40 44;10 24 31',T`l\Delta`,(a,b,c)=>c-Math.hypot(a,b),
  [T`c_0^2=@1^2+@2^2`,T`c_0=\sqrt{100+576}=26`,T`\Delta=31-26`,T`26^2=10^2+24^2`],
  'Si costruisce prima la lunghezza richiesta. Per il teorema inverso l’uguaglianza dei quadrati rende retto l’angolo opposto. La riduzione è la differenza fra i due lati.|First find the required length. By the converse theorem the equality of squares makes the opposite angle right. Subtract the required length from the original one.|Se calcula la longitud necesaria. Por el recíproco de Pitágoras, la igualdad de cuadrados garantiza el ángulo recto. La reducción es la diferencia entre las dos longitudes.')

 const quad=F('Quadrato e diagonale d|Square and diagonal d|Cuadrado y diagonal d','0,0 4,0 4,4 0,4 0,0;0,0 4,4','2,-0.35,l;1.74,2.1,d',{poligoni:'0,0 4,0 4,4'})
 const equil=F('Altezza di un triangolo equilatero|Altitude of an equilateral triangle|Altura de un triángulo equilátero','0,0 6,0 3,5.196 0,0;3,0.35 3.35,0.35 3.35,0','0,-0.47,B;6,-0.47,C;3,5.42,A;3,-0.44,H;2.65,2.09,h',{tratteggi:'3,0 3,5.196'})
 parte('notevoli','Quadrati e triangoli equilateri|Squares and equilateral triangles|Cuadrados y triángulos equiláteros',['notevoli','pitagora'])
 s(quad,1,T`Dal lato $l$ del quadrato trovare la diagonale in forma esatta.|Given side $l$ of a square find the exact diagonal.|Con el lado $l$ del cuadrado hallar la diagonal exacta.`,
  'l','7;8;12;15;19;24','ld',a=>rad(2*a*a))
 s(quad,2,T`Calcolare l’area del quadrato dalla diagonale $d$.|Find the area of a square given diagonal $d$.|Hallar el área del cuadrado a partir de la diagonal $d$.`,
  'd','9;14;21;26;35;40;17','sA',d=>d*d/2,
  [T`d^2=l^2+l^2=2A`,T`A=\frac{@1^2}{2}`,T`A=\frac{289}{2}`],
  'La diagonale divide il quadrato in due triangoli rettangoli isosceli. Il quadrato della diagonale equivale al doppio dell’area cercata.|The diagonal divides the square into two isosceles right triangles. Its square is twice the required area.|La diagonal divide el cuadrado en dos triángulos rectángulos isósceles. El cuadrado de la diagonal es el doble del área buscada.')
 s(equil,2,'Dal perimetro del triangolo equilatero trovare l’altezza in forma esatta.|From the perimeter of an equilateral triangle find its exact altitude.|A partir del perímetro del triángulo equilátero hallar su altura exacta.',
  'P','18;30;42;54;60;78','lh',p=>rad(3*(p/6)**2))
 s(equil,3,T`Calcolare lato e area del triangolo equilatero di altezza $h$, in forma esatta.|Find the exact side and area of an equilateral triangle of altitude $h$.|Hallar el lado y el área exactos del triángulo equilátero de altura $h$.`,
  'h','6;9;12;18;21;27;15','lBC sA',h=>[rad(4*h*h/3),rad(h**4/3)],
  [T`h^2=BC^2-\left(\frac{BC}2\right)^2=\frac34BC^2`,T`BC^2=\frac{4\cdot15^2}3=300`,T`BC=10\sqrt3`,T`A=\frac{10\sqrt3\cdot15}{2}`],
  'L’altezza divide la base a metà. Nel triangolo rettangolo ottenuto l’ipotenusa è il lato dell’equilatero. Si usa il lato appena calcolato come base per l’area.|The altitude bisects the base. The hypotenuse of the resulting right triangle is the side of the equilateral triangle. Use this side as the base for the area.|La altura divide la base por la mitad. La hipotenusa del triángulo rectángulo obtenido es el lado del equilátero. Se usa ese lado como base para el área.')

 const eu=F('Proiezioni BH e HC sull’ipotenusa|Projections BH and HC on the hypotenuse|Proyecciones BH y HC sobre la hipotenusa','0,0 10,0 3.6,4.8 0,0;3.6,0.45 4.05,0.45 4.05,0;3.33,4.44 3.69,4.17 3.96,4.53','0,-0.6,B;10,-0.6,C;3.6,5.14,A;3.6,-0.6,H;1.76,-0.6,p;6.78,-0.6,q;3.12,2.16,h',{tratteggi:'3.6,0 3.6,4.8',poligoni:'0,0 3.6,0 3.6,4.8'})
 parte('primo','Proiezioni e primo teorema di Euclide|Projections and the leg theorem|Proyecciones y primer teorema de Euclides',['proiezioni','euclide-primo'])
 s(eu,1,T`Da $BC$ e $p=BH$ trovare la proiezione $q$ di AC.|Given $BC$ and $p=BH$, find the projection $q$ of AC.|Con $BC$ y $p=BH$ hallar la proyección $q$ de AC.`,
  'BC p','25 9;31 7;15 4.2;50 18;75 23;64 21','lq', (c,p)=>c-p)
 s(eu,2,'Calcolare il cateto AB dalla sua proiezione e dall’ipotenusa.|Find leg AB from its projection and the hypotenuse.|Hallar el cateto AB a partir de su proyección y la hipotenusa.',
  'p BC','4 25;5 20;9 49;16 64;3 27;7 28;8 32','lAB',(p,c)=>R(p*c),
  [T`AB^2=BC\cdot BH`,T`AB=\sqrt{@2\cdot @1}`,T`AB=\sqrt{256}`,T`\frac{16^2}{32}=8`],
  'La proiezione del cateto AB è BH perché i due segmenti condividono B. Il quadrato del cateto è il prodotto della sua proiezione per l’intera ipotenusa.|AB projects onto BH because they share B. The square of the leg is its projection times the whole hypotenuse.|El cateto AB se proyecta en BH porque ambos comparten B. El cuadrado del cateto es el producto de su proyección por la hipotenusa completa.')
 s(eu,2,'Da BC e AC ricavare le proiezioni HC e BH in questo ordine.|Use BC and AC to find projections HC and BH in that order.|Con BC y AC hallar las proyecciones HC y BH en ese orden.',
  'BC AC','25 20;10 8;32 24;45 30;50 35;40 32','lHC lBH',(c,x)=>[x*x/c,c-x*x/c])
 s(eu,3,T`Da $AB$ e $BH$ ricavare prima l’ipotenusa e poi il quadrato del cateto AC.|Use $AB$ and $BH$ to find the hypotenuse and then the square of leg AC.|Con $AB$ y $BH$ hallar primero la hipotenusa y después el cuadrado del cateto AC.`,
  'AB BH','18 9;24 12;30 10;21 9;35 14;15 5;28 16','lBC sAC^2',(x,p)=>[(x*x)/p,(x*x/p)**2-x*x],
  [T`BC=\frac{@1^2}{@2}`,T`BC=49,\quad HC=49-16=33`,T`AC^2=49\cdot33`,T`49^2-28^2=1617`],
  'Il primo teorema si applica due volte. Inizialmente si isola l’ipotenusa. Poi la si moltiplica per la proiezione del secondo cateto.|Use the leg theorem twice. First solve for the hypotenuse, then multiply it by the projection of the second leg.|Se aplica dos veces el teorema del cateto. Primero se despeja la hipotenusa y luego se multiplica por la proyección del segundo cateto.')


 parte('secondo','Altezza e secondo teorema di Euclide|Altitude and geometric mean theorem|Altura y segundo teorema de Euclides',['euclide-secondo','euclide-inverso'])
 s(eu,1,T`Calcolare il quadrato dell’altezza $h$ dalle due proiezioni.|Find the square of altitude $h$ from the two projections.|Calcular el cuadrado de la altura $h$ a partir de las dos proyecciones.`,
  'p q','6 12;3.5 9;7 19;13 24;4.8 7;2.5 11','sh^2',(p,q)=>p*q)
 s(eu,2,'Trovare l’altezza AH in forma esatta dalle due proiezioni.|Find the exact altitude AH from the two projections.|Hallar la altura exacta AH a partir de ambas proyecciones.',
  'BH HC','3 12;6 15;8 18;10 24;5 40;9 32;12 27','lAH',(p,q)=>rad(p*q),
  [T`AH^2=@1\cdot @2`,T`AH=\sqrt{324}`,T`\frac{18}{12}=\frac{27}{18}`],
  'L’altezza è la media geometrica delle due proiezioni. Si sceglie la radice positiva e si controlla l’uguaglianza dei rapporti.|The altitude is the geometric mean of the projections. Take the positive root and check the equality of the ratios.|La altura es la media geométrica de las proyecciones. Se elige la raíz positiva y se comprueba la igualdad de las razones.')
 s(eu,2,T`Calcolare $q$ e l’ipotenusa conoscendo l’altezza e $p$.|Find $q$ and the hypotenuse from the altitude and $p$.|Calcular $q$ y la hipotenusa con la altura y $p$.`,
  'h p','12 8;15 9;18 12;9 6;20 16;14 7','lq lBC',(h,p)=>[h*h/p,p+h*h/p])
 s(eu,3,T`Trovare in ordine crescente le proiezioni $p\le q$ conoscendo l’ipotenusa e l’altezza.|Find the projections in increasing order $p\le q$ from the hypotenuse and altitude.|Hallar las proyecciones en orden creciente $p\le q$ con la hipotenusa y la altura.`,
  'BC h','25 12;20 8;29 10;34 15;45 18;41 20;37 6','lp lq',(c,h)=>[(c-R(c*c-4*h*h))/2,(c+R(c*c-4*h*h))/2],
  [T`p+q=37,\quad pq=6^2=36`,T`p(37-p)=36`,T`p^2-37p+36=(p-1)(p-36)=0`,T`1+36=37,\quad1\cdot36=6^2`],
  'La somma delle proiezioni è l’ipotenusa e il prodotto è il quadrato dell’altezza. Fra le due radici si assegna a p quella minore, come richiesto.|The projections add to the hypotenuse and multiply to the squared altitude. Assign the smaller root to p as required.|Las proyecciones suman la hipotenusa y su producto es el cuadrado de la altura. Se asigna a p la raíz menor según lo pedido.')

 const iso=F('Altezza e metà della base|Altitude and half the base|Altura y mitad de la base','0,0 8,0 4,4 0,0;4,0.36 4.36,0.36 4.36,0;2,-0.16 2,0.16;6,-0.16 6,0.16','0,-0.5,B;8,-0.5,C;4,4.28,A;4,-0.5,H',{tratteggi:'4,0 4,4',poligoni:'0,0 4,0 4,4'})
 parte('area','Area, altezze e problemi inversi|Area, altitudes and inverse problems|Área, alturas y problemas inversos',['problemi','pitagora','euclide-secondo'])
 s(eu,1,T`Calcolare l’area del triangolo rettangolo dall’ipotenusa e dalla sua altezza.|Find the right triangle’s area from its hypotenuse and the corresponding altitude.|Calcular el área del triángulo rectángulo con la hipotenusa y su altura.`,
  'BC AH','17 5;25 9;30 14;24 10;45 12;61 25','sA',(c,h)=>c*h/2)
 s(eu,2,T`Dati i cateti, trovare l’area e l’altezza relativa all’ipotenusa.|Given the legs, find the area and altitude to the hypotenuse.|Dados los catetos, hallar el área y la altura sobre la hipotenusa.`,
  'AB AC','12 16;21 28;15 20;9 12;36 48;24 32;30 40','sA lAH',(x,y)=>[x*y/2,x*y/Math.hypot(x,y)],
  [T`BC=\sqrt{@1^2+@2^2}`,T`BC=\sqrt{2500}=50`,T`A=\frac{30\cdot40}{2}=600`,T`AH=\frac{2\cdot600}{50}`],
  'Usando un cateto come base, l’altro è già l’altezza. Per passare alla base BC si divide il doppio dell’area per l’ipotenusa.|With one leg as base the other is its altitude. To use BC as base, divide twice the area by the hypotenuse.|Al tomar un cateto como base, el otro es la altura. Para usar BC como base se divide el doble del área por la hipotenusa.')
 s(iso,2,T`Si ha $AB=AC$. Dalla base e dall’altezza trovare il lato obliquo.|Given $AB=AC$, use the base and altitude to find the length of an equal side.|Se cumple $AB=AC$. A partir de la base y la altura hallar la longitud de un lado igual.`,
  'BC AH','14 24;18 40;24 35;40 21;16 15;30 36','lAB',(x,h)=>Math.hypot(x/2,h))
 s(iso,3,T`Nel triangolo isoscele di base BC sono noti il perimetro $P$ e la base. Calcolare altezza e area.|An isosceles triangle with base BC has known perimeter $P$ and base. Find the altitude and area.|En el triángulo isósceles de base BC se conocen el perímetro $P$ y la base. Hallar la altura y el área.`,
  'P BC','32 12;50 16;64 14;98 24;100 32;128 28;36 10','lAH sA',(u,x)=>{const h=R((u-x)**2-x*x)/2;return [h,x*h/2]},
  [T`AB=\frac{@1-@2}2`,T`BH=\frac{10}{2}=5`,T`AH=\sqrt{13^2-5^2}=\sqrt{144}`,T`A=\frac{10\cdot12}{2}`],
  'Dal perimetro si ricava uno dei lati uguali. Questo lato è l’ipotenusa del triangolo ABH, che ha per base metà di BC.|Recover one equal side from the perimeter. It is the hypotenuse of triangle ABH, whose base is half of BC.|Del perímetro se obtiene uno de los lados iguales. Es la hipotenusa de ABH, cuya base es la mitad de BC.')

 const cart=F('Spostamenti perpendicolari fra due punti|Perpendicular displacements between two points|Desplazamientos perpendiculares entre dos puntos','0,0 6,0 6,3.8 0,0;5.66,0 5.66,0.34 6,0.34','0,-0.44,P;6,-0.44,H;6,4.05,Q;3,-0.42,u;6.35,1.8,v')
 parte('distanze','Distanze e percorsi perpendicolari|Distances and perpendicular paths|Distancias y recorridos perpendiculares',['distanze','pitagora'])
 s(cart,1,T`Calcolare la distanza in linea retta da P a Q con spostamenti perpendicolari $u,v$.|Find the straight-line distance from P to Q with perpendicular displacements $u,v$.|Hallar la distancia en línea recta de P a Q con desplazamientos perpendiculares $u,v$.`,
  'u v','9 12;12 5;35 12;48 14;24 7;28 21','lPQ',Math.hypot)
 s(cart,2,T`Sul piano cartesiano trovare la distanza esatta fra P e Q dalle coordinate indicate.|Find the exact distance between P and Q from the given Cartesian coordinates.|En el plano cartesiano hallar la distancia exacta entre P y Q con las coordenadas dadas.`,
  'x_P y_P x_Q y_Q','-4 3 2 11;3 -5 11 -1;-6 -1 4 5;2 4 17 12;-7 -5 5 11;-1 -3 8 9;-5 -2 7 3','lPQ',(a,b,c,d)=>rad((c-a)**2+(d-b)**2),
  [T`u=@3-@1`,T`v=@4-@2`,T`PQ=\sqrt{12^2+5^2}=\sqrt{169}`],
  'La differenza delle ascisse e quella delle ordinate danno i due spostamenti. Quando si sottrae una coordinata negativa, il suo opposto si somma.|Subtract the coordinates along each axis to get the two displacements. Subtracting a negative coordinate adds its opposite.|Las diferencias de las abscisas y de las ordenadas dan los dos desplazamientos. Al restar una coordenada negativa se suma su opuesto.')
 s(cart,2,T`Conoscendo la distanza $PQ$ e lo spostamento orizzontale $u$, trovare quello verticale positivo.|Given distance $PQ$ and horizontal displacement $u$, find the positive vertical displacement.|Con la distancia $PQ$ y el desplazamiento horizontal $u$, hallar el desplazamiento vertical positivo.`,
  'PQ u','17 8;25 15;29 21;37 35;39 36;65 60','lv',(d,u)=>R(d*d-u*u))
 s(cart,3,T`Un percorso ad angolo retto da P a Q misura in totale $L$. Il primo tratto è lungo $u$. Quanto si risparmia seguendo direttamente PQ?|A right-angled path from P to Q has total length $L$. The first leg has length $u$. How much shorter is the direct route PQ?|Un recorrido en ángulo recto de P a Q mide en total $L$. El primer tramo mide $u$. ¿Cuánto se ahorra siguiendo el camino directo PQ?`,
  'L u','23 15;31 7;47 12;41 20;49 9;62 14;34 24',T`l\Delta`,(L,u)=>L-Math.hypot(u,L-u),
  [T`v=@1-@2`,T`PQ=\sqrt{24^2+10^2}=\sqrt{676}=26`,T`\Delta=34-26`],
  'Il percorso spezzato è la somma dei cateti. Il percorso diretto è l’ipotenusa. La differenza fra le due lunghezze misura il risparmio.|The broken path is the sum of the legs. The direct path is the hypotenuse. Subtract the lengths to obtain the saving.|El recorrido quebrado es la suma de los catetos. El camino directo es la hipotenusa. La diferencia entre ambas longitudes da el ahorro.')
}
