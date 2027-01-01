---
titolo: "Messungen, Formeln und Diagramme"
sommario: "Messgeräte ablesen, Messunsicherheit, Mittelwert und halbe Spannweite bestimmen, Werte runden und Formeln umstellen. Proportionalität und grafische Darstellung von Messdaten."
---

## Die Messgeräte

:::definizione{#strumenti titolo="Messbereich und Auflösung"}
Mit einem Messgerät vergleicht man eine Größe mit ihrer Maßeinheit. Ein Lineal misst Längen, eine Waage Massen und eine Stoppuhr Zeitintervalle. Jedes Messgerät hat einen begrenzten Messbereich.

Für ein Instrument mit einer Skala, die bei Null beginnt, ist der **Bereich** der größte Wert, den es messen kann. Die **Auflösung** ist die kleinste Veränderung der Quantität, die das Instrument unterscheiden kann. Auf einem in Millimetern markierten Lineal ist der Abstand zwischen den aufeinanderfolgenden Markierungen $1\,\mathrm{mm}$. Auf einer digitalen Waage, die Werte in Schritten von $1\,\mathrm{g}$ anzeigt, ändert sich die Lesegeschwindigkeit in Schritten von $1\,\mathrm{g}$.

So kann beispielsweise eine Waage mit $5\,\mathrm{kg}$ und einer Auflösung von $1\,\mathrm{g}$ $352\,\mathrm{g}$ anzeigen, aber eine Masse von $6\,\mathrm{kg}$ übersteigt ihren Messbereich. Durchflussrate und Auflösung beschreiben zwei unterschiedliche Eigenschaften.
:::

:::esempio{titolo="Eine Skala ablesen"}
Ein abgestufter Behälter hat fünf gleiche Intervalle zwischen den Marken $20\,\mathrm{mL}$ und $30\,\mathrm{mL}$. Der Wert eines Intervalls ist
$$
r=\frac{30-20}{5}\,\mathrm{mL}=2\,\mathrm{mL}.
$$
Der Buchstabe $r$ bezeichnet die Skala. Die dritte Marke nach $20\,\mathrm{mL}$ entspricht $20+3\cdot2=26\,\mathrm{mL}$.

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=5.7 ymin=-0.8 ymax=1.3 linee="0,0 5,0;0,-0.15 0,0.15;1,-0.15 1,0.15;2,-0.15 2,0.15;3,-0.15 3,0.15;4,-0.15 4,0.15;5,-0.15 5,0.15" punti="3,0,pieno" etichette="0,-0.45,20;1,-0.45,22;2,-0.45,24;3,-0.45,26;4,-0.45,28;5,-0.45,30;3,0.65,lettura;5.3,0.7,mL" titolo="Die Skala zeigt fünf Intervalle von je $2\,\mathrm{mL}$."}
:::

:::attenzione{titolo="Auflösung und Genauigkeit"}
Ein kleiner Leseschritt garantiert nicht, dass das Instrument in der Nähe des Referenzwerts missachtet wird. Eine Waage, die systematisch $5\,\mathrm{g}$ hinzufügt, kann $105\,\mathrm{g}$ für eine Probemasse von $100\,\mathrm{g}$ zeigen, auch wenn die Auflösung $1\,\mathrm{g}$ beträgt. Die **Genauigkeit** bezieht sich auf die Übereinstimmung mit dem Referenzwert; die Auflösung betrifft die unterscheidbaren Veränderungen.
:::

## Eine Messung angeben

