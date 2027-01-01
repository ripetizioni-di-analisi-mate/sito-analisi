---
titolo: "Determinanten und inverse Matrizen"
sommario: "Wie man die Determinante einer quadratischen Matrix berechnet, welche Eigenschaften die Rechnung vereinfachen und wie die Determinante die Invertierbarkeit bestimmt und eine Formel für die Inverse liefert."
---

## Determinanten der Ordnung 2 und 3

:::definizione{#determinante-ordine-2 titolo="Bestellwert 2"}
Sowohl $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in M_2(\mathbb{R})$. Die **determinante** von $A$ ist die reelle Zahl
$$
\det A =
\begin{vmatrix} a & b \\ c & d \end{vmatrix}
= ad - bc ,
$$
Das heißt, das Produkt der Einträge auf der Hauptdiagonale abzüglich des Produktes der Einträge auf der Antidiagonal. Die Determinante weist jeder Quadratmatrix eine einzelne Zahl zu, und durch das Invertierbarkeitskriterium entscheidet diese Zahl, ob die Matrix invertibel ist. Zum Beispiel
$$
\begin{vmatrix} 3 & -2 \\ 5 & 4 \end{vmatrix} = 3 \cdot 4 - (-2) \cdot 5 = 22 .
$$
:::

:::osservazione{#significato-geometrico titolo="Geometrische Bedeutung"}
$u = (u_1, u_2)$ und $v = (v_1, v_2)$ sollen zwei Vektoren in der Ebene sein. Der **Bereich des Parallelogramms** mit zwei nebeneinanderliegenden Seiten entlang $u$ und $v$ ist der absolute Wert der Determinante der Matrix mit den Zeilen $u$ und $v$:
$$
\text{Flächeninhalt} = \left| \det \begin{pmatrix} u_1 & u_2 \\ v_1 & v_2 \end{pmatrix} \right| .
$$
Das Zeichen zeigt die Orientierung an: Die Determinante ist positiv, wenn die kürzeste Rotation von $u$ bis $v$ gegen den Uhrzeigersinn, negativ, wenn sie im Uhrzeigersinn ist. Für $u = (3, 1)$ und $v = (1, 2)$ erhält man $\det = 3 \cdot 2 - 1 \cdot 1 = 5$, also hat das Parallelogramm eine Fläche $5$. Das Dreieck mit den Seiten $u$ und $v$ ist die Hälfte des Parallelogramms und hat eine Fläche von $\dfrac{5}{2}$.

::grafico{area="2*x;x/3;0;1|2+(x-1)/3;x/3;1;3|2+(x-1)/3;1+2*(x-3);3;4" vettori="0,0,3,1,u;0,0,1,2,v" segmenti="3,1,4,3;1,2,4,3" etichette="1.8,1.4,area 5" xmin=-0.5 xmax=4.6 ymin=-0.5 ymax=3.5 uguale=1 titolo="Das Parallelogramm mit den Seiten $u = (3, 1)$ und $v = (1, 2)$ hat den Flächeninhalt $\left|\det \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}\right| = 5$"}

:::

:::attenzione
Die Determinante ist Null genau dann, wenn das Parallelogramm zu einem Segment degeneriert, d.h. wenn $u$ und $v$ **parallel** sind. Für $u = (2, 1)$ und $v = (4, 2)$ haben wir $v = 2u$, also sind die Zeilen der Matrix proportional und
$$
\begin{vmatrix} 2 & 1 \\ 4 & 2 \end{vmatrix} = 4 - 4 = 0 .
$$

::grafico{vettori="0,0,4,2;0,0,2,1" etichette="2.9,1.8,v = (4, 2);1.3,0.3,u = (2, 1)" xmin=-0.5 xmax=4.6 ymin=-0.5 ymax=2.6 uguale=1 titolo="Die Vektoren $u = (2, 1)$ und $v = (4, 2)$ liegen auf derselben Geraden. Das Parallelogramm hat den Flächeninhalt $0$ und die Determinante ist null"}

:::

:::definizione{#regola-di-sarrus titolo="Bestimmung der Ordnung 3 und Sarrus-Regel"}
Sowohl $A = (a_{ij}) \in M_3(\mathbb{R})$. Der **determinant** von $A$ ist
$$
\begin{aligned}
\det A ={}& a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} \\[4pt]
&- a_{13}a_{22}a_{31} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33} .
\end{aligned}
$$
**Sarrus' Regel** ist eine Möglichkeit, sich an die sechs Produkte zu erinnern: Kopieren Sie die ersten beiden Spalten rechts von der Matrix,
$$
\left(\begin{array}{ccc|cc}
a_{11} & a_{12} & a_{13} & a_{11} & a_{12} \\
a_{21} & a_{22} & a_{23} & a_{21} & a_{22} \\
a_{31} & a_{32} & a_{33} & a_{31} & a_{32}
\end{array}\right)
$$
Dann fügen Sie die Produkte der drei Diagonalen nach rechts und subtrahieren Sie die Produkte der drei Diagonalen nach links. Zum Beispiel
$$
\begin{vmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 2 \end{vmatrix}
= (12 + 0 + 0) - (0 + 2 + 2) = 8 .
$$
:::

:::attenzione
Sarrus Regel gilt *nur* für die Ordnungsmatrizen $3$. Für die Matrix $J \in M_4(\mathbb{R})$ mit $1$ auf dem antidiagonalen und $0$ anderswo ergibt das analoge Schema mit den ersten drei kopierten Spalten $-1$, während Laplace-Erweiterung $\det J = 1$ ergibt. Für die Bestellung $n \geq 4$ wird Laplace-Erweiterung und Elementaroperationen verwendet.
:::

## Laplace-Entwicklung

:::definizione{#complemento-algebrico titolo="Zusätzliches Kleingeld und algebraische Ergänzung"}
Sowohl $A = (a_{ij}) \in M_n(\mathbb{R})$ mit $n \geq 2$. Für jedes Paar von Indizes $(i, j)$, $A_{ij}$ bezeichnet die Matrix der Ordnung $n - 1$, die aus $A$ durch Streichung der Zeilen $i$ und $j$ gewonnen wird; ihr Determinante $\det A_{ij}$ ist der **Minor** des Eintrags $a_{ij}$. Der **Kofaktor** von $a_{ij}$ ist
$$
C_{ij} = (-1)^{i+j} \det A_{ij} .
$$
Das Schild $(-1)^{i+j}$ ist $+$, wenn $i + j$ gleich und $-$ ist, wenn es seltsam ist, und es ist in einem Schachbrettmuster mit $+$ in der oberen linken Ecke angeordnet:
$$
\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix} .
$$
Für $A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 2 \end{pmatrix}$ gilt $C_{12} = -\begin{vmatrix} 1 & 1 \\ 0 & 2 \end{vmatrix} = -2$.
:::

:::definizione{#determinante titolo="Bestellwert n"}
Die Determinante einer Matrix der Ordnung $1$ ist ihr einziger Eintrag: $\det (a_{11}) = a_{11}$. Für $n \geq 2$ wird der **determinant** von $A \in M_n(\mathbb{R})$ durch Ausdehnen entlang der ersten Zeile definiert:
$$
\det A = a_{11} C_{11} + a_{12} C_{12} + \dots + a_{1n} C_{1n} = \sum_{j=1}^{n} a_{1j} C_{1j} .
$$
Die Definition ist rekursiv: ein Determinante der Ordnung $n$ reduziert sich auf $n$ Determinanten der Ordnung $n - 1$. Für $n = 2$ und $n = 3$ ergibt die Formel $ad - bc$ und die sechs Produkte der Sarrus-Regel.
:::

:::teorema{#teorema-di-laplace titolo="Laplace-Theorem"}
Sowohl $A \in M_n(\mathbb{R})$ mit $n \geq 2$. Für *alle* Zeile $i$ und *alle* Spalte $j$ gültig
$$
\det A = \sum_{k=1}^{n} a_{ik} C_{ik}
\qquad \text{und} \qquad
\det A = \sum_{k=1}^{n} a_{kj} C_{kj} .
$$
Daher kann die Determinante entlang jeder Zeile oder Spalte erweitert werden, mit dem gleichen Ergebnis. In Berechnungen wählt man die Zeile oder Spalte mit den **meisten Nullen**, da die Begriffe mit $a_{ik} = 0$ nicht den Cofaktor berechnen müssen. Der Beweis verwendet den Ausdruck des Determinanten als Summe über die Permutationen der Indizes und wird weggelassen.
:::

:::esempio{titolo="Entwicklung eines entscheidenden Faktors der Ordnung 4"}
$$
\det A =
\begin{vmatrix}
1 & 2 & 0 & 3 \\
0 & 1 & 0 & 2 \\
2 & 1 & 3 & 1 \\
0 & 0 & 0 & 2
\end{vmatrix}
= 2 \cdot (-1)^{4+4}
\begin{vmatrix}
1 & 2 & 0 \\
0 & 1 & 0 \\
2 & 1 & 3
\end{vmatrix}
= 2 \cdot 3 \cdot (-1)^{3+3}
\begin{vmatrix} 1 & 2 \\ 0 & 1 \end{vmatrix}
= 6 .
$$
Die vierte Zeile hat nur einen ungleich Null Eintrag, daher die Erweiterung entlang dieser Zeile hinterlässt eine einzige Determinante der Reihenfolge $3$. In dieser eine die dritte Spalte hat nur einen nicht Null Eintrag, und die Erweiterung entlang der dritten Spalte reduziert sich auf eine Determinante der Ordnung $2$.
:::

## Eigenschaften der Determinante

::::teorema{#proprieta-del-determinante titolo="Eigenschaften der Determinante"}
Sowohl $A \in M_n(\mathbb{R})$.

- $\det A^T = \det A$; folglich gilt jede Eigenschaft, die für Zeilen angegeben wird, auch für Spalten.
- Wenn eine Zeile von $A$ Null ist, dann $\det A = 0$.
- Wenn eine Zeile $A$ mit $k \in \mathbb{R}$ multipliziert wird, wird die Determinante mit $k$ multipliziert.
- Wenn eine Zeile von $A$ die Summe aus zwei Zeilen $r'$ und $r''$ ist, dann ist $\det A$ die Summe der Determinanten der beiden Matrizen, die durch Ersetzen dieser Zeile durch $r'$ und $r''$ erhalten werden.
- Wenn zwei Zeilen getauscht werden, ändert sich das Determinante Zeichen.
- Wenn $A$ zwei gleiche oder proportionale Zeilen hat, dann $\det A = 0$.
- Wenn ein Vielfaches einer anderen Zeile zu einer Zeile hinzugefügt wird, ändert sich die Determinante nicht.

Die Eigenschaften ermöglichen es, einen Determinanten zu berechnen, ohne ihn zu erweitern und auf einen Blick eine Nulldeterminante zu erkennen. Zum Beispiel $\begin{vmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 5 & 1 & 7 \end{vmatrix} = 0$, da die zweite Zeile doppelt die erste ist.

:::dimostrazione
Die erste Eigenschaft und der Zeilentausch folgen dem Ausdruck der Determinanten in Permutationen und werden ohne Nachweis akzeptiert. Entwickeln entlang einer Zeile nichts, für das **Theorem von Laplace** sind alle Wörter null. Wenn die Zeile $i$ in der geänderten Zeile weiterentwickelt wird, sind die algebraischen Ergänzungen $C_{i1}, \dots, C_{in}$ nicht von den Elementen der Zeile $i$ abhängig, also wenn die Zeile $k$ mal die vorherige wird, multipliziert sich jeder Begriff $a_{ij} C_{ij}$ mit $k$ und wenn die Zeile $r' + r''$ ist, bricht die Summe in zwei Entwicklungen. Wenn zwei Zeilen gleich sind, lässt das Tauschen die Matrix unverändert, während das Determinante Zeichen, also $\det A = -\det A$, das heißt $\det A = 0$, verändert. Wenn Zeile $j$ $k$ mal Zeile $i$ ist, kann der Faktor $k$ herausgezogen werden und was übrig bleibt, ist eine Matrix mit zwei gleichen Zeilen, also ist die Determinante Null. Wenn Zeile $i$ $r_i + k\, r_j$ wird, dann ist die neue Determinante $\det A$ plus die Determinante einer Matrix, in der Zeile $i$ $k\, r_j$ ist, proportional zur Zeile $j$; letztere ist Null, so dass sich die Determinante nicht ändert.
:::
::::

:::attenzione
Multiplikation der gesamten Matrix mit $k$ bedeutet, dass $k$ *je* der $n$ Zeilen multipliziert werden, also
$$
\det (kA) = k^n \det A .
$$
Für $A \in M_3(\mathbb{R})$ mit $\det A = 5$ erhalten wir $\det (2A) = 8 \cdot 5 = 40$, und der Wert $2 \cdot 5 = 10$ ist falsch. Außerdem ist die Determinante für Matrizen der Zusatzstoff *nicht*. Mit $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ und $B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ es gilt $\det A + \det B = 0$, während $\det (A + B) = \det I_2 = 1$.
:::

::::teorema{#determinante-triangolare titolo="Bestimmung einer Dreiecksmatrix"}
$A \in M_n(\mathbb{R})$ dreieckig, oben oder unten sein. Dann ist die Determinante das **Produkt der Diagonalen**:
$$
\det A = a_{11}\, a_{22} \cdots a_{nn} .
$$
Insbesondere $\det I_n = 1$, und eine Dreiecksmatrix hat null determinativ, wenn und nur, wenn sie mindestens eine Null auf der Diagonale hat. Das Theorem ist die Basis der Berechnung mit elementaren Operationen: man reduziert die Matrix auf dreieckige Form und multipliziert die diagonalen Einträge.

:::dimostrazione
Wir gehen mit der Induktion auf $n$; für $n = 1$ ist der Anspruch sofort. $A$ werden oben dreieckig der Ordnung $n \geq 2$. Der einzige möglicherweise ungleich Null Eintrag der ersten Spalte ist $a_{11}$, so dass durch **Laplace's Satz** die Erweiterung entlang der ersten Spalte ergibt $\det A = a_{11} \det A_{11}$. Die Matrix $A_{11}$ ist das obere Dreieck der Ordnung $n - 1$ mit Diagonalen $a_{22}, \dots, a_{nn}$, also mit der Induktionshypothese $\det A_{11} = a_{22} \cdots a_{nn}$, und der Anspruch folgt. Für $A$ untere Dreiecks-Man dehnt sich entlang der ersten Zeile, oder wendet den vorherigen Fall auf $A^T$, das ist obere Dreiecks-Mit den gleichen Diagonalen Einträge.
:::
::::

## Berechnung mit elementaren Umformungen

:::teorema{#operazioni-elementari-e-determinante titolo="Auswirkungen der elementaren Vorgänge"}
$A \in M_n(\mathbb{R})$ und $A'$ lassen, erhalten von $A$ durch einen einzelnen Elementarreihenbetrieb. Durch die Eigenschaften der Determinanten:

- bei einer Operation von $R_i \leftrightarrow R_j$ mit $i \neq j$ und $\det A' = -\det A$;
- bei einer Operation von $R_i \to k R_i$ mit $k \neq 0$ und $\det A' = k \det A$;
- wenn die Operation $R_i \to R_i + k R_j$ mit $i \neq j$ ist, dann $\det A' = \det A$.

In jedem Fall $\det A' = c \det A$ mit $c \neq 0$, so dass elementare Operationen bewahren die Eigenschaft $\det A \neq 0$. Die **Computation Methode** besteht darin, $A$ durch Elementaroperationen auf eine Dreiecksmatrix zu reduzieren, Zeichenänderungen und -faktoren zu verfolgen und die Diagonalen zu multiplizieren. Für die Bestellung $n \geq 4$ benötigt die Methode wesentlich weniger Berechnungen als die volle Laplace-Erweiterung.
:::

:::esempio{titolo="Umformung in Dreiecksform"}
$$
\begin{vmatrix} 0 & 2 & 4 \\ 1 & 3 & 2 \\ 2 & 1 & 1 \end{vmatrix}
\xrightarrow{R_1 \leftrightarrow R_2}
-\begin{vmatrix} 1 & 3 & 2 \\ 0 & 2 & 4 \\ 2 & 1 & 1 \end{vmatrix}
\xrightarrow{R_3 \to R_3 - 2R_1}
-\begin{vmatrix} 1 & 3 & 2 \\ 0 & 2 & 4 \\ 0 & -5 & -3 \end{vmatrix}
$$
$$
= -2\begin{vmatrix} 1 & 3 & 2 \\ 0 & 1 & 2 \\ 0 & -5 & -3 \end{vmatrix}
\xrightarrow{R_3 \to R_3 + 5R_2}
-2\begin{vmatrix} 1 & 3 & 2 \\ 0 & 1 & 2 \\ 0 & 0 & 7 \end{vmatrix}
= -2 \cdot 7 = -14 .
$$
Der erste Swap führt das Minuszeichen ein; der Faktor $2$ wird aus der zweiten Zeile herausgezogen, indem die Eigenschaft der Multiplikation einer Zeile besteht; die Operationen der Form $R_i \to R_i + k R_j$ ändern nicht die Determinante. Die endgültige Matrix ist eine Dreiecksmatrix, so dass ihre Determinante ist das Produkt $1 \cdot 1 \cdot 7$.
:::

:::attenzione
Die Operation $R_i \to a R_i + b R_j$ mit $a \neq 1$ vervielfacht die Determinante um $a$. So erzeugt beispielsweise $\begin{vmatrix} 2 & 1 \\ 3 & 4 \end{vmatrix} = 5$ die Operation $R_2 \to 2R_2 - 3R_1$ $\begin{vmatrix} 2 & 1 \\ 0 & 5 \end{vmatrix} = 10$, das ist doppelt so determinant.
:::

:::osservazione{#laplace-e-operazioni titolo="Elementare Operationen und Entwicklung von Laplace zusammen"}
Die beiden Techniken können kombiniert werden: mit Operationen der Form $R_i \to R_i + k R_j$ macht man alle Einträge einer Spalte Null außer einer, dann expandiert entlang dieser Spalte. Die Determinante der Ordnung $n$ reduziert sich somit auf einen einzigen Determinanten der Ordnung $n - 1$, ohne Wertänderung. Durch die Eigenschaften der Determinanten können die gleichen Operationen an Spalten durchgeführt werden, z.B. indem alle Spalten zu den ersten hinzugefügt werden, wenn die Zeilen die gleiche Summe haben.
:::

:::esempio{titolo="Nullen in einer Säule und Entwicklung"}
$$
\begin{vmatrix} 2 & 1 & 3 \\ 4 & 3 & 5 \\ -2 & 1 & 1 \end{vmatrix}
\xrightarrow[R_3 \to R_3 + R_1]{R_2 \to R_2 - 2R_1}
\begin{vmatrix} 2 & 1 & 3 \\ 0 & 1 & -1 \\ 0 & 2 & 4 \end{vmatrix}
= 2 \begin{vmatrix} 1 & -1 \\ 2 & 4 \end{vmatrix}
= 2 \cdot 6 = 12 .
$$
Die beiden Operationen machen die erste Spalte Null unter dem Eintrag $a_{11} = 2$ und ändern nicht die Determinante. Die Erweiterung entlang der ersten Spalte hat daher einen einzigen Begriff, mit Zeichen $(-1)^{1+1} = +1$.
:::

::::teorema{#determinante-matrici-elementari titolo="Produktdeterminante für eine elementare Matrix"}
$E \in M_n(\mathbb{R})$ sei eine elementare Matrix und $B \in M_n(\mathbb{R})$. Dann gilt
$$
\det (EB) = \det E \cdot \det B ,
$$
mit $\det E = -1$ für einen Zeilentausch, $\det E = k$ für $R_i \to k R_i$, $\det E = 1$ für $R_i \to R_i + k R_j$. In jedem Fall $\det E \neq 0$. Der Satz ist der besondere Fall der Multiplikativität des Determinanten, von dem der Beweis des allgemeinen Falles beginnt.

:::dimostrazione
$EB$ ist die Matrix, die aus $B$ durch die Operation, die $E$ definiert, also durch die Wirkung der Elementaroperationen $\det (EB) = c \det B$, mit $c = -1$, $c = k$ oder $c = 1$ nach der Art erhalten wird. Mit $B = I_n$ bekommt man $\det E = c \det I_n = c$, also $\det (EB) = \det E \cdot \det B$.
:::
::::

:::richiamo{titolo="Grundreifen"}
Wenn $E$ die Elementarmatrix einer Zeilenoperation ist, dann ist $EA$ die Matrix, die durch Anwendung dieser Operation auf $A$ erhalten wird, und $E$ ist mit Elementarinverse invertibel.
:::

## Determinante und Invertierbarkeit

::::teorema{#invertibilita-e-determinante titolo="Inversionskriterium"}
Sowohl $A \in M_n(\mathbb{R})$. Dann gilt
$$
A \text{ ist invertierbar} \iff \det A \neq 0 .
$$
Matrizen mit Nulldeterminanten werden **singular** genannt. Das Kriterium reduziert die Frage der Invertierbarkeit auf die Berechnung einer einzelnen Zahl, und es ist der Ausgangspunkt für die Formel des Inversen und für die Diskussion von Matrizen mit einem Parameter. Zum Beispiel $\begin{pmatrix} 2 & 1 \\ 4 & 2 \end{pmatrix}$ **ist nicht invertierbar**, da seine Determinante $0$ ist.

:::dimostrazione
Reduzieren $A$ auf reduzierte Zeilenstufenform durch elementare Reihenoperationen: Bezeichnend um $E_1, \dots, E_r$ die elementaren Matrizen der verwendeten Operationen erhält man $R = E_r \cdots E_1 A$. $r$ mal den Satz auf dem Produkt mit einer Elementarmatrix anwenden,
$$
\det R = \det E_r \cdots \det E_1 \cdot \det A ,
$$
und da jeder $\det E_i$ ungleich Null ist, $\det R \neq 0$ wenn und nur wenn $\det A \neq 0$. Durch das **Gauss-Jordan-Theorem**, wenn $A$ ist dann invertibel $R = I_n$, so $\det R = 1 \neq 0$ und damit $\det A \neq 0$. Wenn $A$ nicht invertierbar ist, ist die letzte Zeile von $R$ Null, also $\det R = 0$ und somit $\det A = 0$.
:::
::::

:::richiamo{titolo="Gauß-Jordan-Theorie"}
Es sei $A \in M_n(\mathbb{R})$ und $R$ die Matrix mit reduzierter Matrix, die aus $A$ mit Elementar-Zeilenoperationen. Wenn $A$ invertibel ist, dann $R = I_n$; wenn $A$ nicht invertibel ist, dann ist die letzte Zeile von $R$ Null.
:::

:::osservazione{#righe-dipendenti titolo="Null-Bedeutung und abhängige Zeilen"}
Durch die Eigenschaften der Determinanten, wenn eine Zeile von $A$ eine Linearkombination der anderen ist, dann $\det A = 0$, da mit Operationen der Form $R_i \to R_i + k R_j$ diese Zeile Null wird, ohne dass sich die Determinanten verändern. Das Gegenteil gilt auch, und die vollständige Formulierung in Bezug auf Rang und lineare Unabhängigkeit findet sich in den Themen über lineare Systeme und Vektorräume. Für $A = \begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & 1 \\ 2 & 5 & 7 \end{pmatrix}$ ist die dritte Zeile $2R_1 + R_2$, also $\det A = 0$ und $A$ **nicht invertierbar**.
:::

## Determinantenmultiplikationssatz

::::teorema{#teorema-di-binet titolo="Determinantenmultiplikationssatz"}
$A, B \in M_n(\mathbb{R})$ werden. Dann gilt
$$
\det (AB) = \det A \cdot \det B .
$$
Das Theorem ermöglicht die Berechnung des Determinanten eines Produkts *ohne* das Produkt auszuführen. Zwei häufig verwendete Folgen folgen: $\det (A^k) = (\det A)^k$ für jede ganze Zahl $k \geq 1$, und $\det (AB) = \det (BA)$ auch wenn $AB \neq BA$. Mit $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ und $B = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$ haben wir
$$
AB = \begin{pmatrix} 4 & 3 \\ 10 & 7 \end{pmatrix},
\qquad
BA = \begin{pmatrix} 5 & 8 \\ 4 & 6 \end{pmatrix},
$$
zwei verschiedene Matrizen, beide mit Determinante $-2 = \det A \cdot \det B = (-2) \cdot 1$.

:::dimostrazione
Wir unterscheiden zwei Fälle.

- $A$ **vertauschbar**. Durch das Gauß-Jordan-Theorem existieren elementare Matrizen mit $E_r \cdots E_1 A = I_n$; links mit den Inversen multiplizierend erhält man $A = F_1 F_2 \cdots F_r$, wo $F_i = E_i^{-1}$ wieder elementar ist. $r$ mal den Satz auf dem Produkt mit einer Elementarmatrix anwenden,
$$
\det (AB) = \det (F_1 F_2 \cdots F_r B) = \det F_1 \cdots \det F_r \cdot \det B ,
$$
und mit $B = I_n$ ergibt die gleiche Gleichheit $\det A = \det F_1 \cdots \det F_r$. Ersetzen Sie $\det (AB) = \det A \cdot \det B$.
- $A$ **nicht umkehrbar**. Nach dem Kriterium der Invertierbarkeit $\det A = 0$. Auch $AB$ ist nicht umkehrbar, denn wenn es wäre, würde Platz $C = B\,(AB)^{-1}$ Sie $AC = I_n$, und eine quadratische Matrix mit einer rechten umgekehrt ist unverdrehbar. Also gilt $\det (AB) = 0 = \det A \cdot \det B$.
:::
::::

:::richiamo{titolo="Von einer einzigen Gleichheit umgekehrt"}
Wenn $A, C \in M_n(\mathbb{R})$ und $AC = I_n$, dann auch $CA = I_n$, so $A$ ist invertierbar und $C = A^{-1}$.
:::

:::teorema{#determinante-dell-inversa titolo="Determinante der Inversen"}
$A \in M_n(\mathbb{R})$ sei unumkehrbar. Dann gilt
$$
\det (A^{-1}) = \frac{1}{\det A} .
$$
Tatsächlich $A A^{-1} = I_n$, also durch **Multiplikativität der Determinanten** $\det A \cdot \det (A^{-1}) = \det I_n = 1$. Zusammen mit $\det A^T = \det A$ und $\det (kA) = k^n \det A$ ermöglicht die Formel die Berechnung der Determinanten von Ausdrücken wie $2 A^T B^{-1}$, die nur $\det A$ und $\det B$ kennen. Für $A, B \in M_3(\mathbb{R})$ mit $\det A = 3$ und $\det B = -2$ bekommt man $\det (2 A^T B^{-1}) = 8 \cdot 3 \cdot \left(-\dfrac{1}{2}\right) = -12$.
:::

:::osservazione{#binet-geometrico titolo="Geometrische Bedeutung des Binet Theorem"}
Sowohl $A \in M_2(\mathbb{R})$. Die Abbildung $x \mapsto Ax$ verwandelt das Quadrat mit den Seiten $e_1 = (1, 0)$ und $e_2 = (0, 1)$ in das Parallelogramm mit den Seiten $Ae_1$ und $Ae_2$, die die Säulen $A$ sind; mit der geometrischen Bedeutung der Determinanten und mit $\det A^T = \det A$ ist sein Bereich $|\det A|$. Generell ist $|\det A|$ der Faktor, durch den die Abbildung Flächen vervielfacht. Die Anwendung von $B$ und dann $A$ multipliziert die Flächen mit $|\det B|$ und dann mit $|\det A|$, in Übereinstimmung mit der Multiplikativität der Determinanten. Für lineare Abbildungen, siehe das dedizierte Thema.

::grafico{area="1;0;0;1" vettori="0,0,2,1,Ae₁;0,0,1,2,Ae₂" segmenti="2,1,3,3;1,2,3,3;1,0,1,1;0,1,1,1" etichette="0.25,0.35,1;1.4,1.55,3" xmin=-0.5 xmax=3.5 ymin=-0.5 ymax=3.4 uguale=1 titolo="Unter $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ wird das Quadrat mit Flächeninhalt $1$ (farbig) zum Parallelogramm mit den Seiten $Ae_1 = (2, 1)$ und $Ae_2 = (1, 2)$ und dem Flächeninhalt $\det A = 3$"}

:::

## Inverse mithilfe der Kofaktormatrix

:::definizione{#matrice-dei-complementi-algebrici titolo="Matrix der algebraischen Ergänzungen"}
Sowohl $A \in M_n(\mathbb{R})$ mit $n \geq 2$. Die **Matrix der algebraischen Ergänzungen** von $A$ ist die Matrix $\operatorname{cof} A = (C_{ij})$, die an Stelle $(i, j)$ die algebraische Ergänzung $C_{ij}$ von $a_{ij}$ hat. Sein Transponieren $(\operatorname{cof} A)^T$, der in Position $(i, j)$ den Eintrag $C_{ji}$ hat, wird die **adjugate Matrix** von $A$ genannt. Die beiden Matrizen sind die Bestandteile der Formel für das Inverse.
:::

::::teorema{#formula-dell-inversa titolo="Formel der umgekehrten"}
$A \in M_n(\mathbb{R})$ mit $n \geq 2$ und $\det A \neq 0$. Dann gilt
$$
A^{-1} = \frac{1}{\det A}\, (\operatorname{cof} A)^T ,
$$
Das heißt, der Eintrag in Position $(i, j)$ von $A^{-1}$ ist $\dfrac{C_{ji}}{\det A}$. Für $n = 2$ ergibt die Formel
$$
\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1}
= \frac{1}{ad - bc}
\begin{pmatrix} d & -b \\ -c & a \end{pmatrix} .
$$
Im Falle der Ordnung $2$ wird daher die Hauptdiagonale getauscht, das Zeichen der beiden anderen geändert und durch die Determinante geteilt. $\begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix}$ hat zum Beispiel Determinanten $1$ und inverse $\begin{pmatrix} 2 & -1 \\ -5 & 3 \end{pmatrix}$.

:::dimostrazione
Sowohl $P = A\, (\operatorname{cof} A)^T$. Der Eintrag in Position $(i, k)$ von $P$ ist das Produkt der Zeile $i$ von $A$ und Spalte $k$ von $(\operatorname{cof} A)^T$, d. h
$$
p_{ik} = \sum_{j=1}^{n} a_{ij}\, C_{kj} .
$$
Wenn $k = i$, die Summe ist die Erweiterung von $\det A$ entlang der Zeile $i$, so durch **Laplace's Satz** $p_{ii} = \det A$. Wenn $k \neq i$, dann soll $A'$ die Matrix sein, die aus $A$ durch Ersetzen der Zeile $k$ durch Zeile $i$ gewonnen wird. Die Cofaktors $C_{k1}, \dots, C_{kn}$ sind nicht von Zeile $k$ abhängig, also sind sie für $A$ und für $A'$ gleich und die Summe ist die Erweiterung von $\det A'$ entlang der Zeile $k$. Da $A'$ hat zwei gleiche Zeilen, $p_{ik} = \det A' = 0$. $P = \det A \cdot I_n$, und die Division durch $\det A \neq 0$ bekommt man $A \cdot \dfrac{1}{\det A}(\operatorname{cof} A)^T = I_n$. Durch das Ergebnis auf einem inversen aus einer einzigen Gleichheit, ist die Matrix $\dfrac{1}{\det A}(\operatorname{cof} A)^T$ die inverse von $A$.
:::
::::

:::esempio{titolo="Inverse einer Matrix der Ordnung 3"}
Sowohl $A = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}$. Die Erweiterung entlang der ersten Zeile ergibt $\det A = 1 \cdot (1 - 0) - 0 + 1 \cdot (1 - 0) = 2 \neq 0$, also ist $A$ invertibel. Die neun Cofaktors sind
$$
\begin{aligned}
C_{11} &= +\begin{vmatrix} 1 & 0 \\ 1 & 1 \end{vmatrix} = 1, &
C_{12} &= -\begin{vmatrix} 1 & 0 \\ 0 & 1 \end{vmatrix} = -1, &
C_{13} &= +\begin{vmatrix} 1 & 1 \\ 0 & 1 \end{vmatrix} = 1, \\[6pt]
C_{21} &= -\begin{vmatrix} 0 & 1 \\ 1 & 1 \end{vmatrix} = 1, &
C_{22} &= +\begin{vmatrix} 1 & 1 \\ 0 & 1 \end{vmatrix} = 1, &
C_{23} &= -\begin{vmatrix} 1 & 0 \\ 0 & 1 \end{vmatrix} = -1, \\[6pt]
C_{31} &= +\begin{vmatrix} 0 & 1 \\ 1 & 0 \end{vmatrix} = -1, &
C_{32} &= -\begin{vmatrix} 1 & 1 \\ 1 & 0 \end{vmatrix} = 1, &
C_{33} &= +\begin{vmatrix} 1 & 0 \\ 1 & 1 \end{vmatrix} = 1 .
\end{aligned}
$$
Sie sind in $\operatorname{cof} A$ angeordnet, die dann umgesetzt und durch $\det A = 2$ geteilt wird:
$$
A^{-1} = \frac{1}{2}
\begin{pmatrix} 1 & 1 & -1 \\ -1 & 1 & 1 \\ 1 & -1 & 1 \end{pmatrix} .
$$
Das Produkt $A A^{-1}$ gibt $I_3$ und diese Prüfung bestätigt das Ergebnis.
:::

:::attenzione
Die Kofaktormatrix muss **transposed** sein. Für $A = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}$, mit $\det A = 2$, haben wir $\operatorname{cof} A = \begin{pmatrix} 1 & -1 & 1 \\ 1 & 1 & -1 \\ -1 & 1 & 1 \end{pmatrix}$, und die Matrix $\dfrac{1}{2}\operatorname{cof} A$ hat die erste Zeile $\left(\dfrac{1}{2}, -\dfrac{1}{2}, \dfrac{1}{2}\right)$; das Produkt dieser Zeile und die erste Spalte $A$ entspricht $\dfrac{1}{2} - \dfrac{1}{2} + 0 = 0$, während in $I_3$ dieser Eintrag $1$ entspricht. Nur bei symmetrischen Matrizen ändert sich die Transponierte nicht $\operatorname{cof} A$.
:::

:::osservazione{#elemento-dell-inversa titolo="Ein Element der umgekehrten"}
Wenn nur ein Eintrag von $A^{-1}$ benötigt wird, vermeidet die Formel für das Inverse die vollständige Berechnung:
$$
(A^{-1})_{ij} = \frac{C_{ji}}{\det A} ,
$$
mit den Indizes getauscht. Für $A = \begin{pmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}$, mit $\det A = 2$ bekommen wir $(A^{-1})_{13} = \dfrac{C_{31}}{2} = -\dfrac{1}{2}$. Für Matrizen der Ordnung $n \geq 4$ wird das vollständige Inverse in der Regel mit der Gauß-Jordan-Methode berechnet, die im Thema Matrizen beschrieben wird, weil die Formel $n^2$ Determinanten der Ordnung $n - 1$ erfordert.
:::

## Determinanten mit Parameter

:::osservazione{#determinanti-con-parametro titolo="Matrizen mit Parameter"}
Wenn die Einträge von $A_k$ von einem realen Parameter $k$ abhängen, ist die Determinante $\det A_k$ ein **polynomial** in $k$. Für das Kriterium der Inverterität: $A_k$ ist für alle Werte von $k$ der *nicht* Sie brechen diesen Polynom ab. Die Methode lautet daher:

- $\det A_k$ berechnen, die versucht, es bereits **faktored** zu erhalten, mit elementaren Operationen, die gemeinsame Faktoren vor der Erweiterung hervorzubringen;
- die Gleichung $\det A_k = 0$ zu lösen;
- schließen, dass $A_k$ für die Werte von $k$ anders als die Wurzeln gefunden invertibel ist.

Direkte Expansion erzeugt ein zu faktorisierendes High-Grade-Polynom; Operationen der Form $R_i \to R_i + h R_j$ mit numerischer $h$ hingegen ändern nicht die Determinante und bringen oft einen gemeinsamen Faktor in Folge hervor.
:::

:::esempio{titolo="Invertiertheit zur Änderung des Parameters"}
$$
\det A_k =
\begin{vmatrix} 1 & 1 & 1 \\ 1 & k & 1 \\ 1 & 1 & k \end{vmatrix}
\xrightarrow[R_3 \to R_3 - R_1]{R_2 \to R_2 - R_1}
\begin{vmatrix} 1 & 1 & 1 \\ 0 & k - 1 & 0 \\ 0 & 0 & k - 1 \end{vmatrix}
= (k - 1)^2 .
$$
Die beiden Operationen ändern nicht die Determinante und erzeugen eine Dreiecksmatrix, deren Determinante das Produkt der Diagonalen ist. Die Determinante verschwindet nur für $k = 1$, also ist $A_k$ für jeden $k \neq 1$ **vertauschbar**.
:::

:::attenzione
Eine Operation $R_i \to h R_i$ mit $h$, abhängig vom Parameter, multipliziert die Determinante um $h$, und für die Werte von $k$, die $h$ verschwinden lassen, ist die Operation nicht mehr invertibel. Mit $A_k = \begin{pmatrix} k & 1 \\ 1 & 1 \end{pmatrix}$ ergibt die Operation $R_2 \to k R_2 - R_1$ $\begin{pmatrix} k & 1 \\ 0 & k - 1 \end{pmatrix}$, mit Determinante $k(k - 1)$; der richtige Wert ist $\det A_k = k - 1$, und die Wurzel $k = 0$ wurde durch die Operation eingeführt. Die Operationen mit dem Parameter werden verwendet, um den Faktor zu verfolgen, oder durch Operationen mit numerischen Koeffizienten ersetzt.
:::
