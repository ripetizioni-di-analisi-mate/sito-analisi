---
titolo: "Maßeinheiten und Umrechnung"
sommario: "Einheiten lesen, einfache und zusammengesetzte Maßeinheiten umrechnen und physikalische Formeln prüfen."
---

## Größen, Messwerte und Einheiten

:::definizione{#grandezze titolo="Größe, Zahlenwert und Einheit"}
Eine **Größe** ist eine Eigenschaft, die man durch eine Messung erfassen möchte, etwa die Länge eines Reagenzglases oder die Masse einer Probe. Die **Einheit** ist der Vergleichsmaßstab für diese Eigenschaft. In der Schreibweise $\ell=2\,\mathrm{m}$ steht $\ell$ für die Länge, $2$ für den Zahlenwert und $\mathrm{m}$ für das Einheitenzeichen des Meters. Dieselbe Länge lässt sich auch als $200\,\mathrm{cm}$ angeben. Ein Zentimeter ist ein Hundertstel Meter. Deshalb benötigt man für dieselbe Länge hundertmal so viele Zentimeter wie Meter.

Das **Internationale Einheitensystem** (SI) legt gemeinsame Standards fest. In den Übungen in diesem Kapitel verwenden wir den Meter für Länge, das Kilogramm für Masse, das zweite für Zeit und den Mol für Stoffmenge. Andere Einheiten werden daraus abgeleitet. Der Meter pro Sekunde drückt eine Länge aus, die durch eine Zeit geteilt ist. Der Kubikmeter drückt das Produkt von drei Längen aus.
:::

:::esempio{titolo="Strecken mit unterschiedlichen Maßeinheiten addieren"}
Zwei aufeinander folgende Abschnitte eines Rohres messen $1{,}8\,\mathrm{m}$ und $45\,\mathrm{cm}$. Bestimmen Sie die Gesamtlänge in Metern. Da ein Zentimeter einen Zentimeter Meter wert ist, misst der zweite Abschnitt $0{,}45\,\mathrm{m}$.
$$
\begin{aligned}
45\,\mathrm{cm}&=45\cdot10^{-2}\,\mathrm{m}\\[6pt]
&=0{,}45\,\mathrm{m}\\[6pt]
\ell_{\mathrm{tot}}&=1{,}8\,\mathrm{m}+0{,}45\,\mathrm{m}\\[6pt]
&=2{,}25\,\mathrm{m}.
\end{aligned}
$$
Die Längen können auch in Zentimetern hinzugefügt werden. Der erste Abschnitt misst $180\,\mathrm{cm}$, also ist die Summe $225\,\mathrm{cm}$. Die beiden Ergebnisse sind äquivalent. Die Umrechnung von einem Formular in das andere ermöglicht eine Überprüfung der Berechnung.
:::

:::osservazione{titolo="Einheiten für die Rechnung wählen"}
Bevor Sie ein Problem einrichten, identifizieren Sie die für das Ergebnis erforderliche Einheit. Um die zurückgelegte Strecke mit einer Geschwindigkeit zu finden, die in Metern pro Sekunde ausgedrückt wird, verwenden Sie eine Zeit in Sekunden, um Meter direkt zu erhalten. Bei der Berechnung einer Konzentration in Mol pro Liter ist es praktisch, Volumen in Liter auszudrücken. Die Einheit des Ergebnisses ergibt sich jeweils aus den auf den Einheiten der angegebenen Mengen durchgeführten Messungen.

Die Notation ist fallsensibel. Das Symbol $\mathrm{m}$ steht für den Zähler, wenn er als Einheit verwendet wird, und für das Präfix Milli, wenn es einer Einheit vorangeht, wie in $\mathrm{mL}$. Das Symbol $\mathrm{L}$ steht für den Liter. In einer Formel kann der kursive Buchstabe $m$ Masse darstellen. Der Kontext und der für das Einheitssymbol verwendete aufrechte Typ unterscheiden es vom Mengensymbol.
:::

:::esempio{titolo="Gleiche Entfernungen mit unterschiedlicher Genauigkeit"}
Eine Zeile, die auf einen Zentimeter graduiert wird, ergibt $\ell=2{,}00\,\mathrm{m}$, d. h. eine Messung, die bis zum Zentimeter ausgedrückt wird. Eine zweite Bemerkung, die als $2{,}0\,\mathrm{m}$ ausgedrückt wird, ist der Dezimeter. Die zentralen Werte stimmen überein, aber die Genauigkeiten unterscheiden sich. Um beide in Zentimetern zurückzubringen, ohne diese Unterscheidung zu verlieren, können Sie $2{,}00\cdot10^2\,\mathrm{cm}$ bzw. $2{,}0\cdot10^2\,\mathrm{cm}$ schreiben. Die Kräfte von zehn zeigen die Änderung der Einheit, und die Ziffern vor der Potenz behalten die Informationen über die Messung. Bei Problemen mit idealisierten Daten, wenn die experimentelle Präzision außerhalb des Problems liegt, kann der numerische Wert als exakt behandelt werden.
:::

## Einheitenvorsätze und Umrechnungsfaktoren

:::definizione{#prefissi titolo="Dezimalvorsätze"}
Ein **Präfix** multipliziert die Einheit mit einer Potenz von zehn. Das Präfix Kilo, Symbol $\mathrm{k}$, bedeutet $10^3$. Die Präfixe Dezi und Centi mit den Symbolen $\mathrm{d}$ und $\mathrm{c}$, bezeichnen $10^{-1}$ bzw. $10^{-2}$. Milli, Micro und Nano, mit Symbolen $\mathrm{m}$, $\mu$, und $\mathrm{n}$, bezeichnen $10^{-3}$, $10^{-6}$ und $10^{-9}$. $1\,\mu\mathrm{m}$ ist $10^{-6}\,\mathrm{m}$, $1\,\mathrm{nm}$ $10^{-9}\,\mathrm{m}$. Auf der unten stehenden Skala entspricht ein Unterschied von drei im Exponenten einem Faktor von tausend.

::grafico{assi=0 uguale=1 xmin=-10.5 xmax=4.7 ymin=-1.6 ymax=1.6 vettori="-10,0,4,0" linee="-9,-0.2 -9,0.2;-6,-0.2 -6,0.2;-3,-0.2 -3,0.2;0,-0.2 0,0.2;3,-0.2 3,0.2" etichette="-9,0.7,nm;-6,0.7,µm;-3,0.7,mm;0,0.7,m;3,0.7,km;-9,-0.65,−9;-6,-0.65,−6;-3,-0.65,−3;0,-0.65,0;3,-0.65,3" titolo="Die waagerechte Achse zeigt den Exponenten der Zehnerpotenz bezogen auf den Meter."}
:::

:::definizione{#fattori-conversione titolo="Verhältnis gleichwertiger Maßangaben"}
Ein **Umrechnungsfaktor** ist das Verhältnis zwischen zwei gleichwertigen Schriften gleicher Größe. Da $1\,\mathrm{m}=100\,\mathrm{cm}$ sind beide der folgenden Verhältnisse gleich eins
$$
\frac{1\,\mathrm{m}}{100\,\mathrm{cm}}=1,
\qquad
\frac{100\,\mathrm{cm}}{1\,\mathrm{m}}=1.
$$
Die Multiplikation einer Messung durch beides erhält ihren physikalischen Wert. Welche Art und Weise das Verhältnis zu schreiben, hängt von der Starteinheit ab. Um eine in Zentimetern ausgedrückte Länge zu konvertieren, setzen Sie Zentimeter in den Nenner des Verhältnisses, so dass sie die Zentimeter in der Messung absetzen. Meter bleiben im Zähler und sind die Einheit des Ergebnisses.
:::

:::esempio{titolo="Von Mikrometern zu Nanometern"}
Eine Faser hat $2{,}4\,\mu\mathrm{m}$ Durchmesser. Da die beiden Präfixe $10^{-6}$ und $10^{-9}$ entsprechen, entspricht ein Mikrometer $10^3$ Nanometer.
$$
\begin{aligned}
d&=2{,}4\,\mu\mathrm{m}\cdot
\frac{10^3\,\mathrm{nm}}{1\,\mu\mathrm{m}}\\[6pt]
&=2400\,\mathrm{nm}.
\end{aligned}
$$
Das Nanometer ist die kleinere Einheit, so dass mehr Nanometer benötigt werden, um den Durchmesser auszudrücken. Dieser Vergleich ermöglicht eine schnelle Überprüfung der Richtung der Konvertierung. Die Rückübertragung von $2400\,\mathrm{nm}$ in Metern ergibt $2{,}4\cdot10^{-6}\,\mathrm{m}$, der gleiche Wert in Metern wie die ursprüngliche Messung.
:::

:::attenzione
Die durch Präfixe dargestellten Faktoren sind exakt. Die Präzision einer Messung wird noch durch das Instrument bestimmt. Eine Länge, gemessen als $2{,}4\,\mu\mathrm{m}$, behält zwei signifikante Ziffern auch nach der Umrechnung. Das Schreiben $2{,}4\cdot10^3\,\mathrm{nm}$ macht diese Information ausdrücklich. Der Ausdruck $2400\,\mathrm{nm}$ gibt den gleichen Wert an, aber seine nachlaufenden Nullen lassen die Präzision mehrdeutig.
:::

:::osservazione{titolo="Umrechnungen mit Verschiebung des Nullpunkts"}
Multiplikative Faktoren gelten für Einheiten, die sich durch einen Skalenfaktor unterscheiden. Bei der Umwandlung einer Temperatur von Grad Celsius zu Kelvins ändert sich auch der Nullpunkt. Wenn $t_{\mathrm{C}}$ den Wert in Grad Celsius und $T_{\mathrm{K}}$ den Wert in Kelvin angibt, ist er $T_{\mathrm{K}}=t_{\mathrm{C}}+273{,}15$ wert. Zum Beispiel, $20\,{}^\circ\mathrm{C}$ entsprechen $293{,}15\,\mathrm{K}$. Für einen Temperaturunterschied stoppt der konstante Term, wenn die beiden Werte subtrahiert werden. Von $20$ auf $35\,{}^\circ\mathrm{C}$ zu gehen, gibt eine Änderung von $15\,\mathrm{K}$. Gasprobleme verwenden absolute Temperatur, so dass der Wert, um in diesen Berechnungen zu ersetzen, der in Kelvins ist.
:::

## Flächen, Volumina und Hohlmaße

:::osservazione{#aree-volumi titolo="Quadrat und dritte Potenz des linearen Umrechnungsfaktors"}
Die Fläche eines Rechtecks ist das Produkt seiner Basis und Höhe. Wenn beide in Zentimetern ausgedrückt werden, ergibt sich ein Quadratzentimeter. Um in Quadratmeter umzuwandeln, führt jede Länge einen Faktor von $10^{-2}$ ein. Der Gesamtfaktor ist daher $10^{-4}$. Das Volumen einer rechteckigen Box hat drei Längen, so dass der Gesamtfaktor $10^{-6}$ ist.
$$
\begin{aligned}
1\,\mathrm{cm^2}&=(10^{-2}\,\mathrm{m})^2
=10^{-4}\,\mathrm{m^2}\\[6pt]
1\,\mathrm{cm^3}&=(10^{-2}\,\mathrm{m})^3
=10^{-6}\,\mathrm{m^3}.
\end{aligned}
$$
Das Quadrat in der Figur hat Seitenlänge $1\,\mathrm{dm}$. Jede Seite umfasst zehn ein Zentimeter große Intervalle, so dass das Raster $10\cdot10$ kleine Quadrate enthält. Ein Würfel von derselben Seitenlänge enthält zehn solcher Schichten, die übereinander gestapelt werden, jeweils einen Zentimeter dick. Der Würfel enthält daher tausend kleine Würfel, die jeweils ein Volumen von einem Kubikzentimeter haben.

::grafico{uguale=1 xmin=-1 xmax=12.5 ymin=-1 ymax=12.5 nomi="x,y (cm)" linee="0,0 10,0 10,10 0,10 0,0" segmenti="1,0,1,10;2,0,2,10;3,0,3,10;4,0,4,10;5,0,5,10;6,0,6,10;7,0,7,10;8,0,8,10;9,0,9,10;0,1,10,1;0,2,10,2;0,3,10,3;0,4,10,4;0,5,10,5;0,6,10,6;0,7,10,7;0,8,10,8;0,9,10,9" poligoni="0,0 1,0 1,1 0,1" titolo="Die Abstände auf beiden Achsen sind in Zentimetern angegeben. Das Quadrat mit $1\,\mathrm{dm^2}$ enthält hundert kleine Quadrate mit je $1\,\mathrm{cm^2}$."}

::grafico{assi=0 uguale=1 xmin=-0.9 xmax=6.6 ymin=-0.7 ymax=5.3 linee="0,0 4,0 4,4 0,4 0,0;4,0 5.2,0.8 5.2,4.8 1.2,4.8 0,4;4,4 5.2,4.8;0,0.4 4,0.4 5.2,1.2" poligoni="0,0 4,0 4,0.4 0,0.4;4,0 5.2,0.8 5.2,1.2 4,0.4" etichette="2,-0.35,10 cm;5.65,2.85,10 cm" titolo="Der Streifen zeigt schematisch eine Schicht des Würfels mit der Grundfläche $100\,\mathrm{cm^2}$ und der Dicke $1\,\mathrm{cm}$."}
:::

:::definizione{#litri titolo="Liter, Milliliter und Kubikeinheiten"}
Ein **liter** entspricht einem Kubikdezimeter. Da ein Dezimeter $10^{-1}\,\mathrm{m}$ entspricht, entspricht ein Liter $10^{-3}\,\mathrm{m^3}$. Ein Milliliter ist ein Tausendstel Liter und entspricht $10^{-6}\,\mathrm{m^3}$. Das ist auch das Volumen von einem Kubikzentimeter.
$$
1\,\mathrm{L}=1\,\mathrm{dm^3}=10^{-3}\,\mathrm{m^3},
\qquad
1\,\mathrm{mL}=1\,\mathrm{cm^3}.
$$
Der Liter wird für die Verwendung mit dem SI akzeptiert. Es ist praktisch im Labor und in Problemen mit Lösungen. Der Kubikmeter ist in Formeln, wo Längen in Meter ausgedrückt werden, bequem.
:::

:::esempio{titolo="Volumen eines Behälters in Millilitern"}
Ein rechteckiger Behälter hat die Innenmaße $8\,\mathrm{cm}$, $5\,\mathrm{cm}$, und $3\,\mathrm{cm}$. Sein internes Volumen ist
$$
V=8\cdot5\cdot3\,\mathrm{cm^3}=120\,\mathrm{cm^3}.
$$
Jeder Kubikzentimeter entspricht einem Milliliter, so dass die Kapazität $120\,\mathrm{mL}$ ist. In Kubikmetern ist das gleiche Volumen $1{,}20\cdot10^{-4}\,\mathrm{m^3}$. Die Innenmaße werden verwendet, weil die Kapazität den für Flüssigkeit verfügbaren Raum bezeichnet. Die Dicke der Wände ist von der Berechnung ausgeschlossen.
:::

:::esempio{titolo="Fläche bei Seitenangaben in unterschiedlichen Einheiten"}
Eine rechteckige Platte hat Basis $0{,}4\,\mathrm{m}$ und Höhe $50\,\mathrm{cm}$. Um die Fläche in Quadratmetern zu berechnen, drücken Sie beide Seiten in Metern aus. Es ist $50\,\mathrm{cm}=0{,}50\,\mathrm{m}$, also ist die Fläche $0{,}20\,\mathrm{m^2}$. Alternativ kann die erste Seite in Zentimeter umgewandelt werden. Die Seiten sind dann $40\,\mathrm{cm}$ und $50\,\mathrm{cm}$ und die Fläche ist $2000\,\mathrm{cm^2}$. Denn ein Quadratmeter enthält zehntausend Quadratzentimeter $2000\,\mathrm{cm^2}$ Ich bin noch immer $0{,}20\,\mathrm{m^2}$. Diese beiden Methoden illustrieren den Unterschied zwischen der Umrechnung jeder Länge und der Umwandlung der Fläche nach der Berechnung.
:::

::::teorema{#potenze-unita titolo="Umrechnung einer potenzierten Einheit"}
$u$ und $u'$ werden zwei Einheiten für die gleiche Menge, bezogen auf $1\,u=k\,u'$ mit $k>0$. Dann für jede positive ganze Zahl $n$,
$$
1\,u^n=k^n\,u'^n.
$$
Die Sache $n=2$ gilt für Flächen und $n=3$ für Bände. Zum Beispiel haben wir seit $1\,\mathrm{mm}=10^{-3}\,\mathrm{m}$ $1\,\mathrm{mm^3}=(10^{-3})^3\,\mathrm{m^3}=10^{-9}\,\mathrm{m^3}$. Ein Rückgang des Volumens $50\,\mathrm{mm^3}$ nimmt daher $50\cdot10^{-9}\,\mathrm{m^3}=5\cdot10^{-8}\,\mathrm{m^3}$ ein. Mit $n=3$ und $k=10$ erhalten wir auch $1\,\mathrm{m^3}=10^3\,\mathrm{dm^3}=10^3\,\mathrm{L}$.

:::dimostrazione
Das Symbol $u^n$ bezeichnet das Produkt aus $n$ Faktoren, die jeweils $u$ entsprechen. Die Substitution der Gleichheit $1\,u=k\,u'$ in jeden Faktor ergibt
$$
1\,u^n=\underbrace{(k\,u')\cdot(k\,u')\cdots(k\,u')}_{n\ \text{Faktoren}}.
$$
Multiplikation ist komutativ und assoziativ, so dass die numerischen Faktoren und die Einheiten getrennt gruppiert werden können. Das Produkt der Zahlen ist $k^n$ und das Produkt der Einheiten ist $u'^n$, also $1\,u^n=k^n\,u'^n$.
:::
::::

## Geschwindigkeit, Dichte und Volumenstrom

:::osservazione{#composte titolo="Umrechnung eines Einheitenquotienten"}
Die mittlere Geschwindigkeit ist die Verschiebung in diese Richtung, geteilt durch die verstrichene Zeit. Die mittlere Dichte ist die Masse geteilt durch das belegte Volumen. Der durchschnittliche Volumenstrom ist das Volumen, das durch einen Querschnitt geteilt durch das Zeitintervall verläuft. In allen drei Fällen hat die Einheit einen Zähler und einen Nenner.

Wenn Sie die Einheit im Nenner ändern, schreiben Sie den Faktor so, dass der ursprüngliche Nenner absagt. Für eine Geschwindigkeit in Kilometer pro Stunde, multiplizieren mit $1000\,\mathrm{m}$ dividiert durch $1\,\mathrm{km}$ und $1\,\mathrm{h}$ dividiert durch $3600\,\mathrm{s}$. Die Kilometer und Stunden dann absagen.
$$
\begin{aligned}
36\,\mathrm{km/h}
&=36\,\frac{\mathrm{km}}{\mathrm{h}}\cdot
\frac{1000\,\mathrm{m}}{1\,\mathrm{km}}\cdot
\frac{1\,\mathrm{h}}{3600\,\mathrm{s}}\\[6pt]
&=10\,\mathrm{m/s}.
\end{aligned}
$$
Bei einer bestimmten Geschwindigkeit ist die in einer Stunde zurückgelegte Strecke größer als die in einer Sekunde zurückgelegte Strecke. Die Meter sind jedoch kleiner als Kilometer. Der endgültige numerische Wert hängt von beiden Faktoren ab, so dass der Vergleich der Zeiteinheiten allein nicht ausreicht.
:::

:::esempio{titolo="Dichte bei Masse in Gramm und Volumen in Millilitern"}
Eine homogene Probe mit einem Volumen von $30\,\mathrm{mL}$ hat eine Masse von $24\,\mathrm{g}$. Errechnen Sie zunächst seine Dichte in Gramm pro Kubikzentimeter, seit $30\,\mathrm{mL}=30\,\mathrm{cm^3}$.
$$
\begin{aligned}
\rho&=\frac{24\,\mathrm{g}}{30\,\mathrm{cm^3}}\\[6pt]
&=0{,}8\,\mathrm{g/cm^3}\\[6pt]
&=0{,}8\cdot\frac{10^{-3}\,\mathrm{kg}}{10^{-6}\,\mathrm{m^3}}
=800\,\mathrm{kg/m^3}.
\end{aligned}
$$
Das Verhältnis hat dieselbe Bedeutung, wenn die beiden Messungen von Anfang an in Kilogramm und Kubikmetern ausgedrückt werden. Bei Proben desselben homogenen Stoffes unter gleichen Bedingungen sind Masse und Volumen direkt proportional. Die Steigung in der Abbildung ist das Verhältnis von Masse in Gramm zu Volumen in Milliliter.

::grafico{f="0.8*x" xmin=0 xmax=51 ymin=0 ymax=46 nomi=",m (g)" punti="30,24" segmenti="0,24,30,24;30,0,30,24" etichette="48.9,-3.7,V;32,22,24 g" titolo="Das Volumen $V$ ist in Millilitern angegeben. Der Punkt mit $V=30\,\mathrm{mL}$ entspricht einer Masse von $24\,\mathrm{g}$. Die Steigung gibt die Dichte an."}
:::

:::esempio{titolo="Mittlerer Volumenstrom aus einer Auffangmessung"}
In $20\,\mathrm{s}$ sammelt ein Behälter $500\,\mathrm{mL}$ Flüssigkeit. Der durchschnittliche Durchfluss wird über das gleiche Sammelintervall berechnet.
$$
\begin{aligned}
Q&=\frac{500\cdot10^{-6}\,\mathrm{m^3}}{20\,\mathrm{s}}\\[6pt]
&=2{,}5\cdot10^{-5}\,\mathrm{m^3/s}.
\end{aligned}
$$
Das Gesamtvolumen und die Sammelzeit reichen aus, um den Durchschnitt zu finden. Um festzustellen, ob der Durchfluss konstant war, müssen wir wissen, wie viel Flüssigkeit während jedes Teilintervalls durchlief. Die Umrechnung der Einheiten erhält die Bedeutung des Mittelwertes, auch wenn der Durchfluss variiert.
:::

:::osservazione{titolo="Quotienten mit unterschiedlichen Zeiteinheiten"}
Ein Wert in Meter pro Minute kann in Zentimeter pro Sekunde umgewandelt werden, indem man mit hundert multipliziert und durch sechzig geteilt wird. Zum Beispiel entspricht die Bewegung bei $3\,\mathrm{m/min}$ $300\,\mathrm{cm}$ pro Minute, oder $5\,\mathrm{cm/s}$. Das gleiche Verfahren gilt für einen Durchfluss in Litern pro Minute. Ein Strom von $6\,\mathrm{L/min}$ entspricht $0{,}1\,\mathrm{L/s}$, d. h. $10^{-4}\,\mathrm{m^3/s}$. Ein Zwischenschritt in Litern pro Sekunde hilft, die Zeitumwandlung von der Volumenumwandlung zu unterscheiden.
:::

## Massen- und Stoffmengenkonzentration

:::definizione{#concentrazione titolo="Gelöster Stoff pro Endvolumen der Lösung"}
Eine Lösung enthält einen oder mehrere gelöste Stoffe, die in einem Lösungsmittel dispergiert sind. Die **Massenkonzentration** eines gelösten Stoffes ist das Verhältnis seiner Masse $m_{\mathrm{s}}$ zum Endvolumen $V$ der Lösung. Die **molare Konzentration** ist das Verhältnis der Substanz $n$ des gelösten Stoffes zu demselben Volumen. In diesen Übungen bezeichnen wir die beiden Konzentrationen durch $c_m$ und $c$.
$$
c_m=\frac{m_{\mathrm{s}}}{V},
\qquad
c=\frac{n}{V}.
$$
Bei einer Masse in Gramm, einer Menge an Substanz in Mol und einem Volumen in Litern sind die jeweiligen Einheiten Gramm pro Liter und Mol pro Liter. Das Volumen bezieht sich auf die gesamte Lösung nach der Zubereitung. Das Anfangsvolumen des Lösungsmittels ist eine andere Menge und bestimmt nicht allein das Endvolumen.
:::

:::esempio{titolo="Von Gramm gelösten Stoffs zu Mol pro Liter"}
Eine Lösung enthält $6\,\mathrm{g}$ einer Lösung mit Molmasse $\mathcal{M}=60\,\mathrm{g/mol}$ und hat ein Endvolumen von $500\,\mathrm{mL}$. Die Molmasse ist die Masse eines Mols einer Substanz. Die Verteilung der Masse durch $\mathcal{M}$ ergibt $n$. Das Volumen muss in Litern angegeben werden, um die Konzentration in den erforderlichen Einheiten zu erhalten.
$$
\begin{aligned}
n&=\frac{6\,\mathrm{g}}{60\,\mathrm{g/mol}}=0{,}10\,\mathrm{mol}\\[6pt]
V&=500\,\mathrm{mL}=0{,}50\,\mathrm{L}\\[6pt]
c&=\frac{0{,}10\,\mathrm{mol}}{0{,}50\,\mathrm{L}}
=0{,}20\,\mathrm{mol/L}\\[6pt]
c_m&=\frac{6\,\mathrm{g}}{0{,}50\,\mathrm{L}}=12\,\mathrm{g/L}.
\end{aligned}
$$
Die Berechnung bestätigt die Relation $c_m=\mathcal{M}c$. Die Einheiten $\mathrm{g/mol}$ und $\mathrm{mol/L}$ vervielfachen, die $\mathrm{g/L}$ verlassen. Daher hängt die Molkonzentration bei einer bestimmten Massenkonzentration von der Molmasse des gelösten Stoffes ab.
:::

:::osservazione{titolo="Massenkonzentration und Dichte der Lösung"}
Massenkonzentration und Dichte können in Gramm pro Liter ausgedrückt werden. Der Zähler des ersten enthält nur die Masse der betreffenden Lösung. Der Zähler der zweiten enthält die Gesamtmasse der Lösung. Wenn beispielsweise ein Liter Lösung $1020\,\mathrm{g}$ Masse hat und $25\,\mathrm{g}$ Lösung enthält, beträgt seine Dichte $1020\,\mathrm{g/L}$ und seine Massenkonzentration $25\,\mathrm{g/L}$. Die Einheit zeigt, dass beide Verhältnis von Masse zu Volumen sind. Um die beiden Größen zu unterscheiden, identifizieren Sie, welche Masse gemessen wurde.
:::

## Verdünnungen und Erhaltung des gelösten Stoffs

:::osservazione{#diluizione titolo="Menge des gelösten Stoffs vor und nach der Verdünnung"}
Während einer Verdünnung wird Lösungsmittel zu einer Probe hinzugefügt. Wenn die Lösung vollständig in Lösung bleibt und ihre Menge an Stoff erhalten bleibt, entspricht die ursprüngliche Menge $n_1=c_1V_1$ der Endmenge $n_2=c_2V_2$. Symbole $c_1$ und $V_1$ die Konzentration und das Volumen der Ausgangsprobe angeben. $c_2$ und $V_2$ sie beziehen sich auf die endgültige Lösung.
$$
c_1V_1=c_2V_2,
\qquad
c_2=c_1\frac{V_1}{V_2}.
$$
Das Verhältnis der Volumen ist dimensionslos, wenn beide Volumen in derselben Einheit ausgedrückt werden. Wird die Anfangskonzentration in Mol pro Liter angegeben, kann dieses Verhältnis mit beiden Volumen in Milliliter noch berechnet werden. Um die Menge der Substanz durch Multiplikation Konzentration und Volumen zu finden, konvertieren Sie das Volumen in Liter.

Die Abbildung stellt eine Lösung fester Mengen $n=0{,}040\,\mathrm{mol}$ in verschiedenen Volumen dar. Wechseln von $0{,}10$ zu $0{,}20\,\mathrm{L}$ Halbiert die Konzentration, weil das Volumen verdoppelt.

::grafico{curve="t,0.04/t,0.05,0.47" xmin=0 xmax=0.52 ymin=-0.07 ymax=0.9 nomi="V,c (mol/L)" punti="0.1,0.4;0.2,0.2" segmenti="0.1,0,0.1,0.4;0,0.4,0.1,0.4;0.2,0,0.2,0.2;0,0.2,0.2,0.2" etichette="0.075,-0.055,0,10;0.175,-0.055,0,20;0.108,0.437,0,40;0.211,0.233,0,20" titolo="Das Volumen $V$ ist in Litern angegeben. Bei gleichbleibender Menge des gelösten Stoffs bleibt das Produkt $cV$ gleich $0{,}040\,\mathrm{mol}$."}
:::

:::esempio{titolo="Zwei aufeinanderfolgende Verdünnungen"}
Sie werden genommen $20\,\mathrm{mL}$ zu $0{,}80\,\mathrm{mol/L}$ und verdünnt bis $80\,\mathrm{mL}$. Nehmen Sie dann $15\,\mathrm{mL}$ der resultierenden Lösung und verdünnen Sie diese zweite Probe auf $60\,\mathrm{mL}$. Bei jedem Schritt wird die gelöste Probe konserviert.
$$
\begin{aligned}
c_2&=0{,}80\,\mathrm{mol/L}\cdot\frac{20}{80}
=0{,}20\,\mathrm{mol/L}\\[6pt]
c_3&=0{,}20\,\mathrm{mol/L}\cdot\frac{15}{60}
=0{,}050\,\mathrm{mol/L}.
\end{aligned}
$$
Jede Verdünnung reduziert die Konzentration auf ein Viertel ihres vorherigen Wertes. Das Produkt der beiden Faktoren ist ein Sechszehntel, so dass die endgültige Konzentration ein Sechszehntel der ursprünglichen Konzentration ist. Die zweite Berechnung verwendet die $15\,\mathrm{mL}$ tatsächlich als sein Anfangsvolumen. Die $80\,\mathrm{mL}$ wird nur verwendet, um die Konzentration der ersten verdünnten Lösung zu finden.
:::

:::attenzione
Der Satz "verdünnen bis $100\,\mathrm{mL}$" gibt das letzte Volumen der Lösung an. Eine Probe von $20\,\mathrm{mL}$ verdünnt auf $100\,\mathrm{mL}$ hat ein Fünftel ihrer Anfangskonzentration. Wird stattdessen $100\,\mathrm{mL}$ Lösungsmittel zugesetzt und Volumen als additiv angenommen, so beträgt das Endvolumen $120\,\mathrm{mL}$ und das Verhältnis wird zu einem Sechstel. Wenn Volumen von Flüssigkeiten zusammenaddiert werden, muss die Additivität eine Annahme des Modells sein.
:::

## Dimensionsanalyse von Formeln

:::osservazione{#dimensioni titolo="Produkte, Quotienten und Summen von Dimensionen"}
Die Dimension einer Menge beschreibt ihre physische Natur unabhängig von der gewählten Einheit. Wir schreiben $M$ für die Masse, $L$ für die Länge und $T$ für die Zeit. Das Symbol $[X]$ bezeichnet die Größe der Menge $X$. Wenn $v$ eine Geschwindigkeit und $a$ eine Beschleunigung ist, ergibt das Verhältnis von Länge zu Zeit $[v]=LT^{-1}$. Das Verhältnis einer Geschwindigkeitsänderung zu einem Zeitintervall ergibt $[a]=LT^{-2}$.

Multiplizieren Sie in einem Produkt die Dimensionen der Faktoren. In einem Quotienten werden die Dimensionen geteilt. Mengen können nur hinzugefügt werden, wenn die Terme die gleiche Dimension haben. Bevor sie ihre numerischen Werte hinzufügen, drücken Sie sie in kompatiblen Einheiten aus. Zum Beispiel kann eine Verschiebung von einem Meter zu einer Verschiebung von fünfzig Zentimetern hinzugefügt werden, nachdem beide in der gleichen Einheit ausgedrückt wurden.
:::

:::esempio{titolo="Prüfung der Formel für die Verschiebung"}
Für die Bewegung entlang einer Geraden mit konstanter Beschleunigung beträgt die Verschiebung $s$ während eines Zeitintervalls $t$ $s=v_0t+\dfrac12at^2$, wobei $v_0$ die Anfangsgeschwindigkeit ist. Die Zahl $\dfrac12$ ist dimensionslos. Überprüfen Sie die Bedingungen separat.
$$
\begin{aligned}
[v_0t]&=LT^{-1}\cdot T=L\\[6pt]
\left[\frac12at^2\right]&=LT^{-2}\cdot T^2=L.
\end{aligned}
$$
Beide Terme sind Längen. Um die Rolle des Quadrats zu sehen, betrachten Sie ein Objekt mit $v_0=0$ und $a=2\,\mathrm{m/s^2}$. A $t=3\,\mathrm{s}$ ist $9\,\mathrm{m}$. Die quadratische Beziehung bedeutet, dass die Verdoppelung der Zeit bei derselben Beschleunigung die Verschiebung vervierfacht.

::grafico{f="x^2" xmin=0 xmax=4.7 ymin=0 ymax=21 nomi="t,s (m)" punti="1,1;2,4;3,9;4,16" segmenti="2,0,2,4;4,0,4,16" titolo="Die Zeit $t$ ist in Sekunden angegeben. Beim Start aus der Ruhe mit Beschleunigung $2\,\mathrm{m/s^2}$ vervierfacht sich die Ortsänderung beim Übergang von zwei auf vier Sekunden."}
:::

:::attenzione
Dimensionale Konsistenz ist eine notwendige Bedingung. Zwei Formeln mit unterschiedlichen numerischen Koeffizienten können die gleiche Prüfung bestehen. So haben die rechten Seiten von $s=at^2$ und $s=\dfrac12at^2$ beide die Dimension $L$. Für die Bewegung aus der Ruhe bei konstanter Beschleunigung ist der Koeffizient $\dfrac12$. Es folgt aus der Gleichung der Bewegung und kann nicht allein durch dimensionale Analyse bestimmt werden.
:::

:::esempio{titolo="Dimension einer Federkonstante"}
Im linearen Modell einer Feder erfüllen die Größe der Federkraft $F$ und die Größe der Ausdehnung $\ell$ $F=k\ell$. Die Menge $k$ bezeichnet die Federkonstante. Kraft hat die Dimension $MLT^{-2}$, weil sie das Produkt der Masse und Beschleunigung ist. Die Gleichung ergibt
$$
[k]=\frac{[F]}{[\ell]}=\frac{MLT^{-2}}{L}=MT^{-2}.
$$
Eine Einheit für $k$ ist die Newton pro Meter. Da $1\,\mathrm{N}=1\,\mathrm{kg\,m/s^2}$ gibt die Division eines Newtons durch einen Meter ein Kilogramm pro Sekunde Quadrat. Die Berechnung mit SI-Einheiten bestätigt das Maßergebnis.
:::

:::esempio{titolo="Druck und Kraft pro Flächeneinheit"}
Eine Kraft von der Größenordnung $F$ wirkt senkrecht zu einer Fläche von $A$. Der durchschnittliche Druck beträgt $p=\dfrac{F}{A}$. Da $[F]=MLT^{-2}$ und $[A]=L^2$ folgt daraus $[p]=ML^{-1}T^{-2}$. Ein Pascal ist also ein Newton pro Quadratmeter. So übt beispielsweise eine Kraft von $12\,\mathrm{N}$ auf einer Fläche von $6\,\mathrm{cm^2}$ einen durchschnittlichen Druck von $20\,000\,\mathrm{Pa}$ aus. Dieser Wert wird durch die Division $12$ durch $6\cdot10^{-4}$ ermittelt, da der Flächenumwandlungsfaktor vor der Division angewendet werden muss. Die Druckabmessung ergibt sich auch aus $\rho gh$, mit Dichte $\rho$, Beschleunigung $g$ und Höhenunterschied $h$. Tatsächlich gilt $ML^{-3}\cdot LT^{-2}\cdot L=ML^{-1}T^{-2}$. Diese Gleichheit erklärt, warum ein hydrostatischer Druckanstieg zu einem Anfangsdruck hinzugerechnet werden kann.
:::

## Intensive und extensive Größen

:::definizione{#intensive-estensive titolo="Einfluss der Materialmenge"}
Eine Menge ist **umfangreich**, wenn sie additiv ist, über disjunkt-Teilsysteme. Wenn zwei Teile desselben Materials kombiniert werden, ist die Gesamtmasse die Summe ihrer Massen. Die Menge eines bestimmten Lösungsmittels ist additiv, wenn der gelöste Stoff während des Mischens konserviert wird. Eine Menge ist **intensiv**, wenn ihr Wert gleich bleibt, wenn ein Teil desselben homogenen Stoffes unter denselben Bedingungen genommen wird. Die Dichte einer homogenen Probe im Gleichgewicht bei einer festen Temperatur ist ein Beispiel.

Für eine homogene Probe von $m$ Masse und $V$ Volumen hat ein Teil, der einen Bruch von $f$ des Volumens belegt, Masse $fm$. Die Dichte des Anteils ist
$$
\rho_{\mathrm{porzione}}=\frac{fm}{fV}=\frac{m}{V}=\rho,
\qquad 0<f\leq 1.
$$
Masse und Volumen des Anteils ändern sich im gleichen Verhältnis. Ihr Verhältnis behält seinen Wert. Die Konzentration verhält sich in gleicher Weise, wenn ein Teil einer homogenen Lösung genommen wird.
:::

:::esempio{titolo="Entnahme und Vergleich der Konzentrationen"}
Eine homogene Lösung von $300\,\mathrm{mL}$ enthält $0{,}12\,\mathrm{mol}$ Lösung. Eine Stichprobe von $75\,\mathrm{mL}$ stellt ein Viertel des Volumens dar. Da die Lösung gleichmäßig verteilt ist, enthält die Entnahme ein Viertel der ursprünglichen Menge von $0{,}030\,\mathrm{mol}$.
$$
\begin{aligned}
c_{\mathrm{soluzione}}
&=\frac{0{,}12\,\mathrm{mol}}{0{,}300\,\mathrm{L}}
=0{,}40\,\mathrm{mol/L}\\[6pt]
c_{\mathrm{prelievo}}
&=\frac{0{,}030\,\mathrm{mol}}{0{,}075\,\mathrm{L}}
=0{,}40\,\mathrm{mol/L}.
\end{aligned}
$$
Die Punkte in der Figur liegen auf der gleichen Geraden. Das Verhältnis der vertikalen Koordinate zur horizontalen Koordinate ist die Steigung und stellt die Konzentration in beiden Teilen dar.

::grafico{f="0.4*x" xmin=0 xmax=0.4 ymin=-0.014 ymax=0.17 nomi="V,n (mol)" punti="0.075,0.03;0.3,0.12" segmenti="0.075,0,0.075,0.03;0.3,0,0.3,0.12" etichette="0.052,-0.011,0,075;0.281,-0.011,0,300;0.083,0.023,0,030;0.307,0.109,0,120" titolo="Das Volumen $V$ ist in Litern angegeben. Bei Entnahme einer homogenen Probe nehmen Volumen und Menge des gelösten Stoffs im selben Verhältnis ab."}
:::

:::osservazione{titolo="Mischen und Gewichtung nach Volumen"}
Wenn zwei Lösungen derselben Lösung gemischt werden und das endgültige Volumen bekannt ist, finden Sie die endgültige Konzentration, indem Sie die Gesamtmenge der Lösung durch dieses Volumen teilen. Wenn Volumen additive und die Lösung konserviert wird, ist die Formel
$$
c_{\mathrm{finale}}=\frac{c_1V_1+c_2V_2}{V_1+V_2}.
$$
Dies ist ein gewichteter Durchschnitt der beiden Konzentrationen. Ein größerer Anteil trägt daher mehr zum Ergebnis bei. Mischen $100\,\mathrm{mL}$ zu $0{,}20\,\mathrm{mol/L}$ mit $300\,\mathrm{mL}$ zu $0{,}60\,\mathrm{mol/L}$, erhalten Sie $0{,}020\,\mathrm{mol}+0{,}180\,\mathrm{mol}=0{,}200\,\mathrm{mol}$. Das endgültige Volumen ist $0{,}400\,\mathrm{L}$ und die Konzentration ist $0{,}50\,\mathrm{mol/L}$. Der Wert liegt zwischen den Anfangskonzentrationen und ist näher an der Konzentration des größeren Anteils.
:::

::::teorema{#miscela-compresa titolo="Mischkonzentration zwischen den Ausgangskonzentrationen"}
Zwei Lösungen der gleichen Lösung haben Volumen $V_1>0$ und $V_2>0$ und Konzentrationen $c_1\leq c_2$. Werden die Lösungen gemischt, sind die Volumina additiv, und die Lösung wird konserviert, so erfüllt die Endkonzentration
$$
c_1\leq c_{\mathrm{finale}}\leq c_2,
\qquad
\frac{c_{\mathrm{finale}}-c_1}{c_2-c_{\mathrm{finale}}}=\frac{V_2}{V_1}\quad (c_1<c_2).
$$
Das Ergebnis dient als Kontrolle der Berechnung von Gemischen. Ein Wert außerhalb des Bereichs von $[c_1,c_2]$ bedeutet einen Fehler in der Menge der Lösung oder in den Volumen. Mischen $100\,\mathrm{mL}$ zu $0{,}20\,\mathrm{mol/L}$ mit $300\,\mathrm{mL}$ zu $0{,}60\,\mathrm{mol/L}$ man erhält $0{,}50\,\mathrm{mol/L}$. Die Entfernungen von den Anfangskonzentrationen betragen $0{,}30$ und $0{,}10\,\mathrm{mol/L}$, und ihr Verhältnis $3$ beträgt $\dfrac{300}{100}$.

:::dimostrazione
Subtrahieren $c_1$ von der Endkonzentration, ausgedrückt $c_1$ mit Nenner $V_1+V_2$.
$$
\begin{aligned}
c_{\mathrm{finale}}-c_1
&=\frac{c_1V_1+c_2V_2-c_1(V_1+V_2)}{V_1+V_2}\\[6pt]
&=\frac{V_2\,(c_2-c_1)}{V_1+V_2}.
\end{aligned}
$$
Die Volumina sind positiv und $c_2-c_1\geq0$, so dass die Differenz größer oder gleich Null und $c_{\mathrm{finale}}\geq c_1$ ist. Das gleiche Verfahren gibt
$$
c_2-c_{\mathrm{finale}}=\frac{V_1\,(c_2-c_1)}{V_1+V_2}\geq0,
$$
$c_{\mathrm{finale}}\leq c_2$. Wenn $c_1<c_2$, das Verhältnis der beiden Unterschiede $\dfrac{V_2}{V_1}$ ist, weil der Faktor $\dfrac{c_2-c_1}{V_1+V_2}$ absagt. Daraus folgt, dass die Endkonzentration näher an der Konzentration der Lösung mit dem größeren Volumen liegt.
:::
::::
