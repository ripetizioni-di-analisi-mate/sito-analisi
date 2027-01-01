---
titolo: "Wahrscheinlichkeiten und Verteilungen"
sommario: "Abzählen mit kombinatorischen Methoden und Berechnung von Wahrscheinlichkeiten mit Additionssatz, Multiplikationssatz, bedingter Wahrscheinlichkeit und dem Satz von Bayes. Wir behandeln diskrete und stetige Zufallsvariablen, Erwartungswert und Varianz sowie Binomial-, Poisson-, Gleich-, Exponential- und Normalverteilung."
---

## Wiederholung der Kombinatorik

:::definizione{#disposizioni-permutazioni titolo="Bestimmungen und Permutationen"}
Gegeben seien $n$ verschiedene Objekte und eine natürliche Zahl $k \leq n$. Eine **Variation ohne Wiederholung** der Länge $k$ ist eine geordnete Folge von $k$ verschiedenen Objekten, die aus den $n$ Objekten ausgewählt werden. Zwei Variationen unterscheiden sich, wenn sie unterschiedliche Objekte enthalten oder dieselben Objekte in einer anderen Reihenfolge. Für das erste Objekt hat man $n$ Möglichkeiten. Das zweite wählt man aus den $n - 1$ verbleibenden Objekten aus. So fährt man bis zum $k$-ten Objekt fort. Die Anzahl der Variationen ohne Wiederholung ist daher
$$
D_{n,k} = n\,(n - 1)\,(n - 2) \cdots (n - k + 1) .
$$
Wenn Objekte wiederholt werden können, gibt es $n$ Wahlmöglichkeiten für jede Position, wobei **geordnete Auswahlen mit der Substitution**, von denen es $D'_{n,k} = n^k$ gibt, gegeben werden. Die **Permutationen** von $n$ Objekten sind die geordneten Auswahlen ohne Substitution der Größe $n$, d.h. alle Möglichkeiten, alle Objekte in einer Geraden zu arrangieren. Ihre Zahl ist $P_n = n!$, wo $n! = n\,(n - 1) \cdots 2 \cdot 1$ als "$n$ faktorial" gelesen wird. Wir definieren auch $0! = 1$.

Zum Beispiel, in einem Rennen mit $8$ Athleten sind die möglichen Poden $D_{8,3} = 8 \cdot 7 \cdot 6 = 336$, die Codes von $3$ Ziffern, die sich wiederholen können, sind $D'_{10,3} = 10^3 = 1000$, und die Möglichkeiten, $5$ Menschen in Reihe zu setzen $P_5 = 5! = 120$.
:::

:::definizione{#combinazioni titolo="Kombinationen und Binom-Koeffizient"}
Bei $n$ verschiedenen Objekten ist eine **Kombination ohne Wiederholung** der Größe $k$ eine Gruppe von $k$ Objekten, die aus den $n$ Objekten ausgewählt wurden, ohne Wiederholungen und unabhängig von der Reihenfolge. Die $k$ Objekte in einer Kombination können auf $k!$ Weisen angeordnet werden, so dass jede Kombination $k!$ geordneten Auswahlen entspricht. Daher ist die Anzahl der Kombinationen
$$
C_{n,k} = \frac{D_{n,k}}{k!} = \binom{n}{k} = \frac{n!}{k!\,(n - k)!} .
$$
Die Zahl $\dbinom{n}{k}$ heißt **Binomial-Koeffizient** und lautet "$n$ von $k$." Sie sind $\dbinom{n}{0} = \dbinom{n}{n} = 1$ und $\dbinom{n}{k} = \dbinom{n}{n - k}$ wert. So sind z.B. die Möglichkeiten, $3$ Schüler von $10$ für eine Anfrage zu wählen,
$$
\binom{10}{3} = \frac{10 \cdot 9 \cdot 8}{3!} = \frac{720}{6} = 120 .
$$
Binomiale Koeffizienten sind auch die Koeffizienten in der Ausdehnung einer Macht eines Binomialen und erscheinen in der Binomialverteilung.
:::

:::esempio{titolo="Drei Möglichkeiten, Briefpaare zu zählen"}
Formpaare aus den Buchstaben $A$, $B$, $C$ und $D$.

- Wenn die Ordnung zählt und die Buchstaben unterschiedlich sein müssen, sind $AB$ und $BA$ verschiedene Paare, und die Anzahl der Paare ist $D_{4,2} = 4 \cdot 3 = 12$.
- Wenn die Ordnung zählt und die Buchstaben wiederholen können, schließen $AA$, $BB$, $CC$ und $DD$ sowie, geben $D'_{4,2} = 4^2 = 16$ Paare ein.
- Wenn die Ordnung nicht wichtig ist, sind $AB$ und $BA$ die gleiche Gruppe, und die Anzahl der Gruppen ist $\dbinom{4}{2} = \dfrac{12}{2} = 6$.
:::

## Ereignisse und klassische Wahrscheinlichkeit

:::definizione{#eventi titolo="Ergebnisraum und Ereignisse"}
Ein **aleatorium-Experiment** ist ein Experiment, dessen Ergebnis nicht vorhergesagt werden kann, wie zum Beispiel die Würfelstartung oder die Papierentnahme. Alle möglichen Ergebnisse werden als **Samplerraum** bezeichnet und mit $\Omega$ angegeben. Ein **Ereignis** ist eine Teilmenge von $\Omega$, und es wird gesagt, dass das Ereignis auftritt, wenn das Ergebnis des Experiments ihm gehört. Raum $\Omega$ ist das sichere Ereignis, leere Einheit ist das unmögliche Ereignis.

Die Operationen an Ereignissen sind die gleichen wie die Operationen an Sets.

- Die **Union** $A \cup B$ tritt auf, wenn mindestens eines der beiden Ereignisse auftritt.
- Der **Intersektion** $A \cap B$ tritt bei beiden Ereignissen auf.
- Das **Ergänzungsereignis** $\overline{E}$ ist das Gegenereignis zu $E$ in $\Omega$ und tritt auf, wenn $E$ nicht auftritt.

Zwei Ereignisse sind **gegenseitig exklusiv** wenn $A \cap B = \emptyset$, was bedeutet, dass sie nicht zusammen auftreten können. Für eine Rolle eines Würfels, $\Omega = \{1, 2, 3, 4, 5, 6\}$. Die Ereignisse "die Zahl gerollt ist gleich" und "die Zahl gerollt ist größer als $3$" sind $A = \{2, 4, 6\}$ und $B = \{4, 5, 6\}$, also $A \cup B = \{2, 4, 5, 6\}$, $A \cap B = \{4, 6\}$ und $\overline{A} = \{1, 3, 5\}$.
:::

:::definizione{#probabilita-classica titolo="Klassische Wahrscheinlichkeit"}
$\Omega$ sei ein endlicher Satz von **gleich wahrscheinlichen** Ergebnissen, was bedeutet, dass sie alle die gleiche Chance haben, zu erscheinen. Die **Wahrscheinlichkeit** eines Ereignisses $E$ ist das Verhältnis der Anzahl der günstigen Ergebnisse, d.h. der Elemente von $E$, zur Anzahl der möglichen Ergebnisse, d.h. der Elemente von $\Omega$:
$$
P(E) = \frac{\text{Anzahl günstiger Fälle}}{\text{Anzahl der möglichen Fälle}} .
$$
Die Fälle, die für sie von Nutzen sind, sind so weit wie möglich, d. h. $0 \leq P(E) \leq 1$; außerdem $P(\Omega) = 1$ und $P(\emptyset) = 0$. Beim Würfelstart ist die Wahrscheinlichkeit, dass eine gleiche Zahl herauskommt, $\dfrac{3}{6} = \dfrac{1}{2}$. Bei der Einführung von zwei Würfeln sind die möglichen Fälle die bestellten Paare der Ergebnisse, das heißt $D'_{6,2} = 36$; die Summe ist $7$ in den $6$ Fällen $(1, 6)$, $(2, 5)$, $(3, 4)$, $(4, 3)$, $(5, 2)$, $(6, 1)$, also seine Wahrscheinlichkeit $\dfrac{6}{36} = \dfrac{1}{6}$.
:::

:::osservazione{#altre-definizioni titolo="Statistische und subjektive Wahrscheinlichkeit"}
Sind die Fälle nicht vergleichbar, so werden andere Definitionen verwendet. In der Definition **statistisch** ist die Wahrscheinlichkeit eines Ereignisses die relative Häufigkeit $\dfrac{m}{n}$, mit der das Ereignis in einer großen Zahl von $n$ Wiederholungsprüfungen unter denselben Bedingungen aufgetreten ist; z. B. wenn $1000$ kontrollierte $23$ Stück defekt sind, wird die Wahrscheinlichkeit, dass ein Stück defekt ist, $0{,}023$ geschätzt. In der Definition **unterjektiv** ist die Wahrscheinlichkeit die Summe, die eine konsequente Person bereit ist, für $1$ zu zahlen, wenn das Ereignis auftritt. Die folgenden Theoretiker gelten für alle diese Definitionen.
:::

:::teorema{#evento-contrario titolo="Wahrscheinlichkeit des Gegenereignisses"}
Für jede Veranstaltung $E$,
$$
P\big( \overline{E} \big) = 1 - P(E) .
$$
In klassischer Wahrscheinlichkeit sind die Ergebnisse günstig zu $\overline{E}$ alle möglichen Ergebnisse, außer denen günstig zu $E$, die die Formel gibt. Die Regel ist nützlich für "mindestens ein" Ereignisse, deren Ergänzungen einfacher sind. Zum Beispiel, wenn man drei Münzen wirft, ist das Gegenereignis zu "mindestens ein Kopf" "drei Schwänze", die Wahrscheinlichkeit $\dfrac{1}{8}$ hat, weil es $2^3 = 8$ mögliche Ergebnisse gibt. Daher ist die Wahrscheinlichkeit von mindestens einem Kopf $1 - \dfrac{1}{8} = \dfrac{7}{8}$.
:::

:::esempio{titolo="Wahrscheinlichkeit berechnet mit Kombinationen"}
Eine Urne enthält $6$ rote Kugeln und $4$ weiße Kugeln, und $3$ Kugeln werden auf einmal gezogen. Ordnung spielt keine Rolle, so gibt es $\dbinom{10}{3} = 120$ mögliche Ergebnisse. Es gibt $\dbinom{6}{3} = 20$ Möglichkeiten für alle drei Bälle rot zu sein, so
$$
P(\text{drei rote Kugeln}) = \frac{20}{120} = \frac{1}{6} .
$$
Um genau zwei rote Kugeln zu erhalten, wählen Sie $2$ rote Kugeln aus $6$ und $1$ weiße Kugel aus $4$, in $\dbinom{6}{2} \cdot \dbinom{4}{1} = 15 \cdot 4 = 60$ Weisen, so dass die Wahrscheinlichkeit $\dfrac{60}{120} = \dfrac{1}{2}$ ist.
:::

## Additions- und Multiplikationssatz

:::teorema{#teorema-somma titolo="Additionssatz"}
Für alle zwei Veranstaltungen $A$ und $B$,
$$
P(A \cup B) = P(A) + P(B) - P(A \cap B) .
$$
Wenn $A$ und $B$ sich gegenseitig ausschließen, dann $P(A \cap B) = 0$ und die Formel wird $P(A \cup B) = P(A) + P(B)$. In klassischer Wahrscheinlichkeit folgt die Formel durch Zählen von günstigen Ergebnissen. Die Ergebnisse in $A$ zu denen in $B$ hinzuzufügen zählt die Ergebnisse in $A \cap B$ zweimal, so dass wir sie einmal subtrahieren.

Für die Ereignisse $A = \{2, 4, 6\}$ und $B = \{4, 5, 6\}$ beim Würfeln gilt
$$
P(A \cup B) = \frac{3}{6} + \frac{3}{6} - \frac{2}{6} = \frac{4}{6} = \frac{2}{3} ,
$$
im Einvernehmen mit einer direkten Zählung von $A \cup B = \{2, 4, 5, 6\}$.

::venn{zone="a,ab,b" nomi="A,B" ambiente="Ω" elementi="a:2;ab:4,6;b:5;u:1,3" titolo="Beim Würfeln gilt $A \cup B = \{2, 4, 5, 6\}$. Die Ergebnisse $4$ und $6$ gehören sowohl zu $A$ als auch zu $B$ und werden in der Summe $P(A) + P(B)$ doppelt gezählt"}

:::

:::definizione{#probabilita-condizionata titolo="Bedingte Wahrscheinlichkeit"}
Es seien $A$ und $B$ zwei Ereignisse, mit $P(B) > 0$. Die **Wahrscheinlichkeit eines $A$ Klimaanlage $B$** die Wahrscheinlichkeit, dass dies eintritt $A$ wissen, dass es aufgetreten ist $B$, und es ist
$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)} .
$$
Zu wissen, dass $B$ aufgetreten ist, beschränkt die möglichen Ergebnisse auf diejenigen in $B$ und unter diesen, die günstigen Ergebnisse sind die in $A \cap B$. Für die ebenso wahrscheinlichen Ergebnisse ist $P(A \mid B)$ daher die Anzahl der Elemente in $A \cap B$ geteilt durch die Zahl in $B$. Beim Walzen einer Walze, da die gerollte Zahl größer als $3$ ist, ist die Wahrscheinlichkeit einer geraden Zahl
$$
P(A \mid B) = \frac{P(\{4, 6\})}{P(\{4, 5, 6\})} = \frac{\dfrac{2}{6}}{\dfrac{3}{6}} = \frac{2}{3} ,
$$
Während ohne diese Information die Wahrscheinlichkeit einer geraden Zahl $\dfrac{1}{2}$ ist.

::venn{zone="ab" nomi="A,B" ambiente="Ω" elementi="a:2;ab:4,6;b:5;u:1,3" titolo="Ist $B = \{4, 5, 6\}$ eingetreten, so sind die möglichen Ergebnisse $3$ und die für $A$ günstigen Ergebnisse die aus $A \cap B = \{4, 6\}$. Daher gilt $P(A \mid B) = \dfrac{2}{3}$"}

:::

:::teorema{#teorema-prodotto titolo="Multiplikationssatz"}
Für zwei Veranstaltungen $A$ und $B$ mit positiven Wahrscheinlichkeiten haben wir
$$
P(A \cap B) = P(A) \cdot P(B \mid A) = P(B) \cdot P(A \mid B) .
$$
Die Formel wird durch Multiplikation der Definition der bedingten Wahrscheinlichkeit mit dem Nenner erreicht. Es dient zur späteren Ziehung, wo man die Wahrscheinlichkeit jeder Ziehung kennt, die man weiß, wie die vorangegangenen Ziehungen verlaufen sind. Zum Beispiel werden aus einem Kartenspiel von $40$ Karten zwei Karten gezogen, ohne die erste in das Kartenspiel zu stecken. Die Wahrscheinlichkeit, dass die erste ein Ass ist, ist $\dfrac{4}{40}$; wenn die erste ein Ass bleibt $3$ Ass auf $39$ Karten, dann
$$
P(\text{zwei Asse}) = \frac{4}{40} \cdot \frac{3}{39} = \frac{12}{1560} = \frac{1}{130} .
$$
:::

:::definizione{#eventi-indipendenti titolo="Unabhängige Ereignisse"}
Zwei Ereignisse $A$ und $B$ mit positiven Wahrscheinlichkeiten sind **unabhängig** wenn $P(A \mid B) = P(A)$, was bedeutet, dass das Wissen, dass $B$ aufgetreten ist, die Wahrscheinlichkeit von $A$ nicht ändert. Durch die Multiplikationsregel ist diese Bedingung gleichbedeutend mit
$$
P(A \cap B) = P(A) \cdot P(B) .
$$
Für mehrere unabhängige Ereignisse ist die Wahrscheinlichkeit, dass sie alle auftreten, das Ergebnis ihrer Wahrscheinlichkeit. Wiederholte Tests mit Reintegration und spätere Würfel- oder Münzeinwürfe geben unabhängige Ereignisse an. Bei der Einführung von zwei Würfeln ist die Wahrscheinlichkeit, dass das erste Monster $6$ und das zweite eine gerade Zahl $\dfrac{1}{6} \cdot \dfrac{1}{2} = \dfrac{1}{12}$; bestätigt es die direkte Zählung, weil die günstigen Paare sind $(6, 2)$, $(6, 4)$, $(6, 6)$, dh $3$ von $36$.
:::

:::attenzione
Zwei sich gegenseitig ausschließende Ereignisse mit positiven Wahrscheinlichkeiten sind *niemals* unabhängig. Beim Rollen eines Würfels schließen sich die Ereignisse $A = \{1, 2\}$ und $B = \{3, 4\}$ gegenseitig aus, also $P(A \cap B) = 0$. $P(A) \cdot P(B) = \dfrac{1}{3} \cdot \dfrac{1}{3} = \dfrac{1}{9}$, also $A$ und $B$ sind nicht unabhängig. Tatsächlich, wissend, dass $B$ aufgetreten ist, macht die Wahrscheinlichkeit von $A$ gleich $0$.
:::

## Satz von Bayes

:::teorema{#disintegrazione titolo="Satz der totalen Wahrscheinlichkeit"}
Es seien $B_1, B_2, \dots, B_n$ Ereignisse, die mit zwei bis zwei, mit positiven Wahrscheinlichkeiten, deren Verbindung ist $\Omega$; Es heißt, sie bilden eine **Partition** von $\Omega$. Dann gilt für jedes Ereignis $A$
$$
P(A) = P(B_1) \cdot P(A \mid B_1) + P(B_2) \cdot P(A \mid B_2) + \dots + P(B_n) \cdot P(A \mid B_n) .
$$
Das Ereignis $A$ ist die Vereinigung der sich gegenseitig ausschließenden Ereignisse $A \cap B_1, \dots, A \cap B_n$, also ist seine Wahrscheinlichkeit die Summe ihrer Wahrscheinlichkeiten und durch die Multiplikationsregel $P(A \cap B_i) = P(B_i) \cdot P(A \mid B_i)$. Die Formel wird auch das Gesetz der totalen Wahrscheinlichkeit genannt.

Zum Beispiel enthält Urn $U_1$ $2$ weiße Kugeln und $3$ schwarze Kugeln, und Urn $U_2$ $4$ weiße Kugeln und $1$ schwarze Kugel. Wählen Sie eine Urne, indem Sie eine Münze werfen und einen Ball zeichnen. Die Ereignisse $U_1$ und $U_2$ bilden eine Partition, so
$$
P(\text{weiß}) = \frac{1}{2} \cdot \frac{2}{5} + \frac{1}{2} \cdot \frac{4}{5} = \frac{1}{5} + \frac{2}{5} = \frac{3}{5} .
$$
:::

:::teorema{#teorema-bayes titolo="Satz von Bayes"}
$B_1, \dots, B_n$ sei eine Partition von $\Omega$ und $A$ sei ein Ereignis mit $P(A) > 0$. Dann für jeden $k$
$$
P(B_k \mid A) = \frac{P(B_k) \cdot P(A \mid B_k)}{P(B_1) \cdot P(A \mid B_1) + \dots + P(B_n) \cdot P(A \mid B_n)} .
$$
Durch die Definition der bedingten Wahrscheinlichkeit, $P(B_k \mid A) = \dfrac{P(B_k \cap A)}{P(A)}$. Der Zähler wird mit der Multiplikationsregel und dem Nenner mit dem Gesetz der Gesamtwahrscheinlichkeit geschrieben. Der Satz lässt uns von der beobachteten Wirkung, Ereignis $A$, auf die Wahrscheinlichkeit jeder Ursache $B_k$ zurückarbeiten. Im zwei-um-den-Beispiel, wenn die Kugel gezogen ist weiß, die Wahrscheinlichkeit, dass es aus $U_2$ kam, ist
$$
P(U_2 \mid \text{weiß}) = \frac{\dfrac{1}{2} \cdot \dfrac{4}{5}}{\dfrac{3}{5}} = \frac{\dfrac{2}{5}}{\dfrac{3}{5}} = \frac{2}{3} .
$$
:::

:::esempio{titolo="Ein diagnostischer Test"}
Eine Krankheit betrifft $1\%$ der Grundgesamtheit. Ein Test ist positiv bei $90\%$ Patienten und $5\%$ Gesunden. Die Ereignisse $M$, "die Person ist krank" und $S$, "die Person ist gesund" bilden eine Partition, mit $P(M) = 0{,}01$ und $P(S) = 0{,}99$. Nach dem Gesetz der Gesamtwahrscheinlichkeit ist die Wahrscheinlichkeit eines positiven Tests
$$
P(+) = 0{,}01 \cdot 0{,}9 + 0{,}99 \cdot 0{,}05 = 0{,}009 + 0{,}0495 = 0{,}0585 .
$$
Durch Bayes' Theorem, die Wahrscheinlichkeit, dass eine Person, die positiv getestet hat die Krankheit ist
$$
P(M \mid +) = \frac{0{,}009}{0{,}0585} \approx 0{,}154 .
$$
Der Wert liegt bei etwa $15\%$, weil Menschen ohne die Krankheit die Zahl derer mit ihr streng übertreffen, so dass es mehr falsche Positive als echte Positive gibt.
:::

## Diskrete Zufallsvariablen

:::definizione{#variabile-aleatoria-discreta titolo="Diskrete Zufallsvariable"}
Eine **variable Aliatorie** $X$ verbindet eine Zahl mit jedem Ergebnis eines Aliatorexperiments. Es ist **diskret**, wenn es eine endliche Anzahl von Werten $x_1, x_2, \dots, x_n$ oder eine Folge von Werten nimmt. Die **Wahrscheinlichkeitsverteilung** von $X$ listet die Werte und ihre Wahrscheinlichkeiten $p_i = P(X = x_i)$ auf. Die Ereignisse $X = x_i$ schließen sich gegenseitig aus und ihre Vereinigung ist $\Omega$, also
$$
p_1 + p_2 + \dots + p_n = 1 .
$$
Zum Beispiel, Sie werfen drei Münzen und $X$ ist die Anzahl der Köpfe. Die möglichen Fälle sind $8$; eine Folge gibt $0$ Köpfe, drei Folgen geben $1$ Kopf, dh $TCC$, $CTC$, $CCT$, drei geben $2$ Köpfe und einer gibt $3$ Köpfe. Die Verteilung ist

| $x_i$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- |
| $p_i$ | $\dfrac{1}{8}$ | $\dfrac{3}{8}$ | $\dfrac{3}{8}$ | $\dfrac{1}{8}$ |

und die Summe der Wahrscheinlichkeiten ist $1$. Der Graph der Verteilung, ein Histogramm genannt, hat über jedem Wert $x_i$ ein Rechteck der Höhe $p_i$.

::grafico{poligoni="-0.35,0 -0.35,0.1250 0.35,0.1250 0.35,0;0.65,0 0.65,0.3750 1.35,0.3750 1.35,0;1.65,0 1.65,0.3750 2.35,0.3750 2.35,0;2.65,0 2.65,0.1250 3.35,0.1250 3.35,0" linee="-0.06,0.125 0.06,0.125;-0.06,0.375 0.06,0.375" etichette="-0.75,0.125,0,125;-0.75,0.375,0,375" xmin=-1 xmax=4 ymin=-0.05 ymax=0.45 nomi="x,p" legenda=0 titolo="Verteilung der Anzahl von Kopf bei drei Münzwürfen. Die Werte $0$ und $3$ haben jeweils die Wahrscheinlichkeit $\dfrac{1}{8}$ und die Werte $1$ und $2$ jeweils die Wahrscheinlichkeit $\dfrac{3}{8}$"}

:::

:::definizione{#valore-medio titolo="Mittelwert"}
Der **Mittelwert** oder Erwartungswert einer diskreten zufälligen Variable $X$ ist die Summe ihrer Werte, die jeweils mit ihrer Wahrscheinlichkeit multipliziert werden:
$$
M(X) = x_1 p_1 + x_2 p_2 + \dots + x_n p_n .
$$
Es wird auch durch $\mu$ bezeichnet. Wird das Experiment mehrfach wiederholt, liegt der Durchschnitt der beobachteten Werte von $X$ nahe bei $M(X)$. Für die Anzahl der Köpfe in drei Würfen erhalten wir
$$
M(X) = 0 \cdot \frac{1}{8} + 1 \cdot \frac{3}{8} + 2 \cdot \frac{3}{8} + 3 \cdot \frac{1}{8} = \frac{12}{8} = \frac{3}{2} .
$$
Der Mittelwert muss nicht einer der möglichen Werte der Variable sein, wie dieses Beispiel zeigt.
:::

:::osservazione{#gioco-equo titolo="Faires Spiel"}
In einem Spiel ist der Nettogewinn $G$ eine zufällige Variable, und das Spiel wird **fair** genannt, wenn $M(G) = 0$. Zum Beispiel zahlt ein Spieler $1$ Euro, um einen Würfel zu rollen und erhält $4$ Euro für das Rollen eines $6$. Der Nettogewinn ist $3$ mit Wahrscheinlichkeit $\dfrac{1}{6}$ und $-1$ mit Wahrscheinlichkeit $\dfrac{5}{6}$, also
$$
M(G) = 3 \cdot \frac{1}{6} - 1 \cdot \frac{5}{6} = -\frac{2}{6} = -\frac{1}{3} ,
$$
und das Spiel ist ungünstig für den Spieler. Wenn ein $6$ zahlt $6$ Euro, der Nettogewinn ist $5$ mit Wahrscheinlichkeit $\dfrac{1}{6}$ und $M(G) = \dfrac{5}{6} - \dfrac{5}{6} = 0$, so ist das Spiel fair.
:::

:::definizione{#varianza titolo="Varianz und Standardabweichung"}
Sowohl $\mu = M(X)$. Die **Varianz** von $X$ ist der Mittelwert der Quadratabstände seiner Werte von $\mu$:
$$
\operatorname{var}(X) = (x_1 - \mu)^2 p_1 + (x_2 - \mu)^2 p_2 + \dots + (x_n - \mu)^2 p_n .
$$
Die **Standardabweichung** ist $\sigma = \sqrt{\operatorname{var}(X)}$, und wird in der gleichen Einheit von $X$. Die beiden Größen messen, wie weit die Werte von $X$ sich auf den Mittelwert verteilen; man schreibt auch $\operatorname{var}(X) = \sigma^2$. Für die Anzahl der Köpfe in drei Werfen, mit $\mu = \dfrac{3}{2}$, Sie haben
$$
\operatorname{var}(X) = \frac{9}{4} \cdot \frac{1}{8} + \frac{1}{4} \cdot \frac{3}{8} + \frac{1}{4} \cdot \frac{3}{8} + \frac{9}{4} \cdot \frac{1}{8} = \frac{24}{32} = \frac{3}{4} ,
$$
$\sigma = \dfrac{\sqrt{3}}{2} \approx 0{,}87$.
:::

:::teorema{#calcolo-varianza titolo="Formel für die Varianzberechnung"}
Die Varianz entspricht dem Mittelwert des Quadrats minus dem Quadrat des Mittelwerts:
$$
\operatorname{var}(X) = M\big( X^2 \big) - \big[ M(X) \big]^2 ,
\qquad
\text{wobei } M\big( X^2 \big) = x_1^2 p_1 + \dots + x_n^2 p_n .
$$
Erweitern Sie $(x_i - \mu)^2 = x_i^2 - 2\mu x_i + \mu^2$ in jedem Term der Definition und add. Dies ergibt $M\big( X^2 \big) - 2\mu \cdot \mu + \mu^2 \cdot 1$, weil die Summe der Glieder $x_i p_i$ $\mu$ und die Summe der Glieder $p_i$ $1$ ist, und das Ergebnis $M\big( X^2 \big) - \mu^2$. Diese Formel vermeidet die Berechnung der Unterschiede $x_i - \mu$, die oft Brüche sind. Für die Anzahl der Köpfe, $M\big( X^2 \big) = \dfrac{0 + 3 + 12 + 9}{8} = 3$, also $\operatorname{var}(X) = 3 - \dfrac{9}{4} = \dfrac{3}{4}$, wie in der Berechnung unter Verwendung der Definition.
:::

:::osservazione{#trasformazione-lineare titolo="Mittelwert und Varianz von aX + b"}
$a$ und $b$ sind reelle Zahlen. Die Variable $aX + b$ nimmt die Werte $a x_i + b$ mit den gleichen Wahrscheinlichkeiten $p_i$, so dass die Definitionen geben
$$
M(aX + b) = a\,M(X) + b ,
\qquad
\operatorname{var}(aX + b) = a^2 \operatorname{var}(X) .
$$
Alle Werte verschieben, der Mittelwert wird verschoben und die Ausbreitung bleibt unverändert. Für die Anzahl der Köpfe $X$ und die Variable $Y = 2X + 1$ haben wir $M(Y) = 2 \cdot \dfrac{3}{2} + 1 = 4$ und $\operatorname{var}(Y) = 4 \cdot \dfrac{3}{4} = 3$.
:::

## Binomialverteilung

:::definizione{#distribuzione-binomiale titolo="Binomialverteilung"}
Ein Test hat nur zwei Ergebnisse, Erfolg mit Wahrscheinlichkeit $p$ und Misserfolg mit Wahrscheinlichkeit $q = 1 - p$. Wiederholen Sie die Studie $n$ mal unabhängig und lassen $X$ die Anzahl der Erfolge bezeichnen. Dann für $k = 0, 1, \dots, n$, haben wir
$$
P(X = k) = \binom{n}{k}\,p^k\,q^{\,n - k} .
$$
Es wird gesagt, dass $X$ **binomale Verteilung** von $n$ und $p$ Parameter hat. Eine bestimmte Folge mit $k$ Erfolgen und $n - k$ Fehlschläge ist wahrscheinlich $p^k q^{\,n - k}$, für das Produkt Theorem von unabhängigen Ereignissen. Die $k$ Plätze der Erfolge zwischen den $n$ Tests werden auf $\dbinom{n}{k}$ Weisen ausgewählt, und diese Folgen sind unvereinbar, so dass ihre Wahrscheinlichkeit addiert wird.

Zum Beispiel, rollen Sie eine die $4$ mal und lassen $X$ die Anzahl der mal ein $6$ erscheint, mit $p = \dfrac{1}{6}$ und $q = \dfrac{5}{6}$. Dann gilt
$$
P(X = 2) = \binom{4}{2} \left( \frac{1}{6} \right)^2 \left( \frac{5}{6} \right)^2 = 6 \cdot \frac{25}{1296} = \frac{25}{216} \approx 0{,}116 .
$$

::grafico{poligoni="-0.35,0 -0.35,0.0878 0.35,0.0878 0.35,0;0.65,0 0.65,0.2634 1.35,0.2634 1.35,0;1.65,0 1.65,0.3292 2.35,0.3292 2.35,0;2.65,0 2.65,0.2195 3.35,0.2195 3.35,0;3.65,0 3.65,0.0823 4.35,0.0823 4.35,0;4.65,0 4.65,0.0165 5.35,0.0165 5.35,0;5.65,0 5.65,0.0014 6.35,0.0014 6.35,0" linee="-0.08,0.1 0.08,0.1;-0.08,0.2 0.08,0.2;-0.08,0.3 0.08,0.3" etichette="-0.75,0.1,0,1;-0.75,0.2,0,2;-0.75,0.3,0,3" xmin=-1 xmax=7 ymin=-0.04 ymax=0.38 nomi="k,p" legenda=0 titolo="Binomialverteilung mit $n = 6$ und $p = \dfrac{1}{3}$. Der wahrscheinlichste Wert ist $k = 2$ mit der Wahrscheinlichkeit $\dfrac{80}{243} \approx 0{,}33$"}

:::

:::teorema{#media-varianza-binomiale titolo="Mittlerer und unterschiedlicher Wert der binomen Verteilung"}
Wenn $X$ eine Binomialverteilung mit den Parametern $n$ und $p$ aufweist, dann
$$
M(X) = n p ,
\qquad
\operatorname{var}(X) = n p q ,
\qquad
\sigma = \sqrt{n p q} .
$$
Für $n = 1$ ist die Variable $1$ wahrscheinlich $p$ und $0$ wahrscheinlich $q$, also $M(X) = p$, $M\big( X^2 \big) = p$ und $\operatorname{var}(X) = p - p^2 = pq$, für $n$, was auch immer der Beweis an der Universität studiert. Zum Beispiel hat in $600$ Würfelwürfeln die Zahl von $6$ den Mittelwert $600 \cdot \dfrac{1}{6} = 100$ und $600 \cdot \dfrac{1}{6} \cdot \dfrac{5}{6} = \dfrac{250}{3}$ Varianz, also $\sigma \approx 9{,}13$.
:::

## Poisson-Verteilung

:::definizione{#distribuzione-poisson titolo="Poisson-Verteilung"}
$\lambda$ sei eine positive Zahl. Eine aleatorische Variable $X$, die die Werte $0, 1, 2, \dots$ übernimmt, hat **Poisson-Verteilung** von Parameter $\lambda$, wenn
$$
P(X = k) = \frac{\lambda^k}{k!}\,e^{-\lambda} .
$$
Diese Verteilung beschreibt die Anzahl seltener Ereignisse, die in einem Zeitintervall oder einer Raumregion stattfinden, wenn die Ereignisse unabhängig sind und ihre durchschnittliche Anzahl $\lambda$ beträgt. Diese Art von Telefongesprächen ist in einer Minute möglich, die Anzahl der Zerfalle einer radioaktiven Strahlenquelle in einer Sekunde und die Anzahl der Mängel in einem Meter Gewebe. Die Summe aller Wahrscheinlichkeiten ist $1$; die Überprüfung erfordert Reihen, die an der Universität studiert werden.

Wenn z.B. eine Zentrale im Durchschnitt $2$ Telefonanrufe pro Minute, die Wahrscheinlichkeit eines Anrufs in einer Minute ist $P(X = 0) = e^{-2} \approx 0{,}135$, und genau das, was $3$ Anrufe ist
$$
P(X = 3) = \frac{2^3}{3!}\,e^{-2} = \frac{4}{3}\,e^{-2} \approx 0{,}180 .
$$

::grafico{poligoni="-0.35,0 -0.35,0.1353 0.35,0.1353 0.35,0;0.65,0 0.65,0.2707 1.35,0.2707 1.35,0;1.65,0 1.65,0.2707 2.35,0.2707 2.35,0;2.65,0 2.65,0.1804 3.35,0.1804 3.35,0;3.65,0 3.65,0.0902 4.35,0.0902 4.35,0;4.65,0 4.65,0.0361 5.35,0.0361 5.35,0;5.65,0 5.65,0.0120 6.35,0.0120 6.35,0;6.65,0 6.65,0.0034 7.35,0.0034 7.35,0" linee="-0.08,0.1 0.08,0.1;-0.08,0.2 0.08,0.2" etichette="-0.8,0.1,0,1;-0.8,0.2,0,2" xmin=-1 xmax=8 ymin=-0.03 ymax=0.32 nomi="k,p" legenda=0 titolo="Poisson-Verteilung mit $\lambda = 2$. Die Werte $k = 1$ und $k = 2$ haben dieselbe Wahrscheinlichkeit $2e^{-2} \approx 0{,}27$. Für große Werte von $k$ werden die Wahrscheinlichkeiten sehr klein"}

:::

:::teorema{#media-varianza-poisson titolo="Mittelwert und Varianz der Poisson-Verteilung"}
Wenn $X$ eine Poisson-Distribution mit Parameter $\lambda$ hat, dann
$$
M(X) = \lambda ,
\qquad
\operatorname{var}(X) = \lambda ,
\qquad
\sigma = \sqrt{\lambda} .
$$
Der Parameter $\lambda$ ist daher die mittlere Anzahl von Ereignissen und kann aus den angegebenen Daten gefunden werden. Der Beweis wird auf dem College studiert. Im Beispiel der Zentrale hat die Anzahl der Anrufe in einer Minute durchschnittlich $2$ und Standardabweichung $\sqrt{2} \approx 1{,}41$, und die Zahl der Anrufe in $5$ Minuten Poisson mit $\lambda = 10$.
:::

:::osservazione{#approssimazione-poisson titolo="Die Maximierung der Binomik mit der Verteilung von Poisson"}
Wenn $n$ groß und $p$ klein ist, sind die Wahrscheinlichkeiten in der Binomialverteilung mit den Parametern $n$ und $p$ mit $\lambda = n p$ nahe an denen in der Poisson-Verteilung. Die Poisson Formel ist einfacher zu bewerten, weil sie keine binomialen Koeffizienten mit großen $n$ enthält. Wenn Sie zum Beispiel $0{,}4\%$ von Teilen, die von einer Maschine hergestellt werden, ist defekt, in einer Charge von $500$ Stücke Sie haben $\lambda = 500 \cdot 0{,}004 = 2$. Die Wahrscheinlichkeit, dass das Los keine fehlerhaften Teile enthält, ist $0{,}996^{500} \approx 0{,}1348$ mit dem Binom und $e^{-2} \approx 0{,}1353$ mit der Verteilung von Poisson.
:::

## Stetige Zufallsvariablen

:::definizione{#densita-probabilita titolo="Dauerhafte Aleatorie und Wahrscheinlichkeitsdichte"}
Eine aleatorische Variable ist **continue**, wenn sie alle Werte eines Bereichs wie Wartezeit oder Länge annehmen kann. Die Verteilung wird durch eine **Wahrscheinlichkeitsdichte** beschrieben, eine Funktion $f$, die
$$
\begin{cases}
f(x) \geq 0 \quad \text{für alle } x , \\[4pt]
\displaystyle\int_{-\infty}^{+\infty} f(x)\,dx = 1 .
\end{cases}
$$
Die Wahrscheinlichkeit, dass $X$ zwischen $a$ und $b$ liegt, ist die Fläche unter dem Graphen $f$ auf $[a, b]$:
$$
P(a \leq X \leq b) = \int_a^b f(x)\,dx .
$$
Integrale über ungebundene Intervalle sind unpassende Integrale, wie im Kapitel über bestimmte Integrale, Bereiche und Bände diskutiert. Die Funktion, die $\dfrac{x}{2}$ für $0 \leq x \leq 2$ und $0$ an anderer Stelle ergibt, ist beispielsweise eine Dichte, weil sie niemals negativ und $\displaystyle\int_0^2 \frac{x}{2}\,dx = \left[ \frac{x^2}{4} \right]_0^2 = 1$ ist. Für diese Dichte
$$
P(1 \leq X \leq 2) = \int_1^2 \frac{x}{2}\,dx = \left[ \frac{x^2}{4} \right]_1^2 = 1 - \frac{1}{4} = \frac{3}{4} .
$$

::grafico{f="x<0||x>2?0:x/2" area="x/2;0;1;2" segmenti="2,0,2,1" xmin=-1 xmax=3 ymin=-0.2 ymax=1.4 legenda="y = f(x)" titolo="Dichte mit dem Wert $\dfrac{x}{2}$ auf $[0, 2]$ und $0$ sonst. Der farbige Flächeninhalt zwischen $x = 1$ und $x = 2$ beträgt $P(1 \leq X \leq 2) = \dfrac{3}{4}$ und der gesamte Flächeninhalt $1$"}

:::

:::attenzione
Für eine stetige Zufallsvariable ist die Wahrscheinlichkeit eines einzelnen Wertes Null, weil $P(X = a) = \displaystyle\int_a^a f(x)\,dx = 0$. Daher ändert $P(a \leq X \leq b) = P(a < X < b)$ und einschließlich oder ohne Endpunkte das Ergebnis nicht. Außerdem ist der Wert $f(x)$ *nicht* eine Wahrscheinlichkeit und darf $1$ überschreiten. Die Funktion, die $2$ auf $\left[ 0, \dfrac{1}{2} \right]$ und $0$ an anderer Stelle entspricht, ist beispielsweise eine Dichte, da die Fläche des Rechtecks $2 \cdot \dfrac{1}{2} = 1$ beträgt.
:::

:::definizione{#funzione-ripartizione titolo="Verteilungsfunktion"}
Die **Verteilungsfunktion** einer stetigen Zufallsvariablen $X$ mit Dichte $f$ ist
$$
F(x) = P(X \leq x) = \int_{-\infty}^{x} f(t)\,dt .
$$
Es ist also eine ganzheitliche Funktion für das Grundtheorem der Vollberechnung, $F'(x) = f(x)$ an den Stellen, an denen $f$ stetig ist. Mit der Verteilungsfunktion hat man $P(a \leq X \leq b) = F(b) - F(a)$. Für die Dichte $\dfrac{x}{2}$ nach $[0, 2]$ man erhält $F(x) = 0$ für $x < 0$, $F(x) = \dfrac{x^2}{4}$ für $0 \leq x \leq 2$ und $F(x) = 1$ für $x > 2$; zum Beispiel $P(X \leq 1) = F(1) = \dfrac{1}{4}$.
:::

:::definizione{#media-varianza-continua titolo="Mittelwert und Varianz einer stetigen Variable"}
Bei einer stetigen Zufallsvariablen mit Dichte $f$ werden Mittelwert und Varianz wie im diskreten Fall definiert, wobei anstelle der Summe ein Integral definiert wird:
$$
M(X) = \int_{-\infty}^{+\infty} x\,f(x)\,dx ,
\qquad
\operatorname{var}(X) = \int_{-\infty}^{+\infty} (x - \mu)^2 f(x)\,dx = \int_{-\infty}^{+\infty} x^2 f(x)\,dx - \mu^2 .
$$
Der zweite Ausdruck für die Varianz folgt in der gleichen Weise wie die entsprechende Formel im diskreten Fall. Für die Dichte $\dfrac{x}{2}$ auf $[0, 2]$, haben wir
$$
M(X) = \int_0^2 \frac{x^2}{2}\,dx = \frac{8}{6} = \frac{4}{3} ,
\qquad
\int_0^2 \frac{x^3}{2}\,dx = \frac{16}{8} = 2 ,
$$
$\operatorname{var}(X) = 2 - \dfrac{16}{9} = \dfrac{2}{9}$ und $\sigma = \dfrac{\sqrt{2}}{3} \approx 0{,}47$.
:::

## Gleich- und Exponentialverteilung

:::definizione{#distribuzione-uniforme titolo="Gleichverteilung"}
Eine aleatorische Variable hat **gleichmäßige Verteilung** im Bereich von $[a, b]$, wenn ihre Dichte $\dfrac{1}{b - a}$ auf $[a, b]$ und $0$ an anderer Stelle beträgt. Die Dichte ist konstant, so dass Intervalle der gleichen Länge in $[a, b]$ enthalten haben die gleiche Wahrscheinlichkeit, und für $a \leq c \leq d \leq b$ haben wir
$$
P(c \leq X \leq d) = \frac{d - c}{b - a} .
$$
Die Formeln für den Mittelwert und die Varianz einer stetigen Zufallsvariablen geben
$$
M(X) = \frac{a + b}{2} ,
\qquad
\operatorname{var}(X) = \frac{(b - a)^2}{12} .
$$
So fährt zum Beispiel alle $8$ Minuten ein U-Bahn-Zug und ein Passagier kommt zufällig zum Bahnhof. Die Wartezeit $X$ in Minuten wird gleichmäßig auf $[0, 8]$ verteilt. Die Wahrscheinlichkeit, bis zu $3$ Minuten zu warten, beträgt $\dfrac{3}{8}$, die durchschnittliche Wartezeit beträgt $4$ Minuten und die Standardabweichung $\sqrt{\dfrac{64}{12}} = \dfrac{4}{\sqrt{3}} \approx 2{,}31$ Minuten.

::grafico{f="x<0||x>8?0:1/8" area="1/8;0;0;3" segmenti="0,0,0,0.125;8,0,8,0.125" xmin=-2 xmax=10 ymin=-0.03 ymax=0.2 nomi="x,y" legenda="y = f(x)" titolo="Dichte der Gleichverteilung auf $[0, 8]$ mit Höhe $\dfrac{1}{8}$. Der farbige Flächeninhalt beträgt $P(0 \leq X \leq 3) = \dfrac{3}{8}$"}

:::

:::definizione{#distribuzione-esponenziale titolo="Exponentialverteilung"}
$\lambda$ sei eine positive Zahl. Eine aleatorische Variable hat **Exponentielle Verteilung** von Parameter $\lambda$, wenn ihre Dichte $\lambda\,e^{-\lambda x}$ für $x \geq 0$ und $0$ für $x < 0$ beträgt. Es beschreibt Wartezeiten und Lebensdauern, wie die Zeit, bis ein Bauteil versagt oder ein Kern zerfällt. Für $t \geq 0$ gibt das unsachgemäße Integral
$$
P(X > t) = \int_t^{+\infty} \lambda\,e^{-\lambda x}\,dx = \lim_{c \to +\infty} \Big[ -e^{-\lambda x} \Big]_t^c = e^{-\lambda t} ,
$$
so ist die Verteilungsfunktion $F(t) = 1 - e^{-\lambda t}$. Die Mittelwerte und die Varianz sind
$$
M(X) = \frac{1}{\lambda} ,
\qquad
\operatorname{var}(X) = \frac{1}{\lambda^2} ,
$$
und werden durch die partielle Integration berechnet. Wenn beispielsweise die Länge eines Telefongesprächs in Minuten eine Exponentialverteilung mit einem Mittelwert von $1$ Minuten aufweist, dann $\lambda = 1$. Die Wahrscheinlichkeit, dass ein Anruf länger als $2$ Minuten dauert, beträgt $e^{-2} \approx 0{,}135$, und die Wahrscheinlichkeit, dass er höchstens $1$ Minuten dauert, ist $1 - e^{-1} \approx 0{,}632$.

::grafico{f="x<0?0:exp(-x)" area="exp(-x);0;0;1" xmin=-1 xmax=5 ymin=-0.2 ymax=1.3 legenda="y = f(x)" titolo="Dichte der Exponentialverteilung mit $\lambda = 1$. Der farbige Flächeninhalt beträgt $P(X \leq 1) = 1 - e^{-1} \approx 0{,}632$"}

:::

:::osservazione{#assenza-memoria titolo="Gedächtnislosigkeit"}
Für eine exponentiell verteilte Variable und $s, t \geq 0$ haben wir
$$
P(X > s + t \mid X > s) = \frac{P(X > s + t)}{P(X > s)} = \frac{e^{-\lambda (s + t)}}{e^{-\lambda s}} = e^{-\lambda t} = P(X > t) ,
$$
wo wir die Tatsache, dass das Ereignis $X > s + t$ ist in der Veranstaltung $X > s$ enthalten verwendet. Mit Worten, ein Bauteil, das bereits seit einer Zeit betrieben hat $s$ hat die gleiche Wahrscheinlichkeit, für eine weitere Zeit $t$ als neue Komponente zu arbeiten. Im Telefonanruf-Beispiel ist die Wahrscheinlichkeit, dass ein Anruf, der bereits $3$ Minuten dauert, die letzten $5$ Minuten weitergeht, $e^{-2}$, die gleiche wie die Wahrscheinlichkeit, dass ein neuer Anruf mehr als $2$ Minuten dauert.
:::

## Normalverteilung

:::definizione{#distribuzione-normale titolo="Normalverteilung"}
$\mu$ eine reelle Zahl und $\sigma$ eine positive Zahl sein. Eine aleatorische Variable hat **Normalverteilung**, oder Gaußian, von Parametern $\mu$ und $\sigma$ wenn seine Dichte
$$
f(x) = \frac{1}{\sigma \sqrt{2\pi}}\,e^{-\frac{(x - \mu)^2}{2\sigma^2}} .
$$
Sein Mittelwert ist $\mu$ und seine Standardabweichung ist $\sigma$. Die Analyse dieser Funktion gibt einen glockenförmigen Graphen mit den folgenden Eigenschaften.

- Die Grafik ist symmetrisch um die Zeile $x = \mu$.
- Das Maximum ist $x = \mu$ und entspricht $\dfrac{1}{\sigma \sqrt{2\pi}}$.
- Die Wendepunkte treten bei $x = \mu - \sigma$ und $x = \mu + \sigma$ auf.
- Die $x$-Achse ist ein horizontales Asymptote mit $x \to \pm\infty$.

Mit $\sigma$ wird die Glocke immer tiefer und breiter, weil die Fläche unter dem Graphen $1$ bleibt. Viele Messgrößen, wie die Höhen oder Messfehler, haben eine ungefähr Normalverteilung.

::grafico{f="exp(-x^2/2)/sqrt(2*pi);exp(-x^2/8)/(2*sqrt(2*pi))" punti="-1,0.242,pieno;1,0.242,pieno" xmin=-6 xmax=6 ymin=-0.05 ymax=0.5 legenda="\mu = 0,\ \sigma = 1;\mu = 0,\ \sigma = 2" titolo="Dichten von Normalverteilungen mit $\mu = 0$. Für $\sigma = 2$ ist die Glockenkurve niedriger und breiter als für $\sigma = 1$. Die markierten Punkte sind die Wendepunkte $x = \pm 1$ der Kurve mit $\sigma = 1$"}

:::

:::definizione{#normale-standard titolo="Normale Standardwerte und Tabulatorwerte"}
Die Normalverteilung mit $\mu = 0$ und $\sigma = 1$ wird als **Normalverteilung** bezeichnet, und ihre Variable wird durch $Z$ bezeichnet. Seine Verteilungsfunktion wird geschrieben als
$$
\Phi(z) = P(Z \leq z) = \int_{-\infty}^{z} \frac{1}{\sqrt{2\pi}}\,e^{-\frac{t^2}{2}}\,dt .
$$
Die Funktion $e^{-\frac{t^2}{2}}$ hat keine Stammfunktion Ausdrucksform in Bezug auf elementare Funktionen, so dass die Werte von $\Phi$ aus einer Tabelle gelesen werden. Einige Werte sind

| $z$ | $0$ | $0{,}5$ | $1$ | $1{,}5$ | $1{,}645$ | $1{,}96$ | $2$ | $2{,}5$ | $3$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\Phi(z)$ | $0{,}5000$ | $0{,}6915$ | $0{,}8413$ | $0{,}9332$ | $0{,}9500$ | $0{,}9750$ | $0{,}9772$ | $0{,}9938$ | $0{,}9987$ |

Die Tabelle enthält nur Werte von $z$ nicht-negativen. Die Dichtediagramme sind symmetrisch zur Achse $y$, so dass die Fläche nach links von $-z$ der Fläche nach rechts von $z$ entspricht und somit
$$
\Phi(-z) = 1 - \Phi(z) ,
\qquad
P(a \leq Z \leq b) = \Phi(b) - \Phi(a) .
$$
Zum Beispiel $P(Z \leq -1) = 1 - 0{,}8413 = 0{,}1587$ und $P(-1 \leq Z \leq 2) = 0{,}9772 - 0{,}1587 = 0{,}8185$.
:::

:::teorema{#standardizzazione titolo="Standardisierung"}
Wenn $X$ eine Normalverteilung mit den Parametern $\mu$ und $\sigma$ hat, dann ist die Variable
$$
Z = \frac{X - \mu}{\sigma}
$$
hat eine normale Standardverteilung. Daher haben wir für jeden $x$
$$
P(X \leq x) = \Phi\left( \frac{x - \mu}{\sigma} \right) .
$$
Die Zahl $z = \dfrac{x - \mu}{\sigma}$ zeigt, wie viele Standardabweichungen der Wert $x$ über oder unter dem Durchschnitt liegt, und mit der Standardisierung reicht eine einzige Tabelle für alle Normalverteilungen. Der Beweis wird auf dem College studiert. Zum Beispiel haben die Höhen der Schüler an einer Schule eine Normalverteilung mit $\mu = 170\,\mathrm{cm}$ und $\sigma = 8\,\mathrm{cm}$. Dann gilt
$$
P(X \leq 178) = \Phi\left( \frac{178 - 170}{8} \right) = \Phi(1) = 0{,}8413 ,
$$
$$
P(162 \leq X \leq 186) = \Phi(2) - \Phi(-1) = 0{,}9772 - 0{,}1587 = 0{,}8185 .
$$

::grafico{f="exp(-x^2/2)/sqrt(2*pi)" area="exp(-x^2/2)/sqrt(2*pi);0;-1;2" xmin=-4 xmax=4 ymin=-0.05 ymax=0.5 nomi="z,y" legenda="y = \frac{1}{\sqrt{2\pi}}\,e^{-\frac{z^2}{2}}" titolo="Durch die Standardisierung $z = \dfrac{x - 170}{8}$ werden die Körpergrößen $162$ und $186$ zu $z = -1$ und $z = 2$. Der farbige Flächeninhalt unter der Dichte der Standardnormalverteilung beträgt $\Phi(2) - \Phi(-1) = 0{,}8185$"}

:::

:::esempio{titolo="Von der Wahrscheinlichkeit zum Wert"}
Die Tabelle löst auch das umgekehrte Problem. Im Beispiel der Höhen wird nach der Höhe $h$ nur von $5\%$ der Jungen überschritten, d.h. so, dass $P(X \leq h) = 0{,}95$. Aus Tabelle $\Phi(1{,}645) = 0{,}9500$, dann
$$
\frac{h - 170}{8} = 1{,}645 ,
\qquad
h = 170 + 1{,}645 \cdot 8 \approx 183{,}2\,\mathrm{cm} .
$$
:::

:::osservazione{#regola-tre-sigma titolo="Regel der drei Sigma"}
Die Standardisierung und die Tabelle geben die Wahrscheinlichkeit an, dass eine normal verteilte Variable innerhalb einer, zwei oder drei Standardabweichungen des Mittelwerts liegt:
$$
\begin{aligned}
P(\mu - \sigma \leq X \leq \mu + \sigma) &= 2\,\Phi(1) - 1 \approx 0{,}683 , \\[4pt]
P(\mu - 2\sigma \leq X \leq \mu + 2\sigma) &= 2\,\Phi(2) - 1 \approx 0{,}954 , \\[4pt]
P(\mu - 3\sigma \leq X \leq \mu + 3\sigma) &= 2\,\Phi(3) - 1 \approx 0{,}997 .
\end{aligned}
$$
Tatsächlich, durch Symmetrie, $P(-z \leq Z \leq z) = \Phi(z) - \big( 1 - \Phi(z) \big) = 2\,\Phi(z) - 1$. Im Höhenbeispiel haben etwa $68\%$ der Schüler Höhen zwischen $162$ und $178\,\mathrm{cm}$ und fast alle Höhen zwischen $146$ und $194\,\mathrm{cm}$.
:::
