---
titolo: Elementare Logik
sommario: Was ist eine Aussage? Wie verknüpft man Aussagen, wie negiert man Aussagen mit Quantoren und wie baut man einen mathematischen Beweis auf?
---

## Aussagen

:::definizione{#proposizioni titolo="Aussage"}
Eine **Aussage** ist ein Satz, dem sich *genau einer* der beiden Wahrheitswerte „wahr“ oder „falsch“ zuordnen lässt. Wir bezeichnen Aussagen mit Buchstaben wie $p$, $q$ und $r$. Beispiele für Aussagen sind eine Gleichung zwischen zwei Zahlen und ein mathematischer Satz.

- „$7$ ist eine Primzahl“ ist eine wahre Aussage.
- „$2 + 2 = 5$“ ist eine falsche Aussage.
- „$x + 1 = 3$“ enthält eine Variable. Erst wenn wir für $x$ einen Wert einsetzen, erhalten wir eine Aussage. Einen solchen Ausdruck nennt man **Aussageform** oder **Prädikat** und schreibt dafür $p(x)$. Auch mithilfe von Quantoren lassen sich Prädikate in Aussagen umwandeln.
:::

:::attenzione
Ein Prädikat mit einer freien Variablen, der kein Wert zugewiesen wurde, ist *keine* Aussage. Die Ungleichung „$x^2 > 4$“ ist für $x = 3$ wahr, denn $9 > 4$. Für $x = 1$ ist sie falsch, denn $1 < 4$. Ein Wahrheitswert ergibt sich also erst, wenn wir für $x$ einen Wert einsetzen oder die Variable durch einen Quantor binden. Auch „$100$ ist eine große Zahl“ ist keine Aussage, weil das Wort *groß* hier keine mathematisch präzise Bedeutung hat.
:::

## Logische Verknüpfungen

Mit logischen Verknüpfungen, auch Junktoren genannt, bilden wir aus gegebenen Aussagen neue Aussagen. Der Wahrheitswert der zusammengesetzten Aussage hängt nur von den Wahrheitswerten ihrer Bestandteile ab. Die Wahrheitstafeln zeigen diesen Zusammenhang. Dabei steht W für wahr und F für falsch.

:::definizione{#negazione titolo="Negation"}
Die **Negation** einer Aussage $p$ schreiben wir als $\lnot p$ („nicht $p$“). Sie ist wahr, wenn $p$ falsch ist, und falsch, wenn $p$ wahr ist.
$$
\begin{array}{c|c}
p & \lnot p \\
\hline
\text{W} & \text{F} \\
\text{F} & \text{W}
\end{array}
$$
Die Negation von „$7$ ist eine Primzahl“ lautet „$7$ ist keine Primzahl“. Eine doppelte Negation hebt sich auf. Daher hat $\lnot(\lnot p)$ dieselbe Wahrheitstafel wie $p$. Negationen spielen bei Gegenbeispielen und Widerspruchsbeweisen eine wichtige Rolle.
:::

:::definizione{#congiunzione-disgiunzione titolo="Konjunktion und Disjunktion"}
Die **Konjunktion** $p \land q$ („$p$ und $q$“) ist genau dann wahr, wenn $p$ und $q$ *beide* wahr sind. Die **Disjunktion** $p \lor q$ („$p$ oder $q$“) ist genau dann wahr, wenn *mindestens eine* der Aussagen $p$ und $q$ wahr ist. Das schließt den Fall ein, dass beide wahr sind.
$$
\begin{array}{c|c|c|c}
p & q & p \land q & p \lor q \\
\hline
\text{W} & \text{W} & \text{W} & \text{W} \\
\text{W} & \text{F} & \text{F} & \text{W} \\
\text{F} & \text{W} & \text{F} & \text{W} \\
\text{F} & \text{F} & \text{F} & \text{F}
\end{array}
$$
Für $x = 2$ ist die Aussage „$x > 0 \land x > 3$“ falsch, weil die zweite Teilaussage falsch ist. Die Aussage „$x > 0 \lor x > 3$“ ist wahr, weil die erste Teilaussage wahr ist.

Die **Erfüllungsmenge** eines Prädikats $p(x)$ ist die Menge aller Werte von $x$, für die $p(x)$ wahr ist. Die Erfüllungsmenge von „$x > 3$“ besteht beispielsweise aus allen Zahlen, die größer als $3$ sind. In den Abbildungen bezeichnen $P$ und $Q$ die Erfüllungsmengen von $p(x)$ und $q(x)$.

::venn{zone="ab" nomi="P,Q" universo=1 titolo="$P$ und $Q$ sind die Erfüllungsmengen von $p(x)$ und $q(x)$. Die Konjunktion $p \land q$ gilt genau auf der Schnittmenge $P \cap Q$"}

::venn{zone="a,ab,b" nomi="P,Q" universo=1 titolo="Die Disjunktion $p \lor q$ gilt auf der gesamten Vereinigungsmenge $P \cup Q$, also auch in der Schnittmenge"}

:::

:::osservazione
In der Mathematik ist das „oder“ **inklusiv**. Die Disjunktion $p \lor q$ ist auch dann wahr, wenn $p$ und $q$ gleichzeitig wahr sind. So ist die Aussage „$6$ ist gerade oder $6$ ist durch $3$ teilbar“ wahr, denn hier treffen sogar beide Teilaussagen zu.
:::

:::esempio{titolo="Wahrheitstafel einer zusammengesetzten Aussage"}
Die Wahrheitstafel für $(p \lor q) \land \lnot p$ erstellen wir spaltenweise. Zuerst bestimmen wir die Wahrheitswerte von $p \lor q$ und $\lnot p$, dann die ihrer Konjunktion.
$$
\begin{array}{c|c|c|c|c}
p & q & p \lor q & \lnot p & (p \lor q) \land \lnot p \\
\hline
\text{W} & \text{W} & \text{W} & \text{F} & \text{F} \\
\text{W} & \text{F} & \text{W} & \text{F} & \text{F} \\
\text{F} & \text{W} & \text{W} & \text{W} & \text{W} \\
\text{F} & \text{F} & \text{F} & \text{W} & \text{F}
\end{array}
$$
Nur in der dritten Zeile ist die Aussage wahr, also genau dann, wenn $p$ falsch und $q$ wahr ist. Sie hat daher dieselbe Wahrheitstafel wie $\lnot p \land q$. Auf dieser Äquivalenz beruht das Ausschlussverfahren. Ist „$p$ oder $q$“ wahr und $p$ falsch, so muss $q$ wahr sein. Zum Beispiel folgt aus „$x = 1$ oder $x = 4$“ und $x \neq 1$, dass $x = 4$ gilt.
:::

::::teorema{#leggi-di-de-morgan titolo="De Morgansche Gesetze"}
$$
\lnot (p \land q) \equiv \lnot p \lor \lnot q,
\qquad
\lnot (p \lor q) \equiv \lnot p \land \lnot q .
$$
Das Zeichen $\equiv$ bedeutet, dass die beiden Aussagen **dieselbe Wahrheitstafel** haben. Beim Negieren vertauscht man „und“ und „oder“ und negiert jede Teilaussage. Das ist zum Beispiel nützlich, wenn man eine Bedingung negiert, die aus zwei Ungleichungen besteht. Die Gesetze lassen sich durch einen zeilenweisen Vergleich der Wahrheitstafeln überprüfen.

::venn{zone="a,b,u" nomi="P,Q" titolo="$\lnot(p \land q)$ gilt im Komplement von $P \cap Q$, also außerhalb von $P$ oder außerhalb von $Q$. Das ist die Erfüllungsmenge von $\lnot p \lor \lnot q$"}

::venn{zone="u" nomi="P,Q" titolo="$\lnot(p \lor q)$ gilt im Komplement von $P \cup Q$, also außerhalb von $P$ und zugleich außerhalb von $Q$. Das ist die Erfüllungsmenge von $\lnot p \land \lnot q$"}

:::dimostrazione
Wir vergleichen die Wahrheitswerte Zeile für Zeile. Für das erste Gesetz erhalten wir folgende Wahrheitstafel.
$$
\begin{array}{c|c|c|c|c|c|c}
p & q & p \land q & \lnot (p \land q) & \lnot p & \lnot q & \lnot p \lor \lnot q \\
\hline
\text{W} & \text{W} & \text{W} & \text{F} & \text{F} & \text{F} & \text{F} \\
\text{W} & \text{F} & \text{F} & \text{W} & \text{F} & \text{W} & \text{W} \\
\text{F} & \text{W} & \text{F} & \text{W} & \text{W} & \text{F} & \text{W} \\
\text{F} & \text{F} & \text{F} & \text{W} & \text{W} & \text{W} & \text{W}
\end{array}
$$
Die Spalten für $\lnot (p \land q)$ und $\lnot p \lor \lnot q$ stimmen in allen vier Zeilen überein. Die Aussagen sind also äquivalent.

Für das zweite Gesetz wenden wir das erste auf die Aussagen $\lnot p$ und $\lnot q$ an. So erhalten wir $\lnot (\lnot p \land \lnot q) \equiv \lnot \lnot p \lor \lnot \lnot q$. Da sich die doppelte Negation aufhebt, gilt $\lnot (\lnot p \land \lnot q) \equiv p \lor q$. Negieren wir beide Seiten, ergibt sich $\lnot p \land \lnot q \equiv \lnot (p \lor q)$.
:::

::::

:::esempio{titolo="Eine Konjunktion negieren"}
Die Negation von „$x > 0$ und $x < 5$“ lautet „$x \leq 0$ oder $x \geq 5$“. Nach den **de Morganschen Gesetzen** ist die Negation einer Konjunktion die Disjunktion der beiden negierten Teilaussagen. Die Negation von $x > 0$ lautet $x \leq 0$, die von $x < 5$ lautet $x \geq 5$. Damit ergibt sich $x \leq 0 \lor x \geq 5$.
:::

:::esempio{titolo="Eine Disjunktion negieren"}
Die Negation von „$x < -1$ oder $x > 1$“ lautet „$x \geq -1$ und $x \leq 1$“, also $-1 \leq x \leq 1$. Nach dem zweiten **de Morganschen Gesetz** ist die Negation einer Disjunktion die Konjunktion der beiden negierten Teilaussagen. Die Disjunktion $x < -1 \lor x > 1$ beschreibt die Lösungen der Ungleichung $x^2 > 1$. Ihre Negation beschreibt daher die Lösungen von $x^2 \leq 1$.

::grafico{f="x^2;1" xmin=-3 xmax=3 ymin=-1 ymax=6 area="1;x^2;-1;1" punti="-1,1,pieno;1,1,pieno" legenda="y = x^2;y = 1" titolo="Für $-1 \leq x \leq 1$ liegt der Graph von $y = x^2$ unterhalb der Geraden $y = 1$ oder schneidet sie an den Intervallgrenzen. Dieses Intervall ist die Erfüllungsmenge der Negation von $x < -1 \lor x > 1$"}

:::

:::attenzione
Die Negation von „$x > 0$ und $x < 5$“ lautet *nicht* „$x \leq 0$ und $x \geq 5$“. Eine Aussage und ihre Negation haben immer entgegengesetzte Wahrheitswerte. Ist eine der beiden falsch, muss die andere wahr sein. Für $x = 7$ ist das hier nicht der Fall.

- „$x > 0$ und $x < 5$“ ist falsch, denn $7 < 5$ ist falsch.
- „$x \leq 0$ und $x \geq 5$“ ist ebenfalls falsch, denn $7 \leq 0$ ist falsch.

Beide Aussagen sind falsch, also ist die zweite keine Negation der ersten. Die richtige Negation lautet „$x \leq 0$ oder $x \geq 5$“. Sie ist für $x = 7$ **wahr**, denn $7 \geq 5$ gilt.
:::

## Implikation

:::definizione{#implicazione titolo="Implikation"}
Bei der **Implikation** $p \Rightarrow q$ („wenn $p$, dann $q$“) ist $p$ die **Voraussetzung** und $q$ die **Folgerung**. Die Implikation ist in *genau einem* Fall falsch, nämlich wenn $p$ wahr und $q$ falsch ist.
$$
\begin{array}{c|c|c}
p & q & p \Rightarrow q \\
\hline
\text{W} & \text{W} & \text{W} \\
\text{W} & \text{F} & \text{F} \\
\text{F} & \text{W} & \text{W} \\
\text{F} & \text{F} & \text{W}
\end{array}
$$
Ist $p$ falsch, so ist die Implikation unabhängig vom Wahrheitswert von $q$ **wahr**. Sie verlangt nämlich *nur* bei wahrer Voraussetzung, dass auch die Folgerung wahr ist. So gilt „Wenn $x > 3$, dann $x > 1$“ für jede reelle Zahl $x$. Für $x = 0$ ist die Voraussetzung falsch und die Implikation trotzdem wahr. Mathematische Sätze lassen sich in dieser Form ausdrücken. Die Wahrheitstafel zeigt daher, wie wir solche Sätze anwenden dürfen.

::venn{tipo="incluso" zone="ab" nomi="Q,P" universo=1 titolo="$p(x) \Rightarrow q(x)$ gilt für jedes $x$. Die Erfüllungsmenge $P$ der Voraussetzung ist in der Erfüllungsmenge $Q$ der Folgerung enthalten"}

:::

::::teorema{#negazione-dell-implicazione titolo="Negation einer Implikation"}
$$
\lnot (p \Rightarrow q) \equiv p \land \lnot q .
$$
Eine Implikation ist nur dann falsch, wenn die Voraussetzung wahr und die Folgerung falsch ist. Ihre Negation beschreibt genau diesen Fall und ist somit eine **Konjunktion**. Um „Wenn $x > 1$, dann $x^2 > 4$“ zu widerlegen, genügt ein Wert, für den $x > 1$ und $x^2 \leq 4$ gelten. Ein Beispiel ist $x = \dfrac{3}{2}$, denn dann gilt $x^2 = \dfrac{9}{4} \leq 4$.

:::dimostrazione
Wir vergleichen die Wahrheitswerte der beiden Aussagen.
$$
\begin{array}{c|c|c|c|c|c}
p & q & p \Rightarrow q & \lnot (p \Rightarrow q) & \lnot q & p \land \lnot q \\
\hline
\text{W} & \text{W} & \text{W} & \text{F} & \text{F} & \text{F} \\
\text{W} & \text{F} & \text{F} & \text{W} & \text{W} & \text{W} \\
\text{F} & \text{W} & \text{W} & \text{F} & \text{F} & \text{F} \\
\text{F} & \text{F} & \text{W} & \text{F} & \text{W} & \text{F}
\end{array}
$$
Die Spalte für $\lnot (p \Rightarrow q)$ entsteht, indem wir die Wahrheitswerte der Implikation umkehren. Nur in der zweiten Zeile steht W. Auch $p \land \lnot q$ ist nur in der zweiten Zeile wahr, weil nur dort $p$ wahr und $q$ falsch ist. Die beiden Spalten stimmen überein, also sind die Aussagen äquivalent.
:::

::::

:::osservazione
Aus derselben Tabelle folgt $p \Rightarrow q \equiv \lnot p \lor q$, denn beide Aussagen sind genau dann falsch, wenn $p$ wahr und $q$ falsch ist. Wenden wir das zweite de Morgansche Gesetz auf $\lnot p \lor q$ an, erhalten wir erneut die Negation der Implikation. Es gilt $\lnot (\lnot p \lor q) \equiv \lnot \lnot p \land \lnot q \equiv p \land \lnot q$. Zum Beispiel ist „Wenn $x > 3$, dann $x > 1$“ gleichbedeutend mit „$x \leq 3$ oder $x > 1$“. Diese Aussage gilt für jede reelle Zahl $x$.
:::

:::definizione{#inversa-contronominale titolo="Umkehrung und Kontraposition"}
Zu einer Implikation $p \Rightarrow q$ gehören zwei weitere Implikationen.

- Die **Umkehrung** lautet $q \Rightarrow p$. Man vertauscht Voraussetzung und Folgerung.
- Die **Kontraposition** lautet $\lnot q \Rightarrow \lnot p$. Man vertauscht Voraussetzung und Folgerung und negiert beide.

Die Kontraposition ist zur ursprünglichen Implikation **äquivalent**. Es gilt $p \Rightarrow q \equiv \lnot q \Rightarrow \lnot p$, denn die beiden Wahrheitstafeln stimmen überein. Die Umkehrung hat dagegen eine *andere* Wahrheitstafel und kann auch dann falsch sein, wenn die ursprüngliche Implikation wahr ist. Die Äquivalenz mit der Kontraposition bildet die Grundlage des Beweises durch Kontraposition.
:::

:::esempio
Die Implikation „Wenn $n$ ein Vielfaches von $4$ ist, dann ist $n$ gerade“ ist wahr. Damit ist auch ihre Kontraposition wahr. Sie lautet „Wenn $n$ ungerade ist, dann ist $n$ kein Vielfaches von $4$“. Die Umkehrung „Wenn $n$ gerade ist, dann ist $n$ ein Vielfaches von $4$“ ist **falsch**. Die Zahl $n = 6$ ist gerade, aber aus $6 = 4 \cdot 1 + 2$ folgt, dass der Rest $2$ bei der Division durch $4$ bleibt.

::venn{tipo="incluso" nomi="Gerade Zahlen,M" zone="ab" elementi="a:2,6,10;ab:4,8,12;u:1,3,5" titolo="Die Menge $M$ der Vielfachen von $4$ ist in der Menge der geraden Zahlen enthalten. Eine ungerade Zahl ist daher kein Vielfaches von $4$. Die Zahlen $2$, $6$ und $10$ sind gerade, aber keine Vielfachen von $4$"}

:::

:::attenzione
Sind $p \Rightarrow q$ und $q$ wahr, so folgt daraus *nicht*, dass auch $p$ wahr ist. Die Implikation „Wenn $x > 2$, dann $x^2 > 4$“ ist wahr. Für $x = -3$ ist die Folgerung $x^2 > 4$ wahr, die Voraussetzung $x > 2$ aber falsch.
:::

:::attenzione
Die Aussage $\lnot p \Rightarrow \lnot q$ entsteht, indem man Voraussetzung und Folgerung negiert, *ohne* sie zu vertauschen. Sie ist *nicht* äquivalent zu $p \Rightarrow q$. Die Implikation „Wenn $n$ ein Vielfaches von $4$ ist, dann ist $n$ gerade“ ist wahr. Die Aussage „Wenn $n$ kein Vielfaches von $4$ ist, dann ist $n$ ungerade“ ist falsch, denn $n = 6$ ist kein Vielfaches von $4$ und trotzdem gerade. Die Aussage $\lnot p \Rightarrow \lnot q$ ist die Kontraposition der Umkehrung $q \Rightarrow p$ und hat daher dieselbe Wahrheitstafel wie die Umkehrung.
:::

## Notwendige und hinreichende Bedingungen

:::definizione{#necessaria-sufficiente titolo="Notwendige und hinreichende Bedingungen"}
Ist die Implikation $p \Rightarrow q$ wahr, so gilt Folgendes.

- $p$ ist eine **hinreichende Bedingung** für $q$. Es *genügt*, dass $p$ wahr ist, um die Wahrheit von $q$ zu garantieren.
- $q$ ist eine **notwendige Bedingung** für $p$. Ist $q$ falsch, so ist auch $p$ falsch. Das folgt aus der Kontraposition $\lnot q \Rightarrow \lnot p$. Also kann $p$ *nur dann* wahr sein, *wenn* $q$ wahr ist.

Gelten sowohl $p \Rightarrow q$ als auch $q \Rightarrow p$, so schreibt man $p \Leftrightarrow q$ („$p$ genau dann, wenn $q$“). Jede der beiden Aussagen ist dann eine **notwendige und hinreichende Bedingung** für die andere. In einem mathematischen Satz ist die Voraussetzung eine hinreichende Bedingung für die Behauptung. Bei der Anwendung des Satzes muss man darauf achten, welche Richtung der Implikation bewiesen wurde.
:::

:::esempio
Für eine natürliche Zahl $n$ ist die Teilbarkeit durch $4$ *hinreichend* dafür, dass sie gerade ist, denn jedes Vielfache von $4$ ist gerade. Umgekehrt ist es für die Teilbarkeit durch $4$ *notwendig*, dass die Zahl gerade ist. Eine gerade Zahl ist aber nicht unbedingt durch $4$ teilbar. So ist $n = 6$ gerade und lässt bei der Division den Rest $2$, wenn der Divisor $4$ ist. Für reelle Zahlen gilt $x = 2 \Leftrightarrow x^3 = 8$, denn die Kubikfunktion nimmt jeden reellen Wert genau einmal an. Jede Gleichung ist also notwendig und hinreichend für die andere.
:::

:::esempio{titolo="Bedingungen in Form von Ungleichungen"}
Für reelles $x$ vergleichen wir „$x^2 < 4$“ und „$x < 2$“. Die Ungleichung $x^2 < 4$ gilt genau für $-2 < x < 2$. Jeder dieser Werte erfüllt $x < 2$, also gilt $x^2 < 4 \Rightarrow x < 2$. Die Umkehrung ist falsch, denn $x = -3$ erfüllt $x < 2$, aber für diesen Wert gilt $x^2 = 9 \geq 4$. Somit ist „$x^2 < 4$“ **hinreichend, aber nicht notwendig** für „$x < 2$“. Umgekehrt ist „$x < 2$“ **notwendig, aber nicht hinreichend** für „$x^2 < 4$“.

::grafico{f="x^2;4" xmin=-4 xmax=4 ymin=-1 ymax=10 area="4;x^2;-2;2" punti="-2,4,pieno;2,4,pieno;-3,9,pieno" segmenti="-3,0,-3,9" legenda="y = x^2;y = 4" titolo="Für $-2 < x < 2$ liegt der Graph von $y = x^2$ unterhalb der Geraden $y = 4$. Der Wert $x = -3$ erfüllt $x < 2$, obwohl $x^2 = 9$ gilt"}

:::

:::osservazione
„$p$ nur dann, wenn $q$“ bedeutet $p \Rightarrow q$. Damit ist $q$ eine notwendige Bedingung für $p$. Die Aussage „Eine ganze Zahl ist nur dann ein Vielfaches von $6$, wenn sie gerade ist“ ist wahr, denn $6k = 2 \cdot 3k$. Die Aussage „Eine ganze Zahl ist nur dann gerade, wenn sie ein Vielfaches von $6$ ist“ ist falsch, denn $4$ ist gerade und kein Vielfaches von $6$. In „$p$ genau dann, wenn $q$“ steckt beides. Der Teil „wenn $q$“ steht für $q \Rightarrow p$ und der Teil „nur dann, wenn $q$“ für $p \Rightarrow q$.
:::

## Quantoren

:::definizione{#quantificatori titolo="Allquantor und Existenzquantor"}
Ein Prädikat $p(x)$ wird zu einer Aussage, wenn wir die Variable durch einen Quantor binden.

- $\forall x \in A : p(x)$ („Für jedes $x$ aus $A$ gilt $p(x)$“) ist genau dann wahr, wenn $p(x)$ für *alle* Elemente von $A$ gilt.
- $\exists x \in A : p(x)$ („Es gibt mindestens ein $x$ aus $A$, für das $p(x)$ gilt“) ist genau dann wahr, wenn $p(x)$ für *mindestens ein* Element von $A$ gilt.

Das Zeichen $\in$ liest man als „ist Element von“. Die Menge $A$ enthält alle Werte, die die Variable $x$ annehmen darf. Mit $\mathbb{R}$ bezeichnen wir die Menge der reellen Zahlen und mit $\mathbb{N}$ die Menge der natürlichen Zahlen $0, 1, 2, \dots$.

Für den Beweis einer Allaussage braucht man ein Argument, das für jedes Element gilt. Ein einziges **Gegenbeispiel** genügt, um sie zu widerlegen. Zum Beweis einer Existenzaussage reicht es, ein Element anzugeben, das das Prädikat erfüllt.
:::

:::esempio
Die Aussage „$\forall x \in \mathbb{R} : x^2 \geq 0$“ ist **wahr**, weil das Quadrat jeder reellen Zahl größer oder gleich null ist. Die Aussage „$\forall x \in \mathbb{R} : x^2 > 0$“ ist **falsch**, denn für $x = 0$ gilt $x^2 = 0$. Somit ist $x = 0$ ein Gegenbeispiel. Die Aussage „$\exists x \in \mathbb{R} : x^2 = 2$“ ist wahr, weil $x = \sqrt{2}$ die Gleichung erfüllt.

::grafico{f="x^2;2" xmin=-3 xmax=3 ymin=-1 ymax=5 punti="0,0,pieno;1.4142,2,pieno;-1.4142,2,pieno" etichette="0.2,-0.6,x = 0;1.6,1.5,x = √2;-2.35,1.5,x = −√2" titolo="Der Graph von $y = x^2$ liegt oberhalb der $x$-Achse, außer an der Stelle $x = 0$. Diese Stelle liefert das Gegenbeispiel zu $x^2 > 0$. Die Gerade $y = 2$ schneidet den Graphen bei $x = \sqrt{2}$ und $x = -\sqrt{2}$"}

:::

:::esempio{titolo="Die Rolle der Grundmenge"}
Für $A = \{1, 2, 3, 4\}$ ist die Aussage „$\forall x \in A : x^2 \leq 16$“ wahr. Die Quadrate der Elemente von $A$ sind $1$, $4$, $9$ und $16$. Sie sind alle kleiner oder gleich $16$. Die Aussage „$\exists x \in A : x^2 = 8$“ ist falsch, denn keines der vier Quadrate ist gleich $8$. Dagegen ist „$\exists x \in \mathbb{R} : x^2 = 8$“ wahr, weil für $x = 2\sqrt{2}$ die Gleichung $x^2 = 4 \cdot 2 = 8$ gilt. Die Grundmenge, aus der wir die Werte der Variablen wählen, ist also Teil der Aussage. Ändert sich die Grundmenge, kann sich auch der Wahrheitswert ändern.
:::

:::teorema{#negazione-dei-quantificatori titolo="Negation von Aussagen mit Quantoren"}
$$
\lnot \bigl( \forall x \in A : p(x) \bigr) \equiv \exists x \in A : \lnot p(x),
\qquad
\lnot \bigl( \exists x \in A : p(x) \bigr) \equiv \forall x \in A : \lnot p(x) .
$$
Beim Negieren **vertauscht** man $\forall$ und $\exists$ und **negiert das Prädikat**. Bei mehreren Quantoren geht man von außen nach innen vor. Jeden Allquantor ersetzt man durch einen Existenzquantor und umgekehrt. Am Ende negiert man das Prädikat. Diese Regel ist in der Analysis besonders wichtig. Grenzwertdefinitionen enthalten mehrere aufeinanderfolgende Quantoren. Viele Beweise und Überprüfungen beginnen damit, eine solche Aussage zu negieren.
:::

:::attenzione
Bei der Negation einer Allaussage muss man auch den Quantor wechseln. Die Aussage „$\forall x \in \mathbb{R} : x^2 > 0$“ ist falsch, denn für $x = 0$ gilt $x^2 = 0$. Ihre Negation lautet „$\exists x \in \mathbb{R} : x^2 \leq 0$“. Sie ist wahr, wie der Wert $x = 0$ zeigt. Negiert man nur das Prädikat, erhält man „$\forall x \in \mathbb{R} : x^2 \leq 0$“. Auch diese Aussage ist falsch, denn für $x = 1$ gilt $x^2 = 1 > 0$. Da beide Aussagen falsch sind, ist die eine *nicht* die Negation der anderen. Eine Aussage und ihre Negation haben immer entgegengesetzte Wahrheitswerte.
:::

:::esempio{titolo="Eine Aussage mit zwei Quantoren negieren"}
Die Aussage „$\forall x \in \mathbb{R} \ \exists y \in \mathbb{R} : y > x$“ ist wahr, denn zu jedem $x$ liefert $y = x + 1$ eine Zahl, für die $y > x$ gilt. Ihre Negation „$\exists x \in \mathbb{R} \ \forall y \in \mathbb{R} : y \leq x$“ besagt, dass es eine reelle Zahl gibt, die größer oder gleich jeder reellen Zahl ist. Als Negation einer wahren Aussage ist sie **falsch**.
:::

:::osservazione
Die *Reihenfolge* der Quantoren **ändert die Bedeutung**. Die Aussage „$\forall x \ \exists y : y > x$“ ist über den reellen Zahlen wahr, weil $y$ von $x$ abhängen darf. Dagegen ist „$\exists y \ \forall x : y > x$“ falsch. Hier müsste ein und dasselbe $y$ größer sein als alle $x$, also auch größer als $y$ selbst.
:::

## Beweismethoden

Mit den folgenden drei Methoden lässt sich eine Implikation $p \Rightarrow q$ auf unterschiedlichen Wegen beweisen.

:::definizione{#dimostrazione-diretta titolo="Direkter Beweis"}
Man nimmt an, dass die Voraussetzung $p$ wahr ist, und gelangt über eine **Kette von Schlussfolgerungen** zur Behauptung $q$. So sind die meisten Beweise und ausgearbeiteten Lösungen aufgebaut. Jeder Schritt folgt aus dem, was bereits feststeht.
:::

:::esempio{titolo="Die Summe zweier gerader Zahlen ist gerade"}
Nach Voraussetzung sind $m$ und $n$ gerade. Wir können also $m = 2a$ und $n = 2b$ schreiben, wobei $a$ und $b$ ganze Zahlen sind. Dann gilt
$$
m + n = 2a + 2b = 2(a + b) .
$$
Die Summe ist das Doppelte der ganzen Zahl $a + b$ und damit **gerade**.
:::

:::attenzione
Bei einer Allaussage über unendlich viele Zahlen genügt es *nicht*, endlich viele Beispiele zu überprüfen. Der Ausdruck $n^2 + n + 41$ liefert für jede natürliche Zahl $n$ von $0$ bis $39$ eine Primzahl. Für $n = 40$ erhalten wir dagegen
$$
40^2 + 40 + 41 = 40 \cdot (40 + 1) + 41 = 41 \cdot 40 + 41 = 41^2 = 1681 ,
$$
also keine Primzahl. Die Aussage „$\forall n \in \mathbb{N} : n^2 + n + 41$ ist eine Primzahl“ ist somit falsch und $n = 40$ ist ein **Gegenbeispiel**.
:::

:::definizione{#dimostrazione-per-contronominale titolo="Beweis durch Kontraposition"}
Um $p \Rightarrow q$ zu beweisen, zeigt man, dass die **Kontraposition** $\lnot q \Rightarrow \lnot p$ gilt. Die beiden Aussagen sind **äquivalent**. Dieses Verfahren bietet sich an, wenn man mit der Negation der Behauptung leichter arbeiten kann als mit der Voraussetzung, etwa bei Aussagen über gerade und ungerade Zahlen.
:::

:::esempio{titolo="Ist n² gerade, so ist auch n gerade"}
Die Kontraposition lautet „Ist $n$ ungerade, so ist auch $n^2$ ungerade“. Nach Voraussetzung gilt $n = 2a + 1$ mit einer ganzen Zahl $a$. Daraus folgt
$$
n^2 = 4a^2 + 4a + 1 = 2(2a^2 + 2a) + 1 ,
$$
also eine ungerade Zahl. Die Kontraposition ist wahr, daher ist auch die ursprüngliche Implikation **wahr**.
:::

:::definizione{#dimostrazione-per-assurdo titolo="Widerspruchsbeweis"}
Man nimmt an, die Behauptung sei *falsch*, und leitet daraus einen **Widerspruch** ab, etwa eine offensichtlich falsche Aussage oder die Negation der Voraussetzung. Da aus wahren Voraussetzungen bei korrekten Schlüssen nur wahre Aussagen folgen, muss die Annahme falsch sein. Die Behauptung ist also **wahr**. Um $p \Rightarrow q$ durch Widerspruch zu beweisen, nimmt man $p \land \lnot q$ an, also die Negation der Implikation.
:::

:::esempio{titolo="Die Quadratwurzel aus 2 ist irrational"}
Für den **Widerspruchsbeweis** nehmen wir an, $\sqrt{2}$ sei rational. Dann gilt $\sqrt{2} = \dfrac{m}{n}$ mit teilerfremden positiven ganzen Zahlen $m$ und $n$. Quadrieren ergibt $m^2 = 2n^2$, also ist $m^2$ gerade. Da das Quadrat einer ungeraden Zahl ungerade ist, muss $m$ gerade sein. Wir schreiben $m = 2k$ mit einer ganzen Zahl $k$. Durch Einsetzen erhalten wir $4k^2 = 2n^2$, also $n^2 = 2k^2$. Nach demselben Argument ist auch $n$ gerade. Damit haben $m$ und $n$ den gemeinsamen Teiler $2$, im Widerspruch zur vorausgesetzten Teilerfremdheit. Unsere Annahme ist also falsch und $\sqrt{2}$ ist **irrational**.
:::
