import {laboratorio} from '../../laboratorio.mjs'
import {geometria} from '../../figure-scuola.mjs'
const t=String.raw

export default b=>{
 const {parte,serie:z,frazione:f,righe:r}=laboratorio(b)
 const {figura}=geometria(b)
 const curva=fn=>Array.from({length:101},(_,j)=>fn(j/100).map(v=>v.toFixed(4)).join(',')).join(' ')
 parte('valori','Valori, controimmagini e intervalli|Values, preimages and intervals|Valores, preimágenes e intervalos|Werte, Urbilder und Intervalle',['funzione','intervalli','dominio-e-immagine'])
 z(1,'La tabella definisce $f$. Calcola $f(2)-f(-1)$.|The table defines $f$. Find $f(2)-f(-1)$.|La tabla define $f$. Calcula $f(2)-f(-1)$.|Die Tabelle definiert $f$. Berechne $f(2)-f(-1)$.',i=>{
  const a=3+i,d=5+2*i
  return [t`\begin{array}{c|rrrr}x&-1&0&1&2\\\hline f(x)&-${a}&${i+1}&${3-i}&${d}\end{array}`,t`${d+a}`,t`f(2)=${d},\quad f(-1)=-${a}`,t`${d}-(-${a})=${d}+${a}`]
 },'Leggi le colonne corrispondenti agli argomenti. Sottrarre un numero negativo equivale a sommare il suo opposto.|Read the columns for the specified inputs. Subtracting a negative number adds its opposite.|Lee las columnas de los argumentos indicados. Restar un número negativo equivale a sumar su opuesto.|Lies die Spalten zu den vorgegebenen Argumenten ab. Beim Subtrahieren einer negativen Zahl addierst du ihre Gegenzahl.')
 z(2,'Trova tutte le controimmagini reali del valore $v$.|Find all real preimages of $v$.|Halla todas las preimágenes reales de $v$.|Bestimme alle reellen Urbilder von $v$.',i=>{
  const a=i+4,h=2+i%4
  return [t`f(x)=(x+${a})^2-3,\quad v=${h*h-3}`,t`\{${-a-h},${-a+h}\}`]
 })
 z(3,'Determina l’immagine di $f$ sull’intervallo indicato.|Determine the range of $f$ on the given interval.|Determina la imagen de $f$ en el intervalo dado.|Bestimme den Wertebereich von $f$ auf dem angegebenen Intervall.',i=>{
  const a=2+i,h=4+i
  return [t`f(x)=${a}-3x,\quad x\in(-2,${h}]`,t`[${a-3*h},${a+6})`,t`f(${h})=${a-3*h},\quad f(-2)=${a+6}`,t`f(${h})\le f(x)<f(-2)`]
 },'La retta è decrescente. L’estremo destro incluso dà il minimo, mentre il valore al bordo sinistro resta escluso.|The line decreases. The included right endpoint gives the minimum and the value at the left boundary is excluded.|La recta es decreciente. El extremo derecho incluido da el mínimo y el valor del extremo izquierdo queda excluido.|Die Gerade fällt. Der eingeschlossene rechte Rand liefert das Minimum. Der Wert am linken Rand bleibt ausgeschlossen.')

 parte('spezzata','Lettura di una spezzata|Reading a piecewise linear graph|Lectura de una gráfica poligonal|Einen Streckenzug ablesen',['grafico','zeri-e-segno','crescenza','massimi-e-minimi','risoluzione-grafica'])
 const spezzata=figura('Andamento da A a D|Graph from A to D|Gráfica de A a D|Verlauf von A bis D','0,0 8,0;0,0 0,5;0,1 2,4 5,2 7,3','-0.45,1,A;2,4.4,B;5,2.4,C;7.4,3.2,D;8,-0.4,x;-0.4,5,y',{tratteggi:'2,4 2,0;5,2 5,0;7,3 7,0'})
 z(1,'La spezzata in figura è il grafico di $f$. Date le ordinate dei vertici, trova la differenza tra massimo e minimo assoluti.|The broken line is the graph of $f$. Given the vertex heights, find the difference between the absolute maximum and minimum.|La línea poligonal representa $f$. Dadas las ordenadas de los vértices, halla la diferencia entre máximo y mínimo absolutos.|Der Streckenzug stellt $f$ dar. Bestimme aus den Höhen der Eckpunkte die Differenz zwischen absolutem Maximum und Minimum.',i=>{
  const a=i+1,h=2*i+9
  return [r(t`y_A=${a},\quad y_B=${h}`,t`y_C=${a+3},\quad y_D=${a+5}`),t`\Delta y=${h-a}`,t`y_{\max}=y_B=${h},\quad y_{\min}=y_A=${a}`,t`\Delta y=${h}-${a}`]
 },'Su ciascun segmento il valore maggiore e quello minore si trovano agli estremi. Confronta le quattro ordinate.|On each segment the largest and smallest values occur at the endpoints. Compare the four heights.|Basta comparar los valores en los extremos de cada segmento. Compara las cuatro ordenadas.|Auf jeder Strecke liegen die Extremwerte an den Endpunkten. Vergleiche die vier Höhen.',spezzata)
 z(2,'Date le ascisse dei vertici della spezzata, calcola la somma delle lunghezze degli intervalli in cui la funzione cresce.|Given the horizontal coordinates of the vertices, find the total length of the intervals where the function increases.|Dadas las abscisas de los vértices, halla la longitud total de los intervalos donde la función crece.|Bestimme aus den Abszissen der Eckpunkte die Gesamtlänge der Intervalle, in denen die Funktion steigt.',i=>{
  const a=3+i,h=9+2*i,d=h+2+i%3
  return [t`x_A=0,\ x_B=${a},\ x_C=${h},\ x_D=${d}`,t`L=${a+d-h}`]
 },null,spezzata)
 z(3,'Sul tratto $BC$ della spezzata trova l’ascissa in cui $f(x)=k$.|On segment $BC$ find the horizontal coordinate where $f(x)=k$.|En el tramo $BC$ halla la abscisa donde $f(x)=k$.|Bestimme auf der Strecke $BC$ die Abszisse mit $f(x)=k$.',i=>{
  const a=2+i,h=13+2*i,k=3+2*i+i%5
  return [r(t`B(${a};${h}),\quad C(${a+6};${h-12})`,t`k=${k}`),t`x=${f(2*a+h-k,2)}`,t`m=\frac{${h-12}-${h}}{${a+6}-${a}}=-2`,t`${k}=${h}-2(x-${a})`,t`x=${a}+\frac{${h-k}}2`]
 },'La pendenza è costante sul segmento. Controlla che l’ascissa sia compresa fra quelle dei due estremi.|The segment has constant slope. Check that the horizontal coordinate lies between those of the endpoints.|La pendiente del segmento es constante. Comprueba que la abscisa esté entre las de los extremos.|Die Steigung auf der Strecke ist konstant. Prüfe, ob die Abszisse zwischen denen der Endpunkte liegt.',spezzata)

 parte('domini','Radicali, frazioni e logaritmi|Radicals, fractions and logarithms|Radicales, fracciones y logaritmos|Wurzeln, Brüche und Logarithmen',['condizioni-di-esistenza','dominio-e-immagine','esponenziale-e-logaritmo'])
 z(1,'Trova il dominio reale della radice.|Find the real domain of the square root.|Halla el dominio real de la raíz cuadrada.|Bestimme den reellen Definitionsbereich der Quadratwurzel.',i=>{
  const a=5+2*i
  return [t`f(x)=\sqrt{${a}-2x}`,t`D=\left(-\infty,${f(a,2)}\right]`,t`${a}-2x\ge0`,t`2x\le ${a}`]
 },'Il radicando può essere zero. Il limite superiore del dominio è quindi incluso.|The radicand may be zero, so include the upper endpoint.|El radicando puede ser cero. Por tanto se incluye el extremo superior.|Der Radikand darf null sein. Der obere Randpunkt gehört daher zum Definitionsbereich.')
 z(2,'Determina il dominio reale della frazione prima di semplificare.|Find the real domain of the fraction before simplifying.|Determina el dominio real de la fracción antes de simplificar.|Bestimme den reellen Definitionsbereich des Bruchs vor dem Kürzen.',i=>{
  const a=i+3
  return [t`g(x)=\frac{x-${a}}{x^2-${a*a}}`,t`D=\mathbb R\setminus\{-${a},${a}\}`]
 })
 z(3,'Trova il dominio reale del quoziente con logaritmo e radice.|Find the real domain of the quotient involving a logarithm and a square root.|Halla el dominio real del cociente con logaritmo y raíz.|Bestimme den reellen Definitionsbereich des Quotienten mit Logarithmus und Wurzel.',i=>{
  const a=3+i,h=7+2*i
  return [t`h(x)=\frac{\ln(x-${a})}{\sqrt{${h}-x}}`,t`D=(${a},${h})`,t`x-${a}>0,\quad ${h}-x>0`,t`x>${a},\quad x<${h}`]
 },'Il logaritmo richiede un argomento positivo. La radice al denominatore deve essere definita e diversa da zero.|The logarithm needs a positive argument. The square root in the denominator must be defined and nonzero.|El logaritmo exige un argumento positivo. La raíz del denominador debe estar definida y ser distinta de cero.|Das Logarithmusargument muss positiv sein. Die Wurzel im Nenner muss definiert und ungleich null sein.')

 parte('simmetrie','Simmetrie e spostamenti|Symmetries and shifts|Simetrías y desplazamientos|Symmetrien und Verschiebungen',['funzioni-pari-e-dispari','traslazioni','simmetrie-del-grafico','funzione-valore-assoluto'])
 z(1,'La funzione $f$ è dispari. Trova $f(-a)$.|Function $f$ is odd. Find $f(-a)$.|La función $f$ es impar. Halla $f(-a)$.|Die Funktion $f$ ist ungerade. Bestimme $f(-a)$.',i=>{
  const a=4+i,v=(2*i+7)*(-1)**i
  return [t`a=${a},\quad f(${a})=${v}`,t`f(-${a})=${-v}`,t`f(-a)=-f(a)`,t`f(-${a})=-(${v})`]
 },'La simmetria rispetto all’origine cambia il segno di entrambe le coordinate.|Symmetry about the origin reverses the sign of both coordinates.|La simetría respecto del origen cambia el signo de las dos coordenadas.|Bei der Punktspiegelung am Ursprung wechseln beide Koordinaten das Vorzeichen.')
 z(2,'Il grafico di $f$ passa per $P$. Trova il punto corrispondente sul grafico di $g$.|The graph of $f$ passes through $P$. Find the corresponding point on the graph of $g$.|La gráfica de $f$ pasa por $P$. Halla el punto correspondiente en la gráfica de $g$.|Der Graph von $f$ verläuft durch $P$. Bestimme den zugehörigen Punkt auf dem Graphen von $g$.',i=>{
  const a=3+i,h=4+i%4,k=7+i
  return [t`P(-${a};${k}),\quad g(x)=-f(x+${h})+2`,t`P'(-${a+h};${2-k})`]
 })
 z(3,t`Il grafico a V rovesciata ha vertice $V$ e passa per $P$. Trova il coefficiente $a$ in $y=a\lvert x-h\rvert+k$, con $V=(h;k)$.|The inverted V has vertex $V$ and passes through $P$. Find the coefficient $a$ in $y=a\lvert x-h\rvert+k$, with $V=(h;k)$.|La V invertida tiene vértice $V$ y pasa por $P$. Halla el coeficiente $a$ en $y=a\lvert x-h\rvert+k$, con $V=(h;k)$.|Das umgekehrte V hat die Spitze $V$ und geht durch $P$. Bestimme den Faktor $a$ in $y=a\lvert x-h\rvert+k$ mit $V=(h;k)$.`,i=>{
  const a=2+i,h=3+i,k=9+2*i
  return [t`V(${h};${k}),\quad P(${h-3};${k-3*a})`,t`a=-${a}`,t`${k-3*a}=a\lvert ${h-3}-${h}\rvert+${k}`,t`3a=${-3*a}`]
 },'La distanza orizzontale dal vertice è positiva. Il dislivello è negativo perché il punto si trova più in basso.|The horizontal distance from the vertex is positive. The vertical change is negative because the point lies below it.|La distancia horizontal al vértice es positiva. La variación vertical es negativa porque el punto está más abajo.|Der waagerechte Abstand von der Spitze ist positiv. Die Höhenänderung ist negativ, weil der Punkt tiefer liegt.',
 figura('Grafico con massimo in V|Graph with maximum at V|Gráfica con máximo en V|Graph mit Maximum in V','0,0 4,4 8,0','4,4.5,V;1.4,2.4,P;4,-0.5,h',{tratteggi:'0,0 8,0;4,4 4,0;2,2 2,0'}))

 parte('composizione','Composizione e funzioni inverse|Composition and inverse functions|Composición y funciones inversas|Verkettung und Umkehrfunktionen',['funzione-composta','funzione-inversa','funzioni-potenza-e-radice'])
 z(1,'Calcola $g(f(a))$ rispettando l’ordine delle funzioni.|Evaluate $g(f(a))$ in the given order.|Calcula $g(f(a))$ respetando el orden.|Berechne $g(f(a))$ in der angegebenen Reihenfolge.',i=>{
  const a=3+i,c=4+i
  return [r(t`f(x)=2x-${c},\quad g(x)=x^2+5`,t`a=${a}`),t`${(2*a-c)**2+5}`,t`f(${a})=2\cdot ${a}-${c}=${2*a-c}`,t`g(${2*a-c})=${2*a-c}^2+5`]
 },'Inizia dalla funzione interna. Usa il risultato come argomento della funzione esterna.|Start with the inner function. Use its result as the input of the outer function.|Empieza por la función interior. Usa el resultado como argumento de la función exterior.|Beginne mit der inneren Funktion. Setze ihr Ergebnis in die äußere Funktion ein.')
 z(2,'Trova la formula dell’inversa della funzione affine.|Find the formula for the inverse of the affine function.|Halla la fórmula de la inversa de la función afín.|Bestimme die Umkehrfunktion der affinen Funktion.',i=>{
  const a=2+i,c=8+3*i
  return [t`f(x)=${c}-${a}x`,t`f^{-1}(x)=\frac{${c}-x}{${a}}`]
 })
 z(3,'Trova formula e dominio dell’inversa del ramo indicato.|Find the formula and domain of the inverse of the given branch.|Halla la fórmula y el dominio de la inversa de la rama dada.|Bestimme Formel und Definitionsbereich der Umkehrfunktion des angegebenen Astes.',i=>{
  const a=2+i,c=5+2*i
  return [t`f(x)=(x-${a})^2+${c},\quad x\le${a}`,t`f^{-1}(x)=${a}-\sqrt{x-${c}},\quad x\ge${c}`,t`y-${c}=(x-${a})^2,\quad y\ge${c}`,t`x-${a}=-\sqrt{y-${c}}`]
 },'Sul ramo sinistro la differenza tra ascissa e ascissa del vertice è non positiva. Scegli la radice con segno meno e scambia le variabili.|On the left branch the horizontal coordinate minus that of the vertex is nonpositive. Take the negative square root and swap variables.|En la rama izquierda la abscisa menos la del vértice no es positiva. Toma la raíz con signo menos e intercambia las variables.|Auf dem linken Ast ist die Differenz der Abszisse zur Scheitelabszisse nicht positiv. Wähle die negative Wurzel und vertausche die Variablen.',
 figura('Ramo sinistro della parabola|Left branch of the parabola|Rama izquierda de la parábola|Linker Parabelast','0,6 0,0 6,0;'+curva(u=>[4*u,1+4*(1-u)**2]),'-0.4,6,y;6,-0.4,x;4.35,1.3,V',{tratteggi:'0,1 4,1 4,0'}))

 parte('confronto','Confronto fra grafici|Comparing graphs|Comparación de gráficas|Vergleich von Graphen',['risoluzione-grafica','funzione-lineare','funzione-quadratica','proporzionalita-inversa','esponenziale-e-logaritmo','zeri-e-segno'])
 z(1,'Trova l’ascissa del punto comune al grafico esponenziale e alla retta orizzontale.|Find the horizontal coordinate where the exponential graph meets the horizontal line.|Halla la abscisa del corte de la exponencial con la recta horizontal.|Bestimme die Abszisse des Schnittpunkts von Exponentialkurve und waagerechter Geraden.',i=>{
  const a=2+i%3,h=2+i
  return [t`y=${a}^{x+1},\quad y=${a**h}`,t`x=${h-1}`,t`${a}^{x+1}=${a}^{${h}}`,t`x+1=${h}`]
 },'Scrivi il valore costante come potenza della stessa base. La funzione esponenziale crescente assume ogni valore positivo una sola volta.|Write the constant as a power of the same base. The increasing exponential takes each positive value exactly once.|Escribe la constante como potencia de la misma base. La exponencial creciente toma cada valor positivo una sola vez.|Schreibe die Konstante als Potenz derselben Basis. Die steigende Exponentialfunktion nimmt jeden positiven Wert genau einmal an.')
 z(2,'Nel primo quadrante trova le ascisse per cui il ramo di iperbole si trova sopra la retta.|In the first quadrant find the horizontal coordinates where the hyperbola lies above the line.|En el primer cuadrante halla las abscisas donde la hipérbola queda por encima de la recta.|Bestimme im ersten Quadranten die Abszissen, für die die Hyperbel oberhalb der Geraden liegt.',i=>{
  const a=i+3,h=2+i%4
  return [t`y=\frac{${h*a*a}}x,\quad y=${h}x`,t`0<x<${a}`]
 })
 z(3,t`Trova le ascisse per cui $f(x)\ge g(x)$.|Find the horizontal coordinates where $f(x)\ge g(x)$.|Halla las abscisas donde $f(x)\ge g(x)$.|Bestimme die Abszissen, für die $f(x)\ge g(x)$ gilt.`,i=>{
  const a=i+2,h=a+5
  return [r(t`f(x)=-x^2+${a+h+2}x+4`,t`g(x)=2x+${4+a*h}`),t`x\in[${a},${h}]`,t`f(x)-g(x)=-x^2+${a+h}x-${a*h}`,t`-(x-${a})(x-${h})\ge0`]
 },'Studia la differenza tra le ordinate. La parabola della differenza ha concavità verso il basso e sta sopra l’asse fra i due zeri. Includi gli zeri.|Study the difference in heights. Its graph is a downward-opening parabola above the axis between the zeros. Include the zeros.|Estudia la diferencia de ordenadas. Su parábola abre hacia abajo y queda sobre el eje entre los ceros. Incluye los ceros.|Untersuche die Differenz der Funktionswerte. Ihre nach unten geöffnete Parabel liegt zwischen den Nullstellen oberhalb der Achse. Schließe die Nullstellen ein.',
 figura('Differenza delle ordinate|Difference in heights|Diferencia de ordenadas|Differenz der Funktionswerte','0,0 8,0;'+curva(u=>[1+6*u,2-(6*u-3)**2/2]),'2,-0.5,x₁;6,-0.5,x₂;8,-0.5,x'))

 parte('pareggio','Costi, ricavi e pareggio|Costs, revenue and break-even|Costes, ingresos y punto de equilibrio|Kosten, Erlös und Gewinnschwelle',['costo-ricavo-profitto','punto-di-pareggio','funzione-lineare'])
 z(1,'Un negozio vende $q$ pezzi a $p$ euro ciascuno, poi rimborsa per intero $n$ resi. Il costo totale resta $C$ euro. Trova il profitto in euro.|A shop sells $q$ items at $p$ euros each and then refunds $n$ returns in full. Total costs remain $C$ euros. Find the profit in euros.|Una tienda vende $q$ artículos a $p$ euros cada uno y reembolsa íntegramente $n$ devoluciones. El coste total sigue siendo de $C$ euros. Halla el beneficio en euros.|Ein Geschäft verkauft $q$ Artikel zu je $p$ Euro und erstattet den Kaufpreis für $n$ Rückgaben vollständig. Die Gesamtkosten bleiben bei $C$ Euro. Bestimme den Gewinn in Euro.',i=>{
  const q=21+4*i,p=13+i,c=300+25*i,n=1+i%4
  return [r(t`q=${q},\quad p=${p}`,t`n=${n},\quad C=${c}`),t`P=${(q-n)*p-c}`,t`R=(${q}-${n})\cdot ${p}=${(q-n)*p}`,t`P=R-C=${(q-n)*p}-${c}`]
 },'Dal ricavo escludi i prodotti restituiti. Sottrai quindi tutto il costo sostenuto.|Exclude returned products from revenue. Then subtract the full cost incurred.|Excluye del ingreso los artículos devueltos. Resta a continuación el coste completo.|Berechne den Erlös ohne die zurückgegebenen Artikel. Ziehe dann die gesamten Kosten ab.')
 z(2,'I costi totali e i ricavi sono espressi in euro. Trova la quantità di pareggio.|Total costs and revenue are in euros. Find the break-even quantity.|Los costes totales y los ingresos se expresan en euros. Halla la cantidad de equilibrio.|Gesamtkosten und Erlös sind in Euro angegeben. Bestimme die Gewinnschwelle in Stück.',i=>{
  const m=7+i,h=4+i%4,q=24+3*i
  return [t`C(q)=${h*q}+${m}q,\quad R(q)=${m+h}q`,t`q=${q}`]
 })
 z(3,'Un teatro sostiene un costo fisso $F$ e spende $c$ per spettatore. Il biglietto costa $p$. Tutti gli importi sono in euro. Quanti biglietti deve vendere come minimo per ottenere un profitto strettamente positivo?|A theatre has a fixed cost $F$ and spends $c$ per spectator. A ticket costs $p$. All amounts are in euros. What is the minimum number of tickets for a strictly positive profit?|Un teatro tiene un coste fijo $F$ y gasta $c$ por espectador. Cada entrada cuesta $p$. Los importes son en euros. ¿Cuántas entradas debe vender como mínimo para obtener un beneficio estrictamente positivo?|Ein Theater hat Fixkosten $F$ und Kosten von $c$ je Zuschauer. Eine Karte kostet $p$. Alle Beträge sind in Euro. Wie viele Karten muss es für einen strikt positiven Gewinn mindestens verkaufen?',i=>{
  const q=47+5*i,m=13+i,c=5+i%3,h=m*q+3*(i%2)
  return [t`F=${h},\quad c=${c},\quad p=${m+c}`,t`q_{\min}=${q+1}`,t`(${m+c}-${c})q>${h}`,t`q>\frac{${h}}{${m}}`]
 },'Il margine per biglietto deve coprire i costi fissi e lasciare un guadagno. Scegli il primo intero strettamente maggiore della soglia.|The ticket margin must cover fixed costs and leave a gain. Choose the first integer strictly above the threshold.|El margen de las entradas debe cubrir los costes fijos y dejar una ganancia. Elige el primer entero estrictamente mayor que el umbral.|Der Deckungsbeitrag der Karten muss die Fixkosten übersteigen. Wähle die kleinste ganze Zahl strikt oberhalb der Schwelle.')

 parte('ottimo','Prezzo e profitto massimo|Pricing and maximum profit|Precio y beneficio máximo|Preis und maximaler Gewinn',['costo-ricavo-profitto','massimi-e-minimi','funzione-quadratica'])
 z(1,'Il prezzo unitario $p(q)$ dipende dalle unità vendute. Calcola il ricavo in euro alla quantità $q_0$.|The unit price $p(q)$ depends on units sold. Find revenue in euros at quantity $q_0$.|El precio unitario $p(q)$ depende de las unidades vendidas. Halla el ingreso en euros para la cantidad $q_0$.|Der Stückpreis $p(q)$ hängt von der verkauften Menge ab. Berechne den Erlös in Euro bei der Menge $q_0$.',i=>{
  const a=85+3*i,q=13+2*i
  return [t`p(q)=${a}-2q,\quad q_0=${q}`,t`R=${q*(a-2*q)}`,t`p(${q})=${a}-2\cdot ${q}=${a-2*q}`,t`R(${q})=${q}\cdot ${a-2*q}`]
 },'Trova prima il prezzo per unità alla quantità indicata. Quel prezzo si applica a tutte le unità.|Find the unit price for the given quantity first. It applies to all units.|Halla primero el precio unitario para la cantidad indicada. Ese precio se aplica a todas las unidades.|Bestimme zuerst den Stückpreis bei der vorgegebenen Menge. Er gilt für alle Einheiten.')
 z(2,'Trova la quantità intera non negativa che massimizza il ricavo con la legge di prezzo indicata.|Find the nonnegative integer quantity that maximises revenue under the given pricing rule.|Halla la cantidad entera no negativa que maximiza el ingreso con el precio indicado.|Bestimme die nichtnegative ganzzahlige Menge, die bei der gegebenen Preisfunktion den Erlös maximiert.',i=>{
  const q=17+i,m=2+i%3
  return [t`p(q)=${2*m*q}-${m}q`,t`q=${q}`]
 })
 z(3,'Dati prezzo unitario $p(q)$ e costo totale $C(q)$ in euro, trova quantità ottima e profitto massimo. Considera quantità intere non negative e prezzi non negativi.|Given unit price $p(q)$ and total cost $C(q)$ in euros, find the optimal quantity and maximum profit. Use nonnegative integer quantities and nonnegative prices.|Dados el precio unitario $p(q)$ y el coste total $C(q)$ en euros, halla la cantidad óptima y el beneficio máximo. Considera cantidades enteras no negativas y precios no negativos.|Gegeben sind Stückpreis $p(q)$ und Gesamtkosten $C(q)$ in Euro. Bestimme die optimale Menge und den maximalen Gewinn für nichtnegative ganzzahlige Mengen und nichtnegative Preise.',i=>{
  const q=18+2*i,m=9+i,a=m+4*q,h=375+25*i
  return [r(t`p(q)=${a}-2q`,t`C(q)=${m}q+${h}`),t`q^*=${q},\quad P_{\max}=${2*q*q-h}\,\mathrm{EUR}`,t`P(q)=q\,p(q)-C(q)`,t`P(q)=-2q^2+${4*q}q-${h}`,t`P(q)=-2(q-${q})^2+${2*q*q-h}`]
 },'Il quadrato sottratto è minimo quando si annulla. Verifica che il vertice corrisponda a una quantità intera ammissibile e a un prezzo positivo.|The subtracted square is smallest when it vanishes. Check that the vertex gives a feasible integer quantity and a positive price.|El cuadrado que se resta es mínimo al anularse. Comprueba que el vértice corresponde a una cantidad entera admisible y a un precio positivo.|Das abgezogene Quadrat ist bei null am kleinsten. Prüfe, ob der Scheitel eine zulässige ganzzahlige Menge und einen positiven Preis liefert.',
 figura('Vertice del grafico del profitto|Vertex of the profit graph|Vértice de la gráfica de beneficio|Scheitel der Gewinnkurve','0,4 0,-1;0,0 8,0;'+curva(u=>[8*u,3-(8*u-4)**2/4]),'-0.4,4,P;8,-0.4,q;4,-0.5,q*;4,3.55,V',{tratteggi:'0,3 4,3 4,0'}))
}
