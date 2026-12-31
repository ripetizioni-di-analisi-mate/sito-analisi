import {problemiIdraulica as problemi} from '../../problemi-meccanica.mjs';
export default function(banca){
  const {parte,schema}=banca,{serie:s,col:c}=problemi(banca),T=String.raw;
  const u=c('2 5 3 6 8 4 7'),v=c('3 2 6 4 7 9 5'),w=c('12 25 36 42 21 32 18');
  const z=c('14 7 13 16 15 18 12',.1),r=c('8 12 14 15 18 16 17',.1),g=9.81;
  const b=['b:m',u],h=['h:m',z],m=['m',c('0.5 0.8 1.5 2 1.25 1 1.2')],Q=['Q:m^3/s',v];
  const k=['k_s:m^{1/3}/s',c('55 40 60 65 34 48 52')],i=['i',c('6 12 18 22 15 25 10',.0001)];
  const A=['A:m^2',v],R=['R:m',c('0.4 0.4 0.5 0.56 0.68 0.6 0.55')],vel=['v:m/s',r];
  const out='Q:m^3/s',vo='v:m/s',ro='R:m';
  const cont=(testo,figura)=>txt=>{schema(figura);return (Array.isArray(txt)?txt:txt.split('|')).map((x,i)=>testo.split('|')[i]+' '+x)};
  const grav=txt=>txt.split('|').map((x,i)=>x+[' Usare',' Use',' Usar'][i]+T` $g=9{,}81\,\mathrm{m/s^2}$.`);
  const fondo='-0.45,-0.4 6.45,-0.4 6.45,0 -0.45,0';
  const ret={acqua:'0,0 6,0 6,2.4 0,2.4',solidi:fondo+';-0.45,0 0,0 0,3.2 -0.45,3.2;6,0 6.45,0 6.45,3.2 6,3.2',pelo:'0,6,2.4',quote:'0 0,6 0,b,1;6 0,6 2.4,h,1.05',riferimento:0};
  const trap={acqua:'0,0 4,0 5.8,2 -1.8,2',solidi:'-0.4,-0.4 4.4,-0.4 4,0 0,0;-0.4,-0.4 0,0 -2.52,2.8 -3.2,2.8;4,0 4.4,-0.4 7.2,2.8 6.52,2.8',pelo:'-1.8,5.8,2',tratteggi:'4,0 4,2',quote:'0 0,4 0,b,0.96;4 2,5.8 2,mh,-0.88;4 0,4 2,h,-0.82',riferimento:0};
  const longitudinale={acqua:'0,0.6 8,0 8,1.65 0,2.25',solidi:'0,0.1 8,-0.5 8,0 0,0.6',linee:'0,2.25 8,1.65',frecce:'2.8,1.2,5.1,1.0275,v',tratteggi:'0,0.6 8,0.6',quote:'0 0.6,0 2.25,h₀,-0.83',etichette:'6.75,0.33,i',riferimento:0};
  parte('geometria','Sezione bagnata, contorno e larghezza in superficie|Flow area, wetted perimeter and top width|Sección mojada, perímetro y anchura superficial',['elementi-geometrici','sezioni-usuali']);
  const trapezio=cont(T`Un canale trapezio simmetrico ha fondo di larghezza $b$ e tirante $h$. Ogni sponda avanza orizzontalmente di $m$ metri per un metro verticale.|A symmetric trapezoidal channel has bed width $b$ and flow depth $h$. Each bank extends $m$ metres horizontally per vertical metre.|Un canal trapecial simétrico tiene solera de anchura $b$ y calado $h$. Cada talud avanza $m$ metros en horizontal por metro vertical.`,trap);
  s(1,trapezio(T`Calcolare la larghezza $B$ del pelo libero.|Find the top width $B$.|Calcular la anchura superficial $B$.`),
    [b,h,m],'B:m',(b,h,m)=>b+2*m*h,T`\Delta b=mh,\qquad B=b+2\Delta b`,T`\left(@1+2\cdot @3\cdot @2\right)`,
    'Ogni sponda aggiunge la proiezione orizzontale del tratto bagnato. Con pareti verticali il coefficiente di scarpa è nullo e si recupera la larghezza di fondo.|Each bank adds the horizontal projection of its wetted length. For vertical walls the side slope parameter is zero and the top width equals the bed width.|Cada talud añade la proyección horizontal del tramo mojado. Con paredes verticales el coeficiente del talud es nulo y se recupera la anchura de la solera.');
  s(2,trapezio('Trovare il contorno bagnato, escluso il pelo libero.|Find the wetted perimeter, excluding the free surface.|Hallar el perímetro mojado, excluida la superficie libre.'),
    [m,b,h],'C:m',(m,b,h)=>b+2*h*Math.hypot(1,m),null,T`\left(@2+2\cdot @3\sqrt{1+@1^2}\right)`);
  s(2,trapezio('Determinare il raggio idraulico.|Determine the hydraulic radius.|Determinar el radio hidráulico.'),
    [h,m,b],ro,(h,m,b)=>h*(b+m*h)/(b+2*h*Math.hypot(1,m)),T`A=h(b+mh),\qquad C=b+2h\sqrt{1+m^2}`,T`\frac{@1(@3+@2\cdot @1)}{@3+2\cdot @1\sqrt{1+@2^2}}`,
    'Si sommano il rettangolo centrale e i due triangoli laterali. Il raggio è l’area divisa per il contorno a contatto con le pareti e il fondo. Il rapporto ha dimensioni di lunghezza.|Add the central rectangle and the two side triangles. Divide the area by the wetted length of the banks and bed. The ratio has dimensions of length.|Se suman el rectángulo central y los dos triángulos laterales. El radio es el área dividida por el perímetro en contacto con los taludes y la solera. El cociente tiene dimensiones de longitud.');
  s(3,trapezio(T`Nota l’area bagnata $A$, ricavare il tirante positivo.|Given the flow area $A$, find the positive depth.|Conocida el área mojada $A$, obtener el calado positivo.`),
    [A,b,m],'h:m',(a,b,m)=>2*a/(b+Math.sqrt(b*b+4*m*a)),null,T`\frac{2\cdot @1}{@2+\sqrt{@2^2+4\cdot @3\cdot @1}}`);

  parte('efficienza','Sezioni circolari e canali efficienti|Circular sections and efficient channels|Secciones circulares y canales eficientes',['sezioni-usuali','massima-efficienza','sezione-trapezia-ottima']);
  const cerchio=fn=>Array.from({length:49},(_,j)=>[2*Math.cos(fn(j)),2*Math.sin(fn(j))].join(',')).join(' ');
  const mezzo={acqua:cerchio(j=>Math.PI+j*Math.PI/48),linee:cerchio(j=>j*Math.PI/24),pelo:'-2,2,0',quote:'-2 0,2 0,D,-2.62',riferimento:0};
  const semic=cont(T`Una condotta circolare di diametro $D$ convoglia acqua a pelo libero ed è piena a metà.|A circular pipe of diameter $D$ carries water with a free surface and runs half full.|Una conducción circular de diámetro $D$ transporta agua en lámina libre y funciona a media sección.`,mezzo);
  const dia=['D:m',z];
  s(1,semic('Trovare il raggio idraulico.|Find the hydraulic radius.|Hallar el radio hidráulico.'),
    [dia],ro,d=>d/4,T`A=\frac{\pi D^2}{8},\qquad C=\frac{\pi D}{2},\qquad R=\frac AC`,T`\frac{@1}{4}`,
    'Il diametro orizzontale delimita la superficie libera. Solo il semicerchio entra nel contorno bagnato. Rispetto alla sezione piena si dimezzano sia l’area sia il contorno e il rapporto rimane uguale.|The horizontal diameter bounds the free surface. Only the semicircular arc counts towards the wetted perimeter. Relative to full flow both the area and perimeter halve, leaving their ratio unchanged.|El diámetro horizontal delimita la superficie libre. Solo el arco semicircular forma parte del perímetro mojado. Respecto de la sección llena se reducen a la mitad el área y el perímetro, y el cociente se conserva.');
  s(2,semic('Con portata assegnata trovare la velocità media.|Find the mean velocity at the given discharge.|Con el caudal dado hallar la velocidad media.'),
    [dia,['Q:m^3/s',r.map(x=>x/2)]],vo,(d,q)=>8*q/(Math.PI*d*d),null,T`\frac{8\cdot @2}{\pi\cdot @1^2}`);
  schema(ret);
  s(2,'Per un canale rettangolare di area bagnata fissata, quale larghezza di fondo minimizza il contorno bagnato?|For a rectangular channel of fixed flow area, what bed width minimises the wetted perimeter?|Para un canal rectangular de área mojada fija, ¿qué anchura de solera minimiza el perímetro mojado?',
    [A],'b_*:m',a=>Math.sqrt(2*a),T`C(b)=b+\frac{2A}{b},\qquad C'(b)=1-\frac{2A}{b^2}=0`,T`\sqrt{2\cdot @1}`,
    'Si elimina il tirante usando l’area assegnata. La derivata seconda è positiva per ogni larghezza positiva. Nella sezione ottima la larghezza è doppia del tirante.|Eliminate the depth using the prescribed area. The second derivative is positive for every positive width. The optimum width is twice the depth.|Se elimina el calado mediante el área dada. La derivada segunda es positiva para toda anchura positiva. En la sección óptima la anchura es el doble del calado.');
  schema(trap);
  s(3,T`Un canale trapezio simmetrico ha area fissata e scarpa orizzontale su verticale $m$. Nella sezione di contorno minimo il tirante è $h$. Trovare la larghezza di fondo.|A symmetric trapezoidal channel has fixed area and horizontal-to-vertical side slope $m$. The minimum-perimeter section has depth $h$. Find the bed width.|Un canal trapecial simétrico tiene área fija y talud horizontal por vertical $m$. El calado de la sección de perímetro mínimo es $h$. Hallar la anchura de solera.`,
    [m,h],'b_*:m',(m,h)=>2*h*(Math.sqrt(1+m*m)-m),null,T`2\cdot @2\left(\sqrt{1+@1^2}-@1\right)`);

  parte('uniforme','Velocità e portata in moto uniforme|Uniform flow velocity and discharge|Velocidad y caudal en régimen uniforme',['moto-uniforme','cadente-uguale-pendenza','chezy-strickler']);
  const un=cont(T`Acqua in moto uniforme turbolento in un canale prismatico di pendenza $i$. Si usano le formule di resistenza per parete scabra e la cadente coincide con la pendenza del fondo.|Water flows steadily and uniformly in a prismatic channel of slope $i$. Assume fully rough turbulent flow with energy slope equal to bed slope.|Agua en régimen uniforme turbulento en un canal prismático de pendiente $i$. Se usan leyes de resistencia en régimen rugoso y la pendiente de energía coincide con la del fondo.`,longitudinale);
  s(1,un(T`Dato il coefficiente di Chézy $\chi$, trovare la velocità media.|Given the Chézy coefficient $\chi$, find the mean velocity.|Dado el coeficiente de Chézy $\chi$, hallar la velocidad media.`),
    [[T`\chi:m^{1/2}/s`,w.map(x=>x+25)],R,i],vo,(x,r,i)=>x*Math.sqrt(r*i),T`J=i,\quad v=\chi\sqrt{RJ}`,T`@1\sqrt{@2\cdot @3}`,
    'Il tirante costante mantiene parallele la linea dei carichi e il fondo. La radice della pendenza implica che a parità di sezione una pendenza quadrupla raddoppia la velocità.|Constant depth keeps the energy grade line parallel to the bed. The square root of the slope means quadrupling the slope doubles the speed for an unchanged section.|El calado constante mantiene la línea de energía paralela al fondo. La raíz de la pendiente implica que, a igual sección, cuadruplicarla duplica la velocidad.');
  s(2,un(T`Ricavare il coefficiente di Chézy dal coefficiente di Strickler $k_s$.|Obtain the Chézy coefficient from the Strickler coefficient $k_s$.|Obtener el coeficiente de Chézy a partir del de Strickler $k_s$.`),
    [R,k],T`\chi:m^{1/2}/s`,(r,k)=>k*r**(1/6),null,T`@2\sqrt[6]{@1}`);
  s(2,un('Trovare la portata con Gauckler–Strickler.|Find discharge using Gauckler–Strickler.|Hallar el caudal mediante Gauckler–Strickler.'),
    [A,R,k,i],out,(a,r,k,i)=>a*k*r**(2/3)*Math.sqrt(i),T`v=k_sR^{\frac23}\sqrt i,\quad Q=Av`,T`@1\cdot @3\cdot @2^{\frac23}\sqrt{@4}`,
    'L’area trasforma la velocità media in portata. Dividendo il risultato per la sezione si ritrova la velocità di Chézy con il coefficiente ricavato da Strickler.|The flow area converts mean velocity to discharge. Dividing by the area recovers the Chézy velocity with the coefficient obtained from Strickler.|El área convierte la velocidad media en caudal. Al dividir el resultado por el área se recupera la velocidad de Chézy con el coeficiente deducido de Strickler.');
  s(3,un('Ricavare la pendenza dal rilievo di portata e geometria usando Gauckler–Strickler.|Infer the slope from the measured discharge and geometry using Gauckler–Strickler.|Deducir la pendiente a partir del caudal y la geometría medidos mediante Gauckler–Strickler.'),
    [Q,['A:m^2',u],R,k],'i',(q,a,r,k)=>(q/(a*k*r**(2/3)))**2,null,T`\left(\frac{@1}{@2\cdot @4\cdot @3^{\frac23}}\right)^2`);


  parte('scala','Scala delle portate e tirante uniforme|Rating curve and normal depth|Curva de gasto y calado normal',['scala-delle-portate','altezza-di-moto-uniforme','chezy-strickler']);
  const ampio=cont(T`In un canale rettangolare molto largo in moto uniforme, assumere $R\simeq h_0$ e la legge di Gauckler–Strickler. La portata per unità di larghezza è $q$.|For uniform flow in a very wide rectangular channel take $R\simeq h_0$ and use the Gauckler–Strickler law. Let $q$ be the discharge per unit width.|En un canal rectangular muy ancho con flujo uniforme tomar $R\simeq h_0$ y aplicar la ley de Gauckler–Strickler. El caudal por unidad de anchura es $q$.`,
    {...longitudinale,frecce:'2.8,1.2,5.1,1.0275,q'});
  const h0=['h_0:m',z],q=['q:m^2/s',r];
  s(1,ampio('Dalla velocità media e dal tirante calcolare la portata unitaria.|Use the mean velocity and depth to find the unit discharge.|A partir de la velocidad media y del calado hallar el caudal unitario.'),
    [vel,h0],'q:m^2/s',(v,h)=>v*h,T`Q=bh_0v,\qquad q=\frac Qb`,T`@1\cdot @2`,
    'In una striscia di larghezza unitaria si moltiplica la velocità per il tirante. La divisione per la larghezza toglie una potenza di lunghezza dalle unità della portata.|For a strip of unit width multiply velocity by depth. Dividing by width removes one power of length from the discharge units.|En una franja de anchura unidad se multiplica la velocidad por el calado. Dividir por la anchura elimina una potencia de longitud de las unidades del caudal.');
  s(2,ampio(T`Valutare $q$ dal tirante e dai parametri del canale.|Evaluate $q$ from depth and channel parameters.|Evaluar $q$ a partir del calado y los parámetros del canal.`),
    [h0,k,i],'q:m^2/s',(h,k,i)=>k*h**(5/3)*Math.sqrt(i),null,T`@2\cdot @1^{\frac53}\sqrt{@3}`);
  s(2,ampio('Determinare il tirante di moto uniforme.|Find the normal depth.|Determinar el calado normal.'),
    [q,k,i],'h_0:m',(q,k,i)=>(q/(k*Math.sqrt(i)))**.6,T`q=k_s h_0^{\frac53}\sqrt i,\qquad h_0^{\frac53}=\frac{q}{k_s\sqrt i}`,T`\left(\frac{@1}{@2\sqrt{@3}}\right)^{\frac35}`,
    'Si isola la potenza del tirante e si eleva il secondo membro all’esponente reciproco. A portata assegnata un aumento della scabrezza riduce il coefficiente di Strickler e alza il tirante.|Isolate the depth power and raise the right-hand side to the reciprocal exponent. At fixed discharge greater roughness reduces the Strickler coefficient and increases depth.|Se aísla la potencia del calado y se eleva el segundo miembro al exponente recíproco. A caudal fijo, al aumentar la rugosidad se reduce el coeficiente de Strickler y aumenta el calado.');
  schema(ret);
  s(3,T`Canale rettangolare di larghezza finita $b$ e pendenza $i$. Dalla legge di Gauckler–Strickler, senza trascurare le sponde, trovare il valore della scala di portata alla profondità $h$.|A rectangular channel has finite width $b$ and slope $i$. Use Gauckler–Strickler including the side walls to evaluate its rating curve at depth $h$.|Canal rectangular de anchura finita $b$ y pendiente $i$. Con Gauckler–Strickler, incluyendo los laterales, hallar el valor de la curva de gasto a la profundidad $h$.`,
    [b,h,k,i],out,(b,h,k,i)=>b*h*k*(b*h/(b+2*h))**(2/3)*Math.sqrt(i),null,T`@1\cdot @2\cdot @3\left(\frac{@1\cdot @2}{@1+2\cdot @2}\right)^{\frac23}\sqrt{@4}`);

  parte('energia','Energia rispetto al fondo e altezze alternate|Specific energy and alternate depths|Energía específica y calados alternos',['energia-specifica','altezze-alternate','portata-a-energia-costante']);
  const corrente=cont(T`In un canale rettangolare, con pressioni idrostatiche e coefficiente cinetico unitario, si misura l’energia specifica $E$ dal fondo.|In a rectangular channel with hydrostatic pressure and unit kinetic energy coefficient, measure specific energy $E$ from the bed.|En un canal rectangular con presión hidrostática y coeficiente cinético unitario se mide la energía específica $E$ desde la solera.`,
    {acqua:'0,0 6,0 6,1.8 0,1.8',solidi:'0,-0.4 6,-0.4 6,0 0,0',pelo:'0,6,1.8',energia:'0,2.7 6,2.7',quote:'0 0,0 1.8,h,-0.75;6 0,6 2.7,E,0.68',frecce:'2,0.9,4,0.9,v',riferimento:0});
  const E=['E:m',u],h1=['h_1:m',z],h2=['h_2:m',v];
  s(1,corrente(grav('Calcolare l’energia specifica da profondità e velocità media.|Find specific energy from depth and mean velocity.|Calcular la energía específica a partir del calado y la velocidad media.')),
    [h,vel],'E:m',(h,v)=>h+v*v/(2*g),T`H=z+h+\frac{v^2}{2g},\quad E=H-z`,T`\left(@1+\frac{@2^2}{2\cdot9{,}81}\right)`,
    'Si sottrae la quota del fondo dal carico totale. La differenza tra energia specifica e tirante è positiva e si annulla quando l’acqua è ferma.|Subtract bed elevation from total head. The difference between specific energy and depth is positive in flow and vanishes at rest.|Se resta la cota de la solera de la carga total. La diferencia entre energía específica y calado es positiva en movimiento y se anula en reposo.');
  s(2,corrente(grav('Determinare la portata per unità di larghezza dal tirante e dall’energia.|Find the discharge per unit width from depth and energy.|Determinar el caudal por unidad de anchura a partir del calado y de la energía.')),
    [E,h],'q:m^2/s',(e,h)=>h*Math.sqrt(2*g*(e-h)),null,T`@2\sqrt{2\cdot9{,}81(@1-@2)}`);
  s(2,corrente(grav(T`Due tiranti distinti $h_1,h_2$ hanno la stessa energia alla stessa portata. Calcolare la portata unitaria positiva.|Two distinct depths $h_1,h_2$ have equal energy at the same discharge. Find the positive unit discharge.|Dos calados distintos $h_1,h_2$ tienen igual energía para el mismo caudal. Calcular el caudal unitario positivo.`)),
    [h1,h2],'q:m^2/s',(a,b)=>a*b*Math.sqrt(2*g/(a+b)),T`h_1+\frac{q^2}{2gh_1^2}=h_2+\frac{q^2}{2gh_2^2}`,T`@1\cdot @2\sqrt{\frac{2\cdot9{,}81}{@1+@2}}`,
    'Si raccoglie la differenza dei tiranti e la si semplifica perché è diversa da zero. Scambiando le due profondità il valore della portata rimane invariato.|Factor out the depth difference and cancel it since it is nonzero. Interchanging the depths leaves discharge unchanged.|Se extrae y se simplifica la diferencia de calados porque es distinta de cero. Al intercambiar las dos profundidades se conserva el caudal.');
  s(3,corrente(grav(T`Noti la portata unitaria $q$ e il tirante $h_1$, calcolare l’altro tirante positivo di pari energia.|Given unit discharge $q$ and depth $h_1$, find the other positive depth at the same energy.|Dados el caudal unitario $q$ y el calado $h_1$, calcular el otro calado positivo de igual energía.`)),
    [q,h1],'h_2:m',(q,a)=>q*(q+Math.sqrt(q*q+8*g*a**3))/(4*g*a*a),null,T`\frac{@1\left(@1+\sqrt{@1^2+8\cdot9{,}81\cdot @2^3}\right)}{4\cdot9{,}81\cdot @2^2}`);

  parte('critica','Tirante critico e pendenza critica|Critical depth and critical slope|Calado crítico y pendiente crítica',['stato-critico','altezza-critica-rettangolare','pendenza-critica']);
  const critica=cont(T`In una sezione rettangolare si cerca il minimo dell’energia specifica a portata costante. Le pressioni sono idrostatiche e il coefficiente cinetico è unitario.|Find the minimum specific energy at fixed discharge in a rectangular section. Pressure is hydrostatic and the kinetic energy coefficient is one.|Se busca la energía específica mínima a caudal constante en una sección rectangular. Las presiones son hidrostáticas y el coeficiente cinético es uno.`,
    {...ret,quote:'0 0,6 0,b,1;6 0,6 2.4,h_c,1.05'});
  const hc=['h_c:m',r];
  s(1,critica('Dato il tirante critico, trovare l’energia minima.|Given critical depth, find the minimum energy.|Dado el calado crítico, hallar la energía mínima.'),
    [hc],T`E_{\min}:m`,h=>1.5*h,T`v_c^2=gh_c,\qquad E_{\min}=h_c+\frac{v_c^2}{2g}`,T`\frac{3\cdot @1}{2}`,
    'In condizioni critiche l’altezza cinetica è metà del tirante. Il rapporto fra tirante ed energia è quindi due terzi in ogni sezione rettangolare.|At critical flow the velocity head is half the depth. The depth to energy ratio is therefore two thirds for every rectangular section.|En régimen crítico la carga cinética es la mitad del calado. La razón entre calado y energía es por tanto dos tercios en cualquier sección rectangular.');
  s(2,critica(grav('Ricavare il tirante critico da portata e larghezza.|Obtain critical depth from discharge and width.|Obtener el calado crítico a partir del caudal y la anchura.')),
    [Q,b],'h_c:m',(q,b)=>Math.cbrt(q*q/(g*b*b)),T`\frac{dE}{dh}=1-\frac{Q^2}{gb^2h^3},\quad \frac{dE}{dh}(h_c)=0`,T`\sqrt[3]{\frac{@1^2}{9{,}81\cdot @2^2}}`,
    'Si annulla la derivata a portata costante. La derivata seconda è positiva e identifica il minimo. A portata doppia e larghezza doppia il tirante critico rimane uguale.|Set the derivative at constant discharge to zero. A positive second derivative identifies a minimum. Doubling discharge and width together keeps critical depth unchanged.|Se anula la derivada a caudal constante. La derivada segunda es positiva e identifica un mínimo. Si se duplican a la vez el caudal y la anchura, se conserva el calado crítico.');
  s(2,critica(grav(T`Con energia disponibile $E$ assegnata, trovare la massima portata unitaria.|For a given available energy $E$, find the maximum discharge per unit width.|Con energía disponible $E$ dada, hallar el máximo caudal por unidad de anchura.`)),
    [E],T`q_{\max}:m^2/s`,e=>Math.sqrt(8*g*e**3/27),null,T`\sqrt{\frac{8\cdot9{,}81\cdot @1^3}{27}}`);
  s(3,critica(grav(T`Con $R_c$ raggio idraulico allo stato critico, trovare la pendenza critica mediante Gauckler–Strickler.|Given the critical hydraulic radius $R_c$, find the critical slope using Gauckler–Strickler.|Con $R_c$ radio hidráulico en régimen crítico, calcular la pendiente crítica con Gauckler–Strickler.`)),
    [hc,['R_c:m',z.map(x=>x/2.5)],k],'i_c',(h,r,k)=>g*h/(k*k*r**(4/3)),null,T`\frac{9{,}81\cdot @1}{@3^2\cdot @2^{\frac43}}`);


  parte('froude','Celerità delle onde e numero di Froude|Wave celerity and Froude number|Celeridad de las ondas y número de Froude',['numero-di-froude','correnti-lente-e-veloci','celerita-delle-perturbazioni','significato-di-froude']);
  const onda=cont(T`In un canale prismatico si propagano piccole onde lunghe. Sia $h_m$ l’area bagnata divisa per la larghezza superficiale. L’asse positivo segue la corrente.|Small long waves travel in a prismatic channel. Let $h_m$ denote flow area divided by top width. The positive axis points downstream.|En un canal prismático se propagan pequeñas ondas largas. Sea $h_m$ el área mojada dividida por la anchura superficial. El eje positivo apunta aguas abajo.`,
    {acqua:'0,0 8,0 8,1.8 4.65,1.8 4,2 3.35,1.8 0,1.8',solidi:'0,-0.4 8,-0.4 8,0 0,0',tratteggi:'0,1.8 8,1.8',frecce:'2.9,0.82,5.1,0.82,v;0,2.7,2.1,2.7,x',riferimento:0});
  const hm=['h_m:m',z];
  s(1,onda(grav('Trovare la celerità rispetto all’acqua.|Find wave celerity relative to the water.|Hallar la celeridad respecto del agua.')),
    [hm],'c:m/s',h=>Math.sqrt(g*h),T`c^2=g\frac AB,\qquad h_m=\frac AB`,T`\sqrt{9{,}81\cdot @1}`,
    'La superficie libera determina l’area aggiunta da un piccolo innalzamento. Nel rettangolo l’altezza media coincide con il tirante. Quadruplicare questa altezza raddoppia la celerità.|The top width sets the area added by a small rise. In a rectangle hydraulic depth equals flow depth. Quadrupling this depth doubles the wave celerity.|La anchura superficial determina el área añadida por una pequeña elevación. En el rectángulo la profundidad media coincide con el calado. Al cuadruplicarla se duplica la celeridad.');
  s(2,onda(grav('Calcolare il numero di Froude con la velocità media assegnata.|Find the Froude number for the given mean velocity.|Calcular el número de Froude con la velocidad media dada.')),
    [hm,['v:m/s',v]],'Fr',(h,v)=>v/Math.sqrt(g*h),null,T`\frac{@2}{\sqrt{9{,}81\cdot @1}}`);
  s(2,onda(grav('Trovare la velocità con segno rispetto alle sponde del fronte che viaggia verso monte rispetto all’acqua.|Find the signed velocity relative to the banks of the front moving upstream relative to the water.|Hallar la velocidad con signo respecto de las orillas del frente que viaja aguas arriba respecto del agua.')),
    [['v:m/s',u],hm],'v_-:m/s',(v,h)=>v-Math.sqrt(g*h),T`v_-=v-c,\quad c=\sqrt{gh_m}`,T`\left(@1-\sqrt{9{,}81\cdot @2}\right)`,
    'Si sommano la velocità della corrente e quella dell’onda diretta controcorrente. Qui il fronte si sposta verso valle anche se risale la corrente rispetto all’acqua. Nello stato critico il fronte rimane fermo.|Add the current velocity to the upstream wave velocity. Here the front moves downstream relative to the banks even though it travels upstream relative to the water. At critical flow the front is stationary.|Se suman la velocidad de la corriente y la de la onda que va contracorriente. Aquí el frente avanza aguas abajo respecto de las orillas aunque se desplace aguas arriba respecto del agua. En régimen crítico el frente queda inmóvil.');
  s(3,onda(grav(T`Le velocità con segno misurate dalle sponde per i due fronti sono $v_+,v_-$. Ricavare $h_m$.|The two fronts have signed velocities $v_+,v_-$ measured from the banks. Find $h_m$.|Las velocidades con signo de los dos frentes medidas desde las orillas son $v_+,v_-$. Obtener $h_m$.`)),
    [['v_+:m/s',w.map(x=>x/2)],['v_-:m/s',c('-1 2 -2 1 -3 0.4 -0.5')]],'h_m:m',(a,b)=>(a-b)**2/(4*g),null,T`\frac{(@1-@2)^2}{4\cdot9{,}81}`);
}
