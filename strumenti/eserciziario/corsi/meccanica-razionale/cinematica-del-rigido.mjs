import {problemi} from '../../problemi-meccanica.mjs';

export default function(banca){
 const {parte,schema}=banca,{serie:s,col}=problemi(banca),T=String.raw;
 const abbina=(p,t)=>p.split('|').map((x,i)=>x+' '+t.split('|')[i]);
 const d=(n,v)=>[n,col(v)],sin=t=>Math.sin(t*Math.PI/180),cos=t=>Math.cos(t*Math.PI/180);
 const a=d('a:m','1.2 2 0.6 1.6 2.4 0.8 1.5'),b=d('b:m','0.9 1.5 0.8 1.2 1.8 0.6 2');
 const R=d('R:m','0.25 0.6 0.45 0.4 0.32 0.5 0.3'),l=d(T`\ell:m`,'1.2 2.4 0.8 1.6 0.6 2 1.5');
 const th=d(T`\vartheta:°`,'30 45 60 15 75 40 35'),ph=d(T`\varphi:°`,'60 20 30 45 35 75 50');
 const w=d(T`\omega:rad/s`,'3 -2 5 -4 1.5 -2.5 2'),al=d(T`\alpha:rad/s^2`,'2 5 -1 4 -3 1.5 -2');
 const x=d('x:m','1.5 -2 1.2 0.7 -0.5 -1.6 2'),y=d('y:m','1.2 0.6 -1.5 -0.4 1.6 -2 1');
 const u=d('u:m/s','2 3 -1.5 5 -4 -2.5 1'),v=d('v:m/s','3 -2 1.2 4 2.5 -4 3.5');
 const disco={cerchi:'3,1.4,1.4',linee:'0,0 6,0',punti:'3,1.4,G,baricentro;3,0,C,centro',quote:'3 0,3 1.4,R,1.9'};
 const guida={nodi:'A,4,0;B,0,3',aste:'A-B',linee:'-0.7,0 5,0;0,-0.5 0,4',vincoli:'A,carrello;B,carrello,180',quote:'0 0,A,a,1;0 0,B,b,-1.2'};
 const asta={nodi:'A,0,0;B,4,3',aste:'A-B',quote:'A,4 0,a,0.8;4 0,B,b,0.8'};


 const piano=t=>abbina(T`Un corpo rigido si muove nel piano $Oxy$. La velocità angolare $\omega$ è positiva in senso antiorario.|A rigid body moves in the $Oxy$ plane. Angular velocity $\omega$ is positive counterclockwise.|Un cuerpo rígido se mueve en el plano $Oxy$. La velocidad angular $\omega$ es positiva en sentido antihorario.`,t);
 const relativo={...asta,quote:'A,4 0,x,0.8;4 0,B,y,0.8'};
 const posizione=t=>piano(abbina(T`Le quote sono orientate. Nell’istante dato $B-A=(x,y)$.|Dimensions are signed. At the given instant $B-A=(x,y)$.|Las cotas tienen signo. En el instante dado $B-A=(x,y)$.`,t).join('|'));
 parte('velocita','Velocità ed equiproiettività|Velocity and equal projections|Velocidades e igualdad de proyecciones',['formula-fondamentale','equiproiettivita','rigidita-differenziale']);
 schema(relativo);
 s(1,posizione('Dato $v_{Ax}=u$, ricava $v_{Bx}$.|Given $v_{Ax}=u$, find $v_{Bx}$.|Dado $v_{Ax}=u$, halla $v_{Bx}$.'),[u,w,x,y],'v_{Bx}:m/s',(u,w,x,y)=>u-w*y,
 T`\vec v_B-\vec v_A=\omega\hat k\wedge(B-A)=\omega(-y,x)`,T`\left(@1-@2\cdot @4\right)`,
 T`Il prodotto vettoriale ruota il segmento di un quarto di giro e lo moltiplica per la velocità angolare. Sull’asse orizzontale il contributo è opposto al moto di $A$ e prevale, quindi $B$ si muove verso sinistra. Per rotazione nulla le due velocità coincidono.|The cross product turns the segment a quarter turn and scales it by angular velocity. Its horizontal contribution opposes the motion of $A$ and dominates, so $B$ moves left. At zero angular velocity both velocities agree.|El producto vectorial gira el segmento un cuarto de vuelta y lo multiplica por la velocidad angular. La contribución horizontal se opone al movimiento de $A$ y predomina, así que $B$ se mueve a la izquierda. Con giro nulo las velocidades coinciden.`);
 s(2,posizione(T`La velocità di $A$ è $(u,v)$. Trova il modulo della velocità di $B$.|The velocity of $A$ is $(u,v)$. Find the speed of $B$.|La velocidad de $A$ es $(u,v)$. Calcula la rapidez de $B$.`),[x,y,u,v,w],'v_B:m/s',(x,y,u,v,w)=>Math.hypot(u-w*y,v+w*x),null,T`\sqrt{(@3-@5\cdot @2)^2+(@4+@5\cdot @1)^2}`);
 const t=d('v_{By}:m/s','4 -3 5 -2 6 3.5 -4');
 s(2,posizione(T`Dati $v_{Ay}=v$ e $v_{By}$ calcola la velocità angolare.|Given $v_{Ay}=v$ and $v_{By}$ find the angular velocity.|Dados $v_{Ay}=v$ y $v_{By}$ halla la velocidad angular.`),[x,y,v,t],T`\omega:rad/s`,(x,y,v,t)=>(t-v)/x,null,T`\dfrac{@4-@3}{@1}`);
 schema(asta);
 s(3,piano(T`Per l’asta $B-A=(a,b)$. Dati $\vec v_A=(u,v)$ e $v_{By}$ trova $v_{Bx}$ senza calcolare la rotazione.|For the rod $B-A=(a,b)$. Given $\vec v_A=(u,v)$ and $v_{By}$ find $v_{Bx}$ without computing the rotation.|Para la barra $B-A=(a,b)$. Dados $\vec v_A=(u,v)$ y $v_{By}$ halla $v_{Bx}$ sin calcular el giro.`),
 [a,b,u,v,t],'v_{Bx}:m/s',(a,b,u,v,t)=>u+b*(v-t)/a,
 T`(\vec v_B-\vec v_A)\cdot(B-A)=a(v_{Bx}-u)+b(v_{By}-v)=0`,T`\left(@3+\dfrac{@2(@4-@5)}{@1}\right)`,
 T`La distanza fra gli estremi è costante. Derivandone il quadrato troviamo che la velocità relativa è ortogonale all’asta. Come controllo, i due contributi al prodotto scalare valgono $15$ e $-15$ in unità SI.|The endpoint distance is constant. Differentiating its square makes the relative velocity perpendicular to the rod. As a check the two dot product terms are $15$ and $-15$ in SI units.|La distancia entre extremos es constante. Al derivar su cuadrado vemos que la velocidad relativa es perpendicular a la barra. Como comprobación, los términos del producto escalar valen $15$ y $-15$ en unidades del SI.`);

 parte('accelerazioni','Accelerazioni dei punti solidali|Accelerations of body-fixed points|Aceleraciones de puntos solidarios',['campo-accelerazioni','accelerazioni-nel-piano']);
 const ax=d('a_{Ax}:m/s^2','3 -2 4 5 1 -3 4.5'),ay=d('a_{Ay}:m/s^2','2 3 -5 -1 4 1 5');
 s(1,piano(T`Un punto $B$ dista $\ell$ dal perno fisso. Trova il modulo dell’accelerazione normale di $B$.|A point $B$ is at distance $\ell$ from the fixed pivot. Find the normal acceleration magnitude at $B$.|Un punto $B$ dista $\ell$ del pivote fijo. Halla el módulo de la aceleración normal de $B$.`),[l,w],'a_n:m/s^2',(l,w)=>l*w*w,null,T`@1\cdot @2^2`);
 schema(relativo);
 s(2,posizione(T`Nota l’accelerazione angolare $\alpha$, trova $a_{Bx}$.|Given angular acceleration $\alpha$, find $a_{Bx}$.|Conocida la aceleración angular $\alpha$, halla $a_{Bx}$.`),
 [ax,x,y,w,al],'a_{Bx}:m/s^2',(A,x,y,w,t)=>A-y*t-x*w*w,
 T`\vec a_B-\vec a_A=\alpha(-y,x)-\omega^2(x,y)`,T`\left(@1-@5\cdot @3-@4^2\cdot @2\right)`,
 T`La derivata della velocità angolare genera la componente tangenziale. La rotazione del segmento dà il termine centripeto, sempre diretto verso il polo relativo. Qui prevale il contributo orizzontale verso sinistra. In traslazione pura resta solo l’accelerazione di $A$.|The derivative of angular velocity produces the tangential component. Rotation of the segment adds a centripetal term directed toward the reference point. Here the leftward term dominates. In pure translation only the acceleration of $A$ remains.|La derivada de la velocidad angular produce la componente tangencial. El giro del segmento aporta un término centrípeto dirigido hacia el polo relativo. Aquí domina la contribución hacia la izquierda. En traslación pura queda solo la aceleración de $A$.`);
 s(2,posizione(T`Dalle accelerazioni verticali di $A$ e $B$ ricava l’accelerazione angolare.|Use the vertical accelerations of $A$ and $B$ to find angular acceleration.|De las aceleraciones verticales de $A$ y $B$ deduce la aceleración angular.`),
 [x,y,ay,d('a_{By}:m/s^2','-4 5 3 -2 -1 7 8'),w],T`\alpha:rad/s^2`,(x,y,A,B,w)=>(B-A+y*w*w)/x,null,T`\dfrac{@4-@3+@2\cdot @5^2}{@1}`);
 schema(asta);
 s(3,piano(T`Per l’asta $B-A=(a,b)$. Nota la differenza di accelerazione $\vec a_B-\vec a_A=(f,j)$, trova l’accelerazione angolare.|For the rod $B-A=(a,b)$. Given the acceleration difference $\vec a_B-\vec a_A=(f,j)$, find the angular acceleration.|Para la barra $B-A=(a,b)$. Dada la diferencia de aceleración $\vec a_B-\vec a_A=(f,j)$, calcula la aceleración angular.`),
 [a,b,d('f:m/s^2','-4 -1 -3 1 -5 -4 -6'),d('j:m/s^2','2 -4 -2 -8 3 -1 -3')],T`\alpha:rad/s^2`,(a,b,f,j)=>(a*j-b*f)/(a*a+b*b),
 T`(-b,a)\cdot(f,j)=\alpha(a^2+b^2)`,T`\dfrac{@1\cdot @4-@2\cdot @3}{@1^2+@2^2}`,
 T`Proiettiamo sulla normale all’asta per eliminare l’accelerazione centripeta. Il risultato è antiorario. La proiezione lungo l’asta è negativa, come richiede il termine $-\omega^2(B-A)$.|Project onto the normal to the rod to eliminate centripetal acceleration. The result is counterclockwise. The projection along the rod is negative, as required by $-\omega^2(B-A)$.|Proyectamos sobre la normal a la barra para eliminar la aceleración centrípeta. El resultado es antihorario. La proyección a lo largo de la barra es negativa, como exige $-\omega^2(B-A)$.`);

 parte('centro','Centro istantaneo e guide ortogonali|Instantaneous center and perpendicular guides|Centro instantáneo y guías perpendiculares',['centro-di-istantanea-rotazione','costruzione-del-centro','esempio-guide-ortogonali','base-e-rulletta']);
 s(1,piano(T`Il punto $A$ ha velocità $(u,v)$. Trova la differenza di quota $y_C-y_A$ del centro istantaneo.|Point $A$ has velocity $(u,v)$. Find the height difference $y_C-y_A$ of the instantaneous center.|El punto $A$ tiene velocidad $(u,v)$. Halla la diferencia de altura $y_C-y_A$ del centro instantáneo.`),
 [w,u,v],'y_C-y_A:m',(w,u,v)=>u/w,null,T`\dfrac{@2}{@1}`);
 s(2,piano(T`Con velocità $(u,v)$ in $A$ e ascisse assegnate di $A,C$ trova la velocità angolare. $C$ è il centro istantaneo.|Given velocity $(u,v)$ at $A$ and the abscissas of $A,C$ find the angular velocity. $C$ is the instantaneous center.|Con velocidad $(u,v)$ en $A$ y abscisas dadas de $A,C$ halla la velocidad angular. $C$ es el centro instantáneo.`),
 [u,v,d('x_A:m','3 1 -2 0 2 4 5'),d('x_C:m','1 4 0 2 -1 1 3')],T`\omega:rad/s`,(u,v,x,c)=>v/(x-c),null,T`\dfrac{@2}{@3-@4}`);
 const bin=t=>piano(abbina(T`Gli estremi di un’asta scorrono su due guide fisse, con $A=(a,0)$ e $B=(0,b)$.|A rod slides between fixed guides with ends at $A=(a,0)$ and $B=(0,b)$.|Una barra se desliza sobre guías fijas con extremos en $A=(a,0)$ y $B=(0,b)$.`,t).join('|'));
 schema(guida);
 s(2,bin('Da $v_{Ax}=u$ ricava $v_{By}$.|From $v_{Ax}=u$ obtain $v_{By}$.|De $v_{Ax}=u$ deduce $v_{By}$.'),
 [u,a,b],'v_{By}:m/s',(u,a,b)=>-u*a/b,
 T`C=(a,b),\quad u=\omega b,\quad v_{By}=-\omega a`,T`-\dfrac{@1\cdot @2}{@3}`,
 T`Le normali alle guide condotte dagli estremi si incontrano nel centro. La rotazione che spinge $A$ a destra porta $B$ in basso. Derivando $a^2+b^2=\ell^2$ si ritrova $au+bv_{By}=0$.|The normals to the guides at the endpoints meet at the center. Rotation carrying $A$ rightward moves $B$ down. Differentiating $a^2+b^2=\ell^2$ recovers $au+bv_{By}=0$.|Las normales a las guías en los extremos se cortan en el centro. El giro que desplaza $A$ a la derecha lleva $B$ hacia abajo. Al derivar $a^2+b^2=\ell^2$ se recupera $au+bv_{By}=0$.`);
 schema(guida);
 s(3,bin(T`Calcola la rapidità del punto geometrico $C$ che descrive la base, data $v_{Ax}=u$.|Find the speed of the geometric point $C$ tracing the fixed centrode, given $v_{Ax}=u$.|Calcula la rapidez del punto geométrico $C$ que recorre la polar fija, dada $v_{Ax}=u$.`),
 [a,b,d('u:m/s','1 2 -2 4 -3 1.5 -4')],T`\lVert\dot C\rVert:m/s`,(a,b,u)=>Math.abs(u)*Math.hypot(a,b)/b,
 T`C=(a,b),\quad\dot a=u,\quad\dot b=-\dfrac{a}{b}u`,T`\dfrac{\lvert @3\rvert\sqrt{@1^2+@2^2}}{@2}`,
 T`Le coordinate del centro soddisfano la stessa relazione di lunghezza degli estremi. Derivandole si ottiene la tangente alla base circolare. La sua velocità geometrica vale qui $5\,\mathrm{m/s}$, mentre il punto materiale che passa per $C$ ha velocità nulla.|The center coordinates obey the endpoint length constraint. Their derivative is tangent to the circular fixed centrode. Its geometric speed here is $5\,\mathrm{m/s}$, while the material point passing through $C$ has zero velocity.|Las coordenadas del centro cumplen la restricción de longitud de los extremos. Su derivada es tangente a la polar fija circular. La rapidez geométrica vale aquí $5\,\mathrm{m/s}$, mientras el punto material que pasa por $C$ tiene velocidad nula.`);

 parte('rotolamento','Rotolamento puro e nastri mobili|Pure rolling and moving belts|Rodadura pura y cintas móviles',['rotolamento-senza-strisciamento','disco-su-guida-rettilinea','sistemi-collegati']);
 const rot=t=>abbina('Un disco rigido rotola senza strisciare su una pista orizzontale. Verso destra e in senso antiorario i segni sono positivi.|A rigid disk rolls without slipping on a horizontal track. Rightward and counterclockwise are positive.|Un disco rígido rueda sin deslizar sobre una pista horizontal. Son positivos los sentidos hacia la derecha y antihorario.',t);
 schema(disco);
 s(1,rot('Con pista fissa trova la velocità orizzontale del centro $G$.|On a fixed track find the horizontal velocity of the center $G$.|Con pista fija halla la velocidad horizontal del centro $G$.'),
 [R,w],'v_{Gx}:m/s',(r,w)=>-w*r,T`v_{Cx}=v_{Gx}+R\omega=0`,T`-@1\cdot @2`,
 T`Nel contatto il contributo di rotazione deve opporsi alla traslazione. Una rotazione antioraria sposta il centro a sinistra. Come controllo, il punto più alto ha velocità doppia di quella del centro.|At contact the rotational contribution must oppose translation. Counterclockwise rotation carries the center leftward. As a check the highest point moves twice as fast as the center.|En el contacto la contribución del giro se opone a la traslación. Un giro antihorario lleva el centro a la izquierda. Como comprobación, el punto más alto se mueve al doble de la rapidez del centro.`);
 schema(disco);
 s(2,rot(T`La pista è fissa. Da $v_{Gx}=u$ trova la componente verticale dell’accelerazione del punto materiale del disco a contatto.|The track is fixed. From $v_{Gx}=u$ find the vertical acceleration of the material point of the disk at contact.|La pista es fija. De $v_{Gx}=u$ deduce la aceleración vertical del punto material del disco en contacto.`),
 [u,R],'a_{Cy}:m/s^2',(u,r)=>u*u/r,null,T`\dfrac{@1^2}{@2}`);
 const nastro={...disco,frecce:'1,-0.6,3,-0.6,U',punti:disco.punti+';3,2.8,S,pieno'};
 const U=d('U:m/s','1.5 2 1 2.4 3 1.8 1.2');
 schema(nastro);
 s(2,rot('La pista trasla a destra a velocità $U$. Dato $v_{Gx}=u$ trova la velocità del punto più alto $S$ lungo la pista.|The track moves rightward at speed $U$. Given $v_{Gx}=u$ find the along-track velocity of the highest point $S$.|La pista se desplaza a la derecha con rapidez $U$. Dada $v_{Gx}=u$ calcula la velocidad del punto superior $S$ a lo largo de la pista.'),
 [R,U,u],'v_{Sx}:m/s',(r,U,u)=>2*u-U,null,T`2\cdot @3-@2`);
 schema(nastro);
 s(3,rot('La pista scorre a destra con velocità $U$. Dato $v_{Sx}=v$ nel punto più alto, ricava la velocità angolare.|The track moves rightward at speed $U$. Given $v_{Sx}=v$ at the top, find the angular velocity.|La pista avanza a la derecha con rapidez $U$. Dada $v_{Sx}=v$ en el punto superior, halla la velocidad angular.'),
 [v,R,U],T`\omega:rad/s`,(v,r,u)=>(u-v)/(2*r),
 T`\begin{cases}U=v_{Gx}+R\omega\\v=v_{Gx}-R\omega\end{cases}`,
 T`\dfrac{@3-@1}{2\cdot @2}`,
 T`Il punto in basso segue la pista. Sottraendo le due velocità scompare la traslazione del centro. Qui il punto alto è più veloce verso destra, quindi il disco gira in senso orario. Velocità uguali darebbero una traslazione pura.|The lowest point follows the track. Subtracting the velocities eliminates translation of the center. Here the top moves faster to the right, so the disk rotates clockwise. Equal velocities would yield pure translation.|El punto inferior sigue a la pista. Al restar las velocidades se elimina la traslación del centro. Aquí el punto superior avanza más rápido a la derecha y el disco gira en sentido horario. Velocidades iguales darían traslación pura.`);

 parte('mozzi','Invariante e asse di Mozzi|Invariant and instantaneous screw axis|Invariante y eje de Mozzi',['invariante-cinematico','teorema-di-mozzi','atti-di-moto-notevoli']);
 const moz=t=>abbina(T`In un atto di moto rigido spaziale $\vec\omega=(r,s,0)$ e $\vec v_A=(u,v,w)$ in una terna ortonormale destra.|In spatial rigid motion $\vec\omega=(r,s,0)$ and $\vec v_A=(u,v,w)$ in a right-handed orthonormal frame.|En un movimiento rígido espacial $\vec\omega=(r,s,0)$ y $\vec v_A=(u,v,w)$ en una terna ortonormal directa.`,t);
 const r=d('r:rad/s','2 3 -2 1 4 -1 3'),s1=d('s:rad/s','1 -4 3 -2 3 2 4'),z=d('w:m/s','2 1 -4 3 -1.5 5 2');
 const asse={linee:'0,0 6,0',tratteggi:'2,0 2,2.4',punti:'2,2.4,A;2,0,P*,centro',frecce:'3,0,5,0,ω',riferimento:0};
 schema(asse);
 s(1,moz('Calcola l’invariante cinematico.|Find the kinematic invariant.|Halla el invariante cinemático.'),
 [r,s1,u,v,z],'I:m/s^2',(r,s,u,v,w)=>r*u+s*v,
 T`I=\vec\omega\cdot\vec v_A`,T`\left(@1\cdot @3+@2\cdot @4\right)`,
 T`La velocità lungo $z$ è ortogonale all’asse angolare e non contribuisce. Cambiando polo si aggiunge una velocità ortogonale a $\vec\omega$, quindi il prodotto resta invariato.|The velocity along $z$ is perpendicular to the angular velocity and drops out. Changing the reference point adds a velocity perpendicular to $\vec\omega$, leaving the product unchanged.|La velocidad según $z$ es perpendicular a la velocidad angular y no contribuye. Cambiar de polo añade una velocidad perpendicular a $\vec\omega$, por lo que el producto permanece invariante.`);
 const v2=d('v:m/s','1 -4 2 -3 1.5 2 3');
 s(2,moz('Trova il passo con segno, cioè l’avanzamento per radiante.|Find the signed pitch, the advance per radian.|Halla el paso con signo, el avance por radián.'),
 [u,v2,z,r,s1],'p:m',(u,v,w,r,s)=>(r*u+s*v)/(r*r+s*s),null,T`\dfrac{@4\cdot @1+@5\cdot @2}{@4^2+@5^2}`);
 s(2,moz('Calcola la velocità minima in modulo dei punti dello spazio solidale.|Find the minimum speed among points of the body-fixed space.|Calcula la rapidez mínima de los puntos del espacio solidario.'),
 [s1,r,u,d('v:m/s','-2 2 5 -1 0.5 3 4'),z],T`v_{\min}:m/s`,(s,r,u,v,w)=>Math.abs(r*u+s*v)/Math.hypot(s,r),null,T`\dfrac{\lvert @2\cdot @3+@1\cdot @4\rvert}{\sqrt{@1^2+@2^2}}`);
 schema(asse);
 s(3,moz(T`Il punto $P^*$ dell’asse di Mozzi è il più vicino ad $A$. Trova $z_{P^*}-z_A$.|On the instantaneous screw axis $P^*$ is closest to $A$. Find $z_{P^*}-z_A$.|En el eje de Mozzi el punto $P^*$ es el más próximo a $A$. Halla $z_{P^*}-z_A$.`),
 [r,s1,d('u:m/s','3 1 0.5 6 -1 2 4'),v,z],T`z_{P^*}-z_A:m`,(r,s,u,v,w)=>(r*v-s*u)/(r*r+s*s),
 T`P^*-A=\dfrac{\vec\omega\wedge\vec v_A}{\lVert\vec\omega\rVert^2}`,T`\dfrac{@1\cdot @4-@2\cdot @3}{@1^2+@2^2}`,
 T`Il prodotto vettoriale dà uno spostamento normale all’asse. La sua terza componente dipende dalle prime due componenti delle velocità. Invertendo l’ordine dei fattori si sbaglierebbe il segno. Per velocità parallele lo spostamento è nullo.|The cross product gives a displacement normal to the axis. Its third component uses the first two components of both velocities. Reversing the factors would reverse the sign. For parallel velocities the displacement vanishes.|El producto vectorial da un desplazamiento normal al eje. Su tercera componente depende de las dos primeras componentes de ambas velocidades. Invertir el orden de los factores cambiaría el signo. Con velocidades paralelas el desplazamiento se anula.`);

 parte('eulero','Formule di Poisson e angoli di Eulero|Poisson’s formulas and Euler angles|Fórmulas de Poisson y ángulos de Euler',['formule-di-poisson','omega-con-gli-angoli-di-eulero','precessioni']);
 const eul=t=>abbina(T`Per un rigido con punto fisso usa gli angoli di Eulero $\psi,\vartheta,\varphi$ di precessione, nutazione e rotazione propria.|For a rigid body with a fixed point use Euler angles $\psi,\vartheta,\varphi$ for precession, nutation and spin.|Para un rígido con punto fijo usa los ángulos de Euler $\psi,\vartheta,\varphi$ de precesión, nutación y giro propio.`,t);
 const pr=d(T`\dot{\psi}:rad/s`,'1.2 -1 2 3 0.5 -2 4'),nu=d(T`\dot{\vartheta}:rad/s`,'2 1 0.5 -1 1.5 -3 2'),sp=d(T`\dot{\varphi}:rad/s`,'3 4 -2 5 -1 2.5 1');
 s(1,T`Il versore solidale $\hat e_1$ coincide ora con $\hat\imath$ e $\vec\omega=(r,s,0)$. Trova la componente lungo $z$ della sua derivata nel riferimento fisso.|The body-fixed unit vector $\hat e_1$ now coincides with $\hat\imath$ and $\vec\omega=(r,s,0)$. Find the component along $z$ of its derivative in the fixed frame.|El versor solidario $\hat e_1$ coincide ahora con $\hat\imath$ y $\vec\omega=(r,s,0)$. Halla la componente en $z$ de su derivada en el sistema fijo.`,
 [r,s1],T`(\dot{\hat e}_1)_z:s^{-1}`,(r,s)=>-s,null,T`-@2`);
 const assi={frecce:'0,0,0,3,z;0,0,2.1,2.1,ζ;0,0,2.3,-1.2,N',punti:'0,0,Ω',etichette:'0.5,1.3,ϑ',riferimento:0};
 schema(assi);
 s(2,eul(T`In precessione regolare calcola $\omega_\zeta$ lungo l’asse solidale di rotazione propria.|In regular precession find $\omega_\zeta$ along the body-fixed spin axis.|En precesión regular calcula $\omega_\zeta$ sobre el eje solidario de giro propio.`),
 [pr,th,sp],T`\omega_\zeta:rad/s`,(p,t,s)=>s+p*cos(t),
 T`\vec\omega=\dot\psi\,\hat k+\dot\varphi\,\hat e_3,\quad\hat k\cdot\hat e_3=\cos\vartheta`,T`\left(@3+@1\cos @2\right)`,
 T`La nutazione resta costante. Proiettiamo la precessione sull’asse solidale e sommiamo la rotazione propria. Con assi perpendicolari il contributo della precessione sparisce.|Nutation stays constant. Project the precession onto the body axis and add the spin. Perpendicular axes would remove the precession contribution.|La nutación permanece constante. Proyectamos la precesión sobre el eje solidario y sumamos el giro propio. Con ejes perpendiculares la precesión dejaría de contribuir.`);
 s(2,eul(T`Trova la componente $\omega_\xi$ sul primo asse solidale.|Find the component $\omega_\xi$ on the first body axis.|Calcula la componente $\omega_\xi$ sobre el primer eje solidario.`),
 [pr,nu,th,ph],T`\omega_\xi:rad/s`,(p,n,t,f)=>p*sin(t)*sin(f)+n*cos(f),null,T`@1\sin @3\sin @4+@2\cos @4`);
 schema(assi);
 s(3,eul('Calcola il modulo della velocità angolare con nutazione variabile.|Find the angular speed with variable nutation.|Halla el módulo de la velocidad angular con nutación variable.'),
 [pr,nu,sp,th],T`\lVert\vec\omega\rVert:rad/s`,(p,n,s,t)=>Math.sqrt(p*p+n*n+s*s+2*p*s*cos(t)),
 T`\vec\omega=\dot\psi\,\hat k+\dot\vartheta\,\hat N+\dot\varphi\,\hat e_3`,T`\sqrt{@1^2+@2^2+@3^2+2\cdot @1\cdot @3\cos @4}`,
 T`L’asse dei nodi è normale agli altri due. Nel quadrato del modulo resta quindi un solo termine misto, dovuto a precessione e rotazione propria. Per nutazione di un angolo retto si ritrova la somma dei quadrati sotto radice.|The line of nodes is perpendicular to both other axes. Only one cross term, from precession and spin, remains in the squared norm. A right nutation angle recovers the square root of the sum of squares.|La línea de los nodos es normal a los otros dos ejes. En el cuadrado del módulo queda un único término mixto, por precesión y giro propio. Con nutación de un ángulo recto se recupera la raíz de la suma de cuadrados.`);
}
