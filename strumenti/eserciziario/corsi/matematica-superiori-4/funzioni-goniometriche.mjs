import {coniche} from '../../coniche.mjs'
export default function(b) {
 const {parte}=b,{s,F,P,fr,p,polilinea,dati:D}=coniche(b),T=String.raw
 const pi=(n,d=1)=>{
   const gcd=(a,b)=>b?gcd(b,a%b):a
   const h=gcd(Math.abs(n),d),m=Math.abs(n)/h,k=d/h
   const v=(m===1?'':m)+T`\pi`
   return n===0?'0':(n<0?'-':'')+(k===1?v:T`\frac{${v}}{${k}}`)
 }
 const gr=x=>x+T`^\circ`
 const arco=(r,start,end)=>polilinea(t=>[r*Math.cos(t),r*Math.sin(t)],start,end,42)
 const sett=F('Settore di raggio r e angolo al centro α|Sector of radius r and central angle α|Sector de radio r y ángulo central α',arco(4,0,Math.PI/3)+';2,3.464 0,0 4,0;'+arco(0.82,0,Math.PI/3),'1.08,0.5,α;2,-0.27,r;3.68,2.26,L;-0.24,-0.18,O')
 parte('radianti','Gradi e radianti|Degrees and radians|Grados y radianes',['angolo-orientato','radiante','conversione-gradi-radianti'])
 s(1,'Esprimi l’angolo orientato in radianti senza togliere giri completi.|Convert the directed angle to radians without removing full turns.|Expresa el ángulo orientado en radianes sin quitar vueltas completas.',
 '54;-84;126;234;-315;414;198',u=>[gr(u),pi(u,180)],
 [T`180^\circ=\pi\ \mathrm{rad}`,T`198^\circ=\frac{198}{180}\pi\ \mathrm{rad}`,T`\frac{198}{180}=\frac{11}{10}`],
 'Moltiplica il numero di gradi per il rapporto tra pi greco e centottanta. Dividendo numeratore e denominatore per diciotto trovi una misura poco maggiore di mezzo giro.|Multiply the degree measure by pi over one hundred eighty. Divide numerator and denominator by eighteen to obtain an angle just over half a turn.|Multiplica el número de grados por pi dividido entre ciento ochenta. Divide numerador y denominador por dieciocho para obtener algo más de media vuelta.')
 s(2,'Converti in gradi mantenendo il verso della rotazione.|Convert to degrees, keeping the direction of rotation.|Convierte a grados conservando el sentido del giro.',
 '-7 10;13 12;-13 9;19 15;17 6;23 18',(n,d)=>[pi(n,d),gr(180*n/d)])
 s(3,'Trova l’unico angolo in $[0,2\\pi)$ che ha lo stesso lato finale dell’angolo dato.|Find the unique angle in $[0,2\\pi)$ with the same terminal side as the given angle.|Halla el único ángulo de $[0,2\\pi)$ con el mismo lado final que el dado.',
 '43 6;-23 4;34 5;-36 7;87 8;-56 9;-47 6',(n,d)=>[pi(n,d),pi((n%(2*d)+2*d)%(2*d),d)],
 [T`2\pi=\frac{12\pi}{6}`,T`-47+3\cdot12=-11<0`,T`-\frac{47\pi}{6}+4\cdot 2\pi=\frac{(-47+48)\pi}6`],
 'Ogni giro aggiunge dodici sesti di pi greco. Tre giri lasciano una misura negativa, mentre quattro portano nell’intervallo richiesto.|Each turn adds twelve sixths of pi. Three turns leave a negative measure, while four put the angle inside the required interval.|Cada vuelta suma doce sextos de pi. Con tres vueltas la medida sigue siendo negativa y con cuatro entra en el intervalo pedido.')

 parte('settore','Arco e settore circolare|Arc length and sector area|Longitud de arco y área del sector',['radiante','arco-settore'])
 s(1,'Calcola in centimetri la lunghezza dell’arco di raggio $r$ in centimetri e angolo $\\alpha$ in radianti.|Find the arc length in centimeters given radius $r$ in centimeters and angle $\\alpha$ in radians.|Calcula la longitud del arco en centímetros con radio $r$ en centímetros y ángulo $\\alpha$ en radianes.',
 '7 2 3;11 3 4;15 2 5;18 5 6;14 3 7;22 4 9',(r,n,d)=>[D('r='+r,T`\alpha=${pi(n,d)}`),'L='+pi(r*n,d)],null,null,sett)
 s(2,'Il raggio è dato in centimetri e l’angolo in gradi. Calcola l’area del settore in centimetri quadrati.|Radius is in centimeters and angle in degrees. Find the sector area in square centimeters.|El radio está en centímetros y el ángulo en grados. Halla el área del sector en centímetros cuadrados.',
 '9 40;10 54;12 75;15 32;16 45;21 80;14 90',(r,u)=>[D('r='+r,T`\alpha=${gr(u)}`),'S='+pi(r*r*u,360)],
 [T`\alpha=90\cdot\frac\pi{180}=\frac\pi2`,T`S=\frac12 r^2\alpha=\frac12\cdot196\cdot\frac\pi2`,T`S=\frac{196\pi}{4}`],
 'Converti in radianti per usare la formula del settore. Con un angolo retto il settore occupa un quarto del disco. Il controllo dà la stessa area.|Use radians in the sector formula. A right angle covers one quarter of the disk, giving the same area as a check.|Convierte a radianes para usar la fórmula del sector. Con un ángulo recto el sector ocupa un cuarto del disco y se obtiene la misma área.',sett)
 s(3,'Dalla lunghezza $L$ in centimetri e dall’area $S$ in centimetri quadrati ricava il raggio in centimetri e l’angolo in radianti.|Use length $L$ in centimeters and area $S$ in square centimeters to find the radius in centimeters and angle in radians.|A partir de la longitud $L$ en centímetros y el área $S$ en centímetros cuadrados halla el radio en centímetros y el ángulo en radianes.',
 '8 48;12 90;14 70;18 216;21 126;24 240;16 192',(l,a)=>[D('L='+l,'S='+a),D('r='+2*a/l,T`\alpha=${fr(l*l,2*a)}`)],
 [T`S=\frac{rL}{2},\qquad r=\frac{2\cdot192}{16}=24`,T`\alpha=\frac{L}{r}=\frac{16}{24}`,T`24\cdot\frac23=16`],
 'Elimina l’angolo usando la lunghezza dell’arco nella formula dell’area. Dopo aver trovato il raggio dividi la lunghezza per il raggio.|Eliminate the angle by using arc length in the area formula. After finding the radius, divide arc length by the radius.|Elimina el ángulo mediante la longitud del arco en la fórmula del área. Una vez hallado el radio divide la longitud por el radio.',sett)


 const assi='-4.45,0 4.45,0;0,-4.32 0,4.32'
 const cerchio=F('Proiezioni nel secondo quadrante|Projections in the second quadrant|Proyecciones en el segundo cuadrante',assi+';0,0 -2.4,3.2;'+arco(1.05,0,Math.atan2(4,-3)),'4.77,-0.43,x;0.37,4.4,y;-2.77,3.36,P;-0.4,-0.58,O;0.55,1.34,θ;-2.4,-0.6,H',{cerchi:'0,0,4',tratteggi:'-2.4,0 -2.4,3.2 0,3.2',punti:'-2.4,3.2'})
 parte('coordinate','Coordinate e segni nei quadranti|Coordinates and signs by quadrant|Coordenadas y signos por cuadrantes',['circonferenza-goniometrica','seno-coseno','segni-quadranti','relazione-fondamentale'])
 const triple='8 15 17;12 5 13;7 24 25;20 21 29;35 12 37;9 40 41;15 8 17'
 s(1,'Il lato finale di $\\theta$ passa per il punto $P$ della circonferenza unitaria. Indica prima il seno e poi il coseno.|The terminal side of $\\theta$ passes through point $P$ on the unit circle. Give the sine first and then the cosine.|El lado final de $\\theta$ pasa por el punto $P$ de la circunferencia unidad. Indica primero el seno y luego el coseno.',
 triple.split(';').slice(0,6).join(';'),(x,y,r)=>['P'+p(fr(-x,r),fr(y,r)),D(fr(y,r),fr(-x,r))],null,null,cerchio)
 s(2,'Il lato finale di $\\theta$ è nel secondo quadrante. Ricava il coseno dal seno.|The terminal side of $\\theta$ lies in the second quadrant. Find the cosine from the sine.|El lado final de $\\theta$ está en el segundo cuadrante. Halla el coseno a partir del seno.',
 triple,(x,y,r)=>[T`\sin\theta=${fr(y,r)}`,T`\cos\theta=${fr(-x,r)}`],
 [T`\cos^2\theta=1-\left(\frac8{17}\right)^2`,T`\cos^2\theta=\frac{289-64}{289}=\frac{225}{289}`,T`\cos\theta<0`],
 'Il punto della circonferenza è a sinistra dell’asse verticale. La sua ascissa è negativa, quindi prendi l’opposto della radice positiva. I quadrati delle coordinate sommano uno.|The point on the circle lies to the left of the vertical axis. Its first coordinate is negative, so take the negative square root. The squared coordinates add up to one.|El punto está a la izquierda del eje vertical. Su abscisa es negativa, por lo que se toma la raíz negativa. Los cuadrados de las coordenadas suman uno.',cerchio)
 s(3,'Il lato finale di $\\theta$ passa per il punto indicato del piano. Trova le coordinate della sua intersezione con la circonferenza unitaria.|The terminal side of $\\theta$ passes through the given point. Find the coordinates where that ray meets the unit circle.|El lado final de $\\theta$ pasa por el punto dado. Halla las coordenadas de la intersección de la semirrecta con la circunferencia unidad.',
 '3 -4 5 4;-5 -12 13 3;-8 15 17 2;7 -24 25 3;21 20 29 2;-12 35 37 2;-4 -3 5 7',(x,y,r,u)=>['Q'+p(x*u,y*u),p(fr(x,r),fr(y,r))],
 [T`OQ=\sqrt{(-28)^2+(-21)^2}=\sqrt{1225}=35`,T`x=\frac{-28}{35},\qquad y=\frac{-21}{35}`,T`\frac{16}{25}+\frac9{25}=1`],
 'Dividi entrambe le coordinate per la distanza positiva dall’origine. I due segni restano negativi, quindi il punto appartiene al terzo quadrante.|Divide both coordinates by the positive distance from the origin. Both signs remain negative, so the point lies in the third quadrant.|Divide ambas coordenadas por la distancia positiva al origen. Los signos siguen siendo negativos, por lo que el punto pertenece al tercer cuadrante.')

 parte('tangente','Tangente e cotangente|Tangent and cotangent|Tangente y cotangente',['tangente','cotangente','seconda-relazione'])
 s(1,'La semiretta di origine $O$ che passa per $P$ è il lato finale dell’angolo. Calcola tangente e cotangente in quest’ordine.|The ray from $O$ through $P$ is the terminal side of the angle. Find the tangent and cotangent in that order.|La semirrecta de origen $O$ que pasa por $P$ es el lado final del ángulo. Calcula la tangente y la cotangente en ese orden.',
 '7 -11;-8 13;9 14;15 -16;-17 -6;23 19',(x,y)=>['P'+p(x,y),D(fr(y,x),fr(x,y))])
 s(2,'Dalla tangente ricava il quadrato del coseno.|Use the tangent to find the square of the cosine.|A partir de la tangente halla el cuadrado del coseno.',
 '5 7;-6 11;8 3;-9 4;10 13;11 12;-7 5',(u,v)=>[T`\tan\theta=${fr(u,v)}`,T`\cos^2\theta=${fr(v*v,v*v+u*u)}`],
 [T`1+\tan^2\theta=\frac1{\cos^2\theta}`,T`1+\left(-\frac75\right)^2=\frac{25+49}{25}=\frac{74}{25}`,T`0<\frac{25}{74}<1`],
 'La tangente è definita, quindi il coseno è diverso da zero. Inverti la somma di uno e del quadrato della tangente. Il quadrato cercato non dipende dal quadrante.|The tangent is defined, so the cosine is nonzero. Take the reciprocal of one plus the squared tangent. The required square is independent of the quadrant.|La tangente está definida, por lo que el coseno es distinto de cero. Invierte la suma de uno y el cuadrado de la tangente. El cuadrado buscado no depende del cuadrante.')
 s(3,'L’angolo ha il lato finale nel terzo quadrante. Dalla cotangente ricava seno e coseno in quest’ordine.|The terminal side lies in the third quadrant. Use the cotangent to find the sine and then the cosine.|El lado final está en el tercer cuadrante. A partir de la cotangente halla primero el seno y luego el coseno.',
 triple,(x,y,r)=>[T`\cot\theta=${fr(x,y)}`,D(fr(-y,r),fr(-x,r))],
 [T`\frac{\cos\theta}{\sin\theta}=\frac{15}{8}`,T`\cos\theta=15t,\quad\sin\theta=8t,\quad t<0`,T`289t^2=1,\quad t=-\frac1{17}`],
 'Il rapporto fissa la proporzione fra le due coordinate. La somma dei quadrati determina il valore assoluto del fattore comune e il quadrante ne determina il segno.|The ratio fixes the relative sizes of the coordinates. The sum of their squares gives the magnitude of the common factor and the quadrant fixes its sign.|La razón fija la proporción entre las coordenadas. La suma de los cuadrados determina el valor absoluto del factor común y el cuadrante fija su signo.')

 parte('associati','Angoli notevoli e archi associati|Special angles and related angles|Ángulos notables y ángulos asociados',['tabella-angoli-notevoli','angoli-opposti','angoli-supplementari','angoli-differenza-pi','angoli-complementari'])
 const val=[0,T`\frac12`,T`\frac{\sqrt3}2`,1,T`\frac{\sqrt3}2`,T`\frac12`,0,T`-\frac12`,T`-\frac{\sqrt3}2`,-1,T`-\frac{\sqrt3}2`,T`-\frac12`]
 s(1,'Calcola esattamente il seno dell’angolo dato.|Find the exact sine of the given angle.|Calcula el seno exacto del ángulo dado.',
 '13;16;21;23;26;31',u=>[T`\sin\left(${pi(u,6)}\right)`,val[u%12]])
 s(2,'Calcola il coseno riducendo l’angolo al primo giro positivo.|Find the cosine by reducing the angle to the first positive turn.|Calcula el coseno reduciendo el ángulo a la primera vuelta positiva.',
 '-17;-20;-25;-28;-33;-38;-16',u=>[T`\cos\left(${pi(u,6)}\right)`,val[(u+51)%12]],
 [T`-\frac{8\pi}3+4\pi=\frac{4\pi}3`,T`\cos\left(\pi+\frac\pi3\right)=-\cos\frac\pi3`],
 'Due giri completi portano al terzo quadrante. Una rotazione di mezzo giro cambia il segno del coseno. Resta il valore noto in corrispondenza di un terzo di pi greco.|Two full turns put the angle in the third quadrant. A half turn reverses the sign of the cosine. Use the known value at one third of pi.|Dos vueltas completas llevan al tercer cuadrante. Media vuelta cambia el signo del coseno. Usa el valor conocido para un tercio de pi.')
 s(3,'Semplifica $\\sin(\\pi-x)+\\cos(\\frac\\pi2+x)+\\sin(x+\\pi)$ e calcolane il valore con il dato assegnato.|Simplify $\\sin(\\pi-x)+\\cos(\\frac\\pi2+x)+\\sin(x+\\pi)$ and evaluate it using the given value.|Simplifica $\\sin(\\pi-x)+\\cos(\\frac\\pi2+x)+\\sin(x+\\pi)$ y calcula su valor con el dato indicado.',
 '4 11;-3 8;7 15;-9 16;8 19;-11 21;-5 14',(n,d)=>[T`\sin x=${fr(n,d)}`,fr(-n,d)],
 [T`\sin(\pi-x)=\sin x`,T`\cos\left(\frac\pi2+x\right)=-\sin x`,T`\sin(x+\pi)=-\sin x`,T`\sin x-\sin x-\sin x=-\sin x`],
 'I primi due addendi si annullano perché sono opposti. L’ultimo è l’opposto del valore assegnato, quindi qui è positivo.|The first two terms cancel because they are opposites. The last is the negative of the supplied value and is positive here.|Los dos primeros sumandos se anulan por ser opuestos. El último es el opuesto del valor dado y aquí es positivo.')


 parte('grafici','Immagine, periodo e sfasamento|Range, period and phase shift|Recorrido, período y desfase',['funzione-periodica','grafico-seno','grafico-coseno','grafico-tangente','sinusoide','periodo-sinusoide'])
 const onda=F('Massimo, minimo e linea mediana|Maximum, minimum and midline|Máximo, mínimo y línea media',polilinea(t=>[t,2*Math.sin(t)],0,4*Math.PI,120),'1.58,2.52,M;4.7,-2.86,m;11.65,0.42,b',{tratteggi:'0,0 12.57,0;0,2 12.57,2;0,-2 12.57,-2'})
 s(1,'Trova l’immagine della funzione sui reali.|Find the range of the function over the real numbers.|Halla el recorrido de la función en los reales.',
 '3 8;-4 7;5 -11;-6 -5;7 4;-9 13;8 -3',(a,d)=>['y='+P([a,T`\cos x`],[d]),'['+(d-Math.abs(a))+';'+(d+Math.abs(a))+']'],
 [T`-1\le\cos x\le1`,T`-8\le8\cos x\le8`,T`-8-3\le y\le8-3`],
 'Il coseno assume tutti i valori fra meno uno e uno. L’ampiezza è otto e la linea mediana è alla quota meno tre. Entrambi gli estremi sono raggiunti.|Cosine takes every value from minus one to one. The amplitude is eight and the midline is at minus three. Both endpoints are attained.|El coseno toma todos los valores entre menos uno y uno. La amplitud es ocho y la línea media está a menos tres. Se alcanzan ambos extremos.',onda)
 s(2,'Trova il minimo periodo positivo della funzione tangente trasformata.|Find the least positive period of the transformed tangent function.|Halla el menor período positivo de la función tangente transformada.',
 '3 7;4 9;5 11;6 13;8 5;9 4',(a,d)=>[T`y=\tan\left(${a}x+${pi(1,d)}\right)`,'T='+pi(1,a)])
 s(3,'Scrivi il periodo e lo spostamento orizzontale $h$ leggendo l’argomento nella forma $\\omega(x-h)$ senza aggiungere giri.|Find the period and horizontal shift $h$ by writing the argument as $\\omega(x-h)$ without adding full turns.|Halla el período y el desplazamiento horizontal $h$ escribiendo el argumento como $\\omega(x-h)$ sin añadir vueltas.',
 '2 3;3 4;4 5;5 6;6 7;7 8;5 3',(u,d)=>[T`y=3\sin\left(${u}x+${pi(1,d)}\right)-4`,D('T='+pi(2,u),'h='+pi(-1,d*u))],
 [T`5x+\frac\pi3=5\left(x+\frac{\pi}{15}\right)`,T`5T=2\pi,\quad -5h=\frac\pi3`,T`5\left(-\frac{\pi}{15}\right)+\frac\pi3=0`],
 'Raccogli il coefficiente della variabile. Il segno positivo all’interno della somma dà uno spostamento verso sinistra. Il periodo dipende soltanto dalla pulsazione.|Factor out the coefficient of the variable. The plus sign in the sum gives a shift to the left. The period depends only on angular frequency.|Extrae el coeficiente de la variable. El signo positivo de la suma da un desplazamiento a la izquierda. El período depende solo de la frecuencia angular.')

 parte('moto','Moto armonico e oscillazioni|Harmonic motion and oscillations|Movimiento armónico y oscilaciones',['moto-armonico','moto-armonico-circolare','periodo-sinusoide'])
 s(1,'Dalle posizioni estreme $m,M$ in centimetri trova l’ampiezza e la posizione di equilibrio in centimetri.|From the extreme positions $m,M$ in centimeters find the amplitude and equilibrium position in centimeters.|A partir de las posiciones extremas $m,M$ en centímetros halla la amplitud y la posición de equilibrio en centímetros.',
 '-9 7;-12 4;-13 11;3 17;-8 16;-15 -3',(u,v)=>[D('m='+u,'M='+v),D('A='+(v-u)/2,'b='+(u+v)/2)],null,null,onda)
 s(2,'Una proiezione compie $n$ oscillazioni complete in $t$ secondi. Calcola il periodo in secondi e la pulsazione in radianti al secondo.|A projection completes $n$ oscillations in $t$ seconds. Find the period in seconds and angular frequency in radians per second.|Una proyección realiza $n$ oscilaciones completas en $t$ segundos. Halla el período en segundos y la frecuencia angular en radianes por segundo.',
 '6 15;7 28;8 12;9 24;10 35;12 9;15 18',(n,t)=>[D('n='+n,'t='+t),D('T='+fr(t,n),T`\omega=${pi(2*n,t)}`)],
 [T`T=\frac tn=\frac{18}{15}=\frac65`,T`\omega=\frac{2\pi}{T}=2\pi\cdot\frac56`,T`\frac{5\pi}{3}\cdot\frac65=2\pi`],
 'Dividi il tempo per il numero di oscillazioni. In ciascun periodo la fase aumenta di un giro. Il prodotto fra periodo e pulsazione deve quindi dare due volte pi greco.|Divide elapsed time by the number of cycles. The phase advances by one full turn in a period, so the period times the angular frequency must equal twice pi.|Divide el tiempo por el número de oscilaciones. En cada período la fase aumenta una vuelta. El producto del período por la frecuencia angular debe dar dos veces pi.')
 s(3,'Il tempo è in secondi. Trova il primo istante positivo in cui la posizione raggiunge il massimo.|Time is in seconds. Find the first positive time when the position reaches its maximum.|El tiempo está en segundos. Halla el primer instante positivo en que la posición alcanza su máximo.',
 '2 3;3 5;4 6;5 7;7 8;8 9;6 4',(a,d)=>[T`x(t)=${a}\sin\left(${pi(1,d)}t-\frac\pi6\right)`,'t='+fr(2*d,3)+T`\,\mathrm{s}`],
 [T`\frac\pi4 t-\frac\pi6=\frac\pi2+2k\pi,\quad k\in\mathbb Z`,T`t=4\left(\frac23+2k\right)`,T`k=-1\ \Longrightarrow\ t<0,\qquad k=0\ \Longrightarrow\ t>0`],
 'L’ampiezza è positiva, quindi il massimo corrisponde al seno uguale a uno. La fase iniziale è negativa e cresce nel tempo. Il primo massimo si ottiene per $k=0$.|The amplitude is positive, so the maximum occurs when sine equals one. The phase starts negative and increases with time. The first maximum occurs for $k=0$.|La amplitud es positiva, así que el máximo se alcanza cuando el seno vale uno. La fase inicial es negativa y aumenta con el tiempo. El primer máximo se obtiene para $k=0$.')

 parte('inverse','Valori principali delle funzioni inverse|Principal values of inverse functions|Valores principales de las funciones inversas',['arcoseno','arcocoseno','arcotangente','composizione-inverse'])
 s(1,'Calcola il valore principale dell’arcocoseno in radianti.|Find the principal value of the inverse cosine in radians.|Halla el valor principal del arcocoseno en radianes.',
 '7 5;11 6;13 7;17 9;23 10;27 11',(n,d)=>[T`\arccos\left(\cos${pi(n,d)}\right)`,pi(Math.min(n%(2*d),2*d-n%(2*d)),d)])
 s(2,'Calcola il valore dell’arcoseno nel suo intervallo principale.|Evaluate the inverse sine in its principal interval.|Calcula el arcoseno en su intervalo principal.',
 '7 8;8 9;11 12;13 16;15 17;16 19;9 11',(n,d)=>[T`\arcsin\left(\sin${pi(n,d)}\right)`,pi(d-n,d)],
 [T`\frac{9\pi}{11}=\pi-\frac{2\pi}{11}`,T`\sin\frac{9\pi}{11}=\sin\frac{2\pi}{11}`,T`-\frac\pi2\le\frac{2\pi}{11}\le\frac\pi2`],
 'L’angolo dato è ottuso. L’angolo supplementare ha lo stesso seno e si trova nell’intervallo dei valori restituiti dall’arcoseno.|The given angle is obtuse. Its supplement has the same sine and lies in the range of the inverse sine.|El ángulo dado es obtuso. Su suplementario tiene el mismo seno y pertenece al recorrido del arcoseno.')
 s(3,'Trova l’angolo restituito dall’arcotangente, in radianti.|Find the angle returned by the inverse tangent, in radians.|Halla el ángulo que devuelve la arcotangente, en radianes.',
 '13 5;19 7;-23 6;31 8;-29 11;41 12;-19 8',(n,d)=>[T`\arctan\left(\tan\left(${pi(n,d)}\right)\right)`,pi(n-d*Math.round(n/d),d)],
 [T`-\frac{19\pi}{8}+2\pi=-\frac{3\pi}{8}`,T`\tan\left(-\frac{19\pi}8\right)=\tan\left(-\frac{3\pi}8\right)`,T`-\frac\pi2<-\frac{3\pi}8<\frac\pi2`],
 'La tangente ha periodo pari a mezzo giro. Aggiungi un multiplo di questo periodo fino a ottenere un angolo strettamente compreso fra meno e più un quarto di giro.|Tangent has a period of half a turn. Add a multiple of that period until the angle lies strictly between minus and plus a quarter turn.|La tangente tiene período de media vuelta. Suma un múltiplo de este período hasta obtener un ángulo estrictamente comprendido entre menos y más un cuarto de vuelta.')
}
