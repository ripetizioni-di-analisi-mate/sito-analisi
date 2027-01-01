---
titolo: "Matrizen und Matrixrechnung"
sommario: "Matrizentypen, Addition, Multiplikation nach dem Zeile-mal-Spalte-Prinzip, Transposition, Potenzen, inverse Matrix, Umformung in Zeilenstufenform und Berechnung der Inversen mit dem Gauß-Jordan-Verfahren."
---

## Matrizen und Schreibweisen

:::definizione{#matrice titolo="Matrix"}
$m, n$ seien positive Ganzzahlen. Eine $m \times n$ **matrix** mit realen Einträgen ist ein Array von $mn$ reellen Zahlen, die in $m$ Zeilen und $n$ Spalten angeordnet sind:
$$
A =
\begin{pmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & \ddots & \vdots \\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{pmatrix} .
$$
Der Punkt $a_{ij}$ ist der **Eintrag in Position** $(i, j)$; der erste Index zeigt die Zeile an und die zweite die Spalte. Kurz gesagt, man schreibt $A = (a_{ij})$, und der Satz von $m \times n$ Matrizen wird durch $M_{m,n}(\mathbb{R})$ bezeichnet. Zwei Matrizen sind gleich, wenn sie die gleichen Dimensionen haben und die Einträge in derselben Position übereinstimmen, so dass eine Gleichheit zwischen $m \times n$ Matrizen $mn$ Gleichheiten zwischen Zahlen entspricht. Matrizen sammeln in einem einzigen Objekt die Koeffizienten eines linearen Systems, einer linearen Abbildung oder einer quadratischen Form, und die Operationen zwischen Matrizen übersetzen die Operationen auf diesen Objekten.
:::

:::esempio
Die Matrix
$$
A =
\begin{pmatrix}
1 & 2 & 0 \\
-1 & 3 & 4
\end{pmatrix}
\in M_{2,3}(\mathbb{R})
$$
hat zwei Zeilen und drei Spalten; sein Eintrag in Position $(2, 3)$ ist $a_{23} = 4$, während $a_{12} = 2$ und $a_{21} = -1$. Die zweite Zeile ist die $1 \times 3$ Matrix, die $(-1 \ \ 3 \ \ 4)$ gegeben hat.
:::

:::definizione{#matrice-quadrata titolo="Quadrat-Matrixen, Zeilenträger und Säulenträger"}
- Eine Matrix mit $m = n$ wird als **Quadrat** der Ordnung $n$ bezeichnet; die Gesamtheit der Quadratmatrizen der Ordnung $n$ wird mit $M_n(\mathbb{R})$ angegeben.
- In einer Quadratmatrix bilden die Einträge $a_{11}, a_{22}, \dots, a_{nn}$ die **Hauptdiagonale**. Ihre Summe ist die **Trace**, $\operatorname{tr} A = a_{11} + a_{22} + \dots + a_{nn}$.
- Eine Matrix $1 \times n$ ist ein Zeilenträger; eine Matrix $m \times 1$ ist ein Spaltenträger. In Matrixberechnungen werden die Vektoren von $\mathbb{R}^n$ als Spalten geschrieben.
- Die Nullmatrix $O$ hat alle Einträge gleich $0$.

Für $A = \begin{pmatrix} 2 & 5 \\ -1 & 3 \end{pmatrix}$ besteht die Hauptdiagonale aus $2$ und $3$, also $\operatorname{tr} A = 5$.
:::

## Besondere quadratische Matrizen

:::definizione{#matrici-diagonali-e-triangolari titolo="Diagonale, dreieckige und Identitäts-Matrizen"}
Sowohl $A = (a_{ij}) \in M_n(\mathbb{R})$.

- $A$ ist **oberes Dreieck**, wenn $a_{ij} = 0$ für $i > j$, das heißt, wenn die Einträge unter der Hauptdiagonale Null sind.
- $A$ ist eine untere Dreiecksmatrix, wenn $a_{ij} = 0$ für $i < j$, d.h. wenn die Einträge über der Hauptdiagonale Null sind.
- $A$ ist **diagonal** wenn $a_{ij} = 0$ für $i \neq j$; man schreibt $A = \operatorname{diag}(a_{11}, \dots, a_{nn})$.
- Die **Identitätsmatrix** $I_n$ ist die Diagonale mit allen Diagonaleneinträgen gleich $1$.

Eine diagonale Matrix ist eine Dreiecksmatrix Gruppe höher und niedriger. Das Produkt aus zwei oberen Dreiecksmatrizen derselben Ordnung ist obere dreieckig, und das gleiche gilt für diagonale Matrizen. Die Berechnung wird für diese Klassen einfacher: Die Reduktion auf die Zeilenstufenform erzeugt obere Dreiecksmatrizen, und die Kräfte einer diagonalen Matrix werden durch Eingabe berechnet.
:::

:::esempio
$$
T =
\begin{pmatrix}
1 & 4 & -2 \\
0 & 3 & 5 \\
0 & 0 & 2
\end{pmatrix},
\qquad
D =
\begin{pmatrix}
2 & 0 & 0 \\
0 & -1 & 0 \\
0 & 0 & 0
\end{pmatrix},
\qquad
I_3 =
\begin{pmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
0 & 0 & 1
\end{pmatrix} .
$$
$T$ ist oberes Dreieck und $D = \operatorname{diag}(2, -1, 0)$ ist diagonal. Ein diagonales Element ist zulässig, da die Definition nur ** für die Elemente außerhalb der Diagonale Bedingungen schafft.
:::

:::definizione{#matrice-simmetrica titolo="symmetrische und antisymmetrische Matrizen"}
Eine Matrix $A = (a_{ij}) \in M_n(\mathbb{R})$ heißt es

- **symmetrisch** wenn $a_{ij} = a_{ji}$ für alle $i, j$;
- **Symmetrische Antiphlogistika** wenn $a_{ij} = -a_{ji}$ pro $i, j$.

In einer symmetrischen Matrix sind die Einträge als Spiegelbilder in Bezug auf die Hauptdiagonale angeordnet. In einer Skew-symmetrischen Matrix ergibt die Einstellung $i = j$ $a_{ii} = -a_{ii}$, daher sind die Diagonalen Null. Symmetrische Matrizen beschreiben quadratische Formen und Koniken, und der Spektralsatz garantiert, dass sie immer diagonalisierbar sind; diese werden in den Themen des Skalarprodukts und der Koniken behandelt.
:::

:::esempio
$$
S =
\begin{pmatrix}
1 & 2 & -3 \\
2 & 0 & 4 \\
-3 & 4 & 5
\end{pmatrix},
\qquad
K =
\begin{pmatrix}
0 & 1 & -2 \\
-1 & 0 & 3 \\
2 & -3 & 0
\end{pmatrix} .
$$
$S$ ist symmetrisch, seit $s_{12} = s_{21} = 2$, $s_{13} = s_{31} = -3$ und $s_{23} = s_{32} = 4$. $K$ ist skew-symmetrisch, da es eine Nulldiagonale hat und die Einträge in Spiegelpositionen negative von einander sind.
:::

## Addition und Skalarmultiplikation

:::definizione{#somma-e-prodotto-per-scalare titolo="Addition und Skalarmultiplikation"}
$A = (a_{ij})$ und $B = (b_{ij})$ sind $M_{m,n}(\mathbb{R})$ und $k \in \mathbb{R}$. **Addition** und **skalare Multiplikation** werden durch Eintrag durchgeführt:
$$
A + B = (a_{ij} + b_{ij}),
\qquad
kA = (k\, a_{ij}) .
$$
Die Summe ist definiert als *nur* zwischen Matrizen mit den gleichen Dimensionen. Man setzt $-A = (-1)A$ und $A - B = A + (-B)$. Ein Ausdruck wie $2A - 3B$ wird als **Linearkombination** von $A$ und $B$ bezeichnet.
:::

:::esempio
Mit
$$
A =
\begin{pmatrix}
1 & -2 \\
0 & 3
\end{pmatrix},
\qquad
B =
\begin{pmatrix}
4 & 1 \\
2 & -1
\end{pmatrix}
$$
man erhält
$$
A + B =
\begin{pmatrix}
5 & -1 \\
2 & 2
\end{pmatrix},
\qquad
2A - B =
\begin{pmatrix}
2 - 4 & -4 - 1 \\
0 - 2 & 6 + 1
\end{pmatrix}
=
\begin{pmatrix}
-2 & -5 \\
-2 & 7
\end{pmatrix} .
$$
:::

:::teorema{#proprieta-operazioni-lineari titolo="Eigenschaften der Summe und des Produkts für eine Kletterung"}
Für jede $A, B, C \in M_{m,n}(\mathbb{R})$ und alle $h, k \in \mathbb{R}$ gelten für:

- $(A + B) + C = A + (B + C)$ und $A + B = B + A$;
- $A + O = A$ und $A + (-A) = O$;
- $k(A + B) = kA + kB$ und $(h + k)A = hA + kA$;
- $h(kA) = (hk)A$ und $1A = A$.

Jede Eigenschaft, geschriebener Eintrag durch Eintrag, ist die entsprechende Eigenschaft von reellen Zahlen, so dass sie daraus folgt. Diese Regeln ermöglichen es, Gleichungen wie $2X + A = B$ mit den gleichen Schritten wie numerische Gleichungen zu lösen, indem sie $X = \dfrac{1}{2}(B - A)$ erhalten. Sie sagen auch, dass $M_{m,n}(\mathbb{R})$ ein Vektorraum der Dimension $mn$ ist, der im Thema Vektorräume behandelt wird.
:::

## Matrixprodukt nach dem Zeile-mal-Spalte-Prinzip

:::definizione{#prodotto-righe-per-colonne titolo="Matrixprodukt nach dem Zeile-mal-Spalte-Prinzip"}
$A = (a_{ij}) \in M_{m,n}(\mathbb{R})$ und $B = (b_{jk}) \in M_{n,p}(\mathbb{R})$, also die Anzahl der Spalten von $A$ entspricht der Anzahl der Zeilen von $B$. Das **Zeil-für-Spalte-Produkt** $AB$ ist die Matrix in $M_{m,p}(\mathbb{R})$ mit Eintrag in Position $(i, k)$
$$
(AB)_{ik} = \sum_{j=1}^{n} a_{ij}\, b_{jk} = a_{i1} b_{1k} + a_{i2} b_{2k} + \dots + a_{in} b_{nk} .
$$
Der Eintrag $(i, k)$ des Erzeugnisses wird daher durch Multiplikation der Zeile $i$ von $A$ mit Spalte $k$ von $B$, d. h. durch Multiplikation der entsprechenden Einträge und durch Hinzufügung der Ergebnisse, gewonnen. Die Dimensionen folgen dem Muster $(m \times n) \cdot (n \times p) = m \times p$; wenn die inneren Dimensionen unterschiedlich sind, ist das Produkt *nicht* definiert.
:::

:::esempio{titolo="Produkt einer Matrix 2 × 3 für eine Matrix 3 × 2"}
$$
A =
\begin{pmatrix}
1 & 2 & 0 \\
-1 & 3 & 1
\end{pmatrix},
\qquad
B =
\begin{pmatrix}
2 & 1 \\
0 & -1 \\
3 & 4
\end{pmatrix} .
$$
Da $A$ drei Säulen hat und $B$ drei Zeilen hat, ist das Produkt $AB$ definiert und $2 \times 2$:
$$
AB =
\begin{pmatrix}
1 \cdot 2 + 2 \cdot 0 + 0 \cdot 3 & 1 \cdot 1 + 2 \cdot (-1) + 0 \cdot 4 \\
-1 \cdot 2 + 3 \cdot 0 + 1 \cdot 3 & -1 \cdot 1 + 3 \cdot (-1) + 1 \cdot 4
\end{pmatrix}
=
\begin{pmatrix}
2 & -1 \\
1 & 0
\end{pmatrix} .
$$
$BA$ ist auch definiert, da $B$ zwei Spalten hat und $A$ zwei Zeilen hat, aber es ist eine $3 \times 3$ Matrix; daher sind $AB$ und $BA$ verschieden.
:::

:::osservazione{#prodotto-per-colonne titolo="Das Produkt Spalte für Spalte und lineare Systeme"}
Die Spalte $k$ von $AB$ ist das Produkt von $A$ Spalte $k$ von $B$. Das Produkt von $A \in M_{m,n}(\mathbb{R})$ durch einen Spaltenvektor $x \in \mathbb{R}^n$ ist die **Linearkombination der Spalten** $A^1, \dots, A^n$ von $A$ mit Koeffizienten, die von den Komponenten von $x$ gegeben werden:
$$
Ax = x_1 A^1 + x_2 A^2 + \dots + x_n A^n .
$$
Diese Interpretation erklärt die Definition des Produkts: ein lineares System von $m$ Gleichungen in $n$ Unbekannten wird als eine einzige Matrixgleichung $Ax = b$, mit $A$ der Koeffizientenmatrix und $b$ der Spalte der konstanten Begriffe geschrieben. Das System
$$
\begin{cases}
2x_1 - x_2 = 3 \\[4pt]
x_1 + 4x_2 = 6
\end{cases}
$$
ist $\begin{pmatrix} 2 & -1 \\ 1 & 4 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} 3 \\ 6 \end{pmatrix}$ gleichzusetzen und fragt, mit welchen Koeffizienten die Spalten $(2, 1)$ und $(-1, 4)$ $(3, 6)$ ergeben; die Lösung ist $x = (2, 1)$, wie die Abbildung zeigt. Die Untersuchung von Systemen in dieser Form findet sich im Thema lineare Systeme und Rang.

::grafico{vettori="0,0,2,1,A¹;0,0,-1,4,A²;0,0,3,6,b" segmenti="2,1,4,2;4,2,3,6" punti="4,2,vuoto" etichette="4.15,1.55,2A¹" xmin=-2 xmax=5.5 ymin=-0.8 ymax=6.8 uguale=1 titolo="Der Vektor $b = (3, 6)$ ist die Linearkombination $2A^1 + A^2$ der Spalten $A^1 = (2, 1)$ und $A^2 = (-1, 4)$. Daher löst $x = (2, 1)$ das System $Ax = b$"}

:::

::::teorema{#proprieta-del-prodotto titolo="Produkteigenschaften Zeilen für Spalten"}
$A, B, C$ seien Matrizen und $k \in \mathbb{R}$, mit Dimensionen, so dass die angegebenen Operationen definiert werden. Dann:

- $(AB)C = A(BC)$ (Assoziatives Vermögen);
- $A(B + C) = AB + AC$ und $(A + B)C = AC + BC$ (Vertriebseigenschaften);
- $(kA)B = k(AB) = A(kB)$;
- $I_m A = A = A I_n$ für alle $A \in M_{m,n}(\mathbb{R})$.

Die assoziative Eigenschaft ermöglicht es, $ABC$ ohne Mehrdeutigkeit zu schreiben und Kräfte zu definieren; die Identität spielt die Rolle der Zahl $1$. In den distributiven Eigenschaften ist die Seite wichtig: in $A(B + C)$ bleibt die Matrix $A$ in beiden Begriffen links.

:::dimostrazione
Lass $A \in M_{m,n}(\mathbb{R})$, $B \in M_{n,p}(\mathbb{R})$, $C \in M_{p,q}(\mathbb{R})$. Nach Definition des Erzeugnisses ist der Eintrag in Position $(i, l)$ von $(AB)C$
$$
\big( (AB)C \big)_{il}
= \sum_{k=1}^{p} (AB)_{ik}\, c_{kl}
= \sum_{k=1}^{p} \sum_{j=1}^{n} a_{ij}\, b_{jk}\, c_{kl} .
$$
Der Eintrag in Position $(i, l)$ von $A(BC)$ ist
$$
\big( A(BC) \big)_{il}
= \sum_{j=1}^{n} a_{ij}\, (BC)_{jl}
= \sum_{j=1}^{n} \sum_{k=1}^{p} a_{ij}\, b_{jk}\, c_{kl} .
$$
Die beiden Doppelsummen haben die gleichen Begriffe in einer anderen Reihenfolge, so dass sie zusammenfallen; da die beiden Matrizen auch die gleichen Dimensionen $m \times q$ haben, sind sie gleich. Die anderen Eigenschaften werden auf die gleiche Weise überprüft: für die erste Verteilungseigenschaft hat man $\sum_j a_{ij}(b_{jk} + c_{jk}) = \sum_j a_{ij} b_{jk} + \sum_j a_{ij} c_{jk}$, und für die Identität stellt man fest, dass in der Summe $\sum_j a_{ij}\, (I_n)_{jk}$ der einzige nichtzero Begriff der mit $j = k$ ist, was $a_{ik}$ entspricht.
:::
::::

## Nichtkommutativität und Nullteiler

:::attenzione
Das Matrixprodukt ist **nicht pendelnd**. Auch wenn $A$ und $B$ quadratisch sind, so dass $AB$ und $BA$ beide definiert sind und die gleichen Dimensionen haben, im Allgemeinen $AB \neq BA$:
$$
A =
\begin{pmatrix}
1 & 1 \\
0 & 1
\end{pmatrix},
\quad
B =
\begin{pmatrix}
1 & 0 \\
1 & 1
\end{pmatrix},
\qquad
AB =
\begin{pmatrix}
2 & 1 \\
1 & 1
\end{pmatrix},
\quad
BA =
\begin{pmatrix}
1 & 1 \\
1 & 2
\end{pmatrix} .
$$
:::

:::definizione{#matrici-che-commutano titolo="Kommutierende Matrizen"}
Zwei Matrizen $A, B \in M_n(\mathbb{R})$ **behaupten** wenn $AB = BA$. Jede Matrix pendelt mit $I_n$, mit der Nullmatrix und mit eigenen Kräften; zwei diagonale Matrizen derselben Ordnung pendeln immer, weil ihr Produkt die diagonale Matrix der Produkte der Diagonalen Einträge ist. Um *alle* die Matrizen zu finden, die mit einer gegebenen Matrix $A$ pendeln, schreibt man $X$ mit unbekannten Einträgen und löst das lineare System, das aus der Gleichheit $AX = XA$ gewonnen wird.
:::

:::osservazione{#prodotti-notevoli titolo="Hervorragende Produkte zwischen den Matrizen"}
Durch das Vertriebseigentum, für alle $A, B \in M_n(\mathbb{R})$
$$
(A + B)^2 = (A + B)(A + B) = A^2 + AB + BA + B^2 .
$$
Die Formel $(A + B)^2 = A^2 + 2AB + B^2$ ist, wenn und nur wenn $AB + BA = 2AB$, d.h *genau dann, wenn* $A$ und $B$ Sie fahren. In ähnlicher Weise $(A + B)(A - B) = A^2 - AB + BA - B^2$, die mit $A^2 - B^2$ zusammenfällt, wenn und nur wenn $AB = BA$. Wenn $AB = BA$ die **binomiale Formel** $(A + B)^k = \sum_{j=0}^{k} \binom{k}{j} A^{k-j} B^j$ ebenfalls gilt, mit dem gleichen Beweis durch Induktion wie im numerischen Fall.
:::

:::definizione{#divisori-dello-zero titolo="Nullteiler"}
Eine Matrix $A \neq O$ wird als **Nullteiler** bezeichnet, wenn es eine Matrix $B \neq O$ gibt, die $AB = O$ oder $BA = O$ entspricht. Unter den reellen Zahlen ist ein Produkt nur Null, wenn einer der Faktoren Null ist; unter den Matrizen hält diese Nullprodukteigenschaft *nicht*:
$$
\begin{pmatrix}
1 & 1 \\
1 & 1
\end{pmatrix}
\begin{pmatrix}
1 & -1 \\
-1 & 1
\end{pmatrix}
=
\begin{pmatrix}
0 & 0 \\
0 & 0
\end{pmatrix},
\qquad
\begin{pmatrix}
0 & 1 \\
0 & 0
\end{pmatrix}^2
=
\begin{pmatrix}
0 & 0 \\
0 & 0
\end{pmatrix} .
$$
Im ersten Produkt sendet der linke Faktor jeden Vektor $(t, -t)$ zum Nullvektor, und die Spalten des rechten Faktors sind von diesem Typ, wie die Abbildung zeigt.

::grafico{f="-x;x" vettori="0,0,1,-1,c₁;0,0,-1,1,c₂" etichette="1.25,-1.75,y = −x;1.3,1.75,y = x" xmin=-2.2 xmax=2.2 ymin=-2.2 ymax=2.2 uguale=1 titolo="Die Spalten $c_1 = (1, -1)$ und $c_2 = (-1, 1)$ des rechten Faktors liegen auf der Geraden $y = -x$, die der linke Faktor auf den Nullvektor abbildet. Jedes Bild unter dem linken Faktor liegt auf der Geraden $y = x$ (gestrichelt)"}

:::

:::attenzione
Von $AB = AC$ mit $A \neq O$ folgt es *nicht* diesem $B = C$. Mit
$$
A =
\begin{pmatrix}
1 & 1 \\
1 & 1
\end{pmatrix},
\qquad
C =
\begin{pmatrix}
2 & 1 \\
-1 & 0
\end{pmatrix}
$$
man hat $AC = A = A I_2$ und doch $C \neq I_2$. Stornierung ist erlaubt, wenn $A$ ist invertibel: Multiplikation beider Seiten auf der linken Seite mit $A^{-1}$ gibt $B = C$.
:::

## Transponierte Matrix

:::definizione{#trasposta titolo="Transponierte Matrix"}
Sowohl $A = (a_{ij}) \in M_{m,n}(\mathbb{R})$. Die **transpose** von $A$ ist die Matrix $A^T \in M_{n,m}(\mathbb{R})$ mit Eintrag in Position $(i, j)$ gleich $a_{ji}$, d.h. die Matrix, deren Spalten die Zeilen von $A$ sind. Eine quadratische Matrix ist symmetrisch, wenn und nur wenn $A^T = A$, und ist antisymmetrisch, wenn und nur wenn $A^T = -A$. Die Transponierung wird verwendet, um das Skalarprodukt in Matrixform zu schreiben, $u \cdot v = u^T v$ für Spaltenvektoren $u, v \in \mathbb{R}^n$, und um von den Zeilen auf die Spalten einer Matrix zu übergehen.
:::

:::esempio
$$
A =
\begin{pmatrix}
1 & 2 & 0 \\
-1 & 3 & 1
\end{pmatrix},
\qquad
A^T =
\begin{pmatrix}
1 & -1 \\
2 & 3 \\
0 & 1
\end{pmatrix},
\qquad
A A^T =
\begin{pmatrix}
5 & 5 \\
5 & 11
\end{pmatrix} .
$$
Das Produkt $A A^T$ ist quadratisch und symmetrisch, in Übereinstimmung mit den Eigenschaften der Transponierten.
:::

::::teorema{#proprieta-della-trasposta titolo="Übertragungseigenschaften"}
$A, B$ seien Matrizen und $k \in \mathbb{R}$, mit Dimensionen, so dass die angegebenen Operationen definiert werden. Dann:

- $(A^T)^T = A$;
- $(A + B)^T = A^T + B^T$ und $(kA)^T = k A^T$;
- $(AB)^T = B^T A^T$.

Bei der Transponierten eines Produkts wird die **Zeile der Faktoren umgekehrt**. Für jeden $A \in M_{m,n}(\mathbb{R})$ ergibt sich, dass $A A^T$ und $A^T A$ symmetrisch sind, seit $(A A^T)^T = (A^T)^T A^T = A A^T$; ähnlich ist für jeden $A \in M_n(\mathbb{R})$ die Matrix $A + A^T$ symmetrisch und $A - A^T$ skew-symmetrisch.

:::dimostrazione
Die ersten Eigenschaften folgen der Definition, da die zweimalige Transposition jeden Eintrag an seinen Ort zurückbringt und eine Summe oder mehrere Akte durch Eintrag transponiert. Für die letzte lassen $A \in M_{m,n}(\mathbb{R})$ und $B \in M_{n,p}(\mathbb{R})$; beide Matrizen $(AB)^T$ und $B^T A^T$ sind $p \times m$. Der Eintrag in Position $(k, i)$ von $(AB)^T$ ist der Eintrag in Position $(i, k)$ von $AB$:
$$
\big( (AB)^T \big)_{ki} = (AB)_{ik} = \sum_{j=1}^{n} a_{ij}\, b_{jk} .
$$
Da $(B^T)_{kj} = b_{jk}$ und $(A^T)_{ji} = a_{ij}$ ist der Eintrag in Position $(k, i)$ von $B^T A^T$
$$
\big( B^T A^T \big)_{ki} = \sum_{j=1}^{n} (B^T)_{kj}\, (A^T)_{ji} = \sum_{j=1}^{n} b_{jk}\, a_{ij} .
$$
Die beiden Summen stimmen mit der Kommutabilität des Produkts der reellen Zahlen überein, also $(AB)^T = B^T A^T$.
:::
::::

:::attenzione
Die Formel $(AB)^T = A^T B^T$ ist falsch. Mit $A = \begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix}$ und $B = \begin{pmatrix} 3 & 0 \\ 1 & 2 \end{pmatrix}$ bekommt man
$$
(AB)^T = B^T A^T =
\begin{pmatrix}
5 & -1 \\
4 & -2
\end{pmatrix},
\qquad
A^T B^T =
\begin{pmatrix}
3 & 1 \\
6 & 0
\end{pmatrix} .
$$
:::

## Potenzen einer Matrix

:::definizione{#potenze-di-una-matrice titolo="Leistung einer quadratischen Matrix"}
Sowohl $A \in M_n(\mathbb{R})$. Eine Gruppe $A^0 = I_n$ und, für jede ganze Zahl $k \geq 1$, $A^k = A^{k-1} A$, d.h. $A^k$ ist das Produkt von $k$ Faktoren gleich $A$. **Die Kräfte**sind für Quadratmatrizen nur** definiert, da das Produkt $AA$ die Anzahl der Spalten von $A$ benötigt, um der Anzahl der Zeilen zu entsprechen. Durch das assoziative Eigentum, $A^h A^k = A^{h+k}$ und $(A^h)^k = A^{hk}$; die Regel $(AB)^k = A^k B^k$ statt hält, wenn $A$ und $B$ pendeln.
:::

:::teorema{#potenze-di-matrici-diagonali titolo="Kraft von diagonalen und dreieckigen Matrizen"}
Sowohl $D = \operatorname{diag}(d_1, \dots, d_n)$. Dann für jede ganze Zahl $k \geq 0$
$$
D^k = \operatorname{diag}(d_1^{\,k}, \dots, d_n^{\,k}) .
$$
Die Aussage wird durch **induktion** auf $k$ bewiesen: das Produkt aus zwei diagonalen Matrizen ist die diagonale Matrix der Produkte der entsprechenden Einträge, so dass von $D^{k-1} = \operatorname{diag}(d_1^{\,k-1}, \dots, d_n^{\,k-1})$ folgt, dass $D^k = D^{k-1} D = \operatorname{diag}(d_1^{\,k}, \dots, d_n^{\,k})$. Zum Beispiel $\operatorname{diag}(2, -1)^5 = \operatorname{diag}(32, -1)$. Die Kräfte einer oberen Dreiecksmatrix bleiben oben dreieckig und haben auf der Diagonale die Kräfte der Diagonalen, während die Einträge über der Diagonale berechnet werden müssen. Dieses Theorem ist die Basis für die Berechnung von Kräften durch Diagonalisierung, $A^k = P D^k P^{-1}$, die im Thema Eigenwerte behandelt wird.
:::

:::osservazione{#potenze-per-induzione titolo="Kraft mit der vermuteten Formel und der Induktion"}
Für eine Matrix, die nicht diagonal ist, berechnet man die ersten Kräfte, vermutet die allgemeine Form von $A^k$ und beweist sie **durch Induktion**. Für $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ findet man $A^2 = \begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}$ und $A^3 = \begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix}$, was zur Vermutung $A^k = \begin{pmatrix} 1 & 2k \\ 0 & 1 \end{pmatrix}$ führt. Es gilt für $k = 1$; wenn es für $k$ gilt, dann
$$
A^{k+1} = A^k A =
\begin{pmatrix}
1 & 2k \\
0 & 1
\end{pmatrix}
\begin{pmatrix}
1 & 2 \\
0 & 1
\end{pmatrix}
=
\begin{pmatrix}
1 & 2k + 2 \\
0 & 1
\end{pmatrix},
$$
so hält es auch für $k + 1$. Die zweite Spalte von $A^k$ ist $A^k$, die auf den Vektor $(0, 1)$ angewendet wird, und die Abbildung zeigt, wie jede Multiplikation um $A$ sie horizontal um $2$ verschiebt.

::grafico{vettori="0,0,0,1;0,0,2,1;0,0,4,1;0,0,6,1" segmenti="-0.5,1,7,1" etichette="0.12,1.35,k = 0;1.8,1.35,k = 1;3.8,1.35,k = 2;5.8,1.35,k = 3" xmin=-1 xmax=7.5 ymin=-0.8 ymax=2 uguale=1 titolo="Die zweiten Spalten $(2k, 1)$ von $A^k$ für $k = 0, 1, 2, 3$ liegen auf der Geraden $y = 1$ im Abstand $2$ voneinander"}

:::

:::definizione{#matrice-nilpotente titolo="Nilpotente Matrix"}
Eine Matrix $N \in M_n(\mathbb{R})$ wird **nilpotent** genannt, wenn es eine ganze $k \geq 1$ gibt, die $N^k = O$; eine nilpotent Matrix ist also kein Nullteiler. Die oberen Dreiecksmatrizen mit Nulldiagonale sind nilpotent:
$$
N =
\begin{pmatrix}
0 & 1 & 0 \\
0 & 0 & 1 \\
0 & 0 & 0
\end{pmatrix},
\qquad
N^2 =
\begin{pmatrix}
0 & 0 & 1 \\
0 & 0 & 0 \\
0 & 0 & 0
\end{pmatrix},
\qquad
N^3 = O .
$$
Bei jeder Leistung bewegt sich die Diagonale der Elemente von $1$ um einen Platz nach oben rechts, so dass die Matrix nach drei Schritten nichts ist. Nilpotent Matrizen werden verwendet, um die Kräfte der Matrizen der Form $\lambda I_n + N$ zu berechnen: da $I_n$ mit $N$ pendeln, gilt die **binomiale Formel**, und die Summe endet, weil die Kräfte von $N$ von irgendeinem Exponenten an Null sind.
:::

## Inverse Matrix

:::definizione{#matrice-invertibile titolo="Inverter Matrix"}
Eine Matrix $A \in M_n(\mathbb{R})$ wird als **invertiert** bezeichnet, wenn eine Matrix $B \in M_n(\mathbb{R})$ vorhanden ist, die
$$
AB = BA = I_n .
$$
Der $B$ wird als das **inverse** von $A$ bezeichnet und wird durch $A^{-1}$ bezeichnet. Die inverse ermöglicht es, Matrixgleichungen wie numerische zu lösen: Wenn $A$ invertibel ist, hat die Gleichung $AX = C$ die einzigartige Lösung $X = A^{-1} C$, die durch Multiplikation beider Seiten links mit $A^{-1}$ erhalten wird. Insbesondere das Linearsystem $Ax = b$ hat die einzigartige Lösung $x = A^{-1} b$. Die Definition betrifft nur *eckige Matrizen*.
:::

:::esempio
Für $A = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ und $B = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$ berechnet man
$$
AB =
\begin{pmatrix}
2 - 1 & -2 + 2 \\
1 - 1 & -1 + 2
\end{pmatrix}
= I_2,
\qquad
BA =
\begin{pmatrix}
2 - 1 & 1 - 1 \\
-2 + 2 & -1 + 2
\end{pmatrix}
= I_2,
$$
$A$ ist daher **vertauschbar** und $A^{-1} = B$. Auf einen Vektor angewendet, $A^{-1}$ löst den Effekt von $A$ auf, wie die Abbildung zeigt.

::grafico{vettori="0,0,1,1,x;0,0,3,2,Ax" xmin=-0.6 xmax=3.8 ymin=-0.6 ymax=2.8 uguale=1 titolo="$A$ bildet $x = (1, 1)$ auf $Ax = (3, 2)$ ab und $A^{-1}$ führt $(3, 2)$ auf $(1, 1)$ zurück, denn $A^{-1}(Ax) = I_2\, x = x$"}

:::

::::teorema{#unicita-dell-inversa titolo="Eindeutigkeit des Gegenteils"}
$A \in M_n(\mathbb{R})$ und $B, C \in M_n(\mathbb{R})$ so sein, dass $BA = I_n$ und $AC = I_n$. Dann $B = C$. Insbesondere, wenn $A$ ist invertierbare, ist seine Umkehrung **unique**, und die Notation $A^{-1}$ ist gerechtfertigt.

:::dimostrazione
Durch die assoziative Eigenschaft des Produkts und durch die Eigenschaften der Identität,
$$
B = B I_n = B(AC) = (BA)C = I_n C = C .
$$
Wenn $B$ und $C$ zwei Inverse von $A$ sind, erfüllen sie insbesondere $BA = I_n$ und $AC = I_n$, so dass sie zusammenfallen.
:::
::::

::::teorema{#proprieta-dell-inversa titolo="Eigenschaften der umgekehrten Matrix"}
$A, B \in M_n(\mathbb{R})$ invertierbar sein lassen und $k \in \mathbb{R}$ mit $k \neq 0$. Dann sind $A^{-1}$, $AB$, $A^T$ und $kA$ invertierbar und
$$
(A^{-1})^{-1} = A,
\qquad
(AB)^{-1} = B^{-1} A^{-1},
\qquad
(A^T)^{-1} = (A^{-1})^T,
\qquad
(kA)^{-1} = \frac{1}{k}\, A^{-1} .
$$
Wie bei der Transponierten wird im Inversen eines Produkts die **Zeile der Faktoren umgekehrt**. Durch Induktion ist das Produkt beliebiger Anzahl invertierbarer Matrizen mit $(A_1 A_2 \cdots A_r)^{-1} = A_r^{-1} \cdots A_2^{-1} A_1^{-1}$ umvertbar. Eine diagonale Matrix mit diagonalen Elementen, die alle nicht null sind, ist mit $\operatorname{diag}(d_1, \dots, d_n)^{-1} = \operatorname{diag}\!\left( \dfrac{1}{d_1}, \dots, \dfrac{1}{d_n} \right)$ umkehrbar.

:::dimostrazione
Durch die Eindeutigkeit des Inversen genügt es, in jedem Fall zu überprüfen, dass die vorgeschlagene Matrix auf der rechten und linken Seite multipliziert ergibt $I_n$. Die Gleichheit $A A^{-1} = A^{-1} A = I_n$ sagt, dass $A$ die Umkehrung von $A^{-1}$ ist. Für das Produkt, das die assoziative Eigenschaft verwendet,
$$
(AB)(B^{-1} A^{-1}) = A (B B^{-1}) A^{-1} = A I_n A^{-1} = A A^{-1} = I_n,
$$
und auf die gleiche Weise $(B^{-1} A^{-1})(AB) = B^{-1} (A^{-1} A) B = B^{-1} B = I_n$. Für die Transponierte der Richtlinie ist die Regel $(XY)^T = Y^T X^T$
$$
A^T (A^{-1})^T = (A^{-1} A)^T = I_n^T = I_n,
\qquad
(A^{-1})^T A^T = (A A^{-1})^T = I_n .
$$
Schließlich $(kA) \cdot \dfrac{1}{k} A^{-1} = \dfrac{k}{k}\, A A^{-1} = I_n$, und auch mit den Faktoren getauscht.
:::
::::

:::richiamo{titolo="Eindeutigkeit des Gegenteils"}
Wenn $BA = I_n$ und $AC = I_n$, dann $B = C$.
:::

::::teorema{#matrici-non-invertibili titolo="Ausreichende Voraussetzungen für die Nichtumkehrbarkeit"}
Sowohl $A \in M_n(\mathbb{R})$.

- Wenn $A$ eine Nullzeile oder eine Nullspalte hat, dann ist $A$ nicht invertierbar.
- Wenn $B \in M_n(\mathbb{R})$ mit $B \neq O$ vorhanden ist, so dass $AB = O$ oder $BA = O$, dann $A$ nicht umkehrbar ist.

Der zweite Punkt besagt, dass ein **zero-Divisor nicht invertierbar ist**; insbesondere eine Nullpotenz-Matrix nicht invertierbar ist. Diese Bedingungen ermöglichen es, die Invertierbarkeit ohne Berechnungen auszuschließen, während die Reduktion auf die Zeilenstufenform in jedem Fall entscheidet.

:::dimostrazione
Wenn Zeile $i$ von $A$ Null ist, ist die Definition der Produktzeile $i$ von $AB$ für jede $B$ Null, also $AB \neq I_n$ für jede $B$ und $A$ keine Umkehrung; wenn Spalte $k$ von $A$ Null ist, argumentiert man in gleicher Weise in Spalte $k$ von $BA$. Nehmen wir jetzt $AB = O$ mit $B \neq O$ an und, für einen Widerspruch, dass $A$ invertibel ist. Multiplikation links durch $A^{-1}$ gibt
$$
B = I_n B = (A^{-1} A) B = A^{-1} (AB) = A^{-1} O = O,
$$
die $B \neq O$ widerspricht. Die Sache $BA = O$ wird durch Multiplikation rechts mit $A^{-1}$ behandelt.
:::
::::

:::osservazione{#inversa-da-un-identita titolo="Von einer polynomen Identität umgekehrt"}
Wenn eine Matrix eine polynomische Identität mit einem nichtzero-konstanten Term erfüllt, wird das Inverse durch das Factoring aus $A$ gewonnen. Wenn zum Beispiel $A^2 - 4A + 3I_n = O$, dann $A(4I_n - A) = 3I_n$ und auch $(4I_n - A)A = 3I_n$, weil $A$ mit $I_n$ pendeln; daher $A$ ist invertibel und
$$
A^{-1} = \frac{1}{3}\,(4I_n - A) .
$$
Mit der gleichen Faktorisierung hat man für $N$ Nilpotent mit $N^3 = O$ $(I_n - N)(I_n + N + N^2) = I_n - N^3 = I_n$, daher ist $I_n - N$ mit inverse $I_n + N + N^2$ umvertbar.
:::

## Umformung in Zeilenstufenform

:::definizione{#operazioni-elementari titolo="Zeileneinteilung"}
$A$ sei eine Matrix mit den Zeilen $R_1, \dots, R_m$. Es gibt drei **Elementarreihenoperationen**:

- Austausch von zwei Zeilen, $R_i \leftrightarrow R_j$;
- Multiplikation einer Zeile mit einem nichtzero-Skalar, $R_i \to k R_i$ mit $k \neq 0$;
- Eine Zeile durch die Summe von sich selbst und ein Vielfaches einer anderen Zeile ersetzen, $R_i \to R_i + k R_j$ durch $j \neq i$.

Jede Elementaroperation wird durch eine Elementaroperation desselben Typs rückgängig gemacht: $R_i \leftrightarrow R_j$ für sich, $R_i \to k R_i$ durch $R_i \to \dfrac{1}{k} R_i$, $R_i \to R_i + k R_j$ durch $R_i \to R_i - k R_j$. Auf die Augmented Matrix eines linearen Systems angewandt, erzeugen Elementaroperationen ein System mit den **selben Lösungen**; aus diesem Grund sind sie das Rechenwerkzeug für Systeme, Rang und Inverse. In Berechnungen wird jede Operation über dem Pfeil geschrieben, zum Beispiel $\xrightarrow{R_2 \to R_2 - 2R_1}$.
:::

:::definizione{#matrice-a-scala titolo="Matrix und Pivot"}
Eine Matrix ist **a Zeilenskala**, wenn beide Bedingungen erfüllt sind:

- alle Nullzeilen befinden sich am unteren Rand der Matrix;
- In jeder nicht Nullzeile liegt der erste Eintrag, der **pivot** genannt wird, in einer Spalte, die streng rechts vom Pivotelement der vorherigen Zeile liegt.

Unter jedem Pivotelement sind also nur Nullen. Eine Matrix im Maßstab wird als **verringert** bezeichnet, wenn zusätzlich jeder Pivot $1$ ist und das einzige Element in seiner Spalte ist. Eine quadratische Matrix im Maßstab ist eine Dreiecksmatrix höher.
:::

:::esempio
$$
\begin{pmatrix}
2 & 1 & 0 & 3 \\
0 & 0 & -1 & 4 \\
0 & 0 & 0 & 5
\end{pmatrix},
\qquad
\begin{pmatrix}
1 & 0 & 2 \\
0 & 1 & -3 \\
0 & 0 & 0
\end{pmatrix} .
$$
Die erste Matrix ist in Zeilenstufenform mit Drehungen $2$, $-1$, $5$ in Spalten $1$, $3$, $4$. Die zweite ist in reduzierter Zeilenstufenform mit zwei Drehungen und einer Null-Zeile. Die Matrix $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ ist *nicht* in der Zeilenstufenform, weil das Pivotelement der zweiten Zeile links von der der ersten liegt; der Tausch $R_1 \leftrightarrow R_2$ bringt sie in die Zeilenstufenform.
:::

::::teorema{#algoritmo-di-gauss titolo="Gauß-Algorithmen"}
Jede Matrix kann in eine Reihen-Echelon-Matrix mit einer endlichen Anzahl von Elementarreihenoperationen und mit weiteren Operationen in eine reduzierte Reihen-Echelon-Matrix umgewandelt werden. Die Reduktion auf die Zeilenstufenform wird verwendet, um lineare Systeme zu lösen, den Rang zu berechnen und den Inversen zu berechnen. Die Anzahl der Pivotelemente hängt nicht von den gewählten Operationen ab und ist der Rang der Matrix, der im Thema lineare Systeme und Rang behandelt wird.

:::dimostrazione
Wir gehen mit der Induktion auf der Punkt $m$ der Zeilen. Wenn die Matrix Null ist, ist sie bereits in Zeilenstufenform. Andernfalls soll $c$ die erste Nullspalte sein; bei einem Swap bringt man in die erste Zeile eine Zeile mit einem ungleich Nulleintrag $p$ in Spalte $c$, die zum Pivot wird. Für jede Zeile $R_i$ mit $i \geq 2$ und Eintrag $a_{ic}$ in Spalte $c$ macht der Vorgang $R_i \to R_i - \dfrac{a_{ic}}{p} R_1$ diesen Eintrag Null. Nach diesen Schritten sind die Spalten links von $c$ Null und in Spalte $c$ ist der einzige ungleich Null-Eintrag der Pivot in der ersten Zeile. Die induzierende Voraussetzung besagt, dass die Submatrix, die von den Zeilen ab der zweiten gebildet wird, auf die Zeile Zeilenstufenform reduziert wird, wobei Operationen die erste Zeile nicht beeinflussen; die resultierende Matrix ist in der Zeile Zeilenstufenform, weil die Drehungen der folgenden Zeilen rechts von Spalte $c$ liegen. Um die reduzierte Form zu erhalten, teilt man jede nicht Nullzeile durch ihren Pivot und macht die Einträge über jedem Pivot Null mit Operationen des dritten Typs.
:::
::::

:::esempio{titolo="Skalierte Reduktion einer Matrix 3 × 4"}
$$
\begin{pmatrix}
1 & 2 & -1 & 3 \\
2 & 4 & 1 & 0 \\
-1 & -2 & 2 & -5
\end{pmatrix}
\xrightarrow[R_3 \to R_3 + R_1]{R_2 \to R_2 - 2R_1}
\begin{pmatrix}
1 & 2 & -1 & 3 \\
0 & 0 & 3 & -6 \\
0 & 0 & 1 & -2
\end{pmatrix}
$$
$$
\xrightarrow{R_2 \leftrightarrow R_3}
\begin{pmatrix}
1 & 2 & -1 & 3 \\
0 & 0 & 1 & -2 \\
0 & 0 & 3 & -6
\end{pmatrix}
\xrightarrow{R_3 \to R_3 - 3R_2}
\begin{pmatrix}
1 & 2 & -1 & 3 \\
0 & 0 & 1 & -2 \\
0 & 0 & 0 & 0
\end{pmatrix}
$$
Nach dem ersten Schritt ist die zweite Spalte Null unter der ersten Zeile, so dass der zweite Pivot in der dritten Spalte gesucht wird; der Zeilentausch bringt den Pivot $1$ nach oben und vermeidet Brüche. Die endgültige Matrix ist in Zeile echelonform mit **zwei Pivotelemente**, in den Spalten $1$ und $3$.
:::

::::teorema{#matrici-elementari titolo="Grundreifen"}
Eine **elementare Matrix** der Ordnung $m$ ist die Matrix $E$, die durch Anwendung einer einzelnen Elementarreihe auf $I_m$ ermittelt wird. Dann:

- für jeden $A \in M_{m,n}(\mathbb{R})$ Erzeugnis $EA$ die Matrix, die durch die Anwendung derselben Operation auf $A$ gewonnen wird;
- $E$ ist invertibel, und $E^{-1}$ ist die elementare Matrix der inversen Operation.

Die Reduzierung von $A$ bei den Verfahren, die $E_1, E_2, \dots, E_r$ entsprechen, bedeutet daher, sie links mit dem Produkt $E_r \cdots E_2 E_1$ zu multiplizieren, das nicht umkehrbar ist. Zum Beispiel entspricht in der Reihenfolge $3$ der Betrieb $R_3 \to R_3 - 2R_1$
$$
E =
\begin{pmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
-2 & 0 & 1
\end{pmatrix},
\qquad
E^{-1} =
\begin{pmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
2 & 0 & 1
\end{pmatrix} .
$$

:::dimostrazione
Zeile $i$ von $EA$ ist das Produkt der Zeile $i$ von $E$ von $A$, d. h. die Linearkombination der Zeilen $A$ mit Koeffizienten, die durch die Einträge in Zeile $i$ von $E$ angegeben sind. Für $R_i \to R_i + k R_j$ Zeile $i$ von $E$ hat $1$ in Position $i$ und $k$ in Position $j$, also ist Zeile $i$ von $EA$ $R_i + k R_j$, während die anderen Zeilen von $E$ mit denen von $I_m$ übereinstimmen und die anderen Zeilen von $A$ unverändert lassen. Die beiden anderen Typen werden auf die gleiche Weise überprüft. Nun soll $E'$ die elementare Matrix der inversen Operation sein. Die erste Ziffer $E'E$ ergibt sich aus der Anwendung der umgekehrten Transaktion auf $E$ der Transaktion, die $E$ von $I_m$, also $E'E = I_m$, mit der gleichen Begründung $EE' = I_m$, also $E' = E^{-1}$, bewirkt hat.
:::
::::

## Inverse mit dem Gauß-Jordan-Verfahren berechnen

::::teorema{#teorema-di-gauss-jordan titolo="Gauß-Jordan-Theorie"}
Es sei $A \in M_n(\mathbb{R})$ und $R$ die Matrix mit reduzierter Matrix, die aus $A$ mit Elementar-Zeilenoperationen. Dann ist $A$ invertierbar *if und nur wenn* $R = I_n$, d.h. wenn und nur wenn die Reduktion auf Zeilenstufenform $A$ $n$ Drehungen erzeugt. In diesem Fall werden $A$ in $I_n$ umgewandelt und $I_n$ in $A^{-1}$ umgewandelt.

Das Theorem liefert sofort ein **Invertierbarkeitskriterium** und eine **Methode für das Rechnen** das Inverse. Eine obere Dreiecksmatrix mit allen Diagonaleinträgen ungleich Null hat beispielsweise $n$ Pivots und ist daher invertibel.

:::dimostrazione
$E_1, \dots, E_r$ seien die elementaren Matrizen der verwendeten Operationen, und $P = E_r \cdots E_1$, so dass $R = PA$; durch das Theorem auf elementaren Matrizen und durch die Eigenschaften des Inversen, $P$ ist invertibel. Wenn $R$ $n$ Pivots hat, sind die Pivotsäulen $n$ streng steigende Indizes zwischen $1$ und $n$, so liegt der Pivot der Zeile $i$ in Spalte $i$; da jeder Pivot $1$ entspricht und der einzige ungleich Nulleintrag seiner Spalte, $R = I_n$ ist. Wenn es stattdessen weniger als $n$ Pivots gibt, gibt es weniger als $n$ ungleich Null Zeilen, und da die Null Zeilen unten sind, ist die letzte Zeile von $R$ Null.

Wenn $R = I_n$, dann $PA = I_n$. Die Multiplikation links durch $P^{-1}$ ergibt $A = P^{-1}$, also ist $A$ invertibel, als umgekehrte einer invertierbaren Matrix und $A^{-1} = (P^{-1})^{-1} = P = E_r \cdots E_1 I_n$; daher wird die inverse durch Anwendung auf $I_n$ die gleichen Operationen in der gleichen Reihenfolge erhalten.

Wenn $R \neq I_n$, dann $R$ hat seine letzte Zeile Null und, durch die ausreichenden Bedingungen für die Nicht-Invertierbarkeit, $R$ ist nicht invertibel. Wäre $A$ invertibel, wäre $R = PA$ auch als Produkt von invertierbaren Matrizen invertibel; $A$ ist daher nicht invertibel.
:::
::::

:::richiamo{titolo="Grundreifen"}
Wenn $E$ die elementare Matrix einer Zeilenoperation ist, dann ist $EA$ die Matrix, die durch Anwendung dieser Operation auf $A$ erhalten wird, und $E$ ist invertibel.
:::

:::osservazione{#metodo-di-gauss-jordan titolo="Gauss-Jordan-Methode in der Praxis"}
Man schreibt die $n \times 2n$ Matrix, die durch das Platzieren von $A$ und $I_n$ nebeneinander erhalten wird, und reduziert sie mit Reihenoperationen, bis der linke Block in reduzierter Zeilenstufenform ist:
$$
\left( A \mid I_n \right) \longrightarrow \left( I_n \mid A^{-1} \right) .
$$
Die Operationen werden auf ganze Zeilen angewendet, so dass sie auf beiden Blöcken gleichzeitig wirken. Zuerst erzeugt man die Nullen unter der Diagonale, dann macht man die Drehungen gleich $1$, und schließlich erzeugt man die Nullen über der Diagonale, die von der letzten Spalte zur ersten geht. Wenn während der Reduktion eine Nullzeile im linken Block erscheint, gibt es weniger als $n$ Pivotelemente und $A$ ist **nicht invertierbar**. Die Operationen sind *alle* Zeilenoperationen, da eine Spaltenoperation der Multiplikation rechts durch eine Elementarmatrix entspricht und damit der rechte Block nicht mehr $A^{-1}$ ergibt. Nach der Berechnung erfolgt das Ergebnis nur mit dem Produkt $A A^{-1} = I_n$, für das Theorem auf der rechten und der linken Seite.
:::

::::teorema{#inversa-unilaterale titolo="Links und rechts umgekehrt"}
$A, B \in M_n(\mathbb{R})$ sei so, dass $AB = I_n$ sein. Dann ist $A$ invertierbar und $B = A^{-1}$; insbesondere $BA = I_n$ hält auch. Für Quadratmatrizen genügt also nur ein ** der beiden Gleichheiten der umgekehrten Definition. Das Invertierbarkeitskriterium über Determinante und die Formel für die Inversen über Cofaktors findet sich im Thema Determinante und Inverse Matrix.

:::dimostrazione
$R = PA$ sei die reduzierte Zeilenstufenform von $A$, mit $P$ invertierbaren und einem Produkt von Elementarmatrizen. Wäre $A$ nicht invertibel, so wäre die letzte Zeile von $R$ Null, so wäre die letzte Zeile von $RB$ auch Null; aber $RB = PAB = P$, das ist invertibel und durch die ausreichenden Bedingungen für Nicht-Invertierbarkeit hat keine Nullzeilen. Daher ist $A$ unumkehrbar, und die Multiplikation von $AB = I_n$ mit $A^{-1}$ links ergibt $B = A^{-1}$.
:::
::::

:::esempio{titolo="Umgekehrte Matrix 3 × 3"}
Sowohl $A = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 1 & 2 & 1 \end{pmatrix}$.
$$
\left(\begin{array}{ccc|ccc}
1 & 2 & 0 & 1 & 0 & 0 \\
0 & 1 & 1 & 0 & 1 & 0 \\
1 & 2 & 1 & 0 & 0 & 1
\end{array}\right)
\xrightarrow{R_3 \to R_3 - R_1}
\left(\begin{array}{ccc|ccc}
1 & 2 & 0 & 1 & 0 & 0 \\
0 & 1 & 1 & 0 & 1 & 0 \\
0 & 0 & 1 & -1 & 0 & 1
\end{array}\right)
$$
$$
\xrightarrow{R_2 \to R_2 - R_3}
\left(\begin{array}{ccc|ccc}
1 & 2 & 0 & 1 & 0 & 0 \\
0 & 1 & 0 & 1 & 1 & -1 \\
0 & 0 & 1 & -1 & 0 & 1
\end{array}\right)
\xrightarrow{R_1 \to R_1 - 2R_2}
\left(\begin{array}{ccc|ccc}
1 & 0 & 0 & -1 & -2 & 2 \\
0 & 1 & 0 & 1 & 1 & -1 \\
0 & 0 & 1 & -1 & 0 & 1
\end{array}\right)
$$
Der linke Block ist $I_3$ geworden, daher ist $A$ **vertauschbar** und
$$
A^{-1} =
\begin{pmatrix}
-1 & -2 & 2 \\
1 & 1 & -1 \\
-1 & 0 & 1
\end{pmatrix} .
$$
:::

:::esempio{titolo="Eine nicht umkehrbare Matrix"}
Für $A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$ ergibt sich die Reduzierung von $\left( A \mid I_2 \right)$
$$
\left(\begin{array}{cc|cc}
1 & 2 & 1 & 0 \\
2 & 4 & 0 & 1
\end{array}\right)
\xrightarrow{R_2 \to R_2 - 2R_1}
\left(\begin{array}{cc|cc}
1 & 2 & 1 & 0 \\
0 & 0 & -2 & 1
\end{array}\right) .
$$
Im linken Block erscheint eine Zeile nichts, so dass die Reduktion nur einen Pivot und $A$ **ist nicht umkehrbar**. In Übereinstimmung mit den ausreichenden Bedingungen für die Nicht-Invertierbarkeit ist $A$ ein Nullteiler:
$$
\begin{pmatrix}
1 & 2 \\
2 & 4
\end{pmatrix}
\begin{pmatrix}
2 & 0 \\
-1 & 0
\end{pmatrix}
=
\begin{pmatrix}
0 & 0 \\
0 & 0
\end{pmatrix} .
$$
:::

:::osservazione{#equazioni-matriciali titolo="Matrixgleichungen"}
$A \in M_n(\mathbb{R})$ sei unumkehrbar. Die Gleichungen in der unbekannten $X$
$$
AX = B
\qquad \text{und} \qquad
XA = B
$$
haben die einzigartigen Lösungen $X = A^{-1} B$ und $X = B A^{-1}$: im ersten Fall multipliziert man links durch $A^{-1}$, im zweiten auf der rechten Seite, und die beiden Ergebnisse sind im Allgemeinen unterschiedlich, weil das Produkt nicht pendelnd ist. Für $AX = B$ kann man $A^{-1}$ durch die Reduzierung der Augmented Matrix $\left( A \mid B \right)$ auf $\left( I_n \mid X \right)$, durch dasselbe Argument wie im Gauß-Jordan-Theorem vermeiden. Wenn $A$ *nicht* invertibel ist, schreibt man $X$ mit unbekannten Einträgen und löst das daraus resultierende lineare System; die Lösungen können nicht existieren oder unendlich viele sein.
:::
