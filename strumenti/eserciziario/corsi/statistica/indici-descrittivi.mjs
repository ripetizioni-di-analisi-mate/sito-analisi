export default function({parte,gruppo,es,guida}){
  const T=String.raw;
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  function fr(a,b=1){
    const d=gcd(a,b);
    return b===d?String(a/d):(a<0?'-':'')+T`\dfrac{${Math.abs(a)/d}}{${b/d}}`;
  }
  // Sei righe per il gruppo. La settima, quando presente, è la traccia della guida.
  function s(l,testo,dati,modello,f,passi,nota){
    gruppo(testo);
    const righe=dati.split(';').map(r=>r.trim().split(/\s+/).map(Number));
    for(let j=0;j<righe.length;j++){
      const v=righe[j], t=modello.replace(/@(\d)/g,(_,k)=>String(v[k-1]).replace('.','{,}'));
      const r=String(f(...v));
      if(j<6)es(l,t,r);
      else guida(testo,[t,...passi.split(';'),r],nota);
    }
  }
  const ord=v=>[...v].sort((a,b)=>a-b), somma=v=>v.reduce((a,b)=>a+b,0);
  const dati8=T`x=(@1,@2,@3,@4,@5,@6,@7,@8)`;
  parte('medie','Medie, pesi e correzioni|Means, weights and corrections|Medias, pesos y correcciones',['media','media-ponderata']);
  s(1,T`Calcolare il tempo medio delle cinque lavorazioni in minuti.|Find the mean processing time in minutes for the five jobs.|Calcular el tiempo medio en minutos de las cinco operaciones.`,
    '9 11 8 14 15;18 15 13 14 10;20 24 30 19 21;7 8 5 9 10;26 24 28 36 21;4 13 17 20 12',T`x=(@1,@2,@3,@4,@5)`,(...v)=>fr(somma(v),5));
  s(2,T`Si acquistano $n_1,n_2,n_3$ pezzi ai rispettivi prezzi unitari $p_1,p_2,p_3$ in euro. Trovare il prezzo medio pagato per pezzo.|Buy $n_1,n_2,n_3$ units at respective prices $p_1,p_2,p_3$ in euros. Find the mean price paid per unit.|Se compran $n_1,n_2,n_3$ unidades a precios respectivos $p_1,p_2,p_3$ en euros. Hallar el precio medio pagado por unidad.`,
    '4 8 3 12 10 7;2 3 5 31 16 24;3 4 9 7 11 8;7 3 1 4 8 2;21 12 9 5 11 4;16 7 10 9 6 8;5 12 3 9 6 11',
    T`(n_1,n_2,n_3)=(@1,@2,@3),\quad (p_1,p_2,p_3)=(@4,@5,@6)`,
    (a,b,c,x,y,z)=>fr(a*x+b*y+c*z,a+b+c),
    T`n=5+12+3=20;S=5\cdot9+12\cdot6+3\cdot11=150;\bar p=\dfrac{S}{n}=\dfrac{150}{20}`,
    'Il costo di ciascun lotto è il prezzo moltiplicato per il numero di pezzi. Dividiamo la spesa complessiva per il totale dei pezzi. Il risultato è vicino al prezzo più basso perché vale per dodici dei venti pezzi.|For each batch multiply price by quantity. Divide total cost by total units. The result is close to the lowest price since that applies to twelve of the twenty units.|En cada lote multiplicamos el precio por la cantidad. Dividimos el coste total por el número de unidades. El resultado se acerca al precio menor porque corresponde a doce de las veinte unidades.');
  s(3,T`Un archivio contiene $n$ misure con media $m$. Il valore $u$ è registrato due volte per errore e manca una misura $v$. Eliminare una delle copie e inserire $v$. Calcolare la nuova media.|A file holds $n$ measurements with mean $m$. Value $u$ was entered twice by mistake and a reading $v$ is missing. Remove one copy and insert $v$. Find the revised mean.|Un archivo contiene $n$ mediciones de media $m$. El valor $u$ figura dos veces por error y falta una medida $v$. Eliminar una copia e insertar $v$. Hallar la nueva media.`,
    '15 8 12 6;20 34 31 51;17 25 36 32;30 42 21 51;50 77 70 45;24 38 60 41;12 23 32 14',
    T`n=@1,\quad m=@2,\quad u=@3,\quad v=@4`,(n,m,u,v)=>fr(n*m-u+v,n),
    T`S=nm=12\cdot23=276;S'=276-32+14=258;\bar x'=\dfrac{258}{12}`,
    'Sostituendo un valore la numerosità resta invariata. Correggiamo quindi il totale e lo dividiamo per dodici. La somma diminuisce di diciotto unità, perciò la media scende di una unità e mezza.|Replacing one value leaves the count unchanged. Correct the total and divide by twelve. The sum falls by eighteen, so the mean decreases by one and a half.|Al sustituir un valor el tamaño no cambia. Corregimos el total y dividimos por doce. La suma disminuye en dieciocho y la media baja una unidad y media.');

  parte('quantili','Mediana e rango superiore|Median and ceiling ranks|Mediana y rango superior',['quantili']);
  s(1,T`Calcolare la mediana delle otto distanze in metri usando la media dei due dati centrali.|Find the median of the eight distances in metres by averaging the middle pair.|Hallar la mediana de las ocho distancias en metros mediante el promedio de los dos datos centrales.`,
    '3 6 12 7 9 7 8 14;15 8 25 16 13 11 8 21;13 9 7 18 42 3 9 11;30 21 13 12 14 16 11 17;11 9 16 18 7 6 22 17;9 6 4 8 4 11 26 15;12 7 18 21 8 15 6 9',dati8,
    (...v)=>fr(ord(v)[3]+ord(v)[4],2),T`6,7,8,9,12,15,18,21;x_{(4)}=9,\quad x_{(5)}=12;\operatorname{Med}(x)=\dfrac{9+12}{2}`,
    'Ordiniamo le distanze e individuiamo il quarto e il quinto elemento. La loro media lascia quattro osservazioni da ogni lato e cade fra i due dati centrali.|Order the distances and identify the fourth and fifth values. Their mean leaves four observations on each side and lies between the middle values.|Ordenamos las distancias y localizamos el cuarto y el quinto dato. Su promedio deja cuatro observaciones a cada lado y queda entre ambos valores.');
  s(2,T`Trovare il quantile empirico di ordine $p$ dei sette tempi con rango $\lceil7p\rceil$.|Find the empirical quantile of order $p$ for the seven times using rank $\lceil7p\rceil$.|Hallar el cuantil empírico de orden $p$ de los siete tiempos con rango $\lceil7p\rceil$.`,
    '5 7 9 4 8 6 10 30;9 8 11 7 11 3 5 80;12 8 18 9 11 17 14 65;14 10 30 5 3 20 8 25;15 11 13 18 19 11 8 40;30 17 8 25 23 20 14 90',
    T`x=(@1,@2,@3,@4,@5,@6,@7),\quad p=@8\%`,(...v)=>{const p=v.pop();return ord(v)[Math.ceil(7*p/100)-1]});
  s(3,T`I ritardi di $2,5,8,12$ minuti hanno le frequenze assolute indicate, nello stesso ordine. Trovare la mediana e il quantile di ordine $0{,}5$ al rango superiore.|Delays of $2,5,8,12$ minutes have the listed counts in that order. Find the median and quantile of order $0{,}5$ using the ceiling rank for the quantile.|Los retrasos de $2,5,8,12$ minutos tienen las frecuencias absolutas indicadas en ese orden. Hallar la mediana y el cuantil de orden $0{,}5$ usando el rango superior para el cuantil.`,
    '3 7 6 4;4 5 8 3;5 4 4 5;11 3 5 3;2 6 5 13;8 9 3 8;4 8 7 5',
    T`(n_1,n_2,n_3,n_4)=(@1,@2,@3,@4)`,(...v)=>{
      const x=v.flatMap((f,j)=>Array(f).fill([2,5,8,12][j])), k=x.length/2;
      return T`\operatorname{Med}=${fr(x[k-1]+x[k],2)},\quad Q_{0{,}5}=${x[k-1]}`;
    },T`N_1=4,\quad N_2=12,\quad N_3=19,\quad N_4=24;x_{(12)}=5,\quad x_{(13)}=8;\operatorname{Med}=\dfrac{5+8}{2},\quad Q_{0{,}5}=x_{(12)}`,
    'Le cumulate mostrano dove finisce ciascun gruppo di dati uguali. La mediana usa due ranghi, mentre il quantile richiesto usa il dodicesimo. In questo caso la mediana supera il quantile perché i due valori centrali sono diversi.|The cumulative counts locate the end of each run of equal values. The median uses two ranks and the requested quantile uses the twelfth. Here the median exceeds the quantile because the middle values differ.|Las frecuencias acumuladas indican dónde termina cada grupo de valores iguales. La mediana usa dos rangos y el cuantil pedido usa el duodécimo. La mediana supera al cuantil porque los datos centrales son distintos.');

  parte('centri','Mode e distanze assolute|Modes and absolute distances|Modas y distancias absolutas',['moda','centro-assoluto','quantili']);
  s(1,T`Per quattro taglie $A,B,C,D$ si danno i conteggi nell’ordine indicato. Elencare tutte le mode.|Counts for four sizes $A,B,C,D$ are listed in that order. Give all modes.|Se dan los recuentos de cuatro tallas $A,B,C,D$ en ese orden. Indicar todas las modas.`,
    '11 15 9 16;8 18 18 12;21 15 20 17;8 11 10 9;27 19 27 16;14 22 22 22',T`(n_A,n_B,n_C,n_D)=(@1,@2,@3,@4)`,
    (...v)=>[...'ABCD'].filter((_,j)=>v[j]===Math.max(...v)).join(T`,\quad `));
  s(2,T`Le classi $[0,2),[2,5),[5,11)$ hanno rispettivamente conteggi $a,b,c$. Trovare la classe modale con le densità di frequenza.|Classes $[0,2),[2,5),[5,11)$ have counts $a,b,c$ respectively. Find the modal class using frequency densities.|Las clases $[0,2),[2,5),[5,11)$ tienen recuentos $a,b,c$ respectivamente. Hallar la clase modal mediante densidades de frecuencia.`,
    '18 24 40;9 17 24;10 13 36;20 31 52;15 14 39;7 8 24;12 21 30',T`a=@1,\quad b=@2,\quad c=@3`,
    (a,b,c)=>{const d=[a/2,b/3,c/6];return ['[0,2)','[2,5)','[5,11)'][d.indexOf(Math.max(...d))]},
    T`h_1=2,\quad h_2=3,\quad h_3=6;\dfrac{12}{2}=6,\quad\dfrac{21}{3}=7,\quad\dfrac{30}{6}=5;7>6>5`,
    'Dividiamo ciascun conteggio per la sua ampiezza. La seconda classe ha la densità maggiore. Con le frequenze relative si dividerebbero le tre altezze per lo stesso totale e la scelta resterebbe invariata.|Divide each count by its width. The second class has greatest density. Using relative frequencies would divide every height by the same total, leaving the choice unchanged.|Dividimos cada recuento por su amplitud. La segunda clase tiene la mayor densidad. Con frecuencias relativas se dividirían las tres alturas por el mismo total y la elección no cambiaría.');
  s(3,T`Sei case sorgono alle posizioni indicate in chilometri lungo una strada rettilinea. Trovare tutte le posizioni del punto di raccolta che minimizzano la somma delle distanze dalle case.|Six houses lie at the listed positions in kilometres on a straight road. Find every meeting point minimising the sum of distances from the houses.|Seis casas se encuentran en las posiciones dadas en kilómetros sobre una carretera recta. Hallar todas las ubicaciones del punto de reunión que minimizan la suma de las distancias a las casas.`,
    '1 8 4 6 9 14;3 6 10 8 5 2;6 15 7 10 9 11;18 6 7 9 15 14;4 16 20 8 12 18;7 5 11 23 12 16;6 15 1 13 9 3',
    T`x=(@1,@2,@3,@4,@5,@6)`,(...v)=>T`[${ord(v)[2]},${ord(v)[3]}]`,
    T`1,3,6,9,13,15;[1,15]\cap[3,13]\cap[6,9]=[6,9];S_{\min}=(15-1)+(13-3)+(9-6)=27`,
    'Accoppiamo le case estreme e proseguiamo verso il centro. Per ogni coppia la distanza totale minima si ottiene fra le due case. Solo i punti comuni ai tre intervalli danno la somma minima di ventisette chilometri.|Pair the extreme houses and work inwards. For each pair the total distance is minimised between the houses. Only points common to all intervals give the minimum of twenty-seven kilometres.|Emparejamos las casas extremas hacia el centro. Para cada pareja la suma de distancias es mínima entre ambas casas. Solo los puntos comunes a los tres intervalos dan el mínimo de veintisiete kilómetros.');

  parte('varianze','Varianza descrittiva e varianza corretta|Descriptive and corrected variances|Varianza descriptiva y varianza corregida',['varianza','trasformazioni']);
  s(1,T`Per $n$ misure è nota la somma $D$ dei quadrati degli scarti dalla media. Calcolare la varianza descrittiva e quella corretta.|For $n$ measurements the sum $D$ of squared deviations from the mean is known. Calculate descriptive and corrected variances.|Para $n$ medidas se conoce la suma $D$ de los cuadrados de las desviaciones de la media. Calcular las varianzas descriptiva y corregida.`,
    '9 72;12 165;6 40;16 120;11 55;20 76;8 84',T`n=@1,\quad D=@2`,
    (n,D)=>T`v=${fr(D,n)},\quad s^2=${fr(D,n-1)}`,
    T`v=\dfrac Dn=\dfrac{84}{8};s^2=\dfrac D{n-1}=\dfrac{84}{7}`,
    'I due indici usano la stessa somma di quadrati. Per la correzione si divide per sette invece che per otto. Poiché la somma è positiva, la varianza corretta è maggiore.|Both indices use the same sum of squares. For the correction divide by seven instead of eight. Since the sum is positive the corrected variance is larger.|Ambos índices usan la misma suma de cuadrados. Para la corrección se divide por siete en lugar de ocho. Al ser positiva la suma, la varianza corregida es mayor.');
  s(2,T`Calcolare la deviazione standard corretta delle tre misure, lasciando la radice esatta se necessario.|Find the corrected standard deviation of the three measurements, keeping an exact radical where needed.|Calcular la desviación estándar corregida de las tres mediciones, dejando la raíz exacta si hace falta.`,
    '4 9 11;3 6 9;10 13 19;5 11 20;12 21 24;3 8 19',
    T`x=(@1,@2,@3)`,(a,b,c)=>{
      const m=(a+b+c)/3,v=((a-m)**2+(b-m)**2+(c-m)**2)/2;
      return Number.isInteger(Math.sqrt(v))?Math.sqrt(v):T`\sqrt{${v}}`;
    });
  s(3,T`Si osservano solo i valori $a,b$, rispettivamente $u,v$ volte. Determinare la varianza descrittiva con divisore pari al totale delle osservazioni.|Only values $a,b$ occur, with counts $u,v$ respectively. Find the descriptive variance dividing by the total count.|Solo se observan los valores $a,b$ con frecuencias respectivas $u,v$. Hallar la varianza descriptiva dividiendo por el recuento total.`,
    '2 6 2 3;7 11 4 2;5 16 6 3;8 10 5 7;2 12 4 6;3 9 7 11;4 13 6 3',
    T`a=@1,\quad b=@2,\quad u=@3,\quad v=@4`,
    (a,b,u,v)=>fr(u*v*(b-a)**2,(u+v)**2),
    T`\bar x=\dfrac{6\cdot4+3\cdot13}{9}=7;D=6(4-7)^2+3(13-7)^2=54+108=162;\dfrac{D}{9}=\dfrac{162}{9}`,
    'Ogni scarto quadratico va contato tante volte quante compare il suo dato. Il totale dei pesi vale nove. Prima di elevare al quadrato gli scarti pesati sommano a zero, dato che i due contributi sono meno diciotto e diciotto.|Count each squared deviation as many times as its observation occurs. Total weight is nine. The weighted deviations before squaring sum to zero since the two contributions are minus eighteen and eighteen.|Cada desviación cuadrática se cuenta tantas veces como aparece su dato. El peso total es nueve. Antes de elevar al cuadrado las desviaciones ponderadas suman cero porque los aportes son menos dieciocho y dieciocho.');

  parte('cambi','Cambi di scala e scarti quadratici|Changes of scale and squared deviations|Cambios de escala y desviaciones cuadráticas',['trasformazioni','centro-quadratico']);
  s(1,T`Gli scarti dalla media sono noti tranne l’ultimo. Trovare lo scarto mancante $d$.|All deviations from the mean except the last are known. Find the missing deviation $d$.|Se conocen todas las desviaciones de la media menos la última. Hallar la desviación que falta $d$.`,
    '3 6 1 4;9 5 8 7;2 7 5 8;8 4 9 1;13 12 11 6;5 4 6 3',T`(-@1,-@2,@3,@4,d)`,(a,b,c,d)=>a+b-c-d);
  s(2,T`La serie $x$ ha media $m$ e deviazione standard corretta $s$. Trovare media e deviazione standard corretta della serie $y=a-bx$.|Series $x$ has mean $m$ and corrected standard deviation $s$. Find the mean and corrected standard deviation of $y=a-bx$.|La serie $x$ tiene media $m$ y desviación estándar corregida $s$. Hallar la media y la desviación estándar corregida de $y=a-bx$.`,
    '9 4 50 3;12 7 40 4;6 2 33 5;18 6 100 2;11 5 20 3;4 1 16 4;5 3 26 6',
    T`m=@1,\quad s=@2,\quad a=@3,\quad b=@4`,
    (m,s,a,b)=>T`\bar y=${a-b*m},\quad s_y=${b*s}`,
    T`\bar y=26-6\cdot5=-4;y_j-\bar y=-6(x_j-\bar x);s_y^2=(-6)^2\cdot3^2=324;\quad s_y=\sqrt{324}`,
    'La costante entra nella media e si cancella negli scarti. Ogni scarto cambia segno e diventa sei volte più grande in valore assoluto. La deviazione standard resta positiva anche se la media diventa negativa.|The constant enters the mean and cancels in deviations. Each deviation changes sign and its magnitude grows sixfold. The standard deviation stays positive even though the mean becomes negative.|La constante afecta a la media y se cancela en las desviaciones. Cada desviación cambia de signo y su magnitud se multiplica por seis. La desviación estándar sigue positiva aunque la media sea negativa.');
  s(3,T`Per $n$ dati di media $m$ la somma dei quadrati delle distanze da $c$ vale $S$. Trovare il minimo di questa somma al variare del centro reale.|For $n$ observations of mean $m$ the sum of squared distances from $c$ is $S$. Find its minimum over all real centres.|Para $n$ datos de media $m$ la suma de los cuadrados de las distancias a $c$ vale $S$. Hallar el mínimo al variar el centro real.`,
    '8 6 9 120;10 8 6 95;6 10 14 112;7 18 20 76;11 3 0 157;14 12 9 198;9 7 10 135',
    T`n=@1,\quad m=@2,\quad c=@3,\quad S=@4`,(n,m,c,S)=>S-n*(m-c)**2,
    T`S(c)=\sum_j(x_j-m)^2+n(m-c)^2;S(m)=S(c)-n(m-c)^2;S(7)=135-9(7-10)^2=135-81`,
    'Il termine misto dello sviluppo si annulla perché gli scarti dalla media sommano a zero. Il secondo termine è minimo nel centro uguale alla media. Spostando il centro di tre unità si ritrova l’aumento di ottantuno.|The cross term vanishes because deviations from the mean sum to zero. The second term is minimised at the mean. Shifting the centre by three units recovers the increase of eighty-one.|El término cruzado se anula porque las desviaciones de la media suman cero. El segundo término es mínimo en la media. Al mover el centro tres unidades se recupera el aumento de ochenta y uno.');

  parte('dispersione','Dispersione assoluta e relativa|Absolute and relative spread|Dispersión absoluta y relativa',['dispersione','quantili']);
  s(1,T`Trovare il campo di variazione delle lunghezze in millimetri.|Find the range of the lengths in millimetres.|Hallar el rango de las longitudes en milímetros.`,
    '3 9 12 7 4 11;25 32 41 21 29 22;19 14 12 17 10 8;51 42 39 40 41 43;7 11 8 9 10 9;31 28 23 25 21 33',T`x=(@1,@2,@3,@4,@5,@6)`,(...v)=>Math.max(...v)-Math.min(...v));
  s(2,T`Calcolare l’intervallo interquartile come differenza tra terzo e primo quartile, con ranghi arrotondati per eccesso.|Find the interquartile range as the third quartile minus the first, rounding ranks upwards.|Calcular el rango intercuartílico como el tercer cuartil menos el primero, redondeando los rangos hacia arriba.`,
    '3 9 4 8 11 5 7 16;8 2 22 17 3 11 6 15;21 8 12 13 19 14 10 18;5 9 6 7 8 11 9 15;23 29 21 25 22 35 41 32;27 41 36 42 39 24 33 17;9 4 14 16 19 8 12 11',dati8,
    (...v)=>ord(v)[5]-ord(v)[1],
    T`4,8,9,11,12,14,16,19;\lceil8\cdot0{,}25\rceil=2,\qquad\lceil8\cdot0{,}75\rceil=6;Q_3-Q_1=x_{(6)}-x_{(2)}=14-8`,
    'Le posizioni si contano a partire da uno. Sottraiamo il secondo dato dal sesto della serie ordinata. La distanza così ottenuta è minore del campo di variazione di quindici unità.|Count positions starting at one. Subtract the second ordered observation from the sixth. This distance is smaller than the full range of fifteen units.|Las posiciones se cuentan desde uno. Restamos el segundo dato del sexto en la serie ordenada. La distancia obtenida es menor que el rango total de quince unidades.');
  s(3,T`Per due campioni di masse in grammi si danno medie positive $m_A,m_B$ e deviazioni standard corrette $s_A,s_B$. Calcolare il coefficiente di variazione di A diviso per quello di B.|Two samples of masses in grams have positive means $m_A,m_B$ and corrected standard deviations $s_A,s_B$. Divide the coefficient of variation of A by that of B.|Dos muestras de masas en gramos tienen medias positivas $m_A,m_B$ y desviaciones estándar corregidas $s_A,s_B$. Dividir el coeficiente de variación de A por el de B.`,
    '250 440 15 22;120 450 6 18;560 620 32 41;280 350 16 20;42 140 3 14;95 135 4 10;150 400 12 20',
    T`m_A=@1,\quad m_B=@2,\quad s_A=@3,\quad s_B=@4`,
    (a,b,c,d)=>fr(c*b,d*a),T`\operatorname{CV}_A=\dfrac{12}{150}=\dfrac{8}{100};\operatorname{CV}_B=\dfrac{20}{400}=\dfrac{5}{100};\dfrac{\operatorname{CV}_A}{\operatorname{CV}_B}=\dfrac{8}{100}\cdot\dfrac{100}{5}`,
    'Le masse hanno uno zero assoluto e le medie sono positive, quindi i coefficienti sono confrontabili. A ha meno dispersione in grammi ma più dispersione relativa. Il rapporto deve superare uno.|Mass has an absolute zero and both means are positive, so the coefficients can be compared. A has less spread in grams but more relative spread. The ratio must exceed one.|Las masas tienen cero absoluto y ambas medias son positivas, por lo que los coeficientes son comparables. A tiene menor dispersión en gramos pero mayor dispersión relativa. El cociente supera uno.');

  parte('baffi','Barriere e baffi del box plot|Box plot fences and whiskers|Límites y bigotes del diagrama de caja',['boxplot','quantili']);
  s(1,T`Calcolare le barriere inferiore e superiore di Tukey usando una volta e mezza l’intervallo interquartile.|Find Tukey’s lower and upper fences using one and a half times the interquartile range.|Calcular los límites inferior y superior de Tukey usando una vez y media el rango intercuartílico.`,
    '14 20;10 17;13 24;21 29;18 23;9 13;20 27',T`Q_1=@1,\quad Q_3=@2`,
    (a,b)=>T`L=${fr(5*a-3*b,2)},\quad U=${fr(5*b-3*a,2)}`,
    T`\operatorname{IQR}=27-20=7;\dfrac32\operatorname{IQR}=\dfrac{21}2;L=20-\dfrac{21}2,\qquad U=27+\dfrac{21}2`,
    'Sottraiamo la distanza dal primo quartile e la aggiungiamo al terzo. Per controllo le due barriere sono alla stessa distanza dai rispettivi lati della scatola.|Subtract the distance from the first quartile and add it to the third. Check that the fences are equally far from their respective box edges.|Restamos la distancia al primer cuartil y la sumamos al tercero. Como control, los límites equidistan de los lados respectivos de la caja.');
  const baffi=v=>{
    const z=ord(v), q=z[1], r=z[5], h=1.5*(r-q);
    return z.filter(x=>q-h<=x&&x<=r+h);
  };
  s(2,T`Trovare gli estremi osservati dei baffi con quartili al rango superiore e barriere di Tukey. Includere i dati sulle barriere.|Find the observed whisker endpoints using ceiling ranks for quartiles and Tukey fences. Include observations on the fences.|Hallar los extremos observados de los bigotes con cuartiles de rango superior y límites de Tukey. Incluir los datos sobre los límites.`,
    '1 8 9 10 11 12 18 23;4 13 14 15 16 17 20 24;7 9 13 13 14 15 29 30;2 20 23 25 26 28 29 32;3 7 11 12 14 15 20 24;17 19 21 24 26 28 41 42',
    dati8,(...v)=>{const a=baffi(v);return T`w_1=${a[0]},\quad w_2=${a.at(-1)}`});
  s(3,T`Con quartili al rango superiore e barriere di Tukey, contare le osservazioni esterne alle barriere. Contare ogni ripetizione.|Using ceiling ranks for quartiles and Tukey fences count the observations strictly outside the fences. Count each repeat.|Con cuartiles de rango superior y límites de Tukey contar las observaciones estrictamente exteriores. Contar cada repetición.`,
    '10 10 10 10 10 10 15 16;4 22 17 24 21 23 20 31;5 12 12 13 14 16 22 22;1 14 20 15 17 18 42 39;7 7 7 11 11 11 17 18;2 4 5 5 6 6 7 8;1 9 10 11 12 13 22 22',
    dati8,(...v)=>v.length-baffi(v).length,
    T`Q_1=x_{(2)}=9,\quad Q_3=x_{(6)}=13;\operatorname{IQR}=4,\qquad L=9-6=3,\quad U=13+6=19;1<3,\qquad22>19,\qquad22>19`,
    'Il minimo è sotto la barriera inferiore. Le due osservazioni uguali a ventidue superano quella superiore. Le altre cinque osservazioni restano nella fascia, quindi il totale del conteggio interno ed esterno è otto.|The minimum lies below the lower fence. Both observations equal to twenty-two exceed the upper fence. Five observations remain inside and the two counts add to eight.|El mínimo está por debajo del límite inferior. Las dos observaciones iguales a veintidós superan el superior. Quedan cinco observaciones dentro y ambos recuentos suman ocho.');

  parte('punteggi','Standardizzazione e confronto tra scale|Standardisation and comparison across scales|Estandarización y comparación entre escalas',['standardizzazione','trasformazioni']);
  s(1,T`Un risultato $x$ appartiene a un gruppo di media $m$ e deviazione standard corretta $s$. Calcolare il punteggio standardizzato.|A score $x$ belongs to a group with mean $m$ and corrected standard deviation $s$. Find the standardised score.|Un resultado $x$ pertenece a un grupo de media $m$ y desviación estándar corregida $s$. Hallar la puntuación estandarizada.`,
    '52 61 6;76 58 8;91 70 15;19 25 4;34 34 8;66 79 9',T`x=@1,\quad m=@2,\quad s=@3`,(x,m,s)=>fr(x-m,s));
  s(2,T`Per un gruppo di media $m$ e deviazione standard corretta $s$ risalire al dato originale dal punteggio standardizzato $z$.|For a group with mean $m$ and corrected standard deviation $s$ recover the original value from the standardised score $z$.|Para un grupo de media $m$ y desviación estándar corregida $s$ recuperar el dato original a partir de la puntuación estandarizada $z$.`,
    '70 9 2;35 6 -1;100 15 -2;24 4 1;90 3 -3;33 5 0;84 7 -2',
    T`m=@1,\quad s=@2,\quad z=@3`,(m,s,z)=>m+s*z,
    T`z=\dfrac{x-m}{s},\quad x=m+sz;x=84+7(-2)=84-14`,
    'Moltiplicando per la deviazione standard si ritrova lo scarto nella scala iniziale. Il segno indica un dato sotto la media. La distanza dalla media è esattamente il doppio di sette.|Multiplication by the standard deviation gives the deviation in original units. The sign indicates a value below the mean. Its distance from the mean is twice seven.|Al multiplicar por la desviación estándar se recupera la desviación en la escala inicial. El signo indica un valor inferior a la media. La distancia a la media es el doble de siete.');
  s(3,T`Nella prova A il risultato $x_A$ appartiene a un gruppo di media $m_A$ e deviazione standard corretta $s_A$. Quale risultato nella prova B, di media $m_B$ e deviazione standard corretta $s_B$, dà lo stesso punteggio standardizzato?|In test A score $x_A$ belongs to a group with mean $m_A$ and corrected standard deviation $s_A$. Which score on test B with mean $m_B$ and corrected standard deviation $s_B$ gives the same standardised score?|En la prueba A el dato $x_A$ pertenece a un grupo de media $m_A$ y desviación estándar corregida $s_A$. ¿Qué nota en B, de media $m_B$ y desviación estándar corregida $s_B$, da la misma puntuación estandarizada?`,
    '72 66 8 32 10;28 35 4 110 12;46 50 9 72 8;18 21 3 35 7;77 67 5 42 6;85 61 10 50 9;48 58 8 75 12',
    T`x_A=@1,\quad(m_A,s_A)=(@2,@3),\quad(m_B,s_B)=(@4,@5)`,
    (x,a,b,c,d)=>fr(c*b+(x-a)*d,b),
    T`z_A=\dfrac{48-58}{8}=-\dfrac54;\dfrac{x_B-75}{12}=-\dfrac54;x_B=75-12\cdot\dfrac54=75-15`,
    'La posizione relativa si conserva se i due scarti, divisi per le rispettive deviazioni standard, coincidono. Usiamo quella della prova B per tornare alla sua scala. Entrambi i risultati sono sotto la media del loro gruppo.|The relative positions agree when both deviations divided by their respective standard deviations coincide. Use the standard deviation of test B to return to its scale. Both scores lie below their group means.|La posición relativa coincide cuando ambas desviaciones divididas por sus respectivas desviaciones estándar son iguales. Usamos la de B para volver a su escala. Ambas notas quedan por debajo de su media.');
}
