---
titolo: "Mengen, vollständige Induktion und elementare Funktionen"
sommario: "Die Sprache der Mengenlehre, die Zahlenmengen von N bis R, die vollständige Induktion, der binomische Lehrsatz und die elementaren Funktionen mit ihren Graphen bilden die Grundlagen der Analysis."
---

## Die Sprache der Mengenlehre

:::definizione{#insiemi titolo="Menge, Elementbeziehung und Inklusion"}
Eine **Sammlung** ist eine Sammlung von Objekten, die als **Elemente bezeichnet werden**. Das Schreiben $x \in A$ bedeutet, dass $x$ ein Element von $A$; $x \notin A$ bedeutet, dass es nicht. Eine Gruppe teilt sich auf, indem man Elemente wie $\{1, 2, 3\}$ auflistet oder die Eigenschaft angibt, die sie identifiziert: $\{x \in E : P(x)\}$ ist die Menge der Elemente von $E$, für die $P(x)$ wahr ist. Die leere Einheit $\emptyset$ ist die elementfreie Einheit.

$A \subseteq B$ ($A$ enthält $B$, oder $A$ ist ein **Teilmenge** von $B$) bedeutet, dass *alle* Element $A$ gehört auch zu $B$. Die Gleichheit zwischen den Sätzen ist gleichbedeutend mit **Doppeleingliederung**:
$$
A = B \iff
\begin{cases}
A \subseteq B \\[2pt]
B \subseteq A
\end{cases}
$$
Die gegenseitige Einbeziehung ist die Methode, die verwendet wird, um zu beweisen, dass zwei Sätze gleich sind: die beiden Einschlüsse werden *separat* verifiziert.

::venn{tipo="incluso" nomi="B,A" zone="ab" titolo="Bei $A \subseteq B$ gehört jedes Element von $A$ auch zu $B$"}

:::

:::esempio
$A = \{x \in \mathbb{R} : x^2 < 4\}$. Es ist $1 \in A$ weil $1^2 = 1 < 4$, und $3 \notin A$ weil $3^2 = 9 \geq 4$. Außerdem $\{0, 1\} \subseteq A$, weil beide Elemente die Bedingung $x^2 < 4$ erfüllen.
:::

:::attenzione
Symbole $\in$ und $\subseteq$ Bedeutungen haben **verschiedene**: $\in$ ein Element an ein Ganzes bindet, $\subseteq$ Bindet zwei Sätze. Für $A = \{1, 2\}$ sind die korrekten Aussagen $1 \in A$ und $\{1\} \subseteq A$; die Aussagen $1 \subseteq A$ und $\{1\} \in A$ sind **false**, weil $1$ kein Satz ist und $\{1\}$ nicht eines der beiden Elemente von $A$.
:::

## Mengenoperationen

:::definizione{#operazioni-tra-insiemi titolo="Vereinigung, Schnittmenge, Differenz und Komplement"}
Für $A$ und $B$ Teilmengen einer Umgebungsgesamtheit $E$:
$$
\begin{gathered}
A \cup B = \{x : x \in A \text{ oder } x \in B\}, \qquad
A \cap B = \{x : x \in A \text{ und } x \in B\}, \\[6pt]
A \setminus B = \{x : x \in A \text{ und } x \notin B\}, \qquad
A^{c} = E \setminus A .
\end{gathered}
$$
Das oder die Vereinigung *nicht* ist ausschließend. Die gemeinsamen Elemente von $A$ und $B$ Sie gehören zur Vereinigung. Wenn $A \cap B = \emptyset$, die Sätze werden **disjoint** genannt. Die Ergänzung hängt von der Umwelt $E$, bei Teilmengen $\mathbb{R}$, wenn nicht anders angegeben, beträgt die Umwelt $\mathbb{R}$. Die Operationen übersetzen die logischen Bindeglieder, daher ist der Lösungssatz eines Systems von Ungleichungen der **-Intersektion**der Lösungssätze der individuellen Ungleichungen, und die Lösungssatz einer Ungleichung, die durch Fälle gelöst wird, ist die**-Union** der Lösungen der Fälle.

::venn{tipo="disgiunti" titolo="Disjunkte Mengen mit $A \cap B = \emptyset$"}

::venn{ambiente="E" zone="u" universo=1 titolo="De Morgan’sches Gesetz $(A \cup B)^{c} = A^{c} \cap B^{c}$. Elemente außerhalb der Vereinigung liegen sowohl außerhalb von $A$ als auch außerhalb von $B$"}

::venn{ambiente="E" zone="a,b,u" universo=1 titolo="De Morgan’sches Gesetz $(A \cap B)^{c} = A^{c} \cup B^{c}$. Elemente außerhalb der Schnittmenge liegen außerhalb von $A$ oder außerhalb von $B$"}

::venn{tipo="tre" zone="ab,ac,abc" titolo="Distributivgesetz $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$"}

::venn{tipo="tre" zone="a,ab,ac,abc,bc" titolo="Distributivgesetz $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$"}

:::

:::esempio
$A = \{1, 2, 3, 4\}$ und $B = \{3, 4, 5\}$, Umgebung $E = \{1, 2, 3, 4, 5, 6\}$:
$$
A \cup B = \{1, 2, 3, 4, 5\}, \quad A \cap B = \{3, 4\}, \quad A \setminus B = \{1, 2\}, \quad B \setminus A = \{5\}, \quad A^{c} = \{5, 6\} .
$$

::venn{ambiente="E" zone="a,ab,b" elementi="a:1,2;ab:3,4;b:5;u:6" titolo="$A \cup B = \{1, 2, 3, 4, 5\}$"}

::venn{ambiente="E" zone="ab" elementi="a:1,2;ab:3,4;b:5;u:6" titolo="$A \cap B = \{3, 4\}$"}

::venn{ambiente="E" zone="a" elementi="a:1,2;ab:3,4;b:5;u:6" titolo="$A \setminus B = \{1, 2\}$"}

::venn{ambiente="E" zone="a,b" elementi="a:1,2;ab:3,4;b:5;u:6" titolo="Bei $(A \setminus B) \cup (B \setminus A) = \{1, 2, 5\}$ bilden die Elemente, die zu genau einer der beiden Mengen gehören, die symmetrische Differenz $A \,\triangle\, B$"}

::venn{ambiente="E" zone="b,u" elementi="a:1,2;ab:3,4;b:5;u:6" titolo="$A^{c} = E \setminus A = \{5, 6\}$"}

:::

:::definizione{#prodotto-cartesiano titolo="Kartesisches Produkt"}
Die **kartesisches Produkt** von $A$ und $B$ ist die Menge der bestellten Paare
$$
A \times B = \{(a, b) : a \in A,\ b \in B\} .
$$
In der Reihenfolge der Ordnung *Materie*, so im Allgemeinen $A \times B \neq B \times A$: für $A = \{1, 2\}$ und $B = \{0\}$ haben wir $A \times B = \{(1, 0), (2, 0)\}$ und $B \times A = \{(0, 1), (0, 2)\}$. Der Satz $\mathbb{R}^2 = \mathbb{R} \times \mathbb{R}$ ist die **Kartesische Ebene**: Die Graphen der Funktionen sind Teilmengen davon, daher ist das kartesische Produkt die Einstellung, in der Funktionen untersucht werden.
:::

## Zahlenmengen

:::definizione{#insiemi-numerici titolo="Die Zahlenmengen N, Z, Q, R"}
$$
\mathbb{N} = \{0, 1, 2, 3, \dots\}, \qquad
\mathbb{Z} = \{\dots, -2, -1, 0, 1, 2, \dots\}, \qquad
\mathbb{Q} = \left\{ \frac{m}{n} : m \in \mathbb{Z},\ n \in \mathbb{N},\ n \geq 1 \right\} .
$$
$\mathbb{R}$ ist der Satz von reellen Zahlen, die als endliche oder unendliche Dezimalerweiterungen dargestellt werden können; die rationalen sind *genau* diejenigen mit einer beendenden oder wiederholenden Dezimalerweiterung. Die engen Einschlüsse sind $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$ wert. Jede Erweiterung macht die Gleichungen, die vorher nicht waren: $x + 3 = 1$ hat nicht in $\mathbb{N}$ gelöst und hat sie in $\mathbb{Z}$; $2x = 1$ hat nicht in $\mathbb{Z}$ gelöst und hat sie in $\mathbb{Q}$; $x^2 = 2$ hat keine Lösung in $\mathbb{Q}$, wie das Theorem auf der Irrationalität von $\sqrt{2}$ zeigt, und hat es in $\mathbb{R}$. Reelle Zahlen, die nicht rational sind, werden **irrational**genannt. $\mathbb{Q}$ ist**dense** in $\mathbb{R}$: zwischen zwei verschiedenen reellen Zahlen gibt es immer eine rationale Zahl, und auch eine irrationale Zahl.
:::

::::teorema{#radice-di-due titolo="Irrationalität der Quadratwurzel aus 2"}
Es gibt keine rationale Zahl $x$, so dass $x^2 = 2$: die Zahl $\sqrt{2}$ ist **irrational**. Das Theorem zeigt, dass $\mathbb{Q}$ **Lücken** hat, da die Elementargeometrie bereits die Länge $\sqrt{2}$ als Diagonale des Quadrats mit der Seite $1$ erzeugt. Das gleiche Schema für absurd zeigt die Irrationalität von $\sqrt{3}$, $\sqrt{5}$, $\sqrt{6}$ und im Allgemeinen von $\sqrt{p}$ mit $p$ erste.

:::dimostrazione
Angenommen, **durch Widerspruch**, dass es eine rationale Zahl, deren Quadrat $2$ ist, und schreiben Sie es als Bruchteil in den niedrigsten Termen: $x = \dfrac{m}{n}$ mit $m$ und $n$ Ganzzahl ohne gemeinsame Teiler, $n \geq 1$. Von $\dfrac{m^2}{n^2} = 2$ folgt $m^2 = 2n^2$, dann $m^2$ ist gleich. Das Quadrat einer ungeraden Zahl ist ungerade, also ist es $m$ gleich: $m = 2k$ mit $k$ Ganzzahl. Ersetzen wird $4k^2 = 2n^2$, das heißt $n^2 = 2k^2$, so dass auch $n^2$ gleich ist und aus dem gleichen Grund $n$ gleich ist. Dann gilt $m$ und $n$ haben den gemeinsamen Teiler $2$, **widerlegt** die Annahme, dass der Anteil auf die kleinsten Glieder reduziert wird. Der absurde Beweis dafür, dass es so eine rationale Sache nicht gibt.
:::
::::

:::definizione{#assiomi-dei-reali titolo="Axiome der reellen Zahlen"}
Alle Eigenschaften von $\mathbb{R}$ folgen aus drei Gruppen von **Achsen**, die wir ohne Nachweis akzeptieren.

- **Operationsassimilen.** In $\mathbb{R}$ Summe und Produkt sind definiert. Die beiden Transaktionen sind assoziativ und wechselseitig, und es ist die Verteilungs-Eigenschaft $a\,(b + c) = a\,b + a\,c$ wert. Es gibt die neutralen Elemente $0$ und $1$, mit $0 \neq 1$, so dass $a + 0 = a$ und $a \cdot 1 = a$. Jede $a$ hat einen Gegenstück $-a$, mit $a + (-a) = 0$, und jede $a \neq 0$ hat einen Gegenstück $a^{-1}$, mit $a \cdot a^{-1} = 1$.
- **Ordnungs- räume.** In $\mathbb{R}$ ist der Bericht $\leq$ definiert. Für jedes Zahlenpaar ist es $a \leq b$ oder $b \leq a$, und wenn es beides wert ist, dann sind es $a = b$; $a \leq b$ und $b \leq c$ folgt $a \leq c$. Die Ordnung ist mit den Operationen kompatibel: von $a \leq b$ folgt $a + c \leq b + c$ für jeden $c$ und von $0 \leq a$ und $0 \leq b$ folgt $0 \leq a\,b$.
- **Füllstoff-Axiom.** Set $A$ und $B$ zwei nichtleere Teilmengen von $\mathbb{R}$ so groß, dass $a \leq b$ für jede $a \in A$ und $b \in B$. Dann gibt es mindestens eine reelle Zahl $c$, die man **trennendes Element** nennt, sodass
$$
a \leq c \leq b \qquad \text{für alle } a \in A \text{ und alle } b \in B .
$$

Von den ersten beiden Gruppen folgen die Regeln der wörtlichen Berechnung und der Ungleichung: zum Beispiel $a \cdot 0 = 0$, die Regel der Vorzeichen und der Wechsel zu einer Ungleichung multipliziert mit einer negativen Zahl. Auch $\mathbb{Q}$ erfüllt die Axiome der Operationen und der Ordnung, während *nicht* die Vollständigkeit Axiom erfüllt: Die Sätze $A = \{x \in \mathbb{Q} : x > 0,\ x^2 < 2\}$ und $B = \{x \in \mathbb{Q} : x > 0,\ x^2 > 2\}$ prüfen die Voraussetzung, und ihr einziges Trennelement ist $\sqrt{2}$, das nicht rational ist. Die Vollständigkeit zeigt, dass es einen höheren Extremismus gibt.
:::

## Intervalle

:::definizione{#intervalli titolo="Intervalle und ihre Schreibweise"}
Eine **Intervall** ist eine Teilmenge $I \subseteq \mathbb{R}$ mit dieser Eigenschaft: nahm zwei Punkte von $I$, *alle* reelle Zahl zwischen ihnen gehört zu $I$. Für $a < b$ Reale:
$$
\begin{gathered}
(a, b) = \{x : a < x < b\}, \qquad [a, b] = \{x : a \leq x \leq b\}, \\[6pt]
[a, b) = \{x : a \leq x < b\}, \qquad (a, b] = \{x : a < x \leq b\}, \\[6pt]
(a, +\infty) = \{x : x > a\}, \qquad (-\infty, b] = \{x : x \leq b\}, \qquad (-\infty, +\infty) = \mathbb{R} .
\end{gathered}
$$
Die runde Klammern schließen das äußerste aus, die Quadrate enthalten es; neben $+\infty$ und $-\infty$, die nicht reelle Zahlen sind, ist die Klammern *immer*rund. $[a, b]$ heißt**geschlossenes und beschränktes Intervall**, $(a, b)$ **geöffnetes Intervall**. Die Bereiche der elementaren Funktionen und die Sätze der Lösungen der Ungleichungen sind Intervalle oder Intervalle, so dass diese Notation in jeder Kurvendiskussion erscheint.
:::

:::esempio{titolo="Operationen mit Intervallen"}
$A = [0, 4)$ und $B = (2, 6]$:
$$
A \cup B = [0, 6], \qquad A \cap B = (2, 4), \qquad A \setminus B = [0, 2], \qquad A^{c} = (-\infty, 0) \cup [4, +\infty) .
$$
Die Ziffer $2$ gehört zu $A \setminus B$, da $2 \in A$ und $2 \notin B$, da $B$ ihr linkes Extrem ausschließt.
:::

## Obere und untere Schranken, Maximum und Minimum

:::definizione{#maggioranti-minoranti titolo="Obere Schranke, untere Schranke und beschränkte Menge"}
Sowohl $A \subseteq \mathbb{R}$ als auch nicht leer. Eine Zahl $M \in \mathbb{R}$ ist ein **Maximaler**von $A$, wenn $a \leq M$ für jeden $a \in A$; eine Zahl $m \in \mathbb{R}$ ist ein**minorisierend**, wenn $m \leq a$ für jeden $a \in A$. $A$ sich überlegen beschränkt, wenn er mindestens eine obere Schranke hat, unterlegen, wenn er mindestens eine untere Schranke hat, **limitiert** wenn er sowohl über- als auch unterdurchschnittlich beschränkt ist. Eine obere Grenzwert darf *nicht* zum Satz gehören: Die oberen Grenzwerte von $(0, 1)$ sind alle Zahlen in $[1, +\infty)$, und keine von ihnen liegt in $(0, 1)$. Wenn $M$ eine obere Schranke ist, ist jede größere Zahl als $M$ es, dann ist nützliche Information die kleinste der oberen Schranken: Diese Zahl, wenn sie existiert, ist das höhere Extrem.
:::

:::definizione{#massimo-minimo titolo="Maximum und Minimum"}
**max.** von $A$ ist ein größerer Teil, der *zugehörig* zur Menge ist:
$$
M = \max A \iff
\begin{cases}
M \in A \\[2pt]
a \leq M \quad \text{für alle } a \in A
\end{cases}
$$
Das **Minimum** wird analog mit den unteren Grenzwerte definiert. Das Maximum, wenn es existiert, ist **unique**: wenn $M_1$ und $M_2$ sind beide Maxima, dann $M_1 \leq M_2$, weil $M_2$ ist eine obere Grenzwert und $M_1 \in A$, und $M_2 \leq M_1$ aus dem gleichen Grund, so $M_1 = M_2$.
:::

:::esempio
$[0, 1]$ hat mindestens $0$ und höchstens $1$. Die Bandbreite $(0, 1)$ **nicht max**: Denn für jedes $x \in (0, 1)$ Punkt $\dfrac{x + 1}{2}$ gehört zu $(0, 1)$ wenn Sie älter sind als $x$, so dass kein Element der Menge ist ein größer. Aus demselben Grund hat $(0, 1)$ **kein Minimum**.
:::

## Supremum und Infimum

:::definizione{#sup-inf titolo="Supremum und Infimum"}
Sowohl $A \subseteq \mathbb{R}$ als auch nicht leer. Die**Supremum** von $A$, angegeben mit $\sup A$, ist das Minimum von der Menge der oberen Schranken von $A$;**Infimum** $\inf A$ ist die größte aller unteren Schranken. Wenn $A$ nicht überdurchschnittlich beschränkt ist, steht $\sup A = +\infty$; wenn nicht unterirdisch beschränkt, $\inf A = -\infty$. Wenn das Maximum existiert, dann $\sup A = \max A$; umgekehrt, wenn $\sup A \in A$, dann $\sup A$ ist das Maximum von $A$. Das Supremum existiert *even*, wenn das Maximum nicht existiert: $\sup\,(0, 1) = 1$ und $\inf\,(0, 1) = 0$, und keiner von ihnen gehört zum Intervall. Daher sind Sup und Inf die Werkzeuge, mit denen die Beschränktheit eines Ganzen und in den folgenden Kapiteln eine Funktion oder eine Folge beschrieben wird.
:::

::::teorema{#caratterizzazione-sup titolo="Epsilon-Charakterisierung von Supremum und Infimum"}
Sano $A \subseteq \mathbb{R}$ nicht leer und $L \in \mathbb{R}$. Dann $L = \sup A$ *wenn und nur wenn*
$$
\begin{cases}
a \leq L \quad \text{für alle } a \in A \\[4pt]
\text{für alle } \varepsilon > 0 \ \text{existiert ein } a \in A \ \text{mit } a > L - \varepsilon
\end{cases}
$$
Ebenso gilt für $\ell = \inf A$, wenn nur $\ell \leq a$ je $a \in A$ und $\varepsilon > 0$ $a \in A$ so groß ist, dass $a < \ell + \varepsilon$. Die erste Bedingung besagt, dass $L$ ist ein **obere Schranke**; die zweite, die, ging unter $L$ einer *egal* Menge $\varepsilon$, die Menge enthält ein Element über $L - \varepsilon$. Bei den Prüfungen wird die zweite Bedingung zu einer Ungleichung in der Variable, die die Elemente von $A$ beschreibt.

:::dimostrazione
Die zweite Bedingung besagt, dass für jede $\varepsilon > 0$, die Zahl $L - \varepsilon$ *nicht* ist ein größerer als $A$. Da jede Zahl von weniger als $L$ als $L - \varepsilon$ mit einem geeigneten $\varepsilon > 0$, die beiden Bedingungen zusammen entsprechen: $L$ ist ein größer als $A$ und keine Zahl kleiner als $L$ ist. Das bedeutet, dass $L$ die **am wenigsten obere Grenzwert**, das heißt $L = \sup A$ ist. Für die Infimume ist man mit unteren Schranken genauso eingestellt.
:::
::::

:::osservazione
Bei nicht beschränkten Sätzen nimmt die Charakterisierung eine andere Form an: $\sup A = +\infty$ bedeutet, dass es für jede $M > 0$ $a \in A$ mit $a > M$ gibt. Insbesondere $\sup \mathbb{N} = +\infty$, weil für jedes reelle $M$ eine natürliche Zahl mehr als $M$ (**Archimedean Eigentum** der reellen Zahlen) existiert. Dies ist bei fast allen Überprüfungen mit $\varepsilon$ zu tun, um sicherzustellen, dass es einen natürlichen $n > \dfrac{1}{\varepsilon}$.
:::

:::esempio{titolo="Nachweis mithilfe der Charakterisierung"}
$A = \left\{ \dfrac{1}{n} : n \in \mathbb{N},\ n \geq 1 \right\}$. Der Supremum ist $1$: $1 \in A$ und $\dfrac{1}{n} \leq 1$ für jeden $n \geq 1$, also ist $1$ der höchste, und der höchste ist der höchste Extrem. Das Infimum ist $0$: seit $\dfrac{1}{n} > 0$ für jeden $n$ ist die Zahl $0$ eine niedrigere Grenzwert; gegeben $\varepsilon > 0$, durch das **Archimedean Eigentum** gibt es eine natürliche Zahl $n > \dfrac{1}{\varepsilon}$, und für dieses $n$ haben wir $\dfrac{1}{n} < \varepsilon$. Die beiden Bedingungen das Konvergenzverhaltenisierung sind **zufrieden**, daher $\inf A = 0$. Seit $0 \notin A$ hat das Set **kein Minimum**.
:::

## Die Vollständigkeit von R

::::teorema{#completezza titolo="Vollständigkeit von R"}
Jede Teilmenge von $\mathbb{R}$ nicht leer und supermäßig beschränkt erlaubt **oberes Ende** in $\mathbb{R}$; jede nicht leere und unteren Teilmenge erlaubt Infimum. Diese Eigenschaft wird **Kompletez** genannt und ergibt sich aus der Vollständigkeitsachse der reellen Zahlen. Ich scheide $\mathbb{R}$ von $\mathbb{Q}$ aus und es ist die Voraussetzung, von der die Theorien der Existenz der Analyse abhängen: der Beweis des Nulltheorems, im Kapitel über Grenzwerte und Stetigkeit, baut die Null genau als das höchste Extrem eines Ganzen.

:::dimostrazione
Sowohl $A$ nicht leer und überdurchschnittlich beschränkt, und $B$ die Mehrheiten von $A$, die für Voraussetzungn ist nicht leer. Für die Definition der oberen Schranke gibt es $a \leq b$ für jede $a \in A$ und $b \in B$, also gibt es eine reelle $c$-Zahl, die $a \leq c \leq b$ für jede $a \in A$ und $b \in B$-Werte für das**Axiom der Vollständigkeit**. Die erste Ungleichung besagt, dass $c$ einen Überschuß von $A$, das heißt $c \in B$. Die zweite besagt, dass $c$ kleiner oder gleich jedes Element von $B$ ist. $c$ ist also der **minimum der oberen Schranken** von $A$, also $c = \sup A$. Wenn $A$ nicht leer und unterlegen ist, so liefert die gleiche Argumentation, die auf alle untere Schrankenn von $A$ und auf die Menge von $A$ angewandt wird, ein Trennelement, das das Maximum der unteren Schranken ist, nämlich $\inf A$.
:::
::::

:::richiamo{titolo="Vollständigkeitsaxiom"}
Wenn $A$ und $B$ nicht leere Teilmengen von $\mathbb{R}$ mit $a \leq b$ für alle $a \in A$ und alle $b \in B$, existiert $c \in \mathbb{R}$ so dass $a \leq c \leq b$ für alle $a \in A$ und alle $b \in B$.
:::

:::osservazione
In $\mathbb{Q}$ Vollständigkeit **nicht halten**. Sowohl $A = \{x \in \mathbb{Q} : x \geq 0,\ x^2 < 2\}$: ist nicht leer, weil $1 \in A$ und ist super beschränkt, weil $x \geq 2$ folgt $x^2 \geq 4 > 2$, so ist $2$ ein Überschuß. In $\mathbb{R}$ ist sein Supremum $\sqrt{2}$, das nicht rational ist. Unter den rationalen Zahlen, stattdessen, $A$ hat keine höhere Extrem. Jede rationale obere Grenzwert $L$ erfüllt $L > \sqrt{2}$: wenn $L < \sqrt{2}$, durch die **Densität** von $\mathbb{Q}$, es würde eine rationale $q$ mit $L < q < \sqrt{2}$, die zu $A$ gehören würde (es ist positiv, weil $q > L \geq 1$, da $L$ eine obere Grenzwert und $1 \in A$, und sein Quadrat ist weniger als $2$) und würde $L$ überschreiten; die Gleichheit $L = \sqrt{2}$ ist ausgeschlossen, weil $\sqrt{2} \notin \mathbb{Q}$. Wieder für die Dichte gibt es dann eine rationale $q'$ mit $\sqrt{2} < q' < L$, und $q'$ ist ein größerer $A$ kleiner als $L$, da jeder $x \in A$ erfüllt $x < \sqrt{2} < q'$. Somit ist keine rationale obere Grenzwert die geringste der rationalen oberen Grenzwerte und innerhalb von $\mathbb{Q}$, der Satz $A$ **hat kein Supremum**.
:::

## Das Prinzip der vollständigen Induktion

:::teorema{#induzione titolo="Prinzip der vollständigen Induktion"}
Sowohl $P(n)$ einen Satz, der von einer natürlichen Zahl $n$ und $n_0 \in \mathbb{N}$ abhängt. Wenn
$$
\begin{cases}
P(n_0) \ \text{ist wahr} \\[4pt]
\text{für alle } n \geq n_0, \ \text{falls } P(n) \ \text{wahr ist, dann gilt: } P(n+1) \ \text{ist wahr}
\end{cases}
$$
dann $P(n)$ ist wahr für *alle* $n \geq n_0$. Die erste Bedingung wird als **Basisfall**bezeichnet, die zweite als**Induktiver Schritt**; im Schritt wird die Aussage $P(n)$, die wahr angenommen wird, als **Induktive Voraussetzung** bezeichnet. Das Prinzip wird als Eigentum des gesamten $\mathbb{N}$ angenommen. Es dient dazu, Identitäten, Ungleichungen und dividible Eigenschaften zu demonstrieren, die von einem natürlichen Index abhängen, und jede Beweis durch Induktion wird an den gleichen beiden Punkten organisiert: Überprüfung der Basis und Überprüfung des Passes. Die ersten Anwendungen sind die Formel der Summe der ersten $n$ Natur und die Ungleichung von Bernoulli.
:::

:::attenzione
Der induktive Schritt *alone*reicht nicht aus: ohne den Basisfall**nichts kann abgeschlossen werden**. Für die Aussage $P(n)$: "$n \geq n + 1$" wird der Schritt verifiziert, weil das Hinzufügen von $1$ auf beiden Seiten von $n \geq n + 1$ $n + 1 \geq n + 2$ ergibt; der Grundfall ist **false** für jede Wahl von $n_0$, und in der Tat ist keine $P(n)$ wahr.
:::

## Die Summe der ersten n natürlichen Zahlen

::::teorema{#somma-dei-primi-n titolo="Summe der ersten n natürlichen Zahlen"}
Für jeden $n \geq 1$:
$$
1 + 2 + \cdots + n = \sum_{k=1}^{n} k = \frac{n(n+1)}{2} .
$$
Es ist das erste Beispiel für einen **proof by induction**, und die Formel erscheint wieder in der Berechnung von Summen und in dem Kapitel über Reihe. Zum Beispiel ist die Summe der ersten $100$ Natural $\dfrac{100 \cdot 101}{2} = 5050$ wert.

:::dimostrazione
Basis ($n = 1$): Die linke Seite ist $1$ und das zweite $\dfrac{1 \cdot 2}{2} = 1$, also ist $P(1)$ wahr. Schritt: $P(n)$, also $\displaystyle\sum_{k=1}^{n} k = \frac{n(n+1)}{2}$. Dann gilt
$$
\sum_{k=1}^{n+1} k
= \sum_{k=1}^{n} k + (n+1)
= \frac{n(n+1)}{2} + (n+1)
= (n+1)\left( \frac{n}{2} + 1 \right)
= \frac{(n+1)(n+2)}{2} ,
$$
das ist die Formel mit $n + 1$ anstelle von $n$. $P(n)$ impliziert $P(n+1)$ und, durch das **Prinzip der Induktion**, die Formel gilt für alle $n \geq 1$.
:::
::::

## Die Bernoulli-Ungleichung

::::teorema{#bernoulli titolo="Bernoulli-Ungleichung"}
Für jede reelle Zahl $x \geq -1$ und $n \in \mathbb{N}$:
$$
(1 + x)^n \geq 1 + nx .
$$
Die Ungleichung schätzt *von unten* eine Potenz mit einem Ausdruck ersten Grades in $n$, viel einfacher zu kontrollieren. Mit $x = 1$ gibt es $2^n \geq 1 + n$ für jeden $n$. Es wird in der Studie der geometrischen Reihenfolge und in der Konstruktion der Nummer $e$; siehe die Überprüfung der Sequenzen im Kapitel über Reihe.

:::dimostrazione
Es wird **vollständige Induktion** nach $n$, mit $x \geq -1$ Die Basis ($n = 0$): $(1 + x)^0 = 1$ und $1 + 0 \cdot x = 1$, so dass Ungleichung als Gleichheit überprüft wird. Schritt: $(1 + x)^n \geq 1 + nx$. Da $x \geq -1$, der Faktor $1 + x$ ist **nichtnegativ**, so multiplizieren die beiden Seiten der induktiven Voraussetzung mit $1 + x$ Vers *nicht* Ändern:
$$
(1 + x)^{n+1}
= (1 + x)^n (1 + x)
\geq (1 + nx)(1 + x)
= 1 + (n+1)x + nx^2
\geq 1 + (n+1)x ,
$$
$nx^2 \geq 0$. Durch das **Prinzip der Induktion** hält die Ungleichung für alle $n$. Die Voraussetzung $x \geq -1$ wird im **Schritt** verwendet: Sie garantiert, dass die Multiplikation durch $1 + x$ die Richtung der Ungleichung bewahrt.
:::
::::

## Die Fakultät

:::definizione{#fattoriale titolo="Fakultät"}
Für $n \geq 1$ ist das **faktorielle** von $n$ das Produkt der natürlichen Zahlen von $1$ bis $n$:
$$
n! = n \cdot (n-1) \cdots 2 \cdot 1, \qquad 0! = 1 .
$$
Die **Rekursive Formel** $(n+1)! = (n+1) \cdot n!$ gilt, und die Wahl $0! = 1$ macht es auch für $n = 0$ gültig, neben der Bedeutung der Formeln für binomiale Koeffizienten. Die ersten Werte sind $1! = 1$, $2! = 2$, $3! = 6$, $4! = 24$, $5! = 120$. Der Faktorial zählt die Möglichkeiten der Ordnung $n$ verschiedene Objekte und wächst *sehr schnell*: $10! = 3628800$. Bei den Berechnungen werden die Faktoren durch die rekursive Formel vereinfacht, z. B. $\dfrac{10!}{8!} = 10 \cdot 9 = 90$.
:::

## Binomialkoeffizienten

:::definizione{#coefficiente-binomiale titolo="Binomialkoeffizient"}
Für $n, k \in \mathbb{N}$ mit $0 \leq k \leq n$:
$$
\binom{n}{k} = \frac{n!}{k!\,(n-k)!} .
$$
Der binomiale Koeffizient **zählt die Teilmengen** mit $k$ Elementen einer Gruppe mit $n$ Elementen, daher ist er *immer* eine natürliche Zahl. In den Berechnungen ist es sinnvoll **die Faktoren zu vereinfachen**, bevor sie multipliziert werden:
$$
\binom{5}{2} = \frac{5!}{2!\,3!} = \frac{5 \cdot 4}{2} = 10 .
$$
:::

:::teorema{#proprieta-binomiali titolo="Eigenschaften der Binomialkoeffizienten"}
Für $0 \leq k \leq n$:
$$
\binom{n}{0} = \binom{n}{n} = 1, \qquad
\binom{n}{k} = \binom{n}{n-k}, \qquad
\binom{n}{k} + \binom{n}{k+1} = \binom{n+1}{k+1} \quad (k \leq n - 1).
$$
Die ersten beiden Eigenschaften folgen der Definition; insbesondere die zweite ist, weil Austausch $k$ mit $n - k$ den Nenner unverändert lassen $k!\,(n-k)!$. Der dritte ist die **Formel von Stifel** und es tritt ein Rückgang der beiden Brüche auf den gleichen Nenner $(k+1)!\,(n-k)!$. Pascals Regel erzeugt **Pascals Dreieck**, in dem jeder Koeffizient die Summe der beiden Koeffizienten über ihm ist, und sie tritt in den induktiven Schritt des Beweises des binomialen Theorems ein. Zum Beispiel $\dbinom{4}{1} + \dbinom{4}{2} = 4 + 6 = 10 = \dbinom{5}{2}$.
:::

## Der binomische Lehrsatz

:::teorema{#binomio-di-newton titolo="Binomischer Lehrsatz"}
Für jedes Paar von reellen Zahlen $a$ und $b$ und alle $n \in \mathbb{N}$:
$$
(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{\,n-k}\, b^{\,k}
= a^n + n\,a^{n-1}b + \binom{n}{2} a^{n-2}b^2 + \cdots + n\,a\,b^{n-1} + b^n .
$$
Für $n = 2$ und $n = 3$ die Formel gibt das Quadrat und den Würfel der Binome zurück. Der Beweis geht mit **induktion**auf $n$: im Schritt wird die Ausdehnung von $(a+b)^n$ mit $a + b$ multipliziert und wie Terme werden mit**Pascals Regel** gruppiert. Die Formel ermöglicht es, jede Macht eines Binomial zu erweitern und einen einzigen Term der Expansion zu bestimmen *ohne* die anderen zu berechnen: der Term, der $b^k$ enthält, ist $\dbinom{n}{k} a^{\,n-k} b^{\,k}$.
:::

:::esempio{titolo="Eine Potenz ausmultiplizieren"}
$$
(x + 2)^4
= \sum_{k=0}^{4} \binom{4}{k} x^{\,4-k}\, 2^{\,k}
= x^4 + 4 \cdot 2\,x^3 + 6 \cdot 4\,x^2 + 4 \cdot 8\,x + 16
= x^4 + 8x^3 + 24x^2 + 32x + 16 .
$$
Die binomialen Koeffizienten $1, 4, 6, 4, 1$ sind die Zeile $n = 4$ des Dreiecks **Pascal**; jeder von ihnen wird mit der entsprechenden Potenz von $2$ multipliziert.
:::

:::osservazione
Aus der Formel mit $a = b = 1$ folgen
$$
\sum_{k=0}^{n} \binom{n}{k} = 2^n ,
$$
dann eine Reihe von $n$ Elemente hat in allen $2^n$ **Teilmengen**, da $\dbinom{n}{k}$ n $k$ Elemente. Mit $a = 1$ und $b = -1$ Sie erhalten stattdessen $\displaystyle\sum_{k=0}^{n} (-1)^k \binom{n}{k} = 0$ für alle $n \geq 1$.
:::

## Funktionen, Definitionsmenge und Bildmenge

:::definizione{#funzione titolo="Funktion, Definitionsmenge, Zielmenge und Bildmenge"}
Eine Funktion $f : A \to B$ ist ein Gesetz, das mit jedem Element verbindet $x \in A$ *eins und eins* Element $f(x) \in B$. Insgesamt $A$ ist der **Definitionsmenge**, $B$ ist der **Codominium**;**Bildmenge** ist die Menge der Werte, die angenommen wurden;
$$
f(A) = \{ y \in B : y = f(x) \ \text{für ein}\ x \in A \} \subseteq B .
$$
Der **graph** von $f$ ist der Satz von Punkten $(x, f(x))$ der Ebene, da $x \in A$ variiert. Da jeder $x$ einem einzigen Wert entspricht, entspricht jede vertikale Linie $x = c$ mit $c \in A$ dem Graphen in *genau* einem Punkt. In diesem Kurs $A$ und $B$ sind Teilmengen von $\mathbb{R}$; Grenzwerte, Ableitungen und Vollkommenheiten sind für diese Funktionen definiert, daher Definitionsmenge, Bild und Grafik sind der Ausgangspunkt für jedes nächste Kapitel.
:::

:::esempio{titolo="Definitions- und Wertebereich von x²"}
$f(x) = x^2$ mit Definitionsmenge $\mathbb{R}$. Jeder Wert entspricht $x^2 \geq 0$; umgekehrt wird jeder $y \geq 0$ angenommen, weil $f(\sqrt{y}) = y$. Das Bild ist also $[0, +\infty)$. Das Diagramm ist eine **Parabel** mit Vertex am Ursprung.

::grafico{f="x^2" xmin=-3 xmax=3 ymin=-1 ymax=6 titolo="Die Funktion $y = x^2$ hat die Definitionsmenge $\mathbb{R}$ und die Bildmenge $[0, +\infty)$"}

:::

## Injektivität, Umkehrfunktion und Verkettung

:::definizione{#iniettiva-suriettiva titolo="Injektive, surjektive und bijektive Funktionen"}
$f : A \to B$

- **injektiv** wenn verschiedene Elemente unterschiedliche Bilder haben, d.h. wenn $f(x_1) = f(x_2)$ $x_1 = x_2$ impliziert;
- **surviviva** wenn das Bild mit dem Kodominium übereinstimmt, d. h. wenn jeder $y \in B$ $f(x)$ für einige $x \in A$;
- **bijektiv** wenn es injektive und kursiv ist, das heißt wenn alle $y \in B$ von einem und nur einem $x \in A$ stammen.

Auf dem Graphen wird die Injektivität mit **horizontalen Linien**gelesen: $f$ ist injektive, wenn jede Zeile $y = c$ höchstens in einem Punkt** dem Graphen entspricht. $f(x) = x^2$ auf $\mathbb{R}$ nimmt den gleichen Wert bei $1$ und bei $-1$, also auf $\mathbb{R}$ trifft die Linie $y = 1$ den Graphen in zwei Punkten; die Beschränkung auf $[0, +\infty)$ ist injektive. Die Inhibierbarkeit ist die Bedingung, die es erlaubt, die **Umkehrfunktion**.

::grafico{f="x^2;1" xmin=-3 xmax=3 ymin=-1 ymax=6 punti="-1,1,pieno;1,1,pieno" titolo="Die gestrichelte Gerade $y = 1$ schneidet die Parabel $y = x^2$ in den beiden Punkten mit den Abszissen $-1$ und $1$. Auf $\mathbb{R}$ ist die Funktion $x^2$ daher nicht injektiv"}

::grafico{f="x^2+0*sqrt(x);1" xmin=-3 xmax=3 ymin=-1 ymax=6 punti="1,1,pieno" titolo="Auf $[0, +\infty)$ eingeschränkt ist die Funktion $x^2$ injektiv. Die gestrichelte Gerade $y = 1$ schneidet den Graphen nur im Punkt $(1, 1)$"}

:::

:::definizione{#funzione-inversa titolo="Umkehrfunktion"}
Wenn $f : A \to B$ bijektiv ist, gibt es für jedes $y \in B$ ein und nur ein $x \in A$ mit $f(x) = y$; die **inverse Funktion** $f^{-1} : B \to A$ assoziiert $y$ mit diesem $x$. Valgono
$$
f^{-1}(f(x)) = x \ \text{für alle}\ x \in A, \qquad f(f^{-1}(y)) = y \ \text{für alle}\ y \in B .
$$
Der Punkt $(a, b)$ gehört zum Diagramm von $f$ *genau dann, wenn* $(b, a)$ gehört zum Diagramm von $f^{-1}$, dann die Grafik von $f^{-1}$ ist der **symmetrisch** des Diagramms von $f$ zur Bisektorin $y = x$. Wenn $f$ eingespritzt wird, aber die Kodomain größer ist als das Bild, **verengt man die Zielmenge** zum Bild und kehrt die so erhaltene Funktion um. Dieses Gebäude definiert die Wurzeln, den Logarithmus und die trigonometrischen Inversen dieses Kapitels.
:::

:::esempio{titolo="Umkehrfunktion einer linearen Funktion"}
$f(x) = 2x - 3$, von $\mathbb{R}$ zu $\mathbb{R}$. Die Gleichung $y = 2x - 3$ hat die einzigartige Lösung $x = \dfrac{y + 3}{2}$ für jeden $y$, also $f$ ist **bijektiv** und $f^{-1}(y) = \dfrac{y + 3}{2}$. Überprüfung: $f^{-1}(f(x)) = \dfrac{(2x - 3) + 3}{2} = x$.

::grafico{f="2*x-3;(x+3)/2;x" xmin=-5 xmax=6 ymin=-5 ymax=6 uguale=1 punti="0,-3,pieno,P;-3,0,pieno,P′" titolo="Die Graphen von $y = 2x - 3$ und ihrer Umkehrfunktion $y = \dfrac{x + 3}{2}$ (gestrichelt) sind zueinander symmetrisch bezüglich der roten Winkelhalbierenden $y = x$. Bei den Punkten $P = (0, -3)$ und $P' = (-3, 0)$ sind die Koordinaten vertauscht"}

:::

:::definizione{#composizione titolo="Verkettete Funktion"}
Bei $f : A \to \mathbb{R}$ und $g : B \to \mathbb{R}$ wird die **Composite-Funktion** $g \circ f$ durch $(g \circ f)(x) = g(f(x))$ definiert, auf der Definitionsmenge
$$
\{ x \in A : f(x) \in B \} .
$$
Zusammensetzung drückt komplizierte Funktionen aus, da **Ketten elementarer Funktionen**: $h(x) = \sqrt{x^2 + 1}$ das Verbundmaterial von $f(x) = x^2 + 1$ mit $g(y) = \sqrt{y}$ ist. Diese Interpretation führt zur Berechnung des natürlichen Bereichs und, im Kapitel über Ableitungen, der Kettenregel.
:::

:::attenzione
Die Zusammensetzung hängt von der **Reihenfolge** Faktoren. Mit $f(x) = x + 1$ und $g(x) = x^2$ es gilt $(g \circ f)(x) = (x + 1)^2$ und $(f \circ g)(x) = x^2 + 1$: in $x = 1$ Die Werte sind $4$ und $2$, also $g \circ f \neq f \circ g$.
:::

## Symmetrie, Periodizität, Monotonie und Beschränktheit

:::definizione{#pari-dispari titolo="Gerade und ungerade Funktionen"}
Sowohl $A$ symmetrisch zum Ursprung, dh $-x \in A$ pro $x \in A$. $f : A \to \mathbb{R}$ ist

- **sogar** wenn $f(-x) = f(x)$ für alle $x \in A$; das Diagramm ist symmetrisch in Bezug auf die $y$-Achse;
- **gleich** wenn $f(-x) = -f(x)$ für jeden $x \in A$; das Diagramm symmetrisch zum Ursprung ist.

Es sind $x^2$, $x^4$, $|x|$, $\cos x$; es sind ungerade $x$, $x^3$, $\sin x$, $\tan x$. Eine Symmetrie **halbiert die Arbeit**: In den Kurvendiskussionen wird $f$ durch $x \geq 0$ untersucht und die Grafik dargestellt.

::grafico{f="x^2;x^3" xmin=-2.5 xmax=2.5 ymin=-4 ymax=5 punti="-1.5,2.25;1.5,2.25;-1.5,-3.375;1.5,3.375" segmenti="-1.5,2.25,1.5,2.25;-1.5,-3.375,1.5,3.375" titolo="Die Funktion $y = x^2$ ist gerade und ihr Graph ist symmetrisch zur $y$-Achse. Die gestrichelt gezeichnete Funktion $y = x^3$ ist ungerade und ihr Graph ist punktsymmetrisch zum Ursprung"}

:::

:::definizione{#periodica titolo="Periodische Funktion"}
$f$ ist **periodisch** von $T > 0$, wenn für jeden $x$ Definitionsmenge, auch $x + T$ gehört zur Definitionsmenge und $f(x + T) = f(x)$. Die kleinste positive Zeit, wenn es existiert, ist die **Mindestzeitraum**. $\sin x$ und $\cos x$ mindestens einen Zeitraum haben $2\pi$; $\tan x$ mindestens $\pi$. Die Grafik wiederholt sich unter horizontaler Verschiebung um $T$, so dass die Untersuchung einer periodischen Funktion auf einem *single* Intervall der Länge $T$ erfolgt. Aus dem gleichen Grund trigonometrische Gleichungen haben **unendlich viele Lösungen**, mit einer ganzen Zahl $k$ aufgeführt.
:::

:::definizione{#monotona titolo="Monotone Funktion"}
$f$ ist **Zunahme**auf einem Satz $I$ der Definitionsmenge, wenn $x_1 < x_2$ bedeutet $f(x_1) \leq f(x_2)$,**streng erhöhen**, wenn es impliziert $f(x_1) < f(x_2)$; abnehmend und strikt abnehmend sind mit den entgegengesetzten Ungleichungen definiert. Eine streng monotone Funktion ist **injektiv**, da $x_1 < x_2$, abhängig von der monotonen Verse, $f(x_1) < f(x_2)$ oder $f(x_1) > f(x_2)$ folgt und in beiden Fällen $f(x_1) \neq f(x_2)$; so ist es auf seinem Bild umkehrbar; die umgekehrte ist streng monoton in der gleichen Verse. Eine streng wachsende Funktion auf die beiden Seiten der Ungleichung anwenden *Lagerung* Vers; eine streng monoton fallende Funktion anwenden *umgekehrt*. Diese Eigenschaft beruht auf den exponentiellen und logarithmischen Ungleichungen dieses Kapitels.
:::

:::definizione{#limitata titolo="Beschränkte Funktion"}
$f$ ist **bounded overside**, wenn es $M \in \mathbb{R}$ mit $f(x) \leq M$ für jede $x$ in der Definitionsmenge gibt, **bounded low**, wenn es $m \in \mathbb{R}$ mit $f(x) \geq m$ gibt, **bounded**, wenn beide Bedingungen halten, d.h. wenn $|f(x)| \leq C$ für eine Konstante $C$, $\sin x$ und $\cos x$ beschränkt sind, mit Werten in $[-1, 1]$; $x^2$ ist unterhalb und unbounded overside. Der Grenzwertn werden auf dem Bereich gelesen und erscheinen im Kapitel über Grenzwerte, im Theorem auf einer beschränkten Funktion mal eine unendliche, und im Extremwert Theorem.
:::

## Transformationen des Graphen

:::teorema{#trasformazioni-del-grafico titolo="Transformationen des Graphen"}
Aus dem Diagramm von $f$ für $k > 0$ und $a > 1$ ergeben sich folgende Diagramme:

- $f(x) + k$: vertikale Durchlässigkeit von $k$; $f(x) - k$: nach unten;
- $f(x - k)$: horizontale Durchlässigkeit nach rechts von $k$; $f(x + k)$: nach links;
- $a\,f(x)$: vertikale Ausdehnung des Faktors $a$; $\dfrac{f(x)}{a}$: vertikale Kompression;
- $f(a x)$: Horizontale Kompression des Faktors $a$; $f\!\left(\dfrac{x}{a}\right)$: Horizontale Erweiterung;
- $-f(x)$: Reflexion über die Achse $x$; $f(-x)$: Reflexion über die Achse $y$;
- $|f(x)|$: Der Teil der Grafik mit $f(x) \geq 0$ bleibt an seinem Platz, der Teil mit $f(x) < 0$ spiegelt sich über der Achse $x$;
- $f(|x|)$: Der Teil des Graphen mit $x \geq 0$ bleibt an seinem Platz und wird auch links von der $y$-Achse reflektiert; die erhaltene Funktion ist **even**.

Die Verifizierungen folgen aus der **Definition von Graph**: zum Beispiel $(x_0, y_0)$ gehört zum Graphen von $f$, wenn und nur, wenn $(x_0 + k, y_0)$ zum Graphen von $f(x - k)$ gehört. Mit diesen Regeln wird das Diagramm vieler Funktionen von den **Elementardiagramme**, *ohne* eine vollständige Kurvendiskussion.

::grafico{f="x^2;(x-2)^2;x^2+1" xmin=-3 xmax=5 ymin=-1 ymax=7 titolo="Ausgehend von $y = x^2$ entsteht der gestrichelte Graph von $y = (x - 2)^2$ durch Verschiebung um $2$ nach rechts, der rote Graph von $y = x^2 + 1$ durch Verschiebung um $1$ nach oben"}

::grafico{f="exp(x);exp(-x);-exp(x)" xmin=-3 xmax=3 ymin=-5 ymax=5 titolo="Ausgehend von $y = e^x$ entsteht der gestrichelte Graph von $y = e^{-x}$ durch Spiegelung an der $y$-Achse, der rote Graph von $y = -e^x$ durch Spiegelung an der $x$-Achse"}

::grafico{f="x^2-2*abs(x);x^2-2*x" xmin=-3.5 xmax=3.5 ymin=-2 ymax=5 titolo="Der Graph von $y = x^2 - 2|x|$ entsteht aus dem gestrichelten Graphen von $y = x^2 - 2x$, indem man den Teil für $x \geq 0$ beibehält und sein Spiegelbild an der $y$-Achse ergänzt"}

:::

:::esempio{titolo="Vom Graphen von x² zum Graphen von |x² − 1|"}
Von $x^2$ wird auf $x^2 - 1$ mit **Vertikale Übertragung** nach unten $1$; da $x^2 - 1 < 0$ für $-1 < x < 1$, am **Betrag** über der Achse reflektiert $x$ der Bogen zwischen $-1$ und $1$ Und überlässt den Rest seiner Stelle.

::grafico{f="abs(x^2-1)" xmin=-3 xmax=3 ymin=-1 ymax=4 titolo="Beim Graphen von $y = |x^2 - 1|$ wird der Bogen für $-1 < x < 1$ an der $x$-Achse nach oben gespiegelt"}

:::

## Potenzen und Wurzeln

:::definizione{#potenze titolo="Potenzen mit natürlichen und negativen ganzzahligen Exponenten"}
Für $n \in \mathbb{N}$, $n \geq 1$ hat die Power $f(x) = x^n$ Definitionsmenge $\mathbb{R}$.

- $n$ sogar: **even** Funktion, Bereich $[0, +\infty)$, streng absinkend auf $(-\infty, 0]$ und streng zu erhöhen auf $[0, +\infty)$.
- $n$ ungerade: **odd** Funktion, Bereich $\mathbb{R}$, streng erhöht auf $\mathbb{R}$.

Für einen negativen Integer Exponenten setzen wir $x^{-n} = \dfrac{1}{x^n}$, mit Definitionsmenge $\mathbb{R} \setminus \{0\}$. Der Referenzfall ist $x^{-1} = \dfrac{1}{x}$: ungerade Funktion, eng monoton fallend auf $(-\infty, 0)$ und $(0, +\infty)$, mit Bild $\mathbb{R} \setminus \{0\}$. Polynome und rationale Funktionen werden mit Summen und Quotienten dieser Potenzen aufgebaut, daher werden ihre Diagramme in allen Beispielen des Kurses verwendet.

::grafico{f="x^3" xmin=-2.5 xmax=2.5 ymin=-6 ymax=6 titolo="Die Funktion $y = x^3$ ist ungerade und streng monoton wachsend mit Bildmenge $\mathbb{R}$"}

::grafico{f="1/x" xmin=-4 xmax=4 ymin=-4 ymax=4 asintoti="x=0;y=0" titolo="Der Graph von $y = \dfrac{1}{x}$ nähert sich den Geraden $x = 0$ und $y = 0$"}

:::

:::definizione{#radici titolo="Wurzeln und Potenzen mit rationalen Exponenten"}
Für $n$ gleich $x^n$ Potenz beschränkt auf $[0, +\infty)$ ist streng mit Bild $[0, +\infty)$, so ist es **invertiert**: die umgekehrte ist die **Wurzel** $n$-sechs $\sqrt[n]{x} : [0, +\infty) \to [0, +\infty)$, streng wachsende. Bei $n$ ungeraden ist die Potenz $x^n$ auf allen $\mathbb{R}$ streng monoton steigend, so dass die Wurzel $n$-ste auf $\mathbb{R}$ definiert ist; z.B. $\sqrt[3]{-8} = -2$. Für $x > 0$, $m \in \mathbb{Z}$ und $n \geq 1$ wird die
$$
x^{\frac{m}{n}} = \sqrt[n]{x^m} ,
$$
in Übereinstimmung mit den Eigenschaften der Potenzen. Die Grafik von $\sqrt{x}$ ist die Reflexion über den Bisektor $y = x$ des Zweigs mit $x \geq 0$ der Parabel $y = x^2$, da die beiden Funktionen jeweils die **inverse** des anderen sind.

::grafico{f="sqrt(x)" xmin=-1 xmax=9 ymin=-1 ymax=4 titolo="Bei $y = \sqrt{x}$ sind Definitionsmenge und Bildmenge beide gleich $[0, +\infty)$"}

:::

:::attenzione
Für einen geraden Index gibt die Wurzel einer Potenz den **Betrag** der Basis zurück: $\sqrt{x^2} = |x|$. Für $x = -3$ ist es $\sqrt{(-3)^2} = \sqrt{9} = 3 = |-3|$, während die Basis $-3$ wert ist.
:::

## Exponentialfunktion und Logarithmus

:::definizione{#esponenziale titolo="Exponentialfunktion"}
Für $a > 0$, $a \neq 1$, **Exponentialfunktion** $f(x) = a^x$ hat Definitionsmenge $\mathbb{R}$ und Bild $(0, +\infty)$; insbesondere $a^x > 0$ für *alle* $x$. Die Eigenschaften der Potenzen sind gültig:
$$
a^{x+y} = a^x\, a^y, \qquad a^{x-y} = \frac{a^x}{a^y}, \qquad (a^x)^y = a^{x y}, \qquad a^0 = 1 .
$$
Für $a > 1$ ist die Funktion **streng angestiegen**, für $0 < a < 1$ ist sie **streng abfallen**. Da $a^x = \left(\dfrac{1}{a}\right)^{-x}$ die Diagramme für die gegenseitigen Grundlagen symmetrisch zur Achse $y$ sind. Die am häufigsten verwendete Basis für die Analyse ist die Nummer $e = 2{,}71828\ldots$; das Verhalten an den Enden der Definitionsmenge und die Standardgrenzen, die $e$ betreffen, sind im Kapitel über Grenzwerte zu finden.

::grafico{f="exp(x)" xmin=-3 xmax=3 ymin=-1 ymax=8 asintoti="y=0" titolo="Die Funktion $y = e^x$ hat die Bildmenge $(0, +\infty)$ und ist streng monoton wachsend"}

:::

:::definizione{#logaritmo titolo="Logarithmus und Basiswechsel"}
Für $a > 0$, $a \neq 1$ ist die exponentielle $a^x$ streng monoton mit dem Bereich $(0, +\infty)$, also ist sie **ververtbar**: die inverse ist der **logarithm** bis Basis $a$,
$$
y = \log_a x \iff a^y = x \qquad (x > 0) .
$$
Der Logarithmus hat Definitionsmenge $(0, +\infty)$ und Bereich $\mathbb{R}$; er steigt für $a > 1$ und für $0 < a < 1$ streng ab. Von den Eigenschaften des Exponentials folgen, für $x, y > 0$ und $\alpha \in \mathbb{R}$:
$$
\log_a (x y) = \log_a x + \log_a y, \qquad \log_a \frac{x}{y} = \log_a x - \log_a y, \qquad \log_a x^{\alpha} = \alpha \log_a x ,
$$
mit $\log_a 1 = 0$ und $\log_a a = 1$. Die **Grundwechsel** für $b > 0$, $b \neq 1$, ist
$$
\log_a x = \frac{\log_b x}{\log_b a} ,
$$
und wird durch Anwendung von $\log_b$ auf die Identität $a^{\log_a x} = x$, da $\log_b\!\left(a^{\log_a x}\right) = \log_a x \cdot \log_b a$. Der Logarithmus zur Basis $e$ wird mit $\ln x$ angegeben; dank des Basiswechsels wird jeder Logarithmus auf diesen Wert zurückgesetzt. Das Diagramm von $\log_a x$ ist symmetrisch zu dem von $a^x$ gegenüber der Bisesteller $y = x$.

::grafico{f="log(x)" xmin=-1 xmax=8 ymin=-3 ymax=3 asintoti="x=0" titolo="Die Funktion $y = \ln x$ hat die Definitionsmenge $(0, +\infty)$ und die Bildmenge $\mathbb{R}$"}

:::

:::attenzione
Identität $\log_a x^{\alpha} = \alpha \log_a x$ erfordert $x > 0$. Für einen gleichmäßigen Exponenten und eine negative Basis verwendet die korrekte Aussage den **Betrag**, $\log_a x^2 = 2 \log_a |x|$ für $x \neq 0$: mit $x = -2$ haben wir $\log_2 x^2 = \log_2 4 = 2$, während $\log_2(-2)$ *nicht* definiert ist.
:::

## Trigonometrische Funktionen und ihre Umkehrfunktionen

:::definizione{#trigonometriche titolo="Sinus, Kosinus und Tangens"}
Auf dem Kreis, der im Ursprungskreis mit Radius $1$ zentriert ist, hat der Punkt, der durch Drehen durch einen Winkel $x$ erreicht wird, gemessen in Radianten ab $(1, 0)$ gegen den Uhrzeigersinn, Koordinaten $(\cos x, \sin x)$. Die beiden Funktionen haben Definitionsmenge $\mathbb{R}$, Bereich $[-1, 1]$ und fundamentale Periode $2\pi$; $\sin x$ ist **odd**und $\cos x$ ist**even**. Der **Tangente** ist
$$
\tan x = \frac{\sin x}{\cos x} ,
$$
mit Definitionsmenge $x \neq \dfrac{\pi}{2} + k\pi$ ($k \in \mathbb{Z}$), Bereich $\mathbb{R}$, fundamentale Periode $\pi$; es ist seltsam. Erhebliche Werte:
$$
\begin{array}{c|ccccc}
x & 0 & \dfrac{\pi}{6} & \dfrac{\pi}{4} & \dfrac{\pi}{3} & \dfrac{\pi}{2} \\[8pt]
\hline
\sin x & 0 & \dfrac{1}{2} & \dfrac{\sqrt{2}}{2} & \dfrac{\sqrt{3}}{2} & 1 \\[10pt]
\cos x & 1 & \dfrac{\sqrt{3}}{2} & \dfrac{\sqrt{2}}{2} & \dfrac{1}{2} & 0 \\[10pt]
\tan x & 0 & \dfrac{\sqrt{3}}{3} & 1 & \sqrt{3} & \text{n. def.}
\end{array}
$$
Diese Werte ermöglichen es, zusammen mit den Symmetrien und der Periodizität, die Lösungen der trigonometrischen Gleichungen der Übungen in geschlossener Form zu schreiben.

::grafico{f="sin(x)" xmin=-7 xmax=7 ymin=-1.5 ymax=1.5 titolo="Die Funktion $y = \sin x$ ist periodisch mit der Periode $2\pi$ und der Bildmenge $[-1, 1]$"}

:::

:::teorema{#identita-trigonometriche titolo="Wichtige Identitäten"}
Für jeden $x, y \in \mathbb{R}$:
$$
\sin^2 x + \cos^2 x = 1 ,
$$
das das **Theorem von Pythagora** auf dem einheitlichen Umfang ist. **Zusatzformeln**:
$$
\sin(x + y) = \sin x \cos y + \cos x \sin y, \qquad
\cos(x + y) = \cos x \cos y - \sin x \sin y .
$$
Mit $y = x$ erhält man die **Doppelwinkelformeln**:
$$
\sin 2x = 2 \sin x \cos x, \qquad
\cos 2x = \cos^2 x - \sin^2 x = 2\cos^2 x - 1 = 1 - 2\sin^2 x .
$$
Die grundlegende Identität und die Doppelwinkelformeln reduzieren viele trigonometrische Gleichungen auf eine *single* unbekannte Funktion, wie in den bearbeiteten Beispielen dieses Themas.
:::

:::definizione{#inverse-trigonometriche titolo="Arkussinus, Arkuskosinus und Arkustangens"}
Die trigonometrischen Funktionen sind periodisch, so dass sie nach einer **Restriktion** in ein Intervall von strenger Monotonizität umgedreht werden.

- $\sin x$ auf $\left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$ beschränkt ist streng mit Bild $[-1, 1]$; umgekehrt ist $\arcsin : [-1, 1] \to \left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$, streng wachsend und ungerade.
- $\cos x$ beschränkt auf $[0, \pi]$ ist streng monoton fallend mit Bild $[-1, 1]$; die umgekehrte ist $\arccos : [-1, 1] \to [0, \pi]$, strstreng monoton fallend.
- $\tan x$ beschränkt auf $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$ ist streng mit Bild $\mathbb{R}$; die umgekehrte ist $\arctan : \mathbb{R} \to \left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$, streng wachsende und ungerade.

Nach Definition $\arcsin m$ ist die**Einzeln** Winkel in $\left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$ mit einem Sinusbereich von $m$; mit diesen Ecken werden die Lösungen der Trigonometrie Gleichungen geschrieben. Der auf allen $\mathbb{R}$ definierte und beschränkte Arktangent wird in den Beispielen der Kapitel über Grenzwerte und Ableitungen wiedergegeben.

::grafico{f="atan(x)" xmin=-6 xmax=6 ymin=-2 ymax=2 asintoti="y=1.5708;y=-1.5708" titolo="Der Graph von $y = \arctan x$ nähert sich den Geraden $y = \dfrac{\pi}{2}$ und $y = -\dfrac{\pi}{2}$"}

:::

:::definizione{#iperboliche titolo="Hyperbelfunktionen"}
Hyperbolische Sinus und Kosinus sind definiert aus dem exponentiellen:
$$
\sinh x = \frac{e^x - e^{-x}}{2}, \qquad \cosh x = \frac{e^x + e^{-x}}{2}, \qquad \tanh x = \frac{\sinh x}{\cosh x} .
$$
Alle drei haben Definitionsmenge $\mathbb{R}$. $\sinh x$ ist **odd**, mit einem Bereich $\mathbb{R}$, $\cosh x$ ist **even**, mit einem Bereich $[1, +\infty)$ und einem Mindestwert $\cosh 0 = 1$. Grundlegende Identität:
$$
\cosh^2 x - \sinh^2 x = 1 ,
$$
das geschieht, indem man die Quadrate weiterentwickelt: $\cosh^2 x - \sinh^2 x = \dfrac{e^{2x} + 2 + e^{-2x}}{4} - \dfrac{e^{2x} - 2 + e^{-2x}}{4} = 1$. Die Nummer $(\cosh t, \sinh t)$ gehört daher zur **Hyperbola** $x^2 - y^2 = 1$, daher der Name. Hyperbolic Funktionen erscheinen in den Stammfunktionen einiger irrationaler Funktionen, im Kapitel über die Integralfunktionen.

::grafico{f="(exp(x)+exp(-x))/2" xmin=-3 xmax=3 ymin=-1 ymax=6 titolo="Die Funktion $y = \cosh x$ ist gerade und hat die Bildmenge $[1, +\infty)$"}

:::

## Maximaler Definitionsbereich

:::definizione{#dominio-naturale titolo="Maximaler Definitionsbereich"}
Wenn eine Funktion durch einen einzigen analytischen Ausdruck gegeben wird, ist die **maximale Definitionsmenge** der Satz von reellen Zahlen, für die jede Operation im Ausdruck definiert ist. Die Bedingungen für:

- ein Nenner ist anders als $0$;
- Das Argument einer Indexwurzel von $0$;
- Das Argument eines Logarithmus ist größer als $0$;
- Das Argument des Tangens unterscheidet sich von $\dfrac{\pi}{2} + k\pi$;
- Das Argument von $\arcsin$ und $\arccos$ gehört zu $[-1, 1]$;
- In $f(x)^{g(x)}$ ist Basis $f(x)$ größer als $0$.

Die Bedingungen müssen *alle* an derselben Stelle halten, daher werden sie in einem **System** gesammelt und die Definitionsmenge ist ihre Lösung. Die maximale Definitionsmenge ist der **erste Schritt** bei der Analyse von Funktionen und der Berechnung von Limits.
:::

:::esempio{titolo="Definitionsmenge bei Logarithmus und Wurzel"}
$f(x) = \dfrac{\ln(x - 1)}{\sqrt{4 - x^2}}$. Der Logarithmus erfordert positives Argument; die Wurzel erscheint am Nenner, also ist sein Argument größer *eng* von $0$:
$$
\begin{cases}
x - 1 > 0 \\[4pt]
4 - x^2 > 0
\end{cases}
\qquad\text{also}\qquad
\begin{cases}
x > 1 \\[4pt]
-2 < x < 2
\end{cases}
$$
$D = (1, 2)$.
:::

## Elementare Gleichungen und Ungleichungen

:::teorema{#equazioni-esponenziali-logaritmiche titolo="Exponentialgleichungen und -ungleichungen sowie logarithmische Gleichungen und Ungleichungen"}
Für $a > 0$, $a \neq 1$, die Gleichung $a^x = b$ Lösung *genau dann, wenn* $b > 0$, weil das Bild der Exponential ist $(0, +\infty)$In diesem Fall wird der**einzige Lösung** ist $x = \log_a b$, für die**Injektivität**. Für Ungleichungen wird **strikte Monotonizität** angewendet:

- wenn $a > 1$, dann $a^{f(x)} > a^{g(x)} \iff f(x) > g(x)$;
- Wenn $0 < a < 1$, dann $a^{f(x)} > a^{g(x)} \iff f(x) < g(x)$.

Für Logarithmen werden die **domain Bedingungen** zum Vergleich der Argumente hinzugefügt, die ein **System** bilden: für $a > 1$,
$$
\log_a f(x) > \log_a g(x)
\iff
\begin{cases}
f(x) > g(x) \\[4pt]
g(x) > 0
\end{cases}
$$
wobei die Bedingung $f(x) > 0$ von den anderen beiden erfüllt wird. Für $0 < a < 1$ ist die Richtung des Vergleichs zwischen den Argumenten **umgekehrt** und die zu verhängende Definitionsmengenbedingung wird die auf $f$:
$$
\log_a f(x) > \log_a g(x)
\iff
\begin{cases}
f(x) < g(x) \\[4pt]
f(x) > 0
\end{cases}
$$
Und in diesem Fall folgt $g(x) > 0$ den beiden anderen. Diese Kriterien verringern jede exponentielle oder logarithmische elementare Ungleichung auf eine algebraische Ungleichung.
:::

:::esempio
$2^x \geq 8$. Da $8 = 2^3$ und $2$ mehr als $1$ sind, entspricht die Ungleichung $x \geq 3$. Mit einer Basis kleiner $1$: von $\left(\dfrac{1}{2}\right)^{x} \geq 8 = \left(\dfrac{1}{2}\right)^{-3}$, da die Basis *weniger* als $1$ ist, folgt die $x \leq -3$.
:::

:::teorema{#equazioni-trigonometriche titolo="Elementare trigonometrische Gleichungen"}
Gleichungen $\sin x = m$ und $\cos x = m$ Lösungs- lösung *nur* für $m \in [-1, 1]$, weil das Bild von Sinus und Kosinus ist $[-1, 1]$. In diesem Fall mit $k \in \mathbb{Z}$:

- $\sin x = m$ hat Lösungen $x = \arcsin m + 2k\pi$ oder $x = \pi - \arcsin m + 2k\pi$;
- $\cos x = m$ hat Lösungen $x = \arccos m + 2k\pi$ oder $x = -\arccos m + 2k\pi$;
- $\tan x = m$ für jeden $m \in \mathbb{R}$. Es hat $x = \arctan m + k\pi$ Lösungen.

Die Formeln folgen aus den **Symmetrien**und der**Periodealität**: auf dem Einheitskreis sind die Punkte mit der Ordination $m$ *zwei*in jeder Runde, mit den Winkeln $\arcsin m$ und $\pi - \arcsin m$; die Punkte mit der Abscissa $m$ haben**Gegenseitige** Winkel. Die allgemeineren Gleichungen gehen auf diese Formen mit den wichtigsten Identitäten zurück, wie in den Übungen.
:::

:::esempio
$\cos x = \dfrac{1}{2}$. Da $\arccos \dfrac{1}{2} = \dfrac{\pi}{3}$ Lösungen $x = \dfrac{\pi}{3} + 2k\pi$ oder $x = -\dfrac{\pi}{3} + 2k\pi$ mit $k \in \mathbb{Z}$ Lösungen sind.
:::
