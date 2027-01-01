---
titolo: "Exponentialgleichungen und -ungleichungen"
sommario: "Die Funktion a^x und ihre Eigenschaften. So löst du Gleichungen und Ungleichungen, bei denen die Unbekannte im Exponenten steht."
---

## Die Exponentialfunktion

:::definizione{#funzione-esponenziale titolo="Exponentialfunktion"}
Für $a > 0$, $a \neq 1$, **Exponentialfunktion** Basis $a$ mit *alle* $x \in \mathbb{R}$ Zahl $a^{x}$. Eigenschaften:

- $a^{x} > 0$ für jeden $x \in \mathbb{R}$, dann liegt das Diagramm über der Achse $x$; die Linie $y = 0$ ist horizontal assistiert, d.h. das Diagramm nähert sich der Achse $x$, ohne es zu berühren;
- $a^{0} = 1$. Dann geht das Diagramm durch Punkt $(0, 1)$, egal, welcher Basis es ist.
- Die Funktion ist **injektiv**: verschiedene Exponenten liefern verschiedene Potenzen;
- für $a > 1$ ist die Funktion eng **wachsend**, d.h. von $x_1 < x_2$ folgt $a^{x_1} < a^{x_2}$; für $0 < a < 1$ ist sie eng **verringert**, d.h. von $x_1 < x_2$ folgt $a^{x_1} > a^{x_2}$.

Auf diesen beiden Eigenschaften beruhen alle Lösungsmethoden dieses Kapitels. Die Injektivität rechtfertigt den Übergang von den Potenzen zu den Führern in den Gleichungen; die Tatsache, dass die Funktion immer mehr oder immer weniger, d.h. ihre **Monotonie**, ist ein Zeichen für die Ungleichungen.
:::

:::esempio{titolo="Die beiden Grundtypen von Graphen"}
Bei $a = 2$ nimmt die Funktion zu; bei $a = \dfrac{1}{2}$ nimmt sie ab, da $\left(\dfrac{1}{2}\right)^{x} = 2^{-x}$.

::grafico{f="2^x" xmin=-3 xmax=3 ymin=-0.5 ymax=8 asintoti="y=0" titolo="$y = 2^x$ hat eine Basis größer als $1$ und ist streng monoton wachsend"}

::grafico{f="0.5^x" xmin=-3 xmax=3 ymin=-0.5 ymax=8 asintoti="y=0" titolo="$y = \left(\dfrac{1}{2}\right)^x$ hat eine Basis zwischen $0$ und $1$ und ist streng monoton fallend"}
:::

:::attenzione
Die Basis $a = 1$ ist von der Definition ausgeschlossen, da $1^{x} = 1$ pro $x \in \mathbb{R}$. Die konstante Funktion $1^{x}$ ist nicht inspiziert, zum Beispiel $1^{2} = 1^{5}$ mit $2 \neq 5$, so dass aus der Gleichheit von zwei Grundmächten $1$ nicht zu den Exponenten zurück.

Negative Basen sind ausgeschlossen, weil die Potenz nicht für jeden reellen Exponent definiert ist. Zum Beispiel mit $a = -4$ und $x = \dfrac{1}{2}$ Sie würden $(-4)^{\frac{1}{2}} = \sqrt{-4}$, das ist keine reelle Zahl.
:::

:::osservazione
Sia $a$ und $b$ zwei Basen mit $0 < a < b$. Da $\dfrac{b^{x}}{a^{x}} = \left(\dfrac{b}{a}\right)^{x}$ und $\dfrac{b}{a}$ über $1$ liegen, ist der Quotient $1$ pro $x > 0$ und unter $1$ pro $x < 0$. Also $a^{x} < b^{x}$ mal $x > 0$, während $a^{x} > b^{x}$ mal $x < 0$. Zum Beispiel $2^{2} = 4 < 9 = 3^{2}$, während $2^{-1} = \dfrac{1}{2} > \dfrac{1}{3} = 3^{-1}$. Bei diesem Vergleich werden zwei Potenzen mit demselben Exponenten bestellt, ohne sie zu berechnen.

::grafico{f="2^x;3^x" xmin=-3 xmax=2.5 ymin=-1 ymax=10 punti="0,1,pieno;2,4,pieno;2,9,pieno" segmenti="2,0,2,9" legenda="y = 2^x;y = 3^x" titolo="Für $x > 0$ liegt der Graph von $y = 3^{x}$ oberhalb des Graphen von $y = 2^{x}$, für $x < 0$ darunter. Bei $x = 2$ sind die beiden Funktionswerte $4$ und $9$"}
:::

## Die Potenzgesetze

:::teorema{#regole-delle-potenze titolo="Potenzgesetze"}
Für $a > 0$ und $x, y \in \mathbb{R}$:
$$
a^{x} \, a^{y} = a^{x+y}, \qquad
\frac{a^{x}}{a^{y}} = a^{x-y}, \qquad
(a^{x})^{y} = a^{xy}, \qquad
a^{-x} = \frac{1}{a^{x}} .
$$
Sie dienen dazu, die beiden Seiten einer Gleichung oder einer Ungleichung als **Machten der gleichen Basis zu umschreiben**. Zum Beispiel $8^{x} = (2^{3})^{x} = 2^{3x}$ und $\dfrac{1}{9} = 3^{-2}$.
:::

:::teorema{#base-reciproca titolo="Potenzen mit dem Kehrwert als Basis"}
Für $a > 0$ und $x \in \mathbb{R}$:
$$
\left(\frac{1}{a}\right)^{x} = a^{-x} .
$$
Gleichheit folgt der Regel der Potenz, da $\dfrac{1}{a} = a^{-1}$ und damit $\left(a^{-1}\right)^{x} = a^{-x}$. Der Wert von $\left(\dfrac{1}{a}\right)^{x}$ in Punkt $x$ entspricht dem Wert von $a^{x}$ in Punkt $-x$, so dass die beiden Diagramme symmetrisch zur Achse $y$ sind. Die Regel dient dazu, eine Grundleistung zwischen $0$ und $1$ als Grundleistung über $1$ umzuschreiben. Zum Beispiel wird die Ungleichung $\left(\dfrac{1}{2}\right)^{x} > 8$ umgeschrieben $2^{-x} > 2^{3}$; die Basis $2$ ist größer als $1$, also $-x > 3$ und $x < -3$.
:::

:::esempio{titolo="Eine Potenz ausklammern"}
$$
\begin{aligned}
2^{x+2} - 2^{x} = 24 &\iff 4 \cdot 2^{x} - 2^{x} = 24 \\[6pt]
&\iff 3 \cdot 2^{x} = 24 \\[6pt]
&\iff 2^{x} = 8 = 2^{3} \\[6pt]
&\iff x = 3
\end{aligned}
$$
Für die Regel des Produkts von Potenzen $2^{x+2} = 2^{2} \cdot 2^{x} = 4 \cdot 2^{x}$ enthalten die beiden Terme den gleichen Faktor $2^{x}$ und sammeln sich. Die Gleichung reduziert sich somit auf die Form $2^{x} = 8$, die durch die Gleichheit der Potenzen mit der gleichen Basis gelöst wird.
:::

:::attenzione
Die Regeln der Potenzen betreffen Produkte, Quotienten und Potenzen. Die Summe $2^{x} + 2^{x}$ ist $2 \cdot 2^{x} = 2^{x+1}$ wert und unterscheidet sich von $2^{2x}$. Für $x = 2$ zum Beispiel, es hat $2^{2} + 2^{2} = 8 = 2^{3}$, während $2^{2 \cdot 2} = 16$.

Ebenso ist $(a^{x})^{2} = a^{2x}$ anders als $a^{x^{2}}$. Für $a = 2$ und $x = 3$ zum Beispiel, es hat $(2^{3})^{2} = 64$ und $2^{3^{2}} = 2^{9} = 512$.
:::

## Gleichungen mit gleicher Basis

:::teorema{#stessa-base titolo="Gleichheit von Potenzen mit gleicher Basis"}
Für $a > 0$, $a \neq 1$:
$$
a^{A} = a^{B} \iff A = B .
$$
Wenn $A = B$ Die beiden Potenzen stimmen überein; umgekehrt, da die Exponentialfunktion ist **injektiv**, von $a^{A} = a^{B}$ folgt $A = B$. Die Gleichung für die Exponenten ist eine algebraische Gleichung und löst sich mit den üblichen Methoden.
:::

:::esempio
$$
2^{x+1} = 16 \iff 2^{x+1} = 2^{4} \iff x + 1 = 4 \iff x = 3
$$
Die Zahl $16$ wurde als Potenz von $2$ neu geschrieben, also die Gleichheit der Potenzen **gleich** zur Gleichheit der Exponenten.
:::

:::esempio{titolo="Quadratischer Exponent"}
$$
\begin{aligned}
2^{x^{2} - 3x} = \frac{1}{4} &\iff 2^{x^{2} - 3x} = 2^{-2} \\[6pt]
&\iff x^{2} - 3x + 2 = 0 \\[6pt]
&\iff x = 1 \ \text{oder} \ x = 2
\end{aligned}
$$
Die Zahl $\dfrac{1}{4}$ wird $2^{-2}$ geschrieben, so dass die Gleichheit der Exponenten die quadratische Gleichung $x^{2} - 3x = -2$ gibt. Wenn die rechte Seite $1 = a^{0}$ beträgt, entspricht die Gleichung $a^{A} = 1$ $A = 0$. Zum Beispiel entspricht $5^{x^{2} - 4} = 1$ $x^{2} - 4 = 0$, die Lösungen $x = -2$ und $x = 2$ hat.
:::

## Gleichungen durch Logarithmieren lösen

:::teorema{#esponenziale-uguale-k titolo="Exponentialgleichung mit einer Konstanten auf der rechten Seite"}
Für $a > 0$, $a \neq 1$ und $k > 0$:
$$
a^{A} = k \iff A = \log_a k .
$$
Der Logarithmus $\log_a k$ ist definitionsgemäß der **Exponent**, mit dem man $a$ potenzieren muss, um $k$ zu erhalten. Daher gilt $k = a^{\log_a k}$ und die Gleichung lässt sich als $a^{A} = a^{\log_a k}$ schreiben. Der Vergleich der Exponenten bei gleicher Basis ergibt $A = \log_a k$. Diese Methode ist nützlich, wenn sich $k$ *nicht* ohne Weiteres als Potenz von $a$ mit rationalem Exponenten schreiben lässt.

::grafico{f="3^x;5;-2" xmin=-3 xmax=3 ymin=-2.5 ymax=8 punti="1.465,5,pieno" segmenti="1.465,0,1.465,5" etichette="1.6,1.2,x = log₃ 5" titolo="Die Gerade $y = 5$ schneidet den Graphen von $y = 3^{x}$ in genau einem Punkt mit der Abszisse $\log_3 5$. Die rote Gerade $y = -2$ schneidet ihn nicht"}
:::

:::esempio
$$
3^{x} = 5 \iff x = \log_3 5, \qquad
2^{x-1} = 7 \iff x - 1 = \log_2 7 \iff x = 1 + \log_2 7
$$
Im zweiten Fall gibt der Logarithmus den Wert der *ganz* Exponent $x - 1$, dann wird die Lösung durch Lösung der Gleichung ersten Grades erreicht $x - 1 = \log_2 7$.
:::

:::attenzione
Die Gleichung $a^{x} = k$ mit $k \leq 0$ **hat keine Lösung**, weil $a^{x} > 0$ für alle $x \in \mathbb{R}$. Zum Beispiel $2^{x} = -4$ und $5^{x} = 0$ keine Lösungen: eine positive Grundleistung ist nicht *nie* Nein, nichts.
:::

::::teorema{#basi-diverse titolo="Gleichungen mit verschiedenen Basen"}
Für $a > 0$, $a \neq 1$ und $b > 0$:
$$
a^{A} = b^{B} \iff A = B \log_a b .
$$
Das Theorem gilt, wenn die beiden Grundlagen nicht mit den Regeln der Potenzen, wie $2$ und $3$, auf die gleiche Grundlage zurückführen. Nach dem Wechsel zu den Exponenten ist die Gleichung algebraisch und enthält die Zahl $\log_a b$ als Koeffizienten.

:::dimostrazione
Die Idee ist, $b$ als Potenz von $a$ zu schreiben. Da $b > 0$, per Definition von Logarithmus $b = a^{\log_a b}$. Für die Potenzregel $b^{B} = \left(a^{\log_a b}\right)^{B} = a^{B \log_a b}$ wird die Gleichung zu $a^{A} = a^{B \log_a b}$. Für die Gleichheit der Potenzen mit der gleichen Basis, das ist $A = B \log_a b$.
:::
::::

:::esempio
$$
\begin{aligned}
2^{x} = 3^{x-1} &\iff x = (x - 1) \log_2 3 \\[6pt]
&\iff x \log_2 3 - x = \log_2 3 \\[6pt]
&\iff x = \frac{\log_2 3}{\log_2 3 - 1}
\end{aligned}
$$
Das Theorem gilt mit $a = 2$ und $b = 3$. Die rechte Seite entwickelt man $x = x \log_2 3 - \log_2 3$; die Terme mit $x$ auf das gleiche Mitglied zu bekommen, ergibt $x \log_2 3 - x = \log_2 3$, d.h. $x\,(\log_2 3 - 1) = \log_2 3$. Da $3 > 2$, es ist $\log_2 3 > 1$, so dass der Koeffizient $\log_2 3 - 1$ ist anders als Null und die Teilung ist rechtmäßig. Mit $\log_2 3 \approx 1{,}585$ ist die Lösung etwa $2{,}71$ wert.

::grafico{f="2^x;3^(x-1)" xmin=-2 xmax=4 ymin=-1 ymax=12 punti="2.71,6.541,pieno" segmenti="2.71,0,2.71,6.541" legenda="y = 2^x;y = 3^{x-1}" titolo="Die Graphen von $y = 2^{x}$ und $y = 3^{x - 1}$ schneiden sich in genau einem Punkt mit der Abszisse $\dfrac{\log_2 3}{\log_2 3 - 1}$"}
:::

## Gleichungen durch Substitution lösen

:::teorema{#sostituzione-esponenziale titolo="Substitutionsverfahren"}
Wenn in der Gleichung $a^{2x} = (a^{x})^{2}$ und $a^{x}$ erscheinen, verwandelt die Substitution $t = a^{x}$ sie in eine algebraische Gleichung in $t$. Da $a^{x} > 0$ für jeden $x$ neuen Bekannten die Bedingung $t > 0$ unterliegt, werden Lösungen mit $t \leq 0$ **verworfen**. Für jeden akzeptablen Wert von $t$ löst sich die Gleichung $a^{x} = t$ durch die Gleichheit der Potenzen mit derselben Basis oder mit dem Logarithmus.
:::

:::esempio
$$
9^{x} - 4 \cdot 3^{x} + 3 = 0
$$
Da $9^{x} = (3^{x})^{2}$, mit der Substitution $t = 3^{x}$, $t > 0$, die Gleichung $t^{2} - 4t + 3 = 0$ wird, mit Lösungen $t = 1$ und $t = 3$, beide positiv und damit **akzeptierbar**. Von $3^{x} = 1 = 3^{0}$ folgt $x = 0$; von $3^{x} = 3$ folgt $x = 1$.
:::

:::osservazione
Eine Gleichung, in der $a^{2x}$, $(ab)^{x}$ und $b^{2x}$ mit $a, b > 0$ erscheinen, wird durch die Division beider Seiten durch $b^{2x}$ ersetzt, was positiv ist. Zum Beispiel teilt sich in $4^{x} + 6^{x} = 2 \cdot 9^{x}$ durch $9^{x}$. Da $\dfrac{4^{x}}{9^{x}} = \left(\dfrac{2}{3}\right)^{2x}$ und $\dfrac{6^{x}}{9^{x}} = \left(\dfrac{2}{3}\right)^{x}$ mit $t = \left(\dfrac{2}{3}\right)^{x}$, $t > 0$ erhalten wir $t^{2} + t - 2 = 0$. Die Lösung ist $t = 1$ und $t = -2$; die zweite ist negativ und muss verworfen werden, so dass $\left(\dfrac{2}{3}\right)^{x} = 1$ und $x = 0$.
:::

:::attenzione
Eine negative Lösung der Gleichung in $t$ gibt keine Lösungen in $x$. In $4^{x} - 2^{x} - 2 = 0$ gibt Substitution $t = 2^{x}$ $t^{2} - t - 2 = 0$ mit Lösungen $t = 2$ und $t = -1$. Die Gleichung $2^{x} = -1$ hat keine Lösungen, und das Schreiben $x = \log_2 (-1)$ Es ist bedeutungslos, weil der Logarithmus nur für positive Argumente definiert ist. Die einzige Lösung ist daher $x = 1$, datiert von $2^{x} = 2$.
:::

## Exponentialungleichungen

::::teorema{#disequazioni-esponenziali titolo="Ungleichungen mit gleicher Basis"}
Für $a > 0$, $a \neq 1$:

- wenn $a > 1$, dann $a^{A} > a^{B} \iff A > B$: Vers **hält**, weil die Exponentialfunktion der Basis $a$ stark zunimmt;
- wenn $0 < a < 1$, dann $a^{A} > a^{B} \iff A < B$: **kehrt sich die Ungleichungsrichtung um**, weil die Funktion streng monoton fällt.

Die gleichen Regeln gelten für die Symbole $\geq$, $<$, $\leq$. Eine Ungleichung des Typs $a^{A} > k$ mit $k > 0$ wird auf diese Form zurückgesetzt, indem $k$ als $a$ Potenz, möglicherweise mit dem Logarithmus, geschrieben wird: $k = a^{\log_a k}$. Wenn Sie $k \leq 0$, da $a^{A} > 0$, die Ungleichung $a^{A} > k$ wird durch *alle* $x$ wobei $A$ wird definiert und die Ungleichung $a^{A} < k$ **hat keine Lösung**.

::grafico{f="2^x;0.5^x" xmin=-3 xmax=3 ymin=-0.5 ymax=8 punti="0,1,pieno" titolo="Die Funktion $y = 2^{x}$ steigt, die gestrichelt gezeichnete Funktion $y = \left(\dfrac{1}{2}\right)^{x}$ fällt. Beide Graphen verlaufen durch $(0, 1)$"}

:::dimostrazione
Der Fall $a > 1$ ist zuerst aufgetreten. Wenn $A > B$, dann $a^{A} > a^{B}$, weil die Funktion ist eng gewachsen. Im Gegenteil, sowohl $a^{A} > a^{B}$ und wird als absurd $A \leq B$ angenommen. Wenn $A = B$ beide Potenzen gleich sind, und wenn $A < B$ für das Wachstum $a^{A} < a^{B}$ ist, in beiden Fällen $a^{A} \leq a^{B}$, gegen die Voraussetzung. Also gilt $A > B$.

Für $0 < a < 1$ stellt sich $b = \dfrac{1}{a}$, das ist größer als $1$. Für die Potenzgesetz auf gegenseitiger Basis $a^{A} = b^{-A}$ und $a^{B} = b^{-B}$ entspricht $a^{A} > a^{B}$ $b^{-A} > b^{-B}$. Für den Fall, der bereits bewiesen hat, entspricht diese Ungleichung $-A > -B$, das heißt $A < B$.
:::
::::

:::esempio{titolo="Basis größer als 1"}
$$
3^{2x-1} < 27 \iff 3^{2x-1} < 3^{3} \iff 2x - 1 < 3 \iff x < 2
$$
Die Basis $3$ ist größer als $1$, dann die Verse **hält sich** beim Übergang zu den Exponenten.
:::

:::esempio{titolo="Basis zwischen 0 und 1"}
$$
\left(\frac{1}{2}\right)^{x} > 8 \iff \left(\frac{1}{2}\right)^{x} > \left(\frac{1}{2}\right)^{-3} \iff x < -3
$$
Da $8 = 2^{3} = \left(\dfrac{1}{2}\right)^{-3}$ und $\dfrac{1}{2}$ zwischen $0$ und $1$ liegen, ist die Umstellung auf **umgedreht**.

::grafico{f="0.5^x;8" xmin=-5 xmax=2 ymin=-2 ymax=18 area="0.5^x;8;-5;-3" punti="-3,8,vuoto" titolo="Der Graph von $y = \left(\dfrac{1}{2}\right)^{x}$ liegt oberhalb der Geraden $y = 8$, wenn $x < -3$ gilt"}
:::

:::esempio{titolo="Die rechte Seite ist keine Potenz der gegebenen Basis"}
$$
3^{x} > 5 \iff 3^{x} > 3^{\log_3 5} \iff x > \log_3 5
$$
$$
\left(\frac{1}{2}\right)^{x} \leq 3 \iff 2^{-x} \leq 2^{\log_2 3} \iff -x \leq \log_2 3 \iff x \geq -\log_2 3
$$
Im ersten Fall $5 = 3^{\log_3 5}$ und die Basis $3$ ist größer als $1$, so dass die Ungleichungsrichtung erhalten bleibt. Im zweiten Fall wird die Potenz mit der gegenseitigen Basis $2$ über $1$ neu geschrieben, und die Ungleichungsrichtung wird bei der Umstellung auf die Exponenten beibehalten; von der Ungleichung $-x \leq \log_2 3$ wird dann $x \geq -\log_2 3$ erreicht, weil bei der Multiplikation durch $-1$ die Versen umgekehrt wird.
:::

## Ungleichungen durch Substitution lösen

:::osservazione
In einer Ungleichung wird die Substitution $t = a^{x}$ wie in den Gleichungen unter der gleichen Bedingung $t > 0$ verwendet: Die Lösungsmenge der Ungleichung $t$ ist zu **durchtrennt**mit $t > 0$*vor* zur Variable $x$ zurückzugehen. Jede Bedingung, die auf $t$ erreicht wird, führt dann zu einer exponentiellen Entkopplung mit der gleichen Basis.
:::

:::esempio
$$
4^{x} - 3 \cdot 2^{x} + 2 > 0
$$
Mit $t = 2^{x}$, $t > 0$, wird die Ungleichung zu $t^{2} - 3t + 2 > 0$. Trinom hat Wurzeln $1$ und $2$ und ist positiv außerhalb der Wurzeln, so dass die Ungleichung für $t < 1$ oder $t > 2$ erfüllt ist; der Schnitt mit $t > 0$ gibt $0 < t < 1$ oder $t > 2$. Von $0 < 2^{x} < 1 = 2^{0}$ folgt $x < 0$, da die Basis $2$ größer ist als $1$; von $2^{x} > 2$ folgt $x > 1$. Die Lösungen sind entweder $x < 0$ oder $x > 1$.

::grafico{f="4^x-3*2^x+2" xmin=-4 xmax=2 ymin=-1 ymax=4 asintoti="y=2" punti="0,0,vuoto;1,0,vuoto" titolo="Die Funktion $y = 4^{x} - 3 \cdot 2^{x} + 2$ ist für $x < 0$ und $x > 1$ positiv. Die rote Gerade $y = 2$ ist ihre waagerechte Asymptote"}
:::

:::esempio{titolo="Bruchungleichung"}
$$
\frac{3^{x} - 9}{3^{x} - 1} < 0
$$
Der Nenner wird für $3^{x} = 1$, d. h. für $x = 0$, gestrichen, was ausgeschlossen werden sollte. Der Zähler ist positiv für $3^{x} > 9 = 3^{2}$, d.h. für $x > 2$, und der Nenner positiv für $3^{x} > 1$, d.h. $x > 0$. Der Bruch ist negativ, wo Zähler und Nenner gegensätzliche Zeichen haben, so dass die Lösungen $0 < x < 2$ sind.

::grafico{f="(3^x-9)/(3^x-1)" xmin=-4 xmax=4 ymin=-8 ymax=14 asintoti="x=0;y=1;y=9" punti="2,0,vuoto" titolo="Die Funktion $y = \dfrac{3^{x} - 9}{3^{x} - 1}$ ist für $0 < x < 2$ negativ. Die Geraden $x = 0$, $y = 1$ und $y = 9$ sind ihre Asymptoten"}
:::
