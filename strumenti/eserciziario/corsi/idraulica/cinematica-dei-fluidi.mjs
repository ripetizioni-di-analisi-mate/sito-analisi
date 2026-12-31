import {problemiIdraulica as problemi} from '../../problemi-meccanica.mjs';

export default function(banca){
 const {parte,schema}=banca,{serie}=problemi(banca),T=String.raw;
 function s(livello,testo,campi,righe,...resto){
  const dati=righe.split(';').map(r=>r.split(' ').map(Number));
  if(dati.length!==(resto[4]?7:6)||dati.some(r=>r.length!==campi.length))throw Error('Dati incompleti per '+campi);
  if(dati.length===6)dati.push(dati[0]);
  serie(livello,testo,campi.map((campo,i)=>[campo,dati.map(r=>r[i])]),...resto);
 }

 const aggiungi=(...frasi)=>frasi.map(t=>t.split('|')).reduce((a,b)=>a.map((e,i)=>e+' '+b[i])).join('|');
 const fig=s=>schema({riferimento:0,...s});

 const A='A:m^2',b='b:m',h='h:m',L='L:m',D='D:m',v='v:m/s',Q='Q:m^3/s',U='U:m/s',W='W:m/s',q='Q:L/s',D1='D_1:m',D2='D_2:m',v1='v_1:m/s',v2='v_2:m/s',A1='A_1:m^2',A2='A_2:m^2',r1=T`\rho_1:kg/m^3`,r2=T`\rho_2:kg/m^3`;
 const acqua=t=>aggiungi('Acqua incomprimibile in moto permanente.|Steady flow of incompressible water.|Agua incompresible en régimen permanente.',t);
 const convert=t=>aggiungi(T`Usa $1\,\mathrm{m^3/s}=1000\,\mathrm{L/s}$.|Use $1\,\mathrm{m^3/s}=1000\,\mathrm{L/s}$.|Usa $1\,\mathrm{m^3/s}=1000\,\mathrm{L/s}$.`,t);
 const tubo={nodi:'A,0,0,-;B,6,0,-',condotte:'A-B,1.4',quote:'0 -0.7,0 0.7,D,-0.6',frecce:'1,0,2.4,0,v'};
 parte('campo','Campi piani e traiettorie|Planar fields and pathlines|Campos planos y trayectorias',['campo-di-velocita','traiettoria-e-linea-di-corrente','moto-permanente','continuita-locale']);
 const assi={frecce:'0,0,5,0,x;0,0,0,3.8,y'};
 fig({...assi,frecce:assi.frecce+';1,1,3.4,1,U;3.4,1,3.4,2.5,W;1,1,3.4,2.5,',etichette:'0.8,0.8,P;2.1,2.1,u'});
 s(1,T`In un campo piano la velocità in $P$ ha componenti cartesiane $U,W$. Calcola il modulo.|In a planar field the velocity at $P$ has Cartesian components $U,W$. Find its magnitude.|En un campo plano la velocidad en $P$ tiene componentes cartesianas $U,W$. Halla el módulo.`,
 [U,W],'1.25 0.6;1.4 0.8;1.8 1.1;2.2 0.9;0.8 0.72;1.65 0.88','u:m/s',(x,y)=>Math.hypot(x,y),null,T`\sqrt{@1^2+@2^2}`);
 fig({...assi,linee:'0,0 0.6,0.05 1.2,0.2 1.8,0.45 2.4,0.8 3,1.25 3.6,1.8 4.2,2.45',punti:'0,0,O;3.6,1.8,P',tratteggi:'3.6,0 3.6,1.8 0,1.8'});
 s(2,T`Nel campo uniforme nello spazio $\vec u=(U,kt)$ segui la particella partita dall’origine a $t=0$. Trova l’ordinata quando raggiunge l’ascissa $x$.|In the spatially uniform field $\vec u=(U,kt)$ follow the particle starting at the origin at $t=0$. Find its ordinate when it reaches abscissa $x$.|En el campo uniforme en el espacio $\vec u=(U,kt)$ sigue la partícula que sale del origen en $t=0$. Halla la ordenada cuando alcanza la abscisa $x$.`,
 [U,'k:m/s^2','x:m'],'1.5 0.2 4.5;2 0.3 6;1.2 0.15 4.8;1.8 0.25 3.6;1.4 0.35 2.8;2.1 0.18 8.4;1.6 0.2 6.4','y:m',(u,k,x)=>k*x*x/(2*u*u),
 T`\begin{cases}x=Ut\\y=\int_0^t k\tau\,d\tau\end{cases}`,T`\dfrac{@2\cdot @3^2}{2\cdot @1^2}`,
 T`La velocità orizzontale è costante e fissa il tempo di percorrenza in quattro secondi. Quella verticale cresce da zero a $0{,}8\,\mathrm{m/s}$. La sua media moltiplicata per il tempo restituisce lo spostamento.|Horizontal velocity is constant and sets the travel time at four seconds. Vertical velocity grows from zero to $0{,}8\,\mathrm{m/s}$. Its average times travel time recovers the displacement.|La velocidad horizontal es constante y fija el tiempo de recorrido en cuatro segundos. La vertical crece de cero a $0{,}8\,\mathrm{m/s}$. Su media por el tiempo reproduce el desplazamiento.`);
 const stag={...assi,linee:'0.7,3.43 0.8,3 1,2.4 1.2,2 1.6,1.5 2,1.2 2.4,1 3,0.8 4,0.6 4.8,0.5',punti:'1,2.4,A;3,0.8,B',frecce:assi.frecce+';1.6,1.5,2.4,0.75,u'};
 fig(stag);
 s(2,acqua(T`Nel campo $\vec u=(ax,-ay)$ con $a>0$, i punti $A,B$ giacciono sulla stessa linea di corrente. Ricava $y_B$.|In the field $\vec u=(ax,-ay)$ with $a>0$, points $A,B$ lie on the same streamline. Find $y_B$.|En el campo $\vec u=(ax,-ay)$ con $a>0$, los puntos $A,B$ están en la misma línea de corriente. Halla $y_B$.`),
 ['x_A:m','y_A:m','x_B:m'],'1.2 3.5 2.8;1.4 2.5 3.5;2 1.8 4;1.6 2.2 3.2;1.5 2.4 4.5;0.8 4.2 2.4','y_B:m',(a,b,c)=>a*b/c,null,T`\dfrac{@1\cdot @2}{@3}`);
 fig({...assi,punti:'3.4,2,P',tratteggi:'3.4,0 3.4,2 0,2',frecce:assi.frecce+';3.4,2,3.4,1,u_y'});
 s(3,acqua(T`In un campo piano $u_x=ax^2+bx$ e $u_y(x,0)=0$. Trova $u_y$ in $P=(x,y)$ imponendo la continuità locale.|In a planar field $u_x=ax^2+bx$ and $u_y(x,0)=0$. Find $u_y$ at $P=(x,y)$ using local continuity.|En un campo plano $u_x=ax^2+bx$ y $u_y(x,0)=0$. Halla $u_y$ en $P=(x,y)$ por continuidad local.`),
 ['x:m','y:m','a:m^{-1}s^{-1}','b:s^{-1}'],'2 1.2 0.15 0.2;1 1.5 0.2 0.4;1.4 2 0.25 0.1;1.5 2.2 0.1 0.3;2.4 1.6 0.12 0.15;2.5 1.8 0.08 0.2;2 1.5 0.1 0.2','u_y:m/s',(x,y,a,b)=>-(2*a*x+b)*y,
 T`\partial_y u_y=-\partial_xu_x=-(2ax+b)`,T`-(2\cdot @3\cdot @1+@4)\cdot @2`,
 T`Integra da zero all’ordinata del punto. Il dato sull’asse annulla la costante. La componente è verso il basso. Per controllo le derivate lungo i due assi valgono $0{,}6$ e $-0{,}6\,\mathrm{s^{-1}}$, quindi la divergenza è nulla.|Integrate from zero to the point ordinate. The axis condition fixes the constant at zero. The component is downward. The two axial derivatives are $0{,}6$ and $-0{,}6\,\mathrm{s^{-1}}$, giving zero divergence.|Integra desde cero hasta la ordenada del punto. La condición en el eje anula la constante. La componente apunta hacia abajo. Las derivadas axiales valen $0{,}6$ y $-0{,}6\,\mathrm{s^{-1}}$, con divergencia nula.`);

 parte('flusso','Flusso attraverso una sezione|Flux through a section|Flujo a través de una sección',['tubo-di-flusso','portata','velocita-media','portata-massica']);
 const taglio={...tubo,quote:'',tratteggi:'4,-0.7 4,0.7',etichette:'4,1.1,A'};
 fig(taglio);
 s(1,acqua('Dall’area normale e dalla velocità media calcola la portata volumetrica.|From normal area and mean speed find volume flow rate.|Con el área normal y la velocidad media calcula el caudal volumétrico.'),
 [A,v],'0.018 1.4;0.035 1.6;0.08 1.35;0.046 2.2;0.072 1.1;0.125 1.2',Q,(A,v)=>A*v,null,T`@1\cdot @2`);
 fig({...taglio,tratteggi:'3.4,0.7 4.6,-0.7',frecce:'1,0,2.4,0,v;4,0,5.25,1.07,n',etichette:'3.3,1,A;4.8,0.27,θ'});
 s(2,acqua(T`Velocità uniforme, sezione obliqua di area $A$. La normale orientata forma l’angolo $\theta$ con la velocità. Trova il flusso volumetrico nel verso della normale.|Velocity is uniform across an oblique section of area $A$. Its oriented normal makes angle $\theta$ with velocity. Find volume flux along the normal.|Velocidad uniforme en una sección oblicua de área $A$. La normal orientada forma un ángulo $\theta$ con la velocidad. Halla el caudal en el sentido de la normal.`),
 [A,v,T`\theta:°`],'0.04 1.2 45;0.18 1.3 30;0.16 1.6 60;0.12 1.8 45;0.08 1.5 30;0.24 2 60;0.15 1.6 60',Q,(a,v,t)=>a*v*Math.cos(t*Math.PI/180),
 T`Q=\int_A \vec v\cdot\hat n\,dA`,T`@1\cdot @2\cos @3`,
 T`Solo la componente normale attraversa il taglio. Il coseno vale un mezzo. Si ritrova la stessa portata moltiplicando la velocità intera per l’area proiettata di $0{,}075\,\mathrm{m^2}$.|Only the normal component crosses the cut. The cosine is one half. Full speed times the projected area of $0{,}075\,\mathrm{m^2}$ gives the same flow rate.|Solo la componente normal cruza la sección. El coseno vale un medio. El producto de la velocidad completa por el área proyectada de $0{,}075\,\mathrm{m^2}$ da el mismo caudal.`);
 fig(tubo);
 s(2,acqua(T`Con $\rho=1000\,\mathrm{kg/m^3}$ calcola la portata massica nella condotta circolare piena dalla velocità media.|With $\rho=1000\,\mathrm{kg/m^3}$ find mass flow rate in the full circular pipe from mean speed.|Con $\rho=1000\,\mathrm{kg/m^3}$ deduce el caudal másico en la tubería circular llena a partir de la velocidad media.`),
 [v,D],'1.22 0.1;1.45 0.15;1.75 0.2;2.1 0.25;1.8 0.3;1.65 0.4',T`\dot m:kg/s`,(v,d)=>250*Math.PI*v*d*d,null,T`\dfrac{@rho\cdot\pi\cdot @1\cdot @2^2}{4}`);
 fig(tubo);
 s(3,convert(acqua(T`La velocità media $v$ e la portata $Q$ sono misurate in una condotta circolare piena. Trova il diametro interno in millimetri.|Mean speed $v$ and flow rate $Q$ are measured in a full circular pipe. Find the internal diameter in millimetres.|La velocidad media $v$ y el caudal $Q$ se miden en una tubería circular llena. Halla el diámetro interior en milímetros.`)),
 [v,q],'1.5 12;1.4 24;1.8 56;2.2 108;1.3 92;1.2 151;1.6 78','D:mm',(v,q)=>Math.sqrt(4000*q/(Math.PI*v)),
 T`Q=\dfrac{\pi D^2}{4}v`,T`\sqrt{\dfrac{4000\cdot @2}{\pi\cdot @1}}`,
 T`Dividi i litri al secondo per mille e converti la radice positiva da metri a millimetri. Il diametro è vicino a $250\,\mathrm{mm}$, che alla velocità data darebbero circa $78{,}5\,\mathrm{L/s}$.|Divide litres per second by a thousand and convert the positive root from metres to millimetres. A diameter close to $250\,\mathrm{mm}$ makes sense because that size gives about $78{,}5\,\mathrm{L/s}$ at the given speed.|Divide los litros por segundo entre mil y convierte la raíz positiva de metros a milímetros. El diámetro se acerca a $250\,\mathrm{mm}$, que a la velocidad dada producirían unos $78{,}5\,\mathrm{L/s}$.`);


 parte('due-sezioni','Condotti e conservazione della massa|Ducts and mass conservation|Conductos y conservación de la masa',['equazione-di-continuita','continuita-comprimibile']);
 const duct={acqua:'0,0 2,0 4,0.4 6,0.4 6,1.6 4,1.6 2,2 0,2',frecce:'0.3,1,1.4,1,v_1;4.1,1,5.5,1,v_2',tratteggi:'0,0 0,2;6,0.4 6,1.6',etichette:'0,2.4,A_1;6,2,A_2'};
 const cont=t=>acqua(aggiungi('Condotto pieno senza derivazioni. Velocità medie nelle due sezioni.|Full duct without branches. Speeds are section averages.|Conducto lleno sin derivaciones. Velocidades medias en ambas secciones.',t));
 fig(duct);
 s(1,cont('Trova la velocità nella sezione di uscita.|Find the outlet speed.|Calcula la velocidad de salida.'),
 [A1,v1,A2],'0.15 1.2 0.1;0.12 1.5 0.08;0.08 1.6 0.05;0.1 1.3 0.06;0.16 1.1 0.09;0.22 1.2 0.14',v2,(a,v,b)=>a*v/b,null,T`\dfrac{@1\cdot @2}{@3}`);
 fig({...duct,etichette:'0,2.4,D_1;6,2,D_2'});
 s(2,cont(T`Sezioni circolari. Ricava $v_1$ dalla velocità di uscita.|Both sections are circular. Infer $v_1$ from the outlet speed.|Secciones circulares. Deduce $v_1$ de la velocidad de salida.`),
 [D1,D2,v2],'0.2 0.15 2.4;0.3 0.25 1.8;0.4 0.3 2.2;0.25 0.15 2.5;0.5 0.4 1.8;0.15 0.1 2.7;0.3 0.2 2.7',v1,(a,b,v)=>v*(b/a)**2,
 T`\dfrac{\pi D_1^2}{4}v_1=\dfrac{\pi D_2^2}{4}v_2`,T`@3\left(\dfrac{@2}{@1}\right)^2`,
 T`La portata si conserva e le aree variano col quadrato del diametro. La velocità iniziale risulta minore. Le due sezioni danno entrambe circa $0{,}0848\,\mathrm{m^3/s}$.|Flow is conserved and areas scale with diameter squared. Inlet speed is lower. Both sections give about $0{,}0848\,\mathrm{m^3/s}$.|El caudal se conserva y las áreas varían con el cuadrado del diámetro. La velocidad inicial es menor. Ambas secciones dan unos $0{,}0848\,\mathrm{m^3/s}$.`);
 const gas=t=>aggiungi('Gas in moto permanente senza fughe. Densità uniforme in ciascuna sezione, velocità medie normali.|Steady gas flow without leaks. Density is uniform across each section. Speeds are mean normal components.|Gas en régimen permanente sin fugas. Densidad uniforme en cada sección y velocidades normales medias.',t);
 fig(duct);
 s(2,gas(T`Trova la portata volumetrica in uscita da quella in ingresso $Q_1$.|Find outlet volume flow from inlet flow $Q_1$.|Dado el caudal volumétrico de entrada $Q_1$, calcula el de salida.`),
 ['Q_1:m^3/s',r1,r2],'0.08 1.3 1.1;0.12 1.2 1;0.16 1.25 1.5;0.22 1.4 1.2;0.18 1.1 1.3;0.14 1.35 1.2','Q_2:m^3/s',(q,a,b)=>q*a/b,null,T`\dfrac{@1\cdot @2}{@3}`);
 fig(duct);
 s(3,gas(T`Ricava la densità di uscita $\rho_2$.|Determine outlet density $\rho_2$.|Determina la densidad de salida $\rho_2$.`),
 [r1,A1,v1,A2,v2],'1.25 0.18 1.2 0.12 2;1.4 0.15 1.6 0.12 2.4;1.35 0.16 1.8 0.1 2.7;1.2 0.12 1.5 0.08 2.2;1.3 0.1 1.8 0.09 2.3;1.22 0.14 1.5 0.12 1.7;1.2 0.2 1.5 0.15 2.4',r2,(r,a,v,b,w)=>r*a*v/(b*w),
 T`\rho_1 A_1 v_1=\rho_2 A_2 v_2`,T`\dfrac{@1\cdot @2\cdot @3}{@4\cdot @5}`,
 T`Dividi la portata massica per quella volumetrica in uscita. Qui il volume al secondo aumenta e la densità diminuisce. Entrambe le sezioni trasportano $0{,}36\,\mathrm{kg/s}$.|Divide mass flow by outlet volume flow. Volume per second increases and density decreases. Both sections carry $0{,}36\,\mathrm{kg/s}$.|Divide el caudal másico por el volumétrico de salida. Aumenta el volumen por segundo y disminuye la densidad. Ambas secciones transportan $0{,}36\,\mathrm{kg/s}$.`);

 parte('nodi','Diramazioni e accumulo|Branches and storage|Derivaciones y almacenamiento',['continuita-piu-rami','portata','equazione-di-continuita']);
 const nodo={nodi:'A,0,0,-;N,3,0,-;B,6,1.8,-;C,6,-1.8,-',condotte:'A-N,0.8;N-B,0.55;N-C,0.55',frecce:'0.4,0,1.7,0,Q_1;4,0.6,5.4,1.44,Q_2;4,-0.6,5.4,-1.44,',etichette:'5.3,-2.05,Q_3'};
 const split=t=>acqua(aggiungi(T`Al nodo la portata $Q_1$ si divide fra i rami $2,3$ senza perdite di fluido.|At the junction flow $Q_1$ splits between branches $2,3$ with no leakage.|En el nudo el caudal $Q_1$ se reparte entre las ramas $2,3$ sin fugas.`,t));
 const Q1='Q_1:m^3/s',Q2='Q_2:m^3/s',Q3='Q_3:m^3/s',D3='D_3:m';
 fig(nodo);
 s(1,split(T`Trova $Q_3$.|Find $Q_3$.|Halla $Q_3$.`),
 [Q1,Q2],'0.065 0.023;0.125 0.058;0.198 0.115;0.31 0.098;0.224 0.089;0.09 0.036',Q3,(a,b)=>a-b,null,T`@1-@2`);
 fig(nodo);
 s(2,split(T`Le due uscite circolari piene hanno la stessa velocità media. Trova $Q_3$.|Both full circular outlets have equal mean speed. Find $Q_3$.|Ambas salidas circulares llenas tienen igual velocidad media. Halla $Q_3$.`),
 [Q1,D2,D3],'0.08 0.2 0.15;0.12 0.25 0.2;0.16 0.3 0.2;0.1 0.25 0.15;0.23 0.4 0.3;0.06 0.15 0.1;0.13 0.3 0.2',Q3,(q,a,b)=>q*b*b/(a*a+b*b),
 T`\begin{cases}Q_2+Q_3=Q_1\\Q_2D_3^2=Q_3D_2^2\end{cases}`,T`\dfrac{@1\cdot @3^2}{@2^2+@3^2}`,
 T`Alla continuità affianca l’uguaglianza delle velocità. Le portate si dividono nel rapporto delle aree. Nel secondo ramo passano $0{,}09\,\mathrm{m^3/s}$ e la somma restituisce la portata in ingresso.|Combine continuity with equal speeds. Flows split in proportion to areas. Branch two carries $0{,}09\,\mathrm{m^3/s}$ and the sum recovers inflow.|Combina continuidad e igualdad de velocidades. Los caudales se reparten en proporción a las áreas. Por la segunda rama pasan $0{,}09\,\mathrm{m^3/s}$ y la suma reproduce la entrada.`);
 const tank={acqua:'0,0 4,0 4,2 0,2',linee:'0,3.8 0,0 4,0 4,3.8',pelo:'0,4,2',tratteggi:'0,3.2 4,3.2',frecce:'-1,3.5,1,3.5,Q_i;3.4,0.35,5.2,0.35,Q_u',quote:'4 2,4 3.2,Δh,0.7',etichette:'2,1,A'};
 const riemp=t=>aggiungi(T`Una vasca a pareti verticali di area in pianta $A$ riceve $Q_i$ e scarica $Q_u$, costanti. Acqua incomprimibile senza altre sorgenti o uscite.|A vertical-sided tank of plan area $A$ has constant inflow $Q_i$ and outflow $Q_u$. Water is incompressible with no other inflows or outlets.|Un depósito de paredes verticales de área en planta $A$ recibe $Q_i$ y descarga $Q_u$, constantes. Agua incompresible sin otras entradas ni salidas.`,t);
 const qi='Q_i:m^3/s',qu='Q_u:m^3/s',dh=T`\Delta h:m`,t='t:s';
 fig(tank);
 s(2,riemp(T`Trova il tempo necessario a far salire il livello di $\Delta h$.|Find the time to raise the level by $\Delta h$.|Halla el tiempo necesario para elevar el nivel en $\Delta h$.`),
 [A,qi,qu,dh],'24 0.12 0.08 0.6;48 0.24 0.14 0.8;30 0.15 0.11 0.4;15 0.1 0.04 1.2;28 0.18 0.12 0.9;36 0.25 0.09 0.8',t,(a,i,u,h)=>a*h/(i-u),null,T`\dfrac{@1\cdot @4}{@2-@3}`);
 fig({...tank,frecce:tank.frecce+';0.4,0.35,-1.4,0.35,',etichette:'2,1,A;-1,0.68,Q_p'});
 s(3,T`Acqua incomprimibile in una vasca a pareti verticali di area in pianta $A$. Con ingresso $Q_i$ e scarico $Q_u$ costanti, il livello sale di $\Delta h$ nel tempo $t$. Trova la portata della sola perdita costante $Q_p$.|A tank of incompressible water has vertical walls and plan area $A$. With constant inflow $Q_i$ and outflow $Q_u$ the level rises by $\Delta h$ in time $t$. Find the rate of the sole constant leak $Q_p$.|Agua incompresible en un depósito de paredes verticales de área en planta $A$. Con entrada $Q_i$ y descarga $Q_u$ constantes el nivel sube $\Delta h$ en tiempo $t$. Halla el caudal de la única fuga constante $Q_p$.`,
 [qi,qu,A,dh,t],'0.16 0.08 24 0.7 240;0.2 0.12 36 0.5 300;0.12 0.06 18 0.8 320;0.21 0.11 40 0.9 450;0.18 0.09 30 0.6 225;0.24 0.15 48 0.8 480;0.15 0.08 30 0.5 250','Q_p:m^3/s',(i,u,a,h,t)=>i-u-a*h/t,
 T`A\Delta h=(Q_i-Q_u-Q_p)t`,T`@1-@2-\dfrac{@3\cdot @4}{@5}`,
 T`Sottrai alla portata netta osservata alle bocche il volume accumulato al secondo. In tutto entrano $37{,}5\,\mathrm{m^3}$, ne escono venti dallo scarico e quindici restano in vasca. La perdita spiega i restanti $2{,}5\,\mathrm{m^3}$.|Subtract stored volume per second from measured net inflow. In total $37{,}5\,\mathrm{m^3}$ enter, twenty leave through the outlet and fifteen remain in storage. The leak accounts for the remaining $2{,}5\,\mathrm{m^3}$.|Resta el volumen acumulado por segundo del caudal neto medido. En total entran $37{,}5\,\mathrm{m^3}$, salen veinte por la descarga y quedan quince almacenados. La fuga explica los $2{,}5\,\mathrm{m^3}$ restantes.`);


 parte('profili','Profili e coefficienti di ragguaglio|Profiles and correction factors|Perfiles y coeficientes de corrección',['distribuzione-della-velocita','coefficienti-di-ragguaglio','valori-dei-coefficienti']);
 const strips={acqua:'0,0 6,0 6,3 0,3',linee:'0,0 6,0 6,3 0,3 0,0;2,0 2,3',etichette:'1,2,A_1;4,2,A_2;1,1,u_1;4,1,u_2'};
 const zones=t=>acqua(aggiungi(T`Le due zone di area $A_1,A_2$ hanno velocità normali uniformi $u_1,u_2$ nello stesso verso.|Two zones of areas $A_1,A_2$ have uniform normal velocities $u_1,u_2$ in the same direction.|Las dos zonas de áreas $A_1,A_2$ tienen velocidades normales uniformes $u_1,u_2$ en el mismo sentido.`,t));
 const u1='u_1:m/s',u2='u_2:m/s';
 fig(strips);
 s(1,zones('Calcola la velocità media della sezione.|Find mean speed over the section.|Calcula la velocidad media en la sección.'),
 [A1,A2,u1,u2],'0.04 0.06 0.8 1.4;0.02 0.05 0.7 1.8;0.05 0.08 1 1.6;0.06 0.12 1.2 1.8;0.08 0.1 1.1 2.2;0.03 0.06 0.9 1.5',v,(a,b,r,s)=>(a*r+b*s)/(a+b),null,T`\dfrac{@1\cdot @3+@2\cdot @4}{@1+@2}`);
 fig(strips);
 s(2,zones(T`Trova il coefficiente di quantità di moto $\beta$.|Find momentum correction factor $\beta$.|Halla el coeficiente de cantidad de movimiento $\beta$.`),
 [u1,u2,A1,A2],'0.8 1.6 0.03 0.08;1.2 2.4 0.04 0.06;0.9 1.5 0.05 0.1;1.1 2.1 0.05 0.08;1.3 1.8 0.08 0.16;1 1.8 0.04 0.12;0.9 1.8 0.04 0.08',T`\beta`,(r,s,a,b)=>(r*r*a+s*s*b)*(a+b)/(r*a+s*b)**2,
 T`\beta=\dfrac{A_1u_1^2+A_2u_2^2}{(A_1+A_2)v^2}`,T`\dfrac{(@3\cdot @1^2+@4\cdot @2^2)(@3+@4)}{(@3\cdot @1+@4\cdot @2)^2}`,
 T`Somma i flussi delle due zone e dividi per il flusso calcolato con la velocità media. Il profilo è disuniforme e il coefficiente supera uno. Con velocità uguali si otterrebbe uno.|Add the two momentum fluxes and divide by the flux based on mean speed. The profile is nonuniform, so the factor exceeds one. Equal speeds would give one.|Suma los flujos de cantidad de movimiento y divide por el flujo calculado con la velocidad media. El perfil no uniforme da un coeficiente mayor que uno. Velocidades iguales darían uno.`);
 const para={acqua:'0,0 6,0 6,3 0,3',linee:'1,0 2.75,0.5 3.8,1 4.15,1.5 3.8,2 2.75,2.5 1,3',frecce:'1,1.5,4.15,1.5,U;1,1,3.8,1;1,2,3.8,2;1,0.5,2.75,0.5;1,2.5,2.75,2.5',quote:'0 0,0 3,D,-0.6'};
 fig(para);
 s(2,T`Olio in moto laminare permanente in un tubo circolare pieno. Dato il profilo assiale $u(r)=U\left(1-\dfrac{4r^2}{D^2}\right)$, trova la portata.|Steady laminar oil flow in a full circular pipe. Given axial profile $u(r)=U\left(1-\dfrac{4r^2}{D^2}\right)$, find volume flow rate.|Aceite en flujo laminar permanente en un tubo circular lleno. Dado el perfil axial $u(r)=U\left(1-\dfrac{4r^2}{D^2}\right)$, halla el caudal.`,
 [D,U],'0.15 2.4;0.2 3.2;0.1 2.8;0.25 2.6;0.3 2.2;0.2 3.6',Q,(d,u)=>Math.PI*d*d*u/8,null,T`\dfrac{\pi\cdot @1^2\cdot @2}{8}`);
 fig({...strips,linee:'0,0 6,0 6,3 0,3 0,0;3,0 3,3',etichette:'1.5,1.5,u_1;4.5,1.5,u_2'});
 s(3,acqua(T`Due metà di uguale area hanno velocità normali uniformi concordi $u_1,u_2$. Calcola il coefficiente cinetico $\alpha$.|Equal area halves have uniform normal speeds $u_1,u_2$ in the same direction. Find kinetic energy coefficient $\alpha$.|Dos mitades de igual área tienen velocidades normales uniformes concordantes $u_1,u_2$. Halla el coeficiente cinético $\alpha$.`),
 [u1,u2],'1.2 1.8;0.7 1.4;1.6 2.4;0.85 1.65;0.9 2.1;1.5 2.5;1 2',T`\alpha`,(u,v)=>4*(u**3+v**3)/(u+v)**3,
 T`v=\dfrac{u_1+u_2}{2},\qquad \alpha=\dfrac{u_1^3+u_2^3}{2v^3}`,T`\dfrac{4(@1^3+@2^3)}{(@1+@2)^3}`,
 T`Le due aree uguali danno la stessa importanza ai cubi delle velocità. Sostituisci la media aritmetica al denominatore. Con gli stessi dati $\beta=\dfrac{10}{9}$ è minore di $\alpha$, come atteso.|Equal areas give the same weight to both cubed speeds. Use the arithmetic mean in the denominator. For the same data $\beta=\dfrac{10}{9}$ is smaller than $\alpha$, as expected.|Las áreas iguales dan el mismo peso a los cubos de ambas velocidades. Sustituye la media aritmética en el denominador. Con estos datos $\beta=\dfrac{10}{9}$ es menor que $\alpha$, como se esperaba.`);

 parte('regime','Reynolds e diametro equivalente|Reynolds number and equivalent diameter|Reynolds y diámetro equivalente',['numero-di-reynolds','valori-critici','diametro-equivalente']);
 const Re='Re',nu=T`\nu:m^2/s`;
 const wat=t=>acqua(aggiungi(T`Assumi $\nu=10^{-6}\,\mathrm{m^2/s}$.|Take $\nu=10^{-6}\,\mathrm{m^2/s}$.|Toma $\nu=10^{-6}\,\mathrm{m^2/s}$.`,t));
 fig(tubo);
 s(1,wat('Dalla velocità media nella condotta circolare piena calcola il numero di Reynolds.|From mean speed in the full circular pipe find the Reynolds number.|A partir de la velocidad media en la tubería circular llena calcula el número de Reynolds.'),
 [D,v],'0.15 1.15;0.2 1.85;0.25 1.25;0.3 1.35;0.4 1.72;0.5 1.9',Re,(d,v)=>1e6*d*v,null,T`\dfrac{@1\cdot @2}{@nu}`);
 fig(tubo);
 s(2,convert(wat(T`Dalla portata nella condotta circolare piena calcola $Re$.|Use flow rate in the full circular pipe to find $Re$.|A partir del caudal en la tubería circular llena halla $Re$.`)),
 [q,D],'15 0.1;30 0.15;51 0.2;84 0.25;132 0.3;215 0.4;105 0.3',Re,(q,d)=>4e3*q/(Math.PI*d),
 T`Re=\dfrac{vD}{\nu},\qquad v=\dfrac{4Q}{\pi D^2}`,T`\dfrac{4\cdot @1}{1000\pi\cdot @2\cdot @nu}`,
 T`Converti la portata in metri cubi al secondo e dividila per l’area. La velocità media vale circa $1{,}49\,\mathrm{m/s}$. Il numero supera ampiamente $4000$, quindi il moto è turbolento.|Convert flow to cubic metres per second and divide by area. Mean speed is about $1{,}49\,\mathrm{m/s}$. The number far exceeds $4000$, indicating turbulent flow.|Pasa el caudal a metros cúbicos por segundo y divide por el área. La velocidad media vale unos $1{,}49\,\mathrm{m/s}$. El número supera ampliamente $4000$ y el flujo es turbulento.`);
 fig(tubo);
 s(2,T`Olio in moto permanente in una condotta circolare piena. Trova la velocità media alla soglia inferiore convenzionale $Re=2000$.|Steady oil flow in a full circular pipe. Find mean speed at the conventional lower threshold $Re=2000$.|Aceite en régimen permanente en una tubería circular llena. Halla la velocidad media en el umbral inferior convencional $Re=2000$.`,
 [nu,D],'0.00006 0.1;0.00009 0.15;0.00015 0.2;0.0002 0.25;0.00012 0.3;0.00022 0.4',v,(u,d)=>2000*u/d,null,T`\dfrac{2000\cdot @1}{@2}`);
 fig({acqua:'0,0 5,0 5,3 0,3',linee:'0,0 5,0 5,3 0,3 0,0',quote:'0 0,5 0,b,0.6;5 0,5 3,h,0.6',etichette:'2.5,1.5,Q'});
 s(3,wat(T`Nel condotto rettangolare pieno usa il diametro equivalente basato sul contorno bagnato. Trova $Re$ dalla portata.|In the full rectangular duct use the equivalent diameter based on wetted perimeter. Find $Re$ from flow rate.|En el conducto rectangular lleno usa el diámetro equivalente basado en el perímetro mojado. Deduce $Re$ del caudal.`),
 [b,h,Q],'0.3 0.2 0.09;0.45 0.25 0.18;0.5 0.3 0.21;0.4 0.2 0.15;0.6 0.35 0.33;0.5 0.4 0.26;0.4 0.3 0.18',Re,(b,h,q)=>2e6*q/(b+h),
 T`D_e=\dfrac{4A}{C},\qquad Re=\dfrac{QD_e}{A\nu}`,T`\dfrac{2\cdot @3}{(@1+@2)\cdot @nu}`,
 T`Tutti i lati sono bagnati. Sostituisci il perimetro del rettangolo e semplifica l’area. Come controllo si hanno $v=1{,}5\,\mathrm{m/s}$ e $D_e\simeq0{,}343\,\mathrm m$, coerenti con il regime turbolento.|All sides are wetted. Insert the rectangle perimeter and cancel area. A check gives $v=1{,}5\,\mathrm{m/s}$ and $D_e\simeq0{,}343\,\mathrm m$, consistent with turbulent flow.|Todos los lados están mojados. Sustituye el perímetro del rectángulo y simplifica el área. Se comprueba que $v=1{,}5\,\mathrm{m/s}$ y $D_e\simeq0{,}343\,\mathrm m$, coherentes con el flujo turbulento.`);
}
