import {problemi} from '../../problemi-meccanica.mjs';

export default function(banca){
 const {parte,schema}=banca,{serie:s,col}=problemi(banca),T=String.raw;
 const abbina=(p,t)=>p.split('|').map((x,i)=>x+' '+t.split('|')[i]);
 const d=(n,v)=>[n,col(v)],sin=t=>Math.sin(t*Math.PI/180),cos=t=>Math.cos(t*Math.PI/180);
 const a=d('a:m','1.2 2 0.6 1.6 2.4 0.8 1.5'),b=d('b:m','0.9 1.5 0.8 1.2 1.8 0.6 2');
 const R=d('R:m','0.25 0.6 0.45 0.4 0.32 0.5 0.3'),l=d(T`\ell:m`,'1.2 2.4 0.8 1.6 0.6 2 1.5');
 const th=d(T`\vartheta:°`,'30 45 60 15 75 40 35'),ph=d(T`\varphi:°`,'60 20 30 45 35 75 50');
 const w=d(T`\omega:rad/s`,'3 -2 5 -4 1.5 -2.5 2'),al=d(T`\alpha:rad/s^2`,'2 5 -1 4 -3 1.5 -2');
 const x=d('x:m','1.5 2 1.2 0.7 0.5 1.6 2'),y=d('y:m','1.2 0.6 -1.5 -0.4 1.6 -2 1');
 const u=d('u:m/s','2 3 -1.5 5 -4 -2.5 1'),v=d('v:m/s','3 -2 1.2 4 2.5 -4 3.5');
 const disco={cerchi:'3,1.4,1.4',linee:'0,0 6,0',punti:'3,1.4,G,baricentro;3,0,C,centro',quote:'3 0,3 1.4,R,1.9'};

 parte('conteggio','Coordinate indipendenti e gradi di libertà|Independent coordinates and degrees of freedom|Coordenadas independientes y grados de libertad',['gradi-di-liberta','gdl-corpo-rigido','coordinate-lagrangiane']);
 const count=t=>abbina('Assumi vincoli olonomi bilaterali lisci e indipendenti nella configurazione considerata.|Assume smooth bilateral holonomic constraints independent at the given configuration.|Supón vínculos holónomos bilaterales lisos e independientes en la configuración dada.',t);
 const N=d('N','3 5 6 8 7 9 10'),m=d('m','4 8 11 14 15 18 20');
 s(1,count(T`Nello spazio $N$ punti soddisfano $m$ equazioni scalari. Quante coordinate lagrangiane servono?|In space $N$ particles satisfy $m$ scalar equations. How many generalized coordinates are needed?|En el espacio $N$ puntos satisfacen $m$ ecuaciones escalares. ¿Cuántas coordenadas generalizadas hacen falta?`),
 [N,m],'n',(n,m)=>3*n-m,null,T`3\cdot @1-@2`);
 s(2,count(T`Nel piano $N$ punti si muovono ciascuno su una curva regolare assegnata. Si fissano inoltre $b$ distanze fra coppie di punti. Trova la dimensione dello spazio delle configurazioni.|In the plane each of $N$ particles moves on a prescribed regular curve. Another $b$ distances between pairs of particles are fixed. Find the dimension of configuration space.|En el plano cada uno de $N$ puntos se mueve sobre una curva regular dada. Además se fijan $b$ distancias entre parejas de puntos. Halla la dimensión del espacio de configuraciones.`),
 [N,d('b','2 1 4 3 2 6 5')],'n',(n,b)=>n-b,null,T`@1-@2`);
 const catena={nodi:'O,0,0;A,2,2;B,4,0.5;C,6,2.4',aste:'O-A;A-B;B-C',vincoli:'O,cerniera',cerniere:'A;B',tratteggi:'6,2.4 7,1.9'};
 schema(catena);
 s(2,count(T`La figura mostra l’inizio di una catena aperta piana di $k$ aste rigide unite da cerniere, con perno fisso in $O$. Su $p$ dei successivi nodi si impone anche una guida rettilinea ciascuno. Trova $n$.|The diagram shows the start of an open planar chain of $k$ hinged rigid rods pinned to ground at $O$. Each of $p$ further joints is also restricted to a straight guide. Find $n$.|La figura muestra el inicio de una cadena plana abierta de $k$ barras rígidas articuladas, con pivote fijo en $O$. Cada uno de $p$ nudos posteriores debe seguir además una guía recta. Halla $n$.`),
 [d('k','4 5 6 8 9 7 6'),d('p','1 2 4 3 5 1 2')],'n',(k,p)=>k-p,
 T`n=3k-2(k-1)-2-p`,T`@1-@2`,
 T`Ogni cerniera interna uguaglia due coordinate del nodo. Il perno iniziale ne fissa altre due e ogni guida ne elimina una. Senza guide resterebbe un angolo indipendente per ciascuna asta.|Each internal pin equates two joint coordinates. The first pivot fixes two more and each guide removes one. Without the guides one independent angle would remain per rod.|Cada articulación interna iguala dos coordenadas del nudo. El pivote inicial fija otras dos y cada guía elimina una. Sin guías quedaría un ángulo independiente por barra.`);
 schema({...catena,vincoli:'',tratteggi:'6,2.4 7,1.9'});
 s(3,count(T`Una catena aperta libera di $k$ aste rigide articolate nel piano ha l’inizio mostrato in figura. Aggiungendo $d$ dischi piani liberi si vuole ottenere un sistema con $n$ coordinate. Quante ulteriori condizioni scalari occorrono?|The figure shows the start of a free open planar chain of $k$ hinged rigid rods. Add $d$ free planar disks and require a system with $n$ coordinates. How many additional scalar conditions are needed?|La figura muestra el inicio de una cadena plana abierta y libre de $k$ barras rígidas articuladas. Se añaden $d$ discos planos libres y se desea un sistema con $n$ coordenadas. ¿Cuántas condiciones escalares adicionales se necesitan?`),
 [d('k','5 7 6 8 4 9 5'),d('d','2 3 1 2 3 1 2'),d('n','4 10 5 9 6 8 7')],'m',(k,d,n)=>k+2+3*d-n,
 T`n_0=3(k+d)-2(k-1),\qquad m=n_0-n`,T`@1+2+3\cdot @2-@3`,
 T`Alla catena libera servono due coordinate per il primo estremo e un angolo per asta. Ogni disco ha due coordinate del centro e un angolo. Il controllo si ottiene sottraendo dal totale le condizioni richieste e ritrovando $n$.|The free chain needs two coordinates for the first endpoint and one angle per rod. Each disk has two center coordinates and one angle. Subtract the required conditions from the total to recover $n$.|La cadena libre requiere dos coordenadas para el primer extremo y un ángulo por barra. Cada disco tiene dos coordenadas del centro y un ángulo. Al restar las condiciones pedidas del total se recupera $n$.`);

 parte('coordinate','Posizioni da coordinate lagrangiane|Positions from generalized coordinates|Posiciones a partir de coordenadas generalizadas',['punto-su-una-curva','pendolo-doppio','biella-manovella']);
 const pendolo={nodi:'O,0,5;A,1.5,2.5;B,4,1',aste:'O-A;A-B',vincoli:'O,cerniera,90',cerniere:'A',quote:'O,A,a,-0.65;A,B,b,-0.65',tratteggi:'0,5 0,1.8;1.5,2.5 1.5,0',etichette:'0.3,3.8,ϑ;2,1.5,φ'};
 const pend=t=>abbina(T`Nel piano verticale con $y$ verso l’alto due aste rigide incernierate in $A$ pendono dal perno fisso $O$. Gli angoli assoluti $\vartheta,\varphi$ sono antiorari dalla verticale discendente.|In the vertical plane with $y$ upward, two rigid rods hinged at $A$ hang from fixed pivot $O$. Absolute angles $\vartheta,\varphi$ are counterclockwise from the downward vertical.|En el plano vertical con $y$ hacia arriba dos barras rígidas articuladas en $A$ cuelgan del pivote fijo $O$. Los ángulos absolutos $\vartheta,\varphi$ se miden en sentido antihorario desde la vertical descendente.`,t);
 schema(pendolo);
 s(1,pend('Trova $x_B$ rispetto a $O$.|Find $x_B$ relative to $O$.|Halla $x_B$ respecto a $O$.'),[a,b,th,ph],'x_B:m',(a,b,t,p)=>a*sin(t)+b*sin(p),
 T`B-O=(A-O)+(B-A),\qquad x_A=a\sin\vartheta`,
 T`\left(@1\sin @3+@2\sin @4\right)`,
 T`Le due proiezioni orizzontali sono positive e si sommano. Gli angoli sono assoluti, quindi la seconda proiezione usa solo $\varphi$. Con entrambe le aste verticali si ritrova $x_B=0$.|The two horizontal projections are positive and add. The angles are absolute, so the second projection uses only $\varphi$. With both rods vertical this gives $x_B=0$.|Las proyecciones horizontales son positivas y se suman. Los ángulos son absolutos, así que la segunda proyección usa solo $\varphi$. Con ambas barras verticales se recupera $x_B=0$.`);
 schema(pendolo);
 s(2,pend(T`Trova la quota rispetto a $O$ del punto medio $G$ di $AB$.|Find the height relative to $O$ of the midpoint $G$ of $AB$.|Halla la altura respecto a $O$ del punto medio $G$ de $AB$.`),
 [a,b,th,d(T`\varphi:°`,'20 60 45 30 55 15 35')],'y_G:m',(a,b,t,p)=>-a*cos(t)-b*cos(p)/2,null,T`-@1\cos @3-\dfrac{@2\cos @4}{2}`);
 const manovella={nodi:'O,0,0;A,1.6,2;B,6,0',aste:'O-A;A-B',vincoli:'O,cerniera;B,carrello',cerniere:'A',linee:'0,0 7,0',quote:'O,A,r,-0.65;A,B,ℓ,-0.65',etichette:'1,0.4,ϑ'};
 const crank=t=>abbina(T`Nel piano verticale la manovella $OA$ forma l’angolo $\vartheta$ con $+x$ in senso antiorario attorno a $O$. La biella rigida $AB$ termina in un cursore sull’asse $x$ a destra di $A$.|In the vertical plane crank $OA$ makes angle $\vartheta$ counterclockwise from $+x$ about $O$. Rigid connecting rod $AB$ ends at a slider on the $x$ axis to the right of $A$.|En el plano vertical la manivela $OA$ forma un ángulo $\vartheta$ antihorario desde $+x$ alrededor de $O$. La biela rígida $AB$ termina en una corredera del eje $x$ a la derecha de $A$.`,t);
 const r=d('r:m','0.3 0.6 0.4 0.5 0.15 0.8 0.5');
 schema(manovella);
 s(2,crank('Calcola la distanza orizzontale fra i due estremi della biella.|Find the horizontal separation of the rod ends.|Calcula la separación horizontal entre los extremos de la biela.'),
 [r,l,th],'x_B-x_A:m',(r,l,t)=>Math.sqrt(l*l-(r*sin(t))**2),null,T`\sqrt{@2^2-@1^2\sin^2 @3}`);
 schema(manovella);
 s(3,crank('Conoscendo la posizione del cursore ricava la lunghezza della biella.|From the slider position find the connecting rod length.|Conocida la posición de la corredera halla la longitud de la biela.'),
 [r,th,d('x_B:m','1.2 2.4 1.5 2 0.8 2.5 1.8')],T`\ell:m`,(r,t,x)=>Math.hypot(x-r*cos(t),r*sin(t)),
 T`\ell^2=(x_B-r\cos\vartheta)^2+r^2\sin^2\vartheta`,
 T`\sqrt{@3^2+@1^2-2\cdot @1\cdot @3\cos @2}`,
 T`Usiamo la distanza tra cursore e perno mobile. I due termini quadratici del raggio si sommano per l’identità trigonometrica. Ad angolo nullo si ottiene la differenza positiva fra ascissa del cursore e raggio.|Use the distance between the slider and the moving pin. The two squared radius terms combine by the trigonometric identity. At zero angle this gives the positive difference between slider position and crank radius.|Usamos la distancia entre la corredera y el pivote móvil. Los dos términos cuadráticos del radio se suman por la identidad trigonométrica. Con ángulo nulo resulta la diferencia positiva entre la abscisa de la corredera y el radio.`);

 parte('virtuali','Spostamenti virtuali e guide mobili|Virtual displacements and moving guides|Desplazamientos virtuales y guías móviles',['vincolo-fisso','spostamento-possibile','spostamento-virtuale','spostamenti-virtuali-e-vincoli']);
 const guida=t=>abbina(T`Nel piano $Oxy$ un punto segue la guida liscia bilaterale $y=cx^2+ut$, con $c,u$ costanti.|In the $Oxy$ plane a particle follows a smooth bilateral guide $y=cx^2+ut$ with constant $c,u$.|En el plano $Oxy$ un punto sigue la guía lisa bilateral $y=cx^2+ut$ con $c,u$ constantes.`,t);
 const c=d('c:m^{-1}','0.5 0.1 0.2 0.75 0.4 0.25 0.3'),dx=d(T`\delta{x}:m`,'0.04 -0.02 0.05 0.03 -0.06 0.01 0.05');
 const parab={linee:'-3,2.25 -2.5,1.56 -2,1 -1.5,0.56 -1,0.25 -0.5,0.0625 0,0 0.5,0.0625 1,0.25 1.5,0.56 2,1 2.5,1.56 3,2.25',punti:'2,1,P',tratteggi:'1,0 3,2',frecce:'-3,-0.5,3,-0.5,x;0,-0.9,0,2.4,y',riferimento:0};
 schema(parab);
 s(1,guida(T`Per lo spostamento virtuale assegnato lungo $x$ trova $\delta y$.|For the given virtual displacement along $x$ find $\delta y$.|Para el desplazamiento virtual dado según $x$ halla $\delta y$.`),
 [c,u,x,dx],T`\delta y:m`,(c,u,x,d)=>2*c*x*d,
 T`\delta t=0,\qquad \delta(y-cx^2-ut)=0`,T`2\cdot @1\cdot @3\cdot @4`,
 T`La variazione virtuale lascia fisso il tempo. Si segue la tangente alla parabola congelata in quell’istante. Nel vertice la tangente è orizzontale, quindi lo spostamento verticale virtuale si annulla anche se la guida sale.|Virtual variation holds time fixed. Follow the tangent to the parabola frozen at that instant. At the vertex this tangent is horizontal, so the virtual vertical displacement vanishes even if the guide rises.|La variación virtual mantiene fijo el tiempo. Seguimos la tangente a la parábola en ese instante. En el vértice la tangente es horizontal y el desplazamiento virtual vertical se anula aunque la guía suba.`);
 schema(parab);
 s(2,guida(T`Per $\dot x=v$ calcola la velocità verticale effettiva.|For $\dot x=v$ find the actual vertical velocity.|Para $\dot x=v$ calcula la velocidad vertical real.`),
 [c,x,u,v],T`\dot y:m/s`,(c,x,u,v)=>2*c*x*v+u,null,T`2\cdot @1\cdot @2\cdot @4+@3`);
 schema(parab);
 s(2,guida(T`Da $\dot y=v$ ricava $\dot x$.|From $\dot y=v$ obtain $\dot x$.|A partir de $\dot y=v$ deduce $\dot x$.`),
 [c,x,u,d('v:m/s','4 -1 3 -2 5 2 4')],T`\dot x:m/s`,(c,x,u,v)=>(v-u)/(2*c*x),null,T`\dfrac{@4-@3}{2\cdot @1\cdot @2}`);
 const rad={nodi:'O,0,0;P,4,3',aste:'O-P',tratteggi:'0,0 5,0',quote:'O,P,s,-0.7',etichette:'1.4,0.45,ϑ',};
 schema(rad);
 s(3,T`Un cursore dista $s$ da $O$ su una guida rettilinea che ruota nel piano ad angolo $\vartheta$ da $+x$ con velocità angolare antioraria algebrica $\omega$. Dato $\dot s=u$ trova $\dot x$.|A slider lies at distance $s$ from $O$ on a planar straight guide at angle $\vartheta$ from $+x$ rotating with signed angular velocity $\omega$ positive counterclockwise. Given $\dot s=u$ find $\dot x$.|Una corredera dista $s$ de $O$ sobre una guía recta plana a un ángulo $\vartheta$ desde $+x$ con velocidad angular $\omega$ positiva en sentido antihorario. Dada $\dot s=u$ halla $\dot x$.`,
 [d('s:m','0.8 2 1.2 1 1.4 2.5 2'),th,w,u],T`\dot x:m/s`,(s,t,w,u)=>u*cos(t)-s*w*sin(t),
 T`x=s\cos\vartheta,\qquad \dot\vartheta=\omega`,T`\left(@4\cos @2-@1\cdot @3\sin @2\right)`,
 T`La derivata effettiva tiene conto sia dello scorrimento sia della rotazione della guida. Qui la rotazione sposta il cursore verso sinistra più di quanto lo scorrimento lo porti a destra. A guida fissa resta la sola proiezione di $u$.|The actual derivative accounts for sliding and guide rotation. Here rotation moves the slider left faster than sliding moves it right. With a fixed guide only the projection of $u$ remains.|La derivada real incluye tanto el deslizamiento como el giro de la guía. Aquí el giro lleva la corredera a la izquierda más rápido de lo que el deslizamiento la mueve a la derecha. Con guía fija solo queda la proyección de $u$.`);

 parte('rotolamento','Dischi e slitte senza deriva laterale|Rolling disks and skates without lateral slip|Discos y patines sin deslizamiento lateral',['puro-rotolamento','slitta-anolonoma','vincolo-olonomo']);
 const ruota=t=>abbina('Un disco rigido rotola senza strisciare su una retta orizzontale fissa. Sono positivi lo spostamento a destra e la rotazione antioraria.|A rigid disk rolls without slipping along a fixed horizontal line. Rightward displacement and counterclockwise rotation are positive.|Un disco rígido rueda sin deslizar sobre una recta horizontal fija. Son positivos el desplazamiento a la derecha y el giro antihorario.',t);
 schema(disco);
 s(1,ruota('Nota la rotazione totale, trova lo spostamento del centro $G$.|Given total rotation, find the displacement of center $G$.|Conocido el giro total, halla el desplazamiento del centro $G$.'),
 [R,d(T`\Delta\vartheta:rad`,'2 5 -4 3.5 -6 -2 4')],T`\Delta x_G:m`,(r,t)=>-r*t,
 T`\dot x_G+R\dot\vartheta=0,\qquad x_G+R\vartheta=K`,
 T`-@1\cdot @2`,
 T`Integriamo il vincolo sulle velocità fra le due configurazioni. Una rotazione antioraria fa avanzare il disco verso sinistra. Il modulo dello spostamento coincide con la lunghezza dell’arco srotolato per una rotazione monotona.|Integrate the velocity constraint between the two configurations. Counterclockwise rotation carries the disk left. For monotone rotation the magnitude of the displacement equals the length of arc unrolled.|Integramos el vínculo de velocidades entre ambas configuraciones. Un giro antihorario lleva el disco a la izquierda. Si el giro es monótono el módulo del desplazamiento coincide con la longitud del arco recorrido.`);
 schema(disco);
 s(2,ruota(T`Quanto deve ruotare il disco per portare il centro da $x_0$ a $x_1$?|How far must the disk rotate to move its center from $x_0$ to $x_1$?|¿Cuánto debe girar el disco para llevar el centro desde $x_0$ hasta $x_1$?`),
 [R,d('x_0:m','1 -2 3 2 -1 4 2'),d('x_1:m','3 1 0 1 3 2 4')],T`\Delta\vartheta:rad`,(r,x,y)=>(x-y)/r,null,T`\dfrac{@2-@3}{@1}`);
 const lama={nodi:'A,0,0;B,4,3',aste:'A-B',tratteggi:'0,0 5,0',quote:'A,B,ℓ,-0.75',etichette:'1.4,0.45,ϑ'};
 const slitta=t=>abbina(T`Una lama rigida $AB$ forma l’angolo $\vartheta$ da $+x$ nel piano orizzontale. In $A$ la velocità è parallela alla lama. I versi angolari positivi sono antiorari.|A rigid blade $AB$ makes angle $\vartheta$ from $+x$ in the horizontal plane. At $A$ velocity is parallel to the blade. Positive rotations are counterclockwise.|Una cuchilla rígida $AB$ forma un ángulo $\vartheta$ desde $+x$ en el plano horizontal. En $A$ la velocidad es paralela a la cuchilla. Los giros positivos son antihorarios.`,t);
 schema(lama);
 s(2,slitta('Con $v_{Ax}=u$ trova $v_{Ay}$.|Given $v_{Ax}=u$ find $v_{Ay}$.|Con $v_{Ax}=u$ halla $v_{Ay}$.'),
 [th,u],'v_{Ay}:m/s',(t,u)=>u*sin(t)/cos(t),null,T`@2\tan @1`);
 schema(lama);
 s(3,slitta(T`Dato $v_{Ax}=u$ e nota la velocità angolare $\omega$, trova $v_{By}$.|Given $v_{Ax}=u$ and angular velocity $\omega$, find $v_{By}$.|Dados $v_{Ax}=u$ y la velocidad angular $\omega$, calcula $v_{By}$.`),
 [l,th,u,w],'v_{By}:m/s',(l,t,u,w)=>u*sin(t)/cos(t)+l*w*cos(t),
 T`\begin{cases}u\sin\vartheta-v_{Ay}\cos\vartheta=0\\v_{By}-v_{Ay}=\omega\ell\cos\vartheta\end{cases}`,
 T`\left(@3\tan @2+@4\cdot @1\cos @2\right)`,
 T`Il vincolo elimina la velocità trasversale soltanto in $A$. All’altro estremo la rotazione aggiunge una velocità normale alla lama. Quando la rotazione si annulla i due estremi hanno la stessa velocità.|The constraint eliminates transverse velocity only at $A$. At the other end rotation adds velocity normal to the blade. When rotation stops both ends have equal velocities.|El vínculo elimina la velocidad transversal solo en $A$. En el otro extremo el giro añade una velocidad normal a la cuchilla. Cuando se anula el giro ambos extremos tienen la misma velocidad.`);

 parte('reazioni','Reazioni ideali e normali alle superfici|Ideal reactions and surface normals|Reacciones ideales y normales a superficies',['reazione-di-un-vincolo-liscio','vincolo-ideale','reazioni-dei-vincoli-elementari']);
 const X=d(T`\Phi_x:N`,'8 -10 12 16 -14 5 9'),Y=d(T`\Phi_y:N`,'12 18 -15 20 9 -8 16');
 const piano=t=>abbina('Un punto è vincolato a una superficie liscia bilaterale. La reazione è normale alla superficie.|A particle is constrained to a smooth bilateral surface. Its reaction is normal to the surface.|Un punto está ligado a una superficie lisa bilateral. La reacción es normal a la superficie.',t);
 s(1,piano(T`Per il piano $z=ax+by$ calcola $\Phi_x$ dalla componente $\Phi_z$.|For the plane $z=ax+by$ find $\Phi_x$ from $\Phi_z$.|Para el plano $z=ax+by$ halla $\Phi_x$ a partir de $\Phi_z$.`),
 [d('a','1 2 -1.5 0.6 -2 0.5 1'),d('b','2 -3 1 -2 3 2 4'),d(T`\Phi_z:N`,'10 8 -6 15 9 -10 4')],T`\Phi_x:N`,(a,b,z)=>-a*z,null,T`-@1\cdot @3`);
 const retta={nodi:'A,0,0;P,2,1.5;B,4,3',aste:'A-B',punti:'2,1.5,,pieno',tratteggi:'0,0 5,0',etichette:'1.25,0.42,ϑ'};
 schema(retta);
 s(2,T`Nel piano verticale un cursore segue una retta liscia bilaterale che forma l’angolo $\vartheta$ con $+x$. Data $\Phi_y$ trova $\Phi_x$.|In a vertical plane a slider follows a smooth bilateral line inclined at $\vartheta$ to $+x$. Given $\Phi_y$ find $\Phi_x$.|En el plano vertical una corredera sigue una recta lisa bilateral que forma el ángulo $\vartheta$ con $+x$. Dada $\Phi_y$ halla $\Phi_x$.`,
 [th,Y],T`\Phi_x:N`,(t,y)=>-y*sin(t)/cos(t),
 T`\vec\Phi\cdot\hat t=\Phi_x\cos\vartheta+\Phi_y\sin\vartheta=0`,
 T`-@2\tan @1`,
 T`La tangente è la direzione dello spostamento virtuale. L’idealità della guida impone lavoro virtuale nullo, quindi la componente orizzontale è negativa per la reazione della guida nell’esempio. Con guida orizzontale tale componente scompare.|The tangent is the virtual displacement direction. An ideal guide does zero virtual work, so the horizontal reaction component here is negative. This component vanishes for a horizontal guide.|La tangente da la dirección del desplazamiento virtual. Una guía ideal realiza trabajo virtual nulo y la componente horizontal de la reacción aquí es negativa. En una guía horizontal dicha componente se anula.`);
 s(2,piano(T`Sul cilindro $x^2+y^2=R^2$, dal punto di contatto e da $\Phi_x$ trova $\Phi_y$. Il raggio è determinato dal punto.|On the cylinder $x^2+y^2=R^2$ use the contact point and $\Phi_x$ to find $\Phi_y$. The point determines the radius.|En el cilindro $x^2+y^2=R^2$ usa el punto de contacto y $\Phi_x$ para hallar $\Phi_y$. El punto determina el radio.`),
 [x,y,X],T`\Phi_y:N`,(x,y,P)=>P*y/x,null,T`\dfrac{@3\cdot @2}{@1}`);
 const parab2={linee:'-3,2.25 -2.5,1.56 -2,1 -1.5,0.56 -1,0.25 -0.5,0.0625 0,0 0.5,0.0625 1,0.25 1.5,0.56 2,1 2.5,1.56 3,2.25',punti:'2,1,P',frecce:'-3,0,3,0,x;0,-0.5,0,3,z',riferimento:0};
 schema(parab2);
 s(3,piano(T`Il profilo nel piano $xz$ del paraboloide $z=c(x^2+y^2)$ è in figura. Calcola il modulo della reazione per $y=0$ nota la componente $\Phi_z$.|The diagram shows the $xz$ section of the paraboloid $z=c(x^2+y^2)$. Find the reaction magnitude at $y=0$ given component $\Phi_z$.|El dibujo muestra la sección $xz$ del paraboloide $z=c(x^2+y^2)$. Calcula el módulo de la reacción en $y=0$ dada la componente $\Phi_z$.`),
 [c,d('x:m','1 2 0.5 3 1.5 2.4 2'),d(T`\Phi_z:N`,'4 10 -5 3 12 -8 5')],T`\lVert\vec\Phi\rVert:N`,(c,x,z)=>Math.abs(z)*Math.hypot(1,2*c*x),
 T`\vec\Phi=\lambda\,\operatorname{grad}\left[z-c(x^2+y^2)\right]=\lambda(-2cx,0,1)`,
 T`\lvert @3\rvert\sqrt{1+4\cdot @1^2\cdot @2^2}`,
 T`Il gradiente è normale alla superficie. Poiché la sua terza componente vale uno, il moltiplicatore è proprio $\Phi_z$. Il modulo non cambia invertendo il segno del moltiplicatore e al vertice coincide con il modulo della componente verticale.|The gradient is normal to the surface. Its third component is one, so the multiplier equals $\Phi_z$. Reversing its sign leaves the magnitude unchanged. At the vertex only the vertical component remains.|El gradiente es normal a la superficie. Su tercera componente vale uno, por tanto el multiplicador es $\Phi_z$. Invertir su signo conserva el módulo y en el vértice solo queda la componente vertical.`);

 parte('attrito','Contatto unilaterale e cono d’attrito|Unilateral contact and the friction cone|Contacto unilateral y cono de rozamiento',['attrito-statico','coulomb-morin','vincolo-bilaterale']);
 const mu=d('f_s','0.3 0.45 0.6 0.5 0.2 0.75 0.4'),norm=d(T`\Phi_n:N`,'25 50 40 60 100 80 70');
 const attr=t=>abbina('Nel contatto unilaterale con una superficie scabra fissa vale la legge di Coulomb per l’attrito statico.|A unilateral contact with a fixed rough surface obeys Coulomb’s law of static friction.|El contacto unilateral con una superficie rugosa fija sigue la ley de Coulomb de rozamiento estático.',t);
 const contatto={linee:'0,0 5,0',punti:'2,0,A',frecce:'2,0,2,2,Φ_n;2,0,3,0,Φ_t;2,0,3,2,Φ',tratteggi:'2,2 3,2 3,0'};
 schema(contatto);
 s(1,attr('Trova il massimo modulo della componente tangenziale compatibile con la quiete.|Find the largest tangential component magnitude consistent with rest.|Halla el módulo máximo de la componente tangencial compatible con el reposo.'),
 [mu,norm],T`\Phi_{t,\max}:N`,(f,n)=>f*n,T`\lVert\vec\Phi_t\rVert\le f_s\Phi_n`,T`@1\cdot @2`,
 T`Il valore richiesto si ha sulla frontiera del cono. Per un contatto privo di attrito il cono si riduce alla normale e il massimo diventa nullo.|The requested value occurs on the cone boundary. At a frictionless contact the cone reduces to the normal and the maximum vanishes.|El valor pedido se alcanza en la frontera del cono. Sin rozamiento el cono se reduce a la normal y el máximo se anula.`);
 s(2,attr(T`Le componenti richieste su due tangenti ortogonali sono $T_1,T_2$. Trova il minimo coefficiente necessario.|Required components along two perpendicular tangents are $T_1,T_2$. Find the minimum coefficient.|Las componentes requeridas según dos tangentes ortogonales son $T_1,T_2$. Halla el coeficiente mínimo.`),
 [norm,d('T_1:N','3 -5 8 -7 18 10 5'),d('T_2:N','4 12 -6 24 24 -8 12')],'f_{s,\\min}',(n,x,y)=>Math.hypot(x,y)/n,null,T`\dfrac{\sqrt{@2^2+@3^2}}{@1}`);
 schema(contatto);
 s(2,attr(T`Una reazione di modulo $P$ è sul bordo del cono. Trova la componente normale.|A reaction of magnitude $P$ lies on the cone boundary. Find its normal component.|Una reacción de módulo $P$ se sitúa en el borde del cono. Halla su componente normal.`),
 [d('P:N','20 35 40 50 70 60 45'),mu],T`\Phi_n:N`,(p,f)=>p/Math.hypot(1,f),null,T`\dfrac{@1}{\sqrt{1+@2^2}}`);
 const spinta={linee:'0,0 6,0',punti:'3,0,P',forze:'3 0,0,-1.7,W;3 0,1.5,-1,F',tratteggi:'1,0 3,0',etichette:'2,0.25,ϑ'};
 schema(spinta);
 s(3,attr(T`Un punto di peso $W$ sul piano orizzontale riceve una spinta $F$ verso destra e in basso, inclinata di $\vartheta$ sotto l’orizzontale. Per $f_s\tan\vartheta<1$ trova il massimo $F$ per la quiete.|A particle of weight $W$ on a horizontal plane is pushed by $F$ to the right and down at $\vartheta$ below horizontal. For $f_s\tan\vartheta<1$ find the largest $F$ consistent with rest.|Un punto de peso $W$ en un plano horizontal recibe un empuje $F$ hacia la derecha y abajo a $\vartheta$ bajo la horizontal. Para $f_s\tan\vartheta<1$ halla el máximo $F$ compatible con el reposo.`),
 [d('W:N','45 60 35 90 75 84 80'),d(T`\vartheta:°`,'30 45 15 30 60 20 35'),mu],'F_{\\max}:N',(W,t,f)=>f*W/(cos(t)-f*sin(t)),
 T`\begin{cases}\Phi_n=W+F\sin\vartheta\\F\cos\vartheta=f_s\Phi_n\end{cases}`,
 T`\dfrac{@3\cdot @1}{\cos @2-@3\sin @2}`,
 T`La spinta aumenta la reazione normale. Alla soglia di scorrimento l’attrito massimo verso sinistra bilancia la spinta orizzontale. L’ipotesi garantisce un denominatore positivo. Per spinta orizzontale si ritrova $f_sW$.|The push increases normal reaction. At impending slip the maximum leftward friction balances the horizontal push. The stated condition ensures a positive denominator. For a horizontal push this gives $f_sW$.|El empuje aumenta la reacción normal. Al inicio del deslizamiento el rozamiento máximo hacia la izquierda equilibra la componente horizontal. La hipótesis garantiza un denominador positivo. Con empuje horizontal se recupera $f_sW$.`);
}
