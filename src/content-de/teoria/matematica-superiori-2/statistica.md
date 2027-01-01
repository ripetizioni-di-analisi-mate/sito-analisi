---
titolo: "Deskriptive Statistik"
sommario: "Von Häufigkeiten zur Verteilungsform. Gewichtetes Mittel, Median und Quartile, Abweichungen, deskriptive Varianz und Standardabweichung."
---

## Was die Beobachtungen aussagen

:::definizione{#dati titolo="Statistische Einheit, Merkmal und Bezugsgruppe"}
Die **beschreibende Statistik** sammelt Daten und fasst sie in Tabellen, Diagrammen und einigen wenigen Zahlen zusammen, den sogenannten **Kennzahlen**.

Jedes Datenstück bezieht sich auf eine **Einheit**, d.h. das Objekt oder die Person, auf dem die Messung vorgenommen wird: eine Busfahrt, ein Schüler, ein Labortest.

- Die **Bevölkerung** ist die Menge aller Einheiten, auf die sich die Erhebung bezieht, z.B. alle Fahrten einer Busstrecke innerhalb eines Monats.
- Eine **Stichprobe** ist ein Teil der Bevölkerung, z.B. zwanzig Rennen, die in diesem Monat ausgewählt wurden.

Die **variable** ist die Eigenschaft, die auf jeder Einheit beobachtet wird. Die Werte, die die Variable nimmt, werden als ihre **Werte oder Kategorien** bezeichnet.

- Die Variable ist **kategorisch**, wenn ihre Werte in Worten ausgedrückte Kategorien sind, wie die verwendete Busstrecke.
- Es ist **ordentlich quantitativ**, wenn die Modi sind verschiedene Zahlen untereinander, wie die Anzahl der Haltestellen ($12$ oder $13$, nie $12{,}5$).
- Es ist **stetig quantitativ**, wenn die Messung jeden Wert eines Bereichs, wie die Dauer der Reise (z. B. $23{,}4$ Minuten) annehmen kann.

$N$ bezeichnet die Anzahl der **Beobachtungen**, d.h. der zu beschreibenden Daten. Die gleiche Einheit kann mehrere Beobachtungen geben. Wird die Fahrzeit des gleichen Busses fünfmal gemessen, so sind die fünf Dauern fünf Beobachtungen, also $N=5$, aber sie stammen aus einem einzigen Fahrzeug. Um die Pünktlichkeit zweier Strecken zu vergleichen, gibt man den Zeitraum der Messungen, die Maßeinheit, die geplante Zeit und das Kriterium an, mit dem die Fahrten gewählt werden, so dass die Daten für die beiden Strecken auf die gleiche Weise erhoben werden.
:::

:::osservazione
Der Mittelwert der um acht Uhr morgens aufgezeichneten Verspätungen, d.h. die Summe dieser Verspätungen, geteilt durch die Anzahl der Fahrten, beschreibt nur die acht Uhr langen Fahrten. Um Schlussfolgerungen über alle Tagesreisen zu ziehen, müssen die Daten auch die anderen Male enthalten. Eine größere Zahl von Daten, die um acht Uhr erhoben wurden, liefert nur detailliertere Informationen über diese Zeit.
:::

## Häufigkeiten und unterschiedlich große Gruppen

:::definizione{#frequenze titolo="Anzahlen und Anteile"}
Die absolute **Häufigkeit** $n_i$ eines Modus ist die Anzahl der Beobachtungen, die diese Modus haben. Der unten geschriebene Index $i$ unterscheidet die Werte: $n_1$ ist die Zählung des ersten Wertes, $n_2$ die Zählung des zweiten und so weiter.

Die **relative Häufigkeit** $f_i$ ist die absolute Häufigkeit geteilt durch die Gesamtzahl $N>0$ der Beobachtungen:
$$
f_i=\frac{n_i}{N}.
$$
Die relative Häufigkeit ergibt mit $100$ multipliziert die **Prozentfrequenz** $100f_i\,\%$. Wenn $6$ Schüler von $N=24$ zur Schule gehen, ist die absolute Häufigkeit $6$, die relative Häufigkeit $\dfrac{6}{24}=\dfrac14=0{,}25$ und die Prozentrate $25\%$.

Die Kategorien sind **abgetrennt**, wenn keine Beobachtung zwei Kategorien auf einmal hat, und sie **bedecken alle Beobachtungen**, wenn jede Beobachtung eine hat. In diesem Fall wird jede Beobachtung genau einmal gezählt, also:

- die absoluten Häufigkeiten bis zu $N$ betragen;
- Die relativen Häufigkeiten addieren sich zu $\dfrac{N}{N}=1$, das heißt $100\%$.

Wenn die Werte in zunehmender Reihenfolge aufgeführt sind, ist die **kumulative Häufigkeit** eines Wertes die Anzahl der Beobachtungen, die kleiner oder gleich diesem Wert sind. Es wird durch Hinzufügen der Häufigkeit dieses Wertes und der Häufigkeiten aller kleineren Werte gewonnen. Für die Werte $1$, $2$, $5$ mit Häufigkeiten $1$, $4$, $1$ sind die kumulativen Häufigkeiten $1$, dann $1+4=5$, dann $5+1=6$.
:::

:::esempio{titolo="Gleiche Anzahl bei unterschiedlichem Anteil"}
Ein Labor zählt die Wiederholungsversuche in zwei getrennten Schichten, d. h. ohne gemeinsame Personen. In der ersten Sitzung werden $8$ von $20$ Tests wiederholt, in der zweiten $8$ von $40$. Die absoluten Häufigkeiten sind gleich, während die relativen Häufigkeiten unterschiedlich sind:
$$
\frac{8}{20}=\frac{40}{100}=40\%,\qquad \frac{8}{40}=\frac{20}{100}=20\%.
$$
Die Anzahl der Stationen, die für Wiederholungen eingerichtet werden, hängt von der Anzahl ab, also sind es acht in beiden Sitzungen. Wie häufig es ist, den Test in jeder Sitzung zu wiederholen, wird stattdessen von den Proportionen gelesen, weil jeder Anteil die Zählung mit der Summe seiner eigenen Sitzung vergleicht. Im Diagramm ist die Höhe der einzelnen Sitzungsleiste ihr Prozentsatz.

::grafico{xmin=-0.35 xmax=3.3 ymin=0 ymax=50 nomi="s,p" poligoni="0.73,0 1.27,0 1.27,40 0.73,40;1.73,0 2.27,0 2.27,20 1.73,20" etichette="0.81,43,40%;1.81,23,20%" titolo="Für die Schicht $s$ zeigt die Höhe den prozentualen Anteil $p$ wiederholter Versuche an allen Versuchen dieser Schicht"}

Der Anteil der beiden Sitzungen zusammen ergibt sich aus der Zählung und der Summe:
$$
\frac{8+8}{20+40}=\frac{16}{60}=\frac4{15}\approx26{,}7\%.
$$
Die beiden Sitzungen tragen jeweils acht Tests zum Zähler bei. Im Nenner trägt die zweite Sitzung $40$ Personen bei, doppelt so viele wie die erste, so dass der kombinierte Anteil näher an $20\%$ ist als bei $40\%$. Aus demselben Grund unterscheidet sich der kombinierte Anteil vom Mittelwert der beiden Proportionen, d. h. $\dfrac{40\%+20\%}{2}=30\%$.
:::

## Diagramme, Skalen und Histogramme

:::osservazione{#grafici titolo="Was Höhe und Fläche darstellen"}
In einem **bar-Diagramm** hat jeder Wert oder jede Kategorie einen eigenen Balken, der von den anderen getrennt ist. Die Höhe des Balkens ist die Zahl oder der Anteil, wie auf der vertikalen Achse angegeben.

In einem **pie Chart** repräsentiert der Kreis das Gesamtbild und jede Kategorie nimmt eine Scheibe auf, die als **sektor** bezeichnet wird. Eine komplette Drehung misst $360^\circ$, dann nimmt ein Modus mit relativer Häufigkeit $f_i$ einen Winkel von $360^\circ\cdot f_i$. So nimmt beispielsweise eine Kategorie mit $25\%$ Antworten $360^\circ\cdot\dfrac14=90^\circ$ auf.

Diese Diagramme stellen dar, wie eine Gesamtzahl geteilt wird, wenn die Kategorien disjunkt sind und alle Antworten abdecken. In diesem Fall addieren sich die Proportionen zu $100\%$ und die Winkel der Sektoren zu $360^\circ$.
:::

:::esempio{titolo="Abweichung und sichtbares Verhältnis unterscheiden"}
Zwei Thermometer in einem Labortest lesen $21$ und $24$ Grad Celsius. Der Unterschied zwischen den beiden Messwerten beträgt $24-21=3$ Grad.

- Im ersten Graphen beginnt die vertikale Achse bei $0$. Die Balken sind $21$ und $24$ hoch, und die zweite ist nur etwas größer als die erste.
- Im zweiten Graphen beginnt die vertikale Achse bei $20$, d.h. die **Basislinie** des Graphen beträgt $20$. Die sichtbaren Teile der Balken sind $21-20=1$ und $24-20=4$ hoch, so dass die zweite sieht viermal die erste.

In beiden Diagrammen unterscheiden sich die Werte um $3$ Grad. Das sichtbare Verhältnis von $4$ ergibt sich, weil die Grade von $0$ bis $20$ in der zweiten Zeichnung fehlen. Das Verhältnis der sichtbaren Höhen entspricht dem Verhältnis der Messwerte nur, wenn die vertikale Achse bei $0$ beginnt, so dass man zwei Werte in einem Graphen vergleicht, bei dem man die Skala und den Wert liest, bei dem die Achse beginnt.

::grafico{xmin=-0.35 xmax=3.3 ymin=0 ymax=27 nomi="s,T" poligoni="0.72,0 1.28,0 1.28,21 0.72,21;1.72,0 2.28,0 2.28,24 1.72,24" etichette="0.91,22.1,21;1.91,25.1,24" titolo="Von der Nulllinie aus liest man die Messwerte $T$ in Grad Celsius der beiden Geräte $s$ ab"}

::grafico{xmin=-0.35 xmax=3.3 ymin=20 ymax=25.5 nomi="s,T" poligoni="0.72,20 1.28,20 1.28,21 0.72,21;1.72,20 2.28,20 2.28,24 1.72,24" etichette="0.91,21.38,21;1.91,24.38,24" titolo="Ein Skalenbeginn bei 20 lässt denselben Unterschied größer erscheinen"}
:::

:::definizione{#istogrammi titolo="Aus der Fläche die Anzahl bestimmen"}
Wenn Messungen, zum Beispiel Dauern, in Intervalle gruppiert werden, werden die Intervalle **Klassen** und der Graph wird **Histogramm** genannt. Die Notation $[2,5)$ bedeutet die Werte von $2$ enthalten bis $5$ ausgeschlossen. Das Symbol $[$ markiert einen Endpunkt, der zur Klasse gehört, das Symbol $)$ einen Endpunkt, der nicht existiert.

Jede Klasse ist die Basis eines Rechtecks. Die **Breite** $h_i$ der Klasse ist die Länge der Basis, zum Beispiel $[2,5)$ hat die Breite $5-2=3$. Enthält die Klasse $n_i$ Daten, so ist die Höhe die **Dichte**
$$
d_i=\frac{n_i}{h_i},
$$
Das heißt, die Anzahl der Daten pro Breiteneinheit. Bei dieser Wahl ist die Fläche des Rechtecks, die Grundzeiten Höhe, $h_i\cdot\dfrac{n_i}{h_i}=n_i$, die Anzahl der Klasse. Wenn stattdessen die Höhe die **relative Dichte** $\dfrac{f_i}{h_i}$ ist, ist die Fläche die relative Häufigkeit $f_i$. Die Bereiche aller Rechtecke addieren sich somit im ersten Fall auf $N$ und im zweiten auf $1$.
:::

:::esempio{titolo="Gleiche Höhe, unterschiedliche Anzahlen"}
In einer Reihe von Messdauern enthalten die Klassen $[0,2)$, $[2,5)$ und $[5,9)$ Minuten $6$, $9$ und $8$ Beobachtungen. Die Breiten sind $2$, $3$ und $4$ Minuten, so dass die Dichten
$$
\frac{6}{2}=3,\qquad \frac{9}{3}=3,\qquad \frac{8}{4}=2
$$
Beobachtungen pro Minute. Die ersten beiden Stäbe erreichen beide Höhe $3$. Die zweite hat jedoch eine Fläche von $3\cdot3=9$, die erste eine Fläche von $2\cdot3=6$, weil die zweite Basis breiter ist. Eine Dauer von genau fünf Minuten geht in die dritte Klasse, weil $5$ in $[5,9)$ enthalten ist und von $[2,5)$ ausgeschlossen ist.

::grafico{xmin=-0.8 xmax=10.2 ymin=-0.35 ymax=4.35 nomi="t,d" poligoni="0,0 2,0 2,3 0,3;2,0 5,0 5,3 2,3;5,0 9,0 9,2 5,2" linee="0,3 2,3 2,0;2,3 5,3 5,0;5,2 9,2 9,0" etichette="0.68,1.25,6;3.25,1.25,9;6.75,0.89,8" titolo="Die Dichte $d$ ist in Beobachtungen pro Minute angegeben. Die Zahlen in den Bereichen geben die Flächeninhalte an."}
:::
## Mittelwert und vorzeichenbehaftete Abweichungen

::::teorema{#media titolo="Häufigkeiten als Gewichte und Summe der Abweichungen"}
Die $N$ Messungen sind mit $x_1,x_2,\ldots,x_N$ gekennzeichnet. Das Symbol $\sum$ (Kapitalsigma, ein griechischer Buchstabe) bezeichnet eine Summe: $\sum_{j=1}^N x_j$ wird "Summe der $x_j$ für $j$ von $1$ bis $N$" gelesen und bedeutet $x_1+x_2+\ldots+x_N$.

Das **arithmetische Mittel** $\bar x$ (gelesen "x bar") von $N>0$ Messungen ist die Summe der Messungen, die durch $N$ geteilt werden.

Wiederholt sich die Messung, so bezeichnet $v_i$ die unterschiedlichen Werte und $n_i$ deren Häufigkeiten. Ein Wert von $v_i$, der $n_i$ mal erscheint, trägt zur Summe mit $n_i v_i$ bei. Der auf diese Weise berechnete Mittelwert wird als **gewichteter Mittelwert**bezeichnet, und die Häufigkeiten sind die**gewichte**. Die Verteilung jedes Gewichts um $N$ ergibt das gleiche Mittel mit den relativen Häufigkeiten, $\bar x=\sum_i v_i f_i$.

Die **Abweichung** einer Messung vom Mittelwert ist die unterzeichnete Differenz $x_j-\bar x$. Es ist positiv für die Messungen über dem Mittelwert und negativ für die unten.

$$
\begin{aligned}
\bar x&=\frac{\sum_{j=1}^N x_j}{N}
=\frac{\sum_i n_i v_i}{\sum_i n_i},\\[5pt]
\sum_{j=1}^N (x_j-\bar x)&=0.
\end{aligned}
$$

:::dimostrazione
Für die erste Gleichheit werden die $n_i$ Exemplare von $v_i$ hinzugefügt, was $n_i v_i$ ergibt. Die Gesamtzahl ändert sich nicht, und die Anzahl der Beobachtungen ist immer noch $N=\sum_i n_i$.

Für die zweite Gleichheit bedeutet das Hinzufügen der Abweichungen, dass alle Daten hinzugefügt werden und $\bar x$ einmal für jede Beobachtung abgezogen werden, d. h. $N$ mal:
$$
\sum_{j=1}^N (x_j-\bar x)=\sum_{j=1}^N x_j-N\bar x.
$$
Durch die Definition des Mittelwerts, $\sum_j x_j=N\bar x$, ist der Unterschied also Null.
:::
::::

:::esempio{titolo="Ein mehrfach vorkommender Wert hat höheres Gewicht"}
Die Werte $0$, $3$ und $6$ weisen Häufigkeiten $1$, $2$ und $3$ auf. Der gewichtete Mittelwert ist
$$
\bar x=\frac{0\cdot1+3\cdot2+6\cdot3}{1+2+3}=\frac{0+6+18}{6}=\frac{24}{6}=4.
$$
Die signierten Abweichungen sind $0-4=-4$ einmal, $3-4=-1$ zweimal und $6-4=2$ dreimal. Ihre Summe ist $-4+2\cdot(-1)+3\cdot2=-4-2+6=0$. Die Beobachtungen rechts vom Mittelwert haben Gesamtabstand $3\cdot2=6$, gleich der Gesamtabstand $4+2\cdot1=6$ der Beobachtungen links, so dass sie ausgleichen. Im Diagramm ist jeder Punkt eine Beobachtung und die gestrichelte Linie markiert den Mittelwert.

::grafico{xmin=-0.65 xmax=7.3 ymin=-0.35 ymax=4.25 nomi="x," punti="0,1;3,1;3,2;6,1;6,2;6,3" segmenti="4,0,4,3.6" etichette="3.53,3.94,4" titolo="Jeder Punkt stellt eine Beobachtung dar. Die gestrichelte Linie markiert den Mittelwert."}
:::

## Median und Quartile

:::definizione{#mediana titolo="Die mittleren Positionen ablesen"}
Die Daten werden von klein bis groß sortiert, einschließlich Wiederholungen. Der **rank** einer Beobachtung ist ihre Position in dieser sortierten Liste: in $2,5,5,9$ hat der Wert $9$ Rang $4$. Die Beobachtung von Rang $k$ ist auch geschrieben $x_{(k)}$.

Der **median**, geschrieben $M_e$, $\operatorname{Med}$ oder $Q_2$, ist der Wert in der Mitte der sortierten Liste.

- Wenn $N$ seltsam ist, $N=2k+1$, ist der Median die Beobachtung von Rang $k+1$. Zum Beispiel bei $N=5$ hat man $k=2$ und bei $2,5,5,9,11$ ist der Median die dritte Beobachtung, $5$.
- Wenn $N$ gleich ist, $N=2k>0$, ist der Median der Mittelwert der Beobachtungen von Rang $k$ und $k+1$. Bei $N=4$ hat man zum Beispiel $k=2$ und bei $2,5,7,9$ ist der Median $\dfrac{5+7}{2}=6$.

Wenn die Daten in einer Tabelle mit kumulativen Häufigkeiten sind, ist die Beobachtung eines bestimmten Ranges der erste Wert, dessen kumulierte Häufigkeit größer oder gleich diesem Rang ist.
:::

:::definizione{#quartili titolo="Rangkonvention für das erste und das dritte Quartil"}
Die **Quartile** $Q_1$, $Q_2$ und $Q_3$ teilen die sortierte Liste in vier Teile mit etwa der gleichen Anzahl von Beobachtungen. Hier wird die **Nächste Konvention** verwendet.

- Für $Q_1$ berechnet man $\dfrac N4$, für $Q_3$ berechnet man $\dfrac{3N}{4}$.
- Wenn das Ergebnis nicht vollständig ist, wird es auf das nächste Ganze gerundet, z. B. $2{,}25$ wird $3$.
- Das Quartil ist die Beobachtung am erhaltenen Rang.

Es gibt auch andere Konventionen, und mit wenigen Daten geben sie etwas unterschiedliche Werte an. Das zweite Quartil $Q_2$ ist der Median und wird mit der Medianregel gefunden. Der Unterschied $Q_3-Q_1$ wird als **interquartiler Bereich** bezeichnet und ist die Breite des Intervalls, das etwa die mittlere Hälfte der Daten enthält.
:::

:::esempio{titolo="Quartile und Median in einer Liste mit Wiederholungen"}
Die bestellten Daten sind $1,2,2,3,5,7,7,11$, also $N=8$.

- Für das erste Quartil berechnet man $\dfrac{8}{4}=2$, eine ganze Zahl. Die Beobachtung von Rang $2$ ist $2$, also $Q_1=2$.
- Für das dritte Quartil berechnet man $\dfrac{3\cdot8}{4}=6$. Die Beobachtung von Rang $6$ ist $7$, also $Q_3=7$.
- Da $N=8$ gleich ist, ist der Median der Mittelwert der vierten und fünften Beobachtungen, $Q_2=\dfrac{3+5}{2}=4$.

Der interquartile Bereich ist $Q_3-Q_1=7-2=5$.

::grafico{xmin=-0.3 xmax=9.2 ymin=-0.4 ymax=12.2 nomi="k,xₖ" punti="1,1;2,2;3,2;4,3;5,5;6,7;7,7;8,11" segmenti="2,0,2,2;6,0,6,7" titolo="Die Quartile $Q_1$ und $Q_3$ liegen auf den Rängen $2$ und $6$. Der Median verwendet die Ränge $4$ und $5$."}

Nur eine Beobachtung, $1$, ist streng weniger als $Q_1=2$, während die Beobachtungen kleiner oder gleich $Q_1$ sind drei, nämlich $1,2,2$. Bei wiederholten Werten unterscheiden sich die beiden Größen, so dass ein Quartil zwischen Werten in Höhe der Schwelle und Werten in ihrer Höhe genau unter ihm unterschieden wird.

Die **Bereich** ist der Unterschied zwischen der größten und der kleinsten Beobachtung, hier $11-1=10$. Wenn $11$ auf $20$ geändert wird, wird das Maximum $20$ und der Bereich wird auf $20-1=19$ erhöht. Die Ranken $2$, $4$, $5$ und $6$ sind noch immer von denselben Beobachtungen besetzt, so dass sich die Quartils und der Median nicht ändern.
:::
:::esempio{titolo="Gleiche Extremwerte bei unterschiedlicher Streuung im mittleren Bereich"}
Die Listen $A$: $1,3,4,5,6,8$ und $B$: $1,2,3,6,7,8$ haben beide einen Bereich $8-1=7$. Der Median ist auch gleich, weil $\dfrac{4+5}{2}=\dfrac{3+6}{2}=4{,}5$. Mit $N=6$ hat man $\dfrac64=1{,}5$ und $\dfrac{3\cdot6}{4}=4{,}5$, die auf die gesamte nächste geben die Reihen der Quartilen, die zweite und die fünfte abgerundet. Im $A$ ist der interquartile Bereich $6-3=3$, im $B$ ist er $7-2=5$, also sind in $B$ die zentralen Daten weiter auseinander, d.h. mehr **verbreitet**.

Die Zeichnung ist ein **Box-Plot**. Die Box reicht von $Q_1$ bis $Q_3$, die Gerade innen markiert den Median und die äußeren Strecken erreichen das Minimum und das Maximum.

::grafico{xmin=-0.4 xmax=9.5 ymin=-0.35 ymax=3.05 nomi="x," poligoni="3,1.78 6,1.78 6,2.22 3,2.22;2,0.78 7,0.78 7,1.22 2,1.22" linee="1,2 3,2;6,2 8,2;1,1 2,1;7,1 8,1;1,1.81 1,2.19;8,1.81 8,2.19;1,0.81 1,1.19;8,0.81 8,1.19;4.5,0.78 4.5,1.22;4.5,1.78 4.5,2.22" etichette="0.38,2.15,A;0.38,1.15,B" titolo="Die Boxen sind trotz gleicher Mediane und Extremwerte unterschiedlich breit"}
:::

:::esempio{titolo="Positionen ohne Auflisten aller Einzelwerte bestimmen"}
In der Tabelle ist die letzte kumulative Zahl $9$, also gibt es neun Beobachtungen. Die drei gesuchten Reihen sind $\dfrac94=2{,}25$ auf $3$ für $Q_1$ gerundet, die fünfte auf den Median (mit $N=9=2\cdot4+1$ wird der Rang $4+1$) und $\dfrac{27}{4}=6{,}75$ auf $7$ für $Q_3$ gerundet.

Die kumulative Zahl von Wert $1$ ist $1$ und die von Wert $2$ ist $5$, also nimmt Wert $2$ Positionen zwei bis fünf ein. Daher gilt $Q_1=Q_2=2$. Die kumulative Zahl des Wertes $5$ ist $6$, also fällt Rang $7$ in den Wertblock $8$, der gleich nach ihm beginnt. Das dritte Viertel ist daher $8$.

| Wert | Häufigkeit | Kumuliert |
|---|---:|---:|
| $1$ | $1$ | $1$ |
| $2$ | $4$ | $5$ |
| $5$ | $1$ | $6$ |
| $8$ | $3$ | $9$ |
:::

## Modus und Bedeutung der Kennzahl

:::definizione{#moda titolo="Die häufigste Merkmalsausprägung"}
Eine **moda** ist ein Modus mit der maximalen Häufigkeit. Mehrere Werte können die maximale Häufigkeit teilen, und dann gibt es mehr als einen Modus. Die Buslinien $A$, $B$ und $C$ haben $5$, $7$ und $7$. Das Maximum ist $7$ und wird von $B$ und $C$ erreicht, also sind die Modi $B$ und $C$, und $7$ ist die Häufigkeit von jedem. Der Modus kann auch für Kategorien ohne Auftrag, wie Buslinien, gefunden werden, da er nur Zählen erfordert.
:::

:::osservazione
Wenn Messungen in Klassen gruppiert werden, kann man die Klasse mit der größten Anzahl nennen. Mit Klassen unterschiedlicher Breiten ist der höchste Balken des Histogramms der mit der größten Dichte, und er kann zu einer Klasse mit weniger Beobachtungen gehören. Am Beispiel der Dauern hat die Klasse $[0,2)$ die gleiche Höhe $3$ wie die Klasse $[2,5)$, enthält aber $6$ Beobachtungen gegen $9$. Ohne die einzelnen Werte kann man nicht erkennen, welche genaue Messung am häufigsten stattgefunden hat.
:::

## Deskriptive Varianz

::::teorema{#varianza titolo="Quadrierte Abweichungen und Häufigkeiten"}
Die **-Range** $R$ ist das Maximum minus das Minimum. Die **beschreibende Varianz** $\sigma^2$ pro $N>0$ ist der Mittelwert der Quadrate der Abweichungen. Um sie zu berechnen, wird jede Abweichung quadriert, die Quadrate hinzugefügt und die Summe durch $N$ geteilt, die Anzahl der zu beschreibenden Beobachtungen. Das Symbol $\sigma$ ist der kleinformatige griechische Buchstabe sigma, und $\sigma^2$ wird "sigma quadrat" gelesen. Quadrate werden verwendet, weil die Summe der signierten Abweichungen immer Null ist, während jedes Quadrat positiv oder Null ist. Bei Daten, die in gleich große Werte gruppiert sind, wird das Quadrat der Abweichung von $v_i$ mit seiner Häufigkeit $n_i$ multipliziert.

$$
\begin{aligned}
\sigma^2&=\frac{1}{N}\sum_{j=1}^N(x_j-\bar x)^2\\[5pt]
&=\frac{\sum_i n_i(v_i-\bar x)^2}{\sum_i n_i}.
\end{aligned}
$$

:::dimostrazione
Die $n_i$ Beobachtungen gleich $v_i$ haben alle die gleiche Abweichung und damit das gleiche Quadrat. Gemeinsam tragen sie $n_i(v_i-\bar x)^2$ bei, und das gibt die zweite Zeile.

Jedes Quadrat ist größer oder gleich Null, so dass die Varianz auch größer oder gleich Null ist. Eine Summe nicht-negativer Zahlen ist nur dann null, wenn jede Zahl (d. h. jede Zahl plus) null ist. Die Varianz ist also nur Null, wenn jede Abweichung Null ist, d.h. wenn alle Beobachtungen dem Mittelwert entsprechen.
:::

Der Divisor $N$ wird auch dann verwendet, wenn die zu beschreibenden Daten aus einer Stichprobe stammen. Der Divisor $N-1$ erscheint in einem anderen Problem, wenn Stichprobendaten zur Schätzung der Varianz der gesamten Bevölkerung verwendet werden. Die Übungen in diesem Kapitel verlangen nach der beschreibenden Varianz, mit Divisor $N$.
::::

:::esempio{titolo="Gleicher Mittelwert und gleiche Spannweite bei unterschiedlicher Varianz"}
In den Daten $A=(0,0,4,4)$ und $B=(0,2,2,4)$ beträgt der Mittelwert $2$ und der Bereich $4-0=4$. In $A$ sind alle Beobachtungen zwei Einheiten aus dem Mittelwert. In $B$ zwei Beobachtungen stimmen mit dem Mittelwert überein und nur zwei sind an den Extremen. Die Abweichungen sind
$$
\sigma_A^2=\frac{(-2)^2+(-2)^2+2^2+2^2}{4}=\frac{16}{4}=4,\qquad
\sigma_B^2=\frac{(-2)^2+0^2+0^2+2^2}{4}=\frac{8}{4}=2.
$$
Zwei Verteilungen mit demselben Mittelwert und denselben Extremen können daher unterschiedliche Varianzen haben, da die Varianz auch davon abhängt, wie viele Beobachtungen dem Mittelwert naheliegen.

::grafico{xmin=-0.7 xmax=5.2 ymin=-0.25 ymax=5.25 nomi="x," punti="0,3;0,4;4,3;4,4;0,0.9;2,0.9;2,1.9;4,0.9" segmenti="2,0,2,4.65" etichette="0.5,4.2,A;0.5,1.85,B;2.25,4.62,2" titolo="Beide Gruppen haben denselben Mittelwert. In B haben zwei Beobachtungen die Abweichung null."}
:::

::::teorema{#secondo-momento titolo="Kontrolle mit dem Mittelwert der Quadrate"}
Das **Mittel der Quadrate** der Daten ist $\dfrac{\sum_i n_i v_i^2}{N}$. Die Erweiterung der Quadratabweichungen ergibt auch

$$
\sigma^2=\frac{\sum_i n_i v_i^2}{N}-\bar x^2.
$$

Die Formel lautet: "Die Varianz ist das Mittel der Quadrate minus das Quadrat des Mittelwertes". Es wird verwendet, um die Berechnung mit den Abweichungen durchgeführt zu überprüfen und um den Mittelwert der Quadrate zu finden, wenn der Mittelwert und die Varianz bekannt sind.

:::dimostrazione
Für das Quadrat eines Unterschieds, $(v_i-\bar x)^2=v_i^2-2v_i\bar x+\bar x^2$. Jede Zeile wird mit $n_i$ multipliziert und über alle Werte summiert:
$$
\begin{aligned}
\sum_i n_i(v_i-\bar x)^2&=\sum_i n_i v_i^2-2\bar x\sum_i n_i v_i+\bar x^2\sum_i n_i\\[5pt]
&=\sum_i n_i v_i^2-2\bar x\cdot N\bar x+\bar x^2\cdot N\\[5pt]
&=\sum_i n_i v_i^2-N\bar x^2.
\end{aligned}
$$
Der zweite Schritt verwendet $\sum_i n_i v_i=N\bar x$, also die Definition des Mittelwerts, und $\sum_i n_i=N$, weil die Häufigkeiten bis zu $N$ addieren. Die Division durch $N$ verlässt die angegebene Formel.
:::
::::

:::esempio{titolo="Varianz mithilfe einer Tabelle prüfen"}
Die Werte $0$, $2$ und $8$ weisen Häufigkeiten $1$, $2$ und $1$ auf. Das Mittel ist
$$
\bar x=\frac{0\cdot1+2\cdot2+8\cdot1}{4}=\frac{12}{4}=3.
$$
Bei den gewichteten Abweichungen berechnet man $1\cdot(0-3)^2=9$, $2\cdot(2-3)^2=2$ und $1\cdot(8-3)^2=25$, wie in der Tabelle. Die Varianz ist
$$
\sigma^2=\frac{9+2+25}{4}=\frac{36}{4}=9.
$$
Die Quadrate der Werte sind $\dfrac{0^2\cdot1+2^2\cdot2+8^2\cdot1}{4}=\dfrac{0+8+64}{4}=18$. Durch die Entfernung des Quadrats des Mittelwerts von $3^2=9$ wird $18-9=9$ erreicht, die gleiche Varianz.

| Wert $v_i$ | Zählung $n_i$ | $n_i(v_i-3)^2$ |
|---|---:|---:|
| $0$ | $1$ | $9$ |
| $2$ | $2$ | $2$ |
| $8$ | $1$ | $25$ |
:::

:::osservazione
Wenn alle Häufigkeiten mit derselben positiven Zahl multipliziert werden, ändern sich die relativen Häufigkeiten nicht. So verdoppelt sich beispielsweise jede Zählung sowohl die Zähler als auch die Nenner im Mittelwert und in der Varianz, so dass die Ergebnisse gleich bleiben. Bei Häufigkeiten $2$, $4$, $2$ statt $1$, $2$, $1$ in der vorherigen Tabelle ist der Mittelwert noch $\dfrac{0\cdot2+2\cdot4+8\cdot2}{8}=\dfrac{24}{8}=3$. Zwei Gruppen unterschiedlicher Größen haben daher die gleichen Zusammenfassungen, wenn die Werte die gleichen relativen Häufigkeiten haben. Um zu entscheiden, welche Gruppe mehr verteilt ist, vergleicht man die Proportionen der Werte, da allein die Anzahl der Daten die Ausbreitung nicht bestimmt.
:::

## Standardabweichung und Skalenwechsel

::::teorema{#deviazione titolo="Maßeinheiten und Transformationen"}
Die **Standardabweichung** ist die Quadratwurzel der Varianz, $\sigma=\sqrt{\sigma^2}$. Befinden sich die Daten in Zentimetern, so liegen die Abweichungen auch in Zentimetern und ihre Quadrate in Quadratzentimetern. Die Varianz hat daher als Einheit das Quadrat der Dateneinheit, während die Standardabweichung in derselben Einheit wie die Daten ausgedrückt wird.

Eine **Lineare Verarbeitung** ersetzt jede Angabe $x_j$ durch $y_j=ax_j+b$. Der Punkt $a$ vervielfacht alle Daten, zum Beispiel $a=10$ bei einem Wechsel von Zentimetern auf Millimeter. Der Punkt $b$ wird zu allen Daten hinzugefügt, z.B. um die Null eines Instruments zu korrigieren. Der Mittelwert wird $a\bar x+b$. Das Symbol $|a|$ bezeichnet den **Betrag** von $a$, d.h. die Zahl $a$, die ohne sein Zeichen genommen wurde, zum Beispiel $|-2|=2$.

$$
\begin{aligned}
y_j-\bar y&=a(x_j-\bar x),\\[5pt]
\sigma_y^2&=a^2\sigma_x^2,\qquad
\sigma_y=|a|\sigma_x.
\end{aligned}
$$

:::dimostrazione
Die Summe der neuen Daten beträgt $a\sum_j x_j+Nb$, da jede Beobachtung mit $a$ multipliziert und um $b$ erhöht wird. Durch die Teilung durch $N$ erhalten Sie $\bar y=a\bar x+b$.

Die Konstante $b$ erscheint sowohl im transformierten Wert als auch im Mittelwert, so dass sie in der Abweichung absagt:
$$
y_j-\bar y=(ax_j+b)-(a\bar x+b)=a(x_j-\bar x).
$$
Jede Abweichung wird mit $a$ multipliziert, so dass ihr Quadrat mit $a^2$ multipliziert wird. Der Mittelwert der quadrierten Abweichungen wird mit demselben Faktor multipliziert, d.h. $\sigma_y^2=a^2\sigma_x^2$. Die Quadratwurzel gibt $\sigma_y=\sqrt{a^2}\,\sigma_x=|a|\sigma_x$ an, weil die Quadratwurzel einer Zahl immer positiv oder Null ist.
:::

Mit $a>0$ bewahrt die Transformation die Reihenfolge der Daten, so dass die Ränge noch von den gleichen transformierten Beobachtungen besetzt sind. Der Median wird $aM_e+b$ und der Interquartilbereich wird mit $a$ multipliziert. Mit $a<0$ wird die Ordnung umgekehrt, und der Median wird immer noch $aM_e+b$.
::::

:::esempio{titolo="Nullpunkt korrigieren oder Einheit ändern"}
Die Längen $2,4,6$ Zentimeter haben $4$ und die Varianz $\dfrac{(-2)^2+0^2+2^2}{3}=\dfrac{8}{3}$ Quadratzentimeter. In Millimetern wird jede Länge mit $10$ multipliziert, so dass die Daten $20,40,60$ werden. Der Mittelwert ist $10\cdot4=40$ und die Varianz $10^2\cdot\dfrac83=\dfrac{800}{3}$ Quadratmillimeter, da die Änderung der Einheit die Entfernungen vom Mittelwert um zehn multipliziert hat. Wenn dann eine Kalibrierung $3$ Millimeter zu jeder Messung hinzufügt, werden die Daten $23,43,63$ und der neue Mittelwert $43$. Die Abweichungen sind immer noch $-20$, $0$ und $20$, so dass sich die Entfernungen vom Zentrum nicht ändern.

::grafico{xmin=-2 xmax=70 ymin=-0.3 ymax=2.8 nomi="x," punti="20,1;40,1;60,1;23,2;43,2;63,2" linee="20,1 60,1;23,2 63,2" etichette="5,1.17,A;5,2.17,B" titolo="Die Messwerte A in Millimetern und die um 3 Millimeter korrigierten Messwerte B haben dieselben Abweichungen von ihren jeweiligen Mittelwerten"}
:::

:::attenzione
Die Regel $\sigma_y^2=a^2\sigma_x^2$ gilt, wenn die gleiche Transformation auf alle Daten angewendet wird. Für $4,4,4,4$ ist die Varianz gleich Null. Wird nur die letzte Beobachtung verdoppelt, erhält man $4,4,4,8$, das neue Zentrum ist $\dfrac{20}{4}=5$ und die Varianz wird $\dfrac{1+1+1+9}{4}=3$, anders als $2^2\cdot0=0$. Die Verdoppelung aller Beobachtungen gibt stattdessen vier $8$s, und die Varianz bleibt Null. Vor der Anwendung der Quadrat-Faktor-Regel überprüft man daher, auf welche Beobachtungen sich die Änderung bezieht.
:::

## Welche Informationen bei der Gruppierung verloren gehen

:::osservazione{#riepilogo titolo="Schätzung mithilfe von Klassenmitten"}
Die Listen $A$: $1,2,6,7$ und $B$: $3,3,5,5$ haben beide zwei Beobachtungen in $[0,4)$ und zwei in $[4,8)$. In Klassen gruppiert, geben sie daher die gleiche Tabelle und das gleiche Histogramm. Beide haben einen Mittelwert von $4$, während ihre Abweichungen sich unterscheiden:
$$
\sigma_A^2=\frac{(-3)^2+(-2)^2+2^2+3^2}{4}=\frac{26}{4},\qquad
\sigma_B^2=\frac{(-1)^2+(-1)^2+1^2+1^2}{4}=1.
$$
Die quadrierten Abweichungen hängen von den Werten innerhalb der Klassen ab, die die Tabelle nicht aufzeichnet.

::grafico{xmin=-0.7 xmax=9.0 ymin=-0.35 ymax=5.1 nomi="x," punti="1,3;2,3;6,3;7,3;3,0.9;3,1.9;5,0.9;5,1.9" segmenti="4,0,4,4.7" etichette="0.45,3.5,A;0.45,1.6,B;4.24,4.45,4" titolo="Beide Verteilungen haben zwei Beobachtungen je Klasse mit unterschiedlichen Abständen zur Mitte"}

Ist nur die Tabelle bekannt, wird der **-Mittelpunkt** jeder Klasse, d. h. der Mittelwert ihrer beiden Endpunkte, als repräsentativer Wert verwendet: $\dfrac{0+4}{2}=2$ für $[0,4)$ und $\dfrac{4+8}{2}=6$ für $[4,8)$. Dies entspricht der Berechnung der zusammenfassenden Maße für die Liste $2,2,6,6$, die $4$ und die Varianz $\dfrac{4+4+4+4}{4}=4$ bedeutet. Das Ergebnis ist eine Annäherung, da die einzelnen Daten nicht aus der Tabelle rekonstruiert werden können. Der Mittelwert kann sich auch ändern, während das Histogramm gleich bleibt. So fallen die Messungen $3,3,7,7$ noch immer zwei pro Klasse und haben einen Mittelwert von $5$. Die zusammenfassenden Maße sind daher genau, wenn die Daten individuell oder in gleichem Wert gruppiert sind, und ungefähr, wenn die Daten in Klassen gesammelt werden.
:::
