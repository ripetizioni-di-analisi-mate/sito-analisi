import {geometria} from '../../figure-scuola.mjs'
export default function(b) {
 const {parte}=b,{figura:F,serie:s}=geometria(b),T=String.raw
 const R=Math.sqrt
 const c={cerchi:'0,0,5',punti:'0,0'}
 const corde=F('Corda AB e distanza OM|Chord AB and distance OM|Cuerda AB y distancia OM','-4,3 4,3 0,0 -4,3;0,0 0,3;0,2.64 0.36,2.64 0.36,3','-4.45,3.35,A;4.45,3.35,B;0,3.32,M;0,-0.65,O',c)
 const p=(u,v=1)=>{
   const gcd=(a,b)=>b?gcd(b,a%b):a
   const d=gcd(u,v),n=u/d,h=v/d
   return h===1?(n===1?'':n)+T`\pi`:T`\frac{${n===1?'':n}\pi}{${h}}`
 }
 parte('corde','Raggio, distanza dal centro e corde|Radius, distance from the center and chords|Radio, distancia al centro y cuerdas',['definizione','corde'])
 s(corde,1,'OM è perpendicolare alla corda AB. Da AM in centimetri trovare AB.|OM is perpendicular to chord AB. Given AM in centimeters, find AB.|OM es perpendicular a la cuerda AB. Con AM en centímetros, hallar AB.',
  'AM','2.3;4.8;7.2;8.5;10.1;14.6','lAB',a=>2*a)
 s(corde,2,'Dati il raggio e la distanza della corda dal centro in centimetri, trovare la lunghezza della corda AB.|Given the radius and the distance from the center to the chord in centimeters, find the length of chord AB.|Con el radio y la distancia del centro a la cuerda en centímetros, hallar la longitud de la cuerda AB.',
  'r OM','13 5;17 15;25 7;15 12;20 16;41 9;29 21','lAB',(r,d)=>2*R(r*r-d*d),
  [T`AM^2=@1^2-@2^2`,T`AM=\sqrt{841-441}=20`,T`AB=2\cdot20`,T`21^2+20^2=29^2`],
  'La perpendicolare dal centro divide la corda in due parti uguali. Pitagora nel triangolo OMA dà metà della corda, da raddoppiare.|The perpendicular from the center bisects the chord. Apply the Pythagorean theorem in triangle OMA to get half the chord, then double it.|La perpendicular desde el centro divide la cuerda en dos partes iguales. El teorema de Pitágoras en OMA da la mitad de la cuerda, que se duplica.')
 s(corde,2,'Dati il raggio e la corda in centimetri, trovare la distanza OM.|Use the radius and chord length in centimeters to find distance OM.|Con el radio y la cuerda en centímetros, hallar la distancia OM.',
  'r AB','10 16;26 20;37 24;34 60;39 30;50 28','lOM',(r,z)=>R(r*r-z*z/4))
 s(corde,3,'Dal perimetro del triangolo OAB e dalla corda in centimetri trovare il raggio e la distanza OM.|Given the perimeter of triangle OAB and the chord length in centimeters, find the radius and distance OM.|Con el perímetro del triángulo OAB y la cuerda en centímetros, hallar el radio y la distancia OM.',
  'P_{OAB} AB','36 16;50 24;64 30;100 48;128 60;162 80;100 42','lr lOM',(u,z)=>[(u-z)/2,R((u-z)**2-z*z)/2],
  [T`r=\frac{@1-@2}{2}`,T`AM=\frac{42}{2}=21`,T`OM=\sqrt{29^2-21^2}`],
  'Due lati del triangolo sono raggi. Tolta la corda, il perimetro residuo equivale a due raggi. La distanza si ricava con Pitagora.|Two sides are radii. Removing the chord leaves twice the radius. Use the Pythagorean theorem for the distance.|Dos lados son radios. Al quitar la cuerda quedan dos radios. La distancia se obtiene con Pitágoras.')

 const arco=F('Arco AB visto dal centro e da C|Arc AB seen from the center and from C|Arco AB visto desde el centro y desde C','-4,3 0,-5 4,3;-4,3 0,0 4,3','-4.45,3.3,A;4.45,3.3,B;0,-5.7,C;0,-0.63,O;0,1.56,α;0,-3.11,β',c)
 parte('angoli','Angoli al centro e alla circonferenza|Central and inscribed angles|Ángulos centrales e inscritos',['angoli','semicirconferenza'])
 s(arco,1,T`Sullo stesso arco, trovare $\beta$ dall’angolo al centro $\alpha$ in gradi.|For the same arc, find $\beta$ from the central angle $\alpha$ in degrees.|Sobre el mismo arco, hallar $\beta$ a partir del ángulo central $\alpha$ en grados.`,
  T`\alpha`,'68;80;112;121;145;164;93',T`a\beta`,a=>a/2,
  [T`\alpha=2\beta`,T`\beta=\frac{93^\circ}{2}`,T`2\cdot46{,}5^\circ=93^\circ`],
  'Entrambi gli angoli intercettano lo stesso arco. La misura con il vertice sulla circonferenza è metà della misura al centro.|The two angles intercept the same arc. The angle with vertex on the circle is half the central angle.|Los dos ángulos abarcan el mismo arco. El que tiene el vértice sobre la circunferencia mide la mitad del central.')
 s(arco,2,T`Da $\beta$ in gradi ricavare l’angolo al centro che insiste sull’arco maggiore AB.|Given $\beta$ in degrees, find the central angle subtending the major arc AB.|A partir de $\beta$ en grados, hallar el ángulo central que abarca el arco mayor AB.`,
  T`\beta`,'19;33;42;55;64;79',T`a\alpha_{\max}`,v=>360-2*v)
 s(arco,2,T`Dato l’angolo al centro minore $\alpha$ in gradi, calcolare gli angoli alla base del triangolo AOB.|Given the smaller central angle $\alpha$ in degrees, find the base angles of triangle AOB.|Dado el ángulo central menor $\alpha$ en grados, hallar los ángulos de la base del triángulo AOB.`,
  T`\alpha`,'56;94;110;127;146;151',T`a\angle{OAB}=\angle{OBA}`,v=>(180-v)/2)
 s(arco,3,T`La somma di $\alpha$ e $\beta$ misura $S$ gradi. Calcolare entrambi gli angoli.|The sum of $\alpha$ and $\beta$ is $S$ degrees. Find both angles.|La suma de $\alpha$ y $\beta$ es de $S$ grados. Hallar ambos ángulos.`,
  'S','87;126;147;183;204;237;159',T`a\alpha a\beta`,u=>[2*u/3,u/3],
  [T`\alpha+\beta=159^\circ`,T`2\beta+\beta=159^\circ`,T`\beta=\frac{159^\circ}{3}=53^\circ`,T`\alpha=2\cdot53^\circ`],
  'Misurando la somma in unità pari all’angolo alla circonferenza si contano tre parti. Due di queste formano l’angolo al centro.|The sum contains three copies of the inscribed angle. Two copies give the central angle.|La suma contiene tres veces el ángulo inscrito. Dos de esas partes forman el ángulo central.')

 const semi=F('Diametro AB e punto C|Diameter AB and point C|Diámetro AB y punto C','-5,0 5,0 -3,4 -5,0','-5.55,-0.16,A;5.55,-0.16,B;-3.45,4.35,C;0,-0.62,O',c)
 const ins=F('Quadrilatero inscritto|Cyclic quadrilateral|Cuadrilátero inscrito','-5,0 0,-5 4,-3 3,4 -5,0','-5.56,-0.17,A;0,-5.7,B;4.42,-3.57,C;3.4,4.31,D;0,-0.62,O',c)
 parte('inscritti','Diametri e quadrilateri inscritti|Diameters and cyclic quadrilaterals|Diámetros y cuadriláteros inscritos',['semicirconferenza','inscritti'])
 s(semi,1,'AB è un diametro. Dall’angolo in A in gradi ricavare gli angoli in B e C.|AB is a diameter. Given the angle at A in degrees, find the angles at B and C.|AB es un diámetro. Dado el ángulo en A en grados, hallar los ángulos en B y C.',
  T`\widehat{A}`,'28;37;54;60;68;78',T`a\widehat{B} a\widehat{C}`,a=>[90-a,90])
 s(semi,2,'AB è un diametro. Con i dati in centimetri trovare il raggio della circonferenza.|AB is a diameter. Use the measurements in centimeters to find the radius.|AB es un diámetro. Con los datos en centímetros hallar el radio de la circunferencia.',
  'AC BC','8 15;9 12;12 35;7 24;18 24;20 21;16 30','lr',(a,z)=>Math.hypot(a,z)/2,
  [T`\angle ACB=90^\circ`,T`AB^2=@1^2+@2^2`,T`AB=\sqrt{256+900}=34`,T`r=\frac{34}{2}`],
  'L’angolo che insiste sul diametro è retto. L’ipotenusa del triangolo coincide con il diametro e il raggio ne è la metà.|The angle subtending a diameter is a right angle. The hypotenuse is the diameter, so halve it to get the radius.|El ángulo que abarca el diámetro es recto. La hipotenusa coincide con el diámetro y el radio es su mitad.')
 s(ins,2,'ABCD è inscritto. Dagli angoli in A e B in gradi ricavare gli angoli in C e D.|ABCD is cyclic. Given the angles at A and B in degrees, find the angles at C and D.|ABCD está inscrito. Dados los ángulos en A y B en grados, hallar los ángulos en C y D.',
  T`\widehat{A} \widehat{B}`,'74 118;67 104;85 107;95 120;50 136;75 109',T`a\widehat{C} a\widehat{D}`,(a,v)=>[180-a,180-v])
 s(ins,3,T`Nel quadrilatero inscritto l’angolo in C supera quello in A di $d$ gradi. Calcolare le due misure.|In the cyclic quadrilateral the angle at C exceeds the angle at A by $d$ degrees. Find both measures.|En el cuadrilátero inscrito el ángulo en C supera al de A en $d$ grados. Hallar las dos medidas.`,
  'd','14;25;32;51;69;79;44',T`a\widehat{A} a\widehat{C}`,d=>[(180-d)/2,(180+d)/2],
  [T`\widehat A+\widehat C=180^\circ`,T`2\widehat A+44^\circ=180^\circ`,T`\widehat A=68^\circ,\quad\widehat C=68^\circ+44^\circ`],
  'I vertici A e C sono opposti. I due angoli intercettano archi che insieme formano la circonferenza e la loro somma è un angolo piatto.|A and C are opposite vertices. The two intercepted arcs form the full circle, so the two angles add up to a straight angle.|A y C son vértices opuestos. Los arcos que abarcan forman la circunferencia completa, por lo que ambos ángulos suman un ángulo llano.')


 const tan=F('Tangenti da un punto esterno|Tangents from an external point|Tangentes desde un punto exterior','0,0 3,4 8.33333,0 3,-4 0,0;3.3,3.775 3.075,3.475 2.775,3.7','-0.48,-0.18,O;3.25,4.35,T;3.29,-4.78,U;9,-0.15,P',{...c,tratteggi:'0,0 8.33333,0'})
 parte('tangenti','Tangenti da un punto esterno|Tangents from an external point|Tangentes desde un punto exterior',['tangenti','circoscritti'])
 s(tan,1,'PT e PU sono tangenti. Da PT in centimetri ricavare la somma delle due lunghezze.|PT and PU are tangent segments. Given PT in centimeters, find their combined length.|PT y PU son segmentos tangentes. Con PT en centímetros hallar la suma de ambas longitudes.',
  'PT','4.4;9;12.5;16;17.8;24','lPT+PU',x=>2*x)
 s(tan,2,'Dati OP e il raggio OT in centimetri trovare la lunghezza della tangente PT.|Given OP and radius OT in centimeters, find the tangent length PT.|Dados OP y el radio OT en centímetros, hallar la longitud de la tangente PT.',
  'OP OT','13 12;15 9;25 15;26 24;34 16;61 11;37 12','lPT',(x,r)=>R(x*x-r*r),
  [T`\angle OTP=90^\circ`,T`PT^2=@1^2-@2^2`,T`PT=\sqrt{1369-144}`,T`12^2+35^2=37^2`],
  'Il raggio è perpendicolare alla tangente nel punto di contatto. OP è il lato opposto all’angolo retto, perciò dal suo quadrato si sottrae quello del raggio.|The radius is perpendicular to the tangent at the point of contact. OP is opposite the right angle, so subtract the squared radius from its square.|El radio es perpendicular a la tangente en el punto de contacto. OP es el lado opuesto al ángulo recto y de su cuadrado se resta el cuadrado del radio.')
 s(tan,2,'Da raggio e tratto di tangente, in centimetri, trovare il perimetro di OTPU.|From the radius and tangent length in centimeters, find the perimeter of OTPU.|A partir del radio y el tramo de tangente, en centímetros, hallar el perímetro de OTPU.',
  'OT PU','7 8;14 10;5.5 11;13 7.5;15 13;8 23','lP_{OTPU}',(r,x)=>2*(x+r))
 s(tan,3,T`Dato in gradi $\alpha=\angle TPU$ fra le tangenti, calcolare l’angolo al centro minore e l’angolo $\angle TOP$.|Given the angle $\alpha=\angle TPU$ between the tangents in degrees, find the minor central angle and $\angle TOP$.|Dado en grados el ángulo $\alpha=\angle TPU$ entre las tangentes, hallar el ángulo central menor y $\angle TOP$.`,
  T`\alpha`,'35;58;74;99;104;128;76',T`a\angle{TOU} a\angle{TOP}`,x=>[180-x,(180-x)/2],
  [T`\angle TOU=360^\circ-2\cdot90^\circ-76^\circ`,T`\triangle OTP\cong\triangle OUP`,T`\angle TOP=\frac{104^\circ}2`],
  'I due angoli di contatto sono retti. I triangoli hanno i tre lati corrispondenti uguali, quindi OP divide a metà l’angolo al centro.|The two angles at the contact points are right angles. The triangles have equal corresponding sides, so OP bisects the central angle.|Los ángulos de contacto son rectos. Los triángulos tienen los tres lados correspondientes iguales, de modo que OP biseca el ángulo central.')

 const reg=F('Raggi e apotema nell’esempio a sei lati|Radii and apothem in the six-sided example|Radios y apotema en el ejemplo de seis lados','-2,3.464 2,3.464 4,0 2,-3.464 -2,-3.464 -4,0 -2,3.464;-2,3.464 0,0 2,3.464;0,3.12 0.34,3.12 0.34,3.464','0,-0.64,O;-2.32,3.83,A;2.32,3.83,B;0,3.83,M;0.39,1.9,a',{tratteggi:'0,0 0,3.464',punti:'0,0'})
 parte('regolari','Angoli dei poligoni regolari e apotema|Angles of regular polygons and apothem|Ángulos de polígonos regulares y apotema',['poligoni','circoscritti'])
 s(reg,1,T`Per un poligono regolare di $n$ lati trovare l’angolo al centro fra due vertici consecutivi.|For a regular polygon with $n$ sides, find the central angle between consecutive vertices.|En un polígono regular de $n$ lados, hallar el ángulo central entre dos vértices consecutivos.`,
  'n','5;8;9;12;15;24;18',T`a\theta`,n=>360/n,
  [T`n\theta=360^\circ`,T`\theta=\frac{360^\circ}{18}`,T`18\cdot20^\circ=360^\circ`],
  'Ogni lato individua un settore con lo stesso angolo al centro. I diciotto settori completano un giro.|Each side determines a sector of the same central angle. The eighteen sectors make one full turn.|Cada lado determina un sector con el mismo ángulo central. Los dieciocho sectores completan una vuelta.')
 s(reg,2,T`Dall’angolo interno $\beta$ in gradi ricavare il numero di lati del poligono regolare.|Given interior angle $\beta$ in degrees, find the number of sides of the regular polygon.|Dado el ángulo interior $\beta$ en grados, hallar el número de lados del polígono regular.`,
  T`\beta`,'108;120;135;144;150;162','nn',x=>360/(180-x))
 const quadrato=F('Apotema di un quadrato|Apothem of a square|Apotema de un cuadrado','0,0 6,0 6,6 0,6 0,0;0,6 3,3 6,6;3,5.63 3.37,5.63 3.37,6','-0.25,6.3,A;6.25,6.3,B;3,6.3,M;3.39,4.52,a;3,2.52,O',{tratteggi:'3,3 3,6',punti:'3,3'})
 s(quadrato,2,'Il perimetro è in centimetri e l’area in centimetri quadrati. Trovare l’apotema del poligono regolare.|The perimeter is in centimeters and area in square centimeters. Find the apothem of the regular polygon.|El perímetro se expresa en centímetros y el área en centímetros cuadrados. Hallar la apotema del polígono regular.',
  'P A','24 36;36 81;40 100;52 169;72 324;100 625','la',(u,a)=>2*a/u)
 s(reg,3,T`In un esagono regolare il raggio è $r$ centimetri. Calcolare apotema e area in forma esatta.|The radius of a regular hexagon is $r$ centimeters. Find its exact apothem and area.|El radio de un hexágono regular es $r$ centímetros. Calcular su apotema y área exactas.`,
  'r','4;6;10;12;14;18;8','la sA',r=>[T`${r/2}\sqrt3`,T`${1.5*r*r}\sqrt3`],
  [T`AB=OA=8,\quad AM=4`,T`OM=\sqrt{8^2-4^2}=\sqrt{48}`,T`P=6\cdot8=48`,T`A=\frac{48\cdot4\sqrt3}{2}`],
  'I sei triangoli centrali sono equilateri. La perpendicolare al lato ne dimezza la lunghezza e consente di calcolare l’apotema con Pitagora.|The six central triangles are equilateral. The perpendicular bisects a side, so use the Pythagorean theorem for the apothem.|Los seis triángulos centrales son equiláteros. La perpendicular divide el lado en dos mitades y permite calcular la apotema con Pitágoras.')

 const sett=F('Settore di angolo al centro θ|Sector with central angle θ|Sector de ángulo central θ','5,0 0,0 -3,4','-0.48,-0.52,O;2.82,-0.61,r;0.6,1.2,θ',{...c,poligoni:'0,0 '+Array.from({length:51},(_,j)=>{const a=Math.acos(-.6)*j/50;return (5*Math.cos(a)).toFixed(4)+','+(5*Math.sin(a)).toFixed(4)}).join(' ')})
 const coro=F('Corona circolare|Circular annulus|Corona circular','0,0 5,0;0,0 0,2.4','-0.38,-0.56,O;3.5,-0.68,R;0.4,1.19,r',{cerchi:'0,0,5;0,0,2.4,foro',punti:'0,0'})
 parte('settori','Archi, settori e corone circolari|Arcs, sectors and annuli|Arcos, sectores y coronas circulares',['lunghezze','aree'])
 s(sett,1,'Dal diametro in centimetri calcolare la lunghezza dell’intera circonferenza e l’area del cerchio.|Given the diameter in centimeters, find the full circumference and the area of the disk.|A partir del diámetro en centímetros, calcular la longitud de la circunferencia completa y el área del círculo.',
  'd','8;16;24;30;42;56','lC sA',d=>[p(d),p(d*d,4)])
 s(sett,2,T`Dati il raggio in centimetri e $\theta$ in gradi, calcolare la lunghezza dell’arco.|Given the radius in centimeters and $\theta$ in degrees, find the arc length.|Dados el radio en centímetros y $\theta$ en grados, hallar la longitud del arco.`,
  T`r \theta`,'8 45;10 72;15 50;12 110;14 120;18 96;21 60',T`l\ell`,(r,x)=>p(r*x,180),
  [T`\frac{\ell}{2\pi r}=\frac{\theta}{360^\circ}`,T`\ell=\frac{60}{360}\cdot 2\pi\cdot21`,T`\ell=\frac{42\pi}{6}`],
  'Un angolo di sessanta gradi copre un sesto di giro. L’arco misura quindi un sesto dell’intera circonferenza.|Sixty degrees is one sixth of a turn. The arc is therefore one sixth of the circumference.|Sesenta grados cubren un sexto de vuelta. El arco mide por tanto un sexto de la circunferencia.')
 s(sett,2,T`Trovare l’area del settore dai valori del raggio in centimetri e di $\theta$ in gradi.|Find the sector area using the radius in centimeters and $\theta$ in degrees.|Hallar el área del sector a partir del radio en centímetros y de $\theta$ en grados.`,
  T`r \theta`,'7 120;9 80;12 135;10 54;16 45;20 108','sA',(r,x)=>p(r*r*x,360))
 s(coro,3,T`Dai raggi in centimetri calcolare l’area della corona e la lunghezza complessiva dei due bordi.|Given the radii in centimeters, find the annulus area and the combined length of its two boundaries.|Dados los radios en centímetros, calcular el área de la corona y la longitud total de sus dos bordes.`,
  'R r','9 5;12 7;15 9;18 4;21 8;26 20;14 6','sA lL',(a,z)=>[p(a*a-z*z),p(2*(a+z))],
  [T`A=\pi(@1^2-@2^2)`,T`A=\pi(196-36)`,T`L=2\pi(14+6)`],
  'Per l’area si toglie il disco interno. Per il contorno si percorrono entrambi i bordi e si sommano le due circonferenze.|Subtract the inner disk for the area. For the boundary length, trace both edges and add the two circumferences.|Para el área se resta el disco interior. Para el contorno se recorren ambos bordes y se suman las dos circunferencias.')
}
