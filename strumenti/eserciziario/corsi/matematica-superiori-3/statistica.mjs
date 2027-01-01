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

  parte('soglie','Conteggi, quote e cumulate|Counts, proportions and cumulative frequencies|Recuentos, proporciones y frecuencias acumuladas',['frequenze','cumulata']);
  s(1,T`Una biblioteca registra i prestiti per lettore. $F(k)$ conta chi ha preso al massimo $k$ libri. Quanti lettori hanno preso da tre a cinque libri inclusi?|A library records loans per reader. $F(k)$ counts readers who borrowed at most $k$ books. How many borrowed three to five books inclusive?|Una biblioteca registra los préstamos por lector. $F(k)$ cuenta a quienes tomaron como máximo $k$ libros. ¿Cuántos tomaron entre tres y cinco libros, ambos incluidos?`,
    '14 20 38;27 30 55;15 21 24;33 34 56;9 13 40;24 31 44',
    T`F(2)=@1,\quad F(3)=@2,\quad F(5)=@3`,(a,b,c)=>c-a);
  s(2,T`Fra $N$ elaborati il $p$ per cento ha al massimo un errore e il $q$ per cento ne ha al massimo due. Le percentuali sono esatte. Quanti elaborati hanno proprio due errori?|Of $N$ papers, $p$ percent have at most one error and $q$ percent have at most two. Both percentages are exact. How many papers have exactly two errors?|De $N$ trabajos, el $p$ por ciento tiene como máximo un error y el $q$ por ciento tiene como máximo dos. Los porcentajes son exactos. ¿Cuántos trabajos tienen exactamente dos errores?`,
    '40 35 65;80 25 70;60 40 85;120 15 65;75 24 72;50 38 76;125 36 68',
    T`N=@1,\qquad p=@2,\qquad q=@3`,(N,p,q)=>N*(q-p)/100,
    T`F(1)=125\cdot\dfrac{36}{100}=45;F(2)=125\cdot\dfrac{68}{100}=85;n_2=F(2)-F(1)=85-45`,
    T`Le due percentuali si riferiscono agli stessi elaborati. La seconda cumulata include il gruppo della prima. Sottrai per isolare il salto in due. Come controllo, $32\,\%$ di $125$ è $40$.|Both percentages refer to the same set of papers. The second cumulative count includes the first group. Subtract to isolate the jump at two. As a check, $32\,\%$ of $125$ is $40$.|Ambos porcentajes se refieren a los mismos trabajos. El segundo recuento acumulado incluye el primer grupo. Resta para aislar el salto en dos. Como comprobación, el $32\,\%$ de $125$ es $40$.`);
  s(3,T`Un sondaggio ammette una sola risposta. Con $a$ voti su $N$ la proposta è sotto la quota $p\,\%$. Quanti nuovi voti tutti a favore servono come minimo per raggiungere o superare la quota?|A poll allows one answer per person. With $a$ votes out of $N$ the proposal is below the target of $p\,\%$. How many additional votes, all in favour, are needed at minimum to meet or exceed the target?|Una encuesta admite una sola respuesta por persona. Con $a$ votos de $N$ la propuesta está por debajo del $p\,\%$. ¿Cuántos votos nuevos, todos a favor, se necesitan como mínimo para alcanzar o superar esa cuota?`,
    '12 33 50;26 51 60;18 26 75;9 31 40;45 65 80;28 48 65;17 34 60',
    T`a=@1,\quad N=@2,\quad p=@3`,
    (a,n,p)=>Math.ceil((n*p-100*a)/(100-p)),
    T`\dfrac{17+x}{34+x}\ge\dfrac35,\qquad x\ge0;85+5x\ge102+3x\quad\Rightarrow\quad2x\ge17;x\ge\dfrac{17}2`,
    T`Ogni voto aggiunge uno sia al conteggio sia al totale. Il denominatore resta positivo, quindi puoi moltiplicare senza cambiare verso. Prendi il primo intero ammesso. Infatti $\dfrac{25}{42}<\dfrac35$ e $\dfrac{26}{43}>\dfrac35$.|Each vote adds one to both the count and the total. The denominator stays positive, so multiplying preserves the inequality. Take the first allowed integer. Indeed $\dfrac{25}{42}<\dfrac35$ and $\dfrac{26}{43}>\dfrac35$.|Cada voto añade uno al recuento y al total. El denominador sigue siendo positivo, por lo que multiplicar conserva el sentido. Toma el primer entero admisible. En efecto, $\dfrac{25}{42}<\dfrac35$ y $\dfrac{26}{43}>\dfrac35$.`);

  parte('lettura-grafici','Barre e aree degli istogrammi|Bars and histogram areas|Barras y áreas de histogramas',['grafici','istogramma']);
  s(1,T`Le tre barre di un grafico rappresentano tutti gli iscritti a tre corsi distinti. Ogni iscritto segue un solo corso. La scala è di $k$ iscritti per centimetro. Dalle altezze in centimetri ricava il totale.|Three bars show all enrolments in three different courses. Each person takes just one course. The scale is $k$ people per centimetre. Use the heights in centimetres to find the total number of people.|Tres barras representan a todos los inscritos en tres cursos distintos. Cada persona asiste a un solo curso. La escala es de $k$ personas por centímetro. Usa las alturas en centímetros para hallar el total de personas.`,
    '2 3 6 8;5 4 7 3;3 7 6 2;6 8 3 5;4 7 2 6;8 3 2 7',
    T`k=@1,\quad (h_A,h_B,h_C)=(@2,@3,@4)`,(k,a,b,c)=>k*(a+b+c));
  s(2,T`In un istogramma di durate l’area totale vale uno. Una classe di $w$ minuti contiene $n$ delle $N$ osservazioni. Trova l’altezza del rettangolo in unità di frequenza relativa al minuto.|A histogram of durations has total area one. A class of width $w$ minutes contains $n$ of the $N$ observations. Find its height in units of relative frequency per minute.|En un histograma de duraciones el área total vale uno. Una clase de amplitud $w$ minutos contiene $n$ de las $N$ observaciones. Halla la altura en unidades de frecuencia relativa por minuto.`,
    '4 12 50;5 21 60;3 15 40;6 24 75;10 35 70;7 14 80;8 18 45',
    T`w=@1,\qquad n=@2,\qquad N=@3`,(w,n,N)=>fr(n,w*N),
    T`f=\dfrac{18}{45}=\dfrac25;8d=f\quad\Rightarrow\quad d=\dfrac{2}{5\cdot8}`,
    T`La frazione delle osservazioni determina l’area. Per trovare l’altezza dividi per l’ampiezza. Il controllo si fa con il prodotto $8\cdot\dfrac1{20}=\dfrac25$.|The proportion of observations gives the area. Divide by the width to find the height. Check by multiplying $8\cdot\dfrac1{20}=\dfrac25$.|La proporción de observaciones da el área. Divide por la amplitud para hallar la altura. Comprueba con el producto $8\cdot\dfrac1{20}=\dfrac25$.`);
  s(3,T`Un istogramma di $N$ durate in minuti ha solo tre classi, con densità assolute $d_1,d_2,d_3$ nell’ordine indicato. Ricava il limite superiore $b$ dell’ultima classe.|A histogram of $N$ durations in minutes has only three classes with absolute frequency densities $d_1,d_2,d_3$ in the given order. Find the upper boundary $b$ of the last class.|Un histograma de $N$ duraciones en minutos tiene solo tres clases con densidades de frecuencia absoluta $d_1,d_2,d_3$ en el orden indicado. Halla el límite superior $b$ de la última clase.`,
    '4 9 2 5 3 54;3 8 6 2 4 64;5 11 3 2 7 62;6 10 5 3 2 60;2 7 8 4 1 43;3 10 4 5 2 63;4 10 3 4 5 66',
    T`[0,@1),\ [@1,@2),\ [@2,b),\quad (d_1,d_2,d_3)=(@3,@4,@5),\quad N=@6`,
    (a,h,u,v,w,N)=>'b='+dec(h+(N-a*u-(h-a)*v)/w),
    T`n_1=4\cdot3=12,\quad n_2=(10-4)\cdot4=24;n_3=66-12-24=30;5(b-10)=30\quad\Rightarrow\quad b-10=6`,
    T`Calcola le prime due aree per trovare la terza per differenza. Dividi quest’ultima per la densità e aggiungi l’estremo iniziale. Le aree tornano al totale perché $12+24+5\cdot6=66$.|Compute the first two areas and subtract them from the total to obtain the third. Divide it by the density and add the lower boundary. The areas check out since $12+24+5\cdot6=66$.|Calcula las dos primeras áreas y réstalas del total para obtener la tercera. Divídela por la densidad y suma el extremo inicial. Las áreas recuperan el total porque $12+24+5\cdot6=66$.`);


  parte('centro','Media, scarti e pesi|Mean, deviations and weights|Media, desviaciones y pesos',['media','bilancio-media']);
  s(1,T`Per $N$ dati si conosce la somma $S$ degli scarti rispetto a un riferimento $c$. Trova la media dei dati.|For $N$ values the sum $S$ of the deviations from a reference $c$ is known. Find the mean of the values.|Para $N$ datos se conoce la suma $S$ de las desviaciones respecto a una referencia $c$. Halla la media de los datos.`,
    '9 11 18;12 9 -30;8 15 14;15 6 -12;20 7 28;6 12 -33;16 8 -20',
    T`N=@1,\quad c=@2,\quad S=\sum_i(x_i-c)=@3`,
    (n,c,z)=>fr(n*c+z,n),
    T`S=N(\bar x-c);\bar x=8+\dfrac{-20}{16};\bar x=8-\dfrac54`,
    T`Espandendo la somma si sottrae il riferimento una volta per dato. Lo scarto medio si aggiunge al riferimento per recuperare la media cercata. Il segno negativo anticipa una media sotto otto. Infatti $16\left(\dfrac{27}4-8\right)=-20$.|Expanding the sum subtracts the reference once per value. Add the mean deviation to the reference to recover the mean. The negative sign predicts a mean below eight. Indeed $16\left(\dfrac{27}4-8\right)=-20$.|Al desarrollar la suma se resta la referencia una vez por dato. Suma la desviación media a la referencia para recuperar la media. El signo negativo anticipa una media inferior a ocho. En efecto, $16\left(\dfrac{27}4-8\right)=-20$.`);
  s(2,T`Le misure sono raggruppate nelle due classi indicate, con frequenze rispettive $u,v$. Stimane la media usando i punti medi delle classi.|Measurements fall in the two given classes with counts $u,v$ respectively. Estimate their mean using class midpoints.|Las medidas se agrupan en las dos clases indicadas con frecuencias respectivas $u,v$. Estima la media usando las marcas de clase.`,
    '2 6 16 8 12;3 7 11 9 15;4 9 13 6 10;5 11 15 12 4;1 5 14 7 14;6 14 20 18 12',
    T`[@1,@2),\quad [@2,@3),\quad u=@4,\quad v=@5`,
    (a,b,c,u,v)=>fr((a+b)*u+(b+c)*v,2*(u+v)));
  s(3,T`Due gruppi con $n_A$ e $n_B$ partecipanti formano l’intera squadra. Conosci il punteggio medio del gruppo $A$ e quello complessivo $m$. Trova il punteggio medio del gruppo $B$.|Two groups with $n_A$ and $n_B$ members make up the whole team. You know the mean score of group $A$ and the overall mean $m$. Find the mean score of group $B$.|Dos grupos con $n_A$ y $n_B$ participantes forman todo el equipo. Se conocen la puntuación media del grupo $A$ y la media global $m$. Halla la puntuación media del grupo $B$.`,
    '8 6 14 11;12 8 7 9;10 12 18 15;9 15 6 11;16 10 13 12;6 18 17 11;14 10 9 12',
    T`n_A=@1,\quad n_B=@2,\quad m_A=@3,\quad m=@4`,
    (a,b,u,m)=>'m_B='+fr(m*(a+b)-a*u,b),
    T`S=(14+10)\cdot12=288;S_A=14\cdot9=126,\qquad S_B=288-126=162;m_B=\dfrac{162}{10}`,
    T`Ricostruisci i totali moltiplicando ogni media nota per il numero dei partecipanti a cui si riferisce. La differenza è il totale del secondo gruppo. Dividilo per dieci. La media complessiva cade tra le due medie, più vicina a quella del gruppo più numeroso.|Rebuild totals by multiplying each known mean by the number of people it covers. Their difference gives the total of the second group. Divide by ten. The overall mean lies between the two means, closer to that of the larger group.|Reconstruye los totales multiplicando cada media conocida por el número de participantes al que corresponde. La diferencia es el total del segundo grupo. Divide por diez. La media global queda entre ambas medias, más cerca de la del grupo mayor.`);

  parte('posizioni','Mediana, mode e quartili|Median, modes and quartiles|Mediana, modas y cuartiles',['mediana','quartili']);
  const lista=(...x)=>x.join(',\\,');
  const mediana=v=>v.length%2?v[(v.length-1)/2]:(v[v.length/2-1]+v[v.length/2])/2;
  s(1,T`Trova la mediana $M$ e l’insieme delle mode $D$.|Find the median $M$ and the set of modes $D$.|Halla la mediana $M$ y el conjunto de modas $D$.`,
    '6 3 6 2 3 9;10 5 8 5 10 5;4 12 8 4 12 7;9 11 7 7 7 20;12 10 5 3 5 10;6 14 14 10 15 8',
    lista,(...x)=>{
      const v=x.sort((a,b)=>a-b),f=[...new Set(v)].map(a=>[a,v.filter(z=>a===z).length]);
      return T`M=${dec(mediana(v))},\quad D=\{${f.filter(([a,b])=>b===Math.max(...f.map(w=>w[1]))).map(w=>w[0]).join(',')}\}`;
    });
  s(2,T`Ordina i nove punteggi ed escludi il dato centrale. Trova le mediane delle due metà $Q_1,Q_3$ e l’ampiezza interquartile $I$.|Sort the nine scores and exclude the middle observation. Find the medians of both halves $Q_1,Q_3$ and the interquartile range $I$.|Ordena las nueve puntuaciones y excluye el dato central. Halla las medianas de ambas mitades $Q_1,Q_3$ y el rango intercuartílico $I$.`,
    '7 2 11 8 5 3 10 15 4;15 8 4 6 7 12 2 11 16;7 7 5 2 11 7 3 8 9;1 2 8 9 12 5 7 4 21;3 6 9 5 4 8 5 7 9;10 8 8 14 6 19 18 9 10;13 7 11 9 8 4 5 20 14',
    lista,(...x)=>{
      const v=x.sort((a,b)=>a-b),a=mediana(v.slice(0,4)),b=mediana(v.slice(5));
      return T`Q_1=${dec(a)},\qquad Q_3=${dec(b)},\qquad I=${dec(b-a)}`;
    },
    T`4,5,7,8,\ \boxed{9},\ 11,13,14,20;Q_1=\dfrac{5+7}2=6,\qquad Q_3=\dfrac{13+14}2=\dfrac{27}2;I=\dfrac{27}2-6`,
    T`Il quinto punteggio separa due gruppi di quattro. In ciascun gruppo fai la media dei due dati interni, poi sottrai i quartili. L’ampiezza trovata è positiva e inferiore all’intera escursione $20-4=16$.|The fifth score separates two groups of four. In each group average the two inner values, then subtract the quartiles. The range obtained is positive and less than the full range $20-4=16$.|La quinta puntuación separa dos grupos de cuatro. En cada grupo promedia los dos valores interiores y luego resta los cuartiles. El rango obtenido es positivo y menor que el recorrido total $20-4=16$.`);
  s(3,T`Un elenco ha sette valori distinti. Sei sono noti. Trova tutti i valori reali del settimo $x$ per cui il primo quartile è $q$. Calcola i quartili come mediane delle metà, esclusa la mediana centrale.|A list has seven distinct values. Six are known. Find every real value of the seventh $x$ for which the first quartile equals $q$. Take quartiles as medians of the two halves, excluding the central median.|Una lista tiene siete valores distintos. Se conocen seis. Halla todos los valores reales del séptimo $x$ para los que el primer cuartil vale $q$. Calcula los cuartiles como medianas de las mitades, excluyendo la mediana central.`,
    '2 7 11 14 16 19 5;4 6 9 11 17 21 4;5 10 14 16 17 18 3;1 8 13 19 21 24 6;3 7 14 16 17 20 8;6 12 13 17 19 25 6;3 9 11 13 15 20 7',
    T`@1,\,@2,\,@3,\,@4,\,@5,\,@6,\quad q=@7`,
    (a,b,c,d,e,f,q)=>q===a?T`(-\infty,${a})`:a<q&&q<b?T`\{${q}\}`:T`\varnothing`,
    T`Q_1=x_{(2)}=7;3<7<9\quad\Rightarrow\quad x=7;3,\ \boxed{7},\ 9,\ 11,\ 13,\ 15,\ 20`,
    T`La metà inferiore occupa i primi tre posti, quindi il primo quartile è il secondo dato ordinato. Sette non compare nei sei dati e deve essere il nuovo valore. Inserendolo trovi un solo dato minore e cinque maggiori, come richiesto.|The lower half occupies the first three places, so the first quartile is the second ordered value. Seven is missing from the six known values and must be the new entry. Inserting it gives one smaller and five larger values, as required.|La mitad inferior ocupa los tres primeros puestos, así que el primer cuartil es el segundo dato ordenado. El siete no figura entre los seis datos y debe ser el nuevo valor. Al insertarlo se obtiene un dato menor y cinco mayores, tal como se pide.`);


  parte('dispersione','Varianza e cambi di scala|Variance and changes of scale|Varianza y cambios de escala',['varianza','formula-varianza','trasformazioni']);
  s(1,T`Sono dati gli scarti con segno di cinque misure rispetto alla loro media, in centimetri. Trova la varianza descrittiva in centimetri quadrati.|The signed deviations of five measurements from their mean are given in centimetres. Find the descriptive variance in square centimetres.|Se dan las desviaciones con signo de cinco medidas respecto a su media en centímetros. Halla la varianza descriptiva en centímetros cuadrados.`,
    '-3 1 4 0 -2;2 3 -2 1 -4;5 1 -3 -1 -2;-3 2 4 -1 -2;0 2 -1 -1 0;-4 3 2 -5 4',
    lista,(...x)=>fr(x.reduce((s,v)=>s+v*v,0),x.length));
  s(2,T`Per $N$ dati conosci $S=\sum x_i$ e $H=\sum x_i^2$. Calcola la media e la deviazione standard descrittiva usando il divisore $N$.|For $N$ observations you know $S=\sum x_i$ and $H=\sum x_i^2$. Compute the mean and the population standard deviation using divisor $N$.|Para $N$ datos se conocen $S=\sum x_i$ y $H=\sum x_i^2$. Calcula la media y la desviación típica descriptiva usando el divisor $N$.`,
    '12 6 3;18 10 4;14 8 2;20 7 5;8 11 6;16 9 2;10 12 3',
    (n,m,d)=>T`N=${n},\qquad S=${n*m},\qquad H=${n*(m*m+d*d)}`,
    (n,m,d)=>T`\bar x=${m},\quad\sigma=${d}`,
    T`\bar x=\dfrac{120}{10}=12;\sigma^2=\dfrac{1530}{10}-12^2=153-144=9;\sigma=\sqrt9`,
    T`Sottrai il quadrato della media dalla media dei quadrati. Per la deviazione standard prendi la radice non negativa. Ricostruendo la somma dei quadrati si ritrova $10(12^2+3^2)=1530$.|Subtract the square of the mean from the mean of the squares. Take the nonnegative square root for the standard deviation. Reconstruct the sum of squares to check that $10(12^2+3^2)=1530$.|Resta el cuadrado de la media a la media de los cuadrados. Toma la raíz no negativa para la desviación típica. Al reconstruir la suma de cuadrados se obtiene $10(12^2+3^2)=1530$.`);
  s(3,T`Un sensore restituisce $y=b-ax$ con $a>0$. Dai dati riassuntivi delle letture trasformate ricava la media e la varianza descrittiva originali di $x$.|A sensor reports $y=b-ax$ with $a>0$. Use the summary of the transformed readings to recover the original mean and descriptive variance of $x$.|Un sensor devuelve $y=b-ax$ con $a>0$. Usa el resumen de las lecturas transformadas para recuperar la media y la varianza descriptiva originales de $x$.`,
    '3 70 40 27;2 33 23 14;5 102 37 75;4 50 32 64;6 90 18 54;7 141 43 98;4 66 38 40',
    T`a=@1,\qquad b=@2,\qquad \bar y=@3,\qquad \sigma_y^2=@4`,
    (a,b,m,v)=>T`\bar x=${fr(b-m,a)},\qquad \sigma_x^2=${fr(v,a*a)}`,
    T`38=66-4\bar x\quad\Rightarrow\quad4\bar x=28;y_i-\bar y=-4(x_i-\bar x);40=(-4)^2\sigma_x^2\quad\Rightarrow\quad\sigma_x^2=\dfrac{40}{16}`,
    T`La trasformazione agisce anche sulla media. Negli scarti la costante scompare e il fattore negativo si eleva al quadrato nella varianza. Controlla entrambe le letture con $66-4\cdot7=38$ e $16\cdot\dfrac52=40$.|The same transformation applies to the mean. The constant cancels in the deviations, and the negative factor is squared for the variance. Check both readings using $66-4\cdot7=38$ and $16\cdot\dfrac52=40$.|La transformación se aplica también a la media. En las desviaciones desaparece la constante y en la varianza el factor negativo se eleva al cuadrado. Comprueba ambas lecturas con $66-4\cdot7=38$ y $16\cdot\dfrac52=40$.`);

  parte('associazione','Covarianza e correlazione lineare|Covariance and linear correlation|Covarianza y correlación lineal',['covarianza','limiti-correlazione']);
  s(1,T`Il punto $P$ appartiene a un diagramma di dispersione con centro $G=(\bar x,\bar y)$. Calcola il prodotto degli scarti di $P$ che entra nella somma per la covarianza.|Point $P$ is on a scatter plot with centre $G=(\bar x,\bar y)$. Compute the product of deviations for $P$ in the sum for covariance.|El punto $P$ pertenece a un diagrama de dispersión con centro $G=(\bar x,\bar y)$. Calcula el producto de las desviaciones de $P$ en la suma de la covarianza.`,
    '8 6 4 2;3 7 9 1;5 6 5 10;2 3 8 6;9 4 7 10;13 7 11 3',
    T`P=(@1,@2),\qquad G=(@3,@4)`,(u,v,x,y)=>(u-x)*(v-y));
  s(2,T`Trova la covarianza descrittiva delle tre coppie, dividendo per tre.|Find the descriptive covariance of the three pairs, dividing by three.|Halla la covarianza descriptiva de los tres pares dividiendo por tres.`,
    '1 2 3 8 10;4 3 9 5 2;2 1 6 12 6;5 2 11 3 7;2 4 5 6 8;6 3 8 5 4;3 2 7 8 3',
    (x,h,a,b,c)=>T`(${x},${a}),\qquad(${x+h},${b}),\qquad(${x+2*h},${c})`,
    (x,h,a,b,c)=>fr(h*(c-a),3),
    T`\bar x=\dfrac{3+5+7}3=5,\quad \bar y=\dfrac{7+8+3}3=6;(-2)\cdot1=-2,\quad 0\cdot2=0,\quad 2\cdot(-3)=-6;\operatorname{cov}(x,y)=\dfrac{-2+0-6}3`,
    T`Centra le coordinate e moltiplica gli scarti della stessa coppia. La covarianza è la media dei prodotti. Il segno è negativo, come indicano il primo e l’ultimo punto. Quello centrale ha scarto orizzontale nullo.|Centre the coordinates and multiply deviations within each pair. The covariance is the mean of these products. The sign is negative, as indicated by the first and last points. The middle point has zero horizontal deviation.|Centra las coordenadas y multiplica las desviaciones de cada par. La covarianza es la media de los productos. El signo es negativo, como indican el primer punto y el último. El central tiene desviación horizontal nula.`);
  const label=(w)=>w.split('|').map(z=>T`\text{${z}}`);
  s(3,T`Un rapporto dichiara due deviazioni standard descrittive e una covarianza $C$. Calcola $r$ se possibile. Altrimenti distingui dati incompatibili e correlazione non definita.|A report lists two population standard deviations and a covariance $C$. Compute $r$ if possible. Otherwise distinguish inconsistent values from undefined correlation.|Un informe da dos desviaciones típicas descriptivas y una covarianza $C$. Calcula $r$ si es posible. En caso contrario distingue datos incompatibles de una correlación no definida.`,
    '3 4 -9;2 6 14;0 4 0;7 2 14;6 0 -3;5 8 0;4 3 -15',
    T`\sigma_x=@1,\quad \sigma_y=@2,\quad C=@3`,
    (a,b,c)=>Math.abs(c)>a*b?label('dati incompatibili|inconsistent values|datos incompatibles'):a*b?'r='+fr(c,a*b):label('non definita|not defined|no definida'),
    T`\sigma_x\sigma_y=4\cdot3=12;\dfrac C{\sigma_x\sigma_y}=\dfrac{-15}{12}=-\dfrac54;-\dfrac54<-1`,
    T`Il denominatore è positivo, quindi il rapporto si può calcolare. Il valore esce dall’intervallo ammesso per una correlazione. Anche il controllo diretto fallisce perché $15>12$, mentre il modulo della covarianza non può superare il prodotto delle deviazioni standard.|The denominator is positive, so the ratio can be computed. It lies outside the allowed correlation range. The direct check also fails since $15>12$, whereas the absolute covariance cannot exceed the product of the standard deviations.|El denominador es positivo, por lo que el cociente se puede calcular. Queda fuera del intervalo admisible para una correlación. La comprobación directa también falla porque $15>12$, mientras que el valor absoluto de la covarianza no puede superar el producto de las desviaciones típicas.`);


  parte('retta','Retta dei minimi quadrati|Least squares line|Recta de mínimos cuadrados',['regressione','covarianza']);
  s(1,T`La retta di regressione $\hat y=mx+q$ passa per il punto delle medie $G$. Trova la pendenza conoscendo l’intercetta.|The regression line $\hat y=mx+q$ passes through the point of means $G$. Find the slope from the given intercept.|La recta de regresión $\hat y=mx+q$ pasa por el punto de las medias $G$. Halla la pendiente a partir de la ordenada en el origen.`,
    '4 17 7;6 11 20;3 7 -5;5 16 6;9 4 19;8 5 5',
    T`G=(@1,@2),\qquad q=@3`,(a,b,q)=>'m='+fr(b-q,a));
  s(2,T`Calcola i coefficienti $m,q$ della regressione di $y$ su $x$, con $\hat y=mx+q$, usando medie, varianza descrittiva e covarianza $C$.|Find the coefficients $m,q$ for the regression of $y$ on $x$, with $\hat y=mx+q$, using the means, descriptive variance and covariance $C$.|Halla los coeficientes $m,q$ de la regresión de $y$ sobre $x$, con $\hat y=mx+q$, usando las medias, la varianza descriptiva y la covarianza $C$.`,
    '8 7 6 9;5 13 4 -8;6 10 9 6;7 14 5 -3;2 6 8 0;3 10 7 21;6 5 8 -12',
    T`\bar x=@1,\quad\bar y=@2,\quad \sigma_x^2=@3,\quad C=@4`,
    (x,y,v,c)=>T`m=${fr(c,v)},\qquad q=${fr(y*v-x*c,v)}`,
    T`m=\dfrac{C}{\sigma_x^2}=\dfrac{-12}8=-\dfrac32;q=\bar y-m\bar x;q=5-\left(-\dfrac32\right)6=5+9`,
    T`Dividi la covarianza per la varianza della variabile usata per prevedere. Ricava l’intercetta imponendo il passaggio per il punto delle medie. La prova è $-\dfrac32\cdot6+14=5$.|Divide the covariance by the variance of the predictor. Find the intercept by requiring the line to pass through the point of means. Check that $-\dfrac32\cdot6+14=5$.|Divide la covarianza por la varianza de la variable predictora. Obtén la ordenada en el origen imponiendo el paso por el punto de las medias. Comprueba que $-\dfrac32\cdot6+14=5$.`);
  s(3,T`Per i quattro punti trova i coefficienti $m,q$ della retta $\hat y=mx+q$ che minimizza la somma dei quadrati dei residui verticali.|For the four points find the coefficients $m,q$ of the line $\hat y=mx+q$ minimising the sum of squared vertical residuals.|Para los cuatro puntos halla los coeficientes $m,q$ de la recta $\hat y=mx+q$ que minimiza la suma de cuadrados de los residuos verticales.`,
    '2 5 6 11 3;3 12 4 2 6;4 7 9 6 10;5 3 6 16 13;1 14 10 5 3;6 9 11 7 15;3 4 8 14 10',
    T`(-@1,@2),\quad(-@1,@3),\quad(@1,@4),\quad(@1,@5)`,
    (a,b,c,d,e)=>T`m=${fr(d+e-b-c,4*a)},\qquad q=${fr(b+c+d+e,4)}`,
    T`\bar x=0,\quad\bar y=\dfrac{4+8+14+10}4=9;\sigma_x^2=\dfrac{4\cdot9}4=9;\operatorname{cov}(x,y)=\dfrac{15+3+15+3}4=9;m=\dfrac99,\qquad q=9-m\cdot0`,
    T`Le ascisse opposte si compensano, così l’intercetta coincide con la media delle ordinate. Calcola i prodotti degli scarti e dividine la media per la varianza delle ascisse. A $x=-3$ e $x=3$ la retta prevede sei e dodici, proprio le medie delle due coppie di ordinate.|Opposite inputs cancel, so the intercept equals the mean output. Compute the products of deviations and divide their mean by the variance of the inputs. At $x=-3$ and $x=3$ the line predicts six and twelve, the means of the two pairs of outputs.|Las abscisas opuestas se compensan y la ordenada en el origen coincide con la media de las ordenadas. Calcula los productos de las desviaciones y divide su media por la varianza de las abscisas. En $x=-3$ y $x=3$ la recta predice seis y doce, justo las medias de los dos pares de ordenadas.`);

  parte('previsioni','Previsioni, residui e confronto tra modelli|Predictions, residuals and model comparison|Predicciones, residuos y comparación de modelos',['lettura','regressione']);
  s(1,T`Un modello prevede $\hat y=mx+q$. Le ascisse osservate coprono l’intervallo $I$. Calcola la previsione per $x=t$ e indica se è interpolazione o estrapolazione.|A model predicts $\hat y=mx+q$. The observed inputs span interval $I$. Compute the prediction at $x=t$ and classify it as interpolation or extrapolation.|Un modelo predice $\hat y=mx+q$. Las abscisas observadas abarcan el intervalo $I$. Calcula la predicción para $x=t$ y clasifícala como interpolación o extrapolación.`,
    '3 8 2 10 6;4 5 1 8 12;-2 36 4 10 2;5 -3 2 7 7;-3 45 4 14 9;2 11 7 18 19;3 7 2 9 11',
    T`m=@1,\quad q=@2,\quad I=[@3,@4],\quad t=@5`,
    (m,q,a,b,t)=>label(t<a||t>b?'estrapolazione|extrapolation|extrapolación':'interpolazione|interpolation|interpolación').map(z=>T`\hat y=${m*t+q},\quad ${z}`),
    T`\hat y=3\cdot11+7=40;11>9\quad\Rightarrow\quad 11\notin[2,9]`,
    T`Sostituisci l’ascissa e confrontala con gli estremi osservati. È due unità oltre il massimo. Il calcolo prevede un aumento di sei rispetto a $\hat y(9)=34$, assumendo che la relazione continui fuori dai dati.|Substitute the input and compare it with the observed limits. It is two units above the maximum. The calculation predicts a rise of six from $\hat y(9)=34$, assuming the relationship continues beyond the data.|Sustituye la abscisa y compárala con los límites observados. Supera en dos unidades el máximo. El cálculo predice un aumento de seis respecto a $\hat y(9)=34$, suponiendo que la relación se mantenga fuera de los datos.`);
  s(2,T`Per una retta $\hat y=mx+q$ conosci il residuo con segno $e=y-\hat y$ di un punto di ascissa $x$. Ricostruisci l’ordinata osservata.|For a line $\hat y=mx+q$ you know the signed residual $e=y-\hat y$ of a point with input $x$. Recover the observed output.|Para una recta $\hat y=mx+q$ conoces el residuo con signo $e=y-\hat y$ de un punto de abscisa $x$. Recupera la ordenada observada.`,
    '4 3 5 -7;-3 32 6 5;2 6 7 -4;5 -8 3 6;-2 27 9 -3;3 12 4 2',
    T`m=@1,\quad q=@2,\quad x=@3,\quad e=@4`,(m,q,x,e)=>'y='+(m*x+q+e));
  s(3,T`I vettori $A$ e $B$ elencano i residui di due modelli sugli stessi tre dati. Calcola $S_A$ e $S_B$, somme dei quadrati dei residui, e indica il modello migliore secondo questo criterio o la parità.|Vectors $A$ and $B$ list residuals of two models on the same three observations. Compute the sums of squared residuals $S_A$ and $S_B$ and name the better model by this criterion or indicate a tie.|Los vectores $A$ y $B$ dan los residuos de dos modelos sobre los mismos tres datos. Calcula las sumas de los cuadrados de los residuos $S_A$ y $S_B$ e indica el mejor modelo según este criterio o si hay empate.`,
    '3 -2 1 1 1 -4;4 -4 0 3 -2 2;-2 2 1 1 -2 2;6 1 -2 -3 3 4;2 -1 0 1 1 1;-1 -3 2 -2 3 3;4 -3 -1 2 -2 2',
    T`A=(@1,@2,@3),\quad B=(@4,@5,@6)`,
    (a,b,c,d,e,f)=>{
      const u=a*a+b*b+c*c,v=d*d+e*e+f*f;
      return (u===v?label('parità|tie|empate'):Array(3).fill(u<v?'A':'B')).map(z=>T`S_A=${u},\quad S_B=${v},\quad ${z}`);
    },
    T`S_A=4^2+(-3)^2+(-1)^2=16+9+1;S_B=2^2+(-2)^2+2^2=4+4+4;12<26`,
    T`Eleva al quadrato prima di sommare per evitare che errori opposti si annullino. Vince la somma minore. Nel primo modello i residui sommano a zero, ma già il solo errore di quattro unità pesa più di tutti i quadrati del secondo modello insieme.|Square before adding so that opposite errors cannot cancel. The smaller sum wins. The residuals of the first model sum to zero, yet the four-unit error alone contributes more than all the squares in the second model combined.|Eleva al cuadrado antes de sumar para evitar que se anulen errores opuestos. Gana la suma menor. Los residuos del primer modelo suman cero, pero solo el error de cuatro unidades ya pesa más que todos los cuadrados del segundo modelo juntos.`);
}
