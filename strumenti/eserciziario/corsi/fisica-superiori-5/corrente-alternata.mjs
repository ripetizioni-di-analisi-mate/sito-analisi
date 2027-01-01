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

 parte('alternatore','Rotazione e f.e.m. sinusoidale|Rotation and sinusoidal emf|Rotación y fem sinusoidal',['alternatore','flusso-e-fem','grandezze-alternate'])
 const alternatore=()=>fig('Spira vista di taglio. La normale n ruota rispetto al campo B.|Loop viewed edge-on. Normal n rotates relative to field B.|Espira vista de canto. La normal n gira respecto al campo B.',{linee:'-1.6,1.2 1.6,-1.2',frecce:'0,0,1.5,2,n;0,0,3.8,0,B',punti:'0,0,,pieno',etichette:'-0.45,-0.5,O'})
 const rot=con(T`La bobina di un alternatore ideale ruota a pulsazione $\omega$. All’istante zero il flusso concatenato è massimo e positivo.|The coil of an ideal alternator rotates at angular speed $\omega$. At time zero flux linkage is at its positive maximum.|La bobina de un alternador ideal gira con velocidad angular $\omega$. En el instante cero el flujo concatenado alcanza su máximo positivo.`)
 alternatore()
 serie(1,rot(T`Dal flusso massimo $\Phi_0$ ricava il valore di picco della f.e.m.|Given maximum flux linkage $\Phi_0$ find the peak emf.|Con el flujo máximo $\Phi_0$ halla el valor de pico de la fem.`),
 T`\omega:rad/s \Phi_0:mWb`,'240 65;120 180;500 32;315 80;150 225;420 70',T`\mathcal{E}_0:V`,(w,p)=>w*p/1000,T`\dfrac{@1\cdot @2}{1000}`)
 alternatore()
 serie(2,rot(T`La bobina ha $N$ spire di area $S$ in un campo uniforme $B$ perpendicolare all’asse. Trova la f.e.m. con segno dopo tre quarti di periodo.|The coil has $N$ turns of area $S$ in a uniform field $B$ perpendicular to the axis. Find the signed emf after three quarters of a period.|La bobina tiene $N$ espiras de área $S$ en un campo uniforme $B$ perpendicular al eje. Halla la fem con signo tras tres cuartos de periodo.`),
 T`\omega:rad/s N S:m^2 B:T`,'200 45 0.008 0.2;250 60 0.012 0.3;300 90 0.005 0.24;180 150 0.004 0.5;320 100 0.01 0.15;400 80 0.006 0.25;240 50 0.015 0.4',T`\mathcal{E}:V`,(w,n,s,b)=>-w*n*s*b,T`-@1\cdot @2\cdot @3\cdot @4`,
 [T`\Phi_B=NBS\cos(\omega t),\quad\mathcal E=NBS\omega\sin(\omega t)`,T`t=\dfrac{3T}{4}\Rightarrow \omega t=\dfrac{3\pi}{2}`],
 T`Il seno vale meno uno. Il flusso è nullo e cresce alla velocità massima, perciò la f.e.m. è negativa. Il controllo sul modulo dà $0{,}30\,\mathrm{Wb}$ per $240\,\mathrm{rad/s}$, cioè $72\,\mathrm V$.|Sine equals minus one. Flux linkage is zero and increasing fastest, so emf is negative. Checking magnitude gives $0{,}30\,\mathrm{Wb}$ times $240\,\mathrm{rad/s}$, or $72\,\mathrm V$.|El seno vale menos uno. El flujo es nulo y crece a la máxima rapidez, por lo que la fem es negativa. El control del módulo da $0{,}30\,\mathrm{Wb}$ por $240\,\mathrm{rad/s}$, es decir $72\,\mathrm V$.`)
 const sinusoide=()=>fig('Segnale sinusoidale inizialmente nullo e crescente.|Sinusoid starting at zero and rising.|Señal sinusoidal que parte de cero y crece.',{linee:polilinea(t=>[t,1.35*Math.sin(t*Math.PI/2)],0,8),frecce:'0,0,8.8,0,t;0,-1.7,0,2.1',tratteggi:'1,1.35 5,1.35',etichette:'1,1.9,A;5,1.9,B'})
 sinusoide()
 serie(2,T`Per una tensione sinusoidale inizialmente nulla e crescente misuri una durata $t$ fra due massimi positivi consecutivi. Calcola la frequenza in hertz.|For a sinusoidal voltage starting at zero and rising you measure time $t$ between consecutive positive peaks. Find frequency in hertz.|En una tensión sinusoidal que parte de cero y crece mides el tiempo $t$ entre dos máximos positivos consecutivos. Halla la frecuencia en hercios.`,
 't:ms','16;8;12.5;25;6.25;40','f:Hz',t=>1000/t,T`\dfrac{1000}{@1}`)
 sinusoide()
 serie(3,T`Una bobina dà una f.e.m. sinusoidale di picco $V_0$. A parità di area, campo e orientazione dell’asse, il numero di spire passa da $N_1$ a $N_2$ e il periodo da $T_1$ a $T_2$. Trova il nuovo picco.|A coil gives a sinusoidal emf of peak value $V_0$. With area, field and axis orientation unchanged the turn count changes from $N_1$ to $N_2$ and period from $T_1$ to $T_2$. Find the new peak.|Una bobina produce una fem sinusoidal de pico $V_0$. Sin cambiar área, campo ni orientación del eje, las espiras pasan de $N_1$ a $N_2$ y el periodo de $T_1$ a $T_2$. Halla el nuevo pico.`,
 'V_0:V N_1 N_2 T_1:ms T_2:ms','24 80 120 25 20;18 90 150 20 30;60 200 160 25 40;35 140 210 30 25;15 75 125 15 20;25 100 180 16 24;48 120 180 24 18','V_2:V',(v,n,m,a,b)=>v*m*a/n/b,T`\dfrac{@1\cdot @3\cdot @4}{@2\cdot @5}`,
 T`V_0\propto N\omega,\quad\omega=\dfrac{2\pi}T,\quad \dfrac{V_2}{V_0}=\dfrac{N_2}{N_1}\dfrac{T_1}{T_2}`,
 T`Le spire aumentano di un fattore $1{,}5$ e la pulsazione di un fattore $\dfrac43$. Il prodotto vale due e il nuovo picco è il doppio di quello iniziale.|Turns increase by a factor of $1{,}5$ and angular speed by a factor of $\dfrac43$. Their product is two and the new peak is twice the original.|Las espiras aumentan por un factor $1{,}5$ y la velocidad angular por un factor $\dfrac43$. El producto vale dos y el nuevo pico es el doble del inicial.`)


 parte('efficaci','Valori efficaci e componenti ideali|RMS values and ideal components|Valores eficaces y componentes ideales',['valore-efficace','efficace-sinusoidale','circuito-resistivo','circuito-induttivo','circuito-capacitivo','reattanze-frequenza'])
 const resistore=()=>fig('Una tensione sinusoidale è applicata a una resistenza pura.|Sinusoidal voltage applied to a pure resistance.|Tensión sinusoidal aplicada a una resistencia pura.',{linee:'0,1.3 0,2 2,2;4,2 6,2 6,0 0,0 0,0.3',cerchi:'0,0.8,0.5',poligoni:'2,1.7 4,1.7 4,2.3 2,2.3',etichette:'0,0.8,∼;3,2,R'})
 resistore()
 serie(1,T`Un resistore ideale $R$ è alimentato con tensione sinusoidale di valore efficace $V$. Trova la corrente efficace.|An ideal resistor $R$ is supplied with sinusoidal voltage of RMS value $V$. Find the RMS current.|Una resistencia ideal $R$ recibe una tensión sinusoidal de valor eficaz $V$. Halla la corriente eficaz.`,
 T`R:\Omega V:V`,'48 120;32 72;160 220;75 90;44 110;240 180','I:A',(r,v)=>v/r,T`\dfrac{@2}{@1}`)
 resistore()
 serie(2,T`Una tensione sinusoidale di picco $V_0$ alimenta una resistenza $R$. Trova l’energia dissipata nel tempo $t$, pari a un numero intero di periodi.|A sinusoidal voltage of peak value $V_0$ supplies a resistor $R$. Find the energy dissipated in time $t$ spanning a whole number of periods.|Una tensión sinusoidal de pico $V_0$ alimenta una resistencia $R$. Halla la energía disipada durante $t$, un número entero de periodos.`,
 T`V_0:V R:\Omega t:s`,'24 12 15;50 100 48;120 90 25;36 24 30;80 64 18;96 48 10;60 75 20','W:J',(v,r,t)=>v*v*t/(2*r),T`\dfrac{@1^2\cdot @3}{2\cdot @2}`,
 T`V_{\mathrm{eff}}=\dfrac{V_0}{\sqrt2},\qquad W=\dfrac{V_{\mathrm{eff}}^2}{R}t`,
 T`La media del quadrato della sinusoide introduce il fattore un mezzo. La potenza media vale $24\,\mathrm W$. Dividendo l’energia trovata per venti secondi si recupera questa potenza.|Averaging the squared sinusoid introduces a factor of one half. Mean power is $24\,\mathrm W$. Dividing the energy by twenty seconds recovers this power.|La media del cuadrado de la sinusoide introduce un factor de un medio. La potencia media es $24\,\mathrm W$. Al dividir la energía entre veinte segundos se recupera esta potencia.`)
 fig('Nell’induttore ideale la tensione anticipa la corrente di un quarto di periodo.|In an ideal inductor voltage leads current by a quarter period.|En un inductor ideal la tensión adelanta a la corriente un cuarto de periodo.',{frecce:'0,0,4,0,I;0,0,0,2.5,V_L'})
 serie(2,T`Un induttore ideale di induttanza $L$ è alimentato a pulsazione $\omega$. Dalla corrente efficace trova la tensione efficace.|An ideal inductor of inductance $L$ operates at angular frequency $\omega$. From the RMS current find RMS voltage.|Un inductor ideal de inductancia $L$ funciona a frecuencia angular $\omega$. Con la corriente eficaz halla la tensión eficaz.`,
 T`L:mH \omega:rad/s I:A`,'40 500 1.8;75 320 0.6;180 200 1.5;24 800 2;95 400 0.75;125 160 1.25','V_L:V',(l,w,i)=>l*w*i/1000,T`\dfrac{@1\cdot @2\cdot @3}{1000}`)
 fig('Nel condensatore ideale la tensione ritarda di un quarto di periodo rispetto alla corrente.|In an ideal capacitor voltage lags current by a quarter period.|En un condensador ideal la tensión se retrasa un cuarto de periodo respecto a la corriente.',{frecce:'0,0,4,0,I;0,0,0,-2.5,V_C'})
 serie(3,T`Un condensatore ideale è attraversato da corrente sinusoidale. Dalla pulsazione $\omega$ e dai valori efficaci $V_C,I$ ricava la capacità in microfarad.|An ideal capacitor carries sinusoidal current. Given angular frequency $\omega$ and RMS values $V_C,I$ find capacitance in microfarads.|Por un condensador ideal pasa corriente sinusoidal. Con la frecuencia angular $\omega$ y los valores eficaces $V_C,I$ halla la capacidad en microfaradios.`,
 T`\omega:rad/s V_C:V I:A`,'400 80 0.48;500 120 1.5;250 60 0.24;800 25 0.8;200 50 0.35;1000 32 0.64;400 75 0.6',T`C:\mu{}F`,(w,v,i)=>1e6*i/w/v,T`\dfrac{10^6\cdot @3}{@1\cdot @2}`,
 T`X_C=\dfrac{V_C}{I}=\dfrac1{\omega C},\quad C_{\mathrm{F}}=\dfrac I{\omega V_C}`,
 T`Il rapporto fra tensione e corrente dà $125\,\Omega$. La capacità in farad vale $2\cdot10^{-5}\,\mathrm F$. La conversione in microfarad moltiplica il valore per un milione.|Voltage divided by current gives $125\,\Omega$. The capacitance in farads is $2\cdot10^{-5}\,\mathrm F$. Conversion to microfarads multiplies the number by one million.|El cociente entre tensión y corriente da $125\,\Omega$. La capacidad en faradios vale $2\cdot10^{-5}\,\mathrm F$. Al convertir a microfaradios se multiplica el valor por un millón.`)


 parte('impedenza','Fasori e impedenza in serie|Phasors and series impedance|Fasores e impedancia en serie',['fasori','fasori-componenti','impedenza-rlc','tensioni-sfasate','carattere-circuito'])
 const fasori=()=>fig('Riferimento lungo la corrente. Le tensioni reattive puntano in versi opposti.|Current is the reference. Reactive voltages point in opposite directions.|Referencia en la dirección de la corriente. Las tensiones reactivas apuntan en sentidos opuestos.',{frecce:'0,0,4,0,V_R;0,0,0,2.4,V_L;0,0,0,-2.4,V_C'})
 const rlc=con(T`Serie RLC in regime sinusoidale. Le tensioni e le correnti sono efficaci. $\varphi$ è la fase della tensione totale rispetto alla corrente.|Series RLC circuit in sinusoidal steady state. Voltages and currents are RMS values. $\varphi$ is the phase of total voltage relative to current.|Serie RLC en régimen sinusoidal. Tensiones y corrientes son eficaces. $\varphi$ es la fase de la tensión total respecto a la corriente.`)
 fasori()
 serie(1,rlc(T`Calcola la componente con segno della tensione totale in quadratura con la corrente, positiva in anticipo.|Find the signed component of total voltage in quadrature with current, positive for a lead.|Halla la componente con signo de la tensión total en cuadratura con la corriente, positiva si adelanta.`),
 'V_L:V V_C:V','44 72;125 80;90 90;68 112;130 48;78 97',T`V_{\perp}:V`,(l,c)=>l-c,'@1-@2')
 fasori()
 serie(2,rlc('Dalle tre tensioni sui componenti calcola quella ai capi dell’intera serie.|Use the three component voltages to find the voltage across the whole circuit.|Con las tres tensiones de los componentes calcula la de toda la serie.'),
 'V_R:V V_L:V V_C:V','36 78 30;60 42 122;45 88 64;48 86 100;72 45 99;80 110 50;40 72 102','V:V',(r,l,c)=>Math.hypot(r,l-c),T`\sqrt{@1^2+(@2-@3)^2}`,
 T`V_{\parallel}=V_R,\quad V_{\perp}=V_L-V_C,\quad V^2=V_{\parallel}^2+V_{\perp}^2`,
 T`Le tensioni su bobina e condensatore si sottraggono. Restano $-30\,\mathrm V$ in quadratura e $40\,\mathrm V$ in fase. Il risultato è minore di ciascuna delle due tensioni reattive per effetto della loro compensazione.|Inductor and capacitor voltages subtract. This leaves $-30\,\mathrm V$ in quadrature and $40\,\mathrm V$ in phase. Their cancellation makes the result smaller than either reactive voltage.|Las tensiones de bobina y condensador se restan. Quedan $-30\,\mathrm V$ en cuadratura y $40\,\mathrm V$ en fase. La compensación hace que el resultado sea menor que cada tensión reactiva.`)
 fasori()
 serie(2,rlc(T`Da resistenza e reattanze calcola $\tan\varphi$ conservando il segno.|From resistance and reactances find the signed value of $\tan\varphi$.|A partir de la resistencia y las reactancias halla $\tan\varphi$ conservando el signo.`),
 T`R:\Omega X_L:\Omega X_C:\Omega`,'32 40 56;24 80 50;50 110 40;40 45 67;64 104 56;80 65 93',T`\tan\varphi`,(r,l,c)=>(l-c)/r,T`\dfrac{@2-@3}{@1}`)
 fasori()
 serie(3,rlc(T`Nel caso induttivo $X_L>X_C$, da tensione totale, corrente, resistenza e reattanza capacitiva ricava $X_L$.|In the inductive case $X_L>X_C$ find $X_L$ from total voltage, current, resistance and capacitive reactance.|En el caso inductivo $X_L>X_C$, con tensión total, corriente, resistencia y reactancia capacitiva halla $X_L$.`),
 T`V:V I:A R:\Omega X_C:\Omega`,'100 2 30 55;78 1.5 48 36;120 1.2 80 20;85 2.5 16 25;50 1 14 92;150 2.5 36 52;130 2 25 44',T`X_L:\Omega`,(v,i,r,c)=>c+Math.sqrt((v/i)**2-r*r),T`@4+\sqrt{\left(\dfrac{@1}{@2}\right)^2-@3^2}`,
 [T`Z=\dfrac VI,\quad Z^2=R^2+(X_L-X_C)^2`,T`X_L-X_C=+\sqrt{Z^2-R^2}`],
 T`Il carattere induttivo sceglie la radice positiva. Con $Z=65\,\Omega$ lo scarto fra reattanze è $60\,\Omega$. La verifica $25^2+60^2=65^2$ restituisce il modulo richiesto.|The inductive condition selects the positive root. With $Z=65\,\Omega$ the reactance difference is $60\,\Omega$. Checking $25^2+60^2=65^2$ recovers the required magnitude.|El carácter inductivo determina la raíz positiva. Con $Z=65\,\Omega$ la diferencia de reactancias vale $60\,\Omega$. La comprobación $25^2+60^2=65^2$ recupera el módulo pedido.`)


 parte('potenza','Risonanza e potenza attiva|Resonance and active power|Resonancia y potencia activa',['risonanza','tensioni-risonanza','potenza-media','fattore-di-potenza'])
 const risonanza=()=>fig('Alla risonanza le due tensioni reattive si compensano.|The two reactive voltages cancel at resonance.|En resonancia las tensiones reactivas se compensan.',{frecce:'0,0,3.8,0,V;0,0,0,3.4,V_L;0,0,0,-3.4,V_C'})
 risonanza()
 serie(1,rlc(T`Alla risonanza la tensione applicata è $V$. Data $R$, trova la corrente.|At resonance the applied voltage is $V$. Given $R$ find the current.|En resonancia la tensión aplicada vale $V$. Conocida $R$ halla la corriente.`),
 T`V:V R:\Omega`,'36 18;96 40;48 32;110 80;60 25;84 35','I:A',(v,r)=>v/r,T`\dfrac{@1}{@2}`)
 risonanza()
 serie(2,rlc(T`Alla risonanza ricava la tensione sull’induttore dalla tensione applicata, dalla resistenza, dall’induttanza e dalla pulsazione di risonanza.|At resonance find the inductor voltage from applied voltage, resistance, inductance and resonant angular frequency.|En resonancia halla la tensión del inductor con la tensión aplicada, resistencia, inductancia y frecuencia angular de resonancia.`),
 T`V:V R:\Omega L:mH \omega_0:rad/s`,'48 16 80 500;90 30 150 400;60 25 120 750;120 40 95 800;36 12 60 300;84 28 125 640;72 24 160 500','V_L:V',(v,r,l,w)=>v*l*w/(1000*r),T`\dfrac{@1\cdot @3\cdot @4}{1000\cdot @2}`,
 T`I=\dfrac VR,\quad X_L=\omega_0L,\quad V_L=IX_L`,
 T`Converti l’induttanza in henry. Il prodotto di $3\,\mathrm A$ per $80\,\Omega$ supera la tensione del generatore. La tensione sul condensatore ha lo stesso modulo e fase opposta, perciò la somma dei fasori resta $72\,\mathrm V$ in fase.|Convert inductance to henries. The product of $3\,\mathrm A$ and $80\,\Omega$ exceeds source voltage. Capacitor voltage has the same magnitude and opposite phase, leaving the phasor sum at $72\,\mathrm V$ in phase.|Convierte la inductancia a henrios. El producto de $3\,\mathrm A$ por $80\,\Omega$ supera la tensión del generador. La tensión en el condensador tiene igual módulo y fase opuesta, por lo que la suma fasorial queda en $72\,\mathrm V$ en fase.`)
 fasori()
 serie(2,rlc(T`Dalla potenza attiva $P$, dalla tensione totale e dalla corrente ricava il fattore di potenza.|Use active power $P$, total voltage and current to find the power factor.|Con la potencia activa $P$, la tensión total y la corriente halla el factor de potencia.`),
 'P:W V:V I:A','180 120 2;288 240 1.5;432 180 3;576 240 4;220 110 2.5;162 90 2',T`\cos\varphi`,(p,v,i)=>p/v/i,T`\dfrac{@1}{@2\cdot @3}`)
 fasori()
 serie(3,rlc(T`Alla stessa tensione efficace la potenza attiva è $P$ fuori risonanza e $P_0$ alla risonanza. Resistenza invariata. Ricava il fattore di potenza fuori risonanza.|At the same RMS voltage active power is $P$ off resonance and $P_0$ at resonance. Resistance is unchanged. Find the off-resonance power factor.|Con igual tensión eficaz la potencia activa es $P$ fuera de resonancia y $P_0$ en resonancia. La resistencia no cambia. Halla el factor de potencia fuera de resonancia.`),
 'P:W P_0:W','144 400;288 450;98 200;225 400;324 400;45 180;192 300',T`\cos\varphi`,(p,x)=>Math.sqrt(p/x),T`\sqrt{\dfrac{@1}{@2}}`,
 [T`P=\dfrac{V^2 R}{Z^2},\qquad P_0=\dfrac{V^2}{R}`,T`\dfrac P{P_0}=\dfrac{R^2}{Z^2}=\cos^2\varphi`],
 T`Il rapporto fra le potenze è il quadrato del fattore di potenza. Scegli la radice positiva perché la resistenza è positiva. Il controllo dà $300\cdot0{,}8^2=192$ in watt.|The power ratio is the square of the power factor. Take the positive root since resistance is positive. Checking gives $300\cdot0{,}8^2=192$ in watts.|La razón de potencias es el cuadrado del factor de potencia. Elige la raíz positiva porque la resistencia es positiva. Se verifica $300\cdot0{,}8^2=192$ en vatios.`)


 parte('trasmissione','Trasformatore e perdite di linea|Transformer and line losses|Transformador y pérdidas en la línea',['trasformatore','trasporto-energia'])
 const trasformatore=()=>fig('Primario 1 e secondario 2 accoppiati da un nucleo comune.|Primary 1 and secondary 2 coupled by a common core.|Primario 1 y secundario 2 acoplados por un núcleo común.',{linee:'2.8,-0.5 2.8,3.5;3.2,-0.5 3.2,3.5;'+polilinea(t=>[2-0.42*Math.sin(Math.PI*t),t/2],0,6)+';'+polilinea(t=>[4+0.42*Math.sin(Math.PI*t),t/2],0,6)+';0,0 2,0;0,3 2,3;4,0 6,0;4,3 6,3',etichette:'0.7,1.5,N_1;5.3,1.5,N_2'})
 const ideale=con('Un trasformatore ideale alimenta un carico resistivo in regime sinusoidale. Usa valori efficaci.|An ideal transformer supplies a resistive load in sinusoidal steady state. Use RMS values.|Un transformador ideal alimenta una carga resistiva en régimen sinusoidal. Usa valores eficaces.')
 trasformatore()
 serie(1,ideale(T`Dati i numeri di spire e la tensione al primario, calcola la tensione secondaria.|Given both turn counts and primary voltage find secondary voltage.|Con el número de espiras de cada bobina y la tensión primaria halla la tensión secundaria.`),
 'N_1 N_2 V_1:V','750 150 220;400 600 48;800 140 240;360 90 120;600 160 225;250 1250 18','V_2:V',(a,b,v)=>b*v/a,T`\dfrac{@2\cdot @3}{@1}`)
 trasformatore()
 serie(2,ideale(T`Dalla resistenza del carico $R$ e dalle tensioni $V_1,V_2$ ricava la corrente primaria.|Use load resistance $R$ and voltages $V_1,V_2$ to find primary current.|Con la resistencia de carga $R$ y las tensiones $V_1,V_2$ halla la corriente primaria.`),
 T`R:\Omega V_1:V V_2:V`,'12 240 36;18 120 54;8 225 30;10 180 24;24 240 72;32 100 48;16 200 40','I_1:A',(r,v,w)=>w*w/(r*v),T`\dfrac{@3^2}{@1\cdot @2}`,
 T`I_2=\dfrac{V_2}{R},\qquad V_1 I_1=V_2 I_2`,
 T`Sul secondario scorrono $2{,}5\,\mathrm A$. Il carico riceve $100\,\mathrm W$. La verifica al primario dà $200\cdot0{,}5=100$ in watt, come richiesto dall’assenza di perdite.|Secondary current is $2{,}5\,\mathrm A$. The load receives $100\,\mathrm W$. The primary check gives $200\cdot0{,}5=100$ in watts as required by the absence of losses.|Por el secundario pasan $2{,}5\,\mathrm A$. La carga recibe $100\,\mathrm W$. La comprobación en el primario da $200\cdot0{,}5=100$ en vatios, como exige la ausencia de pérdidas.`)
 const linea=()=>fig('Resistenza complessiva della linea in serie al carico.|Total line resistance in series with the load.|Resistencia total de línea en serie con la carga.',{linee:'0,2 2,2;4,2 6,2 6,1.6;6,0.4 6,0 0,0',poligoni:'2,1.7 4,1.7 4,2.3 2,2.3;5.65,0.4 6.35,0.4 6.35,1.6 5.65,1.6',etichette:'3,2,R;6.95,1,Z',frecce:'0.1,2,1.4,2,I'})
 const rete=con(T`Una linea di resistenza totale $R$ alimenta un carico a fattore di potenza unitario. $P$ e $V$ indicano potenza attiva e tensione efficace al carico.|A line of total resistance $R$ supplies a unity power factor load. $P$ and $V$ are active power and RMS voltage at the load.|Una línea de resistencia total $R$ alimenta una carga con factor de potencia unidad. $P$ y $V$ son potencia activa y tensión eficaz en la carga.`)
 linea()
 serie(2,rete('Calcola in watt la potenza dissipata sulla linea.|Find power dissipated in the line in watts.|Halla la potencia disipada en la línea en vatios.'),
 T`R:\Omega P:kW V:kV`,'2.5 48 6;1.8 75 5;4 120 8;0.8 99 11;3.2 160 20;1.5 225 15','P_{d}:W',(r,p,v)=>r*(p/v)**2,T`@1\left(\dfrac{@2}{@3}\right)^2`)
 linea()
 serie(3,rete(T`Le perdite non devono superare $P_d$. A potenza utile fissata trova la minima tensione efficace al carico in kilovolt.|Losses must not exceed $P_d$. At fixed useful power find minimum RMS load voltage in kilovolts.|Las pérdidas no deben superar $P_d$. Con potencia útil fija halla la tensión eficaz mínima en la carga en kilovoltios.`),
 T`R:\Omega P:kW P_d:W`,'2 96 288;1.5 144 216;0.75 180 300;4 225 900;1.2 200 480;2.5 112 160;1.8 150 180','V_{min}:kV',(r,p,d)=>p*Math.sqrt(r/d),T`@2\sqrt{\dfrac{@1}{@3}}`,
 [T`R I^2\le P_d,\qquad I_{max}=\sqrt{\dfrac{P_d}{R}}`,T`V_{min}=\dfrac{P}{I_{max}}`],
 T`Il rapporto fra kilowatt e ampere dà kilovolt. Alla soglia passano $10\,\mathrm A$. Il prodotto $1{,}8\cdot10^2=180$ in watt conferma il limite. Una tensione inferiore darebbe più corrente.|Kilowatts divided by amperes give kilovolts. At the limit current is $10\,\mathrm A$. The product $1{,}8\cdot10^2=180$ in watts confirms the limit. A lower voltage would require more current.|Dividir kilovatios por amperios da kilovoltios. En el límite pasan $10\,\mathrm A$. El producto $1{,}8\cdot10^2=180$ en vatios confirma el límite. Una tensión menor exigiría más corriente.`)


 parte('oscillatore','Energia e oscillazioni nel circuito LC|Energy and oscillations in an LC circuit|Energía y oscilaciones del circuito LC',['circuito-lc','energia-lc','analogia-massa-molla','risonanza'])
 const lc=()=>fig('Induttore e condensatore in un circuito chiuso ideale.|Inductor and capacitor in an ideal closed circuit.|Inductor y condensador en un circuito cerrado ideal.',{linee:'2,2 0,2 0,0 2.8,0;3.2,0 6,0 6,2 5,2;2.8,-0.6 2.8,0.6;3.2,-0.6 3.2,0.6;'+polilinea(t=>[2+t,2+0.38*Math.sin(2*Math.PI*t)],0,3),etichette:'3.5,2.95,L;3,-1.2,C'})
 const libero=con('Circuito LC ideale senza perdite, inizialmente con condensatore carico e corrente nulla.|Ideal lossless LC circuit, initially with a charged capacitor and zero current.|Circuito LC ideal sin pérdidas, inicialmente con condensador cargado y corriente nula.')
 lc()
 serie(1,libero('Dalla carica iniziale e dalla capacità trova l’energia totale in microjoule.|Given initial charge and capacitance find total energy in microjoules.|Con la carga inicial y la capacidad halla la energía total en microjulios.'),
 T`Q_0:\mu{}C C:\mu{}F`,'36 12;48 16;55 25;27 9;75 15;88 32',T`U:\mu{}J`,(q,c)=>q*q/(2*c),T`\dfrac{@1^2}{2\cdot @2}`)
 lc()
 serie(2,libero('Calcola la pulsazione propria in radianti al secondo partendo dai valori in millihenry e microfarad.|Find the natural angular frequency in radians per second from values in millihenries and microfarads.|Halla la frecuencia angular propia en radianes por segundo a partir de milihenrios y microfaradios.'),
 T`L:mH C:\mu{}F`,'25 10;80 50;125 8;20 2;40 100;10 1;50 20',T`\omega_0:rad/s`,(l,c)=>Math.sqrt(1e9/l/c),T`\sqrt{\dfrac{10^9}{@1\cdot @2}}`,
 T`Lq''+\dfrac qC=0,\quad\omega_0^2=\dfrac1{LC}`,
 T`Il termine di richiamo è proporzionale alla carica come nell’oscillatore a molla. Il prodotto convertito vale $10^{-6}\,\mathrm{s^2}$. La radice è un millisecondo e il reciproco conferma $1000\,\mathrm{rad/s}$.|The restoring term is proportional to charge, as in a spring oscillator. The converted product is $10^{-6}\,\mathrm{s^2}$. Its square root is one millisecond and the reciprocal confirms $1000\,\mathrm{rad/s}$.|El término de restitución es proporcional a la carga como en el oscilador de muelle. El producto convertido vale $10^{-6}\,\mathrm{s^2}$. Su raíz es un milisegundo y el recíproco confirma $1000\,\mathrm{rad/s}$.`)
 lc()
 serie(2,libero(T`Con $i=\dfrac{dq}{dt}$ e $q(0)=Q_0>0$, calcola la corrente con segno al primo quarto di periodo dalla pulsazione e dalla carica iniziale.|Using $i=\dfrac{dq}{dt}$ and $q(0)=Q_0>0$ find the signed current after the first quarter period from angular frequency and initial charge.|Con $i=\dfrac{dq}{dt}$ y $q(0)=Q_0>0$ halla la corriente con signo al cabo del primer cuarto de periodo a partir de la frecuencia angular y la carga inicial.`),
 T`\omega_0:rad/s Q_0:\mu{}C`,'1250 48;2000 34;750 64;3200 15;1800 50;500 84','i:mA',(w,q)=>-w*q/1000,T`-\dfrac{@1\cdot @2}{1000}`)
 lc()
 serie(3,libero(T`La corrente di picco è $I_0$ e la carica iniziale è $Q_0$. Trova il modulo della corrente quando la carica vale $q$.|Peak current is $I_0$ and initial charge is $Q_0$. Find the current magnitude when charge is $q$.|La corriente de pico es $I_0$ y la carga inicial es $Q_0$. Halla el módulo de la corriente cuando la carga vale $q$.`),
 T`I_0:mA Q_0:\mu{}C q:\mu{}C`,'80 50 30;130 65 -25;75 40 -32;85 34 30;120 75 21;100 25 -15;60 80 -48',T`|i|:mA`,(i,q,h)=>i*Math.sqrt(1-(h/q)**2),T`@1\sqrt{1-\left(\dfrac{@3}{@2}\right)^2}`,
 [T`\dfrac{Li^2}{2}+\dfrac{q^2}{2C}=\dfrac{Q_0^2}{2C}=\dfrac{LI_0^2}{2}`,T`\dfrac{i^2}{I_0^2}+\dfrac{q^2}{Q_0^2}=1`],
 T`Il segno della carica non modifica l’energia elettrica. La sua frazione è $0{,}36$ e quella magnetica è $0{,}64$. Estraendo la radice si ottiene una corrente in modulo pari all’ottanta per cento del picco.|The charge sign does not change electric energy. Its fraction is $0{,}36$ and the magnetic fraction is $0{,}64$. Taking the square root gives a current magnitude equal to eighty per cent of the peak.|El signo de la carga no cambia la energía eléctrica. Su fracción vale $0{,}36$ y la magnética $0{,}64$. La raíz da una corriente en módulo igual al ochenta por ciento del pico.`)
}

