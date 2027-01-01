import {laboratorio} from '../../laboratorio.mjs'
import {serieGuidate} from '../../serie-guidate.mjs'
const t=String.raw
export default b=>{
 const {parte,serie:z,frazione:fr,segno:sg,righe:r}=laboratorio(b)
 const {s}=serieGuidate(b)
 parte('equivalenza','Operazioni equivalenti e parametri|Equivalent operations and parameters|Operaciones equivalentes y parámetros|Äquivalenzumformungen und Parameter',['equivalenza','trasformazioni-equivalenti','equazioni-lineari'])
 z(1,'Risolvi l’equazione di primo grado.|Solve the linear equation.|Resuelve la ecuación de primer grado.|Löse die lineare Gleichung.',i=>{
  const a=3+i,n=4+3*i
  return [t`${a}x-${i+2}=${n}`,t`x=${fr(n+i+2,a)}`,t`${a}x=${n}+${i+2}`,t`x=\frac{${n+i+2}}{${a}}`]
 },'Si somma lo stesso numero a entrambi i membri per eliminare il termine costante a sinistra. Il coefficiente di $x$ è diverso da zero, quindi si può dividere per esso.|Add the same number to both sides to remove the constant term on the left. The coefficient of $x$ is nonzero, so division by it is valid.|Se suma el mismo número a ambos miembros para eliminar el término constante a la izquierda. El coeficiente de $x$ es distinto de cero, por lo que se puede dividir por él.|Addiert man auf beiden Seiten dieselbe Zahl, fällt der konstante Term links weg. Der Koeffizient von $x$ ist ungleich null, daher darf man durch ihn teilen.')
 z(2,'Sviluppa i prodotti e determina la soluzione reale.|Expand the products and find the real solution.|Desarrolla los productos y halla la solución real.|Multipliziere aus und bestimme die reelle Lösung.',i=>{
  const a=i+3,d=(i%3)+2
  return [t`${a}(2x-${d})=${a+1}(x+2)`,t`x=${fr(a*d+2*(a+1),a-1)}`]
 })
 z(3,'Per quali $k$ l’equazione in $x$ è un’identità? Indica le soluzioni negli altri casi.|For which $k$ is the equation in $x$ an identity? Give the solutions in all other cases.|¿Para qué valores de $k$ es la ecuación en $x$ una identidad? Indica las soluciones en los demás casos.|Für welche Werte von $k$ ist die Gleichung in $x$ eine Identität? Gib die Lösungen in den übrigen Fällen an.',i=>{
  const a=2+i,d=3+i%4
  return [t`k(x-${d})=${a}x-${a*d}`,r(t`k=${a}\Rightarrow S=\mathbb R`,t`k\ne${a}\Rightarrow S=\{${d}\}`),t`k(x-${d})=${a}(x-${d})`,t`(k-${a})(x-${d})=0`]
 },'Se si annulla il primo fattore, il prodotto vale zero per ogni incognita. Altrimenti deve annullarsi il secondo fattore.|If the first factor vanishes, the product is zero for every value of the unknown. Otherwise the second factor must vanish.|Si se anula el primer factor, el producto es cero para cualquier valor de la incógnita. En otro caso debe anularse el segundo factor.|Ist der erste Faktor null, so ist das Produkt für jeden Wert der Unbekannten null. Andernfalls muss der zweite Faktor null sein.')

 parte('rapporti','Frazioni e valori esclusi|Fractions and excluded values|Fracciones y valores excluidos|Brüche und ausgeschlossene Werte',['parentesi','condizioni','trasformazioni-equivalenti'])
 z(1,'Elimina i denominatori numerici e risolvi.|Clear the numerical denominators and solve.|Elimina los denominadores numéricos y resuelve.|Beseitige die Nenner und löse die Gleichung.',i=>{
  const a=3+i,d=4+i%3
  return [t`\frac{x-${a}}{3}+\frac{x+${d}}{2}=${a}`,t`x=${fr(8*a-3*d,5)}`,t`2(x-${a})+3(x+${d})=${6*a}`,t`5x=${6*a}+${2*a}-${3*d}`]
 },'Moltiplicando per il minimo comune multiplo dei denominatori si eliminano entrambe le frazioni. Anche il secondo membro si moltiplica per sei.|Multiplying by the least common multiple of the denominators clears both fractions. Multiply the right side by six as well.|Al multiplicar por el mínimo común múltiplo de los denominadores se eliminan ambas fracciones. El segundo miembro también se multiplica por seis.|Durch Multiplikation mit dem kleinsten gemeinsamen Vielfachen der Nenner fallen beide Brüche weg. Auch die rechte Seite wird mit sechs multipliziert.')
 z(2,'Indica il dominio e risolvi l’equazione razionale.|State the domain and solve the rational equation.|Indica el dominio y resuelve la ecuación racional.|Gib den Definitionsbereich an und löse die Bruchgleichung.',i=>{
  const a=2+i,d=3+i%4
  return [t`\frac{${d}x+${a}}{x-${a}}=${d+2}`,r(t`D=\mathbb R\setminus\{${a}\}`,t`x=${fr((d+3)*a,2)}`)]
 })
 z(3,'Determina l’insieme delle soluzioni reali rispettando il dominio iniziale.|Find the real solution set subject to the original domain.|Halla el conjunto de soluciones reales respetando el dominio original.|Bestimme die reelle Lösungsmenge im ursprünglichen Definitionsbereich.',i=>{
  const a=i+2,c=2*a+i%3
  return [t`\frac{x^2-${a*a}}{x-${a}}=${c}`,i%3===0?t`S=\varnothing`:t`S=\{${c-a}\}`,t`x\ne ${a},\qquad \frac{(x-${a})(x+${a})}{x-${a}}=${c}`,t`x+${a}=${c}\Rightarrow x=${c-a}`]
 },'Si esclude lo zero del denominatore prima di semplificare. La soluzione dell’equazione ridotta è ammissibile solo se differisce dal valore escluso.|Exclude the zero of the denominator before cancelling. The reduced equation gives a valid solution only if it differs from the excluded value.|Se excluye el cero del denominador antes de simplificar. La solución de la ecuación reducida es válida solo si difiere del valor excluido.|Vor dem Kürzen schließt man die Nullstelle des Nenners aus. Die Lösung der vereinfachten Gleichung ist nur zulässig, wenn sie vom ausgeschlossenen Wert abweicht.')

 parte('formule','Isolare una grandezza in una formula|Rearranging a formula for one quantity|Despejar una magnitud en una fórmula|Formeln nach einer Größe auflösen',['inverse','variazioni'])
 s(1,t`Una resistenza obbedisce a $V=RI$. Trova la corrente in milliampere se $R$ è data in chilohm.|A resistor obeys $V=RI$. Find the current in milliamperes when $R$ is given in kilohms.|Una resistencia cumple $V=RI$. Halla la corriente en miliamperios si $R$ se expresa en kiloohmios.|Für einen Widerstand gilt $V=RI$. Berechne die Stromstärke in Milliampere, wenn $R$ in Kiloohm gegeben ist.`,
 t`V:V R:k\Omega`,i=>[(i+2)*(1+i%3),2+i],'I:mA',(v,r)=>v/r,t`\frac{@1}{@2}`,
 t`Si divide per la resistenza positiva. Il rapporto tra un volt e un chilohm vale un millesimo di ampere, cioè un milliampere.|Divide by the positive resistance. One volt divided by one kilohm gives a thousandth of an ampere, or one milliampere.|Se divide por la resistencia positiva. El cociente entre un voltio y un kiloohmio es una milésima de amperio, es decir, un miliamperio.|Man teilt durch den positiven Widerstand. Ein Volt geteilt durch ein Kiloohm ergibt ein Tausendstel Ampere, also ein Milliampere.`)
 s(2,t`Un sensore segue la legge $F=F_0+kx$. Calcola la deformazione in millimetri.|A sensor follows the law $F=F_0+kx$. Find the displacement in millimetres.|Un sensor sigue la ley $F=F_0+kx$. Calcula la deformación en milímetros.|Für einen Sensor gilt $F=F_0+kx$. Berechne die Auslenkung in Millimetern.`,
 'F:N F_0:N k:N/m',i=>[12+2*i,4+i,200+50*(i%4)],'x:mm',(f,h,k)=>1000*(f-h)/k,t`1000\cdot\frac{@1-@2}{@3}`)
 s(3,t`Un gas ideale soddisfa $pV=nRT$. Trova la temperatura assoluta, con pressione in kilopascal e volume in litri.|An ideal gas satisfies $pV=nRT$. Find the absolute temperature given the pressure in kilopascals and the volume in litres.|Un gas ideal cumple $pV=nRT$. Halla la temperatura absoluta con la presión en kilopascales y el volumen en litros.|Für ein ideales Gas gilt $pV=nRT$. Bestimme die absolute Temperatur bei gegebenem Druck in Kilopascal und Volumen in Litern.`,
 'p:kPa V:L n:mol R:J/(mol\\,K)',i=>[83.1+8.31*i,(i%3+1)*25,i%3+1,8.31],'T:K',(p,v,n,k)=>p*v/(n*k),t`\frac{@1\cdot @2}{@3\cdot @4}`,
 t`Si divide per $nR$. Poiché un kilopascal equivale a mille pascal e un litro a un millesimo di metro cubo, il prodotto dei due valori esprime già l’energia in joule.|Divide by $nR$. A kilopascal is a thousand pascals and a litre is one thousandth of a cubic metre, so the product already gives the energy in joules.|Se divide por $nR$. Un kilopascal equivale a mil pascales y un litro a una milésima de metro cúbico, de modo que el producto ya expresa la energía en julios.|Man teilt durch $nR$. Ein Kilopascal entspricht tausend Pascal und ein Liter einem Tausendstel Kubikmeter. Das Produkt ergibt daher bereits die Energie in Joule.`)

 parte('quadratiche','Radici e discriminante|Roots and the discriminant|Raíces y discriminante|Nullstellen und Diskriminante',['quadratiche','annullamento-prodotto'])
 z(1,'Trova gli zeri del prodotto.|Find the zeros of the product.|Halla los ceros del producto.|Bestimme die Nullstellen des Produkts.',i=>{
  const a=2+i,c=3+i%4
  return [t`(2x-${a})(x+${c})=0`,t`S=\{-${c},${fr(a,2)}\}`,t`2x-${a}=0\quad\lor\quad x+${c}=0`]
 },'Un prodotto è nullo se almeno un fattore è nullo. Si risolvono separatamente le due equazioni lineari e si raccolgono le radici in un solo insieme.|A product is zero if at least one factor is zero. Solve the two linear equations separately and collect the roots in one set.|Un producto es nulo si al menos un factor es nulo. Se resuelven por separado las dos ecuaciones lineales y se reúnen las raíces en un conjunto.|Ein Produkt ist null, wenn mindestens ein Faktor null ist. Man löst beide linearen Gleichungen getrennt und fasst alle Lösungen in einer Menge zusammen.')
 z(2,'Determina le radici reali del trinomio monico.|Find the real roots of the monic quadratic.|Halla las raíces reales del trinomio mónico.|Bestimme die reellen Nullstellen des normierten quadratischen Polynoms.',i=>{
  const a=2+i,c=3+i%3
  return [t`x^2-${2*a+c}x+${a*(a+c)}=0`,t`S=\{${a},${a+c}\}`]
 })
 z(3,'Calcola il discriminante e l’insieme delle soluzioni reali.|Find the discriminant and the real solution set.|Calcula el discriminante y el conjunto de soluciones reales.|Berechne die Diskriminante und bestimme die reelle Lösungsmenge.',i=>{
  const a=14+i,d=i%3-1,c=a*a-4*d
  const sol=d<0?t`\varnothing`:d===0?t`\{${a}\}`:t`\{${a-2},${a+2}\}`
  return [t`x^2-${2*a}x+${c}=0`,t`\Delta=${16*d},\quad S=${sol}`,t`\Delta=(-${2*a})^2-4\cdot ${c}=${16*d}`,t`x=\frac{${2*a}\pm4}{2}`]
 },'Il discriminante è positivo e ha radice quadrata intera. I due segni nella formula risolutiva producono due radici distinte.|The discriminant is positive and has an integer square root. The two signs in the quadratic formula give two distinct roots.|El discriminante es positivo y su raíz cuadrada es entera. Los dos signos de la fórmula general dan dos raíces distintas.|Die Diskriminante ist positiv und ihre Quadratwurzel ganzzahlig. Die beiden Vorzeichen der Lösungsformel liefern zwei verschiedene Lösungen.')

 parte('sistemi','Sistemi e bilanci di massa|Systems and mass balances|Sistemas y balances de masa|Gleichungssysteme und Massenbilanzen',['sistemi','inverse','condizioni'])
 z(1,'Risolvi il sistema per eliminazione.|Solve the system by elimination.|Resuelve el sistema por eliminación.|Löse das Gleichungssystem mit dem Additionsverfahren.',i=>{
  const a=12+3*i,c=2+i
  return [t`\begin{cases}x+y=${a}\\x-y=${c}\end{cases}`,t`(x,y)=\left(${(a+c)/2},${(a-c)/2}\right)`,t`2x=${a}+${c}=${a+c}`,t`y=${a}-${(a+c)/2}`]
 },'La somma delle equazioni elimina $y$ perché i suoi coefficienti sono opposti. Si divide per due e si sostituisce il valore di $x$ nella prima equazione.|Adding the equations eliminates $y$ because its coefficients are opposites. Divide by two and substitute the value of $x$ into the first equation.|Al sumar las ecuaciones se elimina $y$ porque sus coeficientes son opuestos. Se divide por dos y se sustituye el valor de $x$ en la primera ecuación.|Beim Addieren der Gleichungen fällt $y$ weg, weil sich die Koeffizienten aufheben. Man teilt durch zwei und setzt den Wert von $x$ in die erste Gleichung ein.')
 z(2,'Trova la coppia ordinata che soddisfa entrambe le equazioni.|Find the ordered pair satisfying both equations.|Halla el par ordenado que satisface ambas ecuaciones.|Bestimme das geordnete Paar, das beide Gleichungen erfüllt.',i=>{
  const x=i-4,y=6+i,k=i%3+2
  return [t`\begin{cases}${k}x+3y=${k*x+3*y}\\y=2x${sg(y-2*x)}\end{cases}`,t`(x,y)=(${x},${y})`]
 })
 s(3,'Per ottenere un volume $V$ alla concentrazione $c$ si mescolano due soluzioni dello stesso soluto con concentrazioni $c_1,c_2$. I volumi sono additivi. Quale volume della prima soluzione serve?|To make a volume $V$ at concentration $c$, two solutions containing the same solute at concentrations $c_1,c_2$ are mixed. Volumes are additive. What volume of the first solution is needed?|Para obtener un volumen $V$ a concentración $c$ se mezclan dos disoluciones del mismo soluto con concentraciones $c_1,c_2$. Los volúmenes son aditivos. ¿Qué volumen de la primera disolución se necesita?|Für das Volumen $V$ der Konzentration $c$ werden zwei Lösungen desselben Stoffes mit den Konzentrationen $c_1,c_2$ gemischt. Die Volumina addieren sich. Welches Volumen der ersten Lösung wird benötigt?',
 'V:mL c:g/L c_1:g/L c_2:g/L',i=>[125+25*i,10+i,5+i,15+2*i],'V_1:mL',(v,c,a,d)=>v*(d-c)/(d-a),t`\frac{@1\cdot(@4-@2)}{@4-@3}`,
 t`Il secondo volume è $V-V_1$. La conservazione del soluto dà $c_1V_1+c_2(V-V_1)=cV$ con i volumi nella stessa unità. Isolando $V_1$ si ottiene un valore compreso fra zero e il volume totale.|The second volume is $V-V_1$. Conservation of solute gives $c_1V_1+c_2(V-V_1)=cV$ when all volumes use the same unit. Solving for $V_1$ gives a value between zero and the total volume.|El segundo volumen es $V-V_1$. La conservación del soluto da $c_1V_1+c_2(V-V_1)=cV$ con todos los volúmenes en la misma unidad. Al despejar $V_1$ se obtiene un valor entre cero y el volumen total.|Das zweite Volumen beträgt $V-V_1$. Aus der Massenerhaltung für den gelösten Stoff folgt bei einheitlichen Volumeneinheiten $c_1V_1+c_2(V-V_1)=cV$. Auflösen nach $V_1$ liefert einen Wert zwischen null und dem Gesamtvolumen.`)

 parte('vincoli','Radicali e soluzioni ammissibili|Radicals and admissible solutions|Radicales y soluciones admisibles|Wurzeln und zulässige Lösungen',['condizioni','quadrato-membri','quadratiche'])
 z(1,'Risolvi in campo reale l’equazione con radice quadrata.|Solve the square root equation over the reals.|Resuelve en los reales la ecuación con raíz cuadrada.|Löse die Wurzelgleichung über den reellen Zahlen.',i=>{
  const c=2+i%4,k=3+2*i
  return [t`\sqrt{2x+${k}}=${c}`,t`x=${fr(c*c-k,2)}`,t`2x+${k}\ge0`,t`2x+${k}=${c*c}`]
 },'Il secondo membro è positivo e la radice quadrata è non negativa. Il quadrato dà un’equazione equivalente nel dominio. Il radicando nella soluzione è il quadrato del secondo membro.|The right side is positive and the square root is nonnegative. Squaring gives an equivalent equation on the domain. At the solution, the radicand equals the square of the right side.|El segundo miembro es positivo y la raíz cuadrada es no negativa. Elevar al cuadrado da una ecuación equivalente en el dominio. En la solución, el radicando es el cuadrado del segundo miembro.|Die rechte Seite ist positiv und die Quadratwurzel nicht negativ. Quadrieren ist im Definitionsbereich eine Äquivalenzumformung. Setzt man die Lösung ein, entspricht der Radikand dem Quadrat der rechten Seite.')
 z(2,'Trova la soluzione dopo aver escluso gli eventuali valori estranei introdotti dal quadrato.|Find the solution after rejecting any extraneous values introduced by squaring.|Halla la solución tras descartar los valores extraños introducidos al elevar al cuadrado.|Bestimme die Lösung. Prüfe in der Ausgangsgleichung, welche Werte beim Quadrieren als Scheinlösungen hinzugekommen sind.',i=>{
  const a=2+i
  return [t`\sqrt{x+${a*a-a}}=x`,t`x=${a}`]
 })
 z(3,'Una sonda attraversa la quota zero seguendo la legge indicata, con $h$ in metri e $t$ in secondi. Trova l’istante di attraversamento successivo all’avvio.|A probe crosses height zero following the given law, with $h$ in metres and $t$ in seconds. Find the crossing time after launch.|Una sonda cruza la cota cero según la ley dada, con $h$ en metros y $t$ en segundos. Halla el instante de cruce posterior al inicio.|Eine Sonde durchquert die Höhe null gemäß der angegebenen Gleichung, mit $h$ in Metern und $t$ in Sekunden. Bestimme den Zeitpunkt nach dem Start, zu dem dies geschieht.',i=>{
  const a=3+i,c=1+i%2
  return [t`h(t)=${5*a*c}+${5*(a-c)}t-5t^2`,t`t=${a}\,\mathrm{s}`,t`t^2-${a-c}t-${a*c}=0`,t`(t-${a})(t+${c})=0`,t`t_1=-${c},\quad t_2=${a}`]
 },'Si pone la quota uguale a zero e si divide per il coefficiente del termine quadratico. Delle due radici si mantiene quella positiva perché l’orologio parte da zero all’avvio.|Set the height to zero and divide by the coefficient of the quadratic term. Of the two roots only the positive one is admissible because the clock starts at zero at launch.|Se iguala la altura a cero y se divide por el coeficiente del término cuadrático. De las dos raíces se conserva la positiva porque el reloj parte de cero al inicio.|Man setzt die Höhe gleich null und teilt durch den Koeffizienten des quadratischen Terms. Von den beiden Lösungen bleibt die positive, da die Uhr beim Start bei null beginnt.')
}
