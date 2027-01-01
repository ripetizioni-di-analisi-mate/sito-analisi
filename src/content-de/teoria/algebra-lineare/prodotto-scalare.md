---
titolo: "Skalarprodukt, Orthogonalität und Spektralsatz"
sommario: "Standardskalarprodukt, Norm und Winkel, Orthonormalbasen, orthogonale Projektionen und Gram-Schmidt-Verfahren, Methode der kleinsten Quadrate, orthogonale Matrizen, orthogonale Diagonalisierung symmetrischer Matrizen und quadratische Formen."
---

## Standardskalarprodukt und Norm

:::definizione{#prodotto-scalare-standard titolo="Produkt Standard-Skalierung"}
Bei $u = (u_1, \dots, u_n)$ und $v = (v_1, \dots, v_n)$ in $\mathbb{R}^n$ ist das **Standard-Skalarprodukt** von $u$ und $v$ die reelle Zahl
$$
\langle u, v \rangle = u_1 v_1 + u_2 v_2 + \dots + u_n v_n ,
$$
auch mit $u \cdot v$ bezeichnet. Die Vektoren als Spalten zu schreiben, erhält man $\langle u, v \rangle = u^T v$, das heißt, das row-by-column Produkt der Zeile $u^T$ durch die Spalte $v$; dies ist die Form, die bei Berechnungen mit Matrizen verwendet wird. Für $u = (1, 2, -1)$ und $v = (3, 0, 1)$ erhalten wir $\langle u, v \rangle = 3 + 0 - 1 = 2$. In $\mathbb{R}^2$ und $\mathbb{R}^3$ fällt die Definition mit dem inneren Produkt geometrischer Vektoren zusammen, für die wir uns auf das Thema Vektoren in der Ebene und im Raum beziehen.
:::

:::teorema{#proprieta-prodotto-scalare titolo="Eigenschaften des Produkts skalieren"}
Für jede $u, v, w \in \mathbb{R}^n$ und alle $\alpha, \beta \in \mathbb{R}$ gelten für:

- **Symmetrie**: $\langle u, v \rangle = \langle v, u \rangle$;
- **Bilinearität**: $\langle \alpha u + \beta w, v \rangle = \alpha \langle u, v \rangle + \beta \langle w, v \rangle$, und ebenfalls im zweiten Argument;
- **positive Definitheit**: $\langle v, v \rangle = v_1^2 + \dots + v_n^2 \geq 0$, mit Gleichheit *nur wenn* $v = 0$.

Die drei Eigenschaften folgen direkt der Definition, da das Skalarprodukt eine Summe von Produkten von Komponenten ist. Bilinearität ermöglicht es, Produkte wie in Algebra zu erweitern: zum Beispiel $\langle u + v, u + v \rangle = \langle u, u \rangle + 2\langle u, v \rangle + \langle v, v \rangle$.
:::

:::osservazione{#prodotto-scalare-generale titolo="Kletterprodukte auf einem Vektorraum"}
Auf jedem realen Vektorraum $V$ ist ein **inneres Produkt** jede Funktion $\langle \cdot, \cdot \rangle : V \times V \to \mathbb{R}$, die symmetrisch, bilinear und positiv definit ist. Ein Beispiel auf $M_n(\mathbb{R})$ ist $\langle A, B \rangle = \operatorname{tr}(A^T B)$, die Summe der Produkte der Einträge in der gleichen Position. Die Definitionen und Theoreme dieses Themas verwenden nur die drei Eigenschaften, daher halten sie für jedes innere Produkt; in Prüfungsübungen ist das Skalarprodukt fast immer das Standardprodukt auf $\mathbb{R}^n$.
:::

:::definizione{#norma titolo="Norm und Entfernung"}
Die **norm** von $v \in \mathbb{R}^n$ ist die Zahl
$$
\|v\| = \sqrt{\langle v, v \rangle} = \sqrt{v_1^2 + \dots + v_n^2} ,
$$
und die **Abstand** zwischen $u$ und $v$ ist $d(u, v) = \|u - v\|$. Durch positive Definitheit ist die Norm für den Nullvektor Null *nur*; aus der Bilinearität folgt daraus, dass $\|\alpha v\| = |\alpha|\, \|v\|$. Ein Vektor in der Regel $1$ wird **Versoger**genannt: Wenn $v \neq 0$, der Vektor $\dfrac{v}{\|v\|}$ ein Vers mit der gleichen Richtung und die gleiche Richtung $v$ ist, wird der Übergang von $v$ zu seinem Versoger*normalisation* genannt. Für $v = (1, 2, -1)$ hat man $\|v\| = \sqrt{6}$, daher ist der Einheitsvektor $\dfrac{1}{\sqrt{6}}\,(1, 2, -1)$.
:::

## Cauchy-Schwarz-Ungleichung und Winkel zwischen Vektoren

::::teorema{#cauchy-schwarz titolo="Ungleichung von Cauchy-Schwarz"}
Für jeden $u, v \in \mathbb{R}^n$ gilt
$$
|\langle u, v \rangle| \leq \|u\|\, \|v\| ,
$$
und Gleichheit ist *genau dann, wenn* $u$ und $v$ Sie sind linear abhängig. Die Ungleichung garantiert, dass für nicht Null $u$ und $v$ der Quotient $\dfrac{\langle u, v \rangle}{\|u\|\, \|v\|}$ in $[-1, 1]$ liegt und die Definition des Winkels in $\mathbb{R}^n$ auf dieser Tatsache basiert.

:::dimostrazione
Wenn $v = 0$ beide Seiten Null sind und die Vektoren abhängig sind. Sowohl $v \neq 0$. Für jede $t \in \mathbb{R}$ positive Definitheit und Bilinearität geben
$$
0 \leq \|u - t v\|^2 = \|v\|^2\, t^2 - 2 \langle u, v \rangle\, t + \|u\|^2 .
$$
Die rechte Seite ist ein quadratisches Polynom in $t$ mit positivem Leitkoeffizienten, der keine negativen Werte nimmt, daher ist sein Diskriminant kleiner oder gleich Null:
$$
4 \langle u, v \rangle^2 - 4 \|u\|^2 \|v\|^2 \leq 0 ,
$$
Das heißt, $\langle u, v \rangle^2 \leq \|u\|^2 \|v\|^2$, von dem die Aussage folgt, indem sie die Quadratwurzel nimmt. Der Diskriminant ist Null, wenn und nur, wenn das Polynom eine Wurzel $t_0$ hat, das heißt, wenn und nur, wenn $\|u - t_0 v\| = 0$; durch positive Definitheit entspricht dies $u = t_0 v$, d.h. der linearen Abhängigkeit von $u$ und $v$.
:::
::::

::::teorema{#disuguaglianza-triangolare titolo="Dreiecksungleichung"}
Für jeden $u, v \in \mathbb{R}^n$ ist es $\|u + v\| \leq \|u\| + \|v\|$ wert. In Bezug auf Entfernungen $d(u, w) \leq d(u, v) + d(v, w)$ für jeden $u, v, w$: in einem Dreieck ist jede Seite kleiner oder gleich der Summe der beiden anderen.

:::dimostrazione
Erweiterung um Bilinearität und Anwendung der **Cauchy-Schwarzen Ungleichung** erhält man
$$
\|u + v\|^2 = \|u\|^2 + 2 \langle u, v \rangle + \|v\|^2 \leq \|u\|^2 + 2 \|u\|\,\|v\| + \|v\|^2 = \left( \|u\| + \|v\| \right)^2 ,
$$
und die Aussage folgt, indem sie die Quadratwurzel, da beide Seiten nicht negativ sind.
:::
::::

:::definizione{#angolo-tra-vettori titolo="Winkel zwischen zwei Vektoren"}
$u, v \in \mathbb{R}^n$ sind nicht Null. Das **Winkel** zwischen $u$ und $v$ ist das einzigartige $\theta \in [0, \pi]$, so dass
$$
\cos \theta = \frac{\langle u, v \rangle}{\|u\|\, \|v\|} .
$$
Die Definition macht dank der Cauchy-Schwarz-Ungleichung für jeden $n$ Sinn, und in $\mathbb{R}^2$ und $\mathbb{R}^3$ gibt sie den geometrischen Winkel. Das Zeichen des Skalarprodukts gibt die Art des Winkels: $\theta$ ist akute, wenn $\langle u, v \rangle > 0$, rechts, wenn $\langle u, v \rangle = 0$, obtuse, wenn $\langle u, v \rangle < 0$. Für $u = (3, 1)$ und $v = (1, 2)$ erhält man $\langle u, v \rangle = 5$, $\|u\| = \sqrt{10}$, $\|v\| = \sqrt{5}$, also $\cos\theta = \dfrac{5}{\sqrt{50}} = \dfrac{1}{\sqrt{2}}$ und $\theta = \dfrac{\pi}{4}$.

::grafico{vettori="0,0,3,1;0,0,1,2" curve="0.9*cos(t),0.9*sin(t),0.3218,1.1071" etichette="1.05,0.75,θ;1.6,0.25,u;0.2,1.1,v" xmin=-0.6 xmax=3.6 ymin=-0.6 ymax=2.6 uguale=1 titolo="Die Vektoren $u = (3, 1)$ und $v = (1, 2)$ schließen den Winkel $\theta = \dfrac{\pi}{4}$ ein, denn $\cos\theta = \dfrac{1}{\sqrt{2}}$"}

:::

## Orthogonalität und Orthonormalbasen

:::definizione{#vettori-ortogonali titolo="Orthogonale Vektoren"}
Zwei Vektoren $u, v \in \mathbb{R}^n$ sind **orthogonal**, geschrieben $u \perp v$, wenn $\langle u, v \rangle = 0$. Eine Zeile von Vektoren $\{ v_1, \dots, v_k \}$ wird als **orthogonal**bezeichnet, wenn seine Vektoren zwei bis zwei Orthogonal sind, und**orthonormal**, wenn zusätzlich jede $v_i$ ein Vers ist, d.h. wenn
$$
\langle v_i, v_j \rangle =
\begin{cases}
1 & \text{falls } i = j \\[4pt]
0 & \text{falls } i \neq j
\end{cases}
$$
Der Nullvektor ist orthogonal zu jedem Vektor. $\mathbb{R}^4$ sind die Vektoren $(1, 1, 2, -1)$ und $(2, 1, -1, 1)$ orthogonal, weil $2 + 1 - 2 - 1 = 0$.
:::

:::teorema{#teorema-di-pitagora titolo="Pythagorastheorie"}
Wenn $u, v \in \mathbb{R}^n$ orthogonal sind, dann $\|u + v\|^2 = \|u\|^2 + \|v\|^2$. Dies ergibt sich aus der Expansion $\|u + v\|^2 = \|u\|^2 + 2\langle u, v \rangle + \|v\|^2$, in der der Mittelwert von Null durch Voraussetzung ist. Durch Induktion erstreckt sich die Formel auf eine beliebige Anzahl von paarweise orthogonalen Vektoren. Das Theorem wird verwendet, um zu beweisen, dass die orthogonale Projektion den minimalen Abstand von einem Unterraum erreicht.
:::

::::teorema{#ortogonali-indipendenti titolo="Unabhängigkeit der Orthogonen Vektoren"}
Wenn $v_1, \dots, v_k \in \mathbb{R}^n$ ungleich Null und paarweise orthogonal sind, dann sind sie **linear unabhängig**. Folglich ist ein orthogonaler Satz von $n$ nichtzero Vektoren von $\mathbb{R}^n$ eine Basis, ohne dass ein Rang oder eine Determinante berechnet werden muss.

:::dimostrazione
Sowohl $\alpha_1 v_1 + \dots + \alpha_k v_k = 0$. Fixieren Sie einen Index $j$ und nehmen Sie das Skalarprodukt mit $v_j$; durch Bilinearität und seit $\langle v_i, v_j \rangle = 0$ für $i \neq j$, erhält man
$$
0 = \langle \alpha_1 v_1 + \dots + \alpha_k v_k, v_j \rangle = \alpha_j \langle v_j, v_j \rangle = \alpha_j \|v_j\|^2 .
$$
Da $v_j \neq 0$, es $\|v_j\|^2 > 0$, dann $\alpha_j = 0$. Der Index $j$ ist beliebig, also sind alle Koeffizienten gleich Null und die Vektoren unabhängig.
:::
::::

:::definizione{#base-ortonormale titolo="Orthonormalbasis"}
Eine Unterraumbasis $W \subseteq \mathbb{R}^n$ wird als **orthogonal**bezeichnet, wenn seine Vektoren zwei bis zwei Orthogonal sind,**orthonormal**, wenn sie zusätzlich in Richtung sind. Die Standardbasis $e_1, \dots, e_n$ ist orthonormal. Von einer orthogonalen Basis erhält man eine orthonormale Basis, indem jeder Vektor durch seine Norm geteilt wird: die Vektoren $(1, 1)$ und $(1, -1)$ sind orthogonal, daher bilden $\dfrac{1}{\sqrt{2}}\,(1, 1)$ und $\dfrac{1}{\sqrt{2}}\,(1, -1)$ eine orthonormale Basis von $\mathbb{R}^2$. Orthonormale Basen sind diejenigen, in denen Koordinaten mit einem inneren Produkt berechnet werden, wie im folgenden Satz angegeben.
:::

::::teorema{#coordinate-base-ortonormale titolo="Koordinaten zu einer orthonormalen Basis"}
$\{ e_1, \dots, e_k \}$ sei eine orthonormale Basis des Unterraums $W$. Dann für jeden $w \in W$
$$
w = \langle w, e_1 \rangle\, e_1 + \dots + \langle w, e_k \rangle\, e_k ,
$$
Das heißt, die $i$-te Koordinaten von $w$ ist das Skalarprodukt $\langle w, e_i \rangle$. Wenn die Basis nur orthogonal ist, mit Vektoren $w_1, \dots, w_k$, ist die $i$-ste Koordinaten $\dfrac{\langle w, w_i \rangle}{\langle w_i, w_i \rangle}$. In beiden Fällen wird die Lösung eines linearen Systems vermieden.

:::dimostrazione
Da $\{ e_1, \dots, e_k \}$ eine Basis von $W$ ist, gibt es $\alpha_1, \dots, \alpha_k$ mit $w = \alpha_1 e_1 + \dots + \alpha_k e_k$. Mit $e_j$ und $\langle e_i, e_j \rangle = 0$ für $i \neq j$ und $\langle e_j, e_j \rangle = 1$ erhält man das Skalarprodukt $\langle w, e_j \rangle = \alpha_j$. Für eine orthogonale Basis ergibt die gleiche Berechnung $\langle w, w_j \rangle = \alpha_j \langle w_j, w_j \rangle$, von der die zweite Formel folgt.
:::
::::

:::esempio{titolo="Koordinaten in einer orthonormalen Basis des Plans"}
In Bezug auf die orthonormale Basis $e_1 = \dfrac{1}{\sqrt{2}}\,(1, 1)$, $e_2 = \dfrac{1}{\sqrt{2}}\,(1, -1)$, hat der Vektor $v = (3, 1)$ Koordinaten
$$
\langle v, e_1 \rangle = \frac{4}{\sqrt{2}} = 2\sqrt{2},
\qquad
\langle v, e_2 \rangle = \frac{2}{\sqrt{2}} = \sqrt{2} .
$$
Die Prüfung bestätigt das Ergebnis: $2\sqrt{2}\, e_1 + \sqrt{2}\, e_2 = (2, 2) + (1, -1) = (3, 1)$.
:::

## Orthogonale Projektion

:::definizione{#proiezione-su-un-vettore titolo="Orthogonale Projektion auf einen Vektor"}
$u, v \in \mathbb{R}^n$ mit $u \neq 0$. Die **orthogonale Projektion** von $v$ auf $u$ ist der Vektor
$$
\operatorname{pr}_u(v) = \frac{\langle v, u \rangle}{\langle u, u \rangle}\, u .
$$
Es ist das einzigartige Vielfache von $u$, so dass der Unterschied $v - \operatorname{pr}_u(v)$ orthogonal zu $u$ ist: $\langle v - t u, u \rangle = \langle v, u \rangle - t \langle u, u \rangle$ verschwindet tatsächlich nur für $t = \dfrac{\langle v, u \rangle}{\langle u, u \rangle}$. $v$ wird also als Summe eines Vektors parallel zu $u$ und eines orthogonalen zu $u$ geschrieben. Für $u = (2, 1)$ und $v = (3, 4)$ hat man $\langle v, u \rangle = 10$ und $\langle u, u \rangle = 5$, also $\operatorname{pr}_u(v) = 2u = (4, 2)$ und $v - \operatorname{pr}_u(v) = (-1, 2)$, die orthogonal bis $u$ ist.

::grafico{vettori="0,0,2,1;0,0,3,4;0,0,4,2;4,2,3,4,v − p" etichette="1.2,0.1,u;1.1,2.2,v;3,1,p" segmenti="-1,-0.5,5,2.5" xmin=-1 xmax=5 ymin=-0.8 ymax=4.5 uguale=1 titolo="Projektion $p = \operatorname{pr}_u(v) = (4, 2)$ von $v = (3, 4)$ auf die von $u = (2, 1)$ aufgespannte Gerade (gestrichelt). Die Differenz $v - p = (-1, 2)$ steht senkrecht auf der Geraden"}

:::

::::teorema{#proiezione-su-sottospazio titolo="Orthogonale Projektion auf einen Unterraum"}
$W \subseteq \mathbb{R}^n$ sei ein Unterraum mit orthogonaler Basis $\{ w_1, \dots, w_k \}$ und $v \in \mathbb{R}^n$. Der Vektor
$$
P_W(v) = \frac{\langle v, w_1 \rangle}{\langle w_1, w_1 \rangle}\, w_1 + \dots + \frac{\langle v, w_k \rangle}{\langle w_k, w_k \rangle}\, w_k
$$
gehört zu $W$, und die Differenz $v - P_W(v)$ ist orthogonal a *alle* Vektor $W$. $P_W(v)$ ist außerdem der einzigartige Vektor von $W$ mit dieser Eigenschaft, und es wird die **orthogonale Projektion** von $v$ auf $W$ genannt. Die Formel ist die Summe der Projektionen von $v$ auf die Basisvektoren und sie hält *nur* für eine orthogonale Basis; wenn die Basis von $W$ nicht orthogonal ist, wird sie orthogonal mit dem Gram-Schmidt-Prozess gemacht.

:::dimostrazione
Der Vektor $P_W(v)$ ist eine Linearkombination von $w_1, \dots, w_k$, daher gehört er zu $W$. Für jeden Index $j$, seit $\langle w_i, w_j \rangle = 0$ für $i \neq j$, hat man
$$
\langle P_W(v), w_j \rangle = \frac{\langle v, w_j \rangle}{\langle w_j, w_j \rangle}\, \langle w_j, w_j \rangle = \langle v, w_j \rangle ,
$$
$\langle v - P_W(v), w_j \rangle = 0$. Jeder Vektor von $W$ ist eine Linearkombination des $w_j$, daher durch Bilinearität $v - P_W(v)$ ist orthogonal zu allen $W$. Für Eindeutigkeit, $p, p' \in W$ mit $v - p$ und $v - p'$ sowohl orthogonal bis $W$. Dann ist $p - p' = (v - p') - (v - p)$ orthogonal zu $W$ und gehört zu $W$, daher ist es orthogonal zu sich selbst: $\|p - p'\|^2 = 0$, das heißt $p = p'$.
:::
::::

::::teorema{#distanza-da-sottospazio titolo="Abstand zu einem Unterraum"}
$W \subseteq \mathbb{R}^n$ sei ein Unterraum und $v \in \mathbb{R}^n$. Für jeden $w \in W$ gilt
$$
\|v - P_W(v)\| \leq \|v - w\| ,
$$
mit Gleichheit *nur wenn* $w = P_W(v)$. Die orthogonale Projektion ist somit der Punkt von $W$ **naheste**bis $v$ und die**Entfernung** von $v$ von $W$ ist $d(v, W) = \|v - P_W(v)\|$.

:::dimostrazione
Für jeden $w \in W$ schreibt man $v - w = \left( v - P_W(v) \right) + \left( P_W(v) - w \right)$. Der erste Summand ist orthogonal bis $W$ und der zweite gehört zu $W$, daher sind die beiden Summanden orthogonal und durch das **Pythagoreen-Theorem**
$$
\|v - w\|^2 = \|v - P_W(v)\|^2 + \|P_W(v) - w\|^2 \geq \|v - P_W(v)\|^2 ,
$$
mit Gleichheit, wenn und nur wenn $\|P_W(v) - w\| = 0$, das heißt, $w = P_W(v)$.
:::
::::

:::esempio{titolo="Raumprojektion"}
Sowohl $W = \langle (1, 0, 1), (1, 1, -1) \rangle$ als auch $v = (2, 3, 2)$. Die beiden Spannvektoren sind orthogonal, da $1 + 0 - 1 = 0$, daher gilt die Formel direkt:
$$
P_W(v) = \frac{4}{2}\,(1, 0, 1) + \frac{3}{3}\,(1, 1, -1) = (3, 1, 1) .
$$
Der Unterschied $v - P_W(v) = (-1, 2, 1)$ ist orthogonal zu beiden Spannvektoren, wie das Theorem voraussagt, und der Abstand von $v$ von $W$ ist $\|(-1, 2, 1)\| = \sqrt{6}$.
:::

::::teorema{#matrice-di-proiezione titolo="Orthogonalprojektions-Matrix"}
$W \subseteq \mathbb{R}^n$ sei ein Unterraum mit orthonormaler Basis $\{ q_1, \dots, q_k \}$ und $Q$ sei die $n \times k$ Matrix mit Spalten $q_1, \dots, q_k$. Vektoren als Spalten schreiben, haben wir
$$
P_W(v) = Q Q^T v \qquad \text{für alle } v \in \mathbb{R}^n ,
$$
d.h. die Orthogonalprojektion auf $W$ ist die lineare Anwendung, die im Vergleich zur kanonischen Basis $P = Q Q^T$ Matrix hat. Die Matrix $P$ ist symmetrisch und erfüllt $P^2 = P$. Seine Selbstwerte sind $1$ und $0$. Der Selbstraum von $1$ beträgt $W$, der Selbstraum von $0$ ist die orthogonale Vektoren von $W$, und $P$ ist diagonalisierbar. Für eine Gerade $W = \langle u \rangle$ wird die Formel $P = \dfrac{u\, u^T}{u^T u}$. Wenn $W$ der Unterraum der orthogonalen Vektoren mit einem Vektor $n \neq 0$, d. h. dem Unterraum der Gleichung $\langle n, x \rangle = 0$, ist die Projektion durch Entfernen der Projektion auf $v$ zu erhalten, dann wird die Projektion auf $n$ entfernt
$$
P = I_n - \frac{n\, n^T}{n^T n} .
$$

:::dimostrazione
Die Einträge von $Q^T v$ sind die inneren Produkte $\langle q_1, v \rangle, \dots, \langle q_k, v \rangle$, so
$$
Q Q^T v = \langle v, q_1 \rangle\, q_1 + \dots + \langle v, q_k \rangle\, q_k ,
$$
die Formel der Projektion auf $W$ geschrieben mit einer orthonormalen Basis, für die $\langle q_i, q_i \rangle = 1$. Die Matrix $P$ ist symmetrisch, weil sie $(Q Q^T)^T = Q Q^T$ ist. Die Spalten von $Q$ sind orthonormal, also $Q^T Q = I_k$ und $P^2 = Q\,(Q^T Q)\,Q^T = Q Q^T = P$. Wenn $w \in W$ seine Projektion auf $W$ $w$ ist, dann $P w = w$, wenn $v$ bei $W$ ist, dann $Q^T v = 0$ und $P v = 0$. Jeder Vektor wird als $v = P_W(v) + \bigl( v - P_W(v) \bigr)$, Summe eines Vektors von $W$ und eines orthogonalen Vektors von $W$, angegeben, so dass die mit $1$ und $0$ verbundenen Autotransporter $\mathbb{R}^n$ und $P$ erzeugen, ist diagonalisierbar. Für die letzte Formel ist der Vektor $v - \operatorname{pr}_n(v)$ orthogonal bei $n$, also gehört er zu $W$, und der Unterschied zwischen $v$ und diesem Vektor ist $\operatorname{pr}_n(v)$, das ist orthogonal bei $W$. Für die Eindeutigkeit der Projektion ergibt sich
$$
P_W(v) = v - \frac{\langle v, n \rangle}{\langle n, n \rangle}\, n = \left( I_n - \frac{n\, n^T}{n^T n} \right) v .
$$
:::
::::

:::esempio{titolo="Projektions-Matrix auf einer Ebene"}
Sowohl $W$ die Ebene von $\mathbb{R}^3$ Gleichung $x + y - 2z = 0$ mit dem Normalenvektor $n = (1, 1, -2)$ und $n^T n = 6$. Dann gilt
$$
P = I_3 - \frac{1}{6}
\begin{pmatrix} 1 & 1 & -2 \\ 1 & 1 & -2 \\ -2 & -2 & 4 \end{pmatrix}
= \frac{1}{6}
\begin{pmatrix} 5 & -1 & 2 \\ -1 & 5 & 2 \\ 2 & 2 & 2 \end{pmatrix} .
$$
Der Eigenraum für $1$ ist $W = \langle (1, -1, 0), (2, 0, 1) \rangle$, und der Eigenraum für $0$ ist $\langle (1, 1, -2) \rangle$. Diese drei Vektoren als Spalten zu nehmen, gibt eine Matrix, die $P$ diagonalisiert:
$$
M = \begin{pmatrix} 1 & 2 & 1 \\ -1 & 0 & 1 \\ 0 & 1 & -2 \end{pmatrix} , \qquad
M^{-1} P\, M = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{pmatrix} .
$$
:::

## Das Gram-Schmidt-Verfahren

::::teorema{#gram-schmidt titolo="Gram-Schmidt-Verfahren"}
$v_1, \dots, v_k \in \mathbb{R}^n$ sei linear unabhängig. Die Vektoren, die durch
$$
\begin{aligned}
u_1 &= v_1 \\[6pt]
u_2 &= v_2 - \frac{\langle v_2, u_1 \rangle}{\langle u_1, u_1 \rangle}\, u_1 \\[6pt]
u_3 &= v_3 - \frac{\langle v_3, u_1 \rangle}{\langle u_1, u_1 \rangle}\, u_1 - \frac{\langle v_3, u_2 \rangle}{\langle u_2, u_2 \rangle}\, u_2
\end{aligned}
$$
und so weiter, subtrahiert von jedem $v_j$ seine Projektionen auf die $u_i$ bereits konstruiert, sind nicht Null, paarweise orthogonal, und für jeden $j$ hat man $\langle u_1, \dots, u_j \rangle = \langle v_1, \dots, v_j \rangle$. Jede $u_j$ durch ihre Norm zu teilen erhält eine **orthonormale Basis** von $\langle v_1, \dots, v_k \rangle$. Der Prozess wird verwendet, um orthonormale Basen eines bestimmten Unterraums zu bauen, orthogonale Projektionen zu berechnen und in orthogonaler Diagonalisierung eine Basis eines Eigenraums orthonormal zu bilden.

:::dimostrazione
Wir gehen mit der Induktion am $j$. Für $j = 1$ gilt $u_1 = v_1 \neq 0$. Nehmen wir an, $u_1, \dots, u_{j-1}$ sind ungleich Null, paarweise orthogonal und spannen $W_{j-1} = \langle v_1, \dots, v_{j-1} \rangle$. Die Summe, die von $v_j$ subtrahiert wird, ist die orthogonale Projektion $P_{W_{j-1}}(v_j)$, daher ist $u_j = v_j - P_{W_{j-1}}(v_j)$ orthogonal bis $W_{j-1}$ durch das **Theorem auf orthogonale Projektion auf einen Unterraum**, insbesondere bis $u_1, \dots, u_{j-1}$. Der Vektor $u_j$ ist ungleich Null, da sonst $v_j = P_{W_{j-1}}(v_j)$ zu $W_{j-1}$ gehören würden, was der Unabhängigkeit von $v_1, \dots, v_j$ widerspräche. $u_j$ ist eine Kombination von $v_j$ und Vektoren von $W_{j-1}$, und umgekehrt $v_j = u_j + P_{W_{j-1}}(v_j)$, daher die beiden Sätze $\{ u_1, \dots, u_j \}$ und $\{ v_1, \dots, v_j \}$ überspannen den gleichen Unterraum.
:::
::::

:::esempio{titolo="Gram-Schmidt in Plan und Raum"}
$\mathbb{R}^2$, mit $v_1 = (3, 1)$ und $v_2 = (2, 4)$, hat man $\langle v_2, v_1 \rangle = 10$ und $\langle v_1, v_1 \rangle = 10$, also $u_2 = (2, 4) - (3, 1) = (-1, 3)$. In $\mathbb{R}^3$, mit $v_1 = (1, 1, 0)$ und $v_2 = (1, 0, 1)$ erhält man
$$
u_2 = (1, 0, 1) - \frac{1}{2}\,(1, 1, 0) = \left( \frac{1}{2}, -\frac{1}{2}, 1 \right) ,
$$
und die orthonormale Basis von $\langle v_1, v_2 \rangle$ besteht aus $\dfrac{1}{\sqrt{2}}\,(1, 1, 0)$ und $\dfrac{1}{\sqrt{6}}\,(1, -1, 2)$.

::grafico{vettori="0,0,3,1,v₁;0,0,2,4,v₂;0,0,-1,3,u₂" segmenti="3,1,2,4" xmin=-1.8 xmax=3.8 ymin=-0.6 ymax=4.4 uguale=1 titolo="Gram-Schmidt-Verfahren in $\mathbb{R}^2$. Von $v_2 = (2, 4)$ zieht man die Projektion auf $v_1$ ab, die gleich $v_1$ selbst ist. Es bleibt $u_2 = (-1, 3)$, orthogonal zu $v_1$"}

:::

:::osservazione{#gram-schmidt-nei-calcoli titolo="Gram-Schmidt in den Berechnungen"}
Die Projektionen ändern sich nicht, wenn ein Vektor $u_i$ durch ein nicht Null-Multiple davon ersetzt wird, da der Vektor $\dfrac{\langle v, u_i \rangle}{\langle u_i, u_i \rangle}\, u_i$ gleich bleibt. So kann man bei jedem Schritt $u_i$ mit einer Zahl multiplizieren, die die Nenner löscht: im Beispiel in $\mathbb{R}^3$ verwendet man $u_2 = (1, -1, 2)$ statt $\left( \dfrac{1}{2}, -\dfrac{1}{2}, 1 \right)$. Die Normalisierung erfolgt am Ende, ein für alle Mal. Wenn $u_j = 0$ während des Prozesses gewonnen wird, ist der Vektor $v_j$ eine Linearkombination der vorherigen, und der Prozess, der auf abhängige Vektoren angewendet wird, erkennt so die Abhängigkeit.
:::

## Orthogonales Komplement

:::definizione{#complemento-ortogonale titolo="Orthogonales Komplement"}
$W \subseteq \mathbb{R}^n$ soll ein Unterraum sein. Die **orthogonales Komplement** von $W$ ist die
$$
W^\perp = \{ v \in \mathbb{R}^n : \langle v, w \rangle = 0 \ \text{ für alle } w \in W \} .
$$
Es ist ein Unterraum von $\mathbb{R}^n$, durch die Bilinearität des Skalarprodukts. Wenn $W = \langle w_1, \dots, w_k \rangle$, ein Vektor orthogonal zu allen $W$ ist, wenn und nur, wenn es orthogonal zu den Spannvektoren ist, ist $W^\perp$ daher die Lösungsmenge des homogenen Systems $\langle v, w_1 \rangle = 0, \dots, \langle v, w_k \rangle = 0$, dessen Koeffizientenmatrix die Matrix mit den Spannvektoren als Zeilen ist. Für $W = \langle (1, 1, 0) \rangle$ in $\mathbb{R}^3$ hat man $W^\perp = \{ x + y = 0 \} = \langle (1, -1, 0), (0, 0, 1) \rangle$.
:::

::::teorema{#dimensione-complemento titolo="Größe der Orthogonen Ergänzung"}
$W \subseteq \mathbb{R}^n$ soll ein Unterraum sein. Dann gilt

- $\dim W^\perp = n - \dim W$;
- $\mathbb{R}^n = W \oplus W^\perp$, d. h., jeder $v \in \mathbb{R}^n$ kann als $v = w + w'$ mit $w \in W$ und $w' \in W^\perp$ geschrieben werden, und der Bestandteil in $W$ ist $w = P_W(v)$;
- $(W^\perp)^\perp = W$.

Die zweite Eigenschaft gibt zwei gleichwertige Möglichkeiten der Berechnung einer Projektion: $P_W(v)$ direkt, oder $P_W(v) = v - P_{W^\perp}(v)$, was praktisch ist, wenn $W^\perp$ hat kleinere Dimension. Bei einer Ebene in $\mathbb{R}^3$ ist zum Beispiel $W^\perp$ die Gerade, die von einem Normalenvektor $n$ und $P_W(v) = v - \operatorname{pr}_n(v)$ überspannt wird.

:::dimostrazione
$\{ w_1, \dots, w_k \}$ sei eine Basis von $W$ und $A$ sei die $k \times n$ Matrix, die die Vektoren $w_1, \dots, w_k$ als Zeilen hat. Da $W^\perp$ der Lösungssatz des homogenen Systems $Ax = 0$ und $\operatorname{rk} A = k$ ist, beträgt die Anzahl der freien Parameter $n - k$, also $\dim W^\perp = n - \dim W$. Für jeden $v$ gibt das orthogonale Projektionstheorem $v = P_W(v) + \left( v - P_W(v) \right)$ mit dem ersten Summand in $W$ und dem zweiten in $W^\perp$; außerdem $W \cap W^\perp = \{ 0 \}$, weil ein Vektor orthogonal zu sich selbst ist Null. Also ist die Summe direkt. Schließlich ist jeder Vektor von $W$ orthogonal zu allen Vektoren von $W^\perp$, also $W \subseteq (W^\perp)^\perp$; durch die erste Eigenschaft, die zweimal $\dim (W^\perp)^\perp = n - (n - k) = k = \dim W$ angewendet wird, und ein Unterraum, der in einer anderen der gleichen Dimension enthalten ist, fällt mit ihm zusammen.
:::
::::

:::richiamo{titolo="Lösungen für ein homogenes System"}
Wenn $A \in M_{k,n}(\mathbb{R})$, der Lösungssatz des Systems $Ax = 0$ ein Unterraum von $\mathbb{R}^n$ der Dimension $n - \operatorname{rk} A$ ist.
:::

:::osservazione{#complemento-forma-cartesiana titolo="Komplettierung eines Unterraumes in kartesischer Form"}
Wenn $W$ in kartesischer Form gegeben wird, das heißt, wie die Lösung von $Ax = 0$, jede Gleichung sagt, dass $x$ orthogonal zu einer Zeile von $A$ ist. So $W$ ist das orthogonale Komplement des Unterraums, der durch die Zeilen $A$ und $(W^\perp)^\perp = W$ spannt,
$$
W^\perp = \langle \text{Zeilen von } A \rangle ,
$$
der Dimension $\operatorname{rk} A$. Die beiden Konvertierungen von parametrischer zu kartesischer Form und umgekehrt werden somit zu einer Berechnung von Ergänzungen: die Ebene $W = \{ x + y - z = 0 \}$ von $\mathbb{R}^3$ hat Ergänzung $W^\perp = \langle (1, 1, -1) \rangle$, und der Vektor $(1, 1, -1)$ ist der Normalenvektor zur Ebene.

::grafico{f="x/2;-2*x" vettori="0,0,2,1;0,0,-1,2,n" etichette="1.3,0.2,w;2.3,1.55,W;-0.7,2.7,W⊥" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 titolo="In $\mathbb{R}^2$ ist das orthogonale Komplement der Geraden $W = \langle (2, 1) \rangle$ die Gerade $W^\perp = \langle (-1, 2) \rangle$ mit der Gleichung $2x + y = 0$"}

:::

:::definizione{#minimi-quadrati titolo="Lösung in Quadraten"}
$A \in M_{m,n}(\mathbb{R})$ und $b \in \mathbb{R}^m$. Wenn das System $Ax = b$ keine Lösung hat, suchen wir einen Vektor $x$, für den $Ax$ so nah wie möglich an $b$ ist. Ein Vektor $\hat{x} \in \mathbb{R}^n$ ist eine **Lösung zu den kleinsten Quadraten** des Systems, wenn
$$
\|A\hat{x} - b\| \leq \|Ax - b\| \qquad \text{für alle } x \in \mathbb{R}^n .
$$
Der Name kommt von der Tatsache, dass $\|Ax - b\|^2$ die Summe der Quadrate der Unterschiede zwischen den beiden Seiten der $m$ Gleichungen ist. Wenn das System konsistent ist, sind seine am wenigsten quadratischen Lösungen genau seine Lösungen, da diese Null Reste geben.
:::

::::teorema{#equazioni-normali titolo="Normale Gleichungen"}
$A \in M_{m,n}(\mathbb{R})$ und $b \in \mathbb{R}^m$ und $W$ werden der Unterraum von $\mathbb{R}^m$, der durch die Spalten von $A$ überspannt wird. Ein Vektor $\hat{x}$ ist eine Lösung mit einem Quadrat von $Ax = b$ *wenn und nur wenn* das System der normalen **Äquatoren löst**
$$
A^T A\, \hat{x} = A^T b ,
$$
die immer kompatibel ist; für jede Lösung $A\hat{x} = P_W(b)$. Sind die Spalten von $A$ linear unabhängig, so ist die Matrix $A^T A$ umkehrbar und die Lösung ist einzigartig:
$$
\hat{x} = (A^T A)^{-1} A^T b .
$$
Das Theorem wird verwendet, um ein Modell an experimentelle Daten anzupassen: Die unbekannten Koeffizienten des Modells sind die Komponenten von $x$, jede Messung liefert eine Gleichung, und die Messungen sind in der Regel mehr als die Koeffizienten.

:::dimostrazione
Die Vektoren $Ax$, die von $x \in \mathbb{R}^n$ variieren, sind die Linearkombinationen der Spalten $A$, d.h. die Vektoren $W$. Für das Theorem auf der **Entfernung von einem Unterraum** ist der Vektor von $W$, der $b$ am nächsten ist, $P_W(b)$ und ist der einzige. Also $\hat{x}$ ist eine minimale Quadratlösung, wenn und nur wenn $A\hat{x} = P_W(b)$, und ein Vektor $\hat{x}$ mit dieser Eigenschaft existiert, weil $P_W(b) \in W$. Für das Theorienmaterial über die Projektion bedeutet die Gleichheit $A\hat{x} = P_W(b)$, dass $b - A\hat{x}$ bei $W$, also jeder Spalte von $A$, orthogonal ist. Die skalatorischen Produkte der Spalten $A$ mit $b - A\hat{x}$ sind die Komponenten des Vektors $A^T (b - A\hat{x})$, dann wird der Zustand schreiben $A^T (b - A\hat{x}) = 0$, d.h $A^T A\, \hat{x} = A^T b$. Jetzt sind die Spalten von $A$ linear unabhängig und $A^T A\, x = 0$. Dann $\|Ax\|^2 = x^T A^T A\, x = 0$, dann $Ax = 0$ und, für die Unabhängigkeit der Spalten, $x = 0$. Das homogene System $A^T A\, x = 0$ hat nur die Lösung nichts, daher ist die quadratische Matrix $A^T A$ umkehrbar.
:::
::::

:::richiamo{titolo="Abstand zu einem Unterraum"}
Wenn $W \subseteq \mathbb{R}^n$ ein Unterraum und $v \in \mathbb{R}^n$ ist, dann $\|v - P_W(v)\| \leq \|v - w\|$ für jeden $w \in W$, mit Gleichheit nur wenn $w = P_W(v)$.
:::

:::esempio{titolo="Auf die kleinsten Quadrate gerade"}
Wir suchen die Gerade $y = c_0 + c_1 t$, die am besten zu den Punkten $(0, 1)$, $(1, 2)$ und $(2, 4)$ passt. Die Forderung, alle drei Punkte zu durchlaufen, gibt in den Unbekannten $c_0$ und $c_1$ ein inkonsequentes System:
$$
\begin{cases}
c_0 = 1 \\
c_0 + c_1 = 2 \\
c_0 + 2c_1 = 4
\end{cases}
\qquad
A = \begin{pmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{pmatrix} , \quad
b = \begin{pmatrix} 1 \\ 2 \\ 4 \end{pmatrix} .
$$
Wir berechnen $A^T A = \begin{pmatrix} 3 & 3 \\ 3 & 5 \end{pmatrix}$ und $A^T b = \begin{pmatrix} 7 \\ 10 \end{pmatrix}$, also sind die normalen Gleichungen
$$
\begin{cases}
3c_0 + 3c_1 = 7 \\
3c_0 + 5c_1 = 10
\end{cases}
$$
Die erste Gleichung aus der zweiten Gleichung wird $2c_1 = 3$, dann $c_1 = \dfrac{3}{2}$ und $c_0 = \dfrac{7}{3} - \dfrac{3}{2} = \dfrac{5}{6}$, durch die Subtrahierung der ersten Gleichung aus der zweiten Gleichung erhalten. Die kleinste Quadrate Gerade ist $y = \dfrac{5}{6} + \dfrac{3}{2}\, t$. Der Restvektor $A\hat{x} - b = \left( -\dfrac{1}{6}, \dfrac{1}{3}, -\dfrac{1}{6} \right)$ ist orthogonal zu beiden Spalten von $A$, wie das Theorem vorhersagt.

::grafico{f="5/6+3*x/2" xmin=-0.5 xmax=2.8 ymin=-0.5 ymax=5.2 punti="0,1,pieno;1,2,pieno;2,4,pieno" titolo="Die Gerade $y = \dfrac{5}{6} + \dfrac{3}{2}\, t$ minimiert die Summe der quadrierten vertikalen Abstände zu den Punkten $(0, 1)$, $(1, 2)$ und $(2, 4)$"}

:::

## Orthogonale Matrizen

:::definizione{#matrice-ortogonale titolo="Orthogonale Matrix"}
Eine Matrix $Q \in M_n(\mathbb{R})$ wird als **orthogonal** bezeichnet, wenn
$$
Q^T Q = I_n ,
$$
Das heißt, wenn $Q$ mit $Q^{-1} = Q^T$ umkehrbar ist. Der Eintrag in Position $(i, j)$ von $Q^T Q$ ist das Skalarprodukt zwischen Spalte $i$ und Spalte $j$ von $Q$, daher entspricht die Bedingung der Aussage, dass die **Spalten** von $Q$ eine orthonormale Basis von $\mathbb{R}^n$ bilden; da auch $Q Q^T = I_n$ gilt dasselbe für die Zeilen. Die Überprüfung der Orthogonalität erfordert daher nur innere Produkte zwischen Säulen, und die inverse wird durch Transposition erhalten.
:::

::::teorema{#proprieta-matrici-ortogonali titolo="Eigenschaften der Orthogonen-Matrizen"}
$Q \in M_n(\mathbb{R})$ soll orthogonal sein. Dann:

- $\langle Qu, Qv \rangle = \langle u, v \rangle$ für alle $u, v \in \mathbb{R}^n$, also $Q$ hält Normen, Abstände und Winkel;
- $\det Q = 1$ oder $\det Q = -1$;
- jeder echte Eigenwert von $Q$ ist $1$ oder $-1$;
- Das Produkt aus zwei orthogonalen Matrizen und der Umkehrung einer orthogonalen Matrix sind orthogonal.

Orthogonale Matrizen sind die Wechsel-der-Basis Matrizen zwischen orthonormalen Basen und beschreiben die starren Transformationen, die den Ursprung fixieren: Rotationen, wenn $\det Q = 1$, und Zusammensetzungen von Rotationen mit einer Reflexion, wenn $\det Q = -1$.

:::dimostrazione
Für das erste Objekt, $\langle Qu, Qv \rangle = (Qu)^T (Qv) = u^T Q^T Q\, v = u^T v = \langle u, v \rangle$. Für die zweite, durch **Multiplikativität der Determinanten** und $\det Q^T = \det Q$ folgt daraus, dass $(\det Q)^2 = \det(Q^T Q) = \det I_n = 1$. Für die dritte, wenn $Qv = \lambda v$ mit $v \neq 0$, die erste Eigenschaft gibt $\|v\| = \|Qv\| = |\lambda|\, \|v\|$, also $|\lambda| = 1$. Für den vierten, wenn $Q$ und $R$ orthogonal sind, dann $(QR)^T (QR) = R^T Q^T Q R = R^T R = I_n$ und $(Q^{-1})^T Q^{-1} = Q Q^T = I_n$.
:::
::::

:::richiamo{titolo="Determinantenmultiplikationssatz"}
Wenn $A, B \in M_n(\mathbb{R})$, dann $\det(AB) = \det A \cdot \det B$.
:::

:::esempio{titolo="Drehungen und Symmetrien der Ebene"}
Die orthogonalen Matrizen der Ordnung $2$ sind, wie $\theta \in [0, 2\pi)$ variiert,
$$
R_\theta =
\begin{pmatrix}
\cos\theta & -\sin\theta \\
\sin\theta & \cos\theta
\end{pmatrix},
\qquad
S_\theta =
\begin{pmatrix}
\cos\theta & \sin\theta \\
\sin\theta & -\cos\theta
\end{pmatrix} .
$$
Die Matrix $R_\theta$ hat Determinanten $1$ und ist die **rotation**um den Winkel $\theta$ um den Ursprung; die Matrix $S_\theta$ hat Determinanten $-1$ und ist die**Reflektion** über die Gerade durch den Ursprung, der den Winkel $\dfrac{\theta}{2}$ mit der $x$-Achse bildet. Die Spalten von $R_\theta$ sind die Bilder der Vektoren $e_1$ und $e_2$ der Standardbasis, und sie bleiben zwei orthogonale Einheitsvektoren.

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,1,0,e₁;0,0,0,1,e₂;0,0,0.866,0.5;0,0,-0.5,0.866,Re₂" etichette="0.9,0.55,Re₁" xmin=-1.4 xmax=1.5 ymin=-1.3 ymax=1.4 uguale=1 titolo="Die Drehung $R_\theta$ mit $\theta = \dfrac{\pi}{6}$ überführt die Standardbasis in die Orthonormalbasis aus den Spalten $\left( \dfrac{\sqrt{3}}{2}, \dfrac{1}{2} \right)$ und $\left( -\dfrac{1}{2}, \dfrac{\sqrt{3}}{2} \right)$"}

:::

## Der Spektralsatz

::::teorema{#matrici-simmetriche titolo="Selbstwert und Autoveteran einer symmetrischen Matrix"}
$A \in M_n(\mathbb{R})$ symmetrisch, das heißt $A^T = A$. Dann:

- $\langle Au, v \rangle = \langle u, Av \rangle$ für alle $u, v \in \mathbb{R}^n$;
- alle Wurzeln des charakteristischen Polynoms $p_A(\lambda)$ sind **real**;
- Eigenvektoren, die mit unterschiedlichen Eigenwerten assoziiert sind, sind **orthogonal**.

Die zweite Eigenschaft sorgt dafür, dass das charakteristische Polynom einer symmetrischen Matrix immer zu realen linearen Faktoren einfließt; die dritte besagt, dass die Eigenräume paarweise orthogonal sind.

:::dimostrazione
Für das erste Objekt, $\langle Au, v \rangle = (Au)^T v = u^T A^T v = u^T A v = \langle u, Av \rangle$. Für die zweite, lassen $\lambda \in \mathbb{C}$ eine Wurzel von $p_A$ und $z \in \mathbb{C}^n$ ungleich Null mit $Az = \lambda z$ sein. Konjugaten nehmend, da $A$ real ist, hat man $A \bar{z} = \bar{\lambda} \bar{z}$. Der Punkt $\bar{z}^T A z$ wird auf zwei Arten berechnet
$$
\lambda\, \bar{z}^T z = \bar{z}^T A z = (A^T \bar{z})^T z = (A \bar{z})^T z = \bar{\lambda}\, \bar{z}^T z ,
$$
und seit $\bar{z}^T z = |z_1|^2 + \dots + |z_n|^2 > 0$ bekommt man $\lambda = \bar{\lambda}$, das heißt $\lambda \in \mathbb{R}$. Für den dritten, $Au = \lambda u$ und $Av = \mu v$ mit $\lambda \neq \mu$. Durch die erste Eigenschaft
$$
\lambda \langle u, v \rangle = \langle Au, v \rangle = \langle u, Av \rangle = \mu \langle u, v \rangle ,
$$
$(\lambda - \mu) \langle u, v \rangle = 0$ und, seit $\lambda \neq \mu$, hat man $\langle u, v \rangle = 0$.
:::
::::

::::teorema{#teorema-spettrale titolo="Reales spektrales Theorem"}
Sowohl $A \in M_n(\mathbb{R})$. Folgende Bedingungen sind gleichwertig:

- $A$ ist symmetrisch;
- Es gibt eine orthonormale Basis von $\mathbb{R}^n$, bestehend aus Eigenvektoren von $A$;
- Es existiert eine orthogonale Matrix $P$, so dass $P^T A P = D$ diagonal ist.

Insbesondere **jede echte symmetrische Matrix ist diagonalisierbar**, und die diagonalisierende Matrix kann orthogonal gewählt werden, so dass $P^{-1} = P^T$. Für eine symmetrische Matrix ist es daher nicht notwendig, algebraische und geometrische Vielfachheiten zu vergleichen: Diagonalisierung ist von Anfang an gewährleistet, und die Arbeit besteht aus dem Bau $P$.

:::dimostrazione
Die zweite und die dritte Bedingung sind gleichwertig, da die Spalten von $P$ die Eigenvektoren der Basis sind und eine Matrix orthogonal ist, wenn und nur, wenn ihre Spalten orthonormal sind. Wenn der dritte hält, dann $A = P D P^T$ und $A^T = P D^T P^T = P D P^T = A$, daher $A$ symmetrisch.

Es bleibt zu beweisen, dass eine symmetrische Matrix erfüllt die dritte Bedingung, und wir gehen durch Induktion auf $n$; für $n = 1$ gibt es nichts zu beweisen. Sowohl $n \geq 2$. Durch das Theorem auf symmetrischen Matrizen hat $A$ einen realen Eigenwert $\lambda_1$; $q_1$ sei ein Eigenvektor der Norm $1$. $q_1$ auf orthonormale Basis $q_1, \dots, q_n$ von $\mathbb{R}^n$ ausdehnen, zum Beispiel mit dem Gram-Schmidt-Verfahren, und $Q$ mit diesen Säulen die orthogonale Matrix sein lassen. Die Matrix $B = Q^T A Q$ ist symmetrisch, und ihre erste Spalte ist $Q^T A q_1 = \lambda_1 Q^T q_1 = \lambda_1 e_1$; durch Symmetrie ist die erste Zeile auch $(\lambda_1, 0, \dots, 0)$, daher
$$
Q^T A Q =
\begin{pmatrix}
\lambda_1 & 0 \\
0 & A_1
\end{pmatrix}
$$
mit $A_1 \in M_{n-1}(\mathbb{R})$ symmetrisch. Durch die Induktionshypothese gibt es eine orthogonale $P_1$ der Ordnung $n - 1$ mit $P_1^T A_1 P_1 = D_1$ Diagonale. Die Matrix $P = Q \begin{pmatrix} 1 & 0 \\ 0 & P_1 \end{pmatrix}$ ist orthogonal, als Produkt von orthogonalen Matrizen, und $P^T A P = \begin{pmatrix} \lambda_1 & 0 \\ 0 & D_1 \end{pmatrix}$ ist diagonal.
:::
::::

:::osservazione{#autospazi-ortogonali titolo="Auswirkungen auf die Wohnwagen"}
Für eine symmetrische Matrix $A$ mit unterschiedlichen Eigenwerten $\lambda_1, \dots, \lambda_r$, ergibt sich aus dem Spektraltheorem und der dritten Eigenschaft symmetrischer Matrizen
$$
\mathbb{R}^n = V_{\lambda_1} \oplus \dots \oplus V_{\lambda_r},
\qquad
V_{\lambda_i} \perp V_{\lambda_j} \ \text{ für } i \neq j ,
$$
$m_a(\lambda_i) = m_g(\lambda_i)$ für alle $i$. Wenn es zwei verschiedene Eigenwerte gibt, ist jeder Eigenraum das orthogonale Komplement des anderen: $V_{\lambda_2} = V_{\lambda_1}^\perp$. Es reicht daher, den kleineren Eigenraum zu berechnen und den anderen als orthogonales Komplement zu erhalten, ohne ein zweites System. Für die Matrix $\begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$, mit Eigenwerten $4$ und $1$, erhält man $V_4 = \langle (1, 1, 1) \rangle$ und somit $V_1 = \{ x + y + z = 0 \}$.
:::

:::osservazione{#interpretazione-geometrica-spettrale titolo="Geometrische Deutung"}
Eine symmetrische Matrix wirkt auf $\mathbb{R}^n$ als Faktor-Erweiterung $\lambda_i$ entlang jeder der Richtungen, zwei bis zwei Orthogonal, der Basis der Autoveteratoren. In $\mathbb{R}^2$, wenn $A$ invertibel ist, d.h. wenn kein Eigenwert Null ist, wird der Einheitskreis in eine Ellipse transformiert, deren Achsen entlang der Eigenvektoren liegen und deren Halbachsen den absoluten Werten der Eigenwerte entsprechen. Für $A = \begin{pmatrix} 3 & 1 \\ 1 & 3 \end{pmatrix}$ sind die Eigenwerte $4$, mit Eigenvektor $(1, 1)$ und $2$, mit Eigenvektor $(1, -1)$.

::grafico{curve="cos(t),sin(t),0,6.29;3*cos(t)+sin(t),cos(t)+3*sin(t),0,6.29" vettori="0,0,2.828,2.828,Ae₁;0,0,1.414,-1.414" etichette="0.15,-1.55,Ae₂" xmin=-3.8 xmax=3.8 ymin=-3.5 ymax=3.5 uguale=1 titolo="Die Matrix $A$ mit den Zeilen $(3, 1)$ und $(1, 3)$ bildet den Einheitskreis auf eine Ellipse mit den Halbachsen $4$ und $2$ entlang der orthogonalen Eigenvektoren $e_1 = \dfrac{1}{\sqrt{2}}\,(1, 1)$ und $e_2 = \dfrac{1}{\sqrt{2}}\,(1, -1)$ ab"}

:::

## Orthogonale Diagonalisierung

:::osservazione{#metodo-diagonalizzazione-ortogonale titolo="Die Methode der orthogonalen Diagonalisierung"}
Bei einer symmetrischen $A \in M_n(\mathbb{R})$ sind die orthogonale Matrix $P$ und die diagonale Matrix $D$ mit $P^T A P = D$ wie folgt aufgebaut.

- Berechnen der Eigenwerte als Wurzeln von $p_A(\lambda) = \det(A - \lambda I)$, die durch das Spektraltheorem alle real sind.
- Für jeden Eigenwert berechnen Sie eine Basis des Eigenraums $V_\lambda$, indem Sie das homogene System $(A - \lambda I) x = 0$ lösen.
- Wenn $\dim V_\lambda \geq 2$ die Basis von $V_\lambda$ orthogonal mit dem **Gram-Schmidt-Prozess** bilden; Eigenvektoren verschiedener Eigenräume sind bereits orthogonal.
- Normalisieren Sie alle Vektoren und ordnen Sie sie als Spalten von $P$; auf der Diagonale von $D$ schreiben Sie die Eigenwerte in der gleichen Reihenfolge wie die Spalten.

Da $P$ orthogonal ist, erfordert die Prüfung $P^T A P = D$ keine Berechnung einer Umkehrung, und als Überprüfung reicht es aus, $A p = \lambda p$ auf jeder Spalte zu überprüfen.
:::

:::esempio{titolo="Eine Matrix der Reihenfolge 2"}
Sowohl $A = \begin{pmatrix} 2 & 2 \\ 2 & 5 \end{pmatrix}$. Die charakteristische Polynom ist $\lambda^2 - 7\lambda + 6 = (\lambda - 1)(\lambda - 6)$, so dass die Selbstwerte sind $1$ und $6$. Das System $(A - I)x = 0$ reduziert auf die Gleichung $x + 2y = 0$ und gibt $V_1 = \langle (2, -1) \rangle$; das System $(A - 6I)x = 0$ reduziert auf $2x - y = 0$ und gibt $V_6 = \langle (1, 2) \rangle$. Die beiden Eigenvektoren sind orthogonal, wie vorhergesagt, und nach Normalisierung
$$
P = \frac{1}{\sqrt{5}}
\begin{pmatrix}
2 & 1 \\
-1 & 2
\end{pmatrix},
\qquad
P^T A P =
\begin{pmatrix}
1 & 0 \\
0 & 6
\end{pmatrix} .
$$
:::

:::esempio{titolo="Eine Matrix der Reihenfolge 3 mit doppeltem Selbstwertwert"}
Sowohl $A = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$. Das charakteristische Polynom ist $p_A(\lambda) = -(\lambda - 1)^2 (\lambda - 4)$. Der Eigenraum $V_4$ ist mit $(1, 1, 1)$ überspannt, und $V_1$ ist die Ebene $x + y + z = 0$, mit Basis $(1, -1, 0)$, $(1, 0, -1)$. Diese beiden Vektoren sind *nicht* orthogonal, daher wird der Gram-Schmidt-Prozess innerhalb von $V_1$ angewendet:
$$
(1, 0, -1) - \frac{1}{2}\,(1, -1, 0) = \left( \frac{1}{2}, \frac{1}{2}, -1 \right) ,
$$
die durch das Mehrfach $(1, 1, -2)$ ersetzt wird. Normalisieren erhält man
$$
P =
\begin{pmatrix}
\dfrac{1}{\sqrt{2}} & \dfrac{1}{\sqrt{6}} & \dfrac{1}{\sqrt{3}} \\[10pt]
-\dfrac{1}{\sqrt{2}} & \dfrac{1}{\sqrt{6}} & \dfrac{1}{\sqrt{3}} \\[10pt]
0 & -\dfrac{2}{\sqrt{6}} & \dfrac{1}{\sqrt{3}}
\end{pmatrix},
\qquad
P^T A P =
\begin{pmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
0 & 0 & 4
\end{pmatrix} .
$$
:::

:::attenzione
Eine Matrix mit orthogonalen Spalten *nicht* Normalisiert ist nicht orthogonal. Im Beispiel der Ordnung $2$ hat die Matrix $M = \begin{pmatrix} 2 & 1 \\ -1 & 2 \end{pmatrix}$ orthogonale Spalten, aber $M^T M = 5 I_2$, daher $M^T \neq M^{-1}$ und $M^T A M = \begin{pmatrix} 5 & 0 \\ 0 & 30 \end{pmatrix}$ ist nicht die Matrix der Eigenwerte. Normalisierung ist der Schritt, der $P^T$ gleich $P^{-1}$ macht.
:::

:::osservazione{#decomposizione-spettrale titolo="Spektraldezision und Zeichen einer symmetrischen Matrix"}
Wenn $e_1, \dots, e_n$ die Spalten von $P$, mit $A e_i = \lambda_i e_i$ sind, kann die Gleichheit $A = P D P^T$ wie folgt geschrieben werden:
$$
A = \lambda_1\, e_1 e_1^T + \dots + \lambda_n\, e_n e_n^T ,
$$
wobei $e_i e_i^T$ die Matrix der orthogonalen Projektion auf die Gerade $\langle e_i \rangle$ ist. Die Formel ermöglicht es, eine symmetrische Matrix aus Eigenwerten und Eigenvektoren zu rekonstruieren. Mit der Änderung der Variablen $y = P^T x$ erhält man auch
$$
x^T A x = \lambda_1 y_1^2 + \dots + \lambda_n y_n^2 ,
$$
$x^T A x > 0$ für alle $x \neq 0$, wenn und nur, wenn alle Eigenwerte positiv sind. Die Klassifizierung kritischer Punkte mit der hessischen Matrix und die Reduktion auf kanonische Form basieren auf dieser Tatsache; für letztere beziehen wir uns auf das Thema Konik und Quadriken.
:::

## Bilinearformen und quadratische Formen

Ein Skalarprodukt ist ein Spezialfall einer symmetrischen bilinearen Form. Die zugehörigen quadratischen Formen beschreiben die Begriffe des Grades zwei in den Gleichungen der Konik und der Quadriken.

:::definizione{#forma-bilineare titolo="Zweilinearer Matrix- und zugehöriger Matrix-Form"}
Eine **bilineare Form** von $\mathbb{R}^n$ ist eine $\varphi : \mathbb{R}^n \times \mathbb{R}^n \to \mathbb{R}$ lineare Funktion in jedem der beiden Argumente:
$$
\begin{gathered}
\varphi(\alpha u + \beta w, v) = \alpha\, \varphi(u, v) + \beta\, \varphi(w, v) , \\[6pt]
\varphi(u, \alpha v + \beta w) = \alpha\, \varphi(u, v) + \beta\, \varphi(u, w) .
\end{gathered}
$$
Die Form ist **symmetrisch**, wenn $\varphi(u, v) = \varphi(v, u)$ für alle $u, v$. Die **Darstellungsmatrix** zu $\varphi$ im Vergleich zur kanonischen Basis $\{ e_1, \dots, e_n \}$ ist die Matrix $A$ Teile $a_{ij} = \varphi(e_i, e_j)$. $x = x_1 e_1 + \dots + x_n e_n$ und $y = y_1 e_1 + \dots + y_n e_n$ durch Bilinearität erweitert
$$
\varphi(x, y) = \sum_{i, j = 1}^{n} a_{ij}\, x_i\, y_j = x^T A\, y ,
$$
Die Matrix bestimmt die Form, und die Form ist symmetrisch *if und nur, wenn* $A$ symmetrisch ist. Das Standard-Skalarprodukt ist die symmetrische bilineare Form mit Matrix $I_n$. Die Form $\varphi(x, y) = x_1 y_1 + 2 x_1 y_2 + 2 x_2 y_1 - 3 x_2 y_2$ auf $\mathbb{R}^2$ hat eine Matrix $\begin{pmatrix} 1 & 2 \\ 2 & -3 \end{pmatrix}$ und ist symmetrisch.
:::

::::teorema{#cambio-di-base-forma-bilineare titolo="Grundänderung für eine Zweilinienform"}
$\varphi$ sei eine bilineare Form auf $\mathbb{R}^n$ mit Matrix $A$ in der Standardbasis, und $\mathcal{B} = \{ v_1, \dots, v_n \}$ sei eine andere Basis. Die Matrix von $\varphi$ in $\mathcal{B}$, nämlich die Matrix mit Einträgen $\varphi(v_i, v_j)$, ist
$$
A' = P^T A\, P ,
$$
wobei $P$ die invertierte Matrix ist, die er für die Spalten $v_1, \dots, v_n$ hat. Zwei mit diesem Bericht verbundene Matrizen werden als **Kongruente** bezeichnet. Die Regel unterscheidet sich von der der linearen Anwendungen, bei denen die Matrix $P^{-1} A\, P$ wird, wobei die beiden Regeln übereinstimmen, wenn $P$ orthogonal ist, weil dann $P^T = P^{-1}$. Aus diesem Grund wird eine symmetrische Matrix durch das spektrale Theorem, das eine Matrix $P$ orthogonal liefert, sowohl als lineare als auch als zweilineare Anwendung gezeichnet.

:::dimostrazione
Wenn $x'$ und $y'$ die Koordinatenspalten von zwei Vektoren in $\mathcal{B}$ sind, sind ihre Koordinaten in der Standardbasis $x = P x'$ und $y = P y'$. Ersetzen wird erreicht
$$
\varphi(x, y) = (P x')^T A\, (P y') = x'^T \left( P^T A\, P \right) y' ,
$$
Die Matrix der Form in $\mathcal{B}$ ist $P^T A\, P$. $x' = e_i$ und $y' = e_j$ ergibt $x = v_i$ und $y = v_j$, also ist Eintrag $(i, j)$ von $P^T A\, P$ $\varphi(v_i, v_j)$.
:::
::::

:::definizione{#forma-quadratica titolo="Quadratische Form"}
Die **quadratische Form**, die mit einer symmetrischen bilinearen Form $\varphi$ mit Matrix $A$ verbunden ist, ist die Funktion
$$
q(x) = \varphi(x, x) = x^T A\, x = \sum_{i = 1}^{n} a_{ii}\, x_i^2 + 2 \sum_{i < j} a_{ij}\, x_i\, x_j .
$$
Es ist ein homogenes Polynom zweiten Grades in den Komponenten von $x$. Dagegen ist jede homogene Polynom zweiten Grades eine quadratische Form, und ihre symmetrische Matrix wird durch die Diagonale der Koeffizienten der Quadrate und, außerhalb der Diagonale, durch die *Hälfte* Koeffizienten für Mischerzeugnisse:
$$
q(x, y) = 2x^2 + 6xy + y^2 \qquad \text{hat die Darstellungsmatrix} \qquad A = \begin{pmatrix} 2 & 3 \\ 3 & 1 \end{pmatrix} .
$$
Die bilineare Form wird mit der Formel $\varphi(x, y) = \dfrac{1}{2} \bigl( q(x + y) - q(x) - q(y) \bigr)$ aus der quadratischen Form wieder aufgebaut. Der zweite Teil der Gleichung eines Kegels oder einer Vierecks ist eine quadratische Form, und auf dieser Basis wird ihre Klassifizierung vorgenommen, für die man sich auf das Thema der Kegels oder Vierecks bezieht.
:::

:::definizione{#segno-forma-quadratica titolo="Zeichen einer quadratischen Form"}
Wir klassifizieren eine quadratische Form $q$ auf $\mathbb{R}^n$ und ihre symmetrische Matrix $A$ nach den Zeichen der Werte der Form:

- **Positiv definitiv** wenn $q(x) > 0$ für jeden $x \neq 0$.
- **Positive Semidefinite** wenn $q(x) \geq 0$ für alle $x$ Personen.
- **Negativ definitiv** wenn $q(x) < 0$ für alle $x \neq 0$.
- **Negativer Semidefinit** wenn $q(x) \leq 0$ für alle $x$ Personen.
- **Unbestimmt** wenn die Form sowohl positive als auch negative Werte aufweist.

Eine symmetrische Zweilinienform ist ein **Erzeugnis skalieren** *wenn und nur wenn* seine quadratische Form als positiv definiert wird. Auf $\mathbb{R}^2$ wird die Form $x^2 + y^2$ als positiv definiert; die Form $x^2$ ist als positiv und nicht definiert, da sie auf den Vektoren $(0, y)$; die Form $x^2 - y^2$ ist undefiniert.
:::

::::teorema{#segno-e-autovalori titolo="Zeichen und Eigenwerte"}
$A$ eine echte symmetrische Matrix der Ordnung $n$ mit Eigenwerten $\lambda_1, \dots, \lambda_n$ sein und $q(x) = x^T A\, x$. Also $q$ ist:

- positiv definiert *genau dann, wenn* alle Selbstwerte positiv sind;
- Es ist positiv semidefinit, wenn und nur, wenn alle Eigenwerte $\geq 0$ sind.
- Es ist negativ definitiv, wenn und nur, wenn alle Eigenwerte negativ sind, und negative semidefinite, wenn und nur, wenn sie alle $\leq 0$ sind.
- Es ist unbestimmt, wenn und nur, wenn $A$ sowohl einen positiven als auch einen negativen Eigenwert hat.

Das Zeichen wird dann von den Wurzeln des charakteristischen Polynoms gelesen, ohne die Autoveteren zu berechnen. Für eine Matrix der Ordnung $2$ genügt der entscheidende, das Produkt der beiden Selbstwerte. Wenn $\det A < 0$ Selbstwerte haben das Gegenteil Zeichen und die Form ist unbestimmt. Wenn $\det A > 0$ die Autowerte das gleiche Zeichen haben und $a_{11}\, a_{22} > a_{12}^2 \geq 0$ darauf folgt, dass $a_{11}$ und $a_{22}$ das gleiche Zeichen haben, das die Spur $\lambda_1 + \lambda_2$ ist, dann wird die Form als positiv definiert, wenn $a_{11} > 0$ als negativ definiert wird, wenn $a_{11} < 0$. Im Allgemeinen gilt das Kriterium **der wichtigsten Minderjährigen**, das sich ohne Nachweis ausstellt. Sowohl $D_k$ als auch der Hauptfaktor der Sub-Matrix, bestehend aus den ersten $k$ Zeilen und den ersten $k$ Spalten von $A$. Die Matrix $A$ wird als positiv definiert, wenn und nur wenn $D_1, \dots, D_n$ alle positiv sind, und wenn und nur wenn die Zeichen sich von $D_1 < 0$, d. h. $D_1 < 0$, $D_2 > 0$, $D_3 < 0$ usw. abwechseln.

:::dimostrazione
Für das **Spektraltheorem** gibt es eine orthogonale Matrix $P$ mit $P^T A\, P = D$, wobei $D$ die diagonale Matrix der Selbstwerte ist. Die Änderung der Variablen $x = P y$ ergibt
$$
q(x) = y^T P^T A\, P\, y = \lambda_1 y_1^2 + \dots + \lambda_n y_n^2 ,
$$
und $x \neq 0$ wenn nur $y \neq 0$, weil $P$ ist invertiert. Wenn alle Selbstwerte positiv sind, ist die Summe für jeden $y \neq 0$ positiv, so dass $q$ positiv ist. Wenn ein Selbstwertwert von $\lambda_i$ $\leq 0$ beträgt, ist der Vektor $x = P e_i$ nicht null und für ihn $y = e_i$ ist $q(x) = \lambda_i \leq 0$ und $q$ nicht als positiv definiert. Die anderen Fälle zeigen sich in gleicher Weise, indem sie $y = e_i$ mit $\lambda_i$ des gewünschten Zeichens wählen.
:::
::::

:::richiamo{titolo="Reales spektrales Theorem"}
Wenn $A$ eine echte symmetrische Matrix ist, gibt es eine orthogonale Matrix $P$, so dass $P^T A\, P$ diagonal ist, mit den Eigenwerten von $A$ auf seiner Diagonale.
:::

:::teorema{#segnatura titolo="Sylvester-Markierung und Theorem"}
$q$ sei eine quadratische Form auf $\mathbb{R}^n$ mit symmetrischer Matrix $A$. In jeder Basis, in der die Matrix von $q$ diagonal ist, sind die Zahl $p$ positiver diagonaler Einträge, die Zahl $r$ negativer Einträge und die Anzahl Nulleinträge gleich (**Sylvesters Trägheitsgesetz**). Das Paar $(p, r)$ ist die **Signatur** von $q$ und $p + r = \operatorname{rk} A$. Die orthogonale Diagonalisierung liefert eine solche Basis, so dass $p$ und $r$ die positiven und negativen Eigenwerte von $A$ mit Vielfachheit zählen. Der Beweis wird nicht erbracht. Zwei quadratische Formen auf dem gleichen Raum sind durch eine Änderung der Basis, wenn und nur, wenn sie die gleiche Signatur haben. Eine Form wird als positiv definiert, wenn die Signatur $(n, 0)$ ist, und ist undefiniert, wenn $p \geq 1$ und $r \geq 1$.
:::

:::esempio{titolo="Zeichen, Zeichen und Produkt nicht Standard klettern"}
Die Form $q(x, y, z) = x^2 + 2y^2 + 5z^2$ hat diagonale Matrix mit Elementen $1$, $2$, $5$, alle positiv, so dass es positiv definiert und hat $(3, 0)$. Die zugehörige Zweilinienform
$$
\langle u, v \rangle_{A} = u_1 v_1 + 2 u_2 v_2 + 5 u_3 v_3
$$
ist daher ein Produkt, das auf $\mathbb{R}^3$ skaliert, das sich von dem Standard unterscheidet. Im Vergleich zu diesem Produkt klettern die Träger $(2, 1, 0)$ und $(1, -1, 0)$ Sie sind rechteckig, weil $2 \cdot 1 + 2 \cdot 1 \cdot (-1) + 0 = 0$, während ihr Produkt standard skalieren gilt $1$. Die Form $q(x, y) = 2x^2 + 6xy + y^2$ hat $\begin{pmatrix} 2 & 3 \\ 3 & 1 \end{pmatrix}$ Matrix mit dem entscheidenden $2 - 9 = -7 < 0$, so dass die beiden Selbstwerte haben das Gegenteil Zeichen und die Form ist **undefiniert**, mit $(1, 1)$ Markierung.
:::
