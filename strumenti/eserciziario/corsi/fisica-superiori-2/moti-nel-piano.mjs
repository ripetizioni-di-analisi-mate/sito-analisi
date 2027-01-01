import {fisica} from '../../fisica-scuola.mjs'
export default function(b) {
 const {parte,serie:z,misure:M,F,polilinea,righe:G}=fisica(b),T=String.raw
 const xy=F('Traiettoria rettilinea e proiezioni|Straight path and projections|Trayectoria rectilínea y proyecciones','',
  '6.65,-0.36,x;-0.4,4.6,y;-0.3,-0.36,O;5.4,3.8,P;2.54,-0.4,x_P;-0.5,1.8,y_P',
 {punti:'5.2,3.4',frecce:'0,0,6.6,0;0,0,0,4.7;0,0,5.2,3.4',tratteggi:'0,3.4 5.2,3.4 5.2,0'})
 parte('componenti','Posizioni e velocità nel piano|Positions and velocities in the plane|Posiciones y velocidades en el plano',['componenti','composizione'])
 z(1,'Un veicolo parte da $O$ con componenti della velocità costanti. Trova le coordinate di $P$ dopo il tempo $t$.|A vehicle leaves $O$ with constant velocity components. Find the coordinates of $P$ after time $t$.|Un vehículo parte de $O$ con componentes de velocidad constantes. Halla las coordenadas de $P$ tras un tiempo $t$.',
 'v_x:m/s v_y:m/s t:s','5 2 7;4 3 6;8 5 4;3 1.5 8;2.5 2 12;6 4 9;4.5 3 8','x_P:m y_P:m',(x,y,t)=>[x*t,y*t],
 [T`x_P=v_xt=4{,}5\cdot8\,\mathrm m`,T`y_P=v_yt=3\cdot8\,\mathrm m`],
 'Le due coordinate cambiano nello stesso intervallo. Dividendo ciascuna per la rispettiva componente della velocità devi ritrovare otto secondi.|Both coordinates change over the same interval. Divide each by its velocity component to recover eight seconds.|Las dos coordenadas cambian en el mismo intervalo. Divide cada una por su componente de velocidad y debes obtener ocho segundos.',xy)
 z(2,'Conosci le componenti dello spostamento e la sua durata. Trova il modulo della velocità media.|Given the displacement components and the duration, find the magnitude of the average velocity.|Conoces las componentes del desplazamiento y la duración. Calcula el módulo de la velocidad media.',
 '\\Delta{x}:m \\Delta{y}:m t:s','24 -10 4;-15 20 5;48 14 10;18 -24 6;-40 -9 8;60 80 20','v_m:m/s',(x,y,t)=>Math.hypot(x,y)/t)
 z(3,'Un robot parte da coordinate $x_0,y_0$ con velocità costante. Quando attraversa la retta verticale $x=X$ e a quale ordinata?|A robot starts at coordinates $x_0,y_0$ with constant velocity. When does it cross the vertical line $x=X$ and at what height on the coordinate plane?|Un robot parte de las coordenadas $x_0,y_0$ con velocidad constante. ¿Cuándo cruza la recta vertical $x=X$ y con qué ordenada?',
 'x_0:m y_0:m v_x:m/s v_y:m/s X:m','4 3 2 -1 16;8 6 -3 2 -7;2 -1 4 2.5 18;10 2 -2 -1 3;-8 5 3 1 7;7 9 2 -3 11;3 -5 2 3 17','t:s y:m',(x,y,u,w,X)=>[(X-x)/u,y+w*(X-x)/u],
 [T`X=x_0+v_xt`,T`t=\frac{17-3}2\,\mathrm s=7\,\mathrm s`,T`y=y_0+v_yt=(-5+3\cdot7)\,\mathrm m`],
 'Usa il vincolo orizzontale per trovare la durata. Poi calcola l’altra coordinata allo stesso istante. In sette secondi il robot avanza di quattordici metri lungo il primo asse.|Use the horizontal constraint to find the time. Then calculate the other coordinate at the same instant. In seven seconds the robot moves fourteen metres along the first axis.|Usa la condición horizontal para hallar el tiempo. Luego calcula la otra coordenada en ese mismo instante. En siete segundos el robot avanza catorce metros sobre el primer eje.')

 const fiume=F('Attraversamento e deriva verso valle|Crossing and downstream drift|Cruce y deriva aguas abajo',
 '-0.5,0 6.5,0;-0.5,3.4 6.5,3.4','0.5,-0.43,A;4.75,3.87,B;0.14,1.74,u;2.22,2.1,v;5.16,1.8,w;2.66,3.85,d',
 {frecce:'0.5,0,0.5,3.4;0.5,0,4.75,3.4;4.35,1.4,6,1.4',punti:'0.5,0;4.75,3.4'})
 parte('corrente','Moti simultanei e corrente|Simultaneous motion and current|Movimientos simultáneos y corriente',['composizione','componenti'])
 z(1,'Una barca punta perpendicolarmente alla riva con rapidità $u$ rispetto all’acqua. Il fiume è largo $L$ e la corrente uniforme ha rapidità $w$. Trova tempo di attraversamento e deriva $d$.|A boat heads perpendicular to the bank at speed $u$ relative to the water. The river is $L$ wide and the steady current has speed $w$. Find crossing time and drift $d$.|Una barca apunta perpendicularmente a la orilla con rapidez $u$ respecto al agua. El río tiene ancho $L$ y la corriente uniforme tiene rapidez $w$. Halla el tiempo de cruce y la deriva $d$.',
 'L:m u:m/s w:m/s','60 3 1;90 4.5 2;150 5 1.5;80 2 0.6;48 3 1.25;100 2.5 1.2;72 4 1.5','t:s d:m',(l,u,w)=>[l/u,l*w/u],
 [T`L=ut,\qquad t=\frac{72}4\,\mathrm s=18\,\mathrm s`,T`d=wt=1{,}5\cdot18\,\mathrm m`],
 'La corrente agisce parallelamente alla riva. Calcola prima il tempo necessario alla barca per attraversare. Durante i diciotto secondi la corrente la trascina a valle.|The current acts along the bank. First calculate the crossing time. During those eighteen seconds the current carries the boat downstream.|La corriente actúa paralela a la orilla. Calcula primero el tiempo de cruce. Durante esos dieciocho segundos la corriente arrastra la barca aguas abajo.',fiume)
 z(2,'Un nastro trasportatore si muove a $u$ lungo il corridoio. Una scatola scivola rispetto al nastro perpendicolarmente al corridoio a $w$. Calcola la rapidità rispetto al pavimento.|A conveyor belt moves at speed $u$ along a corridor. A box slides across it at speed $w$ relative to the belt. Find the speed relative to the floor.|Una cinta avanza a rapidez $u$ a lo largo de un pasillo. Una caja se desliza transversalmente a rapidez $w$ respecto a la cinta. Halla la rapidez respecto al suelo.',
 'u:m/s w:m/s','0.6 0.8;1.5 2;1.2 0.5;1.6 1.2;0.9 1.2;2.4 0.7','v:m/s',(u,w)=>Math.hypot(u,w))
 const prua=F('La componente a monte compensa la corrente|The upstream component balances the current|La componente aguas arriba compensa la corriente',
 '0,0 6,0;0,3.7 6,3.7','4,-0.4,A;4,4.11,B;2.26,1.62,u;4.42,1.75,v;2.82,3.29,w',
 {frecce:'4,0,1.52,3.7;4,0,4,3.7;1.52,3.7,4,3.7'})
 z(3,'Per arrivare proprio di fronte ad $A$ la barca punta a monte. La sua rapidità rispetto all’acqua è $u$ e quella della corrente è $w$. In quanto tempo attraversa la larghezza $L$?|To land directly opposite $A$ a boat aims upstream. Its speed relative to the water is $u$ and the current speed is $w$. How long does it take to cross width $L$?|Para llegar justo enfrente de $A$ una barca apunta aguas arriba. Su rapidez respecto al agua es $u$ y la de la corriente es $w$. ¿Cuánto tarda en cruzar el ancho $L$?',
 'u:m/s w:m/s L:m','5 3 80;2.5 1.5 60;6.5 2.5 90;5 4 72;3.4 1.6 96;4.1 0.9 84;2.6 1 48','t:s',(u,w,l)=>l/Math.sqrt(u*u-w*w),
 [T`v^2=u^2-w^2`,T`v=\sqrt{2{,}6^2-1^2}\,\mathrm{m/s}=2{,}4\,\mathrm{m/s}`,T`t=\frac Lv=\frac{48}{2{,}4}\,\mathrm s`],
 'Una componente della velocità della barca annulla la corrente. Quella trasversale è il cateto mancante. In venti secondi copre i 48 metri del fiume.|One component of the boat velocity cancels the current. The cross-stream component is the missing leg. It covers the 48 metres in twenty seconds.|Una componente de la velocidad de la barca anula la corriente. La transversal es el cateto que falta. En veinte segundos cubre los 48 metros del río.',prua)

 const parabola=F('Lancio orizzontale dal bordo di un ripiano|Horizontal launch from the edge of a shelf|Lanzamiento horizontal desde un borde',
  '-1.5,3.6 0,3.6 0,0;-1.5,0 6.4,0;'+polilinea(x=>[x,3.6-0.1*x*x],0,6),
  '-0.41,1.89,H;3,-0.41,R;1.1,4.08,u;6.22,0.43,B',
  {frecce:'0,3.6,2.2,3.6',punti:'0,3.6;6,0'})
 const cad=t=>t.split('|').map((v,i)=>v+' '+[T`Trascura l’aria e usa $g=10\,\mathrm{m/s^2}$.`,T`Neglect air resistance and use $g=10\,\mathrm{m/s^2}$.`,T`Desprecia el rozamiento del aire y usa $g=10\,\mathrm{m/s^2}$.`][i])
 parte('lancio','Durata e gittata del lancio orizzontale|Time of flight and range of a horizontal launch|Tiempo de vuelo y alcance de un lanzamiento horizontal',['lancio','composizione'])
 z(1,cad('Una biglia lascia orizzontalmente il bordo alla quota $H$ con rapidità $u$. Trova il tempo di volo.|A marble leaves the edge horizontally at height $H$ and speed $u$. Find its flight time.|Una canica sale horizontalmente del borde a la altura $H$ con rapidez $u$. Halla el tiempo de vuelo.'),
 'H:m u:m/s','0.8 3;1.25 6;1.8 2;3.2 4;0.45 5;5 7','T:s',(h,u)=>Math.sqrt(h/5),null,null,parabola)
 z(2,cad('Una sfera lascia un ripiano orizzontalmente alla velocità $u$. Dalla quota $H$ ricava la distanza orizzontale $R$ prima dell’impatto.|A ball leaves a shelf horizontally at speed $u$. From height $H$ find the horizontal range $R$ before impact.|Una esfera sale de un estante horizontalmente a rapidez $u$. Desde la altura $H$ calcula el alcance horizontal $R$ hasta el impacto.'),
 'H:m u:m/s','1.25 4;3.2 6;7.2 5;11.25 8;0.8 2;5 9;1.8 7','R:m',(h,u)=>u*Math.sqrt(h/5),
 [T`H=\frac12gT^2`,T`T=\sqrt{\frac{2\cdot1{,}8}{10}}\,\mathrm s=0{,}6\,\mathrm s`,T`R=uT=7\cdot0{,}6\,\mathrm m`],
 'Calcola il tempo dal moto verticale, che inizia da fermo. Lo stesso tempo vale per il moto orizzontale uniforme. Il risultato è inferiore ai sette metri percorsi in un secondo.|Find the time from the vertical motion, which starts from rest. The same time applies to uniform horizontal motion. The range is less than the seven metres covered in a second.|Calcula el tiempo con el movimiento vertical, que parte del reposo. Ese tiempo vale para el movimiento horizontal uniforme. El alcance es menor que los siete metros recorridos en un segundo.',parabola)
 z(3,cad('Un getto esce orizzontalmente da un foro e raggiunge il terreno a distanza $R$. Dalla velocità di uscita $u$ ricava la quota del foro.|A horizontal jet leaves a hole and reaches the ground at range $R$. Given its exit speed $u$, find the height of the hole.|Un chorro sale horizontalmente de un orificio y llega al suelo a una distancia $R$. Con la rapidez de salida $u$ halla la altura del orificio.'),
 'R:m u:m/s','3 5;2 4;6 5;4 8;9 6;1.2 4;2.8 7','H:m',(r,u)=>5*(r/u)**2,
 [T`T=\frac Ru=\frac{2{,}8}7\,\mathrm s=0{,}4\,\mathrm s`,T`H=5\cdot0{,}4^2\,\mathrm m`],
 'La distanza orizzontale fornisce la durata. La caduta cresce con il quadrato del tempo. A parità di velocità, raddoppiando la distanza orizzontale si ottiene una quota quadrupla.|The horizontal range gives the duration. The drop grows with time squared. At fixed speed, twice the range requires four times the height.|El alcance horizontal da la duración. La caída crece con el cuadrado del tiempo. A igual rapidez, duplicar el alcance exige cuadruplicar la altura.')


 const punto=F('Quota di un punto della traiettoria|Height of a point on the path|Altura de un punto de la trayectoria',
  polilinea(x=>[x,4-0.1*x*x],0,6.28),'-0.39,4,H;3.6,3.29,P;4,-0.43,x;4.56,1.3,y;7,-0.46,X;-0.4,4.84,Y',
  {frecce:'0,0,7,0;0,0,0,4.85',tratteggi:'0,2.4 4,2.4 4,0;4,2.4 4,4 0,4',punti:'4,2.4'})
 parte('traiettoria','La parabola e la velocità lungo il volo|Parabolic path and velocity during flight|Parábola y velocidad durante el vuelo',['traiettoria','lancio'])
 z(1,cad('Un oggetto parte orizzontalmente a quota $H$ con rapidità $u$. Dopo un tempo $t$ quali sono la distanza orizzontale e la quota?|An object starts horizontally at height $H$ with speed $u$. Find its horizontal distance and height after time $t$.|Un objeto sale horizontalmente a una altura $H$ con rapidez $u$. Halla la distancia horizontal y la altura tras un tiempo $t$.'),
 'H:m u:m/s t:s','5 7 0.6;8 5 1;10 12 0.8;4 6 0.5;15 4 1.2;24 10 2','x:m y:m',(h,u,t)=>[u*t,h-5*t*t],null,null,punto)
 z(2,cad('La sfera parte orizzontalmente da quota $H$. Al punto $P$ la distanza orizzontale è $x$ e la quota è $y$. Trova la velocità orizzontale iniziale.|A ball starts horizontally from height $H$. At $P$ the horizontal distance is $x$ and the height is $y$. Find the initial horizontal speed.|Una esfera sale horizontalmente desde la altura $H$. En $P$ la distancia horizontal es $x$ y la altura es $y$. Halla la rapidez horizontal inicial.'),
 'H:m x:m y:m','7 8 2;9 4.8 5.8;3 4 1.75;12 9 4.8;8 3 6.2;22 16 2;10 6 8.75','u:m/s',(h,x,y)=>x/Math.sqrt((h-y)/5),
 [T`H-y=(10-8{,}75)\,\mathrm m=1{,}25\,\mathrm m`,T`t=\sqrt{\frac{2(H-y)}g}=0{,}5\,\mathrm s`,T`u=\frac xt=\frac6{0{,}5}\,\mathrm{m/s}`],
 'La caduta è la differenza fra quota iniziale e quota misurata. In mezzo secondo la sfera scende di 1,25 metri e si sposta di sei metri in orizzontale.|The drop is the initial height minus the measured height. In half a second the ball falls 1.25 metres and travels six metres horizontally.|La caída es la diferencia entre la altura inicial y la medida. En medio segundo la esfera baja 1,25 metros y avanza seis metros en horizontal.',punto)
 z(3,cad('Un oggetto parte orizzontalmente a rapidità $u$. Durante il volo il modulo della velocità è diventato $v$. Di quanto è sceso in verticale?|An object starts horizontally at speed $u$. During flight its speed has reached $v$. Find its vertical drop.|Un objeto sale horizontalmente a rapidez $u$. Durante el vuelo el módulo de la velocidad llega a $v$. ¿Cuánto ha descendido?'),
 'u:m/s v:m/s','6 10;5 13;8 17;9 15;12 20;10 26;7 25','d:m',(u,v)=>(v*v-u*u)/20,
 [T`v_y^2=v^2-u^2=(625-49)\,\mathrm{m^2/s^2}`,T`|v_y|=24\,\mathrm{m/s},\qquad t=\frac{24}{10}\,\mathrm s`,T`d=\tfrac12gt^2=5\cdot2{,}4^2\,\mathrm m`],
 'La componente orizzontale resta costante. Pitagora fornisce il modulo della componente verticale. La velocità verticale media in modulo è dodici metri al secondo per 2,4 secondi.|The horizontal component stays constant. Pythagoras gives the magnitude of the vertical component. The average downward speed is twelve metres per second over 2.4 seconds.|La componente horizontal permanece constante. Pitágoras da el módulo de la componente vertical. La rapidez vertical media es de doce metros por segundo durante 2,4 segundos.')

 parte('periodo','Contare giri e intervalli|Counting turns and intervals|Contar vueltas e intervalos',['periodo'])
 z(1,'Un disco compie $n$ giri in un tempo $t$ a ritmo costante. Calcola periodo e frequenza.|A disc makes $n$ revolutions in time $t$ at a constant rate. Find the period and frequency.|Un disco completa $n$ vueltas en un tiempo $t$ a ritmo constante. Calcula el periodo y la frecuencia.',
 'n t:s','60 15;40 20;150 12;90 18;30 12;72 9;120 24','T:s f:Hz',(n,t)=>[t/n,n/t],
 [T`T=\frac tn=\frac{24}{120}\,\mathrm s`,T`f=\frac nt=\frac{120}{24}\,\mathrm{Hz}`],
 'Il periodo misura quanti secondi dura un giro. La frequenza conta i giri in un secondo. Il loro prodotto vale uno.|The period measures the time per turn. Frequency counts the turns per second. Their product equals one.|El periodo mide los segundos que tarda una vuelta. La frecuencia cuenta las vueltas en un segundo. Su producto es uno.')
 z(2,'Una ruota gira a $n$ giri al minuto. Quanti giri compie in $t$ secondi a questo ritmo?|A wheel rotates at $n$ revolutions per minute. How many turns does it make in $t$ seconds at this rate?|Una rueda gira a $n$ revoluciones por minuto. ¿Cuántas vueltas da en $t$ segundos a este ritmo?',
 'n:min^{-1} t:s','450 12;240 15;720 9;960 18;550 6;840 5','N',(n,t)=>n*t/60)
 z(3,'Un sensore dà un impulso a ogni passaggio di una sola tacca. Fra il primo e l’ultimo di $n$ impulsi passano $t$ secondi. Calcola la frequenza e il numero di giri in un minuto con moto uniforme.|A sensor emits one pulse whenever a single mark passes. The time from the first to the last of $n$ pulses is $t$ seconds. Find the frequency and the number of turns in one minute at constant speed.|Un sensor da un pulso cada vez que pasa una única marca. Entre el primero y el último de $n$ pulsos pasan $t$ segundos. Halla la frecuencia y las vueltas en un minuto con movimiento uniforme.',
 'n t:s','29 7;43 12;52 6;76 10;91 12;103 6;61 8','f:Hz N',(n,t)=>[(n-1)/t,60*(n-1)/t],
 [T`n-1=61-1=60`,T`f=\frac{n-1}t=\frac{60}8\,\mathrm{Hz}`,T`N=60\cdot7{,}5`],
 'Il primo impulso avvia il cronometro. Il giro iniziale si completa al secondo impulso. Per questo gli intervalli sono uno in meno degli impulsi.|The first pulse starts the stopwatch. The first turn ends at the second pulse, so there is one fewer interval than pulses.|El primer pulso pone en marcha el cronómetro. La primera vuelta termina en el segundo pulso. Por eso hay un intervalo menos que pulsos.')

 const cerchio=polilinea(t=>[3*Math.cos(t),3*Math.sin(t)],0,Math.PI*2)
 const circ=F('Il raggio è perpendicolare alla velocità|The radius is perpendicular to velocity|El radio es perpendicular a la velocidad',
  cerchio+';0,0 3,0;2.65,0 2.65,0.35 3,0.35',
  '-0.38,0,O;1.4,-0.41,r;3.43,-0.15,P;3.43,2.47,v',
  {frecce:'3,0,3,2.75',punti:'3,0;0,0'})
 const pi=(q,n,u)=>T`${q}=${n===1?'':n}\pi\,\mathrm{${u}}`
 parte('velocita','Un giro, una frazione di giro e la velocità|One turn, a fraction of a turn and speed|Una vuelta, una fracción y la rapidez',['circolare','periodo'])
 z(1,T`Un punto sul bordo di un disco di raggio $r$ compie $n$ giri completi. Calcola la lunghezza percorsa in centimetri lasciando $\pi$ nel risultato.|A point on the rim of a disc of radius $r$ makes $n$ complete turns. Find the distance in centimetres, leaving $\pi$ in the result.|Un punto del borde de un disco de radio $r$ da $n$ vueltas completas. Calcula la distancia en centímetros dejando $\pi$ en el resultado.`,
 'r:cm n','4 7;6 12;15 3;18 8;25 9;9 11','',(r,n)=>pi('s',2*r*n,'cm'),null,null,circ)
 z(2,T`Calcola velocità angolare e rapidità tangenziale dai valori del raggio e della frequenza nel moto circolare uniforme. Mantieni $\pi$.|Find angular speed and tangential speed from the radius and frequency in uniform circular motion. Keep $\pi$.|Calcula la rapidez angular y la rapidez tangencial a partir del radio y la frecuencia en movimiento circular uniforme. Conserva $\pi$.`,
 'r:m f:Hz','2 3;0.5 4;1.5 2;0.75 6;0.25 8;1.2 5;0.4 5','',(r,f)=>G(pi('\\omega',2*f,'rad/s'),pi('v',2*f*r,'m/s')),
 [T`\omega=2\pi f=2\pi\cdot5\,\mathrm{rad/s}`,T`v=\omega r=10\pi\cdot0{,}4\,\mathrm{m/s}`],
 'In ogni secondo il punto compie cinque giri. Moltiplica la lunghezza della circonferenza per cinque per verificare la rapidità tangenziale.|The point makes five turns each second. Multiply the circumference by five to check the tangential speed.|El punto da cinco vueltas por segundo. Multiplica la longitud de la circunferencia por cinco para comprobar la rapidez tangencial.',circ)
 z(3,T`Un punto percorre un quarto di circonferenza in $t$ nel moto circolare uniforme. Dal raggio ricava il periodo e la rapidità tangenziale in unità SI. Mantieni $\pi$.|A point covers a quarter of a circle in time $t$ at constant speed. Given the radius, find period and tangential speed in SI units. Keep $\pi$.|Un punto recorre un cuarto de circunferencia en $t$ con rapidez constante. A partir del radio halla el periodo y la rapidez tangencial en unidades del SI. Conserva $\pi$.`,
 'r:cm t:s','40 0.1;75 0.125;120 0.15;90 0.45;60 0.1;150 0.25;80 0.2','',(r,t)=>G(M('T:s',4*t),pi('v',r/(200*t),'m/s')),
 [T`T=4t=4\cdot0{,}2\,\mathrm s`,T`r=80\,\mathrm{cm}=0{,}8\,\mathrm m`,T`v=\frac{2\pi r}{T}=\frac{2\pi\cdot0{,}8}{0{,}8}\,\mathrm{m/s}`],
 'In un giro completo ci sono quattro archi uguali. Per controllo, moltiplica la rapidità per il tempo assegnato e ottieni un quarto della circonferenza.|Four equal arcs form one turn. Check the result by multiplying the speed by the given time to get one quarter of the circumference.|Cuatro arcos iguales forman una vuelta. Al multiplicar la rapidez por el tiempo dado debes obtener un cuarto de la circunferencia.')


 const disco=F('Due punti dello stesso disco in rotazione|Two points on one rotating disc|Dos puntos del mismo disco en rotación',cerchio+';0,0 3,0',
  '-0.41,0,O;1.22,-0.41,A;2.54,-0.42,B;0.82,1.18,v_A;3.01,2.18,v_B',
  {punti:'0,0;1.25,0;2.55,0',frecce:'1.25,0,1.25,1.12;2.55,0,2.55,2.285'})
 parte('dischi','Velocità di due punti su un disco|Speeds of two points on a disc|Rapideces de dos puntos de un disco',['circolare','centripeta'])
 z(1,'Due punti di un disco rigido ruotano a distanze $r_A$ e $r_B$ dal centro. Nota la rapidità di A, calcola quella di B.|Two points of a rigid disc rotate at distances $r_A$ and $r_B$ from its centre. Given the speed of A, find the speed of B.|Dos puntos de un disco rígido giran a distancias $r_A$ y $r_B$ del centro. Conocida la rapidez de A, halla la de B.',
 'r_A:cm r_B:cm v_A:m/s','5 20 1.5;8 12 4;12 36 2;15 35 3;18 24 6;20 24 5;6 15 2','v_B:m/s',(a,b,v)=>v*b/a,
 [T`\frac{v_A}{r_A}=\frac{v_B}{r_B}=\omega`,T`v_B=v_A\frac{r_B}{r_A}=2\cdot\frac{15}{6}\,\mathrm{m/s}`],
 'I due punti completano un giro nello stesso tempo. Il punto più esterno percorre una circonferenza più lunga nello stesso intervallo. Il rapporto dei raggi è uguale a quello delle rapidità.|Both points complete one turn in the same time. The outer point covers a longer circumference in that interval. The ratio of radii equals the speed ratio.|Los dos puntos completan una vuelta en el mismo tiempo. El exterior recorre una circunferencia más larga. El cociente de los radios es igual al de las rapideces.',disco)
 z(2,'I punti A e B sono sullo stesso raggio a distanza $d$ fra loro. B è più lontano dal centro. Dalle loro rapidità trova la velocità angolare comune.|Points A and B lie on one radius and are $d$ apart. B is farther from the centre. Use their speeds to find the common angular speed.|A y B están en el mismo radio separados por $d$. B está más lejos del centro. A partir de sus rapideces halla la rapidez angular común.',
 'd:cm v_A:m/s v_B:m/s','15 3 6;25 4 9;40 1.5 3.5;18 1.2 3;5 1 4;6 2 3.5','\\omega:rad/s',(d,a,b)=>100*(b-a)/d,null,null,disco)
 z(3,'Due ruote sono collegate da una cinghia tesa che non slitta. La prima ha raggio $r_1$ e frequenza $f_1$. Trova la frequenza e il periodo della seconda ruota di raggio $r_2$.|A taut belt connects two wheels without slipping. The first has radius $r_1$ and frequency $f_1$. Find the frequency and period of the second wheel of radius $r_2$.|Una correa tensa une dos ruedas sin deslizar. La primera tiene radio $r_1$ y frecuencia $f_1$. Halla la frecuencia y el periodo de la segunda rueda de radio $r_2$.',
 'r_1:cm f_1:Hz r_2:cm','6 12 9;10 8 20;12 10 24;5 15 6;15 4 3;8 25 10;9 6 27','f_2:Hz T_2:s',(a,f,c)=>[a*f/c,c/(a*f)],
 [T`2\pi r_1 f_1=2\pi r_2 f_2`,T`f_2=f_1\frac{r_1}{r_2}=6\cdot\frac{9}{27}\,\mathrm{Hz}`,T`T_2=\frac{1}{f_2}`],
 'Le rapidità dei bordi coincidono con quella della cinghia. La seconda ruota ha raggio triplo e compie un giro mentre la prima ne compie tre.|Both rim speeds equal the belt speed. The second wheel has three times the radius and makes one turn while the first makes three.|Las rapideces de los bordes coinciden con la de la correa. La segunda rueda tiene el triple de radio y da una vuelta mientras la primera da tres.')

 const acc=F('Velocità tangente e accelerazione verso il centro|Tangential velocity and inward acceleration|Velocidad tangente y aceleración hacia el centro',
 cerchio+';2.6,0 2.6,0.4 3,0.4','-0.36,-0.08,O;1.87,-0.43,a_c;3.45,2.6,v;3.4,-0.21,P',
 {punti:'0,0;3,0',frecce:'3,0,3,2.66;3,0,0.71,0',tratteggi:'0,0 0.71,0'})
 parte('centripeta','Accelerazione centripeta e raggio|Centripetal acceleration and radius|Aceleración centrípeta y radio',['centripeta','circolare'])
 z(1,'In un moto circolare uniforme il punto ha rapidità $v$ su una circonferenza di raggio $r$. Calcola il modulo dell’accelerazione centripeta.|A point travels at constant speed $v$ around a circle of radius $r$. Find the magnitude of the centripetal acceleration.|Un punto recorre con rapidez constante $v$ una circunferencia de radio $r$. Halla el módulo de la aceleración centrípeta.',
 'v:m/s r:m','4 8;6 12;9 18;10 40;15 30;8 20','a_c:m/s^2',(v,r)=>v*v/r,null,null,acc)
 z(2,'Una pista circolare viene percorsa a rapidità costante $v$. Nota l’accelerazione centripeta, trova il raggio. Esprimi il risultato in metri.|An object follows a circular track at constant speed $v$. Given the centripetal acceleration, find the radius in metres.|Se recorre una pista circular con rapidez constante $v$. Conocida la aceleración centrípeta, halla el radio en metros.',
 'v:km/h a_c:m/s^2','36 2;54 4.5;72 5;90 2.5;18 1.25;108 6;45 2.5','r:m',(v,a)=>(v/3.6)**2/a,
 [T`v=\frac{45}{3{,}6}\,\mathrm{m/s}=12{,}5\,\mathrm{m/s}`,T`a_c=\frac{v^2}{r},\qquad r=\frac{v^2}{a_c}`,T`r=\frac{12{,}5^2}{2{,}5}\,\mathrm m`],
 'Converti la velocità prima di elevarla al quadrato. Dividi poi per l’accelerazione. Il prodotto del raggio per l’accelerazione deve restituire il quadrato della velocità.|Convert the speed before squaring it. Then divide by the acceleration. Radius times acceleration must give the squared speed.|Convierte la rapidez antes de elevarla al cuadrado. Divide luego por la aceleración. El radio por la aceleración debe dar el cuadrado de la rapidez.',acc)
 z(3,'In due prove di moto circolare uniforme, il raggio passa da $r_1$ a $r_2$ e la velocità angolare viene moltiplicata per $k$. Calcola il rapporto fra accelerazione centripeta finale e iniziale, in modulo.|In two uniform circular motion trials the radius changes from $r_1$ to $r_2$ and the angular speed is multiplied by $k$. Find the final to initial ratio of centripetal acceleration magnitudes.|En dos pruebas de movimiento circular uniforme el radio pasa de $r_1$ a $r_2$ y la rapidez angular se multiplica por $k$. Halla la razón entre los módulos de las aceleraciones centrípetas final e inicial.',
 'r_1:cm r_2:cm k','5 8 2;4 12 0.5;20 10 3;8 16 1.5;15 6 5;25 5 0.5;12 9 2','a_2/a_1',(a,b,k)=>k*k*b/a,
 [T`a_1=\omega_1^2r_1,\qquad a_2=(k\omega_1)^2r_2`,T`\frac{a_2}{a_1}=k^2\frac{r_2}{r_1}`,T`\frac{a_2}{a_1}=4\cdot\frac9{12}`],
 'La velocità angolare entra al quadrato e il raggio alla prima potenza. Il raggio cala di un quarto, ma l’effetto del raddoppio della velocità angolare prevale.|Angular speed is squared and radius enters to the first power. The radius drops by a quarter, but doubling the angular speed has the greater effect.|La rapidez angular interviene al cuadrado y el radio a la primera potencia. El radio disminuye una cuarta parte, pero prevalece el efecto de duplicar la rapidez angular.')
}
