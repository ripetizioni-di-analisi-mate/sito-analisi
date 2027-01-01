---
titolo: "Dezimalzahlen, Proportionen und Prozentrechnung"
sommario: "Mit Dezimalzahlen rechnen, sie runden und Brüche in Dezimalzahlen und umgekehrt umwandeln. Wir betrachten Verhältnisse, Maßstäbe und Proportionen, direkte und umgekehrte Proportionalität und berechnen Prozentsätze, Rabatte, Erhöhungen und aufeinanderfolgende prozentuale Änderungen."
---

## Dezimalzahlen

:::definizione{#numeri-decimali titolo="Dezimalzahlen"}
Eine **Dezimalzahl** ist eine Zahl, die man mit einem Komma schreibt, zum Beispiel $3{,}58$. Die Ziffern links vom Komma bilden den **ganzzahligen Teil**, die Ziffern rechts davon den **Nachkommateil**. Die erste Stelle nach dem Komma gibt die Zehntel an, die zweite die Hundertstel und die dritte die Tausendstel:
$$
0{,}1 = \frac{1}{10} ,
\qquad
0{,}01 = \frac{1}{100} ,
\qquad
0{,}001 = \frac{1}{1000} .
$$
Mit anderen Worten, jeder Ort rechts hat ein Zehntel des Wertes des vorhergehenden Platzes, genau wie bei den ein, zehn und hundert in den natürlichen Zahlen. Zum Beispiel
$$
3{,}58 = 3 + \frac{5}{10} + \frac{8}{100} ,
$$
Das sind $3$, $5$ Zehntel und $8$ Hundertstel. Die Nullstellen am Ende des Dezimalteils ändern die Zahl nicht, also $2{,}5 = 2{,}50 = 2{,}500$. Die Dezimalzahlen dienen dazu, die Mengen zwischen zwei natürlichen Zahlen zu schreiben, wie etwa einen Preis von $2{,}50$ Euro oder eine Länge von $1{,}75$ Metern.

::grafico{assi=0 uguale=1 linee="-0.6,0 10.8,0;10.4,0.2 10.8,0 10.4,-0.2;0,-0.3 0,0.3;1,-0.15 1,0.15;2,-0.15 2,0.15;3,-0.15 3,0.15;4,-0.15 4,0.15;5,-0.25 5,0.25;6,-0.15 6,0.15;7,-0.15 7,0.15;8,-0.15 8,0.15;9,-0.15 9,0.15;10,-0.3 10,0.3" punti="3,0,pieno;7.5,0,pieno" etichette="-0.15,-0.9,0;4.55,-0.9,0,5;9.85,-0.9,1;2.65,0.6,0,3;6.95,0.6,0,75" xmin=-1 xmax=11 ymin=-1.4 ymax=1.3 titolo="Die Strecke von $0$ bis $1$ ist in zehn Zehntel geteilt. Die Zahl $0{,}3$ liegt beim dritten Zehntel und $0{,}75$ liegt in der Mitte zwischen $0{,}7$ und $0{,}8$"}

:::

:::teorema{#confronto-decimali titolo="Dezimalzahlen vergleichen"}
Zwischen zwei Dezimalzahlen ist die mit dem ganzen größeren Teil größer. Wenn die ganzen Teile gleich sind, vergleichen sie die Zehntel; wenn auch die Zehntel gleich sind, vergleichen sie die Hundertstel und so weiter von links nach rechts. Zum Beispiel $4{,}2 > 3{,}9$, weil $4 > 3$; außerdem $2{,}48 < 2{,}5$, weil die ganzen Teile gleich sind und die Zehntel $4$ gegenüber $5$ sind. Die Regel erlaubt es, Dezimalzahlen zu bestellen und sie auf die Zahlen zu setzen.
:::

:::attenzione
Eine Dezimalstelle mit mehr Ziffern nach dem Punkt kann kleiner als eine mit weniger Ziffern sein. Zum Beispiel $0{,}65 < 0{,}7$, obwohl $65$ größer als $7$ ist. Wenn man $0{,}7 = 0{,}70$ Zahlen schreibt, hat man die gleiche Zahl, und der Vergleich von $65$ Cents und $70$ Cents ergibt sofort das Ergebnis.
:::

## Rechnen mit Dezimalzahlen

:::teorema{#addizione-sottrazione-decimali titolo="Addition und Subtraktion"}
Um zwei Dezimalzahlen zu addieren oder zu subtrahieren, schreiben sie jeweils eine Komma in der Spalte, so dass die Zehntel unter Zehnteln und Cents unter den Cent liegen. Wo keine Zahlen vorhanden sind, werden Nullen hinzugefügt; dann wird die Operation wie mit den natürlichen Zahlen durchgeführt und das Komma in die gleiche Spalte gesetzt. Zum Beispiel
$$
\begin{array}{r}
12{,}50 \\
+\ \ 3{,}47 \\
\hline
15{,}97
\end{array}
\qquad\qquad
\begin{array}{r}
8{,}00 \\
-\ \ 2{,}35 \\
\hline
5{,}65
\end{array}
$$
Die Ausrichtung der Dezimalstellen stellt sicher, dass Ziffern des gleichen Platzwerts zusammen addiert werden, genau wie bei Einsen und Zehnen.
:::

:::richiamo{titolo="Brüche multiplizieren"}
Wenn $b \neq 0$ und $d \neq 0$, dann $\dfrac{a}{b} \cdot \dfrac{c}{d} = \dfrac{a \cdot c}{b \cdot d}$.
:::

::::teorema{#moltiplicazione-decimali titolo="Multiplikation"}
Um zwei Dezimalstellen zu multiplizieren, multiplizieren Sie die Zahlen ohne ihre Dezimalstellen. Die Zahl der Dezimalstellen im Produkt ist die Gesamtzahl der Dezimalstellen in den beiden Faktoren. Zum Beispiel
$$
2{,}4 \cdot 0{,}15 = 0{,}360 = 0{,}36 ,
$$
weil $24 \cdot 15 = 360$ und die Faktoren $1 + 2 = 3$ Dezimalstellen haben. Ebenso $0{,}4 \cdot 0{,}3 = 0{,}12$, weil $4 \cdot 3 = 12$ und zwei Dezimalstellen benötigt werden.

:::dimostrazione
Schreibe jeden Faktor als Bruch mit Nenner $10$, $100$ oder $1000$. Zum ersten Beispiel:
$$
2{,}4 \cdot 0{,}15 = \frac{24}{10} \cdot \frac{15}{100} = \frac{24 \cdot 15}{10 \cdot 100} = \frac{360}{1000} = 0{,}360 .
$$
Der Nenner $1000$ hat drei Nullen, eine für die Dezimalzahl von $2{,}4$ und zwei für die Dezimalstellen von $0{,}15$. Das Ergebnis hat daher drei Dezimalstellen.
:::
::::

:::teorema{#moltiplicazione-divisione-per-10 titolo="Multiplikation und Division mit 10, 100, 1000"}
Die Multiplikation einer Zahl durch $10$, $100$ oder $1000$ verschiebt den Dezimalpunkt eins, zwei oder drei Stellen nach rechts. Die Division durch $10$, $100$ oder $1000$ bewegt den Punkt eins, zwei oder drei Stellen nach links. Nullen hinzufügen, wo Ziffern fehlen. Zum Beispiel
$$
3{,}25 \cdot 100 = 325 ,
\qquad
0{,}6 \cdot 1000 = 600 ,
\qquad
\frac{47}{1000} = 0{,}047 .
$$
Die Regel folgt aus der Multiplikation der Dezimalzahlen, weil $3{,}25 \cdot 100 = \dfrac{325}{100} \cdot 100 = 325$. Mit dieser Regel werden die Maßeinheiten geändert; zum Beispiel sind $1{,}8$ Meter $1{,}8 \cdot 100 = 180$ Zentimeter.
:::

:::richiamo{titolo="Werterhaltung beim Erweitern und Kürzen"}
Wenn $b \neq 0$ und $k \neq 0$, dann $\dfrac{a}{b} = \dfrac{a \cdot k}{b \cdot k}$.
:::

:::teorema{#divisione-decimali titolo="Division"}
Um zwei Dezimalzahlen zu teilen, multiplizieren sich die Division und der Teiler durch $10$, $100$ oder $1000$, bis der Teiler eine natürliche Zahl ist; dann wird die Division durchgeführt. Der Quotient ändert sich nicht, wegen der unveränderlichen Eigenschaft. Zum Beispiel
$$
\frac{7{,}5}{0{,}25} = \frac{7{,}5 \cdot 100}{0{,}25 \cdot 100} = \frac{750}{25} = 30 ,
\qquad
\frac{1{,}2}{0{,}4} = \frac{12}{4} = 3 .
$$
Im zweiten Beispiel wurden sowohl die Dividende als auch der Dividendenteiler mit $10$ multipliziert.
:::

:::osservazione{#moltiplicare-per-numeri-minori-di-uno titolo="Mit einer Zahl kleiner als 1 multiplizieren"}
Wenn eine positive Zahl mit einer Dezimalzahl zwischen $0$ und $1$ multipliziert wird, ist das Ergebnis *weniger* als die ursprüngliche Zahl. Zum Beispiel $8 \cdot 0{,}5 = 4$, weil die Multiplikation mit $0{,}5 = \dfrac{1}{2}$ bedeutet, die Hälfte zu nehmen. Wenn eine positive Zahl durch eine Dezimalzahl zwischen $0$ und $1$ geteilt wird, ist das Ergebnis *größer*. Zum Beispiel $\dfrac{8}{0{,}5} = \dfrac{80}{5} = 16$, weil es $8$ $16$ Mittel gibt.
:::

## Rundung

:::definizione{#arrotondamento titolo="Rundung"}
Um **rund** eine Zahl auf den nächsten zehnten, hundertsten oder anderen Ort ist es, sie durch die nächste Zahl, deren Ziffern enden an diesem Ort zu ersetzen. Sehen Sie sich die Ziffer sofort rechts vom Rundungsplatz an.

- Wenn die nächste Ziffer $0$, $1$, $2$, $3$ oder $4$ ist, bleibt die Ziffer am rundenden Ort gleich.
- Wenn die nächste Ziffer $5$, $6$, $7$, $8$ oder $9$ ist, steigt die Zahl an der rundenden Stelle um $1$.

In beiden Fällen werden die nachfolgenden Zahlen gestrichen. Zum Beispiel wird $2{,}64$ auf Zehntel gerundet $2{,}6$, weil die Zahl der Cents $4$, während $3{,}85$ $3{,}9$ wird, weil die Zahl der Cents $5$ ist. Die Zahl $3{,}85$ liegt zwischen $3{,}8$ und $3{,}9$ und die Regel rundet sie auf $3{,}9$. Es wird gerundet, wenn ein Ergebnis zu viele Zahlen für die Verwendung hat, zum Beispiel ein Preis von $12{,}347$ Euro wird auf Cent gerundet und wird $12{,}35$ Euro.

::grafico{assi=0 uguale=1 linee="-0.6,0 10.8,0;10.4,0.2 10.8,0 10.4,-0.2;0,-0.3 0,0.3;1,-0.15 1,0.15;2,-0.15 2,0.15;3,-0.15 3,0.15;4,-0.15 4,0.15;5,-0.25 5,0.25;6,-0.15 6,0.15;7,-0.15 7,0.15;8,-0.15 8,0.15;9,-0.15 9,0.15;10,-0.3 10,0.3" punti="4,0,pieno" segmenti="0,0.6,4,0.6;4,1.3,10,1.3" etichette="-0.7,-0.9,2,60;3.3,-0.9,2,64;9.3,-0.9,2,70;1.4,0.8,0,04;6.4,1.5,0,06" xmin=-1 xmax=11 ymin=-1.4 ymax=2 titolo="Die Zahl $2{,}64$ hat den Abstand $0{,}04$ von $2{,}6$ und $0{,}06$ von $2{,}7$. Auf Zehntel gerundet ergibt sich $2{,}6$"}

:::

:::esempio{titolo="Runden mit Übertrag"}
Die Zahl $7{,}96$ auf Zehntel gerundet wird zu $8{,}0$. Seine hundertste Ziffer ist $6$, also werden die $9$ Zehntel $10$ Zehntel oder eine ganze Einheit. Die Zahl $0{,}4982$ auf Cent gerundet wird $0{,}50$, aus dem gleichen Grund. Die letzte Null zeigt, dass die Zahl auf das nächste Hundertstel gerundet wurde.
:::

## Brüche und Dezimalzahlen

:::definizione{#da-frazione-a-decimale titolo="Dezimaldarstellung eines Bruchs"}
Ein Bruch ist der Quotient seines Zählers und Nenners, wie im Kapitel über Brüche diskutiert. Die Teilung des Zählers durch den Nenner gibt daher die Dezimalstelle an, die dem Bruch entspricht. Zum Beispiel $\dfrac{3}{4} = 0{,}75$, weil $3$ geteilt durch $4$ gibt $0{,}75$ und $\dfrac{9}{5} = 1{,}8$. Die Division hat zwei mögliche Ergebnisse.

- Die Division endet mit $0$. Die erhaltene Zahl wird als **begrenzter Dezimal**, wie $0{,}75$.
- Der Rest entspricht nie $0$, und jenseits eines bestimmten Punktes wiederholen sich dieselben Ziffern. Das Ergebnis wird als **repeating dezimal** bezeichnet.

Zum Beispiel $\dfrac{1}{3} = 0{,}333\ldots$, wo die Zahl $3$ sich nie wieder wiederholt. Die sich wiederholende Zahlgruppe wird **Zeitraum** genannt und mit einer Geraden oben angegeben, also $\dfrac{1}{3} = 0{,}\overline{3}$.
:::

:::definizione{#decimali-periodici titolo="Rein und gemischt periodische Dezimalzahlen"}
Eine periodische Dezimalstelle ist **einfach**, wenn die Zeit unmittelbar nach dem Komma beginnt, wie $0{,}\overline{3}$ oder $2{,}\overline{18}$. Es ist **gemischt**, wenn zwischen Komma und Periode andere Zahlen bestehen, die den **antizeitraum bilden**. Zum Beispiel
$$
\frac{7}{6} = 1{,}1666\ldots = 1{,}1\overline{6} ,
$$
wobei der ganze Zahlenteil $1$ ist, der nicht wiederholende Teil $1$ und der sich wiederholende Block $6$ ist. Diese Unterscheidung hilft beim Schreiben der Bruchzahl, die einer wiederholenden Dezimalstelle entspricht.
:::

:::teorema{#decimali-limitati-periodici titolo="Wann hat eine Dezimalzahl endlich viele Nachkommastellen?"}
Es wird ein auf die kleinsten Fristen reduzierter Teil gegeben. Hat der Nenner keine anderen Faktoren als $2$ und $5$, ist die Dezimalzahl begrenzt; andernfalls ist er regelmäßig. Zum Beispiel gibt $\dfrac{7}{20}$ eine begrenzte Dezimalstelle, weil $20 = 2^2 \cdot 5$ und $\dfrac{7}{20} = 0{,}35$. Stattdessen gibt es eine regelmäßige Dezimalstelle von $\dfrac{5}{12}$, weil $12 = 2^2 \cdot 3$ den Faktor $3$ enthält, und $\dfrac{5}{12} = 0{,}41\overline{6}$.

Die Regel ist, dass $10 = 2 \cdot 5$. Enthält der Nenner nur die Faktoren $2$ und $5$, kann der Bruch in einen entsprechenden Nenner $10$, $100$ oder $1000$ umgewandelt werden; z. B. $\dfrac{7}{20} = \dfrac{7 \cdot 5}{20 \cdot 5} = \dfrac{35}{100}$. Mit einem anderen Faktor, der dem Nenner vorangeht, wie $3$, ist dies nicht möglich, weil die Zahlen $10$, $100$, $1000, \ldots$ als erste Faktoren nur $2$ und $5$ haben.
:::

:::teorema{#frazione-decimale-limitato titolo="Bruchdarstellung einer endlichen Dezimalzahl"}
Eine Schlussdezimalzahl entspricht dem Bruch, dessen Zähler die Zahl ist, die ohne den Dezimalpunkt geschrieben wurde und dessen Nenner $1$ ist, gefolgt von so vielen Nullen wie es Dezimalstellen gibt. Der Anteil wird dann auf die niedrigsten Terme reduziert. Zum Beispiel
$$
0{,}35 = \frac{35}{100} = \frac{7}{20} ,
\qquad
2{,}4 = \frac{24}{10} = \frac{12}{5} .
$$
Die Regel folgt aus der Bedeutung der Zahlen, weil $0{,}35$ sind $35$ Cent und $2{,}4$ sind $24$ Zehntel.
:::

::::teorema{#frazione-generatrice titolo="Bruchdarstellung einer periodischen Dezimalzahl"}
Jede Wiederholungsdezimalzahl kann als **äquivalenter Bruch** durch folgende Prozedur geschrieben werden.

- Für den Zähler schreiben Sie die Zahl ohne den Dezimalpunkt bis zum Ende des ersten sich wiederholenden Blocks und subtrahieren dann die Zahl, die durch die Ziffern vor dem Block gebildet wird.
- Für den Nenner, schreiben Sie eine $9$ für jede Ziffer in der wiederholenden Block, gefolgt von einer $0$ für jede Zahl in der nicht wiederholenden Teil.

Zum Beispiel
$$
0{,}\overline{45} = \frac{45}{99} = \frac{5}{11} ,
\qquad
1{,}2\overline{3} = \frac{123 - 12}{90} = \frac{111}{90} = \frac{37}{30} .
$$
Mit äquivalenten Brüche kann man mit wiederholten Dezimalstellen rechnen, deren unendlich viele Ziffern uns daran hindern, sie in Spalten vollständig zu schreiben. Zum Beispiel $0{,}\overline{3} + 0{,}\overline{6} = \dfrac{3}{9} + \dfrac{6}{9} = 1$.

:::dimostrazione
Sowohl $x = 0{,}\overline{45}$, d.h. $x = 0{,}4545\ldots$. Der sich wiederholende Block hat zwei Ziffern, so dass wir mit $100$ multiplizieren, um den Dezimalpunkt zwei Stellen zu bewegen:
$$
100 \cdot x = 45{,}4545\ldots
$$
Die Zahlen $100 \cdot x$ und $x$ haben den gleichen Bruch. Daher wird durch Subtrahieren von $x$ von $100 \cdot x$ die Bruchstellen aufgehoben und die Blätter $99 \cdot x = 45$, d. h. $x = \dfrac{45}{99}$, werden gestrichen.

Für $x = 1{,}2\overline{3}$, d.h. $x = 1{,}2333\ldots$, wird zuerst das Komma nach der Vorperiode und dann nach der Periode verschoben:
$$
10 \cdot x = 12{,}333\ldots ,
\qquad
100 \cdot x = 123{,}333\ldots
$$
Diese beiden Zahlen haben den gleichen Bruch, also $100 \cdot x - 10 \cdot x = 123 - 12$, das heißt $90 \cdot x = 111$. Daraus folgt, dass $x = \dfrac{111}{90}$, genau der Bruch durch die Regel gegeben.
:::
::::

:::osservazione{#numeri-razionali-decimali titolo="Dezimalzahlen und rationale Zahlen"}
Jede Bruch gibt eine Beendigung oder Wiederholung Dezimalzahl, und jede Beendigung oder Wiederholung Dezimalzahl entspricht eines Bruchs. Die rationalen Zahlen $\mathbb{Q}$, die im Kapitel über die Brüche eingeführt wurden, sind daher genau die Schluss- und Wiederholungsdezimalzahlen. Zum Beispiel $0{,}125 = \dfrac{1}{8}$ und $0{,}\overline{1} = \dfrac{1}{9}$ Das sind rationale Zahlen. Das Kapitel über Kräfte und Wurzeln führt eine Zahl, $\sqrt{2}$, die unendlich viele Dezimalstellen ohne sich wiederholenden Block hat.
:::

## Verhältnisse und Maßstäbe

:::definizione{#rapporto titolo="Verhältnis"}
Die **Ratio** von zwei Nummern $a$ und $b$, mit $b \neq 0$, ist der Quotient $\dfrac{a}{b}$, auch geschrieben $a : b$. Ein Verhältnis sagt, wie oft die zweite Zahl in die erste passt, oder welcher Bruch der zweiten die erste repräsentiert. In einer Gruppe von $12$ Erwachsenen und $8$ Kindern ist beispielsweise das Verhältnis zwischen Erwachsenen und Kindern
$$
\frac{12}{8} = \frac{3}{2} ,
$$
bedeutet, dass es $3$ Erwachsene für alle $2$ Kinder gibt. Ein Verhältnis kann wie ein Bruch vereinfacht werden.

::grafico{assi=0 uguale=1 punti="0,1.2,pieno;1,1.2,pieno;2,1.2,pieno;0.5,0,vuoto;1.5,0,vuoto;4,1.2,pieno;5,1.2,pieno;6,1.2,pieno;4.5,0,vuoto;5.5,0,vuoto;8,1.2,pieno;9,1.2,pieno;10,1.2,pieno;8.5,0,vuoto;9.5,0,vuoto;12,1.2,pieno;13,1.2,pieno;14,1.2,pieno;12.5,0,vuoto;13.5,0,vuoto" segmenti="3,-0.5,3,1.7;7,-0.5,7,1.7;11,-0.5,11,1.7" etichette="-3.4,1.2,adulti;-3.4,0,bambini" xmin=-3.6 xmax=15 ymin=-0.8 ymax=2 titolo="Die $12$ Erwachsenen (ausgefüllte Punkte) und $8$ Kinder (offene Punkte) bilden $4$ gleiche Gruppen mit je $3$ Erwachsenen und $2$ Kindern. Das Verhältnis von Erwachsenen zu Kindern beträgt daher $\dfrac{3}{2}$"}

Sind die Mengen gleich, wie z. B. zwei Längen, so drücken Sie zunächst beide in derselben Einheit aus. Das Verhältnis $30$ cm zu $2$ m ist $\dfrac{30}{200} = \dfrac{3}{20}$, weil $2$ m $200$ cm ist. Sind die Mengen unterschiedlicher Art, so ist ihr Verhältnis eine neue Menge. Zum Beispiel, $150$ km in $2$ Stunden reisen gibt $\dfrac{150}{2} = 75$ Kilometer pro Stunde, die durchschnittliche Geschwindigkeit.
:::

:::definizione{#scala titolo="Maßstab einer Karte"}
Die **Skala** einer Karte oder Zeichnung ist das Verhältnis einer Länge auf der Zeichnung zur entsprechenden reellen Länge. $1 : 50\,000$ bedeutet, dass $1$ cm auf der Karte $50\,000$ cm auf dem Boden stehen. Da $1$ m $= 100$ cm haben wir
$$
50\,000 \text{ cm} = \frac{50\,000}{100} \text{ m} = 500 \text{ m} .
$$
Zwei Städte, die $6$ cm voneinander entfernt auf der Karte sind, sind $6 \cdot 500 = 3000$ m voneinander entfernt, oder $3$ km. Die Skala kann verwendet werden, um reelle Entfernungen von den auf der Karte gemessenen Entfernungen zu finden und umgekehrt.

::grafico{assi=0 uguale=1 linee="-0.3,1.5 6.6,1.5;-0.3,0 6.6,0;0,1.35 0,1.65;1,1.35 1,1.65;2,1.35 2,1.65;3,1.35 3,1.65;4,1.35 4,1.65;5,1.35 5,1.65;6,1.35 6,1.65;0,-0.15 0,0.15;1,-0.15 1,0.15;2,-0.15 2,0.15;3,-0.15 3,0.15;4,-0.15 4,0.15;5,-0.15 5,0.15;6,-0.15 6,0.15" punti="0,1.5,pieno;6,1.5,pieno;0,0,pieno;6,0,pieno" segmenti="0,0.2,0,1.3;6,0.2,6,1.3" etichette="-0.1,2.1,0;0.9,2.1,1;1.9,2.1,2;2.9,2.1,3;3.9,2.1,4;4.9,2.1,5;5.7,2.1,6 cm;-0.2,-0.75,0;1.8,-0.75,1;3.8,-0.75,2;5.6,-0.75,3 km;-2.9,1.5,carta;-2.9,0,realtà" xmin=-3.2 xmax=7.2 ymin=-1.3 ymax=2.6 titolo="Im Maßstab $1 : 50\,000$ entspricht jeder Zentimeter auf der Karte $500$ m in Wirklichkeit. Die $6$ cm zwischen den Orten entsprechen daher $3$ km"}
:::

## Proportionen

:::definizione{#proporzione titolo="Proportion"}
Ein **Anteil** ist eine Gleichheit zwischen zwei Beziehungen:
$$
a : b = c : d ,
$$
"$a$ ist bis $b$ wie $c$ ist bis $d$", mit $b \neq 0$ und $d \neq 0$. Die Zahlen $a$ und $d$ werden **extremes**genannt, und die Zahlen $b$ und $c$ werden**Mittel** genannt. $2 : 3 = 8 : 12$ ist zum Beispiel ein Anteil, weil $\dfrac{2}{3}$ und $\dfrac{8}{12}$ äquivalente Brüche sind. Die Extreme sind $2$ und $12$ und die Mittel sind $3$ und $8$.
:::

::::teorema{#proprieta-fondamentale titolo="Grundeigenschaft von Proportionen"}
In jedem Verhältnis ist das Produkt der Mittel gleich dem Produkt der Extreme:
$$
a : b = c : d
\qquad \text{genau dann, wenn} \qquad
a \cdot d = b \cdot c .
$$
Tatsächlich haben wir $2 : 3 = 8 : 12$ $2 \cdot 12 = 24$ und $3 \cdot 8 = 24$. Die Eigenschaft kann verwendet werden, um zu überprüfen, ob vier Zahlen einen Anteil bilden. $3 : 5 = 9 : 16$ ist zum Beispiel *nicht* ein Anteil, weil $3 \cdot 16 = 48$ während $5 \cdot 9 = 45$.

:::dimostrazione
Das Verhältnis bedeutet $\dfrac{a}{b} = \dfrac{c}{d}$. Wir multiplizieren beide Seiten mit $b \cdot d$. Links wird der Faktor $b$ vereinfacht und es bleibt $a \cdot d$; rechts ist der Faktor $d$ vereinfacht und $c \cdot b$. Also gilt $a \cdot d = b \cdot c$. Mit Beispielzahlen multiplizieren $\dfrac{2}{3} = \dfrac{8}{12}$ für $3 \cdot 12 = 36$ man erhält $2 \cdot 12 = 8 \cdot 3$, d.h $24 = 24$. Umgekehrt ergibt $a \cdot d = b \cdot c$, wenn beide Seiten durch $b \cdot d$ geteilt werden, $\dfrac{a}{b} = \dfrac{c}{d}$.
:::
::::

:::teorema{#termine-incognito titolo="Unbekanntes Glied einer Proportion"}
Wenn ein Glied eines Anteils unbekannt ist, bezeichnen Sie es durch $x$ und nutzen Sie die bereichsübergreifende Eigenschaft, um sie zu finden.

- Ein unbekannter Mittelwert entspricht dem Produkt der Extreme, geteilt durch den anderen Mittelwert.
- Ein unbekanntes Extrem entspricht dem Produkt der Mittel, die durch das andere Extrem geteilt werden.

So ist zum Beispiel im Verhältnis $4 : 10 = x : 25$ der Term $x$ ein Mittelwert, so dass
$$
x = \frac{4 \cdot 25}{10} = \frac{100}{10} = 10 .
$$
Tatsächlich ergibt die bereichsübergreifende Eigenschaft $4 \cdot 25 = 10 \cdot x$, und die Division beider Seiten durch $10$ ergibt $x = \dfrac{4 \cdot 25}{10}$. Im Verhältnis $1{,}5 : 2 = 6 : x$ ist der Term $x$ ein Extrem, also
$$
x = \frac{2 \cdot 6}{1{,}5} = \frac{12}{1{,}5} = \frac{120}{15} = 8 .
$$
:::

## Direkt und umgekehrt proportionale Größen

:::definizione{#direttamente-proporzionali titolo="Direkt proportionale Größen"}
Zwei Mengen $x$ und $y$ sind **direkt proportional**, wenn ihr Verhältnis $\dfrac{y}{x}$ immer die gleiche Zahl $k$ ist, die **konstante Verhältnismäßigkeit** genannt wird. Dann $y = k \cdot x$, und wenn $x$ Doppelt oder Dreifach, $y$ auch Doppelt oder Dreifach. Wenn beispielsweise ein Notebook $2$ Euro kostet, kostet $y$ von $x$ Notebooks $y = 2 \cdot x$:

| Hefte $x$ | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- |
| Kosten $y$ in Euro | $2$ | $4$ | $6$ | $8$ |

In jeder Spalte ist das Verhältnis $\dfrac{y}{x} = 2$. In der kartesischen Ebene liegen die Punkte in der Tabelle auf einer Geraden durch den Ursprung.

::grafico{f="2*x+0*sqrt(x)" punti="1,2,pieno;2,4,pieno;3,6,pieno;4,8,pieno" segmenti="3,0,3,6;0,6,3,6" xmin=-1 xmax=6 ymin=-2 ymax=12 nomi="x,y" legenda="y = 2x" titolo="Die Punkte für die Kosten $y$ von $x$ Heften zu je $2$ Euro liegen auf einer Ursprungsgeraden, weil in jedem Punkt $\dfrac{y}{x} = 2$ gilt"}

:::

:::attenzione
Zwei Größen, die zusammen wachsen, können nicht direkt proportional sein. Ein Taxi verlangt $3$ Euro bei Abfahrt und $1$ Euro pro Kilometer. Für $2$ km zahlen Sie $3 + 2 = 5$ Euro, für $4$ km zahlen Sie $3 + 4 = 7$ Euro. Die Kilometer verdoppeln sich, aber der Preis geht von $5$ zu $7$ Euro und nicht verdoppeln; tatsächlich die Beziehungen $\dfrac{5}{2}$ und $\dfrac{7}{4}$ Sie sind anders.
:::

:::definizione{#inversamente-proporzionali titolo="Umgekehrt proportionale Größen"}
Zwei Größen $x$ und $y$ sind **umgekehrt proportional** wenn ihr Produkt $x \cdot y$ Es ist immer die gleiche Zahl $k$. Dann wird $y = \dfrac{k}{x}$, und wenn $x$ sich verdoppelt, $y$ halbiert. Wenn man $120$ km fährt, hängt beispielsweise die Zeit $y$ in Stunden und die Geschwindigkeit $x$ in Stundenkilometern mit $x \cdot y = 120$ zusammen:

| Geschwindigkeit $x$ in km/h | $30$ | $40$ | $60$ | $120$ |
| --- | --- | --- | --- | --- |
| Zeit $y$ in Stunden | $4$ | $3$ | $2$ | $1$ |

In jeder Spalte ist das Produkt $120$. Die Punkte in der Tabelle liegen auf einer Kurve, die als Ast einer **Hyperbel** bezeichnet wird, die sich den Achsen nähert, ohne sie zu berühren.

::grafico{f="120/x+0*sqrt(x)" punti="30,4,pieno;40,3,pieno;60,2,pieno;120,1,pieno" xmin=-20 xmax=180 ymin=-1 ymax=8 nomi="x,y" legenda="y = \dfrac{120}{x}" titolo="Die Punkte für die Fahrzeit $y$ über $120$ km bei der Geschwindigkeit $x$ liegen auf einem Hyperbelast, weil in jedem Punkt $x \cdot y = 120$ gilt"}

:::

:::osservazione{#regola-del-tre titolo="Dreisatz"}
Wenn zwei Größen proportional sind und ein Paar Werte und ein dritter Wert bekannt sind, kann der vierte Wert mit einem Anteil gefunden werden. Diese Methode wird als **Regel von drei** bezeichnet.

- Direkt proportionale Größe: $3$ kg Orangen kosten $4{,}50$ Euro, so dass die Kosten $x$ $5$ kg entsprechen $3 : 4{,}50 = 5 : x$. Die Kosten betragen $x = \dfrac{4{,}50 \cdot 5}{3} = \dfrac{22{,}50}{3} = 7{,}50$ Euro.
- Für umgekehrt proportionale Mengen teilen $4$ Freunde einen Aufwand und zahlen $15$ Euro je, so dass mit $6$ Freunden jeder Person Aktie $x$ erfüllt $6 \cdot x = 4 \cdot 15$, weil die Summe gleich ist. Die Kosten betragen $x = \dfrac{60}{6} = 10$ Euro.

Die Art der Verhältnismäßigkeit kann durch die Beobachtung bestimmt werden, was mit einer Menge passiert, wenn die andere verdoppelt. Mit mehr Freunden, jeder Person Anteil sinkt, so dass die beiden Mengen sind umgekehrt proportional.
:::

## Prozentsätze

:::definizione{#percentuale titolo="Prozentsatz"}
Ein **Prozentsatz** ist ein Bruch mit dem Nenner $100$, der mit dem Symbol $\%$ geschrieben wird, das "pro Prozent" lautet. Also gilt
$$
25\% = \frac{25}{100} = 0{,}25 ,
\qquad
5\% = \frac{5}{100} = 0{,}05 ,
\qquad
150\% = \frac{150}{100} = 1{,}5 .
$$
$25\%$ bedeutet also $25$ Teile von $100$. Die Prozentsätze können verwendet werden, um die Mengen aus verschiedenen Gesamtgrößen zu vergleichen, da jede Gesamtgröße als in $100$ Teile unterteilt behandelt wird. Einige Prozentsätze entsprechen einfachen Brüche, wie $50\% = \dfrac{1}{2}$, $25\% = \dfrac{1}{4}$, $20\% = \dfrac{1}{5}$ und $10\% = \dfrac{1}{10}$.

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 5,5 0,5" linee="0,0 10,0 10,10 0,10 0,0" segmenti="1,0,1,10;2,0,2,10;3,0,3,10;4,0,4,10;5,0,5,10;6,0,6,10;7,0,7,10;8,0,8,10;9,0,9,10;0,1,10,1;0,2,10,2;0,3,10,3;0,4,10,4;0,5,10,5;0,6,10,6;0,7,10,7;0,8,10,8;0,9,10,9" xmin=-0.5 xmax=10.5 ymin=-0.5 ymax=10.5 titolo="Das Quadrat ist in $100$ gleiche Kästchen geteilt. Die $25$ farbigen Kästchen sind $25\%$ des Quadrats, also $\dfrac{25}{100} = \dfrac{1}{4}$"}

:::

:::teorema{#percentuale-di-un-numero titolo="Prozentwert einer Zahl"}
$p\%$ einer Zahl $N$ finden, $N$ mit dem Bruch $\dfrac{p}{100}$ multiplizieren:
$$
\frac{p}{100} \cdot N .
$$
$15\%$ von $80$ ist zum Beispiel $\dfrac{15}{100} \cdot 80 = \dfrac{1200}{100} = 12$. In gleicher Weise multipliziert man mit der Dezimalzahl $0{,}15 \cdot 80 = 12$. Die $10\%$ einer Zahl wird durch das Verschieben des Komma eines Platzes nach links, so dass $10\%$ von $345$ ist $34{,}5$. $20\%$ gibt doppelt so viel oder $69$.
:::

:::osservazione{#tre-problemi-percentuali titolo="Prozentwert, Prozentsatz und Grundwert"}
Eine Prozentrechnung umfasst drei Zahlen, die insgesamt $N$, den Prozentsatz $p\%$ und den Teil $P$. Sie erfüllen den Anteil
$$
P : N = p : 100 ,
$$
Da der Teil auf die Summe $p$ ist bis $100$. Bei zwei der drei Zahlen, finden Sie die dritte durch Lösung für die unbekannte Term des Anteils.

- Um den Teil zu finden, $30\%$ von $250$ ist $P = \dfrac{30 \cdot 250}{100} = 75$.
- Um den Prozentsatz zu finden, $18$ von $72$ ist $p\%$ mit $p = \dfrac{18 \cdot 100}{72} = 25$, das heißt $25\%$.
- Um die Summe zu finden, wenn $12$ $40\%$ einer Zahl $N$ ist, dann $N = \dfrac{12 \cdot 100}{40} = 30$.
:::

## Rabatte, Erhöhungen und aufeinanderfolgende prozentuale Änderungen

:::richiamo{titolo="Distributivgesetz"}
Für alle drei Zahlen $a$, $b$ und $c$ haben wir $a \cdot b + a \cdot c = a \cdot (b + c)$.
:::

:::teorema{#aumenti-e-sconti titolo="Prozentuale Erhöhungen und Rabatte"}
Eine Erhöhung von $p\%$ vervielfacht den Wert $V$ um $1 + \dfrac{p}{100}$, und ein Rabatt von $p\%$ vervielfacht ihn um $1 - \dfrac{p}{100}$:
$$
V \cdot \left( 1 + \frac{p}{100} \right) ,
\qquad
V \cdot \left( 1 - \frac{p}{100} \right) .
$$
Die Zahl, mit der der Wert multipliziert wird, wird als **Multiplizierer** bezeichnet. Zum Beispiel ein Preis von $80$ Euro erhöht um $15\%$ wird $80 \cdot 1{,}15 = 92$ Euro, und ein Preis von $45$ Euro ab $20\%$ wird $45 \cdot 0{,}8 = 36$ Euro.

Die Regel folgt aus dem Vertriebsvermögen. Erhöhen $80$ vom $15\%$ bedeutet, dass $80$ am $15\%$ von $80$, d.h $80 + 0{,}15 \cdot 80$. Da $80 = 80 \cdot 1$ für die Verteilungseigentumsverhältnisse dieser Betrag $80 \cdot (1 + 0{,}15) = 80 \cdot 1{,}15$ beträgt. Die gleiche Argumentation gilt für einen Rabatt, mit Subtraktion anstelle von Zusatz.
:::

:::esempio{titolo="Vom ermäßigten Preis zum Ausgangspreis"}
Ein Paar Schuhe aus dem $20\%$ kostet $64$ Euro. Der ermäßigte Preis ist der ursprüngliche Preis $V$ multipliziert mit $0{,}8$, also $V \cdot 0{,}8 = 64$. Daher gibt die Division durch den Multiplikator den ursprünglichen Preis an:
$$
V = \frac{64}{0{,}8} = \frac{640}{8} = 80 \text{ Euro} .
$$
Das Ergebnis ist richtig, weil $20\%$ von $80$ $16$ und $80 - 16 = 64$ sind.
:::

:::definizione{#variazione-percentuale titolo="Prozentuale Änderung"}
Wenn sich eine Menge von einem Anfangswert $V_1$, der sich von $0$ unterscheidet, zu einem Endwert $V_2$ ändert, ist ihre Veränderung von **%**
$$
\frac{V_2 - V_1}{V_1} \cdot 100 .
$$
Der Unterschied wird durch den *initial*-Wert geteilt. Das Ergebnis ist positiv für eine Zunahme und negativ für eine Abnahme. Zum Beispiel steigt eine Rechnung, die von $40$ auf $46$ Euro steigt um $15\%$, weil $\dfrac{6}{40} \cdot 100 = 15$. Ein Preis, der von $64$ auf $48$ Euro fällt, hat eine prozentuale Veränderung von $-25\%$, weil $\dfrac{-16}{64} \cdot 100 = -25$, so dass der Preis um $25\%$ sinkt.
:::

:::teorema{#percentuali-successive titolo="Aufeinanderfolgende Prozentsätze"}
Wenn ein Wert zwei aufeinanderfolgende prozentuale Veränderungen durchläuft, multiplizieren Sie den ursprünglichen Wert mit beiden Multiplikatoren, um den endgültigen Wert zu finden. Die zweite Änderung bezieht sich auf den nach der ersten Änderung erhaltenen Wert. Zum Beispiel, ein Preis von $100$ Euro zuerst durch $20\%$ und dann durch $10\%$ reduziert wird
$$
100 \cdot 0{,}8 \cdot 0{,}9 = 80 \cdot 0{,}9 = 72 \text{ Euro} .
$$
Der Gesamtfaktor beträgt $0{,}8 \cdot 0{,}9 = 0{,}72$, so dass der Gesamtrabatt $28\%$ beträgt.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,5 0,5;3,0 5,0 5,4 3,4;6,0 8,0 8,3.6 6,3.6" linee="-0.5,0 8.5,0" etichette="0.3,5.3,100 €;3.45,4.3,80 €;6.45,3.9,72 €;0.4,-0.7,inizio;3.4,-0.7,− 20%;6.4,-0.7,− 10%" xmin=-1 xmax=9 ymin=-1.3 ymax=6.2 titolo="Ein Rabatt von $20\%$ senkt den Preis von $100$ Euro auf $80$ Euro. Der nächste Rabatt von $10\%$ wird auf $80$ Euro berechnet und senkt den Preis auf $72$ Euro"}

:::

:::attenzione
Zwei aufeinander folgende Prozentsätze werden nicht addiert. Im Beispiel der beiden Rabatte würde der Betrag $20\% + 10\% = 30\%$ einen Endpreis von $70$ EUR ergeben, während der eigentliche Preis $72$ EUR beträgt, da der Preis $10\%$ auf $80$ EUR und $8$ EUR berechnet wird. Aus dem gleichen Grund wird eine Erhöhung und ein Rabatt in Höhe des gleichen Prozentsatzes nicht ausgeglichen. Zum Beispiel $100$ Euro erhöht um $10\%$ werden $110$ Euro, und dann ermäßigt $10\%$ werden $110 \cdot 0{,}9 = 99$ Euro.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,5 0,5;3,0 5,0 5,5.5 3,5.5;6,0 8,0 8,4.95 6,4.95" linee="-0.5,0 8.5,0" segmenti="-0.5,5,8.5,5" etichette="0.3,5.4,100 €;3.3,5.9,110 €;6.45,5.35,99 €;0.4,-0.7,inizio;3.4,-0.7,+ 10%;6.4,-0.7,− 10%" xmin=-1 xmax=9 ymin=-1.3 ymax=6.6 titolo="Eine Erhöhung um $10\%$ hebt den Preis von $100$ Euro auf $110$ Euro. Der Rabatt von $10\%$ wird auf $110$ Euro berechnet und senkt den Preis auf $99$ Euro unter die gestrichelte Linie bei $100$ Euro"}
:::
