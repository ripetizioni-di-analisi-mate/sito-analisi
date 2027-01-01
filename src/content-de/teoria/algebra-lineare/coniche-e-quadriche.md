---
titolo: "Kegelschnitte und Quadriken"
sommario: "Wie man die Matrix eines Kegelschnitts oder einer Quadrik aufstellt, die Gleichung anhand von Invarianten klassifiziert und sie mithilfe von Eigenwerten und Eigenvektoren durch Drehung und Verschiebung auf Normalform bringt."
---

## Ellipse, Hyperbel und Parabel

:::definizione{#conica titolo="Kegelschnitt"}
Eine **Kegelschnitt** ist die Gesamtheit der Punkte $(x, y)$ der Ebene, die eine Gleichung zweiten Grades erfüllen
$$
a_{11}x^2 + 2a_{12}xy + a_{22}y^2 + 2a_{13}x + 2a_{23}y + a_{33} = 0 ,
$$
mit realen Koeffizienten und $a_{11}$, $a_{12}$, $a_{22}$ nicht alle Null. Die Faktoren $2$ vor den Kreuzbegriffen und linearen Begriffen ermöglichen es, die zugehörige Matrix ohne Brüche zu schreiben. Ziel dieses Themas ist es, aus der Gleichung *welche* Kurve man behandelt und *wo* es liegt, sie durch eine Änderung der Koordinaten in eine der folgenden kanonischen Formen zu bringen.
:::

:::osservazione{#forme-canoniche-coniche titolo="Die kanonischen Formen"}
Nicht-degenerierte Konika, in einem geeigneten Bezugsrahmen, haben eine der folgenden Gleichungen, bereits aus High-School-analytische Geometrie bekannt.

- **Ellisse**: $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ mit $a \geq b > 0$; ist der Ort der Punkte mit der Summe der Entfernungen von den $(\pm c, 0)$ Feuern gleich $2a$, wobei $c^2 = a^2 - b^2$. Die Zahlen $a$ und $b$ sind die Halbachsen; für $a = b$ erhält man den Kreis.
- **Iperbole**: $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$ mit $a, b > 0$; ist der Ort der Punkte mit dem Unterschied der Entfernungen von den $(\pm c, 0)$ Feuern gleich $2a$ in absoluten Werten, wobei $c^2 = a^2 + b^2$. Die Asymptoten sind die Geraden $y = \pm \dfrac{b}{a}\, x$.
- **Parabela**: $y^2 = 2px$ mit $p > 0$; ist der Ort der Punkte, die vom Feuer $\left( \dfrac{p}{2}, 0 \right)$ und der Direktorin $x = -\dfrac{p}{2}$ entfernt sind.

In kanonischen Form sind die Koordinatenachsen Achsen der Symmetrie der Kurve und für die Ellipse und die Hyperbel ist der Ursprung ein Zentrum der Symmetrie.

::grafico{curve="3*cos(t),2*sin(t),0,6.29" punti="2.236,0,pieno,F₁;-2.236,0,pieno,F₂" xmin=-4 xmax=4 ymin=-3 ymax=3 uguale=1 titolo="Die Ellipse $\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$ mit den Halbachsen $3$ und $2$ und den Brennpunkten $(\pm\sqrt{5}, 0)$"}

::grafico{curve="2/cos(t),tan(t),-1.5,4.65" segmenti="-5,-2.5,5,2.5;-5,2.5,5,-2.5" punti="2.236,0,pieno,F₁;-2.236,0,pieno,F₂" xmin=-5 xmax=5 ymin=-3 ymax=3 uguale=1 titolo="Die Hyperbel $\dfrac{x^2}{4} - y^2 = 1$ mit den Brennpunkten $(\pm\sqrt{5}, 0)$ und den Asymptoten $y = \pm\dfrac{x}{2}$ (gestrichelt)"}

::grafico{curve="t^2/4,t,-4,4" asintoti="x=-1" punti="1,0,pieno,F" xmin=-2 xmax=5 ymin=-4 ymax=4 uguale=1 titolo="Die Parabel $y^2 = 4x$, also $p = 2$, mit Brennpunkt $(1, 0)$ und Leitgerade $x = -1$ (gestrichelt)"}

:::

## Matrix eines Kegelschnitts

:::definizione{#matrice-associata-conica titolo="Matrix mit einer Kegelstumpf"}
Die **assoziierte Matrix** der Kegelschnitt mit Gleichung $a_{11}x^2 + 2a_{12}xy + a_{22}y^2 + 2a_{13}x + 2a_{23}y + a_{33} = 0$ ist die symmetrische Matrix der Ordnung $3$
$$
A = \begin{pmatrix}
a_{11} & a_{12} & a_{13} \\
a_{12} & a_{22} & a_{23} \\
a_{13} & a_{23} & a_{33}
\end{pmatrix} ,
\qquad
A_0 = \begin{pmatrix}
a_{11} & a_{12} \\
a_{12} & a_{22}
\end{pmatrix} ,
$$
wobei $A_0$ der obere linke $2 \times 2$ Block ist, der nur die quadratischen Begriffe enthält. Mit dem Produkt row-by-column wird die Gleichung des Kegelschnitts geschrieben
$$
\begin{pmatrix} x & y & 1 \end{pmatrix} A \begin{pmatrix} x \\ y \\ 1 \end{pmatrix} = 0 ,
$$
und diese Notation ermöglicht es, Änderungen der Koordinaten als Produkte von Matrizen zu behandeln. Die Matrix enthält *die Hälfte* der Koeffizienten $xy$, $x$ und $y$.
:::

:::esempio
Für die conic $2x^2 - 4xy + 5y^2 + 2x - 6y + 1 = 0$ haben wir $a_{12} = -2$, $a_{13} = 1$, $a_{23} = -3$, daher
$$
A = \begin{pmatrix}
2 & -2 & 1 \\
-2 & 5 & -3 \\
1 & -3 & 1
\end{pmatrix} ,
\qquad
A_0 = \begin{pmatrix}
2 & -2 \\
-2 & 5
\end{pmatrix} .
$$
Die Erweiterung des Produkts $\begin{pmatrix} x & y & 1 \end{pmatrix} A \begin{pmatrix} x & y & 1 \end{pmatrix}^T$ gibt die ursprüngliche Gleichung zurück, und dies ist die schnellste Überprüfung der Matrix geschrieben.
:::

## Drehungen, Verschiebungen und Invarianten

:::definizione{#rototraslazione titolo="Drehung und Verschiebung"}
Eine **orientation-erhaltende starre Bewegung** der Ebene ist eine Änderung der Koordinaten der Form
$$
\begin{pmatrix} x \\ y \end{pmatrix} = R \begin{pmatrix} X \\ Y \end{pmatrix} + \begin{pmatrix} x_0 \\ y_0 \end{pmatrix} ,
$$
mit $R \in M_2(\mathbb{R})$ orthogonalen ($R^T R = I_2$) und $\det R = 1$. Die Spalten von $R$ sind die Einheitsvektoren der neuen Achsen $X$ und $Y$, und der Punkt $(x_0, y_0)$ ist der neue Ursprung. Eine orientierungsschonende starre Bewegung bewahrt Distanzen und Winkel, so dass sie eine Kurve in eine **kongruente** Kurve verwandelt; die Form des Kegelschnitts bleibt gleich und nur die Gleichung, die sie beschreibt, ändert sich.
:::

:::osservazione{#matrice-dopo-rototraslazione titolo="Die Matrix nach einer Rotation"}
Schreiben Sie $A$ und die Matrix der Änderung der Koordinaten in Blockform, mit $b = \begin{pmatrix} a_{13} \\ a_{23} \end{pmatrix}$ und $c = \begin{pmatrix} x_0 \\ y_0 \end{pmatrix}$:
$$
A = \begin{pmatrix} A_0 & b \\ b^T & a_{33} \end{pmatrix} ,
\qquad
T = \begin{pmatrix} R & c \\ 0 & 1 \end{pmatrix} ,
\qquad
\begin{pmatrix} x \\ y \\ 1 \end{pmatrix} = T \begin{pmatrix} X \\ Y \\ 1 \end{pmatrix} .
$$
Die Ersetzung in die Matrixform der Gleichung gibt die Matrix $A' = T^T A T$ des Kegelschnitts in den neuen Koordinaten an, und die Blockberechnung ergibt
$$
A' = \begin{pmatrix} R^T A_0 R & R^T (A_0 c + b) \\ (A_0 c + b)^T R & f(x_0, y_0) \end{pmatrix} ,
$$
wobei $f(x, y)$ die linke Seite der Gleichung des Kegelschnitts bezeichnet. Die Formel zeigt den Effekt der beiden Teile getrennt: die Rotation $R$ wirkt auf den Block $A_0$, die Verschiebung $c$ ändert die linearen Begriffe und den konstanten Term.
:::

::::teorema{#invarianti-ortogonali titolo="Orthogonal-Unveränderte"}
$A$ sei die Matrix einer Konika und $A'$ sei die Matrix derselben Konika nach einer orientierungserhaltenden starren Bewegung. Dann gilt
$$
\begin{cases}
\det A' = \det A \\[4pt]
\det A'_0 = \det A_0 \\[4pt]
\operatorname{tr} A'_0 = \operatorname{tr} A_0
\end{cases}
$$
Die drei Zahlen $I_3 = \det A$, $I_2 = \det A_0$ und $I_1 = \operatorname{tr} A_0$ werden als die **orthogonalen Invarianten** des Kegelschnitts bezeichnet. Da sie nicht vom Bezugsrahmen abhängen, können sie auf der gegebenen Gleichung berechnet und mit denen der kanonischen Form verglichen werden: Die Klassifizierung und die direkte Berechnung der kanonischen Form basieren darauf.

:::dimostrazione
Die Matrix $T$ ist eine Dreiecksmatrix, also $\det T = \det R \cdot 1 = 1$. Durch **Multiplikativität der Determinanten**
$$
\det A' = \det T^T \cdot \det A \cdot \det T = \det A .
$$
Der $2 \times 2$ Block von $A'$ ist $A'_0 = R^T A_0 R$, und da $R$ orthogonal ist, haben wir $R^T = R^{-1}$, daher $A'_0 = R^{-1} A_0 R$ ist ähnlich wie $A_0$. Ähnliche Matrizen haben das gleiche charakteristische Polynom, daher haben sie die gleiche Determinante und die gleiche Spur.
:::
::::

:::richiamo{titolo="Determinantenmultiplikationssatz"}
Wenn $A, B \in M_n(\mathbb{R})$, dann $\det(AB) = \det A \cdot \det B$.
:::

:::richiamo{titolo="Ähnliche Matrizen"}
Wenn $B = P^{-1} A P$ mit $P$ invertierbare, dann $p_B(\lambda) = p_A(\lambda)$, also $\det B = \det A$ und $\operatorname{tr} B = \operatorname{tr} A$.
:::

## Überführung in die Normalform

::::teorema{#forma-canonica-a-centro titolo="Kanonische Form der Kegeln in der Mitte"}
Lassen Sie ein Konic mit Invarianten $I_3$ und $I_2 \neq 0$ gegeben werden und lassen $\lambda_1, \lambda_2$ die Eigenwerte von $A_0$ sein. Dann gibt es eine orientierungs-erhaltende starre Bewegung, die die Gleichung des Kegelschnitts in
$$
\lambda_1 X^2 + \lambda_2 Y^2 + \frac{I_3}{I_2} = 0 .
$$
Die Rotation hat als Spalten Eigenvektoren von $A_0$ der Norm $1$; die Verschiebung verschiebt den Ursprung auf den Punkt $(x_0, y_0)$, der $A_0 c = -b$ löst, das **Zentrum** der Kegelschnitt. Das Theorem gibt die kanonische Form durch Berechnung nur die Invarianten und die Eigenwerte, ohne die Substitution durchzuführen.

:::dimostrazione
Die Matrix $A_0$ ist symmetrisch, so dass durch das **spektrale Theorem** eine orthonormale Basis von $\mathbb{R}^2$ besteht, bestehend aus Eigenvektoren $u_1, u_2$ von $A_0$, die mit $\lambda_1$ und $\lambda_2$ assoziiert sind. Die Matrix $R$ mit den Spalten $u_1$ und $u_2$ ist orthogonal und hat einen Determinanten $\pm 1$; wenn sie $-1$ entspricht, ersetzen Sie $u_2$ durch $-u_2$, das noch ein Eigenvektor ist. Dann $R^T A_0 R$ ist die Diagonalmatrix mit den Einträgen $\lambda_1$ und $\lambda_2$.

Da $\det A_0 = I_2 \neq 0$ hat das System $A_0 c = -b$ eine einzigartige Lösung $c$. Mit diesen Wahlmöglichkeiten von $R$ und $c$ ergibt sich die Formel für die Matrix nach einer orientierungs-erhaltenden starren Bewegung
$$
A' = \begin{pmatrix}
\lambda_1 & 0 & 0 \\
0 & \lambda_2 & 0 \\
0 & 0 & f(x_0, y_0)
\end{pmatrix} ,
$$
so ist die Gleichung in den neuen Koordinaten $\lambda_1 X^2 + \lambda_2 Y^2 + f(x_0, y_0) = 0$. Durch die Invarianz des Determinanten $I_3 = \det A' = \lambda_1 \lambda_2\, f(x_0, y_0) = I_2\, f(x_0, y_0)$, also $f(x_0, y_0) = \dfrac{I_3}{I_2}$.
:::
::::

:::richiamo{titolo="Spektralsatz"}
Wenn $A_0 \in M_n(\mathbb{R})$ symmetrisch ist, gibt es eine orthonormale Basis von $\mathbb{R}^n$ bestehend aus Eigenvektoren von $A_0$; die Matrix $R$, die diese Vektoren als Säulen hat, ist orthogonal und $R^T A_0 R$ ist diagonal.
:::

::::teorema{#forma-canonica-parabola titolo="Kanonische Form der Parabel"}
Lassen Sie einen Kegelschnitt mit $I_2 = 0$ und $I_3 \neq 0$ gegeben werden. Dann $I_1 \neq 0$ und es gibt eine orientierungs-erhaltende starre Bewegung, die die Gleichung in
$$
Y^2 = 2pX ,
\qquad
p = \sqrt{-\frac{I_3}{I_1^3}} ,
$$
Das heißt, der Kegelschnitt ist ein **Parabola**. Der Parameter $p$ wird allein aus den Invarianten gewonnen; die Position des Vertex und der Achse erfordert stattdessen die Berechnung in Koordinaten, die im Abschnitt auf der Parabel beschrieben wird.

:::dimostrazione
Da $\det A_0 = 0$ und $A_0$ nicht gleich Null sind, sind die Eigenwerte von $A_0$ $0$ und $I_1 \neq 0$. Eine Rotation mit Säulen $u_1 \in V_0$ und $u_2 \in V_{I_1}$ in der Regel $1$ bringt die Gleichung in Form $I_1 Y^2 + 2\beta X + 2\gamma Y + \delta = 0$, mit Matrix
$$
\begin{pmatrix}
0 & 0 & \beta \\
0 & I_1 & \gamma \\
\beta & \gamma & \delta
\end{pmatrix} ,
\qquad
\det = -I_1 \beta^2 .
$$
Durch Invarianz $-I_1\beta^2 = I_3 \neq 0$, also $\beta \neq 0$ und $\beta^2 = -\dfrac{I_3}{I_1}$. Die Verschiebung des Quadrats in $Y$ und die Faktorisierung $2\beta$ in den übrigen Begriffen bringt die Gleichung auf $I_1 Y^2 + 2\beta X = 0$, das heißt $Y^2 = -\dfrac{2\beta}{I_1}\, X$. Bei einer Drehung eines flachen Winkels, der das Zeichen bei $X$ und $Y$ ändert, ist der Koeffizienten positiv und gilt als
$$
2p = \frac{2|\beta|}{|I_1|} ,
\qquad
p = \frac{1}{|I_1|} \sqrt{-\frac{I_3}{I_1}} = \sqrt{-\frac{I_3}{I_1^3}} .
$$
:::
::::

:::osservazione{#procedura-riduzione titolo="Kürzungsverfahren"}
Um einen Kegelschnitt auf kanonischen Form zu reduzieren und in der ursprünglichen Ebene zu zeichnen, gehen Sie wie folgt vor.

- Schreiben Sie $A$ und $A_0$ und berechnen Sie $I_1$, $I_2$, $I_3$.
- Berechnen der Eigenwerte von $A_0$ und, für jeden, eines Eigenvektors der Norm $1$; mit ihnen bilden $R$, mit $\det R = 1$.
- Wenn $I_2 \neq 0$, lösen Sie das System, das die Mitte bestimmt und schreiben $\lambda_1 X^2 + \lambda_2 Y^2 + \dfrac{I_3}{I_2} = 0$; Division durch $-\dfrac{I_3}{I_2}$ die Halbachsen abgelesen werden können.
- Wenn $I_2 = 0$, schreiben Sie $Y^2 = 2pX$ und bestimmen Sie die Achse und den Vertex.

Die neue $X$-Achse ist die Gerade durch das Zentrum (oder durch den Vertex) mit der Richtung $u_1$; die neue $Y$-Achse hat die Richtung $u_2$.
:::

:::esempio{titolo="Eine gedrehte und translierte Ellipse"}
Sowohl $5x^2 - 4xy + 8y^2 - 2x - 28y - 7 = 0$. Es gilt
$$
A = \begin{pmatrix}
5 & -2 & -1 \\
-2 & 8 & -14 \\
-1 & -14 & -7
\end{pmatrix} ,
\qquad
I_3 = -1296 ,
\qquad
I_2 = 36 ,
\qquad
I_1 = 13 .
$$
Das charakteristische Polynom von $A_0$ ist $\lambda^2 - 13\lambda + 36 = (\lambda - 4)(\lambda - 9)$; die Eigenräume sind $V_4 = \langle (2, 1) \rangle$ und $V_9 = \langle (-1, 2) \rangle$. Das System, das die Mitte $5x - 2y - 1 = 0$, $-2x + 8y - 14 = 0$ ergibt $(1, 2)$ und $\dfrac{I_3}{I_2} = -36$. Daher die Orientierungs-haltende starre Bewegung
$$
\begin{pmatrix} x \\ y \end{pmatrix}
= \frac{1}{\sqrt{5}} \begin{pmatrix} 2 & -1 \\ 1 & 2 \end{pmatrix} \begin{pmatrix} X \\ Y \end{pmatrix}
+ \begin{pmatrix} 1 \\ 2 \end{pmatrix}
$$
Der Kegelschnitt wird auf $4X^2 + 9Y^2 = 36$ gebracht, also auf die **ellipse** $\dfrac{X^2}{9} + \dfrac{Y^2}{4} = 1$, mit der Halb-Hauptachse $3$ entlang der Gerade $x - 2y + 3 = 0$ und der Halb-Minor-Achse $2$ entlang der Gerade $2x + y - 4 = 0$.

::grafico{curve="1+(6*cos(t)-2*sin(t))/sqrt(5),2+(3*cos(t)+4*sin(t))/sqrt(5),0,6.29" segmenti="-2.13,0.43,4.13,3.57;0.105,3.79,1.895,0.21" vettori="1,2,1.894,2.447;1,2,0.553,2.894" etichette="1.55,1.95,u₁;0.3,2.45,u₂" punti="1,2,pieno" xmin=-2.5 xmax=4.5 ymin=-1 ymax=5 uguale=1 titolo="Die Ellipse $5x^2 - 4xy + 8y^2 - 2x - 28y - 7 = 0$ mit Mittelpunkt $(1, 2)$ und Symmetrieachsen (gestrichelt) in Richtung der Eigenvektoren $u_1 = \dfrac{(2, 1)}{\sqrt{5}}$ und $u_2 = \dfrac{(-1, 2)}{\sqrt{5}}$"}

:::

## Klassifikation der Kegelschnitte

:::definizione{#conica-degenere titolo="Entarteter Kegelschnitt"}
Eine Kegelstumpfe heißt **degener**wenn $I_3 = \det A = 0$,**nicht degenerieren** wenn $\det A \neq 0$. Degenerierte Konika sind Verbindungen zweier Geraden, real oder komplex; nicht degenerierte sind Ellipsen, Hyperbolas und Parabolas. Die Determinante der $3 \times 3$ Matrix ist daher die erste Zahl, die berechnet werden muss.
:::

::::teorema{#classificazione-coniche titolo="Einreihung nicht degenerierter Kegel"}
Lassen Sie eine Konik mit $I_3 \neq 0$ gegeben werden.

- Wenn $I_2 > 0$, ist der Kegelschnitt eine **ellipse**: real wenn $I_1 \cdot I_3 < 0$, imaginär (ohne echte Punkte) wenn $I_1 \cdot I_3 > 0$.
- Wenn $I_2 < 0$, ist der Kegelschnitt ein **Hyperbola**.
- Wenn $I_2 = 0$, ist der Kegelschnitt ein **Parabola**.

Das Kriterium verwendet nur die Determinanten und die Spur, so erkennt es der Kegelschnitt, ohne es zu reduzieren. Für $2x^2 - 4xy + 5y^2 + 2x - 6y + 1 = 0$ haben wir $I_3 = -5$, $I_2 = 6 > 0$ und $I_1 \cdot I_3 = 7 \cdot (-5) < 0$, also ist der Kegelschnitt eine **reale Ellipse**.

:::dimostrazione
Wenn $I_2 \neq 0$, durch die kanonische Form der zentralen Konika hat die Kegelschnitt Gleichung $\lambda_1 X^2 + \lambda_2 Y^2 = -\dfrac{I_3}{I_2}$, mit $\lambda_1 \lambda_2 = I_2$ und nicht Null rechts-Seite.

Wenn $I_2 > 0$, die Eigenwerte das gleiche Zeichen haben, das das Zeichen ihrer Summe $I_1$ ist, so hat die linke Seite das Zeichen von $I_1$ oder ist Null. Es gibt wirkliche Punkte, wenn und nur, wenn $-\dfrac{I_3}{I_2}$ das Zeichen $I_1$ hat, das heißt, seit $I_2 > 0$, wenn und nur, wenn $I_1 I_3 < 0$; in diesem Fall, indem wir durch die rechte Seite, erhalten wir $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} = 1$.

Wenn $I_2 < 0$, die Eigenwerte entgegengesetzte Zeichen haben; dividieren durch die rechte Seite, sind die Koeffizienten $X^2$ und $Y^2$ ein positives und ein negatives, und wir erhalten eine Hyperbel mit Querachse $X$ oder $Y$.

Wenn $I_2 = 0$, der Anspruch ist die kanonische Form der Parabel.
:::
::::

:::osservazione{#circonferenza-iperbole-equilatera titolo="Umgebungen und Hyperbeln"}
Zwei Sonderfälle können direkt von den Koeffizienten abgelesen werden.

- Eine Ellipse ist ein **Kreis** wenn und nur wenn $\lambda_1 = \lambda_2$, das heißt, wenn $A_0$ ein Vielfaches der Identität ist: $a_{11} = a_{22}$ und $a_{12} = 0$.
- Eine Hyperbel ist **equilata** (lineare asyntote, $a = b$) wenn und nur wenn $\lambda_1 = -\lambda_2$, d. h. wenn $I_1 = a_{11} + a_{22} = 0$.

Zum Beispiel $3x^2 - 8xy - 3y^2 + 2x + 14y - 13 = 0$ hat $I_3 = 125 \neq 0$, $I_2 = -25 < 0$ und $I_1 = 0$, so ist es eine rechteckige Hyperbel.
:::

## Mittelpunkt, Achsen und Asymptoten

:::definizione{#centro-conica titolo="Mitte einer Kegelstumpf"}
Ein Punkt $C$ ist **Centro** einer Kegelspindel, wenn die Kegelspindel symmetrisch gegenüber $C$ ist. Wenn $I_2 \neq 0$ der Kegelschnitt hat ein einzigartiges Zentrum $(x_0, y_0)$, die Lösung des Systems
$$
\begin{cases}
a_{11}x + a_{12}y + a_{13} = 0 \\[4pt]
a_{12}x + a_{22}y + a_{23} = 0
\end{cases}
$$
Das heißt, von $A_0 c = -b$. Tatsächlich zeigt die Verschiebung des Ursprungs in $(x_0, y_0)$, die Formel für die Matrix nach einer orientierungserhaltenden starren Bewegung mit $R$ gleich der Identitätsmatrix, dass die linearen Begriffe verschwinden; die Gleichung enthält dann nur Begriffe von Grad $2$ und $0$ und ist durch die Symmetrie $(X, Y) \mapsto (-X, -Y)$ unverändert. Aus diesem Grund werden Ellipsen und Hyperbolas **zentrale Konik** genannt, während die Parabola ($I_2 = 0$) kein Zentrum hat.
:::

:::osservazione{#assi-di-simmetria titolo="Symmetrieachsen"}
Die Achsen einer Ellipse, die kein Kreis oder eine Hyperbel ist, sind die Geraden durch die Mitte parallel zu den Eigenvektoren von $A_0$. In der kanonischen Form sind sie die $X$ und $Y$ Achsen, und die orientierungserhaltende starre Bewegung führt sie zurück zur ursprünglichen Ebene. Wenn $(l, m)$ ein Eigenvektor ist, hat die Achse die Gleichung $m(x - x_0) - l(y - y_0) = 0$. In der kanonischen Form $\lambda_1 X^2 + \lambda_2 Y^2 = -\dfrac{I_3}{I_2}$ entspricht das Quadrat der Halbachse auf der Achse, die mit $\lambda_i$ verbunden ist, $-\dfrac{I_3}{I_2 \lambda_i}$, also in der Ellipse die Achse, die mit dem Eigenwert von *kleiner* absolutem Wert verbunden ist, der Hauptachse. In der Hyperbel ist die Querachse, die die Eckpunkte enthält, die mit dem Eigenwert assoziiert ist, der das gleiche Zeichen wie $-\dfrac{I_3}{I_2}$ hat.
:::

:::osservazione{#asintoti-iperbole titolo="Hyperbel-Assynthome"}
Die Asymptote einer Hyperbel mit Zentrum $(x_0, y_0)$ sind die Geraden durch die Mitte mit Richtung $(l, m)$, so dass
$$
a_{11}l^2 + 2a_{12}lm + a_{22}m^2 = 0 ,
$$
Das heißt, die Richtungen, auf denen der quadratische Teil verschwindet. Gleichermaßen hat das Paar der Asymptoten Gleichung $f(x, y) - f(x_0, y_0) = 0$, ein degeneriertes Konika mit dem gleichen Zentrum und den gleichen quadratischen Begriffen. In kanonischen Form gibt diese Regel $\lambda_1 X^2 + \lambda_2 Y^2 = 0$, d.h. die Zeilen $Y = \pm \sqrt{-\dfrac{\lambda_1}{\lambda_2}}\, X$, die die Asymptoten $Y = \pm \dfrac{b}{a}\, X$ der kanonischen Form sind.
:::

:::esempio{titolo="Eine gleichseitige Hyperbel"}
Die Kegelschnitt $xy - 1 = 0$ hat $a_{12} = \dfrac{1}{2}$ und alle anderen Koeffizienten Null außer $a_{33} = -1$, daher $I_3 = \dfrac{1}{4}$, $I_2 = -\dfrac{1}{4}$, $I_1 = 0$, daher ist es eine **rektanguläre Hyperbel**. Das Zentrum ist der Ursprung. Die Eigenwerte von $A_0$ sind $\pm \dfrac{1}{2}$, mit Eigenvektoren $(1, 1)$ und $(-1, 1)$, also sind die Achsen die Bisektoren $y = x$ und $y = -x$. Da $\dfrac{I_3}{I_2} = -1$ ist die kanonische Form
$$
\frac{1}{2}X^2 - \frac{1}{2}Y^2 = 1 ,
\qquad
\frac{X^2}{2} - \frac{Y^2}{2} = 1 ,
$$
mit Halbachsen $\sqrt{2}$. Die Bedingung für die Asymptoten ist $lm = 0$, also sind die Asymptoten die Koordinatenachsen.

::grafico{f="1/x" segmenti="-3.2,-3.2,3.2,3.2;-3.2,3.2,3.2,-3.2" punti="1,1,pieno;-1,-1,pieno" xmin=-4 xmax=4 ymin=-3.5 ymax=3.5 uguale=1 titolo="Die gleichseitige Hyperbel $xy = 1$ mit Hauptachse $y = x$ und Nebenachse $y = -x$ (gestrichelt), Scheiteln $(1, 1)$ und $(-1, -1)$ und den Koordinatenachsen als Asymptoten"}

:::

## Achse und Scheitelpunkt der Parabel

:::osservazione{#asse-e-vertice-parabola titolo="Achse und Scheitelpunkt einer Parabel"}
Wenn $I_2 = 0$, der quadratische Teil ein Quadrat ist und bis zur Multiplikation der Gleichung mit $-1$, haben wir $a_{11}x^2 + 2a_{12}xy + a_{22}y^2 = (\alpha x + \beta y)^2$. Die Gleichung in der Form umschreiben
$$
(\alpha x + \beta y + t)^2 = \gamma x + \delta y + \varepsilon ,
$$
mit $t$ gewählt, so dass die Geraden $\alpha x + \beta y + t = 0$ und $\gamma x + \delta y + \varepsilon = 0$ senkrecht sind, das heißt $\alpha\gamma + \beta\delta = 0$. Die erste Gerade ist die **Achse** der Parabel, die zweite die Tangente am Vertex und die **Vertex** ist deren Schnittpunkt. Der Grund ist, dass die unterzeichneten Entfernungen von den beiden Geraden,
$$
Y = \frac{\alpha x + \beta y + t}{\sqrt{\alpha^2 + \beta^2}} ,
\qquad
X = \frac{\gamma x + \delta y + \varepsilon}{\sqrt{\gamma^2 + \delta^2}} ,
$$
sind Koordinaten in einem neuen orthogonalen kartesischen Bezugsrahmen, in dem die Gleichung $(\alpha^2 + \beta^2)\, Y^2 = \sqrt{\gamma^2 + \delta^2}\; X$, d.h. $Y^2 = 2pX$, wird.
:::

:::esempio{titolo="Eine Parabel mit der Achse über die Bisektorin"}
Sowohl $x^2 - 2xy + y^2 - 4x - 4y = 0$. Wir haben $I_2 = 0$, $I_1 = 2$ und $I_3 = -16$, also ist es eine **Parabel** mit $p = \sqrt{\dfrac{16}{8}} = \sqrt{2}$. Der quadratische Teil ist $(x - y)^2$, und die Gleichung kann bereits geschrieben werden
$$
(x - y)^2 = 4x + 4y ,
$$
mit den Geraden $x - y = 0$ und $x + y = 0$ senkrecht, seit $1 \cdot 4 + (-1) \cdot 4 = 0$; daher $t = 0$. Die Achse ist die Gerade $y = x$, die Tangente am Vertex ist $y = -x$ und der Vertex ist der Ursprung. Mit $X = \dfrac{x + y}{\sqrt{2}}$ und $Y = \dfrac{x - y}{\sqrt{2}}$ wird die Gleichung $2Y^2 = 4\sqrt{2}\, X$, d.h. $Y^2 = 2\sqrt{2}\, X$, in Übereinstimmung mit dem Wert von $p$, der aus den Invarianten gewonnen wird.

::grafico{curve="t^2/2+t,t^2/2-t,-5,5" segmenti="-1.5,-1.5,6.5,6.5;-2,2,2,-2" punti="0,0,pieno,V;4,0,pieno;0,4,pieno" xmin=-2.5 xmax=7 ymin=-2.5 ymax=7 uguale=1 titolo="Die Parabel $(x - y)^2 = 4(x + y)$ mit Achse $y = x$ und Scheiteltangente $y = -x$ (gestrichelt) und Scheitel im Ursprung"}

:::

## Entartete Kegelschnitte und Kegelschnitte mit Parameter

::::teorema{#coniche-degeneri titolo="Einstufung der Zahnkonen"}
Lassen Sie eine Konik mit $I_3 = 0$ gegeben werden.

- Wenn $I_2 < 0$, der Kegelschnitt ist die Vereinigung von **zwei echten Geraden, die sich** in der Mitte.
- Wenn $I_2 > 0$, ist die Konik die Vereinigung von zwei komplexen Konjugatlinien, die sich in der Mitte, die ihr *nur* real Punkt ist.
- Wenn $I_2 = 0$, ist die Konik die Vereinigung von **zwei parallelen Geraden**, real und deutlich, komplexe Konjugat, oder zufällig; sie sind zufällig, wenn und nur wenn $\operatorname{rk} A = 1$.

Um die beiden Zeilen zu schreiben, faktorisieren Sie das Polynom, zum Beispiel indem Sie die Gleichung als quadratische Gleichung in einer der beiden Variablen lösen, deren Diskriminant sich als ein perfektes Quadrat erweist.

:::dimostrazione
Wenn $I_2 \neq 0$, die kanonische Form $\lambda_1 X^2 + \lambda_2 Y^2 = 0$ ist. Bei Eigenwerten gegenüberliegenden Zeichen sind die linksseitigen Faktoren wie $\left( \sqrt{|\lambda_1|}\, X - \sqrt{|\lambda_2|}\, Y \right)\left( \sqrt{|\lambda_1|}\, X + \sqrt{|\lambda_2|}\, Y \right)$, ein Produkt aus zwei realen linearen Faktoren, bei Eigenwerten desselben Zeichens ist die einzige echte Lösung $X = Y = 0$. Wenn $I_2 = 0$, mit der Rotation für die Parabel verwendet wird die Gleichung $I_1 Y^2 + 2\beta X + 2\gamma Y + \delta = 0$ mit $-I_1 \beta^2 = I_3 = 0$, daher $\beta = 0$ und die Gleichung $I_1 Y^2 + 2\gamma Y + \delta = 0$ enthält nur $Y$; seine zwei Wurzeln, real und deutlich, zufällig oder komplex, geben zwei Zeilen $Y = \text{konstant}$.
:::
::::

:::esempio{titolo="Zwei gerade Unfälle"}
Der Kegelschnitt $x^2 - y^2 + 2x + 4y - 3 = 0$ hat
$$
A = \begin{pmatrix}
1 & 0 & 1 \\
0 & -1 & 2 \\
1 & 2 & -3
\end{pmatrix} ,
\qquad
I_3 = 0 ,
\qquad
I_2 = -1 < 0 ,
$$
also besteht es aus zwei echten Schnittlinien. Die Quadrate zu vervollständigen gibt $(x + 1)^2 - (y - 2)^2 = 0$, und die Differenz der Quadrate Faktoren als
$$
(x - y + 3)(x + y - 1) = 0 .
$$
Die beiden Geraden treffen sich im Zentrum $(-1, 2)$.

::grafico{f="x+3;1-x" punti="-1,2,pieno" xmin=-5 xmax=3 ymin=-2 ymax=5 uguale=1 titolo="Der entartete Kegelschnitt $x^2 - y^2 + 2x + 4y - 3 = 0$ besteht aus den Geraden $x - y + 3 = 0$ (farbig) und $x + y - 1 = 0$ (gestrichelt), die sich im Mittelpunkt $(-1, 2)$ schneiden"}

:::

:::osservazione{#coniche-con-parametro titolo="Kegel mit Parameter"}
Wenn die Gleichung von einem Parameter $k$ abhängt, sind die Invarianten $I_3(k)$, $I_2(k)$ und $I_1(k)$ Polynome in $k$. Man findet die Nullen von $I_3(k)$, die die degenerierten Konika geben, und die Studie des Zeichens von $I_2(k)$ trennt Ellipsen, Parabola und Hyperbolas; für die Werte mit $I_2 > 0$ unterscheidet das Zeichen von $I_1 I_3$ echte Ellipsen von imaginären. Die degenerierten Werte von $k$ werden getrennt untersucht, indem sie in die Gleichung ersetzt werden.
:::

:::esempio
Für $x^2 + 2kxy + y^2 - 1 = 0$ gilt
$$
I_3 = k^2 - 1 ,
\qquad
I_2 = 1 - k^2 ,
\qquad
I_1 = 2 .
$$
Für $k = \pm 1$ ist der Kegelschnitt degeneriert und die Gleichung wird $(x \pm y)^2 = 1$, das heißt die beiden parallelen Geraden $x \pm y = 1$ und $x \pm y = -1$. Für $|k| < 1$ haben wir $I_2 > 0$ und $I_1 I_3 = 2(k^2 - 1) < 0$, also eine **reale Ellipse**, die für $k = 0$ der Kreis $x^2 + y^2 = 1$ ist. Für $|k| > 1$ haben wir $I_2 < 0$, also eine **Hyperbel**.
:::

## Quadriken und ihre Matrix

:::definizione{#quadrica titolo="Quadrisch und zugehörige Matrix"}
Ein **quadrat** ist die Gesamtheit der Punkte $(x, y, z)$ des Raumes, die eine Gleichung zweiten Grades erfüllen
$$
\begin{aligned}
&a_{11}x^2 + a_{22}y^2 + a_{33}z^2 + 2a_{12}xy + 2a_{13}xz + 2a_{23}yz \\[4pt]
&\quad + 2a_{14}x + 2a_{24}y + 2a_{34}z + a_{44} = 0 .
\end{aligned}
$$
Wie bei Kegeln ist die **assoziierte Matrix** die symmetrische Matrix $A = (a_{ij})$ der Ordnung $4$, und $A_0$ der Block $3 \times 3$ der Begriffe zweiter Klasse:
$$
A = \begin{pmatrix}
a_{11} & a_{12} & a_{13} & a_{14} \\
a_{12} & a_{22} & a_{23} & a_{24} \\
a_{13} & a_{23} & a_{33} & a_{34} \\
a_{14} & a_{24} & a_{34} & a_{44}
\end{pmatrix} .
$$
Die Quadrik wird **degeneriert** genannt, wenn $\det A = 0$. Die Invarianten unter orientierungsschonenden starren Bewegungen des Raumes sind $\det A$ und die Eigenwerte von $A_0$ mit dem gleichen Beweis wie bei Koniken.
:::

:::teorema{#forma-canonica-quadriche titolo="Kanonische Form der Karikatur"}
Lassen Sie eine Quadrik mit Matrix $A$ und $\lambda_1, \lambda_2, \lambda_3$ die Eigenwerte von $A_0$ geben.

- Wenn $\det A_0 \neq 0$, das Quadrat hat eine einzigartige Mitte, die Lösung von $A_0 c = -b$ mit $b = (a_{14}, a_{24}, a_{34})^T$, und eine orientierungssichere starre Bewegung bringt es auf $\lambda_1 X^2 + \lambda_2 Y^2 + \lambda_3 Z^2 + \dfrac{\det A}{\det A_0} = 0$.
- Wenn $\det A_0 = 0$ und $\det A \neq 0$, dann $\operatorname{rk} A_0 = 2$ und, um $\lambda_1, \lambda_2$ die nichtzero Eigenwerte zu nennen, bringt eine orientierungserhaltende starre Bewegung sie zu $\lambda_1 X^2 + \lambda_2 Y^2 = 2qZ$, mit $q^2 = -\dfrac{\det A}{\lambda_1 \lambda_2}$.

Der Beweis wiederholt die für Konik mit der Matrix der orientierungserhaltenden starren Bewegung der Ordnung $4$: die Rotation diagonalisiert $A_0$ durch das Spektraltheorem und die Verschiebung beseitigt die linearen Begriffe, die beseitigt werden können. Der zweite Fall ergibt sich aus der Berechnung $\det A' = -\lambda_1 \lambda_2\, q^2$ für die Matrix der Form $\lambda_1 X^2 + \lambda_2 Y^2 - 2qZ = 0$.
:::

## Klassifikation der Quadriken

:::definizione{#quadriche-non-degeneri titolo="Nicht entartende Quadrate"}
Die nicht-degenerierten Quadriken, in kanonischen Form mit $a, b, c > 0$, sind die folgenden.

- **Ellissoid**: $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} + \dfrac{Z^2}{c^2} = 1$; die Abschnitte mit parallelen Ebenen zu den koordinierten Ebenen sind ellipsiert, oder nur ein Punkt oder ein leerer Satz für die Ebenen weiter vom Zentrum entfernt. Wenn zwei Halbachsen gleich sind, ist es ein Ellipsoid der Drehung, wenn alle drei gleich sind, ist es eine Kugel.
- **Hyperboloid an einer Schicht**: $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} - \dfrac{Z^2}{c^2} = 1$; die Abschnitte mit $Z = \text{konstant}$ sind ellipsiert, die mit $X = 0$ oder $Y = 0$ sind hyperbolisch. Es ist eine verbundene Oberfläche.
- **Zwei-Feder-Hyperboloid**: $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} - \dfrac{Z^2}{c^2} = -1$; hat keine Punkte mit $|Z| < c$, dann besteht es aus zwei getrennten Teilen.
- **Elliptisches Parabeloid**: $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} = 2Z$; die Abschnitte mit $Z = \text{konstant} > 0$ sind ellipsiert.
- **Perosolide hyperbolisch** (Sella): $\dfrac{X^2}{a^2} - \dfrac{Y^2}{b^2} = 2Z$; die Abschnitte mit $X = 0$ und $Y = 0$ sind Parabeln mit entgegengesetzten Konkavitäten.

Es gibt auch den imaginären Ellipsoid $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} + \dfrac{Z^2}{c^2} = -1$, ohne echte Punkte.

::grafico{curve="1/cos(t),tan(t),-1.5,4.65;tan(t),1/cos(t),-1.5,4.65" segmenti="-3.5,-3.5,3.5,3.5;-3.5,3.5,3.5,-3.5" nomi="x,z" xmin=-4 xmax=4 ymin=-3.5 ymax=3.5 uguale=1 titolo="Schnitte mit der Ebene $y = 0$. Die Hyperbel $x^2 - z^2 = 1$ gehört zum einschaligen Hyperboloid $x^2 + y^2 - z^2 = 1$ (farbig), die Hyperbel $z^2 - x^2 = 1$ zum zweischaligen Hyperboloid $x^2 + y^2 - z^2 = -1$ (gestrichelt). Die Geraden $z = \pm x$ bilden den Schnitt mit dem Kegel $x^2 + y^2 = z^2$"}

::grafico{f="x^2/2;-x^2/2" nomi="x,z" xmin=-3 xmax=3 ymin=-3.5 ymax=3.5 uguale=1 titolo="Beim hyperbolischen Paraboloid $x^2 - y^2 = 2z$ ergibt der Schnitt mit $y = 0$ die Parabel $z = \dfrac{x^2}{2}$ (farbig), der Schnitt mit $x = 0$ die Parabel $z = -\dfrac{y^2}{2}$ (gestrichelt, mit $y$ auf der horizontalen Achse)"}

:::

:::definizione{#coni-e-cilindri titolo="Kegel und Zylinder"}
Die degenerierten Quadriken mit $\operatorname{rk} A = 3$ sind Kegel und Zylinder.

- **Cono**, wenn $\det A_0 \neq 0$: $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} - \dfrac{Z^2}{c^2} = 0$, mit Gipfel in der Mitte. Wenn die Eigenwerte von $A_0$ das gleiche Zeichen haben, hat die Gleichung $\lambda_1 X^2 + \lambda_2 Y^2 + \lambda_3 Z^2 = 0$ den Vertex als seinen einzigen realen Punkt.
- **Cilindro**, wenn $\det A_0 = 0$: Die kanonische Gleichung nicht $Z$ enthält und die eines Kegels der Ebene $XY$ ist, so dass der Zylinder **elliptico**$\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} = 1$,**Hyperbolic**$\dfrac{X^2}{a^2} - \dfrac{Y^2}{b^2} = 1$ oder**parabolic** $Y^2 = 2pX$ ist oder der eingebildete Zylinder $\dfrac{X^2}{a^2} + \dfrac{Y^2}{b^2} = -1$ ohne tatsächliche Punkte ist.

Wenn $\operatorname{rk} A \leq 2$, das Quadrat ist ein Paar von Ebenen, real oder komplex, deutlich oder zufällig.
:::

::::teorema{#riconoscimento-quadriche titolo="Anerkennung nicht degenerierter Quadriker"}
Lassen Sie eine Quadrik mit $\det A \neq 0$ gegeben werden.

- Wenn $\det A_0 \neq 0$ und die Eigenwerte von $A_0$ dasselbe Zeichen haben, ist die Quadrik ein **ellipsoid**: real wenn $\det A < 0$, imaginär wenn $\det A > 0$.
- Wenn $\det A_0 \neq 0$ und die Eigenwerte von $A_0$ nicht alle das gleiche Zeichen haben, ist die Quadrik ein **hyperboloid**: von einem Blatt wenn $\det A > 0$, von zwei Blatt wenn $\det A < 0$.
- Wenn $\det A_0 = 0$, die Quadrik ist ein **Paraboloid**: elliptisch wenn $\det A < 0$, hyperbolisch wenn $\det A > 0$.

Das Zeichen $\det A$ und die Zeichen der Eigenwerte reichen daher aus, um das Quadrat zu erkennen. Für $x^2 + 2y^2 + 2yz + 2z^2 - 4 = 0$ sind die Eigenwerte von $A_0$ $1, 1, 3$, alle von demselben Zeichen und $\det A = 3 \cdot (-4) = -12 < 0$, also die kanonische Form $X^2 + Y^2 + 3Z^2 = 4$, ein **realer Ellipsoid** der Drehung.

:::dimostrazione
Wenn $\det A_0 \neq 0$, die kanonischen Form ist $\lambda_1 X^2 + \lambda_2 Y^2 + \lambda_3 Z^2 = -h$ mit $h = \dfrac{\det A}{\det A_0}$, daher $\det A = \lambda_1 \lambda_2 \lambda_3\, h$. Das Zeichen der gesamten Gleichung zu ändern, was das Zeichen $\det A$ nicht ändert, weil $A$ Ordnung $4$ hat, können wir davon ausgehen, dass mindestens zwei Eigenwerte positiv sind. Bei drei positiven Eigenwerten entspricht $\det A < 0$ $h < 0$, also einer positiven rechten Seite, also einem echten Ellipsoid; $\det A > 0$ gibt eine negative rechte Seite und keine echten Punkte. $\lambda_1, \lambda_2 > 0 > \lambda_3$, $\det A > 0$ entspricht $h < 0$, d.h. $\lambda_1 X^2 + \lambda_2 Y^2 - |\lambda_3| Z^2 = |h| > 0$, einem Hyperboloid eines Blattes; $\det A < 0$ gibt eine negative rechte Seite, also ein Hyperboloid von zwei Blatt. Wenn $\det A_0 = 0$, aus der kanonischen Form $\det A = -\lambda_1 \lambda_2\, q^2$, so $\det A < 0$ entspricht $\lambda_1 \lambda_2 > 0$, elliptische Paraboloid, und $\det A > 0$ bis $\lambda_1 \lambda_2 < 0$, hyperbolische Paraboloid.
:::
::::
