import {laboratorio} from '../../laboratorio.mjs'
import {geometria} from '../../figure-scuola.mjs'
const t=String.raw

export default b=>{
 const {parte,serie:z,frazione:f,righe:r}=laboratorio(b)
 const {figura}=geometria(b)
 const pi=(a,b=1)=>a===b?t`\pi`:f(a,b).replace(/^(\\frac\{)(\d+)(\})/,(_,x,n,y)=>x+(n==='1'?'':n)+t`\pi`+y).replace(/^(\d+)$/,t`$1\pi`)
 const tab=(v,w,y='f')=>t`\begin{array}{c|${'r'.repeat(v.length)}}x&${v.join('&')}\\\hline ${y}&${w.join('&')}\end{array}`
 parte('angoli','Radianti e simmetrie|Radians and symmetries|Radianes y simetrías|Bogenmaß und Symmetrien',['radianti','circonferenza-goniometrica','valori-notevoli','tangente','simmetrie'])
 z(1,'Esprimi in radianti l’angolo supplementare di quello indicato.|Express the supplement of the given angle in radians.|Expresa en radianes el suplemento del ángulo dado.|Gib den Nebenwinkel zum angegebenen Winkel im Bogenmaß an.',i=>{
  const a=15+15*i
  return [t`\alpha=${a}^\circ`,pi(180-a,180),t`\beta=180^\circ-${a}^\circ=${180-a}^\circ`,t`\beta=\frac{${180-a}\pi}{180}`]
 },'Due angoli supplementari formano un angolo piatto. Converti la differenza in radianti.|Supplementary angles add to a straight angle. Convert the difference to radians.|Dos ángulos suplementarios suman un ángulo llano. Convierte la diferencia en radianes.|Nebenwinkel ergeben zusammen einen gestreckten Winkel. Rechne die Differenz ins Bogenmaß um.')
 z(2,'Riduci per periodicità e calcola il valore esatto.|Reduce by periodicity and find the exact value.|Reduce por periodicidad y calcula el valor exacto.|Nutze die Periodizität und berechne den exakten Wert.',i=>{
  const n=2+i,a=i%2?135:45
  return [t`${n}\tan(${a+180*n}^\circ)+2\sin90^\circ`,String(2+(i%2?-n:n))]
 })
 z(3,t`Un punto $P$ sulla circonferenza unitaria ha angolo $\theta$ nel primo quadrante. Trova le coordinate del punto di angolo $\pi-\theta$.|A unit circle point $P$ has angle $\theta$ in the first quadrant. Find the coordinates at angle $\pi-\theta$.|Un punto $P$ de la circunferencia unidad tiene ángulo $\theta$ en el primer cuadrante. Halla las coordenadas del punto de ángulo $\pi-\theta$.|Ein Punkt $P$ des Einheitskreises hat Winkel $\theta$ im ersten Quadranten. Bestimme die Koordinaten zum Winkel $\pi-\theta$.`,i=>{
  const a=2+i,h=a*a+1
  return [t`\tan\theta=${f(2*a,a*a-1)}`,t`\left(${f(1-a*a,h)};${f(2*a,h)}\right)`,t`\cos\theta=\frac1{\sqrt{1+\tan^2\theta}}=${f(a*a-1,h)}`,t`\sin\theta=\tan\theta\cos\theta=${f(2*a,h)}`]
 },'Il punto cercato è il simmetrico rispetto all’asse verticale. Conserva l’ordinata e cambia segno all’ascissa.|Reflect in the vertical axis. Keep the vertical coordinate and negate the horizontal one.|Refleja respecto al eje vertical. Conserva la ordenada y cambia el signo de la abscisa.|Spiegle an der senkrechten Achse. Die zweite Koordinate bleibt gleich, die erste wechselt das Vorzeichen.')

 parte('identita','Identità e angoli doppi|Identities and double angles|Identidades y ángulos dobles|Identitäten und doppelte Winkel',['identita-fondamentale','addizione-duplicazione'])
 z(1,'Semplifica fino a ottenere una costante.|Simplify to a constant.|Simplifica hasta obtener una constante.|Vereinfache zu einer Konstanten.',i=>{
  const a=4+i,h=2+i%4
  return [t`${a}\sin^2 x+${a}\cos^2 x-${h}`,String(a-h),t`${a}(\sin^2 x+\cos^2 x)-${h}`,t`${a}\cdot1-${h}`]
 },'Raccogli il coefficiente comune prima di applicare l’identità fondamentale.|Factor out the common coefficient before applying the Pythagorean identity.|Saca factor común antes de aplicar la identidad fundamental.|Klammere den gemeinsamen Faktor aus und verwende den trigonometrischen Pythagoras.')
 z(2,t`Dalla tangente di $x$ ricava $\sin(2x)$.|Use the tangent of $x$ to find $\sin(2x)$.|A partir de la tangente de $x$ halla $\sin(2x)$.|Bestimme aus dem Tangens von $x$ den Wert $\sin(2x)$.`,i=>{
  const a=i+2
  return [t`\tan x=-${a}`,f(-2*a,a*a+1)]
 })
 z(3,t`Per $a,b$ acuti trova $\tan(a-b)$ senza ricavare gli angoli.|For acute $a,b$ find $\tan(a-b)$ without computing the angles.|Para $a,b$ agudos halla $\tan(a-b)$ sin calcular los ángulos.|Bestimme für spitze Winkel $a,b$ den Wert $\tan(a-b)$ ohne Winkelberechnung.`,i=>{
  const a=3+i,d=2+i%3
  return [t`\tan a=${a},\quad\tan b=${f(1,d)}`,f(a*d-1,a+d),t`\tan(a-b)=\frac{\tan a-\tan b}{1+\tan a\tan b}`,t`\frac{${a}\cdot ${d}-1}{${d}+${a}}`]
 },'Dividi seno e coseno della differenza per il prodotto dei due coseni. Al denominatore compare una somma.|Divide the sine and cosine of the difference by the product of the two cosines. The denominator contains a sum.|Divide seno y coseno de la diferencia por el producto de los dos cosenos. En el denominador aparece una suma.|Teile Sinus und Kosinus der Differenz durch das Produkt der beiden Kosinuswerte. Im Nenner steht eine Summe.')

 parte('periodo','Periodo e numero di soluzioni|Period and number of solutions|Período y número de soluciones|Periode und Lösungsanzahl',['periodicita','equazioni-goniometriche','disequazioni-goniometriche'])
 z(1,'Trova il minimo periodo positivo della tangente trasformata.|Find the least positive period of the transformed tangent.|Halla el período positivo mínimo de la tangente transformada.|Bestimme die kleinste positive Periode der transformierten Tangensfunktion.',i=>{
  const a=3+i
  return [t`y=2\tan(${a}x-1)+4`,t`T=${pi(1,a)}`,t`${a}(x+T)-1=${a}x-1+\pi`,t`${a}T=\pi`]
 },'La tangente si ripete ogni pi greco radianti. Le traslazioni lasciano invariato il periodo.|Tangent repeats every pi radians. Shifts leave the period unchanged.|La tangente se repite cada pi radianes. Las traslaciones conservan el período.|Der Tangens wiederholt sich nach Pi im Bogenmaß. Verschiebungen ändern die Periode nicht.')
 z(2,t`Quante soluzioni distinte ci sono in $[0,2\pi)$?|How many distinct solutions lie in $[0,2\pi)$?|¿Cuántas soluciones distintas hay en $[0,2\pi)$?|Wie viele verschiedene Lösungen liegen in $[0,2\pi)$?`,i=>{
  const a=3+i
  return [t`2\cos(${a}x)=1`,String(2*a)]
 })
 z(3,'Trova la lunghezza totale degli intervalli soluzione, in radianti.|Find the total length of the solution intervals in radians.|Halla la longitud total de los intervalos solución en radianes.|Bestimme die Gesamtlänge der Lösungsintervalle im Bogenmaß.',i=>{
  const a=2+i
  return [t`\sin x>\frac12,\quad 0\le x\le ${2*a}\pi`,pi(2*a,3),t`\frac{\pi}6<x<\frac{5\pi}6\quad(0\le x<2\pi)`,t`L=${a}\left(\frac{5\pi}6-\frac{\pi}6\right)`]
 },'In ogni periodo il grafico supera la soglia su un solo intervallo. Moltiplica la sua lunghezza per il numero di periodi.|Each period has one interval above the threshold. Multiply its length by the number of periods.|En cada período la gráfica supera el umbral en un solo intervalo. Multiplica su longitud por el número de períodos.|In jeder Periode liegt der Graph auf einem Intervall über der Schwelle. Multipliziere dessen Länge mit der Periodenzahl.',
 figura('Seno e livello di confronto|Sine and threshold|Seno y umbral|Sinus und Schwellenwert','0,-2 0,2.4;0,0 8,0;'+Array.from({length:101},(_,i)=>(i*.08)+','+2*Math.sin(i*Math.PI/50)).join(' '),'-0.45,1,1/2;8,-0.4,x',{tratteggi:'0,1 8,1'}))

 parte('triangoli','Lati, angoli e aree|Sides, angles and areas|Lados, ángulos y áreas|Seiten, Winkel und Flächen',['triangolo-rettangolo','teoremi-triangoli'])
 z(1,t`Un triangolo rettangolo ha cateti uguali di lunghezza $a$. Trova l’ipotenusa.|A right triangle has equal legs of length $a$. Find the hypotenuse.|Un triángulo rectángulo tiene catetos iguales de longitud $a$. Halla la hipotenusa.|Ein rechtwinkliges Dreieck hat gleich lange Katheten $a$. Berechne die Hypotenuse.`,i=>{
  const a=4+i
  return [t`a=${a}`,t`c=${a}\sqrt2`,t`\cos45^\circ=\frac{${a}}{c}`,t`c=\frac{${a}}{\sqrt2/2}`]
 },'Gli angoli acuti sono uguali e quindi misurano entrambi quarantacinque gradi.|The two acute angles are equal and therefore each is forty-five degrees.|Los ángulos agudos son iguales y miden cuarenta y cinco grados cada uno.|Die spitzen Winkel sind gleich groß und betragen deshalb jeweils fünfundvierzig Grad.')
 z(2,t`In un triangolo i lati $a,b$ comprendono un angolo di $60^\circ$. Trova l’area esatta.|In a triangle, sides $a,b$ enclose an angle of $60^\circ$. Find the exact area.|En un triángulo, los lados $a,b$ forman un ángulo de $60^\circ$. Halla el área exacta.|In einem Dreieck schließen die Seiten $a,b$ einen Winkel von $60^\circ$ ein. Bestimme die exakte Fläche.`,i=>{
  const a=3+i,d=6+i
  return [t`a=${2*a},\quad b=${2*d}`,t`S=${a*d}\sqrt3`]
 })
 z(3,'Dati i lati di un triangolo calcola il coseno dell’angolo opposto al lato $c$.|Given the sides of a triangle find the cosine of the angle opposite side $c$.|Dados los lados de un triángulo halla el coseno del ángulo opuesto al lado $c$.|Bestimme aus den Seiten eines Dreiecks den Kosinus des Winkels gegenüber der Seite $c$.',i=>{
  const a=5+i,d=7+i,c=10+i
  return [t`a=${a},\quad b=${d},\quad c=${c}`,f(a*a+d*d-c*c,2*a*d),t`c^2=a^2+b^2-2ab\cos\gamma`,t`\cos\gamma=\frac{${a}^2+${d}^2-${c}^2}{2\cdot ${a}\cdot ${d}}`]
 },'Isola il coseno nel teorema del coseno. Un risultato negativo segnala un angolo ottuso.|Isolate the cosine in the cosine rule. A negative result indicates an obtuse angle.|Despeja el coseno en el teorema del coseno. Un valor negativo indica un ángulo obtuso.|Löse den Kosinussatz nach dem Kosinus auf. Ein negativer Wert zeigt einen stumpfen Winkel an.',
 figura('Angolo opposto al lato c|Angle opposite side c|Ángulo opuesto al lado c|Winkel gegenüber Seite c','0,0 7,0 2,4 0,0','3.5,-0.45,c;0.6,2.1,b;4.8,2.4,a;2.25,3,γ'))


 parte('frequenze','Quote, cumulate e densità|Shares, cumulative counts and densities|Cuotas, frecuencias acumuladas y densidades|Anteile, kumulierte Häufigkeiten und Dichten',['frequenze','frequenze-cumulative','istogrammi'])
 z(1,'La tabella riporta frequenze assolute. Trova la frequenza relativa del valore centrale della prima riga.|The table gives absolute frequencies. Find the relative frequency of the middle value in the first row.|La tabla muestra frecuencias absolutas. Halla la frecuencia relativa del valor central de la primera fila.|Die Tabelle zeigt absolute Häufigkeiten. Berechne die relative Häufigkeit des mittleren Werts der ersten Zeile.',i=>{
  const a=5+i,d=13+2*i,h=9+i
  return [tab([2,4,8],[a,d,h]),f(d,a+d+h),t`N=${a}+${d}+${h}=${a+d+h}`,t`f_r(4)=\frac{${d}}{N}`]
 },'Dividi il conteggio della colonna richiesta per il numero totale di osservazioni.|Divide the count in the required column by the total number of observations.|Divide el recuento de la columna pedida por el número total de observaciones.|Teile die Häufigkeit der gesuchten Spalte durch die Gesamtzahl der Beobachtungen.')
 z(2,t`La seconda riga contiene le frequenze assolute cumulate. Quante osservazioni soddisfano $1<x\le4$?|The second row gives cumulative counts. How many observations satisfy $1<x\le4$?|La segunda fila da frecuencias absolutas acumuladas. ¿Cuántas observaciones cumplen $1<x\le4$?|Die zweite Zeile enthält kumulierte absolute Häufigkeiten. Wie viele Beobachtungen erfüllen $1<x\le4$?`,i=>{
  const a=5+i,d=27+3*i
  return [tab([1,2,4,6],[a,a+6,d,d+11],'F'),String(d-a)]
 })
 z(3,'In un istogramma di densità relativa con due sole classi, le ampiezze sono $a,b$ e l’altezza della prima è $h$. Trova l’altezza della seconda.|In a relative density histogram with just two bins the widths are $a,b$ and the first height is $h$. Find the second height.|En un histograma de densidad relativa con dos clases las amplitudes son $a,b$ y la altura de la primera es $h$. Halla la segunda altura.|In einem Histogramm der relativen Häufigkeitsdichte mit zwei Klassen sind die Breiten $a,b$ und die erste Höhe $h$ gegeben. Bestimme die zweite Höhe.',i=>{
  const a=2+i,d=7+i,h=4*a+1
  return [t`a=${a},\quad b=${d},\quad h=${f(1,h)}`,t`H=${f(h-a,h*d)}`,t`${a}\cdot\frac1{${h}}+${d}H=1`,t`${d}H=\frac{${h-a}}{${h}}`]
 },'L’area totale è uno. Sottrai la prima area e dividi per l’ampiezza della seconda classe.|Total area is one. Subtract the first area and divide by the second bin width.|El área total es uno. Resta la primera área y divide por la amplitud de la segunda clase.|Die Gesamtfläche ist eins. Ziehe die erste Fläche ab und teile durch die zweite Klassenbreite.',
 figura('Due classi contigue|Two adjacent bins|Dos clases contiguas|Zwei benachbarte Klassen','0,0 8,0;0,0 0,3 2,3 2,0;2,3.8 7,3.8 7,0;2,3 2,3.8','1,-0.5,a;4.5,-0.5,b;-0.4,1.5,h;7.4,1.9,H'))

 parte('centro','Media, mediana e moda|Mean, median and mode|Media, mediana y moda|Mittelwert, Median und Modalwert',['media','mediana-moda'])
 z(1,'Ordina i dati e calcola la mediana delle sei misure.|Sort the data and find the median of the six measurements.|Ordena los datos y calcula la mediana de las seis medidas.|Ordne die Daten und bestimme den Median der sechs Messwerte.',i=>{
  const a=5+i,x=[a+7,a,a+3,a-2,a+4,a+10]
  return [x.join(','),t`M=${f(2*a+7,2)}`,x.slice().sort((a,b)=>a-b).join(','),t`M=\frac{${a+3}+${a+4}}2`]
 },'Per un numero pari di dati la mediana è la media dei due valori centrali dopo l’ordinamento.|For an even sample size average the two middle values after sorting.|Para un número par de datos promedia los dos valores centrales tras ordenarlos.|Bei gerader Datenzahl ist der Median der Mittelwert der beiden mittleren sortierten Werte.')
 z(2,'I conteggi sono nella seconda riga. Trova il minimo intero $k$ affinché il valore quattro sia l’unica moda.|The second row gives counts. Find the smallest integer $k$ making four the only mode.|La segunda fila contiene recuentos. Halla el menor entero $k$ para que cuatro sea la única moda.|Die zweite Zeile enthält Häufigkeiten. Bestimme die kleinste ganze Zahl $k$, bei der vier der einzige Modalwert ist.',i=>{
  const a=9+i,d=14+i%3
  return [tab([2,4,7],[a,'k',d]),t`k=${Math.max(a,d)+1}`]
 })
 z(3,'Un gruppo di $a$ osservazioni ha media $m$. Un secondo gruppo ha $b$ osservazioni. La media complessiva è $M$. Trova la media del secondo gruppo.|A group of $a$ observations has mean $m$. A second group has $b$ observations. The overall mean is $M$. Find the second mean.|Un grupo de $a$ observaciones tiene media $m$. Otro grupo contiene $b$ observaciones. La media global es $M$. Halla la media del segundo grupo.|Eine Gruppe mit $a$ Werten hat Mittelwert $m$. Die zweite Gruppe hat $b$ Werte. Der Gesamtmittelwert ist $M$. Bestimme den zweiten Mittelwert.',i=>{
  const a=14+i,d=8+i%4,m=12+i,h=16+i
  return [r(t`a=${a},\quad m=${m}`,t`b=${d},\quad M=${h}`),f(h*(a+d)-m*a,d),t`S=${h}(${a}+${d})=${h*(a+d)}`,t`S_2=S-${a}\cdot ${m}`,t`m_2=\frac{S_2}{${d}}`]
 },'Ricostruisci la somma complessiva e sottrai la somma del primo gruppo. Dividi per la numerosità del secondo.|Recover the overall sum and subtract the first group’s sum. Divide by the second group size.|Recupera la suma total y resta la suma del primer grupo. Divide por el tamaño del segundo.|Berechne die Gesamtsumme und ziehe die erste Gruppensumme ab. Teile durch die Größe der zweiten Gruppe.')

 parte('scarti','Varianza e dispersione|Variance and spread|Varianza y dispersión|Varianz und Streuung',['varianza','trasformazioni-dati'])
 z(1,t`Calcola la varianza descrittiva con divisore $N$.|Find the descriptive variance using divisor $N$.|Calcula la varianza descriptiva con divisor $N$.|Berechne die empirische Varianz mit Divisor $N$.`,i=>{
  const a=13+i,h=3+i
  return [t`${a-h},${a},${a+h}`,t`v=${f(2*h*h,3)}`,t`\bar x=${a}`,t`v=\frac{(-${h})^2+0^2+${h}^2}{3}`]
 },'La simmetria dà subito la media. I due scarti non nulli hanno lo stesso quadrato.|Symmetry gives the mean immediately. The nonzero deviations have equal squares.|La simetría da la media. Los dos desvíos no nulos tienen el mismo cuadrado.|Die Symmetrie liefert den Mittelwert. Die beiden von null verschiedenen Abweichungen haben gleiche Quadrate.')
 z(2,t`Con $Y=aX+7$ e $a<0$ ricava $a$ dalle deviazioni standard.|Given $Y=aX+7$ and $a<0$ find $a$ from the standard deviations.|Con $Y=aX+7$ y $a<0$ halla $a$ a partir de las desviaciones típicas.|Bestimme für $Y=aX+7$ mit $a<0$ den Faktor $a$ aus den Standardabweichungen.`,i=>{
  const a=i+2,h=7+3*i
  return [t`\sigma_X=${a},\quad \sigma_Y=${h}`,t`a=${f(-h,a)}`]
 })
 z(3,t`Siano $S=\sum x_i$ e $Q=\sum x_i^2$. Dai due totali e dalla numerosità $N$ ricava la varianza con divisore $N$.|Let $S=\sum x_i$ and $Q=\sum x_i^2$. Use the two totals and the sample size $N$ to find the variance with divisor $N$.|Sean $S=\sum x_i$ y $Q=\sum x_i^2$. Usa ambos totales y el tamaño $N$ para hallar la varianza con divisor $N$.|Es seien $S=\sum x_i$ und $Q=\sum x_i^2$. Bestimme aus den Summen und der Anzahl $N$ die Varianz mit Divisor $N$.`,i=>{
  const a=5+i,h=2+i%4,n=12+2*i
  return [t`S=${n*a},\quad Q=${n*(a*a+h*h)},\quad N=${n}`,t`v=${h*h}`,t`\bar x=\frac{${n*a}}{${n}}=${a}`,t`v=\frac{${n*(a*a+h*h)}}{${n}}-${a}^2`]
 },'Sottrai il quadrato della media dalla media dei quadrati. Usa lo stesso divisore per entrambe le medie.|Subtract the squared mean from the mean of squares. Use the same divisor for both averages.|Resta el cuadrado de la media de la media de los cuadrados. Usa el mismo divisor para ambas medias.|Ziehe das Quadrat des Mittelwerts vom Mittelwert der Quadrate ab. Verwende für beide Mittelwerte denselben Divisor.')

 parte('scelte','Combinazioni e assegnazioni|Combinations and assignments|Combinaciones y asignaciones|Kombinationen und Zuordnungen',['principi-conteggio','permutazioni-combinazioni'])
 z(1,'Si colorano quattro caselle distinte con $c$ colori disponibili. Sono ammesse ripetizioni. Quante configurazioni esistono?|Four distinct cells are filled using $c$ available colours. Repetition is allowed. How many patterns exist?|Se colorean cuatro casillas distintas con $c$ colores disponibles. Se permite repetir. ¿Cuántas configuraciones hay?|Vier verschiedene Felder werden mit $c$ verfügbaren Farben gefüllt. Wiederholungen sind erlaubt. Wie viele Muster gibt es?',i=>{
  const n=3+i
  return [t`c=${n}`,String(n**4),t`N=${n}\cdot ${n}\cdot ${n}\cdot ${n}`,t`N=${n}^4`]
 },'Ogni casella ha tutte le scelte disponibili indipendentemente dalle precedenti.|Every cell can use all colours independently of earlier choices.|Cada casilla admite todos los colores con independencia de las anteriores.|Für jedes Feld stehen unabhängig von den vorherigen Entscheidungen alle Farben zur Wahl.')
 z(2,'Da $n$ concorrenti distinti scegli un primo, un secondo e un terzo classificato senza pari merito. Quanti podi sono possibili?|From $n$ distinct competitors choose first, second and third place without ties. How many podiums are possible?|Entre $n$ participantes distintos se eligen primero, segundo y tercero sin empates. ¿Cuántos podios hay?|Unter $n$ verschiedenen Teilnehmern werden die ersten drei Plätze ohne Gleichstand vergeben. Wie viele Rangfolgen gibt es?',i=>{
  const n=7+i
  return [t`n=${n}`,String(n*(n-1)*(n-2))]
 })
 z(3,'Una commissione di tre persone è scelta fra $a$ studenti e $b$ docenti, tutti distinti. Quante commissioni includono entrambe le categorie senza ruoli interni?|A committee of three is chosen from $a$ students and $b$ teachers, all distinct. How many committees include both groups with no assigned roles?|Se elige una comisión de tres entre $a$ estudiantes y $b$ docentes, todos distintos. ¿Cuántas comisiones incluyen ambos grupos sin cargos internos?|Aus $a$ Studierenden und $b$ Lehrenden wird ein Dreiergremium ohne Ämter gewählt. Wie viele Gremien enthalten beide Gruppen?',i=>{
  const a=6+i,d=4+i%4
  return [t`a=${a},\quad b=${d}`,String(a*d*(a+d-2)/2),t`N=\binom{${a}}2\cdot ${d}+${a}\cdot\binom{${d}}2`,t`N=${a*(a-1)/2}\cdot ${d}+${a}\cdot ${d*(d-1)/2}`]
 },'Distingui i casi con due studenti e con due docenti. I casi non si sovrappongono, perciò somma i conteggi.|Separate committees with two students from those with two teachers. The cases are disjoint, so add the counts.|Separa las comisiones con dos estudiantes de las que tienen dos docentes. Los casos son disjuntos, así que suma los recuentos.|Unterscheide Gremien mit zwei Studierenden von denen mit zwei Lehrenden. Die Fälle schließen sich aus, also addiere die Anzahlen.')
}
