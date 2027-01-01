import {fisica} from '../../fisica-scuola.mjs'
import {geometria} from '../../figure-scuola.mjs'
import {serieGuidate} from '../../serie-guidate.mjs'
const t=String.raw
export default b=>{
 const {parte,s}=serieGuidate(b)
 const {figura}=geometria(b)
 parte('variazioni','Variazioni di velocità|Changes in velocity|Variaciones de velocidad',['accelerazione-media','segni'])
 s(1,'Un carrello passa dalla velocità $v_i$ a $v_f$. Calcola la variazione con segno.|A cart changes velocity from $v_i$ to $v_f$. Find the signed change.|Un carrito cambia de velocidad de $v_i$ a $v_f$. Halla la variación con signo.',
 'v_i:m/s v_f:m/s',i=>[i-6,9-2*i],t`\Delta{v}:m/s`,(u,v)=>v-u,'@2-@1',
 'La variazione si calcola sottraendo il valore iniziale da quello finale. Il segno indica in quale verso è cambiata la velocità.|Subtract the initial value from the final one. The sign gives the direction of the change in velocity.|Se resta el valor inicial del final. El signo indica el sentido de la variación de velocidad.')
 s(2,'La cabina di un montacarichi scende sempre più rapidamente. L’asse è orientato verso l’alto. Calcola l’accelerazione media nell’intervallo $T$.|A goods lift moves downwards at increasing speed. Take upwards as positive. Find its average acceleration over time $T$.|La cabina de un montacargas baja cada vez más deprisa. El eje positivo apunta hacia arriba. Calcula la aceleración media en el intervalo $T$.',
 'v_i:m/s v_f:m/s T:s',i=>[-0.2*(1+i%3),-0.2*(1+i%3)-(2+i)*0.25,2+i%4],'a_m:m/s^2',(u,v,d)=>(v-u)/d,t`\frac{@2-@1}{@3}`)
 s(3,'Due rilevamenti di velocità $v_A,v_B$ sono eseguiti agli istanti $t_A,t_B$. Calcola l’accelerazione media in unità SI.|Velocity readings $v_A,v_B$ are taken at times $t_A,t_B$. Find the average acceleration in SI units.|Se registran las velocidades $v_A,v_B$ en los instantes $t_A,t_B$. Halla la aceleración media en unidades del SI.',
 'v_A:km/h v_B:km/h t_A:s t_B:s',i=>[81+9*(i%4),9+9*(i%5),5+i,9+2*i],'a_m:m/s^2',(u,v,a,b)=>(v-u)/(3.6*(b-a)),t`\frac{@2-@1}{3{,}6\cdot(@4-@3)}`,
 'La differenza delle velocità si divide per 3,6 per esprimerla in metri al secondo. La durata è la differenza delle due letture del cronometro. Il rapporto è negativo perché la velocità è diminuita.|Divide the velocity difference by 3.6 to express it in metres per second. The elapsed time is the difference between the stopwatch readings. The ratio is negative because the velocity decreased.|La diferencia de velocidades se divide por 3,6 para expresarla en metros por segundo. La duración es la diferencia entre las lecturas del cronómetro. El cociente es negativo porque la velocidad ha disminuido.')

 parte('velocita','Velocità con accelerazione costante|Velocity under constant acceleration|Velocidad con aceleración constante',['accelerazione-costante','tempo-da-velocita','segni'])
 s(1,'Un corpo si muove con accelerazione costante $a$. Calcola la velocità dopo un tempo $t$.|A body moves with constant acceleration $a$. Find its velocity after time $t$.|Un cuerpo se mueve con aceleración constante $a$. Calcula su velocidad al cabo de un tiempo $t$.',
 'v_0:m/s a:m/s^2 t:s',i=>[3+i,i%2?1.5:-2,2+i],'v:m/s',(v,a,d)=>v+a*d,t`@1+@2\cdot @3`,
 'L’accelerazione moltiplicata per il tempo dà la variazione di velocità. In questo caso la variazione è negativa e supera in modulo la velocità iniziale. Il moto ha quindi cambiato verso.|Acceleration times time gives the change in velocity. Here the change is negative and its magnitude exceeds the initial speed. The body has therefore reversed direction.|El producto de la aceleración por el tiempo da la variación de velocidad. Aquí la variación es negativa y su módulo supera la rapidez inicial. Por tanto, el cuerpo ha cambiado de sentido.')
 s(2,'Quanto impiega una slitta con accelerazione costante $a$ per passare da $v_0$ a $v$?|How long does a sled with constant acceleration $a$ take to change velocity from $v_0$ to $v$?|¿Cuánto tarda un trineo con aceleración constante $a$ en pasar de $v_0$ a $v$?',
 'v_0:m/s v:m/s a:m/s^2',i=>[7+i,7+i+(-1)**i*(2+i),(-1)**i*(1+i%3)],'t:s',(u,v,a)=>(v-u)/a,t`\frac{@2-@1}{@3}`)
 s(3,'All’istante $t_f$ un convoglio ha velocità $v_f$. L’accelerazione è costante da $t_i$. Qual era la velocità a $t_i$?|At time $t_f$ a train has velocity $v_f$. Its acceleration has been constant since $t_i$. What was its velocity at $t_i$?|En el instante $t_f$ un tren tiene velocidad $v_f$. La aceleración es constante desde $t_i$. ¿Qué velocidad tenía en $t_i$?',
 'v_f:m/s a:m/s^2 t_i:s t_f:s',i=>[21+i,0.5*(i%3+1),8+i,12+2*i],'v_i:m/s',(v,a,c,d)=>v-a*(d-c),t`@1-@2\cdot(@4-@3)`,
 'L’accelerazione agisce solo per la durata compresa fra i due istanti considerati. Si sottrae la variazione accumulata in quel tempo dalla velocità finale.|The relevant duration is the difference between the two times. Subtract the change accumulated over this interval from the final velocity.|La duración relevante es la diferencia entre los dos instantes. Se resta de la velocidad final la variación acumulada en ese intervalo.')

 parte('spazio','Posizione, aree e spostamento|Position, areas and displacement|Posición, áreas y desplazamiento',['legge-oraria','area-grafico','velocita-spostamento'])
 s(1,'Il grafico velocità-tempo è un segmento che unisce $v_0$ a $v_f$ in un tempo $T$. Calcola lo spostamento con segno.|The velocity–time graph is a straight segment from $v_0$ to $v_f$ over time $T$. Find the signed displacement.|La gráfica velocidad-tiempo es un segmento que une $v_0$ con $v_f$ en un tiempo $T$. Calcula el desplazamiento con signo.',
 'v_0:m/s v_f:m/s T:s',i=>[4+i,6-3*i,2+i%5],t`\Delta{x}:m`,(u,v,d)=>(u+v)*d/2,t`\frac{@1+@2}{2}\cdot @3`,
 'La velocità varia linearmente, quindi la media dei valori estremi è la velocità media. Moltiplicandola per la durata si ottiene l’area con segno. Il contributo sotto l’asse del tempo è negativo.|Velocity varies linearly, so the mean of the endpoint values is the average velocity. Multiplying it by the duration gives the signed area. The part below the time axis contributes negatively.|La velocidad varía linealmente, por lo que la media de los valores extremos es la velocidad media. Su producto por la duración da el área con signo. La parte bajo el eje del tiempo aporta un valor negativo.')
 s(2,'Con accelerazione costante $a$, quale posizione raggiunge il corpo dopo il tempo $t$?|With constant acceleration $a$, what is the position of the body after time $t$?|Con aceleración constante $a$, ¿qué posición ocupa el cuerpo después del tiempo $t$?',
 'x_0:m v_0:m/s a:m/s^2 t:s',i=>[2*i-5,3+i%4,(-1)**i*(1+i%3),2+i],'x:m',(x,v,a,d)=>x+v*d+a*d*d/2,t`@1+@2\cdot @4+\frac{@3\cdot @4^2}{2}`)
 s(3,'Un veicolo passa da $v_0$ a $v_f$ con accelerazione costante $a$. Trova lo spostamento senza calcolare la durata.|A vehicle changes velocity from $v_0$ to $v_f$ with constant acceleration $a$. Find the displacement without computing the time.|Un vehículo pasa de $v_0$ a $v_f$ con aceleración constante $a$. Halla el desplazamiento sin calcular la duración.',
 'v_0:m/s v_f:m/s a:m/s^2',i=>[7+i,i%2?3+i:15+2*i,i%2?-2:1+i%3],t`\Delta{x}:m`,(u,v,a)=>(v*v-u*u)/(2*a),t`\frac{@2^2-@1^2}{2\cdot @3}`,
 t`Con accelerazione costante vale $v_f^2-v_0^2=2a\Delta x$. Dividendo per il doppio dell’accelerazione si ricava lo spostamento.|For constant acceleration, $v_f^2-v_0^2=2a\Delta x$. Divide by twice the acceleration to isolate displacement.|Con aceleración constante se cumple $v_f^2-v_0^2=2a\Delta x$. Al dividir por el doble de la aceleración se obtiene el desplazamiento.`)

 parte('arresto','Dalla reazione all’arresto|From reaction to rest|Desde la reacción hasta la parada',['frenata','tempo-da-velocita','velocita-spostamento'])
 b.schema(figura('La velocità scende a zero al tempo T|Velocity falls to zero at time T|La velocidad se reduce a cero en el instante T','0,3 5,0','-0.55,3,v₀;5,-0.55,T;6.25,0.45,t;0.4,4,v',{frecce:'0,0,6.25,0;0,0,0,4',punti:'0,3;5,0'}))
 s(1,'Un veicolo frena con accelerazione costante $a$ fino a fermarsi. Quanto dura la frenata?|A vehicle brakes with constant acceleration $a$ until it stops. How long does braking take?|Un vehículo frena con aceleración constante $a$ hasta detenerse. ¿Cuánto dura la frenada?',
 'v_0:m/s a:m/s^2',i=>[(3+i%4)*(2+i%5),-(3+i%4)],'T:s',(v,a)=>-v/a,t`-\frac{@1}{@2}`,
 'All’arresto la velocità finale è zero. La variazione di velocità è l’opposto della velocità iniziale. Dividendola per l’accelerazione negativa si trova una durata positiva.|The final velocity is zero at rest. The change in velocity is the negative of the initial velocity. Dividing by the negative acceleration gives a positive time.|Al detenerse, la velocidad final es cero. La variación de velocidad es la opuesta a la velocidad inicial. Al dividirla por la aceleración negativa se obtiene una duración positiva.')
 s(2,'Quale accelerazione costante permette a un carrello di arrestarsi esattamente dopo una distanza $s$ nel verso positivo?|What constant acceleration makes a cart stop after travelling exactly $s$ in the positive direction?|¿Con qué aceleración constante se detiene un carrito tras recorrer exactamente $s$ en el sentido positivo?',
 'v_0:m/s s:m',i=>[4+i,(4+i)*(3+i%3)],'a:m/s^2',(v,d)=>-v*v/(2*d),t`-\frac{@1^2}{2\cdot @2}`)
 s(3,t`Un’auto mantiene la velocità $v_0$ per il tempo di reazione $\tau$, poi frena con accelerazione costante $a$ fino all’arresto. Calcola la distanza totale.|A car maintains speed $v_0$ for the reaction time $\tau$, then brakes with constant acceleration $a$ until it stops. Find the total distance.|Un coche mantiene la velocidad $v_0$ durante el tiempo de reacción $\tau$ y luego frena con aceleración constante $a$ hasta detenerse. Calcula la distancia total.`,
 t`v_0:m/s \tau:s a:m/s^2`,i=>[12+2*i,(6+i%5)/10,-4-i%4],'s:m',(v,d,a)=>v*d-v*v/(2*a),t`@1\cdot @2-\frac{@1^2}{2\cdot @3}`,
 'Nel primo tratto il moto è uniforme. Nel secondo la velocità scende a zero. Poiché l’accelerazione è negativa, il termine di frenata aggiunge una distanza positiva a quella di reazione.|Motion is uniform during the first stage. In the second stage the speed falls to zero. Since acceleration is negative, the braking term adds a positive distance to the reaction distance.|En el primer tramo el movimiento es uniforme. En el segundo la velocidad disminuye hasta cero. Como la aceleración es negativa, el término de frenada suma una distancia positiva a la de reacción.')

 parte('caduta','La caduta da fermo|Free fall from rest|Caída libre desde el reposo',['caduta-libera','legge-oraria'])
 s(1,'Un sasso cade da fermo in caduta libera. Con asse positivo verso il basso, trova la velocità dopo $t$.|A stone falls freely from rest. Taking downwards as positive, find its velocity after $t$.|Una piedra cae libremente desde el reposo. Toma el sentido positivo hacia abajo y calcula la velocidad al cabo de $t$.',
 'g:m/s^2 t:s',i=>[9.81,(3+i*2)/10],'v:m/s',(g,d)=>g*d,t`@1\cdot @2`,
 'Si parte da velocità nulla. La gravità ha lo stesso verso dell’asse, quindi ogni secondo la velocità aumenta di una quantità positiva.|The stone starts with zero velocity. Gravity acts along the positive axis, so the velocity increases by a positive amount each second.|La velocidad inicial es nula. La gravedad tiene el sentido positivo del eje, de modo que cada segundo la velocidad aumenta en una cantidad positiva.')
 s(2,'Un oggetto cade liberamente da fermo da un’altezza $h$. Quanto tempo impiega per arrivare al suolo?|An object falls freely from rest from height $h$. How long does it take to reach the ground?|Un objeto cae libremente desde el reposo desde una altura $h$. ¿Cuánto tarda en llegar al suelo?',
 'g:m/s^2 h:m',i=>[10,5*((i+3)/5)**2],'t:s',(g,h)=>Math.sqrt(2*h/g),t`\sqrt{\frac{2\cdot @2}{@1}}`)
 s(3,'Un corpo cade liberamente da fermo. Quanto spazio percorre fra gli istanti $t_1$ e $t_2$, misurati dal rilascio?|A body falls freely from rest. How far does it travel between times $t_1$ and $t_2$, measured from release?|Un cuerpo cae libremente desde el reposo. ¿Qué distancia recorre entre los instantes $t_1$ y $t_2$ medidos desde que se suelta?',
 'g:m/s^2 t_1:s t_2:s',i=>[10,(1+i)/5,(3+2*i)/5],'s:m',(g,a,c)=>g*(c*c-a*a)/2,t`\frac{@1}{2}\cdot(@3^2-@2^2)`,
 'Si calcolano le distanze dal punto di rilascio ai due istanti e si sottrae la prima dalla seconda. All’inizio del tratto il corpo ha già acquistato velocità.|Find the distances from the release point at the two times and subtract the first from the second. The body is already moving at the start of the interval.|Se calculan las distancias desde el punto de partida en ambos instantes y se resta la primera de la segunda. Al empezar el tramo el cuerpo ya tiene velocidad.')

 parte('lancio','Lancio verticale e ritorno|Vertical launch and return|Lanzamiento vertical y regreso',['lancio-verticale','segni'])
 s(1,'Una palla viene lanciata verso l’alto in assenza di resistenza dell’aria. Quando raggiunge il punto più alto?|A ball is thrown upwards with no air resistance. When does it reach its highest point?|Se lanza una pelota hacia arriba sin resistencia del aire. ¿Cuándo alcanza el punto más alto?',
 'v_0:m/s g:m/s^2',i=>[6+2*i,10],'t_s:s',(v,g)=>v/g,t`\frac{@1}{@2}`,
 'Nel punto più alto la velocità si annulla. La gravità continua ad agire verso il basso e riduce la velocità iniziale fino a zero.|At the highest point the velocity is zero. Gravity keeps acting downwards and reduces the initial velocity to zero.|En el punto más alto la velocidad se anula. La gravedad sigue actuando hacia abajo y reduce la velocidad inicial hasta cero.')
 s(2,'Una pallina viene lanciata verso l’alto da una finestra a quota $y_0$. Trascurando l’aria, qual è la quota massima sul suolo?|A ball is thrown upwards from a window at height $y_0$. Neglecting air resistance, what is its maximum height above the ground?|Se lanza una pelota hacia arriba desde una ventana a altura $y_0$. Sin resistencia del aire, ¿cuál es la altura máxima sobre el suelo?',
 'y_0:m v_0:m/s g:m/s^2',i=>[4+i,5+2*i,10],t`y_{\max}:m`,(y,v,g)=>y+v*v/(2*g),t`@1+\frac{@2^2}{2\cdot @3}`)
 b.schema(figura('Salita e discesa lungo la stessa verticale|Ascent and descent along the same vertical line|Subida y bajada sobre la misma vertical','0,0 5,0','1.75,2,1;3.3,2,2;0.45,4.7,y;1.2,-0.5,0;3.8,-0.5,T',{frecce:'0,0,0,4.8;1.2,0,1.2,4;3.8,4,3.8,0',tratteggi:'0,4 3.8,4'}))
 s(3,'Una palla lanciata verticalmente verso l’alto ritorna alla quota di lancio dopo $T$. Trascurando l’aria, trova la distanza totale percorsa in volo.|A ball thrown vertically upwards returns to its launch height after $T$. Neglecting air resistance, find the total distance travelled in flight.|Una pelota lanzada verticalmente hacia arriba vuelve a la altura de lanzamiento después de $T$. Sin resistencia del aire, calcula la distancia total recorrida en vuelo.',
 'T:s g:m/s^2',i=>[(6+2*i)/5,10],'s:m',(d,g)=>g*d*d/4,t`\frac{@2\cdot @1^2}{4}`,
 t`La discesa dura metà del volo e parte da fermo. La distanza di caduta è $\dfrac{g}{2}\left(\dfrac{T}{2}\right)^2$. Si raddoppia questa distanza perché la palla ha percorso lo stesso tratto in salita.|The descent takes half the flight time and starts from rest. The fall distance is $\dfrac{g}{2}\left(\dfrac{T}{2}\right)^2$. Double it because the ball travelled the same distance upwards.|El descenso dura la mitad del vuelo y comienza desde el reposo. La distancia de caída es $\dfrac{g}{2}\left(\dfrac{T}{2}\right)^2$. Se duplica esta distancia porque la pelota recorrió el mismo tramo al subir.`)
 graficiVelocita(b)
}

