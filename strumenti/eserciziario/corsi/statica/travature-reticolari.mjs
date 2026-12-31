import {problemi} from '../../problemi-fisica.mjs';

export default function(banca){
 const {parte,schema}=banca,{serie:s,col:c}=problemi(banca),T=String.raw;
 const col=(s,x)=>[s,c(x)],d=Math.hypot;
 const a=col('a:m','1.5 2 2.4 1.2 1.8 1.6 2.1'),h=col('h:m','2 1.5 1.8 1.6 2.4 1.2 2.8');
 const p=x=>col('P:kN',x),f=x=>col('F:kN',x),q=x=>col('Q:kN',x);
 const P=p('16 24 32 12 28 36 20'),F=f('8 12 4 6 16 10 14'),Q=q('10 8 16 18 12 20 24');
 const vincoli='A,cerniera;B,carrello';
 const ask=(t,m)=>t.split('|').map((x,i)=>x+' '+[
  'Aste senza peso, nodi a cerniera e vincoli lisci bilaterali. Calcola $N_{'+m+'}$ con trazione positiva.',
  'Assume weightless bars, pinned joints and smooth bilateral supports. Find $N_{'+m+'}$ with tension positive.',
  'Barras sin peso, nudos articulados y apoyos lisos bilaterales. Calcula $N_{'+m+'}$ con tracción positiva.'][i]);
 const bar=(liv,dis,testo,m,...args)=>{schema({...dis,reticolare:1});s(liv,ask(testo,m),args[0],'N_{'+m+'}:kN',...args.slice(1));};

 parte('modello','Conteggio e triangolo di base|Counting and the basic triangle|Recuento y triángulo básico',['regola-2n','travatura-semplice-isostatica','sforzo-nelle-aste','reazioni-travatura']);
 s(1,T`Una reticolare piana isostatica ha $n$ nodi e tre vincoli semplici esterni. Quante aste contiene?|A statically determinate plane truss has $n$ joints and three external scalar constraints. How many bars are there?|Una celosía plana isostática tiene $n$ nudos y tres restricciones externas simples. ¿Cuántas barras contiene?`,[col('n','9 13 16 19 23 27 31')],'a',n=>2*n-3);
 s(2,T`Una reticolare piana ha $n$ nodi, $a$ aste e $v$ vincoli semplici esterni. Calcola l’eccesso algebrico di incognite sulle equazioni nodali, senza ipotesi sul rango.|A plane truss has $n$ joints, $a$ bars and $v$ external scalar constraints. Find the signed excess of unknowns over joint equations without assuming full rank.|Una celosía plana tiene $n$ nudos, $a$ barras y $v$ restricciones externas simples. Calcula el exceso algebraico de incógnitas sobre ecuaciones nodales sin suponer rango máximo.`,[col('n','7 8 13 11 15 19 10'),col('a','12 11 24 17 26 33 18'),col('v','4 3 3 4 5 4 3')],T`a+v-2n`,(n,a,v)=>a+v-2*n);
 const tri={nodi:'A,0,0;B,6,0;C,3,3',aste:'A-B;A-C;B-C',vincoli,quote:'A,3 0,a,1.3;3 0,B,a,1.3;B,6 3,h,0.8',forze:'C,0,-1.3,P'};
 bar(2,tri,T`Nel triangolo isoscele il carico $P$ è verticale al colmo.|The isosceles triangle carries a vertical apex load $P$.|El triángulo isósceles soporta una carga vertical $P$ en el vértice superior.`,'AC',[P,a,h],(p,a,h)=>-p*d(a,h)/(2*h),
 T`V_A=\frac P2,\quad d=\sqrt{a^2+h^2},\quad V_A+N_{AC}\frac hd=0`,T`-\frac{@1\sqrt{@2^2+@3^2}}{2\cdot @3}`,
 T`La simmetria divide il carico fra i due appoggi. Al nodo $A$ la barra orizzontale non ha componente verticale. La diagonale deve spingere il nodo in basso e risulta compressa. Le due componenti verticali al colmo sommano il carico.|By symmetry the supports share the load equally. At $A$ the horizontal bar has no vertical component. The diagonal must push the joint down, so it is in compression. At the apex the two vertical components add up to the load.|Por simetría los apoyos comparten la carga por igual. En $A$ la barra horizontal carece de componente vertical. La diagonal empuja el nudo hacia abajo y queda comprimida. Las componentes verticales en el vértice suman la carga.`);
 bar(3,{...tri,forze:'C,0,-1.3,P;C,1.5,0,F'},T`Al colmo agiscono $P$ verso il basso e $F$ verso destra.|The apex carries $P$ downward and $F$ to the right.|En el vértice actúan $P$ hacia abajo y $F$ hacia la derecha.`,'AB',[a,h,P,F],(a,h,p,f)=>(p*a+f*h)/(2*h),
 T`2aR_B=Pa+Fh,\qquad hN_{AB}=aR_B`,T`\frac{@3\cdot @1+@4\cdot @2}{2\cdot @2}`,
 T`Prendiamo i momenti rispetto ad $A$. Entrambe le forze ruotano in senso orario. Al nodo $B$ il rapporto fra le componenti della diagonale è quello dei cateti. La barra di base equilibra la componente orizzontale e risulta tesa.|Take moments about $A$. Both loads act clockwise. At joint $B$ the diagonal components are in the ratio of the triangle legs. The base bar balances the horizontal component and is in tension.|Tomamos momentos respecto a $A$. Ambas cargas giran en sentido horario. En el nudo $B$ las componentes de la diagonal están en la proporción de los catetos. La barra inferior equilibra la componente horizontal y queda traccionada.`);

 parte('montante','Montante centrale e aste scariche|Central post and zero-force bars|Montante central y barras sin esfuerzo',['aste-scariche','aste-scariche-necessarie','equilibrio-del-nodo','metodo-dei-nodi']);
 const tetto={nodi:'A,0,0;B,6,0;C,3,0;D,3,3',aste:'A-C;C-B;A-D;D-B;C-D',vincoli,quote:'0 -0.45,3 -0.45,a,1.15;3 -0.45,6 -0.45,a,1.15;B,6 3,h,0.8',forze:'D,0,-1.3,P'};
 const su={...tetto,forze:'D,0,-1.3,P;C,0,1.1,F'};
 const alto='Il solo carico agisce sul colmo della capriata simmetrica.|The only load acts at the apex of the symmetric roof truss.|La única carga actúa en la cumbrera de la cercha simétrica.';
 const entrambi=T`La capriata simmetrica ha un carico $P$ al colmo e una spinta $F$ verso l’alto a metà base.|The symmetric roof truss has a load $P$ at its apex and an upward force $F$ at mid-base.|La cercha simétrica tiene una carga $P$ en la cumbrera y un empuje $F$ hacia arriba en el centro de la base.`;
 bar(1,tetto,alto,'CD',[a,p('11 15 19 23 27 31 16'),h],()=>0);
 bar(2,su,entrambi,'CD',[f('6 18 7 12 20 24 11'),P,a,h],f=>-f,
 T`\sum F_y(C)=F+N_{CD}=0`,T`-@1`,
 T`Al nodo $C$ le due barre di base sono allineate. L’unico sforzo verticale interno è quello del montante. La spinta verso l’alto lo comprime. Togliendo la spinta il montante torna scarico.|At $C$ the two base bars are collinear. The post supplies the only internal vertical force. The upward push compresses it. Removing that push restores the zero-force condition.|En $C$ las dos barras inferiores están alineadas. El montante aporta el único esfuerzo interno vertical. El empuje hacia arriba lo comprime. Al retirar ese empuje el montante vuelve a quedar sin esfuerzo.`);
 bar(2,tetto,alto,'CB',[h,p('22 21 18 27 42 39 30'),a],(h,p,a)=>p*a/(2*h));
 bar(3,su,entrambi,'AD',[p('22 9 18 24 13 30 25'),F,h,a],(p,f,h,a)=>(f-p)*d(h,a)/(2*h),
 T`2V_A=P-F,\qquad N_{AD}\frac{h}{\sqrt{h^2+a^2}}=-V_A`,T`\frac{(@2-@1)\sqrt{@3^2+@4^2}}{2\cdot @3}`,
 T`I carichi centrali hanno verso opposto, quindi dividiamo la differenza tra gli appoggi bilaterali. Isoliamo il nodo $A$ e proiettiamo sulla verticale. Il segno cambia se la spinta supera il carico al colmo.|The central loads oppose one another, so the bilateral supports share their difference. Isolate joint $A$ and project vertically. The sign changes if the upward force exceeds the apex load.|Las cargas centrales se oponen y los apoyos bilaterales se reparten la diferencia. Aislamos el nudo $A$ y proyectamos sobre la vertical. El signo cambia si el empuje supera la carga superior.`);

 const pannelli={nodi:'A,0,0;B,2,0;C,4,0;D,6,0;E,8,0;F,2,2;G,4,2;H,6,2',vincoli:'A,cerniera;E,carrello',quote:'0 -0.45,2 -0.45,a,0.95;2 -0.45,4 -0.45,a,0.95;4 -0.45,6 -0.45,a,0.95;6 -0.45,8 -0.45,a,0.95;E,8 2,h,1'};
 const aste='A-B;B-C;C-D;D-E;F-G;G-H;A-F;H-E;B-F;C-G;D-H;';
 const pr={...pannelli,aste:aste+'F-C;C-H'},ho={...pannelli,aste:aste+'B-G;D-G'};
 const centro='G,0,-1.3,P',dx='H,0,-1.3,Q',sx='F,0,-1.3,F';
 const pratt='Nella Pratt in figura le diagonali interne scendono verso il centro.|The inner diagonals in this Pratt truss slope down towards the centre.|En esta celosía Pratt las diagonales interiores bajan hacia el centro.';
 const howe='Nella Howe in figura le diagonali interne salgono verso il centro.|The inner diagonals in this Howe truss slope up towards the centre.|En esta celosía Howe las diagonales interiores suben hacia el centro.';

 parte('pratt','Pratt e sezioni di Ritter|Pratt trusses and Ritter sections|Celosías Pratt y secciones de Ritter',['metodo-di-ritter','sezione-di-ritter','montanti','travature-tipo']);
 bar(1,{...pr,forze:centro+';'+dx},pratt,'CG',[p('13 25 34 31 41 27 33'),Q,a,h],p=>-p);
 bar(2,{...pr,forze:centro},pratt,'BC',[h,a,p('12 18 30 42 21 27 28')],(h,a,p)=>a*p/(2*h),
 T`V_A=\frac P2,\qquad \sum M_F=hN_{BC}-aV_A=0`,T`\frac{@2\cdot @3}{2\cdot @1}`,
 T`Tagliamo le tre aste del secondo pannello. I momenti rispetto a $F$ eliminano il corrente superiore e la diagonale. La reazione sinistra è metà del carico e il corrente inferiore teso ne bilancia il momento.|Cut the three bars in the second panel. Moments about $F$ eliminate the top chord and diagonal. The left reaction equals half the load and the lower chord in tension balances its moment.|Cortamos las tres barras del segundo panel. Los momentos respecto a $F$ eliminan el cordón superior y la diagonal. La reacción izquierda es la mitad de la carga y el cordón inferior traccionado equilibra su momento.`);
 bar(2,{...pr,forze:centro+';'+dx},pratt,'FG',[P,Q,a,h],(p,q,a,h)=>-(2*p+q)*a/(2*h));
 bar(3,{...pr,forze:sx+';'+centro+';'+dx},pratt,'FC',[F,Q,P,a,h],(f,q,p,a,h)=>(2*p+q-f)*d(a,h)/(4*h),
 T`4V_A=3F+2P+Q,\quad V_A-F-N_{FC}\frac{h}{\sqrt{a^2+h^2}}=0`,T`\frac{(2\cdot @3+@2-@1)\sqrt{@4^2+@5^2}}{4\cdot @5}`,
 T`Dai momenti rispetto a $E$ ricaviamo la reazione sinistra. Nella sezione del secondo pannello i due correnti sono orizzontali. Alla traslazione verticale contribuisce soltanto la diagonale, che scende verso destra.|Moments about $E$ give the left reaction. Both chords cut in the second panel are horizontal. Only the diagonal, sloping down to the right, contributes to vertical equilibrium among the cut bars.|Los momentos respecto a $E$ dan la reacción izquierda. Los dos cordones cortados en el segundo panel son horizontales. De las barras cortadas solo la diagonal descendente hacia la derecha interviene en el equilibrio vertical.`);

 parte('howe','Howe e diagonali ascendenti|Howe trusses and rising diagonals|Celosías Howe y diagonales ascendentes',['ritter-aste-parallele','correnti-e-diagonali','aste-scariche','montanti']);
 bar(1,{...ho,forze:sx+';'+dx},howe,'CG',[Q,F,h,a],()=>0);
 bar(2,{...ho,forze:centro+';'+dx},howe,'BF',[Q,p('21 26 18 25 14 12 28'),h,a],(q,p)=>(2*p+q)/4,
 T`4aV_A=2aP+aQ,\qquad \sum F_y(F)=V_A-N_{BF}=0`,T`\frac{2\cdot @2+@1}{4}`,
 T`I momenti rispetto a $E$ danno la reazione sinistra. L’asta inclinata la trasmette al nodo superiore $F$, dove il corrente è orizzontale. Il montante deve tirare il nodo in basso.|Moments about $E$ give the left reaction. The inclined bar transmits it to the upper joint $F$, where the chord is horizontal. The post must pull this joint down.|Los momentos respecto a $E$ dan la reacción izquierda. La barra inclinada la transmite al nudo superior $F$, donde el cordón es horizontal. El montante debe tirar del nudo hacia abajo.`);
 bar(2,{...ho,forze:sx+';'+centro},howe,'FG',[a,p('14 18 28 16 24 32 19'),h,F],(a,p,h,f)=>-(3*f+2*p)*a/(4*h));
 bar(3,{...ho,forze:sx+';'+centro+';'+dx},howe,'BG',[p('8 12 16 24 6 18 14'),f('30 45 12 20 38 36 42'),q('6 9 10 16 12 8 10'),a,h],(p,f,q,a,h)=>(f-2*p-q)*d(a,h)/(4*h),
 T`4V_A=3F+2P+Q,\quad V_A-F+N_{BG}\frac h{\sqrt{a^2+h^2}}=0`,T`\frac{(@2-2\cdot @1-@3)\sqrt{@4^2+@5^2}}{4\cdot @5}`,
 T`Determiniamo la reazione sinistra prendendo i momenti rispetto a $E$. Al taglio del secondo pannello la diagonale sale verso destra. Sul tronco sinistro il suo contributo verticale è positivo se tesa. Una forte asimmetria dei carichi può invertirne il segno.|Take moments about $E$ to obtain the left reaction. At the second panel cut the diagonal rises to the right. On the left part its vertical contribution is positive in tension. A strong load imbalance can reverse the sign.|Tomamos momentos respecto a $E$ para hallar la reacción izquierda. En el corte del segundo panel la diagonal sube hacia la derecha. Sobre la parte izquierda su componente vertical es positiva si está traccionada. Un gran desequilibrio de cargas puede invertir el signo.`);

 parte('warren','Warren senza montanti|Warren trusses without posts|Celosías Warren sin montantes',['travature-tipo','metodo-dei-nodi','metodo-di-ritter']);
 const w='Nella Warren in figura ogni diagonale ha proiezione orizzontale $a$.|In this Warren truss each diagonal has horizontal projection $a$.|En esta celosía Warren cada diagonal tiene proyección horizontal $a$.';
 const wr={nodi:'A,0,0;B,2,2;C,4,0;D,6,2;E,8,0',aste:'A-B;B-C;C-D;D-E;A-C;C-E;B-D',vincoli:pannelli.vincoli,quote:'0 -0.45,2 -0.45,a,0.95;2 -0.45,4 -0.45,a,0.95;4 -0.45,6 -0.45,a,0.95;6 -0.45,8 -0.45,a,0.95;E,8 2,h,1'};
 const b='B,0,-1.4,P',u='D,0,-1.4,Q',mid='C,0,-1.4,F';
 bar(1,{...wr,forze:b+';D,0,-1.4,P'},w,'AC',[p('9 12 15 21 24 33 27'),h,a],(p,h,a)=>p*a/h);
 bar(2,{...wr,forze:b},w,'AB',[a,p('20 28 36 16 25 40 32'),h],(a,p,h)=>-3*p*d(a,h)/(4*h),
 T`4aV_A=3aP,\qquad V_A+N_{AB}\frac h{\sqrt{a^2+h^2}}=0`,T`-\frac{3\cdot @2\sqrt{@1^2+@3^2}}{4\cdot @3}`,
 T`Il carico dista tre pannelli dall’appoggio destro. Dai momenti rispetto a $E$ segue che la reazione sinistra vale tre quarti del carico. Al nodo $A$ la diagonale deve spingere verso il basso, quindi è compressa.|The load lies three panels from the right support. Moments about $E$ give three quarters of the load at the left support. At joint $A$ the diagonal must push down and is therefore in compression.|La carga dista tres paneles del apoyo derecho. Los momentos respecto a $E$ dan tres cuartas partes de la carga en el apoyo izquierdo. En el nudo $A$ la diagonal debe empujar hacia abajo y queda comprimida.`);
 bar(2,{...wr,forze:b+';'+u},w,'BD',[p('18 16 12 24 22 18 24'),a,Q,h],(p,a,q,h)=>-(p+q)*a/(2*h));
 bar(3,{...wr,forze:b+';'+mid+';'+u},w,'BC',[P,f('4 16 6 14 12 22 6'),Q,h,a],(p,f,q,h,a)=>(2*f+q-p)*d(a,h)/(4*h),
 T`4V_A=3P+2F+Q,\quad V_A-P-N_{BC}\frac h{\sqrt{a^2+h^2}}=0`,T`\frac{(2\cdot @2+@3-@1)\sqrt{@5^2+@4^2}}{4\cdot @4}`,
 T`Usiamo il polo $E$ per trovare la reazione sinistra. Una sezione appena a destra di $B$ taglia due correnti paralleli e una diagonale. La sua componente verticale bilancia la differenza tra la reazione e il primo carico.|Use point $E$ to find the left reaction. A section just to the right of $B$ cuts two parallel chords and a diagonal. Its vertical component balances the difference between the reaction and the first load.|Usamos el punto $E$ para hallar la reacción izquierda. Un corte justo a la derecha de $B$ atraviesa dos cordones paralelos y una diagonal. Su componente vertical equilibra la diferencia entre la reacción y la primera carga.`);

 parte('mensole','Travature a mensola|Cantilever trusses|Celosías en voladizo',['travature-tipo','metodo-dei-nodi','aste-solo-sforzo-normale','metodo-di-ritter']);
 const can='La mensola in figura ha il carrello contro la parete verticale.|This cantilever has a roller against the vertical wall.|El voladizo de la figura tiene el rodillo contra la pared vertical.';
 const mensola={nodi:'A,0,0;B,0,3;C,3,3;D,3,0;E,6,0',aste:'A-B;B-C;C-D;C-E;D-E;A-D;A-C',vincoli:'A,cerniera,180;B,carrello,180',quote:'0 -0.45,3 -0.45,a,0.95;3 -0.45,6 -0.45,a,0.95;A,B,h,-1.4',forze:'E,0,-1.3,P'};
 bar(1,{...mensola,forze:'C,0,-1.3,P;E,0,-1.3,Q'},can,'CD',[P,q('24 14 18 22 16 10 7'),h,a],()=>0);
 bar(2,mensola,can,'CE',[h,p('25 27 28 14 12 30 16'),a],(h,p,a)=>p*d(a,h)/h,
 T`\sum F_y(E)=N_{CE}\frac h{\sqrt{a^2+h^2}}-P=0`,T`\frac{@2\sqrt{@3^2+@1^2}}{@1}`,
 T`Il nodo libero $E$ ha solo due aste. Quella di base è orizzontale. La diagonale tira il nodo verso l’alto per sostenere l’intero carico. Il modulo dello sforzo supera quello del carico perché la barra è inclinata.|Free joint $E$ has only two bars. The bottom one is horizontal. The diagonal pulls the joint up to carry the whole load. Its force exceeds the load in magnitude because the bar is inclined.|El nudo libre $E$ tiene solo dos barras. La inferior es horizontal. La diagonal tira del nudo hacia arriba para sostener toda la carga. Su esfuerzo supera en módulo la carga porque la barra está inclinada.`);
 bar(2,{...mensola,forze:'E,0,-1.3,P;E,-1.3,0,F'},can,'DE',[p('23 21 22 18 36 15 32'),h,a,F],(p,h,a,f)=>-f-p*a/h);
 bar(3,{...mensola,forze:'E,0,-1.3,P;C,0,-1.3,Q'},can,'BC',[a,q('16 18 12 14 10 8 16'),P,h],(a,q,p,h)=>a*(2*p+q)/h,
 T`\sum M_A=hN_{BC}-2aP-aQ=0`,T`\frac{@1(2\cdot @3+@2)}{@4}`,
 T`Una sezione verticale nel primo pannello taglia tre aste. Consideriamo la parte libera e prendiamo i momenti rispetto ad $A$. Due sforzi passano per il polo. Il corrente superiore tira verso sinistra e compensa i due momenti orari.|A vertical section in the first panel cuts three bars. Take the free portion and sum moments about $A$. Two forces pass through this point. The upper chord pulls left and balances the two clockwise moments.|Un corte vertical en el primer panel atraviesa tres barras. Tomamos la parte libre y calculamos momentos respecto a $A$. Dos esfuerzos pasan por ese punto. El cordón superior tira hacia la izquierda y equilibra ambos momentos horarios.`);
}
