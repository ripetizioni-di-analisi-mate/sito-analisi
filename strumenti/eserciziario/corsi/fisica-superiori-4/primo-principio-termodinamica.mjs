import {fisica} from '../../fisica-scuola.mjs'

export default function(b){
 const {parte,s:serie,F,polilinea,num,misure,righe}=fisica(b),T=String.raw
 const fig=(titoli,extra)=>F(titoli,'','',extra)
 const contesto=a=>t=>a.split('|').map((x,i)=>x+' '+t.split('|')[i]).join('|')
 // Nei gruppi con guida l’ultimo caso è riservato all’esempio, con sostituzione numerica.
 function s(l,figura,testo,campi,casi,uscita,calcolo,formula,legge,nota){
  const rig=casi.split(';').map(r=>r.split(' ').map(Number)),v=rig.at(-1)
  const [q,u]=uscita.split(':'),nomi=campi.split(' ').map(c=>c.split(':')[0])
  const scrivi=(f,...a)=>misure(f,...a).replaceAll(T`\mathrm{degC}`,T`{}^\circ\mathrm C`)
  const lett=q+'='+formula.replace(/@(\d)/g,(_,n)=>nomi[n-1])
  const numeri=formula.replace(/@(\d)/g,(_,n)=>v[n-1]<0?'('+num(v[n-1])+')':num(v[n-1]))
  const sost=q+'='+T`\left(${numeri}\right)`+(u?T`\,\mathrm{${u}}`:'')
  serie(l,testo,rig,(...x)=>{
   const y=calcolo(...x),r=scrivi(uscita,y)
   return [scrivi(campi,...x),nota&&v.every((z,i)=>z===x[i])?r:righe(lett,r)]
  },nota?[...[legge].flat(),lett,sost]:null,nota,figura)
 }

 parte('scambi','Bilanci con segno|Signed energy balances|Balances con signo',['sistema','primo-principio','controlli'])
 const bil=contesto(T`Per un sistema chiuso fermo usa $Q>0$ entrante e $W>0$ uscente. Trascurare variazioni di energia potenziale.|For a stationary closed system take $Q>0$ inwards and $W>0$ outwards. Ignore changes in potential energy.|En un sistema cerrado en reposo toma $Q>0$ entrante y $W>0$ saliente. Desprecia los cambios de energía potencial.`)
 const energia=(titolo,frecce,etichette)=>fig(titolo,{poligoni:'0,0 3,0 3,2 0,2',frecce,etichette})
 const comp=energia('Lavoro ricevuto e calore ceduto|Work received and heat released|Trabajo recibido y calor cedido','-2,1,0,1;3,1,5,1','-1,1.4,L;4,1.4,H;1.5,0.9,ΔU')
 const doppio=energia('Due scambi di calore e lavoro uscente|Two heat transfers and outgoing work|Dos intercambios de calor y trabajo saliente','-2,1,0,1;3,1.5,5,1.5;3,0.5,5,0.5','-1,1.4,A;4,1.9,B;4,0.9,W;1.5,0.9,ΔU')
 s(1,null,bil(T`Trova la variazione di energia interna dai valori algebrici di $Q,W$.|Find the change in internal energy from signed values of $Q,W$.|Calcula el cambio de energía interna con los valores algebraicos de $Q,W$.`),
 'Q:J W:J','280 105;-176 55;0 -254;312 -95;-415 -180;150 230',T`\Delta{U}:J`,(q,w)=>q-w,T`@1-@2`)
 s(2,comp,bil(T`Un compressore fornisce lavoro di modulo $L$ e il sistema cede calore di modulo $H$. Dato $U_i$ ricava $U_f$.|A compressor supplies work of magnitude $L$ and the system releases heat of magnitude $H$. Given $U_i$, find $U_f$.|Un compresor aporta trabajo de módulo $L$ y el sistema cede calor de módulo $H$. Dada $U_i$ halla $U_f$.`),
 'L:J H:J U_i:J','850 290 1500;640 820 2800;370 140 920;500 500 1350;420 690 1640;920 370 3120;715 460 1830','U_f:J',(l,h,u)=>u+l-h,T`@3+@1-@2`,
 [T`W=-L,\qquad Q=-H`,T`U_f-U_i=-H-(-L)=255\,\mathrm J`],
 T`Il compressore dà energia al sistema e il calore esce. Resta un guadagno di $255\,\mathrm J$. La differenza fra $2085$ e $1830\,\mathrm J$ lo conferma.|The compressor supplies energy while heat leaves. The gain is $255\,\mathrm J$. The difference between $2085$ and $1830\,\mathrm J$ confirms it.|El compresor aporta energía y el calor sale. La ganancia es de $255\,\mathrm J$. Lo confirma la diferencia entre $2085$ y $1830\,\mathrm J$.`)
 s(2,null,bil(T`Un processo porta l’energia interna da $U_i$ a $U_f$. Conoscendo $W$, determina il calore netto.|A process changes internal energy from $U_i$ to $U_f$. Given $W$, find net heat.|Un proceso cambia la energía interna de $U_i$ a $U_f$. Conocido $W$, calcula el calor neto.`),
 'U_i:J U_f:J W:J','840 1130 165;1770 1400 -95;1820 1930 -180;640 590 120;970 1100 -130;2070 1710 240','Q:J',(u,v,w)=>v-u+w,T`@2-@1+@3`)
 s(3,doppio,bil(T`Il sistema assorbe calore di modulo $A$, ne cede $B$ e compie lavoro a potenza costante $P$ per un tempo $t$. Nota $\Delta U$, ricava $B$.|The system absorbs heat of magnitude $A$, rejects $B$ and delivers work at constant power $P$ for time $t$. Given $\Delta U$, find $B$.|El sistema absorbe calor de módulo $A$, cede $B$ y realiza trabajo a potencia constante $P$ durante $t$. Conocida $\Delta U$, halla $B$.`),
 T`A:J P:W t:s \Delta{U}:J`,'620 85 5 65;1270 170 6 -180;1040 140 5.5 120;980 120 4 -90;1310 80 13 0;2160 500 3.2 240;1550 240 4.5 -70','B:J',(a,p,t,d)=>a-p*t-d,T`@1-@2\cdot @3-@4`,
 [T`W=Pt=1080\,\mathrm J`,T`\Delta U=(A-B)-W`],
 T`Il sistema contribuisce anche con parte della propria energia. Le uscite sono $1080+540=1620$ joule, cioè $70\,\mathrm J$ in più del calore entrante.|The system also uses some of its own energy. Outputs total $1080+540=1620$ joules, or $70\,\mathrm J$ more than the heat input.|El sistema también aporta parte de su energía. Las salidas suman $1080+540=1620$ julios, es decir, $70\,\mathrm J$ más que el calor entrante.`)

 parte('aree','Lavoro come area orientata|Work as signed area|Trabajo como área con signo',['lavoro-volume','controlli'])
 const pv=(t,linee,etichette,extra={})=>fig(t,{linee,etichette,frecce:'0,0,6.6,0,V;0,0,0,4.7,p',...extra})
 const trap=pv('Espansione lungo un segmento|Expansion along a straight segment|Expansión en un segmento','1,3.8 5.5,1.4','0.9,4.2,A;5.9,1.5,B',{poligoni:'1,0 1,3.8 5.5,1.4 5.5,0'})
 const pistone=fig('Pistone compresso da una pressione esterna costante|Piston compressed by constant external pressure|Pistón comprimido por una presión externa constante',{linee:'6,0 0,0 0,3 6,3',poligoni:'4.5,0 4.8,0 4.8,3 4.5,3',frecce:'6.5,1.5,4.8,1.5',tratteggi:'2,0 2,3',etichette:'5.6,2,p_e;2,-0.5,V_f;4.7,-0.5,V_i'})
 const volume=contesto(T`Considera solo lavoro di volume, positivo in espansione. Vale $1\,\mathrm{kPa\,L}=1\,\mathrm J$.|Consider only volume work, positive in expansion. Use $1\,\mathrm{kPa\,L}=1\,\mathrm J$.|Considera solo trabajo de volumen, positivo en expansión. Usa $1\,\mathrm{kPa\,L}=1\,\mathrm J$.`)
 s(1,pistone,volume(T`Trova il lavoro del gas compresso da $V_i$ a $V_f$ a pressione esterna costante $p_e$.|Find work done by gas compressed from $V_i$ to $V_f$ at constant external pressure $p_e$.|Halla el trabajo del gas comprimido de $V_i$ a $V_f$ a presión externa constante $p_e$.`),
 'V_i:L V_f:L p_e:kPa','7.5 3.5 180;6 2.4 135;10 7.8 240;8.5 5.5 165;12 9 92;3.5 2 250','W:J',(v,w,p)=>p*(w-v),T`@3(@2-@1)`)
 s(2,trap,volume(T`Una trasformazione quasi statica segue il segmento AB nel piano $p,V$ da A a B. Calcola il lavoro del gas.|A quasistatic process follows segment AB in the $p,V$ plane from A to B. Find work done by the gas.|Una transformación cuasiestática sigue el segmento AB en el plano $p,V$ de A a B. Calcula el trabajo del gas.`),
 'p_A:kPa V_A:L p_B:kPa V_B:L','240 1.5 180 4.5;315 2 215 5;175 3 125 6.4;220 2.6 110 7;190 2.5 100 8;350 4 175 6;260 1.8 140 5.3','W:J',(p,v,q,w)=>(p+q)*(w-v)/2,T`\dfrac{@1+@3}{2}(@4-@2)`,
 [T`\bar p=\dfrac{p_A+p_B}{2}=200\,\mathrm{kPa}`,T`\Delta V=3{,}5\,\mathrm L,\quad W=\bar p\Delta V`],
 T`La pressione è lineare nel volume, quindi usa l’area del trapezio. Il lavoro è positivo e compreso fra le aree dei rettangoli estremi, $490$ e $910\,\mathrm J$.|Pressure is linear in volume, so use the trapezoid area. Work is positive and lies between the two bounding rectangle areas of $490$ and $910\,\mathrm J$.|La presión varía linealmente con el volumen, así que usa el área del trapecio. El trabajo es positivo y está entre las áreas de los rectángulos extremos, $490$ y $910\,\mathrm J$.`)
 s(2,trap,volume(T`Lungo un segmento quasi statico AB sono noti $p_A$, l’aumento di volume $d$ e il lavoro $W$. Trova $p_B$.|On quasistatic segment AB, $p_A$, the volume increase $d$ and work $W$ are known. Find $p_B$.|En un segmento cuasiestático AB se conocen $p_A$, el aumento de volumen $d$ y el trabajo $W$. Halla $p_B$.`),
 'p_A:kPa d:L W:J','200 4 640;280 3 600;160 5 675;190 2.5 400;225 2 355;250 6 1200','p_B:kPa',(p,d,w)=>2*w/d-p,T`\dfrac{2\cdot @3}{@2}-@1`)
 s(3,pistone,volume(T`In una compressione da $V_i$ a $V_f$ il gas cede calore di modulo $H$ e l’energia interna cambia di $\Delta U$. Ricava la pressione esterna costante.|During compression from $V_i$ to $V_f$ the gas releases heat of magnitude $H$ and internal energy changes by $\Delta U$. Find the constant external pressure.|En una compresión de $V_i$ a $V_f$ el gas cede calor de módulo $H$ y la energía interna cambia en $\Delta U$. Halla la presión externa constante.`),
 T`V_i:L V_f:L H:J \Delta{U}:J`,'8 5 250 260;7.5 4 490 210;10 6 540 -60;6 4.5 175 125;12 7 980 120;9.2 6.8 240 84;8.5 5.5 325 215','p_e:kPa',(i,f,h,d)=>(h+d)/(i-f),T`\dfrac{@3+@4}{@1-@2}`,
 [T`\Delta U=-H-W,\qquad W=-540\,\mathrm J`,T`W=p_e(V_f-V_i),\quad V_f-V_i=-3\,\mathrm L`],
 T`Il gas riceve lavoro. Il rapporto fra due quantità negative dà una pressione positiva. Il bilancio di controllo è $-325-(-540)=215$ in joule.|Work is done on the gas. Two negative quantities give a positive pressure on division. The check is $-325-(-540)=215$ in joules.|El gas recibe trabajo. Dividir dos cantidades negativas da una presión positiva. El balance de control es $-325-(-540)=215$ en julios.`)

 parte('calori','Calori molari e relazione di Mayer|Molar heat capacities and Mayer’s relation|Calores molares y relación de Mayer',['calori-molari','relazione-mayer','isocora-isobara'])
 const vfix=pv('Volume costante|Constant volume|Volumen constante','3,1 3,3.8','2.6,1,A;2.6,3.8,B')
 const pfix=pv('Pressione costante|Constant pressure|Presión constante','1,2.4 5.5,2.4','1,2.9,A;5.5,2.9,B')
 const moli=contesto(T`Per un gas ideale chiuso usa calori molari costanti e solo lavoro di volume. Prendi $R=8{,}314\,\mathrm{J/(mol\,K)}$.|For a closed ideal gas use constant molar heat capacities and only volume work. Take $R=8{,}314\,\mathrm{J/(mol\,K)}$.|En un gas ideal cerrado usa calores molares constantes y solo trabajo de volumen. Toma $R=8{,}314\,\mathrm{J/(mol\,K)}$.`)
 s(1,null,moli(T`Noto $C_p$, trova $C_V$.|Given $C_p$, find $C_V$.|Conocido $C_p$, halla $C_V$.`),
 T`C_p:J/(mol\,K)`,'20.785;29.099;31.2;34.8;37.1;40.6',T`C_V:J/(mol\,K)`,c=>c-8.314,T`@1-8{,}314`)
 s(2,vfix,moli(T`A volume fisso riscaldi $n$ moli di $\Delta T$. Noto $C_p$, calcola il calore assorbito.|At fixed volume heat $n$ moles through $\Delta T$. Given $C_p$, calculate heat absorbed.|A volumen fijo calientas $n$ moles en $\Delta T$. Conocido $C_p$, calcula el calor absorbido.`),
 T`n:mol \Delta{T}:K C_p:J/(mol\,K)`,'2 20 29.099;1.5 32 20.785;3 18 31.2;0.8 35 33.4;2.4 15 37.5;1.8 25 30.2;2 25 29.099','Q:J',(n,t,c)=>n*t*(c-8.314),T`@1\cdot @2(@3-8{,}314)`,
 [T`W=0,\quad Q=\Delta U=n C_V\Delta T`,T`C_V=C_p-R=20{,}785\,\mathrm{J/(mol\,K)}`],
 T`Il volume non cambia, quindi tutta l’energia entrante aumenta l’energia interna. A pressione costante servirebbero altri $415{,}7\,\mathrm J$ per il lavoro di espansione.|The volume stays fixed so all input energy increases internal energy. At constant pressure another $415{,}7\,\mathrm J$ would be needed for expansion work.|El volumen no cambia y toda la energía entrante aumenta la energía interna. A presión constante harían falta otros $415{,}7\,\mathrm J$ para el trabajo de expansión.`)
 s(2,pfix,moli(T`In un’espansione isobara quasi statica di $n$ moli, nota $\Delta T$, trova il lavoro compiuto dal gas.|In a quasistatic isobaric expansion of $n$ moles, given $\Delta T$, find work by the gas.|En una expansión isobárica cuasiestática de $n$ moles, conocida $\Delta T$, calcula el trabajo del gas.`),
 T`n:mol \Delta{T}:K`,'2.5 24;1.5 36;1.2 45;0.7 80;2.2 25;3.5 18','W:J',(n,t)=>n*8.314*t,T`@1\cdot8{,}314\cdot @2`)
 s(3,pfix,moli(T`Una prova isobara quasi statica fornisce calore $Q$ al gas che compie lavoro $W$. Dalle due misure ricava $C_V$.|A quasistatic isobaric test supplies heat $Q$ to gas that does work $W$. Use both measurements to find $C_V$.|Una prueba isobárica cuasiestática aporta calor $Q$ al gas que realiza trabajo $W$. A partir de ambas medidas halla $C_V$.`),
 'Q:J W:J','525 150;800 200;720 288;990 220;608 160;825 250;910 260',T`C_V:J/(mol\,K)`,(q,w)=>8.314*(q-w)/w,T`8{,}314\cdot\dfrac{@1-@2}{@2}`,
 [T`\Delta U=Q-W=650\,\mathrm J`,T`\dfrac{\Delta U}{W}=\dfrac{nC_V\Delta T}{nR\Delta T}=\dfrac{C_V}{R}`],
 T`Il rapporto elimina sia le moli sia il salto termico. Si trova $C_V=2{,}5R$, quindi $C_p=3{,}5R$. Il controllo $3{,}5\cdot260=910$ restituisce il calore in joule.|The ratio cancels both mole count and temperature change. This gives $C_V=2{,}5R$, hence $C_p=3{,}5R$. The check $3{,}5\cdot260=910$ recovers heat in joules.|La razón elimina tanto los moles como el cambio térmico. Resulta $C_V=2{,}5R$, de modo que $C_p=3{,}5R$. La comprobación $3{,}5\cdot260=910$ recupera el calor en julios.`)

 parte('cammini','Stessi stati, cammini diversi|Same states, different paths|Mismos estados, caminos distintos',['cammini','lavoro-volume','isocora-isobara'])
 const due=pv('Due percorsi da A a C|Two paths from A to C|Dos caminos de A a C','1,1 1,3.6 5.5,3.6 5.5,1 1,1','0.65,0.65,A;0.65,3.85,B;5.85,3.85,C;5.85,0.65,D')
 const vie=contesto(T`Un gas ideale monoatomico chiuso va da A a C quasi staticamente, con solo lavoro di volume. Il cammino ABC aumenta prima la pressione a volume fisso e poi il volume a pressione fissa. ADC inverte l’ordine.|A closed monatomic ideal gas goes quasistatically from A to C with only volume work. Path ABC first raises pressure at fixed volume and then volume at fixed pressure. ADC reverses this order.|Un gas ideal monoatómico cerrado va de A a C de forma cuasiestática con solo trabajo de volumen. ABC aumenta primero la presión a volumen fijo y luego el volumen a presión fija. ADC invierte el orden.`)
 const stati='p_A:kPa V_A:L p_C:kPa V_C:L'
 s(1,due,vie('Trova il lavoro lungo ADC.|Find work along ADC.|Halla el trabajo por ADC.'),
 stati,'95 2 185 5;120 3.5 200 7;130 4 175 6;155 2 225 4.5;110 1.8 240 3.6;90 3 195 8','W_{ADC}:J',(p,v,q,w)=>p*(w-v),T`@1(@4-@2)`)
 s(2,due,vie('Calcola la variazione di energia interna fra A e C.|Find the change in internal energy between A and C.|Halla la variación de energía interna entre A y C.'),
 stati,'100 2.5 140 5;160 3 210 6;125 4 190 6.5;115 1.8 225 4;130 3 155 5;105 2 220 4.5;120 2.5 180 5',T`\Delta{U}:J`,(p,v,q,w)=>1.5*(q*w-p*v),T`\dfrac32(@3\cdot @4-@1\cdot @2)`,
 [T`U=\dfrac32nRT=\dfrac32pV`,T`p_AV_A=300\,\mathrm J,\qquad p_CV_C=900\,\mathrm J`],
 T`L’energia interna dipende dallo stato. I valori iniziale e finale sono $450$ e $1350\,\mathrm J$. La differenza è la stessa lungo entrambe le vie.|Internal energy depends on the state. Initial and final values are $450$ and $1350\,\mathrm J$. Their difference is the same on both paths.|La energía interna depende del estado. Los valores inicial y final son $450$ y $1350\,\mathrm J$. La diferencia es igual en ambos caminos.`)
 s(2,due,vie(T`Ricava $Q_{ABC}-Q_{ADC}$ dall’area fra i due cammini.|Find $Q_{ABC}-Q_{ADC}$ from the area between paths.|Halla $Q_{ABC}-Q_{ADC}$ mediante el área entre los caminos.`),
 stati,'85 4 135 7;140 2 250 4;145 2.5 270 5;105 3 195 7;125 2 225 4;135 4 230 8','D_Q:J',(p,v,q,w)=>(q-p)*(w-v),T`(@3-@1)(@4-@2)`)
 s(3,due,vie('Calcola il calore netto assorbito seguendo ABC.|Find the net heat absorbed along ABC.|Calcula el calor neto absorbido por ABC.'),
 stati,'90 2 130 4;115 4 225 8;150 2.5 210 6;140 2 175 5;100 3.2 165 6;135 1.5 180 5.5;110 3 170 6','Q_{ABC}:J',(p,v,q,w)=>1.5*(q*w-p*v)+q*(w-v),T`\dfrac32(@3\cdot @4-@1\cdot @2)+@3(@4-@2)`,
 [T`\Delta U=\dfrac32(1020-330)\,\mathrm J=1035\,\mathrm J`,T`W_{AB}=0,\quad W_{BC}=510\,\mathrm J,\quad Q=\Delta U+W`],
 T`Solo BC produce lavoro. Lungo ADC il calore sarebbe $1365\,\mathrm J$. Lo scarto di $180\,\mathrm J$ coincide con il prodotto $60\,\mathrm{kPa}\cdot3\,\mathrm L$.|Only BC produces work. Along ADC the heat would be $1365\,\mathrm J$. The difference of $180\,\mathrm J$ matches the product $60\,\mathrm{kPa}\cdot3\,\mathrm L$.|Solo BC produce trabajo. Por ADC el calor sería $1365\,\mathrm J$. La diferencia de $180\,\mathrm J$ coincide con el producto $60\,\mathrm{kPa}\cdot3\,\mathrm L$.`)

 parte('vincoli','Isoterme, adiabatiche ed espansioni libere|Isothermal, adiabatic and free expansions|Expansiones isotérmicas, adiabáticas y libres',['isoterma','adiabatica','controlli'])
 const iso=pv('Isoterma reversibile|Reversible isotherm|Isoterma reversible',polilinea(v=>[v,4/v],1,5.5),'1.4,4,A;5.7,1.1,B')
 const adi=pv('Espansione adiabatica reversibile|Reversible adiabatic expansion|Expansión adiabática reversible',polilinea(v=>[v,4*(1.6/v)**(5/3)],1.6,5.2),'1.2,4,A;5.6,0.9,B')
 const vuoto=fig('Espansione nel vuoto in un recipiente rigido|Free expansion into vacuum in a rigid vessel|Expansión al vacío en un recipiente rígido',{linee:'0,0 6,0 6,2.5 0,2.5 0,0',tratteggi:'2,0 2,2.5',punti:'0.3,1;1.4,1.8;1,0.5;0.5,2;1.5,1',etichette:'4,1.15,p=0'})
 const term=contesto(T`Un gas ideale chiuso compie un’espansione isoterma reversibile da A a B. Poni $z=\ln(V_B/V_A)$ e considera solo lavoro di volume.|A closed ideal gas undergoes reversible isothermal expansion from A to B. Set $z=\ln(V_B/V_A)$ and consider only volume work.|Un gas ideal cerrado realiza una expansión isotérmica reversible de A a B. Toma $z=\ln(V_B/V_A)$ y considera solo trabajo de volumen.`)
 s(1,iso,term(T`Noto $K=p_AV_A$, calcola il lavoro del gas.|Given $K=p_AV_A$, find work by the gas.|Conocido $K=p_AV_A$, calcula el trabajo del gas.`),
 'K:J z','580 0.7;425 1.2;720 0.35;990 0.42;680 0.75;450 1.1','W:J',(k,z)=>k*z,T`@1\cdot @2`)
 s(2,iso,term(T`Dal calore assorbito $Q$ e dal volume iniziale $V_A$ risali alla pressione iniziale.|Use heat absorbed $Q$ and initial volume $V_A$ to find initial pressure.|A partir del calor absorbido $Q$ y del volumen inicial $V_A$ halla la presión inicial.`),
 'Q:J V_A:L z','324 3 0.8;360 4 0.6;315 2 0.75;504 3.5 1.2;286 2.5 0.88;399 3 0.7;468 4 0.65','p_A:kPa',(q,v,z)=>q/v/z,T`\dfrac{@1}{@2\cdot @3}`,
 [T`\Delta U=0,\qquad Q=W=p_A V_A z`,T`p_A V_A=\dfrac{Q}{z}=720\,\mathrm J`],
 T`L’energia interna del gas ideale rimane costante. Un joule per litro equivale a un kilopascal. Verifica $180\cdot4\cdot0{,}65=468$ in joule.|Ideal gas internal energy stays constant. One joule per litre equals one kilopascal. Check $180\cdot4\cdot0{,}65=468$ in joules.|La energía interna del gas ideal permanece constante. Un julio por litro equivale a un kilopascal. Comprueba $180\cdot4\cdot0{,}65=468$ en julios.`)
 s(2,vuoto,T`Un gas ideale si espande nel vuoto in un recipiente rigido isolato. Confronta il lavoro con quello della via isoterma reversibile fra gli stessi stati. Dati $p_i,V_i$ e $z=\ln(V_f/V_i)$, calcola $W_{\mathrm{rev}}-W_{\mathrm{lib}}$.|An ideal gas expands into vacuum in a rigid insulated vessel. Compare with a reversible isotherm between the same states. Given $p_i,V_i$ and $z=\ln(V_f/V_i)$, find $W_{\mathrm{rev}}-W_{\mathrm{lib}}$.|Un gas ideal se expande al vacío en un recipiente rígido aislado. Compara con una isoterma reversible entre los mismos estados. Dados $p_i,V_i$ y $z=\ln(V_f/V_i)$, halla $W_{\mathrm{rev}}-W_{\mathrm{lib}}$.`,
 'p_i:kPa V_i:L z','180 3.5 0.45;120 2.5 0.9;210 2 0.68;320 1.5 0.75;275 2.4 1.2;185 4 0.32','D_W:J',(p,v,z)=>p*v*z,T`@1\cdot @2\cdot @3-0`)
 s(3,adi,T`Un gas ideale monoatomico con $\gamma=\dfrac{5}{3}$ si espande adiabaticamente e reversibilmente da $V_A$ a $V_B$. Calcola la temperatura finale a partire da $T_A$.|A monatomic ideal gas with $\gamma=\dfrac{5}{3}$ expands reversibly and adiabatically from $V_A$ to $V_B$. Given $T_A$, find final temperature.|Un gas ideal monoatómico con $\gamma=\dfrac{5}{3}$ se expande adiabática y reversiblemente de $V_A$ a $V_B$. Conocida $T_A$ calcula la temperatura final.`,
 'V_A:L V_B:L T_A:K','2 16 920;8 27 675;3 24 1180;16 54 720;1.25 10 1160;24 81 810;4 13.5 765','T_B:K',(a,c,t)=>t*(a/c)**(2/3),T`@3\left(\dfrac{@1}{@2}\right)^{2/3}`,
 [T`T_AV_A^{\gamma-1}=T_BV_B^{\gamma-1}`,T`\dfrac{V_A}{V_B}=\dfrac{8}{27},\qquad \left(\dfrac{8}{27}\right)^{2/3}=\dfrac49`],
 T`Estrai la radice cubica del rapporto dei volumi e poi eleva al quadrato. Il gas produce lavoro senza assorbire calore. La temperatura scende da $765$ a $340\,\mathrm K$, come previsto.|Take the cube root of the volume ratio, then square it. The gas does work without absorbing heat. Temperature drops from $765$ to $340\,\mathrm K$, as expected.|Extrae la raíz cúbica de la razón de volúmenes y elévala al cuadrado. El gas realiza trabajo sin absorber calor. La temperatura baja de $765$ a $340\,\mathrm K$, como se esperaba.`)

 parte('cicli','Cicli e controllo dei segni|Cycles and sign checks|Ciclos y control de signos',['ciclo','primo-principio','lavoro-volume'])
 const rett=pv('Ciclo rettangolare orario ABCD|Clockwise rectangular cycle ABCD|Ciclo rectangular horario ABCD','1,1 1,3.8 5.5,3.8 5.5,1 1,1','0.65,0.65,A;0.65,4,B;5.85,4,C;5.85,0.65,D',{frecce:'0,0,6.6,0,V;0,0,0,4.7,p;2,3.8,4,3.8;4,1,2,1'})
 const tria=pv('Ciclo triangolare antiorario ABC|Counterclockwise triangular cycle ABC|Ciclo triangular antihorario ABC','1,1 5.5,1 1,3.8 1,1','0.6,0.65,A;5.85,0.75,B;0.6,4,C',{frecce:'0,0,6.6,0,V;0,0,0,4.7,p;2,1,4,1;1,3.3,1,1.7'})
 const ciclo=contesto(T`In un ciclo chiuso conta positivo il calore ricevuto e il lavoro compiuto dal gas.|In a closed cycle take heat received and work by the gas as positive.|En un ciclo cerrado toma positivos el calor recibido y el trabajo realizado por el gas.`)
 s(1,null,ciclo(T`In tre fasi gli scambi termici con segno sono $Q_1,Q_2,Q_3$. Trova il lavoro netto.|Signed heat transfers in three stages are $Q_1,Q_2,Q_3$. Find net work.|Los calores con signo en tres fases son $Q_1,Q_2,Q_3$. Halla el trabajo neto.`),
 'Q_1:J Q_2:J Q_3:J','710 -330 -210;-870 615 180;930 -420 -315;650 320 -840;-225 -185 340;430 -310 -120','W:J',(a,c,d)=>a+c+d,T`@1+@2+@3`)
 s(2,rett,ciclo(T`Un ciclo rettangolare quasi statico orario fra $p_l,p_h$ e $V_l,V_h$ scambia solo calore e lavoro di volume. Ricava il calore netto.|A clockwise quasistatic rectangle between $p_l,p_h$ and $V_l,V_h$ exchanges only heat and volume work. Find net heat.|Un ciclo rectangular cuasiestático horario entre $p_l,p_h$ y $V_l,V_h$ intercambia solo calor y trabajo de volumen. Halla el calor neto.`),
 'p_l:kPa p_h:kPa V_l:L V_h:L','90 160 1.5 5;130 220 3 5.5;95 185 3.5 8;155 330 1 4;130 265 2 5;125 210 2.5 7;110 245 3 6.5','Q:J',(a,c,d,e)=>(c-a)*(e-d),T`(@2-@1)(@4-@3)`,
 [T`\Delta U_{\mathrm{ciclo}}=0,\quad Q=W`,T`W=p_h(V_h-V_l)-p_l(V_h-V_l)`],
 T`La corsa di espansione avviene a pressione maggiore. Il lavoro netto è quindi positivo. Controlla sottraendo ai $857{,}5\,\mathrm J$ di espansione i $385\,\mathrm J$ di compressione.|Expansion occurs at higher pressure, so net work is positive. The magnitudes are $857{,}5\,\mathrm J$ during expansion and $385\,\mathrm J$ during compression. Check their difference.|La expansión ocurre a mayor presión y el trabajo neto es positivo. Las magnitudes son $857{,}5\,\mathrm J$ en expansión y $385\,\mathrm J$ en compresión. Comprueba la diferencia.`)
 s(2,tria,ciclo(T`Un ciclo quasi statico triangolare antiorario ha base orizzontale $d$ e altezza $h$ nel piano $p,V$. Trova il lavoro netto di volume.|A counterclockwise quasistatic triangular cycle has horizontal base $d$ and height $h$ in the $p,V$ plane. Find net volume work.|Un ciclo cuasiestático triangular antihorario tiene base horizontal $d$ y altura $h$ en el plano $p,V$. Halla el trabajo neto de volumen.`),
 'd:L h:kPa','2.2 170;3.5 145;4.8 120;3.6 240;5 155;1.5 315','W:J',(d,h)=>-d*h/2,T`-\dfrac{@1\cdot @2}{2}`)
 s(3,tria,ciclo(T`Un ciclo triangolare antiorario quasi statico ha base $d$ e altezza $h$ nel piano $p,V$. Il solo lavoro è di volume. Se in AB e BC si scambiano $Q_1,Q_2$ con segno, trova il calore in CA.|A counterclockwise quasistatic triangular cycle has base $d$ and height $h$ in the $p,V$ plane. Only volume work occurs. Given signed heat transfers $Q_1,Q_2$ on AB and BC, find heat on CA.|Un ciclo triangular antihorario cuasiestático tiene base $d$ y altura $h$ en el plano $p,V$. Solo hay trabajo de volumen. Dados los calores con signo $Q_1,Q_2$ en AB y BC, calcula el calor en CA.`),
 'd:L h:kPa Q_1:J Q_2:J','2.5 120 580 -490;3.4 150 900 -830;4 130 1020 -860;2.8 180 720 -600;1.6 210 460 -360;5.2 100 1300 -1120;3 140 840 -770','Q_{CA}:J',(d,h,a,c)=>-d*h/2-a-c,T`-\dfrac{@1\cdot @2}{2}-@3-@4`,
 [T`W=-\dfrac{dh}{2}=-210\,\mathrm J`,T`Q_1+Q_2+Q_{CA}=W`],
 T`Il verso antiorario rende negativo il lavoro del gas. Le prime due fasi danno $70\,\mathrm J$ netti entranti. Cedendone $280\,\mathrm J$ in CA si ottiene il totale di $-210\,\mathrm J$.|Counterclockwise orientation makes work by the gas negative. The first two stages give $70\,\mathrm J$ net input. Releasing $280\,\mathrm J$ in CA yields the total of $-210\,\mathrm J$.|El sentido antihorario hace negativo el trabajo del gas. Las dos primeras fases aportan $70\,\mathrm J$ netos. Al ceder $280\,\mathrm J$ en CA se obtiene el total de $-210\,\mathrm J$.`)
}
