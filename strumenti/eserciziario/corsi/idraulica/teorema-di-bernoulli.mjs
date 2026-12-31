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
 const z=d('z:m','4 6 8 5 9 10 7'),p=d('p:kPa','120 180 140 210 96 156 147.15'),H=d('H:m','22 35 25 32 21 24 30');
 const v1=d('v_1:m/s','0.8 1.2 1.4 1.1 1.5 0.9 1'),v2=d('v_2:m/s','1.5 2 2.4 2.2 2.8 2.5 2');
 const p1=d('p_1:kPa','180 200 160 240 160 140 196.2'),dz=d(T`\Delta z:m`,'3 6 4 8 2 5 7'),dh=d(T`\Delta H:m`,'0.8 1.2 1.4 0.6 0.9 1.8 1');
 const h='h:m',q='Q:m^3/s',speed='v:m/s',press='p:kPa',loss=T`\Delta H:m`;
 const state=t=>vers(T`$g=9{,}81\,\mathrm{m/s^2}$, $\gamma=9{,}81\,\mathrm{kN/m^3}$.`,abbina(T`Acqua incomprimibile in moto permanente senza macchine. Pressioni relative salvo indicazione, quote da uno stesso piano orizzontale. Nelle sezioni vale la distribuzione idrostatica con $\alpha=1$ salvo dato diverso.|Steady incompressible water flow without machines. Use gauge pressures unless specified and elevations from one horizontal datum. Sections have hydrostatic pressure distribution and $\alpha=1$ unless stated otherwise.|Agua incompresible en régimen permanente sin máquinas. Presiones relativas salvo indicación y cotas desde un mismo plano horizontal. Distribución hidrostática en las secciones y $\alpha=1$ salvo dato distinto.`,t));
 const lines={nodi:'A,0,1,-;B,6,1,-',condotte:'A-B,0.5',linee:'0,0 6,0',energia:'0,3.8 6,3.8',piezometrica:'0,3 6,3',etichette:'0.3,4.1,H;0.3,3.25,h;0.35,-0.25,0',quote:'0 0,0 1,z,-0.7',frecce:'2,1.55,3.4,1.55,v'};
 parte('lettura','Lettura delle linee di carico|Reading head lines|Lectura de las líneas de carga',['carico-piezometrico','carico-totale','lettura-delle-linee']);
 fig(lines);
 s(1,state('In una sezione a quota $z$ ricava il carico piezometrico dalla pressione alla quota dell’asse.|At a section of elevation $z$ find the piezometric head from the pressure at the pipe axis.|En una sección a cota $z$ halla la carga piezométrica a partir de la presión en el eje.'),
 [z,p],h,(z,p)=>z+p/g,
 T`p=\gamma(h-z)`,T`@1+\dfrac{@2}{@gamma}`,
 T`Il liquido in un piezometro aperto sale fino alla quota in cui la pressione relativa si annulla. Dividiamo la pressione per il peso specifico e sommiamo la quota dell’asse. L’altezza sopra la presa è $15\,\mathrm m$ e restituisce la pressione assegnata.|Water in an open piezometer rises to the elevation where gauge pressure vanishes. Divide pressure by specific weight and add the pipe elevation. The water depth above the tap is $15\,\mathrm m$, reproducing the given pressure.|El agua del piezómetro abierto sube hasta la cota donde se anula la presión relativa. Dividimos la presión por el peso específico y sumamos la cota del eje. La altura sobre la toma es $15\,\mathrm m$ y reproduce la presión dada.`);
 fig(lines);
 s(2,state(T`La linea dei carichi totali supera la piezometrica di $d$. Conosciuta l’area trova la portata nel verso della freccia.|The energy grade line lies $d$ above the hydraulic grade line. Given the area find the flow rate in the direction shown.|La línea de energía supera a la piezométrica en $d$. Conocida el área halla el caudal en el sentido indicado.`),
 [A,d('d:m','0.08 0.15 0.2 0.11 0.18 0.25 0.16')],q,(A,d)=>A*rt(2*g*d),null,T`@1\sqrt{2\cdot 9{,}81\cdot @2}`);
 fig(lines);
 s(2,state(T`Dal carico totale $H$, dalla quota dell’asse e dalla velocità risali alla pressione all’asse.|Use total head $H$, centreline elevation and speed to find centreline pressure.|Con la carga total $H$, la cota del eje y la velocidad halla la presión en el eje.`),
 [H,z,v],press,(H,z,v)=>g*(H-z)-v*v/2,null,T`@gamma\left(@1-@2-\dfrac{@3^2}{2\cdot9{,}81}\right)`);
 fig({...lines,quote:lines.quote+';6 0.75,6 1.25,D,0.75'});
 s(3,state(T`In un tubo circolare pieno calcola il carico totale con portata, diametro e pressione all’asse assegnati.|In a full circular pipe use the given flow rate, diameter and centreline pressure to find total head.|En una tubería circular llena calcula la carga total con el caudal, diámetro y presión en el eje dados.`),
 [p,z,D,Q],'H:m',(p,z,D,Q)=>z+p/g+8*Q**2/(g*pi*pi*D**4),
 T`\begin{cases}Q=\dfrac{\pi D^2}4 v\\H=z+\dfrac p\gamma+\dfrac{v^2}{2g}\end{cases}`,T`\left(@2+\dfrac{@1}{@gamma}+\dfrac{8\cdot @4^2}{9{,}81\pi^2\cdot @3^4}\right)`,
 T`La continuità fornisce la velocità media da inserire nel carico totale. La potenza quarta nasce dal quadrato dell’area. La piezometrica è a $22\,\mathrm m$ e la linea dei carichi totali deve trovarsi più in alto.|Continuity gives the mean velocity to use in total head. The fourth power comes from squaring the area. The hydraulic grade line is at $22\,\mathrm m$ and the energy grade line must be higher.|La continuidad da la velocidad media que entra en la carga total. La cuarta potencia procede del cuadrado del área. La línea piezométrica está a $22\,\mathrm m$ y la línea de energía debe quedar más alta.`);

 parte('ideale','Bernoulli fra due sezioni|Bernoulli between two sections|Bernoulli entre dos secciones',['continuita','teorema-di-bernoulli','bernoulli-in-pressioni']);
 const flow=t=>state(abbina(T`Il moto va da $1$ a $2$. Trascura le perdite.|Flow is from $1$ to $2$. Neglect losses.|El flujo va de $1$ a $2$. Desprecia las pérdidas.`,t));
 const up={nodi:'A,0,0,-;B,1.5,0,-;C,4.5,2,-;D,6,2,-',condotte:'A-B-C-D,0.5',tratteggi:'1.5,0 6,0',quote:'6 0,6 2,Δz,0.75',etichette:'0,-0.55,1;6,1.5,2',frecce:'0,0.65,1.4,0.65,v₁;4.5,2.65,5.9,2.65,v₂'};
 const neck={acqua:'0,-0.7 2,-0.7 4,-0.35 6,-0.35 6,0.35 4,0.35 2,0.7 0,0.7',linee:'0,-0.7 2,-0.7 4,-0.35 6,-0.35;0,0.7 2,0.7 4,0.35 6,0.35',frecce:'0.2,0,1.6,0,v₁;4.2,0,5.7,0,v₂',etichette:'0,-1.1,1;6,-0.8,2'};
 fig(up);
 s(1,flow(T`In un tubo di area costante il secondo asse è più alto di $\Delta z$. Trova la pressione a valle.|In a constant-area pipe the second centreline is higher by $\Delta z$. Find the downstream pressure.|En una tubería de área constante el segundo eje está $\Delta z$ más alto. Halla la presión aguas abajo.`),
 [p1,dz],'p_2:kPa',(p,z)=>p-g*z,null,T`(@1-@gamma\cdot @2)`);
 fig(neck);
 s(2,flow(T`Nel convergente orizzontale trova la caduta di pressione $p_1-p_2$ dalle velocità.|In the horizontal contraction use the speeds to find the pressure drop $p_1-p_2$.|En el convergente horizontal halla la caída de presión $p_1-p_2$ a partir de las velocidades.`),
 [v2,v1],'p_1-p_2:kPa',(b,a)=>(b*b-a*a)/2,
 T`\dfrac{p_1-p_2}{\gamma}=\dfrac{v_2^2-v_1^2}{2g}`,T`\dfrac{@gamma (@1^2-@2^2)}{2\cdot 9{,}81}`,
 T`Le quote coincidono. L’aumento di energia cinetica è compensato dalla diminuzione di pressione. Il risultato è positivo e dimezzando entrambe le velocità si riduce a un quarto.|Elevations agree. A pressure decrease offsets the increase in kinetic energy. The result is positive and halving both speeds reduces it to one quarter.|Las cotas coinciden. El aumento de energía cinética se compensa con la disminución de presión. El resultado es positivo y al reducir ambas velocidades a la mitad se reduce a la cuarta parte.`);
 fig(neck);
 s(2,flow(T`Nel convergente orizzontale calcola il carico piezometrico di valle dal valore di monte e dalle velocità.|In the horizontal contraction find downstream piezometric head from its upstream value and the speeds.|En el convergente horizontal halla la carga piezométrica de salida con su valor de entrada y las velocidades.`),
 [v1,d('h_1:m','16 24 32 20 18 30 25'),v2],'h_2:m',(a,h,b)=>h+(a*a-b*b)/(2*g),null,T`\left(@2+\dfrac{@1^2-@3^2}{2\cdot9{,}81}\right)`);
 const neckUp={...up,condotte:'A-B-C,0.72;C-D,0.38',etichette:'0,-0.65,1;6,1.5,2;1,-0.65,A₁;4.7,1.4,A₂'};
 const ar=d('A_1:m^2','0.06 0.08 0.09 0.06 0.1 0.08 0.08'),at=d('A_2:m^2','0.03 0.04 0.05 0.03 0.05 0.04 0.04');
 fig(neckUp);
 s(3,flow(T`La seconda sezione è più alta di $\Delta z$. Per la portata e le aree assegnate ricava la pressione di valle.|Section two is higher by $\Delta z$. For the given flow rate and areas find downstream pressure.|La segunda sección está $\Delta z$ más alta. Con el caudal y las áreas dados halla la presión aguas abajo.`),
 [ar,at,Q,dz,p1],'p_2:kPa',(A,B,Q,z,p)=>p-g*z+Q**2*(1/A**2-1/B**2)/2,
 T`\begin{cases}A_1v_1=A_2v_2=Q\\p_1-p_2=\gamma\left(\Delta z+\dfrac{v_2^2-v_1^2}{2g}\right)\end{cases}`,T`\left[@5-@gamma\left(@4+\dfrac{@3^2}{2\cdot9{,}81}\left(\dfrac1{@2^2}-\dfrac1{@1^2}\right)\right)\right]`,
 T`La continuità fissa le velocità e Bernoulli dà la differenza di pressione. L’area si dimezza e la velocità raddoppia. Il calo di pressione deve superare il contributo della sola salita perché anche il carico cinetico aumenta.|Continuity fixes both speeds and Bernoulli gives the pressure difference. Area halves and speed doubles. Pressure drops by more than the elevation term alone since velocity head also increases.|La continuidad fija ambas velocidades y Bernoulli da la diferencia de presión. El área se reduce a la mitad y la velocidad se duplica. La caída de presión supera el término de elevación porque también aumenta la carga cinética.`);


 parte('reale','Energia trasportata e perdite|Energy flux and losses|Energía transportada y pérdidas',['coefficiente-di-ragguaglio','bernoulli-per-correnti','perdita-di-carico','bernoulli-fluidi-reali']);
 const fall={nodi:'A,0,0,-;B,6,0,-',condotte:'A-B,0.5',energia:'0,3.8 6,2.1',piezometrica:'0,3.2 6,1.5',etichette:'0,4.1,H₁;6,2.4,H₂;0,-0.5,1;6,-0.5,2',frecce:'1.6,0.6,3,0.6,Q'};
 const J=d('H_1:m','24 32 19 40 27 36 25'),K=d('H_2:m','21 25 15 34 22 33 20');
 const al=d(T`\alpha`,'1.05 1.08 1.1 1.12 1.04 1.06 1.15');
 fig(fall);
 s(1,state('Il flusso procede da $1$ a $2$. Dai due carichi totali trova la perdita di carico.|Flow goes from $1$ to $2$. Find the head loss from the two total heads.|El flujo va de $1$ a $2$. Con las dos cargas totales halla la pérdida de carga.'),
 [J,K],loss,(a,b)=>a-b,null,T`@1-@2`);
 fig(lines);
 s(2,state(T`Il profilo di velocità ha coefficiente energetico $\alpha$ assegnato. Calcola la distanza verticale fra linea dei carichi totali e piezometrica dalla velocità media.|The velocity profile has the given energy coefficient $\alpha$. Use mean speed to find the vertical gap between energy and hydraulic grade lines.|El perfil de velocidad tiene coeficiente energético $\alpha$ dado. Con la velocidad media halla la separación vertical entre la línea de energía y la piezométrica.`),
 [al,v],'H-h:m',(a,v)=>a*v*v/(2*g),
 T`H=h+\alpha\dfrac{v^2}{2g}`,T`\dfrac{@1\cdot @2^2}{2\cdot9{,}81}`,
 T`La differenza misura il carico cinetico corretto. La distribuzione non uniforme richiede un coefficiente maggiore di uno. La distanza è quindi superiore del $15\%$ a quella che si otterrebbe con velocità uniforme.|The difference is the corrected velocity head. The nonuniform profile requires a coefficient greater than one. The gap is therefore $15\%$ larger than for uniform velocity.|La diferencia mide la carga cinética corregida. El perfil no uniforme exige un coeficiente mayor que uno. La separación supera en un $15\%$ la que daría una velocidad uniforme.`);
 fig(fall);
 s(2,state('Dal carico totale di monte e di valle e dalla portata verso valle trova la potenza dissipata.|Use the upstream and downstream total heads and the downstream flow rate to find the dissipated power.|Con las cargas totales de entrada y salida y el caudal hacia la salida halla la potencia disipada.'),
 [Q,J,K],'P:kW',(Q,a,b)=>g*Q*(a-b),null,T`@gamma\cdot @1(@2-@3)`);
 fig(neckUp);
 s(3,state(T`Fra $1$ e $2$ il tubo sale di $\Delta z$. Trova la perdita dal calo di pressione $\Delta p=p_1-p_2$ e dalle velocità.|Between $1$ and $2$ the pipe rises by $\Delta z$. Find the loss from the pressure drop $\Delta p=p_1-p_2$ and speeds.|Entre $1$ y $2$ la tubería sube $\Delta z$. Halla la pérdida con la caída de presión $\Delta p=p_1-p_2$ y las velocidades.`),
 [dz,d(T`\Delta p:kPa`,'48 72 60 96 40 68 90'),v1,v2],loss,(z,p,a,b)=>p/g-z+(a*a-b*b)/(2*g),
 T`H_1-H_2=z_1-z_2+\dfrac{\Delta p}{\gamma}+\dfrac{v_1^2-v_2^2}{2g}`,T`\left(\dfrac{@2}{@gamma}-@1+\dfrac{@3^2-@4^2}{2\cdot9{,}81}\right)`,
 T`Del calo di pressione una parte serve alla salita e una all’accelerazione. Il residuo misura la perdita. Il valore positivo conferma il verso del moto, mentre usare il solo calo di pressione sovrastimerebbe la dissipazione.|Part of the pressure drop supplies the elevation gain and part the acceleration. The remainder is the loss. Its positive value confirms the flow direction. Pressure drop alone would overestimate dissipation.|Parte de la caída de presión se emplea en subir y parte en acelerar. El resto mide la pérdida. Su valor positivo confirma el sentido del flujo. La sola caída de presión sobreestimaría la disipación.`);

 parte('pitot','Presa statica e punto di arresto|Static tap and stagnation point|Toma estática y punto de remanso',['piezometro','tubo-di-pitot','bernoulli-in-pressioni']);
 const pit={acqua:'0,0 6,0 6,1.8 0,1.8;1.4,1.8 1.6,1.8 1.6,3.2 1.4,3.2;4,1.8 4.2,1.8 4.2,4.1 4,4.1',linee:'0,0 6,0;0,1.8 1.4,1.8 1.4,4.5;1.6,4.5 1.6,1.8 4,1.8;4.2,1.8 6,1.8;3.3,1 4,1 4,4.5;3.3,0.8 4.2,0.8 4.2,4.5',pelo:'1.4,1.6,3.2;4,4.2,4.1',quote:'4.2 3.2,4.2 4.1,Δ,1',tratteggi:'1.4,3.2 5,3.2;1.5,0.9 1.5,1.8',frecce:'0.1,0.9,1.25,0.9,v',etichette:'1.45,0.55,P;3.1,0.55,A'};
 const probe=t=>state(abbina(T`Pitot ideale rivolto a monte. Confronta la pressione statica $p_P$ e quella di arresto $p_A$ alla stessa quota, senza perdite.|An ideal Pitot tube faces upstream. Compare static pressure $p_P$ and stagnation pressure $p_A$ at equal elevation without losses.|Un Pitot ideal mira aguas arriba. Compara la presión estática $p_P$ y la de remanso $p_A$ a igual cota sin pérdidas.`,t));
 const gap=d(T`\Delta:m`,'0.08 0.1 0.12 0.15 0.18 0.25 0.2');
 fig(pit);
 s(1,probe('Dalla velocità locale trova il dislivello fra le colonne d’acqua aperte.|Use local speed to find the difference between the open water levels.|Con la velocidad local halla el desnivel de las columnas de agua abiertas.'),
 [v],T`\Delta:m`,v=>v*v/(2*g),null,T`\dfrac{@1^2}{2\cdot9{,}81}`);
 fig(pit);
 s(2,probe(T`Dalla differenza $p_A-p_P$ in chilopascal trova la velocità locale.|Given $p_A-p_P$ in kilopascals find the local speed.|Con $p_A-p_P$ en kilopascales halla la velocidad local.`),
 [d('p_A-p_P:kPa','0.65 1.2 2.4 1.6 3.2 2.8 2')],speed,p=>rt(2*p),
 T`\dfrac{p_A-p_P}{\gamma}=\dfrac{v^2}{2g}`,T`\sqrt{\dfrac{2\cdot9{,}81(@1)}{@gamma}}`,
 T`Nel punto di arresto la velocità si annulla e il carico cinetico diventa altezza di pressione. Prendiamo la radice positiva. Ricalcolando la pressione dinamica per acqua a $2\,\mathrm{m/s}$ si ritrovano $2\,\mathrm{kPa}$.|At stagnation the velocity vanishes and velocity head becomes pressure head. Take the positive root. Recomputing dynamic pressure for water at $2\,\mathrm{m/s}$ gives back $2\,\mathrm{kPa}$.|En el remanso la velocidad se anula y la carga cinética pasa a altura de presión. Tomamos la raíz positiva. La presión dinámica del agua a $2\,\mathrm{m/s}$ vuelve a dar $2\,\mathrm{kPa}$.`);
 fig(pit);
 s(2,probe('Dalla pressione statica e dal dislivello fra le colonne trova la pressione di arresto.|Use static pressure and the level difference to find stagnation pressure.|Con la presión estática y el desnivel de las columnas halla la presión de remanso.'),
 [d('p_P:kPa','60 80 75 110 96 120 90'),gap],'p_A:kPa',(p,d)=>p+g*d,null,T`(@1+@gamma\cdot @2)`);
 fig(pit);
 s(3,probe(T`La velocità media vale $k$ volte quella locale. Dal dislivello fra le colonne e dall’area della sezione ricava la portata.|Mean speed is $k$ times the local speed. Use the difference in levels and section area to find discharge.|La velocidad media es $k$ veces la local. Con el desnivel y el área de la sección halla el caudal.`),
 [gap,A,d('k','0.8 0.86 0.95 0.88 0.92 0.9 0.85')],q,(d,A,k)=>A*k*rt(2*g*d),
 T`\begin{cases}v_{\mathrm{loc}}^2=2g\Delta\\ Q=Ak v_{\mathrm{loc}}\end{cases}`,T`@2\cdot @3\sqrt{2\cdot9{,}81\cdot @1}`,
 T`Il Pitot misura una velocità puntuale. Prima di applicare la continuità la convertiamo nella media tramite il rapporto sperimentale. Dividendo la portata per l’area otteniamo una velocità minore di quella locale perché $k<1$.|A Pitot tube measures point speed. Convert it to mean speed using the experimental ratio before applying continuity. Flow rate divided by area is smaller than the local speed because $k<1$.|El Pitot mide una velocidad puntual. La convertimos en velocidad media con la relación experimental antes de aplicar la continuidad. El caudal dividido por el área resulta menor que la velocidad local porque $k<1$.`);


 parte('misuratori','Venturi e diaframmi tarati|Venturi meters and calibrated orifices|Venturímetros y diafragmas calibrados',['tubo-di-venturi','diaframma','manometro-differenziale']);
 const vent={...neck,linee:neck.linee+';6,0.35 7,0.7;6,-0.35 7,-0.7;1,0.7 1,3;5,0.35 5,3',pelo:'0.8,1.2,2.6;4.8,5.2,1.65',tratteggi:'1,2.6 6.5,2.6;5,1.65 6.5,1.65',quote:'6 1.65,6 2.6,Δh,0.5'};
 const plate={...vent,linee:'0,-0.7 7,-0.7;0,0.7 7,0.7;1,0.7 1,3;5,0.7 5,3',acqua:'0,-0.7 7,-0.7 7,0.7 0,0.7',solidi:'3,0.7 3.2,0.7 3.2,0.3 3,0.3;3,-0.7 3.2,-0.7 3.2,-0.3 3,-0.3',frecce:'0.2,0,1.6,0,Q',etichette:'0,-1.1,A₁;3.1,-1.1,A₂'};
 const mh=d(T`\Delta h:m`,'0.08 0.12 0.18 0.1 0.2 0.16 0.15');
 const meter=t=>flow(abbina(T`Venturi orizzontale. La sezione $2$ è la gola.|Horizontal Venturi. Section $2$ is the throat.|Venturi horizontal. La sección $2$ es la garganta.`,t));
 fig(vent);
 s(1,meter('Dalle velocità trova la differenza di livello dei piezometri.|Use the speeds to find the difference between piezometer levels.|Con las velocidades halla el desnivel de los piezómetros.'),
 [v1,v2],T`\Delta h:m`,(a,b)=>(b*b-a*a)/(2*g),null,T`\dfrac{@2^2-@1^2}{2\cdot9{,}81}`);
 fig(vent);
 s(2,meter(T`Dal rapporto di aree $k=\dfrac{A_2}{A_1}$ e dal dislivello trova la velocità in gola.|From area ratio $k=\dfrac{A_2}{A_1}$ and the level difference find throat velocity.|Con la relación de áreas $k=\dfrac{A_2}{A_1}$ y el desnivel halla la velocidad en la garganta.`),
 [d('k','0.5 0.6 0.4 0.65 0.5 0.45 0.6'),mh],'v_2:m/s',(k,d)=>rt(2*g*d/(1-k*k)),
 T`\begin{cases}v_1=kv_2\\2g\Delta h=v_2^2-v_1^2\end{cases}`,T`\sqrt{\dfrac{2\cdot9{,}81\cdot @2}{1-@1^2}}`,
 T`La continuità esprime la velocità a monte tramite quella in gola. Sostituiamo in Bernoulli e scegliamo la radice positiva. La maggiore velocità in gola giustifica il livello piezometrico inferiore.|Continuity expresses the upstream speed in terms of throat speed. Substitute into Bernoulli and take the positive root. The higher throat speed accounts for the lower piezometer level.|La continuidad expresa la velocidad de entrada mediante la de garganta. Sustituimos en Bernoulli y tomamos la raíz positiva. La mayor velocidad en la garganta explica el menor nivel piezométrico.`);
 fig(vent);
 s(2,meter(T`Nota la velocità di monte e la differenza di livello $\Delta h$ trova l’area della gola dall’area di monte.|Given upstream speed and level difference $\Delta h$ use upstream area to find the throat area.|Con la velocidad de entrada y el desnivel $\Delta h$ usa el área de entrada para hallar el área de la garganta.`),
 [ar,v1,mh],'A_2:m^2',(A,v,d)=>A*v/rt(v*v+2*g*d),null,T`\dfrac{@1\cdot @2}{\sqrt{@2^2+2\cdot9{,}81\cdot @3}}`);
 fig(plate);
 s(3,state(T`Un diaframma di area libera $A_2$ è montato nella condotta di area $A_1$. Il coefficiente tarato $C$ moltiplica la portata ideale per includere contrazione e perdite. Calcola la portata reale dal dislivello.|An orifice of open area $A_2$ is installed in a pipe of area $A_1$. The calibrated coefficient $C$ multiplies ideal flow to allow for contraction and losses. Find actual flow from the level difference.|Un diafragma de área libre $A_2$ se instala en la tubería de área $A_1$. El coeficiente calibrado $C$ multiplica el caudal ideal para incluir contracción y pérdidas. Calcula el caudal real a partir del desnivel.`),
 [at,ar,mh,d('C','0.66 0.62 0.64 0.68 0.65 0.63 0.6')],q,(B,A,d,C)=>C*B*rt(2*g*d/(1-(B/A)**2)),
 T`\begin{cases}2g\Delta h=Q_i^2\left(\dfrac1{A_2^2}-\dfrac1{A_1^2}\right)\\Q=CQ_i\end{cases}`,T`@4\cdot @1\sqrt{\dfrac{2\cdot9{,}81\cdot @3}{1-\left(\dfrac{@1}{@2}\right)^2}}`,
 T`Applichiamo il modello ideale di Venturi alle aree geometriche e poi la taratura, una sola volta. Il valore reale è il $60\%$ di quello ideale e conserva le dimensioni di una portata.|Apply the ideal Venturi model to the geometric areas and then the calibration once. Actual flow is $60\%$ of the ideal flow and retains the units of discharge.|Aplicamos el modelo ideal de Venturi a las áreas geométricas y luego la calibración una sola vez. El caudal real es el $60\%$ del ideal y conserva las unidades de caudal.`);

 parte('serbatoi','Serbatoi, efflusso e aspirazione|Reservoirs, discharge and suction|Depósitos, descarga y aspiración',['efflusso-da-un-serbatoio','condotta-tra-due-serbatoi','cavitazione','altezza-di-aspirazione']);
 const res={acqua:'0,0 2,0 2,3.8 0,3.8;6,0 8,0 8,1.8 6,1.8',pelo:'0,2,3.8;6,8,1.8',linee:'0,4.2 0,0 2,0 2,4.2;6,2.2 6,0 8,0 8,2.2',nodi:'A,2,0.6,-;B,6,0.6,-',condotte:'A-B,0.35',quote:'4 1.8,4 3.8,Δz,0.65',tratteggi:'2,3.8 5,3.8;5,1.8 6,1.8',frecce:'2.8,1.15,4,1.15,Q'};
 const tank={acqua:'0,0 3,0 3,3.8 0,3.8;3,0.55 5,0.55 5,0.85 3,0.85',pelo:'0,3,3.8',linee:'0,4.2 0,0 3,0 3,0.55;3,0.85 3,4.2;3,0.85 4,0.85;3,0.55 4,0.55',quote:'0 0.7,0 3.8,h,-0.7',frecce:'4,0.7,5.8,0.7,v'};
 const lift={acqua:'0,0 3,0 3,1.8 0,1.8',pelo:'0,3,1.8',linee:'0,2.2 0,0 3,0 3,2.2',nodi:'A,2,0.6,-;B,2,4,-;C,5,4,-',condotte:'A-B-C,0.3',quote:'4 1.8,4 4,z_a,0.65',tratteggi:'3,1.8 5,1.8',frecce:'2.5,4.5,4,4.5,v',etichette:'5.3,4,A'};
 fig(res);
 s(1,state('Due grandi serbatoi aperti sono collegati da un tubo pieno. Dai livelli costanti con velocità superficiali trascurabili ricava la perdita totale nel verso del moto.|Two large open reservoirs are connected by a full pipe. Use the steady levels with negligible surface speeds to find total loss along the flow.|Dos grandes depósitos abiertos están unidos por una tubería llena. Con niveles constantes y velocidades superficiales despreciables halla la pérdida total en el sentido del flujo.'),
 [d('z_1:m','24 18 35 42 16 22 26'),d('z_2:m','19 14 28 30 12 16 21')],loss,(a,b)=>a-b,null,T`@1-@2`);
 fig(tank);
 s(2,state(T`Un grande serbatoio aperto a livello costante alimenta un getto libero senza perdite. Trascurata la velocità del pelo libero, quale dislivello $h$ serve per la velocità di uscita data?|A large open reservoir at constant level supplies a lossless free jet. Neglecting surface speed, what level difference $h$ gives the stated jet speed?|Un gran depósito abierto de nivel constante alimenta un chorro libre sin pérdidas. Despreciando la velocidad superficial, ¿qué desnivel $h$ produce la velocidad de salida dada?`),
 [d('v:m/s','7 8 9 10 11 12 14')],h,v=>v*v/(2*g),
 T`p_1=p_2=0,\quad v_1\simeq0,\quad H_1=H_2`,T`\dfrac{@1^2}{2\cdot9{,}81}`,
 T`Poniamo lo zero all’asse del getto. Bernoulli converte il dislivello in altezza cinetica, poiché entrambe le sezioni sono in atmosfera. Una velocità doppia richiede quattro volte il dislivello.|Set the datum at the jet axis. Both sections are open to atmosphere, so Bernoulli converts the level difference into velocity head. Doubling jet speed requires four times the level difference.|Tomamos el eje del chorro como referencia. Las dos secciones están en la atmósfera y Bernoulli convierte el desnivel en altura cinética. Duplicar la velocidad exige cuadruplicar el desnivel.`);
 const suction=t=>state(abbina(T`Dal pelo libero fermo di un grande serbatoio aperto si sale alla sezione $A$ con perdita $\Delta H$. La pressione atmosferica assoluta è $p_a$.|From the still free surface of a large open reservoir the pipe rises to section $A$ with loss $\Delta H$. Absolute atmospheric pressure is $p_a$.|Desde la superficie libre en reposo de un gran depósito abierto se sube a la sección $A$ con pérdida $\Delta H$. La presión atmosférica absoluta es $p_a$.`,t));
 const atm=d('p_a:kPa','100 98 99 97 101 96 100');
 fig(lift);
 s(2,suction('Trova la pressione assoluta alla sezione finale posta all’altezza $z_a$ sopra il pelo libero.|Find the absolute pressure at the final section located $z_a$ above the free surface.|Halla la presión absoluta en la sección final situada a altura $z_a$ sobre la superficie libre.'),
 [d('z_a:m','3 5 4 6 3.5 5.2 4'),dh,atm,v],T`p_{\mathrm{abs}}:kPa`,(z,l,p,v)=>p-g*(z+l)-v*v/2,null,T`\left[@3-@gamma\left(@1+@2+\dfrac{@4^2}{2\cdot 9{,}81}\right)\right]`);
 fig(lift);
 s(3,suction(T`La pressione assoluta deve superare la tensione di vapore $p_v=2{,}34\,\mathrm{kPa}$ di almeno $m$ metri d’acqua. Trova la massima altezza geometrica con i dati assegnati.|Absolute pressure must exceed the vapour pressure $p_v=2{,}34\,\mathrm{kPa}$ by at least $m$ metres of water. Find the largest geometric lift for the given data.|La presión absoluta debe superar la presión de vapor $p_v=2{,}34\,\mathrm{kPa}$ en al menos $m$ metros de agua. Halla la altura geométrica máxima para los datos dados.`),
 [atm,v,dh,d('m:m','1 1.5 2 2.5 1.2 1.8 2')],T`z_{a,\max}:m`,(p,v,l,m)=>(p-2.34)/g-v*v/(2*g)-l-m,
 T`\begin{cases}p_{\mathrm{abs}}=p_v+\gamma m\\ \dfrac{p_a-p_{\mathrm{abs}}}{\gamma}=z_a+\Delta H+\dfrac{v^2}{2g}\end{cases}`,T`\left(\dfrac{@1-2{,}34}{@gamma}-\dfrac{@2^2}{2\cdot9{,}81}-@3-@4\right)`,
 T`Al limite imponiamo il margine minimo e applichiamo Bernoulli con pressioni assolute. Sottraiamo carico cinetico e perdite. La pressione finale deve essere $21{,}96\,\mathrm{kPa}$, somma della tensione di vapore e della pressione di due metri d’acqua.|At the limit impose the minimum margin and apply Bernoulli with absolute pressures. Subtract velocity head and losses. The final pressure must be $21{,}96\,\mathrm{kPa}$, the vapour pressure plus two metres of water pressure.|En el límite imponemos el margen mínimo y aplicamos Bernoulli con presiones absolutas. Restamos carga cinética y pérdidas. La presión final debe ser $21{,}96\,\mathrm{kPa}$, suma de la presión de vapor y la presión de dos metros de agua.`);
}
