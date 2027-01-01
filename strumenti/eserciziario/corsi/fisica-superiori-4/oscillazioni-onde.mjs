import {fisica} from '../../fisica-scuola.mjs'

export default function(b){
 const {parte,F,num,s,misure,righe,polilinea}=fisica(b),T=String.raw
 const fig=(tit,{linee='',etichette='',...extra})=>b.schema(F(tit,linee,etichette,extra))
 const con=t=>d=>t.split('|').map((p,i)=>p+' '+d.split('|')[i]).join('|')
 function serie(l,t,campi,casi,uscita,calcolo,formula,legge,nota){
  const nomi=campi.split(' ').map(c=>c.split(':')[0])
  const [q,u]=uscita.split(':')
  const dati=casi.split(';').map(r=>r.split(' ').map(Number))
  const valori=dati.at(-1)
  const lett=q+'='+formula.replace(/@g/g,'g').replace(/@(\d)/g,(_,n)=>nomi[n-1])
  const numeri=formula.replace(/@g/g,'10').replace(/@(\d)/g,(_,n)=>valori[n-1]<0?'('+num(valori[n-1])+')':num(valori[n-1]))
  const sost=q+'='+T`\left(${numeri}\right)`+(u?T`\,\mathrm{${u}}`:'')
  s(l,t,dati,(...z)=>{
   const r=misure(uscita,calcolo(...z))
   const esempio=z.every((x,j)=>x===valori[j])&&Boolean(nota)
   return [misure(campi,...z),esempio?r:righe(lett,r)]
  },nota?[...[legge].flat(),lett,sost]:null,nota)
 }

 parte('andata-ritorno','Periodo e misura delle oscillazioni|Period and timing of oscillations|Periodo y medida de oscilaciones',['periodo-frequenza','moto-armonico'])
 const forma=()=>fig('Spostamento nel tempo. I massimi consecutivi distano un periodo.|Displacement over time. Consecutive peaks are one period apart.|Desplazamiento en el tiempo. Los máximos consecutivos distan un periodo.',{frecce:'0,0,9,0,t;0,-1.7,0,2.1,x',linee:polilinea(t=>[t,1.3*Math.cos(.5*Math.PI*t)],0,8),tratteggi:'0,1.3 8,1.3;4,1.3 4,0;8,1.3 8,0',etichette:'-0.55,1.3,A;4,1.9,M;8,1.9,N'})
 forma()
 serie(1,T`Un sensore registra $n$ cicli completi in $\Delta t$, misurati tra due massimi. Trova la frequenza.|A sensor records $n$ complete cycles in $\Delta t$ between two peaks. Find the frequency.|Un sensor registra $n$ ciclos completos en $\Delta t$ entre dos máximos. Halla la frecuencia.`,
 T`n \Delta{t}:s`,'18 7.5;45 12;68 8;74 16;108 9;84 22.4','f:Hz',(n,t)=>n/t,T`\dfrac{@1}{@2}`)
 forma()
 serie(2,T`Per un moto armonico conti $N$ massimi, includendo il primo a $t_i$ e l’ultimo a $t_f$. Trova il periodo.|For harmonic motion you count $N$ peaks, including the first at $t_i$ and the last at $t_f$. Find the period.|En un movimiento armónico cuentas $N$ máximos, incluidos el primero en $t_i$ y el último en $t_f$. Halla el periodo.`,
 'N t_i:s t_f:s','11 1.4 6.8;16 2.2 11.8;9 0.6 3.8;21 0.9 13.5;25 4.2 13.2;7 1.25 4.85;13 1.8 7.2','T:s',(n,a,b)=>(b-a)/(n-1),T`\dfrac{@3-@2}{@1-1}`,
 T`t_f=t_i+(N-1)T`,
 T`Ogni intervallo tra due massimi consecutivi dura un periodo. Tredici massimi delimitano dodici intervalli. Il controllo dà $1{,}8+12\cdot0{,}45=7{,}2$ in secondi.|Each interval between consecutive peaks lasts one period. Thirteen peaks delimit twelve intervals. The check gives $1{,}8+12\cdot0{,}45=7{,}2$ in seconds.|Cada intervalo entre máximos consecutivos dura un periodo. Trece máximos delimitan doce intervalos. La comprobación da $1{,}8+12\cdot0{,}45=7{,}2$ en segundos.`)
 const linea=()=>fig('Oscillazione rettilinea fra due estremi simmetrici.|Straight-line oscillation between symmetric endpoints.|Oscilación rectilínea entre extremos simétricos.',{frecce:'-3.5,0,3.8,0,x',linee:'-2.6,-0.25 -2.6,0.25;0,-0.25 0,0.25;2.6,-0.25 2.6,0.25',etichette:'-2.6,-0.7,−A;0,-0.7,O;2.6,-0.7,A',cerchi:'1,0,0.26'})
 linea()
 serie(2,T`Un punto oscilla armonicamente fra $-A$ e $A$ a frequenza $f$. Trova la distanza totale percorsa in $n$ periodi completi, in metri. L’ampiezza è in centimetri.|A point oscillates harmonically between $-A$ and $A$ at frequency $f$. Find the total distance travelled in $n$ full periods in metres. The amplitude is in centimetres.|Un punto oscila armónicamente entre $-A$ y $A$ con frecuencia $f$. Halla la distancia total recorrida en $n$ periodos completos en metros. La amplitud está en centímetros.`,
 'A:cm f:Hz n','4.5 2 7;6 3.5 11;3.2 0.8 25;7.2 6 9;5.5 2.5 16;12 1.2 18','s:m',(a,f,n)=>4*a*n/100,T`\dfrac{4\cdot @1\cdot @3}{100}`)
 linea()
 serie(3,T`Un punto parte dall’estremo positivo di un moto armonico. Il primo passaggio per il centro avviene dopo $\tau$. A quale istante avviene il passaggio numero $j$ per il centro, contando entrambi i versi?|A point starts at the positive extreme of harmonic motion. It first passes through the centre after $\tau$. When is crossing number $j$, counting both directions?|Un punto parte del extremo positivo de un movimiento armónico. Pasa por el centro por primera vez al cabo de $\tau$. ¿En qué instante ocurre el paso número $j$ por el centro, contando ambos sentidos?`,
 T`\tau:s j`,'0.08 9;0.12 14;0.35 7;0.16 19;0.24 11;0.45 6;0.15 8','t_j:s',(t,n)=>t*(2*n-1),T`@1(2\cdot @2-1)`,
 [T`\tau=\dfrac T4,\quad \Delta t=\dfrac T2=2\tau`,T`t_j=\tau+(j-1)\Delta t`],
 T`Il primo arrivo richiede un quarto di periodo, poi gli attraversamenti sono separati da mezzo periodo. Fra il primo e l’ottavo ci sono sette intervalli di $0{,}30\,\mathrm s$. Aggiungendo $0{,}15\,\mathrm s$ si arriva al tempo trovato.|The first arrival takes a quarter period, then crossings are half a period apart. There are seven intervals of $0{,}30\,\mathrm s$ between the first and eighth. Adding $0{,}15\,\mathrm s$ gives the time found.|La primera llegada tarda un cuarto de periodo y los pasos siguientes están separados por medio periodo. Entre el primero y el octavo hay siete intervalos de $0{,}30\,\mathrm s$. Al sumar $0{,}15\,\mathrm s$ se obtiene el tiempo hallado.`)


 parte('stato','Dal moto istantaneo all’ampiezza|From instantaneous motion to amplitude|Del movimiento instantáneo a la amplitud',['moto-armonico','velocita-posizione'])
 const istante=()=>fig('Posizione rispetto al centro. La figura mostra il caso di ascissa positiva.|Position relative to the centre. The sketch shows positive position.|Posición respecto al centro. La figura muestra el caso de abscisa positiva.',{frecce:'-3.5,0,3.8,0,x;1.6,0.8,0.2,0.8,a',cerchi:'1.6,0,0.24',tratteggi:'0,-0.4 0,1.3;-2.7,-0.4 -2.7,1.3;2.7,-0.4 2.7,1.3',etichette:'0,-0.75,O;2.7,-0.75,A;-2.7,-0.75,−A'})
 istante()
 serie(1,T`Un oscillatore armonico di pulsazione $\omega$ ha posizione con segno $x$ rispetto all’equilibrio. Trova l’accelerazione in unità SI.|A harmonic oscillator of angular frequency $\omega$ has signed position $x$ from equilibrium. Find its acceleration in SI units.|Un oscilador armónico de frecuencia angular $\omega$ tiene posición con signo $x$ respecto al equilibrio. Halla la aceleración en unidades SI.`,
 T`\omega:rad/s x:cm`,'5 7;8 -3;2.5 12;12 -5;14 2.5;4.5 -6','a:m/s^2',(w,x)=>-w*w*x/100,T`-\dfrac{@1^2\cdot @2}{100}`)
 istante()
 serie(2,T`Misuri nello stesso istante la posizione $x$ rispetto all’equilibrio e l’accelerazione $a$ di un punto in moto armonico. Ricava la pulsazione positiva.|At the same instant you measure position $x$ from equilibrium and acceleration $a$ of a point in harmonic motion. Find the positive angular frequency.|En un mismo instante mides la posición $x$ respecto al equilibrio y la aceleración $a$ de un punto en movimiento armónico. Halla la frecuencia angular positiva.`,
 'x:m a:m/s^2','0.06 -2.16;-0.05 2.45;0.12 -1.92;-0.16 1;0.09 -7.29;0.25 -1.5625;-0.08 5.12',T`\omega:rad/s`,(x,a)=>Math.sqrt(-a/x),T`\sqrt{-\dfrac{@2}{@1}}`,
 T`a=-\omega^2 x,\quad \omega^2=-\dfrac ax`,
 T`Accelerazione e posizione hanno segni opposti. Il rapporto cambiato di segno vale $64\,\mathrm{s^{-2}}$. La radice positiva restituisce il valore che verifica $-8^2(-0{,}08)=5{,}12$ in unità SI.|Acceleration and position have opposite signs. Negating the ratio gives $64\,\mathrm{s^{-2}}$. The positive root gives the value that satisfies $-8^2(-0{,}08)=5{,}12$ in SI units.|Aceleración y posición tienen signos opuestos. El cociente cambiado de signo vale $64\,\mathrm{s^{-2}}$. La raíz positiva da el valor que verifica $-8^2(-0{,}08)=5{,}12$ en unidades SI.`)
 linea()
 serie(2,T`Un punto in moto armonico ha ampiezza $A$ e pulsazione $\omega$. Qual è la rapidità in $x$? Esprimila in metri al secondo.|A point in harmonic motion has amplitude $A$ and angular frequency $\omega$. What is its speed at $x$? Express it in metres per second.|Un punto en movimiento armónico tiene amplitud $A$ y frecuencia angular $\omega$. ¿Cuál es la rapidez en $x$? Exprésala en metros por segundo.`,
 T`A:cm \omega:rad/s x:cm`,'10 4 6;13 7 -5;17 3 15;25 2.5 -7;15 8 -12;20 6 16','v_{abs}:m/s',(a,w,x)=>w*Math.sqrt(a*a-x*x)/100,T`\dfrac{@2\sqrt{@1^2-(@3)^2}}{100}`)
 linea()
 serie(3,T`Da un’unica misura di posizione $x$ e velocità $v$, nota la pulsazione $\omega$ del moto armonico, ricava l’ampiezza senza determinare la fase.|Given a single measurement of position $x$ and velocity $v$ and the angular frequency $\omega$ of harmonic motion, find its amplitude without finding the phase.|A partir de una única medida de posición $x$ y velocidad $v$, conocida la frecuencia angular $\omega$ del movimiento armónico, halla la amplitud sin determinar la fase.`,
 T`x:m v:m/s \omega:rad/s`,'0.04 -0.15 5;-0.12 0.3 6;0.08 1.05 7;0.24 -0.56 8;-0.16 -0.6 5;-0.07 0.96 4;0.09 -0.6 5','A:m',(x,v,w)=>Math.hypot(x,v/w),T`\sqrt{(@1)^2+\left(\dfrac{@2}{@3}\right)^2}`,
 T`v^2=\omega^2(A^2-x^2),\quad A^2=x^2+\dfrac{v^2}{\omega^2}`,
 T`Il rapporto fra velocità e pulsazione è una lunghezza con segno, qui $-0{,}12\,\mathrm m$. L’ampiezza supera la distanza attuale dal centro. Per controllo la rapidità massima $0{,}75\,\mathrm{m/s}$ supera quella misurata.|Velocity divided by angular frequency is a signed length, here $-0{,}12\,\mathrm m$. The amplitude exceeds the present distance from the centre. As a check the maximum speed $0{,}75\,\mathrm{m/s}$ exceeds the measured speed.|La velocidad dividida por la frecuencia angular es una longitud con signo, aquí $-0{,}12\,\mathrm m$. La amplitud supera la distancia actual al centro. Como control, la rapidez máxima $0{,}75\,\mathrm{m/s}$ supera la medida.`)


 parte('elastiche','Masse e combinazioni di molle|Masses and spring combinations|Masas y combinaciones de muelles',['massa-molla','molle-parallelo-serie'])
 const molla=()=>fig('Carrello su guida liscia collegato a una molla ideale.|Trolley on a smooth track attached to an ideal spring.|Carro en guía lisa unido a un muelle ideal.',{linee:'0,2 0,0 6,0;0,0.7 0.6,0.7 1,1.1 1.5,0.3 2,1.1 2.5,0.3 3,1.1 3.5,0.7 4,0.7',poligoni:'4,0 5.6,0 5.6,1.4 4,1.4',etichette:'2,1.7,k;4.8,0.7,m'})
 molla()
 serie(1,T`Un carrello di massa $m$ oscilla senza attrito su una guida orizzontale per effetto di una molla ideale. Dalla pulsazione $\omega$ trova la costante elastica.|A trolley of mass $m$ oscillates without friction on a horizontal track under the action of an ideal spring. Use angular frequency $\omega$ to find its stiffness.|Un carro de masa $m$ oscila sin rozamiento en una guía horizontal por efecto de un muelle ideal. A partir de la frecuencia angular $\omega$ halla la constante elástica.`,
 T`m:kg \omega:rad/s`,'1.2 12;0.35 20;2.5 8;0.72 15;0.4 18;3.5 6','k:N/m',(m,w)=>m*w*w,T`@1\cdot @2^2`)
 molla()
 serie(2,T`Alla massa $m$ di un oscillatore elastico ideale aggiungi una massa $M$. La molla resta la stessa e il periodo diventa $q$ volte quello iniziale. Calcola $M$.|An ideal spring oscillator of mass $m$ receives an extra mass $M$. The spring stays the same and the period becomes $q$ times its original value. Calculate $M$.|A la masa $m$ de un oscilador elástico ideal añades una masa $M$. El muelle no cambia y el periodo pasa a ser $q$ veces el inicial. Calcula $M$.`,
 'm:kg q','0.8 1.25;1.2 1.5;2 1.1;0.75 1.4;1.8 1.2;0.5 2.5;1.6 1.5','M:kg',(m,q)=>m*(q*q-1),T`@1(@2^2-1)`,
 T`q=\dfrac{T_2}{T_1}=\sqrt{\dfrac{m+M}{m}},\quad m+M=mq^2`,
 T`Il rapporto elimina sia la costante elastica sia il fattore $2\pi$. La massa totale arriva a $3{,}6\,\mathrm{kg}$. Il controllo dà $\sqrt{\dfrac{3{,}6}{1{,}6}}=1{,}5$.|The ratio cancels both the stiffness and the factor $2\pi$. The total mass reaches $3{,}6\,\mathrm{kg}$. Checking gives $\sqrt{\dfrac{3{,}6}{1{,}6}}=1{,}5$.|El cociente elimina tanto la constante elástica como el factor $2\pi$. La masa total alcanza $3{,}6\,\mathrm{kg}$. La comprobación da $\sqrt{\dfrac{3{,}6}{1{,}6}}=1{,}5$.`)
 fig('Due molle in parallelo agiscono sullo stesso carrello.|Two parallel springs act on the same trolley.|Dos muelles en paralelo actúan sobre el mismo carro.',{linee:'0,2.4 0,0 6,0;0,0.5 0.7,0.5 1,0.8 1.5,0.2 2,0.8 2.5,0.2 3,0.8 3.5,0.5 4,0.5;0,1.9 0.7,1.9 1,2.2 1.5,1.6 2,2.2 2.5,1.6 3,2.2 3.5,1.9 4,1.9',poligoni:'4,0 5.6,0 5.6,2.4 4,2.4',etichette:'2,2.8,k_1;2,-0.5,k_2;4.8,1.2,m'})
 serie(2,T`Un carrello di massa $m$ oscilla su una guida liscia con due molle ideali in parallelo. Note la prima costante $k_1$ e la pulsazione $\omega$, trova $k_2$.|A trolley of mass $m$ oscillates on a smooth track with two ideal springs in parallel. Given the first stiffness $k_1$ and angular frequency $\omega$ find $k_2$.|Un carro de masa $m$ oscila sobre una guía lisa con dos muelles ideales en paralelo. Dadas la primera constante $k_1$ y la frecuencia angular $\omega$ halla $k_2$.`,
 T`m:kg k_1:N/m \omega:rad/s`,'1.6 110 12;0.8 85 15;2.5 91 8;3.5 48 6;0.6 92 20;1.5 240 16','k_2:N/m',(m,k,w)=>m*w*w-k,T`@1\cdot @3^2-@2`)
 fig('Due molle in serie collegate da un giunto di massa trascurabile.|Two springs in series with a joint of negligible mass.|Dos muelles en serie unidos por una pieza de masa despreciable.',{linee:'0,2 0,0 7.5,0;0,0.8 0.5,0.8 0.8,1.25 1.2,0.35 1.6,1.25 2,0.35 2.4,0.8 3.5,0.8 3.8,1.25 4.2,0.35 4.6,1.25 5,0.35 5.4,0.8 6,0.8',punti:'3,0.8,,pieno',poligoni:'6,0 7.5,0 7.5,1.6 6,1.6',etichette:'1.5,1.85,k_1;4.5,1.85,k_2;6.75,0.8,m'})
 serie(3,T`Due molle ideali in serie con costanti $k_1,k_2$ fanno oscillare una massa senza attrito alla pulsazione $\omega$. Trascura le masse dei collegamenti e trova la massa mobile.|Two ideal springs of stiffnesses $k_1,k_2$ in series drive a frictionless oscillator at angular frequency $\omega$. Neglect the mass of the connectors and find the moving mass.|Dos muelles ideales en serie de constantes $k_1,k_2$ hacen oscilar una masa sin rozamiento con frecuencia angular $\omega$. Desprecia las masas de las uniones y halla la masa móvil.`,
 T`k_1:N/m k_2:N/m \omega:rad/s`,'90 180 5;120 360 12;250 250 10;200 300 8;300 450 15;150 225 6;180 360 10','m:kg',(a,b,w)=>a*b/(a+b)/w**2,T`\dfrac{@1\cdot @2}{(@1+@2)@3^2}`,
 [T`\dfrac{1}{k}=\dfrac{1}{k_1}+\dfrac{1}{k_2}`,T`k=\dfrac{k_1 k_2}{k_1+k_2},\qquad \omega^2=\dfrac{k}{m}`],
 T`Le molle trasmettono la stessa forza e gli allungamenti si sommano. La costante equivalente $120\,\mathrm{N/m}$ è minore di entrambe. Divisa per $1{,}2\,\mathrm{kg}$ restituisce $100\,\mathrm{s^{-2}}$, il quadrato della pulsazione.|Both springs transmit the same force and the extensions add. The equivalent stiffness $120\,\mathrm{N/m}$ is smaller than either stiffness. Dividing by $1{,}2\,\mathrm{kg}$ gives $100\,\mathrm{s^{-2}}$, the square of the angular frequency.|Los muelles transmiten la misma fuerza y se suman los alargamientos. La constante equivalente $120\,\mathrm{N/m}$ es menor que ambas. Dividida por $1{,}2\,\mathrm{kg}$ da $100\,\mathrm{s^{-2}}$, el cuadrado de la frecuencia angular.`)


 parte('confronti','Energia e confronto fra pendoli|Energy and comparing pendulums|Energía y comparación de péndulos',['energia-armonica','pendolo'])
 const energia=con(T`Un oscillatore elastico orizzontale senza attrito ha ampiezza $A$ e costante elastica $k$. Lo zero del potenziale è all’equilibrio.|A frictionless horizontal spring oscillator has amplitude $A$ and stiffness $k$. Potential energy is zero at equilibrium.|Un oscilador elástico horizontal sin rozamiento tiene amplitud $A$ y constante elástica $k$. El potencial es cero en el equilibrio.`)
 molla()
 serie(1,energia('Quanto vale l’energia totale in joule?|Find the total energy in joules.|Halla la energía total en julios.'),
 'A:cm k:N/m','4 275;8 160;15 140;12 325;2.5 480;7 180','E:J',(a,k)=>k*a*a/20000,T`\dfrac{@2}{2}\left(\dfrac{@1}{100}\right)^2`)
 molla()
 serie(2,energia(T`Quanto vale l’energia cinetica nella posizione $x$?|Find the kinetic energy at position $x$.|Halla la energía cinética en la posición $x$.`),
 'A:m k:N/m x:m','0.16 250 -0.07;0.12 450 0.06;0.3 80 -0.24;0.15 180 0.09;0.25 96 0.2;0.09 500 -0.09;0.2 150 -0.12','K:J',(a,k,x)=>k*(a*a-x*x)/2,T`\dfrac{@2}{2}\left(@1^2-(@3)^2\right)`,
 T`K+U=E,\qquad K+\dfrac{kx^2}{2}=\dfrac{kA^2}{2}`,
 T`L’energia totale si legge all’estremo, dove il punto si ferma per un istante. Vale $3\,\mathrm J$. Qui il potenziale è $1{,}08\,\mathrm J$. Sommandolo al risultato si ritrova il totale, anche a sinistra del centro.|Read the total energy at the extreme, where the point stops momentarily. It is $3\,\mathrm J$. Here the potential energy is $1{,}08\,\mathrm J$. Adding it to the result recovers the total, even to the left of the centre.|Calcula la energía total en el extremo, donde el punto se detiene un instante. Vale $3\,\mathrm J$. Aquí el potencial es $1{,}08\,\mathrm J$. Al sumarlo al resultado se recupera el total, también a la izquierda del centro.`)
 const pendolo=()=>fig('Piccola oscillazione intorno alla verticale.|Small oscillation about the vertical.|Pequeña oscilación alrededor de la vertical.',{linee:'-1,4 1,4;0,4 0.6,0',cerchi:'0.6,0,0.25',tratteggi:'0,4 0,-0.5',etichette:'1,2,L;-0.4,4.55,O'})
 const grav=con(T`Due pendoli semplici di lunghezze $L_1,L_2$ compiono piccole oscillazioni senza attrito nello stesso luogo.|Two simple pendulums of lengths $L_1,L_2$ perform small frictionless oscillations at the same location.|Dos péndulos simples de longitudes $L_1,L_2$ realizan pequeñas oscilaciones sin rozamiento en el mismo lugar.`)
 pendolo()
 serie(2,grav(T`Dato il periodo $T_1$, trova $T_2$.|Given period $T_1$ find $T_2$.|Dado el periodo $T_1$ halla $T_2$.`),
 'L_1:m L_2:m T_1:s','1 0.64 2;0.36 0.81 1.2;1.44 0.25 2.4;0.49 1.96 1.4;0.16 0.36 0.8;1.21 0.81 2.2','T_2:s',(a,b,t)=>t*Math.sqrt(b/a),T`@3\sqrt{\dfrac{@2}{@1}}`)
 pendolo()
 serie(3,grav(T`Nello stesso tempo completano rispettivamente $n_1,n_2$ oscillazioni. Nota $L_1$, trova $L_2$.|In the same time they complete $n_1,n_2$ cycles respectively. Given $L_1$ find $L_2$.|En el mismo tiempo completan respectivamente $n_1,n_2$ oscilaciones. Dada $L_1$ halla $L_2$.`),
 'L_1:m n_1 n_2','1.44 15 24;0.81 20 18;0.49 24 28;1.2 16 20;0.64 27 24;1.6 12 30;0.72 30 20','L_2:m',(a,n,m)=>a*(n/m)**2,T`@1\left(\dfrac{@2}{@3}\right)^2`,
 [T`n_1T_1=n_2T_2`,T`\dfrac{T_2}{T_1}=\dfrac{n_1}{n_2}=\sqrt{\dfrac{L_2}{L_1}}`],
 T`Il secondo pendolo completa meno cicli e ha periodo maggiore. La lunghezza deve crescere con il quadrato del rapporto. Infatti $1{,}62\,\mathrm m$ è $2{,}25$ volte la prima lunghezza.|The second pendulum completes fewer cycles and has a longer period. Length scales as the square of the ratio. Indeed $1{,}62\,\mathrm m$ is $2{,}25$ times the first length.|El segundo péndulo completa menos ciclos y tiene mayor periodo. La longitud crece con el cuadrado de la razón. En efecto $1{,}62\,\mathrm m$ es $2{,}25$ veces la primera longitud.`)


 parte('profilo','Dal profilo alla propagazione|From waveform to propagation|Del perfil a la propagación',['onda','equazione-onda'])
 const profilo=()=>fig('Profilo istantaneo lungo la direzione di propagazione.|Snapshot along the direction of propagation.|Perfil instantáneo a lo largo de la dirección de propagación.',{linee:polilinea(x=>[x,Math.sin(x*Math.PI/2)],0,8),frecce:'0,-1.5,0,1.7,y;0,0,9,0,x',tratteggi:'1,1 5,1',etichette:'1,1.5,A;5,1.5,B'})
 profilo()
 serie(1,T`Due creste consecutive di un’onda periodica si trovano alle ascisse $x_A,x_B$ nello stesso istante. Dalla frequenza $f$ ricava la velocità di propagazione in modulo.|Two consecutive crests of a periodic wave lie at coordinates $x_A,x_B$ at the same instant. Given frequency $f$ find the propagation speed.|Dos crestas consecutivas de una onda periódica están en las abscisas $x_A,x_B$ en el mismo instante. A partir de la frecuencia $f$ halla la rapidez de propagación.`,
 'x_A:m x_B:m f:Hz','0.4 1.7 25;1.25 2.45 35;0.6 1.35 44;2.2 4.3 14;0.18 0.62 75;1.4 2.05 64','u:m/s',(x,y,f)=>(y-x)*f,T`(@2-@1)\cdot @3`)
 profilo()
 serie(2,T`Una cresta percorre $d$ in un tempo $t$. Nel frattempo un punto fisso del mezzo compie $n$ oscillazioni complete. Ricava il numero di lunghezze d’onda contenute in un tratto $L$.|A crest travels $d$ in time $t$. Meanwhile a fixed point of the medium completes $n$ cycles. Find the number of wavelengths in a segment of length $L$.|Una cresta recorre $d$ en un tiempo $t$. Mientras tanto un punto fijo del medio completa $n$ oscilaciones. Halla el número de longitudes de onda en un tramo $L$.`,
 'd:m t:s n L:m','12 0.3 18 10;15 0.25 20 9;16 0.5 12 14;25 0.4 30 6;8 0.2 15 4;18 0.6 27 16;24 0.8 20 18','N',(d,t,n,l)=>l*n/d,T`\dfrac{@4\cdot @3}{@1}`,
 [T`u=\dfrac dt,\quad f=\dfrac nt,\quad \lambda=\dfrac uf=\dfrac dn`,T`N=\dfrac L\lambda`],
 T`Il tempo comune si semplifica. Qui $u=30\,\mathrm{m/s}$ e $f=25\,\mathrm{Hz}$. La lunghezza d’onda vale $1{,}2\,\mathrm m$ e quindici di queste lunghezze coprono tutto il tratto.|The common time cancels. Here $u=30\,\mathrm{m/s}$ and $f=25\,\mathrm{Hz}$. The wavelength is $1{,}2\,\mathrm m$ and fifteen such lengths cover the segment.|El tiempo común se cancela. Aquí $u=30\,\mathrm{m/s}$ y $f=25\,\mathrm{Hz}$. La longitud de onda vale $1{,}2\,\mathrm m$ y quince de estas longitudes cubren todo el tramo.`)
 profilo()
 serie(2,T`Per l’onda $y=A\cos(kx+\omega t)$ con parametri positivi, calcola la velocità con segno di una cresta lungo $x$.|For the wave $y=A\cos(kx+\omega t)$ with positive parameters, find the signed velocity of a crest along $x$.|Para la onda $y=A\cos(kx+\omega t)$ con parámetros positivos, halla la velocidad con signo de una cresta sobre $x$.`,
 T`k:rad/m \omega:rad/s`,'4 72;2.5 83;1.2 48;8 100;6 153;0.75 12','v_x:m/s',(k,w)=>-w/k,T`-\dfrac{@2}{@1}`)
 profilo()
 serie(3,T`Nell’onda $y=A\cos(kx-\omega t+\varphi)$ segui una stessa cresta che si trova in $x_0$ all’istante zero. A quale istante arriva in $x_1$?|In the wave $y=A\cos(kx-\omega t+\varphi)$ follow a single crest located at $x_0$ at time zero. When does it reach $x_1$?|En la onda $y=A\cos(kx-\omega t+\varphi)$ sigue una misma cresta situada en $x_0$ en el instante cero. ¿Cuándo llega a $x_1$?`,
 T`k:rad/m \omega:rad/s x_0:m x_1:m`,'3 60 0.8 6.4;8 80 0.3 7.5;2 36 2.1 11.1;6 75 1.8 6.3;4 128 0.6 13.4;5 100 0.9 6.5;2.4 48 1.2 8.6','t:s',(k,w,a,b)=>k*(b-a)/w,T`\dfrac{@1(@4-@3)}{@2}`,
 T`kx_1-\omega t+\varphi=kx_0+\varphi`,
 T`Seguire la stessa cresta significa conservare la fase. Il termine iniziale si elimina. La velocità è $20\,\mathrm{m/s}$. In $0{,}37\,\mathrm s$ lo spostamento è $7{,}4\,\mathrm m$, la differenza tra le coordinate.|Following one crest keeps its phase constant. The initial phase cancels. Its speed is $20\,\mathrm{m/s}$. In $0{,}37\,\mathrm s$ it travels $7{,}4\,\mathrm m$, the difference between the coordinates.|Seguir la misma cresta significa mantener la fase constante. La fase inicial se cancela. La rapidez es $20\,\mathrm{m/s}$. En $0{,}37\,\mathrm s$ recorre $7{,}4\,\mathrm m$, la diferencia entre coordenadas.`)


 parte('somma','Sovrapposizione e interferenza|Superposition and interference|Superposición e interferencia',['sovrapposizione','interferenza-armonica'])
 const impulsi=()=>fig('Due contributi allo spostamento in un punto. I segni si riferiscono allo stesso asse.|Two contributions to displacement at one point. Signs refer to the same axis.|Dos contribuciones al desplazamiento en un punto. Los signos se refieren al mismo eje.',{frecce:'0,-1.7,0,2.1,y;1.4,0,1.4,1.7,y_1;3,0,3,-1.2,y_2',linee:'0,0 4,0'})
 impulsi()
 serie(1,T`Due impulsi su una corda darebbero separatamente gli spostamenti con segno $y_1,y_2$ nello stesso punto e istante. Trova lo spostamento totale in regime lineare.|Two pulses on a string would separately give signed displacements $y_1,y_2$ at the same place and time. Find the total displacement in the linear regime.|Dos pulsos en una cuerda producirían por separado los desplazamientos con signo $y_1,y_2$ en el mismo punto e instante. Halla el desplazamiento total en régimen lineal.`,
 'y_1:mm y_2:mm','7.4 -3.1;4.8 -4.8;1.6 -2.9;8.2 -1.5;2.2 -5.7;9.5 -6.4','y:mm',(a,b)=>a+b,'@1+@2')
 impulsi()
 serie(2,T`Due impulsi si sovrappongono linearmente. Il primo darebbe $y_1$ e il sensore misura lo spostamento totale $y$. Trova il secondo contributo con segno in millimetri.|Two pulses overlap linearly. The first would give $y_1$ and a sensor measures total displacement $y$. Find the second signed contribution in millimetres.|Dos pulsos se superponen linealmente. El primero daría $y_1$ y el sensor mide el desplazamiento total $y$. Halla la segunda contribución con signo en milímetros.`,
 'y_1:cm y:mm','1.2 4;0.8 -5;1.5 0;0.45 1.8;0.72 -3.8;2.1 14;0.95 -2.5','y_2:mm',(v,y)=>y-10*v,T`@2-10\cdot @1`,
 T`1\,\mathrm{cm}=10\,\mathrm{mm},\qquad y=y_1+y_2`,
 T`Porta prima i dati nella stessa unità. Il primo impulso alza la corda di $9{,}5\,\mathrm{mm}$. Il secondo la abbassa di $12\,\mathrm{mm}$, lasciando uno spostamento verso il basso di $2{,}5\,\mathrm{mm}$.|First use a common unit. The first pulse lifts the string by $9{,}5\,\mathrm{mm}$. The second lowers it by $12\,\mathrm{mm}$, leaving a downward displacement of $2{,}5\,\mathrm{mm}$.|Expresa primero los datos en una misma unidad. El primer pulso eleva la cuerda $9{,}5\,\mathrm{mm}$. El segundo la baja $12\,\mathrm{mm}$ y queda un desplazamiento hacia abajo de $2{,}5\,\mathrm{mm}$.`)
 const fase=con(T`In un punto si sommano due oscillazioni armoniche della stessa frequenza.|Two harmonic oscillations of the same frequency add at one point.|En un punto se suman dos oscilaciones armónicas de la misma frecuencia.`)
 fig('Oscillazioni in opposizione di fase.|Oscillations in antiphase.|Oscilaciones en oposición de fase.',{frecce:'0,0,8,0,t;0,-1.5,0,1.7,y',linee:polilinea(t=>[t,1.2*Math.cos(Math.PI*t/3)],0,7),tratteggi:polilinea(t=>[t,-.7*Math.cos(Math.PI*t/3)],0,7)})
 serie(2,fase(T`Le ampiezze sono $A_1,A_2$ e lo sfasamento è $\pi$. Trova l’ampiezza risultante.|The amplitudes are $A_1,A_2$ and the phase difference is $\pi$. Find the resultant amplitude.|Las amplitudes son $A_1,A_2$ y el desfase es $\pi$. Halla la amplitud resultante.`),
 'A_1:mm A_2:mm','3.5 6.7;8.1 2.4;4.9 4.9;2.8 7;5.4 3.8;1.9 2.5','A:mm',(a,b)=>Math.abs(a-b),T`\left|@1-@2\right|`)
 fig('Componenti in quadratura e ampiezza della somma.|Components in quadrature and amplitude of the sum.|Componentes en cuadratura y amplitud de la suma.',{frecce:'0,0,4,0;4,0,4,3;0,0,4,3',etichette:'2,-0.5,A_1;4.6,1.5,A_2;1.65,1.95,A'})
 serie(3,fase(T`Il primo termine è $A_1\cos(\omega t)$, il secondo è $A_2\sin(\omega t)$. Trova la massima distanza dall’equilibrio.|The first term is $A_1\cos(\omega t)$ and the second is $A_2\sin(\omega t)$. Find the greatest distance from equilibrium.|El primer término es $A_1\cos(\omega t)$ y el segundo es $A_2\sin(\omega t)$. Halla la distancia máxima al equilibrio.`),
 'A_1:mm A_2:mm','2.4 3.2;1.5 3.6;5.6 3.3;7.2 5.4;4 7.5;9.6 2.8;4.8 6.4','A:mm',(a,b)=>Math.hypot(a,b),T`\sqrt{@1^2+@2^2}`,
 [T`y=A\cos(\omega t-\phi)`,T`A\cos\phi=A_1,\quad A\sin\phi=A_2`],
 T`Sviluppa il coseno della differenza. Elevando al quadrato e sommando i due coefficienti scompare la fase. Il risultato $8\,\mathrm{mm}$ supera ciascuna ampiezza e resta sotto la somma $11{,}2\,\mathrm{mm}$.|Expand the cosine of the difference. Squaring and adding the two coefficients removes the phase. The result $8\,\mathrm{mm}$ exceeds either amplitude and lies below their sum $11{,}2\,\mathrm{mm}$.|Desarrolla el coseno de la diferencia. Al elevar al cuadrado y sumar los coeficientes desaparece la fase. El resultado $8\,\mathrm{mm}$ supera cada amplitud y queda por debajo de la suma $11{,}2\,\mathrm{mm}$.`)


 parte('corda','Tensione, nodi e armoniche|Tension, nodes and harmonics|Tensión, nodos y armónicos',['velocita-su-corda','onde-stazionarie'])
 const filo=()=>fig('Tratto uniforme di corda tesa.|Uniform segment of a taut string.|Tramo uniforme de cuerda tensa.',{linee:'0,0 5,0',frecce:'0,0,-1.5,0,F;5,0,6.5,0,F',quote:'0 0,5 0,L,0.8',etichette:'2.5,0.55,m'})
 filo()
 serie(1,T`Un tratto uniforme di corda di lunghezza $L$ ha massa $m$ espressa in grammi. Trova la densità lineare in unità SI.|A uniform length $L$ of string has mass $m$ in grams. Find its linear density in SI units.|Un tramo uniforme de cuerda de longitud $L$ tiene masa $m$ en gramos. Halla la densidad lineal en unidades SI.`,
 'L:m m:g','1.5 9;2.4 18;3.5 14;5 16;8 70;4.8 12',T`\mu:kg/m`,(l,m)=>m/1000/l,T`\dfrac{@2}{1000\cdot @1}`)
 filo()
 serie(2,T`Un impulso percorre un tratto $L$ di corda uniforme in un tempo $t$. La massa del tratto è $m$ in grammi. Calcola la tensione.|A pulse travels a length $L$ of uniform string in time $t$. That segment has mass $m$ in grams. Find the tension.|Un pulso recorre un tramo $L$ de cuerda uniforme en un tiempo $t$. La masa del tramo es $m$ en gramos. Halla la tensión.`,
 'L:m t:s m:g','4 0.04 8;3 0.02 12;6 0.05 15;8 0.08 32;2.4 0.03 9;5 0.1 24;3.6 0.06 18','F:N',(l,t,m)=>m*l/(1000*t*t),T`\dfrac{@3\cdot @1}{1000\cdot @2^2}`,
 T`u=\dfrac Lt,\quad \mu=\dfrac{m}{1000L},\quad F=\mu u^2`,
 T`Dopo la conversione in chilogrammi si ha $\mu=0{,}005\,\mathrm{kg/m}$. La velocità è $60\,\mathrm{m/s}$. Con la tensione trovata il rapporto $\dfrac{F}{\mu}$ vale $3600\,\mathrm{m^2/s^2}$, come richiesto.|Converting to kilograms gives $\mu=0{,}005\,\mathrm{kg/m}$. Speed is $60\,\mathrm{m/s}$. With this tension the ratio $\dfrac{F}{\mu}$ equals $3600\,\mathrm{m^2/s^2}$ as required.|Al convertir a kilogramos se obtiene $\mu=0{,}005\,\mathrm{kg/m}$. La rapidez es $60\,\mathrm{m/s}$. Con la tensión hallada el cociente $\dfrac{F}{\mu}$ vale $3600\,\mathrm{m^2/s^2}$, como se requería.`)
 const nodi=()=>fig('Esempio di onda stazionaria con estremi fissi. Ogni arco contiene un ventre.|Example of a standing wave with fixed ends. Each loop has one antinode.|Ejemplo de onda estacionaria con extremos fijos. Cada arco contiene un vientre.',{linee:polilinea(x=>[x,Math.sin(x*Math.PI/2)],0,6),tratteggi:polilinea(x=>[x,-Math.sin(x*Math.PI/2)],0,6),punti:'0,0,,pieno;2,0,,pieno;4,0,,pieno;6,0,,pieno',quote:'0 -1,6 -1,L,0.7'})
 nodi()
 serie(2,T`Una corda fissata agli estremi, lunga $L$, vibra con $N$ nodi contando anche gli estremi. Nota la velocità di propagazione $u$, ricava la frequenza.|A string of length $L$ fixed at both ends vibrates with $N$ nodes including the ends. Given wave speed $u$ find its frequency.|Una cuerda de longitud $L$ fija en ambos extremos vibra con $N$ nodos contando los extremos. Dada la rapidez de propagación $u$ halla la frecuencia.`,
 'L:m N u:m/s','1.2 5 90;1.5 4 120;0.8 7 72;0.6 6 96;2.4 9 150;1.6 3 128','f:Hz',(l,n,u)=>(n-1)*u/(2*l),T`\dfrac{(@2-1)@3}{2\cdot @1}`)
 nodi()
 serie(3,T`Due frequenze proprie consecutive $f_a,f_b$ di una corda uniforme con estremi fissi sono note. Dalla lunghezza $L$ e dalla densità lineare $\mu$ ricava la tensione.|Two consecutive natural frequencies $f_a,f_b$ of a uniform string with fixed ends are known. Use the length $L$ and linear density $\mu$ to find the tension.|Se conocen dos frecuencias propias consecutivas $f_a,f_b$ de una cuerda uniforme de extremos fijos. A partir de la longitud $L$ y la densidad lineal $\mu$ halla la tensión.`,
 T`f_a:Hz f_b:Hz L:m \mu:kg/m`,'100 150 1.2 0.004;180 240 0.8 0.005;160 200 1.5 0.002;320 400 0.75 0.003;125 150 1.8 0.006;210 245 2 0.0025;225 300 0.8 0.005','F:N',(a,b,l,m)=>m*(2*l*(b-a))**2,T`@4\left[2\cdot @3(@2-@1)\right]^2`,
 [T`f_n=\dfrac{nu}{2L},\quad f_b-f_a=\dfrac{u}{2L}`,T`u=2L(f_b-f_a),\qquad F=\mu u^2`],
 T`La differenza fra due armoniche consecutive è la fondamentale. Qui è $75\,\mathrm{Hz}$, quindi si osservano la terza e la quarta. Con la tensione trovata si ha $u=120\,\mathrm{m/s}$, che restituisce entrambe le frequenze.|Adjacent harmonics differ by the fundamental frequency. Here it is $75\,\mathrm{Hz}$, so these are the third and fourth harmonics. The tension gives $u=120\,\mathrm{m/s}$, reproducing both frequencies.|La diferencia entre armónicos consecutivos es la frecuencia fundamental. Aquí vale $75\,\mathrm{Hz}$, así que son el tercer y el cuarto armónicos. Con la tensión hallada se obtiene $u=120\,\mathrm{m/s}$ y se recuperan ambas frecuencias.`)
}

