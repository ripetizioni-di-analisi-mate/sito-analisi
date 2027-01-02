import {fisica} from '../../fisica-scuola.mjs'
import {geometria} from '../../figure-scuola.mjs'
import {serieGuidate} from '../../serie-guidate.mjs'
const t=String.raw
export default b=>{
 const {parte,s}=serieGuidate(b)
 const {figura}=geometria(b)
 parte('coordinate','Coordinate, spostamento e percorso|Coordinates, displacement and distance|Coordenadas, desplazamiento y distancia',
 ['riferimento','posizione-e-traiettoria','spostamento','distanza-percorsa'])
 s(1,'Un ascensore passa dalla quota $x_i$ alla quota $x_f$. Calcola lo spostamento con segno.|A lift moves from height $x_i$ to height $x_f$. Find the signed displacement.|Un ascensor pasa de la cota $x_i$ a la cota $x_f$. Calcula el desplazamiento con signo.',
 'x_i:m x_f:m',i=>[3*(i-2),3*(4-i%4)],t`\Delta{x}:m`,(a,b)=>b-a,'@2-@1',
 'La quota finale si misura rispetto alla stessa origine di quella iniziale. Sottraendo la quota di partenza si ottiene un valore negativo perché la cabina è scesa.|The two heights use the same reference level. Subtracting the starting height gives a negative value because the lift went down.|Ambas cotas se miden desde el mismo origen. Al restar la cota inicial se obtiene un valor negativo porque la cabina ha bajado.')
 s(2,'La nuova origine è il palo di coordinata $c$. Il verso resta invariato. Qual è la nuova coordinata della fermata che prima si trovava in $x$?|The new origin is the post at coordinate $c$. The positive direction stays the same. What is the new coordinate of the stop previously at $x$?|El nuevo origen es el poste de coordenada $c$. Se mantiene el sentido positivo. ¿Qué coordenada tiene ahora la parada que antes estaba en $x$?',
 'c:m x:m',i=>[7*i-18,3*i-7],"x':m",(a,x)=>x-a,'@2-@1')
 b.schema(figura('Il robot cambia verso in B|The robot reverses at B|El robot cambia de sentido en B','','0,-0.5,A;7,-0.5,B;3,-0.5,C;8.5,-0.5,x;3,2.1,1;5,1.1,2',{frecce:'-0.8,0,8.5,0;0,1.65,7,1.65;7,0.65,3,0.65',punti:'0,0;7,0;3,0',tratteggi:'0,0 0,1.65;7,0 7,1.65;3,0 3,0.65'}))
 s(3,'Un robot va da $A$ a $B$ e torna fino a $C$. Cambia verso soltanto in $B$. Quanti metri percorre in tutto?|A robot travels from $A$ to $B$ and back as far as $C$. It reverses only at $B$. How many metres does it travel in all?|Un robot va de $A$ a $B$ y regresa hasta $C$. Solo cambia de sentido en $B$. ¿Cuántos metros recorre en total?',
 'x_A:m x_B:m x_C:m',i=>[i-8,11+3*i,2+i%4],'s:m',(a,b,c)=>b-a+b-c,'(@2-@1)+(@2-@3)',
 'Nel ritorno la coordinata diminuisce. Per la lunghezza del secondo tratto si sottrae la coordinata di arrivo da quella del punto di inversione. Entrambi i tratti contribuiscono con segno positivo.|The coordinate decreases on the way back. To find the length of the second leg, subtract the final coordinate from that of the turning point. Both lengths contribute positively.|En el trayecto de vuelta la coordenada disminuye. Para hallar la longitud del segundo tramo se resta la coordenada final de la del punto de giro. Ambas longitudes se suman con signo positivo.')

 parte('medie','Durata, velocità e rapidità medie|Elapsed time, average velocity and average speed|Duración, velocidad media y rapidez media',
 ['intervallo-di-tempo','velocita-media','rapidita-media'])
 s(1,'Un sensore registra il passaggio della testa di un treno a $t_i$ e della coda a $t_f$. Quanto dura il passaggio?|A sensor detects the front of a train at $t_i$ and the rear at $t_f$. How long does the train take to pass?|Un sensor detecta la cabeza de un tren en $t_i$ y la cola en $t_f$. ¿Cuánto tarda en pasar el tren?',
 't_i:s t_f:s',i=>[9+3*i,14+4*i],t`\Delta{t}:s`,(a,b)=>b-a,'@2-@1',
 'Il cronometro era già in funzione quando è arrivata la testa del treno. Sottraendo la prima lettura dalla seconda si isola il tempo del passaggio.|The stopwatch was already running when the front arrived. Subtracting the first reading from the second gives the time the train took to pass.|El cronómetro ya estaba en marcha cuando llegó la cabeza del tren. Restar la primera lectura de la segunda da el tiempo de paso.')
 s(2,t`Un pattinatore va da $x_i$ a $x_f$ nel tempo $\Delta t$. Trova la velocità media con segno.|A skater moves from $x_i$ to $x_f$ in time $\Delta t$. Find the signed average velocity.|Un patinador pasa de $x_i$ a $x_f$ en un tiempo $\Delta t$. Halla la velocidad media con signo.`,
 t`x_i:m x_f:m \Delta{t}:s`,i=>[9+i,9+i+(-1)**i*(2+i%3)*(4+i),4+i],'v_m:m/s',(x,y,d)=>(y-x)/d,t`\frac{@2-@1}{@3}`)
 s(3,t`Un corriere in bicicletta percorre la distanza $d$ all’andata e la stessa al ritorno. I due tratti durano $t_1,t_2$. Fra i due si ferma per $\tau$. Trova la rapidità media complessiva.|A cycle courier rides a distance $d$ each way. The two legs take $t_1,t_2$ with a stop of duration $\tau$ in between. Find the overall average speed.|Un repartidor en bicicleta recorre una distancia $d$ a la ida y la misma a la vuelta. Los tramos duran $t_1,t_2$ y entre ellos se detiene durante $\tau$. Halla la rapidez media total.`,
 t`d:m t_1:s t_2:s \tau:s`,i=>[180+30*i,36+4*i,44+5*i,10+6*i],'u_m:m/s',(d,a,b,c)=>2*d/(a+b+c),t`\frac{2\cdot @1}{@2+@3+@4}`,
 'La distanza del giro è il doppio di quella di andata. La sosta aumenta il tempo totale anche se il corriere resta fermo. Lo spostamento complessivo è nullo e quindi la velocità media è zero.|The round trip is twice as long as the outward leg. The stop adds to the total time even though the courier is stationary. The net displacement is zero, so the average velocity is zero.|La distancia total es el doble de la de ida. La parada aumenta el tiempo total aunque el repartidor esté quieto. El desplazamiento total es nulo y por tanto la velocidad media es cero.')

 parte('unita','Velocità in unità diverse|Velocity in different units|Velocidad en distintas unidades',['conversione-velocita','moto-uniforme'])
 s(1,t`Esprimi in $\mathrm{m/s}$ la velocità indicata dal tachimetro.|Express the speedometer reading in $\mathrm{m/s}$.|Expresa en $\mathrm{m/s}$ la velocidad indicada por el velocímetro.`,
 t`v_{\mathrm{km/h}}:km/h`,i=>[27+9*i],t`v_{\mathrm{m/s}}:m/s`,v=>v/3.6,t`\frac{@1}{3{,}6}`,
 'Un chilometro equivale a mille metri e un’ora a 3600 secondi. Moltiplicare per il rapporto tra questi due numeri equivale a dividere per 3,6.|One kilometre is a thousand metres and one hour is 3600 seconds. Multiplying by the ratio of these numbers is equivalent to dividing by 3.6.|Un kilómetro equivale a mil metros y una hora a 3600 segundos. Multiplicar por el cociente de estos números equivale a dividir por 3,6.')
 s(2,'Un motoscafo percorre $s$ nel tempo $t$ a velocità costante. Quanti chilometri percorrerebbe in un’ora?|A motorboat covers $s$ in time $t$ at constant speed. How many kilometres would it cover in one hour?|Una lancha recorre $s$ en el tiempo $t$ a velocidad constante. ¿Cuántos kilómetros recorrería en una hora?',
 's:m t:s',i=>[(8+i)*(21+i),21+i],'d:km',(d,v)=>3.6*d/v,t`\frac{@1}{@2}\cdot 3{,}6`)
 s(3,'Un treno lungo $L$ attraversa una galleria lunga $D$ a velocità costante. Quanto tempo passa fra l’ingresso della testa e l’uscita della coda?|A train of length $L$ crosses a tunnel of length $D$ at constant speed. How long elapses from the front entering to the rear leaving?|Un tren de longitud $L$ atraviesa un túnel de longitud $D$ a velocidad constante. ¿Cuánto tiempo pasa desde que entra la cabeza hasta que sale la cola?',
 'L:m D:m v:km/h',i=>[125+5*i,375+40*i,72+9*i],'t:s',(l,d,v)=>(d+l)*3.6/v,t`\frac{(@1+@2)\cdot 3{,}6}{@3}`,
 'Quando la coda esce, la testa è già oltre la galleria di una lunghezza del treno. Si divide quindi la somma delle lunghezze per la velocità espressa in metri al secondo.|When the rear leaves, the front is already one train length beyond the tunnel. Divide the sum of the lengths by the speed in metres per second.|Cuando sale la cola, la cabeza ya está una longitud de tren más allá del túnel. Se divide la suma de las longitudes por la velocidad en metros por segundo.')

 parte('orario','La posizione a un dato istante|Position at a given time|Posición en un instante dado',['moto-uniforme','legge-oraria','tempo-di-arrivo'])
 s(1,'Un carrello parte da $x_0$ all’istante zero con velocità costante $v$. Dove si trova a $t$?|A cart starts at $x_0$ at time zero with constant velocity $v$. Where is it at $t$?|Un carrito parte de $x_0$ en el instante cero con velocidad constante $v$. ¿Dónde se encuentra en $t$?',
 'x_0:m v:m/s t:s',i=>[14-i,i%2?3:-2,3+i],'x:m',(x,v,d)=>x+v*d,t`@1+@2\cdot @3`,
 'Il prodotto della velocità per la durata dà lo spostamento. Si somma questo valore con il suo segno alla coordinata iniziale. Una posizione negativa indica che il carrello ha oltrepassato l’origine.|Velocity times elapsed time gives displacement. Add this signed value to the initial coordinate. A negative position here means the cart has passed the origin.|El producto de la velocidad por la duración da el desplazamiento. Se suma este valor con su signo a la coordenada inicial. La posición negativa indica aquí que el carrito ha pasado el origen.')
 s(2,'Una sonda si muove con velocità costante $v$. All’istante $t$ occupa la posizione $x$. Da dove è partita all’istante zero?|A probe moves with constant velocity $v$. At time $t$ its position is $x$. Where did it start at time zero?|Una sonda se mueve con velocidad constante $v$. En el instante $t$ ocupa la posición $x$. ¿De dónde partió en el instante cero?',
 'x:m v:m/s t:s',i=>[27-5*i,(-1)**i*(2+i%3),5+i],'x_0:m',(x,v,d)=>x-v*d,t`@1-@2\cdot @3`)
 s(3,'Un punto luminoso è in $x_0$ quando il cronometro segna $t_0$. Con velocità costante $v$ raggiunge $x_f$. Qual è la lettura finale del cronometro?|A light spot is at $x_0$ when the stopwatch reads $t_0$. Moving at constant velocity $v$, it reaches $x_f$. What is the final stopwatch reading?|Un punto luminoso está en $x_0$ cuando el cronómetro marca $t_0$. Con velocidad constante $v$ llega a $x_f$. ¿Qué marca el cronómetro al final?',
 'x_0:m t_0:s v:m/s x_f:m',i=>[30+i,4+i,-2-i%3,30+i-(2+i%3)*(8+i)],'t_f:s',(x,a,v,y)=>a+(y-x)/v,t`@2+\frac{@4-@1}{@3}`,
 'La coordinata diminuisce. Sia lo spostamento sia la velocità sono negativi e il loro rapporto è una durata positiva. A questa durata si aggiunge la lettura iniziale.|The coordinate decreases. Both displacement and velocity are negative, so their ratio gives a positive duration. Add the initial reading to this duration.|La coordenada disminuye. El desplazamiento y la velocidad son negativos, por lo que su cociente da una duración positiva. A esta duración se suma la lectura inicial.')

 parte('pendenza','Pendenza e intercetta del grafico orario|Slope and intercept of a position–time graph|Pendiente y ordenada en el origen de la gráfica posición-tiempo',['grafico-orario','legge-oraria'])
 s(1,'Una retta nel grafico posizione-tempo passa da $x_A$ a $x_B$ in un intervallo $T$. Calcola la pendenza.|A straight line on a position–time graph goes from $x_A$ to $x_B$ over an interval $T$. Find its slope.|Una recta en la gráfica posición-tiempo pasa de $x_A$ a $x_B$ en un intervalo $T$. Calcula su pendiente.',
 'x_A:m x_B:m T:s',i=>[7+i,7+i+(3-i)*(2+i),2+i],'v:m/s',(x,y,d)=>(y-x)/d,t`\frac{@2-@1}{@3}`,
 'Il tempo cresce verso destra. Se la posizione diminuisce, la retta è decrescente. Il segno negativo della pendenza indica il verso del moto.|Time increases to the right. When position decreases, the line slopes downwards. The negative slope gives the direction of motion.|El tiempo aumenta hacia la derecha. Si la posición disminuye, la recta es decreciente. El signo negativo de la pendiente indica el sentido del movimiento.')
 s(2,'Sul grafico orario il segmento fra $t_A$ e $t_B$ è orizzontale. Prima di $t_A$ il punto avanza con velocità costante $v$ a partire da $t=0$. Quale distanza percorre fino a $t_B$?|The position–time graph is horizontal between $t_A$ and $t_B$. Before $t_A$ the point moves forwards at constant speed $v$ from $t=0$. How far does it travel by $t_B$?|La gráfica posición-tiempo es horizontal entre $t_A$ y $t_B$. Antes de $t_A$ el punto avanza con velocidad constante $v$ desde $t=0$. ¿Qué distancia recorre hasta $t_B$?',
 't_A:s t_B:s v:m/s',i=>[6+i,9+2*i,1.5+i%3],'s:m',(a,b,v)=>v*a,t`@3\cdot @1`)
 s(3,'La retta del moto passa per le posizioni $x_A,x_B$ agli istanti $t_A,t_B$. A quale quota $x_0$ taglia l’asse verticale del grafico orario?|A straight position–time line passes through positions $x_A,x_B$ at times $t_A,t_B$. Find its vertical intercept $x_0$.|La recta del movimiento pasa por las posiciones $x_A,x_B$ en los instantes $t_A,t_B$. ¿Cuál es la ordenada en el origen $x_0$?',
 't_A:s x_A:m t_B:s x_B:m',i=>[2+i,11+i,6+i,11+i+4*(i-4)],'x_0:m',(a,x,b,y)=>x-a*(y-x)/(b-a),t`@2-@1\cdot\frac{@4-@2}{@3-@1}`,
 'Il rapporto fra la variazione di posizione e la durata dà la pendenza della retta. Per risalire al tempo zero si sottrae alla prima posizione lo spostamento compiuto fino a quel punto.|The change in position divided by the time interval gives the slope. To go back to time zero, subtract the displacement up to the first point from its position.|El cociente entre la variación de posición y la duración da la pendiente. Para volver al instante cero se resta de la primera posición el desplazamiento acumulado hasta ese punto.')

 parte('incontri','Incontri e inseguimenti|Meeting and catching up|Encuentros y alcances',['incontro','partenza-ritardata'])
 b.schema(figura('I pattinatori si avvicinano|The skaters approach each other|Los patinadores se acercan','0,0 7,0','0,-0.5,A;7,-0.5,B;1.4,1.65,u_A;5.6,1.65,u_B;3.5,-0.5,d',{punti:'0,0;7,0',frecce:'0,1,2.5,1;7,1,4.5,1',tratteggi:'0,0 0,1;7,0 7,1'}))
 s(1,'Due pattinatori distanti $d$ si vengono incontro a rapidità costanti $u_A,u_B$. Dopo quanto tempo si incontrano?|Two skaters initially $d$ apart move towards each other at constant speeds $u_A,u_B$. When do they meet?|Dos patinadores separados por $d$ se acercan con rapideces constantes $u_A,u_B$. ¿Cuánto tardan en encontrarse?',
 'd:m u_A:m/s u_B:m/s',i=>[(5+i%3)*(7+i),2+i%3,3],'t:s',(d,a,b)=>d/(a+b),t`\frac{@1}{@2+@3}`,
 'A ogni secondo entrambi i pattinatori riducono la distanza che li separa. La somma delle due rapidità misura di quanto si riduce la distanza in un secondo.|Both skaters reduce the gap every second. The sum of their speeds tells us how much the gap shrinks in one second.|Cada segundo ambos patinadores reducen la distancia que los separa. La suma de sus rapideces mide cuánto disminuye la distancia en un segundo.')
 s(2,'Due ciclisti procedono nello stesso verso a velocità costanti. Il ciclista $A$ è avanti di $d$. Quanto impiega $B$ a raggiungerlo?|Two cyclists ride in the same direction at constant speeds. Cyclist $A$ is $d$ ahead. How long does $B$ take to catch up?|Dos ciclistas avanzan en el mismo sentido a velocidades constantes. El ciclista $A$ lleva una ventaja $d$. ¿Cuánto tarda $B$ en alcanzarlo?',
 'd:m v_A:m/s v_B:m/s',i=>[(11+i)*(2+i%3),4+i%2,6+i%2+i%3],'t:s',(d,a,b)=>d/(b-a),t`\frac{@1}{@3-@2}`)
 s(3,t`Due corridori partono dalla stessa linea e corrono nello stesso verso a velocità costanti. $B$ parte con ritardo $\tau$. A quale distanza dalla linea raggiunge $A$?|Two runners set off from the same line in the same direction at constant speeds. $B$ starts $\tau$ later. How far from the line does the second runner catch $A$?|Dos corredores parten de la misma línea en el mismo sentido a velocidades constantes. $B$ sale con un retraso $\tau$. ¿A qué distancia de la línea alcanza a $A$?`,
 t`v_A:m/s v_B:m/s \tau:s`,i=>[3+i%2,5+i%2+i%3,6+2*i],'x:m',(a,b,d)=>b*a*d/(b-a),t`@2\cdot\frac{@1\cdot @3}{@2-@1}`,
 t`Alla partenza di $B$, il vantaggio di $A$ è $v_A\tau$. Dividendo il vantaggio per la differenza di velocità si ottiene il tempo di corsa di $B$. Moltiplicandolo per $v_B$ si trova il punto di incontro.|When $B$ starts, $A$ has a lead of $v_A\tau$. Dividing this lead by the speed difference gives the running time of $B$. Multiplying by $v_B$ gives the meeting position.|Cuando sale $B$, la ventaja de $A$ es $v_A\tau$. Al dividir la ventaja por la diferencia de velocidades se obtiene el tiempo de carrera de $B$. Multiplicando por $v_B$ se halla el punto de encuentro.`)
 graficiOrari(b)
}

