---
titolo: "Lineare Gleichungssysteme"
sommario: "Systeme mit zwei und drei Gleichungen, Einsetzungs-, Gleichsetzungs- und Additionsverfahren, Cramersche Regel, Fallunterscheidung mit einem Parameter und Sachaufgaben."
---

## Gleichzeitig zu erfüllende Gleichungen

:::definizione{#soluzione titolo="Lösung eines Gleichungssystems"}
Eine **lineare Gleichung** in $x$ und $y$ ist eine Gleichung wie $3x-2y=1$. Die **Unbekannten** $x$ und $y$, also die Buchstaben, deren Werte gesucht sind, kommen nur in der ersten Potenz vor. Sie haben also keine höheren Exponenten und werden nicht miteinander multipliziert. Die Zahlen, mit denen man die Unbekannten multipliziert, heißen **Koeffizienten** ($3$ und $-2$). Die Zahl ohne Buchstaben heißt **konstantes Glied** ($1$). Links vom Gleichheitszeichen steht die **linke Seite**, rechts davon die **rechte Seite** der Gleichung.

Ein **System** ist eine Gruppe von Gleichungen, die zusammen gelöst werden müssen und mit einem Riemen links geschrieben werden. Eine **Lösung eines Systems** aus zwei Gleichungen in $x$ und $y$ ist ein bestelltes Drehmoment, das beide Gleichungen erfüllt. Das Paar wird in runden Klammern mit einem Semikolon wie in $(4;3)$ geschrieben. Die erste Koordinate ersetzt immer $x$, die zweite immer $y$. Die Klammer zeigt an, dass beide Bedingungen gleichzeitig gehalten werden müssen.

Im System
$$
\begin{cases}x+y=7\\x-y=1\end{cases}
$$
das Paar $(4;3)$ ist eine Lösung, weil $4+3=7$ und $4-3=1$. Das Paar $(3;4)$ erfüllt nur die erste Gleichung, weil $3-4=-1$ und nicht $1$; so löst es das System nicht.

Ein System ist **bestimmt**, wenn es nur eine Lösung hat, **unmöglich** wenn es keine hat,**unbestimmt** wenn es unendliche Lösungen hat.

In der kartesischen Ebene ist jedes Paar $(x;y)$ ein Punkt, dessen $x$ die **x-Koordinate**(horizontale Koordinaten) und dessen $y$ die**y-Koordinate** (vertikale Koordinaten) ist. In einem System von zwei linearen Gleichungen in zwei Unbekannten stellt jede Gleichung mit mindestens einem Nicht-Null-Koeffizienten eine Gerade dar, die aus den Punkten besteht, die sie erfüllen. Eine Lösung des Systems ist also ein Punkt, der auf beiden Seiten steht.
- Zwei **intersektions** Geraden, das heißt Geraden, die sich an einem Punkt treffen, geben eine Lösung.
- Zwei **verschiedene Parallellinien** haben keine gemeinsamen Punkte, so dass das System keine Lösungen hat.
- Zwei **coinident**-Zeilen, d.h. dieselbe Zeile, die auf zwei Arten geschrieben wird, geben unendlich viele Lösungen.
:::

:::esempio{titolo="Ein Wertepaar kann auf nur einer der Geraden liegen"}
Die beiden Gleichungen des vorherigen Systems können durch Abisolieren von $y$ geschrieben werden. Von $x+y=7$ erhalten wir $y=7-x$; von $x-y=1$ erhalten wir $y=x-1$. Auf dem Graphen geht die Gerade $y=7-x$ von links nach rechts ab (es ist **monoton fallend**), während die Gerade $y=x-1$ nach oben geht (es ist **aufsteigend**). Die beiden Geraden treffen sich in $P=(4;3)$.

Der Punkt $Q=(3;4)$ liegt auf der monoton fallenden Linie, da die Summe ihrer Koordinaten $3+4=7$ beträgt. Bei der gleichen x-Koordinate $3$ hat die aufsteigende Linie stattdessen y-Koordinate $3-1=2$, so dass $Q$ nicht darauf liegt. Die Grafik zeigt die gleiche Überprüfung, die durch die Substitution der Koordinaten in die Gleichungen durchgeführt wird. Beide Bedingungen sind erforderlich, wenn die Klammer zwei Gleichungen enthält.
::grafico{f="7-x;x-1" xmin=0 xmax=8 ymin=-1 ymax=8 punti="4,3,pieno,P;3,4,pieno,Q" titolo="P liegt auf beiden Geraden und Q nur auf der fallenden"}
:::

## Einsetzungs- und Gleichsetzungsverfahren

::::teorema{#sostituzione titolo="Auf eine Unbekannte zurückführen"}
Die **Ersatzmethode** besteht aus drei Schritten.
1. Eine Gleichung wird für eine unbekannte Lösung gelöst, d.h. das Unbekannte wird in Bezug auf die andere geschrieben.
2. Der erhaltene Ausdruck ersetzt das Unbekannte in der anderen Gleichung, die in einer unbekannten Gleichung wird.
3. Diese Gleichung ist gelöst, und die Beziehung aus Schritt 1 gibt die zweite unbekannte.

Für $\begin{cases}x+y=7\\x-y=1\end{cases}$ ergibt die erste Gleichung $y=7-x$. In der zweiten, $7-x$ ist an Stelle von $y$ geschrieben:
$$
\begin{aligned}
x-(7-x)&=1\\[6pt]
x-7+x&=1\\[6pt]
2x&=8\\[6pt]
x&=4.
\end{aligned}
$$
Schließlich gibt das Verhältnis von Schritt 1 $y=7-4=3$.

Die **Vergleichsmethode** ist eine Variante. Das gleiche Unbekannte ist in beiden Gleichungen isoliert und die beiden erhaltenen Ausdrücke sind gleich gesetzt. Die Gleichheit ist richtig, weil bei der Lösung beide Ausdrücke den gleichen Wert von $y$ darstellen. Für $y=2x+1$ und $y=-x+7$ schreiben wir
$$
\begin{aligned}
2x+1&=-x+7\\[6pt]
3x&=6\\[6pt]
x&=2,
\end{aligned}
$$
und dann $y=2\cdot2+1=5$.

:::dimostrazione
Let $u(x)$ bezeichnen den Ausdruck in $x$ erhalten aus der ersten Gleichung, zum Beispiel $u(x)=7-x$. Wenn die erste Gleichung $y=u(x)$ entspricht, muss jede Lösung diesen Wert von $y$ verwenden. $u(x)$ kann daher anstelle von $y$ in der anderen Gleichung geschrieben werden, und die Lösung erfüllt sie noch.

Umgekehrt gibt jedes $x$, das die neue Gleichung erfüllt, dem Paar $(x;u(x))$. Dieses Paar erfüllt die erste Gleichung durch Konstruktion und die zweite durch die gerade durchgeführte Berechnung. Die Lösungen des Systems und der transformierten Systeme sind daher die gleichen. Die Beziehung $y=u(x)$ wird beibehalten, weil sie benötigt wird, um die zweite Koordinaten wieder herzustellen.
:::
::::

:::esempio{titolo="Einsetzungsverfahren bei einer gebrochenen Lösung"}
Im System

$$
\begin{cases}
3x-2y=1\\
x+y=4
\end{cases}
$$

Der Koeffizient von $y$ in der zweiten Gleichung ist $1$. $x$ von beiden Seiten zu subtrahieren, ergibt $y=4-x$ ohne Nenner einzuführen. Die erste Gleichung wird

$$
\begin{aligned}
3x-2(4-x)&=1\\[6pt]
3x-8+2x&=1\\[6pt]
5x&=9.
\end{aligned}
$$

Im zweiten Schritt vervielfacht sich der Faktor $-2$ von $4-x$, also $-2\cdot4=-8$ und $-2\cdot(-x)=+2x$. Im dritten Schritt $8$ wird auf beiden Seiten hinzugefügt. Die Lösung ist $x=\dfrac95$ und
$$
y=4-\frac95=\frac{20}5-\frac95=\frac{11}5.
$$
:::

:::osservazione{titolo="Eine Zeile wählen, mit der sich Brüche vermeiden lassen"}
Im vorherigen System ist der Koeffizient $y$ in der zweiten Gleichung $1$, so dass die Beziehung $y=4-x$ ohne Teilung gefunden wird. In der ersten Gleichung ist dieselbe Unbekannte wie folgt isoliert:
$$
\begin{aligned}
3x-2y&=1\\[6pt]
-2y&=1-3x\\[6pt]
y&=\frac{3x-1}{2}.
\end{aligned}
$$
Dies ist eine gleichwertige Wahl, obwohl es den Nenner $2$ sofort einführt. Die Einstellung der beiden Formen gleich gilt die Vergleichsmethode, $4-x=\dfrac{3x-1}{2}$. Auf dem Diagramm bedeutet dies, nach dem Abszissen zu suchen, in dem die beiden Geraden die gleiche Ordnung haben, d.h. nach dem Punkt, $P$ Ich hab's satt $\dfrac95=1{,}8$ und ordentlich $\dfrac{11}5=2{,}2$.
::grafico{f="4-x;(3*x-1)/2" xmin=0 xmax=4 ymin=-1 ymax=6 punti="1.8,2.2,pieno,P" titolo="Beide Geraden haben für $x=\dfrac95$ denselben y-Wert"}
:::

## Das Additionsverfahren

::::teorema{#riduzione titolo="Elimination einer Unbekannten"}
Zwei Systeme sind **äquivalent**, wenn sie die gleichen Lösungen haben. Wenn man ein Vielfaches der Gleichung addiert, das heißt, dass die Gleichung mit einer Zahl multipliziert wird, ergibt sich ein gleichwertiges System, während man die erste unverändert lässt. In der **Eliminationsmethode** werden die Multiples so gewählt, dass die Koeffizienten eines Unbekannten **opposite** werden, d.h., unabhängig vom Vorzeichen, wie $6$ und $-6$. Das Hinzufügen der beiden Gleichungen entfernt dann das Unbekannte.

Im System $\begin{cases}2x+3y=13\\3x-2y=0\end{cases}$ sind die Koeffizienten $y$ $3$ und $-2$. Die erste Gleichung wird mit $2$ multipliziert und die zweite mit $3$, so dass die Koeffizienten von $y$ $6$ und $-6$ werden:
$$
\begin{aligned}
4x+6y&=26\\[6pt]
9x-6y&=0\\[6pt]
13x&=26\quad\Longrightarrow\quad x=2.
\end{aligned}
$$
Die dritte Zeile ist die Summe der ersten beiden. Die ursprüngliche zweite Gleichung ergibt dann $3\cdot2-2y=0$, das heißt $6-2y=0$, also $y=3$.

Eine ganze Gleichung durch eine Zahl zu multiplizieren, vervielfacht auch den konstanten Term. $x-y=2$ wird zum Beispiel $3x-3y=6$. Dieser Schritt gibt eine äquivalente Gleichung, weil der Multiplikator ungleich Null ist.

:::dimostrazione
Ein Paar, das beide Gleichungen erfüllt, erfüllt auch das zweite plus $k$ Mal das erste, weil es wahre Gleichheiten addiert. Wenn die erste Gleichung beibehalten wird, subtrahiert $k$ mal, dass die Gleichung von der neuen zweiten Gleichung erholt sich das Original. Der Schritt kann daher für jede $k$ rückgängig gemacht werden; ein solcher Schritt wird **reversible** genannt, und aus diesem Grund fügt er keine Lösungen hinzu noch entfernt er Lösungen. Eine ganze Gleichung um einen Faktor zu multiplizieren ist reversibel, wenn der Faktor nicht Null ist, da man sich durch sie teilen kann.
:::
::::

:::esempio{titolo="Elimination durch Subtraktion"}
Im System

$$
\begin{cases}
3x+4y=10\\
5x+6y=16
\end{cases}
$$

Beide Koeffizienten von $y$ werden $12$, wenn die erste Gleichung mit $3$ multipliziert wird und die zweite mit $2$. Die resultierenden Gleichungen sind $9x+12y=30$ und $10x+12y=32$. Da die Koeffizienten von $y$ gleich sind und nicht umgekehrt, ziehen wir ab:
$$
(10x+12y)-(9x+12y)=32-30,\qquad\text{also}\qquad x=2.
$$
Die erste Gleichung wird in die ursprüngliche Gleichung ersetzt, ergibt $3\cdot2+4y=10$, das heißt $6+4y=10$, also $4y=4$ und $y=1$.

Eine Gleichung wird beibehalten, während die andere durch die Differenz ersetzt wird. Tatsächlich, die Zugabe der beibehaltenen Gleichung zu der Differenz erholt sich die eine, die ersetzt wurde.
:::

:::esempio{titolo="Kleine Vielfache für die Elimination verwenden"}
$\begin{cases}4x-6y=2\\6x+9y=21\end{cases}$ wollen wir $y$ beseitigen. Der **Betrag** einer Zahl ist die Zahl ohne ihr Zeichen, so dass die Beträge der Koeffizienten $y$ $6$ und $9$ sind. Ihr am wenigsten häufiges Vielfaches, das heißt die kleinste positive Zahl, die von beiden teilbar ist, ist $18$. Die erste Zeile, also die erste Gleichung, wird mit $3$ multipliziert und die zweite mit $2$. Die neuen Reihen haben einen Koeffizienten von $y$ gleich $-18$ und $18$, so dass sie direkt hinzugefügt werden.
$$
\begin{aligned}
12x-18y&=6,\\[6pt]
12x+18y&=42,\\[6pt]
24x&=48\quad\Longrightarrow\quad x=2.
\end{aligned}
$$
Die ursprüngliche erste Gleichung gibt jetzt $8-6y=2$, also $-6y=-6$ und $y=1$. Die zweite prüft das Ergebnis mit $12+9=21$. Man konnte ein größeres gemeinsames Vielfaches verwenden, wie $36$; mit $18$ bleiben die Koeffizienten während der Passagen kleiner.
:::

## Determinanten und Cramersche Regel

::::teorema{#cramer titolo="Cramersche Formeln"}
Für das System $\begin{cases}ax+by=c\\dx+ey=f\end{cases}$ sind die Buchstaben $a,b,d,e$ die Koeffizienten und $c,f$ die konstanten Terme. Die Zahlen sind in einer **matrix** angeordnet, d.h. einer Tabelle aus Zeilen und Spalten: Jede Zeile entspricht einer Gleichung, die erste Spalte enthält die Koeffizienten von $x$, die zweite die von $y$ und separat ist die Spalte der konstanten Terme.

Die **determinante** einer Quadratmatrix mit zwei Reihen und zwei Spalten ist das Produkt der Zahlen auf der Hauptdiagonale (von oben links nach unten rechts) minus dem Produkt der Zahlen auf der anderen Diagonale:
$$
\begin{vmatrix}a&b\\d&e\end{vmatrix}=ae-bd.
$$
Drei Determinanten werden aus dem System berechnet.
- $D$ verwendet die beiden Koeffizientenspalten.
- $D_x$ wird aus $D$ gewonnen, indem die Spalte der konstanten Terme anstelle der Spalte von $x$ gesetzt wird.
- $D_y$ wird aus $D$ gewonnen, indem die Spalte der konstanten Terme anstelle der Spalte von $y$ gesetzt wird.

Also gilt
$$
D=ae-bd,\qquad D_x=ce-bf,\qquad D_y=af-cd.
$$
Wenn $D\ne0$, die einzigartige Lösung ist
$$
x=\frac{D_x}{D},\qquad y=\frac{D_y}{D}.
$$
Für $\begin{cases}2x+y=5\\x-y=1\end{cases}$ ergibt sich aus den Berechnungen
$$
\begin{aligned}
D&=\begin{vmatrix}2&1\\1&-1\end{vmatrix}=2\cdot(-1)-1\cdot1=-3,\\[6pt]
D_x&=\begin{vmatrix}5&1\\1&-1\end{vmatrix}=5\cdot(-1)-1\cdot1=-6,\\[6pt]
D_y&=\begin{vmatrix}2&5\\1&1\end{vmatrix}=2\cdot1-5\cdot1=-3,
\end{aligned}
$$
$x=\dfrac{-6}{-3}=2$, $y=\dfrac{-3}{-3}=1$ und $(x;y)=(2;1)$.

Die drei Determinanten können auch als $\begin{vmatrix}a&b\\d&e\end{vmatrix}$, $\begin{vmatrix}c&b\\f&e\end{vmatrix}$ und $\begin{vmatrix}a&c\\d&f\end{vmatrix}$ geschrieben werden.

Die Formel für $x$ wird durch die Beseitigung $y$ erhalten. Die erste Gleichung wird mit $e$ multipliziert und die zweite mit $b$, und dann wird eine von der anderen subtrahiert:
$$
\begin{aligned}
aex+bey&=ce\\[6pt]
bdx+bey&=bf\\[6pt]
(ae-bd)x&=ce-bf.
\end{aligned}
$$
Die letzte Zeile ist $Dx=D_x$, die durch $D$ geteilt werden kann, wenn $D\ne0$.

:::dimostrazione
In der gleichen Weise, $a$ mal die zweite Gleichung minus $d$ mal die erste ergibt $(ae-bd)y=af-cd$, das heißt $Dy=D_y$. Wenn $D\ne0$, die beiden Gleichen $Dx=D_x$ und $Dy=D_y$ genau ein mögliches Paar fixieren. Um zu sehen, dass dieses Paar die ursprünglichen Gleichungen erfüllt, erweitern Sie die Produkte:
$$
\begin{aligned}
aD_x+bD_y&=a(ce-bf)+b(af-cd)\\[6pt]
&=ace-abf+abf-bcd\\[6pt]
&=c(ae-bd)=cD,\\[6pt]
dD_x+eD_y&=d(ce-bf)+e(af-cd)\\[6pt]
&=cde-bdf+aef-cde\\[6pt]
&=f(ae-bd)=fD.
\end{aligned}
$$
Die Trennung durch $D$ ergibt $a\dfrac{D_x}{D}+b\dfrac{D_y}{D}=c$ und $d\dfrac{D_x}{D}+e\dfrac{D_y}{D}=f$, d.h. die beiden Konstanten werden wiedergefunden. Die Formeln geben daher ein Paar, das eine Lösung ist, und es ist die einzig mögliche.
:::
::::

:::esempio{titolo="Gleichung einer senkrechten Geraden in den Determinanten"}
Für $\begin{cases}x=3\\x+y=5\end{cases}$ lautet die erste Zeile $1\cdot x+0\cdot y=3$, also sind die Koeffizienten $1$ und $0$. Man erhält
$$
D=1\cdot1-0\cdot1=1,\qquad D_x=3\cdot1-0\cdot5=3,\qquad D_y=1\cdot5-3\cdot1=2,
$$
so ist die Lösung $(3;2)$. Auf dem Graphen ist die erste Zeile die vertikale Gerade, die aus den Punkten mit x-Koordinate $3$ besteht, so dass die Zeile $y$ in Bezug auf $x$ nicht ausdrücken kann. Die Determinante Methode funktioniert noch, weil ihre Bedingung betrifft nur $D$. In diesem Fall ist die schnellere Berechnung, $x=3$ in die zweite Reihe zu ersetzen, die $y=5-3=2$ ergibt.
::grafico{f="5-x" linee="3,-1 3,6" punti="3,2,pieno,P" xmin=0 xmax=6 ymin=-1 ymax=6 titolo="Die senkrechte Gerade x = 3 schneidet y = 5 − x in genau einem Punkt"}
:::

## Unlösbare Systeme und Systeme mit unendlich vielen Lösungen

::::teorema{#classificazione titolo="Fallunterscheidung für die Lösungen"}
Wenn die Elimination beide Unbekannten entfernt, bleibt eine Gleichheit zwischen Zahlen bestehen.
- Wenn $0=k$ mit $k\ne0$ bleibt, ist die Gleichheit für jedes Paar falsch und das System hat keine Lösung.
- Wenn $0=0$ bleibt, ist die Gleichheit für jedes Paar wahr, so dass die eliminierte Gleichung von der anderen gefolgt. Wenn eine echte lineare Gleichung in zwei Unbekannten bleibt, das heißt, eine mit mindestens einem Nicht-Null-Koeffizienten, hat das System unendlich viele Lösungen.

Für $\begin{cases}x+y=3\\2x+2y=8\end{cases}$ ist die erste Gleichung zweimal $2x+2y=6$; die zweite minus dieses Doppel ergibt $0=8-6=2$, also gibt es keine Lösungen. $8$ mit $6$ ersetzen ergibt $0=0$. In diesem Fall wird $x$ einem Wert von $t$ und $y=3-t$ gegeben; die Lösungen sind die Paar $(t;3-t)$ für jeden $t\in\mathbb R$. Das Symbol $\mathbb R$ bezeichnet den Satz der reellen Zahlen, und $t\in\mathbb R$ liest "$t$ gehört zu den realen". Der Buchstabe $t$ beschreibt alle Lösungen, da sich ihr Wert ändert; für $t=0$ erhalten wir $(0;3)$, für $t=1$ erhalten wir $(1;2)$.

Wenn alle Koeffizienten einer Gleichung Null sind, wird der konstante Term direkt untersucht. Die Gleichung $0x+0y=0$ ist eine **Identität**, d.h. eine Gleichheit, die für jedes Paar gilt, und sie fügt keine Bedingung hinzu. Die Gleichung $0x+0y=1$ gilt für kein Paar und macht das ganze System inkonsistent. Diese Messung vermeidet die Teilung durch Nullkoeffizienten.

Das Diagramm zeigt den inkonsequenten Fall. Die zweite Gleichung $2x+2y=8$ entspricht $x+y=4$, also sind die Geraden $y=3-x$ und $y=4-x$. Sie haben die gleiche Steigung und treffen sich nie.

::grafico{f="3-x;4-x" xmin=-2 xmax=5 ymin=-2 ymax=7 titolo="Die Geraden $y=3-x$ und $y=4-x$ sind parallel und verschieden"}

:::dimostrazione
Eine Zeile mit allen Null-Kodizes verlangt nur eine Gleichheit der Zahlen. Wenn es falsch ist, kann kein Paar es befriedigen. Wenn es wahr ist, erfüllt es jedes Paar und nur die anderen Bedingungen, wenn überhaupt, bleiben. In einem einzigen nichttrivialen Verhältnis $ax+by=c$ ist mindestens eine von $a$ und $b$ ungleich Null, z.B. wenn $b\ne0$ dann $y=\dfrac{c-ax}{b}$. Jeder Wert kann daher einer Variablen zugeordnet werden und die andere davon erhalten, was unendlich viele Paare.
:::
::::

:::osservazione{titolo="Eine verschwindende Determinante erfordert eine zweite Prüfung"}
Cramers Quotienten sind nicht definiert, wenn $D=0$, weil die Teilung durch Null nicht möglich ist. Wenn eine Zeile mit nicht-Null-Koeffizienten bleibt, kann die Eliminierung entweder einen Widerspruch offenbaren oder dass beide Gleichungen dieselbe Zeile beschreiben. Bei beiden Koeffizientenreihen und beiden Konstanten gleich Null ist jedes Paar in der Ebene erlaubt.

In der Tabelle bezeichnet $\varnothing$ den **leeren Satz** (keine Lösungen) und $\mathbb R^2$ den Satz aller Paare von reellen Zahlen, das heißt die ganze Ebene. Die Lösungsmenge wird oft mit $S$ bezeichnet, zum Beispiel $S=\{(t;3-t):t\in\mathbb R\}$.

| Nach der Reduktion | Lösungen |
|---|---|
| Eine Bedingung $0=k$ mit $k\ne0$ | Leer |
| Eine einzige reelle Gleichung und eine identische Zeile | Eine Gerade |
| Zwei Identitäten $0=0$ | Die ganze Ebene |
| Zwei unabhängige Bedingungen | Ein Punkt |

Zwei linke Seiten sind **proportional**, wenn die Koeffizienten der einen mit der gleichen Zahl multipliziert werden. Für $x+y=3$ und $2x+2y=6$ sind beide Seiten der zweiten Reihe doppelt so groß wie die der ersten. Eine Zeile zu differenzieren ändert ihre Koeffizienten, während die Gerade der Punkte, die es erfüllen. Die Grafik zeigt die gemeinsame Gerade $y=3-x$ mit drei Punkten, $(0;3)$, $(1;2)$ und $(3;0)$.

Wenn die linken Seiten proportional sind, aber die konstanten Terme nicht dem gleichen Faktor folgen, sind die Geraden deutlich und parallel. $y$ in $x+y=3$ und $2x+2y=8$ zu isolieren, ergibt $y=-x+3$ und $y=-x+4$. Die Zahl, die $x$ vervielfacht, ist die **slope** und gibt die Steilheit der Geraden an; für diese beiden Geraden ist sie $-1$. Der Term ohne $x$ ist das **y-Intercept**, die y-Koordinate des Punktes, an dem die Gerade die $y$-Achse überquert, und für diese beiden Geraden ist es $3$ und $4$. Gleiche Abhänge und unterschiedliche Abstände geben unterschiedliche parallele Geraden.
::grafico{f="3-x" xmin=-2 xmax=5 ymin=-2 ymax=6 punti="0,3;1,2;3,0" titolo="Eine einzige Gerade enthält alle Lösungen beider Gleichungen"}
:::

## Brüche und Parameter

:::teorema{#parametri titolo="Bedingungen und getrennt zu betrachtende Fälle"}
Wenn eine Gleichung Brüche mit numerischen Nennern enthält, werden alle ihre Terme, einschließlich des konstanten Terms, mit dem am wenigsten verbreiteten Vielfachen der Nenner multipliziert. $\dfrac x2+\dfrac y3=4$ multipliziert mit $6$ wird zum Beispiel $3x+2y=24$. Wenn Nenner Buchstaben enthalten, d.h. Unbekannte, werden zuerst die **Bedingungen**, die sie nicht Null halten, geschrieben, und am Ende werden die Kandidatenlösungen gegen sie überprüft.

Ein **Parameter** ist ein Buchstabe, der sich von den Unbekannten unterscheidet, dessen Wert während der Auflösung festgelegt wird; jeder Wert des Parameters entspricht einem anderen System. Um **diskussieren** ein System bedeutet, für jeden Wert des Parameters anzugeben, wie viele Lösungen es hat und was es ist.

Für $\begin{cases}kx+y=1\\2x+y=3\end{cases}$ beträgt die Determinante $D=k\cdot1-1\cdot2=k-2$. Subtrahieren der zweiten Gleichung von der ersten eliminiert $y$:
$$
(k-2)x=1-3=-2.
$$
- Wenn $k\ne2$, teilen wir durch $k-2$, also $x=-\dfrac2{k-2}$ und dann $y=1-kx$. Das System ist einzigartig lösbar.
- Wenn $k=2$, die erste Gleichung ist $2x+y=1$. Die beiden Gleichungen hätten die gleiche linke Seite $2x+y$ und verschiedene Konstanten, $1$ und $3$, so dass das System keine Lösung hat.

Division von $k-2$ wurde nur verwendet, wenn dieser Faktor ungleich Null war. Der ausgeschlossene Fall wird in den ursprünglichen Gleichungen analysiert. Der Satz der Realen außer $2$ ist geschrieben $\mathbb R\setminus\{2\}$.
:::

:::esempio{titolo="Eine Lösungsschar im singulären Fall"}
Betrachten Sie

$$
\begin{cases}
kx+2y=6\\
3x+y=3.
\end{cases}
$$

Zweimal ist die zweite Gleichung $6x+2y=6$. Es von den ersten gibt subtrahieren
$$
(k-6)x+(2-2)y=6-6,\qquad\text{also}\qquad (k-6)x=0.
$$
- Wenn $k\ne6$, teilen wir durch $k-6$, also $x=0$, und die zweite Gleichung gibt $y=3$.
- Wenn $k=6$, die erste Gleichung ist $6x+2y=6$, zweimal die zweite. Jedes Paar $(t;3-3t)$ mit $t\in\mathbb R$ erfüllt beides.

Die Determinante $D=k\cdot1-2\cdot3=k-6$ ist genau Null im Fall $k=6$, der als **singulärer Fall** bezeichnet wird; Elimination zeigt, dass es in diesem Fall unendlich viele Lösungen gibt.
:::

:::esempio{titolo="Ein System, das auf einer eingeschränkten Definitionsmenge linear wird"}
In der ersten Reihe von
$$
\begin{cases}
\dfrac{x^2-4}{x-2}+y=7\\
x-y=-1
\end{cases}
$$
$x-2$ ist für $x=2$ gleich Null, also wird $x=2$ vor Vereinfachung ausgeschlossen. Da $x^2-4=(x-2)(x+2)$, für $x\ne2$ ist den Bruch gleich $x+2$ und die erste Gleichung wird $x+2+y=7$, das heißt $x+y=5$. Das Hinzufügen zum anderen gibt $2x=4$, also $x=2$ und $y=3$, und deshalb ist das Kandidatenpaar $(2;3)$. Seine x-Koordinate ist ausgeschlossen, so dass das ursprüngliche System keine Lösung hat.

Die Grafik zeigt die vereinfachten Zeilen $y=5-x$ und $y=x+1$, die sich bei $(2;3)$ treffen, die mit einem offenen Kreis markiert sind, weil die erste Gleichung an diesem Punkt nicht definiert ist.
::grafico{f="5-x;x+1" xmin=-1 xmax=6 ymin=-1 ymax=7 punti="2,3,vuoto" titolo="Der Schnittpunkt der vereinfachten Graphen liegt dort, wo die erste Gleichung nicht definiert ist"}
:::

## Drei Unbekannte und grafische Deutung

::::teorema{#tre-incognite titolo="Elimination in größeren Systemen"}
Eine Lösung eines Systems in $x$, $y$, $z$ ist eine **terna** bestellt $(x;y;z)$, die alle Gleichungen erfüllt. In einem linearen System von drei Gleichungen in drei Unbekannten wird dies erreicht.
1. Ein Buchstabe wird aus zwei Gleichungspaaren eliminiert, zum Beispiel aus der ersten und zweiten und aus der ersten und dritten.
2. Das daraus resultierende System von zwei Gleichungen in zwei Unbekannten wird gelöst.
3. Das letzte Unbekannte wird durch die Substitution in eine der ursprünglichen Gleichungen wiedergefunden.

Am Ende müssen alle ursprünglichen Gleichungen erfüllt sein.

Wenn $x+y+z=9$, $x+y=5$ und $x-y=1$, die erste minus die zweite gibt $z=9-5=4$. Die letzten beiden, addiert, geben $2x=6$, also $x=3$, und dann $y=5-3=2$. Die vollständige Kontrolle gibt $3+2+4=9$, $3+2=5$ und $3-2=1$.

In der Ebene zeigt der Schnitt zweier Geraden die Lösung eines Systems von zwei Gleichungen. Die Grafik zeigt die Zeilen $y=2x+1$ und $y=-x+7$ aus der Vergleichsmethode, die sich an der Stelle $(2;5)$ befinden.

::grafico{f="2*x+1;-x+7" punti="2,5,pieno,P" xmin=-2 xmax=6 ymin=-2 ymax=10 titolo="Die Geraden schneiden sich im Lösungspunkt $(2;5)$"}

:::dimostrazione
Wenn $x$ einen ungleich Nullkoeffizienten in einer der drei Gleichungen hat, wird diese Zeile verwendet, um $x$ von den anderen beiden zu beseitigen, indem ein Vielfaches von jeder von ihnen abgezogen wird. Die Subtraktion dieser Multiples ist reversibel, weil die verwendete Zeile im System bleibt, so dass sich die Lösungen nicht ändern. Die restlichen beiden Bedingungen in $y$ und $z$ sind gelöst, und dann $x$ wird aus der Zeile, die es enthält gefunden. Wenn keine Zeile $x$ enthält, ist diese Variable **free**, das heißt, sie kann jeden realen Wert annehmen, solange die Bedingungen für $y$ und $z$ konsistent sind.
:::
::::

:::esempio{titolo="Dieselbe Unbekannte aus zwei verschiedenen Zeilen eliminieren"}
Von $x+y+z=6$, $x-y+2z=5$ und $x+2y-z=2$ wird die erste Gleichung von den beiden anderen subtrahiert:
$$
\begin{aligned}
(x-y+2z)-(x+y+z)&=5-6,\qquad\text{also}\qquad -2y+z=-1,\\[6pt]
(x+2y-z)-(x+y+z)&=2-6,\qquad\text{also}\qquad y-2z=-4.
\end{aligned}
$$
Die erste neue Gleichung gibt $z=2y-1$. Die Substitution in die zweite gibt $y-2(2y-1)=-4$, das heißt $-3y+2=-4$, also $-3y=-6$, also $y=2$ und $z=2\cdot2-1=3$. Die erhaltene Gleichung ergibt $x=6-2-3=1$. Die Überprüfung der beiden ursprünglichen transformierten Reihen ergibt $1-2+6=5$ und $1+4-3=2$.

Der Graph hat $y$ auf der horizontalen und $z$ auf der vertikalen Achse. Die Zeilen $z=2y-1$ und $z=\dfrac{y+4}{2}$ stellen die beiden reduzierten Gleichungen dar und treffen auf den Punkt $y=2$, $z=3$.
::grafico{f="2*x-1;(x+4)/2" xmin=-1 xmax=5 ymin=-1 ymax=7 nomi="y,z" legenda="z=2y-1;z=(y+4)/2" punti="2,3,pieno,P" titolo="Das reduzierte System liefert zuerst y und z. Dann berechnet man x"}
:::

## Aufgaben mit zwei Angaben

:::osservazione{#problemi titolo="Wahl der Unbekannten und Prüfung der Bedingungen"}
Um ein Problem in ein System zu übersetzen, gehen wir in vier Schritten vor.
1. Jeder beantragten Menge wird ein Buchstabe zugeteilt; der Buchstabe behält die gleiche Bedeutung in allen Gleichungen.
2. Eine Gleichung wird für jede **unabhängige** Tatsache geschrieben, das heißt für jedes Stück Information, das nicht von den anderen folgt.
3. Das System ist gelöst.
4. Die Einschränkungen des Problems werden überprüft.

Zwei Vollpreis-Tickets und ein ermäßigtes Ticket kosten $23$ Euro, während ein Vollpreis und zwei ermäßigte Tickets $19$ Euro kosten. $i$ werden der Preis des vollen Preises und $r$, dass der ermäßigte Ticket gibt $\begin{cases}2i+r=23\\i+2r=19\end{cases}$. Die erste Gleichung gibt $r=23-2i$; Ersetzen in die zweite,
$$
\begin{aligned}
i+2(23-2i)&=19\\[6pt]
i+46-4i&=19\\[6pt]
-3i&=-27\\[6pt]
i&=9,
\end{aligned}
$$
und dann $r=23-18=5$. Das Vollpreisticket kostet $9$ Euro und das ermäßigte Ticket $5$ Euro. Die Substitution erholt sich in beiden Fällen, $18+5=23$ und $9+10=19$.

Eine Anzahl von Personen oder Objekten ist ein ganz nicht negativ; eine Länge ist positiv. Eine algebraische Lösung, die diese Bedingungen verletzt, löst das ursprüngliche Problem nicht. Die Maßeinheiten müssen auch in allen Gleichungen, z. B. in allen Längen in Zentimetern, vor der Systemschrift gleich sein.
:::

:::esempio{titolo="Zwei Tarife mit gleichen Kosten"}
$n$ sind die Anzahl der Lektionen und $C$ die Kosten in Euro. Der erste Preisplan hat eine $12$-Euro-Registrierungsgebühr und kostet $4$ Euro pro Lektion. Die zweite hat eine $3$-Euro-Einschreibegebühr und kostet $7$ Euro pro Lektion. Die beiden Pläne kosten dasselbe, wenn sie den gleichen Wert von $C$ für denselben $n$ angeben.

$$
\begin{cases}
C=12+4n\\
C=3+7n.
\end{cases}
$$

Die beiden Ausdrücke sind mit $12+4n=3+7n$, also $12-3=7n-4n$, d.h. $3n=9$ und $n=3$ gleichgesetzt. Beide Preispläne kosten dann $12+4\cdot3=24$ Euro. Die x-Koordinate an der Kreuzung ist eine nichtnegative Ganzzahl, so dass sie auch als eine Reihe von Lektionen sinnvoll ist.

Im Diagramm ist die Anzahl der Lektionen $n$ auf der horizontalen Achse und die Kosten $C$ auf der vertikalen Achse. Die beiden Geraden beginnen mit den Eintragungsgebühren $12$ und $3$ auf der vertikalen Achse und entsprechen der Nummer $P=(3;24)$.

::grafico{f="12+4*x;3+7*x" legenda="C=12+4n;C=3+7n" nomi="n,C" xmin=-0.5 xmax=6 ymin=-2 ymax=49 punti="0,12;0,3;3,24,pieno,P" segmenti="3,0,3,24;0,24,3,24" titolo="Drei Unterrichtsstunden kosten bei beiden Tarifen 24 Euro"}

:::

:::esempio{titolo="Ein Schnittpunkt zwischen zwei ganzzahligen Stundenzahlen"}
Mit Tarifen $C=11+4n$ und $C=2+8n$ erfordert die Gleichheit $11+4n=2+8n$ $9=4n$ und damit $n=\dfrac94=2{,}25$. Die Gleichungen haben eine Lösung, aber die Anzahl der Lektionen ist eine nichtnegative Ganzzahl, also treten keine gleichen Preise auf.
- Bei $n=2$ sind die Kosten $11+8=19$ und $2+16=18$ Euro, so dass der zweite Plan billiger ist.
- Bei $n=3$ sind die Kosten $11+12=23$ und $2+24=26$ Euro, so dass der erste Plan billiger ist.

Die Grafik zeigt die vier Kosten für die gesamten $2$ und $3$ und mit einem leeren Kreis, den Punkt der Abszisse $2{,}25$, der nicht einer ganzen Anzahl von Lektionen entspricht.
::grafico{f="11+4*x;2+8*x" xmin=0 xmax=4 ymin=0 ymax=35 nomi="n,C" legenda="C=11+4n;C=2+8n" punti="2,19;2,18;3,23;3,26;2.25,20,vuoto" titolo="Bei einer Stundenzahl zwischen zwei und drei wären die Kosten gleich. Zwischen diesen beiden ganzen Zahlen wechselt der günstigere Tarif"}
:::
