import {laboratorio} from '../../laboratorio.mjs'
import {geometria} from '../../figure-scuola.mjs'
const t=String.raw
export default b=>{
 const {parte,serie:z,frazione:f,righe:r,dec,segno:sg}=laboratorio(b)
 const {figura}=geometria(b)
 parte('input','Valori e controimmagini|Values and preimages|Valores y preimágenes|Werte und Urbilder',['funzione','immagine','funzioni-a-tratti'])
 z(1,'Quanto vale $f$ nel punto $u$?|What is $f$ at $u$?|¿Cuánto vale $f$ en $u$?|Welchen Wert hat $f$ an der Stelle $u$?',i=>{
  const a=2+i,d=3+i%3
  return [t`f(x)=x^2-${d}x,\quad u=-${a}`,String(a*(a+d)),t`f(-${a})=(-${a})^2-${d}(-${a})`,t`${a*a}+${a*d}`]
 },'Racchiudi il valore negativo tra parentesi prima di elevarlo al quadrato.|Put the negative input in brackets before squaring it.|Pon el valor negativo entre paréntesis antes de elevarlo al cuadrado.|Setze den negativen Wert vor dem Quadrieren in Klammern.')
 z(2,'Per quali $x$ della tabella si ha $f(x)=x$?|Which $x$ in the table satisfy $f(x)=x$?|¿Qué $x$ de la tabla cumplen $f(x)=x$?|Für welche $x$ der Tabelle gilt $f(x)=x$?',i=>{
  const a=2+i,k=i%3
  const x=[-a,0,a,a+3],y=x.map((v,j)=>j===k||j===3?v:v+1)
  return [t`\begin{array}{c|rrrr}x&${x.join('&')}\\f(x)&${y.join('&')}\end{array}`,t`\{${x[k]},${x[3]}\}`]
 })
 z(3,'Trova l’immagine di tutto il dominio indicato.|Find the range on the full domain shown.|Halla la imagen de todo el dominio indicado.|Bestimme die Wertemenge auf dem angegebenen Definitionsbereich.',i=>{
  const a=2+i,d=a+3
  return [t`f(x)=\begin{cases}x+${a}&-2\le x<0\\${d}-x&0\le x\le2\end{cases}`,t`[${a-2},${a})\cup[${d-2},${d}]`,t`-2\le x<0\Rightarrow ${a-2}\le x+${a}<${a}`,t`0\le x\le2\Rightarrow ${d-2}\le ${d}-x\le ${d}`]
 },'Il primo ramo crescente non raggiunge l’estremo superiore. Il secondo ramo decrescente comprende entrambi gli estremi.|The first increasing branch misses its upper bound. The decreasing branch includes both endpoints.|La primera rama creciente excluye el extremo superior. La decreciente incluye ambos extremos.|Der steigende Ast erreicht den oberen Rand nicht. Der fallende Ast enthält beide Randwerte.')

 parte('dominio','Ingressi ammessi|Allowed inputs|Valores admisibles|Zulässige Eingaben',['dominio','radici-reciproci'])
 z(1,'Trova il dominio reale.|Find the real domain.|Halla el dominio real.|Bestimme den reellen Definitionsbereich.',i=>{
  const a=3+i
  return [t`f(x)=\frac{1}{\sqrt{${a*a}-x^2}}`,t`(-${a},${a})`,t`${a*a}-x^2>0`,t`|x|<${a}`]
 },'La radice è al denominatore e deve essere strettamente positiva.|The square root is in the denominator and must be strictly positive.|La raíz está en el denominador y debe ser estrictamente positiva.|Die Wurzel im Nenner muss strikt positiv sein.')
 z(2,'Quanti interi appartengono al dominio?|How many integers belong to the domain?|¿Cuántos enteros pertenecen al dominio?|Wie viele ganze Zahlen enthält der Definitionsbereich?',i=>{
  const a=2+i,d=3+i%4
  return [t`f(x)=\sqrt{x+${a}}+\ln(${d}-x)`,String(a+d)]
 })
 z(3,'Quali reali ammette la formula?|Which real inputs are allowed?|¿Qué valores reales admite la fórmula?|Welche reellen Eingaben sind zulässig?',i=>{
  const a=2+i,d=a+3
  return [t`f(x)=\frac{\sqrt{x-${a}}}{\log_2(${d}-x)}`,t`[${a},${d-1})\cup(${d-1},${d})`,t`x\ge ${a},\quad ${d}-x>0`,t`\log_2(${d}-x)\ne0\iff ${d}-x\ne1`]
 },'Interseca le condizioni di esistenza. Togli anche il punto in cui il logaritmo vale zero.|Intersect the domain conditions. Also remove the point where the logarithm vanishes.|Interseca las condiciones de existencia. Elimina también el punto donde el logaritmo se anula.|Schneide die Definitionsbereiche und entferne zusätzlich die Nullstelle des Logarithmus.')

 parte('intersezioni','Incroci e confronto di grafici|Intersections and graph comparisons|Intersecciones y comparación de gráficas|Schnittpunkte und Graphenvergleich',['zeri-segno','intersezioni','funzioni-elementari','radici-reciproci'])
 z(1,'Trova l’intervallo di positività.|Find the interval of positivity.|Halla el intervalo de positividad.|Bestimme das Intervall positiver Werte.',i=>{
  const a=3+i,d=2+i%4
  return [t`f(x)=${a}-|x+${d}|`,t`(-${a+d},${a-d})`,t`|x+${d}|<${a}`,t`-${a}<x+${d}<${a}`]
 },'La distanza dal vertice lungo l’asse orizzontale deve essere inferiore all’altezza del vertice.|The horizontal distance from the vertex must be less than the vertex height.|La distancia horizontal al vértice debe ser menor que su altura.|Der waagerechte Abstand vom Scheitelpunkt muss kleiner als dessen Höhe sein.')
 z(2,'Dove il grafico di $f$ sta sopra quello di $g$?|Where is the graph of $f$ above that of $g$?|¿Dónde está la gráfica de $f$ por encima de la de $g$?|Wo liegt der Graph von $f$ über dem von $g$?',i=>{
  const a=2+i,d=a+3
  return [t`f(x)=${a+d}x,\quad g(x)=x^2+${a*d}`,t`(${a},${d})`]
 })
 z(3,'Trova i due punti comuni ai grafici.|Find both intersections of the graphs.|Halla los dos puntos comunes de las gráficas.|Bestimme beide Schnittpunkte der Graphen.',i=>{
  const a=2+i,d=3+i%3
  return [t`f(x)=\frac{${a*a*d}}{x},\quad g(x)=${d}x`,t`(-${a},-${a*d}),\quad (${a},${a*d})`,t`x\ne0,\quad ${d}x^2=${a*a*d}`,t`x=\pm ${a},\quad y=${d}x`]
 },'Uguaglia le ordinate. Il reciproco e la retta hanno simmetria centrale, quindi i due punti sono opposti.|Equate the outputs. Both graphs have origin symmetry, so the intersections are opposite points.|Iguala las ordenadas. Las gráficas son simétricas respecto al origen y los puntos son opuestos.|Setze die Funktionswerte gleich. Beide Graphen sind punktsymmetrisch zum Ursprung. Die Punkte liegen einander gegenüber.',
 figura('Retta e iperbole|Line and hyperbola|Recta e hipérbola|Gerade und Hyperbel','-3,-3 3,3;0.5,4 0.6,3.333 0.8,2.5 1,2 1.2,1.667 1.414,1.414 1.6,1.25 2,1 2.5,0.8 3,0.667 4,0.5;-0.5,-4 -0.6,-3.333 -0.8,-2.5 -1,-2 -1.2,-1.667 -1.414,-1.414 -1.6,-1.25 -2,-1 -2.5,-0.8 -3,-0.667 -4,-0.5','3.5,3,g;4,1.2,f;4.3,-0.5,x;-0.5,4.2,y',{frecce:'-4,0,4.4,0;0,-4,0,4.4',punti:'1.414,1.414;-1.414,-1.414'}))

 parte('traslazioni','Simmetrie e punti trasformati|Symmetry and transformed points|Simetrías y puntos transformados|Symmetrien und Bildpunkte',['trasformazioni','parita'])
 z(1,'La funzione è pari. Calcola $f(-a)+f(a)$.|The function is even. Find $f(-a)+f(a)$.|La función es par. Calcula $f(-a)+f(a)$.|Die Funktion ist gerade. Berechne $f(-a)+f(a)$.',i=>{
  const a=3+i,d=2+i%4
  return [t`a=${a},\quad f(${a})=-${a+d}`,String(-2*(a+d)),t`f(-${a})=f(${a})=-${a+d}`,t`2(-${a+d})`]
 },'La riflessione rispetto all’asse verticale conserva il valore della funzione.|Reflection across the vertical axis preserves the function value.|La reflexión respecto al eje vertical conserva el valor de la función.|Spiegelung an der senkrechten Achse erhält den Funktionswert.')
 z(2,'Trova $k$ affinché la funzione sia dispari.|Find $k$ making the function odd.|Halla $k$ para que la función sea impar.|Bestimme $k$ für eine ungerade Funktion.',i=>{
  const a=3+i
  return [t`f(x)=x(x-${a})^2+kx^2`,t`k=${2*a}`]
 })
 z(3,'Il grafico di $f$ passa per $P$. Trova il punto corrispondente sul grafico di $g$.|The graph of $f$ passes through $P$. Find the corresponding point on the graph of $g$.|La gráfica de $f$ pasa por $P$. Halla el punto correspondiente en la gráfica de $g$.|Der Graph von $f$ geht durch $P$. Bestimme den entsprechenden Punkt auf dem Graphen von $g$.',i=>{
  const a=2+i,d=3+i%4
  return [r(t`P=(${2*a},-${d})`,t`g(x)=3-f(2x-${2*d})`),t`(${a+d},${3+d})`,t`2x-${2*d}=${2*a}\Rightarrow x=${a+d}`,t`g(${a+d})=3-(-${d})`]
 },'Imponi che l’argomento interno sia la vecchia ascissa. Applica poi la trasformazione esterna all’ordinata.|Set the inner argument equal to the old input. Apply the outer transformation to the output.|Iguala el argumento interior a la antigua abscisa. Aplica la transformación exterior a la ordenada.|Setze das innere Argument gleich dem alten x-Wert. Wende dann die äußere Transformation auf den y-Wert an.')

 parte('estremi','Estremi locali e assoluti|Local and global extrema|Extremos locales y absolutos|Lokale und globale Extremwerte',['monotonia','estremi','estremi-relativi'])
 z(1,'Trova il valore massimo e dove è raggiunto.|Find the maximum and where it is attained.|Halla el máximo y dónde se alcanza.|Bestimme den Höchstwert und die Stelle, an der er erreicht wird.',i=>{
  const a=2+i,d=8+i
  return [t`f(x)=${d}-(x+${a})^2`,t`M=${d},\quad x=-${a}`,t`-(x+${a})^2\le0`,t`f(-${a})=${d}`]
 },'Sottrarre un quadrato non aumenta il valore. Il massimo si raggiunge quando il quadrato è nullo.|Subtracting a square cannot increase the value. The maximum occurs when the square vanishes.|Restar un cuadrado no aumenta el valor. El máximo se alcanza cuando el cuadrado se anula.|Ein subtrahiertes Quadrat erhöht den Wert nicht. Das Maximum liegt bei verschwindendem Quadrat.')
 z(2,'Trova l’immagine sull’intervallo indicato.|Find the range on the given interval.|Halla la imagen en el intervalo indicado.|Bestimme die Wertemenge auf dem angegebenen Intervall.',i=>{
  const a=2+i,d=a+5
  return [t`f(x)=\frac{${2*a*d}}{x},\quad x\in(${a},${d}]`,t`[${2*a},${2*d})`]
 })
 z(3,'La spezzata collega in ordine i punti della tabella. Di quanto il massimo assoluto supera il massimo locale interno?|The graph joins successive table points by line segments. How much higher is the global maximum than the interior local maximum?|La gráfica une los puntos sucesivos mediante segmentos. ¿En cuánto supera el máximo absoluto al máximo local interior?|Die aufeinanderfolgenden Tabellenpunkte sind durch Strecken verbunden. Um wie viel übersteigt das globale Maximum das lokale Maximum im Inneren?',i=>{
  const a=4+i,d=2+i
  return [t`\begin{array}{c|rrrrr}x&0&1&2&3&4\\f(x)&${a+d}&1&${a}&0&2\end{array}`,String(d),t`f(1)<f(2)>f(3)\Rightarrow M_1=${a}`,t`M=f(0)=${a+d},\quad M-M_1=${a+d}-${a}`]
 },'Individua il cambio da crescita a decrescita all’interno. Confronta poi il picco con i due estremi del dominio.|Find the switch from increasing to decreasing inside the interval. Compare this peak with both endpoint values.|Busca el cambio de crecimiento a decrecimiento en el interior. Compara ese pico con los dos extremos del dominio.|Suche im Inneren den Wechsel vom Steigen zum Fallen. Vergleiche diesen Hochpunkt mit den beiden Randwerten.',
 figura('Andamento della spezzata|Shape of the graph|Forma de la poligonal|Verlauf des Streckenzugs','0,4 1.5,0.7 3,2.7 4.5,0 6,1.3','-0.45,4.4,y;6.7,-0.5,x;1.5,-0.45,1;3,-0.45,2;4.5,-0.45,3;6,-0.45,4',{punti:'0,4;1.5,0.7;3,2.7;4.5,0;6,1.3',frecce:'0,0,6.8,0;0,0,0,4.6'}))

 parte('fattori','Modelli esponenziali|Exponential models|Modelos exponenciales|Exponentialmodelle',['esponenziale','equazioni-esponenziali'])
 z(1,'Una quantità si dimezza ogni $h$ ore. Quanto resta di $Q$ dopo $t$ ore?|A quantity halves every $h$ hours. How much of $Q$ remains after $t$ hours?|Una cantidad se reduce a la mitad cada $h$ horas. ¿Cuánto queda de $Q$ tras $t$ horas?|Eine Menge halbiert sich alle $h$ Stunden. Wie viel von $Q$ bleibt nach $t$ Stunden?',i=>{
  const a=3+i,n=2+i%4,h=2+i%3
  return [t`h=${h},\quad Q=${a*2**n},\quad t=${n*h}`,String(a),t`n=\frac{${n*h}}{${h}}=${n}`,t`Q\,2^{-${n}}=\frac{${a*2**n}}{${2**n}}`]
 },'Conta i periodi completi e dividi per due una volta per periodo.|Count full periods and halve the quantity once per period.|Cuenta los periodos completos y divide por dos una vez por periodo.|Zähle die vollen Zeitabschnitte und halbiere die Menge für jeden Abschnitt einmal.')
 z(2,'Trova il fattore annuo positivo $b$.|Find the positive annual factor $b$.|Halla el factor anual positivo $b$.|Bestimme den positiven Jahresfaktor $b$.',i=>{
  const a=2+i,d=3+i%3
  return [t`Q(t)=${a}b^t,\quad Q(3)=${a*d**3}`,t`b=${d}`]
 })
 z(3,'Risolvi la disequazione esponenziale.|Solve the exponential inequality.|Resuelve la inecuación exponencial.|Löse die Exponentialungleichung.',i=>{
  const a=3+i,d=2+i%4
  return [t`\left(\frac1${d}\right)^{2x-${a}}\ge ${d}^{${a+2*(i+1)}}`,t`x\le -${i+1}`,t`${d}^{${a}-2x}\ge ${d}^{${a+2*(i+1)}}`,t`${a}-2x\ge ${a+2*(i+1)}`]
 },'Passa alla base maggiore di uno. Il confronto degli esponenti conserva il verso, la divisione finale per meno due lo inverte.|Use a base greater than one. Comparing exponents preserves the direction, but dividing by negative two reverses it.|Usa una base mayor que uno. Comparar exponentes mantiene el sentido, pero dividir por menos dos lo invierte.|Verwende eine Basis größer als eins. Beim Vergleich der Exponenten bleibt die Richtung erhalten. Division durch minus zwei kehrt sie um.')

 parte('logaritmi','Logaritmi e vincoli|Logarithms and restrictions|Logaritmos y restricciones|Logarithmen und Bedingungen',['logaritmo','proprieta-logaritmi','equazioni-logaritmiche'])
 z(1,'Trova la base reale ammessa.|Find the admissible real base.|Halla la base real admisible.|Bestimme die zulässige reelle Basis.',i=>{
  const a=2+i
  return [t`\log_b ${a*a}=-2`,t`b=\frac1{${a}}`,t`b^{-2}=${a*a}`,t`b^2=\frac1{${a*a}},\quad b>0`]
 },'Usa la definizione esponenziale e scarta la radice negativa.|Use the exponential definition and reject the negative root.|Usa la definición exponencial y descarta la raíz negativa.|Nutze die Exponentialdarstellung und verwerfe die negative Lösung.')
 z(2,'Dato il primo logaritmo, calcola il secondo.|Use the first logarithm to find the second.|Dado el primer logaritmo, calcula el segundo.|Berechne den zweiten Logarithmus mithilfe des ersten.',i=>{
  const a=3+i,d=2+i%3
  return [t`\log_3 u=${a},\quad \log_3\frac{u^${d}}{9}`,String(a*d-2)]
 })
 z(3,'Risolvi verificando entrambi gli argomenti.|Solve and check both arguments.|Resuelve comprobando ambos argumentos.|Löse und prüfe beide Argumente.',i=>{
  const a=2+i,d=3+i%3
  return [t`\log_2(x+${a})-\log_2(x-${d})=1`,t`x=${a+2*d}`,t`x>${d},\quad\frac{x+${a}}{x-${d}}=2`,t`x+${a}=2x-${2*d}`]
 },'La differenza diventa il logaritmo del quoziente soltanto dove entrambi gli argomenti sono positivi.|The logarithmic difference gives the logarithm of a quotient only where both arguments are positive.|La diferencia equivale al logaritmo del cociente solo donde ambos argumentos son positivos.|Die Differenz entspricht nur bei zwei positiven Argumenten dem Logarithmus des Quotienten.')

 parte('compose','Composizione e inversa|Composition and inversion|Composición e inversa|Verkettung und Umkehrung',['composizione','inversa'])
 z(1,t`Calcola $(g\circ f)(-1)$.|Calculate $(g\circ f)(-1)$.|Calcula $(g\circ f)(-1)$.|Berechne $(g\circ f)(-1)$.`,i=>{
  const a=2+i,d=3+i%3
  return [t`f(x)=${a}x-2,\quad g(x)=x^2+${d}`,String((a+2)**2+d),t`f(-1)=-${a+2}`,t`g(-${a+2})=(-${a+2})^2+${d}`]
 },'Procedi dalla funzione interna a quella esterna.|Start with the inner function.|Empieza por la función interior.|Beginne mit der inneren Funktion.')
 z(2,t`Trova il dominio di $g\circ f$.|Find the domain of $g\circ f$.|Halla el dominio de $g\circ f$.|Bestimme den Definitionsbereich von $g\circ f$.`,i=>{
  const a=2+i,d=3+i%3
  return [t`f(x)=\sqrt{x+${a}},\quad g(x)=\frac1{x-${d}}`,t`[-${a},+\infty)\setminus\{${d*d-a}\}`]
 })
 z(3,'Trova l’inversa del ramo dato e il suo dominio.|Find the inverse of the given branch and its domain.|Halla la inversa de la rama dada y su dominio.|Bestimme die Umkehrfunktion des angegebenen Astes und ihren Definitionsbereich.',i=>{
  const a=2+i,d=3+i%4
  return [t`f(x)=(x-${a})^2+${d},\quad x\le ${a}`,t`f^{-1}(x)=${a}-\sqrt{x-${d}},\quad x\ge ${d}`,t`y-${d}=(x-${a})^2,\quad x-${a}\le0`,t`x=${a}-\sqrt{y-${d}},\quad y\ge ${d}`]
 },'Il ramo sinistro impone il segno meno davanti alla radice. L’immagine del ramo è il dominio dell’inversa.|The left branch requires a minus before the root. Its range is the inverse domain.|La rama izquierda exige el signo menos delante de la raíz. Su imagen es el dominio de la inversa.|Der linke Ast verlangt das Minus vor der Wurzel. Seine Wertemenge wird zum Definitionsbereich der Umkehrfunktion.')
}
