---
titolo: "Mengen, Zahlen und Prozente"
sommario: "Mengenoperationen und Abzählen mit Venn-Diagrammen, Zahlenmengen, endliche und periodische Dezimalzahlen, Vergleich reeller Zahlen, Ungleichungen, Betrag, ggT, kgV und Prozente. Methoden zur schnellen Lösung von TIEC-Aufgaben."
---

## Mengen und Mengenoperationen

:::definizione{#insieme titolo="Menge, Zugehörigkeit und leere Menge"}
Eine **Menge** ist eine Zusammenfassung von Objekten, den sogenannten Elementen. Für jedes Objekt lässt sich eindeutig entscheiden, ob es zur Menge gehört. Ist $x$ ein Element der Menge $A$, schreibt man $x \in A$ und liest „$x$ gehört zu $A$“. Andernfalls schreibt man $x \notin A$. Eine Menge lässt sich auf zwei Arten beschreiben.

- Liste seine Elemente in Klammern, wie in $A = \{1, 2, 3, 6\}$.
- Geben Sie die Eigenschaft, die seine Elemente charakterisiert, wie in $A = \{x \in \mathbb{N} : x \text{ ist ein Teiler von } 6\}$.

Die beiden Schriftstellen weisen auf dieselbe Einheit hin. Die Gruppe ohne Elemente wird als **leere Einheit** bezeichnet und mit $\varnothing$ angegeben: z. B. ist die Gruppe der natürlichen Zahlen unter $0$ leer. Die Anzahl der Elemente einer fertigen Gruppe $A$ ist mit $|A|$; für die Menge der Teiler von $6$ ist $|A| = 4$.
:::

:::definizione{#sottoinsieme titolo="Teilmenge"}
Ein Satz von $B$ ist ein **Subsatz** von $A$ und wird $B \subseteq A$ geschrieben, wenn jedes Element von $B$ auch $A$ ist. Zum Beispiel $\{2, 6\} \subseteq \{1, 2, 3, 6\}$, während $\{2, 4\}$ nicht eine Untergruppe von $\{1, 2, 3, 6\}$ ist, weil $4$ kein Teilteiler von $6$ ist. Die leere Einheit und die $A$ selbst sind Teilmengen von $A$. Der Bericht dient dazu, die in unterschiedlicher Weise beschriebenen Kombinationen zu vergleichen: die Menge der Vielfachen von $4$ ist eine Teilmenge der gleichen Zahlen, weil jedes Vielfache von $4$ gleich ist.
:::

:::definizione{#unione-intersezione titolo="Vereinigung und Schnittmenge"}
Daten aus zwei Sätzen $A$ und $B$:

- Die **Vereinigung** $A \cup B$ ist die Gruppe von Elementen, die zu $A$ oder zu $B$ (oder zu beiden) gehören.
- Der **Intersektion** $A \cap B$ ist die Gruppe von Elementen, die sowohl $A$ als auch $B$ gehören.

Mit $A = \{1, 2, 3, 6\}$ und $B = \{2, 4, 6, 8\}$ hat es $A \cup B = \{1, 2, 3, 4, 6, 8\}$ und $A \cap B = \{2, 6\}$. Jedes Element wird nur einmal in der Gewerkschaft aufgelistet, auch wenn es zu beiden Mengen gehört. Wenn $A \cap B = \varnothing$, die Sätze werden **disjunkt** genannt.

::venn{zone="a,ab,b" nomi="A,B" elementi="a:1,3;ab:2,6;b:4,8" titolo="Die Vereinigung $A \cup B$ umfasst den gesamten farbigen Bereich. Die Zahlen $2$ und $6$ im gemeinsamen Bereich bilden die Schnittmenge $A \cap B$"}

:::

:::definizione{#differenza-complementare titolo="Differenz und Komplement"}
Der **-Satzunterschied**$A \setminus B$ ist der Satz von Elementen von $A$, die*nicht* zu $B$ gehören. Für die Sätze im vorherigen Beispiel, $A \setminus B = \{1, 3\}$ und $B \setminus A = \{4, 8\}$, sind also im Allgemeinen $A \setminus B$ und $B \setminus A$ verschiedene Sätze.

Wenn alle betrachteten Sätze Teilstücke eines bestimmten Satzes sind $U$, genannt **universum Satz**, ist die Ergänzung von $A$ die Gruppe $\overline{A} = U \setminus A$ der Elemente von $U$, die nicht in $A$ liegen. Mit $U = \{1, 2, \dots, 8\}$ und $A = \{1, 2, 3, 6\}$ die Ergänzung ist $\overline{A} = \{4, 5, 7, 8\}$. Die Ergänzung einer Vereinigung wird durch die gegenseitige Ergänzung folgender Maßnahmen erreicht:
$$
\overline{A \cup B} = \overline{A} \cap \overline{B},
\qquad
\overline{A \cap B} = \overline{A} \cup \overline{B} .
$$
Die erste Gleichheit gilt, weil ein Element aus der Verbindung genau wenn es nicht in $A$ und nicht in $B$; die zweite ist in der gleichen Weise zu lesen ist.

::venn{zone="b,u" nomi="A,B" universo=1 titolo="Das Komplement $\overline{A}$ ist der farbige Teil der Grundmenge $U$ außerhalb von $A$"}

:::

## Zählen mit Venn-Diagrammen

::::teorema{#cardinalita-unione titolo="Anzahl der Elemente der Vereinigung"}
Wenn $A$ und $B$ endliche Mengen sind, dann
$$
|A \cup B| = |A| + |B| - |A \cap B| .
$$
Diese Formel ist nützlich, um Personen in einer Gruppe mit zwei Eigenschaften zu zählen. In einer Klasse von $28$ Schülern spielen $16$ Fußball, $10$ Volleyball und $5$ beide Sportarten. Es gibt $16 + 10 - 5 = 21$ Schüler, die mindestens einen der beiden Sportarten spielen, also $28 - 21 = 7$ spielen auch nicht.

:::dimostrazione
In der Summe $|A| + |B|$ werden die Elemente von $A \cap B$ zweimal gezählt, eines als Elemente von $A$ und eines als Elemente von $B$, während die anderen Elemente nur einmal gezählt werden. Durch die Entfernung von $|A \cap B|$ wird jedes Element der Verbindung einmal gezählt.
:::
::::

:::esempio{titolo="Die vier Bereiche des Diagramms"}
Ein Venn Diagramm mit zwei Sätzen innerhalb des Universums $U$ hat vier Zonen: nur $A$, das heißt $A \setminus B$; der gemeinsame Teil $A \cap B$; nur $B$, das heißt $B \setminus A$; der äußere Teil $\overline{A \cup B}$. In den Fragen sollten die Zonen vom Schnittpunkt aus gefüllt werden. Mit den Klassendaten von $28$ Studenten:

- Zur Schnittmenge gehören $5$ Studierende.
- $16 - 5 = 11$ Schüler spielen nur Fußball.
- $10 - 5 = 5$ Schüler spielen nur Volleyball.
- $28 - 11 - 5 - 5 = 7$ Schüler spielen weder Sport.

Als Überprüfung müssen die Zahlen in den vier Regionen bis zu $28$ betragen.

::venn{zone="a,ab,b" nomi="C,P" universo=1 elementi="a:11;ab:5;b:5;u:7" titolo="Klasse mit $28$ Schülern. Die Menge $C$ umfasst alle, die Fußball spielen, und $P$ alle, die Volleyball spielen. $11$ spielen nur Fußball, $5$ beides, $5$ nur Volleyball und $7$ keines von beiden"}

:::

:::attenzione
Die Anzahl der Elemente der Verbindung *nicht* ist die Summe $|A| + |B|$, außer wenn die Sätze getrennt sind. Mit $16$ Fußballspieler und $10$ Volleyballspieler erhalten Sie $26$ nur, wenn niemand beide Sportarten praktiziert; mit $5$ gemeinsamen Schülern sind $21$ Sportstudenten.
:::

## Zahlenmengen und reelle Zahlengerade

:::definizione{#insiemi-numerici titolo="Zahlenmengen"}
Der Test verwendet vier Zahlensätze, die jeweils im nächsten enthalten sind:
$$
\mathbb{N} \subseteq \mathbb{Z} \subseteq \mathbb{Q} \subseteq \mathbb{R} .
$$

- $\mathbb{N} = \{0, 1, 2, 3, \dots\}$ ist der Satz von **natürlichen Zahlen**.
- $\mathbb{Z} = \{\dots, -2, -1, 0, 1, 2, \dots\}$ ist der Satz von **integers**, der die positiven und negativen Ganzzahlen und Null einschließt.
- $\mathbb{Q}$ ist der Satz von **rationalen Zahlen**, Zahlen, die als Bruch $\dfrac{m}{n}$ mit $m \in \mathbb{Z}$ und $n \in \mathbb{Z}$, $n \neq 0$ geschrieben werden können.
- $\mathbb{R}$ ist die Menge der **Realzahlen**, die rationale und irrationale Zahlen wie $\sqrt{2}$ und $\pi$ umfasst, die nicht als Bruch geschrieben werden.

Jedes Satz dient zur Durchführung einer Operation, die im vorhergehenden nicht immer durchgeführt wird: in $\mathbb{N}$ hat die Subtraktion $3 - 5$ nicht, in $\mathbb{Z}$ ja; in $\mathbb{Z}$ hat die Division $3 : 5$ nicht, in $\mathbb{Q}$ ja, und es ist $\dfrac{3}{5}$.
:::

:::definizione{#retta-reale-intervalli titolo="Reelle Zahlengerade und Intervalle"}
Wählen Sie auf einer Geraden einen Punkt, der $0$, eine positive Richtung und eine Strecke der Einheitslänge darstellt. Jede reelle Zahl entspricht dann einem Punkt auf der Linie und jeder Punkt auf eine reelle Zahl, so dass diese ausgerichtete Linie die **reelle Zahl Linie** genannt wird. Von zwei Zahlen ist die weiter links kleiner.

Die Zahlensätze zwischen zwei Endpunkten werden **Intervale** genannt. Eine quadratische Klammer enthält den Endpunkt und eine Klammer schließt ihn aus:
$$
[2, 5] = \{x \in \mathbb{R} : 2 \leq x \leq 5\},
\qquad
(2, 5] = \{x \in \mathbb{R} : 2 < x \leq 5\},
\qquad
[0, +\infty) = \{x \in \mathbb{R} : x \geq 0\} .
$$
Die Intervalle sind die übliche Art, Lösungen für eine Ungleichung zu schreiben: die $x - 1 > 2$ Lösungen sind die Zahlen des Bereichs $(3, +\infty)$.

::grafico{assi=0 uguale=1 linee="-3.5,0 4.6,0;4.35,0.15 4.6,0 4.35,-0.15;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1" punti="-2,0,pieno;0.5,0,pieno;1.414,0,pieno;3.1416,0,pieno" etichette="-3.12,-0.5,−3;-2.12,-0.5,−2;-1.12,-0.5,−1;-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;-2.2,0.35,−2;0.3,0.35,½;1.25,0.35,√2;3,0.35,π" xmin=-3.8 xmax=4.9 ymin=-0.9 ymax=0.8 titolo="Auf der reellen Zahlengeraden liegen die ganze Zahl $-2$, die rationale Zahl $\dfrac{1}{2}$ und die irrationalen Zahlen $\sqrt{2} \approx 1{,}41$ und $\pi \approx 3{,}14$"}

:::

## Endliche und periodische Dezimalzahlen

:::definizione{#numeri-decimali titolo="Endliche und periodische Dezimalzahlen"}
Die Teilung des Zählers eines Bruchteils durch seinen Nenner ergibt eine Dezimalstelle, die eine von zwei Formen annehmen kann.

- **Begrenzt**: Die Division endet, wie $\dfrac{3}{8} = 0{,}375$.
- **Zeitliche Zehntel**: Von einem bestimmten Punkt an wiederholt sich eine Gruppe von Zahlen, genannt **Zeit**, wie $\dfrac{4}{11} = 0{,}363636\ldots = 0{,}\overline{36}$. Die Dezimalzahlen vor dem Zeitraum bilden den Zeitraum: in $\dfrac{1}{6} = 0{,}1\overline{6}$ beträgt die Periode $1$ und die Periode $6$.

Ein Bruchteil hat in der niedrigsten Form eine dezimale Dezimalerweiterung, wenn und nur, wenn sein Nenner keine anderen Hauptfaktoren als $2$ und $5$ hat. Dies gilt, weil eine Schlussdezimalzahl ein Bruch mit Nenner $10$, $100$, $1000$ usw. ist, und diese Kräfte von $10$ haben nur die Hauptfaktoren $2$ und $5$. $\dfrac{7}{40}$ ist beispielsweise eine Schlussdezimalstelle, weil $40 = 2^3 \cdot 5$, während $\dfrac{7}{30}$ eine Wiederholungdezimalstelle ist, weil $30$ den Faktor $3$ enthält.
:::

::::teorema{#frazione-generatrice titolo="Zugehöriger Bruch"}
Jede Wiederholungsdezimalstelle ist rational. Der Bruch, den er repräsentiert, kann wie folgt gefunden werden:

- Für den Zähler schreiben Sie die Zahl ohne den Dezimalpunkt oder den Balken über den sich wiederholenden Block, dann subtrahieren Sie die Zahl, die durch die Ziffern gebildet wird, die dem Block vorausgehen.
- Für den Nenner schreiben Sie eine $9$ für jede Ziffer in den sich wiederholenden Block, gefolgt von einer $0$ für jede Ziffer in den nicht wiederholenden Teil nach dem Dezimalpunkt.

Zum Beispiel
$$
0{,}\overline{36} = \frac{36}{99} = \frac{4}{11},
\qquad
1{,}2\overline{3} = \frac{123 - 12}{90} = \frac{111}{90} = \frac{37}{30} .
$$
Diese Regel lässt uns mit Wiederholungsdezimalzahlen rechnen und sie mit Brüchen vergleichen. Ein besonderer Fall ist $0{,}\overline{9} = \dfrac{9}{9} = 1$.

:::dimostrazione
Es stellt sich $x = 0{,}\overline{36} = 0{,}3636\ldots$. Durch Multiplikation mit $100$ wird das Komma um zwei Sitze verschoben und es wird $100x = 36{,}3636\ldots$. Die beiden Stimmen werden durch die Streichung der Dezimalstellen durch die Mitglieder der beiden Stimmen gestrichen, so dass $99x = 36$ und $x = \dfrac{36}{99}$. Mit der Antiperiode multipliziert sich zuerst durch $10$ so oft wie seine Zahlen, und von hier aus kommen Nullen zum Nenner.
:::
::::

:::attenzione
Eine periodische Zahl *nicht* entspricht der endgültigen Dezimalstelle, die durch Abkürzen der Periode erreicht wird. Zum Beispiel $0{,}\overline{3} = \dfrac{1}{3}$, während $0{,}33 = \dfrac{33}{100}$; der Unterschied ist klein, aber in Fragen mit Optionen, die als Bruch geschrieben werden, führen die beiden Schriften zu unterschiedlichen Antworten.
:::

## Ordnung und Ungleichungen

:::teorema{#confronto-frazioni titolo="Vergleich von Brüchen"}
Wenn $b > 0$ und $d > 0$ dann
$$
\frac{a}{b} < \frac{c}{d} \iff a \cdot d < b \cdot c .
$$
Die Regel wird erreicht, indem man die beiden Fraktionen auf den gemeinsamen Nenner $b \cdot d$ reduziert: Die Fraktionen werden zu $\dfrac{a \cdot d}{b \cdot d}$ und $\dfrac{b \cdot c}{b \cdot d}$, und zwischen zwei Fraktionen mit dem gleichen positiven Nenner ist kleiner als mit dem kleineren Zähler. Zum Vergleich $\dfrac{5}{7}$ und $\dfrac{3}{4}$ berechnet $5 \cdot 4 = 20$ und $7 \cdot 3 = 21$; da $20 < 21$, Sie haben $\dfrac{5}{7} < \dfrac{3}{4}$. Alternativ kann jeder Bruch als Dezimalstelle mit zwei oder drei Ziffern, $\dfrac{5}{7} \approx 0{,}714$ und $\dfrac{3}{4} = 0{,}75$, angegeben werden.
:::

:::teorema{#confronto-radici-potenze titolo="Wurzeln und Potenzen vergleichen"}
Für positive Zahlen gelten zwei Regeln.

- Die Quadratwurzeln halten die Reihenfolge: wenn $0 \leq a < b$, dann $\sqrt{a} < \sqrt{b}$. Zum Vergleich $2\sqrt{3}$ und $3\sqrt{2}$ die Faktoren in die Wurzel hineintragen, $2\sqrt{3} = \sqrt{4 \cdot 3} = \sqrt{12}$ und $3\sqrt{2} = \sqrt{18}$, also $2\sqrt{3} < 3\sqrt{2}$.
- Die Kräfte mit dem gleichen positiven Exponent halten die Reihenfolge der Grundlagen: Wenn $0 < a < b$ und $n$ ein ganz positiver ist, dann $a^n < b^n$. Zum Vergleich $2^{30}$ und $3^{20}$ sie schreiben sich mit demselben Exponent, $2^{30} = (2^3)^{10} = 8^{10}$ und $3^{20} = (3^2)^{10} = 9^{10}$; da $8 < 9$, Sie haben $2^{30} < 3^{20}$.

Beide Regeln halten, weil für positive Zahlen, eine größere Basis gibt auch ein größeres Produkt, wenn es wiederholt als Faktor verwendet wird. Das Kapitel über Potenzen, Exponentiale und Logarithmen kehrt zum Vergleich der Potenzen zurück.
:::

:::teorema{#proprieta-disuguaglianze titolo="Eigenschaften von Ungleichungen"}
$a$, $b$ und $c$ sind reelle Zahlen mit $a < b$.

- Die gleiche Zahl zu beiden Seiten hinzuzufügen, bewahrt die Richtung der Ungleichung, also $a + c < b + c$.
- Die Multiplikation mit einer positiven Zahl ändert sich nicht: wenn $c > 0$, dann $a c < b c$.
- Durch Multiplikation mit einer negativen Zahl kehrt die Ungleichungsrichtung um: wenn $c < 0$, dann $a c > b c$.
- Wenn $a$ und $b$ positiv sind, sind ihre Gegensätze in der umgekehrten Reihenfolge, $\dfrac{1}{a} > \dfrac{1}{b}$ und ihre Quadrate in der gleichen Reihenfolge, $a^2 < b^2$.

Die dritte Eigenschaft gilt, weil die Multiplikation mit einer negativen Zahl die Position der Zahlen gegen Null auf der Geraden vertauscht: von $2 < 5$ wird $-2 > -5$ erreicht. Die gleichen Regeln gelten für die Teilung, die die Multiplikation für das gegenseitige ist. Diese Eigenschaften werden verwendet, um die Ungleichungen zu lösen, die im Kapitel über Gleichungen, Ungleichungen und Systeme behandelt werden.
:::

:::attenzione
Ohne die Voraussetzung, dass beide Zahlen positiv sind, gilt die letzte Eigenschaft *nicht* allgemein. Beispielsweise ist $-3 < 2$, aber $(-3)^2 = 9 > 4 = 2^2$. Ebenso gilt $-2 < 1$, aber auch $\dfrac{1}{-2} < 1$, denn die beiden Kehrwerte haben unterschiedliche Vorzeichen.
:::

## Betrag

:::definizione{#valore-assoluto titolo="Betrag"}
Der **Betrag** einer reellen Zahl $x$ ist
$$
|x| =
\begin{cases}
x & \text{falls } x \geq 0 \\
-x & \text{falls } x < 0
\end{cases}
$$
und stellt den Abstand von $x$ bis $0$ auf der reellen Zahlenlinie dar. Zum Beispiel $|5| = 5$ und $|-5| = -(-5) = 5$, weil die beiden Zahlen den gleichen Abstand von $0$ haben. Absoluter Wert ist nie negativ und entspricht $0$ nur, wenn $x = 0$. Wir haben auch $|a \cdot b| = |a| \cdot |b|$ und $\sqrt{x^2} = |x|$.

Allgemeiner $|x - a|$ ist die **Abstand** zwischen den Zahlen $x$ und $a$. Dies gibt zwei Regeln, die für $r > 0$ halten:
$$
|x - a| < r \iff a - r < x < a + r,
\qquad
|x - a| > r \iff x < a - r \;\vee\; x > a + r .
$$
Die erste besagt, dass die Zahlen mit einem Abstand von $a$ unter $r$ den Bereich von $a$ und halb Amplitude $r$; die zweite beschreibt die Zahlen außerhalb dieses Bereichs. $|x - 3| < 2$ entspricht beispielsweise $1 < x < 5$.

::grafico{assi=0 uguale=1 poligoni="1,-0.07 5,-0.07 5,0.07 1,0.07" linee="-0.5,0 7.6,0;7.35,0.15 7.6,0 7.35,-0.15;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1;7,-0.1 7,0.1" punti="1,0,vuoto;5,0,vuoto;3,0,pieno" etichette="-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;4.93,-0.5,5;5.93,-0.5,6;6.93,-0.5,7;1.75,0.4,2;3.85,0.4,2" xmin=-0.8 xmax=7.9 ymin=-0.9 ymax=0.8 titolo="Die Zahlen mit $|x - 3| < 2$ haben von $3$ einen Abstand kleiner als $2$. Sie bilden das Intervall $(1, 5)$ ohne die Randpunkte"}

:::

:::esempio{titolo="Ein Toleranzbereich für den Preis"}
Ein Unternehmen hält den Preis $p$ eines Rohstoffs für akzeptabel, wenn er sich von $50$ Euro um höchstens $3$ Euro unterscheidet, das heißt, wenn $|p - 50| \leq 3$. Die Entfernung zwischen $p$ und $50$ beträgt höchstens $3$, so dass die akzeptablen Preise $47 \leq p \leq 53$ zufrieden stellen. Ein Preis von $46{,}50$ Euro ist nicht regelmäßig, weil $|46{,}50 - 50| = 3{,}50 > 3$.
:::

## Primfaktorzerlegung, ggT und kgV

:::teorema{#fattori-primi titolo="Primfaktorzerlegung"}
Eine natürliche Zahl von mehr als $1$ wird als **prim** bezeichnet, wenn es nur $1$ und sich selbst als Trenner hat: $2$, $3$, $5$, $7$, $11$, $13$.... Jede natürliche Zahl von mehr als $1$ wird auf eine Weise geschrieben, außer in der Reihenfolge der Faktoren, als Produkt der Primzahlen. Um die Aufteilung zu finden, teilt man die Zahl durch die ersten in wachsender Reihenfolge, bis der Quotient $1$ beträgt:
$$
360 = 2 \cdot 180 = 2^2 \cdot 90 = 2^3 \cdot 45 = 2^3 \cdot 3^2 \cdot 5 .
$$
Die Kriterien für die Aufteilung der Prüfungen verkürzen die Prüfungen: Eine Zahl ist durch $2$ zu unterteilen, wenn die letzte Ziffer gleich ist, für $3$, wenn die Summe der Ziffern durch $3$ geteilt werden kann, für $5$, wenn die letzte Zahl $0$ oder $5$ ist. Die Fraktionierung dient zur Berechnung von ggT und kgV und zur Vereinfachung der Fraktionen.
:::

:::definizione{#mcd-mcm titolo="Größter gemeinsamer Teiler und kleinstes gemeinsames Vielfaches"}
Der **höchste gemeinsame Trennteiler**$\mathrm{MCD}(a, b)$ ist die größte Zahl, die sowohl $a$ als auch $b$;**minimum häufig mehrfach** $\mathrm{mcm}(a, b)$ ist die kleinste positive Zahl, die sowohl $a$ als auch $b$ ist. Von den Aussätzen in den ersten Faktoren:

- Die GCD ist das Produkt der *common* Hauptfaktoren, die jeweils auf den kleineren Exponenten angehoben werden.
- Das LCM ist das Produkt von *all* den Hauptfaktoren, die auftreten, jeder angehoben, um den größeren Exponenten.

Mit $84 = 2^2 \cdot 3 \cdot 7$ und $120 = 2^3 \cdot 3 \cdot 5$ erhält man
$$
\mathrm{MCD}(84, 120) = 2^2 \cdot 3 = 12,
\qquad
\mathrm{mcm}(84, 120) = 2^3 \cdot 3 \cdot 5 \cdot 7 = 840 .
$$
Es ist immer $\mathrm{MCD}(a, b) \cdot \mathrm{mcm}(a, b) = a \cdot b$ wert, und in der Tat $12 \cdot 840 = 10\,080 = 84 \cdot 120$. Diese Gleichheit dient als schnelle Kontrolle.
:::

:::osservazione{#problemi-mcd-mcm titolo="Wann verwendet man den ggT und wann das kgV?"}
Der Wortlaut eines Problems gibt an, welche Zahl benötigt wird.

- **kgV** beantwortet Fragen zu wiederholten Ereignissen: Zwei Produkte, die alle $12$ und alle $18$ Tage, die heute zusammen geliefert werden, werden nach $\mathrm{mcm}(12, 18) = 36$ Tagen wieder zusammen geliefert.
- **ggT** beantwortet Fragen zu gleichmäßigen Teilen: $48$ Stifte und $36$ Stifte verteilen sich in gleichen Packungen, ohne Reste, höchstens in $\mathrm{MCD}(48, 36) = 12$ Packungen, jeweils mit $4$ Stiften und $3$ Stiften.

Die LCM von zwei Nennern ist auch der am wenigsten gemeinsame Nenner für die Zugabe von zwei Fraktionen.
:::

## Prozentsätze

:::definizione{#percentuale titolo="Prozentsatz"}
Ein **Prozentsatz** ist ein Bruch mit dem Nenner $100$: $p\%$ bedeutet $\dfrac{p}{100}$. Die Zahl $p\%$ von $N$ ist also
$$
\frac{p}{100} \cdot N .
$$
Eine Frage gibt zwei der drei Mengen, $p$, $N$, und der Teil $P = \dfrac{p}{100} \cdot N$, und fragt nach dem dritten.

- $15\%$ von $240$ ist $\dfrac{15}{100} \cdot 240 = 36$.
- $18$ ist $p\%$ von $72$, wo $p = \dfrac{18}{72} \cdot 100 = 25$.
- $30$ ist $12\%$ von $N = \dfrac{30 \cdot 100}{12} = 250$.

Einige Prozentsätze entsprechen einfachen Fraktionen, wie $50\% = \dfrac{1}{2}$, $25\% = \dfrac{1}{4}$, $20\% = \dfrac{1}{5}$ und $10\% = \dfrac{1}{10}$. Die Anerkennung dieser Werte ermöglicht es, sich Gedanken zu machen: $25\%$ von $360$ ist ein Viertel $360$, d.h $90$.
:::

:::teorema{#aumenti-e-sconti titolo="Erhöhungen und Rabatte mit dem Änderungsfaktor"}
Eine Erhöhung des Wertes von $V$ um $p\%$ bedeutet, dass er mit $1 + \dfrac{p}{100}$; eine Verringerung um $p\%$ bedeutet, eine Erhöhung um $1 - \dfrac{p}{100}$. Die Zahl, mit der der Wert multipliziert wird, wird als **Multiplizierer** bezeichnet. Die Regel gilt, weil der Wert $V$ Teil $\dfrac{p}{100} \cdot V$ hinzugefügt oder entfernt wird und $V$ gesammelt wird, $V \cdot \left(1 \pm \dfrac{p}{100}\right)$.

Ein Preis von $160$ Euro von $35\%$ wird $160 \cdot 0{,}65 = 104$ Euro, ein Preis von $250$ Euro erhöht um $8\%$ wird $250 \cdot 1{,}08 = 270$ Euro. Der Multiplikationsfaktor bewirkt, dass der Endwert mit nur einem Produkt erzielt wird.
:::

:::definizione{#variazione-percentuale titolo="Prozentuale Änderung"}
Wenn sich eine Menge von $V_1 > 0$ auf $V_2$ ändert, ist ihre Veränderung von **%**
$$
\frac{V_2 - V_1}{V_1} \cdot 100 .
$$
Es teilt sich immer durch den *anfangs* Wert. Die Veränderung ist positiv für eine Zunahme und negativ für eine Abnahme. Ein Umsatz, der von $80\,000$ auf $92\,000$ Euro steigt, steigt um $\dfrac{12\,000}{80\,000} \cdot 100 = 15\%$; ein Preis, der von $64$ auf $48$ Euro sinkt, sinkt um $\dfrac{16}{64} \cdot 100 = 25\%$.
:::

:::teorema{#variazioni-successive titolo="Aufeinanderfolgende prozentuale Änderungen"}
Wenn ein Wert zwei aufeinanderfolgenden Prozent Veränderungen unterzogen wird, multiplizieren Sie mit beiden Multiplikatoren, um den endgültigen Wert zu erhalten. Die zweite Änderung wird auf den bereits durch die erste Änderung geänderten Wert berechnet, so dass sich die Faktoren vervielfachen und die Prozentsätze nicht addieren. Zwei aufeinanderfolgende Rabatte von $20\%$ und $10\%$ geben den Faktor $0{,}8 \cdot 0{,}9 = 0{,}72$, d. h. einen Gesamtrabatt von $28\%$ und nicht von $30\%$.

::grafico{assi=0 uguale=1 poligoni="0,4 100,4 100,5.4 0,5.4;0,2 80,2 80,3.4 0,3.4;0,0 72,0 72,1.4 0,1.4" etichette="30,4.5,100 euro (Anfangspreis);25,2.5,80 euro (nach −20%);22,0.5,72 euro (nach −10%)" xmin=-5 xmax=110 ymin=-1 ymax=6.5 titolo="Ein Preis von $100$ Euro sinkt erst um $20\%$ und dann um $10\%$ auf $100 \cdot 0{,}8 \cdot 0{,}9 = 72$ Euro. Der Gesamtrabatt beträgt $28\%$"}

:::

:::attenzione
Eine Erhöhung und eine Verringerung des gleichen Prozentsatzes *nicht* werden ausgeglichen. Ein Preis von $100$ Euro erhöht um $20\%$ wird $120$ Euro, dann verringert um $20\%$ wird $120 \cdot 0{,}8 = 96$ Euro, weil die zweite $20\%$ wird auf $120$. Eine Erhöhung um $25\%$ und eine Verringerung um $20\%$ werden ausgeglichen, da $1{,}25 \cdot 0{,}8 = 1$.
:::

:::teorema{#valore-iniziale titolo="Den Ausgangswert bestimmen"}
Wenn der Endwert $V_f$ aus einem Anfangswert $V$ mit dem Multiplikationsfaktor $k$, d. h. $V_f = V \cdot k$, gewonnen wurde, dann
$$
V = \frac{V_f}{k} .
$$
Teilen Sie durch den Multiplikator, weil Division undös Multiplikation. Wenn Sie nach einem Rabatt von $20\%$ $72$ Euro zahlen, ist der erste Preis $\dfrac{72}{0{,}8} = 90$ Euro. Die $20\%$ zu $72$ Euro würde $86{,}40$ Euro geben, was falsch ist, weil der Rabatt auf $90$ Euro und nicht auf $72$ Euro berechnet worden war.
:::

:::osservazione{#punti-percentuali titolo="Prozentpunkte"}
Wenn eine Menge, die sich ändert, selbst ein Prozentsatz ist, wie z. B. ein Zinssatz oder ein Marktanteil, unterscheidet sich der Unterschied in **Prozentpunkte** von der prozentualen Veränderung. Wenn ein Zinssatz von $2{,}5\%$ auf $3\%$ erhöht wird, beträgt die Differenz $0{,}5$ Prozentpunkte, während die prozentuale Veränderung $\dfrac{3 - 2{,}5}{2{,}5} \cdot 100 = 20\%$ beträgt. Beide Antworten erscheinen oft unter den Entscheidungen.
:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#metodi-rapidi titolo="Schnelle Lösungsverfahren"}
Jede TIEC-Frage hat vier Möglichkeiten, und die durchschnittliche verfügbare Zeit beträgt etwa eine Minute. Viele Fragen in diesem Kapitel können ohne die vollständige Berechnung beantwortet werden.

- **Stima**: $19{,}8\%$ von $4012$ liegt bei $20\%$ von $4000$, das heißt $800$. Unter den Optionen ist in der Regel nur eine in der Nähe der Schätzung.
- **Ausschaltung der Optionen**: Ein ermäßigter Preis ist niedriger als der ursprüngliche Preis, die Anzahl der Elemente von $A \cap B$ darf weder $|A|$ noch $|B|$ überschreiten, die ggT teilt beide Zahlen und die kgV ist ein Vielfaches von beiden. Die Optionen, die diese Einschränkungen verletzen, werden sofort verworfen.
- **Auslösung von Werten**: Für eine Frage zum Betrag oder zu Ungleichung wird eine bequeme Zahl in den Optionen nachgewiesen. Für $|x + 1| \geq 3$ Wert $x = 0$ ist keine Lösung, weil $|0 + 1| = 1 < 3$, dann werden die Optionen, die sie enthalten, verworfen $x = 0$.
- **Dezimalkontrolle**: Ein produzierender Bruch wird im Verstand kontrolliert, da $\dfrac{4}{11} = 0{,}3636\ldots$ $0{,}\overline{36}$ bestätigt.
- **Größeregelung**: Gegen Kräfte wird $2^{10} = 1024 \approx 10^3$ verwendet, also $2^{30} \approx 10^9$.

Bei den Prozentsätzen verringert der **Multiplikator** Erhöhungen, Rabatte und Änderungen nach einem Produkt, und die Aufteilung nach demselben Faktor geht auf den ursprünglichen Wert zurück.
:::
