---
titolo: "Komplexe Zahlen"
sommario: "Komplexe Zahlen, Rechnen in algebraischer, trigonometrischer und exponentieller Form und Darstellung in der Gaußschen Zahlenebene. Wir berechnen Potenzen und Wurzeln mit der Formel von de Moivre und lösen quadratische Gleichungen mit negativer Diskriminante."
---

## Imaginäre Einheit und algebraische Form

:::definizione{#unita-immaginaria titolo="Imaginäre Einheit"}
Die Gleichung $x^2 + 1 = 0$ hat keine reellen Lösungen. Das Quadrat einer reellen Zahl ist nämlich nie negativ, und somit gilt $x^2 + 1 \geq 1$. Um solche Gleichungen zu lösen, führen wir eine neue Zahl ein, die nicht reell ist. Als **imaginäre Einheit** bezeichnet man die Zahl $i$, für die gilt
$$
i^2 = -1 .
$$
Mit dieser Zahl hat die Gleichung $x^2 + 1 = 0$ die Lösung $x = i$ und auch die Lösung $x = -i$, weil $(-i)^2 = (-1)^2 \cdot i^2 = -1$. Ähnlich hat die Gleichung $x^2 = -9$ Lösungen $3i$ und $-3i$, weil $(3i)^2 = 9i^2 = -9$.
:::

:::definizione{#forma-algebrica titolo="Komplex in algebraischer Form"}
Eine **Komplexnummer** ist ein Ausdruck des Typs
$$
z = a + bi ,
\qquad
\text{mit } a, b \in \mathbb{R} .
$$
Die reelle Zahl $a$ wird **Echter Teil**von $z$ genannt und mit $\operatorname{Re} z$ angegeben; die reelle Zahl $b$ wird**Eigentumsteil** und $\operatorname{Im} z$ angegeben. Das Schreiben $a + bi$ wird **Algebra-Form** von $z$ genannt, und die Menge der komplexen Zahlen wird mit $\mathbb{C}$ angegeben.

$z = 4 - 3i$ hat zum Beispiel $\operatorname{Re} z = 4$ und $\operatorname{Im} z = -3$. Der Imaginärteil ist der Koeffizient von $i$, also die reelle Zahl $-3$, ohne die $i$.

- Wenn $b = 0$, die Zahl $z = a$ real ist. Somit ist jede reelle Zahl auch eine komplexe Zahl, und $\mathbb{R}$ ist in $\mathbb{C}$ enthalten.
- Wenn $a = 0$ und $b \neq 0$ Zahl $z = bi$ Es heißt: **rein imaginäre Zahl**, wie $5i$ oder $-\dfrac{i}{2}$.
:::

:::definizione{#uguaglianza titolo="Gleichheit zweier komplexer Zahlen"}
Zwei komplexe Zahlen sind gleich, wenn sie den gleichen realen Teil und den gleichen Imaginärteil haben:
$$
a + bi = c + di
\iff
\begin{cases}
a = c \\[4pt]
b = d
\end{cases}
$$
Eine Gleichheit zwischen komplexen Zahlen entspricht also zwei Gleichheiten zwischen reellen Zahlen und kann verwendet werden, um zwei echte Unbekannte zu finden. Die Gleichheit $(x - 1) + 6i = 3 + 2y\,i$, mit $x$ und $y$ real, entspricht beispielsweise dem System
$$
\begin{cases}
x - 1 = 3 \\
6 = 2y
\end{cases}
$$
$x = 4$ und $y = 3$. Insbesondere $a + bi = 0$, wenn und nur wenn $a = 0$ und $b = 0$.
:::

:::attenzione
Die komplexen Zahlen sind nicht definiert eine Ordnung kompatibel mit den Operationen, und die Schriften als $i > 0$ oder $2 + i < 3$ Sie haben keine Bedeutung. Wenn es $i > 0$ wert wäre, würde die Multiplikation mit der positiven Zahl $i$ $i \cdot i > 0$, das heißt $-1 > 0$, die falsch ist, und wenn sie $i < 0$ wert wäre, dann $-i > 0$ und, wenn sie mit $-i$ multipliziert wird, $(-i)^2 > 0$, das heißt, noch $-1 > 0$. Die Ungleichungen sind also nur zwischen reellen Zahlen, wie z. B. realen Teilen, Imaginärteilen und Modulen, zu sehen.
:::

## Rechenoperationen in algebraischer Form

:::teorema{#somma-prodotto titolo="Summe, Differenz und Produkt"}
Arithmetik mit komplexen Zahlen folgt den Regeln der Algebra: behandeln $i$ als Variable und ersetzen $i^2$ durch $-1$, wenn es auftritt. Für $z = a + bi$ und $w = c + di$ erhält man
$$
\begin{aligned}
z + w &= (a + c) + (b + d)\,i , \\[6pt]
z - w &= (a - c) + (b - d)\,i , \\[6pt]
z \cdot w &= (ac - bd) + (ad + bc)\,i .
\end{aligned}
$$
Die Produktformel folgt aus der Vertriebseigenschaft: $(a + bi)(c + di) = ac + adi + bci + bd\,i^2$, und seit $i^2 = -1$ wird der Term $bd\,i^2$ $-bd$. Zum Beispiel
$$
(2 + 3i)(1 - 2i) = 2 - 4i + 3i - 6i^2 = 2 - i + 6 = 8 - i .
$$
Die so definierten Operationen haben die gleichen Eigenschaften wie die Arithmetik mit reellen Zahlen (die komutativen, assoziativen und distributiven Eigenschaften), so dass die bekannten Produktidentitäten auch halten. Zum Beispiel $(1 + i)^2 = 1 + 2i + i^2 = 2i$ und $(3 + i)(3 - i) = 9 - i^2 = 10$.
:::

:::teorema{#potenze-di-i titolo="Potenzen der imaginären Einheit"}
Die Potenzen von $i$ mit natürlichen Zahlen exponents wiederholen sich in Zyklen von vier:
$$
i^0 = 1 ,
\qquad
i^1 = i ,
\qquad
i^2 = -1 ,
\qquad
i^3 = i^2 \cdot i = -i ,
\qquad
i^4 = i^2 \cdot i^2 = 1 .
$$
Da $i^4 = 1$ für jeden natürlichen $n$ ist $i^{n + 4} = i^n \cdot i^4 = i^n$. Um $i^n$ zu berechnen, teilt sich dann $n$ durch $4$: Wenn $r$ ist der Rest, dann $i^n = i^r$. Zum Beispiel $27 = 4 \cdot 6 + 3$, also $i^{27} = i^3 = -i$; $2026 = 4 \cdot 506 + 2$, also $i^{2026} = i^2 = -1$.
:::

:::esempio{titolo="Dritte Potenz eines Binoms"}
Wir berechnen $(2 - i)^3$ mit der Formel für den Würfel eines Binomial, $(a - b)^3 = a^3 - 3a^2 b + 3ab^2 - b^3$:
$$
\begin{aligned}
(2 - i)^3 &= 8 - 3 \cdot 4 \cdot i + 3 \cdot 2 \cdot i^2 - i^3 \\[6pt]
&= 8 - 12i - 6 + i \\[6pt]
&= 2 - 11i .
\end{aligned}
$$
Der zweite Schritt benutzt $i^2 = -1$ und $i^3 = -i$, also $-i^3 = i$.
:::

## Konjugiert komplexe Zahl und Quotient

:::definizione{#coniugato titolo="Komplexe konjugierte Zahl"}
Das **Konjugat** von $z = a + bi$ ist die Zahl mit dem gleichen realen Teil und dem entgegengesetzten Imaginärteil:
$$
\bar z = a - bi .
$$
Das Konjugat von $3 + 2i$ ist $3 - 2i$, das Konjugat von $-5i$ ist $5i$, und das Konjugat einer reellen Zahl ist die Zahl selbst. Eine komplexe Zahl durch ihre Konjugat zu multiplizieren, gibt eine reelle Zahl, weshalb wir das Konjugat verwenden, um Quotiente zu berechnen.
:::

::::teorema{#proprieta-coniugato titolo="Eigenschaften des Konjunktivums"}
Für alle $z = a + bi$ und alle $w$ im Jahr $\mathbb{C}$ gelten folgende Identitäten:
$$
z + \bar z = 2a ,
\qquad
z \cdot \bar z = a^2 + b^2 ,
\qquad
\overline{z + w} = \bar z + \bar w ,
\qquad
\overline{z \cdot w} = \bar z \cdot \bar w .
$$
Die ersten beiden Parabeln sagen, dass die Summe und das Produkt einer komplexen Zahl für seinen Konjugat Zahlen sind **real**; insbesondere ist das Produkt positiv, wenn $z \neq 0$. Für $z = 3 + 2i$ hat man $z + \bar z = 6$ und $z \cdot \bar z = 9 + 4 = 13$. Die beiden letzten Parabeln sagen, dass das Konjugieren einer Summe oder eines Produktes durch Vermischung der einzelnen Terme berechnet wird und dass die Gleichungen real sind.

:::dimostrazione
Die ersten beiden Identitäten folgen der direkten Berechnung. Die Summe ist $(a + bi) + (a - bi) = 2a$. Für das Produkt verwenden wir den Unterschied der Quadrate Identität:
$$
(a + bi)(a - bi) = a^2 - b^2 i^2 = a^2 + b^2 .
$$
Für die dritte Identität, let $w = c + di$. Die Summe $z + w$ ist $(a + c) + (b + d)\,i$, also ist ihr Konjugat $(a + c) - (b + d)\,i$, was $\bar z + \bar w = (a - bi) + (c - di)$ entspricht. Für die vierte Identität, vergleichen Sie die beiden Seiten. Das Produkt $z w$ ist $(ac - bd) + (ad + bc)\,i$, also ist sein Konjugat $(ac - bd) - (ad + bc)\,i$. Andererseits
$$
\bar z \cdot \bar w = (a - bi)(c - di) = ac - adi - bci + bd\,i^2 = (ac - bd) - (ad + bc)\,i ,
$$
die mit $\overline{z w}$ zusammenfällt.
:::
::::

:::teorema{#quoziente titolo="Quotient und Quotient"}
Angenommen, $w = c + di$ ist anders als $0$. Um den Quotient $\dfrac{z}{w}$ zu berechnen, multiplizieren Sie den Zähler und Nenner mit dem Konjugat des Nenners. Der Nenner wird $w \bar w = c^2 + d^2$, eine positive reelle Zahl, und damit
$$
\frac{z}{w} = \frac{z \cdot \bar w}{c^2 + d^2} ,
\qquad
\frac{1}{w} = \frac{\bar w}{c^2 + d^2} = \frac{c}{c^2 + d^2} - \frac{d}{c^2 + d^2}\,i .
$$
Dies gibt dem Quotient in algebraischer Form, mit separaten realen und Imaginärteilen. Zum Beispiel
$$
\frac{3 + i}{1 - i} = \frac{(3 + i)(1 + i)}{(1 - i)(1 + i)} = \frac{3 + 3i + i + i^2}{1 + 1} = \frac{2 + 4i}{2} = 1 + 2i .
$$
Insbesondere $\dfrac{1}{i} = \dfrac{-i}{1} = -i$, weil die Konjugat $i$ $-i$ und $i \cdot (-i) = 1$.
:::

:::attenzione
Das Produkt $z \cdot \bar z$ unterscheidet sich von dem Quadrat $z^2$. Für $z = 3 + 4i$ haben wir $z \cdot \bar z = 9 + 16 = 25$, während
$$
z^2 = 9 + 24i + 16i^2 = -7 + 24i ,
$$
Das ist keine reelle Zahl. Der Nenner eines Quotienten wird nur dann real, wenn wir mit dem *Konjugat* multiplizieren.
:::

:::esempio{titolo="Eine Gleichung erster Stufe"}
Gleichung $(2 + i)\,z = 1 + 3i$ wird gelöst. Der Koeffizient $2 + i$ unterscheidet sich von $0$, so dass wir beide Seiten durch $2 + i$ teilen:
$$
z = \frac{1 + 3i}{2 + i} = \frac{(1 + 3i)(2 - i)}{(2 + i)(2 - i)} = \frac{2 - i + 6i - 3i^2}{4 + 1} = \frac{5 + 5i}{5} = 1 + i .
$$
So werden lineare Gleichungen durch die gleichen Regeln wie in $\mathbb{R}$ gelöst, indem man das Konjugat benutzt, um den Quotient zu berechnen.
:::

## Gaußsche Zahlenebene und Betrag

:::definizione{#piano-di-gauss titolo="Gaußsche Zahlenebene"}
Eine komplexe Zahl $z = a + bi$ wird durch das Paar der reellen Zahlen $(a, b)$ identifiziert. Es kann daher durch den Punkt $P(a, b)$ in einer kartesischen Ebene dargestellt werden, in der die $x$-Achse die **reelle Achse**und die $y$-Achse die**imaginäre Achse** genannt wird. Diese Ebene wird als **komplexe Ebene** bezeichnet. Die Zahl $z$ kann auch durch den Vektor vom Ursprung $O$ bis zum Punkt $P$ dargestellt werden.

Die reellen Zahlen liegen auf der königlichen Achse und die reinen imaginären auf der imaginären Achse. Der Konjugat $\bar z = a - bi$ entspricht dem Punkt $(a, -b)$, der die Symmetrie von $P$ zur reellen Achse darstellt; der Gegensatz ist $-z$ zu $(-a, -b)$, der symmetrische Wert von $P$ zum Ursprung.

::grafico{vettori="0,0,3,2,3 + 2i;0,0,3,-2,3 − 2i;0,0,-3,-2,−3 − 2i" punti="3,2,pieno;3,-2,pieno;-3,-2,pieno" segmenti="3,2,3,0;3,2,0,2" xmin=-4 xmax=5 ymin=-3 ymax=3 uguale=1 nomi="Re,Im" titolo="In der Gaußschen Zahlenebene entspricht $z = 3 + 2i$ dem Punkt $(3, 2)$. Die konjugierte Zahl $\bar z = 3 - 2i$ ist sein Spiegelbild an der reellen Achse und die Gegenzahl $-z = -3 - 2i$ sein Spiegelbild am Ursprung"}

:::

:::teorema{#somma-vettori titolo="Summe und Regel des Parallelogramms"}
In der Summe $z + w$ werden die reellen und die Imaginärteile, d. h. die Komponenten der beiden Vektoren, getrennt addiert. Der Vektor, der $z + w$ darstellt, ist die Summe der Vektoren, die $z$ und $w$ darstellen und mit der **Regel des Parallelogramms** gebaut werden: die Diagonale des Parallelogramms, das die beiden Vektoren auf beiden Seiten hat. Zum Beispiel mit $z = 1 + 2i$ und $w = 3 + i$ es gilt $z + w = 4 + 3i$, und die Punkte $O$, $(1, 2)$, $(4, 3)$, $(3, 1)$ Die Spitze eines Parallelogramms. Ebenso ist es $z - w$ der Vektor, der von $w$ bis $z$ reicht.

::grafico{vettori="0,0,1,2,z;0,0,3,1,w;0,0,4,3,z + w" segmenti="1,2,4,3;3,1,4,3" punti="4,3,pieno" xmin=-1 xmax=5 ymin=-1 ymax=4 uguale=1 nomi="Re,Im" titolo="Die Summe von $z = 1 + 2i$ und $w = 3 + i$ ist die Diagonale $z + w = 4 + 3i$ des von den Vektoren $z$ und $w$ aufgespannten Parallelogramms"}

:::

:::definizione{#modulo titolo="Betrag einer komplexen Zahl"}
**Modul** von $z = a + bi$ ist der Abstand von $(a, b)$ vom Ursprung, d. h. die Länge des Vektors, der $z$ darstellt. Bei dem Satz des Pythagoras
$$
|z| = \sqrt{a^2 + b^2} .
$$
Der Betrag ist eine echte nicht-negative Zahl, und es ist $0$ nur für $z = 0$. Zum Beispiel $|3 - 4i| = \sqrt{9 + 16} = 5$ und $|-2i| = 2$. Für eine reelle Zahl $a$ ist der Betrag $\sqrt{a^2}$, d. h. der Betrag $|a|$; daher wird das gleiche Symbol verwendet. Von der Immobilie $z \bar z = a^2 + b^2$ folgend
$$
z \cdot \bar z = |z|^2 ,
$$
und somit kann das Gegenstück einer nicht Nullzahl als $\dfrac{1}{z} = \dfrac{\bar z}{|z|^2}$ geschrieben werden.
:::

::::teorema{#proprieta-modulo titolo="Betrag von Produkt und Quotient"}
Für alle $z$ und $w$ in $\mathbb{C}$ halten sich die folgenden Identitäten:
$$
|\bar z| = |z| ,
\qquad
|z \cdot w| = |z| \cdot |w| ,
\qquad
\left| \frac{z}{w} \right| = \frac{|z|}{|w|} \quad \text{falls } w \neq 0 .
$$
Diese Identitäten erlauben es uns, den Betrag eines Produktes oder Quotients zu berechnen, ohne die Multiplikation oder Teilung durchzuführen. Zum Beispiel
$$
\left| \frac{3 + 4i}{1 - i} \right| = \frac{5}{\sqrt{2}} = \frac{5\sqrt{2}}{2} .
$$
Aus der zweiten Gleichheit folgt auch das **Satz vom Nullprodukt** in $\mathbb{C}$: wenn $z w = 0$, dann $|z| \cdot |w| = 0$, dann mindestens eines der beiden Betrage ist $0$ und daher mindestens eine der beiden Zahlen ist $0$.

:::dimostrazione
Die erste Identität ist, weil $\bar z = a - bi$ Betrag $\sqrt{a^2 + (-b)^2} = \sqrt{a^2 + b^2}$ hat. Für die zweite Berechnung des Quadrats des Betrags nach der Formel $|u|^2 = u \bar u$ und der Eigenschaft des Konjugats eines Produkts:
$$
|z w|^2 = (z w) \cdot \overline{z w} = z w \bar z \bar w = (z \bar z)(w \bar w) = |z|^2 |w|^2 .
$$
Die beiden Betrage sind nicht-negative Zahlen mit dem gleichen Quadrat, also sind sie gleich. Für die dritte steht $q = \dfrac{z}{w}$; dann $z = q w$ und für die zweite Gleichheit $|z| = |q| \cdot |w|$. Durch die Teilung durch $|w| \neq 0$ erhalten Sie $|q| = \dfrac{|z|}{|w|}$.
:::
::::

:::esempio{titolo="Abstand zwischen zwei Zahlen und Zirkulationen"}
Die realen und Imaginärteile von $z - w$ sind die Unterschiede zwischen den entsprechenden Koordinaten der beiden Punkte, also $|z - w|$ ist die **Distanz** zwischen den Punkten, die $z$ und $w$ darstellen. Der Abstand zwischen $1 + i$ und $4 + 5i$ beträgt zum Beispiel $|3 + 4i| = 5$.

Folglich ist der Satz der Zahlen $z$ so, dass $|z - z_0| = r$, mit $r > 0$, der Kreis mit Zentrum $z_0$ und Radius $r$. Für $|z - (1 + i)| = 2$, mit $z = x + yi$, haben wir $z - (1 + i) = (x - 1) + (y - 1)\,i$, und die Gleichung wird
$$
\sqrt{(x - 1)^2 + (y - 1)^2} = 2
\iff
(x - 1)^2 + (y - 1)^2 = 4 ,
$$
wo wir beide Seiten quadriert haben, weil sie nicht negativ sind. Dies ist der Kreis mit Zentrum $(1, 1)$ und Radius $2$. Die Ungleichung $|z - (1 + i)| < 2$ beschreibt die Punkte innerhalb des Kreises.

::grafico{curve="1+2*cos(t),1+2*sin(t),0,6.29" punti="1,1,pieno,1 + i;3,1,pieno;1,3,pieno" vettori="1,1,3,1,r = 2" xmin=-2 xmax=4 ymin=-2 ymax=4 uguale=1 nomi="Re,Im" legenda="|z - (1 + i)| = 2" titolo="Die Zahlen $z$ mit $|z - (1 + i)| = 2$ bilden den Kreis mit Mittelpunkt $1 + i$ und Radius $2$. Dazu gehören etwa $3 + i$ und $1 + 3i$"}

:::

## Argument und trigonometrische Form

:::definizione{#argomento titolo="Thema einer komplexen Zahl"}
Sowohl $z = a + bi$ als auch $0$, vertreten durch $P(a, b)$. Es wird **Thema** von $z$ pro Winkel $\theta$ genannt, dessen positive reelle Halbachse gegen den Uhrzeigersinn drehen muss, um sich mit dem Halb geraden $OP$ zu überlappen. Die Argumente von $z$ sind endlos und unterscheiden sich in ganzen Vielfachen von $2\pi$; das Argument im Bereich von $[0, 2\pi)$ zeigt sich bei $\arg z$. Einige Bücher wählen stattdessen das Intervall $(-\pi, \pi]$, und die beiden Entscheidungen geben die gleiche komplexe Zahl.

Die Zahl $0$ hat den Betrag $0$ und hat kein Argument, weil der Punkt $O$ keinen Strahl bestimmt. Bei Zahlen auf den Achsen kann das Argument von der Position des Punktes aus gelesen werden. Zum Beispiel $\arg 5 = 0$, $\arg (2i) = \dfrac{\pi}{2}$, $\arg (-3) = \pi$, $\arg (-i) = \dfrac{3\pi}{2}$.
:::

:::teorema{#calcolo-argomento titolo="Berechnung des Arguments"}
Sowohl $z = a + bi \neq 0$ als auch $\rho = |z|$. Der Punkt $P(a, b)$ liegt auf dem Kreis mit Mitte $O$ und Radius $\rho$, so dass durch die Definitionen von Sinus und Kosinus, seine Koordinaten sind $a = \rho\cos\theta$ und $b = \rho\sin\theta$. Das Argument $\theta$ ist daher der Winkel, der beide Gleichungen erfüllt
$$
\begin{cases}
\cos\theta = \dfrac{a}{\rho} \\[10pt]
\sin\theta = \dfrac{b}{\rho}
\end{cases}
$$
Das Vorzeichen der $\cos\theta$ und die $\sin\theta$ Das Quadranten-Quadranten-Symbol. Für $z = -1 + \sqrt{3}\,i$ ist der Betrag $\rho = \sqrt{1 + 3} = 2$, also $\cos\theta = -\dfrac{1}{2}$ und $\sin\theta = \dfrac{\sqrt{3}}{2}$. Der Kosinus ist negativ und die positive Sinus, also ist $\theta$ im zweiten Quadranten, und der Winkel mit dem bemerkenswerten Winkel $\dfrac{\pi}{3}$ ist $\theta = \pi - \dfrac{\pi}{3} = \dfrac{2\pi}{3}$.

::grafico{curve="2*cos(t),2*sin(t),0,6.29;0.6*cos(t),0.6*sin(t),0,2.094" vettori="0,0,-1,1.732,z" punti="-1,1.732,pieno" segmenti="-1,1.732,-1,0;-1,1.732,0,1.732" etichette="0.35,0.75,θ;-1.75,0.85,ρ = 2" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 nomi="Re,Im" legenda="|z| = 2;\theta = \frac{2\pi}{3}" titolo="Die Zahl $z = -1 + \sqrt{3}\,i$ hat den Betrag $2$ und das Argument $\dfrac{2\pi}{3}$. Ihre Projektionen auf die Achsen sind $a = 2\cos\dfrac{2\pi}{3} = -1$ und $b = 2\sin\dfrac{2\pi}{3} = \sqrt{3}$"}

:::

:::attenzione
Allein die Bedingung $\tan\theta = \dfrac{b}{a}$ bestimmt das Argument nicht, weil die Tangente einen Zeitraum von $\pi$ hat und daher denselben Wert in zwei Winkeln nimmt, deren Endstrahlen in entgegengesetzte Richtungen zeigen. Für $z = -1 - i$ haben wir $\dfrac{b}{a} = 1$, und $\arctan 1 = \dfrac{\pi}{4}$ ist das Argument von $1 + i$, im ersten Quadranten. Der Punkt $(-1, -1)$ ist jedoch im dritten Quadranten, und das Argument von $-1 - i$ ist $\dfrac{\pi}{4} + \pi = \dfrac{5\pi}{4}$.
:::

:::definizione{#forma-trigonometrica titolo="Trigonometrische Form"}
Durch die Substitution von $a = \rho\cos\theta$ und $b = \rho\sin\theta$ in die algebraische Form können wir jede Zahl $z \neq 0$ als
$$
z = \rho\,(\cos\theta + i\sin\theta) ,
$$
wo $\rho = |z| > 0$ und $\theta$ ein Argument von $z$ ist. Dieser Ausdruck wird als **trigonometrische Form** von $z$ bezeichnet. Für die Zahl in der Abbildung haben wir $-1 + \sqrt{3}\,i = 2\left( \cos\dfrac{2\pi}{3} + i\sin\dfrac{2\pi}{3} \right)$.

Um zurück zu algebraischen Form, bewerten Sie die Sinus und Kosinus. Zum Beispiel
$$
4\left( \cos\frac{7\pi}{6} + i\sin\frac{7\pi}{6} \right) = 4\left( -\frac{\sqrt{3}}{2} - \frac{1}{2}\,i \right) = -2\sqrt{3} - 2i .
$$
Zwei in trigonometrischer Form geschriebene Zahlen sind gleich, wenn und nur wenn sie den gleichen Betrag haben und ihre Argumente sich durch ein Integer-Multiple von $2\pi$ unterscheiden. Wir werden diese Bedingung benutzen, um $n$-th Wurzeln zu finden.
:::

:::esempio{titolo="Trigonometrische Form einiger Zahlen"}
Für jede Zahl, zuerst berechnen Sie den Betrag, dann finden Sie das Argument aus den Gleichungen für den Kosinus und Sinus.

- $1 + i$ hat den Betrag $\sqrt{2}$ und erfüllt $\cos\theta = \sin\theta = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$, also $1 + i = \sqrt{2}\left( \cos\dfrac{\pi}{4} + i\sin\dfrac{\pi}{4} \right)$.
- $\sqrt{3} - i$ hat den Betrag $2$, $\cos\theta = \dfrac{\sqrt{3}}{2}$ und $\sin\theta = -\dfrac{1}{2}$, der Winkel ist im vierten Quadranten, also $\theta = 2\pi - \dfrac{\pi}{6} = \dfrac{11\pi}{6}$.
- $-4$ hat den Betrag $4$ und Argument $\pi$, also $-4 = 4\,(\cos\pi + i\sin\pi)$.
- $-3i$ hat den Betrag $3$ und Argument $\dfrac{3\pi}{2}$, also $-3i = 3\left( \cos\dfrac{3\pi}{2} + i\sin\dfrac{3\pi}{2} \right)$.
:::

## Produkt und Quotient in trigonometrischer Form

:::richiamo{titolo="Additionstheoreme"}
Für alle realen $\alpha$ und $\beta$ halten sich folgende Identitäten:
$$
\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta ,
\qquad
\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta .
$$
:::

::::teorema{#prodotto-trigonometrico titolo="Produkt in trigonometrischer Form"}
$z_1 = \rho_1(\cos\theta_1 + i\sin\theta_1)$ und $z_2 = \rho_2(\cos\theta_2 + i\sin\theta_2)$. Dann gilt
$$
z_1 z_2 = \rho_1 \rho_2 \big( \cos(\theta_1 + \theta_2) + i\sin(\theta_1 + \theta_2) \big) .
$$
Das Produkt hat also das **Produkt der Betrage** und das **Ergebnis der Argumente**. Das Multiplikations-Variieren mit $z_2$ bedeutet, den Vektor $z_1$ des Faktors $\rho_2$ zu erweitern und um den Winkel $\theta_2$ zu drehen. Zum Beispiel, mit $z_1 = 2\left( \cos\dfrac{\pi}{6} + i\sin\dfrac{\pi}{6} \right) = \sqrt{3} + i$ und $z_2 = \sqrt{2}\left( \cos\dfrac{\pi}{4} + i\sin\dfrac{\pi}{4} \right) = 1 + i$, das Produkt hat den Betrag $2\sqrt{2}$ und Argument $\dfrac{\pi}{6} + \dfrac{\pi}{4} = \dfrac{5\pi}{12}$. In algebraischer Form ist das gleiche Produkt $(\sqrt{3} + i)(1 + i) = (\sqrt{3} - 1) + (\sqrt{3} + 1)\,i$.

::grafico{vettori="0,0,1.732,1,z₁;0,0,1,1,z₂;0,0,0.732,2.732,z₁z₂" curve="0.7*cos(t),0.7*sin(t),0,1.309" xmin=-1 xmax=3 ymin=-1 ymax=3 uguale=1 nomi="Re,Im" legenda="\theta_1 + \theta_2 = \frac{5\pi}{12}" titolo="Das Produkt von $z_1 = \sqrt{3} + i$ mit Argument $\dfrac{\pi}{6}$ und $z_2 = 1 + i$ mit Argument $\dfrac{\pi}{4}$ hat das Argument $\dfrac{5\pi}{12}$ und den Betrag $2 \cdot \sqrt{2}$"}

:::dimostrazione
Die Idee ist, das Produkt in algebraischer Form zu erweitern und die Winkelzusatzformeln zu erkennen. Die Beträge und die beiden Binomiale multiplizieren:
$$
\begin{aligned}
z_1 z_2 &= \rho_1 \rho_2 (\cos\theta_1 + i\sin\theta_1)(\cos\theta_2 + i\sin\theta_2) \\[6pt]
&= \rho_1 \rho_2 \big( \cos\theta_1\cos\theta_2 + i\cos\theta_1\sin\theta_2 + i\sin\theta_1\cos\theta_2 + i^2\sin\theta_1\sin\theta_2 \big) \\[6pt]
&= \rho_1 \rho_2 \big( (\cos\theta_1\cos\theta_2 - \sin\theta_1\sin\theta_2) + i\,(\sin\theta_1\cos\theta_2 + \cos\theta_1\sin\theta_2) \big) .
\end{aligned}
$$
Im letzten Schritt haben wir $i^2 = -1$ ersetzt und die Bedingungen mit $i$ gesammelt. Durch die Winkelzusätze Formeln, der erste Ausdruck ist $\cos(\theta_1 + \theta_2)$ und der zweite ist $\sin(\theta_1 + \theta_2)$, was beweist, das Ergebnis.
:::
::::

:::esempio{titolo="Multiplikation mit i ist eine Rotation"}
Der Punkt $i$ hat das Formular $1$ und das Argument $\dfrac{\pi}{2}$. Für das Theorem auf dem Produkt, multiplizieren Sie eine Zahl mit $i$ lässt der Betrag unverändert und fügt $\dfrac{\pi}{2}$ zum Thema hinzu, das heißt, drehen Sie den Vektor eines rechten Winkels in Richtung gegen den Uhrzeigersinn. Zum Beispiel $i\,(3 + 2i) = 3i + 2i^2 = -2 + 3i$, und tatsächlich $(3, 2)$ gedreht von $\dfrac{\pi}{2}$ um den Ursprung geht in den Punkt $(-2, 3)$. Diese Beobachtung dient bei Geometrieproblemen, zum Beispiel, um ein Quadrat auf einer Seite zu bauen.
:::

::::teorema{#quoziente-trigonometrico titolo="Quotient in Trigonometric-Form"}
$z_1 = \rho_1(\cos\theta_1 + i\sin\theta_1)$ und $z_2 = \rho_2(\cos\theta_2 + i\sin\theta_2)$ mit $z_2 \neq 0$. Dann gilt
$$
\frac{z_1}{z_2} = \frac{\rho_1}{\rho_2} \big( \cos(\theta_1 - \theta_2) + i\sin(\theta_1 - \theta_2) \big) .
$$
Der Betrag des Quotienten ist somit der Quotient der Betragi, und ein Argument des Quotienten ist die Differenz der Argumente. Mit $z_1 = 6\left( \cos\dfrac{5\pi}{6} + i\sin\dfrac{5\pi}{6} \right)$ und $z_2 = 2\left( \cos\dfrac{\pi}{3} + i\sin\dfrac{\pi}{3} \right)$ erhält man
$$
\frac{z_1}{z_2} = 3\left( \cos\frac{\pi}{2} + i\sin\frac{\pi}{2} \right) = 3i .
$$
Ist die Differenz der Argumente negativ, fügen Sie $2\pi$ hinzu, um das Argument in $[0, 2\pi)$ zu erhalten. Mit $z_1 = 1 = 1\,(\cos 0 + i\sin 0)$ und $z_2 = \rho\,(\cos\theta + i\sin\theta)$ erhalten wir den Gegenwert $\dfrac{1}{z_2}$, der Betrag $\dfrac{1}{\rho}$ und Argument $-\theta$ hat.

:::dimostrazione
Die Idee ist, zu überprüfen, dass die Multiplikation der vorgeschlagenen Zahl mit $z_2$ ergibt $z_1$. Es sei
$$
q = \frac{\rho_1}{\rho_2} \big( \cos(\theta_1 - \theta_2) + i\sin(\theta_1 - \theta_2) \big) .
$$
$q \cdot z_2$ hat durch die Produktregel Betrag $\dfrac{\rho_1}{\rho_2} \cdot \rho_2 = \rho_1$ und Argument $(\theta_1 - \theta_2) + \theta_2 = \theta_1$, also $q \cdot z_2 = z_1$. Da $z_2 \neq 0$ hat die Gleichung $w \cdot z_2 = z_1$ die einzigartige Lösung $w = \dfrac{z_1}{z_2}$, die durch die Teilung durch $z_2$ erhalten wird. Daher gilt $q = \dfrac{z_1}{z_2}$.
:::
::::

## Formel von de Moivre

::::teorema{#de-moivre titolo="Formel von de Moivre"}
$z = \rho(\cos\theta + i\sin\theta)$ und $n$ eine natürliche Zahl mit $n \geq 1$ sein lassen. Dann gilt
$$
z^n = \rho^n \big( \cos(n\theta) + i\sin(n\theta) \big) .
$$
So erhöht die Erhöhung einer komplexen Zahl zu einer Macht seinen Betrag auf die gleiche Macht und multipliziert sein Argument durch $n$. Die Formel erlaubt es uns, hohe Potenzen zu berechnen, ohne die Binomial zu erweitern. Zum Beispiel $1 + i = \sqrt{2}\left( \cos\dfrac{\pi}{4} + i\sin\dfrac{\pi}{4} \right)$, dann
$$
(1 + i)^8 = \left( \sqrt{2} \right)^8 \big( \cos(2\pi) + i\sin(2\pi) \big) = 16 .
$$
Für $z \neq 0$ gilt die Formel auch für negative Integer-Exponenten, mit $z^{-n} = \dfrac{1}{z^n}$.

:::dimostrazione
Die Idee ist, die Produktregel wiederholt anzuwenden. Mit $z_1 = z_2 = z$ gibt die Regel
$$
z^2 = \rho \cdot \rho \,\big( \cos(\theta + \theta) + i\sin(\theta + \theta) \big) = \rho^2 \big( \cos(2\theta) + i\sin(2\theta) \big) .
$$
Nun, wenn die Formel für einige Exponent $n$ hält. Da $z^{n + 1} = z^n \cdot z$ gibt die Produktregel $z^{n + 1}$ einen Betrag von $\rho^n \cdot \rho = \rho^{n + 1}$ und ein Argument von $n\theta + \theta = (n + 1)\,\theta$ an. Somit gilt die Formel auch für den Exponenten $n + 1$. Ab $n = 1$, für die die Formel nur die trigonometrische Form von $z$ ist, erhalten wir die Formel für $n = 2$, dann für $n = 3$, und so weiter für alle $n$. Diese Argumentation wird als Prinzip der Induktion bezeichnet und wird im Kapitel über Folgen und Folgen untersucht.

Für negative Personen gilt das Theorem über den Quotient bei $\dfrac{1}{z^n}$ mit $1 = 1\,(\cos 0 + i\sin 0)$, und man erhält der Betrag $\dfrac{1}{\rho^n} = \rho^{-n}$ und das Argument $0 - n\theta = -n\theta$.
:::
::::

:::esempio{titolo="Eine Kraft mit einem nicht bemerkenswerten Argument"}
Das ist $\left( 1 - \sqrt{3}\,i \right)^6$. Die Nummer hat den Betrag $\sqrt{1 + 3} = 2$, Kosinus $\dfrac{1}{2}$ und Sinus $-\dfrac{\sqrt{3}}{2}$, also ist es im vierten Quadranten und hat $\dfrac{5\pi}{3}$. Für De Moivre Formel
$$
\left( 1 - \sqrt{3}\,i \right)^6 = 2^6 \left( \cos\frac{30\pi}{3} + i\sin\frac{30\pi}{3} \right) = 64\,(\cos 10\pi + i\sin 10\pi) = 64 ,
$$
$10\pi$ ist ein Vielfaches von $2\pi$, also $\cos 10\pi = 1$ und $\sin 10\pi = 0$. Die Erweiterung der sechsten Macht des Binomial würde sieben Bedingungen für die gleiche Berechnung erfordern.
:::

:::esempio{titolo="Die Doppelformeln von De Moivre"}
Für $\rho = 1$ und $n = 2$ ergibt De Moivre $(\cos\theta + i\sin\theta)^2 = \cos(2\theta) + i\sin(2\theta)$. Die linke Seite erstreckt sich als Quadrat eines Binomials:
$$
(\cos\theta + i\sin\theta)^2 = \cos^2\theta - \sin^2\theta + 2i\sin\theta\cos\theta .
$$
Die beiden Mitglieder haben sich tatsächlich in zwei komplexen Zahlen zusammengeschlossen, und die Imaginärteile der beiden Seiten sind identisch
$$
\cos(2\theta) = \cos^2\theta - \sin^2\theta ,
\qquad
\sin(2\theta) = 2\sin\theta\cos\theta ,
$$
die die Doppelwinkelformeln aus dem Kapitel über trigonometrische Identitäten sind. $n = 3$ gibt die Drei-Winkel Formeln in der gleichen Weise.
:::

## n-te Wurzeln einer komplexen Zahl

:::definizione{#radice-n-esima titolo="n-silbernes Wurzel-Komplex"}
$n$ sei eine natürliche Zahl mit $n \geq 2$, und $z$ sei eine komplexe Zahl. Eine **$n$-te Wurzel** von $z$ ist jede komplexe Zahl $w$, so dass
$$
w^n = z .
$$
$4$ hat unter den reellen Zahlen zwei Quadratwurzeln, $2$ und $-2$, $-4$ dagegen keine. $\mathbb{C}$ hat sogar $-4$ zwei Quadratwurzeln, $2i$ und $-2i$, weil $(2i)^2 = 4i^2 = -4$ und $(-2i)^2 = -4$. Um komplexe Wurzeln von der Hauptwurzel $\sqrt[n]{\ }$ einer positiven reellen Zahl zu unterscheiden, schreiben wir anstelle des radikalen Zeichens die Gleichung $w^n = z$.
:::

::::teorema{#radici-n-esime titolo="n-Hexime-Stärke in trigonometrischer Form"}
$z = \rho(\cos\theta + i\sin\theta)$ anders sein als $0$ und $n \geq 2$. Dann $z$ hat genau $n$ verschiedene $n$-th Wurzeln, gegeben durch
$$
w_k = \sqrt[n]{\rho}\left( \cos\frac{\theta + 2k\pi}{n} + i\sin\frac{\theta + 2k\pi}{n} \right) ,
\qquad
k = 0, 1, \dots, n - 1 ,
$$
$\sqrt[n]{\rho}$ ist die Hauptwurzel der positiven reellen Zahl $\rho$. Alle Wurzeln haben den gleichen Betrag, und ihre Argumente werden aus dem ersten erhalten, $\dfrac{\theta}{n}$, indem sie $\dfrac{2\pi}{n}$ in jedem Schritt hinzufügen. Die Kubikwurzeln von $8 = 8\,(\cos 0 + i\sin 0)$ haben zum Beispiel Betrag $\sqrt[3]{8} = 2$ und Argumente $0$, $\dfrac{2\pi}{3}$ und $\dfrac{4\pi}{3}$:
$$
w_0 = 2 ,
\qquad
w_1 = -1 + \sqrt{3}\,i ,
\qquad
w_2 = -1 - \sqrt{3}\,i .
$$

::grafico{curve="2*cos(t),2*sin(t),0,6.29" linee="2,0 -1,1.732 -1,-1.732 2,0" punti="2,0,pieno,w₀;-1,1.732,pieno,w₁;-1,-1.732,pieno,w₂" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 nomi="Re,Im" legenda="|w| = 2" titolo="Die dritten Wurzeln von $8$ liegen auf dem Kreis vom Radius $\sqrt[3]{8} = 2$ und bilden die Ecken eines gleichseitigen Dreiecks mit den Argumenten $0$, $\dfrac{2\pi}{3}$, $\dfrac{4\pi}{3}$"}

:::dimostrazione
Die Idee ist, $w$ in trigonometrischer Form zu schreiben und Beträge und Argumente zu vergleichen. Sowohl $w = r(\cos\varphi + i\sin\varphi)$ mit $r > 0$. Durch die Formel von De Moivre wird die Gleichung $w^n = z$
$$
r^n \big( \cos(n\varphi) + i\sin(n\varphi) \big) = \rho\,(\cos\theta + i\sin\theta) .
$$
Zwei Zahlen in trigonometrischer Form sind gleich, wenn und nur, wenn sie den gleichen Betrag und ihre Argumente unterscheiden sich durch eine ganze Zahl multiple von $2\pi$. So müssen wir $r^n = \rho$ und $n\varphi = \theta + 2k\pi$ für einige ganze $k$ haben. Da $r$ eine positive reelle Zahl ist, gibt die erste Bedingung $r = \sqrt[n]{\rho}$ an und die zweite gibt $\varphi = \dfrac{\theta + 2k\pi}{n}$ an.

Die unterschiedlichen Wurzeln sind zu zählen. Für $k = 0, 1, \dots, n - 1$ sind die Winkel $\dfrac{\theta + 2k\pi}{n}$ im Bereich $\left[ \dfrac{\theta}{n}, \dfrac{\theta}{n} + 2\pi \right)$, die Breite $2\pi$ hat, und sind unterschiedlich, so geben sie $n$ verschiedene Punkte. Der Wert $k = n$ gibt den Winkel $\dfrac{\theta}{n} + 2\pi$, das heißt wieder $w_0$, und im Allgemeinen $k$ und $k + n$ geben die gleiche Wurzel. Die Wurzeln sind also genau $n$.
:::
::::

:::osservazione{#poligono-regolare titolo="Die Wurzeln sind die Eckpunkte eines regulären Polygons"}
Die $n$ deutlich $n$-th Wurzeln von $z \neq 0$ liegen auf dem Kreis mit Zentrum $O$ und Radius $\sqrt[n]{\rho}$, und zwei aufeinander folgende Wurzeln bilden einen Winkel von $\dfrac{2\pi}{n}$ am Ursprung. So sind für $n \geq 3$ die Wurzeln die Eckpunkte eines **regulären Polygons** mit $n$ Seiten, die in diesen Kreis eingeschrieben sind. Zum Beispiel haben die vierten Wurzeln von $-16 = 16\,(\cos\pi + i\sin\pi)$ Betrag $\sqrt[4]{16} = 2$ und Argumente $\dfrac{\pi}{4}$, $\dfrac{3\pi}{4}$, $\dfrac{5\pi}{4}$ und $\dfrac{7\pi}{4}$:
$$
\sqrt{2} + \sqrt{2}\,i ,
\qquad
-\sqrt{2} + \sqrt{2}\,i ,
\qquad
-\sqrt{2} - \sqrt{2}\,i ,
\qquad
\sqrt{2} - \sqrt{2}\,i ,
$$
und sie sind die Eckpunkte eines Quadrats mit Seitenlänge $2\sqrt{2}$.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" linee="1.414,1.414 -1.414,1.414 -1.414,-1.414 1.414,-1.414 1.414,1.414" punti="1.414,1.414,pieno,w₀;-1.414,1.414,pieno,w₁;-1.414,-1.414,pieno,w₂;1.414,-1.414,pieno,w₃" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 nomi="Re,Im" legenda="|w| = 2" titolo="Die vierten Wurzeln von $-16$ haben den Betrag $2$ und die Argumente $\dfrac{\pi}{4} + \dfrac{k\pi}{2}$. Sie bilden die Ecken eines dem Kreis vom Radius $2$ einbeschriebenen Quadrats"}

Die $n$-th Wurzeln von $1$ werden als die **$n$-th Wurzeln der Einheit**. Sie haben den Betrag $1$ und Argumente $\dfrac{2k\pi}{n}$, und einer von ihnen ist immer die Zahl $1$. Die sechsten Wurzeln der Einheit sind zum Beispiel die Eckpunkte eines regulären Sechsecks, das im Radiuskreis $1$ eingeschrieben ist.
:::

:::esempio{titolo="Albabra-Quadratwurzel"}
Quadratische Wurzeln können auch in algebraischer Form berechnet werden, wenn das Argument kein besonderer Winkel ist. Wir suchen die Quadratwurzeln von $3 + 4i$ in Form $w = x + yi$, mit $x$ und $y$ real. Da $w^2 = x^2 - y^2 + 2xy\,i$ erfordert die Gleichheit der beiden komplexen Zahlen
$$
\begin{cases}
x^2 - y^2 = 3 \\[4pt]
2xy = 4
\end{cases}
$$
Die zweite Gleichung $y = \dfrac{2}{x}$ mit $x \neq 0$; die erste Gleichung wird $x^2 - \dfrac{4}{x^2} = 3$, d. h. $x^4 - 3x^2 - 4 = 0$, ersetzt. Diese Zweiquadratie-Gleichung gibt $x^2 = 4$ oder $x^2 = -1$, und die zweite ist zu verwerfen, weil $x$ real ist. $x = 2$ und $y = 1$ oder $x = -2$ und $y = -1$, und die Quadratwurzel von $3 + 4i$ sind $2 + i$ und $-2 - i$.
:::

## Exponentialform und Euler’sche Formel

:::teorema{#formula-eulero titolo="Euler’sche Formel"}
Für jede reelle Zahl $\theta$ definieren wir
$$
e^{i\theta} = \cos\theta + i\sin\theta .
$$
Diese Gleichheit wird als "**Eulero-Formel" bezeichnet**. Der Punkt $e^{i\theta}$ hat den Betrag $\sqrt{\cos^2\theta + \sin^2\theta} = 1$ und Argument $\theta$, also, unterschiedlich um $\theta$, der Punkt, der ihn darstellt, geht durch den Umfang der Mitte $O$ und Radius $1$. Zum Beispiel
$$
e^{i\frac{\pi}{2}} = \cos\frac{\pi}{2} + i\sin\frac{\pi}{2} = i ,
\qquad
e^{i\pi} = \cos\pi + i\sin\pi = -1 .
$$
Die zweite Identität kann auch als $e^{i\pi} + 1 = 0$ geschrieben werden und enthält die Zahlen $e$, $i$, $\pi$, $1$ und $0$. Die Rechtfertigung der Formel verwendet die Entwicklungen in der Reihe der exponentiellen Funktionen, Sinus und Kosinus, die an der Universität studiert werden. In der High School wird die Formel als Definition des Exponentials mit einem imaginären Exponenten verstanden.

::grafico{curve="cos(t),sin(t),0,6.29;0.3*cos(t),0.3*sin(t),0,0.785" vettori="0,0,0.707,0.707,P" punti="0.707,0.707,pieno" segmenti="0.707,0.707,0.707,0;0.707,0.707,0,0.707" etichette="0.75,-0.15,cos θ;-0.45,0.72,sin θ;0.38,0.12,θ" xmin=-2 xmax=2 ymin=-2 ymax=2 uguale=1 nomi="Re,Im" legenda="|e^{i\theta}| = 1" titolo="Die Zahl $e^{i\theta} = \cos\theta + i\sin\theta$ entspricht dem Punkt auf dem Kreis vom Radius $1$ mit dem Argument $\theta$. In der Abbildung gilt $\theta = \dfrac{\pi}{4}$"}

:::

:::definizione{#forma-esponenziale titolo="Exponentialform"}
Nach Eulers Formel kann die trigonometrische Form $z = \rho(\cos\theta + i\sin\theta)$ kurz gesagt als
$$
z = \rho\,e^{i\theta} ,
$$
die **exponentielle Form** von $z$ genannt wird. Zum Beispiel $1 + i = \sqrt{2}\,e^{i\frac{\pi}{4}}$, $-4 = 4\,e^{i\pi}$ und $-1 + \sqrt{3}\,i = 2\,e^{i\frac{2\pi}{3}}$.

In dieser Notation folgen die Produkt- und Quotientenregeln und De Moivres Formel den üblichen Regeln der Exponenten:
$$
\rho_1 e^{i\theta_1} \cdot \rho_2 e^{i\theta_2} = \rho_1 \rho_2\, e^{i(\theta_1 + \theta_2)} ,
\qquad
\frac{\rho_1 e^{i\theta_1}}{\rho_2 e^{i\theta_2}} = \frac{\rho_1}{\rho_2}\, e^{i(\theta_1 - \theta_2)} ,
\qquad
\left( \rho\,e^{i\theta} \right)^n = \rho^n e^{in\theta} .
$$
Zum Beispiel $\left( 2\,e^{i\frac{\pi}{6}} \right)^3 = 8\,e^{i\frac{\pi}{2}} = 8i$. Die Konjugat von $\rho\,e^{i\theta}$ ist $\rho\,e^{-i\theta}$, weil Reflexion über die reelle Achse den Betrag erhält und das Vorzeichen des Arguments ändert.
:::

:::esempio{titolo="Exponentielle Berechnungen"}
$z = 4\,e^{i\frac{5\pi}{6}}$ und $w = 2\,e^{i\frac{\pi}{3}}$. Ihr Produkt und Quotient sind
$$
z w = 8\,e^{i\left( \frac{5\pi}{6} + \frac{\pi}{3} \right)} = 8\,e^{i\frac{7\pi}{6}} ,
\qquad
\frac{z}{w} = 2\,e^{i\left( \frac{5\pi}{6} - \frac{\pi}{3} \right)} = 2\,e^{i\frac{\pi}{2}} = 2i .
$$
Um zur algebraischen Form zurückzukehren, bewerten Sie den Kosinus und den Sinus des Arguments. Da $\cos\dfrac{7\pi}{6} = -\dfrac{\sqrt{3}}{2}$ und $\sin\dfrac{7\pi}{6} = -\dfrac{1}{2}$, es ist $z w = -4\sqrt{3} - 4i$.
:::

## Gleichungen im Körper der komplexen Zahlen

::::teorema{#equazioni-secondo-grado titolo="Quadratische Gleichungen mit negativer Diskriminante"}
$a z^2 + b z + c = 0$ sei eine Gleichung mit realen Koeffizienten, $a \neq 0$ und Diskriminante $\Delta = b^2 - 4ac < 0$. Dann hat die Gleichung zwei Lösungen in $\mathbb{C}$:
$$
z_{1,2} = \frac{-b \pm i\sqrt{-\Delta}}{2a} ,
$$
die **komplexe Konjugate** sind. Die Zahl $-\Delta$ ist positiv, also $\sqrt{-\Delta}$ ist seine wichtigste echte Quadratwurzel. $z^2 - 4z + 13 = 0$ hat zum Beispiel $\Delta = 16 - 52 = -36$, also
$$
z_{1,2} = \frac{4 \pm 6i}{2} = 2 \pm 3i .
$$
Die Beziehungen zwischen den Koeffizienten und den Lösungen halten auch in diesem Fall: $z_1 + z_2 = 4 = -\dfrac{b}{a}$ und $z_1 z_2 = 4 + 9 = 13 = \dfrac{c}{a}$.

::grafico{punti="2,3,pieno,z₁ = 2 + 3i;2,-3,pieno,z₂ = 2 − 3i" segmenti="2,3,2,-3" xmin=-2 xmax=5 ymin=-4 ymax=4 uguale=1 nomi="Re,Im" titolo="Die Lösungen von $z^2 - 4z + 13 = 0$ sind $2 + 3i$ und $2 - 3i$. Als konjugiert komplexe Zahlen liegen sie symmetrisch zur reellen Achse"}

:::dimostrazione
Die Idee ist, das Quadrat zu vollenden, wie in der Ableitung der Lösungsformel für quadratische Gleichungen über die reellen Zahlen. Beide Seiten um $4a \neq 0$ multiplizieren und $b^2$ hinzufügen:
$$
4a^2 z^2 + 4ab z + b^2 = b^2 - 4ac
\iff
(2az + b)^2 = \Delta .
$$
Da $\Delta < 0$, es ist $\Delta = -(-\Delta) = i^2 \left( \sqrt{-\Delta} \right)^2 = \left( i\sqrt{-\Delta} \right)^2$. Die Gleichung wird zu einem Unterschied von Quadraten gleich $0$, die wie folgt Faktoren:
$$
\left( 2az + b - i\sqrt{-\Delta} \right)\left( 2az + b + i\sqrt{-\Delta} \right) = 0 .
$$
Durch die Eigenschaft des Nullprodukts, die auch $\mathbb{C}$ enthält, ist einer der beiden Faktoren Null, also $2az + b = \pm i\sqrt{-\Delta}$. Die Trennung durch $2a$ gibt die beiden Lösungen in der Aussage.
:::
::::

:::teorema{#teorema-fondamentale-algebra titolo="Fundamentalsatz der Algebra"}
Jede Polynomgleichung von Grad $n \geq 1$ mit komplexen Koeffizienten,
$$
a_n z^n + a_{n-1} z^{n-1} + \dots + a_1 z + a_0 = 0 ,
\qquad
a_n \neq 0 ,
$$
hat mindestens eine Lösung in $\mathbb{C}$. Folglich haben die polynomischen Faktoren in ein Produkt von $n$ linearen Faktoren, und die Gleichung hat genau $n$ Lösungen, wenn jeder so oft gezählt wird, wie sein Faktor auftritt. Der Beweis wird auf dem College studiert.

Das Theorem garantiert, dass keine neuen Zahlen jenseits $\mathbb{C}$ benötigt werden, um Polynomgleichungen zu lösen. Zum Beispiel hat die Gleichung $z^3 - 1 = 0$ Grad $3$ und hat tatsächlich drei Lösungen. Die Faktorung $z^3 - 1 = (z - 1)\left( z^2 + z + 1 \right)$ ergibt $z = 1$ und, vom quadratischen Faktor mit $\Delta = -3$, die Lösungen $-\dfrac{1}{2} \pm \dfrac{\sqrt{3}}{2}\,i$. Das sind die Kubikwurzeln der Einheit.
:::

:::osservazione{#radici-coniugate titolo="Polynome mit realen Koeffizienten"}
Wenn ein Polynom $p(z)$ hat Koeffizienten *real* und $z_0$ ist seine Wurzel, dann auch $\bar z_0$ Es ist eine Wurzel. Der Konjunktivator eines Betrags ist die Summe der Konjunktivate und der Konjunktivator eines Produktes ist das Produkt der Konjunktivate, also $\overline{p(z_0)} = p(\bar z_0)$, weil die reellen Koeffizienten mit den Konjunktivaten übereinstimmen; da $p(z_0) = 0$, sogar $p(\bar z_0) = \bar 0 = 0$. Die nicht wirklichen Wurzeln eines Polynoms mit realen Koeffizienten erscheinen dann in verheirateten Paaren.

Zum Beispiel verschwindet das Polynom $p(z) = z^3 - 3z^2 + 4z - 2$ bei $z = 1$, weil $1 - 3 + 4 - 2 = 0$. Synthetische Division ergibt $p(z) = (z - 1)\left( z^2 - 2z + 2 \right)$, und der quadratische Faktor hat $\Delta = 4 - 8 = -4$ und Wurzeln $1 \pm i$, die Konjugate sind.
:::
