---
titolo: "Gleichungen, Ungleichungen und Gleichungssysteme"
sommario: "Lineare und quadratische Gleichungen und Ungleichungen mit und ohne Variablen im Nenner, Gleichungs- und Ungleichungssysteme sowie Textaufgaben mit Gleichungen lösen. Schnelle Verfahren für die Aufgaben des TIEC."
---

## Lineare Gleichungen

:::definizione{#equazione titolo="Gleichung und Lösung"}
Eine **Gleichung** setzt zwei Ausdrücke gleich, in denen eine Unbekannte vorkommt, meist $x$. Eine **Lösung** ist eine Zahl, die beim Einsetzen für $x$ die Gleichung erfüllt. Eine Gleichung zu lösen bedeutet, alle ihre Lösungen zu finden. Die Zahl $3$ ist eine Lösung von $2x + 1 = 7$, denn $2 \cdot 3 + 1 = 7$. Die Zahl $2$ ist keine Lösung, denn $2 \cdot 2 + 1 = 5$. Durch Einsetzen kann man auch die Antwortmöglichkeiten eines Tests in wenigen Sekunden prüfen.
:::

:::teorema{#principi-di-equivalenza titolo="Äquivalenzprinzipien"}
Zwei Gleichungen sind **äquivalent**, wenn sie die gleichen Lösungen haben. Es gibt zwei Möglichkeiten, eine gleichwertige Gleichung zu erhalten:
- Fügen Sie den gleichen Ausdruck zu beiden Seiten hinzu oder subtrahieren Sie ihn von beiden Seiten.
- Multiplizieren oder teilen Sie beide Seiten durch die gleiche Zahl ungleich Null.

Die beiden Grundsätze gelten, weil eine echte Gleichheit wahr bleibt, wenn man die gleiche Operation auf beiden Seiten durchführt. Vom ersten Prinzip aus folgt der **Transport**: ein Begriff wechselt von einem Mitglied zum anderen durch Veränderung Zeichen. In $3x - 2 = x + 4$ wird nach links $x$ und nach rechts $-2$ gebracht, dann $2x = 6$, geteilt durch $2$, ergibt $x = 3$.

::grafico{f="3*x-2;x+4" punti="3,7,pieno" segmenti="3,0,3,7" xmin=-2 xmax=6 ymin=-4 ymax=12 legenda="y = 3x - 2;y = x + 4" titolo="Die beiden Seiten von $3x - 2 = x + 4$ haben am Schnittpunkt der Geraden denselben Wert. Für $x = 3$ betragen beide $7$"}

:::

:::teorema{#equazione-primo-grado titolo="Lineare Gleichung ax = b"}
Die Eigenschaften der Gleichheit lassen uns jede lineare Gleichung auf die Form $ax = b$ reduzieren.
- Wenn $a \neq 0$, die Gleichung hat eine **unique Lösung**, $x = \dfrac{b}{a}$.
- Wenn $a = 0$ und $b \neq 0$, die Gleichung hat **keine Lösung**, weil $0 \cdot x$ entspricht $0$ für jeden $x$.
- Wenn $a = 0$ und $b = 0$, die Gleichung ist eine **Identität**, so ist jede reelle Zahl eine Lösung.

Die Gleichung $2(x - 1) = 2x + 3$ wird $0 \cdot x = 5$, also hat sie keine Lösung. Die Gleichung $3(x + 2) = 3x + 6$ reduziert sich auf $0 \cdot x = 0$, so dass jede reelle Zahl eine Lösung ist.
:::

:::definizione{#equazioni-fratte titolo="Bruchgleichungen und Definitionsbedingungen"}
Eine Gleichung wird als **rationale Gleichung** bezeichnet, wenn das Unbekannte in einem Nenner erscheint. Da die Teilung durch Null nicht definiert ist, werden vor der Auflösung die **Definitionsbedingungen** (C.E) geschrieben, d. h. jeder Nenner muss sich von Null unterscheiden. Dann multiplizieren Sie beide Seiten mit dem gemeinsamen Nenner, lösen Sie die daraus resultierende Polynomgleichung und verwerfen Sie alle Lösungen, die die Einschränkungen verletzen. Für $\dfrac{2}{x} = \dfrac{3}{x + 1}$ sind die Beschränkungen
$$
\begin{cases}
x \neq 0 \\
x \neq -1
\end{cases}
$$
und, multipliziert mit $x(x + 1)$, ergibt man $2(x + 1) = 3x$, also $x = 2$, die die Bedingungen erfüllt und die Lösung ist.
:::

:::attenzione
Das Weglassen der Domain-Restriktionen kann zu Fremdlösungen führen. $\dfrac{x + 2}{x - 1} = \dfrac{3}{x - 1}$ gibt Clearing-Nenner $x + 2 = 3$ oder $x = 1$ an. Beide Nenner sind jedoch bei $x = 1$ gleich Null, also muss $x = 1$ verworfen werden und die Gleichung hat **keine Lösung**.
:::

## Quadratische Gleichungen

:::definizione{#discriminante titolo="Quadratische Gleichung und Diskriminante"}
Eine quadratische Gleichung in Standardform ist $ax^2 + bx + c = 0$, wo $a \neq 0$. Die Zahl
$$
\Delta = b^2 - 4ac
$$
wird **diskriminant** genannt und bestimmt, wie viele reelle Lösungen die Gleichung hat:
- Wenn $\Delta > 0$, gibt es zwei verschiedene reelle Lösungen.
- Wenn $\Delta = 0$, die beiden Wurzeln zusammenfallen, so gibt eine reelle Lösung eine doppelte Wurzel genannt.
- Wenn $\Delta < 0$, gibt es keine reellen Lösungen.

Die Wurzeln sind die horizontalen Koordinaten der Punkte, an denen die Parabel $y = ax^2 + bx + c$ die $x$-Achse trifft. Für $x^2 - 2x + 3 = 0$ erhalten wir $\Delta = 4 - 12 = -8 < 0$, so dass die Gleichung keine reellen Lösungen hat und die Parabel nicht der $x$-Achse entspricht.

::grafico{f="x^2-2*x-3;x^2-2*x+1;x^2-2*x+3" punti="-1,0,pieno;3,0,pieno;1,0,pieno" xmin=-3 xmax=5 ymin=-5 ymax=10 legenda="y = x^2 - 2x - 3;y = x^2 - 2x + 1;y = x^2 - 2x + 3" titolo="Für $x^2 - 2x - 3$ gilt $\Delta = 16$ und die Parabel schneidet die $x$-Achse bei $-1$ und $3$. Für $x^2 - 2x + 1$ gilt $\Delta = 0$ und die Parabel berührt die Achse bei $1$. Für $x^2 - 2x + 3$ gilt $\Delta = -8$ und die Parabel trifft die Achse nicht"}

:::

::::teorema{#formula-risolutiva titolo="Lösungsformel"}
Wenn $a \neq 0$ und $\Delta = b^2 - 4ac \geq 0$, die Lösungen von $ax^2 + bx + c = 0$ sind
$$
x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a} .
$$
Für $2x^2 - 3x - 2 = 0$ ist die Diskriminante $\Delta = 9 + 16 = 25$, also $x = \dfrac{3 \pm 5}{4}$, $x_1 = -\dfrac{1}{2}$ und $x_2 = 2$.

:::dimostrazione
Die Idee ist, die linke Seite als Quadrat zu schreiben. Durch Multiplikation mit $4a$ erhalten Sie $4a^2x^2 + 4abx + 4ac = 0$. Hinzugefügt $b^2$ zu den beiden Seiten und tragen $4ac$ nach rechts, ist es $(2ax + b)^2 = b^2 - 4ac$. Wenn $\Delta \geq 0$, dann $2ax + b = \pm\sqrt{\Delta}$, und aus $x$ erhalten Sie die Formel.
:::
::::

:::teorema{#formula-ridotta titolo="Vereinfachte Formel"}
Ist der Koeffizient $b$ gleich, so können die Lösungen auch mit Hilfe von
$$
x_{1,2} = \frac{-\frac{b}{2} \pm \sqrt{\frac{\Delta}{4}}}{a},
\qquad
\frac{\Delta}{4} = \left(\frac{b}{2}\right)^2 - ac .
$$
Diese Formel folgt, indem sowohl der Zähler als auch der Nenner der Lösungsformel für quadratische Gleichungen durch $2$ geteilt werden, wodurch die Zahlen kleiner bleiben. Für $x^2 - 6x + 7 = 0$ gilt $\dfrac{\Delta}{4} = 9 - 7 = 2$, also $x = 3 \pm \sqrt{2}$.
:::

:::teorema{#somma-e-prodotto titolo="Summe und Produkt der Lösungen"}
Wenn $ax^2 + bx + c = 0$ reelle Wurzeln $x_1$ und $x_2$ hat, was zusammenfallen kann, dann
$$
x_1 + x_2 = -\frac{b}{a},
\qquad
x_1 \cdot x_2 = \frac{c}{a} .
$$
Die beiden Berichte folgen, indem sie die beiden Formulierungen der Lösungsformel addieren und vervielfachen. Wenn $a = 1$ Lösungen im Kopf finden können: für $x^2 - 7x + 10 = 0$ werden zwei Zahlen mit Summe $7$ und Produkt $10$ gesucht, d.h. $2$ und $5$. Sie erlauben auch, auf Quizs zu antworten, die die Summe oder das Produkt der Lösungen verlangen, ohne sie zu berechnen: $3x^2 - 12x + 5 = 0$ beträgt $\Delta = 144 - 60 > 0$, so dass die Summe der Lösungen $4$ und das Produkt $\dfrac{5}{3}$ ist.
:::

:::attenzione
Bevor Sie diese Beziehungen verwenden, um reelle Wurzeln zu finden, überprüfen Sie, ob die Gleichung reelle Lösungen hat. Die Gleichung $x^2 + 2x + 5 = 0$ hat $\Delta = 4 - 20 < 0$, also keine reellen Wurzeln, obwohl die Zahl $-\dfrac{b}{a} = -2$ berechnet werden kann.
:::

:::teorema{#equazioni-pure-e-spurie titolo="Quadratische Gleichungen ohne lineares oder ohne konstantes Glied"}
Wenn einer der Koeffizienten Null ist, ist die Lösungsformel für quadratische Gleichungen unnötig.
- Gleichung **Spurie** ($c = 0$): $ax^2 + bx = 0$ zerfällt in $x(ax + b) = 0$. Ein Produkt ist null, wenn und nur wenn es mindestens ein Faktor Null ist (**Produkt-Stornogesetz**), dann $x = 0$ oder $x = -\dfrac{b}{a}$. Für $3x^2 - 6x = 0$ sind $0$ und $2$ Lösungen.
- Gleichung **rein** ($b = 0$): $ax^2 + c = 0$ wird $x^2 = -\dfrac{c}{a}$. Wenn $-\dfrac{c}{a} > 0$, die Lösungen sind $x = \pm\sqrt{-\dfrac{c}{a}}$; wenn $-\dfrac{c}{a} < 0$, gibt es keine reellen Lösungen. Für $2x^2 - 18 = 0$ ist es $x^2 = 9$, also $x = \pm 3$; Gleichung $x^2 + 4 = 0$ hat keine wirklichen Lösungen.
:::

:::attenzione
Wenn es keinen konstanten Begriff gibt, vermeiden Sie, dass beide Seiten durch $x$ geteilt werden, da die Teilung nur für $x \neq 0$ gültig ist und die Lösung $x = 0$ verlieren würde. $3x^2 = 6x$ durch $x$ zu teilen, gibt nur $x = 2$.
:::

## Quadratische Bruchgleichungen

:::teorema{#fratte-secondo-grado titolo="Auf quadratische Gleichungen zurückführbare Bruchgleichungen"}
Die Methode ist die der frittierten Gleichungen ersten Grades: Definitionsbedingungen, gemeinsamer Nenner, vollständige Gleichung, Vergleich der Lösungen mit den Bedingungen. Die ganze Gleichung ist oft zweitrangig und eine ihrer Lösungen löscht einen Nenner. Um den gemeinsamen Nenner zu finden, werden die Nenner zerlegt, z.B. $x^2 - 4 = (x - 2)(x + 2)$; die Aussätze werden im Kapitel über die wörtliche Berechnung und die algebraischen Brüche behandelt.
:::

:::esempio{titolo="Eine zulässige und eine auszuschließende Lösung"}
Wir lösen
$$
\frac{x}{x - 1} - \frac{2}{x + 1} = \frac{4}{x^2 - 1} .
$$
Da $x^2 - 1 = (x - 1)(x + 1)$ sind die Domain-Reflationen
$$
\begin{cases}
x \neq 1 \\
x \neq -1
\end{cases}
$$
Multiplikation beider Seiten durch $(x - 1)(x + 1)$ gibt
$$
x(x + 1) - 2(x - 1) = 4 ,
$$
oder $x^2 - x - 2 = 0$, mit Lösungen $x = 2$ und $x = -1$. Die Lösung $x = -1$ verletzt die Definitionsmengenbeschränkungen, so dass die ursprüngliche Gleichung die **unique Lösung** $x = 2$ hat.
:::

## Lineare Ungleichungen

:::definizione{#disequazione titolo="Ungleichung und Lösungsmenge"}
Eine **Ungleichung** ist eine Ungleichung ($<$, $\leq$, $>$, $\geq$) zwischen zwei Ausdrücken, die eine Unbekannte enthalten. Lösungen sind in der Regel endlos und bilden eine Bandbreite oder eine Kombination von Intervallen. Die Lösungen von $x - 2 > 0$ sind die Zahlen größer als $2$, die $x > 2$ oder $(2, +\infty)$ geschrieben werden. Im Schreiben mit den Intervallen das Symbol $($ oder $)$ zeigt ein Extrem ausgeschlossen und das Symbol $[$ oder $]$ ein Extrem enthalten, also $x \leq 5$ Es wird geschrieben $(-\infty, 5]$.
:::

:::teorema{#principi-disequazioni titolo="Äquivalenzumformungen von Ungleichungen"}
- Die beiden Seiten denselben Ausdruck hinzuzufügen oder von beiden Seiten zu subtrahieren, bewahrt die Lösungen.
- Die Multiplikation oder Teilung beider Seiten durch eine positive Zahl bewahrt die Richtung der Ungleichung.
- Die Richtung der Ungleichung wird durch eine negative Zahl **verdreht** vervielfacht oder geteilt.

Die letzte Regel gilt, weil die Zeichenänderung die Reihenfolge der Nummern, z. B. $2 < 5$ und $-2 > -5$, ändert. Bei $6 - 3x \geq 0$ ist es $-3x \geq -6$; die Versen wird durch $-3$ geteilt, also $x \leq 2$.

::grafico{f="6-3*x" area="6-3*x;0;-1;2" punti="2,0,pieno" xmin=-2 xmax=5 ymin=-6 ymax=10 legenda="y = 6 - 3x" titolo="Die Gerade $y = 6 - 3x$ liegt auf oder über der $x$-Achse für $x \leq 2$. Das sind die Lösungen von $6 - 3x \geq 0$"}

:::

:::attenzione
Wenn man eine negative Zahl teilt, ohne die Vers umzukehren, dann ergibt das einen falschen Satz. Aus $-2x < 8$ ergibt sich $x > -4$, während $x < -4$ falsch ist, weil $x = -5$ $-2 \cdot (-5) = 10$ hat, was nicht weniger als $8$ ist. Eine Nummer des gefundenen Satzes zu ersetzen ist eine schnelle Kontrolle.
:::

## Quadratische Ungleichungen

:::teorema{#segno-trinomio titolo="Vorzeichen eines quadratischen Trinoms"}
Das Zeichen $ax^2 + bx + c$ mit $a > 0$ kann aus dem Graphen der nach oben öffnenden Parabel $y = ax^2 + bx + c$ gelesen werden.
- Wenn $\Delta > 0$ und $x_1 < x_2$ die Wurzeln der entsprechenden Gleichung sind, ist der Quadratisch positiv für $x < x_1 \;\vee\; x > x_2$ (**außerhalb** die Wurzeln) und negativ für $x_1 < x < x_2$ (**zwischen** die Wurzeln).
- Wenn $\Delta = 0$ und $x_1$ die doppelte Wurzel sind, ist der Quadratus für jeden $x \neq x_1$ positiv und gleich Null bei $x_1$.
- Wenn $\Delta < 0$, das Trinom positiv für jedes echte $x$ ist.

Wenn $a < 0$, multiplizieren Sie beide Seiten mit $-1$ und die Ungleichung umkehren, um auf den Fall $a > 0$ zurückzukommen. Um eine quadratische Ungleichung zu lösen, finden Sie die Wurzeln der entsprechenden Gleichung und wählen Sie Werte zwischen oder außerhalb, wenn angemessen.
:::

:::esempio{titolo="Die drei Fälle"}
- $x^2 - x - 6 > 0$: Die zugehörige Gleichung hat Lösungen $-2$ und $3$, und man sucht nach Werten, bei denen das Trinom positiv ist, also $x < -2 \;\vee\; x > 3$. Die Ungleichung $x^2 - x - 6 \leq 0$ dagegen hat $-2 \leq x \leq 3$-Lösungen.
- $-x^2 + 4x - 4 < 0$: Multiplikation mit $-1$ ergibt $x^2 - 4x + 4 > 0$, d.h. $(x - 2)^2 > 0$, real für jeden $x \neq 2$.
- $x^2 + x + 1 > 0$: Es hat $\Delta = 1 - 4 < 0$, also ist es wahr für jeden $x$ Real, während $x^2 + x + 1 \leq 0$ keine Lösungen hat.

::grafico{f="x^2-x-6" area="x^2-x-6;0;-4;-2|x^2-x-6;0;3;5" punti="-2,0,vuoto;3,0,vuoto" xmin=-4 xmax=5 ymin=-8 ymax=14 legenda="y = x^2 - x - 6" titolo="Die Parabel $y = x^2 - x - 6$ liegt über der $x$-Achse für $x < -2$ und für $x > 3$. Das sind die Lösungen von $x^2 - x - 6 > 0$"}

:::

:::attenzione
Die Ungleichung $x^2 > 9$ hat $x < -3 \;\vee\; x > 3$-Lösungen. Nur $x > 3$ zu schreiben, verliert die negativen Werte, denn $x = -4$ hat $16 > 9$, also ist auch $-4$ eine Lösung.
:::

## Produkt- und Bruchungleichungen

:::teorema{#disequazioni-prodotto titolo="Produktungleichungen und Vorzeichentabelle"}
Eine Ungleichung wie $A(x) \cdot B(x) > 0$, bei der ein Faktorprodukt mit Null verglichen wird, löst sich mit der **Zeichentabelle**: man untersucht das Zeichen eines jeden Faktors, gibt die Zeichen in einer Tabelle an, die durch die Nullen der Faktoren geteilt wird, und in jeder Spalte gilt die Regel der Produktzeichen. Die Methode funktioniert, weil das Zeichen eines Produkts nur von den Zeichen der Faktoren abhängt. Für $x(x - 2)(x + 1) \geq 0$ sind es $-1$, $0$ und $2$:
$$
\begin{array}{c|cccc}
x & (-\infty, -1) & (-1, 0) & (0, 2) & (2, +\infty) \\ \hline
x & - & - & + & + \\
x - 2 & - & - & - & + \\
x + 1 & - & + & + & + \\ \hline
x(x - 2)(x + 1) & - & + & - & +
\end{array}
$$
Da die Ungleichung nicht eng genug ist, werden die Nullen einbezogen, und die Lösungen sind $[-1, 0] \cup [2, +\infty)$.
:::

:::teorema{#disequazioni-fratte titolo="Bruchungleichungen"}
Eine Ungleichung $\dfrac{N(x)}{D(x)} > 0$ löst sich mit derselben Tabelle, weil ein Quotient das gleiche Zeichen hat wie das Produkt $N(x) \cdot D(x)$. Nenner Nullen sind immer ausgeschlossen; Zähler Nullen sind nur dann enthalten, wenn die Ungleichung $\geq$ oder $\leq$ enthält. Bei $\dfrac{x - 3}{x + 1} \geq 0$ ist der Zähler für $x > 3$ und der Nenner für $x > -1$ positiv oder null für $x < -1 \;\vee\; x \geq 3$, mit $-1$ ausgenommen und $3$.

::grafico{f="(x-3)/(x+1)" asintoti="x=-1;y=1" punti="3,0,pieno" xmin=-6 xmax=8 ymin=-6 ymax=7 legenda="y = \dfrac{x - 3}{x + 1}" titolo="Der Quotient $\dfrac{x - 3}{x + 1}$ ist positiv oder null für $x < -1$ und für $x \geq 3$. Bei $x = -1$ ist er undefiniert"}

:::

:::attenzione
Bevor Sie das Zeichen studieren, nehmen Sie alles auf die linke Seite mit dem zweiten Mitglied gleich Null. Der Nenner bleibt an seinem Platz, weil sein Zeichen sich ändert, wenn es sich um $x$ ändert und man nicht weiß, ob die Ungleichungsrichtung umgekehrt wird. Von $\dfrac{1}{x} > 1$, multipliziert mit $x$, würde man $x < 1$, enthält $x = -1$, so dass $\dfrac{1}{-1} = -1$ nicht größer als $1$. Das korrekte Verfahren führt zu $\dfrac{1 - x}{x} > 0$, mit Lösungen $0 < x < 1$.
:::

## Gleichungs- und Ungleichungssysteme

:::definizione{#sistema-lineare titolo="System aus zwei linearen Gleichungen"}
Ein **System** ist eine Reihe von Gleichungen, die zusammen erfüllt werden müssen; es wird mit der Klammer geschrieben. Eine Lösung eines Systems in $x$ und $y$ ist ein Paar $(x;y)$, das alle Gleichungen erfüllt. Jede Gleichung der ersten Stufe in $x$ und $y$ ist eine Gerade, also sind die Lösungen die gemeinsamen Punkte zu den beiden Geraden:
- Unfälle: eine Lösung, das System ist *bestimmt*;
- getrennte Parallellinien: keine Lösung, das System ist *unmöglich*;
- Konv. gerade: Unendliche Lösungen, das System ist *unbestimmt*.

Das System
$$
\begin{cases}
x + y = 7 \\
2x - y = 2
\end{cases}
$$
hat die einzigartige Lösung $(3;4)$, den Punkt, wo sich die beiden Linien schneiden.

::grafico{f="7-x;2*x-2" punti="3,4,pieno" segmenti="3,0,3,4;0,4,3,4" xmin=-1 xmax=8 ymin=-3 ymax=9 legenda="x + y = 7;2x - y = 2" titolo="Die Geraden $x + y = 7$ und $2x - y = 2$ schneiden sich im Punkt $(3;4)$, der Lösung des Systems"}

:::

:::teorema{#metodo-sostituzione titolo="Substitutionsverfahren"}
Man erhält eine Unbekannte aus einer Gleichung und ersetzt den Ausdruck, der in der anderen gefunden wird, die zu einer Gleichung in einer einzigen Unbekannten wird. Im vorhergehenden System ergibt sich aus der ersten Gleichung $y = 7 - x$: Die zweite ergibt $2x - (7 - x) = 2$, das heißt $3x = 9$, dann $x = 3$ und $y = 7 - 3 = 4$. Die Methode ist bequem, wenn eine Unbekannte Koeffizient $1$ oder $-1$ hat.
:::

:::teorema{#metodo-riduzione titolo="Additionsverfahren"}
Fügen Sie die entsprechenden Seiten der Gleichungen hinzu oder subtrahieren, wobei Sie bei Bedarf zunächst mit geeigneten Zahlen multiplizieren, so dass eine Variable absagt. Dies funktioniert, weil das Hinzufügen von wahren Gleichungen eine andere wahre Gleichung gibt. Im System
$$
\begin{cases}
3x + 2y = 12 \\
5x - 2y = 4
\end{cases}
$$
Hinzugefügtes Mitglied ergibt $8x = 16$, dann $x = 2$; ersetzt die erste Gleichung hat $6 + 2y = 12$, dann $y = 3$.
:::

:::teorema{#regola-di-cramer titolo="Cramersche Regel"}
Für das System
$$
\begin{cases}
ax + by = c \\
a'x + b'y = c'
\end{cases}
$$
Berechnung $D = ab' - a'b$, die Determinante des Systems genannt. Wenn $D \neq 0$, das System hat eine einzigartige Lösung durch
$$
x = \frac{cb' - c'b}{D},
\qquad
y = \frac{ac' - a'c}{D} .
$$
Wenn $D = 0$ beide Geraden parallel oder aufeinander abgestimmt sind, dann ist das System unmöglich oder unbestimmt. Die Formeln werden durch Anwendung der Verringerungsmethode auf die Koeffizienten, die mit den Buchstaben geschrieben wurden, ermittelt. Sie sind nützlich in Quizen mit einem Parameter: Im System mit Gleichungen $kx + 2y = 1$ und $3x + y = 5$ ist es $D = k - 6$, so dass das System für $k \neq 6$ bestimmt wird; für $k = 6$ wird die erste Gleichung $6x + 2y = 1$, während das Doppelte der zweiten Gleichung $6x + 2y = 10$ ist, so dass das System unmöglich ist.
:::

:::teorema{#sistemi-secondo-grado titolo="Quadratische Gleichungssysteme"}
Ein System, das aus einer Gleichung zweiter und einer lineare Gleichung besteht, löst sich durch Ersatz: Man erhält eine Unbekannte aus der lineare Gleichung und erhält eine Gleichung zweiter Grades in einer unbekannten Gleichung. Sein Diskrimier sagt, wie viele Lösungen das System hat, wie viele Punkte die Gerade und die Kurve gemeinsam haben. Im System
$$
\begin{cases}
y = x^2 \\
y = x + 2
\end{cases}
$$
$x^2 = x + 2$, d.h. $x^2 - x - 2 = 0$, mit Lösungen $x = -1$ und $x = 2$, sind $(-1;1)$ und $(2;4)$ Lösungen des Systems.

::grafico{f="x^2;x+2" punti="-1,1,pieno;2,4,pieno" xmin=-3 xmax=4 ymin=-1 ymax=8 legenda="y = x^2;y = x + 2" titolo="Die Parabel $y = x^2$ und die Gerade $y = x + 2$ haben die Punkte $(-1;1)$ und $(2;4)$ gemeinsam"}

:::

:::esempio{titolo="Vorgegebene Summe und vorgegebenes Produkt"}
Das System
$$
\begin{cases}
x + y = 5 \\
xy = 6
\end{cases}
$$
fragt nach zwei Zahlen mit Summe $5$ und Produkt $6$. Durch das Verhältnis zwischen Wurzeln und Koeffizienten sind diese Zahlen die Wurzeln von $t^2 - 5t + 6 = 0$, nämlich $2$ und $3$, so dass das System Lösungen $(2;3)$ und $(3;2)$ hat.
:::

:::teorema{#sistemi-disequazioni titolo="Ungleichungssysteme"}
Die Lösungen eines Ungleichgewichtssystems sind die Zahlen, die *alle* Abweichungen, d.h. die Schnitte der Lösungengruppen, erfüllen. Im System
$$
\begin{cases}
2x - 4 > 0 \\
x^2 - 9 \leq 0
\end{cases}
$$
hat die erste Ungleichung Lösungen $x > 2$ und hat das zweite Lösungen $-3 \leq x \leq 3$. Die beiden Sätze gleichen den gleichen Zahlen $2 < x \leq 3$, so dass die Lösungen des Systems bilden das Intervall $(2, 3]$.

::grafico{assi=0 linee="-5,2 7,2;-5,0 7,0;-5,-2 7,-2;2,2.6 2,-2.6;-3,0.6 -3,-0.6;3,0.6 3,-2.6" poligoni="2,1.8 7,1.8 7,2.2 2,2.2;-3,-0.2 3,-0.2 3,0.2 -3,0.2;2,-2.2 3,-2.2 3,-1.8 2,-1.8" etichette="-3,-1,-3;2,-3.2,2;3,-3.2,3;6.2,2.7,x > 2;-1.5,0.7,−3 ≤ x ≤ 3;5,-1.5,2 < x ≤ 3" uguale=1 xmin=-6 xmax=8 ymin=-4 ymax=3.5 titolo="Die Lösungen von $2x - 4 > 0$ (oben) und $x^2 - 9 \leq 0$ (Mitte) haben das Intervall $(2, 3]$ (unten) gemeinsam"}

:::

## Sachaufgaben, die zu Gleichungen führen

:::teorema{#problemi-equazioni titolo="Vom Text zur Gleichung"}
Ein Problem wird in vier Schritten gelöst: Man wählt die Unbekannte und sagt die Bedeutung der Unkenntnis mit der Maßeinheit; man übersetzt die Textberichte in Formeln; man löst die Gleichung, die Ungleichung oder das System; man überprüft, ob die Lösung für das Problem sinnvoll ist (ein Preis ist positiv, eine ganze Anzahl von Stücken). Wenn der Text sagt, dass ein ermäßigter Preis von $20\%$ $64$ Euro ist, entspricht der ursprüngliche Preis $x$ $0{,}8\,x = 64$, also $x = 80$ Euro.
:::

:::esempio{titolo="Erlöse und Kosten"}
Ein Unternehmen hat feste Kosten von $1200$ Euro, gibt $8$ Euro aus, um jedes Element zu produzieren, und verkauft jedes Element für $14$ Euro. Für $q$ Posten beträgt der Umsatz $14q$ und die Kosten $1200 + 8q$. Der **Break-even-Punkt**, bei dem die Einnahmen Kosten gleicht, ist die Lösung von
$$
14q = 1200 + 8q ,
$$
Das heißt, $6q = 1200$, also $q = 200$. Der Gewinn $14q - (1200 + 8q)$ ist positiv, wenn $6q > 1200$, das heißt, wenn $q > 200$. Das Setup ist das gleiche, wobei eine Ungleichung die Gleichung ersetzt.
:::

:::esempio{titolo="Zwei Unbekannte"}
Ein Kino verkauft $120$ Tickets, ganz auf $9$ Euro und reduziert auf $6$ Euro, und kassiert $930$ Euro. Indem mit $x$ und mit $y$ die Kürzungen,
$$
\begin{cases}
x + y = 120 \\
9x + 6y = 930
\end{cases}
$$
$y = 120 - x$ in die zweite Gleichung zu ersetzen, ergibt $9x + 720 - 6x = 930$, oder $3x = 210$, also $x = 70$ und $y = 50$.
:::

:::esempio{titolo="Eine quadratische Sachaufgabe"}
Ein Rechteck hat Umfang $26$ cm und Fläche $40$ cm². Wenn eine Seite die Länge $x$ hat, hat die andere die Länge $13 - x$, weil die Summe von zwei benachbarten Seiten die Hälfte des Umfangs ist. Der Bereich gibt die Gleichung $x(13 - x) = 40$ oder $x^2 - 13x + 40 = 0$, mit Wurzeln $5$ und $8$. Die Seiten sind daher $5$ cm und $8$ cm groß.
:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#metodi-rapidi titolo="Einsetzen und eliminieren"}
Mit vier Entscheidungen und etwa einer Minute pro Frage, ist es oft am schnellsten, mit den Antworten zu beginnen.
- **Substitution**: Die für eine Gleichung vorgeschlagenen Lösungen werden in der Ausgangsgleichung getestet. Für eine Ungleichung wird eine bequeme Zahl ausgewählt, die zu irgendeiner Option gehört und nicht zu anderen, wie $0$, $1$ oder $-1$, und überprüft, ob sie erfüllt wird; jeder Test entfernt eine oder mehrere Optionen.
- Eine strikte Ungleichung schließt **Endpunkte** aus, wo Gleichheit herrscht, und Nullen eines Nenners sind immer ausgeschlossen. Eine Wahl mit dem falschen Endpunkt kann ohne weitere Berechnung ausgeschlossen werden.
- **Domain-Restriktionen** kommen zuerst in einer rationalen Gleichung, weil jede Wahl, die einen Nenner Null macht, falsch ist.
:::

:::osservazione{#controlli-rapidi titolo="Schnelle Sichtkontrollen"}
- Wenn $a > 0$ und $\Delta < 0$, Trinom $ax^2 + bx + c$ immer positiv ist, dann gilt $ax^2 + bx + c > 0$ für jeden $x$ und $ax^2 + bx + c < 0$ hat keine Lösung.
- Die Summe $-\dfrac{b}{a}$ und das Produkt $\dfrac{c}{a}$ der Lösungen kontrollieren in wenigen Sekunden ein vorgeschlagenes Lösungspaar: $x^2 + 4x - 21 = 0$ für das Paar $3$ und $-7$ hat die Summe $-4$ und $-21$, so dass es das richtige ist.
- In den Problemen steht das Ergebnis mit dem Text: ein Listenpreis ist höher als der ermäßigte Preis, eine Anzahl von Tickets ist vollständig und nicht mehr als die Gesamtzahl.
:::
