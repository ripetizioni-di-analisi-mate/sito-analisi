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

 const seg=(...t)=>aggiungi('Trave orizzontale di peso trascurabile. Sono positivi lo sforzo normale di trazione, il taglio orario sul concio e il momento che tende le fibre inferiori.|Weightless horizontal beam. Tension, shear turning the element clockwise and bending stretching the lower fibers are positive.|Viga horizontal de peso despreciable. Son positivos el axil de tracción, el cortante horario sobre el elemento y el momento que estira las fibras inferiores.',...t);
 const N='N_S:kN',Tg='T_S:kN',M='M_S'+km,X='x:m',Ma='M_A'+km,Ta='T_A:kN';
 const sbarra={nodi:'A,0,0;S,3,0,-;B,8,0',aste:'A-S;S-B',vincoli:'A,incastro,180',tratteggi:'3,-0.5 3,1.8',etichette:'2.7,-0.33,S',quote:'S,B,b,1.1'};
 parte('sezione','Isolamento del tratto terminale|Isolating the end segment|Aislamiento del tramo extremo',['convenzione-ntm','metodo-sezione','controllo-diagrammi']);
 const coda=t=>seg(T`Isola il tratto $SB$ della mensola con estremo libero in $B$.|Isolate segment $SB$ of the cantilever with free end $B$.|Aísla el tramo $SB$ del voladizo con extremo libre en $B$.`,t);
 const assi='5.5 0,-0.95,0,Q;B,0.9,0,P';
 schema({...sbarra,forze:assi});
 s(1,coda('Agiscono $Q$ a sinistra a metà tratto e $P$ a destra in punta. Trova $N_S$.|Loads are $Q$ leftward at the midpoint and $P$ rightward at the tip. Find $N_S$.|Actúan $Q$ a la izquierda en el centro y $P$ a la derecha en la punta. Halla $N_S$.'),
 [b,Q,P],'3 8 15;2 5 5;4 12 6;5 9 14;2 12 20;4 10 5;3 6 14',N,(b,q,p)=>p-q,
 T`-N_S-Q+P=0`,T`@3-@2`,
 T`Sulla faccia sinistra del tratto isolato la trazione punta a sinistra. Prevale il tiro in punta. La reazione orizzontale in $A$ è $-8\,\mathrm{kN}$ e sul tratto sinistro bilancia la trazione calcolata.|On the left face of the isolated segment tension points left. The pull at the tip dominates. The horizontal reaction at $A$ is $-8\,\mathrm{kN}$ and balances the tension on the left segment.|En la cara izquierda del tramo aislado la tracción apunta a la izquierda. Predomina el tiro en la punta. La reacción horizontal en $A$ vale $-8\,\mathrm{kN}$ y equilibra la tracción en el tramo izquierdo.`);
 schema({...sbarra,carichi:'S,B,1.2,0,q',forze:'B,0,1.4,P',quote:'S,B,b,-2.1'});
 s(2,coda('Un carico discendente cala linearmente da $q$ in $S$ a zero in punta. In $B$ agisce $P$ verso l’alto. Trova $T_S$.|A downward load decreases linearly from $q$ at $S$ to zero at the tip. At $B$ an upward $P$ acts. Find $T_S$.|Una carga descendente decrece linealmente de $q$ en $S$ a cero en la punta. En $B$ actúa $P$ hacia arriba. Halla $T_S$.'),
 [b,q,P],'3 6 7;2 8 12;4 5 10;5 4 15;3 8 9;4 6 16',Tg,(b,q,p)=>q*b/2-p,null,T`\dfrac{@2\cdot @1}{2}-@3`);
 schema({...sbarra,carichi:'S,B,0,1.3,q',coppie:'5 0,1,',etichette:'2.7,-0.33,S;5.5,-0.4,ℳ'});
 s(2,coda(T`Il carico discendente cresce linearmente da zero in $S$ a $q$ in $B$. Sul tratto agisce una coppia antioraria $\mathcal M$. Calcola $M_S$.|A downward load rises linearly from zero at $S$ to $q$ at $B$. A counterclockwise couple $\mathcal M$ acts on the segment. Find $M_S$.|La carga descendente crece linealmente de cero en $S$ a $q$ en $B$. En el tramo actúa un par antihorario $\mathcal M$. Halla $M_S$.`),
 [b,q,C],'3 4 9;4 3 22;2 6 8;3 8 6;5 3 30;2 9 5;3 6 8',M,(b,q,c)=>c-q*b*b/3,
 T`-M_S+\mathcal M-\dfrac{qb}{2}\cdot\dfrac{2b}{3}=0`,T`@3-\dfrac{@2\cdot @1^2}{3}`,
 T`La risultante del triangolo è $9\,\mathrm{kN}$ a $2\,\mathrm m$ dal taglio. La coppia riduce il momento orario senza invertirlo. Nell’assenza del carico distribuito resterebbe solo la coppia applicata.|The triangular load gives $9\,\mathrm{kN}$ at $2\,\mathrm m$ from the cut. The couple reduces the clockwise moment without reversing it. With zero distributed load only the applied couple would remain.|La resultante triangular es $9\,\mathrm{kN}$ a $2\,\mathrm m$ del corte. El par reduce el momento horario sin invertirlo. Sin carga distribuida quedaría solo el par aplicado.`);
 schema({...sbarra,carichi:'S,B,0.8,0.8,q',forze:'B,0,1.3,P',quote:'S,B,b,-1.7'});
 s(3,coda('Un carico uniforme $q$ scende sul tratto. Quale forza $P$ verso l’alto in punta annulla $M_S$?|Uniform $q$ acts downward on the segment. Which upward tip force $P$ makes $M_S$ zero?|Sobre el tramo actúa $q$ uniforme hacia abajo. ¿Qué fuerza $P$ hacia arriba en la punta anula $M_S$?'),
 [b,q],'2 5;3 4;4 3;5 2;1.5 6;3.5 8',P,(b,q)=>q*b/2,null,T`\dfrac{@2\cdot @1}{2}`);

 parte('discontinuita','Limiti laterali e carichi concentrati|One-sided limits and point loads|Límites laterales y cargas concentradas',['salti-diagrammi','aree-ntm']);
 const tratto={nodi:'A,0,0;D,4,0,-;B,8,0',aste:'A-D;D-B',etichette:'3.65,-0.3,D',quote:'A,D,a,1;D,B,b,1'};
 const lato=t=>seg('Nel tratto interno $AB$ non ci sono appoggi. I segni in $D$ distinguono i limiti sinistro e destro.|The interior segment $AB$ has no supports. Signs at $D$ distinguish left and right limits.|El tramo interior $AB$ carece de apoyos. Los signos en $D$ distinguen los límites izquierdo y derecho.',t);
 schema({...tratto,forze:'D,0,-1.5,P',carichi:'A,D,0.7,0.7,q'});
 s(1,lato('Con $q$ uniforme su $AD$ e $P$ in $D$, entrambi verso il basso, ricava $T_D^+$ da $T_A$.|With uniform $q$ on $AD$ and $P$ at $D$, both downward, find $T_D^+$ from $T_A$.|Con $q$ uniforme en $AD$ y $P$ en $D$, ambos hacia abajo, halla $T_D^+$ a partir de $T_A$.'),
 [a,q,P,Ta],'2 3 5 10;4 4 8 18;3 5 7 22;2 6 4 20;5 3 4 12;3 2 9 16','T_D^+:kN',(a,q,p,t)=>t-a*q-p,null,T`@4-@1\cdot @2-@3`);
 schema({...tratto,forze:'D,0,-1.5,P',coppie:'D,1,ℳ',etichette:'3.3,-0.3,D'});
 s(2,lato(T`In $D$ agiscono $P$ in giù e una coppia antioraria $\mathcal M$. Ricava $M_D^-$ dal limite destro.|At $D$ a downward $P$ and a counterclockwise couple $\mathcal M$ act. Find $M_D^-$ from the right limit.|En $D$ actúan $P$ hacia abajo y un par antihorario $\mathcal M$. Halla $M_D^-$ a partir del límite derecho.`),
 [P,C,'M_D^+'+km],'8 4 6;3 7 -5;10 5 -12;6 3 0;4 6 7;9 8 -8;5 8 -3','M_D^-'+km,(p,c,m)=>m+c,
 T`M_D^+-M_D^-=-\mathcal M`,T`@3+@2`,
 T`Il braccio della forza tende a zero sul concio che racchiude il nodo. La coppia produce un salto negativo. Tornando da destra a sinistra sommiamo il modulo della coppia. Il controllo è $-3-5=-8$ in kilonewton metro.|The force lever arm tends to zero on the short element around the joint. The couple gives a negative jump. Moving back from right to left adds the couple magnitude. The check is $-3-5=-8$ in kilonewton meters.|El brazo de la fuerza tiende a cero en el elemento que rodea el nudo. El par da un salto negativo. Al volver de derecha a izquierda sumamos el módulo del par. La comprobación es $-3-5=-8$ en kilonewton metro.`);
 schema({...tratto,forze:'D,1.4,-1.05,F'});
 s(2,lato(T`Una forza di modulo $F$ è orientata come $(4,-3)$ in $D$. Trova $N_D^+$ dal limite sinistro.|A force of magnitude $F$ points along $(4,-3)$ at $D$. Find $N_D^+$ from the left limit.|Una fuerza de módulo $F$ se orienta según $(4,-3)$ en $D$. Halla $N_D^+$ a partir del límite izquierdo.`),
 [F,'N_D^-:kN'],'5 8;10 6;15 -4;20 16;25 12;30 -6','N_D^+:kN',(f,n)=>n-4*f/5,null,T`@2-\dfrac{4\cdot @1}{5}`);
 schema({...tratto,forze:'D,0,-1.5,P',coppie:'D,1,ℳ',etichette:'3.3,-0.3,D'});
 s(3,lato(T`Solo in $D$ agiscono $P$ verso il basso e una coppia antioraria $\mathcal M$. Dai valori iniziali trova $M_B$.|Only at $D$ there are loads, a downward $P$ and a counterclockwise couple $\mathcal M$. From the initial values find $M_B$.|Solo en $D$ actúan $P$ hacia abajo y un par antihorario $\mathcal M$. A partir de los valores iniciales halla $M_B$.`),
 [a,b,P,C,Ta,Ma],'2 4 8 6 4 5;3 2 9 4 6 -4;1 4 5 6 2 10;2 3 6 5 7 0;3 4 10 6 3 8;4 2 12 10 8 -5;2 3 8 6 5 4','M_B'+km,(a,b,p,c,t,m)=>m+(a+b)*t-p*b-c,
 T`M_B-M_A=aT_A-\mathcal M+b(T_A-P)`,T`@6+(@1+@2)\cdot @5-@3\cdot @2-@4`,
 T`Il taglio è costante a tratti. Le aree con segno valgono $10$ e $-9$ in kilonewton metro. Il salto di momento vale $-6\,\mathrm{kN\,m}$. La variazione totale è dunque negativa benché le due aree insieme siano positive.|Shear is piecewise constant. The signed areas are $10$ and $-9$ kilonewton meters. The moment jump is $-6\,\mathrm{kN\,m}$. The net change is negative although the combined areas are positive.|El cortante es constante por tramos. Las áreas con signo son $10$ y $-9$ kilonewton metro. El salto de momento es $-6\,\mathrm{kN\,m}$. La variación total es negativa aunque la suma de las áreas sea positiva.`);


 parte('ricostruzione','Ricostruzione da dati di sezione|Reconstruction from section data|Reconstrucción con datos de sección',['relazioni-diagrammi','aree-ntm','estremi-momento']);
 const base={nodi:'A,0,0;B,7,0',aste:'A-B',quote:'A,B,L,1'};
 const reg=t=>seg('Sul tratto regolare $AB$ di lunghezza $L$, con $x$ misurata da $A$, il carico distribuito scende.|On the regular segment $AB$ of length $L$, with $x$ measured from $A$, the distributed load acts downward.|En el tramo regular $AB$ de longitud $L$, con $x$ medida desde $A$, la carga distribuida es descendente.',t);
 const U={...base,carichi:'A,B,0.8,0.8,q'},Tb='T_B:kN',Mb='M_B'+km;
 schema(U);
 s(1,reg('Dal taglio ai due estremi trova l’intensità uniforme $q$.|Use the end shears to find the uniform intensity $q$.|A partir de los cortantes extremos halla la intensidad uniforme $q$.'),
 [L,Ta,Tb],'4 12 4;3 5 -4;2 -1 -9;6 20 -4;5 0 -15;3 10 1;4 9 -7',q,(l,t,v)=>(t-v)/l,
 T`T_B-T_A=-\int_0^L q\,dx`,T`\dfrac{@2-@3}{@1}`,
 T`La pendenza del taglio è l’opposto del carico. Un calo di $16\,\mathrm{kN}$ su quattro metri assegna il carico. L’integrale ricostruito è positivo e coincide con la perdita di taglio.|The shear slope is the negative of the load. A drop of $16\,\mathrm{kN}$ over four meters determines the intensity. The reconstructed integral is positive and equals the shear loss.|La pendiente del cortante es la opuesta a la carga. Una caída de $16\,\mathrm{kN}$ en cuatro metros determina la intensidad. La integral reconstruida es positiva e igual a la pérdida de cortante.`);
 schema(U);
 s(2,reg('Con intensità uniforme incognita trova $T_B$ da $T_A$ e dai momenti estremi.|For unknown uniform intensity find $T_B$ from $T_A$ and the end moments.|Para una intensidad uniforme desconocida halla $T_B$ a partir de $T_A$ y los momentos extremos.'),
 [L,Ta,Ma,Mb],'4 7 3 11;3 8 -4 5;2 3 6 8;5 6 12 2;6 7 -3 9;4 4 5 -3',Tb,(l,t,a,b)=>2*(b-a)/l-t,null,T`\dfrac{2(@4-@3)}{@1}-@2`);
 schema({...base,carichi:'A,B,0,1.3,q'});
 s(2,reg('Il carico cresce linearmente da zero a $q$. Dal taglio iniziale trova l’incremento di momento fra gli estremi.|The load rises linearly from zero to $q$. Use the initial shear to find the moment increment between the ends.|La carga crece linealmente desde cero hasta $q$. Con el cortante inicial halla el incremento de momento entre extremos.'),
 [L,q,Ta],'3 4 6;4 3 2;6 5 4;5 6 5;4 6 8;3 3 1',T`\Delta M`+km,(l,q,t)=>t*l-q*l*l/6,null,T`@3\cdot @1-\dfrac{@2\cdot @1^2}{6}`);
 schema({...base,carichi:'A,B,0,1.3,q'});
 s(3,reg(T`Il carico cresce linearmente da zero a $q$. Con $0<T_A<\dfrac{qL}{2}$ trova la posizione del massimo algebrico di $M$.|The load rises linearly from zero to $q$. For $0<T_A<\dfrac{qL}{2}$ find the location of the algebraic maximum of $M$.|La carga crece linealmente de cero a $q$. Con $0<T_A<\dfrac{qL}{2}$ halla la posición del máximo algebraico de $M$.`),
 [L,q,Ta],'4 8 4;6 3 4;5 10 9;3 6 4;4 4 3;6 8 6;6 4 3','x_*:m',(l,q,t)=>Math.sqrt(2*t*l/q),
 T`M'(x)=T_A-\dfrac{qx^2}{2L}`,T`\sqrt{\dfrac{2\cdot @3\cdot @1}{@2}}`,
 T`Il taglio cala dal valore iniziale fino a un valore negativo. Al suo unico zero il momento passa da crescente a decrescente. L’area del triangolo di carico nei primi tre metri è $3\,\mathrm{kN}$, pari al taglio iniziale.|Shear decreases from its initial value to a negative value. At its only zero bending changes from increasing to decreasing. The triangular load over the first three meters totals $3\,\mathrm{kN}$, equal to the initial shear.|El cortante baja desde el valor inicial hasta un valor negativo. En su único cero el momento pasa de creciente a decreciente. El área del triángulo de carga en los tres primeros metros es $3\,\mathrm{kN}$, igual al cortante inicial.`);

 parte('simmetria','Flessione fra carichi simmetrici|Bending between symmetric loads|Flexión entre cargas simétricas',['metodo-sezione','valori-ai-vincoli','estremi-momento']);
 const sim={nodi:'A,0,0;C,2,0,-;D,6,0,-;B,8,0',aste:'A-C;C-D;D-B',vincoli:'A,cerniera;B,carrello',quote:'A,C,a,1;C,D,b,1;D,B,a,1',etichette:'1.67,-0.32,C;6.33,-0.32,D'};
 const gem='C,0,-1.55,P;D,0,-1.55,P',car='C,D,0.8,0.8,q';
 const prova=t=>seg('La trave è semplicemente appoggiata in $A,B$. Le distanze dei due punti di carico dagli appoggi sono uguali. Tutti i carichi sono verticali verso il basso.|The beam is simply supported at $A,B$. Both loading points are equally far from the nearer support. All loads act vertically downward.|La viga está simplemente apoyada en $A,B$. Las distancias de los puntos de carga a sus apoyos próximos son iguales. Todas las cargas son verticales hacia abajo.',t);
 schema({...sim,forze:gem});
 s(1,prova('Con due forze uguali $P$ in $C,D$ trova il momento costante fra le due forze.|With equal forces $P$ at $C,D$ find the constant moment between them.|Con fuerzas iguales $P$ en $C,D$ halla el momento constante entre ambas.'),
 [a,b,P],'2 4 12;3 2 8;1 5 14;2 3 10;1.5 4 12;3 4 15;2 5 9','M_C'+km,(a,b,p)=>a*p,
 T`V_A=P,\qquad T_{CD}=0,\qquad M_C=aV_A`,T`@1\cdot @3`,
 T`Per simmetria ciascun appoggio porta una forza. Dopo il primo carico il taglio si annulla e il diagramma del momento rimane orizzontale. Il tratto destro restituisce $M_D=18\,\mathrm{kN\,m}$.|By symmetry each support carries one force. After the first load the shear vanishes and the moment diagram stays horizontal. The right segment gives $M_D=18\,\mathrm{kN\,m}$.|Por simetría cada apoyo soporta una fuerza. Tras la primera carga se anula el cortante y el diagrama de momentos queda horizontal. El tramo derecho da $M_D=18\,\mathrm{kN\,m}$.`);
 schema({...sim,forze:gem,carichi:car});
 s(2,prova('Oltre alle forze $P$ in $C,D$ agisce $q$ uniforme su $CD$. Trova il momento in $C$.|In addition to forces $P$ at $C,D$, uniform $q$ acts on $CD$. Find the moment at $C$.|Además de las fuerzas $P$ en $C,D$ actúa $q$ uniforme en $CD$. Halla el momento en $C$.'),
 [a,b,P,q],'2 3 6 4;1 4 10 3;3 4 8 6;2 5 4 5;1.5 2 10 4;2 6 5 3','M_C'+km,(a,b,p,q)=>a*(p+q*b/2),null,T`@1\left(@3+\dfrac{@4\cdot @2}{2}\right)`);
 schema({...sim,forze:gem,carichi:car});
 s(2,prova('Con $P$ in $C,D$ e $q$ uniforme su $CD$ trova il massimo momento flettente.|Given $P$ at $C,D$ and uniform $q$ on $CD$ find the maximum bending moment.|Con $P$ en $C,D$ y $q$ uniforme sobre $CD$ halla el máximo momento flector.'),
 [a,b,P,q],'3 2 5 6;1 6 8 4;2 4 6 5;1.5 3 6 8;2 5 7 4;3 4 5 2;2 4 8 6',T`M_{\max}`+km,(a,b,p,q)=>a*p+q*b*(4*a+b)/8,
 T`M_{\max}=M_C+\dfrac{1}{2}\cdot\dfrac b2\cdot\dfrac{qb}{2}`,T`@1\cdot @3+\dfrac{@4\cdot @2(4\cdot @1+@2)}{8}`,
 T`Da $C$ alla mezzeria il diagramma del taglio è un triangolo positivo. La sua area aggiunge $12\,\mathrm{kN\,m}$ al momento iniziale di $40\,\mathrm{kN\,m}$. Oltre la mezzeria il taglio è negativo e il momento cala.|From $C$ to midspan the shear diagram is a positive triangle. Its area adds $12\,\mathrm{kN\,m}$ to the starting moment of $40\,\mathrm{kN\,m}$. Beyond midspan shear is negative and moment decreases.|Desde $C$ hasta el centro el diagrama de cortante es un triángulo positivo. Su área añade $12\,\mathrm{kN\,m}$ al momento inicial de $40\,\mathrm{kN\,m}$. Pasado el centro el cortante es negativo y el momento baja.`);
 schema({...sim,forze:'C,0,-1.5,P;D,0,-1,Q'});
 s(3,prova('Con $P$ in $C$ e $Q$ in $D$, trova il taglio nel tratto aperto $CD$.|With $P$ at $C$ and $Q$ at $D$, find the shear inside $CD$.|Con $P$ en $C$ y $Q$ en $D$, halla el cortante en el interior de $CD$.'),
 [a,b,P,Q],'1 4 10 4;2 3 8 15;3 2 12 8;1 5 7 14;2 4 15 3;3 4 8 10','T_{CD}:kN',(a,b,p,q)=>a*(q-p)/(2*a+b),null,T`\dfrac{@1(@4-@3)}{2\cdot @1+@2}`);


 parte('cerniera','Sezioni a monte della cerniera|Sections before a hinge|Secciones antes de una articulación',['metodo-sezione','valori-ai-vincoli','controllo-diagrammi']);
 const ger={nodi:'A,0,0;S,2,0,-;D,4,0,-;B,9,0',aste:'A-S;S-D;D-B',vincoli:'A,incastro,180;B,carrello',cerniere:'D',tratteggi:'2,-0.5 2,1.5',etichette:'1.68,-0.28,S;3.68,-0.28,D',quote:'S,D,a,1;D,B,b,1'};
 const port=t=>seg('La mensola $AD$ sostiene in $D$ una campata $DB$ con cerniera interna e carrello verticale bilaterale in $B$. I carichi scendono.|Cantilever $AD$ supports at $D$ a span $DB$ with an internal hinge and a bilateral vertical roller at $B$. Loads act downward.|El voladizo $AD$ sostiene en $D$ un vano $DB$ con articulación interna y rodillo vertical bilateral en $B$. Las cargas actúan hacia abajo.',t);
 schema({...ger,carichi:'D,B,0.8,0.8,q'});
 s(1,port('Con $q$ uniforme su $DB$ trova $T_S$.|With uniform $q$ on $DB$ find $T_S$.|Con $q$ uniforme en $DB$ halla $T_S$.'),
 [a,b,q],'1 4 6;2 3 8;3 4 5;2 5 6;1 5 8;3 6 3',Tg,(a,b,q)=>q*b/2,null,T`\dfrac{@3\cdot @2}{2}`);
 schema({...ger,carichi:'D,B,1.3,0,q'});
 s(2,port('Il carico cala linearmente da $q$ in $D$ a zero in $B$. Trova $M_S$.|The load falls linearly from $q$ at $D$ to zero at $B$. Find $M_S$.|La carga baja linealmente desde $q$ en $D$ a cero en $B$. Halla $M_S$.'),
 [a,b,q],'2 6 3;3 5 6;1 3 12;2 4 9;1.5 4 6;2 5 12;2 6 9',M,(a,b,q)=>-a*q*b/3,
 T`Y_D b=\dfrac{qb}{2}\cdot\dfrac{2b}{3},\qquad M_S=-aY_D`,T`-\dfrac{@1\cdot @3\cdot @2}{3}`,
 T`Sulla campata la cerniera spinge in alto. Sulla mensola agisce in basso con $18\,\mathrm{kN}$. Il taglio positivo su $SD$ fa risalire il momento fino allo zero della cerniera. Infatti $-36+2\cdot18=0$.|The hinge pushes up on the span and down on the cantilever with $18\,\mathrm{kN}$. Positive shear on $SD$ raises the moment to zero at the hinge. Indeed $-36+2\cdot18=0$.|La articulación empuja hacia arriba en el vano y hacia abajo en el voladizo con $18\,\mathrm{kN}$. El cortante positivo en $SD$ eleva el momento hasta cero en la articulación. En efecto $-36+2\cdot18=0$.`);
 schema({...ger,carichi:'S,D,0.8,0.8,q',forze:'6.5 0,0,-1.7,P'});
 s(2,port('Con $q$ uniforme su $SD$ e $P$ a metà di $DB$ trova $M_S$.|With uniform $q$ on $SD$ and $P$ at midspan of $DB$ find $M_S$.|Con $q$ uniforme en $SD$ y $P$ en el centro de $DB$ halla $M_S$.'),
 [a,b,q,P],'1 3 5 10;2 4 6 12;3 5 4 9;2 6 5 14;1.5 4 8 6;2 3 9 10',M,(a,b,q,p)=>-a*(q*a+p)/2,null,T`-\dfrac{@1(@3\cdot @1+@4)}{2}`);
 schema({...ger,carichi:'S,D,0.8,0.8,p;D,B,0,1.4,q'});
 s(3,port('Su $SD$ agisce $p$ uniforme. Da $D$ a $B$ il carico cresce linearmente da zero a $q$. Dal taglio $T_S$ ricava $q$.|On $SD$ uniform $p$ acts. From $D$ to $B$ the load rises linearly from zero to $q$. From shear $T_S$ find $q$.|En $SD$ actúa $p$ uniforme. Desde $D$ hasta $B$ la carga crece linealmente de cero a $q$. A partir del cortante $T_S$ halla $q$.'),
 [a,b,p,Tg],'2 6 3 10;1 4 5 9;2 3 6 15;3 6 2 11;1 5 6 11;2 4 4 14;2 6 4 13',q,(a,b,p,t)=>6*(t-p*a)/b,
 T`T_S=pa+Y_D,\qquad Y_D=\dfrac{qb}{6}`,T`\dfrac{6(@4-@3\cdot @1)}{@2}`,
 T`Sottraiamo dal taglio il carico uniforme. Restano $5\,\mathrm{kN}$ trasmessi dalla cerniera, un terzo del carico triangolare. Il carrello porta gli altri $10\,\mathrm{kN}$. L’equilibrio verticale del tratto isolato è $13+10-8-15=0$.|Subtract the uniform load from the shear. The hinge transfers the remaining $5\,\mathrm{kN}$, one third of the triangular load. The roller takes the other $10\,\mathrm{kN}$. Vertical balance of the isolated segment is $13+10-8-15=0$.|Restamos la carga uniforme al cortante. Quedan $5\,\mathrm{kN}$ transmitidos por la articulación, un tercio de la carga triangular. El rodillo recibe los otros $10\,\mathrm{kN}$. El equilibrio vertical del tramo aislado da $13+10-8-15=0$.`);

 parte('locale','Montanti e assi locali|Columns and local axes|Montantes y ejes locales',['assi-locali','metodo-sezione','controllo-diagrammi']);
 const tel={nodi:'A,0,0;S,0,1.5,-;B,0,4,-;C,5,4',aste:'A-S;S-B;B-C',vincoli:'A,incastro',quote:'S,B,h,1;B,C,L,-2',tratteggi:'-0.6,1.5 0.6,1.5',etichette:'-0.32,1.2,S;-0.35,4,B',frecce:'-1.6,0.3,-1.6,1.4,s'};
 const nodo=t=>aggiungi(T`Telaio piano di peso trascurabile con nodo rigido in $B$. Orienta il montante verso l’alto. Sulla parte inferiore $N,T,M$ positivi agiscono in alto, a destra e in senso antiorario.|Weightless planar frame with rigid corner at $B$. Orient the column upward. On the lower part positive $N,T,M$ act up, right and counterclockwise.|Marco plano de peso despreciable con nudo rígido en $B$. Orienta el montante hacia arriba. En la parte inferior $N,T,M$ positivos actúan hacia arriba, a la derecha y en sentido antihorario.`,t);
 const fq='C,1.7,0,F',qb='B,C,0.9,0.9,q';
 schema({...tel,forze:'C,0,-1.4,P',carichi:qb});
 s(1,nodo('Con $P$ in basso in $C$ e $q$ uniforme in basso su $BC$ trova $N_S$.|With $P$ downward at $C$ and uniform $q$ downward on $BC$ find $N_S$.|Con $P$ hacia abajo en $C$ y $q$ uniforme hacia abajo sobre $BC$ halla $N_S$.'),
 [L,q,P],'3 4 5;4 6 8;5 2 6;6 3 9;4 5 12;3 8 10;5 4 8',N,(l,q,p)=>-q*l-p,
 T`-N_S-qL-P=0`,T`-@2\cdot @1-@3`,
 T`Il tratto superiore riceve la forza opposta a quella sul tratto inferiore. La somma dei carichi scende e il montante è compresso. La reazione verticale alla base è $28\,\mathrm{kN}$ verso l’alto.|The upper segment receives the opposite force to the lower one. Both loads act downward and the column is compressed. The vertical base reaction is $28\,\mathrm{kN}$ upward.|El tramo superior recibe la fuerza opuesta a la del inferior. Las cargas descienden y el montante está comprimido. La reacción vertical en la base vale $28\,\mathrm{kN}$ hacia arriba.`);
 schema({...tel,forze:fq,carichi:'S,B,0.8,0.8,p,0'});
 s(2,nodo('Spingono verso destra $p$ uniforme su $SB$ e $F$ in $C$. Calcola $T_S$.|Uniform $p$ on $SB$ and $F$ at $C$ push right. Find $T_S$.|Empujan a la derecha $p$ uniforme en $SB$ y $F$ en $C$. Halla $T_S$.'),
 [h,p,F],'3 4 8;4 2 6;1 5 12;2 4 9;3 3 7;2.5 6 8',Tg,(h,p,f)=>h*p+f,null,T`@1\cdot @2+@3`);
 schema({...tel,forze:fq,carichi:qb});
 s(2,nodo('Agiscono $F$ a destra in $C$ e $q$ uniforme in basso su $BC$. Trova $M_S$.|Loads are $F$ rightward at $C$ and uniform $q$ downward on $BC$. Find $M_S$.|Actúan $F$ hacia la derecha en $C$ y $q$ uniforme hacia abajo sobre $BC$. Halla $M_S$.'),
 [L,h,F,q],'3 2 8 6;4 3 5 4;5 2 10 2;6 3 7 3;4 2 6 5;3 4 8 4',M,(l,h,f,q)=>-f*h-q*l*l/2,null,T`-@3\cdot @2-\dfrac{@4\cdot @1^2}{2}`);
 schema({...tel,forze:'C,-1.4,0,F',carichi:'B,C,0,1.3,q'});
 s(3,nodo('Il carico in giù cresce linearmente da zero in $B$ a $q$ in $C$. Quale forza $F$ a sinistra in punta annulla $M_S$?|The downward load rises linearly from zero at $B$ to $q$ at $C$. Which leftward tip force $F$ makes $M_S$ zero?|La carga descendente crece linealmente de cero en $B$ a $q$ en $C$. ¿Qué fuerza $F$ hacia la izquierda en la punta anula $M_S$?'),
 [L,h,q],'4 3 6;5 2 4;3 2 9;4 2 3;6 4 2;3 3 5;6 3 4',F,(l,h,q)=>q*l*l/(3*h),
 T`Fh-\dfrac{qL}{2}\cdot\dfrac{2L}{3}=0`,T`\dfrac{@3\cdot @1^2}{3\cdot @2}`,
 T`Il carico triangolare produce un momento orario in $S$. La spinta orizzontale agisce con braccio $h$ e produce il momento opposto. Infatti $16\cdot3=12\cdot4$ in kilonewton metro.|The triangular load gives a clockwise moment at $S$. The horizontal force has lever arm $h$ and produces the opposite moment. Indeed $16\cdot3=12\cdot4$ in kilonewton meters.|La carga triangular da momento horario en $S$. El empuje horizontal tiene brazo $h$ y produce el momento opuesto. En efecto $16\cdot3=12\cdot4$ en kilonewton metro.`);
}
