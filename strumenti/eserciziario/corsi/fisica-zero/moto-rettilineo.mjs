import {fisica} from '../../fisica-scuola.mjs'

export default function(b){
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

 parte('riferimenti','Posizioni e orologi|Positions and clocks|Posiciones y relojes',['riferimento','posizione-e-traiettoria','intervallo-di-tempo'])
 fig('Un cartello a sinistra dello zero|A sign left of zero|Una señal a la izquierda del cero',{frecce:'-5,0,4,0',linee:'0,-0.2 0,0.2;-3,0 -3,1.8;-3,1.8 -4,1.8 -4,1 -3,1',etichette:'0,-0.55,0;4,0.5,x;-3,-0.55,A'})
 serie(1,T`Il cartello A dista $d$ dall’origine e si trova alla sua sinistra. Con l’asse positivo verso destra scrivi la posizione del cartello.|Sign A is a distance $d$ to the left of the origin. Taking right as positive write its position.|La señal A está a una distancia $d$ a la izquierda del origen. Con sentido positivo hacia la derecha escribe su posición.`,
 'd:m','13;26;48;6.8;11.5;75','x_A:m',d=>-d,T`-@1`)
 serie(2,T`Un cronometro è già in funzione. Leggi $t_1$ alla partenza e $t_2$ all’arrivo. Quanto dura il percorso?|A stopwatch is already running. It reads $t_1$ at the start and $t_2$ at the finish. How long does the trip take?|Un cronómetro ya está en marcha. Marca $t_1$ en la salida y $t_2$ en la llegada. ¿Cuánto dura el recorrido?`,
 't_1:s t_2:s','2.3 14.8;7.4 15.1;25 63.5;34.8 90;44.6 62.7;58 121;18.5 46.2',T`\Delta{}t:s`,(a,c)=>c-a,T`@2-@1`,
 [T`18{,}5+1{,}5=20`,T`46{,}2-20=26{,}2`],
 T`Il tempo prima della partenza va escluso. Per contare a mente arriva prima a venti secondi e aggiungi i secondi rimasti. La somma di 1,5 e 26,2 dà lo stesso intervallo della sottrazione.|Leave out the time before the start. To count mentally, first reach twenty seconds and then add the remaining seconds. The sum of 1.5 and 26.2 gives the same interval as subtraction.|Excluye el tiempo anterior a la salida. Para calcular mentalmente llega primero a veinte segundos y suma los segundos restantes. La suma de 1,5 y 26,2 da el mismo intervalo que la resta.`)
 serie(2,T`Una prova dura $m$ minuti interi più $s$ secondi. Il cronometro segnava $t_0$ secondi alla partenza. Che valore in secondi indica alla fine?|A test lasts $m$ whole minutes plus $s$ seconds. The stopwatch read $t_0$ seconds at the start. What does it read in seconds at the end?|Una prueba dura $m$ minutos enteros y $s$ segundos. El cronómetro marcaba $t_0$ segundos al inicio. ¿Cuántos segundos marca al final?`,
 'm:min s:s t_0:s','2 14 9;3 25 11;1 48 15;4 34 8;5 16 24;7 29 32','t_f:s',(m,x,t)=>60*m+x+t,T`60\cdot @1+@2+@3`)
 fig('Due origini e lo stesso verso positivo|Two origins with the same positive direction|Dos orígenes con el mismo sentido positivo',{frecce:'-1,0,8,0;-1,-2,8,-2',linee:'0,-0.2 0,0.2;3,-2.2 3,-1.8',tratteggi:'3,0 3,-1.8',etichette:'0,0.65,O;3,-2.6,Q;8,0.5,x;8,-1.5,X'})
 serie(3,T`Un punto ha posizione $x$. Sposti l’origine da O a Q, che aveva posizione $q$ sull’asse iniziale. Il verso positivo resta a destra. Trova la nuova posizione $X$ del punto fermo.|A point has position $x$. Move the origin from O to Q, whose original position was $q$. Right remains positive. Find the new position $X$ of the stationary point.|Un punto tiene posición $x$. Trasladas el origen de O a Q, cuya posición original era $q$. La derecha sigue siendo positiva. Halla la nueva posición $X$ del punto fijo.`,
 'x:m q:m','38 14;15 22;-7 12;28 28;-18 8;6.5 9.5;9 24','X:m',(x,q)=>x-q,T`@1-@2`,
 [T`q+X=x`,T`24+X=9`],
 T`Parti dal nuovo zero, che si trova a 24 metri sul vecchio asse. Per raggiungere il punto a nove metri devi muoverti a sinistra di quindici. Sommando questo spostamento a 24 ritrovi nove.|Start at the new zero, located at 24 metres on the old axis. To reach the point at nine metres go fifteen metres left. Adding this displacement to 24 gives nine again.|Parte del nuevo cero, situado a 24 metros en el eje anterior. Para llegar al punto de nueve metros avanza quince hacia la izquierda. Al sumar este desplazamiento a 24 recuperas nueve.`)

 parte('percorso','Spostamento e distanza percorsa|Displacement and distance travelled|Desplazamiento y distancia recorrida',['spostamento','distanza-percorsa'])
 serie(1,T`Lungo un binario orientato, un vagone passa da $x_A$ a $x_B$. Calcola lo spostamento con il suo segno.|Along an oriented track a carriage goes from $x_A$ to $x_B$. Find the signed displacement.|En una vía orientada un vagón pasa de $x_A$ a $x_B$. Calcula el desplazamiento con su signo.`,
 'x_A:m x_B:m','8 31;42 15;-16 9;13 -17;-25 -42;-7 -7',T`\Delta{}x:m`,(a,c)=>c-a,T`@2-@1`)
 const ritorno=()=>fig('Andata e ritorno parziale sulla stessa retta|Out and partway back along the same line|Ida y vuelta parcial en la misma recta',{frecce:'0,1.2,7,1.2;7,0,2.5,0',tratteggi:'7,1.2 7,0',etichette:'3.5,1.7,a;4.7,-0.5,b'})
 ritorno()
 serie(2,T`Cammini per $a$ verso destra, poi per $b$ verso sinistra. Qual è la distanza complessiva percorsa, contando tutti i passi?|Walk a distance $a$ right, then $b$ left. Find the total distance travelled, counting all steps.|Caminas una distancia $a$ hacia la derecha y luego $b$ a la izquierda. ¿Qué distancia total recorres contando todos los pasos?`,
 'a:m b:m','23 11;34 15;51 19;82 31;110 49;35.5 9;47 13','s:m',(a,c)=>a+c,T`@1+@2`,
 [T`\Delta x=47-13=34\,\mathrm m`,T`s=47+13`],
 T`Il ritorno riduce lo spostamento, ma aggiunge passi. Il contapassi deve registrare sessanta metri. Per controllo, la distanza supera lo spostamento di ventisei metri, due volte il tratto ripercorso.|Returning reduces displacement but adds steps. The distance counter must record sixty metres. As a check the distance exceeds displacement by twenty-six metres, twice the retraced stretch.|La vuelta reduce el desplazamiento pero añade pasos. El contador debe registrar sesenta metros. La distancia supera al desplazamiento en veintiséis metros, el doble del tramo repetido.`)
 serie(2,T`Una pedina parte da $x_0$ e compie i due spostamenti con segno $p$ e $q$ sulla stessa retta. Trova la posizione finale.|A counter starts at $x_0$ and makes signed displacements $p$ and $q$ along the same line. Find its final position.|Una ficha parte de $x_0$ y realiza los desplazamientos con signo $p$ y $q$ sobre la misma recta. Halla la posición final.`,
 'x_0:cm p:cm q:cm','12 19 -8;-14 7 11;5 -12 -3;-10 -9 14;22 -15 -7;8 5 -19','x_f:cm',(x,p,q)=>x+p+q,T`@1+@2+@3`)
 ritorno()
 serie(3,T`Vai a destra per $a$ e torni a sinistra per $b$. Conosci la distanza totale $s$ e lo spostamento $D$, positivo a destra. Trova la lunghezza del ritorno.|You go right for $a$ and return left for $b$. The total distance $s$ and displacement $D$ are known, taking right as positive. Find the length of the return leg.|Vas a la derecha una distancia $a$ y vuelves a la izquierda una distancia $b$. Conoces la distancia total $s$ y el desplazamiento $D$, positivo a la derecha. Halla la longitud de la vuelta.`,
 's:m D:m','35 17;57 13;62 22;95 43;140 68;88 34;76 28','b:m',(s,d)=>(s-d)/2,T`\dfrac{@1-@2}{2}`,
 [T`a+b=76,\qquad a-b=28`,T`(a+b)-(a-b)=2b=48`],
 T`Sottrai lo spostamento dalla distanza. Il tratto di andata si cancella e il ritorno compare due volte. Dividi per due. L’andata misura 52 metri e il ritorno 24. Somma e differenza confermano i dati.|Subtract displacement from distance. The outward leg cancels and the return leg appears twice. Divide by two. The outward leg is 52 metres and the return is 24. Their sum and difference confirm the data.|Resta el desplazamiento de la distancia. La ida se cancela y la vuelta aparece dos veces. Divide por dos. La ida mide 52 metros y la vuelta 24. La suma y la diferencia confirman los datos.`)


 parte('medie','Velocità media e rapidità media|Average velocity and average speed|Velocidad media y rapidez media',['velocita-media','rapidita-media','intervallo-di-tempo'])
 serie(1,T`Un giocattolo compie lo spostamento con segno $D$ in un tempo $T$. Calcola la velocità media lungo l’asse.|A toy makes a signed displacement $D$ in time $T$. Find its average velocity along the axis.|Un juguete realiza un desplazamiento con signo $D$ en un tiempo $T$. Calcula la velocidad media en el eje.`,
 'D:m T:s','34 8;-42 12;51 15;-27 6;0 14;19.5 5','v_m:m/s',(x,t)=>x/t,T`\dfrac{@1}{@2}`)
 ritorno()
 serie(2,T`Una persona percorre $a$ in avanti e $b$ indietro. In tutto impiega $T$. Quanto vale la rapidità media?|A person walks $a$ forwards and $b$ back. The whole trip takes $T$. Find the average speed.|Una persona recorre $a$ hacia delante y $b$ de vuelta. Tarda en total $T$. Halla la rapidez media.`,
 'a:m b:m T:s','28 14 35;42 18 48;65 25 60;84 36 100;132 48 120;97 23 80;73 27 80','u_m:m/s',(a,c,t)=>(a+c)/t,T`\dfrac{@1+@2}{@3}`,
 [T`s=73+27=100\,\mathrm m`,T`\Delta x=73-27=46\,\mathrm m`],
 T`Per la rapidità media usa il percorso completo di cento metri. I quarantasei metri di spostamento servirebbero per la velocità media con segno. Moltiplicando la rapidità per ottanta secondi devi ritrovare cento metri.|Average speed uses the full hundred metres travelled. The forty-six metre displacement would give signed average velocity. Multiplying the speed by eighty seconds must give a hundred metres.|La rapidez media usa los cien metros de recorrido. Los cuarenta y seis metros de desplazamiento servirían para la velocidad media con signo. Al multiplicar la rapidez por ochenta segundos debes recuperar cien metros.`)
 serie(2,T`Un pattinatore va da $x_1$ a $x_2$. I passaggi avvengono agli istanti $t_1$ e $t_2$. Calcola la velocità media con segno.|A skater moves from $x_1$ to $x_2$, passing at times $t_1$ and $t_2$. Find the signed average velocity.|Un patinador pasa de $x_1$ a $x_2$ en los instantes $t_1$ y $t_2$. Calcula la velocidad media con signo.`,
 'x_1:m x_2:m t_1:s t_2:s','7 28 3 9;34 2 4 12;-12 15 7 16;24 -12 6 14;-15 -8 2 7;0 -45 11 21','v_m:m/s',(x,y,a,c)=>(y-x)/(c-a),T`\dfrac{@2-@1}{@4-@3}`)
 serie(3,T`Un ciclista percorre $s$ metri. Pedala per $t_1$, si ferma per $p$ e pedala ancora per $t_2$. Trova la rapidità media dell’intero viaggio.|A cyclist travels $s$ metres, riding for $t_1$, stopping for $p$ and riding again for $t_2$. Find the average speed for the whole trip.|Un ciclista recorre $s$ metros. Pedalea durante $t_1$, para durante $p$ y pedalea de nuevo durante $t_2$. Halla la rapidez media de todo el viaje.`,
 's:m t_1:s p:s t_2:s','630 75 30 45;960 90 40 70;510 60 15 45;750 85 25 40;1260 120 30 90;880 80 20 60;1080 90 45 45','u_m:m/s',(s,a,p,c)=>s/(a+p+c),T`\dfrac{@1}{@2+@3+@4}`,
 [T`90+45+45=180\,\mathrm s`,T`1080\div(90+45)=8`],
 T`La sosta aggiunge tempo senza aggiungere strada. In movimento il ciclista ha una rapidità media di otto metri al secondo. Includendo la sosta il tempo aumenta a 180 secondi e la media scende a sei.|The stop adds time without distance. While moving the cyclist averages eight metres per second. Including the stop increases the time to 180 seconds and lowers the average to six.|La parada añade tiempo sin añadir distancia. En movimiento el ciclista lleva una rapidez media de ocho metros por segundo. Incluyendo la parada el tiempo aumenta a 180 segundos y la media baja a seis.`)

 parte('uniforme','Velocità costante e posizione|Constant velocity and position|Velocidad constante y posición',['conversione-velocita','moto-uniforme','legge-oraria','tempo-di-arrivo'])
 serie(1,T`Un monopattino mantiene una rapidità $u$. Converti il dato da chilometri orari a metri al secondo.|A scooter maintains speed $u$. Convert the value from kilometres per hour to metres per second.|Un patinete mantiene una rapidez $u$. Convierte el dato de kilómetros por hora a metros por segundo.`,
 'u:km/h','9;12.6;15.3;18.9;20.7;23.4','v:m/s',x=>x/3.6,T`\dfrac{@1}{3{,}6}`)
 serie(2,T`Un carrello parte da $x_0$ e si muove in linea retta a velocità costante $v$. Qual è la posizione dopo il tempo $t$?|A trolley starts at $x_0$ and moves straight at constant velocity $v$. Find its position after time $t$.|Un carro sale de $x_0$ y avanza en línea recta a velocidad constante $v$. Halla su posición tras el tiempo $t$.`,
 'x_0:m v:m/s t:s','7 2.5 6;-9 1.5 12;17 -2 8;-11 -1.2 5;6 -0.75 16;18 -2.5 9;14 -1.5 12','x:m',(x,v,t)=>x+v*t,T`@1+@2\cdot @3`,
 [T`\Delta x=(-1{,}5)\cdot12\,\mathrm m=-18\,\mathrm m`,T`x=x_0+\Delta x`],
 T`In ogni secondo la posizione diminuisce di un metro e mezzo. In dodici secondi diminuisce di diciotto metri. Il carrello copre quattordici metri fino allo zero e altri quattro oltre lo zero.|The position falls by one and a half metres each second, hence by eighteen metres in twelve seconds. The trolley covers fourteen metres to the origin and another four beyond it.|La posición disminuye un metro y medio por segundo y dieciocho metros en doce segundos. El carro recorre catorce metros hasta el origen y otros cuatro más allá del cero.`)
 serie(2,T`Un treno giocattolo in moto uniforme raggiunge $x_f$ con velocità $v$ dopo un tempo $t$. Trova la posizione di partenza.|A toy train moving uniformly reaches $x_f$ at velocity $v$ after time $t$. Find its starting position.|Un tren de juguete en movimiento uniforme alcanza $x_f$ con velocidad $v$ tras un tiempo $t$. Halla la posición inicial.`,
 'x_f:cm v:cm/s t:s','72 8 6;36 -11 4;19 7 5;-42 -6 9;58 12 7;-16 9 8','x_0:cm',(x,v,t)=>x-v*t,T`@1-@2\cdot @3`)
 fig('Traguardo a sinistra della partenza|Finish to the left of the start|Meta a la izquierda de la salida',{frecce:'-3,0,6,0;4,1,-1,1',etichette:'-1,-0.6,B;4,-0.6,A;1.5,1.5,v;6,0.5,x',tratteggi:'-1,0 -1,1;4,0 4,1'})
 serie(3,T`Un corridore va dal punto $x_A$ al punto $x_B$ a velocità costante $v$. Quanto dura il tragitto? L’asse è positivo a destra.|A runner goes from $x_A$ to $x_B$ at constant velocity $v$. How long does it take? Right is positive.|Un corredor va de $x_A$ a $x_B$ a velocidad constante $v$. ¿Cuánto tarda? La derecha es positiva.`,
 'x_A:m x_B:m v:m/s','27 3 -4;12 -18 -2.5;45 15 -6;3 -12 -3;-8 -26 -4.5;36 -19 -5;19 -14 -3','t:s',(a,c,v)=>(c-a)/v,T`\dfrac{@2-@1}{@3}`,
 [T`\Delta x=-14-19=-33\,\mathrm m`,T`-33=(-3)t`],
 T`Il traguardo ha una coordinata minore di quella iniziale. Dividi lo spostamento negativo per la velocità negativa per ottenere un tempo positivo. Con undici secondi di corsa la posizione diventa $19-33=-14$ metri.|The finish has a smaller coordinate than the start. Divide negative displacement by negative velocity to get a positive time. After eleven seconds the position is $19-33=-14$ metres.|La meta tiene una coordenada menor que la salida. Divide el desplazamiento negativo por la velocidad negativa para obtener un tiempo positivo. Al cabo de once segundos la posición es $19-33=-14$ metros.`)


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

 parte('incontri','Incontri e inseguimenti|Meetings and pursuits|Encuentros y alcances',['incontro','partenza-ritardata','tempo-di-arrivo'])
 const incontro=()=>fig('Due persone in avvicinamento|Two people approaching each other|Dos personas que se acercan',{frecce:'0,1,2.5,1;8,1,5.5,1',linee:'0,0 8,0;0,-0.2 0,0.2;8,-0.2 8,0.2',etichette:'0,1.5,A;8,1.5,B;4,-0.5,d'})
 incontro()
 serie(1,T`Due persone distano $d$ e camminano una verso l’altra a rapidità costanti $u$ e $w$. Partono insieme. Dopo quanti secondi si incontrano?|Two people start $d$ apart and walk towards each other at constant speeds $u$ and $w$. They start together. How many seconds until they meet?|Dos personas están separadas por $d$ y caminan una hacia otra con rapideces constantes $u$ y $w$. Salen a la vez. ¿Cuántos segundos tardan en encontrarse?`,
 'd:m u:m/s w:m/s','66 1.2 1;90 1.3 1.7;84 1.2 1.6;175 1.5 1;135 1 1.25;208 1.4 1.2','t:s',(d,u,w)=>d/(u+w),T`\dfrac{@1}{@2+@3}`)
 incontro()
 serie(2,T`A e B partono insieme da punti distanti $d$ e si avvicinano a rapidità costanti $u$ e $w$ rispettivamente. Quanta strada percorre A prima dell’incontro?|A and B start together $d$ apart and move towards each other at constant speeds $u$ and $w$ respectively. How far does A travel before they meet?|A y B salen a la vez desde puntos separados por $d$ y se acercan con rapideces constantes $u$ y $w$ respectivamente. ¿Qué distancia recorre A hasta el encuentro?`,
 'd:m u:m/s w:m/s','126 4 3;240 5 7;325 6 7;275 2 3;324 4 5;420 5 9;260 8 5','s_A:m',(d,u,w)=>u*d/(u+w),T`\dfrac{@2\cdot @1}{@2+@3}`,
 [T`8+5=13\,\mathrm{m/s}`,T`t=260\div13=20\,\mathrm s`],
 T`Ogni secondo i due si avvicinano di tredici metri. Dopo venti secondi si incontrano. A percorre otto metri per ciascuno dei venti secondi. B ne percorre cento, che sommati ai 160 di A danno 260.|They close the gap by thirteen metres each second. They meet after twenty seconds. A covers eight metres in each of those seconds. B covers one hundred metres which, added to A’s 160, give 260.|Cada segundo la distancia disminuye trece metros. Se encuentran a los veinte segundos. A recorre ocho metros en cada uno. B recorre cien metros, que sumados a los 160 de A dan 260.`)
 const inseguimento=()=>fig('B più veloce parte dietro A|Faster B starts behind A|B sale detrás de A con mayor rapidez',{frecce:'0,1,3,1;5,1,7,1',linee:'0,0 5,0;0,-0.2 0,0.2;5,-0.2 5,0.2',etichette:'0,1.5,B;5,1.5,A;2.5,-0.5,d'})
 inseguimento()
 serie(2,T`A è avanti di $d$. A e B viaggiano nella stessa direzione a rapidità costanti $u$ e $w$, con B più veloce. Quanto impiega B a raggiungere A?|A is $d$ ahead. A and B move the same way at constant speeds $u$ and $w$, with B faster. How long does B take to catch A?|A lleva una ventaja $d$. A y B se mueven en el mismo sentido con rapideces constantes $u$ y $w$, y B es más rápido. ¿Cuánto tarda B en alcanzar a A?`,
 'd:m u:m/s w:m/s','85 4 9;72 3 7;96 4 10;105 6 9;130 7 12;48 3.5 5','t:s',(d,u,w)=>d/(w-u),T`\dfrac{@1}{@3-@2}`)
 inseguimento()
 serie(3,T`A parte a rapidità $u$. Dopo $T$ secondi B parte dallo stesso punto nello stesso verso a rapidità $w$. I moti sono rettilinei uniformi. Trova il tempo dalla partenza di B all’incontro. Nel disegno $d$ è il vantaggio iniziale di A quando parte B.|A starts at speed $u$. After $T$ seconds B leaves the same point in the same direction at speed $w$. Both move uniformly along a line. Find the time from B’s start to the meeting. In the diagram $d$ is A’s lead when B starts.|A sale con rapidez $u$. Tras $T$ segundos B sale del mismo punto y en el mismo sentido con rapidez $w$. Ambos movimientos son rectilíneos uniformes. Calcula el tiempo desde la salida de B hasta el encuentro. En la figura $d$ es la ventaja de A al salir B.`,
 'u:m/s T:s w:m/s','3 18 5;4 15 7;6 22 9;5 24 8;2.5 12 4;7 16 11;4 21 10','t:s',(u,t,w)=>u*t/(w-u),T`\dfrac{@1\cdot @2}{@3-@1}`,
 [T`d=4\cdot21=84\,\mathrm m`,T`10-4=6\,\mathrm{m/s}`],
 T`Quando parte B, A ha già percorso 84 metri. B recupera sei metri ogni secondo. In quattordici secondi percorre 140 metri. A viaggia per 35 secondi in tutto e raggiunge lo stesso punto.|When B starts, A has already travelled 84 metres. B gains six metres each second. In fourteen seconds B covers 140 metres. A travels for a total of 35 seconds and reaches the same point.|Cuando sale B, A ya ha recorrido 84 metros. B recupera seis metros por segundo. En catorce segundos B recorre 140 metros. A viaja 35 segundos en total y llega al mismo punto.`)
}

