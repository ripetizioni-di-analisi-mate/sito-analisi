---
titolo: "Formelsammlung zum Vorkurs Analysis 1"
sommario: "Formeln des Vorkurses mit ihren Gültigkeitsbedingungen für Logik, Potenzen und Wurzeln, binomische Formeln und das Ruffini-Schema, Gleichungen und Ungleichungen aller Art, Logarithmen, Exponentialfunktionen, Trigonometrie, Geraden und Kegelschnitte."
descrizione: "Formelsammlung für den Vorkurs Analysis 1 als PDF mit binomischen Formeln, Ruffini-Schema, Logarithmen, Winkelwerten, Trigonometrie, Geraden und Kegelschnitten."
---

## Logik und Quantoren

Wahrheitstabellen und Beispiele findest du im Kapitel [Grundlagen der Logik](/de/precorso/logica/teoria).

:::formula{#tavola-connettivi titolo="Wahrheitstabelle der logischen Verknüpfungen"}
$$
\begin{array}{c|c|c|c|c|c}
p & q & \lnot p & p \land q & p \lor q & p \Rightarrow q \\
\hline
\text{W} & \text{W} & \text{F} & \text{W} & \text{W} & \text{W} \\
\text{W} & \text{F} & \text{F} & \text{F} & \text{W} & \text{F} \\
\text{F} & \text{W} & \text{W} & \text{F} & \text{W} & \text{W} \\
\text{F} & \text{F} & \text{W} & \text{F} & \text{F} & \text{W}
\end{array}
$$
Die Disjunktion $p \lor q$ ist ein einschließendes Oder. Sie ist also auch dann wahr, wenn $p$ und $q$ beide wahr sind. Die Implikation ist *nur dann* falsch, wenn die Voraussetzung wahr und die Folgerung falsch ist.
:::

:::formula{#doppia-implicazione titolo="Äquivalenz"}
$$
p \Leftrightarrow q \equiv (p \Rightarrow q) \land (q \Rightarrow p)
$$
Die Äquivalenz ist wahr, wenn $p$ und $q$ denselben Wahrheitswert haben. Das Zeichen $\equiv$ bedeutet, dass zwei Aussagen dieselbe Wahrheitstabelle haben.
:::

:::formula{#leggi-di-de-morgan titolo="De Morgansche Gesetze"}
$$
\lnot (p \land q) \equiv \lnot p \lor \lnot q, \qquad \lnot (p \lor q) \equiv \lnot p \land \lnot q
$$
Bei der Negation vertauscht man „und“ und „oder“ und negiert die einzelnen Teilaussagen. Die Negation von $x > 0 \land x < 5$ lautet beispielsweise $x \leq 0 \lor x \geq 5$.
:::

:::formula{#implicazione-e-contronominale titolo="Implikation, Negation und Kontraposition"}
$$
\begin{gathered}
p \Rightarrow q \equiv \lnot p \lor q, \qquad \lnot (p \Rightarrow q) \equiv p \land \lnot q, \\[4pt]
p \Rightarrow q \equiv \lnot q \Rightarrow \lnot p .
\end{gathered}
$$
Die Kontraposition $\lnot q \Rightarrow \lnot p$ ist zur ursprünglichen Implikation äquivalent. Die Umkehrung $q \Rightarrow p$ hat eine andere Wahrheitstabelle und kann daher auch dann falsch sein, wenn $p \Rightarrow q$ wahr ist.
:::

:::formula{#condizione-necessaria-sufficiente titolo="Notwendige und hinreichende Bedingung"}
$$
\begin{aligned}
p \Rightarrow q \quad &\iff \quad p \ \text{ist hinreichend für} \ q \ \text{und} \ q \ \text{ist notwendig für} \ p \\
p \Leftrightarrow q \quad &\iff \quad p \ \text{ist notwendig und hinreichend für} \ q
\end{aligned}
$$
Ist die notwendige Bedingung $q$ falsch, so folgt aus der Kontraposition, dass auch $p$ falsch ist. Zum Beispiel ist „$n$ ist ein Vielfaches von $4$“ hinreichend für „$n$ ist gerade“. Umgekehrt ist „$n$ ist gerade“ notwendig für „$n$ ist ein Vielfaches von $4$“.
:::

:::formula{#negazione-quantificatori titolo="Negation von Quantoren"}
$$
\begin{gathered}
\lnot \bigl( \forall x \in A : p(x) \bigr) \equiv \exists x \in A : \lnot p(x), \\[4pt]
\lnot \bigl( \exists x \in A : p(x) \bigr) \equiv \forall x \in A : \lnot p(x) .
\end{gathered}
$$
Bei mehreren Quantoren vertauscht man von außen nach innen jeweils All- und Existenzquantor und negiert zuletzt das Prädikat. Die Negation von $\forall x \ \exists y : y > x$ lautet beispielsweise $\exists x \ \forall y : y \leq x$. Ein einziges Gegenbeispiel genügt, um eine Allaussage zu widerlegen.
:::

:::formula{#schemi-di-dimostrazione titolo="Beweisverfahren"}
$$
\begin{aligned}
&\text{Direkter Beweis:} && p \Rightarrow \dots \Rightarrow q \\
&\text{Kontraposition:} && \lnot q \Rightarrow \lnot p \\
&\text{Widerspruchsbeweis:} && p \land \lnot q \Rightarrow \text{Widerspruch}
\end{aligned}
$$
Alle drei Verfahren beweisen dieselbe Implikation $p \Rightarrow q$. Der Widerspruchsbeweis beruht auf der Äquivalenz $\lnot(p \Rightarrow q) \equiv p \land \lnot q$.
:::

## Potenzen

Definitionen und Beispiele findest du im Kapitel [Potenzen und Wurzeln](/de/precorso/potenze-e-radici/teoria).

:::formula{#esponente-zero-e-negativo titolo="Exponent null und negative Exponenten"}
$$
a^0 = 1, \qquad a^{-n} = \frac{1}{a^n}, \qquad \left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^{n}
$$
Die Formeln gelten für $a \neq 0$, $b \neq 0$ und natürliche Zahlen $n$. Der Ausdruck $0^0$ ist hier nicht definiert. Zum Beispiel gilt $2^{-3} = \dfrac{1}{8}$ und $\left(\dfrac{2}{3}\right)^{-1} = \dfrac{3}{2}$.
:::

:::formula{#segno-di-una-potenza titolo="Potenz mit negativer Basis"}
$$
(-a)^n =
\begin{cases}
a^n & \text{falls } n \text{ gerade ist} \\
-a^n & \text{falls } n \text{ ungerade ist}
\end{cases}
$$
Die Formel gilt für jede reelle Zahl $a$ und jede natürliche Zahl $n$. Der Ausdruck $-2^4$ bezeichnet die Gegenzahl von $2^4$, also $-16$. Dagegen gilt $(-2)^4 = 16$.
:::

:::formula{#proprieta-delle-potenze titolo="Potenzgesetze"}
$$
\begin{gathered}
a^m \cdot a^n = a^{m+n}, \qquad \frac{a^m}{a^n} = a^{m-n}, \qquad (a^m)^n = a^{mn}, \\[6pt]
a^n \cdot b^n = (ab)^n, \qquad \frac{a^n}{b^n} = \left(\frac{a}{b}\right)^n .
\end{gathered}
$$
Die Gesetze gelten für $a, b > 0$ und reelle Exponenten. Bei negativen Basen gelten sie für ganzzahlige Exponenten, sofern die Potenzen definiert sind.
:::

:::attenzione
Die Gesetze betreffen Produkte und Quotienten. Für Summen gilt im Allgemeinen $(a + b)^n \neq a^n + b^n$ und $a^m + a^n \neq a^{m+n}$. Zum Beispiel ist $(3 + 4)^2 = 49$, aber $3^2 + 4^2 = 25$. Ebenso gilt $2^2 + 2^3 = 12$, aber $2^5 = 32$.
:::

:::formula{#potenza-esponente-razionale titolo="Potenz mit rationalem Exponenten"}
$$
a^{\frac{m}{n}} = \sqrt[n]{a^m}, \qquad a^{\frac{1}{n}} = \sqrt[n]{a}, \qquad a^{-\frac{m}{n}} = \frac{1}{\sqrt[n]{a^m}}
$$
Die Formeln gelten für $a > 0$, ganzzahliges $m$ und natürliches $n$ mit $n \geq 2$. Mit dieser Definition gelten die Potenzgesetze weiterhin, zum Beispiel $\sqrt{2} \cdot \sqrt[3]{2} = 2^{\frac{1}{2} + \frac{1}{3}} = 2^{\frac{5}{6}}$.
:::

:::formula{#confronto-tra-potenze titolo="Vergleich von Potenzen"}
$$
\begin{gathered}
x < y \iff a^x < a^y \qquad (a > 1), \\[4pt]
x < y \iff a^x > a^y \qquad (0 < a < 1), \\[4pt]
0 < a < b \implies a^x < b^x \qquad (x > 0).
\end{gathered}
$$
Für einen Exponenten $x < 0$ kehrt sich das dritte Ungleichheitszeichen um. Zum Vergleich von Potenzen mit verschiedenen Basen und Exponenten schreibt man sie mit derselben Basis oder demselben Exponenten, zum Beispiel $2^{30} = 8^{10} < 9^{10} = 3^{20}$.
:::

## Wurzeln und Rationalmachen des Nenners

Die Definitionsbedingungen und die drei Fälle des Rationalmachens werden ebenfalls im Kapitel [Potenzen und Wurzeln](/de/precorso/potenze-e-radici/teoria) erläutert.

:::formula{#radice-n-esima titolo="n-te Wurzel und Definitionsbedingungen"}
$$
\begin{gathered}
\sqrt[n]{a} = x \iff x^n = a \qquad (n \text{ ungerade},\ a \in \mathbb{R}), \\[6pt]
\sqrt[n]{a} = x \iff
\begin{cases}
x \geq 0 \\
x^n = a
\end{cases}
\qquad (n \text{ gerade},\ a \geq 0).
\end{gathered}
$$
Bei geradem Wurzelexponenten existiert die reelle Wurzel *nur dann*, wenn der Radikand nicht negativ ist. Auch der Wurzelwert ist nicht negativ. Zum Beispiel gilt $\sqrt{49} = 7$, während die Gleichung $x^2 = 49$ die Lösungen $x = \pm 7$ hat. Bei ungeradem Wurzelexponenten gilt etwa $\sqrt[3]{-8} = -2$.
:::

:::formula{#proprieta-delle-radici titolo="Wurzelgesetze"}
$$
\begin{gathered}
\sqrt[n]{ab} = \sqrt[n]{a}\,\sqrt[n]{b}, \qquad \sqrt[n]{\frac{a}{b}} = \frac{\sqrt[n]{a}}{\sqrt[n]{b}}, \\[6pt]
\sqrt[m]{\sqrt[n]{a}} = \sqrt[mn]{a}, \qquad \sqrt[n]{a^k} = \left(\sqrt[n]{a}\right)^k .
\end{gathered}
$$
Die Gesetze gelten für $a \geq 0$ und $b \geq 0$ (beim Quotienten $b > 0$), für Wurzelexponenten $m, n \geq 2$ und einen natürlichen Exponenten $k \geq 1$. Sind die Wurzelexponenten ungerade, dürfen $a$ und $b$ beliebige reelle Zahlen sein, wobei im Quotienten $b \neq 0$ gelten muss.
:::

:::formula{#proprieta-invariantiva titolo="Erweitern und Vergleichen von Wurzeln"}
$$
\sqrt[n]{a^k} = \sqrt[np]{a^{kp}}, \qquad 0 \leq a < b \implies \sqrt[n]{a} < \sqrt[n]{b}
$$
Die Formeln gelten für $a \geq 0$ und natürliche Zahlen $p \geq 1$. Wurzeln mit unterschiedlichen Wurzelexponenten bringt man auf einen gemeinsamen Wurzelexponenten, das kleinste gemeinsame Vielfache der ursprünglichen Exponenten. Zum Beispiel gilt $\sqrt{3} = \sqrt[6]{27}$ und $\sqrt[3]{5} = \sqrt[6]{25}$, also $\sqrt{3} > \sqrt[3]{5}$.
:::

:::formula{#radice-di-un-quadrato titolo="Wurzel aus einem Quadrat und Verschieben von Faktoren unter und vor das Wurzelzeichen"}
$$
\sqrt{a^2} = |a|, \qquad \sqrt{a^2 b} = |a|\sqrt{b}, \qquad a\sqrt{b} = \sqrt{a^2 b} \quad (a \geq 0)
$$
Die erste Formel gilt für jedes reelle $a$, die zweite und dritte für $b \geq 0$. Für $a < 0$ gilt $a\sqrt{b} = -\sqrt{a^2 b}$, zum Beispiel $-2\sqrt{3} = -\sqrt{12}$. Bei geradem Wurzelexponenten $n$ gilt $\sqrt[n]{a^n} = |a|$, bei ungeradem gilt $\sqrt[n]{a^n} = a$.
:::

:::formula{#radicali-simili titolo="Addition gleichartiger Wurzeln"}
$$
a\sqrt[n]{c} + b\sqrt[n]{c} = (a + b)\sqrt[n]{c}
$$
Die Formel gilt für Wurzeln mit demselben Wurzelexponenten und demselben Radikanden. Dabei muss $c \geq 0$ gelten, wenn $n$ gerade ist. Zunächst zieht man Faktoren vor die Wurzel, zum Beispiel $\sqrt{12} + \sqrt{27} = 2\sqrt{3} + 3\sqrt{3} = 5\sqrt{3}$.
:::

:::formula{#razionalizzazione titolo="Rationalmachen des Nenners"}
$$
\begin{gathered}
\frac{1}{\sqrt{a}} = \frac{\sqrt{a}}{a}, \qquad
\frac{1}{\sqrt[n]{a^k}} = \frac{\sqrt[n]{a^{n-k}}}{a}, \\[6pt]
\frac{1}{\sqrt{a} \pm \sqrt{b}} = \frac{\sqrt{a} \mp \sqrt{b}}{a - b} .
\end{gathered}
$$
Es gilt $a > 0$, in der zweiten Formel zusätzlich $0 < k < n$ und in der dritten $b \geq 0$ und $a \neq b$. In der dritten Formel erweitert man mit dem konjugierten Binom, denn $(\sqrt{a} + \sqrt{b})(\sqrt{a} - \sqrt{b}) = a - b$. Steht anstelle einer Wurzel eine Zahl, ergibt sich zum Beispiel $\dfrac{1}{\sqrt{5} - 1} = \dfrac{\sqrt{5} + 1}{4}$.
:::

## Binomische Formeln und verwandte Identitäten

Wie man die Terme ausmultipliziert und die Formeln zum Faktorisieren verwendet, zeigt das Kapitel [Faktorisierung, Ruffini-Schema und Polynomdivision](/de/precorso/polinomi/teoria).

:::formula{#quadrato-di-binomio titolo="Quadrat eines Binoms und eines Trinoms"}
$$
\begin{gathered}
(A + B)^2 = A^2 + 2AB + B^2, \qquad (A - B)^2 = A^2 - 2AB + B^2, \\[6pt]
(A + B + C)^2 = A^2 + B^2 + C^2 + 2AB + 2AC + 2BC .
\end{gathered}
$$
Die Formeln gelten für beliebige Werte von $A$, $B$ und $C$. Von rechts nach links gelesen zerlegen die ersten beiden Formeln ein Trinom aus zwei Quadraten und dem vorzeichenbehafteten doppelten Produkt der Basen in Faktoren, zum Beispiel $x^2 - 10x + 25 = (x - 5)^2$.
:::

:::formula{#cubo-di-binomio titolo="Dritte Potenz eines Binoms"}
$$
\begin{gathered}
(A + B)^3 = A^3 + 3A^2 B + 3AB^2 + B^3, \\[4pt]
(A - B)^3 = A^3 - 3A^2 B + 3AB^2 - B^3 .
\end{gathered}
$$
Die Formeln gelten für beliebige Werte von $A$ und $B$. Ein Beispiel ist $(x + 2)^3 = x^3 + 6x^2 + 12x + 8$.
:::

:::formula{#differenza-di-quadrati titolo="Differenz zweier Quadrate"}
$$
A^2 - B^2 = (A - B)(A + B)
$$
Die Formel gilt für beliebige Werte von $A$ und $B$. Man kann sie auch mehrmals hintereinander anwenden, zum Beispiel $x^4 - 1 = (x^2 - 1)(x^2 + 1) = (x - 1)(x + 1)(x^2 + 1)$.
:::

:::formula{#somma-e-differenza-di-cubi titolo="Summe und Differenz zweier dritter Potenzen"}
$$
\begin{gathered}
A^3 + B^3 = (A + B)(A^2 - AB + B^2), \\[4pt]
A^3 - B^3 = (A - B)(A^2 + AB + B^2) .
\end{gathered}
$$
Die Formeln gelten für beliebige Werte von $A$ und $B$. Der zweite Faktor ist ein quadratisches Polynom in $A$ mit der Diskriminante $-3B^2$. Für $B \neq 0$ ist sie negativ. Daher hat dieser Faktor keine reellen Nullstellen und die Zerlegung ist abgeschlossen.
:::

:::formula{#differenza-di-potenze titolo="Summe und Differenz von Potenzen"}
$$
\begin{gathered}
A^n - B^n = (A - B)\left(A^{n-1} + A^{n-2}B + \dots + AB^{n-2} + B^{n-1}\right), \\[6pt]
A^n + B^n = (A + B)\left(A^{n-1} - A^{n-2}B + \dots - AB^{n-2} + B^{n-1}\right).
\end{gathered}
$$
Die erste Formel gilt für jede natürliche Zahl $n \geq 2$, die zweite für *ungerades* $n$. Für $n = 3$ erhält man wieder die Differenz und die Summe zweier dritter Potenzen.
:::

:::formula{#potenza-di-un-binomio titolo="Binomischer Lehrsatz und Pascalsches Dreieck"}
$$
(A + B)^n = \sum_{k=0}^{n} \binom{n}{k} A^{n-k} B^{k}, \qquad \binom{n}{k} = \frac{n!}{k!\,(n-k)!}
$$
Die Formel gilt für natürliche Zahlen $n$. Die Koeffizienten stehen in den Zeilen des Pascalschen Dreiecks, zum Beispiel $(A + B)^4 = A^4 + 4A^3 B + 6A^2 B^2 + 4AB^3 + B^4$. Bei der Entwicklung von $(A - B)^n$ wechseln sich die Vorzeichen der Terme ab.
:::

:::formula{#trinomio-speciale titolo="Faktorisierung eines normierten quadratischen Trinoms"}
$$
x^2 + (a + b)\,x + a b = (x + a)(x + b)
$$
Die Formel bietet sich an, wenn man die beiden Zahlen $a$ und $b$ im Kopf bestimmen kann. Zum Beispiel gilt $x^2 - x - 12 = (x + 3)(x - 4)$, denn $3 + (-4) = -1$ und $3 \cdot (-4) = -12$.
:::

:::formula{#raccoglimento-totale-e-parziale titolo="Ausklammern gemeinsamer Faktoren und Gruppieren"}
$$
\begin{gathered}
AB + AC = A\,(B + C), \\[4pt]
AC + AD + BC + BD = A\,(C + D) + B\,(C + D) = (A + B)(C + D) .
\end{gathered}
$$
Nach dem Gruppieren klammert man den Faktor aus, der in allen Gruppen auftritt, zum Beispiel $x^3 + 2x^2 + 3x + 6 = x^2(x + 2) + 3(x + 2) = (x + 2)(x^2 + 3)$.
:::

:::attenzione
Die Quadratsumme $x^2 + k^2$ mit $k \neq 0$ lässt sich nicht in Linearfaktoren mit reellen Koeffizienten zerlegen. Zum Beispiel gilt $x^2 + 4 \geq 4$ für jedes $x$. Daher hat $x^2 + 4$ keine reellen Nullstellen.
:::

## Polynomdivision, Ruffini-Schema und Faktorisierung

Die Sätze und ihre Beweise findest du im Kapitel [Faktorisierung, Ruffini-Schema und Polynomdivision](/de/precorso/polinomi/teoria#divisione-tra-polinomi).

:::formula{#principio-di-identita titolo="Identitätssatz für Polynome"}
$$
a_n x^n + \dots + a_1 x + a_0 = b_n x^n + \dots + b_1 x + b_0 \ \ \forall x \in \mathbb{R}
\iff a_k = b_k \ \ \forall k
$$
Durch Koeffizientenvergleich bestimmt man unbekannte Koeffizienten. Aus $x^2 + bx + c = x^2 - 4x + 3$ folgt zum Beispiel $b = -4$ und $c = 3$. Bei der Multiplikation zweier von null verschiedener Polynome addieren sich die Grade, also $\deg(PQ) = \deg P + \deg Q$.
:::

:::formula{#divisione-con-resto titolo="Division mit Rest"}
$$
\begin{cases}
A(x) = B(x)\,Q(x) + R(x) \\[4pt]
R(x) = 0 \ \text{ oder } \ \deg R < \deg B
\end{cases}
$$
Für jeden vom Nullpolynom verschiedenen Divisor $B$ sind der Quotient $Q$ und der Rest $R$ eindeutig bestimmt. Ist $\deg A \geq \deg B$, so hat der Quotient den Grad $\deg A - \deg B$. Ist $R = 0$, so teilt das Polynom $B$ das Polynom $A$.
:::

:::formula{#teorema-del-resto-e-di-ruffini titolo="Restsatz und Faktorsatz von Ruffini"}
$$
\begin{gathered}
P(x) = (x - c)\,Q(x) + P(c), \\[4pt]
(x - c) \ \text{teilt} \ P(x) \iff P(c) = 0 .
\end{gathered}
$$
Bei der Division durch $x - c$ ist der Rest also $P(c)$. Man kann ihn ohne Polynomdivision berechnen. Für einen Divisor $ax - b$ mit $a \neq 0$ ist der Rest $P\left(\dfrac{b}{a}\right)$.
:::

:::formula{#schema-di-ruffini titolo="Ruffini-Schema"}
$$
\begin{array}{c|ccc|c}
 & 1 & -2 & -5 & 6 \\
1 &  & 1 & -1 & -6 \\ \hline
 & 1 & -1 & -6 & 0
\end{array}
$$
In der ersten Zeile stehen die Koeffizienten nach absteigenden Potenzen geordnet. Für fehlende Potenzen trägt man $0$ ein. Jede Zahl der Ergebniszeile multipliziert man mit $c$ und addiert das Produkt zum Koeffizienten der nächsten Spalte. Die letzte Zahl ist der Rest $P(c)$. Die übrigen Zahlen sind die Koeffizienten des Quotienten vom Grad $\deg P - 1$. Hier gilt $x^3 - 2x^2 - 5x + 6 = (x - 1)(x^2 - x - 6)$.
:::

:::formula{#radici-razionali titolo="Rationale Nullstellen eines Polynoms"}
$$
P\left(\frac{p}{q}\right) = 0 \implies p \mid a_0 \ \text{ und } \ q \mid a_n
$$
Die Regel gilt für Polynome $P(x) = a_n x^n + \dots + a_0$ mit ganzzahligen Koeffizienten und $a_0 \neq 0$, sofern der Bruch $\dfrac{p}{q}$ vollständig gekürzt ist. Für rationale Nullstellen gibt es also nur endlich viele Kandidaten. Bei $a_n = 1$ kommen nur ganzzahlige Teiler des konstanten Glieds infrage.
:::

:::formula{#scomposizione-del-trinomio titolo="Zerlegung eines quadratischen Trinoms in Linearfaktoren"}
$$
ax^2 + bx + c = a\,(x - x_1)(x - x_2)
$$
Die Formel gilt für $a \neq 0$ und $\Delta = b^2 - 4ac \geq 0$, wobei $x_1$ und $x_2$ die Nullstellen des Trinoms sind. Für $\Delta = 0$ gilt $ax^2 + bx + c = a\,(x - x_1)^2$. Bei $\Delta < 0$ lässt sich das Trinom nicht in reelle Linearfaktoren zerlegen.
:::

:::formula{#molteplicita-di-una-radice titolo="Vielfachheit einer Nullstelle"}
$$
P(x) = (x - c)^m\,Q(x), \qquad Q(c) \neq 0
$$
Die Nullstelle $c$ hat hier die Vielfachheit $m \geq 1$. Der Graph von $P$ schneidet die $x$-Achse an der Stelle $c$, wenn $m$ ungerade ist. Ist $m$ gerade, so berührt er die Achse, ohne sie zu kreuzen.
:::

## Lineare und quadratische Gleichungen

Die Herleitung der Lösungsformel findest du im Kapitel [Polynom- und Bruchgleichungen sowie entsprechende Ungleichungen](/de/precorso/equazioni-polinomiali/teoria).

:::formula{#equazione-di-primo-grado titolo="Lineare Gleichung"}
$$
ax + b = 0 \iff x = -\frac{b}{a}
$$
Die Formel gilt für $a \neq 0$. Bei $a = 0$ hat die Gleichung für $b \neq 0$ keine Lösung und ist für $b = 0$ eine Identität.
:::

:::formula{#formula-risolutiva titolo="Lösungsformel für quadratische Gleichungen"}
$$
ax^2 + bx + c = 0 \iff x = \frac{-b \pm \sqrt{\Delta}}{2a}, \qquad \Delta = b^2 - 4ac
$$
Die Formel gilt für $a \neq 0$ und $\Delta \geq 0$. Bei $\Delta > 0$ gibt es zwei verschiedene Lösungen, bei $\Delta = 0$ nur die doppelte Lösung $x = -\dfrac{b}{2a}$. Bei $\Delta < 0$ hat die Gleichung **keine reellen Lösungen**.
:::

:::formula{#formula-ridotta titolo="Verkürzte Lösungsformel"}
$$
x = \frac{-\frac{b}{2} \pm \sqrt{\frac{\Delta}{4}}}{a}, \qquad \frac{\Delta}{4} = \left(\frac{b}{2}\right)^2 - ac
$$
Die Formel gilt für $a \neq 0$ und $\dfrac{\Delta}{4} \geq 0$. Man erhält sie, indem man Zähler und Nenner der allgemeinen Lösungsformel durch $2$ teilt. Das vereinfacht die Rechnung, wenn $b$ gerade ist. Für $x^2 - 6x + 4 = 0$ ergibt sich zum Beispiel $\dfrac{\Delta}{4} = 9 - 4 = 5$, also $x = 3 \pm \sqrt{5}$.
:::

:::formula{#equazioni-incomplete titolo="Quadratische Gleichungen ohne konstantes oder ohne lineares Glied"}
$$
\begin{gathered}
ax^2 + bx = 0 \iff x = 0 \ \vee \ x = -\frac{b}{a}, \\[6pt]
ax^2 + c = 0 \iff x = \pm\sqrt{-\frac{c}{a}} .
\end{gathered}
$$
Beide Regeln setzen $a \neq 0$ voraus. Die zweite Gleichung hat *nur dann* reelle Lösungen, wenn $-\dfrac{c}{a} \geq 0$ gilt. Für $-\dfrac{c}{a} < 0$ hat sie keine reelle Lösung.
:::

:::formula{#somma-e-prodotto-delle-radici titolo="Summe und Produkt der Lösungen"}
$$
x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a}
$$
Die Formeln gelten für $a \neq 0$ und $\Delta \geq 0$, wobei $x_1$ und $x_2$ die Lösungen von $ax^2 + bx + c = 0$ sind. Zwei Zahlen mit der Summe $s$ und dem Produkt $p$ sind folglich die Lösungen von $x^2 - sx + p = 0$.
:::

:::formula{#legge-di-annullamento-del-prodotto titolo="Satz vom Nullprodukt"}
$$
A \cdot B = 0 \iff A = 0 \ \vee \ B = 0
$$
Eine Gleichung $P(x) = 0$ vom Grad größer als zwei kann man lösen, indem man $P$ in Faktoren zerlegt und jeden Faktor gleich null setzt. Ein Polynom vom Grad $n$ hat höchstens $n$ reelle Nullstellen.
:::

:::formula{#equazioni-biquadratiche titolo="Biquadratische Gleichungen und Gleichungen mit drei Gliedern"}
$$
ax^4 + bx^2 + c = 0 \quad \xrightarrow{\ t \, = \, x^2\ } \quad at^2 + bt + c = 0
$$
Jede Lösung $t > 0$ liefert $x = \pm\sqrt{t}$. Aus der Lösung $t = 0$ folgt $x = 0$. Lösungen mit $t < 0$ entfallen. Ebenso löst man die Gleichung $ax^{2n} + bx^n + c = 0$ durch die Substitution $t = x^n$.
:::

## Polynomungleichungen und Bruchungleichungen

Beispiele mit Vorzeichentabelle findest du im Kapitel [Polynom- und Bruchgleichungen sowie entsprechende Ungleichungen](/de/precorso/equazioni-polinomiali/teoria#tabella-dei-segni).

:::formula{#principi-di-equivalenza titolo="Äquivalenzumformungen von Ungleichungen"}
$$
\begin{gathered}
A < B \iff A + C < B + C, \\[4pt]
A < B \iff AC < BC \quad (C > 0), \qquad A < B \iff AC > BC \quad (C < 0).
\end{gathered}
$$
Multipliziert man beide Seiten mit einer negativen Zahl, kehrt sich das Ungleichheitszeichen um. Aus $-2x > -4$ folgt zum Beispiel $x < 2$.
:::

:::formula{#segno-del-trinomio titolo="Vorzeichen eines quadratischen Trinoms"}
$$
\begin{aligned}
\Delta > 0 &\implies ax^2 + bx + c > 0 \ \text{ für } x < x_1 \vee x > x_2 \\
\Delta = 0 &\implies ax^2 + bx + c > 0 \ \text{ für } x \neq x_0 \\
\Delta < 0 &\implies ax^2 + bx + c > 0 \ \text{ für alle } x
\end{aligned}
$$
Die Regeln gelten für $a > 0$. Dabei bezeichnet $x_1 < x_2$ die Reihenfolge der beiden verschiedenen Nullstellen und $x_0$ die doppelte Nullstelle. Für $x_1 < x < x_2$ ist das Trinom negativ. Bei $a < 0$ kehren sich die Vorzeichen um. Alternativ multipliziert man beide Seiten mit $-1$ und kehrt das Ungleichheitszeichen um.
:::

:::formula{#segno-prodotto-quoziente titolo="Vorzeichen eines Produkts und eines Quotienten"}
$$
\operatorname{segno}\left(\frac{N(x)}{D(x)}\right) = \operatorname{segno}\bigl(N(x)\,D(x)\bigr) \qquad (D(x) \neq 0)
$$
Sind alle Faktoren von null verschieden, ist das Produkt bei einer geraden Anzahl negativer Faktoren positiv und bei einer ungeraden Anzahl negativ. In der Vorzeichentabelle erhält jeder Faktor eine Zeile. Ein Faktor $(x - c)^m$ mit geradem $m$ ist für $x \neq c$ positiv. Bei ungeradem $m$ hat er dasselbe Vorzeichen wie $x - c$.
:::

:::formula{#equazioni-fratte titolo="Bruchgleichungen"}
$$
\frac{N(x)}{D(x)} = 0 \iff
\begin{cases}
N(x) = 0 \\
D(x) \neq 0
\end{cases}
$$
Die Definitionsbedingungen $D(x) \neq 0$ stellt man für alle Nenner der ursprünglichen Gleichung auf, bevor man die Brüche auf einen gemeinsamen Nenner bringt. Lösungen von $N(x) = 0$, für die ein Nenner null wird, entfallen.
:::

:::formula{#disequazioni-fratte titolo="Bruchungleichungen"}
$$
\begin{gathered}
\frac{N(x)}{D(x)} > 0 \iff N(x)\,D(x) > 0, \\[6pt]
\frac{N(x)}{D(x)} \geq 0 \iff
\begin{cases}
N(x)\,D(x) \geq 0 \\
D(x) \neq 0
\end{cases}
\end{gathered}
$$
Die Nullstellen des Nenners sind bei jedem Ungleichheitszeichen ausgeschlossen. Bei $\geq$ und $\leq$ gehören die Nullstellen des Zählers zum Lösungsbereich, sofern der Nenner dort nicht null ist.
:::

:::attenzione
Um beide Seiten mit einem Nenner zu multiplizieren, muss man sein Vorzeichen kennen. Dieses hängt von $x$ ab. Aus $\dfrac{1}{x} < 1$ folgt nicht $1 < x$, denn $x = -1$ erfüllt die erste Ungleichung, aber nicht die zweite. Die Lösungen von $\dfrac{1}{x} < 1$ sind $x < 0 \ \vee \ x > 1$.
:::

:::formula{#sistemi-di-disequazioni titolo="Ungleichungssysteme"}
$$
\begin{cases}
A(x) > 0 \\
B(x) > 0
\end{cases}
\iff x \in S_A \cap S_B
$$
Dabei sind $S_A$ und $S_B$ die Lösungsmengen der einzelnen Ungleichungen. Die Lösungsmenge des Systems ist der Durchschnitt aller dieser Mengen.
:::

## Betrag

Alle Lösungsregeln folgen aus der abschnittsweisen Definition, wie im Kapitel [Betragsgleichungen und Betragsungleichungen](/de/precorso/valore-assoluto/teoria) gezeigt wird.

:::formula{#definizione-valore-assoluto titolo="Betrag und Abstand"}
$$
|x| =
\begin{cases}
x & \text{falls } x \geq 0 \\
-x & \text{falls } x < 0
\end{cases}
$$
Der Betrag ist stets größer oder gleich null und wird *nur dann* null, wenn $x = 0$ gilt. Die Zahl $|x - c|$ gibt den Abstand zwischen $x$ und $c$ auf der Zahlengeraden an. Für einen Term $A$ gilt $|A| = A$, wenn $A \geq 0$ ist, und $|A| = -A$, wenn $A < 0$ ist.
:::

:::formula{#proprieta-del-valore-assoluto titolo="Eigenschaften des Betrags"}
$$
\begin{gathered}
|ab| = |a|\,|b|, \qquad \left|\frac{a}{b}\right| = \frac{|a|}{|b|}, \qquad |-a| = |a|, \\[6pt]
|a|^2 = a^2, \qquad \sqrt{a^2} = |a|, \qquad |a + b| \leq |a| + |b| .
\end{gathered}
$$
Die Formeln gelten für beliebige reelle Zahlen $a, b$, beim Quotienten mit $b \neq 0$. Die letzte Formel ist die **Dreiecksungleichung**. Gleichheit gilt genau dann, wenn $ab \geq 0$ ist.
:::

:::formula{#equazione-modulo-uguale-k titolo="Gleichung |A| = k"}
$$
|A| = k \iff A = k \ \vee \ A = -k \qquad (k > 0)
$$
Für $k = 0$ ist die Gleichung äquivalent zu $A = 0$. Für $k < 0$ hat sie keine Lösung, denn $|A| \geq 0$.
:::

:::formula{#equazione-due-moduli titolo="Gleichung |A| = |B|"}
$$
|A| = |B| \iff A = B \ \vee \ A = -B
$$
Die Formel gilt ohne weitere Voraussetzungen, da beide Seiten größer oder gleich null sind.
:::

:::formula{#equazione-modulo-uguale-espressione titolo="Gleichung |A| = B"}
$$
|A| = B \iff
\begin{cases}
B \geq 0 \\
A = B
\end{cases}
\ \cup \
\begin{cases}
B \geq 0 \\
A = -B
\end{cases}
$$
Die linke Seite ist nicht negativ. Deshalb muss die Bedingung $B \geq 0$ erfüllt sein. Lösungen, die diese Bedingung verletzen, entfallen.
:::

:::formula{#disequazione-modulo-minore titolo="Ungleichungen |A| < k und |A| ≤ k"}
$$
|A| < k \iff -k < A < k, \qquad |A| \leq k \iff -k \leq A \leq k
$$
Die Regeln gelten für $k > 0$. Für $k \leq 0$ hat die Ungleichung $|A| < k$ keine Lösung. Die Ungleichung $|A| \leq 0$ ist äquivalent zu $A = 0$.
:::

:::formula{#disequazione-modulo-maggiore titolo="Ungleichungen |A| > k und |A| ≥ k"}
$$
|A| > k \iff A < -k \ \vee \ A > k, \qquad |A| \geq k \iff A \leq -k \ \vee \ A \geq k
$$
Die Regeln gelten für $k > 0$. Für $k = 0$ gilt $|A| > 0 \iff A \neq 0$. Bei $k < 0$ ist die Ungleichung $|A| > k$ im gesamten Definitionsbereich von $A$ erfüllt. Dasselbe gilt für $|A| \geq k$ bei $k \leq 0$.
:::

:::formula{#disequazione-modulo-espressione titolo="Ungleichungen |A| < B und |A| > B"}
$$
|A| < B \iff
\begin{cases}
A < B \\
A > -B
\end{cases}
\qquad
|A| > B \iff A > B \ \vee \ A < -B
$$
Beide Umformungen gelten unabhängig vom Vorzeichen von $B$, denn aus dem linken System folgt bereits $B > 0$ und die Vereinigung rechts umfasst auch die Stellen mit $B < 0$. Bei $\leq$ und $\geq$ verwendet man dieselben Umformungen mit den entsprechenden nicht strengen Ungleichheitszeichen.
:::

:::formula{#disequazione-tra-moduli titolo="Ungleichung |A| < |B|"}
$$
|A| < |B| \iff A^2 < B^2 \iff (A - B)(A + B) < 0
$$
Beide Seiten sind größer oder gleich null. Daher ist der Vergleich der Beträge gleichbedeutend mit dem Vergleich ihrer Quadrate.
:::

:::formula{#studio-per-zone titolo="Mehrere Beträge durch Fallunterscheidung auflösen"}
$$
\begin{cases}
x < 0 \\
-2x + 2 = 4
\end{cases}
\ \cup \
\begin{cases}
0 \leq x < 2 \\
2 = 4
\end{cases}
\ \cup \
\begin{cases}
x \geq 2 \\
2x - 2 = 4
\end{cases}
$$
Die Terme innerhalb der Betragsstriche von $|x| + |x - 2| = 4$ haben die Nullstellen $0$ und $2$. Diese teilen die Zahlengerade in drei Bereiche. In jedem Bereich löst man die Betragsstriche entsprechend dem Vorzeichen des jeweiligen Terms auf. Die Lösungsmenge ist die Vereinigung der Teillösungen, hier $x = -1$ und $x = 3$.
:::

## Wurzelgleichungen und Wurzelungleichungen

Die Begründung für jede Bedingung findest du im Kapitel [Wurzelgleichungen und Wurzelungleichungen](/de/precorso/irrazionali/teoria).

:::formula{#equazione-radice-uguale-espressione titolo="Gleichung √A = B"}
$$
\sqrt{A} = B \iff
\begin{cases}
B \geq 0 \\
A = B^2
\end{cases}
$$
Die Definitionsbedingung $A \geq 0$ folgt aus $A = B^2$. Ohne die Bedingung $B \geq 0$ kann das Quadrieren Scheinlösungen erzeugen. Aus $\sqrt{x} = x - 2$ ergibt sich $x^2 - 5x + 4 = 0$. Die Lösung $x = 1$ liefert jedoch $x - 2 = -1 < 0$, sodass als einzige Lösung $x = 4$ bleibt.
:::

:::formula{#equazione-due-radici titolo="Gleichung √A = √B"}
$$
\sqrt{A} = \sqrt{B} \iff
\begin{cases}
A \geq 0 \\
A = B
\end{cases}
$$
Die Bedingung $B \geq 0$ folgt aus $A = B$ und $A \geq 0$. Statt $A \geq 0$ kann man auch $B \geq 0$ fordern, je nachdem, welcher Radikand einfacher ist.
:::

:::formula{#disequazione-radice-minore titolo="Ungleichungen √A < B und √A ≤ B"}
$$
\sqrt{A} < B \iff
\begin{cases}
A \geq 0 \\
B > 0 \\
A < B^2
\end{cases}
\qquad
\sqrt{A} \leq B \iff
\begin{cases}
A \geq 0 \\
B \geq 0 \\
A \leq B^2
\end{cases}
$$
Die erste Bedingung stellt sicher, dass die Wurzel definiert ist. Die zweite folgt aus $\sqrt{A} \geq 0$. Sind beide Seiten größer oder gleich null, so bleibt das Ungleichheitszeichen beim Quadrieren erhalten.
:::

:::formula{#disequazione-radice-maggiore titolo="Ungleichungen √A > B und √A ≥ B"}
$$
\sqrt{A} > B \iff
\begin{cases}
B < 0 \\
A \geq 0
\end{cases}
\ \cup \
\begin{cases}
B \geq 0 \\
A > B^2
\end{cases}
$$
Bei $B < 0$ genügt es, dass die Wurzel definiert ist. Im zweiten System folgt $A \geq 0$ aus $A > B^2$. Für $\sqrt{A} \geq B$ lauten die Bedingungen des zweiten Systems $B \geq 0$ und $A \geq B^2$.
:::

:::formula{#disequazione-tra-radici titolo="Ungleichung √A < √B"}
$$
\sqrt{A} < \sqrt{B} \iff
\begin{cases}
A \geq 0 \\
A < B
\end{cases}
$$
Die Definitionsbedingung $B \geq 0$ folgt aus $0 \leq A < B$.
:::

:::formula{#radici-di-indice-dispari titolo="Wurzeln mit ungeradem Wurzelexponenten"}
$$
\begin{gathered}
\sqrt[3]{A} = B \iff A = B^3, \\[4pt]
\sqrt[3]{A} < B \iff A < B^3, \qquad \sqrt[3]{A} > B \iff A > B^3 .
\end{gathered}
$$
Zusätzliche Definitionsbedingungen und Fallunterscheidungen nach Vorzeichen sind nicht nötig, da die Funktion $y = x^3$ auf ganz $\mathbb{R}$ streng monoton wächst. Dasselbe gilt für jeden ungeraden Wurzelexponenten $n$, wobei $B^n$ an die Stelle von $B^3$ tritt.
:::

## Logarithmen

Die Rechengesetze und Lösungsverfahren findest du im Kapitel [Logarithmische Gleichungen und Ungleichungen](/de/precorso/logaritmiche/teoria).

:::formula{#definizione-di-logaritmo titolo="Definition des Logarithmus"}
$$
\log_a b = c \iff a^c = b
$$
Die Definition gilt für $a > 0$, $a \neq 1$ und $b > 0$. Der Logarithmus ist *nur* für positive Argumente definiert, denn es gilt $a^c > 0$ für jedes $c$. Den Logarithmus zur Basis $e$ bezeichnet man mit $\ln$.
:::

:::formula{#identita-dei-logaritmi titolo="Identitäten und wichtige Werte"}
$$
\log_a 1 = 0, \qquad \log_a a = 1, \qquad \log_a (a^x) = x, \qquad a^{\log_a x} = x
$$
Es gelten die Voraussetzungen $a > 0$ und $a \neq 1$. Die dritte Identität gilt für jedes reelle $x$, die vierte für $x > 0$. Mit der dritten Identität kann man eine Zahl als Logarithmus schreiben, zum Beispiel $2 = \log_3 9$.
:::

:::formula{#proprieta-dei-logaritmi titolo="Logarithmengesetze"}
$$
\begin{gathered}
\log_a (xy) = \log_a x + \log_a y, \qquad \log_a \frac{x}{y} = \log_a x - \log_a y, \\[6pt]
\log_a (x^p) = p \log_a x .
\end{gathered}
$$
Die Gesetze gelten für $a > 0$, $a \neq 1$, $x > 0$, $y > 0$ und reelles $p$. Enthalten die Argumente die Unbekannte, stellt man vor Anwendung der Gesetze die Definitionsbedingungen auf.
:::

:::formula{#logaritmo-di-una-potenza-pari titolo="Logarithmus einer geraden Potenz"}
$$
\log_a (x^2) = 2 \log_a |x|
$$
Die Formel gilt für $x \neq 0$. Die Gleichung $\log_a (x^2) = 2 \log_a x$ gilt *nur* für $x > 0$. Ihre Anwendung kann daher den Definitionsbereich einer Gleichung einschränken.
:::

:::formula{#cambio-di-base titolo="Basiswechsel"}
$$
\log_a x = \frac{\log_b x}{\log_b a}, \qquad \log_a b = \frac{1}{\log_b a}, \qquad \log_{a^k} x = \frac{1}{k} \log_a x
$$
Die Formeln gelten für $a, b > 0$ mit beiden Basen ungleich $1$ sowie für $x > 0$ und $k \neq 0$. Für $k = -1$ erhält man $\log_{\frac{1}{a}} x = -\log_a x$. Ein Beispiel ist $\log_4 8 = \dfrac{\log_2 8}{\log_2 4} = \dfrac{3}{2}$.
:::

:::formula{#funzione-logaritmica titolo="Logarithmusfunktion"}
$$
y = \log_a x, \qquad x > 0
$$
Für $a > 1$ wächst die Funktion streng monoton, für $0 < a < 1$ fällt sie streng monoton. Ihr Graph verläuft durch $(1, 0)$ und hat die senkrechte Asymptote $x = 0$. Bei $a > 1$ ist der Logarithmus für $0 < x < 1$ negativ und für $x > 1$ positiv.
:::

:::attenzione
Die Logarithmengesetze betreffen Produkte, Quotienten und Potenzen. Im Allgemeinen gilt $\log_a (x + y) \neq \log_a x + \log_a y$ und $(\log_a x)^2 \neq \log_a (x^2)$. Zum Beispiel gilt $\log_2 (4 + 4) = 3$, aber $\log_2 4 + \log_2 4 = 4$. Ebenso gilt $(\log_2 8)^2 = 9$, aber $\log_2 64 = 6$.
:::

:::formula{#equazione-logaritmi-stessa-base titolo="Gleichung logₐ A = logₐ B"}
$$
\log_a A = \log_a B \iff
\begin{cases}
A = B \\
A > 0
\end{cases}
$$
Die Umformung gilt für $a > 0$ und $a \neq 1$, weil die Logarithmusfunktion injektiv ist. Die Bedingung $B > 0$ folgt aus $A = B$ und $A > 0$. Fasst man mehrere Logarithmen mithilfe der Rechengesetze zusammen, muss man die Definitionsbedingungen für alle Logarithmen der ursprünglichen Gleichung aufstellen.
:::

:::formula{#logaritmo-uguale-a-un-numero titolo="Gleichung logₐ A = k"}
$$
\log_a A = k \iff A = a^k
$$
Die Regel gilt für $a > 0$, $a \neq 1$ und reelles $k$. Die Bedingung $A > 0$ ist erfüllt, denn $a^k > 0$.
:::

:::formula{#sostituzione-logaritmica titolo="Substitutionsverfahren"}
$$
t = \log_a x \iff x = a^t
$$
Es gelten die Voraussetzungen $a > 0$, $a \neq 1$ und $x > 0$. Durch die Substitution wird eine Gleichung in $\log_a x$ und $(\log_a x)^2$ zu einer algebraischen Gleichung in $t$. Jeder reelle Wert von $t$ ist zulässig und liefert die Lösung $x = a^t$.
:::

:::formula{#disequazioni-logaritmiche titolo="Ungleichung logₐ A > logₐ B"}
$$
\begin{gathered}
\log_a A > \log_a B \iff
\begin{cases}
A > B \\
B > 0
\end{cases}
\quad (a > 1), \\[8pt]
\log_a A > \log_a B \iff
\begin{cases}
A < B \\
A > 0
\end{cases}
\quad (0 < a < 1).
\end{gathered}
$$
Bei einer Basis größer als $1$ bleibt das Ungleichheitszeichen erhalten, bei einer Basis zwischen $0$ und $1$ kehrt es sich um. In jedem System genügt die Definitionsbedingung für das kleinere Argument, da die Positivität des anderen aus der Ungleichung folgt. Für $\geq$, $<$ und $\leq$ gilt dieselbe Regel.
:::

:::formula{#disequazione-logaritmo-numero titolo="Ungleichung logₐ A > k"}
$$
\begin{gathered}
\log_a A > k \iff A > a^k \quad (a > 1), \\[6pt]
\log_a A > k \iff
\begin{cases}
A < a^k \\
A > 0
\end{cases}
\quad (0 < a < 1).
\end{gathered}
$$
Bei $\log_a A < k$ vertauschen sich die beiden Fälle. Die Ungleichung ist daher äquivalent zu $0 < A < a^k$ für $a > 1$ und zu $A > a^k$ für $0 < a < 1$.
:::

## Exponentialgleichungen und Exponentialungleichungen

Beispiele mit beiden Arten von Basen und zur Substitution findest du im Kapitel [Exponentialgleichungen und Exponentialungleichungen](/de/precorso/esponenziali/teoria).

:::formula{#funzione-esponenziale titolo="Exponentialfunktion"}
$$
y = a^x, \qquad a^x > 0 \ \text{ für alle } x \in \mathbb{R}
$$
Es gelten die Voraussetzungen $a > 0$ und $a \neq 1$. Der Graph verläuft durch $(0, 1)$ und hat die waagerechte Asymptote $y = 0$. Für $a > 1$ wächst die Funktion streng monoton, für $0 < a < 1$ fällt sie streng monoton. Außerdem gilt $\left(\dfrac{1}{a}\right)^x = a^{-x}$.
:::

:::formula{#equazione-stessa-base titolo="Gleichung mit gleicher Basis"}
$$
a^A = a^B \iff A = B
$$
Die Regel gilt für $a > 0$ und $a \neq 1$, weil die Exponentialfunktion injektiv ist. Man schreibt beide Seiten als Potenzen mit derselben Basis, zum Beispiel $8^x = 2^{3x}$ und $\dfrac{1}{9} = 3^{-2}$.
:::

:::formula{#esponenziale-uguale-a-un-numero titolo="Gleichung mit konstanter rechter Seite"}
$$
a^A = k \iff A = \log_a k
$$
Die Formel gilt für $a > 0$, $a \neq 1$ und $k > 0$. Für $k \leq 0$ hat die Gleichung keine Lösung, denn $a^A > 0$.
:::

:::formula{#equazione-basi-diverse titolo="Gleichung mit verschiedenen Basen"}
$$
a^A = b^B \iff A \log_c a = B \log_c b
$$
Die Umformung gilt für $a, b > 0$ und jede Basis $c > 0$ mit $c \neq 1$. Man wendet $\log_c$ auf beide Seiten an, da beide positiv sind. So ist etwa $2^x = 3^{x-1}$ äquivalent zu $x \ln 2 = (x - 1) \ln 3$, also gilt $x = \dfrac{\ln 3}{\ln 3 - \ln 2}$.
:::

:::formula{#sostituzione-esponenziale titolo="Substitutionsverfahren"}
$$
t = a^x, \ t > 0 \qquad \Longrightarrow \qquad a^{2x} = t^2, \qquad a^{x+k} = a^k\, t, \qquad a^{-x} = \frac{1}{t}
$$
Es gelten die Voraussetzungen $a > 0$ und $a \neq 1$. Lösungen für $t$ mit $t \leq 0$ entfallen. Aus jedem $t > 0$ erhält man $x = \log_a t$. Bei Ungleichungen schneidet man die Lösungsmenge für $t$ mit dem Bereich $t > 0$, bevor man zur Variablen $x$ zurückkehrt.
:::

:::formula{#disequazioni-esponenziali titolo="Ungleichungen mit gleicher Basis"}
$$
\begin{gathered}
a^A > a^B \iff A > B \quad (a > 1), \\[4pt]
a^A > a^B \iff A < B \quad (0 < a < 1).
\end{gathered}
$$
Bei einer Basis größer als $1$ bleibt das Ungleichheitszeichen erhalten, bei einer Basis zwischen $0$ und $1$ kehrt es sich um. Dasselbe gilt für $\geq$, $<$ und $\leq$. Für $k > 0$ schreibt man $k = a^{\log_a k}$. Ist beispielsweise $a > 1$, so ist die Ungleichung $a^A > k$ äquivalent zu $A > \log_a k$.
:::

:::formula{#esponenziale-secondo-membro-negativo titolo="Ungleichungen mit negativer rechter Seite oder null"}
$$
a^A > k \ \text{ im gesamten Definitionsbereich von } A, \qquad a^A < k \ \text{ nie}
$$
Die Aussagen gelten für $a > 0$ und $k \leq 0$, denn $a^A > 0$. Ebenso ist $a^A \geq k$ immer erfüllt, während $a^A \leq k$ keine Lösung hat.
:::

## Wichtige Funktionswerte und Winkelbeziehungen

Der Einheitskreis und seine Symmetrien werden im Kapitel [Trigonometrische Gleichungen und Ungleichungen](/de/precorso/goniometriche/teoria) beschrieben.

:::formula{#gradi-e-radianti titolo="Gradmaß und Bogenmaß"}
$$
\frac{x}{\pi} = \frac{\alpha}{180^\circ}
$$
Dabei bezeichnet $x$ das Bogenmaß und $\alpha$ das Gradmaß desselben Winkels. Zum Beispiel entsprechen $30^\circ$, $45^\circ$, $60^\circ$ und $90^\circ$ der Reihe nach den Werten $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$, $\dfrac{\pi}{3}$ und $\dfrac{\pi}{2}$.
:::

:::formula{#seno-coseno-tangente titolo="Sinus, Kosinus und Tangens"}
$$
\cos x = x_P, \qquad \sin x = y_P, \qquad \tan x = \frac{\sin x}{\cos x}
$$
$P$ ist der Punkt auf dem Einheitskreis, der zum Winkel $x$ gehört. Daher gilt $-1 \leq \sin x \leq 1$ und $-1 \leq \cos x \leq 1$. Der Tangens ist für $x \neq \dfrac{\pi}{2} + n\pi$ definiert, der Kotangens $\cot x = \dfrac{\cos x}{\sin x}$ für $x \neq n\pi$, jeweils mit $n \in \mathbb{Z}$.
:::

:::formula{#periodicita titolo="Periodizität"}
$$
\sin(x + 2n\pi) = \sin x, \qquad \cos(x + 2n\pi) = \cos x, \qquad \tan(x + n\pi) = \tan x
$$
Die Beziehungen gelten für jedes $n \in \mathbb{Z}$, die dritte überall dort, wo der Tangens definiert ist. Sinus und Kosinus haben die Periode $2\pi$, der Tangens hat die Periode $\pi$. Für $k \neq 0$ haben die Funktionen $\sin(kx)$ und $\cos(kx)$ die Periode $\dfrac{2\pi}{|k|}$.
:::

:::formula{#valori-notevoli titolo="Wichtige Werte von Sinus und Kosinus"}
| $x$ | $\sin x$ | $\cos x$ |
|---|---|---|
| $0$ | $0$ | $1$ |
| $\dfrac{\pi}{6}$ ($30^\circ$) | $\dfrac{1}{2}$ | $\dfrac{\sqrt{3}}{2}$ |
| $\dfrac{\pi}{4}$ ($45^\circ$) | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{2}}{2}$ |
| $\dfrac{\pi}{3}$ ($60^\circ$) | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{1}{2}$ |
| $\dfrac{\pi}{2}$ ($90^\circ$) | $1$ | $0$ |
| $\dfrac{2\pi}{3}$ ($120^\circ$) | $\dfrac{\sqrt{3}}{2}$ | $-\dfrac{1}{2}$ |
| $\dfrac{3\pi}{4}$ ($135^\circ$) | $\dfrac{\sqrt{2}}{2}$ | $-\dfrac{\sqrt{2}}{2}$ |
| $\dfrac{5\pi}{6}$ ($150^\circ$) | $\dfrac{1}{2}$ | $-\dfrac{\sqrt{3}}{2}$ |
| $\pi$ ($180^\circ$) | $0$ | $-1$ |
| $\dfrac{3\pi}{2}$ ($270^\circ$) | $-1$ | $0$ |

Winkel im dritten und vierten Quadranten führt man mithilfe der Symmetrien auf diese Winkel zurück, zum Beispiel $\sin\dfrac{7\pi}{6} = -\sin\dfrac{\pi}{6} = -\dfrac{1}{2}$.
:::

:::formula{#valori-notevoli-tangente titolo="Wichtige Werte des Tangens"}
| $x$ | $\tan x$ |
|---|---|
| $0$ | $0$ |
| $\dfrac{\pi}{6}$ | $\dfrac{\sqrt{3}}{3}$ |
| $\dfrac{\pi}{4}$ | $1$ |
| $\dfrac{\pi}{3}$ | $\sqrt{3}$ |
| $\dfrac{\pi}{2}$ | nicht definiert |

In den übrigen Quadranten ergeben sich die Werte aus der Periode $\pi$ und der Beziehung $\tan(-x) = -\tan x$, zum Beispiel $\tan\dfrac{3\pi}{4} = \tan\left(-\dfrac{\pi}{4}\right) = -1$.
:::

:::formula{#identita-fondamentale titolo="Trigonometrischer Pythagoras und Beziehungen zwischen den Winkelfunktionen"}
$$
\begin{gathered}
\sin^2 x + \cos^2 x = 1, \qquad 1 + \tan^2 x = \frac{1}{\cos^2 x}, \\[6pt]
\cos^2 x = \frac{1}{1 + \tan^2 x}, \qquad \sin^2 x = \frac{\tan^2 x}{1 + \tan^2 x} .
\end{gathered}
$$
Die erste Identität gilt für jedes reelle $x$, die übrigen für $\cos x \neq 0$. Ist $\sin x$ bekannt, so gilt $\cos x = \pm\sqrt{1 - \sin^2 x}$. Das Vorzeichen hängt davon ab, in welchem Quadranten der Winkel liegt.
:::

:::formula{#angoli-associati titolo="Gegenwinkel, Ergänzungen zu π und 2π sowie Verschiebungen um π"}
$$
\begin{aligned}
\sin(-x) &= -\sin x, & \cos(-x) &= \cos x \\
\sin(\pi - x) &= \sin x, & \cos(\pi - x) &= -\cos x \\
\sin(\pi + x) &= -\sin x, & \cos(\pi + x) &= -\cos x \\
\sin(2\pi - x) &= -\sin x, & \cos(2\pi - x) &= \cos x
\end{aligned}
$$
Die Formeln gelten für jedes reelle $x$. Sinus und Tangens sind demnach ungerade Funktionen, der Kosinus ist gerade. Wo der Tangens definiert ist, gilt $\tan(-x) = \tan(\pi - x) = \tan(2\pi - x) = -\tan x$ und $\tan(\pi + x) = \tan x$.
:::

:::formula{#angoli-complementari titolo="Komplementärwinkel und Verschiebungen um π/2"}
$$
\begin{aligned}
\sin\left(\frac{\pi}{2} - x\right) &= \cos x, & \cos\left(\frac{\pi}{2} - x\right) &= \sin x \\[4pt]
\sin\left(\frac{\pi}{2} + x\right) &= \cos x, & \cos\left(\frac{\pi}{2} + x\right) &= -\sin x \\[4pt]
\sin\left(\frac{3\pi}{2} - x\right) &= -\cos x, & \cos\left(\frac{3\pi}{2} - x\right) &= -\sin x \\[4pt]
\sin\left(\frac{3\pi}{2} + x\right) &= -\cos x, & \cos\left(\frac{3\pi}{2} + x\right) &= \sin x
\end{aligned}
$$
Die Formeln gelten für jedes reelle $x$. Wo beide Seiten definiert sind, gilt $\tan\left(\dfrac{\pi}{2} - x\right) = \dfrac{1}{\tan x}$ und $\tan\left(\dfrac{\pi}{2} + x\right) = -\dfrac{1}{\tan x}$.
:::

## Trigonometrische Formeln

Die Additionstheoreme und die Doppelwinkelformeln findest du im Kapitel [Trigonometrische Gleichungen und Ungleichungen](/de/precorso/goniometriche/teoria#formule-di-addizione). Aus ihnen lassen sich die übrigen Formeln herleiten.

:::formula{#formule-di-addizione titolo="Additionstheoreme für Summen und Differenzen"}
$$
\begin{gathered}
\sin(a \pm b) = \sin a \cos b \pm \cos a \sin b, \\[4pt]
\cos(a \pm b) = \cos a \cos b \mp \sin a \sin b, \\[4pt]
\tan(a \pm b) = \frac{\tan a \pm \tan b}{1 \mp \tan a \tan b} .
\end{gathered}
$$
Die ersten beiden Formeln gelten für alle reellen $a, b$, die dritte überall dort, wo $\tan a$, $\tan b$ und $\tan(a \pm b)$ definiert sind. Zum Beispiel gilt $\cos\dfrac{\pi}{12} = \cos\left(\dfrac{\pi}{3} - \dfrac{\pi}{4}\right) = \dfrac{\sqrt{2} + \sqrt{6}}{4}$.
:::

:::formula{#formule-di-duplicazione titolo="Doppelwinkelformeln"}
$$
\begin{gathered}
\sin 2x = 2 \sin x \cos x, \\[4pt]
\cos 2x = \cos^2 x - \sin^2 x = 1 - 2\sin^2 x = 2\cos^2 x - 1, \\[4pt]
\tan 2x = \frac{2 \tan x}{1 - \tan^2 x} .
\end{gathered}
$$
Die ersten beiden Formeln gelten für jedes reelle $x$, die dritte überall dort, wo $\tan x$ und $\tan 2x$ definiert sind. Mit der passenden Darstellung von $\cos 2x$ lässt sich eine Gleichung mit $\cos 2x$ und $\sin x$ oder mit $\cos 2x$ und $\cos x$ in eine quadratische Gleichung mit nur einer Winkelfunktion umformen.
:::

:::formula{#formule-di-triplicazione titolo="Formeln für den dreifachen Winkel"}
$$
\sin 3x = 3 \sin x - 4 \sin^3 x, \qquad \cos 3x = 4 \cos^3 x - 3 \cos x
$$
Die Formeln gelten für jedes reelle $x$. Man erhält sie, indem man $3x = 2x + x$ schreibt und die Additionstheoreme und Doppelwinkelformeln anwendet.
:::

:::formula{#abbassamento-di-grado titolo="Formeln zur Potenzreduktion"}
$$
\sin^2 x = \frac{1 - \cos 2x}{2}, \qquad \cos^2 x = \frac{1 + \cos 2x}{2}, \qquad \sin x \cos x = \frac{\sin 2x}{2}
$$
Die Formeln gelten für jedes reelle $x$ und folgen aus den Doppelwinkelformeln. Sie verwandeln einen quadratischen Ausdruck in Sinus und Kosinus in einen linearen Ausdruck in $\sin 2x$ und $\cos 2x$.
:::

:::formula{#formule-di-bisezione titolo="Halbwinkelformeln"}
$$
\begin{gathered}
\sin\frac{x}{2} = \pm\sqrt{\frac{1 - \cos x}{2}}, \qquad \cos\frac{x}{2} = \pm\sqrt{\frac{1 + \cos x}{2}}, \\[6pt]
\tan\frac{x}{2} = \frac{\sin x}{1 + \cos x} = \frac{1 - \cos x}{\sin x} .
\end{gathered}
$$
In den ersten beiden Formeln wählt man das Vorzeichen der jeweiligen Funktion in dem Quadranten, in dem $\dfrac{x}{2}$ liegt. Die erste Darstellung von $\tan\dfrac{x}{2}$ gilt für $\cos x \neq -1$, die zweite für $\sin x \neq 0$.
:::

:::formula{#formule-parametriche titolo="Parametrisierung mit dem Tangens des halben Winkels"}
$$
\begin{gathered}
\sin x = \frac{2t}{1 + t^2}, \qquad \cos x = \frac{1 - t^2}{1 + t^2}, \qquad \tan x = \frac{2t}{1 - t^2}, \\[6pt]
t = \tan\frac{x}{2} .
\end{gathered}
$$
Die Formeln gelten für $x \neq \pi + 2n\pi$, da dann $\tan\dfrac{x}{2}$ definiert ist. Die dritte setzt außerdem $t \neq \pm 1$ voraus. Durch diese Substitution wird die Gleichung $a \sin x + b \cos x = c$ zu einer höchstens quadratischen Gleichung in $t$. Die Winkel $x = \pi + 2n\pi$ prüft man gesondert in der ursprünglichen Gleichung.
:::

:::formula{#formule-di-prostaferesi titolo="Umwandlung von Summen und Differenzen in Produkte"}
$$
\begin{aligned}
\sin p + \sin q &= 2 \sin\frac{p + q}{2} \cos\frac{p - q}{2} \\[4pt]
\sin p - \sin q &= 2 \cos\frac{p + q}{2} \sin\frac{p - q}{2} \\[4pt]
\cos p + \cos q &= 2 \cos\frac{p + q}{2} \cos\frac{p - q}{2} \\[4pt]
\cos p - \cos q &= -2 \sin\frac{p + q}{2} \sin\frac{p - q}{2}
\end{aligned}
$$
Die Formeln gelten für alle reellen $p, q$. Sie verwandeln eine Summe in ein Produkt, auf das man den Satz vom Nullprodukt anwenden kann.
:::

:::formula{#formule-di-werner titolo="Umwandlung von Produkten in Summen und Differenzen"}
$$
\begin{aligned}
\sin a \sin b &= \frac{\cos(a - b) - \cos(a + b)}{2} \\[4pt]
\cos a \cos b &= \frac{\cos(a - b) + \cos(a + b)}{2} \\[4pt]
\sin a \cos b &= \frac{\sin(a + b) + \sin(a - b)}{2}
\end{aligned}
$$
Die Formeln gelten für alle reellen $a, b$ und verwandeln ein Produkt in eine Summe oder Differenz.
:::

## Trigonometrische Gleichungen und Ungleichungen

Die Lösungsverfahren mit je einem Beispiel pro Gleichungstyp findest du im Kapitel [Trigonometrische Gleichungen und Ungleichungen](/de/precorso/goniometriche/teoria#equazioni-elementari).

:::formula{#equazioni-elementari titolo="Elementare Gleichungen"}
$$
\begin{aligned}
\sin x = k &\iff x = \alpha + 2n\pi \ \vee \ x = \pi - \alpha + 2n\pi \\
\cos x = k &\iff x = \alpha + 2n\pi \ \vee \ x = -\alpha + 2n\pi \\
\tan x = k &\iff x = \alpha + n\pi
\end{aligned}
$$
Dabei ist $\alpha$ ein Winkel, für den in der ersten Zeile $\sin\alpha = k$, in der zweiten $\cos\alpha = k$ und in der dritten $\tan\alpha = k$ gilt. Außerdem ist $n \in \mathbb{Z}$. Die ersten beiden Formeln gelten für $|k| \leq 1$. Für $|k| > 1$ haben diese Gleichungen keine Lösung. Die dritte Formel gilt für jedes reelle $k$.
:::

:::formula{#arcoseno-arcocoseno-arcotangente titolo="Arkussinus, Arkuskosinus und Arkustangens"}
$$
\begin{aligned}
\alpha = \arcsin k &\in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right] \\[4pt]
\alpha = \arccos k &\in [0, \pi] \\[4pt]
\alpha = \arctan k &\in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)
\end{aligned}
$$
Diese Winkel wählt man für $\alpha$, wenn $k$ kein bekannter Tabellenwert ist. Die ersten beiden Umkehrfunktionen sind für $|k| \leq 1$ definiert, der Arkustangens für jedes reelle $k$. Die Lösungen von $\tan x = 2$ sind zum Beispiel $x = \arctan 2 + n\pi$.
:::

:::formula{#casi-particolari titolo="Sonderfälle"}
$$
\begin{aligned}
\sin x = 0 &\iff x = n\pi, & \cos x = 0 &\iff x = \frac{\pi}{2} + n\pi \\[4pt]
\sin x = 1 &\iff x = \frac{\pi}{2} + 2n\pi, & \cos x = 1 &\iff x = 2n\pi \\[4pt]
\sin x = -1 &\iff x = -\frac{\pi}{2} + 2n\pi, & \cos x = -1 &\iff x = \pi + 2n\pi
\end{aligned}
$$
Es gilt $n \in \mathbb{Z}$. In diesen Fällen lassen sich die beiden Lösungsfamilien der elementaren Gleichungen zu einer einzigen zusammenfassen.
:::

:::formula{#uguaglianza-di-due-funzioni titolo="Gleichheit zweier Sinus-, Kosinus- oder Tangenswerte"}
$$
\begin{aligned}
\sin A = \sin B &\iff A = B + 2n\pi \ \vee \ A = \pi - B + 2n\pi \\
\cos A = \cos B &\iff A = B + 2n\pi \ \vee \ A = -B + 2n\pi \\
\tan A = \tan B &\iff A = B + n\pi
\end{aligned}
$$
Die Formeln gelten für $n \in \mathbb{Z}$, die dritte, sofern $\tan A$ und $\tan B$ definiert sind. Die Gleichung $\sin A = \cos B$ führt man durch die Identität $\cos B = \sin\left(\dfrac{\pi}{2} - B\right)$ auf die erste Form zurück.
:::

:::formula{#secondo-grado-in-seno-o-coseno titolo="Quadratische Gleichungen in Sinus oder Kosinus"}
$$
a \sin^2 x + b \sin x + c = 0 \quad \xrightarrow{\ t \, = \, \sin x\ } \quad
\begin{cases}
a t^2 + b t + c = 0 \\
-1 \leq t \leq 1
\end{cases}
$$
Jede Lösung $t$ mit $|t| \leq 1$ liefert die elementare Gleichung $\sin x = t$. Lösungen mit $|t| > 1$ entfallen. Das Gleiche gilt für $t = \cos x$. Treten $\sin^2 x$ und $\cos x$ auf, so erhält man durch Einsetzen von $\sin^2 x = 1 - \cos^2 x$ eine Gleichung mit nur einer Winkelfunktion.
:::

:::formula{#equazioni-omogenee titolo="Homogene quadratische Gleichungen"}
$$
a \sin^2 x + b \sin x \cos x + c \cos^2 x = 0 \iff a \tan^2 x + b \tan x + c = 0
$$
Die Umformung gilt für $a \neq 0$, da Stellen mit $\cos x = 0$ in diesem Fall keine Lösungen sind. Bei der Division durch $\cos^2 x$ geht daher keine Lösung verloren. Für $a = 0$ klammert man $\cos x$ aus. Steht auf der rechten Seite eine Konstante $d$, so schreibt man $d = d\,(\sin^2 x + \cos^2 x)$ und erhält eine homogene Gleichung.
:::

:::formula{#metodo-angolo-aggiunto titolo="Methode des Hilfswinkels"}
$$
\begin{gathered}
a \sin x + b \cos x = R \sin(x + \varphi), \qquad R = \sqrt{a^2 + b^2}, \\[6pt]
\begin{cases}
\cos\varphi = \dfrac{a}{R} \\[8pt]
\sin\varphi = \dfrac{b}{R}
\end{cases}
\end{gathered}
$$
Die Formeln gelten, sofern $a$ und $b$ nicht beide null sind. Die lineare Gleichung $a \sin x + b \cos x = c$ wird zu $\sin(x + \varphi) = \dfrac{c}{R}$. Diese Gleichung hat *genau dann* Lösungen, wenn $|c| \leq R$ gilt.
:::

:::attenzione
Bei der Division durch einen Faktor, der null werden kann, können Lösungen verloren gehen. In $\sin x \cos x = \cos x$ erhält man durch Ausklammern $\cos x\,(\sin x - 1) = 0$ mit den Lösungen $x = \dfrac{\pi}{2} + n\pi$. Nach Division durch $\cos x$ bliebe nur $\sin x = 1$, also $x = \dfrac{\pi}{2} + 2n\pi$.
:::

:::formula{#disequazioni-goniometriche titolo="Elementare Ungleichungen"}
$$
\begin{aligned}
\sin x > k &\iff \alpha + 2n\pi < x < \pi - \alpha + 2n\pi \\
\sin x < k &\iff \pi - \alpha + 2n\pi < x < 2\pi + \alpha + 2n\pi \\
\cos x > k &\iff -\beta + 2n\pi < x < \beta + 2n\pi \\
\cos x < k &\iff \beta + 2n\pi < x < 2\pi - \beta + 2n\pi \\
\tan x > m &\iff \gamma + n\pi < x < \frac{\pi}{2} + n\pi
\end{aligned}
$$
Die ersten vier Formeln gelten für $|k| < 1$ mit $\alpha = \arcsin k$ und $\beta = \arccos k$. Die letzte gilt für jedes reelle $m$ mit $\gamma = \arctan m$. In allen Fällen ist $n \in \mathbb{Z}$. Für $k \geq 1$ hat die Ungleichung $\sin x > k$ keine Lösung. Für $k < -1$ ist sie für jedes $x$ erfüllt und für $k = -1$ für jedes $x$ mit $\sin x \neq -1$. Entsprechendes gilt für den Kosinus.
:::

## Geraden in der kartesischen Ebene

Die Formeln für Geraden werden im Kapitel [Analytische Geometrie und Kegelschnitte](/de/precorso/geometria-analitica/teoria) hergeleitet.

:::formula{#distanza-e-punto-medio titolo="Abstand zweier Punkte und Mittelpunkt einer Strecke"}
$$
\overline{AB} = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}, \qquad M\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)
$$
Die Formeln gelten für die Punkte $A(x_1, y_1)$ und $B(x_2, y_2)$. Die Abstandsformel folgt aus dem Satz des Pythagoras für das rechtwinklige Dreieck mit den Kathetenlängen $|x_2 - x_1|$ und $|y_2 - y_1|$.
:::

:::formula{#equazione-della-retta titolo="Geradengleichung"}
$$
y = mx + q, \qquad ax + by + c = 0, \qquad m = -\frac{a}{b}, \quad q = -\frac{c}{b}
$$
Die explizite Form beschreibt alle nicht vertikalen Geraden. Die implizite Form mit $(a, b) \neq (0, 0)$ beschreibt jede Gerade. Für $b \neq 0$ kann man zwischen beiden Formen wechseln. Vertikale Geraden haben die Gleichung $x = k$, horizontale die Gleichung $y = k$.
:::

:::formula{#coefficiente-angolare titolo="Steigung und Punkt-Steigungs-Form"}
$$
m = \frac{y_2 - y_1}{x_2 - x_1}, \qquad y - y_0 = m\,(x - x_0)
$$
Die erste Formel gibt die Steigung der Geraden durch $A(x_1, y_1)$ und $B(x_2, y_2)$ an und gilt für $x_1 \neq x_2$. Die zweite beschreibt die Gerade mit der Steigung $m$ durch $P(x_0, y_0)$. Variiert man $m$, so erhält man das Büschel aller nicht vertikalen Geraden durch $P$.
:::

:::formula{#retta-per-due-punti titolo="Gerade durch zwei Punkte"}
$$
\frac{y - y_1}{y_2 - y_1} = \frac{x - x_1}{x_2 - x_1}
$$
Die Formel gilt für $x_1 \neq x_2$ und $y_1 \neq y_2$. Ist $x_1 = x_2$, so lautet die Geradengleichung $x = x_1$. Ist $y_1 = y_2$, so lautet sie $y = y_1$.
:::

:::formula{#parallele-e-perpendicolari titolo="Parallele und zueinander senkrechte Geraden"}
$$
r \parallel s \iff m_1 = m_2, \qquad r \perp s \iff m_1 m_2 = -1
$$
Die Formeln gelten für nicht vertikale Geraden mit den Steigungen $m_1$ und $m_2$. Die Senkrechte zur ersten Geraden hat somit die Steigung $-\dfrac{1}{m_1}$, sofern diese definiert ist. In impliziter Form sind die Geraden $ax + by + c = 0$ und $a'x + b'y + c' = 0$ genau dann parallel, wenn $ab' - a'b = 0$ gilt, und genau dann zueinander senkrecht, wenn $aa' + bb' = 0$ gilt.
:::

:::formula{#distanza-punto-retta titolo="Abstand eines Punktes von einer Geraden"}
$$
d(P, r) = \frac{|a x_0 + b y_0 + c|}{\sqrt{a^2 + b^2}}
$$
Die Formel gilt für den Punkt $P(x_0, y_0)$ und die Gerade $r$ in der impliziten Form $ax + by + c = 0$.
:::

:::formula{#intersezione-di-due-rette titolo="Schnitt zweier Geraden"}
$$
\begin{cases}
ax + by + c = 0 \\
a'x + b'y + c' = 0
\end{cases}
$$
Die Lösungen des Gleichungssystems sind die Koordinaten der gemeinsamen Punkte beider Geraden. Für $ab' - a'b \neq 0$ hat das System genau eine Lösung. Für verschiedene parallele Geraden gibt es keine Lösung, für identische Geraden unendlich viele.
:::

## Kegelschnitte

Die Definitionen als geometrische Ortslinien und die Umformung in Normalform findest du im Kapitel [Analytische Geometrie und Kegelschnitte](/de/precorso/geometria-analitica/teoria#riconoscere-una-conica).

:::formula{#parabola titolo="Parabel mit vertikaler Achse"}
$$
y = ax^2 + bx + c, \qquad V\left(-\frac{b}{2a}, -\frac{\Delta}{4a}\right), \qquad x = -\frac{b}{2a}
$$
Es gelte $a \neq 0$ mit $\Delta = b^2 - 4ac$. Die Gerade $x = -\dfrac{b}{2a}$ ist die Symmetrieachse. Die Ordinate des Scheitelpunkts erhält man auch, indem man $x_V$ in die Gleichung einsetzt. Für $a > 0$ ist die Parabel nach oben geöffnet, für $a < 0$ nach unten. Sie trifft die $y$-Achse im Punkt $(0, c)$ und die $x$-Achse an den Lösungsstellen von $ax^2 + bx + c = 0$.
:::

:::formula{#fuoco-e-direttrice titolo="Brennpunkt und Leitgerade einer Parabel"}
$$
F\left(-\frac{b}{2a}, \frac{1 - \Delta}{4a}\right), \qquad y = -\frac{1 + \Delta}{4a}
$$
Die Formeln gelten für die Parabel $y = ax^2 + bx + c$ mit $a \neq 0$. Die Parabel ist die Menge aller Punkte, die vom Brennpunkt $F$ und von der Leitgeraden gleich weit entfernt sind.
:::

:::formula{#parabola-asse-orizzontale titolo="Parabel mit horizontaler Achse"}
$$
x = ay^2 + by + c, \qquad V\left(-\frac{\Delta}{4a}, -\frac{b}{2a}\right), \qquad y = -\frac{b}{2a}
$$
Es gelte $a \neq 0$ mit $\Delta = b^2 - 4ac$. Die Gleichung ergibt sich aus der Parabelgleichung mit vertikaler Achse durch Vertauschen von $x$ und $y$. Für $a > 0$ ist die Parabel nach rechts geöffnet, für $a < 0$ nach links.
:::

:::formula{#circonferenza titolo="Kreis"}
$$
(x - x_0)^2 + (y - y_0)^2 = r^2, \qquad x^2 + y^2 + ax + by + c = 0
$$
Die erste Gleichung beschreibt den Kreis mit dem Mittelpunkt $C(x_0, y_0)$ und dem Radius $r > 0$. Durch Ausmultiplizieren der Quadrate erhält man die zweite Gleichung mit $a = -2x_0$, $b = -2y_0$ und $c = x_0^2 + y_0^2 - r^2$.
:::

:::formula{#centro-e-raggio titolo="Mittelpunkt und Radius aus der allgemeinen Kreisgleichung"}
$$
C\left(-\frac{a}{2}, -\frac{b}{2}\right), \qquad r = \sqrt{\frac{a^2}{4} + \frac{b^2}{4} - c}
$$
Die Gleichung $x^2 + y^2 + ax + by + c = 0$ beschreibt *nur dann* einen Kreis, wenn $\dfrac{a^2}{4} + \dfrac{b^2}{4} - c > 0$ gilt. Ist dieser Ausdruck null, so beschreibt die Gleichung nur den Punkt $C$. Ist er negativ, so erfüllt kein reeller Punkt die Gleichung.
:::

:::formula{#completamento-del-quadrato titolo="Quadratische Ergänzung"}
$$
x^2 + kx = \left(x + \frac{k}{2}\right)^2 - \frac{k^2}{4}, \qquad Ax^2 + Bx = A\left(x + \frac{B}{2A}\right)^2 - \frac{B^2}{4A}
$$
Die erste Formel gilt für jedes reelle $k$, die zweite für $A \neq 0$. Durch quadratische Ergänzung in $x$ und $y$ bringt man eine quadratische Gleichung ohne gemischtes Glied $xy$ auf Normalform.
:::

:::formula{#retta-e-circonferenza titolo="Lage einer Geraden relativ zu einem Kreis"}
$$
\begin{aligned}
d(C, s) < r &\iff s \ \text{ist eine Sekante} \\
d(C, s) = r &\iff s \ \text{ist eine Tangente} \\
d(C, s) > r &\iff s \ \text{ist eine Passante}
\end{aligned}
$$
Dabei ist $d(C, s)$ der Abstand des Mittelpunkts $C$ von der Geraden $s$, den man mit der Formel für den Abstand eines Punktes von einer Geraden berechnet. Der Radius ist $r$.
:::

:::formula{#ellisse titolo="Ellipse"}
$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1, \qquad c^2 = a^2 - b^2 \quad (a > b)
$$
Es wird $a, b > 0$ vorausgesetzt. Die Scheitelpunkte sind $(\pm a, 0)$ und $(0, \pm b)$. Für $a > b$ liegen die Brennpunkte bei $(\pm c, 0)$, für $b > a$ bei $(0, \pm c)$ mit $c^2 = b^2 - a^2$. Die numerische Exzentrizität ist der Quotient aus $c$ und der Länge der großen Halbachse. Sie ist kleiner als $1$.
:::

:::formula{#iperbole titolo="Hyperbel"}
$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1, \qquad c^2 = a^2 + b^2, \qquad y = \pm\frac{b}{a}\,x
$$
Es wird $a, b > 0$ vorausgesetzt. Die Scheitelpunkte sind $(\pm a, 0)$, die Brennpunkte $(\pm c, 0)$ und die Asymptoten die Geraden $y = \pm\dfrac{b}{a}x$. Die Gleichung $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = -1$ beschreibt die Hyperbel mit den Scheitelpunkten $(0, \pm b)$, den Brennpunkten $(0, \pm c)$ und denselben Asymptoten.
:::

:::formula{#iperbole-equilatera titolo="Gleichseitige Hyperbel mit den Koordinatenachsen als Asymptoten"}
$$
xy = k
$$
Für $k \neq 0$ sind die Koordinatenachsen die Asymptoten. Bei $k > 0$ liegen die Äste im ersten und dritten Quadranten mit den Scheitelpunkten $(\sqrt{k}, \sqrt{k})$ und $(-\sqrt{k}, -\sqrt{k})$. Bei $k < 0$ liegen sie im zweiten und vierten Quadranten.
:::

:::formula{#funzione-omografica titolo="Gebrochen-lineare Funktion"}
$$
y = \frac{ax + b}{cx + d}, \qquad x = -\frac{d}{c}, \qquad y = \frac{a}{c}
$$
Es gelten die Voraussetzungen $c \neq 0$ und $ad - bc \neq 0$. Der Graph ist eine gleichseitige Hyperbel mit der vertikalen Asymptote $x = -\dfrac{d}{c}$ und der horizontalen Asymptote $y = \dfrac{a}{c}$. Für $ad - bc = 0$ ist die Funktion auf ihrem gesamten Definitionsbereich konstant.
:::

:::formula{#riconoscere-una-conica titolo="Kegelschnitte erkennen"}
$$
Ax^2 + Cy^2 + Dx + Ey + F = 0
$$
- Eine Parabel liegt vor, wenn genau einer der Koeffizienten $A$ und $C$ null ist und die zugehörige Variable linear vorkommt.
- Für $A = C \neq 0$ ergibt sich ein Kreis.
- Sind $A$ und $C$ verschieden und haben dasselbe Vorzeichen, so ergibt sich eine Ellipse.
- Haben $A$ und $C$ entgegengesetzte Vorzeichen, so ergibt sich eine Hyperbel.

Durch quadratische Ergänzung überprüft man den Typ. Dabei kann sich ein entarteter Fall ergeben, etwa ein einzelner Punkt, die leere Menge oder ein Geradenpaar.
:::

:::formula{#conica-traslata titolo="Verschobene Ellipse und Hyperbel"}
$$
\frac{(x - x_0)^2}{a^2} + \frac{(y - y_0)^2}{b^2} = 1, \qquad \frac{(x - x_0)^2}{a^2} - \frac{(y - y_0)^2}{b^2} = 1
$$
Die Gleichungen beschreiben die um den Vektor $(x_0, y_0)$ verschobene Ellipse bzw. Hyperbel in Normalform. Für den Mittelpunkt, die Scheitelpunkte, die Brennpunkte und die Asymptoten addiert man $x_0$ zu den Abszissen und $y_0$ zu den Ordinaten.
:::

:::formula{#retta-e-conica titolo="Lage einer Geraden relativ zu einem Kegelschnitt"}
$$
\begin{cases}
y = mx + q \\
f(x, y) = 0
\end{cases}
\quad \longrightarrow \quad \alpha x^2 + \beta x + \gamma = 0
$$
Setzt man die Geradengleichung in die Gleichung des Kegelschnitts $f(x, y) = 0$ ein, erhält man die Bestimmungsgleichung für die Schnittpunkte. Ist sie quadratisch, so ist die Gerade für $\Delta > 0$ eine Sekante, für $\Delta = 0$ eine Tangente und für $\Delta < 0$ eine Passante. Um die Tangenten durch den Punkt $P(x_0, y_0)$ zu bestimmen, fordert man $\Delta = 0$ für die Gerade $y - y_0 = m(x - x_0)$. Die vertikale Gerade $x = x_0$ prüft man gesondert.
:::
