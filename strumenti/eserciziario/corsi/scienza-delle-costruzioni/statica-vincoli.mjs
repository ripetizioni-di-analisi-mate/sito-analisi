import {problemiStrutture as problemi} from '../../problemi-meccanica.mjs';

export default function(banca){
 const {parte,schema}=banca,{serie}=problemi(banca),T=String.raw;
 function s(livello,testo,campi,righe,...resto){
  const dati=righe.split(';').map(r=>r.split(' ').map(Number));
  if(dati.length!==(resto[4]?7:6)||dati.some(r=>r.length!==campi.length))throw Error('Dati incompleti per '+campi);
  if(dati.length===6)dati.push(dati[0]);
  serie(livello,testo,campi.map((campo,i)=>[campo,dati.map(r=>r[i])]),...resto);
 }

 const aggiungi=(...frasi)=>frasi.map(t=>t.split('|')).reduce((a,b)=>a.map((e,i)=>e+' '+b[i])).join('|');
 const a='a:m',b='b:m',d='d:m',h='h:m',L='L:m',P='P:kN',Q='Q:kN',F='F:kN',q='q:kN/m',p='p:kN/m';
 const km=T`:kN\,m`,C=T`\mathcal M`+km,VA='V_A:kN',VB='V_B:kN',HA='H_A:kN',HB='H_B:kN';

 const stat=(...t)=>aggiungi('Corpi rigidi piani di peso trascurabile. Reazioni positive verso destra, in alto e in senso antiorario.|Weightless rigid bodies in the plane. Positive reactions point right, up or counterclockwise.|Cuerpos rígidos planos de peso despreciable. Reacciones positivas a la derecha, hacia arriba y en sentido antihorario.',...t);
 parte('rango','Direzioni vincolari e rango|Constraint directions and rank|Direcciones de los vínculos y rango',['vincoli-piani','rango-vincoli','classificazione-vincoli']);
 const barra={nodi:'A,0,0;B,6,0',aste:'A-B',vincoli:'A,cerniera;B,carrello',quote:'A,B,L,1.1'};
 const corpo={nodi:'A,0,0;B,5,3,-',etichette:'4.75,3.35,B',aste:'A-B',vincoli:'A,cerniera',tratteggi:'5,0 5,3',quote:'A,5 0,a,1;5 0,B,h,1.3'};
 const vin=t=>aggiungi(T`Un corpo rigido piano è incernierato in $A$. Un vincolo liscio bilaterale in $B$ impedisce lo spostamento lungo $(1,k)$.|A planar rigid body is pinned at $A$. A frictionless bilateral support at $B$ blocks displacement along $(1,k)$.|Un cuerpo rígido plano está articulado en $A$. Un vínculo liso bilateral en $B$ impide el desplazamiento según $(1,k)$.`,t);
 const dir={...corpo,frecce:'5,3,6,4.7,n'};
 schema({...barra,nodi:'A,0,0;B,6,0;D,3,0',vincoli:'A,cerniera;D,carrello;B,carrello',quote:'',tratteggi:'6,0 7.5,0'});
 s(1,T`Una trave rigida piana ha una cerniera in $A$ e $n$ carrelli verticali bilaterali in punti distinti a destra di $A$. Lo schema mostra i primi due. Trova il grado di iperstaticità.|A planar rigid beam has a pin at $A$ and $n$ bilateral vertical rollers at distinct points to the right of $A$. The first two are shown. Find the degree of static indeterminacy.|Una viga rígida plana tiene una articulación en $A$ y $n$ rodillos verticales bilaterales en puntos distintos a la derecha de $A$. Se muestran los dos primeros. Halla el grado de hiperestaticidad.`,
 ['n'],'2;3;5;6;7;9;4','i',n=>n-1,T`m=2+n,\qquad i=m-\operatorname{rank} K`,T`@1-1`,
 T`La cerniera impedisce le traslazioni. Il primo carrello blocca la rotazione perché dista dal perno. Il rango è tre e gli altri carrelli sono ridondanti. Con un solo carrello si ritrova la trave isostatica.|The pin blocks both translations. The first roller prevents rotation because it is offset from the pin. The rank is three and the other rollers are redundant. One roller gives the statically determinate beam.|La articulación impide las traslaciones. El primer rodillo bloquea el giro porque dista del pivote. El rango es tres y los demás rodillos son redundantes. Con un solo rodillo se recupera la viga isostática.`);
 schema(dir);
 s(2,vin(T`Per $B-A=(a,h)$ calcola il momento in $A$ di una reazione di prova $F(1,k)$.|With $B-A=(a,h)$ find the moment about $A$ of a trial reaction $F(1,k)$.|Para $B-A=(a,h)$ calcula el momento en $A$ de una reacción de prueba $F(1,k)$.`),
 [a,h,'k',F],'4 2 1 5;3 4 2 6;2 3 1 7;5 2 0.5 8;2 5 1.5 4;3 1 1 2','M_{A,F}'+km,(a,h,k,f)=>f*(a*k-h),null,T`@4(@1\cdot @3-@2)`);
 schema({...corpo,frecce:'5,3,6.8,4.08,n'});
 s(2,vin(T`Dato $B-A=(a,h)$, trova il valore di $k$ che lascia libera la rotazione infinitesima.|Given $B-A=(a,h)$, find the value of $k$ leaving infinitesimal rotation free.|Dado $B-A=(a,h)$, halla el valor de $k$ que deja libre el giro infinitesimal.`),
 [a,h],'4 3;3 2;6 3;2 4;5 4;4 5;5 3','k',(a,h)=>h/a,
 T`(-h,a)\cdot(1,k)=0`,T`\dfrac{@2}{@1}`,
 T`La velocità di $B$ per una rotazione unitaria attorno ad $A$ è ortogonale all’asta. Il vincolo diventa inefficace se la normale è parallela all’asta. Per controllo la retta della reazione passa allora per il perno.|For unit rotation the velocity of $B$ about $A$ is perpendicular to the rod. The support becomes ineffective when its normal is parallel to the rod. The reaction line then passes through the pin.|La velocidad de $B$ para un giro unitario alrededor de $A$ es perpendicular a la barra. El vínculo resulta ineficaz si la normal es paralela a la barra. Se comprueba que la recta de reacción pasa por el pivote.`);
 schema({...dir,coppie:'2.5 1.5,1,',etichette:'4.75,3.35,B;2.15,2.1,ℳ'});
 s(3,vin(T`Con $B-A=(a,h)$ agisce una coppia antioraria $\mathcal M$. Calcola la componente orizzontale $H_B$ della reazione.|For $B-A=(a,h)$ a counterclockwise couple $\mathcal M$ acts. Find the horizontal reaction component $H_B$.|Con $B-A=(a,h)$ actúa un par antihorario $\mathcal M$. Halla la componente horizontal $H_B$ de la reacción.`),
 [a,h,'k',C],'5 2 1 12;3 4 1 9;2 2 1.5 8;4 1 0.5 7;3 5 1 12;6 3 1 15',HB,(a,h,k,c)=>c/(h-a*k),null,T`\dfrac{@4}{@2-@1\cdot @3}`);

 parte('carichi','Carichi a tratti e loro risultante|Piecewise loads and their resultant|Cargas por tramos y su resultante',['momento-forza-piana','risultante-carichi']);
 const due={nodi:'A,0,0,-;D,3,0,-;B,8,0',etichette:'-0.3,-0.23,A;2.65,-0.3,D',aste:'A-D;D-B',quote:'A,D,a,1;D,B,b,1'};
 const car=t=>aggiungi(T`Su una trave orizzontale con origine in $A$ e asse $x$ verso destra i carichi sono diretti in basso.|On a horizontal beam with origin at $A$ and $x$ pointing right the loads act downward.|En una viga horizontal con origen en $A$ y eje $x$ hacia la derecha las cargas actúan hacia abajo.`,t);
 const tenda={...due,carichi:'A,D,0,1.4,q;D,B,1.4,0,'};
 schema(tenda);
 s(1,car(T`L’intensità cresce linearmente da zero a $q$ in $D$, poi cala linearmente a zero. Trova il modulo della risultante.|The intensity rises linearly from zero to $q$ at $D$, then falls linearly to zero. Find the resultant magnitude.|La intensidad crece linealmente de cero a $q$ en $D$ y luego baja linealmente a cero. Halla el módulo de la resultante.`),
 [a,b,q],'3 4 6;5 2 4;3 1 9;2 6 3;1 4 5;4 2 7;2 5 8','R:kN',(a,b,q)=>(a+b)*q/2,
 T`R=\int_A^D q(x)\,dx+\int_D^B q(x)\,dx`,T`\dfrac{(@1+@2)\cdot @3}{2}`,
 T`I due triangoli hanno altezza comune. I loro contributi sono $8$ e $20$ in kilonewton. Si verifica il risultato moltiplicando la luce per l’intensità media, pari alla metà di $q$.|The triangles share the same height. Their contributions are $8$ and $20$ kilonewtons. Check by multiplying the span by the average intensity, half of $q$.|Los dos triángulos tienen la misma altura. Sus contribuciones son $8$ y $20$ kilonewtons. Se comprueba multiplicando la luz por la intensidad media, la mitad de $q$.`);
 schema(tenda);
 s(2,car(T`Il carico è lineare a tratti e vale $0,q,0$ in $A,D,B$. Trova la distanza della risultante da $A$.|The piecewise linear load takes values $0,q,0$ at $A,D,B$. Find the distance of the resultant from $A$.|La carga lineal por tramos vale $0,q,0$ en $A,D,B$. Halla la distancia de la resultante a $A$.`),
 [a,b,q],'4 5 6;2 5 3;1 6 5;3 4 8;4 4 3;2 3 6;3 6 4','x_R:m',(a,b,q)=>(2*a+b)/3,
 T`R x_R=\dfrac{qa}{2}\cdot\dfrac{2a}{3}+\dfrac{qb}{2}\left(a+\dfrac b3\right)`,T`\dfrac{2\cdot @1+@2}{3}`,
 T`Sostituiamo le due parti con forze distanti un terzo della rispettiva base dal vertice di carico massimo. Dividiamo il momento in valore assoluto per la risultante. Quando $a=b$ la retta passa per la mezzeria.|Replace each part by a force one third of its base from the peak. Divide the moment magnitude by the resultant. When $a=b$ the line passes through midspan.|Sustituimos cada parte por una fuerza a un tercio de su base desde el pico. Dividimos el módulo del momento por la resultante. Con $a=b$ la recta pasa por el centro del vano.`);
 schema({...due,carichi:'A,D,1.2,0,p;D,B,0,0.9,q'});
 s(2,car(T`L’intensità varia linearmente da $p$ a zero e poi da zero a $q$. Calcola il momento in $D$ positivo antiorario.|Intensity varies linearly from $p$ to zero and then from zero to $q$. Find the moment about $D$, positive counterclockwise.|La intensidad varía linealmente de $p$ a cero y luego de cero a $q$. Halla el momento en $D$, positivo antihorario.`),
 [a,b,p,q],'2 3 4 6;4 2 5 6;3 3 5 5;2 5 6 3;3 4 8 4;5 4 2 6','M_D'+km,(a,b,p,q)=>(p*a*a-q*b*b)/3,null,T`\dfrac{@3\cdot @1^2-@4\cdot @2^2}{3}`);
 schema({...due,carichi:'A,D,0,1.2,p;D,B,0.8,0.8,q'});
 s(3,car(T`L’intensità cresce linearmente da zero a $p$ su $AD$. Quale intensità uniforme $q$ su $DB$ porta la risultante in $D$?|Intensity rises linearly from zero to $p$ on $AD$. Which uniform load $q$ on $DB$ places the resultant at $D$?|La intensidad crece linealmente de cero a $p$ en $AD$. ¿Qué carga uniforme $q$ en $DB$ sitúa la resultante en $D$?`),
 [a,b,p],'4 2 6;3 2 8;2 3 9;5 3 6;4 3 12;3 5 10',q,(a,b,p)=>p*a*a/(3*b*b),null,T`\dfrac{@3\cdot @1^2}{3\cdot @2^2}`);


 parte('aggetti','Carichi sui due aggetti|Loads on twin overhangs|Cargas en dos voladizos',['equilibrio-piano','controllo-reazioni']);
 const sb={nodi:'C,0,0;A,2,0,-;B,7,0,-;D,10,0',etichette:'2.35,0.42,A;6.65,0.42,B',aste:'C-A;A-B;B-D',vincoli:'A,cerniera;B,carrello',quote:'C,A,a,1;A,B,L,1;B,D,b,1'};
 const ponte=t=>stat(T`La trave ha due aggetti e un carrello bilaterale a reazione verticale in $B$. I carichi scendono.|The beam has two overhangs and a bilateral roller with vertical reaction at $B$. Loads act downward.|La viga tiene dos voladizos y un rodillo bilateral de reacción vertical en $B$. Las cargas actúan hacia abajo.`,t);
 const punte='C,0,-1.7,P;D,0,-1.6,Q';
 schema({...sb,forze:punte});
 s(1,ponte(T`Dati $P$ in $C$ e $Q$ in $D$, trova $V_A$.|Given $P$ at $C$ and $Q$ at $D$, find $V_A$.|Dados $P$ en $C$ y $Q$ en $D$, halla $V_A$.`),
 [a,L,b,P,Q],'2 5 1 10 5;1 4 2 6 8;1 6 3 12 9;2 4 2 8 8;1 5 2 5 20;2 6 1 4 12;1 5 2 8 14',VA,(a,l,b,p,q)=>((l+a)*p-b*q)/l,
 T`-LV_A+(L+a)P-bQ=0`,T`\dfrac{(@2+@1)\cdot @4-@3\cdot @5}{@2}`,
 T`Scegliamo il polo in $B$ per eliminare il carrello. I carichi estremi hanno momenti opposti. Dal bilancio verticale si ottiene $V_B=18\,\mathrm{kN}$. Il controllo in $A$ dà $5\cdot18+8-7\cdot14=0$.|Take moments about $B$ to eliminate the roller. The end loads produce opposite moments. Vertical balance gives $V_B=18\,\mathrm{kN}$. Checking about $A$ gives $5\cdot18+8-7\cdot14=0$.|Tomamos momentos en $B$ para eliminar el rodillo. Las cargas extremas dan momentos opuestos. El equilibrio vertical da $V_B=18\,\mathrm{kN}$. El control en $A$ da $5\cdot18+8-7\cdot14=0$.`);
 schema({...sb,carichi:'C,A,0.8,0.8,q',forze:'D,0,-1.6,P'});
 s(2,ponte(T`Con $q$ uniforme su $CA$ e $P$ in $D$, calcola $V_B$.|With uniform $q$ on $CA$ and $P$ at $D$, find $V_B$.|Con $q$ uniforme en $CA$ y $P$ en $D$, calcula $V_B$.`),
 [a,L,b,q,P],'2 5 1 6 8;3 6 2 4 9;1 4 3 8 10;2 4 1 5 6;3 5 2 7 4;2 6 3 3 7',VB,(a,l,b,q,p)=>((l+b)*p-q*a*a/2)/l,null,T`\dfrac{2(@2+@3)\cdot @5-@4\cdot @1^2}{2\cdot @2}`);
 schema({...sb,carichi:'C,A,1.2,0,p;B,D,0,1.2,q'});
 s(2,ponte(T`Agli estremi le intensità sono $p$ e $q$, da sinistra. Calano linearmente fino a zero sugli appoggi. Calcola $V_A$.|From left to right the tip intensities are $p$ and $q$. They fall linearly to zero at the supports. Find $V_A$.|En los extremos las intensidades son $p$ y $q$ de izquierda a derecha. Decrecen linealmente hasta cero en los apoyos. Calcula $V_A$.`),
 [a,L,b,p,q],'2 6 3 6 4;3 4 1 5 8;1 5 2 6 7;2 5 3 7 8;1 4 3 4 9;2 5 2 3 4',VA,(a,l,b,p,q)=>p*a/2+(p*a*a-q*b*b)/(3*l),null,T`\dfrac{@4\cdot @1}{2}+\dfrac{@4\cdot @1^2-@5\cdot @3^2}{3\cdot @2}`);
 schema({...sb,etichette:'1.6,0.4,A;7.4,0.4,B',forze:punte,carichi:'A,B,0.9,0.9,q'});
 s(3,ponte(T`Agiscono $P$ in $C$, $Q$ in $D$ e $q$ uniforme fra gli appoggi. Quale $Q$ uguaglia le reazioni verticali?|Loads are $P$ at $C$, $Q$ at $D$ and uniform $q$ between supports. Which $Q$ equalizes the vertical reactions?|Actúan $P$ en $C$, $Q$ en $D$ y $q$ uniforme entre apoyos. ¿Qué valor de $Q$ iguala las reacciones verticales?`),
 [a,L,b,P,q],'1 4 2 8 4;2 6 3 12 5;3 6 1 6 2;2 4 3 10 6;2 5 1 7 5;1 5 2 9 2;2 6 1 8 3',Q,(a,l,b,p,q)=>p*(2*a+l)/(2*b+l),
 T`P\left(a+\dfrac L2\right)=Q\left(b+\dfrac L2\right)`,T`\dfrac{@4(2\cdot @1+@2)}{2\cdot @3+@2}`,
 T`Prendendo i momenti in mezzeria scompaiono il carico uniforme e le due reazioni uguali. Per controllo, ciascun appoggio porta $18\,\mathrm{kN}$ e i due carichi estremi danno momenti di modulo $40\,\mathrm{kN\,m}$.|About midspan the uniform load and equal reactions cancel. As a check each support carries $18\,\mathrm{kN}$ and the two tip loads give moments of magnitude $40\,\mathrm{kN\,m}$.|En el centro del vano se anulan los momentos de la carga uniforme y de las reacciones iguales. Cada apoyo soporta $18\,\mathrm{kN}$ y las cargas extremas dan momentos de módulo $40\,\mathrm{kN\,m}$.`);

 parte('distacco','Contatto e soglia di distacco|Contact and lift-off threshold|Contacto y umbral de separación',['controllo-reazioni','equilibrio-piano']);
 const rib={nodi:'A,0,0;B,6,0;D,0,3,-',aste:'A-B;A-D',vincoli:barra.vincoli,quote:'A,B,L,1;D,A,h,1.25',etichette:'0.3,3.3,D'};
 const soglia=t=>stat(T`La squadra ha perno in $A$ e appoggio liscio unilaterale in $B$ su piano orizzontale. In $D$ agisce $F$ verso sinistra.|The bracket has a pin at $A$ and smooth unilateral support at $B$ on a horizontal plane. At $D$ a force $F$ acts leftward.|La escuadra tiene pivote en $A$ y apoyo liso unilateral en $B$ sobre plano horizontal. En $D$ actúa $F$ hacia la izquierda.`,t);
 const fd='D,-1.6,0,F',pp='3 0,0,-1.6,P';
 schema({...rib,forze:fd+';'+pp});
 s(1,soglia(T`Con $P$ verso il basso nel punto medio di $AB$ trova $V_B$ finché permane il contatto.|With $P$ downward at the midpoint of $AB$ find $V_B$ while contact persists.|Con $P$ hacia abajo en el centro de $AB$ halla $V_B$ mientras exista contacto.`),
 [L,h,F,P],'6 2 3 12;4 2 6 8;5 1 5 8;6 3 4 4;4 1 8 10;5 2 6 14;6 2 9 10',VB,(l,h,f,p)=>p/2-h*f/l,
 T`LV_B+Fh-P\dfrac L2=0`,T`\dfrac{@4}{2}-\dfrac{@2\cdot @3}{@1}`,
 T`La forza orizzontale tende a sollevare l’estremità destra. La reazione resta positiva, quindi il contatto è possibile. Le altre componenti sono $H_A=9\,\mathrm{kN}$ e $V_A=8\,\mathrm{kN}$, in accordo con il bilancio delle forze.|The horizontal force tends to lift the right end. The reaction stays positive so contact is possible. The other components are $H_A=9\,\mathrm{kN}$ and $V_A=8\,\mathrm{kN}$, consistent with force balance.|La fuerza horizontal tiende a levantar el extremo derecho. La reacción sigue siendo positiva y permite el contacto. Las otras componentes son $H_A=9\,\mathrm{kN}$ y $V_A=8\,\mathrm{kN}$, de acuerdo con el equilibrio de fuerzas.`);
 schema({...rib,forze:fd,carichi:'A,B,0,1.4,q'});
 s(2,soglia(T`Il carico discendente cresce linearmente da zero in $A$ a $q$ in $B$. Trova la massima $F$ compatibile con il contatto.|The downward load grows linearly from zero at $A$ to $q$ at $B$. Find the largest $F$ compatible with contact.|La carga descendente crece linealmente desde cero en $A$ hasta $q$ en $B$. Halla la máxima $F$ compatible con el contacto.`),
 [L,h,q],'6 3 5;4 2 6;5 2 3;3 2 8;4 1.5 9;6 2 3','F_{\\max}:kN',(l,h,q)=>q*l*l/(3*h),null,T`\dfrac{@3\cdot @1^2}{3\cdot @2}`);
 schema({...rib,forze:fd,carichi:'A,B,0.9,0.9,q'});
 s(2,soglia(T`Con $q$ uniforme verso il basso su $AB$ trova l’altezza limite $h$ oltre cui si perde il contatto.|With uniform $q$ downward on $AB$ find the limiting height $h$ beyond which contact is lost.|Con $q$ uniforme hacia abajo sobre $AB$ halla la altura límite $h$ por encima de la cual se pierde el contacto.`),
 [L,q,F],'4 3 8;6 2 12;5 4 10;4 5 16;6 3 18;3 3 6',h,(l,q,f)=>q*l*l/(2*f),null,T`\dfrac{@2\cdot @1^2}{2\cdot @3}`);
 schema({...rib,forze:fd+';'+pp,coppie:'4.6 0,1,ℳ'});
 s(3,soglia(T`Una coppia antioraria $\mathcal M$ agisce sulla base. Qual è la minima zavorra di peso $P$ in mezzeria di $AB$ che evita il sollevamento?|A counterclockwise couple $\mathcal M$ acts on the base. Find the minimum ballast weight $P$ at midspan of $AB$ to prevent lift-off.|Un par antihorario $\mathcal M$ actúa sobre la base. ¿Qué peso mínimo $P$ de lastre en el centro de $AB$ evita el levantamiento?`),
 [L,h,F,C],'6 2 5 8;4 3 6 4;5 2 7 6;4 2 6 14;6 3 7 9;3 1 4 5;4 2 7 6','P_{\\min}:kN',(l,h,f,c)=>2*(c+f*h)/l,
 T`\begin{cases}V_B=0\\Fh+\mathcal M-P\dfrac L2=0\end{cases}`,T`\dfrac{2(@3\cdot @2+@4)}{@1}`,
 T`Alla soglia la reazione destra si annulla. La zavorra contrasta entrambi i contributi antiorari. Una riduzione di peso richiederebbe una forza di richiamo verso il basso, impossibile per il contatto semplice.|At the threshold the right reaction vanishes. The ballast counters both counterclockwise moments. Less weight would require a downward pull that a simple support cannot provide.|En el límite se anula la reacción derecha. El lastre compensa ambos momentos antihorarios. Un peso menor exigiría una tracción hacia abajo que el apoyo simple no puede ejercer.`);


 parte('parete','Carrello contro una parete|Roller against a wall|Rodillo contra una pared',['equilibrio-piano','vincoli-piani']);
 const telaio={nodi:'A,0,0;D,0,3,-;B,6,3,-',aste:'A-D;D-B',vincoli:'A,cerniera;B,carrello,0',etichette:'0.3,2.7,D;5.65,2.65,B',quote:'D,A,h,1;0 0,6 0,L,1',tratteggi:'6,3 6,0'};
 const muro=t=>stat(T`Il telaio ha perno in $A$, nodo rigido in $D$ e carrello bilaterale orizzontale in $B$.|The frame has a pin at $A$, rigid joint at $D$ and bilateral roller with horizontal reaction at $B$.|El marco tiene pivote en $A$, nudo rígido en $D$ y rodillo bilateral con reacción horizontal en $B$.`,t);
 schema({...telaio,carichi:'D,B,0.9,0.9,q'});
 s(1,muro('Con $q$ uniforme in giù su $DB$ ricava $H_B$.|For uniform $q$ downward on $DB$ find $H_B$.|Con $q$ uniforme hacia abajo sobre $DB$ halla $H_B$.'),
 [L,h,q],'5 2 4;4 2 5;6 3 6;4 4 3;3 2 4;5 3 6;6 2 4',HB,(l,h,q)=>-q*l*l/(2*h),
 T`-hH_B-qL\dfrac L2=0`,T`-\dfrac{@3\cdot @1^2}{2\cdot @2}`,
 T`Il polo in $A$ elimina il perno. Il carico dà momento orario e il carrello spinge a sinistra. Risultano anche $H_A=36\,\mathrm{kN}$ e $V_A=24\,\mathrm{kN}$, che chiudono il poligono delle forze.|Taking moments at $A$ eliminates the pin. The loading acts clockwise and the roller pushes left. We also obtain $H_A=36\,\mathrm{kN}$ and $V_A=24\,\mathrm{kN}$, closing the force polygon.|Tomar momentos en $A$ elimina el pivote. La carga da momento horario y el rodillo empuja a la izquierda. Se obtienen $H_A=36\,\mathrm{kN}$ y $V_A=24\,\mathrm{kN}$, que cierran el polígono de fuerzas.`);
 schema({...telaio,forze:'0 1.5,1.4,0,F;B,0,-1.7,P',quote:'D,A,h,2;0 0,6 0,L,1'});
 s(2,muro('Agiscono $F$ a destra a metà di $AD$ e $P$ in basso in $B$. Trova $H_A$.|Loads are $F$ rightward halfway up $AD$ and $P$ downward at $B$. Find $H_A$.|Actúan $F$ a la derecha a media altura de $AD$ y $P$ hacia abajo en $B$. Halla $H_A$.'),
 [L,h,F,P],'4 3 6 9;6 3 4 8;5 2 7 6;4 4 12 6;5 4 10 3;3 2 6 4',HA,(l,h,f,p)=>p*l/h-f/2,null,T`\dfrac{@4\cdot @1}{@2}-\dfrac{@3}{2}`);
 schema({...telaio,carichi:'D,B,1.3,0,q',coppie:'0 1.5,1,ℳ'});
 s(2,muro(T`Il carico in giù cala linearmente da $q$ in $D$ a zero in $B$. Trova la coppia $\mathcal M$ che scarica il carrello.|The downward load falls linearly from $q$ at $D$ to zero at $B$. Find the couple $\mathcal M$ unloading the roller.|La carga descendente decrece linealmente desde $q$ en $D$ a cero en $B$. Halla el par $\mathcal M$ que descarga el rodillo.`),
 [L,h,q],'6 2 7;5 3 3;3 4 5;4 1 3;5 4 6;4 2 8',C,(l,h,q)=>q*l*l/6,null,T`\dfrac{@3\cdot @1^2}{6}`);
 schema({...telaio,carichi:'D,B,0.8,0.8,q',coppie:'0 1.5,1,ℳ'});
 s(3,muro(T`Agiscono $q$ uniforme in basso su $DB$ e una coppia antioraria $\mathcal M$. Ricava $h$ dalla reazione assegnata $H_B$.|Uniform $q$ downward on $DB$ and a counterclockwise couple $\mathcal M$ act. Determine $h$ from the given $H_B$.|Actúan $q$ uniforme hacia abajo en $DB$ y un par antihorario $\mathcal M$. Halla $h$ a partir de la reacción dada $H_B$.`),
 [L,q,C,HB],'4 3 6 -6;6 2 12 -8;5 4 10 -10;4 2 22 3;6 3 18 -12;3 4 24 2;4 6 12 -9',h,(l,q,c,v)=>(c-q*l*l/2)/v,
 T`hH_B=\mathcal M-\dfrac{qL^2}{2}`,T`\dfrac{2\cdot @3-@2\cdot @1^2}{2\cdot @4}`,
 T`L’altezza è il braccio della reazione orizzontale. Il carico prevale sulla coppia e richiede una reazione negativa. Il controllo dei momenti in $A$ dà $12+4\cdot9-48=0$ in unità coerenti.|Height is the horizontal reaction’s lever arm. The load outweighs the couple and requires a negative reaction. Checking moments at $A$ gives $12+4\cdot9-48=0$ in consistent units.|La altura es el brazo de la reacción horizontal. Predomina la carga y se requiere una reacción negativa. El control de momentos en $A$ da $12+4\cdot9-48=0$ en unidades coherentes.`);

 parte('snodo','Carichi ai lati di uno snodo|Loads on either side of a hinge|Cargas a ambos lados de una articulación',['cerniera-interna','equilibrio-piano']);
 const gen={...due,vincoli:'A,incastro,180;B,carrello',cerniere:'D',nodi:'A,0,0,-;D,3,0,-;B,8,0',etichette:'2.65,0.45,D'};
 const ger=t=>stat('In $D$ la mensola $AD$ sostiene con una cerniera la campata $DB$ su carrello verticale bilaterale. I carichi scendono.|At $D$ cantilever $AD$ supports span $DB$ via a hinge. The roller reacts vertically in either direction. Loads act downward.|En $D$ el voladizo $AD$ sostiene mediante una articulación el tramo $DB$ sobre rodillo vertical bilateral. Las cargas son descendentes.',t);
 schema({...gen,carichi:'D,B,1.4,0,q',etichette:'-0.33,0.44,A;2.55,0.45,D'});
 s(1,ger('Il carico cala linearmente da $q$ in $D$ a zero in $B$. Trova $V_B$.|The load falls linearly from $q$ at $D$ to zero at $B$. Find $V_B$.|La carga baja linealmente de $q$ en $D$ a cero en $B$. Halla $V_B$.'),
 [a,b,q],'3 6 4;2 4 6;4 3 8;2 5 9;3 4 7;2 6 6',VB,(a,b,q)=>q*b/6,null,T`\dfrac{@3\cdot @2}{6}`);
 schema({...gen,carichi:'A,D,0.7,0.7,p;D,B,0,1.3,q',etichette:'-0.33,0.44,A;3.3,0.55,D'});
 s(2,ger('Agiscono $p$ uniforme su $AD$ e un carico crescente linearmente da zero in $D$ a $q$ in $B$. Trova $V_A$.|Uniform $p$ acts on $AD$ and a load rises linearly from zero at $D$ to $q$ at $B$. Find $V_A$.|Actúan $p$ uniforme en $AD$ y una carga creciente linealmente desde cero en $D$ hasta $q$ en $B$. Halla $V_A$.'),
 [a,b,p,q],'2 6 5 9;3 5 6 4;4 3 4 6;2 4 8 3;3 6 5 6;4 5 8 6;3 6 4 9',VA,(a,b,p,q)=>a*p+b*q/6,
 T`bY_D=\dfrac{qb}{2}\cdot\dfrac b3,\qquad V_A=pa+Y_D`,T`@1\cdot @3+\dfrac{@2\cdot @4}{6}`,
 T`I momenti in $B$ danno la spinta verticale della cerniera sulla campata. La mensola riceve la forza opposta. Con $V_B=18\,\mathrm{kN}$ le reazioni sommano $39\,\mathrm{kN}$ come i carichi.|Moments at $B$ give the upward hinge force on the span. The cantilever receives the opposite force. With $V_B=18\,\mathrm{kN}$ the reactions total $39\,\mathrm{kN}$, equal to the loads.|Los momentos en $B$ dan la fuerza vertical de la articulación sobre el tramo. El voladizo recibe la opuesta. Con $V_B=18\,\mathrm{kN}$ las reacciones suman $39\,\mathrm{kN}$ como las cargas.`);
 schema({...gen,carichi:'A,D,0,1.3,p;D,B,0.8,0.8,q',etichette:'-0.33,0.44,A;2.6,-0.36,D'});
 s(2,ger('Il carico sale linearmente da zero in $A$ a $p$ in $D$. Su $DB$ agisce $q$ uniforme. Trova $M_A$.|The load rises linearly from zero at $A$ to $p$ at $D$. On $DB$ uniform $q$ acts. Find $M_A$.|La carga crece linealmente de cero en $A$ a $p$ en $D$. En $DB$ actúa $q$ uniforme. Halla $M_A$.'),
 [a,b,p,q],'2 4 6 5;3 6 7 4;4 3 3 6;2 5 6 8;3 4 6 3;2 6 8 5','M_A'+km,(a,b,p,q)=>p*a*a/3+a*q*b/2,null,T`\dfrac{@3\cdot @1^2}{3}+\dfrac{@1\cdot @4\cdot @2}{2}`);
 schema({...gen,carichi:'A,D,0.8,0.8,q',forze:'5.5 0,0,-1.6,P',etichette:'-0.33,0.44,A;3.4,0.4,D'});
 s(3,ger('Con $q$ uniforme su $AD$ e $P$ in mezzeria di $DB$ risali a $P$ dal momento di incastro $M_A$.|For uniform $q$ on $AD$ and $P$ at midspan of $DB$ infer $P$ from the fixed-end reaction moment $M_A$.|Con $q$ uniforme sobre $AD$ y $P$ en el centro de $DB$ deduce $P$ del momento de empotramiento $M_A$.'),
 [a,b,q,'M_A'+km],'2 6 4 18;3 5 2 21;4 5 3 40;2 5 6 24;3 6 4 36;4 6 5 60;3 4 2 27',P,(a,b,q,m)=>2*m/a-q*a,
 T`M_A=q\dfrac{a^2}{2}+a\dfrac P2`,T`\dfrac{2\cdot @4}{@1}-@3\cdot @1`,
 T`La simmetria della campata portata assegna metà forza alla cerniera. Sottraiamo dal momento assegnato quello dovuto al carico sulla mensola. Verifichiamo sull’insieme in $A$ con $27+7\cdot6-9-5\cdot12=0$.|Span symmetry assigns half the load to the hinge. Subtract the cantilever load moment from the given moment. Check the assembly about $A$ with $27+7\cdot6-9-5\cdot12=0$.|La simetría del tramo asigna media fuerza a la articulación. Restamos del momento dado el debido a la carga del voladizo. Comprobamos el conjunto en $A$ con $27+7\cdot6-9-5\cdot12=0$.`);
}
