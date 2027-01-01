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
 const unit=u=>u==='%'?T`\%`:u?T`\,\mathrm{${u}}`:''
 const lines=v=>v.length===1?v[0]:T`\begin{gathered}${v.join(T`\\`)}\end{gathered}`
 function s(l,t,nomi,righe,richiesta,calcolo,formula,legge,spiegazione){
  gruppo(t)
  const dati=nomi.split(' ').map(u=>u.split(':'))
  const [q,U]=richiesta.split(':')
  const letterale=q+'='+formula.replace(/@g/g,'g').replace(/@(\d)/g,(_,n)=>dati[n-1][0])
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
    const valori=formula.replace(/@g/g,'10').replace(/@(\d)/g,(_,n)=>z[n-1]<0?'('+num(z[n-1])+')':num(z[n-1]))
    guida(t,[...tr,...[legge].flat(),letterale,q+'='+T`\left(${valori}\right)`+unit(U),r],spiegazione)
   }
  })
 }

 const grav=T`Usa $g=10\,\mathrm{m/s^2}$.|Use $g=10\,\mathrm{m/s^2}$.|Usa $g=10\,\mathrm{m/s^2}$.`.split('|')
 const G=t=>t.split('|').map((s,i)=>s+' '+grav[i]).join('|')
 const blocco={poligoni:'-0.65,-0.5 0.65,-0.5 0.65,0.5 -0.65,0.5',linee:'-2.8,-0.56 2.8,-0.56',punti:'0,0,,pieno'}
 const verticale='0,0,0,-1.45,P;0,0,0,1.45,N'
 const orizz=(f='F',r='R')=>fig('Spinta e resistenza sul carrello.|Push and resistance on the trolley.|Empuje y resistencia sobre el carrito.',{...blocco,frecce:verticale+';0,0,2.4,0,'+f+';0,0,-1.9,0,'+r})
 parte('moto','Risultante e variazione di velocità|Net force and change in velocity|Fuerza resultante y cambio de velocidad',['risultante','inerzia','newton'])
 orizz()
 s(1,T`Un carrello avanza a velocità costante su un binario rettilineo orizzontale. La resistenza $R$ è la somma di due contributi $R_1,R_2$. Quanto vale l’unica spinta in avanti $F$?|A trolley travels at constant velocity along a straight level track. Resistance $R$ consists of two contributions $R_1,R_2$. Find the only forward push $F$.|Un carrito avanza a velocidad constante por una vía recta horizontal. La resistencia $R$ suma dos contribuciones $R_1,R_2$. Halla el único empuje hacia delante $F$.`,
 'R_1:N R_2:N','5.2 1.8;11.4 3.8;14.5 4.7;18 3.4;22.8 2.7;51 9.5','F:N',(a,b)=>a+b,'@1+@2')
 fig('Vista dall’alto di un disco sul ghiaccio.|Top view of a puck on ice.|Vista superior de un disco sobre hielo.',{cerchi:'0,0,0.45',frecce:'0,0,2.2,0,A;0,0,0,1.65,B',punti:'0,0,,pieno'})
 s(2,T`Un disco di massa $m$ riceve due sole forze orizzontali perpendicolari $A,B$. Peso e normale si compensano. Trova il modulo dell’accelerazione.|A puck of mass $m$ experiences just two horizontal forces $A,B$ at right angles. Weight and normal force balance. Find the acceleration magnitude.|Sobre un disco de masa $m$ actúan solo dos fuerzas horizontales perpendiculares $A,B$. Peso y normal se compensan. Halla el módulo de la aceleración.`,
 'm:kg A:N B:N','0.5 1.2 1.6;0.2 0.8 0.6;0.4 2.4 0.7;0.8 3 4;0.25 1.5 0.8;0.25 1.2 0.5;0.6 2.4 1.8','a:m/s^2',(m,a,b)=>Math.hypot(a,b)/m,T`\dfrac{\sqrt{@2^2+@3^2}}{@1}`,
 T`F_R^2=A^2+B^2,\qquad F_R=ma`,
 T`Le frecce sono perpendicolari. Trova la risultante con Pitagora e dividila per la massa. Le accelerazioni sui due assi valgono $4\,\mathrm{m/s^2}$ e $3\,\mathrm{m/s^2}$ e ricostruiscono lo stesso modulo.|The arrows are perpendicular. Find the net force using Pythagoras and divide by mass. The accelerations on the axes are $4\,\mathrm{m/s^2}$ and $3\,\mathrm{m/s^2}$ and give the same magnitude.|Las flechas son perpendiculares. Halla la resultante con Pitágoras y divide por la masa. Las aceleraciones en los ejes son $4\,\mathrm{m/s^2}$ y $3\,\mathrm{m/s^2}$ y dan el mismo módulo.`)
 orizz()
 s(2,T`Su una pista orizzontale un carrello di massa $m$ accelera verso destra con modulo $a$. Agiscono una spinta $F$ a destra e una resistenza a sinistra. Trova il modulo $R$ della resistenza.|On a level track a trolley of mass $m$ accelerates rightwards with magnitude $a$. A push $F$ acts to the right and a resistance to the left. Find the resistance magnitude $R$.|En una pista horizontal un carrito de masa $m$ acelera hacia la derecha con módulo $a$. Actúan un empuje $F$ a la derecha y una resistencia a la izquierda. Halla el módulo $R$ de la resistencia.`,
 'm:kg a:m/s^2 F:N','5 2.5 18;4 1.5 10;9 0.8 12;12 1.2 21;7.5 2 19;24 0.5 27','R:N',(m,a,f)=>f-m*a,T`@3-@1\cdot @2`)
 orizz()
 s(3,T`Su una pista orizzontale un carrello di massa $m$ parte con velocità $v_i$ verso destra. Per un tempo $t$ agiscono forze costanti $F$ a destra e $R$ a sinistra. Trova la velocità finale, positiva a destra.|On a level track a trolley of mass $m$ starts with rightward velocity $v_i$. For time $t$ constant forces $F$ to the right and $R$ to the left act. Find the final velocity, positive to the right.|En una pista horizontal un carrito de masa $m$ parte con velocidad $v_i$ hacia la derecha. Durante un tiempo $t$ actúan fuerzas constantes $F$ a la derecha y $R$ a la izquierda. Halla la velocidad final, positiva a la derecha.`,
 'm:kg v_i:m/s t:s F:N R:N','4 3 2 13 8;6 7 3 9 15;2 5 1.5 12 6;8 5 4 14 14;10 12 6 8 18;5 8 2 9 12;7 9 3.5 6 16','v_f:m/s',(m,v,t,f,r)=>v+t*(f-r)/m,T`@2+@3\cdot\dfrac{@4-@5}{@1}`,
 T`F-R=ma,\qquad v_f-v_i=at`,
 T`La forza risultante è negativa e costante, perciò la velocità diminuisce in modo uniforme. La variazione è $-5\,\mathrm{m/s}$. Il carrello va ancora a destra, anche se accelera verso sinistra.|The net force is negative and constant, so velocity decreases uniformly. The change is $-5\,\mathrm{m/s}$. The trolley still moves right even though it accelerates to the left.|La resultante es negativa y constante, así que la velocidad disminuye uniformemente. La variación es $-5\,\mathrm{m/s}$. El carrito sigue hacia la derecha aunque acelera hacia la izquierda.`)

 parte('bilancia','Il peso e la lettura della bilancia|Weight and the scale reading|Peso y lectura de la báscula',['forze','newton','inerzia'])
 const bilancia=()=>fig('Forze sul campione in ascensore.|Forces on the sample in a lift.|Fuerzas sobre la muestra en un ascensor.',{...blocco,linee:'-1.6,-0.56 1.6,-0.56',frecce:verticale})
 bilancia()
 s(1,G(T`Una bilancia in un ascensore in salita a velocità costante indica $N$ in newton. Qual è la massa del pacco sulla bilancia?|A scale in a lift rising at constant speed reads $N$ in newtons. What is the mass of the parcel on the scale?|Una báscula en un ascensor que sube a velocidad constante marca $N$ en newtons. ¿Cuál es la masa del paquete sobre la báscula?`),
 'N:N','46;73;84;115;152;246','m:kg',n=>n/10,T`\dfrac{@1}{@g}`)
 bilancia()
 s(2,G(T`Un pacco di massa $m$ poggia sulla bilancia. L’ascensore sale ma rallenta con accelerazione di modulo $a$. Trova la lettura in newton.|A parcel of mass $m$ rests on the scale. The lift moves up but slows down with acceleration of magnitude $a$. Find the reading in newtons.|Un paquete de masa $m$ está sobre la báscula. El ascensor sube pero frena con aceleración de módulo $a$. Halla la lectura en newtons.`),
 'm:kg a:m/s^2','3.2 1.5;4.8 1.2;8.5 2;7.2 0.5;12 2.4;16 1.8;5.5 1.6','N:N',(m,a)=>m*(10-a),T`@1(@g-@2)`,
 T`a_y=-a,\qquad N-mg=-ma`,
 T`Scegli positivo il verso in alto. Per rallentare in salita serve un’accelerazione verso il basso. La lettura è inferiore al peso di $55\,\mathrm N$ e la differenza di $8{,}8\,\mathrm N$ equivale a massa per decelerazione.|Take up as positive. Slowing on the way up requires downward acceleration. The reading is less than the weight of $55\,\mathrm N$ and the difference of $8{,}8\,\mathrm N$ equals mass times deceleration.|Toma positivo hacia arriba. Para frenar al subir hace falta acelerar hacia abajo. La lectura es inferior al peso de $55\,\mathrm N$ y la diferencia de $8{,}8\,\mathrm N$ equivale a masa por deceleración.`)
 bilancia()
 s(2,G(T`Un ascensore in discesa sta frenando con accelerazione di modulo $a$. La bilancia sotto una borsa segna $N$ in newton. Trova la massa della borsa.|A descending lift is braking with acceleration magnitude $a$. The scale under a bag reads $N$ in newtons. Find the bag’s mass.|Un ascensor que baja frena con aceleración de módulo $a$. La báscula bajo una bolsa marca $N$ en newtons. Halla la masa de la bolsa.`),
 'a:m/s^2 N:N','1.2 56;0.5 84;1.4 114;1.5 69;2.5 100;0.8 54','m:kg',(a,n)=>n/(10+a),T`\dfrac{@2}{@g+@1}`)
 bilancia()
 s(3,T`Lo stesso pacco dà lettura $N_0$ in un ascensore fermo e $N$ quando accelera. Il campo gravitazionale vale $g$. Trova l’accelerazione con segno, positiva in alto.|The same parcel gives reading $N_0$ in a stationary lift and $N$ when the lift accelerates. The gravitational field has magnitude $g$. Find the signed acceleration, positive upwards.|El mismo paquete da una lectura $N_0$ en un ascensor parado y $N$ cuando acelera. El campo gravitatorio tiene módulo $g$. Halla la aceleración con signo, positiva hacia arriba.`,
 'N_0:N N:N g:m/s^2','49 54 9.8;98 83 9.8;147 168 9.8;39.2 31.2 9.8;58.8 64.2 9.8;78.4 76 9.8;68.6 60.2 9.8','a_y:m/s^2',(p,n,g)=>g*(n-p)/p,T`@3\cdot\dfrac{@2-@1}{@1}`,
 T`N_0=mg,\qquad N-N_0=ma_y`,
 T`Usa la prima lettura per ricavare la massa, $7\,\mathrm{kg}$, poi applica il secondo principio alla seconda lettura. Il peso supera la normale di $8{,}4\,\mathrm N$, quindi il segno è negativo.|Use the first reading to obtain the mass, $7\,\mathrm{kg}$, then apply Newton’s second law to the second reading. Weight exceeds the normal force by $8{,}4\,\mathrm N$, so the sign is negative.|Usa la primera lectura para obtener la masa, $7\,\mathrm{kg}$, y aplica la segunda ley a la segunda lectura. El peso supera la normal en $8{,}4\,\mathrm N$, así que el signo es negativo.`)


 parte('interazioni','Due corpi e due diagrammi delle forze|Two bodies and two force diagrams|Dos cuerpos y dos diagramas de fuerzas',['azione-reazione','newton'])
 const pattini=()=>fig('Spinte orizzontali su pattinatori diversi.|Horizontal pushes on different skaters.|Empujes horizontales sobre dos patinadores.',{cerchi:'-1,0,0.43;1,0,0.43',frecce:'-1,0,-2.8,0,F_A;1,0,2.8,0,F_B',etichette:'-1,0.7,A;1,0.7,B'})
 pattini()
 s(1,T`Due pattinatori si respingono su ghiaccio liscio. $A$, di massa $m_A$, accelera verso sinistra con modulo $a_A$. Qual è il modulo della forza che esercita su $B$?|Two skaters push apart on smooth ice. $A$, of mass $m_A$, accelerates to the left with magnitude $a_A$. Find the magnitude of the force exerted by this skater on $B$.|Dos patinadores se empujan en hielo liso. $A$, de masa $m_A$, acelera a la izquierda con módulo $a_A$. Halla el módulo de la fuerza que ejerce sobre $B$.`,
 'm_A:kg a_A:m/s^2','58 0.6;66 1.2;49 0.8;72 0.45;54 1.1;63 0.7','F_B:N',(m,a)=>m*a,T`@1\cdot @2`)
 pattini()
 s(2,T`Due pattinatori si respingono su ghiaccio liscio. Date le masse $m_A,m_B$ e il modulo $a_A$ dell’accelerazione del primo durante la spinta, trova il modulo dell’accelerazione del secondo nello stesso istante.|Two skaters push apart on smooth ice. Given masses $m_A,m_B$ and the magnitude $a_A$ of the first skater’s acceleration during the push, find the second skater’s acceleration magnitude at the same instant.|Dos patinadores se empujan en hielo liso. Conocidas las masas $m_A,m_B$ y el módulo $a_A$ de la aceleración del primero durante el empuje, halla el módulo de la aceleración del segundo en ese instante.`,
 'm_A:kg m_B:kg a_A:m/s^2','48 60 1.5;56 70 0.8;72 54 0.9;63 45 1.25;66 75 1;68 80 1.4;54 72 1.2','a_B:m/s^2',(m,n,a)=>m*a/n,T`\dfrac{@1\cdot @3}{@2}`,
 T`\vec F_A=-\vec F_B,\qquad m_A a_A=m_B a_B`,
 T`Il terzo principio uguaglia i moduli delle due spinte. Applica poi il secondo principio a ciascuno. La spinta vale $64{,}8\,\mathrm N$ per entrambi e il pattinatore più pesante accelera meno.|Newton’s third law gives equal push magnitudes. Apply the second law to each skater. The force magnitude is $64{,}8\,\mathrm N$ for both and the heavier skater accelerates less.|La tercera ley iguala los módulos de los empujes. Aplica la segunda ley a cada patinador. La fuerza vale $64{,}8\,\mathrm N$ para ambos y el más pesado acelera menos.`)
 fig('Forze orizzontali sui due blocchi a contatto, rappresentati separatamente.|Horizontal forces on the touching blocks, drawn separately.|Fuerzas horizontales sobre los bloques en contacto, dibujados por separado.',{poligoni:'0,0 1,0 1,1 0,1;3,0 4,0 4,1 3,1',frecce:'-1.6,0.5,0,0.5;1,0.5,0.2,0.5;3,0.5,3.8,0.5',etichette:'-0.8,0.82,F;0.5,1.3,A;3.5,1.3,B;0.5,0.77,C;3.5,0.77,C'})
 s(2,T`Due blocchi di masse $m_A,m_B$ si toccano su un piano orizzontale liscio. Una spinta orizzontale $F$ sul blocco sinistro li accelera insieme verso destra. Trova il modulo $C$ della forza di contatto.|Two blocks of masses $m_A,m_B$ touch on a smooth level surface. A horizontal push $F$ on the left block accelerates both to the right. Find the magnitude $C$ of the contact force.|Dos bloques de masas $m_A,m_B$ se tocan en un plano horizontal liso. Un empuje horizontal $F$ sobre el izquierdo acelera ambos hacia la derecha. Halla el módulo $C$ de la fuerza de contacto.`,
 'm_A:kg m_B:kg F:N','4 7 33;5 8 39;7.5 2.5 24;3.5 4.5 28;6 9 54;8 5 52','C:N',(a,b,f)=>f*b/(a+b),T`\dfrac{@3\cdot @2}{@1+@2}`)
 fig('Forze orizzontali con traino su B e resistenza solo su A.|Horizontal forces with a pull on B and resistance on A only.|Fuerzas horizontales con tracción en B y resistencia solo en A.',{poligoni:'0,0 1,0 1,1 0,1;4,0 5,0 5,1 4,1',linee:'1,0.5 4,0.5',frecce:'1,0.5,2,0.5,T;4,0.5,3,0.5,T;5,0.5,6.65,0.5,F;0,0.5,-1,0.5,R',etichette:'0.5,0.62,A;4.5,0.62,B'})
 s(3,T`Due slitte di masse $m_A,m_B$ viaggiano verso destra in piano con una fune ideale tesa. Una forza $F$ tira la seconda verso destra e solo la prima subisce una resistenza $R$ a sinistra. Entrambe le forze sono orizzontali. Trova la tensione.|Two sledges of masses $m_A,m_B$ move right on level ground with a taut ideal rope. A force $F$ pulls the second rightwards and only the first experiences resistance $R$ to the left. Both forces are horizontal. Find the tension.|Dos trineos de masas $m_A,m_B$ avanzan a la derecha en horizontal con una cuerda ideal tensa. Una fuerza $F$ tira del segundo a la derecha y solo el primero sufre una resistencia $R$ hacia la izquierda. Ambas fuerzas son horizontales. Halla la tensión.`,
 'm_A:kg m_B:kg F:N R:N','6 8 34 6;9 7 47 7;5 12 60 9;7 4 25 3;12 6 55 10;15 9 42 6;8 7 52 7','T:N',(a,b,f,r)=>(a*f+b*r)/(a+b),T`\dfrac{@1\cdot @3+@2\cdot @4}{@1+@2}`,
 [T`F-R=(m_A+m_B)a,\qquad a=3\,\mathrm{m/s^2}`,T`T-R=m_Aa,\qquad T=R+m_A\dfrac{F-R}{m_A+m_B}`],
 T`Le tensioni interne si cancellano nel bilancio complessivo. Isola poi la prima slitta. Sulla seconda resta una forza netta di $21\,\mathrm N$, che dà la stessa accelerazione.|The internal tensions cancel in the overall balance. Then isolate the first sledge. The second has a net force of $21\,\mathrm N$, giving the same acceleration.|Las tensiones internas se cancelan en el balance total. Aísla luego el primer trineo. En el segundo queda una fuerza neta de $21\,\mathrm N$, que produce la misma aceleración.`)

 parte('molle','Dalla molla all’attrito|From springs to friction|Del muelle al rozamiento',['forze','attrito','newton'])
 const molla=f=>fig('Molla allungata a sinistra del blocco.|Stretched spring to the left of the block.|Muelle estirado a la izquierda del bloque.',{...blocco,linee:'-3.1,-0.56 2.7,-0.56;-3,-0.56 -3,0.8;-3,0.32 -2.7,0.32 -2.5,0.52 -2.3,0.12 -2.1,0.52 -1.9,0.12 -1.7,0.52 -1.5,0.12 -1.3,0.52 -1.1,0.32 -0.65,0.32',frecce:verticale+';0,0,-1.7,0'+f,etichette:'-1.96,-0.12,F_e;-2.1,0.86,k'})
 molla('')
 s(1,T`Un blocco di massa $m$ è su una guida orizzontale liscia. Lo tira una molla ideale di costante $k$, allungata di $x$. Calcola il modulo dell’accelerazione in quell’istante.|A block of mass $m$ is on a smooth horizontal guide. An ideal spring of stiffness $k$ stretched by $x$ pulls it. Find the acceleration magnitude at that instant.|Un bloque de masa $m$ está sobre una guía horizontal lisa. Tira de él un muelle ideal de constante $k$ estirado $x$. Halla el módulo de la aceleración en ese instante.`,
 'm:kg k:N/m x:m','2.5 150 0.08;3 240 0.06;4 180 0.09;6 420 0.04;1.5 90 0.07;5 350 0.12','a:m/s^2',(m,k,x)=>k*x/m,T`\dfrac{@2\cdot @3}{@1}`)
 molla(';0,0,2.1,0,F')
 s(2,T`Una mano tira verso destra con forza orizzontale $F$ un blocco di massa $m$ su una guida orizzontale liscia. Una molla ideale di costante $k$ tira a sinistra. Quale allungamento dà accelerazione $a$ verso destra?|A hand pulls a block rightwards with horizontal force $F$. The block has mass $m$ and slides on a smooth horizontal guide. An ideal spring of stiffness $k$ pulls left. What extension gives acceleration $a$ to the right?|Una mano tira hacia la derecha con fuerza horizontal $F$ de un bloque de masa $m$ en una guía horizontal lisa. Un muelle ideal de constante $k$ tira a la izquierda. ¿Qué alargamiento produce una aceleración $a$ hacia la derecha?`,
 'F:N m:kg k:N/m a:m/s^2','18 4 100 2;35 5 250 3;23 4 150 2;39 7 300 3;21 4 200 1.5;25 6 220 0.5;28 5 180 2','x:m',(f,m,k,a)=>(f-m*a)/k,T`\dfrac{@1-@2\cdot @4}{@3}`,
 T`F_e=kx,\quad F-F_e=ma,\quad kx=F-ma`,
 T`La forza della mano deve sia compensare la molla sia accelerare il blocco. Alla molla corrispondono $18\,\mathrm N$ e restano $10\,\mathrm N$ verso destra, come richiesto.|The hand must both balance the spring and accelerate the block. The spring accounts for $18\,\mathrm N$, leaving $10\,\mathrm N$ to the right as required.|La mano debe equilibrar el muelle y acelerar el bloque. Al muelle le corresponden $18\,\mathrm N$ y quedan $10\,\mathrm N$ hacia la derecha, como se pide.`)
 const attr=()=>fig('La trazione verticale alleggerisce il contatto.|The upward pull reduces the contact force.|La tracción vertical reduce la fuerza de contacto.',{...blocco,frecce:verticale+';0,0,2.1,0,F;0,0,-1.4,0,f;0.48,0.5,0.48,1.4,T'})
 attr()
 s(2,G(T`Un blocco fermo di massa $m$ su un piano orizzontale è tirato in alto da una fune verticale di tensione $T$. Dato il coefficiente statico $\mu_s$, trova la massima spinta orizzontale che consente la quiete.|A stationary block of mass $m$ on level ground is pulled up by a vertical rope of tension $T$. Given static friction coefficient $\mu_s$, find the greatest horizontal push allowing rest.|Una cuerda vertical tira hacia arriba de un bloque en reposo de masa $m$ con tensión $T$ sobre un plano horizontal. Dado el coeficiente estático $\mu_s$, halla el empuje horizontal máximo que permite el reposo.`),
 T`m:kg T:N \mu_s`,'4 8 0.4;7 15 0.36;6 19 0.5;10 35 0.42;8 27 0.3;12 40 0.45','F_{max}:N',(m,t,u)=>u*(10*m-t),T`@3(@1\cdot @g-@2)`)
 attr()
 s(3,G(T`Un blocco di massa $m$ scivola verso destra su un piano orizzontale. La fune tira in alto con tensione $T$. La spinta orizzontale $F$ è verso destra. Dato il coefficiente dinamico $\mu_d$, trova l’accelerazione con destra positiva.|A block of mass $m$ slides right on a level surface. A rope pulls vertically upwards with tension $T$. The horizontal push $F$ points right. Given kinetic friction coefficient $\mu_d$, find the acceleration with right positive.|Un bloque de masa $m$ desliza hacia la derecha en un plano horizontal. La cuerda tira verticalmente hacia arriba con tensión $T$. El empuje horizontal $F$ apunta a la derecha. Dado el coeficiente dinámico $\mu_d$, halla la aceleración con derecha positiva.`),
 T`m:kg T:N F:N \mu_d`,'8 20 24 0.2;5 18 6 0.25;4 15 9 0.24;10 26 15 0.25;6 30 9 0.3;12 36 30 0.25;8 24 10 0.25','a_x:m/s^2',(m,t,f,u)=>(f-u*(10*m-t))/m,T`\dfrac{@3-@4(@1\cdot @g-@2)}{@1}`,
 T`N=mg-T,\quad f=\mu_dN,\quad F-f=ma_x`,
 T`Il contatto esercita una normale di $56\,\mathrm N$. L’attrito di $14\,\mathrm N$ si oppone allo scorrimento. Supera la spinta, quindi il blocco rallenta mentre si muove a destra.|The surface exerts a normal force of $56\,\mathrm N$. Friction of $14\,\mathrm N$ opposes sliding. It exceeds the push, so the block slows while moving right.|La superficie ejerce una normal de $56\,\mathrm N$. El rozamiento de $14\,\mathrm N$ se opone al deslizamiento. Supera el empuje y el bloque frena mientras avanza a la derecha.`)


 parte('rampa','Scegliere gli assi sulla rampa|Choosing axes on a ramp|Elegir los ejes en una rampa',['applicazioni','newton','attrito'])
 const rampa=(f='',extra='')=>fig('Peso verticale e reazione perpendicolare alla rampa.|Vertical weight and reaction normal to the ramp.|Peso vertical y reacción perpendicular a la rampa.',{linee:'0,0 4,0 4,3 0,0',punti:'2,1.5,,pieno',frecce:'2,1.5,2,0.28,P;2,1.5,1.1,2.7,N'+f,etichette:'4.28,1.5,h;0.7,0.88,L;2,-0.22,b'+extra})
 rampa()
 s(1,G(T`Un blocco è libero di scivolare su una rampa liscia alta $h$ e lunga $L$. Quanto vale il modulo dell’accelerazione lungo la rampa?|A block is free to slide on a smooth ramp of height $h$ and length $L$. Find the acceleration magnitude along the ramp.|Un bloque puede deslizar libremente por una rampa lisa de altura $h$ y longitud $L$. Halla el módulo de la aceleración en la rampa.`),
 'h:m L:m','0.7 2;1.4 4;1.25 5;2.2 5.5;0.9 2.4;1.35 3','a:m/s^2',(h,l)=>10*h/l,T`@g\cdot\dfrac{@1}{@2}`)
 rampa(';2,1.5,3.35,2.5125',';3.3,2.77,T')
 s(2,G(T`Una fune parallela tira un blocco di massa $m$ verso la cima di una rampa liscia con tensione $T$. Nota la frazione $q=\dfrac hL$, trova l’accelerazione lungo la rampa, positiva in salita.|A parallel rope pulls a block of mass $m$ up a smooth ramp with tension $T$. Given the ratio $q=\dfrac hL$, find the acceleration along the ramp, positive uphill.|Una cuerda paralela tira de un bloque de masa $m$ hacia arriba por una rampa lisa con tensión $T$. Conocida la razón $q=\dfrac hL$, halla la aceleración en la rampa, positiva en subida.`),
 'm:kg T:N q','2.5 11 0.32;6 18 0.4;5 25 0.5;4 13 0.25;10 35 0.55;8 38 0.45;7 21 0.48','a:m/s^2',(m,t,q)=>t/m-10*q,T`\dfrac{@2}{@1}-@g\cdot @3`,
 T`P_{\parallel}=mgq,\qquad T-P_{\parallel}=ma`,
 T`Il peso agisce lungo la discesa con $33{,}6\,\mathrm N$. La fune ne compensa solo una parte. Moltiplicando il risultato per la massa si ritrova la risultante di $-12{,}6\,\mathrm N$.|Weight pulls downhill with $33{,}6\,\mathrm N$. The rope balances only part of it. Multiplying the result by mass recovers the net force of $-12{,}6\,\mathrm N$.|El peso tira cuesta abajo con $33{,}6\,\mathrm N$. La cuerda solo compensa una parte. Al multiplicar el resultado por la masa se recupera la resultante de $-12{,}6\,\mathrm N$.`)
 rampa(';2,1.5,3.3,1.5,F')
 s(2,T`Una rampa liscia ha dimensioni $h:b:L=3:4:5$. Un blocco di peso $P$ riceve una spinta orizzontale $F$ verso il lato alto. Calcola la reazione normale del piano.|A smooth ramp has dimensions $h:b:L=3:4:5$. A block of weight $P$ experiences a horizontal push $F$ towards the high side. Find the normal force.|Una rampa lisa tiene dimensiones $h:b:L=3:4:5$. Un bloque de peso $P$ recibe un empuje horizontal $F$ hacia el lado alto. Calcula la reacción normal del plano.`,
 'P:N F:N','72 31;59 17;44 16;85 42;128 65;92 26','N:N',(p,f)=>(4*p+3*f)/5,T`\dfrac{4\cdot @1+3\cdot @2}{5}`)
 rampa(';2,1.5,3.4,1.5,F;2,1.5,1.04,0.78',';1.03,0.53,f')
 s(3,G(T`Un blocco di massa $m$ scivola in salita su una rampa con $h:b:L=3:4:5$. Una spinta orizzontale $F$ è diretta verso il lato alto. Dato il coefficiente dinamico $\mu_d$, calcola l’accelerazione lungo la rampa con salita positiva.|A block of mass $m$ slides uphill on a ramp with $h:b:L=3:4:5$. A horizontal push $F$ points towards the high side. Given kinetic friction coefficient $\mu_d$, find the acceleration along the ramp, positive uphill.|Un bloque de masa $m$ desliza cuesta arriba en una rampa con $h:b:L=3:4:5$. Un empuje horizontal $F$ apunta al lado alto. Dado el coeficiente dinámico $\mu_d$, halla la aceleración en la rampa con subida positiva.`),
 T`m:kg F:N \mu_d`,'5 60 0.2;8 76 0.15;4 64 0.25;6 60 0.2;7 84 0.15;10 95 0.3;4 50 0.25','a:m/s^2',(m,f,u)=>(4*f-30*m-u*(40*m+3*f))/(5*m),T`\dfrac{4\cdot @2-3\cdot @1\cdot @g-@3(4\cdot @1\cdot @g+3\cdot @2)}{5\cdot @1}`,
 [T`N=\dfrac{4mg+3F}{5}=62\,\mathrm N`,T`ma=\dfrac{4F-3mg}{5}-\mu_d N`],
 T`La spinta aumenta la normale. L’attrito è verso valle perché il blocco sale. In salita agiscono $40\,\mathrm N$, in discesa $24\,\mathrm N$ di peso e $15{,}5\,\mathrm N$ di attrito. La piccola differenza è positiva.|The push increases the normal force. Friction acts downhill because the block moves up. The uphill force is $40\,\mathrm N$, opposed by $24\,\mathrm N$ from gravity and $15{,}5\,\mathrm N$ from friction. The small difference is positive.|El empuje aumenta la normal. El rozamiento apunta cuesta abajo porque el bloque sube. Actúan $40\,\mathrm N$ hacia arriba y, en contra, $24\,\mathrm N$ del peso y $15{,}5\,\mathrm N$ de rozamiento. La pequeña diferencia es positiva.`)

 parte('curve','In curva a velocità di modulo costante|Turning at constant speed|Curvas a rapidez constante',['risultante-radiale','newton','attrito'])
 const curva=f=>fig('Vista dall’alto. Velocità tangente e forza verso il centro.|Top view. Tangential velocity and inward force.|Vista superior. Velocidad tangente y fuerza hacia el centro.',{cerchi:'0,0,1.85,foro',punti:'0,0,O,centro;1.85,0,,pieno',tratteggi:'0,0 1.85,0',frecce:'1.85,0,1.85,1.5,v;1.85,0,0.62,0',etichette:'1,-0.28,r;0.75,0.22,'+f})
 curva('T')
 s(1,T`Un disco di massa $m$ gira sul piano orizzontale liscio, trattenuto da un filo orizzontale. Il raggio è $r$ e la rapidità costante è $v$. Trova la tensione.|A puck of mass $m$ moves on a smooth level surface, held by a horizontal string. The radius is $r$ and the constant speed is $v$. Find the tension.|Un disco de masa $m$ gira en un plano horizontal liso sujeto por un hilo horizontal. El radio es $r$ y la rapidez constante es $v$. Halla la tensión.`,
 'm:kg r:m v:m/s','0.45 0.6 2;0.24 0.8 3;0.35 0.5 2.5;0.18 0.9 4;0.36 1.2 5;0.4 0.8 1.8','T:N',(m,r,v)=>m*v*v/r,T`\dfrac{@1\cdot @3^2}{@2}`)
 curva('f')
 s(2,G(T`Un’auto percorre una curva orizzontale di raggio $r$ a rapidità costante $v$. Solo l’attrito statico fornisce la forza orizzontale. Trova il minimo coefficiente necessario per non slittare.|A car takes a level bend of radius $r$ at constant speed $v$. Static friction alone supplies the horizontal force. Find the least coefficient needed to avoid skidding.|Un coche toma una curva horizontal de radio $r$ con rapidez constante $v$. Solo el rozamiento estático aporta la fuerza horizontal. Halla el coeficiente mínimo para no derrapar.`),
 'r:m v:m/s','50 13;80 16;72 18;100 25;45 12;90 21;64 16',T`\mu_{min}`,(r,v)=>v*v/(10*r),T`\dfrac{@2^2}{@g\cdot @1}`,
 T`f=\dfrac{mv^2}{r},\qquad f\le\mu_s mg`,
 T`Al limite l’attrito richiesto è pari al massimo disponibile. La massa si semplifica. Moltiplica il coefficiente trovato per la gravità e ritrovi l’accelerazione radiale di $4\,\mathrm{m/s^2}$.|At the threshold the required friction equals the maximum available. Mass cancels. Multiplying the coefficient by gravitational acceleration recovers the radial acceleration of $4\,\mathrm{m/s^2}$.|En el límite el rozamiento requerido iguala al máximo disponible. La masa se simplifica. Multiplica el coeficiente por la gravedad para recuperar la aceleración radial de $4\,\mathrm{m/s^2}$.`)
 curva('T')
 s(2,T`Un filo orizzontale regge al massimo $T_{max}$. Tiene un disco di massa $m$ su una traiettoria circolare di raggio $r$ su un piano orizzontale liscio. Calcola la massima rapidità costante.|A horizontal string can sustain at most $T_{max}$. It holds a puck of mass $m$ on a circle of radius $r$ on a smooth level surface. Find the greatest constant speed.|Un hilo horizontal soporta como máximo $T_{max}$. Mantiene un disco de masa $m$ en una circunferencia de radio $r$ sobre un plano horizontal liso. Halla la rapidez constante máxima.`,
 'T_{max}:N m:kg r:m','8 0.4 0.8;10 0.2 0.5;15 0.3 0.72;27 0.6 0.8;18 0.45 0.9;20 0.5 1.6','v_{max}:m/s',(t,m,r)=>Math.sqrt(t*r/m),T`\sqrt{\dfrac{@1\cdot @3}{@2}}`)
 curva('f')
 s(3,G(T`Una moneta gira senza slittare su un disco orizzontale, a distanza $r$ dall’asse e a rapidità costante $v$. La massa è $m$ e il coefficiente statico è $\mu_s$. Trova la differenza tra attrito massimo ed effettivo in modulo.|A coin rotates without slipping on a horizontal disc at radius $r$ and constant speed $v$. Its mass is $m$ and the static friction coefficient is $\mu_s$. Find how much the maximum friction magnitude exceeds the actual one.|Una moneda gira sin deslizar sobre un disco horizontal a distancia $r$ del eje y con rapidez constante $v$. Su masa es $m$ y el coeficiente estático es $\mu_s$. Halla la diferencia entre el módulo del rozamiento máximo y el efectivo.`),
 T`r:m v:m/s m:kg \mu_s`,'0.2 0.6 0.01 0.35;0.16 0.8 0.006 0.5;0.1 0.5 0.008 0.45;0.24 1.2 0.005 0.6;0.32 0.8 0.009 0.4;0.25 1 0.007 0.5;0.18 0.6 0.006 0.45',T`\Delta f:N`,(r,v,m,u)=>m*(10*u-v*v/r),T`@3\left(@4\cdot @g-\dfrac{@2^2}{@1}\right)`,
 T`f_{max}=\mu_s mg,\qquad f=\dfrac{mv^2}{r}`,
 T`L’attrito effettivo è la forza che mantiene la moneta in curva. Vale $0{,}012\,\mathrm N$, meno del limite di $0{,}027\,\mathrm N$. Il margine positivo conferma che la moneta può restare solidale al disco.|Actual friction keeps the coin in circular motion. It is $0{,}012\,\mathrm N$, below the limit of $0{,}027\,\mathrm N$. A positive margin confirms the coin can move with the disc.|El rozamiento efectivo mantiene la moneda en la curva. Vale $0{,}012\,\mathrm N$, menos que el límite de $0{,}027\,\mathrm N$. El margen positivo confirma que la moneda puede girar con el disco.`)
}
