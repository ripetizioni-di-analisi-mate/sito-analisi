---
titolo: "Betragsgleichungen und -ungleichungen"
sommario: "Die stückweise Definition des Betrags und seine Eigenschaften. So löst du Gleichungen und Ungleichungen mit einem oder mehreren Beträgen mithilfe von Gleichungs- und Ungleichungssystemen."
---

## Definition und geometrische Bedeutung

:::definizione{#definizione-valore-assoluto titolo="Betrag"}
Der **absolute Wert** einer reellen Zahl $x$ ist
$$
|x| =
\begin{cases}
x & \text{falls } x \geq 0 \\
-x & \text{falls } x < 0
\end{cases}
$$
Das Ergebnis ist *nie* negativ. Für $x < 0$ ist nämlich $-x$ positiv. Beispielsweise gilt $|7| = 7$ und $|-7| = -(-7) = 7$. Alle Lösungsregeln dieses Kapitels folgen aus dieser **Fallunterscheidung**.

::grafico{f="abs(x)" xmin=-5 xmax=5 ymin=-1 ymax=5 titolo="Der Graph von $y = |x|$ stimmt mit dem von $y = x$ für $x \geq 0$ und mit dem von $y = -x$ für $x < 0$ überein"}
:::

:::esempio{titolo="Einen Betrag ohne Betragsstriche schreiben"}
Um $|2x - 6|$ ohne Striche zu schreiben, studiert man das Vorzeichen des Themas und $2x - 6 \geq 0$ mal $x \geq 3$. Die Anwendung der Definition mit $2x - 6$ anstelle von $x$ wird erreicht
$$
|2x - 6| =
\begin{cases}
2x - 6 & \text{falls } x \geq 3 \\
6 - 2x & \text{falls } x < 3
\end{cases}
$$
Zum Beispiel ist in $x = 1$ $|2 - 6| = 4$, und in der Tat $6 - 2 \cdot 1 = 4$. Diese Neuschreibung ist der erste Schritt der Studie nach Zonen, wo sie auf jedes vorhandene Modul Anwendung findet.
:::

:::definizione{#modulo-come-distanza titolo="Der Betrag als Abstand"}
Für $x, c \in \mathbb{R}$ ist die Zahl $|x - c|$ die **Abstand** zwischen $x$ und $c$ auf der tatsächlichen Gerade; insbesondere $|x|$ ist die Entfernung von $x$ vom Ursprung. Diese Lesung übersetzt Gleichungen und Ungleichungen in Bedingungen an den Punkten der Geraden und ermöglicht es, die Ergebnisse zu kontrollieren. Zum Beispiel $|x - 3| = 2$ wird durch die $2$ $3$ Punkte, dh $x = 1$ und $x = 5$ Punkte erfüllt.
:::

## Eigenschaften

:::teorema{#proprieta-valore-assoluto titolo="Eigenschaften des Betrags"}
Für jeden $a, b \in \mathbb{R}$ gelten
$$
|ab| = |a|\,|b|, \qquad |a|^2 = a^2, \qquad |a + b| \leq |a| + |b| .
$$
- **Produktmodul.** Das Produktmodul ist das Produkt der Module. Zum Beispiel $|(-3) \cdot 4| = |-12| = 12$ und $|-3| \cdot |4| = 3 \cdot 4 = 12$. Die Eigenschaft tritt auf, indem Sie die vier Fälle auf den Zeichen von $a$ und $b$ zu untersuchen, und ermöglicht es Ihnen, eine Nummer aus dem Formular zu bringen, wie in $|{-3x}| = |-3| \cdot |x| = 3\,|x|$.
- **Quadrat des Betrags.** Die Zahl $|a|$ ist gleich $a$ oder $-a$ und diese beiden Zahlen haben das gleiche Quadrat, weil $(-a)^2 = a^2$; also $|a|^2 = a^2$. Zum Beispiel $|-5|^2 = 5^2 = 25$ und $(-5)^2 = 25$. Die Module sind nicht-negative Zahlen, und zwischen zwei nicht-negativen Zahlen hat der größte das größte Quadrat, also $|a| > |b|$ ist es $a^2 > b^2$. Zum Beispiel $|-4| > |3|$ und $16 > 9$. Mit dieser Äquivalenz wird $|A| > |B|$ **durch die Erhöhung auf das Quadrat** gelöst.
- **Dreiecksungleichung.** Das Formular für eine Summe ist kleiner oder gleich der Summe der Module. Zum Beispiel $|5 + (-3)| = 2$ und $|5| + |-3| = 8$. Ungleichung dient dazu, der Betrag einer Summe von oben zu schätzen und wird im Kapitel über die Grenzen der Analyse 1 verwendet; der Fall, in dem Gleichheit gilt, wird im Theorem über die dreieckige Ungleichung präzisiert.
:::

:::attenzione
Das Formular wird durch Umschreiben nicht entfernt $|A| = A$: Gleichheit ist von Bedeutung *nur* wobei $A \geq 0$. Zum Beispiel ist $|x - 5| = x - 5$ **falsch** in $x = 0$, da $|0 - 5| = 5$ und $0 - 5 = -5$. Wo $A < 0$ ist $|A| = -A$.

::grafico{f="abs(x-5);x-5" xmin=-1 xmax=9 ymin=-5 ymax=6 punti="0,5,pieno;0,-5,vuoto" titolo="Der Graph von $y = |x - 5|$ entsteht aus dem gestrichelten Graphen von $y = x - 5$, indem man den unterhalb der $x$-Achse liegenden Teil an dieser Achse spiegelt. Die Graphen stimmen nur für $x \geq 5$ überein"}

:::

::::teorema{#valore-assoluto-quoziente titolo="Betrag eines Quotienten"}
Für jede $a, b \in \mathbb{R}$ mit $b \neq 0$ gilt
$$
\left| \frac{a}{b} \right| = \frac{|a|}{|b|} .
$$
Die Eigenschaft ermöglicht die Trennung von Zähler und Nenner eines Bruchs mit dem Betrag. Zum Beispiel
$$
\left| \frac{x - 2}{-4} \right| = \frac{|x - 2|}{4} ,
$$
und damit entspricht die Gleichung $\left| \dfrac{x - 2}{-4} \right| = 1$ $|x - 2| = 4$, die Lösungen $x = -2$ und $x = 6$ hat.

:::dimostrazione
Die Idee ist, $a$ als Produkt von $\dfrac{a}{b}$ und $b$ zu schreiben und die Produktregel anzuwenden. Da $a = \dfrac{a}{b} \cdot b$, die Eigenschaft $|ab| = |a|\,|b|$ gibt
$$
|a| = \left| \frac{a}{b} \right| |b| .
$$
Da $b \neq 0$, es ist $|b| > 0$, dann können Sie beide Seiten durch $|b|$ und Sie erhalten die Folgerung.
:::
::::

::::teorema{#disuguaglianza-triangolare titolo="Dreiecksungleichung"}
Für jeden $a, b \in \mathbb{R}$ gilt
$$
|a + b| \leq |a| + |b| ,
$$
Und Gleichheit ist nur dann gültig, wenn $ab \geq 0$, das heißt, wenn $a$ und $b$ keine gegenteiligen Zeichen haben. Die Ungleichung dient dazu, der Betrag einer Summe von oben zu schätzen. Zum Beispiel, für $|x| \leq 2$ Sie haben
$$
|x + 5| \leq |x| + 5 \leq 7 ,
$$
und der Wert $7$ wird bei $x = 2$ erreicht.

:::dimostrazione
Sie vergleichen die Quadrate der beiden Seiten, die nicht-negative Zahlen sind. Da $|a + b|^2 = (a + b)^2$, das Wachstum des Quadrats Sie haben
$$
|a + b|^2 = a^2 + 2ab + b^2 .
$$
Da $ab \leq |ab| = |a|\,|b|$ und $a^2 = |a|^2$, $b^2 = |b|^2$ folgen
$$
|a + b|^2 \leq |a|^2 + 2|a|\,|b| + |b|^2 = \left( |a| + |b| \right)^2 .
$$
Zwei nicht-negative Zahlen liegen in der gleichen Reihenfolge wie ihre Quadrate, also $|a + b| \leq |a| + |b|$. Gleichheit gilt, wenn $ab = |ab|$, und das ist genau $ab \geq 0$.
:::
::::

:::attenzione
Der Betrag lässt sich *nicht* auf eine Summe oder Differenz verteilen. Im Allgemeinen gilt $|x - 3| \neq |x| - 3$. Für $x = 1$ ergibt sich $|1 - 3| = 2$, aber $|1| - 3 = -2$. Für Summen gilt die Dreiecksungleichung.
:::

:::osservazione{#radice-del-quadrato titolo="Quadratwurzel aus einem Quadrat"}
Für jeden $a \in \mathbb{R}$ ist $\sqrt{a^2} = |a|$, weil $\sqrt{a^2}$ die Zahl *nicht negativ* ist, deren Quadrat $a^2$ ist, und $|a|$ beide Eigenschaften hat. Die Gleichheit $\sqrt{a^2} = a$ gilt nur für $a \geq 0$: für $a = -2$ ist es $\sqrt{4} = 2$, was von $-2$ unterscheidet. Deshalb wird eine irrationale Gleichung wie $\sqrt{x^2 - 6x + 9} = 2x - 3$ zur Gleichung mit Modul $|x - 3| = 2x - 3$, da sie $x^2 - 6x + 9 = (x - 3)^2$ ist.
:::

## Die Gleichung |A| = k

:::teorema{#equazioni-con-modulo titolo="Gleichung der Form |A| = k"}
$A$ ist ein Ausdruck in der Variable $x$ und $k$ eine Konstante. Die zu unterscheidenden Fälle sind abhängig vom Vorzeichen $k$.

- $k > 0$: $\ |A| = k \iff A = k \ \vee \ A = -k$, weil *allein* Zahlen mit absoluter Wert $k$ sind $k$ und $-k$. Das Symbol $\vee$ wird entweder "oder".
- $k = 0$: $\ |A| = 0 \iff A = 0$, weil die einzige Zahl mit Null-Wert $0$ ist.
- $k < 0$: **keine Lösung**, weil $|A| \geq 0$ pro $x$.
:::

:::esempio
$|x - 4| = 6$. Da $6 > 0$, die Gleichung gleich ist
$$
x - 4 = 6 \ \vee \ x - 4 = -6 ,
$$
dann $x = 10$ oder $x = -2$: die beiden Punkte bei **Abstand** $6$ von $4$.

::grafico{f="abs(x-4);6" xmin=-4 xmax=12 ymin=-1 ymax=8 punti="-2,6,pieno;10,6,pieno" segmenti="-2,0,-2,6;10,0,10,6" titolo="Die Gerade $y = 6$ schneidet den Graphen von $y = |x - 4|$ an den Stellen $-2$ und $10$"}

:::

:::esempio{titolo="Quadratisches Argument"}
$|x^2 - 4| = 5$. Da $5 > 0$, die Gleichung gleich ist
$$
x^2 - 4 = 5 \ \vee \ x^2 - 4 = -5 ,
$$
$x^2 = 9 \ \vee \ x^2 = -1$. Die erste Gleichung hat Lösungen $x = -3$ und $x = 3$; die zweite hat keine reellen Lösungen, weil ein Quadrat nie negativ ist. Die Lösungen sind daher $x = \pm 3$.
:::

## Die Gleichung |A| = |B|

:::teorema{#equazione-due-moduli titolo="Gleichung der Form |A| = |B|"}
Zwei Zahlen haben den gleichen absoluten Wert, wenn sie **gleich** oder **gegen** sind, also
$$
|A| = |B| \iff A = B \ \vee \ A = -B .
$$
*Nicht* Es gibt keine zusätzlichen Bedingungen, da die beiden Seiten nie negativ sind.
:::

:::esempio
$|2x - 1| = |x + 5|$ entspricht
$$
2x - 1 = x + 5 \ \vee \ 2x - 1 = -(x + 5) ,
$$
$x = 6$ oder $3x = -4$, also $x = -\dfrac{4}{3}$.

::grafico{f="abs(2*x-1);abs(x+5)" xmin=-7 xmax=8 ymin=-1 ymax=13 punti="-1.3333,3.6667,pieno;6,11,pieno" segmenti="-1.3333,0,-1.3333,3.6667;6,0,6,11" titolo="Die Lösungen $x = -\dfrac{4}{3}$ und $x = 6$ von $|2x - 1| = |x + 5|$ sind die Abszissen der Schnittpunkte der Graphen von $y = |2x - 1|$ und $y = |x + 5|$ (gestrichelt)"}

:::

## Die Gleichung |A| = B

:::teorema{#equazione-modulo-uguale-espressione titolo="Gleichung der Form |A| = B"}
Wenn die rechte Seite ein Ausdruck $B$ in der Variablen ist, ist die linke Seite nie negativ, dann setzt die Gleichung *auch*die**Bedingung** $B \geq 0$ voraus:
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
Das Symbol $\cup$ zwischen den beiden Systemen zeigt, dass die Gleichungslösungen die Lösungen des ersten Systems zusammen mit denen des zweiten Systems sind. Lösungen der beiden Gleichungen, die die Bedingung $B \geq 0$ nicht erfüllen, sind zu **abzuschalten**.
:::

:::esempio
$|x| = 2x - 3$:
$$
\begin{cases}
2x - 3 \geq 0 \\
x = 2x - 3
\end{cases}
\ \cup \
\begin{cases}
2x - 3 \geq 0 \\
x = -(2x - 3)
\end{cases}
$$
Das erste System gibt $x = 3$, die die Bedingung erfüllt, da $2 \cdot 3 - 3 = 3 \geq 0$; der zweite gibt $x = 1$, *nicht* Sie erfüllt sie, da $2 \cdot 1 - 3 = -1 < 0$. Die Lösung ist $x = 3$.

::grafico{f="abs(x);2*x-3" xmin=-3 xmax=5 ymin=-4 ymax=6 punti="3,3,pieno;1,-1,vuoto" titolo="Der Graph von $y = |x|$ und die gestrichelte Gerade $y = 2x - 3$ schneiden sich nur bei $x = 3$. Bei $x = 1$ hat die Gerade die Ordinate $-1 < 0$, daher entfällt die Lösung $x = 1$"}

:::

:::osservazione
Die gleiche Gleichung $|A| = B$ löst sich auch durch die Untersuchung des Zeichens des Arguments $A$, wie in der Definition:
$$
\begin{cases}
A \geq 0 \\
A = B
\end{cases}
\ \cup \
\begin{cases}
A < 0 \\
-A = B
\end{cases}
$$
Für $|x| = 2x - 3$ gibt das erste System $x = 3$, das $x \geq 0$; das zweite gibt $-x = 2x - 3$, das heißt $x = 1$, das nicht $x < 0$ entspricht. Das Ergebnis $x = 3$ entspricht dem Ergebnis unter der Bedingung $B \geq 0$. Diese zweite Form ist bequemer, wenn das Vorzeichen von $A$ leichter als das Vorzeichen von $B$ untersucht wird.
:::

## Die Ungleichungen |A| < k und |A| ≤ k

:::teorema{#disequazioni-minore titolo="Ungleichung der Form |A| < k"}
Die Ungleichung $|A| < k$ verlangt, dass $A$ vom Ursprung **weniger als** $k$ abweicht.

- $k > 0$: $\ |A| < k$ = **Doppelungleichung** $-k < A < k$, d.h. das System
$$
\begin{cases}
A < k \\
A > -k
\end{cases}
$$
- $k \leq 0$: **keine Lösung**, weil $|A| \geq 0$.

Für $|A| \leq k$ mit $k > 0$ es gilt $-k \leq A \leq k$; für $k = 0$ bleibt die *nur* Gleichung $A = 0$; für $k < 0$ Keine Lösung.
:::

:::esempio
$|x - 1| < 4$ entspricht $-4 < x - 1 < 4$, also $-3 < x < 5$: der Bereich der Punkte bei **Abstand kleiner** als $4$ von $1$.

::grafico{f="abs(x-1);4" xmin=-5 xmax=7 ymin=-1 ymax=7 area="4;abs(x-1);-3;5" punti="-3,4,vuoto;5,4,vuoto" titolo="Der Graph von $y = |x - 1|$ liegt unterhalb der Geraden $y = 4$, wenn $-3 < x < 5$ gilt"}

:::

:::attenzione
Die beiden Bedingungen $A < k$ und $A > -k$ müssen *zusammen*, dann bilden sie ein System. Für $|x| < 2$ wird die Vereinigung $x < 2 \ \vee \ x > -2$ mit jeder reellen Zahl, einschließlich $x = 5$, zufrieden gestellt, für die $|5| = 5 > 2$; das System gibt stattdessen die korrigierte Bandbreite $-2 < x < 2$.
:::

## Die Ungleichungen |A| > k und |A| ≥ k

:::teorema{#disequazioni-maggiore titolo="Ungleichung der Form |A| > k"}
Die Ungleichung $|A| > k$ verlangt, dass $A$ vom Ursprung **mehr als** $k$ entfernt wird.

- $k > 0$: $\ |A| > k \iff A < -k \ \vee \ A > k$, **Vereinigung zweier Halbgeraden**.
- $k = 0$: $\ |A| > 0 \iff A \neq 0$.
- $k < 0$: Die Ungleichung wird durch *alle* $x$ wobei $A$ wird definiert, weil $|A| \geq 0 > k$.

Für $|A| \geq k$ mit $k > 0$ es gilt $A \leq -k \ \vee \ A \geq k$; für $k \leq 0$ ist **überall zufrieden**.
:::

:::esempio
$|x + 2| > 3$ entspricht
$$
x + 2 < -3 \ \vee \ x + 2 > 3 ,
$$
$x < -5 \ \vee \ x > 1$.

::grafico{f="abs(x+2);3" xmin=-9 xmax=5 ymin=-1 ymax=8 punti="-5,3,vuoto;1,3,vuoto" titolo="Der Graph von $y = |x + 2|$ liegt oberhalb der Geraden $y = 3$, wenn $x < -5$ oder $x > 1$ gilt"}

:::

:::esempio{titolo="Rechte Seite gleich null oder negativ"}
Die Ungleichung $|x - 7| \geq -2$ wird von jedem $x \in \mathbb{R}$ erfüllt, da $|x - 7| \geq 0 > -2$. Ein Modul ist nur dann ungültig, wenn sein Argument ungültig ist, so dass die Ungleichung $|x^2 - 1| > 0$ $x^2 - 1 \neq 0$ entspricht; die Lösungen sind also alle $x$ mit $x \neq -1$ und $x \neq 1$.
:::

## Ungleichungen mit einem Term auf der rechten Seite

:::teorema{#disequazione-modulo-espressione titolo="Ungleichungen der Form |A| < B und |A| > B"}
Wenn die rechte Seite ein Ausdruck ist $B$, die Lösungsformen **bleiben die gleichen** und die Fälle auf dem Zeichen $B$ bereits integriert sind:
$$
|A| < B \iff
\begin{cases}
A < B \\
A > -B
\end{cases}
\qquad\qquad
|A| > B \iff A > B \ \vee \ A < -B .
$$
Das linke System setzt *von nur* $B > 0$: von den Bedingungen $A < B$ und $-B < A$ folgen $-B < B$, d.h. $B > 0$. Die Vereinigung auf der rechten Seite deckt auch die Punkte ab, in denen $B < 0$: wenn $A \geq 0$ dann $A > B$; wenn $A < 0$ dann $-A > 0 > B$, d.h. $A < -B$. Daher werden beide Formen verwendet **ohne das Zeichen** von $B$ zu diskutieren. Für $|A| \leq B$ und $|A| \geq B$ Die gleichen Formen gelten mit **nicht strenge Ungleichungen**.
:::

:::esempio{titolo="Betrag kleiner als ein Term"}
$|x - 1| < 2x$:
$$
\begin{cases}
x - 1 < 2x \\
x - 1 > -2x
\end{cases}
\qquad
\begin{cases}
x > -1 \\
x > \dfrac{1}{3}
\end{cases}
$$
Die beiden Bedingungen gelten für *zusammen* $x > \dfrac{1}{3}$.

::grafico{f="abs(x-1);2*x" xmin=-2 xmax=4 ymin=-3 ymax=7 punti="0.3333,0.6667,vuoto" titolo="Die gestrichelte Gerade $y = 2x$ liegt oberhalb des Graphen von $y = |x - 1|$, wenn $x > \dfrac{1}{3}$ gilt. Für $2x \leq 0$ erfüllt kein Punkt die Ungleichung"}

:::

:::esempio{titolo="Betrag größer als ein Term"}
$|x + 3| > 2x$ entspricht
$$
x + 3 > 2x \ \vee \ x + 3 < -2x ,
$$
$x < 3 \ \vee \ x < -1$. Die **Union** der beiden Halb geraden beträgt $x < 3$.
:::

:::esempio{titolo="Quadratisches Argument und ein Term mit der Variablen auf der rechten Seite"}
$|x^2 - 2x| < x$ entspricht dem System
$$
\begin{cases}
x^2 - 2x < x \\
x^2 - 2x > -x
\end{cases}
\qquad
\begin{cases}
x(x - 3) < 0 \\
x(x - 1) > 0
\end{cases}
\qquad
\begin{cases}
0 < x < 3 \\
x < 0 \ \vee \ x > 1
\end{cases}
$$
Die beiden Bedingungen gelten zusammen für $1 < x < 3$. In $x = 2$ hat man $|4 - 4| = 0 < 2$, während in $x = \dfrac{1}{2}$ $\left| \dfrac{1}{4} - 1 \right| = \dfrac{3}{4}$ hat, das ist größer als $\dfrac{1}{2}$.

::grafico{f="abs(x^2-2*x);x" xmin=-1 xmax=4 ymin=-1 ymax=5 area="x;abs(x^2-2*x);1;3" punti="1,1,vuoto;3,3,vuoto" titolo="Der Graph von $y = |x^2 - 2x|$ liegt unterhalb der gestrichelten Geraden $y = x$, wenn $1 < x < 3$ gilt"}

:::

## Zwei Beträge und die Fallunterscheidung nach Intervallen

:::teorema{#due-valori-assoluti titolo="Vorzeichenuntersuchung nach Intervallen"}
Wenn zwei oder mehr Absolutwerte mit unterschiedlichen Argumenten erscheinen, werden die Punkte gesucht, in denen die Argumente **Sie werden aufgehoben**; Diese Punkte teilen die reelle Gerade in **Intervalle** und jedes Modul in jedem Bereich wird nach dem Zeichen seines Arguments ohne Striche umgeschrieben. In jedem Bereich wird das System durch den Zonenzustand und die neu geschriebene Gleichung oder Ungleichung gelöst; die Lösungsmenge ist die **Einheit** der Zonenergebnisse. Das Verfahren folgt der Definition des absoluten Wertes, die auf jedes Thema angewandt wird.
:::

:::esempio
$|x| + |x - 2| = 4$. Die Argumente brechen in $0$ und in $2$ ab, so dass die Zonen drei sind. Bei $x < 0$ sind sowohl $x$ als auch $x - 2$ negativ, also $|x| = -x$ und $|x - 2| = 2 - x$. Bei $0 \leq x < 2$ ist es nur $x - 2$, also $|x| = x$ und $|x - 2| = 2 - x$ negativ. Bei $x \geq 2$ ist keins der Argumente negativ, also $|x| = x$ und $|x - 2| = x - 2$. Die Gleichung entspricht also
$$
\begin{cases}
x < 0 \\
-x + (2 - x) = 4
\end{cases}
\ \cup \
\begin{cases}
0 \leq x < 2 \\
x + (2 - x) = 4
\end{cases}
\ \cup \
\begin{cases}
x \geq 2 \\
x + (x - 2) = 4
\end{cases}
$$
Im ersten Gebiet $2 - 2x = 4$ gibt $x = -1$, akzeptabel, da $-1 < 0$; im zweiten die Gleichung $2 = 4$ ist **falsch**; im dritten Teil $2x - 2 = 4$ gibt $x = 3$, akzeptabel, da $3 \geq 2$. Die Lösungen sind $x = -1$ und $x = 3$.

::grafico{f="abs(x)+abs(x-2);4" xmin=-3 xmax=5 ymin=-1 ymax=7 punti="-1,4,pieno;3,4,pieno" titolo="Die Funktion $y = |x| + |x - 2|$ hat den konstanten Wert $2$ im Intervall $0 \leq x \leq 2$. Dort hat die Gleichung keine Lösung. Die Gerade $y = 4$ schneidet den Graphen bei $x = -1$ und $x = 3$"}

:::

:::osservazione{titolo="Grenzen der Intervalle"}
Jeder Punkt, an dem ein Argument aufgehoben wird, wird *nur eine* Bereich, so dass kein Punkt zweimal gezählt wird. Die Auswahl des Gebiets ist gleichgültig, denn an diesem Punkt ist das Argument $0$ wert und die beiden Schriften des Formulars geben den gleichen Wert: $x = 2$ ist $x - 2 = 0 = 2 - x$. Mit $n$ verschiedenen Punkten sind die Zonen $n + 1$.
:::

:::esempio{titolo="Differenz zweier Beträge"}
$|x - 1| - |x + 1| > 1$. Die Argumente werden in $-1$ und in $1$ aufgehoben, so dass die Ungleichung gleichbedeutend ist mit
$$
\begin{cases}
x < -1 \\
(1 - x) - (-x - 1) > 1
\end{cases}
\ \cup \
\begin{cases}
-1 \leq x < 1 \\
(1 - x) - (x + 1) > 1
\end{cases}
\ \cup \
\begin{cases}
x \geq 1 \\
(x - 1) - (x + 1) > 1
\end{cases}
$$
Im ersten Bereich ist die linke Seite $2$ wert und die Ungleichung $2 > 1$ ist wahr, so dass die gesamte Zone $x < -1$ ist Lösung. Im zweiten erhalten Sie $-2x > 1$, d.h. $x < -\dfrac{1}{2}$, das mit dem Zustand der Zone gibt $-1 \leq x < -\dfrac{1}{2}$. Im dritten ist die linke Seite $-2$ wert, und Ungleichung ist falsch. Die Vereinigung ist $x < -\dfrac{1}{2}$.

::grafico{f="abs(x-1)-abs(x+1);1" xmin=-4 xmax=4 ymin=-3 ymax=3 punti="-0.5,1,vuoto" titolo="Die Funktion $y = |x - 1| - |x + 1|$ hat den Wert $2$ für $x \leq -1$ und $-2$ für $x \geq 1$. Ihr Graph liegt oberhalb der Geraden $y = 1$, wenn $x < -\dfrac{1}{2}$ gilt"}

:::
