import {problemi} from '../../problemi-meccanica.mjs';

export default function(banca){
 const {parte,schema}=banca,{serie}=problemi(banca),T=String.raw;
 function s(livello,testo,campi,righe,...resto){
  const dati=righe.split(';').map(r=>r.split(' ').map(Number));
  if(dati.length!==(resto[4]?7:6)||dati.some(r=>r.length!==campi.length))throw Error('Dati incompleti per '+campi);
  if(dati.length===6)dati.push(dati[0]);
  serie(livello,testo,campi.map((campo,i)=>[campo,dati.map(r=>r[i])]),...resto);
 }

 const t='t:s',x='x:m',R='R:m',r='r:m',h='h:m',a='a:m/s^2',b='b:m/s^2',u='u:m/s',v='v:m/s',w=T`\omega:rad/s`,g=T`\alpha:rad/s^2`,V=':m/s',K=':m/s^2',L=T`\ell:m`;
 const asse={riferimento:0,frecce:'0,0,6,0,x',punti:'0,0;4,0',etichette:'0,-0.3,O;4,-0.34,P',forze:'4 0.6,1.8,0,v'};
 parte('traiettorie','Derivate, traiettorie e spazio percorso|Derivatives, paths and distance traveled|Derivadas, trayectorias y distancia recorrida',['moto-di-un-punto','ascissa-curvilinea','velocita-e-accelerazione']);
 schema(asse);
 s(1,T`Un punto parte da $O$ e segue $x(t)=ut+ct^3$ sul semiasse positivo. Calcola $v_x$ all’istante dato.|A particle leaves $O$ and follows $x(t)=ut+ct^3$ on the positive half-axis. Find $v_x$ at the given time.|Un punto parte de $O$ y sigue $x(t)=ut+ct^3$ en el semieje positivo. Halla $v_x$ en el instante dado.`,
 [u,'c:m/s^3',t],'2 0.5 2;1 1 3;3 0.2 5;4 2 1;5 1 1.5;2 0.4 3;4 0.5 2','v_x'+V,(u,c,t)=>u+3*c*t*t,
 T`v_x=\dfrac{d}{dt}(ut+ct^3)`,T`@1+3\cdot @2\cdot @3^2`,
 T`La velocità è la derivata della coordinata. Il termine cubico dà un contributo quadratico in tempo. Come controllo, in $t=0$ resta la velocità iniziale $u$ e il contributo successivo ha segno positivo.|Velocity is the time derivative of position. The cubic term contributes a quadratic term in time. As a check, at $t=0$ only the initial speed $u$ remains, with a positive contribution thereafter.|La velocidad es la derivada temporal de la coordenada. El término cúbico da una contribución cuadrática en el tiempo. En $t=0$ solo queda la velocidad inicial $u$ y después la contribución es positiva.`);
 s(2,T`Per $x=ut$, $y=bt^2$ e $t\ge0$, calcola il modulo della velocità quando il punto raggiunge l’ascissa assegnata.|For $x=ut$, $y=bt^2$ and $t\ge0$, find the speed at the specified horizontal coordinate.|Para $x=ut$, $y=bt^2$ y $t\ge0$, calcula la rapidez al alcanzar la abscisa dada.`,
 [u,b,x],'2 1 4;4 0.5 8;3 1 6;1 2 2;5 2 10;2 1.5 5',v,(u,b,x)=>Math.hypot(u,2*b*x/u),null,T`\sqrt{@1^2+\left(\dfrac{2\cdot @2\cdot @3}{@1}\right)^2}`);
 s(2,T`Un punto sale su una curva con velocità scalare $v(t)=u+ct^2$. Trova la lunghezza $s$ percorsa fra $0$ e $t$.|A particle climbs a curve at speed $v(t)=u+ct^2$. Find the distance $s$ traveled between $0$ and $t$.|Un punto sube por una curva con rapidez $v(t)=u+ct^2$. Halla la longitud $s$ recorrida entre $0$ y $t$.`,
 [u,'c:m/s^3',t],'3 0.5 2;2 1 3;5 0.2 5;4 0.75 4;3 1.5 2;2 0.25 6','s:m',(u,c,t)=>u*t+c*t**3/3,null,T`@1\cdot @3+\dfrac{@2\cdot @3^3}{3}`);
 schema({riferimento:0,frecce:'0,0,6,0,x;0,0.65,4.8,0.65;4.8,-0.65,2.1,-0.65',punti:'0,0;4.8,0;2.1,0',etichette:'-0.2,-0.3,O;4.8,-0.3,A;2.1,0.32,P'});
 s(3,T`Da $O$ il punto segue $x(t)=ut-\dfrac{at^2}{2}$. Dopo l’inversione in $A$, con $\dfrac{u}{a}<t<\dfrac{2u}{a}$, calcola la distanza totale percorsa dal tempo zero.|From $O$ a particle follows $x(t)=ut-\dfrac{at^2}{2}$. After the turn at $A$, with $\dfrac{u}{a}<t<\dfrac{2u}{a}$, find the total distance traveled since time zero.|Desde $O$ el punto sigue $x(t)=ut-\dfrac{at^2}{2}$. Después de invertir el sentido en $A$, con $\dfrac{u}{a}<t<\dfrac{2u}{a}$, calcula la distancia total recorrida desde el instante inicial.`,
 [u,a,t],'4 2 3;6 2 5;3 1 4;8 4 2.5;10 2 8;9 3 4;6 3 3','s:m',(u,a,t)=>u*u/a-u*t+a*t*t/2,
 T`x_A=\dfrac{u^2}{2a},\qquad s=x_A+(x_A-x(t))`,T`\dfrac{@1^2}{@2}-@1\cdot @3+\dfrac{@2\cdot @3^2}{2}`,
 T`La velocità si annulla a $2\,\mathrm s$. Il punto avanza di $6\,\mathrm m$ e torna indietro di $1{,}5\,\mathrm m$. Sommiamo le due lunghezze e controlliamo che il totale superi lo spostamento di $4{,}5\,\mathrm m$.|Velocity vanishes at $2\,\mathrm s$. The particle advances $6\,\mathrm m$ and moves back $1{,}5\,\mathrm m$. Add the distances and check that their sum exceeds the displacement of $4{,}5\,\mathrm m$.|La velocidad se anula a los $2\,\mathrm s$. El punto avanza $6\,\mathrm m$ y retrocede $1{,}5\,\mathrm m$. Sumamos las dos longitudes y comprobamos que el total supera el desplazamiento de $4{,}5\,\mathrm m$.`);


 parte('terna','Componenti intrinseche e curvatura|Intrinsic components and curvature|Componentes intrínsecas y curvatura',['terna-intrinseca','componenti-intrinseche','formula-raggio-curvatura']);
 const curva={linee:Array.from({length:41},(_,i)=>[i/8-2.5,(i/8-2.5)**2/5].join(',')).join(' '),punti:'0,0',etichette:'-0.18,-0.27,P',riferimento:0,frecce:'0,0,2.5,0,t;0,0,0,1.8,n'};
 const rho=T`\rho:m`;
 schema(curva);
 s(1,T`Un punto percorre una curva piana con rapidità $v$ dove il raggio di curvatura è $\rho$. Trova la componente normale $a_n$.|A particle moves along a plane curve at speed $v$ where the radius of curvature is $\rho$. Find the normal component $a_n$.|Un punto recorre una curva plana con rapidez $v$ donde el radio de curvatura es $\rho$. Halla la componente normal $a_n$.`,
 [v,rho],'4 8;6 9;10 5;3 4;5 2.5;2 3;8 16','a_n'+K,(v,r)=>v*v/r,
 T`\vec a=\dot v\hat t+v^2\dfrac{d\hat t}{ds},\qquad \dfrac{d\hat t}{ds}=\dfrac{\hat n}{\rho}`,T`\dfrac{@1^2}{@2}`,
 T`Il termine normale viene dal cambio di direzione della tangente e punta verso la concavità. A velocità fissata diminuisce se il raggio cresce. Nel limite di un tratto rettilineo tende a zero.|The normal term comes from the changing tangent and points toward the concave side. For a fixed speed it decreases as the radius grows. It tends to zero in the straight-line limit.|La componente normal procede del cambio de dirección de la tangente y apunta hacia la concavidad. A rapidez fija disminuye al aumentar el radio y tiende a cero en el límite rectilíneo.`);
 s(2,T`In un istante $\vec v_P=(u,v,0)$ e $\vec a_P=(a,-b,0)$. Orienta la tangente come il moto e calcola $a_t$.|At one instant $\vec v_P=(u,v,0)$ and $\vec a_P=(a,-b,0)$. Orient the tangent along the motion and find $a_t$.|En un instante $\vec v_P=(u,v,0)$ y $\vec a_P=(a,-b,0)$. Orienta la tangente según el movimiento y calcula $a_t$.`,
 [u,v,a,b],'3 4 2 4;4 3 6 3;6 8 4 3;5 12 3 2;8 6 5 1;12 5 2 4','a_t'+K,(u,v,a,b)=>(u*a-v*b)/Math.hypot(u,v),null,T`\dfrac{@1\cdot @3-@2\cdot @4}{\sqrt{@1^2+@2^2}}`);
 schema(curva);
 s(2,T`Nel punto più basso di una curva la velocità è orizzontale di modulo $v$. Sono assegnati il modulo $a$ dell’accelerazione e la sua componente tangenziale $a_t$. Calcola $\rho$.|At the lowest point of a curve the velocity is horizontal with magnitude $v$. Given the acceleration magnitude $a$ and tangential component $a_t$, find $\rho$.|En el punto más bajo de una curva la velocidad es horizontal de módulo $v$. Dados el módulo $a$ de la aceleración y la componente tangencial $a_t$, calcula $\rho$.`,
 [v,a,'a_t'+K],'4 5 3;3 5 -4;6 10 8;5 13 -12;8 10 -6;6 13 5',rho,(v,a,c)=>v*v/Math.sqrt(a*a-c*c),null,T`\dfrac{@1^2}{\sqrt{@2^2-@3^2}}`);
 schema({riferimento:0,punti:'0,0',etichette:'-0.18,-0.28,P',frecce:'0,0,4,0,u;4,0,4,2,v;0,0,4,2;0,0,0,2.8,a;0,0,-1.7,0,b',tratteggi:'0,2 4,2'});
 s(3,T`Un sensore misura $\vec v_P=(u,v,0)$ e $\vec a_P=(-b,a,0)$ con dati positivi. Calcola il raggio di curvatura istantaneo.|A sensor measures $\vec v_P=(u,v,0)$ and $\vec a_P=(-b,a,0)$ with positive data. Find the instantaneous radius of curvature.|Un sensor mide $\vec v_P=(u,v,0)$ y $\vec a_P=(-b,a,0)$ con datos positivos. Halla el radio de curvatura instantáneo.`,
 [u,v,b,a],'3 4 1 2;4 3 3 4;6 8 2 3;8 6 3 2;5 12 2 3;12 5 1 5;4 3 2 6',rho,(u,v,b,a)=>Math.hypot(u,v)**3/(u*a+v*b),
 T`\rho=\dfrac{\lvert\vec v_P\rvert^3}{\lvert\vec v_P\wedge\vec a_P\rvert}`,T`\dfrac{(@1^2+@2^2)\sqrt{@1^2+@2^2}}{@1\cdot @4+@2\cdot @3}`,
 T`Il prodotto vettoriale ha componente uscente $ua+vb$. La figura mostra le direzioni delle componenti con scale distinte. Per controllo, la proiezione sulla normale $\dfrac{1}{5}(-3,4,0)$ vale $6\,\mathrm{m/s^2}$ e il quadrato della velocità vale $25\,\mathrm{m^2/s^2}$.|The cross product has outward component $ua+vb$. The diagram shows component directions on separate scales. As a check the projection onto the normal $\dfrac{1}{5}(-3,4,0)$ is $6\,\mathrm{m/s^2}$ and the squared speed is $25\,\mathrm{m^2/s^2}$.|El producto vectorial tiene componente saliente $ua+vb$. La figura muestra los sentidos de las componentes con escalas distintas. La proyección sobre la normal $\dfrac{1}{5}(-3,4,0)$ vale $6\,\mathrm{m/s^2}$ y la rapidez al cuadrado es $25\,\mathrm{m^2/s^2}$.`);


 parte('polari','Coordinate polari e velocità areolare|Polar coordinates and areal velocity|Coordenadas polares y velocidad areolar',['coordinate-polari','velocita-accelerazione-polari','velocita-areolare','accelerazione-trasversa']);
 const pol={riferimento:0,frecce:'0,0,5,0,x;3,2,4.5,3,u_r;3,2,2,3.5,u_ϑ',punti:'0,0;3,2',etichette:'-0.18,-0.25,O;3.25,1.76,P;1.4,1.3,r;1.2,0.34,ϑ',linee:'0,0 3,2'};
 schema(pol);
 s(1,T`Nel piano $Oxy$ la distanza da $O$ è $r$ e $\dot\vartheta=\omega$ è positiva in senso antiorario. Calcola la velocità areolare.|In $Oxy$ the distance from $O$ is $r$ and $\dot\vartheta=\omega$ is positive counterclockwise. Find the areal velocity.|En el plano $Oxy$ la distancia a $O$ es $r$ y $\dot\vartheta=\omega$ es positiva en sentido antihorario. Calcula la velocidad areolar.`,
 [r,w],'1.5 2;3 4;2 0.5;2.5 3;4 1.5;5 0.4;3 2',T`\dot A:m^2/s`,(r,w)=>r*r*w/2,
 T`\dot A=\dfrac{1}{2}\lvert(P-O)\wedge\vec v_P\rvert`,T`\dfrac{@1^2\cdot @2}{2}`,
 T`La velocità radiale è parallela al raggio e nel prodotto vettoriale resta la velocità trasversa $r\omega$. L’area spazzata al secondo cresce come il quadrato del raggio. Per moto puramente radiale si annulla.|Radial velocity is parallel to the radius, leaving only transverse velocity $r\omega$ in the cross product. Area swept per second grows with the radius squared. It vanishes for purely radial motion.|La velocidad radial es paralela al radio y en el producto vectorial solo queda la velocidad transversal $r\omega$. El área barrida por segundo crece con el cuadrado del radio y se anula en un movimiento puramente radial.`);
 schema(pol);
 s(2,T`Per un moto piano sono dati $r$, $\dot r=u$ e $\dot\vartheta=\omega$. Trova il modulo della velocità.|For planar motion given $r$, $\dot r=u$ and $\dot\vartheta=\omega$, find the speed.|Para un movimiento plano se dan $r$, $\dot r=u$ y $\dot\vartheta=\omega$. Halla la rapidez.`,
 [r,u,w],'2 3 2;3 -4 1;5 2 -1;1.5 4 2;4 -1 0.5;2 6 -4',v,(r,u,w)=>Math.hypot(u,r*w),null,T`\sqrt{@2^2+(@1\cdot @3)^2}`);
 schema(pol);
 s(2,T`Con $\ddot r=a$ e $\dot\vartheta=\omega$ al raggio $r$, calcola l’accelerazione radiale positiva verso l’esterno.|Given $\ddot r=a$ and $\dot\vartheta=\omega$ at radius $r$, find the outward-positive radial acceleration.|Con $\ddot r=a$ y $\dot\vartheta=\omega$ al radio $r$, calcula la aceleración radial positiva hacia fuera.`,
 [a,w,r],'2 3 1;5 1 4;2 -1 2;1 1.5 2;3 -2 4;4 0.5 2','a_r'+K,(a,w,r)=>a-r*w*w,null,T`@1-@3\cdot @2^2`);
 schema(pol);
 s(3,T`Un punto si muove con velocità areolare costante e $\dot\vartheta=\omega>0$. Dati $r$ e $\dot r=u$, ricava $\alpha=\ddot\vartheta$.|A particle has constant areal velocity and $\dot\vartheta=\omega>0$. Given $r$ and $\dot r=u$, find $\alpha=\ddot\vartheta$.|Un punto tiene velocidad areolar constante y $\dot\vartheta=\omega>0$. Dados $r$ y $\dot r=u$, halla $\alpha=\ddot\vartheta$.`,
 [w,r,u],'2 4 3;3 2 -1;1 5 2;4 2 -2;0.5 3 1;2 2.5 -1;3 4 2',g,(w,r,u)=>-2*u*w/r,
 T`\dfrac{d}{dt}(r^2\dot\vartheta)=2ru\omega+r^2\alpha=0`,T`-\dfrac{2\cdot @3\cdot @1}{@2}`,
 T`Deriviamo il doppio della velocità areolare e dividiamo per il raggio positivo. Qui il punto si allontana e la rotazione rallenta. Si verifica che $r\alpha+2u\omega=0$, quindi manca la componente trasversa dell’accelerazione.|Differentiate the quantity equal to twice the areal velocity and divide by the positive radius. Here the particle moves outward and rotation slows down. We check that $r\alpha+2u\omega=0$, so the transverse acceleration vanishes.|Derivamos el doble de la velocidad areolar y dividimos por el radio positivo. Aquí el punto se aleja y la rotación se frena. Se comprueba que $r\alpha+2u\omega=0$, por lo que la aceleración transversal se anula.`);

 parte('moti','Oscillazioni, circonferenze ed eliche|Oscillations, circles and helices|Oscilaciones, circunferencias y hélices',['moto-armonico','moto-circolare','moto-elicoidale']);
 const osc={riferimento:0,frecce:'-3.5,0,4,0,x',punti:'-3,0;0,0;3,0;1.6,0',etichette:'-3,-0.38,−A;0,-0.38,O;3,-0.38,A;1.6,0.4,P'};
 schema(osc);
 s(1,T`Un punto oscilla lungo $x$ attorno a $O$ con moto armonico di pulsazione $\omega$. Calcola $a_x$ alla coordinata data.|A particle oscillates along $x$ about $O$ in simple harmonic motion of angular frequency $\omega$. Find $a_x$ at the given coordinate.|Un punto oscila según $x$ alrededor de $O$ con movimiento armónico de pulsación $\omega$. Halla $a_x$ en la coordenada dada.`,
 [w,x],'2 0.5;3 0.5;4 0.25;5 0.2;1.5 2;2.5 1','a_x'+K,(w,x)=>-w*w*x,null,T`-@1^2\cdot @2`);
 schema(osc);
 s(2,T`Un oscillatore armonico centrato in $O$ ha ampiezza $A$ e pulsazione $\omega$. Calcola la rapidità quando passa per $x$.|A harmonic oscillator centered at $O$ has amplitude $A$ and angular frequency $\omega$. Find its speed as it passes through $x$.|Un oscilador armónico centrado en $O$ tiene amplitud $A$ y pulsación $\omega$. Calcula su rapidez al pasar por $x$.`,
 ['A:m',w,x],'5 2 4;2 3 1;1 4 0.6;2.5 1 1.5;1.5 5 1;4 0.5 2;5 3 3',v,(A,w,x)=>w*Math.sqrt(A*A-x*x),
 T`x=A\cos\varphi,\qquad v_x=-A\omega\sin\varphi`,T`@2\sqrt{@1^2-@3^2}`,
 T`Eliminiamo la fase con l’identità trigonometrica fondamentale. Prendiamo la radice positiva perché si chiede la rapidità. All’estremo $x=A$ la formula dà zero, come deve accadere all’inversione del moto.|Eliminate the phase with the Pythagorean identity. Take the positive root for speed. At $x=A$ the formula gives zero, as required at a turning point.|Eliminamos la fase con la identidad trigonométrica fundamental. Tomamos la raíz positiva porque se pide la rapidez. En el extremo $x=A$ se obtiene cero, como corresponde al cambio de sentido.`);
 s(2,T`Nel moto circolare di raggio $R$ sono date velocità angolare $\omega$ e accelerazione angolare $\alpha$. Trova il modulo dell’accelerazione.|For circular motion of radius $R$ with angular velocity $\omega$ and angular acceleration $\alpha$, find the acceleration magnitude.|En el movimiento circular de radio $R$ se dan la velocidad angular $\omega$ y la aceleración angular $\alpha$. Halla el módulo de la aceleración.`,
 [R,w,g],'2 2 3;1 3 -2;3 1 4;4 0.5 2;1.5 2 -3;2 3 1',a,(r,w,g)=>r*Math.hypot(w*w,g),null,T`@1\sqrt{@2^4+@3^2}`);
 const elica=Array.from({length:121},(_,i)=>[2*Math.cos(i*Math.PI/30),i/25+0.2*Math.sin(i*Math.PI/30)].map(v=>v.toFixed(5)).join(',')).join(' ');
 schema({linee:elica,tratteggi:'0,-0.45 0,5.4',quote:'0 0,2 0,R,1.1;2 0,2 2.4,h,0.9',etichette:'0.3,5.4,z',riferimento:0});
 s(3,T`Un punto sale a velocità angolare costante su un’elica cilindrica di raggio $R$, con salita $h$ per giro. Calcola il raggio di curvatura $\rho$.|A particle climbs a cylindrical helix of radius $R$ at constant angular speed, rising $h$ per turn. Find the radius of curvature $\rho$.|Un punto sube con velocidad angular constante por una hélice cilíndrica de radio $R$ con ascenso $h$ por vuelta. Halla el radio de curvatura $\rho$.`,
 [R,h],'0.5 1;1 2;1.5 3;2 2;3 1.5;2.5 2;2 4',rho,(R,h)=>R+(h/(2*Math.PI))**2/R,
 T`v^2=\omega^2\left(R^2+\dfrac{h^2}{4\pi^2}\right),\quad a_n=R\omega^2`,T`@1+\dfrac{@2^2}{4\pi^2\cdot @1}`,
 T`La quota cresce di $h$ ogni $2\pi$ radianti e la velocità verticale è costante. L’accelerazione è tutta normale. Dividendo $v^2$ per $a_n$ si elimina la velocità angolare. Per $h=0$ resta il raggio del cerchio.|The height increases by $h$ every $2\pi$ radians and vertical velocity is constant. Acceleration is purely normal. Dividing $v^2$ by $a_n$ eliminates angular speed. For $h=0$ we recover the circle radius.|La altura aumenta en $h$ cada $2\pi$ radianes y la velocidad vertical es constante. La aceleración es normal. Al dividir $v^2$ por $a_n$ se elimina la velocidad angular. Para $h=0$ queda el radio del círculo.`);


 parte('velocita','Composizione delle velocità|Composition of velocities|Composición de velocidades',['derivata-relativa','composizione-velocita','riferimento-traslante']);
 const rota={riferimento:0,frecce:'0,0,6,0,ξ;0,0,0,3,η',punti:'0,0;4,0',etichette:'-0.5,-0.4,Ω;4.3,0.27,P',quote:'0 0,4 0,r,1',coppie:'0 0,1,ω'};
 const rel=fr=>fr.split('|').map((e,i)=>T`Gli assi mobili sono istantaneamente paralleli e concordi con quelli fissi. |The moving axes are instantaneously aligned with the fixed axes. |Los ejes móviles están instantáneamente alineados con los fijos y tienen el mismo sentido. `.split('|')[i]+e);
 s(1,rel(T`Un treno trasla a $u$ lungo $+x$. Un passeggero cammina a $v$ lungo $+y$ rispetto al treno. Trova la rapidità assoluta.|A train translates at $u$ along $+x$. A passenger walks at $v$ along $+y$ relative to the train. Find the absolute speed.|Un tren se traslada a $u$ según $+x$. Un pasajero camina a $v$ según $+y$ respecto al tren. Halla la rapidez absoluta.`),
 [u,v],'8 1.5;12 1;15 2;6 1;4 1.5;10 2','v_a'+V,(u,v)=>Math.hypot(u,v),null,T`\sqrt{@1^2+@2^2}`);
 schema(rota);
 s(2,rel(T`L’origine $\Omega$ sale a velocità $u$ e il sistema ruota con $\omega\hat k$. Il punto $P$ è fisso a distanza $r$ lungo $+\xi$. Trova $v_{ay}$.|The origin $\Omega$ rises at speed $u$ and the frame rotates with $\omega\hat k$. Point $P$ is fixed at distance $r$ along $+\xi$. Find $v_{ay}$.|El origen $\Omega$ sube con rapidez $u$ y el sistema gira con $\omega\hat k$. El punto $P$ está fijo a distancia $r$ según $+\xi$. Halla $v_{ay}$.`),
 [u,w,r],'1 2 3;3 4 1;2 0.5 4;4 1.5 2;5 1 1;3 2 1.5;2 3 2','v_{ay}'+V,(u,w,r)=>u+w*r,
 T`\vec v_a=\vec v_\Omega+\omega\hat k\wedge(P-\Omega)`,T`@1+@2\cdot @3`,
 T`Il punto è solidale al riferimento, quindi la velocità relativa è nulla. La rotazione spinge verso l’alto e i due termini si sommano. Quando $r=0$ resta la sola velocità dell’origine.|The point is attached to the frame, so its relative velocity vanishes. Rotation contributes upward and both terms add. At $r=0$ only the origin velocity remains.|El punto es solidario al sistema y su velocidad relativa es nula. La rotación contribuye hacia arriba y ambos términos se suman. Para $r=0$ solo queda la velocidad del origen.`);
 s(2,rel(T`Un vettore velocità $\vec W$ ha componente mobile $W_\eta=v$ e derivata relativa con componente $\dot W_\xi=a$. La terna ruota con $\omega\hat k$. Calcola la componente $x$ della derivata assoluta.|A velocity vector $\vec W$ has moving component $W_\eta=v$ and relative derivative component $\dot W_\xi=a$. The frame rotates with $\omega\hat k$. Find the $x$ component of the absolute derivative.|Un vector velocidad $\vec W$ tiene componente móvil $W_\eta=v$ y derivada relativa de componente $\dot W_\xi=a$. La terna gira con $\omega\hat k$. Halla la componente $x$ de la derivada absoluta.`),
 [v,a,w],'2 3 1;4 1 2;3 6 2;5 -1 0.5;2 -3 -1;3 2 -2',T`\dot W_x`+K,(v,a,w)=>a-w*v,null,T`@2-@3\cdot @1`);
 const ret={...rota,punti:'0,0;4,2',etichette:'-0.5,-0.4,Ω;4.3,2.25,P',tratteggi:'0,2 4,2 4,0',quote:'0 0,4 0,d,1;4 0,4 2,h,1.1'};
 schema(ret);
 s(3,rel(T`La terna ruota con $\omega\hat k$ e trasla con velocità dell’origine $u\hat{\imath}$. In $P-\Omega=(d,h,0)$ un cursore scorre con velocità relativa $v\hat{\imath}$. Trova il modulo della velocità assoluta.|The frame rotates with $\omega\hat k$ and its origin has velocity $u\hat{\imath}$. At $P-\Omega=(d,h,0)$ a slider has relative velocity $v\hat{\imath}$. Find its absolute speed.|La terna gira con $\omega\hat k$ y su origen tiene velocidad $u\hat{\imath}$. En $P-\Omega=(d,h,0)$ un cursor tiene velocidad relativa $v\hat{\imath}$. Halla la rapidez absoluta.`),
 [w,u,'d:m',h,v],'1 3 2 1 2;2 1 3 2 3;0.5 2 4 2 -1;2 4 1 1 -3;1.5 1 2 3 2;3 2 1 2 1;2 3 2 1 2','v_a'+V,(w,u,d,h,v)=>Math.hypot(u+v-w*h,w*d),
 T`\begin{cases}v_{ax}=u+v-\omega h\\v_{ay}=\omega d\end{cases}`,T`\sqrt{(@2+@5-@1\cdot @4)^2+(@1\cdot @3)^2}`,
 T`La rotazione contribuisce con $(-\omega h,\omega d,0)$. Aggiungiamo traslazione e moto relativo lungo la prima direzione. La norma delle componenti $3\,\mathrm{m/s}$ e $4\,\mathrm{m/s}$ verifica il triangolo rettangolo di lati $3,4,5$.|Rotation contributes $(-\omega h,\omega d,0)$. Add translation and relative motion along the first direction. The norm of the components $3\,\mathrm{m/s}$ and $4\,\mathrm{m/s}$ agrees with the right triangle of sides $3,4,5$.|La rotación aporta $(-\omega h,\omega d,0)$. Sumamos traslación y movimiento relativo según la primera dirección. La norma de las componentes $3\,\mathrm{m/s}$ y $4\,\mathrm{m/s}$ concuerda con el triángulo rectángulo de lados $3,4,5$.`);

 parte('accelerazioni','Trascinamento e Coriolis|Transport and Coriolis accelerations|Arrastre y Coriolis',['composizione-accelerazioni','annullamento-coriolis']);
 const mobile=fr=>fr.split('|').map((e,i)=>T`Nel piano $Oxy$ una guida ruota attorno all’origine fissa con velocità angolare $\omega\hat k$. All’istante considerato la guida coincide con l’asse $x$. |In $Oxy$ a guide rotates about the fixed origin with angular velocity $\omega\hat k$. At the instant considered the guide lies along the $x$ axis. |En el plano $Oxy$ una guía gira alrededor del origen fijo con velocidad angular $\omega\hat k$. En el instante considerado la guía coincide con el eje $x$. `.split('|')[i]+e);
 const guida={...rota,frecce:'0,0,6,0,x;0,0,0,3,y',etichette:'-0.5,-0.4,O;4.28,-0.27,P',forze:'4 0,1.65,0,u'};
 schema({...guida,quote:''});
 s(1,mobile(T`Un cursore ha velocità relativa $u\hat{\imath}$. Calcola $a_{cy}$ di Coriolis.|A slider has relative velocity $u\hat{\imath}$. Find the Coriolis component $a_{cy}$.|Un cursor tiene velocidad relativa $u\hat{\imath}$. Halla la componente de Coriolis $a_{cy}$.`),
 [w,u],'2 1;3 2;0.5 4;1.5 3;4 2.5;5 1;2 3','a_{cy}'+K,(w,u)=>2*w*u,
 T`\vec a_c=2\vec\omega\wedge\vec v_r`,T`2\cdot @1\cdot @2`,
 T`L’asse di rotazione esce dal piano. Il prodotto $\hat k\wedge\hat{\imath}=\hat{\jmath}$ fissa il segno positivo. Se il cursore si ferma rispetto alla guida, questo contributo si annulla anche a guida rotante.|The rotation axis points out of the plane. The cross product $\hat k\wedge\hat{\imath}=\hat{\jmath}$ sets the positive sign. When the slider stops relative to the guide this contribution vanishes even if the guide rotates.|El eje de giro sale del plano. El producto $\hat k\wedge\hat{\imath}=\hat{\jmath}$ fija el signo positivo. Si el cursor se detiene respecto a la guía, este término se anula aunque la guía siga girando.`);
 schema({...guida,forze:''});
 s(2,mobile(T`Il cursore è in $(r,0)$ e ha accelerazione relativa $a\hat{\imath}$. Trova $a_{ax}$.|A slider at $(r,0)$ has relative acceleration $a\hat{\imath}$. Find $a_{ax}$.|El cursor está en $(r,0)$ y tiene aceleración relativa $a\hat{\imath}$. Halla $a_{ax}$.`),
 [r,w,a],'2 3 4;1 2 4;4 1 5;2.5 1.5 3;3 2 -4;2 0.5 -2','a_{ax}'+K,(r,w,a)=>a-r*w*w,null,T`@3-@1\cdot @2^2`);
 schema(guida);
 s(2,mobile(T`In $(r,0)$ il cursore scorre a $u\hat{\imath}$ rispetto alla guida. Data $\dot\omega=\alpha$, trova $a_{ay}$.|At $(r,0)$ a slider moves at $u\hat{\imath}$ relative to the guide. Given $\dot\omega=\alpha$, find $a_{ay}$.|En $(r,0)$ el cursor se mueve a $u\hat{\imath}$ respecto a la guía. Dada $\dot\omega=\alpha$, halla $a_{ay}$.`),
 [r,u,w,g],'2 1 3 2;3 2 1 -2;1 2 2 -8;4 3 1 1;2 0.5 3 1;3 1 2 -1','a_{ay}'+K,(r,u,w,g)=>r*g+2*w*u,null,T`@1\cdot @4+2\cdot @3\cdot @2`);
 schema(guida);
 s(3,mobile(T`In $(r,0)$ un cursore ha velocità relativa costante $u$ nel verso positivo della guida. Quale $\alpha=\dot\omega$ rende l’accelerazione assoluta parallela alla guida?|At $(r,0)$ a slider has constant relative speed $u$ along the positive guide direction. Which $\alpha=\dot\omega$ makes the absolute acceleration parallel to the guide?|En $(r,0)$ el cursor tiene rapidez relativa constante $u$ en el sentido positivo de la guía. ¿Qué $\alpha=\dot\omega$ hace paralela a la guía la aceleración absoluta?`),
 [r,u,w],'2 2 1;3 1 2;4 2 3;1.5 3 1;2.5 0.5 2;2 1.5 3;3 2 3',g,(r,u,w)=>-2*w*u/r,
 T`a_{ay}=r\alpha+2\omega u=0`,T`-\dfrac{2\cdot @3\cdot @2}{@1}`,
 T`Il termine di Eulero deve compensare Coriolis perché l’accelerazione relativa è nulla. Serve una decelerazione angolare. Per controllo, i due termini trasversali sono $-12\,\mathrm{m/s^2}$ e $12\,\mathrm{m/s^2}$, mentre quello centripeto rimane.|The Euler term must cancel Coriolis because relative acceleration vanishes. This requires angular deceleration. The transverse terms are $-12\,\mathrm{m/s^2}$ and $12\,\mathrm{m/s^2}$, while centripetal acceleration remains.|El término de Euler debe compensar el de Coriolis porque la aceleración relativa es nula. Hace falta una desaceleración angular. Las componentes transversales son $-12\,\mathrm{m/s^2}$ y $12\,\mathrm{m/s^2}$, mientras que la centrípeta permanece.`);
}
