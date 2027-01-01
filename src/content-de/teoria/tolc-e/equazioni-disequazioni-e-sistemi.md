---
titolo: "Gleichungen, Ungleichungen und Gleichungssysteme"
sommario: "Lineare und quadratische Gleichungen, darauf zurückführbare Gleichungen, lineare Gleichungssysteme, Ungleichungen sowie Gleichungen und Ungleichungen mit Brüchen, Wurzeln und Beträgen."
---

## Lineare Gleichungen

:::definizione{#equazione-e-soluzione titolo="Gleichung und Lösung"}
Eine **Gleichung** setzt zwei Ausdrücke gleich und enthält einen Buchstaben, die **Unbekannte**, die meist mit $x$ bezeichnet wird. Gesucht sind die Werte, für die die Gleichheit gilt. Der Ausdruck links vom Zeichen $=$ heißt **linke Seite**, der rechts davon **rechte Seite**. Eine **Lösung** ist eine Zahl, die beim Einsetzen für die Unbekannte auf beiden Seiten denselben Wert ergibt.

Die Zahl $4$ ist die Lösung der Gleichung $3x - 5 = 7$, weil $3 \cdot 4 - 5 = 7$. Der Punkt $2$ ist keine Lösung, weil $3 \cdot 2 - 5 = 1$ sich von $7$ unterscheidet. Eine Gleichung zu lösen bedeutet, all ihre Lösungen zu finden.
:::

:::teorema{#principi-di-equivalenza titolo="Äquivalenzprinzipien"}
Zwei Gleichungen sind **äquivalent**, wenn sie die gleichen Lösungen haben. Um eine Gleichung zu lösen, verwenden Sie zwei Regeln, um sie in nacheinander einfachere Äquivalentgleichungen zu verwandeln.

- **Erste Regel.** Hinzufügen oder Subtrahieren der gleichen Zahl oder Ausdruck auf beiden Seiten ergibt eine gleichwertige Gleichung.
- **Zweite Regel.** Multiplikation oder Division beider Seiten durch die gleiche Zahl ungleich Null ergibt eine äquivalente Gleichung.

Beide Regeln funktionieren, weil die Anwendung der gleichen Operation die Gleichheit bewahrt, und die inverse Operation die ursprüngliche Gleichung wiederherstellt. Vom ersten Grundsatz aus folgt die **Beförderungsregel**: Ein Begriff wechselt von einem Mitglied zum anderen und ändert sich durch Zeichen.
$$
\begin{aligned}
5x - 3 &= 2x + 9\\[6pt]
5x - 2x &= 9 + 3\\[6pt]
3x &= 12\\[6pt]
x &= 4
\end{aligned}
$$
Im zweiten Schritt haben wir $2x$ nach links als $-2x$ und $-3$ nach rechts als $+3$ verschoben. Im letzten Schritt teilten wir beide Seiten durch $3$.
:::

:::definizione{#equazioni-di-primo-grado titolo="Lineare Gleichung"}
Eine **lineare Gleichung**, oder linear, ist eine Gleichung, die mit den Grundsätzen der Äquivalenz führt zur Form $ax = b$, wobei $a$ und $b$ Das sind Zahlen. Es gibt drei Fälle.

- Wenn $a \neq 0$ (das Symbol $\neq$ "nicht anders als" liest) die Gleichung **bestimmt** und die einzige Lösung $x = \dfrac{b}{a}$ hat.
- Wenn $a = 0$ und $b \neq 0$, die Gleichung hat **keine Lösung**, weil $0 \cdot x$ entspricht $0$ für jeden $x$.
- Wenn $a = 0$ und $b = 0$ ist die Gleichung eine **Identität**, erfüllt durch jede reelle Zahl.

Die Gleichung $2(x + 1) = 2x + 5$ reduziert sich auf $2x + 2 = 2x + 5$, oder $0 \cdot x = 3$, so dass es keine Lösung hat. Die Gleichung $3(x - 2) = 3x - 6$ reduziert sich auf $0 \cdot x = 0$, so dass jede reelle Zahl eine Lösung ist.
:::

:::esempio{titolo="Gleichung mit gebrochenen Koeffizienten"}
Um numerische Nenner zu klären, multiplizieren Sie beide Seiten mit ihrem kleinsten Vielfachen. In der Gleichung $\dfrac{x - 1}{2} - \dfrac{x + 2}{3} = 1$ ist das kleinste gemeinsame Vielfache der Nenner $6$.
$$
\begin{aligned}
3(x - 1) - 2(x + 2) &= 6\\[6pt]
3x - 3 - 2x - 4 &= 6\\[6pt]
x &= 13
\end{aligned}
$$
Das Minuszeichen vor dem zweiten Bruchteil gilt für den gesamten Zähler $x + 2$, so dass das Produkt $-2(x + 2)$ $-2x - 4$ entspricht. Die Wiedereinsetzung bestätigt das Ergebnis, weil $\dfrac{12}{2} - \dfrac{15}{3} = 6 - 5 = 1$.
:::

## Quadratische Gleichungen

:::definizione{#equazioni-di-secondo-grado titolo="Quadratische Gleichung"}
Eine **quadratische Gleichung** ist eine Gleichung, die zur Form führt
$$
ax^2 + bx + c = 0, \qquad a \neq 0.
$$
Die Zahlen $a$, $b$ und $c$ sind die **Koeffizienten**und $c$ wird auch als**konstanter Begriff** bezeichnet. Für die Gleichung $3x^2 = 5x + 2$ haben wir $3x^2 - 5x - 2 = 0$, mit $a = 3$, $b = -5$ und $c = -2$. Eine quadratische Gleichung hat höchstens zwei reelle Lösungen.
:::

:::teorema{#equazioni-pure-e-spurie titolo="Quadratische Gleichungen ohne lineares oder ohne konstantes Glied"}
Wenn einer der Begriffe fehlt, können wir die Gleichung ohne die Lösungsformel für quadratische Gleichungen lösen.

- Wenn $b = 0$ die Gleichung **rein** ist und die Form $ax^2 + c = 0$ hat. $x^2$ isoliert. Wenn die resultierende Zahl positiv ist, sind die beiden Lösungen Gegensätze. Wenn es negativ ist, gibt es keine wirklichen Lösungen, weil ein Quadrat nicht negativ sein kann.
- Wenn die Gleichung $c = 0$ **spuria** ist und die Form $ax^2 + bx = 0$ hat. Durch die Aufnahme von $x$ erhalten Sie $x(ax + b) = 0$. Ein Produkt kann nur dann Null sein, wenn mindestens ein Faktor Null ist, so dass die Lösungen $x = 0$ und $x = -\dfrac{b}{a}$ sind.

Die Gleichung $2x^2 - 50 = 0$ vereinfacht auf $x^2 = 25$, also $x = \pm 5$. Wir lesen $x = \pm 5$ als "$x$ ist plus oder minus $5$", was den beiden Lösungen $x = 5$ und $x = -5$ entspricht. Die Gleichung $x^2 + 9 = 0$ hat keine wirklichen Lösungen, weil sie $x^2 = -9$ erfordert. Für die Gleichung $4x^2 + 6x = 0$ ohne konstantes Glied, schreiben
$$
\begin{aligned}
4x^2 + 6x &= 0\\[6pt]
2x(2x + 3) &= 0\\[6pt]
x = 0 \;\vee\; x &= -\frac{3}{2}
\end{aligned}
$$
Das Symbol $\vee$ bedeutet "oder".
:::

:::attenzione
Beide Seiten durch $x$ zu teilen, verliert die Lösung $x = 0$. Die Gleichung $x^2 = 5x$ hat Lösungen $x = 0$ und $x = 5$, aber die Division durch $x$ gibt nur $x = 5$. Die zweite Regel der Äquivalenz erfordert einen ungleich Null-Divisor, und das Unbekannte kann Null sein.
:::

:::teorema{#formula-risolutiva titolo="Diskriminante und Lösungsformel"}
Der **Diskriminierende** in Gleichung $ax^2 + bx + c = 0$ ist die Zahl
$$
\Delta = b^2 - 4ac,
$$
wobei $\Delta$ der griechische Großbuchstaben Delta ist. Das Zeichen des Diskriminanten bestimmt die Anzahl der reellen Lösungen.

- Wenn $\Delta > 0$ Lösungen zwei und voneinander getrennt sind und durch **Lösungsformel** $x = \dfrac{-b \pm \sqrt{\Delta}}{2a}$ gegeben werden.
- Wenn $\Delta = 0$ beide Lösungen mit dem einzigen Wert $x = -\dfrac{b}{2a}$ übereinstimmen.
- Wenn $\Delta < 0$, gibt es keine reellen Lösungen.

Die Multiplikation der Gleichung durch $4a$ und das Ausfüllen des Quadrats ergibt $(2ax + b)^2 = \Delta$. Ein Quadrat ist nicht negativ, wenn also $\Delta < 0$ keine wirkliche Zahl die Gleichheit erfüllt. Wenn $\Delta \geq 0$, bekommen wir $2ax + b = \pm\sqrt{\Delta}$, was die Formel ergibt.

Für $3x^2 - 5x - 2 = 0$ berechnen wir
$$
\begin{aligned}
\Delta &= (-5)^2 - 4 \cdot 3 \cdot (-2)\\[6pt]
&= 25 + 24 = 49\\[6pt]
x &= \frac{5 \pm 7}{6}
\end{aligned}
$$
Die Lösungen sind $x = \dfrac{12}{6} = 2$ und $x = \dfrac{-2}{6} = -\dfrac{1}{3}$. Die Gleichung $4x^2 - 4x + 1 = 0$ hat $\Delta = 16 - 16 = 0$ und nur eine Lösung, $x = \dfrac{4}{8} = \dfrac{1}{2}$. Die Gleichung $x^2 + 2x + 5 = 0$ hat $\Delta = 4 - 20 = -16$, also keine reellen Lösungen.
:::

:::teorema{#somma-e-prodotto titolo="Summe und Produkt der Lösungen"}
Wenn $\Delta \geq 0$, die Lösungen $x_1$ und $x_2$ der Gleichung $ax^2 + bx + c = 0$ die Identitäten erfüllen
$$
x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a}.
$$
Wenn wir die beiden Ausdrücke der Lösungsformel für quadratische Gleichungen hinzufügen, haben die Begriffe, die $\sqrt{\Delta}$ enthalten, entgegengesetzte Zeichen und stornieren, so dass $\dfrac{-2b}{2a} = -\dfrac{b}{a}$ zurückbleibt.

Wenn $a = 1$, die Gleichung nimmt die Form $x^2 - sx + p = 0$, wobei $s$ die Summe und $p$ das Produkt der Lösungen. Für $x^2 - 7x + 10 = 0$ benötigen wir zwei Zahlen mit Summe $7$ und Produkt $10$. Das sind $2$ und $5$, also die Lösungen.

Die Lösungen geben auch die Faktorisierung der Trinom, $ax^2 + bx + c = a(x - x_1)(x - x_2)$, die im Kapitel über Polynome verwendet. Zum Beispiel $3x^2 - 5x - 2 = 3(x - 2)\left(x + \dfrac{1}{3}\right) = (x - 2)(3x + 1)$.
:::

## Auf lineare und quadratische Gleichungen zurückführbare Gleichungen

:::teorema{#annullamento-del-prodotto titolo="Satz vom Nullprodukt"}
Ein Produkt ist Null, wenn und nur, wenn mindestens einer seiner Faktoren Null ist. Für zwei Ausdrücke $A(x)$ und $B(x)$ bedeutet dies:
$$
\begin{aligned}
&A(x) \cdot B(x) = 0\\[6pt]
&\Leftrightarrow\quad A(x) = 0 \;\vee\; B(x) = 0
\end{aligned}
$$
wobei der Doppelpfeil $\Leftrightarrow$ "wenn und nur wenn" bedeutet. Für die Gleichung $(x + 4)(2x - 3) = 0$ wird jeder Faktor gleich Null gesetzt.
$$
\begin{aligned}
&(x + 4)(2x - 3) = 0\\[6pt]
&\Rightarrow\quad x = -4 \;\vee\; x = \frac{3}{2}
\end{aligned}
$$
Der einfache Pfeil $\Rightarrow$ wird "implizieren" und zeigt an, dass durch das Schreiben nach links folgt der rechten.

Diese Regel hilft Polynomgleichungen von Grad größer als zwei zu lösen. Bewegen Sie alle Begriffe nach links, Faktor das Polynom mit den Methoden aus dem Kapitel auf Polynomen, dann setzen Sie jeden Faktor gleich Null.
$$
\begin{aligned}
x^3 - 4x &= 0\\[6pt]
x(x - 2)(x + 2) &= 0\\[6pt]
x = 0 \;\vee\; x &= \pm 2
\end{aligned}
$$
In der Gleichung $x^3 - 3x^2 - x + 3 = 0$ bestimmen wir das Polynom durch Gruppierung.
$$
\begin{aligned}
x^2(x - 3) - (x - 3) &= 0\\[6pt]
(x - 3)\left(x^2 - 1\right) &= 0\\[6pt]
x = 3 \;\vee\; x &= \pm 1
\end{aligned}
$$
:::

:::attenzione
Die Regel gilt nur für Produkte gleich Null. Die Gleichung $x(x - 2) = 8$ impliziert nicht $x = 8$, weil für $x = 8$ das Produkt $8 \cdot 6 = 48$ entspricht. Die Gleichung als $x^2 - 2x - 8 = 0$ umschreiben, um die Lösungen $x = 4$ und $x = -2$ zu erhalten.
:::

:::definizione{#equazioni-biquadratiche titolo="Biquadratische Gleichung"}
Eine **Zweiquadrierung** hat die Form $ax^4 + bx^2 + c = 0$, mit $a \neq 0$, und enthält daher nur $x^4$, $x^2$ und den bekannten Begriff. Da $x^4 = \left(x^2\right)^2$ gibt die Einstellung $t = x^2$ die quadratische Gleichung $at^2 + bt + c = 0$ in der Variable $t$ an. Für jede Lösung $t$, lösen $x^2 = t$, die nur reelle Lösungen hat, wenn $t \geq 0$.

Für $x^4 - 5x^2 + 4 = 0$ wird $t^2 - 5t + 4 = 0$, mit Lösungen $t = 1$ und $t = 4$. Von $x^2 = 1$ folgt $x = \pm 1$ und von $x^2 = 4$ folgt $x = \pm 2$, so dass es vier Lösungen gibt. Für $x^4 - 3x^2 - 4 = 0$ erhalten Sie $t = 4$ und $t = -1$. Der Wert $t = -1$ wird verworfen, weil $x^2 = -1$ keine reellen Lösungen hat und die Lösungen $x = \pm 2$ übrig bleiben.
:::

## Lineare Gleichungssysteme und Sachaufgaben

:::definizione{#sistema-lineare titolo="Lineares System aus zwei Gleichungen"}
Ein **System** ist eine Reihe von Gleichungen, die zusammen mit den gleichen Werten wie die Unbekannten zu überprüfen sind. Schreibe die Gleichungen eine unter dem anderen und gruppiere sie mit einer Klammer. Das System ist **linear**, wenn jede Gleichung Grad eins hat. Eine **Lösung** eines Systems in den Unbekannten $x$ und $y$ ist ein Zahlenpaar, das $(x; y)$, das alle Gleichungen überprüft, geschrieben ist.
$$
\begin{cases} x + y = 7\\ x - y = 3 \end{cases}
$$
Das Paar $(5; 2)$ ist eine Lösung, weil $5 + 2 = 7$ und $5 - 2 = 3$.
:::

:::teorema{#sostituzione-e-riduzione titolo="Einsetzungs- und Additionsverfahren"}
In der **Ersatzmethode** wird eine Gleichung verwendet, die den Ausdruck in der anderen Formel ersetzt, die zu einer Gleichung in einer einzigen Unbekannten wird.
$$
\begin{cases} y = 2x - 1\\ 3x + 2y = 12 \end{cases}
$$
Die Substitution von $y = 2x - 1$ in der zweiten Gleichung ergibt $3x + 2(2x - 1) = 12$, das heißt $7x = 14$ und $x = 2$. Die erste Gleichung ergibt dann $y = 2 \cdot 2 - 1 = 3$, also ist die Lösung $(2; 3)$.

In der **Eliminationsmethode** multiplizieren Sie zunächst jede Gleichung mit einer geeigneten Zahl, dann fügen oder subtrahieren Sie die Gleichungen nebeneinander, um eine Variable zu beseitigen. Die gleiche Menge zu gleichen Mengen hinzuzufügen, bleibt gleich.
$$
\begin{cases} 2x + 3y = 12\\ 4x - 3y = 6 \end{cases}
$$
Die Hinzufügung der entsprechenden Seiten storniert $3y$ und $-3y$, so dass $6x = 18$ oder $x = 3$. $x = 3$ in die erste Gleichung zu ersetzen ergibt $6 + 3y = 12$, also $y = 2$ und die Lösung ist $(3; 2)$.
:::

::grafico{f="4-2*x/3;(4*x-6)/3" xmin=-1.5 xmax=7 ymin=-3 ymax=6 legenda=0 punti="3,2,pieno" segmenti="3,0,3,2;0,2,3,2" etichette="4.6,1.5,2x + 3y = 12;2.2,5.3,4x − 3y = 6;2.85,2.5,P" titolo="Die Gleichungen $2x + 3y = 12$ und $4x - 3y = 6$ beschreiben zwei Geraden mit dem Schnittpunkt $P = (3; 2)$. Die Koordinaten von $P$ sind die Lösung des Systems"}

:::teorema{#numero-di-soluzioni-di-un-sistema titolo="Systeme mit einer, unendlich vielen oder keiner Lösung"}
Ein lineares System aus zwei Gleichungen in zwei Variablen hat entweder **eine Lösung**, **keine Lösung** oder **unendliche viele Lösungen**. Für das System
$$
\begin{cases} ax + by = c\\ a'x + b'y = c' \end{cases}
$$
Bei $a'$, $b'$ und $c'$, die nicht von Null sind, werden die drei Fälle durch die Verhältniszahlen zwischen den Koeffizienten ermittelt.

| Verhältnis zwischen den Koeffizienten | System |
|---|---|
| ${\dfrac{a}{a'} \neq \dfrac{b}{b'}}$ | bestimmt |
| ${\dfrac{a}{a'} = \dfrac{b}{b'} \neq \dfrac{c}{c'}}$ | unlösbar |
| ${\dfrac{a}{a'} = \dfrac{b}{b'} = \dfrac{c}{c'}}$ | unbegrenzt |

Das System bestehend aus $x + y = 7$ und $x - y = 3$ hat eine einzigartige Lösung, da die Verhältnisse $\dfrac{1}{1}$ und $\dfrac{1}{-1}$ unterschiedlich sind. Das System bestehend aus $x + 2y = 3$ und $2x + 4y = 10$ hat keine Lösung. Die Multiplikation der ersten Gleichung um $2$ ergibt $2x + 4y = 6$, was $2x + 4y = 10$ widerspricht. Das System aus $x + 2y = 3$ und $2x + 4y = 6$ hat unendlich viele Lösungen. Die zweite Gleichung ist doppelt so groß wie die erste, so dass sie genau die gleichen Lösungen haben, die alle Paare erfüllen $x = 3 - 2y$, wie $(3; 0)$ und $(1; 1)$.

In der kartesischen Ebene stellt jede lineare Gleichung in $x$ und $y$ eine Gerade dar, wie im Kapitel über analytische Geometrie erklärt. Die drei Fälle entsprechen Linien, die sich an einem einzigen Punkt, parallelen Geraden und zufälligen Linien durchschneiden.
:::

:::esempio{titolo="Eine Aufgabe als Gleichungssystem formulieren"}
Ein Kino verkauft Vollpreis-Tickets für $8$ Euro und ermäßigte Tickets für $5$ Euro. Eines Abends verkauft es $120$ Tickets für insgesamt $810$ Euro. $x$ und $y$ sind die Zahlen der vollen und reduzierten Preise. Jede Information gibt eine Gleichung.
$$
\begin{cases} x + y = 120\\ 8x + 5y = 810 \end{cases}
$$
Die erste Gleichung ergibt $y = 120 - x$. Die Substitution der zweiten ergibt $8x + 5(120 - x) = 810$, das heißt $3x = 210$, also $x = 70$ und $y = 50$. Die Kontrolle über die Einzahlung gibt $8 \cdot 70 + 5 \cdot 50 = 560 + 250 = 810$ Euro. In einem Problem ist eine Lösung nur dann akzeptabel, wenn sie im Kontext sinnvoll ist, und in diesem Fall sind die beiden Zahlen ganz positiv.
:::

## Lineare und quadratische Ungleichungen

:::definizione{#disequazioni-e-intervalli titolo="Ungleichung und Intervalle"}
Eine **inequality** vergleicht zwei Ausdrücke, die einen unbekannten betreffen. Die Symbole sind $<$ (weniger als), $>$ (größer als), $\leq$ (kleiner als oder gleich) und $\geq$ (größer als oder gleich). Normalerweise gibt es unendlich viele Lösungen, die einen oder mehrere **Intervalle** auf der realen Linie bilden.

| Bedingung | Bereich | Enthält Nummern |
|---|---|---|
| $2 < x \leq 5$ | $(2, 5]$ | die Nummern $2$ bis $5$, ausgenommen $2$ und $5$ einschließlich |
| $x \geq 0$ | $[0, +\infty)$ | die Zahlen größer oder gleich $0$ |
| $x < 1 \;\vee\; x > 3$ | $(-\infty, 1) \cup (3, +\infty)$ | weniger als $1$ und mehr als $3$ |

Die quadratische Klammer zeigt, dass der Extremismus zum Bereich gehört, die runde Klammer zeigt, dass er ausgeschlossen ist. Symbole $+\infty$ und $-\infty$ Sie lesen "mehr unendlich" und "weniger unendlich." Sie zeigen, dass das Intervall endlos weitergeht und da es sich nicht um Zahlen handelt, haben sie immer runde Klammern. Das Symbol $\cup$ wird "eingesetzt" und vereint die Zahlen der beiden Bereiche.
:::

:::teorema{#disequazioni-di-primo-grado titolo="Lineare Ungleichungen"}
Bei Abweichungen gelten die gleichen Äquivalenzgrundsätze wie bei den Gleichungen. Der Unterschied ist der Weg der Ungleichung.

- Das Hinzufügen oder Subtrahieren der gleichen Zahl auf beiden Seiten bewahrt die Richtung.
- Das Multiplizieren oder Trennen beider Seiten durch eine *positive* Zahl bewahrt die Richtung.
- Multiplikation oder Teilung beider Seiten durch eine *negative* Zahl **verneigt die Richtung**.

Wir können die dritte Regel mit Zahlen überprüfen. Wir haben $2 < 5$, und die Multiplikation beider Seiten mit $-1$ ergibt $-2 > -5$.
$$
\begin{aligned}
3 - 2x &\geq 7\\[6pt]
-2x &\geq 4\\[6pt]
x &\leq -2
\end{aligned}
$$
Im letzten Schritt haben wir beide Seiten durch $-2$ geteilt, so dass wir die Ungleichung umgekehrt haben. Die Lösungspalette ist das Bereich $(-\infty, -2]$.
:::

:::teorema{#segno-del-trinomio titolo="Quadratische Ungleichungen und Vorzeichen des Trinoms"}
Schreiben Sie eine quadratische Ungleichung in Form $ax^2 + bx + c > 0$ oder die äquivalente Form mit einem anderen Relationszeichen. Der Graph von $y = ax^2 + bx + c$ ist eine **Parabel**, wie im Kapitel über analytische Geometrie diskutiert, und es öffnet sich nach oben, wenn $a > 0$. Die Lösungen der zugehörigen Gleichung $ax^2 + bx + c = 0$ sind die Koordinaten, an denen die Parabel die $x$-Achse kreuzt oder berührt. Das Trinom ist positiv, wo die Parabel über der $x$-Achse liegt und wo sie unten liegt. Für $a > 0$ gibt es drei Fälle.

- Wenn $\Delta > 0$ und die Wurzeln $x_1 < x_2$ sind, ist das Trinom positiv für $x < x_1 \;\vee\; x > x_2$ und negativ für $x_1 < x < x_2$.
- Wenn $\Delta = 0$ und die einzige Wurzel $x_1$ ist, ist das Trinom für jeden $x \neq x_1$ positiv und negativ für keinen Wert von $x$.
- Wenn $\Delta < 0$, das Trinom positiv für jedes echte $x$ ist.

Wenn $\Delta > 0$, das Trinom positiv ist **außerhalb**das Intervall zwischen den Wurzeln und negativ**innen** es. Für $\geq$ und $\leq$ enthalten wir auch die Werte, bei denen das Trinom verschwindet. Wenn $a < 0$, multiplizieren Sie beide Seiten mit $-1$ und die Ungleichung umkehren.

Die Trinom $x^2 - x - 6$ verschwindet bei $x = -2$ und $x = 3$. Die Ungleichung $x^2 - x - 6 > 0$ hat Lösungen $x < -2 \;\vee\; x > 3$, während $x^2 - x - 6 \leq 0$ Lösungen $-2 \leq x \leq 3$ hat.
:::

::grafico{f="x^2-x-6" xmin=-4.5 xmax=5.5 ymin=-7.5 ymax=7.5 punti="-2,0,pieno;3,0,pieno" etichette="-4.2,2.6,y > 0;3.9,2.6,y > 0;0.7,-3.6,y < 0" titolo="Die Parabel $y = x^2 - x - 6$ schneidet die $x$-Achse in $-2$ und $3$. Sie liegt über der Achse für $x < -2$ und für $x > 3$ und darunter für $-2 < x < 3$"}

:::esempio{titolo="Diskriminante null oder negativ bei negativem Koeffizienten"}
- Das Trinom $x^2 - 4x + 4$ ist das Quadrat $(x - 2)^2$, das für $x = 2$ null ist und für jeden anderen $x$ positiv ist. Die Ungleichung $x^2 - 4x + 4 > 0$ hält für alle $x \neq 2$, während $x^2 - 4x + 4 \leq 0$ nur für $x = 2$.
- Das Trinom $x^2 + x + 1$ hat $\Delta = 1 - 4 = -3$ und $a > 0$, also ist es für jeden $x$ positiv. Die Ungleichung $x^2 + x + 1 < 0$ hat keine Lösungen.
- Die Ungleichung $-x^2 + 4x - 3 > 0$ entspricht $x^2 - 4x + 3 < 0$. Die Trinom $x^2 - 4x + 3$ verschwindet bei $x = 1$ und $x = 3$, so dass die Lösungen $1 < x < 3$ sind.
:::

:::attenzione
Die Ungleichung $x^2 > 9$ entspricht nicht $x > 3$. Der Punkt $-4$ ist eine Lösung, weil $(-4)^2 = 16 > 9$. Das Schreiben $x^2 - 9 > 0$ und die Werte außerhalb des Intervalls zwischen den Wurzeln $-3$ und $3$ ergibt $x < -3 \;\vee\; x > 3$.
:::

:::definizione{#sistemi-di-disequazioni titolo="Ungleichungssystem"}
Die Lösungen eines **System der Ungleichungen** sind die Zahlen, die jede Ungleichung im System befriedigen. Lösen Sie jede Ungleichung getrennt, dann nehmen Sie den gemeinsamen Teil der Lösungsmengen, genannt ihre **Schnitt**.
$$
\begin{cases} 2x - 1 > 3\\ x + 4 \geq 3x - 6 \end{cases}
$$
Die erste Ungleichung ergibt $2x > 4$, das heißt $x > 2$. Die zweite gibt $-2x \geq -10$, das heißt $x \leq 5$. Die Zahlen, die beide Bedingungen erfüllen, bilden das Intervall $(2, 5]$.
:::

::grafico{assi=0 uguale=1 poligoni="2,-0.07 5,-0.07 5,0.07 2,0.07" linee="-0.8,0 7.8,0;7.55,0.15 7.8,0 7.55,-0.15;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1;7,-0.1 7,0.1;2,1.5 7.6,1.5;-0.6,0.8 5,0.8" punti="2,1.5,vuoto;5,0.8,pieno;2,0,vuoto;5,0,pieno" etichette="-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;4.93,-0.5,5;5.93,-0.5,6;6.93,-0.5,7;-2.2,1.4,x > 2;-2.2,0.7,x ≤ 5" xmin=-2.5 xmax=8.2 ymin=-0.9 ymax=2 titolo="Lösungen von $x > 2$ und $x \leq 5$ auf der reellen Zahlengeraden. Die gemeinsamen Zahlen beider Mengen bilden das Intervall $(2, 5]$"}

## Bruchgleichungen und -ungleichungen

:::definizione{#equazioni-fratte titolo="Bruchgleichung und Definitionsbedingungen"}
Eine Gleichung ist **fragment**, wenn die Unbekannte in mindestens einem Nenner erscheint. Die Division um Null ist undefiniert, also müssen wir jeden Wert von $x$ ausschließen, der jeden Nenner Null macht. Die Ungleichungen, die sie ausschließen, heißen **Lebensbedingungen** und verkürzten sich mit C.E.

Nach der Erfassung der Einschränkungen multiplizieren Sie beide Seiten mit dem gemeinsamen Nenner, der für jeden zulässigen Wert ungleich Null ist. Lösen Sie die resultierende Gleichung und verwerfen Sie alle Lösungen, die die Einschränkungen verletzen.
Für $\dfrac{x + 4}{x - 2} = 3$ beträgt die Domain-Beschränkung $x \neq 2$.
$$
\begin{aligned}
x + 4 &= 3(x - 2)\\[6pt]
x + 4 &= 3x - 6\\[6pt]
x &= 5
\end{aligned}
$$
Der Wert $x = 5$ erfüllt die Einschränkung und ist daher die Lösung. In der Gleichung $\dfrac{x^2}{x - 3} = \dfrac{9}{x - 3}$ ist die Bedingung $x \neq 3$. Durch Multiplikation mit $x - 3$ erhalten Sie $x^2 = 9$, das heißt $x = \pm 3$. $x = 3$ verwerfen, so dass nur die Lösung $x = -3$.
:::

:::teorema{#disequazioni-fratte titolo="Bruchungleichungen und Vorzeichenanalyse"}
Um eine rationale Ungleichung in Form $\dfrac{N(x)}{D(x)} > 0$ oder eine ähnliche Form mit einem anderen Relationszeichen zu schreiben, bewegen Sie alle Begriffe nach links und kombinieren sie in einem einzigen Bruchteil. Ein Bruchteil ist positiv, wenn der Zähler und Nenner das gleiche Zeichen und negativ haben, wenn ihre Zeichen sich unterscheiden. **Die Zeichenanalyse** erfolgt in drei Schritten.

1. Bestimmen Sie die Werte von $x$, die den Zähler positiv machen.
2. Bestimmen Sie die Werte von $x$, die den Nenner positiv machen.
3. Die Zeichen in einem Diagramm aufnehmen und das Zeichen der Fraktion für jedes Intervall bestimmen.

Für $\dfrac{x - 1}{x + 2} \geq 0$ ist der Zähler positiv, wenn $x > 1$ und der Nenner positiv ist, wenn $x > -2$.

::grafico{assi=0 uguale=1 linee="-4,4 3.7,4;3.5,4.12 3.7,4 3.5,3.88;-2,3.92 -2,4.08;1,3.92 1,4.08;-5.7,1.6 3.7,1.6" segmenti="-2,4,-2,0.4;1,4,1,0.4" punti="1,3.1,pieno;-2,2.2,pieno;1,0.9,pieno;-2,0.9,vuoto" etichette="-2.2,4.3,−2;0.93,4.3,1;-5.6,3,x − 1;-5.6,2.1,x + 2;-5.6,0.8,Bruch;-3.2,3,−;-0.6,3,−;2.3,3,+;-3.2,2.1,−;-0.6,2.1,+;2.3,2.1,+;-3.2,0.8,+;-0.6,0.8,−;2.3,0.8,+" xmin=-5.8 xmax=4 ymin=0.2 ymax=4.8 titolo="Vorzeichentabelle von $\dfrac{x - 1}{x + 2}$. Die ersten beiden Zeilen zeigen die Vorzeichen von Zähler und Nenner, die dritte das des Bruchs. Dieser ist null für $x = 1$ und undefiniert für $x = -2$"}

Die Grafik zeigt, dass der Anteil für $x < -2$ und $x > 1$ positiv ist. Der Bruchteil ist Null bei $x = 1$, also ist dieser Wert auch eine Lösung. Der Wert $x = -2$ löscht den Nenner, so dass er ausgeschlossen ist. Die Lösungen sind $x < -2 \;\vee\; x \geq 1$.

Das gleiche Diagramm gibt das Zeichen eines Produkts von Faktoren, so dass wir es auch für höhere Grad Ungleichungen in faktorierter Form verwenden können.
:::

:::attenzione
In einer zerbrochenen Ungleichung wird der Nenner nicht durch Multiplikation der beiden Seiten beseitigt, weil sein Zeichen von $x$ und damit die Richtung der Ungleichung abhängt. Multiplikation $\dfrac{1}{x} < 1$ für $x$ würde dies $x > 1$, während auch $x = -1$ ist eine Lösung, weil $\dfrac{1}{-1} = -1 < 1$. Alle Bedingungen zum ersten Mitglied zu bringen, erhält man $\dfrac{1 - x}{x} < 0$ und das Zeichen Studium gibt Lösungen $x < 0 \;\vee\; x > 1$.
:::

## Wurzelgleichungen und -ungleichungen

:::definizione{#equazioni-irrazionali titolo="Wurzelgleichung"}
Eine Gleichung ist **irrational**, wenn die Unbekannte unter dem Wurzelzeichen erscheint. In einer Gleichung der Form $\sqrt{A(x)} = B(x)$, Quadrat beide Seiten, um die Quadratwurzel zu entfernen. Die resultierende Gleichung $A(x) = B(x)^2$ kann zusätzliche Lösungen haben, weil gegenüberliegende Zahlen das gleiche Quadrat haben. Eine Quadratwurzel ist nicht negativ, so dass nur Lösungen, die $B(x) \geq 0$ zufriedenstellen, akzeptabel sind.
$$
\sqrt{A(x)} = B(x) \;\Leftrightarrow\; \begin{cases} B(x) \geq 0\\ A(x) = B(x)^2 \end{cases}
$$
Die Bedingung $A(x) \geq 0$ hält dann automatisch, weil $A(x)$ einem Quadrat entspricht. Anstatt das System zu lösen, können wir jeden Kandidaten überprüfen, indem wir es in die ursprüngliche Gleichung ersetzen.

Für $\sqrt{2x + 5} = x + 1$ erhalten wir $2x + 5 = x^2 + 2x + 1$, was $x^2 = 4$ und $x = \pm 2$ ergibt. Für $x = 2$ sind die beiden Seiten gleich $\sqrt{9} = 3$ und $2 + 1 = 3$, also $x = 2$ ist eine Lösung. Für $x = -2$ ergibt die linke Seite $\sqrt{1} = 1$ und die rechte Seite $-1$, also werfen wir $x = -2$ ab. Eine Gleichung wie $\sqrt{x + 4} = -3$ hat keine Lösungen, weil die rechte Seite negativ ist.
:::

:::teorema{#disequazioni-irrazionali titolo="Wurzelungleichungen"}
Die Quadrathebelung behält die Reihenfolge zwischen Zahlen größer oder gleich Null, d.h. von $0 \leq a < b$ folgt $a^2 < b^2$. Die Reihenfolge der negativen Zahlen kehrt um, wie die Ungleichungen $-3 < -2$ und $9 > 4$ zeigen. Aus diesem Grund erheben sich die beiden Seiten einer irrationalen Ungleichung zum Quadrat, nachdem sie das Zeichen gesetzt haben.
$$
\sqrt{A(x)} < B(x) \;\Leftrightarrow\; \begin{cases} A(x) \geq 0\\ B(x) > 0\\ A(x) < B(x)^2 \end{cases}
$$
$$
\begin{aligned}
\sqrt{A(x)} > B(x) \;\Leftrightarrow\;\; &\begin{cases} B(x) < 0\\ A(x) \geq 0 \end{cases}\\[6pt]
\vee\;\; &\begin{cases} B(x) \geq 0\\ A(x) > B(x)^2 \end{cases}
\end{aligned}
$$
In der ersten Äquivalenz existiert die Quadratwurzel für $A(x) \geq 0$ und kann nur dann weniger als $B(x)$ sein, wenn $B(x)$ positiv ist. In der zweiten, wenn $B(x)$ negativ ist, hält die Ungleichung überall, wo die Wurzel existiert, weil die Quadratwurzel nicht negativ ist.

Für $\sqrt{x + 3} < 3$ sind die Bedingungen $x + 3 \geq 0$ und $x + 3 < 9$, also sind die Lösungen $-3 \leq x < 6$. Für $\sqrt{x + 2} > x$ ergibt das erste System $-2 \leq x < 0$. Das zweite System benötigt $x \geq 0$ und $x + 2 > x^2$, oder $x^2 - x - 2 < 0$, das für $-1 < x < 2$ hält und $0 \leq x < 2$ gibt. Die Vereinigung der beiden Sätze ergibt $-2 \leq x < 2$.
:::

## Gleichungen und Ungleichungen mit einem Betrag

:::teorema{#equazioni-con-valore-assoluto titolo="Gleichungen mit einem Betrag"}
Der Betrag $|a|$, definiert im Kapitel Zahlen, ist der Abstand von $a$ zu Null auf der realen Linie. Es entspricht $a$, wenn $a \geq 0$ und $-a$, wenn $a < 0$. Zwei Zahlen haben den Betrag $k > 0$, nämlich $k$ und $-k$. Für einen Ausdruck $A(x)$ und eine Zahl $k$ gibt es daher drei Fälle.

- Wenn $k > 0$, die Gleichung $|A(x)| = k$ entspricht $A(x) = k \;\vee\; A(x) = -k$.
- Wenn $k = 0$, die Gleichung entspricht $A(x) = 0$.
- Wenn $k < 0$, die Gleichung hat keine Lösungen, weil ein Betrag kann nicht negativ sein.

Für $|2x - 1| = 5$ lösen $2x - 1 = 5$, die $x = 3$ und $2x - 1 = -5$ gibt, die $x = -2$.

Wenn die rechte Seite auch das Unbekannte enthält, dann betrachte die beiden Fälle in der Definition und akzeptiere eine Lösung nur, wenn sie die Bedingung für ihren Fall erfüllt. Für $|x - 2| = 2x - 1$ wird geschrieben
$$
\begin{cases} x \geq 2\\ x - 2 = 2x - 1 \end{cases} \,\vee\, \begin{cases} x < 2\\ 2 - x = 2x - 1 \end{cases}
$$
Im ersten System gibt die Gleichung $x = -1$ an, was $x \geq 2$ verletzt, also verwerfen wir sie. Im zweiten System ergibt die Gleichung $3x = 3$, oder $x = 1$, die $x < 2$ erfüllt. Die einzige Lösung ist $x = 1$.
:::

:::teorema{#disequazioni-con-valore-assoluto titolo="Ungleichungen mit einem Betrag"}
$A$ soll einen Ausdruck bezeichnen, der das Unbekannte enthält. Für eine Nummer $k > 0$ haben wir die Äquivalenzen
$$
\begin{aligned}
|A| < k \;&\Leftrightarrow\; -k < A < k\\[6pt]
|A| > k \;&\Leftrightarrow\; A < -k \;\vee\; A > k
\end{aligned}
$$
$|A|$ ist tatsächlich der Abstand von $A$ zu Null. Dieser Abstand ist weniger als $k$ für Zahlen zwischen $-k$ und $k$, und größer als $k$ für Zahlen außerhalb dieses Intervalls.

Die Ungleichung $|x - 1| < 3$ entspricht $-3 < x - 1 < 3$. $1$ zu allen drei Teilen gibt $-2 < x < 4$. Die Lösungen sind die Punkte auf der Geraden, die weniger als $3$ Einheiten von der Position $1$ liegen. Die Lösungen der Ungleichung $|x - 1| \geq 3$ sind $x \leq -2 \;\vee\; x \geq 4$.

Wenn $k$ negativ ist, ergibt sich die Antwort aus der Tatsache, dass Beträge nicht negativ sind. Die Ungleichung $|x + 4| > -1$ hält für alle $x$ und die Ungleichung $|x + 4| < -1$ hat keine Lösungen.
:::

::grafico{assi=0 uguale=1 poligoni="-2,-0.07 4,-0.07 4,0.07 -2,0.07" linee="-4.5,0 6.6,0;6.35,0.15 6.6,0 6.35,-0.15;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" punti="-2,0,vuoto;4,0,vuoto;1,0,pieno" etichette="-4.12,-0.5,−4;-3.12,-0.5,−3;-2.12,-0.5,−2;-1.12,-0.5,−1;-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;4.93,-0.5,5;5.93,-0.5,6;-1.4,0.45,Abstand 3;1.7,0.45,Abstand 3" xmin=-4.9 xmax=6.9 ymin=-0.9 ymax=0.9 titolo="Die Lösungen von $|x - 1| < 3$ sind die Punkte mit einem Abstand von weniger als $3$ zum Punkt $1$. Sie bilden das Intervall $(-2, 4)$ ohne die Randpunkte"}

## Schnelle Lösungsverfahren für Testfragen

:::esempio{titolo="Antworten einsetzen"}
Für numerische Optionen ersetzen Sie jede Zahl in die Gleichung. Für $\sqrt{x + 12} = x$ mit den Optionen $x = -3$ und $x = 4$ gibt die Einstellung $x = 4$ $\sqrt{16} = 4$ und $4$ auf beiden Seiten, also ist $4$ eine Lösung. Mit $x = -3$ ist die linke Seite $\sqrt{9} = 3$ und die rechte Seite $-3$, also $-3$ ist keine Lösung. In rationalen und radikalen Gleichungen überprüft Substitution sowohl die Gleichung als auch ihre Definitionsmengenbeschränkungen.
:::

:::esempio{titolo="Probewert in einer Ungleichung"}
Um zwei verschiedene Lösungsmengen zu unterscheiden, wählen Sie eine Zahl, die nur zu einer von ihnen gehört. Für $\dfrac{x - 5}{x + 1} < 0$ können wir $-1 < x < 5$ von $x < -1 \;\vee\; x > 5$ mit $x = 0$ unterscheiden. Bei $x = 0$ ist der Bruch gleich $\dfrac{-5}{1} = -5$, was negativ ist, also ist $x = 0$ eine Lösung und die richtige Option ist $-1 < x < 5$.
:::

:::esempio{titolo="Eingeschlossene und ausgeschlossene Randpunkte"}
Wenn sich zwei Optionen nur an einem Endpunkt unterscheiden, ersetzen Sie diesen Endpunkt. In $\dfrac{x - 5}{x + 1} \leq 0$ macht der Wert $x = 5$ den Zähler Null und ist daher eine Lösung. Der Wert $x = -1$ löscht den Nenner, so dass er ausgeschlossen ist. Die Lösungsmenge ist $(-1, 5]$.
:::

:::esempio{titolo="Summe und Produkt anstelle der Lösungsformel"}
Wenn der Koeffizient $x^2$ $1$ ist, lösen zwei Zahlen die Gleichung, wenn ihre Summe $-b$ ist und ihr Produkt $c$ ist. Für $x^2 + 3x - 28 = 0$ haben die Zahlen $4$ und $-7$ Summe $-3$ und Produkt $-28$, also sind sie die Lösungen. Das Paar $-4$ und $7$ hat das gleiche Produkt, aber eine Summe von $3$, so dass es den Test fehlschlägt.
:::
