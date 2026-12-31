export default function ({parte,gruppo,es,guida}) {
  const T=String.raw;
  const cinque=(l,f)=>[[2,5,-3],[3,4,2],[4,3,-1],[5,2,4],[6,7,-2]].forEach(([a,b,c],i)=>es(l,...f(a,b,c,i)));
  const num=x=>String(x).replace('.','{,}');
  const U=u=>T`\,\mathrm{${u}}`;
  const dato=(s,x,u)=>s+'='+num(x)+U(u);
  const ris=(s,x,u)=>s+(Math.abs(x-Number(x.toPrecision(3)))>1e-10?T`\approx `:'=')+num(Number(x.toPrecision(3)))+U(u);
  const vett=(s,x,y,u)=>T`\vec{${s}}=(${num(x)}\,;\,${num(y)})${U(u)}`;
  const riga=(...s)=>s.join(T`,\quad `);
  const righe=(...x)=>T`\begin{gathered}${x.join(T`\\ `)}\end{gathered}`;
  const m='m',s='s',vel='m/s',acc='m/s^2';
  const rad=x=>x*Math.PI/180;
  const deg=x=>T`${num(Number(x.toPrecision(3)))}^\circ`;

  const N='N',J='J',Nm=T`N\cdot m`;
  const F=(x,y)=>vett('F',x,y,N),sp=(x,y)=>vett('s',x,y,m);
  const kg='kg';
  parte('prefissi','Prefissi e conversioni|Prefixes and unit conversions|Prefijos y conversiones',['sistema-internazionale','multipli-e-sottomultipli','conversione-di-unita']);
  const area=T`Il sensore di una camera ha area attiva $A$. Convertirla in metri quadrati.|A camera sensor has active area $A$. Convert it to square meters.|El sensor de una cámara tiene área activa $A$. Convertirla a metros cuadrados.`;
  guida(area,[dato('A',245,'mm^2'),T`1\,\mathrm{mm}=10^{-3}\,\mathrm{m}`,T`1\,\mathrm{mm^2}=(10^{-3}\,\mathrm{m})^2=10^{-6}\,\mathrm{m^2}`,T`A=245\cdot10^{-6}\,\mathrm{m^2}=2{,}45\cdot10^{-4}\,\mathrm{m^2}`],
    'L’area è un prodotto di due lunghezze. Occorre quindi usare il prefisso milli due volte. Il valore numerico diminuisce perché il metro quadrato è più grande del millimetro quadrato.|Area is a product of two lengths, so apply the milli prefix twice. The numerical value decreases because a square meter is larger than a square millimeter.|El área es producto de dos longitudes, por lo que se aplica dos veces el prefijo mili. El valor numérico disminuye porque el metro cuadrado es mayor que el milímetro cuadrado.');
  const dens=T`Un campione omogeneo di massa $m$ occupa un volume $V$. Calcolarne la densità in $\mathrm{kg/m^3}$.|A uniform sample of mass $m$ occupies volume $V$. Find its density in $\mathrm{kg/m^3}$.|Una muestra homogénea de masa $m$ ocupa un volumen $V$. Hallar su densidad en $\mathrm{kg/m^3}$.`;
  guida(dens,[T`m=43{,}2\,\mathrm g,\quad V=16{,}0\,\mathrm{cm^3}`,T`\rho=\frac{m}{V},\quad V=16{,}0(10^{-2}\,\mathrm m)^3`,T`\rho=\frac{43{,}2\cdot10^{-3}\,\mathrm{kg}}{16{,}0\cdot10^{-6}\,\mathrm{m^3}}`,T`\rho=2{,}70\cdot10^3\,\mathrm{kg/m^3}`],
    'Il volume richiede il cubo del fattore di conversione della lunghezza. Dopo aver convertito anche la massa, dividiamo per il volume. L’omogeneità consente di attribuire il rapporto a tutto il materiale.|Volume requires cubing the length conversion factor. Convert the mass as well, then divide by the volume. Uniformity makes this ratio valid throughout the material.|El volumen exige elevar al cubo el factor de conversión de longitud. Se convierte también la masa y se divide por el volumen. La homogeneidad permite aplicar el cociente a todo el material.');
  gruppo('Convertire in secondi la durata di un impulso laser.|Convert the duration of a laser pulse to seconds.|Convertir a segundos la duración de un pulso láser.');
  cinque(1,(a,b)=>[dato('T',10*a+b,T`\mu s`),T`T=${num(a+b/10)}\cdot10^{-5}\,\mathrm s`]);
  gruppo(area);
  cinque(2,(a,b)=>[dato('A',100*a+10*b+1,'mm^2'),T`A=${num((100*a+10*b+1)/100)}\cdot10^{-4}\,\mathrm{m^2}`]);
  gruppo(dens);
  cinque(2,(a,b)=>[riga(dato('m',a*(b+10),'g'),dato('V',2*(b+10),'cm^3')),T`\rho=${500*a}\,\mathrm{kg/m^3}`]);
  gruppo(T`Una pompa eroga $V$ in un intervallo $\Delta t$. Trovare la portata media in $\mathrm{m^3/s}$.|A pump delivers $V$ over an interval $\Delta t$. Find the average flow rate in $\mathrm{m^3/s}$.|Una bomba suministra $V$ durante un intervalo $\Delta t$. Hallar el caudal medio en $\mathrm{m^3/s}$.`);
  cinque(3,(a,b)=>[riga(dato('V',a*b,'cm^3'),dato(T`\Delta t`,b*20,'ms')),T`Q=${num(a/2)}\cdot10^{-4}\,\mathrm{m^3/s}`]);

  parte('dimensioni','Controlli dimensionali|Dimensional checks|Comprobaciones dimensionales',['grandezze-fondamentali-e-derivate','dimensioni','omogeneita-dimensionale']);
  const coeff=T`Un sensore registra la posizione $x$ in metri e il tempo $t$ in secondi. Ricavare l’unità SI di $C$.|A sensor records position $x$ in meters and time $t$ in seconds. Find the SI unit of $C$.|Un sensor registra la posición $x$ en metros y el tiempo $t$ en segundos. Deducir la unidad SI de $C$.`;
  guida(coeff,[T`x=x_0+Ct^2,\quad x_0=2\,\mathrm m,\quad x(3\,\mathrm s)=20\,\mathrm m`,T`C=\frac{x-x_0}{t^2},\qquad [C]=LT^{-2}`,T`C=\frac{(20-2)\,\mathrm m}{(3\,\mathrm s)^2}`,T`C=2\,\mathrm{m/s^2}`],
    'I due termini sommati devono essere lunghezze. Si divide quindi una lunghezza per un tempo al quadrato. L’unità è quella di un’accelerazione, anche se il coefficiente vale metà dell’accelerazione in questo moto.|Both terms in the sum must be lengths. Divide a length by a squared time. The unit is that of acceleration, although the coefficient is half the acceleration for this motion.|Ambos sumandos deben ser longitudes. Se divide una longitud por un tiempo al cuadrado. La unidad es la de una aceleración, aunque el coeficiente vale la mitad de la aceleración en este movimiento.');
  const drag=T`La resistenza ha modulo $F=Cv^n$ alla velocità di modulo $v$. Ricavare $C$ in unità SI di base.|The drag magnitude is $F=Cv^n$ at speed $v$. Find $C$ in SI base units.|La resistencia tiene módulo $F=Cv^n$ a rapidez $v$. Hallar $C$ en unidades básicas del SI.`;
  guida(drag,[T`n=2,\quad F=24\,\mathrm N,\quad v=4\,\mathrm{m/s}`,T`C=\frac{F}{v^2},\quad[C]=\frac{MLT^{-2}}{L^2T^{-2}}=ML^{-1}`,T`C=\frac{24\,\mathrm{kg\cdot m/s^2}}{(4\,\mathrm{m/s})^2}`,T`C=1{,}5\,\mathrm{kg/m}`],
    'Si isola il coefficiente dividendo per il quadrato della velocità non nulla. Si espande il newton nelle unità di base e si semplificano i secondi. Il rapporto finale ha dimensione di massa per unità di lunghezza.|Isolate the coefficient by dividing by the square of the nonzero speed. Expand the newton in base units and cancel the seconds. The final ratio has dimensions of mass per unit length.|Se despeja el coeficiente dividiendo por el cuadrado de la rapidez no nula. Se expresa el newton en unidades básicas y se cancelan los segundos. El resultado tiene dimensiones de masa por unidad de longitud.');
  gruppo(coeff);
  cinque(1,(a,b)=>[T`x=${b}\,\mathrm m+Ct^{${a}}`,T`\mathrm{m/s^{${a}}}`]);
  gruppo(T`Per un impulso di durata $T$ il segnale dipende da $\sin(\omega t)$, con $t$ tempo in secondi. Ricavare il valore e l’unità di $\omega$ dalla fase finale $\phi=\omega T$.|During a pulse of duration $T$ the signal depends on $\sin(\omega t)$, with time $t$ in seconds. Find the value and unit of $\omega$ from the final phase $\phi=\omega T$.|Durante un pulso de duración $T$ la señal depende de $\sin(\omega t)$, con el tiempo $t$ en segundos. Hallar el valor y la unidad de $\omega$ a partir de la fase final $\phi=\omega T$.`);
  cinque(2,(a,b)=>[riga(dato('T',b,'ms'),dato(T`\phi`,a*b,'rad')),dato(T`\omega`,1000*a,'rad/s')]);
  gruppo(drag);
  cinque(2,(a,b,c,i)=>{const n=1+i%3;return [riga('n='+n,dato('F',b*a**n,N),dato('v',a,vel)),dato('C',b,[kg+'/s',kg+'/m',T`kg\cdot s/m^2`][n-1])]});
  gruppo(T`La lettura di un trasduttore è una forza $F=Cx^n$ con $x$ allungamento positivo. Ricavare $n$ dalle unità e calcolare $F$.|A transducer reads a force $F=Cx^n$ for positive extension $x$. Deduce $n$ from the units and calculate $F$.|Un transductor indica una fuerza $F=Cx^n$ para un alargamiento positivo $x$. Deducir $n$ de las unidades y calcular $F$.`);
  cinque(3,(a,b,c,i)=>{const n=i%3+2;return [riga(dato('C',100*b,T`N/m^{${n}}`),dato('x',a/10,m)),riga('n='+n,ris('F',100*b*(a/10)**n,N))]});

  parte('precisione','Cifre significative e ordini di grandezza|Significant figures and orders of magnitude|Cifras significativas y órdenes de magnitud',['notazione-scientifica','cifre-significative','cifre-nei-calcoli','ordine-di-grandezza']);
  const ordine='Esprimere lo spessore di una pellicola in notazione scientifica e indicare l’ordine di grandezza in metri.|Write the film thickness in scientific notation and give its order of magnitude in meters.|Expresar el espesor de una película en notación científica e indicar su orden de magnitud en metros.';
  guida(ordine,[T`d=0{,}0000372\,\mathrm m`,T`d=a\cdot10^n\,\mathrm m,\qquad1\le a<10`,T`d=3{,}72\cdot10^{-5}\,\mathrm m,\quad3{,}72>\sqrt{10}`,T`10^{-5+1}\,\mathrm m=10^{-4}\,\mathrm m`],
    'Si sposta la virgola di cinque posti per ottenere il coefficiente normalizzato. Sulla scala logaritmica la soglia è la radice di dieci. Il coefficiente la supera e si sceglie la potenza successiva.|Move the decimal point five places to normalize the coefficient. On a logarithmic scale the threshold is the square root of ten. The coefficient exceeds it, so choose the next power.|Se desplaza la coma cinco posiciones para normalizar el coeficiente. En escala logarítmica el umbral es la raíz de diez. El coeficiente lo supera, por lo que se elige la potencia siguiente.');
  const rett='Una lastra rettangolare ha lati misurati con precisioni diverse. Calcolare l’area rispettando le cifre significative.|The sides of a rectangular plate are measured with different precisions. Calculate its area with the correct significant figures.|Los lados de una placa rectangular se miden con precisiones distintas. Calcular el área respetando las cifras significativas.';
  guida(rett,[T`a=2{,}36\,\mathrm m,\quad b=1{,}7\,\mathrm m`,T`A=ab`,T`A=(2{,}36\,\mathrm m)(1{,}7\,\mathrm m)=4{,}012\,\mathrm{m^2}`,T`A\approx4{,}0\,\mathrm{m^2}`],
    'Il lato più corto ha due cifre significative. Nel prodotto si conservano quindi due cifre, arrotondando alla fine. Lo zero dopo la virgola documenta la precisione del risultato.|The shorter side has two significant figures. Keep two figures in the product and round only at the end. The trailing zero records the precision of the result.|El lado más corto tiene dos cifras significativas. Se conservan dos cifras en el producto y se redondea solo al final. El cero tras la coma indica la precisión del resultado.');
  gruppo('Quante cifre significative riporta il cronometro nella misura indicata?|How many significant figures does the stopwatch display in this measurement?|¿Cuántas cifras significativas muestra el cronómetro en esta medida?');
  cinque(1,(a,b,c,i)=>[dato('t',['0.0040','2.070','0.503','0.00090','10.010'][i],s),String([2,4,3,2,5][i])]);
  gruppo(ordine);
  cinque(2,(a,b)=>[dato('d',(100*a+10*b+1)/1e7,m),T`${num((100*a+10*b+1)/100)}\cdot10^{-5}\,\mathrm m,\quad 10^{${a<3?-5:-4}}\,\mathrm m`]);
  gruppo(rett);
  cinque(2,(a,b)=>{const x=a+0.13,y=1+b/10;return [riga(dato('a',x.toFixed(2),m),dato('b',y.toFixed(1),m)),T`A\approx ${num((x*y).toPrecision(2))}\,\mathrm{m^2}`]});
  gruppo(T`Per un liquido di massa $m_2-m_1$ e volume $V$, le pesate del recipiente pieno e vuoto hanno precisioni diverse. Calcolare la densità rispettando le cifre significative.|A liquid has mass $m_2-m_1$ and volume $V$. Full and empty container masses have different precisions. Find the density with the correct significant figures.|Un líquido de masa $m_2-m_1$ ocupa un volumen $V$. Las pesadas del recipiente lleno y vacío tienen precisiones distintas. Calcular la densidad respetando las cifras significativas.`);
  cinque(3,(a,b)=>[riga(dato('m_2',(a+1.23).toFixed(2),kg),dato('m_1','1.1',kg),dato('V',(a*0.001).toFixed(5),'m^3')),T`\rho\approx ${num(((a+0.13)/a).toPrecision(2))}\cdot10^3\,\mathrm{kg/m^3}`]);

  parte('spostamenti','Somme e differenze di vettori|Vector sums and differences|Sumas y diferencias de vectores',['somma-di-vettori','differenza-di-vettori','operazioni-in-componenti']);
  const percorso=T`Un robot compie due spostamenti successivi nel piano. Trovare lo spostamento totale negli stessi assi fissi.|A robot makes two successive displacements in the plane. Find its net displacement in the same fixed axes.|Un robot realiza dos desplazamientos sucesivos en el plano. Hallar el desplazamiento total en los mismos ejes fijos.`;
  const spost=(x,y,w,z)=>riga(vett('s_1',x,y,m),vett('s_2',w,z,m));
  guida(percorso,[spost(11,-4,-7,9),T`\vec s=\vec s_1+\vec s_2`,T`s_x=(11-7)\,\mathrm m,\qquad s_y=(-4+9)\,\mathrm m`,sp(4,5)],
    'Le componenti lungo lo stesso asse si sommano con il segno. La posizione iniziale è irrilevante perché cerchiamo la variazione complessiva della posizione.|Add signed components along each axis. The starting position is immaterial because the desired quantity is the total change in position.|Se suman con su signo las componentes de cada eje. La posición inicial es irrelevante porque interesa la variación total de posición.');
  const eq='Due cavi tirano un anello con le forze indicate. Trovare la terza forza che annulla la risultante, trascurando altre azioni.|Two cables pull a ring with the indicated forces. Find the third force that makes the resultant zero, neglecting other forces.|Dos cables tiran de un anillo con las fuerzas indicadas. Hallar la tercera fuerza que anula la resultante, despreciando otras fuerzas.';
  const forze=(x,y,w,z)=>riga(vett('F_1',x,y,N),vett('F_2',w,z,N));
  guida(eq,[forze(-8,13,6,2),T`\vec F_1+\vec F_2+\vec F_3=\vec 0`,T`\vec F_3=-(\vec F_1+\vec F_2)=-(-2\,;\,15)\,\mathrm N`,vett('F_3',2,-15,N)],
    'L’equilibrante deve compensare entrambe le componenti della somma. Si inverte quindi il segno di ciascuna e si controlla che la somma delle tre forze sia nulla.|The balancing force must cancel both components of the sum. Reverse the sign of each and check that all three forces add to zero.|La fuerza equilibrante debe compensar ambas componentes de la suma. Se invierte el signo de cada una y se comprueba que las tres fuerzas suman cero.');
  gruppo(percorso);
  cinque(1,(a,b,c)=>[spost(a,c,-b,2*a),sp(a-b,c+2*a)]);
  gruppo(T`Una sonda passa dalla posizione $\vec r_1$ alla posizione $\vec r_2$. Calcolare la distanza in linea retta tra i due punti.|A probe moves from $\vec r_1$ to $\vec r_2$. Find the straight-line distance between the points.|Una sonda pasa de $\vec r_1$ a $\vec r_2$. Calcular la distancia en línea recta entre ambos puntos.`);
  cinque(2,(a,b,c)=>[riga(vett('r_1',c,b,m),vett('r_2',a,-1,m)),ris('d',Math.hypot(a-c,b+1),m)]);
  gruppo(eq);
  cinque(2,(a,b,c)=>[forze(2*a,-b,c,a),vett('F_3',-2*a-c,b-a,N)]);
  gruppo(T`Due motori esercitano forze parallele ai vettori dati. Il primo mantiene $\vec F_1$, il secondo eroga $k\vec F_2$. Trovare $k>0$ per annullare la componente verticale e calcolare la risultante orizzontale.|Two motors act along the given vectors. The first maintains $\vec F_1$ and the second supplies $k\vec F_2$. Find $k>0$ to cancel the vertical component and calculate the horizontal resultant.|Dos motores actúan en las direcciones dadas. El primero mantiene $\vec F_1$ y el segundo ejerce $k\vec F_2$. Hallar $k>0$ para anular la componente vertical y calcular la resultante horizontal.`);
  cinque(3,(a,b,c)=>[forze(a,-a*b,c,b),riga('k='+a,dato('R_x',a+a*c,N))]);

  parte('direzioni','Moduli e angoli nel piano|Magnitudes and angles in the plane|Módulos y ángulos en el plano',['componenti-cartesiane','componenti-polari','operazioni-in-componenti']);
  const polari=T`Una forza forma un angolo $\theta$ misurato in senso antiorario da $+x$. Trovarne le componenti cartesiane.|A force makes an angle $\theta$ counterclockwise from $+x$. Find its Cartesian components.|Una fuerza forma un ángulo $\theta$ medido en sentido antihorario desde $+x$. Hallar sus componentes cartesianas.`;
  const polo=(f,t)=>riga(dato('F',f,N),T`\theta=${deg(t)}`);
  guida(polari,[polo(48,120),T`F_x=F\cos\theta,\qquad F_y=F\sin\theta`,T`F_x=48\,\mathrm N\cos120^\circ=-24\,\mathrm N`,T`F_y=48\,\mathrm N\sin120^\circ\approx41{,}6\,\mathrm N`],
    'La proiezione sull’asse di riferimento usa il coseno, quella sull’altro asse il seno. Nel secondo quadrante la componente orizzontale è negativa e quella verticale positiva.|Projection onto the reference axis uses the cosine and projection onto the other uses the sine. In the second quadrant the horizontal component is negative and the vertical one positive.|La proyección en el eje de referencia usa el coseno y la otra el seno. En el segundo cuadrante la componente horizontal es negativa y la vertical positiva.');
  const direz=T`Determinare l’angolo della velocità da $+x$ in senso antiorario fra $0^\circ$ incluso e $360^\circ$ escluso.|Find the counterclockwise velocity angle from $+x$ between $0^\circ$ inclusive and $360^\circ$ exclusive.|Hallar el ángulo de la velocidad desde $+x$ en sentido antihorario entre $0^\circ$ incluido y $360^\circ$ excluido.`;
  guida(direz,[vett('v',-12,-5,vel),T`\tan\alpha=\frac{|v_y|}{|v_x|},\quad\theta=180^\circ+\alpha`,T`\alpha=\arctan\frac{5\,\mathrm{m/s}}{12\,\mathrm{m/s}}\approx22{,}6^\circ`,T`\theta\approx203^\circ`],
    'Entrambe le componenti sono negative. Si calcola l’angolo acuto con la semiretta orizzontale negativa e si somma mezzo giro per collocare il vettore nel terzo quadrante.|Both components are negative. Find the acute angle with the negative horizontal ray and add half a turn to put the vector in the third quadrant.|Ambas componentes son negativas. Se calcula el ángulo agudo con el semieje horizontal negativo y se añade media vuelta para situar el vector en el tercer cuadrante.');
  gruppo('Determinare il modulo della velocità di un drone dalle sue componenti su assi ortogonali.|Find a drone’s speed from its velocity components along perpendicular axes.|Hallar la rapidez de un dron a partir de las componentes de su velocidad en ejes ortogonales.');
  cinque(1,(a,b,c)=>[vett('v',a,c,vel),ris('v',Math.hypot(a,c),vel)]);
  gruppo(polari);
  cinque(2,(a,b,c,i)=>{const t=[30,135,210,315,60][i];return [polo(10*a,t),riga(ris('F_x',10*a*Math.cos(rad(t)),N),ris('F_y',10*a*Math.sin(rad(t)),N))]});
  gruppo(direz);
  cinque(2,(a,b,c,i)=>{const x=i%2?a:-a;return [vett('v',x,-b,vel),T`\theta\approx ${deg(360+Math.atan2(-b,x)*180/Math.PI)}`]});
  gruppo(T`Una slitta viene tirata da due funi di tensioni $F_1,F_2$ con angolo compreso $\alpha$. Determinare il modulo della loro somma.|Two ropes with tensions $F_1,F_2$ pull a sled at an included angle $\alpha$. Find the magnitude of their sum.|Dos cuerdas de tensiones $F_1,F_2$ tiran de un trineo formando un ángulo $\alpha$. Hallar el módulo de su suma.`);
  cinque(3,(a,b,c,i)=>{const t=[60,90,120,45,150][i];return [riga(dato('F_1',a*10,N),dato('F_2',b*10,N),T`\alpha=${deg(t)}`),ris('R',10*Math.sqrt(a*a+b*b+2*a*b*Math.cos(rad(t))),N)]});

  parte('lavoro','Proiezioni e lavoro|Projections and work|Proyecciones y trabajo',['prodotto-scalare','componente-lungo-una-direzione','lavoro-di-una-forza-costante']);
  const lavoro='Una forza costante agisce durante lo spostamento indicato. Calcolare il lavoro compiuto dalla forza.|A constant force acts during the given displacement. Find the work done by that force.|Una fuerza constante actúa durante el desplazamiento indicado. Calcular el trabajo de esa fuerza.';
  const fs=(x,y,w,z)=>riga(F(x,y),sp(w,z));
  guida(lavoro,[fs(-7,4,6,3),T`L=\vec F\cdot\vec s=F_xs_x+F_ys_y`,T`L=(-7\,\mathrm N)(6\,\mathrm m)+(4\,\mathrm N)(3\,\mathrm m)`,T`L=-42\,\mathrm J+12\,\mathrm J=-30\,\mathrm J`],
    'Poiché la forza è costante, basta lo spostamento totale. La componente orizzontale compie lavoro negativo di modulo maggiore del contributo verticale, perciò il lavoro complessivo è negativo.|Since the force is constant, only the net displacement matters. The negative horizontal contribution exceeds the positive vertical one in magnitude, so the total work is negative.|Como la fuerza es constante, basta el desplazamiento total. La contribución horizontal negativa supera en módulo a la vertical positiva, así que el trabajo total es negativo.');
  const pro=T`Calcolare la componente con segno della forza nella direzione e nel verso del vettore adimensionale $\vec d$.|Find the signed component of the force along the dimensionless vector $\vec d$.|Hallar la componente con signo de la fuerza en la dirección y sentido del vector adimensional $\vec d$.`;
  guida(pro,[T`\vec F=(9\,;\,-6)\,\mathrm N,\quad\vec d=(3\,;\,4)`,T`\hat u=\frac{\vec d}{|\vec d|},\quad F_u=\vec F\cdot\hat u`,T`F_u=\frac{(9\,\mathrm N)3-(6\,\mathrm N)4}{\sqrt{9+16}}`,T`F_u=0{,}6\,\mathrm N`],
    'Per ottenere una componente si normalizza il vettore che indica la direzione. La proiezione conserva l’unità della forza ed è positiva perché il prodotto scalare è positivo.|Normalize the direction vector to obtain a component. The projection retains force units and is positive because the dot product is positive.|Se normaliza el vector de dirección para obtener una componente. La proyección conserva la unidad de fuerza y es positiva porque el producto escalar es positivo.');
  gruppo(lavoro);
  cinque(1,(a,b,c)=>[fs(a,b,c,2),dato('L',a*c+2*b,J)]);
  gruppo(pro);
  cinque(2,(a,b,c)=>[T`${F(b,c)},\quad\vec d=(${a}\,;\,-1)`,ris('F_u',(b*a-c)/Math.hypot(a,1),N)]);
  gruppo(T`Un argano tira con forza costante $F$ inclinata di $\theta$ rispetto allo spostamento di modulo $s$. Calcolarne il lavoro.|A winch pulls with constant force $F$ at angle $\theta$ to a displacement of magnitude $s$. Find its work.|Un torno tira con fuerza constante $F$ inclinada un ángulo $\theta$ respecto del desplazamiento de módulo $s$. Hallar su trabajo.`);
  cinque(2,(a,b,c,i)=>{const t=[15,45,90,120,180][i];return [riga(polo(20*a,t),dato('s',b,m)),ris('L',t===90?0:20*a*b*Math.cos(rad(t)),J)]});
  gruppo(T`Una forza costante con componente $F_x$ nota compie il lavoro $L$ nello spostamento dato. Ricavare $F_y$.|A constant force with known component $F_x$ does work $L$ during the stated displacement. Find $F_y$.|Una fuerza constante de componente $F_x$ conocida realiza el trabajo $L$ en el desplazamiento dado. Hallar $F_y$.`);
  cinque(3,(a,b,c)=>[riga(dato('F_x',b,N),sp(c,-a),dato('L',b*c+a*a,J)),dato('F_y',-a,N)]);

  parte('momenti','Momento di una forza|Torque of a force|Momento de una fuerza',['prodotto-vettoriale','momento-di-una-forza']);
  const tau=T`\tau`;
  const momento=T`Una forza agisce all’estremità di una leva. Dati la posizione $\vec r$ rispetto al perno e la forza, trovare $\tau_z$ positivo per la rotazione antioraria nel piano $xy$.|A force acts at the end of a lever. Given its position $\vec r$ relative to the pivot and the force, find $\tau_z$, positive for counterclockwise rotation in the $xy$ plane.|Una fuerza actúa en el extremo de una palanca. Dada su posición $\vec r$ respecto del pivote y la fuerza, hallar $\tau_z$, positivo para la rotación antihoraria en el plano $xy$.`;
  const rf=(x,y,w,z)=>riga(vett('r',x,y,m),F(w,z));
  guida(momento,[rf(0.25,0.12,35,8),T`\tau_z=(\vec r\times\vec F)_z=r_xF_y-r_yF_x`,T`\tau_z=(0{,}25\cdot8-0{,}12\cdot35)\,\mathrm{N\cdot m}`,T`\tau_z=-2{,}2\,\mathrm{N\cdot m}`],
    'Il prodotto vettoriale usa prima la posizione e poi la forza. La componente orizzontale produce il contributo orario maggiore. Il segno negativo indica questo verso.|Take the cross product of position with force in that order. The horizontal component produces the larger clockwise contribution. The negative sign indicates this sense of rotation.|En el producto vectorial se coloca primero la posición y después la fuerza. La componente horizontal produce la mayor contribución en sentido horario. El signo negativo indica ese sentido.');
  const br=T`Una forza di modulo $F$ produce un momento di modulo $\tau$ rispetto a un perno. Trovare il braccio perpendicolare $b$.|A force of magnitude $F$ produces a torque of magnitude $\tau$ about a pivot. Find the perpendicular lever arm $b$.|Una fuerza de módulo $F$ produce un momento de módulo $\tau$ respecto de un pivote. Hallar el brazo perpendicular $b$.`;
  guida(br,[riga(dato('F',72,N),dato(tau,18,Nm)),T`\tau=Fb,\qquad b=\frac{\tau}{F}`,T`b=\frac{18\,\mathrm{N\cdot m}}{72\,\mathrm N}`,T`b=0{,}25\,\mathrm m`],
    'Il braccio misura la distanza del perno dalla retta d’azione. La forza è non nulla, quindi si può dividere per il suo modulo. Cancellando i newton restano i metri.|The lever arm is the distance from the pivot to the line of action. The force is nonzero, so divide by its magnitude. Canceling newtons leaves meters.|El brazo mide la distancia del pivote a la recta de acción. La fuerza es no nula y se puede dividir por su módulo. Al cancelar los newtons quedan metros.');
  gruppo(br);
  cinque(1,(a,b)=>[riga(dato('F',20*b,N),dato(tau,a*b,Nm)),dato('b',a/20,m)]);
  gruppo(momento);
  cinque(2,(a,b,c)=>[rf(a/10,c/10,10*b,-20),dato(T`\tau_z`,-2*a-b*c,Nm)]);
  gruppo(T`Una chiave lunga $r$ riceve all’estremità una forza $F$ che forma un angolo $\theta$ con la chiave. Calcolare il modulo del momento rispetto al dado.|A wrench of length $r$ is pulled at the tip with force $F$ at angle $\theta$ to the wrench. Find the torque magnitude about the nut.|Una llave de longitud $r$ recibe en el extremo una fuerza $F$ que forma un ángulo $\theta$ con la llave. Calcular el módulo del momento respecto de la tuerca.`);
  cinque(2,(a,b,c,i)=>{const t=[30,45,60,90,135][i];return [riga(dato('r',b/10,m),polo(a*10,t)),ris(tau,a*b*Math.sin(rad(t)),Nm)]});
  gruppo(T`Una barra orizzontale ha perno in $x=0$. Due forze verticali applicate in $x_1,x_2$ devono produrre momento totale nullo. Trascurare altre forze e ricavare $F_{2y}$ con $+y$ verso l’alto.|A horizontal bar pivots at $x=0$. Two vertical forces applied at $x_1,x_2$ must give zero net torque. Ignore other forces and find $F_{2y}$ with $+y$ upward.|Una barra horizontal gira sobre un pivote en $x=0$. Dos fuerzas verticales aplicadas en $x_1,x_2$ deben dar momento total nulo. Despreciar otras fuerzas y hallar $F_{2y}$ con $+y$ hacia arriba.`);
  cinque(3,(a,b,c)=>[riga(dato('x_1',-a/10,m),dato('x_2',b/10,m),dato('F_{1y}',10*b*c,N)),dato('F_{2y}',10*a*c,N)]);

  parte('variazioni','Derivata di un vettore|Derivative of a vector|Derivada de un vector',['derivata-di-un-vettore','regole-di-derivazione-vettori','vettore-di-modulo-costante']);
  const deriv=T`In assi fissi la posizione è $\vec r(t)=(At^2,Bt)$. Trovare la velocità all’istante indicato.|In fixed axes the position is $\vec r(t)=(At^2,Bt)$. Find the velocity at the stated time.|En ejes fijos la posición es $\vec r(t)=(At^2,Bt)$. Hallar la velocidad en el instante indicado.`;
  const abt=(a,b,t)=>riga(dato('A',a,acc),dato('B',b,vel),dato('t',t,s));
  guida(deriv,[abt(1.5,-4,3),T`\vec v=\frac{d\vec r}{dt}=(2At\,;\,B)`,T`v_x=2(1{,}5\,\mathrm{m/s^2})(3\,\mathrm s)=9\,\mathrm{m/s}`,vett('v',9,-4,vel)],
    'Gli assi fissi permettono di derivare le componenti separatamente. La componente verticale della posizione è lineare nel tempo e dà quindi una velocità verticale costante.|Fixed axes allow the components to be differentiated separately. The vertical position is linear in time, so the vertical velocity is constant.|Los ejes fijos permiten derivar las componentes por separado. La posición vertical es lineal en el tiempo y da una velocidad vertical constante.');
  const cost=T`Un vettore velocità nel piano conserva il modulo. Dai valori istantanei della velocità e di $a_x$, ricavare $a_y$.|A planar velocity vector has constant magnitude. Given the instantaneous velocity and $a_x$, find $a_y$.|Un vector velocidad en el plano conserva su módulo. Dados la velocidad instantánea y $a_x$, hallar $a_y$.`;
  guida(cost,[riga(vett('v',8,-3,vel),dato('a_x',1.5,acc)),T`\frac{d}{dt}(\vec v\cdot\vec v)=2\vec v\cdot\vec a=0`,T`a_y=-\frac{v_xa_x}{v_y}=-\frac{(8\,\mathrm{m/s})(1{,}5\,\mathrm{m/s^2})}{-3\,\mathrm{m/s}}`,dato('a_y',4,acc)],
    'Il quadrato del modulo è costante. Derivando il prodotto scalare si trova l’ortogonalità fra velocità e accelerazione. La componente verticale della velocità è non nulla, quindi determina univocamente quella dell’accelerazione.|The squared magnitude is constant. Differentiating the dot product shows that velocity and acceleration are orthogonal. The nonzero vertical velocity uniquely determines the vertical acceleration.|El cuadrado del módulo es constante. Al derivar el producto escalar se obtiene la ortogonalidad entre velocidad y aceleración. La velocidad vertical no nula permite determinar la aceleración vertical.');
  gruppo(deriv);
  cinque(1,(a,b,c)=>[abt(a,c,b),vett('v',2*a*b,c,vel)]);
  gruppo(T`In assi fissi una forza varia come $\vec F(t)=(At,Bt^2)$. Calcolare la derivata vettoriale all’istante dato.|In fixed axes a force varies as $\vec F(t)=(At,Bt^2)$. Find its vector derivative at the given time.|En ejes fijos una fuerza varía como $\vec F(t)=(At,Bt^2)$. Hallar su derivada vectorial en el instante dado.`);
  cinque(2,(a,b,c)=>[riga(dato('A',c,'N/s'),dato('B',a,'N/s^2'),dato('t',b,s)),T`\frac{d\vec F}{dt}=(${c}\,;\,${2*a*b})\,\mathrm{N/s}`]);
  gruppo(cost);
  cinque(2,(a,b,c)=>[riga(vett('v',a,-b,vel),dato('a_x',c,acc)),ris('a_y',a*c/b,acc)]);
  gruppo(T`Una sonda ha posizione e velocità istantanee note. Trovare la derivata temporale della distanza $r$ dall’origine fissa usando $r^2=\vec r\cdot\vec r$.|A probe has known instantaneous position and velocity. Find the time derivative of its distance $r$ from the fixed origin using $r^2=\vec r\cdot\vec r$.|Se conocen la posición y velocidad instantáneas de una sonda. Hallar la derivada temporal de su distancia $r$ al origen fijo usando $r^2=\vec r\cdot\vec r$.`);
  cinque(3,(a,b,c)=>[riga(vett('r',a,b,m),vett('v',c,2,vel)),ris(T`\frac{dr}{dt}`,(a*c+2*b)/Math.hypot(a,b),vel)]);
}
