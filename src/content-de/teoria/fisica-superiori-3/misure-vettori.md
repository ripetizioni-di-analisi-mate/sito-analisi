---
titolo: "Messungen, Messunsicherheiten und Vektoren"
sommario: "Einheitenumrechnungen, Dichte, Dimensionsprüfung, Messintervalle, Vektorkomponenten und Vektorprodukte."
---

## Größen und Einheiten

:::definizione{#unita titolo="Eine Größe messen"}
Eine **physikalische Größe** ist eine Eigenschaft, die sich unter gleichen Bedingungen mit demselben Ergebnis erneut messen lässt, zum Beispiel eine Länge, eine Masse oder eine Zeit. Beim Messen vergleichen wir sie mit einer **Maßeinheit**, also einer als Bezug gewählten Größe derselben Art. Die Angabe $\ell=2{,}40\,\mathrm{m}$ bedeutet, dass die Länge $\ell$ dem $2{,}40$-Fachen eines Meters entspricht. Dieselbe Länge beträgt $240\,\mathrm{cm}$, denn ein Meter hat $100$ Zentimeter. Der Zahlenwert ändert sich, aber das Produkt aus Zahlenwert und Einheit beschreibt dieselbe Länge.

Im **International System** (SI), das in der gesamten wissenschaftlichen Welt angenommen wird, sind die Einheiten Länge, Masse und Zeit der Meter ($\mathrm m$), das Kilogramm ($\mathrm{kg}$) und das zweite ($\mathrm s$). Eine Menge ist **compound**, wenn seine Einheit durch die Kombination anderer Einheiten gebildet wird, wie Fläche in $\mathrm{m^2}$ oder Geschwindigkeit in $\mathrm{m/s}$. Um seine Einheit zu ändern, wird der **Conversion-Faktor**, d.h. die Zahl, durch die eine Multiplikation auf jede Einheit angewendet, die sie enthält. Ein Quadratzentimeter ist die Fläche eines Quadrats mit Seiten $1\,\mathrm{cm}=10^{-2}\,\mathrm m$. Fläche ist seitliche mal Seite, so dass der Faktor zweimal erscheint.
$$
1\,\mathrm{cm^2}=(10^{-2}\,\mathrm m)^2=10^{-4}\,\mathrm{m^2}.
$$
Für den Kubikzentimeter erscheint die Seite dreimal, so dass eine dritte Leistung verwendet wird, was $1\,\mathrm{cm^3}=(10^{-2})^3\,\mathrm{m^3}=10^{-6}\,\mathrm{m^3}$. Der **Liter** ist das Volumen eines Würfels mit Seitenlänge $1\,\mathrm{dm}=10\,\mathrm{cm}$, also $1\,\mathrm L=10^3\,\mathrm{cm^3}$.

Eine Geschwindigkeit in Stundenkilometern ($\mathrm{km/h}$) ist eine Länge in Stundenkilometern, die durch eine Zeit in Stunden geteilt wird. Um in Meter pro Sekunde umzuwandeln, wird $1\,\mathrm{km}=1000\,\mathrm{m}$ im Zähler und $1\,\mathrm{h}=3600\,\mathrm{s}$ im Nenner ersetzt.
$$
1\,\mathrm{km/h}=\frac{1000\,\mathrm m}{3600\,\mathrm s}=\frac{5}{18}\,\mathrm{m/s}.
$$
Der Wert in $\mathrm{km/h}$ wird also mit $\dfrac{5}{18}$ multipliziert. Um zurück zu kommen $\mathrm{m/s}$ zu $\mathrm{km/h}$ wird mit dem **Kehrwert** $\dfrac{18}{5}=3{,}6$. Zum Beispiel $20\,\mathrm{m/s}=20\cdot3{,}6\,\mathrm{km/h}=72\,\mathrm{km/h}$, weil $20\,\mathrm m$ jede Sekunde $72\,\mathrm{km}$ in einer Stunde entspricht.
:::

:::esempio{#densita-grafico titolo="Dichte und Ablesen eines Masse-Volumen-Diagramms"}
Ein Material ist **homogen**, wenn es in jedem Teil dieselbe Zusammensetzung hat. Bei einem homogenen Material ist die Masse $m$ **direkt proportional** zum Volumen $V$, d.h. die Verdoppelung des Volumens verdoppelt auch die Masse, und das Verhältnis $\dfrac mV$ bleibt konstant. Dieses konstante Verhältnis, der **Koeffizient der Verhältnismäßigkeit**, ist die **Densität** $\rho$ (der griechische Buchstabe "rho").
$$
\rho=\frac mV.
$$
Gegeben sind $m=0{,}540\,\mathrm{kg}$ und $V=200\,\mathrm{cm^3}$. Zuerst rechnen wir das Volumen in Kubikmeter um und erhalten $V=200\cdot10^{-6}\,\mathrm{m^3}=2{,}00\cdot10^{-4}\,\mathrm{m^3}$. Dann teilen wir die Masse durch das Volumen.
$$
\rho=\frac{0{,}540\,\mathrm{kg}}{2{,}00\cdot10^{-4}\,\mathrm{m^3}}=2700\,\mathrm{kg/m^3}.
$$
Geben wir die Masse in Gramm und das Volumen in Kubikzentimetern an, ergibt sich für denselben Quotienten $\dfrac{540\,\mathrm g}{200\,\mathrm{cm^3}}=2{,}70\,\mathrm{g/cm^3}$. Die beiden Dichteeinheiten unterscheiden sich um den Faktor $1000$, denn $1\,\mathrm{g/cm^3}=\dfrac{10^{-3}\,\mathrm{kg}}{10^{-6}\,\mathrm{m^3}}=1000\,\mathrm{kg/m^3}$.

Im Diagramm ist das Volumen $V$ auf der horizontalen Achse und die Masse $m$ auf der vertikalen Achse, und jeder Punkt ist eine Probe des Materials. Die **Neigung** der Gerade ist die Erhöhung um $m$ geteilt durch die entsprechende Erhöhung um $V$, also ist es gerade $\rho$, die in der Abbildung $2{,}7\,\mathrm{g/cm^3}$ Wert ist. Wenn das Gleichgewicht das Material in einem Behälter wiegt, erfasst es auch die Masse des Behälters, das **Tare** genannt wird, und die Gerade beginnt nicht mehr beim Ursprung. Das **Intercept**, das heißt der Wert $m$ bei $V=0$, ist der Tare, der in der Abbildung $100\,\mathrm g$ ist. An einem Punkt schließt das Verhältnis $\dfrac mV$ auch das Gefäß ein, wie bei $200\,\mathrm{cm^3}$, wobei $\dfrac{640}{200}=3{,}2\,\mathrm{g/cm^3}$. Die Steigung zwischen zwei Punkten bleibt hingegen die Steigung des Materials, da die beiden Massen vom gleichen Tara abgezogen werden und $\dfrac{640-100}{200-0}=2{,}7\,\mathrm{g/cm^3}$.
:::

::grafico{f="2.7*x;2.7*x+100" xmin=0 xmax=220 ymin=0 ymax=720 nomi="V (cm³),m (g)" punti="0,100,pieno;200,540,pieno;200,640,pieno" legenda="\mathrm{campione};\mathrm{campione+recipiente}" titolo="Die Tara von 100 g verschiebt die Gerade ohne Änderung der Steigung nach oben."}

:::esempio{titolo="Dichte eines Gemischs aus zwei Flüssigkeiten"}
Sie gießen sich $80\,\mathrm{cm^3}$ einer Flüssigkeit mit einer Dichte von $0{,}8\,\mathrm{g/cm^3}$ und $20\,\mathrm{cm^3}$ einer Flüssigkeit mit einer Dichte von $1{,}2\,\mathrm{g/cm^3}$. Angenommen, keine Masse ist verloren und das letzte Volumen ist die Summe der gegossenen Bände. Die Massen werden aus $m=\rho V$ gewonnen und sind $0{,}8\cdot80\,\mathrm g=64\,\mathrm g$ und $1{,}2\cdot20\,\mathrm g=24\,\mathrm g$ wert. Das Gemisch hat daher Masse $m=88\,\mathrm g$ und Volumen $V=100\,\mathrm{cm^3}$, was
$$
\rho=\frac{88\,\mathrm g}{100\,\mathrm{cm^3}}=0{,}88\,\mathrm{g/cm^3}.
$$
Dieser Wert ist ein **gewichteter Mittelwert** der beiden Dichten, in denen jeder im Verhältnis zu seinem Volumen zählt. Die erste Flüssigkeit nimmt $\dfrac{80}{100}=\dfrac45$ des Volumens ein, so dass die Enddichte näher an ihrer Dichte ist als die der zweiten Flüssigkeit. Wenn die beiden Bände gleich wären, würde man ihre **arithmetisches Mittel** $\dfrac{0{,}8+1{,}2}{2}=1{,}0\,\mathrm{g/cm^3}$. Ein Zwischenwert allein kann eine Mischung nicht von einer einzigen Flüssigkeit mit derselben Dichte unterscheiden.
:::

## Zehnerpotenzen und Überprüfung von Formeln

:::osservazione{#dimensioni titolo="Wissenschaftliche Schreibweise und Dimensionen"}
Die **wissenschaftliche Anmerkung**schreibt eine nicht-null Zahl in Form $a\cdot10^n$, wobei der**Koeffizient**$a$ $1\leq |a|<10$ und der** Exponent** $n$ eine ganze Zahl entspricht. Zum Beispiel $0{,}002=2\cdot10^{-3}$. Um zwei Faktoren zu multiplizieren, werden die Koeffizienten multipliziert und die Exponenten hinzugefügt, weil $10^p\cdot10^q=10^{p+q}$.
$$
(2{,}0\cdot10^{-3})(3{,}0\cdot10^5)=(2{,}0\cdot3{,}0)\cdot10^{-3+5}=6{,}0\cdot10^2.
$$
In einer Division werden die Koeffizienten geteilt und die Exponenten subtrahiert. Für eine Summe werden stattdessen beide Terme zunächst mit der gleichen Leistung geschrieben, bevor die Koeffizienten hinzugefügt werden.

Die **Maße** einer Menge zeigen, welche **Grundmengen** davon abhängen. Hier sind es Länge, Masse und Zeit, die mit $L$, $M$ und $T$ bezeichnet werden, und eckige Klammern werden mit "Dimension of" bezeichnet. Eine Geschwindigkeit ist eine Länge, die durch eine Zeit geteilt wird und eine Beschleunigung eine Geschwindigkeit, die durch eine Zeit geteilt wird, also
$$
[v]=\frac{L}{T}=LT^{-1},\qquad [a]=\frac{LT^{-1}}{T}=LT^{-2}.
$$
Die **dimensionale Prüfung** nutzt die Tatsache, dass nur Mengen mit der gleichen Dimension hinzugefügt werden können. Im Modell $x=x_0+v_0t+\dfrac12 at^2$, $x$ ist die Position, $x_0$ die Ausgangsposition, $v_0$ die Anfangsgeschwindigkeit (das Subskript $0$ bezeichnet den Anfangsmoment) und $a$ die Beschleunigung. Jeder **term** der Summe hat die Dimension $L$, wie die Berechnungen $[v_0t]=LT^{-1}\cdot T=L$ und $[at^2]=LT^{-2}\cdot T^2=L$ zeigen. Die Prüfung funktioniert auch, wenn die Formel unbekannte Parameter enthält. Wenn $x=kt^2$, das Produkt $kt^2$ eine Länge hat, so ist $[k]=LT^{-2}$, das heißt, die SI-Einheit $k$ $\mathrm{m/s^2}$.

Die Steigung eines Graphen ist eine vertikale Zunahme, geteilt durch eine horizontale Zunahme, so dass seine Einheit die Einheit der vertikalen Achse ist, geteilt durch die der horizontalen Achse. Eine Kurve $x$ in Funktion von $t$ hat Steigung in $\mathrm{m/s}$, d.h. eine Geschwindigkeit. Ein Geschwindigkeits-Zeit-Graph hat stattdessen eine Steigung in $\dfrac{\mathrm{m/s}}{\mathrm s}=\mathrm{m/s^2}$, das heißt eine Beschleunigung. Die Fläche unter einem Geschwindigkeits-Zeit-Diagramm wird als Höhen-Zeit-Basis berechnet, so dass seine Einheit $\mathrm{m/s}\cdot\mathrm{s}=\mathrm{m}$ ist und es eine Länge ist.
:::

:::attenzione{titolo="Grenzen der Dimensionsprüfung"}
Die Abmessungen schließen aus, zum Beispiel, $x=x_0+v_0$ wenn $v_0$ eine Geschwindigkeit ist, weil diese Formel eine Länge und eine Geschwindigkeit hinzufügt. Der Ausdruck $x=x_0+at^2$ hingegen besteht aus der Dimensionskontrolle, weil $at^2$ eine Länge ist. Für einen Start von der Ruhe mit konstanter Beschleunigung ist jedoch die tatsächliche Verschiebung $\dfrac12at^2$. Die Einheiten stimmen in beiden Fällen überein, so dass der numerische Koeffizient $1$ oder $\dfrac12$ nicht von den Dimensionen folgt und durch das physikalische Gesetz bestimmt wird.
:::

:::esempio{titolo="Fläche mit Vorzeichen und Verschiebung"}
In einem geraden Bewegung wird die Geschwindigkeit von $4\,\mathrm{m/s}$ auf Null in den ersten $2\,\mathrm s$ und dann $-2\,\mathrm{m/s}$ auf $3\,\mathrm s$. Das Minuszeichen zeigt Bewegung in die entgegengesetzte Richtung. Die konstante Steigung ist $\dfrac{-2-4}{3}\,\mathrm{m/s^2}=-2\,\mathrm{m/s^2}$. Die **Verlagerung** ist die Veränderung der Position, die Endposition minus Ausgangsposition und entspricht der Fläche zwischen der Graphen- und der Zeitachse, wobei ein Pluszeichen über der Achse und ein Minuszeichen darunter ist. Die beiden Dreiecke geben
$$
\frac{2\cdot4}{2}\,\mathrm m=+4\,\mathrm m,\qquad -\frac{1\cdot2}{2}\,\mathrm m=-1\,\mathrm m.
$$
Mit ihren Vorzeichen hinzufügen, gibt die Verschiebung $(4-1)\,\mathrm m=3\,\mathrm m$. Endposition ist Ausgangsposition plus Verschiebung. Die **zurückgelegte Strecke** ist die Länge des gesamten Weges, vorwärts und rückwärts, so dass die Größen der Bereiche, d.h. ihre Werte ohne Zeichen, hinzugefügt werden, was $(4+1)\,\mathrm m=5\,\mathrm m$ ergibt.

::grafico{linee="0,4 3,-2" area="4-2*x;0;0;2|0;4-2*x;2;3" segmenti="3,0,3,-2" punti="0,4,pieno;2,0,pieno;3,-2,pieno" xmin=0 xmax=3.6 ymin=-3 ymax=5 nomi="t (s),v (m/s)" titolo="Der Abschnitt unter der Achse trägt −1 m zur Ortsänderung bei."}
:::

## Wiederholte Messungen und Messunsicherheit

:::definizione{#incertezze titolo="Messwert und Intervall"}
Das Schreiben $\ell=(12{,}4\pm0{,}1)\,\mathrm{cm}$ (es wird "mehr oder weniger" gelesen) bedeutet einen **zentralen Wert** von $12{,}4\,\mathrm{cm}$ und einen möglichen Wertbereich von $12{,}4-0{,}1=12{,}3$ bis $12{,}4+0{,}1=12{,}5\,\mathrm{cm}$. Die Zahl $0{,}1\,\mathrm{cm}$ ist die**absolute Unsicherheit** $\Delta\ell$ (der griechische Buchstabe) $\Delta$ "Delta" wird in den gleichen Längeneinheiten ausgedrückt. Sein Wert hängt von drei Elementen ab.
- Die **Auflösung** des Instruments, das heißt die kleinste lesbare Veränderung.
- Die **Kalibrierung**, d.h. wie das Instrument in Bezug auf eine bekannte Referenz angepasst wird.
- Die **verbreitete** der Messungen, d.h. wie viel sich wiederholte Messwerte voneinander unterscheiden.

Die Unsicherheit ist die Marge, die bei der Meldung des Ergebnisses verwendet wird, und sie kann größer sein als die Auflösung.

Bei den Werten $x_1,x_2,\ldots,x_n$ derselben Menge, bei denen das **subscript**die $n$ Werte angibt, ist die zentrale Schätzung das**arithmetische Mittel** $\bar x$ (lesen Sie "x bar"), d.h. die Summe der Werte, die durch ihre Zahl geteilt werden.
$$
\bar x=\frac{x_1+x_2+\cdots+x_n}{n}.
$$
Wenn die Übung den **halben Bereich** verwendet, wird die Hälfte des Abstandes zwischen dem größten Messwert $x_{\max}$ und dem kleinsten $x_{\min}$ berechnet, das heißt $\dfrac{x_{\max}-x_{\min}}2$. Das Zentrum des Intervalls zwischen den Extremen, der **Mitte**, ist stattdessen $\dfrac{x_{\max}+x_{\min}}2$. Die Lese- und Schreibgeräte $10{,}0$, $10{,}0$ und $10{,}6\,\mathrm{cm}$
$$
\bar x=\frac{10{,}0+10{,}0+10{,}6}{3}\,\mathrm{cm}=\frac{30{,}6}{3}\,\mathrm{cm}=10{,}2\,\mathrm{cm},\qquad \frac{10{,}6+10{,}0}{2}\,\mathrm{cm}=10{,}3\,\mathrm{cm}.
$$
Die beiden Schätzungen stimmen überein, wenn die Verteilung der Messwerte **symmetrisch** ist, d.h. wenn die Messwerte in der gleichen Weise oberhalb und unterhalb der Mitte angeordnet sind.

Um jede Messung mit einem symmetrischen Intervall zu erfassen, das auf dem Mittelwert zentriert ist, wird der größere der beiden Entfernungen vom Mittelwert bis zum Extrem verwendet. Im Beispiel sind diese Distanzen $10{,}2-10{,}0=0{,}2\,\mathrm{cm}$ und $10{,}6-10{,}2=0{,}4\,\mathrm{cm}$, so dass die Marge $0{,}4\,\mathrm{cm}$. Die Halbdipersion $\dfrac{10{,}6-10{,}0}{2}\,\mathrm{cm}=0{,}3\,\mathrm{cm}$ deckt alle Daten ab, wenn sie sich auf den mittleren Punkt der Extreme konzentriert, da der Bereich $(10{,}3\pm0{,}3)\,\mathrm{cm}$ von $10{,}0$ bis $10{,}6\,\mathrm{cm}$ reicht. Die Abbildung zeigt die gleichen Werte in Millimetern, mit dem Mittelwert und dem Mittelpunkt in den beiden oberen Reihen.

::grafico{punti="100,1,pieno;100,2,pieno;106,1,pieno;102,3,pieno;103,4,pieno" etichette="102.16,3.1,Media;103.16,4.1,Punto medio" xmin=99 xmax=107 ymin=0 ymax=5 nomi="ℓ (mm),riga" titolo="Die beiden Punkte bei 100 mm zeigen gleiche Messwerte. Die Schätzwerte liegen 1 mm auseinander."}

Die **relative Unsicherheit** $\varepsilon$ (der griechische Buchstabe "epsilon") ist die absolute Unsicherheit, die durch den Betrag der zentralen Schätzung geteilt wird.
$$
\varepsilon=\frac{\Delta x}{|\bar x|}.
$$
Es ist **dimensionslos**, d.h. eine reine Zahl ohne Einheit, weil Zähler und Nenner dieselbe Einheit haben. Es ist für eine nicht Null-Zentralschätzung sinnvoll, da eine Teilung durch Null nicht möglich ist. Bei einer Messung von $(20{,}0\pm0{,}2)\,\mathrm{cm}$ gilt $\dfrac{0{,}2}{20{,}0}=0{,}010$, d. h. multipliziert mit $100$, $1{,}0\%$ (**Unsicherheit in Prozent**). Dieser Anteil wird verwendet, um Messungen auf verschiedenen Skalen zu vergleichen. Die Unsicherheit wird gewöhnlich auf ein oder zwei **signifikante Stellen** gerundet, die von der ersten Stelle, die nicht Null ist, gezählt werden ($0{,}16$ hat zwei). Der mittlere Wert wird mit der gleichen Position wie die letzte Dezimalstelle der Unsicherheit wie in $(18{,}00\pm0{,}16)\,\mathrm{cm}$ oder $(18{,}0\pm0{,}2)\,\mathrm{cm}$ angegeben.
:::

:::esempio{#compatibilita titolo="Intervalle mit einem gemeinsamen Punkt"}
Zwei Messungen sind **kompatibel**, wenn ihre Intervalle mindestens einen Wert gemeinsam haben. Messungen $(24{,}0\pm0{,}3)\,\mathrm{cm}$ und $(24{,}5\pm0{,}2)\,\mathrm{cm}$ haben die Intervalle $[23{,}7;\,24{,}3]\,\mathrm{cm}$ und $[24{,}3;\,24{,}7]\,\mathrm{cm}$, wo die eckigen Klammern zeigen, dass die Extreme enthalten sind. Die beiden Intervalle haben den Wert $24{,}3\,\mathrm{cm}$ gemeinsam. Im Intervallmodell sind die beiden Messungen daher kompatibel, auch wenn ihre Zentren unterschiedlich sind. Das Kriterium ist, den Abstand zwischen den Zentren, $24{,}5-24{,}0=0{,}5\,\mathrm{cm}$, mit der Summe der Unsicherheiten, $0{,}3+0{,}2=0{,}5\,\mathrm{cm}$ zu vergleichen, da die Intervalle sich berühren oder überlappen, wenn die Entfernung die Summe nicht überschreitet. Wenn das Verfahren den gleichen Kalibrierfehler in allen Messwerten einführt, können sogar zwei überlappende Intervalle vom wahren Wert weggeschoben werden.
:::

::grafico{linee="23.7,1 24.3,1;24.3,2 24.7,2" segmenti="24.3,0,24.3,2" punti="23.7,1,pieno;24.3,1,pieno;24.3,2,pieno;24.7,2,pieno" etichette="23.66,0.57,23,7;24.26,0.57,24,3;24.64,0.57,24,7" xmin=23.55 xmax=24.85 ymin=-0.25 ymax=2.8 nomi="ℓ (cm),misura" titolo="Die Strecken haben nur den Wert 24,3 cm gemeinsam."}

:::esempio{titolo="Eine Leermessung zeigt die Abweichung"}
Eine stationäre Skala ohne Last liest $3\,\mathrm g$ statt Null. Dieser **Scarto**(Englisch*offset*) ist ein **systemischer Fehler**, der bei jedem Wiegen gleich ist. Die gleiche Skala liest $83\,\mathrm g$ für eine Probe und $115\,\mathrm g$ für eine zweite Probe. Angenommen, der Offset ist **additiv**, das heißt, er fügt der wahren Masse hinzu und konstant über diesen Lastbereich. Um die einzelnen Massen zu schätzen, wird $3\,\mathrm g$ von jeder Lesart abgezogen.
$$
(83-3)\,\mathrm g=80\,\mathrm g,\qquad (115-3)\,\mathrm g=112\,\mathrm g.
$$
Der Massenunterschied ist immer noch $32\,\mathrm g$, wenn die Messwerte direkt verwendet werden, $(115-83)\,\mathrm g=32\,\mathrm g$, weil der übliche Kalibrierbegriff in beiden erscheint und in der Subtraktion absagt. Das wiederholte Wiegen kann die Schätzung des Spreads noch viel verfeinern, während der Mittelwert noch den Offset enthält. Die Schätzung des gemeinsamen Offsets erfordert einen Vergleich der Messwerte mit einer bekannten Referenzmasse, hier Null.
:::

## Fortpflanzung von Messunsicherheiten

:::teorema{#propagazione titolo="Höchstwertabschätzung erster Ordnung"}
Wenn nur die Intervalle von zwei Messungen $x=x_0\pm\Delta x$ und $y=y_0\pm\Delta y$ bekannt sind, mit zentralen Werten $x_0$ und $y_0$, kann eine konservative Marge, also die Worst-Case-Marge, berechnet werden, ohne dass die Fehler stornieren.

In der Summe $z=x+y$ tritt die größte Abweichung von $x_0+y_0$ für zwei Fehler des gleichen Vorzeichens auf, da der größte Wert $(x_0+\Delta x)+(y_0+\Delta y)=(x_0+y_0)+(\Delta x+\Delta y)$ ist. Im Unterschied $x-y$ verwendet der Extremfall stattdessen entgegengesetzte Fehler, da der größte Wert $(x_0+\Delta x)-(y_0-\Delta y)=(x_0-y_0)+(\Delta x+\Delta y)$ ist. In beiden Fällen beträgt die maximale Marge $\Delta x+\Delta y$, so dass die absoluten Unsicherheiten addieren. Wenn die Messungen die gleiche Kalibrierung verwenden und **korrelierte** Fehler aufweisen, d.h. Fehler, die miteinander verbunden sind, kann dieser Link die effektive Marge verringern. Ein für beide Messungen üblicher Offset beispielsweise löscht die Differenz.

Für ein Produkt $A=xy$ wird jede Messung als zentraler Wert plus Fehler, $x=x_0+\delta x$ und $y=y_0+\delta y$ geschrieben. Der Buchstabe $\delta$ (kleinerer Fall "delta") bezeichnet den tatsächlichen Fehler, dessen Absolutwert $\Delta x$ oder $\Delta y$ nicht übersteigt. Erweiterung des Produkts
$$
A=x_0y_0+y_0\,\delta x+x_0\,\delta y+\delta x\,\delta y.
$$
Der Begriff $\delta x\,\delta y$ ist das Produkt zweier kleiner Fehler, also viel kleiner als die anderen. Es wird als **Second-Order**-Begriff bezeichnet und vernachlässigt, weshalb die Schätzung **First-Order** genannt wird. Die Veränderung $A-x_0y_0$ durch $|x_0y_0|$ dividiert, ist die geschätzte relative Marge
$$
\frac{\Delta A}{|A_0|}\simeq\frac{\Delta x}{|x_0|}+\frac{\Delta y}{|y_0|},
$$
wobei $A_0=x_0y_0$ und das Symbol $\simeq$ "etwa gleich" gelesen werden. In einem Produkt, so die relativen Unsicherheiten hinzufügen.

Für einen Quotient $q=\dfrac{x}{y}$, mit $x_0\ne0$ und $|y_0|\gg\Delta y$ (das Symbol $\gg$ wird "viel größer als" gelesen), fügen die beiden relativen Beiträge in der Worst-Case-Schätzung erster Ordnung hinzu. Bei positiven Werten steigt das Verhältnis, wenn der Zähler zunimmt oder der Nenner abnimmt, so dass der schlimmste Fall den größten Zähler mit dem kleinsten Nenner kombiniert. Wenn das Intervall des Nenners Null enthält, kann das Verhältnis so groß werden, wie man will und diese Regel kann kein endliches Intervall geben.
:::

:::esempio{titolo="Von den Extremwerten zur Abschätzung der Dichte"}
$m=(200\pm2)\,\mathrm{g}$ und $V=(80\pm1)\,\mathrm{cm^3}$. Da alle Endpunkte positiv sind, ist die Dichte mit der kleinsten Masse und dem größten Volumen klein und mit der größten Masse und dem kleinsten Volumen groß.
$$
\rho_{\min}=\frac{198}{81}\,\mathrm{g/cm^3}\simeq2{,}444\,\mathrm{g/cm^3},\qquad \rho_{\max}=\frac{202}{79}\,\mathrm{g/cm^3}\simeq2{,}557\,\mathrm{g/cm^3}.
$$
Der Bereich liegt ungefähr bei $2{,}444$ bis $2{,}557\,\mathrm{g/cm^3}$. Die maximale Schätzung in der ersten Reihenfolge beginnt mit dem **Nominalwert**, d. h. mit den zentralen Werten, $\dfrac{200}{80}\,\mathrm{g/cm^3}=2{,}50\,\mathrm{g/cm^3}$ berechnet, und addiert die relativen Unsicherheiten.
$$
\frac{2}{200}+\frac{1}{80}=1\%+1{,}25\%=2{,}25\%.
$$
Die Marge beträgt somit $2{,}25\%$ von $2{,}50\,\mathrm{g/cm^3}$, d. h. etwa $0{,}056\,\mathrm{g/cm^3}$. Die genauen Extreme liegen vom Nennwert $0{,}056$ nach unten und $0{,}057\,\mathrm{g/cm^3}$ nach oben, eine leichte Asymmetrie, die die Schätzung bei der ersten Reihenfolge vernachlässigt.

| Fall | Masse (g) | Volumen (cm³) | Dichte (g/cm³) |
| --- | --- | --- | --- |
| Minimum | 198 | 81 | 2,444 |
| Nenn | 200 | 80 | 2,500 |
| Maximum | 202 | 79 | 2,557 |

In der Abbildung enthält das Rechteck alle möglichen Paaren von Volumen und Masse.

::grafico{poligoni="79,198 81,198 81,202 79,202" punti="81,198,pieno;80,200,pieno;79,202,pieno" etichette="79.09,202.22,Massimo;80.46,197.58,Minimo" xmin=78.5 xmax=82 ymin=197 ymax=203 nomi="V (cm³),m (g)" titolo="Die Extremwerte der Dichte liegen an zwei gegenüberliegenden Ecken des Messrechtecks."}
:::

:::esempio{titolo="Eine kleine Differenz zwischen zwei Längen"}
Zwei Absätze haben Koordinaten entlang einer Achse $(50{,}2\pm0{,}2)\,\mathrm{cm}$ und $(49{,}9\pm0{,}2)\,\mathrm{cm}$. Um die **signierte Distanz** zu schätzen, d.h. die Distanz mit einem Zeichen, das zeigt, welche Marke zuerst kommt, wird die zweite Koordinatenabzug von der ersten. Der mittlere Wert ist $(50{,}2-49{,}9)\,\mathrm{cm}=0{,}3\,\mathrm{cm}$. Wenn nur die beiden Intervalle bekannt sind, kommt das kleinste mögliche Ergebnis von der kleinsten ersten und der größten zweiten und das größte Ergebnis von der größten ersten und der kleinsten zweiten.
$$
d_{\min}=(50{,}0-50{,}1)\,\mathrm{cm}=-0{,}1\,\mathrm{cm},\qquad d_{\max}=(50{,}4-49{,}7)\,\mathrm{cm}=0{,}7\,\mathrm{cm}.
$$
Das Intervall enthält Null, so dass die Messungen nicht die Reihenfolge der Markierungen entlang der Achse bestimmen. Die einzelnen relativen Unsicherheiten liegen unter $1\%$, da $\dfrac{0{,}2}{49{,}9}\simeq0{,}4\%$. Die Differenz $0{,}3\,\mathrm{cm}$ ist jedoch mit der Summe der absoluten Unsicherheiten, $0{,}4\,\mathrm{cm}$, vergleichbar. Wenn die beiden Koordinaten denselben additiven Ursprungsfehler haben, wird dieser Fehler in der Subtraktion abgebrochen, bevor die verbleibende Marge geschätzt wird.
:::

## Komponenten eines Vektors

:::definizione{#componenti titolo="Betrag, Richtung und Orientierung"}
Eine Größe **skalieren** wird durch eine einzige Zahl mit ihrer Einheit beschrieben, wie eine Masse oder ein Zeitintervall. Die Verschiebung ist ein **Vektor**, weil die Richtung der Bewegung zählt, und $5\,\mathrm m$ Norden führen zu einem anderen Punkt von $5\,\mathrm m$ Osten. Ein Vektor wird durch einen Pfeil dargestellt.
- Die **magnitude** ist die Länge des Pfeils und wird mit dem Buchstaben ohne Pfeil geschrieben, $A$ für den Vektor $\vec A$.
- Die **richtung** ist die Gerade, auf der die Bewegung stattfindet.
- Der **sense** ist die Seite, auf die der Pfeil entlang dieser Linie zeigt.

Bei festen kartesischen Achsen senkrecht zueinander wird der Vektor durch seine zwei **Komponenten**$A_x$ und $A_y$, d.h. durch seine**signierten Projektionen** auf die Achsen, angegeben. Die Projektion auf eine Achse ist das Segment zwischen den Füßen der Senkrechten zur Achse, die vom Anfangspunkt und vom Kopf gezogen wird, mit einem Pluszeichen, wenn es in die positive Richtung der Achse zeigt und ein Minuszeichen anders. Bei einem nicht Nullvektor wird der Winkel $\theta$ (der griechische Buchstabe "theta") von der positiven $x$-Achse **gegen den Uhrzeigersinn** gemessen, das heißt, gegenüber den Händen einer Uhr. Die Komponenten sind die Beine eines rechten Dreiecks mit Hypotenuse $A$. Das Cosin eines akuten Winkels ist das angrenzende Bein durch die Hypotenuse geteilt und der Sinus ist das entgegengesetzte Bein durch die Hypotenuse geteilt, so dass die ersten beiden Formeln halten; das dritte ist Pythagoras' Satz.
$$
A_x=A\cos\theta,\qquad A_y=A\sin\theta,\qquad A=\sqrt{A_x^2+A_y^2}.
$$
Jenseits von $90^\circ$ Sinus und Kosinus kann negativ sein und das Vorzeichen der Komponenten geben, wie in $\cos120^\circ=-\dfrac12$.

Die Komponenten haben die gleichen Einheiten wie die Größe. Eine negative Komponente weist gegenüber der positiven Richtung ihrer Achse. Die Zeichen der Komponenten zeigen, in welche der vier **Quadranten** der Pfeil zeigt, nummeriert gegen den Uhrzeigersinn ab der rechten oberen Ecke. Wenn die Komponenten $-3\,\mathrm{m}$ und $4\,\mathrm{m}$ sind, ist die Größe $\sqrt{(-3)^2+4^2}\,\mathrm m=\sqrt{25}\,\mathrm m=5\,\mathrm{m}$ und der Vektor zeigt in den zweiten Quadranten. Der akute Referenzwinkel $\alpha$ ("alpha") zwischen Pfeil und Achse $x$ erfüllt $\tan\alpha=\dfrac43$, wobei Tangente der entgegengesetzte Katheter ist, der durch den angrenzenden Katheter geteilt wird, also $\alpha\simeq53{,}1^\circ$. Der Pfeil zeigt nach links, also ist der Winkel, der auf die positive Halbachse $x$ Bezug nimmt, $180^\circ-\alpha$, d.h. etwa $126{,}9^\circ$.

Ein **freier Träger** wird nur durch Modul, Richtung und Richtung identifiziert, so dass der Anfangspunkt seines Pfeils bewegt wird, ohne dass die Länge und Ausrichtung des Pfeils verändert wird. Bei einer Verschiebung von $P=(x_1,y_1)$ bis $Q=(x_2,y_2)$ werden die Koordinaten in der Reihenfolge endgültig minus initial subtrahiert, was $\overrightarrow{PQ}=(x_2-x_1,\;y_2-y_1)$ ergibt. Die umgekehrte Verschiebung verändert die Zeichen beider Komponenten. Die Größe bleibt gleich.
:::

::grafico{vettori="0,0,-3,4,A" segmenti="-3,0,-3,4;0,4,-3,4" xmin=-5 xmax=4 ymin=-1 ymax=5.5 nomi="x (m),y (m)" uguale=1 titolo="Der Vektor hat eine negative waagerechte und eine positive senkrechte Komponente."}

:::osservazione{#assi-ruotati titolo="Gedrehte Achsen"}
Wenn die neue $x'$-Achse (beim Lesen "x prime") einen Winkel $\phi$ (der griechische Buchstabe "phi") mit der ursprünglichen $x$-Achse, gemessen gegen den Uhrzeigersinn, bildet, findet sich die neue Horizontalkomponente, indem der Vektor auf $x'$ projiziert wird. Zum Beispiel, der Vektor $(5,0)\,\mathrm{N}$, wobei $\mathrm N$ ist die neue, die Einheit der Kraft, hat Komponenten $(0,-5)\,\mathrm{N}$ nach einer Drehung der Achsen von $90^\circ$. $x'$ Punkte entlang der alten $y$, senkrecht zum Vektor, und $y'$ Punkte gegenüber der alten $x$. Sein Betrag bleibt $5\,\mathrm{N}$. Für eine schiefe Ebene wird die $x'$-Achse parallel zur Ebene gewählt, weil dann eine Komponente parallel zur **Konstraint**, d.h. der Oberfläche, auf der sich der Körper bewegt, und die Berechnungen einfacher werden.

Ein **Verser** ist ein Vektor des Betrags $1$, das nur eine Richtung und eine Verse anzeigt. Die Einheitsvektoren der neuen Achsen haben in den Originalachsen Komponenten $(\cos\phi,\sin\phi)$ und $(-\sin\phi,\cos\phi)$. Die neue Projektion ist das **dot Produkt** des Vektors mit dem Einheitsvektor, d.h. die Summe der Produkte entsprechender Komponenten.

$$
\begin{aligned}
A_{x'}&=A_x\cos\phi+A_y\sin\phi\\[6pt]
A_{y'}&=-A_x\sin\phi+A_y\cos\phi.
\end{aligned}
$$

Eine Drehung der Achsen in **stündlicher Richtung** entspricht einem Winkel $\phi$ negativ. Für $\phi=-90^\circ$ haben wir $\cos\phi=0$ und $\sin\phi=-1$, also $A_{x'}=-A_y$ und $A_{y'}=A_x$. Der Vektor $(5,-12)\,\mathrm N$ wird zum Beispiel $(12,5)\,\mathrm N$.

Für $\vec A=(0,5)\,\mathrm m$ und eine Rotation der Achsen mit $\cos\phi=\dfrac45$ und $\sin\phi=\dfrac35$, d.h. $\phi\simeq36{,}9^\circ$, geben die Formeln
$$
A_{x'}=0\cdot\frac45+5\cdot\frac35=3\,\mathrm m,\qquad A_{y'}=-0\cdot\frac35+5\cdot\frac45=4\,\mathrm m.
$$
Die Abbildung zeigt die beiden Projektionen auf die geneigten Achsen.

::grafico{vettori="0,0,0,5,A" segmenti="0,5,2.4,1.8;0,5,-2.4,3.2" punti="2.4,1.8,pieno;-2.4,3.2,pieno" riferimento="0,0,36.8699,4.6,x′,y′" xmin=-4 xmax=5 ymin=-1 ymax=6 nomi="x (m),y (m)" uguale=1 titolo="Die beiden gestrichelten Hilfslinien stehen senkrecht auf den jeweiligen gedrehten Achsen."}
:::

:::esempio{titolo="Achsenwechsel in der Ebene"}
Ein Vektor $\vec A=(6,8)\,\mathrm m$ hat den Betrag $\sqrt{6^2+8^2}\,\mathrm m=\sqrt{100}\,\mathrm m=10\,\mathrm m$. Die Achsen sind gegen den Uhrzeigersinn $90^\circ$ gedreht. Die neue positive $x'$ Richtung zeigt entlang der alten $y$ Richtung, also $A_{x'}=8\,\mathrm m$. Die neue positive $y'$ Richtung zeigt gegenüber der alten $x$ Richtung, also $A_{y'}=-6\,\mathrm m$. Die Beträge der Projektionen werden getauscht, während die Zeichen von den Richtungen der neuen Achsen abhängen. Um das Ergebnis zu überprüfen, berechnet man $\sqrt{8^2+(-6)^2}\,\mathrm m=10\,\mathrm m$. Die Drehung des Pfeils um $90^\circ$ gegen den Uhrzeigersinn mit den fixierten Achsen würde stattdessen Komponenten $(-8,6)\,\mathrm m$ geben. Die beiden Operationen beschreiben verschiedene geometrische Situationen, denn in der ersten ändern sich die Achsen und in der zweiten ändert sich der Vektor.
:::

## Summen und Produkte

:::teorema{#operazioni titolo="Vektorrechnung"}
In **head-to-tail** wird die zweite Verschiebung an der Stelle begonnen, wo die erste endet. Der **resultant** $\vec R=\vec A+\vec B$ verläuft vom Startschwanz zum Endkopf, und seine Komponenten werden durch Hinzufügen von Achsen nach Achsen gefunden.
$$
R_x=A_x+B_x,\qquad R_y=A_y+B_y.
$$
Für $\vec A=(3,1)\,\mathrm{m}$ und $\vec B=(-1,3)\,\mathrm{m}$ ist $\vec R=(3-1,\;1+3)\,\mathrm m=(2,4)\,\mathrm{m}$, also $R=\sqrt{2^2+4^2}\,\mathrm{m}=\sqrt{20}\,\mathrm{m}\simeq4{,}47\,\mathrm m$. Die Größe des resultierenden Wertes darf die Summe der Größen nicht überschreiten, d. h. die Länge des Pfades entlang der beiden Segmente. Die Größe ist $A+B$, wenn die Vektoren parallel mit dem gleichen Sinne sind (**in der gleichen Richtung**), und sie ist klein, gleich der Differenz der Größen, wenn sie parallel mit entgegengesetzten Sinnen (**in entgegengesetzten Richtungen**).

Das **dot-Produkt** von zwei Vektoren ist eine Zahl. In einer **orthonormalen**-Ebene, d. h. mit senkrechten Achsen und derselben Einheit auf beiden, wird sie berechnet, indem die Komponenten auf derselben Achse multipliziert und die Produkte hinzugefügt werden, und sie entspricht auch dem Produkt der Größen und des Kosinus des Winkels $\theta$ zwischen den beiden Vektoren.
$$
\vec A\cdot\vec B=A_x B_x+A_y B_y=AB\cos\theta.
$$
Zum Beispiel haben die Vektoren $(-3,4)$ und $(4,3)$ in der zweiten Abbildung Punkt Produkt $(-3)\cdot4+4\cdot3=0$. Wenn $\vec B$ ungleich Null ist, gibt die Division durch $B$ die signierte Projektion von $\vec A$ entlang $\vec B$, das heißt, $A\cos\theta$. Bei nicht-Null-Vektoren sind die Größen positiv, so dass das Vorzeichen des Produkts ist, dass von $\cos\theta$. Das Produkt ist positiv, wenn der enthaltene Winkel weniger als $90^\circ$ ist, Null im rechten Winkel (perpendicular vectors) und negativ, wenn der Winkel größer als $90^\circ$. Der Nullvektor hat auch Nullpunktprodukt mit jedem Vektor, aber sein Winkel mit einer anderen Richtung ist nicht definiert. Das Skalarprodukt gibt auch die Größe des resultierenden, weil $R^2=\vec R\cdot\vec R=A^2+B^2+2\vec A\cdot\vec B=A^2+B^2+2AB\cos\theta$. Bei senkrechten Vektoren ist der letzte Term Null und Pythagoras' Satz wird wiederhergestellt.

In einem **rechtshänder** System, mit $x$ nach rechts und $y$ nach oben, kommt die $z$-Achse aus der Seite zum Betrachter. In der $xy$ Ebene ist das **Cross Produkt** $\vec A\times\vec B$ ein Vektor entlang $z$, mit Komponente
$$
(\vec A\times\vec B)_z=A_x B_y-A_y B_x.
$$
Die **rechte Regel** bestimmt ihre Ausrichtung. Wenn die Finger der rechten Hand von $\vec A$ auf $\vec B$ locken, zeigt der Daumen entlang des Produkts, so ist die Komponente positiv, wenn die Drehung von $\vec A$ auf $\vec B$ ist gegen den Uhrzeigersinn. Die Größe des Produkts ist $AB|\sin\theta|$. Wenn die beiden Vektoren Längen repräsentieren, ist es der Bereich des Parallelogramms, der die beiden Vektoren als Seiten hat. Dies folgt, weil $B|\sin\theta|$ die Höhe über Basis $A$ ist. Das Skalarprodukt nutzt die parallele Projektion $B\cos\theta$. Die Querkomponente $B\sin\theta$ erscheint im Kreuzprodukt und in der Berechnung von **torque**, die den Dreheffekt der Kraft misst. Zwei parallele Vektoren haben Null-Kreuzprodukt, denn für sie $\sin\theta=0$.
:::

::grafico{vettori="0,0,3,1,A;3,1,2,4,B;0,0,2,4,R" xmin=-1 xmax=5 ymin=-1 ymax=5 nomi="x (m),y (m)" uguale=1 titolo="Die Resultierende verbindet den Ursprung mit der letzten Pfeilspitze"}

::grafico{vettori="0,0,-3,4,A;0,0,4,3,B" xmin=-5 xmax=5 ymin=-1 ymax=5 uguale=1 titolo="Die Vektoren stehen senkrecht aufeinander, weil ihr Skalarprodukt null ist"}

:::esempio{#proiezione-orientata titolo="Negative Projektion und Arbeit"}
Das **Arbeit** $W$, das durch eine konstante Kraft während einer Verschiebung durchgeführt wird, ist das Skalarprodukt $W=\vec F\cdot\vec s$. Es wird in Joule gemessen, mit $1\,\mathrm J=1\,\mathrm N\cdot\mathrm m$. Eine Kraft $\vec F=(-2,5)\,\mathrm{N}$ wirkt während einer Verschiebung $\vec s=(3,0)\,\mathrm{m}$. Das Produkt ist wert
$$
\vec F\cdot\vec s=(-2)\cdot3+5\cdot0=-6\,\mathrm{J}.
$$
Da $s=3\,\mathrm m$ ist die Projektion der Kraft entlang der Verschiebung $\dfrac{\vec F\cdot\vec s}{s}=\dfrac{-6}{3}\,\mathrm N=-2\,\mathrm{N}$. Die Vertikalkomponente kann andere Aspekte der Bewegung beeinflussen, aber trägt hier keine Arbeit bei, weil es keine vertikale Verschiebung gibt. Das negative Vorzeichen zeigt an, dass die Kraft eine Projektion hat, die der Verschiebung entgegengesetzt ist.

::grafico{vettori="0,0,-2,5,F;0,0,-2,0,Fₓ" segmenti="-2,0,-2,5" etichette="0.42,0.6,verso di s →" xmin=-3 xmax=4 ymin=-1 ymax=6 nomi="Fₓ (N),Fᵧ (N)" uguale=1 titolo="Die positive waagerechte Halbachse zeigt in Richtung von s. Die Projektion der Kraft zeigt nach links."}
:::

:::esempio{titolo="Fläche und Reihenfolge der Vektoren"}
Mit $\vec A=(3,0)\,\mathrm m$ und $\vec B=(1,2)\,\mathrm m$ erhält man
$$
(\vec A\times\vec B)_z=(3\cdot2-0\cdot1)\,\mathrm{m^2}=+6\,\mathrm{m^2}.
$$
Die Komponente ist positiv, da die Kurve von $\vec A$ auf $\vec B$ gegen den Uhrzeigersinn ist. Umkehren der Bestellung ändert die Komponente auf $(\vec B\times\vec A)_z=(1\cdot0-2\cdot3)\,\mathrm{m^2}=-6\,\mathrm{m^2}$. Die geometrische Fläche bleibt $6\,\mathrm{m^2}$, weil sie die Größe verwendet, und entspricht der Basis $3\,\mathrm m$ mal die Höhe $2\,\mathrm m$ in der Abbildung.

::grafico{poligoni="0,0 3,0 4,2 1,2" vettori="0,0,3,0,A;0,0,1,2,B" segmenti="1,0,1,2" xmin=-1 xmax=5 ymin=-1 ymax=3.8 nomi="x (m),y (m)" uguale=1 titolo="Die Grundseite von 3 m und die Höhe von 2 m ergeben einen Flächeninhalt von 6 m²."}
:::
