import {fisica} from '../../fisica-scuola.mjs'
export default function(b) {
 const {parte,serie:z,s,misure:M,F,dati:D,righe:G,p}=fisica(b),T=String.raw
 const v=(q,a,b,u='')=>T`\vec{${q}}=${p(a,b)}`+(u?T`\,\mathrm{${u}}`:'')
 const S=(a,b)=>v('s',a,b,'m'), coppia=(a,b,c,d)=>D(v('u',a,b),v('v',c,d))
 const A=(a,b,c,d)=>D('A'+p(a,b),'B'+p(c,d))
 const assi='0,0,6.6,0;0,0,0,4.7',xy='6.6,-0.36,x;-0.4,4.6,y'
 const due=F('Due spostamenti con lo stesso verso|Two displacements in the same direction|Dos desplazamientos en el mismo sentido','',
  '-0.3,-0.3,A;4.35,1.8,B;1.25,2.4,C;5.9,4.5,D',{frecce:'0,0,4,1.65;1.6,2.55,5.6,4.2',punti:'0,0;1.6,2.55'})
 parte('scala','Frecce e disegni in scala|Arrows and scale drawings|Flechas y dibujos a escala',['definizione','traslazione'])
 z(1,'Un centimetro di disegno rappresenta $k$ metri. Trova la lunghezza reale dello spostamento raffigurato da una freccia lunga $l$.|One centimetre on the drawing represents $k$ metres. Find the actual displacement magnitude represented by an arrow of length $l$.|Un centímetro del dibujo representa $k$ metros. Halla el módulo del desplazamiento real indicado por una flecha de longitud $l$.',
 'k l:cm','6 4;7 2;8 3.5;12 1.5;15 4;18 2.5;16 3.5','s:m',(k,l)=>k*l,
 [T`s=l\cdot16\,\mathrm{m/cm}`,T`s=3{,}5\cdot16\,\mathrm m`],
 'La scala associa una misura reale a ogni centimetro della freccia. Tre centimetri valgono 48 metri e mezzo centimetro ne aggiunge otto.|The scale assigns a real distance to each centimetre of the arrow. Three centimetres represent 48 metres and half a centimetre adds eight.|La escala asigna una medida real a cada centímetro de la flecha. Tres centímetros representan 48 metros y medio centímetro añade ocho.')
 s(2,T`La freccia da $C$ a $D$ è la traslazione della freccia da $A$ a $B$. Trova $D$ in coordinate di griglia.|The arrow from $C$ to $D$ is a translation of the arrow from $A$ to $B$. Find the grid coordinates of $D$.|La flecha de $C$ a $D$ es una traslación de la flecha de $A$ a $B$. Halla las coordenadas de $D$ en la cuadrícula.`,
 '1 1 4 2 3 5;2 3 7 6 4 7;0 2 3 4 1 5;2 1 8 3 4 5;3 4 7 5 5 7;1 4 6 7 3 9;2 2 7 4 4 6',(a,b,c,d,e,f)=>[G(A(a,b,c,d),'C'+p(e,f)),'D'+p(e+c-a,f+d-b)],
 [T`\overrightarrow{AB}=(7-2;4-2)=(5;2)`,T`D=(4+5;6+2)`],
 'Applica al punto C gli stessi due incrementi. Sottraendo C da D devi ritrovare cinque passi verso destra e due verso l’alto.|Apply the same two changes to C. Subtracting C from D should give five steps right and two up.|Aplica a C los mismos dos incrementos. Al restar C de D debes obtener cinco pasos hacia la derecha y dos hacia arriba.',due)
 z(3,'Una freccia di $l$ rappresenta uno spostamento $s$. Riduci le lunghezze sul foglio del $p$ per cento. Quanti metri rappresenta ora un centimetro?|An arrow of length $l$ represents displacement $s$. Reduce the lengths on paper by $p$ per cent. How many metres does one centimetre now represent?|Una flecha de longitud $l$ representa un desplazamiento $s$. Reduce las longitudes del dibujo un $p$ por ciento. ¿Cuántos metros representa ahora un centímetro?',
 'l:cm s:m p','5 80 20;8 54 25;10 35 50;12 72 40;6 36 25;9 54 20','k:m/cm',(l,s,p)=>s/(l*(1-p/100)))

 const proj=F('Le proiezioni sugli assi cartesiani|Projections on the coordinate axes|Proyecciones sobre los ejes cartesianos','',
  xy+';4.9,3.8,B;-0.36,-0.36,O;2.42,-0.43,s_x;-0.5,1.75,s_y',{frecce:assi+';0,0,4.8,3.4',tratteggi:'0,3.4 4.8,3.4 4.8,0'})
 parte('componenti','Dalle posizioni alle componenti|From positions to components|De las posiciones a las componentes',['componenti','punti-estremi'])
 s(1,'Un robot si sposta da $A$ a $B$. Scrivi le componenti dello spostamento. Le coordinate sono in metri.|A robot moves from $A$ to $B$. Give the displacement components. Coordinates are in metres.|Un robot se desplaza de $A$ a $B$. Escribe las componentes del desplazamiento. Las coordenadas están en metros.',
 '1 3 7 1;4 2 1 8;-3 2 4 -5;2 6 2 -1;-4 -1 5 0;7 -2 -1 -8;5 -3 1 4',(a,b,c,d)=>[A(a,b,c,d),S(c-a,d-b)],
 [T`s_x=x_B-x_A=(1-5)\,\mathrm m=-4\,\mathrm m`,T`s_y=y_B-y_A=(4-(-3))\,\mathrm m=7\,\mathrm m`],
 'Per ogni asse sottrai la coordinata iniziale da quella finale. Quattro metri a sinistra e sette in alto portano esattamente da A a B.|On each axis subtract the initial coordinate from the final one. Four metres left and seven up take you exactly from A to B.|En cada eje resta la coordenada inicial de la final. Cuatro metros hacia la izquierda y siete hacia arriba llevan de A a B.')
 z(2,'Per andare da $O$ a $B$ si contano $a$ passi a destra e $b$ in alto. Ogni passo orizzontale vale $u$ e ogni passo verticale vale $v$. Trova le componenti.|From $O$ to $B$ count $a$ steps right and $b$ up. Each horizontal step is $u$ and each vertical step is $v$. Find the components.|Desde $O$ hasta $B$ se cuentan $a$ pasos a la derecha y $b$ hacia arriba. Cada paso horizontal vale $u$ y cada paso vertical vale $v$. Halla las componentes.',
 'a b u:m v:m','6 2 0.5 2;8 3 1.5 2;7 4 2 1.5;10 6 1.2 0.8;12 7 0.5 0.25;9 4 0.2 0.6','s_x:m s_y:m',(a,b,u,v)=>[a*u,b*v],null,null,proj)
 s(3,'In una foto $x$ cresce a destra e $y$ in basso. Ogni pixel vale $k$ millimetri in entrambe le direzioni. Ricava lo spostamento da $A$ a $B$ con assi positivi a destra e in alto.|In a photo $x$ increases rightwards and $y$ downwards. Each pixel represents $k$ millimetres in both directions. Find the displacement from $A$ to $B$ using positive axes rightwards and upwards.|En una foto $x$ crece hacia la derecha e $y$ hacia abajo. Cada píxel vale $k$ milímetros en ambas direcciones. Calcula el desplazamiento de $A$ a $B$ con ejes positivos a la derecha y hacia arriba.',
 '12 28 20 24 3;25 15 10 18 2;36 44 31 52 5;42 9 50 21 4;50 70 40 56 3;18 19 18 14 6;20 16 32 21 2',(a,b,c,d,k)=>[G(A(a,b,c,d),'k='+k),v('s',(c-a)*k,(b-d)*k,'mm')],
 [T`\Delta x=32-20=12,\qquad \Delta y=21-16=5`,T`s_x=12\cdot2\,\mathrm{mm},\qquad s_y=-5\cdot2\,\mathrm{mm}`],
 'Sul sensore aumentano entrambe le coordinate. Nel sistema richiesto il moto verso il basso ha componente verticale negativa, quindi cambia il segno solo della seconda componente.|Both coordinates increase on the sensor. In the requested frame downward motion has a negative vertical component, so reverse only the second sign.|En el sensor aumentan ambas coordenadas. En el sistema pedido el movimiento hacia abajo tiene componente vertical negativa, por lo que solo cambia el segundo signo.')

 const punta=F('La somma con il metodo punta-coda|Adding vectors head to tail|Suma de vectores por el método punta-cola','',
 '-0.36,-0.3,O;1.76,-0.07,u;3.86,0.42,A;5.49,2.4,v;6.5,3.85,B;2.8,2.25,r',
 {frecce:'0,0,3.72,0.9;3.72,0.9,6.16,3.5;0,0,6.16,3.5'})
 parte('somma','Comporre due spostamenti|Combining two displacements|Componer dos desplazamientos',['operazioni'])
 s(1,T`Calcola $\vec r=\vec u+\vec v$ con il metodo punta-coda.|Find $\vec r=\vec u+\vec v$ by the head-to-tail method.|Calcula $\vec r=\vec u+\vec v$ por el método punta-cola.`,
 '3 1 2 3;5 1 1 4;6 3 4 5;4 2 2 7;7 2 4 3;8 3 1 6;6 1 3 4',(a,b,c,d)=>[coppia(a,b,c,d),v('r',a+c,b+d)],
 [T`r_x=u_x+v_x=6+3=9`,T`r_y=u_y+v_y=1+4=5`],
 'Porta la coda della seconda freccia sulla punta della prima. La somma collega O a B. Togliendo il secondo spostamento torni alle coordinate di A.|Place the tail of the second arrow at the tip of the first. The sum joins O to B. Subtract the second displacement to recover the coordinates of A.|Apoya la cola de la segunda flecha en la punta de la primera. La suma une O con B. Al restar el segundo desplazamiento recuperas las coordenadas de A.',punta)
 s(2,T`Trova il secondo vettore $\vec v$ sapendo che $\vec u+\vec v=\vec r$.|Find the second vector $\vec v$ given $\vec u+\vec v=\vec r$.|Halla el segundo vector $\vec v$ sabiendo que $\vec u+\vec v=\vec r$.`,
 '4 -1 1 6;3 6 -4 5;-6 4 -2 -3;2 -1 -6 3;4 8 7 3;-8 -2 0 -7',(a,b,c,d)=>[D(v('u',a,b),v('r',c,d)),v('v',c-a,d-b)])
 s(3,T`Scegli $k$ affinché la somma sia orizzontale e indica la componente orizzontale della somma.|Choose $k$ so the sum is horizontal and give its horizontal component.|Elige $k$ para que la suma sea horizontal e indica la componente horizontal de la suma.`,
 '3 10 6 2;-4 18 -2 3;5 -12 7 4;8 16 -4 8;-4 -24 1 6;2 15 -7 5;3 -14 5 7',(a,b,c,d)=>[coppia(a,b,c,d+'k'),M('k r_x',-b/d,a+c)],
 [T`r_y=-14+7k=0`,T`7k=14,\qquad r_x=3+5`],
 'Una freccia orizzontale ha componente verticale nulla. Con il valore trovato i contributi verticali sono opposti e la componente orizzontale resta positiva.|A horizontal arrow has zero vertical component. With this value the vertical contributions cancel and the horizontal component is positive.|Una flecha horizontal tiene componente vertical nula. Con el valor hallado se anulan las contribuciones verticales y la componente horizontal queda positiva.')


 const punte=F('Dalla punta di v alla punta di u|From the tip of v to the tip of u|Desde la punta de v hasta la de u','',
 '-0.3,-0.36,O;0.18,1.8,v;2.77,-0.1,u;1.22,4.38,B;5.9,1,A;3.75,2.73,d',
 {frecce:'0,0,1.3,3.8;0,0,5.5,0.83;1.3,3.8,5.5,0.83'})
 parte('differenze','Differenza e ordine dei vettori|Vector difference and order|Diferencia y orden de los vectores',['differenza-punte','operazioni'])
 s(1,T`I vettori partono da $O$. Calcola $\vec d=\vec u-\vec v$, diretta da $B$ ad $A$.|The vectors start at $O$. Find $\vec d=\vec u-\vec v$, pointing from $B$ to $A$.|Los vectores parten de $O$. Calcula $\vec d=\vec u-\vec v$, dirigida de $B$ a $A$.`,
 '8 2 3 6;7 2 1 4;9 4 5 8;6 1 2 3;5 1 3 8;9 2 2 7;8 3 2 9',(a,b,c,d)=>[coppia(a,b,c,d),v('d',a-c,b-d)],
 [T`d_x=x_A-x_B=8-2=6`,T`d_y=y_A-y_B=3-9=-6`],
 'Parti dalla punta del vettore sottratto. A si trova a destra e più in basso di B. Controlla che la prima componente sia positiva e la seconda negativa.|Start at the tip of the vector being subtracted. A lies to the right of B and below it. Check for a positive first component and a negative second one.|Parte de la punta del vector que se resta. A queda a la derecha y por debajo de B. Comprueba que la primera componente sea positiva y la segunda negativa.',punte)
 s(2,T`Calcola $\vec v-\vec u$ e poi $\vec u-\vec v$.|Find $\vec v-\vec u$ and then $\vec u-\vec v$.|Calcula $\vec v-\vec u$ y luego $\vec u-\vec v$.`,
 '-2 9 -3 -1;5 4 -8 -2;6 1 -2 1;3 -5 -6 -3;-4 -2 -5 -8;2 4 2 -7',(a,b,c,d)=>[coppia(a,b,c,d),D(p(c-a,d-b),p(a-c,b-d))])
 s(3,T`Conosci la somma $\vec r=\vec u+\vec v$ e la differenza $\vec d=\vec u-\vec v$. Ricostruisci i due vettori.|The sum $\vec r=\vec u+\vec v$ and difference $\vec d=\vec u-\vec v$ are known. Recover both vectors.|Conoces la suma $\vec r=\vec u+\vec v$ y la diferencia $\vec d=\vec u-\vec v$. Reconstruye los dos vectores.`,
 '4 8 -2 6;-1 7 3 -5;6 -4 10 2;7 9 5 -1;4 -6 -8 2;-5 3 -7 9;8 2 4 -8',(a,b,c,d)=>[D(v('r',a,b),v('d',c,d)),coppia((a+c)/2,(b+d)/2,(a-c)/2,(b-d)/2)],
 [T`2\vec u=\vec r+\vec d=(12;-6)`,T`2\vec v=\vec r-\vec d=(4;10)`],
 'Somma le due equazioni per eliminare il secondo vettore, poi sottraile per eliminare il primo. Dividi entrambe le coppie per due. La somma restituisce il dato iniziale.|Add the equations to eliminate the second vector, then subtract them to eliminate the first. Halve both pairs. Adding the results recovers the original sum.|Suma las ecuaciones para eliminar el segundo vector y luego réstalas para eliminar el primero. Divide los dos pares entre dos. La suma reproduce el dato inicial.')

 parte('multipli','Moltiplicazione per un numero|Multiplication by a scalar|Multiplicación por un número',['scalare','collineari'])
 s(1,T`Calcola $k\vec u$.|Find $k\vec u$.|Calcula $k\vec u$.`,
 '2 3 -3;3 -4 2;4 -2 -5;0 -6 3;-8 5 -2;-3 7 4;3 -5 -4',(a,b,k)=>[D(v('u',a,b),'k='+k),p(a*k,b*k)],
 [T`k u_x=(-4)\cdot3=-12`,T`k u_y=(-4)\cdot(-5)=20`],
 'Moltiplica entrambe le componenti per lo stesso numero. Il segno negativo del fattore inverte il verso e il modulo diventa quattro volte quello iniziale.|Multiply both components by the same number. The negative factor reverses the direction and makes the magnitude four times the original.|Multiplica las dos componentes por el mismo número. El factor negativo invierte el sentido y el módulo pasa a ser cuatro veces el inicial.')
 s(2,T`I vettori sono paralleli. Ricava il numero $k$ tale che $\vec v=k\vec u$.|The vectors are parallel. Find $k$ such that $\vec v=k\vec u$.|Los vectores son paralelos. Halla $k$ tal que $\vec v=k\vec u$.`,
 '4 6 -0.5;2 -8 1.5;-3 9 3;8 12 -0.25;-6 -2 -2.5;7 4 -3',(a,b,k)=>[coppia(a,b,k*a,k*b),M('k',k)])
 s(3,T`Scrivi le componenti del vettore $2\vec u-3\vec v$ e calcolane il modulo al quadrato.|Write the components of $2\vec u-3\vec v$ and find its squared magnitude.|Escribe las componentes de $2\vec u-3\vec v$ y calcula el cuadrado de su módulo.`,
 '5 3 2 -4;-2 6 3 1;4 -5 1 0;8 2 -1 -3;1 4 -2 3;3 -8 5 -2;4 7 1 6',(a,b,c,d)=>{
   const x=2*a-3*c,y=2*b-3*d
   return [coppia(a,b,c,d),D(p(x,y),String(x*x+y*y))]
 },
 [T`2\vec u=(8;14),\qquad 3\vec v=(3;18)`,T`2\vec u-3\vec v=(8-3;14-18)`,T`5^2+(-4)^2=25+16`],
 'Esegui prima i due prodotti, poi la sottrazione. Il quadrato del modulo è la somma dei quadrati delle componenti ottenute. Il secondo quadrato è positivo.|Work out both products before subtracting. The squared magnitude is the sum of the squares of the resulting components. The second square is positive.|Calcula los dos productos antes de restar. El cuadrado del módulo es la suma de los cuadrados de las componentes obtenidas. El segundo cuadrado es positivo.')

 const tri=F('Componenti perpendicolari e modulo|Perpendicular components and magnitude|Componentes perpendiculares y módulo','0,0 5,0 5,3.5;4.56,0 4.56,0.44 5,0.44',
 '2.5,-0.4,a;5.44,1.75,b;2.24,2.05,s',{frecce:'0,0,5,3.5'})
 parte('moduli','Pitagora e componente mancante|Pythagoras and the missing component|Pitágoras y componente desconocida',['modulo','componente-mancante'])
 z(1,'Un escursionista cammina verso est per $a$ e poi verso nord per $b$. Quanto dista in linea retta dalla partenza?|A hiker walks east for $a$ and then north for $b$. Find the straight-line distance from the start.|Un excursionista camina $a$ hacia el este y luego $b$ hacia el norte. Halla la distancia en línea recta al punto de partida.',
 'a:m b:m','120 50;240 100;150 80;200 150;350 120;400 90;280 210','s:m',(a,b)=>Math.hypot(a,b),
 [T`s^2=a^2+b^2`,T`s^2=(78400+44100)\,\mathrm{m}^2`,T`s=\sqrt{122500}\,\mathrm m`],
 'Lo spostamento è l’ipotenusa del triangolo. Deve superare il cateto maggiore e restare inferiore alla lunghezza del cammino, che è di 490 metri.|The displacement is the hypotenuse. It must exceed the longer leg and be shorter than the path length of 490 metres.|El desplazamiento es la hipotenusa. Debe superar el cateto mayor y ser menor que la longitud del camino, que es de 490 metros.',tri)
 z(2,'Lo spostamento ha modulo $s$ e ha una componente rivolta verso il basso, con asse verticale positivo verso l’alto. Trova $s_y$.|The displacement has magnitude $s$ and a downward vertical component, with the positive vertical axis pointing up. Find $s_y$.|El desplazamiento de módulo $s$ tiene una componente dirigida hacia abajo y el eje vertical positivo apunta hacia arriba. Halla $s_y$.',
 's:m s_x:m','17 15;41 9;26 -10;25 -7;50 30;65 -33;37 -12','s_y:m',(s,x)=>-Math.sqrt(s*s-x*x),
 [T`s_y^2=s^2-s_x^2`,T`s_y^2=(37^2-(-12)^2)\,\mathrm{m}^2=1225\,\mathrm{m}^2`,T`s_y=-\sqrt{1225}\,\mathrm m`],
 'La radice positiva dà il valore assoluto. Usa il segno meno perché il moto ha una componente verso il basso. Ricomponendo i quadrati ritrovi 1369 metri quadrati.|The positive root gives the absolute value. Use the minus sign because the motion has a downward component. The squares add to 1369 square metres.|La raíz positiva da el valor absoluto. Usa el signo negativo porque hay movimiento hacia abajo. Los cuadrados suman 1369 metros cuadrados.')
 s(3,T`Un vettore ha modulo $r$ e componenti $(x;y)$ con $y>0$. Trova tutti i valori di $x$ compatibili con il dato di $y$.|A vector of magnitude $r$ has components $(x;y)$ with $y>0$. Find every value of $x$ consistent with the given $y$.|Un vector de módulo $r$ tiene componentes $(x;y)$ con $y>0$. Halla todos los valores de $x$ compatibles con el dato de $y$.`,
 '13 12;15 15;25 20;9 12;10 8;7 11',(r,y)=>[M('r y',r,y),r<y?T`\varnothing`:r===y?'x=0':T`x=\pm`+Math.sqrt(r*r-y*y)])


 parte('retta','Versi opposti e limiti del modulo|Opposite directions and bounds on magnitude|Sentidos opuestos y límites del módulo',['collineari','limiti-modulo'])
 z(1,'Su una pista rettilinea procedi per $a$ nel verso positivo, per $b$ nel verso opposto e per $c$ ancora nel verso positivo. Trova lo spostamento con segno e la distanza percorsa.|On a straight track travel $a$ in the positive direction, $b$ in the opposite direction and $c$ in the positive direction. Find signed displacement and total distance.|En una pista recta avanzas $a$ en sentido positivo, $b$ en sentido opuesto y $c$ otra vez en sentido positivo. Halla el desplazamiento con signo y la distancia recorrida.',
 'a:m b:m c:m','12 18 2;14 21 9;16 8 4;30 42 12;28 63 17;34 36 11;18 26 5','s_x:m d:m',(a,b,c)=>[a-b+c,a+b+c],
 [T`s_x=(18-26+5)\,\mathrm m`,T`d=(18+26+5)\,\mathrm m`],
 'Il segno dipende dal verso soltanto nello spostamento. L’arrivo è tre metri prima dell’origine nel verso negativo. La distanza somma tutti i tratti percorsi.|Only displacement takes the direction signs into account. You finish three metres on the negative side of the origin. Distance adds the lengths of all stretches.|El signo depende del sentido solo en el desplazamiento. Terminas tres metros del lado negativo del origen. La distancia suma todos los tramos recorridos.')
 z(2,T`Due forze di moduli $A$ e $B$ formano un angolo variabile. Trova il minimo e il massimo modulo della somma.|Two forces of magnitudes $A$ and $B$ form a variable angle. Find the minimum and maximum magnitudes of their sum.|Dos fuerzas de módulos $A$ y $B$ forman un ángulo variable. Halla los módulos mínimo y máximo de la suma.`,
 'A:N B:N','7 22;18 25;34 19;21 14;30 30;45 12','R_{\\min}:N R_{\\max}:N',(a,b)=>[Math.abs(a-b),a+b])
 z(3,'Fai variare l’angolo fra due forze di moduli costanti $A$ e $B$, con $A$ maggiore o uguale a $B$. Dai valori estremi del modulo risultante risali ad $A$ e $B$.|Vary the angle between two forces of constant magnitudes $A$ and $B$, with $A$ at least as large as $B$. Recover $A$ and $B$ from the extreme resultant magnitudes.|Varía el ángulo entre dos fuerzas de módulos constantes $A$ y $B$, con $A$ mayor o igual que $B$. Deduce $A$ y $B$ de los valores extremos del módulo resultante.',
 'R_{\\min}:N R_{\\max}:N','8 42;9 21;12 54;0 48;13 35;7 51;6 32','A:N B:N',(u,w)=>[(w+u)/2,(w-u)/2],
 [T`A+B=32\,\mathrm N,\qquad A-B=6\,\mathrm N`,T`2A=38\,\mathrm N,\qquad 2B=26\,\mathrm N`],
 'Concordi, le forze danno la somma dei moduli. Opposte, danno la differenza. Le due equazioni permettono di risalire ai moduli. Verifica sia la somma sia la differenza.|Aligned forces give the sum of magnitudes. Opposite forces give the difference. Use these two equations to recover the magnitudes. Check both the sum and the difference.|Con el mismo sentido las fuerzas dan la suma de módulos. Con sentidos opuestos dan la diferencia. Usa ambas ecuaciones para recuperar los módulos. Comprueba la suma y la diferencia.')

 const chiuso=F('Il terzo spostamento riporta in O|The third displacement returns to O|El tercer desplazamiento lleva de vuelta a O','',
 '-0.37,-0.3,O;6.3,0,A;3.65,4.56,B;3,-0.44,a;5.36,2.1,b;1.4,2.35,c',
 {frecce:'0,0,6,0;6,0,3.54,4;3.54,4,0,0'})
 parte('chiusura','L’equilibrante e il ritorno alla partenza|Equilibrant and return to the start|Vector equilibrante y regreso al origen',['equilibrante','operazioni'])
 z(1,'Trova le componenti dell’unica forza che annulla la risultante indicata.|Find the components of the single force that cancels the given resultant.|Halla las componentes de la única fuerza que anula la resultante indicada.',
 'R_x:N R_y:N','5 -2;-8 9;0 12;-7 -3;18 0;14 23','E_x:N E_y:N',(a,b)=>[-a,-b])
 s(2,T`Tre spostamenti chiudono un triangolo. Ricava $\vec c$ in metri dai primi due.|Three displacements close a triangle. Find $\vec c$ in metres from the first two.|Tres desplazamientos cierran un triángulo. Halla $\vec c$ en metros a partir de los dos primeros.`,
 '9 4 5;12 3 6;15 6 8;20 11 12;8 5 4;10 2 3;14 5 7',(a,u,w)=>[G(v('a',a,0,'m'),v('b',-u,w,'m')),v('c',u-a,-w,'m')],
 [T`\vec a+\vec b=(14-5;0+7)\,\mathrm m=(9;7)\,\mathrm m`,T`\vec a+\vec b+\vec c=\vec 0`,T`\vec c=-(\vec a+\vec b)`],
 'Il terzo spostamento collega B con O. Calcola prima dove arrivi con i primi due tratti, poi cambia entrambi i segni. La somma lungo ciascun asse deve valere zero.|The last displacement takes you from B to O. Find the endpoint of the first two legs and reverse both signs. The sum on each axis must equal zero.|El último desplazamiento lleva de B a O. Halla el punto de llegada de los dos primeros tramos e invierte ambos signos. La suma en cada eje debe ser cero.',chiuso)
 s(3,T`Due forze hanno le componenti indicate in newton. Trova l’equilibrante $\vec E$ e il suo modulo.|Two forces have the components shown in newtons. Find the equilibrant $\vec E$ and its magnitude.|Dos fuerzas tienen las componentes indicadas en newtons. Halla la equilibrante $\vec E$ y su módulo.`,
 '7 2 -4 2;3 -5 -8 -7;-3 8 11 7;8 9 -15 15;10 -5 2 -11;-4 7 4 -14;8 -4 -14 12',(a,b,c,d)=>[D(v('A',a,b),v('B',c,d)),G(v('E',-a-c,-b-d,'N'),M('E:N',Math.hypot(a+c,b+d)))],
 [T`\vec R=(8-14;-4+12)\,\mathrm N=(-6;8)\,\mathrm N`,T`\vec E=-\vec R,\qquad E^2=(6^2+(-8)^2)\,\mathrm{N}^2`,T`E=\sqrt{100}\,\mathrm N`],
 'L’equilibrante ha lo stesso modulo della risultante e verso opposto. Sommando le componenti di tutte e tre le forze ottieni zero su entrambi gli assi.|The equilibrant has the same magnitude as the resultant and points the other way. Adding all three forces gives zero on both axes.|La equilibrante tiene el mismo módulo que la resultante y sentido opuesto. Al sumar las tres fuerzas obtienes cero en ambos ejes.')
}