:::definizione{#incertezza titolo="Messwert und Messunsicherheit"}
Sowohl das Messgerät als auch das Messverfahren haben Einschränkungen. Um sie zu beschreiben, wird der Messwert mit einer **absoluten Unsicherheit** gemeldet, einer positiven Menge, die in derselben Einheit wie die gemessene Menge ausgedrückt wird.

Schreiben
$$
\ell=(12{,}4\pm0{,}1)\,\mathrm{cm}
$$
bedeutet einen Messwert von $12{,}4\,\mathrm{cm}$ und eine absolute Unsicherheit von $0{,}1\,\mathrm{cm}$. Das Symbol $\pm$ wird mit "plus oder minus" bezeichnet. Durch Subtrahieren und Hinzufügen der Unsicherheit wird der mit der Messung verbundene Bereich von $12{,}3\,\mathrm{cm}$ bis $12{,}5\,\mathrm{cm}$ erreicht.

Die im Verfahren verwendete Schätzung wird in der Intervall-Schwelle ausgedrückt. Seine Bedeutung hängt davon ab, wie die Unsicherheit bewertet wurde; allein das Schreiben mit $\pm$ garantiert nicht, dass es den wahren Wert enthält.
:::

:::osservazione{#stima-lettura titolo="Ableseunsicherheit abschätzen"}
Eine Übung kann eine Regel zur Schätzung der Unsicherheit festlegen. So kann beispielsweise auf einer analogen Skala mit gleich großen Markierungen die Hälfte der kleinsten Teilung verwendet werden, wenn nur die Unsicherheit beim Lesen zwischen zwei Marken berücksichtigt wird. Für eine kleinste Teilung von $2\,\mathrm{mL}$ ergibt diese Regel $1\,\mathrm{mL}$.

Diese Wahl gilt für ein vereinfachtes Modell. Für ein reales Instrument können andere Beiträge zur Unsicherheit aus seiner Kalibrierung, wie es verwendet wird, oder die Stabilität des Objekts gemessen werden. Die Probleme geben an, welche Regel zu verwenden ist, so dass die Berechnung eine genaue Bedeutung hat.
:::

:::esempio{titolo="Grenzen des zugehörigen Intervalls"}
Bei einer Masse $m=(248\pm2)\,\mathrm{g}$ beträgt der zentrale Wert $248\,\mathrm{g}$. Die Endpunkte des zugehörigen Intervalls sind:
$$
m_{\min}=(248-2)\,\mathrm{g}=246\,\mathrm{g},
\qquad
m_{\max}=(248+2)\,\mathrm{g}=250\,\mathrm{g}.
$$
Die Breite des Intervalls beträgt $4\,\mathrm{g}$, oder doppelt so viel absolute Unsicherheit.
:::

## Wiederholte Messungen

:::definizione{#media titolo="Arithmetisches Mittel der Messwerte"}
Wiederholen einer Messung kann etwas unterschiedliche Werte geben. Eine Reihe von $n$ Messungen, d. h. eine Reihe mit $n$ Werten, kann durch das **arithmetische Mittel** zusammengefasst werden, indem alle Werte addiert und durch ihre Zahl dividiert werden.

Wenn $x_1$, $x_2$, bis $x_n$ Werte derselben Menge bezeichnen, ist der Mittelwert, der mit $\overline{x}$ bezeichnet wird,
$$
\overline{x}=\frac{x_1+x_2+\cdots+x_n}{n}.
$$
Die Punkte zeigen an, dass alle Zwischenwerte auch in der Summe enthalten sind. Bei drei Dauern von $9{,}8\,\mathrm{s}$, $10{,}0\,\mathrm{s}$ und $10{,}2\,\mathrm{s}$ wird eine durchschnittliche Dauer von $\dfrac{9{,}8+10{,}0+10{,}2}{3}\,\mathrm{s}=10{,}0\,\mathrm{s}$ erreicht. Die Messwerte müssen sich unter denselben Bedingungen auf dieselbe Menge beziehen und in derselben Einheit angegeben sein.
:::

:::definizione{#semidispersione titolo="Halbe Spannweite"}
Eine einfache Art, die Variation zwischen den Messwerten zu beschreiben, ist die Verwendung des **Halbbereichs**, das ist die Hälfte der Differenz zwischen den größten und kleinsten Messwerten:
$$
s=\frac{x_{\max}-x_{\min}}{2}.
$$
Hier bezeichnet $s$ die Halb-Range. Für die Dauern $9{,}8\,\mathrm{s}$, $10{,}0\,\mathrm{s}$ und $10{,}2\,\mathrm{s}$ beträgt die Dauer $s=0{,}2\,\mathrm{s}$. In einer einleitenden Übung, die die Halbdiversion als Unsicherheit annimmt, wird das Ergebnis $(10{,}0\pm0{,}2)\,\mathrm{s}$ geschrieben.

Die Halb-Range beschreibt nur den Bereich der beobachteten Messwerte. Eine Wiederholung einer Messung kann Variabilität zeigen, während ein systematischer Fehler alle Messwerte auf die gleiche Weise beeinflussen kann. Eine vollständige Schätzung der Unsicherheit erfordert auch Informationen über das Instrument und die Methode.
:::

:::osservazione{titolo="Lauter gleiche Messwerte"}
Bei drei Messwerten von jeweils $20{,}0\,\mathrm{g}$ ist die halbe Spannweite null. Dieses Ergebnis zeigt an, dass die aufgezeichneten Werte identisch sind. Die Waage hat noch ihre Messgrenzen.

Wenn der Text eines Problems verlangt, dass der größte Teil der Halbdiversion und eine zugewiesene Instrumentenunsicherheit von $0{,}1\,\mathrm{g}$ verwendet wird, wird $0{,}1\,\mathrm{g}$ angenommen und $(20{,}0\pm0{,}1)\,\mathrm{g}$ geschrieben. Die Regel wird ausdrücklich angegeben, weil sie keine allgemeine Regel für die Kombination aller Arten von Unsicherheit ist.
:::

## Vergleich von Messunsicherheiten

:::definizione{#incertezza-relativa titolo="Relative und prozentuale Messunsicherheit"}
Um Messungen positiver Größen unterschiedlicher Größen zu vergleichen, sollten Sie die Unsicherheit im Vergleich zum Messwert berücksichtigen. Wenn $x>0$ der gemessene Wert und $u$ seine absolute Unsicherheit ist, ist die **relative Unsicherheit**
$$
u_r=\frac{u}{x}.
$$
Das Symbol $u_r$ gibt das Verhältnis an; die Einheiten am Zähler und Nenner sind gleich und vereinfachen sich. Um es in Prozent zu schreiben, multipliziert man den numerischen Wert mit $100$ und fügt das Symbol $\%$ hinzu.

Für $\ell=(50\pm1)\,\mathrm{cm}$ ergibt sich $u_r=\dfrac{1}{50}=0{,}02$, also $2\%$. Eine Unsicherheit von einem Zentimeter ist zwei Hundertstel der gemessenen Länge.

Das Verhältnis bleibt gleich, wenn sich die Einheit ändert. Die gleiche Größe in Metern ist $(0{,}50\pm0{,}01)\,\mathrm{m}$ und gibt noch $u_r=\dfrac{0{,}01}{0{,}50}=0{,}02$. Sowohl der gemessene Wert als auch seine absolute Unsicherheit wurden durch hundert geteilt, so dass ihr Verhältnis unverändert ist.
:::

:::esempio{titolo="Dieselbe absolute Messunsicherheit"}
Die Messungen $\ell_1=(20\pm1)\,\mathrm{cm}$ und $\ell_2=(100\pm1)\,\mathrm{cm}$ haben die gleiche absolute Unsicherheit. Die relativen Unsicherheiten sind jedoch
$$
u_{r,1}=\frac{1}{20}=0{,}05=5\%,
\qquad
u_{r,2}=\frac{1}{100}=0{,}01=1\%.
$$
Die zweite Messung hat eine **kleinere relative Unsicherheit**, da derselbe ein Zentimeter ein kleinerer Bruchteil des gemessenen Wertes ist. Dieser Vergleich betrifft die angegebenen Unsicherheiten und geht davon aus, dass sie anhand vergleichbarer Regeln geschätzt wurden.
:::

## Rundungen

:::teorema{#arrotondamento titolo="Runden einer Zahl"}
Um auf eine Dezimalstelle zu runden, ist die nächste Zahl zu beachten. Ist diese Zahl kleiner als $5$, so bleibt die erhaltene Zahl gleich; wenn sie mindestens $5$ beträgt, erhöht sich die erhaltene Zahl um eine Zahl. Die folgenden Ziffern werden fallengelassen. In genau der Hälfte der Fälle wird hier die Vereinbarung, um nach oben auf positive Zahlen zu runden.

Zum Beispiel wird $3{,}246$ auf Cent gerundet $3{,}25$, weil die dritte Dezimalstelle $6$ ist. Die Zahl $3{,}241$ wird $3{,}24$, weil die dritte Zahl $1$ ist. Das Symbol $\approx$ zeigt an, dass die beiden Werte ungefähr gleich sind.
:::

:::osservazione{#cifre-misura titolo="Stellen von Messwert und Messunsicherheit"}
Für die Messungen in diesem Kurs wird in der Regel mit einer signifikanten Zahl oder mit zwei angegeben, wenn dadurch übermäßige Rundungen vermieden werden. Die **signifikante Stellen** die Zahlen sind die Zahlen, die die Genauigkeit der Zahl ab der ersten Zahl, die nicht Null ist, ausdrücken.

Um den gemessenen Wert auf die gleiche Dezimalstelle wie die gemeldete Unsicherheit zu runden. Wenn die Berechnung eine durchschnittliche Länge von $12{,}437\,\mathrm{cm}$ ergibt und die Unsicherheit als $0{,}1\,\mathrm{cm}$ angegeben wird, wird $(12{,}4\pm0{,}1)\,\mathrm{cm}$ geschrieben. Wenn die Unsicherheit $0{,}05\,\mathrm{cm}$ beträgt, wird stattdessen $(12{,}44\pm0{,}05)\,\mathrm{cm}$ geschrieben.

Mehr Ziffern können in Zwischenschritten gehalten werden, um zu verhindern, dass sich das Endergebnis durch das aufeinanderfolgende Runden ändert. Exakte Umrechnungen, wie der Faktor $100$ zwischen Meter und Zentimeter, führen zu keiner zusätzlichen Unsicherheit.
:::

## Formeln und unbekannte Größen

:::definizione{#formula-inversa titolo="Umgestellte Formel"}
Eine **Formular** drückt eine Beziehung zwischen Größe mit Buchstaben aus. Jeder Buchstabe stellt eine bestimmte Menge dar. In der Dichteformel ist $\rho=\dfrac{m}{V}$, $m$ die Masse und $V$ das Volumen.

Eine **umgestellte Formel** Es ist der gleiche Bericht, der umgeschrieben wurde, um eine andere Größe zu finden. Um die Masse zu finden, multiplizieren Sie beide Seiten mit dem Volumen:
$$
\rho V=\frac{m}{V}V=m,
\qquad m=\rho V.
$$
Um das Volumen zu finden, wenn die Dichte positiv ist, teilen Sie beide Seiten von $\rho V=m$ durch $\rho$ zu erhalten
$$
V=\frac{m}{\rho}.
$$
Diese Operationen sind gültig, weil das betreffende Volumen und die betreffende Dichte positiv sind. Dieses Verfahren ermöglicht es, eine der drei Mengen aus den beiden anderen zu bestimmen.
:::

:::esempio{titolo="Eine Höhe bestimmen"}
Der Bereich eines Rechtecks ist $A=bh$. Wenn die Fläche $A=18\,\mathrm{m^2}$ und die Basis $b=6\,\mathrm{m}$ bekannt sind, teilen Sie sich durch die Basis, was positiv ist. Man erhält
$$
h=\frac{A}{b}=\frac{18\,\mathrm{m^2}}{6\,\mathrm{m}}=3\,\mathrm{m}.
$$
Die Einheiten sind $\mathrm{m^2}$ geteilt durch $\mathrm{m}$, also ist die verbleibende Einheit der Meter. Das Ergebnis stellt eine Länge dar, wie erforderlich. Es in die ursprüngliche Formel zu ersetzen gibt $6\cdot3=18\,\mathrm{m^2}$ wieder.
:::

## Proportionalität

:::definizione{#proporzionalita-diretta titolo="Direkt proportionale Größen"}
Zwei positive Mengen sind **direkt proportional**, wenn ihr Verhältnis konstant bleibt. Sie von $x$ und $y$ zu bezeichnen, schreiben wir
$$
y=kx,
\qquad k=\frac{y}{x},
$$
wobei $k$ die Verhältnismäßigkeitskonstante ist. Wenn $x$ verdoppelt, dann verdoppelt sich auch $y$; wenn $x$ verdreifacht, dann sogar $y$ verdreifacht.

Bei einem bestimmten homogenen Material unter gleichen Bedingungen sind Masse und Volumen direkt proportional. Bei einer Dichte von $2\,\mathrm{g/cm^3}$, entspricht das Volumen $1$, $2$ und $3\,\mathrm{cm^3}$ Massen von $2$, $4$ und $6\,\mathrm{g}$. Das Verhältnis von Masse zu Volumen bleibt $2\,\mathrm{g/cm^3}$.

::grafico{f="2*x" xmin=0 xmax=4 ymin=0 ymax=8 nomi="V,m" punti="1,2;2,4;3,6" legenda="m=\rho V" titolo="Masse in Gramm und Volumen in Kubikzentimetern bei der Dichte $\rho=2\,\mathrm{g/cm^3}$."}
:::

:::definizione{#proporzionalita-inversa titolo="Umgekehrt proportionale Größen"}
Zwei positive Größen sind **umgekehrt proportional**, wenn ihr Produkt konstant bleibt. Schreiben
$$
xy=k,
\qquad y=\frac{k}{x}.
$$
Wenn $x$ verdoppelt, wird $y$ halbiert, weil das Produkt das gleiche bleiben muss. Für Rechtecke mit einer festen Fläche $A=12\,\mathrm{cm^2}$ sind Grund und Höhe umgekehrt proportional. Die Paare $b=2\,\mathrm{cm}$, $h=6\,\mathrm{cm}$ und $b=4\,\mathrm{cm}$, $h=3\,\mathrm{cm}$ ergeben jeweils eine Fläche von $12\,\mathrm{cm^2}$.

::grafico{f="12/x" xmin=0 xmax=8 ymin=0 ymax=12 nomi="b,h" punti="2,6;4,3;6,2" legenda="h=\dfrac{A}{b}" titolo="Grundseite und Höhe in Zentimetern für Rechtecke mit dem Flächeninhalt $12\,\mathrm{cm^2}$."}
:::

## Tabellen und Diagramme

:::definizione{#grafici titolo="Daten auf zwei Achsen"}
Eine Tabelle listet Paare mit entsprechenden Werten auf. Ein **kartesisches Diagramm** steht für jedes Paar mit einem Punkt. Die horizontale Achse stellt die erste und die vertikale Achse die zweite dar. Um den Punkt zu lokalisieren, bewegen Sie sich auf den horizontalen Wert und dann auf den vertikalen Wert.

Zum Beispiel ist das Drehmoment $V=2\,\mathrm{cm^3}$, $m=4\,\mathrm{g}$ mit dem Koordinatenpunkt $(2,4)$ dargestellt, wenn die Achsen diese Einheiten angeben. Der Größenname und die Einheit machen das Diagramm lesbar. Die Markierungen können unterschiedliche Skalen auf den beiden Achsen haben; jede Skala hält gleiche Intervalle für gleiche numerische Erhöhungen.
:::

:::osservazione{#retta-con-intercetta titolo="Eine Gerade mit einem Anfangswert"}
Ein leeres Gefäß hat Masse $2\,\mathrm{g}$ und erhält eine Dichte von $1\,\mathrm{g/cm^3}$. Wenn $V$ das Volumen der Flüssigkeit in Kubikzentimetern ist, wächst die Masse in Gramm nach $m=2+V$. Der Begriff $2$ stellt die Masse dar, die bereits vorhanden ist, wenn das Volumen der Flüssigkeit null ist.

Das Diagramm ist eine Gerade, die die vertikale Achse im Wert $2$ trifft. Für $V=1$ ist das Verhältnis $\dfrac{m}{V}$ $3$; für $V=2$ $2$. Die Beziehungen sind unterschiedlich, so dass dieser Bericht nicht von direkter Verhältnismäßigkeit ist. Die Zunahme der Masse gegenüber der Ausgangsmasse ist jedoch direkt proportional zu dem zugesetzten Volumen.

::grafico{f="x+2" xmin=0 xmax=6 ymin=0 ymax=8 nomi="V,m" punti="0,2;1,3;2,4;4,6" legenda="m=m_0+\rho V" titolo="Flüssigkeitsvolumen in Kubikzentimetern und Gesamtmasse in Gramm. Das Gefäß hat die Masse $m_0=2\,\mathrm{g}$."}
:::

:::osservazione{titolo="Messpunkte und vermuteter Zusammenhang"}
Jeder Messpunkt stellt ein Paar beobachteter Werte dar. Eine Linie zwischen den Punkten stellt entweder eine Wahl der Verbindung dar oder eine vorgeschlagene Beziehung, die die Daten beschreibt. Die Verwendung der Geraden für Zwischenwerte erfordert die Annahme, dass die Beziehung auch zwischen Messungen liegt.

Die Zahlenpaare $(1,2)$, $(2,4)$ und $(3,6)$ stimmen mit dem Verhältnis $y=2x$ überein. Unter der Annahme, dass sie innerhalb des untersuchten Zeitraums gilt, $x=2{,}5$ entspricht $y=5$. Eine begrenzte Anzahl von Punkten allein beweist nicht, dass das gleiche Gesetz für alle Werte außerhalb des beobachteten Intervalls gilt.
:::