function graficiOrari(b){
 const {parte,F,num,s,misure,righe}=fisica(b),T=String.raw
 const fig=(tit,{linee='',etichette='',...extra})=>b.schema(F(tit,linee,etichette,extra))
 
 function serie(l,t,campi,casi,uscita,calcolo,formula,legge,nota){
  const nomi=campi.split(' ').map(c=>c.split(':')[0])
  const [q,u]=uscita.split(':')
  const dati=casi.split(';').map(r=>r.split(' ').map(Number))
  const valori=dati.at(-1)
  const lett=q+'='+formula.replaceAll('9{,}81','g').replace(/@(\d)/g,(_,n)=>nomi[n-1])
  const numeri=formula.replace(/@(\d)/g,(_,n)=>valori[n-1]<0?'('+num(valori[n-1])+')':num(valori[n-1]))
  const sost=q+'='+T`\left(${numeri}\right)`+(u==='%'?T`\,\%`:u?T`\,\mathrm{${u}}`:'')
  s(l,t,dati,(...z)=>{
   const r=misure(uscita,calcolo(...z))
   const esempio=z.every((x,j)=>x===valori[j])&&Boolean(nota)
   return [misure(campi,...z),esempio?r:righe(lett,r)]
  },nota?[...[legge].flat(),lett,sost]:null,nota)
 }

 parte('grafici','Leggere il grafico posizione-tempo|Reading a position–time graph|Leer la gráfica posición-tiempo',['grafico-orario','velocita-media','rapidita-media'])
 const assi=(tit,curva,extra={})=>fig(tit,{linee:curva,frecce:'0,0,9,0;0,0,0,6.6',etichette:'9,-0.5,t;-0.5,6.5,x',...extra})
 assi('Posizione costante fra A e B|Constant position from A to B|Posición constante entre A y B','1,3 7,3;-0.16,1 0.16,1;-0.16,2 0.16,2;-0.16,3 0.16,3',{tratteggi:'0,3 1,3;1,3 1,0;7,3 7,0',etichette:'9,-0.5,t;-0.5,6.5,x;1,3.55,A;7,3.55,B;-0.5,3,3;0,-0.5,0'})
 serie(1,T`Il tratto orizzontale è a tre divisioni sopra lo zero dell’asse posizione. Ogni divisione vale $c$ metri. Quale posizione mantiene l’oggetto?|The horizontal segment lies three divisions above zero on the position axis. Each division represents $c$ metres. What position does the object maintain?|El tramo horizontal se encuentra tres divisiones por encima del cero del eje de posición. Cada división representa $c$ metros. ¿Qué posición mantiene el objeto?`,
 'c:m','2.5;4;6;7.5;12;15','x:m',x=>3*x,T`3\cdot @1`)
 assi('Una retta discendente da A a B|A line descending from A to B|Una recta descendente de A a B','1,5 7,2',{tratteggi:'1,5 1,0;7,2 7,0;1,5 0,5;7,2 0,2',etichette:'9,-0.5,t;-0.5,6.5,x;1.4,5.55,A;7.5,2.4,B;1,-0.6,t_A;7,-0.6,t_B;-0.6,5,x_A;-0.6,2,x_B'})
 serie(2,T`Leggi le coordinate dei due punti della retta dai dati. Calcola la pendenza, cioè la velocità del moto.|Use the given coordinates of the two points on the line. Find the slope, which is the velocity.|Usa las coordenadas dadas de los dos puntos de la recta. Calcula la pendiente, que es la velocidad.`,
 't_A:s x_A:m t_B:s x_B:m','2 24 6 10;1 17 9 5;4 34 10 16;5 40 15 15;3 29 7 11;6 36 16 24;3 32 11 12','v:m/s',(a,x,c,y)=>(y-x)/(c-a),T`\dfrac{@4-@2}{@3-@1}`,
 [T`\Delta t=11-3=8\,\mathrm s`,T`\Delta x=12-32=-20\,\mathrm m`],
 T`Sottrai la lettura iniziale da quella finale su ciascun asse. In otto secondi la posizione cala di venti metri. Dividendo ottieni una pendenza negativa, come suggerisce la retta discendente.|Subtract the starting reading from the final reading on each axis. Position falls twenty metres in eight seconds. Division gives a negative slope, as the descending line suggests.|Resta la lectura inicial de la final en cada eje. La posición disminuye veinte metros en ocho segundos. La división da una pendiente negativa, como sugiere la recta descendente.`)
 assi('Un tratto in moto seguito da una sosta|Motion followed by a stop|Movimiento seguido de una parada','0,0 4,4 8,4',{tratteggi:'4,4 4,0;8,4 8,0',etichette:'9,-0.5,t;-0.5,6.5,x;4,-0.6,t_1;8,-0.6,t_2;0,-0.5,0'})
 serie(2,T`Sul grafico il punto parte dall’origine e si muove a velocità $v$ fino a $t_1$, poi resta fermo fino a $t_2$. Trova la velocità media dall’inizio alla fine.|The graph starts at the origin. The object moves at velocity $v$ until $t_1$ and stays still until $t_2$. Find the average velocity over the whole time.|El gráfico parte del origen. El móvil avanza a velocidad $v$ hasta $t_1$ y queda parado hasta $t_2$. Halla la velocidad media en todo el intervalo.`,
 'v:m/s t_1:s t_2:s','3 6 10;4 9 15;1.5 8 12;5 12 20;2.4 15 24;3.5 14 25','v_m:m/s',(v,t,u)=>v*t/u,T`\dfrac{@1\cdot @2}{@3}`)
 assi('Andata, sosta e rientro parziale|Outward trip, stop and partial return|Ida, parada y vuelta parcial','0,0 3,5 5,5 8,2',{tratteggi:'0,5 3,5;8,2 0,2;8,2 8,0',etichette:'9,-0.5,t;-0.5,6.5,x;-0.6,5,H;-0.6,2,h;8,-0.6,T;0,-0.5,0'})
 serie(3,T`La posizione va da zero ad $H$, resta costante e scende a $h$. L’intero moto dura $T$. Calcola la rapidità media includendo la sosta.|Position rises from zero to $H$, remains constant and falls to $h$. The trip lasts $T$. Find average speed including the stop.|La posición pasa de cero a $H$, permanece constante y baja a $h$. El viaje dura $T$. Calcula la rapidez media incluyendo la parada.`,
 'H:m h:m T:s','24 8 25;36 12 40;48 16 50;50 25 60;72 24 80;40 15 50;45 15 50','u_m:m/s',(x,y,t)=>(2*x-y)/t,T`\dfrac{2\cdot @1-@2}{@3}`,
 [T`s_1=45\,\mathrm m,\qquad s_2=45-15=30\,\mathrm m`,T`s=45+30=75\,\mathrm m`],
 T`Il tratto orizzontale aggiunge tempo ma nessuna distanza. Il tratto discendente aggiunge trenta metri di cammino. Dividi i 75 metri totali per cinquanta secondi. Moltiplicando la risposta per cinquanta ritrovi 75.|The horizontal segment adds time but no distance. The descending segment adds thirty metres of travel. Divide the total 75 metres by fifty seconds. Multiply your answer by fifty to recover 75.|El tramo horizontal añade tiempo sin distancia. El tramo descendente añade treinta metros de recorrido. Divide los 75 metros totales por cincuenta segundos. Al multiplicar la respuesta por cincuenta recuperas 75.`)
}
