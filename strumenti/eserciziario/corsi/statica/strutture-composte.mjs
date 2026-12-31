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

 const pref=(a,t)=>m(abbina(a,t).join('|'));
 const cern={nodi:'A,0,0;C,3,0,-;B,8,0',etichette:'2.62,0.42,C',aste:'A-C;C-B',vincoli:'A,incastro,180;B,carrello',cerniere:'C',quote:'A,C,a,1;C,B,b,1'};
 const YC='Y_C:kN',XC='X_C:kN',c='c:m',d='d:m';
 const fdx='5.5 0,0,-1.7,F',qdx='C,B,0.7,0.7,q',qsx='A,C,0.7,0.7,q';
 parte('cerniera','Azioni nella cerniera interna|Forces at an internal hinge|Fuerzas en la articulación interna',['forze-nella-cerniera','equilibrio-dei-corpi','carico-nella-cerniera']);
 const ger=t=>pref(T`La mensola $AC$ regge la campata $CB$ con carrello a reazione verticale in $B$. Le componenti $X_C,Y_C$ agiscono sul corpo di destra.|The cantilever $AC$ supports span $CB$ with a vertical reaction at roller $B$. Components $X_C,Y_C$ act on the right body.|El voladizo $AC$ sostiene el vano $CB$ con reacción vertical del rodillo en $B$. Las componentes $X_C,Y_C$ actúan sobre el cuerpo derecho.`,t);
 schema({...cern,forze:fdx});
 s(1,ger('Con $F$ in giù a metà di $CB$ calcola $Y_C$.|With $F$ downward halfway along $CB$ find $Y_C$.|Con $F$ hacia abajo en el centro de $CB$ halla $Y_C$.'),
 dati(a,b,F),'3 5 18;2 4 21;3 4 15;4 6 19;2 6 24;5 4 17;2 5 16',YC,(a,b,f)=>f/2,
 T`\begin{cases}-bY_C+F\dfrac{b}{2}=0\\V_B=F-Y_C\end{cases}`,
 T`\dfrac{@3}{2}`,
 T`Isoliamo la campata e scegliamo $B$ come polo per eliminare il carrello. La cerniera spinge la campata verso l’alto e la mensola verso il basso. Verifichiamo la rotazione della campata in $C$.|Isolate the span and use $B$ as moment center to eliminate the roller. The hinge pushes the span upward and the cantilever downward. Check span moments about $C$.|Aislamos el vano y tomamos $B$ como polo para eliminar el rodillo. La articulación empuja el vano hacia arriba y el voladizo hacia abajo. Comprobamos los momentos del vano en $C$.`,
 T`\sum M_C=(5\cdot8-2{,}5\cdot16)\,\mathrm{kN\,m}=0`);
 schema({...cern,forze:'5.5 0,1.2,-1.6,F'});
 s(2,ger('Una forza $F$ parallela e concorde a $(3,-4)$ agisce a metà di $CB$. Calcola $X_C$.|A force $F$ in the direction $(3,-4)$ acts halfway along $CB$. Find $X_C$.|Una fuerza $F$ en el sentido $(3,-4)$ actúa en el centro de $CB$. Halla $X_C$.'),
 dati(a,b,F),'3 4 20;2 5 25;4 4 30;2 6 15;3 6 35;5 3 10',XC,(a,b,f)=>-3*f/5);
 schema({...cern,carichi:qdx,forze:'C,0,-1.5,P'});
 s(2,ger('Agiscono verso il basso $q$ uniforme su $CB$ e $P$ applicata al corpo destro in $C$. Trova $Y_C$.|A uniform $q$ on $CB$ and $P$ applied to the right body at $C$ act downward. Find $Y_C$.|Actúan hacia abajo $q$ uniforme en $CB$ y $P$ aplicada al cuerpo derecho en $C$. Halla $Y_C$.'),
 dati(a,b,q,P),'3 5 2 6;2 6 3 8;4 5 4 12;5 4 2 10;2 3 6 15;4 4 5 8',YC,(a,b,q,p)=>q*b/2+p);
 schema({...cern,etichette:'2.35,0.32,C',forze:fdx,coppie:'C,1,ℳ'});
 s(3,ger(T`Oltre a $F$ in giù a metà di $CB$ agisce su $CB$ in $C$ una coppia antioraria $\mathcal M$. Trova $M_A$.|Besides $F$ downward halfway along $CB$, segment $CB$ receives at $C$ a counterclockwise couple $\mathcal M$. Find $M_A$.|Además de $F$ hacia abajo en el centro de $CB$, el tramo $CB$ recibe en $C$ un par antihorario $\mathcal M$. Halla $M_A$.`),
 dati(a,b,F,M),'2 4 8 20;3 6 12 18;4 3 10 12;2 5 16 15;5 4 20 12;3 4 8 8;3 4 12 8',MA,(a,b,f,t)=>a*(f/2+t/b),
 T`\begin{cases}bY_C=F\dfrac{b}{2}+\mathcal M\\M_A=aY_C\end{cases}`,
 T`@1\left(\dfrac{@3}{2}+\dfrac{@4}{@2}\right)`,
 T`I momenti in $B$ danno una forza di $8\,\mathrm{kN}$ verso l’alto sulla campata. La cerniera trasmette alla mensola la forza opposta. L’incastro reagisce in senso antiorario. Verifichiamo l’insieme con $V_B=4\,\mathrm{kN}$.|Moments about $B$ give $8\,\mathrm{kN}$ upward on the span. The hinge transfers the opposite force to the cantilever. The fixed end reacts counterclockwise. Check the assembly with $V_B=4\,\mathrm{kN}$.|Los momentos respecto a $B$ dan $8\,\mathrm{kN}$ hacia arriba en el vano. La articulación transmite al voladizo la fuerza opuesta. El empotramiento reacciona en sentido antihorario. Comprobamos el conjunto con $V_B=4\,\mathrm{kN}$.`,
 T`\sum M_A=(24+7\cdot4-5\cdot12+8)\,\mathrm{kN\,m}=0`);

 parte('portante','Trave Gerber con sbalzo portante|Gerber beam with supporting overhang|Viga Gerber con voladizo portante',['trave-gerber','trave-portante-e-portata','equazione-ausiliaria']);
 const sb={nodi:'A,0,0;B,4,0;C,6,0,-;D,10,0',etichette:'5.6,0.43,C',aste:'A-B;B-C;C-D',vincoli:'A,cerniera;B,carrello;D,carrello',cerniere:'C',quote:'A,B,a,1;B,C,b,1;C,D,c,1'};
 const su=t=>pref('La trave portante $ABC$ è incernierata in $A$ e sostiene $CD$ in $C$. I carrelli $B,D$ reagiscono in verticale.|The supporting beam $ABC$ is pinned at $A$ and carries $CD$ at $C$. Rollers $B,D$ react vertically.|La viga portante $ABC$ está articulada en $A$ y sostiene $CD$ en $C$. Los rodillos $B,D$ reaccionan verticalmente.',t);
 const qcd='C,D,0.8,0.8,q',fcd='8 0,0,-1.8,F',pab='2 0,0,-1.8,P';
 schema({...sb,carichi:qcd});
 s(1,su('Con carico uniforme $q$ in giù su $CD$, trova $V_D$.|For a uniform downward $q$ on $CD$ find $V_D$.|Con carga uniforme $q$ hacia abajo en $CD$ halla $V_D$.'),
 dati(a,b,c,q),'4 2 6 4;3 1 4 7;5 2 3 8;6 1 5 6;4 1 5 3;3 2 4 5','V_D:kN',(a,b,c,q)=>c*q/2);
 schema({...sb,forze:fcd});
 s(2,su('Per $F$ in giù a metà di $CD$ trova $V_A$.|For $F$ downward halfway along $CD$ find $V_A$.|Para $F$ hacia abajo en el centro de $CD$ halla $V_A$.'),
 dati(a,b,c,F),'4 1 5 16;5 2 4 20;3 2 6 15;4 2 3 14;6 2 4 18;4 1 3 12;4 2 4 16',VA,(a,b,c,f)=>-b*f/(2*a),
 T`Y_C=\dfrac{F}{2},\qquad -aV_A-bY_C=0`,
 T`-\dfrac{@2\cdot @4}{2\cdot @1}`,
 T`La campata di destra scarica metà della forza sullo sbalzo. Attorno a $B$ questa forza genera un momento orario. La cerniera sinistra reagisce verso il basso. Dalle traslazioni verticali risultano $V_B=12\,\mathrm{kN}$ e $V_D=8\,\mathrm{kN}$.|The right span transfers half the load to the overhang. About $B$ this force acts clockwise. The left pin reacts downward. Vertical balance gives $V_B=12\,\mathrm{kN}$ and $V_D=8\,\mathrm{kN}$.|El vano derecho transmite la mitad de la fuerza al voladizo. Respecto a $B$ esta fuerza produce un momento horario. La articulación izquierda reacciona hacia abajo. El equilibrio vertical da $V_B=12\,\mathrm{kN}$ y $V_D=8\,\mathrm{kN}$.`,
 T`\sum M_A=(4\cdot12+10\cdot8-8\cdot16)\,\mathrm{kN\,m}=0`);
 schema({...sb,carichi:'C,D,0,1.4,q'});
 s(2,su('Il carico in giù cresce linearmente da zero in $C$ a $q$ in $D$. Ricava $V_B$.|The downward load increases linearly from zero at $C$ to $q$ at $D$. Find $V_B$.|La carga descendente crece linealmente desde cero en $C$ hasta $q$ en $D$. Halla $V_B$.'),
 dati(a,b,c,q),'4 2 4 6;5 2 6 5;6 2 3 6;3 1 5 9;4 1 6 4;6 3 5 6',VB,(a,b,c,q)=>q*c*(a+b)/(6*a));
 schema({...sb,forze:pab,carichi:qcd});
 s(3,su('Un carico uniforme $q$ scende su $CD$. Quale forza $P$ in giù a metà di $AB$ annulla $V_A$?|A uniform load $q$ acts downward on $CD$. Which downward force $P$ halfway along $AB$ makes $V_A$ zero?|Una carga uniforme $q$ actúa hacia abajo en $CD$. ¿Qué fuerza $P$ hacia abajo en el centro de $AB$ anula $V_A$?'),
 dati(a,b,c,q),'4 2 4 3;3 2 5 6;6 1 4 9;5 2 5 5;4 1 3 8;5 1 4 5;4 2 4 5',P,(a,b,c,q)=>b*c*q/a,
 T`Y_C=\dfrac{qc}{2},\qquad P\dfrac{a}{2}-Y_C b=0`,
 T`\dfrac{@2\cdot @3\cdot @4}{@1}`,
 T`Quando la reazione sinistra si annulla, le due forze sulla portante devono avere momenti opposti rispetto a $B$. Entrambe puntano in basso. Si ottengono $V_B=20\,\mathrm{kN}$ e $V_D=10\,\mathrm{kN}$ verso l’alto.|With zero left reaction the two forces on the supporting beam must have opposite moments about $B$. Both point downward. This gives $V_B=20\,\mathrm{kN}$ and $V_D=10\,\mathrm{kN}$ upward.|Cuando la reacción izquierda se anula las dos fuerzas sobre la viga portante deben tener momentos opuestos respecto a $B$. Ambas apuntan hacia abajo. Se obtiene $V_B=20\,\mathrm{kN}$ y $V_D=10\,\mathrm{kN}$ hacia arriba.`,
 T`\sum M_A=(4\cdot20+10\cdot10-2\cdot10-8\cdot20)\,\mathrm{kN\,m}=0`);

 parte('sospesa','Campata sospesa fra due sbalzi|Span suspended between overhangs|Vano suspendido entre dos voladizos',['ordine-di-calcolo','equilibrio-dei-corpi','verifica-globale']);
 const sosp={nodi:'A,0,0;C,3,0,-;D,7,0,-;E,9,0;B,12,0',etichette:'2.6,0.45,C;7.4,0.45,D',aste:'A-C;C-D;D-E;E-B',vincoli:'A,incastro,180;E,carrello;B,carrello',cerniere:'C;D',quote:'A,C,a,1;C,D,b,1;D,E,c,1;E,B,d,1'};
 const ponte=t=>pref('La campata $CD$ è incernierata fra la mensola $AC$ e la trave $DEB$ con carrelli a reazione verticale. Il carico scende solo sulla campata.|Span $CD$ is pinned between cantilever $AC$ and beam $DEB$ on rollers with vertical reactions. Only the suspended span carries downward loading.|El vano $CD$ está articulado entre el voladizo $AC$ y la viga $DEB$ sobre rodillos de reacción vertical. Solo el vano suspendido tiene carga descendente.',t);
 const fs='5 0,0,-2,F',abcd=dati(a,b,c,d);
 schema({...sosp,forze:fs});
 s(1,ponte('Con $F$ in mezzeria trova $M_A$.|With $F$ at midspan find $M_A$.|Con $F$ en el centro del vano halla $M_A$.'),
 dati(abcd,F),'3 5 1 4 14;2 4 2 3 19;4 6 1 5 24;3 4 2 6 25;5 4 2 5 10;2 3 1 4 21;4 5 2 4 16',MA,(a,b,c,d,f)=>a*f/2,
 T`Y_C=\dfrac{F}{2},\qquad M_A-aY_C=0`,
 T`\dfrac{@1\cdot @5}{2}`,
 T`Per simmetria della sola campata sospesa la forza si divide a metà. Sulla mensola la metà sinistra punta verso il basso. L’incastro risponde con una coppia antioraria e $V_A=8\,\mathrm{kN}$ verso l’alto. Controlliamo la mensola in $C$.|Symmetry of the suspended span alone splits the load equally. The left share acts downward on the cantilever. Its fixed end supplies a counterclockwise couple and $V_A=8\,\mathrm{kN}$ upward. Check the cantilever about $C$.|Por simetría del vano suspendido la fuerza se divide por igual. En el voladizo izquierdo la fuerza apunta hacia abajo. El empotramiento aporta un par antihorario y $V_A=8\,\mathrm{kN}$ hacia arriba. Comprobamos el voladizo en $C$.`,
 T`\sum M_C=(32-4\cdot8)\,\mathrm{kN\,m}=0`);
 schema({...sosp,carichi:qcd});
 s(2,ponte('Con $q$ uniforme trova $V_B$.|For uniform $q$ find $V_B$.|Con $q$ uniforme halla $V_B$.'),
 dati(abcd,q),'3 4 1 4 8;4 5 2 5 6;2 6 2 4 7;5 4 1 3 9;3 6 2 3 5;2 4 2 4 4',VB,(a,b,c,d,q)=>-q*b*c/(2*d));
 schema({...sosp,carichi:'C,D,0,1.3,q'});
 s(2,ponte('Con carico lineare da zero in $C$ a $q$ in $D$ trova $V_E$.|For a linear load from zero at $C$ to $q$ at $D$ find $V_E$.|Con carga lineal desde cero en $C$ hasta $q$ en $D$ halla $V_E$.'),
 dati(abcd,q),'3 4 1 4 9;2 5 2 4 6;4 3 2 5 5;3 6 1 3 6;2 3 2 4 7;4 6 2 6 9','V_E:kN',(a,b,c,d,q)=>q*b*(c+d)/(3*d));
 schema({...sosp,forze:fs,carichi:qcd});
 s(3,ponte('Con $q$ uniforme e $F$ in mezzeria, quale sbalzo $c$ produce la reazione $V_B$ assegnata?|For uniform $q$ and $F$ at midspan, which overhang $c$ gives the specified reaction $V_B$?|Con $q$ uniforme y $F$ en el centro del vano, ¿qué voladizo $c$ produce la reacción $V_B$ dada?'),
 dati(b,d,q,F,VB),'4 3 3 12 -4;5 4 2 14 -6;6 3 4 12 -9;4 5 5 10 -6;3 4 6 10 -7;5 6 4 16 -9;4 4 4 8 -6',c,(b,d,q,f,v)=>-2*d*v/(q*b+f),
 T`W=\dfrac{qb+F}{2},\qquad cW+dV_B=0`,
 T`-\dfrac{2\cdot @2\cdot @5}{@3\cdot @1+@4}`,
 T`Lo sbalzo riceve la forza discendente $W$. Il carrello estremo reagisce verso il basso per bilanciare i momenti in $E$. L’altro carrello spinge verso l’alto con $18\,\mathrm{kN}$. Controlliamo la trave destra in $D$.|The overhang receives the downward force $W$. The end roller reacts downward to balance moments about $E$. The other roller pushes up with $18\,\mathrm{kN}$. Check the right beam about $D$.|El voladizo recibe la fuerza descendente $W$. El rodillo extremo reacciona hacia abajo para equilibrar los momentos en $E$. El otro rodillo empuja hacia arriba con $18\,\mathrm{kN}$. Comprobamos la viga derecha en $D$.`,
 T`\sum M_D=(2\cdot18-6\cdot6)\,\mathrm{kN\,m}=0`);

 parte('bielle','Pendoli e doppi pendoli interni|Single and paired internal links|Bielas internas simples y dobles',['pendolo-interno','doppio-pendolo-interno','equazione-ausiliaria-doppio-pendolo']);
 const dp={...cern,cerniere:'',interni:'C,doppio-pendolo,0'};
 const doppio=t=>pref('Il doppio pendolo a bielle orizzontali in $C$ collega la mensola $AC$ al tratto $CB$ con carrello a reazione verticale.|A pair of horizontal parallel links at $C$ connects cantilever $AC$ to segment $CB$ on a roller with vertical reaction.|Dos bielas horizontales paralelas en $C$ unen el voladizo $AC$ con el tramo $CB$ sobre un rodillo de reacción vertical.',t);
 schema({...dp,etichette:'2.4,0.52,C',carichi:qdx,forze:fdx});
 s(1,doppio('Scendono $q$ uniforme su $CB$ e $F$ nel suo punto medio. Calcola $V_B$.|Uniform $q$ on $CB$ and $F$ at its midpoint act downward. Find $V_B$.|Actúan hacia abajo $q$ uniforme en $CB$ y $F$ en su centro. Halla $V_B$.'),
 dati(a,b,q,F),'3 4 2 12;5 3 4 6;4 5 3 8;2 6 4 10;3 6 2 16;2 4 3 9',VB,(a,b,q,f)=>b*q+f);
 schema({...dp,etichette:'2.4,0.52,C',carichi:qdx});
 s(2,doppio('Per $q$ uniforme in giù su $CB$ ricava la coppia $M_C$ che il vincolo interno esercita sul tratto destro.|For a uniform downward $q$ on $CB$ find the couple $M_C$ exerted by the internal joint on the right segment.|Con $q$ uniforme hacia abajo en $CB$ halla el par $M_C$ ejercido por la unión interna sobre el tramo derecho.'),
 dati(a,b,q),'3 4 5;2 6 4;4 3 7;3 5 8;2 5 6;4 4 3;3 4 6',T`M_C:kN\,m`,(a,b,q)=>-q*b*b/2,
 T`\begin{cases}V_B=qb\\M_C+qb\dfrac{b}{2}=0\end{cases}`,
 T`-\dfrac{@3\cdot @2^2}{2}`,
 T`Le bielle non trasmettono forza verticale. Il carrello sostiene quindi tutto il carico. Rispetto a $B$ il carico genera un momento antiorario che richiede una coppia oraria sul corpo destro. Verifichiamo in $C$.|The links transmit no vertical force. The roller therefore takes the entire load. About $B$ the load produces a counterclockwise moment, requiring a clockwise couple on the right segment. Check about $C$.|Las bielas no transmiten fuerza vertical. El rodillo sostiene toda la carga. Respecto a $B$ la carga produce un momento antihorario que exige un par horario en el tramo derecho. Comprobamos en $C$.`,
 T`\sum M_C=(-48+4\cdot24-2\cdot24)\,\mathrm{kN\,m}=0`);
 const link={nodi:'A,0,3;C,3,3,-;D,7,3,-;B,7,0',etichette:'2.6,3.55,C;7.55,2.4,D',aste:'A-C;C-D;D-B',vincoli:'A,incastro,180;B,cerniera',interni:'C,pendolo,0',quote:'0 0,3 0,a,1;3 0,B,b,1;B,D,h,1',tratteggi:'0,3 0,0;3,3 3,0'};
 const biella=t=>pref('La biella orizzontale in $C$ collega la mensola $AC$ alla squadra rigida $CDB$ incernierata in $B$.|The horizontal link at $C$ connects cantilever $AC$ to rigid frame $CDB$ pinned at $B$.|La biela horizontal en $C$ conecta el voladizo $AC$ con la escuadra rígida $CDB$ articulada en $B$.',t);
 schema({...link,forze:'5 3,0,-1.7,F'});
 s(2,biella('Per $F$ in giù a metà di $CD$ trova la forza orizzontale $X_C$ sulla squadra.|For $F$ downward halfway along $CD$ find the horizontal force $X_C$ on the frame.|Para $F$ hacia abajo en el centro de $CD$ halla la fuerza horizontal $X_C$ sobre la escuadra.'),
 dati(a,b,h,F),'3 5 4 16;2 4 3 15;4 6 3 12;3 5 2 10;2 6 4 18;5 4 2 14',XC,(a,b,h,f)=>f*b/(2*h));
 schema({...link,carichi:qcd,coppie:'D,-1,ℳ'});
 s(3,biella(T`Con $q$ uniforme in giù su $CD$ e coppia oraria di modulo $\mathcal M$ in $D$, trova $H_B$.|With uniform $q$ downward on $CD$ and a clockwise couple of magnitude $\mathcal M$ at $D$, find $H_B$.|Con $q$ uniforme hacia abajo en $CD$ y par horario de módulo $\mathcal M$ en $D$, halla $H_B$.`),
 dati(b,h,q,M),'5 3 6 15;4 4 2 24;6 3 3 18;4 2 5 40;3 3 6 12;6 4 4 20;4 3 3 36',HB,(b,h,q,t)=>(t-q*b*b/2)/h,
 T`\begin{cases}V_B=qb\\hH_B+bV_B-qb\dfrac{b}{2}-\mathcal M=0\end{cases}`,
 T`\dfrac{2\cdot @4-@3\cdot @1^2}{2\cdot @2}`,
 T`Prendiamo i momenti della squadra in $C$ per eliminare la forza della biella. La componente verticale viene dalla traslazione. La cerniera reagisce a destra e la biella tira la squadra a sinistra con $4\,\mathrm{kN}$. Verifichiamo in $B$.|Take moments of the frame about $C$ to eliminate the link force. Vertical balance gives the vertical component. The pin reacts rightward and the link pulls the frame leftward with $4\,\mathrm{kN}$. Check about $B$.|Tomamos momentos de la escuadra en $C$ para eliminar la fuerza de la biela. El equilibrio vertical da la componente vertical. La articulación reacciona hacia la derecha y la biela tira de la escuadra hacia la izquierda con $4\,\mathrm{kN}$. Comprobamos en $B$.`,
 T`\sum M_B=(3\cdot4+2\cdot12-36)\,\mathrm{kN\,m}=0`);

 parte('archi','Spinta degli archi a tre cerniere|Thrust in three-hinged arches|Empuje de arcos de tres articulaciones',['arco-a-tre-cerniere','spinta-arco','meta-scarica']);
 const arc={nodi:'A,0,0;C,4,3,-;B,8,0',etichette:'3.7,2.25,C',aste:'A-C;C-B',vincoli:'A,cerniera;B,cerniera',cerniere:'C',quote:'A,4 0,a,1;4 0,B,b,1;8 0,8 3,h,1',tratteggi:'4,3 4,0;4,3 8,3'};
 const arco=t=>pref('L’arco a tre cerniere ha imposte alla stessa quota e freccia $h$. Le proiezioni orizzontali sono $a,b$ da sinistra.|The three-hinged arch has level supports and rise $h$. The horizontal projections are $a,b$ from left to right.|El arco de tres articulaciones tiene apoyos al mismo nivel y flecha $h$. Las proyecciones horizontales son $a,b$ de izquierda a derecha.',t);
 schema({...arc,forze:'C,0,-1.7,F'});
 s(1,arco('Una forza $F$ scende in chiave $C$. Trova $V_A$.|A force $F$ acts downward at the crown $C$. Find $V_A$.|Una fuerza $F$ actúa hacia abajo en la clave $C$. Halla $V_A$.'),
 dati(a,b,h,F),'4 3 2 21;3 4 3 14;5 5 4 16;4 2 2 18;3 5 3 24;5 3 4 16',VA,(a,b,h,f)=>b*f/(a+b));
 schema({...arc,forze:'2 1.5,0,-1.6,P'});
 s(2,arco('Una forza $P$ scende a metà di $AC$. Calcola la spinta $H_A$.|A force $P$ acts downward halfway along $AC$. Find the thrust $H_A$.|Una fuerza $P$ actúa hacia abajo en el centro de $AC$. Halla el empuje $H_A$.'),
 dati(a,b,h,P),'4 5 2 18;6 3 3 18;3 3 2 16;4 4 3 24;2 4 3 18;5 5 2 12;4 4 2 20',HA,(a,b,h,p)=>p*a*b/(2*h*(a+b)),
 T`\begin{cases}(a+b)V_B=P\dfrac{a}{2}\\hH_A=bV_B\end{cases}`,
 T`\dfrac{@4\cdot @1\cdot @2}{2\cdot @3(@1+@2)}`,
 T`I momenti globali in $A$ danno $V_B=5\,\mathrm{kN}$. La metà destra è scarica, quindi la reazione destra segue la corda $BC$. Le due componenti orizzontali sono opposte e quella sinistra punta a destra. Controlliamo la parte sinistra rispetto a $C$.|Global moments about $A$ give $V_B=5\,\mathrm{kN}$. The right half is unloaded, so its reaction lies along chord $BC$. Horizontal reactions are opposite and the left one points rightward. Check the left part about $C$.|Los momentos globales en $A$ dan $V_B=5\,\mathrm{kN}$. La mitad derecha está descargada, por lo que su reacción sigue la cuerda $BC$. Las reacciones horizontales son opuestas y la izquierda apunta a la derecha. Comprobamos la parte izquierda en $C$.`,
 T`\sum M_C=(2\cdot10-4\cdot15+2\cdot20)\,\mathrm{kN\,m}=0`);
 const arq={...arc,carichi:'A,C,0.8,0.8,q;C,B,0.8,0.8,q'};
 schema(arq);
 s(2,arco('Un carico uniforme $q$ per metro di proiezione orizzontale scende sull’intero arco. Trova $H_B$.|A uniform downward load $q$ per meter of horizontal projection covers the whole arch. Find $H_B$.|Una carga uniforme $q$ por metro de proyección horizontal actúa hacia abajo en todo el arco. Halla $H_B$.'),
 dati(a,b,h,q),'3 3 3 8;5 3 2 4;4 4 3 6;4 5 2 5;6 4 4 3;3 5 3 6',HB,(a,b,h,q)=>-q*a*b/(2*h));
 schema(arq);
 s(3,arco('Con $q$ uniforme verso il basso per metro di proiezione orizzontale su tutto l’arco, quale freccia produce $H_A$?|For uniform downward $q$ per meter of horizontal projection over the entire arch, which rise gives $H_A$?|Con $q$ uniforme hacia abajo por metro de proyección horizontal en todo el arco, ¿qué flecha produce $H_A$?'),
 dati(a,b,q,HA),'3 4 6 12;4 5 3 10;5 3 8 15;4 4 4 16;6 3 5 18;4 6 2 8;4 5 6 20',h,(a,b,q,H)=>q*a*b/(2*H),
 T`\begin{cases}V_A=\dfrac{q(a+b)}{2}\\hH_A-aV_A+\dfrac{qa^2}{2}=0\end{cases}`,
 T`\dfrac{@3\cdot @1\cdot @2}{2\cdot @4}`,
 T`Il carico uniforme in proiezione dà reazioni verticali uguali. Isoliamo il lato sinistro e scegliamo la chiave come polo. La freccia è il braccio della reazione orizzontale. A destra la forza orizzontale ha segno opposto e controlliamo il momento in $C$.|Uniform loading on the projection yields equal vertical reactions. Isolate the left side and take moments at the crown. The rise is the horizontal reaction’s lever arm. The right horizontal reaction has opposite sign. Check its side about $C$.|La carga uniforme en proyección da reacciones verticales iguales. Aislamos el lado izquierdo y tomamos la clave como polo. La flecha es el brazo de la reacción horizontal. La reacción horizontal derecha tiene signo opuesto. Comprobamos ese lado en $C$.`,
 T`\sum M_C=(5\cdot27-3\cdot20-2{,}5\cdot30)\,\mathrm{kN\,m}=0`);

 parte('portali','Portali con cerniera sulla traversa|Portals with a hinged crossbeam|Pórticos con articulación en el dintel',['portale-a-tre-cerniere','imposte-alla-stessa-quota','equazione-ausiliaria']);
 const port={nodi:'A,0,0;D,0,3,-;C,4,3,-;E,8,3,-;B,8,0',aste:'A-D;D-C;C-E;E-B',vincoli:arc.vincoli,cerniere:'C',quote:'A,4 0,a,1;4 0,B,b,1;B,E,h,1',tratteggi:'4,0 4,3',etichette:'0.3,2.7,D;3.65,2.64,C;7.7,2.7,E'};
 const da='D,1.8,0,F';
 const telaio=t=>pref('Il portale ha due cerniere fisse in $A,B$ e quella interna in $C$. Gli angoli di sommità sono rigidi.|The portal has two fixed pins at $A,B$ and an internal hinge at $C$. Both top corners are rigid.|El pórtico tiene dos articulaciones fijas en $A,B$ y una interna en $C$. Las esquinas superiores son rígidas.',t);
 schema({...port,forze:da});
 s(1,telaio('Con $F$ verso destra in $D$ trova $V_B$.|With $F$ rightward at $D$ find $V_B$.|Con $F$ hacia la derecha en $D$ halla $V_B$.'),
 dati(a,b,h,F),'3 4 4 14;4 4 2 16;4 5 3 24;5 3 3 12;6 4 3 15;4 3 3 28;4 5 3 18',VB,(a,b,h,f)=>f*h/(a+b),
 T`(a+b)V_B-hF=0,\qquad V_A=-V_B`,
 T`\dfrac{@3\cdot @4}{@1+@2}`,
 T`Prendendo i momenti dell’intero portale attorno ad $A$ spariscono le forze interne e le componenti orizzontali alla base. La reazione verticale destra sale, quella sinistra scende. La coppia così creata bilancia il carico orizzontale.|Moments of the entire portal about $A$ eliminate internal forces and the horizontal reactions at the base. The right vertical reaction acts upward and the left one downward. This couple balances the horizontal load.|Al tomar momentos de todo el pórtico respecto a $A$ desaparecen las fuerzas internas y las reacciones horizontales de la base. La reacción vertical derecha apunta hacia arriba y la izquierda hacia abajo. Este par equilibra la carga horizontal.`,
 T`\sum M_B=(9\cdot6-3\cdot18)\,\mathrm{kN\,m}=0`);
 schema({...port,carichi:'D,C,0.7,0.7,q'});
 s(2,telaio('Per $q$ uniforme in giù solo su $DC$ calcola $Y_C$ esercitata sul corpo di destra.|For uniform $q$ downward on $DC$ alone find $Y_C$ acting on the right body.|Con $q$ uniforme hacia abajo solo sobre $DC$ halla $Y_C$ sobre el cuerpo derecho.'),
 dati(a,b,h,q),'3 3 2 8;4 4 4 6;5 4 3 9;4 2 3 6;3 5 4 8;6 3 2 5',YC,(a,b,h,q)=>-q*a*a/(2*(a+b)));
 schema({...port,forze:'0 1.5,1.6,0,P'});
 s(2,telaio('La forza $P$ spinge verso destra a metà del ritto $AD$. Calcola $H_B$.|Force $P$ acts rightward halfway up column $AD$. Find $H_B$.|La fuerza $P$ empuja hacia la derecha en el centro del montante $AD$. Halla $H_B$.'),
 dati(a,b,h,P),'4 4 3 28;5 3 4 16;3 3 3 24;4 2 3 12;3 5 3 16;5 4 3 18',HB,(a,b,h,p)=>-b*p/(2*(a+b)));
 schema({...port,forze:da,carichi:'C,E,0.7,0.7,q'});
 s(3,telaio('Agiscono $F$ verso destra in $D$ e $q$ uniforme in giù su $CE$. Trova $H_A$.|Loads are $F$ rightward at $D$ and uniform $q$ downward on $CE$. Find $H_A$.|Actúan $F$ hacia la derecha en $D$ y $q$ uniforme hacia abajo en $CE$. Halla $H_A$.'),
 dati(a,b,h,F,q),'4 4 3 8 3;3 4 2 12 7;5 3 4 15 4;6 4 3 18 3;3 3 2 9 4;5 5 4 10 5;4 4 3 12 6',HA,(a,b,h,f,q)=>a*(q*b*b/2-f*h)/(h*(a+b)),
 T`\begin{cases}(a+b)V_A=\dfrac{qb^2}{2}-hF\\hH_A=aV_A\end{cases}`,
 T`\dfrac{@1(@5\cdot @2^2-2\cdot @3\cdot @4)}{2\cdot @3(@1+@2)}`,
 T`I momenti globali in $B$ danno $V_A=1{,}5\,\mathrm{kN}$. Sul corpo sinistro la forza applicata passa alla quota di $C$ e sparisce dai momenti in quel polo. La reazione sinistra punta a destra. Il controllo sul corpo destro usa $H_B=-14\,\mathrm{kN}$ e $V_B=22{,}5\,\mathrm{kN}$.|Global moments about $B$ give $V_A=1{,}5\,\mathrm{kN}$. The applied force on the left body acts at the height of $C$, so its moment there is zero. The left horizontal reaction points right. The right body check uses $H_B=-14\,\mathrm{kN}$ and $V_B=22{,}5\,\mathrm{kN}$.|Los momentos globales en $B$ dan $V_A=1{,}5\,\mathrm{kN}$. La fuerza aplicada al cuerpo izquierdo pasa a la altura de $C$ y su momento en ese polo es nulo. La reacción horizontal izquierda apunta a la derecha. Comprobamos el cuerpo derecho con $H_B=-14\,\mathrm{kN}$ y $V_B=22{,}5\,\mathrm{kN}$.`,
 T`\sum M_C=(4\cdot22{,}5-3\cdot14-2\cdot24)\,\mathrm{kN\,m}=0`);
}
