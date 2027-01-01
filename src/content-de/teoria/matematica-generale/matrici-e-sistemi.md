---
titolo: "Matrizen, Determinanten und lineare Gleichungssysteme"
sommario: "Matrizenrechnung, Determinante, Inverse und Rang, Lösbarkeit linearer Gleichungssysteme mit und ohne Parameter, Cramersche Regel, Satz von Rouché-Capelli und Gauß-Verfahren. Anwendungen auf das Gleichgewicht zweier Märkte und das Leontief-Modell."
---

## Matrizen und Rechenoperationen

:::definizione{#matrice titolo="Matrix"}
Eine **Matrix** $m \times n$ ist eine rechteckige Anordnung reeller Zahlen in $m$ Zeilen und $n$ Spalten:
$$
A = \begin{pmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & & \vdots \\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{pmatrix} .
$$
Die Zahl $a_{ij}$ ist die Zahl **Element** von Platz $(i, j)$, d. h. Zeile $i$ und Spalte $j$, und es wird auch $A = (a_{ij})$ eingetragen. Eine Matrix $1 \times n$ ist ein **Line-Vektor**, eine Matrix $m \times 1$ ist ein **Line**Vektor. Zum Beispiel
$$
A = \begin{pmatrix} 1 & 2 & 0 \\ 3 & -1 & 4 \end{pmatrix}
$$
ist eine $2 \times 3$ Matrix mit $a_{12} = 2$ und $a_{23} = 4$. Die Matrizen sammeln die Koeffizienten eines linearen Systems in einem Objekt oder in der Tabelle.
:::

:::definizione{#somma-e-prodotto-per-scalare titolo="Addition und Skalarmultiplikation"}
$A = (a_{ij})$ und $B = (b_{ij})$ sollen zwei $m \times n$ Matrizen sein und $\lambda \in \mathbb{R}$. Die **sum**$A + B$ und**multiplizieren durch den Skalar** $\lambda$ sind durch Eintrag definiert:
$$
A + B = (a_{ij} + b_{ij}),
\qquad
\lambda A = (\lambda\, a_{ij}) .
$$
Die Summe ist definiert als *nur* zwischen Matrizen mit den gleichen Dimensionen und ist wechselseitig und assoziativ; die Matrix ohne $O$ ist das neutrale Element. Die Matrix $A$ der vorstehenden Definition und $B = \begin{pmatrix} 2 & 0 & 1 \\ -1 & 1 & 2 \end{pmatrix}$
$$
A + B = \begin{pmatrix} 3 & 2 & 1 \\ 2 & 0 & 6 \end{pmatrix},
\qquad
2A = \begin{pmatrix} 2 & 4 & 0 \\ 6 & -2 & 8 \end{pmatrix} .
$$
:::

:::definizione{#prodotto-righe-per-colonne titolo="Matrixprodukt nach dem Zeile-mal-Spalte-Prinzip"}
Säano $A$ eine Matrix $m \times n$ und $B$ eine Matrix $n \times p$, d.h. die Anzahl der Spalten $A$ entspricht der Anzahl der Zeilen $B$. **Produkt** $AB$ ist die Matrix $m \times p$, deren Platzelement $(i, j)$ durch Multiplikation der Zeile $i$ von $A$ mit der Spalte $j$ von $B$, Element pro Element, und durch Addition von:
$$
(AB)_{ij} = a_{i1} b_{1j} + a_{i2} b_{2j} + \dots + a_{in} b_{nj} = \sum_{k = 1}^{n} a_{ik}\, b_{kj} .
$$
Für $A = \begin{pmatrix} 1 & 2 & 0 \\ 3 & -1 & 4 \end{pmatrix}$ Größen $2 \times 3$ und $C = \begin{pmatrix} 1 & 0 \\ 2 & 1 \\ -1 & 3 \end{pmatrix}$ Größen $3 \times 2$ hat das Produkt $AC$ Größen $2 \times 2$:
$$
AC = \begin{pmatrix}
1 + 4 + 0 & 0 + 2 + 0 \\
3 - 2 - 4 & 0 - 1 + 12
\end{pmatrix}
= \begin{pmatrix} 5 & 2 \\ -3 & 11 \end{pmatrix} .
$$
Das Produkt $CA$ ist dagegen eine $3 \times 3$ Matrix.
:::

:::teorema{#proprieta-del-prodotto titolo="Eigenschaften des Produkts"}
Für Matrizen mit Dimensionen, die die Erzeugnisse und Beträge definieren, und für alle $\lambda \in \mathbb{R}$:

- Assoziierbarkeit: $(AB)C = A(BC)$;
- Verteilung: $A(B + C) = AB + AC$ und $(A + B)C = AC + BC$;
- Kompatibilität mit Skalarn: $(\lambda A)B = A(\lambda B) = \lambda\,(AB)$.

Die Eigenschaften folgen durch das Schreiben des allgemeinen Elements der beiden Seiten. Für die Gemeinschaft wird $ABC$ ohne Klammern geschrieben, und für eine quadratische Matrix werden die Potenzen $A^2 = AA$, $A^3 = AAA$ usw. definiert.
:::

:::attenzione
Das Matrixprodukt ist *nicht* komutativ, auch wenn $AB$ und $BA$ definiert sind und die gleichen Dimensionen haben. Zum Beispiel
$$
\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}
\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}
= \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix},
\qquad
\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}
\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}
= \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix} .
$$
Das Produkt zweier von null verschiedener Matrizen kann die Nullmatrix sein. Beispielsweise gilt $\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix} = O$. Aus $AB = O$ folgt somit *nicht*, dass $A = O$ oder $B = O$ gilt.
:::

