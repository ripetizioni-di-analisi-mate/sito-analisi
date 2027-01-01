export default function({parte,gruppo,es,guida}){
  const T=String.raw;
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const dec=x=>String(Number(x.toPrecision(12))).replace('.','{,}');
  function fr(a,b=1){
    const d=gcd(a,b);
    if(!b)throw Error('Denominatore nullo');
    return Math.abs(b)===d?String(a/b):(a*b<0?'-':'')+T`\dfrac{${Math.abs(a)/d}}{${Math.abs(b)/d}}`;
  }
  // Il settimo caso, dove presente, è riservato alla guida svolta.
  function s(l,testo,dati,modello,f,passi,nota){
    gruppo(testo);
    for(const [j,row] of dati.split(';').entries()){
      const v=row.trim().split(/\s+/).map(Number);
      const t=typeof modello==='function'?modello(...v):modello.replace(/@(\d)/g,(_,k)=>dec(v[k-1]));
      const r=f(...v);
      if(j<6)es(l,t,typeof r==='number'?dec(r):r);
      else guida(testo,[t,...passi.split(';'),typeof r==='number'?dec(r):r],nota);
    }
  }

  const fact=n=>n<2?1:n*fact(n-1);
  const D=(n,k)=>fact(n)/fact(n-k);
  const C=(n,k)=>k<0||k>n?0:D(n,k)/fact(k);

  parte('conteggio','Dai conteggi alle probabilità|From counts to probabilities|Del recuento a la probabilidad',['disposizioni-permutazioni','combinazioni','eventi','probabilita-classica','evento-contrario']);
  s(1,T`Fra $N$ persone distinte in fila in ordine casuale uniforme, $H$ hanno un badge. Qual è la probabilità che la prima e l’ultima abbiano entrambe il badge?|Of $N$ distinct people in a uniformly random line, $H$ wear badges. What is the probability that both the first and last wear badges?|De $N$ personas distintas en una fila de orden aleatorio uniforme, $H$ llevan distintivo. ¿Cuál es la probabilidad de que la primera y la última lleven distintivo?`,
    '12 5;14 7;15 6;20 8;9 4;18 7',
    T`N=@1,\qquad H=@2`,(n,h)=>fr(h*(h-1),n*(n-1)));
  s(2,T`Fra $N$ brani distinti, $b$ sono strumentali. Si estraggono uniformemente tre brani senza ripetizioni. Calcola la probabilità di averne almeno uno strumentale.|Among $N$ distinct tracks, $b$ are instrumental. Three are chosen uniformly without replacement. Find the probability of at least one instrumental track.|De $N$ canciones distintas, $b$ son instrumentales. Se eligen tres uniformemente sin repetición. Calcula la probabilidad de tener al menos una instrumental.`,
    '13 4;10 7;15 8;8 3;12 6;9 7;11 5',
    T`N=@1,\qquad b=@2,\qquad k=3`,(n,b)=>fr(C(n,3)-C(n-b,3),C(n,3)),
    T`\dbinom{11}3=165,\qquad \dbinom63=20;P=1-\dfrac{20}{165};P=\dfrac{145}{165}`,
    T`L’ordine non incide. Togli dal totale le terne scelte fra i sei brani non strumentali. Come controllo, le terne con uno, due o tre strumentali sono rispettivamente $75,60,10$ e sommano a $145$.|Order is irrelevant. Remove triples drawn from the six noninstrumental tracks. As a check the counts with one, two or three instrumental tracks are $75,60,10$ respectively and sum to $145$.|El orden no influye. Quita los tríos elegidos entre las seis canciones no instrumentales. Como control, los tríos con una, dos o tres instrumentales son $75,60,10$ respectivamente y suman $145$.`);
  s(3,T`Si mescolano uniformemente $n$ carte distinte, di cui $r$ rosse. Trova la probabilità che tutte le rosse formino un unico blocco consecutivo.|Shuffle $n$ distinct cards uniformly, with $r$ red cards. Find the probability that all red cards form one consecutive block.|Se barajan uniformemente $n$ cartas distintas, de las que $r$ son rojas. Halla la probabilidad de que todas las rojas formen un único bloque consecutivo.`,
    '17 4;19 5;10 3;14 4;12 5;15 3;9 3',
    T`n=@1,\qquad r=@2`,(n,r)=>fr(n-r+1,C(n,r)),
    T`\dbinom93=84;\qquad9-3+1=7;P=\dfrac7{84}`,
    T`Le posizioni delle rosse sono equiprobabili. Il blocco può iniziare dal primo al settimo posto. Se invece distingui tutte le carte, il blocco si ordina come un oggetto e il rapporto diventa $\dfrac{7!\,3!}{9!}=\dfrac1{12}$.|The sets of red positions are equally likely. The block may start anywhere from position one through seven. Distinguishing all cards and ordering the block as one object gives $\dfrac{7!\,3!}{9!}=\dfrac1{12}$.|Los conjuntos de posiciones rojas son equiprobables. El bloque puede empezar del primer al séptimo puesto. Al distinguir todas las cartas y ordenar el bloque como un objeto se obtiene $\dfrac{7!\,3!}{9!}=\dfrac1{12}$.`);

  parte('condizionata','Eventi condizionati e cause|Conditional events and causes|Sucesos condicionados y causas',['teorema-somma','probabilita-condizionata','teorema-prodotto','eventi-indipendenti','disintegrazione','teorema-bayes']);
  s(1,T`Per due eventi indipendenti di probabilità $p,q$ calcola la probabilità che avvenga almeno uno dei due.|For independent events of probabilities $p,q$ find the probability that at least one occurs.|Para dos sucesos independientes de probabilidades $p,q$ calcula la probabilidad de que ocurra al menos uno.`,
    '72 40;25 32;16 45;35 70;65 30;55 80',
    T`p=@1\,\%,\qquad q=@2\,\%`,(p,q)=>fr(100*(p+q)-p*q,10000));
  s(2,T`In un archivio il $p$ per cento delle immagini è a colori. Fra le immagini a colori il $q$ per cento è panoramico, contro il $u$ per cento delle altre. Scegliendo uniformemente un’immagine, qual è la probabilità che sia panoramica?|In an archive $p$ percent of images are in colour. Of colour images $q$ percent are panoramic, compared with $u$ percent of the others. What is the probability that a uniformly chosen image is panoramic?|En un archivo el $p$ por ciento de las imágenes es en color. Entre las imágenes en color el $q$ por ciento es panorámico frente al $u$ por ciento de las demás. ¿Cuál es la probabilidad de que una imagen elegida uniformemente sea panorámica?`,
    '35 24 10;60 18 30;72 20 25;80 15 5;25 36 20;45 30 12;40 35 15',
    T`p=@1,\qquad q=@2,\qquad u=@3`,(p,q,u)=>fr(p*q+(100-p)*u,10000),
    T`P(C\cap A)=0{,}40\cdot0{,}35=0{,}14;P(\overline C\cap A)=0{,}60\cdot0{,}15=0{,}09;P(A)=0{,}14+0{,}09`,
    T`Chiama $C$ il colore e $A$ il formato panoramico. Le due categorie di colore formano una partizione. Somma i contributi pesati. Il risultato è compreso fra le due quote e più vicino al $15\,\%$, relativo al gruppo maggiore.|Let $C$ mean colour and $A$ panoramic format. The colour categories form a partition. Add the weighted contributions. The result lies between the two shares, closer to $15\,\%$, which applies to the larger group.|Llama $C$ al color y $A$ al formato panorámico. Las categorías de color forman una partición. Suma las contribuciones ponderadas. El resultado queda entre las dos proporciones y más cerca del $15\,\%$, del grupo mayor.`);
  s(3,T`Si sceglie una delle tre monete equiprobabili. Le probabilità di testa sono $p,q,r$ nell’ordine. La moneta scelta viene lanciata due volte in modo indipendente. Data una testa e una croce, quanto è probabile che sia la seconda moneta?|Choose one of three equally likely coins. Their head probabilities are $p,q,r$ in order. Toss the selected coin twice independently. Given one head and one tail, what is the probability of the second coin?|Se elige una de tres monedas equiprobables. Sus probabilidades de cara son $p,q,r$ en orden. Se lanza dos veces la elegida de forma independiente. Dadas una cara y una cruz, ¿cuál es la probabilidad de que sea la segunda moneda?`,
    '20 40 60;10 50 80;25 75 40;35 20 90;60 30 25;15 80 50;20 50 70',
    T`(p,q,r)=(@1\,\%,@2\,\%,@3\,\%)`,
    (p,q,r)=>fr(q*(100-q),p*(100-p)+q*(100-q)+r*(100-r)),
    T`P(E\mid i)=2p_i(1-p_i);\quad(0{,}32,\ 0{,}50,\ 0{,}42);P(2\mid E)=\dfrac{0{,}50}{0{,}32+0{,}50+0{,}42}`,
    T`L’evento $E$ comprende i due ordini dei risultati. Calcolane la probabilità per ogni moneta e applica Bayes. I pesi iniziali uguali si semplificano. La seconda moneta rende l’evento più probabile e il suo peso supera $\dfrac13$.|Event $E$ includes both outcome orders. Compute its probability for each coin and apply Bayes’ theorem. Equal prior weights cancel. The second coin makes the event most likely and its weight rises above $\dfrac13$.|El suceso $E$ comprende los dos órdenes de resultados. Calcula su probabilidad para cada moneda y aplica Bayes. Los pesos iniciales iguales se simplifican. La segunda moneda hace más probable el suceso y su peso supera $\dfrac13$.`);

  parte('discrete','Valore medio, equità e varianza|Expectation, fairness and variance|Esperanza, equidad y varianza',['variabile-aleatoria-discreta','valore-medio','gioco-equo','varianza','calcolo-varianza','trasformazione-lineare']);
  s(1,T`Un gioco assegna $a,b,c$ punti con probabilità rispettive $\dfrac12,\dfrac13,\dfrac16$. Quale costo fisso in punti rende il gioco equo?|A game awards $a,b,c$ points with probabilities $\dfrac12,\dfrac13,\dfrac16$ respectively. What fixed entry cost in points makes the game fair?|Un juego otorga $a,b,c$ puntos con probabilidades respectivas $\dfrac12,\dfrac13,\dfrac16$. ¿Qué coste fijo en puntos hace justo el juego?`,
    '2 6 18;1 5 15;3 7 11;4 9 16;6 8 21;2 3 19',
    T`(a,b,c)=(@1,@2,@3)`,(a,b,c)=>fr(3*a+2*b+c,6));
  s(2,T`La variabile $X$ assume i valori $-a,0,a$ con probabilità rispettive $p,1-2p,p$. Trova la varianza di $Y=b-2X$.|Variable $X$ takes values $-a,0,a$ with probabilities $p,1-2p,p$ respectively. Find the variance of $Y=b-2X$.|La variable $X$ toma los valores $-a,0,a$ con probabilidades respectivas $p,1-2p,p$. Halla la varianza de $Y=b-2X$.`,
    '3 15 7;6 25 11;5 12 6;7 20 4;2 35 9;8 10 5;4 30 3',
    T`a=@1,\quad p=@2\,\%,\quad b=@3`,(a,p,b)=>fr(8*a*a*p,100),
    T`M(X)=-4\cdot0{,}3+4\cdot0{,}3=0;M(X^2)=16(0{,}3+0{,}3)=9{,}6;\operatorname{var}(Y)=(-2)^2(9{,}6-0^2)`,
    T`La simmetria annulla la media. La traslazione non cambia la varianza, mentre il fattore moltiplicativo va elevato al quadrato. Gli scarti di $Y$ sono $8,0,-8$, quindi il controllo dà $64\cdot0{,}6=38{,}4$.|Symmetry makes the mean zero. Translation leaves variance unchanged and the scale factor must be squared. Deviations of $Y$ are $8,0,-8$, so the check gives $64\cdot0{,}6=38{,}4$.|La simetría anula la media. La traslación conserva la varianza y el factor de escala se eleva al cuadrado. Las desviaciones de $Y$ son $8,0,-8$, por lo que la comprobación da $64\cdot0{,}6=38{,}4$.`);
  s(3,T`La variabile $X$ assume soltanto $0,1,2$. Conoscendo la media e il secondo momento, ricostruisci nell’ordine le tre probabilità.|Variable $X$ takes only $0,1,2$. Given the mean and second moment, recover the three probabilities in order.|La variable $X$ solo toma $0,1,2$. Con la media y el segundo momento reconstruye las tres probabilidades en orden.`,
    '20 30;25 60;15 40;40 30;50 15;30 45;30 20',
    (u,v)=>T`M(X)=${dec((u+2*v)/100)},\qquad M(X^2)=${dec((u+4*v)/100)}`,
    (u,v)=>T`\left(${fr(100-u-v,100)},${fr(u,100)},${fr(v,100)}\right)`,
    T`p_1+2p_2=0{,}7,\qquad p_1+4p_2=1{,}1;2p_2=0{,}4,\quad p_2=0{,}2;\quad p_1=0{,}7-0{,}4=0{,}3,\qquad p_0=1-0{,}5`,
    T`Indica con $p_j$ la probabilità di $j$. Sottrai le equazioni dei momenti per isolare l’ultima probabilità. Usa la somma unitaria per la prima. Tutti i pesi sono positivi e il secondo momento torna, $0{,}3+4\cdot0{,}2=1{,}1$.|Let $p_j$ be the probability of $j$. Subtract the moment equations to isolate the last probability. Use the unit sum for the first. All weights are positive and the second moment checks, $0{,}3+4\cdot0{,}2=1{,}1$.|Llama $p_j$ a la probabilidad de $j$. Resta las ecuaciones de los momentos para aislar la última probabilidad. Usa la suma unitaria para la primera. Todos los pesos son positivos y el segundo momento se verifica, $0{,}3+4\cdot0{,}2=1{,}1$.`);


  parte('binomiale','Distribuzione binomiale|Binomial distribution|Distribución binomial',['distribuzione-binomiale','media-varianza-binomiale']);
  s(1,T`Per una variabile binomiale di parametri $n,p$ determina valore medio e varianza.|For a binomial variable with parameters $n,p$ find the mean and variance.|Para una variable binomial de parámetros $n,p$ halla la media y la varianza.`,
    '24 25;15 40;32 75;18 30;45 60;50 15',
    T`n=@1,\qquad p=@2\,\%`,(n,p)=>T`M(X)=${fr(n*p,100)},\qquad \operatorname{var}(X)=${fr(n*p*(100-p),10000)}`);
  s(2,T`Per $X$ binomiale trova il rapporto tra la probabilità di $k+1$ successi e quella di $k$ successi, in quest’ordine.|For binomial $X$ find the ratio of the probability of $k+1$ successes to the probability of $k$ successes.|Para $X$ binomial halla el cociente de la probabilidad de $k+1$ éxitos entre la probabilidad de $k$ éxitos.`,
    '12 20 2;15 30 4;10 60 5;18 50 9;16 25 3;11 40 4;14 25 2',
    T`n=@1,\qquad p=@2\,\%,\qquad k=@3`,
    (n,p,k)=>fr((n-k)*p,(k+1)*(100-p)),
    T`\dfrac{P(X=3)}{P(X=2)}=\dfrac{\dbinom{14}3}{\dbinom{14}2}\cdot\dfrac{p}{1-p};\dfrac{\dbinom{14}3}{\dbinom{14}2}=\dfrac{12}3=4;\quad4\cdot\dfrac{0{,}25}{0{,}75}`,
    T`Dividi i due termini binomiali. Rimangono un fattore di successo in più e uno di insuccesso in meno. Controlla il rapporto dei coefficienti con $\dfrac{364}{91}=4$. Il rapporto finale supera uno perché tre successi sono più probabili di due.|Divide the binomial terms. One extra success factor and one fewer failure factor remain. Check the coefficient ratio with $\dfrac{364}{91}=4$. The final ratio exceeds one since three successes are more likely than two.|Divide los términos binomiales. Queda un factor de éxito más y uno de fracaso menos. Comprueba el cociente de los coeficientes con $\dfrac{364}{91}=4$. El cociente final supera uno porque tres éxitos son más probables que dos.`);
  s(3,T`Una variabile binomiale ha media positiva e varianza note. Trova $n$ e $p$.|A binomial variable has the given positive mean and variance. Find $n$ and $p$.|Una variable binomial tiene media positiva y varianza conocidas. Halla $n$ y $p$.`,
    '20 40;25 60;16 25;40 15;30 70;18 50;24 75',
    (n,p)=>T`M(X)=${dec(n*p/100)},\quad\operatorname{var}(X)=${dec(n*p*(100-p)/10000)}`,
    (n,p)=>T`n=${n},\qquad p=${fr(p,100)}`,
    T`np=18,\qquad np(1-p)=4{,}5;1-p=\dfrac{4{,}5}{18}=\dfrac14,\quad p=\dfrac34;n=18\cdot\dfrac43`,
    T`La media positiva permette di dividere le due equazioni. Ottieni la probabilità di insuccesso e poi il numero di prove. Il numero è intero e $24\cdot\dfrac34\cdot\dfrac14=4{,}5$.|The positive mean permits division of the equations. This gives the failure probability and then the trial count. The count is an integer and $24\cdot\dfrac34\cdot\dfrac14=4{,}5$.|La media positiva permite dividir las ecuaciones. Así obtienes la probabilidad de fracaso y luego el número de pruebas. Es un entero y $24\cdot\dfrac34\cdot\dfrac14=4{,}5$.`);

  parte('poisson','Conteggi di Poisson|Poisson counts|Recuentos de Poisson',['distribuzione-poisson','media-varianza-poisson','approssimazione-poisson']);
  s(1,T`Un contatore segue una distribuzione di Poisson con deviazione standard $\sigma$. Trova la probabilità di osservare zero eventi.|A counter follows a Poisson distribution with standard deviation $\sigma$. Find the probability of observing zero events.|Un contador sigue una distribución de Poisson con desviación típica $\sigma$. Halla la probabilidad de observar cero sucesos.`,
    '2;3;4;5;6;7',
    T`\sigma=@1,\quad P(X=0)=\,?`,d=>T`e^{-${d*d}}`);
  s(2,T`I messaggi seguono un processo di Poisson omogeneo con media oraria $m$. Calcola la probabilità di ricevere esattamente due messaggi in $t$ minuti.|Messages follow a homogeneous Poisson process with hourly mean $m$. Find the probability of receiving exactly two messages in $t$ minutes.|Los mensajes siguen un proceso de Poisson homogéneo con media horaria $m$. Calcula la probabilidad de recibir exactamente dos mensajes en $t$ minutos.`,
    '8 15;15 12;12 20;20 15;18 20;21 20;9 20',
    T`m=@1,\qquad t=@2`,
    (m,t)=>T`${fr((m*t/60)**2,2)}e^{-${m*t/60}}`,
    T`\lambda=9\cdot\dfrac{20}{60}=3;P(X=2)=\dfrac{\lambda^2}{2!}e^{-\lambda};P(X=2)=\dfrac{3^2}2e^{-3}`,
    T`Adatta la media alla durata osservata prima di applicare la formula. Venti minuti sono un terzo d’ora. Come controllo, per media tre il conteggio tre ha la stessa probabilità, dato che $\dfrac{27}6=\dfrac92$.|Scale the mean to the time observed before applying the formula. Twenty minutes is one third of an hour. As a check, for mean three the count three has the same probability since $\dfrac{27}6=\dfrac92$.|Ajusta la media al tiempo observado antes de aplicar la fórmula. Veinte minutos son un tercio de hora. Como control, con media tres el recuento tres tiene la misma probabilidad porque $\dfrac{27}6=\dfrac92$.`);
  s(3,T`In $n$ prove indipendenti un errore ha probabilità $p$ in ogni prova. Stima con Poisson la probabilità di due o più errori, lasciando la stima in forma esponenziale.|In $n$ independent trials the error probability is $p$ in each trial. Use Poisson to estimate the probability of two or more errors, leaving the estimate in exponential form.|En $n$ pruebas independientes la probabilidad de error es $p$ en cada prueba. Estima con Poisson la probabilidad de dos o más errores y deja la estimación en forma exponencial.`,
    '800 0.0025;1500 0.002;5000 0.0008;2500 0.002;1200 0.005;7000 0.001;4000 0.0005',
    T`n=@1,\qquad p=@2`,
    (n,p)=>T`P(X\ge2)\simeq1-${1+n*p}e^{-${n*p}}`,
    T`\lambda=np=4000\cdot0{,}0005=2;P(X=0)\simeq e^{-2},\qquad P(X=1)\simeq 2e^{-2};P(X\ge2)=1-P(X=0)-P(X=1)`,
    T`Il numero di prove è grande e la probabilità individuale piccola. Sostituisci la binomiale con una Poisson di uguale media e usa l’evento contrario. La stima è positiva perché $e^2>3$ e resta inferiore a uno.|There are many trials with a small individual probability. Replace the binomial by a Poisson distribution with the same mean and use the complement. The estimate is positive because $e^2>3$ and remains below one.|Hay muchas pruebas con probabilidad individual pequeña. Sustituye la binomial por una Poisson de igual media y usa el complementario. La estimación es positiva porque $e^2>3$ y sigue siendo inferior a uno.`);

  parte('densita','Densità, ripartizione e momenti|Density, cumulative distribution and moments|Densidad, distribución acumulada y momentos',['densita-probabilita','funzione-ripartizione','media-varianza-continua']);
  s(1,T`Per la variabile continua $X$ si danno due valori della funzione di ripartizione. Trova $P(a<X<b)$ con $a<b$.|For continuous $X$ two cumulative distribution values are given. Find $P(a<X<b)$ with $a<b$.|Para $X$ continua se dan dos valores de la función de distribución. Halla $P(a<X<b)$ con $a<b$.`,
    '18 62;25 91;31 46;7 69;15 55;24 72',
    (a,b)=>T`F(a)=${dec(a/100)},\qquad F(b)=${dec(b/100)}`,(a,b)=>fr(b-a,100));
  s(2,T`Trova $c$ affinché la funzione indicata, nulla fuori dall’intervallo assegnato, sia una densità.|Find $c$ so that the given function, zero outside the stated interval, is a density.|Halla $c$ para que la función indicada, nula fuera del intervalo dado, sea una densidad.`,
    '1 3;2 5;3 7;5 8;4 10;2 4;3 5',
    T`f(x)=c(x-@1)^2,\quad @1\le x\le @2`,(a,b)=>'c='+fr(3,(b-a)**3),
    T`1=\int_3^5c(x-3)^2\,dx;\quad1=c\left[\dfrac{(x-3)^3}3\right]_3^5;\quad1=c\cdot\dfrac83`,
    T`La densità deve essere non negativa e avere integrale totale uno. Integra la potenza traslata usando gli estremi. La costante è positiva e $\dfrac38\cdot\dfrac83=1$.|A density must be nonnegative and integrate to one. Integrate the shifted power using the endpoints. The constant is positive and $\dfrac38\cdot\dfrac83=1$.|La densidad debe ser no negativa y su integral total debe valer uno. Integra la potencia trasladada usando los extremos. La constante es positiva y $\dfrac38\cdot\dfrac83=1$.`);
  s(3,T`La densità di $X$ vale zero fuori dall’intervallo indicato. Calcola il valore medio e la varianza.|The density of $X$ is zero outside the indicated interval. Compute the mean and variance.|La densidad de $X$ es cero fuera del intervalo dado. Calcula la media y la varianza.`,
    '3;4;5;7;8;10;6',
    a=>T`f(x)=\dfrac{2(${a}-x)}{${a*a}},\quad 0\le x\le ${a}`,
    a=>T`M(X)=${fr(a,3)},\qquad\operatorname{var}(X)=${fr(a*a,18)}`,
    T`M(X)=\dfrac1{18}\int_0^6(6x-x^2)\,dx=\dfrac{108-72}{18}=2;M(X^2)=\dfrac1{18}\int_0^6(6x^2-x^3)\,dx=\dfrac{432-324}{18}=6;\operatorname{var}(X)=6-2^2`,
    T`Moltiplica la densità per la variabile e per il suo quadrato nei due integrali. Sottrai il quadrato della media dal secondo momento. La media è inferiore al punto medio tre, coerentemente con una densità decrescente.|Multiply the density by the variable and its square in the two integrals. Subtract the squared mean from the second moment. The mean is below the midpoint three, consistent with a decreasing density.|Multiplica la densidad por la variable y por su cuadrado en las dos integrales. Resta el cuadrado de la media al segundo momento. La media queda por debajo del punto medio tres, en consonancia con una densidad decreciente.`);


  parte('durate','Uniforme ed esponenziale|Uniform and exponential laws|Uniforme y exponencial',['distribuzione-uniforme','distribuzione-esponenziale','assenza-memoria']);
  s(1,T`Il tempo in minuti ha legge uniforme sull’intervallo indicato. Calcola la probabilità che appartenga anche alla finestra $I$.|The time in minutes is uniform on the given interval. Find the probability that it is also in the window $I$.|El tiempo en minutos tiene distribución uniforme en el intervalo dado. Halla la probabilidad de que esté también en la ventana $I$.`,
    '2 16 0 7;5 20 12 23;3 11 0 3;7 15 9 12;3 12 1 17;5 17 10 18',
    T`X\sim U[@1,@2],\qquad I=[@3,@4]`,(a,b,c,d)=>fr(Math.max(0,Math.min(b,d)-Math.max(a,c)),b-a));
  s(2,T`La durata esponenziale $X$ in ore ha media $m$. Sapendo che ha già superato $a$ ore, trova la probabilità che termini entro l’ora $b$ dall’inizio.|Exponential lifetime $X$ in hours has mean $m$. Given that it has exceeded $a$ hours, find the probability that it ends by hour $b$ from the start.|La duración exponencial $X$ en horas tiene media $m$. Sabiendo que ha superado $a$ horas, halla la probabilidad de que termine antes de cumplirse $b$ horas desde el inicio.`,
    '3 6 12;4 7 19;5 8 13;8 5 9;6 9 17;10 3 19;6 4 13',
    T`m=@1,\quad a=@2,\quad b=@3`,(m,a,b)=>T`1-e^{${fr(a-b,m)}}`,
    T`\lambda=\dfrac16,\qquad b-a=13-4=9;P(X>13\mid X>4)=P(X>9)=e^{-\frac96};P(X\le13\mid X>4)=1-e^{-\frac96}`,
    T`Usa l’assenza di memoria. Restano nove ore fino alla soglia finale. Prendi il complementare della probabilità di sopravvivere per altre nove ore. Il controllo è il rapporto $\dfrac{e^{-\frac{13}6}}{e^{-\frac46}}=e^{-\frac32}$ per la coda.|Use the memoryless property. Nine hours remain until the final threshold. Take the complement of survival for another nine hours. Check the tail by the ratio $\dfrac{e^{-\frac{13}6}}{e^{-\frac46}}=e^{-\frac32}$.|Usa la falta de memoria. Quedan nueve horas hasta el umbral final. Toma el complementario de sobrevivir otras nueve horas. Comprueba la cola con el cociente $\dfrac{e^{-\frac{13}6}}{e^{-\frac46}}=e^{-\frac32}$.`);
  s(3,T`Il tempo di attesa $X$ è esponenziale. È nota la probabilità di superare $t$ minuti. Qual è la probabilità di attendere fra $2t$ e $4t$ minuti?|Waiting time $X$ is exponential. The probability of exceeding $t$ minutes is known. What is the probability of waiting between $2t$ and $4t$ minutes?|La espera $X$ es exponencial. Se conoce la probabilidad de superar $t$ minutos. ¿Cuál es la probabilidad de esperar entre $2t$ y $4t$ minutos?`,
    '3 1 3;7 2 3;5 3 4;4 1 5;6 2 5;9 4 5;8 1 2',
    T`t=@1,\qquad P(X>t)=\dfrac{@2}{@3}`,(t,a,b)=>fr(a*a*(b*b-a*a),b**4),
    T`e^{-8\lambda}=\dfrac12;P(X>16)=\left(\dfrac12\right)^2=\dfrac14;P(X>32)=\left(\dfrac12\right)^4=\dfrac1{16};P(16<X<32)=\dfrac14-\dfrac1{16}`,
    T`Raddoppiare il tempo eleva al quadrato la probabilità di superarlo. Sottrai le code ai due estremi. La continuità rende irrilevanti gli estremi inclusi o esclusi. La probabilità è inferiore a $\dfrac14$ come deve essere.|Doubling time squares the survival probability. Subtract the tails at the two endpoints. Continuity means endpoint inclusion does not matter. The probability is below $\dfrac14$ as required.|Duplicar el tiempo eleva al cuadrado la probabilidad de superarlo. Resta las colas de los extremos. Por continuidad da igual incluir o excluir los extremos. La probabilidad es inferior a $\dfrac14$ como debe ser.`);

  parte('normale','Normale, intervalli e soglie|Normal law, intervals and cutoffs|Normal, intervalos y umbrales',['distribuzione-normale','normale-standard','standardizzazione','regola-tre-sigma']);
  s(1,T`Per una normale di media $\mu$ e deviazione standard $\sigma$ trova gli estremi della fascia centrata sulla media che si estende per tre deviazioni standard da ciascun lato.|For a normal variable with mean $\mu$ and standard deviation $\sigma$ find the bounds of the interval extending three standard deviations on each side of the mean.|Para una normal de media $\mu$ y desviación típica $\sigma$ halla los extremos del intervalo que abarca tres desviaciones típicas a cada lado de la media.`,
    '52 4;125 8;74 3;95 6;38 7;215 11',
    T`\mu=@1,\qquad\sigma=@2`,(m,d)=>T`[${m-3*d},${m+3*d}]`);
  const cdf=z=>({'0.5':0.6915,1:0.8413,'1.5':0.9332,2:0.9772,'2.5':0.9938,3:0.9987})[z];
  s(2,T`Per $X$ normale di media $\mu$ e deviazione standard $\sigma$ trova la probabilità dell’intervallo $I$ usando i valori arrotondati di $\Phi$ forniti.|For normal $X$ with mean $\mu$ and standard deviation $\sigma$ find the probability of interval $I$ using the rounded values of $\Phi$ provided.|Para $X$ normal de media $\mu$ y desviación típica $\sigma$ halla la probabilidad del intervalo $I$ usando los valores redondeados de $\Phi$ dados.`,
    '60 8 1 1.5;80 6 0.5 2;40 4 1.5 2.5;120 10 2 3;70 8 0.5 1;90 4 1 2.5;50 6 1.5 2',
    (m,d,a,b)=>T`\begin{gathered}\mu=${m},\quad\sigma=${d},\quad I=[${m-d*a},${m+d*b}]\\\Phi(${dec(a)})=${dec(cdf(a))},\quad \Phi(${dec(b)})=${dec(cdf(b))}\end{gathered}`,
    (m,d,a,b)=>T`P(X\in I)\simeq${dec(cdf(a)+cdf(b)-1)}`,
    T`\dfrac{41-50}6=-1{,}5,\qquad \dfrac{62-50}6=2;\Phi(-1{,}5)=1-0{,}9332=0{,}0668;\Phi(2)-\Phi(-1{,}5)\simeq0{,}9772-0{,}0668`,
    T`Standardizza entrambi gli estremi. Trasforma l’argomento negativo con la simmetria e sottrai le due probabilità cumulate. Le code lasciate fuori hanno somma $0{,}0668+0{,}0228=0{,}0896$, coerente con il risultato.|Standardise both endpoints. Use symmetry for the negative argument and subtract the cumulative probabilities. The omitted tails sum to $0{,}0668+0{,}0228=0{,}0896$, consistent with the result.|Tipifica ambos extremos. Usa la simetría para el argumento negativo y resta las probabilidades acumuladas. Las colas excluidas suman $0{,}0668+0{,}0228=0{,}0896$, de acuerdo con el resultado.`);
  s(3,T`Per una normale di media $\mu$ e deviazione standard $\sigma$ incognita, l’intervallo $[\mu-h,\mu+h]$ contiene circa il $95\,\%$ della probabilità. Usa $\Phi(1{,}96)\simeq0{,}975$ e stima $\sigma$.|For a normal variable with mean $\mu$ and unknown standard deviation $\sigma$, the interval $[\mu-h,\mu+h]$ contains about $95\,\%$ of the probability. Use $\Phi(1{,}96)\simeq0{,}975$ to estimate $\sigma$.|Para una normal de media $\mu$ y desviación típica $\sigma$ desconocida, el intervalo $[\mu-h,\mu+h]$ contiene cerca del $95\,\%$ de probabilidad. Usa $\Phi(1{,}96)\simeq0{,}975$ para estimar $\sigma$.`,
    '35 3;44 5;52 6;60 8;78 10;92 12;31 4',
    (m,d)=>T`\mu=${m},\qquad h=${dec(1.96*d)}`,(m,d)=>T`\sigma\simeq${d}`,
    T`\dfrac{1-0{,}95}{2}=0{,}025;\Phi\left(\dfrac{7{,}84}{\sigma}\right)\simeq1-0{,}025=0{,}975;\dfrac{7{,}84}{\sigma}\simeq1{,}96`,
    T`Le due code hanno uguale probabilità. Alla soglia superiore corrisponde la cumulata indicata, quindi dividi la semiampiezza per il valore standard. Con la stima trovata $1{,}96\cdot4=7{,}84$ ricostruisce la distanza dalla media.|Both tails have the same probability. The upper endpoint corresponds to the given cumulative probability, so divide the half-width by the standard score. The estimate gives $1{,}96\cdot4=7{,}84$, recovering the distance from the mean.|Las colas tienen igual probabilidad. Al extremo superior corresponde la probabilidad acumulada dada, así que divide la semiamplitud por el valor tipificado. La estimación da $1{,}96\cdot4=7{,}84$ y recupera la distancia a la media.`);
}
