import {problemiIdraulica as problemi} from '../../problemi-meccanica.mjs';

export default function(banca){
 const {parte,schema}=banca,{serie:s,col}=problemi(banca),T=String.raw;
 const abbina=(p,t)=>p.split('|').map((x,i)=>x+' '+t.split('|')[i]).join('|');
 const d=(n,v)=>[n,col(v)];
 const fig=f=>schema({riferimento:0,...f});
 const g=9.81,pi=Math.PI,rt=Math.sqrt;
 const v=d('v:m/s','1.2 1.8 2.4 1.6 2 2.2 1.5'),Q=d('Q:m^3/s','0.04 0.06 0.075 0.048 0.09 0.055 0.08');
 const D=d('D:m','0.2 0.25 0.3 0.15 0.25 0.2 0.25');
 const vers=(p,t)=>t.split('|').map(z=>z+' '+p).join('|');
 const L=d('L:m','480 620 350 150 500 360 400'),J=d('J','0.009 0.012 0.006 0.018 0.015 0.008 0.01');
 const la=d(T`\lambda`,'0.024 0.022 0.026 0.03 0.025 0.021 0.027'),xi=d(T`\xi`,'1.2 0.7 2.5 0.4 3.2 0.6 1.8');
 const h=T`\Delta H:m`,t=T`\tau_0:Pa`,res=T`\lambda`,vel='v:m/s';
 const grav=T`$g=9{,}81\,\mathrm{m/s^2}$.`;
 const pref=T`Acqua incomprimibile in moto permanente in una condotta circolare orizzontale piena. Pressione relativa idrostatica nelle sezioni e $\alpha=\beta=1$.|Steady incompressible water flow in a full horizontal circular pipe. Use hydrostatic gauge pressure across sections and $\alpha=\beta=1$.|Agua incompresible en régimen permanente en una tubería circular horizontal llena. Presiones relativas hidrostáticas en las secciones y $\alpha=\beta=1$.`;
 const main=(a,c=grav)=>vers(c,abbina(abbina(pref,'Diametro costante, solo perdite continue.|Uniform diameter and distributed losses only.|Diámetro constante y solo pérdidas continuas.'),a));
 const pipe={nodi:'A,0,0,-;B,6,0,-',condotte:'A-B,0.8',quote:'0 0,6 0,L,1;6 -0.4,6 0.4,D,0.7',frecce:'1,0,2.4,0,v',etichette:'0,0.72,1;6,0.72,2'};
 const loss={...pipe,energia:'0,3 6,1.8',piezometrica:'0,2.55 6,1.35',quote:pipe.quote+';6 1.8,6 3,ΔH,0.7',etichette:pipe.etichette+';0,3.35,H₁;6,2.16,H₂'};
 const wall={...pipe,frecce:'1,0,2.4,0,v;4.8,0.4,3.6,0.4,;4.8,-0.4,3.6,-0.4,',etichette:pipe.etichette+';4,0.7,τ₀;4,-0.73,τ₀',quote:'0 0,6 0,L,1.3;6 -0.4,6 0.4,D,0.7'};
 const gamma=T`$\gamma=9{,}81\,\mathrm{kN/m^3}$.`;
 parte('cadente','Cadente e sforzo alla parete|Head loss gradient and wall shear|Gradiente de pérdida de carga y esfuerzo en la pared',['perdita-di-carico','sforzo-alla-parete','distribuzione-dello-sforzo']);
 fig(loss);
 s(1,main(T`Fra due sezioni distanti $L$ la linea dei carichi totali scende di $\Delta H$. Trova la cadente.|Between two sections $L$ apart the energy grade line drops by $\Delta H$. Find the head loss per unit length.|Entre dos secciones separadas una distancia $L$ la línea de energía desciende $\Delta H$. Halla la pérdida por unidad de longitud.`),
 [L,d(h,'5.6 8.2 4.1 3.4 7.5 4.9 6')],'J',(l,h)=>h/l,null,T`\dfrac{@2}{@1}`);
 fig(wall);
 s(2,main(T`Calcola in pascal il modulo dello sforzo tangenziale alla parete a partire dalla cadente e dal diametro.|Use the head loss gradient and diameter to calculate the magnitude of wall shear stress in pascals.|Con el gradiente de pérdida de carga y el diámetro calcula en pascales el módulo del esfuerzo cortante en la pared.`,gamma),
 [J,D],t,(j,D)=>1000*g*j*D/4,
 T`\begin{cases}\tau_0=\gamma R J\\ R=\dfrac{A}{C}=\dfrac D4\end{cases}`,T`\dfrac{1000\cdot @gamma\cdot @2\cdot @1}{4}`,
 T`Dal bilancio delle forze sulla corrente si ottiene lo sforzo medio sul contorno bagnato. Per simmetria è uniforme. Si moltiplica per mille per passare da chilopascal a pascal. Raddoppiando la cadente a diametro fisso raddoppierebbe anche lo sforzo.|The force balance gives the average shear stress along the wetted perimeter. Symmetry makes it uniform. Multiply by a thousand to convert kilopascals to pascals. Doubling the gradient at fixed diameter would double the stress.|El balance de fuerzas da el esfuerzo cortante medio en el perímetro mojado. Por simetría es uniforme. Se multiplica por mil para pasar de kilopascales a pascales. Al duplicar el gradiente con diámetro fijo también se duplicaría el esfuerzo.`);
 fig(wall);
 s(2,main(T`Dal modulo dello sforzo alla parete ricava la caduta di pressione fra le due sezioni in chilopascal.|From wall shear stress magnitude find the pressure drop between the sections in kilopascals.|A partir del módulo del esfuerzo en la pared halla la caída de presión entre las dos secciones en kilopascales.`),
 [d(t,'4 7 11 8 10 5 6'),D,L],T`\Delta p:kPa`,(t,D,l)=>4*t*l/(1000*D),null,T`\dfrac{4\cdot @1\cdot @3}{1000\cdot @2}`);
 fig({...pipe,condotte:'A-B,1.8',quote:'0 0,6 0,L,1.4;4 0,4 0.65,,0.55',linee:'4,0 4,0.65',etichette:'0,1.2,1;6,1.2,2;4.94,0.32,r'});
 s(3,main(T`Il moto è completamente sviluppato e la caduta di pressione è $\Delta p$. Trova il modulo dello sforzo tangenziale totale a distanza $r$ dall’asse, all’interno del fluido.|The flow is fully developed and the pressure drop is $\Delta p$. Find the magnitude of total shear stress in the fluid at distance $r$ from the axis.|El flujo está plenamente desarrollado y la caída de presión es $\Delta p$. Halla el módulo del esfuerzo cortante total en el fluido a distancia $r$ del eje.`),
 [d(T`\Delta p:kPa`,'32 64 43 27 52 38 60'),d('r:m','0.08 0.09 0.1 0.05 0.08 0.07 0.09'),L],T`\tau(r):Pa`,(p,r,l)=>1000*p*r/(2*l),
 T`\Delta p\cdot\pi r^2=\tau(r)\cdot 2\pi r L`,T`\dfrac{1000\cdot @1\cdot @2}{2\cdot @3}`,
 T`Isoliamo il cilindro coassiale di raggio $r$. Il flusso di quantità di moto è lo stesso alle due basi, quindi la forza tangenziale laterale equilibra la spinta di pressione. Lo sforzo risulta lineare e si annulla sull’asse.|Isolate a coaxial cylinder of radius $r$. The momentum flux is the same at both ends, so the lateral shear force balances pressure thrust. Shear stress varies linearly and vanishes on the axis.|Aislamos el cilindro coaxial de radio $r$. El flujo de cantidad de movimiento es igual en ambas bases, por lo que la fuerza lateral de corte equilibra el empuje de presión. El esfuerzo varía linealmente y se anula en el eje.`);

 parte('darcy','Misure e inversioni della formula di Darcy-Weisbach|Measurements and inverse problems with Darcy–Weisbach|Mediciones y problemas inversos con Darcy-Weisbach',['darcy-weisbach','indice-di-resistenza','dipendenza-di-lambda']);
 fig(loss);
 s(1,main('Con l’indice di Darcy assegnato trova la cadente dalla velocità media.|Given the Darcy factor and mean speed find the head loss gradient.|Con el factor de Darcy y la velocidad media halla la pérdida por unidad de longitud.'),
 [la,v,D],'J',(a,v,D)=>a*v*v/(2*g*D),null,T`\dfrac{@1\cdot @2^2}{2\cdot9{,}81\cdot @3}`);
 fig(loss);
 s(2,main('La perdita misurata riguarda tutto il tratto. Ricava l’indice di Darcy sperimentale.|The measured head loss covers the entire reach. Determine the experimental Darcy factor.|La pérdida medida corresponde a todo el tramo. Calcula el factor de Darcy experimental.'),
 [d(h,'4.5 10 8.5 4.2 10.2 9.6 4.4'),v,L,D],res,(h,v,l,D)=>2*g*h*D/(l*v*v),
 T`\Delta H=\lambda\dfrac L D\dfrac{v^2}{2g}`,T`\dfrac{2\cdot9{,}81\cdot @1\cdot @4}{@3\cdot @2^2}`,
 T`Dividiamo la perdita per l’altezza cinetica e per il numero di diametri del tratto. L’indice è adimensionale e vale circa $0{,}024$, un valore plausibile per una condotta in moto turbolento.|Divide the loss by the velocity head and by the number of diameters in the reach. The factor is dimensionless and close to $0{,}024$, a plausible value for turbulent pipe flow.|Dividimos la pérdida por la altura cinética y por el número de diámetros del tramo. El factor es adimensional y vale cerca de $0{,}024$, un valor plausible para el flujo turbulento en tuberías.`);
 fig(loss);
 s(2,main('Da cadente, diametro e indice di Darcy trova la velocità media nel verso del moto.|From gradient, diameter and Darcy factor find the mean speed along the flow.|A partir del gradiente, diámetro y factor de Darcy halla la velocidad media en el sentido del flujo.'),
 [D,la,J],vel,(D,a,j)=>rt(2*g*j*D/a),null,T`\sqrt{\dfrac{2\cdot9{,}81\cdot @1\cdot @3}{@2}}`);
 fig(loss);
 s(3,main('Data la portata, ricava la perdita sul tratto con Darcy-Weisbach senza arrotondare la velocità intermedia.|Use the given discharge to find the loss along the reach with Darcy–Weisbach. Keep the intermediate speed unrounded.|Con el caudal dado calcula la pérdida del tramo por Darcy-Weisbach sin redondear la velocidad intermedia.'),
 [Q,L,D,la],h,(q,l,D,a)=>8*a*l*q*q/(pi*pi*g*D**5),
 T`\begin{cases}v=\dfrac{4Q}{\pi D^2}\\ \Delta H=\lambda\dfrac L D\dfrac{v^2}{2g}\end{cases}`,T`\dfrac{8\cdot @4\cdot @2\cdot @1^2}{\pi^2\cdot9{,}81\cdot @3^5}`,
 T`La continuità fornisce la velocità di $1{,}63\,\mathrm{m/s}$. Sostituendola nella formula di Darcy-Weisbach il diametro compare alla quinta potenza. A indice fissato raddoppiare la portata quadruplicherebbe la perdita.|Continuity gives a speed of $1{,}63\,\mathrm{m/s}$. Substitution in Darcy–Weisbach puts diameter to the fifth power. At fixed friction factor doubling discharge would quadruple the loss.|La continuidad da una velocidad de $1{,}63\,\mathrm{m/s}$. Al sustituirla en Darcy-Weisbach el diámetro queda elevado a la quinta potencia. Con factor fijo, duplicar el caudal cuadruplicaría la pérdida.`);


 parte('laminare','Moto laminare e profilo parabolico|Laminar flow and parabolic profile|Flujo laminar y perfil parabólico',['hagen-poiseuille','lambda-laminare','numero-di-reynolds']);
 const oil=t=>vers(T`$\nu=10^{-4}\,\mathrm{m^2/s}$, $\rho=850\,\mathrm{kg/m^3}$.`,abbina(T`Olio newtoniano incomprimibile in moto laminare permanente, completamente sviluppato, in un tubo circolare orizzontale pieno a diametro costante. Solo perdite continue. Le pressioni relative sono misurate sull’asse.|Steady, fully developed laminar flow of incompressible Newtonian oil in a full horizontal circular pipe of constant diameter. Distributed losses only. Gauge pressures are measured on the axis.|Aceite newtoniano incompresible en régimen laminar permanente plenamente desarrollado en una tubería circular horizontal llena de diámetro constante. Solo pérdidas continuas. Las presiones relativas se miden en el eje.`,t));
 const o=d('v:m/s','1.1 0.9 1.4 1.25 1 1.7 1.2'),dia=d('D:m','0.1 0.15 0.1 0.15 0.15 0.1 0.15');
 const parab={...pipe,condotte:'A-B,2',frecce:'1,0,4,0,u₀;1,0.5,3.25,0.5,;1,0.75,2.31,0.75,;1,-0.5,3.25,-0.5,;1,-0.75,2.31,-0.75,',linee:'1,-1 2.31,-0.75 3.25,-0.5 3.81,-0.25 4,0 3.81,0.25 3.25,0.5 2.31,0.75 1,1',quote:'6 -1,6 1,D,0.7',etichette:'0,1.3,1;6,1.3,2'};
 fig(parab);
 s(1,oil('Dal numero di Reynolds risali all’indice di Darcy.|Use the Reynolds number to determine the Darcy factor.|A partir del número de Reynolds determina el factor de Darcy.'),
 [d('Re','925 1050 1175 1280 1560 1720 1500')],res,R=>64/R,null,T`\dfrac{64}{@1}`);
 fig(parab);
 s(2,oil(T`Dal profilo di velocità ricava il modulo della velocità locale alla distanza $r$ dall’asse. È data la velocità media $v$.|Use the velocity profile to find the local speed at distance $r$ from the axis, given mean speed $v$.|Con el perfil de velocidades halla la rapidez local a distancia $r$ del eje. Se da la velocidad media $v$.`),
 [o,d('r:m','0.02 0.06 0.04 0.03 0.05 0.025 0.045'),dia],'u(r):m/s',(v,r,D)=>2*v*(1-(2*r/D)**2),
 T`u(r)=u_0\left(1-\dfrac{r^2}{(\dfrac D2)^2}\right),\quad u_0=2v`,T`2\cdot @1\left[1-\left(\dfrac{2\cdot @2}{@3}\right)^2\right]`,
 T`La media del profilo parabolico sulla sezione è metà della velocità sull’asse. Il punto si trova al $60\,\%$ del raggio e la velocità supera la media. Sulla parete il profilo darebbe velocità nulla per aderenza.|The area average of the parabolic profile is half the centreline speed. The point lies at $60\,\%$ of the radius and its speed exceeds the mean. At the wall the profile gives zero speed by no slip.|La media del perfil parabólico en la sección es la mitad de la velocidad en el eje. El punto está al $60\,\%$ del radio y su rapidez supera la media. En la pared el perfil da velocidad nula por adherencia.`);
 fig(pipe);
 s(2,oil('Calcola la caduta di pressione in chilopascal con la legge di Hagen-Poiseuille.|Calculate pressure drop in kilopascals using the Hagen–Poiseuille law.|Calcula la caída de presión en kilopascales con la ley de Hagen-Poiseuille.'),
 [dia,L,o],T`\Delta p:kPa`,(D,l,v)=>32*850*1e-4*l*v/(1000*D*D),null,T`\dfrac{32\cdot850\cdot10^{-4}\cdot @2\cdot @3}{1000\cdot @1^2}`);
 fig(pipe);
 s(3,oil(T`Dalla caduta $\Delta p$ ricava la portata con Hagen-Poiseuille nel campo $Re<2000$.|Use the pressure drop $\Delta p$ to find discharge with Hagen–Poiseuille in the range $Re<2000$.|Con la caída de presión $\Delta p$ halla el caudal mediante Hagen-Poiseuille en el intervalo $Re<2000$.`),
 [d(T`\Delta p:kPa`,'128 68 127 21 65 142 58'),L,dia],'Q:m^3/s',(p,l,D)=>1000*p*pi*D**4/(128*850*1e-4*l),
 T`\begin{cases}\Delta p=\dfrac{32\rho\nu L v}{D^2}\\ Q=\dfrac{\pi D^2}{4}v\end{cases}`,T`\dfrac{1000\cdot @1\cdot\pi\cdot @3^4}{128\cdot850\cdot10^{-4}\cdot @2}`,
 T`Convertiamo la caduta in pascal e isoliamo la velocità media. Moltiplicandola per l’area otteniamo la portata. Con $v\simeq1{,}20\,\mathrm{m/s}$ risulta $Re\simeq1800$, nel campo laminare.|Convert the pressure drop to pascals and solve for mean speed. Multiply by area to obtain the discharge. With $v\simeq1{,}20\,\mathrm{m/s}$ we get $Re\simeq1800$, in the laminar range.|Pasamos la caída de presión a pascales y despejamos la velocidad media. Al multiplicar por el área obtenemos el caudal. Con $v\simeq1{,}20\,\mathrm{m/s}$ resulta $Re\simeq1800$, dentro del régimen laminar.`);

 parte('turbolento','Scabrezza e formula di Colebrook-White|Roughness and the Colebrook–White equation|Rugosidad y fórmula de Colebrook-White',['scabrezza','colebrook-white','assolutamente-turbolento','abaco-di-moody']);
 const nu=T`$\nu=10^{-6}\,\mathrm{m^2/s}$.`;
 const rough={...pipe,linee:'1,0.4 1.15,0.28 1.4,0.4 1.55,0.3 1.7,0.4 1.9,0.29 2.15,0.4;1,-0.4 1.2,-0.32 1.45,-0.4 1.55,-0.28 1.8,-0.4 2,-0.28 2.15,-0.4',frecce:'3,0,4.4,0,v',quote:'6 -0.4,6 0.4,D,0.7',etichette:'1.55,0.8,ε'};
 const eps=d(T`\varepsilon:mm`,'1.4 2.1 1.6 1.2 1.8 1.5 2');
 const re=d('Re','350000 465000 580000 265000 500000 435000 450000');
 fig(rough);
 s(1,main(T`Per scegliere una curva dell’abaco di Moody ricava la scabrezza relativa $e=\dfrac{\varepsilon}{D}$. La scabrezza assoluta è data in millimetri.|Find relative roughness $e=\dfrac{\varepsilon}{D}$ to select a curve on the Moody chart. Absolute roughness is given in millimetres.|Calcula la rugosidad relativa $e=\dfrac{\varepsilon}{D}$ para elegir una curva del diagrama de Moody. La rugosidad absoluta se da en milímetros.`,nu),
 [eps,D],'e',(e,D)=>e/(1000*D),null,T`\dfrac{@1}{1000\cdot @2}`);
 fig(rough);
 s(2,main(T`Calcola il parametro $K=Re\sqrt{\lambda}\,\dfrac{\varepsilon}{D}$ da confrontare con $200$ per valutare l’approssimazione di moto assolutamente turbolento.|Calculate $K=Re\sqrt{\lambda}\,\dfrac{\varepsilon}{D}$ for comparison with $200$ to assess the fully rough approximation.|Calcula el parámetro $K=Re\sqrt{\lambda}\,\dfrac{\varepsilon}{D}$ para compararlo con $200$ y evaluar la aproximación de turbulencia completamente rugosa.`,nu),
 [d(T`\varepsilon:mm`,'0.04 0.3 0.12 1.4 1.1 0.08 0.1'),v,d(res,'0.017 0.021 0.017 0.037 0.0295 0.0175 0.0175')],'K',(e,v,a)=>1000*e*v*rt(a),
 T`K=Re\sqrt{\lambda}\,\dfrac{\varepsilon}{D},\quad Re=\dfrac{vD}{\nu}`,T`\dfrac{@2\cdot @1\cdot\sqrt{@3}}{1000\cdot @nu}`,
 T`Sostituendo il numero di Reynolds il diametro si semplifica. Convertiamo la scabrezza da millimetri a metri. Il parametro è ben sotto la soglia e il termine viscoso di Colebrook va mantenuto.|After substitution of the Reynolds number the diameter cancels. Convert roughness from millimetres to metres. The parameter is well below the threshold so the viscous term in Colebrook must be retained.|Al sustituir el número de Reynolds se cancela el diámetro. Convertimos la rugosidad de milímetros a metros. El parámetro queda muy por debajo del umbral y hay que conservar el término viscoso de Colebrook.`);
 fig(rough);
 s(2,main(T`Nel limite di moto assolutamente turbolento calcola l’indice di Darcy con la legge di Prandtl-Nikuradse dalla scabrezza relativa assegnata $e=\dfrac{\varepsilon}{D}$.|In the fully rough limit use the Prandtl–Nikuradse law to determine the Darcy factor from the given relative roughness $e=\dfrac{\varepsilon}{D}$.|En el límite de turbulencia completamente rugosa aplica la ley de Prandtl-Nikuradse para calcular el factor de Darcy con la rugosidad relativa dada $e=\dfrac{\varepsilon}{D}$.`,nu),
 [d('e','0.005 0.0075 0.0065 0.008 0.009 0.012 0.01')],res,e=>(2*Math.log10(3.71/e))**(-2),null,T`\left[2\log_{10}\!\left(\dfrac{3{,}71}{@1}\right)\right]^{-2}`);
 fig(rough);
 s(3,main(T`Con il numero di Reynolds e l’indice di Darcy misurato ricostruisci la scabrezza relativa $e=\dfrac{\varepsilon}{D}$ invertendo la formula completa di Colebrook-White.|Use the Reynolds number and measured Darcy factor to recover relative roughness $e=\dfrac{\varepsilon}{D}$ by inverting the full Colebrook–White equation.|Con el número de Reynolds y el factor de Darcy medido determina la rugosidad relativa $e=\dfrac{\varepsilon}{D}$ invirtiendo la fórmula completa de Colebrook-White.`,nu),
 [re,la],'e',(R,a)=>3.71*(10**(-1/(2*rt(a)))-2.51/(R*rt(a))),
 T`e=\dfrac{\varepsilon}{D},\qquad \dfrac1{\sqrt\lambda}=-2\log_{10}\left(\dfrac{2{,}51}{Re\sqrt\lambda}+\dfrac{e}{3{,}71}\right)`,T`3{,}71\left(10^{-\dfrac{1}{2\sqrt{@2}}}-\dfrac{2{,}51}{@1\cdot\sqrt{@2}}\right)`,
 T`Eleviamo dieci al valore del logaritmo e sottraiamo il contributo viscoso. Il resto è positivo, quindi la misura è compatibile con una parete scabra. Reinserendo il rapporto ricavato si ritrova $\lambda=0{,}027$.|Raise ten to the value of the logarithm and subtract the viscous contribution. The remainder is positive, so the measurement is consistent with a rough wall. Substitution of the recovered ratio gives $\lambda=0{,}027$ again.|Elevamos diez al valor del logaritmo y restamos la contribución viscosa. El resto es positivo, así que la medida es compatible con una pared rugosa. Al sustituir el cociente obtenido se recupera $\lambda=0{,}027$.`);


 parte('monomie','Confronto fra Chézy, Strickler e Darcy|Comparing Chézy, Strickler and Darcy|Comparación de Chézy, Strickler y Darcy',['chezy','gauckler-strickler','legame-monomie-lambda']);
 const mon=t=>main(abbina('Moto uniforme nel campo assolutamente turbolento.|Uniform flow in the fully rough regime.|Flujo uniforme en régimen turbulento completamente rugoso.',t));
 const chi=d(T`\chi:m^{1/2}/s`,'42 45 47 44 43 48 46');
 const k=d('k_s:m^{1/3}/s','68 66 64 72 69 70 67'),dm=d('D:m','0.3 0.4 0.25 0.5 0.4 0.3 0.4');
 const vm=d('v:m/s','1.8 2.2 1.9 1.7 2.4 2.1 2');
 const full={...pipe,quote:'6 -0.4,6 0.4,D,0.7'};
 fig(full);
 s(1,mon('Dall’indice di Darcy ricava il coefficiente di Chézy per la stessa condotta.|From the Darcy factor find the Chézy coefficient for the same pipe.|A partir del factor de Darcy halla el coeficiente de Chézy de la misma tubería.'),
 [d(res,'0.035 0.04 0.042 0.038 0.037 0.045 0.036')],T`\chi:m^{1/2}/s`,a=>rt(8*g/a),null,T`\sqrt{\dfrac{8\cdot9{,}81}{@1}}`);
 fig(full);
 s(2,mon('Usa Chézy per determinare la cadente dalla velocità misurata.|Use Chézy to determine the head loss gradient from measured speed.|Usa Chézy para calcular la pérdida por unidad de longitud a partir de la velocidad medida.'),
 [chi,dm,vm],'J',(x,D,v)=>4*v*v/(D*x*x),
 T`v=\chi\sqrt{RJ},\qquad R=\dfrac D4`,T`\dfrac{4\cdot @3^2}{@2\cdot @1^2}`,
 T`Ricaviamo il raggio idraulico dividendo l’area per il perimetro bagnato. Eleviamo al quadrato la legge di Chézy e isoliamo la cadente. Con $R=0{,}10\,\mathrm m$ la formula diretta restituisce $2\,\mathrm{m/s}$.|Divide area by wetted perimeter to obtain the hydraulic radius. Square the Chézy law and isolate the gradient. With $R=0{,}10\,\mathrm m$ the original formula returns $2\,\mathrm{m/s}$.|Dividimos el área por el perímetro mojado para obtener el radio hidráulico. Elevamos al cuadrado la ley de Chézy y despejamos el gradiente. Con $R=0{,}10\,\mathrm m$ la fórmula directa devuelve $2\,\mathrm{m/s}$.`);
 fig(full);
 s(2,mon('Calcola la velocità media con Gauckler-Strickler dalla cadente data.|Use the given gradient to calculate mean speed with Gauckler–Strickler.|Con el gradiente dado calcula la velocidad media mediante Gauckler-Strickler.'),
 [k,dm,d('J','0.023 0.02 0.034 0.013 0.022 0.024 0.018')],vel,(a,D,j)=>a*(D/4)**(2/3)*rt(j),null,T`@1\left(\dfrac{@2}{4}\right)^{\dfrac23}\sqrt{@3}`);
 fig(full);
 s(3,mon('Trova l’indice di Darcy che darebbe la stessa cadente di Gauckler-Strickler per qualsiasi velocità non nulla in questo regime.|Determine the Darcy factor giving the same gradient as Gauckler–Strickler for any nonzero speed in this regime.|Halla el factor de Darcy que da el mismo gradiente que Gauckler-Strickler para cualquier velocidad no nula en este régimen.'),
 [dm,k],res,(D,k)=>8*g/(k*k*Math.cbrt(D/4)),
 T`\begin{cases}\chi=k_sR^{\dfrac16}\\ \chi^2=\dfrac{8g}{\lambda}\\R=\dfrac D4\end{cases}`,T`\dfrac{8\cdot9{,}81}{@2^2\sqrt[3]{\dfrac{@1}{4}}}`,
 T`Confrontiamo le due formule mediante Chézy. Il quadrato del coefficiente introduce la radice cubica del raggio idraulico. A parità di diametro un valore maggiore di $k_s$ riduce sia l’indice di Darcy sia la perdita.|Compare the two formulas through Chézy. Squaring the coefficient introduces the cube root of the hydraulic radius. At fixed diameter a larger $k_s$ reduces both the Darcy factor and the head loss.|Comparamos las dos fórmulas mediante Chézy. Al elevar el coeficiente al cuadrado aparece la raíz cúbica del radio hidráulico. A diámetro fijo un valor mayor de $k_s$ reduce tanto el factor de Darcy como la pérdida.`);

 parte('localizzate','Valvole e cambi di sezione|Valves and changes in section|Válvulas y cambios de sección',['perdita-localizzata','borda','restringimento','coefficienti-xi']);
 const local=t=>vers(grav,abbina(abbina(pref,'Trascura le perdite continue nel breve tratto disegnato.|Neglect distributed losses in the short reach shown.|Desprecia las pérdidas continuas en el tramo corto representado.'),t));
 const valve={...pipe,frecce:'0.3,0,1.6,0,v',linee:'2.7,-0.4 3.3,0.4 3.3,-0.4 2.7,0.4 2.7,-0.4',etichette:'0,0.7,1;6,0.7,2;3,0.8,ξ',quote:'6 -0.4,6 0.4,D,0.7'};
 const grow={nodi:'A,0,0,-;B,2.5,0,-;C,6,0,-',condotte:'A-B,0.8;B-C,1.4',frecce:'0.3,0,1.6,0,v₁;3.5,0,4.7,0,v₂',etichette:'0,0.8,1;6,1.1,2',quote:'0 -0.4,0 0.4,D₁,-0.7;6 -0.7,6 0.7,D₂,0.7'};
 const shrink={...grow,condotte:'A-B,1.4;B-C,0.8',quote:'0 -0.7,0 0.7,D₁,-0.7;6 -0.4,6 0.4,D₂,0.7',tratteggi:'2.5,-0.4 3,-0.25 3.5,-0.25 4.2,-0.4;2.5,0.4 3,0.25 3.5,0.25 4.2,0.4;3.25,-0.25 3.25,0.25',etichette:'0,1.1,1;6,0.8,2;3.25,0.8,c',frecce:'0.3,0,1.6,0,v₁;4.35,0,5.4,0,v₂'};
 const v1=d('v_1:m/s','1.8 2.4 2.2 1.5 2.7 2 2.5'),v2=d('v_2:m/s','1.1 1.4 0.9 0.8 1.6 1.3 1');
 fig(valve);
 s(1,local(T`Una valvola ha coefficiente $\xi$ riferito alla velocità media nel tubo di diametro costante. Trova la perdita localizzata.|A valve has coefficient $\xi$ based on mean speed in the constant diameter pipe. Find the local head loss.|Una válvula tiene coeficiente $\xi$ referido a la velocidad media en la tubería de diámetro constante. Halla la pérdida localizada.`),
 [xi,v],h,(x,v)=>x*v*v/(2*g),null,T`\dfrac{@1\cdot @2^2}{2\cdot9{,}81}`);
 fig(grow);
 s(2,local('In un brusco allargamento ricava con Borda il coefficiente di perdita riferito alla velocità di monte.|At a sudden expansion use Borda’s law to find the loss coefficient based on upstream speed.|En un ensanchamiento brusco usa la ley de Borda para hallar el coeficiente de pérdida referido a la velocidad de aguas arriba.'),
 [v1,v2],T`\xi_1`,(u,v)=>(1-v/u)**2,null,T`\left(1-\dfrac{@2}{@1}\right)^2`);
 fig(shrink);
 s(2,local(T`Nel brusco restringimento la vena raggiunge l’area $C_c A_2$. Trascura la perdita prima della vena contratta e trova quella nel successivo riallargamento con Borda.|In a sudden contraction the jet reaches area $C_c A_2$. Neglect loss before the vena contracta and use Borda’s law for the loss in the subsequent expansion.|En una contracción brusca el chorro alcanza un área $C_c A_2$. Desprecia la pérdida antes de la vena contracta y usa Borda para hallar la del ensanchamiento posterior.`),
 [d('C_c','0.62 0.61 0.64 0.63 0.65 0.6 0.625'),v2],h,(c,v)=>(v/c-v)**2/(2*g),
 T`\begin{cases}C_c A_2 v_c=A_2 v_2\\\Delta H=\dfrac{(v_c-v_2)^2}{2g}\end{cases}`,T`\dfrac{@2^2}{2\cdot9{,}81}\left(\dfrac1{@1}-1\right)^2`,
 T`La continuità dà $v_c=1{,}6\,\mathrm{m/s}$. Nella legge di Borda usiamo il salto fra questa velocità e quella di valle. Il coefficiente riferito alla velocità di valle è $0{,}36$ e tenderebbe a zero in assenza di contrazione.|Continuity gives $v_c=1{,}6\,\mathrm{m/s}$. In Borda’s law use the difference between this speed and the downstream speed. The loss coefficient based on downstream speed is $0{,}36$ and would tend to zero without contraction.|La continuidad da $v_c=1{,}6\,\mathrm{m/s}$. En la ley de Borda usamos la diferencia entre esta velocidad y la de aguas abajo. El coeficiente referido a la velocidad de aguas abajo es $0{,}36$ y tendería a cero sin contracción.`);
 fig(grow);
 s(3,local(vers(T`$\rho=1000\,\mathrm{kg/m^3}$.`,T`Nel brusco allargamento calcola il recupero di pressione $p_2-p_1$ sull’asse, in chilopascal, includendo la perdita di Borda.|For a sudden expansion calculate the centreline pressure recovery $p_2-p_1$ in kilopascals, including the Borda loss.|En el ensanchamiento brusco calcula la recuperación de presión $p_2-p_1$ en el eje, en kilopascales, incluyendo la pérdida de Borda.`)),
 [d('D_1:m','0.15 0.2 0.2 0.15 0.25 0.2 0.2'),d('D_2:m','0.25 0.3 0.3 0.2 0.4 0.25 0.3'),d('v_1:m/s','2 2.3 1.9 1.7 2.4 2 2.25')],'p_2-p_1:kPa',(a,b,v)=>v*v*(a/b)**2*(1-(a/b)**2),
 T`\begin{cases}v_2=v_1\left(\dfrac{D_1}{D_2}\right)^2\\p_2-p_1=\dfrac{\rho}{2}\left[v_1^2-v_2^2-(v_1-v_2)^2\right]\end{cases}`,T`\dfrac{@rho\cdot @3^2}{1000}\left(\dfrac{@1}{@2}\right)^2\left[1-\left(\dfrac{@1}{@2}\right)^2\right]`,
 T`La continuità dà $v_2=1\,\mathrm{m/s}$. Dal bilancio di energia sottraiamo la perdita al calo di altezza cinetica. La pressione cresce, ma il recupero è inferiore a quello di un diffusore ideale.|Continuity gives $v_2=1\,\mathrm{m/s}$. In the energy balance subtract the loss from the decrease in velocity head. Pressure rises, but recovery is below that of an ideal diffuser.|La continuidad da $v_2=1\,\mathrm{m/s}$. En el balance de energía restamos la pérdida a la reducción de altura cinética. La presión sube, pero la recuperación es inferior a la de un difusor ideal.`);


 parte('equivalente','Lunghezza equivalente e ripartizione delle perdite|Equivalent length and loss breakdown|Longitud equivalente y reparto de pérdidas',['lunghezza-equivalente','peso-delle-perdite','imbocco-e-sbocco']);
 const both=t=>vers(grav,abbina(abbina(pref,T`Diametro costante. Tutti i coefficienti locali si riferiscono alla velocità media nel tubo. L’indice di resistenza è quello di Darcy.|Uniform diameter. All local coefficients refer to the mean pipe speed. The friction factor is the Darcy factor.|Diámetro constante. Todos los coeficientes locales se refieren a la velocidad media en la tubería. El factor de fricción es el de Darcy.`),t));
 const row={...valve,quote:pipe.quote};
 fig(valve);
 s(1,both('Trova la lunghezza di tubo rettilineo che dissiperebbe lo stesso carico della valvola.|Find the length of straight pipe with the same head loss as the valve.|Halla la longitud de tubería recta que disiparía la misma carga que la válvula.'),
 [xi,D,la],'L_e:m',(x,D,a)=>x*D/a,null,T`\dfrac{@1\cdot @2}{@3}`);
 fig(row);
 s(2,both('Dalla lunghezza equivalente della valvola ricava la frazione della perdita totale dovuta alla valvola, unico elemento locale del tratto.|Use the equivalent valve length to find the fraction of total loss due to the valve, the only fitting in the reach.|Con la longitud equivalente de la válvula halla la fracción de la pérdida total debida a la válvula, único accesorio del tramo.'),
 [d('L_e:m','52 28 16 24 30 55 32'),L],'f',(e,l)=>e/(l+e),null,T`\dfrac{@1}{@1+@2}`);
 fig(row);
 s(2,both(T`Una valvola produce la sola perdita localizzata del tratto. Trova la lunghezza rettilinea minima per cui tale perdita non supera la frazione $f$ della perdita totale.|A valve causes the only local loss in the reach. Find the minimum straight length for this loss to be at most a fraction $f$ of total loss.|Una válvula causa la única pérdida localizada del tramo. Halla la longitud recta mínima para que dicha pérdida no supere la fracción $f$ de la pérdida total.`),
 [d('f','0.06 0.05 0.08 0.018 0.09 0.05 0.05'),xi,D,la],T`L_{\min}:m`,(f,x,D,a)=>x*D*(1-f)/(a*f),
 T`f=\dfrac{\Delta H_{\mathrm{loc}}}{\Delta H_{\mathrm{tot}}}=\dfrac{\xi}{\xi+\lambda\dfrac LD}`,T`\dfrac{@2\cdot @3(1-@1)}{@4\cdot @1}`,
 T`Il fattore cinetico comune si semplifica. La frazione diminuisce al crescere della lunghezza, dunque il minimo corrisponde all’uguaglianza. Una quota locale del $5\,\%$ richiede una perdita continua pari a diciannove volte quella locale.|The common velocity head cancels. The fraction decreases with length, so equality gives the minimum. A local share of $5\,\%$ requires distributed loss to be nineteen times the local loss.|Se simplifica la altura cinética común. La fracción disminuye al aumentar la longitud, por lo que la igualdad da el mínimo. Una fracción local del $5\,\%$ exige una pérdida continua de diecinueve veces la localizada.`);
 fig({...row,acqua:'-1.6,-1.2 0,-1.2 0,1.8 -1.6,1.8;6,-1.2 7.6,-1.2 7.6,1.4 6,1.4',linee:row.linee+';-1.6,2 -1.6,-1.2 0,-1.2 0,-0.4;0,0.4 0,2;6,0.4 6,1.6;6,-0.4 6,-1.2 7.6,-1.2 7.6,1.6',pelo:'-1.6,0,1.8;6,7.6,1.4',quote:'0 0,6 0,L,1.8',etichette:'0.3,0.8,ξᵢ;3,0.8,ξᵥ;5.7,0.8,ξₛ'});
 s(3,both(T`Fra due grandi vasche aperte si hanno imbocco $\xi_i=0{,}5$, valvola di coefficiente incognito e sbocco $\xi_s=1$. Dal dislivello $\Delta H$ fra i peli liberi ricava il coefficiente della valvola. Velocità trascurabili nelle vasche, nessuna macchina.|Between two large open tanks there is an entrance with $\xi_i=0{,}5$, a valve of unknown coefficient and an exit with $\xi_s=1$. From the free surface elevation difference $\Delta H$ determine the valve coefficient. Negligible tank speeds and no machinery.|Entre dos depósitos abiertos grandes hay una entrada con $\xi_i=0{,}5$, una válvula de coeficiente desconocido y una salida con $\xi_s=1$. Del desnivel $\Delta H$ entre superficies libres deduce el coeficiente de la válvula. Velocidades despreciables en los depósitos y sin máquinas.`),
 [d(h,'5 10 11 5 12 11 6'),v,L,D,la],T`\xi_v`,(h,v,l,D,a)=>2*g*h/(v*v)-a*l/D-1.5,
 T`\Delta H=\left(\lambda\dfrac{L}{D}+\xi_i+\xi_v+\xi_s\right)\dfrac{v^2}{2g}`,T`\dfrac{2\cdot9{,}81\cdot @1}{@2^2}-\dfrac{@5\cdot @3}{@4}-1{,}5`,
 T`Fra i due peli liberi tutto il dislivello si dissipa. Dividiamo per l’altezza cinetica nel tubo e sottraiamo il contributo continuo, l’imbocco e lo sbocco. Il coefficiente residuo è positivo. Lo sbocco include già la dissipazione del getto nella vasca.|The entire head difference is dissipated between the free surfaces. Divide by the velocity head in the pipe and subtract distributed, entrance and exit terms. The remaining coefficient is positive. The exit term already accounts for dissipation of the jet in the tank.|Todo el desnivel se disipa entre las superficies libres. Dividimos por la altura cinética en la tubería y restamos los términos continuo, de entrada y de salida. El coeficiente restante es positivo. La salida ya incluye la disipación del chorro en el depósito.`);
}
