import {problemi} from '../../problemi-fisica.mjs';
export default function(banca){
  const {parte,schema}=banca,{serie:s,col:c}=problemi(banca),T=String.raw;
  const l=c('6 8 5 9 10 7 4'),a=c('2 3 2 5 6 4 2'),b=l.map((v,i)=>v-a[i]);
  const d=c('1 2 1.5 2.5 3 1 1.5'),p=c('12 16 15 18 20 14 8'),q=c('4 5 7 2 3 6 8');
  const L=['L:m',l],A=['a:m',a],B=['b:m',b],D=['d:m',d],P=['P:kN',p],Q=['q:kN/m',q];
  const X=[T`\xi:m`,a],u=c('15 25 40 30 55 75 60',.01),v=c('40 20 60 75 45 50 25',.01);
  const izquierda=[T`\xi:m`,a.map(z=>z-1)],derecha=[T`\xi:m`,a.map(z=>z+1)];
  const MA=T`\eta_M:m`,TA=T`\eta_T`,VA=T`\eta_{V_A}`,VB=T`\eta_{V_B}`;
  const mom=T`M_S:kN\,m`;
  const barra={nodi:'A,0,0;B,6,0',aste:'A-B',vincoli:'A,cerniera;B,carrello',quote:'A,B,L,1.15'};
  const base={nodi:'A,0,0;S,2.4,0;B,6,0',aste:'A-S;S-B',vincoli:barra.vincoli,quote:'A,S,a,1.1;S,B,b,1.1'};
  const car=(x,lab='1')=>x+' 0,0,-1.45,'+lab;
  const sez=(x)=>({...base,forze:car(x),quote:'A,S,a,1.15;S,B,b,1.15;A,'+x+' 0,ξ,1.9'});
  const camp=(t)=>t.split('|').map((x,i)=>[
    T`Trave $AB$ semplicemente appoggiata di luce $L$. Il carico verticale unitario scende in $\xi$, misurata da $A$. `,
    T`Simply supported beam $AB$ of span $L$. A unit load acts downwards at $\xi$, measured from $A$. `,
    T`Viga $AB$ simplemente apoyada de luz $L$. Una carga unitaria actúa hacia abajo en $\xi$, medida desde $A$. `][i]+x);
  const taglio=t=>camp(t).map((x,i)=>x+[
    ' Il taglio positivo agisce verso il basso sulla parte sinistra.',
    ' Positive shear acts downwards on the left segment.',
    ' El cortante positivo actúa hacia abajo sobre el tramo izquierdo.'][i]);
  const quote=(x)=>({...barra,forze:car(x),quote:'A,B,L,2;A,'+x+' 0,ξ,1.1'});

  parte('reazioni','Ordinata di una reazione verticale|Ordinate of a vertical reaction|Ordenada de una reacción vertical',['carico-unitario-viaggiante','linea-di-influenza','linee-lineari-a-tratti']);
  schema(quote(2.5));
  s(1,camp(T`Trovare l’ordinata della reazione destra, positiva verso l’alto.|Find the influence ordinate for the right reaction, positive upwards.|Hallar la ordenada de influencia de la reacción derecha, positiva hacia arriba.`),
    [L,X],VB,(l,x)=>x/l,T`\sum M_A=0,\quad\eta_{V_B}L-1\cdot\xi=0`,T`\frac{@2}{@1}`,
    'Si prendono i momenti rispetto all’appoggio sinistro. La reazione destra cresce linearmente con la distanza del carico dal polo. Agli estremi vale rispettivamente zero e uno.|Take moments about the left support. The right reaction grows linearly with the load distance from the pivot. It equals zero at the left end and one at the right.|Se toman momentos respecto del apoyo izquierdo. La reacción derecha crece linealmente con la distancia de la carga al polo. En los extremos vale cero y uno respectivamente.');
  schema(quote(4.5));
  s(1,camp('Calcolare l’ordinata della reazione sinistra, positiva verso l’alto.|Find the influence ordinate for the left reaction, positive upwards.|Calcular la ordenada de influencia de la reacción izquierda, positiva hacia arriba.'),
    [[T`\xi:m`,l.map(z=>z-1)],L],VA,(x,l)=>1-x/l);
  schema({...barra,diagramma:'0,0,6,0,1-s/6',numeri:0});
  s(2,camp(T`Nota l’ordinata di influenza della reazione sinistra, ricostruire la posizione del carico.|Use the given influence ordinate of the left reaction to find the load position.|A partir de la ordenada de influencia de la reacción izquierda, reconstruir la posición de la carga.`),
    [L,[VA,u]],T`\xi:m`,(l,h)=>l*(1-h),T`\eta_{V_A}=1-\frac{\xi}{L},\quad\frac{\xi}{L}=1-\eta_{V_A}`,T`@1\cdot(1-@2)`,
    'La reazione sinistra diminuisce da uno a zero. Il complemento a uno della sua ordinata è la frazione di luce percorsa dal carico a partire da sinistra.|The left reaction falls from one to zero. Subtract its ordinate from one to obtain the fraction of span covered from the left.|La reacción izquierda disminuye de uno a cero. Su ordenada restada de la unidad da la fracción de luz recorrida desde la izquierda.');
  schema(quote(4));
  s(3,camp(T`La reazione destra è $k$ volte quella sinistra. Determinare la posizione del carico.|The right reaction is $k$ times the left reaction. Determine the load position.|La reacción derecha es $k$ veces la izquierda. Determinar la posición de la carga.`),
    [['k',q],L],T`\xi:m`,(k,l)=>l*k/(k+1));

  parte('momento','Linea del momento flettente|Bending moment influence line|Línea de influencia del momento flector',['linee-trave-appoggiata','costruzione-grafica']);
  schema(sez(0.8));
  s(1,camp(T`Il carico è a sinistra di $S$ con $AS=a$. Calcolare l’ordinata del momento in $S$, positivo se tende le fibre inferiori.|The load lies to the left of $S$ with $AS=a$. Find the moment ordinate at $S$, positive for tension in the bottom fibres.|La carga está a la izquierda de $S$ con $AS=a$. Calcular la ordenada del momento en $S$, positivo si tracciona las fibras inferiores.`),
    [L,A,izquierda],MA,(l,a,x)=>x*(l-a)/l,T`\eta_{V_B}=\frac{\xi}{L},\qquad\eta_M=\eta_{V_B}(L-a)`,T`\frac{@3\cdot(@1-@2)}{@1}`,
    'Si isola il tronco destro, libero dal carico mobile. La reazione destra ha braccio pari alla distanza della sezione dall’appoggio. L’ordinata ottenuta ha dimensioni di lunghezza.|Isolate the right segment, which carries no moving load. The right reaction has a lever arm equal to the distance from the section to the support. The ordinate has units of length.|Se aísla el tramo derecho, libre de la carga móvil. El brazo de la reacción derecha es la distancia de la sección al apoyo. La ordenada tiene dimensiones de longitud.');
  schema(sez(4.8));
  s(2,camp(T`Il carico è a destra della sezione $S$ di ascissa $a$. Calcolare l’ordinata del momento in $S$, positivo se tende le fibre inferiori.|The load is to the right of section $S$ at coordinate $a$. Find the moment ordinate at $S$, positive for tension in the bottom fibres.|La carga queda a la derecha de la sección $S$ de abscisa $a$. Calcular la ordenada del momento en $S$, positivo si tracciona las fibras inferiores.`),
    [L,A,derecha],MA,(l,a,x)=>a*(1-x/l));
  const triangolo={...base,diagramma:'0,0,2.4,0,0.6*s;2.4,0,6,0,1.44-0.4*s',numeri:0};
  schema(triangolo);
  s(2,T`Nella trave semplicemente appoggiata la sezione $S$ dista $a$ da sinistra e $b$ da destra. Trovare il massimo dell’ordinata del momento in $S$ per carico unitario verticale verso il basso.|On a simply supported beam section $S$ lies at distances $a$ from the left and $b$ from the right. Find the maximum moment ordinate at $S$ for a downward unit load.|En una viga simplemente apoyada la sección $S$ dista $a$ del extremo izquierdo y $b$ del derecho. Hallar el máximo de la ordenada del momento en $S$ para una carga unitaria vertical hacia abajo.`,
    [A,B],T`\eta_{M,\max}:m`,(a,b)=>a*b/(a+b),T`\xi=a,\quad\eta_{V_A}(a)=\frac{b}{a+b},\quad\eta_{M,\max}=a\,\eta_{V_A}(a)`,T`\frac{@1\cdot @2}{@1+@2}`,
    'Il ramo crescente e quello decrescente si incontrano con il carico sulla sezione. Si moltiplica la reazione sinistra per la distanza della sezione dal primo appoggio.|The rising and falling branches meet when the load is at the section. Multiply the left reaction by the distance to the section from the first support.|La rama creciente y la decreciente se unen cuando la carga está sobre la sección. Se multiplica la reacción izquierda por la distancia desde el primer apoyo hasta la sección.');
  schema(triangolo);
  s(3,T`La linea del momento in una sezione interna di una trave semplicemente appoggiata ha altezza massima $h$. Individuare la possibile ascissa della sezione nella metà sinistra della luce $L$.|The moment influence line for an interior section of a simply supported beam has peak height $h$. Find the possible section coordinate in the left half of span $L$.|La línea del momento de una sección interior de una viga simplemente apoyada tiene altura máxima $h$. Hallar la posible abscisa de la sección en la mitad izquierda de la luz $L$.`,
    [['h:m',l.map((t,i)=>t*u[i]*(1-u[i]))],L],'a:m',(h,l)=>(l-Math.sqrt(l*l-4*l*h))/2);

  parte('taglio','Rami e salto del taglio|Shear branches and jump|Ramas y salto del cortante',['linee-trave-appoggiata','costruzione-grafica','linee-lineari-a-tratti']);
  const salto={...base,diagramma:'0,0,2.4,0,-s/6;2.4,0,6,0,0.6-s/6',numeri:0,segni:1,quote:'A,S,a,2;S,B,b,2'};
  schema(sez(0.8));
  s(1,taglio(T`Il carico è a sinistra di $S$. Trovare l’ordinata di influenza del taglio in $S$.|The load is to the left of $S$. Find the shear influence ordinate at $S$.|La carga está a la izquierda de $S$. Hallar la ordenada de influencia del cortante en $S$.`),
    [izquierda,L],TA,(x,l)=>-x/l,T`\eta_{V_A}=1-\frac{\xi}{L},\quad \eta_T=\eta_{V_A}-1`,T`-\frac{@1}{@2}`,
    'Sul tronco sinistro si contano la reazione verso l’alto e il carico unitario verso il basso. La loro differenza è negativa e si annulla quando il carico raggiunge il primo appoggio.|The left segment carries the upward reaction and the downward unit load. Their difference is negative and vanishes when the load reaches the first support.|En el tramo izquierdo actúan la reacción hacia arriba y la carga unitaria hacia abajo. Su diferencia es negativa y se anula cuando la carga llega al primer apoyo.');
  schema(sez(4.8));
  s(2,taglio(T`Il carico è a destra di $S$. Calcolare l’ordinata del taglio in $S$.|The load is to the right of $S$. Find the shear ordinate at $S$.|La carga está a la derecha de $S$. Calcular la ordenada del cortante en $S$.`),
    [L,[T`\xi:m`,l.map(t=>t-.5)]],TA,(l,x)=>(l-x)/l);
  schema(salto);
  s(2,taglio(T`Calcolare il limite destro dell’ordinata del taglio quando il carico si avvicina alla sezione di ascissa $a$.|Find the right-hand limit of the shear ordinate as the load approaches the section at coordinate $a$.|Calcular el límite por la derecha de la ordenada del cortante cuando la carga se acerca a la sección de abscisa $a$.`),
    [A,L],T`\eta_T(a^+)`,(a,l)=>1-a/l,T`\eta_T(a^-)=-\frac aL,\qquad \eta_T(a^+)-\eta_T(a^-)=1`,T`\left(1-\frac{@1}{@2}\right)`,
    'Quando il carico oltrepassa la sezione, sul tronco sinistro scompare la forza unitaria verso il basso. La reazione è continua. L’ordinata aumenta di una unità.|As the load crosses the section the unit downward force leaves the left segment. The reaction is continuous. The ordinate increases by one.|Cuando la carga pasa la sección, la fuerza unitaria descendente sale del tramo izquierdo. La reacción es continua. La ordenada aumenta una unidad.');
  schema(salto);
  s(3,taglio(T`Per una sezione di ascissa $a$ determinare la somma delle aree geometriche dei due lobi della linea del taglio, entrambe prese positive.|For a section at coordinate $a$ find the sum of the unsigned areas of both lobes of the shear influence line.|Para una sección de abscisa $a$ calcular la suma de las áreas geométricas de los dos lóbulos de la línea del cortante, ambas positivas.`),
    [L,['a:m',b]],'A:m',(l,a)=>(a*a+(l-a)**2)/(2*l));


  parte('sbalzi','Sbalzi e mensole|Overhangs and cantilevers|Voladizos y ménsulas',['travi-con-sbalzi','sezione-sullo-sbalzo']);
  const sb={nodi:'A,0,0;B,5,0;C,7,0',aste:'A-B;B-C',vincoli:barra.vincoli,quote:'A,B,L,1.2;B,C,d,1.2',forze:car(7)};
  const aggetto=t=>t.split('|').map((x,i)=>[
    T`La trave è appoggiata in $A,B$ con luce $L$ e sbalzo destro $BC=d$. Il carico unitario è diretto verso il basso in $C$. `,
    T`The beam is supported at $A,B$ with span $L$ and a right overhang $BC=d$. A unit load acts downwards at $C$. `,
    T`La viga se apoya en $A,B$ con luz $L$ y voladizo derecho $BC=d$. La carga unitaria actúa hacia abajo en $C$. `][i]+x);
  schema(sb);
  s(1,aggetto('Calcolare l’ordinata della reazione sinistra, positiva verso l’alto.|Find the influence ordinate for the left reaction, positive upwards.|Calcular la ordenada de la reacción izquierda, positiva hacia arriba.'),
    [L,D],VA,(l,d)=>-d/l,T`\sum M_B=0,\qquad -\eta_{V_A}L-d=0`,T`-\frac{@2}{@1}`,
    'Rispetto al secondo appoggio il carico in punta produce un momento orario. La reazione sinistra deve agire verso il basso per bilanciarlo. Il vincolo è bilaterale.|About the second support the tip load produces a clockwise moment. The left reaction must act downwards to balance it. The support is bilateral.|La carga del extremo produce un momento horario respecto al segundo apoyo. La reacción izquierda debe actuar hacia abajo para equilibrarlo. El vínculo es bilateral.');
  schema(sb);
  s(2,aggetto('Trovare l’ordinata della reazione dell’appoggio di destra, positiva verso l’alto.|Find the influence ordinate for the right support reaction, positive upwards.|Hallar la ordenada de la reacción del apoyo derecho, positiva hacia arriba.'),
    [D,L],VB,(d,l)=>1+d/l);
  schema({nodi:'A,0,0;S,2,0;C,6,0',aste:'A-S;S-C',vincoli:'A,incastro,180',forze:car(5),quote:'A,S,a,1;A,5 0,ξ,1.7'});
  s(2,T`Una mensola incastrata in $A$ si estende verso destra. Un carico unitario verticale verso il basso è in $\xi>a$. Trovare l’ordinata del momento nella sezione di ascissa $a$, positiva se le fibre inferiori sono tese.|A cantilever fixed at $A$ extends to the right. A downward unit load acts at $\xi>a$. Find the moment ordinate at coordinate $a$, positive for tension in the bottom fibres.|Una ménsula empotrada en $A$ se prolonga a la derecha. Una carga unitaria hacia abajo actúa en $\xi>a$. Hallar la ordenada del momento en la sección de abscisa $a$, positiva si se traccionan las fibras inferiores.`,
    [A,[T`\xi:m`,l.map(z=>z-.5)]],MA,(a,x)=>a-x,T`\sum M_S=0,\qquad -\eta_M-1\cdot(\xi-a)=0`,T`\left(@1-@2\right)`,
    'Si isola il tratto libero a destra. Il carico genera un momento orario rispetto al taglio e tende le fibre superiori. La linea scende con pendenza meno uno oltre la sezione.|Isolate the free segment on the right. The load gives a clockwise moment about the cut and puts the top fibres in tension. Beyond the section the line has slope minus one.|Se aísla el tramo libre derecho. La carga produce un momento horario respecto al corte y tracciona las fibras superiores. A partir de la sección la línea tiene pendiente menos uno.');
  schema({...sb,nodi:'A,0,0;S,2,0;B,5,0;C,7,0',aste:'A-S;S-B;B-C',quote:'A,S,a,1;A,B,L,1.7;B,C,d,1.7'});
  s(3,aggetto(T`Determinare l’ordinata del momento in $S$ nella campata, con $AS=a$. Il momento è positivo se tende le fibre inferiori.|Find the moment ordinate at $S$ within the span, with $AS=a$. The moment is positive for tension in the bottom fibres.|Hallar la ordenada del momento en $S$ dentro del vano, con $AS=a$. El momento es positivo si tracciona las fibras inferiores.`),
    [D,A,L],MA,(d,a,l)=>-a*d/l);

  parte('cinematico','Normalizzazione del meccanismo di Müller-Breslau|Normalising the Müller-Breslau mechanism|Normalización del mecanismo de Müller-Breslau',['sconnessione-e-spostamento-coniugato','teorema-di-muller-breslau','forma-della-linea-di-influenza']);
  const mecc={...barra,vincoli:'A,cerniera',tratteggi:'0,0 6,1.6',frecce:'6,0,6,1.6,δv_B;2.4,0,2.4,0.64,δv'};
  const V=[T`\delta v:m`,a.map(z=>z*.001)],U=[T`\delta v_B:m`,l.map(z=>z*.001)];
  schema(mecc);
  s(1,T`Si sopprime il carrello destro $B$ di una trave appoggiata. Sono note le salite virtuali del punto del carico e di $B$. Trovare l’ordinata della reazione destra per carico unitario verso il basso.|Release the right roller $B$ of a simply supported beam. Given the virtual rises of the load point and of $B$, find the ordinate of the right reaction for a downward unit load.|Se suprime el apoyo móvil derecho $B$ de una viga apoyada. Dados los ascensos virtuales del punto de carga y de $B$, hallar la ordenada de la reacción derecha para carga unitaria hacia abajo.`,
    [V,U],VB,(d,u)=>d/u,T`\eta_{V_B}\delta v_B-1\cdot\delta v=0`,T`\frac{@1}{@2}`,
    'Si divide la salita locale per quella coniugata alla reazione. Il rapporto elimina la scala scelta per il disegno del meccanismo e resta adimensionale.|Divide the local rise by the displacement conjugate to the reaction. The ratio removes the drawing scale of the mechanism and is dimensionless.|Se divide el ascenso local por el desplazamiento conjugado de la reacción. El cociente elimina la escala del dibujo del mecanismo y es adimensional.');
  schema({...base,cerniere:'S',tratteggi:'0,0 2.4,1.4 6,0',frecce:'4.5,0,4.5,0.58,δv'});
  s(2,T`Si libera il momento in $S$ con una cerniera. Dalla salita del punto del carico e dalle rotazioni con segno dei tronchi sinistro e destro, positive antiorarie, ricavare l’ordinata di momento per carico unitario discendente.|Release the moment at $S$ by inserting a hinge. Use the rise of the load point and signed rotations of the left and right segments, positive counterclockwise, to find the moment ordinate for a downward unit load.|Se libera el momento en $S$ con una articulación. Con el ascenso del punto de carga y los giros con signo de los tramos izquierdo y derecho, positivos en sentido antihorario, hallar la ordenada del momento para carga unitaria descendente.`,
    [V,[T`\delta\varphi_s:rad`,q.map(z=>z*.001)],[T`\delta\varphi_d:rad`,d.map(z=>-z*.001)]],MA,(v,p,t)=>v/(p-t),T`\Delta\varphi=\delta\varphi_s-\delta\varphi_d,\quad\eta_M\Delta\varphi=\delta v`,T`\frac{@1}{@2-@3}`,
    'Il momento agisce con versi opposti sui due tronchi. Si usa la differenza algebrica delle rotazioni, che qui equivale alla somma dei moduli. Il rapporto ha dimensioni di lunghezza.|The moments act in opposite directions on the segments. Use the algebraic rotation difference, which here equals the sum of magnitudes. The ratio has units of length.|El momento actúa en sentidos opuestos sobre los dos tramos. Se utiliza la diferencia algebraica de giros, que aquí equivale a la suma de módulos. El cociente tiene dimensiones de longitud.');
  schema({...base,interni:'S,doppio-pendolo,0',tratteggi:'0,0 2.4,-0.8;2.4,1.2 6,0',quote:'A,S,a,1.6;S,B,b,1.6'});
  s(2,T`Liberato il taglio in $S$, i due tronchi hanno uguale rotazione. Dati gli spostamenti verticali con segno a sinistra e destra del taglio, positivi verso l’alto, calcolare l’ordinata limite di taglio per carico unitario discendente appena a sinistra.|After releasing shear at $S$, the segments rotate equally. Given signed vertical displacements on the left and right faces, positive upwards, find the limiting shear ordinate for a downward unit load just to the left.|Al liberar el cortante en $S$ los tramos giran por igual. Dados los desplazamientos verticales con signo a izquierda y derecha del corte, positivos hacia arriba, hallar la ordenada límite del cortante para carga unitaria descendente justo a la izquierda.`,
    [[T`\delta v_s:m`,a.map(t=>-t*.001)],[T`\delta v_d:m`,b.map(t=>t*.001)]],T`\eta_T(a^-)`,(s,d)=>s/(d-s));
  schema({...sb,vincoli:'B,carrello;A,carrello,180',tratteggi:'0,1.5 7,-0.6',forze:'',frecce:'0,0,0,1.5,δv_A;7,0,7,-0.6,δv_C'});
  s(3,T`Si libera la reazione verticale in $A$ di una trave con sbalzo destro $BC=d$. Il carrello in $B$ resta fisso in verticale. Dall’abbassamento in modulo della punta $C$ e dalla salita di $A$ ricavare la luce $AB$.|Release the vertical reaction at $A$ of a beam with right overhang $BC=d$. The roller at $B$ remains fixed vertically. From the magnitude of the drop at tip $C$ and the rise of $A$ find the span $AB$.|Se libera la reacción vertical en $A$ de una viga con voladizo derecho $BC=d$. El apoyo móvil en $B$ se mantiene fijo verticalmente. A partir del descenso en módulo de la punta $C$ y del ascenso de $A$ hallar la luz $AB$.`,
    [D,[T`|\delta v_C|:m`,d.map(z=>z*.002)],[T`\delta v_A:m`,l.map(z=>z*.002)]],'L:m',(d,c,a)=>d*a/c);

  parte('gerber','Trasferimento del carico nelle travi Gerber|Load transfer in Gerber beams|Transmisión de cargas en vigas Gerber',['linee-trave-gerber','linee-lineari-a-tratti']);
  const ger={nodi:'A,0,0;B,4,0;C,6,0;D,10,0',aste:'A-B;B-C;C-D',cerniere:'C',vincoli:'A,cerniera;B,carrello;D,carrello',quote:'A,B,L,1.3;B,C,d,1.3;C,D,h,1.3;C,7.5 0,x,2.2',forze:car(7.5)};
  const gerber=t=>t.split('|').map((x,i)=>[
    T`Trave Gerber con appoggi in $A,B,D$ e cerniera interna in $C$. Si ha $AB=L$, $BC=d$, $CD=h$. Un carico unitario discendente agisce su $CD$ a distanza $x$ da $C$. `,
    T`A Gerber beam is supported at $A,B,D$ with an internal hinge at $C$. The lengths are $AB=L$, $BC=d$, $CD=h$. A downward unit load acts on $CD$ at distance $x$ from $C$. `,
    T`Viga Gerber apoyada en $A,B,D$ con articulación interior en $C$. Las longitudes son $AB=L$, $BC=d$, $CD=h$. Una carga unitaria descendente actúa en $CD$ a distancia $x$ de $C$. `][i]+x);
  const H=['h:m',c('4 5 6 8 4 6 5')],Z=['x:m',c('1 3 2 6 2 3 1')];
  schema(ger);
  s(1,gerber('Trovare l’ordinata della reazione verso l’alto in $D$.|Find the ordinate for the upward reaction at $D$.|Calcular la ordenada de la reacción hacia arriba en $D$.'),
    [H,Z],T`\eta_{V_D}`,(h,x)=>x/h,T`\sum M_C^{(CD)}=0,\qquad\eta_{V_D}h=x`,T`\frac{@2}{@1}`,
    'La cerniera interna ha momento nullo. Si separa la campata portata e si prendono i momenti rispetto alla cerniera. La reazione cresce da zero a uno spostando il carico verso destra.|The internal hinge transmits no moment. Isolate the suspended span and take moments about the hinge. The reaction rises from zero to one as the load moves right.|La articulación interior no transmite momento. Se aísla el tramo suspendido y se toman momentos respecto a la articulación. La reacción crece de cero a uno al mover la carga hacia la derecha.');
  schema(ger);
  s(2,gerber('Calcolare il modulo della forza verticale che la campata portata trasmette alla trave portante in $C$ per unità di carico.|Find the magnitude of the vertical force per unit load transmitted by the suspended span to the supporting beam at $C$.|Hallar el módulo de la fuerza vertical por unidad de carga que transmite el tramo suspendido a la viga portante en $C$.'),
    [Z,H],T`\eta_C`,(x,h)=>1-x/h);
  schema(ger);
  s(2,gerber('Ricavare l’ordinata del momento in $B$, positivo se tende le fibre inferiori.|Find the moment ordinate at $B$, positive for tension in the bottom fibres.|Obtener la ordenada del momento en $B$, positivo si tracciona las fibras inferiores.'),
    [D,H,Z],T`\eta_{M_B}:m`,(d,h,x)=>-d*(1-x/h),T`\eta_C=1-\frac{x}{h},\qquad \eta_{M_B}=-d\,\eta_C`,T`-@1\left(1-\frac{@3}{@2}\right)`,
    'La reazione sinistra della trave portata si trasmette verso il basso alla punta dello sbalzo. Il braccio è la lunghezza dello sbalzo. Il momento sopra l’appoggio tende le fibre superiori.|The suspended span’s left reaction is transmitted downwards to the tip of the overhang. Its lever arm is the overhang length. The moment over the support puts the top fibres in tension.|La reacción izquierda del tramo suspendido se transmite hacia abajo al extremo del voladizo. Su brazo es la longitud del voladizo. El momento sobre el apoyo tracciona las fibras superiores.');
  schema(ger);
  s(3,gerber('Trovare l’ordinata della reazione in $B$, positiva verso l’alto.|Find the ordinate of the reaction at $B$, positive upwards.|Calcular la ordenada de la reacción en $B$, positiva hacia arriba.'),
    [L,D,H,Z],VB,(l,d,h,x)=>(1-x/h)*(l+d)/l);


  parte('sovrapposizione','Azioni di più carichi e aree con segno|Multiple loads and signed areas|Acción de varias cargas y áreas con signo',['valore-con-la-linea-di-influenza','linee-trave-appoggiata']);
  const due={...barra,forze:car(1.7,'P_1')+';'+car(4.5,'P_2'),quote:'A,1.7 0,x_1,1.1;A,4.5 0,x_2,2;A,B,L,2.8'};
  schema({...barra,forze:car(3,'P')});
  s(1,T`Un carico $P$ verso il basso agisce dove l’ordinata di influenza della reazione destra vale $\eta$. Calcolare la reazione verso l’alto.|A downward load $P$ acts where the right reaction influence ordinate is $\eta$. Find the upward reaction.|Una carga $P$ hacia abajo actúa donde la ordenada de influencia de la reacción derecha vale $\eta$. Calcular la reacción hacia arriba.`,
    [P,[T`\eta`,v]],'V_B:kN',(p,v)=>p*v);
  schema(due);
  s(2,T`Due carichi verticali discendenti $P_1,P_2$ agiscono sulle ascisse $x_1,x_2$ da sinistra in una campata semplicemente appoggiata. Ricavare la reazione destra con la linea di influenza.|Two downward loads $P_1,P_2$ act at coordinates $x_1,x_2$ from the left on a simply supported span. Find the right reaction using its influence line.|Dos cargas descendentes $P_1,P_2$ actúan en las abscisas $x_1,x_2$ desde la izquierda de un vano simplemente apoyado. Obtener la reacción derecha con su línea de influencia.`,
    [['P_1:kN',p],['P_2:kN',q],['x_1:m',a],['x_2:m',a.map(z=>z+1)],L],'V_B:kN',(p,q,a,b,l)=>(p*a+q*b)/l,T`V_B=P_1\eta_{V_B}(x_1)+P_2\eta_{V_B}(x_2),\quad\eta_{V_B}(x)=\frac xL`,T`\frac{@1\cdot @3+@2\cdot @4}{@5}`,
    'Ogni carico moltiplica l’ordinata letta nella propria posizione. La linearità consente di sommare le due reazioni. Lo stesso valore si trova prendendo i momenti rispetto all’appoggio sinistro.|Multiply each load by the ordinate at its own position. Linearity allows the reactions to be added. Taking moments about the left support gives the same answer.|Cada carga multiplica la ordenada de su posición. La linealidad permite sumar las dos reacciones. Tomar momentos respecto del apoyo izquierdo da el mismo resultado.');
  schema({...barra,carichi:'A,3.8 0,0.8,0.8,q',quote:'A,3.8 0,d,1.2;A,B,L,2'});
  s(2,T`Una campata semplicemente appoggiata di luce $L$ porta un carico uniforme $q$ discendente sui primi $d$ metri da sinistra. Integrare la linea di influenza per trovare la reazione destra.|A simply supported span of length $L$ carries a uniform downward load $q$ over the first $d$ metres from the left. Integrate the influence line to find the right reaction.|Una viga simplemente apoyada de luz $L$ lleva una carga uniforme descendente $q$ en los primeros $d$ metros desde la izquierda. Integrar la línea de influencia para hallar la reacción derecha.`,
    [Q,L,D],'V_B:kN',(q,l,d)=>q*d*d/(2*l),T`V_B=\int_0^d q\frac{\xi}{L}\,d\xi=\frac qL\left[\frac{\xi^2}{2}\right]_0^d`,T`\frac{@1\cdot{@3}^2}{2\cdot @2}`,
    'Si integra soltanto il tratto coperto dal carico. L’area sotto la linea è quella di un triangolo. Il risultato coincide con quello della forza equivalente applicata a metà del tratto carico.|Integrate only over the loaded interval. The area under the line is a triangle. This gives the same result as the equivalent force at the midpoint of the loaded length.|Solo se integra el intervalo cargado. El área bajo la línea es triangular. El resultado coincide con el de la fuerza equivalente aplicada en el punto medio del tramo cargado.');
  schema({...base,carichi:'A,B,0.9,0.9,q',forze:car(2.4,'P')});
  s(3,T`La trave semplicemente appoggiata porta $q$ uniforme su tutta la luce e $P$ in $S$, entrambi verso il basso. Con $AS=a$ e $SB=b$ trovare il momento in $S$ sommando i contributi di area e ordinata.|A simply supported beam carries a uniform load $q$ over its full span and a load $P$ at $S$, both downwards. Given $AS=a$ and $SB=b$, find the moment at $S$ by adding area and ordinate contributions.|La viga simplemente apoyada lleva $q$ uniforme en toda la luz y $P$ en $S$, ambos hacia abajo. Con $AS=a$ y $SB=b$ hallar el momento en $S$ sumando las contribuciones de área y ordenada.`,
    [A,B,Q,P],mom,(a,b,q,p)=>q*a*b/2+p*a*b/(a+b));

  parte('massimi','Posizione più sfavorevole dei carichi|Most adverse load position|Posición más desfavorable de las cargas',['posizione-piu-sfavorevole','carico-di-lunghezza-assegnata','convoglio-di-carichi']);
  schema({...barra,forze:car(3,'P'),quote:'A,3 0,L∕2,1.2;3 0,B,L∕2,1.2'});
  s(1,'Un carico mobile $P$ diretto in basso percorre una campata semplicemente appoggiata lunga $L$. Calcolare il massimo momento nella sezione di mezzeria.|A downward moving load $P$ crosses a simply supported span of length $L$. Find the maximum moment at midspan.|Una carga móvil descendente $P$ recorre un vano simplemente apoyado de luz $L$. Calcular el momento máximo en la sección central.',
    [L,P],mom,(l,p)=>l*p/4,T`a=b=\frac L2,\qquad \eta_M\left(\frac L2\right)=\frac{ab}{L}=\frac L4`,T`\frac{@1\cdot @2}{4}`,
    'La linea del momento in mezzeria è un triangolo simmetrico. Il massimo si realizza con il carico sul vertice. Basta moltiplicare l’ordinata massima per la forza.|The midspan moment influence line is a symmetric triangle. The maximum occurs with the load at its apex. Multiply the peak ordinate by the force.|La línea del momento en el centro es un triángulo simétrico. El máximo se alcanza con la carga en el vértice. Se multiplica la ordenada máxima por la fuerza.');
  schema({...base,carichi:'S,B,0.85,0.85,q'});
  s(2,T`Sulla trave semplicemente appoggiata si può distribuire $q$ verso il basso su qualsiasi tratto. Con $AS=a$ e $SB=b$ trovare il massimo taglio positivo in $S$, positivo verso il basso sul tronco sinistro.|A downward load $q$ may cover any portion of a simply supported beam. With $AS=a$ and $SB=b$ find the maximum positive shear at $S$, positive downwards on the left segment.|En una viga simplemente apoyada se puede repartir $q$ hacia abajo sobre cualquier tramo. Con $AS=a$ y $SB=b$ hallar el cortante positivo máximo en $S$, positivo hacia abajo sobre el tramo izquierdo.`,
    [A,B,Q],'T_{\\max}:kN',(a,b,q)=>q*b*b/(2*(a+b)));
  const mobile={...barra,carichi:'1.2 0,4.8 0,0.9,0.9,q',quote:'A,B,L,1.9;1.2 0,4.8 0,d,1'};
  schema(mobile);
  s(2,T`Una fascia uniforme $q$ discendente di lunghezza fissa $d$ scorre su una campata semplicemente appoggiata lunga $L$. Calcolare il massimo momento in mezzeria.|A uniform downward patch load $q$ of fixed length $d$ travels across a simply supported span of length $L$. Find the maximum midspan moment.|Una carga uniforme descendente $q$ de longitud fija $d$ recorre un vano simplemente apoyado de luz $L$. Calcular el momento máximo en el centro.`,
    [L,Q,D],T`M_{\max}:kN\,m`,(l,q,d)=>q*d*(2*l-d)/8,T`\eta_{\max}=\frac L4,\quad\eta_{b}=\frac{L-d}{4},\quad M_{\max}=qd\frac{\eta_{\max}+\eta_{b}}{2}`,T`\frac{@2\cdot @3\cdot(2\cdot @1-@3)}{8}`,
    'La fascia si centra sul vertice per avere ordinate uguali alle due estremità. L’area coperta è la somma di due trapezi uguali. Con la fascia lunga quanto la trave si recupera il momento per carico uniforme su tutta la luce.|Centre the load on the apex to obtain equal ordinates at its ends. The covered area is the sum of two equal trapezoids. A full-span patch recovers the result for a uniformly loaded beam.|Se centra la carga en el vértice para tener ordenadas iguales en los extremos. El área cubierta es la suma de dos trapecios iguales. Si el tramo cargado coincide con toda la luz se recupera el momento de la viga con carga uniforme completa.');
  schema({...barra,forze:car(3,'P')+';'+car(4.5,'P'),quote:'A,B,L,1.9;3 0,4.5 0,d,1'});
  s(3,T`Due assi di uguale carico $P$ verso il basso e distanti $d$ attraversano una campata semplicemente appoggiata lunga $L$, con $d<\dfrac L2$. Calcolare il massimo momento in mezzeria durante il passaggio.|Two axles with identical downward loads $P$ and spacing $d$ cross a simply supported span of length $L$, with $d<\dfrac L2$. Find the maximum midspan moment during the crossing.|Dos ejes de igual carga descendente $P$ separados una distancia $d$ atraviesan un vano simplemente apoyado de luz $L$, con $d<\dfrac L2$. Hallar el momento máximo en el centro durante el paso.`,
    [P,D,L],T`M_{\max}:kN\,m`,(p,d,l)=>p*(l-d)/2);
}
