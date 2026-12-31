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

  const g=9.81;
  const X=(x,i='')=>dato('x'+i,x,m), V=(v,i='')=>dato('v'+i,v,vel), A=a=>dato('a',a,acc);
  const t=(n,i='')=>dato('t'+i,n,s), h=y=>dato('h',y,m), d=y=>dato('d',y,m), k=n=>dato('k',n,'s^{-1}');
  const rv=x=>ris('v',x,vel), rt=x=>ris('t',x,s), rx=x=>ris('x',x,m), rd=x=>ris('d',x,m);
  const pos=(x,y,z)=>riga(X(x,'_0'),X(y,'_1'),X(z,'_2'));

  parte('percorsi','Posizione, distanza e medie|Position, distance and averages|Posición, distancia y promedios',['spostamento','velocita-media','sistema-di-riferimento']);
  const tratti=T`Un carrello passa in ordine per $x_0,x_1,x_2$ senza invertire il moto all’interno di ciascun tratto. Trovare lo spostamento e la distanza percorsa.|A cart visits $x_0,x_1,x_2$ in order without reversing within either leg. Find the displacement and distance traveled.|Un carrito pasa por $x_0,x_1,x_2$ en orden sin invertir el movimiento dentro de cada tramo. Hallar el desplazamiento y la distancia recorrida.`;
  guida(tratti,[pos(-11,5,-4),T`\Delta x=x_2-x_0,\quad d=|x_1-x_0|+|x_2-x_1|`,T`\Delta x=(-4+11)\,\mathrm m=7\,\mathrm m`,T`d=(16+9)\,\mathrm m=25\,\mathrm m`],
    'Lo spostamento confronta solo le posizioni estreme nel tempo. La distanza somma la lunghezza di ciascun tratto. La seconda tappa torna indietro e riduce lo spostamento senza ridurre il percorso.|Displacement compares only the initial and final positions. Distance adds the lengths of both legs. Returning on the second leg reduces displacement while adding to the path length.|El desplazamiento compara solo las posiciones inicial y final. La distancia suma las longitudes de ambos tramos. El regreso reduce el desplazamiento y aumenta el recorrido.');
  const andata=T`Un ciclista percorre la stessa strada all’andata e al ritorno, a rapidità costanti $u,w$ e senza soste. Trovare la velocità scalare media.|A cyclist follows the same road out and back at constant speeds $u,w$ without stops. Find the average speed.|Un ciclista recorre la misma carretera de ida y vuelta a rapideces constantes $u,w$ sin paradas. Hallar la rapidez media.`;
  const uw=(u,w)=>riga(dato('u',u,vel),dato('w',w,vel));
  guida(andata,[uw(9,6),T`t=\frac{d}{u}+\frac{d}{w},\quad v_s=\frac{2d}{t}=\frac{2uw}{u+w}`,T`v_s=\frac{2(9\,\mathrm{m/s})(6\,\mathrm{m/s})}{15\,\mathrm{m/s}}`,T`v_s=7{,}2\,\mathrm{m/s}`],
    T`La lunghezza $d$ di ciascuna tratta si semplifica. La tratta lenta richiede più tempo e pesa di più sulla media. Lo spostamento complessivo è nullo, ma la distanza percorsa è positiva.|The length $d$ of each leg cancels. The slower leg takes longer and carries more weight in the average. Total displacement is zero but distance traveled is positive.|La longitud $d$ de cada tramo se cancela. El tramo lento lleva más tiempo y pesa más en la media. El desplazamiento total es nulo, pero la distancia recorrida es positiva.`);
  gruppo(tratti);
  cinque(1,(a,b,c)=>[pos(-a,b,c),riga(dato(T`\Delta x`,a+c,m),d(a+b+Math.abs(c-b)))]);
  gruppo(T`Una navetta scorre su una guida rettilinea. Dalle posizioni ai due istanti ricavare la velocità media con segno.|A shuttle moves on a straight track. Use the positions at the two times to find the signed average velocity.|Una lanzadera se mueve por una guía recta. A partir de las posiciones en dos instantes, calcular la velocidad media con signo.`);
  cinque(2,(a,b,c)=>[righe(riga(t(a,'_1'),X(b,'_1')),riga(t(a+b,'_2'),X(c,'_2'))),ris('v_m',(c-b)/b,vel)]);
  gruppo(andata);
  cinque(2,(a,b)=>[uw(a+4,b+2),ris('v_s',2*(a+4)*(b+2)/(a+b+6),vel)]);
  gruppo(T`Una staffetta percorre due tratti consecutivi lunghi $d$ e $2d$ senza pause. Nota la rapidità costante $u$ nel primo tratto e la media scalare $v_s$ sull’intero percorso, trovare la rapidità costante nel secondo.|A relay covers consecutive legs of lengths $d$ and $2d$ without pauses. Given the first constant speed $u$ and overall average speed $v_s$, find the second constant speed.|Un relevo cubre tramos consecutivos de longitudes $d$ y $2d$ sin pausas. Dadas la rapidez constante inicial $u$ y la rapidez media total $v_s$, hallar la rapidez constante del segundo tramo.`);
  cinque(3,(a,b)=>[riga(d(10*b),dato('u',a+2,vel),V(a+1,'_s')),ris('w',2*(a+1)*(a+2)/(2*a+5),vel)]);

  parte('derivate','Velocità e accelerazione istantanee|Instantaneous velocity and acceleration|Velocidad y aceleración instantáneas',['velocita-istantanea','accelerazione-media','accelerazione-istantanea','segno-accelerazione']);
  const legge=T`Un cursore ha legge $x(t)=At^2-Bt$. Trovare la velocità all’istante dato.|A slider follows $x(t)=At^2-Bt$. Find its velocity at the stated instant.|Un deslizador sigue $x(t)=At^2-Bt$. Hallar su velocidad en el instante dado.`;
  const abt=(a,b,c)=>riga(dato('A',a,acc),dato('B',b,vel),t(c));
  guida(legge,[abt(1.2,8,2),T`v(t)=\frac{dx}{dt}=2At-B`,T`v=2(1{,}2\,\mathrm{m/s^2})(2\,\mathrm s)-8\,\mathrm{m/s}`,V(-3.2)],
    'La derivata della posizione è la pendenza della tangente al grafico orario. Il risultato negativo indica che il cursore si muove verso coordinate minori, benché l’accelerazione sia positiva.|The position derivative is the slope of the tangent to the position graph. The negative result means the slider moves toward smaller coordinates despite positive acceleration.|La derivada de la posición es la pendiente de la tangente a la gráfica de posición. El signo negativo indica que el deslizador va hacia coordenadas menores pese a la aceleración positiva.');
  const inversione=T`Un pistone segue $x(t)=At^3-Bt$ per $t\ge0$. Quando inverte il moto?|A piston follows $x(t)=At^3-Bt$ for $t\ge0$. When does it reverse direction?|Un pistón sigue $x(t)=At^3-Bt$ para $t\ge0$. ¿Cuándo invierte el sentido?`;
  const ab=(a,b)=>riga(dato('A',a,'m/s^3'),dato('B',b,vel));
  guida(inversione,[ab(0.5,6),T`v=3At^2-B=0\implies t=\sqrt{\frac B{3A}}`,T`t=\sqrt{\frac{6\,\mathrm{m/s}}{3(0{,}5\,\mathrm{m/s^3})}}=2\,\mathrm s`,T`a=6At=6\,\mathrm{m/s^2}>0`],
    'Si prende la radice positiva perché il moto è osservato dopo l’avvio. L’accelerazione positiva al passaggio per velocità nulla garantisce un cambio di verso, da negativo a positivo.|Take the positive root because observation begins at startup. Positive acceleration at zero velocity guarantees a reversal from negative to positive motion.|Se toma la raíz positiva porque se observa el movimiento desde el inicio. La aceleración positiva al pasar por velocidad nula garantiza un cambio de sentido de negativo a positivo.');
  gruppo(T`Una slitta varia la velocità da $v_1$ a $v_2$ nell’intervallo $\Delta t$. Trovare l’accelerazione media.|A sled changes velocity from $v_1$ to $v_2$ over $\Delta t$. Find the average acceleration.|Un trineo cambia su velocidad de $v_1$ a $v_2$ durante $\Delta t$. Hallar la aceleración media.`);
  cinque(1,(a,b,c)=>[riga(V(a,'_1'),V(c,'_2'),dato(T`\Delta t`,b,s)),ris('a_m',(c-a)/b,acc)]);
  gruppo(legge);
  cinque(2,(a,b,c)=>[abt(a/2,2*b,Math.abs(c)),V(a*Math.abs(c)-2*b)]);
  gruppo(T`Un traslatore segue $x(t)=At^3-Bt^2$. Calcolare l’accelerazione istantanea.|A carriage follows $x(t)=At^3-Bt^2$. Find the instantaneous acceleration.|Un carro sigue $x(t)=At^3-Bt^2$. Calcular la aceleración instantánea.`);
  cinque(2,(a,b,c)=>[riga(dato('A',a/10,'m/s^3'),dato('B',b,acc),t(Math.abs(c))),ris('a',0.6*a*Math.abs(c)-2*b,acc)]);
  gruppo(inversione);
  cinque(3,(a,b)=>[ab(a/10,b),rt(Math.sqrt(b/(0.3*a)))]);

  parte('incontri','Moto uniforme e incontri|Uniform motion and meetings|Movimiento uniforme y encuentros',['moto-rettilineo-uniforme','problemi-di-incontro']);
  const incontro=T`Due robot distanti $d$ partono insieme l’uno verso l’altro con rapidità costanti $u,w$. Trovare il tempo di incontro e la distanza dal punto iniziale del primo.|Two robots separated by $d$ start together toward each other at constant speeds $u,w$. Find the meeting time and distance from the first starting point.|Dos robots separados por $d$ parten juntos uno hacia el otro a rapideces constantes $u,w$. Hallar el tiempo de encuentro y la distancia desde el punto inicial del primero.`;
  guida(incontro,[riga(d(56),uw(3,5)),T`ut=d-wt\implies t=\frac d{u+w}`,T`t=\frac{56\,\mathrm m}{(3+5)\,\mathrm{m/s}}=7\,\mathrm s`,T`x=ut=(3\,\mathrm{m/s})(7\,\mathrm s)=21\,\mathrm m`],
    'L’origine coincide con la partenza del primo robot e l’asse punta verso il secondo. Le velocità hanno segni opposti. La somma delle distanze percorse deve uguagliare la separazione iniziale.|Place the origin at the first robot’s start with the axis pointing toward the second. The velocities have opposite signs. The two distances must add up to the initial separation.|El origen coincide con la salida del primer robot y el eje apunta al segundo. Las velocidades tienen signos opuestos. Las distancias recorridas deben sumar la separación inicial.');
  const ritardo=T`Due corridori partono dallo stesso punto nello stesso verso a rapidità costanti $u$ e $w$. Il secondo parte con ritardo $\tau$. Dopo quanto tempo dalla propria partenza raggiunge il primo?|Two runners start from the same point in the same direction at constant speeds $u$ and $w$. The second starts after a delay $\tau$. How long after starting does the second catch the first?|Dos corredores parten del mismo punto en igual sentido a rapideces constantes $u$ y $w$. El segundo sale con retraso $\tau$. ¿Cuánto tarda en alcanzar al primero desde su propia salida?`;
  const rit=(u,w,z)=>riga(uw(u,w),dato(T`\tau`,z,s));
  guida(ritardo,[rit(4,6,9),T`w t=u(t+\tau)\implies t=\frac{u\tau}{w-u}`,T`t=\frac{(4\,\mathrm{m/s})(9\,\mathrm s)}{(6-4)\,\mathrm{m/s}}=18\,\mathrm s`,T`wt=108\,\mathrm m=u(t+\tau)`],
    'Quando il secondo parte, il primo ha già un vantaggio. La differenza positiva delle rapidità misura quanto si riduce il distacco ogni secondo. Il tempo trovato si riferisce alla seconda partenza.|When the second runner starts, the first is already ahead. The positive speed difference measures how much the gap shrinks each second. Time is counted from the second start.|Al salir el segundo corredor, el primero ya lleva ventaja. La diferencia positiva de rapideces mide cuánto disminuye la separación por segundo. El tiempo se cuenta desde la segunda salida.');
  gruppo(T`Una piattaforma parte da $x_0$ all’istante zero con velocità costante $v$. Calcolare la posizione dopo il tempo dato.|A platform starts from $x_0$ at time zero with constant velocity $v$. Find its position after the given time.|Una plataforma parte de $x_0$ en el instante cero con velocidad constante $v$. Calcular su posición tras el tiempo dado.`);
  cinque(1,(a,b,c)=>[riga(X(a,'_0'),V(c),t(b)),X(a+c*b)]);
  gruppo(incontro);
  cinque(2,(a,b)=>[riga(d(12*a),uw(a,b)),riga(rt(12*a/(a+b)),rx(12*a*a/(a+b)))]);
  gruppo(T`Un treno lungo $\ell$ attraversa un ponte lungo $D$ a velocità costante $v$. Quanto tempo passa dall’ingresso della testa all’uscita della coda?|A train of length $\ell$ crosses a bridge of length $D$ at constant speed $v$. How long elapses from front entry to rear exit?|Un tren de longitud $\ell$ cruza un puente de longitud $D$ a rapidez constante $v$. ¿Qué tiempo transcurre desde la entrada de la cabeza hasta la salida de la cola?`);
  cinque(2,(a,b)=>[riga(dato(T`\ell`,30*a,m),dato('D',40*b,m),V(10+2*a)),rt((30*a+40*b)/(10+2*a))]);
  gruppo(ritardo);
  cinque(3,(a,b)=>[rit(a,a+2,b+1),t(a*(b+1)/2)]);

  parte('accelerazione','Accelerazione costante e arresto|Constant acceleration and stopping|Aceleración constante y frenado',['leggi-del-moto-uniformemente-accelerato','relazione-velocita-spazio']);
  const frena=T`Un veicolo procede a $v_0>0$ e frena con accelerazione costante $a<0$ fino all’arresto. Trovare la distanza di frenata.|A vehicle traveling at $v_0>0$ brakes with constant acceleration $a<0$ until it stops. Find the braking distance.|Un vehículo avanza a $v_0>0$ y frena con aceleración constante $a<0$ hasta detenerse. Hallar la distancia de frenado.`;
  const va=(v,a)=>riga(V(v,'_0'),A(a));
  guida(frena,[va(21,-3.5),T`v^2-v_0^2=2ad,\qquad v=0\implies d=-\frac{v_0^2}{2a}`,T`d=-\frac{(21\,\mathrm{m/s})^2}{2(-3{,}5\,\mathrm{m/s^2})}`,d(63)],
    'L’accelerazione costante permette di eliminare il tempo. Si ferma il calcolo al primo istante con velocità nulla. Il segno negativo della decelerazione rende positiva la distanza.|Constant acceleration lets us eliminate time. End the calculation at the first instant of zero velocity. Negative acceleration makes the stopping distance positive.|La aceleración constante permite eliminar el tiempo. El cálculo termina en el primer instante de velocidad nula. El signo negativo de la aceleración da una distancia positiva.');
  const rip=T`Un vagone parte con velocità $v_0>0$ e percorre $d$ con accelerazione costante $a>0$. Ricavare la durata del tratto.|A railcar starts with velocity $v_0>0$ and travels $d$ with constant acceleration $a>0$. Find the travel time.|Un vagón parte con velocidad $v_0>0$ y recorre $d$ con aceleración constante $a>0$. Hallar la duración del tramo.`;
  guida(rip,[riga(va(4,2),d(45)),T`d=v_0t+\frac12at^2\implies t=\frac{-v_0+\sqrt{v_0^2+2ad}}{a}`,T`t=\frac{-4\,\mathrm{m/s}+\sqrt{(16+180)\,\mathrm{m^2/s^2}}}{2\,\mathrm{m/s^2}}`,t(5)],
    'La posizione cresce dopo la partenza. Tra le due radici si sceglie quella positiva. Sostituendola nella legge oraria si ritrova la distanza assegnata.|Position increases after departure. Choose the positive root of the two. Substitution into the position equation recovers the given distance.|La posición aumenta tras la salida. Se elige la raíz positiva. La sustitución en la ley de posición devuelve la distancia dada.');
  gruppo(T`Una cabina ha velocità iniziale $v_0$ e accelerazione costante $a$ lungo un asse orientato verso l’alto. Trovare la velocità dopo $t$.|A lift has initial velocity $v_0$ and constant acceleration $a$ on an upward axis. Find its velocity after $t$.|Un ascensor tiene velocidad inicial $v_0$ y aceleración constante $a$ en un eje positivo hacia arriba. Hallar su velocidad tras $t$.`);
  cinque(1,(a,b,c)=>[riga(va(c,a/10),t(b)),rv(c+a*b/10)]);
  gruppo(frena);
  cinque(2,(a,b)=>[va(3*a+5,-b),rd((3*a+5)**2/(2*b))]);
  gruppo(T`Un pattinatore parte da fermo. Raggiunge la velocità $v$ dopo una distanza $d$ lungo un rettilineo con accelerazione costante. Trovare l’accelerazione.|A skater starts from rest and reaches speed $v$ after traveling $d$ in a straight line with constant acceleration. Find the acceleration.|Un patinador parte del reposo y alcanza la rapidez $v$ tras recorrer $d$ en línea recta con aceleración constante. Hallar la aceleración.`);
  cinque(2,(a,b)=>[riga(d(5*b),V(a+3)),ris('a',(a+3)**2/(10*b),acc)]);
  gruppo(rip);
  cinque(3,(a,b)=>[riga(va(a,b/10),d(15*b)),rt((Math.sqrt(a*a+3*b*b)-a)/(b/10))]);

  parte('gravita','Caduta e lancio verticale|Free fall and vertical launch|Caída libre y lanzamiento vertical',['legge-caduta-dei-gravi','lancio-verticale','altezza-massima']);
  const verticale=T`Un lancio verticale verso l’alto avviene nel vuoto con gravità costante $g=9{,}81\,\mathrm{m/s^2}$. Trovare tempo di salita e quota guadagnata.|A body is thrown vertically upward in vacuum under constant gravity $g=9{,}81\,\mathrm{m/s^2}$. Find the ascent time and height gained.|Se lanza un cuerpo verticalmente hacia arriba en el vacío con gravedad constante $g=9{,}81\,\mathrm{m/s^2}$. Hallar el tiempo de subida y la altura ganada.`;
  guida(verticale,[V(15,'_0'),T`v=v_0-gt=0\implies t_s=\frac{v_0}g,\quad H=\frac{v_0^2}{2g}`,T`t_s=\frac{15\,\mathrm{m/s}}{9{,}81\,\mathrm{m/s^2}}\approx1{,}53\,\mathrm s`,T`H=\frac{(15\,\mathrm{m/s})^2}{2(9{,}81\,\mathrm{m/s^2})}\approx11{,}5\,\mathrm m`],
    'Con il verso positivo in alto l’accelerazione è negativa. In cima si annulla la velocità, mentre l’accelerazione rimane invariata. Sostituendo il tempo di salita nella legge oraria si ricava il dislivello.|For an upward positive axis acceleration is negative. At the top velocity vanishes while acceleration stays unchanged. Substitute the ascent time into the position equation to obtain the height gain.|Con el eje positivo hacia arriba la aceleración es negativa. En la cima se anula la velocidad y la aceleración permanece constante. Al sustituir el tiempo de subida en la ley de posición se halla el desnivel.');
  const tetto=T`Dal bordo di un pozzo profondo $h$ si lancia una pietra verso l’alto a $v_0$. Trascurare l’aria e usare $g=9{,}81\,\mathrm{m/s^2}$. Dopo quanto tempo tocca il fondo lungo la verticale libera?|From the rim of a shaft of depth $h$ a stone is thrown upward at $v_0$ along a clear vertical path. Ignore air resistance and use $g=9{,}81\,\mathrm{m/s^2}$. When does it hit the bottom?|Desde el borde de un pozo de profundidad $h$ se lanza una piedra hacia arriba a $v_0$ en una vertical libre. Despreciar el aire y usar $g=9{,}81\,\mathrm{m/s^2}$. ¿Cuándo toca el fondo?`;
  guida(tetto,[riga(h(18),V(5,'_0')),T`0=h+v_0t-\frac12gt^2,\qquad t=\frac{v_0+\sqrt{v_0^2+2gh}}g`,T`t=\frac{5\,\mathrm{m/s}+\sqrt{(25+353{,}16)\,\mathrm{m^2/s^2}}}{9{,}81\,\mathrm{m/s^2}}`,T`t\approx2{,}49\,\mathrm s`],
    'Poniamo l’origine sul fondo e l’asse verso l’alto. La traiettoria raggiunge il fondo dopo essere risalita e poi ridiscesa. La seconda radice è negativa e precede il lancio.|Put the origin at the bottom with an upward axis. The stone reaches the bottom after rising and falling back down. The other root is negative and precedes release.|Situamos el origen en el fondo y orientamos el eje hacia arriba. La piedra llega al fondo tras subir y volver a bajar. La otra raíz es negativa y precede al lanzamiento.');
  gruppo(T`Un sasso cade da fermo nel vuoto per il tempo indicato. Con $g=9{,}81\,\mathrm{m/s^2}$ trovare il dislivello percorso.|A stone falls from rest in vacuum for the given time. With $g=9{,}81\,\mathrm{m/s^2}$ find the distance fallen.|Una piedra cae desde el reposo en el vacío durante el tiempo dado. Con $g=9{,}81\,\mathrm{m/s^2}$ hallar la distancia caída.`);
  cinque(1,(a,b)=>[t(a+b/100),ris('h',g*(a+b/100)**2/2,m)]);
  gruppo(verticale);
  cinque(2,(a,b)=>[V(4*a+b,'_0'),riga(ris('t_s',(4*a+b)/g,s),ris('H',(4*a+b)**2/(2*g),m))]);
  gruppo(T`Una sfera è lanciata verso il basso con rapidità $u$ da quota $h$. Ignorare l’aria e usare $g=9{,}81\,\mathrm{m/s^2}$. Trovare la rapidità d’impatto a quota zero.|A ball is thrown downward at speed $u$ from height $h$. Ignore air resistance and use $g=9{,}81\,\mathrm{m/s^2}$. Find its impact speed at ground level.|Se lanza una esfera hacia abajo con rapidez $u$ desde una altura $h$. Despreciar el aire y usar $g=9{,}81\,\mathrm{m/s^2}$. Hallar la rapidez de impacto a altura cero.`);
  cinque(2,(a,b)=>[riga(dato('u',a,vel),h(5*b)),rv(Math.sqrt(a*a+10*g*b))]);
  gruppo(tetto);
  cinque(3,(a,b)=>[riga(h(3*a),V(2*b,'_0')),rt((2*b+Math.sqrt(4*b*b+6*g*a))/g)]);

  parte('aree','Grafici e moti a tratti|Graphs and piecewise motion|Gráficas y movimiento por tramos',['grafici-orari','area-sotto-il-grafico-della-velocita']);
  const graf=T`La velocità varia linearmente da $v_0$ a $v_1$ in un tempo $T$. Ricavare lo spostamento dal grafico della velocità.|Velocity varies linearly from $v_0$ to $v_1$ over time $T$. Use the velocity graph to find the displacement.|La velocidad varía linealmente de $v_0$ a $v_1$ en un tiempo $T$. Hallar el desplazamiento mediante la gráfica de velocidad.`;
  const prof=(u,w,z)=>riga(V(u,'_0'),V(w,'_1'),dato('T',z,s));
  guida(graf,[prof(2,11,6),T`\Delta x=\int_0^T v(t)\,dt=\frac{v_0+v_1}2T`,T`\Delta x=\frac{(2+11)\,\mathrm{m/s}}2(6\,\mathrm s)`,T`\Delta x=39\,\mathrm m`],
    'Il segmento che rappresenta la velocità delimita un trapezio con basi verticali. L’area è il prodotto della durata per la media delle due velocità. In questo caso coincide anche con la distanza.|The velocity segment bounds a trapezoid with vertical parallel sides. Its area is the duration times the average of both velocities. Here that also equals the distance.|El segmento de velocidad delimita un trapecio de bases verticales. El área es la duración por la media de ambas velocidades. Aquí coincide también con la distancia.');
  const cambio=T`La velocità varia linearmente da $v_0>0$ a $v_1<0$ nel tempo $T$. Calcolare la distanza totale percorsa.|Velocity changes linearly from $v_0>0$ to $v_1<0$ over time $T$. Find the total distance traveled.|La velocidad varía linealmente de $v_0>0$ a $v_1<0$ en el tiempo $T$. Calcular la distancia total recorrida.`;
  guida(cambio,[prof(6,-2,8),T`t_*=\frac{v_0T}{v_0-v_1}=\frac{6}{8}(8\,\mathrm s)=6\,\mathrm s`,T`d=\frac{v_0t_*+|v_1|(T-t_*)}{2}`,T`d=\frac{(6\cdot6+2\cdot2)\,\mathrm m}{2}=20\,\mathrm m`],
    'La retta della velocità interseca l’asse del tempo nell’istante di inversione. Per la distanza si sommano le aree positive dei due triangoli, anche quando il grafico scende sotto l’asse.|The velocity line crosses the time axis when the direction reverses. Distance adds the positive areas of both triangles, including the one below the axis.|La recta de velocidad corta el eje del tiempo al invertir el sentido. Para la distancia se suman las áreas positivas de ambos triángulos, incluido el situado bajo el eje.');
  gruppo(graf);
  cinque(1,(a,b,c)=>[prof(c,b,a),dato(T`\Delta x`,(c+b)*a/2,m)]);
  gruppo(T`Un nastro accelera linearmente da fermo fino a $v$ in $t_1$, mantiene $v$ per $t_2$ e rallenta linearmente fino a fermarsi in $t_3$. Trovare il percorso.|A belt speeds up linearly from rest to $v$ in $t_1$, holds $v$ for $t_2$ and slows linearly to rest in $t_3$. Find the distance.|Una cinta aumenta linealmente su rapidez desde el reposo hasta $v$ en $t_1$, mantiene $v$ durante $t_2$ y frena linealmente hasta pararse en $t_3$. Hallar el recorrido.`);
  cinque(2,(a,b,c)=>[righe(V(a/2),riga(t(b,'_1'),t(2*a,'_2'),t(Math.abs(c),'_3'))),d(a*(b+4*a+Math.abs(c))/4)]);
  gruppo(cambio);
  cinque(2,(a,b)=>[prof(a,-b,12),rd(6*(a*a+b*b)/(a+b))]);
  gruppo(T`Un carrello ha velocità iniziale $v_0$. L’accelerazione vale $A$ per $T$, poi $-A$ per un altro $T$. Trovare lo spostamento totale.|A cart starts at velocity $v_0$. Acceleration is $A$ for $T$, then $-A$ for another $T$. Find the total displacement.|Un carro tiene velocidad inicial $v_0$. La aceleración vale $A$ durante $T$ y luego $-A$ durante otro $T$. Hallar el desplazamiento total.`);
  cinque(3,(a,b,c)=>[riga(V(c,'_0'),dato('A',a,acc),dato('T',b,s)),dato(T`\Delta x`,2*b*c+a*b*b,m)]);

  parte('integrazione','Dall’accelerazione alla posizione|From acceleration to position|De la aceleración a la posición',['integrazione-della-legge-oraria','condizioni-iniziali']);
  const lin=T`Un cursore ha accelerazione $a(t)=Bt$ e velocità iniziale $v_0$. Trovare $v(T)$.|A slider has acceleration $a(t)=Bt$ and initial velocity $v_0$. Find $v(T)$.|Un deslizador tiene aceleración $a(t)=Bt$ y velocidad inicial $v_0$. Hallar $v(T)$.`;
  const bt=(b,t)=>riga(dato('B',b,'m/s^3'),dato('T',t,s));
  guida(lin,[riga(V(-5,'_0'),bt(0.8,5)),T`v(T)-v_0=\int_0^T Bt\,dt=\frac12BT^2`,T`v(T)=-5\,\mathrm{m/s}+\frac12(0{,}8\,\mathrm{m/s^3})(5\,\mathrm s)^2`,V(5)],
    'L’integrale dell’accelerazione fornisce la variazione della velocità. Sommando la velocità iniziale negativa si trova la velocità finale positiva, quindi durante il moto avviene un’inversione.|The integral of acceleration gives the change in velocity. Adding the negative initial velocity yields a positive final velocity, so the direction reverses during the motion.|La integral de la aceleración da la variación de velocidad. Al sumar la velocidad inicial negativa se obtiene una velocidad final positiva, así que se produce una inversión.');
  const doppio=T`Un carrello parte da $x_0$ con velocità $v_0$ e accelerazione $a(t)=Bt$. Calcolare la posizione a $T$.|A cart starts at $x_0$ with velocity $v_0$ and acceleration $a(t)=Bt$. Find the position at $T$.|Un carro parte de $x_0$ con velocidad $v_0$ y aceleración $a(t)=Bt$. Calcular la posición en $T$.`;
  guida(doppio,[righe(riga(X(3,'_0'),V(2,'_0')),bt(-0.6,4)),T`v(t)=v_0+\frac12Bt^2`,T`x(T)=x_0+\int_0^T v(t)\,dt=x_0+v_0T+\frac16BT^3`,T`x(T)=\left(3+2\cdot4-\frac{0{,}6\cdot4^3}6\right)\,\mathrm m=4{,}6\,\mathrm m`],
    'La prima integrazione usa la velocità iniziale e la seconda la posizione iniziale. Il coefficiente del termine cubico è negativo, quindi rispetto al moto uniforme il carrello resta indietro.|The first integration uses the initial velocity and the second uses the initial position. The cubic coefficient is negative, so the cart falls behind uniform motion.|La primera integración usa la velocidad inicial y la segunda la posición inicial. El coeficiente cúbico es negativo, así que el carro queda retrasado respecto del movimiento uniforme.');
  gruppo(lin);
  cinque(1,(a,b,c)=>[riga(V(c,'_0'),bt(a/10,b)),rv(c+a*b*b/20)]);
  gruppo(T`Una macchina segue $v(t)=u-Bt^2$. Calcolare lo spostamento tra gli istanti zero e $T$.|A machine follows $v(t)=u-Bt^2$. Find the displacement from time zero to $T$.|Una máquina sigue $v(t)=u-Bt^2$. Hallar el desplazamiento desde el instante cero hasta $T$.`);
  cinque(2,(a,b,c)=>[riga(dato('u',a+2,vel),bt(b/10,Math.abs(c))),ris(T`\Delta x`,(a+2)*Math.abs(c)-b*Math.abs(c)**3/30,m)]);
  gruppo(doppio);
  cinque(2,(a,b,c)=>[righe(riga(X(-a,'_0'),V(c,'_0')),bt(b/10,a)),rx(-a+a*c+b*a**3/60)]);
  gruppo(T`Un attuatore parte da fermo nell’origine con $a(t)=A-Bt$. Trovare la posizione all’istante in cui l’accelerazione si annulla.|An actuator starts from rest at the origin with $a(t)=A-Bt$. Find its position when the acceleration vanishes.|Un actuador parte del reposo en el origen con $a(t)=A-Bt$. Hallar su posición cuando se anula la aceleración.`);
  cinque(3,(a,b)=>[riga(dato('A',a,acc),dato('B',b/2,'m/s^3')),rx(4*a**3/(3*b*b))]);

  parte('resistenza','Resistenza lineare e velocità limite|Linear drag and terminal velocity|Resistencia lineal y velocidad límite',['accelerazione-proporzionale-alla-velocita','velocita-limite','accelerazione-funzione-della-posizione']);
  const visc=T`Una slitta rallenta secondo $a=-kv$ con $k$ costante. Nota la velocità iniziale positiva, trovare quella dopo il tempo dato.|A sled slows down according to $a=-kv$ with constant $k$. Given its positive initial velocity, find the velocity after the stated time.|Un trineo frena según $a=-kv$ con $k$ constante. Dada la velocidad inicial positiva, hallar la velocidad tras el tiempo indicado.`;
  guida(visc,[riga(V(11,'_0'),k(0.25),t(4)),T`\frac{dv}{dt}=-kv\implies\ln\frac{v}{v_0}=-kt`,T`v=v_0e^{-kt}=(11\,\mathrm{m/s})e^{-(0{,}25\,\mathrm{s^{-1}})(4\,\mathrm s)}`,T`v\approx4{,}05\,\mathrm{m/s}`],
    'Si separano le variabili e si integra dalla condizione iniziale. Il prodotto fra il coefficiente e il tempo è adimensionale. L’esponenziale positivo e decrescente descrive il rallentamento senza inversione.|Separate variables and integrate from the initial condition. The product of the coefficient and time is dimensionless. The positive decreasing exponential describes slowing without reversal.|Se separan variables y se integra desde la condición inicial. El producto del coeficiente por el tiempo es adimensional. La exponencial positiva y decreciente describe el frenado sin inversión.');
  const limite=T`Una particella parte da ferma in un fluido con $a=A-kv$ e coefficienti positivi costanti. Trovare la velocità limite.|A particle starts from rest in a fluid with $a=A-kv$ and constant positive coefficients. Find the terminal velocity.|Una partícula parte del reposo en un fluido con $a=A-kv$ y coeficientes positivos constantes. Hallar la velocidad límite.`;
  const ak=(a,b)=>riga(dato('A',a,acc),k(b));
  guida(limite,[ak(7.5,0.6),T`a=0\iff A-kv_L=0`,T`v_L=\frac Ak=\frac{7{,}5\,\mathrm{m/s^2}}{0{,}6\,\mathrm{s^{-1}}}`,V(12.5,'_L')],
    'Alla velocità limite la resistenza bilancia il termine costante. Partendo da ferma la particella accelera finché si avvicina al valore di equilibrio, che viene raggiunto solo asintoticamente.|At terminal velocity drag balances the constant term. Starting from rest the particle accelerates toward this equilibrium value, reaching it only asymptotically.|A la velocidad límite la resistencia compensa el término constante. Desde el reposo la partícula acelera hacia ese valor de equilibrio, que solo alcanza asintóticamente.');
  gruppo(limite);
  cinque(1,(a,b)=>[ak(a,b/10),ris('v_L',10*a/b,vel)]);
  gruppo(visc);
  cinque(2,(a,b,c)=>[riga(V(a+7,'_0'),k(b/10),t(Math.abs(c))),rv((a+7)*Math.exp(-b*Math.abs(c)/10))]);
  gruppo(T`Una sfera rallenta con $a=-kv$ e $k$ costante. Quanto tempo impiega a passare dalla velocità $v_0$ a $v$?|A ball slows with $a=-kv$ and constant $k$. How long does it take to slow from $v_0$ to $v$?|Una esfera frena con $a=-kv$ y $k$ constante. ¿Cuánto tarda en pasar de $v_0$ a $v$?`);
  cinque(2,(a,b)=>[riga(V(3*a,'_0'),V(a),k(b/5)),rt(Math.log(3)*5/b)]);
  gruppo(T`Una particella parte dall’origine con velocità positiva $v_0$. L’accelerazione è $a(x)=-Cx$ con $C>0$. Trovare la posizione del primo arresto usando $a=v\,\dfrac{dv}{dx}$.|A particle starts at the origin with positive velocity $v_0$. Its acceleration is $a(x)=-Cx$ with $C>0$. Find the first stopping position using $a=v\,\dfrac{dv}{dx}$.|Una partícula parte del origen con velocidad positiva $v_0$. Su aceleración es $a(x)=-Cx$ con $C>0$. Hallar la posición de la primera parada usando $a=v\,\dfrac{dv}{dx}$.`);
  cinque(3,(a,b)=>[riga(V(a,'_0'),dato('C',b,'s^{-2}')),rx(a/Math.sqrt(b))]);
}