:::definizione{#trasposta titolo="Transponierte Matrix"}
Für eine Matrix $A$ der Größe $m \times n$ ist ihre **transpose** die Matrix $A^{T}$ der Größe $n \times m$, deren Reihen die Spalten von $A$ sind, also $(A^{T})_{ij} = a_{ji}$. Valgono
$$
(A + B)^{T} = A^{T} + B^{T},
\qquad
(\lambda A)^{T} = \lambda A^{T},
\qquad
(AB)^{T} = B^{T} A^{T} ,
$$
und in der letzten Formel wird die Reihenfolge der Faktoren umgekehrt. Zum Beispiel $\begin{pmatrix} 1 & 2 & 0 \\ 3 & -1 & 4 \end{pmatrix}^{T} = \begin{pmatrix} 1 & 3 \\ 2 & -1 \\ 0 & 4 \end{pmatrix}$.
:::

## Quadratische Matrizen

:::definizione{#matrice-quadrata titolo="Quadratische Matrix und Einheitsmatrix"}
Eine Matrix ist **quadrat** der Ordnung $n$, wenn sie $n$ Zeilen und $n$ Spalten hat. Die Einträge $a_{11}, a_{22}, \dots, a_{nn}$ bilden die **Hauptdiagonale**. Die **Identitätsmatrix** $I_n$ ist die quadratische Matrix der Ordnung $n$ mit $1$ auf der Hauptdiagonale und $0$ anderswo:
$$
I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix},
\qquad
I_3 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix} .
$$
Für jede Matrix $A$ Quadrate der Ordnung $n$ beträgt $A I_n = I_n A = A$, da das Produkt von $A$ für Spalte $j$ von $I_n$ die Spalte $j$ von $A$ ist; im Produkt der Matrizen hat die Identität somit die Rolle der Nummer $1$.
:::

:::definizione{#matrici-diagonali-e-triangolari titolo="Diagonal- und Dreiecksmatrizen"}
$A$ sei eine quadratische Matrix der Ordnung $n$.

- $A$ ist **Diagonal** wenn $a_{ij} = 0$ für jeden $i \neq j$, d.h. wenn die Einträge von der Hauptdiagonale Null sind.
- $A$ ist **oberes Dreieck**, wenn $a_{ij} = 0$ für jeden $i > j$, d.h. wenn die Einträge unter der Hauptdiagonale Null sind.
- $A$ ist **untere Dreieckslinie**, wenn $a_{ij} = 0$ für jeden $i < j$.

Das Produkt aus zwei Diagonalen ist diagonal und wird durch Multiplikation der entsprechenden Diagonalen gebildet, so dass die Potenz einer Diagonalen-Matrix sofort berechnet wird:
$$
\begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix}^{3} = \begin{pmatrix} 8 & 0 \\ 0 & -1 \end{pmatrix} .
$$
Gaußsche Elimination verwandelt eine quadratische Matrix in eine obere Dreiecksmatrix, deren Determinante das Produkt der Diagonalen ist.
:::

