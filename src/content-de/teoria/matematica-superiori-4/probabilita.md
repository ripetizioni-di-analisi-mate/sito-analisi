---
titolo: "Wahrscheinlichkeit und bedingte Wahrscheinlichkeit"
sommario: "Zufallsexperimente und Ereignisse, klassische, frequentistische, subjektive und axiomatische Definitionen der Wahrscheinlichkeit, Additions- und Multiplikationssatz, bedingte Wahrscheinlichkeit und unabhängige Ereignisse. Hinzu kommen Ziehungen mit kombinatorischen Methoden, der Satz der totalen Wahrscheinlichkeit, der Satz von Bayes und wiederholte Versuche."
---

## Zufallsexperimente und Ereignisse

:::definizione{#esperimento-aleatorio titolo="Experiment mit dem Wetter und Ergebnisraum"}
Ein **Zufallsexperiment** ist ein Versuch, dessen mögliche Ergebnisse man alle kennt, dessen tatsächlichen Ausgang man aber vorher nicht mit Sicherheit vorhersagen kann. Beispiele sind das Werfen eines Würfels, das Ziehen einer Karte aus einem Kartenspiel und der Münzwurf. Jeder mögliche Ausgang heißt **Ergebnis**.

Der Satz aller Ergebnisse wird als **sample space** bezeichnet und wird durch $\Omega$ bezeichnet. Wenn ein Stäbchen gerollt wird, ist der Ergebnisraum
$$
\Omega = \{ 1, 2, 3, 4, 5, 6 \} .
$$
Beim Werfen zweier Münzen sind die Ergebnisse geordnete Paare der beiden Einzelergebnisse. Somit gilt $\Omega = \{ TT, TC, CT, CC \}$, wobei $T$ für Kopf und $C$ für Zahl steht. Der Ergebnisraum ist die Grundlage jeder Berechnung, da man seinen Elementen Wahrscheinlichkeiten zuordnet.
:::

:::esempio{titolo="Der Ergebnisraum der Einführung von zwei Würfeln"}
Wir werfen einen roten und einen blauen Würfel. Jedes Ergebnis ist ein geordnetes Paar $(a, b)$. Dabei ist $a$ die Augenzahl des roten und $b$ die des blauen Würfels. Für die erste Zahl gibt es $6$ Möglichkeiten und für die zweite $6$. Der Ergebnisraum hat also $6 \cdot 6 = 36$ Elemente. Die Paare $(1, 2)$ und $(2, 1)$ sind verschiedene Ergebnisse. Im ersten Fall zeigt der blaue Würfel die Zahl $2$, im zweiten der rote.

::grafico{punti="1,1;1,2;1,3;1,4;1,5;1,6;2,1;2,2;2,3;2,4;2,5;2,6;3,1;3,2;3,3;3,4;3,5;3,6;4,1;4,2;4,3;4,4;4,5;4,6;5,1;5,2;5,3;5,4;5,5;5,6;6,1;6,2;6,3;6,4;6,5;6,6" f="7-x" xmin=0 xmax=7 ymin=0 ymax=7 uguale=1 nomi="a,b" titolo="Die $36$ Ergebnisse beim Wurf zweier Würfel als Punkte $(a, b)$ in der Ebene. Die $6$ Punkte auf der Geraden $a + b = 7$ entsprechen den Ergebnissen mit der Summe $7$"}

:::

:::definizione{#eventi titolo="Ereignisse"}
Ein **event** ist eine Teilmenge des Sample-Raums. Ein Ereignis soll auftreten, wenn das Ergebnis des Experiments zu dieser Teilmenge gehört. Auf einer Rolle einer Würfel, das Ereignis "eine gerade Zahl kommt" ist $A = \{ 2, 4, 6 \}$ und tritt auf, wenn das Ergebnis $2$, $4$ oder $6$.

- Ein Ereignis, das aus einem einzigen Ergebnis besteht, wird als **Elementarereignis** bezeichnet, zum Beispiel $\{ 5 \}$.
- Der Sample-Raum $\Omega$ ist das **bestimmte Ereignis**, da es immer vorkommt.
- Die leere Menge $\varnothing$ ist das **unmögliche Ereignis**, da es nie vorkommt. Auf einer Rolle eines Würfels ist "rollen $7$" das unmögliche Ereignis.

Mit Hilfe von Mengen können wir zusammengesetzte Ereignisse mit Set-Operationen beschreiben, wie "die gerollte Zahl ist sogar *oder* größer als $4$".
:::

## Operationen mit Ereignissen

:::definizione{#operazioni-eventi titolo="Union, Schnittpunkt und umgekehrtes Ereignis"}
$A$ und $B$ sollen zwei Ereignisse im gleichen Ergebnisraum $\Omega$ sein.

- **Union**$A \cup B$ ist das Ereignis, das auftritt, wenn *mindestens ein* der beiden Ereignisse auftritt. Es entspricht dem Wort "oder".
- Der **Intersektion**$A \cap B$ ist das Ereignis, dass *beide* Ereignisse auftreten. Es entspricht dem Wort "und".
- Das **complement** von $A$, das durch $\overline{A}$ bezeichnet wird, ist der Satz der Ergebnisse in $\Omega$, die nicht zu $A$ gehören. Es tritt genau dann auf, wenn $A$ nicht auftritt.

Beim Start einer Würfel sind es $A = \{ 2, 4, 6 \}$, "es kommt eine gerade Zahl" und $B = \{ 5, 6 \}$, "es kommt eine größere Zahl als $4$." Dann gilt
$$
A \cup B = \{ 2, 4, 5, 6 \} ,
\qquad
A \cap B = \{ 6 \} ,
\qquad
\overline{A} = \{ 1, 3, 5 \} .
$$

::venn{zone="a,ab,b" nomi="A,B" universo=1 ambiente="Ω" elementi="a:2,4;ab:6;b:5;u:1,3" titolo="Die farbige Vereinigungsmenge $A \cup B$ enthält alle Ergebnisse, die zu mindestens einem der beiden Ereignisse gehören, also $2$, $4$, $5$ und $6$"}

:::

:::esempio{titolo="Schnitt und umgekehrtes Ereignis im Venn-Diagramm"}
Für die gleichen Ereignisse $A = \{ 2, 4, 6 \}$ und $B = \{ 5, 6 \}$ ist die Kreuzung die Region, die den beiden Kreisen gemeinsam ist und das einzige Ergebnis $6$ enthält. Das Gegenereignis zu $A$ ist alles außerhalb des Kreises für $A$, so dass es $1$, $3$ und $5$ enthält.

::venn{zone="ab" nomi="A,B" universo=1 ambiente="Ω" elementi="a:2,4;ab:6;b:5;u:1,3" titolo="Die Schnittmenge $A \cap B = \{ 6 \}$ ist der gemeinsame Bereich beider Ereignisse"}

::venn{zone="b,u" nomi="A,B" universo=1 ambiente="Ω" elementi="a:2,4;ab:6;b:5;u:1,3" titolo="Das Gegenereignis $\overline{A} = \{ 1, 3, 5 \}$ ist der Teil von $\Omega$ außerhalb von $A$"}

Ein Ereignis und sein Gegenteil haben keine gemeinsamen Ergebnisse und zusammen bilden sie den gesamten Raum Proben, so
$$
A \cap \overline{A} = \varnothing ,
\qquad
A \cup \overline{A} = \Omega .
$$
:::

:::definizione{#eventi-incompatibili titolo="Nicht vereinbare Ereignisse"}
Zwei Ereignisse $A$ und $B$ sind **gegenseitig ausschließlich**, wenn sie nicht zusammen auftreten können, d.h. wenn
$$
A \cap B = \varnothing .
$$
Andernfalls können die Ereignisse zusammen auftreten. Auf einer Rolle einer Würfel, die Ereignisse $A = \{ 1, 2 \}$, "Rolling eine Zahl weniger als $3$," und $B = \{ 5, 6 \}$, "Rolling eine Zahl größer als $4$", sind sich gegenseitig ausschließen. Die Ereignisse "rollen eine gerade Zahl" und "rollen ein Vielfaches von $3$" können zusammen auftreten, da sie das Ergebnis teilen $6$. Ein Ereignis und sein Gegenereignis schließen sich immer gegenseitig aus. Bei sich gegenseitig ausschließenden Ereignissen wird die Wahrscheinlichkeit der Vereinigung durch einfaches Hinzufügen gefunden, wie die Additionsregel zeigt.

::venn{tipo="disgiunti" zone="a,b" nomi="A,B" universo=1 ambiente="Ω" elementi="a:1,2;b:5,6;u:3,4" titolo="Die Ereignisse $A = \{ 1, 2 \}$ und $B = \{ 5, 6 \}$ schließen sich aus, weil sie keine gemeinsamen Ergebnisse haben"}

:::

## Definitionen der Wahrscheinlichkeit

:::definizione{#probabilita-classica titolo="Klassische Definition"}
Die Wahrscheinlichkeit eines Ereignisses ist eine Zahl zwischen $0$ und $1$. Sie misst, wie wahrscheinlich es ist, dass das Ereignis eintritt. Die erste Definition gilt für einen endlichen Ergebnisraum mit **gleich wahrscheinlichen** Ergebnissen, etwa den Augenzahlen eines fairen Würfels. Die Wahrscheinlichkeit eines Ereignisses $E$ ist dann der Quotient aus der Anzahl der günstigen und der Anzahl der möglichen Ergebnisse.
$$
P(E) = \frac{\text{Anzahl der günstigen Fälle für } E}{\text{Anzahl der möglichen Fälle}} .
$$
Beim Wurf eines fairen Würfels gibt es für das Ereignis „gerade Augenzahl“ $3$ günstige von $6$ möglichen Ergebnissen, also $P(\text{gerade}) = \dfrac{3}{6} = \dfrac{1}{2}$. Beim Wurf zweier Würfel ergibt sich die Summe $7$ für die $6$ Paare $(1, 6)$, $(2, 5)$, $(3, 4)$, $(4, 3)$, $(5, 2)$ und $(6, 1)$. Daher gilt $P(\text{Summe } 7) = \dfrac{6}{36} = \dfrac{1}{6}$.

Die Definition impliziert, dass $0 \leq P(E) \leq 1$, da die Anzahl der günstigen Ergebnisse nicht die Gesamtzahl der möglichen Ergebnisse überschreiten kann. Das unmögliche Ereignis hat Wahrscheinlichkeit $0$ und das bestimmte Ereignis hat Wahrscheinlichkeit $1$.
:::

:::attenzione
Die klassische Definition gilt *nur* die wahrscheinlichen Ergebnisse. Wenn zwei Würfel gewürfelt werden, sind die möglichen Summen die elf Zahlen von $2$ bis $12$, aber die Wahrscheinlichkeit einer Summe von $2$ unterscheidet sich von $\dfrac{1}{11}$. Die Summe $2$ wird nur mit dem Paar $(1, 1)$, also $P(\text{Summe } 2) = \dfrac{1}{36}$, erhalten, während die Summe $7$ Wahrscheinlichkeit $\dfrac{6}{36}$ hat. Die ebenso wahrscheinlichen Ergebnisse sind die $36$ geordneten Paare, also sind die Ergebnisse zu zählen.
:::

:::definizione{#probabilita-frequentista titolo="FAQ-Definition"}
Viele Experimente haben Ergebnisse, die nicht gleich wahrscheinlich sind. Ein auf einen Tisch geworfener Daumenstreif kann zum Beispiel mit seinem Punkt nach oben oder auf seiner Seite landen, und es gibt keinen Grund zu erwarten, dass die beiden Ergebnisse dieselbe Wahrscheinlichkeit haben. In solchen Fällen wird das Experiment unter den gleichen Bedingungen wiederholt. Wenn in $n$ Studien das Ereignis $E$ $k$ Mal auftritt, ist die **relative Häufigkeit** von $E$
$$
f(E) = \frac{k}{n} .
$$
Das **empirische Gesetz großer Zahlen** besagt, dass, wenn $n$ groß ist, die relative Häufigkeit Werte nahe der Wahrscheinlichkeit des Ereignisses nimmt und dass die Annäherung normalerweise mit $n$ erhöht verbessert. Die **häufige Definition** nimmt die Wahrscheinlichkeit von $E$ als relative Häufigkeit an, die in einer großen Anzahl von Versuchen berechnet wurde. Wenn zum Beispiel ein Daumenstack $500$ mal geworfen wird und Länder $310$ mal aufzeigen, dann ist die Schätzung
$$
P(\text{Spitze nach oben}) \approx \frac{310}{500} = 0{,}62 .
$$
Diese Definition wird für wiederholbare Ereignisse verwendet, wie die Schätzung des Prozentsatzes der fehlerhaften Produkte, die von einer Maschine produziert werden.
:::

:::definizione{#probabilita-soggettiva titolo="Subjektive Definition"}
Einige Ereignisse können nicht wiederholt werden, wie ein Team, das ein bestimmtes Spiel gewinnt. Die **subjektive Definition** benutzt eine Wette, um den Grad der Überzeugung einer Person zu messen, dass ein Ereignis eintreten wird. Die Wahrscheinlichkeit von $E$ ist das Verhältnis zwischen dem Betrag $S$, den die Person zahlen will, und dem Betrag $V$, den die Person erhält, wenn das Ereignis auftritt:
$$
P(E) = \frac{S}{V} .
$$
Die Wette muss **kohärent** sein, d.h. die Person muss auch bereit sein, die andere Seite der Wette zu nehmen, $S$ zu erhalten und $V$ auszuzahlen. Wenn Luca bereit ist, $3$ Euro zu zahlen, um $5$ Euro zu erhalten, wenn sein Team gewinnt, ist seine Wahrscheinlichkeit für einen Sieg $\dfrac{3}{5}$.
:::

## Axiomatischer Ansatz

:::definizione{#assiomi-probabilita titolo="Axiome der Wahrscheinlichkeitsrechnung"}
Die drei vorhergehenden Definitionen teilen bestimmte Eigenschaften. Der **axiomatische Ansatz** beginnt mit diesen Eigenschaften und nennt jede Funktion, die ihnen eine Wahrscheinlichkeitsmessung erfüllt. $\Omega$ sei ein endlicher Ergebnisraum. Eine **Wahrscheinlichkeit** ist eine Funktion $P$, die bei jedem Ereignis $E$ eine reelle Zahl $P(E)$ verbindet, so dass die folgenden drei Axiome gelten.

1. $P(E) \geq 0$ für jede Ereignis $E$.
2. $P(\Omega) = 1$.
3. Wenn $A$ und $B$ sich gegenseitig ausschließen, dann $P(A \cup B) = P(A) + P(B)$.

Für einen endlichen Raum genügt es, jedem Ergebnis eine nichtnegative Zahl zuzuweisen, so dass alle Zahlen bis zu $1$ addieren. Die Wahrscheinlichkeit eines Ereignisses ist dann die Summe der Wahrscheinlichkeiten seiner Ergebnisse. Die klassische Definition ist der Fall, in dem alle Ergebnisse die gleiche Wahrscheinlichkeit haben $\dfrac{1}{n}$, wobei $n$ die Anzahl der Ergebnisse ist.
:::

:::esempio{titolo="Ein geschminkter Würfel"}
Ein Würfel wird so geschminkt, dass er es macht $6$ Köder wahrscheinlich $\dfrac{1}{4}$, während die anderen fünf Gesichter sind equibierbar. Die Wahrscheinlichkeiten der sechs Gesichter addieren sich durch das zweite Axiom zu $1$, so dass die fünf Gesichter von $1$ bis $5$ zusammen Wahrscheinlichkeit $1 - \dfrac{1}{4} = \dfrac{3}{4}$ haben und jede Wahrscheinlichkeit
$$
\frac{3}{4} \cdot \frac{1}{5} = \frac{3}{20} .
$$
Die Wahrscheinlichkeit, eine gerade Zahl zu rollen, ist die Summe der Wahrscheinlichkeiten der Strebs $2$, $4$ und $6$:
$$
P(\text{gerade}) = \frac{3}{20} + \frac{3}{20} + \frac{1}{4} = \frac{3 + 3 + 5}{20} = \frac{11}{20} .
$$
Die klassische Definition gilt hier nicht, da die Ergebnisse nicht gleich wahrscheinlich sind, während die Axiome es uns erlauben, die Wahrscheinlichkeit jedes Ereignisses zu berechnen.
:::

::::teorema{#evento-contrario titolo="Wahrscheinlichkeit des gegenteiligen Ereignisses"}
Für jede Ereignis $E$,
$$
P\left( \overline{E} \right) = 1 - P(E) .
$$
Die Regel ist nützlich, wenn es einfacher ist, die Ergebnisse in der Ergänzung zu zählen. Wenn zum Beispiel drei Münzen geworfen werden, enthält das Ereignis "mindestens ein Kopf" sieben Ergebnisse, während seine Ergänzung, "drei Schwänze", nur $CCC$ enthält. Es gibt $2^3 = 8$ ebenso wahrscheinliche Ergebnisse, so
$$
P(\text{mindestens einmal Kopf}) = 1 - P(CCC) = 1 - \frac{1}{8} = \frac{7}{8} .
$$

:::dimostrazione
Ausdruck des bestimmten Ereignisses als die Vereinigung zweier sich ausschließender Ereignisse. Die Ereignisse $E$ und $\overline{E}$ schließen sich gegenseitig aus, und ihre Vereinigung ist $\Omega$. Durch das dritte Axiom haben wir daher $P(\Omega) = P(E) + P\left( \overline{E} \right)$. Durch das zweite Axiom $P(\Omega) = 1$, so
$$
P(E) + P\left( \overline{E} \right) = 1 ,
$$
die das angegebene Ergebnis liefert.
:::
::::

::::teorema{#proprieta-probabilita titolo="Auswirkungen der Axiome"}
Für jede Wahrscheinlichkeitsmessung $P$ halten sich die folgenden Eigenschaften.

- $P(\varnothing) = 0$.
- Wenn $A \subseteq B$, dann $P(A) \leq P(B)$.
- $0 \leq P(E) \leq 1$ für jede Ereignis $E$.

Die zweite Eigenschaft besagt, dass ein Ereignis, das ein anderes enthält, eine mindestens ebenso große Wahrscheinlichkeit hat wie die des Ereignisses, das es enthält. Zum Beispiel, auf einer Rolle eines Stempels, "rollen $6$" ist in "rollen eine gerade Zahl" und tatsächlich $\dfrac{1}{6} \leq \dfrac{1}{2}$ enthalten.

:::dimostrazione
Die leere Menge ist die Ergänzung des bestimmten Ereignisses, also durch die Ergänzung Regel $P(\varnothing) = 1 - P(\Omega) = 1 - 1 = 0$.

Sowohl $A \subseteq B$. Die Ereignis $B$ ist die Vereinigung von $A$ und $B \cap \overline{A}$, die Ergebnisse in $B$, die nicht in $A$ sind. Die beiden Ereignisse sind sich gegenseitig ausschließen, so durch die dritte Axiom
$$
P(B) = P(A) + P\left( B \cap \overline{A} \right) .
$$
Das zweite Glied ist größer oder gleich $0$ durch das erste Axiom, also $P(B) \geq P(A)$.

Schließlich ist jedes Ereignis $E$ in $\Omega$ enthalten. Das Grundstück hat gerade bewiesen, gibt $P(E) \leq P(\Omega) = 1$ und $P(E) \geq 0$ durch das erste Axiom.
:::
::::

## Additionssatz

:::teorema{#somma-incompatibili titolo="Summe der nicht miteinander in Einklang stehenden Ereignisse"}
Wenn $E_1, E_2, \ldots, E_n$ sich gegenseitig gegenseitig ausschließende Ereignisse sind, d.h. dass keine zwei ein gemeinsames Ergebnis haben, dann
$$
P(E_1 \cup E_2 \cup \ldots \cup E_n) = P(E_1) + P(E_2) + \ldots + P(E_n) .
$$
Für $n = 2$ ist es das dritte Axiom; für $n$ Ereignisse wird das dritte Axiom mehrmals angewendet, wobei ein Ereignis gleichzeitig hinzugefügt wird. Theorem dient, wenn ein Ereignis in Fälle aufgeteilt wird, die sich gegenseitig ausschließen. Zum Beispiel ist bei der Einführung von zwei Würfeln die Summe weniger als $5$, wenn es $2$, $3$ oder $4$ ist. Die drei Fälle sind unvereinbar und haben $1$, $2$ und $3$ Paare, die dafür sind
$$
P(\text{Summe} < 5) = \frac{1}{36} + \frac{2}{36} + \frac{3}{36} = \frac{6}{36} = \frac{1}{6} .
$$
:::

::::teorema{#teorema-somma titolo="Das Konzept der Summe für Ereignisse"}
Für alle zwei Ereignisse $A$ und $B$,
$$
P(A \cup B) = P(A) + P(B) - P(A \cap B) .
$$
In der Summe $P(A) + P(B)$ werden die Ergebnisse in der Kreuzung zweimal gezählt, einmal in $A$ und einmal in $B$, und die Formel subtrahiert sie einmal. Wenn $A$ und $B$ sich gegenseitig ausschließen, $P(A \cap B) = 0$ und die Additionsregel für sich ausschließende Ereignisse wird wiedererlangt.

::venn{zone="a,ab,b" nomi="A,B" universo=1 ambiente="Ω" elementi="a:A ∩ B̅;ab:A ∩ B;b:A̅ ∩ B" titolo="Die Vereinigung $A \cup B$ besteht aus drei disjunkten Teilen, den Ergebnissen nur in $A$, den gemeinsamen und denjenigen nur in $B$"}

:::dimostrazione
Die Vereinigung in drei Teile teilen, die sich gegenseitig ausschließen, wie im Venn-Diagramm. Es gilt
$$
A \cup B = \left( A \cap \overline{B} \right) \cup (A \cap B) \cup \left( \overline{A} \cap B \right) ,
$$
und die drei Teile sind beides einander ausschließend. Durch die Additionsregel für sich gegenseitig ausschließende Ereignisse,
$$
P(A \cup B) = P\left( A \cap \overline{B} \right) + P(A \cap B) + P\left( \overline{A} \cap B \right) .
$$
Das Ereignis $A$ ist die Vereinigung der beiden sich gegenseitig ausschließenden Teile $A \cap \overline{B}$ und $A \cap B$, also $P\left( A \cap \overline{B} \right) = P(A) - P(A \cap B)$. Genauso wie $P\left( \overline{A} \cap B \right) = P(B) - P(A \cap B)$. Die Substitution der beiden Ausdrücke gibt
$$
\begin{aligned}
P(A \cup B) &= P(A) - P(A \cap B) + P(A \cap B) + P(B) - P(A \cap B) \\[6pt]
&= P(A) + P(B) - P(A \cap B) .
\end{aligned}
$$
:::
::::

:::esempio{titolo="Ein König oder eine Karte von Geld"}
Aus einem Kartenspiel von $40$ neapolitanischen Karten mit vier Samen (Schnittschalen, Denaren, Stöcke und Schwerter) von je $10$ Karten wird eine Karte gezogen. Es ist $A$ die Ereignis "ein König kommt" und $B$ die Ereignis "eine Karte von Geld kommt." Die Könige sind $4$, die Geldkarten sind $10$ und der Denar König gehört zu beiden Ereignisse. Durch die Additionsregel
$$
P(A \cup B) = \frac{4}{40} + \frac{10}{40} - \frac{1}{40} = \frac{13}{40} .
$$
Die direkte Zählung ergibt dasselbe Ergebnis. Die günstigen Karten sind die $3$ Könige aus anderen Farben als Münzen, der König der Münzen, und die $9$ Münzkarten außer dem König, geben $13$ Karten.

::venn{zone="a,ab,b" nomi="re,denari" elementi="a:3;ab:1;b:9" titolo="Unter den $40$ Karten gibt es $3$ Könige anderer Farben, den Münzkönig und $9$ weitere Münzkarten. Somit gibt es für die Vereinigung $13$ günstige Karten"}

:::

:::osservazione{#somma-tre-eventi titolo="Das Konzept der Summe für drei Ereignisse"}
Für drei Ereignisse $A$, $B$ und $C$ ist das Argument ähnlich. Fügen Sie die drei Wahrscheinlichkeiten hinzu, subtrahieren Sie die Wahrscheinlichkeiten der drei paarweise Kreuzungen und fügen Sie die Wahrscheinlichkeit der Kreuzung aller drei Ereignisse hinzu, die sonst unzählbar bleiben würden:
$$
P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C) .
$$
Sie wählen zufällig eine Zahl zwischen $1$ und $30$ und die Wahrscheinlichkeit, dass es durch $2$, für $3$ oder $5$. Die Vielfachen von $2$ sind $15$, die von $3$ sind $10$ und die von $5$ sind $6$. Die zweistelligen Vielfachen sind die Vielfachen von $6$, $10$ und $15$, das heißt $5$, $3$ und $2$ Zahlen; die Vielfachen von $30$ sind $1$. Also gilt
$$
P = \frac{15 + 10 + 6 - 5 - 3 - 2 + 1}{30} = \frac{22}{30} = \frac{11}{15} .
$$

::venn{tipo="tre" zone="a,b,c,ab,ac,bc,abc" nomi="mult. 2,mult. 3,mult. 5" elementi="a:8;b:4;c:2;ab:4;ac:2;bc:1;abc:1" titolo="Zahlen von $1$ bis $30$, die durch $2$, $3$ oder $5$ teilbar sind. In jedem Bereich steht seine Elementanzahl. Die Summe der sieben farbigen Bereiche beträgt $22$"}

:::

## Bedingte Wahrscheinlichkeit und Multiplikationssatz

:::definizione{#probabilita-condizionata titolo="Bedingte Wahrscheinlichkeit"}
Oft ist eine Teilinformation über das Ergebnis eines Experiments bekannt. Man wirft eine Mutter und weiß, dass es gerade eine Zahl gibt, also werden die möglichen Ergebnisse auf $2$, $4$ und $6$ reduziert. Die Wahrscheinlichkeit eines Ereignisses $A$, berechnet mit dem Wissen, dass das Ereignis $B$ eingetreten ist, wird als **Bedingte Wahrscheinlichkeit** von $A$ Daten $B$ bezeichnet, wird mit $P(A \mid B)$ angegeben und wenn $P(B) > 0$ Daten vorliegen, wird definiert als
$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)} .
$$
Die Ereignis $B$ wird der neue Raum der Probe, und $A$ zählt nur den Teil, der in $B$ ist. Siano $A = \{ 4, 5, 6 \}$, "ergibt eine größere Zahl als $3$" und $B = \{ 2, 4, 6 \}$, "ergibt eine gleiche Zahl." Es ist $A \cap B = \{ 4, 6 \}$, also
$$
P(A \mid B) = \frac{\frac{2}{6}}{\frac{3}{6}} = \frac{2}{3} .
$$
Ohne diese Information ist die Wahrscheinlichkeit $A$ $\dfrac{1}{2}$, während die Zahl, die sogar die Wahrscheinlichkeit von $A$ ist $\dfrac{2}{3}$.

::venn{zone="ab" nomi="A,B" universo=1 ambiente="Ω" elementi="a:5;ab:4,6;b:2;u:1,3" titolo="Ist $B$ eingetreten, so sind nur noch die $3$ Ergebnisse aus $B$ möglich. Für $A$ günstig sind die $2$ Ergebnisse der Schnittmenge. Somit gilt $P(A \mid B) = \dfrac{2}{3}$"}

:::

:::osservazione{#condizionata-equiprobabili titolo="Bedingte Wahrscheinlichkeit mit vergleichbaren Ergebnissen"}
Wenn die Ergebnisse gleich wahrscheinlich sind, kann die bedingte Wahrscheinlichkeitsformel in Zahlen ausgedrückt werden. Die Verteilung des Zählers und Nenners durch die Anzahl der Ergebnisse in $\Omega$ gibt
$$
P(A \mid B) = \frac{\text{Anzahl der Ergebnisse von } A \cap B}{\text{Anzahl der Ergebnisse von } B} .
$$
In einer Klasse von $30$ Studenten gibt es $16$ Mädchen und $14$ Jungen; sie tragen die Brille $6$ Mädchen und $4$ Jungen. Man wählt zufällig einen Schüler. Da sie weiß, dass sie ein Mädchen ist, ist die Wahrscheinlichkeit, dass sie eine Brille trägt, $\dfrac{6}{16} = \dfrac{3}{8}$, weil die Mädchen $16$ sind und $6$ von ihnen eine Brille tragen.

| | Brillen | ohne Brille | Insgesamt |
| --- | --- | --- | --- |
| Mädchen | $6$ | $10$ | $16$ |
| Jungs | $4$ | $10$ | $14$ |
| Insgesamt | $10$ | $20$ | $30$ |
:::

:::attenzione
Im Allgemeinen ist $P(A \mid B)$ anders als $P(B \mid A)$. In der vorherigen Klasse, sowohl $A$ der Ereignis "Student trägt Brille" und $B$ die Ereignis "Student ist ein Mädchen." Dann gilt
$$
P(A \mid B) = \frac{6}{16} = \frac{3}{8} ,
\qquad
P(B \mid A) = \frac{6}{10} = \frac{3}{5} ,
$$
Da der ersten Berechnung teilt sich die Zahl der Mädchen und die zweite durch die Anzahl der Schüler, die Brille tragen.
:::

:::teorema{#teorema-prodotto titolo="Multiplikationssatz"}
$A$ und $B$ sollen zwei Ereignisse mit $P(A) > 0$ sein. Dann gilt
$$
P(A \cap B) = P(A) \cdot P(B \mid A) .
$$
Multiplizieren Sie beide Seiten um $P(A)$ in der Definition $P(B \mid A) = \dfrac{P(A \cap B)}{P(A)}$, um die Formel zu erhalten. Es gibt die Wahrscheinlichkeit, dass zwei Ereignisse in Folge auftreten, wenn die Wahrscheinlichkeit der Sekunde von der ersten abhängt. Für drei Ereignisse, mit $P(A \cap B) > 0$, wird die Formel
$$
P(A \cap B \cap C) = P(A) \cdot P(B \mid A) \cdot P(C \mid A \cap B) .
$$
Eine Urne enthält $3$ rote und $2$ blaue Kugeln, und sie ziehen zwei davon, ohne die erste in die Urne zu stecken. Es seien $R_1$ und $R_2$ "Die erste ist rot" und "die zweite ist rot." Es gilt $P(R_1) = \dfrac{3}{5}$. Wenn der erste Ball rot ist, bleiben $2$ rote Bälle unter $4$ Bällen, also $P(R_2 \mid R_1) = \dfrac{2}{4}$. Durch die Multiplikationsregel,
$$
P(R_1 \cap R_2) = \frac{3}{5} \cdot \frac{2}{4} = \frac{3}{10} .
$$
:::

:::esempio{titolo="Das Baumdiagramm"}
Folgezeichnungen können durch ein **Baumdiagramm** dargestellt werden. Jeder Zweig wird mit der Wahrscheinlichkeit eines Ergebnisses gekennzeichnet, wenn man bedenkt, was auf den vorhergehenden Zweigen passiert ist. Durch die Multiplikationsregel ist die Wahrscheinlichkeit eines vollständigen Pfades das Produkt der Wahrscheinlichkeiten auf seinen Zweigen. Für eine Urne mit $3$ roten Kugeln und $2$ blauen Kugeln geben zwei Ziehungen ohne Zurücklegen
$$
P(RR) = \frac{3}{5} \cdot \frac{2}{4} = \frac{3}{10} ,
\quad
P(RB) = \frac{3}{5} \cdot \frac{2}{4} = \frac{3}{10} ,
\quad
P(BR) = \frac{2}{5} \cdot \frac{3}{4} = \frac{3}{10} ,
\quad
P(BB) = \frac{2}{5} \cdot \frac{1}{4} = \frac{1}{10} .
$$
Die vier Wege schließen sich gegenseitig aus und ihre Wahrscheinlichkeiten summieren sich auf $1$. Die Wahrscheinlichkeit, eine rote und eine blaue Kugel in jeder Reihenfolge zu zeichnen, ist daher $P(RB) + P(BR) = \dfrac{3}{5}$.

::grafico{assi=0 uguale=1 linee="0,0 3,1.6;0,0 3,-1.6;3,1.6 6,2.4;3,1.6 6,0.8;3,-1.6 6,-0.8;3,-1.6 6,-2.4" punti="0,0,pieno;3,1.6,pieno;3,-1.6,pieno;6,2.4,pieno;6,0.8,pieno;6,-0.8,pieno;6,-2.4,pieno" etichette="3.1,1.95,R;3.1,-1.25,B;6.2,2.4,RR;6.2,0.8,RB;6.2,-0.8,BR;6.2,-2.4,BB;1.2,1.15,⅗;1.2,-1.25,⅖;4.4,2.35,½;4.4,0.85,½;4.4,-0.85,¾;4.4,-2.35,¼" xmin=-0.5 xmax=7.5 ymin=-3 ymax=3 titolo="Zweimaliges Ziehen ohne Zurücklegen aus einer Urne mit $3$ roten und $2$ blauen Kugeln. Die Äste der zweiten Stufe tragen die bedingten Wahrscheinlichkeiten für die $4$ verbleibenden Kugeln"}

:::

## Unabhängige Ereignisse

:::definizione{#eventi-indipendenti titolo="Unabhängige Ereignisse"}
Dass $B$ aufgetreten ist, kann die Wahrscheinlichkeit von $A$ unverändert lassen. Zwei Ereignisse $A$ und $B$ sind **unabhängig** wenn
$$
P(A \cap B) = P(A) \cdot P(B) .
$$
Wenn $P(B) > 0$, entspricht diese Bedingung $P(A \mid B) = P(A)$, da beide Seiten durch $P(B)$ geteilt werden können. Zwei Ereignisse, die nicht unabhängig sind, sind **abhängig**.

Auf einer Rolle eines Würfels, lass $A = \{ 2, 4, 6 \}$ und $B = \{ 1, 2 \}$. Wir haben $A \cap B = \{ 2 \}$ und
$$
P(A \cap B) = \frac{1}{6} ,
\qquad
P(A) \cdot P(B) = \frac{1}{2} \cdot \frac{1}{3} = \frac{1}{6} ,
$$
$A$ und $B$ sind also **unabhängig**. Mit $C = \{ 1, 2, 3 \}$ hat man $A \cap C = \{ 2 \}$ und $P(A) \cdot P(C) = \dfrac{1}{4}$, anders als $\dfrac{1}{6}$, also sind $A$ und $C$ abhängig.
:::

:::osservazione{#prove-indipendenti titolo="Unabhängige Prüfungen"}
Unabhängigkeit kann mit der Definition überprüft werden oder angenommen werden, wenn die Ereignisse Experimente betreffen, die sich nicht gegenseitig beeinflussen, wie z.B. separate Würfe einer Münze, Würfelrollen, Ziehen mit Zurücklegen oder Schüsse von verschiedenen Menschen. In diesen Fällen ist die Wahrscheinlichkeit, dass alle Ereignisse auftreten, das Ergebnis ihrer Wahrscheinlichkeit. Drei Ereignisse $A$, $B$ und $C$ sind unabhängig, wenn jedes Paar aus unabhängigen Ereignissen besteht und darüber hinaus
$$
P(A \cap B \cap C) = P(A) \cdot P(B) \cdot P(C) .
$$
So ist beispielsweise die Wahrscheinlichkeit, dass drei Köpfe in drei Köpfen einer fairen Münze gewonnen werden, $\dfrac{1}{2} \cdot \dfrac{1}{2} \cdot \dfrac{1}{2} = \dfrac{1}{8}$.
:::

::::teorema{#indipendenza-contrari titolo="Unabhängigkeit der gegenteiligen Ereignisse"}
Wenn $A$ und $B$ unabhängig sind, dann sind es $A$ und $\overline{B}$, $\overline{A}$ und $B$, sowie $\overline{A}$ und $\overline{B}$.

Diese Regel ist bei "mindestens einem" Problem nützlich. Drei Bogenschützen treffen unabhängig voneinander ein Ziel mit Wahrscheinlichkeiten $\dfrac{1}{2}$, $\dfrac{2}{3}$ und $\dfrac{3}{4}$. Die drei Misses sind nach der Regel auch unabhängig, mit Wahrscheinlichkeiten $\dfrac{1}{2}$, $\dfrac{1}{3}$ und $\dfrac{1}{4}$. Das Ziel wird nicht getroffen, wenn alle drei verpassen, so
$$
P(\text{mindestens ein Treffer}) = 1 - \frac{1}{2} \cdot \frac{1}{3} \cdot \frac{1}{4} = 1 - \frac{1}{24} = \frac{23}{24} .
$$

:::dimostrazione
Der erste Fall ist erwiesen; die anderen folgen mehrmals. Das Ereignis $A$ ist die Vereinigung der beiden nicht miteinander vereinbaren Ereignisse $A \cap B$ und $A \cap \overline{B}$, also
$$
P\left( A \cap \overline{B} \right) = P(A) - P(A \cap B) .
$$
Da $A$ und $B$ unabhängig sind, $P(A \cap B) = P(A) \cdot P(B)$, so
$$
P\left( A \cap \overline{B} \right) = P(A) - P(A) \cdot P(B) = P(A) \cdot \big( 1 - P(B) \big) = P(A) \cdot P\left( \overline{B} \right) ,
$$
wenn der letzte Schritt die Komplement-Regel verwendet. $A$ und $\overline{B}$ sind also unabhängig.
:::
::::

:::attenzione
Gegenseitige Exklusivität und Unabhängigkeit sind unterschiedliche Konzepte. Wenn $A$ und $B$ sich gegenseitig ausschließen und positive Wahrscheinlichkeiten haben, dann $P(A \cap B) = 0$, während $P(A) \cdot P(B) > 0$, also $A$ und $B$ sind * abhängig*. Auf einer Rolle einer Würfel, die Ereignisse "rollen $1$" und "rollen $2$" schließen sich gegenseitig aus. Da $1$ gerollt wurde, beträgt die Wahrscheinlichkeit, dass $2$ gerollt wurde, $0$, während es ohne diese Informationen $\dfrac{1}{6}$ ist.
:::

:::esempio{titolo="Mindestens eine Sechs in vier Werfen"}
Man wirft viermal eine Mutter und berechnet die Wahrscheinlichkeit, dass man mindestens einen $6$ bekommt. Das Gegenteil ist "keine $6$ in den vier Werfen." Bei jedem Start ist die Wahrscheinlichkeit, dass Sie nicht $6$ ist $\dfrac{5}{6}$, und die Starts sind unabhängig, so
$$
P(\text{keine } 6) = \left( \frac{5}{6} \right)^4 = \frac{625}{1296} ,
\qquad
P(\text{mindestens eine } 6) = 1 - \frac{625}{1296} = \frac{671}{1296} \approx 0{,}518 .
$$
Die Wahrscheinlichkeit ist etwas größer als $\dfrac{1}{2}$.
:::

## Ziehungen und Kombinatorik

:::richiamo{titolo="Kombinationen ohne Wiederholung"}
Die Anzahl der Teilmengen mit $k$ Elementen einer Gruppe mit $n$ Elementen, wobei $0 \leq k \leq n$,
$$
C_{n,k} = \binom{n}{k} = \frac{n!}{k!\,(n - k)!} .
$$
:::

:::teorema{#estrazioni-senza-reimmissione titolo="Ziehen ohne Zurücklegen"}
Eine Urne enthält $N$ Bälle, davon $r$ rote und $N - r$ blaue, und zieht $n$ ohne Rückgabe, d.h. ohne die extrahierten Bälle wieder in die Urne zu stecken. Die Wahrscheinlichkeit, genau zu extrahieren $k$ rote Kugeln ist
$$
P = \frac{\dbinom{r}{k} \dbinom{N - r}{n - k}}{\dbinom{N}{n}} .
$$
$n$ Kugeln nach dem anderen zu extrahieren, ohne sie wieder einzusammeln, ist gleichbedeutend damit, sie alle zusammen herauszuziehen, so dass die möglichen Fälle die $n$ Kugeln sind, also $\dbinom{N}{n}$, und sie sind equibierbar. Die günstigen Fälle werden durch die Wahl der $k$ Kugeln zwischen den $r$ rot und $n - k$ zwischen $N - r$ blau, und für das Grundprinzip der Zählung sind das Produkt der beiden Zwei-Konfidenzintervalle.

Eine Urne enthält $6$ rote und $4$ blaue Kugeln und wird $3$ extrahiert. Die Wahrscheinlichkeit, $2$ rot und $1$ blau zu bekommen ist
$$
P = \frac{\dbinom{6}{2} \dbinom{4}{1}}{\dbinom{10}{3}} = \frac{15 \cdot 4}{120} = \frac{1}{2} .
$$
:::

:::esempio{titolo="Das gleiche Ergebnis mit dem Produkt Theorem"}
In der Urne mit $6$ roten Kugeln und $4$ blauen Kugeln hat die geordnete Folge rot, rot, blau Wahrscheinlichkeit
$$
\frac{6}{10} \cdot \frac{5}{9} \cdot \frac{4}{8} = \frac{120}{720} = \frac{1}{6} .
$$
Die Folgen mit $2$ roten Kugeln und $1$ blauen Kugeln sind $RRB$, $RBR$ und $BRR$, eine für jede mögliche Position des blauen Balles. Jeder hat Wahrscheinlichkeit $\dfrac{1}{6}$, da sich nur die Reihenfolge der Zähler in den drei Produkten ändert. Die drei Folgen schließen sich gegenseitig aus, so dass die erforderliche Wahrscheinlichkeit $3 \cdot \dfrac{1}{6} = \dfrac{1}{2}$ ist, wie sie durch Kombinationen erreicht wird.
:::

:::teorema{#estrazioni-con-reimmissione titolo="Ziehen mit Zurücklegen"}
Wenn nach jeder Ziehung der Ball wieder in die Urne zurückgebracht wird, bleibt die Zusammensetzung der Urne die gleiche und die Ziehung ist unabhängig. Mit $r$ roten Kugeln auf $N$, jede Ziehung gibt eine rote Wahrscheinlichkeit $\dfrac{r}{N}$, und die Wahrscheinlichkeit einer bestimmten Folge ist das Produkt der Wahrscheinlichkeit seiner Ergebnisse.

Aus der Urne mit $6$ roten Kugeln und $4$ blauen Kugeln, machen $3$ Ziehungen mit Zurücklegen. Die Folge $RRB$ hat Wahrscheinlichkeit $\dfrac{6}{10} \cdot \dfrac{6}{10} \cdot \dfrac{4}{10} = \dfrac{18}{125}$, und dasselbe gilt für $RBR$ und $BRR$. Die Wahrscheinlichkeit, genau $2$ rote Kugeln zu erhalten, ist daher
$$
3 \cdot \frac{18}{125} = \frac{54}{125} .
$$
Dieses Ergebnis unterscheidet sich vom Ergebnis ohne Zurücklegen, da sich ohne Zurücklegen die Zusammensetzung der Urne nach jedem Ziehen ändert.
:::

:::esempio{titolo="Würfel und Würfel"}
Aus einem Kartenspiel mit $40$ neapolitanischen Karten ziehen Sie $2$ Karten zusammen. Es gibt $4$ Asse und $36$ andere Karten. Die Wahrscheinlichkeit, keine Asse zu zeichnen, ist $\dbinom{36}{2} \Big/ \dbinom{40}{2}$, also durch die Komplement-Regel
$$
P(\text{mindestens ein Ass}) = 1 - \frac{\dbinom{36}{2}}{\dbinom{40}{2}} = 1 - \frac{630}{780} = \frac{150}{780} = \frac{5}{26} .
$$
Man wirft drei Würfel und schätzt, dass die drei Zahlen alle unterschiedlich sind. Die möglichen Fälle sind die bestellten Terne, das heißt $6^3 = 216$, und die günstigen sind die einfachen Bestimmungen von $6$ Nummern $3$ bis $3$, das heißt $D_{6,3} = 6 \cdot 5 \cdot 4 = 120$. Also gilt
$$
P(\text{verschiedene Zahlen}) = \frac{120}{216} = \frac{5}{9} .
$$
:::

## Totale Wahrscheinlichkeit und Satz von Bayes

:::definizione{#partizione titolo="Zerlegung des Ergebnisraums"}
Ereignisse $B_1, B_2, \ldots, B_n$ bilden eine **Partition** von $\Omega$, wenn sie positive Wahrscheinlichkeiten haben, sich paarweise gegenseitig ausschließen und ihre Vereinigung $\Omega$ ist. Mit anderen Worten, jedes Mal, wenn das Experiment durchgeführt wird, tritt genau eines dieser Ereignisse auf. Auf einer Rolle eines Würfels bilden die Ereignisse $\{ 1, 2 \}$, $\{ 3, 4 \}$ und $\{ 5, 6 \}$ eine Partition. Ein Event $B$ mit $0 < P(B) < 1$ und dessen Ergänzung $\overline{B}$ bilden immer eine Partition.

Die Teilungen beschreiben die Fälle, in die ein Problem geteilt wird, wie z.B. aus welcher Urne eine Kugel gezogen wird, aus welcher Maschine ein Teil erzeugt wird oder zu welcher Gruppe eine Person gehört.
:::

::::teorema{#probabilita-totale titolo="Satz der totalen Wahrscheinlichkeit"}
$B_1, B_2, \ldots, B_n$ sei eine Partition von $\Omega$ und $A$ sei ein Ereignis. Dann gilt
$$
P(A) = P(B_1) \cdot P(A \mid B_1) + P(B_2) \cdot P(A \mid B_2) + \ldots + P(B_n) \cdot P(A \mid B_n) .
$$
Die Formel gibt die Wahrscheinlichkeit von $A$ Fall für Fall. Für jeden Fall $B_i$, multiplizieren Sie seine Wahrscheinlichkeit mit der Wahrscheinlichkeit von $A$ gegeben, dass Fall, und fügen Sie dann die Ergebnisse. In einem Baumdiagramm bedeutet dies, dass die Wahrscheinlichkeiten der Pfade, die in $A$ enden, addiert werden.

Eine Firma hat zwei Maschinen. Die Maschine $M_1$ produziert $60\%$ der Teile, und von ihnen $5\%$ ist defekt; die Maschine $M_2$ produziert die restlichen $40\%$, und die Maschine $10\%$ ist defekt. Sie wählen zufällig ein Stück und zeigen mit $D$ das Ereignis "das Stück ist defekt" an. Ereignisse $M_1$ und $M_2$ bilden eine Partition, also
$$
P(D) = 0{,}6 \cdot 0{,}05 + 0{,}4 \cdot 0{,}1 = 0{,}03 + 0{,}04 = 0{,}07 .
$$

::grafico{assi=0 uguale=1 linee="0,0 3,1.6;0,0 3,-1.6;3,1.6 6,2.4;3,1.6 6,0.8;3,-1.6 6,-0.8;3,-1.6 6,-2.4" punti="0,0,pieno;3,1.6,pieno;3,-1.6,pieno;6,2.4,pieno;6,0.8,pieno;6,-0.8,pieno;6,-2.4,pieno" etichette="3.1,1.95,M₁;3.1,-1.25,M₂;6.2,2.4,D;6.2,0.8,D̅;6.2,-0.8,D;6.2,-2.4,D̅;0.9,1.2,0,6;0.9,-1.3,0,4;4.1,2.4,0,05;4.1,0.8,0,95;4.1,-0.8,0,1;4.1,-2.4,0,9" xmin=-0.5 xmax=7.5 ymin=-3 ymax=3 titolo="Baumdiagramm zur Aufgabe mit zwei Maschinen. Die in $D$ endenden Pfade haben die Wahrscheinlichkeiten $0{,}6 \cdot 0{,}05 = 0{,}03$ und $0{,}4 \cdot 0{,}1 = 0{,}04$ mit der Summe $P(D) = 0{,}07$"}

:::dimostrazione
Split $A$ je nach den Fällen in der Partition. Da die Ereignisse $B_i$ sich gegenseitig ausschließen und ihre Vereinigung $\Omega$ beträgt, haben wir
$$
A = (A \cap B_1) \cup (A \cap B_2) \cup \ldots \cup (A \cap B_n) ,
$$
und die Ereignisse $A \cap B_i$ sind paarweise gegenseitig ausschließen. Durch die Additionsregel für sich gegenseitig ausschließende Ereignisse,
$$
P(A) = P(A \cap B_1) + P(A \cap B_2) + \ldots + P(A \cap B_n) .
$$
Jede $B_i$ hat eine positive Wahrscheinlichkeit, also durch die Multiplikationsregel $P(A \cap B_i) = P(B_i) \cdot P(A \mid B_i)$. Die Stelle, die man erhält, erhält die These.
:::
::::

::::teorema{#teorema-bayes titolo="Satz von Bayes"}
$B_1, B_2, \ldots, B_n$ sei eine Partition von $\Omega$ und $A$ sei ein Ereignis mit $P(A) > 0$. Dann für jeden $i$,
$$
P(B_i \mid A) = \frac{P(B_i) \cdot P(A \mid B_i)}{P(B_1) \cdot P(A \mid B_1) + \ldots + P(B_n) \cdot P(A \mid B_n)} .
$$
Theorem beantwortet die umgekehrte Frage im Vergleich zur Gesamtwahrscheinlichkeit. Es ist bekannt, dass es $A$ gab und die Wahrscheinlichkeit jedes möglichen Falles berechnet wurde. Wahrscheinlichkeit $P(B_i)$ wird als Wahrscheinlichkeit **a priori**bezeichnet, da sie vor dem Experiment bekannt sind; Wahrscheinlichkeit $P(B_i \mid A)$ als Wahrscheinlichkeit**a posteriori**.

In der Zwei-Maschinen-Problem, ein Teil gefunden wird, um defekt. Die Wahrscheinlichkeit, dass es von Maschine $M_1$ produziert wurde, ist
$$
P(M_1 \mid D) = \frac{0{,}6 \cdot 0{,}05}{0{,}07} = \frac{0{,}03}{0{,}07} = \frac{3}{7} .
$$
Vor der Kontrolle ist die Wahrscheinlichkeit von $M_1$ $0{,}6$, während, wissend, dass das Stück schlecht ist $\dfrac{3}{7} \approx 0{,}43$. Der Wert ist geringer, da der Anteil der fehlerhaften Teile der Maschine $M_1$ niedriger ist als der von $M_2$.

:::dimostrazione
Durch die Definition der bedingten Wahrscheinlichkeit, $P(B_i \mid A) = \dfrac{P(B_i \cap A)}{P(A)}$. Durch die Multiplikationsregel ist der Zähler $P(B_i) \cdot P(A \mid B_i)$. Nach dem Gesetz der Gesamtwahrscheinlichkeit ist der Nenner die Summe $P(B_1) \cdot P(A \mid B_1) + \ldots + P(B_n) \cdot P(A \mid B_n)$. Die Substitution der beiden Ausdrücke ergibt das angegebene Ergebnis.
:::
::::

:::esempio{titolo="Drei Urne"}
Wirf einen Stirb. Wenn er rauskommt $1$ holt sich einen Ball aus der Urne $U_1$, der $2$ rot und $2$ blau; wenn sie rauskommt $2$ oder $3$ wird aus der Urne $U_2$, mit $1$ rot und $3$ blau; wenn sie rauskommt $4$, $5$ oder $6$ wird aus der Urne $U_3$, mit $3$ rot und $1$ Blau. Die Wahlurnen sind von vornherein $\dfrac{1}{6}$, $\dfrac{2}{6}$ und $\dfrac{3}{6}$. Nach dem Gesetz der totalen Wahrscheinlichkeit,
$$
P(R) = \frac{1}{6} \cdot \frac{2}{4} + \frac{2}{6} \cdot \frac{1}{4} + \frac{3}{6} \cdot \frac{3}{4} = \frac{2 + 2 + 9}{24} = \frac{13}{24} .
$$
Da der Ball rot gezeichnet ist, gibt Bayes' Satz die folgende Wahrscheinlichkeit, dass es von Urn $U_3$ kam:
$$
P(U_3 \mid R) = \frac{\frac{9}{24}}{\frac{13}{24}} = \frac{9}{13} .
$$
:::

## Wiederholte Versuche und Bernoulli-Kette

::::teorema{#schema-bernoulli titolo="Schema der wiederholten Prüfungen"}
Ein Experiment mit zwei Ergebnissen, die **Erfolg** und **Fehlschlag**, wiederholt $n$ Die Ergebnisse der Studie zeigen, dass die Ergebnisse der Studie in den einzelnen Ländern nicht ausreichend sind $p$. Die Wahrscheinlichkeit, genau $k$ Erfolge zu erreichen, mit $0 \leq k \leq n$, ist
$$
P(k \text{ Erfolge bei } n) = \binom{n}{k} \, p^k \, (1 - p)^{n - k} .
$$
Dieses Modell wird als das **Bernoulli Modell** bezeichnet. Man wirft eine $4$ Mal Würfel und gilt als erfolgreich, um $6$, dann $p = \dfrac{1}{6}$. Die Wahrscheinlichkeit, dass genau zwei Rollen $6$ zeigen, ist
$$
\binom{4}{2} \left( \frac{1}{6} \right)^2 \left( \frac{5}{6} \right)^2 = 6 \cdot \frac{1}{36} \cdot \frac{25}{36} = \frac{150}{1296} = \frac{25}{216} .
$$

:::dimostrazione
Zählen Sie die Ergebnisfolgen mit $k$ Erfolgen und finden Sie die Wahrscheinlichkeit eines jeden. Eine Folge, die mit $k$ Erfolgen und $n - k$ Fehlschlägen, zum Beispiel mit Erfolgen in den ersten $k$ Tests, festgelegt ist, ist $p^k (1 - p)^{n - k}$ wahrscheinlich, weil die Beweise unabhängig sind und die Wahrscheinlichkeit des Scheiterns $1 - p$ für das Theorem des gegenteiligen Ereignisses ist. Jede andere Folge mit $k$ Erfolgen hat die gleiche Wahrscheinlichkeit, da sie dieselben Faktoren in einer anderen Reihenfolge enthält.

Eine Folge mit $k$ Erfolgen wird durch die Positionen der Erfolge bestimmt, d.h. durch eine Teilmenge von $k$ Tests zwischen $n$. Es gibt also $\dbinom{n}{k}$ solche Folgen, und sie schließen sich paarweise gegenseitig aus. Durch die Additionsregel für sich gegenseitig ausschließende Ereignisse ist die erforderliche Wahrscheinlichkeit $\dbinom{n}{k} \, p^k (1 - p)^{n - k}$.
:::
::::

:::esempio{titolo="Zwei Köpfe in drei Werfen"}
Wirf dreimal eine faire Münze. Die Folgen mit genau zwei Köpfen sind $TTC$, $TCT$ und $CTT$, was $\dbinom{3}{2} = 3$ ergibt, und jeder hat Wahrscheinlichkeit $\left( \dfrac{1}{2} \right)^3 = \dfrac{1}{8}$. Die Wahrscheinlichkeit von zwei Köpfen ist daher $\dfrac{3}{8}$. Die Wahrscheinlichkeit von *mindestens* zwei Köpfen schließt auch den Fall von drei Köpfen ein und entspricht $\dfrac{3}{8} + \dfrac{1}{8} = \dfrac{1}{2}$.

::grafico{assi=0 uguale=1 linee="0,0 2,2;0,0 2,-2;2,2 4,3;2,2 4,1;2,-2 4,-1;2,-2 4,-3;4,3 6,3.5;4,3 6,2.5;4,1 6,1.5;4,1 6,0.5;4,-1 6,-0.5;4,-1 6,-1.5;4,-3 6,-2.5;4,-3 6,-3.5" punti="0,0,pieno" etichette="6.2,3.5,TTT;6.2,2.5,TTC;6.2,1.5,TCT;6.2,0.5,TCC;6.2,-0.5,CTT;6.2,-1.5,CTC;6.2,-2.5,CCT;6.2,-3.5,CCC;1.7,2.4,T;1.7,-2.5,C" xmin=-0.5 xmax=8 ymin=-4 ymax=4 titolo="Die $8$ Folgen bei drei Münzwürfen. Jeder Ast hat die Wahrscheinlichkeit $\dfrac{1}{2}$. Zweimal Kopf kommt in den Folgen $TTC$, $TCT$ und $CTT$ vor"}

:::

:::osservazione{#bernoulli-almeno-uno titolo="Wahrscheinlichkeit eines mindestens erfolgreichen Abschlusses"}
Im Bernoulli-Modell ist die Wahrscheinlichkeit, dass keine Erfolge erzielt werden, $\dbinom{n}{0} p^0 (1 - p)^n = (1 - p)^n$. Mit der Komplement-Regel ist die Wahrscheinlichkeit von mindestens einem Erfolg
$$
P(\text{mindestens ein Erfolg}) = 1 - (1 - p)^n .
$$
Ein Schütze trifft das Ziel wahrscheinlich $\dfrac{1}{3}$ in jedem Schuss und zieht $3$ Mal. Die Wahrscheinlichkeit von mindestens einem Treffer ist $1 - \left( \dfrac{2}{3} \right)^3 = 1 - \dfrac{8}{27} = \dfrac{19}{27}$. Die Untersuchung der Erfolgszahlen als aleatorische Variable mit der binomialen Verteilung, dem Mittelwert und der Varianz findet sich im Thema des 5. Jahres über Wahrscheinlichkeit und Verteilung.
:::
