import {problemi} from '../../problemi-meccanica.mjs';

export default function(banca){
 const {parte,schema}=banca,{serie:s,col}=problemi(banca),T=String.raw;
 const abbina=(p,t)=>p.split('|').map((x,i)=>x+' '+t.split('|')[i]);
 const d=(n,v)=>[n,col(v)],sin=t=>Math.sin(t*Math.PI/180),cos=t=>Math.cos(t*Math.PI/180);
 const a=d('a:m','1.2 2 0.6 1.6 2.4 0.8 1.5'),b=d('b:m','0.9 1.5 0.8 1.2 1.8 0.6 2');
 const R=d('R:m','0.25 0.6 0.45 0.4 0.32 0.5 0.3'),l=d(T`\ell:m`,'1.2 2.4 0.8 1.6 0.6 2 1.5');
 const th=d(T`\vartheta:°`,'30 45 60 15 75 40 35');

 const g=9.81,m=d('m:kg','2 3 1.5 4 2.5 5 6'),F=d('F:N','15 22 8 12 20 18 24'),P=d('P:N','20 15 34 32 25 12 30'),k=d('k:N/m','60 80 75 120 90 110 100');
 const W=d('W:N','35 50 42 36 80 65 60'),M=d(T`\mathcal{M}:N\,m`,'4 6 8 3 5 2 7');
 const t=T`T:N`,X=T`\Phi_{Ax}:N`,Y=T`\Phi_{Ay}:N`,YB=T`\Phi_{By}:N`;
 const eq=z=>abbina(T`Nel piano verticale considera l’equilibrio con $x$ a destra, $y$ in alto e momenti positivi antiorari.|Consider equilibrium in the vertical plane with $x$ rightward, $y$ upward and positive moments counterclockwise.|Estudia el equilibrio en el plano vertical con $x$ a la derecha, $y$ hacia arriba y momentos positivos antihorarios.`,z);
 const ask=(z,q)=>eq(abbina(z,q).join('|'));
 const grav=z=>z.map(v=>v+T` $g=9{,}81\,\mathrm{m/s^2}$.`);
 parte('punti','Punti su guide lisce|Particles on smooth guides|Puntos sobre guías lisas',['equilibrio-punto-vincolato','reazione-vincolare','vincolo-unilaterale']);
 const pend={linee:'0,0 6,3',tratteggi:'0,0 4,0',etichette:'1.4,0.3,ϑ',nodi:'A,3,1.5,-',punti:'3,1.5,,pieno',forze:'A,0,-1.7,mg'};
 const piano=z=>grav(ask(T`Un punto di massa $m$ poggia su un piano liscio che sale verso destra di un angolo $\vartheta$.|A particle of mass $m$ rests on a smooth plane rising to the right at angle $\vartheta$.|Un punto de masa $m$ se apoya en un plano liso ascendente hacia la derecha con ángulo $\vartheta$.`,z));
 schema({...pend,catene:'A-B',nodi:pend.nodi+';B,5,2.5,-',etichette:pend.etichette+';4,2.45,T'});
 s(1,piano('Un filo ideale lo trattiene parallelamente al piano. Trova la tensione.|An ideal string holds it parallel to the slope. Find the tension.|Un hilo ideal paralelo al plano lo sostiene. Halla la tensión.'),
 [m,th],t,(m,t)=>m*g*sin(t),
 T`\vec\Phi\cdot\hat t=0,\quad T-mg\sin\vartheta=0`,
 T`@1\cdot 9{,}81\sin @2`,
 T`Proiettiamo lungo la salita, così scompare la normale. La tensione positiva mantiene teso il filo. La reazione vale $mg\cos\vartheta$ e rimane positiva. Sul piano orizzontale la tensione necessaria si annulla.|Project uphill to eliminate the normal reaction. Positive tension keeps the string taut. The reaction is $mg\cos\vartheta$ and stays positive. On a horizontal plane no tension is needed.|Proyectamos en el sentido ascendente para eliminar la normal. La tensión positiva mantiene tenso el hilo. La reacción vale $mg\cos\vartheta$ y sigue siendo positiva. En el plano horizontal se anula la tensión necesaria.`);
 const spinta={...pend,forze:pend.forze+';A,1.5,0,F'};
 schema(spinta);
 s(2,piano('Una forza orizzontale verso destra lo tiene fermo. Trova il suo modulo.|A rightward horizontal force holds it at rest. Find its magnitude.|Una fuerza horizontal hacia la derecha lo mantiene en reposo. Halla su módulo.'),
 [d('m:kg','1 4 2 3 5 6 8'),th],'F:N',(m,t)=>m*g*sin(t)/cos(t),null,T`@1\cdot 9{,}81\tan @2`);
 schema(spinta);
 s(2,piano('Una forza orizzontale verso destra mantiene l’equilibrio. Quanto vale la reazione normale?|A rightward horizontal force maintains equilibrium. Find the normal reaction.|Una fuerza horizontal hacia la derecha mantiene el equilibrio. Halla la reacción normal.'),
 [m,d(T`\vartheta:°`,'20 60 15 50 45 30 55')],T`\Phi_n:N`,(m,t)=>m*g/cos(t),null,T`\dfrac{@1\cdot 9{,}81}{\cos @2}`);
 const parab={linee:'-3,2.25 -2.5,1.56 -2,1 -1.5,0.56 -1,0.25 -0.5,0.0625 0,0 0.5,0.0625 1,0.25 1.5,0.56 2,1 2.5,1.56 3,2.25',nodi:'A,2,1,-',punti:'2,1,,pieno',forze:'A,0,-1.8,mg;A,1.25,0,F',frecce:'-3,0,3.2,0,x;0,-0.5,0,3,y',riferimento:0};
 schema(parab);
 s(3,grav(eq(T`Un anello di massa $m$ scorre sulla guida parabolica liscia $y=cx^2$ sotto il peso e una forza $F$ verso destra. Trova l’ascissa di equilibrio.|A bead of mass $m$ slides on the smooth parabolic guide $y=cx^2$ under gravity and a rightward force $F$. Find the equilibrium abscissa.|Una anilla de masa $m$ se desliza sobre la guía parabólica lisa $y=cx^2$ bajo el peso y una fuerza $F$ hacia la derecha. Halla la abscisa de equilibrio.`)),
 [m,d('c:m^{-1}','0.4 0.6 0.5 0.2 0.25 0.3 0.4'),F],'x:m',(m,c,f)=>f/(2*c*m*g),
 T`(F,-mg)\cdot(1,2cx)=0`,T`\dfrac{@3}{2\cdot @2\cdot @1\cdot 9{,}81}`,
 T`La tangente si ricava derivando la posizione rispetto all’ascissa. La forza attiva deve avere proiezione nulla lungo questa direzione. La soluzione è sul ramo destro. Togliendo la forza orizzontale si ritrova il vertice.|Differentiate position with respect to the abscissa to get a tangent. The active force must have zero projection in this direction. The solution lies on the right branch. Removing the horizontal force recovers the vertex.|Derivamos la posición respecto a la abscisa para obtener una tangente. La fuerza activa debe tener proyección nula en esa dirección. La solución está en la rama derecha. Al retirar la fuerza horizontal se recupera el vértice.`);

 parte('molle','Molle ideali e fili tesi|Ideal springs and taut strings|Resortes ideales e hilos tensos',['forza-elastica','filo-inestensibile','equilibrio-punto-libero']);
 const l0=d(T`\ell_0:m`,'0.5 0.4 0.6 0.3 0.8 1 0.7');
 const spring={linee:'0,0 0,3;0,1.5 0.5,1.5 0.75,1.9 1.25,1.1 1.75,1.9 2.25,1.1 2.75,1.9 3,1.5 4,1.5',punti:'4,1.5,P',etichette:'1.5,2.3,k',quote:'0 1.5,4 1.5,ℓ,1.2'};
 const doppia={...spring,linee:spring.linee+';4,1.5 5,1.5 5.25,1.9 5.75,1.1 6.25,1.9 6.75,1.1 7.25,1.9 7.5,1.5 8,1.5;8,0 8,3',etichette:'1.5,2.3,k_1;6.5,2.3,k_2',quote:'0 1.5,4 1.5,x,0.95;0 1.5,8 1.5,L,1.75'};
 schema({...spring,forze:'5.5 1.5,1.5,0,',etichette:spring.etichette+';5.5,1.9,F'});
 s(1,eq(T`Un punto su guida orizzontale liscia è tirato a destra da $F$. A sinistra lo trattiene una molla ideale di lunghezza attuale $\ell$. Trova la lunghezza a riposo.|A particle on a smooth horizontal guide is pulled right by $F$. An ideal spring on the left has current length $\ell$. Find its natural length.|Un punto en una guía horizontal lisa recibe $F$ hacia la derecha. Lo retiene a la izquierda un resorte ideal de longitud actual $\ell$. Halla su longitud natural.`),
 [F,k,l],T`\ell_0:m`,(f,k,l)=>l-f/k,null,T`@3-\dfrac{@1}{@2}`);
 const k1=d('k_1:N/m','70 80 60 40 100 90 60'),k2=d('k_2:N/m','90 50 40 60 80 110 100');
 schema(doppia);
 s(2,eq(T`Un cursore su guida orizzontale liscia è collegato a due pareti distanti $L$ da molle ideali di lunghezza a riposo nulla. Trova la distanza $x$ dalla parete sinistra.|A slider on a smooth horizontal guide connects to two walls spaced $L$ apart by ideal springs of zero natural length. Find distance $x$ from the left wall.|Una corredera en guía horizontal lisa se conecta a dos paredes separadas por $L$ mediante resortes ideales de longitud natural nula. Halla la distancia $x$ a la pared izquierda.`),
 [k1,k2,d('L:m','2.4 2.6 1.8 3 3.6 2 4')],'x:m',(p,q,L)=>L*q/(p+q),
 T`-k_1x+k_2(L-x)=0`,T`\dfrac{@2\cdot @3}{@1+@2}`,
 T`Le due molle tirano verso pareti opposte. Quella destra è più rigida e il cursore si trova più vicino alla parete destra. Le tensioni valgono entrambe $150\,\mathrm N$.|The two springs pull toward opposite walls. The right spring is stiffer so the slider is nearer the right wall. Both tensions equal $150\,\mathrm N$.|Los resortes tiran hacia paredes opuestas. El derecho es más rígido y la corredera queda más cerca de la pared derecha. Ambas tensiones valen $150\,\mathrm N$.`);
 const app={linee:'-1,4 1,4;0,4 0,3.7 0.3,3.5 -0.3,3.1 0.3,2.7 -0.3,2.3 0.3,1.9 0,1.7 0,1',punti:'0,1,A',etichette:'0.7,2.8,k',quote:'0 1,0 4,ℓ,1.35'};
 schema({...app,forze:'0 -0.6,0,-1.6,',etichette:app.etichette+';0.4,-0.6,mg'});
 s(2,grav(eq(T`Una massa puntiforme $m$ è sospesa a una molla verticale ideale di lunghezza naturale $\ell_0$. Nota la lunghezza finale $\ell$ calcola la rigidezza.|A particle of mass $m$ hangs from an ideal vertical spring of natural length $\ell_0$. Given final length $\ell$ find the stiffness.|Una masa puntual $m$ cuelga de un resorte vertical ideal de longitud natural $\ell_0$. Dada la longitud final $\ell$ halla la rigidez.`)),
 [m,l0,d(T`\ell:m`,'0.8 0.75 0.9 0.7 1.2 1.5 1')],'k:N/m',(m,l,L)=>m*g/(L-l),null,T`\dfrac{@1\cdot 9{,}81}{@3-@2}`);
 const filo={nodi:'A,0,0;B,1.5,3;C,-2,0',catene:'A-B;A-C',punti:'0,0,,pieno',tratteggi:'0,0 0,3',etichette:'0.4,1.8,ϑ;-1,0.32,T',forze:'0 -1.6,0,-1.6,',quote:'A,B,ℓ,-1'};
 schema({...filo,catene:'A-C',linee:'0,0 0.3,0.6 0.6,0.65 0.4,1.2 0.95,1.35 0.75,1.9 1.3,2 1.2,2.4 1.5,3',etichette:filo.etichette+';1.4,1.5,k;0.5,-1.5,W'});
 s(3,eq(T`Sul punto $A$ di peso $W$ agiscono il filo ideale orizzontale $AC$ e una molla ideale $AB$ a lunghezza naturale nulla, inclinata di $\vartheta$ dalla verticale. Trova $\ell$.|A particle $A$ of weight $W$ is held by horizontal ideal string $AC$ and ideal spring $AB$ of zero natural length at angle $\vartheta$ from vertical. Find $\ell$.|Un punto $A$ de peso $W$ está sostenido por el hilo ideal horizontal $AC$ y un resorte ideal $AB$ de longitud natural nula a un ángulo $\vartheta$ de la vertical. Halla $\ell$.`),
 [k,W,th],T`\ell:m`,(k,W,t)=>W/(k*cos(t)),
 T`\begin{cases}k\ell\sin\vartheta=T\\k\ell\cos\vartheta=W\end{cases}`,
 T`\dfrac{@2}{@1\cos @3}`,
 T`Il filo non sostiene peso in verticale. La componente verticale della forza elastica deve quindi bilanciare da sola il peso. Dall’altra equazione segue $T=W\tan\vartheta>0$, coerente con il filo teso.|The string provides no vertical support. The vertical spring component alone must balance the weight. The other equation gives $T=W\tan\vartheta>0$, consistent with a taut string.|El hilo no aporta fuerza vertical. La componente vertical del resorte debe equilibrar por sí sola el peso. La otra ecuación da $T=W\tan\vartheta>0$, coherente con el hilo tenso.`);

 parte('cardinali','Aste, perni e coppie applicate|Rods, pins and applied couples|Barras, pivotes y pares aplicados',['equazioni-cardinali','scelta-del-polo','diagramma-di-corpo-libero','corpo-rigido-vincolato']);
 const asta={nodi:'A,0,0;B,6,0',aste:'A-B',vincoli:'A,cerniera',quote:'A,B,ℓ,1',forze:'3 0,0,-1.7,W',punti:'3,0,G'};
 const rod=z=>ask('L’asta omogenea rigida $AB$ di peso $W$ è orizzontale, con perno liscio in $A$.|Uniform rigid rod $AB$ of weight $W$ is horizontal with a smooth pin at $A$.|La barra rígida homogénea $AB$ de peso $W$ está horizontal con un pivote liso en $A$.',z);
 const mc='B,1,ℳ';
 schema({...asta,coppie:mc});
 s(1,rod('Una coppia applicata in $B$ mantiene l’asta ferma. Trova il momento della coppia.|A couple at $B$ holds the rod at rest. Find the applied moment.|Un par en $B$ mantiene la barra en reposo. Halla el momento aplicado.'),
 [l,W],T`\mathcal{M}:N\,m`,(l,W)=>W*l/2,
 T`\sum M_A=\mathcal M-W\dfrac{\ell}{2}=0`,T`\dfrac{@2\cdot @1}{2}`,
 T`Il peso agisce nel punto medio. Il polo nel perno elimina la reazione e la coppia deve agire in senso antiorario. Verificando in $B$, la reazione verticale pari al peso dà un momento orario doppio di quello del peso rispetto a quel polo.|Weight acts at the midpoint. Moments at the pin eliminate its reaction and require a counterclockwise couple. Checking about $B$, the upward reaction equal to the weight gives a clockwise moment twice the weight moment about that point.|El peso actúa en el centro. Al tomar momentos en el pivote se elimina su reacción y resulta un par antihorario. Respecto a $B$ la reacción vertical igual al peso genera un momento horario doble del momento del peso respecto a ese polo.`);
 const cavo={...asta,nodi:asta.nodi+';C,2,3',catene:'B-C',tratteggi:'2,3 2,0',etichette:'4.6,0.4,ϑ'};
 schema(cavo);
 s(2,rod(T`Il filo ideale $BC$ sale verso sinistra di $\vartheta$ rispetto all’orizzontale. Calcola la tensione.|Ideal string $BC$ rises to the left at $\vartheta$ to the horizontal. Find its tension.|El hilo ideal $BC$ sube hacia la izquierda formando $\vartheta$ con la horizontal. Halla su tensión.`),
 [W,th,l],t,(W,t,l)=>W/(2*sin(t)),null,T`\dfrac{@1}{2\sin @2}`);
 schema({...cavo,forze:asta.forze+';B,0,-1.6,F'});
 s(2,rod(T`Il filo ideale $BC$ sale verso sinistra di $\vartheta$ sull’orizzontale. Se in $B$ agisce anche $F$ in giù trova $\Phi_{Ax}$.|Ideal string $BC$ rises leftward at $\vartheta$ to the horizontal. If $B$ also carries a downward force $F$ find $\Phi_{Ax}$.|El hilo ideal $BC$ sube hacia la izquierda formando $\vartheta$ con la horizontal. Si en $B$ actúa también $F$ hacia abajo halla $\Phi_{Ax}$.`),
 [W,th,F,l],X,(W,t,f,l)=>(W/2+f)*cos(t)/sin(t),null,T`\dfrac{@1+2\cdot @3}{2\tan @2}`);
 schema({...cavo,coppie:'4.5 0,-1,ℳ'});
 s(3,rod(T`Il filo ideale $BC$ sale verso sinistra di $\vartheta$ sull’orizzontale. Una coppia oraria ha modulo $\mathcal M$. Trova $\Phi_{Ay}$.|Ideal string $BC$ rises leftward at $\vartheta$ to the horizontal. A clockwise couple has magnitude $\mathcal M$. Find $\Phi_{Ay}$.|El hilo ideal $BC$ sube hacia la izquierda formando $\vartheta$ con la horizontal. Un par horario tiene módulo $\mathcal M$. Halla $\Phi_{Ay}$.`),
 [d(T`\ell:m`,'1.2 2.4 0.8 1.6 0.6 2 1.4'),W,M,th],Y,(l,W,m,t)=>W/2-m/l,
 T`\begin{cases}\ell T\sin\vartheta=\dfrac{W\ell}{2}+\mathcal M\\\Phi_{Ay}+T\sin\vartheta=W\end{cases}`,
 T`\left(\dfrac{@2}{2}-\dfrac{@3}{@1}\right)`,
 T`I momenti nel perno danno la componente verticale della tensione. La sottraiamo dal peso per ottenere la reazione verticale del perno, qui verso l’alto. Se la coppia si annulla, filo e perno sostengono metà peso ciascuno.|Moments at the pin give the vertical tension component. Subtract it from the weight to obtain the pin’s vertical reaction, upward here. With zero couple, string and pin each support half the weight.|Los momentos en el pivote dan la componente vertical de la tensión. La restamos del peso para obtener la reacción vertical del pivote, aquí ascendente. Con par nulo, hilo y pivote sostienen la mitad del peso cada uno.`);

 parte('appoggi','Distacco e aderenza|Loss of contact and static friction|Pérdida de contacto y adherencia',['vincolo-unilaterale','equilibrio-con-attrito','sufficienza-corpo-rigido']);
 const car={...asta,vincoli:'A,carrello;B,carrello',coppie:'4.5 0,1,ℳ'};
 const lift=z=>ask('Una barra rigida omogenea orizzontale di peso $W$ appoggia su due sostegni lisci unilaterali alle estremità. Una coppia antioraria tende a sollevare $B$.|A horizontal uniform rigid rod of weight $W$ rests on smooth unilateral supports at its ends. A counterclockwise couple tends to lift $B$.|Una barra rígida horizontal homogénea de peso $W$ descansa sobre apoyos lisos unilaterales en los extremos. Un par antihorario tiende a levantar $B$.',z);
 schema(car);
 s(1,lift('Quanto deve pesare almeno la barra affinché entrambi i contatti siano possibili?|Find the minimum bar weight compatible with both contacts.|¿Cuánto debe pesar como mínimo la barra para que sean posibles ambos contactos?'),
 [M,d(T`\ell:m`,'1.4 2 0.6 1.8 1.2 2.4 1')],T`W_{\min}:N`,(T,l)=>2*T/l,null,T`\dfrac{2\cdot @1}{@2}`);
 schema({...car,forze:asta.forze+';B,0,-1.6,F'});
 s(2,lift(T`Se una forza $F$ agisce in giù su $B$, calcola la coppia limite prima del distacco.|With $F$ downward at $B$, find the limiting couple before lift-off.|Si una fuerza $F$ actúa hacia abajo en $B$, halla el par límite antes del despegue.`),
 [W,F,l],T`\mathcal{M}_{\max}:N\,m`,(W,f,l)=>(W/2+f)*l,
 T`\Phi_{By}=0,\qquad \mathcal M-W\dfrac{\ell}{2}-F\ell=0`,
 T`@3\left(\dfrac{@1}{2}+@2\right)`,
 T`Al limite la reazione destra si annulla. I momenti nell’appoggio sinistro bilanciano entrambe le forze verso il basso. La sua reazione vale $W+F>0$, quindi il contatto sinistro permane.|At the limit the right reaction vanishes. Taking moments at the left support balances both downward forces. The reaction there is $W+F>0$, so the left contact remains closed.|En el límite se anula la reacción derecha. Los momentos en el apoyo izquierdo equilibran ambas fuerzas descendentes. Su reacción vale $W+F>0$ y se mantiene el contacto izquierdo.`);
 const rough={...pend,forze:'A,0,-1.7,W;A,1.3,0,F'};
 schema(rough);
 s(2,eq(T`Un punto di peso $W$ poggia sul piano scabro che sale verso destra di $\vartheta$. Agisce anche $F$ orizzontale a destra. Trova il minimo coefficiente di attrito statico.|A particle of weight $W$ rests on a rough plane rising rightward at $\vartheta$. A horizontal $F$ acts to the right. Find the minimum static friction coefficient.|Un punto de peso $W$ se apoya en el plano rugoso ascendente a la derecha con ángulo $\vartheta$. Actúa también $F$ horizontal hacia la derecha. Halla el coeficiente mínimo de rozamiento estático.`),
 [W,th,F],'f_{\\min}',(W,t,f)=>Math.abs(W*sin(t)-f*cos(t))/(W*cos(t)+f*sin(t)),null,T`\dfrac{\lvert @1\sin @2-@3\cos @2\rvert}{@1\cos @2+@3\sin @2}`);
 const disco={cerchi:'3,1.5,1.5',punti:'3,1.5,G,baricentro;3,0,C',linee:'0,0 6,0',quote:'3 0,3 1.5,R,1.9',forze:'3 3,1.5,0,F;3 1.5,0,-1.2,W',coppie:'2 1.5,1,ℳ'};
 schema(disco);
 s(3,eq(T`Un disco rigido omogeneo di peso $W$ poggia su una retta orizzontale scabra con coefficiente statico $f$. Alla sommità agisce una forza orizzontale regolabile $F$ a destra. Trova la massima coppia antioraria equilibrabile, senza resistenza al rotolamento.|A uniform rigid disk of weight $W$ rests on a rough horizontal line with static coefficient $f$. An adjustable rightward horizontal force $F$ acts at the top. Find the largest counterclockwise couple that can be balanced, neglecting rolling resistance.|Un disco rígido homogéneo de peso $W$ se apoya en una recta horizontal rugosa con coeficiente estático $f$. En la cima actúa una fuerza horizontal regulable $F$ hacia la derecha. Halla el máximo par antihorario equilibrable sin resistencia a la rodadura.`),
 [W,R,d('f','0.25 0.3 0.2 0.4 0.15 0.5 0.35')],T`\mathcal{M}_{\max}:N\,m`,(W,r,f)=>2*W*r*f,
 T`\begin{cases}\Phi_x=-F,\quad\Phi_y=W\\\mathcal M-2RF=0\\F\le fW\end{cases}`,
 T`2\cdot @2\cdot @3\cdot @1`,
 T`I momenti nel contatto eliminano attrito e normale. La forza alla sommità ha braccio pari al diametro. La massima coppia richiede il massimo attrito a sinistra. Senza attrito la traslazione orizzontale imporrebbe $F=0$ e anche la coppia dovrebbe annullarsi.|Moments at contact eliminate friction and normal force. The top force acts with a diameter lever arm. The largest couple requires maximum leftward friction. Without friction horizontal balance forces $F=0$, so the couple must vanish too.|Los momentos en el contacto eliminan el rozamiento y la normal. El brazo de la fuerza superior es el diámetro. El par máximo exige el rozamiento máximo hacia la izquierda. Sin rozamiento el equilibrio horizontal impone $F=0$ y el par también debe anularse.`);

 parte('cerniera','Scomposizione di sistemi articolati|Separating articulated bodies|Descomposición de sistemas articulados',['equazioni-cardinali-per-sottosistemi','smontaggio','azione-e-reazione-interna']);
 const arch={nodi:'A,0,0;C,3,3;B,8,0',aste:'A-C;C-B',cerniere:'C',vincoli:'A,cerniera;B,cerniera',quote:'A,3 0,a,1;3 0,B,b,1;B,8 3,h,1',tratteggi:'3,0 3,3 8,3',forze:'1.5 1.5,0,-1.7,P;5.5 1.5,0,-1.7,Q'};
 const joint=z=>ask(T`Le due aste rigide omogenee $AC,CB$ di pesi $P,Q$ hanno cerniere lisce in $A,B,C$. Il suolo fissa $A,B$ alla stessa quota.|Uniform rigid rods $AC,CB$ of weights $P,Q$ have smooth pins at $A,B,C$. The ground pins $A,B$ are at the same height.|Las barras rígidas homogéneas $AC,CB$ de pesos $P,Q$ tienen articulaciones lisas en $A,B,C$. Los apoyos fijos $A,B$ están al mismo nivel.`,z);
 const Q=d('Q:N','16 18 12 28 40 30 25'),h=d('h:m','0.8 1.2 0.9 1 1.4 0.7 1.5');
 schema(arch);
 s(1,joint(T`Trova $\Phi_{By}$.|Find $\Phi_{By}$.|Halla $\Phi_{By}$.`),[a,b,P,Q],YB,(a,b,p,q)=>(a*p+(2*a+b)*q)/(2*(a+b)),
 T`(a+b)\Phi_{By}-\dfrac{a}{2}P-\left(a+\dfrac{b}{2}\right)Q=0`,
 T`\dfrac{@1\cdot @3+(2\cdot @1+@2)\cdot @4}{2(@1+@2)}`,
 T`Prendiamo i momenti dell’intero sistema rispetto ad $A$. Le forze in $C$ si cancellano e i pesi agiscono nei punti medi. Se le due proiezioni orizzontali sono uguali e i pesi coincidono, ciascun appoggio sostiene metà del peso totale.|Take moments of the whole system about $A$. Internal forces at $C$ cancel and the weights act at the midpoints. With equal horizontal projections and equal weights each support carries half the total.|Tomamos momentos del sistema completo respecto a $A$. Las fuerzas internas en $C$ se anulan y los pesos actúan en los puntos medios. Con proyecciones horizontales y pesos iguales cada apoyo sostiene la mitad del peso total.`);
 schema(arch);
 s(2,joint(T`Trova la componente orizzontale $\Phi_{Ax}$.|Find the horizontal component $\Phi_{Ax}$.|Halla la componente horizontal $\Phi_{Ax}$.`),
 [a,b,h,P,Q],X,(a,b,h,p,q)=>a*b*(p+q)/(2*h*(a+b)),null,T`\dfrac{@1\cdot @2(@4+@5)}{2\cdot @3(@1+@2)}`);
 const lateral={...arch,forze:arch.forze+';C,1.1,0,',etichette:'2.25,3.35,F'};
 schema(lateral);
 s(2,joint(T`Sul corpo destro in $C$ agisce anche $F$ verso destra. Trova la componente verticale della forza del corpo sinistro su quello destro.|The right body at $C$ also receives a rightward force $F$. Find the vertical component of the force from the left body on the right one.|Sobre el cuerpo derecho en $C$ actúa también $F$ a la derecha. Halla la componente vertical de la fuerza del cuerpo izquierdo sobre el derecho.`),
 [a,b,h,P,Q,F],T`\Phi_{Cy}:N`,(a,b,h,p,q,f)=>(b*q-a*p-2*h*f)/(2*(a+b)),null,T`\dfrac{@2\cdot @5-@1\cdot @4-2\cdot @3\cdot @6}{2(@1+@2)}`);
 schema(lateral);
 s(3,joint(T`Quale forza orizzontale $F$ verso destra, applicata al corpo destro in $C$, annulla $\Phi_{Ax}$?|Which rightward horizontal force $F$ applied to the right body at $C$ makes $\Phi_{Ax}$ zero?|¿Qué fuerza horizontal $F$ hacia la derecha aplicada al cuerpo derecho en $C$ anula $\Phi_{Ax}$?`),
 [a,d('b:m','0.9 1.5 0.8 1.2 1.8 0.6 2.5'),h,P,d('Q:N','12 8 25 20 32 15 18')],'F:N',(a,b,h,p,q)=>b*(p+q)/(2*h),
 T`\begin{cases}-a\Phi_{Ay}+\dfrac{aP}{2}=0\\(a+b)\Phi_{Ay}=\left(b+\dfrac{a}{2}\right)P+\dfrac{b}{2} Q-Fh\end{cases}`,
 T`\dfrac{@2(@4+@5)}{2\cdot @3}`,
 T`I momenti del corpo sinistro in $C$ impongono che la cerniera a terra porti metà del suo peso. Sostituiamo nei momenti globali in $B$. Come controllo, se cresce l’altezza basta una forza minore perché aumenta il braccio.|Moments of the left body about $C$ require its ground pin to carry half its weight. Substitute in the global moment balance about $B$. As a check, greater height requires less force because the lever arm increases.|Los momentos del cuerpo izquierdo en $C$ obligan al apoyo izquierdo a sostener la mitad de su peso. Sustituimos en los momentos globales en $B$. Al aumentar la altura se necesita menos fuerza porque aumenta su brazo.`);

 parte('configurazioni','Configurazioni di equilibrio di un’asta|Equilibrium configurations of a rod|Configuraciones de equilibrio de una barra',['equilibrio-un-grado-di-liberta','forza-elastica','verifica-equazione-indipendente']);
 const bar={nodi:'O,0,4;A,2,0',aste:'O-A',vincoli:'O,cerniera,90',tratteggi:'0,4 0,0',forze:'1 2,0,-1.25,W',etichette:'0.3,2.4,ϑ',quote:'O,A,ℓ,0.9'};
 const ruota=z=>ask(T`Un’asta rigida omogenea $OA$ di peso $W$ ruota su un perno liscio fisso in $O$. L’angolo acuto $\vartheta$ si misura in senso antiorario dalla verticale discendente.|A uniform rigid rod $OA$ of weight $W$ turns about a smooth fixed pivot at $O$. Measure acute angle $\vartheta$ counterclockwise from the downward vertical.|Una barra rígida homogénea $OA$ de peso $W$ gira alrededor de un pivote fijo liso en $O$. El ángulo agudo $\vartheta$ se mide en sentido antihorario desde la vertical descendente.`,z);
 const estrem={...bar,forze:bar.forze+';A,1.25,0,F'};
 schema(estrem);
 s(1,ruota('Quale forza orizzontale verso destra in $A$ mantiene l’angolo assegnato?|Which rightward horizontal force at $A$ maintains the given angle?|¿Qué fuerza horizontal hacia la derecha en $A$ mantiene el ángulo dado?'),
 [l,th,W],'F:N',(l,t,W)=>W*sin(t)/(2*cos(t)),null,T`\dfrac{@3\tan @2}{2}`);
 schema(estrem);
 s(2,ruota('Una forza orizzontale $F$ spinge $A$ verso destra. Trova l’angolo di equilibrio in gradi.|A horizontal force $F$ pushes $A$ to the right. Find the equilibrium angle in degrees.|Una fuerza horizontal $F$ empuja $A$ hacia la derecha. Halla el ángulo de equilibrio en grados.'),
 [F,W,l],T`\vartheta:°`,(f,W,l)=>Math.atan(2*f/W)*180/Math.PI,
 T`F\ell\cos\vartheta=W\dfrac{\ell}{2}\sin\vartheta`,
 T`\arctan\left(\dfrac{2\cdot @1}{@2}\right)`,
 T`I bracci sono la quota del punto finale rispetto al perno in valore assoluto e l’ascissa del baricentro. La lunghezza si semplifica. La tangente è crescente nel primo quadrante e la configurazione tende alla verticale quando la spinta tende a zero.|The lever arms are the vertical drop to the endpoint and the horizontal offset of the center of mass. Length cancels. The tangent increases in the first quadrant and the rod approaches vertical as the push tends to zero.|Los brazos son el descenso vertical del extremo y la abscisa del centro de masa. La longitud se simplifica. La tangente crece en el primer cuadrante y la barra tiende a la vertical cuando el empuje tiende a cero.`);
 const legame={...bar,nodi:bar.nodi+';D,6,2',linee:'2,0 2.8,0.4 3,0.9 3.6,0.5 3.8,1.3 4.4,0.9 4.6,1.7 5.2,1.6 6,2',quote:'O,6 4,a,-1;D,6 4,b,0.9',etichette:bar.etichette+';4,1.8,k'};
 const elast=z=>ruota(abbina(T`Una molla ideale a lunghezza naturale nulla collega $A$ a $D=O+(a,-b)$.|An ideal spring of zero natural length joins $A$ to $D=O+(a,-b)$.|Un resorte ideal de longitud natural nula une $A$ con $D=O+(a,-b)$.`,z).join('|'));
 schema(legame);
 s(2,elast('Trova la tangente dell’angolo di equilibrio.|Find the tangent of the equilibrium angle.|Halla la tangente del ángulo de equilibrio.'),
 [a,b,k,W],T`\tan\vartheta`,(a,b,k,W)=>2*k*a/(W+2*k*b),null,T`\dfrac{2\cdot @3\cdot @1}{@4+2\cdot @3\cdot @2}`);
 schema(legame);
 s(3,elast('Quale rigidezza positiva realizza la configurazione assegnata?|Which positive stiffness produces the given configuration?|¿Qué rigidez positiva permite la configuración dada?'),
 [a,d('b:m','0.3 0.5 0.2 0.4 0.7 0.25 0.6'),d(T`\vartheta:°`,'30 45 60 40 55 35 45'),W],'k:N/m',(a,b,t,W)=>W*sin(t)/(2*(a*cos(t)-b*sin(t))),
 T`k\ell(a\cos\vartheta-b\sin\vartheta)=\dfrac{W\ell}{2}\sin\vartheta`,
 T`\dfrac{@4\sin @3}{2(@1\cos @3-@2\sin @3)}`,
 T`Nella forza elastica il termine parallelo all’asta ha momento nullo nel perno. Il coefficiente della rigidezza nell’equazione dei momenti è positivo, quindi la molla può contrastare il peso. Quando la sua retta passa per il perno il denominatore si annulla e manca il momento equilibrante.|In the spring force the term parallel to the rod has zero moment about the pivot. The coefficient of stiffness in the moment balance is positive, so the spring can counter gravity. If its line passes through the pivot the denominator vanishes and there is no balancing moment.|En la fuerza elástica el término paralelo a la barra tiene momento nulo en el pivote. El coeficiente de la rigidez en la ecuación de momentos es positivo y el resorte puede equilibrar el peso. Si su recta pasa por el pivote el denominador se anula y falta el momento equilibrante.`);
}
