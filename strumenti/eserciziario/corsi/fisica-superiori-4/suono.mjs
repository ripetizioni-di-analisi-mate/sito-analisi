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

 parte('tempi','Propagazione e tempi di eco|Propagation and echo times|Propagación y tiempos de eco',['suono','caratteri-suono','eco','misure'])
 const eco=()=>fig('Un impulso parte da S, si riflette sulla parete e torna a S.|A pulse leaves S, reflects off the wall and returns to S.|Un pulso sale de S, se refleja en la pared y regresa a S.',{linee:'5,-1 5,2;0,0 0,1',frecce:'0,1,5,1;5,0,0,0',etichette:'-0.6,0.5,S',quote:'0 -0.3,5 -0.3,d,0.7'})
 fig('Un treno di compressioni si propaga nel mezzo.|A train of compressions travels through the medium.|Un tren de compresiones se propaga por el medio.',{linee:Array.from({length:20},(_,i)=>{const a=1.6*Math.floor(i/5)+[0,0.14,0.32,0.65,1.22][i%5];return a+',0 '+a+',1.4'}).join(';'),frecce:'0,2.1,5.3,2.1,u'})
 serie(1,T`Un tono puro di frequenza $f$ attraversa un mezzo in cui il suono viaggia alla velocità $u$. Trova la distanza in centimetri fra due compressioni successive nello stesso istante.|A pure tone of frequency $f$ travels in a medium where sound speed is $u$. Find the distance in centimetres between successive compressions at one instant.|Un tono puro de frecuencia $f$ atraviesa un medio donde el sonido viaja a velocidad $u$. Halla la distancia en centímetros entre dos compresiones sucesivas en un mismo instante.`,
 'f:Hz u:m/s','425 340;640 320;875 350;800 344;1500 1500;1250 335',T`\lambda:cm`,(f,u)=>100*u/f,T`\dfrac{100\cdot @2}{@1}`)
 eco()
 serie(2,T`Un sensore fermo invia un breve impulso normale a una parete fissa. Il ritardo dell’eco $t$ è in millisecondi. Nota la velocità $u$, ricava la distanza dalla parete.|A stationary sensor sends a short pulse perpendicular to a fixed wall. Echo delay $t$ is in milliseconds. Given sound speed $u$ find the distance to the wall.|Un sensor fijo envía un pulso breve perpendicular a una pared fija. El retardo del eco $t$ está en milisegundos. Dada la rapidez $u$ halla la distancia a la pared.`,
 't:ms u:m/s','65 340;120 345;245 336;164 350;84 1500;320 1480;75 344','d:m',(t,u)=>u*t/2000,T`\dfrac{@2\cdot @1}{2000}`,
 T`2d=u\,t_{s},\quad t_{s}=\dfrac{t}{1000}`,
 T`Il suono percorre due volte la distanza. In $0{,}075\,\mathrm s$ copre $25{,}8\,\mathrm m$. Raddoppiando la distanza ottenuta si ritrova il tragitto completo.|Sound travels twice the distance. In $0{,}075\,\mathrm s$ it covers $25{,}8\,\mathrm m$. Doubling the result gives the whole path again.|El sonido recorre dos veces la distancia. En $0{,}075\,\mathrm s$ cubre $25{,}8\,\mathrm m$. Al duplicar el resultado se recupera el recorrido completo.`)
 eco()
 serie(2,T`Un sensore fermo riceve l’eco di una parete fissa a distanza $d$ dopo un tempo misurato $t$ che comprende un ritardo elettronico $r$. Il percorso è perpendicolare alla parete. Trova la velocità del suono.|A stationary sensor receives an echo from a fixed wall at distance $d$ after a measured time $t$ that includes an electronic delay $r$. The path is perpendicular to the wall. Find sound speed.|Un sensor fijo recibe el eco de una pared fija a distancia $d$ tras un tiempo medido $t$ que incluye un retardo electrónico $r$. El recorrido es perpendicular a la pared. Halla la rapidez del sonido.`,
 'd:m t:ms r:ms','17 105 5;25.8 154 4;34.8 206 6;8.4 52 2;40.8 248 8;27.6 163 3','u:m/s',(d,t,r)=>2000*d/(t-r),T`\dfrac{2000\cdot @1}{@2-@3}`)
 fig('Primi due echi, uno da ciascuna parete.|First two echoes, one from each wall.|Primeros dos ecos, uno de cada pared.',{linee:'0,-0.5 0,2;7,-0.5 7,2',frecce:'2.5,1.4,0,1.4;0,0.4,2.5,0.4;3.5,1.4,7,1.4;7,0.4,3.5,0.4',etichette:'3,0.9,S',quote:'0 -0.5,7 -0.5,L,0.7'})
 serie(3,T`Un sensore immobile fra due pareti parallele distanti $L$ emette un impulso. I primi echi perpendicolari dalle due pareti arrivano a distanza di tempo $\Delta t$. Nota la velocità $u$, trova la distanza dalla parete più vicina.|A stationary sensor between parallel walls separated by $L$ emits a pulse. The first perpendicular echoes from the two walls arrive $\Delta t$ apart. Given sound speed $u$ find the distance to the nearer wall.|Un sensor inmóvil entre paredes paralelas separadas por $L$ emite un pulso. Los primeros ecos perpendiculares de las dos paredes llegan separados por $\Delta t$. Dada la rapidez $u$ halla la distancia a la pared más cercana.`,
 T`L:m \Delta{t}:s u:m/s`,'85 0.1 340;140 0.24 350;125 0.2 345;54 0.06 330;132 0.12 340;150 0.4 335;102 0.2 340','d:m',(l,t,u)=>l/2-t*u/4,T`\dfrac{2\cdot @1-@2\cdot @3}{4}`,
 [T`d_1=d,\quad d_2=L-d`,T`u\Delta t=2(L-d)-2d`],
 T`Il ritardo misura la differenza dei percorsi di andata e ritorno. Le pareti distano $34\,\mathrm m$ e $68\,\mathrm m$ dal sensore. I tempi sono $0{,}2\,\mathrm s$ e $0{,}4\,\mathrm s$, con lo scarto richiesto.|The delay measures the difference between round trips. The walls are $34\,\mathrm m$ and $68\,\mathrm m$ from the sensor. The times are $0{,}2\,\mathrm s$ and $0{,}4\,\mathrm s$, with the required difference.|El retardo mide la diferencia de recorridos de ida y vuelta. Las paredes distan $34\,\mathrm m$ y $68\,\mathrm m$ del sensor. Los tiempos son $0{,}2\,\mathrm s$ y $0{,}4\,\mathrm s$, con la diferencia pedida.`)


 parte('intensita','Energia trasportata e intensità|Energy transport and intensity|Transporte de energía e intensidad',['intensita','misure'])
 const sensore=()=>fig('Onda piana perpendicolare alla superficie sensibile.|Plane wave normal to the active surface.|Onda plana perpendicular a la superficie sensible.',{frecce:'0,0,4,0;0,1,4,1;0,2,4,2',linee:'4.2,-0.5 4.2,2.5',etichette:'4.8,1,S'})
 const piano=con(T`Un’onda piana uniforme investe perpendicolarmente un sensore di area $S$.|A uniform plane wave strikes a sensor of area $S$ at normal incidence.|Una onda plana uniforme incide perpendicularmente sobre un sensor de área $S$.`)
 sensore()
 serie(1,piano(T`La potenza incidente è $P$. Trova l’intensità in milliwatt al metro quadrato.|Incident power is $P$. Find the intensity in milliwatts per square metre.|La potencia incidente es $P$. Halla la intensidad en milivatios por metro cuadrado.`),
 'S:m^2 P:mW','0.16 0.1;0.25 1.4;0.09 0.81;0.08 0.62;0.04 0.15;0.32 0.8','I:mW/m^2',(s,p)=>p/s,T`\dfrac{@2}{@1}`)
 sensore()
 serie(2,piano(T`Nota l’intensità costante $I$, quale energia arriva in un tempo $t$? L’area è in centimetri quadrati.|Given constant intensity $I$ what energy arrives in time $t$? Area is in square centimetres.|Dada la intensidad constante $I$, ¿qué energía llega en un tiempo $t$? El área está en centímetros cuadrados.`),
 'S:cm^2 I:W/m^2 t:s','18 0.24 15;32 0.05 28;24 0.15 18;65 0.08 25;125 0.04 45;70 0.14 30;40 0.12 25','E:mJ',(s,i,t)=>s*i*t/10,T`\dfrac{@1\cdot @2\cdot @3}{10}`,
 [T`S_{\mathrm{m^2}}=\dfrac{S_{\mathrm{cm^2}}}{10^4}`,T`E_{\mathrm{mJ}}=10^3 I S_{\mathrm{m^2}}t`],
 T`Converti prima l’area in $0{,}004\,\mathrm{m^2}$. La potenza di $0{,}48\,\mathrm{mW}$ per venticinque secondi fornisce $12\,\mathrm{mJ}$. Il fattore dieci al denominatore combina le due conversioni.|First convert the area to $0{,}004\,\mathrm{m^2}$. A power of $0{,}48\,\mathrm{mW}$ for twenty-five seconds supplies $12\,\mathrm{mJ}$. The factor ten in the denominator combines the conversions.|Convierte primero el área en $0{,}004\,\mathrm{m^2}$. La potencia de $0{,}48\,\mathrm{mW}$ durante veinticinco segundos proporciona $12\,\mathrm{mJ}$. El factor diez en el denominador combina las conversiones.`)
 const radiale=()=>fig('Misure a distanze diverse dalla sorgente puntiforme S.|Measurements at different distances from point source S.|Medidas a distintas distancias de la fuente puntual S.',{cerchi:'0,0,1.3;0,0,2.5',punti:'0,0,,pieno;1.3,0,,pieno;2.5,0,,pieno',linee:'0,0 2.5,0',etichette:'-0.4,-0.4,S;0.9,0.5,A;3,0.45,B'})
 const iso=con('Una sorgente puntiforme irradia in modo isotropo senza assorbimento nel mezzo.|A point source radiates isotropically with no absorption in the medium.|Una fuente puntual irradia de forma isótropa sin absorción en el medio.')
 radiale()
 serie(2,iso(T`Con potenza costante, l’intensità alla distanza $r_A$ è $I_A$. Trovala alla distanza $r_B$.|At constant power the intensity at distance $r_A$ is $I_A$. Find it at distance $r_B$.|Con potencia constante la intensidad a distancia $r_A$ es $I_A$. Hállala a distancia $r_B$.`),
 'r_A:m I_A:mW/m^2 r_B:m','3 18 9;5 16 8;2 36 12;4.5 32 6;7 56 14;6 50 15','I_B:mW/m^2',(a,i,b)=>i*(a/b)**2,T`@2\left(\dfrac{@1}{@3}\right)^2`)
 radiale()
 serie(3,iso(T`Tra le letture a distanze $r_A,r_B$ la potenza della sorgente viene moltiplicata per $q$. Ricava $q$ dalle intensità $I_A,I_B$.|Between readings at distances $r_A,r_B$ source power is multiplied by $q$. Determine $q$ from intensities $I_A,I_B$.|Entre las lecturas a distancias $r_A,r_B$ la potencia de la fuente se multiplica por $q$. Deduce $q$ de las intensidades $I_A,I_B$.`),
 'r_A:m r_B:m I_A:mW/m^2 I_B:mW/m^2','3 6 24 9;4 10 5 2;6 9 18 4;5 20 24 6;8 12 30 10;2.5 10 15 3;4 12 45 10','q',(a,b,i,j)=>j/i*(b/a)**2,T`\dfrac{@4}{@3}\left(\dfrac{@2}{@1}\right)^2`,
 T`P=4\pi r^2 I,\quad q=\dfrac{P_B}{P_A}`,
 T`Nella divisione si semplifica $4\pi$. A distanza tripla con potenza invariata si misurerebbero $5\,\mathrm{mW/m^2}$. La seconda misura è doppia, quindi è raddoppiata la potenza.|The factor $4\pi$ cancels. At three times the distance with unchanged power one would measure $5\,\mathrm{mW/m^2}$. The second reading is twice this, so power doubled.|El factor $4\pi$ se cancela. Al triple de distancia con potencia constante se medirían $5\,\mathrm{mW/m^2}$. La segunda medida es el doble, por tanto la potencia se duplicó.`)


 parte('livelli','Confronti in decibel|Comparisons in decibels|Comparaciones en decibelios',['decibel','confronto-livelli','sorgenti-uguali','livello-distanza'])
 const scala=()=>fig('Aumenti uguali di livello corrispondono a rapporti uguali di intensità.|Equal level increases correspond to equal intensity ratios.|Aumentos iguales de nivel corresponden a razones iguales de intensidad.',{frecce:'0,0,7,0,dB',linee:'0,-0.2 0,0.2;2,-0.2 2,0.2;4,-0.2 4,0.2;6,-0.2 6,0.2',etichette:'0,-0.7,0;2,-0.7,10;4,-0.7,20;6,-0.7,30'})
 scala()
 serie(1,T`L’intensità vale $I=10^p\,\mathrm{W/m^2}$. Con riferimento $I_0=10^{-12}\,\mathrm{W/m^2}$ ricava il livello in decibel.|Intensity is $I=10^p\,\mathrm{W/m^2}$. With reference $I_0=10^{-12}\,\mathrm{W/m^2}$ find the level in decibels.|La intensidad es $I=10^p\,\mathrm{W/m^2}$. Con referencia $I_0=10^{-12}\,\mathrm{W/m^2}$ halla el nivel en decibelios.`,
 'p','-11;-9;-8;-5;-3;-1',T`\beta:dB`,p=>10*(p+12),'10(@1+12)')
 scala()
 serie(2,T`Due segnali misurati separatamente hanno livelli di intensità $\beta_A,\beta_B$ con lo stesso riferimento. Calcola il rapporto $q=\dfrac{I_B}{I_A}$.|Two signals measured separately have intensity levels $\beta_A,\beta_B$ with the same reference. Calculate the ratio $q=\dfrac{I_B}{I_A}$.|Dos señales medidas por separado tienen niveles de intensidad $\beta_A,\beta_B$ con la misma referencia. Calcula la razón $q=\dfrac{I_B}{I_A}$.`,
 T`\beta_A:dB \beta_B:dB`,'46 66;71 61;36 76;88 58;57 67;69 49;52 82','q',(a,b)=>10**((b-a)/10),T`10^{\frac{@2-@1}{10}}`,
 T`\beta_B-\beta_A=10\log_{10}q\quad(\mathrm{dB})`,
 T`Esprimi i livelli in decibel e inverti il logaritmo in base dieci. Lo scarto è $30\,\mathrm{dB}$. Tre aumenti di dieci decibel moltiplicano l’intensità per $10\cdot10\cdot10=1000$.|Use level values in decibels and invert the base-ten logarithm. The difference is $30\,\mathrm{dB}$. Three increases of ten decibels multiply intensity by $10\cdot10\cdot10=1000$.|Usa los niveles en decibelios e invierte el logaritmo decimal. La diferencia es $30\,\mathrm{dB}$. Tres aumentos de diez decibelios multiplican la intensidad por $10\cdot10\cdot10=1000$.`)
 fig('Sorgenti indipendenti equidistanti dal microfono M.|Independent sources equally far from microphone M.|Fuentes independientes equidistantes del micrófono M.',{cerchi:'0,0,2',punti:'0,0,,pieno;-2,0,,pieno;0,2,,pieno;2,0,,pieno;0,-2,,pieno',etichette:'0.45,0.4,M'})
 serie(2,T`Più sorgenti indipendenti danno ciascuna lo stesso livello $\beta_1$ al microfono. Il livello complessivo è $\beta_N$ e il fondo è trascurabile. Quante sorgenti sono accese?|Independent sources each give the same level $\beta_1$ at the microphone. The total level is $\beta_N$ and background is negligible. How many sources are on?|Varias fuentes independientes producen cada una el mismo nivel $\beta_1$ en el micrófono. El nivel total es $\beta_N$ y el fondo es despreciable. ¿Cuántas fuentes están encendidas?`,
 T`\beta_1:dB \beta_N:dB`,'38 48;49 69;22 52;43 63;62 72;35 65','N',(a,b)=>10**((b-a)/10),T`10^{\frac{@2-@1}{10}}`)
 radiale()
 serie(3,iso(T`La potenza è costante. Alla distanza $r_A$ si misura il livello $\beta_A$. A quale distanza maggiore si misura $\beta_B$?|Power is constant. At distance $r_A$ the level is $\beta_A$. At what greater distance is the level $\beta_B$?|La potencia es constante. A distancia $r_A$ se mide el nivel $\beta_A$. ¿A qué distancia mayor se mide $\beta_B$?`),
 T`r_A:m \beta_A:dB \beta_B:dB`,'1.2 82 62;2.5 94 54;3 67 47;0.8 72 32;4.7 73 53;1.4 91 51;3.5 84 64','r_B:m',(r,a,b)=>r*10**((a-b)/20),T`@1\cdot10^{\frac{@2-@3}{20}}`,
 T`\beta_A-\beta_B=20\log_{10}\left(\dfrac{r_B}{r_A}\right)\quad(\mathrm{dB})`,
 T`La legge dell’inverso del quadrato raddoppia il fattore davanti al logaritmo. A distanza dieci volte maggiore l’intensità è un centesimo. Il calo di $20\,\mathrm{dB}$ porta proprio al livello richiesto.|The inverse-square law doubles the factor before the logarithm. At ten times the distance the intensity is one hundredth as large. The $20\,\mathrm{dB}$ drop gives exactly the target level.|La ley del inverso del cuadrado duplica el factor delante del logaritmo. A una distancia diez veces mayor la intensidad se reduce a una centésima. La caída de $20\,\mathrm{dB}$ da el nivel pedido.`)


 parte('accordo','Battimenti e accordatura|Beats and tuning|Pulsaciones y afinación',['battimenti','inviluppo-battimenti','misure'])
 const inviluppo=()=>fig('Inviluppo in valore assoluto. Due picchi consecutivi delimitano un battimento.|Envelope magnitude. Consecutive peaks mark one beat period.|Valor absoluto de la envolvente. Dos máximos consecutivos delimitan una pulsación.',{linee:polilinea(t=>[t,1.8*Math.abs(Math.cos(Math.PI*t/2))],0,8),frecce:'0,0,9,0,t;0,0,0,2.4,A'})
 const toni=con('Due toni puri di frequenze vicine e uguale ampiezza arrivano in fase all’istante zero.|Two pure tones of nearby frequencies and equal amplitude arrive in phase at time zero.|Dos tonos puros de frecuencias próximas y de igual amplitud llegan en fase en el instante cero.')
 inviluppo()
 serie(1,toni(T`Dalle frequenze $f_1,f_2$ ricava la frequenza dei battimenti.|Use the frequencies $f_1,f_2$ to find the beat frequency.|A partir de las frecuencias $f_1,f_2$ halla la frecuencia de pulsación.`),
 'f_1:Hz f_2:Hz','263 260;516 521;698 695.5;432.5 437;321 318;805 811','f_b:Hz',(a,b)=>Math.abs(a-b),T`\left|@1-@2\right|`)
 inviluppo()
 serie(2,toni(T`Dalle frequenze $f_1,f_2$ ricava il primo istante in cui l’ampiezza dell’inviluppo si annulla.|Use the frequencies $f_1,f_2$ to find the first time the envelope vanishes.|Con las frecuencias $f_1,f_2$ halla el primer instante en que se anula la envolvente.`),
 'f_1:Hz f_2:Hz','490 494;655 650;382 384.5;265 263;752 760;218.5 217.5;526 522','t:s',(a,b)=>.5/Math.abs(a-b),T`\dfrac{1}{2\left|@1-@2\right|}`,
 T`\cos(\pi f_bt)=0,\quad \pi f_bt=\dfrac{\pi}{2}`,
 T`Il primo zero cade a metà fra due massimi del modulo. Qui i massimi sono distanziati di $0{,}25\,\mathrm s$. Dopo $0{,}125\,\mathrm s$ lo sfasamento è $\pi$ e le pressioni si cancellano.|The first zero is halfway between successive peaks of the magnitude. Here peaks are $0{,}25\,\mathrm s$ apart. After $0{,}125\,\mathrm s$ the phase difference is $\pi$ and the pressures cancel.|El primer cero queda a mitad de camino entre máximos del módulo. Aquí están separados por $0{,}25\,\mathrm s$. Tras $0{,}125\,\mathrm s$ el desfase es $\pi$ y las presiones se cancelan.`)
 inviluppo()
 serie(2,toni(T`La frequenza media è $f_m$ e il periodo dei battimenti è $T_b$. Calcola la frequenza del tono più acuto.|The mean frequency is $f_m$ and the beat period is $T_b$. Find the higher tone frequency.|La frecuencia media es $f_m$ y el periodo de pulsación es $T_b$. Calcula la frecuencia del tono más agudo.`),
 'f_m:Hz T_b:s','294 0.4;386 0.25;558.5 0.2;720 0.125;315 0.5;415 0.8','f_{max}:Hz',(f,t)=>f+.5/t,T`@1+\dfrac{1}{2\cdot @2}`)
 inviluppo()
 serie(3,T`Accordi una corda con un riferimento di frequenza $f_r$. Alzando di poco la nota della corda i battimenti rallentano senza annullarsi. Prima della modifica hai contato $N$ massimi consecutivi, dal primo all’ultimo in $t$. Trova la frequenza iniziale della corda.|Tune a string using a reference of frequency $f_r$. Slightly raising the string pitch slows the beats without eliminating them. Before the change you counted $N$ successive maxima with time $t$ from first to last. Find the original string frequency.|Afinas una cuerda con una referencia de frecuencia $f_r$. Al elevar ligeramente el tono de la cuerda, las pulsaciones se ralentizan sin desaparecer. Antes del cambio contaste $N$ máximos consecutivos en un tiempo $t$ del primero al último. Halla la frecuencia inicial de la cuerda.`,
 'f_r:Hz N t:s','392 11 4;440 17 5;523 10 2.5;330 8 4;659 13 3;294 16 6;494 15 4','f:Hz',(f,n,t)=>f-(n-1)/t,T`@1-\dfrac{@2-1}{@3}`,
 T`f_b=\dfrac{N-1}{t},\qquad f_b=f_r-f`,
 T`L’avvicinamento al riferimento quando il tono sale indica una frequenza iniziale più bassa. Lo scarto è $3{,}5\,\mathrm{Hz}$. In quattro secondi si contano quattordici intervalli, dunque quindici massimi.|Approaching the reference as the pitch rises indicates a lower initial frequency. The difference is $3{,}5\,\mathrm{Hz}$. Four seconds contain fourteen intervals, hence fifteen peaks.|Acercarse a la referencia al subir el tono indica una frecuencia inicial menor. La diferencia es $3{,}5\,\mathrm{Hz}$. En cuatro segundos se cuentan catorce intervalos, es decir, quince máximos.`)


 parte('risonanze','Tubi e frequenze di risonanza|Pipes and resonant frequencies|Tubos y frecuencias de resonancia',['tubi','misure'])
 const tubo=(chiuso)=>fig(chiuso?'Modo fondamentale di spostamento. Nodo a sinistra e ventre a destra.|Fundamental displacement mode. Node on the left and antinode on the right.|Modo fundamental de desplazamiento. Nodo a la izquierda y vientre a la derecha.':'Modo fondamentale di spostamento con due estremità aperte.|Fundamental displacement mode with two open ends.|Modo fundamental de desplazamiento con dos extremos abiertos.',{linee:'0,1.3 6,1.3;0,-1.3 6,-1.3;'+(chiuso?'0,-1.3 0,1.3;':'')+polilinea(x=>[x,chiuso?Math.sin(Math.PI*x/12):Math.cos(Math.PI*x/6)],0,6),tratteggi:'0,0 6,0',quote:'0 -1.3,6 -1.3,L,0.65'})
 const canna=con(T`In un tubo ideale la velocità del suono è $u$. Trascura le correzioni di estremità.|In an ideal pipe sound speed is $u$. Ignore end corrections.|En un tubo ideal la rapidez del sonido es $u$. Desprecia las correcciones de extremo.`)
 tubo(false)
 serie(1,canna(T`Per un tubo aperto a entrambe le estremità di lunghezza $L$, trova la frequenza fondamentale.|For a pipe of length $L$ open at both ends find the fundamental frequency.|Para un tubo de longitud $L$ abierto en ambos extremos, halla la frecuencia fundamental.`),
 'u:m/s L:m','340 0.68;336 0.48;344 0.86;330 0.75;350 1.4;342 0.45','f_1:Hz',(u,l)=>u/(2*l),T`\dfrac{@1}{2\cdot @2}`)
 tubo(true)
 serie(2,canna(T`Il tubo è chiuso a un’estremità e aperto all’altra. Nota la lunghezza $L$, ricava la frequenza della risonanza numero $n$ contando dalla fondamentale.|The pipe is closed at one end and open at the other. Given length $L$ find the frequency of resonance number $n$ counting from the fundamental.|El tubo está cerrado en un extremo y abierto en el otro. Dada la longitud $L$ halla la frecuencia de la resonancia número $n$ contando desde la fundamental.`),
 'u:m/s L:m n','340 0.5 2;330 0.75 4;344 0.43 3;320 0.64 5;352 0.8 3;336 1.2 6;340 0.85 4','f_n:Hz',(u,l,n)=>(2*n-1)*u/(4*l),T`\dfrac{(2\cdot @3-1)@1}{4\cdot @2}`,
 T`L=(2n-1)\dfrac{\lambda_n}{4},\quad f_n=\dfrac{u}{\lambda_n}`,
 T`Tra un nodo e un ventre entra un numero dispari di quarti d’onda. La quarta risonanza corrisponde alla settima armonica. La fondamentale è $100\,\mathrm{Hz}$, quindi il risultato è sette volte tale valore.|An odd number of quarter wavelengths fits between a node and an antinode. The fourth resonance is the seventh harmonic. The fundamental is $100\,\mathrm{Hz}$, so the result is seven times that value.|Entre un nodo y un vientre cabe un número impar de cuartos de onda. La cuarta resonancia es el séptimo armónico. La fundamental vale $100\,\mathrm{Hz}$, así que el resultado es siete veces ese valor.`)
 tubo(false)
 serie(2,canna(T`Il tubo aperto ai due estremi ha risonanze consecutive $f_a,f_b$. Calcola la sua lunghezza.|The pipe open at both ends has consecutive resonances $f_a,f_b$. Calculate its length.|El tubo abierto en ambos extremos tiene resonancias consecutivas $f_a,f_b$. Calcula su longitud.`),
 'u:m/s f_a:Hz f_b:Hz','340 510 680;330 375 500;344 645 860;352 660 880;336 420 560;342 950 1140','L:m',(u,a,b)=>u/(2*(b-a)),T`\dfrac{@1}{2(@3-@2)}`)
 tubo(true)
 serie(3,T`Un tubo ideale è chiuso a un solo estremo. A frequenza fissa $f$ vari la lunghezza della colonna d’aria. In corrispondenza di due risonanze consecutive misuri le lunghezze $L_a,L_b$. Trova la velocità del suono trascurando le correzioni di estremità.|An ideal pipe is closed at one end only. At fixed frequency $f$ vary the air column length. At two successive resonances you measure lengths $L_a,L_b$. Find sound speed ignoring end corrections.|Un tubo ideal está cerrado en un solo extremo. A frecuencia fija $f$ varías la longitud de la columna de aire. En dos resonancias consecutivas mides las longitudes $L_a,L_b$. Halla la rapidez del sonido sin correcciones de extremo.`,
 'f:Hz L_a:cm L_b:cm','425 20 60;550 45 75;700 12 36;850 30 50;500 51 85;430 60 100;680 37.5 62.5','u:m/s',(f,a,b)=>f*(b-a)/50,T`\dfrac{2\cdot @1(@3-@2)}{100}`,
 T`L_b-L_a=\dfrac{\lambda}{2},\qquad u=f\lambda`,
 T`I modi successivi differiscono di due quarti d’onda. Lo scarto è $25\,\mathrm{cm}$, quindi $\lambda=0{,}50\,\mathrm m$. Le due lunghezze corrispondono a tre e cinque quarti d’onda.|Successive modes differ by two quarter wavelengths. The gap is $25\,\mathrm{cm}$, giving $\lambda=0{,}50\,\mathrm m$. The lengths correspond to three and five quarter wavelengths.|Los modos sucesivos difieren en dos cuartos de onda. La diferencia es $25\,\mathrm{cm}$, así que $\lambda=0{,}50\,\mathrm m$. Las longitudes corresponden a tres y cinco cuartos de onda.`)


 parte('doppler','Doppler e velocità con segno|Doppler effect and signed velocities|Efecto Doppler y velocidades con signo',['doppler','misure'])
 const versi=()=>fig('Versi positivi delle velocità di sorgente S e osservatore O.|Positive directions for source S and observer O velocities.|Sentidos positivos de las velocidades de la fuente S y el observador O.',{punti:'0,0,,pieno;6,0,,pieno',frecce:'0,0,1.8,0,v_s;6,0,4.2,0,v_o',etichette:'0,-0.6,S;6,-0.6,O'})
 const doppler=con(T`Moto lungo la congiungente in aria ferma con $u=340\,\mathrm{m/s}$. Le velocità di sorgente e osservatore sono positive ciascuna verso l’altro. La frequenza emessa è $f$, quella ricevuta $f'$.|Motion is along the line of sight in still air with $u=340\,\mathrm{m/s}$. Source and observer velocities are each positive towards the other. The emitted frequency is $f$ and the received one is $f'$.|Movimiento sobre la recta que los une en aire en calma con $u=340\,\mathrm{m/s}$. Las velocidades de la fuente y el observador son positivas hacia el otro. La frecuencia emitida es $f$ y la recibida $f'$.`)
 versi()
 serie(1,doppler(T`La sorgente è ferma. Da $v_o$ e $f$ ricava $f'$.|The source is stationary. Use $v_o$ and $f$ to find $f'$.|La fuente está fija. Con $v_o$ y $f$ halla $f'$.`),
 'v_o:m/s f:Hz','12 680;-8 850;25 408;-17 520;34 660;-20 510',"f':Hz",(v,f)=>f*(340+v)/340,T`\dfrac{@2(340+@1)}{340}`)
 versi()
 serie(2,doppler(T`L’osservatore è fermo. Ricava $v_s$ dalle frequenze.|The observer is stationary. Determine $v_s$ from the frequencies.|El observador está fijo. Determina $v_s$ a partir de las frecuencias.`),
 "f:Hz f':Hz",'456 480;525 500;480 510;735 700;612 680;378 360;648 612','v_s:m/s',(f,h)=>340*(1-f/h),T`340\left(1-\dfrac{@1}{@2}\right)`,
 T`f'=f\dfrac u{u-v_s},\qquad f'(u-v_s)=fu`,
 T`Il tono ricevuto è più grave. La sorgente si allontana, perciò la velocità deve risultare negativa. Il controllo dà $648\cdot340=612\cdot360$ con le grandezze in unità SI.|The received tone is lower. The source moves away, so its velocity must be negative. The check gives $648\cdot340=612\cdot360$ with quantities in SI units.|El tono recibido es más grave. La fuente se aleja, por lo que su velocidad debe ser negativa. Se verifica $648\cdot340=612\cdot360$ con magnitudes en unidades SI.`)
 versi()
 serie(2,doppler(T`Dalle due velocità e dalla frequenza emessa ricava $f'$.|Use both velocities and the emitted frequency to find $f'$.|Con las dos velocidades y la frecuencia emitida halla $f'$.`),
 'v_s:m/s v_o:m/s f:Hz','20 15 640;-20 14 540;10 -16 550;28 -12 468;-15 -20 710;25 10 504',"f':Hz",(s,o,f)=>f*(340+o)/(340-s),T`@3\cdot\dfrac{340+@2}{340-@1}`)
 versi()
 serie(3,doppler(T`Da $v_s$ e dalle due frequenze determini la velocità dell’osservatore rispetto all’aria. Quanto vale con il segno?|Use $v_s$ and the two frequencies to determine the observer’s signed velocity relative to air.|Con $v_s$ y las dos frecuencias calcula la velocidad con signo del observador respecto al aire.`),
 "v_s:m/s f:Hz f':Hz",'18 644 658;10 660 708;-25 730 680;-12 528 507;28 624 674;-18 716 652;15 650 690','v_o:m/s',(s,f,h)=>h*(340-s)/f-340,T`\dfrac{@3(340-@1)}{@2}-340`,
 [T`\lambda'=\dfrac{u-v_s}{f},\quad f'=\dfrac{u+v_o}{\lambda'}`,T`u+v_o=\dfrac{f'}{f}(u-v_s)`],
 T`La sorgente comprime i fronti fino a $\lambda'=0{,}5\,\mathrm m$. L’osservatore li incontra a $345\,\mathrm{m/s}$. Dividendo per la distanza fra i fronti si ritrova $690\,\mathrm{Hz}$.|The source compresses the wavefront spacing to $\lambda'=0{,}5\,\mathrm m$. The observer meets them at $345\,\mathrm{m/s}$. Dividing by the spacing recovers $690\,\mathrm{Hz}$.|La fuente reduce la separación entre frentes a $\lambda'=0{,}5\,\mathrm m$. El observador los encuentra a $345\,\mathrm{m/s}$. Al dividir por la distancia entre frentes se recupera $690\,\mathrm{Hz}$.`)
}

