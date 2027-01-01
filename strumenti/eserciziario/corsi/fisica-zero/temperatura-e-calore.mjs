import {fisica} from '../../fisica-scuola.mjs'
export default function(b) {
 const {parte,serie:g,F}=fisica(b),T=String.raw
 const C=n=>n+T`:{}^\circ{C}`,d=T`\Delta{T}:K`,z='T_f:K',i=C('t_i'),f=C('t_f'),c=T`c:J/(kg\cdot{K})`,m='m:kg',q='Q:J',cap='C:J/K'
 const con=(s,x)=>s.split('|').map((v,j)=>v+[' Usa ',' Use ',' Usa '][j]+'$'+x+'$.').join('|')
 const acqua=s=>con(s,T`c=4180\,\mathrm{J/(kg\cdot{K})}`)
 const scale=F('Due termometri nello stesso bagno|Two thermometers in the same bath|Dos termómetros en el mismo baño',
 '0,0 0,5;4,0 4,5;0,1 0.3,1;0,2 0.3,2;0,3 0.3,3;0,4 0.3,4;3.7,1 4,1;3.7,2 4,2;3.7,3 4,3;3.7,4 4,4;0,2.4 4,2.4',
 '0,5.55,°C;4,5.55,K;1,2.9,t;3,2.9,T')
 parte('scale','Due scale per la stessa temperatura|Two scales for one temperature|Dos escalas para una temperatura',['temperatura','scale-termometriche'])
 g(1,'Un termometro segna $t$ gradi Celsius. Quale valore indica quello in kelvin nello stesso bagno?|One thermometer reads $t$ degrees Celsius. What does the kelvin thermometer read in the same bath?|Un termómetro marca $t$ grados Celsius. ¿Qué indica el termómetro en kelvin en el mismo baño?',
 C('t'),'-18;4;23.5;36.8;75;98.2;-7.5','T:K',x=>x+273.15,
 [T`T/\mathrm K=t/{}^\circ\mathrm C+273{,}15`,T`T=(-7{,}5+273{,}15)\,\mathrm K`],
 'Lo zero Celsius è a 273,15 kelvin. Per un bagno sotto zero sottrai a questo valore il numero di gradi che mancano allo zero Celsius.|Zero Celsius is 273.15 kelvin. For a bath below zero Celsius subtract the number of degrees below zero from this value.|El cero Celsius equivale a 273,15 kelvin. Si el baño está bajo cero, resta a este valor los grados que faltan para llegar al cero Celsius.',scale)
 g(2,'Converti in gradi Celsius la temperatura assoluta registrata da una sonda.|Convert the absolute temperature recorded by a probe to degrees Celsius.|Convierte en grados Celsius la temperatura absoluta registrada por una sonda.',
 'T:K','250;266.15;271.65;294;313.15;342.75',C('t'),x=>x-273.15,null,null,scale)
 g(3,'Il primo bagno è a $T_A$ e il secondo a $t_B$. Trova la differenza con segno $T_B-T_A$ in kelvin.|The first bath is at $T_A$ and the second at $t_B$. Find the signed difference $T_B-T_A$ in kelvin.|El primer baño está a $T_A$ y el segundo a $t_B$. Halla la diferencia con signo $T_B-T_A$ en kelvin.',
 'T_A:K '+C('t_B'),'293.15 32;282.15 2;272.15 -4;300 27;261.65 -5;289.15 16;298.15 14',d,(x,y)=>y+273.15-x,
 [T`T_B=(14+273{,}15)\,\mathrm K=287{,}15\,\mathrm K`,T`\Delta{T}=(287{,}15-298{,}15)\,\mathrm K`],
 'Porta le due letture sulla stessa scala prima di sottrarre. Un valore negativo indica che il secondo bagno è più freddo.|Put both readings on the same scale before subtracting. A negative value means that the second bath is colder.|Expresa las dos lecturas en la misma escala antes de restar. Un valor negativo indica que el segundo baño está más frío.',scale)
 parte('variazioni','Letture iniziali e finali|Initial and final readings|Lecturas iniciales y finales',['variazione-temperatura'])
 g(1,'Trova la variazione di temperatura con il suo segno in kelvin.|Find the signed change in temperature in kelvin.|Calcula la variación de temperatura con su signo en kelvin.',
 i+' '+f,'15 29;41 12;-7 3;3 -5;-15 -6;7.2 9.5',d,(x,y)=>y-x)
 g(2,'Un sensore fornisce la lettura iniziale in gradi Celsius e la variazione in kelvin. Trova la lettura finale in gradi Celsius.|A sensor gives the initial reading in degrees Celsius and the change in kelvin. Find the final reading in degrees Celsius.|Un sensor da la lectura inicial en grados Celsius y la variación en kelvin. Halla la lectura final en grados Celsius.',
 i+' '+d,'19 -7;32 6.5;-4 12;5 -11.5;2.5 3.5;43 -24;8 -13',f,(x,y)=>x+y,
 [T`\Delta{T}=-13\,\mathrm K\ \Longleftrightarrow\ \Delta t=-13\,{}^\circ\mathrm C`,T`t_f=t_i+\Delta t=(8-13)\,{}^\circ\mathrm C`],
 'Un intervallo di un kelvin ha la stessa ampiezza di un grado Celsius. Qui il calo supera gli otto gradi iniziali e porta la lettura sotto zero.|An interval of one kelvin is as large as one degree Celsius. Here the drop exceeds the initial eight degrees and the reading falls below zero.|Un intervalo de un kelvin tiene la misma amplitud que un grado Celsius. La bajada supera los ocho grados iniciales y la lectura queda bajo cero.')
 g(3,'Dopo due variazioni successive la sonda segna $T_f$. Ricostruisci la temperatura iniziale in gradi Celsius.|After two successive changes the probe reads $T_f$. Recover the initial temperature in degrees Celsius.|Tras dos variaciones sucesivas la sonda marca $T_f$. Recupera la temperatura inicial en grados Celsius.',
 T`\Delta{T}_1:K \Delta{T}_2:K `+z,'6 -4 293.15;-10 4 269.15;5 12 309.15;-7 -8 258.15;2.5 -4 290.65;-9 11 275;12 -5 297.15',i,(x,y,t)=>t-273.15-y-x,
 [T`\Delta{T}=(12-5)\,\mathrm K=7\,\mathrm K`,T`T_i=(297{,}15-7)\,\mathrm K=290{,}15\,\mathrm K`,T`t_i=(290{,}15-273{,}15)\,{}^\circ\mathrm C`],
 'Somma algebricamente le variazioni. Per risalire al valore iniziale sottrai la variazione totale dalla lettura finale. Converti solo alla fine.|Add the changes with their signs. To work backwards subtract the total change from the final reading. Convert at the end.|Suma las variaciones con sus signos. Para volver al valor inicial resta la variación total a la lectura final. Convierte al final.')
 const scambio=F('Il segno del calore dipende dal verso dello scambio|The sign of heat depends on the direction of transfer|El signo del calor depende del sentido del intercambio',
 '2,0 6,0 6,3 2,3 2,0;-1.5,2 1.8,2;1.4,2.2 1.8,2 1.4,1.8;6.2,1 9.5,1;9.1,1.2 9.5,1 9.1,0.8',
 '0,2.65,Q > 0;7.9,1.65,Q < 0;4,1.5,m')
 parte('scambio','Calore assorbito e ceduto|Heat absorbed and released|Calor absorbido y cedido',['calore','calore-specifico','legge-calorimetria'])
 g(1,'Un campione assorbe calore senza cambiare stato. Calcola il calore assorbito.|A sample absorbs heat without changing phase. Calculate the heat absorbed.|Una muestra absorbe calor sin cambiar de estado. Calcula el calor absorbido.',
 m+' '+c+' '+d,'2 450 8;0.3 900 12;0.75 380 20;4 500 6;0.5 2100 5;1.2 800 15',q,(m,c,d)=>m*c*d,null,null,scambio)
 g(2,acqua('L’acqua liquida passa da $t_i$ a $t_f$. Calcola il calore scambiato dall’acqua, con il segno.|Liquid water goes from $t_i$ to $t_f$. Find the signed heat transfer to the water.|El agua líquida pasa de $t_i$ a $t_f$. Calcula el calor intercambiado por el agua con su signo.'),
 m+' '+i+' '+f,'0.5 42 17;2 20 24;0.25 56 32;1.5 18 26;0.4 75 55;0.2 10 35;0.3 65 45',q,(m,x,y)=>m*4180*(y-x),
 [T`\Delta T=(45-65)\,\mathrm K=-20\,\mathrm K`,T`Q=mc\Delta T`,T`Q=0{,}3\cdot4180\cdot(-20)\,\mathrm J`],
 'La temperatura finale è più bassa. Sottrai la lettura iniziale da quella finale e conserva il segno meno. L’acqua cede energia al resto del sistema.|The final temperature is lower. Subtract the initial reading from the final one and keep the negative sign. The water transfers energy to the rest of the system.|La temperatura final es menor. Resta la lectura inicial a la final y conserva el signo negativo. El agua cede energía al resto del sistema.',scambio)
 g(3,'Un blocco di massa $m$ scambia il calore $Q$ senza cambiare stato. Trova la temperatura finale in gradi Celsius.|A block of mass $m$ exchanges heat $Q$ without changing phase. Find the final temperature in degrees Celsius.|Un bloque de masa $m$ intercambia calor $Q$ sin cambiar de estado. Halla la temperatura final en grados Celsius.',
 'm:g '+q+' '+c+' '+i,'500 4500 900 24;200 -380 380 40;750 6750 450 16;100 -1200 800 52;400 3000 500 10;250 -1350 900 45;600 -5400 450 73',f,(m,q,c,i)=>i+1000*q/(m*c),
 [T`m=0{,}6\,\mathrm{kg}\qquad mc=270\,\mathrm{J/K}`,T`\Delta T=\frac{Q}{mc}=\frac{-5400}{270}\,\mathrm K=-20\,\mathrm K`,T`t_f=(73-20)\,{}^\circ\mathrm C`],
 'Converti i grammi in chilogrammi per usare il calore specifico indicato. Dividi il calore per il prodotto della massa e del calore specifico. Ottieni una variazione da sommare alla temperatura iniziale.|Convert grams to kilograms to use the stated specific heat. Divide the heat by the product of mass and specific heat. Add the resulting change to the initial temperature.|Convierte los gramos en kilogramos para usar el calor específico indicado. Divide el calor por el producto de masa y calor específico. Suma la variación obtenida a la temperatura inicial.',scambio)
 parte('capacita','Capacità termica del corpo|Heat capacity of a body|Capacidad térmica del cuerpo',['capacita-termica','calore-specifico'])
 g(1,'Trova la capacità termica dell’intero oggetto di massa $m$ e calore specifico $c$.|Find the heat capacity of the whole object of mass $m$ and specific heat $c$.|Halla la capacidad térmica de todo el objeto de masa $m$ y calor específico $c$.',
 m+' '+c,'1.6 900;0.25 460;0.04 390;0.12 820;2.5 2100;0.7 500;0.8 450',cap,(m,c)=>m*c,
 [T`C=\frac Q{\Delta T}=\frac{mc\Delta T}{\Delta T}=mc`,T`C=0{,}8\cdot450\,\mathrm{J/K}`],
 'Il calore specifico si riferisce a un chilogrammo. Moltiplicalo per la massa per sapere quanti joule servono a scaldare di un kelvin l’intero oggetto.|Specific heat refers to one kilogram. Multiply by mass to find how many joules raise the temperature of the whole object by one kelvin.|El calor específico se refiere a un kilogramo. Multiplica por la masa para saber cuántos julios hacen falta para calentar todo el objeto un kelvin.')
 g(2,'Una piastra assorbe il calore indicato. Ricava la capacità termica dalla variazione misurata.|A plate absorbs the stated heat. Use the measured change to find its heat capacity.|Una placa absorbe el calor indicado. Deduce la capacidad térmica a partir de la variación medida.',
 'Q:kJ '+d,'2.4 8;1.6 5;6.3 14;3.6 4;0.6 12;8.4 7',cap,(q,d)=>1000*q/d)
 g(3,'Il campione e il portacampioni di capacità $C_0$ si scaldano insieme senza perdite. Conosci il calore totale fornito, la variazione comune e la massa del campione. Trova il calore specifico del campione.|A sample and a holder of heat capacity $C_0$ warm up together without losses. Given the total heat supplied, common temperature change and sample mass, find the specific heat of the sample.|Una muestra y su soporte de capacidad $C_0$ se calientan juntos sin pérdidas. Conoces el calor total, la variación común y la masa de la muestra. Halla el calor específico de la muestra.',
 'C_0:J/K '+q+' '+d+' '+m,'25 2050 10 0.2;60 1800 6 0.6;90 3960 12 0.3;20 1240 8 0.3;40 3300 15 0.4;15 900 5 0.5;30 2100 7 0.3',c,(a,q,d,m)=>(q/d-a)/m,
 [T`C_\mathrm{tot}=\frac{2100}{7}=300\,\mathrm{J/K}`,T`C=C_\mathrm{tot}-C_0=(300-30)\,\mathrm{J/K}`,T`c=\frac{C}{m}=\frac{270}{0{,}3}\,\mathrm{J/(kg\cdot K)}`],
 'Il calore fornito scalda entrambi. Dividendo per la variazione trovi la somma delle capacità. Sottrai il contributo del supporto prima di dividere per la massa del campione.|The supplied heat warms both objects. Dividing by the temperature change gives the sum of their heat capacities. Subtract the holder’s contribution before dividing by sample mass.|El calor suministrado calienta ambos cuerpos. Al dividir por la variación obtienes la suma de las capacidades. Resta la contribución del soporte antes de dividir por la masa de la muestra.')
 const eq=C('t_e'),x=C('t_1'),y=C('t_2')
 const mix=F('Due porzioni di acqua in un recipiente isolato|Two portions of water in an insulated vessel|Dos porciones de agua en un recipiente aislado',
 '0,5 0,3 3,3 3,5;5,5 5,3 8,3 8,5;1.5,2.8 3.2,1.7;2.65,1.75 3.2,1.7 2.98,2.2;6.5,2.8 4.8,1.7;5.35,1.75 4.8,1.7 5.02,2.2;1,1.4 1,0 7,0 7,1.4',
 '1.5,4,m₁   t₁;6.5,4,m₂   t₂;4,0.7,tₑ')
 const mescola=t=>t.split('|').map((v,j)=>['Mescoli due porzioni di acqua senza dispersioni. Trascura il recipiente. ','Mix two portions of water without heat loss. Ignore the vessel. ','Mezclas dos porciones de agua sin pérdidas de calor. Desprecia el recipiente. '][j]+v).join('|')
 parte('mescolanze','Acqua a due temperature|Water at two temperatures|Agua a dos temperaturas',['equilibrio-termico','bilancio-termico'])
 g(1,mescola('Le masse sono uguali. Trova la temperatura di equilibrio.|The masses are equal. Find the equilibrium temperature.|Las masas son iguales. Halla la temperatura de equilibrio.'),
 x+' '+y,'18 54;12 85;32 20;7 38;62 44;28 63',eq,(x,y)=>(x+y)/2,null,null,mix)
 g(2,mescola('Calcola la temperatura finale comune.|Find the common final temperature.|Calcula la temperatura final común.'),
 'm_1:g '+x+' m_2:g '+y,'200 15 300 55;100 86 400 21;450 12 150 68;400 30 600 50;500 64 125 24;250 10 750 80;300 20 100 80',eq,(m,x,n,y)=>(m*x+n*y)/(m+n),
 [T`m_1c(t_e-t_1)=m_2c(t_2-t_e)`,T`t_e=\frac{m_1t_1+m_2t_2}{m_1+m_2}`,T`t_e=\frac{300\cdot20+100\cdot80}{400}\,{}^\circ\mathrm C`],
 'Il calore acquistato dall’acqua fredda uguaglia quello ceduto dalla calda. Il calore specifico si semplifica. La porzione fredda pesa tre volte quella calda, quindi la temperatura finale è più vicina a quella fredda.|The heat gained by the cold water equals the heat lost by the hot water. Specific heat cancels. The colder portion has three times the mass, so the final temperature is closer to its initial temperature.|El calor que gana el agua fría es igual al que pierde la caliente. El calor específico se simplifica. La porción fría tiene el triple de masa, por lo que la temperatura final está más cerca de la fría.',mix)
 g(3,mescola('Alla prima porzione aggiungi acqua calda a $t_2$. Quanti grammi devi aggiungere per raggiungere $t_e$?|Add hot water at $t_2$ to the first portion. How many grams must you add to reach $t_e$?|Añades agua caliente a $t_2$ a la primera porción. ¿Cuántos gramos debes añadir para llegar a $t_e$?'),
 'm_1:g '+x+' '+y+' '+eq,'300 15 75 35;200 10 70 50;450 20 80 40;600 12 72 27;250 24 54 34;120 15 60 45;400 16 76 36','m_2:g',(m,x,y,e)=>m*(e-x)/(y-e),
 [T`m_1(t_e-t_1)=m_2(t_2-t_e)`,T`400(36-16)=m_2(76-36)`,T`m_2=\frac{400\cdot20}{40}\,\mathrm g`],
 'La prima porzione guadagna venti gradi, la seconda ne perde quaranta. Ogni grammo caldo fornisce il calore necessario a due grammi freddi. Serve metà della massa iniziale.|The first portion warms by twenty degrees and the second cools by forty. Each gram of hot water supplies enough heat for two grams of cold water. You need half the original mass.|La primera porción gana veinte grados y la segunda pierde cuarenta. Cada gramo de agua caliente aporta el calor necesario para dos gramos de agua fría. Necesitas la mitad de la masa inicial.',mix)
 const cont=F('Contatto termico in un sistema isolato|Thermal contact in an isolated system|Contacto térmico en un sistema aislado',
 '0,0 8,0 8,3 0,3 0,0;4,0 4,3',
 '2,2,C₁;6,2,C₂;2,1,t₁;6,1,t₂')
 const isol=t=>t.split('|').map((v,j)=>['Due corpi formano un sistema isolato e restano nello stesso stato fisico. ','Two bodies form an isolated system with no phase change. ','Dos cuerpos forman un sistema aislado sin cambios de estado. '][j]+v).join('|')
 parte('contatto','Corpi di materiali diversi|Bodies of different materials|Cuerpos de distintos materiales',['equilibrio-termico','capacita-termica','bilancio-termico'])
 g(1,isol('Se il primo scambia il calore $Q_1$, quanto vale $Q_2$ con il suo segno?|If the first exchanges heat $Q_1$, what is the signed value of $Q_2$?|Si el primero intercambia el calor $Q_1$, ¿cuánto vale $Q_2$ con su signo?'),
 'Q_1:J','240;-1250;750;-80;3600;-420;1800','Q_2:J',q=>-q,
 [T`Q_1+Q_2=0`,T`Q_2=-Q_1=-(1800\,\mathrm J)`],
 'Osserva il sistema nel suo insieme. Ogni joule assorbito dal primo corpo viene ceduto dal secondo. Per questo i due calori hanno segni opposti.|Look at the whole system. Each joule absorbed by the first body is released by the second. The heat transfers therefore have opposite signs.|Observa el sistema completo. El segundo cuerpo cede cada julio que absorbe el primero. Por eso los dos calores tienen signos opuestos.',cont)
 const c1='C_1:J/K',c2='C_2:J/K'
 g(2,isol('Usa le capacità termiche per calcolare la temperatura di equilibrio.|Use the heat capacities to find the equilibrium temperature.|Usa las capacidades térmicas para calcular la temperatura de equilibrio.'),
 c1+' '+x+' '+c2+' '+y,'200 18 600 66;350 80 150 20;120 10 180 65;450 70 300 25;80 15 320 60;720 88 180 28',eq,(c,x,k,y)=>(c*x+k*y)/(c+k),null,null,cont)
 g(3,isol('Conosci la temperatura di equilibrio $t_e$. Ricava la capacità termica del secondo corpo.|You know the equilibrium temperature $t_e$. Find the heat capacity of the second body.|Conoces la temperatura de equilibrio $t_e$. Deduce la capacidad térmica del segundo cuerpo.'),
 c1+' '+x+' '+y+' '+eq,'150 10 50 40;720 25 85 45;250 16 76 52;480 30 90 40;350 15 65 45;420 20 68 32;240 18 78 38',c2,(c,x,y,e)=>c*(e-x)/(y-e),
 [T`Q_1=240(38-18)\,\mathrm J=4800\,\mathrm J`,T`Q_2=-4800\,\mathrm J\qquad \Delta T_2=-40\,\mathrm K`,T`C_2=\frac{Q_2}{\Delta T_2}=\frac{-4800}{-40}\,\mathrm{J/K}`],
 'Usa il primo corpo per misurare indirettamente il calore ceduto dal secondo. Il secondo si raffredda. Dividi due numeri negativi per ottenere una capacità positiva.|Use the first body to measure indirectly how much heat the second releases. The second body cools down. Dividing two negative numbers gives a positive heat capacity.|Usa el primer cuerpo para medir indirectamente el calor que cede el segundo. El segundo se enfría. Al dividir dos números negativos obtienes una capacidad positiva.',cont)
 const fus=s=>con(s,T`L_f=334\,\mathrm{kJ/kg}`)
 const pl=F('Durante il cambiamento di stato la temperatura resta costante a pressione fissa|During the phase change temperature stays constant at fixed pressure|Durante el cambio de estado la temperatura se mantiene constante a presión fija',
 '0,5 0,0 8,0;0,2.4 7,2.4;0,5 -0.2,4.6;0,5 0.2,4.6;7.55,0.2 8,0 7.55,-0.2',
 '-0.45,4.6,T;7.8,-0.6,Q;3.5,2.95,ΔT = 0')
 parte('latente','Scambi a temperatura costante|Heat transfer at constant temperature|Intercambios a temperatura constante',['cambiamenti-di-stato','calore-latente'])
 g(1,fus('Quanto calore in kilojoule assorbe il ghiaccio alla temperatura di fusione per fondere del tutto?|How much heat in kilojoules does ice at its melting point absorb to melt completely?|¿Cuánto calor en kilojulios absorbe el hielo a su temperatura de fusión para fundirse por completo?'),
 m,'0.02;0.15;0.24;0.5;1.2;2.5;0.35','Q:kJ',m=>334*m,
 [T`Q=mL_f`,T`Q=0{,}35\,\mathrm{kg}\cdot334\,\mathrm{kJ/kg}`],
 'Il ghiaccio parte già alla temperatura di fusione. Il calore cambia lo stato fisico. Moltiplica la massa per l’energia necessaria a fondere un chilogrammo.|The ice starts at its melting point. Heat changes its phase. Multiply the mass by the energy needed to melt one kilogram.|El hielo ya está a su temperatura de fusión. El calor cambia su estado físico. Multiplica la masa por la energía necesaria para fundir un kilogramo.',pl)
 g(2,fus('L’acqua alla temperatura di solidificazione congela del tutto. Trova il calore scambiato dall’acqua in joule, con il segno.|Water at its freezing point freezes completely. Find the signed heat transfer to the water in joules.|El agua a la temperatura de solidificación se congela por completo. Calcula el calor intercambiado por el agua en julios con su signo.'),
 'm:g','35;80;125;260;450;650',q,m=>-334*m,null,null,pl)
 g(3,con('Durante l’ebollizione dell’acqua il riscaldatore fornisce $E$ e una parte $E_d$ si disperde. Quanti grammi diventano vapore?|While water boils a heater supplies $E$ and a portion $E_d$ is lost. How many grams become vapour?|Durante la ebullición del agua el calentador aporta $E$ y se pierde una parte $E_d$. ¿Cuántos gramos se convierten en vapor?',T`L_v=2260\,\mathrm{kJ/kg}`),
 'E:kJ E_d:kJ','130 17;75 18.5;500 48;710 32;95 4.6;180 10.5;250 24','m:g',(e,d)=>1000*(e-d)/2260,
 [T`Q=(250-24)\,\mathrm{kJ}=226\,\mathrm{kJ}`,T`m=\frac{Q}{L_v}=\frac{226}{2260}\,\mathrm{kg}=0{,}1\,\mathrm{kg}`,T`1\,\mathrm{kg}=1000\,\mathrm g`],
 'Sottrai il calore disperso. L’energia che resta è un decimo di quella necessaria per vaporizzare un chilogrammo. Converti la massa in grammi.|Subtract the heat loss. The remaining energy is one tenth of the energy needed to vaporise one kilogram. Convert the mass to grams.|Resta el calor perdido. La energía restante es una décima parte de la necesaria para vaporizar un kilogramo. Convierte la masa en gramos.',pl)
 const fasi=F('Fusione seguita dal riscaldamento dell’acqua|Melting followed by heating of water|Fusión seguida del calentamiento del agua',
 '0,5 0,0 8,0;0,1.3 4,1.3 7,4.3;0,5 -0.2,4.6;0,5 0.2,4.6;7.55,0.2 8,0 7.55,-0.2;4,1.3 4,0',
 '-0.55,4.6,t;7.8,-0.55,Q;-0.85,1.3,0 °C;2,1.85,Q₁;5.9,1.12,Q₂')
 parte('fasi','Dal ghiaccio all’acqua calda|From ice to warm water|Del hielo al agua caliente',['processi-in-piu-fasi','legge-calorimetria','calore-latente'])
 g(1,'La fusione assorbe $Q_1$. Scaldare l’acqua richiede poi $Q_2$. Trova l’energia totale in kilojoule.|Melting absorbs $Q_1$. Warming the water then takes $Q_2$. Find the total energy in kilojoules.|La fusión absorbe $Q_1$. Calentar después el agua requiere $Q_2$. Halla la energía total en kilojulios.',
 'Q_1:kJ Q_2:J','33.4 8360;66.8 25080;16.7 2090;167 31350;100.2 25080;50.1 9405','Q:kJ',(a,b)=>a+b/1000,null,null,fasi)
 const processo=s=>con(s,T`L_f=334\,\mathrm{kJ/kg},\ c=4{,}18\,\mathrm{kJ/(kg\cdot K)}`)
 g(2,processo('Fondi del ghiaccio a zero gradi Celsius e porti l’acqua a $t_f$. Trova il calore totale assorbito in kilojoule.|Melt ice at zero degrees Celsius and warm the water to $t_f$. Find the total heat absorbed in kilojoules.|Fundes hielo a cero grados Celsius y calientas el agua hasta $t_f$. Halla el calor total absorbido en kilojulios.'),
 m+' '+f,'0.25 24;0.15 40;0.3 35;0.6 50;1.2 18;0.08 60;0.2 25','Q:kJ',(m,t)=>m*(334+4.18*t),
 [T`Q_1=0{,}2\cdot334\,\mathrm{kJ}=66{,}8\,\mathrm{kJ}`,T`Q_2=0{,}2\cdot4{,}18\cdot25\,\mathrm{kJ}=20{,}9\,\mathrm{kJ}`,T`Q=Q_1+Q_2`],
 'Il tratto orizzontale rappresenta la fusione. Solo dopo l’ultimo cristallo la temperatura comincia a salire. La massa è la stessa nei due calcoli.|The horizontal segment represents melting. The temperature starts rising only after the last crystal melts. Use the same mass for both calculations.|El tramo horizontal representa la fusión. La temperatura empieza a subir cuando se funde el último cristal. Usa la misma masa en ambos cálculos.',fasi)
 g(3,processo('Il ghiaccio a zero gradi Celsius assorbe $Q$, fonde del tutto e resta acqua liquida. Calcola la temperatura finale.|Ice at zero degrees Celsius absorbs $Q$ and melts completely. All the water remains liquid. Find the final temperature.|El hielo a cero grados Celsius absorbe $Q$ y se funde por completo. Toda el agua queda líquida. Calcula la temperatura final.'),
 m+' Q:kJ','0.1 41.76;0.5 229.7;0.2 108.6;1 375.8;0.4 250.64;0.25 99.175;0.3 125.28',f,(m,q)=>(q/m-334)/4.18,
 [T`Q_1=0{,}3\cdot334\,\mathrm{kJ}=100{,}2\,\mathrm{kJ}`,T`Q_2=(125{,}28-100{,}2)\,\mathrm{kJ}=25{,}08\,\mathrm{kJ}`,T`\Delta T=\frac{25{,}08}{0{,}3\cdot4{,}18}\,\mathrm K=20\,\mathrm K`],
 'Riserva prima il calore necessario alla fusione. Solo il resto scalda l’acqua. Poiché il riscaldamento parte da zero gradi Celsius, la variazione in kelvin coincide numericamente con la lettura finale in gradi Celsius.|First set aside the heat required for melting. Only the rest warms the water. As heating starts at zero degrees Celsius, the change in kelvin has the same numerical value as the final Celsius reading.|Separa primero el calor necesario para la fusión. Solo el resto calienta el agua. Como el calentamiento empieza a cero grados Celsius, la variación en kelvin coincide numéricamente con la lectura final en grados Celsius.',fasi)
}
