import {coniche} from '../../coniche.mjs'

export default function(b){
 const {parte}=b,{s,F,dati:D,righe:G}=coniche(b),T=String.raw
 const num=v=>{
   if(!Number.isFinite(v)||Math.abs(v-Number(v.toFixed(7)))>1e-8)throw Error('Controllare il risultato '+v)
   return v.toFixed(7).replace(/\.?0+$/,'').replace('.','{,}')
 }
 function dati(spec,...vv){
  const campi=spec.split(' ')
  if(campi.length!==vv.length)throw Error(spec)
  const t=campi.map((c,i)=>{
    const [a,u]=c.split(':')
    const unita=u==='C'?T`\,{}^\circ\mathrm C`:u==='%'?T`\,\%`:u==='ppm'?T`\cdot10^{-6}\,\mathrm{K^{-1}}`:u?T`\,\mathrm{${u}}`:''
    return a+'='+num(vv[i])+unita
  })
  if(t.length<3)return D(...t)
  const rows=[]
  for(let i=0;i<t.length;i+=2)rows.push(D(...t.slice(i,i+2)))
  return G(...rows)
 }
 let premessa=''
 const parteT=(id,title,refs,conditions='')=>{parte(id,title,refs);premessa=conditions}
 function e(l,text,spec,cases,out,fn,steps,note,fig){
   const ask=premessa?text.split('|').map((v,i)=>premessa.split('|')[i]+' '+v):text
   s(l,ask,cases,(...v)=>[dati(spec,...v),dati(out,...[fn(...v)].flat())],steps,note,fig)
 }

 const cost='Nessun cambio di stato. Le capacità termiche sono costanti.|There is no change of state. Heat capacities are constant.|No hay cambio de estado. Las capacidades caloríficas son constantes.'
 parteT('energia','Calore assorbito e ceduto|Heat absorbed and released|Calor absorbido y cedido',['calore','confine-termico','specifico','capacita'],cost)
 e(1,'Trova il calore scambiato dal corpo in joule, positivo se assorbito.|Find the heat exchanged by the body in joules, positive when absorbed.|Halla el calor intercambiado por el cuerpo en julios, positivo si lo absorbe.',
 'C:J/K t_i:C t_f:C','135 42 17;180 13 34;270 56 18;440 8 37;725 19 19;350 0 -12','Q:J',(c,a,b)=>c*(b-a))
 e(2,'Il metallo si raffredda. Trova il modulo del calore ceduto in kilojoule.|The metal cools. Find the magnitude of the heat released in kilojoules.|El metal se enfría. Halla el módulo del calor cedido en kilojulios.',
 T`m:g c:J/(kg\,K) t_i:C t_f:C`,'360 450 90 40;450 380 78 28;250 900 68 18;640 500 64 24;780 450 82 32;330 420 55 15;320 500 85 25','Q_c:kJ',(m,c,i,f)=>m*c*(i-f)/1e6,
 [T`m=0{,}32\,\mathrm{kg},\qquad\Delta T=(25-85)\,\mathrm K=-60\,\mathrm K`,T`Q=mc\Delta T=0{,}32\cdot500\cdot(-60)\,\mathrm J=-9600\,\mathrm J`,T`Q_c=-Q=9600\,\mathrm J`],
 'Il metallo perde energia, quindi il calore riferito al corpo è negativo. Per il modulo prendi il valore positivo e dividi per mille passando ai kilojoule. In un sistema isolato sarebbe il calore assorbito dall’altro corpo.|The metal loses energy, so its heat is negative. Take the positive magnitude and divide by a thousand for kilojoules. In an isolated pair this is the heat absorbed by the other body.|El metal pierde energía y su calor es negativo. Para el módulo toma el valor positivo y divide por mil al pasar a kilojulios. En un sistema aislado sería el calor absorbido por el otro cuerpo.')
 e(2,'Dal calore con segno $Q$ ricevuto dal corpo calcola la temperatura finale in gradi Celsius.|Use the signed heat $Q$ received by the body to find its final Celsius temperature.|Con el calor con signo $Q$ recibido por el cuerpo halla la temperatura final en grados Celsius.',
 'C:J/K t_i:C Q:kJ','340 28 -3.4;240 14 4.8;525 37 -10.5;320 22 2.4;160 48 -5.6;620 6 18.6','t_f:C',(c,t,q)=>t+1000*q/c)
 e(3,'Due campioni dello stesso materiale assorbono lo stesso calore. Trova la massa del secondo in grammi.|Two samples of the same material absorb equal heat. Find the mass of the second in grams.|Dos muestras del mismo material absorben el mismo calor. Halla la masa de la segunda en gramos.',
 T`m_1:g \Delta{T}_1:K \Delta{T}_2:K`,'150 14 21;265 18 15;360 21 24;420 16 28;675 8 20;320 21 14;315 12 18','m_2:g',(m,a,b)=>m*a/b,
 [T`m_1c\Delta T_1=m_2c\Delta T_2`,T`m_2=m_1\frac{\Delta T_1}{\Delta T_2}`,T`m_2=315\,\mathrm g\cdot\frac{12\,\mathrm K}{18\,\mathrm K}`],
 'Il calore specifico è lo stesso e si semplifica. A pari energia il secondo campione si scalda di più, quindi deve avere massa minore. I due prodotti di massa e variazione termica coincidono.|The common specific heat cancels. With equal energy the second sample warms more, so its mass must be smaller. The two products of mass and temperature rise agree.|El calor específico común se cancela. Con igual energía la segunda muestra se calienta más, así que debe tener menos masa. Los dos productos de masa y aumento térmico coinciden.')

 parteT('calorimetro','Campione e calorimetro|Sample and calorimeter|Muestra y calorímetro',['capacita','riscaldamento','pendenze-calorimetro'],cost)
 e(1,T`Quale massa d’acqua in grammi ha la capacità del recipiente? Usa $c=4200\,\mathrm{J/(kg\,K)}$.|What mass of water in grams has the heat capacity of the vessel? Use $c=4200\,\mathrm{J/(kg\,K)}$.|¿Qué masa de agua en gramos tiene la capacidad calorífica del recipiente? Usa $c=4200\,\mathrm{J/(kg\,K)}$.`,
 'C_r:J/K','105;168;252;378;462;567','m:g',c=>1000*c/4200)
 e(2,'Un campione e il recipiente si scaldano insieme senza perdite. Trova la capacità termica complessiva e il calore totale in joule.|A sample and its container warm together without losses. Find the combined heat capacity and total heat in joules.|Una muestra y su recipiente se calientan juntos sin pérdidas. Halla la capacidad calorífica conjunta y el calor total en julios.',
 T`m:kg c:J/(kg\,K) C_r:J/K \Delta{T}:K`,'0.28 900 88 16;0.35 400 65 21;0.63 700 79 15;0.42 600 108 25;0.56 800 72 12;0.75 380 115 24','C:J/K Q:J',(m,c,r,t)=>[m*c+r,(m*c+r)*t])
 e(2,'Un campione e il recipiente aumentano insieme di temperatura assorbendo in totale $Q$. Trova la capacità del recipiente.|A sample and its container warm together, absorbing total heat $Q$. Find the heat capacity of the container.|Una muestra y su recipiente se calientan juntos al absorber un calor total $Q$. Halla la capacidad calorífica del recipiente.',
 T`m:g c:J/(kg\,K) Q:J \Delta{T}:K`,'520 900 5600 10;275 400 3600 20;650 800 9450 15;525 500 5250 14;460 700 6920 20;750 440 6480 16;250 880 4500 15','C_r:J/K',(m,c,q,t)=>q/t-m*c/1000,
 [T`C_{\rm tot}=\frac Q{\Delta T}=\frac{4500\,\mathrm J}{15\,\mathrm K}=300\,\mathrm{J/K}`,T`mc=0{,}25\cdot880\,\mathrm{J/K}=220\,\mathrm{J/K}`,T`C_r=C_{\rm tot}-mc`],
 'La capacità totale comprende anche il recipiente. Sottrai la parte del campione. Il recipiente assorbe 1200 joule e il campione 3300, che completano il totale.|The total heat capacity includes the container. Subtract the sample contribution. The container absorbs 1200 joules and the sample 3300, matching the total.|La capacidad total incluye el recipiente. Resta la contribución de la muestra. El recipiente absorbe 1200 julios y la muestra 3300, que suman el total.')
 const slope=F('Due masse nello stesso calorimetro|Two masses in one calorimeter|Dos masas en el mismo calorímetro','0,0 6,2.1;0,0 5,4.2','6.6,-0.5,ΔT;-0.4,4.7,Q;5.9,1.58,1;4.15,4.18,2',{frecce:'0,0,6.6,0;0,0,0,4.7'})
 e(3,T`Si ripete la prova senza perdite con due masse dello stesso materiale nello stesso calorimetro. Le rette di $Q$ in funzione di $\Delta T$ hanno pendenze $s_1,s_2$. Ricava il calore specifico e la capacità del recipiente.|Repeat a lossless trial with two masses of the same material in the same calorimeter. The plots of $Q$ against $\Delta T$ have slopes $s_1,s_2$. Find the specific heat and container heat capacity.|Se repite la prueba sin pérdidas con dos masas del mismo material en el mismo calorímetro. Las rectas de $Q$ frente a $\Delta T$ tienen pendientes $s_1,s_2$. Halla el calor específico y la capacidad del recipiente.`,
 'm_1:kg s_1:J/K m_2:kg s_2:J/K','0.15 162 0.45 432;0.25 189 0.5 299;0.3 256 0.7 496;0.16 175 0.56 495;0.4 240 0.65 350;0.2 165 0.55 340;0.2 155 0.45 305',T`c:J/(kg\,K) C_r:J/K`,(a,p,b,q)=>{const c=(q-p)/(b-a);return[c,p-a*c]},
 [T`s_i=C_r+m_ic,\qquad s_2-s_1=(m_2-m_1)c`,T`c=\frac{150\,\mathrm{J/K}}{0{,}25\,\mathrm{kg}}`,T`C_r=(155-0{,}2\cdot600)\,\mathrm{J/K}`],
 'La pendenza è la capacità totale della prova. Sottraendo elimini il recipiente. Per controllo, nella seconda prova 35 più 270 dà 305 joule per kelvin.|Each slope is the total heat capacity. Subtraction eliminates the container. As a check, in the second trial 35 plus 270 gives 305 joules per kelvin.|La pendiente es la capacidad total. Al restar eliminas el recipiente. Como comprobación, en la segunda prueba 35 más 270 da 305 julios por kelvin.',slope)

 parteT('equilibrio','Equilibrio e scambio con l’esterno|Equilibrium and external exchange|Equilibrio e intercambio con el exterior',['equilibrio','bilancio-aperto','confine-termico'],cost)
 e(1,'Due corpi di uguale capacità sono isolati insieme. A quale temperatura comune in gradi Celsius arrivano?|Two bodies with equal heat capacities form an isolated pair. Find their common final temperature in degrees Celsius.|Dos cuerpos de igual capacidad forman un sistema aislado. ¿A qué temperatura común llegan en grados Celsius?',
 't_1:C t_2:C','8 37;12 71;28 63;-6 34;17 52;22 66','t_f:C',(a,b)=>(a+b)/2)
 e(2,'Due corpi si scambiano calore solo tra loro. Trova la temperatura di equilibrio in gradi Celsius.|Two bodies exchange heat only with each other. Find the equilibrium temperature in degrees Celsius.|Dos cuerpos intercambian calor solo entre sí. Halla la temperatura de equilibrio en grados Celsius.',
 'C_1:J/K t_1:C C_2:J/K t_2:C','120 12 360 64;170 24 340 78;400 16 100 61;150 15 350 65;450 20 300 85;120 11 480 56;180 16 420 66','t_f:C',(a,t,b,u)=>(a*t+b*u)/(a+b),
 [T`C_1(t_f-t_1)=C_2(t_2-t_f)`,T`t_f=\frac{C_1t_1+C_2t_2}{C_1+C_2}`,T`t_f=\frac{180\cdot16+420\cdot66}{600}\,{}^\circ\mathrm C`],
 'Il calore ricevuto dal corpo freddo uguaglia quello perso dal corpo caldo. La temperatura comune è più vicina a quella del secondo corpo perché la sua capacità è maggiore. I due calori hanno modulo 6300 joule.|The cold body gains as much heat as the hot body loses. The common temperature is closer to that of the second body because its heat capacity is greater. Both heat magnitudes are 6300 joules.|El cuerpo frío gana tanto calor como pierde el caliente. La temperatura común está más cerca de la del segundo cuerpo porque su capacidad es mayor. Ambos calores tienen módulo de 6300 julios.')
 e(2,T`Due blocchi arrivano a $t_f$. Trova l’energia netta scambiata con l’esterno in joule, positiva se entra nella coppia.|Two blocks reach $t_f$. Find the net energy exchanged with the surroundings in joules, positive into the pair.|Dos bloques llegan a $t_f$. Halla la energía neta intercambiada con el exterior en julios, positiva si entra en el conjunto.`,
 'C_1:J/K t_1:C C_2:J/K t_2:C t_f:C','135 15 270 57 39;200 12 300 72 52;240 18 180 60 36;310 11 215 58 26;140 10 260 40 33;210 33 175 77 48','E:J',(a,t,b,u,v)=>a*(v-t)+b*(v-u))
 e(3,'In un recipiente isolato di capacità trascurabile unisci due porzioni dello stesso liquido. Quale massa della porzione calda serve per arrivare a $t_f$? Rispondi in grammi.|Mix two portions of the same liquid in an insulated vessel of negligible heat capacity. What mass of the hotter portion gives $t_f$? Answer in grams.|Mezcla dos porciones del mismo líquido en un recipiente aislado de capacidad despreciable. ¿Qué masa de la porción caliente permite llegar a $t_f$? Responde en gramos.',
 'm_1:g t_1:C t_2:C t_f:C','320 18 63 33;450 12 52 28;240 11 59 41;125 22 67 47;540 24 69 44;600 17 81 33;375 14 70 35','m_2:g',(m,t,u,v)=>m*(v-t)/(u-v),
 [T`m_1c(t_f-t_1)=m_2c(t_2-t_f)`,T`m_2=m_1\frac{t_f-t_1}{t_2-t_f}`,T`m_2=375\,\mathrm g\cdot\frac{21\,\mathrm K}{35\,\mathrm K}`],
 'Il calore specifico comune si cancella. La porzione calda cambia temperatura di più, quindi la sua massa è minore. Moltiplicando le due masse per i rispettivi salti ottieni lo stesso prodotto.|The common specific heat cancels. The hot portion changes temperature more, so it has less mass. Each mass times its corresponding temperature change in magnitude gives the same product.|El calor específico común se cancela. La porción caliente cambia más de temperatura y tiene menor masa. Cada masa por su salto de temperatura en valor absoluto da el mismo producto.')


 parteT('potenza','Potenza utile e perdite|Useful power and losses|Potencia útil y pérdidas',['potenza-utile','potenze-a-tratti','limite-riscaldamento'],cost)
 e(1,'Un riscaldatore ha potenza assorbita $P$ e rendimento $r$ costanti. Trova l’energia utile in kilojoule.|A heater has constant input power $P$ and efficiency $r$. Find the useful energy in kilojoules.|Un calentador tiene potencia absorbida $P$ y rendimiento $r$ constantes. Halla la energía útil en kilojulios.',
 'P:W r:% t:min','650 72 4;460 85 3;950 64 6;1250 75 5;830 80 7;740 90 8','Q:kJ',(p,r,t)=>p*r*60*t/1e5)
 e(2,'Il campione di capacità $C$ si scalda in un tempo $t$. Nota la potenza elettrica costante $P$, ricava il rendimento percentuale.|A sample of heat capacity $C$ warms in time $t$. Given constant electrical power $P$, find the percentage efficiency.|La muestra de capacidad $C$ se calienta en un tiempo $t$. Dada la potencia eléctrica constante $P$, halla el rendimiento porcentual.',
 T`C:J/K \Delta{T}:K t:s P:W`,'640 25 80 250;900 18 90 240;480 30 60 400;850 12 50 240;420 24 48 300;330 48 60 400;520 21 70 200','r:%',(c,d,t,p)=>100*c*d/(p*t),
 [T`Q=C\Delta T=520\cdot21\,\mathrm J=10920\,\mathrm J`,T`E=Pt=200\cdot70\,\mathrm J=14000\,\mathrm J`,T`r=\frac QE=\frac{10920}{14000}=0{,}78`],
 'Confronta l’energia utile con quella assorbita nello stesso tempo. Il valore è inferiore al cento per cento perché 3080 joule non vanno al campione.|Compare useful and input energy over the same time. The value is below one hundred percent because 3080 joules do not reach the sample.|Compara la energía útil con la absorbida en el mismo tiempo. El valor es menor del cien por cien porque 3080 julios no llegan a la muestra.')
 e(2,'Il campione riceve due potenze utili costanti in successione. Trova l’aumento complessivo di temperatura in kelvin.|A sample receives two successive constant useful powers. Find its total temperature increase in kelvin.|La muestra recibe sucesivamente dos potencias útiles constantes. Halla el aumento total de temperatura en kelvin.',
 'C:J/K P_1:W t_1:s P_2:W t_2:s','500 140 30 260 40;450 180 20 270 45;800 200 44 400 30;640 160 42 320 22;550 220 50 330 20;600 120 30 300 18',T`\Delta{T}:K`,(c,p,t,q,u)=>(p*t+q*u)/c,null,null,
 F('Due intervalli di potenza utile|Two intervals of useful power|Dos intervalos de potencia útil','0,1.5 3,1.5;3,3.8 7,3.8','1.5,1.95,P₁;5,4.2,P₂;1.5,0.46,t₁;5,0.46,t₂;-0.4,4.6,P;7.35,-0.38,t',{frecce:'0,0,7.35,0;0,0,0,4.6',tratteggi:'3,0 3,3.8;7,0 7,3.8'}))
 e(3,T`Un corpo riceve potenza costante $P$ e disperde $k(t-t_a)$ verso l’ambiente a temperatura $t_a$. Trova la temperatura limite in gradi Celsius.|A body receives constant power $P$ and loses $k(t-t_a)$ to surroundings at temperature $t_a$. Find the limiting temperature in degrees Celsius.|Un cuerpo recibe potencia constante $P$ y pierde $k(t-t_a)$ hacia el ambiente a temperatura $t_a$. Halla la temperatura límite en grados Celsius.`,
 'P:W k:W/K t_a:C','168 6 18;216 9 21;195 5 16;360 8 19;325 10 14;294 7 22;252 6 17',T`t_{\mathrm{lim}}:C`,(p,k,t)=>t+p/k,
 [T`P-k(t-t_a)=0`,T`t-t_a=\frac Pk=\frac{252\,\mathrm W}{6\,\mathrm{W/K}}=42\,\mathrm K`,T`t=(17+42)\,{}^\circ\mathrm C`],
 'Alla temperatura limite la potenza netta è nulla. Un grado sopra il limite si disperdono sei watt in più di quelli ricevuti e il corpo si raffredda.|At the limiting temperature the net power is zero. One degree higher the body loses six watts more than it receives, so it cools.|A la temperatura límite la potencia neta es nula. Un grado por encima se pierden seis vatios más de los que se reciben y el cuerpo se enfría.')

 const wall='Conduzione stazionaria attraverso una parete piana senza perdite laterali.|Steady conduction through a plane wall with no lateral losses.|Conducción estacionaria a través de una pared plana sin pérdidas laterales.'
 parteT('conduzione','Conduzione in una parete|Conduction through a wall|Conducción en una pared',['trasmissione','parete','resistenza-termica'],wall)
 e(1,'Dalla resistenza $R$ e dal salto termico trova la potenza trasmessa in watt.|Use resistance $R$ and the temperature drop to find transmitted power in watts.|Usa la resistencia $R$ y el salto térmico para hallar la potencia transmitida en vatios.',
 T`R:K/W \Delta{T}:K`,'0.4 14;0.25 21;0.8 18;1.2 27;1.5 33;0.6 15','P:W',(r,d)=>d/r)
 e(2,T`Calcola la resistenza termica di uno strato omogeneo di spessore $d$, area $A$ e conducibilità $\lambda$.|Find the thermal resistance of a uniform layer of thickness $d$, area $A$ and conductivity $\lambda$.|Calcula la resistencia térmica de una capa homogénea de espesor $d$, área $A$ y conductividad $\lambda$.`,
 T`d:mm A:m^2 \lambda:W/(m\,K)`,'60 3 0.04;80 4 0.05;45 5 0.036;72 8 0.045;50 2 0.04;56 7 0.032;90 6 0.05','R:K/W',(d,a,l)=>d/(1000*a*l),
 [T`d=0{,}09\,\mathrm m,\qquad P=\frac{\lambda A}{d}\Delta T`,T`R=\frac{\Delta T}{P}=\frac d{\lambda A}`,T`R=\frac{0{,}09\,\mathrm m}{0{,}05\,\mathrm{W/(m\,K)}\cdot6\,\mathrm{m^2}}`],
 'Passa ai metri prima del rapporto. Restano kelvin per watt. Per controllo, con una differenza di tre kelvin la parete trasmetterebbe dieci watt.|Convert to metres before dividing. The remaining units are kelvin per watt. As a check, three kelvin across this wall would give ten watts.|Convierte a metros antes de dividir. Quedan kelvin por vatio. Como comprobación, con una diferencia de tres kelvin la pared transmitiría diez vatios.')
 e(2,'Trova l’energia in kilojoule che attraversa la parete in un tempo $t$ con le temperature delle facce indicate.|Find the energy in kilojoules passing through in time $t$ at the given face temperatures.|Halla la energía en kilojulios que atraviesa la pared en un tiempo $t$ con las temperaturas indicadas en sus caras.',
 'R:K/W t_1:C t_2:C t:min','0.3 24 9 12;0.6 22 -2 14;0.4 32 6 20;0.5 31 16 15;0.25 20 -7 25;0.8 23 -5 16','Q:kJ',(r,a,b,t)=>(a-b)/r*t*0.06)
 e(3,T`Quale spessore minimo in millimetri deve avere il solo isolante di conducibilità $\lambda$ perché la potenza non superi $P_{\max}$?|What minimum thickness in millimetres must the insulation alone have at conductivity $\lambda$ to keep power at most $P_{\max}$?|¿Qué espesor mínimo en milímetros debe tener el aislante por sí solo con conductividad $\lambda$ para que la potencia no supere $P_{\max}$?`,
 T`A:m^2 \lambda:W/(m\,K) \Delta{T}:K P_{\max}:W`,'5 0.04 24 80;12 0.045 20 90;8 0.036 25 100;7 0.05 28 140;4 0.032 30 64;3 0.048 16 36;6 0.04 18 54',T`d_{\min}:mm`,(a,k,t,p)=>1000*a*k*t/p,
 [T`\frac{\lambda A\Delta T}{d}\le P_{\max}`,T`d\ge\frac{\lambda A\Delta T}{P_{\max}}`,T`d\ge\frac{0{,}04\cdot6\cdot18}{54}\,\mathrm m=0{,}08\,\mathrm m`],
 'L’area e il salto termico sono fissati. La potenza diminuisce aumentando lo spessore. Con ottanta millimetri si raggiunge esattamente il limite di 54 watt.|The area and temperature drop are fixed. Increasing thickness reduces power. Eighty millimetres gives exactly the 54-watt limit.|El área y el salto térmico son fijos. Al aumentar el espesor disminuye la potencia. Con ochenta milímetros se alcanza exactamente el límite de 54 vatios.')

 parteT('strati','Strati e percorsi in parallelo|Layers and parallel paths|Capas y caminos en paralelo',['resistenza-termica','vie-termiche-parallele','temperatura-interfaccia'],wall)
 const series=F('Due strati in serie|Two layers in series|Dos capas en serie','0,0 0,4 7,4 7,0 0,0;3,0 3,4','1.5,2,R₁;5,2,R₂;-0.5,2,t₁;7.5,2,t₂;3,4.5,tᵢ')
 e(1,'Due strati consecutivi hanno resistenze note. Trova la resistenza totale.|Two successive layers have known resistances. Find the total resistance.|Dos capas sucesivas tienen resistencias conocidas. Halla la resistencia total.',
 'R_1:K/W R_2:K/W','0.24 0.66;0.52 0.78;0.12 0.39;0.83 1.15;0.37 0.59;0.45 0.86','R:K/W',(a,b)=>a+b,null,null,series)
 e(2,'Lo strato 1 tocca la faccia calda e lo strato 2 quella fredda. Trova la temperatura di contatto fra gli strati in gradi Celsius.|Layer 1 touches the hot face and layer 2 the cold face. Find the interface temperature in degrees Celsius.|La capa 1 toca la cara caliente y la capa 2 la fría. Halla la temperatura de contacto entre capas en grados Celsius.',
 't_1:C t_2:C R_1:K/W R_2:K/W','28 4 0.3 0.9;21 -7 0.5 0.9;27 3 0.8 0.4;22 -5 0.75 0.6;35 7 1.2 0.8;32 6 0.45 0.85;23 -2 0.4 0.6','t_i:C',(a,b,r,s)=>a-(a-b)*r/(r+s),
 [T`P=\frac{t_1-t_2}{R_1+R_2}=\frac{25\,\mathrm K}{1\,\mathrm{K/W}}=25\,\mathrm W`,T`t_1-t_i=P R_1=10\,\mathrm K`,T`t_i=(23-10)\,{}^\circ\mathrm C`],
 'Gli strati sono attraversati dalla stessa potenza. Sottrai solo la caduta del primo strato. Nel secondo la caduta è di quindici kelvin e porta a meno due gradi Celsius.|Both layers transmit the same power. Subtract just the first layer’s temperature drop. The second drop is fifteen kelvin and takes you to minus two degrees Celsius.|Las dos capas transmiten la misma potencia. Resta solo la caída en la primera capa. La segunda caída es de quince kelvin y lleva a menos dos grados Celsius.',series)
 e(2,'Due porzioni affiancate sono soggette allo stesso salto termico. Calcola la resistenza equivalente.|Two side-by-side sections have the same temperature drop. Find the equivalent resistance.|Dos zonas contiguas tienen el mismo salto térmico. Calcula la resistencia equivalente.',
 'R_A:K/W R_B:K/W','0.8 1.2;0.6 1.4;0.9 1.1;0.25 0.75;0.36 1.44;0.45 1.35','R:K/W',(a,b)=>a*b/(a+b))
 e(3,'Le vie A e B sono in parallelo. Conosci la potenza totale, il salto termico e la resistenza A. Trova la resistenza B.|Paths A and B are in parallel. Given total power, temperature drop and resistance A, find resistance B.|Los caminos A y B están en paralelo. Conoces la potencia total, el salto térmico y la resistencia A. Halla la resistencia B.',
 T`P:W \Delta{T}:K R_A:K/W`,'72 18 0.5;84 24 0.4;96 16 0.25;100 30 0.5;130 20 0.4;70 21 0.6;90 18 0.3','R_B:K/W',(p,t,a)=>t/(p-t/a),
 [T`P_A=\frac{\Delta T}{R_A}=\frac{18\,\mathrm K}{0{,}3\,\mathrm{K/W}}=60\,\mathrm W`,T`P_B=P-P_A=(90-60)\,\mathrm W`,T`R_B=\frac{\Delta T}{P_B}=\frac{18\,\mathrm K}{30\,\mathrm W}`],
 'Le potenze dei due percorsi si sommano. La seconda porzione trasmette metà della potenza della prima con lo stesso salto termico, quindi la sua resistenza è doppia.|The powers through the two paths add. The second section transmits half as much power at the same temperature drop, so its resistance is twice as large.|Se suman las potencias de los dos caminos. La segunda zona transmite la mitad de potencia con el mismo salto térmico, así que su resistencia es doble.',
 F('Vie A e B fra le stesse temperature|Paths A and B between the same temperatures|Caminos A y B entre las mismas temperaturas','0,0 0,4 6,4 6,0 0,0;0,2 6,2','3,3.48,A;3,1.48,B;-0.5,2,t₁;6.5,2,t₂',{frecce:'1,2.7,5,2.7;1,0.7,5,0.7'}))
}