:::definizione{#matrice-simmetrica titolo="Symmetrische Matrix"}
Eine quadratische Matrix $A$ ist **symmetrisch** wenn $A^{T} = A$, d. h. wenn $a_{ij} = a_{ji}$ für jede $i$ und $j$; die Elemente symmetrisch zur Hauptdiagonale angeordnet sind. Zum Beispiel ist $\begin{pmatrix} 1 & 4 \\ 4 & -3 \end{pmatrix}$ symmetrisch. Für jede Matrix $B$ die Matrix $B B^{T}$ ist symmetrisch, da $(B B^{T})^{T} = (B^{T})^{T} B^{T} = B B^{T}$. Die symmetrischen Matrizen erscheinen in der Untersuchung der Funktionen von zwei Variablen, wo die Hesse-Matrix symmetrisch für das Schwarze Theorem ist.
:::

## Determinante

:::definizione{#determinante-2x2 titolo="Determinante einer 2 × 2-Matrix"}
Die **determinante** einer Quadratmatrix der Ordnung $2$ ist die Zahl
$$
\det \begin{pmatrix} a & b \\ c & d \end{pmatrix} = \begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc ,
$$
das Produkt der Hauptdiagonalen abzüglich des Produkts der anderen diagonalen Elemente. Zum Beispiel $\begin{vmatrix} 4 & 1 \\ 1 & 3 \end{vmatrix} = 12 - 1 = 11$. Der Betrag des Determinanten ist der Bereich des Parallelogramms, das die Vektoren Zeile $(a, b)$ und $(c, d)$ hat; insbesondere ist die Determinante genau dann ungültig, wenn die beiden Zeilen proportional sind und das Parallelogramm auf einer Geraden zerdrückt wird.

::grafico{area="3*x;x/4;0;1|3+(x-1)/4;x/4;1;4|3+(x-1)/4;1+3*(x-4);4;5" vettori="0,0,4,1,u;0,0,1,3,v" segmenti="4,1,5,4;1,3,5,4" etichette="2.1,1.9,area 11" xmin=-1 xmax=6 ymin=-1 ymax=5 uguale=1 titolo="Das Parallelogramm mit den Seiten $u = (4, 1)$ und $v = (1, 3)$ hat den Flächeninhalt $\begin{vmatrix} 4 & 1 \\ 1 & 3 \end{vmatrix} = 11$"}

:::

:::definizione{#complemento-algebrico titolo="Komplementärminor und Kofaktor"}
$A$ sei eine quadratische Matrix der Ordnung $n \geq 2$. Der **minor** $M_{ij}$ des Eintrags $a_{ij}$ ist die Determinante der Matrix der Ordnung $n - 1$, die aus $A$ durch Streichung der Zeile $i$ und Spalte $j$ gewonnen wird. Der **Kofaktor** von $a_{ij}$ ist
$$
A_{ij} = (-1)^{i + j}\, M_{ij} .
$$
Das Vorzeichen $(-1)^{i + j}$ beträgt $+1$, wenn $i + j$ gleich und $-1$ gleich ist, wenn es ungerade ist, und es wird mit dem Schachbrett ab $+$ oben links verteilt. Für $A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 2 & 4 \end{pmatrix}$, durch Streichung der ersten Zeile und der zweiten Spalte erhalten Sie $M_{12} = \begin{vmatrix} 1 & 1 \\ 0 & 4 \end{vmatrix} = 4$, dann $A_{12} = -4$.
:::

:::definizione{#determinante titolo="Determinante einer quadratischen Matrix"}
Die Determinante einer Quadratmatrix der Ordnung $n$ wird ab der Ordnung $n - 1$ definiert. für $n = 1$ ein Menge $\det (a_{11}) = a_{11}$; für $n \geq 2$
$$
\det A = a_{11} A_{11} + a_{12} A_{12} + \dots + a_{1n} A_{1n} ,
$$
d. h. jeder Eintrag der ersten Zeile wird mit seinem Cofaktor multipliziert und die Produkte werden hinzugefügt. Für $n = 2$ erholen wir $ad - bc$, seit $A_{11} = d$ und $A_{12} = -c$. Für die Matrix $A$ der vorherigen Definition
$$
\det A = 2 \begin{vmatrix} 3 & 1 \\ 2 & 4 \end{vmatrix} - 1 \begin{vmatrix} 1 & 1 \\ 0 & 4 \end{vmatrix} + 0 = 2 \cdot 10 - 4 = 16 .
$$
:::

:::teorema{#regola-di-sarrus titolo="Regel von Sarrus"}
Für eine quadratische Matrix der Ordnung $3$ werden die ersten beiden Spalten nach rechts kopiert. Die Determinante ist die Summe der Produkte entlang der drei Diagonalen, die nach rechts absteigen, abzüglich der Summe der Produkte entlang der drei Diagonalen, die nach rechts aufsteigen:
$$
\det A = a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - a_{13}a_{22}a_{31} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33} .
$$
Die Formel wird durch die Erweiterung der drei $2 \times 2$ Determinanten der Definition erhalten. Für $A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 2 & 4 \end{pmatrix}$ haben wir $\det A = (24 + 0 + 0) - (0 + 4 + 4) = 16$, wie bei der Definition. Die Regel gilt für *nur* für die Ordnung $3$; für die Ordnung $4$ verwendet man die Laplace-Entwicklung.

::grafico{assi=0 uguale=1 etichette="0,2,2;1,2,1;2,2,0;3,2,2;4,2,1;0,1,1;1,1,3;2,1,1;3,1,1;4,1,3;0,0,0;1,0,2;2,0,4;3,0,0;4,0,2" linee="-0.3,2.3 2.3,-0.3;0.7,2.3 3.3,-0.3;1.7,2.3 4.3,-0.3" segmenti="-0.3,-0.3,2.3,2.3;0.7,-0.3,3.3,2.3;1.7,-0.3,4.3,2.3" xmin=-1 xmax=5 ymin=-1 ymax=3 titolo="Bei der Regel von Sarrus schreibt man die ersten beiden Spalten rechts nochmals an. Die Diagonalprodukte der durchgezogenen Linien ($24$, $0$, $0$) werden addiert, die der gestrichelten Linien ($0$, $4$, $4$) subtrahiert"}

:::

:::teorema{#sviluppo-di-laplace titolo="Laplace-Entwicklung"}
$A$ sei eine quadratische Matrix der Ordnung $n \geq 2$. Für jede Zeile $i$ und jede Spalte $j$
$$
\det A = \sum_{k = 1}^{n} a_{ik}\, A_{ik} = \sum_{k = 1}^{n} a_{kj}\, A_{kj} ,
$$
Das heißt, die Determinante kann entlang einer *jede* Zeile oder entlang einer *jede* Spalte erweitert werden. Wenn stattdessen die Einträge einer Zeile mit den Cofaktoren einer anderen Zeile multipliziert werden, ist die Summe Null:
$$
\sum_{k = 1}^{n} a_{ik}\, A_{jk} = 0 \qquad \text{für } i \neq j .
$$
Es ist sinnvoll, die Zeile oder Spalte mit mehr Nullen zu entwickeln, da die Terme mit $a_{ik} = 0$ nicht berechnet werden sollten. Die zweite Formel ist die Entwicklung einer Matrix mit zwei gleichen Zeilen, der Zeile $i$, die anstelle der Zeile $j$, die null ist, wiederholt wird. Für den Beweis, siehe das Argument über Determinanten in Linear Algebra.
:::

:::esempio{titolo="Determinante der Ordnung 4"}
In der Matrix
$$
A = \begin{pmatrix} 1 & 0 & 2 & 0 \\ 3 & 1 & 0 & 0 \\ 0 & 2 & 1 & 0 \\ 1 & 0 & 1 & 2 \end{pmatrix}
$$
Die vierte Spalte hat einen Eintrag von nicht Null, $a_{44} = 2$, mit dem Vorzeichen $(-1)^{4 + 4} = +1$. Die Erweiterung entlang der vierten Spalte und dann entlang der ersten Zeile gibt
$$
\begin{aligned}
\det A &= 2 \begin{vmatrix} 1 & 0 & 2 \\ 3 & 1 & 0 \\ 0 & 2 & 1 \end{vmatrix} \\[6pt]
&= 2 \left( 1 \cdot (1 - 0) - 0 + 2 \cdot (6 - 0) \right) \\[6pt]
&= 2 \cdot 13 = 26 .
\end{aligned}
$$
:::

:::teorema{#determinante-triangolare titolo="Determinante einer Dreiecksmatrix"}
Die Determinante einer dreieckigen Matrix, ober- oder unterer, und insbesondere einer diagonalen Matrix, ist das Produkt der Einträge der Hauptdiagonale:
$$
\det A = a_{11}\, a_{22} \cdots a_{nn} .
$$
Für eine obere Dreiecksmatrix entwickelt sich entlang der ersten Spalte, die als einziges Element nicht null $a_{11}$; die kleinere Ergänzung ist noch dreieckig höher, und durch Wiederholung der Argumentation erhalten Sie das Produkt der diagonalen Elemente. Insbesondere $\det I_n = 1$, und z.B. $\begin{vmatrix} 2 & 5 & -1 \\ 0 & 3 & 7 \\ 0 & 0 & -1 \end{vmatrix} = -6$.
:::

## Eigenschaften der Determinante

:::teorema{#proprieta-del-determinante titolo="Eigenschaften der Determinante"}
$A$ sei eine quadratische Matrix der Ordnung $n$. Die folgenden Eigenschaften halten.

- $\det A^{T} = \det A$; daher gilt jede Eigenschaft, die für Zeilen angegeben ist, auch für Spalten.
- Wenn $A$ eine Nullzeile oder zwei gleiche oder proportionale Zeilen hat, dann $\det A = 0$.
- Das Auswechseln zweier Zeilen wechselt das Vorzeichen der Determinanten.
- Eine Reihe um $\lambda$ zu multiplizieren, vervielfacht die Determinante um $\lambda$; folglich $\det(\lambda A) = \lambda^{n} \det A$.
- Ein Mehrfach einer Zeile zu einer anderen Zeile hinzuzufügen, ändert nicht die Determinante.

Die letzte Eigenschaft ermöglicht es, Nullen in einer Spalte zu erzeugen, ohne die Determinante zu ändern, und zu einer Dreiecksmatrix zu gelangen. Für den Beweis, siehe das Argument über Determinanten in Linear Algebra.
:::

:::esempio{titolo="Berechnung mit Zeilenoperationen"}
In der Matrix $\begin{pmatrix} 1 & 2 & 3 \\ 2 & 5 & 7 \\ 1 & 3 & 5 \end{pmatrix}$ wird die zweite Zeile doppelt so hoch wie die erste und die dritte Zeile der ersten Zeile abgezogen; dann wird die neue Zeile aus der dritten Zeile abgezogen. Die Transaktionen sind alle vom Typ der letzten Eigenschaft, also
$$
\begin{vmatrix} 1 & 2 & 3 \\ 2 & 5 & 7 \\ 1 & 3 & 5 \end{vmatrix}
= \begin{vmatrix} 1 & 2 & 3 \\ 0 & 1 & 1 \\ 0 & 1 & 2 \end{vmatrix}
= \begin{vmatrix} 1 & 2 & 3 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{vmatrix}
= 1 .
$$
Die letzte Determinante ist die einer Dreiecksmatrix, und sie entspricht dem Produkt $1 \cdot 1 \cdot 1$.
:::

:::teorema{#teorema-di-binet titolo="Determinantenmultiplikationssatz"}
$A$ und $B$ sollen quadratische Matrizen derselben Ordnung sein. Dann gilt
$$
\det(AB) = \det A \cdot \det B .
$$
Daraus folgt, dass $\det(AB) = \det(BA)$, obwohl im Allgemeinen $AB \neq BA$ und $\det(A^{k}) = (\det A)^{k}$. Mit $\det A = 3$ und $\det B = -2$ bekommen wir zum Beispiel $\det(A^{2} B) = 9 \cdot (-2) = -18$. Für den Beweis, siehe das Argument über Determinanten in Linear Algebra.
:::

:::attenzione
Die Determinante ist *nicht* additive. Mit $A = B = I_2$ haben wir $\det(A + B) = \det(2 I_2) = 4$, während $\det A + \det B = 2$. In gleicher Weise $\det(2A) = 2^{n} \det A$ und nicht $2 \det A$.
:::

## Inverse Matrix

:::definizione{#matrice-inversa titolo="Inverse Matrix"}
Eine quadratische Matrix $A$ der Ordnung $n$ ist **invertiert**, wenn eine $B$-Matrix der Ordnung $n$ vorhanden ist, die
$$
AB = BA = I_n .
$$
Wenn eine solche $B$ einzigartig ist, wird sie **vergekehrt** von $A$ genannt und mit $A^{-1}$ angegeben. Die Eindeutigkeit folgt von der Vereinigung, denn wenn auch $C$ $AC = CA = I_n$ dann $C = C\,(AB) = (CA)\,B = B$ zufriedenstellt. Das umgekehrte dient zur Lösung der Matrixgleichungen; z. B. von $AX = B$, nach links multipliziert mit $A^{-1}$, ergibt es $X = A^{-1} B$.
:::

::::teorema{#esistenza-inversa titolo="Existenz und Berechnung der Inversen"}
Eine quadratische Matrix $A$ ist invertiert, wenn und nur wenn $\det A \neq 0$. In diesem Fall
$$
A^{-1} = \frac{1}{\det A}
\begin{pmatrix}
A_{11} & A_{21} & \cdots & A_{n1} \\
A_{12} & A_{22} & \cdots & A_{n2} \\
\vdots & \vdots & & \vdots \\
A_{1n} & A_{2n} & \cdots & A_{nn}
\end{pmatrix} ,
$$
Das ist das Platzelement $(i, j)$ des umgekehrten ist $\dfrac{A_{ji}}{\det A}$, also wird die Matrix der algebraischen Ergänzungen berechnet, transponiert und durch $\det A$ geteilt. Für $n = 2$ wird die Formel
$$
\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix},
\qquad ad - bc \neq 0 ,
$$
so werden die Einträge der Hauptdiagonale getauscht und die beiden anderen Änderungszeichen. Zum Beispiel $\begin{pmatrix} 4 & 1 \\ 1 & 3 \end{pmatrix}^{-1} = \dfrac{1}{11} \begin{pmatrix} 3 & -1 \\ -1 & 4 \end{pmatrix}$.

:::dimostrazione
Jeder Eintrag des Produkts von $A$ und die Transponierte seiner Cofaktor-Matrix, die mit $\operatorname{adj} A$ bezeichnet wird, ist eine Laplace-Entwicklung. Wenn $A$ invertibel ist, **Binet's Theorem** ergibt $\det A \cdot \det A^{-1} = \det I_n = 1$, also $\det A \neq 0$. Umgekehrt, let $\det A \neq 0$. Der Eintrag in Position $(i, j)$ des Produkts $A \cdot \operatorname{adj} A$ ist
$$
\sum_{k = 1}^{n} a_{ik}\, A_{jk} .
$$
Für $i = j$ ist dieser Betrag die Entwicklung von $\det A$ in Zeile $i$; für $i \neq j$ ist nichts, für die zweite Formel der **Entwicklung von Laplace**. $A \cdot \operatorname{adj} A = \det A \cdot I_n$ und die Entwicklung entlang der Säulen ergibt sich auf die gleiche Weise $\operatorname{adj} A \cdot A = \det A \cdot I_n$. Durch die Teilung durch $\det A \neq 0$ kommt es zu dem Schluss, dass $\dfrac{1}{\det A} \operatorname{adj} A$ die umgekehrte $A$ ist.
:::
::::

:::esempio{titolo="Inverse einer Matrix der Ordnung 3"}
Für $A = \begin{pmatrix} 1 & 2 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$ ergibt die Erweiterung entlang der ersten Spalte $\det A = 1 \cdot (1 - 1) + 1 \cdot (2 - 1) = 1 \neq 0$, also ist $A$ invertibel. Die Kofaktoren sind
$$
\begin{aligned}
&A_{11} = 0, \quad A_{12} = 1, \quad A_{13} = -1, \\[4pt]
&A_{21} = -1, \quad A_{22} = 0, \quad A_{23} = 1, \\[4pt]
&A_{31} = 1, \quad A_{32} = -1, \quad A_{33} = 1 ,
\end{aligned}
$$
und transponieren ihre Matrix erhalten wir
$$
A^{-1} = \begin{pmatrix} 0 & -1 & 1 \\ 1 & 0 & -1 \\ -1 & 1 & 1 \end{pmatrix} .
$$
Als Kontrolle gibt die erste Zeile von $A$ mal die erste Spalte von $A^{-1}$ $0 + 2 - 1 = 1$ an, und die erste Zeile von $A$ mal die zweite Spalte gibt $-1 + 0 + 1 = 0$ an.
:::

:::teorema{#proprieta-dell-inversa titolo="Eigenschaften der Inversen"}
$A$ und $B$ seien invertierbare Quadratmatrizen derselben Ordnung. Dann sind $AB$, $A^{T}$ und $A^{-1}$ invertierbar und
$$
(AB)^{-1} = B^{-1} A^{-1},
\qquad
(A^{T})^{-1} = (A^{-1})^{T},
\qquad
\det(A^{-1}) = \frac{1}{\det A} .
$$
Die erste Formel wird mit dem Produkt geprüft, seit $(AB)(B^{-1}A^{-1}) = A\,(B B^{-1})\,A^{-1} = A A^{-1} = I_n$; wie bei der Transponierten, die Reihenfolge der Faktoren umgekehrt. Die dritte Folge ist die von Binet angewandte Theorem auf $A A^{-1} = I_n$.
:::

## Rang

:::definizione{#rango titolo="Minoren und Rang"}
$A$ sei eine $m \times n$-Matrix. Ein **Minimum der Ordnung** $k$ von $A$ ist die Determinante einer quadratischen Matrix $k \times k$, die durch die Wahl von $k$ Zeilen und $k$ Spalten von $A$ erhalten wird. **rango** $\operatorname{rk} A$ ist die maximale Reihenfolge eines nicht-null-Mädchens von $A$, und die Null-Matrix hat den Rang $0$. Wir haben immer $\operatorname{rk} A \leq \min(m, n)$, und eine quadratische Matrix der Ordnung $n$ hat Rang $n$, wenn und nur wenn $\det A \neq 0$.
:::

:::esempio{titolo="Rangbestimmung mit Minoren"}
Für $A = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 1 & 0 & 1 \end{pmatrix}$ ist der einzige Minor der Ordnung $3$ $\det A$, was Null ist, weil die zweite Zeile doppelt so groß ist wie die erste. Der Minor der Ordnung $2$, gebildet durch die erste und dritte Zeile und durch die ersten beiden Spalten, ist
$$
\begin{vmatrix} 1 & 2 \\ 1 & 0 \end{vmatrix} = -2 \neq 0 ,
$$
$\operatorname{rk} A = 2$.
:::

:::teorema{#teorema-degli-orlati titolo="Satz über geränderte Minoren"}
$M$ ist ein Minor von nicht Null der Ordnung $r$ einer Matrix $A$. Wenn alle Minderjährigen der Ordnung $r + 1$, die $M$ enthalten, die sogenannten **Grenzwerte Minderjährige** von $M$, Null sind, dann $\operatorname{rk} A = r$. Die umrandeten Minderjährigen erhalten sie durch Hinzufügung von $M$ einer Reihe und einer Spalte von $A$; für eine $3 \times 4$ Matrix mit einem nicht Null-Minor der Ordnung $2$ genügt beispielsweise $2$ umrandete Minderjährige statt der $4$ Minderjährigen der Ordnung $3$. Zum Nachweis siehe das Argument lineare Systeme und Rang in Linear Algebra.
:::

:::definizione{#matrice-a-scala titolo="Matrix in Zeilenstufenform"}
Eine Matrix ist **a scale**(pro Zeile), wenn das erste Element jeder Zeile, das **pivot** genannt wird, rechts vom Pivot der vorhergehenden Zeile liegt und die Nullzeile am unteren Rand liegt. Jeder Eintrag unterhalb eines Pivots ist somit Null. Zum Beispiel
$$
\begin{pmatrix} 1 & 2 & -1 & 3 \\ 0 & 0 & 3 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix}
$$
in der Zeile echelon, mit Pivot $1$ in der ersten Spalte und $3$ in der dritten. Der Rang einer Matrix in der Zeilenstufenform ist die **Anzahl von nicht Null Reihen**, weil die Zeilen mit den Drehungen und die Spalten der Drehungen einen dreieckigen Minor mit nicht Null Diagonalen Einträgen bilden, während jeder größere Minor eine Null Zeile enthält.

::grafico{assi=0 uguale=1 etichette="0,2,1;1,2,2;2,2,-1;3,2,3;0,1,0;1,1,0;2,1,3;3,1,1;0,0,0;1,0,0;2,0,0;3,0,0" linee="-0.5,2.5 -0.5,1.5 1.5,1.5 1.5,0.5 3.5,0.5" xmin=-1 xmax=4 ymin=-1 ymax=3 titolo="In der Zeilenstufenform stehen die Pivotelemente $1$ und $3$ direkt über der Stufenlinie. Darunter stehen nur Nullen. Zwei Zeilen sind von null verschieden, also ist der Rang $2$"}

:::

:::teorema{#riduzione-a-scala titolo="Umformung in Stufenform"}
Die **Elementarreihenoperationen** auf einer Matrix sind:

- Austausch von zwei Zeilen;
- Multiplikation einer Zeile mit einem nichtzero-Skalar;
- Hinzufügen eines Vielfachen einer Zeile zu einer anderen Zeile.

Die elementaren Vorgänge ändern den Rang nicht, und mit einer endlichen Anzahl von ihnen verwandelt sich jede Matrix in eine Matrix (**Gauss-Entwöhnungsmethode**). In der Matrix $\begin{pmatrix} 1 & 2 & -1 & 3 \\ 2 & 4 & 1 & 7 \\ 1 & 2 & 2 & 4 \end{pmatrix}$ wird beispielsweise das Doppelte der ersten Zeile von der zweiten und die erste Zeile von der dritten Zeile abgezogen, wobei die Zeilen $(0, 0, 3, 1)$ und $(0, 0, 3, 1)$ zu entnehmen sind; die zweite Zeile von der dritten Zeile wird in der Matrix im Maßstab der vorherigen Definition erreicht, so dass der Rang $2$ beträgt. Die Unvarianz des Ranges folgt den Eigenschaften des Determinanten, und zur Beweis wird auf das Argument über lineare Systeme und den Rang der linearen Algebra verwiesen.
:::

## Lineare Gleichungssysteme und Cramersche Regel

:::definizione{#sistema-lineare titolo="Lineares Gleichungssystem in Matrixform"}
Ein **lineares System** von $m$ Gleichungen in $n$ incognit $x_1, \dots, x_n$ ist
$$
\begin{cases}
a_{11} x_1 + a_{12} x_2 + \dots + a_{1n} x_n = b_1 \\[4pt]
a_{21} x_1 + a_{22} x_2 + \dots + a_{2n} x_n = b_2 \\[4pt]
\quad \vdots \\[4pt]
a_{m1} x_1 + a_{m2} x_2 + \dots + a_{mn} x_n = b_m
\end{cases}
$$
Die Zahlen $a_{ij}$ bilden die **Koeffizientenmatrix** $A$ der Größe $m \times n$ und die konstanten Terme bilden den Spaltenvektor $b$. Mit dem Spaltenvektor $x$ von Unbekannten nimmt das System die **matrix-Form** an
$$
A x = b ,
$$
Warum die Zeile $i$ von $A$ Spalte $x$ ist die linke Seite der Gleichung $i$. Die **Volle Matrix** $(A \mid b)$ wird durch Hinzufügen der Spalte der bekannten Terme zu $A$ erreicht. Das System ist **kompatibel**, wenn es mindestens eine Lösung hat und **unkompatibel**, wenn es keine Lösung hat; ein kompatibles System ist **bestimmt**, wenn die Lösung einzigartig ist und **unbestimmt**, wenn die Lösungen unendlich sind. Das System ist **gleich** wenn $b = 0$, und in diesem Fall immer erlaubt, die Lösung nichts.
:::

:::osservazione{#sistemi-in-due-incognite titolo="Systeme aus zwei Gleichungen mit zwei Unbekannten"}
Jede Gleichung $a x + b y = c$, mit $a$ und $b$ nicht beide Null, stellt eine Linie in der Ebene dar, und die Lösungen des Systems sind die Punkte, die den beiden Linien gemeinsam sind.

- Wenn sich die Linien an einem Punkt kreuzen, hat das System eine einzigartige Lösung.
- Wenn die Linien parallel und deutlich sind, ist das System inkonsistent.
- Wenn die Linien übereinstimmen, hat das System unendlich viele Lösungen.

Die Linien sind parallel oder genau übereinstimmend, wenn die Koeffizienten der Unbekannten proportional sind, d.h. wenn die Determinante der Koeffizientenmatrix Null ist. Zum Beispiel hat das System, das aus $x - 2y = 2$ und $x - 2y = -2$ gebildet wird, Determinante $\begin{vmatrix} 1 & -2 \\ 1 & -2 \end{vmatrix} = 0$ und verschiedene Konstanten, also ist es inkonsistent.

::grafico{f="(x-2)/2;(x+2)/2" etichette="4,-1,x − 2y = 2;-3.6,0.6,x − 2y = −2" xmin=-4 xmax=6 ymin=-3 ymax=4 uguale=1 titolo="Die Geraden $x - 2y = 2$ und $x - 2y = -2$ sind parallel und verschieden. Das Gleichungssystem ist daher unlösbar"}

:::

::::teorema{#regola-di-cramer titolo="Cramersche Regel"}
Lassen $A x = b$ ein System von $n$ Gleichungen in $n$ Unbekannten mit $\det A \neq 0$ sein. Dann hat das System die einzigartige Lösung
$$
x = A^{-1} b,
\qquad
x_j = \frac{\det A_j}{\det A}, \quad j = 1, \dots, n ,
$$
wobei $A_j$ die aus $A$ gewonnene Matrix ist, indem Spalte $j$ durch Spalte $b$ der Konstanten ersetzt wird. Die Regel ist praktisch für Systeme der Ordnung $2$ und $3$ und für Systeme mit einem Parameter.

:::dimostrazione
Da $\det A \neq 0$ ist die Matrix $A$ invertibel. Wenn $x$ eine Lösung ist, ergibt sich $Ax = b$ nach links mit $A^{-1}$, $x = A^{-1} b$, umgekehrt $x = A^{-1}b$ entspricht $A x = A A^{-1} b = b$. Die Lösung existiert also und ist einzigartig. Für die Formel von**vergekehrt** ist die Komponente $j$ von $A^{-1} b$
$$
x_j = \frac{1}{\det A} \sum_{i = 1}^{n} A_{ij}\, b_i .
$$
Die Summe ist die **Entwicklung von Laplace** von $\det A_j$ entlang der Spalte $j$, weil $A_j$ in dieser Spalte die Nummern $b_i$ hat und außerhalb dieser Spalte $A$ entspricht, so dass es die gleichen algebraischen Ergänzungen $A_{ij}$ hat. Daher gilt $x_j = \dfrac{\det A_j}{\det A}$.
:::
::::

:::esempio{titolo="Gleichungssystem der Ordnung 2 mit der Cramerschen Regel"}
Für das System
$$
\begin{cases}
2x + y = 5 \\[4pt]
x - y = 1
\end{cases}
$$
wir haben $\det A = \begin{vmatrix} 2 & 1 \\ 1 & -1 \end{vmatrix} = -3 \neq 0$, also gilt Cramers Regel und
$$
x = \frac{\begin{vmatrix} 5 & 1 \\ 1 & -1 \end{vmatrix}}{-3} = \frac{-6}{-3} = 2,
\qquad
y = \frac{\begin{vmatrix} 2 & 5 \\ 1 & 1 \end{vmatrix}}{-3} = \frac{-3}{-3} = 1 .
$$

::grafico{f="5-2*x;x-1" punti="2,1,pieno" etichette="3.4,-1.1,2x + y = 5;4.3,2.4,x − y = 1" xmin=-2 xmax=6 ymin=-2 ymax=6 uguale=1 titolo="Die Geraden $2x + y = 5$ und $x - y = 1$ schneiden sich nur im Punkt $(2, 1)$, der Lösung nach der Cramerschen Regel"}

:::

## Satz von Rouché-Capelli und Gauß-Verfahren

:::teorema{#metodo-di-gauss titolo="Gauß’sches Eliminationsverfahren"}
Die Elementaroperationen auf den Zeilen der vollständigen Matrix $(A \mid b)$ verwandeln das System in ein **Äquivalent** System, das heißt mit den gleichen Lösungen. Die drei Vorgänge entsprechen nämlich dem Austausch von zwei Gleichungen, der Multiplikation einer Gleichung mit einer nicht Nullzahl und der Addition eines Vielfachen einer anderen Gleichung, wobei jede mit einer Operation desselben Typs storniert wird. Die **Gauß-Verfahren** reduziert die komplette Matrix auf die Skala und löst dann das skalierte System von der letzten Gleichung aus und steigt zurück. Zum Beispiel
$$
\left( \begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 1 & 2 & 3 & 3 \\ 2 & 3 & 4 & 5 \end{array} \right)
\longrightarrow
\left( \begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 0 & 1 & 2 & 1 \\ 0 & 1 & 2 & 1 \end{array} \right)
\longrightarrow
\left( \begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 0 & 1 & 2 & 1 \\ 0 & 0 & 0 & 0 \end{array} \right),
$$
wo die erste Zeile von der zweiten, zweimal die erste von der dritten und schließlich die zweite von der dritten subtrahiert wurde. Die Gleichungen $x + y + z = 2$ und $y + 2z = 1$ bleiben; Einstellung $z = t$ erhalten wir $y = 1 - 2t$ und dann $x = 2 - y - z = 1 + t$. Die Lösungen sind $(1 + t,\ 1 - 2t,\ t)$ mit $t \in \mathbb{R}$.
:::

::::teorema{#rouche-capelli titolo="Satz von Rouché-Capelli"}
Ein lineares System $A x = b$ in $n$ Unbekannt ist nur dann kompatibel, wenn
$$
\operatorname{rk} A = \operatorname{rk}(A \mid b) .
$$
In diesem Fall soll $r$ der gemeinsame Rang sein:

- wenn $r = n$ das System eine einzigartige Lösung hat;
- wenn $r < n$, das System hat unendlich viele Lösungen mit $n - r$ freien Parametern, gekennzeichnet durch $\infty^{n - r}$.

Das Theorem erlaubt Ihnen, zu wissen, ob ein System Lösungen hat, und wie viele, ohne es zu lösen. Im Gauss-Methode-System haben die Matrix der Koeffizienten und die komplette Matrix beide den Rang $2$ und die Unbekannten sind $3$, so dass die Lösungen $\infty^{1}$ sind, entsprechend dem Parameter $t$ gefunden.

:::dimostrazione
Die Idee ist, die Antwort auf die skalierte Form zu lesen. Die vollständige Matrix wird mit der **Gauss-Methode** skaliert, wobei $(A' \mid b')$; das System $A' x = b'$ dem Ausgangssystem entspricht, und die gleichen Vorgänge verringern $A$ auf die Matrix mit der Skala $A'$. Bei **Skalierung** ändern sich die Reihen nicht, also $\operatorname{rk} A = \operatorname{rk} A'$ und $\operatorname{rk}(A \mid b) = \operatorname{rk}(A' \mid b')$, und jeder Rang ist die Anzahl der Zeilen, die nicht ungültig sind. Die beiden Reihen sind genau dann unterschiedlich, wenn $(A' \mid b')$ eine Zeile des Typs $(0 \ \cdots \ 0 \mid c)$ mit $c \neq 0$ hat, die der Gleichung $0 = c$ entspricht; in diesem Fall ist das System nicht kompatibel. Wenn die Reihen $r$ sind, bleiben $r$ Gleichungen, jede mit einem Pivot. Die $n - r$ Unbekannten, die nicht einem Pivot entsprechen, können frei gewählt werden; ausgehend von der letzten Gleichung bestimmt jede Gleichung einzigartig ihre unbekannte Pivot. Die Lösungen hängen daher von $n - r$ Parametern ab und sind nur eine, wenn $r = n$.
:::
::::

:::osservazione{#sistemi-omogenei titolo="Homogene Gleichungssysteme"}
Bei einem homogenen System $A x = 0$ ist die rechte Spalte gleich Null, also $\operatorname{rk}(A \mid 0) = \operatorname{rk} A$ und das System ist immer konsistent. Mit dem Rauché-Capelli-Theorem hat es nicht Null-Lösungen, wenn und nur, wenn $\operatorname{rk} A < n$, das heißt, für ein quadratisches System, wenn und nur, wenn $\det A = 0$. So hat das System, das aus $x + 2y = 0$ und $3x + 6y = 0$ gebildet wird, eine Nulldeterminante, und seine Lösungen sind $(-2t, t)$ mit $t \in \mathbb{R}$.
:::

## Gleichungssysteme mit einem Parameter

:::osservazione{#discussione-con-parametro titolo="Fallunterscheidung bei einem System mit einem Parameter"}
Wenn Koeffizienten odas konstante Gliede von einem Parameter $k$ abhängen, bedeutet *Klassifizieren* das System, die Werte von $k$ zu identifizieren, für die das System eine einzigartige Lösung hat, unendlich viele Lösungen oder keine Lösung. Für ein quadratisches System ist die Prozedur wie folgt.

- Berechnen $\det A$ in Funktion von $k$ und finden Sie die Werte, die es Null machen.
- Für die Werte von $k$ mit $\det A \neq 0$ hat das System eine einzigartige Lösung, und die Lösung ist nach Cramers Regel zu finden.
- Für jeden Wert mit $\det A = 0$, ersetzen $k$ in das System und vergleichen $\operatorname{rk} A$ und $\operatorname{rk}(A \mid b)$ mit dem Rouché-Capelli-Theorem.

Ist das System nicht quadratisch, werden die Ränge direkt untersucht, z.B. bei Minderjährigen und den eingegrenzten Minderjährigen Theorem, oder bei Zeilenverkleinerung.
:::

:::esempio{titolo="Gleichungssystem mit einem Parameter und zwei Unbekannten"}
Einteilung des Systems
$$
\begin{cases}
x + k y = 2 \\[4pt]
k x + 4 y = 4
\end{cases}
$$
Die Determinante ist $\begin{vmatrix} 1 & k \\ k & 4 \end{vmatrix} = 4 - k^{2}$, der für $k = 2$ und für $k = -2$ verschwindet.

- Für $k \neq \pm 2$ hat das System eine einzigartige Lösung. Cramers Regel gibt $x = \dfrac{8 - 4k}{4 - k^{2}} = \dfrac{4}{k + 2}$ und $y = \dfrac{4 - 2k}{4 - k^{2}} = \dfrac{2}{k + 2}$ nach Absagen des Faktors $2 - k \neq 0$ an.
- Für $k = 2$ ist die zweite Gleichung $2x + 4y = 4$ doppelt so hoch wie die erste, also $\operatorname{rk} A = \operatorname{rk}(A \mid b) = 1$ und das System ist mit $\infty^{1}$ $(2 - 2t,\ t)$ Lösungen unbestimmt.
- Für $k = -2$ sind die Gleichungen $x - 2y = 2$ und $-2x + 4y = 4$, d.h. $x - 2y = -2$. Die untere $\begin{vmatrix} 1 & 2 \\ -2 & 4 \end{vmatrix} = 8$ der vollständigen Matrix ist nicht null, so dass $\operatorname{rk}(A \mid b) = 2 > 1 = \operatorname{rk} A$ und das System ist unvereinbar. Die beiden Gleichungen stellen die parallelen und getrennten Geraden $x - 2y = 2$ und $x - 2y = -2$ dar.
:::

## Ökonomische Anwendungen

:::definizione{#equilibrio-due-beni titolo="Marktgleichgewicht bei zwei Gütern"}
Für verwandte Güter hängt die Nachfrage nach jedem Gut auch vom Preis des anderen Gutes ab. Bei Nachfrage und Angebot linear in den Preisen $p_1$ und $p_2$, **Equilibrium** ist das Preispaar, zu dem die geforderte Menge der in beiden Märkten gelieferten Menge entspricht:
$$
\begin{cases}
q_{d1}(p_1, p_2) = q_{s1}(p_1, p_2) \\[4pt]
q_{d2}(p_1, p_2) = q_{s2}(p_1, p_2)
\end{cases}
$$
Diese beiden Bedingungen bilden ein lineares System von zwei Gleichungen in den Unbekannten $p_1$ und $p_2$. Ein positiver Koeffizient von $p_2$ in der Nachfrage nach dem ersten Gut deutet darauf hin, dass die beiden Vermögenswerte substituierbar sind.
:::

:::esempio{titolo="Zwei Substitutionsgüter"}
Die Nachfrage- und Angebotsfunktionen für zwei Waren sind
$$
q_{d1} = 25 - 2p_1 + p_2, \quad q_{s1} = 2 + 2p_1, \qquad q_{d2} = 12 + p_1 - 2p_2, \quad q_{s2} = 4 + p_2 .
$$
Die Festlegung der Nachfrage in jedem Markt gibt dem System
$$
\begin{cases}
4p_1 - p_2 = 23 \\[4pt]
-p_1 + 3p_2 = 8
\end{cases}
$$
mit der Determinante $12 - 1 = 11 \neq 0$. Cramers Regel gibt
$$
p_1 = \frac{23 \cdot 3 - (-1) \cdot 8}{11} = \frac{77}{11} = 7,
\qquad
p_2 = \frac{4 \cdot 8 - (-1) \cdot 23}{11} = \frac{55}{11} = 5 .
$$
Die Gleichgewichtsmengen sind $q_1 = 2 + 14 = 16$ und $q_2 = 4 + 5 = 9$; als Kontrolle, $25 - 14 + 5 = 16$ und $12 + 7 - 10 = 9$.

::grafico{f="4*x-23;(x+8)/3" punti="7,5,pieno" etichette="8.7,8.4,mercato 1;1,4.4,mercato 2" xmin=0 xmax=12 ymin=0 ymax=12 nomi="p₁,p₂" titolo="Die Gleichgewichtspreispaare für den ersten Markt ($4p_1 - p_2 = 23$) und den zweiten Markt ($-p_1 + 3p_2 = 8$) liegen auf zwei Geraden, die sich im Gleichgewicht $(7, 5)$ schneiden"}

:::

:::definizione{#modello-di-leontief titolo="Input-Output-Modell nach Leontief"}
Eine Wirtschaft ist in $n$ Sektoren unterteilt, und jeder Sektor verwendet als Input einen Teil der Produktion der anderen. Der **Technische Wirkungsgrad**$a_{ij} \geq 0$ ist die Produktmenge des Sektors $i$, die für die Produktion einer Einheit des Sektors $j$ erforderlich ist; die Koeffizienten bilden die**Technologie-Matrix** $A$. Wenn $x$ der Träger der Erzeugung ist und $d$ Die **Endnachfrage**, die Produktion des Sektors $i$ muss sowohl Zwischenanwendungen abdecken $a_{i1} x_1 + \dots + a_{in} x_n$ und die Endnachfrage $d_i$, also
$$
x = A x + d
\iff
(I_n - A)\, x = d .
$$
Wenn $I_n - A$ umkehrbar ist, ist die Produktion, die die Endnachfrage erfüllt,
$$
x = (I_n - A)^{-1} d .
$$
Wenn jede Spalte von $A$ weniger als $1$ beträgt, zeigt sich, dass $(I_n - A)^{-1}$ existiert und alle nicht-negativen Elemente aufweist, so dass eine nicht-negative Endnachfrage nicht-negative Produktionen entspricht.
:::

:::esempio{titolo="Wirtschaft mit zwei Sektoren"}
Die technische Koeffizientenmatrix und der Endnachfragevektor sind
$$
A = \begin{pmatrix} 0{,}2 & 0{,}3 \\ 0{,}4 & 0{,}1 \end{pmatrix},
\qquad
d = \begin{pmatrix} 12 \\ 24 \end{pmatrix} .
$$
Die Spalten $A$ Summen $0{,}6$ bzw. $0{,}4$, beide weniger als $1$. Es gilt
$$
I_2 - A = \begin{pmatrix} 0{,}8 & -0{,}3 \\ -0{,}4 & 0{,}9 \end{pmatrix},
\qquad
\det(I_2 - A) = 0{,}72 - 0{,}12 = 0{,}6 ,
$$
und die Anwendung der inversen Formel für Matrizen der Ordnung $2$ gibt
$$
x = \frac{1}{0{,}6} \begin{pmatrix} 0{,}9 & 0{,}3 \\ 0{,}4 & 0{,}8 \end{pmatrix} \begin{pmatrix} 12 \\ 24 \end{pmatrix}
= \frac{1}{0{,}6} \begin{pmatrix} 18 \\ 24 \end{pmatrix}
= \begin{pmatrix} 30 \\ 40 \end{pmatrix} .
$$
Der erste Sektor muß $30$ Einheiten produzieren, davon $0{,}2 \cdot 30 + 0{,}3 \cdot 40 = 18$ Einheiten, die von Zwischenanwendungen und $12$ Einheiten für die Endnachfrage aufgenommen werden.

::grafico{f="(0.8*x-12)/0.3;(24+0.4*x)/0.9" punti="30,40,pieno" etichette="44,60,settore 1;3,40,settore 2" xmin=0 xmax=72 ymin=0 ymax=72 nomi="x₁,x₂" titolo="Die Gleichungen $0{,}8\,x_1 - 0{,}3\,x_2 = 12$ und $-0{,}4\,x_1 + 0{,}9\,x_2 = 24$ beschreiben zwei Geraden mit Schnittpunkt $(30, 40)$ im ersten Quadranten"}

:::
