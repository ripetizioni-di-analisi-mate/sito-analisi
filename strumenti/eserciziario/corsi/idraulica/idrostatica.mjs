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
 const g=9.81,ga=9.81,rad=Math.PI/180;
 const A='A:m^2',V='V:m^3',b='b:m',h='h:m',d='d:m',L='L:m',R='R:m',D='D:m',m='m:kg',rho=T`\rho:kg/m^3`;
 const acqua=t=>aggiungi(T`Acqua ferma con $\gamma=9{,}81\,\mathrm{kN/m^3}$. Pressioni relative.|Water at rest with $\gamma=9{,}81\,\mathrm{kN/m^3}$. Use gauge pressures.|Agua en reposo con $\gamma=9{,}81\,\mathrm{kN/m^3}$. Presiones relativas.`,t);

 const mu=T`\mu:Pa\,s`,U='U:m/s',f='F:N',p='p:kPa',p0='p_0:kPa',pa='p_a:kPa',K='K:MPa',dp=T`\Delta p:kPa`,dz=T`\Delta z:m`;
 const grav=t=>aggiungi(T`Assumi $g=9{,}81\,\mathrm{m/s^2}$.|Take $g=9{,}81\,\mathrm{m/s^2}$.|Toma $g=9{,}81\,\mathrm{m/s^2}$.`,t);
 parte('proprieta','Massa, comprimibilità e viscosità|Mass, compressibility and viscosity|Masa, compresibilidad y viscosidad',['densita-e-peso-specifico','comprimibilita','viscosita']);
 const vasca={acqua:'0,0 5,0 5,3 0,3',linee:'0,3.8 0,0 5,0 5,3.8',pelo:'0,5,3'};
 fig({...vasca,etichette:'2.5,1.5,m'});
 s(1,grav(T`Un recipiente contiene massa $m$ di liquido omogeneo di volume $V$. Calcola il peso specifico in $\mathrm{kN/m^3}$.|A vessel holds mass $m$ of homogeneous liquid of volume $V$. Find its specific weight in $\mathrm{kN/m^3}$.|Un recipiente contiene masa $m$ de líquido homogéneo de volumen $V$. Halla el peso específico en $\mathrm{kN/m^3}$.`),
 [m,V],'425 0.5;252 0.3;396 0.4;636 0.6;690 0.75;306 0.36',T`\gamma:kN/m^3`,(m,v)=>g*m/(1000*v),null,T`\dfrac{9{,}81\cdot @1}{1000\cdot @2}`);
 fig({...vasca,pelo:'',solidi:'0,3 5,3 5,3.4 0,3.4',tratteggi:'0,3.7 5,3.7',forze:'2.5 3.4,0,-1.2,Δp',etichette:'2.5,1.5,K'});
 s(2,T`Un pistone comprime il liquido di volume iniziale $V$. Per un piccolo aumento uniforme di pressione $\Delta p$ e modulo volumetrico $K$ costante stima la diminuzione di volume in litri, positiva.|A piston compresses a liquid of initial volume $V$. Given a small uniform pressure rise $\Delta p$ and constant bulk modulus $K$, estimate the positive volume loss in litres.|Un pistón comprime el líquido de volumen inicial $V$. Para un pequeño incremento uniforme de presión $\Delta p$ y módulo volumétrico $K$ constante estima la disminución positiva del volumen en litros.`,
 [V,dp,K],'2 240 1600;4 360 1800;5 440 2200;3 560 2100;0.8 700 1400;2.5 480 2000;6 450 1800',T`-\Delta V:L`,(v,p,k)=>v*p/k,
 T`-\dfrac{\Delta V}{V}\simeq\dfrac{\Delta p}{K}`,T`\dfrac{@1\cdot @2}{@3}`,
 T`La variazione relativa di volume è opposta a quella della pressione. Il fattore mille da metri cubi a litri compensa la conversione da kilopascal a megapascal. La riduzione è appena lo $0{,}025\%$ del volume iniziale, coerente con la linearizzazione.|The volume decreases as pressure rises. The factor of a thousand from cubic metres to litres cancels the conversion from kilopascals to megapascals. The loss is only $0{,}025\%$ of the initial volume, consistent with linearisation.|El volumen disminuye al subir la presión. El factor mil de metros cúbicos a litros compensa el paso de kilopascales a megapascales. La reducción es solo el $0{,}025\%$ del volumen inicial, compatible con la linealización.`);
 const lastre={acqua:'0,0 6,0 6,2 0,2',solidi:'0,-0.3 6,-0.3 6,0 0,0;0,2 6,2 6,2.3 0,2.3',quote:'0 0,0 2,s,-0.7',frecce:'1,2,3.4,2,U;1,1.5,2.8,1.5;1,1,2.2,1;1,0.5,1.6,0.5',tratteggi:'1,0 3.4,2'};
 const newton=t=>aggiungi(T`Un olio newtoniano aderisce a due lastre parallele distanti $s$. Profilo lineare permanente, lastra inferiore fissa e superiore in moto a velocità $U$.|A Newtonian oil adheres to parallel plates spaced $s$ apart. The steady profile is linear. The lower plate is fixed and the upper plate moves at speed $U$.|Un aceite newtoniano se adhiere a dos placas paralelas separadas por $s$. Perfil lineal permanente, placa inferior fija y superior con velocidad $U$.`,t);
 fig(lastre);
 s(2,newton(T`Calcola la forza di trascinamento sull’area $A$ della lastra inferiore.|Find the drag force on area $A$ of the lower plate.|Calcula la fuerza de arrastre sobre el área $A$ de la placa inferior.`),
 [mu,U,A,'s:mm'],'0.12 2 0.15 1.5;0.04 1.5 0.3 2;0.06 3 0.2 1;0.08 1 0.1 0.8;0.03 2 0.4 1.2;0.09 4 0.2 3',f,(u,v,a,s)=>1000*u*v*a/s,null,T`\dfrac{1000\cdot @1\cdot @2\cdot @3}{@4}`);
 fig(lastre);
 s(3,newton(T`Se la potenza dissipata sull’area $A$ è $P$, ricava lo spessore in millimetri.|If the power dissipated over area $A$ is $P$, determine the gap in millimetres.|Si la potencia disipada en el área $A$ es $P$, halla la separación en milímetros.`),
 ['P:W',mu,A,U],'36 0.1 0.12 2;45 0.05 0.2 3;32 0.04 0.1 4;50 0.08 0.25 2.5;24 0.09 0.3 1;18 0.03 0.2 1.5;72 0.06 0.2 3','s:mm',(p,u,a,v)=>1000*u*a*v*v/p,
 T`P=F U=\mu A\dfrac{U^2}{s}`,T`\dfrac{1000\cdot @2\cdot @3\cdot @4^2}{@1}`,
 T`Lo sforzo è la viscosità per il gradiente di velocità. Moltiplicando per area e velocità si ottiene la potenza. Isola lo spessore e convertilo in millimetri. Il gradiente vale $2000\,\mathrm{s^{-1}}$, quindi la forza di $24\,\mathrm N$ restituisce la potenza data.|Shear stress is viscosity times the velocity gradient. Multiplication by area and speed gives power. Solve for the gap and convert to millimetres. The gradient is $2000\,\mathrm{s^{-1}}$, so the force of $24\,\mathrm N$ recovers the given power.|La tensión tangencial es la viscosidad por el gradiente de velocidad. Al multiplicar por el área y la velocidad se obtiene la potencia. Despeja la separación y pásala a milímetros. El gradiente es $2000\,\mathrm{s^{-1}}$, por lo que la fuerza de $24\,\mathrm N$ reproduce la potencia dada.`);


 parte('interfacce','Capillarità e trasmissione della pressione|Capillarity and pressure transmission|Capilaridad y transmisión de la presión',['capillarita','isotropia-della-pressione','trasmissione-della-pressione']);
 const cap={acqua:'0,0 5,0 5,1.3 2.9,1.3 2.9,3.8 2.7,3.7 2.5,3.68 2.3,3.7 2.1,3.8 2.1,1.3 0,1.3',linee:'2.1,4.4 2.1,0.8;2.9,4.4 2.9,0.8;0,2 0,0 5,0 5,2',pelo:'0,2.1,1.3;2.9,5,1.3',quote:'2.1 4.4,2.9 4.4,D,-0.5;2.9 1.3,2.9 3.7,h,1'};
 const tubo=t=>acqua(aggiungi(T`Un capillare circolare aperto comunica con una vasca aperta molto larga. Trascura il volume del menisco.|An open circular capillary communicates with a wide open tank. Neglect meniscus volume.|Un capilar circular abierto comunica con un depósito abierto muy ancho. Desprecia el volumen del menisco.`,t));
 const sigma=T`\sigma:N/m`,ang=T`\theta:°`;
 fig(cap);
 s(1,tubo(T`Con angolo di contatto nullo calcola la forza verticale della tensione superficiale.|With zero contact angle find the vertical surface tension force.|Con ángulo de contacto nulo calcula la fuerza vertical de tensión superficial.`),
 [sigma,'D:mm'],'0.072 2;0.073 1.6;0.071 1;0.072 0.6;0.073 1.2;0.072 0.8','F:mN',(s,d)=>Math.PI*s*d,null,T`\pi\cdot @1\cdot @2`);
 fig(cap);
 s(2,tubo(T`Dato l’angolo di contatto $\theta$ misurato nel liquido, ricava il diametro dall’innalzamento $h$.|Given contact angle $\theta$ measured through the liquid, find the diameter from rise $h$.|Dado el ángulo de contacto $\theta$ medido en el líquido, halla el diámetro a partir del ascenso $h$.`),
 ['h:mm',ang,sigma],'18 30 0.072;20 45 0.073;25 15 0.072;12 60 0.071;22 30 0.073;32 45 0.072;15 60 0.072','D:mm',(h,a,s)=>4000*s*Math.cos(a*rad)/(ga*h),
 T`\gamma h\dfrac{\pi D^2}{4}=\sigma\pi D\cos\theta`,T`\dfrac{4000\cdot @3\cos @2}{@gamma\cdot @1}`,
 T`Il peso della colonna bilancia la componente verticale della forza sul perimetro. Converti il peso specifico in newton per metro cubo e le due lunghezze in millimetri. A parità di diametro, con angolo nullo il liquido salirebbe il doppio perché il coseno passerebbe da mezzo a uno.|The column weight balances the vertical force along the perimeter. Convert specific weight to newtons per cubic metre and both lengths to millimetres. At the same diameter a zero angle would double the rise since the cosine would increase from one half to one.|El peso de la columna equilibra la fuerza vertical a lo largo del perímetro. Convierte el peso específico a newtons por metro cúbico y ambas longitudes a milímetros. Con el mismo diámetro un ángulo nulo duplicaría el ascenso al pasar el coseno de un medio a uno.`);
 const torchio={acqua:'0,0 6,0 6,3.4 4,3.4 4,0.8 1,0.8 1,2 0,2',solidi:'0,2 1,2 1,2.3 0,2.3;4,3.4 6,3.4 6,3.7 4,3.7',forze:'0.5 2.3,0,-1.1,F;5 3.7,0,-1.1,P',etichette:'0.5,1.4,A;5,2.7,B',quote:'4 2,4 3.4,d,-1',tratteggi:'1,2 4,2'};
 const pist=t=>acqua(aggiungi(T`Due pistoni ideali di aree $A,B$ sono esposti all’aria. Il secondo, più alto di $d$, sostiene il peso $P$.|Two ideal pistons of areas $A,B$ are exposed to air. The second, higher by $d$, supports weight $P$.|Dos pistones ideales de áreas $A,B$ están expuestos al aire. El segundo, más alto en $d$, sostiene el peso $P$.`,t));
 fig(torchio);
 s(2,pist(T`Trova la forza $F$ sul primo all’equilibrio.|Find the balancing force $F$ on the first.|Halla la fuerza de equilibrio $F$ en el primero.`),
 [A,'B:m^2',d,'P:kN'],'0.02 0.16 2 6;0.01 0.15 3 12;0.04 0.2 1.5 20;0.03 0.18 4 9;0.025 0.1 2.5 5;0.015 0.12 5 15','F:kN',(a,b,d,p)=>a*(p/b+ga*d),null,T`@1\left(\dfrac{@4}{@2}+@gamma\cdot @3\right)`);
 fig(torchio);
 s(3,pist(T`Conosci $F$ all’equilibrio. Ricava il dislivello.|Given $F$ at equilibrium, recover the elevation difference.|Conocida $F$ en equilibrio, deduce el desnivel.`),
 ['F:kN',A,'P:kN','B:m^2'],'1.5 0.02 6 0.12;2.4 0.03 10 0.2;1.2 0.01 8 0.1;1.1 0.02 6 0.15;1.8 0.015 15 0.2;2 0.025 9 0.18;1.4 0.02 8 0.16',d,(f,a,p,b)=>(f/a-p/b)/ga,
 T`\dfrac FA-\dfrac PB=\gamma d`,T`\dfrac{\dfrac{@1}{@2}-\dfrac{@3}{@4}}{@gamma}`,
 T`Sotto ciascun pistone la pressione è la forza divisa per l’area. Risalendo si perdono $20\,\mathrm{kPa}$. Il dislivello risulta positivo perché la pressione scende da $70$ a $50\,\mathrm{kPa}$.|Pressure beneath each piston is force divided by area. Going up reduces pressure by $20\,\mathrm{kPa}$. The elevation difference is positive because pressure drops from $70$ to $50\,\mathrm{kPa}$.|La presión bajo cada pistón es la fuerza dividida por el área. Al subir se pierden $20\,\mathrm{kPa}$. El desnivel es positivo porque la presión baja de $70$ a $50\,\mathrm{kPa}$.`);

 parte('stevin','Stevin e piano dei carichi|Hydrostatic law and piezometric head|Ley de Stevin y plano piezométrico',['legge-di-stevin','carico-piezometrico','pressioni-assolute-e-relative','piano-dei-carichi-idrostatici']);
 const chiusa={...vasca,linee:'0,3.9 0,0 5,0 5,3.9 0,3.9',punti:'2,0,A',etichette:'2.5,3.45,p_0',quote:'5 0,5 3,h,0.8'};
 const gas=t=>acqua(aggiungi(T`Il gas sopra il liquido ha pressione $p_0$. Il punto $A$ è sul fondo.|The gas above the water has pressure $p_0$. Point $A$ is on the bottom.|El gas sobre el líquido tiene presión $p_0$. El punto $A$ está en el fondo.`,t));
 fig(chiusa);
 s(1,gas(T`Trova la pressione in $A$.|Find the pressure at $A$.|Halla la presión en $A$.`),
 [p0,h],'-12 4.2;23 5.2;-8 2.7;18 1.7;-22 3.6;17 3.3','p_A:kPa',(p,h)=>p+ga*h,null,T`@1+@gamma\cdot @2`);
 fig(chiusa);
 s(2,gas(T`Data la pressione atmosferica assoluta $p_a$, calcola quella assoluta sul fondo.|Given absolute atmospheric pressure $p_a$, find absolute bottom pressure.|Dada la presión atmosférica absoluta $p_a$, calcula la absoluta en el fondo.`),
 [pa,p0,h],'99 -18 2.4;98 22 3.2;102 -33 2;101 19 4.5;97 25 6;96 -24 5;100 -15 3.5','p_{A,abs}:kPa',(a,p,h)=>a+p+ga*h,
 T`p_A=p_0+\gamma h,\qquad p_{A,abs}=p_a+p_A`,T`@1+@2+@gamma\cdot @3`,
 T`Scendendo dalla superficie al fondo la pressione cresce del peso della colonna per unità di area. Somma l’atmosfera una volta sola. La colonna supera la depressione del gas, perciò la pressione assoluta sul fondo supera quella esterna.|On the way down pressure increases by the column weight per unit area. Add atmospheric pressure once. The column offsets the partial vacuum above it, so absolute bottom pressure exceeds atmospheric pressure.|Al bajar la presión aumenta en el peso de la columna por unidad de área. Suma la presión atmosférica una sola vez. La columna compensa la depresión del gas, por lo que la presión absoluta en el fondo supera la exterior.`);
 const punti={...chiusa,punti:'0,0.8,A;5,2.1,B',etichette:'2.5,3.45,p_0;2.5,-0.35,z = 0',quote:'0 0,0 0.8,z_A,-0.7;5 0,5 2.1,z_B,0.7'};
 const z=t=>acqua(aggiungi(T`Le quote si misurano verso l’alto dal fondo.|Elevations are measured upwards from the bottom.|Las cotas se miden hacia arriba desde el fondo.`,t));
 fig(punti);
 s(2,z(T`Dalla lettura in $A$ calcola la pressione in $B$.|Use the reading at $A$ to find pressure at $B$.|Usa la lectura en $A$ para hallar la presión en $B$.`),
 ['p_A:kPa','z_A:m','z_B:m'],'35 1.1 3.7;22 0.8 3.8;50 2 5.4;40 1.5 4;26 1.3 4.5;46 1.6 6','p_B:kPa',(p,a,b)=>p-ga*(b-a),null,T`@1-@gamma(@3-@2)`);
 fig({...chiusa,punti:'0,1,A',quote:'0 0,0 1,z_A,-0.8;5 0,5 3,h,0.8',etichette:'2.5,3.45,p_0;2.5,-0.35,z = 0'});
 s(3,z(T`Il gas alla superficie ha pressione $p_0$. Ricava la quota della superficie dalla presa in $A$.|Gas pressure at the surface is $p_0$. Recover the surface elevation from the tap at $A$.|La presión del gas en la superficie es $p_0$. Deduce la cota de la superficie a partir de la toma en $A$.`),
 ['z_A:m','p_A:kPa',p0],'1.2 41 16;0.9 24 -7;2.2 26 9;1.8 33 -12;3.1 48 10;2.3 35 -6;1.4 29.62 10',h,(z,p,p0)=>z+(p-p0)/ga,
 T`z_A+\dfrac{p_A}{\gamma}=h+\dfrac{p_0}{\gamma}`,T`@1+\dfrac{@2-@3}{@gamma}`,
 T`Il carico piezometrico è unico in tutta l’acqua. Sottrai l’altezza di pressione del gas per ottenere la quota cercata. La presa resta sotto la superficie di due metri, che corrispondono ai $19{,}62\,\mathrm{kPa}$ di differenza.|The water has a single piezometric head. Subtract the gas pressure head to find the required elevation. The tap lies two metres below the surface, matching the $19{,}62\,\mathrm{kPa}$ difference.|La carga piezométrica es única en toda el agua. Resta la altura de presión del gas para hallar la cota buscada. La toma queda dos metros por debajo de la superficie, lo que corresponde a los $19{,}62\,\mathrm{kPa}$ de diferencia.`);


 parte('misure','Piezometri e manometri|Piezometers and manometers|Piezómetros y manómetros',['piezometro','manometro-semplice','manometro-differenziale']);
 fig({acqua:'0,0 5,0 5,0.6 2.7,0.6 2.7,3.8 2.3,3.8 2.3,0.6 0,0.6',pelo:'2.3,2.7,3.8',punti:'2.5,0.3,A',quote:'2.7 0.3,2.7 3.8,h,0.8'});
 s(1,acqua(T`Un piezometro aperto sale di $h$ sopra la presa $A$. Trascurata la capillarità, quale pressione indica?|An open piezometer rises $h$ above tap $A$. Neglecting capillarity, what pressure does it indicate?|Un piezómetro abierto sube $h$ sobre la toma $A$. Sin capilaridad, ¿qué presión indica?`),
 [h],'1.83;2.65;3.72;5.24;6.31;4.26','p_A:kPa',h=>ga*h,null,T`@gamma\cdot @1`);
 const delta=T`\delta`,dh=T`\Delta:m`;
 const tuboU={acqua:'0,1 0.4,1 0.4,3.5 0,3.5',poligoni:'0,1 0,0 4,0 4,2.2 3.6,2.2 3.6,0.4 0.4,0.4 0.4,1',punti:'0.2,3.5,A',etichette:'2,-0.25,δ',tratteggi:'0.4,1 3.6,1;3.6,2.2 2,2.2',quote:'0 1,0 3.5,a,-0.8;2 1,2 2.2,Δ,0.5'};
 const man=t=>acqua(aggiungi(T`Nel tubo a U il liquido pesante ha densità relativa $\delta$. L’interfaccia sinistra è sotto $A$ di $a$ e sotto il livello destro di $\Delta$. Capillarità trascurabile.|The heavy liquid in the U-tube has specific gravity $\delta$. The left interface is below $A$ by $a$ and $\Delta$ below the right level. Neglect capillarity.|El líquido pesado del tubo en U tiene densidad relativa $\delta$. La interfaz izquierda queda por debajo de $A$ en $a$ y $\Delta$ por debajo del nivel derecho. Se desprecia la capilaridad.`,t));
 fig({...tuboU,pelo:'3.6,4,2.2'});
 s(2,man(T`Il ramo destro è aperto all’aria. Trova $p_A$.|The right limb is open to air. Find $p_A$.|La rama derecha está abierta al aire. Halla $p_A$.`),
 ['a:m',dh,delta],'1.2 0.25 8;1.4 0.2 5;2 0.12 13.6;1 0.16 12;0.9 0.3 2.5;2.5 0.4 7;1.8 0.15 10','p_A:kPa',(a,D,r)=>ga*(D*r-a),
 T`p_A+\gamma a=\delta\gamma\Delta`,T`@gamma(@3\cdot @2-@1)`,
 T`Dal ramo aperto scendi nel liquido pesante fino all’interfaccia e risali nell’acqua. La colonna pesante equivale a $1{,}5\,\mathrm m$ d’acqua. La risalita è più lunga e la pressione alla presa è negativa.|From the open limb go down in the heavy liquid to the interface and up in water. The heavy column equals $1{,}5\,\mathrm m$ of water. The climb is longer, so gauge pressure at the tap is negative.|Desde la rama abierta baja por el líquido pesado hasta la interfaz y sube por el agua. La columna pesada equivale a $1{,}5\,\mathrm m$ de agua. La subida es mayor y la presión relativa en la toma es negativa.`);
 const doppio={...tuboU,acqua:tuboU.acqua+';3.6,2.2 4,2.2 4,3.5 3.6,3.5',punti:'0.2,3.5,A;3.8,3.5,B',quote:'2 1,2 2.2,Δ,0.5'};
 const diff=t=>acqua(aggiungi(T`Le due prese alimentano un manometro differenziale senza effetti capillari. Il liquido pesante di densità relativa $\delta$ sale di $\Delta$ in più dal lato $B$.|The two taps feed a differential manometer without capillary effects. The heavy liquid of specific gravity $\delta$ rises $\Delta$ higher on side $B$.|Las dos tomas alimentan un manómetro diferencial sin efectos capilares. El líquido pesado de densidad relativa $\delta$ sube $\Delta$ más en el lado $B$.`,t));
 fig(doppio);
 s(2,diff(T`Con prese alla stessa quota ricava $\delta$ da $\Delta p=p_A-p_B$.|For taps at the same elevation infer $\delta$ from $\Delta p=p_A-p_B$.|Con tomas a igual cota deduce $\delta$ de $\Delta p=p_A-p_B$.`),
 [dh,dp],'0.16 3;0.21 6;0.14 12;0.24 15;0.09 5;0.18 14',delta,(D,p)=>1+p/(ga*D),null,T`1+\dfrac{@2}{@gamma\cdot @1}`);
 fig({...doppio,acqua:doppio.acqua.replaceAll('4,3.5 3.6,3.5','4,4.7 3.6,4.7'),punti:'0.2,3.5,A;3.8,4.7,B',tratteggi:doppio.tratteggi+';0.4,3.5 3.6,3.5',quote:doppio.quote+';4 3.5,4 4.7,d,0.7'});
 s(3,diff(T`La presa $B$ è più alta di $A$ di $d$. Nota $p_A$, calcola $p_B$.|Tap $B$ is above $A$ by $d$. Given $p_A$, find $p_B$.|La toma $B$ supera la cota de $A$ en $d$. Dada $p_A$, calcula $p_B$.`),
 ['p_A:kPa',d,dh,delta],'42 1 0.16 6;29 1.8 0.22 4;50 2 0.15 10;38 1.5 0.26 7;34 2.2 0.18 8;36 1.7 0.1 13.6;46 1.3 0.2 5','p_B:kPa',(p,d,D,r)=>p-ga*(d+D*(r-1)),
 T`\dfrac{p_A-p_B}{\gamma}-d=(\delta-1)\Delta`,T`@1-@gamma\left(@2+(@4-1)\cdot @3\right)`,
 T`La differenza di carico è dovuta all’eccesso di peso specifico del liquido pesante. Sottrai anche il dislivello delle prese nel passaggio alle pressioni. Qui $0{,}8\,\mathrm m$ di carico e $1{,}3\,\mathrm m$ di dislivello danno $2{,}1\,\mathrm m$ d’acqua.|The head difference comes from the excess specific weight of the heavy liquid. Also subtract the tap elevation rise when converting to pressures. Here $0{,}8\,\mathrm m$ of head and $1{,}3\,\mathrm m$ of elevation give $2{,}1\,\mathrm m$ of water.|La diferencia de carga se debe al exceso de peso específico del líquido pesado. Resta además el desnivel entre tomas al pasar a presiones. Aquí $0{,}8\,\mathrm m$ de carga y $1{,}3\,\mathrm m$ de desnivel dan $2{,}1\,\mathrm m$ de agua.`);

 parte('strati','Liquidi non miscibili|Immiscible liquids|Líquidos inmiscibles',['fluidi-sovrapposti','piano-dei-carichi-idrostatici']);
 const olio={acqua:'0,0 5,0 5,2 0,2',poligoni:'0,2 5,2 5,3.5 0,3.5',linee:'0,4 0,0 5,0 5,4',pelo:'0,5,3.5',quote:'5 0,5 2,b,0.7;5 2,5 3.5,a,0.7',etichette:'2.5,2.75,δ;2.5,1,γ'};
 const str=t=>acqua(aggiungi(T`In vasca aperta uno strato d’olio di spessore $a$ e densità relativa $\delta$ copre uno strato d’acqua di spessore $b$.|In an open tank oil of thickness $a$ and specific gravity $\delta$ covers a water layer of thickness $b$.|En un depósito abierto una capa de aceite de espesor $a$ y densidad relativa $\delta$ cubre una capa de agua de espesor $b$.`,t));
 const a='a:m';
 fig(olio);
 s(1,str(T`Trova la pressione all’interfaccia.|Find the interface pressure.|Halla la presión en la interfaz.`),
 [a,delta],'0.85 0.78;1.25 0.84;1.5 0.81;2.15 0.9;2.35 0.88;1.4 0.86','p_I:kPa',(a,k)=>ga*a*k,null,T`@gamma\cdot @1\cdot @2`);
 fig(olio);
 s(2,str(T`Trova la quota del piano dei carichi dell’acqua rispetto al fondo.|Find the elevation of the water piezometric plane above the floor.|Halla la cota del plano piezométrico del agua respecto al fondo.`),
 [b,a,delta],'2.1 1.1 0.85;1.5 1.2 0.78;3.2 1.6 0.8;1.75 1 0.86;2.4 1.4 0.9;2.8 1.7 0.75;2.6 1.5 0.84',h,(b,a,k)=>b+a*k,
 T`p_f=\gamma b+\delta\gamma a,\qquad h=\dfrac{p_f}{\gamma}`,T`@1+@2\cdot @3`,
 T`Sostituisci l’olio con una colonna d’acqua di pari peso per unità di area. Il livello equivalente supera l’interfaccia di $1{,}26\,\mathrm m$ e resta sotto il pelo libero perché l’olio è più leggero.|Replace the oil with a water column of equal weight per unit area. The equivalent level is $1{,}26\,\mathrm m$ above the interface and below the free surface because the oil is lighter.|Sustituye el aceite por una columna de agua de igual peso por unidad de área. El nivel equivalente supera la interfaz en $1{,}26\,\mathrm m$ y queda por debajo de la superficie libre porque el aceite es más ligero.`);
 fig(olio);
 s(2,str(T`Ricava la densità relativa dell’olio dalla pressione al fondo.|Infer the oil specific gravity from the bottom pressure.|Deduce la densidad relativa del aceite a partir de la presión del fondo.`),
 ['p_f:kPa',b,a],'28 2 1;35 2.3 1.5;41 2.9 1.5;26 1.4 1.5;39 2.4 1.8;38 2.2 2',delta,(p,b,a)=>(p/ga-b)/a,null,T`\dfrac{\dfrac{@1}{@gamma}-@2}{@3}`);
 fig({...olio,quote:'5 0,5 3.5,H,0.7'});
 s(3,str(T`Conosci solo la pressione al fondo, la profondità complessiva $H$ e $\delta$. Calcola $a$.|Only bottom pressure, total depth $H$ and $\delta$ are known. Find $a$.|Solo conoces la presión del fondo, la profundidad total $H$ y $\delta$. Calcula $a$.`),
 ['H:m',delta,'p_f:kPa'],'4 0.8 36;5 0.85 46;3 0.78 27;6 0.8 54;3.8 0.82 34;4.5 0.9 42;4.2 0.8 38.259',a,(H,k,p)=>(H-p/ga)/(1-k),
 T`\begin{cases}a+b=H\\\gamma(b+\delta a)=p_f\end{cases}`,T`\dfrac{@1-\dfrac{@3}{@gamma}}{1-@2}`,
 T`Elimina $b$ con la profondità totale. La differenza fra profondità e carico d’acqua è il deficit di peso dell’olio espresso in metri d’acqua. Restano $2{,}7\,\mathrm m$ d’acqua e $1{,}5\,\mathrm m$ d’olio, per un carico di $3{,}9\,\mathrm m$.|Eliminate $b$ using total depth. The depth minus the water head is the oil weight deficit in metres of water. The layers are $2{,}7\,\mathrm m$ of water and $1{,}5\,\mathrm m$ of oil, giving $3{,}9\,\mathrm m$ of head.|Elimina $b$ con la profundidad total. La profundidad menos la carga del agua mide el déficit de peso del aceite en metros de agua. Quedan $2{,}7\,\mathrm m$ de agua y $1{,}5\,\mathrm m$ de aceite, con una carga de $3{,}9\,\mathrm m$.`);


 parte('moto','Quiete relativa nei serbatoi|Relative equilibrium in tanks|Equilibrio relativo en depósitos',['traslazione-rigida','rotazione-rigida']);
 const acc='a:m/s^2',omega=T`\omega:rad/s`,h0='h_0:m';
 const cis={acqua:'0,0 6,0 6,1.3 0,2.7',linee:'0,3.3 0,0 6,0 6,3.3',tratteggi:'0,2 6,2',frecce:'2,3.5,4,3.5,a',quote:'0 0,6 0,L,0.6;0 0,0 2,h_0,-0.8'};
 const tras=t=>grav(aggiungi(T`Cisterna rettangolare aperta con accelerazione costante verso destra. Acqua in quiete relativa, fondo coperto e nessuna perdita d’acqua. Il tratteggio dà il livello iniziale.|An open rectangular tank accelerates steadily to the right. Water is in relative equilibrium, with the bottom covered and no spillage. The dashed line marks the initial level.|Cisterna rectangular abierta con aceleración constante hacia la derecha. Agua en equilibrio relativo con fondo cubierto y sin derrames. La línea discontinua da el nivel inicial.`,t));
 fig(cis);
 s(1,tras(T`Trova il dislivello fra le estremità, positivo a sinistra.|Find the end level difference, positive for a higher left end.|Halla el desnivel entre extremos, positivo si el izquierdo es más alto.`),
 [L,acc],'3.4 1.8;4.8 1.2;5.5 0.9;6.2 1.4;2.7 2;7.2 1.1',dz,(L,a)=>L*a/g,null,T`\dfrac{@1\cdot @2}{9{,}81}`);
 fig(cis);
 s(2,tras(T`Trova la profondità sulla parete anteriore destra.|Find the water depth at the front right wall.|Halla la profundidad junto a la pared delantera derecha.`),
 [h0,acc,L],'1.2 1.6 4;1.4 1.2 6;1 2.2 3;1.8 1.5 5;2 0.8 8;1.5 1.4 7;1.3 1.2 4.5','h_d:m',(h,a,L)=>h-a*L/(2*g),
 T`\begin{cases}h_s-h_d=\dfrac{aL}{g}\\h_s+h_d=2h_0\end{cases}`,T`@1-\dfrac{@2\cdot @3}{2\cdot9{,}81}`,
 T`Il pelo libero scende nel verso dell’accelerazione. La conservazione del volume fissa la media delle profondità alle estremità. A sinistra si ottengono circa $1{,}58\,\mathrm m$ e la media ritrova $h_0$.|The surface falls in the direction of acceleration. Volume conservation fixes the mean of the end depths. The left depth is about $1{,}58\,\mathrm m$, so the average recovers $h_0$.|La superficie desciende en el sentido de la aceleración. El volumen constante fija la media de las profundidades extremas. A la izquierda se obtienen unos $1{,}58\,\mathrm m$ y la media reproduce $h_0$.`);
 const rot={acqua:'-3,0 3,0 3,3 2.5,2.45 2,2 1.5,1.65 1,1.4 0.5,1.25 0,1.2 -0.5,1.25 -1,1.4 -1.5,1.65 -2,2 -2.5,2.45 -3,3',linee:'-3,3.6 -3,0 3,0 3,3.6',tratteggi:'0,0 0,3.7;-3,2.1 3,2.1',quote:'0 0,3 0,R,0.6;-3 0,-3 2.1,h_0,-0.7',etichette:'0.3,3.5,ω'};
 const cil=t=>grav(aggiungi(T`Un cilindro aperto ruota a regime attorno al proprio asse verticale. L’acqua ruota rigidamente, fondo coperto e quantità invariata. Il tratteggio orizzontale dà il livello iniziale.|An open cylinder spins steadily about its vertical axis. Water rotates rigidly with the bottom covered and constant volume. The horizontal dashed line gives the initial level.|Un cilindro abierto gira en régimen estacionario sobre su eje vertical. El agua gira en bloque con el fondo cubierto y volumen constante. La línea horizontal discontinua da el nivel inicial.`,t));
 fig(rot);
 s(2,cil(T`Dal dislivello $\Delta z$ fra bordo e asse determina la velocità angolare.|From the rim-to-axis level difference $\Delta z$ determine angular speed.|A partir del desnivel $\Delta z$ entre borde y eje halla la velocidad angular.`),
 [dz,R],'0.24 0.6;0.12 0.45;0.18 0.5;0.35 0.8;0.4 0.75;0.21 0.55',omega,(dz,r)=>Math.sqrt(2*g*dz)/r,null,T`\dfrac{\sqrt{2\cdot9{,}81\cdot @1}}{@2}`);
 fig({...rot,quote:rot.quote+';3 0,3 3.6,H,0.7'});
 s(3,cil(T`Data l’altezza $H$ del recipiente, trova il franco residuo al bordo.|Given vessel height $H$, find the remaining freeboard at the rim.|Dada la altura $H$ del recipiente, halla el resguardo restante en el borde.`),
 ['H:m',h0,omega,R],'2 1.4 3 0.8;1.5 1.1 4 0.6;2.2 1.6 5 0.75;1.6 1.2 3.5 0.8;1.8 1.4 4.5 0.7;2.5 2 4 0.9;1.7 1.3 5 0.6','f:m',(H,h,w,r)=>H-h-(w*r)**2/(4*g),
 T`z(r)=z(0)+\dfrac{\omega^2r^2}{2g},\quad h_0=\dfrac{z(0)+z(R)}2`,T`@1-@2-\dfrac{@3^2\cdot @4^2}{4\cdot9{,}81}`,
 T`Misura le quote dal fondo. La media del paraboloide sul disco è a metà tra asse e bordo. Sottrai quindi metà del dislivello al franco iniziale. Il franco resta positivo e al centro rimane oltre un metro d’acqua.|Measure elevations from the bottom. The disk average of the paraboloid lies halfway between centre and rim. Subtract half the level difference from the initial freeboard. Freeboard stays positive and central depth exceeds one metre.|Mide las cotas desde el fondo. La media del paraboloide en el disco está a mitad entre centro y borde. Resta la mitad del desnivel al resguardo inicial. Queda resguardo positivo y más de un metro de agua en el centro.`);
}
