import {inferenza} from '../../inferenza.mjs'

export default function(b){
 const {parte}=b,{s,dec}=inferenza(b),T=String.raw
 const perc=v=>dec(v)+T`\%`
 const gcd=(a,b)=>b?gcd(b,a%b):a
 const ord=v=>v.slice().sort((x,y)=>x-y)
 const media=v=>v.reduce((x,y)=>x+y,0)/v.length
 const med=v=>{const a=ord(v);return (a[Math.floor((a.length-1)/2)]+a[Math.floor(a.length/2)])/2}
 parte('rilevazione','Dalla popolazione alle risposte raccolte|From the population to the responses collected|De la población a las respuestas recogidas',['dati','rilevazione'])
 s(1,T`Dei $N$ alunni della scuola si intervistano $n$ alunni distinti. Quanti restano fuori dal campione?|Of the $N$ students in the school, $n$ different students are interviewed. How many are outside the sample?|De los $N$ alumnos del centro se entrevista a $n$ alumnos distintos. ¿Cuántos quedan fuera de la muestra?`,
  'N n','480 72;365 45;630 135;512 96;804 208;940 180;720 132','m',(N,n)=>N-n,
  [T`N=n+m`,T`m=@1-@2`,T`132+588=720`],
  'Ciascun alunno appartiene a uno solo dei due gruppi. La somma degli intervistati e degli esclusi deve restituire il totale della scuola.|Each student belongs to exactly one group. The interviewed and excluded students must add up to the school total.|Cada alumno pertenece a uno solo de los grupos. La suma de los entrevistados y los excluidos debe dar el total del centro.')
 s(2,T`Ogni classe ha $n$ alunni. In ciascuna delle $c$ classi si scelgono $k$ alunni. Trovare il numero totale di alunni e la numerosità del campione.|Each class has $n$ students. From each of $c$ classes, $k$ students are selected. Find the population size and the sample size.|Cada clase tiene $n$ alumnos. En cada una de las $c$ clases se eligen $k$ alumnos. Hallar el tamaño de la población y el de la muestra.`,
  'n c k','24 6 3;25 9 5;26 8 4;23 5 6;21 7 3;27 4 5','N m',(n,c,k)=>[n*c,c*k])
 s(2,T`Sono invitati $n$ ragazzi. Si ricevono $r$ schede di cui $v$ senza risposta alla domanda sullo sport. Trovare il denominatore per la percentuale fra le risposte valide.|Of $n$ students invited, $r$ return forms and $v$ of these skip the sports question. Find the denominator for a percentage based on valid responses.|Se invita a $n$ alumnos. Se reciben $r$ fichas de las cuales $v$ dejan en blanco la pregunta de deporte. Hallar el denominador para el porcentaje entre las respuestas válidas.`,
  'n r v','84 71 4;120 92 8;150 123 9;260 241 18;90 63 17;215 177 7','D',(n,r,v)=>r-v)
 s(3,T`Fra $n$ alunni, $a$ partecipano al sondaggio in aula e $b$ a quello online. Se $d$ partecipano a entrambi, quanti non partecipano a nessuno?|Among $n$ students, $a$ answer the classroom survey and $b$ the online survey. If $d$ answer both, how many answer neither?|De $n$ alumnos, $a$ contestan la encuesta en clase y $b$ la encuesta en línea. Si $d$ contestan ambas, ¿cuántos no contestan ninguna?`,
  'n a b d','90 45 38 11;140 73 85 34;55 28 19 5;105 58 47 20;200 124 105 53;78 54 36 21;125 80 64 36','m',(n,a,b,d)=>n-a-b+d,
  [T`u=@2+@3-@4`,T`u=144-36=108`,T`m=125-108`,T`44+28+36+17=125`],
  'Chi ha risposto due volte compare in entrambi i conteggi. Tolti i duplicati, si sottrae il numero di partecipanti distinti dal totale.|Students who responded twice are in both counts. Remove duplicates, then subtract the number of distinct participants from the total.|Quien contestó dos veces aparece en ambos recuentos. Se quitan los duplicados y se resta el número de participantes distintos del total.')

 parte('frequenze','Conteggi, percentuali e frequenze cumulate|Counts, percentages and cumulative frequencies|Recuentos, porcentajes y frecuencias acumuladas',['frequenze'])
 s(1,T`In classe $b$ alunni su $n$ arrivano in bicicletta. Calcolare la percentuale.|In a class, $b$ of the $n$ students cycle to school. Calculate the percentage.|En clase $b$ de los $n$ alumnos llegan en bicicleta. Calcular el porcentaje.`,
  'b n','6 25;8 20;9 24;5 25;7 28;12 30;8 25','',(a,n)=>perc(100*a/n),
  [T`f=\frac{@1}{@2}`,T`\frac{8}{25}=\frac{32}{100}`],
  'Il totale della classe va al denominatore. Moltiplicando entrambi i termini per quattro si ottiene la frazione con denominatore cento.|Use the class total as the denominator. Multiply both terms by four to obtain a denominator of one hundred.|El total de la clase va en el denominador. Se multiplican ambos términos por cuatro para obtener denominador cien.')
 s(2,T`In una gara il $p$ per cento degli $n$ iscritti completa il percorso. Quanti arrivano al traguardo?|In a race, $p$ percent of the $n$ entrants finish the course. How many finish?|En una carrera el $p$ por ciento de los $n$ inscritos completa el recorrido. ¿Cuántos llegan a la meta?`,
  'p n','76 250;84 125;68 175;91 200;85 240;95 180','m',(p,n)=>n*p/100)
 s(2,T`Le frequenze $n_0,n_1,n_2,n_3$ si riferiscono a zero, uno, due o tre libri letti. Trovare la frequenza assoluta cumulata fino a due libri.|Counts $n_0,n_1,n_2,n_3$ refer to zero, one, two or three books read. Find the cumulative count up to two books.|Las frecuencias $n_0,n_1,n_2,n_3$ corresponden a cero, uno, dos o tres libros leídos. Hallar la frecuencia absoluta acumulada hasta dos libros.`,
  'n_0 n_1 n_2 n_3','4 7 12 3;3 5 11 8;5 9 10 5;7 10 4 1;2 8 6 7;9 11 5 2','N(2)',(a,b,c)=>a+b+c)
 s(3,T`In un gruppo di $n$ alunni i conteggi cumulati fino a uno e fino a tre giorni di assenza sono $u,v$. Calcolare la percentuale con due o tre giorni di assenza.|In a group of $n$ students, cumulative counts up to one and up to three days absent are $u,v$. Find the percentage absent for two or three days.|En un grupo de $n$ alumnos los recuentos acumulados hasta uno y hasta tres días de ausencia son $u,v$. Calcular el porcentaje con dos o tres días de ausencia.`,
  'n u v','25 8 19;40 15 26;80 27 59;50 13 32;60 18 42;75 23 56;120 34 88','',(n,u,v)=>perc((v-u)*100/n),
  [T`m=@3-@2`,T`f=\frac{54}{120}=\frac{45}{100}`,T`34+54+(120-88)=120`],
  'La cumulata fino a tre comprende anche chi ha al massimo un giorno di assenza. La differenza conta solo gli alunni con due o tre giorni.|The cumulative count up to three includes students absent at most once. The difference counts only those absent for two or three days.|El acumulado hasta tres incluye a quienes faltaron como máximo un día. La diferencia cuenta solo a quienes faltaron dos o tres días.')

 parte('grafici','Barre, settori e istogrammi|Bars, sectors and histograms|Barras, sectores e histogramas',['grafici','istogrammi'])
 const barra={riferimento:0,etichetteGrandi:1,linee:'0,4 0,0 6,0',poligoni:'0.8,0 2.2,0 2.2,2 0.8,2;3.5,0 4.9,0 4.9,3 3.5,3',tratteggi:'0,2 0.8,2;0,3 3.5,3',etichette:'-0.31,-0.13,c;-0.31,1.87,a;-0.31,2.87,b;1.5,-0.43,A;4.2,-0.43,B',titolo:'Scala verticale con origine in c',titoloEn:'Vertical scale starting at c',titoloEs:'Escala vertical con origen en c'}
 b.schema(barra)
 s(1,T`Il grafico parte da $c$. Le due barre raggiungono $a$ e $b$ sulla scala. Calcolare le due altezze visibili in unità della scala.|The chart starts at $c$. The bars reach $a$ and $b$ on the scale. Find both visible heights in scale units.|La gráfica empieza en $c$. Las barras alcanzan $a$ y $b$ en la escala. Calcular ambas alturas visibles en unidades de la escala.`,
  'c a b','30 38 42;45 51 54;80 96 104;10 14 16;120 140 150;240 270 285;50 62 68','h_A h_B',(c,a,b)=>[a-c,b-c],
  [T`h_A=@2-@1`,T`h_B=@3-@1`,T`50+12=62,\quad50+18=68`],
  'La parte sotto cinquanta è esclusa dal grafico. Le altezze visibili si misurano entrambe a partire da cinquanta.|The part below fifty is omitted from the chart. Both visible heights are measured from fifty.|La parte por debajo de cincuenta queda fuera de la gráfica. Ambas alturas visibles se miden desde cincuenta.')
 s(2,T`Un settore di un diagramma circolare misura $\alpha$ gradi. Dato il totale $N$ trovare il numero di persone del settore.|A pie chart sector measures $\alpha$ degrees. Given the total $N$, find the number of people in the sector.|Un sector del gráfico circular mide $\alpha$ grados. Dado el total $N$, hallar el número de personas del sector.`,
  T`\alpha N`,'54 60;72 95;126 80;150 72;216 125;135 56','n',(a,n)=>n*a/360)
 s(2,T`La classe di tempi $[a,b)$ in minuti ha altezza $d$ nell’istogramma delle densità assolute, in persone per minuto. Trovare la frequenza assoluta.|Time class $[a,b)$ in minutes has height $d$ people per minute in an absolute frequency density histogram. Find the count.|La clase de tiempos $[a,b)$ en minutos tiene altura $d$ personas por minuto en un histograma de densidades absolutas. Hallar la frecuencia absoluta.`,
  'a b d','3 9 4;5 13 2.5;2 8 3.5;6 11 7;8 20 1.5;12 27 3','n',(a,b,d)=>(b-a)*d)
 b.schema({riferimento:0,etichetteGrandi:1,linee:'0,4.2 0,0 6.8,0',poligoni:'0,0 2,0 2,3 0,3;2,0 6,0 6,2 2,2',tratteggi:'0,2 2,2',etichette:'1,-0.48,h_1;4,-0.48,h_2;-0.4,2.88,d_1;-0.4,1.88,d_2',titolo:'La frequenza è l’area di ogni barra · Schema non in scala',titoloEn:'Frequency is the area of each bar · Not to scale',titoloEs:'La frecuencia es el área de cada barra · Esquema sin escala'})
 s(3,T`Un istogramma ha due classi di ampiezze $h_1,h_2$ con densità assolute $d_1,d_2$. Calcolare il totale e la quota della seconda classe come frazione ridotta.|A histogram has two classes of widths $h_1,h_2$ with absolute frequency densities $d_1,d_2$. Find the total and the share of the second class as a reduced fraction.|Un histograma tiene dos clases de amplitudes $h_1,h_2$ con densidades absolutas $d_1,d_2$. Hallar el total y la fracción irreducible de la segunda clase.`,
  'h_1 h_2 d_1 d_2','3 6 6 4;4 8 9 5;2 5 12 8;5 11 8 4;7 15 3 2;8 16 11 6;6 12 6 4','',(a,b,c,d)=>{const u=a*c+b*d,g=gcd(u,b*d);return T`N=${u},\quad f_2=\frac{${b*d/g}}{${u/g}}`},
  [T`n_1=@1\cdot @3`,T`n_2=@2\cdot @4`,T`N=36+48=84`,T`f_2=\frac{48}{84}=\frac{4}{7}`],
  'La seconda barra è più bassa e più larga. Il prodotto fra ampiezza e densità dà il conteggio. Per la quota si divide il secondo conteggio per il totale.|The second bar is shorter and wider. Multiply width by density for each count. Divide the second count by the total to obtain the share.|La segunda barra es más baja y más ancha. La amplitud por la densidad da el recuento. Se divide el segundo recuento por el total para hallar la proporción.')


 parte('media','Media semplice e media pesata|Simple and weighted means|Media simple y media ponderada',['media','controlli'])
 s(1,T`Calcolare il tempo medio in minuti dei quattro tragitti indicati.|Find the mean time in minutes of the four journeys shown.|Hallar el tiempo medio en minutos de los cuatro trayectos indicados.`,
  't_1 t_2 t_3 t_4','9 11 8 14;15 18 21 20;12 9 10 16;24 26 18 20;5 12 7 9;16 17 20 24;14 21 11 18',T`\bar{t}`,(...v)=>media(v),
  [T`\bar t=\frac{@1+@2+@3+@4}{4}`,T`\bar t=\frac{64}{4}`,T`11<16<21`],
  'Tutti i tragitti hanno lo stesso peso. Si divide il tempo totale per quattro. La media è compresa fra il tempo minimo e quello massimo.|All journeys carry equal weight. Divide total time by four. The mean is between the shortest and longest times.|Todos los trayectos tienen el mismo peso. Se divide el tiempo total por cuatro. La media está entre el menor y el mayor tiempo.')
 s(2,T`La media dei primi cinque punteggi è $m$. Calcolare il sesto punteggio necessario per portare la media a $M$.|The mean of the first five scores is $m$. Find the sixth score needed to bring the mean to $M$.|La media de las primeras cinco puntuaciones es $m$. Hallar la sexta puntuación necesaria para obtener la media $M$.`,
  'm M','67 70;72 74;83 82;46 53;79 78;58 61','x_6',(a,b)=>6*b-5*a)
 s(2,T`In un laboratorio $a$ gruppi consegnano due progetti, $b$ gruppi tre e $c$ gruppi cinque. Quanti progetti consegna in media ciascun gruppo?|In a workshop $a$ teams submit two projects each, $b$ teams submit three each and $c$ teams submit five each. Find the mean number of projects per team.|En un taller $a$ equipos entregan dos proyectos cada uno, $b$ equipos entregan tres cada uno y $c$ equipos entregan cinco cada uno. Hallar el número medio de proyectos por equipo.`,
  'a b c','3 5 2;6 8 6;4 7 5;2 3 5;3 6 3;7 9 4',T`\bar{x}`,(a,b,c)=>(2*a+3*b+5*c)/(a+b+c))
 s(3,T`Due gruppi con $n_1,n_2$ studenti hanno media complessiva $M$. La media del primo gruppo è $m_1$. Trovare la media del secondo.|Two groups of $n_1,n_2$ students have combined mean $M$. The first group has mean $m_1$. Find the second group’s mean.|Dos grupos de $n_1,n_2$ alumnos tienen media global $M$. La media del primero es $m_1$. Hallar la media del segundo.`,
  'n_1 n_2 M m_1','12 18 7 8.5;20 16 6.8 6;15 10 7.2 7.6;24 18 7.5 6.75;18 12 8.1 8.5;10 14 7 6.3;16 24 7.2 7.5','m_2',(n,m,u,v)=>((n+m)*u-n*v)/m,
  [T`S=(@1+@2)\cdot @3`,T`S_1=@1\cdot @4`,T`S_2=288-120=168`,T`m_2=\frac{168}{24}`],
  'Ogni media moltiplicata per il suo numero di studenti restituisce la somma dei voti. Dal totale si toglie la somma del primo gruppo.|Multiply each mean by its group size to recover the sum of grades. Subtract the first group’s sum from the total.|Cada media multiplicada por el número de alumnos da la suma de las notas. Del total se resta la suma del primer grupo.')

 parte('posizione','Mediana e moda|Median and mode|Mediana y moda',['mediana-moda','frequenze'])
 s(1,T`Trovare la mediana dei cinque tempi di attesa in minuti.|Find the median of the five waiting times in minutes.|Hallar la mediana de los cinco tiempos de espera en minutos.`,
  'x_1 x_2 x_3 x_4 x_5','11 9 21 12 2;7 8 4 9 6;13 7 18 9 7;5 14 12 10 16;9 4 8 3 12;21 8 12 11 4',T`\mathrm{Me}`,(...v)=>med(v))
 s(2,T`Ordinare le sei misure e calcolare la mediana come media delle due centrali.|Order the six measurements and calculate the median as the mean of the middle two.|Ordenar las seis medidas y calcular la mediana como media de las dos centrales.`,
  'x_1 x_2 x_3 x_4 x_5 x_6','14 8 19 10 7 16;8 5 8 4 9 12;30 42 17 38 25 27;26 24 16 9 21 13;1 4 7 12 9 6;11 9 2 4 7 18;10 5 19 8 15 13',T`\mathrm{Me}`,(...v)=>med(v),
  [T`5<8<10<13<15<19`,T`x_{(3)}=10,\quad x_{(4)}=13`,T`\mathrm{Me}=\frac{10+13}{2}`],
  'Con sei dati i posti centrali sono il terzo e il quarto. La loro media può non comparire fra i dati raccolti.|With six observations the middle positions are third and fourth. Their mean need not be an observed value.|Con seis datos las posiciones centrales son la tercera y la cuarta. Su media puede no figurar entre los datos.')
 s(2,T`Le taglie S, M, L e XL hanno le frequenze indicate. Trovare tutte le taglie modali.|Sizes S, M, L and XL have the given counts. Find all modal sizes.|Las tallas S, M, L y XL tienen las frecuencias indicadas. Hallar todas las tallas modales.`,
  'n_S n_M n_L n_{XL}','3 9 8 4;12 12 6 3;3 5 9 12;7 5 7 4;6 12 12 12;10 9 4 2','',(...v)=>['S','M','L','XL'].filter((_,i)=>v[i]===Math.max(...v)).map(x=>T`\mathrm{${x}}`).join(T`,\quad `))
 s(3,T`Le frequenze date si riferiscono a letture di $1,2,3$ libri. Aggiungere il minimo numero di lettori di due libri perché la moda sia solo 2. Calcolare la mediana aggiornata.|Counts refer to readers of $1,2,3$ books. Add the fewest readers of two books needed to make 2 the unique mode. Find the updated median.|Las frecuencias corresponden a lectores de $1,2,3$ libros. Añadir el mínimo número de lectores de dos libros para que 2 sea la única moda. Calcular la nueva mediana.`,
  'n_1 n_2 n_3','9 5 8;5 5 9;8 7 7;12 6 10;6 4 10;7 7 7;10 6 12',T`k \mathrm{Me}`,(a,b,c)=>{const k=Math.max(0,Math.max(a,c)+1-b);return [k,med([...Array(a).fill(1),...Array(b+k).fill(2),...Array(c).fill(3)])]},
  [T`6+k>12`,T`k_{\min}=13-6=7`,T`N=10+13+12=35`,T`10<\frac{35+1}{2}=18\le23`],
  'Il secondo conteggio deve superare il maggiore degli altri due. Dopo le aggiunte, dal posto 11 al posto 23 si trovano i lettori di due libri, compreso quello centrale.|The second count must exceed the larger of the other counts. After the additions, positions 11 to 23 contain two-book readers, including the middle one.|El segundo recuento debe superar al mayor de los otros dos. Tras añadir los lectores, las posiciones 11 a 23 corresponden a dos libros, incluida la central.')

 parte('dispersione','Estremi e confronto fra serie|Extremes and comparison of data sets|Extremos y comparación de series',['dispersione','controlli'])
 s(1,T`Trovare il campo di variazione delle lunghezze espresse in metri.|Find the range of the lengths given in meters.|Hallar el rango de las longitudes expresadas en metros.`,
  'x_1 x_2 x_3 x_4','2 7 8 5;16 12 21 8;42 29 31 34;9 17 4 20;22 18 24 33;9.5 12 8 15;19 8 23 14','R',(...v)=>Math.max(...v)-Math.min(...v),
  [T`x_{\min}=8,\quad x_{\max}=23`,T`R=x_{\max}-x_{\min}`,T`R=23-8`],
  'Il campo di variazione è la distanza fra i due estremi. I due valori interni non cambiano la distanza di quindici metri.|The range is the distance between the extremes. The two inner values leave the fifteen-meter distance unchanged.|El rango es la distancia entre los extremos. Los dos valores interiores no cambian la distancia de quince metros.')
 s(2,T`Un elenco ha minimo $m$ e massimo $M$. Aggiungere il dato $x$ e calcolare il nuovo campo di variazione.|A list has minimum $m$ and maximum $M$. Add observation $x$ and find the new range.|Una lista tiene mínimo $m$ y máximo $M$. Añadir el dato $x$ y calcular el nuevo rango.`,
  'm M x','5 21 24;18 28 11;6 14 9;20 32 40;3 25 2;8 19 19','R',(a,b,x)=>Math.max(b,x)-Math.min(a,x))
 s(2,T`La serie A contiene tre dati. La serie B si ottiene aggiungendo $k$ a ogni dato. Calcolare la media e il campo di variazione di B.|Series A has three observations. Add $k$ to each to obtain series B. Find the mean and range of B.|La serie A tiene tres datos. La serie B se obtiene sumando $k$ a cada dato. Calcular la media y el rango de B.`,
  'a_1 a_2 a_3 k','8 3 7 4;11 14 8 -3;19 13 4 6;15 12 18 -4;4 9 11 3;23 19 15 8',T`\bar{x}_B R_B`,(a,b,c,k)=>[(a+b+c)/3+k,Math.max(a,b,c)-Math.min(a,b,c)])
 s(3,T`In un elenco ordinato di cinque valori si sostituisce solo il massimo $M$ con $U>M$. Trovare gli aumenti di media, mediana e campo di variazione.|In a sorted list of five values, replace only the maximum $M$ with $U>M$. Find the increases in the mean, median and range.|En una lista ordenada de cinco datos se sustituye solo el máximo $M$ por $U>M$. Hallar los aumentos de la media, la mediana y el rango.`,
  'M U','10 18;12 27;17 34;24 39;28 51;30 72;19 44',T`\Delta\bar{x} \Delta\mathrm{Me} \Delta{R}`,(m,u)=>[(u-m)/5,0,u-m],
  [T`\Delta S=@2-@1`,T`\Delta\bar x=\frac{25}{5}`,T`x_{(3)}'=x_{(3)}`,T`\Delta R=(44-m)-(19-m)=25`],
  'La somma aumenta di 25, ripartiti fra cinque valori per il calcolo della media. Il dato centrale e il minimo restano fermi. La distanza fra gli estremi aumenta di 25.|The sum increases by 25, spread over five values in the mean. The middle value and minimum stay fixed. The range increases by 25.|La suma aumenta en 25, repartidos entre cinco valores al calcular la media. El dato central y el mínimo permanecen iguales. El rango aumenta en 25.')
}
