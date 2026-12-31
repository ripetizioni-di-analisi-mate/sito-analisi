import {problemiIdraulica as problemi} from '../../problemi-meccanica.mjs';

export default function(banca){
 const {parte,schema}=banca,{serie:s,col}=problemi(banca),T=String.raw;
 const abbina=(p,t)=>p.split('|').map((x,i)=>x+' '+t.split('|')[i]).join('|');
 const d=(n,v)=>[n,col(v)];
 const fig=f=>schema({riferimento:0,...f});
 const g=9.81,pi=Math.PI,rt=Math.sqrt;
 const v=d('v:m/s','1.2 1.8 2.4 1.6 2 2.2 1.5'),Q=d('Q:m^3/s','0.04 0.06 0.075 0.048 0.09 0.055 0.08');
 const A=d('A:m^2','0.03 0.04 0.05 0.024 0.06 0.035 0.04'),D=d('D:m','0.2 0.25 0.3 0.15 0.25 0.2 0.25');
 const vers=(p,t)=>t.split('|').map(z=>z+' '+p).join('|');
 const cos=t=>Math.cos(t*pi/180),sin=t=>Math.sin(t*pi/180);
 const a=d('A_1:m^2','0.06 0.08 0.09 0.06 0.1 0.08 0.08'),b=d('A_2:m^2','0.03 0.04 0.05 0.03 0.05 0.04 0.04');
 const p=d('p:kPa','120 180 140 210 96 156 150'),u=d('p_1:kPa','150 180 160 110 125 165 140'),w=d('p_2:kPa','142 174 154 101 120 159 135');
 const v1=d('v_1:m/s','0.8 1.2 1.4 1.1 1.5 0.9 1'),v2=d('v_2:m/s','1.5 2 2.4 2.2 2.8 2.5 2');
 const W=d(T`\mathcal V:m^3`,'0.04 0.12 0.09 0.06 0.18 0.08 0.1'),th=d(T`\theta:°`,'30 60 45 75 40 35 60');
 const fx='F_x:kN',fy='F_y:kN',S='S:kN',q='Q:m^3/s';
 const water=t=>vers(T`$\rho=1000\,\mathrm{kg/m^3}$, $\gamma=9{,}81\,\mathrm{kN/m^3}$.`,abbina(T`Acqua incomprimibile in moto permanente. Il tratteggio delimita il volume di controllo. Pressioni relative idrostatiche nelle sezioni e $\beta=1$ salvo dato diverso.|Steady incompressible water flow. Dashes outline the control volume. Use hydrostatic gauge pressures across sections and $\beta=1$ unless stated otherwise.|Agua incompresible en régimen permanente. El trazo discontinuo delimita el volumen de control. Presiones relativas hidrostáticas en las secciones y $\beta=1$ salvo dato distinto.`,t));
 const plan=t=>water(abbina(T`Vista in pianta, $x$ a destra e $y$ in alto sul foglio. Le pressioni sono riferite ai baricentri.|Plan view with $x$ rightwards and $y$ up the page. Pressures refer to section centroids.|Vista en planta con $x$ a la derecha e $y$ hacia arriba en la hoja. Presiones referidas a los centroides.`,t));
 const plane=f=>schema(f);
 const straight={acqua:'0,-0.6 6,-0.6 6,0.6 0,0.6',linee:'0,-0.6 6,-0.6;0,0.6 6,0.6',frecce:'0.3,0,1.8,0,v₁;4.2,0,5.7,0,v₂',tratteggi:'0,-0.75 6,-0.75 6,0.75 0,0.75 0,-0.75',etichette:'0,1.05,1;6,1.05,2'};
 const neck={...straight,acqua:'0,-0.8 1,-0.8 5,-0.4 6,-0.4 6,0.4 5,0.4 1,0.8 0,0.8',linee:'0,-0.8 1,-0.8 5,-0.4 6,-0.4;0,0.8 1,0.8 5,0.4 6,0.4',tratteggi:'0,-1 6,-0.6 6,0.6 0,1 0,-1',etichette:'0,1.28,1;6,0.9,2'};
 const tube=t=>plan(abbina(T`Il volume comprende l’acqua nel raccordo orizzontale fra $1$ e $2$. Il peso è perpendicolare al piano.|The volume contains water in the horizontal fitting between $1$ and $2$. Weight is normal to the plane.|El volumen contiene el agua en la pieza horizontal entre $1$ y $2$. El peso es perpendicular al plano.`,t));
 parte('flusso','Flussi e pressioni sulle sezioni|Fluxes and pressure forces|Flujos y empujes de presión',['volume-di-controllo','flusso-di-quantita-di-moto','coefficiente-beta','spinta-sulle-sezioni']);
 plane(straight);
 s(1,tube(T`Trova la componente lungo $x$ della spinta di pressione sul fluido alla sezione di uscita.|Find the $x$ component of pressure force on water at the outlet.|Halla la componente en $x$ del empuje de presión sobre el agua en la salida.`),
 [w,A],T`\Pi_{2x}:kN`,(p,A)=>-p*A,
 T`\vec\Pi_2=p_2 A\hat n_2,\qquad \hat n_2=-\hat x`,T`-@1\cdot @2`,
 T`La normale interna alla sezione di uscita punta a monte. Il segno è negativo anche se l’acqua si muove verso destra. Moltiplicando chilopascal per metri quadrati si ottengono chilonewton.|The inward normal at the outlet points upstream. The sign is negative even though water flows rightwards. Kilopascals times square metres give kilonewtons.|La normal interior en la salida apunta aguas arriba. El signo es negativo aunque el agua avance a la derecha. Kilopascales por metros cuadrados dan kilonewtons.`);
 plane(straight);
 s(2,tube(T`Dalla portata e dall’area ricava il modulo del flusso di quantità di moto in uscita.|Use discharge and area to find the magnitude of the outgoing momentum flux.|Con el caudal y el área halla el módulo del flujo de cantidad de movimiento en la salida.`),
 [Q,A],T`M_2:kN`,(q,a)=>q*q/a,null,T`\dfrac{@rho\cdot @1^2}{1000\cdot @2}`);
 plane(straight);
 s(2,tube(T`Usa il coefficiente $\beta$ dato per calcolare il modulo del flusso entrante dalla portata e dalla velocità media.|Use the given $\beta$ to find the incoming momentum flux magnitude from discharge and mean speed.|Usa el coeficiente $\beta$ dado para hallar el módulo del flujo entrante de cantidad de movimiento a partir del caudal y de la velocidad media.`),
 [v1,Q,d(T`\beta`,'1.06 1.1 1.03 1.04 1.08 1.12 1.05')],T`M_1:kN`,(v,q,B)=>B*q*v,null,T`\dfrac{@3\cdot @rho\cdot @2\cdot @1}{1000}`);
 plane(neck);
 s(3,tube(T`Dalle aree e dalla portata trova la risultante di tutte le forze esterne sull’acqua lungo $x$.|Given areas and discharge find the resultant of all external forces on the water along $x$.|Con las áreas y el caudal halla la resultante de todas las fuerzas externas sobre el agua según $x$.`),
 [Q,a,b],T`\Sigma F_x:kN`,(q,a,b)=>q*q*(1/b-1/a),
 T`\begin{cases}v_i=\dfrac Q{A_i}\\\Sigma F_x=\rho Q(v_2-v_1)\end{cases}`,T`\dfrac{@rho\cdot @1^2}{1000}\left(\dfrac1{@3}-\dfrac1{@2}\right)`,
 T`La continuità dà le velocità. L’equazione globale comprende pressione e reazione delle pareti nella risultante. La velocità passa da $1$ a $2\,\mathrm{m/s}$, quindi il flusso di quantità di moto aumenta e la risultante punta a destra.|Continuity gives the speeds. The momentum balance includes pressure and wall reaction in the resultant. Speed rises from $1$ to $2\,\mathrm{m/s}$, so momentum flux increases and the resultant points right.|La continuidad da las velocidades. El balance de cantidad de movimiento incluye presión y reacción de las paredes en la resultante. La velocidad pasa de $1$ a $2\,\mathrm{m/s}$ y aumenta el flujo de cantidad de movimiento, de modo que la resultante apunta a la derecha.`);

 parte('raccordi','Riduzioni, ugelli e diffusori|Reducers, nozzles and diffusers|Reducciones, boquillas y difusores',['spinta-su-una-riduzione','ugello','diffusore','reazione-delle-pareti']);
 const taper=t=>tube(abbina(T`Trova la componente lungo $x$ della forza dell’acqua sulle pareti.|Find the $x$ component of the force of water on the walls.|Halla la componente según $x$ de la fuerza del agua sobre las paredes.`,t));
 plane(straight);
 s(1,taper('Il tubo rettilineo ha area costante e una caduta di pressione assegnata.|The straight pipe has constant area and the given pressure drop.|El tubo recto tiene área constante y una caída de presión dada.'),
 [d(T`\Delta p:kPa`,'8 5 9 10 4 6 7'),A],fx,(p,A)=>p*A,null,T`@1\cdot @2`);
 plane(neck);
 s(2,taper('Nella riduzione entrambe le pressioni sono misurate.|Both pressures are measured in the reducer.|Se miden ambas presiones en la reducción.'),
 [a,b,u,w,Q],fx,(a,b,p,r,Q)=>p*a-r*b-Q*Q*(1/b-1/a),
 T`\begin{cases}A_1v_1=A_2v_2=Q\\ \rho Q(v_2-v_1)=p_1A_1-p_2A_2+R_x\\F_x=-R_x\end{cases}`,T`\left[@3\cdot @1-@4\cdot @2-\dfrac{@rho\cdot @5^2}{1000}\left(\dfrac1{@2}-\dfrac1{@1}\right)\right]`,
 T`La pressione in uscita spinge verso sinistra. Dalla spinta netta sottraiamo la forza che accelera il fluido, ottenendo la forza sul raccordo. Il risultato è positivo e minore della sola spinta netta delle pressioni.|Outlet pressure pushes left. Subtract the force accelerating the water from net pressure thrust to find the force on the fitting. The result is positive and smaller than net pressure thrust alone.|La presión de salida empuja a la izquierda. Del empuje neto restamos la fuerza que acelera el agua y obtenemos la fuerza sobre la pieza. El resultado es positivo y menor que el empuje neto de las presiones.`);
 const dif={...straight,acqua:'0,-0.4 6,-0.8 6,0.8 0,0.4',linee:'0,-0.4 6,-0.8;0,0.4 6,0.8',tratteggi:'0,-0.6 6,-1 6,1 0,0.6 0,-0.6',etichette:'0,0.9,1;6,1.28,2'};
 plane(dif);
 s(2,taper(T`Nel diffusore di aree $A_1,A_2$ si misura la stessa pressione $p$ nelle due sezioni.|In a diffuser of areas $A_1,A_2$ both sections have the same measured pressure $p$.|En el difusor de áreas $A_1,A_2$ se mide la misma presión $p$ en ambas secciones.`),
 [p,Q,['A_1:m^2',b[1]],['A_2:m^2',a[1]]],fx,(p,Q,a,b)=>p*(a-b)-Q*Q*(1/b-1/a),null,T`\left[@1(@3-@4)+\dfrac{@rho\cdot @2^2}{1000}\left(\dfrac1{@3}-\dfrac1{@4}\right)\right]`);
 plane(neck);
 s(3,taper(T`Un ugello scarica in atmosfera. Usa Bernoulli senza perdite con $\alpha=1$ per ricavare prima la pressione iniziale.|A nozzle discharges into the atmosphere. First use lossless Bernoulli with $\alpha=1$ to find the inlet pressure.|Una boquilla descarga a la atmósfera. Usa primero Bernoulli sin pérdidas con $\alpha=1$ para hallar la presión de entrada.`),
 [v1,v2,Q],fx,(a,b,q)=>q*(b-a)**2/(2*a),
 T`\begin{cases}p_1=\dfrac{\rho}{2}(v_2^2-v_1^2)\\A_1=\dfrac Q{v_1}\\F_x=p_1A_1-\rho Q(v_2-v_1)\end{cases}`,T`\dfrac{@rho\cdot @3(@2-@1)^2}{2000\cdot @1}`,
 T`La pressione relativa di uscita è nulla. Inseriamo pressione e area iniziali nel bilancio orizzontale e raccogliamo il quadrato della differenza. Per velocità uguali spariscono sia la differenza di pressione sia la forza sulle pareti.|Outlet gauge pressure is zero. Insert inlet pressure and area in the horizontal balance and factor the squared difference. For equal speeds both the pressure difference and the wall force vanish.|La presión relativa de salida es nula. Sustituimos la presión y el área de entrada en el balance horizontal y agrupamos el cuadrado de la diferencia. Para velocidades iguales se anulan la diferencia de presión y la fuerza sobre las paredes.`);


 parte('gomiti','Gomiti in pianta e inversioni|Horizontal bends and reversals|Codos horizontales e inversiones',['spinta-su-un-gomito','proiezione-sugli-assi','curva-a-180']);
 const elbow={nodi:'A,0,0,-;B,3,0,-;C,3,3,-',condotte:'A-B-C,0.7',tratteggi:'0,-0.5 3.5,-0.5 3.5,3 2.5,3 2.5,0.5 0,0.5 0,-0.5',frecce:'0.3,0,1.7,0,v₁;3,1,3,2.4,v₂',etichette:'0,0.8,1;3.7,3,2'};
 const back={...elbow,nodi:'A,0,0,-;B,3,0,-;C,3,2,-;D,0,2,-',condotte:'A-B-C-D,0.7',tratteggi:'0,-0.5 3.5,-0.5 3.5,2.5 0,2.5 0,1.5 2.5,1.5 2.5,0.5 0,0.5 0,-0.5',frecce:'0.3,0,1.7,0,v₁;2,2,0.6,2,v₂',etichette:'0,0.8,1;0,2.8,2'};
 const bend={nodi:'A,0,0,-;B,3,0,-;C,5,2,-',condotte:'A-B-C,0.65',tratteggi:'0,-0.48 3.2,-0.48 5.34,1.66 4.66,2.34 2.8,0.48 0,0.48 0,-0.48',linee:'3,0 6,0',etichette:'0,0.8,1;5.5,2.4,2;4.7,0.44,θ',frecce:'0.3,0,1.7,0,v₁;3.6,0.6,4.6,1.6,v₂'};
 const curve=t=>tube(abbina(T`Area costante, ingresso lungo $+x$. Calcola la forza dell’acqua sul gomito.|Constant area, inlet along $+x$. Find the force of water on the bend.|Área constante y entrada según $+x$. Calcula la fuerza del agua sobre el codo.`,t));
 plane(elbow);
 s(1,curve(T`Per uscita lungo $+y$ ricava la sola componente $x$.|For an outlet along $+y$ find only the $x$ component.|Con salida según $+y$ halla solo la componente $x$.`),
 [A,u,v],fx,(A,p,v)=>A*(p+v*v),null,T`@1\left(@2+\dfrac{@rho\cdot @3^2}{1000}\right)`);
 plane(elbow);
 s(2,curve(T`Per uscita lungo $+y$ ricava la componente $y$ con segno.|For an outlet along $+y$ find the signed $y$ component.|Con salida según $+y$ halla la componente $y$ con signo.`),
 [w,Q,A],fy,(p,q,A)=>-A*p-q*q/A,
 T`\begin{cases}\rho Qv_2=-p_2A+R_y\\v_2=\dfrac QA,\quad F_y=-R_y\end{cases}`,T`-\left(@1\cdot @3+\dfrac{@rho\cdot @2^2}{1000\cdot @3}\right)`,
 T`La pressione in uscita è diretta in senso opposto al moto uscente. La parete deve vincere questa forza e impartire quantità di moto positiva. Per reazione il gomito riceve una forza verso il basso nel disegno.|Outlet pressure acts against outgoing flow. The wall must overcome this force and impart positive momentum. The reaction on the bend points down the page.|La presión de salida se opone al flujo saliente. La pared debe vencer esta fuerza y aportar cantidad de movimiento positiva. Por reacción la fuerza sobre el codo apunta hacia abajo en el dibujo.`);
 plane(back);
 s(2,curve(T`In una curva a $180^\circ$ ricava la componente $x$ con pressioni diverse.|For a $180^\circ$ return bend find the $x$ component with unequal pressures.|En un codo de $180^\circ$ halla la componente $x$ con presiones diferentes.`),
 [u,w,A,v],fx,(p,z,A,v)=>A*(p+z+2*v*v),null,T`@3\left(@1+@2+\dfrac{2\cdot @rho\cdot @4^2}{1000}\right)`);
 plane(bend);
 s(3,curve(T`Con la stessa pressione alle due sezioni e deviazione antioraria $\theta$ trova il modulo della risultante nel piano.|For equal pressure at both sections and counterclockwise deflection $\theta$ find the magnitude of the in-plane resultant.|Con la misma presión en ambas secciones y desviación antihoraria $\theta$ halla el módulo de la resultante en el plano.`),
 [th,p,v,A],'F:kN',(t,p,v,A)=>2*A*(p+v*v)*sin(t/2),
 T`K=A(p+\rho v^2),\quad\begin{cases}F_x=K(1-\cos\theta)\\F_y=-K\sin\theta\end{cases}`,T`2\cdot @4\left(@2+\dfrac{@rho\cdot @3^2}{1000}\right)\sin\left(\dfrac{@1}{2}\right)`,
 T`Le pressioni e i flussi agiscono lungo le tangenti di ingresso e di uscita. Sommando i quadrati delle componenti si ottiene $2K^2(1-\cos\theta)$. Con una deviazione di $60^\circ$ il modulo coincide con $K$.|Pressure and momentum flux terms follow the inlet and outlet tangents. The sum of squared components is $2K^2(1-\cos\theta)$. At a deflection of $60^\circ$ the magnitude equals $K$.|Las presiones y los flujos siguen las tangentes de entrada y salida. Al sumar los cuadrados de las componentes se obtiene $2K^2(1-\cos\theta)$. Con una desviación de $60^\circ$ el módulo coincide con $K$.`);

 parte('peso','Peso e reazioni verticali|Weight and vertical reactions|Peso y reacciones verticales',['peso-del-volume','reazione-delle-pareti','equazione-globale']);
 const vert=t=>water(abbina(T`Piano verticale con $x$ verso destra e $y$ in alto. Il volume comprende l’acqua fra $1$ e $2$. Le pressioni sono riferite ai baricentri.|Vertical plane with $x$ to the right and $y$ upwards. The volume includes the water between $1$ and $2$. Pressures refer to centroids.|Plano vertical con $x$ hacia la derecha e $y$ hacia arriba. El volumen contiene el agua entre $1$ y $2$. Presiones referidas a los centroides.`,t));
 const fall={nodi:'A,0,3,-;B,3,3,-;C,3,0,-',condotte:'A-B-C,0.7',tratteggi:'0,3.5 3.5,3.5 3.5,0 2.5,0 2.5,2.5 0,2.5 0,3.5',frecce:'0.3,3,1.7,3,v₁;3,2.4,3,0.7,v₂',etichette:'0,3.8,1;3.8,0,2'};
 const rise={nodi:'A,0,0,-;B,0,4,-',condotte:'A-B,0.7',tratteggi:'-0.5,0 -0.5,4 0.5,4 0.5,0 -0.5,0',frecce:'0,1.3,0,2.7,v',etichette:'0.85,0,1;0.85,4,2',quote:'0 0,0 4,L,-1.2'};
 plane(straight);
 s(1,vert('In un tubo orizzontale trova la componente verticale della forza del fluido sulle pareti dal volume d’acqua.|In a horizontal pipe use water volume to find the vertical component of the fluid force on the walls.|En una tubería horizontal halla la componente vertical de la fuerza del fluido sobre las paredes con el volumen de agua.'),
 [W],fy,W=>-g*W,null,T`-@gamma\cdot @1`);
 plane(elbow);
 s(2,vert(T`Gomito con ingresso orizzontale e uscita in alto di area $A$. Trova la reazione verticale delle pareti sul fluido, peso incluso.|The bend has a horizontal inlet and an upward outlet of area $A$. Find the vertical wall reaction on the water including weight.|Codo con entrada horizontal y salida ascendente de área $A$. Halla la reacción vertical de las paredes sobre el agua incluyendo el peso.`),
 [A,W,v2,w],'R_y:kN',(A,W,v,p)=>A*(p+v*v)+g*W,
 T`\begin{cases}\rho Qv_2=-p_2A-\gamma\mathcal V+R_y\\Q=Av_2\end{cases}`,T`\left[@1\left(@4+\dfrac{@rho\cdot @3^2}{1000}\right)+@gamma\cdot @2\right]`,
 T`Pressione e peso puntano verso il basso. Isoliamo la reazione verso l’alto nella proiezione verticale. La reazione supera la somma dei moduli di peso e spinta perché la corrente acquista quantità di moto verticale.|Pressure and weight point downwards. Isolate the upward wall reaction in the vertical balance. It exceeds the sum of weight and pressure force magnitudes because the flow gains vertical momentum.|Presión y peso apuntan hacia abajo. Despejamos la reacción ascendente del balance vertical. Supera la suma de los módulos del peso y del empuje porque la corriente adquiere cantidad de movimiento vertical.`);
 plane(fall);
 s(2,vert(T`Il gomito riceve acqua in orizzontale e scarica verticalmente in basso in atmosfera. Dal volume d’acqua trova la componente verticale della forza dell’acqua sul gomito.|The bend takes horizontal inflow and discharges vertically downwards into air. Use the water volume to find the vertical component of the water force on the bend.|El codo recibe agua horizontalmente y descarga verticalmente hacia abajo a la atmósfera. A partir del volumen de agua halla la componente vertical de la fuerza del agua sobre el codo.`),
 [Q,v2,W],fy,(q,v,W)=>q*v-g*W,null,T`\left(\dfrac{@rho\cdot @1\cdot @2}{1000}-@gamma\cdot @3\right)`);
 plane(rise);
 s(3,vert(T`In un tubo verticale di area costante l’acqua sale di $L$ e la pressione cala di $\Delta p$. Trova la forza verticale dell’acqua sulle pareti.|In a vertical pipe of constant area water rises by $L$ and pressure drops by $\Delta p$. Find the vertical force of water on the walls.|En un tubo vertical de área constante el agua sube $L$ y la presión baja $\Delta p$. Halla la fuerza vertical del agua sobre las paredes.`),
 [d('L:m','3 5 4 2.5 6 8 4'),A,d(T`\Delta p:kPa`,'32 54 45 26 65 85 43')],fy,(l,A,p)=>A*(p-g*l),
 T`\mathcal V=AL,\quad 0=\Delta p\,A-\gamma AL+R_y`,T`@2(@3-@gamma\cdot @1)`,
 T`La velocità è la stessa alle due sezioni. La spinta netta supera il peso e il resto equilibra l’attrito. L’acqua trascina le pareti verso l’alto. Senza perdite il calo di pressione uguaglierebbe il peso specifico per il dislivello.|Velocity is unchanged across the pipe. Net pressure thrust exceeds weight and the excess balances friction. Water drags the walls upwards. Without losses the pressure drop would equal specific weight times rise.|La velocidad es igual en ambas secciones. El empuje neto supera el peso y el resto equilibra el rozamiento. El agua arrastra las paredes hacia arriba. Sin pérdidas la caída de presión igualaría el peso específico por el desnivel.`);


 parte('getti','Getti su piastre e pale|Jets on plates and vanes|Chorros sobre placas y álabes',['getto-su-piastra-normale','getto-su-piastra-inclinata','getto-su-una-pala']);
 const j=d('v:m/s','8 10 12 9 14 15 11'),jet=t=>plan(abbina(T`Il volume taglia il getto libero prima e dopo l’urto con una superficie fissa liscia. Pressione atmosferica, peso e perdite trascurabili, velocità di modulo invariato in uscita. Ingresso lungo $+x$.|The volume cuts the free jet before and after impact on a smooth fixed surface. Use atmospheric pressure, negligible weight and losses and unchanged exit speed. Inflow is along $+x$.|El volumen corta el chorro libre antes y después del impacto sobre una superficie lisa fija. Presión atmosférica, peso y pérdidas despreciables y rapidez de salida sin cambio. Entrada según $+x$.`,t));
 const normal={acqua:'0,-0.25 3,-0.25 3.2,-0.5 3.2,-2 3.45,-2 3.45,2 3.2,2 3.2,0.5 3,0.25 0,0.25',solidi:'3.45,-2.4 3.75,-2.4 3.75,2.4 3.45,2.4',tratteggi:'0,-0.45 2.85,-0.45 2.85,-2 3.45,-2 3.45,2 2.85,2 2.85,0.45 0,0.45 0,-0.45',frecce:'0.3,0,1.8,0,v;3.3,0.7,3.3,1.8,;3.3,-0.7,3.3,-1.8,'};
 const plat={acqua:'0,-0.24 2.7,-0.24 1.65,-2 1.85,-2 4.65,2 4.3,2 3.1,0.24 0,0.24',solidi:'1.85,-2 2.05,-2.15 4.85,1.85 4.65,2',frecce:'0.2,0,1.65,0,v;3.48,0.6,4.35,1.85,;2.65,-0.7,1.83,-1.88,',tratteggi:'0,-0.45 2.15,-0.45 1.28,-2 1.85,-2 4.65,2 4.1,2 2.95,0.45 0,0.45 0,-0.45',linee:'3.25,0 5.3,0',etichette:'4.35,0.42,α;4.35,2.38,Q₊;1.45,-2.33,Q₋'};
 const angle=d(T`\alpha:°`,'30 45 60 75 40 35 60');
 plane(normal);
 s(1,jet('La piastra è normale al getto. Trova la spinta orizzontale sulla piastra.|The jet strikes a plate normally. Find its horizontal thrust on the plate.|El chorro incide perpendicularmente en una placa. Halla el empuje horizontal sobre la placa.'),
 [j,Q],fx,(v,Q)=>v*Q,null,T`\dfrac{@rho\cdot @2\cdot @1}{1000}`);
 plane(plat);
 s(2,jet(T`La piastra forma un angolo acuto $\alpha$ con il getto. Trova il modulo della spinta normale alla piastra.|The plate makes an acute angle $\alpha$ with the jet. Find the magnitude of normal thrust on the plate.|La placa forma un ángulo agudo $\alpha$ con el chorro. Halla el módulo del empuje normal sobre la placa.`),
 [Q,j,angle],S,(Q,v,t)=>Q*v*sin(t),
 T`R_n=0-\rho Qv\sin\alpha,\quad S=-R_n`,T`\dfrac{@rho\cdot @1\cdot @2\sin @3}{1000}`,
 T`La normale positiva punta verso la piastra. I due rami uscenti sono tangenti, quindi resta il solo contributo entrante. A incidenza radente la spinta tende a zero e a incidenza normale si recupera l’intero flusso entrante.|The positive normal points towards the plate. Both outlets are tangential, leaving only the incoming contribution. Thrust tends to zero at grazing incidence and equals the entire incoming momentum flux at normal incidence.|La normal positiva apunta hacia la placa. Ambas salidas son tangenciales, así que queda solo el término de entrada. El empuje tiende a cero con incidencia rasante y coincide con todo el flujo entrante de cantidad de movimiento en incidencia normal.`);
 plane(plat);
 s(2,jet(T`La piastra forma un angolo acuto $\alpha$ con il getto. Trova la portata del ramo che torna verso sinistra.|The plate makes an acute angle $\alpha$ with the jet. Find the flow rate of the branch returning left.|La placa forma un ángulo agudo $\alpha$ con el chorro. Halla el caudal de la rama que regresa a la izquierda.`),
 [angle,Q],'Q_-:m^3/s',(t,Q)=>Q*(1-cos(t))/2,null,T`\dfrac{@2(1-\cos @1)}2`);
 const vane={...bend,condotte:"",nodi:"",acqua:'0,-0.2 3.08,-0.2 5.14,1.86 4.86,2.14 2.92,0.2 0,0.2',linee:'3,0 6,0;1.4,-0.2 3.1,-0.2 4.5,1.2'};
 plane(vane);
 s(3,jet(T`Una pala devia tutto il getto di $\theta$ in senso antiorario. Trova la componente $y$ della forza del getto sulla pala.|A vane deflects the whole jet counterclockwise by $\theta$. Find the $y$ component of the jet force on the vane.|Un álabe desvía todo el chorro un ángulo $\theta$ en sentido antihorario. Halla la componente $y$ de la fuerza del chorro sobre el álabe.`),
 [j,th,d('Q:m^3/s','0.045 0.065 0.06 0.054 0.1 0.05 0.07')],fy,(v,t,Q)=>-Q*v*sin(t),
 T`\rho Q(v\sin\theta-0)=R_y,\qquad F_y=-R_y`,T`-\dfrac{@rho\cdot @3\cdot @1\sin @2}{1000}`,
 T`La pala comunica al getto quantità di moto positiva lungo $y$. La forza sulla pala ha segno opposto. Il modulo della componente verticale è inferiore al flusso di quantità di moto in ingresso perché l’angolo è acuto.|The vane gives the jet positive momentum along $y$. The force on the vane has the opposite sign. Its component magnitude is below the incoming momentum flux since the angle is acute.|El álabe comunica cantidad de movimiento positiva al chorro según $y$. La fuerza en el álabe tiene signo opuesto. El módulo de su componente es inferior al flujo entrante de cantidad de movimiento porque el ángulo es agudo.`);

 parte('paratoie','Paratoie e corrente libera|Gates in open channels|Compuertas en canales abiertos',['spinta-su-una-paratoia','paratoia-e-spinta-idrostatica','energia-e-quantita-di-moto']);
 const gate={acqua:'0,0 7,0 7,0.6 4,0.6 3.35,0.85 3.15,3 0,3',pelo:'0,3.15,3;4,7,0.6',solidi:'3.15,0.85 3.35,0.85 3.35,3.6 3.15,3.6;0,-0.22 7,-0.22 7,0 0,0',tratteggi:'0,0 0,3.2 3.15,3.2 3.15,0.85 3.35,0.85 3.35,0.76 7,0.76 7,0 0,0',frecce:'0.35,1.2,1.35,1.2,v₁;4.7,0.3,6.45,0.3,v₂',quote:'0 0,0 3,h₁,-0.7;7 0,7 0.6,h₂,0.7',etichette:'0.3,3.6,1;6.7,1.1,2'};
 const B=d('b:m','1.2 1.4 1.5 1 1.6 2 1.2'),h1=d('h_1:m','1.1 1.3 1.5 1.2 1.8 1.4 1.25'),h2=d('h_2:m','0.06 0.05 0.07 0.06 0.05 0.04 0.06'),U=d('Q:m^3/s','0.27 0.29 0.45 0.24 0.4 0.38 0.3');
 const open=t=>vert(abbina(T`Canale rettangolare orizzontale di larghezza $b$ con paratoia. Il flusso va da monte a valle verso destra. Trascura l’attrito di fondo e sponde e tieni conto della spinta idrostatica a entrambe le sezioni quando calcoli il bilancio.|Horizontal rectangular channel of width $b$ with a gate. Flow is downstream to the right. Neglect bed and side friction and include hydrostatic thrust on both sections in the force balance.|Canal rectangular horizontal de anchura $b$ con compuerta. El flujo va aguas abajo hacia la derecha. Desprecia el rozamiento de fondo y paredes e incluye el empuje hidrostático en ambas secciones en el balance de fuerzas.`,t));
 plane(gate);
 s(1,open('Trova il modulo della sola spinta di pressione in ingresso.|Find the magnitude of the inlet pressure force alone.|Halla el módulo del empuje de presión solo en la entrada.'),
 [B,h1],T`\Pi_1:kN`,(b,h)=>g*b*h*h/2,null,T`\dfrac{@gamma\cdot @1\cdot @2^2}{2}`);
 plane(gate);
 s(2,open('Dalle profondità calcola la risultante orizzontale delle sole pressioni alle sezioni estreme.|Use the depths to find the horizontal resultant of pressure forces alone at the two ends.|Con las profundidades calcula la resultante horizontal de las presiones en las dos secciones extremas.'),
 [h1,h2,B],T`\Pi_x:kN`,(a,c,b)=>g*b*(a*a-c*c)/2,
 T`\Pi_x=\Pi_1-\Pi_2,\qquad \Pi_i=\gamma b\int_0^{h_i}s\,ds`,T`\dfrac{@gamma\cdot @3(@1^2-@2^2)}{2}`,
 T`Misuriamo qui la profondità locale dalla superficie verso il basso. I diagrammi triangolari agiscono verso l’interno e si sottraggono. La risultante è positiva e si annullerebbe per tiranti uguali.|Here local depth is measured downwards from the water surface. The two triangular pressure diagrams act inwards and subtract. The resultant is positive and would vanish at equal depths.|Aquí medimos la profundidad local hacia abajo desde la superficie. Los diagramas triangulares actúan hacia dentro y se restan. La resultante es positiva y se anularía con calados iguales.`);
 plane(gate);
 s(2,open('Trova la differenza fra flusso di quantità di moto uscente ed entrante lungo il canale.|Find outgoing minus incoming momentum flux along the channel.|Halla el flujo de cantidad de movimiento saliente menos el entrante a lo largo del canal.'),
 [B,d('Q:m^3/s','0.256 0.28 0.425 0.245 0.38 0.365 0.29'),h2,h1],T`M_2-M_1:kN`,(b,q,h,k)=>q*q*(1/h-1/k)/b,null,T`\dfrac{@rho\cdot @2^2}{1000\cdot @1}\left(\dfrac1{@3}-\dfrac1{@4}\right)`);
 plane(gate);
 s(3,open('Ricava la componente orizzontale della forza dell’acqua sulla paratoia.|Determine the horizontal component of the water force on the gate.|Determina la componente horizontal de la fuerza del agua sobre la compuerta.'),
 [U,h1,B,h2],fx,(q,h,b,k)=>g*b*(h*h-k*k)/2-q*q*(1/k-1/h)/b,
 T`\begin{cases}v_i=\dfrac Q{bh_i}\\ \rho Q(v_2-v_1)=\dfrac{\gamma b}{2}(h_1^2-h_2^2)-F_x\end{cases}`,T`\left[\dfrac{@gamma\cdot @3(@2^2-@4^2)}2-\dfrac{@rho\cdot @1^2}{1000\cdot @3}\left(\dfrac1{@4}-\dfrac1{@2}\right)\right]`,
 T`Il peso non ha componente orizzontale. La corrente accelera sotto la paratoia e assorbe parte della spinta netta. La forza sulla paratoia punta a destra e rimane inferiore alla differenza delle spinte idrostatiche.|Weight has no horizontal component. Flow accelerates under the gate, taking up part of the net pressure thrust. The gate force points right and remains smaller than the difference of the two hydrostatic forces.|El peso carece de componente horizontal. La corriente se acelera bajo la compuerta y absorbe parte del empuje neto. La fuerza sobre la compuerta apunta a la derecha y es menor que la diferencia entre ambos empujes hidrostáticos.`);
}
