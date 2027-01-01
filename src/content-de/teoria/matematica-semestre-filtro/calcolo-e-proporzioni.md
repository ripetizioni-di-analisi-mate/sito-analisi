---
titolo: "Grundrechenarten, Proportionen und Prozentrechnung"
sommario: "Brüche, Verhältnisse, Proportionen und prozentuale Änderungen zum Vergleichen von Mengen, Messwerten und Konzentrationen."
---

## Brüche und Bezugseinheiten

:::definizione{#frazioni titolo="Bruch"}
Für zwei ganze Zahlen $a$ und $b$ mit $b>0$ bezeichnet der **Bruch** $\dfrac{a}{b}$ den Quotienten aus $a$ und $b$. Der Nenner $b$ gibt an, in wie viele gleich große Teile man das Ganze unterteilt. Der Zähler $a$ gibt an, wie viele dieser Teile man mit welchem Vorzeichen nimmt. So steht $\dfrac{3}{8}$ für drei Achtel und $-\dfrac{3}{8}$ für die Gegenzahl dazu.

Das Ganze kann ein Liter, ein Zeitintervall oder eine ganze Probe sein. Wenn die Probe eine Masse von $240\,\mathrm{g}$ hat, hat jeder Achtel eine Masse von $30\,\mathrm{g}$. Folglich hat drei Achtel der Probe eine Masse von $90\,\mathrm{g}$. Der Bruch selbst hat keine Einheiten. Die Multiplikation durch die Masse der Probe gibt die Masse des Teils.
:::

:::definizione{#equivalenza-frazioni titolo="Gleichwertige Brüche"}
Zwei Brüche sind **äquivalent**, wenn sie dieselbe Zahl repräsentieren. Multiplikation des Zählers und Nenners mit der gleichen positiven Ganzzahl $k$ ergibt
$$
\frac{a}{b}=\frac{ka}{kb}.
$$
Jedes Teil ist dann um den Faktor $k$ kleiner, und die Anzahl der Teile ist um den Faktor $k$ größer. Die Anzahl der Teile bleibt bei der Größe jedes Teils gleich. Die gleiche Gleichheit erlaubt es uns, einen Bruch zu vereinfachen, indem wir seinen Zähler und Nenner durch einen gemeinsamen positiven Divisor dividieren.

Zum Beispiel $\dfrac{8}{12}=\dfrac{2}{3}$, seit $8=4\cdot2$ und $12=4\cdot3$. Der zweite Teil ist in den niedrigsten Zahlen, weil der einzige positive Divisor bei $2$ und $3$ ist $1$. Ein Bruch in den niedrigsten Termen ist leichter mit einem bekannten Bruch zu vergleichen.
:::

:::esempio{titolo="Zwei Drittel und vier Sechstel desselben Volumens"}
Ein abgestufter Behälter hat eine Kapazität von $600\,\mathrm{mL}$. Füllen Sie es zwei Drittel voll bedeutet, zwei Portionen von $200\,\mathrm{mL}$. Wenn wir die Kapazität in sechste teilen, ist jeder Teil $100\,\mathrm{mL}$. Es dauert dann vier Portionen, um die gleiche Ebene zu erreichen.
$$
2\cdot200\,\mathrm{mL}=4\cdot100\,\mathrm{mL}=400\,\mathrm{mL}.
$$

::grafico{assi=0 uguale=1 xmin=-0.6 xmax=6.8 ymin=-0.3 ymax=3.4 poligoni="0,2 4,2 4,2.6 0,2.6;0,0.5 4,0.5 4,1.1 0,1.1" linee="0,2 6,2 6,2.6 0,2.6 0,2;2,2 2,2.6;4,2 4,2.6;0,0.5 6,0.5 6,1.1 0,1.1 0,0.5;1,0.5 1,1.1;2,0.5 2,1.1;3,0.5 3,1.1;4,0.5 4,1.1;5,0.5 5,1.1" etichette="2,3,Due terzi;2,1.45,Quattro sesti" titolo="Derselbe Anteil eines Fassungsvermögens von $600\,\mathrm{mL}$ ist zuerst in Drittel und dann in Sechstel unterteilt."}
:::

## Vergleich von Brüchen

::::teorema{#confronto-frazioni titolo="Vergleich bei positiven Nennern"}
$\dfrac{a}{b}$ und $\dfrac{c}{d}$ seien zwei Brüche mit $b,d>0$. Es gilt
$$
\frac{a}{b}<\frac{c}{d}
\quad\Longleftrightarrow\quad
ad<bc.
$$
Die gleiche Gleichwertigkeit gilt für die Vorzeichen $=$ und $>$. Vergleicht man die Produkte, können wir die Brüche nur mit Ganzzahl bestellen.

:::dimostrazione
Die Brüche mit dem gemeinsamen Nenner $bd$ umschreiben. Die erste wird $\dfrac{ad}{bd}$ und die zweite $\dfrac{bc}{bd}$. Da $bd$ positiv ist, bleibt die Ordnung der beiden Seiten der Ungleichung mit $bd$ erhalten. Die inverse Operation teilt beide Seiten durch $bd$, was ebenfalls positiv ist. Dies stellt die Gleichwertigkeit dar.
:::
::::

:::esempio{titolo="Sieben Zehntel und zwei Drittel"}
Um $\dfrac{7}{10}$ mit $\dfrac{2}{3}$ zu vergleichen, können wir beides in dreißigsteln ausdrücken. Sieben Zehntel sind einundzwanzig Dreizigstel, zwei Drittel zwanzig Dreizigtel. Denn einundzwanzig ist größer als zwanzig, so ist es
$$
\frac{7}{10}=\frac{21}{30}>\frac{20}{30}=\frac{2}{3}.
$$
Die beiden Brüche unterscheiden sich durch ein Drittel. Beziehen sie sich auf zwei Proben von jeweils $300\,\mathrm{g}$, so unterscheiden sich die entsprechenden Portionen um $10\,\mathrm{g}$.
:::

:::esempio{titolo="Brüche mit Vorzeichen"}
Die Zahlen steigen auf der Zahlenzeile nach rechts. Da $\dfrac{5}{6}>\dfrac{2}{3}$ kehrt die Gegensätze die Ordnung um. Wir können den gleichen Vergleich überprüfen, indem wir $-\dfrac{2}{3}=-\dfrac{4}{6}$ schreiben und die Zähler $-5$ und $-4$ vergleichen. Das Ergebnis ist
$$
-\frac{5}{6}<-\frac{2}{3}<0<\frac{2}{3}<\frac{5}{6}.
$$
Diese Reihenfolge ist z.B. nützlich, wenn eine Position als negative Koordinaten im Verhältnis zu einem Ursprung ausgedrückt wird.

::grafico{assi=0 uguale=1 xmin=-1.23 xmax=1.42 ymin=-0.32 ymax=0.34 vettori="-1.13,0,1.21,0,x" punti="-0.833333333333,0;-0.666666666667,0;0,0;0.666666666667,0;0.833333333333,0" etichette="-0.88,0.14,A;-0.61,-0.16,B;0,-0.16,0;0.60,0.14,C;0.88,-0.16,D" titolo="Die Punkte $A$, $B$, $C$ und $D$ entsprechen den Zahlen $-\dfrac{5}{6}$, $-\dfrac{2}{3}$, $\dfrac{2}{3}$ und $\dfrac{5}{6}$ auf der Zahlengeraden."}
:::

:::attenzione{titolo="Die Einheit beeinflusst den Größenvergleich"}
Der Vergleich zwischen zwei Brüche reicht nicht aus, um die Mengen zu vergleichen, wenn die Referenzeinheit geändert wird. Zum Beispiel entspricht $\dfrac{3}{4}$ einer $80\,\mathrm{g}$-Probe $60\,\mathrm{g}$. $\dfrac{2}{3}$ einer $120\,\mathrm{g}$-Probe entspricht $80\,\mathrm{g}$. Der erste Teil ist also größer als der zweite, während die Menge, die er in diesen Proben darstellt, geringer ist.
:::

:::esempio{titolo="Einen Bruch mit einer Dezimalzahl vergleichen"}
Eine Stichprobe A hat Massenfraktion $\dfrac{3}{20}$ und eine Stichprobe B Massenfraktion $0{,}16$. Da $0{,}16$ sechzehn Hundertsteln entspricht, lassen sich beide Brüche mit dem Nenner hundert schreiben. Man erhält $\dfrac{3}{20}=\dfrac{15}{100}<\dfrac{16}{100}$. Die Probe B hat den größeren Massenanteil.

Der Unterschied zwischen den beiden Brüchen ist $\dfrac{1}{100}$. Zwei Proben von jeweils $500\,\mathrm{g}$, eine von jeder Zusammensetzung, enthalten daher Massen des Bauteils, die sich um $5\,\mathrm{g}$ unterscheiden. Wenn die Proben unterschiedliche Massen haben, multiplizieren Sie zunächst jeden Bruch mit seiner eigenen Probenmasse und dann den Unterschied zwischen den Komponentenmassen finden.
:::

## Summen und Differenzen

:::definizione{#somma-frazioni titolo="Gemeinsamer Nenner"}
Um Brüche hinzuzufügen oder zu subtrahieren, müssen wir Teile gleicher Größe zählen. Für Brüche mit positiven Nennern $b$ und $d$ ist ein gemeinsamer Nenner $bd$. Die Neuschreibung beider Brüche mit diesem Nenner gibt
$$
\begin{aligned}
\frac{a}{b}+\frac{c}{d}&=\frac{ad+bc}{bd},\\[6pt]
\frac{a}{b}-\frac{c}{d}&=\frac{ad-bc}{bd}.
\end{aligned}
$$
Jedes gemeinsame Vielfache der Nenner ergibt das gleiche Ergebnis. Das am wenigsten verbreitete Vielfache reduziert oft die Anzahl der Schritte, indem es die Zwischenzähler kleiner hält.
:::

:::esempio{titolo="Eine Hälfte plus ein Drittel"}
Die beiden Teile beziehen sich auf das gleiche Ganze. Da das am wenigsten verbreitete Vielfache von $2$ und $3$ $6$ ist, ist die Hälfte gleich drei-sechstel und ein Drittel gleich zwei-sechstel. Daher
$$
\begin{aligned}
\frac{1}{2}+\frac{1}{3}
&=\frac{3}{6}+\frac{2}{6}\\[6pt]
&=\frac{5}{6}.
\end{aligned}
$$
Wenn das Ganze ein Liter ist, gibt das Hinzufügen eines Drittels eines Liters zu einem halben Liter fünf-sechstel eines Liters. Die Summe ist weniger als ein Liter, weil der sechste Teil leer bleibt.

::grafico{assi=0 uguale=1 xmin=-0.5 xmax=6.7 ymin=-0.5 ymax=1.9 poligoni="0,0 3,0 3,0.7 0,0.7;3,0 5,0 5,0.7 3,0.7" linee="0,0 6,0 6,0.7 0,0.7 0,0;1,0 1,0.7;2,0 2,0.7;3,0 3,0.7;4,0 4,0.7;5,0 5,0.7" etichette="1.4,1.05,Metà;3.95,1.05,Un terzo;5.5,-0.25,Libero" titolo="Drei Sechstel und zwei Sechstel nehmen zusammen fünf der sechs gleichen Teile ein."}
:::

:::esempio{titolo="Verschiebungen mit Vorzeichen"}
Ein Schieber bewegt $\dfrac{7}{10}\,\mathrm{m}$ auf einer geraden Spur in die positive Richtung und dann $\dfrac{3}{4}\,\mathrm{m}$ in die entgegengesetzte Richtung. Die Nettoverdrängung ist die signierte Summe. Der gemeinsame Nenner ist $20$, also
$$
\begin{aligned}
\Delta x
&=\left(\frac{7}{10}-\frac{3}{4}\right)\,\mathrm{m}\\[6pt]
&=\left(\frac{14}{20}-\frac{15}{20}\right)\,\mathrm{m}\\[6pt]
&=-\frac{1}{20}\,\mathrm{m}.
\end{aligned}
$$
Das negative Vorzeichen zeigt die Richtung der resultierenden Verschiebung an. Um die zurückgelegte Strecke zu finden, fügen Sie die Längen der beiden Strecken hinzu. In diesem Beispiel ist die Entfernung $\dfrac{29}{20}\,\mathrm{m}$.
:::

:::osservazione{titolo="Exaktes Kürzen und Runden"}
Die Vereinfachung eines Bruchs bewahrt seinen Wert. Eine Dezimalstelle wird in der Regel umgerundet. Zum Beispiel entspricht $\dfrac{5}{12}$ genau $\dfrac{10}{24}$, während $0{,}42$ eine Annäherung ist. In einer Mehrschrittberechnung können wir den genauen Wert bis zur letzten Zeile behalten. Der Rundungsfehler betrifft dann nur das Ergebnis, das mit der erforderlichen Anzahl von Ziffern ausgedrückt wird.
:::

:::attenzione{titolo="Summe von Anteilen und Gesamtbruchteil"}
Zähler und Nenner getrennt hinzuzufügen, gibt nicht die Summe von zwei Brüche an. $\dfrac{1}{2}+\dfrac{1}{3}$ ergibt zum Beispiel $\dfrac{5}{6}$, während $\dfrac{1+1}{2+3}=\dfrac{2}{5}$. Der zweite Ausdruck beantwortet eine andere Frage. Wenn wir einen Ball aus einer Gruppe von zwei und einen aus einer Gruppe von drei nehmen, wählen wir zwei von fünf Bällen aus. In diesem Fall vergleichen wir die ausgewählte Gesamtzahl mit der verfügbaren Gesamtzahl. Um ein halbes und ein Drittel desselben Ganzen hinzuzufügen, drücken wir beide Teile mit der gleichen Unterteilung des Ganzen aus.
:::

## Produkte und Quotienten

:::definizione{#operazioni titolo="Produkt und Quotient von Brüchen"}
Für $b,d>0$ ist das Produkt
$$
\frac{a}{b}\cdot\frac{c}{d}=\frac{ac}{bd}.
$$
Wenn $c\ne0$ auch hält, ist der Quotient
$$
\frac{a}{b}:\frac{c}{d}=\frac{a}{b}\cdot\frac{d}{c}=\frac{ad}{bc}.
$$
**Recyproca** von $\dfrac{c}{d}$ ist $\dfrac{d}{c}$, da ihr Produkt $1$ wert ist. Division fragt, welche Zahl, wenn multipliziert mit dem Divisor, gibt die Dividende. Die Vervielfachung der Dividende durch die Gegenseitigkeit gibt genau diese Zahl.
:::

:::esempio{titolo="Ein Bruchteil einer Portion"}
Ein rechteckiges Becken hat $240\,\mathrm{cm^2}$ Oberfläche. Ein Streifen nimmt drei Viertel seiner Breite ein. Zwei Drittel der Höhe dieses Streifens ist bedeckt. Da Breite und Höhe des abgedeckten Rechtecks die angegebenen Brüche der ursprünglichen Dimensionen sind, ist sein Bereich
$$
\begin{aligned}
A
&=\frac{3}{4}\cdot\frac{2}{3}\cdot240\,\mathrm{cm^2}\\[6pt]
&=\frac{1}{2}\cdot240\,\mathrm{cm^2}
=120\,\mathrm{cm^2}.
\end{aligned}
$$

::grafico{assi=0 uguale=1 xmin=-0.45 xmax=4.85 ymin=-0.45 ymax=3.65 poligoni="0,0 3,0 3,2 0,2" linee="0,0 4,0 4,3 0,3 0,0;1,0 1,3;2,0 2,3;3,0 3,3;0,1 4,1;0,2 4,2" etichette="1.45,3.28,Tre colonne su quattro;1.44,0.45,Parte ricoperta" titolo="Der bedeckte Teil umfasst sechs der zwölf flächengleichen Rechtecke."}
:::

:::esempio{titolo="Ganze Portionen und Rest"}
Ein Behältnis enthält $\dfrac{3}{4}\,\mathrm{L}$. Jede Portion benötigt $\dfrac{1}{5}\,\mathrm{L}$. Die Verteilung des verfügbaren Volumens nach Volumen pro Portion ergibt
$$
\begin{aligned}
\frac{\frac{3}{4}\,\mathrm{L}}{\frac{1}{5}\,\mathrm{L}}
&=\frac{3}{4}\cdot5
=\frac{15}{4}.
\end{aligned}
$$
Der Wert liegt zwischen $3$ und $4$, also gibt es drei ganze Portionen. Um den Rest zu finden, subtrahieren Sie das Volumen der drei Teile vom ursprünglichen Volumen.
$$
\begin{aligned}
V_{\mathrm{avanzo}}
&=\left(\frac{3}{4}-3\cdot\frac{1}{5}\right)\,\mathrm{L}\\[6pt]
&=\left(\frac{15}{20}-\frac{12}{20}\right)\,\mathrm{L}
=\frac{3}{20}\,\mathrm{L}.
\end{aligned}
$$
Das anfängliche Verhältnis ist dimensionslos. Der Rest ist ein Volumen, also wird es in Litern ausgedrückt.
:::

:::osservazione{titolo="Gemeinsame Faktoren in Produkten"}
Bei einem Produkt aus Brüchen kann ein Faktor, der einem Zähler und Nenner gemeinsam ist, vereinfacht werden, auch wenn sie zu verschiedenen Brüche gehören. Zum Beispiel,
$$
\begin{aligned}
\frac{14}{15}\cdot\frac{25}{21}
&=\frac{2\cdot7\cdot5\cdot5}{3\cdot5\cdot3\cdot7}\\[6pt]
&=\frac{2\cdot5}{3\cdot3}
=\frac{10}{9}.
\end{aligned}
$$
Eine Stornierung ist möglich, da das Produkt als ein einziger Bruch geschrieben werden kann. In dieser Form sind sowohl Zähler als auch Nenner Produkte. Factoring hilft uns auch, das Ergebnis durch Schätzung zu überprüfen. Hier ist der erste Faktor etwas kleiner als $1$ und der zweite ist nah an $1{,}2$. Die berechnete Ware liegt in der Regel zwischen $1$ und $1{,}2$.
:::

## Verhältnisse und Proportionen

:::definizione{#rapporto-unitario titolo="Verhältnis und Wert pro Einheit"}
Die **Ratio** einer Menge $a$ bis einer nichtzero Menge $b$ wird $\dfrac{a}{b}$ geschrieben. Wenn beide die gleiche Einheit haben und in dieser Einheit ausgedrückt werden, storniert sie. $\dfrac{50\,\mathrm{mL}}{200\,\mathrm{mL}}=\dfrac{1}{4}$ sagt uns zum Beispiel, dass $50\,\mathrm{mL}$ ein Viertel von $200\,\mathrm{mL}$ ist.

Sind die Mengen unterschiedlicher Art, so behält das Verhältnis eine zusammengesetzte Einheit. Ein Objekt, das sich gleichmäßig über $18\,\mathrm{m}$ in $6\,\mathrm{s}$ bewegt, hat Geschwindigkeit $3\,\mathrm{m/s}$. Der Punkt $3$ gibt die in einer Sekunde zurückgelegten Meter. Da die Geschwindigkeit konstant ist, ergibt die Multiplikation dieser Strecke pro Zeiteinheit mit der Dauer die über das Intervall zurückgelegte Strecke.
:::

::::teorema{#proporzioni titolo="Grundeigenschaft von Proportionen"}
Für die reellen Zahlen $a,b,c,d$ mit $b,d\ne0$ ist der **Anteil** $\dfrac{a}{b}=\dfrac{c}{d}$ gleichbedeutend mit der Gleichheit $ad=bc$. Diese Eigenschaft erlaubt es uns, ein Unbekanntes zu finden, wenn zwei Verhältnisse dieselbe Beziehung beschreiben.

:::dimostrazione
Die Vervielfachung beider Seiten des Anteils um $bd$ ergibt $ad$ links und $bc$ rechts. Da $b,d\ne0$ können wir auch beide Seiten von $ad=bc$ durch $bd$ teilen, um den Anteil wieder zu gewinnen. Die beiden Bedingungen sind daher gleichwertig.
:::
::::

:::esempio{titolo="Zwei Entnahmen aus derselben Lösung"}
Eine homogene Lösung enthält $4\,\mathrm{g}$ Lösung in $200\,\mathrm{mL}$. Die Homogenität gewährleistet in jeder Probe das gleiche Verhältnis zwischen der Masse der Lösung und dem Volumen. indiziert mit $m$ die in diesem Anhang enthaltene Lösungsmasse $50\,\mathrm{mL}$, Sie haben
$$
\begin{aligned}
\frac{m}{50\,\mathrm{mL}}&=\frac{4\,\mathrm{g}}{200\,\mathrm{mL}},\\[6pt]
m&=4\,\mathrm{g}\cdot\frac{50\,\mathrm{mL}}{200\,\mathrm{mL}}
=1\,\mathrm{g}.
\end{aligned}
$$
Die Probe hat ein Viertel des angegebenen Volumens, also enthält sie ein Viertel der Masse der gelösten Lösung. Der Punkt mit horizontaler Koordinaten $50$ und vertikaler Koordinaten $1$ liegt auf der gleichen Linie wie der Punkt mit horizontaler Koordinaten $200$ und vertikaler Koordinaten $4$.

::grafico{f="x/50" xmin=0 xmax=249.9 ymin=0 ymax=5.2 nomi="V,m" punti="50,1;200,4" segmenti="50,0,50,1;0,1,50,1;200,0,200,4;0,4,200,4" etichette="57,0.81,(50, 1);153,4.16,(200, 4)" legenda="m=\dfrac{V}{50}" titolo="Masse des gelösten Stoffs in Gramm als Funktion des Lösungsvolumens in Millilitern."}
:::

:::attenzione{titolo="Ein veränderliches Verhältnis erfordert ein anderes Modell"}
Ein in einem einzigen Fall gemessenes Verhältnis ergibt nicht, dass zwei Mengen direkt proportional sind. Ein Sensor beispielsweise erfasst $5\,\mathrm{cm}$ bei $t=0\,\mathrm{s}$ und $11\,\mathrm{cm}$ bei $t=3\,\mathrm{s}$. Wenn die Position gleichmäßig ansteigt, beträgt die Erhöhung $2\,\mathrm{cm}$ pro Sekunde. Wenn sich die Zeit von $3$ auf $6\,\mathrm{s}$ verdoppelt, erreicht die Position $17\,\mathrm{cm}$ statt $22\,\mathrm{cm}$. Es ist die Veränderung in der Position im Vergleich zu $5\,\mathrm{cm}$, die verdoppelt.
:::

:::esempio{titolo="Direkte und umgekehrte Proportionalität"}
Eine Flüssigkeit nimmt ein Volumen von $12\,\mathrm{L}$ ein. Wenn wir es auf sechs identische Behälter verteilen und sie auf die gleiche Ebene füllen, dann hält jeder $2\,\mathrm{L}$. Mit acht Behältern beträgt die Menge je Behälter $\dfrac{12}{8}\,\mathrm{L}=1{,}5\,\mathrm{L}$. Die Anzahl der Container bleibt konstant, mal das Volumen pro Container. Das Verhältnis dieser Mengen ändert sich, so dass die Beziehung umgekehrt ist.

Umgekehrt, wenn jeder Container immer halten muss $2\,\mathrm{L}$, die Erhöhung der Anzahl der Container erhöht das Gesamtvolumen. Das Verhältnis von Gesamtvolumen zu Anzahl der Container beträgt dann immer $2\,\mathrm{L}$ pro Container. Vor der Festlegung eines Anteils, welche Menge das Problem festhält.
:::

## Prozentsätze und Grundwerte

:::definizione{#percentuali titolo="Prozentsatz und Bruchteil des Grundwerts"}
**%** $p\%$ ist die Zahl $\dfrac{p}{100}$. Bei einer Basis $B>0$ ist der entsprechende Teil $A=\dfrac{p}{100}B$. Umgekehrt, wenn der Teil und die Basis bekannt sind, teilen Sie die erstere durch die letztere und drücken das Verhältnis in Hundertsteln. Die Basis ist die Menge, die die Referenzsumme darstellt.

In einem Gemisch vergleicht der Massenprozentsatz die Masse eines Bauteils mit der Masse des gesamten Gemisches. In einer Lösung, die nur einen gelösten und ein Lösungsmittel enthält, ist die Gesamtmasse die Summe ihrer Massen. Wenn die Massen daher getrennt angegeben werden, fügen Sie sie vor der Berechnung des Verhältnisses hinzu.
:::

:::esempio{titolo="Gleiche Masse des gelösten Stoffs bei zwei Gesamtmengen"}
Eine Lösung mit $100\,\mathrm{g}$ und eine Lösung mit $25\,\mathrm{g}$ enthält jeweils $5\,\mathrm{g}$ Lösung. Ihre Massenfraktionen sind
$$
\frac{5\,\mathrm{g}}{100\,\mathrm{g}}=\frac{5}{100}=5\%,
\qquad
\frac{5\,\mathrm{g}}{25\,\mathrm{g}}=\frac{20}{100}=20\%.
$$
Die Lösung hat in beiden Fällen die gleiche Masse. Die zweite Lösung hat ein Viertel der Gesamtmasse, so dass ihre Massenfraktion viermal so groß ist.

::grafico{assi=0 uguale=1 xmin=-5 xmax=106 ymin=-6 ymax=46 poligoni="0,28 5,28 5,34 0,34;0,8 5,8 5,14 0,14" linee="0,28 100,28 100,34 0,34 0,28;5,28 5,34;0,8 25,8 25,14 0,14 0,8;5,8 5,14" etichette="24,38,Totale 100 g;27,11,Totale 25 g;8,3,In colore 5 g di soluto" titolo="Im gemeinsamen Maßstab sind die farbigen Teile gleich lang und die beiden Gesamtstrecken unterschiedlich lang."}
:::

:::esempio{titolo="Den Grundwert aus dem Anteil bestimmen"}
In einer Lösung von $18\,\mathrm{g}$ beträgt der Massenanteil $12\%$. indiziert mit $B$ die Gesamtmasse, die Zahl bedeutet, dass zwölf Cent $B$ gültig $18\,\mathrm{g}$. Der Faktor $\dfrac{12}{100}$ ist positiv, so dass Sie es teilen können.
$$
\begin{aligned}
\frac{12}{100}B&=18\,\mathrm{g},\\[6pt]
B&=18\,\mathrm{g}\cdot\frac{100}{12}=150\,\mathrm{g}.
\end{aligned}
$$
Die Masse des Lösungsmittels beträgt $150\,\mathrm{g}-18\,\mathrm{g}=132\,\mathrm{g}$, wenn die Lösung nur die Lösung und das Lösungsmittel enthält. Diese Subtraktion beginnt daher mit der gerade berechneten Gesamtmasse.
:::

::::teorema{#frazione-dal-rapporto titolo="Anteil am Ganzen aus dem Verhältnis zweier Bestandteile"}
Eine binäre Mischung enthält zwei Komponenten mit $a>0$ und $b>0$, deren Verhältnis $\dfrac{a}{b}=\dfrac{h}{k}$ mit $h,k>0$ ist. Der Massenanteil der ersten Komponente ist dann
$$
\frac{a}{a+b}=\frac{h}{h+k}.
$$
Dieses Ergebnis gilt, wenn ein Problem das Verhältnis von gelöstem zu Lösungsmittel anstelle der Zusammensetzung ergibt. Wenn beispielsweise das Verhältnis von gelöstem zu Lösungsmittel $\dfrac{3}{17}$ beträgt, macht der Löser $\dfrac{3}{3+17}=\dfrac{3}{20}$ der Gesamtmasse oder $15\%$ aus.

:::dimostrazione
Die Gesamtmasse in Bezug auf $b$ ausdrücken. Der Anteil ergibt $a=\dfrac{h}{k}\,b$, also $a+b=\dfrac{h}{k}\,b+b=\dfrac{h+k}{k}\,b$. Die Summe ist positiv, so dass die Division $a$ durch $a+b$ ergibt
$$
\frac{a}{a+b}=\frac{\frac{h}{k}\,b}{\frac{h+k}{k}\,b}=\frac{h}{h+k}.
$$
Im letzten Schritt wurden die Faktoren $b$ und $\dfrac{1}{k}$ vereinfacht, die beide nicht von Null waren.
:::
::::

:::attenzione{titolo="Verhältnis der Bestandteile und Anteil am Ganzen"}
Wenn das Verhältnis der Lösmasse zur Lösungsmittelmasse in einem binären Gemisch $\dfrac{2}{3}$ beträgt, entspricht die Gesamtmasse fünf Teilen. Die Lösung entspricht somit $\dfrac{2}{5}=40\%$ der Gesamtsumme. Der Nenner des Bruchs $\dfrac{2}{3}$ ist die Masse des Lösungsmittels allein.
:::

:::osservazione{titolo="Ergänzende Prozentsätze und Prozentsätze über hundert"}
Besteht ein Material aus nur zwei Stoffen, addieren sich ihre Massenfraktionen zu $1$. Wenn also der erste Stoff $37\%$ der Gesamtmasse ausmacht, dann ist der zweite $63\%$. Wir können die Prozentsätze addieren, weil ihr Nenner die gleiche Gesamtmasse ist.

Ein Prozentsatz kann über hundert Prozent liegen, wenn der verglichene Wert größer als der Grundwert ist. Zum Beispiel hat eine $120\,\mathrm{g}$ Probe eine Masse, die $150\%$ der Masse einer $80\,\mathrm{g}$ Probe entspricht. Hier vergleichen wir die Massen zweier verschiedener Objekte. Wenn wir eine Komponente mit ihrer eigenen Mischung vergleichen, ist die Masse des Teils kleiner oder gleich der Summe, so dass der Prozentsatz zwischen Null und Hundert liegt.
:::

## Prozentuale Änderungen

:::definizione{#variazioni titolo="Relative Änderung und Änderungsfaktor"}
Wenn $x_0>0$ der Anfangswert und $x_1$ der Endwert in derselben Einheit ist, beträgt die **relative Änderung** $r=\dfrac{x_1-x_0}{x_0}$. Ausgestellt als Prozentsatz, ist es $(100r)\%$. Ein positives Vorzeichen deutet auf eine Zunahme und ein negatives Vorzeichen auf eine Abnahme hin. Die Identität $x_1-x_0=rx_0$ gibt $x_1=x_0(1+r)$. Die Zahl $1+r$ ist der multiplikative Faktor für die Veränderung.

Eine Erhöhung um $p\%$ entspricht einem Faktor von $1+\dfrac{p}{100}$. Eine Abnahme um $p\%$ entspricht einem Faktor von $1-\dfrac{p}{100}$. Diese Faktoren multiplizieren den vollen Startwert. Um die Änderung allein zu erhalten, multiplizieren Sie in den Einheiten der Menge den Ausgangswert mit $r$.
:::

:::esempio{titolo="Änderungen mit aufeinanderfolgenden Bezugswerten"}
Ein Tank enthält $100\,\mathrm{L}$. Das Volumen steigt um $20\%$ und sinkt dann um $20\%$ des erreichten Wertes. Der erste Faktor ist $\dfrac{6}{5}$ und der zweite $\dfrac{4}{5}$. Da der zweite Faktor für den Zwischenwert gilt, ergibt sich
$$
\begin{aligned}
V_1&=100\,\mathrm{L}\cdot\frac{6}{5}=120\,\mathrm{L},\\[6pt]
V_2&=120\,\mathrm{L}\cdot\frac{4}{5}=96\,\mathrm{L}.
\end{aligned}
$$
Der zweite Schritt subtrahiert $24\,\mathrm{L}$, weil sein Referenzwert $120\,\mathrm{L}$ beträgt. Die Gesamtänderung beträgt $\dfrac{96-100}{100}=-\dfrac{4}{100}$, so dass das Endvolumen $4\%$ niedriger ist als das Anfangsvolumen.

::grafico{assi=0 uguale=1 xmin=-0.65 xmax=3.55 ymin=-0.4 ymax=4.75 vettori="-0.2,0,3.35,0;-0.2,0,-0.2,4.55" unicolore=1 punti="0,2;1.4,4;2.8,1.6" linee="0,2 1.4,4 2.8,1.6" segmenti="-0.2,1,3.1,1;-0.2,2,3.1,2;-0.2,3,3.1,3;-0.2,4,3.1,4" etichette="-0.58,0,80;-0.58,1,90;-0.62,2,100;-0.62,3,110;-0.62,4,120;-0.18,4.61,V (L);-0.10,-0.27,Inizio;1.27,-0.27,Aumento;2.52,-0.27,Diminuzione;2.94,1.58,96 L" titolo="Die senkrechte Skala beginnt bei $80\,\mathrm{L}$. Die Strecken verbinden die drei berechneten Volumina."}
:::

::::teorema{#variazioni-successive titolo="Zwei prozentuale Änderungen verknüpfen"}
Ein Anfangswert $x_0>0$ wird einer relativen Veränderung $r_1$, mit $r_1>-1$ und dann einer relativen Änderung $r_2$ auf der Grundlage des erreichten Wertes unterzogen. Die Annahme $r_1>-1$ stellt sicher, dass der Zwischenwert positiv ist und als Basis dienen kann. Der Endwert ist $x_2=x_0(1+r_1)(1+r_2)$, und die Gesamtrelation ist
$$
r=r_1+r_2+r_1r_2.
$$
Diese Formel gibt die Gesamtänderung an, ohne den Anfangswert zu verlangen. So ergibt beispielsweise eine Erhöhung um $20\%$, gefolgt von einer Abnahme um $20\%$, $r=\dfrac{1}{5}-\dfrac{1}{5}-\dfrac{1}{25}=-\dfrac{4}{100}$, eine Abnahme um $4\%$ für jeden Ausgangswert. Wenn $r_1$ und $r_2$ nicht Null sind, ist der Term $r_1r_2$ nicht Null, so dass die Gesamtänderung von der Summe $r_1+r_2$ abweicht.

:::dimostrazione
Wenden Sie die Definition des multiplikativen Faktors zweimal an. Der erste Schritt gibt $x_1=x_0(1+r_1)$, was positiv ist, weil $x_0>0$ und $1+r_1>0$. Der zweite Schritt nutzt $x_1$ als Basis, also $x_2=x_1(1+r_2)=x_0(1+r_1)(1+r_2)$. Da $x_0>0$, dividiert durch $x_0$ gibt
$$
\begin{aligned}
r&=\frac{x_2-x_0}{x_0}=(1+r_1)(1+r_2)-1\\[6pt]
&=1+r_1+r_2+r_1r_2-1\\[6pt]
&=r_1+r_2+r_1r_2.
\end{aligned}
$$
:::
::::

:::esempio{titolo="Verringerung zum Ausgleich einer Erhöhung"}
Eine Messung steigt von $40$ auf $50$. Die relative Zunahme ist $\dfrac{50-40}{40}=\dfrac{1}{4}$, also ist die prozentuale Zunahme $25\%$. Um auf $40$ zurückzukehren, müssen wir $10$ ab $50$ subtrahieren. Die relative Abnahme beträgt daher $\dfrac{10}{50}=\dfrac{1}{5}$ oder $20\%$. In Bezug auf die Faktoren, $\dfrac{5}{4}\cdot\dfrac{4}{5}=1$. Um eine Veränderung mit einem positiven Faktor umzukehren, muss der nächste Faktor sein Gegenwert sein.
:::

:::osservazione{titolo="Prozentpunkte und relative Änderung"}
Steigt der Massenprozentsatz von $10\%$ auf $12\%$, beträgt der Unterschied zwei **Prozentpunkte**. Im Verhältnis zum Ausgangswert beträgt die Veränderung der Massefraktion jedoch $\dfrac{12-10}{10}=\dfrac{1}{5}$ oder $20\%$. Prozentuale Punkte geben den Unterschied zwischen den beiden Ebenen wieder. Prozentuale Veränderung drückt den Unterschied als Bruch der ersten Ebene aus.
:::

:::esempio{titolo="Den Wert vor einer Verringerung bestimmen"}
Nach einem Verlust von $15\%$ ist eine Masse $68\,\mathrm{g}$. Da der Endwert $85\%$ des Ausgangswertes beträgt, beträgt der Multiplikativfaktor $\dfrac{85}{100}$. Die Anfangsmasse ist
$$
\begin{aligned}
m_0
&=68\,\mathrm{g}\cdot\frac{100}{85}\\[6pt]
&=80\,\mathrm{g}.
\end{aligned}
$$
Um dies zu überprüfen, verwenden Sie die Originalbasis. $15\%$ von $80\,\mathrm{g}$ ergibt $12\,\mathrm{g}$, und das Abziehen von $80\,\mathrm{g}$ ergibt $68\,\mathrm{g}$. Summe $15\%$ zu $68\,\mathrm{g}$ Nein, nein $78{,}2\,\mathrm{g}$Weil er die Endstation benutzen würde.
:::

## Gewichtete Mittelwerte und Zusammensetzung

:::definizione{#media titolo="Gewichteter Mittelwert"}
Für zwei Werte $x_1,x_2$ in derselben Einheit und zwei positive Gewichte $w_1,w_2$, die eine gemeinsame Einheit teilen, ist der **gewichtete Durchschnitt**
$$
\overline{x}=\frac{w_1x_1+w_2x_2}{w_1+w_2}.
$$
Das Gewicht bestimmt, wie viel jeder Wert zum Ergebnis beiträgt. Wenn die Gewichte gleich sind, ist das Ergebnis das arithmetische Mittel. Wenn ein Wert das Dreifache des anderen Gewichts hat, trägt er drei Viertel des Gewichts im Durchschnitt bei. Der Durchschnitt hat die gleiche Einheit wie die Werte, weil die gemeinsame Einheit der Gewichte absagt.
:::

:::esempio{titolo="Mischung zweier Lösungen"}
$100\,\mathrm{mL}$ einer Lösung bei $2\,\mathrm{g/L}$ mit $300\,\mathrm{mL}$ einer Lösung derselben Lösung bei $6\,\mathrm{g/L}$ vermischen. Angenommen, die Volumina sind additiv und die Lösung wird konserviert. Das Volumenverhältnis ist $1$ zu $3$. Die erste Stichprobe macht daher ein Viertel des letzten Volumens und die zweite drei Viertel aus.
$$
\begin{aligned}
c_f
&=\frac{1}{4}\cdot2\,\mathrm{g/L}
  +\frac{3}{4}\cdot6\,\mathrm{g/L}\\[6pt]
&=5\,\mathrm{g/L}.
\end{aligned}
$$
Die Endkonzentration liegt näher bei $6\,\mathrm{g/L}$, da diese Probe das größere Volumen hat. Wir können auch die gelösten Massen in den beiden Proben hinzufügen. Die Volumina in Litern sind $0{,}1\,\mathrm{L}$ und $0{,}3\,\mathrm{L}$, so dass die Massen von Lösung $0{,}2\,\mathrm{g}$ bzw. $1{,}8\,\mathrm{g}$. Das Verhältnis zwischen $2\,\mathrm{g}$ und $0{,}4\,\mathrm{L}$ bestätigt das Ergebnis.

::grafico{assi=0 uguale=1 xmin=-0.4 xmax=4.5 ymin=-0.6 ymax=2.15 poligoni="1,0 4,0 4,0.8 1,0.8" linee="0,0 4,0 4,0.8 0,0.8 0,0;1,0 1,0.8" etichette="0.48,1.17,100 mL;2.50,1.17,300 mL;0.48,0.39,2 g/L;2.50,0.39,6 g/L" titolo="Die Breiten stellen die Volumina dar. Die höhere Konzentration erhält das dreifache Gewicht."}
:::

:::esempio{titolo="Anteil einer Probe bestimmen"}
Wir wollen $200\,\mathrm{mL}$ einer Mischung bei $7\,\mathrm{g/L}$, beginnend mit zwei Lösungen derselben Lösung bei $4\,\mathrm{g/L}$ und $9\,\mathrm{g/L}$. Annahme von additiven Volumen und Erhaltung der gelösten. $q$ der Anteil des von der Lösung gelieferten Endvolumens bei $9\,\mathrm{g/L}$ sein. Der Restanteil ist $1-q$. Die Konzentrationen in Gramm pro Liter ausgedrückt, gibt der gewichtete Durchschnitt
$$
\begin{aligned}
7&=4(1-q)+9q\\[6pt]
 &=4+5q,\\[6pt]
q&=\frac{7-4}{9-4}=\frac{3}{5}.
\end{aligned}
$$
Wir brauchen daher $\dfrac{3}{5}\cdot200\,\mathrm{mL}=120\,\mathrm{mL}$ der zweiten Lösung und $80\,\mathrm{mL}$ der ersten. Der Bruch kann auch aus der Konzentrationsskala abgelesen werden. Das Ziel liegt drei Einheiten über der niedrigeren Konzentration in einem Abstand von fünf Einheiten.
:::

::::teorema{#intervallo-medie titolo="Wertebereich eines gewichteten Mittelwerts"}
$x_1\le x_2$ seien zwei Werte und $w_1,w_2$ zwei positive Gewichte. Der gewichtete Durchschnitt liegt im Intervall von $x_1$ bis $x_2$. Wenn $x_1<x_2$, liegt der Durchschnitt strikt zwischen den beiden Endpunkten. Diese Eigenschaft schließt Ergebnisse aus, die mit den Mischungsdaten unvereinbar sind.

:::dimostrazione
Das relative Gewicht des zweiten Wertes wird mit $q=\dfrac{w_2}{w_1+w_2}$ angegeben. Da beide Gewichte positiv sind, $0<q<1$. Schreiben Sie $\overline{x}=x_1+q(x_2-x_1)$. Der Unterschied $x_2-x_1$ ist nicht negativ. Das Produkt für $q$ liegt somit zwischen Null und der Differenz selbst. Wenn man $x_1$ zusammenzählt, erhält man das gewünschte Intervall, wobei die Unterschiede bei positiven Werten sehr gering sind.
:::
::::

:::osservazione{titolo="Die geforderte Konzentration prüfen"}
Bei zwei Lösungen mit $2\,\mathrm{g/L}$ bzw. $7\,\mathrm{g/L}$ liegt eine Mischung mit jeweils einem positiven Volumen bei einer Konzentration von mehr als $2\,\mathrm{g/L}$ und weniger als $7\,\mathrm{g/L}$ unter den Annahmen des Modells. Um genau $7\,\mathrm{g/L}$ zu erhalten, müssen wir nur die zweite Probe verwenden. Das Gesamtvolumen bestimmt, wie viel von jeder Probe benötigt wird, während die Zielkonzentration ihr Verhältnis bestimmt.
:::

:::attenzione{titolo="Die Gewichte hängen von der Erhaltungsgröße ab"}
Berechnen Sie den Massenprozentsatz in einem Gemisch, indem Sie die Proben mit der Masse gewichten. Berechnen Sie die Massenkonzentration, ausgedrückt als Masse pro Volumeneinheit, indem Sie die Proben in Volumengewichten, wenn die Volumen additiv sind und die gelöste Masse erhalten bleibt. Das arithmetische Mittel der beiden Konzentrationen im Beispiel wäre $4\,\mathrm{g/L}$, was einen Wert von $5\,\mathrm{g/L}$ ergibt. Diese Berechnung würde Proben unterschiedlicher Volumen das gleiche Gewicht zuweisen.
:::
