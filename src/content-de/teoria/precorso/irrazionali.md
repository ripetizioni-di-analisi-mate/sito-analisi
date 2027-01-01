---
titolo: "Wurzelgleichungen und -ungleichungen"
sommario: "Unter welchen Bedingungen sind Wurzeln definiert? Wir zeigen, wie sich Gleichungen und Ungleichungen mit geraden und ungeraden Wurzelexponenten mithilfe von Gleichungs- und Ungleichungssystemen lösen lassen."
---

## Bedingungen für die Definitionsmenge

:::definizione{#condizioni-di-esistenza titolo="Definitionsbedingungen für Wurzeln mit geradem Wurzelexponenten"}
Das Schreiben $\sqrt{A}$ bedeutet wie jede Wurzel mit geradem Wurzelexponenten * nur, wenn*$A \geq 0$, und sein Wert ist per Definition die Zahl**nicht negativ** mit einem Quadrat von $A$; also $\sqrt{A} \geq 0$ an jedem Punkt, an dem die Wurzel definiert ist. Zum Beispiel ist $\sqrt{x - 2}$ für $x \geq 2$, und $\sqrt{9} = 3$, nicht $\pm 3$ definiert. In den Auflösungssystemen dieses Kapitels wird die Bedingung $A \geq 0$ ausdrücklich oder aufgrund anderer Bedingungen aufgeführt und muss auf jeden Fall überprüft werden.

::grafico{f="sqrt(x-2)" xmin=-1 xmax=9 ymin=-1 ymax=3.5 punti="2,0,pieno" titolo="Die Funktion $y = \sqrt{x - 2}$ ist für $x \geq 2$ definiert und nimmt nur nichtnegative Werte an"}
:::


:::esempio{titolo="Definitionsmenge eines Terms mit zwei Wurzeln"}
Der Ausdruck $\sqrt{x + 1} + \dfrac{1}{\sqrt{4 - x}}$ wird definiert, wo beide Radikanden nicht negativ sind und der Nenner von Null abweicht. Der Nenner $\sqrt{4 - x}$ wird für $x = 4$ abgeschrieben, so dass seine Wurzeln müssen absolut positiv sein:
$$
\begin{cases}
x + 1 \geq 0 \\
4 - x > 0
\end{cases}
\qquad
\begin{cases}
x \geq -1 \\
x < 4
\end{cases}
$$
Der Ausdruck ist daher für $-1 \leq x < 4$ definiert.
:::

:::attenzione
Gleichheit $\sqrt{x^2} = x$ gilt *nur* für $x \geq 0$. Für $x = -3$ hat es $\sqrt{(-3)^2} = \sqrt{9} = 3$, das ist anders als $-3$. Da $\sqrt{x^2}$ die nicht-negative Zahl ist, deren Quadrat $x^2$ ist, ist für jede $x$ Real $\sqrt{x^2} = |x|$ wert.

::grafico{f="sqrt(x^2);x" xmin=-4 xmax=4 ymin=-4 ymax=4 punti="-3,3,pieno;-3,-3,vuoto" legenda="y = \sqrt{x^2};y = x" titolo="Der Graph von $y = \sqrt{x^2}$ stimmt mit dem von $y = |x|$ überein. Die Gerade $y = x$ stimmt nur für $x \geq 0$ mit ihm überein"}
:::

## Die Gleichung √A = B

:::teorema{#equazione-radice-uguale titolo="Gleichung der Form √A = B"}
$$
\sqrt{A} = B \iff
\begin{cases}
B \geq 0 \\
A = B^2
\end{cases}
$$
Die linke Seite ist nicht negativ. Die Gleichung setzt also $B \geq 0$ voraus. Sind beide Seiten nicht negativ, ist das Quadrieren eine **Äquivalenzumformung**. Die Definitionsbedingung $A \geq 0$ muss *nicht* gesondert hinzugefügt werden, denn aus $A = B^2$ folgt bereits $A \geq 0$.
:::

:::esempio
$\sqrt{x + 3} = x + 1$:
$$
\begin{cases}
x + 1 \geq 0 \\
x + 3 = (x + 1)^2
\end{cases}
$$
Die zweite Gleichung ist $x^2 + x - 2 = 0$, mit $x = 1$ und $x = -2$ Wurzeln. Da $-2 + 1 = -1 < 0$, der Wert $x = -2$ die erste Bedingung nicht erfüllt und **wird verworfen**; die Lösung ist $x = 1$, und in der Tat $\sqrt{4} = 2 = 1 + 1$.
:::

:::attenzione
Beide Seiten ohne Bedingung $B \geq 0$ zu quadrieren führt **fremde Lösungen ein**. Von $\sqrt{x} = x - 2$, wenn man zum Quadrat erhebt, ergibt man $x = x^2 - 4x + 4$, das heißt $x^2 - 5x + 4 = 0$, mit $x = 1$ und $x = 4$ Wurzeln. Für $x = 1$ ist die linke Seite $\sqrt{1} = 1$ und die rechte Seite $1 - 2 = -1$, also $x = 1$ löst die Ausgangsgleichung nicht; die einzige Lösung ist $x = 4$. Zwei gegensätzliche Zahlen haben das gleiche Quadrat, wie $1$ und $-1$, also garantiert die Gleichheit der Quadrate *nicht* die Gleichheit der Seiten.

::grafico{f="sqrt(x);x-2;-sqrt(x)" xmin=-1 xmax=7 ymin=-3 ymax=4 punti="4,2,pieno;1,-1,vuoto" etichette="5.9,2.9,y = √x;4.6,-2.7,y = −√x" titolo="Die Gerade $y = x - 2$ schneidet den Graphen von $y = \sqrt{x}$ nur bei $x = 4$. Bei $x = 1$ schneidet sie den roten Graphen von $y = -\sqrt{x}$"}
:::


:::osservazione
Wenn die rechte Seite eine negative Konstante ist, enthält das Auflösungssystem eine falsche Bedingung, so dass die Gleichung keine Lösungen hat. Zum Beispiel hat $\sqrt{x + 7} = -1$ keine Lösung, weil die Bedingung $-1 \geq 0$ falsch ist. Wenn die rechte Seite $0$ ist, ist die Bedingung $B \geq 0$ erfüllt und die Gleichung $A = 0$ entspricht. Das ist also $\sqrt{x^2 - 4} = 0$, also $x^2 - 4 = 0$, also $x = -2 \ \vee \ x = 2$.
:::

## Die Gleichung mit zwei Wurzeln

:::teorema{#equazione-due-radici titolo="Gleichung der Form √A = √B"}
$$
\sqrt{A} = \sqrt{B} \iff
\begin{cases}
A \geq 0 \\
A = B
\end{cases}
$$
Mit beiden nicht negativen Seiten behält das Quadrieren die Gleichheit und gibt $A = B$; dann nur zu verlangen $A \geq 0$, weil von $A = B$ folgt, dass auch die Bedingung $B \geq 0$ **erfüllt ist**. Statt $A \geq 0$ kann man $B \geq 0$ aufzwingen, indem man die Wurzel wählt **einfacher**.
:::

:::esempio
$\sqrt{3x - 2} = \sqrt{x + 4}$:
$$
\begin{cases}
x + 4 \geq 0 \\
3x - 2 = x + 4
\end{cases}
$$
Die Gleichung gibt $x = 3$, die **den Zustand erfüllt**, da $3 + 4 = 7 \geq 0$; die Lösung ist $x = 3$, und beide Radikanden sind $7$ wert.
:::


:::attenzione
Die Gleichheit der Wurzelstöcke ohne Bedingung $A \geq 0$ kann einen Wert geben, in dem die Wurzeln nicht existieren. Von $\sqrt{x - 5} = \sqrt{2x - 7}$ erhalten Sie $x - 5 = 2x - 7$, das heißt $x = 2$. Für $x = 2$ sind beide Radikanden $-3$, also keine der beiden Wurzeln definiert und die Gleichung **hat keine Lösungen**; im Auflösungssystem schließt die Bedingung $x - 5 \geq 0$ $x = 2$ aus.
:::

## Die Ungleichung √A < B

::::teorema{#quadrato-conserva-ordine titolo="Quadrieren erhält die Ordnung nichtnegativer Zahlen"}
$a \geq 0$ und $b \geq 0$. Dann gilt
$$
a < b \iff a^2 < b^2 .
$$
Diese Eigenschaft rechtfertigt die Quadrat-Hebung in den Auflösungssystemen irrationaler Ungleichungen, wo beide Seiten nicht negativ sind. Zum Beispiel $\sqrt{10}$ und $3$ sind nicht negativ und ihre Quadrate sind $10$ und $9$; da $10 > 9$, Sie haben $\sqrt{10} > 3$.

:::dimostrazione
Die Idee ist, den Unterschied der Quadrate als Produkt zu schreiben:
$$
b^2 - a^2 = (b - a)(b + a) .
$$
Wenn $a = b = 0$, beide Ungleichungen $a < b$ und $a^2 < b^2$ falsch sind, dann ist die Gleichwertigkeit gültig. Ansonsten $a + b > 0$, weil $a$ und $b$ nicht negativ sind und beides null ist. Dann hat $b^2 - a^2$ das gleiche Vorzeichen wie $b - a$, also $b - a > 0$ wenn es nur $b^2 - a^2 > 0$ ist.
:::
::::

:::teorema{#disequazione-radice-minore titolo="Ungleichung der Form √A < B"}
$$
\sqrt{A} < B \iff
\begin{cases}
A \geq 0 \\
B > 0 \\
A < B^2
\end{cases}
$$
Bedingung $A \geq 0$ ist die Bedingung der Wurzel Existenz. Da $\sqrt{A} \geq 0$, Ungleichung **imposant**$B > 0$; mit beiden nicht-negativen Seiten, die Aufhebung zum Quadrat**behält Vers** und gibt $A < B^2$. Für $\sqrt{A} \leq B$ ist das System mit $B \geq 0$ und $A \leq B^2$ identisch.
:::

:::esempio
$\sqrt{x + 2} < 3$:
$$
\begin{cases}
x + 2 \geq 0 \\
3 > 0 \\
x + 2 < 9
\end{cases}
\qquad
\begin{cases}
x \geq -2 \\
x < 7
\end{cases}
$$
Die Bedingung $3 > 0$ ist wahr *für jeden * $x$, so dass die Lösung $-2 \leq x < 7$ ist.

::grafico{f="sqrt(x+2);3" xmin=-2.5 xmax=7.5 ymin=-1 ymax=4 area="3;sqrt(x+2);-2;7" punti="-2,0,pieno;7,3,vuoto" segmenti="7,0,7,3" titolo="Der Graph von $y = \sqrt{x + 2}$ liegt unterhalb der Geraden $y = 3$, wenn $-2 \leq x < 7$ gilt"}
:::


:::attenzione
Im System von $\sqrt{A} < B$ ist die Definitionsbedingung $A \geq 0$ notwendig, weil es nicht von den beiden anderen Bedingungen folgt. Für $\sqrt{x + 1} < 2$ gibt der Vergleich $x + 1 < 4$ $x < 3$, ein Satz, der auch $x = -5$ enthält, wo die Wurzel $-4$ wert ist und die Wurzel nicht definiert ist. Bei der Bedingung $x + 1 \geq 0$ beträgt die Lösung $-1 \leq x < 3$.
:::

:::osservazione
Wenn $B$ eine negative Konstante oder nichts ist, ist die Bedingung $B > 0$ falsch, so dass die Ungleichung $\sqrt{A} < B$ keine Lösung hat; zum Beispiel hat $\sqrt{x - 1} < -2$ keine Lösung. Die große Ungleichung $\sqrt{A} \leq 0$ ist, $A = 0$, weil eine Quadratwurzel ist nicht negativ und daher kleiner oder gleich $0$ nur wenn es wert ist $0$. Also $\sqrt{x - 1} \leq 0$ ergibt $x = 1$.
:::

## Die Ungleichung √A > B

:::teorema{#disequazione-radice-maggiore titolo="Ungleichung der Form √A > B"}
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
Wo $B < 0$ Es reicht, dass die Wurzel existiert, weil eine nicht-negative Zahl übertrifft *alle* Negativzahl. Wo $B \geq 0$ Seiten nicht negativ sind, dann die Hebung zum Quadrat **behält Vers**; Bedingung $A \geq 0$ darf nicht in das zweite System hinzugefügt werden, weil es von $A > B^2 \geq 0$ folgt. Für $\sqrt{A} \geq B$ wird $A \geq B^2$ im zweiten System geschrieben.
:::

:::esempio
$\sqrt{2x + 3} > x$:
$$
\begin{cases}
x < 0 \\
2x + 3 \geq 0
\end{cases}
\ \cup \
\begin{cases}
x \geq 0 \\
2x + 3 > x^2
\end{cases}
$$
Das erste System gibt $-\dfrac{3}{2} \leq x < 0$. Im zweiten Teil wird die Ungleichung $2x + 3 > x^2$ umgeschrieben $x^2 - 2x - 3 < 0$; Trinom hat Wurzeln $-1$ und $3$ und ist negativ zwischen den Wurzeln, so dass die Ungleichung $-1 < x < 3$ entspricht, so dass $x \geq 0$ bleiben die Werte $0 \leq x < 3$. Die **Vereinigung** der beiden Systeme gibt $-\dfrac{3}{2} \leq x < 3$.

::grafico{f="sqrt(2*x+3);x" xmin=-3 xmax=5 ymin=-3 ymax=4 area="sqrt(2*x+3);x;-1.5;3" punti="-1.5,0,pieno;3,3,vuoto" titolo="Der Graph von $y = \sqrt{2x + 3}$ liegt oberhalb der Geraden $y = x$, wenn $-\dfrac{3}{2} \leq x < 3$ gilt"}
:::


:::osservazione
Wenn $B$ eine negative Konstante ist, erfüllt jeder Wert, in dem die Wurzel existiert, die Ungleichung, weil eine nicht-negative Zahl größer ist als eine negative Zahl. Die einzige Definitionsbedingung bleibt dann: $\sqrt{x - 3} > -1$ entspricht $x - 3 \geq 0$, das heißt $x \geq 3$.
:::

:::attenzione
Nur das zweite System, das mit $B \geq 0$, zu lösen, schließt Lösungen aus, bei denen die rechte Seite negativ ist. Für $\sqrt{x + 7} > x + 1$ ist das zweite System
$$
\begin{cases}
x + 1 \geq 0 \\
x + 7 > (x + 1)^2
\end{cases}
$$
und seine zweite Bedingung verringert sich auf $x^2 + x - 6 < 0$, d.h. auf $-3 < x < 2$; das System gibt somit $-1 \leq x < 2$. Der Wert $x = -4$ gehört nicht zu diesem Bereich, aber er erfüllt die Ungleichung, da $\sqrt{3} > -3$. Das erste System mit $x + 1 < 0$ und $x + 7 \geq 0$ gibt das Intervall $-7 \leq x < -1$, und die komplette Lösung ist $-7 \leq x < 2$.

::grafico{f="sqrt(x+7);x+1" xmin=-8 xmax=4 ymin=-7 ymax=4 area="sqrt(x+7);x+1;-7;2" punti="-7,0,pieno;2,3,vuoto" segmenti="-1,0,-1,2.449" titolo="Der Graph von $y = \sqrt{x + 7}$ liegt oberhalb der Geraden $y = x + 1$, wenn $-7 \leq x < 2$ gilt. Links von $x = -1$ liegt die Gerade unterhalb der $x$-Achse"}
:::

## Wurzeln mit ungeradem Wurzelexponenten

:::teorema{#indice-dispari titolo="Wurzeln mit ungeradem Wurzelexponenten"}
Die kubische Wurzel ist definiert als jede ungerade Indexwurzel *für alle* reelle Zahl und kann negative Werte annehmen: $\sqrt[3]{-8} = -2$. Die Aufheben des Würfels **behält immer die Reihenfolge**, weil die Funktion $y = x^3$ auf allen $\mathbb{R}$, d.h. einer größeren Zahl, wächst, entspricht ein größerer Würfel, also
$$
\sqrt[3]{A} = B \iff A = B^3 , \qquad\qquad \sqrt[3]{A} < B \iff A < B^3 ,
$$
ohne Definitionsbedingungen und ohne Fall auf dem Vorzeichen der Seiten.
:::

:::esempio
$\sqrt[3]{x - 3} = -2$ entspricht $x - 3 = -8$, also $x = -5$; die Kontrolle gibt $\sqrt[3]{-8} = -2$. Die Gleichung mit der Quadratwurzel, $\sqrt{x - 3} = -2$, **hat keine Lösungen**, da eine Wurzel mit geradem Wurzelexponenten *nie* negativ ist.

::grafico{f="cbrt(x-3);-2;sqrt(x-3)" xmin=-7 xmax=9 ymin=-3 ymax=3 punti="-5,-2,pieno" etichette="5.5,2.3,y = √(x − 3);5.5,0.6,y = ∛(x − 3)" titolo="Die Funktion $y = \sqrt[3]{x - 3}$ nimmt den Wert $-2$ an der Stelle $x = -5$ an. Der rote Graph von $y = \sqrt{x - 3}$ liegt nie unterhalb der $x$-Achse"}
:::

::::teorema{#cubo-crescente titolo="Monotonie der dritten Potenz"}
Für jedes Paar reeller Zahlen $a$ und $b$ gilt
$$
a < b \iff a^3 < b^3 .
$$
Diese Eigenschaft rechtfertigt die Gleichwertigkeit $\sqrt[3]{A} < B \iff A < B^3$ ohne Bedingungen auf dem Vorzeichen der Seiten. Zum Beispiel folgt $-2 < 1$ $(-2)^3 = -8 < 1 = 1^3$, während die Quadrate $(-2)^2 = 4$ und $1^2 = 1$ in der entgegengesetzten Reihenfolge sind.

:::dimostrazione
Die Idee ist, den Unterschied zwischen Würfeln zu zerlegen:
$$
b^3 - a^3 = (b - a)\left(a^2 + ab + b^2\right) .
$$
Der zweite Faktor wird als Summe von Quadraten,
$$
a^2 + ab + b^2 = \left(a + \frac{b}{2}\right)^2 + \frac{3}{4}\, b^2 ,
$$
Also ist es nicht negativ und verschwindet nur für $a = b = 0$. Wenn $a \neq b$ nicht beide Zahlen null sind, dann hat $a^2 + ab + b^2 > 0$ und $b^3 - a^3$ das gleiche Vorzeichen wie $b - a$. Wenn $a = b$, beide Ungleichungen falsch sind und die Gleichwertigkeit noch gilt.
:::
::::

:::esempio{titolo="Kubikwurzel kleiner als ein Term"}
Für die Monotonie der Würfelfunktion entspricht $\sqrt[3]{x^3 - 7} < x - 1$
$$
x^3 - 7 < (x - 1)^3 = x^3 - 3x^2 + 3x - 1 .
$$
Die Terme $x^3$ werden gestrichen und bleiben $3x^2 - 3x - 6 < 0$, das heißt $x^2 - x - 2 < 0$, das zwischen den Wurzeln $-1$ und $2$ erfüllt ist. Die Lösung ist $-1 < x < 2$, ohne Definitionsbedingungen und ohne Unterscheidung des Zeichens der rechten Seite.

::grafico{f="cbrt(x^3-7);x-1" xmin=-3 xmax=4 ymin=-4 ymax=4 area="x-1;cbrt(x^3-7);-1;2" punti="-1,-2,vuoto;2,1,vuoto" legenda="y = \sqrt[3]{x^3 - 7};y = x - 1" titolo="Der Graph von $y = \sqrt[3]{x^3 - 7}$ liegt unterhalb der Geraden $y = x - 1$, wenn $-1 < x < 2$ gilt"}
:::
