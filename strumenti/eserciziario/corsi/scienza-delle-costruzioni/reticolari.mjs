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

 const assi=t=>aggiungi('Reticolare piana con cerniere ideali, aste senza peso e carichi nodali. Trazione positiva, compressione negativa.|Planar truss with ideal pins, weightless members and joint loads. Tension is positive and compression negative.|Cercha plana con articulaciones ideales, barras sin peso y cargas nodales. Tracción positiva y compresión negativa.',t);
 parte('pannelli','Pannelli e stabilità geometrica|Panels and geometric stability|Paneles y estabilidad geométrica',['stabilita-reticolare','compatibilita-reticolare']);
 const pan={nodi:'A,0,0;B,3,0;C,6,0;D,0,2;E,3,2;F,6,2',aste:'A-B;B-C;A-D;B-E;C-F;D-E;E-F',vincoli:'A,cerniera;C,carrello',reticolare:1,nomi:0};
 const rete=t=>aggiungi(T`Una fila di $n$ pannelli rettangolari incernierati ha correnti orizzontali e montanti comuni. Lo schema mostra due pannelli. Cerniera e carrello verticale sono agli estremi inferiori della fila.|A row of $n$ pin-jointed rectangular panels has horizontal chords and shared posts. Two panels are shown. A pin and a vertical roller support the bottom ends of the row.|Una fila de $n$ paneles rectangulares articulados tiene cordones horizontales y montantes comunes. Se muestran dos paneles. Hay una articulación y un rodillo vertical en los extremos inferiores de la fila.`,t);
 schema(pan);
 s(1,rete('Senza diagonali quante aste ci sono?|How many members are there without diagonals?|¿Cuántas barras hay sin diagonales?'),
 ['n'],'2;3;5;6;8;10;4','m',n=>3*n+1,
 T`m=n+n+(n+1)`,T`3\cdot @1+1`,
 T`Ciascun corrente contiene quattro aste. I montanti sono cinque, contando anche quelli di estremità. Per controllo, partendo dal primo rettangolo con quattro aste, ogni nuovo pannello ne aggiunge tre.|Each chord has four members. There are five posts including the end posts. As a check the first rectangle has four members and each extra panel adds three.|Cada cordón tiene cuatro barras. Hay cinco montantes incluidos los extremos. Como comprobación, el primer rectángulo tiene cuatro barras y cada panel adicional añade tres.`);
 schema({...pan,aste:pan.aste+';A-E;B-F'});
 s(2,rete('Ogni pannello ha una diagonale. Quante incognite scalari si contano fra sforzi e reazioni?|Each panel has one diagonal. Count all scalar unknowns in member forces and reactions.|Cada panel tiene una diagonal. Cuenta las incógnitas escalares de esfuerzos y reacciones.'),
 ['n'],'12;17;11;20;15;25','m+r',n=>4*n+4,null,T`4\cdot @1+4`);
 schema({...pan,aste:pan.aste+';A-E'});
 s(2,rete(T`In $d$ pannelli è presente una diagonale per pannello. Quante diagonali occorre ancora aggiungere per triangolare la fila?|In $d$ panels one diagonal per panel is present. How many more are required to triangulate the row?|En $d$ paneles hay una diagonal por panel. ¿Cuántas diagonales más faltan para triangular la fila?`),
 ['n','d'],'4 2;5 1;6 4;7 2;9 5;10 3','k',(n,d)=>n-d,null,T`@1-@2`);
 schema({...pan,aste:pan.aste+';A-E;B-F;D-B'});
 s(3,rete(T`Tutti i pannelli hanno una diagonale e $d$ hanno anche la seconda, senza nodo all’incrocio. Trova il rango della matrice di equilibrio completa.|All panels have one diagonal and $d$ have a second, without a joint at the crossing. Find the rank of the full equilibrium matrix.|Todos los paneles tienen una diagonal y $d$ tienen también la segunda, sin nudo en el cruce. Halla el rango de la matriz de equilibrio completa.`),
 ['n','d'],'2 1;3 2;5 3;6 2;7 4;8 5;4 1','r_K',(n,d)=>4*(n+1),
 T`j=2(n+1),\qquad \operatorname{rank} K=2j`,T`4(@1+1)`,
 T`La prima diagonale blocca il moto di ciascun quadrilatero e gli appoggi eliminano i moti rigidi globali. Tutte le righe sono indipendenti. Le seconde diagonali aggiungono colonne ridondanti. Qui si hanno $21$ colonne per $20$ righe.|The first diagonal braces each panel and the supports eliminate global rigid motions. All rows are independent. Extra diagonals add redundant columns. There are $21$ columns for $20$ rows here.|La primera diagonal rigidiza cada panel y los apoyos impiden los movimientos rígidos globales. Todas las filas son independientes. Las segundas diagonales añaden columnas redundantes. Hay $21$ columnas para $20$ filas.`);

 parte('compatibilita','Proiezioni degli spostamenti nodali|Projections of joint displacements|Proyecciones de desplazamientos nodales',['compatibilita-reticolare','aste-due-forze']);
 const x='u_x:mm',y='u_y:mm',dl=T`\delta L:mm`;
 const incl={nodi:'A,0,0;B,4,3,-',aste:'A-B',reticolare:1,quote:'A,4 0,a,1;4 0,B,h,1',tratteggi:'4,0 4,3',etichette:'3.73,3.3,B'};
 const pro=t=>aggiungi(T`L’asta incernierata $AB$ sale verso destra. Per piccoli spostamenti indica con $(u_x,u_y)$ lo spostamento di $B$ rispetto ad $A$.|The pin-ended member $AB$ rises to the right. For small displacements let $(u_x,u_y)$ denote the displacement of $B$ relative to $A$.|La barra articulada $AB$ sube hacia la derecha. Para pequeños desplazamientos, $(u_x,u_y)$ indica el desplazamiento de $B$ respecto a $A$.`,t);
 schema({...incl,frecce:'4,3,5.5,3,u_x'});
 s(1,pro(T`Per $u_y=0$ trova l’allungamento al primo ordine.|For $u_y=0$ find the first-order extension.|Para $u_y=0$ halla el alargamiento de primer orden.`),
 [a,h,x],'3 4 5;4 3 2;6 8 3;8 6 1;5 12 4;12 5 2;4 3 5',dl,(a,h,x)=>a*x/Math.hypot(a,h),
 T`\delta L=\mathbf e_{AB}\cdot(u_x,0)`,T`\dfrac{@1\cdot @3}{\sqrt{@1^2+@2^2}}`,
 T`Dividiamo la proiezione orizzontale per la lunghezza iniziale per ottenere il coseno direttore. L’allungamento è positivo e inferiore allo spostamento assegnato. Per una barra orizzontale i due valori coincidono.|Divide the horizontal projection by the original length to obtain the direction cosine. Extension is positive and smaller than the given displacement. For a horizontal bar the two values coincide.|Dividimos la proyección horizontal por la longitud inicial para obtener el coseno director. El alargamiento es positivo y menor que el desplazamiento dado. Para una barra horizontal ambos coinciden.`);
 schema(incl);
 s(2,pro('Calcola la variazione di lunghezza al primo ordine con segno positivo per allungamento.|Calculate the first-order length change, positive for extension.|Calcula la variación de longitud de primer orden, positiva para alargamiento.'),
 [a,h,x,y],'4 3 1 -3;3 4 2 3;8 6 -4 2;6 8 -1 -2;5 12 1 1;12 5 -2 1',dl,(a,h,x,y)=>(a*x+h*y)/Math.hypot(a,h),null,T`\dfrac{@1\cdot @3+@2\cdot @4}{\sqrt{@1^2+@2^2}}`);
 schema(incl);
 s(2,pro('Quale componente $u_y$ conserva la lunghezza al primo ordine?|Which component $u_y$ preserves length to first order?|¿Qué componente $u_y$ conserva la longitud en primer orden?'),
 [a,h,x],'2 3 6;4 6 3;6 3 -2;5 4 4;3 5 -3;6 4 2',y,(a,h,x)=>-a*x/h,null,T`-\dfrac{@1\cdot @3}{@2}`);
 schema(incl);
 s(3,pro(T`Da $u_x$ e dall’allungamento misurato $\delta L$ ricava $u_y$ al primo ordine.|From $u_x$ and measured extension $\delta L$ find $u_y$ to first order.|A partir de $u_x$ y del alargamiento medido $\delta L$, halla $u_y$ en primer orden.`),
 [a,h,x,dl],'3 4 1 2;4 3 2 1;6 8 2 -1;8 6 -1 3;3 4 -2 -1;4 3 -2 2;3 4 2 2',y,(a,h,x,d)=>(d*Math.hypot(a,h)-a*x)/h,
 T`au_x+hu_y=\delta L\sqrt{a^2+h^2}`,T`\dfrac{@4\sqrt{@1^2+@2^2}-@1\cdot @3}{@2}`,
 T`Portiamo al secondo membro la parte dovuta allo spostamento orizzontale e dividiamo per l’altezza. Usiamo metri per entrambe le dimensioni geometriche. Per verifica, proiettando $(2,1)$ in millimetri sulla diagonale otteniamo $2\,\mathrm{mm}$.|Move the horizontal contribution to the right and divide by the height. Use meters for both geometric dimensions. As a check, projecting $(2,1)$ in millimeters onto the diagonal gives $2\,\mathrm{mm}$.|Pasamos al segundo miembro la contribución horizontal y dividimos por la altura. Usamos metros para las dos dimensiones geométricas. Al proyectar $(2,1)$ en milímetros sobre la diagonal se obtienen $2\,\mathrm{mm}$.`);


 parte('due-carichi','Triangolo con due carichi in sommità|Triangle with two apex loads|Triángulo con dos cargas en la cima',['metodo-dei-nodi','aste-due-forze']);
 const tri={nodi:'A,0,0;B,8,0;C,3,3,-',aste:'A-B;A-C;C-B',vincoli:'A,cerniera;B,carrello',reticolare:1,quote:'A,3 0,a,1;3 0,B,b,1;8 0,8 3,h,1',tratteggi:'3,0 3,3 8,3',forze:'C,0,-1.7,P;C,1.5,0,F',etichette:'3.35,3.32,C'};
 const tr=t=>assi(aggiungi('Il carrello in $B$ reagisce verticalmente in entrambi i versi. Sul nodo $C$ agiscono $P$ verso il basso e $F$ verso destra.|The roller at $B$ reacts vertically in either direction. Joint $C$ carries $P$ downward and $F$ rightward.|El rodillo en $B$ reacciona verticalmente en ambos sentidos. Sobre el nudo $C$ actúan $P$ hacia abajo y $F$ hacia la derecha.',t));
 const len=T`\sqrt{@1^2+@3^2}`;
 schema(tri);
 s(1,tr('Calcola la reazione verticale in $B$, positiva verso l’alto.|Find the vertical reaction at $B$, positive upward.|Calcula la reacción vertical en $B$, positiva hacia arriba.'),
 [a,b,h,P,F],'3 4 2 10 5;2 3 2 12 4;4 2 3 9 6;3 5 4 16 8;2 4 3 12 6;4 3 2 14 7;2 4 3 15 6',VB,(a,b,h,p,f)=>(a*p+h*f)/(a+b),
 T`(a+b)V_B-aP-hF=0`,T`\dfrac{@1\cdot @4+@3\cdot @5}{@1+@2}`,
 T`I carichi producono entrambi momento orario in $A$. La reazione destra deve salire. La sinistra vale $7\,\mathrm{kN}$ e i momenti in $B$ danno $-6\cdot7+4\cdot15-3\cdot6=0$.|Both loads turn clockwise about $A$. The right reaction must point up. The left one is $7\,\mathrm{kN}$ and moments at $B$ give $-6\cdot7+4\cdot15-3\cdot6=0$.|Ambas cargas producen momento horario en $A$. La reacción derecha apunta hacia arriba. La izquierda vale $7\,\mathrm{kN}$ y los momentos en $B$ dan $-6\cdot7+4\cdot15-3\cdot6=0$.`);
 schema(tri);
 s(2,tr('Calcola $N_{AC}$.|Find $N_{AC}$.|Halla $N_{AC}$.'),
 [a,b,h,P,F],'3 5 4 12 6;4 2 3 6 8;3 2 4 8 4;4 5 3 15 10;6 4 8 16 12;3 4 4 10 4','N_{AC}:kN',(a,b,h,p,f)=>(f*h-b*p)*Math.hypot(a,h)/(h*(a+b)),null,T`\dfrac{(@5\cdot @3-@2\cdot @4)`+len+T`}{@3(@1+@2)}`);
 schema(tri);
 s(2,tr('Quale intensità $F$ scarica l’asta $AC$?|Which magnitude $F$ unloads member $AC$?|¿Qué valor de $F$ descarga la barra $AC$?'),
 [a,b,h,P],'2 3 4 8;3 4 3 12;4 5 2 6;4 3 2 8;3 5 4 12;5 4 2 10;3 4 2 10',F,(a,b,h,p)=>p*b/h,
 T`N_{AC}=0\ \Longrightarrow\ hF=bP`,T`\dfrac{@2\cdot @4}{@3}`,
 T`Resta una sola asta attiva in $C$. La risultante dei carichi segue la direzione di $CB$ e comprime l’asta. La reazione verticale sinistra si annulla, come conferma l’equilibrio del nodo $A$.|Only one active member remains at $C$. The resultant follows $CB$ and compresses the member. The left vertical reaction vanishes, consistent with equilibrium at joint $A$.|Solo queda una barra activa en $C$. La resultante sigue la dirección de $CB$ y comprime la barra. La reacción vertical izquierda se anula, como confirma el equilibrio del nudo $A$.`);
 schema(tri);
 s(3,tr('Trova lo sforzo nel tirante orizzontale $AB$.|Find the force in horizontal tie $AB$.|Halla el esfuerzo del tirante horizontal $AB$.'),
 [a,b,h,P,F],'3 4 3 8 6;4 2 4 12 10;5 3 2 10 4;2 5 3 9 8;4 4 3 15 5;2 3 4 10 8','N_{AB}:kN',(a,b,h,p,f)=>b*(a*p+h*f)/(h*(a+b)),null,T`\dfrac{@2(@1\cdot @4+@3\cdot @5)}{@3(@1+@2)}`);

 parte('pannello','Aste scariche e cambio di carico|Zero-force members under changing loads|Barras sin esfuerzo y cambio de carga',['aste-scariche','metodo-dei-nodi']);
 const cell={nodi:'A,0,0;B,5,0,-;C,5,3,-;D,0,3,-',aste:'A-B;B-C;C-D;D-A;A-C',reticolare:1,vincoli:'A,cerniera;B,carrello',quote:'A,B,a,1;B,C,h,1',etichette:'0.3,2.7,D;5.36,3.2,C;4.7,0.35,B'};
 const f='D,1.5,0,F',pd='D,0,-1.5,P',qc='C,0,-1.5,Q';
 const pane=t=>assi(aggiungi('Il pannello rettangolare ha cerniera in $A$ e carrello verticale bilaterale in $B$.|The rectangular panel has a pin at $A$ and bilateral vertical roller at $B$.|El panel rectangular tiene articulación en $A$ y rodillo vertical bilateral en $B$.',t));
 schema({...cell,forze:pd+';'+qc});
 s(1,pane('Con $P$ in basso in $D$ e $Q$ in basso in $C$ trova $N_{AD}$ riconoscendo prima l’asta scarica in $D$.|With $P$ downward at $D$ and $Q$ downward at $C$ find $N_{AD}$ by first identifying the unloaded member at $D$.|Con $P$ hacia abajo en $D$ y $Q$ hacia abajo en $C$ halla $N_{AD}$ identificando primero la barra sin esfuerzo en $D$.'),
 [P,Q],'8 10;5 14;15 6;10 12;18 9;6 6;12 9','N_{AD}:kN',(p,q)=>-p,
 T`\begin{cases}N_{DC}=0\\-N_{AD}-P=0\end{cases}`,T`-@1`,
 T`In $D$ una sola asta ha componente orizzontale, quindi è scarica. Il montante deve spingere verso l’alto e lavora in compressione. Cambiare il carico nell’altro nodo lascia invariato il risultato.|At $D$ only one member has a horizontal component, so it is unloaded. The post must push upward and is in compression. Changing the load at the other joint leaves this result unchanged.|En $D$ una sola barra tiene componente horizontal, por lo que queda descargada. El montante empuja hacia arriba y trabaja a compresión. Cambiar la carga del otro nudo deja el resultado invariable.`);
 schema({...cell,forze:f+';'+qc});
 s(2,pane('Con $F$ a destra in $D$ e $Q$ in basso in $C$, calcola $N_{AC}$.|With $F$ rightward at $D$ and $Q$ downward at $C$, find $N_{AC}$.|Con $F$ a la derecha en $D$ y $Q$ hacia abajo en $C$, calcula $N_{AC}$.'),
 [a,h,F,Q],'4 3 12 8;3 4 9 5;8 6 10 6;6 8 12 3;5 12 10 2;12 5 6 9','N_{AC}:kN',(a,h,f,q)=>f*Math.hypot(a,h)/a,null,T`\dfrac{@3\sqrt{@1^2+@2^2}}{@1}`);
 schema({...cell,forze:f+';'+pd});
 s(2,pane('In $D$ agiscono $F$ a destra e $P$ in basso. Quale $F$ rende nulla la reazione verticale in $A$?|At $D$ loads are $F$ rightward and $P$ downward. Which $F$ gives zero vertical reaction at $A$?|En $D$ actúan $F$ hacia la derecha y $P$ hacia abajo. ¿Qué $F$ anula la reacción vertical en $A$?'),
 [a,h,P],'3 2 10;5 3 12;4 3 9;6 2 5;4 4 14;3 4 12',F,(a,h,p)=>a*p/h,null,T`\dfrac{@1\cdot @3}{@2}`);
 schema({...cell,forze:f+';'+qc});
 s(3,pane('Agiscono $F$ a destra in $D$ e $Q$ in basso in $C$. Dallo sforzo $N_{BC}$ ricava $F$.|Loads are $F$ rightward at $D$ and $Q$ downward at $C$. Use force $N_{BC}$ to find $F$.|Actúan $F$ hacia la derecha en $D$ y $Q$ hacia abajo en $C$. A partir de $N_{BC}$ halla $F$.'),
 [a,h,Q,'N_{BC}:kN'],'4 3 6 -12;6 2 10 -15;5 4 8 -16;3 2 6 -10;4 2 14 -18;2 3 4 -16;5 3 8 -14',F,(a,h,q,n)=>-a*(n+q)/h,
 T`V_B=-N_{BC},\qquad aV_B=aQ+hF`,T`-\dfrac{@1(@4+@3)}{@2}`,
 T`Nel nodo $B$ il corrente orizzontale è scarico e il montante equilibra il carrello. La reazione vale $14\,\mathrm{kN}$. Rispetto ad $A$ i carichi danno $40+30=70$ in kilonewton metro, come la reazione in valore assoluto.|At joint $B$ the horizontal chord is unloaded and the post balances the roller. Its reaction is $14\,\mathrm{kN}$. About $A$ the load moments total $40+30=70$ kilonewton meters in magnitude, matching the reaction moment.|En el nudo $B$ el cordón horizontal está descargado y el montante equilibra el rodillo. La reacción vale $14\,\mathrm{kN}$. Respecto a $A$ los momentos de las cargas suman $40+30=70$ kilonewton metro en módulo, igual que el momento de la reacción.`);


 parte('ritter','Taglio di Ritter in una travatura trapezia|Ritter cut in a trapezoidal truss|Corte de Ritter en una cercha trapezoidal',['metodo-delle-sezioni','metodo-dei-nodi']);
 const trap={nodi:'A,0,0;B,3,0,-;C,6,0,-;D,9,0;E,3,2.4,-;F,6,2.4,-',aste:'A-B;B-C;C-D;A-E;B-E;B-F;E-F;C-F;D-F',vincoli:'A,cerniera;D,carrello',reticolare:1,quote:'A,B,a,1;B,C,a,1;C,D,a,1;9 0,9 2.4,h,1',tratteggi:'4.5,-0.5 4.5,3.3;6,2.4 9,2.4',etichette:'2.68,-0.35,B;6.32,-0.35,C;2.65,2.65,E;6.35,2.7,F',forze:'E,0,-1.3,P;F,0,-1.5,Q'};
 const rit=t=>assi(aggiungi(T`Con cerniera in $A$ e carrello verticale in $D$, i carichi $P,Q$ scendono in $E,F$.|With a pin at $A$ and vertical roller at $D$, loads $P,Q$ act downward at $E,F$.|Con articulación en $A$ y rodillo vertical en $D$, las cargas $P,Q$ actúan hacia abajo en $E,F$.`,t));
 schema(trap);
 s(1,rit('Prima del taglio trova $V_A$, positiva in alto.|Before cutting find $V_A$, positive upward.|Antes del corte halla $V_A$, positiva hacia arriba.'),
 [a,P,Q],'3 8 14;4 9 6;2 12 3;5 7 11;3 10 16;2 4 10',VA,(a,p,q)=>(2*p+q)/3,null,T`\dfrac{2\cdot @2+@3}{3}`);
 schema(trap);
 s(2,rit('Con il taglio indicato calcola $N_{EF}$.|Use the indicated cut to find $N_{EF}$.|Con el corte indicado calcula $N_{EF}$.'),
 [a,h,P,Q],'4 3 6 15;3 4 12 6;2 3 9 9;4 2 6 9;3 2 14 8;2 4 12 18;3 2 12 6','N_{EF}:kN',(a,h,p,q)=>-a*(2*p+q)/(3*h),
 T`V_A=\dfrac{2P+Q}{3},\qquad -aV_A-hN_{EF}=0`,T`-\dfrac{@1(2\cdot @3+@4)}{3\cdot @2}`,
 T`Il polo in $B$ elimina diagonale, corrente inferiore e forza in $E$. Il corrente alto è compresso. Sul tronco destro i momenti in $B$ si compensano perché $6\cdot8-3\cdot6-2\cdot15=0$.|Taking moments at $B$ eliminates the diagonal, lower chord and load at $E$. The upper chord is compressed. On the right part moments at $B$ cancel because $6\cdot8-3\cdot6-2\cdot15=0$.|El polo en $B$ elimina la diagonal, el cordón inferior y la carga en $E$. El cordón superior está comprimido. En la parte derecha los momentos en $B$ se compensan porque $6\cdot8-3\cdot6-2\cdot15=0$.`);
 schema(trap);
 s(2,rit('Con i momenti in $F$ trova $N_{BC}$.|Take moments at $F$ to find $N_{BC}$.|Toma momentos en $F$ para hallar $N_{BC}$.'),
 [a,h,P,Q],'3 2 8 14;4 3 9 12;2 4 15 3;5 3 6 6;6 4 10 7;2 3 16 10','N_{BC}:kN',(a,h,p,q)=>a*(p+2*q)/(3*h),null,T`\dfrac{@1(@3+2\cdot @4)}{3\cdot @2}`);
 schema(trap);
 s(3,rit('Proietta il taglio in verticale per determinare $N_{BF}$.|Use vertical equilibrium at the cut to determine $N_{BF}$.|Usa el equilibrio vertical del corte para determinar $N_{BF}$.'),
 [a,h,P,Q],'4 3 15 6;3 4 8 20;6 8 14 8;8 6 9 18;5 12 15 15;4 3 12 15;3 4 18 6','N_{BF}:kN',(a,h,p,q)=>(p-q)*Math.hypot(a,h)/(3*h),
 T`V_A-P+\dfrac{hN_{BF}}{\sqrt{a^2+h^2}}=0`,T`\dfrac{(@3-@4)\sqrt{@1^2+@2^2}}{3\cdot @2}`,
 T`I correnti sono orizzontali, quindi la diagonale deve recuperare la differenza tra $P$ e la reazione sinistra. Servono $4\,\mathrm{kN}$ verso l’alto. Sul tronco destro il controllo è $10-6-4=0$.|The chords are horizontal, so the diagonal carries the difference between $P$ and the left reaction. It must supply $4\,\mathrm{kN}$ upward. On the right part the check is $10-6-4=0$.|Los cordones son horizontales y la diagonal debe compensar la diferencia entre $P$ y la reacción izquierda. Se necesitan $4\,\mathrm{kN}$ hacia arriba. En el tramo derecho el control es $10-6-4=0$.`);

 parte('elasticita','Variazioni elastiche di lunghezza|Elastic length changes|Cambios elásticos de longitud',['variazione-lunghezza','aste-due-forze']);
 const tir={nodi:'A,0,0,-;B,6,0,-',aste:'A-B',reticolare:1,etichette:'0,0.32,A;6,0.32,B',quote:'A,B,L,1',frecce:'0,0,-1.3,0,N;6,0,7.3,0,N'};
 const mat=t=>aggiungi('Aste prismatiche elastiche lineari, piccole deformazioni e sforzo normale costante. La trazione e l’allungamento sono positivi.|Linearly elastic prismatic bars under constant axial force and small strains. Tension and extension are positive.|Barras prismáticas elásticas lineales, pequeñas deformaciones y esfuerzo axial constante. Tracción y alargamiento positivos.',t);
 const E='E:GPa',A='A:mm^2',n='N:kN',dlm=T`\Delta L:mm`;
 schema(tir);
 s(1,mat('Dallo sforzo $N$ e dall’area $A$ calcola la tensione in megapascal.|Given force $N$ and area $A$, find the stress in megapascals.|A partir del esfuerzo $N$ y del área $A$ calcula la tensión en megapascales.'),
 [n,A],'25 500;40 800;36 600;15 300;60 1200;72 900;48 800',T`\sigma:MPa`,(n,A)=>1000*n/A,
 T`\sigma A=N,\qquad 1\,\mathrm{MPa}=1\,\mathrm{N/mm^2}`,T`\dfrac{1000\cdot @1}{@2}`,
 T`Convertiamo lo sforzo in newton perché la sezione è data in millimetri quadrati. Il fattore mille vale per queste unità. Moltiplicando la tensione per l’area si ritrovano $48000\,\mathrm N$.|Convert the force to newtons because the area is given in square millimeters. The factor of one thousand applies to these units. Multiplying stress by area recovers $48000\,\mathrm N$.|Convertimos el esfuerzo a newtons porque la sección se da en milímetros cuadrados. El factor mil corresponde a estas unidades. Al multiplicar tensión por área se recuperan $48000\,\mathrm N$.`);
 schema({...tir,frecce:'-1.3,0,0,0,;7.3,0,6,0,',etichette:'0,0.32,A;6,0.32,B;-1,0.32,N;7,0.32,N'});
 s(2,mat(T`Per il puntone calcola la variazione con segno $\Delta L$ in millimetri dai dati nelle unità indicate.|For the strut find the signed change $\Delta L$ in millimeters using the indicated units.|Para el puntal calcula la variación con signo $\Delta L$ en milímetros con las unidades indicadas.`),
 [n,L,E,A],'-20 4 200 500;-35 3 210 700;-40 2 200 800;-24 5 200 600;-18 2 70 900;-30 3 200 750',dlm,(n,l,e,a)=>1000*n*l/(e*a),null,T`\dfrac{1000\cdot @1\cdot @2}{@3\cdot @4}`);
 schema(tir);
 s(2,mat(T`Nel tirante si misura un allungamento $\Delta L$. Dai dati nelle unità indicate risali allo sforzo $N$ in kilonewton.|The tie shows an extension $\Delta L$. Using the indicated units infer the force $N$ in kilonewtons.|En el tirante se mide un alargamiento $\Delta L$. Con las unidades indicadas deduce el esfuerzo $N$ en kilonewtons.`),
 [L,E,A,dlm],'4 200 800 1;3 210 600 0.5;2 70 900 0.4;5 200 750 1;4 210 600 0.8;3 200 900 0.6',n,(l,e,a,d)=>e*a*d/(1000*l),null,T`\dfrac{@2\cdot @3\cdot @4}{1000\cdot @1}`);
 schema({nodi:'A,0,0,-;B,3,0;C,8,0,-',aste:'A-B;B-C',reticolare:1,quote:'A,B,a,1;B,C,b,1',frecce:'0,0,-1.2,0,N;8,0,9.2,0,N',etichette:'0,0.3,A;8,0.3,C;1.5,0.3,A₀;5.5,0.3,2A₀'});
 s(3,mat(T`Due barre in serie hanno lo stesso modulo $E$ e aree $A_0,2A_0$. Il nodo comune è scarico. Dai dati nelle unità indicate calcola l’allungamento totale in millimetri.|Two bars in series have the same modulus $E$ and areas $A_0,2A_0$. Their joint is unloaded. Using the indicated units find the total extension in millimeters.|Dos barras en serie tienen el mismo módulo $E$ y áreas $A_0,2A_0$. Su nudo común está descargado. Con las unidades indicadas calcula el alargamiento total en milímetros.`),
 [a,b,n,E,'A_0:mm^2'],'2 3 30 200 500;3 4 24 200 600;1 2 20 70 800;4 3 45 210 750;2 4 36 200 900;2 1 18 210 600;2 4 40 200 800',dlm,(a,b,n,e,A)=>1000*n*(a+b/2)/(e*A),
 T`\Delta L=\dfrac{Na}{EA_0}+\dfrac{Nb}{2EA_0}`,T`\dfrac{1000\cdot @3(2\cdot @1+@2)}{2\cdot @4\cdot @5}`,
 T`Il nodo trasmette lo stesso sforzo. In queste unità il prodotto del modulo per l’area è in kilonewton e le lunghezze vanno convertite in millimetri. La barra destra ha lunghezza e area doppie, quindi ciascuna si allunga di $0{,}50\,\mathrm{mm}$.|The joint transfers the same force. With these units modulus times area is in kilonewtons and lengths must be converted to millimeters. The right bar has twice the length and area, so each extends $0{,}50\,\mathrm{mm}$.|El nudo transmite el mismo esfuerzo. En estas unidades el producto del módulo por el área se expresa en kilonewtons y las longitudes se convierten en milímetros. La barra derecha tiene doble longitud y área, así que cada una se alarga $0{,}50\,\mathrm{mm}$.`);
}
