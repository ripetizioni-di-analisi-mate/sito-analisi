export default function(banca){
 const {parte,schema,gruppo,es,guida}=banca,T=String.raw;
 const abbina=(a,b)=>a.split('|').map((x,i)=>x+' '+b.split('|')[i]);
 const val=x=>{
  if(Math.abs(x*100-Math.round(100*x))<1e-8)return String(Math.round(100*x)/100).replace('.','{,}');
  for(let d=3;d<=1000;d++)if(Math.abs(x*d-Math.round(x*d))<1e-8)return (x<0?'-':'')+T`\dfrac{${Math.abs(Math.round(x*d))}}{${d}}`;
  throw Error('Valore non razionale '+x);
 };
 const un=u=>u?T`\,\mathrm{${u}}`:'';
 const s=(lv,testo,nomi,righe,uscita,calcolo,legge,formula,nota,verifica)=>{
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
    guida(testo,[...linea,...[legge].flat(),res+'='+simboli,res+'='+(u?'\\left('+numeri+'\\right)'+un(u):numeri),verifica,r],nota);
   }else es(lv,linea.length===1?linea[0]:T`\begin{gathered}${linea.join(T`\\`)}\end{gathered}`,r);
  });
 };
 const m=t=>abbina('Corpi rigidi di peso trascurabile, vincoli lisci bilaterali. Sono positivi i versi verso destra, verso l’alto e antiorario.|Assume rigid bodies of negligible weight and frictionless bilateral constraints. Rightward, upward and counterclockwise are positive.|Cuerpos rígidos de peso despreciable y vínculos lisos bilaterales. Son positivos los sentidos hacia la derecha, hacia arriba y antihorario.',t);
 const M=T`\mathcal{M}:kN\,m`,MA=T`M_A:kN\,m`,L='L:m',a='a:m',b='b:m',F='F:kN',P='P:kN',q='q:kN/m',h='h:m';
 const dati=(...x)=>x.join(' ');
 const VA='V_A:kN', VB='V_B:kN', HA='H_A:kN', HB='H_B:kN';
 const trave={nodi:'A,0,0;B,6,0',aste:'A-B',vincoli:'A,cerniera;B,carrello',quote:'A,B,L,1'};
 const pezzi={nodi:'A,0,0;C,2.5,0,-;B,6,0',etichette:'2.25,-0.28,C',aste:'A-C;C-B',vincoli:trave.vincoli,quote:'A,C,a,1;C,B,b,1'};
 const rette='A,B,0.65,0.65,q',tri='A,B,0,1.3,q',mom='B,1,ℳ',forza='B,0,-1.6,F',fc='C,0,-1.5,F';


 parte('poli','Travi appoggiate e scelta del polo|Simply supported beams and moment centers|Vigas apoyadas y elección del polo',['equazioni-cardinali','scelta-dei-poli','segno-delle-reazioni']);
 const app=t=>m(abbina('La trave orizzontale è incernierata in $A$ e ha un carrello a reazione verticale in $B$.|The horizontal beam has a pin at $A$ and a roller with vertical reaction at $B$.|La viga horizontal tiene una articulación en $A$ y un rodillo de reacción vertical en $B$.',t).join('|'));
 schema({...pezzi,forze:fc});
 s(1,app('Una forza $F$ scende in $C$. Calcola $V_B$.|A force $F$ acts downward at $C$. Find $V_B$.|Una fuerza $F$ actúa hacia abajo en $C$. Halla $V_B$.'),
 dati(a,b,F),'2 3 15;3 5 24;4 3 21;5 4 18;2 4 12;3 2 20;3 4 14',VB,(a,b,f)=>f*a/(a+b),
 T`\begin{cases}(a+b)V_B-aF=0\\V_A+V_B=F\end{cases}`,
 T`\dfrac{@1\cdot @3}{@1+@2}`,
 T`Prendendo i momenti in $A$ si eliminano le due componenti della cerniera. Il carrello spinge verso l’alto. Dal bilancio verticale la cerniera fornisce i restanti $8\,\mathrm{kN}$. Il controllo usa il polo $B$.|Taking moments about $A$ eliminates both pin components. The roller pushes upward. Vertical balance assigns the remaining $8\,\mathrm{kN}$ to the pin. Check by taking moments about $B$.|Al tomar momentos respecto a $A$ se eliminan ambas componentes de la articulación. El rodillo empuja hacia arriba. El equilibrio vertical asigna los $8\,\mathrm{kN}$ restantes a la articulación. Se comprueba respecto a $B$.`,
 T`\sum M_B=(-7\cdot8+4\cdot14)\,\mathrm{kN\,m}=0`);
 schema({...pezzi,carichi:'C,B,0.65,0.65,q'});
 s(2,app('Un carico uniforme $q$ scende solo su $CB$. Calcola $V_A$.|A uniform load $q$ acts downward only on $CB$. Find $V_A$.|Una carga uniforme $q$ actúa hacia abajo solo en $CB$. Halla $V_A$.'),
 dati(a,b,q),'3 3 8;2 6 4;4 2 9;3 2 5;2 4 6;4 4 7',VA,(a,b,q)=>q*b*b/(2*(a+b)));
 schema({...trave,forze:'3 0,1,-1.333,F'});
 s(2,app(T`In mezzeria agisce $F$ parallela e concorde a $(3,-4)$. Ricava $H_A$.|At midspan $F$ acts in the direction $(3,-4)$. Find $H_A$.|En el centro del vano actúa $F$ en el sentido $(3,-4)$. Halla $H_A$.`),
 dati(L,F),'5 15;4 25;7 35;6 45;8 55;9 65',HA,(l,f)=>-3*f/5);
 schema({...pezzi,forze:fc,coppie:'4.5 0,1,ℳ'});
 s(3,app(T`Con la forza $F$ verso il basso in $C$, quale coppia antioraria $\mathcal M$ dà la reazione $V_A$ indicata?|With $F$ downward at $C$, which counterclockwise couple $\mathcal M$ gives the specified reaction $V_A$?|Con $F$ hacia abajo en $C$, ¿qué par antihorario $\mathcal M$ produce la reacción $V_A$ indicada?`),
 dati(a,b,F,VA),'2 4 18 14;3 5 16 15;5 2 21 9;4 3 14 10;2 6 8 9;5 4 9 6;3 4 14 10',M,(a,b,f,v)=>(a+b)*v-b*f,
 T`\begin{cases}-(a+b)V_A+bF+\mathcal M=0\\V_B=F-V_A\end{cases}`,
 T`(@1+@2)\cdot @4-@2\cdot @3`,
 T`Rispetto a $B$ la forza applicata dà momento antiorario e la reazione sinistra momento orario. La coppia richiesta è positiva. Con $V_B=4\,\mathrm{kN}$ verso l’alto verifichiamo i momenti in $A$.|About $B$ the applied force acts counterclockwise and the left reaction clockwise. The required couple is positive. With $V_B=4\,\mathrm{kN}$ upward we check moments about $A$.|Respecto a $B$ la fuerza aplicada gira en sentido antihorario y la reacción izquierda en sentido horario. El par pedido es positivo. Con $V_B=4\,\mathrm{kN}$ hacia arriba comprobamos los momentos en $A$.`,
 T`\sum M_A=(7\cdot4-3\cdot14+14)\,\mathrm{kN\,m}=0`);

 parte('mensole','Mensole e coppie applicate|Cantilevers and applied couples|Voladizos y pares aplicados',['diagramma-di-corpo-libero','coppie-concentrate','verifica-equilibrio']);
 const mens={...trave,vincoli:'A,incastro,180'},mensD={...pezzi,vincoli:mens.vincoli};
 const inc=t=>m(abbina('La mensola orizzontale è incastrata in $A$.|The horizontal cantilever is fixed at $A$.|El voladizo horizontal está empotrado en $A$.',t).join('|'));
 schema({...mensD,forze:fc+';B,0,1.3,P',quote:'A,C,a,1.85;C,B,b,1.85'});
 s(1,inc('Con $F$ verso il basso in $C$ e $P$ verso l’alto in $B$ calcola $V_A$.|With $F$ downward at $C$ and $P$ upward at $B$ find $V_A$.|Con $F$ hacia abajo en $C$ y $P$ hacia arriba en $B$ halla $V_A$.'),
 dati(a,b,F,P),'3 2 8 9;4 4 12 5;2 3 7 11;3 4 15 15;4 2 16 8;5 3 13 3',VA,(a,b,f,p)=>f-p);
 schema({...mensD,forze:fc,coppie:mom});
 s(2,inc(T`Con $F$ verso il basso in $C$ e la coppia antioraria $\mathcal M$ in $B$, trova $M_A$.|With $F$ downward at $C$ and a counterclockwise couple $\mathcal M$ at $B$, find $M_A$.|Con $F$ hacia abajo en $C$ y el par antihorario $\mathcal M$ en $B$, halla $M_A$.`),
 dati(a,b,F,M),'2 4 8 20;3 3 7 10;5 2 6 12;4 2 10 40;3 4 15 24;6 2 4 28;3 2 6 22',MA,(a,b,f,c)=>a*f-c,
 T`\begin{cases}V_A=F\\ M_A-aF+\mathcal M=0\end{cases}`,T`@1\cdot @3-@4`,
 T`La forza genera un momento orario. La coppia applicata entra con lo stesso valore per ogni polo. Prevale quest’ultima e l’incastro reagisce in senso orario. Controlliamo i momenti in $C$.|The force produces a clockwise moment. The applied couple has the same value about any point. It dominates, so the support reacts clockwise. Check moments about $C$.|La fuerza genera un momento horario. El par aplicado tiene el mismo valor respecto a cualquier polo. Predomina este último y el empotramiento reacciona en sentido horario. Comprobamos los momentos en $C$.`,
 T`\sum M_C=(-4-3\cdot6+22)\,\mathrm{kN\,m}=0`);
 schema({...mens,carichi:rette,forze:forza});
 s(2,inc('Il carico uniforme $q$ su tutta la mensola e $F$ in $B$ sono diretti in basso. Calcola $M_A$.|A uniform load $q$ over the full cantilever and $F$ at $B$ act downward. Find $M_A$.|La carga uniforme $q$ en todo el voladizo y $F$ en $B$ actúan hacia abajo. Calcula $M_A$.'),
 dati(L,q,F),'3 2 9;4 5 8;5 3 12;7 2 10;6 4 7;8 1.5 6',MA,(l,q,f)=>l*(f+q*l/2));
 schema({...mensD,carichi:'C,B,0.7,0.7,q',coppie:'1.2 0,1,ℳ'});
 s(3,inc(T`Un carico uniforme $q$ scende su $CB$. Quale coppia antioraria $\mathcal M$ annulla la reazione di momento?|A uniform load $q$ acts downward on $CB$. Which counterclockwise couple $\mathcal M$ makes the support moment zero?|Una carga uniforme $q$ actúa hacia abajo en $CB$. ¿Qué par antihorario $\mathcal M$ anula el momento de reacción?`),
 dati(a,b,q),'2 3 5;4 3 2;3 4 5;5 2 7;3 5 2.5;2 2 6;2 4 3',M,(a,b,q)=>q*b*(a+b/2),
 T`\begin{cases}V_A=qb\\0=\mathcal M-qb\left(a+\dfrac{b}{2}\right)\end{cases}`,T`@3\cdot @2\left(@1+\dfrac{@2}{2}\right)`,
 T`La risultante del carico passa a metà del tratto caricato. Con momento reattivo nullo, la coppia antioraria bilancia da sola il momento del carico rispetto ad $A$. La reazione verticale sale. Verifichiamo in $B$.|The load resultant passes through the middle of the loaded segment. With zero support moment the counterclockwise couple alone balances the load moment about $A$. The vertical reaction acts upward. Check about $B$.|La resultante pasa por el centro del tramo cargado. Con momento de reacción nulo el par antihorario equilibra por sí solo el momento de la carga respecto a $A$. La reacción vertical apunta hacia arriba. Comprobamos en $B$.`,
 T`\sum M_B=(-6\cdot12+2\cdot12+48)\,\mathrm{kN\,m}=0`);

 parte('sbalzi','Sbalzi e inversione delle reazioni|Overhangs and reversal of reactions|Voladizos e inversión de las reacciones',['segno-delle-reazioni','scelta-dei-poli','risultante-carico-distribuito']);
 const sb={nodi:'A,0,0;B,5,0;C,7,0',aste:'A-B;B-C',vincoli:trave.vincoli,quote:'A,B,L,1;B,C,b,1'};
 const fuori=t=>app(abbina('Lo sbalzo $BC$ è a destra.|The overhang $BC$ is on the right.|El voladizo $BC$ está a la derecha.',t).join('|'));
 schema({...sb,forze:fc});
 s(1,fuori('Per $F$ in giù in $C$ trova $V_A$.|For $F$ downward at $C$ find $V_A$.|Para $F$ hacia abajo en $C$ halla $V_A$.'),
 dati(L,b,F),'6 2 15;8 3 12;4 2 13;7 2 21;5 3 10;9 3 18;6 3 16',VA,(l,b,f)=>-b*f/l,
 T`\begin{cases}-LV_A-bF=0\\ V_B=F-V_A\end{cases}`,T`-\dfrac{@2\cdot @3}{@1}`,
 T`Rispetto a $B$ il carico sullo sbalzo dà momento orario. La cerniera a sinistra reagisce verso il basso, possibilità ammessa dal vincolo bilaterale. Il carrello spinge verso l’alto con $24\,\mathrm{kN}$.|About $B$ the overhang load acts clockwise. The left pin reacts downward, which a bilateral support allows. The roller pushes up with $24\,\mathrm{kN}$.|Respecto a $B$ la carga del voladizo gira en sentido horario. La articulación izquierda reacciona hacia abajo, lo que permite el vínculo bilateral. El rodillo empuja hacia arriba con $24\,\mathrm{kN}$.`,
 T`\sum M_A=(6\cdot24-9\cdot16)\,\mathrm{kN\,m}=0`);
 schema({...sb,carichi:'B,C,0.6,0.6,q'});
 s(2,fuori('Con $q$ uniforme verso il basso solo sullo sbalzo, calcola $V_B$.|With a uniform downward $q$ on the overhang alone, find $V_B$.|Con $q$ uniforme hacia abajo solo en el voladizo, halla $V_B$.'),
 dati(L,b,q),'6 3 4;5 2 10;8 4 3;4 2 6;9 3 8;6 2 9',VB,(l,b,q)=>q*b*(1+b/(2*l)));
 schema({...sb,forze:fc+';2.5 0,0,-1.5,P',punti:'2.5,0,D,pieno'});
 s(2,fuori('Scendono $P$ nel punto medio $D$ di $AB$ e $F$ in $C$. Trova $V_A$.|Loads $P$ at the midpoint $D$ of $AB$ and $F$ at $C$ act downward. Find $V_A$.|Actúan hacia abajo $P$ en el punto medio $D$ de $AB$ y $F$ en $C$. Halla $V_A$.'),
 dati(L,b,P,F),'8 3 16 24;5 2 12 10;6 3 7 11;9 3 12 18;4 2 13 9;7 3 8 14',VA,(l,b,p,f)=>p/2-b*f/l);
 schema({...sb,nodi:'A,0,0;B,5,0,-;C,7,0',etichette:'5.38,0.28,B',carichi:rette,forze:fc});
 s(3,fuori('Agiscono verso il basso $q$ uniforme su $AB$ e $F$ in $C$. Quale lunghezza $b$ annulla $V_A$?|A uniform load $q$ on $AB$ and $F$ at $C$ act downward. Which length $b$ makes $V_A$ zero?|Actúan hacia abajo $q$ uniforme en $AB$ y $F$ en $C$. ¿Qué longitud $b$ anula $V_A$?'),
 dati(L,q,F),'4 3 12;5 4 20;6 2 12;8 3 24;7 2 14;6 5 30;8 2 16','b:m',(l,q,f)=>q*l*l/(2*f),
 T`\begin{cases}qL\cdot\dfrac{L}{2}-Fb=0\\V_B=qL+F\end{cases}`,
 T`\dfrac{@2\cdot @1^2}{2\cdot @3}`,
 T`I carichi devono bilanciarsi in rotazione attorno al carrello perché la reazione verticale sinistra è nulla. La risultante del carico uniforme passa in mezzeria. Il carrello sostiene l’intero carico verso l’alto.|The loads must balance in rotation about the roller because the left vertical reaction is zero. The uniform load acts through midspan. The roller supports the entire load with an upward reaction.|Las cargas deben equilibrarse en rotación respecto al rodillo porque la reacción vertical izquierda es nula. La resultante de la carga uniforme pasa por el centro del vano. El rodillo sostiene toda la carga con una reacción ascendente.`,
 T`\sum M_A=(8\cdot32-4\cdot16-12\cdot16)\,\mathrm{kN\,m}=0`);

 parte('variabili','Carichi triangolari e trapezoidali|Triangular and trapezoidal loads|Cargas triangulares y trapezoidales',['risultante-carico-distribuito','forme-equivalenti','verifica-equilibrio']);
 schema({...trave,carichi:tri});
 s(1,app('Il carico verso il basso cresce linearmente da zero in $A$ a $q$ in $B$. Trova $V_B$.|The downward load increases linearly from zero at $A$ to $q$ at $B$. Find $V_B$.|La carga descendente crece linealmente desde cero en $A$ hasta $q$ en $B$. Halla $V_B$.'),
 dati(L,q),'5 9;7 6;8 12;4 7.5;9 4;3 11',VB,(l,q)=>l*q/3);
 schema({...pezzi,carichi:'A,C,1,0,q'});
 s(2,app('Il carico verso il basso decresce linearmente da $q$ in $A$ a zero in $C$. Il tratto $CB$ è scarico. Trova $V_A$.|The downward load decreases linearly from $q$ at $A$ to zero at $C$. Segment $CB$ is unloaded. Find $V_A$.|La carga descendente decrece linealmente desde $q$ en $A$ hasta cero en $C$. El tramo $CB$ queda sin carga. Halla $V_A$.'),
 dati(a,b,q),'4 2 6;3 5 8;6 2 4;5 3 12;3 4 7;6 3 9;3 3 12',VA,(a,b,q)=>q*a/2*(1-a/(3*(a+b))),
 T`Q=\dfrac{qa}{2},\qquad (a+b)V_A=Q\left(a+b-\dfrac{a}{3}\right)`,T`\dfrac{@3\cdot @1}{2}\left(1-\dfrac{@1}{3(@1+@2)}\right)`,
 T`Il baricentro del triangolo dista un terzo del tratto caricato da $A$. I momenti rispetto a $B$ fissano la reazione sinistra verso l’alto. Dal bilancio verticale restano $3\,\mathrm{kN}$ verso l’alto a destra.|The triangle’s centroid lies one third of the loaded length from $A$. Moments about $B$ give the upward left reaction. Vertical balance leaves $3\,\mathrm{kN}$ upward at the right.|El centroide del triángulo está a un tercio del tramo cargado desde $A$. Los momentos respecto a $B$ dan la reacción izquierda hacia arriba. El equilibrio vertical deja $3\,\mathrm{kN}$ hacia arriba a la derecha.`,
 T`\sum M_A=(6\cdot3-18\cdot1)\,\mathrm{kN\,m}=0`);
 const trap={...trave,carichi:'A,B,0.5,1.3,q',etichette:'0,1.1,q_A;6,1.9,q_B'};
 const lin=t=>app(abbina('Il carico discendente varia linearmente da $q_A$ a $q_B$.|The downward load varies linearly from $q_A$ to $q_B$.|La carga descendente varía linealmente de $q_A$ a $q_B$.',t).join('|'));
 const QA='q_A:kN/m',QB='q_B:kN/m';
 schema(trap);
 s(2,lin('Calcola $V_B$.|Find $V_B$.|Halla $V_B$.'),dati(L,QA,QB),'8 2 5;6 4 7;9 3 8;4 3 6;5 2 8;7 4 10',VB,(l,x,y)=>l*(x+2*y)/6);
 schema(trap);
 s(3,lin('Dalla reazione misurata $V_A$ ricava $q_B$.|Use the measured reaction $V_A$ to find $q_B$.|Usa la reacción medida $V_A$ para calcular $q_B$.'),
 dati(L,QA,VA),'8 2 16;6 3 14;9 2 15;4 4 12;5 2 10;7 3 14;6 4 18',QB,(l,x,v)=>6*v/l-2*x,
 T`LV_A=q_AL\dfrac{L}{2}+(q_B-q_A)\dfrac{L}{2}\dfrac{L}{3}`,T`\dfrac{6\cdot @3}{@1}-2\cdot @2`,
 T`Scomponiamo il trapezio in un rettangolo e un triangolo crescente. I loro bracci rispetto a $B$ sono metà e un terzo della luce. La risultante complessiva vale $42\,\mathrm{kN}$ verso il basso. La reazione destra vale quindi $24\,\mathrm{kN}$ verso l’alto.|Split the trapezoid into a rectangle and a rising triangle. Their arms about $B$ are one half and one third of the span. The resultant is $42\,\mathrm{kN}$ downward, so the right reaction is $24\,\mathrm{kN}$ upward.|Separamos el trapecio en un rectángulo y un triángulo creciente. Sus brazos respecto a $B$ son la mitad y un tercio del vano. La resultante vale $42\,\mathrm{kN}$ hacia abajo y la reacción derecha vale $24\,\mathrm{kN}$ hacia arriba.`,
 T`\sum M_A=(6\cdot24-24\cdot3-18\cdot4)\,\mathrm{kN\,m}=0`);

 parte('inclinazioni','Appoggi inclinati e falde|Inclined supports and rafters|Apoyos inclinados y faldones',['appoggio-inclinato','reazioni-dei-vincoli','carichi-su-aste-inclinate']);
 const obliq={...trave,vincoli:'A,cerniera;B,carrello,233.13',forze:'3 0,0,-1.5,F'};
 const falda={nodi:'A,0,0;B,4,3',aste:'A-B',vincoli:trave.vincoli,quote:'A,4 0,a,1;4 0,B,h,1'};
 schema(obliq);
 s(1,m('La trave orizzontale è incernierata in $A$. Il carrello in $B$ reagisce lungo $(3,4)$. Con $F$ in giù in mezzeria calcola $H_A$.|The horizontal beam is pinned at $A$. The roller at $B$ reacts along $(3,4)$. With $F$ downward at midspan find $H_A$.|La viga horizontal está articulada en $A$. El rodillo en $B$ reacciona según $(3,4)$. Con $F$ hacia abajo en el centro del vano halla $H_A$.'),
 dati(L,F),'6 12;5 16;7 24;4 28;9 32;8 36;5 20',HA,(l,f)=>-3*f/8,
 T`\begin{cases}LV_B=FL\cdot\dfrac{1}{2}\\4H_B=3V_B\\H_A+H_B=0\end{cases}`,
 T`-\dfrac{3\cdot @2}{8}`,
 T`Il momento in $A$ determina la componente verticale destra. Dalla normale al piano ricaviamo la componente orizzontale del carrello. La cerniera reagisce a sinistra e, per equilibrio verticale, verso l’alto con $10\,\mathrm{kN}$.|Moments about $A$ determine the vertical component on the right. The normal to the surface gives the roller’s horizontal component. The pin reacts leftward and, by vertical balance, upward with $10\,\mathrm{kN}$.|El momento respecto a $A$ fija la componente vertical derecha. De la normal al plano obtenemos la componente horizontal del rodillo. La articulación reacciona hacia la izquierda y, por equilibrio vertical, hacia arriba con $10\,\mathrm{kN}$.`,
 T`\sum M_B=(-5\cdot10+2{,}5\cdot20)\,\mathrm{kN\,m}=0`);
 schema({...pezzi,vincoli:'A,cerniera;B,pendolo,306.87',forze:fc});
 s(2,m('La trave orizzontale ha una cerniera in $A$ e una biella in $B$. Per $F$ in giù in $C$ calcola la reazione $R_B$ positiva nel verso $(-3,4)$ della biella.|The horizontal beam has a pin at $A$ and a link at $B$. For $F$ downward at $C$ find the reaction $R_B$ positive in the link direction $(-3,4)$.|La viga horizontal tiene una articulación en $A$ y una biela en $B$. Para $F$ hacia abajo en $C$ halla la reacción $R_B$ positiva en el sentido $(-3,4)$ de la biela.'),
 dati(a,b,F),'3 3 16;4 2 12;5 3 16;2 5 28;4 4 20;6 3 24','R_B:kN',(a,b,f)=>5*f*a/(4*(a+b)));
 schema({...falda,carichi:rette});
 const tetto=t=>m(abbina('La falda è incernierata in $A$ e appoggiata in $B$ su un carrello a reazione verticale.|The rafter is pinned at $A$ with a roller giving a vertical reaction at $B$.|El faldón tiene una articulación en $A$ y un rodillo de reacción vertical en $B$.',t).join('|'));
 s(2,tetto('Il carico $q$ verso il basso è uniforme per metro di falda. Trova $V_A$.|The downward load $q$ is uniform per meter of sloping length. Find $V_A$.|La carga descendente $q$ es uniforme por metro de longitud inclinada. Halla $V_A$.'),
 dati(a,h,q),'4 3 6;3 4 5;8 6 3;6 8 4;4.8 3.6 6;6.4 4.8 5',VA,(a,h,q)=>q*Math.hypot(a,h)/2);
 schema({...falda,carichi:'A,B,0.8,0.8,q,306.87'});
 s(3,tetto('Una pressione lineare uniforme $q$ per metro di falda è normale alla falda, verso destra e in basso. Calcola $V_B$. Il disegno è schematico.|A uniform line load $q$ per meter of rafter acts normal to it, downward and to the right. Find $V_B$. The diagram is schematic.|Una carga uniforme $q$ por metro de faldón actúa normal al mismo, hacia la derecha y abajo. Halla $V_B$. El dibujo es esquemático.'),
 dati(a,h,q),'4 3 8;8 6 4;6 4.5 3.2;4.8 3.6 4;3.2 2.4 6;6.4 4.8 2;4 3 4',VB,(a,h,q)=>q*(a*a+h*h)/(2*a),
 T`\ell^2=a^2+h^2,\quad aV_B=q\ell\cdot\dfrac{\ell}{2}`,
 T`\dfrac{@3(@1^2+@2^2)}{2\cdot @1}`,
 T`Il carico risultante è normale all’asta e ha braccio pari a metà della lunghezza reale. La reazione destra sale. Le componenti del carico sono $(12,-16)\,\mathrm{kN}$, quindi quelle della cerniera sono $(-12,3{,}5)\,\mathrm{kN}$. Controlliamo in $B$.|The resultant acts normal to the bar with a lever arm equal to half its true length. The right reaction acts upward. The load components are $(12,-16)\,\mathrm{kN}$, so the pin components are $(-12,3{,}5)\,\mathrm{kN}$. Check about $B$.|La resultante es normal a la barra y su brazo es la mitad de la longitud real. La reacción derecha apunta hacia arriba. Las componentes de la carga son $(12,-16)\,\mathrm{kN}$, por lo que las de la articulación son $(-12,3{,}5)\,\mathrm{kN}$. Comprobamos en $B$.`,
 T`\sum M_B=(-4\cdot3{,}5-3\cdot12+50)\,\mathrm{kN\,m}=0`);

 parte('telai','Telai a ginocchio e portali rigidi|L-shaped frames and rigid portals|Pórticos en L y pórticos rígidos',['trave-ad-asse-spezzato','indipendenza-dal-polo','verifica-equilibrio']);
 const gin={nodi:'A,0,0;C,0,3;B,5,3',aste:'A-C;C-B',quote:'A,5 0,L,1;A,C,h,-1.2',vincoli:trave.vincoli};
 const port={...gin,nodi:'A,0,0;C,0,3;D,5,3;B,5,0',aste:'A-C;C-D;D-B'};
 const lato='C,1.4,0,F';
 schema({...gin,vincoli:'A,cerniera;B,carrello,0',forze:'2.5 3,0,-1.5,F'});
 s(1,m('Nel telaio a ginocchio la cerniera è in $A$ e il carrello scorre su parete verticale in $B$. Per $F$ verso il basso nel punto medio di $CB$ trova $H_B$.|The L-shaped frame has a pin at $A$ and a roller on a vertical wall at $B$. For $F$ downward at the midpoint of $CB$ find $H_B$.|El pórtico en L tiene una articulación en $A$ y un rodillo sobre pared vertical en $B$. Para $F$ hacia abajo en el centro de $CB$ halla $H_B$.'),
 dati(L,h,F),'5 3 12;6 2 9;4 3 18;7 4 8;8 5 15;6 4 12;4 2 15',HB,(l,h,f)=>-l*f/(2*h),
 T`\begin{cases}-hH_B-F\dfrac{L}{2}=0\\H_A=-H_B\\V_A=F\end{cases}`,T`-\dfrac{@1\cdot @3}{2\cdot @2}`,
 T`La reazione della parete è orizzontale. Per equilibrare il momento orario in $A$ deve puntare a sinistra. La cerniera reagisce a destra e verso l’alto. Il controllo usa il polo $B$.|The wall reaction is horizontal. It must point left to balance the clockwise moment about $A$. The pin reacts rightward and upward. Check about $B$.|La reacción de la pared es horizontal. Debe apuntar a la izquierda para equilibrar el momento horario respecto a $A$. La articulación reacciona hacia la derecha y arriba. Comprobamos en $B$.`,
 T`\sum M_B=(2\cdot15-4\cdot15+2\cdot15)\,\mathrm{kN\,m}=0`);
 schema({...gin,nodi:'A,0,0;C,0,3,-;B,5,3',etichette:'0.3,2.7,C',quote:'A,5 0,L,1;5 0,B,h,1',forze:lato,carichi:'C,B,0.6,0.6,q'});
 s(2,m('La squadra è incernierata in $A$ e il carrello in $B$ reagisce verticalmente. Per $F$ verso destra in $C$ e $q$ uniforme in basso su $CB$ trova $V_A$.|The frame is pinned at $A$ and the roller at $B$ reacts vertically. For $F$ rightward at $C$ and a uniform downward $q$ on $CB$ find $V_A$.|La escuadra está articulada en $A$ y el rodillo en $B$ reacciona verticalmente. Para $F$ hacia la derecha en $C$ y $q$ uniforme hacia abajo en $CB$ halla $V_A$.'),
 dati(L,h,F,q),'4 3 8 2;6 4 9 2;8 4 6 5;5 4 15 4;6 3 12 3;4 4 6 7',VA,(l,h,f,q)=>q*l/2-f*h/l);
 const corn=t=>m(abbina('Il portale a nodi rigidi ha una cerniera in $A$ e un carrello a reazione verticale in $B$.|The rigid-jointed portal has a pin at $A$ and a roller with vertical reaction at $B$.|El pórtico de nudos rígidos tiene una articulación en $A$ y un rodillo de reacción vertical en $B$.',t).join('|'));
 schema({...port,carichi:'A,C,0.7,0.7,p,0'});
 s(2,corn('La spinta uniforme $p$ verso destra agisce su $AC$. Trova $V_B$.|Uniform pressure $p$ acts rightward on $AC$. Find $V_B$.|El empuje uniforme $p$ actúa hacia la derecha en $AC$. Halla $V_B$.'),
 dati(L,h,'p:kN/m'),'5 4 5;8 6 6;6 3 4;4 2 8;7 3 7;6 4 9',VB,(l,h,p)=>p*h*h/(2*l));
 schema({...port,nodi:'A,0,0;C,0,3,-;D,5,3,-;B,5,0',etichette:'0.3,2.7,C;4.6,2.55,D',quote:'A,B,L,1;B,D,h,1',forze:lato,coppie:'D,1,ℳ',carichi:'C,D,0.6,0.6,q'});
 s(3,corn(T`Oltre a $F$ verso destra in $C$ agiscono $q$ uniforme in giù su $CD$ e una coppia antioraria $\mathcal M$ in $D$. Trova $V_B$.|Along with $F$ to the right at $C$, a uniform $q$ acts downward on $CD$ and a counterclockwise couple $\mathcal M$ acts at $D$. Find $V_B$.|Además de $F$ hacia la derecha en $C$ actúan $q$ uniforme hacia abajo en $CD$ y un par antihorario $\mathcal M$ en $D$. Halla $V_B$.`),
 dati(L,h,F,q,M),'4 2 8 3 12;6 3 14 2 18;8 4 9 3 24;5 3 10 2 60;6 4 7 6 40;4 3 8 4 56;6 3 8 4 12',VB,(l,h,f,q,c)=>q*l/2+(h*f-c)/l,
 T`LV_B-hF-qL\dfrac{L}{2}+\mathcal M=0`,
 T`\dfrac{@4\cdot @1}{2}+\dfrac{@2\cdot @3-@5}{@1}`,
 T`I due carichi generano momenti orari in $A$. La coppia applicata li contrasta, riducendo la reazione verso l’alto del carrello. Per equilibrio verticale la cerniera fornisce $10\,\mathrm{kN}$ verso l’alto. Verifichiamo in $B$.|Both loads produce clockwise moments about $A$. The applied couple opposes them and reduces the upward roller reaction. Vertical balance gives $10\,\mathrm{kN}$ upward at the pin. Check about $B$.|Ambas cargas producen momentos horarios en $A$. El par aplicado se opone a ellos y reduce la reacción ascendente del rodillo. Por equilibrio vertical la articulación aporta $10\,\mathrm{kN}$ hacia arriba. Comprobamos en $B$.`,
 T`\sum M_B=(-6\cdot10-3\cdot8+3\cdot24+12)\,\mathrm{kN\,m}=0`);
}
