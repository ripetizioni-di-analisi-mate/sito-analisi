export default function({parte,schema,gruppo,es,guida}){
 const T=String.raw
 const fig=(tit,disegno)=>{
  const [titolo,titoloEn,titoloEs]=tit.split('|')
  schema({riferimento:0,etichetteGrandi:1,...disegno,titolo:titolo+' Figura non in scala.',titoloEn:titoloEn+' Not to scale.',titoloEs:titoloEs+' Figura sin escala.'})
 }
 const num=x=>{
  if(!Number.isFinite(x)||Math.abs(1000*x-Math.round(1000*x))>1e-6)throw Error('Dato non decimale '+x)
  return String(Math.round(1000*x)/1000).replace('.','{,}')
 }
 const unit=u=>u?T`\,\mathrm{${u}}`:''
 const lines=v=>v.length===1?v[0]:T`\begin{gathered}${v.join(T`\\`)}\end{gathered}`
 function s(l,t,nomi,righe,richiesta,calcolo,formula,legge,spiegazione){
  gruppo(t)
  const dati=nomi.split(' ').map(u=>u.split(':'))
  const [q,U]=richiesta.split(':')
  const letterale=q+'='+formula.replace(/@(\d)/g,(_,n)=>dati[n-1][0])
  const serie=righe.split(';')
  if(serie.length!==(legge?7:6))throw Error(nomi)
  serie.forEach((v,j)=>{
   const z=v.split(' ').map(Number)
   if(z.length!==dati.length)throw Error(v)
   const dd=dati.map(([s,u],i)=>s+'='+num(z[i])+unit(u))
   const r=q+'='+num(calcolo(...z))+unit(U)
   const tr=dd.length<4?[dd.join(T`,\quad `)]:[dd.slice(0,2).join(T`,\quad `),dd.slice(2).join(T`,\quad `)]
   if(j<6)es(l,lines(tr),lines([letterale,r]))
   else {
    const valori=formula.replace(/@(\d)/g,(_,n)=>z[n-1]<0?'('+num(z[n-1])+')':num(z[n-1]))
    guida(t,[...tr,...[legge].flat(),letterale,q+'='+T`\left(${valori}\right)`+unit(U),r],spiegazione)
   }
  })
 }

 const punto=frecce=>({punti:'0,0,,pieno',frecce})
 const peso='0,0,0,-1.7,P'
 parte('equilibrante','Una forza che chiude il bilancio|A force that restores balance|Una fuerza que restablece el equilibrio',['condizioni','componenti'])
 fig('Trazioni orizzontali su una guida liscia.|Horizontal pulls along a smooth guide.|Tracciones horizontales en una guía lisa.',{...punto('0,0,-1.9,0,A;0,0,1.35,0,B'),tratteggi:'-2.3,-0.28 2.3,-0.28'})
 s(1,T`Un anello su guida orizzontale liscia è tirato da $A$ a sinistra e da $B$ a destra. Quale componente $F_x$ deve avere una terza forza orizzontale per l’equilibrio, con destra positiva?|A ring on a smooth horizontal guide is pulled by $A$ to the left and $B$ to the right. What component $F_x$ must a third horizontal force have for balance, taking right as positive?|Un anillo en una guía horizontal lisa recibe $A$ hacia la izquierda y $B$ hacia la derecha. ¿Qué componente $F_x$ debe tener una tercera fuerza horizontal para el equilibrio, con la derecha positiva?`,
 'A:N B:N','19 8;32 41;56 37;18 24;33 33;42 59','F_x:N',(a,b)=>a-b,'@1-@2')
 fig('Due forze note e una fune obliqua.|Two known forces and a sloping rope.|Dos fuerzas conocidas y una cuerda inclinada.',punto('0,0,1.8,0,H;0,0,0,-1.4,V;0,0,-1.8,1.4,T'))
 s(2,T`Su un nodo leggero agiscono $H$ a destra e $V$ in basso. Una fune obliqua lo tiene fermo. Quanto vale la tensione $T$?|A light joint is pulled by $H$ to the right and $V$ downwards. A sloping rope holds it still. Find tension $T$.|Sobre un nudo ligero actúan $H$ hacia la derecha y $V$ hacia abajo. Una cuerda inclinada lo mantiene en reposo. ¿Cuánto vale la tensión $T$?`,
 'H:N V:N','24 18;30 16;40 42;56 33;60 25;15 8;48 14','T:N',Math.hypot,T`\sqrt{@1^2+@2^2}`,
 T`T_x=-H,\quad T_y=V,\quad T^2=T_x^2+T_y^2`,
 T`La tensione annulla ciascuna componente. Le due componenti sono perpendicolari, quindi usa Pitagora. Il risultato supera entrambe le componenti in modulo e il quadrato vale $2304+196=2500$.|The tension cancels each component. The components are perpendicular, so use Pythagoras. The answer exceeds both component magnitudes and its square is $2304+196=2500$.|La tensión anula cada componente. Las componentes son perpendiculares, por lo que se aplica Pitágoras. El resultado supera ambos módulos y su cuadrado vale $2304+196=2500$.`)
 fig('Forze orizzontali e trazione obliqua.|Horizontal forces and a sloping pull.|Fuerzas horizontales y tracción inclinada.',punto('0,0,1.8,0,A;0,0,-1.2,0,B;0,0,0,-1.5,P;0,0,-1.2,1.6,T'))
 s(3,T`Un nodo di peso $P$ riceve $A$ a destra e $B$ a sinistra. Una fune verso l’alto a sinistra assicura la quiete. Trova la sua tensione $T$.|A joint of weight $P$ is pulled by $A$ to the right and $B$ to the left. An upward rope to the left keeps it at rest. Find its tension $T$.|Un nudo de peso $P$ recibe $A$ a la derecha y $B$ a la izquierda. Una cuerda hacia arriba a la izquierda lo mantiene quieto. Halla la tensión $T$.`,
 'A:N B:N P:N','22 7 20;31 23 15;43 22 28;55 35 21;73 40 56;27 15 35;38 14 32','T:N',(a,b,p)=>Math.hypot(a-b,p),T`\sqrt{(@1-@2)^2+@3^2}`,
 T`T_x=B-A,\quad T_y=P`,
 T`Calcola prima la differenza orizzontale. La fune deve tirare a sinistra con $24\,\mathrm N$ e in alto con $32\,\mathrm N$. Il triangolo delle forze ha lati nel rapporto tre, quattro, cinque.|First find the horizontal difference. The rope must pull left with $24\,\mathrm N$ and up with $32\,\mathrm N$. The sides of the force triangle are in the ratio three, four, five.|Calcula primero la diferencia horizontal. La cuerda debe tirar a la izquierda con $24\,\mathrm N$ y hacia arriba con $32\,\mathrm N$. Los lados del triángulo de fuerzas están en razón tres, cuatro y cinco.`)
 parte('corde','Corde verticali e carichi ripartiti|Vertical ropes and shared loads|Cuerdas verticales y cargas repartidas',['corde','componenti'])
 const due=()=>fig('Due sostegni verticali per un unico carico.|Two vertical supports for one load.|Dos apoyos verticales para una sola carga.',{poligoni:'-1.6,0 1.6,0 1.6,0.5 -1.6,0.5',frecce:'-1,0.5,-1,1.8,T_1;1,0.5,1,1.8,T_2;0.23,0,0.23,-1.3,P'})
 due()
 s(1,T`Due corde verticali sorreggono un carico fermo di peso $P$. La seconda tira con $d$ newton in più della prima. Trova $T_1$.|Two vertical ropes support a stationary load of weight $P$. The second pulls with $d$ more newtons than the first. Find $T_1$.|Dos cuerdas verticales sostienen una carga en reposo de peso $P$. La segunda tira con $d$ newtons más que la primera. Halla $T_1$.`,
 'P:N d:N','42 8;77 13;104 18;59 15;120 26;128 42','T_1:N',(p,d)=>(p-d)/2,T`\dfrac{@1-@2}{2}`)
 due()
 s(2,T`Due funi verticali sorreggono un peso $P$ in quiete. Il carico si può ripartire liberamente senza superare i limiti $L_1,L_2$. Trova il minimo valore possibile di $T_1$.|Two vertical ropes support a weight $P$ at rest. The load may be shared freely within limits $L_1,L_2$. Find the least possible $T_1$.|Dos cuerdas verticales sostienen un peso $P$ en reposo. La carga se reparte libremente sin superar los límites $L_1,L_2$. Halla el menor valor posible de $T_1$.`,
 'P:N L_1:N L_2:N','78 50 46;84 39 61;115 67 62;135 69 84;86 43 48;165 94 102;106 63 65','T_{1,min}:N',(p,l,h)=>p-h,'@1-@3',
 T`T_1+T_2=P,\quad T_2\le L_2,\quad T_1\le L_1`,
 T`Per alleggerire la prima corda porta la seconda al limite. Alla prima restano $41\,\mathrm N$, meno del suo limite di $63\,\mathrm N$. Le tensioni ricostruiscono il peso totale.|To unload the first rope take the second to its limit. The first carries $41\,\mathrm N$, less than its limit of $63\,\mathrm N$. The tensions add up to the full weight.|Para aligerar la primera cuerda lleva la segunda a su límite. A la primera le quedan $41\,\mathrm N$, menos que su límite de $63\,\mathrm N$. Las tensiones suman el peso total.`)
 fig('Due carichi sospesi uno sotto l’altro.|Two loads suspended one below the other.|Dos cargas colgadas una debajo de la otra.',{linee:'-1,2.2 1,2.2;0,2.2 0,1;0,0.5 0,-0.6',poligoni:'-0.7,0.5 0.7,0.5 0.7,1 -0.7,1;-0.6,-1.1 0.6,-1.1 0.6,-0.6 -0.6,-0.6',etichette:'0.3,1.6,T;0.3,0,S;0,0.75,P;0,-0.85,Q'})
 s(3,T`Due pesi $P,Q$ sono sospesi in serie con funi ideali verticali. Il peso $Q$ è sotto $P$. Conosci la tensione $T$ della fune superiore e $P$. Quanto vale la tensione $S$ della fune intermedia in quiete?|Two weights $P,Q$ hang in series on ideal vertical ropes. Weight $Q$ hangs below $P$. Given the top tension $T$ and $P$, find the middle rope tension $S$ at rest.|Dos pesos $P,Q$ cuelgan en serie de cuerdas verticales ideales. El peso $Q$ está debajo de $P$. Conociendo la tensión superior $T$ y $P$, halla la tensión intermedia $S$ en reposo.`,
 'T:N P:N','71 28;95 32;102 53;147 71;162 84;216 134;123 56','S:N',(t,p)=>t-p,'@1-@2',
 T`T-P-S=0,\quad S=Q`,
 T`Sul peso superiore la fune intermedia tira verso il basso. Sul peso inferiore la stessa fune tira verso l’alto. Sommando $56\,\mathrm N$ e $67\,\mathrm N$ si ritrova la tensione superiore.|The middle rope pulls down on the upper weight. It pulls up on the lower weight. Adding $56\,\mathrm N$ and $67\,\mathrm N$ recovers the top tension.|La cuerda intermedia tira hacia abajo del peso superior. Tira hacia arriba del inferior. Sumando $56\,\mathrm N$ y $67\,\mathrm N$ se recupera la tensión superior.`)


 parte('molle','Allungamento e carico sulle molle|Spring extension and load|Alargamiento y carga de resortes',['molla','condizioni'])
 const spirale='0,2.6 0,2.3 -0.3,2.15 0.3,1.85 -0.3,1.55 0.3,1.25 -0.3,0.95 0,0.8 0,0.5'
 const molla={linee:'-1,2.6 1,2.6;'+spirale,poligoni:'-0.6,0 0.6,0 0.6,0.5 -0.6,0.5',frecce:'0,0,0,-1,P',etichette:'0.65,1.5,k'}
 fig('Lunghezza sotto carico.|Loaded spring length.|Longitud bajo carga.',{...molla,quote:'0 0.5,0 2.6,L,1.1'})
 s(1,T`Una molla verticale ideale di costante $k$, lunga $L_0$ senza carico, sostiene in quiete un peso $P$. Trova la lunghezza finale $L$.|An ideal vertical spring of stiffness $k$ and unloaded length $L_0$ supports weight $P$ at rest. Find the final length $L$.|Un resorte vertical ideal de constante $k$ y longitud sin carga $L_0$ sostiene en reposo un peso $P$. Halla la longitud final $L$.`,
 'k:N/m L_0:m P:N','100 0.22 6;150 0.32 12;200 0.28 24;250 0.18 15;400 0.23 20;500 0.29 45','L:m',(k,l,p)=>l+p/k,T`@2+\dfrac{@3}{@1}`)
 fig('La molla e la fune sostengono lo stesso carico.|The spring and rope support the same load.|El resorte y la cuerda sostienen la misma carga.',{...molla,linee:molla.linee+';-0.48,2.6 -0.48,0.5',etichette:'0.65,1.5,k;-0.8,1.5,T'})
 s(2,T`Una molla verticale ideale allungata di $x$ e una corda verticale tesa sostengono insieme il peso $P$. Conosci la costante elastica $k$. Trova la tensione $T$ della corda in quiete.|An ideal vertical spring stretched by $x$ and a taut vertical rope together support weight $P$. Given stiffness $k$, find the rope tension $T$ at rest.|Un resorte vertical ideal alargado $x$ y una cuerda vertical tensa sostienen juntos el peso $P$. Conocida la constante elástica $k$, halla la tensión $T$ en reposo.`,
 'x:m P:N k:N/m','0.06 35 150;0.14 66 300;0.04 43 400;0.08 91 250;0.12 76 350;0.07 82 500;0.09 59 200','T:N',(x,p,k)=>p-k*x,T`@2-@3\cdot @1`,
 T`F_e=kx,\quad T+F_e=P`,
 T`La molla tira in alto con $18\,\mathrm N$. La corda fornisce la parte restante. La tensione è positiva e la somma delle due forze verso l’alto vale $59\,\mathrm N$.|The spring pulls up with $18\,\mathrm N$. The rope carries the rest. The tension is positive and the two upward forces total $59\,\mathrm N$.|El resorte tira hacia arriba con $18\,\mathrm N$. La cuerda aporta el resto. La tensión es positiva y las dos fuerzas hacia arriba suman $59\,\mathrm N$.`)
 fig('Molla sopra il carico e appoggio sotto.|Spring above the load and support underneath.|Resorte encima de la carga y apoyo debajo.',{...molla,linee:molla.linee+';-1.4,0 1.4,0',frecce:'0,0,0,-1,P;0.5,0,0.5,1,N',etichette:'-0.7,1.6,k'})
 s(3,T`Un peso $P$ resta sul ripiano orizzontale. Una molla verticale ideale lo tira in alto. Conosci la reazione normale $N$ e la costante $k$. Trova l’allungamento $x$.|A load of weight $P$ rests on a horizontal shelf. An ideal vertical spring pulls it up. Given normal force $N$ and stiffness $k$, find extension $x$.|Un peso $P$ reposa en un estante horizontal. Un resorte vertical ideal tira hacia arriba. Conocidas la normal $N$ y la constante $k$, halla el alargamiento $x$.`,
 'P:N N:N k:N/m','46 31 250;59 41 300;83 39 400;68 33 500;47 26 150;126 66 600;71 35 450','x:m',(p,n,k)=>(p-n)/k,T`\dfrac{@1-@2}{@3}`,
 T`N+kx=P,\quad kx=P-N`,
 T`Il piano porta una parte del peso. Dividi solo la parte restante per la costante elastica. La deformazione trovata produce $36\,\mathrm N$, che insieme alla normale compensano il peso.|The shelf carries part of the weight. Divide only the remainder by the stiffness. The extension found produces $36\,\mathrm N$, which together with the normal force balances the weight.|El estante sostiene parte del peso. Divide solo el resto entre la constante elástica. El alargamiento hallado produce $36\,\mathrm N$, que junto con la normal equilibran el peso.`)
 parte('rampa','Peso e reazione sulla rampa liscia|Weight and reaction on a smooth ramp|Peso y reacción en una rampa lisa',['piano','componenti'])
 const rampa=()=>fig('Base, altezza e lunghezza della rampa.|Base, height and length of the ramp.|Base, altura y longitud de la rampa.',{linee:'0,0 4,0 4,3 0,0',punti:'2,1.5,,pieno',frecce:'2,1.5,2,0.25,P;2,1.5,1.1,2.7,N;2,1.5,3.2,2.4',etichette:'3.14,2.62,T;2,-0.25,b;4.25,1.5,h;0.68,0.8,L'})
 rampa()
 s(1,T`Una corda parallela alla rampa liscia tiene fermo un peso $P$. La rampa è alta $h$ e lunga $L$. Quanto vale la tensione $T$?|A rope parallel to a smooth ramp holds a weight $P$ at rest. The ramp has height $h$ and length $L$. Find tension $T$.|Una cuerda paralela a una rampa lisa mantiene quieto un peso $P$. La rampa tiene altura $h$ y longitud $L$. Halla la tensión $T$.`,
 'P:N h:m L:m','65 1 5;87 2 6;91 3 7;144 4 9;155 2 10;175 3 5','T:N',(p,h,l)=>p*h/l,T`\dfrac{@1\cdot @2}{@3}`)
 rampa()
 s(2,T`Una fune parallela alla rampa liscia trattiene un peso $P$. Conosci la base orizzontale $b$ e l’altezza $h$. Trova il modulo della reazione normale $N$.|A rope parallel to a smooth ramp holds weight $P$. Given horizontal base $b$ and height $h$, find the magnitude of the normal force $N$.|Una cuerda paralela a la rampa lisa sujeta un peso $P$. Conocidas la base horizontal $b$ y la altura $h$, halla el módulo de la normal $N$.`,
 'P:N b:m h:m','55 8 6;78 12 5;85 15 8;130 5 12;145 21 20;105 4 3;120 8 6','N:N',(p,b,h)=>p*b/Math.hypot(b,h),T`\dfrac{@1\cdot @2}{\sqrt{@2^2+@3^2}}`,
 T`L=\sqrt{b^2+h^2}=10\,\mathrm m,\qquad N=P\cdot\dfrac bL`,
 T`La fune non ha componente perpendicolare alla rampa. La normale equilibra solo la parte del peso diretta contro il piano. I cateti $96\,\mathrm N$ e $72\,\mathrm N$ ricostruiscono un peso di $120\,\mathrm N$.|The rope has no component perpendicular to the ramp. The normal force balances only the part of the weight directed into the surface. The legs $96\,\mathrm N$ and $72\,\mathrm N$ give a weight of $120\,\mathrm N$.|La cuerda no tiene componente perpendicular a la rampa. La normal equilibra solo la parte del peso dirigida contra el plano. Los catetos $96\,\mathrm N$ y $72\,\mathrm N$ dan un peso de $120\,\mathrm N$.`)
 rampa()
 s(3,T`Un peso $P$ è in quiete su una rampa liscia di lunghezza $L$ grazie a una fune parallela di tensione $T$. Trova la base orizzontale $b$.|A weight $P$ rests on a smooth ramp of length $L$ held by a parallel rope of tension $T$. Find the horizontal base $b$.|Un peso $P$ está en reposo en una rampa lisa de longitud $L$ gracias a una cuerda paralela de tensión $T$. Halla la base horizontal $b$.`,
 'P:N L:m T:N','95 10 57;104 13 40;119 17 56;125 15 100;150 25 42;145 29 100;90 5 54','b:m',(p,l,t)=>l*Math.sqrt(1-(t/p)**2),T`@2\cdot\sqrt{1-\left(\dfrac{@3}{@1}\right)^2}`,
 T`\dfrac hL=\dfrac TP,\quad b^2=L^2-h^2`,
 T`La tensione fornisce il rapporto tra altezza e lunghezza. Ricava la base positiva con Pitagora. L’altezza è $3\,\mathrm m$ e la base completa il triangolo di lati tre, quattro e cinque metri.|The tension gives the height to length ratio. Use Pythagoras to find the positive base. The height is $3\,\mathrm m$ and the base completes the triangle of sides three, four and five metres.|La tensión proporciona la razón entre altura y longitud. Usa Pitágoras para hallar la base positiva. La altura es $3\,\mathrm m$ y la base completa el triángulo de lados tres, cuatro y cinco metros.`)


 parte('attrito','Attrito richiesto e limite statico|Required friction and static limit|Rozamiento necesario y límite estático',['attrito-equilibrio','piano'])
 const parallele=()=>fig('Componenti note lungo la rampa. La salita è positiva.|Known components along the ramp. Uphill is positive.|Componentes conocidas en la rampa. La subida es positiva.',{...punto('0,0,1.6,1.2,T;0,0,-1.6,-1.2'),etichette:'-1.6,-0.94,P_∥',tratteggi:'-2.1,-1.8 2.1,1.35'})
 parallele()
 s(1,T`Un blocco fermo riceve $P_\parallel$ in discesa e $T$ in salita. Solo l’attrito completa il bilancio parallelo. Trova la sua componente $f$, positiva in salita.|A stationary block experiences $P_\parallel$ downhill and $T$ uphill. Only friction completes the parallel balance. Find its component $f$, positive uphill.|Un bloque en reposo recibe $P_\parallel$ cuesta abajo y $T$ cuesta arriba. Solo el rozamiento completa el equilibrio paralelo. Halla su componente $f$, positiva cuesta arriba.`,
 T`P_\parallel:N T:N`,'16 19;25 15;37 37;44 39;58 68;72 57','f:N',(p,t)=>p-t,'@1-@2')
 parallele()
 s(2,T`La componente del peso lungo la rampa è $P_\parallel$ e la tensione in salita è $T$. Nota la normale $N$, trova il minimo coefficiente di attrito statico per la quiete.|The downhill weight component is $P_\parallel$ and the uphill tension is $T$. Given the normal force $N$, find the least static friction coefficient for rest.|La componente del peso cuesta abajo es $P_\parallel$ y la tensión cuesta arriba es $T$. Conocida la normal $N$, halla el coeficiente mínimo de rozamiento estático para el reposo.`,
 T`P_\parallel:N T:N N:N`,'17 29 40;32 14 60;49 44 25;51 71 80;63 28 100;72 102 75;41 56 50',T`\mu_{min}`,(p,t,n)=>Math.abs(p-t)/n,T`\dfrac{\lvert @1-@2\rvert}{@3}`,
 T`f=P_\parallel-T,\quad \lvert f\rvert\le\mu_s N`,
 T`La tensione supera la componente del peso e la tendenza è a salire. L’attrito deve quindi agire verso il basso. Alla soglia $0{,}3\cdot50\,\mathrm N=15\,\mathrm N$ compensa l’eccesso di tensione.|Tension exceeds the weight component and the block tends to move uphill. Friction must therefore act downhill. At the threshold $0{,}3\cdot50\,\mathrm N=15\,\mathrm N$ balances the excess tension.|La tensión supera la componente del peso y el bloque tiende a subir. El rozamiento debe actuar cuesta abajo. En el umbral $0{,}3\cdot50\,\mathrm N=15\,\mathrm N$ compensa el exceso de tensión.`)
 parallele()
 s(3,T`La fune parallela tira in salita. Dati il peso parallelo $P_\parallel$, la normale $N$ e il coefficiente statico $\mu_s$, qual è la massima tensione per cui la quiete è possibile?|The parallel rope pulls uphill. Given the downhill weight component $P_\parallel$, normal force $N$ and static coefficient $\mu_s$, what is the largest tension allowing rest?|La cuerda paralela tira cuesta arriba. Dados el peso paralelo $P_\parallel$, la normal $N$ y el coeficiente estático $\mu_s$, ¿cuál es la tensión máxima compatible con el reposo?`,
 T`P_\parallel:N N:N \mu_s`,'21 60 0.3;33 70 0.2;54 80 0.25;28 90 0.4;51 120 0.15;76 130 0.5;45 60 0.35','T_{max}:N',(p,n,m)=>p+n*m,T`@1+@2\cdot @3`,
 T`T-P_\parallel+f=0,\qquad f=-\mu_s N`,
 T`Alla soglia di salita l’attrito è diretto in discesa e raggiunge il massimo modulo. La tensione supera di $21\,\mathrm N$ il peso parallelo. Ogni ulteriore aumento richiederebbe più attrito di quello disponibile.|At the threshold of upward motion friction acts downhill at its limiting magnitude. Tension exceeds the downhill weight component by $21\,\mathrm N$. Any further increase would require more friction than is available.|En el umbral de subida el rozamiento actúa cuesta abajo con módulo máximo. La tensión supera en $21\,\mathrm N$ la componente del peso. Cualquier aumento adicional exigiría más rozamiento del disponible.`)
 parte('tiranti','Due funi oblique|Two sloping ropes|Dos cuerdas inclinadas',['corde-inclinate','componenti'])
 const sim=()=>fig('Le componenti orizzontali si compensano.|The horizontal components cancel.|Las componentes horizontales se compensan.',punto('0,0,-1.6,1.2,T;0,0,1.6,1.2,T;'+peso))
 sim()
 s(1,T`Due funi simmetriche reggono un peso $P$ fermo. Trova il modulo $V$ della componente verticale di ciascuna tensione.|Two symmetric ropes hold a weight $P$ at rest. Find the magnitude $V$ of each vertical tension component.|Dos cuerdas simétricas sujetan un peso $P$ en reposo. Halla el módulo $V$ de la componente vertical de cada tensión.`,
 'P:N','35;53;67;91;125;151','V:N',p=>p/2,T`\dfrac{@1}{2}`)
 sim()
 s(2,T`Due funi simmetriche sorreggono un peso $P$. La componente orizzontale di ciascuna tensione ha modulo $H$. Calcola la tensione $T$ in ogni fune.|Two symmetric ropes support weight $P$. Each tension has a horizontal component of magnitude $H$. Find the tension $T$ in each rope.|Dos cuerdas simétricas sostienen un peso $P$. Cada tensión tiene una componente horizontal de módulo $H$. Calcula la tensión $T$ de cada cuerda.`,
 'P:N H:N','36 24;48 7;70 12;56 45;80 42;120 11;64 24','T:N',(p,h)=>Math.hypot(p/2,h),T`\sqrt{\left(\dfrac{@1}2\right)^2+@2^2}`,
 T`2V=P,\qquad T^2=V^2+H^2`,
 T`Le due funi dividono a metà il carico verticale. Ogni fune ha componenti di modulo $32\,\mathrm N$ e $24\,\mathrm N$. Pitagora dà una tensione maggiore di ciascuna delle sue componenti.|The ropes share the vertical load equally. Each rope has component magnitudes $32\,\mathrm N$ and $24\,\mathrm N$. Pythagoras gives a tension greater than either component magnitude.|Las cuerdas se reparten por igual la carga vertical. Cada cuerda tiene componentes de módulos $32\,\mathrm N$ y $24\,\mathrm N$. Pitágoras da una tensión mayor que el módulo de cada componente.`)
 fig('Funi con pendenze diverse.|Ropes with different slopes.|Cuerdas con pendientes distintas.',punto('0,0,-1.6,1.2,T_1;0,0,1.6,2,T_2;'+peso))
 s(3,T`Due funi reggono un peso $P$. Per ogni metro orizzontale la prima sale di $a$ metri e la seconda di $b$ metri, in versi orizzontali opposti. Trova il modulo comune $H$ delle componenti orizzontali.|Two ropes support weight $P$. For each horizontal metre the first rises $a$ metres and the second $b$ metres, in opposite horizontal directions. Find the common magnitude $H$ of their horizontal components.|Dos cuerdas sostienen un peso $P$. Por cada metro horizontal la primera sube $a$ metros y la segunda $b$ metros, en sentidos horizontales opuestos. Halla el módulo común $H$ de sus componentes horizontales.`,
 'P:N a b','63 0.5 1;86 0.5 1.5;72 1 2;95 0.75 1.75;81 1.5 3;120 1.25 1.75;57 0.75 1.15','H:N',(p,a,b)=>p/(a+b),T`\dfrac{@1}{@2+@3}`,
 T`V_1=aH,\quad V_2=bH,\quad V_1+V_2=P`,
 T`I rapporti di salita sono senza unità. Le componenti orizzontali si annullano, mentre le verticali si sommano. Il controllo dà $22{,}5\,\mathrm N+34{,}5\,\mathrm N=57\,\mathrm N$.|The rise to run ratios are dimensionless. Horizontal components cancel while vertical ones add. The check gives $22{,}5\,\mathrm N+34{,}5\,\mathrm N=57\,\mathrm N$.|Las pendientes no tienen unidades. Las componentes horizontales se anulan y las verticales se suman. La comprobación da $22{,}5\,\mathrm N+34{,}5\,\mathrm N=57\,\mathrm N$.`)


 parte('normale','Pavimento e soffitto|Floor and ceiling|Suelo y techo',['contatto','condizioni'])
 const contatto=(sopra,disegno)=>fig(sopra?'Oggetto premuto contro il soffitto.|Object pressed against the ceiling.|Objeto presionado contra el techo.':'Oggetto fermo su un piano orizzontale.|Object at rest on a horizontal surface.|Objeto en reposo en un plano horizontal.',{poligoni:'-1.1,-0.5 1.1,-0.5 1.1,0.5 -1.1,0.5',linee:sopra?'-2,0.5 2,0.5':'-2,-0.5 2,-0.5',frecce:disegno})
 contatto(false,'0,0,0,-1.7,P;-0.7,-0.5,-0.7,1.1,N;0.7,0.5,0.7,1.7,T')
 s(1,T`Una cassa di peso $P$ rimane a terra mentre una fune la tira verticalmente in alto con tensione $T$. Calcola la reazione normale $N$.|A crate of weight $P$ stays on the floor while a rope pulls vertically upwards with tension $T$. Find the normal force $N$.|Una caja de peso $P$ permanece en el suelo mientras una cuerda tira verticalmente hacia arriba con tensión $T$. Calcula la normal $N$.`,
 'P:N T:N','106 42;145 55;135 65;154 73;115 86;180 99','N:N',(p,t)=>p-t,'@1-@2')
 contatto(true,'-0.65,0,-0.65,-1.5,P;0.65,0.5,0.65,-1.4,N;0,-0.5,0,1.7,S')
 s(2,T`Una spinta verticale $S$ mantiene un carico di peso $P$ contro un soffitto orizzontale. Il soffitto esercita una normale di modulo $N$. Trova la spinta necessaria.|An upward push $S$ holds a load of weight $P$ against a horizontal ceiling. The ceiling exerts a normal force of magnitude $N$. Find the required push.|Un empuje vertical $S$ sostiene un peso $P$ contra un techo horizontal. El techo ejerce una fuerza normal de módulo $N$. Halla el empuje necesario.`,
 'P:N N:N','21 13;34 25;45 31;60 42;76 37;93 54;58 31','S:N',(p,n)=>p+n,'@1+@2',
 T`S-P-N=0`,
 T`Il soffitto spinge verso il basso. Alla spinta verso l’alto si oppongono quindi due forze. Sottraendo il peso dalla spinta si ritrovano $31\,\mathrm N$ di contatto.|The ceiling pushes downwards. Two forces therefore oppose the upward push. Subtracting the weight from the push recovers the contact force of $31\,\mathrm N$.|El techo empuja hacia abajo. Dos fuerzas se oponen al empuje ascendente. Al restar el peso del empuje se recuperan $31\,\mathrm N$ de contacto.`)
 contatto(false,'-0.75,0,-0.75,-1.6,P;0.75,0.5,0.75,-1.4,S;0,-0.5,0,1.7,N')
 s(3,T`Un oggetto fermo di peso $P$ è premuto in basso con forza $S$ sopra una bilancia. La lettura non deve superare $N_{max}$ newton. Quanto si può ancora aumentare $S$?|An object of weight $P$ rests on a scale and is pushed down by $S$. The reading must not exceed $N_{max}$ newtons. By how much can $S$ still increase?|Un objeto en reposo de peso $P$ recibe un empuje $S$ hacia abajo sobre una báscula. La lectura no debe superar $N_{max}$ newtons. ¿Cuánto se puede aumentar $S$?`,
 'P:N S:N N_{max}:N','21 13 65;34 16 60;45 19 75;56 21 90;68 23 120;94 37 150;82 31 130',T`\Delta S:N`,(p,s,n)=>n-p-s,'@3-@1-@2',
 T`N=P+S,\qquad P+S+\Delta S=N_{max}`,
 T`Il peso e la spinta aumentano entrambi la lettura. Calcola prima il carico attuale di $113\,\mathrm N$. L’aumento ammesso porta la lettura a $130\,\mathrm N$ senza superare il limite.|Weight and push both increase the reading. First find the current load of $113\,\mathrm N$. The allowed increase brings the reading to $130\,\mathrm N$ without exceeding the limit.|El peso y el empuje aumentan la lectura. Calcula primero la carga actual de $113\,\mathrm N$. El aumento permitido lleva la lectura a $130\,\mathrm N$ sin superar el límite.`)
 parte('parete','Quiete contro una parete|Rest against a wall|Equilibrio contra una pared',['parete','attrito-equilibrio'])
 const muro=(v='')=>fig('Contatto con la parete verticale a destra.|Contact with the vertical wall on the right.|Contacto con la pared vertical de la derecha.',{linee:'0.8,-1.9 0.8,1.9',poligoni:'-0.8,-0.7 0.8,-0.7 0.8,0.7 -0.8,0.7',frecce:'-2.2,0.32,-0.8,0.32,H;0.8,-0.3,-1.5,-0.3,N;0,0,0,-1.8,P;0.57,0,0.57,1.6,f'+v})
 muro()
 s(1,T`Una spinta orizzontale $H$ preme un blocco fermo di peso $P$ contro una parete verticale. Nessun’altra forza verticale oltre al peso e all’attrito. Quanto vale l’attrito effettivo in modulo?|A horizontal push $H$ presses a stationary block of weight $P$ against a vertical wall. Only weight and friction act vertically. Find the actual friction magnitude.|Un empuje horizontal $H$ presiona un bloque en reposo de peso $P$ contra una pared vertical. Solo el peso y el rozamiento actúan verticalmente. Halla el módulo del rozamiento efectivo.`,
 'H:N P:N','71 21;86 19;103 33;144 51;159 48;183 57','f:N',(h,p)=>p,'@2')
 muro(';-0.45,0,-0.45,-1.4,V')
 s(2,T`Su un blocco di peso $P$ agiscono una spinta orizzontale $H$ contro la parete e una forza verticale $V$ in basso. Quale coefficiente statico minimo consente la quiete?|A block of weight $P$ is pushed horizontally by $H$ against the wall and by a vertical force $V$ downwards. What least static friction coefficient allows rest?|Un bloque de peso $P$ recibe un empuje horizontal $H$ contra la pared y una fuerza vertical $V$ hacia abajo. ¿Qué coeficiente de rozamiento estático mínimo permite el reposo?`,
 'P:N H:N V:N','22 80 10;27 100 8;32 120 16;39 90 6;45 150 15;56 140 7;31 110 13',T`\mu_{min}`,(p,h,v)=>(p+v)/h,T`\dfrac{@1+@3}{@2}`,
 T`N=H,\qquad f=P+V,\qquad f\le\mu_s N`,
 T`L’attrito deve compensare peso e forza aggiunta. Alla soglia il rapporto tra attrito e normale dà il coefficiente minimo. Per controllo $0{,}4\cdot110\,\mathrm N=44\,\mathrm N$.|Friction must balance the weight and the additional force. At the threshold the ratio of friction to normal force gives the minimum coefficient. Check that $0{,}4\cdot110\,\mathrm N=44\,\mathrm N$.|El rozamiento debe compensar el peso y la fuerza añadida. En el umbral la razón entre rozamiento y normal da el coeficiente mínimo. Comprueba que $0{,}4\cdot110\,\mathrm N=44\,\mathrm N$.`)
 muro(';-0.5,0,-0.5,1.7,T')
 s(3,T`Un blocco di peso $P$ è premuto orizzontalmente contro la parete. Una fune verticale tira in alto con tensione $T<P$. Dato $\mu_s$ trova la minima spinta orizzontale necessaria per la quiete.|A block of weight $P$ is pushed horizontally against the wall. A vertical rope pulls up with tension $T<P$. Given $\mu_s$, find the least horizontal push needed for rest.|Un bloque de peso $P$ se presiona horizontalmente contra la pared. Una cuerda vertical tira hacia arriba con tensión $T<P$. Dado $\mu_s$ halla el empuje horizontal mínimo para el reposo.`,
 T`P:N T:N \mu_s`,'29 8 0.3;38 18 0.25;43 13 0.5;59 15 0.4;67 31 0.3;86 36 0.2;75 33 0.35','H_{min}:N',(p,t,m)=>(p-t)/m,T`\dfrac{@1-@2}{@3}`,
 T`N=H,\quad f=P-T,\quad \mu_s H\ge P-T`,
 T`La tensione riduce l’attrito richiesto. Per minimizzare la spinta usa l’uguaglianza al limite. L’attrito disponibile è $42\,\mathrm N$ e con la fune sostiene $75\,\mathrm N$.|Tension reduces the friction needed. To minimise the push use equality at the threshold. Available friction is $42\,\mathrm N$ and together with the rope supports $75\,\mathrm N$.|La tensión reduce el rozamiento necesario. Para minimizar el empuje usa la igualdad en el límite. El rozamiento disponible es $42\,\mathrm N$ y junto con la cuerda sostiene $75\,\mathrm N$.`)
}
