import {laboratorio} from '../../laboratorio.mjs'
import {geometria} from '../../figure-scuola.mjs'
const t=String.raw
export default b=>{
 const {parte,serie:z,frazione:f,righe:r,segno:sg}=laboratorio(b)
 const {figura}=geometria(b)
 parte('lettura','Tabelle e funzioni a tratti|Tables and piecewise functions|Tablas y funciones a trozos|Tabellen und abschnittsweise definierte Funktionen',['funzione','immagine','funzioni-a-tratti'])
 z(1,'Dalla tabella calcola $f(2)-f(-1)$.|Use the table to find $f(2)-f(-1)$.|Calcula $f(2)-f(-1)$ a partir de la tabla.|Berechne aus der Tabelle $f(2)-f(-1)$.',i=>{
  const a=3+i,d=8-i
  return [t`\begin{array}{c|ccc}x&-1&0&2\\\hline f(x)&-${a}&${d}&${a+2}\end{array}`,String(2*a+2),t`f(2)=${a+2},\qquad f(-1)=-${a}`,t`${a+2}-(-${a})`]
 },'Leggi le due ordinate sotto le ascisse richieste. Sottrarre un numero negativo equivale a sommare il suo opposto.|Read the two outputs under the indicated inputs. Subtracting a negative number adds its opposite.|Lee las dos ordenadas bajo las abscisas indicadas. Restar un número negativo equivale a sumar su opuesto.|Lies beide Funktionswerte unter den gegebenen Argumenten ab. Beim Subtrahieren einer negativen Zahl addierst du ihre Gegenzahl.')
 z(2,'Indica l’immagine di $f$ sul dominio finito assegnato.|Give the range of $f$ on the given finite domain.|Indica la imagen de $f$ en el dominio finito dado.|Bestimme den Wertebereich von $f$ auf der angegebenen endlichen Menge.',i=>{
  const a=3+i,d=a+2
  return [t`f(x)=x^2-2,\quad D=\{-${d},-${a},0,${a}\}`,t`\{-2,${a*a-2},${d*d-2}\}`]
 })
 z(3,'Trova gli ingressi che danno il valore $y$ indicato.|Find all inputs yielding the specified value $y$.|Halla las entradas que dan el valor $y$ indicado.|Finde alle Argumente zum angegebenen Funktionswert $y$.',i=>{
  const a=4+i,y=3+i%3
  return [t`f(x)=\begin{cases}x+${a}&x<0\\${2*a}-2x&x\ge0\end{cases},\quad y=${y}`,t`\left\{${y-a},${f(2*a-y,2)}\right\}`,t`x=${y}-${a}=${y-a}<0`,t`2x=${2*a}-${y}\Rightarrow x=${f(2*a-y,2)}\ge0`]
 },'Risolvi separatamente sui due tratti. Accetta ogni ingresso soltanto se ricade nel tratto da cui lo hai ricavato.|Solve separately on the two branches. Keep each input only if it belongs to the branch used to find it.|Resuelve por separado en los dos tramos. Acepta cada entrada solo si pertenece al tramo del que procede.|Löse auf beiden Zweigen getrennt. Behalte einen Wert nur, wenn er zum verwendeten Zweig gehört.')

 parte('dominio','Vincoli simultanei|Simultaneous restrictions|Restricciones simultáneas|Gleichzeitige Bedingungen',['dominio'])
 z(1,'Determina il dominio naturale reale.|Determine the natural real domain.|Determina el dominio real natural.|Bestimme den maximalen reellen Definitionsbereich.',i=>{
  const a=4+i,d=3+i%4
  return [t`f(x)=\sqrt{x+${a}}+\sqrt{${d}-x}`,t`[-${a},${d}]`,t`x+${a}\ge0,\quad ${d}-x\ge0`,t`x\ge-${a},\quad x\le ${d}`]
 },'Entrambi i radicandi devono essere non negativi. Gli estremi sono ammessi perché le radici possono annullarsi.|Both radicands must be nonnegative. The endpoints are included because the roots may vanish.|Ambos radicandos deben ser no negativos. Se admiten los extremos porque las raíces pueden anularse.|Beide Radikanden müssen nichtnegativ sein. Die Randwerte sind zulässig, weil die Wurzeln null sein dürfen.')
 z(2,'Trova il dominio della funzione logaritmica.|Find the domain of the logarithmic function.|Halla el dominio de la función logarítmica.|Bestimme den Definitionsbereich der Logarithmusfunktion.',i=>{
  const a=2+i,d=4+i%4
  return [t`f(x)=\log_3\left(\frac{x-${a}}{x+${d}}\right)`,t`(-\infty,-${d})\cup(${a},+\infty)`]
 })
 z(3,'Trova gli intervalli di definizione della funzione.|Find the intervals on which the function is defined.|Halla los intervalos de definición de la función.|Bestimme die Intervalle, auf denen die Funktion definiert ist.',i=>{
  const a=3+i,d=a+3
  return [t`f(x)=\frac{\sqrt{${d}-x}}{\log_2(x+${a})}`,t`(-${a},${1-a})\cup(${1-a},${d}]`,t`x\le ${d},\quad x>-${a}`,t`\log_2(x+${a})\ne0\iff x+${a}\ne1`]
 },'Interseca la condizione della radice con la positività dell’argomento del logaritmo. Escludi anche il valore per cui il denominatore si annulla.|Intersect the square root condition with positivity of the logarithm’s argument. Also exclude the input that makes the denominator zero.|Interseca la condición de la raíz con la positividad del argumento del logaritmo. Excluye también el valor que anula el denominador.|Schneide die Bedingung für die Wurzel mit der Bedingung eines positiven Logarithmusarguments. Schließe auch die Nullstelle des Nenners aus.')

 parte('incroci','Zeri, segno e intersezioni|Zeros, signs and intersections|Ceros, signo e intersecciones|Nullstellen, Vorzeichen und Schnittpunkte',['zeri-segno','intersezioni'])
 z(1,'Indica gli zeri e dove la funzione è negativa.|Find the zeros and where the function is negative.|Indica los ceros y dónde es negativa la función.|Bestimme die Nullstellen und die Bereiche mit negativen Funktionswerten.',i=>{
  const a=2+i,d=4+i%4
  return [t`f(x)=(x+${a})(${d}-x)`,r(t`Z=\{-${a},${d}\}`,t`x\in(-\infty,-${a})\cup(${d},+\infty)`),t`x+${a}=0\ \lor\ ${d}-x=0`,t`f(0)=${a*d}>0`]
 },'La parabola è rivolta verso il basso. Il punto di ascissa zero è tra gli zeri. Fuori da essi i due fattori hanno segni opposti.|The parabola opens downwards. Zero lies between the roots. Outside this interval the two factors have opposite signs.|La parábola abre hacia abajo. La abscisa cero está entre las raíces. Fuera de ese intervalo los dos factores tienen signos opuestos.|Die Parabel ist nach unten geöffnet. Die Null liegt zwischen den Nullstellen. Außerhalb dieses Intervalls haben die Faktoren verschiedene Vorzeichen.')
 z(2,'Trova il punto comune dei due grafici.|Find the point common to both graphs.|Halla el punto común de las dos gráficas.|Bestimme den gemeinsamen Punkt beider Graphen.',i=>{
  const a=3+i,d=2+i%4
  return [t`y=${d}x-3,\qquad y=${(d+1)*a-3}-x`,t`(${a},${a*d-3})`]
 })
 z(3,'Trova la distanza orizzontale fra i punti di intersezione dei grafici.|Find the horizontal distance between the intersection points of the graphs.|Halla la distancia horizontal entre las intersecciones de las gráficas.|Bestimme den waagerechten Abstand zwischen den Schnittpunkten der Graphen.',i=>{
  const a=2+i,d=a+3+i%4
  return [t`y=x^2+${a*d},\quad y=${a+d}x`,t`\Delta x=${d-a}`,t`x^2-${a+d}x+${a*d}=0`,t`(x-${a})(x-${d})=0`,t`\Delta x=${d}-${a}`]
 },'Nei punti comuni le ordinate coincidono. Risolvi l’equazione ottenuta e sottrai l’ascissa minore da quella maggiore.|The vertical coordinates agree at intersections. Solve the resulting equation and subtract the smaller horizontal coordinate from the larger.|En las intersecciones coinciden las ordenadas. Resuelve la ecuación obtenida y resta la abscisa menor de la mayor.|An den Schnittpunkten stimmen die Ordinaten überein. Löse die Gleichung und ziehe die kleinere Abszisse von der größeren ab.')

 parte('modelli','Famiglie di funzioni|Families of functions|Familias de funciones|Funktionsfamilien',['funzioni-elementari','radici-reciproci'])
 z(1,t`Una funzione di proporzionalità inversa soddisfa il dato. Calcola $f(u)$.|An inverse proportion satisfies the given condition. Find $f(u)$.|Una función de proporcionalidad inversa cumple la condición. Calcula $f(u)$.|Eine antiproportionale Funktion erfüllt die Angabe. Berechne $f(u)$.`,i=>{
  const a=3+i,d=7+i%4,u=a+4
  return [t`f(${a})=${d},\quad u=${u}`,t`f(${u})=${f(a*d,u)}`,t`xf(x)=${a}\cdot ${d}=${a*d}`,t`${u}f(${u})=${a*d}`]
 },'Nella proporzionalità inversa è costante il prodotto fra ingresso e uscita.|In an inverse proportion the product of input and output is constant.|En una relación inversamente proporcional el producto de entrada y salida es constante.|Bei Antiproportionalität ist das Produkt aus Eingabe und Ausgabe konstant.')
 z(2,'Il grafico della funzione passa per $P$. Ricava il parametro $a$.|The function’s graph passes through $P$. Find the parameter $a$.|La gráfica de la función pasa por $P$. Halla el parámetro $a$.|Der Graph verläuft durch $P$. Bestimme den Parameter $a$.',i=>{
  const a=2+i,d=3+i%4
  return [t`y=a\sqrt{x-2}+3,\quad P=(${d*d+2},${a*d+3})`,t`a=${a}`]
 })
 z(3,'Una funzione affine coincide con i due valori dati. Calcola lo zero.|An affine function takes the two given values. Find its zero.|Una función afín toma los dos valores dados. Calcula su cero.|Eine affine Funktion nimmt die beiden gegebenen Werte an. Berechne ihre Nullstelle.',i=>{
  const a=2+i,d=3+i%3,k=7+i
  return [t`f(${a})=${k},\quad f(${a+3})=${k+3*d}`,t`x=${f(a*d-k,d)}`,t`m=\frac{${k+3*d}-${k}}{3}=${d}`,t`0=${k}+${d}(x-${a})`]
 },'La variazione di ordinata per unità di ascissa è costante. Dalla pendenza e dal primo punto ricava l’equazione e imponi ordinata nulla.|The change in output per unit change in input is constant. Use the slope and first point to write the equation and set the output to zero.|La variación de ordenada por unidad de abscisa es constante. Usa la pendiente y el primer punto para escribir la ecuación e iguala la ordenada a cero.|Die Änderung des Funktionswerts pro Einheit ist konstant. Bestimme aus Steigung und erstem Punkt die Gleichung und setze den Funktionswert gleich null.')

 parte('simmetria','Simmetrie e scala|Symmetries and scaling|Simetrías y escala|Symmetrien und Skalierung',['trasformazioni','parita'])
 z(1,'La funzione è dispari. Trova il valore richiesto.|The function is odd. Find the requested value.|La función es impar. Halla el valor solicitado.|Die Funktion ist ungerade. Bestimme den gesuchten Wert.',i=>{
  const a=2+i,d=5+3*i
  return [t`f(-${a})=-${d},\qquad f(${a})=?`,String(d),t`f(-x)=-f(x)`,t`f(${a})=-(-${d})`]
 },'La simmetria rispetto all’origine cambia segno a entrambe le coordinate.|Symmetry about the origin reverses both coordinate signs.|La simetría respecto al origen cambia el signo de las dos coordenadas.|Die Punktsymmetrie zum Ursprung kehrt beide Koordinatenvorzeichen um.')
 z(2,'Per quale $k$ il polinomio definisce una funzione pari?|For which $k$ is the polynomial an even function?|¿Para qué valor de $k$ define el polinomio una función par?|Für welches $k$ ist die Polynomfunktion gerade?',i=>{
  const a=3+i,d=2+i%3
  return [t`f(x)=x^4+(${d}k-${a})x^3+7x^2+2`,t`k=${f(a,d)}`]
 })
 z(3,'La funzione $f$ ha un unico minimo nel punto $P$. Trova il punto di massimo di $g$.|The function $f$ has a unique minimum at $P$. Find the maximum point of $g$.|La función $f$ tiene un mínimo único en $P$. Halla el punto máximo de $g$.|Die Funktion $f$ hat in $P$ ihr einziges Minimum. Bestimme den Hochpunkt von $g$.',i=>{
  const a=3+i,d=2+i%4
  return [t`P=(${a},-${d}),\qquad g(x)=5-3f(2x+1)`,t`\left(${f(a-1,2)},${5+3*d}\right)`,t`2x+1=${a}\Rightarrow x=${f(a-1,2)}`,t`g(x)=5-3(-${d})`]
 },'Il fattore negativo davanti alla funzione trasforma il minimo in un massimo. L’argomento interno deve coincidere con l’ascissa del minimo.|The negative factor in front of the function turns the minimum into a maximum. The inner argument must equal the original minimiser.|El factor negativo delante de la función convierte el mínimo en máximo. El argumento interior debe coincidir con la abscisa del mínimo.|Der negative Vorfaktor macht aus dem Minimum ein Maximum. Das innere Argument muss der Abszisse des Minimums entsprechen.')

 parte('estremi','Monotonia e valori estremi|Monotonicity and extrema|Monotonía y extremos|Monotonie und Extremwerte',['monotonia','estremi','estremi-relativi'])
 z(1,'Trova gli intervalli massimali di crescita e decrescita, in quest’ordine.|Give the maximal intervals of increase and decrease in that order.|Indica los intervalos máximos de crecimiento y decrecimiento, en ese orden.|Gib zuerst das maximale Intervall des Anstiegs und dann das des Abfalls an.',i=>{
  const a=3+i,d=5+i%4
  return [t`f(x)=${d}-2(x+${a})^2`,t`(-\infty,-${a}],\quad [-${a},+\infty)`,t`(x+${a})^2\ge0`,t`f(-${a})=${d}=\max f`]
 },'La parabola è concava verso il basso. Avvicinandosi al vertice da sinistra la funzione cresce, poi decresce.|The parabola opens downwards. The function increases towards the vertex from the left and decreases afterwards.|La parábola abre hacia abajo. La función crece hasta el vértice desde la izquierda y luego decrece.|Die Parabel ist nach unten geöffnet. Die Funktion steigt von links bis zum Scheitel und fällt anschließend.')
 z(2,'Indica minimo e massimo assoluti sull’intervallo chiuso.|Give the absolute minimum and maximum on the closed interval.|Indica el mínimo y el máximo absolutos en el intervalo cerrado.|Bestimme das absolute Minimum und Maximum auf dem abgeschlossenen Intervall.',i=>{
  const a=4+i,d=2+i%4
  return [t`f(x)=|x+${d}|-${a},\qquad -${d+2}\le x\le ${a}`,t`\min f=-${a},\qquad \max f=${d}`]
 })
 z(3,'Il grafico unisce in ordine i punti $A,B,C,D$ con segmenti. Trova il massimo relativo interno e il massimo assoluto, indicando ascisse e valori.|The graph joins $A,B,C,D$ in order with straight segments. Give the interior local maximum and the absolute maximum, including inputs and values.|La gráfica une en orden los puntos $A,B,C,D$ con segmentos. Halla el máximo relativo interior y el máximo absoluto con abscisas y valores.|Der Graph verbindet die Punkte $A,B,C,D$ in dieser Reihenfolge geradlinig. Bestimme das innere lokale und das absolute Maximum mit Stellen und Werten.',i=>{
  const a=4+i,d=a+2+i%3
  return [r(t`A=(0,1),\quad B=(2,${a})`,t`C=(5,-2),\quad D=(8,${d})`),t`B=(2,${a}),\quad D=(8,${d})`,t`1<${a}>-2`,t`\max\{1,${a},-2,${d}\}=${d}`]
 },'La pendenza passa da positiva a negativa nel secondo punto. Per il massimo assoluto confronta tutte le ordinate, incluse quelle degli estremi.|The slope changes from positive to negative at the second point. For the absolute maximum compare all vertical coordinates, including the endpoints.|La pendiente pasa de positiva a negativa en el segundo punto. Para el máximo absoluto compara todas las ordenadas, incluidas las de los extremos.|Am zweiten Punkt wechselt die Steigung von positiv zu negativ. Vergleiche für das absolute Maximum alle Ordinaten einschließlich der Randpunkte.',
 figura('Grafico lineare a tratti|Piecewise linear graph|Gráfica lineal a trozos|Stückweise linearer Graph','0,1 2,3 5,-1 8,4','-0.45,1.3,A;2,3.55,B;5,-1.55,C;8.45,4.2,D',{punti:'0,1;2,3;5,-1;8,4'}))

 parte('crescita','Crescita e decadimento|Growth and decay|Crecimiento y decaimiento|Wachstum und Zerfall',['esponenziale','equazioni-esponenziali'])
 z(1,'Una quantità iniziale $Q$ triplica ogni due ore. Trova il valore dopo $t$ ore.|An initial quantity $Q$ triples every two hours. Find its value after $t$ hours.|Una cantidad inicial $Q$ se triplica cada dos horas. Halla su valor tras $t$ horas.|Eine Anfangsmenge $Q$ verdreifacht sich alle zwei Stunden. Bestimme den Wert nach $t$ Stunden.',i=>{
  const a=3+i,d=2+i%4
  return [t`Q=${a},\quad t=${2*d}`,t`Q_t=${a*3**d}`,t`n=\frac{${2*d}}2=${d}`,t`Q_t=${a}\cdot3^{${d}}`]
 },'Dividi il tempo per la durata di un ciclo. Quel numero di cicli diventa l’esponente del fattore di crescita.|Divide elapsed time by cycle duration. The cycle count becomes the exponent of the growth factor.|Divide el tiempo por la duración del ciclo. El número de ciclos es el exponente del factor de crecimiento.|Teile die Zeit durch die Dauer eines Zyklus. Die Anzahl der Zyklen ist der Exponent des Wachstumsfaktors.')
 z(2,'Determina l’istante reale in cui le quantità coincidono.|Find the real time when the two quantities agree.|Determina el instante real en que coinciden las dos cantidades.|Bestimme den reellen Zeitpunkt, an dem beide Größen gleich sind.',i=>{
  const a=2+i
  return [t`A(t)=2^{2t},\quad B(t)=${2**a}\cdot 2^{-t}`,t`t=${f(a,3)}`]
 })
 z(3,'Trova il primo intero non negativo $n$ per cui la quantità scende strettamente sotto la soglia $S$.|Find the first nonnegative integer $n$ for which the quantity falls strictly below threshold $S$.|Halla el primer entero no negativo $n$ para el que la cantidad cae estrictamente por debajo del umbral $S$.|Bestimme die kleinste nichtnegative ganze Zahl $n$, bei der die Menge die Schwelle $S$ strikt unterschreitet.',i=>{
  const a=2+i,d=3+i
  return [t`Q_n=${d*2**a}\left(\frac12\right)^n,\qquad S=${d}`,t`n=${a+1}`,t`Q_n<${d}\iff 2^n>${2**a}`,t`2^n>2^{${a}}\iff n>${a}`]
 },'L’uguaglianza raggiunge appena la soglia. Con la disuguaglianza stretta occorre il passo successivo.|Equality only reaches the threshold. A strict inequality requires one further step.|La igualdad solo alcanza el umbral. La desigualdad estricta requiere un paso más.|Gleichheit erreicht gerade die Schwelle. Für die strikte Ungleichung ist ein weiterer Schritt nötig.')

 parte('logaritmi','Basi ed equazioni logaritmiche|Bases and logarithmic equations|Bases y ecuaciones logarítmicas|Basen und logarithmische Gleichungen',['logaritmo','proprieta-logaritmi','equazioni-logaritmiche'])
 z(1,'Valuta il logaritmo in forma esatta.|Evaluate the logarithm exactly.|Calcula el valor exacto del logaritmo.|Berechne den Logarithmus exakt.',i=>{
  const a=2+i,d=2+i%3
  return [t`\log_{${a*a}}\left(\frac1{${a**d}}\right)`,f(-d,2),t`(${a}^2)^x=${a}^{-${d}}`,t`2x=-${d}`]
 },'Per definizione il logaritmo è un esponente. Scrivi base e argomento come potenze dello stesso intero.|A logarithm is an exponent by definition. Express the base and argument as powers of the same integer.|El logaritmo es un exponente por definición. Escribe base y argumento como potencias del mismo entero.|Ein Logarithmus ist definitionsgemäß ein Exponent. Schreibe Basis und Argument als Potenzen derselben ganzen Zahl.')
 z(2,'Riduci la differenza e calcola il risultato.|Combine the logarithms and evaluate.|Reduce la diferencia y calcula el resultado.|Fasse die Differenz zusammen und berechne den Wert.',i=>{
  const a=2+i,d=3+i%3
  return [t`\log_3 ${a*3**d}-\log_3 ${a}`,String(d)]
 })
 z(3,'Risolvi l’equazione nel dominio dei due logaritmi.|Solve the equation on the common domain of the two logarithms.|Resuelve la ecuación en el dominio común de los logaritmos.|Löse die Gleichung im gemeinsamen Definitionsbereich beider Logarithmen.',i=>{
  const a=3+i,d=2+i%3
  return [t`\log_{${d}}(x+${a})-\log_{${d}}(x-1)=1`,t`x=${f(a+d,d-1)}`,t`x>1,\quad \frac{x+${a}}{x-1}=${d}`,t`(${d}-1)x=${a}+${d}`]
 },'La differenza diventa il logaritmo di un rapporto solo nel dominio comune. La soluzione trovata è maggiore di uno e verifica entrambi i vincoli.|The difference becomes the logarithm of a quotient only on the common domain. The solution exceeds one and meets both restrictions.|La diferencia equivale al logaritmo del cociente solo en el dominio común. La solución supera uno y cumple ambas condiciones.|Die Differenz ergibt nur im gemeinsamen Definitionsbereich den Logarithmus eines Quotienten. Die Lösung ist größer als eins und erfüllt beide Bedingungen.')

 parte('inversione','Composizione e funzione inversa|Composition and inverse functions|Composición y función inversa|Verkettung und Umkehrfunktion',['composizione','inversa'])
 z(1,t`Calcola la differenza $(f\circ g)(1)-(g\circ f)(1)$.|Evaluate $(f\circ g)(1)-(g\circ f)(1)$.|Calcula la diferencia $(f\circ g)(1)-(g\circ f)(1)$.|Berechne die Differenz $(f\circ g)(1)-(g\circ f)(1)$.`,i=>{
  const a=2+i
  return [t`f(x)=x+${a},\qquad g(x)=x^2`,String(1+a-(1+a)**2),t`f(g(1))=f(1)=${a+1}`,t`g(f(1))=(${a+1})^2=${(a+1)**2}`]
 },'In ciascuna composizione valuta per prima la funzione interna. Mantieni l’ordine assegnato nella sottrazione.|Evaluate the inner function first in each composition. Keep the stated order in the subtraction.|En cada composición evalúa primero la función interior. Respeta el orden indicado en la resta.|Werte bei jeder Verkettung zuerst die innere Funktion aus. Behalte beim Subtrahieren die angegebene Reihenfolge bei.')
 z(2,t`Determina il dominio di $f\circ g$.|Find the domain of $f\circ g$.|Halla el dominio de $f\circ g$.|Bestimme den Definitionsbereich von $f\circ g$.`,i=>{
  const a=3+i,d=2+i%3
  return [t`f(t)=\sqrt{${a}-t},\qquad g(x)=${d}x^2`,t`\left[-\sqrt{${f(a,d)}},\sqrt{${f(a,d)}}\right]`]
 })
 z(3,'Ricava la funzione inversa e il suo dominio.|Find the inverse function and its domain.|Halla la función inversa y su dominio.|Bestimme die Umkehrfunktion und ihren Definitionsbereich.',i=>{
  const a=2+i,d=4+i%4
  return [t`f(x)=\frac{${a}x+1}{x-${d}}`,t`f^{-1}(y)=\frac{${d}y+1}{y-${a}},\quad y\ne ${a}`,t`x\ne ${d},\quad xy-${d}y=${a}x+1`,t`(y-${a})x=${d}y+1`]
 },'Raccogli i termini in $x$. Se il coefficiente si annulla, il secondo membro è positivo e non esiste soluzione. Negli altri casi si ottiene un unico ingresso ammesso.|Collect terms in $x$. If the coefficient vanishes, the right side is positive and no solution exists. Otherwise there is a unique admissible input.|Agrupa los términos en $x$. Si el coeficiente se anula, el segundo miembro es positivo y no hay solución. En los demás casos hay una única entrada admisible.|Fasse die Terme mit $x$ zusammen. Verschwindet der Koeffizient, ist die rechte Seite positiv und es gibt keine Lösung. Andernfalls gibt es genau ein zulässiges Argument.')
}
