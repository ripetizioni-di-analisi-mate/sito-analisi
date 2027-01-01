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

 parte('autoinduzione','Flusso proprio e f.e.m. autoindotta|Self-flux linkage and induced emf|Flujo propio y fem autoinducida',['esperimento-autoinduzione','induttanza','fem-autoindotta','verso-fem-autoindotta','induttore'])
 const avvolgimento=polilinea(t=>[2+t,1.8+0.38*Math.sin(2*Math.PI*t)],0,3)
 const bobina=()=>fig('Induttore lineare. La freccia fissa il verso positivo della corrente.|Linear inductor. The arrow sets the positive current direction.|Inductor lineal. La flecha fija el sentido positivo de la corriente.',{linee:'0,1.8 2,1.8;'+avvolgimento+';5,1.8 7,1.8',frecce:'0,1.8,1.25,1.8',etichette:'0.7,2.4,i;3.5,2.9,L'})
 const lineare=con(T`Una bobina lineare a geometria fissa ha induttanza $L$ e flusso proprio concatenato $\Phi_B=Li$.|A linear coil of fixed geometry has inductance $L$ and self-flux linkage $\Phi_B=Li$.|Una bobina lineal de geometría fija tiene inductancia $L$ y flujo propio concatenado $\Phi_B=Li$.`)
 bobina()
 serie(1,lineare(T`Data la corrente con segno $i$ calcola il flusso in milliweber.|Given signed current $i$ find flux linkage in milliwebers.|Dada la corriente con signo $i$ calcula el flujo concatenado en miliwebers.`),
 'L:mH i:A','16 0.35;42 -1.5;80 0.65;125 -0.8;72 1.25;28 -2.4',T`\Phi_B:mWb`,(l,i)=>l*i,T`@1\cdot @2`)
 bobina()
 serie(2,lineare(T`La corrente varia linearmente da $i_a$ a $i_b$. Dalla durata in millisecondi trova la f.e.m. autoindotta con segno nel verso positivo della corrente.|Current varies linearly from $i_a$ to $i_b$. Use the duration in milliseconds to find the signed self-induced emf along the positive current direction.|La corriente varía linealmente de $i_a$ a $i_b$. Con la duración en milisegundos halla la fem autoinducida con signo en el sentido positivo de la corriente.`),
 T`L:mH i_a:A i_b:A \Delta{t}:ms`,'24 0.8 3.2 12;16 1.2 -1.2 40;55 4 1 25;36 -2 0.5 8;75 0.2 2 15;42 1 -0.5 20;60 3.4 0.4 25',T`\mathcal{E}_L:V`,(l,a,b,t)=>l*(a-b)/t,T`\dfrac{@1(@2-@3)}{@4}`,
 T`\mathcal E_L=-L\dfrac{i_b-i_a}{\Delta t},\qquad \dfrac{\mathrm{mH}}{\mathrm{ms}}=\Omega`,
 T`La pendenza è $-120\,\mathrm{A/s}$. La f.e.m. è positiva perché si oppone alla diminuzione della corrente. Il prodotto fra la f.e.m. e la durata dà $180\,\mathrm{mWb}$, l’opposto della variazione di flusso.|The slope is $-120\,\mathrm{A/s}$. The emf is positive because it opposes decreasing current. Multiplying emf by duration gives $180\,\mathrm{mWb}$, the negative of the flux change.|La pendiente es $-120\,\mathrm{A/s}$. La fem es positiva porque se opone a la disminución de corriente. Al multiplicar por la duración se obtienen $180\,\mathrm{mWb}$, el opuesto de la variación del flujo.`)
 bobina()
 serie(2,lineare(T`Ogni spira ha lo stesso flusso magnetico $\phi$ espresso in microweber. Dal numero di spire $N$ e dalla corrente trova l’induttanza.|Each turn has the same magnetic flux $\phi$ in microwebers. From the number of turns $N$ and current find the inductance.|Cada espira tiene el mismo flujo magnético $\phi$ en microwebers. Con el número de espiras $N$ y la corriente halla la inductancia.`),
 T`\phi:\mu{}Wb N i:A`,'24 350 0.6;48 240 1.2;75 400 2.5;32 500 0.8;45 720 1.8;64 300 1.5','L:mH',(h,n,i)=>n*h/(1000*i),T`\dfrac{@1\cdot @2}{1000\cdot @3}`)
 bobina()
 serie(3,lineare(T`La legge è $i(t)=at-bt^2$, con $t$ in secondi. Calcola la f.e.m. autoindotta istantanea con segno all’istante $t$.|Current follows $i(t)=at-bt^2$ with $t$ in seconds. Find the signed instantaneous self-induced emf at time $t$.|La ley es $i(t)=at-bt^2$ con $t$ en segundos. Halla la fem autoinducida instantánea con signo en el instante $t$.`),
 'L:mH a:A/s b:A/s^2 t:s','60 5 1 2;35 9 2 3;25 12 3 2;18 8 2.5 2;90 3 1 1.2;120 12 4 2.5;50 6 2 2',T`\mathcal{E}_L:mV`,(l,a,b,t)=>l*(2*b*t-a),T`@1(2\cdot @3\cdot @4-@2)`,
 T`\dfrac{di}{dt}=a-2bt,\qquad \mathcal E_L=-L\dfrac{di}{dt}`,
 T`La corrente istantanea vale $4\,\mathrm A$, ma la derivata vale $-2\,\mathrm{A/s}$. È il secondo valore a fissare la f.e.m. Il massimo della corrente è già passato a $1{,}5\,\mathrm s$, come conferma il segno positivo della f.e.m.|Instantaneous current is $4\,\mathrm A$ but its derivative is $-2\,\mathrm{A/s}$. The derivative determines the emf. Current already peaked at $1{,}5\,\mathrm s$, consistent with the positive emf.|La corriente instantánea vale $4\,\mathrm A$ y su derivada $-2\,\mathrm{A/s}$. La derivada determina la fem. La corriente ya alcanzó el máximo en $1{,}5\,\mathrm s$, como confirma la fem positiva.`)


 parte('solenoide','Geometria e nucleo di un solenoide|Solenoid geometry and core|Geometría y núcleo de un solenoide',['induttanza-solenoide','nucleo-ferromagnetico'])
 const solenoide=()=>fig('Solenoide lungo con N spire e sezione S.|Long solenoid with N turns and cross section S.|Solenoide largo de N espiras y sección S.',{linee:'0.3,1.3 7,1.3;0.3,-1.3 7,-1.3;'+Array.from({length:11},(_,i)=>`${0.3+0.65*i},-1.3 ${0.5+0.65*i},1.3`).join(';'),cerchi:'8.6,0,1.3',quote:'0.3 -1.3,7 -1.3,ℓ,0.8',etichette:'8.6,0,S;3.5,2,N'})
 const forma=con(T`Confronta due solenoidi lunghi ideali. Usa $L=\dfrac{\mu N^2 S}{\ell}$ con permeabilità costante, sezione $S$ e lunghezza $\ell$.|Compare two ideal long solenoids. Use $L=\dfrac{\mu N^2 S}{\ell}$ with constant permeability, cross section $S$ and length $\ell$.|Compara dos solenoides largos ideales. Usa $L=\dfrac{\mu N^2 S}{\ell}$ con permeabilidad constante, sección $S$ y longitud $\ell$.`)
 solenoide()
 serie(1,forma(T`Cambia solo il numero di spire da $N_1$ a $N_2$. Trova il rapporto delle induttanze.|Only the turn count changes from $N_1$ to $N_2$. Find the inductance ratio.|Solo cambia el número de espiras de $N_1$ a $N_2$. Halla la razón de inductancias.`),
 'N_1 N_2','240 360;600 450;320 800;750 900;200 340;640 400',T`\dfrac{L_2}{L_1}`,(a,b)=>(b/a)**2,T`\left(\dfrac{@2}{@1}\right)^2`)
 solenoide()
 serie(2,forma(T`Con stesso materiale e stesse spire, il raggio è moltiplicato per $a$ e la lunghezza per $b$. Da $L_1$ ricava $L_2$.|With the same material and turn count, radius is multiplied by $a$ and length by $b$. From $L_1$ find $L_2$.|Con el mismo material y número de espiras, el radio se multiplica por $a$ y la longitud por $b$. Con $L_1$ halla $L_2$.`),
 'a b L_1:mH','2 3 21;1.4 2 50;0.8 1.6 32;1.25 2.5 40;0.5 0.8 64;1.5 3 84;1.5 2 48','L_2:mH',(a,b,l)=>l*a*a/b,T`\dfrac{@3\cdot @1^2}{@2}`,
 T`\dfrac{S_2}{S_1}=a^2,\qquad \dfrac{L_2}{L_1}=\dfrac{S_2}{S_1}\dfrac{\ell_1}{\ell_2}`,
 T`La sezione cresce di un fattore $2{,}25$ e la lunghezza raddoppia. Il rapporto finale vale $1{,}125$ e indica un aumento modesto. Infatti si passa da $48\,\mathrm{mH}$ a $54\,\mathrm{mH}$.|Area grows by a factor of $2{,}25$ and length doubles. The final ratio is $1{,}125$, indicating a modest increase. Indeed inductance rises from $48\,\mathrm{mH}$ to $54\,\mathrm{mH}$.|La sección crece por un factor $2{,}25$ y la longitud se duplica. La razón final es $1{,}125$ e indica un aumento moderado. Se pasa de $48\,\mathrm{mH}$ a $54\,\mathrm{mH}$.`)
 solenoide()
 serie(2,forma(T`Geometria e spire sono identiche. Il primo è vuoto, il secondo è riempito da un nucleo lineare. Dalle induttanze ricava la permeabilità relativa del nucleo.|Geometry and turn count are identical. The first is in vacuum and the second filled by a linear core. Find relative core permeability from the inductances.|La geometría y las espiras son idénticas. El primero está vacío y el segundo lleno de un núcleo lineal. Con las inductancias halla la permeabilidad relativa del núcleo.`),
 T`L_1:\mu{}H L_2:mH`,'120 9;250 12;80 6.4;160 20;320 24;450 27',T`\mu_r`,(u,m)=>1000*m/u,T`\dfrac{1000\cdot @2}{@1}`)
 solenoide()
 serie(3,forma(T`A parità di sezione e permeabilità la lunghezza è moltiplicata per $b$. Dalle due induttanze e dal primo numero di spire ricava il secondo.|With area and permeability unchanged length is multiplied by $b$. From both inductances and the first turn count find the second count.|Sin cambiar la sección ni la permeabilidad la longitud se multiplica por $b$. Con ambas inductancias y el primer número de espiras halla el segundo.`),
 'b L_1:mH L_2:mH N_1','2 32 36 420;1.5 24 64 270;2.5 40 25 480;0.8 16 45 340;1.2 30 16 650;4 25 9 560;2 20 40 350','N_2',(b,x,y,n)=>n*Math.sqrt(b*y/x),T`@4\sqrt{\dfrac{@1\cdot @3}{@2}}`,
 T`\dfrac{L_2}{L_1}=\dfrac1b\left(\dfrac{N_2}{N_1}\right)^2`,
 T`Prendi la radice positiva perché conti spire. Raddoppiando il numero di spire il numeratore quadruplica. La lunghezza doppia dimezza questo guadagno, così l’induttanza raddoppia come richiesto.|Take the positive root because turns are counted. Doubling the number of turns quadruples the numerator. The doubled length halves that gain, so inductance doubles as required.|Toma la raíz positiva porque cuentas espiras. Al duplicar el número de espiras el numerador se cuadruplica. La longitud doble divide esa ganancia por dos y la inductancia se duplica como se pedía.`)


 parte('chiusura','Chiusura di un circuito RL|Switching on an RL circuit|Cierre de un circuito RL',['equazione-circuito-rl','chiusura-rl','costante-di-tempo'])
 const circuito=()=>fig('Generatore continuo, resistenza e induttore in serie.|DC source, resistor and inductor in series.|Generador continuo, resistencia e inductor en serie.',{linee:'0,0.25 0,1.8 2,1.8;'+avvolgimento+';5,1.8 6,1.8 6,-1.2 4,-1.2;2,-1.2 0,-1.2 0,-0.15;-0.55,0.25 0.55,0.25;-0.3,-0.15 0.3,-0.15',poligoni:'2,-1.5 4,-1.5 4,-0.9 2,-0.9',frecce:'0.3,1.8,1.6,1.8',etichette:'-1,0.25,+;3,-1.2,R;3.5,2.85,L;1,2.35,i'})
 const acc=con(T`A $t=0$ un generatore continuo di f.e.m. $V$ alimenta una serie RL ideale con corrente iniziale nulla. $R$ è la resistenza totale.|At $t=0$ a DC source of emf $V$ energises an ideal series RL circuit with zero initial current. $R$ is total resistance.|En $t=0$ un generador continuo de fem $V$ alimenta un circuito RL ideal en serie con corriente inicial nula. $R$ es la resistencia total.`)
 circuito()
 serie(1,acc('Da induttanza e resistenza ricava la costante di tempo in millisecondi.|From inductance and resistance find the time constant in milliseconds.|Con la inductancia y la resistencia halla la constante de tiempo en milisegundos.'),
 T`L:mH R:\Omega`,'75 12;48 16;120 25;36 8;150 24;250 40',T`\tau:ms`,(l,r)=>l/r,T`\dfrac{@1}{@2}`)
 circuito()
 serie(2,acc(T`In un istante la corrente vale $i$. Calcola la sua derivata in ampere al secondo.|At some instant the current is $i$. Find its derivative in amperes per second.|En un instante la corriente vale $i$. Halla su derivada en amperios por segundo.`),
 T`V:V R:\Omega L:H i:A`,'12 4 0.2 1.8;18 6 0.4 2.5;24 10 0.25 1.6;36 8 0.5 3.2;15 5 0.15 2.1;30 12 0.3 1.5;20 8 0.16 2',T`\dfrac{di}{dt}:A/s`,(v,r,l,i)=>(v-r*i)/l,T`\dfrac{@1-@2\cdot @4}{@3}`,
 T`V=Ri+L\dfrac{di}{dt},\quad V_L=V-Ri`,
 T`Il resistore assorbe una caduta di $16\,\mathrm V$. Restano $4\,\mathrm V$ ai capi dell’induttore. La derivata positiva è coerente con una corrente ancora inferiore al valore di regime $2{,}5\,\mathrm A$.|The resistor drops $16\,\mathrm V$. This leaves $4\,\mathrm V$ across the inductor. The positive derivative agrees with a current still below the steady value of $2{,}5\,\mathrm A$.|En el resistor caen $16\,\mathrm V$. Quedan $4\,\mathrm V$ en el inductor. La derivada positiva concuerda con una corriente aún menor que el valor de régimen de $2{,}5\,\mathrm A$.`)
 const salita=()=>fig('Corrente crescente e valore asintotico di regime.|Rising current and asymptotic steady value.|Corriente creciente y valor asintótico de régimen.',{frecce:'0,0,6.6,0,t;0,0,0,3.8,i',linee:polilinea(t=>[t,2.6*(1-Math.exp(-t))],0,6),tratteggi:'0,2.6 6,2.6',etichette:'-0.65,2.6,I'})
 salita()
 serie(2,acc(T`Calcola la corrente all’istante $t=\tau\ln n$, con $\tau$ costante di tempo.|Find current at $t=\tau\ln n$ where $\tau$ is the time constant.|Halla la corriente en $t=\tau\ln n$ con $\tau$ constante de tiempo.`),
 T`V:V R:\Omega n`,'24 5 4;18 4 3;36 15 8;15 6 5;48 20 6;20 8 10','i:A',(v,r,n)=>v/r*(1-1/n),T`\dfrac{@1}{@2}\left(1-\dfrac1{@3}\right)`)
 salita()
 serie(3,acc(T`Al tempo $t_1$ la corrente è $i_1$. Senza conoscere $L$, ricava la corrente al tempo $2t_1$.|At time $t_1$ the current is $i_1$. Without knowing $L$ find the current at $2t_1$.|En el instante $t_1$ la corriente vale $i_1$. Sin conocer $L$ halla la corriente en $2t_1$.`),
 T`V:V R:\Omega i_1:A`,'16 4 1.5;30 5 3;40 8 2.8;9 6 0.9;12 6 0.8;48 12 2.4;24 8 1.8','i_2:A',(v,r,i)=>2*i-i*i*r/v,T`2\cdot @3-\dfrac{@3^2\cdot @2}{@1}`,
 [T`I=\dfrac VR,\qquad e^{-\frac{t_1}{\tau}}=1-\dfrac{i_1}{I}`,T`i_2=I\left[1-\left(1-\dfrac{i_1}{I}\right)^2\right]`],
 T`Raddoppiando il tempo il fattore esponenziale passa da $0{,}4$ al suo quadrato $0{,}16$. La corrente raggiunge così l’ottantaquattro per cento dei $3\,\mathrm A$ di regime e resta inferiore a tale limite.|Doubling time takes the exponential factor from $0{,}4$ to its square $0{,}16$. The current thus reaches eighty-four per cent of the steady $3\,\mathrm A$ and stays below that limit.|Al duplicar el tiempo el factor exponencial pasa de $0{,}4$ a su cuadrado $0{,}16$. La corriente alcanza así el ochenta y cuatro por ciento de los $3\,\mathrm A$ de régimen y sigue por debajo del límite.`)


 parte('scarica','Apertura e percorso di scarica|Switching off and the discharge path|Apertura y camino de descarga',['apertura-rl','extratensione','costante-di-tempo','energia-induttore'])
 const chiuso=()=>fig('Induttore e resistenza nel percorso di scarica chiuso.|Inductor and resistor in the closed discharge loop.|Inductor y resistencia en el circuito cerrado de descarga.',{linee:'2,0 0,0 0,1.8 2,1.8;'+avvolgimento+';5,1.8 6,1.8 6,0 4,0',poligoni:'2,-0.3 4,-0.3 4,0.3 2,0.3',frecce:'0.3,1.8,1.6,1.8',etichette:'3,0,R;3.5,2.85,L;1,2.35,i'})
 const scarica=con(T`Tolto il generatore, un induttore ideale percorso da $I_0$ resta chiuso su una resistenza $R$.|After source disconnection an ideal inductor carrying $I_0$ remains in a closed loop with a resistor $R$.|Al quitar el generador un inductor ideal con corriente $I_0$ queda en un circuito cerrado con una resistencia $R$.`)
 chiuso()
 serie(1,scarica('Ricava il modulo della tensione iniziale ai capi dell’induttore subito dopo la commutazione.|Find the magnitude of the initial inductor voltage immediately after switching.|Halla el módulo de la tensión inicial del inductor justo después de conmutar.'),
 T`I_0:A R:\Omega`,'0.8 125;1.4 240;2.2 75;0.55 160;1.25 420;3.6 85','V_0:V',(i,r)=>i*r,T`@1\cdot @2`)
 chiuso()
 serie(2,scarica(T`Il modello impone un limite $V_m$ al modulo della tensione sull’induttore. Per l’induttanza $L$ data, trova la minima costante di tempo possibile scegliendo $R$.|The model limits the inductor voltage magnitude to $V_m$. For the given inductance $L$ find the shortest time constant attainable by choosing $R$.|El modelo limita el módulo de la tensión del inductor a $V_m$. Para la inductancia $L$ dada halla la menor constante de tiempo posible al elegir $R$.`),
 'I_0:A V_m:V L:mH','2 150 45;3 120 48;0.9 180 140;1.5 75 28;2.4 160 60;4 250 75;1.8 90 40',T`\tau_{min}:ms`,(i,v,l)=>i*l/v,T`\dfrac{@1\cdot @3}{@2}`,
 [T`RI_0\le V_m,\quad R_{max}=\dfrac{V_m}{I_0}`,T`\tau_{min}=\dfrac{L}{R_{max}}`],
 T`Il massimo della tensione in modulo si ha all’inizio della scarica. Una resistenza maggiore rende la scarica più rapida. Con $50\,\Omega$ si raggiungono esattamente $90\,\mathrm V$ e la costante è $0{,}8\,\mathrm{ms}$.|The voltage magnitude peaks at the start of discharge. More resistance speeds up discharge. With $50\,\Omega$ the peak is exactly $90\,\mathrm V$ and the time constant is $0{,}8\,\mathrm{ms}$.|El módulo de la tensión alcanza el máximo al iniciar la descarga. Una resistencia mayor acelera la descarga. Con $50\,\Omega$ se alcanzan exactamente $90\,\mathrm V$ y la constante vale $0{,}8\,\mathrm{ms}$.`)
 const discesa=()=>fig('La corrente decade esponenzialmente verso zero.|Current decays exponentially towards zero.|La corriente decae exponencialmente hacia cero.',{frecce:'0,0,6.6,0,t;0,0,0,3.8,i',linee:polilinea(t=>[t,3*Math.exp(-t/1.5)],0,5),etichette:'-0.65,3,I_0'})
 discesa()
 serie(2,scarica(T`Trova il rapporto fra energia residua e iniziale all’istante $t=\tau\ln n$, dove $\tau$ è la costante di tempo.|Find the ratio of remaining to initial energy at $t=\tau\ln n$, where $\tau$ is the time constant.|Halla la razón de energía restante a inicial en $t=\tau\ln n$, donde $\tau$ es la constante de tiempo.`),
 'n','2;4;5;8;10;20',T`\dfrac{U}{U_0}`,n=>1/n**2,T`\dfrac1{@1^2}`)
 discesa()
 serie(3,scarica(T`Dopo un intervallo $T$ la corrente vale $i_1$. Qual è la corrente dopo altri due intervalli della stessa durata?|After one interval $T$ the current is $i_1$. Find the current after two more equal intervals.|Tras un intervalo $T$ la corriente vale $i_1$. ¿Cuál es la corriente después de otros dos intervalos iguales?`),
 'I_0:A i_1:A','4 2.4;2.5 1;3 1.5;5 4;1.6 1.2;8 3.2;6 3.6','i_3:A',(a,b)=>b**3/(a*a),T`\dfrac{@2^3}{@1^2}`,
 [T`e^{-\frac{T}{\tau}}=\dfrac{i_1}{I_0}`,T`i(3T)=I_0\left(\dfrac{i_1}{I_0}\right)^3`],
 T`Ogni intervallo moltiplica la corrente per $0{,}6$. Alla seconda lettura si hanno $2{,}16\,\mathrm A$, alla terza $1{,}296\,\mathrm A$. Il rapporto è costante anche se i cali assoluti diminuiscono.|Each interval multiplies current by $0{,}6$. After two intervals it is $2{,}16\,\mathrm A$ and after three $1{,}296\,\mathrm A$. The ratio stays constant as absolute drops shrink.|Cada intervalo multiplica la corriente por $0{,}6$. Después de dos intervalos vale $2{,}16\,\mathrm A$ y después de tres $1{,}296\,\mathrm A$. La razón permanece constante aunque las caídas absolutas disminuyen.`)


 parte('energia','Energia, potenza e densità di energia|Energy, power and energy density|Energía, potencia y densidad de energía',['energia-induttore','bilancio-energetico-rl','densita-energia-magnetica'])
 bobina()
 serie(1,lineare('Dalla corrente con segno calcola l’energia immagazzinata in millijoule.|Use the signed current to find the stored energy in millijoules.|A partir de la corriente con signo calcula la energía almacenada en milijulios.'),
 'L:mH I:A','45 1.6;70 -2.4;28 0.9;36 -1.5;80 0.25;12 3.6','U:mJ',(l,i)=>l*i*i/2,T`\dfrac{@1(@2)^2}{2}`)
 circuito()
 serie(2,acc(T`In un istante leggi $i$. A quale ritmo in watt cresce l’energia magnetica dell’induttore?|At one instant the reading is $i$. At what rate in watts does the inductor’s magnetic energy increase?|En un instante se mide $i$. ¿A qué ritmo en vatios aumenta la energía magnética del inductor?`),
 T`V:V R:\Omega i:A`,'18 6 1.8;24 8 2.4;36 10 1.6;16 5 1.5;15 4 2.25;30 12 1.25;12 3 2.5','P_L:W',(v,r,i)=>i*(v-r*i),T`@3(@1-@2\cdot @3)`,
 T`Vi=Ri^2+\dfrac{dU}{dt},\qquad P_L=\dfrac{dU}{dt}`,
 T`Il generatore fornisce $30\,\mathrm W$ e il resistore dissipa $18{,}75\,\mathrm W$. La differenza aumenta l’energia magnetica. A regime la stessa espressione si annulla perché $V=Ri$.|The source supplies $30\,\mathrm W$ and the resistor dissipates $18{,}75\,\mathrm W$. The difference increases magnetic energy. In steady state the same expression vanishes because $V=Ri$.|El generador suministra $30\,\mathrm W$ y el resistor disipa $18{,}75\,\mathrm W$. La diferencia aumenta la energía magnética. En régimen estacionario la expresión se anula porque $V=Ri$.`)
 solenoide()
 serie(2,T`Il campo magnetico uniforme occupa il volume interno $V$ di un solenoide lungo. Trascura il campo esterno. Dalla densità di energia $u_B$ ricava l’energia totale in millijoule.|A uniform magnetic field fills the volume $V$ inside a long solenoid. Neglect the external field. Use energy density $u_B$ to find total energy in millijoules.|El campo magnético uniforme llena el volumen $V$ de un solenoide largo. Desprecia el campo exterior. Con la densidad de energía $u_B$ halla la energía total en milijulios.`,
 'V:cm^3 u_B:J/m^3','250 120;360 45;420 84;160 210;540 62;750 37','U:mJ',(v,u)=>u*v/1000,T`\dfrac{@1\cdot @2}{1000}`)
 solenoide()
 serie(3,T`In due regioni di vuoto i campi magnetici uniformi hanno moduli $B_1,B_2$. Nel volume $V_1$ della prima regione è immagazzinata tanta energia magnetica quanta nel volume $V_2$ della seconda. Trova $V_2$.|Uniform magnetic fields in two vacuum regions have magnitudes $B_1,B_2$. Volume $V_1$ in the first stores as much magnetic energy as volume $V_2$ in the second. Find $V_2$.|En dos regiones de vacío hay campos magnéticos uniformes de módulos $B_1,B_2$. El volumen $V_1$ de la primera almacena tanta energía magnética como el volumen $V_2$ de la segunda. Halla $V_2$.`,
 'B_1:mT B_2:mT V_1:cm^3','18 12 160;24 30 250;40 16 72;35 28 320;12 32 640;48 60 125;30 45 540','V_2:cm^3',(a,b,v)=>v*(a/b)**2,T`@3\left(\dfrac{@1}{@2}\right)^2`,
 T`u_B=\dfrac{B^2}{2\mu_0},\quad B_1^2 V_1=B_2^2 V_2`,
 T`La densità varia con il quadrato del campo. Qui cresce di un fattore $2{,}25$. Il volume richiesto diminuisce nello stesso rapporto, infatti $240\cdot2{,}25=540$ in centimetri cubi.|Density varies with the square of the field. Here it increases by a factor of $2{,}25$. The required volume falls by the same factor, since $240\cdot2{,}25=540$ in cubic centimetres.|La densidad varía con el cuadrado del campo. Aquí crece por un factor $2{,}25$. El volumen necesario disminuye en la misma proporción, pues $240\cdot2{,}25=540$ en centímetros cúbicos.`)


 parte('mutua','Induzione fra due circuiti|Induction between two circuits|Inducción entre dos circuitos',['mutua-induttanza','mutua-induttanza-solenoidi','verso-mutua-induzione'])
 const doppia=()=>fig('Due avvolgimenti accoppiati. Il circuito 1 genera flusso nel circuito 2.|Coupled windings. Circuit 1 produces flux in circuit 2.|Dos devanados acoplados. El circuito 1 genera flujo en el circuito 2.',{linee:avvolgimento+';'+polilinea(t=>[2+t,0.38*Math.sin(2*Math.PI*t)],0,3)+';1,1.8 2,1.8;5,1.8 6,1.8;1,0 2,0;5,0 6,0',etichette:'0.3,1.8,1;0.3,0,2;3.5,0.9,M'})
 const due=con(T`Due bobine fisse hanno mutua induttanza positiva $M$. Le orientazioni sono scelte in modo che $\Phi_{21}=Mi_1$.|Two fixed coils have positive mutual inductance $M$. Orientations are chosen so that $\Phi_{21}=Mi_1$.|Dos bobinas fijas tienen inductancia mutua positiva $M$. Se eligen las orientaciones de modo que $\Phi_{21}=Mi_1$.`)
 doppia()
 serie(1,due('Dal flusso concatenato nel secondo circuito per effetto del primo e dalla corrente primaria trova la mutua induttanza.|Given the secondary flux linkage due to the primary and the primary current find the mutual inductance.|Dados el flujo concatenado en el secundario debido al primario y la corriente primaria halla la inductancia mutua.'),
 T`\Phi_{21}:mWb i_1:A`,'18 1.2;-42 -3;32 0.8;24 1.5;-15 -2.5;45 1.8','M:mH',(h,i)=>h/i,T`\dfrac{@1}{@2}`)
 doppia()
 serie(2,due(T`Il secondario è aperto e la corrente primaria passa linearmente da $i_a$ a $i_b$. Calcola la f.e.m. indotta nel secondario.|The secondary is open and primary current changes linearly from $i_a$ to $i_b$. Find the emf induced in the secondary.|El secundario está abierto y la corriente primaria pasa linealmente de $i_a$ a $i_b$. Halla la fem inducida en el secundario.`),
 T`M:mH i_a:A i_b:A \Delta{t}:ms`,'12 1.2 4.8 18;25 2.5 0.5 40;32 -1 3 16;40 1.8 -0.6 20;18 0.4 2.8 12;28 -2 -1 35;15 2.4 -0.8 24',T`\mathcal{E}_2:V`,(m,a,b,t)=>m*(a-b)/t,T`\dfrac{@1(@2-@3)}{@4}`,
 T`\Delta\Phi_{21}=M(i_b-i_a),\quad \mathcal E_2=-\dfrac{\Delta\Phi_{21}}{\Delta t}`,
 T`La variazione di flusso è $-48\,\mathrm{mWb}$. Il segno di Lenz dà una f.e.m. positiva di $2\,\mathrm V$. Il circuito aperto impedisce il passaggio di corrente, ma ai morsetti compare tensione.|Flux linkage changes by $-48\,\mathrm{mWb}$. Lenz’s sign gives a positive emf of $2\,\mathrm V$. The open circuit prevents current flow but a voltage appears at the terminals.|La variación del flujo es $-48\,\mathrm{mWb}$. El signo de Lenz da una fem positiva de $2\,\mathrm V$. El circuito abierto impide el paso de corriente, pero aparece tensión en los bornes.`)
 doppia()
 serie(2,due(T`Il secondario di resistenza $R$ è chiuso e ha autoinduzione trascurabile. La derivata della corrente primaria è $s$. Ricava la corrente secondaria in milliampere.|The secondary of resistance $R$ is closed with negligible self-induction. The primary current derivative is $s$. Find secondary current in milliamperes.|El secundario de resistencia $R$ está cerrado y tiene autoinducción despreciable. La derivada de la corriente primaria es $s$. Halla la corriente secundaria en miliamperios.`),
 T`M:mH R:\Omega s:A/s`,'16 8 -35;10 25 120;24 12 55;18 15 -40;32 40 90;75 60 -48','i_2:mA',(m,r,s)=>-m*s/r,T`-\dfrac{@1\cdot @3}{@2}`)
 fig('Bobina secondaria interna al solenoide lungo, in vista assiale.|Secondary coil inside a long solenoid, seen along the axis.|Bobina secundaria dentro del solenoide largo, vista axial.',{cerchi:'0,0,2.4;0,0,1.3',etichette:'0,1.85,S_1;0,0,S_2'})
 serie(3,T`Un lungo solenoide primario di $N_1$ spire ha induttanza $L_1$. Una bobina coassiale interna di $N_2$ spire ha sezione $S_2=qS_1$ ed è tutta nel campo uniforme. In aria, con avvolgimenti concordi, trova la mutua induttanza.|A long primary solenoid with $N_1$ turns has inductance $L_1$. An inner coaxial coil with $N_2$ turns has area $S_2=qS_1$ and lies entirely in the uniform field. Find the mutual inductance in air with matching winding directions.|Un solenoide primario largo de $N_1$ espiras tiene inductancia $L_1$. Una bobina coaxial interna de $N_2$ espiras tiene sección $S_2=qS_1$ y está totalmente en el campo uniforme. Halla la inductancia mutua en aire con devanados concordantes.`,
 'N_1 L_1:mH N_2 q','500 25 200 0.4;800 40 300 0.6;400 12 180 0.5;600 36 250 0.8;750 30 125 0.72;320 16 160 0.25;900 54 150 0.64','M:mH',(n,l,m,q)=>l*q*m/n,T`\dfrac{@2\cdot @3\cdot @4}{@1}`,
 [T`\Phi_{11}=N_1 B_1S_1,\quad\Phi_{21}=N_2 B_1S_2`,T`\dfrac M{L_1}=\dfrac{\Phi_{21}}{\Phi_{11}}=\dfrac{N_2}{N_1}q`],
 T`Il rapporto elimina il campo e la lunghezza del primario. A parità di sezione si avrebbero $9\,\mathrm{mH}$. La sezione ridotta porta a $5{,}76\,\mathrm{mH}$, coerentemente con il minor flusso raccolto.|The ratio cancels the field and the primary length. Equal areas would give $9\,\mathrm{mH}$. The smaller area gives $5{,}76\,\mathrm{mH}$, consistent with the reduced linked flux.|El cociente elimina el campo y la longitud primaria. A igual sección se tendrían $9\,\mathrm{mH}$. La menor sección da $5{,}76\,\mathrm{mH}$, de acuerdo con el menor flujo captado.`)
}

