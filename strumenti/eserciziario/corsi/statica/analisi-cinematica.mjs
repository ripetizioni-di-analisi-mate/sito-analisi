export default function(banca){
 const {parte,schema,gruppo,es,guida}=banca,T=String.raw;
 const abbina=(a,b)=>a.split('|').map((x,i)=>x+' '+b.split('|')[i]);
 const val=x=>{
  if(Math.abs(x*100-Math.round(100*x))<1e-8)return String(Math.round(100*x)/100).replace('.','{,}');
  for(let d=3;d<=1000;d++)if(Math.abs(x*d-Math.round(x*d))<1e-8)return (x<0?'-':'')+T`\dfrac{${Math.abs(Math.round(x*d))}}{${d}}`;
  throw Error('Valore non razionale '+x);
 };
 const un=u=>u?T`\,\mathrm{${u}}`:'';
 const s=(lv,testo,nomi,righe,uscita,calcolo,legge,formula,nota)=>{
  gruppo(testo);
  const dati=nomi.split(' ').map(d=>d.split(':')), [res,u]=uscita.split(':');
  const soluzioni=righe.split(';').map(r=>r.split(' ').map(Number));
  if(soluzioni.length!==(nota?7:6))throw Error('Righe mancanti '+nomi);
  soluzioni.forEach((v,j)=>{
   if(v.length!==dati.length)throw Error('Dati incompleti '+nomi);
   const dd=dati.map(([n,x],i)=>n+'='+val(v[i])+un(x));
   const linea=dd.length<4?[dd.join(T`,\quad `)]:[dd.slice(0,2).join(T`,\quad `),dd.slice(2).join(T`,\quad `)];
   const r=res+'='+val(calcolo(...v))+un(u);
   if(j===6){
    const simboli=formula.replace(/@(\d)/g,(_,n)=>dati[n-1][0]);
    const numeri=formula.replace(/@(\d)/g,(_,n)=>v[n-1]<0?'('+val(v[n-1])+')':val(v[n-1]));
    guida(testo,[...linea,...[legge].flat(),res+'='+simboli,res+'='+(u?'('+numeri+')'+un(u):numeri),r],nota);
   }else es(lv,linea.length===1?linea[0]:T`\begin{gathered}${linea.join(T`\\`)}\end{gathered}`,r);
  });
 };

 const m=t=>abbina(T`Nel piano, con corpi rigidi e vincoli lisci bilaterali, considera spostamenti infinitesimi positivi a destra e in alto e rotazioni positive antiorarie.|For planar rigid bodies with frictionless bilateral constraints, take positive infinitesimal displacements rightward and upward and positive rotations counterclockwise.|En el plano, con cuerpos rígidos y vínculos lisos bilaterales, toma positivos los desplazamientos infinitesimales a la derecha y hacia arriba y los giros antihorarios.`,t);
 const trave={nodi:'A,0,0;B,6,0',aste:'A-B',quote:'A,B,L,1'};
 const salita={nodi:'A,0,0;B,5,3',aste:'A-B',quote:'A,5 0,a,1;5 0,B,h,1'};
 const curva={nodi:'A,0,0;D,5,0;B,5,3',aste:'A-D;D-B',quote:'A,D,a,1;D,B,h,1'};
 parte('vincoli','Spostamenti ammessi dagli appoggi|Motions allowed by supports|Desplazamientos permitidos por los apoyos',['vincolo','vincoli-esterni','matrice-cinematica']);
 schema({...salita,vincoli:'A,cerniera'});
 s(1,m(T`La cerniera fissa in $A$ permette alla barra inclinata di ruotare di $\varphi$. Calcola lo spostamento orizzontale di $B$.|The fixed pin at $A$ allows the sloping bar to rotate through $\varphi$. Find the horizontal displacement of $B$.|La articulación fija en $A$ permite a la barra inclinada girar un ángulo $\varphi$. Halla el desplazamiento horizontal de $B$.`),
 T`a:m h:m \varphi:mrad`,'4 3 2;5 2 -3;6 4 1;4 2 -2;7 4 3;5 3 -1;6 3 4','u_B:mm',(a,h,p)=>-h*p,
 T`u_B=u_A-\varphi h,\qquad u_A=v_A=0`,T`-@3\cdot @2`,
 T`La cerniera blocca entrambe le traslazioni. Poiché $B$ è più alto, una rotazione antioraria lo sposta a sinistra. Un milliradiante per un metro dà un millimetro.|The pin prevents both translations. Since $B$ is higher, a counterclockwise rotation moves it to the left. One milliradian times one meter gives one millimeter.|La articulación impide ambas traslaciones. Como $B$ está más alto, un giro antihorario lo desplaza a la izquierda. Un milirradián por un metro da un milímetro.`);
 schema({...trave,vincoli:'B,carrello'});
 s(2,m(T`Il carrello in $B$ scorre in orizzontale. Nota la rotazione della trave orizzontale, trova lo spostamento verticale di $A$.|The roller at $B$ moves horizontally. Given the rotation of the horizontal beam, find the vertical displacement at $A$.|El apoyo móvil en $B$ se desliza horizontalmente. Dado el giro de la viga horizontal, halla el desplazamiento vertical de $A$.`),
 T`L:m \varphi:mrad`,'3 -2;4 1;5 -1;7 2;6 -3;8 3','v_A:mm',(l,p)=>-l*p);
 schema({...curva,vincoli:'B,carrello,0'});
 s(2,m(T`Il carrello in $B$ scorre lungo una parete verticale. Dato $u_A$ del telaio a ginocchio, ricava la rotazione.|The roller at $B$ moves along a vertical wall. Given $u_A$ for the L-shaped frame, find its rotation.|El apoyo móvil en $B$ se desliza por una pared vertical. Dado $u_A$ del pórtico en L, calcula su giro.`),
 'a:m h:m u_A:mm','5 2 6;4 3 -6;7 4 2;6 5 -10;5 4 8;8 6 -3',T`\varphi:mrad`,(a,h,u)=>u/h);
 schema({...curva,vincoli:'B,pendolo,45'});
 s(3,m(T`Una biella in $B$ ha asse parallelo a $(1,1)$. Ricava $v_A$ della squadra rigida dalla rotazione e da $u_A$.|A link at $B$ is parallel to $(1,1)$. Find $v_A$ of the rigid L-shaped frame from its rotation and $u_A$.|Una biela en $B$ tiene eje paralelo a $(1,1)$. Halla $v_A$ de la escuadra rígida a partir del giro y de $u_A$.`),
 T`a:m h:m \varphi:mrad u_A:mm`,'4 2 1 -3;6 3 2 2;5 4 -1 4;4 5 2 -1;7 3 -3 2;6 6 1 -2;5 3 -2 1','v_A:mm',(a,h,p,u)=>-u-p*(a-h),
 T`\begin{cases}u_B=u_A-\varphi h\\v_B=v_A+\varphi a\\u_B+v_B=0\end{cases}`,
 T`-@4-@3(@1-@2)`,T`Lo spostamento di $B$ è perpendicolare alla biella. Le due componenti devono avere somma nulla. Sostituendo le espressioni del moto rigido si ottiene uno spostamento di $A$ verso l’alto.|The displacement of $B$ is perpendicular to the link. Its two components must add up to zero. Substitution of the rigid motion equations gives an upward displacement of $A$.|El desplazamiento de $B$ es perpendicular a la biela. Sus dos componentes deben sumar cero. Al sustituir las ecuaciones del movimiento rígido se obtiene un desplazamiento de $A$ hacia arriba.`);

 parte('conteggio','Vincoli interni e moduli ripetuti|Internal constraints and repeated units|Vínculos internos y módulos repetidos',['vincoli-interni','cerniera-tra-piu-corpi','gradi-di-liberta','maglia-chiusa']);
 const conta=t=>abbina('Conta i vincoli semplici nel piano, includendo quelli dipendenti. La figura, quando presente, mostra un modulo.|Count planar scalar constraints, including dependent ones. Each diagram, where provided, shows one unit.|Cuenta los vínculos simples en el plano, incluidos los dependientes. Cada dibujo, cuando aparece, muestra un módulo.',t);
 schema({nodi:'A,0,0;C,3,0;B,6,0;D,3,2',aste:'A-C;C-B;D-C',cerniere:'C',vincoli:'A,cerniera;B,carrello'});
 s(1,conta(T`In ciascuno di $p$ moduli separati si incontrano in $C$ tre aste rigide incernierate fra loro. All’esterno ci sono una cerniera fissa in $A$ e un carrello in $B$. Trova il totale $s$.|In each of $p$ separate units three rigid bars are pinned together at $C$. The external supports are a fixed pin at $A$ and a roller at $B$. Find the total $s$.|En cada uno de $p$ módulos separados se articulan tres barras rígidas en $C$. Los apoyos externos son una articulación fija en $A$ y un rodillo en $B$. Halla el total $s$.`),
 'p','2;3;5;6;8;9;4','s',p=>7*p,T`s_C=2(3-1)=4,\qquad s_A+s_B=2+1`,T`(4+2+1)\cdot @1`,
 T`Si prende un’asta come riferimento. Ciascuna delle altre due deve avere in $C$ lo stesso spostamento, quindi impone due condizioni. Ai quattro vincoli interni si sommano i tre esterni per ogni modulo.|Take one bar as reference. Each of the other two must have the same displacement at $C$, giving two conditions each. Add the three external constraints to the four internal ones for each unit.|Se toma una barra como referencia. Cada una de las otras dos debe tener el mismo desplazamiento en $C$, lo que impone dos condiciones por barra. Se añaden los tres vínculos externos a los cuatro internos de cada módulo.`);
 s(2,conta(T`Considera $k$ aste rigide collegate alla stessa cerniera fissa e $b$ carrelli agli estremi opposti. Calcola il saldo $3n-s$.|Consider $k$ rigid bars sharing a fixed pin and $b$ rollers at their opposite ends. Find the difference $3n-s$.|Considera $k$ barras rígidas unidas a la misma articulación fija y $b$ rodillos en los extremos opuestos. Halla la diferencia $3n-s$.`),
 'k b','3 1;5 2;6 3;4 4;7 1;6 5','3n-s',(k,b)=>k-b);
 s(2,conta(T`Una catena aperta di $n$ corpi rigidi ha $c$ giunti a cerniera e gli altri giunti sono bielle semplici. Quanti vincoli semplici esterni richiede il conteggio per l’isostaticità?|An open chain of $n$ rigid bodies has $c$ pin joints and single links at the remaining joints. How many external scalar constraints are required by the determinacy count?|Una cadena abierta de $n$ cuerpos rígidos tiene $c$ articulaciones y bielas simples en las demás uniones. ¿Cuántos vínculos simples externos exige el recuento para la isostaticidad?`),
 'n c','3 1;4 2;6 4;8 3;7 5;5 1','s_e',(n,c)=>2*n+1-c);
 schema({nodi:'A,0,0;B,5,0;C,5,3;D,0,3',aste:'A-B;B-C;C-D;D-A',vincoli:'A,cerniera;B,carrello',cerniere:'D'});
 s(3,conta(T`Ogni telaio rettangolare ha una cerniera interna in $D$, tre angoli rigidi e gli appoggi in figura. A $p$ telai separati si aggiungono in tutto $b$ bielle esterne. Calcola il grado totale di iperstaticità.|Each rectangular frame has an internal hinge at $D$, three rigid corners and the supports shown. The $p$ separate frames receive a total of $b$ extra external links. Find the total degree of static indeterminacy.|Cada marco rectangular tiene una articulación interna en $D$, tres esquinas rígidas y los apoyos indicados. A $p$ marcos separados se añaden en total $b$ bielas externas. Calcula el grado total de hiperestaticidad.`),
 'p b','2 1;3 4;5 1;6 6;4 3;7 2;3 2','i',(p,b)=>2*p+b,T`s_1=2+1+2=5,\qquad l_1=0,\quad i_1=5-3=2`,T`2\cdot @1+@2`,
 T`Aprendo la maglia in $D$ resta un solo corpo, già fermo per gli appoggi esterni. La cerniera che richiude la maglia introduce due condizioni ridondanti. Anche le bielle aggiunte sono ridondanti.|Opening the loop at $D$ leaves one body, already held fixed by the supports. The hinge closing the loop adds two redundant constraints. The added links are redundant as well.|Al abrir el contorno en $D$ queda un solo cuerpo, ya inmovilizado por los apoyos. La articulación que cierra el contorno introduce dos condiciones redundantes. Las bielas añadidas también son redundantes.`);

 parte('rango','Rango, labilità e iperstaticità|Rank, mobility and static indeterminacy|Rango, movilidad e hiperestaticidad',['matrice-cinematica','grado-di-labilita','relazione-labilita-iperstaticita','condizione-necessaria']);
 s(1,m(T`La matrice cinematica di $n$ corpi ha $s$ righe e rango $r$. Quanti parametri indipendenti $l$ descrivono i moti ammessi?|The constraint matrix of $n$ bodies has $s$ rows and rank $r$. How many independent parameters $l$ describe the allowed motions?|La matriz cinemática de $n$ cuerpos tiene $s$ filas y rango $r$. ¿Cuántos parámetros independientes $l$ describen los movimientos permitidos?`),
 'n s r','2 7 6;4 13 10;3 7 7;5 12 11;6 19 17;3 10 8','l',(n,s,r)=>3*n-r);
 schema({...salita,vincoli:'A,cerniera;B,carrello,45'});
 s(2,m(T`La reazione in $B$ è parallela a $(1,1)$. Con polo in $A$ usa nell’ordine le condizioni $u_A=0$, $v_A=0$ e $u_B+v_B=0$. Trova il determinante nelle variabili $(u_A,v_A,\varphi)$.|The reaction at $B$ is parallel to $(1,1)$. With origin at $A$ use the conditions $u_A=0$, $v_A=0$ and $u_B+v_B=0$ in this order. Find the determinant in the variables $(u_A,v_A,\varphi)$.|La reacción en $B$ es paralela a $(1,1)$. Con origen en $A$ toma las condiciones $u_A=0$, $v_A=0$ y $u_B+v_B=0$ en ese orden. Halla el determinante en las variables $(u_A,v_A,\varphi)$.`),
 'a:m h:m','4 2;3 3;5 6;7 2;6 6;8 5;4 6',T`\det A:m`,(a,h)=>a-h,
 T`A=\begin{pmatrix}1&0&0\\0&1&0\\1&1&a-h\end{pmatrix}`,T`@1-@2`,
 T`Nell’ultima riga la rotazione contribuisce con $-h$ allo spostamento orizzontale e con $a$ a quello verticale. Il determinante è il prodotto della diagonale. Qui è diverso da zero, quindi la struttura è isostatica.|In the last row rotation contributes $-h$ to horizontal displacement and $a$ to vertical displacement. The determinant is the product of the diagonal entries. It is nonzero here, so the structure is statically determinate.|En la última fila el giro aporta $-h$ al desplazamiento horizontal y $a$ al vertical. El determinante es el producto de la diagonal. Aquí es distinto de cero, por lo que la estructura es isostática.`);
 s(2,m(T`La struttura ha $n$ corpi, $s$ vincoli semplici e $l$ moti indipendenti. Quanti sistemi indipendenti di reazioni si equilibrano senza carichi?|A structure has $n$ bodies, $s$ scalar constraints and $l$ independent motions. How many independent reaction systems balance without loads?|Hay $n$ cuerpos, $s$ vínculos simples y $l$ movimientos independientes. ¿Cuántos sistemas independientes de reacciones se equilibran sin cargas?`),
 'n s l','2 5 1;3 10 1;4 12 2;5 14 2;6 20 1;7 23 0','i',(n,s,l)=>s+l-3*n);
 schema({nodi:'A,0,0;B,3,0;C,6,0',aste:'A-B;B-C',vincoli:'A,carrello;B,carrello;C,carrello',quote:'A,B,a,1;B,C,b,1'});
 s(3,m(T`La figura mostra tre dei $k$ carrelli verticalmente reagenti in punti distinti della trave. Si aggiungono $p$ bielle orizzontali. Trova il grado di iperstaticità anche se resta mobilità.|The figure shows three of the $k$ rollers with vertical reactions at distinct points of the beam. Add $p$ horizontal links. Find the degree of static indeterminacy even if motion remains possible.|La figura muestra tres de los $k$ rodillos de reacción vertical en puntos distintos de la viga. Se añaden $p$ bielas horizontales. Calcula el grado de hiperestaticidad aunque quede movilidad.`),
 'k p','3 0;4 2;6 0;5 3;8 1;7 0;5 1','i',(k,p)=>k+p-2-(p>0),
 [T`\begin{cases}v_A=0\\ v_A+a\varphi=0\\ u_A=0\end{cases}`,T`r=3,\qquad i=s-r`],T`@1+@2-3`,
 T`I primi due carrelli bloccano lo spostamento verticale e la rotazione perché $a>0$. La biella della guida blocca anche la traslazione orizzontale. In sua assenza il rango scende a due.|The first two rollers prevent vertical motion and rotation since $a>0$. The link in this example also blocks horizontal translation. Without it the rank drops to two.|Los dos primeros rodillos impiden el movimiento vertical y el giro porque $a>0$. La biela del ejemplo impide además la traslación horizontal. Sin ella el rango baja a dos.`);

 parte('concorrenza','Rette di vincolo e centri di rotazione|Constraint lines and centers of rotation|Rectas de vínculo y centros de rotación',['tre-vincoli-semplici','vincoli-mal-disposti','corpo-con-due-centri']);
 const assi={nodi:'A,0,0;D,3,0;B,8,0',aste:'A-D;D-B',vincoli:'A,pendolo,225;B,pendolo,315;D,carrello',quote:'A,B,L,1.8;A,D,x,1'};
 schema(assi);
 s(1,m(T`Gli assi delle bielle in $A$ e $B$ hanno pendenza $+1$ e $-1$. A quale distanza $x$ da $A$ il carrello a reazione verticale rende labile la trave?|Link axes at $A$ and $B$ have slopes $+1$ and $-1$. At what distance $x$ from $A$ does a roller with vertical reaction make the beam unstable?|Los ejes de las bielas en $A$ y $B$ tienen pendientes $+1$ y $-1$. ¿A qué distancia $x$ de $A$ deja móvil la viga un rodillo de reacción vertical?`),
 'L:m','3.5;4.5;5.5;6.5;7.5;8.5;9.5','x:m',L=>L/2,
 T`y=x,\quad y=L-x\quad\Longrightarrow\quad 2x=L`,T`\dfrac{@1}{2}`,
 T`Il centro deve stare su entrambi gli assi. Quando la verticale del carrello passa per la loro intersezione è possibile una rotazione. Le tre rette sono concorrenti e $l=i=1$.|The center must lie on both axes. Rotation is possible when the vertical through the roller passes through their intersection. The three lines are concurrent and $l=i=1$.|El centro debe estar sobre ambos ejes. El giro es posible cuando la vertical del rodillo pasa por su intersección. Las tres rectas son concurrentes y $l=i=1$.`);
 schema({...assi,vincoli:'A,pendolo,210;B,pendolo,300;D,carrello'});
 const linee=t=>m(abbina(T`La trave orizzontale ha due bielle di pendenze $p$ in $A$ e $-q$ in $B$ e un carrello a reazione verticale in $D$. Le inclinazioni in figura sono indicative.|The horizontal beam has links of slopes $p$ at $A$ and $-q$ at $B$ and a roller with vertical reaction at $D$. The slopes shown are schematic.|La viga horizontal tiene bielas de pendientes $p$ en $A$ y $-q$ en $B$ y un rodillo de reacción vertical en $D$. Las inclinaciones del dibujo son orientativas.`,t).join('|'));
 s(2,linee('Calcola la posizione critica $x$ del carrello che permette un moto.|Find the critical roller position $x$ that allows motion.|Calcula la posición crítica $x$ del rodillo que permite el movimiento.'),
 'L:m p q','6 2 1;8 1 3;10 3 2;7 2 5;9 4 2;5 3 1','x:m',(L,p,q)=>q*L/(p+q));
 schema({...assi,vincoli:'A,pendolo,210;B,pendolo,300;D,carrello'});
 s(2,linee('Con $D$ nella posizione critica, trova la quota del centro rispetto alla trave.|With $D$ at the critical position, find the height of the center above the beam.|Con $D$ en la posición crítica, halla la altura del centro sobre la viga.'),
 'L:m p q','6 1 2;8 3 1;10 2 3;7 1 1;9 1 2;5 2 3','y_C:m',(L,p,q)=>L*p*q/(p+q));
 schema({...assi,vincoli:'A,pendolo,210;B,pendolo,300;D,carrello'});
 s(3,linee('Fissati $x$ e $p$, quale valore positivo di $q$ rende la struttura labile?|For fixed $x$ and $p$, which positive value of $q$ makes the structure unstable?|Fijados $x$ y $p$, ¿qué valor positivo de $q$ deja móvil la estructura?'),
 'L:m x:m p','7 3 2;8 2 3;5 1 2;10 6 1;9 3 4;6 2 1;8 5 3','q',(L,x,p)=>p*x/(L-x),
 T`y_C=p x=q(L-x)`,T`\dfrac{@3\cdot @2}{@1-@2}`,
 T`La verticale per $D$ taglia il primo asse alla quota $px$. Per passare dallo stesso punto, il secondo asse deve salire di quella quota su una corsa verso sinistra di $L-x$. La sua pendenza è negativa.|The vertical through $D$ meets the first axis at height $px$. To reach the same point the second axis must rise by that height over a leftward run of $L-x$. Its slope is negative.|La vertical por $D$ corta el primer eje a la altura $px$. Para pasar por ese punto el segundo eje debe subir esa altura al recorrer $L-x$ hacia la izquierda. Su pendiente es negativa.`);

 parte('archi','Archi e catene a tre cerniere|Three-hinged arches and chains|Arcos y cadenas de tres articulaciones',['arco-a-tre-cerniere','metodo-dei-centri']);
 const arco={nodi:'A,0,0;B,8,3;C,3,4',aste:'A-C;C-B',vincoli:'A,cerniera;B,cerniera',cerniere:'C',quote:'A,8 0,L,1.8;8 0,B,h,1;A,3 0,x,1;A,0 4,y,-1',tratteggi:'0,4 3,4'};
 const arc=t=>m(abbina(T`Le due aste sono incernierate al suolo in $A,B$ e fra loro in $C$. L’origine è $A$, con $B=(L,h)$ e $C=(x,y)$. Cerca la configurazione labile.|The two bars are pinned to the ground at $A,B$ and to each other at $C$. Take $A$ as origin, with $B=(L,h)$ and $C=(x,y)$. Seek the unstable configuration.|Las barras están articuladas al suelo en $A,B$ y entre sí en $C$. El origen es $A$, con $B=(L,h)$ y $C=(x,y)$. Busca la configuración móvil.`,t).join('|'));
 schema(arco);
 s(1,arc('Trova $y$.|Find $y$.|Halla $y$.'),'L:m h:m x:m','6 3 2;7 2 3.5;8 4 3;10 2 6;5 3 4;9 6 3;8 6 5','y:m',(L,h,x)=>x*h/L,
 T`C_1=A,\quad C_{12}=C,\quad C_2=B,\qquad Ly=hx`,T`\dfrac{@2\cdot @3}{@1}`,
 T`Le due rotazioni sono compatibili solo con i tre centri allineati. La quota critica si ottiene dai triangoli simili sulla retta $AB$. In questa posizione resta una rotazione indipendente.|The two rotations are compatible only when all three centers are collinear. Similar triangles along $AB$ give the critical height. One independent rotation remains in this position.|Los dos giros son compatibles solo si los tres centros están alineados. La altura crítica se obtiene por semejanza de triángulos sobre $AB$. En esta posición queda un giro independiente.`);
 schema(arco);
 s(2,arc('Trova $x$.|Find $x$.|Halla $x$.'),'L:m h:m y:m','7 4 2;8 6 3;9 3 1;10 5 4;6 4 1;8 4 2.5','x:m',(L,h,y)=>L*y/h);
 const catena={nodi:'A,0,0;C,4,0;B,7,0',aste:'A-C;C-B',cerniere:'C',vincoli:'A,cerniera;B,cerniera',quote:'A,C,a,1;C,B,b,1'};
 const cat=t=>m(abbina(T`Due aste orizzontali sono incernierate al suolo agli estremi e fra loro in $C$. La prima, a sinistra, ruota di $\varphi_1$.|Two horizontal bars are pinned to ground at the ends and joined by a pin at $C$. The left bar rotates through $\varphi_1$.|Dos barras horizontales están articuladas al suelo en los extremos y entre sí en $C$. La barra izquierda gira $\varphi_1$.`,t).join('|'));
 schema(catena);
 s(2,cat('Trova la rotazione della seconda asta.|Find the rotation of the second bar.|Calcula el giro de la segunda barra.'),
 T`a:m b:m \varphi_1:mrad`,'3 4 2;4 2 -1;5 3 3;2 4 -3;6 4 2;3 5 -5',T`\varphi_2:mrad`,(a,b,p)=>-a*p/b);
 schema(catena);
 s(3,cat(T`Calcola la rotazione relativa $\varphi_2-\varphi_1$.|Find the relative rotation $\varphi_2-\varphi_1$.|Determina el giro relativo $\varphi_2-\varphi_1$.`),
 T`a:m b:m \varphi_1:mrad`,'4 3 3;5 2 -2;2 5 -3;3 6 1;4 4 2;3 2 4;5 4 -2',T`\Delta\varphi:mrad`,(a,b,p)=>-(a+b)*p/b,
 T`v_C=a\varphi_1=-b\varphi_2,\qquad\Delta\varphi=\varphi_2-\varphi_1`,T`-\dfrac{(@1+@2)\cdot @3}{@2}`,
 T`La cerniera deve avere lo stesso spostamento verticale sulle due aste. Rispetto all’appoggio destro il suo braccio è $-b$. La seconda asta ruota in senso opposto alla prima e il giro relativo è antiorario.|The hinge must have the same vertical displacement on the two bars. Relative to the right support its signed arm is $-b$. The second bar rotates opposite to the first and the relative rotation is counterclockwise.|La articulación debe tener el mismo desplazamiento vertical en ambas barras. Respecto al apoyo derecho su brazo es $-b$. La segunda barra gira en sentido opuesto a la primera y el giro relativo es antihorario.`);

 parte('gerber','Travi continue e travi Gerber|Continuous and Gerber beams|Vigas continuas y vigas Gerber',['trave-gerber','corpo-fermo-come-suolo','condizione-necessaria']);
 const continua=t=>m(abbina(T`Una trave orizzontale ha una cerniera fissa a sinistra e $k$ carrelli a reazione verticale in punti distinti alla sua destra. Le figure mostrano solo il tratto iniziale.|A horizontal beam has a fixed pin on the left and $k$ rollers with vertical reactions at distinct points to its right. The diagrams show only the first portion.|Una viga horizontal tiene una articulación fija a la izquierda y $k$ rodillos de reacción vertical en puntos distintos a su derecha. Los dibujos muestran solo el tramo inicial.`,t).join('|'));
 const iniz={nodi:'A,0,0;B,3,0;D,6,0;E,8,0,-',aste:'A-B;B-D;D-E',vincoli:'A,cerniera;B,carrello;D,carrello',tratteggi:'8,0 9,0'};
 schema(iniz);
 s(1,continua('Senza cerniere interne trova il grado di iperstaticità.|With no internal hinges, find the degree of static indeterminacy.|Sin articulaciones internas, calcula el grado de hiperestaticidad.'),
 'k','3;4;6;7;9;10;5','i',k=>k-1,
 T`n=1,\quad s=2+k,\quad r=3`,T`2+@1-3`,
 T`La cerniera impedisce le due traslazioni e il primo carrello arresta la rotazione. Ogni altro carrello aggiunge una reazione ridondante.|The pin prevents both translations and the first roller stops rotation. Each further roller adds one redundant reaction.|La articulación impide ambas traslaciones y el primer rodillo bloquea el giro. Cada rodillo adicional añade una reacción redundante.`);
 schema({...iniz,nodi:iniz.nodi+';C,4.5,0',cerniere:'C'});
 s(2,continua(T`Sono già presenti $c$ cerniere interne. Quante altre ne richiede il solo conteggio per l’isostaticità?|There are already $c$ internal hinges. How many more are required by the determinacy count alone?|Ya hay $c$ articulaciones internas. ¿Cuántas más exige el mero recuento para la isostaticidad?`),
 'k c','5 2;6 1;7 4;8 5;9 3;10 7','d',(k,c)=>k-1-c);
 schema({...iniz,nodi:iniz.nodi+';C,4.5,0',cerniere:'C'});
 s(2,continua(T`Si pone una cerniera interna in ciascuna delle prime $c$ campate dopo $B$. Le successive restano continue. Calcola $i$.|Insert one internal hinge in each of the first $c$ spans beyond $B$. The remaining spans are continuous. Find $i$.|Se coloca una articulación interna en cada uno de los primeros $c$ vanos después de $B$. Los siguientes quedan continuos. Calcula $i$.`),
 'k c','5 3;6 2;8 7;9 5;7 2;10 6','i',(k,c)=>k-c-1);
 schema({...iniz,nodi:iniz.nodi+';C,1,0;F,2,0',cerniere:'C;F'});
 s(3,continua(T`Ci sono $c$ cerniere interne, tutte fra $A$ e il primo carrello $B$. La figura ne mostra due. Trova il grado di labilità.|All $c$ internal hinges lie between $A$ and the first roller $B$. Two are shown. Find the degree of mobility.|Las $c$ articulaciones internas están entre $A$ y el primer rodillo $B$. Se muestran dos. Halla el grado de movilidad.`),
 'k c','4 2;5 4;6 3;7 5;8 2;9 4;6 5','l',(k,c)=>c-1,
 [T`u_j=0,\qquad v_B=v_D=0\Rightarrow\varphi_{c+1}=0`,T`\sum_{j=1}^c L_j \varphi_j=0,\qquad L_j>0`],T`@2-1`,
 T`La cerniera in $A$ ferma lo scorrimento orizzontale di tutta la catena. Due carrelli bloccano l’ultimo corpo. Le rotazioni dei tratti precedenti, di lunghezze $L_j$, devono produrre in totale uno spostamento verticale nullo fino all’ultima cerniera. Questa è una sola condizione.|The pin at $A$ prevents horizontal drift of the chain. Two rollers fix the last body. Rotations of the preceding pieces, of lengths $L_j$, must give zero net vertical displacement up to the last hinge. This is a single condition.|La articulación en $A$ impide el desplazamiento horizontal de la cadena. Dos rodillos fijan el último cuerpo. Los giros de los tramos anteriores, de longitudes $L_j$, deben producir un desplazamiento vertical total nulo hasta la última articulación. Esta es una sola condición.`);

 parte('collegamenti','Bielle e doppi pendoli interni|Internal links and parallel-link pairs|Bielas y dobles bielas internas',['vincoli-interni','centri-relativi','metodo-dei-centri']);
 const accop={...catena,cerniere:'',interni:'C,doppio-pendolo,0'};
 const doppio=t=>m(abbina(T`Fra i due tratti orizzontali incernierati a terra in $A,B$ c’è in $C$ un doppio pendolo a bielle orizzontali. Gli indici $1,2$ indicano sinistra e destra.|The two horizontal segments pinned to the ground at $A,B$ meet at $C$ through a pair of horizontal parallel links. Indices $1,2$ denote left and right.|Los dos tramos horizontales articulados al suelo en $A,B$ se unen en $C$ mediante dos bielas horizontales paralelas. Los índices $1,2$ indican izquierda y derecha.`,t).join('|'));
 schema(accop);
 s(1,doppio(T`Dato $v_{C1}$ calcola la rotazione del secondo corpo.|Given $v_{C1}$ find the rotation of the second body.|Dado $v_{C1}$ calcula el giro del segundo cuerpo.`),
 'a:m b:m v_{C1}:mm','4 2 -6;6 3 6;2 4 -8;5 4 5;3 4 6;4 5 -4;5 3 10',T`\varphi_2:mrad`,(a,b,v)=>v/a,
 T`v_{C1}=a\varphi_1,\qquad \varphi_1=\varphi_2`,T`\dfrac{@3}{@1}`,
 T`Il doppio pendolo permette lo scorrimento verticale relativo ma impedisce la rotazione relativa. Per trovare la rotazione comune basta dividere lo spostamento del lembo sinistro per il suo braccio.|The link pair allows relative vertical sliding but blocks relative rotation. Divide the displacement of the left end at the joint by its lever arm to obtain the common rotation.|Las dos bielas permiten el deslizamiento vertical relativo pero impiden el giro relativo. Dividimos el desplazamiento del lado izquierdo de la unión por su brazo para hallar el giro común.`);
 schema(accop);
 s(2,doppio(T`Da $v_{C2}$ ricava $v_{C1}$.|From $v_{C2}$ find $v_{C1}$.|A partir de $v_{C2}$ halla $v_{C1}$.`),
 'a:m b:m v_{C2}:mm','4 3 -6;2 6 9;3 2 4;4 5 5;6 4 -2;5 2 -8','v_{C1}:mm',(a,b,v)=>-a*v/b);
 schema({...accop,interni:'C,pendolo,0'});
 s(2,m(T`Due barre orizzontali con cerniere fisse agli estremi sono collegate in $C$ da una sola biella orizzontale. Date le rotazioni da sinistra a destra, trova il salto $v_{C2}-v_{C1}$.|Two horizontal bars pinned at their outer ends are connected at $C$ by one horizontal link. Given the rotations from left to right, find the jump $v_{C2}-v_{C1}$.|Dos barras horizontales articuladas al suelo en los extremos se unen en $C$ mediante una única biela horizontal. Dados los giros de izquierda a derecha, halla el salto $v_{C2}-v_{C1}$.`),
 T`a:m b:m \varphi_1:mrad \varphi_2:mrad`,'3 4 -1 2;5 3 3 -2;4 4 1 -1;6 2 1 3;3 3 -2 -1;4 2 2 -3',T`\Delta v:mm`,(a,b,p,q)=>-b*q-a*p);
 schema(accop);
 s(3,doppio(T`Dal salto assegnato $\Delta v=v_{C2}-v_{C1}$ ricava lo spostamento del lembo destro.|From the prescribed jump $\Delta v=v_{C2}-v_{C1}$ find the displacement at the right side of the joint.|A partir del salto dado $\Delta v=v_{C2}-v_{C1}$ calcula el desplazamiento del lado derecho de la unión.`),
 T`a:m b:m \Delta{v}:mm`,'2 3 10;5 3 -12;4 4 6;3 6 -9;6 4 5;2 4 -3;5 2 14','v_{C2}:mm',(a,b,v)=>b*v/(a+b),
 T`\begin{cases}v_{C1}=a\varphi\\v_{C2}=-b\varphi\\\Delta v=-(a+b)\varphi\end{cases}`,
 T`\dfrac{@2\cdot @3}{@1+@2}`,
 T`Le due rotazioni coincidono. Le distanze con segno dalle cerniere hanno segno opposto e nel salto si sommano in modulo. Il lembo destro sale, quello sinistro scende e la differenza vale il salto prescritto.|Both rotations are equal. The signed distances from the pins have opposite signs, so their magnitudes add in the jump. The right side rises and the left side descends, giving the prescribed difference.|Los dos giros coinciden. Las distancias a las articulaciones tienen signos opuestos y sus módulos se suman en el salto. El lado derecho sube y el izquierdo baja, con la diferencia prescrita.`);
}