function graficiVelocita(b){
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


 parte('aree','Le aree nel grafico velocità-tempo|Areas on a velocity–time graph|Áreas en una gráfica velocidad-tiempo',['area-grafico','accelerazione-costante','segni'])
 fig('Triangolo per un moto da fermo|Triangle for motion from rest|Triángulo para un movimiento desde el reposo',{frecce:'0,0,8,0;0,0,0,5',poligoni:'0,0 6,0 6,4',tratteggi:'0,4 6,4',etichette:'8,-0.5,t;-0.5,5,v;6,-0.5,T;-0.55,4,V'})
 serie(1,T`Nel grafico velocità-tempo la velocità cresce in linea retta da zero a $V$ in un tempo $T$. Calcola lo spostamento dall’area del triangolo.|On a velocity–time graph velocity rises linearly from zero to $V$ in time $T$. Find displacement from the triangle’s area.|En una gráfica velocidad-tiempo la velocidad crece linealmente desde cero hasta $V$ en un tiempo $T$. Calcula el desplazamiento mediante el área del triángulo.`,
 'V:m/s T:s','4 7;5.5 6;9 4.5;12 9;18 7;21 14','D:m',(v,t)=>v*t/2,T`\dfrac{@1\cdot @2}{2}`)

 fig('Accelerazione seguita da moto uniforme|Acceleration followed by uniform motion|Aceleración seguida de movimiento uniforme',{frecce:'0,0,9,0;0,0,0,5',poligoni:'0,0 4,3.8 8,3.8 8,0',tratteggi:'0,3.8 4,3.8;4,3.8 4,0',etichette:'9,-0.5,t;-0.5,5,v;4,-0.55,t₁;8,-0.55,t₂;-0.55,3.8,V'})
 serie(2,T`La velocità del trenino cresce in linea retta da zero a $V$ fino a $t_1$ e resta uguale a $V$ fino a $t_2$. Quanto spazio percorre da zero a $t_2$?|A model train’s velocity rises linearly from zero to $V$ by time $t_1$, then stays at $V$ until $t_2$. How far does it travel from time zero to $t_2$?|La velocidad de un tren en miniatura crece linealmente desde cero hasta $V$ en el instante $t_1$ y se mantiene en $V$ hasta $t_2$. ¿Qué distancia recorre desde el instante cero hasta $t_2$?`,
 'V:m/s t_1:s t_2:s','0.6 3 9;0.8 2 7;0.9 5 9;1.4 4 11;1.5 3 8;1.7 6 13;1.2 4 10','s:m',(v,a,b)=>v*(b-a/2),T`\dfrac{@1\cdot @2}{2}+@1\cdot(@3-@2)`,
 [T`s_1=\dfrac{1{,}2\cdot4}{2}\,\mathrm{m}=2{,}4\,\mathrm{m}`,T`s_2=1{,}2\cdot(10-4)\,\mathrm{m}=7{,}2\,\mathrm{m}`],
 T`Il triangolo termina dopo quattro secondi. Il rettangolo ha base sei secondi, il tempo rimasto. Somma le aree. Se il trenino avesse avuto la velocità finale fin dalla partenza avrebbe percorso dodici metri, più di quelli ottenuti.|The triangle ends after four seconds. The rectangle has a base of six seconds, the remaining time. Add the areas. Travelling at the final speed from the start would have covered twelve metres, more than the answer.|El triángulo termina a los cuatro segundos. La base del rectángulo son los seis segundos que quedan. Suma las áreas. Si el tren hubiera llevado la velocidad final desde el principio habría recorrido doce metros, más que la distancia obtenida.`)
 fig('Un tratto sotto l’asse del tempo|A segment below the time axis|Un tramo bajo el eje del tiempo',{frecce:'0,0,8,0;0,-4.5,0,1.3',poligoni:'0,0 6,-3.3 6,0',tratteggi:'0,-3.3 6,-3.3',etichette:'8,0.5,t;-0.5,1.3,v;6,0.5,T;-0.8,-3.3,−V'})
 serie(2,T`Un carrello parte da $x_0$ con velocità nulla. Il grafico della velocità è un segmento che arriva a $-V$ al tempo $T$. Trova la posizione finale.|A cart starts at $x_0$ with zero velocity. Its velocity graph is a straight segment ending at $-V$ at time $T$. Find its final position.|Un carrito parte de $x_0$ con velocidad nula. Su gráfica de velocidad es un segmento que llega a $-V$ en el instante $T$. Halla la posición final.`,
 'x_0:m V:m/s T:s','4 3 8;5 2 5;12 1.5 6;7 2.4 5;8 4 7;18 5 6','x:m',(x,v,t)=>x-v*t/2,T`@1-\dfrac{@2\cdot @3}{2}`)
 fig('Un cambio di verso all’istante A|Reversal at time A|Cambio de sentido en el instante A',{frecce:'0,0,9,0;0,-4,0,5',poligoni:'0,0 0,3.8 4,0;4,0 8,0 8,-2.8',tratteggi:'0,-2.8 8,-2.8',etichette:'9,0.55,t;-0.55,5,v;4.35,0.65,A;8,0.55,B;-0.65,3.8,U;-0.8,-2.8,−V'})
 serie(3,T`Un robot parte all’istante zero con velocità $U$. La velocità scende linearmente a zero all’istante $A$ e poi linearmente a $-V$ all’istante $B$. Le due pendenze possono essere diverse. Qual è la distanza totale percorsa fino a $B$?|A robot starts at time zero with velocity $U$. Its velocity falls linearly to zero at time $A$, then linearly to $-V$ at time $B$. The slopes may differ. Find the total distance travelled up to $B$.|Un robot parte en el instante cero con velocidad $U$. La velocidad baja linealmente a cero en el instante $A$ y después linealmente a $-V$ en $B$. Las pendientes pueden ser distintas. ¿Qué distancia total recorre hasta $B$?`,
 'U:m/s V:m/s A:s B:s','2 1 4 10;3 2 6 12;4 1.5 3 7;1.8 2.4 5 9;3.5 2 4 11;2.5 3 6 14;3 2 4 7','s:m',(u,v,a,b)=>(u*a+v*(b-a))/2,T`\dfrac{@1\cdot @3+@2\cdot(@4-@3)}{2}`,
 [T`s_1=\dfrac{3\cdot4}{2}\,\mathrm{m}=6\,\mathrm{m}`,T`s_2=\dfrac{2\cdot(7-4)}{2}\,\mathrm{m}=3\,\mathrm{m}`],
 T`La parte sotto l’asse corrisponde al ritorno. Per la distanza somma entrambe le aree come numeri positivi. Lo spostamento è invece $6-3=3$ metri, minore dei nove metri di cammino.|The part below the axis represents the return. For distance, add the two areas as positive numbers. The displacement is $6-3=3$ metres, less than the nine metres travelled.|La parte bajo el eje corresponde al regreso. Para calcular la distancia suma las dos áreas como números positivos. El desplazamiento es $6-3=3$ metros, menor que los nueve metros recorridos.`)
}
