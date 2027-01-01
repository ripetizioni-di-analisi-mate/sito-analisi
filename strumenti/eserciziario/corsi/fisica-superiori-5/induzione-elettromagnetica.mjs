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

 parte('flusso','Orientazione e flusso concatenato|Orientation and flux linkage|Orientación y flujo concatenado',['flusso-concatenato','angolo-normale','modi-variare-flusso'])
 const spire=()=>fig('Sezione della bobina. La freccia n fissa la normale positiva.|Coil cross section. Arrow n sets the positive normal.|Sección de la bobina. La flecha n fija la normal positiva.',{linee:'-2.7,0 2.7,0;-2.7,-0.2 2.7,-0.2;-2.7,-0.4 2.7,-0.4',frecce:'0,0,0,2.1,n',etichette:'-2,-1,N'})
 const bobina=con(T`Una bobina di $N$ spire uguali di area $S$ è in un campo uniforme. La normale positiva è comune a tutte le spire.|A coil has $N$ identical turns of area $S$ in a uniform field. All turns share the same positive normal.|Una bobina de $N$ espiras iguales de área $S$ está en un campo uniforme. Todas las espiras tienen la misma normal positiva.`)
 spire()
 serie(1,bobina(T`Dalla componente normale con segno $B_n$ trova il flusso concatenato in milliweber.|From the signed normal component $B_n$ find the flux linkage in milliwebers.|Con la componente normal con signo $B_n$ halla el flujo concatenado en miliwebers.`),
 'N S:cm^2 B_n:T','15 32 0.12;40 25 -0.18;60 42 0.05;35 24 -0.25;120 16 0.09;85 20 -0.04',T`\Phi_B:mWb`,(n,s,b)=>n*s*b/10,T`\dfrac{@1\cdot @2\cdot @3}{10}`)
 spire()
 serie(2,bobina(T`Il campo di modulo $B$ forma $30^\circ$ con il piano, nel semispazio opposto alla normale positiva. Trova il flusso concatenato in weber.|The field of magnitude $B$ makes $30^\circ$ with the plane and points into the half-space opposite the positive normal. Find the flux linkage in webers.|El campo de módulo $B$ forma $30^\circ$ con el plano y apunta al semiespacio opuesto a la normal positiva. Halla el flujo concatenado en webers.`),
 'N S:m^2 B:T','80 0.012 0.4;90 0.008 0.15;150 0.016 0.6;45 0.02 0.3;300 0.005 0.22;180 0.003 0.5;120 0.015 0.2',T`\Phi_B:Wb`,(n,s,b)=>-n*s*b/2,T`-\dfrac{@1\cdot @2\cdot @3}{2}`,
 T`\theta=120^\circ,\quad B_n=B\cos\theta=-\dfrac B2,\quad\Phi_B=NSB_n`,
 T`Usa l’angolo con la normale. Per una spira il flusso vale $-1{,}5\,\mathrm{mWb}$. Moltiplicando per il numero di spire si ritrovano $-180\,\mathrm{mWb}$ con segno negativo.|Use the angle to the normal. Flux through one turn is $-1{,}5\,\mathrm{mWb}$. Multiplying by the number of turns gives $-180\,\mathrm{mWb}$ with the expected negative sign.|Usa el ángulo con la normal. El flujo por una espira vale $-1{,}5\,\mathrm{mWb}$. Al multiplicar por el número de espiras se recuperan $-180\,\mathrm{mWb}$ con signo negativo.`)
 spire()
 serie(2,bobina(T`Ruoti la bobina di mezzo giro intorno a un diametro. Data la componente normale iniziale $B_i$ del campo costante, calcola la variazione di flusso concatenato.|Turn the coil through half a revolution about a diameter. Given the initial normal component $B_i$ of the constant field find the change in flux linkage.|Giras la bobina media vuelta alrededor de un diámetro. Dada la componente normal inicial $B_i$ del campo constante calcula la variación del flujo concatenado.`),
 'N S:m^2 B_i:T','20 0.015 0.2;125 0.01 -0.24;75 0.008 0.35;250 0.002 -0.15;120 0.006 -0.3;40 0.03 0.45',T`\Delta\Phi_B:Wb`,(n,s,b)=>-2*n*s*b,T`-2\cdot @1\cdot @2\cdot @3`)
 spire()
 serie(3,bobina(T`Durante una rotazione il coseno dell’angolo della normale con il campo costante passa da $c_i$ a $c_f$. Dalla variazione di flusso concatenato ricava il modulo del campo.|During rotation the cosine of the angle to the constant field changes from $c_i$ to $c_f$ for the positive normal. Find the field magnitude from the change in flux linkage.|En una rotación el coseno del ángulo de la normal con el campo constante pasa de $c_i$ a $c_f$. Deduce el módulo del campo a partir de la variación del flujo concatenado.`),
 T`N S:m^2 c_i c_f \Delta\Phi_B:Wb`,'75 0.02 0.4 1 0.27;50 0.012 -0.6 0.4 0.36;90 0.01 1 -0.5 -0.54;100 0.005 -1 0 0.11;80 0.025 0 -0.8 -0.48;60 0.02 0.3 -0.7 -0.18;40 0.015 0.8 -0.4 -0.36','B:T',(n,s,a,b,h)=>h/(n*s*(b-a)),T`\dfrac{@5}{@1\cdot @2(@4-@3)}`,
 T`\Delta\Phi_B=NSB c_f-NSB c_i=NSB(c_f-c_i)`,
 T`La normale attraversa l’orientazione di flusso nullo. Con il campo trovato il flusso passa da $0{,}24\,\mathrm{Wb}$ a $-0{,}12\,\mathrm{Wb}$. La differenza negativa coincide con il dato.|The normal crosses the zero-flux orientation. The field found gives flux linkage changing from $0{,}24\,\mathrm{Wb}$ to $-0{,}12\,\mathrm{Wb}$. The negative difference matches the data.|La normal pasa por la orientación de flujo nulo. Con el campo hallado el flujo pasa de $0{,}24\,\mathrm{Wb}$ a $-0{,}12\,\mathrm{Wb}$. La diferencia negativa coincide con el dato.`)


 parte('faraday','Dalla variazione di flusso alla f.e.m.|From flux change to emf|De la variación de flujo a la fem',['esperienza-magnete-bobina','legge-faraday-neumann','fem-istantanea','lettura-grafico-flusso','legge-di-lenz','lenz-variazione'])
 const magnete=()=>fig('Un magnete scorre lungo l’asse della bobina. Normale positiva verso destra.|A magnet slides along the coil axis. Positive normal to the right.|Un imán se desliza por el eje de la bobina. Normal positiva hacia la derecha.',{poligoni:'0,0 2.4,0 2.4,1.2 0,1.2',linee:'1.2,0 1.2,1.2;4,-0.6 4,1.8;4.3,-0.6 4.3,1.8;4.6,-0.6 4.6,1.8',etichette:'0.6,0.6,S;1.8,0.6,N',frecce:'4.6,0.6,6.6,0.6,n'})
 const verso=con('Il flusso è quello concatenato totale. Il verso positivo di percorrenza è associato alla normale con la mano destra.|Flux refers to total flux linkage. The positive loop direction follows the right-hand rule about the normal.|El flujo es el concatenado total. El sentido positivo del circuito corresponde a la normal por la regla de la mano derecha.')
 magnete()
 serie(1,verso(T`Un magnete in moto provoca una variazione $\Delta\Phi_B$ in $\Delta t$. Trova la f.e.m. media con segno.|A moving magnet causes a change $\Delta\Phi_B$ in $\Delta t$. Find the signed mean emf.|Un imán en movimiento causa una variación $\Delta\Phi_B$ en $\Delta t$. Halla la fem media con signo.`),
 T`\Delta\Phi_B:mWb \Delta{t}:ms`,'18 40;-54 120;84 35;-90 60;33 75;-112 80',T`\mathcal{E}_m:V`,(h,t)=>-h/t,T`-\dfrac{@1}{@2}`)
 magnete()
 serie(2,verso(T`Il magnete si allontana. Dal flusso iniziale, dalla durata e dalla f.e.m. media ricava il flusso finale.|The magnet moves away. From initial flux linkage, duration and mean emf find the final flux linkage.|El imán se aleja. Con el flujo inicial, la duración y la fem media halla el flujo final.`),
 T`\Phi_i:mWb \Delta{t}:ms \mathcal{E}_m:V`,'80 25 1.2;110 60 1.5;45 35 0.6;56 80 0.35;128 40 2.6;66 24 1.25;92 30 1.8',T`\Phi_f:mWb`,(x,t,e)=>x-t*e,T`@1-@2\cdot @3`,
 T`\Phi_f-\Phi_i=-\mathcal E_m\Delta t,\qquad 1\,\mathrm{V\,ms}=1\,\mathrm{mWb}`,
 T`La f.e.m. positiva segnala che il flusso diminuisce. Il calo è $54\,\mathrm{mWb}$. Il flusso finale è ancora positivo, come ci si aspetta con il polo nord rivolto verso la bobina.|Positive emf signals decreasing flux linkage. It drops by $54\,\mathrm{mWb}$. Final linkage is still positive, as expected with the north pole facing the coil.|La fem positiva indica que el flujo disminuye. La caída vale $54\,\mathrm{mWb}$. El flujo final sigue siendo positivo, como corresponde al polo norte frente a la bobina.`)
 fig('Tratto rettilineo del flusso concatenato. P e Q sono gli estremi.|Linear section of the flux linkage graph. P and Q are its ends.|Tramo recto de la gráfica del flujo concatenado. P y Q son los extremos.',{frecce:'0,0,6,0,t;0,0,0,3.8,Φ',linee:'0.9,0.6 4.8,3',etichette:'0.7,1.2,P;5.25,3.2,Q'})
 serie(2,verso(T`Fra i punti $P,Q$ il flusso varia linearmente. Trova la f.e.m. istantanea a metà intervallo.|Between points $P,Q$ flux linkage changes linearly. Find the instantaneous emf midway through the interval.|Entre los puntos $P,Q$ el flujo varía linealmente. Halla la fem instantánea a mitad del intervalo.`),
 T`t_P:s t_Q:s \Phi_P:mWb \Phi_Q:mWb`,'0.5 2 6 24;1.4 3.8 11 47;1.8 4 14 25;0.6 1.8 3 21;2.5 4.5 15 62;1.3 2.9 5 41',T`\mathcal{E}:mV`,(a,b,x,y)=>(x-y)/(b-a),T`\dfrac{@3-@4}{@2-@1}`)
 fig('Flusso concatenato con pendenza crescente nel tempo.|Flux linkage with increasing slope over time.|Flujo concatenado con pendiente creciente en el tiempo.',{frecce:'0,0,6,0,t;0,0,0,3.8,Φ',linee:polilinea(t=>[t,0.15*t+0.1*t*t],0,5)})
 serie(3,verso(T`La legge è $\Phi_B(t)=at^2+bt$ con tempi in secondi. Di quanto differisce la f.e.m. finale dalla media fra zero e $T$? Calcola finale meno media.|The law is $\Phi_B(t)=at^2+bt$ with time in seconds. How much does the final emf differ from the average between zero and $T$? Compute final minus mean.|La ley es $\Phi_B(t)=at^2+bt$ con tiempos en segundos. ¿Cuánto difiere la fem final de la media entre cero y $T$? Calcula final menos media.`),
 'a:mWb/s^2 b:mWb/s T:s','4 2 1.5;6 3.2 2.4;2.5 4 3;3 8 1.8;1.2 5 4;7 2 0.75;3.5 6 2',T`\Delta\mathcal{E}:mV`,(a,b,t)=>-a*t,T`-@1\cdot @3`,
 [T`\mathcal E(T)=-(2aT+b),\qquad \mathcal E_m=-(aT+b)`,T`\Delta\mathcal E=-(2aT+b)+(aT+b)`],
 T`Confronta la pendenza della tangente finale con quella della secante, cambiando segno a entrambe. Il termine lineare scompare. In effetti $-20\,\mathrm{mV}$ meno $-13\,\mathrm{mV}$ dà il valore cercato.|Compare the final tangent slope with the secant slope, reversing both signs. The linear term cancels. Indeed $-20\,\mathrm{mV}$ minus $-13\,\mathrm{mV}$ gives the required value.|Compara la pendiente de la tangente final con la de la secante, cambiando ambos signos. El término lineal se cancela. En efecto $-20\,\mathrm{mV}$ menos $-13\,\mathrm{mV}$ da el valor buscado.`)


 parte('carica','Corrente e carica trasferita|Current and transferred charge|Corriente y carga transferida',['esperienza-due-circuiti','corrente-indotta','corrente-indotta-flusso','carica-indotta','magnete-anello'])
 const anello=()=>fig('Spira chiusa su R. La freccia indica il verso positivo di percorrenza.|Loop closed through R. The arrow shows the positive loop direction.|Espira cerrada por R. La flecha indica el sentido positivo del recorrido.',{linee:'2,2.4 0,2.4 0,0 6,0 6,2.4 4,2.4',poligoni:'2,2.1 4,2.1 4,2.7 2,2.7',etichette:'3,2.4,R',frecce:'1,0,3.8,0'})
 const ohm=con(T`Un circuito vicino fa variare il flusso esterno attraverso una spira chiusa di resistenza costante $R$. Trascura l’autoinduzione. Segni secondo la mano destra.|A nearby circuit changes the external flux through a closed loop of constant resistance $R$. Ignore self-induction. Use right-hand signs.|Un circuito cercano hace variar el flujo externo en una espira cerrada de resistencia constante $R$. Desprecia la autoinducción. Usa los signos de la mano derecha.`)
 anello()
 serie(1,ohm(T`Nota la f.e.m. istantanea, calcola la corrente con segno.|Given the instantaneous emf find the signed current.|Conocida la fem instantánea calcula la corriente con signo.`),
 T`R:\Omega \mathcal{E}:mV`,'8 46;15 -120;24 78;40 -260;32 56;18 -81','i:mA',(r,e)=>e/r,T`\dfrac{@2}{@1}`)
 anello()
 serie(2,ohm(T`Il flusso passa linearmente da $\Phi_i$ a $\Phi_f$ nel tempo indicato. Calcola la corrente in milliampere.|Flux changes linearly from $\Phi_i$ to $\Phi_f$ in the given time. Find current in milliamperes.|El flujo pasa linealmente de $\Phi_i$ a $\Phi_f$ en el tiempo indicado. Halla la corriente en miliamperios.`),
 T`R:\Omega \Phi_i:mWb \Phi_f:mWb \Delta{t}:s`,'10 25 4 0.3;8 5 17 0.6;5 -8 12 0.4;16 -6 -18 0.25;12 9 -3 0.5;25 15 45 0.2;20 16 -8 0.3','i:mA',(r,x,y,t)=>(x-y)/(t*r),T`\dfrac{@2-@3}{@4\cdot @1}`,
 T`Ri=\mathcal E=-\dfrac{\Phi_f-\Phi_i}{\Delta t}`,
 T`La variazione è $-24\,\mathrm{mWb}$ anche se il flusso cambia segno. La f.e.m. costante vale $80\,\mathrm{mV}$. Dividendo per la resistenza si trova una corrente positiva, che contrasta il calo del flusso.|The change is $-24\,\mathrm{mWb}$ even though the flux changes sign. The constant emf is $80\,\mathrm{mV}$. Dividing by resistance gives a positive current opposing the drop in flux.|La variación es $-24\,\mathrm{mWb}$ aunque el flujo cambia de signo. La fem constante vale $80\,\mathrm{mV}$. Al dividir por la resistencia se obtiene una corriente positiva que se opone a la disminución del flujo.`)
 anello()
 serie(2,ohm(T`Da una variazione monotona di flusso ricava il modulo della carica transitata in una sezione.|For a monotonic flux change find the magnitude of the charge passing through a cross section.|Para una variación monótona de flujo halla el módulo de la carga que atraviesa una sección.`),
 T`R:\Omega \Delta\Phi_B:mWb`,'4 -28;15 90;16 -74;12 -51;25 88;8 30','q:mC',(r,h)=>Math.abs(h)/r,T`\dfrac{\left|@2\right|}{@1}`)
 anello()
 serie(3,ohm(T`Il flusso sale da $\Phi_i$ a $\Phi_p$ e poi scende a $\Phi_f$. Trova la somma dei moduli delle cariche transitate nei due tratti.|Flux rises from $\Phi_i$ to $\Phi_p$ and then falls to $\Phi_f$. Find the sum of the magnitudes of charge transferred in both stages.|El flujo sube de $\Phi_i$ a $\Phi_p$ y luego baja a $\Phi_f$. Halla la suma de los módulos de las cargas que pasan en ambas etapas.`),
 T`R:\Omega \Phi_i:mWb \Phi_p:mWb \Phi_f:mWb`,'6 0 24 6;8 10 38 10;20 -15 30 5;12 8 44 14;15 18 42 -3;10 -7 33 12;16 4 52 20','q_{tot}:mC',(r,a,b,c)=>(2*b-a-c)/r,T`\dfrac{2\cdot @3-@2-@4}{@1}`,
 [T`q_1=-\dfrac{\Phi_p-\Phi_i}R,\quad q_2=-\dfrac{\Phi_f-\Phi_p}R`,T`q_{tot}=|q_1|+|q_2|`],
 T`Alla massima lettura si inverte il verso della corrente. Le cariche con segno sono $-3\,\mathrm{mC}$ e $2\,\mathrm{mC}$. Si contano cinque millicoulomb di passaggi, mentre la carica netta vale $-1\,\mathrm{mC}$.|Current reverses at the peak reading. Signed charges are $-3\,\mathrm{mC}$ and $2\,\mathrm{mC}$. Five millicoulombs pass in total while net charge is $-1\,\mathrm{mC}$.|En el máximo se invierte la corriente. Las cargas con signo son $-3\,\mathrm{mC}$ y $2\,\mathrm{mC}$. Pasan cinco miliculombios en total y la carga neta vale $-1\,\mathrm{mC}$.`)


 parte('sbarra','Sbarretta mobile e rotaie|Sliding rod and rails|Barra móvil y raíles',['fem-cinetica','verso-corrente-sbarretta','legge-di-lenz'])
 const rotaie=()=>fig('Campo entrante nel foglio. La sbarra AB si allontana da R.|Field into the page. Rod AB moves away from R.|Campo entrante en la hoja. La barra AB se aleja de R.',{linee:'0,1.8 0,2.4 6,2.4;0,0.6 0,0 6,0;4,0 4,2.4',poligoni:'-0.3,0.6 0.3,0.6 0.3,1.8 -0.3,1.8',etichette:'-0.9,1.2,R;4,-0.5,A;4,2.9,B;1.4,1.2,×;2.5,1.2,×',frecce:'4,1.2,6,1.2,v'})
 const binari=con(T`La sbarra verticale nel disegno, lunga $\ell$, scorre verso destra su rotaie orizzontali in un campo uniforme $B$ entrante. Il circuito ha resistenza totale $R$ e autoinduzione trascurabile.|A rod of length $\ell$, vertical in the diagram, slides right on horizontal rails in a uniform field $B$ into the page. Total circuit resistance is $R$ and self-induction is negligible.|La barra de longitud $\ell$, vertical en el dibujo, se desliza hacia la derecha por raíles horizontales en un campo uniforme $B$ entrante. El circuito tiene resistencia total $R$ y autoinducción despreciable.`)
 rotaie()
 serie(1,binari(T`Alla velocità $v$ calcola la f.e.m. cinetica, positiva da A a B.|At speed $v$ find the motional emf, positive from A to B.|A rapidez $v$ halla la fem de movimiento, positiva de A a B.`),
 T`\ell:m B:T v:m/s`,'0.28 0.4 6;0.35 0.8 3;0.45 0.24 5;0.16 0.65 8;0.72 0.3 2.5;0.55 0.5 4',T`\mathcal{E}:V`,(l,b,v)=>l*b*v,T`@1\cdot @2\cdot @3`)
 rotaie()
 serie(2,binari(T`La velocità è costante. Dalla corrente $I$ misurata verso B ricava la rapidità della sbarra.|Speed is constant. Use current $I$ measured towards B to find rod speed.|La rapidez es constante. A partir de la corriente $I$ medida hacia B halla la rapidez de la barra.`),
 T`\ell:m B:T R:\Omega I:A`,'0.4 0.5 2 0.36;0.2 0.75 1.5 0.25;0.25 0.8 4 0.24;0.3 0.4 0.9 0.72;0.5 0.6 2.4 0.55;0.75 0.4 3 0.38;0.32 0.5 2 0.4','v:m/s',(l,b,r,i)=>i*r/(l*b),T`\dfrac{@3\cdot @4}{@1\cdot @2}`,
 T`RI=\mathcal E=B\ell v`,
 T`La forza magnetica sulle cariche positive punta verso B. La caduta resistiva vale $0{,}8\,\mathrm V$. Il prodotto $0{,}5\cdot0{,}32\cdot5$ conferma lo stesso valore in volt.|Magnetic force on positive charges points towards B. The resistive voltage drop is $0{,}8\,\mathrm V$. The product $0{,}5\cdot0{,}32\cdot5$ confirms the same value in volts.|La fuerza magnética sobre las cargas positivas apunta hacia B. La caída resistiva vale $0{,}8\,\mathrm V$. El producto $0{,}5\cdot0{,}32\cdot5$ confirma el mismo valor en voltios.`)
 rotaie()
 serie(2,binari(T`Dopo uno spostamento $s$ quanto vale la carica passata verso B, anche se la rapidità varia?|After a displacement $s$ how much charge has passed towards B even if speed varies?|Tras un desplazamiento $s$, ¿cuánta carga ha pasado hacia B aunque varíe la rapidez?`),
 T`\ell:m B:T R:\Omega s:m`,'0.3 0.6 2 1.4;0.45 0.4 3 2.8;0.56 0.5 1.4 1.6;0.4 0.75 2.5 3.2;0.2 0.8 1.6 0.75;0.25 0.6 4 2.2','q:C',(l,b,r,d)=>l*b*d/r,T`\dfrac{@1\cdot @2\cdot @4}{@3}`)
 rotaie()
 serie(3,binari(T`L’accelerazione è costante. La corrente media verso B è $i_m$ e la velocità finale è $v_f$. Trova la velocità iniziale.|Acceleration is constant. Mean current towards B is $i_m$ and final velocity is $v_f$. Find the initial velocity.|La aceleración es constante. La corriente media hacia B es $i_m$ y la velocidad final es $v_f$. Halla la velocidad inicial.`),
 T`\ell:m B:T R:\Omega i_m:A v_f:m/s`,'0.5 0.4 2 0.4 6;0.25 0.8 1 0.65 4;0.4 0.75 3 0.38 5;0.3 0.6 1.8 0.65 8;0.2 0.5 2 0.21 3.8;0.4 0.5 1.5 0.6 5.4;0.5 0.6 2.4 0.5 6.5','v_i:m/s',(l,b,r,i,v)=>2*r*i/(b*l)-v,T`\dfrac{2\cdot @3\cdot @4}{@1\cdot @2}-@5`,
 T`i_m=\dfrac{B\ell}{R}v_m,\quad v_m=\dfrac{v_i+v_f}{2}`,
 T`La corrente è proporzionale alla velocità in ogni istante. La velocità media vale $4\,\mathrm{m/s}$. La semisomma fra $1{,}5\,\mathrm{m/s}$ e $6{,}5\,\mathrm{m/s}$ conferma il dato.|Current is proportional to velocity at every instant. Mean velocity is $4\,\mathrm{m/s}$. Averaging $1{,}5\,\mathrm{m/s}$ and $6{,}5\,\mathrm{m/s}$ confirms this value.|La corriente es proporcional a la velocidad en cada instante. La velocidad media vale $4\,\mathrm{m/s}$. El promedio entre $1{,}5\,\mathrm{m/s}$ y $6{,}5\,\mathrm{m/s}$ lo confirma.`)


 parte('freno','Forza frenante e potenza|Braking force and power|Fuerza de frenado y potencia',['lenz-energia','forza-frenante','sbarretta-libera','correnti-foucault','applicazioni-foucault'])
 rotaie()
 serie(1,binari(T`Dalla corrente $I$ trova il modulo della forza magnetica frenante sulla sbarra.|From current $I$ find the magnitude of the magnetic braking force on the rod.|Con la corriente $I$ halla el módulo de la fuerza magnética de frenado en la barra.`),
 T`\ell:m B:T I:A`,'0.5 0.62 0.8;0.3 0.4 1.8;0.75 0.24 2.5;0.4 0.7 0.6;0.18 0.45 1.4;0.22 0.6 2','F:N',(l,b,i)=>l*b*i,T`@1\cdot @2\cdot @3`)
 rotaie()
 serie(2,binari(T`Una forza di trazione mantiene costante la velocità $v$ senza attriti meccanici. Trova la potenza della trazione.|A pull maintains constant speed $v$ with no mechanical friction. Find its power.|Una tracción mantiene la rapidez constante $v$ sin rozamiento mecánico. Halla la potencia de la tracción.`),
 T`\ell:m B:T R:\Omega v:m/s`,'0.6 0.5 2 4;0.4 0.8 1.6 5;0.25 0.4 2.5 3;0.2 0.6 1.2 7;0.5 0.7 3.5 8;0.3 0.5 1.5 6;0.4 0.5 2 6','P:W',(l,b,r,v)=>(b*l*v)**2/r,T`\dfrac{(@1\cdot @2\cdot @4)^2}{@3}`,
 T`I=\dfrac{B\ell v}{R},\quad F=BI\ell,\quad P=Fv`,
 T`La trazione equilibra la forza magnetica. La corrente è $0{,}6\,\mathrm A$. Il controllo energetico dà $RI^2=0{,}72\,\mathrm W$, pari alla potenza meccanica fornita.|The pull balances magnetic force. Current is $0{,}6\,\mathrm A$. The energy check gives $RI^2=0{,}72\,\mathrm W$, equal to the mechanical power supplied.|La tracción equilibra la fuerza magnética. La corriente vale $0{,}6\,\mathrm A$. El control de energía da $RI^2=0{,}72\,\mathrm W$, igual a la potencia mecánica aportada.`)
 fig('Una lastra attraversa una regione di campo magnetico localizzato.|A plate crosses a region of localised magnetic field.|Una placa atraviesa una región de campo magnético localizado.',{poligoni:'0,0 5,0 5,2 0,2',tratteggi:'2.5,-0.5 2.5,2.5 6,2.5 6,-0.5 2.5,-0.5',etichette:'3.2,1.4,×;4.3,1.4,×;3.2,0.6,×;4.3,0.6,×',frecce:'0.3,1,1.8,1,v'})
 serie(2,T`Una lastra conduttrice rallenta da $v_i$ a $v_f$ per sole correnti di Foucault in un campo statico. Dalla massa $m$ ricava il calore prodotto dopo l’estinzione delle correnti, inizialmente nulle.|A conducting plate slows from $v_i$ to $v_f$ solely due to eddy currents in a static field. Use mass $m$ to find heat produced after the initially zero currents die away.|Una placa conductora frena de $v_i$ a $v_f$ solo por corrientes de Foucault en un campo estático. Con la masa $m$ halla el calor producido una vez extinguidas las corrientes, inicialmente nulas.`,
 'm:kg v_i:m/s v_f:m/s','2.4 6 3;0.75 8 5;1.6 7 4;0.45 12 9;3.2 4 1.5;1.25 10 6','Q:J',(m,a,b)=>m*(a*a-b*b)/2,T`\dfrac{@1}{2}(@2^2-@3^2)`)
 rotaie()
 serie(3,binari(T`Una forza orizzontale costante $F$ la trascina senza attriti meccanici. Quale velocità limite raggiunge su rotaie molto lunghe?|A constant horizontal force $F$ pulls it without mechanical friction. What terminal speed does it reach on very long rails?|Una fuerza horizontal constante $F$ tira de ella sin rozamiento mecánico. ¿Qué rapidez límite alcanza en raíles muy largos?`),
 T`\ell:m B:T R:\Omega F:N`,'0.5 0.4 2 0.11;0.4 0.8 1.6 0.32;0.25 0.8 2.5 0.08;0.6 0.5 1.5 0.27;0.5 0.5 1.25 0.35;0.3 0.6 1.8 0.09;0.4 0.75 1.5 0.36','v_{lim}:m/s',(l,b,r,f)=>f*r/(l*b)**2,T`\dfrac{@4\cdot @3}{(@1\cdot @2)^2}`,
 [T`F=B\ell I,\qquad I=\dfrac{B\ell v_{lim}}{R}`,T`F=\dfrac{(B\ell)^2}{R}v_{lim}`],
 T`Al limite l’accelerazione si annulla. Con $v=6\,\mathrm{m/s}$ la corrente vale $1{,}2\,\mathrm A$ e produce un freno di $0{,}36\,\mathrm N$. Una velocità maggiore farebbe prevalere il freno.|At terminal speed acceleration vanishes. At $v=6\,\mathrm{m/s}$ the current is $1{,}2\,\mathrm A$ and produces $0{,}36\,\mathrm N$ of braking force. At higher speed braking would dominate.|A rapidez límite se anula la aceleración. Con $v=6\,\mathrm{m/s}$ la corriente vale $1{,}2\,\mathrm A$ y produce un frenado de $0{,}36\,\mathrm N$. A mayor rapidez dominaría el freno.`)


 parte('circuitazione','Circuitazione del campo indotto|Circulation of the induced field|Circulación del campo inducido',['origine-campo-indotto','campo-elettrico-indotto','campo-indotto-non-conservativo'])
 const anelloE=()=>fig('Cammino circolare orientato in senso antiorario.|Circular path oriented anticlockwise.|Recorrido circular orientado en sentido antihorario.',{cerchi:'0,0,2.4',frecce:'1,2.4,-1,2.4;0,0,2.4,0',etichette:'1.2,-0.5,r;-0.4,-0.4,O'})
 const giro=con('Un campo elettrico indotto ha componente tangenziale costante lungo un cammino circolare fisso. Il verso positivo è antiorario.|An induced electric field has constant tangential component along a fixed circular path. Anticlockwise is positive.|Un campo eléctrico inducido tiene componente tangencial constante en una circunferencia fija. El sentido positivo es antihorario.')
 anelloE()
 serie(1,giro(T`Su un arco di lunghezza $s$ trovi la componente $E_t$. Calcola il lavoro del campo per unità di carica positiva percorrendo l’arco in verso positivo.|On an arc of length $s$ the component is $E_t$. Find the work by the field per unit positive charge along the arc in the positive direction.|En un arco de longitud $s$ la componente es $E_t$. Halla el trabajo del campo por unidad de carga positiva al recorrerlo en sentido positivo.`),
 's:m E_t:V/m','0.45 0.6;0.25 -1.6;0.68 0.45;0.35 -0.8;0.48 -0.32;0.75 0.18',T`\Gamma_s:V`,(s,e)=>s*e,T`@1\cdot @2`)
 anelloE()
 serie(2,giro(T`La circuitazione su un giro è $\Gamma$, costante nel tempo. Una carica $q$ compie $n$ giri nel verso positivo. Calcola il lavoro del campo.|Circulation over one turn is $\Gamma$, constant in time. A charge $q$ makes $n$ turns in the positive direction. Find the work by the field.|La circulación en una vuelta es $\Gamma$, constante en el tiempo. Una carga $q$ da $n$ vueltas en sentido positivo. Halla el trabajo del campo.`),
 T`\Gamma:V q:nC n`,'0.5 9 2;-1.2 4 3;0.24 -5 5;-0.6 -12 4;1.4 3 6;0.75 -8 3;-0.4 6 5','W:nJ',(g,q,n)=>g*q*n,T`@1\cdot @2\cdot @3`,
 T`W_1=q\oint\vec E\cdot d\vec\ell=q\Gamma,\qquad W=n W_1`,
 T`Sul percorso chiuso il lavoro può essere diverso da zero. Ogni giro fornisce $-2{,}4\,\mathrm{nJ}$. Il segno negativo conferma che il campo contrasta il moto di questa carica positiva.|Work around a closed path can be nonzero. Each turn gives $-2{,}4\,\mathrm{nJ}$. The negative sign confirms that the field opposes this positive charge’s motion.|El trabajo en un camino cerrado puede no ser nulo. Cada vuelta aporta $-2{,}4\,\mathrm{nJ}$. El signo negativo confirma que el campo se opone al movimiento de esta carga positiva.`)
 const cilindro=con(T`Un lungo solenoide ideale di raggio $R$ ha campo assiale uniforme all’interno e nullo fuori. Poni $b=\dfrac{dB}{dt}$ positivo per aumento della componente uscente dal foglio. Calcola $E_t$, positivo antiorario, alla distanza $r$ dall’asse.|A long ideal solenoid of radius $R$ has uniform axial field inside and zero field outside. Take $b=\dfrac{dB}{dt}$ positive when the component out of the page increases. Find $E_t$, positive anticlockwise, at distance $r$ from the axis.|Un solenoide ideal largo de radio $R$ tiene campo axial uniforme dentro y nulo fuera. Toma $b=\dfrac{dB}{dt}$ positivo si aumenta la componente saliente de la hoja. Halla $E_t$, positivo en sentido antihorario, a distancia $r$ del eje.`)
 const sezione=(d)=>fig('Il cerchio continuo delimita il campo magnetico. Il tratteggio indica il cammino.|The solid circle bounds the magnetic field. The dashed curve marks the path.|El círculo continuo limita el campo magnético. La curva discontinua indica el recorrido.',{cerchi:'0,0,2',tratteggi:polilinea(t=>[d*Math.cos(t),d*Math.sin(t)],0,Math.PI*2),linee:`0,0 0,2;0,0 ${d},0`,etichette:`-0.55,1.43,R;${d/2},-0.45,r`})
 sezione(1.2)
 serie(2,cilindro(T`Caso interno $r<R$.|Inside case $r<R$.|Caso interior $r<R$.`),
 'R:m r:m b:T/s','0.12 0.06 3;0.16 0.1 -1.6;0.08 0.04 2.5;0.09 0.03 -5;0.15 0.12 0.7;0.2 0.05 -4','E_t:V/m',(R,r,b)=>-r*b/2,T`-\dfrac{@2\cdot @3}{2}`)
 sezione(3.2)
 serie(3,cilindro(T`Caso esterno $r>R$.|Outside case $r>R$.|Caso exterior $r>R$.`),
 'R:m r:m b:T/s','0.12 0.2 1.5;0.08 0.16 -5;0.04 0.1 3.2;0.06 0.09 0.8;0.05 0.125 -2;0.09 0.15 4;0.1 0.25 3','E_t:V/m',(R,r,b)=>-R*R*b/(2*r),T`-\dfrac{@1^2\cdot @3}{2\cdot @2}`,
 [T`\Phi_B=\pi R^2B,\quad \Gamma=-\pi R^2 b`,T`2\pi r E_t=-\pi R^2 b`],
 T`Solo il disco interno contribuisce al flusso. La circuitazione riguarda invece il cammino di raggio maggiore. Il campo è orario. Raddoppiando la distanza si dimezzerebbe il modulo e la circuitazione rimarrebbe invariata.|Only the inner disk contributes to flux. Circulation uses the larger path radius. The field is clockwise. Doubling distance would halve the magnitude, leaving circulation unchanged.|Solo el disco interior contribuye al flujo. La circulación corresponde al recorrido de radio mayor. El campo es horario. Al duplicar la distancia se reduciría a la mitad el módulo sin cambiar la circulación.`)
}

